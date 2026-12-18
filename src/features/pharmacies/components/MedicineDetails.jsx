import { Pill, Package, Tag, FileText, MapPin } from 'lucide-react'

import AvailabilityBadge from './AvailabilityBadge'
import PharmacyList from '../../pharmacies/components/PharmacyList'

function MedicineDetails({ medicine, pharmacies }) {
  if (!medicine) {
    return null
  }

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
            <Pill size={34} />
          </div>

          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                {medicine.name}
              </h1>

              <AvailabilityBadge status={medicine.availability} />
            </div>

            <p className="mt-2 text-sm text-slate-500">
              {medicine.brandName || 'Brand information unavailable'}
            </p>

            <p className="mt-1 text-sm text-slate-600">
              Generic Name: {medicine.genericName || 'Not specified'}
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 border-t border-slate-100 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-start gap-3">
            <Tag size={19} className="mt-1 text-teal-600" />
            <div>
              <p className="text-xs text-slate-500">Strength</p>
              <p className="mt-1 font-semibold text-slate-800">
                {medicine.strength || 'Not specified'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Pill size={19} className="mt-1 text-teal-600" />
            <div>
              <p className="text-xs text-slate-500">Medicine Form</p>
              <p className="mt-1 font-semibold text-slate-800">
                {medicine.form || 'Not specified'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Package size={19} className="mt-1 text-teal-600" />
            <div>
              <p className="text-xs text-slate-500">Pack Size</p>
              <p className="mt-1 font-semibold text-slate-800">
                {medicine.packSize || 'Not specified'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin size={19} className="mt-1 text-teal-600" />
            <div>
              <p className="text-xs text-slate-500">Location</p>
              <p className="mt-1 font-semibold text-slate-800">
                {medicine.location || 'Multiple locations'}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-7 border-t border-slate-100 pt-6">
          <div className="flex items-center gap-2">
            <FileText size={19} className="text-teal-600" />
            <h2 className="font-semibold text-slate-800">
              Description
            </h2>
          </div>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            {medicine.description ||
              'No additional description is available for this medicine.'}
          </p>

          <p className="mt-4 text-xs text-slate-500">
            Medicine information last updated:{' '}
            {medicine.lastUpdated
              ? new Date(medicine.lastUpdated).toLocaleString()
              : 'Not available'}
          </p>
        </div>
      </section>

      <section>
        <div className="mb-5">
          <h2 className="text-xl font-bold text-slate-900">
            Nearby Pharmacy Listings
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Pharmacies where this medicine is listed in our sample data.
          </p>
        </div>

        <PharmacyList pharmacies={pharmacies} />
      </section>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm leading-6 text-amber-800">
          Please confirm medicine stock, price and availability
          directly with the pharmacy before visiting. Availability
          information may change.
        </p>
      </div>
    </div>
  )
}

export default MedicineDetails