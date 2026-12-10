import { Link } from '@tanstack/react-router'
import type { Project } from '../data/projects'

export function ProjectCard({ project: p }: { project: Project }) {
  return (
    <Link to="/projekte/$id" params={{ id: p.id }}
      className="group block h-full overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-warm">
      <div className="aspect-[4/5] overflow-hidden bg-surface-2">
        <img src={p.thumbnail} alt="" loading="lazy" decoding="async"
          className={`size-full transition-transform duration-500 motion-safe:group-hover:scale-[1.04] ${p.thumbFit === 'contain' ? 'object-contain p-4' : 'object-cover'}`} />
      </div>
      <div className="p-5">
        <p className="text-sm text-warm">{p.category}</p>
        <h3 className="mt-1 underline decoration-transparent decoration-1 underline-offset-4 transition-colors group-hover:decoration-current">{p.title}</h3>
        <p className="mt-2 text-[0.95rem] text-muted">{p.description}</p>
        <p className="mt-3 text-sm text-muted">{p.tools.join(', ')}</p>
      </div>
    </Link>
  )
}
