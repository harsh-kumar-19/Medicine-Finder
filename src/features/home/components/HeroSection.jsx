
import {
  ShieldCheck,
  MapPin,
  HeartPulse,
  Plus,
} from 'lucide-react'

import MedicineSearchBar from './MedicineSearchBar'

function HeroSection() {
  return (
    <section className="overflow-hidden bg-gradient-to-b from-teal-50 to-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:px-8">

        {/* Left Content */}
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-white px-4 py-2 text-sm font-medium text-teal-700">
            <ShieldCheck size={17} />
            Find medicines with confidence
          </div>

          <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Find Your Medicines at{' '}
            <span className="text-teal-600">
              Nearby Pharmacies
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            Search for medicines and discover nearby pharmacies
            where they may be available. Save time and connect
            with local pharmacies conveniently.
          </p>

          {/* Search Component */}
          <div className="mt-9">
            <MedicineSearchBar />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
            <span className="flex items-center gap-2">
              <MapPin size={17} className="text-teal-600" />
              Nearby pharmacies
            </span>

            <span className="flex items-center gap-2">
              <ShieldCheck size={17} className="text-teal-600" />
              Convenient search
            </span>
          </div>
        </div>

        {/* Right Healthcare Visual */}
        <div className="relative mx-auto flex w-full max-w-md items-center justify-center py-8">
          <div className="absolute h-72 w-72 rounded-full bg-teal-100 sm:h-96 sm:w-96" />

          <div className="relative flex h-64 w-64 items-center justify-center rounded-[2rem] border border-teal-100 bg-white shadow-xl shadow-teal-900/10 sm:h-80 sm:w-80">
            <div className="flex h-36 w-36 items-center justify-center rounded-3xl bg-teal-600 text-white sm:h-44 sm:w-44">
              <HeartPulse size={100} strokeWidth={1.5} />
            </div>

            <div className="absolute -right-5 top-10 flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-3 shadow-lg sm:-right-12">
              <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                <ShieldCheck size={22} />
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-800">
                  Easy Search
                </p>
                <p className="text-xs text-slate-500">
                  Find nearby pharmacies
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-3 shadow-lg sm:-left-12">
              <div className="rounded-lg bg-teal-50 p-2 text-teal-600">
                <MapPin size={22} />
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-800">
                  Local Pharmacies
                </p>
                <p className="text-xs text-slate-500">
                  Explore your area
                </p>
              </div>
            </div>

            <Plus
              size={35}
              className="absolute -right-8 bottom-16 text-teal-500"
            />

            <Plus
              size={25}
              className="absolute -left-8 top-12 text-teal-400"
            />
          </div>
        </div>

      </div>
    </section>
  )
}

export default HeroSection
