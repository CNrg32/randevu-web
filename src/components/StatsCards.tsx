import type { Appointment } from '../interfaces/Appointment'
import { formatTl, todayIso } from '../utils/labels'

export default function StatsCards({ appointments }: { appointments: Appointment[] }) {
  const today = todayIso()
  const active = appointments.filter((a) => a.status === 'pending' || a.status === 'confirmed')
  const stats = [
    { label: 'Bugün', value: active.filter((a) => a.date === today).length, hint: 'aktif randevu' },
    { label: 'Yaklaşan', value: active.filter((a) => a.date >= today).length, hint: 'onaylı + bekleyen' },
    { label: 'Onay bekleyen', value: appointments.filter((a) => a.status === 'pending').length, hint: 'işlem bekliyor' },
    {
      label: 'Tamamlanan ciro',
      value: formatTl(appointments.filter((a) => a.status === 'completed').reduce((s, a) => s + a.price, 0)),
      hint: 'tamamlanan randevular',
    },
  ]
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm font-medium text-slate-500">{s.label}</p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900">{s.value}</p>
          <p className="text-xs text-slate-400">{s.hint}</p>
        </div>
      ))}
    </div>
  )
}
