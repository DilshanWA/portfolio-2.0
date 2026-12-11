import { ArrowUpRight, Menu, X } from 'lucide-react'
import Image from 'next/image'

type NavBarProps = {
  menuOpen: boolean
  setMenuOpen: (open: boolean) => void
}

export default function NavBar({ menuOpen, setMenuOpen }: NavBarProps) {
  return (
    <header className="sticky top-4 z-50 mx-auto mt-4 flex min-h-[72px] w-[min(1160px,calc(100%_-_96px))] items-center justify-between rounded-2xl border border-white/10 bg-[#181112]/75 px-6 shadow-[0_16px_48px_rgba(0,0,0,.32)] backdrop-blur-xl max-[980px]:w-[min(1160px,calc(100%_-_56px))] max-[760px]:top-2 max-[760px]:mt-2 max-[760px]:min-h-[64px] max-[760px]:w-[min(620px,calc(100%_-_36px))] max-[760px]:rounded-xl max-[760px]:px-4">
      <a className="flex items-center gap-3 text-[13px] tracking-[.01em] max-[760px]:text-[12px]" href="#top" aria-label="Dilshan Arachchige home">
        <span className="grid size-9 place-items-center rounded-full border border-accent-bright/55 font-display text-[13px] text-accent-bright max-[760px]:size-[33px]">
          <Image src="/my_logo.png" alt="Dilshan Arachchige" width={20} height={20}/>
        </span><b className="font-medium">Dilshan Arachchige</b>
      </a>
      <nav id="primary-navigation" className={`flex items-center gap-[clamp(16px,2.4vw,34px)] max-[980px]:gap-[14px] max-[760px]:absolute max-[760px]:top-[calc(100%+8px)] max-[760px]:right-0 max-[760px]:left-0 max-[760px]:z-[5] max-[760px]:flex-col max-[760px]:items-stretch max-[760px]:gap-0 max-[760px]:rounded-xl max-[760px]:border max-[760px]:border-white/10 max-[760px]:bg-[#181112]/95 max-[760px]:p-5 max-[760px]:shadow-[0_16px_48px_rgba(0,0,0,.32)] max-[760px]:backdrop-blur-xl ${menuOpen ? 'max-[760px]:flex' : 'max-[760px]:hidden'}`} aria-label="Main navigation">
        {[
          ['about', 'About'],
          ['experience', 'Experience'],
          ['projects', 'Projects'],
          ['expertise', 'Skills'],
          ['background', 'Education'],
          ['contact', 'Contact'],
        ].map(([id, label]) => (
          <a className="text-[11px] tracking-[.11em] text-muted uppercase transition-colors hover:text-accent-bright max-[980px]:text-[9px] max-[760px]:border-b max-[760px]:border-border max-[760px]:px-0.5 max-[760px]:py-[13px] max-[760px]:text-[10px] max-[760px]:last:border-0" key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <a className="inline-flex items-center gap-2 rounded-full border border-accent-bright/45 px-[15px] py-3 text-[10px] tracking-[.11em] text-foreground uppercase transition-colors hover:border-accent-bright hover:bg-accent-soft max-[760px]:min-h-[38px] max-[760px]:px-[11px] max-[760px]:py-0 max-[760px]:text-[9px]" href="mailto:dilshan.t.arachchige@gmail.com">
          Get in touch <ArrowUpRight aria-hidden="true" className="size-[15px] max-[760px]:w-[13px]" />
        </a>
        <button
          className="hidden size-10 items-center justify-center border border-border bg-transparent p-0 text-foreground max-[760px]:flex"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}
