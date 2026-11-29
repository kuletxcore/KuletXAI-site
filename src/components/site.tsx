import { Link } from '@tanstack/react-router'
import { LINKS } from '#/data/content'
import { openControls } from '#/components/controls-sheet'
import { openFinder } from '#/components/world-finder'

export function Logo({ className = 'h-8', lazy = false, sizes = '240px' }: { className?: string; lazy?: boolean; sizes?: string }) {
  return <img src="/brand/kuletxai-480.webp" srcSet="/brand/kuletxai-480.webp 480w, /brand/kuletxai-720.webp 720w, /brand/kuletxai-1200.webp 1200w" sizes={sizes} alt="KuletXAI" width={480} height={165} loading={lazy ? 'lazy' : undefined} className={`w-auto ${className}`} />
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-void/85 backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6">
        <Link to="/" aria-label="KuletXAI home" className="flex min-h-11 shrink-0 items-center transition-transform hover:scale-[1.03]">
          <Logo className="h-9 sm:h-10" />
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 font-gamer text-xs uppercase sm:gap-2 sm:text-sm">
          <button
            type="button"
            onClick={() => openFinder()}
            aria-haspopup="dialog"
            className="inline-flex min-h-11 items-center gap-1.5 border border-neon/60 px-2.5 text-neon hover:bg-neon hover:text-void"
          >
            <span aria-hidden>⌕</span> Find
            <kbd className="hidden border border-current px-1 font-gamer text-[9px] opacity-70 md:inline-block">/</kbd>
          </button>
          <Link to="/" hash="stories" className="hidden min-h-11 items-center px-2 text-mute hover:text-neon sm:inline-flex">
            Stories
          </Link>
          <Link to="/" hash="trimz" className="inline-flex min-h-11 items-center px-2 text-mute hover:text-neon">
            Trimz
          </Link>
          <Link to="/" hash="watch" className="hidden min-h-11 items-center px-2 text-mute hover:text-neon sm:inline-flex">
            Channels
          </Link>
          <a
            href={LINKS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center border border-neon px-3 text-neon hover:bg-neon hover:text-void sm:inline-flex"
          >
            Subscribe
          </a>
        </nav>
      </div>
    </header>
  )
}

export function SectionHead({ kicker, title, body }: { kicker: string; title: string; body?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="font-gamer text-sm text-neon">{kicker}</p>
      <h2 className="pixel mt-3 font-pixel text-4xl text-ink sm:text-5xl">{title}</h2>
      {body && <p className="mt-4 text-mute">{body}</p>}
    </div>
  )
}

export function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Logo className="h-12" lazy />
          <p className="mt-2 text-sm text-mute">AI storytelling. © {new Date().getFullYear()} KuletX.</p>
        </div>
        <nav aria-label="Elsewhere" className="flex flex-wrap items-center gap-x-2 font-gamer text-xs [&>a]:px-1">
          <a href={LINKS.isekai} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-mute hover:text-neon">
            IsekaiZero
          </a>
          <a href={LINKS.kageProfile} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-mute hover:text-neon">
            KageSekai
          </a>
          <a href={LINKS.trimz} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-mute hover:text-neon">
            Trimz
          </a>
          <a href={LINKS.youtube} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-mute hover:text-neon">
            YouTube
          </a>
        </nav>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <button
          type="button"
          onClick={openControls}
          className="inline-flex min-h-11 items-center gap-2 border border-line px-3 font-gamer text-[10px] uppercase text-mute hover:border-neon hover:text-neon"
        >
          <kbd className="border border-line px-1 text-[10px] text-ink">?</kbd> Controls
        </button>
      </div>
      <p className="mt-6 text-xs text-mute/70">
        Fonts: pixel faces by 00ff (hicchicc) and Obel Mono by Typographic Systems, under the{' '}
        <a href="/fonts/OFL-00ff.txt" className="underline hover:text-neon">
          SIL Open Font License
        </a>
        . Button prompts by Nicolae "Xelu" Berbece (CC0).
      </p>
    </footer>
  )
}
