
import { Eye, CheckCircle, XCircle } from 'lucide-react'
import AdminStatusBadge from './AdminStatusBadge'

function AdminReportTable({
  reports,
  onView,
  onUpdateStatus,
}) {
  function handleStatusChange(report, status) {
    const action = status === 'RESOLVED' ? 'resolve' : 'reject'

    const confirmed = window.confirm(
      `Are you sure you want to ${action} this report?`
    )

    if (confirmed) {
      onUpdateStatus(report.id, status)
    }
  }

  if (reports.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <p className="font-medium text-slate-600">
          No reports found.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left">
          <thead className="bg-slate-50 text-sm text-slate-600">
            <tr>
              <th className="px-5 py-4">Pharmacy</th>
              <th className="px-5 py-4">Reported By</th>
              <th className="px-5 py-4">Reason</th>
              <th className="px-5 py-4">Date</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {reports.map((report) => (
              <tr key={report.id} className="text-sm">
                <td className="px-5 py-4 font-semibold text-slate-800">
                  {report.pharmacyName}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {report.reportedBy}
                </td>

                <td className="max-w-[220px] px-5 py-4 text-slate-600">
                  {report.reason}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {report.reportedOn}
                </td>

                <td className="px-5 py-4">
                  <AdminStatusBadge status={report.status} />
                </td>

                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onView(report)}
                      title="View details"
                      className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                    >
                      <Eye size={18} />
                    </button>

                    {report.status === 'PENDING' && (
                      <>
                        <button
                          onClick={() =>
                            handleStatusChange(report, 'RESOLVED')
                          }
                          title="Resolve report"
                          className="rounded-lg p-2 text-emerald-600 hover:bg-emerald-50"
                        >
                          <CheckCircle size={18} />
                        </button>

                        <button
                          onClick={() =>
                            handleStatusChange(report, 'REJECTED')
                          }
                          title="Reject report"
                          className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                        >
                          <XCircle size={18} />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminReportTable
