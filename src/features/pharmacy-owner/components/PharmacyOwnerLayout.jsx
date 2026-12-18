
import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import PharmacyOwnerSidebar from './PharmacyOwnerSidebar'
import PharmacyOwnerHeader from './PharmacyOwnerHeader'
import { PharmacyRequestsProvider } from '../context/PharmacyRequestsContext'

function PharmacyOwnerLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <PharmacyRequestsProvider>
      <div className="min-h-screen bg-slate-50">
        <PharmacyOwnerSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <div className="lg:pl-72">
          <PharmacyOwnerHeader
            onMenuClick={() => setSidebarOpen(true)}
          />

          <main className="p-4 sm:p-6 lg:p-8">
            <Outlet />
          </main>
        </div>
      </div>
    </PharmacyRequestsProvider>
  )
}

export default PharmacyOwnerLayout
