
import { Pill, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { popularMedicines } from '../../../data/mock/homeData'

function PopularMedicines() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mb-10 text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-teal-600">
            Medicine Directory
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            Popular Medicines
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-slate-600">
            Browse some commonly searched medicines and explore
            nearby pharmacy listings.
          </p>
        </div>

        {/* Medicine Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {popularMedicines.map((medicine) => (
            <div
              key={medicine.id}
              className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-teal-200 hover:shadow-lg"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition group-hover:bg-teal-600 group-hover:text-white">
                <Pill size={27} />
              </div>

              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                {medicine.category}
              </span>

              <h3 className="mt-4 text-lg font-bold text-slate-800">
                {medicine.name}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {medicine.brand}
              </p>

              <p className="mt-3 text-sm font-medium text-teal-700">
                {medicine.strength}
              </p>

              <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600">
                {medicine.description}
              </p>

              <Link
                to={`/search?medicine=${encodeURIComponent(medicine.name)}`}
                className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-teal-700 transition hover:text-teal-800"
              >
                Find Medicine
                <ArrowRight
                  size={17}
                  className="transition group-hover:translate-x-1"
                />
              </Link>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Sample medicine information for demonstration purposes only.
          Always consult a qualified healthcare professional.
        </p>

      </div>
    </section>
  )
}

export default PopularMedicines
