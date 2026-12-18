
import { medicines as medicineData } from '../data/mock/medicineData'

function getAvailability(status) {
  return ['IN_STOCK', 'LOW_STOCK'].includes(status)
    ? 'available'
    : 'unavailable'
}

function normalizeName(value) {
  return (value || '').trim().toLowerCase()
}

export function searchMedicines(
  filters = {},
  ownerInventory = [],
  ownerProfile = {}
) {
  const {
    query = '',
    form = '',
    availability = '',
    location = '',
    sort = '',
  } = filters

  const searchTerm = query.trim().toLowerCase()
  const selectedLocation = location.trim().toLowerCase()

  const updatedMedicines = medicineData.map((medicine) => {
    const ownerItem = ownerInventory.find(
      (item) => normalizeName(item.name) === normalizeName(medicine.name)
    )

    if (!ownerItem) return medicine

    return {
      ...medicine,
      brandName: ownerItem.brand || medicine.brandName,
      genericName: ownerItem.genericName || medicine.genericName,
      strength: ownerItem.strength || medicine.strength,
      form: ownerItem.form || medicine.form,
      availability: getAvailability(ownerItem.status),
      price: ownerItem.price,
      lastUpdated: ownerItem.lastUpdated,
      packSize: ownerItem.packSize,
      stockQuantity: ownerItem.quantity,
    }
  })

  const additionalMedicines = ownerInventory
    .filter(
      (item) =>
        !medicineData.some(
          (medicine) =>
            normalizeName(medicine.name) === normalizeName(item.name)
        )
    )
    .map((item) => ({
      id: `owner-${item.id}`,
      name: item.name,
      genericName: item.genericName,
      brandName: item.brand,
      strength: item.strength,
      form: item.form,
      packSize: item.packSize,
      availability: getAvailability(item.status),
      price: item.price,
      location: ownerProfile.address || 'Dehradun',
      lastUpdated: item.lastUpdated,
      stockQuantity: item.quantity,
    }))

  let results = [...updatedMedicines, ...additionalMedicines].filter(
    (medicine) => {
      const matchesSearch =
        !searchTerm ||
        medicine.name?.toLowerCase().includes(searchTerm) ||
        medicine.genericName?.toLowerCase().includes(searchTerm) ||
        medicine.brandName?.toLowerCase().includes(searchTerm)

      const matchesForm =
        !form || medicine.form?.toLowerCase() === form.toLowerCase()

      const matchesAvailability =
        !availability || medicine.availability === availability

      const matchesLocation =
        !selectedLocation ||
        medicine.location?.toLowerCase().includes(selectedLocation)

      return (
        matchesSearch &&
        matchesForm &&
        matchesAvailability &&
        matchesLocation
      )
    }
  )

  if (sort === 'price-low-high') {
    results.sort((a, b) => {
      if (a.price == null) return 1
      if (b.price == null) return -1
      return Number(a.price) - Number(b.price)
    })
  }

  if (sort === 'price-high-low') {
    results.sort((a, b) => {
      if (a.price == null) return 1
      if (b.price == null) return -1
      return Number(b.price) - Number(a.price)
    })
  }

  return results
}
