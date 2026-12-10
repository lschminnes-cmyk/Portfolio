import { useEffect, useRef, useState } from 'react'
import { Link, useRouterState } from '@tanstack/react-router'
import { ThemeToggle } from './ThemeToggle'
import { site } from '../data/site'

const items = [
  { label: 'Start', to: '/', hash: undefined, id: 'start' },
  { label: 'Über mich', to: '/', hash: 'ueber-mich', id: 'ueber-mich' },
  { label: 'Projekte', to: '/', hash: 'projekte', id: 'projekte' },
  { label: 'Kontakt', to: '/kontakt', hash: undefined, id: 'kontakt' },
  { label: 'Impressum', to: '/impressum', hash: undefined, id: 'impressum' },
] as const

const spyIds = ['ueber-mich', 'projekte', 'mehr']

export function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const [spy, setSpy] = useState('start')
  const [open, setOpen] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (pathname !== '/') return
    const onScroll = () => {
      let current = 'start'
      for (const id of spyIds) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 140) current = id === 'mehr' ? 'projekte' : id
      }
      setSpy(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  useEffect(() => setOpen(false), [pathname])

  const currentId = pathname === '/' ? spy : pathname.startsWith('/projekte') ? 'projekte' : pathname.slice(1)

  const links = (cls: string) =>
    items.map((it) => {
      const current = it.id === currentId
      return (
        <li key={it.id}>
          <Link to={it.to} hash={it.hash} onClick={() => setOpen(false)}
            aria-current={current ? (it.to === '/' ? 'location' : 'page') : undefined}
            className={`${cls} ${current ? 'font-semibold underline decoration-warm decoration-2 underline-offset-8' : 'text-muted hover:text-fg'}`}>
            {it.label}
          </Link>
        </li>
      )
    })

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md"
      onKeyDown={(e) => { if (e.key === 'Escape' && open) { setOpen(false); btn.current?.focus() } }}>
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link to="/" className="font-serif text-xl font-medium tracking-tight">{site.name}</Link>
        <nav aria-label="Hauptnavigation" className="hidden md:block">
          <ul className="flex items-center gap-1">{links('inline-flex min-h-11 items-center px-3 text-[0.95rem]')}</ul>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button ref={btn} type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-line hover:bg-surface md:hidden">
            <span className="sr-only">Menü</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      <nav id="mobile-menu" aria-label="Hauptnavigation mobil" hidden={!open} className="border-t border-line bg-bg md:hidden">
        <ul className="wrap flex flex-col py-2">{links('flex min-h-12 items-center text-lg')}</ul>
      </nav>
    </header>
  )
}
