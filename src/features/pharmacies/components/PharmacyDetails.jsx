import { useState } from 'react'
import {
  MapPin,
  Phone,
  ShieldCheck,
  Search,
  Store,
  Navigation,
} from 'lucide-react'

import PharmacyTiming from './PharmacyTiming'
import AvailabilityBadge from '../../medicines/components/AvailabilityBadge'

function PharmacyDetails({ pharmacy, inventory }) {
  const [searchQuery, setSearchQuery] = useState('')

  if (!pharmacy) {
    return null
  }

  const filteredInventory = inventory.filter((medicine) => {
    const searchTerm = searchQuery.trim().toLowerCase()

    if (!searchTerm) {
      return true
    }

    return [
      medicine.name,
      medicine.genericName,
      medicine.brandName,
    ].some((value) =>
      value?.toLowerCase().includes(searchTerm)
    )
  })

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${pharmacy.address}, ${pharmacy.city}`
  )}`

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <Store size={28} />
              </div>

              <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                {pharmacy.name}
              </h1>
            </div>

            <div className="mt-4 flex items-center gap-2">
              {pharmacy.verified ? (
                <>
                  <ShieldCheck size={18} className="text-emerald-600" />
                  <span className="text-sm font-semibold text-emerald-700">
                    Verified Pharmacy
                  </span>
                </>
              ) : (
                <span className="text-sm font-medium text-slate-500">
                  Verification pending
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${pharmacy.phone}`}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
            >
              <Phone size={17} />
              Call Pharmacy
            </a>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Navigation size={17} />
              Get Directions
            </a>
          </div>
        </div>

        <div className="mt-7 border-t border-slate-100 pt-6">
          <div className="flex items-start gap-3">
            <MapPin size={19} className="mt-1 shrink-0 text-teal-600" />

            <div>
              <p className="text-sm font-medium text-slate-700">
                Pharmacy Address
              </p>

              <p className="mt-1 text-sm leading-6 text-slate-500">
                {pharmacy.address}, {pharmacy.city}
              </p>
            </div>
          </div>

          <div className="mt-5">
            <PharmacyTiming
              openingTime={pharmacy.openingTime}
              closingTime={pharmacy.closingTime}
              workingDays={pharmacy.workingDays}
            />
          </div>
        </div>
      </section>

      <section>
        <div className="mb-5">
          <h2 className="text-xl font-bold text-slate-900">
            Medicine Inventory
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Search medicines listed by this pharmacy.
          </p>
        </div>

        <div className="mb-5 flex items-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-3 focus-within:border-teal-600 focus-within:ring-2 focus-within:ring-teal-100">
          <Search size={20} className="text-slate-400" />

          <input
            type="text"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search by medicine, brand or generic name..."
            aria-label="Search pharmacy inventory"
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
        </div>

        {filteredInventory.length > 0 ? (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            {filteredInventory.map((medicine) => (
              <div
                key={medicine.id}
                className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 last:border-b-0 sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="font-semibold text-slate-800">
                    {medicine.name}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {medicine.brandName} · {medicine.strength} · {medicine.form}
                  </p>

                  <p className="mt-2 text-xs text-slate-400">
                    Updated: {new Date(medicine.lastUpdated).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="text-right">
                    <p className="font-bold text-slate-800">
                      {medicine.availability === 'available' &&
                      medicine.price > 0
                        ? `₹${medicine.price}`
                        : 'Price unavailable'}
                    </p>
                  </div>

                  <AvailabilityBadge status={medicine.availability} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white px-5 py-10 text-center">
            <Search size={30} className="mx-auto text-slate-400" />

            <p className="mt-3 font-semibold text-slate-800">
              No medicines found
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Try searching with another medicine name.
            </p>
          </div>
        )}
      </section>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm leading-6 text-amber-800">
          Please call the pharmacy to confirm stock and price
          before visiting. Inventory information is sample data
          and may not reflect actual availability.
        </p>
      </div>
    </div>
  )
}

export default PharmacyDetails