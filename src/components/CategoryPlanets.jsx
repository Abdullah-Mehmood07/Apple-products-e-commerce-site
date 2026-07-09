import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ─── Planet data ─────────────────────────────────────────────────────────────
// `imageSrc` points to /assets/ — drop the real PNG there and it auto-swaps.
// `color` / `ringColor` drive the CSS-only placeholder sphere when the image
// is absent.  `parallaxFactor` controls how far each planet drifts on mousemove.

const PLANETS = [
  {
    id: 'audio',
    label: 'Audio',
    sublabel: 'AirPods Max',
    imageSrc: 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/airpods-max-compare-202409?wid=420&hei=500&fmt=jpeg&qlt=90&.v=MGJ3WGNoS1hJZng5ZTNiUkNNckE1WUNLYUZJYzNlb2M5YWlUSmxDUFM0VU1zMnAyYWJvaWNXR0hyZHB2dmJDMmdsbGZlRHV0Q3JlbHJxWXRlWjZpMnFLMWZobVVoS25GeGxET3FhTGFDUFE',
    size: 230,
    color: 'rgba(168,85,247,0.85)',
    ringColor: 'rgba(168,85,247,0.18)',
    parallaxFactor: 0.04,
    initialPos: { x: -10, y: 6 },
  },
  {
    id: 'devices',
    label: 'Devices',
    sublabel: 'iPhone 16 Pro Max',
    imageSrc: 'https://www.apple.com/v/iphone/home/cj/images/overview/select/iphone_16__b6tkv86m2gc2_large.jpg',
    size: 200,
    color: 'rgba(255,215,0,0.8)',
    ringColor: 'rgba(255,215,0,0.15)',
    parallaxFactor: 0.065,
    initialPos: { x: 14, y: -8 },
  },
  {
    id: 'laptops',
    label: 'Laptops',
    sublabel: 'MacBook Pro M4 Max',
    imageSrc: 'https://www.apple.com/v/macbook-pro/ax/images/overview/product-viewer/pv_hero_endframe__gc89p7dw1syi_large.jpg',
    size: 270,
    color: 'rgba(255,215,0,0.65)',
    ringColor: 'rgba(255,215,0,0.10)',
    parallaxFactor: 0.028,
    initialPos: { x: 6, y: 12 },
  },
  {
    id: 'vision',
    label: 'Vision',
    sublabel: 'Apple Vision Pro',
    imageSrc: 'https://www.apple.com/v/apple-vision-pro/k/images/overview/hero/hero__cvgr5aj1ttsi_large.jpg',
    size: 210,
    color: 'rgba(59,130,246,0.78)',
    ringColor: 'rgba(59,130,246,0.14)',
    parallaxFactor: 0.05,
    initialPos: { x: -12, y: -10 },
  },
  {
    id: 'tablets',
    label: 'Tablets',
    sublabel: 'iPad Pro M4',
    imageSrc: 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ipad-compare-header-pro-202405?wid=392&hei=398&fmt=png-alpha&.v=bk5Ha2llcUlIczRSRUt0WDVzK2I3aEpsdjhCN0cycWFLRklRalhsdmV1Y1k2Q3FubUg1cC93VlMzQkExalhMSzAzOVFHb3N0MkVmS01ZcFh0d1Y4R21yc3hpVFRmZnBDMzlsazg4c2M0Vk0',
    size: 185,
    color: 'rgba(16,185,129,0.8)',
    ringColor: 'rgba(16,185,129,0.14)',
    parallaxFactor: 0.07,
    initialPos: { x: 16, y: 8 },
  },
  {
    id: 'display',
    label: 'Display',
    sublabel: 'Pro Display XDR',
    imageSrc: 'https://www.apple.com/v/studio-display-xdr/b/images/overview/design/design_pf__edgw99a5y5yu_large.jpg',
    size: 165,
    color: 'rgba(249,115,22,0.75)',
    ringColor: 'rgba(249,115,22,0.12)',
    parallaxFactor: 0.085,
    initialPos: { x: -6, y: -14 },
  },
]

