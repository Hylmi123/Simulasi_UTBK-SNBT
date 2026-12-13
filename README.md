# 🎓 Portal Simulasi UTBK-SNBT Lengkap — 7 Subtes Resmi SNPMB

Aplikasi web latihan dan simulasi **UTBK-SNBT** berbasis HTML5, CSS3, dan JavaScript murni yang dirancang untuk latihan bertahap setiap minggu sesuai kerangka resmi (**Framework**) SNPMB.

🌐 **Akses Live Website:** `https://hylmi123.github.io/Simulasi_UTBK-SNBT/`

---

## ✨ Fitur Utama

- **7 Subtes Resmi UTBK-SNBT Lengkap (660 Soal HOTS untuk empat minggu):**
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
- **Full Tryout Marathon (195 Menit):** Tujuh subtes berjalan berurutan memakai alokasi waktu resmi, tanpa jeda atau akses kembali ke subtes sebelumnya; jawaban tersimpan dan perpindahan berlangsung otomatis.
- **Variasi Bentuk Soal:** Renderer mendukung pilihan ganda, tabel pilihan majemuk benar/salah, dan isian singkat.
- **Diagnostik Topik:** Hasil menampilkan hingga tiga kategori dengan persentase kesalahan tertinggi dan tautan ke materi subtes terkait.
- **Aksesibilitas Bacaan:** Preferensi mode gelap dan ukuran stimulus Normal, Besar, atau Ekstra Besar disimpan di peramban.
- **Skor berbobot kesulitan:** Estimasi skala 200–1000 menghitung proporsi bobot jawaban benar dengan bobot mudah 1, sedang 1,5, dan sulit 2; skor ini merupakan estimasi latihan, bukan hasil kalibrasi psikometrik resmi.
- **Tantang Teman:** Bagikan tautan dari kartu rapor yang berisi subtes, minggu, dan target skor berbobot (200–1000); tautan paket tanpa target juga tersedia.
- **PWA & mode offline:** Pasang aplikasi dari peramban; setelah aset berhasil dicache saat online, halaman dan bank soal dapat digunakan tanpa koneksi.
- **Evaluasi & Pembahasan Lengkap:** Menampilkan skor skala 100, estimasi skor berbobot (200–1000), analisis performa per kategori materi, pembahasan detail setiap soal, **Kartu Rapor Siap Salin**, serta fitur **Cetak / Simpan PDF Pembahasan**.
- **Bookmark Soal Sulit:** Menyimpan soal-soal penting dari tiap minggu untuk diulas kembali kapan saja.

---

## 📂 Struktur Repositori

```text
├── index.html          # Shell HTML semantik (<600 baris)
├── css/
│   └── styles.css      # Tema, komponen visual, dan layout responsif
├── manifest.json       # Metadata aplikasi terpasang
├── sw.js               # Cache app shell, paket soal, dan fallback offline
├── icons/
│   ├── utbk-192.svg    # Ikon aplikasi
│   └── utbk-512.svg    # Ikon aplikasi resolusi tinggi
├── js/
│   ├── materi.js          # Materi dan contoh terapan tujuh subtes
│   ├── soal-generator.js  # Pembentuk dan pemeriksa skema soal HOTS
│   ├── errors.js          # Error bertipe untuk boundary aplikasi
│   ├── schema-validator.js # Validator soal, IRT, sesi, dan payload skor
│   ├── scoring.js         # Skor IRT dan parser tautan tantangan
│   ├── app.js             # Storage, state bersama, navigasi, dan beranda
│   ├── ui-exam.js         # Sesi ujian, timer, renderer, dan evaluasi
│   ├── ui-duel.js         # Builder duel dan tautan tantangan
│   ├── soal-minggu1.js    # Aggregator CommonJS untuk paket Minggu 1
│   ├── minggu1/
│   │   ├── pu.js          # Bank soal PU Minggu 1
│   │   ├── ppu.js         # Bank soal PPU Minggu 1
│   │   ├── pbm.js         # Bank soal PBM Minggu 1
│   │   ├── pk.js          # Bank soal PK Minggu 1
│   │   ├── lbi.js         # Bank soal LBI Minggu 1
│   │   ├── lbe.js         # Bank soal LBE Minggu 1
│   │   └── pm.js          # Bank soal PM Minggu 1
│   ├── soal-minggu2.js    # Bank soal Minggu 2
│   ├── soal-minggu3.js    # Bank soal Minggu 3
│   └── soal-minggu4.js    # Bank soal Minggu 4
├── tests/
│   ├── bank-soal.test.js       # Kuota, skema, dan kompatibilitas bank soal
│   ├── pwa.test.js             # Manifest, app-shell cache, dan strategi offline
│   ├── soal-generator.test.js  # Validasi pembentuk soal
│   ├── scoring.test.js         # Skor IRT dan tautan tantangan
│   └── schema-validator.test.js # Boundary schema dan error bertipe
├── .github/
│   ├── agents/utbk-architect.agent.md # Panduan agent repositori
│   └── workflows/ci.yml               # Lint dan tes otomatis
├── package.json         # Perintah QA dan dependensi pengembangan
├── package-lock.json    # Versi dependensi yang terkunci
├── eslint.config.mjs    # Aturan lint untuk browser dan Node.js
└── README.md           # Dokumentasi proyek
```

## 🧩 Arsitektur & Urutan Pemuatan Modul

