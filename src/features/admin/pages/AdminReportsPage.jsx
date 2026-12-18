
import { useMemo, useState } from 'react'
import { FileWarning, Clock, CheckCircle, XCircle } from 'lucide-react'
import { useAdmin } from '../context/AdminContext'
import AdminReportTable from '../components/AdminReportTable'
import AdminReportDetails from '../components/AdminReportDetails'

function AdminReportsPage() {
  const { reports, updateReportStatus } = useAdmin()

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [selectedReport, setSelectedReport] = useState(null)

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const searchText = search.toLowerCase()

      const matchesSearch =
        report.pharmacyName.toLowerCase().includes(searchText) ||
        report.reportedBy.toLowerCase().includes(searchText) ||
        report.reason.toLowerCase().includes(searchText)

      const matchesStatus =
        statusFilter === 'ALL' || report.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [reports, search, statusFilter])

  const pendingCount = reports.filter(
    (report) => report.status === 'PENDING'
  ).length

  const resolvedCount = reports.filter(
    (report) => report.status === 'RESOLVED'
  ).length

  const rejectedCount = reports.filter(
    (report) => report.status === 'REJECTED'
  ).length

  const statCards = [
    {
      title: 'Total Reports',
      value: reports.length,
      icon: FileWarning,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Pending Reports',
      value: pendingCount,
      icon: Clock,
      color: 'bg-amber-50 text-amber-600',
    },
    {
      title: 'Resolved Reports',
      value: resolvedCount,
      icon: CheckCircle,
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      title: 'Rejected Reports',
      value: rejectedCount,
      icon: XCircle,
      color: 'bg-red-50 text-red-600',
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Reports Management
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Review and manage reported pharmacy listings.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon

          return (
            <div
              key={card.title}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    {card.title}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-800">
                    {card.value}
                  </h2>
                </div>

                <div className={`rounded-lg p-3 ${card.color}`}>
                  <Icon size={22} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search pharmacy, reporter or reason..."
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
          />

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="ALL">All Status</option>
            <option value="PENDING">Pending</option>
            <option value="RESOLVED">Resolved</option>
            <option value="REJECTED">Rejected</option>
          </select>
        </div>
      </div>

      <AdminReportTable
        reports={filteredReports}
        onView={setSelectedReport}
        onUpdateStatus={updateReportStatus}
      />

      {selectedReport && (
        <AdminReportDetails
          report={selectedReport}
          onClose={() => setSelectedReport(null)}
        />
      )}
    </div>
  )
}

export default AdminReportsPage
