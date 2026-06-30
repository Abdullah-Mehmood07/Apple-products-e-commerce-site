import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ─── Data ────────────────────────────────────────────────────────────────────

const AUDIO_DATA = {
  label: 'Audio',
  intro: 'NOIR audio objects ship with three silicone tip sizes (S / M / L) and one foam tip set. All ear pieces conform to MMCX and 2-pin 0.78 mm standards.',
  tables: [
    {
      title: 'Tip Size Reference',
      headers: ['Size', 'Canal Diameter', 'Best for', 'Seal Rating'],
      rows: [
        ['S', '5.0 – 6.5 mm', 'Narrow canal', 'High'],
        ['M', '6.5 – 8.0 mm', 'Average canal', 'High'],
        ['L', '8.0 – 10.0 mm', 'Wide canal', 'High'],
        ['Foam', 'Self-conforming', 'Maximum isolation', 'Maximum'],
      ],
    },
    {
      title: 'Cable Compatibility',
      headers: ['Connector', 'Standard', 'Compatible Products', 'Notes'],
      rows: [
        ['MMCX', 'Industry standard', 'APEX X1', 'Rotational lock'],
        ['2-pin 0.78 mm', 'Balanced', 'All IEM variants', 'Recessed socket'],
        ['3.5 mm TRS', 'Universal', 'All', 'Unbalanced'],
        ['4.4 mm TRRRS', 'Balanced', 'APEX X1', 'Pentaconn'],
      ],
    },
    {
      title: 'Ergonomic Notes',
      headers: ['Metric', 'Value', 'Methodology'],
      rows: [
        ['Driver nozzle angle', '30° medial cant', 'IEC 60268-7 reference'],
        ['Over-ear wrap radius', '55 – 85 mm', 'Measured at ear helix'],
        ['Wearing time limit', 'No defined limit', 'User-dependent'],
        ['IP rating', 'IPX5', 'Sweat & splash'],
      ],
    },
  ],
}

const INPUT_DATA = {
  label: 'Input',
  intro: 'Input devices sized by dominant-hand measurement. Grip style significantly affects perceived size — reference both hand length and width below.',
  tables: [
    {
      title: 'Hand Size Guide',
      headers: ['Hand Length', 'Hand Width', 'Recommended Weight', 'Notes'],
      rows: [
        ['< 17 cm', '< 8 cm', '50 – 70 g', 'Small frame — max agility'],
        ['17 – 19 cm', '8 – 9.5 cm', '70 – 95 g', 'Medium — versatile'],
        ['19 – 21 cm', '9.5 – 11 cm', '95 – 110 g', 'Large — stable base'],
        ['> 21 cm', '> 11 cm', '100 – 120 g', 'Extra large — palm grip'],
      ],
    },
    {
      title: 'Grip Style Matrix',
      headers: ['Grip Style', 'Contact Area', 'Ideal Weight Range', 'Polling Sensitivity'],
      rows: [
        ['Palm', 'Full hand', '90 – 120 g', 'Lower tolerance'],
        ['Claw', 'Fingertip + rear palm', '70 – 100 g', 'Medium tolerance'],
        ['Fingertip', 'Fingertip only', '50 – 80 g', 'High tolerance'],
        ['Hybrid', 'Variable', '65 – 95 g', 'Medium-high'],
      ],
    },
    {
      title: 'VOID MK II Weight Configurations',
      headers: ['Configuration', 'Weight', 'Weight Plate', 'Use Case'],
      rows: [
        ['Bare', '82 g', 'None', 'Performance / esports'],
        ['+ 1 plate', '97 g', '15 g', 'Hybrid / everyday'],
        ['+ 2 plates', '112 g', '30 g', 'Precision / slow arm'],
        ['Max loaded', '122 g', '40 g', 'Palm grip stability'],
      ],
    },
  ],
}

const OPTICS_DATA = {
  label: 'Optics',
  intro: 'NOIR optics mount via the NOIR Lock system — a proprietary bayonet derived from the M-mount standard. Third-party adapters for E, L, and RF mounts are available.',
  tables: [
    {
      title: 'Mount Compatibility',
      headers: ['Mount System', 'Adapter Required', 'Flange Distance', 'AF Support'],
      rows: [
        ['NOIR Lock (native)', 'None', '16.84 mm', 'Full'],
        ['Sony E-Mount', 'NR-E01', '18.0 mm', 'Full via adapter'],
        ['Leica M-Mount', 'NR-M01', '27.8 mm', 'Manual only'],
        ['Canon RF', 'NR-RF01', '20.0 mm', 'Full via adapter'],
        ['Nikon Z', 'NR-Z01', '16.84 mm', 'Full via adapter'],
        ['L-Mount', 'NR-L01', '20.0 mm', 'Full via adapter'],
      ],
    },
    {
      title: 'CIPHER S Sensor Coverage',
      headers: ['Lens Format', 'Coverage', 'Crop Factor', 'Max Aperture Usable'],
      rows: [
        ['Full Frame 35 mm', 'Full', '1.0×', 'f/1.4'],
        ['Medium Format', 'Centre crop', '0.8×', 'f/1.8'],
        ['APS-C', 'Full sensor', '1.5×', 'f/1.4'],
        ['Micro 4/3', 'Centre crop', '2.0×', 'f/2.0'],
      ],
    },
    {
      title: 'Physical Dimension Tolerances',
      headers: ['Spec', 'Minimum', 'Maximum', 'Notes'],
      rows: [
        ['Lens diameter (filter thread)', '49 mm', '95 mm', 'Adapter ring included ≥77 mm'],
        ['Lens weight', '60 g', '2,400 g', 'Balance grip recommended > 1 kg'],
        ['Extension tube depth', '10 mm', '65 mm', 'For macro; AF preserved ≤25 mm'],
        ['Anamorphic squeeze ratio', '1.33×', '2.0×', 'De-squeeze in firmware'],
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