`index.html` berisi markup semantik dan memuat CSS serta JavaScript sebagai
skrip klasik berurutan. Error dan validator dimuat sebelum generator; seluruh
data tersedia sebelum modul UI menginisialisasi halaman:

```text
index.html
├── css/styles.css        → tema dan layout responsif
├── js/errors.js          → window.UTBKErrors
├── js/schema-validator.js → window.UTBKSchemaValidator
├── js/materi.js          → window.materiSubtes
├── js/minggu1/pu.js      ┐
├── js/minggu1/ppu.js     │
├── js/minggu1/pbm.js     │ → melengkapi window.bankSoal untuk minggu 1
├── js/minggu1/pk.js      │
├── js/minggu1/lbi.js     │
├── js/minggu1/lbe.js     │
├── js/minggu1/pm.js      ┘
├── js/soal-generator.js  → window.UTBKSoalFactory
├── js/soal-minggu2.js    → menambahkan paket minggu 2
├── js/soal-minggu3.js    → menambahkan paket minggu 3
├── js/soal-minggu4.js    → menambahkan paket minggu 4
├── js/scoring.js         → window.UTBKScoring (skor dan URL tantangan)
├── js/app.js             → StorageEngine, state, navigasi, dan beranda
├── js/ui-exam.js         → timer, sesi ujian, renderer, dan evaluasi
└── js/ui-duel.js         → UI duel dan deep link tantangan

manifest.json → nama, ikon, dan pengaturan aplikasi terpasang
sw.js         → cache aset aplikasi dan fallback navigasi offline
```

Urutan pada diagram mengikuti tag `<script>` di bagian bawah `index.html`; tujuh
modul Minggu 1 membentuk `window.bankSoal` sebelum generator dan paket minggu
2–4 diproses. `js/soal-minggu1.js` menjadi aggregator CommonJS untuk pengujian
Node.js, sedangkan pemuatan situs memakai modul subtes langsung sebagai skrip
klasik. `js/schema-validator.js` menjaga boundary bentuk soal, parameter IRT,
sesi, dan payload skor. `js/scoring.js` memusatkan perhitungan IRT dan validasi
tautan tantangan agar dapat diuji tanpa dependensi browser.

---

## 🚀 Cara Menjalankan & Memperbarui Soal

### 1. Menjalankan Secara Lokal
Unduh atau *clone* repositori ini, lalu buka file `index.html` langsung menggunakan peramban (*browser*) modern seperti Google Chrome, Microsoft Edge, Safari, atau Firefox.

### 2. Menambahkan Paket Soal Minggu Berikutnya
Bank soal berada di direktori `js/` dan dimuat oleh `index.html` sebelum logika aplikasi. Setiap paket berisi jumlah soal sesuai proporsi tujuh subtes: PU 35, PPU 20, PBM 20, PK 20, LBI 30, LBE 20, dan PM 20. Modul generator membentuk soal ke format yang digunakan aplikasi; file mingguan menentukan paket yang dimuat.

Materi di `js/materi.js` mencakup rangkuman serta contoh soal terapan dan pembahasan untuk tiap subtes. Muat seluruh modul data sebelum logika aplikasi. Perubahan pada file-file tersebut akan dipublikasikan bersama situs GitHub Pages.

### 3. Lingkungan Pengembangan & Pengujian
Gunakan **Node.js 18.18 atau lebih baru** dan npm untuk lint serta unit test.
Pemeriksaan lengkap `npm run validate`, termasuk ambang coverage bawaan Node,
memerlukan **Node.js 22.9 atau lebih baru**. Aplikasi tidak memerlukan proses
build atau berkas environment khusus; dependensi QA dikunci di `package-lock.json`.
Setelah clone, jalankan:

```bash
npm ci
npm test
npm run lint
npm run validate
```

`npm test` menjalankan tes bawaan Node.js untuk generator dan bank soal,
`npm run lint` memeriksa JavaScript dengan ESLint, dan `npm run validate`
menjalankan keduanya beserta coverage minimum 80%. CI GitHub menjalankan lint dan
tes pada Node.js 18, 20, dan 22; coverage dan audit dependensi dijalankan pada
Node.js 22.

### 4. Pemasangan & Penggunaan Offline
Buka situs melalui HTTPS GitHub Pages saat online. Indikator **Offline Ready** muncul setelah service worker aktif dan app shell tersimpan di cache; jika sedang tanpa jaringan, indikator berubah menjadi **Mode Offline**. Gunakan tombol **Install Aplikasi** jika ditawarkan peramban, atau pilih **Tambahkan ke layar utama** dari menu peramban. Paket soal dan JavaScript lokal tersedia dari cache untuk penggunaan offline. Tautan tantangan memakai parameter `subtest`, `week`, dan parameter `target` opsional, misalnya `?subtest=PU&week=minggu2&target=820`.

---

## 🛠️ Teknologi yang Digunakan

- **HTML5 & CSS3** (Desain responsif untuk desktop dan perangkat seluler)
- **Vanilla JavaScript (ES6+)** (Tanpa ketergantungan *framework* eksternal sehingga ringan)
- **Web Storage API & HTTP Cookies** (Penyimpanan progres belajar client-side secara otomatis)

---

## 📄 Lisensi

Proyek ini dibuat untuk tujuan edukasi dan persiapan mandiri menghadapi seleksi UTBK-SNBT. Silakan digunakan dan dikembangkan lebih lanjut untuk kebutuhan belajar bersama.
