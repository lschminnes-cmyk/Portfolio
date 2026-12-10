import { createFileRoute } from '@tanstack/react-router'
import { isPlaceholder, site } from '../data/site'

export const Route = createFileRoute('/impressum')({
  head: () => ({
    meta: [
      { title: `Impressum – ${site.name}` },
      { name: 'robots', content: 'noindex' },
    ],
  }),
  component: Legal,
})

const P = ({ v }: { v: string }) =>
  isPlaceholder(v) ? (
    <span className="placeholder-mark">
      {v}
      <span className="sr-only"> (Platzhalter)</span>
    </span>
  ) : (
    <>{v}</>
  )

function Legal() {
  const l = site.legal

  return (
    <div className="wrap py-14 md:py-24">
      <h1 className="!text-[clamp(2.4rem,5.5vw,4rem)]">Impressum</h1>

      <div className="mt-10 grid max-w-2xl gap-10">
        {/* Anbieter */}
        <section aria-labelledby="i-anbieter">
          <h2 id="i-anbieter" className="text-2xl">
            Angaben gemäß § 5 TMG
          </h2>
          <address className="mt-3 not-italic leading-relaxed">
            <P v={l.name} />
            <br />
            {l.address.map((a) => (
              <span key={a}>
                <P v={a} />
                <br />
              </span>
            ))}
          </address>
        </section>

        {/* Kontakt */}
        <section aria-labelledby="i-kontakt">
          <h2 id="i-kontakt" className="text-2xl">
            Kontakt
          </h2>
          <p className="mt-3 leading-relaxed">
            E-Mail: <P v={l.email} />
            <br />
            Telefon: <P v={l.phone} />
          </p>
        </section>

        {/* Verantwortlich */}
        <section aria-labelledby="i-verantwortlich">
          <h2 id="i-verantwortlich" className="text-2xl">
            Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
          </h2>
          <p className="mt-3 leading-relaxed">
            <P v={l.responsible} />
          </p>
        </section>

        {/* Haftungsausschluss */}
        <section aria-labelledby="i-haftung">
          <h2 id="i-haftung" className="text-2xl">
            Haftungsausschluss
          </h2>

          <h3 className="mt-6 text-lg font-medium">Haftung für Inhalte</h3>
          <p className="mt-2 leading-relaxed text-balance">
            Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für die
            Richtigkeit, Vollständigkeit und Aktualität der Inhalte kann jedoch keine
            Gewähr übernommen werden. Als Diensteanbieter bin ich gemäß § 7 Abs. 1 TMG
            für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
            verantwortlich. Nach §§ 8 bis 10 TMG bin ich als Diensteanbieter jedoch
            nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu
            überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige
            Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der
            Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon
            unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der
            Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von
            entsprechenden Rechtsverletzungen werde ich diese Inhalte umgehend entfernen.
          </p>

          <h3 className="mt-6 text-lg font-medium">Haftung für Links</h3>
          <p className="mt-2 leading-relaxed text-balance">
            Diese Website enthält ggf. Links zu externen Websites Dritter, auf deren
            Inhalte ich keinen Einfluss habe. Deshalb kann ich für diese fremden Inhalte
            auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets
            der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die
            verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche
            Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der
            Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der
            verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer
            Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen
            werde ich derartige Links umgehend entfernen.
          </p>

          <h3 className="mt-6 text-lg font-medium">Urheberrecht</h3>
          <p className="mt-2 leading-relaxed text-balance">
            Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten
            unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung,
            Verbreitung und jede Art der Verwertung außerhalb der Grenzen des
            Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors
            bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten,
            nicht kommerziellen Gebrauch gestattet. Soweit die Inhalte auf dieser Seite
            nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter
            beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet.
            Solltest du trotzdem auf eine Urheberrechtsverletzung aufmerksam werden,
            bitte ich um einen entsprechenden Hinweis. Bei Bekanntwerden von
            Rechtsverletzungen werde ich derartige Inhalte umgehend entfernen.
          </p>
        </section>
      </div>
    </div>
  )
}
