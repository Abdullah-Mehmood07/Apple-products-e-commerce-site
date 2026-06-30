import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const pressEntries = [
  {
    publication: 'Wallpaper*',
    headline: 'The Object at the End of Excess',
    date: 'March 2025',
    href: '#',
  },
  {
    publication: 'Dezeen',
    headline: "NOIR’s new collection redefines material restraint",
    date: 'January 2025',
    href: '#',
  },
  {
    publication: 'WIRED',
    headline: "Why luxury's future is repairability",
    date: 'November 2024',
    href: '#',
  },
  {
    publication: 'Monocle',
    headline: 'A quiet obsession with the permanent',
    date: 'September 2024',
    href: '#',
  },
  {
    publication: 'The New York Times',
    headline: 'The anti-collection: objects that refuse to age',
    date: 'June 2024',
    href: '#',
  },
]

const pressKitAssets = [
  {
    title: 'Brand Assets',
    description: 'Logos, wordmarks, and usage guidelines',
  },
  {
    title: 'Product Photography',
    description: 'High-resolution product images, lifestyle and detail',
  },
  {
    title: 'Founder Bio',
    description: 'Editorial biography and portrait of creative director',
  },
]

const awards = [
  {
    year: '2024',
    award: 'Red Dot Award — Product Design',
    product: 'Obsidian Series Timepiece',
  },
  {
    year: '2024',
    award: 'Wallpaper* Design Award',
    product: 'The Monolith Speaker',
  },
  {
    year: '2023',
    award: 'IF Design Award — Best in Class',
    product: 'Noir Carbon Wallet',
  },
]

function DownloadIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8 2v8M5 7l3 3 3-3M3 13h10"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function PressPage() {
  const pressRowsRef = useRef([])
  const kitCardsRef = useRef([])
  const awardRowsRef = useRef([])
  const contactRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Contact block entrance
      if (contactRef.current) {
        gsap.fromTo(
          contactRef.current,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            delay: 0.15,
          }
        )
      }

      // Press rows — scroll-triggered stagger
      const validRows = pressRowsRef.current.filter(Boolean)
      if (validRows.length) {
        gsap.fromTo(
          validRows,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            stagger: 0.08,
            scrollTrigger: {
              trigger: validRows[0],
              start: 'top 85%',
              once: true,
            },
          }
        )
      }

      // Press kit cards — scroll-triggered stagger
      const validCards = kitCardsRef.current.filter(Boolean)
      if (validCards.length) {
        gsap.fromTo(
          validCards,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            stagger: 0.1,
            scrollTrigger: {
              trigger: validCards[0],
              start: 'top 85%',
              once: true,
            },
          }
        )
      }

      // Award rows — scroll-triggered stagger
      const validAwards = awardRowsRef.current.filter(Boolean)
      if (validAwards.length) {
        gsap.fromTo(
          validAwards,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            stagger: 0.09,
            scrollTrigger: {
              trigger: validAwards[0],
              start: 'top 88%',
              once: true,
            },
          }
        )
      }
    })

    return () => {
      mm.revert()
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#050505] text-white">

      {/* ── Page Header ─────────────────────────────────── */}
      <div className="px-8 md:px-16 pt-16 pb-12 border-b border-white/[0.06]">
        <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-3">
          System // Media
        </p>
        <h1 className="text-white font-thin text-[clamp(2.5rem,6vw,5rem)] leading-none tracking-[0.1em] uppercase">
          Press
        </h1>
      </div>

      {/* ── Press Contact ────────────────────────────────── */}
      <div
        ref={contactRef}
        className="flex justify-between items-start px-8 md:px-16 py-10 border-b border-white/[0.06]"
      >
        <p className="text-white/20 text-[10px] tracking-[0.4em] uppercase">
          Press Enquiries
        </p>
        <div className="text-right">
          <a
            href="mailto:press@noir.studio"
            className="text-white/60 text-sm tracking-[0.1em] hover:text-white transition-colors duration-300"
          >
            press@noir.studio
          </a>
          <div>
            <a
              href="#"
              className="border border-white/20 px-6 py-2.5 text-[10px] tracking-[0.3em] uppercase text-white/40 hover:text-white hover:border-white/60 transition-all duration-300 mt-3 inline-block"
            >
              Download Press Kit
            </a>
          </div>
        </div>
      </div>

      {/* ── Recent Coverage ──────────────────────────────── */}
      <section className="px-8 md:px-16 py-16">
        <p className="text-white/20 text-[10px] tracking-[0.5em] uppercase mb-10">
          Recent Coverage
        </p>

        {/* Top border */}
        <div className="border-b border-white/[0.06]" />

        {pressEntries.map((entry, i) => (
          <div
            key={entry.publication}
            ref={(el) => { pressRowsRef.current[i] = el }}
          >
            {/* Row */}
            <div className="flex flex-col md:flex-row md:items-center py-6 gap-3 md:gap-0">
              <span className="text-white tracking-[0.2em] uppercase text-sm font-light md:w-1/4 shrink-0">
                {entry.publication}
              </span>
              <span className="text-white/50 font-light flex-1 md:px-8 leading-snug">
                {entry.headline}
              </span>
              <span className="text-white/20 text-xs tracking-[0.2em] md:w-24 md:text-right tabular-nums shrink-0">
                {entry.date}
              </span>
              <a
                href={entry.href}
                className="text-white/30 hover:text-white text-xs tracking-[0.2em] md:ml-8 transition-colors duration-300 shrink-0"
                aria-label={`Read ${entry.headline} on ${entry.publication}`}
              >
                Read →
              </a>
            </div>
            {/* Bottom divider */}
            <div className="border-b border-white/[0.06]" />
          </div>
        ))}
      </section>

      {/* ── Press Kit ────────────────────────────────────── */}
      <section className="px-8 md:px-16 py-16 border-t border-white/[0.06]">
        <p className="text-white/20 text-[10px] tracking-[0.5em] uppercase mb-10">
          Press Kit
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/[0.06]">
          {pressKitAssets.map((asset, i) => (
            <div
              key={asset.title}
              ref={(el) => { kitCardsRef.current[i] = el }}
              className="bg-[#050505] p-8 flex flex-col justify-between min-h-[180px]"
            >
              <div>
                <p className="text-white/60 text-sm tracking-[0.3em] uppercase">
                  {asset.title}
                </p>
                <p className="text-white/30 text-xs mt-2 leading-relaxed">
                  {asset.description}
                </p>
              </div>
              <div className="flex justify-end mt-6">
                <button
                  type="button"
                  className="text-white/20 hover:text-white/60 transition-colors duration-300"
                  aria-label={`Download ${asset.title}`}
                >
                  <DownloadIcon />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Awards ───────────────────────────────────────── */}
      <section className="px-8 md:px-16 py-16 border-t border-white/[0.06]">
        <p className="text-white/20 text-[10px] tracking-[0.5em] uppercase mb-10">
          Recognition
        </p>

        {/* Top border */}
        <div className="border-b border-white/[0.06]" />

        {awards.map((item, i) => (
          <div
            key={item.award}
            ref={(el) => { awardRowsRef.current[i] = el }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center py-6 gap-2 sm:gap-0">
              <span className="text-white/20 text-xs tracking-[0.2em] sm:w-16 shrink-0 tabular-nums">
                {item.year}
              </span>
              <span className="text-white/70 tracking-[0.15em] uppercase text-sm flex-1">
                {item.award}
              </span>
              <span className="text-white/30 text-xs sm:text-right">
                {item.product}
              </span>
            </div>
            <div className="border-b border-white/[0.06]" />
          </div>
        ))}
      </section>

    </div>
  )
}
