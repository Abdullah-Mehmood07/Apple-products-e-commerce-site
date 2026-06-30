import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { PRODUCTS } from '../data/products'

// Sample cart state — in a real app this comes from context/store
const INITIAL_CART = [
  { product: PRODUCTS[0], variant: 'Obsidian', qty: 1 },
  { product: PRODUCTS[2], variant: 'Stealth',  qty: 1 },
]

export default function CartPage() {
  const [items, setItems] = useState(INITIAL_CART)
  const navigate = useNavigate()
  const pageRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    gsap.fromTo(pageRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5, ease: 'power2.out' }
    )
  }, [])

  const updateQty = (i, delta) => {
    setItems(prev => prev.map((item, idx) => {
      if (idx !== i) return item
      const next = item.qty + delta
      return next < 1 ? null : { ...item, qty: next }
    }).filter(Boolean))
  }

  const remove = (i) => setItems(prev => prev.filter((_, idx) => idx !== i))

  const subtotal = items.reduce((sum, { product, qty }) => {
    const n = parseFloat(product.price.replace(/[$,]/g, ''))
    return sum + n * qty
  }, 0)

  const fmt = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 0 })

  return (
    <div ref={pageRef} className="min-h-screen bg-[#050505] pt-20" style={{ opacity: 0 }}>

      {/* Header */}
      <div className="px-8 md:px-16 pt-12 pb-8 border-b border-white/[0.06]">
        <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-3">System // Cart</p>
        <h1 className="text-white font-thin text-[clamp(2rem,5vw,4rem)] leading-none tracking-[0.1em] uppercase">
          Your Selection
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 gap-6">
          <p className="text-white/20 text-xs tracking-[0.4em] uppercase">No items selected</p>
          <Link
            to="/shop"
            className="text-white text-xs tracking-[0.3em] uppercase border border-white/20 px-8 py-3 hover:border-white/50 transition-colors"
          >
            Browse Collection
          </Link>
        </div>
      ) : (
        <div className="px-8 md:px-16 py-10 grid md:grid-cols-[1fr_360px] gap-12 items-start">

          {/* Item list */}
          <div className="flex flex-col divide-y divide-white/[0.05]">
            {items.map(({ product, variant, qty }, i) => (
              <div key={i} className="flex items-center gap-6 py-8 first:pt-0">

                {/* Thumbnail */}
                <Link to={`/product/${product.id}`}>
                  <div
                    className="shrink-0 w-20 h-24 flex items-center justify-center relative"
                    style={{
                      background: `radial-gradient(ellipse at 50% 50%, rgba(${product.accentHue},0.08) 0%, rgba(5,5,5,1) 100%)`,
                      border: `1px solid rgba(${product.accentHue},0.15)`,
                    }}
                  >
                    <span className="text-2xl font-thin" style={{ color: `rgba(${product.accentHue},0.3)` }}>
                      {product.id.slice(0,2).toUpperCase()}
                    </span>
                    <img src={product.imageSrc} alt={product.name}
                      className="absolute inset-0 w-full h-full object-contain p-2"
                      style={{ opacity: 0, transition: 'opacity 0.6s' }}
                      onLoad={e => { e.currentTarget.style.opacity = 1 }}
                      onError={e => { e.currentTarget.style.display = 'none' }}
                    />
                  </div>
                </Link>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <p className="text-white/25 text-[9px] tracking-[0.3em] uppercase">{product.category}</p>
                  <Link to={`/product/${product.id}`}>
                    <p className="text-white text-sm tracking-[0.15em] uppercase mt-1 hover:text-white/70 transition-colors">
                      {product.name}
                    </p>
                  </Link>
                  <p className="text-white/35 text-xs mt-1">Variant: {variant}</p>
                </div>

                {/* Qty controls */}
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    onClick={() => updateQty(i, -1)}
                    className="w-7 h-7 flex items-center justify-center border border-white/15 text-white/40 hover:text-white hover:border-white/40 transition-colors text-sm"
                  >
                    −
                  </button>
                  <span className="text-white/70 text-sm font-mono w-4 text-center">{qty}</span>
                  <button
                    onClick={() => updateQty(i, +1)}
                    className="w-7 h-7 flex items-center justify-center border border-white/15 text-white/40 hover:text-white hover:border-white/40 transition-colors text-sm"
                  >
                    +
                  </button>
                </div>

                {/* Line price */}
                <div className="shrink-0 text-right w-24">
                  <p className="text-white/70 text-sm font-light">
                    {fmt(parseFloat(product.price.replace(/[$,]/g, '')) * qty)}
                  </p>
                </div>

                {/* Remove */}
                <button
                  onClick={() => remove(i)}
                  className="shrink-0 text-white/20 hover:text-white/60 transition-colors"
                  aria-label="Remove"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>

              </div>
            ))}
          </div>

          {/* Order summary */}
          <div
            className="sticky top-24 flex flex-col gap-0"
            style={{ border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <div className="px-6 py-5 border-b border-white/[0.06]">
              <p className="text-white/30 text-[10px] tracking-[0.4em] uppercase">Order Summary</p>
            </div>

            <div className="px-6 py-5 flex flex-col gap-3 border-b border-white/[0.06]">
              {items.map(({ product, qty }, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-white/40 text-xs tracking-wide">{product.name} × {qty}</span>
                  <span className="text-white/50 text-xs font-mono">
                    {fmt(parseFloat(product.price.replace(/[$,]/g,'')) * qty)}
                  </span>
                </div>
              ))}
            </div>

            <div className="px-6 py-5 border-b border-white/[0.06]">
              <div className="flex items-center justify-between">
                <span className="text-white/30 text-xs tracking-[0.2em] uppercase">Subtotal</span>
                <span className="text-white/70 text-base font-light">{fmt(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-white/20 text-xs tracking-[0.2em] uppercase">Shipping</span>
                <span className="text-white/30 text-xs">Calculated at checkout</span>
              </div>
            </div>

            <div className="px-6 py-5 flex flex-col gap-3">
              <button
                onClick={() => navigate('/checkout')}
                className="w-full py-4 text-xs tracking-[0.4em] uppercase text-black font-light transition-all duration-300 hover:opacity-90 active:scale-[0.98]"
                style={{ background: 'rgba(255,255,255,0.95)' }}
              >
                Proceed to Checkout
              </button>
              <Link
                to="/shop"
                className="w-full py-3 text-xs tracking-[0.35em] uppercase text-center transition-all duration-300 block"
                style={{ border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.35)' }}
              >
                Continue Shopping
              </Link>
            </div>

            <div className="px-6 pb-5">
              <p className="text-white/15 text-[10px] tracking-[0.2em] text-center">
                Secure checkout · White-glove delivery
              </p>
            </div>
          </div>

        </div>
      )}
    </div>
  )
}
