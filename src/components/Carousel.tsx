import { useRef, useState } from 'react'
import { Lightbox } from './Lightbox'
import type { ProjectImage } from '../data/projects'

export function Carousel({ images, title }: { images: ProjectImage[]; title: string }) {
  const track = useRef<HTMLUListElement>(null)
  const [i, setI] = useState(0)
  const [zoom, setZoom] = useState<number | null>(null)
  const n = images.length

  const go = (to: number) => {
    const el = track.current
    if (el) el.scrollTo({ left: Math.max(0, Math.min(n - 1, to)) * el.clientWidth })
  }
  const jump = (to: number) => {
    const el = track.current
    if (el) { el.style.scrollBehavior = 'auto'; el.scrollLeft = to * el.clientWidth; el.style.scrollBehavior = '' }
  }

  return (
    <div role="region" aria-roledescription="Karussell" aria-label={`Bilder zu ${title}`}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1) }
        if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1) }
      }}>
      <div className="relative">
        <ul ref={track} tabIndex={0} aria-label="Bilderliste, mit Pfeiltasten blättern"
          onScroll={(e) => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="carousel-track flex snap-x snap-mandatory overflow-x-auto rounded-xl bg-surface-2">
          {images.map((im, k) => (
            <li key={im.src} role="group" aria-roledescription="Folie" aria-label={`${k + 1} von ${n}`} className="w-full shrink-0 snap-center">
              <button type="button" onClick={() => setZoom(k)} aria-label={`Bild ${k + 1} vergrößern: ${im.alt}`}
                className="flex h-[min(72dvh,46rem)] w-full cursor-zoom-in items-center justify-center p-3 sm:p-6">
                <img src={im.src} alt={im.alt} width={im.width} height={im.height} loading={k === 0 ? 'eager' : 'lazy'} decoding="async"
                  draggable={false} className="max-h-full max-w-full object-contain" />
              </button>
            </li>
          ))}
        </ul>
        {n > 1 && ([-1, 1] as const).map((dir) => (
          <button key={dir} type="button" onClick={() => go(i + dir)} disabled={i + dir < 0 || i + dir >= n}
            aria-label={dir < 0 ? 'Vorheriges Bild' : 'Nächstes Bild'}
            className={`absolute top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-bg/90 shadow-sm hover:bg-bg disabled:invisible ${dir < 0 ? 'left-2 sm:left-4' : 'right-2 sm:right-4'}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={dir < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
            </svg>
          </button>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between gap-4">
        <p className="text-sm text-muted" aria-live="polite">Bild {i + 1} von {n} · Klicken zum Vergrößern</p>
        {n > 1 && (
          <div className="flex flex-wrap justify-end">
            {images.map((im, k) => (
              <button key={im.src} type="button" onClick={() => go(k)} aria-label={`Zu Bild ${k + 1}`} aria-current={k === i}
                className="group inline-flex size-6 items-center justify-center">
                <span className={`block rounded-full border border-warm ${k === i ? 'size-3.5 bg-warm' : 'size-2.5'}`} />
              </button>
            ))}
          </div>
        )}
      </div>
      <Lightbox images={images} index={zoom} onIndex={setZoom} onClose={(last) => { setZoom(null); setI(last); jump(last) }} />
    </div>
  )
}
