import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import appCss from '../styles.css?url'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { site } from '../data/site'

// Setzt das Farbschema vor dem ersten Rendern: gespeicherte Wahl hat Vorrang vor prefers-color-scheme.
const themeScript = `(function(){try{var s=localStorage.getItem('theme');var d=s?s==='dark':matchMedia('(prefers-color-scheme: dark)').matches;var r=document.documentElement;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'light'}catch(e){}})()`

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: `${site.name} – Portfolio Mediengestaltung` },
      { name: 'description', content: `Portfolio von ${site.name}, ${site.role}: Editorial, Plakate, Logos, Illustration und Bildbearbeitung.` },
      { name: 'theme-color', content: '#f7f4ec' },
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: `${site.name} – Portfolio Mediengestaltung` },
      { property: 'og:description', content: site.intro },
      { property: 'og:locale', content: 'de_DE' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
    ],
  }),
  component: () => <Shell><Outlet /></Shell>,
})

function Shell({ children }: { children: ReactNode }) {
  return (
    <html lang="de" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className="sr-only z-50 rounded-lg bg-accent px-4 py-3 text-accent-fg focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Zum Inhalt springen</a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <Scripts />
      </body>
    </html>
  )
}
