import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { Carousel } from '../components/Carousel'
import { getProject, projects } from '../data/projects'

export const Route = createFileRoute('/projekte/$id')({
  loader: ({ params }) => {
    const project = getProject(params.id)
    if (!project) throw notFound()
    return { project }
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [
      { title: `${loaderData.project.title} – Portfolio` },
      { name: 'description', content: loaderData.project.description },
      { property: 'og:image', content: loaderData.project.thumbnail },
    ] : [],
  }),
  component: ProjectPage,
})

function ProjectPage() {
  const { project: p } = Route.useLoaderData()
  const idx = projects.findIndex((x) => x.id === p.id)
  const prev = projects[idx - 1]
  const next = projects[idx + 1]

  return (
    <article className="wrap py-10 md:py-16">
      <Link to="/" hash="projekte" className="inline-flex min-h-11 items-center gap-2 text-muted hover:text-fg">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
        Alle Projekte
      </Link>
      <header className="mt-4 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <p className="text-warm">{p.category}</p>
          <h1 className="mt-2 !text-[clamp(2.2rem,5vw,3.9rem)]">{p.title}</h1>
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-line pt-4 text-sm">
          <div><dt className="text-muted">Zeitraum</dt><dd className="font-medium">{p.date}</dd></div>
          <div><dt className="text-muted">Werkzeuge</dt><dd className="font-medium">{p.tools.join(', ')}</dd></div>
        </dl>
      </header>

      <div className="mt-10"><Carousel images={p.images} title={p.title} /></div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="text-2xl">Über das Projekt</h2>
          <div className="mt-4 max-w-[38rem] space-y-4 font-serif text-xl leading-relaxed">
            {p.details.map((t) => <p key={t}>{t}</p>)}
          </div>
        </div>
        {p.files.length > 0 && (
          <div>
            <h2 className="text-2xl">Dateien</h2>
            <ul className="mt-4 space-y-3">
              {p.files.map((f) => (
                <li key={f.href}>
                  <a href={f.href} target="_blank" rel="noopener" className="btn btn-ghost w-full justify-between">
                    <span>{f.label}</span>
                    <span className="text-sm text-muted">{f.type.toUpperCase()}<span className="sr-only">, öffnet in neuem Tab</span></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <nav aria-label="Weitere Projekte" className="mt-16 flex flex-col gap-3 border-t border-line pt-8 sm:flex-row sm:justify-between">
        {prev ? <Link to="/projekte/$id" params={{ id: prev.id }} className="btn btn-ghost justify-start">Vorheriges Projekt: {prev.title}</Link> : <span />}
        {next ? <Link to="/projekte/$id" params={{ id: next.id }} className="btn btn-ghost justify-start sm:justify-end">Nächstes Projekt: {next.title}</Link> : <span />}
      </nav>
    </article>
  )
}