// ─── Single planet card ───────────────────────────────────────────────────────

function Planet({ planet, index, planetRef, onClick }) {
  const { label, sublabel, imageSrc, size, color, ringColor, initialPos } = planet

  return (
    <div
      ref={planetRef}
      data-index={index}
      onClick={onClick}
      className="planet-card relative flex flex-col items-center justify-center cursor-pointer group"
      style={{
        transform: `translate(${initialPos.x}%, ${initialPos.y}%)`,
        willChange: 'transform',
      }}
    >
      {/* ── Planet sphere (CSS-only, swaps to <img> when asset exists) ─── */}
      <div className="relative" style={{ width: size, height: size }}>

        {/* Outer atmospheric glow */}
        <div
          className="absolute rounded-full planet-shimmer"
          style={{
            inset: -24,
            background: `radial-gradient(ellipse at 35% 35%, ${color} 0%, transparent 65%)`,
            opacity: 0.08,
            filter: 'blur(20px)',
          }}
        />

        {/* Main sphere */}
        <div
          className="absolute inset-0 rounded-full transition-transform duration-700 group-hover:scale-105"
          style={{
            background: `radial-gradient(ellipse at 32% 28%, rgba(255,255,255,0.85) 0%, ${color} 35%, rgba(0,0,0,0.85) 70%, #050505 100%)`,
            boxShadow: `inset -${size * 0.15}px -${size * 0.1}px ${size * 0.3}px rgba(0,0,0,0.8), 0 0 ${size * 0.3}px ${size * 0.06}px ${color.replace(')', ', 0.3)').replace('rgba', 'rgba')}`,
          }}
        />

        {/* Surface texture overlay */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              'repeating-linear-gradient(12deg, transparent 0%, transparent 18%, rgba(255,255,255,0.012) 18.5%, transparent 19%)',
            mixBlendMode: 'overlay',
          }}
        />

        {/* Specular highlight */}
        <div
          className="absolute rounded-full"
          style={{
            width: size * 0.35,
            height: size * 0.22,
            top: size * 0.1,
            left: size * 0.12,
            background: 'radial-gradient(ellipse, rgba(255,255,255,0.55) 0%, transparent 75%)',
            filter: 'blur(4px)',
          }}
        />

        {/* Orbital ring */}
        <div
          className="absolute ring-spin"
          style={{
            inset: -size * 0.18,
            borderRadius: '50%',
            border: `1px solid ${ringColor}`,
            transform: 'rotateX(72deg)',
          }}
        />

        {/* Real image — absolutely positioned on top; hides when src 404s */}
        <img
          src={imageSrc}
          alt={label}
          className="absolute inset-0 w-full h-full object-cover rounded-full opacity-0 group-hover:opacity-0"
          style={{ mixBlendMode: 'luminosity' }}
          onLoad={(e) => {
            // Fade real image in over the CSS placeholder
            gsap.to(e.currentTarget, { opacity: 1, duration: 0.8, ease: 'power2.inOut' })
          }}
          onError={(e) => { e.currentTarget.style.display = 'none' }}
        />
      </div>

      {/* ── Label ─────────────────────────────────────────────────────── */}
      <div className="mt-6 text-center transition-all duration-500">
        <p className="text-white text-sm tracking-[0.25em] uppercase font-light">{label}</p>
        <p className="text-white/40 text-xs tracking-[0.2em] uppercase mt-1">{sublabel}</p>
        <div className="mt-3 h-px w-8 bg-white/20 mx-auto group-hover:w-16 transition-all duration-500" />
      </div>
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function CategoryPlanets() {
  const navigate     = useNavigate()
  const sectionRef   = useRef(null)
  const containerRef = useRef(null)
  const headingRef   = useRef(null)
  const planetRefs   = useRef([])

  // ── Scroll-driven entrance: planets scale + rotate in ──────────────────────
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section heading
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Staggered planet entrance
      planetRefs.current.forEach((el, i) => {
        if (!el) return
        gsap.fromTo(
          el,
          { opacity: 0, scale: 0.3, rotation: -15 + i * 10 },
          {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 1.1,
            ease: 'expo.out',
            delay: i * 0.12,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })

      // Continuous slow drift as user scrolls through section
      planetRefs.current.forEach((el, i) => {
        if (!el) return
        const dir = i % 2 === 0 ? 1 : -1
        gsap.to(el, {
          rotation: dir * 8,
          scale: 1.08,
          duration: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // ── 3-D Parallax mouse effect ───────────────────────────────────────────────
  useEffect(() => {
    const section = sectionRef.current

    const handleMouseMove = (e) => {
      const { left, top, width, height } = section.getBoundingClientRect()
      // Normalised mouse position: −1 … +1
      const mx = ((e.clientX - left) / width  - 0.5) * 2
      const my = ((e.clientY - top)  / height - 0.5) * 2

      planetRefs.current.forEach((el, i) => {
        if (!el) return
        const planet = PLANETS[i]
        const dx = mx * width  * planet.parallaxFactor
        const dy = my * height * planet.parallaxFactor

        gsap.to(el, {
          x: dx,
          y: dy,
          rotateX: -my * 6,
          rotateY:  mx * 6,
          duration: 0.9,
          ease: 'power2.out',
          overwrite: 'auto',
        })
      })
    }

    const handleMouseLeave = () => {
      planetRefs.current.forEach((el) => {
        if (!el) return
        gsap.to(el, { x: 0, y: 0, rotateX: 0, rotateY: 0, duration: 1.2, ease: 'elastic.out(1, 0.6)' })
      })
    }

    section.addEventListener('mousemove', handleMouseMove)
    section.addEventListener('mouseleave', handleMouseLeave)
    return () => {
      section.removeEventListener('mousemove', handleMouseMove)
      section.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-[#050505] overflow-hidden flex flex-col items-center justify-center py-32 px-6"
    >
      {/* Deep-space background radial */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 50%, #0d0d0d 0%, #050505 100%)',
        }}
      />

      {/* Star-field dots */}
      <StarField />

      {/* ── Section heading ─────────────────────────────────────── */}
      <div ref={headingRef} className="relative z-10 text-center mb-20">
        <span className="text-white/20 text-xs tracking-[0.5em] uppercase">Phase 02</span>
        <h2 className="mt-4 text-white font-thin text-[clamp(2rem,5vw,4.5rem)] leading-tight tracking-[0.15em] uppercase">
          Choose Your<br />
          <span className="text-white/50">Universe</span>
        </h2>
        <p className="mt-4 text-white/30 text-sm tracking-[0.25em] max-w-md mx-auto">
          Each collection is its own gravity — orbit the one that pulls you.
        </p>
      </div>

      {/* ── Planet grid ─────────────────────────────────────────── */}
      <div
        ref={containerRef}
        className="relative z-10 w-full max-w-6xl grid grid-cols-2 lg:grid-cols-3 gap-16 items-center justify-items-center"
        style={{ perspective: '1200px' }}
      >
        {PLANETS.map((planet, i) => (
          <Planet
            key={planet.id}
            planet={planet}
            index={i}
            planetRef={(el) => (planetRefs.current[i] = el)}
            onClick={() => navigate(`/shop?category=${encodeURIComponent(planet.label)}`)}
          />
        ))}
      </div>
    </section>
  )
}

// ─── Star-field background ────────────────────────────────────────────────────

function StarField() {
  // Static star positions generated from a seeded pattern
  const stars = Array.from({ length: 120 }, (_, i) => ({
    x: ((i * 137.508 + 17) % 100).toFixed(2),
    y: ((i * 97.133  + 43) % 100).toFixed(2),
    r: i % 5 === 0 ? 1.5 : i % 3 === 0 ? 1 : 0.6,
    o: (0.08 + (i % 7) * 0.04).toFixed(2),
  }))

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {stars.map((s, i) => (
        <circle
          key={i}
          cx={`${s.x}%`}
          cy={`${s.y}%`}
          r={s.r}
          fill="white"
          opacity={s.o}
        />
      ))}
    </svg>
  )
}
