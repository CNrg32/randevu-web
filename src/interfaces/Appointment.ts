export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'canceled'

export type BusinessCategory = 'berber' | 'kuafor' | 'guzellik' | 'restoran' | 'internet_cafe' | 'diger'

export interface Appointment {
  id: string
  customerName: string
  customerPhone: string
  businessName: string
  category: BusinessCategory
  service: string
  price: number
  /** YYYY-MM-DD */
  date: string
  /** HH:MM */
  time: string
  status: AppointmentStatus
  note: string
  createdAt: string
  updatedAt: string
}

/** Form ile oluşturulan / güncellenen alanlar */
export type AppointmentInput = Omit<Appointment, 'id' | 'createdAt' | 'updatedAt'>

export interface AppointmentFilters {
  search: string
  status: AppointmentStatus | 'all'
  category: BusinessCategory | 'all'
  date: 'all' | 'today' | 'upcoming' | 'past'
  sort: 'date-asc' | 'date-desc' | 'price-desc' | 'created-desc'
}
