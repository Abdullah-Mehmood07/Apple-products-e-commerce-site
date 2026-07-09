import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const DENOMINATIONS = [
  { amount: '$500',   label: 'The Introduction',  desc: 'For the discerning beginner. One exceptional object.' },
  { amount: '$1,000', label: 'The Collector',     desc: 'Enough for something significant. A considered choice.' },
  { amount: '$2,500', label: 'The Obsessive',     desc: 'Multiple objects. A curated selection.' },
  { amount: '$5,000', label: 'The Institution',   desc: 'Unrestricted access. For those who build environments.' },
]

export default function GiftCardsPage() {
  const [selected, setSelected] = useState(1)
  const [custom, setCustom]     = useState('')
  const [form, setForm]         = useState({ recipient: '', sender: '', message: '' })
  const [done, setDone]         = useState(false)
  const pageRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    gsap.fromTo(pageRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
  }, [])

  return (
    <div ref={pageRef} className="min-h-screen bg-[#050505] pt-20" style={{ opacity: 0 }}>

      <div className="px-8 md:px-16 pt-16 pb-12 border-b border-white/[0.06]">
        <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-3">System // Access Tokens</p>
        <h1 className="text-white font-thin text-[clamp(2.5rem,6vw,5rem)] leading-none tracking-[0.1em] uppercase">Gift Cards</h1>
        <p className="mt-4 text-white/30 text-sm max-w-md leading-relaxed">The permission to choose. Valid indefinitely. Redeemable on all Apple products in the collection.</p>
      </div>

      <div className="px-8 md:px-16 py-12 grid md:grid-cols-[1fr_380px] gap-12 items-start">

        <div className="flex flex-col gap-8">
          {/* Denomination cards */}
          <div>
            <p className="text-white/25 text-[10px] tracking-[0.4em] uppercase mb-5">Select Amount</p>
            <div className="grid grid-cols-2 gap-3">
              {DENOMINATIONS.map((d, i) => (
                <button
                  key={i}
                  onClick={() => { setSelected(i); setCustom('') }}
                  className="flex flex-col items-start gap-2 p-5 text-left transition-all duration-200"
                  style={selected === i ? {
                    border: '1px solid rgba(255,255,255,0.35)',
                    background: 'rgba(255,255,255,0.04)',
                  } : {
                    border: '1px solid rgba(255,255,255,0.07)',
                  }}
                >
                  <span className="text-white text-2xl font-thin tracking-tight">{d.amount}</span>
                  <span className="text-white/40 text-[10px] tracking-[0.3em] uppercase">{d.label}</span>
                  <span className="text-white/25 text-xs leading-relaxed">{d.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Custom amount */}
          <div>
            <p className="text-white/25 text-[10px] tracking-[0.4em] uppercase mb-3">Custom Amount</p>
            <div className="flex items-center border border-white/10 focus-within:border-white/25 transition-colors">
              <span className="pl-4 text-white/30 text-sm">$</span>
              <input
                type="number"
                min="100"
                placeholder="Enter amount (min. $100)"
                className="flex-1 bg-transparent px-3 py-3 text-white/80 text-sm outline-none placeholder:text-white/20"
                value={custom}
                onChange={e => { setCustom(e.target.value); setSelected(-1) }}
              />
            </div>
          </div>
        </div>

        {/* Recipient form */}
        <div className="flex flex-col gap-4" style={{ border: '1px solid rgba(255,255,255,0.07)', padding: '28px' }}>
          <p className="text-white/30 text-[10px] tracking-[0.4em] uppercase">Recipient Details</p>

          {done ? (
            <div className="flex flex-col gap-4 py-6">
              <div className="w-8 h-8 flex items-center justify-center" style={{ border: '1px solid rgba(255,255,255,0.2)' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5"><polyline points="20 6 9 17 4 12" /></svg>
              </div>
              <p className="text-white/70 text-sm">Gift card delivered to {form.recipient}.</p>
              <p className="text-white/30 text-xs">Reference: NR-GC-{Math.floor(Math.random()*90000+10000)}</p>
              <button onClick={() => setDone(false)} className="text-white/30 text-xs tracking-[0.3em] uppercase hover:text-white/60 transition-colors mt-2 text-left">Send another</button>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-1.5">
                <label className="text-white/25 text-[9px] tracking-[0.4em] uppercase">Recipient Email</label>
                <input type="email" placeholder="recipient@email.com"
                  className="bg-transparent px-4 py-3 text-white/80 text-sm border border-white/10 focus:border-white/25 outline-none transition-colors placeholder:text-white/20"
                  value={form.recipient} onChange={e => setForm(p => ({ ...p, recipient: e.target.value }))} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-white/25 text-[9px] tracking-[0.4em] uppercase">Your Name</label>
                <input type="text" placeholder="From"
                  className="bg-transparent px-4 py-3 text-white/80 text-sm border border-white/10 focus:border-white/25 outline-none transition-colors placeholder:text-white/20"
                  value={form.sender} onChange={e => setForm(p => ({ ...p, sender: e.target.value }))} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-white/25 text-[9px] tracking-[0.4em] uppercase">Personal Message</label>
                <textarea rows={3} placeholder="Optional message..."
                  className="bg-transparent px-4 py-3 text-white/80 text-sm border border-white/10 focus:border-white/25 outline-none transition-colors placeholder:text-white/20 resize-none"
                  value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} />
              </div>

              <div className="pt-2 flex flex-col gap-1.5">
                <p className="text-white/25 text-[9px] tracking-[0.4em] uppercase">Amount Selected</p>
                <p className="text-white/70 text-lg font-light">
                  {custom ? `$${custom}` : (selected >= 0 ? DENOMINATIONS[selected].amount : '—')}
                </p>
              </div>

              <button
                onClick={() => { if (form.recipient) setDone(true) }}
                className="w-full py-4 text-xs tracking-[0.4em] uppercase text-black font-light transition-all duration-300 hover:opacity-90 mt-2"
                style={{ background: 'rgba(255,255,255,0.92)' }}
              >
                Generate Gift Card
              </button>
              <p className="text-white/15 text-[10px] tracking-[0.2em] text-center">Delivered instantly by email. Valid indefinitely.</p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
