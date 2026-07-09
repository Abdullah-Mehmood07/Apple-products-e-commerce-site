import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PRODUCTS } from '../data/products'

gsap.registerPlugin(ScrollTrigger)

const LEGENDARY_PRODUCTS = PRODUCTS.filter(p => p.badge === 'LEGENDARY')

// Hardcoded mock remaining counts per product
const REMAINING = {
  'iphone-16-pro-max': 42,
  'macbook-pro-16-m4-max': 18,
}

function LimitedCard({ product, index }) {
  const cardRef = useRef(null)
  const remaining = REMAINING[product.id] ?? 18

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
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
          background: `radial-gradient(ellipse 80% 70% at 50% 50%, rgba(${product.accentHue},0.09) 0%, rgba(5,5,5,1) 100%)`,
          aspectRatio: '4/5',
          border: '1px solid rgba(255,215,0,0.12)',
        }}
      >
        {/* Placeholder geometry */}
        <div className="relative flex items-center justify-center w-32 h-40">
          <svg className="absolute ring-spin" width="140" height="140" viewBox="0 0 200 200">
            <polygon
              points="100,4 190,52 190,148 100,196 10,148 10,52"
              fill="none"
              stroke="rgba(255,215,0,0.18)"
              strokeWidth="1"
              strokeDasharray="6 4"
            />
          </svg>
          <div
            className="relative flex items-center justify-center w-20 h-28"
            style={{
              background: 'linear-gradient(160deg, rgba(255,215,0,0.08) 0%, rgba(0,0,0,0.5) 100%)',
              border: '1px solid rgba(255,215,0,0.2)',
            }}
          >
            <span className="text-3xl font-thin" style={{ color: 'rgba(255,215,0,0.3)' }}>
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

        {/* LEGENDARY badge */}
        <div
          className="absolute top-4 left-4 flex items-center gap-1.5 px-2.5 py-1 text-[9px] tracking-[0.25em] uppercase font-mono"
          style={{
            color: '#FFD700',
            border: '1px solid rgba(255,215,0,0.25)',
            background: 'rgba(255,215,0,0.06)',
          }}
        >
          <svg width="6" height="6" viewBox="0 0 10 10">
            <polygon
              points="5,0 6.2,3.8 10,3.8 7,6.1 8.1,10 5,7.6 1.9,10 3,6.1 0,3.8 3.8,3.8"
              fill="#FFD700"
            />
          </svg>
          LEGENDARY
        </div>

        {/* Remaining count */}
        <div
          className="absolute bottom-4 left-4 right-4 flex items-center justify-center"
        >
          <span
            className="px-3 py-1 text-[9px] tracking-[0.25em] uppercase font-mono"
            style={{
              color: 'rgba(255,215,0,0.6)',
              border: '1px solid rgba(255,215,0,0.15)',
              background: 'rgba(0,0,0,0.6)',
            }}
          >
            {remaining} of 200 remaining
          </span>
        </div>

        {/* Hover CTA */}
        <div
          className="absolute inset-0 flex items-end justify-center pb-14 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)' }}
        >
          <span
            className="px-6 py-2 text-[10px] tracking-[0.35em] uppercase text-black"
            style={{ background: '#FFD700' }}
          >
            Acquire
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="mt-4 flex items-start justify-between gap-2">
        <div>
          <p className="text-white/30 text-[9px] tracking-[0.4em] uppercase mb-1">{product.category}</p>
          <p
            className="text-white text-sm tracking-[0.15em] uppercase font-light group-hover:text-white/80 transition-colors"
          >
            {product.name}
          </p>
          <p className="text-white/40 text-[11px] tracking-[0.1em] mt-0.5">{product.tagline}</p>
        </div>
        <p
          className="text-sm font-light tracking-tight shrink-0 mt-5 font-mono"
          style={{ color: '#FFD700', opacity: 0.75 }}
        >
          {product.price}
        </p>
      </div>
    </Link>
  )
}

export default function LimitedEditionPage() {
  const headerRef = useRef(null)
  const countdownRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }
    )
    gsap.fromTo(
      countdownRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5, ease: 'power2.out', delay: 0.15 }
    )
  }, [])

  return (
    <div className="min-h-screen bg-[#050505] pt-20">
      {/* Page header */}
      <div ref={headerRef} className="px-8 md:px-16 pt-16 pb-12 border-b border-white/[0.06]" style={{ opacity: 0 }}>
        <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-3">System // Restricted Allocation</p>
        <h1
          className="font-thin text-[clamp(2.5rem,6vw,5rem)] leading-none tracking-[0.1em] uppercase"
          style={{ color: '#FFD700' }}
        >
          Limited Edition
        </h1>
        <p className="mt-4 text-white/30 text-sm tracking-wide max-w-md">
          Produced in quantities that ensure scarcity is never manufactured.
        </p>
      </div>

      {/* Countdown strip */}
      <div
        ref={countdownRef}
        className="px-8 md:px-16 py-4 flex items-center gap-4 border-b border-white/[0.04]"
        style={{ opacity: 0, background: 'rgba(255,215,0,0.02)' }}
      >
        {/* Pulsing gold dot */}
        <span
          className="inline-block w-2 h-2 rounded-full shrink-0"
          style={{
            background: '#FFD700',
            boxShadow: '0 0 8px #FFD700aa',
            animation: 'placeholder-pulse 1.4s ease-in-out infinite',
          }}
        />
        <p className="text-white/30 text-[10px] tracking-[0.35em] uppercase font-mono">
          Current Drop:&nbsp; 72 hrs remaining
        </p>
        <span
          className="ml-auto text-[13px] font-mono tracking-[0.12em]"
          style={{ color: '#FFD700', opacity: 0.8, fontVariantNumeric: 'tabular-nums' }}
        >
          71:42:18
        </span>
      </div>

      {/* Grid */}
      <div className="px-8 md:px-16 py-14">
        {LEGENDARY_PRODUCTS.length === 0 ? (
          <p className="text-white/20 text-sm tracking-[0.3em] uppercase">No legendary products available.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 max-w-5xl">
            {LEGENDARY_PRODUCTS.map((product, i) => (
              <LimitedCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
