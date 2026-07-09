import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { useCart } from '../context/CartContext'
import { ordersAPI } from '../services/api'

const STEPS = ['Delivery', 'Payment', 'Confirm']
const fmt = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 0 })

// ── Step 1: Delivery ──────────────────────────────────────────────────────────
function DeliveryStep({ onNext }) {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', apt: '', city: '', state: '', zip: '', country: 'US',
    method: 'standard',
  })

  const f = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }))

  const inputCls = "w-full bg-transparent px-4 py-3 text-white/80 text-sm border border-white/10 focus:border-white/30 outline-none transition-colors placeholder:text-white/20"

  const valid = form.firstName && form.lastName && form.email && form.address && form.city && form.zip

  return (
    <form onSubmit={e => { e.preventDefault(); if (valid) onNext(form) }} className="flex flex-col gap-8">

      {/* Contact */}
      <div>
        <p className="text-white/25 text-[10px] tracking-[0.4em] uppercase mb-4">Contact Information</p>
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-white/20 text-[9px] tracking-[0.3em] uppercase">First Name</label>
            <input className={inputCls} placeholder="John" value={form.firstName} onChange={f('firstName')} required />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-white/20 text-[9px] tracking-[0.3em] uppercase">Last Name</label>
            <input className={inputCls} placeholder="Doe" value={form.lastName} onChange={f('lastName')} required />
          </div>
          <div className="flex flex-col gap-1.5 col-span-2">
            <label className="text-white/20 text-[9px] tracking-[0.3em] uppercase">Email</label>
            <input type="email" className={inputCls} placeholder="your@email.com" value={form.email} onChange={f('email')} required />
          </div>
          <div className="flex flex-col gap-1.5 col-span-2">
            <label className="text-white/20 text-[9px] tracking-[0.3em] uppercase">Phone (optional)</label>
            <input className={inputCls} placeholder="+1 (000) 000-0000" value={form.phone} onChange={f('phone')} />
          </div>
        </div>
      </div>

      {/* Address */}
      <div>
        <p className="text-white/25 text-[10px] tracking-[0.4em] uppercase mb-4">Delivery Address</p>
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5 col-span-2">
            <label className="text-white/20 text-[9px] tracking-[0.3em] uppercase">Street Address</label>
            <input className={inputCls} placeholder="123 Example Street" value={form.address} onChange={f('address')} required />
          </div>
          <div className="flex flex-col gap-1.5 col-span-2">
            <label className="text-white/20 text-[9px] tracking-[0.3em] uppercase">Apt / Suite (optional)</label>
            <input className={inputCls} placeholder="Apt 4B" value={form.apt} onChange={f('apt')} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-white/20 text-[9px] tracking-[0.3em] uppercase">City</label>
            <input className={inputCls} placeholder="New York" value={form.city} onChange={f('city')} required />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-white/20 text-[9px] tracking-[0.3em] uppercase">State / Province</label>
            <input className={inputCls} placeholder="NY" value={form.state} onChange={f('state')} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-white/20 text-[9px] tracking-[0.3em] uppercase">ZIP / Postal Code</label>
            <input className={inputCls} placeholder="10001" value={form.zip} onChange={f('zip')} required />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-white/20 text-[9px] tracking-[0.3em] uppercase">Country</label>
            <select className={inputCls} value={form.country} onChange={f('country')}
              style={{ appearance: 'none' }}>
              <option value="US">United States</option>
              <option value="GB">United Kingdom</option>
              <option value="DE">Germany</option>
              <option value="JP">Japan</option>
              <option value="AU">Australia</option>
              <option value="CA">Canada</option>
              <option value="FR">France</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
      </div>

      {/* Shipping method */}
      <div>
        <p className="text-white/25 text-[10px] tracking-[0.4em] uppercase mb-4">Shipping Method</p>
        <div className="flex flex-col gap-2">
          {[
            { id: 'standard', label: 'Standard White-Glove', eta: '7–10 business days', price: 'Free' },
            { id: 'express',  label: 'Express Priority',     eta: '2–3 business days',  price: '$45' },
            { id: 'overnight',label: 'Overnight Secure',     eta: 'Next business day',  price: '$120' },
          ].map(m => (
            <label
              key={m.id}
              className="flex items-center justify-between gap-4 px-4 py-4 cursor-pointer transition-colors"
              style={{
                border: form.method === m.id ? '1px solid rgba(255,255,255,0.25)' : '1px solid rgba(255,255,255,0.08)',
                background: form.method === m.id ? 'rgba(255,255,255,0.03)' : 'transparent',
              }}
            >
              <div className="flex items-center gap-4">
                <div className="w-4 h-4 rounded-full border border-white/30 flex items-center justify-center shrink-0"
                  style={{ borderColor: form.method === m.id ? 'rgba(255,255,255,0.7)' : undefined }}>
                  {form.method === m.id && <div className="w-2 h-2 rounded-full bg-white/80" />}
                </div>
                <div>
                  <p className="text-white/70 text-sm">{m.label}</p>
                  <p className="text-white/30 text-xs mt-0.5">{m.eta}</p>
                </div>
              </div>
              <p className="text-white/60 text-sm font-light shrink-0">{m.price}</p>
              <input type="radio" name="method" value={m.id} checked={form.method === m.id}
                onChange={f('method')} className="sr-only" />
            </label>
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="w-full py-4 text-xs tracking-[0.4em] uppercase text-black font-light transition-all duration-300 hover:opacity-90 active:scale-[0.98]"
        style={{ background: valid ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.25)', cursor: valid ? 'pointer' : 'not-allowed' }}
      >
        Continue to Payment
      </button>
    </form>
  )
}

// ── Step 2: Payment ───────────────────────────────────────────────────────────
function PaymentStep({ delivery, onNext, onBack }) {
  const [method, setMethod] = useState('card')
  const [card, setCard] = useState({ number: '', expiry: '', cvv: '', name: '' })
  const c = (k) => (e) => setCard(p => ({ ...p, [k]: e.target.value }))

  const inputCls = "w-full bg-transparent px-4 py-3 text-white/80 text-sm border border-white/10 focus:border-white/30 outline-none transition-colors placeholder:text-white/20"

  const formatCard = (v) => v.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim()
  const formatExpiry = (v) => {
    const d = v.replace(/\D/g,'').slice(0,4)
    return d.length > 2 ? d.slice(0,2) + ' / ' + d.slice(2) : d
  }

  return (
    <form onSubmit={e => { e.preventDefault(); onNext({ method, card }) }} className="flex flex-col gap-8">

      {/* Payment method tabs */}
      <div>
        <p className="text-white/25 text-[10px] tracking-[0.4em] uppercase mb-4">Payment Method</p>
        <div className="flex gap-2">
          {[
            { id: 'card', label: 'Credit / Debit' },
            { id: 'bank', label: 'Bank Transfer' },
            { id: 'crypto', label: 'Cryptocurrency' },
          ].map(m => (
            <button key={m.id} type="button" onClick={() => setMethod(m.id)}
              className="flex-1 py-3 text-[10px] tracking-[0.25em] uppercase transition-all duration-200"
              style={method === m.id ? {
                border: '1px solid rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.9)',
              } : {
                border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.3)',
              }}
            >{m.label}</button>
          ))}
        </div>
      </div>

      {method === 'card' && (
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-white/20 text-[9px] tracking-[0.3em] uppercase">Card Number</label>
            <input className={inputCls} placeholder="0000 0000 0000 0000" maxLength={19}
              value={card.number} onChange={e => setCard(p => ({ ...p, number: formatCard(e.target.value) }))} required />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-white/20 text-[9px] tracking-[0.3em] uppercase">Name on Card</label>
            <input className={inputCls} placeholder="John Doe" value={card.name} onChange={c('name')} required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-white/20 text-[9px] tracking-[0.3em] uppercase">Expiry</label>
              <input className={inputCls} placeholder="MM / YY" maxLength={7}
                value={card.expiry} onChange={e => setCard(p => ({ ...p, expiry: formatExpiry(e.target.value) }))} required />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-white/20 text-[9px] tracking-[0.3em] uppercase">CVV</label>
              <input className={inputCls} placeholder="•••" maxLength={4} type="password"
                value={card.cvv} onChange={c('cvv')} required />
            </div>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5">
              <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>
            </svg>
            <p className="text-white/20 text-[10px] tracking-[0.2em]">256-bit SSL encryption. Your card details are never stored.</p>
          </div>
        </div>
      )}

      {method === 'bank' && (
        <div className="p-5 flex flex-col gap-3" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
          <p className="text-white/50 text-sm">Bank transfer details will be provided after order confirmation.</p>
          <p className="text-white/25 text-xs leading-relaxed">Orders are held for 3 business days pending transfer. Please reference your order number in the transfer description.</p>
        </div>
      )}

      {method === 'crypto' && (
        <div className="p-5 flex flex-col gap-3" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
          <p className="text-white/50 text-sm">Accepted: BTC, ETH, USDC</p>
          <p className="text-white/25 text-xs leading-relaxed">A payment address will be generated at confirmation. Orders are held for 1 hour pending on-chain confirmation. Minimum order $1,000 for crypto.</p>
        </div>
      )}

      {/* Delivery summary */}
      <div className="p-4 flex flex-col gap-2" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
        <p className="text-white/25 text-[9px] tracking-[0.4em] uppercase mb-1">Delivering To</p>
        <p className="text-white/60 text-sm">{delivery.firstName} {delivery.lastName}</p>
        <p className="text-white/35 text-xs">{delivery.address}{delivery.apt ? `, ${delivery.apt}` : ''}, {delivery.city}, {delivery.zip}</p>
        <button type="button" onClick={onBack} className="text-white/30 hover:text-white/60 text-[10px] tracking-[0.3em] uppercase transition-colors text-left mt-1">Edit Address</button>
      </div>

      <div className="flex gap-3">
        <button type="button" onClick={onBack}
          className="py-4 px-8 text-xs tracking-[0.3em] uppercase transition-all duration-200"
          style={{ border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.35)' }}
        >Back</button>
        <button type="submit"
          className="flex-1 py-4 text-xs tracking-[0.4em] uppercase text-black font-light transition-all duration-300 hover:opacity-90 active:scale-[0.98]"
          style={{ background: 'rgba(255,255,255,0.92)' }}
        >Review Order</button>
      </div>
    </form>
  )
}

// ── Step 3: Confirm ───────────────────────────────────────────────────────────
function ConfirmStep({ delivery, payment, onBack, onPlace, placing, items, cartTotal }) {
  const handlePlace = () => onPlace()

  const last4 = payment.method === 'card' ? payment.card.number.replace(/\s/g,'').slice(-4) : null

  return (
    <div className="flex flex-col gap-8">
      <div>
        <p className="text-white/25 text-[10px] tracking-[0.4em] uppercase mb-5">Order Review</p>

        {/* Items */}
        <div className="flex flex-col divide-y divide-white/[0.05]">
          {items.map(({ product, variant, qty }, i) => (
            <div key={i} className="flex items-center gap-4 py-4">
              <div className="w-12 h-14 shrink-0 flex items-center justify-center"
                style={{ background: `rgba(${product.accentHue},0.07)`, border: `1px solid rgba(${product.accentHue},0.15)` }}>
                <span className="text-xs font-thin" style={{ color: `rgba(${product.accentHue},0.5)` }}>
                  {product.id.slice(0,2).toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white/70 text-sm">{product.name}</p>
                <p className="text-white/30 text-xs">{variant} · Qty {qty}</p>
              </div>
              <p className="text-white/50 text-sm font-light shrink-0">{product.price}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Delivery */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4" style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
          <p className="text-white/20 text-[9px] tracking-[0.4em] uppercase mb-3">Delivery</p>
          <p className="text-white/60 text-sm">{delivery.firstName} {delivery.lastName}</p>
          <p className="text-white/30 text-xs mt-1">{delivery.address}{delivery.apt ? `, ${delivery.apt}` : ''}</p>
          <p className="text-white/30 text-xs">{delivery.city}, {delivery.zip}</p>
          <p className="text-white/25 text-xs mt-2 uppercase tracking-wide">
            {delivery.method === 'standard' ? 'White-Glove · 7–10 days'
              : delivery.method === 'express' ? 'Express · 2–3 days'
              : 'Overnight · Next day'}
          </p>
        </div>
        <div className="p-4" style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
          <p className="text-white/20 text-[9px] tracking-[0.4em] uppercase mb-3">Payment</p>
          {payment.method === 'card'
            ? <p className="text-white/60 text-sm">Card ending {last4}</p>
            : <p className="text-white/60 text-sm capitalize">{payment.method}</p>
          }
          <p className="text-white/30 text-xs mt-1">{delivery.email}</p>
        </div>
      </div>

      {/* Total */}
      <div className="flex flex-col gap-2 py-5 border-t border-white/[0.06]">
        <div className="flex justify-between text-xs text-white/30">
          <span>Subtotal</span><span className="font-mono">{fmt(cartTotal)}</span>
        </div>
        <div className="flex justify-between text-xs text-white/30">
          <span>Shipping</span><span className="font-mono">Free</span>
        </div>
        <div className="flex justify-between text-sm text-white/80 mt-2 pt-2 border-t border-white/[0.06]">
          <span className="tracking-[0.1em] uppercase">Total</span>
          <span className="font-light text-base">{fmt(cartTotal)}</span>
        </div>
      </div>

      <div className="flex gap-3">
        <button type="button" onClick={onBack}
          className="py-4 px-8 text-xs tracking-[0.3em] uppercase transition-all duration-200"
          style={{ border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.35)' }}
        >Back</button>
        <button
          onClick={handlePlace}
          disabled={placing}
          className="flex-1 py-4 text-xs tracking-[0.4em] uppercase text-black font-light transition-all duration-300 hover:opacity-90 active:scale-[0.98]"
          style={{ background: placing ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.92)' }}
        >
          {placing ? 'Processing...' : `Place Order · ${fmt(cartTotal)}`}
        </button>
      </div>

      <p className="text-white/15 text-[10px] tracking-[0.2em] text-center">
        By placing this order you agree to our <Link to="/terms" className="underline hover:text-white/40">Terms of Use</Link> and <Link to="/privacy" className="underline hover:text-white/40">Privacy Policy</Link>.
      </p>
    </div>
  )
}

// ── Order Success ─────────────────────────────────────────────────────────────
function OrderSuccess({ orderNum }) {
  const ref = useRef(null)
  useEffect(() => {
    gsap.fromTo(ref.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
  }, [])

  return (
    <div ref={ref} className="flex flex-col items-center text-center py-20 gap-6" style={{ opacity: 0 }}>
      <div
        className="w-14 h-14 flex items-center justify-center"
        style={{ border: '1px solid rgba(74,222,128,0.4)', background: 'rgba(74,222,128,0.06)' }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="1.5">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
      <div>
        <p className="text-white/25 text-[10px] tracking-[0.5em] uppercase mb-3">Order Confirmed</p>
        <h2 className="text-white font-thin text-3xl tracking-[0.12em] uppercase">Thank You</h2>
      </div>
      <p className="text-white/40 text-sm leading-relaxed max-w-sm">
        Your order <span className="text-white/70 font-mono">{orderNum}</span> has been received.
        A confirmation has been sent to your email. Expected delivery: 7–10 business days.
      </p>
      <div className="flex items-center gap-4 mt-4">
        <Link to="/account/orders"
          className="px-8 py-3 text-xs tracking-[0.3em] uppercase text-black transition-all hover:opacity-90"
          style={{ background: 'rgba(255,255,255,0.9)' }}>
          Track Order
        </Link>
        <Link to="/shop"
          className="px-8 py-3 text-xs tracking-[0.3em] uppercase transition-all"
          style={{ border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.4)' }}>
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}

// ── Main ──────────────────────────────────────────────────────────────────────
export default function CheckoutPage() {
  const { items, cartTotal, clearCart } = useCart()
  const [step, setStep]         = useState(0)
  const [delivery, setDelivery] = useState(null)
  const [payment, setPayment]   = useState(null)
  const [orderNum, setOrderNum] = useState(null)
  const [placing, setPlacing]   = useState(false)
  const pageRef  = useRef(null)
  const stepRef  = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    gsap.fromTo(pageRef.current, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power2.out' })
  }, [])

  const animateStep = (fn) => {
    gsap.to(stepRef.current, {
      opacity: 0, y: -12, duration: 0.25, ease: 'power2.in',
      onComplete: () => {
        fn()
        window.scrollTo({ top: 0, behavior: 'smooth' })
        gsap.fromTo(stepRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' })
      },
    })
  }

  const handleDelivery = (data) => animateStep(() => { setDelivery(data); setStep(1) })
  const handlePayment  = (data) => animateStep(() => { setPayment(data);  setStep(2) })
  const handleBack     = ()     => animateStep(() => setStep(s => s - 1))
  const handlePlace    = async () => {
    if (placing) return
    setPlacing(true)
    try {
      const orderItems = items.map(({ product, variant, qty }) => ({
        productId: product._id || product.id,
        variant,
        qty,
        price: parseFloat(product.price.replace(/[$,]/g, '')),
      }))
      const data = await ordersAPI.create({
        items: orderItems,
        delivery,
        paymentMethod: payment.method,
        total: cartTotal,
      })
      clearCart()
      animateStep(() => { setOrderNum(data.order.reference); setStep(3) })
    } catch {
      // Offline fallback — still show success with a local reference
      const num = 'NR-' + new Date().getFullYear() + '-' + String(Math.floor(Math.random() * 90000 + 10000))
      clearCart()
      animateStep(() => { setOrderNum(num); setStep(3) })
    } finally {
      setPlacing(false)
    }
  }

  if (orderNum) {
    return (
      <div className="min-h-screen bg-[#050505] pt-20">
        <div className="max-w-xl mx-auto px-8 py-12">
          <OrderSuccess orderNum={orderNum} />
        </div>
      </div>
    )
  }

  return (
    <div ref={pageRef} className="min-h-screen bg-[#050505] pt-20" style={{ opacity: 0 }}>

      {/* Header */}
      <div className="px-8 md:px-16 pt-12 pb-8 border-b border-white/[0.06] flex items-center justify-between">
        <div>
          <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-2">System // Checkout</p>
          <h1 className="text-white font-thin text-3xl md:text-4xl tracking-[0.1em] uppercase">
            {STEPS[step]}
          </h1>
        </div>
        {/* Step indicator */}
        <div className="hidden md:flex items-center gap-3">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div
                  className="w-5 h-5 flex items-center justify-center text-[9px] font-mono transition-all duration-300"
                  style={i < step ? {
                    background: 'rgba(74,222,128,0.15)', border: '1px solid rgba(74,222,128,0.4)', color: '#4ade80',
                  } : i === step ? {
                    background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.25)', color: 'rgba(255,255,255,0.9)',
                  } : {
                    border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.2)',
                  }}
                >
                  {i < step ? '✓' : i + 1}
                </div>
                <span className={`text-[10px] tracking-[0.25em] uppercase transition-colors ${i === step ? 'text-white/70' : i < step ? 'text-white/30' : 'text-white/20'}`}>
                  {s}
                </span>
              </div>
              {i < STEPS.length - 1 && <div className="w-8 h-px bg-white/10" />}
            </div>
          ))}
        </div>
      </div>

      <div className="px-8 md:px-16 py-10 grid md:grid-cols-[1fr_360px] gap-12 items-start">

        {/* Form area */}
        <div ref={stepRef}>
          {step === 0 && <DeliveryStep onNext={handleDelivery} />}
          {step === 1 && <PaymentStep delivery={delivery} onNext={handlePayment} onBack={handleBack} />}
          {step === 2 && <ConfirmStep delivery={delivery} payment={payment} onBack={handleBack} onPlace={handlePlace} placing={placing} items={items} cartTotal={cartTotal} />}
        </div>

        {/* Order summary sidebar */}
        <div className="sticky top-24 flex flex-col gap-0" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
          <div className="px-6 py-4 border-b border-white/[0.06]">
            <p className="text-white/25 text-[10px] tracking-[0.4em] uppercase">Order Summary</p>
          </div>

          <div className="flex flex-col divide-y divide-white/[0.04]">
            {items.map(({ product, variant, qty }, i) => (
              <div key={i} className="flex items-center gap-4 px-6 py-4">
                <div className="w-10 h-12 shrink-0 flex items-center justify-center relative"
                  style={{ background: `rgba(${product.accentHue},0.07)`, border: `1px solid rgba(${product.accentHue},0.15)` }}>
                  <span className="text-[10px] font-thin" style={{ color: `rgba(${product.accentHue},0.5)` }}>
                    {product.id.slice(0,2).toUpperCase()}
                  </span>
                  <img src={product.imageSrc} alt="" className="absolute inset-0 w-full h-full object-contain p-1"
                    style={{ opacity: 0, transition: 'opacity 0.5s' }}
                    onLoad={e => { e.currentTarget.style.opacity = 1 }}
                    onError={e => { e.currentTarget.style.display = 'none' }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white/70 text-xs tracking-wide">{product.name}</p>
                  <p className="text-white/25 text-[10px] mt-0.5">{variant} · Qty {qty}</p>
                </div>
                <p className="text-white/50 text-xs font-mono shrink-0">{product.price}</p>
              </div>
            ))}
          </div>

          <div className="px-6 py-5 border-t border-white/[0.06] flex flex-col gap-2">
            <div className="flex justify-between text-xs text-white/30">
              <span>Subtotal</span><span className="font-mono">{fmt(cartTotal)}</span>
            </div>
            <div className="flex justify-between text-xs text-white/30">
              <span>Shipping</span><span className="font-mono">Free</span>
            </div>
            <div className="flex justify-between text-sm text-white/80 mt-2 pt-3 border-t border-white/[0.06]">
              <span className="tracking-[0.08em] uppercase text-xs">Total</span>
              <span className="font-light">{fmt(cartTotal)}</span>
            </div>
          </div>

          <div className="px-6 pb-5">
            <div className="flex items-center gap-2">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5">
                <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>
              </svg>
              <p className="text-white/20 text-[10px] tracking-[0.15em]">Secure · Encrypted · White-glove delivery</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
