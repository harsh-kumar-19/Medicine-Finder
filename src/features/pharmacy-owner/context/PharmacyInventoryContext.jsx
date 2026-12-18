
import { createContext, useContext, useEffect, useState } from 'react'
import { pharmacyInventory } from '../data/pharmacyOwnerData'
import { medicines } from '../../../data/mock/medicineData'

const PharmacyInventoryContext = createContext(null)

const INVENTORY_KEY = 'medicine_finder_pharmacy_inventory'

function getStockStatus(quantity) {
  if (quantity <= 0) return 'OUT_OF_STOCK'
  if (quantity <= 10) return 'LOW_STOCK'
  return 'IN_STOCK'
}

function prepareInventoryItem(item) {
  const medicine = medicines.find(
    (medicineItem) =>
      medicineItem.name.toLowerCase() === item.name?.toLowerCase()
  )

  const quantity = Number(item.quantity) || 0

  return {
    ...item,
    brand: item.brand || medicine?.brandName || '',
    genericName: item.genericName || medicine?.genericName || item.name,
    strength: item.strength || medicine?.strength || '',
    form: item.form || medicine?.form || 'Tablet',
    packSize: item.packSize || '',
    quantity,
    price: Number(item.price) || 0,
    status: item.status || getStockStatus(quantity),
    lastUpdated: item.lastUpdated || new Date().toISOString(),
  }
}

export function PharmacyInventoryProvider({ children }) {
  const [inventory, setInventory] = useState(() => {
    try {
      const savedInventory = localStorage.getItem(INVENTORY_KEY)

      if (savedInventory) {
        return JSON.parse(savedInventory).map(prepareInventoryItem)
      }

      return pharmacyInventory.map(prepareInventoryItem)
    } catch {
      return pharmacyInventory.map(prepareInventoryItem)
    }
  })

  useEffect(() => {
    localStorage.setItem(INVENTORY_KEY, JSON.stringify(inventory))
  }, [inventory])

  const addMedicine = (medicineData) => {
    setInventory((currentInventory) => {
      const newMedicine = prepareInventoryItem({
        ...medicineData,
        id: Date.now(),
        lastUpdated: new Date().toISOString(),
      })

      return [...currentInventory, newMedicine]
    })
  }

  const updateMedicine = (id, updatedData) => {
    setInventory((currentInventory) =>
      currentInventory.map((medicine) => {
        if (medicine.id !== Number(id)) return medicine

        const updatedMedicine = {
          ...medicine,
          ...updatedData,
          lastUpdated: new Date().toISOString(),
        }

        if (updatedData.quantity !== undefined &&
            updatedData.status === undefined) {
          updatedMedicine.status = getStockStatus(
            Number(updatedData.quantity)
          )
        }

        return prepareInventoryItem(updatedMedicine)
      })
    )
  }

  const deleteMedicine = (id) => {
    setInventory((currentInventory) =>
      currentInventory.filter(
        (medicine) => medicine.id !== Number(id)
      )
    )
  }

  return (
    <PharmacyInventoryContext.Provider
      value={{
        inventory,
        addMedicine,
        updateMedicine,
        deleteMedicine,
      }}
    >
      {children}
    </PharmacyInventoryContext.Provider>
  )
}

export function usePharmacyInventory() {
  const context = useContext(PharmacyInventoryContext)

  if (!context) {
    throw new Error(
      'usePharmacyInventory must be used inside PharmacyInventoryProvider'
    )
  }

  return context
}
