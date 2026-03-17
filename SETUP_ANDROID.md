# 📱 GrowTopia Vend Tracker - PWA untuk Android

Progressive Web App yang bisa diakses langsung di browser Android!

## ✨ Fitur

✅ **Dashboard** - Lihat semua world vend Anda
✅ **Tambah World** - Input world, deskripsi, dan item dengan harga
✅ **Cari Item** - Search item di semua world
✅ **Offline-Ready** - Bisa dipakai tanpa internet
✅ **Install ke Home Screen** - Seperti aplikasi native
✅ **Simpan Otomatis** - Data tersimpan lokal di browser

---

## 🚀 Cara Pakai di Android

### **Opsi 1: Pakai Hosting Online (Paling Mudah)**

1. **Upload semua file ke hosting gratis:**
   - Vercel (vercel.com)
   - Netlify (netlify.com)
   - Firebase Hosting (firebase.google.com)
   - Atau hosting lainnya

2. **Buka di Chrome Android:**
   - Buka link website dari hosting tadi
   - Website akan langsung load

3. **Install ke Home Screen:**
   - Klik menu ⋮ (3 titik) di Chrome
   - Pilih "Install app" atau "Tambahkan ke home screen"
   - Selesai! Aplikasi muncul di home screen

### **Opsi 2: Localhost (Perlu Komputer)**

1. **Di Komputer:**
   - Install Node.js (nodejs.org)
   - Buka terminal di folder `gt_pwa`
   - Jalankan: `npx http-server`
   - Note IP address yang muncul (contoh: 192.168.x.x:8080)

2. **Di Android:**
   - Pastikan Android & komputer sama WiFi
   - Buka Chrome
   - Akses: `http://192.168.x.x:8080`
   - Install ke home screen seperti di atas

---

## 📋 File-File yang Dibutuhkan

```
gt_pwa/
├── index.html        (Halaman utama)
├── app.js            (Logika aplikasi)
├── styles.css        (Desain/styling)
├── manifest.json     (Konfigurasi PWA)
├── sw.js             (Service Worker - offline)
└── README.md         (File ini)
```

Pastikan semua file ada di folder yang sama!

---

## 🔧 Cara Setup di Vercel (Recommended)

Paling mudah untuk Android!

1. **Persiapan:**
   - Buat akun di vercel.com
   - Install Git (atau skip jika ga mau)

2. **Upload Folder:**
   - Di Vercel, klik "New Project"
   - Pilih "Import Git Repository" atau "Drag and Drop"
   - Upload folder `gt_pwa`
   - Klik Deploy

3. **Dapat Link:**
   - Vercel akan beri Anda link public (misal: gt-tracker.vercel.app)
   - Share link itu ke Android

4. **Buka di Android:**
   - Buka Chrome
   - Akses link dari Vercel
   - Klik menu ⋮ → "Install app"
   - Done! 🎉

---

## 📱 Cara Install ke Home Screen Android

1. **Buka website di Chrome**
2. **Klik menu ⋮ (3 titik)** di kanan atas
3. **Pilih opsi:**
   - "Install app" (Chrome terbaru)
   - Atau "Tambahkan ke home screen"
4. **Konfirmasi dan tunggu**
5. **Aplikasi akan muncul di home screen!**

---

## 💾 Cara Menggunakan Aplikasi

### **Dashboard Tab**
- Lihat total world dan item Anda
- Lihat daftar semua world vend
- Klik 🗑️ untuk hapus world

### **Tambah Tab**
1. Masukkan "Nama World" (wajib)
2. Masukkan "Deskripsi" (optional)
3. Klik "➕ Tambah Item" untuk setiap item
4. Isi nama item dan harga
5. Klik "💾 Simpan World"

### **Cari Tab**
- Ketik nama item
- Aplikasi akan cari di semua world
- Lihat di world mana item itu ada & harganya

---

## 🔒 Data & Privasi

- ✅ Semua data simpan **lokal di browser** (tidak ada server)
- ✅ **100% Private** - tidak ada yang lihat data Anda
- ✅ Data **tidak hilang** kalo offline
- ✅ Aman, tidak ada yang bisa hack

---

## ⚠️ Penting!

### **Ini AMAN untuk GrowTopia**
✅ Cuma tracking & input manual
✅ BUKAN hack atau modify game
✅ Tidak akan BANNED

### **Yang JANGAN Lakukan**
❌ Jangan auto-grab data dari game
❌ Jangan modify game memory
❌ Jangan packet sniffing

---

## 🆘 Troubleshooting

### **Aplikasi tidak bisa di-install?**
- Pastikan Chrome sudah update terbaru
- Atau coba browser lain (Firefox, Edge)
- Atau coba clearing cache: Settings → Apps → Chrome → Storage → Clear Cache

### **Data hilang?**
- Data disimpan di localStorage browser
- Jangan clear cache/data aplikasi
- Jika clear data, data akan hilang permanen

### **Offline tidak bekerja?**
- Pastikan sudah membuka website minimal 1x online
- Service Worker perlu di-cache dulu
- Setelah itu bisa dipakai offline

### **Link tidak bisa diakses?**
- Pastikan WiFi/internet aktif
- Coba clear DNS cache (Advanced)
- Atau tunggu beberapa menit dan coba lagi

---

## 📞 Support

Jika ada error atau pertanyaan:
1. Buka Chrome DevTools (F12)
2. Lihat Console tab
3. Screenshot error message
4. Share ke support

---

## 🎉 Selesai!

Aplikasi Anda sudah siap dipakai! Nikmati tracking vend world GrowTopia yang lebih mudah! 🌱

**Happy tracking!** 📊✨
