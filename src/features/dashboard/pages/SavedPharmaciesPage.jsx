
import { Link } from 'react-router-dom'
import { MapPin, Phone, ArrowRight, Heart } from 'lucide-react'
import { usePharmacyProfile } from '../../pharmacy-owner/context/PharmacyProfileContext'

const savedPharmacies = [
  {
    id: 1,
    name: 'City Care Pharmacy',
    address: 'Clock Tower, Dehradun',
    phone: '+919000000001',
    verified: true,
  },
  {
    id: 2,
    name: 'HealthPlus Medical Store',
    address: 'Rajpur Road, Dehradun',
    phone: '+919000000002',
    verified: true,
  },
  {
    id: 3,
    name: 'WellCare Pharmacy',
    address: 'Paltan Bazaar, Dehradun',
    phone: '+919000000003',
    verified: false,
  },
]

function SavedPharmaciesPage() {
  const { profile } = usePharmacyProfile()

  const pharmacies = savedPharmacies.map((pharmacy) => {
    if (Number(pharmacy.id) === Number(profile.id)) {
      return {
        ...pharmacy,
        name: profile.name,
        address: profile.address,
        phone: profile.contact,
      }
    }

    return pharmacy
  })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Saved Pharmacies</h2>
        <p className="mt-1 text-sm text-slate-500">
          Your favourite pharmacies in one place.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {pharmacies.map((pharmacy) => (
          <div
            key={pharmacy.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-slate-900">
                  {pharmacy.name}
                </h3>
                {pharmacy.verified && (
                  <span className="mt-2 inline-block rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                    Verified
                  </span>
                )}
              </div>
              <Heart size={20} className="shrink-0 fill-rose-500 text-rose-500" />
            </div>

            <p className="mt-4 flex items-center gap-2 text-sm text-slate-500">
              <MapPin size={16} />
              {pharmacy.address}
            </p>

            <a
              href={`tel:${pharmacy.phone}`}
              className="mt-3 flex items-center gap-2 text-sm text-slate-500 hover:text-teal-700"
            >
              <Phone size={16} />
              {pharmacy.phone}
            </a>

            <Link
              to={`/pharmacies/${pharmacy.id}`}
              className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-teal-700 hover:text-teal-800"
            >
              View Pharmacy
              <ArrowRight size={16} />
            </Link>
          </div>
        ))}
      </div>

      <p className="text-xs text-slate-400">
        Demo data: saved pharmacies are sample listings and are not actually saved to an account.
      </p>
    </div>
  )
}

export default SavedPharmaciesPage
