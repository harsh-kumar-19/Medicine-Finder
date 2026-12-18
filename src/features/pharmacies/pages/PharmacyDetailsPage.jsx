import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Store } from 'lucide-react'
import {
  getPharmacyById,
  searchPharmacyInventory,
} from '../../../services/pharmacyService'
import { usePharmacyProfile } from '../../pharmacy-owner/context/PharmacyProfileContext'
import PharmacyDetails from '../components/PharmacyDetails'

function PharmacyDetailsPage() {
  const { pharmacyId } = useParams()
  const { profile } = usePharmacyProfile()

  const staticPharmacy = getPharmacyById(pharmacyId)

  if (!staticPharmacy) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center p-6">
        <Store size={48} className="text-slate-400 mb-4" />
        <h2 className="text-2xl font-bold text-slate-800">
          Pharmacy not found
        </h2>
        <Link to="/search" className="mt-4 text-teal-600">
          Back to search
        </Link>
      </div>
    )
  }

  const pharmacy =
    Number(pharmacyId) === Number(profile.id)
      ? {
          ...staticPharmacy,
          name: profile.name,
          address: profile.address,
          phone: profile.contact,
          openingTime: profile.openingTime,
          closingTime: profile.closingTime,
          workingDays: profile.workingDays,
          description: profile.description,
        }
      : staticPharmacy

  const inventory = searchPharmacyInventory(pharmacy.id)

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/search"
          className="inline-flex items-center gap-2 text-slate-600 hover:text-teal-600 mb-6"
        >
          <ArrowLeft size={18} />
          Back to search
        </Link>

        <PharmacyDetails
          pharmacy={pharmacy}
          inventory={inventory}
        />
      </div>
    </div>
  )
}

export default PharmacyDetailsPage