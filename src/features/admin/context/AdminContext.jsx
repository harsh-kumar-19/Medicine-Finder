
import { createContext, useContext, useEffect, useState } from 'react'

import {
  initialAdminUsers,
  initialAdminPharmacies,
  initialAdminReports,
  initialAdminStats,
} from '../data/adminData'

const AdminContext = createContext(null)

const ADMIN_STORAGE_KEY = 'medicine_finder_admin_data'

function getInitialData() {
  try {
    const savedData = localStorage.getItem(ADMIN_STORAGE_KEY)

    if (savedData) {
      return JSON.parse(savedData)
    }
  } catch (error) {
    console.error('Unable to load admin data:', error)
  }

  return {
    users: initialAdminUsers,
    pharmacies: initialAdminPharmacies,
    reports: initialAdminReports,
    stats: initialAdminStats,
  }
}

export function AdminProvider({ children }) {
  const [adminData, setAdminData] = useState(getInitialData)

  useEffect(() => {
    localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(adminData))
  }, [adminData])

  function updatePharmacyStatus(id, status) {
    setAdminData((current) => ({
      ...current,
      pharmacies: current.pharmacies.map((pharmacy) =>
        pharmacy.id === Number(id)
          ? { ...pharmacy, status }
          : pharmacy
      ),
    }))
  }

  function updateUserStatus(id, status) {
    setAdminData((current) => ({
      ...current,
      users: current.users.map((user) =>
        user.id === Number(id)
          ? { ...user, status }
          : user
      ),
    }))
  }

  function updateReportStatus(id, status) {
    setAdminData((current) => ({
      ...current,
      reports: current.reports.map((report) =>
        report.id === Number(id)
          ? { ...report, status }
          : report
      ),
    }))
  }

  const value = {
    users: adminData.users,
    pharmacies: adminData.pharmacies,
    reports: adminData.reports,
    stats: adminData.stats,
    updatePharmacyStatus,
    updateUserStatus,
    updateReportStatus,
  }

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const context = useContext(AdminContext)

  if (!context) {
    throw new Error('useAdmin must be used inside AdminProvider')
  }

  return context
}
