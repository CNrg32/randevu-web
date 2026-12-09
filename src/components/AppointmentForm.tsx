import { useState, type FormEvent } from 'react'

import type { AppointmentInput, BusinessCategory } from '../interfaces/Appointment'
import { CATEGORY_LABELS, STATUS_LABELS, todayIso } from '../utils/labels'

const input =
  'mt-1 block h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-slate-800 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20'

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

type Errors = Partial<Record<keyof AppointmentInput, string>>

function validate(v: AppointmentInput, isNew: boolean): Errors {
  const e: Errors = {}
  if (v.customerName.trim().length < 3) e.customerName = 'Müşteri adını girin (en az 3 karakter)'
  if (v.customerPhone.replace(/\D/g, '').length < 10) e.customerPhone = 'Geçerli bir telefon numarası girin'
  if (v.businessName.trim().length < 2) e.businessName = 'İşletme adını girin'
  if (v.service.trim().length < 2) e.service = 'Hizmeti girin'
  if (!Number.isFinite(v.price) || v.price < 0) e.price = 'Fiyat 0 veya daha büyük olmalı'
  if (!v.date) e.date = 'Tarih seçin'
  else if (isNew && v.date < todayIso()) e.date = 'Geçmiş bir tarihe randevu eklenemez'
  if (!v.time) e.time = 'Saat seçin'
  return e
}

interface Props {
  initial?: AppointmentInput
  submitLabel: string
  isNew?: boolean
  onSubmit: (value: AppointmentInput) => void
  onCancel: () => void
}

export default function AppointmentForm({ initial = EMPTY_APPOINTMENT, submitLabel, isNew = false, onSubmit, onCancel }: Props) {
  const [value, setValue] = useState<AppointmentInput>(initial)
  const [errors, setErrors] = useState<Errors>({})

  const set = <K extends keyof AppointmentInput>(key: K, v: AppointmentInput[K]) => {
    setValue((prev) => ({ ...prev, [key]: v }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate(value, isNew)
    setErrors(found)
    if (Object.keys(found).length) return
    onSubmit({
      ...value,
      customerName: value.customerName.trim(),
      businessName: value.businessName.trim(),
      service: value.service.trim(),
      note: value.note.trim(),
    })
  }

  const field = (key: keyof AppointmentInput, label: string, control: React.ReactNode, span = '') => (
    <label className={`block ${span}`}>
      <span className="text-sm font-medium text-slate-700">{label}</span>
      {control}
      {errors[key] && <span className="mt-1 block text-xs font-medium text-rose-600">{errors[key]}</span>}
    </label>
  )

  return (
    <form onSubmit={submit} noValidate className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-2 sm:p-6">
      {field('customerName', 'Müşteri adı soyadı',
        <input className={input} value={value.customerName} onChange={(e) => set('customerName', e.target.value)} autoComplete="name" />)}
      {field('customerPhone', 'Telefon',
        <input className={input} type="tel" placeholder="05xx xxx xx xx" value={value.customerPhone} onChange={(e) => set('customerPhone', e.target.value)} autoComplete="tel" />)}
      {field('businessName', 'İşletme',
        <input className={input} value={value.businessName} onChange={(e) => set('businessName', e.target.value)} />)}
      {field('category', 'Kategori',
        <select className={input} value={value.category} onChange={(e) => set('category', e.target.value as BusinessCategory)}>
          {Object.entries(CATEGORY_LABELS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
        </select>)}
      {field('service', 'Hizmet',
        <input className={input} placeholder="ör. Saç kesimi, 4 kişilik masa" value={value.service} onChange={(e) => set('service', e.target.value)} />)}
      {field('price', 'Ücret (₺)',
        <input className={input} type="number" min={0} step={10} value={Number.isNaN(value.price) ? '' : value.price} onChange={(e) => set('price', e.target.valueAsNumber)} />)}
      {field('date', 'Tarih',
        <input className={input} type="date" min={isNew ? todayIso() : undefined} value={value.date} onChange={(e) => set('date', e.target.value)} />)}
      {field('time', 'Saat',
        <input className={input} type="time" step={900} value={value.time} onChange={(e) => set('time', e.target.value)} />)}
      {field('status', 'Durum',
        <select className={input} value={value.status} onChange={(e) => set('status', e.target.value as AppointmentInput['status'])}>
          {Object.entries(STATUS_LABELS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
        </select>, 'sm:col-span-2')}
      {field('note', 'Not (isteğe bağlı)',
        <textarea className={`${input} h-24 py-2`} value={value.note} onChange={(e) => set('note', e.target.value)} />, 'sm:col-span-2')}

      <div className="flex flex-col-reverse gap-2 sm:col-span-2 sm:flex-row sm:justify-end">
        <button type="button" onClick={onCancel} className="h-11 rounded-lg px-5 font-semibold text-slate-600 hover:bg-slate-100">
          Vazgeç
        </button>
        <button type="submit" className="h-11 rounded-lg bg-brand-600 px-6 font-semibold text-white shadow-sm hover:bg-brand-700">
          {submitLabel}
        </button>
      </div>
    </form>
  )
}
