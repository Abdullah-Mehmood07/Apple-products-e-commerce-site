import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ─── Data ────────────────────────────────────────────────────────────────────

const AUDIO_DATA = {
  label: 'Audio',
  intro: 'The Sennheiser HD 800 S is an open-back reference headphone designed for home listening and studio monitoring. It uses a standard 6.35 mm (¼") stereo jack with an included 3.5 mm adapter.',
  tables: [
    {
      title: 'HD 800 S — Cable & Connection',
      headers: ['Connector', 'Standard', 'Cable Length', 'Notes'],
      rows: [
        ['6.35 mm TRS', 'Standard stereo', '3.0 m', 'Included — primary cable'],
        ['3.5 mm TRS', 'Portable use', '3.0 m', 'Included — via adapter'],
        ['4.4 mm TRRRS', 'Balanced', '3.0 m', 'Optional upgrade cable'],
        ['XLR 4-pin', 'Balanced', '3.0 m', 'Optional upgrade cable'],
      ],
    },
    {
      title: 'HD 800 S — Amplifier Pairing Guide',
      headers: ['Output Impedance', 'Compatibility', 'Recommended Gain', 'Notes'],
      rows: [
        ['< 10 Ω', 'Ideal', 'Low', 'Best damping factor'],
        ['10 – 30 Ω', 'Good', 'Low–Medium', 'Minor tonal shift'],
        ['30 – 100 Ω', 'Acceptable', 'Medium', 'Slightly warm tonal shift'],
        ['> 100 Ω', 'Not recommended', 'High', 'Noticeable colouration'],
      ],
    },
    {
      title: 'HD 800 S — Ergonomic Specs',
      headers: ['Metric', 'Value', 'Notes'],
      rows: [
        ['Driver size', '56 mm ring radiator', 'Largest dynamic driver on market'],
        ['Headband pressure', 'Low (~ 2.5 N)', 'Optimised for long sessions'],
        ['Ear cup depth', '20 mm', 'Fits most ear sizes without contact'],
        ['Weight (bare)', '330 g', 'Excluding cable'],
      ],
    },
  ],
}

const INPUT_DATA = {
  label: 'Input',
  intro: 'The HHKB Professional Hybrid Type-S uses a 60% layout with Topre electrostatic capacitive switches. Its compact footprint and DIP-switch programmability make it ideal for any desk setup.',
  tables: [
    {
      title: 'HHKB Pro Hybrid — Layout Reference',
      headers: ['Key Count', 'Layout', 'Fn Layers', 'Notes'],
      rows: [
        ['60 keys', '60% compact', '1 Fn layer', 'No function row, no numpad'],
        ['Delete key', 'Top-right position', 'Remappable', 'UNIX layout heritage'],
        ['Control key', 'Caps Lock position', 'Via DIP sw. 3', 'Preferred by programmers'],
        ['Meta / Alt', 'Diamond layout', 'Remappable', 'Ergonomic thumb reach'],
      ],
    },
    {
      title: 'HHKB Pro Hybrid — Connectivity',
      headers: ['Mode', 'Protocol', 'Devices', 'Notes'],
      rows: [
        ['Wired', 'USB-C', '1', 'Latency < 1 ms'],
        ['Bluetooth', 'BT 4.2', 'Up to 4', 'Switch with Fn + Control + 1–4'],
        ['Battery', 'AA × 2', '—', '~3 months typical use'],
        ['Power switch', 'Hardware', '—', 'Extends battery life'],
      ],
    },
    {
      title: 'HHKB Pro Hybrid — DIP Switch Settings',
      headers: ['Switch', 'OFF (default)', 'ON', 'Use Case'],
      rows: [
        ['SW1', 'Delete = Delete', 'Delete = BS', 'Windows/Linux preference'],
        ['SW2', 'LMeta active', 'LMeta disabled', 'Mac layout'],
        ['SW3', 'CapsLock = CapsLock', 'CapsLock = Control', 'Programmer layout'],
        ['SW6', 'Bluetooth ON', 'Wired-only mode', 'Disable BT for security'],
      ],
    },
  ],
}

