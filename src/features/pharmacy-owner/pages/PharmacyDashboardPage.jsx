
import {
  Package,
  ClipboardList,
  Store,
  ArrowRight,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import PharmacyStats from '../components/PharmacyStats'
import RecentCustomerRequests from '../components/RecentCustomerRequests'

import { initialCustomerRequests } from '../data/pharmacyOwnerData'
import { usePharmacyProfile } from '../context/PharmacyProfileContext'
import { usePharmacyInventory } from '../context/PharmacyInventoryContext'

function PharmacyDashboardPage() {
  const { profile } = usePharmacyProfile()
  const { inventory } = usePharmacyInventory()

  const pendingRequests = initialCustomerRequests.filter(
    (request) => request.status === 'Pending'
  ).length

  return (
    <div className="space-y-8">
      <section>
        <div>
          <p className="text-sm font-medium text-teal-700">
            Pharmacy Overview
          </p>

          <h2 className="mt-1 text-2xl font-bold text-slate-900">
            Welcome back, {profile.ownerName}!
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Here's what's happening at your pharmacy today.
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-teal-800 p-5 text-white sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
              <Store size={25} />
            </div>

            <div>
              <h3 className="font-semibold">{profile.name}</h3>

              <p className="mt-1 text-sm text-teal-100">
                {profile.address}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-teal-100">
            <ClipboardList size={17} />
            {pendingRequests} pending requests
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Package size={20} className="text-teal-700" />
            <h2 className="font-bold text-slate-900">
              Inventory Summary
            </h2>
          </div>

          <Link
            to="/pharmacy/inventory"
            className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800"
          >
            Manage Inventory
            <ArrowRight size={17} />
          </Link>
        </div>

        <PharmacyStats inventory={inventory} />
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-bold text-slate-900">
              Manage Your Medicines
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Add new medicines, update prices and manage stock quantities.
            </p>
          </div>

          <Link
            to="/pharmacy/inventory"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
          >
            <Package size={17} />
            Open Inventory
          </Link>
        </div>
      </section>

      <RecentCustomerRequests requests={initialCustomerRequests} />

      <p className="text-xs text-slate-400">
        Inventory statistics are based on your current saved inventory.
      </p>
    </div>
  )
}

export default PharmacyDashboardPage
