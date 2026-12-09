import { useCallback, useEffect, useState } from 'react'

import { createSeed } from '../data/seed'
import type { Appointment, AppointmentInput } from '../interfaces/Appointment'

const STORAGE_KEY = 'randevu.appointments.v1'

function load(): Appointment[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) return createSeed()
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : createSeed()
  } catch {
    return createSeed()
  }
}

function newId() {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

/** Randevular için ekle / listele / güncelle / sil işlemleri. Veriler LocalStorage'da saklanır. */
export function useAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>(load)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments))
    } catch {
      // Gizli sekme vb. durumlarda depolama kullanılamayabilir; uygulama bellekte çalışmaya devam eder.
    }
  }, [appointments])

  const add = useCallback((input: AppointmentInput) => {
    const now = new Date().toISOString()
    const created: Appointment = { ...input, id: newId(), createdAt: now, updatedAt: now }
    setAppointments((list) => [created, ...list])
    return created
  }, [])

  const update = useCallback((id: string, changes: Partial<AppointmentInput>) => {
    setAppointments((list) =>
      list.map((a) => (a.id === id ? { ...a, ...changes, updatedAt: new Date().toISOString() } : a)),
    )
  }, [])

  const remove = useCallback((id: string) => {
    setAppointments((list) => list.filter((a) => a.id !== id))
  }, [])

  const reset = useCallback(() => setAppointments(createSeed()), [])

  return { appointments, add, update, remove, reset }
}
