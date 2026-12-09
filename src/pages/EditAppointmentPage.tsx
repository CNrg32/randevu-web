import { Link, useNavigate, useParams } from 'react-router-dom'

import AppointmentForm from '../components/AppointmentForm'
import EmptyState from '../components/EmptyState'
import { useAppointmentStore } from '../hooks/AppointmentsContext'
import { useToast } from '../hooks/ToastContext'

export default function EditAppointmentPage() {
  const { id } = useParams()
  const { appointments, update } = useAppointmentStore()
  const toast = useToast()
  const navigate = useNavigate()
  const appointment = appointments.find((a) => a.id === id)

  if (!appointment) {
    return (
      <EmptyState
        title="Randevu bulunamadı"
        text="Bu randevu silinmiş olabilir."
        action={<Link to="/" className="font-semibold text-brand-700 hover:underline">Randevulara dön</Link>}
      />
    )
  }

  // Formda yalnızca düzenlenebilir alanlar gösterilir.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { id: _id, createdAt, updatedAt, ...editable } = appointment

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Randevuyu düzenle</h1>
        <p className="text-sm text-slate-500">
          Oluşturulma: {new Date(createdAt).toLocaleString('tr-TR')} · Son güncelleme: {new Date(updatedAt).toLocaleString('tr-TR')}
        </p>
      </div>
      <AppointmentForm
        initial={editable}
        submitLabel="Değişiklikleri kaydet"
        onCancel={() => navigate('/')}
        onSubmit={(value) => {
          update(appointment.id, value)
          toast('Randevu güncellendi')
          navigate('/')
        }}
      />
    </div>
  )
}
