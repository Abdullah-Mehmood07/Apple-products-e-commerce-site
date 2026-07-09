import { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { useAuth } from '../context/AuthContext'
import { useWishlist } from '../context/WishlistContext'

export default function AccountPage() {
  const { user, logout } = useAuth()
  const { items: wishlistItems } = useWishlist()
  const navigate = useNavigate()
  const containerRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)

    if (!containerRef.current) return

    const animTargets = containerRef.current.querySelectorAll(
      '[data-anim]'
    )

    gsap.fromTo(
      animTargets,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out',
        stagger: 0.08,
      }
    )
  }, [])

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#050505] text-white"
    >
      {/* ── Page Header ── */}
      <div
        data-anim
        className="px-8 md:px-16 pt-16 pb-12 border-b border-white/[0.06]"
      >
        <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-3">
          System // Profile
        </p>
        <h1 className="text-white font-thin text-[clamp(2.5rem,6vw,5rem)] leading-none tracking-[0.1em] uppercase">
          Account
        </h1>
      </div>

      {/* ── User Greeting Row ── */}
      <div
        data-anim
        className="px-8 md:px-16 py-10 border-b border-white/[0.06] flex justify-between items-center"
      >
        <div>
          <p className="text-white/20 text-[10px] tracking-[0.4em] uppercase">
            Welcome back
          </p>
          <p className="text-white font-thin text-2xl tracking-[0.15em] mt-1">
            {user?.name || 'Guest'}
          </p>
        </div>
        <p className="text-white/20 text-[10px] tracking-[0.3em] uppercase">
          Member since 2024
        </p>
      </div>

      {/* ── Dashboard Tiles 2×2 Grid ── */}
      <div className="px-8 md:px-16 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/[0.06]">

          {/* Tile: Orders */}
          <Link
            to="/account/orders"
            data-anim
            className="bg-[#050505] p-8 group block min-h-[160px] flex flex-col justify-between"
          >
            <div>
              <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase">
                Orders
              </p>
              <p className="text-white font-thin text-xl tracking-[0.1em] mt-2">
                03
              </p>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-white/30 text-xs tracking-[0.2em]">
                Active Shipments
              </p>
              <span className="text-white/30 group-hover:text-white/70 transition-all duration-300 group-hover:translate-x-1 inline-block">
                →
              </span>
            </div>
          </Link>

          {/* Tile: Wishlist */}
          <Link
            to="/wishlist"
            data-anim
            className="bg-[#050505] p-8 group block min-h-[160px] flex flex-col justify-between"
          >
            <div>
              <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase">
                Wishlist
              </p>
              <p className="text-white font-thin text-xl tracking-[0.1em] mt-2">
                {String(wishlistItems.length).padStart(2, '0')}
              </p>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-white/30 text-xs tracking-[0.2em]">
                Saved Objects
              </p>
              <span className="text-white/30 group-hover:text-white/70 transition-all duration-300 group-hover:translate-x-1 inline-block">
                →
              </span>
            </div>
          </Link>

          {/* Tile: Addresses */}
          <Link
            to="/account/addresses"
            data-anim
            className="bg-[#050505] p-8 group block min-h-[160px] flex flex-col justify-between"
          >
            <div>
              <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase">
                Addresses
              </p>
              <p className="text-white font-thin text-xl tracking-[0.1em] mt-2">
                02
              </p>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-white/30 text-xs tracking-[0.2em]">
                Saved Locations
              </p>
              <span className="text-white/30 group-hover:text-white/70 transition-all duration-300 group-hover:translate-x-1 inline-block">
                →
              </span>
            </div>
          </Link>

          {/* Tile: Settings */}
          <Link
            to="/account/settings"
            data-anim
            className="bg-[#050505] p-8 group block min-h-[160px] flex flex-col justify-between"
          >
            <div>
              <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase">
                Settings
              </p>
              <p className="text-white font-thin text-xl tracking-[0.1em] mt-2">
                —
              </p>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-white/30 text-xs tracking-[0.2em]">
                Preferences &amp; Security
              </p>
              <span className="text-white/30 group-hover:text-white/70 transition-all duration-300 group-hover:translate-x-1 inline-block">
                →
              </span>
            </div>
          </Link>

        </div>
      </div>

      {/* ── Recent Orders Strip ── */}
      <div
        className="px-8 md:px-16 py-12 border-t border-white/[0.06]"
      >
        <p
          data-anim
          className="text-white/20 text-[10px] tracking-[0.5em] uppercase mb-6"
        >
          Recent Orders
        </p>

        {/* Order Row 1 */}
        <div
          data-anim
          className="border-b border-white/[0.06] py-5 flex items-center gap-8"
        >
          <span className="text-white/30 text-xs tracking-[0.2em] w-32 shrink-0 font-variant-numeric tabular-nums">
            NR-2025-0041
          </span>
          <span className="text-white/60 font-light flex-1 text-sm tracking-[0.03em]">
            iPhone 16 Pro Max — Black Titanium 256GB
          </span>
          <span className="text-[#C9A84C] border border-[#C9A84C]/30 px-3 py-0.5 text-[9px] tracking-[0.3em] uppercase shrink-0">
            In Transit
          </span>
          <span className="text-white/20 text-xs text-right shrink-0 tabular-nums">
            14 Jun 2025
          </span>
        </div>

        {/* Order Row 2 */}
        <div
          data-anim
          className="border-b border-white/[0.06] py-5 flex items-center gap-8"
        >
          <span className="text-white/30 text-xs tracking-[0.2em] w-32 shrink-0 tabular-nums">
            NR-2025-0038
          </span>
          <span className="text-white/60 font-light flex-1 text-sm tracking-[0.03em]">
            MacBook Pro 16" M4 Max — Space Black 1TB
          </span>
          <span className="text-white/50 border border-white/20 px-3 py-0.5 text-[9px] tracking-[0.3em] uppercase shrink-0">
            Delivered
          </span>
          <span className="text-white/20 text-xs text-right shrink-0 tabular-nums">
            02 May 2025
          </span>
        </div>
      </div>

      {/* ── Account Details ── */}
      <div
        className="px-8 md:px-16 py-12 border-t border-white/[0.06]"
      >
        <p
          data-anim
          className="text-white/20 text-[10px] tracking-[0.5em] uppercase mb-2"
        >
          Account Details
        </p>

        {/* Row: Full Name */}
        <div
          data-anim
          className="flex items-center border-b border-white/[0.04] py-4"
        >
          <span className="text-white/20 text-[10px] tracking-[0.4em] uppercase w-40 shrink-0">
            Full Name
          </span>
          <span className="text-white/50 text-sm font-light tracking-[0.05em]">
            {user?.name || '—'}
          </span>
        </div>

        {/* Row: Email */}
        <div
          data-anim
          className="flex items-center border-b border-white/[0.04] py-4"
        >
          <span className="text-white/20 text-[10px] tracking-[0.4em] uppercase w-40 shrink-0">
            Email
          </span>
          <span className="text-white/50 text-sm font-light tracking-[0.05em]">
            {user?.email || '—'}
          </span>
        </div>

        {/* Row: Member Since */}
        <div
          data-anim
          className="flex items-center border-b border-white/[0.04] py-4"
        >
          <span className="text-white/20 text-[10px] tracking-[0.4em] uppercase w-40 shrink-0">
            Member Since
          </span>
          <span className="text-white/50 text-sm font-light tracking-[0.05em]">
            2024
          </span>
        </div>
      </div>

      {/* ── Sign Out Row ── */}
      <div
        data-anim
        className="px-8 md:px-16 py-10 flex justify-end"
      >
        <button
          type="button"
          onClick={() => { logout(); navigate('/login') }}
          className="text-white/20 text-[10px] tracking-[0.4em] uppercase hover:text-white/60 transition-colors duration-300 cursor-pointer"
        >
          Sign Out
        </button>
      </div>
    </div>
  )
}
