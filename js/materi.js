/** Materi ringkas untuk tujuh subtes UTBK-SNBT. */
window.materiSubtes = {
  PU: {
    title: "Penalaran Umum (PU) — Kerangka SNPMB",
    subtitle: "35 Soal (10 Penalaran Induktif, 10 Penalaran Deduktif, 15 Penalaran Kuantitatif) • Waktu 30 Menit",
    sections: [
      {
        heading: "1. Penalaran Deduktif (Silogisme & Logika Proposisi)",
        points: [
          "Modus Ponens: Jika P → Q, dan P benar, maka kesimpulan sah adalah Q.",
          "Modus Tollens: Jika P → Q, dan ~Q (tidak Q) terjadi, maka kesimpulan sah adalah ~P.",
          "Silogisme Hipotetis: Jika P → Q dan Q → R, maka P → R.",
          "Ekuivalensi Implikasi: Pernyataan 'Jika P maka Q' bernilai sama dengan '~P atau Q' serta kontraposisinya 'Jika ~Q maka ~P'.",
          "Negasi Kuantor: Negasi dari 'Semua A adalah B' adalah 'Ada/Beberapa A yang bukan B'."
        ]
      },
      {
        heading: "2. Penalaran Induktif (Generalisasi, Analogi, Sebab-Akibat)",
        points: [
          "Memperkuat Argumen: Cari opsi yang menyajikan fakta baru/bukti empiris yang mendukung premis atau menutup celah bantahan.",
          "Memperlemah Argumen: Cari opsi yang menunjukkan adanya faktor penyebab lain (variabel pengganggu) atau contoh penyangkal.",
          "Simpulan Paling Didukung: Jangan memilih opsi yang terlalu ekstrem (menggunakan kata 'seluruh', 'pasti', 'tidak pernah') jika teks hanya menyajikan data sebagian."
        ]
      },
      {
        heading: "3. Penalaran Kuantitatif (Deret, Aritmetika Sosial, Interpretasi Grafik)",
        points: [
          "Deret Angka: Periksa selisih tingkat 1, selisih tingkat 2, pola loncat 1 atau loncat 2 larik, serta kombinasi operasi (+, ×, kuadrat).",
          "Perbandingan Senilai & Berbalik Nilai: Pada pekerjaan proyek/persediaan pakan, pastikan apakah penambahan pekerja mempercepat waktu (berbalik nilai).",
          "Strategi Waktu: Alokasikan maksimal 50 detik per soal. Jika deret buntu dalam 25 detik, tandai ragu-ragu dan lanjut ke soal berikutnya."
        ]
      }
    ],
    examples: [
      {
        question: "Jika sensor aktif maka alarm berbunyi. Jika alarm berbunyi maka petugas menerima notifikasi. Ternyata petugas tidak menerima notifikasi. Simpulan apa yang pasti benar?",
        answer: "Sensor tidak aktif.",
        explanation: "Rantai implikasi sensor aktif → alarm → notifikasi. Dengan notifikasi tidak terjadi, kontraposisi memberi simpulan sensor tidak aktif."
      }
    ]
  },
  PPU: {
    title: "Pengetahuan dan Pemahaman Umum (PPU)",
    subtitle: "20 Soal • Waktu 15 Menit (45 Detik/Soal)",
    sections: [
      {
        heading: "1. Semantik & Makna Kata Kontekstual",
        points: [
          "Makna Denotatif vs Konotatif: Pahami pergeseran makna (ameliorasi, peyorasi, asosiasi, sinestesia) sesuai konteks kalimat.",
          "Relasi Makna: Sinonim (persamaan), Antonim (lawan kata), Hiponim (kata khusus seperti 'melati'), Hipernim (kata umum seperti 'bunga'), Polisemi (satu kata banyak makna terkait)."
        ]
      },
      {
        heading: "2. Morfologi & Pembentukan Kata",
        points: [
          "Imbuhan meN- + kata dasar berawalan K, T, S, P luluh jika huruf kedua adalah vokal (contoh: meN- + sapu → menyapu; meN- + kritik → mengkritik karena 'kr' konsonan rangkap).",
          "Bentuk Terikat: 'pasca-', 'antar-', 'non-', 'sub-', 'tuna-', 'maha-' ditulis serangkai dengan kata dasar (contoh: pascapanen, antarkota), kecuali diikuti kata berhuruf kapital diberi tanda hubung (non-Indonesia)."
        ]
      },
      {
        heading: "3. Kepaduan Wacana & Gagasan Utama",
        points: [
          "Gagasan utama paragraf selalu terletak pada kalimat utama (deduktif di awal, induktif di akhir, atau campuran).",
          "Kalimat sumbang adalah kalimat yang subjek atau topiknya menyimpang dari ide pokok paragraf."
        ]
      }
    ],
    examples: [
      {
        question: "Dalam kalimat “Usaha kecil itu tetap resilien setelah pemasok utamanya berhenti beroperasi”, apa makna kata resilien?",
        answer: "Mampu bertahan dan pulih ketika menghadapi tekanan.",
        explanation: "Konteks menunjukkan usaha tersebut mampu menyesuaikan diri dan pulih setelah mengalami gangguan pasokan."
      }
    ]
  },
  PBM: {
    title: "Pemahaman Bacaan dan Menulis (PBM)",
    subtitle: "20 Soal • Waktu 25 Menit",
    sections: [
      {
        heading: "1. Pedoman Umum EYD Edisi Kelima (EYD V)",
        points: [
          "Huruf Kapital: Dipakai pada nama geografi yang diikuti nama diri (Selat Sunda, Gunung Semeru), tetapi tidak kapital jika tidak diikuti nama diri (berlayar ke selat).",
          "Tanda Koma (,): Wajib dipakai sebelum konjungsi intrakalimat pertentangan ('tetapi', 'melainkan', 'sedangkan') dan setelah konjungsi antarkalimat ('Oleh karena itu,', 'Dengan demikian,', 'Namun,').",
          "Kata Depan vs Imbuhan: 'di' dan 'ke' sebagai penunjuk tempat ditulis terpisah (di rumah, ke sekolah), sedangkan sebagai awalan pasif ditulis serangkai (dibaca, dibawa)."
        ]
      },
      {
        heading: "2. Kalimat Efektif & Kehematan Kata",
        points: [
          "Syarat Kalimat Baku: Minimal memiliki Subjek (S) dan Predikat (P) yang jelas. Hindari meletakkan preposisi ('bagi', 'untuk', 'dalam', 'pada') di depan Subjek.",
          "Hindari Pleonasme: Seperti 'agar supaya', 'para hadirin sekalian', 'saling bertukar-tukaran', 'naik ke atas'."
        ]
      },
      {
        heading: "3. Kata Baku Sering Keliru di UTBK",
        points: [
          "Baku: analisis, apotek, atlet, atmosfer, diagnosa (salah) → diagnosis (baku), efektif, ekstrem, hakikat, hierarki, ijazah, izin, jadwal, kaidah, karier, kompleks, konkret, kreatif, kuitansi, metode, nasihat, objek, praktik, provinsi, risiko, sistem, subjektif, teknik, teknologi."
        ]
      }
    ],
    examples: [
      {
        question: "Perbaiki kalimat “Para petugas-petugas mencatat hasil pengukuran, tetapi mereka belum memeriksa ulang data.”",
        answer: "Para petugas mencatat hasil pengukuran, tetapi mereka belum memeriksa ulang data.",
        explanation: "Kata para sudah menandai bentuk jamak sehingga petugas tidak perlu diulang. Koma sebelum tetapi memisahkan dua klausa yang bertentangan."
      }
    ]
  },
  PK: {
    title: "Pengetahuan Kuantitatif (PK)",
    subtitle: "20 Soal • Waktu 20 Menit (1 Menit/Soal)",
    sections: [
      {
        heading: "1. Tipe Soal Khas SNPMB: Hubungan P dan Q & Kecukupan Data",
        points: [
          "Hubungan P dan Q: Uji nilai batas (bilangan negatif, nol, pecahan antara 0 dan 1, bilangan positif besar) sebelum menyimpulkan P > Q atau P < Q.",
          "Kecukupan Data (Pernyataan 1 dan 2): Uji pernyataan (1) sendirian terlebih dahulu. Lalu lupakan (1), uji pernyataan (2) sendirian. Gabungkan (1) & (2) HANYA jika masing-masing sendirian tidak cukup."
        ]
      },
      {
        heading: "2. Rumus Inti Aljabar, Fungsi, dan Statistika",
        points: [
          "Identitas Aljabar: a² - b² = (a - b)(a + b); (a + b)² = a² + 2ab + b².",
          "Fungsi Komposisi & Invers: (f ∘ g)(x) = f(g(x)); jika f(x) = (ax + b)/(cx + d), maka f⁻¹(x) = (-dx + b)/(cx - a).",
          "Statistika: Jika setiap data dikali p lalu ditambah q, maka Rata-rata dan Median ikut dikali p dan ditambah q, sedangkan Jangkauan dan Simpangan Baku HANYA dikali |p|."
        ]
      },
      {
        heading: "3. Geometri & Peluang",
        points: [
          "Tripel Pythagoras Wajib Hafal: (3,4,5), (5,12,13), (7,24,25), (8,15,17) beserta kelipatannya.",
          "Sudut Segitiga & Garis Sejajar: Jumlah sudut dalam segitiga = 180°; sudut berpelurus = 180°."
        ]
      }
    ],
    examples: [
      {
        question: "Biaya pemeriksaan terdiri atas biaya tetap Rp3.000 dan Rp2.000 per sampel. Jika total biaya Rp17.000, berapa sampel yang diperiksa?",
        answer: "7 sampel.",
        explanation: "Misalkan banyak sampel x. Persamaan 3.000 + 2.000x = 17.000 menghasilkan x = 14.000 ÷ 2.000 = 7."
      }
    ]
  },
  LBI: {
    title: "Literasi dalam Bahasa Indonesia (LBI)",
    subtitle: "30 Soal • Waktu 42,5 Menit",
    sections: [
      {
        heading: "1. Tiga Level Kognitif Resmi SNPMB",
        points: [
          "Access & Retrieve (Menemukan Informasi Tersurat): Verifikasi fakta spesifik dalam teks. Waspadai jebakan kata kuantitas mutlak ('semua', 'hanya', 'selalu').",
          "Integrate & Interpret (Memahami & Menafsirkan): Menentukan simpulan logis, hubungan sebab-akibat antarparagraf, makna istilah teknis, serta makna simbolis/majas dalam kutipan sastra.",
          "Evaluate & Reflect (Mengevaluasi & Merefleksi): Menilai pernyataan yang memperkuat/memperlemah argumen penulis, membedakan fakta dengan opini, serta memprediksi dampak."
        ]
      },
      {
        heading: "2. Strategi Membaca Teks Panjang (300–500 Kata)",
        points: [
          "Baca pertanyaan terlebih dahulu sebelum membaca teks secara menyeluruh untuk menandai kata kunci (skimming & scanning).",
          "Perhatikan nomor paragraf [1], [2], [3] yang dirujuk soal agar hemat waktu pencarian bukti."
        ]
      }
    ],
    examples: [
      {
        question: "Teks menyebut jumlah sampah terpilah naik dari 20 menjadi 28 ton setelah program dimulai, tetapi tidak membandingkannya dengan wilayah tanpa program. Simpulan paling hati-hati?",
        answer: "Jumlah terpilah meningkat bersamaan dengan program, tetapi sebab-akibatnya belum terbukti.",
        explanation: "Data menunjukkan perubahan sebelum-sesudah, tetapi tanpa kelompok pembanding faktor lain belum dapat disingkirkan."
      }
    ]
  },
  LBE: {
    title: "Literasi dalam Bahasa Inggris (LBE)",
    subtitle: "20 Soal • Waktu 20 Menit",
    sections: [
      {
        heading: "1. Jenis Pertanyaan Utama Reading Comprehension UTBK",
        points: [
          "Main Idea / Best Title: Cari tema payung yang mencakup seluruh paragraf, bukan detail yang hanya muncul di satu kalimat.",
          "Author's Tone & Attitude: Perhatikan kata sifat/keterangan bernuansa emosional (skeptical, objective, concerned, optimistic, critical).",
          "Inference / Implied Meaning: Jawaban benar merupakan parafrase logis dari teks tanpa menambah asumsi di luar bacaan."
        ]
      },
      {
        heading: "2. Penanda Transisi (Discourse Markers)",
        points: [
          "Pertentangan: However, Nevertheless, On the other hand, Despite, Whereas.",
          "Sebab-Akibat: Consequently, Therefore, Hence, Thus, As a result.",
          "Penambahan/Penekanan: Furthermore, Moreover, In addition, Notably."
        ]
      }
    ],
    examples: [
      {
        question: "A report states: “The new route reduced average travel time from 40 to 30 minutes, although the study covered only weekdays.” What is the most cautious conclusion?",
        answer: "Travel time fell during the observed weekdays, but the result may not represent every day.",
        explanation: "The measured decrease is explicit, while the weekday-only sample limits how broadly the finding can be generalized."
      }
    ]
  },
  PM: {
    title: "Penalaran Matematika (PM)",
    subtitle: "20 Soal • Waktu 42,5 Menit (±2 Menit/Soal)",
    sections: [
      {
        heading: "1. Pemodelan Matematika dari Masalah Kontekstual",
        points: [
          "Terjemahkan narasi soal cerita menjadi variabel, persamaan linear/kuadrat, pertidaksamaan, atau fungsi.",
          "Periksa satuan ukuran (liter vs m³, km/jam vs m/detik, rupiah vs ribuan rupiah) sebelum melakukan perhitungan akhir."
        ]
      },
      {
        heading: "2. Topik Prioritas Penalaran Matematika",
        points: [
          "Aritmetika Sosial & Finansial: Bunga majemuk, diskon bertingkat, pajak, rasio campuran.",
          "Geometri Terapan: Luas permukaan bangun ruang, volume debit air, perbandingan kesebangunan bayangan/skala peta, dan jarak lintasan terpendek.",
          "Kombinatorika & Peluang: Kaidah pencacahan dengan syarat khusus, permutasi siklis, kombinasi pemilihan tim, dan peluang kejadian bersyarat."
        ]
      }
    ],
    examples: [
      {
        question: "Sebuah alat seharga Rp250.000 mendapat diskon 20%. Berapa harga setelah diskon?",
        answer: "Rp200.000.",
        explanation: "Diskon = 20% × Rp250.000 = Rp50.000. Harga akhir = Rp250.000 − Rp50.000 = Rp200.000."
      }
    ]
  }
};
