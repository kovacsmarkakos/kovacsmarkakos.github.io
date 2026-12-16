import { useEffect, useRef, type MouseEvent, type SyntheticEvent } from 'react'
import Home from './sites/home'
import OrmondeJayne from './sites/ormondejayne'
import BmwExcellenceClub from './sites/bmwexcellenceclub'
import Bramley from './sites/bramley'
import { useActiveBreakpoint } from './sites/home/breakpoint'
import './sites/home/styles.css'
import './sites/ormondejayne/styles.css'
import './sites/bmwexcellenceclub/styles.css'
import './sites/bramley/styles.css'

const pages = new Map([
  ['/', { Page: Home, title: 'Mark Kovacs Design' }],
  ['/ormondejayne', { Page: OrmondeJayne, title: 'Mark Kovacs Design - Ormonde Jayne' }],
  ['/bmwexcellenceclub', { Page: BmwExcellenceClub, title: 'Mark Kovacs Design - BMW Excellence Club' }],
  ['/bramley', { Page: Bramley, title: 'Mark Kovacs Design - Bramley' }],
])

function navigateToSection(event: MouseEvent<HTMLDivElement>) {
  const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="#"]')
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const section = document.getElementById(link.hash.slice(1))
  if (!section) return
  event.preventDefault()
  if (window.location.hash !== link.hash) window.history.pushState(null, '', link.hash)
  section.focus({ preventScroll: true })
  section.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
}

function showImageFallback(event: SyntheticEvent<HTMLDivElement>) {
  const image = event.target
  if (!(image instanceof HTMLImageElement) || image.dataset.unavailable) return
  image.dataset.unavailable = 'true'
  image.src = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180"><rect width="320" height="180" fill="#f4f4f4"/><text x="160" y="90" text-anchor="middle" dominant-baseline="middle" fill="#575757" font-family="sans-serif" font-size="14">Image unavailable</text></svg>')}`
}

export default function App() {
  const { Page, title } = pages.get(window.location.pathname.replace(/\/+$/, '') || '/') ?? { title: 'Page not found - Mark Kovacs Design' }
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.title = title
  }, [title])
  const { width } = useActiveBreakpoint()
  const breakpoint = width < 800 ? 'mobile' : width < 1280 ? 'tablet' : 'desktop'

  useEffect(() => {
    const hash = window.location.hash.slice(1)
    let active = true
    if (hash) {
      document.getElementById(hash)?.scrollIntoView()
      // Text reflows once the bundled fonts load; repeat the jump unless the visitor has interacted since.
      const interactions = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const
      const stop = () => { active = false }
      interactions.forEach((type) => window.addEventListener(type, stop, { once: true, passive: true }))
      document.fonts?.ready.then(() => {
        interactions.forEach((type) => window.removeEventListener(type, stop))
        if (active) document.getElementById(hash)?.scrollIntoView()
      })
    }
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!('IntersectionObserver' in window)) return () => { active = false }
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || motion.matches || !(target instanceof HTMLElement)) continue
        const offset = Number(target.dataset.appear)
        target.getAnimations().forEach((animation) => animation.cancel())
        target.animate([{ opacity: 0, transform: `translateY(${offset}px)` }, { opacity: 1, transform: 'none' }], {
          duration: offset ? 600 : 400,
          easing: 'cubic-bezier(.215,.61,.355,1)',
        })
        if (offset) observer.unobserve(target)
      }
    })
    root.current?.querySelectorAll('[data-appear]').forEach((node) => observer.observe(node))
    return () => {
      active = false
      observer.disconnect()
    }
  }, [breakpoint])

  return (
    <div ref={root} className={`min-h-dvh ${Page === Home ? 'max-[799px]:[&_section[id]]:scroll-mt-0' : ''}`} onClick={navigateToSection} onErrorCapture={showImageFallback}>
      {Page && (
        <a href="#top" className="sr-only z-[10000] bg-white px-4 py-3 font-['Rethink_Sans:Medium',sans-serif] text-[15px] font-medium text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
      )}
      {Page ? <Page /> : (
        <main className="grid min-h-dvh place-content-center gap-5 p-8">
          <h1 className="text-3xl font-semibold">Page not found</h1>
          <a className="inline-flex min-h-11 items-center underline" href="/">Return to Mark Kovacs Design</a>
        </main>
      )}
    </div>
  )
}
