
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import InventoryForm from '../components/InventoryForm'
import { usePharmacyInventory } from '../context/PharmacyInventoryContext'

function EditMedicinePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { inventory, updateMedicine } = usePharmacyInventory()

  const medicine = inventory.find((item) => item.id === Number(id))

  function handleUpdateMedicine(updatedData) {
    updateMedicine(id, updatedData)
    navigate('/pharmacy/inventory')
  }

  if (!medicine) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <h2 className="text-xl font-semibold text-slate-800">
          Medicine not found
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          This medicine may have been deleted from your inventory.
        </p>
        <Link
          to="/pharmacy/inventory"
          className="mt-4 inline-block font-medium text-teal-600"
        >
          Back to Inventory
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link
        to="/pharmacy/inventory"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-teal-600"
      >
        <ArrowLeft size={18} />
        Back to Inventory
      </Link>

      <div>
        <h1 className="text-2xl font-bold text-slate-800">Edit Medicine</h1>
        <p className="mt-1 text-sm text-slate-500">
          Update medicine details, stock quantity and price.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <InventoryForm
          initialData={medicine}
          onSubmit={handleUpdateMedicine}
          submitLabel="Save Changes"
        />
      </div>
    </div>
  )
}

export default EditMedicinePage
