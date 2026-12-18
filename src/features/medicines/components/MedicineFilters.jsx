import { Search, SlidersHorizontal, X } from 'lucide-react'

function MedicineFilters({
  filters,
  onFilterChange,
  onClearFilters,
}) {
  const hasActiveFilters = Object.values(filters).some(
    (value) => value !== ''
  )

  function handleChange(event) {
    const { name, value } = event.target
    onFilterChange(name, value)
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={20} className="text-teal-700" />
          <h2 className="font-semibold text-slate-800">
            Search Filters
          </h2>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="flex items-center gap-1 text-sm font-medium text-red-600 hover:text-red-700"
          >
            <X size={15} />
            Clear all
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label
            htmlFor="medicine-query"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Medicine Name
          </label>

          <div className="flex items-center gap-2 rounded-lg border border-slate-300 px-3 focus-within:border-teal-600 focus-within:ring-2 focus-within:ring-teal-100">
            <Search size={17} className="shrink-0 text-slate-400" />

            <input
              id="medicine-query"
              type="text"
              name="query"
              value={filters.query}
              onChange={handleChange}
              placeholder="Search medicine..."
              className="w-full min-w-0 py-2.5 text-sm outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="medicine-form"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Medicine Form
          </label>

          <select
            id="medicine-form"
            name="form"
            value={filters.form}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          >
            <option value="">All Forms</option>
            <option value="Tablet">Tablet</option>
            <option value="Capsule">Capsule</option>
            <option value="Syrup">Syrup</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="medicine-availability"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Availability
          </label>

          <select
            id="medicine-availability"
            name="availability"
            value={filters.availability}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          >
            <option value="">All Availability</option>
            <option value="available">Available</option>
            <option value="unavailable">Unavailable</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="medicine-location"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Location
          </label>

          <input
            id="medicine-location"
            type="text"
            name="location"
            value={filters.location}
            onChange={handleChange}
            placeholder="Enter city or area"
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          />
        </div>

        <div>
          <label
            htmlFor="medicine-sort"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Sort by Price
          </label>

          <select
            id="medicine-sort"
            name="sort"
            value={filters.sort}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          >
            <option value="">Default</option>
            <option value="price-low-high">Price: Low to High</option>
            <option value="price-high-low">Price: High to Low</option>
          </select>
        </div>
      </div>
    </section>
  )
}

export default MedicineFilters