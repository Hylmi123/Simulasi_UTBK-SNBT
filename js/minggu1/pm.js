/** Bank soal Minggu 1 — Penalaran Matematika. */
(() => {
  const target = typeof window !== "undefined" ? window : globalThis;
  const bank = {
    minggu1: [
      {
        id: "PM-W1-01",
        topic: "Pemodelan Tarif & Fungsi Linear",
        stimulus: "Sebuah layanan taksi daring menetapkan tarif awal (buka pintu) sebesar Rp10.000,00 untuk 2 km pertama, dan tarif tambahan Rp3.500,00 untuk setiap kilometer berikutnya.",
        question: "Jika Rina membayar ongkos perjalanan sebesar Rp41.500,00, berapa kilometer jarak perjalanan yang ditempuh Rina?",
        options: [
          "9 km",
          "10 km",
          "11 km",
          "12 km",
          "13 km"
        ],
        answer: 2,
        explanation: "Biaya jarak tambahan = 41.500 - 10.000 = Rp31.500,00. Jarak tambahan = 31.500 / 3.500 = 9 km. Total jarak = 2 km + 9 km = 11 km."
      },
      {
        id: "PM-W1-02",
        topic: "Geometri Terapan (Debit & Volume Tabung)",
        stimulus: "Sebuah tandon air berbentuk tabung memiliki diameter alas 140 cm dan tinggi 150 cm (π = 22/7). Tandon tersebut dalam keadaan kosong dan diisi air melalui keran dengan debit 15 liter per menit.",
        question: "Berapa lama waktu yang diperlukan hingga tandon terisi penuh?",
        options: [
          "1 jam 54 menit",
          "2 jam 14 menit",
          "2 jam 34 menit",
          "2 jam 44 menit",
          "3 jam 14 menit"
        ],
        answer: 2,
        explanation: "r = 70 cm = 7 dm, t = 150 cm = 15 dm. Volume = (22/7) × 7² × 15 = 22 × 7 × 15 = 2.310 dm³ = 2.310 liter. Waktu = 2.310 / 15 = 154 menit = 2 jam 34 menit."
      },
      {
        id: "PM-W1-03",
        topic: "Aritmetika Sosial (Bunga Majemuk)",
        stimulus: "Pak Hendra mendepositokan modal sebesar Rp20.000.000,00 di bank dengan sistem bunga majemuk sebesar 5% per tahun.",
        question: "Berapakah besar saldo deposito Pak Hendra tepat setelah 2 tahun?",
        options: [
          "Rp22.000.000,00",
          "Rp22.050.000,00",
          "Rp22.100.000,00",
          "Rp22.500.000,00",
          "Rp23.000.000,00"
        ],
        answer: 1,
        explanation: "M₂ = M₀(1 + i)² = 20.000.000 × (1,05)² = 20.000.000 × 1,1025 = Rp22.050.000,00."
      },
      {
        id: "PM-W1-04",
        topic: "Optimasi Keuntungan (Program Linear)",
        stimulus: "Sebuah toko roti memproduksi dua jenis kue: Kue A memerlukan 200 g tepung dan 50 g mentega, sedangkan Kue B memerlukan 100 g tepung dan 100 g mentega. Persediaan tepung adalah 4 kg dan mentega 2,5 kg. Laba Kue A Rp3.000,00/buah dan Kue B Rp4.000,00/buah.",
        question: "Berapakah keuntungan maksimum yang dapat diperoleh toko roti tersebut?",
        options: [
          "Rp90.000,00",
          "Rp100.000,00",
          "Rp110.000,00",
          "Rp120.000,00",
          "Rp130.000,00"
        ],
        answer: 2,
        explanation: "Kendala: 2x + y ≤ 40 (tepung) dan x + 2y ≤ 50 (mentega). Titik potong: x = 10, y = 20. Laba di (10,20) = 10(3.000) + 20(4.000) = 30.000 + 80.000 = Rp110.000,00. Cek titik pojok lain: (20,0) → 60.000; (0,25) → 100.000. Maksimum = Rp110.000,00."
      },
      {
        id: "PM-W1-05",
        topic: "Kesebangunan & Pengukuran Tak Langsung",
        stimulus: "Seorang siswa dengan tinggi badan 160 cm berdiri pada jarak 6 meter dari pangkal tiang bendera. Panjang bayangan siswa oleh sinar matahari adalah 2,4 meter dan ujung bayangan siswa berimpit dengan ujung bayangan tiang bendera.",
        question: "Berapakah tinggi tiang bendera tersebut?",
        options: [
          "4,8 meter",
          "5,2 meter",
          "5,6 meter",
          "6,0 meter",
          "6,4 meter"
        ],
        answer: 2,
        explanation: "Segitiga sebangun: t_tiang / 1,6 = (6 + 2,4) / 2,4 = 8,4 / 2,4 = 3,5. Maka t_tiang = 3,5 × 1,6 = 5,6 meter."
      },
      {
        id: "PM-W1-06",
        topic: "Kombinatorika (Pemilihan Tim)",
        stimulus: "Dari 6 kandidat putra dan 4 kandidat putri akan dipilih tim delegasi berisi 4 orang yang terdiri atas sekurang-kurangnya 2 putra.",
        question: "Banyaknya cara pembentukan tim delegasi tersebut adalah ....",
        options: [
          "145 cara",
          "165 cara",
          "185 cara",
          "195 cara",
          "210 cara"
        ],
        answer: 2,
        explanation: "Kasus 1 (2 putra, 2 putri): C(6,2)×C(4,2) = 15 × 6 = 90. Kasus 2 (3 putra, 1 putri): C(6,3)×C(4,1) = 20 × 4 = 80. Kasus 3 (4 putra, 0 putri): C(6,4)×C(4,0) = 15 × 1 = 15. Total = 90 + 80 + 15 = 185 cara."
      },
      {
        id: "PM-W1-07",
        topic: "Statistika Kontekstual (Data Berkelompok)",
        stimulus: "Rata-rata nilai tes potensi akademik 18 peserta gelombang pertama adalah 640, sedangkan rata-rata nilai 12 peserta gelombang kedua adalah 690.",
        question: "Berapakah rata-rata nilai gabungan seluruh peserta kedua gelombang tersebut?",
        options: [
          "655",
          "660",
          "665",
          "670",
          "675"
        ],
        answer: 1,
        explanation: "Rata-rata gabungan = (18×640 + 12×690) / (18 + 12) = (11.520 + 8.280) / 30 = 19.800 / 30 = 660."
      },
      {
        id: "PM-W1-08",
        topic: "Geometri Lintasan Terpendek (Pythagoras)",
        stimulus: "Sebuah kapal berlayar dari Pelabuhan A ke arah timur sejauh 48 km menuju Pulau B, kemudian berbelok ke arah utara sejauh 36 km menuju Pulau C, lalu berbelok lagi ke arah timur sejauh 12 km menuju Pulau D.",
        question: "Berapakah jarak lurus terpendek antara Pelabuhan A dan Pulau D?",
        options: [
          "64 km",
          "68 km",
          "70 km",
          "72 km",
          "96 km"
        ],
        answer: 2,
        explanation: "Perpindahan total arah timur = 48 + 12 = 60 km. Perpindahan arah utara = 36 km. Cek: √(60² + 36²) = √(3600 + 1296) = √4896 ≈ 69,97 km ≈ 70 km."
      },
      {
        id: "PM-W1-09",
        topic: "Peluang Bersyarat & Pengambilan Tanpa Pengembalian",
        stimulus: "Sebuah kotak berisi 6 lampu baik dan 4 lampu rusak. Diambil 2 lampu satu per satu tanpa pengembalian.",
        question: "Berapakah peluang terambilnya keduanya lampu baik?",
        options: [
          "1/3",
          "2/5",
          "9/25",
          "1/2",
          "3/5"
        ],
        answer: 0,
        explanation: "P(baik pertama dan baik kedua) = (6/10) × (5/9) = 30 / 90 = 1/3."
      },
      {
        id: "PM-W1-10",
        topic: "Pertumbuhan Eksponensial (Bakteri)",
        stimulus: "Suatu kultur bakteri membelah diri menjadi dua setiap 20 menit. Jika pada pukul 08.00 terdapat 150 bakteri.",
        question: "Berapa jumlah bakteri tersebut pada pukul 10.00 di hari yang sama?",
        options: [
          "4.800 bakteri",
          "6.400 bakteri",
          "9.600 bakteri",
          "12.800 bakteri",
          "19.200 bakteri"
        ],
        answer: 2,
        explanation: "Selang waktu 08.00 ke 10.00 = 120 menit = 6 kali pembelahan. Jumlah bakteri = 150 × 2⁶ = 150 × 64 = 9.600 bakteri."
      },
      {
        id: "PM-W1-11",
        topic: "Geometri Luas Daerah Terarsir",
        stimulus: "Sebuah taman berbentuk persegi dengan panjang sisi 14 meter. Di keempat sudut taman dibuat masing-masing seperempat lingkaran berjari-jari 7 meter yang ditanami bunga, sedangkan bagian tengah ditanami rumput gajah (π = 22/7).",
        question: "Berapakah luas bagian taman yang ditanami rumput gajah?",
        options: [
          "42 m²",
          "56 m²",
          "77 m²",
          "119 m²",
          "154 m²"
        ],
        answer: 0,
        explanation: "Empat seperempat lingkaran membentuk 1 lingkaran utuh berjari-jari 7 m: Luas bunga = (22/7)×7² = 154 m². Luas persegi = 14×14 = 196 m². Luas rumput = 196 - 154 = 42 m²."
      },
      {
        id: "PM-W1-12",
        topic: "Rasio & Waktu Kerja Bersama",
        stimulus: "Pompa A dapat menguras kolam renang dalam waktu 6 jam, sedangkan Pompa B dapat menguras kolam yang sama dalam waktu 4 jam. Pada awalnya kedua pompa dinyalakan bersama-sama selama 1 jam, kemudian Pompa B dimatikan.",
        question: "Berapa jam lagi waktu yang dibutuhkan Pompa A untuk menguras sisa air di kolam hingga habis?",
        options: [
          "2,5 jam",
          "3 jam",
          "3,5 jam",
          "4 jam",
          "4,5 jam"
        ],
        answer: 2,
        explanation: "Dalam 1 jam bersama, bagian terkuras = 1/6 + 1/4 = 5/12. Sisa kolam = 7/12 bagian. Waktu Pompa A sendirian = (7/12) / (1/6) = (7/12) × 6 = 3,5 jam."
      },
      {
        id: "PM-W1-13",
        topic: "Trigonometri Terapan (Sudut Elevasi)",
        stimulus: "Seorang pengamat berdiri pada jarak 30 meter dari kaki sebuah menara pemancar dan melihat puncak menara dengan sudut elevasi 30°. Jika tinggi mata pengamat dari tanah adalah 1,7 meter (√3 ≈ 1,73).",
        question: "Perkiraan tinggi total menara pemancar tersebut adalah ....",
        options: [
          "17,3 meter",
          "19,0 meter",
          "21,7 meter",
          "25,9 meter",
          "31,7 meter"
        ],
        answer: 1,
        explanation: "Tinggi menara di atas mata = 30 × tan 30° = 30 × (√3 / 3) = 10√3 ≈ 17,3 m. Tinggi total = 17,3 + 1,7 = 19,0 meter."
      },
      {
        id: "PM-W1-14",
        topic: "Skala Peta & Luas Wilayah",
        stimulus: "Sebuah kawasan industri digambarkan pada peta berskala 1 : 25.000 berbentuk persegi panjang berukuran 8 cm × 6 cm.",
        question: "Berapakah luas sebenarnya kawasan industri tersebut dalam satuan hektare (1 ha = 10.000 m²)?",
        options: [
          "30 ha",
          "120 ha",
          "300 ha",
          "480 ha",
          "3.000 ha"
        ],
        answer: 2,
        explanation: "Panjang sebenarnya = 8 × 25.000 cm = 200.000 cm = 2.000 m. Lebar sebenarnya = 6 × 25.000 cm = 1.500 m. Luas = 2.000 × 1.500 = 3.000.000 m² = 300 hektare."
      },
      {
        id: "PM-W1-15",
        topic: "Fungsi Kuadrat (Lintasan Peluru)",
        stimulus: "Tinggi sebuah roket air pada detik ke-t dirumuskan oleh fungsi h(t) = -5t² + 30t + 2 (dalam meter).",
        question: "Berapakah ketinggian maksimum yang dicapai roket air tersebut?",
        options: [
          "42 meter",
          "45 meter",
          "47 meter",
          "50 meter",
          "52 meter"
        ],
        answer: 2,
        explanation: "Waktu puncak t = -b / (2a) = -30 / (2×(-5)) = 3 detik. Tinggi maksimum h(3) = -5(9) + 30(3) + 2 = -45 + 90 + 2 = 47 meter."
      },
      {
        id: "PM-W1-16",
        topic: "Permutasi dengan Unsur Sama",
        stimulus: "Dari huruf-huruf pembentuk kata 'STATISTIKA' akan disusun kode sandi berbeda yang terdiri atas seluruh huruf tersebut.",
        question: "Banyaknya susunan kode sandi yang dapat dibentuk adalah ....",
        options: [
          "37.800",
          "50.400",
          "75.600",
          "151.200",
          "302.400"
        ],
        answer: 2,
        explanation: "Total huruf = 10 (S=2, T=3, A=2, I=2, K=1). Permutasi = 10! / (2! × 3! × 2! × 2!) = 3.628.800 / (2 × 6 × 2 × 2) = 3.628.800 / 48 = 75.600."
      },
      {
        id: "PM-W1-17",
        topic: "Aritmetika Sosial (Pajak & Diskon)",
        stimulus: "Sebuah restoran mengenakan pajak pertambahan nilai (PPN) sebesar 10% atas total harga makanan setelah diskon. Jika Keluarga Budi mendapat diskon anggota 20% dan membayar tagihan akhir sebesar Rp352.000,00.",
        question: "Berapakah harga awal makanan sebelum diskon dan pajak?",
        options: [
          "Rp360.000,00",
          "Rp380.000,00",
          "Rp400.000,00",
          "Rp420.000,00",
          "Rp440.000,00"
        ],
        answer: 2,
        explanation: "Harga akhir = 1,10 × (0,80 × H) = 0,88 H. Diketahui 0,88 H = 352.000 → H = 352.000 / 0,88 = Rp400.000,00."
      },
      {
        id: "PM-W1-18",
        topic: "Geometri Bangun Ruang (Limas)",
        stimulus: "Sebuah atap gazebo berbentuk limas segi empat beraturan memiliki alas persegi dengan panjang sisi 6 meter dan tinggi limas 4 meter.",
        question: "Berapakah luas permukaan sisi tegak atap gazebo tersebut (tidak termasuk alas)?",
        options: [
          "48 m²",
          "60 m²",
          "72 m²",
          "84 m²",
          "96 m²"
        ],
        answer: 1,
        explanation: "Tinggi segitiga sisi tegak = √(4² + 3²) = 5 m. Luas 4 segitiga sisi tegak = 4 × (½ × 6 × 5) = 4 × 15 = 60 m²."
      },
      {
        id: "PM-W1-19",
        topic: "Logika Antrean & Siklus Waktu",
        stimulus: "Lampu mercusuar A berkedip setiap 12 detik, mercusuar B setiap 15 detik, dan mercusuar C setiap 20 detik. Pada pukul 21.00.00 ketiga mercusuar berkedip bersamaan.",
        question: "Berapa kali ketiga mercusuar berkedip bersamaan selama rentang waktu pukul 21.00.00 sampai dengan pukul 21.10.00 (inklusif)?",
        options: [
          "9 kali",
          "10 kali",
          "11 kali",
          "12 kali",
          "15 kali"
        ],
        answer: 2,
        explanation: "KPK(12, 15, 20) = 60 detik = 1 menit. Dalam 10 menit (menit ke-0 sampai menit ke-10 inklusif), terjadi 10 + 1 = 11 kali kedipan bersamaan."
      },
      {
        id: "PM-W1-20",
        topic: "Rasio Campuran & Konsentrasi",
        stimulus: "Seorang apoteker mencampur 40 ml alkohol berkadar 70% dengan 60 ml alkohol berkadar 45%.",
        question: "Berapakah kadar alkohol dalam larutan campuran yang dihasilkan?",
        options: [
          "52%",
          "55%",
          "57,5%",
          "60%",
          "62%"
        ],
        answer: 1,
        explanation: "Volume alkohol murni = (40 × 0,70) + (60 × 0,45) = 28 + 27 = 55 ml. Total volume = 40 + 60 = 100 ml. Kadar = (55 / 100) × 100% = 55%."
      }
    ],
    minggu3: [],
    minggu4: []
  };

  bank.minggu1 = bank.minggu1.map((question, index) => ({
    ...question,
    no: index + 1,
    type: question.type || "pg",
    difficulty: question.difficulty || (index % 3 === 0 ? "hard" : index % 3 === 1 ? "medium" : "easy"),
    category: question.category || question.topic
  }));

  target.bankSoal = target.bankSoal || {};
  target.bankSoal.PM = bank;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = bank;
  }
})();
