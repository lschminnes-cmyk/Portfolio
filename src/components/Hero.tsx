import { Link } from '@tanstack/react-router'
import { getProject } from '../data/projects'
import { site } from '../data/site'

const picks = ['aroma-magazin', 'neon-drift', 'illustrationen'].map((id) => getProject(id)!)

export function Hero() {
  return (
    <section id="start" aria-labelledby="hero-titel" className="wrap grid items-center gap-12 pb-16 pt-12 md:pb-24 md:pt-20 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
      <div>
        <p className="text-lg text-warm">Willkommen auf meiner Portfolio-Website.</p>
        <h1 id="hero-titel" className="mt-3">Ich bin {site.name}.</h1>
        <p className="mt-5 font-serif text-2xl text-accent-text sm:text-3xl">{site.role}</p>
        <p className="mt-6 max-w-[34rem] text-lg text-muted">{site.intro}</p>
        <Link to="/" hash="projekte" className="btn btn-primary mt-9 w-full sm:w-auto">Meine Projekte entdecken</Link>
      </div>
      <ul aria-label="Ausgewählte Projekte" className="grid grid-cols-3 gap-3 sm:gap-5">
        {picks.map((p, i) => (
          <li key={p.id} className={i === 1 ? 'mt-8 sm:mt-14' : ''}>
            <Link to="/projekte/$id" params={{ id: p.id }} aria-label={`Projekt ansehen: ${p.title}`}
              className="group block aspect-[3/4] overflow-hidden rounded-xl border border-line bg-surface-2">
              <img src={p.thumbnail} alt="" width={600} height={800} decoding="async" fetchPriority={i === 0 ? 'high' : undefined}
                className="size-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
