# Sistem Informasi Peminjaman Multipurpose Auditorium FMIPA USK

## 📌 Deskripsi Proyek

Sistem Informasi Peminjaman Multipurpose Auditorium FMIPA USK merupakan aplikasi berbasis web yang digunakan untuk mempermudah proses peminjaman atau booking auditorium secara online.

Melalui aplikasi ini, masyarakat umum, civitas akademika Universitas Syiah Kuala (USK), maupun pihak dalam lingkup FMIPA USK dapat melihat informasi auditorium, mengetahui tarif sewa berdasarkan kategori penyewa, melihat jadwal ketersediaan auditorium, serta melakukan pengajuan peminjaman secara online.

Aplikasi juga menyediakan dashboard admin untuk mengelola seluruh data peminjaman, tarif, fasilitas, jadwal, pembayaran, serta laporan penggunaan auditorium.

---

# 🎯 Tujuan Sistem

* Mempermudah proses peminjaman auditorium secara online.
* Menyediakan informasi tarif dan fasilitas auditorium secara transparan.
* Mengurangi proses administrasi manual.
* Memudahkan admin dalam mengelola data peminjaman.
* Menyediakan laporan dan statistik penggunaan auditorium.

---

# 👥 Kategori Penyewa

| Kategori          | Keterangan                                               |
| ----------------- | -------------------------------------------------------- |
| Lingkup FMIPA USK | Mahasiswa, Himpunan, Laboratorium, dan Unit di FMIPA USK |
| Dalam USK         | Fakultas atau Unit lain di lingkungan USK                |
| Luar USK          | Instansi, Organisasi, dan Masyarakat Umum                |

---

# 🌐 Fitur User (Public)

## 1. Landing Page

Menampilkan:

* Informasi Auditorium
* Foto Auditorium
* Kapasitas Ruangan
* Fasilitas Auditorium
* Paket Harga
* FAQ

---

## 2. Informasi Tarif Sewa

Menampilkan tarif berdasarkan kategori penyewa:

| Kategori          | Tarif       |
| ----------------- | ----------- |
| Lingkup FMIPA USK | Rp500.000   |
| Dalam USK         | Rp1.500.000 |
| Luar USK          | Rp3.000.000 |

---

## 3. Kalender Booking Interaktif

Fitur:

* Melihat jadwal penggunaan auditorium
* Mengetahui tanggal yang tersedia
* Mengetahui tanggal yang sudah dibooking
* Menampilkan detail acara

Library:

* FullCalendar React

---

## 4. Booking Auditorium Online

Form booking:

* Nama Peminjam
* Instansi
* Email
* Nomor HP
* Kategori Penyewa
* Tanggal Acara
* Waktu Acara
* Deskripsi Acara

---

## 5. Tracking Status Booking

User dapat mengecek status booking menggunakan email.

Status:

* Pending
* Approved
* Rejected
* Waiting Payment
* Waiting Verification
* Completed

---

## 6. Upload Bukti Pembayaran

User dapat:

* Upload bukti transfer
* Mengirim pembayaran secara online
* Menunggu verifikasi admin

---

## 7. Riwayat Penggunaan Auditorium

Menampilkan daftar kegiatan yang pernah dilaksanakan di auditorium.

Contoh:

* Seminar Nasional
* Workshop
* Pelatihan
* Dies Natalis
* Kuliah Umum

---

# 🔐 Dashboard Admin

## Login Admin

Menggunakan:

* JWT Authentication
* bcryptjs Password Hashing

---

# 📊 Dashboard Utama

Menampilkan statistik:

* Total Booking
* Booking Pending
* Booking Approved
* Booking Rejected
* Total Pendapatan

---

# 📈 Dashboard Statistik

Menampilkan grafik:

### Booking per Bulan

* Januari
* Februari
* Maret
* dan seterusnya

### Pendapatan per Bulan

Menampilkan grafik pemasukan auditorium.

### Statistik Kategori Penyewa

Pie Chart:

