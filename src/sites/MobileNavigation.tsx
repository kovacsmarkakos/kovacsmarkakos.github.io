import { useRef, useState } from 'react'

const sections = [
  ['Intro', 'intro', '90:454'],
  ['About', 'about', '90:455'],
  ['Work', 'work', '90:456'],
  ['Contact', 'contact', '90:457'],
]

const contacts = [
  ['LinkedIn', 'https://www.linkedin.com/in/m%C3%A1rk-kov%C3%A1cs-0363b61b7/', 'a6e4cc98d7d69d9f44ffb9f8a2ee71523c67ff92.svg', '32:1917'],
  ['Email', 'mailto:kovacs.mark.akos@gmail.com', 'c60f3e1a259841670b6a49d8f2aa45bfb65df8d4.svg', '32:1921'],
]

export default function MobileNavigation({ nodeId, className, home = false }: { nodeId: string; className: string; home?: boolean }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  return (
    <header data-name="Mobile nav" data-node-id={nodeId} className={`${className} z-[9999] px-4 font-['Rethink_Sans:Medium',sans-serif] text-[13px] font-medium leading-4 tracking-[-0.26px] text-black`} onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggle.current?.focus()
      }
    }}>
      <div className="flex h-12 items-center justify-between">
        <a href="/" className="inline-flex min-h-11 items-center font-['Rethink_Sans:Bold',sans-serif] font-bold tracking-normal">Mark Kovacs Design</a>
        <button ref={toggle} type="button" aria-expanded={open} aria-controls="mobile-menu" className="min-h-11 min-w-11 cursor-pointer text-right" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      <nav id="mobile-menu" aria-label="Main navigation" data-node-id="1:291" hidden={!open} className="space-y-6 py-6">
        <ul className="flex flex-col gap-3 pb-6 shadow-[inset_0_-1px_0_#0000001a]" data-node-id="90:453">
          {sections.map(([label, section, sourceId], index) => (
            <li key={section} data-node-id={sourceId}>
              <a href={home ? `#${section}` : '/'} className="group flex items-start hover:text-[#575757] focus-visible:text-[#575757]" onClick={() => setOpen(false)}>
                {label}<span aria-hidden="true" className="text-[10px] leading-3 text-[#575757] group-hover:text-[#f44e00] group-focus-visible:text-[#f44e00]">0{index + 1}</span>
              </a>
            </li>
          ))}
        </ul>
        <a className="block w-fit text-[#575757] hover:underline" data-node-id="32:1914" href="https://drive.google.com/file/d/1gxKf3G2r5M1Ht1gj73WjIMpVmp8fsC3L/view?usp=sharing" target="_blank" rel="noopener noreferrer">Download my CV<span className="sr-only"> (opens in new tab)</span></a>
        <div className="flex gap-6">
          {contacts.map(([label, href, icon, id]) => (
            <a key={label} className="flex items-center gap-1" data-node-id={id} href={href} target="_blank" rel="noopener noreferrer">
              <img alt="" width={20} height={20} src={`/assets/${icon}`} />{label}
              {href.startsWith('mailto:') ? null : <span className="sr-only"> (opens in new tab)</span>}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}

const chapterIds = ['overview', 'the-challenge', 'what-i-did', 'design-approach', 'outcome']

export function ContentsLink({ className, linkTitle = 'Overview', number = '01 ', nodeId }: { className?: string; linkTitle?: string; number?: string; nodeId: string }) {
  return (
    <li data-node-id={nodeId} className="w-full">
      <a href={`#${chapterIds[Number(number) - 1]}`} className={`${className ?? ''} group relative block text-left`}>
        <span className="[word-break:break-word] flex items-start gap-[6px] font-['Rethink_Sans:Medium',sans-serif] text-[24px] leading-[29px] font-medium tracking-[-0.02em] min-[800px]:text-[26px] min-[800px]:leading-[31px] min-[1280px]:text-[30px] min-[1280px]:leading-[36px]">
          <span className="w-[28px] shrink-0 text-[#575757] group-hover:text-[#f44e00] group-focus-visible:text-[#f44e00] min-[800px]:w-[31px] min-[1280px]:w-[35px]">{number}</span>
          <span className="text-black group-hover:text-[#575757] group-focus-visible:text-[#575757]">{linkTitle}</span>
        </span>
      </a>
    </li>
  )
}
