import { useState } from 'react'
import { Eye, Check, X } from 'lucide-react'
import AdminStatusBadge from './AdminStatusBadge'

function AdminPharmacyTable({
  pharmacies,
  onApprove,
  onReject,
}) {
  const [selectedPharmacy, setSelectedPharmacy] = useState(null)

  const handleApprove = (pharmacy) => {
    const confirmed = window.confirm(
      `Are you sure you want to approve ${pharmacy.name}?`
    )

    if (confirmed) {
      onApprove(pharmacy.id)
    }
  }

  const handleReject = (pharmacy) => {
    const confirmed = window.confirm(
      `Are you sure you want to reject ${pharmacy.name}?`
    )

    if (confirmed) {
      onReject(pharmacy.id)
    }
  }

  if (pharmacies.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white py-12 text-center">
        <p className="font-medium text-slate-600">
          No pharmacies found.
        </p>
        <p className="mt-1 text-sm text-slate-400">
          Try changing your search or status filter.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left">
          <thead className="bg-slate-50">
            <tr className="text-xs uppercase tracking-wider text-slate-500">
              <th className="px-5 py-4 font-semibold">Pharmacy</th>
              <th className="px-5 py-4 font-semibold">Owner</th>
              <th className="px-5 py-4 font-semibold">Registered On</th>
              <th className="px-5 py-4 font-semibold">Status</th>
              <th className="px-5 py-4 font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {pharmacies.map((pharmacy) => (
              <tr key={pharmacy.id} className="hover:bg-slate-50">
                <td className="px-5 py-4">
                  <p className="font-semibold text-slate-800">
                    {pharmacy.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {pharmacy.address}
                  </p>
                </td>

                <td className="px-5 py-4">
                  <p className="text-sm font-medium text-slate-700">
                    {pharmacy.ownerName}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {pharmacy.email}
                  </p>
                </td>

                <td className="px-5 py-4 text-sm text-slate-600">
                  {pharmacy.registeredOn}
                </td>

                <td className="px-5 py-4">
                  <AdminStatusBadge status={pharmacy.status} />
                </td>

                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      title="View details"
                      onClick={() => setSelectedPharmacy(pharmacy)}
                      className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                    >
                      <Eye size={17} />
                    </button>

                    {pharmacy.status !== 'APPROVED' && (
                      <button
                        type="button"
                        title="Approve pharmacy"
                        onClick={() => handleApprove(pharmacy)}
                        className="rounded-lg bg-emerald-50 p-2 text-emerald-600 hover:bg-emerald-100"
                      >
                        <Check size={17} />
                      </button>
                    )}

                    {pharmacy.status !== 'REJECTED' && (
                      <button
                        type="button"
                        title="Reject pharmacy"
                        onClick={() => handleReject(pharmacy)}
                        className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                      >
                        <X size={17} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedPharmacy && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Pharmacy Details
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Registration information
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPharmacy(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Pharmacy Name
                </p>
                <p className="mt-1 font-semibold text-slate-800">
                  {selectedPharmacy.name}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-slate-500">
                  Owner Name
                </p>
                <p className="mt-1 font-semibold text-slate-800">
                  {selectedPharmacy.ownerName}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-slate-500">
                  Email
                </p>
                <p className="mt-1 text-sm text-slate-700">
                  {selectedPharmacy.email}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-slate-500">
                  Phone
                </p>
                <p className="mt-1 text-sm text-slate-700">
                  {selectedPharmacy.phone}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-slate-500">
                  Address
                </p>
                <p className="mt-1 text-sm text-slate-700">
                  {selectedPharmacy.address}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-slate-500">
                  Registration Status
                </p>
                <div className="mt-2">
                  <AdminStatusBadge status={selectedPharmacy.status} />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedPharmacy(null)}
              className="mt-6 w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminPharmacyTable