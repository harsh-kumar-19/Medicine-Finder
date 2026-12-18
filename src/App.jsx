import { Routes, Route, Navigate, useLocation } from 'react-router-dom'

import { AuthProvider } from './context/AuthContext'
import { PharmacyProfileProvider } from './features/pharmacy-owner/context/PharmacyProfileContext'
import { PharmacyInventoryProvider } from './features/pharmacy-owner/context/PharmacyInventoryContext'
import { AdminProvider } from './features/admin/context/AdminContext'

import PublicLayout from './components/layout/PublicLayout'

import AboutPage from './features/home/pages/AboutPage'
import ContactPage from './features/home/pages/ContactPage'

import HomePage from './features/home/pages/HomePage'
import SearchResultsPage from './features/medicines/pages/SearchResultsPage'
import MedicineDetailsPage from './features/medicines/pages/MedicineDetailsPage'
import PharmacyDetailsPage from './features/pharmacies/pages/PharmacyDetailsPage'

import LoginPage from './features/auth/pages/LoginPage'
import RegisterPage from './features/auth/pages/RegisterPage'
import ProtectedRoute from './features/auth/components/ProtectedRoute'
import RoleBasedRoute from './features/auth/components/RoleBasedRoute'

import CustomerDashboardLayout from './features/dashboard/components/CustomerDashboardLayout'
import CustomerDashboardPage from './features/dashboard/pages/CustomerDashboardPage'
import CustomerRequestsPage from './features/dashboard/pages/CustomerRequestsPage'
import SavedPharmaciesPage from './features/dashboard/pages/SavedPharmaciesPage'
import NotificationsPage from './features/dashboard/pages/NotificationsPage'
import ProfilePage from './features/dashboard/pages/ProfilePage'

import PharmacyOwnerLayout from './features/pharmacy-owner/components/PharmacyOwnerLayout'
import PharmacyDashboardPage from './features/pharmacy-owner/pages/PharmacyDashboardPage'
import PharmacyProfilePage from './features/pharmacy-owner/pages/PharmacyProfilePage'
import PharmacyCustomerRequestsPage from './features/pharmacy-owner/pages/CustomerRequestsPage'

import InventoryPage from './features/pharmacy-owner/pages/InventoryPage'
import AddMedicinePage from './features/pharmacy-owner/pages/AddMedicinePage'
import EditMedicinePage from './features/pharmacy-owner/pages/EditMedicinePage'

import AdminLayout from './features/admin/components/AdminLayout'
import AdminDashboardPage from './features/admin/pages/AdminDashboardPage'
import AdminPharmaciesPage from './features/admin/pages/AdminPharmaciesPage'
import AdminUsersPage from './features/admin/pages/AdminUsersPage'
import AdminReportsPage from './features/admin/pages/AdminReportsPage'

function ComingSoonPage({ title }) {
  return (
    <div className="flex min-h-[50vh] items-center justify-center px-4 py-16">
      <div className="max-w-lg text-center">
        <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
        <p className="mt-4 leading-7 text-slate-600">
          This section is currently under development.
          It will be available in a future update.
        </p>
      </div>
    </div>
  )
}

function LegacySearchRedirect() {
  const location = useLocation()

  return (
    <Navigate to={`/medicines/search${location.search}`} replace />
  )
}

function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/medicines/search" element={<SearchResultsPage />} />
        <Route path="/medicines/:medicineId" element={<MedicineDetailsPage />} />
        <Route path="/pharmacies/:pharmacyId" element={<PharmacyDetailsPage />} />
        <Route path="/search" element={<LegacySearchRedirect />} />
<Route path="/about" element={<AboutPage />} />
<Route path="/contact" element={<ContactPage />} />      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<RoleBasedRoute allowedRoles={['customer']} />}>
          <Route element={<CustomerDashboardLayout />}>
            <Route path="/user/dashboard" element={<CustomerDashboardPage />} />
            <Route path="/user/requests" element={<CustomerRequestsPage />} />
            <Route path="/user/saved-pharmacies" element={<SavedPharmaciesPage />} />
            <Route path="/user/notifications" element={<NotificationsPage />} />
            <Route path="/user/profile" element={<ProfilePage />} />
          </Route>
        </Route>

        <Route element={<RoleBasedRoute allowedRoles={['pharmacy_owner']} />}>
          <Route element={<PharmacyOwnerLayout />}>
            <Route path="/pharmacy/dashboard" element={<PharmacyDashboardPage />} />
            <Route path="/pharmacy/profile" element={<PharmacyProfilePage />} />
            <Route path="/pharmacy/requests" element={<PharmacyCustomerRequestsPage />} />
            <Route path="/pharmacy/inventory" element={<InventoryPage />} />
            <Route path="/pharmacy/inventory/add" element={<AddMedicinePage />} />
            <Route
              path="/pharmacy/inventory/edit/:id"
              element={<EditMedicinePage />}
            />
          </Route>
        </Route>

        <Route element={<RoleBasedRoute allowedRoles={['admin']} />}>
          <Route element={<AdminLayout />}>
            <Route
              path="/admin/dashboard"
              element={<AdminDashboardPage />}
            />
            <Route
              path="/admin/pharmacies"
              element={<AdminPharmaciesPage />}
            />
            <Route
  path="/admin/users"
  element={<AdminUsersPage />}
/>
<Route
  path="/admin/reports"
  element={<AdminReportsPage />}
/>
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <AuthProvider>
      <PharmacyProfileProvider>
        <PharmacyInventoryProvider>
          <AdminProvider>
            <AppRoutes />
          </AdminProvider>
        </PharmacyInventoryProvider>
      </PharmacyProfileProvider>
    </AuthProvider>
  )
}

export default App