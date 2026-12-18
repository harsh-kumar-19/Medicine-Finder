import { Clock, CalendarDays } from 'lucide-react'

function PharmacyTiming({
  openingTime,
  closingTime,
  workingDays,
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <h3 className="mb-4 font-semibold text-slate-800">
        Pharmacy Timings
      </h3>

      <div className="flex items-start gap-3">
        <div className="rounded-lg bg-teal-50 p-2 text-teal-700">
          <Clock size={20} />
        </div>

        <div>
          <p className="text-sm font-medium text-slate-700">
            Opening Hours
          </p>

          <p className="mt-1 text-sm text-slate-500">
            {openingTime} - {closingTime}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-3">
        <div className="rounded-lg bg-teal-50 p-2 text-teal-700">
          <CalendarDays size={20} />
        </div>

        <div>
          <p className="text-sm font-medium text-slate-700">
            Working Days
          </p>

          <p className="mt-1 text-sm text-slate-500">
            {workingDays}
          </p>
        </div>
      </div>
    </div>
  )
}

export default PharmacyTiming