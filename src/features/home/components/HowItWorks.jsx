
import {
  Search,
  MapPin,
  PhoneCall,
  ArrowRight,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Search for Medicine',
    description:
      'Enter the name of the medicine you are looking for in our search bar.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Find Nearby Pharmacies',
    description:
      'Explore pharmacies in your selected area that may have your medicine.',
    icon: MapPin,
  },
  {
    number: '03',
    title: 'Confirm Availability',
    description:
      'Contact the pharmacy directly to confirm stock and availability.',
    icon: PhoneCall,
  },
]

function HowItWorks() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-teal-600">
            Simple Process
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            How It Works
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            Find the medicine you need through a simple and
            convenient three-step process.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon

            return (
              <div
                key={step.number}
                className="relative rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <Icon size={28} />
                  </div>

                  <span className="text-3xl font-bold text-slate-100">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-800">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <ArrowRight
                    size={20}
                    className="absolute -right-5 top-1/2 z-10 hidden -translate-y-1/2 text-teal-400 md:block"
                  />
                )}
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default HowItWorks
