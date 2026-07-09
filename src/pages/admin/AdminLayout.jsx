import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const NAV = [
  { to: '/admin',          label: 'Overview',  exact: true },
  { to: '/admin/products', label: 'Products' },
  { to: '/admin/orders',   label: 'Orders' },
]

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <div className="min-h-screen bg-[#050505] text-white flex">

      {/* Sidebar */}
      <aside className="w-56 shrink-0 border-r border-white/[0.06] flex flex-col sticky top-0 h-screen">
        <div className="px-6 py-8 border-b border-white/[0.06]">
          <p className="text-white/20 text-[9px] tracking-[0.5em] uppercase mb-1">NOIR</p>
          <p className="text-white text-xs tracking-[0.3em] uppercase">Admin</p>
        </div>

        <nav className="flex-1 py-6 flex flex-col gap-1 px-3">
          {NAV.map(({ to, label, exact }) => (
            <NavLink
              key={to}
              to={to}
              end={exact}
              className={({ isActive }) =>
                `px-3 py-2.5 text-[11px] tracking-[0.3em] uppercase transition-colors duration-200 ${
                  isActive
                    ? 'text-white bg-white/[0.06]'
                    : 'text-white/30 hover:text-white/70'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="px-6 py-6 border-t border-white/[0.06]">
          <p className="text-white/30 text-[10px] truncate mb-3">{user?.email}</p>
          <button
            onClick={handleLogout}
            className="text-white/20 text-[10px] tracking-[0.3em] uppercase hover:text-white/50 transition-colors"
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}
