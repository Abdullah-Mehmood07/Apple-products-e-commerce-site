import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function TermsPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const sections = [
    { id: 'section-1', title: 'Acceptance of Terms' },
    { id: 'section-2', title: 'Products & Pricing' },
    { id: 'section-3', title: 'Orders & Payment' },
    { id: 'section-4', title: 'Intellectual Property' },
    { id: 'section-5', title: 'Limitation of Liability' },
    { id: 'section-6', title: 'Governing Law' },
    { id: 'section-7', title: 'Changes to Terms' },
  ]

  return (
    <div className="min-h-screen bg-[#050505] text-white">

      {/* Page Header */}
      <div className="px-8 md:px-16 pt-16 pb-12 border-b border-white/[0.06]">
        <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-3">System // Legal</p>
        <h1 className="text-white font-thin text-[clamp(2.5rem,6vw,5rem)] leading-none tracking-[0.1em] uppercase">Terms of Use</h1>
      </div>

      {/* Two-column layout */}
      <div className="px-8 md:px-16 py-16 flex gap-16 lg:gap-24">

        {/* Main Content */}
        <main className="flex-1 min-w-0">

          <p className="text-white/20 text-[10px] tracking-[0.4em] uppercase mb-12">Last Updated — January 2025</p>

          {/* Section 1 */}
          <section id="section-1">
            <h2 className="text-white/60 text-xs tracking-[0.4em] uppercase mb-4 mt-12 first:mt-0">
              01 — Acceptance of Terms
            </h2>
            <p className="text-white/35 text-sm font-light leading-[1.9] mb-4">
              By accessing or using noir.studio, you agree to be bound by these Terms of Use and all applicable laws. If you do not agree, you must not use this site. These terms apply to all visitors, registered users, and purchasers. We reserve the right to update these terms at any time; continued use of the site following any change constitutes acceptance.
            </p>
          </section>

          {/* Section 2 */}
          <section id="section-2">
            <h2 className="text-white/60 text-xs tracking-[0.4em] uppercase mb-4 mt-12">
              02 — Products & Pricing
            </h2>
            <p className="text-white/35 text-sm font-light leading-[1.9] mb-4">
              All product descriptions and prices are provided in good faith and are subject to change without notice. We endeavour to ensure that all information is accurate, but errors may occur. In the event of a pricing error, we will notify you before processing your order and give you the option to proceed at the correct price or cancel. Product images are representative; minor variations in colour and finish may occur due to manufacturing tolerances and screen calibration.
            </p>
          </section>

          {/* Section 3 */}
          <section id="section-3">
            <h2 className="text-white/60 text-xs tracking-[0.4em] uppercase mb-4 mt-12">
              03 — Orders & Payment
            </h2>
            <p className="text-white/35 text-sm font-light leading-[1.9] mb-4">
              Placing an order constitutes an offer to purchase. A contract is formed when we issue an order confirmation email. We reserve the right to decline any order at our discretion, including where stock is unavailable or where we suspect fraudulent activity. Payment is taken at the time of order. All prices are inclusive of applicable taxes unless otherwise stated at checkout.
            </p>
          </section>

          {/* Section 4 */}
          <section id="section-4">
            <h2 className="text-white/60 text-xs tracking-[0.4em] uppercase mb-4 mt-12">
              04 — Intellectual Property
            </h2>
            <p className="text-white/35 text-sm font-light leading-[1.9] mb-4">
              All content on this site — including text, photography, design, trademarks, and product designs — is the intellectual property of NOIR Studio Ltd or its licensors. No content may be reproduced, distributed, or used commercially without prior written consent. The NOIR name and wordmark are registered trademarks. Unauthorised use constitutes infringement and will be pursued accordingly.
            </p>
          </section>

          {/* Section 5 */}
          <section id="section-5">
            <h2 className="text-white/60 text-xs tracking-[0.4em] uppercase mb-4 mt-12">
              05 — Limitation of Liability
            </h2>
            <p className="text-white/35 text-sm font-light leading-[1.9] mb-4">
              To the fullest extent permitted by law, NOIR Studio Ltd shall not be liable for any indirect, incidental, special, or consequential damages arising from use of the site or purchase of our products. Our total liability in connection with any claim shall not exceed the value of the order giving rise to the claim. Nothing in these terms limits our liability for death or personal injury caused by negligence, fraud, or any other matter that cannot be excluded by law.
            </p>
          </section>

          {/* Section 6 */}
          <section id="section-6">
            <h2 className="text-white/60 text-xs tracking-[0.4em] uppercase mb-4 mt-12">
              06 — Governing Law
            </h2>
            <p className="text-white/35 text-sm font-light leading-[1.9] mb-4">
              These terms are governed by and construed in accordance with the laws of England and Wales. Any disputes arising from these terms or your use of the site shall be subject to the exclusive jurisdiction of the courts of England and Wales. If you are a consumer in the EU, you may also have rights under the laws of your country of residence.
            </p>
          </section>

          {/* Section 7 */}
          <section id="section-7">
            <h2 className="text-white/60 text-xs tracking-[0.4em] uppercase mb-4 mt-12">
              07 — Changes to Terms
            </h2>
            <p className="text-white/35 text-sm font-light leading-[1.9] mb-4">
              We may update these Terms of Use periodically to reflect changes in our practices or applicable law. We will notify registered users of material changes via email. The date of the most recent revision is shown at the top of this page. Your continued use of the site after any revision constitutes your acceptance of the updated terms.
            </p>
          </section>

          {/* Bottom Navigation */}
          <div className="border-t border-white/[0.06] mt-16 pt-8 flex justify-between items-center">
            <Link
              to="/privacy"
              className="text-white/20 text-xs tracking-[0.3em] uppercase hover:text-white/50 transition"
            >
              Privacy Policy →
            </Link>
            <Link
              to="/cookies"
              className="text-white/20 text-xs tracking-[0.3em] uppercase hover:text-white/50 transition"
            >
              Cookie Policy →
            </Link>
          </div>

        </main>

        {/* Sticky Table of Contents — hidden on mobile */}
        <aside className="hidden lg:block w-56 shrink-0">
          <div className="sticky top-24">
            <p className="text-white/20 text-[10px] tracking-[0.5em] uppercase mb-6">Contents</p>
            <nav className="flex flex-col gap-3">
              {sections.map((section, index) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="group flex items-start gap-3 text-white/25 text-[11px] tracking-[0.25em] uppercase hover:text-white/60 transition leading-snug"
                >
                  <span className="text-white/15 group-hover:text-white/40 transition shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>{section.title}</span>
                </a>
              ))}
            </nav>
          </div>
        </aside>

      </div>
    </div>
  )
}
