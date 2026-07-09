import { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { useAuth } from '../context/AuthContext'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import PageHeader from '../components/ui/PageHeader'
import SectionLabel from '../components/ui/SectionLabel'
import StatTile from '../components/ui/StatTile'

export default function AccountPage() {
  const { user, logout } = useAuth()
  const { items: wishlistItems } = useWishlist()
  const { items: cartItems } = useCart()
  const navigate = useNavigate()
  const containerRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (!containerRef.current) return
    gsap.fromTo(
      containerRef.current.querySelectorAll('[data-anim]'),
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', stagger: 0.08 }
    )
  }, [])

  const tiles = [
    { label: 'Orders',    value: '—',                                          subLabel: 'View History',          to: '/account/orders'    },
    { label: 'Wishlist',  value: String(wishlistItems.length).padStart(2,'0'), subLabel: 'Saved Objects',         to: '/wishlist'          },
    { label: 'Addresses', value: '—',                                          subLabel: 'Saved Locations',       to: '/account/addresses' },
    { label: 'Settings',  value: '—',                                          subLabel: 'Preferences & Security',to: '/account/settings'  },
  ]

  return (
    <div ref={containerRef} className="min-h-screen bg-[#050505] text-white">

      <PageHeader eyebrow="System // Profile" title="Account" />

      {/* User greeting */}
      <div data-anim className="px-8 md:px-16 py-10 border-b border-white/[0.06] flex justify-between items-center">
        <div>
          <p className="text-white/20 text-[10px] tracking-[0.4em] uppercase">Welcome back</p>
          <p className="text-white font-thin text-2xl tracking-[0.15em] mt-1">{user?.name || 'Guest'}</p>
        </div>
        <p className="text-white/20 text-[10px] tracking-[0.3em] uppercase">
          Member since {user?.createdAt ? new Date(user.createdAt).getFullYear() : new Date().getFullYear()}
        </p>
      </div>

      {/* Dashboard tiles */}
      <div className="px-8 md:px-16 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/[0.06]">
          {tiles.map(t => (
            <StatTile key={t.label} data-anim {...t} />
          ))}
        </div>
      </div>

      {/* Cart summary */}
      <div className="px-8 md:px-16 py-12 border-t border-white/[0.06]">
        <div className="flex items-center justify-between mb-6">
          <SectionLabel data-anim className="mb-0">Cart</SectionLabel>
          {cartItems.length > 0 && (
            <Link to="/cart" className="text-white/25 text-[10px] tracking-[0.3em] uppercase hover:text-white/50 transition-colors">
              View Cart →
            </Link>
          )}
        </div>

        {cartItems.length === 0 ? (
          <p data-anim className="text-white/20 text-sm">Your cart is empty.</p>
        ) : (
          <div data-anim className="flex flex-col divide-y divide-white/[0.06]">
            {cartItems.map((item, i) => (
              <div key={i} className="py-4 flex items-center justify-between">
                <div>
                  <p className="text-white/70 text-sm tracking-wide">{item.product.name}</p>
                  {item.variant && <p className="text-white/30 text-xs mt-0.5">{item.variant}</p>}
                </div>
                <div className="flex items-center gap-6">
                  <span className="text-white/30 text-xs">×{item.qty}</span>
                  <span className="text-white/60 text-sm">{item.product.price}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Account details */}
      <div className="px-8 md:px-16 py-12 border-t border-white/[0.06]">
        <SectionLabel data-anim>Account Details</SectionLabel>
        <div data-anim className="grid sm:grid-cols-2 gap-6 max-w-lg">
          {[
            { label: 'Name',         value: user?.name  || '—' },
            { label: 'Email',        value: user?.email || '—' },
            { label: 'Member Since', value: user?.createdAt ? new Date(user.createdAt).getFullYear() : '—' },
            { label: 'Account Type', value: user?.role === 'admin' ? 'Administrator' : 'Member' },
          ].map(d => (
            <div key={d.label}>
              <p className="text-white/25 text-[9px] tracking-[0.4em] uppercase mb-1">{d.label}</p>
              <p className="text-white/60 text-sm">{d.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Sign out */}
      <div className="px-8 md:px-16 py-8 border-t border-white/[0.06]">
        <button
          onClick={() => { logout(); navigate('/') }}
          className="text-white/25 text-xs tracking-[0.3em] uppercase hover:text-white/50 transition-colors"
        >
          Sign Out
        </button>
      </div>

    </div>
  )
}
