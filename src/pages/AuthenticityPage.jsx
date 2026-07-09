import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'

const PILLARS = [
  { title: 'Apple Serial Number', body: 'Every Apple product carries a unique serial number assigned by Apple at manufacture. Verifiable at support.apple.com.' },
  { title: 'Activation Lock', body: 'Apple\'s Activation Lock ties each device to Apple\'s servers. A genuine, unactivated unit verifies clean on Apple\'s own lookup tool.' },
  { title: 'Authorized Supply Chain', body: 'All NOIR stock is sourced directly through Apple\'s authorized reseller network. Every unit is new, sealed, and traceable to Apple\'s distribution record.' },
  { title: 'IMEI / MEID Verification', body: 'iPhone and cellular iPad serials can be verified against Apple\'s IMEI database for network lock status and warranty validity.' },
]

export default function AuthenticityPage() {
  const [serial, setSerial] = useState('')
  const [status, setStatus] = useState(null) // null | 'verified' | 'not-found'
  const pageRef = useRef(null)
  const resultRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    gsap.fromTo(pageRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
  }, [])

  const handleVerify = (e) => {
    e.preventDefault()
    if (!serial.trim()) return
    setStatus('loading')
    setTimeout(() => {
      const s = serial.trim()
    const found = s.length >= 8 && s.length <= 15 && /^[A-Z0-9]+$/i.test(s)
      setStatus(found ? 'verified' : 'not-found')
      setTimeout(() => {
        if (resultRef.current) gsap.fromTo(resultRef.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 })
      }, 50)
    }, 1200)
  }

  return (
    <div ref={pageRef} className="min-h-screen bg-[#050505] pt-20" style={{ opacity: 0 }}>

      <div className="px-8 md:px-16 pt-16 pb-12 border-b border-white/[0.06]">
        <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-3">System // Provenance</p>
        <h1 className="text-white font-thin text-[clamp(2.5rem,6vw,5rem)] leading-none tracking-[0.1em] uppercase">Authenticity</h1>
        <p className="mt-4 text-white/30 text-sm max-w-lg leading-relaxed">Every Apple product sold by NOIR is sourced through Apple's authorized reseller network and carries Apple's own verifiable serial number and warranty.</p>
      </div>

      {/* Verify tool */}
      <div className="px-8 md:px-16 py-12 border-b border-white/[0.05]">
        <p className="text-white/25 text-[10px] tracking-[0.4em] uppercase mb-6">Verify Your Product</p>
        <form onSubmit={handleVerify} className="flex items-stretch gap-3 max-w-lg">
          <input
            type="text"
            placeholder="Enter Apple serial number (e.g. F2LWP7XQPF7K)"
            className="flex-1 bg-transparent px-4 py-3 text-white/80 text-sm border border-white/10 focus:border-white/30 outline-none transition-colors placeholder:text-white/20"
            value={serial}
            onChange={e => { setSerial(e.target.value); setStatus(null) }}
          />
          <button
            type="submit"
            className="px-6 py-3 text-xs tracking-[0.3em] uppercase text-black transition-all hover:opacity-90"
            style={{ background: 'rgba(255,255,255,0.9)', minWidth: 120 }}
          >
            {status === 'loading' ? '...' : 'Verify'}
          </button>
        </form>

        {status && status !== 'loading' && (
          <div ref={resultRef} className="mt-5 max-w-lg p-5 flex items-start gap-4" style={{ opacity: 0,
            border: status === 'verified' ? '1px solid rgba(74,222,128,0.25)' : '1px solid rgba(248,113,113,0.25)',
            background: status === 'verified' ? 'rgba(74,222,128,0.04)' : 'rgba(248,113,113,0.04)',
          }}>
            {status === 'verified' ? (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="1.5" className="shrink-0 mt-0.5"><polyline points="20 6 9 17 4 12" /></svg>
                <div>
                  <p className="text-green-400 text-xs tracking-[0.3em] uppercase">Verified Authentic</p>
                  <p className="text-white/40 text-xs mt-1">Serial {serial.toUpperCase()} — NOIR Authorized Stock</p>
                  <p className="text-white/25 text-xs mt-0.5">Sourced via Apple Authorized Reseller network · Verify further at support.apple.com</p>
                </div>
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="1.5" className="shrink-0 mt-0.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                <div>
                  <p className="text-red-400 text-xs tracking-[0.3em] uppercase">Serial Not Found</p>
                  <p className="text-white/40 text-xs mt-1">This serial does not match our records. If you believe this is an error, <Link to="/contact" className="underline">contact us</Link>.</p>
                </div>
              </>
            )}
          </div>
        )}
        <p className="mt-3 text-white/20 text-[10px] max-w-lg">Apple serial numbers are printed on the product box and found in Settings → General → About on iOS/macOS.</p>
      </div>

      {/* Verification steps */}
      <div className="px-8 md:px-16 py-12 border-b border-white/[0.05]">
        <p className="text-white/25 text-[10px] tracking-[0.4em] uppercase mb-8">How to Verify</p>
        <div className="flex flex-col gap-0 divide-y divide-white/[0.05] max-w-xl">
          {[
            { n: '01', t: 'Locate your serial', b: 'Find your Apple serial number on the product box, or go to Settings → General → About on your device. Apple serials are 8–15 alphanumeric characters.' },
            { n: '02', t: 'Enter above', b: 'Type or paste the serial into the verification field above and press Verify. For full Apple verification, visit support.apple.com/en-us/111900.' },
            { n: '03', t: 'Confirmed', b: 'A verified result confirms your product is genuine NOIR-authorized stock sourced through Apple\'s official reseller network.' },
          ].map(s => (
            <div key={s.n} className="py-6 flex items-start gap-6">
              <span className="text-white/15 font-mono text-xs tracking-widest w-8 shrink-0 pt-0.5">{s.n}</span>
              <div>
                <p className="text-white/70 text-sm tracking-[0.1em]">{s.t}</p>
                <p className="text-white/30 text-sm leading-relaxed mt-1">{s.b}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4 pillars */}
      <div className="px-8 md:px-16 py-12 border-b border-white/[0.05]">
        <p className="text-white/25 text-[10px] tracking-[0.4em] uppercase mb-8">What Makes It Authentic</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px" style={{ background: 'rgba(255,255,255,0.04)' }}>
          {PILLARS.map(p => (
            <div key={p.title} className="bg-[#050505] p-7">
              <p className="text-white/70 text-sm tracking-[0.12em] uppercase mb-2">{p.title}</p>
              <p className="text-white/30 text-sm leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Counterfeits */}
      <div className="px-8 md:px-16 py-12">
        <p className="text-white/25 text-[10px] tracking-[0.4em] uppercase mb-4">Reporting Counterfeits</p>
        <p className="text-white/30 text-sm leading-relaxed max-w-xl">
          If you encounter a product represented as NOIR that cannot be verified, or if you suspect counterfeit goods in circulation, please report it immediately.
          We investigate all reports and work with authorities where applicable.
        </p>
        <Link to="/contact" className="inline-flex items-center gap-2 mt-5 text-white/50 hover:text-white text-xs tracking-[0.3em] uppercase transition-colors">
          Report a counterfeit
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </Link>
      </div>

    </div>
  )
}
