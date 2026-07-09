import { useState, useRef, useEffect } from 'react'
import gsap from 'gsap'

const ENQUIRY_TYPES = [
  'Product Enquiry',
  'Press & Media',
  'Wholesale',
  'General',
]

export default function ContactPage() {
  const [type, setType]       = useState(0)
  const [sent, setSent]       = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError]     = useState('')
  const [form, setForm]       = useState({ name: '', email: '', subject: '', message: '' })
  const formRef  = useRef(null)
  const heroRef  = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    gsap.fromTo([heroRef.current, formRef.current],
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.15 }
    )
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, type: ENQUIRY_TYPES[type] }),
      })
      if (!res.ok) throw new Error('Failed to send')
      gsap.to(formRef.current, {
        opacity: 0, y: -20, duration: 0.4, ease: 'power2.in',
        onComplete: () => setSent(true),
      })
    } catch {
      setError('Message could not be sent. Please try again.')
    } finally {
      setSending(false)
    }
  }

  const inputCls = "w-full bg-transparent px-4 py-3 text-white/80 text-sm tracking-wide placeholder:text-white/20 outline-none border border-white/10 focus:border-white/30 transition-colors duration-200"

  return (
    <div className="min-h-screen bg-[#050505] pt-20">

      {/* Header */}
      <div
        ref={heroRef}
        className="px-8 md:px-16 pt-16 pb-12 border-b border-white/[0.06]"
        style={{ opacity: 0 }}
      >
        <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-3">System // Contact</p>
        <h1 className="text-white font-thin text-[clamp(2.5rem,6vw,5rem)] leading-none tracking-[0.1em] uppercase">
          Get in Touch
        </h1>
        <p className="mt-5 text-white/30 text-sm leading-relaxed max-w-md">
          We respond to every message. Response time is typically 24–48 hours.
          For urgent matters, use the private preview line.
        </p>
      </div>

      <div className="px-8 md:px-16 py-12 grid md:grid-cols-[1fr_480px] gap-12 lg:gap-20">

        {/* Left: contact info */}
        <div className="flex flex-col gap-12">

          {/* Channels */}
          <div>
            <p className="text-white/20 text-[10px] tracking-[0.5em] uppercase mb-6">Direct Channels</p>
            <div className="flex flex-col gap-5">
              {[
                { label: 'General', value: 'hello@noir.studio' },
                { label: 'Press', value: 'press@noir.studio' },
                { label: 'Commissions', value: 'atelier@noir.studio' },
              ].map(c => (
                <div key={c.label} className="flex flex-col gap-1">
                  <span className="text-white/25 text-[9px] tracking-[0.4em] uppercase">{c.label}</span>
                  <span className="text-white/60 text-sm tracking-wide">{c.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Offices */}
          <div>
            <p className="text-white/20 text-[10px] tracking-[0.5em] uppercase mb-6">Locations</p>
            <div className="flex flex-col gap-6">
              {[
                { city: 'London', addr: 'Curation HQ — by appointment', note: 'Product selection & sourcing' },
                { city: 'Dubai', addr: 'Fulfilment Centre', note: 'Regional dispatch hub' },
                { city: 'Online', addr: 'noir.studio', note: 'Global — always open' },
              ].map(l => (
                <div key={l.city} className="flex flex-col gap-1">
                  <span className="text-white/60 text-sm tracking-[0.15em] uppercase">{l.city}</span>
                  <span className="text-white/30 text-sm">{l.addr}</span>
                  <span className="text-white/20 text-[10px] tracking-[0.2em] uppercase">{l.note}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Response note */}
          <div className="p-5" style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="flex items-start gap-3">
              <div className="w-1 h-1 rounded-full bg-green-400 mt-1.5 animate-pulse shrink-0" />
              <p className="text-white/30 text-xs leading-relaxed">
                All enquiries are handled by a person, not a system. We do not use automated
                triage. Your message will be read.
              </p>
            </div>
          </div>
        </div>

        {/* Right: form */}
        <div ref={formRef} style={{ opacity: 0 }}>
          {sent ? (
            <div className="flex flex-col items-start gap-5 py-10">
              <div className="w-8 h-8 flex items-center justify-center" style={{ border: '1px solid rgba(255,255,255,0.2)' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <p className="text-white/70 text-sm tracking-wide">Message received.</p>
              <p className="text-white/30 text-sm leading-relaxed">
                We'll respond to <span className="text-white/50">{form.email}</span> within 24–48 hours.
              </p>
              <button
                onClick={() => { setSent(false); setForm({ name:'', email:'', subject:'', message:'' }) }}
                className="mt-4 text-white/30 text-xs tracking-[0.3em] uppercase hover:text-white/60 transition-colors"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Enquiry type */}
              <div>
                <p className="text-white/25 text-[10px] tracking-[0.4em] uppercase mb-3">Enquiry Type</p>
                <div className="flex flex-wrap gap-2">
                  {ENQUIRY_TYPES.map((t, i) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setType(i)}
                      className="px-4 py-1.5 text-[10px] tracking-[0.25em] uppercase transition-all duration-200"
                      style={type === i ? {
                        background: 'rgba(255,255,255,0.08)',
                        border: '1px solid rgba(255,255,255,0.25)',
                        color: 'rgba(255,255,255,0.9)',
                      } : {
                        border: '1px solid rgba(255,255,255,0.08)',
                        color: 'rgba(255,255,255,0.3)',
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-2">
                <div className="flex flex-col gap-1.5">
                  <label className="text-white/25 text-[9px] tracking-[0.4em] uppercase">Name</label>
                  <input
                    className={inputCls}
                    placeholder="Your name"
                    value={form.name}
                    onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                    required
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-white/25 text-[9px] tracking-[0.4em] uppercase">Email</label>
                  <input
                    type="email"
                    className={inputCls}
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-white/25 text-[9px] tracking-[0.4em] uppercase">Subject</label>
                <input
                  className={inputCls}
                  placeholder={`Re: ${ENQUIRY_TYPES[type]}`}
                  value={form.subject}
                  onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-white/25 text-[9px] tracking-[0.4em] uppercase">Message</label>
                <textarea
                  className={inputCls + ' resize-none'}
                  rows={6}
                  placeholder="Your message..."
                  value={form.message}
                  onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                  required
                />
              </div>

              {error && (
                <p className="text-red-400/70 text-xs tracking-wide">{error}</p>
              )}

              <button
                type="submit"
                disabled={sending}
                className="w-full py-4 text-xs tracking-[0.4em] uppercase text-black font-light transition-all duration-300 hover:opacity-90 active:scale-[0.98] mt-2 disabled:opacity-50"
                style={{ background: 'rgba(255,255,255,0.92)' }}
              >
                {sending ? 'Sending…' : 'Send Message'}
              </button>

              <p className="text-white/15 text-[10px] tracking-[0.2em] text-center">
                We do not share your information with third parties.
              </p>
            </form>
          )}
        </div>

      </div>
    </div>
  )
}
