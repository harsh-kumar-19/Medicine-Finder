
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserPlus } from 'lucide-react'

import { useAuth } from '../../../context/AuthContext'
import RegisterForm from '../components/RegisterForm'

function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')

  const handleRegister = (formData) => {
    setError('')

    const result = register({
      name: formData.name,
      email: formData.email,
      role: formData.role,
    })

    if (!result.success) {
      setError(result.message || 'Registration failed.')
      return
    }

    const dashboardRoutes = {
      customer: '/user/dashboard',
      pharmacy_owner: '/pharmacy/dashboard',
    }

    const destination = dashboardRoutes[result.user.role]

    if (!destination) {
      setError('Unable to determine your dashboard.')
      return
    }

    navigate(destination)
  }

  return (
    <div className="min-h-[75vh] bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow-lg sm:p-10">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-700">
            <UserPlus size={28} />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-slate-900">
            Create Your Account
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Register to use the Medicine Availability Finder demo.
          </p>
        </div>

        <div className="mt-8">
          <RegisterForm onSubmit={handleRegister} error={error} />
        </div>

        <p className="mt-6 text-center text-xs leading-5 text-slate-500">
          Demo only: registration creates a temporary frontend session.
          No password or permanent account is stored.
        </p>

        <p className="mt-4 text-center text-sm">
          <Link to="/" className="text-teal-700 hover:underline">
            Back to Home
          </Link>
        </p>
      </div>
    </div>
  )
}

export default RegisterPage
