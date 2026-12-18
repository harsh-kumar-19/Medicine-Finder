import { createContext, useContext, useState } from 'react'
import { initialCustomerRequests } from '../data/pharmacyOwnerData'

const PharmacyRequestsContext = createContext(null)

export function PharmacyRequestsProvider({ children }) {
  const [requests, setRequests] = useState(initialCustomerRequests)
  const [history, setHistory] = useState([])

  const updateRequestStatus = (requestId, newStatus) => {
    const request = requests.find((item) => item.id === requestId)

    if (!request || request.status === newStatus) {
      return
    }

    setHistory((currentHistory) => [
      {
        id: Date.now(),
        requestId,
        customerName: request.customerName,
        medicineName: request.medicineName,
        previousStatus: request.status,
        newStatus,
        updatedAt: new Date().toLocaleString('en-IN'),
      },
      ...currentHistory,
    ])

    setRequests((currentRequests) =>
      currentRequests.map((item) =>
        item.id === requestId
          ? { ...item, status: newStatus }
          : item
      )
    )
  }

  return (
    <PharmacyRequestsContext.Provider
      value={{ requests, history, updateRequestStatus }}
    >
      {children}
    </PharmacyRequestsContext.Provider>
  )
}

export function usePharmacyRequests() {
  const context = useContext(PharmacyRequestsContext)

  if (!context) {
    throw new Error(
      'usePharmacyRequests must be used inside PharmacyRequestsProvider'
    )
  }

  return context
}