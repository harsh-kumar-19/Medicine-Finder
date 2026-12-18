import { Store } from 'lucide-react'

import PharmacyCard from './PharmacyCard'

function PharmacyList({ pharmacies }) {
  if (!pharmacies || pharmacies.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white px-5 py-10 text-center">
        <Store size={35} className="mx-auto text-slate-400" />

        <h3 className="mt-4 font-semibold text-slate-800">
          No Pharmacy Listings Found
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          This medicine is not currently listed by any pharmacy
          in our sample data.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {pharmacies.map((pharmacy) => (
        <PharmacyCard
          key={pharmacy.id}
          pharmacy={pharmacy}
        />
      ))}
    </div>
  )
}

export default PharmacyList