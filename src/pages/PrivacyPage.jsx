import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const sections = [
  { id: 'section-1', label: 'Data We Collect' },
  { id: 'section-2', label: 'How We Use Your Data' },
  { id: 'section-3', label: 'Data Sharing' },
  { id: 'section-4', label: 'Cookies' },
  { id: 'section-5', label: 'Your Rights' },
  { id: 'section-6', label: 'Data Retention' },
  { id: 'section-7', label: 'Contact' },
]

export default function PrivacyPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="bg-[#050505] min-h-screen text-white">
      {/* Page Header */}
      <div className="px-8 md:px-16 pt-16 pb-12 border-b border-white/[0.06]">
        <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-3">System // Legal</p>
        <h1 className="text-white font-thin text-[clamp(2.5rem,6vw,5rem)] leading-none tracking-[0.1em] uppercase">Privacy Policy</h1>
      </div>

      {/* Main Layout */}
      <div className="px-8 md:px-16 py-16 flex gap-16">
        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Last Updated */}
          <p className="text-white/20 text-[10px] tracking-[0.3em] uppercase mb-12">Last updated: January 2025</p>

          {/* Section 1 */}
          <div id="section-1">
            <p className="text-white/60 text-xs tracking-[0.4em] uppercase mb-4">Data We Collect</p>
            <p className="text-white/[0.35] text-sm font-light leading-[1.9] mb-4">
              We collect information you provide directly: your name, email address, postal address, and payment details when you create an account or place an order. We also collect device and usage data automatically when you visit our site, including IP address, browser type, pages visited, and referring URLs. This data is collected through cookies and similar technologies as described in our Cookie Policy.
            </p>
          </div>

          {/* Section 2 */}
          <div id="section-2">
            <p className="text-white/60 text-xs tracking-[0.4em] uppercase mb-4 mt-12">How We Use Your Data</p>
            <p className="text-white/[0.35] text-sm font-light leading-[1.9] mb-4">
              Your data is used to process and fulfil orders, manage your account, communicate about your purchases, and improve our site and services. We may use your contact details to send transactional emails related to your orders. We will only send marketing communications where you have given explicit consent, and you may withdraw that consent at any time.
            </p>
          </div>

          {/* Section 3 */}
          <div id="section-3">
            <p className="text-white/60 text-xs tracking-[0.4em] uppercase mb-4 mt-12">Data Sharing</p>
            <p className="text-white/[0.35] text-sm font-light leading-[1.9] mb-4">
              We do not sell your personal data. We share information only with service providers who assist in operating our business — including payment processors, shipping partners, and analytics services — under strict confidentiality agreements. We may disclose data where required by law or to protect the rights and safety of NOIR and its clients.
            </p>
          </div>

          {/* Section 4 */}
          <div id="section-4">
            <p className="text-white/60 text-xs tracking-[0.4em] uppercase mb-4 mt-12">Cookies</p>
            <p className="text-white/[0.35] text-sm font-light leading-[1.9] mb-4">
              Our site uses essential cookies to function correctly and optional analytics cookies to help us understand how visitors use our site. Essential cookies cannot be disabled. You can manage analytics and marketing cookie preferences through our Cookie Policy page at any time.
            </p>
          </div>

          {/* Section 5 */}
          <div id="section-5">
            <p className="text-white/60 text-xs tracking-[0.4em] uppercase mb-4 mt-12">Your Rights</p>
            <p className="text-white/[0.35] text-sm font-light leading-[1.9] mb-4">
              Under applicable data protection law, you have the right to access, correct, or delete your personal data; to restrict or object to certain processing; to data portability; and to withdraw consent where processing is based on consent. To exercise any of these rights, please contact privacy@noir.studio. We will respond within 30 days.
            </p>
          </div>

          {/* Section 6 */}
          <div id="section-6">
            <p className="text-white/60 text-xs tracking-[0.4em] uppercase mb-4 mt-12">Data Retention</p>
            <p className="text-white/[0.35] text-sm font-light leading-[1.9] mb-4">
              We retain personal data for as long as necessary to fulfil the purposes described in this policy, including our legal and regulatory obligations. Order records are retained for seven years for accounting purposes. Account data is deleted within 90 days of a deletion request, subject to legal retention requirements.
            </p>
          </div>

          {/* Section 7 */}
          <div id="section-7">
            <p className="text-white/60 text-xs tracking-[0.4em] uppercase mb-4 mt-12">Contact</p>
            <p className="text-white/[0.35] text-sm font-light leading-[1.9] mb-4">
              For all privacy-related enquiries, contact our Data Protection Officer at privacy@noir.studio. Our registered address is NOIR Studio Ltd, 14 Belgrave Square, London SW1X 8PS, United Kingdom. If you are unsatisfied with our response, you have the right to lodge a complaint with your local supervisory authority.
            </p>
          </div>

          {/* Bottom Navigation */}
          <div className="border-t border-white/[0.06] mt-16 pt-8 flex justify-between items-center">
            <Link
              to="/terms"
              className="text-white/20 text-xs tracking-[0.3em] uppercase hover:text-white/50 transition"
            >
              Terms of Use →
            </Link>
            <Link
              to="/cookies"
              className="text-white/20 text-xs tracking-[0.3em] uppercase hover:text-white/50 transition"
            >
              Cookie Policy →
            </Link>
          </div>
        </div>

        {/* Sticky Table of Contents */}
        <div className="hidden lg:block w-56 flex-shrink-0">
          <div className="sticky top-32">
            <p className="text-white/20 text-[9px] tracking-[0.4em] uppercase mb-4">Contents</p>
            <ul>
              {sections.map((section) => (
                <li key={section.id} className="text-white/20 text-[11px] tracking-[0.15em] mb-2 font-light">
                  {section.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
