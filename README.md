# 🌐 PT Asia Makmur Bersama – Absensi Digital App

Aplikasi **Absensi Online** berbasis **Next.js + Firebase** untuk internal karyawan **PT Asia Makmur Bersama**.  
Dirancang dengan standar perusahaan besar: aman, real-time, modern, dan mudah diakses dari mana saja.  

---

## 🏢 Tentang Perusahaan
**PT Asia Makmur Bersama** adalah perusahaan yang berkomitmen dalam menghadirkan solusi digitalisasi untuk efisiensi bisnis dan manajemen karyawan.  
Dengan aplikasi absensi ini, perusahaan dapat memantau kehadiran karyawan secara real-time serta mengurangi administrasi manual.  

---

## ✨ Fitur Utama
- 🔑 **Autentikasi Aman**  
  Login & Register via Email/Password menggunakan Firebase Authentication.  
- 🕒 **Absensi Real-Time**  
  Catat *Masuk* dan *Pulang* dengan timestamp dari server.  
- 📊 **Dashboard Monitoring**  
  Data absensi karyawan ter-update otomatis dengan Firestore.  
- 👤 **Profil Karyawan**  
  Setiap user hanya bisa mengakses data pribadinya.  
- 🔒 **Keamanan Data**  
  Firestore rules ketat: hanya pemilik data yang dapat membaca/menulis.  
- 📱 **Mobile Friendly**  
  Desain responsive menggunakan Tailwind CSS.  
- ☁️ **Cloud Hosting**  
  Mudah di-*deploy* melalui [Vercel](https://vercel.com/).  

---

## 🛠️ Tech Stack
- [Next.js](https://nextjs.org/) – React Framework Modern  
- [Firebase](https://firebase.google.com/) – Authentication, Firestore, Hosting, Storage  
- [Tailwind CSS](https://tailwindcss.com/) – Utility-first styling  
- [Vercel](https://vercel.com/) – CI/CD Deployment  

---

## 📂 Struktur Direktori

```
pt-asia-group-app/
 ┣ .env.local              # Environment variables
 ┣ package.json            # Dependencies & scripts
 ┣ README.md               # Dokumentasi proyek
 ┣ next.config.mjs         # Konfigurasi Next.js
 ┣ src/
 ┃ ┣ app/
 ┃ ┃ ┣ login/              # Halaman login
 ┃ ┃ ┣ absensi/            # Halaman absensi karyawan
 ┃ ┃ ┣ profil/             # Halaman profil user
 ┃ ┃ ┗ dashboard/          # Dashboard monitoring
 ┃ ┣ components/           # Reusable UI components
 ┃ ┗ firebase/
 ┃   ┗ client.ts           # Firebase client config
 ┗ ...
```

---

## ⚡ Instalasi Lokal

1. Clone repository:
   ```bash
   git clone https://github.com/username/pt-asia-group-app.git
   cd pt-asia-group-app
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Jalankan aplikasi:
   ```bash
   npm run dev
   ```
4. Buka di browser: [http://localhost:3000](http://localhost:3000)  

---

## 🔑 Konfigurasi Environment
Buat file `.env.local` di root project:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=xxxxxx
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=xxxxxx
NEXT_PUBLIC_FIREBASE_PROJECT_ID=xxxxxx
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=xxxxxx
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=xxxxxx
NEXT_PUBLIC_FIREBASE_APP_ID=xxxxxx
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=xxxxxx
```

---

## 📸 Screenshots
### 🔐 Login Page
![Login](https://via.placeholder.com/800x400?text=Login+Page)

### 📊 Dashboard Absensi
![Dashboard](https://via.placeholder.com/800x400?text=Dashboard+Absensi)

---

## 🚀 Deployment ke Vercel
1. Push project ke GitHub.  
2. Import repo ke [Vercel Dashboard](https://vercel.com/).  
3. Tambahkan Environment Variables dari `.env.local`.  
4. Klik **Deploy** → aplikasi online!  

---

## 📅 Roadmap Pengembangan
- [ ] Integrasi GPS (lokasi absensi)  
- [ ] Fitur cuti & izin online  
- [ ] Export laporan ke Excel/PDF  
- [ ] Dashboard HR/Admin lebih lengkap  

---

## 👨‍💼 Susunan Direktorat
- **Direktur Utama**: Nama Direktur  
- **Manajer IT**: Nama Manajer  
- **Tim Developer**: Divisi IT PT Asia Makmur Bersama  

---

## 📜 Lisensi
Hak cipta © 2025 **PT Asia Makmur Bersama**.  
Seluruh kode dan aset dalam repositori ini dilindungi undang-undang hak cipta.  
Dilarang menyalin, menggunakan, atau mendistribusikan tanpa izin tertulis dari perusahaan.  

---

## 🤝 Kontributor
- Tim IT – PT Asia Makmur Bersama  

💼 *Dibangun untuk mendukung transformasi digital perusahaan.*
