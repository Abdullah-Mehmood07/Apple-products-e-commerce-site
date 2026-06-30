import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function CookiesPage() {
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true)
  const [marketingEnabled, setMarketingEnabled] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const cookies = [
    { name: '_noir_session', purpose: 'Maintains your login session', duration: 'Session', type: 'Essential' },
    { name: '_noir_cart', purpose: 'Persists cart contents across pages', duration: '7 days', type: 'Essential' },
    { name: '_noir_csrf', purpose: 'CSRF attack prevention token', duration: 'Session', type: 'Essential' },
    { name: '_ga', purpose: 'Google Analytics visitor identification', duration: '2 years', type: 'Analytics' },
    { name: '_ga_XXXXX', purpose: 'Google Analytics session tracking', duration: '2 years', type: 'Analytics' },
    { name: '_fbp', purpose: 'Facebook Pixel conversion tracking', duration: '3 months', type: 'Marketing' },
    { name: 'noir_prefs', purpose: 'Stores your cookie preferences', duration: '1 year', type: 'Preference' },
    { name: 'noir_currency', purpose: 'Remembers selected currency', duration: '30 days', type: 'Preference' },
  ]

  const getTypeChip = (type) => {
    if (type === 'Essential') {
      return (
        <span className="text-white/40 border border-white/20 px-2 py-0.5 text-[9px] tracking-[0.2em] uppercase inline-block">
          {type}
        </span>
      )
    }
    if (type === 'Analytics') {
      return (
        <span className="text-[#C9A84C]/70 border border-[#C9A84C]/20 px-2 py-0.5 text-[9px] tracking-[0.2em] uppercase inline-block">
          {type}
        </span>
      )
    }
    return (
      <span className="text-white/30 border border-white/10 px-2 py-0.5 text-[9px] tracking-[0.2em] uppercase inline-block">
        {type}
      </span>
    )
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {/* Page Header */}
      <div className="px-8 md:px-16 pt-16 pb-12 border-b border-white/[0.06]">
        <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-3">System // Tracking</p>
        <h1 className="text-white font-thin text-[clamp(2.5rem,6vw,5rem)] leading-none tracking-[0.1em] uppercase">Cookie Policy</h1>
      </div>

      {/* Content */}
      <div className="px-8 md:px-16 py-16">

        {/* Section 1: What Are Cookies */}
        <div className="mb-16">
          <p className="text-white/20 text-[9px] tracking-[0.5em] uppercase mb-8">01 / What Are Cookies</p>
          <p className="text-white/40 text-sm font-light leading-relaxed mb-4 max-w-3xl">
            Cookies are small text files placed on your device when you visit a website. They allow the site to remember your preferences and understand how you interact with pages.
          </p>
          <p className="text-white/40 text-sm font-light leading-relaxed max-w-3xl">
            We use cookies to ensure the site operates correctly, to analyse usage patterns, and — where you have consented — to personalise content and measure the effectiveness of our communications.
          </p>
        </div>

        {/* Section 2: Cookies We Use */}
        <div className="mb-16">
          <p className="text-white/20 text-[9px] tracking-[0.5em] uppercase mb-8">02 / Cookies We Use</p>
          <div className="overflow-x-auto">
            <div className="min-w-[640px]">
              {/* Table Header */}
              <div className="grid grid-cols-4 gap-6 pb-3 border-b border-white/[0.06] text-white/20 text-[9px] tracking-[0.4em] uppercase">
                <span>Name</span>
                <span>Purpose</span>
                <span>Duration</span>
                <span>Type</span>
              </div>
              {/* Table Rows */}
              {cookies.map((cookie) => (
                <div key={cookie.name} className="grid grid-cols-4 gap-6 py-4 border-b border-white/[0.04] text-sm">
                  <span className="font-mono text-white/50 text-xs">{cookie.name}</span>
                  <span className="text-white/40 text-xs">{cookie.purpose}</span>
                  <span className="text-white/30 text-xs">{cookie.duration}</span>
                  <span>{getTypeChip(cookie.type)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 3: Manage Preferences */}
        <div className="mb-16 border-t border-white/[0.06] pt-16">
          <p className="text-white/20 text-[9px] tracking-[0.5em] uppercase mb-8">03 / Manage Preferences</p>
          <p className="text-white/40 text-sm font-light leading-relaxed max-w-3xl mb-10">
            You may adjust your cookie preferences at any time. Changes will take effect upon saving. Essential cookies cannot be disabled as they are required for the site to function correctly.
          </p>

          {/* Toggle Rows */}
          <div>
            {/* Essential */}
            <div className="flex justify-between items-center py-6 border-b border-white/[0.06]">
              <div>
                <p className="text-white/60 text-sm tracking-[0.15em] uppercase">Essential Cookies</p>
                <p className="text-white/30 text-xs font-light mt-1">Required for basic site functionality. Cannot be disabled.</p>
              </div>
              <span className="text-white/20 text-[9px] tracking-[0.3em] uppercase">Required</span>
            </div>

            {/* Analytics */}
            <div className="flex justify-between items-center py-6 border-b border-white/[0.06]">
              <div>
                <p className="text-white/60 text-sm tracking-[0.15em] uppercase">Analytics Cookies</p>
                <p className="text-white/30 text-xs font-light mt-1">Help us understand how visitors interact with our site. No personal data is shared.</p>
              </div>
              <button
                onClick={() => setAnalyticsEnabled(!analyticsEnabled)}
                className={`relative w-10 h-5 border transition-colors ${analyticsEnabled ? 'border-white/60 bg-white/10' : 'border-white/20 bg-transparent'}`}
                aria-label="Toggle analytics"
              >
                <span className={`absolute top-0.5 w-4 h-4 bg-white transition-transform ${analyticsEnabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
              </button>
            </div>

            {/* Marketing */}
            <div className="flex justify-between items-center py-6 border-b border-white/[0.06]">
              <div>
                <p className="text-white/60 text-sm tracking-[0.15em] uppercase">Marketing Cookies</p>
                <p className="text-white/30 text-xs font-light mt-1">Used to deliver relevant advertising and measure campaign performance.</p>
              </div>
              <button
                onClick={() => setMarketingEnabled(!marketingEnabled)}
                className={`relative w-10 h-5 border transition-colors ${marketingEnabled ? 'border-white/60 bg-white/10' : 'border-white/20 bg-transparent'}`}
                aria-label="Toggle marketing"
              >
                <span className={`absolute top-0.5 w-4 h-4 bg-white transition-transform ${marketingEnabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
              </button>
            </div>
          </div>

          {/* Save Button */}
          <div className="mt-8 flex justify-end">
            <button
              onClick={handleSave}
              className="border border-white/20 px-8 py-3 text-white/50 text-[10px] tracking-[0.4em] uppercase hover:border-white/60 hover:text-white transition"
            >
              {saved ? 'Saved' : 'Save Preferences'}
            </button>
          </div>
        </div>

        {/* Section 4: How to Manage in Browser */}
        <div className="pt-16 border-t border-white/[0.06]">
          <p className="text-white/20 text-[9px] tracking-[0.5em] uppercase mb-8">04 / How to Manage in Browser</p>
          <p className="text-white/40 text-sm font-light leading-relaxed max-w-3xl">
            Most browsers allow you to control cookies through their settings. You can block all cookies, clear existing cookies, or configure exceptions for specific sites. Note that disabling essential cookies will affect site functionality. Guidance for major browsers is available on their respective support pages.
          </p>
        </div>

        {/* Bottom Link Row */}
        <div className="mt-16 pt-8 border-t border-white/[0.06] flex justify-between">
          <Link
            to="/privacy"
            className="text-white/20 text-xs tracking-[0.3em] uppercase hover:text-white/50 transition"
          >
            Privacy Policy →
          </Link>
          <Link
            to="/terms"
            className="text-white/20 text-xs tracking-[0.3em] uppercase hover:text-white/50 transition"
          >
            Terms of Use →
          </Link>
        </div>

      </div>
    </div>
  )
}
