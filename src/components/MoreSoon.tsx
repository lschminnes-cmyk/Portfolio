import { Reveal } from './Reveal'

export function MoreSoon() {
  return (
    <section id="mehr" aria-labelledby="mehr-titel" className="section">
      <div className="wrap">
        <Reveal className="rounded-2xl bg-accent p-8 text-accent-fg sm:p-14">
          <h2 id="mehr-titel">Und das war noch nicht alles.</h2>
          <p className="mt-4 max-w-prose text-lg opacity-90">Weitere kreative Projekte sind bereits in Arbeit und werden hier bald ergänzt.</p>
          <div aria-hidden="true" className="mt-10 grid grid-cols-3 gap-3 sm:gap-6">
            {[0, 1, 2].map((i) => <div key={i} className="aspect-[4/3] rounded-xl border-2 border-dashed border-current opacity-40" />)}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
