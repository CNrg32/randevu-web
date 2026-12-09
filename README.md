# Randevu · Randevu Yönetim Paneli

Berber, kuaför, güzellik salonu, restoran ve internet cafe gibi işletmelerin randevularını tek yerden yönetmesi için
hazırlanmış bir web uygulaması. Web Geliştirme (JavaScript) eğitimi proje çalışmasıdır.

**Canlı site:** https://cnrg32.github.io/randevu-web/

![Randevular](docs/screenshots/randevular.png)

## Özellikler

| İşlem | Nerede |
|---|---|
| **Ekle** | *+ Yeni randevu* formu, alan doğrulamalı (geçmiş tarih, eksik bilgi, geçersiz telefon kontrolü) |
| **Listele** | Ana sayfa: arama, tarih / durum / kategori filtresi, 4 farklı sıralama, özet kartları |
| **Güncelle** | *Düzenle* sayfası ve kartlardaki *Onayla* / *Tamamlandı* butonları |
| **Sil** | *Sil* butonu, onay penceresiyle |

- Veriler tarayıcının **LocalStorage** alanında saklanır; sayfa yenilense de kaybolmaz
- İlk açılışta örnek randevular yüklenir (Hakkında sayfasından yeniden yüklenebilir)
- Mobil uyumlu (responsive) tasarım, bildirim (toast) mesajları, klavye ile kapatılabilen onay penceresi

## Kullanılan Teknolojiler

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev) (geliştirme sunucusu ve derleme)
- [Tailwind CSS 4](https://tailwindcss.com)
- [React Router](https://reactrouter.com) (sayfa geçişleri)
- LocalStorage (veri saklama)
- GitHub Pages + GitHub Actions (yayın)

## Kurulum ve Çalıştırma

Gereksinim: Node.js 20 veya üzeri.

```bash
git clone https://github.com/CNrg32/randevu-web.git
cd randevu-web
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini açın. Üretim derlemesi için `npm run build`, derlemeyi önizlemek için
`npm run preview`.

## Klasör Yapısı

```
src/
├── components/   # Navbar, AppointmentCard, AppointmentForm, FilterBar, StatsCards, ConfirmDialog, ...
├── pages/        # AppointmentsPage (listeleme), NewAppointmentPage (ekleme),
│                 # EditAppointmentPage (güncelleme), AboutPage
├── interfaces/   # Appointment.ts – veri tipleri
├── hooks/        # useAppointments (LocalStorage CRUD), context'ler
├── data/         # örnek veriler
└── utils/        # etiketler ve biçimlendirme yardımcıları
```

## Ekran Görüntüleri

| Yeni randevu | Düzenleme | Mobil |
|---|---|---|
| ![Yeni randevu](docs/screenshots/yeni-randevu.png) | ![Düzenle](docs/screenshots/duzenle.png) | ![Mobil](docs/screenshots/mobil.png) |

## Yayın

`main` dalına her gönderimde [GitHub Actions](.github/workflows/deploy.yml) projeyi derleyip GitHub Pages'e yayınlar.
