# 🛡️ Kebijakan Keamanan (Security Policy)

Terima kasih telah membantu menjaga keamanan **Portal Simulasi UTBK-SNBT (`Hylmi123/Simulasi_UTBK-SNBT`)**. Dokumen ini menjelaskan versi yang didukung, arsitektur privasi data pengguna, serta tata cara pelaporan celah keamanan.

---

## 📌 Versi yang Didukung (Supported Versions)

Karena aplikasi ini berjalan secara langsung melalui **GitHub Pages** (`https://github.io`), hanya cabang utama (`main`) dan rilis terbaru yang aktif dipelihara dan menerima pembaruan keamanan.

| Versi / Branch | Status Dukungan | Keterangan |
| :--- | :--- | :--- |
| `main` (Live GitHub Pages) | ✅ Didukung | Versi aktif produksi yang diperbarui secara berkala |
| Commit / Branch Lama | ❌ Tidak Didukung | Tidak lagi menerima perbaikan bug maupun keamanan |

---

## 🔒 Arsitektur Privasi & Penyimpanan Data Lokal

Aplikasi ini merupakan **aplikasi web statis (*client-side only*)** tanpa basis data (*database*) server eksternal:
- **Tidak Ada Pengumpulan Data ke Server:** Seluruh input nama peserta, riwayat skor ujian, grafik tren mingguan, sesi ujian aktif, dan soal tertandai (*bookmark*) disimpan sepenuhnya di perangkat (*browser*) pengguna sendiri melalui **`localStorage`**, **HTTP Cookie lokal**, dan **`window.name`**.
- **Kendali Penuh Pengguna:** Pengguna dapat menghapus seluruh riwayat skor dan data sesi kapan saja melalui tombol **Reset Riwayat** di dalam aplikasi atau dengan membersihkan *cache/cookies* pada peramban masing-masing.
- **Aplikasi dan data tetap client-side:** UI, soal, penyimpanan, dan penilaian berjalan di peramban. Tailwind CSS dimuat dari CDN untuk gaya tampilan; service worker menyimpannya saat tersedia agar halaman tetap dapat digunakan offline setelah aset dicache. Tidak ada input nama atau hasil ujian yang dikirim ke CDN tersebut.

---

## 🚨 Melaporkan Celah Keamanan (Reporting a Vulnerability)

Jika Anda menemukan potensi celah keamanan pada kode aplikasi (seperti kerentanan *Cross-Site Scripting* / XSS pada rendering teks soal, manipulasi penyimpanan lokal, atau masalah konfigurasi GitHub Pages):

1. **Jangan membuka *Public Issue* secara terbuka** agar celah tersebut tidak disalahgunakan sebelum diperbaiki.
2. Laporkan secara privat melalui fitur **GitHub Security Advisories** di tab **Security → Advisories → New draft security advisory** pada repositori [Hylmi123/Simulasi_UTBK-SNBT](https://github.com).
3. Sertakan detail berikut dalam laporan Anda:
   - Deskripsi singkat kerentanan dan lokasi file/baris kode terkait (misalnya di `index.html` atau folder `js/`).
   - Langkah-langkah reproduksi (*Steps to Reproduce*) atau *Proof of Concept* (PoC).
   - Dampak potensial terhadap pengguna.

### ⏱ Waktu Respons
- **Konfirmasi Penerimaan:** Maksimal **3 × 24 jam** setelah laporan dikirimkan.
- **Perbaikan & Pembaruan:** Celah yang terverifikasi akan segera ditambal dan di-*deploy* ke cabang `main` GitHub Pages secepat mungkin.
