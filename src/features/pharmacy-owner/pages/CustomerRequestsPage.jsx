import { useState } from 'react'
import {
  Clock3,
  CheckCircle2,
  XCircle,
  History,
  MapPin,
  Package,
} from 'lucide-react'
import { usePharmacyRequests } from '../context/PharmacyRequestsContext'

const filters = ['All', 'Pending', 'Available', 'Unavailable']

function getStatusStyle(status) {
  if (status === 'Available') {
    return 'bg-emerald-50 text-emerald-700'
  }

  if (status === 'Unavailable') {
    return 'bg-red-50 text-red-700'
  }

  return 'bg-amber-50 text-amber-700'
}

function CustomerRequestsPage() {
  const { requests, history, updateRequestStatus } =
    usePharmacyRequests()

  const [activeFilter, setActiveFilter] = useState('All')
  const [showHistory, setShowHistory] = useState(false)

  const filteredRequests =
    activeFilter === 'All'
      ? requests
      : requests.filter((request) => request.status === activeFilter)

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Customer Requests
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            View customer medicine requests and update availability.
          </p>
        </div>

        <button
          onClick={() => setShowHistory(!showHistory)}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <History size={17} />
          {showHistory ? 'View Requests' : 'View History'}
        </button>
      </div>

      {!showHistory ? (
        <>
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  activeFilter === filter
                    ? 'bg-teal-700 text-white'
                    : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'
                }`}
              >
                {filter}
                {filter === 'All' && ` (${requests.length})`}
                {filter !== 'All' &&
                  ` (${requests.filter((item) => item.status === filter).length})`}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filteredRequests.length > 0 ? (
              filteredRequests.map((request) => (
                <div
                  key={request.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <h2 className="font-semibold text-slate-900">
                        {request.medicineName}
                      </h2>
                      <p className="mt-1 text-sm text-slate-500">
                        Requested by {request.customerName}
                      </p>
                    </div>

                    <span
                      className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(request.status)}`}
                    >
                      {request.status}
                    </span>
                  </div>

                  <div className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
                    <p className="flex items-center gap-2">
                      <Package size={16} />
                      Quantity: {request.quantity}
                    </p>

                    <p className="flex items-center gap-2">
                      <Clock3 size={16} />
                      {request.date}
                    </p>

                    <p className="flex items-center gap-2">
                      <MapPin size={16} />
                      {request.location}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                    <button
                      onClick={() =>
                        updateRequestStatus(request.id, 'Available')
                      }
                      disabled={request.status === 'Available'}
                      className="inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <CheckCircle2 size={16} />
                      Mark Available
                    </button>

                    <button
                      onClick={() =>
                        updateRequestStatus(request.id, 'Unavailable')
                      }
                      disabled={request.status === 'Unavailable'}
                      className="inline-flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <XCircle size={16} />
                      Mark Unavailable
                    </button>

                    <button
                      onClick={() =>
                        updateRequestStatus(request.id, 'Pending')
                      }
                      disabled={request.status === 'Pending'}
                      className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Reset to Pending
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
                <Package size={32} className="mx-auto text-slate-400" />
                <p className="mt-3 font-semibold text-slate-800">
                  No requests found
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  There are no requests under this status.
                </p>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-slate-900">
            Request Status History
          </h2>

          {history.length > 0 ? (
            <div className="space-y-5">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="border-l-2 border-teal-200 pl-4"
                >
                  <p className="font-semibold text-slate-800">
                    {item.medicineName}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Customer: {item.customerName}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    {item.previousStatus} →{' '}
                    <span className="font-semibold">{item.newStatus}</span>
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {item.updatedAt}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-8 text-center text-sm text-slate-500">
              No status updates have been made yet.
            </p>
          )}
        </div>
      )}
    </div>
  )
}

export default CustomerRequestsPage