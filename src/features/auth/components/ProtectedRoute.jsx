
import { useEffect } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'

import { useAuth } from '../../../context/AuthContext'
import { useAdmin } from '../../admin/context/AdminContext'

function ProtectedRoute() {
  const { user, isAuthenticated, logout } = useAuth()
  const { users } = useAdmin()
  const location = useLocation()

  const account = users.find(
    (item) => item.id === user?.id
  )

  const isDisabled = account?.status === 'DISABLED'

  useEffect(() => {
    if (isDisabled) {
      logout()
    }
  }, [isDisabled, logout])

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    )
  }

  if (isDisabled) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          message: 'Your account has been disabled by the administrator.',
        }}
      />
    )
  }

  return <Outlet />
}

export default ProtectedRoute
