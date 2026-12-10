import { useEffect, useRef, useState, type ReactNode } from 'react'

/** Blendet Inhalte unterhalb des sichtbaren Bereichs beim Scrollen sanft ein. Ohne JS oder bei reduzierter Bewegung bleibt alles sichtbar. */
export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<'idle' | 'hidden' | 'shown'>('idle')

  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight) return
    setState('hidden')
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setState('shown'); io.disconnect() }
    }, { rootMargin: '0px 0px -8% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const cls = state === 'hidden' ? 'reveal-hidden' : state === 'shown' ? 'reveal-shown' : ''
  return <div ref={ref} className={`${className} ${cls}`}>{children}</div>
}
