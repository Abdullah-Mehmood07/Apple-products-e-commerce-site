import { useEffect, useState } from 'react'
import { ordersAPI } from '../../services/api'

const STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']

const STATUS_STYLE = {
  pending:    { color: '#C9A84C',                border: 'rgba(201,168,76,0.3)' },
  processing: { color: 'rgba(99,179,237,0.8)',   border: 'rgba(99,179,237,0.25)' },
  shipped:    { color: 'rgba(167,243,208,0.8)',  border: 'rgba(167,243,208,0.2)' },
  delivered:  { color: 'rgba(255,255,255,0.4)',  border: 'rgba(255,255,255,0.15)' },
  cancelled:  { color: 'rgba(248,113,113,0.7)',  border: 'rgba(127,29,29,0.5)' },
}

export default function AdminOrdersPage() {
  const [orders, setOrders]       = useState([])
  const [loading, setLoading]     = useState(true)
  const [expanded, setExpanded]   = useState(null)
  const [updating, setUpdating]   = useState(null)
  const [filterTab, setFilterTab] = useState('all')

  const load = () => {
    setLoading(true)
    ordersAPI.getAll()
      .then(d => setOrders(d.orders || []))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const handleStatusChange = async (orderId, status) => {
    setUpdating(orderId)
    try {
      await ordersAPI.updateStatus(orderId, status)
      setOrders(prev => prev.map(o => o._id === orderId ? { ...o, status } : o))
    } catch (e) {
      alert(e.message)
    } finally {
      setUpdating(null)
    }
  }

  const tabs = ['all', ...STATUSES]
  const filtered = filterTab === 'all' ? orders : orders.filter(o => o.status === filterTab)

  return (
    <div className="px-8 py-10">
      <div className="mb-8">
        <p className="text-white/20 text-[10px] tracking-[0.5em] uppercase mb-2">Admin // Transactions</p>
        <h1 className="text-white font-thin text-3xl tracking-[0.1em] uppercase">Orders</h1>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-6 pb-6 border-b border-white/[0.06] mb-0 overflow-x-auto">
        {tabs.map(t => (
          <button key={t} onClick={() => setFilterTab(t)}
            className={`text-[10px] tracking-[0.3em] uppercase shrink-0 pb-1 transition-colors ${
              filterTab === t
                ? 'text-white border-b border-white'
                : 'text-white/25 hover:text-white/50'
            }`}>
            {t === 'all' ? `All (${orders.length})` : t}
          </button>
        ))}
      </div>

      {/* Orders list */}
      <div>
        {loading && <p className="py-10 text-white/20 text-xs tracking-[0.3em] uppercase">Loading...</p>}
        {!loading && filtered.length === 0 && (
          <p className="py-10 text-white/20 text-xs tracking-[0.3em] uppercase">No orders</p>
        )}
        {filtered.map(o => {
          const style = STATUS_STYLE[o.status] || STATUS_STYLE.pending
          const isOpen = expanded === o._id
          return (
            <div key={o._id} className="border-b border-white/[0.05]">
              {/* Row */}
              <div
                className="flex items-center gap-5 py-4 cursor-pointer group"
                onClick={() => setExpanded(isOpen ? null : o._id)}
              >
                <span className="text-white/25 text-xs font-mono w-36 shrink-0">{o.reference}</span>
                <span className="text-white/50 text-xs flex-1 min-w-0 truncate">
                  {o.user?.email || o.user?.name || 'Guest'}
                </span>
                <span className="text-white/40 text-xs font-mono shrink-0">
                  ${Number(o.total).toLocaleString('en-US')}
                </span>
                <span className="text-white/20 text-xs shrink-0 tabular-nums">
                  {new Date(o.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                </span>
                <span className="px-2.5 py-0.5 text-[9px] tracking-[0.3em] uppercase shrink-0"
                  style={{ border: `1px solid ${style.border}`, color: style.color }}>
                  {o.status}
                </span>
                <span className="text-white/20 text-xs shrink-0 group-hover:text-white/50 transition-colors">
                  {isOpen ? '↑' : '↓'}
                </span>
              </div>

              {/* Expanded */}
              {isOpen && (
                <div className="px-4 pb-6 pt-2 bg-white/[0.015] flex flex-col gap-5">

                  {/* Items */}
                  <div>
                    <p className="text-white/20 text-[9px] tracking-[0.4em] uppercase mb-3">Items</p>
                    <div className="flex flex-col gap-2">
                      {(o.items || []).map((item, i) => (
                        <div key={i} className="flex items-center gap-4 text-xs">
                          <span className="text-white/60">{item.product?.name || 'Product'}</span>
                          {item.variant && <span className="text-white/30">— {item.variant}</span>}
                          <span className="text-white/25">× {item.qty}</span>
                          <span className="text-white/40 font-mono ml-auto">${item.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Delivery */}
                  {o.delivery && (
                    <div>
                      <p className="text-white/20 text-[9px] tracking-[0.4em] uppercase mb-2">Delivery</p>
                      <p className="text-white/50 text-xs">{o.delivery.address}, {o.delivery.city} {o.delivery.zip || o.delivery.postalCode}</p>
                    </div>
                  )}

                  {/* Status update */}
                  <div>
                    <p className="text-white/20 text-[9px] tracking-[0.4em] uppercase mb-2">Update Status</p>
                    <div className="flex flex-wrap gap-2">
                      {STATUSES.map(s => {
                        const st = STATUS_STYLE[s]
                        const active = o.status === s
                        return (
                          <button key={s}
                            disabled={active || updating === o._id}
                            onClick={() => handleStatusChange(o._id, s)}
                            className="px-3 py-1.5 text-[9px] tracking-[0.25em] uppercase transition-all disabled:opacity-40"
                            style={active
                              ? { border: `1px solid ${st.border}`, color: st.color, background: 'rgba(255,255,255,0.03)' }
                              : { border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.25)' }
                            }>
                            {active ? '✓ ' : ''}{s}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
