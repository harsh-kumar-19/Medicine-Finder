import { Building2, Flag } from 'lucide-react'

function AdminActivity({ pharmacies, reports }) {
  const activities = [
    ...pharmacies
      .filter((pharmacy) => pharmacy.status === 'PENDING')
      .map((pharmacy) => ({
        id: `pharmacy-${pharmacy.id}`,
        title: 'New pharmacy approval pending',
        description: pharmacy.name,
        date: pharmacy.registeredOn,
        icon: Building2,
        color: 'bg-amber-100 text-amber-600',
      })),

    ...reports
      .filter((report) => report.status === 'PENDING')
      .map((report) => ({
        id: `report-${report.id}`,
        title: 'New pharmacy report received',
        description: report.pharmacyName,
        date: report.reportedOn,
        icon: Flag,
        color: 'bg-red-100 text-red-600',
      })),
  ]

  const recentActivities = activities.slice(0, 5)

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900">
        Recent Activity
      </h2>

      <div className="mt-5 space-y-5">
        {recentActivities.length > 0 ? (
          recentActivities.map((activity) => {
            const Icon = activity.icon

            return (
              <div key={activity.id} className="flex items-start gap-3">
                <div className={`rounded-lg p-2 ${activity.color}`}>
                  <Icon size={18} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-800">
                    {activity.title}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {activity.description}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {activity.date}
                  </p>
                </div>
              </div>
            )
          })
        ) : (
          <p className="py-5 text-center text-sm text-slate-500">
            No recent activity.
          </p>
        )}
      </div>
    </div>
  )
}

export default AdminActivity