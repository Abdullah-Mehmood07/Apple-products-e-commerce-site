import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ─── Data ────────────────────────────────────────────────────────────────────

const AUDIO_DATA = {
  label: 'Audio',
  intro: 'AirPods Max deliver premium over-ear audio with Apple H2 chip, Adaptive Transparency, and Personalized Spatial Audio. They pair instantly with any Apple device signed into your Apple ID.',
  tables: [
    {
      title: 'AirPods Max — Device Compatibility',
      headers: ['Device', 'Chip Required', 'Spatial Audio', 'Auto Switch'],
      rows: [
        ['iPhone 12 or later', 'A14+', 'Personalized', 'Yes'],
        ['iPad Pro M1 or later', 'M1+', 'Personalized', 'Yes'],
        ['MacBook Pro M1 or later', 'M1+', 'Yes', 'Yes'],
        ['Apple TV 4K (3rd gen)', 'A15+', 'Yes', 'No'],
      ],
    },
    {
      title: 'AirPods Max — Noise Control Modes',
      headers: ['Mode', 'Description', 'Best Use', 'Activation'],
      rows: [
        ['Active Noise Cancellation', 'Blocks external sound', 'Focus, commute', 'Crown press or Control Centre'],
        ['Adaptive Transparency', 'Natural pass-through', 'Conversations', 'Crown press or Control Centre'],
        ['Off', 'No processing', 'Low-battery use', 'Control Centre'],
      ],
    },
    {
      title: 'AirPods Max — Battery Reference',
      headers: ['Usage', 'Battery Life', 'Charge Time (0–100%)', 'Notes'],
      rows: [
        ['ANC on, audio', '30 hours', '~2 hours (USB-C)', 'Lightning model: same life'],
        ['Transparency on, audio', '30 hours', '~2 hours', 'Identical to ANC life'],
        ['5 min quick charge', '1.5 hours playback', '—', 'Emergency top-up'],
        ['Smart Case', 'Extends standby', '—', 'Ultra-low power mode'],
      ],
    },
  ],
}

const DEVICES_DATA = {
  label: 'Devices',
  intro: 'iPhone 16 Pro Max is powered by the A18 Pro chip on 3nm. It introduces Camera Control — a dedicated hardware button for the camera — and is the first iPhone built for Apple Intelligence.',
  tables: [
    {
      title: 'iPhone 16 Pro Max — Storage & Memory',
      headers: ['Storage', 'Starting Price', 'RAM', 'Notes'],
      rows: [
        ['256 GB', '$1,199', '8 GB', 'Base configuration'],
        ['512 GB', '$1,399', '8 GB', 'Recommended for video pros'],
        ['1 TB', '$1,599', '8 GB', 'Maximum storage'],
      ],
    },
    {
      title: 'iPhone 16 Pro Max — Camera System',
      headers: ['Camera', 'Resolution', 'Aperture', 'Feature'],
      rows: [
        ['Main (Fusion)', '48 MP', 'f/1.78', 'Sensor-shift OIS 2nd gen'],
        ['Ultra Wide', '48 MP', 'f/2.2', 'Macro photography'],
        ['Telephoto', '12 MP', 'f/2.8', '5× optical zoom (120mm equiv.)'],
        ['Front (TrueDepth)', '12 MP', 'f/1.9', 'Autofocus, 4K 60fps'],
      ],
    },
    {
      title: 'iPhone 16 Pro Max — Connectivity',
      headers: ['Standard', 'Speed', 'Use Case', 'Notes'],
      rows: [
        ['USB 3 via USB-C', '10 Gbps', 'File transfer, video', 'Pro video offload'],
        ['Wi-Fi 7', '~5.8 Gbps', 'Home network', 'First iPhone with Wi-Fi 7'],
        ['Bluetooth 5.3', '—', 'Accessories', 'AirPods, keyboards'],
        ['UWB (Ultra Wideband)', '—', 'AirDrop, Precision Finding', 'Second-gen chip'],
      ],
    },
  ],
}

const VISION_DATA = {
  label: 'Vision',
  intro: 'Apple Vision Pro is a spatial computer. Its dual M2 + R1 chip architecture separates general computing (M2) from real-time sensor processing (R1), ensuring the display updates in under 12ms — imperceptible to the human eye.',
  tables: [
    {
      title: 'Apple Vision Pro — Display Specs',
      headers: ['Spec', 'Value', 'Comparison', 'Notes'],
      rows: [
        ['Total pixels', '23 million', 'More than 4K TV', 'Micro-OLED per eye'],
        ['Pixels per eye', '11.5M', '~4K per eye', 'Foveated rendering'],
        ['Refresh rate', 'Up to 100Hz', '—', 'Matched to content'],
        ['Optical system', 'Custom lenses', '—', 'Prescription inserts available'],
      ],
    },
    {
      title: 'Apple Vision Pro — Fit Guide',
      headers: ['Component', 'Options', 'How to Choose', 'Notes'],
      rows: [
        ['Light Seal', 'Solo Knit / Dual Loop', 'Comfort preference', 'Both included'],
        ['Light Seal Cushion', 'XS / S / M / L / XL', 'Face shape', 'Try in-store'],
        ['Head Band', 'S / M / L', 'Head circumference', 'Measured at temples'],
        ['ZEISS Optical Inserts', 'Prescription', 'Prescription required', 'Ordered separately'],
      ],
    },
    {
      title: 'Apple Vision Pro — Battery & Power',
      headers: ['Mode', 'Duration', 'Charge', 'Notes'],
      rows: [
        ['General use', 'Up to 2 hours', 'External battery pack', 'Tethered — not on device'],
        ['Video playback', 'Up to 2.5 hours', 'External battery pack', '—'],
        ['Plugged in', 'Unlimited', 'USB-C cable to Mac', 'Full compute available'],
        ['Battery recharge', '~1.5 hours', '—', 'MagSafe-style connector'],
      ],
    },
  ],
}

const SECTIONS = [AUDIO_DATA, DEVICES_DATA, VISION_DATA]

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
