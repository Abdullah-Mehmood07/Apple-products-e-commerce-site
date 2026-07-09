import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'

const FAQS = [
  {
    category: 'Orders & Payment',
    items: [
      { q: 'What payment methods do you accept?', a: 'We accept all major credit and debit cards (Visa, Mastercard, Amex), bank transfer, and cryptocurrency for orders over $1,000. All transactions are processed over encrypted connections.' },
      { q: 'Can I modify or cancel my order?', a: 'Orders can be modified or cancelled within 2 hours of placement. After that, the order enters production or fulfilment and cannot be changed. Contact us immediately if you need to make a change.' },
      { q: 'Do you offer payment plans?', a: 'For orders over $2,000, we offer split payment over 2 or 3 instalments at no additional cost. Select "Split Payment" at checkout.' },
      { q: 'Is VAT included in displayed prices?', a: 'Prices displayed exclude VAT. The applicable rate is calculated at checkout based on your delivery address.' },
    ],
  },
  {
    category: 'Shipping & Delivery',
    items: [
      { q: 'How long does delivery take?', a: 'Standard white-glove delivery takes 7–10 business days. Express is 2–3 days. Overnight is available for select regions. International orders take 10–21 days.' },
      { q: 'Do you ship internationally?', a: 'Yes — we ship to 43 countries. Customs duties and import taxes are the responsibility of the recipient. We provide all documentation required for customs clearance.' },
      { q: 'How is my order packaged?', a: 'Every order ships in our signature matte black outer carton with internal foam inserts precision-cut for each object. The packaging is designed to be kept and reused.' },
      { q: 'Can I track my order?', a: 'Yes. You will receive a tracking link by email once your order is dispatched. All shipments require a signature on delivery.' },
    ],
  },
  {
    category: 'Returns & Exchanges',
    items: [
      { q: 'What is your return policy?', a: 'We accept returns within 30 days of delivery. Items must be unused, in original packaging, with all accessories and documentation included.' },
      { q: 'How do I initiate a return?', a: 'Email returns@noir.studio with your order number and reason. We will send a prepaid return label within 24 hours. Refunds are processed within 5 business days of receipt.' },
      { q: 'Can I exchange for a different variant?', a: 'Exchanges for a different variant of the same product are processed as a return and new order. Stock permitting, we can reserve the replacement variant during the exchange process.' },
      { q: 'Are there non-returnable items?', a: 'Opened AirPods Max (for hygiene reasons) and any product with a broken Apple seal are non-returnable. All other products must be returned in original, sealed condition.' },
    ],
  },
  {
    category: 'Product & Technical',
    items: [
      { q: 'Do products come with a warranty?', a: 'All Apple products include a 1-year limited warranty with option to extend via AppleCare+. AppleCare+ for MacBook Pro covers up to 3 years. Warranties are registered to the original purchaser.' },
      { q: 'Can I get my product serviced?', a: 'Yes. All Apple products can be serviced at any Apple Store or Apple Authorized Service Provider globally. We can assist with directing you to the nearest service location.' },
      { q: 'Are spare parts available?', a: 'Spare parts for Apple products are available through Apple\'s Self Repair program and Authorized Service network. Apple supports products with parts for a minimum of 5–7 years.' },
      { q: 'Where are products manufactured?', a: 'All products are manufactured by Apple. NOIR sources exclusively through Apple\'s authorized reseller network — every unit is new, sealed, and covered by Apple\'s standard warranty.' },
    ],
  },
  {
    category: 'Authenticity & Care',
    items: [
      { q: 'How do I verify my product is genuine?', a: 'Enter your Apple serial number at /authenticity to confirm it is NOIR-authorized stock. For full Apple verification, visit support.apple.com — Apple\'s serial lookup confirms warranty status, model, and authenticity.' },
      { q: 'How should I care for my product?', a: 'Care instructions are included in the product documentation. Generally: avoid abrasive cleaners, store in the included case when not in use, and avoid extreme temperatures.' },
      { q: 'What should I do if I receive a damaged product?', a: 'Document the damage with photos immediately upon opening, before any further handling. Contact us within 48 hours and we will arrange replacement or repair at no cost.' },
    ],
  },
  {
    category: 'Account & Privacy',
    items: [
      { q: 'Is my personal data secure?', a: 'We store only the data necessary to fulfil your order. We do not sell or share personal data with third parties. All data is encrypted at rest and in transit.' },
      { q: 'Can I delete my account?', a: 'Yes. Request account deletion from Account Settings or by emailing privacy@noir.studio. We will permanently delete your data within 30 days, retaining only what is legally required.' },
      { q: 'How do I unsubscribe from emails?', a: 'Every email contains an unsubscribe link. You can also manage preferences in Account Settings. Transactional emails (order confirmations, shipping updates) cannot be disabled.' },
    ],
  },
]

export default function FaqPage() {
  const [openItems, setOpenItems] = useState({})
  const pageRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    gsap.fromTo(pageRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
  }, [])

  const toggle = (cat, idx) => {
    const key = `${cat}-${idx}`
    setOpenItems(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div ref={pageRef} className="min-h-screen bg-[#050505] pt-20" style={{ opacity: 0 }}>

      <div className="px-8 md:px-16 pt-16 pb-12 border-b border-white/[0.06]">
        <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-3">System // Frequently Asked</p>
        <h1 className="text-white font-thin text-[clamp(2.5rem,6vw,5rem)] leading-none tracking-[0.1em] uppercase">FAQ</h1>
        <p className="mt-4 text-white/30 text-sm max-w-md leading-relaxed">Every question we have been asked more than once, answered directly.</p>
      </div>

      <div className="px-8 md:px-16 py-10 grid md:grid-cols-[240px_1fr] gap-12 items-start">

        {/* Category nav */}
        <div className="hidden md:flex flex-col gap-1 sticky top-28">
          {FAQS.map(f => (
            <a key={f.category} href={`#${f.category.replace(/\s+/g,'-')}`}
              className="text-white/30 hover:text-white text-xs tracking-[0.2em] uppercase py-2 transition-colors">
              {f.category}
            </a>
          ))}
        </div>

        {/* Questions */}
        <div className="flex flex-col gap-12">
          {FAQS.map(section => (
            <div key={section.category} id={section.category.replace(/\s+/g,'-')}>
              <p className="text-white/25 text-[10px] tracking-[0.5em] uppercase mb-5 pb-3 border-b border-white/[0.06]">{section.category}</p>
              <div className="flex flex-col gap-0 divide-y divide-white/[0.04]">
                {section.items.map((item, idx) => {
                  const key = `${section.category}-${idx}`
                  const open = !!openItems[key]
                  return (
                    <div key={idx}>
                      <button
                        onClick={() => toggle(section.category, idx)}
                        className="w-full flex items-center justify-between gap-4 py-5 text-left"
                      >
                        <span className={`text-sm tracking-wide transition-colors ${open ? 'text-white' : 'text-white/60'}`}>{item.q}</span>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
                          className="shrink-0 transition-transform duration-300 text-white/30"
                          style={{ transform: open ? 'rotate(45deg)' : 'none' }}>
                          <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                        </svg>
                      </button>
                      {open && (
                        <p className="text-white/35 text-sm leading-relaxed pb-5 pr-8">{item.a}</p>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}

          <div className="pt-4 pb-8 border-t border-white/[0.06]">
            <p className="text-white/30 text-sm mb-4">Didn&apos;t find what you need?</p>
            <Link to="/contact" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-xs tracking-[0.3em] uppercase transition-colors border border-white/15 hover:border-white/35 px-6 py-3">
              Contact Us
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
