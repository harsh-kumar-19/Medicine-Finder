
import { X } from 'lucide-react'
import AdminStatusBadge from './AdminStatusBadge'

function AdminReportDetails({ report, onClose }) {
  if (!report) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-800">
            Report Details
          </h2>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-sm text-slate-500">Pharmacy Name</p>
            <p className="font-semibold text-slate-800">
              {report.pharmacyName}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Reported By</p>
            <p className="font-medium text-slate-800">
              {report.reportedBy}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Reason</p>
            <p className="rounded-lg bg-slate-50 p-3 text-slate-700">
              {report.reason}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Reported On</p>
            <p className="font-medium text-slate-800">
              {report.reportedOn}
            </p>
          </div>

          <div>
            <p className="mb-1 text-sm text-slate-500">Current Status</p>
            <AdminStatusBadge status={report.status} />
          </div>
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full rounded-lg bg-slate-900 px-4 py-2.5 font-medium text-white hover:bg-slate-800"
        >
          Close
        </button>
      </div>
    </div>
  )
}

export default AdminReportDetails
