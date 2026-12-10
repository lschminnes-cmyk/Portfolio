import { useState } from 'react'
import { Reveal } from './Reveal'
import { ProjectCard } from './ProjectCard'
import { allCategories, projects } from '../data/projects'

export function ProjectGrid() {
  const [cat, setCat] = useState<string | null>(null)
  const shown = cat ? projects.filter((p) => p.category === cat) : projects
  const chip = (active: boolean) =>
    `inline-flex min-h-11 items-center rounded-lg border px-4 text-[0.95rem] ${active ? 'border-accent bg-accent font-medium text-accent-fg' : 'border-line hover:bg-surface'}`

  return (
    <section id="projekte" aria-labelledby="projekte-titel" className="section bg-surface/60">
      <div className="wrap">
        <Reveal>
          <h2 id="projekte-titel">Projekte</h2>
          <p className="mt-4 max-w-prose text-muted">Ein Klick auf ein Projekt öffnet die Bilder im Karussell, dort lassen sie sich auch im Vollbild ansehen.</p>
        </Reveal>
        <div role="group" aria-label="Projekte nach Kategorie filtern" className="mt-8 flex flex-wrap gap-2">
          <button type="button" aria-pressed={cat === null} onClick={() => setCat(null)} className={chip(cat === null)}>Alle</button>
          {allCategories.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={chip(cat === c)}>{c}</button>
          ))}
        </div>
        <p className="sr-only" role="status">{shown.length} Projekte angezeigt</p>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {shown.map((p) => (
            <li key={p.id}><Reveal className="h-full"><ProjectCard project={p} /></Reveal></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
