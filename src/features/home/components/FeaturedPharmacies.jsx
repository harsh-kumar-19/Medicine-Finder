
import { MapPin, Phone, Star, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import Badge from '../../../components/common/Badge'
import { featuredPharmacies } from '../../../data/mock/homeData'

function FeaturedPharmacies() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-teal-600">
              Local Healthcare
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              Featured Pharmacies
            </h2>

            <p className="mt-3 text-slate-600">
              Explore sample pharmacy listings in your area.
            </p>
          </div>

          <Link
            to="/search"
            className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 transition hover:text-teal-800"
          >
            Explore Pharmacies
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Pharmacy Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredPharmacies.map((pharmacy) => (
            <div
              key={pharmacy.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-5 flex items-start justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <MapPin size={25} />
                </div>

                {pharmacy.verified ? (
                  <Badge variant="success">Verified</Badge>
                ) : (
                  <Badge variant="neutral">Sample Listing</Badge>
                )}
              </div>

              <h3 className="text-lg font-bold text-slate-800">
                {pharmacy.name}
              </h3>

              <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                <MapPin size={16} className="shrink-0 text-teal-600" />
                {pharmacy.area}
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <div className="flex items-center gap-1.5">
                  <Star size={17} className="fill-amber-400 text-amber-400" />
                  <span className="text-sm font-semibold text-slate-700">
                    {pharmacy.rating}
                  </span>
                </div>

                <span className="text-sm text-slate-500">
                  {pharmacy.distance} away
                </span>
              </div>

              <div className="mt-5 flex gap-3">
                <a
                  href={`tel:${pharmacy.phone}`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-teal-600 px-3 py-2.5 text-sm font-semibold text-teal-700 transition hover:bg-teal-50"
                >
                  <Phone size={16} />
                  Call
                </a>

                <Link
                  to={`/search?pharmacy=${encodeURIComponent(pharmacy.name)}`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-teal-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
                >
                  Explore
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs text-slate-500">
          Demonstration listings only. These pharmacies and contact
          details are fictional and have not been verified.
        </p>

      </div>
    </section>
  )
}

export default FeaturedPharmacies
