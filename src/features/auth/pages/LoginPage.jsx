
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'

import { useAuth } from '../../../context/AuthContext'
import LoginForm from '../components/LoginForm'

function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')

  const handleLogin = ({ email, password }) => {
    setError('')

    const result = login(email, password)

    if (!result.success) {
      setError(result.message)
      return
    }

    const dashboardRoutes = {
      customer: '/user/dashboard',
      pharmacy_owner: '/pharmacy/dashboard',
      admin: '/admin/dashboard',
    }

    navigate(dashboardRoutes[result.user.role])
  }

  return (
    <div className="min-h-[75vh] bg-slate-50 px-4 py-12">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-2xl bg-white shadow-lg md:grid-cols-2">
        <div className="bg-teal-700 p-8 text-white sm:p-10">
          <ShieldCheck size={42} />

          <h1 className="mt-6 text-3xl font-bold">
            Welcome Back
          </h1>

          <p className="mt-3 leading-7 text-teal-50">
            Login to find medicines, check pharmacy availability
            and manage your requests.
          </p>

          <div className="mt-10 rounded-xl bg-white/10 p-5">
            <h2 className="font-semibold">Demo Login Accounts</h2>

            <div className="mt-4 space-y-4 text-sm">
              <div>
                <p className="font-semibold">Customer</p>
                <p>customer@demo.com</p>
                <p>Password: customer123</p>
              </div>

              <div>
                <p className="font-semibold">Pharmacy Owner</p>
                <p>owner@demo.com</p>
                <p>Password: owner123</p>
              </div>

              <div>
                <p className="font-semibold">Admin</p>
                <p>admin@demo.com</p>
                <p>Password: admin123</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 sm:p-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Login to your account
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Enter your demo account details below.
          </p>

          <div className="mt-8">
            <LoginForm onSubmit={handleLogin} error={error} />
          </div>

          <p className="mt-6 text-center text-xs leading-5 text-slate-500">
            This is frontend-only demo authentication.
            It is not secure for real accounts or production use.
          </p>

          <p className="mt-4 text-center text-sm">
            <Link to="/" className="text-teal-700 hover:underline">
              Back to Home
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
