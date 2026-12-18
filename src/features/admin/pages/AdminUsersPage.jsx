import { useMemo, useState } from 'react'
import { Search, Users, UserCheck, UserX } from 'lucide-react'

import { useAdmin } from '../context/AdminContext'
import { useAuth } from '../../../context/AuthContext'
import AdminUserTable from '../components/AdminUserTable'

function AdminUsersPage() {
  const { users, updateUserStatus } = useAdmin()
  const { user: currentUser } = useAuth()

  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('ALL')

  const filteredUsers = useMemo(() => {
    return users.filter((item) => {
      const searchText = search.toLowerCase()

      const matchesSearch =
        item.name.toLowerCase().includes(searchText) ||
        item.email.toLowerCase().includes(searchText)

      const matchesRole =
        roleFilter === 'ALL' || item.role === roleFilter

      return matchesSearch && matchesRole
    })
  }, [users, search, roleFilter])

  const activeCount = users.filter(
    (item) => item.status === 'ACTIVE'
  ).length

  const disabledCount = users.filter(
    (item) => item.status === 'DISABLED'
  ).length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          User Management
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          View users and manage their account status.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Total Users</p>
            <Users className="text-blue-600" size={21} />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-slate-900">
            {users.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Active Users</p>
            <UserCheck className="text-emerald-600" size={21} />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-slate-900">
            {activeCount}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Disabled Users</p>
            <UserX className="text-red-600" size={21} />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-slate-900">
            {disabledCount}
          </h2>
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
            placeholder="Search by name or email..."
            className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
          />
        </div>

        <select
          value={roleFilter}
          onChange={(event) => setRoleFilter(event.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-teal-500"
        >
          <option value="ALL">All Roles</option>
          <option value="customer">Customer</option>
          <option value="pharmacy_owner">Pharmacy Owner</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <div>
        <p className="mb-3 text-sm text-slate-500">
          Showing {filteredUsers.length} of {users.length} users
        </p>

        <AdminUserTable
          users={filteredUsers}
          currentUser={currentUser}
          onUpdateStatus={updateUserStatus}
        />
      </div>
    </div>
  )
}

export default AdminUsersPage