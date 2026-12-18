
import { Link } from 'react-router-dom'
import { ArrowRight, Clock3 } from 'lucide-react'
import AvailabilityBadge from '../../medicines/components/AvailabilityBadge'

function RecentRequests({ requests = [] }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Recent Availability Requests
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Track your latest medicine searches.
          </p>
        </div>

        <Link
          to="/user/requests"
          className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-teal-700 hover:text-teal-800"
        >
          View all <ArrowRight size={16} />
        </Link>
      </div>

      <div className="mt-5 space-y-4">
        {requests.length > 0 ? (
          requests.map((request) => (
            <div
              key={request.id}
              className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0 sm:flex-row sm:items-center"
            >
              <div>
                <h3 className="font-semibold text-slate-800">
                  {request.medicine}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {request.location}
                </p>
                <p className="mt-2 flex items-center gap-1 text-xs text-slate-400">
                  <Clock3 size={13} />
                  {request.date}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                <AvailabilityBadge status={request.status} />
                <span className="text-xs text-slate-500">
                  {request.pharmaciesFound} pharmacies found
                </span>
              </div>
            </div>
          ))
        ) : (
          <p className="py-8 text-center text-sm text-slate-500">
            You have not made any availability requests yet.
          </p>
        )}
      </div>
    </section>
  )
}

export default RecentRequests
