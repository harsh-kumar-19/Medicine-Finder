import { MapPin, Clock, IndianRupee, Pill } from 'lucide-react'

import Badge from '../../../components/common/Badge'

function MedicineCard({ medicine, onViewDetails }) {
  const isAvailable = medicine.availability === 'available'

  const updatedTime = new Date(medicine.lastUpdated).toLocaleString(
    'en-IN',
    {
      day: 'numeric',
      month: 'short',
      hour: 'numeric',
      minute: '2-digit',
    }
  )

  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
          <Pill size={25} />
        </div>

        <Badge variant={isAvailable ? 'success' : 'danger'}>
          {isAvailable ? 'Available' : 'Out of Stock'}
        </Badge>
      </div>

      <div className="mt-5">
        <h3 className="text-lg font-bold text-slate-900">
          {medicine.name}
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          Brand: {medicine.brandName}
        </p>

        <p className="mt-1 text-sm text-slate-500">
          Generic: {medicine.genericName}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700">
          {medicine.strength}
        </span>

        <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700">
          {medicine.form}
        </span>
      </div>

      <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <MapPin size={16} className="text-teal-600" />
          {medicine.location}
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-600">
          <IndianRupee size={16} className="text-teal-600" />
          {medicine.price !== null
            ? `₹${medicine.price}`
            : 'Price not available'}
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Clock size={15} />
          Updated: {updatedTime}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onViewDetails?.(medicine)}
        className="mt-5 w-full rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
      >
        View Details
      </button>
    </div>
  )
}

export default MedicineCard