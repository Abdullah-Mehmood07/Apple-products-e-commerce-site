import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PROCESS_STEPS = [
  {
    step: '001',
    title: 'Concept & Research',
    duration: '3–6 months',
    body: 'Every object begins as a question. We interrogate the category, the material, the user — until we understand precisely what is missing from the world and why.',
  },
  {
    step: '002',
    title: 'Material Selection',
    duration: '2–4 months',
    body: 'We evaluate materials globally. Aerospace-grade aluminium from Osaka. Beryllium drivers from a single Swiss facility. Hall-effect sensors sourced direct from the engineers who invented them.',
  },
  {
    step: '003',
    title: 'Prototyping',
    duration: '4–8 months',
    body: 'Typically 40–80 prototypes per product. We do not stop at functional. We stop at irreducible — when removing anything would make it worse.',
  },
  {
    step: '004',
    title: 'Calibration',
    duration: '1–2 months',
    body: 'Every unit is individually tested, calibrated, and signed off by a named technician. The certificate of calibration ships with the product.',
  },
  {
    step: '005',
    title: 'Delivery',
    duration: '2–4 weeks',
    body: 'White-glove fulfilment. Temperature-controlled logistics. The packaging is designed to be kept — it is the first experience of the object.',
  },
]

const SPACES = [
  { label: 'Tokyo', role: 'Founding Studio', desc: 'Where the first question was asked. Still operational.' },
  { label: 'Berlin', role: 'Material Lab', desc: 'R&D facility. All material testing and long-cycle durability work.' },
  { label: 'Zürich', role: 'Calibration Centre', desc: 'Precision calibration for optical and audio instruments.' },
]

export default function AtelierPage() {
  const heroRef = useRef(null)
  const sectionsRef = useRef([])

  useEffect(() => {
    window.scrollTo(0, 0)
    gsap.fromTo(heroRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }
    )
    sectionsRef.current.forEach(el => {
      if (!el) return
      gsap.fromTo(el,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none reverse' } }
      )
    })
    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [])

  const addRef = (el) => { if (el && !sectionsRef.current.includes(el)) sectionsRef.current.push(el) }

  return (
    <div className="min-h-screen bg-[#050505]">

      {/* Hero */}
      <div
        ref={heroRef}
        className="relative px-8 md:px-16 pt-40 pb-24"
        style={{
          opacity: 0,
          background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255,255,255,0.03) 0%, transparent 70%)',
        }}
      >
        <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-5">The Atelier</p>
        <h1 className="text-white font-thin text-[clamp(2.8rem,7vw,6.5rem)] leading-none tracking-[0.08em] uppercase max-w-2xl">
          Where Objects<br />
          <span className="text-white/25">Become Inevitable</span>
        </h1>
        <p className="mt-8 text-white/35 text-sm leading-relaxed max-w-lg">
          The atelier is not a factory. It is a place of inquiry. Each object passes through hands
          that understand what they are touching and why it must be exactly this way and no other.
        </p>
      </div>

      {/* Process */}
      <div ref={addRef} className="px-8 md:px-16 py-20 border-t border-white/[0.05]" style={{ opacity: 0 }}>
        <p className="text-white/20 text-[10px] tracking-[0.5em] uppercase mb-12">The Process</p>
        <div className="flex flex-col gap-0 divide-y divide-white/[0.05] max-w-3xl">
          {PROCESS_STEPS.map(s => (
            <div key={s.step} className="py-8 grid grid-cols-[80px_1fr] md:grid-cols-[80px_180px_1fr] gap-4 md:gap-8 items-start">
              <span className="text-white/15 text-xs font-mono tracking-widest pt-0.5">{s.step}</span>
              <div>
                <p className="text-white/80 text-sm tracking-[0.15em] uppercase">{s.title}</p>
                <p className="text-white/25 text-[10px] tracking-[0.2em] mt-1">{s.duration}</p>
              </div>
              <p className="text-white/35 text-sm leading-relaxed col-start-2 md:col-start-3">{s.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Spaces */}
      <div ref={addRef} className="px-8 md:px-16 py-20 border-t border-white/[0.05]" style={{ opacity: 0 }}>
        <p className="text-white/20 text-[10px] tracking-[0.5em] uppercase mb-10">Our Spaces</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ background: 'rgba(255,255,255,0.04)' }}>
          {SPACES.map(s => (
            <div key={s.label} className="bg-[#050505] p-10 flex flex-col gap-4">
              {/* Abstract building placeholder */}
              <div
                className="w-full mb-2 flex items-end justify-center gap-1.5"
                style={{ height: 80 }}
              >
                {[40, 64, 56, 72, 48].map((h, i) => (
                  <div key={i} className="w-4" style={{ height: h, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }} />
                ))}
              </div>
              <h3 className="text-white text-xl font-thin tracking-[0.2em] uppercase">{s.label}</h3>
              <p className="text-white/35 text-[10px] tracking-[0.3em] uppercase">{s.role}</p>
              <p className="text-white/30 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Craftsmanship note */}
      <div
        ref={addRef}
        className="px-8 md:px-16 lg:px-32 py-24 border-t border-white/[0.05]"
        style={{ opacity: 0 }}
      >
        <div className="max-w-2xl">
          <p className="text-white/20 text-[10px] tracking-[0.5em] uppercase mb-8">On Craft</p>
          <blockquote className="text-white/60 text-xl md:text-2xl font-thin leading-relaxed tracking-wide border-l border-white/15 pl-8">
            "We do not romanticise handcraft for its own sake. We use machines where machines are precise
            and hands where hands are precise. The standard is the thing — not the method."
          </blockquote>
          <p className="mt-6 text-white/30 text-sm">— Founding principle, NOIR Atelier, 2019</p>
        </div>
      </div>

      {/* Commission CTA */}
      <div
        ref={addRef}
        className="px-8 md:px-16 py-20 border-t border-white/[0.05]"
        style={{ opacity: 0, background: 'radial-gradient(ellipse 50% 80% at 50% 50%, rgba(255,255,255,0.02) 0%, transparent 70%)' }}
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="text-white/20 text-[10px] tracking-[0.5em] uppercase mb-4">Private Commission</p>
            <h2 className="text-white font-thin text-2xl md:text-3xl tracking-[0.1em] uppercase leading-tight">
              A specific problem.<br />
              <span className="text-white/35">A singular solution.</span>
            </h2>
            <p className="mt-4 text-white/30 text-sm leading-relaxed max-w-md">
              We accept a limited number of private commissions each year for clients who require
              an object that does not yet exist. Enquiries by introduction only.
            </p>
          </div>
          <Link
            to="/contact"
            className="shrink-0 px-10 py-4 text-xs tracking-[0.4em] uppercase transition-all duration-300 hover:bg-white/10"
            style={{ border: '1px solid rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.6)' }}
          >
            Enquire
          </Link>
        </div>
      </div>

    </div>
  )
}
