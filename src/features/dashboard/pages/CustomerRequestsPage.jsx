import { Search, MapPin, CalendarDays, Store } from 'lucide-react'
import AvailabilityBadge from '../../medicines/components/AvailabilityBadge'

const requests = [
  {
    id: 1,
    medicine: 'Paracetamol 500mg',
    location: 'Dehradun',
    date: '18 Dec 2026',
    status: 'Available',
    pharmacies: 4,
  },
  {
    id: 2,
    medicine: 'Cetirizine 10mg',
    location: 'Dehradun',
    date: '16 Dec 2026',
    status: 'Unavailable',
    pharmacies: 0,
  },
  {
    id: 3,
    medicine: 'Vitamin C 500mg',
    location: 'Dehradun',
    date: '14 Dec 2026',
    status: 'Available',
    pharmacies: 2,
  },
]

function CustomerRequestsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">My Availability Requests</h2>
        <p className="mt-1 text-sm text-slate-500">
          View your recent medicine search activity.
        </p>
      </div>

      <div className="space-y-4">
        {requests.map((request) => (
          <div
            key={request.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div>
                <h3 className="font-semibold text-slate-900">
                  {request.medicine}
                </h3>

                <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={15} />
                    {request.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CalendarDays size={15} />
                    {request.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Store size={15} />
                    {request.pharmacies} pharmacies found
                  </span>
                </div>
              </div>

              <AvailabilityBadge status={request.status} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CustomerRequestsPage