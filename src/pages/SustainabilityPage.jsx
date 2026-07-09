import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Animated count-up hook
function useCountUp(target, duration = 1800, startOnMount = true) {
  const [value, setValue] = useState(0)
  const rafRef = useRef(null)

  useEffect(() => {
    if (!startOnMount) return
    const isNumeric = typeof target === 'number'
    if (!isNumeric) {
      setValue(target)
      return
    }
    const start = performance.now()
    const tick = (now) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(eased * target))
      if (progress < 1) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [target, duration, startOnMount])

  return value
}

function StatItem({ value, displayValue, label, isSymbol = false }) {
  const numericTarget = isSymbol ? null : (typeof value === 'number' ? value : null)
  const counted = useCountUp(numericTarget, 1800, numericTarget !== null)

  const rendered = isSymbol
    ? displayValue
    : numericTarget !== null
    ? `${counted}${displayValue.replace(/[0-9]/g, '')}`
    : displayValue

  return (
    <div className="flex-1 flex flex-col items-center justify-center py-16 px-4 relative group">
      <span
        className="block font-thin text-white leading-none tracking-tight tabular-nums select-none"
        style={{
          fontSize: 'clamp(3rem, 8vw, 7rem)',
          fontVariantNumeric: 'tabular-nums',
          letterSpacing: isSymbol ? '0' : '-0.02em',
        }}
      >
        {rendered}
      </span>
      <span
        className="block text-white/30 uppercase mt-4 tracking-[0.4em] text-center"
        style={{ fontSize: '10px' }}
      >
        {label}
      </span>
    </div>
  )
}

