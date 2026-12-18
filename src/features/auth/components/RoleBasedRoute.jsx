
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../../context/AuthContext'

function RoleBasedRoute({ allowedRoles = [] }) {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (!allowedRoles.includes(user.role)) {
    const dashboardRoutes = {
      customer: '/user/dashboard',
      pharmacy_owner: '/pharmacy/dashboard',
      admin: '/admin/dashboard',
    }

    return (
      <Navigate
        to={dashboardRoutes[user.role] || '/'}
        replace
      />
    )
  }

  return <Outlet />
}

export default RoleBasedRoute
