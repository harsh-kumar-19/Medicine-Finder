
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import InventoryForm from '../components/InventoryForm'
import { usePharmacyInventory } from '../context/PharmacyInventoryContext'

function AddMedicinePage() {
  const navigate = useNavigate()
  const { addMedicine } = usePharmacyInventory()

  function handleAddMedicine(medicineData) {
    addMedicine(medicineData)
    navigate('/pharmacy/inventory')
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
        <h1 className="text-2xl font-bold text-slate-800">Add Medicine</h1>
        <p className="mt-1 text-sm text-slate-500">
          Add a new medicine to your pharmacy inventory.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <InventoryForm
          onSubmit={handleAddMedicine}
          submitLabel="Add Medicine"
        />
      </div>
    </div>
  )
}

export default AddMedicinePage
