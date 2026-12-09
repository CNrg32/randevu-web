import { HashRouter, Route, Routes } from 'react-router-dom'

import Navbar from './components/Navbar'
import { AppointmentsProvider } from './hooks/AppointmentsContext'
import { ToastProvider } from './hooks/ToastContext'
import AboutPage from './pages/AboutPage'
import AppointmentsPage from './pages/AppointmentsPage'
import EditAppointmentPage from './pages/EditAppointmentPage'
import NewAppointmentPage from './pages/NewAppointmentPage'

// GitHub Pages sunucu tarafı yönlendirme desteklemediği için HashRouter kullanılır (/#/yeni gibi).
export default function App() {
  return (
    <HashRouter>
      <AppointmentsProvider>
        <ToastProvider>
          <Navbar />
          <main className="mx-auto max-w-6xl px-4 py-6 sm:py-8">
            <Routes>
              <Route path="/" element={<AppointmentsPage />} />
              <Route path="/yeni" element={<NewAppointmentPage />} />
              <Route path="/duzenle/:id" element={<EditAppointmentPage />} />
              <Route path="/hakkinda" element={<AboutPage />} />
              <Route path="*" element={<AppointmentsPage />} />
            </Routes>
          </main>
          <footer className="py-8 text-center text-xs text-slate-400">Randevu · React + Tailwind CSS · Veriler tarayıcınızda saklanır</footer>
        </ToastProvider>
      </AppointmentsProvider>
    </HashRouter>
  )
}
