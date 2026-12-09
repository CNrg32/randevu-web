import type { AppointmentInput } from '../interfaces/Appointment'
import { todayIso } from '../utils/labels'

export const EMPTY_APPOINTMENT: AppointmentInput = {
  customerName: '',
  customerPhone: '',
  businessName: '',
  category: 'berber',
  service: '',
  price: 0,
  date: todayIso(),
  time: '10:00',
  status: 'pending',
  note: '',
}
