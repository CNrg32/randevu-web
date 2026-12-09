import type { Appointment } from '../interfaces/Appointment'
import { todayIso } from '../utils/labels'

function addDays(days: number) {
  const d = new Date(`${todayIso()}T12:00`)
  d.setDate(d.getDate() + days)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/** İlk açılışta LocalStorage boşsa yüklenen örnek randevular (tarihler bugüne göre hesaplanır). */
export function createSeed(): Appointment[] {
  const now = new Date().toISOString()
  const rows: Omit<Appointment, 'id' | 'createdAt' | 'updatedAt'>[] = [
    { customerName: 'Ahmet Yılmaz', customerPhone: '0532 111 22 33', businessName: 'Makas Berber', category: 'berber', service: 'Saç + Sakal', price: 500, date: todayIso(), time: '14:00', status: 'confirmed', note: '' },
    { customerName: 'Elif Demir', customerPhone: '0541 222 33 44', businessName: 'İpek Güzellik Salonu', category: 'guzellik', service: 'Kalıcı Oje', price: 550, date: todayIso(), time: '16:30', status: 'pending', note: 'Açık renk tercih ediyor' },
    { customerName: 'Burak Kaya', customerPhone: '0505 333 44 55', businessName: 'Pixel Net Cafe', category: 'internet_cafe', service: 'VIP PC · 3 saat', price: 300, date: addDays(1), time: '20:00', status: 'confirmed', note: '' },
    { customerName: 'Zeynep Arslan', customerPhone: '0533 444 55 66', businessName: 'Lezzet Sofrası', category: 'restoran', service: '4 kişilik masa', price: 0, date: addDays(2), time: '19:30', status: 'confirmed', note: 'Cam kenarı' },
    { customerName: 'Mert Şahin', customerPhone: '0542 555 66 77', businessName: 'Makas Berber', category: 'berber', service: 'Saç Kesimi', price: 350, date: addDays(3), time: '11:00', status: 'pending', note: '' },
    { customerName: 'Selin Aydın', customerPhone: '0535 666 77 88', businessName: 'Studio Kuaför', category: 'kuafor', service: 'Fön + Bakım', price: 650, date: addDays(-1), time: '15:00', status: 'completed', note: '' },
    { customerName: 'Can Öztürk', customerPhone: '0544 777 88 99', businessName: 'Makas Berber', category: 'berber', service: 'Sakal Tıraşı', price: 200, date: addDays(-2), time: '10:30', status: 'canceled', note: 'Müşteri iptal etti' },
  ]
  return rows.map((r, i) => ({ ...r, id: `seed-${i + 1}`, createdAt: now, updatedAt: now }))
}