* Lingkup FMIPA USK
* Dalam USK
* Luar USK

Library:

* Recharts

---

# 📋 CRUD Booking

Admin dapat:

### Create

Menambahkan data booking.

### Read

Melihat seluruh booking.

### Update

* Approve booking
* Reject booking
* Edit booking

### Delete

Menghapus booking.

---

# 💰 CRUD Tarif

Admin dapat:

* Menambah tarif
* Mengubah tarif
* Menghapus tarif

---

# 🏢 CRUD Fasilitas

Admin dapat:

* Menambah fasilitas
* Mengubah fasilitas
* Menghapus fasilitas

Contoh fasilitas:

* AC
* Sound System
* Proyektor
* WiFi
* Kursi Auditorium

---

# 📅 CRUD Jadwal

Admin dapat:

* Menambah jadwal
* Mengubah jadwal
* Menghapus jadwal

---

# 💳 Verifikasi Pembayaran

Admin dapat:

* Melihat bukti pembayaran
* Menyetujui pembayaran
* Menolak pembayaran

---

# 📧 Email Notifikasi Otomatis

Sistem akan mengirim email ketika:

### Booking Disetujui

User menerima informasi pembayaran.

### Booking Ditolak

User menerima pemberitahuan penolakan.

### Pembayaran Diverifikasi

User menerima konfirmasi bahwa booking telah selesai.

Library:

* Nodemailer

---

# 📄 Export Data Excel

Admin dapat mengunduh data booking dalam format:

* .xlsx

Library:

* xlsx

---

# 📄 Export Data PDF

Admin dapat mencetak laporan booking dalam format:

* PDF

Library:

* jsPDF
* html2canvas

---

# 🗄️ Database MongoDB

## Collection Admin

* name
* email
* password

## Collection Categories

* name
* price

## Collection Bookings

* name
* institution
* email
* phone
* category
* eventDate
* eventTime
* description
* status

## Collection Facilities

* name

## Collection Payments

* bookingId
* amount
* proofImage
* status

## Collection Histories

* eventName
* organizer
* eventDate

## Collection Notifications

* userId
* title
* message
* status

---

# 🏗️ Struktur Folder

```bash
auditorium-booking/
│
├── client/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── hooks/
│   │   └── context/
│   │
│   └── public/
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── services/
│   └── app.js
│
├── README.md
└── package.json
```

---

# 🛠️ Teknologi yang Digunakan

## Frontend

* React.js
* React Router DOM
* Axios
* Tailwind CSS
* React Hook Form
* FullCalendar
* Recharts
* React Icons

## Backend

* Node.js
* Express.js
* JWT
* bcryptjs
* Nodemailer
* Multer
* Cloudinary

## Database

* MongoDB Atlas
* Mongoose ODM

---

# 🚀 Instalasi Project

## Clone Repository

```bash
git clone https://github.com/username/auditorium-booking.git
```

## Frontend

```bash
cd client
npm install
npm run dev
```

## Backend

```bash
cd server
npm install
npm run dev
```

---

# 🔑 Environment Variables

Buat file `.env`

```env
PORT=5000

MONGO_URI=

JWT_SECRET=

EMAIL_USER=

EMAIL_PASS=

CLOUDINARY_CLOUD_NAME=

CLOUDINARY_API_KEY=

CLOUDINARY_API_SECRET=
```

---

# 📹 Video Presentasi

Video presentasi harus menjelaskan:

1. Struktur Folder
2. Arsitektur Sistem
3. Teknologi yang Digunakan
4. Database MongoDB
5. Login Admin
6. CRUD Booking
7. CRUD Tarif
8. CRUD Fasilitas
9. Upload Pembayaran
10. Dashboard Statistik
11. Export PDF dan Excel
12. Dark Mode
13. Hasil Akhir Aplikasi

---

# 👨‍💻 Pengembang

Nama: [Nama Mahasiswa]

Program Studi: Informatika FMIPA USK

Mata Kuliah: Framework Pemrograman Web

Tahun: 2026
