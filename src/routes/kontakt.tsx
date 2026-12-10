import { createFileRoute } from '@tanstack/react-router'
import { isPlaceholder, site } from '../data/site'

export const Route = createFileRoute('/kontakt')({
  head: () => ({ meta: [{ title: `Kontakt – ${site.name}` }, { name: 'description', content: `Kontaktdaten von ${site.name}.` }] }),
  component: Contact,
})

function Value({ v }: { v: string }) {
  return isPlaceholder(v)
    ? <span className="placeholder-mark">{v}<span className="sr-only"> (Platzhalter)</span></span>
    : <>{v}</>
}

function Contact() {
  const c = site.contact
  return (
    <div className="wrap py-14 md:py-24">
      <h1 className="!text-[clamp(2.4rem,5.5vw,4rem)]">Kontakt</h1>
      <p className="mt-4 max-w-prose text-lg text-muted">
        Sie haben Fragen zu einem Projekt oder möchten zusammenarbeiten? Schreiben Sie mir gern.
      </p>
      <a href={`mailto:${c.email}`} className="btn btn-primary mt-8 w-full sm:w-auto">
        E-Mail schreiben
      </a>
      <dl className="mt-12 max-w-2xl divide-y divide-line border-y border-line">
        {[['Name', site.name], ['E-Mail', c.email], ['Telefon', c.phone], ['Standort', c.location]].map(([k, v]) => (
          <div key={k} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr]">
            <dt className="text-muted">{k}</dt>
            <dd>
              {k === 'E-Mail' ? (
                <a href={`mailto:${v}`} className="underline underline-offset-4 hover:text-accent-text">
                  {v}
                </a>
              ) : (
                <Value v={v} />
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}