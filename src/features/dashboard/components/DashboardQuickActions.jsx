
import { Link } from 'react-router-dom'
import {
  Search,
  ClipboardList,
  Heart,
  ArrowUpRight,
} from 'lucide-react'

const actions = [
  {
    title: 'Find a Medicine',
    description: 'Search for medicines near your location.',
    path: '/medicines/search',
    icon: Search,
  },
  {
    title: 'My Requests',
    description: 'Check your medicine availability requests.',
    path: '/user/requests',
    icon: ClipboardList,
  },
  {
    title: 'Saved Pharmacies',
    description: 'View your favourite pharmacies.',
    path: '/user/saved-pharmacies',
    icon: Heart,
  },
]

function DashboardQuickActions() {
  return (
    <section>
      <h2 className="text-base font-bold text-slate-900">
        Quick Actions
      </h2>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {actions.map((action) => {
          const Icon = action.icon

          return (
            <Link
              key={action.title}
              to={action.path}
              className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-teal-200 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
                  <Icon size={22} />
                </div>

                <ArrowUpRight
                  size={19}
                  className="text-slate-400 transition group-hover:text-teal-700"
                />
              </div>

              <h3 className="mt-4 font-semibold text-slate-900">
                {action.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {action.description}
              </p>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

export default DashboardQuickActions
