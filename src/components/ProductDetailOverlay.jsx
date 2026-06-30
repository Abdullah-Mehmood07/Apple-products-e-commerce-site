import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function ProductDetailOverlay({ product, onClose }) {
  const overlayRef  = useRef(null)
  const panelRef    = useRef(null)
  const contentRef  = useRef(null)

  // ── Entrance ──────────────────────────────────────────────────────────────
  useEffect(() => {
    const tl = gsap.timeline()
    tl.fromTo(overlayRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.35, ease: 'power2.out' }
    )
    tl.fromTo(panelRef.current,
      { x: '100%' },
      { x: '0%', duration: 0.55, ease: 'power4.out' },
      '-=0.2'
    )
    if (contentRef.current?.children?.length) {
      tl.fromTo(contentRef.current.children,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.06, ease: 'power3.out' },
        '-=0.3'
      )
    }
  }, [])

  // ── Exit ──────────────────────────────────────────────────────────────────
  const handleClose = () => {
    const tl = gsap.timeline({ onComplete: onClose })
    tl.to(panelRef.current,    { x: '100%', duration: 0.45, ease: 'power4.in' })
    tl.to(overlayRef.current,  { opacity: 0, duration: 0.25, ease: 'power2.in' }, '-=0.2')
  }

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') handleClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-stretch justify-end"
      style={{ opacity: 0 }}
    >
      {/* ── Backdrop ──────────────────────────────────────────────── */}
      <div
        className="absolute inset-0 bg-black/70"
        style={{ backdropFilter: 'blur(6px)' }}
        onClick={handleClose}
      />

      {/* ── Slide-in panel ────────────────────────────────────────── */}
      <div
        ref={panelRef}
        className="relative z-10 w-full max-w-2xl h-full overflow-y-auto flex flex-col"
        style={{
          background: '#080808',
          borderLeft: '1px solid rgba(255,255,255,0.08)',
          transform: 'translateX(100%)',
        }}
      >
        {/* ── Top bar ─────────────────────────────────────────────── */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-8 py-5 border-b border-white/[0.06]"
          style={{ background: 'rgba(8,8,8,0.9)', backdropFilter: 'blur(20px)' }}
        >
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-white/30 text-[10px] tracking-[0.4em] uppercase font-mono">
              Product // {product.id.toUpperCase()}
            </span>
          </div>
          <button
            onClick={handleClose}
            className="text-white/30 hover:text-white transition-colors duration-200 flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase"
          >
            Close
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* ── Main content ────────────────────────────────────────── */}
        <div ref={contentRef} className="flex flex-col gap-0 flex-1">

          {/* Product visual */}
          <div
            className="relative w-full flex items-center justify-center py-16"
            style={{
              background: `radial-gradient(ellipse 60% 50% at 50% 50%, rgba(${product.accentHue},0.07) 0%, transparent 70%)`,
              minHeight: 360,
            }}
          >
            {/* CSS placeholder — same logic as ProductAsset */}
            <div
              className="relative flex items-center justify-center"
              style={{ width: 280, height: 320 }}
            >
              {/* Hex ring */}
              <svg className="absolute ring-spin" width="280" height="280" viewBox="0 0 200 200">
                <polygon points="100,4 190,52 190,148 100,196 10,148 10,52"
                  fill="none" stroke={`rgba(${product.accentHue},0.12)`}
                  strokeWidth="1" strokeDasharray="8 4" />
              </svg>
              {/* Inner box */}
              <div
                className="relative flex items-center justify-center"
                style={{
                  width: 160, height: 200,
                  background: `linear-gradient(160deg, rgba(${product.accentHue},0.08) 0%, rgba(0,0,0,0.4) 100%)`,
                  border: `1px solid rgba(${product.accentHue},0.18)`,
                }}
              >
                {['top-0 left-0','top-0 right-0','bottom-0 left-0','bottom-0 right-0'].map((pos,i) => (
                  <div key={i} className={`absolute w-3 h-3 ${pos}`} style={{
                    borderTop:    i < 2 ? `1px solid rgba(${product.accentHue},0.5)` : 'none',
                    borderBottom: i >= 2 ? `1px solid rgba(${product.accentHue},0.5)` : 'none',
                    borderLeft:   i%2===0 ? `1px solid rgba(${product.accentHue},0.5)` : 'none',
                    borderRight:  i%2===1 ? `1px solid rgba(${product.accentHue},0.5)` : 'none',
                  }} />
                ))}
                <div className="text-center">
                  <p className="text-5xl font-thin" style={{ color: `rgba(${product.accentHue},0.25)` }}>
                    {product.id.slice(0,2).toUpperCase()}
                  </p>
                </div>
              </div>
              {/* Real image — auto-swaps when asset dropped in */}
              <img src={product.imageSrc} alt={product.name}
                className="absolute inset-0 w-full h-full object-contain"
                style={{ opacity: 0, transition: 'opacity 0.8s' }}
                onLoad={e => { e.currentTarget.style.opacity = 1 }}
                onError={e => { e.currentTarget.style.display = 'none' }}
              />
            </div>

            {/* Badge */}
            <div
              className="absolute top-6 right-8 flex items-center gap-2 px-3 py-1.5 text-[9px] tracking-[0.3em] uppercase font-mono"
              style={{
                color: product.badgeColor,
                border: `1px solid ${product.badgeColor}33`,
                background: `${product.badgeColor}11`,
              }}
            >
              <svg width="8" height="8" viewBox="0 0 10 10">
                <polygon points="5,0 6.2,3.8 10,3.8 7,6.1 8.1,10 5,7.6 1.9,10 3,6.1 0,3.8 3.8,3.8" fill={product.badgeColor} />
              </svg>
              {product.badge}
            </div>
          </div>

          {/* Name + tagline */}
          <div className="px-8 py-8 border-b border-white/[0.06]">
            <p className="text-white/30 text-[10px] tracking-[0.5em] uppercase mb-2">{product.tagline}</p>
            <h1 className="text-white font-thin text-4xl tracking-[0.15em] uppercase">{product.name}</h1>
          </div>

          {/* Specs table */}
          <div className="px-8 py-8 border-b border-white/[0.06]">
            <p className="text-white/25 text-[10px] tracking-[0.4em] uppercase mb-5">Technical Specifications</p>
            <div className="grid grid-cols-2 gap-px" style={{ background: 'rgba(255,255,255,0.04)' }}>
              {product.specs.map((s) => (
                <div key={s.key} className="flex flex-col gap-1.5 p-4" style={{ background: '#080808' }}>
                  <span className="text-[9px] tracking-[0.3em] uppercase text-white/25">{s.key}</span>
                  <span className="text-white/80 text-sm font-mono">{s.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Description block */}
          <div className="px-8 py-8 border-b border-white/[0.06]">
            <p className="text-white/25 text-[10px] tracking-[0.4em] uppercase mb-4">Overview</p>
            <p className="text-white/45 text-sm leading-relaxed tracking-wide">
              The {product.name} represents the apex of precision engineering — a singular obsession
              with performance married to an uncompromising minimalist aesthetic. Every component
              is sourced to tolerances that exceed industry standards by an order of magnitude.
            </p>
            <p className="text-white/30 text-sm leading-relaxed tracking-wide mt-4">
              Crafted in limited quantities for those who understand that the finest tools
              do not announce themselves. They simply perform.
            </p>
          </div>

          {/* Variant selector */}
          <div className="px-8 py-8 border-b border-white/[0.06]">
            <p className="text-white/25 text-[10px] tracking-[0.4em] uppercase mb-5">Select Variant</p>
            <div className="flex items-center gap-3">
              {['Obsidian', 'Frost', 'Void'].map((v, i) => (
                <button
                  key={v}
                  className="px-5 py-2 text-[10px] tracking-[0.25em] uppercase transition-all duration-200"
                  style={i === 0 ? {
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

          {/* CTA */}
          <div className="px-8 py-8 mt-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-white/25 text-[10px] tracking-[0.3em] uppercase">Investment</p>
                <p className="text-white text-3xl font-extralight tracking-tight mt-1">
                  {product.price}
                </p>
              </div>
              <p className="text-white/20 text-[10px] tracking-[0.25em] uppercase text-right">
                Ships in<br />
                <span className="text-white/40">2–4 weeks</span>
              </p>
            </div>

            <button
              className="w-full py-4 text-xs tracking-[0.4em] uppercase text-black font-light transition-all duration-300 hover:opacity-90 active:scale-[0.98]"
              style={{ background: `rgb(${product.accentHue})` }}
            >
              Add to Cart
            </button>

            <button
              className="w-full mt-3 py-4 text-xs tracking-[0.4em] uppercase transition-all duration-300"
              style={{
                border: '1px solid rgba(255,255,255,0.1)',
                color: 'rgba(255,255,255,0.4)',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; e.currentTarget.style.color = 'rgba(255,255,255,0.8)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(255,255,255,0.4)' }}
            >
              Request Private Preview
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}
