
import { useMemo } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Pill, Search } from 'lucide-react'

import MedicineFilters from '../components/MedicineFilters'
import MedicineGrid from '../components/MedicineGrid'
import { searchMedicines } from '../../../services/medicineService'
import { usePharmacyInventory } from '../../pharmacy-owner/context/PharmacyInventoryContext'
import { usePharmacyProfile } from '../../pharmacy-owner/context/PharmacyProfileContext'

import { useAdmin } from '../../admin/context/AdminContext'

function SearchResultsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()

  const { inventory } = usePharmacyInventory()
  const { profile } = usePharmacyProfile()

  const { pharmacies } = useAdmin()

const cityCarePharmacy = pharmacies.find(
  (pharmacy) => pharmacy.id === profile.id
)


const isPharmacyApproved =
  cityCarePharmacy?.status === 'APPROVED'
  
  const filters = {
    query: searchParams.get('query') || searchParams.get('medicine') || '',
    form: searchParams.get('form') || '',
    availability: searchParams.get('availability') || '',
    location: searchParams.get('location') || '',
    sort: searchParams.get('sort') || '',
  }

const medicines = useMemo(() => {
  if (!isPharmacyApproved) {
    return searchMedicines(filters)
  }

  return searchMedicines(filters, inventory, profile)
}, [
  filters.query,
  filters.form,
  filters.availability,
  filters.location,
  filters.sort,
  inventory,
  profile,
  isPharmacyApproved,
])

  function handleFilterChange(name, value) {
    const updatedParams = new URLSearchParams(searchParams)

    if (value.trim() === '') {
      updatedParams.delete(name)
    } else {
      updatedParams.set(name, value)
    }

    setSearchParams(updatedParams)
  }

  function handleClearFilters() {
    setSearchParams(new URLSearchParams())
  }

  function handleViewDetails(medicine) {
    navigate(`/medicines/${medicine.id}`)
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-teal-700">
            <Pill size={23} />
            <span className="text-sm font-semibold uppercase tracking-wider">
              Medicine Directory
            </span>
          </div>

          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Search Medicines
          </h1>

          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Find medicines by name, brand, generic name, form
            and location.
          </p>
        </div>

        <MedicineFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
        />

        <div className="mt-8">
          <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <h2 className="text-lg font-semibold text-slate-800">
              Search Results
            </h2>

            <p className="text-sm text-slate-500">
              <span className="font-semibold text-slate-800">
                {medicines.length}
              </span>{' '}
              {medicines.length === 1 ? 'medicine' : 'medicines'} found
            </p>
          </div>

          {medicines.length > 0 ? (
            <MedicineGrid
              medicines={medicines}
              onViewDetails={handleViewDetails}
            />
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                <Search size={30} />
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-800">
                No medicines found
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                We couldn't find any medicines matching your
                search. Try another name or change your filters.
              </p>

              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-6 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

        <p className="mt-8 text-xs leading-5 text-slate-500">
          Medicine information and availability are fictional
          demonstration data. Always confirm stock, price and
          suitability directly with a pharmacy or qualified
          healthcare professional.
        </p>
      </div>
    </div>
  )
}

export default SearchResultsPage
