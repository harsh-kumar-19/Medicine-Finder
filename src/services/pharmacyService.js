import { pharmacies } from '../data/mock/pharmacyData'
import { medicines } from '../data/mock/medicineData'

export function getPharmacyById(pharmacyId) {
  return pharmacies.find(
    (pharmacy) => pharmacy.id === Number(pharmacyId)
  ) || null
}

export function getPharmaciesForMedicine(medicineId) {
  return pharmacies
    .map((pharmacy) => {
      const inventoryItem = pharmacy.inventory.find(
        (item) => item.medicineId === Number(medicineId)
      )

      if (!inventoryItem) {
        return null
      }

      return {
        ...pharmacy,
        medicineAvailability: inventoryItem.availability,
        medicinePrice: inventoryItem.price,
        medicineLastUpdated: inventoryItem.lastUpdated,
      }
    })
    .filter(Boolean)
}

export function searchPharmacyInventory(pharmacyId, query = '') {
  const pharmacy = getPharmacyById(pharmacyId)

  if (!pharmacy) {
    return []
  }

  const searchTerm = query.trim().toLowerCase()

  return pharmacy.inventory
    .map((item) => {
      const medicine = medicines.find(
        (medicineItem) => medicineItem.id === item.medicineId
      )

      if (!medicine) {
        return null
      }

      return {
        ...medicine,
        availability: item.availability,
        price: item.price,
        lastUpdated: item.lastUpdated,
      }
    })
    .filter(Boolean)
    .filter((medicine) => {
      if (!searchTerm) {
        return true
      }

      return [
        medicine.name,
        medicine.genericName,
        medicine.brandName,
      ].some((value) =>
        value?.toLowerCase().includes(searchTerm)
      )
    })
}