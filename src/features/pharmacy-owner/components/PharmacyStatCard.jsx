import {
  Package,
  CheckCircle2,
  AlertTriangle,
  XCircle,
} from 'lucide-react'

const iconMap = {
  total: Package,
  inStock: CheckCircle2,
  lowStock: AlertTriangle,
  outOfStock: XCircle,
}

const colorMap = {
  total: 'bg-blue-50 text-blue-700',
  inStock: 'bg-emerald-50 text-emerald-700',
  lowStock: 'bg-amber-50 text-amber-700',
  outOfStock: 'bg-red-50 text-red-700',
}

function PharmacyStatCard({ title, value, description, type }) {
  const Icon = iconMap[type] || Package

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${colorMap[type] || colorMap.total}`}>
          <Icon size={23} />
        </div>
        <span className="text-3xl font-bold tabular-nums text-slate-900">
          {value}
        </span>
      </div>

      <h3 className="mt-5 font-semibold text-slate-800">{title}</h3>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
    </div>
  )
}

export default PharmacyStatCard