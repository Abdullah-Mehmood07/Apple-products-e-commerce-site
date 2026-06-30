import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PRODUCTS } from '../data/products'

gsap.registerPlugin(ScrollTrigger)

const FEATURED = PRODUCTS.slice(0, 2)
const REMAINING = PRODUCTS.slice(2)

export default function SeasonalDropPage() {
  const headerBarRef = useRef(null)
  const heroRef = useRef(null)
  const heroTitleRef = useRef(null)
  const heroBodyRef = useRef(null)
  const featuredRef = useRef(null)
  const gridRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)

    // Countdown bar
    gsap.fromTo(
      headerBarRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5, ease: 'power2.out' }
    )

    // Hero entrance — staggered
    gsap.fromTo(
      heroTitleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.1 }
    )
    gsap.fromTo(
      heroBodyRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.35 }
    )

    // Featured cards scroll reveal
    if (featuredRef.current) {
      gsap.fromTo(
        featuredRef.current.children,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: featuredRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      )
    }

    // Remaining grid scroll reveal
    if (gridRef.current) {
      gsap.fromTo(
        gridRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.07,
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      )
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#050505] pt-20" style={{ position: 'relative' }}>

      {/* Grain texture overlay */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 0,
          opacity: 0.025,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '256px 256px',
        }}
      />

      {/* Countdown bar */}
      <div
        ref={headerBarRef}
        className="px-8 md:px-16 py-3.5 flex items-center gap-3 border-b border-white/[0.05]"
        style={{ opacity: 0, background: 'rgba(255,255,255,0.015)', position: 'relative', zIndex: 1 }}
      >
        <span
          className="inline-block w-2 h-2 rounded-full shrink-0"
          style={{
            background: '#a855f7',
            boxShadow: '0 0 8px #a855f799',
            animation: 'placeholder-pulse 1.6s ease-in-out infinite',
          }}
        />
        <p className="text-white/30 text-[10px] tracking-[0.35em] uppercase font-mono">Drop closes in</p>
        <span
          className="text-[13px] font-mono tracking-[0.1em] text-white/60"
          style={{ fontVariantNumeric: 'tabular-nums' }}
        >
          04:22:17
        </span>
      </div>

      {/* Hero section */}
      <div
        className="relative px-8 md:px-16 py-24 md:py-36 border-b border-white/[0.06]"
        style={{
          position: 'relative',
          zIndex: 1,
          background: 'linear-gradient(135deg, rgba(124,58,237,0.06) 0%, rgba(59,130,246,0.04) 50%, rgba(5,5,5,0) 100%)',
          overflow: 'hidden',
        }}
      >
        {/* Accent gradient arc — atmospheric only */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '-40%',
            right: '-10%',
            width: '60vw',
            height: '60vw',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse at center, rgba(124,58,237,0.07) 0%, rgba(59,130,246,0.03) 40%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        <div ref={heroTitleRef} style={{ opacity: 0 }}>
          <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-6">
            Autumn / Winter 2025
          </p>
          <h1
            className="font-thin leading-none tracking-[0.06em] uppercase mb-2"
            style={{
              fontSize: 'clamp(3.5rem, 10vw, 8rem)',
              background: 'linear-gradient(120deg, rgba(255,255,255,0.95) 0%, rgba(124,58,237,0.85) 60%, rgba(59,130,246,0.7) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            The Void
          </h1>
          <h2
            className="font-thin leading-none tracking-[0.06em] uppercase"
            style={{
              fontSize: 'clamp(3.5rem, 10vw, 8rem)',
              color: 'rgba(255,255,255,0.12)',
            }}
          >
            Season
          </h2>
        </div>

        <div ref={heroBodyRef} className="mt-12 max-w-lg" style={{ opacity: 0 }}>
          <p className="text-white/35 text-sm leading-relaxed tracking-wide mb-4">
            This season begins in absence. The Void Season is an edit of objects chosen not for what they add, but for what they remove — noise, friction, compromise. Each piece was selected because it made a room quieter and a life sharper.
          </p>
          <p className="text-white/20 text-sm leading-relaxed tracking-wide">
            Four categories. Six objects. A complete environment for those who work without distraction.
          </p>
          <div className="mt-8 flex items-center gap-6">
            <Link
              to="/shop"
              className="px-8 py-2.5 text-[10px] tracking-[0.4em] uppercase text-black transition-opacity hover:opacity-80"
              style={{ background: 'rgba(255,255,255,0.9)' }}
            >
              Full Collection
            </Link>
            <Link
              to="/world"
              className="text-[10px] tracking-[0.4em] uppercase text-white/35 hover:text-white/60 transition-colors"
            >
              About the Season →
            </Link>
          </div>
        </div>
      </div>

      {/* Featured 2-column */}
      <div className="px-8 md:px-16 py-16 border-b border-white/[0.04]" style={{ position: 'relative', zIndex: 1 }}>
        <p className="text-white/15 text-[10px] tracking-[0.6em] uppercase mb-10">Featured Objects</p>
        <div ref={featuredRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          {FEATURED.map(product => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="group relative flex flex-col"
              style={{ opacity: 0 }}
            >
              <div
                className="relative overflow-hidden flex items-center justify-center"
                style={{
                  background: `radial-gradient(ellipse 80% 70% at 50% 50%, rgba(${product.accentHue},0.08) 0%, rgba(5,5,5,1) 100%)`,
                  aspectRatio: '3/2',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                {/* Placeholder */}
                <div className="relative flex items-center justify-center w-32 h-32">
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
                    className="relative flex items-center justify-center w-20 h-20"
                    style={{
                      background: `linear-gradient(160deg, rgba(${product.accentHue},0.1) 0%, rgba(0,0,0,0.5) 100%)`,
                      border: `1px solid rgba(${product.accentHue},0.2)`,
                    }}
                  >
                    <span className="text-2xl font-thin" style={{ color: `rgba(${product.accentHue},0.3)` }}>
                      {product.id.slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                </div>
                <img
                  src={product.imageSrc}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-contain p-10"
                  style={{ opacity: 0, transition: 'opacity 0.8s' }}
                  onLoad={e => { e.currentTarget.style.opacity = 1 }}
                  onError={e => { e.currentTarget.style.display = 'none' }}
                />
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
              <div className="mt-5 flex items-start justify-between">
                <div>
                  <p className="text-white/25 text-[9px] tracking-[0.4em] uppercase mb-1.5">{product.category}</p>
                  <p className="text-white text-base tracking-[0.15em] uppercase font-light group-hover:text-white/80 transition-colors">
                    {product.name}
                  </p>
                  <p className="text-white/35 text-xs tracking-[0.1em] mt-1">{product.tagline}</p>
                </div>
                <p className="text-white/60 text-base font-light tracking-tight shrink-0 mt-6">{product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Remaining grid */}
      <div className="px-8 md:px-16 py-14" style={{ position: 'relative', zIndex: 1 }}>
        <p className="text-white/15 text-[10px] tracking-[0.6em] uppercase mb-10">Also in this drop</p>
        <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {REMAINING.map(product => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="group relative flex flex-col"
              style={{ opacity: 0 }}
            >
              <div
                className="relative overflow-hidden flex items-center justify-center"
                style={{
                  background: `radial-gradient(ellipse 80% 70% at 50% 50%, rgba(${product.accentHue},0.06) 0%, rgba(5,5,5,1) 100%)`,
                  aspectRatio: '4/5',
                  border: '1px solid rgba(255,255,255,0.05)',
                }}
              >
                <div className="relative flex items-center justify-center w-28 h-36">
                  <svg className="absolute ring-spin" width="120" height="120" viewBox="0 0 200 200">
                    <polygon
                      points="100,4 190,52 190,148 100,196 10,148 10,52"
                      fill="none"
                      stroke={`rgba(${product.accentHue},0.12)`}
                      strokeWidth="1"
                      strokeDasharray="6 4"
                    />
                  </svg>
                  <div
                    className="relative flex items-center justify-center w-16 h-24"
                    style={{
                      background: `linear-gradient(160deg, rgba(${product.accentHue},0.08) 0%, rgba(0,0,0,0.5) 100%)`,
                      border: `1px solid rgba(${product.accentHue},0.15)`,
                    }}
                  >
                    <span className="text-xl font-thin" style={{ color: `rgba(${product.accentHue},0.25)` }}>
                      {product.id.slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                </div>
                <img
                  src={product.imageSrc}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-contain p-8"
                  style={{ opacity: 0, transition: 'opacity 0.8s' }}
                  onLoad={e => { e.currentTarget.style.opacity = 1 }}
                  onError={e => { e.currentTarget.style.display = 'none' }}
                />
                <div
                  className="absolute top-3 left-3 flex items-center gap-1.5 px-2 py-0.5 text-[9px] tracking-[0.25em] uppercase font-mono"
                  style={{ color: product.badgeColor, border: `1px solid ${product.badgeColor}33`, background: `${product.badgeColor}11` }}
                >
                  {product.badge}
                </div>
                <div
                  className="absolute inset-0 flex items-end justify-center pb-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 50%)' }}
                >
                  <span
                    className="px-5 py-1.5 text-[9px] tracking-[0.3em] uppercase text-black"
                    style={{ background: `rgb(${product.accentHue})` }}
                  >
                    View
                  </span>
                </div>
              </div>
              <div className="mt-3 flex items-start justify-between gap-2">
                <div>
                  <p className="text-white/25 text-[9px] tracking-[0.4em] uppercase mb-1">{product.category}</p>
                  <p className="text-white text-xs tracking-[0.15em] uppercase font-light group-hover:text-white/80 transition-colors">
                    {product.name}
                  </p>
                </div>
                <p className="text-white/55 text-xs font-light tracking-tight shrink-0 mt-4">{product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
