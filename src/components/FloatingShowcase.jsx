import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PRODUCTS = [
  {
    id: 'airpods-max',
    name: 'AirPods Max',
    tagline: 'Over-ear headphones, reimagined',
    imageSrc: 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/airpods-max-compare-202409?wid=420&hei=500&fmt=jpeg&qlt=90&.v=MGJ3WGNoS1hJZng5ZTNiUkNNckE1WUNLYUZJYzNlb2M5YWlUSmxDUFM0VU1zMnAyYWJvaWNXR0hyZHB2dmJDMmdsbGZlRHV0Q3JlbHJxWXRlWjZpMnFLMWZobVVoS25GeGxET3FhTGFDUFE',
    price: '$549',
    specs: [
      { label: 'Driver',   value: '40 mm Apple-designed' },
      { label: 'Chip',     value: 'Apple H2' },
      { label: 'ANC',      value: 'Adaptive Transparency' },
      { label: 'Battery',  value: '30 h (ANC on)' },
    ],
    floatDelay: 0,
  },
  {
    id: 'iphone-16-pro-max',
    name: 'iPhone 16 Pro Max',
    tagline: 'A18 Pro. Built for Apple Intelligence.',
    imageSrc: 'https://www.apple.com/v/iphone/home/cj/images/overview/select/iphone_16__b6tkv86m2gc2_large.jpg',
    price: '$1,199',
    specs: [
      { label: 'Chip',     value: 'A18 Pro (3nm)' },
      { label: 'Display',  value: '6.9" Super Retina XDR' },
      { label: 'Camera',   value: '48 MP Fusion + 5× Tele' },
      { label: 'Build',    value: 'Grade 5 Titanium' },
    ],
    floatDelay: 0.6,
  },
  {
    id: 'macbook-pro-16-m4-max',
    name: 'MacBook Pro 16"',
    tagline: 'M4 Max. Supercharged for pros.',
    imageSrc: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-spaceblack-select-202410?wid=892&hei=820&fmt=jpeg',
    price: '$3,499',
    specs: [
      { label: 'Chip',     value: 'Apple M4 Max' },
      { label: 'GPU',      value: '40-core' },
      { label: 'Memory',   value: 'Up to 128 GB unified' },
      { label: 'Battery',  value: 'Up to 24 h' },
    ],
    floatDelay: 1.1,
  },
]

// ─── Spec overlay card ────────────────────────────────────────────────────────

function SpecOverlay({ product, visible }) {
  return (
    <div
      className="absolute inset-0 flex flex-col justify-end p-6 transition-all duration-700"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(12px)',
        pointerEvents: visible ? 'auto' : 'none',
        background:
          'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.6) 55%, transparent 100%)',
        backdropFilter: visible ? 'blur(2px)' : 'none',
      }}
    >
      {/* Price */}
      <p className="text-white/40 text-xs tracking-[0.35em] uppercase mb-1">Starting at</p>
      <p className="text-white text-3xl font-extralight tracking-tight mb-5">{product.price}</p>

      {/* Spec grid */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-3 mb-6">
        {product.specs.map((spec) => (
          <div key={spec.label}>
            <p className="text-white/30 text-[10px] tracking-[0.25em] uppercase">{spec.label}</p>
            <p className="text-white/80 text-xs mt-0.5">{spec.value}</p>
          </div>
        ))}
      </div>

      {/* Add to cart */}
      <button
        className="w-full border border-white/30 hover:border-white hover:bg-white hover:text-black py-4 text-white text-xs tracking-[0.3em] uppercase transition-all duration-400 group"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="group-hover:tracking-[0.5em] transition-all duration-300">
          Add to Cart
        </span>
      </button>
    </div>
  )
}

// ─── Glassmorphism product card ───────────────────────────────────────────────

