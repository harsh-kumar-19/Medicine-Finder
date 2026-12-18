import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

const SESSION_KEY = 'medicine_finder_demo_session'
const ADMIN_STORAGE_KEY = 'medicine_finder_admin_data'

const demoUsers = [
  {
    id: 1,
    name: 'Demo Customer',
    email: 'customer@demo.com',
    password: 'customer123',
    role: 'customer',
  },
  {
    id: 2,
    name: 'Demo Pharmacy Owner',
    email: 'owner@demo.com',
    password: 'owner123',
    role: 'pharmacy_owner',
  },
  {
    id: 3,
    name: 'Demo Admin',
    email: 'admin@demo.com',
    password: 'admin123',
    role: 'admin',
  },
]

function getAccountStatus(userId) {
  try {
    const savedData = localStorage.getItem(ADMIN_STORAGE_KEY)

    if (!savedData) return 'ACTIVE'

    const adminData = JSON.parse(savedData)

    const adminUser = adminData.users?.find(
      (item) => item.id === userId
    )

    return adminUser?.status || 'ACTIVE'
  } catch {
    return 'ACTIVE'
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const savedSession = localStorage.getItem(SESSION_KEY)
      return savedSession ? JSON.parse(savedSession) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (user) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user))
    } else {
      localStorage.removeItem(SESSION_KEY)
    }
  }, [user])

  const login = (email, password) => {
    const normalizedEmail = String(email || '').trim().toLowerCase()
    const normalizedPassword = String(password || '').trim()

    const matchedUser = demoUsers.find((item) => {
      return (
        item.email.toLowerCase() === normalizedEmail &&
        item.password === normalizedPassword
      )
    })

    if (!matchedUser) {
      const emailExists = demoUsers.some(
        (item) => item.email.toLowerCase() === normalizedEmail
      )

      return {
        success: false,
        message: emailExists
          ? 'Password is incorrect. Please check the demo password.'
          : 'Email not found. Please check the demo email address.',
      }
    }

    if (getAccountStatus(matchedUser.id) === 'DISABLED') {
      return {
        success: false,
        message: 'Your account has been disabled by the administrator.',
      }
    }

    const sessionUser = {
      id: matchedUser.id,
      name: matchedUser.name,
      email: matchedUser.email,
      role: matchedUser.role,
    }

    setUser(sessionUser)

    return { success: true, user: sessionUser }
  }


const register = ({ name, email, role }) => {
  const allowedRoles = ['customer', 'pharmacy_owner']

  if (!allowedRoles.includes(role)) {
    return {
      success: false,
      message: 'Invalid role. Admin registration is not allowed.',
    }
  }

  if (!name?.trim() || !email?.trim()) {
    return {
      success: false,
      message: 'Name and email are required.',
    }
  }

  const newUser = {
    id: Date.now(),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    role,
  }

  setUser(newUser)

  return {
    success: true,
    user: newUser,
  }
}


  const updateUser = (updatedData) => {
    setUser((currentUser) => ({
      ...currentUser,
      ...updatedData,
    }))
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        register,
        updateUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}