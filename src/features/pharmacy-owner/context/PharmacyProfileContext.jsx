
import { createContext, useContext, useEffect, useState } from 'react'
import { pharmacyProfile } from '../data/pharmacyOwnerData'

const PharmacyProfileContext = createContext(null)

const PROFILE_KEY = 'medicine_finder_pharmacy_profile'

export function PharmacyProfileProvider({ children }) {
  const [profile, setProfile] = useState(() => {
    try {
      const savedProfile = localStorage.getItem(PROFILE_KEY)

      return savedProfile
        ? { ...pharmacyProfile, ...JSON.parse(savedProfile) }
        : pharmacyProfile
    } catch {
      return pharmacyProfile
    }
  })

  useEffect(() => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
  }, [profile])

  const updateProfile = (updatedProfile) => {
    setProfile((currentProfile) => ({
      ...currentProfile,
      ...updatedProfile,
    }))
  }

  return (
    <PharmacyProfileContext.Provider
      value={{ profile, updateProfile }}
    >
      {children}
    </PharmacyProfileContext.Provider>
  )
}

export function usePharmacyProfile() {
  const context = useContext(PharmacyProfileContext)

  if (!context) {
    throw new Error(
      'usePharmacyProfile must be used inside PharmacyProfileProvider'
    )
  }

  return context
}