function ProductCard({ product, cardRef }) {
  const [hovered, setHovered] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    <div
      ref={cardRef}
      className="product-card relative"
      style={{ willChange: 'transform, opacity' }}
    >
      {/* Float wrapper — GSAP targets this for the idle float animation */}
      <div
        className="float-wrapper"
        style={{ willChange: 'transform' }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* ── Card frame ──────────────────────────────────────────── */}
        <div
          className="relative overflow-hidden"
          style={{
            width: '100%',
            aspectRatio: '3/4',
            border: '1px solid rgba(255,255,255,0.1)',
            background:
              'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 50%, rgba(0,0,0,0.3) 100%)',
            backdropFilter: 'blur(12px)',
            boxShadow:
              '0 0 0 1px rgba(255,255,255,0.04) inset, 0 32px 80px rgba(0,0,0,0.6)',
            transition: 'border-color 0.5s, box-shadow 0.5s',
            ...(hovered && {
              borderColor: 'rgba(255,255,255,0.25)',
              boxShadow:
                '0 0 0 1px rgba(255,255,255,0.08) inset, 0 32px 80px rgba(0,0,0,0.8), 0 0 60px rgba(255,255,255,0.04)',
            }),
          }}
        >
          {/* Glassmorphism grid texture placeholder */}
          {!imageLoaded && (
            <div className="absolute inset-0">
              {/* Corner accents */}
              {['top-0 left-0', 'top-0 right-0', 'bottom-0 left-0', 'bottom-0 right-0'].map((pos, i) => (
                <div
                  key={i}
                  className={`absolute ${pos} w-8 h-8`}
                  style={{
                    borderTop:    i < 2 ? '1px solid rgba(255,255,255,0.2)' : 'none',
                    borderBottom: i >= 2 ? '1px solid rgba(255,255,255,0.2)' : 'none',
                    borderLeft:   i % 2 === 0 ? '1px solid rgba(255,255,255,0.2)' : 'none',
                    borderRight:  i % 2 === 1 ? '1px solid rgba(255,255,255,0.2)' : 'none',
                  }}
                />
              ))}

              {/* Centred monogram placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div
                    className="w-16 h-16 border border-white/10 rounded-full mx-auto flex items-center justify-center placeholder-pulse"
                  >
                    <span className="text-white/20 text-xl font-thin">{product.id.slice(-2)}</span>
                  </div>
                  <p className="text-white/10 text-[10px] tracking-[0.35em] uppercase mt-4">
                    Image pending
                  </p>
                </div>
              </div>

              {/* Diagonal shimmer */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.025) 50%, transparent 70%)',
                  backgroundSize: '200% 200%',
                }}
              />
            </div>
          )}

          {/* Real product image */}
          <img
            src={product.imageSrc}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ opacity: imageLoaded ? 1 : 0, transition: 'opacity 0.8s ease' }}
            onLoad={() => setImageLoaded(true)}
            onError={(e) => { e.currentTarget.style.display = 'none' }}
          />

          {/* Spec overlay (hover) */}
          <SpecOverlay product={product} visible={hovered} />
        </div>

        {/* ── Below-card meta ─────────────────────────────────────── */}
        <div className="mt-5 px-1">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-white text-sm tracking-[0.2em] uppercase font-light">
                {product.name}
              </p>
              <p className="text-white/35 text-xs tracking-[0.15em] mt-1">{product.tagline}</p>
            </div>
            <p className="text-white/60 text-sm font-extralight tabular-nums shrink-0 ml-4">
              {product.price}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function FloatingShowcase() {
  const sectionRef  = useRef(null)
  const headingRef  = useRef(null)
  const cardRefs    = useRef([])
  const floatTweens = useRef([])

  // ── Scroll-driven card entrances ────────────────────────────────────────────
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Cards stagger in
      cardRefs.current.forEach((card, i) => {
        if (!card) return

        gsap.fromTo(
          card,
          { opacity: 0, y: 80, scale: 0.92 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.1,
            ease: 'power3.out',
            delay: i * 0.15,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              toggleActions: 'play none none reverse',
            },
          }
        )

        // Scroll-past scale-up
        gsap.to(card, {
          scale: 1.04,
          duration: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            end: 'bottom 30%',
            scrub: 1.5,
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // ── Continuous floating animation (targets .float-wrapper inside each card) ─
  useEffect(() => {
    cardRefs.current.forEach((card, i) => {
      if (!card) return
      const floatEl = card.querySelector('.float-wrapper')
      if (!floatEl) return

      const tween = gsap.to(floatEl, {
        y: -18,
        duration: 3.5 + i * 0.4,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: PRODUCTS[i].floatDelay,
      })

      floatTweens.current[i] = tween
    })

    return () => {
      floatTweens.current.forEach((t) => t && t.kill())
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#050505] py-32 px-6 overflow-hidden"
    >
      {/* Ambient noise gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 30%, rgba(255,255,255,0.025) 0%, transparent 70%)',
        }}
      />

      {/* Horizontal rule + heading */}
      <div className="max-w-6xl mx-auto">
        <div ref={headingRef} className="mb-20">
          <div className="flex items-center gap-6 mb-6">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-white/20 text-xs tracking-[0.5em] uppercase">Phase 03</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2 className="text-white font-thin text-[clamp(2rem,5vw,4.5rem)] leading-tight tracking-[0.1em] uppercase">
              The Products<br />
              <span className="text-white/40">Themselves</span>
            </h2>
            <p className="text-white/30 text-sm tracking-[0.2em] max-w-xs md:text-right">
              Each piece is a statement. Hover to reveal its architecture.
            </p>
          </div>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">
          {PRODUCTS.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              cardRef={(el) => (cardRefs.current[i] = el)}
            />
          ))}
        </div>

        {/* View all CTA */}
        <div className="mt-24 flex justify-center">
          <button className="group flex items-center gap-6 border-b border-white/15 hover:border-white/50 pb-3 text-white/40 hover:text-white text-xs tracking-[0.4em] uppercase transition-all duration-500">
            View Full Collection
            <svg className="w-6 h-px overflow-visible group-hover:translate-x-2 transition-transform duration-300" viewBox="0 0 24 1" fill="none">
              <line x1="0" y1="0.5" x2="20" y2="0.5" stroke="currentColor" strokeWidth="1" />
              <path d="M16 -4 L22 0.5 L16 5" stroke="currentColor" strokeWidth="1" fill="none" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