export default function SustainabilityPage() {
  const statRef = useRef(null)
  const commitmentsRef = useRef(null)
  const supplyRef = useRef(null)
  const reportRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Stat strip — children fade in with stagger
      if (statRef.current) {
        const children = statRef.current.querySelectorAll('.stat-item')
        gsap.fromTo(
          children,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: statRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        )
      }

      // Commitments grid
      if (commitmentsRef.current) {
        const cards = commitmentsRef.current.querySelectorAll('.commitment-card')
        gsap.fromTo(
          cards,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: commitmentsRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        )
        const heading = commitmentsRef.current.querySelector('.section-heading')
        if (heading) {
          gsap.fromTo(
            heading,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: commitmentsRef.current,
                start: 'top 84%',
                once: true,
              },
            }
          )
        }
      }

      // Supply chain
      if (supplyRef.current) {
        const cols = supplyRef.current.querySelectorAll('.supply-col')
        gsap.fromTo(
          cols,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: supplyRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        )
        const heading = supplyRef.current.querySelector('.section-heading')
        if (heading) {
          gsap.fromTo(
            heading,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: supplyRef.current,
                start: 'top 86%',
                once: true,
              },
            }
          )
        }
      }

      // Annual report
      if (reportRef.current) {
        gsap.fromTo(
          reportRef.current,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: reportRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        )
      }
    })

    return () => {
      mm.revert()
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <div
      className="min-h-screen text-white"
      style={{ backgroundColor: '#050505', fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
    >
      {/* ── PAGE HEADER ─────────────────────────────────────────────── */}
      <div
        className="px-8 md:px-16 pt-16 pb-12 border-b"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      >
        <p
          className="text-white/20 uppercase mb-3"
          style={{ fontSize: '10px', letterSpacing: '0.6em' }}
        >
          System // Environment
        </p>
        <h1
          className="text-white font-thin uppercase leading-none"
          style={{
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            letterSpacing: '0.1em',
            fontWeight: 100,
          }}
        >
          Sustainability
        </h1>
      </div>

      {/* ── HERO STAT STRIP ─────────────────────────────────────────── */}
      <div
        ref={statRef}
        className="border-b"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      >
        <div className="flex flex-col sm:flex-row">
          {[
            { displayValue: '200%', label: 'Verified Carbon Removal', isSymbol: false, value: 200 },
            { displayValue: '100%', label: 'Recycled Packaging', isSymbol: false, value: 100 },
            { displayValue: '∞',    label: 'Repairability',          isSymbol: true },
            { displayValue: '0',    label: 'Landfill Policy',        isSymbol: false, value: 0 },
          ].map((stat, i, arr) => (
            <div
              key={stat.label}
              className="stat-item flex-1 flex flex-col items-center justify-center py-16 px-4 relative"
              style={{
                borderRight: i < arr.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                borderBottom: 'none',
              }}
            >
              <span
                className="block font-thin text-white leading-none select-none"
                style={{
                  fontSize: 'clamp(3rem, 8vw, 7rem)',
                  fontVariantNumeric: 'tabular-nums',
                  letterSpacing: stat.isSymbol ? '0' : '-0.02em',
                  fontWeight: 100,
                }}
              >
                {stat.displayValue}
              </span>
              <span
                className="block text-white/30 uppercase mt-4 text-center"
                style={{ fontSize: '10px', letterSpacing: '0.4em' }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── OUR COMMITMENTS ─────────────────────────────────────────── */}
      <div
        ref={commitmentsRef}
        className="px-8 md:px-16 py-16 border-b"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      >
        {/* Section heading */}
        <div className="section-heading mb-12">
          <p
            className="text-white/20 uppercase mb-3"
            style={{ fontSize: '10px', letterSpacing: '0.6em' }}
          >
            Framework // Commitments
          </p>
          <h2
            className="text-white font-thin uppercase leading-none"
            style={{
              fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
              letterSpacing: '0.1em',
              fontWeight: 100,
            }}
          >
            Our Commitments
          </h2>
        </div>

        {/* 2x2 grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px" style={{ background: 'rgba(255,255,255,0.08)' }}>
          {[
            {
              title: 'Carbon Neutrality',
              body: 'We offset 200% of our verified emissions through direct carbon removal projects — not offset credits. Our remaining footprint shrinks by 12% year on year.',
            },
            {
              title: 'Material Provenance',
              body: 'Every material is traced to its extraction point. No conflict minerals, no unverifiable supply chains. Full documentation on request.',
            },
            {
              title: 'Designed for Longevity',
              body: 'Apple products are built to last and supported with software updates for years longer than the industry average. Apple\'s Self Repair program ensures parts remain available.',
            },
            {
              title: 'Packaging',
              body: 'All outer packaging is post-consumer recycled or FSC-certified. Each box is designed structurally to be reused indefinitely — as storage, display, or archive.',
            },
          ].map((card) => (
            <div
              key={card.title}
              className="commitment-card p-8"
              style={{ background: '#050505' }}
            >
              <h3
                className="text-white/80 uppercase mb-4"
                style={{ letterSpacing: '0.3em', fontSize: '11px', fontWeight: 400 }}
              >
                {card.title}
              </h3>
              <p
                className="text-white/40 text-sm leading-relaxed font-light"
                style={{ maxWidth: '52ch' }}
              >
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── SUPPLY CHAIN ────────────────────────────────────────────── */}
      <div
        ref={supplyRef}
        className="px-8 md:px-16 py-16 border-b"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      >
        {/* Section heading */}
        <div className="section-heading mb-12">
          <p
            className="text-white/20 uppercase mb-3"
            style={{ fontSize: '10px', letterSpacing: '0.6em' }}
          >
            Traceability // Origin
          </p>
          <h2
            className="text-white font-thin uppercase leading-none"
            style={{
              fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
              letterSpacing: '0.1em',
              fontWeight: 100,
            }}
          >
            Supply Chain
          </h2>
        </div>

        <div className="flex flex-col md:flex-row gap-16 md:gap-24">
          {/* Left: prose */}
          <div className="supply-col flex-1">
            <p
              className="text-white/40 font-light leading-relaxed"
              style={{ fontSize: '15px', maxWidth: '56ch' }}
            >
              Every Apple product sold by NOIR comes with Apple's publicly documented environmental reports — covering material sourcing, recycled content, carbon footprint, and supply chain audits. Apple publishes a Product Environmental Report for every device. We link to the relevant report on each product page. Opacity is not an option.
            </p>
          </div>

          {/* Right: vertical flow */}
          <div className="supply-col flex-shrink-0 md:w-72">
            <div className="flex flex-col" style={{ gap: 0 }}>
              {[
                { label: 'Extraction', sub: 'Certified origin documentation' },
                { label: 'Manufacture', sub: 'Audited partner facilities' },
                { label: 'Delivery', sub: 'Carbon-neutral final mile' },
              ].map((step, i, arr) => (
                <div key={step.label} className="flex items-stretch">
                  {/* Connector column */}
                  <div className="flex flex-col items-center mr-6" style={{ width: '1px', minWidth: '1px' }}>
                    {/* Top segment — not for first item */}
                    <div
                      style={{
                        width: '1px',
                        flex: i === 0 ? '0 0 0px' : '1',
                        backgroundColor: 'rgba(255,255,255,0.10)',
                        minHeight: i === 0 ? '0' : '24px',
                      }}
                    />
                    {/* Node dot — accent stone color, single warm note */}
                    <div
                      style={{
                        width: '5px',
                        height: '5px',
                        borderRadius: '50%',
                        backgroundColor: '#8B7355',
                        flexShrink: 0,
                      }}
                    />
                    {/* Bottom segment — not for last item */}
                    <div
                      style={{
                        width: '1px',
                        flex: i === arr.length - 1 ? '0 0 0px' : '1',
                        backgroundColor: 'rgba(255,255,255,0.10)',
                        minHeight: i === arr.length - 1 ? '0' : '24px',
                      }}
                    />
                  </div>

                  {/* Step text */}
                  <div className="py-5">
                    <span
                      className="block text-white/60 uppercase"
                      style={{ letterSpacing: '0.3em', fontSize: '11px', fontWeight: 400 }}
                    >
                      {step.label}
                    </span>
                    <span
                      className="block text-white/30 mt-1"
                      style={{ fontSize: '11px', letterSpacing: '0.05em' }}
                    >
                      {step.sub}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── ANNUAL REPORT ───────────────────────────────────────────── */}
      <div
        className="px-8 md:px-16 py-16 border-b"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      >
        <div
          ref={reportRef}
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10 p-10 md:p-12 border"
          style={{
            backgroundColor: 'rgba(255,255,255,0.02)',
            borderColor: 'rgba(255,255,255,0.06)',
          }}
        >
          {/* Left */}
          <div className="flex-1">
            <p
              className="text-white/20 uppercase mb-4"
              style={{ fontSize: '10px', letterSpacing: '0.6em' }}
            >
              Documentation // Annual
            </p>
            <h3
              className="text-white font-thin uppercase mb-3"
              style={{
                fontSize: 'clamp(1.2rem, 2.5vw, 2rem)',
                letterSpacing: '0.08em',
                fontWeight: 100,
              }}
            >
              Environmental Report 2024
            </h3>
            <p
              className="text-white/30 uppercase mb-5"
              style={{ fontSize: '11px', letterSpacing: '0.3em' }}
            >
              68 pages — Published March 2024
            </p>
            <p
              className="text-white/40 font-light leading-relaxed"
              style={{ fontSize: '14px', maxWidth: '52ch' }}
            >
              A full-scope disclosure of emissions, supply chain audits, material sourcing decisions, and targets for the coming three years.
            </p>
          </div>

          {/* Right: download button */}
          <div className="flex-shrink-0">
            <button
              onClick={(e) => e.preventDefault()}
              className="block border uppercase transition-all duration-300"
              style={{
                borderColor: 'rgba(255,255,255,0.20)',
                color: 'rgba(255,255,255,0.60)',
                padding: '1rem 2rem',
                fontSize: '10px',
                letterSpacing: '0.3em',
                background: 'transparent',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.60)'
                e.currentTarget.style.color = 'rgba(255,255,255,1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.20)'
                e.currentTarget.style.color = 'rgba(255,255,255,0.60)'
              }}
            >
              Download Report
            </button>
          </div>
        </div>
      </div>

      {/* ── FOOTER NAV ──────────────────────────────────────────────── */}
      <div className="px-8 md:px-16 py-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p
            className="text-white/20 uppercase"
            style={{ fontSize: '10px', letterSpacing: '0.4em' }}
          >
            NOIR // Environmental Standards
          </p>
          <Link
            to="/"
            className="text-white/30 uppercase transition-colors duration-300 hover:text-white/70"
            style={{ fontSize: '10px', letterSpacing: '0.4em' }}
          >
            Return to Store
          </Link>
        </div>
      </div>
    </div>
  )
}
