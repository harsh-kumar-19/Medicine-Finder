
import PharmacyStatCard from './PharmacyStatCard'

function PharmacyStats({ inventory = [] }) {
  const stats = [
    {
      title: 'Total Listed Medicines',
      value: inventory.length,
      description: 'Medicines in your inventory',
      type: 'total',
    },
    {
      title: 'In-Stock Medicines',
      value: inventory.filter(
        (medicine) => medicine.status === 'IN_STOCK'
      ).length,
      description: 'Sufficient stock available',
      type: 'inStock',
    },
    {
      title: 'Low-Stock Medicines',
      value: inventory.filter(
        (medicine) => medicine.status === 'LOW_STOCK'
      ).length,
      description: 'Stock needs attention',
      type: 'lowStock',
    },
    {
      title: 'Out-of-Stock Medicines',
      value: inventory.filter(
        (medicine) => medicine.status === 'OUT_OF_STOCK'
      ).length,
      description: 'Stock quantity is zero',
      type: 'outOfStock',
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <PharmacyStatCard key={stat.type} {...stat} />
      ))}
    </div>
  )
}

export default PharmacyStats
