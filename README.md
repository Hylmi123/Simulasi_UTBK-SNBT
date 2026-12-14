# Portal Simulasi UTBK-SNBT

Portal belajar mandiri untuk berlatih tujuh subtes UTBK-SNBT melalui paket mingguan, materi ringkas, dan simulasi yang dapat disesuaikan. Aplikasi statis ini menggunakan JavaScript modular, validasi skema, dan penyimpanan lokal agar tetap ringan untuk GitHub Pages.

[![CI Workflow](https://github.com/Hylmi123/Simulasi_UTBK-SNBT/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Hylmi123/Simulasi_UTBK-SNBT/actions/workflows/ci.yml)
![Release v1.3.0](https://img.shields.io/badge/Release-v1.3.0-2563eb)
![Node.js 18.18+](https://img.shields.io/badge/Node.js-18.18%2B-339933?logo=node.js&logoColor=white)
![PWA Ready](https://img.shields.io/badge/PWA-Ready-2563eb?logo=pwa&logoColor=white)

**[Buka Live Demo](https://hylmi123.github.io/Simulasi_UTBK-SNBT/)**

## Fitur Utama v1.3.0

- **Bank soal terstruktur — 660 soal HOTS.** Empat paket mingguan mencakup tujuh subtes resmi SNPMB: Penalaran Umum (PU), Pengetahuan dan Pemahaman Umum (PPU), Pemahaman Bacaan dan Menulis (PBM), Pengetahuan Kuantitatif (PK), Literasi dalam Bahasa Indonesia (LBI), Literasi dalam Bahasa Inggris (LBE), dan Penalaran Matematika (PM). Setiap subtes dilengkapi rangkuman materi serta trik cepat.
- **Pemodelan psikometri IRT 3PL.** Respons soal diolah dengan model *Three-Parameter Logistic* untuk mengestimasi kemampuan (θ), lalu disajikan pada skala 200–1000. Lencana 1–5 bintang menampilkan tingkat kesulitan dan parameter b agar bobot soal terlihat.
- **Tiga mode simulasi dan Full Tryout Marathon.** Mode CBT menggunakan timer resmi, Mode Santai tanpa batas waktu, dan Mode Paket Latihan menampilkan pembahasan instan per soal. Marathon 195 menit menjalankan tujuh subtes berurutan dengan *blocking time* dan perpindahan otomatis.
- **Duel tantangan dan diagnostik topik.** Bagikan tantangan berisi paket dengan pemilihan soal deterministik berbasis *seed*. Kartu hasil merangkum tiga topik dengan persentase kesalahan tertinggi.
- **Mobile-first dan PWA offline.** Antarmuka fokus biru menyediakan Dark Mode, Light Mode, dan pengaturan ukuran bacaan. Service Worker menyimpan aset aplikasi agar dapat dipasang dan digunakan offline setelah aset berhasil dicache.

## Arsitektur dan Struktur Direktori

```text
.
├── index.html                    # Shell HTML dan urutan pemuatan aplikasi
├── css/
│   └── styles.css                # Tema, komponen, dan tata letak responsif
├── js/
│   ├── app.js                    # StorageEngine, state, navigasi, beranda
│   ├── ui-exam.js                # Sesi ujian, timer, renderer, evaluasi
│   ├── ui-duel.js                # Builder duel dan tautan tantangan
│   ├── scoring.js                # Perhitungan IRT 3PL dan helper tantangan
│   ├── schema-validator.js       # Validasi soal, IRT, sesi, dan payload skor
│   ├── errors.js                 # Kelas error bertipe
│   ├── soal-generator.js         # Pabrik soal dan paket mingguan
│   ├── materi.js                 # Materi dan rangkuman tujuh subtes
│   ├── minggu1/
│   │   ├── pu.js
│   │   ├── ppu.js
│   │   ├── pbm.js
│   │   ├── pk.js
│   │   ├── lbi.js
│   │   ├── lbe.js
│   │   └── pm.js                 # Bank soal Minggu 1 per subtes
│   ├── soal-minggu1.js           # Aggregator bank Minggu 1 untuk CommonJS
│   ├── soal-minggu2.js           # Bank soal Minggu 2
│   ├── soal-minggu3.js           # Bank soal Minggu 3
│   └── soal-minggu4.js           # Bank soal Minggu 4
├── server/
│   ├── app.js                    # HTTP server, CORS, dan endpoint API
│   ├── routes/scores.js          # Validasi skor dan leaderboard
│   └── db/
│       ├── repository.js         # Adapter memory/JSON dan kontrak adapter cloud
│       └── schema.sql            # Skema SQL skor dan indeks leaderboard
├── tests/
│   ├── api.test.js
│   ├── bank-soal.test.js
│   ├── pwa.test.js
│   ├── schema-validator.test.js
│   ├── scoring.test.js
│   ├── soal-generator.test.js
│   └── ui-visibility.test.js
├── .github/
│   ├── workflows/ci.yml          # Lint, test, coverage, dan audit dependensi
│   └── dependabot.yml            # Pembaruan dependensi terjadwal
├── package.json
├── .env.example
├── CHANGELOG.md
├── CONTRIBUTING.md
└── README.md
```

### Tanggung jawab modul

UI dipisahkan dari data, perhitungan skor, dan validasi: `app.js` mengelola state bersama dan penyimpanan; `ui-exam.js` menangani simulasi serta hasil; `ui-duel.js` membangun tantangan; dan `scoring.js` memusatkan logika IRT. `schema-validator.js` menjadi batas validasi untuk soal, parameter IRT, sesi, dan payload skor, sementara `errors.js` menyediakan error bertipe dengan kode dan detail. Skrip browser dimuat berurutan sebagai skrip klasik dari `index.html`; aset lokal juga dicantumkan dalam app shell Service Worker.

`StorageEngine` menyimpan profil, skor per subtes dan minggu, bookmark, serta sesi aktif melalui `localStorage`, cookie satu tahun, dan cadangan `window.name`. Mekanisme berlapis ini mempertahankan progres lokal tanpa membutuhkan backend.

## Fresh Clone Quickstart

Persyaratan: Git, npm, dan Node.js 18.18 atau lebih baru untuk lint serta unit test. Pemeriksaan coverage bawaan Node.js memerlukan Node.js 22.9 atau lebih baru.

```bash
git clone https://github.com/Hylmi123/Simulasi_UTBK-SNBT.git
cd Simulasi_UTBK-SNBT
npm install
```

Jalankan server REST backend secara lokal:

```bash
npm start
```

Server mendengarkan pada `http://localhost:3000` secara default. `PORT` dan `CORS_ORIGIN` dapat diberikan sebagai environment variables saat deploy. Salin `.env.example` sebagai referensi konfigurasi; Node.js standar tidak memuat file `.env` secara otomatis. Tanpa database eksternal, skor API disimpan di `server/data/scores.json`; set `SCORE_STORAGE=memory` untuk penyimpanan in-memory. Untuk memakai `DATABASE_URL`, sediakan modul adapter melalui `DATABASE_ADAPTER_MODULE`; adapter harus menerapkan `initialize()`, `insertScore(score)`, dan `listScores(filters)`. Driver Turso/PostgreSQL tidak disertakan.

Endpoint tersedia di `GET /api/health`, `POST /api/scores`, dan `GET /api/leaderboard?subtest=PU&week=minggu1&limit=20`. Klien browser tetap menyimpan skor di perangkat dan mengantrekannya untuk sinkronisasi saat endpoint API tersedia.

Untuk menjalankan aplikasi web lewat server lokal (direkomendasikan untuk pengujian Service Worker/PWA):

```bash
python3 -m http.server 8000
```

Buka `http://localhost:8000` di peramban. Jalankan quality gates berikut dari direktori proyek:

```bash
npm run lint
npm run test:coverage
npm run validate
```

`test:coverage` menetapkan ambang cakupan baris minimal 80%. `npm run validate` menjalankan lint, semua unit test, dan pemeriksaan coverage. CI menguji lint serta unit test pada Node.js 18, 20, dan 22; validasi penuh termasuk coverage dan `npm audit --audit-level=high` dijalankan dengan Node.js 22.

## Roadmap dan Tata Kelola

Fase 3 membangun REST API server, repository skor dengan penyimpanan JSON atau adapter eksternal, dan antrean sinkronisasi client offline-first. Tahapan pengembangan berikutnya:

- **Fase 4 — Global Leaderboard:** peringkat nasional dan validasi kewajaran skor di server.
- **Fase 5 — Duel 1v1 Real-Time:** room pertandingan, sinkronisasi progres, dan penetapan pemenang.

Kontribusi, setup pengembangan, standar bank soal, dan aturan pull request dijelaskan di [CONTRIBUTING.md](CONTRIBUTING.md). Riwayat versi tersedia di [CHANGELOG.md](CHANGELOG.md).

## Lisensi

Proyek ini ditujukan untuk pembelajaran dan persiapan mandiri UTBK-SNBT. Lihat [LICENSE](LICENSE) untuk ketentuan penggunaan.
