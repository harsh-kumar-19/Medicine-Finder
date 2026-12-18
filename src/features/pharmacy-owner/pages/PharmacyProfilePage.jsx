import { useState } from 'react'
import { Save, Store, MapPin, Phone, Clock, FileText } from 'lucide-react'
import { usePharmacyProfile } from '../context/PharmacyProfileContext'

function PharmacyProfilePage() {
  const { profile, updateProfile } = usePharmacyProfile()

  const [formData, setFormData] = useState({ ...profile })
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((current) => ({
      ...current,
      [name]: value,
    }))

    setMessage('')
    setError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (
      !formData.name.trim() ||
      !formData.address.trim() ||
      !formData.contact.trim() ||
      !formData.openingTime ||
      !formData.closingTime ||
      !formData.workingDays.trim() ||
      !formData.description.trim()
    ) {
      setError('Please fill in all fields.')
      return
    }

    if (!/^\+?[0-9]{10,15}$/.test(formData.contact.trim())) {
      setError('Please enter a valid contact number.')
      return
    }

    updateProfile(formData)
    setMessage('Pharmacy profile updated successfully!')
    setError('')
  }

  const sections = [
    {
      title: 'Basic Information',
      description: 'Your pharmacy name and contact details.',
      icon: Store,
    },
    {
      title: 'Location Information',
      description: 'Where customers can find your pharmacy.',
      icon: MapPin,
    },
    {
      title: 'Business Hours',
      description: 'Set your pharmacy opening and closing times.',
      icon: Clock,
    },
    {
      title: 'About Pharmacy',
      description: 'Tell customers about your pharmacy.',
      icon: FileText,
    },
  ]

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">
          Manage Pharmacy Profile
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Keep your pharmacy information accurate and up to date.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
              <Store size={22} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">
                Basic Information
              </h3>
              <p className="text-sm text-slate-500">
                Pharmacy name and contact details.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">
                Pharmacy Name
              </label>
              <input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter pharmacy name"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="contact" className="mb-2 block text-sm font-medium text-slate-700">
                Contact Number
              </label>
              <div className="relative">
                <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="contact"
                  name="contact"
                  type="tel"
                  value={formData.contact}
                  onChange={handleChange}
                  placeholder="Enter contact number"
                  className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
              <MapPin size={22} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">
                Location Information
              </h3>
              <p className="text-sm text-slate-500">
                Your complete pharmacy address.
              </p>
            </div>
          </div>

          <label htmlFor="address" className="mb-2 block text-sm font-medium text-slate-700">
            Pharmacy Address
          </label>
          <textarea
            id="address"
            name="address"
            rows={3}
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter complete pharmacy address"
            className="w-full resize-y rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          />
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-amber-50 p-3 text-amber-700">
              <Clock size={22} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">
                Business Hours
              </h3>
              <p className="text-sm text-slate-500">
                Your pharmacy operating schedule.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="openingTime" className="mb-2 block text-sm font-medium text-slate-700">
                Opening Time
              </label>
              <input
                id="openingTime"
                name="openingTime"
                type="time"
                value={formData.openingTime}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </div>

            <div>
              <label htmlFor="closingTime" className="mb-2 block text-sm font-medium text-slate-700">
                Closing Time
              </label>
              <input
                id="closingTime"
                name="closingTime"
                type="time"
                value={formData.closingTime}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="workingDays" className="mb-2 block text-sm font-medium text-slate-700">
                Working Days
              </label>
              <input
                id="workingDays"
                name="workingDays"
                value={formData.workingDays}
                onChange={handleChange}
                placeholder="Example: Monday - Sunday"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-purple-50 p-3 text-purple-700">
              <FileText size={22} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">
                About Pharmacy
              </h3>
              <p className="text-sm text-slate-500">
                A short description of your pharmacy.
              </p>
            </div>
          </div>

          <label htmlFor="description" className="mb-2 block text-sm font-medium text-slate-700">
            Pharmacy Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            value={formData.description}
            onChange={handleChange}
            placeholder="Write something about your pharmacy..."
            className="w-full resize-y rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          />
        </section>

        {error && (
          <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        {message && (
          <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">
            {message}
          </p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 rounded-xl bg-teal-700 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-teal-800"
          >
            <Save size={18} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  )
}

export default PharmacyProfilePage