/** Bank soal Minggu 1 — Pengetahuan Kuantitatif. */
(() => {
  const target = typeof window !== "undefined" ? window : globalThis;
  const bank = {
    minggu1: [
      {
        id: "PK-W1-01",
        topic: "Operasi Aljabar & Eksponen",
        stimulus: "Diketahui bilangan real x dan y memenuhi 2ˣ = 5 dan 2ʸ = 3.",
        question: "Berapakah nilai dari 2^(2x - y + 1)?",
        options: [
          "25/3",
          "50/3",
          "75/2",
          "100/3",
          "50"
        ],
        answer: 1,
        explanation: "2^(2x - y + 1) = (2ˣ)² × 2¹ / 2ʸ = (5² × 2) / 3 = (25 × 2) / 3 = 50/3."
      },
      {
        id: "PK-W1-02",
        topic: "Hubungan Kuantitas P dan Q",
        stimulus: "Diketahui x adalah bilangan real yang memenuhi pertidaksamaan -3 < x < -1.<br>P = x² + 2x<br>Q = 0",
        question: "Manakah hubungan yang benar antara kuantitas P dan Q berdasarkan informasi yang diberikan?",
        options: [
          "P > Q",
          "Q > P",
          "P = Q",
          "Informasi yang diberikan tidak cukup untuk memutuskan salah satu dari tiga pilihan di atas",
          "P = 2Q"
        ],
        answer: 3,
        explanation: "P = x(x + 2). Untuk -3 < x < -2 (misal x = -2,5), P = (-2,5)(-0,5) = +1,25 > 0. Untuk -2 < x < -1 (misal x = -1,5), P = (-1,5)(+0,5) = -0,75 < 0. Karena tanda P bisa positif maupun negatif, hubungan P dan Q tidak dapat diputuskan."
      },
      {
        id: "PK-W1-03",
        topic: "Kecukupan Data (Geometri Segitiga)",
        stimulus: "Berapakah luas segitiga ABC siku-siku di B?<br>(1) Panjang sisi miring AC = 10 cm.<br>(2) Keliling segitiga ABC = 24 cm.",
        question: "Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.",
        options: [
          "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
          "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
          "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
          "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
          "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
        ],
        answer: 2,
        explanation: "Dari (1) saja: a² + c² = 100 (banyak kemungkinan luas). Dari (2) saja: a + c + √(a²+c²) = 24 (tidak tunggal). Gabungkan (1) & (2): a + c = 14 dan a² + c² = 100 → (a+c)² - 2ac = 100 → 196 - 2ac = 100 → ac = 48 → Luas = ½ ac = 24 cm². Keduanya bersama-sama cukup."
      },
      {
        id: "PK-W1-04",
        topic: "Fungsi Komposisi & Invers",
        stimulus: "Diketahui fungsi f(x) = 3x - 4 dan (f ∘ g)(x) = 6x + 5.",
        question: "Nilai dari g(2) adalah ....",
        options: [
          "5",
          "7",
          "9",
          "11",
          "13"
        ],
        answer: 1,
        explanation: "f(g(x)) = 3g(x) - 4 = 6x + 5 → 3g(x) = 6x + 9 → g(x) = 2x + 3. Maka g(2) = 2(2) + 3 = 7."
      },
      {
        id: "PK-W1-05",
        topic: "Persamaan Kuadrat & Akar-Akar",
        stimulus: "Akar-akar persamaan kuadrat x² - 5x + 3 = 0 adalah α dan β.",
        question: "Berapakah nilai dari α² + β² - αβ?",
        options: [
          "13",
          "16",
          "19",
          "22",
          "25"
        ],
        answer: 1,
        explanation: "α + β = 5 dan αβ = 3. α² + β² - αβ = (α + β)² - 3αβ = 5² - 3(3) = 25 - 9 = 16."
      },
      {
        id: "PK-W1-06",
        topic: "Statistika (Transformasi Data)",
        stimulus: "Suatu kumpulan data memiliki rata-rata 16 dan jangkauan 12. Setiap nilai dalam data tersebut dikalikan 2 kemudian dikurangi 5.",
        question: "Berapakah jumlah dari rata-rata baru dan jangkauan baru data tersebut?",
        options: [
          "46",
          "51",
          "56",
          "61",
          "66"
        ],
        answer: 1,
        explanation: "Rata-rata baru = 2(16) - 5 = 27. Jangkauan hanya terpengaruh perkalian: Jangkauan baru = 2(12) = 24. Jumlah = 27 + 24 = 51."
      },
      {
        id: "PK-W1-07",
        topic: "Geometri Sudut & Garis Sejajar",
        stimulus: "Pada segitiga ABC, sudut luar di titik C besarnya 125°. Jika besar sudut A adalah (2x + 10)° dan besar sudut B adalah (3x - 5)°.",
        question: "Berapakah besar sudut B?",
        options: [
          "48°",
          "58°",
          "67°",
          "72°",
          "77°"
        ],
        answer: 2,
        explanation: "Sudut luar segitiga sama dengan jumlah dua sudut dalam yang tidak berpelurus: (2x + 10) + (3x - 5) = 125 → 5x + 5 = 125 → 5x = 120 → x = 24. Sudut B = 3(24) - 5 = 72 - 5 = 67°."
      },
      {
        id: "PK-W1-08",
        topic: "Barisan & Deret Aritmetika",
        stimulus: "Suku ke-4 dan suku ke-9 suatu barisan aritmetika berturut-turut adalah 17 dan 37.",
        question: "Jumlah 15 suku pertama barisan tersebut adalah ....",
        options: [
          "465",
          "495",
          "525",
          "555",
          "585"
        ],
        answer: 1,
        explanation: "5b = 37 - 17 = 20 → b = 4. U₄ = a + 3(4) = 17 → a = 5. S₁₅ = (15/2)(2(5) + 14(4)) = (15/2)(10 + 56) = 15 × 33 = 495."
      },
      {
        id: "PK-W1-09",
        topic: "Matriks & Determinan",
        stimulus: "Diketahui matriks A = [[4, x], [2, 3]] merupakan matriks singular (tidak memiliki invers).",
        question: "Nilai x yang memenuhi adalah ....",
        options: [
          "4",
          "5",
          "6",
          "8",
          "12"
        ],
        answer: 2,
        explanation: "Matriks singular memiliki determinan = 0: (4)(3) - (x)(2) = 0 → 12 - 2x = 0 → x = 6."
      },
      {
        id: "PK-W1-10",
        topic: "Hubungan P dan Q (Peluang)",
        stimulus: "Dua buah dadu bersisi enam dilempar undi bersama-sama satu kali.<br>P = Peluang munculnya mata dadu berjumlah 8.<br>Q = 1/6",
        question: "Manakah hubungan yang benar antara kuantitas P dan Q?",
        options: [
          "P > Q",
          "Q > P",
          "P = Q",
          "Informasi tidak cukup",
          "P + Q = 1/2"
        ],
        answer: 1,
        explanation: "Pasangan berjumlah 8: (2,6), (3,5), (4,4), (5,3), (6,2) → ada 5 kejadian dari 36. P = 5/36. Sementara Q = 1/6 = 6/36. Jadi Q > P."
      },
      {
        id: "PK-W1-11",
        topic: "Pertidaksamaan Rasional",
        stimulus: "Himpunan penyelesaian dari pertidaksamaan (x - 4) / (x + 2) ≤ 0 adalah a < x ≤ b.",
        question: "Nilai dari b - a adalah ....",
        options: [
          "2",
          "4",
          "6",
          "8",
          "-2"
        ],
        answer: 2,
        explanation: "Pembuat nol pembilang x = 4 (termasuk, ≤ 0), pembuat nol penyebut x = -2 (tidak termasuk). Uji titik x = 0: -4/2 = -2 ≤ 0 (memenuhi). Jadi -2 < x ≤ 4, sehingga a = -2 dan b = 4. b - a = 4 - (-2) = 6."
      },
      {
        id: "PK-W1-12",
        topic: "Geometri Lingkaran",
        stimulus: "Sebuah juring lingkaran memiliki sudut pusat 72° dan panjang jari-jari 14 cm (π = 22/7).",
        question: "Berapakah luas juring lingkaran tersebut?",
        options: [
          "88 cm²",
          "112,4 cm²",
          "123,2 cm²",
          "154 cm²",
          "616 cm²"
        ],
        answer: 2,
        explanation: "Luas juring = (72° / 360°) × (22/7) × 14 × 14 = (1/5) × 616 = 123,2 cm²."
      },
      {
        id: "PK-W1-13",
        topic: "Kaidah Pencacahan",
        stimulus: "Dari angka-angka 1, 2, 3, 4, 5, dan 6 akan disusun bilangan ratusan genap yang terdiri atas tiga angka berbeda.",
        question: "Banyaknya bilangan yang dapat disusun adalah ....",
        options: [
          "48",
          "60",
          "72",
          "96",
          "120"
        ],
        answer: 1,
        explanation: "Digit satuan (genap: 2, 4, 6) = 3 pilihan. Digit ratusan (sisa angka) = 5 pilihan. Digit puluhan (sisa angka) = 4 pilihan. Total = 5 × 4 × 3 = 60 bilangan."
      },
      {
        id: "PK-W1-14",
        topic: "Kecukupan Data (Bilangan Bulat)",
        stimulus: "Apakah bilangan bulat positif n habis dibagi 6?<br>(1) n habis dibagi 3.<br>(2) n adalah bilangan genap.",
        question: "Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.",
        options: [
          "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
          "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
          "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
          "Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.",
          "Pernyataan (1) dan pernyataan (2) tidak cukup."
        ],
        answer: 2,
        explanation: "(1) saja: n=9 (tidak habis dibagi 6), n=12 (habis). (2) saja: n=4 (tidak), n=12 (habis). Jika digabung: bilangan genap (kelipatan 2) yang juga kelipatan 3 pasti habis dibagi KPK(2,3) = 6. Keduanya bersama-sama cukup."
      },
      {
        id: "PK-W1-15",
        topic: "Logaritma Dasar",
        stimulus: "Diketahui ²log 3 = p dan ³log 5 = q.",
        question: "Nilai dari ²log 45 dinyatakan dalam p dan q adalah ....",
        options: [
          "2p + q",
          "p² + pq",
          "2p + pq",
          "p + 2q",
          "2pq"
        ],
        answer: 2,
        explanation: "²log 45 = ²log(9 × 5) = ²log(3²) + ²log 5 = 2(²log 3) + (²log 3)(³log 5) = 2p + pq."
      },
      {
        id: "PK-W1-16",
        topic: "Himpunan & Diagram Venn",
        stimulus: "Dari 45 siswa kelas XII, terdapat 26 siswa gemar Fisika, 22 siswa gemar Kimia, dan 7 siswa tidak gemar keduanya.",
        question: "Banyaknya siswa yang gemar kedua mata pelajaran tersebut adalah ....",
        options: [
          "8 siswa",
          "10 siswa",
          "12 siswa",
          "14 siswa",
          "15 siswa"
        ],
        answer: 1,
        explanation: "45 - 7 = 26 + 22 - x → 38 = 48 - x → x = 10 siswa."
      },
      {
        id: "PK-W1-17",
        topic: "Persamaan Garis Lurus",
        stimulus: "Garis g melalui titik (2, -3) dan tegak lurus terhadap garis 2x - 4y + 7 = 0.",
        question: "Persamaan garis g adalah ....",
        options: [
          "2x + y - 1 = 0",
          "2x + y - 7 = 0",
          "x + 2y + 4 = 0",
          "2x - y - 7 = 0",
          "x - 2y - 8 = 0"
        ],
        answer: 0,
        explanation: "Gradien garis awal m₁ = -2/(-4) = 1/2. Karena tegak lurus, m₂ = -2. Persamaan garis g: y - (-3) = -2(x - 2) → y + 3 = -2x + 4 → 2x + y - 1 = 0."
      },
      {
        id: "PK-W1-18",
        topic: "Deret Geometri Tak Hingga",
        stimulus: "Sebuah bola dijatuhkan dari ketinggian 12 meter dan memantul kembali dengan ketinggian 3/4 kali dari ketinggian sebelumnya secara terus-menerus hingga berhenti.",
        question: "Berapakah panjang seluruh lintasan bola sampai berhenti?",
        options: [
          "48 meter",
          "60 meter",
          "72 meter",
          "84 meter",
          "96 meter"
        ],
        answer: 3,
        explanation: "Rumus lintasan bola memantul: S = h × (q + p)/(q - p) = 12 × (4 + 3)/(4 - 3) = 12 × 7 = 84 meter."
      },
      {
        id: "PK-W1-19",
        topic: "Hubungan P dan Q (Bangun Ruang)",
        stimulus: "Sebuah kubus memiliki panjang rusuk 6 cm.<br>P = Panjang diagonal ruang kubus tersebut.<br>Q = 10 cm.",
        question: "Manakah hubungan yang tepat antara P dan Q?",
        options: [
          "P > Q",
          "Q > P",
          "P = Q",
          "Informasi tidak cukup",
          "P = 2Q"
        ],
        answer: 0,
        explanation: "Diagonal ruang kubus P = 6√3 = √108. Sementara Q = 10 = √100. Karena √108 > √100, maka P > Q."
      },
      {
        id: "PK-W1-20",
        topic: "Trigonometri Dasar Segitiga Siku-Siku",
        stimulus: "Pada segitiga siku-siku PQR dengan sudut siku-siku di Q, diketahui nilai sin P = 5/13.",
        question: "Nilai dari tan R adalah ....",
        options: [
          "5/12",
          "12/5",
          "12/13",
          "13/12",
          "5/13"
        ],
        answer: 1,
        explanation: "sin P = depan/miring = QR/PR = 5/13. Dengan tripel Pythagoras (5,12,13), PQ = 12. Untuk sudut R, sisi depan = PQ = 12 dan sisi samping = QR = 5, maka tan R = 12/5."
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
  target.bankSoal.PK = bank;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = bank;
  }
})();
