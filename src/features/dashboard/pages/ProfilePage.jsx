
import { useEffect, useState } from 'react'
import { useAuth } from '../../../context/AuthContext'
import { UserRound, Save } from 'lucide-react'

function ProfilePage() {
  const { user, updateUser } = useAuth()

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
  })

  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
    })
  }, [user])

  const handleChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }))

    setMessage('')
    setError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!formData.name.trim() || !formData.email.trim()) {
      setError('Please fill in all fields.')
      setMessage('')
      return
    }

    updateUser({
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
    })

    setMessage('Your profile has been updated successfully!')
    setError('')
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">My Profile</h2>
        <p className="mt-1 text-sm text-slate-500">
          View and edit your basic account details.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-700">
            <UserRound size={28} />
          </div>

          <div>
            <h3 className="font-semibold text-slate-900">
              {user?.name || 'Customer'}
            </h3>
            <p className="text-sm text-slate-500">Customer Account</p>
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Full Name
            </label>

            <input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              required
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              required
            />
          </div>
        </div>

        {error && (
          <p className="mt-4 text-sm text-red-600">{error}</p>
        )}

        {message && (
          <p className="mt-4 text-sm text-emerald-700">{message}</p>
        )}

        <button
          type="submit"
          className="mt-6 flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800"
        >
          <Save size={17} />
          Save Changes
        </button>

        <p className="mt-4 text-xs text-slate-400">
          Profile changes are saved in this browser's demo session.
        </p>
      </form>
    </div>
  )
}

export default ProfilePage
