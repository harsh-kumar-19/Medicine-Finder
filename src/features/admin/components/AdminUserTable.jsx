import { useState } from 'react'
import { UserRound, ShieldCheck, ShieldOff } from 'lucide-react'

function AdminUserTable({ users, currentUser, onUpdateStatus }) {
  const [selectedUser, setSelectedUser] = useState(null)

  const handleStatusChange = (user) => {
    const newStatus = user.status === 'DISABLED' ? 'ACTIVE' : 'DISABLED'

    const action = newStatus === 'ACTIVE' ? 'enable' : 'disable'

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${user.name}'s account?`
    )

    if (confirmed) {
      onUpdateStatus(user.id, newStatus)
    }
  }

  if (users.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white py-12 text-center">
        <p className="font-medium text-slate-600">No users found.</p>
        <p className="mt-1 text-sm text-slate-400">
          Try changing your search or role filter.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[750px] text-left">
          <thead className="bg-slate-50">
            <tr className="text-xs uppercase tracking-wider text-slate-500">
              <th className="px-5 py-4 font-semibold">User</th>
              <th className="px-5 py-4 font-semibold">Role</th>
              <th className="px-5 py-4 font-semibold">Status</th>
              <th className="px-5 py-4 font-semibold">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {users.map((user) => {
              const isCurrentUser = currentUser?.id === user.id

              return (
                <tr key={user.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-full bg-slate-100 p-2 text-slate-600">
                        <UserRound size={19} />
                      </div>

                      <div>
                        <p className="font-semibold text-slate-800">
                          {user.name}
                          {isCurrentUser && (
                            <span className="ml-2 text-xs text-teal-600">
                              (You)
                            </span>
                          )}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold capitalize text-blue-700">
                      {user.role.replace('_', ' ')}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        user.status === 'ACTIVE'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {user.status === 'ACTIVE' ? 'Active' : 'Disabled'}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    {isCurrentUser ? (
                      <span className="text-xs text-slate-400">
                        Current account
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleStatusChange(user)}
                        className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold ${
                          user.status === 'ACTIVE'
                            ? 'bg-red-50 text-red-600 hover:bg-red-100'
                            : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                        }`}
                      >
                        {user.status === 'ACTIVE' ? (
                          <>
                            <ShieldOff size={15} />
                            Disable
                          </>
                        ) : (
                          <>
                            <ShieldCheck size={15} />
                            Enable
                          </>
                        )}
                      </button>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminUserTable