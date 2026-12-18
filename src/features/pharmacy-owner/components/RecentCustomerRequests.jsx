import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, MapPin } from 'lucide-react'

function getStatusStyle(status) {
  const styles = {
    Pending: 'bg-amber-50 text-amber-700',
    Available: 'bg-emerald-50 text-emerald-700',
    Unavailable: 'bg-red-50 text-red-700',
  }

  return styles[status] || 'bg-slate-100 text-slate-600'
}

function RecentCustomerRequests({ requests = [] }) {
  const recentRequests = [...requests].slice(0, 4)

  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-bold text-slate-900">Recent Customer Requests</h2>
          <p className="mt-1 text-sm text-slate-500">
            Latest medicine availability requests.
          </p>
        </div>

        <Link
          to="/pharmacy/requests"
          className="flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800"
        >
          View all <ArrowRight size={16} />
        </Link>
      </div>

      <div className="divide-y divide-slate-100">
        {recentRequests.length > 0 ? (
          recentRequests.map((request) => (
            <div
              key={request.id}
              className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
            >
              <div>
                <h3 className="font-semibold text-slate-800">
                  {request.medicineName}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Requested by {request.customerName}
                </p>

                <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <CalendarDays size={13} />
                    {request.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={13} />
                    {request.location}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(request.status)}`}>
                  {request.status}
                </span>
                <span className="text-xs text-slate-500">
                  Qty: {request.quantity}
                </span>
              </div>
            </div>
          ))
        ) : (
          <p className="p-8 text-center text-sm text-slate-500">
            No customer requests yet.
          </p>
        )}
      </div>
    </section>
  )
}

export default RecentCustomerRequests