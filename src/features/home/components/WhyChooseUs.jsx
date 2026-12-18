
import {
  Search,
  MapPin,
  RefreshCw,
  PhoneCall,
} from 'lucide-react'

const benefits = [
  {
    id: 1,
    title: 'Easy Medicine Search',
    description:
      'Search for medicines by entering their name and find relevant pharmacy listings.',
    icon: Search,
  },
  {
    id: 2,
    title: 'Nearby Pharmacy Information',
    description:
      'Explore pharmacy locations and available contact information in your selected area.',
    icon: MapPin,
  },
  {
    id: 3,
    title: 'Availability Updates',
    description:
      'View reported stock information and check when pharmacy availability was last updated.',
    icon: RefreshCw,
  },
  {
    id: 4,
    title: 'Convenient Pharmacy Contact',
    description:
      'Contact pharmacies directly to confirm medicine stock before visiting.',
    icon: PhoneCall,
  },
]

function WhyChooseUs() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-teal-600">
            Why MedicineFinder
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Making Medicine Discovery Easier
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            A convenient way to explore local pharmacies and
            find information about the medicines you need.
          </p>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon

            return (
              <div
                key={benefit.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-teal-200 hover:shadow-md"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Icon size={24} />
                </div>

                <h3 className="text-lg font-bold text-slate-800">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {benefit.description}
                </p>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default WhyChooseUs
