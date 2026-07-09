import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'

export default function OrderHistoryPage() {
  const [activeTab, setActiveTab] = useState('All')
  const [expandedId, setExpandedId] = useState(null)
  const ordersContainerRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const orders = [
    {
      id: 'NR-2025-0041',
      date: '14 Jun 2025',
      products: ['iPhone 16 Pro Max — Black Titanium 256GB'],
      total: '$1,199',
      status: 'In Transit',
      tracking: 'DHL-993847261',
      address: '14 Belgrave Square, London SW1X 8PS',
    },
    {
      id: 'NR-2025-0038',
      date: '02 May 2025',
      products: ['MacBook Pro 16" M4 Max — Space Black 1TB', 'Apple Vision Pro'],
      total: '$6,998',
      status: 'Delivered',
      tracking: 'UPS-771234098',
      address: '14 Belgrave Square, London SW1X 8PS',
    },
    {
      id: 'NR-2025-0031',
      date: '18 Mar 2025',
      products: ['AirPods Max — Midnight'],
      total: '$549',
      status: 'Delivered',
      tracking: 'FEDEX-445892310',
      address: '14 Belgrave Square, London SW1X 8PS',
    },
    {
      id: 'NR-2024-0124',
      date: '05 Dec 2024',
      products: ['iPad Pro 13" M4 — Space Black 256GB'],
      total: '$1,299',
      status: 'Delivered',
      tracking: 'DHL-882734019',
      address: '14 Belgrave Square, London SW1X 8PS',
    },
    {
      id: 'NR-2024-0089',
      date: '22 Aug 2024',
      products: ['Pro Display XDR — Nano-texture Glass'],
      total: '$4,999',
      status: 'Cancelled',
      tracking: '—',
      address: '—',
    },
  ]

  const tabs = ['All', 'In Transit', 'Delivered', 'Cancelled']

  const filteredOrders =
    activeTab === 'All' ? orders : orders.filter((o) => o.status === activeTab)

  useEffect(() => {
    if (!ordersContainerRef.current) return
    const rows = ordersContainerRef.current.querySelectorAll('.order-row')
    if (!rows.length) return
    gsap.fromTo(
      rows,
      { y: 10, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.07,
        clearProps: 'transform',
      }
    )
  }, [activeTab])

  const handleRowClick = (id) => {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  const getStatusChip = (status) => {
    if (status === 'In Transit') {
      return (
        <span
          style={{
            border: '1px solid rgba(201,168,76,0.40)',
            color: '#C9A84C',
          }}
          className="px-3 py-0.5 text-[9px] tracking-[0.3em] uppercase ml-6 whitespace-nowrap"
        >
          {status}
        </span>
      )
    }
    if (status === 'Delivered') {
      return (
        <span
          className="px-3 py-0.5 text-[9px] tracking-[0.3em] uppercase ml-6 whitespace-nowrap"
          style={{
            border: '1px solid rgba(255,255,255,0.20)',
            color: 'rgba(255,255,255,0.40)',
          }}
        >
          {status}
        </span>
      )
    }
    if (status === 'Cancelled') {
      return (
        <span
          className="px-3 py-0.5 text-[9px] tracking-[0.3em] uppercase ml-6 whitespace-nowrap"
          style={{
            border: '1px solid rgba(127,29,29,0.60)',
            color: 'rgba(248,113,113,0.70)',
          }}
        >
          {status}
        </span>
      )
    }
    return null
  }

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: '#050505', color: 'white' }}
    >
      {/* Page Header */}
      <div
        className="px-8 md:px-16 pt-16 pb-12"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
      >
        <p
          className="text-[10px] tracking-[0.6em] uppercase mb-3"
          style={{ color: 'rgba(255,255,255,0.20)' }}
        >
          System // Transaction Log
        </p>
        <h1
          className="font-thin leading-none tracking-[0.1em] uppercase"
          style={{ fontSize: 'clamp(2.5rem,6vw,5rem)', color: 'white' }}
        >
          Orders
        </h1>
      </div>

      {/* Filter Tabs */}
      <div
        className="px-8 md:px-16 py-6 flex gap-8"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
      >
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={[
              'text-[10px] tracking-[0.4em] uppercase cursor-pointer transition-colors duration-200 bg-transparent outline-none focus-visible:outline-white/30',
              activeTab === tab
                ? 'text-white border-b border-white pb-1'
                : 'text-white/30 hover:text-white/60',
            ].join(' ')}
            style={{ fontFamily: 'inherit', fontWeight: 300 }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Orders List */}
      <div className="px-8 md:px-16" ref={ordersContainerRef}>
        {filteredOrders.length === 0 && (
          <div
            className="py-16 text-[11px] tracking-[0.4em] uppercase"
            style={{ color: 'rgba(255,255,255,0.20)' }}
          >
            No orders found
          </div>
        )}

        {filteredOrders.map((order) => {
          const isExpanded = expandedId === order.id

          return (
            <div
              key={order.id}
              className="order-row"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
            >
              {/* Main Row */}
              <div
                className="flex items-center py-6 cursor-pointer group"
                onClick={() => handleRowClick(order.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    handleRowClick(order.id)
                  }
                }}
                aria-expanded={isExpanded}
              >
                {/* Order ID */}
                <span
                  className="text-xs tracking-[0.2em] font-mono w-36 shrink-0"
                  style={{ color: 'rgba(255,255,255,0.30)' }}
                >
                  {order.id}
                </span>

                {/* Date */}
                <span
                  className="text-xs w-28 shrink-0"
                  style={{ color: 'rgba(255,255,255,0.20)' }}
                >
                  {order.date}
                </span>

                {/* Products */}
                <span
                  className="font-light text-sm flex-1 min-w-0 truncate"
                  style={{ color: 'rgba(255,255,255,0.60)' }}
                >
                  {order.products.join(', ')}
                </span>

                {/* Total */}
                <span
                  className="text-sm w-24 text-right font-light shrink-0"
                  style={{
                    color: 'rgba(255,255,255,0.60)',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {order.total}
                </span>

                {/* Status Chip */}
                <span className="shrink-0">{getStatusChip(order.status)}</span>

                {/* Expand Chevron */}
                <span
                  className="ml-6 transition-colors duration-200 text-xs shrink-0 select-none"
                  style={{
                    color: isExpanded
                      ? 'rgba(255,255,255,0.50)'
                      : 'rgba(255,255,255,0.20)',
                  }}
                  aria-hidden="true"
                >
                  {isExpanded ? '↑' : '↓'}
                </span>
              </div>

              {/* Expanded Panel */}
              {isExpanded && (
                <div
                  className="px-8 py-6 grid grid-cols-1 md:grid-cols-3 gap-8"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.02)',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  {/* Shipping Address */}
                  <div className="flex flex-col gap-2">
                    <p
                      className="text-[9px] tracking-[0.4em] uppercase"
                      style={{ color: 'rgba(255,255,255,0.20)' }}
                    >
                      Shipping Address
                    </p>
                    <p
                      className="text-sm font-light leading-relaxed"
                      style={{ color: 'rgba(255,255,255,0.50)' }}
                    >
                      {order.address}
                    </p>
                  </div>

                  {/* Tracking Number */}
                  <div className="flex flex-col gap-2">
                    <p
                      className="text-[9px] tracking-[0.4em] uppercase"
                      style={{ color: 'rgba(255,255,255,0.20)' }}
                    >
                      Tracking Number
                    </p>
                    <p
                      className="text-sm font-mono"
                      style={{ color: 'rgba(255,255,255,0.50)' }}
                    >
                      {order.tracking}
                    </p>
                  </div>

                  {/* Items */}
                  <div className="flex flex-col gap-2">
                    <p
                      className="text-[9px] tracking-[0.4em] uppercase"
                      style={{ color: 'rgba(255,255,255,0.20)' }}
                    >
                      Items
                    </p>
                    <ul className="flex flex-col gap-1">
                      {order.products.map((product, idx) => (
                        <li
                          key={idx}
                          className="text-sm font-light flex items-start gap-2"
                          style={{ color: 'rgba(255,255,255,0.50)' }}
                        >
                          <span
                            className="mt-[0.4em] shrink-0 text-[6px]"
                            aria-hidden="true"
                          >
                            ●
                          </span>
                          {product}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Pagination Row */}
      <div
        className="px-8 md:px-16 py-8 flex justify-between items-center text-[10px] tracking-[0.3em] uppercase"
        style={{ color: 'rgba(255,255,255,0.20)' }}
      >
        <span>{orders.length} Orders</span>
        <span>Page 1 of 1</span>
      </div>
    </div>
  )
}
