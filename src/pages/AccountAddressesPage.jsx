import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function AccountAddressesPage() {
  const { user } = useAuth()
  const [addresses, setAddresses] = useState([])

  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="min-h-screen bg-[#050505] pt-20">
      <div className="px-8 md:px-16 pt-16 pb-12 border-b border-white/[0.06]">
        <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-3">Account // Addresses</p>
        <h1 className="text-white font-thin text-[clamp(2rem,5vw,4rem)] leading-none tracking-[0.1em] uppercase">
          Saved Addresses
        </h1>
      </div>

      <div className="px-8 md:px-16 py-12">
        {addresses.length === 0 ? (
          <div className="flex flex-col items-start gap-6 max-w-lg">
            <p className="text-white/30 text-sm leading-relaxed">
              You haven't saved any addresses yet. Addresses are saved automatically when you place an order.
            </p>
            <Link
              to="/shop"
              className="px-8 py-3 border border-white/15 hover:border-white/40 text-white/40 hover:text-white/80 text-xs tracking-[0.35em] uppercase transition-all duration-300"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {addresses.map((addr, i) => (
              <div key={i} className="p-5 border border-white/[0.08] flex flex-col gap-2">
                <p className="text-white/70 text-sm">{addr.name}</p>
                <p className="text-white/35 text-sm leading-relaxed">{addr.line1}<br />{addr.city}, {addr.country}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8">
          <Link to="/account" className="text-white/25 text-xs tracking-[0.3em] uppercase hover:text-white/50 transition-colors">
            ← Back to Account
          </Link>
        </div>
      </div>
    </div>
  )
}
