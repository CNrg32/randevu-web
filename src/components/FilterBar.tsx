import type { AppointmentFilters } from '../interfaces/Appointment'
import { CATEGORY_LABELS, STATUS_LABELS } from '../utils/labels'

const input =
  'h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20'

interface Props {
  value: AppointmentFilters
  onChange: (next: AppointmentFilters) => void
}

export default function FilterBar({ value, onChange }: Props) {
  const set = <K extends keyof AppointmentFilters>(key: K, v: AppointmentFilters[K]) => onChange({ ...value, [key]: v })

  return (
    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto_auto_auto]">
      <input
        type="search"
        className={input}
        placeholder="Müşteri, işletme veya hizmet ara…"
        value={value.search}
        onChange={(e) => set('search', e.target.value)}
        aria-label="Ara"
      />
      <select className={input} value={value.date} onChange={(e) => set('date', e.target.value as AppointmentFilters['date'])} aria-label="Tarih">
        <option value="all">Tüm tarihler</option>
        <option value="today">Bugün</option>
        <option value="upcoming">Yaklaşan</option>
        <option value="past">Geçmiş</option>
      </select>
      <select className={input} value={value.status} onChange={(e) => set('status', e.target.value as AppointmentFilters['status'])} aria-label="Durum">
        <option value="all">Tüm durumlar</option>
        {Object.entries(STATUS_LABELS).map(([k, label]) => (
          <option key={k} value={k}>
            {label}
          </option>
        ))}
      </select>
      <select className={input} value={value.category} onChange={(e) => set('category', e.target.value as AppointmentFilters['category'])} aria-label="Kategori">
        <option value="all">Tüm kategoriler</option>
        {Object.entries(CATEGORY_LABELS).map(([k, label]) => (
          <option key={k} value={k}>
            {label}
          </option>
        ))}
      </select>
      <select className={input} value={value.sort} onChange={(e) => set('sort', e.target.value as AppointmentFilters['sort'])} aria-label="Sıralama">
        <option value="date-asc">Tarih (yakın → uzak)</option>
        <option value="date-desc">Tarih (uzak → yakın)</option>
        <option value="price-desc">Fiyat (yüksek → düşük)</option>
        <option value="created-desc">Son eklenen</option>
      </select>
    </div>
  )
}
