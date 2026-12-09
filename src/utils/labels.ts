import type { AppointmentStatus, BusinessCategory } from '../interfaces/Appointment'

export const STATUS_LABELS: Record<AppointmentStatus, string> = {
  pending: 'Onay bekliyor',
  confirmed: 'Onaylandı',
  completed: 'Tamamlandı',
  canceled: 'İptal edildi',
}

export const STATUS_STYLES: Record<AppointmentStatus, string> = {
  pending: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  confirmed: 'bg-brand-50 text-brand-700 ring-brand-600/20',
  completed: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  canceled: 'bg-rose-50 text-rose-700 ring-rose-600/20',
}

export const CATEGORY_LABELS: Record<BusinessCategory, string> = {
  berber: 'Berber',
  kuafor: 'Kuaför',
  guzellik: 'Güzellik',
  restoran: 'Restoran',
  internet_cafe: 'İnternet Cafe',
  diger: 'Diğer',
}

export const CATEGORY_EMOJI: Record<BusinessCategory, string> = {
  berber: '💈',
  kuafor: '💇',
  guzellik: '💅',
  restoran: '🍽️',
  internet_cafe: '🎮',
  diger: '🏪',
}

const tl = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 })
export const formatTl = (v: number) => tl.format(v)

export function formatDate(date: string, time?: string) {
  const d = new Date(`${date}T${time ?? '00:00'}`)
  return new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'long',
    weekday: 'long',
    ...(time ? { hour: '2-digit', minute: '2-digit' } : {}),
  }).format(d)
}

/** Yerel saat diliminde bugünün tarihi (YYYY-MM-DD) */
export function todayIso() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
