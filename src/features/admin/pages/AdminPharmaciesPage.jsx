import { useMemo, useState } from 'react'
import { Search, Store } from 'lucide-react'

import { useAdmin } from '../context/AdminContext'
import AdminPharmacyTable from '../components/AdminPharmacyTable'

function AdminPharmaciesPage() {
  const { pharmacies, updatePharmacyStatus } = useAdmin()

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')

  const filteredPharmacies = useMemo(() => {
    return pharmacies.filter((pharmacy) => {
      const searchText = search.toLowerCase()

      const matchesSearch =
        pharmacy.name.toLowerCase().includes(searchText) ||
        pharmacy.ownerName.toLowerCase().includes(searchText) ||
        pharmacy.email.toLowerCase().includes(searchText)

      const matchesStatus =
        statusFilter === 'ALL' ||
        pharmacy.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [pharmacies, search, statusFilter])

  const pendingCount = pharmacies.filter(
    (pharmacy) => pharmacy.status === 'PENDING'
  ).length

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Pharmacy Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage pharmacy registrations and approvals.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-700">
          <Store size={18} />
          {pendingCount} Pending Approvals
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={19}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search pharmacy, owner or email..."
            className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-teal-500"
        >
          <option value="ALL">All Pharmacies</option>
          <option value="PENDING">Pending</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
        </select>
      </div>

      <div>
        <p className="mb-3 text-sm text-slate-500">
          Showing {filteredPharmacies.length} of {pharmacies.length} pharmacies
        </p>

        <AdminPharmacyTable
          pharmacies={filteredPharmacies}
          onApprove={(id) => updatePharmacyStatus(id, 'APPROVED')}
          onReject={(id) => updatePharmacyStatus(id, 'REJECTED')}
        />
      </div>
    </div>
  )
}

export default AdminPharmaciesPage