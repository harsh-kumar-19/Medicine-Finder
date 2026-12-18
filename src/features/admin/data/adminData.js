
export const initialAdminUsers = [
  {
    id: 1,
    name: 'Demo Customer',
    email: 'customer@demo.com',
    role: 'customer',
    status: 'ACTIVE',
  },
  {
    id: 2,
    name: 'Demo Pharmacy Owner',
    email: 'owner@demo.com',
    role: 'pharmacy_owner',
    status: 'ACTIVE',
  },
  {
    id: 3,
    name: 'Demo Admin',
    email: 'admin@demo.com',
    role: 'admin',
    status: 'ACTIVE',
  },
  {
    id: 4,
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    role: 'customer',
    status: 'ACTIVE',
  },
  {
    id: 5,
    name: 'Amit Verma',
    email: 'amit@example.com',
    role: 'pharmacy_owner',
    status: 'DISABLED',
  },
]

export const initialAdminPharmacies = [
  {
    id: 1,
    name: 'City Care Pharmacy',
    ownerName: 'Demo Pharmacy Owner',
    email: 'owner@demo.com',
    phone: '+919000000001',
    address: 'Clock Tower, Dehradun',
    status: 'APPROVED',
    registeredOn: '2026-12-10',
  },
  {
    id: 2,
    name: 'HealthPlus Medical Store',
    ownerName: 'Rahul Medical',
    email: 'healthplus@example.com',
    phone: '+919000000002',
    address: 'Rajpur Road, Dehradun',
    status: 'PENDING',
    registeredOn: '2026-12-15',
  },
  {
    id: 3,
    name: 'WellCare Pharmacy',
    ownerName: 'Amit Kumar',
    email: 'wellcare@example.com',
    phone: '+919000000003',
    address: 'Paltan Bazaar, Dehradun',
    status: 'REJECTED',
    registeredOn: '2026-12-12',
  },
  {
    id: 4,
    name: 'Shivam Medical Store',
    ownerName: 'Shivam Singh',
    email: 'shivam@example.com',
    phone: '+919000000004',
    address: 'Har Ki Pauri Road, Haridwar',
    status: 'PENDING',
    registeredOn: '2026-12-17',
  },
]

export const initialAdminReports = [
  {
    id: 1,
    pharmacyName: 'HealthPlus Medical Store',
    reportedBy: 'Rahul Sharma',
    reason: 'Incorrect medicine availability information',
    status: 'PENDING',
    reportedOn: '2026-12-16',
  },
  {
    id: 2,
    pharmacyName: 'WellCare Pharmacy',
    reportedBy: 'Demo Customer',
    reason: 'Incorrect contact information',
    status: 'PENDING',
    reportedOn: '2026-12-17',
  },
  {
    id: 3,
    pharmacyName: 'City Care Pharmacy',
    reportedBy: 'Rahul Sharma',
    reason: 'Outdated medicine price',
    status: 'RESOLVED',
    reportedOn: '2026-12-14',
  },
]

export const initialAdminStats = {
  totalAvailabilityRequests: 24,
}
