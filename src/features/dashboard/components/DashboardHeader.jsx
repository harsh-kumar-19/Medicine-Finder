
import { Menu, Bell } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../../context/AuthContext'

function DashboardHeader({ onMenuClick, title, subtitle }) {
  const { user } = useAuth()

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="Open dashboard menu"
        >
          <Menu size={22} />
        </button>

        <div>
          <h1 className="text-lg font-bold text-slate-900 sm:text-xl">
            {title || 'Dashboard'}
          </h1>
          <p className="mt-1 hidden text-sm text-slate-500 sm:block">
            {subtitle || `Welcome back, ${user?.name || 'Customer'}`}
          </p>
        </div>
      </div>

      <Link
        to="/user/notifications"
        aria-label="View notifications"
        className="relative rounded-lg border border-slate-200 p-2.5 text-slate-600 transition hover:bg-slate-50 hover:text-teal-700"
      >
        <Bell size={20} />
      </Link>
    </header>
  )
}

export default DashboardHeader
