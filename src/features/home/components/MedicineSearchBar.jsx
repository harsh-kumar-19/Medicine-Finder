
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, MapPin, ArrowRight } from 'lucide-react'

function MedicineSearchBar() {
  const [medicine, setMedicine] = useState('')
  const [location, setLocation] = useState('')

  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSearch(event) {
    event.preventDefault()

    if (!medicine.trim()) {
      setError('Please enter a medicine name.')
      return
    }

    setError('')

    const searchParams = new URLSearchParams({
      medicine: medicine.trim(),
      location: location.trim(),
    })

    navigate(`/search?${searchParams.toString()}`)
  }

  return (
    <form
      onSubmit={handleSearch}
      className="w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-3 shadow-lg shadow-slate-200/60"
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-[1.3fr_1fr_auto] md:items-center">

        {/* Medicine Input */}
        <div className="flex items-center gap-3 rounded-xl px-3 py-3">
          <Search size={21} className="shrink-0 text-teal-600" />

          <input
            type="text"
            value={medicine}
            onChange={(event) => setMedicine(event.target.value)}
            placeholder="Enter medicine name"
            aria-label="Medicine name"
            className="w-full min-w-0 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />
        </div>

        {/* Location Input */}
        <div className="flex items-center gap-3 rounded-xl border-t border-slate-100 px-3 py-3 md:border-l md:border-t-0">
          <MapPin size={21} className="shrink-0 text-teal-600" />

          <input
            type="text"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="Enter city or area"
            aria-label="Location"
            className="w-full min-w-0 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />
        </div>

        {/* Search Button */}
        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
        >
          Find Medicine
          <ArrowRight size={17} />
        </button>
      </div>

      {error && (
        <p className="px-3 pt-2 text-sm text-red-600">
          {error}
        </p>
      )}
    </form>
  )
}

export default MedicineSearchBar
