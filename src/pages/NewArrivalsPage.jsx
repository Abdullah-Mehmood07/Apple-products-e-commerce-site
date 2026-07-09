import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { PRODUCTS } from '../data/products'

const NEW_PRODUCTS = PRODUCTS.slice(0, 3)

function NewProductCard({ product, index }) {
  const cardRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out', delay: 0.2 + index * 0.1 }
    )
  }, [index])

  return (
    <Link
      to={`/product/${product.id}`}
      ref={cardRef}
      className="group relative flex flex-col"
      style={{ opacity: 0 }}
    >
      {/* Image zone */}
      <div
        className="relative overflow-hidden flex items-center justify-center"
        style={{
          background: `radial-gradient(ellipse 80% 70% at 50% 50%, rgba(${product.accentHue},0.07) 0%, rgba(5,5,5,1) 100%)`,
          aspectRatio: '4/5',
          border: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        {/* Placeholder geometry */}
        <div className="relative flex items-center justify-center w-32 h-40">
          <svg className="absolute ring-spin" width="140" height="140" viewBox="0 0 200 200">
            <polygon
              points="100,4 190,52 190,148 100,196 10,148 10,52"
              fill="none"
              stroke={`rgba(${product.accentHue},0.15)`}
              strokeWidth="1"
              strokeDasharray="6 4"
            />
          </svg>
          <div
            className="relative flex items-center justify-center w-20 h-28"
            style={{
              background: `linear-gradient(160deg, rgba(${product.accentHue},0.1) 0%, rgba(0,0,0,0.5) 100%)`,
              border: `1px solid rgba(${product.accentHue},0.2)`,
            }}
          >
            <span className="text-3xl font-thin" style={{ color: `rgba(${product.accentHue},0.3)` }}>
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

        {/* NEW badge — top right */}
        <div
          className="absolute top-4 right-4 px-2.5 py-1 text-[9px] tracking-[0.3em] uppercase font-mono"
          style={{
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.18)',
            color: 'rgba(255,255,255,0.9)',
          }}
        >
          NEW
        </div>

        {/* Product badge — top left */}
        <div
          className="absolute top-4 left-4 flex items-center gap-1.5 px-2.5 py-1 text-[9px] tracking-[0.25em] uppercase font-mono"
          style={{
            color: product.badgeColor,
            border: `1px solid ${product.badgeColor}33`,
            background: `${product.badgeColor}11`,
          }}
        >
          <svg width="6" height="6" viewBox="0 0 10 10">
            <polygon
              points="5,0 6.2,3.8 10,3.8 7,6.1 8.1,10 5,7.6 1.9,10 3,6.1 0,3.8 3.8,3.8"
              fill={product.badgeColor}
            />
          </svg>
          {product.badge}
        </div>

        {/* Hover CTA */}
        <div
          className="absolute inset-0 flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)' }}
        >
          <span
            className="px-6 py-2 text-[10px] tracking-[0.35em] uppercase text-black"
            style={{ background: `rgb(${product.accentHue})` }}
          >
            View Details
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="mt-4 flex items-start justify-between gap-2">
        <div>
          <p className="text-white/30 text-[9px] tracking-[0.4em] uppercase mb-1">{product.category}</p>
          <p className="text-white text-sm tracking-[0.15em] uppercase font-light group-hover:text-white/80 transition-colors">
            {product.name}
          </p>
          <p className="text-white/40 text-[11px] tracking-[0.1em] mt-0.5">{product.tagline}</p>
        </div>
        <p className="text-white/70 text-sm font-light tracking-tight shrink-0 mt-5">{product.price}</p>
      </div>
    </Link>
  )
}

export default function NewArrivalsPage() {
  const headerRef = useRef(null)
  const bannerRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }
    )
    gsap.fromTo(
      bannerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5, ease: 'power2.out', delay: 0.15 }
    )
  }, [])

  return (
    <div className="min-h-screen bg-[#050505] pt-20">
      {/* Page header */}
      <div ref={headerRef} className="px-8 md:px-16 pt-16 pb-12 border-b border-white/[0.06]" style={{ opacity: 0 }}>
        <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-3">System // New Inventory</p>
        <h1 className="text-white font-thin text-[clamp(2.5rem,6vw,5rem)] leading-none tracking-[0.1em] uppercase">
          New Arrivals
        </h1>
        <p className="mt-4 text-white/30 text-sm tracking-wide max-w-md">
          First allocations. Direct from Apple. These products have not been available in this collection until now.
        </p>
      </div>

      {/* Banner strip */}
      <div
        ref={bannerRef}
        className="px-8 md:px-16 py-3.5 flex items-center gap-3 border-b border-white/[0.04]"
        style={{ opacity: 0, background: 'rgba(255,255,255,0.02)' }}
      >
        {/* Blinking green dot */}
        <span
          className="inline-block w-2 h-2 rounded-full shrink-0"
          style={{
            background: '#22c55e',
            boxShadow: '0 0 6px #22c55e',
            animation: 'placeholder-pulse 1.8s ease-in-out infinite',
          }}
        />
        <p className="text-white/35 text-[10px] tracking-[0.35em] uppercase font-mono">
          Restocked weekly. Limited allocation per drop.
        </p>
      </div>

      {/* Grid */}
      <div className="px-8 md:px-16 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 max-w-5xl">
          {NEW_PRODUCTS.map((product, i) => (
            <NewProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
