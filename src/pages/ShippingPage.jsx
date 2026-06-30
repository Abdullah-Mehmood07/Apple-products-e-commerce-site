import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ShippingPage() {
  const heroRef = useRef(null)
  const shippingRef = useRef(null)
  const returnsRef = useRef(null)
  const restrictionsRef = useRef(null)
  const faqRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)

    const sections = [
      shippingRef.current,
      returnsRef.current,
      restrictionsRef.current,
      faqRef.current,
    ]

    sections.forEach((section) => {
      if (!section) return
      gsap.fromTo(
        section,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      )
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  const shippingRows = [
    {
      method: 'Standard White-Glove',
      timeframe: '7–10 business days',
      cost: 'Complimentary over $500',
      notes: 'Dedicated courier, signature required',
    },
    {
      method: 'Express Priority',
      timeframe: '2–3 business days',
      cost: '$45',
      notes: 'Tracked, insured to full value',
    },
    {
      method: 'Overnight Secure',
      timeframe: 'Next business day',
      cost: '$120',
      notes: 'Cut-off 2PM, metropolitan areas',
    },
    {
      method: 'International',
      timeframe: '10–21 business days',
      cost: 'Calculated at checkout',
      notes: 'Duties and taxes included',
    },
  ]

  const returnSteps = [
    {
      number: '1',
      title: 'Initiate',
      description:
        'Email returns@noir.studio or use your account dashboard to submit a return request.',
    },
    {
      number: '2',
      title: 'Packaging',
      description:
        'Repack the item in its original packaging. Our team can provide replacement packaging on request.',
    },
    {
      number: '3',
      title: 'Collection',
      description:
        'We schedule a door collection at your convenience. All items are insured during transit.',
    },
    {
      number: '4',
      title: 'Refund',
      description:
        'Inspection takes 2 business days. Refund is issued to your original payment method within 5 days.',
    },
  ]

  const restrictions = [
    'Custom and bespoke commissions',
    'Personalised or engraved items',
    'Opened audio accessories (IEMs, headphones removed from sealed packaging)',
    'Items showing signs of use, modification, or damage',
    'Digital downloads and software licences',
  ]

  const faqs = [
    {
      question: 'Do you ship to all countries?',
      answer:
        'We ship to over 40 countries. Import duties and local taxes are calculated at checkout and included in the final price — there are no surprises at the door.',
    },
    {
      question: 'Can I change my delivery address after ordering?',
      answer:
        'Address changes are possible within 2 hours of placing your order. Contact us immediately at orders@noir.studio and we will amend your details before dispatch.',
    },
    {
      question: 'What happens if I miss the delivery?',
      answer:
        'Our courier will make two additional attempts and leave a card. Items are held at a secure local depot for 7 days before being returned.',
    },
    {
      question: 'Is my order insured during shipping?',
      answer:
        'Every shipment is insured to its full invoice value from the moment it leaves our atelier until it is signed for at your door.',
    },
  ]

  return (
    <div className="min-h-screen bg-[#050505] text-white">

      {/* Page Header */}
      <div
        ref={heroRef}
        className="px-8 md:px-16 pt-16 pb-12 border-b border-white/[0.06]"
      >
        <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-3">
          System // Logistics
        </p>
        <h1 className="text-white font-thin text-[clamp(2.5rem,6vw,5rem)] leading-none tracking-[0.1em] uppercase">
          Shipping &amp; Returns
        </h1>
      </div>

      {/* Shipping Methods */}
      <div
        ref={shippingRef}
        className="px-8 md:px-16 py-16 border-b border-white/[0.06]"
      >
        <p className="text-white/30 text-[10px] tracking-[0.4em] uppercase mb-8">
          Delivery Methods
        </p>

        {/* Table Header */}
        <div className="grid grid-cols-4 gap-8 pb-4 border-b border-white/[0.06]">
          <span className="text-white/20 text-[9px] tracking-[0.4em] uppercase">Method</span>
          <span className="text-white/20 text-[9px] tracking-[0.4em] uppercase">Timeframe</span>
          <span className="text-white/20 text-[9px] tracking-[0.4em] uppercase">Cost</span>
          <span className="text-white/20 text-[9px] tracking-[0.4em] uppercase">Notes</span>
        </div>

        {/* Table Rows */}
        {shippingRows.map((row, i) => (
          <div
            key={i}
            className="grid grid-cols-4 gap-8 py-5 border-b border-white/[0.04]"
          >
            <span className="text-white/70 text-sm font-light tracking-[0.05em]">
              {row.method}
            </span>
            <span className="text-white/40 text-sm">{row.timeframe}</span>
            <span className="text-white/60 text-sm tabular-nums">{row.cost}</span>
            <span className="text-white/30 text-xs">{row.notes}</span>
          </div>
        ))}
      </div>

      {/* Returns */}
      <div
        ref={returnsRef}
        className="px-8 md:px-16 py-16 border-b border-white/[0.06]"
      >
        <p className="text-white/30 text-[10px] tracking-[0.4em] uppercase mb-8">
          Returns Policy
        </p>

        <p className="text-white/40 font-light text-sm leading-relaxed max-w-2xl mb-12">
          We offer a 30-day return window from the date of delivery. Items must be returned in their
          original, unused condition with all packaging intact. We collect from your door — there is
          no need to visit a carrier.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-8">
          {returnSteps.map((step) => (
            <div key={step.number}>
              <p className="text-white/10 font-thin text-5xl leading-none mb-4">
                {step.number}
              </p>
              <p className="text-white/60 tracking-[0.3em] uppercase text-xs mb-2">
                {step.title}
              </p>
              <p className="text-white/30 text-xs leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Restrictions */}
      <div
        ref={restrictionsRef}
        className="px-8 md:px-16 py-16 border-b border-white/[0.06]"
      >
        <p className="text-white/30 text-[10px] tracking-[0.4em] uppercase mb-8">
          Non-Returnable Items
        </p>

        <p className="text-white/40 font-light text-sm leading-relaxed max-w-2xl mb-8">
          The following items are excluded from our returns policy by their nature. Please review
          carefully before purchase.
        </p>

        <div className="flex flex-col gap-4 max-w-2xl">
          {restrictions.map((item, i) => (
            <div key={i} className="flex items-start">
              <span className="text-white/20 mr-4 mt-0.5 text-xs select-none">—</span>
              <span className="text-white/40 text-sm font-light">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div
        ref={faqRef}
        className="px-8 md:px-16 py-16"
      >
        <p className="text-white/30 text-[10px] tracking-[0.4em] uppercase mb-8">
          Frequently Asked
        </p>

        <div className="max-w-2xl">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border-b border-white/[0.04] py-6"
            >
              <p className="text-white/60 text-sm font-light tracking-[0.04em] mb-2">
                {faq.question}
              </p>
              <p className="text-white/30 text-sm leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
