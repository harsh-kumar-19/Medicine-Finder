
import { Search, X } from 'lucide-react'

function SearchInput({
  value,
  onChange,
  onSearch,
  placeholder = 'Search for a medicine...',
  className = '',
}) {
  function handleSubmit(event) {
    event.preventDefault()

    if (onSearch) {
      onSearch(value)
    }
  }

  function handleClear() {
    onChange({ target: { value: '' } })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex w-full items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 shadow-sm transition focus-within:border-teal-600 focus-within:ring-2 focus-within:ring-teal-100 ${className}`}
    >
      <Search size={21} className="shrink-0 text-slate-400" />

      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-label="Search medicine"
        className="min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
      />

      {value && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          <X size={18} />
        </button>
      )}

      {onSearch && (
        <button
          type="submit"
          className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-teal-700"
        >
          Search
        </button>
      )}
    </form>
  )
}

export default SearchInput
