import { Reveal } from './Reveal'
import { allCategories, allTools } from '../data/projects'
import { site } from '../data/site'

export function About() {
  return (
    <section id="ueber-mich" aria-labelledby="about-titel" className="section">
      <Reveal className="wrap grid gap-10 md:grid-cols-[1.3fr_1fr] md:gap-16">
        <div>
          <h2 id="about-titel">Über mich</h2>
          <div className="mt-6 max-w-[38rem] space-y-4 font-serif text-xl leading-relaxed">
            {site.about.map((t) => <p key={t}>{t}</p>)}
          </div>
        </div>
        <dl className="space-y-8 border-t border-line pt-8 md:border-l md:border-t-0 md:pl-10 md:pt-0">
          <div>
            <dt className="font-semibold">Gestalterische Interessen</dt>
            <dd className="mt-2 text-muted">{allCategories.join(', ')}</dd>
          </div>
          <div>
            <dt className="font-semibold">Werkzeuge</dt>
            <dd className="mt-2 text-muted">{allTools.join(', ')}</dd>
          </div>
        </dl>
      </Reveal>
    </section>
  )
}
