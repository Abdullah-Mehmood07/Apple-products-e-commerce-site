import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PILLARS = [
  {
    num: '01',
    title: 'Provenance',
    body: 'Every material is traceable to its origin. Every supplier audited. We do not traffic in ambiguity.',
  },
  {
    num: '02',
    title: 'Permanence',
    body: 'We build for decades, not seasons. Repairability is not a feature — it is a requirement.',
  },
  {
    num: '03',
    title: 'Precision',
    body: 'Tolerances that exceed specification. Components selected for the one percent, not the ninety.',
  },
  {
    num: '04',
    title: 'Restraint',
    body: 'We add nothing that does not earn its place. The object that says less has more to say.',
  },
]

const TIMELINE = [
  { year: '2019', event: 'Founded in a Tokyo workshop with three collaborators and a single guiding question: what if a product could be perfect?' },
  { year: '2021', event: 'First collection released. 200 units. Sold through direct invitation only. Waitlist of 4,000.' },
  { year: '2022', event: 'Atelier opens in Berlin. Material R&D lab established. Partnership with aerospace-grade aluminium supplier.' },
  { year: '2023', event: 'Apple Vision Pro and MacBook Pro M4 Max added to the collection. Recognised by the Red Dot Design Awards. Allocation strictly limited.' },
  { year: '2025', event: 'NOIR online. Select objects now available without invitation. The waitlist remains.' },
]

export default function WorldPage() {
  const heroRef    = useRef(null)
  const sectionsRef = useRef([])

  useEffect(() => {
    window.scrollTo(0, 0)

    gsap.fromTo(heroRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    )

    sectionsRef.current.forEach((el) => {
      if (!el) return
      gsap.fromTo(el,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none reverse' },
        }
      )
    })

    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [])

  const addRef = (el) => { if (el && !sectionsRef.current.includes(el)) sectionsRef.current.push(el) }

  return (
    <div className="min-h-screen bg-[#050505]">

      {/* ── Hero ────────────────────────────────────────────────────── */}
      <div
        ref={heroRef}
        className="relative flex flex-col items-center justify-center text-center px-8 pt-48 pb-32"
        style={{
          opacity: 0,
          background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255,255,255,0.04) 0%, transparent 70%)',
        }}
      >
        <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-6">The World of NOIR</p>
        <h1 className="text-white font-thin text-[clamp(3rem,8vw,7rem)] leading-none tracking-[0.08em] uppercase max-w-4xl">
          Against the<br />
          <span className="text-white/25">Superfluous</span>
        </h1>
        <p className="mt-8 text-white/35 text-sm leading-relaxed tracking-wide max-w-xl">
          NOIR was founded on a single premise: that the most radical act in a world drowning in
          objects is to make fewer of them, and make those few perfectly.
        </p>
        <div className="mt-12 w-px h-16 bg-gradient-to-b from-white/20 to-transparent" />
      </div>

      {/* ── Manifesto ───────────────────────────────────────────────── */}
      <div
        ref={addRef}
        className="px-8 md:px-16 lg:px-32 py-24 border-t border-white/[0.05]"
        style={{ opacity: 0 }}
      >
        <div className="max-w-3xl">
          <p className="text-white/20 text-[10px] tracking-[0.5em] uppercase mb-8">Manifesto</p>
          <p className="text-white/60 text-xl md:text-2xl font-thin leading-relaxed tracking-wide">
            "We are not interested in what the market wants. We are interested in what it needs —
            which is almost always less than what it is given."
          </p>
          <p className="mt-6 text-white/30 text-sm leading-relaxed tracking-wide">
            Every object in this collection exists because removing it from existence would leave
            a specific absence that nothing else could fill. That is the bar we apply to every
            design decision, every material choice, every line we draw or choose not to draw.
          </p>
        </div>
      </div>

      {/* ── Four Pillars ────────────────────────────────────────────── */}
      <div
        ref={addRef}
        className="px-8 md:px-16 py-20 border-t border-white/[0.05]"
        style={{ opacity: 0 }}
      >
        <p className="text-white/20 text-[10px] tracking-[0.5em] uppercase mb-12">What We Stand For</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: 'rgba(255,255,255,0.04)' }}>
          {PILLARS.map(p => (
            <div key={p.num} className="bg-[#050505] p-8 flex flex-col gap-4">
              <span className="text-white/15 text-xs font-mono tracking-widest">{p.num}</span>
              <h3 className="text-white font-light text-xl tracking-[0.15em] uppercase">{p.title}</h3>
              <p className="text-white/35 text-sm leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Timeline ────────────────────────────────────────────────── */}
      <div
        ref={addRef}
        className="px-8 md:px-16 py-20 border-t border-white/[0.05]"
        style={{ opacity: 0 }}
      >
        <p className="text-white/20 text-[10px] tracking-[0.5em] uppercase mb-12">History</p>
        <div className="max-w-2xl flex flex-col gap-0 divide-y divide-white/[0.05]">
          {TIMELINE.map(item => (
            <div key={item.year} className="py-7 flex items-start gap-8">
              <span className="shrink-0 text-white/20 text-sm font-mono tracking-widest w-12">{item.year}</span>
              <p className="text-white/45 text-sm leading-relaxed">{item.event}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Sustainability strip ─────────────────────────────────────── */}
      <div
        ref={addRef}
        className="px-8 md:px-16 py-20 border-t border-white/[0.05]"
        style={{
          opacity: 0,
          background: 'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(255,255,255,0.02) 0%, transparent 70%)',
        }}
      >
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
          <p className="text-white/20 text-[10px] tracking-[0.5em] uppercase">Responsibility</p>
          <h2 className="text-white font-thin text-[clamp(1.8rem,4vw,3.5rem)] leading-tight tracking-[0.1em] uppercase">
            Minimum footprint.<br />
            <span className="text-white/30">Maximum permanence.</span>
          </h2>
          <p className="text-white/35 text-sm leading-relaxed max-w-lg">
            We offset 200% of our carbon output, use only post-consumer recycled packaging,
            and design every product to be fully disassembled and repaired indefinitely.
            Sustainability is not a metric — it is architecture.
          </p>
          <div className="flex items-center gap-8 mt-4">
            {['Carbon Neutral+', 'Fully Repairable', 'Recycled Packaging', 'Direct Supply Chain'].map(s => (
              <div key={s} className="flex flex-col items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-white/30" />
                <p className="text-white/25 text-[9px] tracking-[0.3em] uppercase text-center">{s}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CTA ─────────────────────────────────────────────────────── */}
      <div ref={addRef} className="px-8 md:px-16 py-16 border-t border-white/[0.05] flex flex-col md:flex-row items-center justify-between gap-6" style={{ opacity: 0 }}>
        <div>
          <p className="text-white/50 text-sm tracking-wide">Ready to equip your environment?</p>
          <p className="text-white/25 text-xs mt-1">Every object ships with a certificate of authenticity.</p>
        </div>
        <Link
          to="/shop"
          className="px-10 py-4 text-xs tracking-[0.4em] uppercase text-black transition-all duration-300 hover:opacity-90"
          style={{ background: 'rgba(255,255,255,0.92)' }}
        >
          Browse Collection
        </Link>
      </div>

    </div>
  )
}
