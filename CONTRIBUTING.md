# Panduan Kontribusi

Terima kasih telah membantu mengembangkan Portal Simulasi UTBK-SNBT. Aplikasi ini
berjalan sebagai situs statis tanpa proses build; perubahan harus tetap kompatibel
dengan GitHub Pages dan penggunaan offline.

## Setup dari clone baru

Persyaratan pengembangan:

- Node.js 18.18 atau lebih baru untuk lint dan unit test
- Node.js 22.9 atau lebih baru untuk coverage threshold dan validasi lengkap
- npm
- Git

Siapkan dependensi dan jalankan seluruh pemeriksaan:

```bash
git clone https://github.com/Hylmi123/Simulasi_UTBK-SNBT.git
cd Simulasi_UTBK-SNBT
npm ci
npm run validate
npm audit --audit-level=high
```

`npm run validate` menjalankan ESLint, seluruh unit test, dan pemeriksaan coverage
baris dengan ambang minimum 80%. Opsi threshold bawaan Node memerlukan Node.js
22.9 atau lebih baru; CI tetap menjalankan lint dan unit test pada Node.js 18 dan
20. Untuk mencoba aplikasi, buka `index.html` di peramban. Pengujian
service worker/PWA lokal memerlukan secure context; gunakan
`http://localhost` (misalnya `python3 -m http.server 8000`) atau situs HTTPS.

## Standar perubahan bank soal

- Pertahankan kuota resmi per paket: PU 35, PPU 20, PBM 20, PK 20, LBI 30,
  LBE 20, dan PM 20 soal.
- Setiap soal harus mandiri: sertakan stimulus dan konteks lengkap, jangan
  bergantung pada nomor atau bacaan lain yang tidak ditampilkan.
- Isi kategori, tingkat kesulitan (`easy`, `medium`, atau `hard`), pertanyaan,
  jawaban, dan pembahasan yang jelas.
- Ikuti bentuk data yang digunakan generator dan bank soal:
  - `pg`: lima opsi unik dan `answer` berupa indeks 0–4.
  - `complex_table`: pernyataan dan array jawaban boolean yang berpasangan.
  - `short_answer`: jawaban teks.
- Gunakan karakter Unicode matematika yang lazim seperti `√`, `²`, `³`, `π`,
  `≤`, `≥`, `≠`, dan `÷`; jangan menulis sintaks LaTeX mentah seperti `$...$`.
- Perbarui atau tambahkan pengujian di `tests/` untuk perubahan perilaku atau
  data. Pastikan seluruh bank mempertahankan jumlah soal dan bentuk skemanya.

## Kode, antarmuka, dan kompatibilitas

- Pertahankan HTML5, CSS, dan JavaScript vanilla; jangan menambahkan langkah
  build yang memecah pemuatan statis atau merusak cache service worker.
- Untuk modul logika baru, ikuti pola modul yang sudah ada: ekspor yang dapat
  digunakan oleh browser dan CommonJS bila sesuai, serta uji logika murni di Node.
- Pertahankan kompatibilitas format penyimpanan lokal dan aksesibilitas tampilan
  mobile. Jangan memasukkan kredensial, data peserta, atau rahasia ke repositori.
- Jalankan `npm run validate` dan `npm audit --audit-level=high` sebelum
  mengajukan perubahan.

## Pull request dan pesan commit

- Buat pull request kecil dengan tujuan yang jelas; jelaskan perubahan,
  alasan, dan cara memverifikasinya.
- Sertakan hasil pengujian yang relevan dan tangkapan layar bila perubahan UI
  mengubah tampilan secara berarti.
- Gunakan pesan commit [Conventional Commits](https://www.conventionalcommits.org/),
  misalnya `feat(ui): add accessible question navigation`,
  `fix(scoring): handle empty responses`, `test(bank): validate weekly quotas`,
  atau `docs: explain offline setup`.
- Jangan menggabungkan perubahan yang tidak berkaitan dalam satu pull request.
