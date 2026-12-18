import {
  Users,
  Building2,
  Clock,
  Package,
  ClipboardList,
} from 'lucide-react'

import { useAdmin } from '../context/AdminContext'
import { usePharmacyInventory } from '../../pharmacy-owner/context/PharmacyInventoryContext'

import AdminStatCard from '../components/AdminStatCard'
import AdminActivity from '../components/AdminActivity'

function AdminDashboardPage() {
  const { users, pharmacies, reports, stats } = useAdmin()
  const { inventory } = usePharmacyInventory()

  const pendingApprovals = pharmacies.filter(
    (pharmacy) => pharmacy.status === 'PENDING'
  ).length

  const statCards = [
    {
      title: 'Total Registered Users',
      value: users.length,
      description: 'Registered demo accounts',
      icon: Users,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Total Pharmacies',
      value: pharmacies.length,
      description: 'Registered pharmacies',
      icon: Building2,
      color: 'bg-purple-100 text-purple-600',
    },
    {
      title: 'Pending Approvals',
      value: pendingApprovals,
      description: 'Waiting for admin approval',
      icon: Clock,
      color: 'bg-amber-100 text-amber-600',
    },
    {
      title: 'Listed Medicines',
      value: inventory.length,
      description: 'Medicines in owner inventory',
      icon: Package,
      color: 'bg-emerald-100 text-emerald-600',
    },
    {
      title: 'Availability Requests',
      value: stats.totalAvailabilityRequests,
      description: 'Total customer requests',
      icon: ClipboardList,
      color: 'bg-pink-100 text-pink-600',
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Admin Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Overview of your Medicine Availability Finder platform.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {statCards.map((stat) => (
          <AdminStatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <AdminActivity
          pharmacies={pharmacies}
          reports={reports}
        />

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Pharmacy Overview
          </h2>

          <div className="mt-5 space-y-4">
            {[
              {
                label: 'Approved',
                count: pharmacies.filter(
                  (item) => item.status === 'APPROVED'
                ).length,
                color: 'bg-emerald-500',
              },
              {
                label: 'Pending',
                count: pendingApprovals,
                color: 'bg-amber-500',
              },
              {
                label: 'Rejected',
                count: pharmacies.filter(
                  (item) => item.status === 'REJECTED'
                ).length,
                color: 'bg-red-500',
              },
            ].map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-slate-600">
                    {item.label}
                  </span>
                  <span className="font-bold text-slate-900">
                    {item.count}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{
                      width: `${
                        pharmacies.length
                          ? (item.count / pharmacies.length) * 100
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-slate-100 pt-4">
            <p className="text-sm text-slate-500">
              Total pharmacy reports
            </p>
            <p className="mt-1 text-2xl font-bold text-slate-900">
              {reports.length}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboardPage