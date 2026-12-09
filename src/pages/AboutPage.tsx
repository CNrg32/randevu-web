import { useState } from 'react'

import ConfirmDialog from '../components/ConfirmDialog'
import { useAppointmentStore } from '../hooks/AppointmentsContext'
import { useToast } from '../hooks/ToastContext'

const features = [
  ['➕', 'Ekle', 'Yeni randevu formu, alan doğrulamalı'],
  ['📋', 'Listele', 'Arama, tarih / durum / kategori filtresi ve sıralama'],
  ['✏️', 'Güncelle', 'Randevu düzenleme ve tek tıkla durum değiştirme'],
  ['🗑️', 'Sil', 'Onay penceresiyle güvenli silme'],
]

export default function AboutPage() {
  const { reset } = useAppointmentStore()
  const toast = useToast()
  const [confirm, setConfirm] = useState(false)

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Hakkında</h1>
        <p className="mt-2 text-slate-600">
          <b>Randevu</b>; berber, kuaför, güzellik salonu, restoran ve internet cafe gibi işletmelerin randevularını tek
          yerden yönetmesi için hazırlanmış bir web paneli. Web Geliştirme (JavaScript) eğitimi kapsamında React,
          TypeScript ve Tailwind CSS ile geliştirildi. Veriler tarayıcınızın <b>LocalStorage</b> alanında saklanır.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {features.map(([icon, title, text]) => (
          <div key={title} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-2xl">{icon}</p>
            <h2 className="mt-2 font-semibold text-slate-900">{title}</h2>
            <p className="text-sm text-slate-500">{text}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600 shadow-sm">
        <h2 className="font-semibold text-slate-900">Teknolojiler</h2>
        <p className="mt-1">React 19 · TypeScript · Vite · Tailwind CSS 4 · React Router · LocalStorage · GitHub Pages</p>
      </div>

      <button onClick={() => setConfirm(true)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
        Örnek verileri yeniden yükle
      </button>

      <ConfirmDialog
        open={confirm}
        title="Örnek veriler yüklensin mi?"
        message="Mevcut tüm randevular silinip yerine örnek randevular yüklenecek."
        confirmLabel="Yükle"
        onCancel={() => setConfirm(false)}
        onConfirm={() => {
          reset()
          setConfirm(false)
          toast('Örnek veriler yüklendi')
        }}
      />
    </div>
  )
}
