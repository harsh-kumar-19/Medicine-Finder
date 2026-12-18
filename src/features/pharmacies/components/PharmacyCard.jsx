
import { Link } from 'react-router-dom'
import { MapPin, Phone, ArrowRight } from 'lucide-react'

import AvailabilityBadge from '../../medicines/components/AvailabilityBadge'

function PharmacyCard({ pharmacy }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-teal-200 hover:shadow-md">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <h3 className="text-lg font-bold text-slate-800">
            {pharmacy.name}
          </h3>

          <p className="mt-2 flex items-start gap-2 text-sm text-slate-500">
            <MapPin size={16} className="mt-0.5 shrink-0 text-teal-600" />
            {[pharmacy.address, pharmacy.city].filter(Boolean).join(', ')}
          </p>
        </div>

        <AvailabilityBadge status={pharmacy.medicineAvailability} />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2">
        <div>
          <p className="text-xs text-slate-500">Medicine Price</p>

          <p className="mt-1 text-lg font-bold text-slate-800">
            {pharmacy.medicineAvailability === 'available' &&
            pharmacy.medicinePrice > 0
              ? `₹${pharmacy.medicinePrice}`
              : 'Not available'}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">Last Updated</p>

          <p className="mt-1 text-sm font-medium text-slate-700">
            {pharmacy.medicineLastUpdated
              ? new Date(pharmacy.medicineLastUpdated).toLocaleString()
              : 'Not available'}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={`tel:${pharmacy.phone}`}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-teal-600 px-4 py-2.5 text-sm font-semibold text-teal-700 transition hover:bg-teal-50"
        >
          <Phone size={16} />
          Call
        </a>

        <Link
          to={`/pharmacies/${pharmacy.id}`}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
        >
          View Pharmacy
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  )
}

export default PharmacyCard
