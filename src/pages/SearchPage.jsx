import { useRef, useEffect, useCallback } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { PRODUCTS } from '../data/products'

function ResultCard({ product, index }) {
  const cardRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 36 },
      { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out', delay: index * 0.07 }
    )
  }, [index])

  return (
    <Link
      to={`/product/${product.id}`}
      ref={cardRef}
      className="group relative flex flex-col"
      style={{ opacity: 0 }}
    >
      {/* Image / monogram zone */}
      <div
        className="relative overflow-hidden flex items-center justify-center"
        style={{
          background: `radial-gradient(ellipse 80% 70% at 50% 50%, rgba(${product.accentHue},0.06) 0%, rgba(5,5,5,1) 100%)`,
          aspectRatio: '4/5',
          border: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        {/* Monogram placeholder */}
        <div className="relative flex items-center justify-center w-32 h-40">
          <svg className="absolute" style={{ animation: 'spin 24s linear infinite' }} width="140" height="140" viewBox="0 0 200 200">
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
            <span className="text-3xl font-thin" style={{ color: `rgba(${product.accentHue},0.35)` }}>
              {product.name.slice(0, 2).toUpperCase()}
            </span>
          </div>
        </div>

        {/* Real image if present */}
        <img
          src={product.imageSrc}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-contain p-8"
          style={{ opacity: 0, transition: 'opacity 0.8s' }}
          onLoad={e => { e.currentTarget.style.opacity = 1 }}
          onError={e => { e.currentTarget.style.display = 'none' }}
        />

        {/* Badge */}
        {product.badge && (
          <div
            className="absolute top-4 left-4 flex items-center gap-1.5 px-2.5 py-1 text-[9px] tracking-[0.25em] uppercase font-mono"
            style={{
              color: product.badgeColor,
              border: `1px solid ${product.badgeColor}33`,
              background: `${product.badgeColor}11`,
            }}
          >
            <svg width="6" height="6" viewBox="0 0 10 10">
              <polygon points="5,0 6.2,3.8 10,3.8 7,6.1 8.1,10 5,7.6 1.9,10 3,6.1 0,3.8 3.8,3.8" fill={product.badgeColor} />
            </svg>
            {product.badge}
          </div>
        )}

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

      {/* Info row */}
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

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const headerRef = useRef(null)
  const inputRef = useRef(null)
  const navigate = useNavigate()

  const results = PRODUCTS.filter(p => {
    const q = query.trim().toLowerCase()
    if (!q) return false
    return (
      p.name.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    )
  })

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
    )
  }, [])

  const handleInput = useCallback(
    e => {
      const val = e.target.value
      if (val.trim()) {
        setSearchParams({ q: val })
      } else {
        setSearchParams({})
      }
    },
    [setSearchParams]
  )

  const handleKeyDown = e => {
    if (e.key === 'Escape') {
      navigate(-1)
    }
  }

  return (
    <>
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>

      <div className="min-h-screen bg-[#050505] pt-24">
        {/* Header */}
        <div
          ref={headerRef}
          className="px-8 md:px-16 pt-12 pb-10 border-b border-white/[0.06]"
          style={{ opacity: 0 }}
        >
          <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-3">System // Search</p>
          <h1 className="text-white font-thin text-[clamp(2.5rem,6vw,5rem)] leading-none tracking-[0.1em] uppercase mb-8">
            Search
          </h1>

          {/* Search input */}
          <div className="relative max-w-2xl" style={{ borderBottom: '1px solid rgba(255,255,255,0.15)' }}>
            {/* Search icon */}
            <svg
              className="absolute left-0 top-1/2 -translate-y-1/2"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="1.5"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              ref={inputRef}
              type="text"
              defaultValue={query}
              onChange={handleInput}
              onKeyDown={handleKeyDown}
              placeholder="Search products, categories…"
              autoFocus
              className="w-full bg-transparent pl-8 pr-4 py-3 text-white text-base tracking-[0.12em] placeholder-white/20 outline-none"
              style={{ caretColor: 'rgba(255,255,255,0.6)' }}
            />
          </div>
        </div>

        {/* Results area */}
        <div className="px-8 md:px-16 py-12">
          {/* Query present — show count or empty state */}
          {query.trim() ? (
            results.length > 0 ? (
              <>
                <p className="text-white/25 text-[10px] tracking-[0.5em] uppercase mb-10">
                  {results.length} result{results.length !== 1 ? 's' : ''} for &ldquo;{query}&rdquo;
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-14">
                  {results.map((product, i) => (
                    <ResultCard key={product.id} product={product} index={i} />
                  ))}
                </div>
              </>
            ) : (
              /* Empty state */
              <div className="flex flex-col items-center justify-center py-32 text-center">
                {/* Decorative ring */}
                <div
                  className="flex items-center justify-center mb-10"
                  style={{
                    width: 96,
                    height: 96,
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '50%',
                  }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2">
                    <circle cx="11" cy="11" r="7" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </div>
                <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-4">No results</p>
                <p className="text-white font-thin text-2xl tracking-[0.08em] mb-2">
                  No results for &ldquo;{query}&rdquo;
                </p>
                <p className="text-white/30 text-sm tracking-[0.08em] mb-10">
                  Try a different term or browse the full collection.
                </p>
                <Link
                  to="/shop"
                  className="px-8 py-3 text-[10px] tracking-[0.4em] uppercase text-black transition-opacity hover:opacity-80"
                  style={{ background: 'rgba(255,255,255,0.9)' }}
                >
                  Browse Collection
                </Link>
              </div>
            )
          ) : (
            /* No query yet */
            <div className="flex flex-col items-center justify-center py-32 text-center">
              <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-4">NOIR // Search</p>
              <p className="text-white font-thin text-2xl tracking-[0.08em] mb-8">
                What are you looking for?
              </p>
              <Link
                to="/shop"
                className="text-white/30 text-[10px] tracking-[0.4em] uppercase border-b border-white/10 pb-0.5 hover:text-white/60 transition-colors"
              >
                Browse All Products
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
