import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useCart } from '../context/CartContext'

gsap.registerPlugin(ScrollTrigger)

const NAV_LINKS = [
  { label: 'Home',       to: '/' },
  { label: 'Collection', to: '/shop' },
  { label: 'World',      to: '/world' },
  { label: 'Atelier',   to: '/atelier' },
  { label: 'Contact',   to: '/contact' },
]

export default function Layout({ children }) {
  const wrapperRef  = useRef(null)
  const mobileMenuRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()
  const { cartCount } = useCart()

  useEffect(() => {
    ScrollTrigger.refresh()
    return () => ScrollTrigger.getAll().forEach((t) => t.kill())
  }, [])

  // Animate mobile menu open/close
  useEffect(() => {
    const el = mobileMenuRef.current
    if (!el) return
    if (menuOpen) {
      gsap.fromTo(el,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }
      )
    } else {
      gsap.to(el, { opacity: 0, y: -10, duration: 0.2, ease: 'power2.in' })
    }
  }, [menuOpen])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
      setMenuOpen(false)
    }
  }

  return (
    <div ref={wrapperRef} id="smooth-wrapper" className="relative bg-[#050505]">

      {/* ── Persistent top nav ─────────────────────────────────────── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-8 py-5"
        style={{ background: 'rgba(5,5,5,0.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}
      >
        {/* Logo */}
        <Link
          to="/"
          className="text-white text-sm font-light tracking-[0.35em] uppercase select-none hover:text-white/70 transition-colors"
        >
          NOIR
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map(({ label, to }) => (
            <li key={label}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `text-xs tracking-[0.2em] uppercase transition-colors duration-300 ${isActive ? 'text-white' : 'text-white/40 hover:text-white'}`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right icons */}
        <div className="flex items-center gap-5">

          {/* Search — desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center gap-2">
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="bg-transparent border-b border-white/15 text-white text-xs tracking-wider placeholder:text-white/25 outline-none w-28 focus:w-40 transition-all duration-300 pb-1"
            />
          </form>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="text-white/40 hover:text-white transition-colors duration-300"
            aria-label="Wishlist"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
            </svg>
          </Link>

          {/* Account */}
          <Link
            to="/account"
            className="text-white/40 hover:text-white transition-colors duration-300"
            aria-label="Account"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative flex items-center gap-1.5 text-white/40 hover:text-white transition-colors duration-300"
            aria-label="Cart"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {cartCount > 0 && (
              <span
                className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-mono text-black"
                style={{ background: 'rgba(255,255,255,0.9)' }}
              >
                {cartCount}
              </span>
            )}
          </Link>

          {/* Hamburger — mobile only */}
          <button
            className="md:hidden flex flex-col gap-1.5 text-white/60 hover:text-white transition-colors"
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Menu"
          >
            <span
              className="block h-px w-5 bg-current transition-all duration-300"
              style={{ transform: menuOpen ? 'rotate(45deg) translate(3px, 3px)' : 'none' }}
            />
            <span
              className="block h-px w-5 bg-current transition-all duration-300"
              style={{ opacity: menuOpen ? 0 : 1 }}
            />
            <span
              className="block h-px w-5 bg-current transition-all duration-300"
              style={{ transform: menuOpen ? 'rotate(-45deg) translate(3px, -3px)' : 'none' }}
            />
          </button>
        </div>
      </nav>

      {/* ── Mobile menu ────────────────────────────────────────────── */}
      {menuOpen && (
        <div
          ref={mobileMenuRef}
          className="fixed top-[61px] left-0 right-0 z-40 md:hidden flex flex-col"
          style={{ background: 'rgba(5,5,5,0.97)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
        >
          {/* Search */}
          <form onSubmit={handleSearch} className="px-6 pt-5 pb-4 border-b border-white/[0.06]">
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-transparent border-b border-white/20 text-white text-sm tracking-wider placeholder:text-white/25 outline-none pb-2"
            />
          </form>

          {/* Nav links */}
          <ul className="flex flex-col py-4">
            {NAV_LINKS.map(({ label, to }) => (
              <li key={label}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `block px-6 py-3.5 text-xs tracking-[0.3em] uppercase transition-colors ${isActive ? 'text-white' : 'text-white/40'}`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
            <li>
              <Link to="/wishlist" onClick={() => setMenuOpen(false)} className="block px-6 py-3.5 text-xs tracking-[0.3em] uppercase text-white/40">
                Wishlist
              </Link>
            </li>
            <li>
              <Link to="/account" onClick={() => setMenuOpen(false)} className="block px-6 py-3.5 text-xs tracking-[0.3em] uppercase text-white/40">
                Account
              </Link>
            </li>
          </ul>
        </div>
      )}

      {/* ── Page content ───────────────────────────────────────────── */}
      <div id="smooth-content">{children}</div>

      {/* ── Footer ─────────────────────────────────────────────────── */}
      <footer className="relative bg-[#050505] border-t border-white/[0.06] pb-16 overflow-hidden">

        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 100%, rgba(255,255,255,0.03) 0%, transparent 70%)' }}
        />

        {/* ── Big wordmark strip ───────────────────────────────────── */}
        <div className="border-b border-white/[0.06] px-8 md:px-16 py-16 flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
          <div>
            <p className="text-white font-thin text-[clamp(3.5rem,10vw,9rem)] leading-none tracking-[0.05em] uppercase select-none">
              NOIR
            </p>
            <p className="mt-3 text-white/25 text-xs tracking-[0.4em] uppercase">
              The Art of Minimalism — Est. 2025
            </p>
          </div>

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
            <p className="mt-2 text-white/15 text-[10px] tracking-[0.2em]">No noise. Unsubscribe anytime.</p>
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
              <p className="text-white/30 text-[10px] tracking-[0.4em] uppercase mb-5">{col.heading}</p>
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
          <p className="text-white/15 text-[10px] tracking-[0.3em] uppercase">
            © {new Date().getFullYear()} NOIR. All rights reserved.
          </p>
          <div className="flex items-center gap-6 flex-wrap justify-center">
            {[
              { label: 'Privacy Policy', to: '/privacy' },
              { label: 'Terms of Use',   to: '/terms' },
              { label: 'Cookies',        to: '/cookies' },
              { label: 'Shipping Policy',to: '/shipping' },
            ].map(({ label, to }) => (
              <Link key={label} to={to} className="text-white/15 hover:text-white/50 text-[10px] tracking-[0.2em] uppercase transition-colors duration-300">
                {label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-4">
            {[
              { label: 'Instagram', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' },
              { label: 'X', path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
              { label: 'Pinterest', path: 'M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z' },
            ].map((s) => (
              <a key={s.label} href="#" className="text-white/20 hover:text-white/70 transition-colors duration-300" aria-label={s.label}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d={s.path} /></svg>
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
