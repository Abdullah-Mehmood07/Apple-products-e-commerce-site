import { useState, useEffect, useRef } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { PRODUCTS } from '../data/products'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { useWishlist } from '../context/WishlistContext'

export default function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = PRODUCTS.find(p => p.id === id)

  const [selectedVariant, setSelectedVariant] = useState(0)
  const { addToCart } = useCart()
  const { showToast } = useToast()
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist()
  const heroRef    = useRef(null)
  const contentRef = useRef(null)
  const imageRef   = useRef(null)

  useEffect(() => {
    if (!product) return
    window.scrollTo(0, 0)
    const tl = gsap.timeline()
    tl.fromTo(imageRef.current,
      { opacity: 0, scale: 0.92 },
      { opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out' }
    )
    tl.fromTo([...contentRef.current.children],
      { opacity: 0, x: 30 },
      { opacity: 1, x: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out' },
      '-=0.6'
    )
  }, [id])

  if (!product) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center gap-6 pt-20">
        <p className="text-white/30 text-xs tracking-[0.4em] uppercase">Product not found</p>
        <Link to="/shop" className="text-white text-xs tracking-[0.3em] uppercase border border-white/20 px-6 py-3 hover:border-white/60 transition-colors">
          Back to Collection
        </Link>
      </div>
    )
  }

  const related = PRODUCTS.filter(p => p.id !== product.id).slice(0, 3)

  return (
    <div className="min-h-screen bg-[#050505] pt-20">

      {/* Breadcrumb */}
      <div className="px-8 md:px-16 py-5 border-b border-white/[0.05] flex items-center gap-3">
        <Link to="/" className="text-white/25 hover:text-white/60 text-[10px] tracking-[0.3em] uppercase transition-colors">Home</Link>
        <span className="text-white/15 text-[10px]">/</span>
        <Link to="/shop" className="text-white/25 hover:text-white/60 text-[10px] tracking-[0.3em] uppercase transition-colors">Collection</Link>
        <span className="text-white/15 text-[10px]">/</span>
        <span className="text-white/50 text-[10px] tracking-[0.3em] uppercase">{product.name}</span>
      </div>

      {/* Main layout */}
      <div className="px-8 md:px-16 py-12 grid md:grid-cols-2 gap-12 lg:gap-20 items-start">

        {/* ── Left: Visual ─────────────────────────────────────────── */}
        <div
          ref={imageRef}
          className="sticky top-24 flex items-center justify-center overflow-hidden"
          style={{
            position: 'relative',
            minHeight: 520,
            background: `radial-gradient(ellipse 80% 70% at 50% 50%, rgba(${product.accentHue},0.07) 0%, transparent 70%)`,
            border: '1px solid rgba(255,255,255,0.05)',
            opacity: 0,
          }}
        >
          {/* Hex ring */}
          <svg className="absolute ring-spin" width="340" height="340" viewBox="0 0 200 200">
            <polygon points="100,4 190,52 190,148 100,196 10,148 10,52"
              fill="none" stroke={`rgba(${product.accentHue},0.1)`}
              strokeWidth="1" strokeDasharray="8 4" />
          </svg>

          {/* Inner box */}
          <div
            className="relative flex items-center justify-center"
            style={{
              width: 200, height: 260,
              background: `linear-gradient(160deg, rgba(${product.accentHue},0.09) 0%, rgba(0,0,0,0.5) 100%)`,
              border: `1px solid rgba(${product.accentHue},0.2)`,
            }}
          >
            {['top-0 left-0','top-0 right-0','bottom-0 left-0','bottom-0 right-0'].map((pos,i) => (
              <div key={i} className={`absolute w-4 h-4 ${pos}`} style={{
                borderTop:    i < 2 ? `1px solid rgba(${product.accentHue},0.5)` : 'none',
                borderBottom: i >= 2 ? `1px solid rgba(${product.accentHue},0.5)` : 'none',
                borderLeft:   i%2===0 ? `1px solid rgba(${product.accentHue},0.5)` : 'none',
                borderRight:  i%2===1 ? `1px solid rgba(${product.accentHue},0.5)` : 'none',
              }} />
            ))}
            <p className="text-7xl font-thin" style={{ color: `rgba(${product.accentHue},0.2)` }}>
              {product.id.slice(0,2).toUpperCase()}
            </p>
          </div>

          {/* Real image */}
          <img src={product.imageSrc} alt={product.name}
            className="absolute inset-0 w-full h-full object-contain p-12"
            style={{ opacity: 0, transition: 'opacity 0.8s', mixBlendMode: 'luminosity' }}
            onLoad={e => { e.currentTarget.style.opacity = 1 }}
            onError={e => { e.currentTarget.style.display = 'none' }}
          />

          {/* Badge */}
          <div
            className="absolute top-5 right-5 flex items-center gap-2 px-3 py-1.5 text-[9px] tracking-[0.3em] uppercase font-mono"
            style={{ color: product.badgeColor, border: `1px solid ${product.badgeColor}33`, background: `${product.badgeColor}11` }}
          >
            <svg width="7" height="7" viewBox="0 0 10 10">
              <polygon points="5,0 6.2,3.8 10,3.8 7,6.1 8.1,10 5,7.6 1.9,10 3,6.1 0,3.8 3.8,3.8" fill={product.badgeColor} />
            </svg>
            {product.badge}
          </div>

          {/* Category tag */}
          <div className="absolute bottom-5 left-5 flex items-center gap-2">
            <div className="w-1 h-1 rounded-full animate-pulse" style={{ background: `rgba(${product.accentHue},0.8)` }} />
            <span className="text-white/25 text-[10px] tracking-[0.4em] uppercase">{product.category}</span>
          </div>
        </div>

        {/* ── Right: Info ──────────────────────────────────────────── */}
        <div ref={contentRef} className="flex flex-col gap-0">

          {/* Name + tagline */}
          <div className="pb-8 border-b border-white/[0.06]">
            <p className="text-white/30 text-[10px] tracking-[0.5em] uppercase mb-3">{product.tagline}</p>
            <h1 className="text-white font-thin text-[clamp(2.5rem,5vw,4rem)] leading-none tracking-[0.12em] uppercase">
              {product.name}
            </h1>
          </div>

          {/* Price */}
          <div className="py-6 border-b border-white/[0.06] flex items-center justify-between">
            <div>
              <p className="text-white/25 text-[9px] tracking-[0.4em] uppercase mb-1">Investment</p>
              <p className="text-white text-3xl font-extralight tracking-tight">{product.price}</p>
            </div>
            <p className="text-white/20 text-[10px] tracking-[0.25em] uppercase text-right">
              Ships in<br /><span className="text-white/40">2–4 weeks</span>
            </p>
          </div>

          {/* Specs */}
          <div className="py-8 border-b border-white/[0.06]">
            <p className="text-white/25 text-[10px] tracking-[0.4em] uppercase mb-5">Technical Specifications</p>
            <div className="grid grid-cols-2 gap-px" style={{ background: 'rgba(255,255,255,0.04)' }}>
              {product.specs.map(s => (
                <div key={s.key} className="flex flex-col gap-1.5 p-4 bg-[#050505]">
                  <span className="text-[9px] tracking-[0.3em] uppercase text-white/25">{s.key}</span>
                  <span className="text-white/80 text-sm font-mono">{s.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="py-8 border-b border-white/[0.06]">
            <p className="text-white/25 text-[10px] tracking-[0.4em] uppercase mb-4">Overview</p>
            {product.description.map((para, i) => (
              <p key={i} className={`text-sm leading-relaxed tracking-wide ${i === 0 ? 'text-white/50' : 'text-white/30 mt-4'}`}>
                {para}
              </p>
            ))}
          </div>

          {/* Variants */}
          <div className="py-8 border-b border-white/[0.06]">
            <p className="text-white/25 text-[10px] tracking-[0.4em] uppercase mb-5">Select Variant</p>
            <div className="flex items-center gap-3 flex-wrap">
              {product.variants.map((v, i) => (
                <button
                  key={v}
                  onClick={() => setSelectedVariant(i)}
                  className="px-5 py-2 text-[10px] tracking-[0.25em] uppercase transition-all duration-200"
                  style={selectedVariant === i ? {
                    border: `1px solid rgba(${product.accentHue},0.6)`,
                    color: `rgba(${product.accentHue},0.9)`,
                    background: `rgba(${product.accentHue},0.08)`,
                  } : {
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: 'rgba(255,255,255,0.3)',
                  }}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* CTAs */}
          <div className="pt-8 flex flex-col gap-3">
            <button
              onClick={() => {
                addToCart(product, product.variants[selectedVariant])
                showToast(`${product.name} added to cart`, 'success')
              }}
              className="w-full py-4 text-xs tracking-[0.4em] uppercase text-black font-light transition-all duration-300 hover:opacity-90 active:scale-[0.98]"
              style={{ background: `rgb(${product.accentHue})` }}
            >
              Add to Cart
            </button>
            <button
              onClick={() => {
                if (isWishlisted(product.id)) {
                  removeFromWishlist(product.id)
                  showToast(`${product.name} removed from favourites`, 'info')
                } else {
                  addToWishlist(product)
                  showToast(`${product.name} added to favourites`, 'success')
                }
              }}
              className="w-full py-4 text-xs tracking-[0.4em] uppercase transition-all duration-300 flex items-center justify-center gap-2"
              style={{
                border: isWishlisted(product.id) ? '1px solid rgba(255,255,255,0.3)' : '1px solid rgba(255,255,255,0.1)',
                color:  isWishlisted(product.id) ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.4)',
              }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill={isWishlisted(product.id) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              {isWishlisted(product.id) ? 'Saved to Favourites' : 'Add to Favourites'}
            </button>
          </div>

        </div>
      </div>

      {/* ── Related products ───────────────────────────────────────── */}
      <div className="px-8 md:px-16 py-16 border-t border-white/[0.06]">
        <p className="text-white/20 text-[10px] tracking-[0.5em] uppercase mb-8">Also in the Arsenal</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {related.map(p => (
            <Link
              key={p.id}
              to={`/product/${p.id}`}
              className="group flex items-center gap-5 p-5 border border-white/[0.06] hover:border-white/[0.14] transition-colors duration-300"
            >
              <div
                className="shrink-0 w-16 h-20 flex items-center justify-center relative"
                style={{ background: `rgba(${p.accentHue},0.06)`, border: `1px solid rgba(${p.accentHue},0.15)` }}
              >
                <span className="text-xl font-thin" style={{ color: `rgba(${p.accentHue},0.4)` }}>
                  {p.id.slice(0,2).toUpperCase()}
                </span>
                <img src={p.imageSrc} alt={p.name}
                  className="absolute inset-0 w-full h-full object-contain p-1"
                  style={{ opacity: 0, transition: 'opacity 0.6s' }}
                  onLoad={e => { e.currentTarget.style.opacity = 1 }}
                  onError={e => { e.currentTarget.style.display = 'none' }}
                />
              </div>
              <div>
                <p className="text-white/25 text-[9px] tracking-[0.3em] uppercase">{p.category}</p>
                <p className="text-white/80 text-xs tracking-[0.15em] uppercase mt-1 group-hover:text-white transition-colors">{p.name}</p>
                <p className="text-white/40 text-xs mt-1">{p.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

    </div>
  )
}
