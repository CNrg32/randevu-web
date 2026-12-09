import { Link } from 'react-router-dom'

import type { Appointment, AppointmentStatus } from '../interfaces/Appointment'
import { CATEGORY_EMOJI, CATEGORY_LABELS, formatDate, formatTl } from '../utils/labels'
import StatusBadge from './StatusBadge'

interface Props {
  appointment: Appointment
  onStatusChange: (status: AppointmentStatus) => void
  onDelete: () => void
}

export default function AppointmentCard({ appointment: a, onStatusChange, onDelete }: Props) {
  const active = a.status === 'pending' || a.status === 'confirmed'
  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center">
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-slate-100 text-2xl" title={CATEGORY_LABELS[a.category]}>
          {CATEGORY_EMOJI[a.category]}
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate font-semibold text-slate-900">{a.customerName}</h3>
            <StatusBadge status={a.status} />
          </div>
          <p className="truncate text-sm text-slate-600">
            {a.businessName} · {a.service}
            {a.price > 0 && <span className="font-semibold text-slate-800"> · {formatTl(a.price)}</span>}
          </p>
          <p className="text-sm font-medium text-brand-700">{formatDate(a.date, a.time)}</p>
          {a.note && <p className="mt-1 truncate text-xs text-slate-500">“{a.note}”</p>}
        </div>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
        {a.status === 'pending' && (
          <button onClick={() => onStatusChange('confirmed')} className="rounded-lg bg-brand-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-brand-700">
            Onayla
          </button>
        )}
        {active && (
          <button onClick={() => onStatusChange('completed')} className="rounded-lg border border-emerald-300 px-3 py-1.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-50">
            Tamamlandı
          </button>
        )}
        <Link to={`/duzenle/${a.id}`} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
          Düzenle
        </Link>
        <button onClick={onDelete} className="rounded-lg border border-rose-200 px-3 py-1.5 text-sm font-semibold text-rose-600 hover:bg-rose-50" aria-label={`${a.customerName} randevusunu sil`}>
          Sil
        </button>
      </div>
    </article>
  )
}
