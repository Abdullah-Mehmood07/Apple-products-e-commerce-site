import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { productsAPI, ordersAPI } from '../../services/api'

export default function AdminDashboardPage() {
  const [products, setProducts] = useState([])
  const [orders, setOrders]     = useState([])
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    Promise.all([
      productsAPI.getAll().catch(() => ({ products: [] })),
      ordersAPI.getAll().catch(() => ({ orders: [] })),
    ]).then(([pData, oData]) => {
      setProducts(pData.products || [])
      setOrders(oData.orders || [])
    }).finally(() => setLoading(false))
  }, [])

  const revenue = orders.reduce((s, o) => s + (Number(o.total) || 0), 0)
  const pending  = orders.filter(o => o.status === 'pending').length

  const stats = [
    { label: 'Products',      value: loading ? '—' : products.length,                   to: '/admin/products' },
    { label: 'Total Orders',  value: loading ? '—' : orders.length,                     to: '/admin/orders' },
    { label: 'Pending',       value: loading ? '—' : pending,                            to: '/admin/orders' },
    { label: 'Revenue',       value: loading ? '—' : '$' + revenue.toLocaleString('en-US'), to: '/admin/orders' },
  ]

  const recent = orders.slice(0, 5)

  return (
    <div className="px-8 py-10">
      <div className="mb-10">
        <p className="text-white/20 text-[10px] tracking-[0.5em] uppercase mb-2">Admin // Overview</p>
        <h1 className="text-white font-thin text-3xl tracking-[0.1em] uppercase">Dashboard</h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.06] mb-10">
        {stats.map(s => (
          <Link key={s.label} to={s.to}
            className="bg-[#050505] px-6 py-8 group hover:bg-white/[0.02] transition-colors">
            <p className="text-white/25 text-[10px] tracking-[0.4em] uppercase mb-3">{s.label}</p>
            <p className="text-white font-thin text-2xl tracking-wide">{s.value}</p>
          </Link>
        ))}
      </div>

      {/* Recent Orders */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <p className="text-white/20 text-[10px] tracking-[0.5em] uppercase">Recent Orders</p>
          <Link to="/admin/orders" className="text-white/20 text-[10px] tracking-[0.3em] uppercase hover:text-white/50 transition-colors">
            View All →
          </Link>
        </div>

        <div className="border-t border-white/[0.06]">
          {loading && (
            <p className="py-8 text-white/20 text-xs tracking-[0.3em] uppercase">Loading...</p>
          )}
          {!loading && recent.length === 0 && (
            <p className="py-8 text-white/20 text-xs tracking-[0.3em] uppercase">No orders yet</p>
          )}
          {recent.map(o => (
            <div key={o._id} className="flex items-center gap-6 py-4 border-b border-white/[0.04]">
              <span className="text-white/30 text-xs font-mono w-36 shrink-0">{o.reference}</span>
              <span className="text-white/50 text-xs flex-1 truncate">
                {o.user?.email || o.user?.name || '—'}
              </span>
              <span className="text-white/40 text-xs font-mono shrink-0">
                ${Number(o.total).toLocaleString('en-US')}
              </span>
              <StatusBadge status={o.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function StatusBadge({ status }) {
  const map = {
    pending:   { label: 'Pending',   color: '#C9A84C', border: 'rgba(201,168,76,0.3)' },
    delivered: { label: 'Delivered', color: 'rgba(255,255,255,0.4)', border: 'rgba(255,255,255,0.15)' },
    cancelled: { label: 'Cancelled', color: 'rgba(248,113,113,0.7)', border: 'rgba(127,29,29,0.5)' },
  }
  const s = map[status] || map.pending
  return (
    <span className="px-2.5 py-0.5 text-[9px] tracking-[0.3em] uppercase shrink-0"
      style={{ border: `1px solid ${s.border}`, color: s.color }}>
      {s.label}
    </span>
  )
}
