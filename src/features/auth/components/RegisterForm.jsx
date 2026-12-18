
import { useState } from 'react'
import { Link } from 'react-router-dom'

function RegisterForm({ onSubmit, error }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'customer',
  })

  const [validationError, setValidationError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setValidationError('')

    const name = formData.name.trim()
    const email = formData.email.trim()
    const password = formData.password

    if (!name || !email || !password.trim()) {
      setValidationError('Please fill in all fields.')
      return
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setValidationError('Please enter a valid email address.')
      return
    }

    if (password.trim().length < 6) {
      setValidationError('Password must contain at least 6 characters.')
      return
    }

    if (!['customer', 'pharmacy_owner'].includes(formData.role)) {
      setValidationError('Please select a valid role.')
      return
    }

    onSubmit({
      name,
      email,
      password,
      role: formData.role,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Full Name
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
          required
          className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-600"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Email Address
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="you@example.com"
          required
          className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-600"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Password
        </label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="At least 6 characters"
          required
          className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-600"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Register As
        </label>
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-teal-600"
        >
          <option value="customer">Customer</option>
          <option value="pharmacy_owner">Pharmacy Owner</option>
        </select>
      </div>

      {(validationError || error) && (
        <p className="text-sm text-red-600">
          {validationError || error}
        </p>
      )}

      <button
        type="submit"
        className="w-full rounded-lg bg-teal-600 py-3 font-semibold text-white transition hover:bg-teal-700"
      >
        Create Account
      </button>

      <p className="text-center text-sm text-slate-600">
        Already registered?{' '}
        <Link to="/login" className="font-semibold text-teal-700 hover:underline">
          Login
        </Link>
      </p>
    </form>
  )
}

export default RegisterForm
