import { useState, useRef, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import gsap from 'gsap'
import { PRODUCTS, CATEGORIES } from '../data/products'
import ProductImage from '../components/ProductImage'

function ProductCard({ product, index }) {
  const cardRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(cardRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', delay: index * 0.07 }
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
      <ProductImage product={product} className="aspect-[4/5]">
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
      </ProductImage>

      {/* Info */}
      <div className="mt-4 flex items-start justify-between gap-2">
        <div>
          <p className="text-white/30 text-[9px] tracking-[0.4em] uppercase mb-1">{product.category}</p>
          <p className="text-white text-sm tracking-[0.15em] uppercase font-light group-hover:text-white/80 transition-colors">{product.name}</p>
          <p className="text-white/40 text-[11px] tracking-[0.1em] mt-0.5">{product.tagline}</p>
        </div>
        <p className="text-white/70 text-sm font-light tracking-tight shrink-0 mt-5">{product.price}</p>
      </div>
    </Link>
  )
}

export default function ShopPage() {
  const [searchParams] = useSearchParams()
  const initial = searchParams.get('category') || 'All'
  const [activeCategory, setActiveCategory] = useState(
    CATEGORIES.includes(initial) ? initial : 'All'
  )
  const headerRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(headerRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }
    )
  }, [])

  const filtered = activeCategory === 'All'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeCategory)

  return (
    <div className="min-h-screen bg-[#050505] pt-24">
      {/* Page header */}
      <div ref={headerRef} className="px-8 md:px-16 pt-12 pb-10 border-b border-white/[0.06]" style={{ opacity: 0 }}>
        <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-3">System // Inventory</p>
        <h1 className="text-white font-thin text-[clamp(2.5rem,6vw,5rem)] leading-none tracking-[0.1em] uppercase">
          Collection
        </h1>
        <p className="mt-4 text-white/30 text-sm tracking-wide max-w-md">
          Every object selected for its refusal to compromise. Sourced globally. Curated absolutely.
        </p>
      </div>

      {/* Category filter */}
      <div className="px-8 md:px-16 py-6 flex items-center gap-2 flex-wrap border-b border-white/[0.04]">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className="px-4 py-1.5 text-[10px] tracking-[0.3em] uppercase transition-all duration-200"
            style={activeCategory === cat ? {
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'rgba(255,255,255,0.9)',
            } : {
              border: '1px solid rgba(255,255,255,0.08)',
              color: 'rgba(255,255,255,0.3)',
            }}
          >
            {cat}
          </button>
        ))}
        <span className="ml-auto text-white/20 text-[10px] tracking-[0.3em] uppercase">
          {filtered.length} object{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Grid */}
      <div className="px-8 md:px-16 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
