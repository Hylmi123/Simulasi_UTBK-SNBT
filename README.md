# 🎓 Portal Simulasi UTBK-SNBT Lengkap — 7 Subtes Resmi SNPMB

Aplikasi web latihan dan simulasi **UTBK-SNBT** berbasis HTML5, CSS3, dan JavaScript murni (*Single-File Web App*) yang dirancang untuk latihan bertahap setiap minggu sesuai kerangka resmi (**Framework**) SNPMB.

🌐 **Akses Live Website:** `https://hylmi123.github.io/Simulasi_UTBK-SNBT/`

---

## ✨ Fitur Utama

- **7 Subtes Resmi UTBK-SNBT Lengkap (165+ Soal HOTS):**
  1. **Penalaran Umum (PU)** — 35 Soal | 30 Menit
  2. **Pengetahuan dan Pemahaman Umum (PPU)** — 20 Soal | 15 Menit
  3. **Pemahaman Bacaan dan Menulis (PBM)** — 20 Soal | 25 Menit
  4. **Pengetahuan Kuantitatif (PK)** — 20 Soal | 20 Menit
  5. **Literasi dalam Bahasa Indonesia (LBI)** — 30 Soal | 42,5 Menit
  6. **Literasi dalam Bahasa Inggris (LBE)** — 20 Soal | 20 Menit
  7. **Penalaran Matematika (PM)** — 20 Soal | 42,5 Menit
- **Sistem Latihan Bertahap Mingguan (Minggu 1 – Minggu 4):** Latihan terstruktur setiap minggu untuk memantau konsistensi belajar.
- **Halaman Materi & Rumus Inti per Subtes:** Rangkuman konsep kunci, kaidah kebahasaan, rumus cepat kuantitatif, dan strategi pengerjaan sebelum memulai latihan.
- **Penyimpanan Otomatis Permanen (*Auto-Save*):** Nama peserta, skor tertinggi mingguan, grafik tren nilai, soal tertandai (*bookmark*), dan sesi ujian aktif tersimpan otomatis menggunakan kombinasi **HTTP Cookie (365 hari)**, **`localStorage`**, dan **`window.name`**.
- **Dua Mode Pengerjaan:**
  - ⏱ **Mode Tryout Berwaktu:** Simulasi tekanan waktu standar UTBK lengkap dengan fitur Jeda (*Pause*).
  - 🌿 **Mode Santai Tanpa Timer:** Fokus pendalaman konsep tanpa batas waktu.
- **Evaluasi & Pembahasan Lengkap:** Menampilkan skor skala 100, estimasi skor IRT (200–1000), analisis performa per kategori materi, pembahasan detail setiap soal, **Kartu Rapor Siap Salin**, serta fitur **Cetak / Simpan PDF Pembahasan**.
- **Bookmark Soal Sulit:** Menyimpan soal-soal penting dari tiap minggu untuk diulas kembali kapan saja.

---

## 📂 Struktur Repositori

```text
├── index.html      # Aplikasi utama (HTML, CSS, Bank Soal, Materi, & Logika JS)
└── README.md       # Dokumentasi proyek
```

---

## 🚀 Cara Menjalankan & Memperbarui Soal

### 1. Menjalankan Secara Lokal
Unduh atau *clone* repositori ini, lalu buka file `index.html` langsung menggunakan peramban (*browser*) modern seperti Google Chrome, Microsoft Edge, Safari, atau Firefox.

### 2. Menambahkan Paket Soal Minggu Berikutnya
Seluruh soal tersimpan rapi di dalam objek `bankSoal` pada bagian `<script>` di `index.html` dengan struktur:

```javascript
const bankSoal = {
  PU: {
    minggu1: [ /* 35 soal aktif */ ],
    minggu2: [ /* Tempelkan array soal Minggu 2 di sini */ ],
    minggu3: [],
    minggu4: []
  },
  // ... PPU, PBM, PK, LBI, LBE, PM
};
```

Untuk merilis soal **Minggu 2, Minggu 3, atau Minggu 4**, cukup edit file `index.html`, tambahkan daftar objek soal pada array minggu yang dituju, lalu lakukan *commit* perubahan. GitHub Pages akan memperbarui halaman secara otomatis dalam 1–2 menit.

---

## 🛠️ Teknologi yang Digunakan

- **HTML5 & CSS3** (Desain responsif untuk desktop dan perangkat seluler)
- **Vanilla JavaScript (ES6+)** (Tanpa ketergantungan *framework* eksternal sehingga ringan dan cepat dimuat)
- **Web Storage API & HTTP Cookies** (Penyimpanan progres belajar sisi klien secara otomatis)

---

## 📄 Lisensi

Proyek ini dibuat untuk tujuan edukasi dan persiapan mandiri menghadapi seleksi UTBK-SNBT. Silakan digunakan dan dikembangkan lebih lanjut untuk kebutuhan belajar bersama.
