# Changelog

Riwayat perubahan penting Portal Simulasi UTBK-SNBT. Tanggal di bawah mengikuti
tanggal publikasi rilis GitHub bila tersedia.

## [1.4.0] — Dalam Pengembangan

### Ditambahkan

- REST API berbasis `node:http` untuk health check, pengiriman skor tervalidasi,
  dan leaderboard dengan filter subtes/paket.
- Repository skor mode memory atau JSON persisten, skema SQL, dan kontrak
  adapter untuk integrasi database eksternal.
- Antrean sinkronisasi offline-first pada client; skor tetap disimpan lokal saat
  API belum dikonfigurasi atau tidak dapat dijangkau.
- Konfigurasi endpoint API dari menu aplikasi dan skrip `npm start`.

### Diperbaiki

- Service Worker menggunakan cache `v1.4.0` dan memuat modul client API.

## [1.2.0] — 2026-12-10

### Ditambahkan

- Lencana transparansi tingkat kesulitan 1–5 bintang dan parameter IRT pada soal
  ujian serta kartu pembahasan.
- Palet biru kontras tinggi untuk tema terang dan gelap, serta tombol mode
  simulasi dan materi dengan affordance yang lebih jelas.

### Diperbaiki

- Navigasi soal pada layar mobile menggunakan grid agar tombol Sebelumnya dan
  Berikutnya tetap terlihat.
- Microcopy antarmuka dipadatkan dan cache PWA diperbarui untuk aset rilis.

## [1.1.0] — 2026-12-09

### Ditambahkan

- Estimasi kemampuan IRT 3PL berbasis parameter diskriminasi, kesulitan, dan
  tebakan semu, dengan skor laporan pada skala 200–1000.
- Mode latihan dengan pembahasan langsung per soal dan panduan penggunaan
  bertahap di beranda.
- Menu pengaturan mobile untuk profil, tema, bookmark, dan status penyimpanan.

### Diperbaiki

- Tata letak mobile/tablet, overflow horizontal, dan kontras tema gelap.
- Stimulus pada soal rujukan dilengkapi agar setiap soal dapat dikerjakan secara
  mandiri.

## [1.0.0] — Rilis awal

### Ditambahkan

- Portal simulasi statis untuk tujuh subtes resmi UTBK-SNBT dengan mode berwaktu
  dan santai.
- Paket awal Minggu 1 berisi 165 soal, rangkuman materi, bookmark, penyimpanan
  progres lokal, penilaian, dan pembahasan.
- Antarmuka HTML, CSS, dan JavaScript dalam satu halaman yang dapat dijalankan
  tanpa backend.

[1.2.0]: https://github.com/Hylmi123/Simulasi_UTBK-SNBT/releases/tag/v1.2.0
[1.1.0]: https://github.com/Hylmi123/Simulasi_UTBK-SNBT/releases/tag/v1
