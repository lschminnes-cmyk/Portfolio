import { useEffect, useState } from 'react'

function apply(dark: boolean) {
  const root = document.documentElement
  root.classList.add('theme-anim')
  root.classList.toggle('dark', dark)
  root.style.colorScheme = dark ? 'dark' : 'light'
  window.setTimeout(() => root.classList.remove('theme-anim'), 400)
}

export function ThemeToggle() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'))
    const mq = matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      let stored: string | null = null
      try { stored = localStorage.getItem('theme') } catch { /* Speicher gesperrt */ }
      if (!stored) { apply(mq.matches); setDark(mq.matches) }
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const toggle = () => {
    const next = !dark
    setDark(next)
    apply(next)
    try { localStorage.setItem('theme', next ? 'dark' : 'light') } catch { /* Speicher gesperrt */ }
  }

  return (
    <button type="button" onClick={toggle} aria-pressed={dark}
      className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-3 text-sm font-medium hover:bg-surface">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {dark
          ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>
          : <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />}
      </svg>
      <span className="hidden lg:inline">Dunkelmodus</span>
      <span className="sr-only lg:hidden">Dunkelmodus</span>
    </button>
  )
}
