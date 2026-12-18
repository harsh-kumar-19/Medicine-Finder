
import { HeartPulse, Search, Store, ShieldCheck } from 'lucide-react'

const features = [
  {
    icon: Search,
    title: 'Easy Medicine Search',
    description: 'Search medicines by name, brand, form and location.',
  },
  {
    icon: Store,
    title: 'Pharmacy Connection',
    description: 'Find pharmacies and check their medicine availability.',
  },
  {
    icon: ShieldCheck,
    title: 'Availability Updates',
    description: 'Pharmacy owners can update medicine stock and prices.',
  },
]

function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-teal-700 px-4 py-20 text-center text-white">
        <HeartPulse size={48} className="mx-auto mb-5" />
        <h1 className="text-4xl font-bold">About MedicineFinder</h1>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-teal-50">
          Making medicine discovery easier by connecting customers
          with pharmacies and helping them find medicine availability.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold text-slate-900">
            Who We Are
          </h2>
          <p className="mt-5 leading-8 text-slate-600">
            MedicineFinder is a medicine availability platform designed
            to make it easier for people to search for medicines and
            discover nearby pharmacies. It also provides pharmacy owners
            with a platform to manage their medicine inventory, prices
            and customer requests.
          </p>
        </div>

        <h2 className="mt-16 text-center text-2xl font-bold text-slate-900">
          What We Offer
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon

            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Icon size={25} />
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-14 rounded-2xl bg-teal-50 p-8 text-center">
          <h2 className="text-2xl font-bold text-slate-900">
            Our Mission
          </h2>
          <p className="mx-auto mt-3 max-w-2xl leading-7 text-slate-600">
            Our mission is to simplify medicine discovery and improve
            communication between customers and local pharmacies.
          </p>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
