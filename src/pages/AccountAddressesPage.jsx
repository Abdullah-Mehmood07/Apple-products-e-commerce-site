import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader'
import EmptyState from '../components/ui/EmptyState'

export default function AccountAddressesPage() {
  const [addresses] = useState([])

  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="min-h-screen bg-[#050505] pt-20">
      <PageHeader eyebrow="Account // Addresses" title="Saved Addresses" />

      <div className="px-8 md:px-16 py-12">
        {addresses.length === 0 ? (
          <EmptyState
            message="You haven't saved any addresses yet. Addresses are saved automatically when you place an order."
            cta="Browse Products"
            ctaTo="/shop"
          />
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
