import { Link, createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

function NotFound() {
  return (
    <div className="wrap section">
      <h1 className="text-4xl">Seite nicht gefunden</h1>
      <p className="mt-4 max-w-prose text-muted">Diese Adresse gibt es nicht (mehr). Von der Startseite aus kommst du zu allen Projekten.</p>
      <Link to="/" className="btn btn-primary mt-8">Zur Startseite</Link>
    </div>
  )
}

export function getRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: 'intent',
    defaultNotFoundComponent: NotFound,
  })
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
