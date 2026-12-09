import { useNavigate } from 'react-router-dom'

import AppointmentForm from '../components/AppointmentForm'
import { useAppointmentStore } from '../hooks/AppointmentsContext'
import { useToast } from '../hooks/ToastContext'

export default function NewAppointmentPage() {
  const { add } = useAppointmentStore()
  const toast = useToast()
  const navigate = useNavigate()

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Yeni randevu</h1>
        <p className="text-sm text-slate-500">Müşteri bilgilerini ve randevu zamanını girin.</p>
      </div>
      <AppointmentForm
        isNew
        submitLabel="Randevuyu kaydet"
        onCancel={() => navigate('/')}
        onSubmit={(value) => {
          add(value)
          toast('Randevu eklendi')
          navigate('/')
        }}
      />
    </div>
  )
}
