import { CheckCircle2, XCircle } from 'lucide-react'

function AvailabilityBadge({ status }) {
  const isAvailable = status?.toLowerCase() === 'available'

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
        isAvailable
          ? 'bg-emerald-50 text-emerald-700'
          : 'bg-red-50 text-red-700'
      }`}
    >
      {isAvailable ? (
        <CheckCircle2 size={14} />
      ) : (
        <XCircle size={14} />
      )}

      {isAvailable ? 'Available' : 'Unavailable'}
    </span>
  )
}

export default AvailabilityBadge