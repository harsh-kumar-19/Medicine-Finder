
import {
  ClipboardList,
  Heart,
  Bell,
  CheckCircle2,
} from 'lucide-react'

import { useAuth } from '../../../context/AuthContext'
import DashboardStatCard from '../components/DashboardStatCard'
import RecentRequests from '../components/RecentRequests'
import DashboardQuickActions from '../components/DashboardQuickActions'

const recentRequests = [
  {
    id: 1,
    medicine: 'Paracetamol 500mg',
    location: 'Dehradun',
    date: '18 Dec 2026',
    status: 'Available',
    pharmaciesFound: 4,
  },
  {
    id: 2,
    medicine: 'Cetirizine 10mg',
    location: 'Dehradun',
    date: '16 Dec 2026',
    status: 'Unavailable',
    pharmaciesFound: 0,
  },
  {
    id: 3,
    medicine: 'Vitamin C 500mg',
    location: 'Dehradun',
    date: '14 Dec 2026',
    status: 'Available',
    pharmaciesFound: 2,
  },
]

function CustomerDashboardPage() {
  const { user } = useAuth()

  const stats = [
    {
      title: 'Total Requests',
      value: '12',
      description: 'All your medicine requests',
      icon: ClipboardList,
      color: 'teal',
    },
    {
      title: 'Saved Pharmacies',
      value: '5',
      description: 'Pharmacies saved by you',
      icon: Heart,
      color: 'blue',
    },
    {
      title: 'Notifications',
      value: '3',
      description: 'Unread notifications',
      icon: Bell,
      color: 'purple',
    },
    {
      title: 'Completed Requests',
      value: '8',
      description: 'Requests with a result',
      icon: CheckCircle2,
      color: 'orange',
    },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section className="rounded-2xl bg-gradient-to-r from-teal-700 to-emerald-600 p-6 text-white sm:p-8">
        <p className="text-sm font-medium text-teal-100">
          Customer Dashboard
        </p>

        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
          Welcome back, {user?.name || 'Customer'}!
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-teal-50">
          Find medicines, check nearby pharmacy availability
          and keep track of your medicine requests from one place.
        </p>
      </section>

      {/* Statistics */}
      <section>
        <h2 className="text-base font-bold text-slate-900">
          Your Overview
        </h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <DashboardStatCard
              key={stat.title}
              {...stat}
            />
          ))}
        </div>
      </section>

      {/* Quick Actions */}
      <DashboardQuickActions />

      {/* Recent Requests */}
      <RecentRequests requests={recentRequests} />

      <p className="text-xs leading-5 text-slate-400">
        Demo dashboard: statistics and request records are sample data.
        They are not connected to a live database.
      </p>
    </div>
  )
}

export default CustomerDashboardPage
