
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Plus, Package } from 'lucide-react'

import PharmacyStats from '../components/PharmacyStats'
import InventorySearch from '../components/InventorySearch'
import InventoryTable from '../components/InventoryTable'
import { usePharmacyInventory } from '../context/PharmacyInventoryContext'

function InventoryPage() {
  const { inventory, deleteMedicine } = usePharmacyInventory()

  const [searchTerm, setSearchTerm] = useState('')
  const [stockFilter, setStockFilter] = useState('ALL')

  const navigate = useNavigate()

  const filteredMedicines = useMemo(() => {
    const search = searchTerm.trim().toLowerCase()

    return inventory.filter((medicine) => {
      const matchesSearch =
        !search ||
        medicine.name?.toLowerCase().includes(search) ||
        medicine.brand?.toLowerCase().includes(search) ||
        medicine.genericName?.toLowerCase().includes(search)

      const matchesStatus =
        stockFilter === 'ALL' || medicine.status === stockFilter

      return matchesSearch && matchesStatus
    })
  }, [inventory, searchTerm, stockFilter])

  function handleDelete(medicine) {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${medicine.name} from your inventory?`
    )

    if (confirmed) {
      deleteMedicine(medicine.id)
    }
  }

  function handleEdit(medicine) {
    navigate(`/pharmacy/inventory/edit/${medicine.id}`)
  }

  return (
    <div className="space-y-8">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-teal-700">
            <Package size={21} />
            <span className="text-sm font-semibold">
              Pharmacy Management
            </span>
          </div>

          <h2 className="mt-2 text-2xl font-bold text-slate-900">
            Medicine Inventory
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Manage your medicines, stock quantities and prices.
          </p>
        </div>

        <Link
          to="/pharmacy/inventory/add"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
        >
          <Plus size={18} />
          Add Medicine
        </Link>
      </section>

      <PharmacyStats inventory={inventory} />

      <section className="space-y-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            All Medicines
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Showing {filteredMedicines.length} of {inventory.length} medicines
          </p>
        </div>

        <InventorySearch
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          stockFilter={stockFilter}
          onStockFilterChange={setStockFilter}
        />

        <InventoryTable
          medicines={filteredMedicines}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </section>
    </div>
  )
}

export default InventoryPage
