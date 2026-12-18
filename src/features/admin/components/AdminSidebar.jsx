
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Store,
  Users,
  FileBarChart,
  ShieldCheck,
  X,
} from 'lucide-react'

const navigation = [
  {
    label: 'Dashboard',
    path: '/admin/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Pharmacies',
    path: '/admin/pharmacies',
    icon: Store,
  },
  {
    label: 'Users',
    path: '/admin/users',
    icon: Users,
  },
  {
    label: 'Reports',
    path: '/admin/reports',
    icon: FileBarChart,
  },
]

function AdminSidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-slate-950 text-white transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-teal-500 p-2">
              <ShieldCheck size={23} />
            </div>

            <div>
              <h2 className="font-bold">Medicine Finder</h2>
              <p className="text-xs text-slate-400">Admin Panel</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-white/10 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-5 py-6">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Administration
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? 'bg-teal-600 text-white shadow-lg shadow-teal-950/30'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  <Icon size={19} />
                  {item.label}
                </NavLink>
              )
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-white/10 p-5">
          <div className="rounded-xl bg-white/5 p-4">
            <div className="flex items-center gap-2">
              <ShieldCheck size={18} className="text-teal-400" />
              <span className="text-sm font-semibold">Administrator</span>
            </div>
            <p className="mt-2 text-xs text-slate-400">
              Manage the Medicine Finder platform.
            </p>
          </div>
        </div>
      </aside>
    </>
  )
}

export default AdminSidebar