const OPTICS_DATA = {
  label: 'Optics',
  intro: 'The Sony Alpha 7R V uses the Sony E-Mount (FE) system with an 18 mm flange distance. Compatible natively with all Sony FE lenses, and via adapters with Canon EF, Nikon F, Leica M, and most legacy mounts.',
  tables: [
    {
      title: 'Alpha 7R V — Lens Mount Compatibility',
      headers: ['Mount', 'Adapter', 'AF Support', 'Notes'],
      rows: [
        ['Sony FE (native)', 'None', 'Full Phase-detect', 'Recommended'],
        ['Canon EF / EF-S', 'Sigma MC-11', 'Full via adapter', 'Full AF with compatible adapters'],
        ['Nikon F / G', 'Techart TZE-01', 'Full via adapter', 'AF speed varies by lens'],
        ['Leica M', 'Novoflex LEM/SAN', 'Manual only', 'Focus peaking + magnify assist'],
      ],
    },
    {
      title: 'Alpha 7R V — Sensor Crop Modes',
      headers: ['Mode', 'Resolution', 'Crop Factor', 'Use Case'],
      rows: [
        ['Full Frame', '61 MP', '1.0×', 'Maximum resolution'],
        ['APS-C / Super 35', '26 MP', '1.5×', 'APS-C lenses, extra reach'],
        ['4K Oversampled', '12 MP equiv.', '1.0×', 'Best video quality'],
        ['1.5× Clear Image Zoom', '26 MP', '1.5×', 'Digital reach, no hard crop'],
      ],
    },
    {
      title: 'Alpha 7R V — Filter Thread Reference',
      headers: ['Filter Size', 'Common FE Lenses', 'Notes'],
      rows: [
        ['67 mm', '28-70mm OSS kit', 'Most common thread'],
        ['72 mm', '35mm f/1.4 GM', 'Mid-size prime'],
        ['77 mm', '24-70mm f/2.8 GM II', 'Workhorse zoom'],
        ['82 mm', '16-35mm f/2.8 GM', 'Ultra-wide zoom'],
      ],
    },
  ],
}

const SECTIONS = [AUDIO_DATA, INPUT_DATA, OPTICS_DATA]

function TableBlock({ data }) {
  const blockRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      blockRef.current,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: blockRef.current,
          start: 'top 88%',
          once: true,
        },
      }
    )
  }, [])

  return (
    <div ref={blockRef} className="mb-10" style={{ opacity: 0 }}>
      <p className="text-white/30 text-[10px] tracking-[0.4em] uppercase mb-4">{data.title}</p>
      <div style={{ overflowX: 'auto' }}>
        <table className="w-full min-w-[520px] border-collapse">
          <thead>
            <tr>
              {data.headers.map(h => (
                <th
                  key={h}
                  className="text-left text-[9px] tracking-[0.35em] uppercase font-mono py-2.5 px-4"
                  style={{
                    color: 'rgba(255,255,255,0.25)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    background: 'rgba(255,255,255,0.02)',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row, i) => (
              <tr key={i} className="transition-colors" style={{ '--hover-bg': 'rgba(255,255,255,0.02)' }}>
                {row.map((cell, j) => (
                  <td
                    key={j}
                    className="py-2.5 px-4 text-xs"
                    style={{
                      color: j === 0 ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.4)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      fontFamily: j === 1 ? 'monospace' : 'inherit',
                      fontVariantNumeric: 'tabular-nums',
                      letterSpacing: j === 0 ? '0.08em' : '0.03em',
                    }}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function SizingGuidePage() {
  const [activeTab, setActiveTab] = useState('Audio')
  const headerRef = useRef(null)
  const tabBarRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }
    )
    gsap.fromTo(
      tabBarRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5, ease: 'power2.out', delay: 0.12 }
    )
  }, [])

  // Animate section in on tab switch
  useEffect(() => {
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
      )
    }
  }, [activeTab])

  const activeSection = SECTIONS.find(s => s.label === activeTab)

  return (
    <div className="min-h-screen bg-[#050505] pt-20">
      {/* Page header */}
      <div ref={headerRef} className="px-8 md:px-16 pt-16 pb-12 border-b border-white/[0.06]" style={{ opacity: 0 }}>
        <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-3">System // Fit Matrix</p>
        <h1 className="text-white font-thin text-[clamp(2.5rem,6vw,5rem)] leading-none tracking-[0.1em] uppercase">
          Sizing Guide
        </h1>
        <p className="mt-4 text-white/30 text-sm tracking-wide max-w-md">
          Every NOIR object is engineered to disappear into use. These specifications exist so that disappearance is guaranteed.
        </p>
      </div>

      {/* Tab bar */}
      <div
        ref={tabBarRef}
        className="px-8 md:px-16 py-5 flex items-center gap-2 border-b border-white/[0.04]"
        style={{ opacity: 0 }}
      >
        {SECTIONS.map(s => (
          <button
            key={s.label}
            onClick={() => setActiveTab(s.label)}
            className="px-5 py-2 text-[10px] tracking-[0.35em] uppercase transition-all duration-200"
            style={activeTab === s.label ? {
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'rgba(255,255,255,0.9)',
            } : {
              border: '1px solid rgba(255,255,255,0.08)',
              color: 'rgba(255,255,255,0.3)',
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div ref={contentRef} className="px-8 md:px-16 py-14" style={{ opacity: 0 }}>
        {activeSection && (
          <>
            <p className="text-white/30 text-sm tracking-wide max-w-xl mb-12 leading-relaxed">
              {activeSection.intro}
            </p>
            {activeSection.tables.map(table => (
              <TableBlock key={table.title} data={table} />
            ))}
          </>
        )}

        {/* Footer note */}
        <div
          className="mt-12 pt-8 border-t border-white/[0.05]"
        >
          <p className="text-white/15 text-[10px] tracking-[0.35em] uppercase">
            Specifications accurate as of production run AW25. Tolerances ±5% unless stated.
            Questions?{' '}
            <Link to="/contact" className="text-white/30 hover:text-white/50 transition-colors underline underline-offset-4">
              Contact Atelier
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
