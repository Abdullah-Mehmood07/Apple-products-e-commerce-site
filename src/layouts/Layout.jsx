import { useEffect, useRef } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const NAV_LINKS = [
  { label: 'Home',       to: '/' },
  { label: 'Collection', to: '/shop' },
  { label: 'World',      to: '/world' },
  { label: 'Atelier',   to: '/atelier' },
  { label: 'Contact',   to: '/contact' },
]



export default function Layout({ children }) {
  const wrapperRef = useRef(null)

  useEffect(() => {
    // Refresh ScrollTrigger after mount so all child pinned sections
    // calculate their positions correctly.
    ScrollTrigger.refresh()

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <div ref={wrapperRef} id="smooth-wrapper" className="relative bg-[#050505]">
      {/* ── Persistent top nav ─────────────────────────────────────── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5"
        style={{ background: 'rgba(5,5,5,0.7)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}
      >
        {/* Logo */}
        <Link
          to="/"
          className="text-white text-sm font-light tracking-[0.35em] uppercase select-none hover:text-white/70 transition-colors"
        >
          NOIR
        </Link>

        {/* Nav links */}
        <ul className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map(({ label, to }) => (
            <li key={label}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `text-xs tracking-[0.2em] uppercase transition-colors duration-300 ${isActive ? 'text-white' : 'text-white/40 hover:text-white'}`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Cart icon */}
        <Link
          to="/cart"
          className="relative flex items-center gap-2 text-white/40 hover:text-white transition-colors duration-300"
          aria-label="Cart"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 01-8 0" />
          </svg>
          <span className="text-xs tracking-widest">0</span>
        </Link>
      </nav>

      {/* ── Page content ───────────────────────────────────────────── */}
      <div id="smooth-content">{children}</div>

      {/* ── Footer ─────────────────────────────────────────────────── */}
      <footer className="relative bg-[#050505] border-t border-white/[0.06] pb-16 overflow-hidden">

        {/* Background radial bloom */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 60% 40% at 50% 100%, rgba(255,255,255,0.03) 0%, transparent 70%)',
          }}
        />

        {/* ── Big wordmark strip ───────────────────────────────────── */}
        <div className="border-b border-white/[0.06] px-8 md:px-16 py-16 flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
          {/* Brand + tagline */}
          <div>
            <p className="text-white font-thin text-[clamp(3.5rem,10vw,9rem)] leading-none tracking-[0.05em] uppercase select-none">
              NOIR
            </p>
            <p className="mt-3 text-white/25 text-xs tracking-[0.4em] uppercase">
              The Art of Minimalism — Est. 2025
            </p>
          </div>

          {/* Newsletter */}
          <div className="w-full md:w-96 shrink-0">
            <p className="text-white/40 text-xs tracking-[0.3em] uppercase mb-4">Stay in the dark.</p>
            <div className="flex items-stretch border border-white/10 hover:border-white/25 transition-colors duration-300">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-transparent px-4 py-3 text-white text-xs tracking-wider placeholder:text-white/20 outline-none"
              />
              <button className="px-5 border-l border-white/10 text-white/40 hover:text-white hover:bg-white/5 text-[10px] tracking-[0.3em] uppercase transition-all duration-300">
                Join
              </button>
            </div>
            <p className="mt-2 text-white/15 text-[10px] tracking-[0.2em]">
              No noise. Unsubscribe anytime.
            </p>
          </div>
        </div>

        {/* ── Link columns ─────────────────────────────────────────── */}
        <div className="px-8 md:px-16 py-12 grid grid-cols-2 md:grid-cols-4 gap-10">
          {[
            {
              heading: 'Collection',
              links: [
                { label: 'Home',            to: '/' },
                { label: 'New Arrivals',    to: '/shop/new-arrivals' },
                { label: 'Archive',         to: '/shop/archive' },
                { label: 'Limited Edition', to: '/shop/limited-edition' },
                { label: 'Seasonal Drop',   to: '/shop/seasonal' },
              ],
            },
            {
              heading: 'World',
              links: [
                { label: 'Our Story',      to: '/world' },
                { label: 'Atelier',        to: '/atelier' },
                { label: 'Sustainability', to: '/sustainability' },
                { label: 'Press',          to: '/press' },
              ],
            },
            {
              heading: 'Client',
              links: [
                { label: 'My Account',    to: '/account' },
                { label: 'Order History', to: '/account/orders' },
                { label: 'Sizing Guide',  to: '/sizing' },
                { label: 'Gift Cards',    to: '/gift-cards' },
              ],
            },
            {
              heading: 'Support',
              links: [
                { label: 'Shipping & Returns', to: '/shipping' },
                { label: 'Contact',            to: '/contact' },
                { label: 'FAQ',                to: '/faq' },
                { label: 'Authenticity',       to: '/authenticity' },
              ],
            },
          ].map((col) => (
            <div key={col.heading}>
              <p className="text-white/30 text-[10px] tracking-[0.4em] uppercase mb-5">
                {col.heading}
              </p>
              <ul className="space-y-3">
                {col.links.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="text-white/50 hover:text-white text-xs tracking-[0.15em] transition-colors duration-300 group flex items-center gap-2"
                    >
                      <span className="w-0 h-px bg-white/40 group-hover:w-3 transition-all duration-300" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Bottom bar ───────────────────────────────────────────── */}
        <div className="border-t border-white/[0.06] px-8 md:px-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-5">
          {/* Copyright */}
          <p className="text-white/15 text-[10px] tracking-[0.3em] uppercase">
            © {new Date().getFullYear()} NOIR. All rights reserved.
          </p>

          {/* Legal links */}
          <div className="flex items-center gap-6">
            {[
              { label: 'Privacy Policy', to: '/privacy' },
              { label: 'Terms of Use',   to: '/terms' },
              { label: 'Cookies',        to: '/cookies' },
              { label: 'Shipping Policy',to: '/shipping' },
            ].map(({ label, to }) => (
              <Link
                key={label}
                to={to}
                className="text-white/15 hover:text-white/50 text-[10px] tracking-[0.2em] uppercase transition-colors duration-300"
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            {[
              { label: 'Instagram', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' },
              { label: 'X', path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
              { label: 'Pinterest', path: 'M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z' },
            ].map((s) => (
              <a
                key={s.label}
                href="#"
                className="text-white/20 hover:text-white/70 transition-colors duration-300"
                aria-label={s.label}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
