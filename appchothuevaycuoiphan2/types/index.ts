export interface WeddingDress {
  id: string
  name: string
  category: "white-dress" | "ao-dai" | "suit" | "accessories"
  images: string[]
  description: string
  material: string
  sizes: string[]
  price: number
  status: "available" | "rented" | "damaged" | "maintenance" | "repair-needed"
  condition: "new" | "used" | "minor-damage"
  rentCount: number
  maxRentCount: number
  damageHistory: DamageRecord[]
  createdAt: string
  updatedAt: string
}

export interface DamageRecord {
  id: string
  date: string
  description: string
  repairCost: number
  status: "pending" | "repaired" | "unrepairable"
}

export interface Customer {
  id: string
  name: string
  phone: string
  email: string
  cccd: string
  address: string
  totalOrders: number
  totalSpent: number
  vipLevel: "normal" | "silver" | "gold" | "diamond"
  createdAt: string
}

export interface RentalOrder {
  id: string
  customerId: string
  customer: Customer
  dresses: WeddingDress[]
  selectedSizes: { [dressId: string]: string }
  startDate: string
  endDate: string
  deposit: number
  totalPrice: number
  remainingAmount: number
  compensationFee: number
  status: "deposited" | "received" | "returned" | "completed" | "cancelled"
  notes: string
  damageNotes: string
  createdAt: string
  completedAt?: string
  paymentMethod: "bank-transfer" | "cash"
}

export interface ComboOffer {
  id: string
  name: string
  description: string
  dressIds: string[]
  originalPrice: number
  discountPrice: number
  accessories: string[]
  validFrom: string
  validTo: string
  isActive: boolean
}

export interface ReportData {
  popularDresses: { dress: WeddingDress; rentCount: number; revenue: number }[]
  monthlyRevenue: { month: string; revenue: number; orders: number }[]
  damagedDresses: { dress: WeddingDress; damageCount: number; repairCost: number }[]
  vipCustomers: { customer: Customer; totalOrders: number; totalSpent: number }[]
  orderStatus: { status: string; count: number; percentage: number }[]
}
