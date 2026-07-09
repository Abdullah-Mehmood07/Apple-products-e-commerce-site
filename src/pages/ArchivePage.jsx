import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PRODUCTS } from '../data/products'

gsap.registerPlugin(ScrollTrigger)

function ArchiveCard({ product, index }) {
  const cardRef = useRef(null)
  const inquireRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 36 },
      {
        opacity: 0.7,
        y: 0,
        duration: 0.65,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 88%',
          once: true,
        },
      }
    )
  }, [])

  return (
    <div
      ref={cardRef}
      className="group relative flex flex-col"
      style={{ opacity: 0 }}
    >
      {/* Image zone */}
      <div
        className="relative overflow-hidden flex items-center justify-center"
        style={{
          background: `radial-gradient(ellipse 80% 70% at 50% 50%, rgba(${product.accentHue},0.04) 0%, rgba(5,5,5,1) 100%)`,
          aspectRatio: '4/5',
          border: '1px solid rgba(255,255,255,0.04)',
          filter: 'grayscale(0.4) brightness(0.7)',
        }}
      >
        {/* Placeholder geometry */}
        <div className="relative flex items-center justify-center w-32 h-40">
          <svg className="absolute ring-spin" width="140" height="140" viewBox="0 0 200 200">
            <polygon
              points="100,4 190,52 190,148 100,196 10,148 10,52"
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
              strokeDasharray="6 4"
            />
          </svg>
          <div
            className="relative flex items-center justify-center w-20 h-28"
            style={{
              background: 'linear-gradient(160deg, rgba(255,255,255,0.04) 0%, rgba(0,0,0,0.5) 100%)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <span className="text-3xl font-thin text-white/20">
              {product.id.slice(0, 2).toUpperCase()}
            </span>
          </div>
        </div>

        {/* Real image */}
        <img
          src={product.imageSrc}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-contain p-8"
          style={{ opacity: 0, transition: 'opacity 0.8s' }}
          onLoad={e => { e.currentTarget.style.opacity = 1 }}
          onError={e => { e.currentTarget.style.display = 'none' }}
        />

        {/* ARCHIVED chip */}
        <div
          className="absolute top-4 left-4 px-2.5 py-1 text-[9px] tracking-[0.3em] uppercase font-mono"
          style={{
            color: 'rgba(255,255,255,0.25)',
            border: '1px solid rgba(255,255,255,0.1)',
            background: 'rgba(0,0,0,0.4)',
            textDecoration: 'line-through',
            textDecorationColor: 'rgba(255,255,255,0.15)',
          }}
        >
          ARCHIVED
        </div>

        {/* Hover Inquire — replaces CTA */}
        <div
          className="absolute inset-0 flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 50%)' }}
        >
          <Link
            to={`/product/${product.id}`}
            className="px-6 py-2 text-[10px] tracking-[0.35em] uppercase transition-colors duration-200"
            style={{
              border: '1px solid rgba(255,255,255,0.18)',
              color: 'rgba(255,255,255,0.7)',
              background: 'rgba(0,0,0,0.6)',
            }}
            onClick={e => e.stopPropagation()}
          >
            Inquire
          </Link>
        </div>
      </div>

      {/* Info */}
      <div className="mt-4 flex items-start justify-between gap-2" style={{ opacity: 0.65 }}>
        <div>
          <p className="text-white/25 text-[9px] tracking-[0.4em] uppercase mb-1">{product.category}</p>
          <p className="text-white/60 text-sm tracking-[0.15em] uppercase font-light">{product.name}</p>
          <p className="text-white/30 text-[11px] tracking-[0.1em] mt-0.5">{product.tagline}</p>
        </div>
        <p className="text-white/40 text-sm font-light tracking-tight shrink-0 mt-5">{product.price}</p>
      </div>
    </div>
  )
}

export default function ArchivePage() {
  const headerRef = useRef(null)
  const bannerRef = useRef(null)
  const descRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }
    )
    gsap.fromTo(
      [bannerRef.current, descRef.current],
      { opacity: 0 },
      { opacity: 1, duration: 0.5, ease: 'power2.out', delay: 0.15, stagger: 0.08 }
    )
  }, [])

  return (
    <div className="min-h-screen bg-[#050505] pt-20">
      {/* Page header */}
      <div ref={headerRef} className="px-8 md:px-16 pt-16 pb-12 border-b border-white/[0.06]" style={{ opacity: 0 }}>
        <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-3">System // Vault</p>
        <h1 className="text-white font-thin text-[clamp(2.5rem,6vw,5rem)] leading-none tracking-[0.1em] uppercase">
          Archive
        </h1>
        <p ref={descRef} className="mt-4 text-white/30 text-sm tracking-wide max-w-md" style={{ opacity: 0 }}>
          Apple products that defined a season. Available while stock persists.
        </p>
      </div>

      {/* Warning banner */}
      <div
        ref={bannerRef}
        className="px-8 md:px-16 py-3.5 flex items-center gap-3 border-b border-white/[0.04]"
        style={{ opacity: 0, background: 'rgba(255,255,255,0.015)' }}
      >
        {/* Amber dot */}
        <span
          className="inline-block w-2 h-2 rounded-full shrink-0"
          style={{
            background: '#f59e0b',
            boxShadow: '0 0 6px #f59e0b88',
          }}
        />
        <p className="text-white/30 text-[10px] tracking-[0.35em] uppercase font-mono">
          Archived products ship from reserve stock. No restocking.
        </p>
      </div>

      {/* Grid */}
      <div className="px-8 md:px-16 py-14">
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {PRODUCTS.map((product, i) => (
            <ArchiveCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
