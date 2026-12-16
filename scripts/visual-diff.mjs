// Screenshot and content regression check for the portfolio pages.
//
//   node scripts/visual-diff.mjs capture <base-url> <out-dir>
//   node scripts/visual-diff.mjs compare <baseline-dir> <candidate-dir> <diff-dir>
//
// capture: full-page PNGs at DPR 1 for every page and width, plus the visible text, links and ids.
// compare: pixel diff (antialiasing ignored) and an exact content comparison; exits 1 on any difference.
// Uses the locally installed Microsoft Edge (or Chrome via BROWSER_CHANNEL=chrome), so no browser download.
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { chromium } from 'playwright-core'
import { PNG } from 'pngjs'
import pixelmatch from 'pixelmatch'

const pages = { home: '/', ormondejayne: '/ormondejayne', bmwexcellenceclub: '/bmwexcellenceclub', bramley: '/bramley' }
const widths = [375, 600, 800, 1024, 1280, 1440]
// Limit a run with PAGES=home,bramley
const only = process.env.PAGES?.split(',')
const [command, ...args] = process.argv.slice(2)

async function capture(baseUrl, outDir) {
  await mkdir(outDir, { recursive: true })
  // Grayscale text antialiasing: Windows LCD smoothing depends on compositing details, not on the design.
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL ?? 'msedge', args: ['--disable-lcd-text'] })
  for (const width of widths) {
    // Reduced motion skips the scroll-in animation, so every element is captured at rest.
    const context = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' })
    const page = await context.newPage()
    for (const [name, path] of Object.entries(pages)) {
      if (only && !only.includes(name)) continue
      await page.goto(new URL(path, baseUrl).href, { waitUntil: 'load' })
      // Load every image, lazy ones included, before the screenshot.
      await page.evaluate(() => {
        for (const image of document.images) image.loading = 'eager'
      })
      await page.waitForFunction(() => [...document.images].every((image) => image.complete && image.naturalWidth > 0), null, {
        timeout: 30_000,
      })
      const content = await page.evaluate(async () => {
        await Promise.all([...document.images].map((image) => image.decode().catch(() => {})))
        await document.fonts.ready
        window.scrollTo(0, 0)
        const visible = (element) => element.checkVisibility()
        return {
          text: document.body.innerText.replace(/​/g, '').replace(/[ \t]+\n/g, '\n').trim(),
          links: [...document.querySelectorAll('a')].filter(visible).map((link) => `${link.getAttribute('href')} ${link.target}`.trim()),
          ids: [...document.querySelectorAll('[id]')].filter(visible).map((element) => element.id).sort(),
          images: [...document.images].filter(visible).map((image) => ({ alt: image.alt, broken: !image.naturalWidth })),
          scrollWidth: document.documentElement.scrollWidth,
        }
      })
      await page.screenshot({ path: join(outDir, `${name}-${width}.png`), fullPage: true })
      await writeFile(join(outDir, `${name}-${width}.json`), JSON.stringify(content, null, 1))
      console.log(`${name}-${width}`)
    }
    await context.close()
  }
  await browser.close()
}

function padded(png, width, height) {
  if (png.width === width && png.height === height) return png.data
  const out = new PNG({ width, height })
  out.data.fill(255)
  PNG.bitblt(png, out, 0, 0, png.width, png.height, 0, 0)
  return out.data
}

async function compare(baselineDir, candidateDir, diffDir) {
  await mkdir(diffDir, { recursive: true })
  let failed = false
  for (const file of (await readdir(baselineDir)).filter((name) => name.endsWith('.png') && (!only || only.includes(name.split('-')[0]))).sort()) {
    const key = file.replace('.png', '')
    const issues = []
    const baseline = PNG.sync.read(await readFile(join(baselineDir, file)))
    let candidate
    try {
      candidate = PNG.sync.read(await readFile(join(candidateDir, file)))
    } catch {
      console.log(`${key}: missing`)
      failed = true
      continue
    }
    const width = Math.max(baseline.width, candidate.width)
    const height = Math.max(baseline.height, candidate.height)
    const diff = new PNG({ width, height })
    const changed = pixelmatch(padded(baseline, width, height), padded(candidate, width, height), diff.data, width, height, { threshold: 0.1 })
    if (changed) {
      issues.push(`${changed} px changed`)
      await writeFile(join(diffDir, file), PNG.sync.write(diff))
    }
    if (baseline.height !== candidate.height || baseline.width !== candidate.width) issues.push(`size ${baseline.width}x${baseline.height} -> ${candidate.width}x${candidate.height}`)

    const before = JSON.parse(await readFile(join(baselineDir, `${key}.json`), 'utf8'))
    const after = JSON.parse(await readFile(join(candidateDir, `${key}.json`), 'utf8'))
    // Blank lines, target="_self" and ids inside inline SVGs are markup noise, not content.
    const lines = (text) => text.split('\n').map((line) => line.trim()).filter(Boolean)
    const links = (list) => list.map((link) => link.replace(/ _self$/, ''))
    const ids = (list) => list.filter((id) => id !== 'root' && id !== 'Vector' && !id.includes(':'))
    const [textBefore, textAfter] = [lines(before.text), lines(after.text)]
    // Reading order can legitimately change where the old layout listed elements out of visual order.
    if (textBefore.join('\n') !== textAfter.join('\n'))
      issues.push([...textBefore].sort().join() === [...textAfter].sort().join() ? 'text order differs' : 'text differs')
    const [linksBefore, linksAfter] = [links(before.links), links(after.links)]
    if (linksBefore.join() !== linksAfter.join())
      issues.push([...linksBefore].sort().join() === [...linksAfter].sort().join() ? 'link order differs' : 'links differ')
    if (ids(before.ids).join() !== ids(after.ids).join()) issues.push(`ids ${ids(before.ids).join()} -> ${ids(after.ids).join()}`)
    if (after.images.some((image) => image.broken)) issues.push('broken images')
    if (after.scrollWidth > Number(key.split('-').pop())) issues.push(`horizontal overflow ${after.scrollWidth}`)
    if (issues.length) failed = true
    console.log(`${key}: ${issues.length ? issues.join('; ') : 'identical'}`)
  }
  process.exitCode = failed ? 1 : 0
}

if (command === 'capture' && args.length === 2) await capture(...args)
else if (command === 'compare' && args.length === 3) await compare(...args)
else {
  console.error('Usage: visual-diff.mjs capture <base-url> <out-dir> | compare <baseline-dir> <candidate-dir> <diff-dir>')
  process.exitCode = 2
}
