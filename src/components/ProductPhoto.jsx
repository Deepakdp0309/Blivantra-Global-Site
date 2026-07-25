import { useEffect, useRef } from 'react'

const photos = {
  onion: {
    src: 'https://images.unsplash.com/photo-1639172486437-28d0e1ce6493?auto=format&fit=crop&w=800&q=70',
    alt: 'Fresh red onions before dehydration',
    credit: 'Nick Fewings / Unsplash',
  },
  garlic: {
    src: 'https://images.unsplash.com/photo-1503097325940-ae094fdb97ba?auto=format&fit=crop&w=800&q=70',
    alt: 'Garlic cloves before dehydration',
    credit: 'Mike Kenneally / Unsplash',
  },
  onionPowder: {
    src: 'https://images.unsplash.com/photo-1543376798-62217a8d85cc?auto=format&fit=crop&w=800&q=70',
    alt: 'A bowl of fine dehydrated powder',
    credit: 'Luísa Schetinger / Unsplash',
  },
  redPowder: {
    src: 'https://images.unsplash.com/photo-1547332226-395d746d139a?auto=format&fit=crop&w=800&q=70',
    alt: 'Deep red dehydrated powder in a white bowl',
    credit: 'Andy Holmes / Unsplash',
  },
  spicePowder: {
    src: 'https://images.unsplash.com/photo-1641296834707-bbe46429d945?auto=format&fit=crop&w=800&q=70',
    alt: 'Dehydrated spice powders on steel spoons',
    credit: 'Sonika Agarwal / Unsplash',
  },
  spiceTable: {
    src: 'https://images.unsplash.com/photo-1716816211590-c15a328a5ff0?auto=format&fit=crop&w=800&q=70',
    alt: 'A spread of dried spices and powders',
    credit: 'Anju Ravindranath / Unsplash',
  },
  farm: {
    src: 'https://images.unsplash.com/photo-1600150806237-a7dffed6b53c?auto=format&fit=crop&w=800&q=70',
    alt: 'Farmland in Tamil Nadu, India',
    credit: 'Deepak Kumar / Unsplash',
  },
}

const prefersReduced =
  typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false

export default function ProductPhoto({ variant = 'onion', height = 160, showCredit = true, pan = true }) {
  const p = photos[variant] || photos.onion
  const frameRef = useRef(null)
  const imgRef = useRef(null)

  useEffect(() => {
    if (!pan || prefersReduced) return
    let ticking = false
    const range = 22 // px the image can shift within the frame

    function apply() {
      const frame = frameRef.current
      const img = imgRef.current
      if (!frame || !img) return
      const rect = frame.getBoundingClientRect()
      const progress = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight
      const offset = Math.max(-1, Math.min(1, progress)) * range
      img.style.transform = `translate3d(0, ${offset}px, 0) scale(1.14)`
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
  }, [pan])

  return (
    <div ref={frameRef} style={{ position: 'relative', height, overflow: 'hidden' }}>
      <img
        ref={imgRef}
        src={p.src}
        alt={p.alt}
        loading="lazy"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
          transform: pan ? 'scale(1.14)' : 'none',
        }}
      />
      {showCredit && (
        <span
          style={{
            position: 'absolute',
            right: 8,
            bottom: 6,
            fontSize: 10,
            color: 'rgba(255,255,255,0.85)',
            textShadow: '0 1px 2px rgba(0,0,0,0.6)',
          }}
        >
          {p.credit}
        </span>
      )}
    </div>
  )
}
