import { useEffect, useRef } from 'react'

const prefersReduced =
  typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false

export default function Parallax({ speed = 0.15, children, style, className }) {
  const ref = useRef(null)

  useEffect(() => {
    if (prefersReduced) return
    let ticking = false

    function apply() {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const center = rect.top + rect.height / 2 - window.innerHeight / 2
      const offset = center * -speed
      el.style.transform = `translate3d(0, ${offset}px, 0)`
      ticking = false
    }

    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(apply)
        ticking = true
      }
    }

    apply()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [speed])

  return (
    <div ref={ref} className={className} style={{ willChange: 'transform', ...style }}>
      {children}
    </div>
  )
}
