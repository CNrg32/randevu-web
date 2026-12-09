import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

import AppointmentCard from '../components/AppointmentCard'
import ConfirmDialog from '../components/ConfirmDialog'
import EmptyState from '../components/EmptyState'
import FilterBar from '../components/FilterBar'
import StatsCards from '../components/StatsCards'
import { useAppointmentStore } from '../hooks/AppointmentsContext'
import { useToast } from '../hooks/ToastContext'
import type { Appointment, AppointmentFilters } from '../interfaces/Appointment'
import { STATUS_LABELS, todayIso } from '../utils/labels'

const DEFAULT_FILTERS: AppointmentFilters = { search: '', status: 'all', category: 'all', date: 'all', sort: 'date-asc' }

function applyFilters(list: Appointment[], f: AppointmentFilters) {
  const today = todayIso()
  const q = f.search.trim().toLocaleLowerCase('tr')
  const key = (a: Appointment) => `${a.date}T${a.time}`

  return list
    .filter((a) => f.status === 'all' || a.status === f.status)
    .filter((a) => f.category === 'all' || a.category === f.category)
    .filter((a) => {
      if (f.date === 'today') return a.date === today
      if (f.date === 'upcoming') return a.date >= today
      if (f.date === 'past') return a.date < today
      return true
    })
    .filter((a) => !q || [a.customerName, a.businessName, a.service, a.customerPhone].some((s) => s.toLocaleLowerCase('tr').includes(q)))
    .sort((a, b) => {
      switch (f.sort) {
        case 'date-desc':
          return key(b).localeCompare(key(a))
        case 'price-desc':
          return b.price - a.price
        case 'created-desc':
          return b.createdAt.localeCompare(a.createdAt)
        default:
          return key(a).localeCompare(key(b))
      }
    })
}

export default function AppointmentsPage() {
  const { appointments, update, remove, reset } = useAppointmentStore()
  const toast = useToast()
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [toDelete, setToDelete] = useState<Appointment | null>(null)

  const visible = useMemo(() => applyFilters(appointments, filters), [appointments, filters])
  const filtered = JSON.stringify(filters) !== JSON.stringify(DEFAULT_FILTERS)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Randevular</h1>
          <p className="text-sm text-slate-500">İşletmenize gelen randevuları ekleyin, düzenleyin ve takip edin.</p>
        </div>
        <Link to="/yeni" className="rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-700">
          + Yeni randevu
        </Link>
      </div>

      <StatsCards appointments={appointments} />

      <FilterBar value={filters} onChange={setFilters} />

      <div className="flex items-center justify-between text-sm text-slate-500">
        <span>
          {visible.length} randevu listeleniyor{filtered && ` (toplam ${appointments.length})`}
        </span>
        {filtered && (
          <button onClick={() => setFilters(DEFAULT_FILTERS)} className="font-semibold text-brand-700 hover:underline">
            Filtreleri temizle
          </button>
        )}
      </div>

      {visible.length === 0 ? (
        appointments.length === 0 ? (
          <EmptyState
            title="Henüz randevu yok"
            text="İlk randevuyu ekleyerek başlayın ya da örnek verileri yükleyin."
            action={
              <div className="flex justify-center gap-2">
                <Link to="/yeni" className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white">Randevu ekle</Link>
                <button onClick={reset} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700">Örnek verileri yükle</button>
              </div>
            }
          />
        ) : (
          <EmptyState title="Sonuç bulunamadı" text="Arama veya filtreleri değiştirmeyi deneyin." />
        )
      ) : (
        <div className="space-y-3">
          {visible.map((a) => (
            <AppointmentCard
              key={a.id}
              appointment={a}
              onStatusChange={(status) => {
                update(a.id, { status })
                toast(`${a.customerName}: ${STATUS_LABELS[status]}`)
              }}
              onDelete={() => setToDelete(a)}
            />
          ))}
        </div>
      )}

      <ConfirmDialog
        open={toDelete !== null}
        title="Randevu silinsin mi?"
        message={toDelete ? `${toDelete.customerName} – ${toDelete.businessName} randevusu kalıcı olarak silinecek.` : ''}
        onCancel={() => setToDelete(null)}
        onConfirm={() => {
          if (toDelete) {
            remove(toDelete.id)
            toast('Randevu silindi', 'danger')
          }
          setToDelete(null)
        }}
      />
    </div>
  )
}
