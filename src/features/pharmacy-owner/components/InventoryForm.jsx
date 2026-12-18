
import { useState } from 'react'
import Button from '../../../components/common/Button'

function getStockStatus(quantity) {
  if (quantity <= 0) return 'OUT_OF_STOCK'
  if (quantity <= 10) return 'LOW_STOCK'
  return 'IN_STOCK'
}

function InventoryForm({ initialData = null, onSubmit, submitLabel = 'Save Medicine' }) {
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    brand: initialData?.brand || '',
    genericName: initialData?.genericName || '',
    strength: initialData?.strength || '',
    form: initialData?.form || 'Tablet',
    packSize: initialData?.packSize || '',
    quantity: initialData?.quantity ?? '',
    price: initialData?.price ?? '',
    status: initialData?.status || 'IN_STOCK',
  })

  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((current) => ({
      ...current,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (!formData.name.trim() || !formData.strength.trim()) {
      setError('Medicine name and strength are required.')
      return
    }

    if (
      formData.quantity === '' ||
      Number(formData.quantity) < 0 ||
      formData.price === '' ||
      Number(formData.price) < 0
    ) {
      setError('Please enter valid quantity and price.')
      return
    }

    const quantity = Number(formData.quantity)

    const medicineData = {
      ...formData,
      name: formData.name.trim(),
      quantity,
      price: Number(formData.price),
      status:
        formData.status === 'NOT_AVAILABLE'
          ? 'NOT_AVAILABLE'
          : getStockStatus(quantity),
    }

    setError('')
    onSubmit(medicineData)
  }

  const inputClass =
    'w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100'

  const labelClass = 'mb-1.5 block text-sm font-medium text-slate-700'

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Medicine Name *</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={inputClass}
            placeholder="e.g. Paracetamol"
          />
        </div>

        <div>
          <label className={labelClass}>Brand Name</label>
          <input
            name="brand"
            value={formData.brand}
            onChange={handleChange}
            className={inputClass}
            placeholder="e.g. Dolo"
          />
        </div>

        <div>
          <label className={labelClass}>Generic Name</label>
          <input
            name="genericName"
            value={formData.genericName}
            onChange={handleChange}
            className={inputClass}
            placeholder="Generic name"
          />
        </div>

        <div>
          <label className={labelClass}>Strength *</label>
          <input
            name="strength"
            value={formData.strength}
            onChange={handleChange}
            className={inputClass}
            placeholder="e.g. 650 mg"
          />
        </div>

        <div>
          <label className={labelClass}>Medicine Form</label>
          <select
            name="form"
            value={formData.form}
            onChange={handleChange}
            className={inputClass}
          >
            <option>Tablet</option>
            <option>Capsule</option>
            <option>Syrup</option>
            <option>Injection</option>
            <option>Powder</option>
            <option>Drops</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Pack Size</label>
          <input
            name="packSize"
            value={formData.packSize}
            onChange={handleChange}
            className={inputClass}
            placeholder="e.g.  strip of 10"
          />
        </div>

        <div>
          <label className={labelClass}>Stock Quantity *</label>
          <input
            type="number"
            min="0"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            className={inputClass}
            placeholder="Enter quantity"
          />
        </div>

        <div>
          <label className={labelClass}>Price (₹) *</label>
          <input
            type="number"
            min="0"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className={inputClass}
            placeholder="Enter price"
          />
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass}>Availability Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="IN_STOCK">In Stock</option>
            <option value="LOW_STOCK">Low Stock</option>
            <option value="OUT_OF_STOCK">Out of Stock</option>
            <option value="NOT_AVAILABLE">Not Available</option>
          </select>
          <p className="mt-1 text-xs text-slate-500">
            Stock status is automatically updated from quantity when you save,
            except for Not Available.
          </p>
        </div>
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="flex justify-end">
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  )
}

export default InventoryForm
