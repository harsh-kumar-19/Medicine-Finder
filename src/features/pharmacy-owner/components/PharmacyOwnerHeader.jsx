import { Menu, Bell, Store } from 'lucide-react'
import { Link } from 'react-router-dom'

function PharmacyOwnerHeader({ title, subtitle, onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 flex min-h-20 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu size={22} />
        </button>

        <div>
          <h1 className="text-lg font-bold text-slate-900 sm:text-xl">
            {title}
          </h1>
          <p className="mt-0.5 hidden text-sm text-slate-500 sm:block">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Link
          to="/pharmacy/requests"
          className="relative rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50"
          aria-label="Customer requests"
        >
          <Bell size={20} />
        </Link>

        <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-teal-50 text-teal-700 sm:flex">
          <Store size={20} />
        </div>
      </div>
    </header>
  )
}

export default PharmacyOwnerHeader