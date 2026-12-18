
import { Edit2, Trash2, Package } from 'lucide-react'

const statusStyles = {
  IN_STOCK: 'bg-emerald-50 text-emerald-700',
  LOW_STOCK: 'bg-amber-50 text-amber-700',
  OUT_OF_STOCK: 'bg-red-50 text-red-700',
  NOT_AVAILABLE: 'bg-slate-100 text-slate-600',
}

const statusLabels = {
  IN_STOCK: 'In Stock',
  LOW_STOCK: 'Low Stock',
  OUT_OF_STOCK: 'Out of Stock',
  NOT_AVAILABLE: 'Not Available',
}

function formatDate(date) {
  if (!date) return '—'

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) return '—'

  return parsedDate.toLocaleString()
}

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
        statusStyles[status] || statusStyles.NOT_AVAILABLE
      }`}
    >
      {statusLabels[status] || 'Not Available'}
    </span>
  )
}

function InventoryTable({ medicines = [], onEdit, onDelete }) {
  if (medicines.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center">
        <Package size={35} className="mx-auto text-slate-400" />

        <h3 className="mt-4 font-semibold text-slate-800">
          No medicines found
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          Try changing your search or stock filter.
        </p>
      </div>
    )
  }

  return (
    <>
      {/* Mobile Cards */}
      <div className="space-y-3 md:hidden">
        {medicines.map((medicine) => (
          <div
            key={medicine.id}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-semibold text-slate-800">
                  {medicine.name}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {medicine.brand || 'No brand'} · {medicine.strength || '—'}
                </p>
              </div>

              <StatusBadge status={medicine.status} />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-xs text-slate-400">Stock Quantity</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {medicine.quantity}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-400">Price</p>
                <p className="mt-1 font-semibold text-slate-800">
                  ₹{medicine.price}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-400">Generic Name</p>
                <p className="mt-1 text-slate-700">
                  {medicine.genericName || '—'}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-400">Form</p>
                <p className="mt-1 text-slate-700">
                  {medicine.form || '—'}
                </p>
              </div>
            </div>

            <p className="mt-3 text-xs text-slate-400">
              Updated: {formatDate(medicine.lastUpdated)}
            </p>

            <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => onEdit?.(medicine)}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-teal-50 px-3 py-2 text-sm font-medium text-teal-700 hover:bg-teal-100"
              >
                <Edit2 size={16} />
                Edit
              </button>

              <button
                type="button"
                onClick={() => onDelete?.(medicine)}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
              >
                <Trash2 size={16} />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table */}
      <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Medicine</th>
                <th className="px-5 py-4 font-semibold">Brand / Generic</th>
                <th className="px-5 py-4 font-semibold">Strength & Form</th>
                <th className="px-5 py-4 font-semibold">Stock</th>
                <th className="px-5 py-4 font-semibold">Price</th>
                <th className="px-5 py-4 font-semibold">Availability</th>
                <th className="px-5 py-4 font-semibold">Last Updated</th>
                <th className="px-5 py-4 font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {medicines.map((medicine) => (
                <tr key={medicine.id} className="transition hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-800">
                      {medicine.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {medicine.packSize || 'Pack size not set'}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-700">
                      {medicine.brand || '—'}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {medicine.genericName || '—'}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    <p>{medicine.strength || '—'}</p>
                    <p className="mt-1 text-xs text-slate-400">
                      {medicine.form || '—'}
                    </p>
                  </td>

                  <td className="px-5 py-4 font-semibold tabular-nums text-slate-800">
                    {medicine.quantity}
                  </td>

                  <td className="px-5 py-4 font-semibold tabular-nums text-slate-800">
                    ₹{medicine.price}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={medicine.status} />
                  </td>

                  <td className="px-5 py-4 text-xs text-slate-500">
                    {formatDate(medicine.lastUpdated)}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit?.(medicine)}
                        title="Edit medicine"
                        aria-label={`Edit ${medicine.name}`}
                        className="rounded-lg p-2 text-teal-700 transition hover:bg-teal-50"
                      >
                        <Edit2 size={17} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete?.(medicine)}
                        title="Delete medicine"
                        aria-label={`Delete ${medicine.name}`}
                        className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export default InventoryTable
