import { SearchX } from 'lucide-react'

import MedicineCard from './MedicineCard'

function MedicineGrid({ medicines, onViewDetails }) {
  if (medicines.length === 0) {
    return (
      <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-500">
          <SearchX size={30} />
        </div>

        <h3 className="mt-5 text-xl font-bold text-slate-800">
          No Medicines Found
        </h3>

        <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
          We couldn't find any medicines matching your search.
          Try changing your search term or clearing the filters.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {medicines.map((medicine) => (
        <MedicineCard
          key={medicine.id}
          medicine={medicine}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  )
}

export default MedicineGrid