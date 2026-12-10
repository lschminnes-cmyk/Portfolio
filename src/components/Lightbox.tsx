import { useEffect, useRef } from 'react'
import type { ProjectImage } from '../data/projects'

type Props = { images: ProjectImage[]; index: number | null; onIndex: (i: number) => void; onClose: (last: number) => void }

export function Lightbox({ images, index, onIndex, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const touchX = useRef<number | null>(null)
  const last = useRef(0)
  const open = index !== null
  if (index !== null) last.current = index

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  const step = (dir: number) => {
    if (index === null) return
    const n = index + dir
    if (n >= 0 && n < images.length) onIndex(n)
  }
  const img = index !== null ? images[index] : null

  return (
    <dialog ref={ref} aria-label="Bildansicht" onClose={() => onClose(last.current)}
      onClick={(e) => { if (e.target === ref.current) ref.current?.close() }}
      onKeyDown={(e) => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1) }}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        touchX.current = null
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none flex-col items-center justify-center bg-transparent p-0 text-white backdrop:bg-black/90 open:flex">
      {img && index !== null && (
        <>
          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3 sm:p-5">
            <p aria-live="polite" className="rounded-lg bg-black/50 px-3 py-2 text-sm">Bild {index + 1} von {images.length}</p>
            <button type="button" autoFocus onClick={() => ref.current?.close()}
              className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-black/60 px-4 font-medium hover:bg-black/80">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
              Schließen
            </button>
          </div>
          <img src={img.src} alt={img.alt} width={img.width} height={img.height} className="max-h-[78dvh] max-w-[92vw] object-contain" />
          <p className="mt-4 max-w-[90vw] px-4 text-center text-sm text-white/85 sm:max-w-2xl">{img.alt}</p>
          <div className="absolute inset-x-0 bottom-1/2 flex translate-y-1/2 justify-between px-2 sm:px-5">
            {([-1, 1] as const).map((dir) => (
              <button key={dir} type="button" onClick={() => step(dir)} disabled={index + dir < 0 || index + dir >= images.length}
                aria-label={dir < 0 ? 'Vorheriges Bild' : 'Nächstes Bild'}
                className="inline-flex size-12 items-center justify-center rounded-full bg-black/60 hover:bg-black/80 disabled:invisible">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={dir < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
                </svg>
              </button>
            ))}
          </div>
        </>
      )}
    </dialog>
  )
}
