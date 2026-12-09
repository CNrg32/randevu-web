import { createContext, useContext, type ReactNode } from 'react'

import { useAppointments } from './useAppointments'

type Store = ReturnType<typeof useAppointments>

const AppointmentsContext = createContext<Store | null>(null)

export function AppointmentsProvider({ children }: { children: ReactNode }) {
  const store = useAppointments()
  return <AppointmentsContext.Provider value={store}>{children}</AppointmentsContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAppointmentStore() {
  const store = useContext(AppointmentsContext)
  if (!store) throw new Error('useAppointmentStore, AppointmentsProvider içinde kullanılmalı')
  return store
}
