
import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

import CustomerSidebar from './CustomerSidebar'
import DashboardHeader from './DashboardHeader'

const pageDetails = {
  '/user/dashboard': {
    title: 'Dashboard',
    subtitle: 'Overview of your healthcare activity',
  },
  '/user/requests': {
    title: 'My Requests',
    subtitle: 'Track your medicine availability requests',
  },
  '/user/saved-pharmacies': {
    title: 'Saved Pharmacies',
    subtitle: 'Your favourite pharmacies',
  },
  '/user/notifications': {
    title: 'Notifications',
    subtitle: 'Stay updated with recent activities',
  },
  '/user/profile': {
    title: 'My Profile',
    subtitle: 'Manage your personal information',
  },
}

function CustomerDashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const location = useLocation()

  const currentPage = pageDetails[location.pathname] || {
    title: 'Dashboard',
    subtitle: 'Manage your healthcare activity',
  }

  const closeSidebar = () => setIsSidebarOpen(false)

  return (
    <div className="flex min-h-screen bg-slate-50">
      <CustomerSidebar
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader
          title={currentPage.title}
          subtitle={currentPage.subtitle}
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

export default CustomerDashboardLayout
