import { Link } from '@tanstack/react-router'
import { site } from '../data/site'

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="wrap flex flex-col gap-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {site.name} · {site.role}</p>
        <nav aria-label="Rechtliches und Kontakt">
          <ul className="flex gap-5">
            <li><Link to="/kontakt" className="inline-flex min-h-11 items-center hover:text-fg">Kontakt</Link></li>
            <li><Link to="/impressum" className="inline-flex min-h-11 items-center hover:text-fg">Impressum</Link></li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
