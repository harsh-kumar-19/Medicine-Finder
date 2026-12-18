
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Search } from 'lucide-react'

import { medicines as medicineData } from '../../../data/mock/medicineData'
import { getPharmaciesForMedicine } from '../../../services/pharmacyService'
import { usePharmacyProfile } from '../../pharmacy-owner/context/PharmacyProfileContext'
import { usePharmacyInventory } from '../../pharmacy-owner/context/PharmacyInventoryContext'
import MedicineDetails from '../components/MedicineDetails'

import { useAdmin } from '../../admin/context/AdminContext'

function MedicineDetailsPage() {
  const { medicineId } = useParams()
  const { profile } = usePharmacyProfile()
  const { inventory } = usePharmacyInventory()


  const { pharmacies } = useAdmin()

const cityCarePharmacy = pharmacies.find(
  (pharmacy) => pharmacy.id === profile.id
)

const isPharmacyApproved =
  cityCarePharmacy?.status === 'APPROVED'

  const ownerMedicine = medicineId.startsWith('owner-')
    ? inventory.find(
        (item) => item.id === Number(medicineId.replace('owner-', ''))
      )
    : null

  const originalMedicine = medicineData.find(
    (item) => item.id === Number(medicineId)
  )

  const medicine = ownerMedicine
    ? {
        id: `owner-${ownerMedicine.id}`,
        name: ownerMedicine.name,
        genericName: ownerMedicine.genericName,
        brandName: ownerMedicine.brand,
        strength: ownerMedicine.strength,
        form: ownerMedicine.form,
        packSize: ownerMedicine.packSize,
        availability: ['IN_STOCK', 'LOW_STOCK'].includes(ownerMedicine.status)
          ? 'available'
          : 'unavailable',
        price: ownerMedicine.price,
        location: profile.address || 'Dehradun',
        lastUpdated: ownerMedicine.lastUpdated,
        stockQuantity: ownerMedicine.quantity,
      }
    : originalMedicine
      ? {
          ...originalMedicine,
          ...(() => {
            const item = inventory.find(
              (entry) =>
                entry.name?.trim().toLowerCase() ===
                originalMedicine.name.trim().toLowerCase()
            )

            if (!item) return {}

            return {
              brandName: item.brand || originalMedicine.brandName,
              genericName: item.genericName || originalMedicine.genericName,
              strength: item.strength || originalMedicine.strength,
              form: item.form || originalMedicine.form,
              packSize: item.packSize,
              availability: ['IN_STOCK', 'LOW_STOCK'].includes(item.status)
                ? 'available'
                : 'unavailable',
              price: item.price,
              lastUpdated: item.lastUpdated,
              stockQuantity: item.quantity,
            }
          })(),
        }
      : null

  if (!medicine) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-bold text-slate-900">
            Medicine Not Found
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            The medicine you're looking for does not exist in
            our sample directory.
          </p>

          <Link
            to="/medicines/search"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700"
          >
            <Search size={17} />
            Search Medicines
          </Link>
        </div>
      </div>
    )
  }

  const pharmacyListings = getPharmaciesForMedicine(
    originalMedicine?.id ?? -1
  ).filter(
    (pharmacy) => Number(pharmacy.id) !== Number(profile.id)
  )

  const ownerStatus = ownerMedicine?.status ||
    inventory.find(
      (item) =>
        item.name?.trim().toLowerCase() === medicine.name.trim().toLowerCase()
    )?.status

const ownerListing = ownerStatus && isPharmacyApproved
  ? [{
      id: profile.id,
      name: profile.name,
      address: profile.address,
      city: '',
      phone: profile.contact,
      medicineAvailability: ['IN_STOCK', 'LOW_STOCK'].includes(ownerStatus)
        ? 'available'
        : 'unavailable',
      medicinePrice: medicine.price,
      medicineLastUpdated: medicine.lastUpdated,
    }]
  : []

  const allPharmacyListings = [
    ...ownerListing,
    ...pharmacyListings,
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          to="/medicines/search"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800"
        >
          <ArrowLeft size={17} />
          Back to Medicine Search
        </Link>

        <MedicineDetails
          medicine={medicine}
          pharmacies={allPharmacyListings}
        />
      </div>
    </div>
  )
}

export default MedicineDetailsPage
