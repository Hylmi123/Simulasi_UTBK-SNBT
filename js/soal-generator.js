/** Shared builders for the weekly HOTS question banks. */
(() => {
  const target = typeof window !== "undefined" ? window : globalThis;
  const schemaValidator = target.UTBKSchemaValidator ||
    (typeof require === "function" ? require("./schema-validator.js") : null);
  const errorTypes = target.UTBKErrors ||
    (typeof require === "function" ? require("./errors.js") : null);
  if (!schemaValidator || !errorTypes) {
    throw new Error("UTBKErrors dan UTBKSchemaValidator harus dimuat sebelum soal-generator.js.");
  }
  const CODES = ["PU", "PPU", "PBM", "PK", "LBI", "LBE", "PM"];

  function makeQuestion(code, week, no, category, stimulus, question, options, answer, explanation) {
    const item = {
      no,
      type: "pg",
      difficulty: no % 3 === 0 ? "hard" : no % 3 === 2 ? "medium" : "easy",
      category,
      stimulus,
      question,
      options,
      answer,
      explanation,
      id: `${code}-W${week}-${String(no).padStart(2, "0")}`,
      topic: category
    };
    return schemaValidator.validateQuestion(item, { path: `${code}-W${week}-${no}` });
  }

  function numericChoices(value, step = 1, suffix = "") {
    return [value - 2 * step, value - step, value, value + step, value + 2 * step]
      .map((choice) => `${choice}${suffix}`);
  }

  function withCorrect(correct, distractors) {
    return [distractors[0], distractors[1], correct, distractors[2], distractors[3]];
  }

  const vocab = {
    2: [
      ["akuntabel", "dapat dipertanggungjawabkan", "Laporan dana itu disebut akuntabel karena setiap pengeluaran memiliki bukti dan penanggung jawab."],
      ["adaptif", "mampu menyesuaikan diri", "Kurikulum adaptif mengubah metode belajar ketika kebutuhan peserta berubah."],
      ["disparitas", "perbedaan atau kesenjangan", "Disparitas akses internet antara pusat kota dan desa terpencil masih terlihat."],
      ["insentif", "dorongan atau penghargaan untuk melakukan sesuatu", "Pemerintah memberi insentif kepada gedung yang berhasil menghemat energi."],
      ["mitigasi", "upaya mengurangi dampak buruk", "Pembuatan sumur resapan merupakan mitigasi banjir, bukan penghapusan risiko sepenuhnya."],
      ["presisi", "ketepatan yang tinggi", "Alat ukur berpresisi tinggi menghasilkan pembacaan yang hampir sama pada pengulangan."],
      ["resilien", "mampu pulih setelah mengalami tekanan", "Usaha kecil yang resilien kembali beroperasi setelah rantai pasoknya terganggu."],
      ["parsial", "hanya mencakup sebagian", "Kesimpulan itu masih parsial karena baru memakai data dari satu kecamatan."],
      ["relevan", "berkaitan langsung dengan hal yang dibahas", "Contoh tersebut relevan karena menguji variabel yang sama dengan penelitian."],
      ["validasi", "pemeriksaan untuk memastikan keabsahan", "Sebelum dipakai, instrumen survei melewati validasi oleh pakar."],
      ["komprehensif", "mencakup berbagai aspek secara menyeluruh", "Kajian komprehensif menilai biaya, manfaat, dan dampak sosial kebijakan."],
      ["fluktuatif", "berubah-ubah naik dan turun", "Harga komoditas itu fluktuatif sehingga proyeksi bulanan perlu diperbarui."],
      ["signifikan", "cukup berarti atau penting", "Kenaikan hasil panen signifikan dibandingkan perubahan kecil pada kelompok kontrol."],
      ["transparan", "terbuka sehingga dapat diketahui pihak terkait", "Seleksi transparan memublikasikan kriteria dan hasil penilaian."],
      ["alternatif", "pilihan lain sebagai pengganti", "Ketika jalur utama ditutup, warga memakai rute alternatif."],
      ["konvergen", "bergerak menuju kesamaan atau titik temu", "Dua perkiraan konvergen setelah peneliti menambah jumlah sampel."],
      ["anomali", "keadaan yang menyimpang dari pola umum", "Lonjakan suhu pada satu sensor dianggap anomali dan diperiksa ulang."],
      ["inklusif", "melibatkan atau dapat diakses oleh beragam kelompok", "Rancangan inklusif menyediakan akses bagi pengguna kursi roda."],
      ["krusial", "sangat penting dalam menentukan hasil", "Ketepatan waktu pengiriman menjadi faktor krusial bagi bahan yang mudah rusak."],
      ["konsisten", "tetap atau selaras dari waktu ke waktu", "Hasil tetap konsisten ketika pengukuran diulang oleh tim berbeda."]
    ],
    3: [
      ["akumulasi", "pengumpulan atau penambahan bertahap", "Akumulasi sampah di saluran meningkat ketika pembersihan tertunda."],
      ["konservasi", "pelindungan dan pengelolaan sumber daya", "Program konservasi menjaga habitat sekaligus membatasi pemanfaatan berlebih."],
      ["eksplisit", "dinyatakan secara jelas dan langsung", "Aturan itu eksplisit menyebut batas usia peserta."],
      ["implisit", "tersirat tanpa dinyatakan langsung", "Dari urutan keputusan, tersirat bahwa keselamatan menjadi prioritas."],
      ["kredibel", "dapat dipercaya karena didukung bukti", "Klaim itu kredibel setelah sumber data dan metodenya dibuka."],
      ["kumulatif", "bertambah sebagai hasil penggabungan bertahap", "Dampak kumulatif polusi terlihat setelah paparan berlangsung lama."],
      ["sporadis", "terjadi sesekali dan tidak teratur", "Gangguan sporadis pada jaringan muncul hanya pada jam tertentu."],
      ["substansial", "besar atau bermakna dalam jumlah maupun dampak", "Perbaikan substansial terlihat setelah waktu tempuh turun hampir sepertiga."],
      ["tendensi", "kecenderungan umum", "Data lima tahun menunjukkan tendensi konsumsi listrik meningkat."],
      ["diversifikasi", "penganekaragaman pilihan atau sumber", "Diversifikasi tanaman mengurangi ketergantungan petani pada satu komoditas."],
      ["replikasi", "pengulangan penelitian untuk menguji konsistensi", "Replikasi di kota lain menguji apakah temuan berlaku di luar lokasi awal."],
      ["proyeksi", "perkiraan keadaan mendatang berdasarkan data", "Proyeksi kebutuhan air disusun dari pertumbuhan penduduk dan curah hujan."],
      ["indikator", "penanda yang digunakan untuk menilai keadaan", "Tingkat kehadiran dipakai sebagai salah satu indikator partisipasi."],
      ["optimalisasi", "upaya membuat penggunaan sesuatu lebih efektif", "Optimalisasi rute mengurangi jarak tempuh tanpa menambah armada."],
      ["resiprokal", "bersifat timbal balik", "Perjanjian resiprokal memberi hak dan kewajiban kepada kedua pihak."],
      ["dinamis", "terus berubah dan berkembang", "Kebutuhan energi bersifat dinamis mengikuti pola aktivitas warga."],
      ["esensial", "sangat mendasar dan diperlukan", "Akses air bersih merupakan kebutuhan esensial bagi kesehatan."],
      ["moderat", "tidak berlebihan atau berada di tingkat sedang", "Tim memilih target moderat yang dapat dicapai tanpa mengabaikan mutu."],
      ["kontaminasi", "masuknya unsur yang mencemari", "Kontaminasi silang dicegah dengan memisahkan alat untuk bahan mentah."],
      ["fluktuasi", "perubahan naik-turun yang tidak tetap", "Fluktuasi debit sungai perlu diperhitungkan dalam desain bendungan."]
    ],
    4: [
      ["ambigu", "memiliki lebih dari satu kemungkinan makna", "Instruksi itu ambigu sehingga dua kelompok menafsirkannya secara berbeda."],
      ["apresiasi", "penilaian atau penghargaan terhadap sesuatu", "Apresiasi terhadap karya meningkat setelah pameran dibuka untuk umum."],
      ["artikulasi", "pengungkapan gagasan secara jelas", "Artikulasi kebijakan yang jelas membantu warga memahami haknya."],
      ["asosiasi", "hubungan atau kaitan antara dua hal", "Asosiasi antara tidur cukup dan konsentrasi tampak pada hasil survei."],
      ["autentik", "asli dan dapat dipastikan keasliannya", "Arsip autentik memuat tanda tangan dan nomor registrasi yang dapat diverifikasi."],
      ["deduksi", "penarikan simpulan khusus dari prinsip umum", "Dengan deduksi, peneliti menerapkan aturan umum pada kasus yang memenuhi syarat."],
      ["ekstrapolasi", "perkiraan di luar rentang data yang diamati", "Ekstrapolasi tren lima tahun ke masa depan harus disertai asumsi."],
      ["implikasi", "dampak atau konsekuensi yang mungkin timbul", "Implikasi kebijakan itu mencakup biaya baru bagi operator."],
      ["inkonsistensi", "ketidakselarasan antara bagian-bagian", "Inkonsistensi angka pada dua tabel membuat laporan perlu diperiksa."],
      ["intervensi", "tindakan terencana untuk mengubah suatu keadaan", "Intervensi berupa pendampingan diberikan kepada sekolah dengan tingkat putus sekolah tinggi."],
      ["konvergensi", "proses menuju kesamaan atau penyatuan", "Konvergensi hasil dari tiga metode memperkuat keyakinan peneliti."],
      ["legitimasi", "pengakuan atau dasar keabsahan", "Proses konsultasi memberi legitimasi sosial pada keputusan bersama."],
      ["objektif", "berdasarkan fakta, bukan kepentingan pribadi", "Penilai objektif memakai rubrik yang sama untuk semua peserta."],
      ["paradigma", "kerangka berpikir atau model dasar", "Paradigma baru melihat kota sebagai ekosistem, bukan sekadar jaringan jalan."],
      ["proporsi", "perbandingan bagian terhadap keseluruhan", "Proporsi ruang hijau terhadap luas kawasan masih di bawah target."],
      ["sintesis", "penggabungan gagasan menjadi pemahaman baru", "Sintesis beberapa temuan menghasilkan rekomendasi yang lebih utuh."],
      ["variabel", "faktor yang nilainya dapat berubah", "Usia peserta dicatat sebagai variabel dalam analisis."],
      ["moderat", "berada pada tingkat sedang dan tidak ekstrem", "Pendekatan moderat menjaga biaya tetap terkendali tanpa menghentikan layanan."],
      ["resolusi", "ketetapan atau keputusan untuk menyelesaikan masalah", "Resolusi rapat menetapkan jadwal evaluasi dan pembagian tugas."],
      ["korelasi", "hubungan perubahan antara dua hal", "Korelasi dua variabel tidak dengan sendirinya membuktikan hubungan sebab-akibat."]
    ]
  };

  const grammar = [
    ["Para peneliti-peneliti mencatat perubahan debit sungai.", "Para peneliti mencatat perubahan debit sungai.", "Kata para sudah menandai bentuk jamak; pengulangan penanda jamak dihilangkan."],
    ["Karena akses data terbatas, sehingga tim menunda publikasi.", "Karena akses data terbatas, tim menunda publikasi.", "Konjungsi karena dan sehingga tidak dipakai sekaligus dalam satu hubungan sebab-akibat."],
    ["Dalam laporan itu membahas dampak perluasan jalur bus.", "Laporan itu membahas dampak perluasan jalur bus.", "Frasa depan dalam membuat kalimat kehilangan subjek; subjek perlu dinyatakan."],
    ["Hasil daripada pengukuran menunjukkan pola yang stabil.", "Hasil pengukuran menunjukkan pola yang stabil.", "Kata daripada tidak diperlukan untuk menyatakan kepemilikan atau asal hasil."],
    ["Tim menguji sensor, alat tersebut dipasang di lima titik.", "Tim menguji sensor; alat tersebut dipasang di lima titik.", "Dua klausa setara tidak boleh disambungkan hanya dengan koma."],
    ["Data dikumpulkan untuk agar perbandingan dapat dilakukan.", "Data dikumpulkan agar perbandingan dapat dilakukan.", "Gabungan untuk agar berlebihan; satu konjungsi tujuan sudah cukup."],
    ["Tim bertugas mengumpulkan data, memeriksa sampel, dan hasilnya disusun.", "Tim bertugas mengumpulkan data, memeriksa sampel, dan menyusun hasilnya.", "Predikat dalam perincian harus sejajar; ketiganya menggunakan bentuk verba aktif."],
    ["Sampel itu di analisis sebelum hasil diumumkan.", "Sampel itu dianalisis sebelum hasil diumumkan.", "Awalan di- pada verba pasif ditulis serangkai."],
    ["Kebijakan tersebut berdampak pada pengaruh biaya operasional.", "Kebijakan tersebut memengaruhi biaya operasional.", "Bentuk berdampak pada pengaruh mengulang makna; gunakan verba memengaruhi secara langsung."],
    ["Mereka merubah jadwal setelah menerima masukan.", "Mereka mengubah jadwal setelah menerima masukan.", "Bentuk baku verba tersebut adalah mengubah."],
    ["Baik kualitas data meningkat dan waktu analisis berkurang.", "Kualitas data meningkat dan waktu analisis berkurang.", "Pasangan baik ... maupun ... harus lengkap; susunan sederhana lebih efektif."],
    ["Rapat itu membahas tentang rencana pemantauan.", "Rapat itu membahas rencana pemantauan.", "Verba membahas sudah memerlukan objek langsung tanpa tentang."],
    ["Sistem baru lebih efisien dibanding sistem lama.", "Sistem baru lebih efisien daripada sistem lama.", "Perbandingan dengan kata lebih lazim diikuti daripada."],
    ["Di antara faktor-faktor itu, biaya menjadi yang paling utama sekali.", "Di antara faktor-faktor itu, biaya menjadi faktor utama.", "Ungkapan paling utama sekali berlebihan dan dapat dipadatkan."],
    ["Petugas mencatat suhu, kelembapan dan tekanan udara.", "Petugas mencatat suhu, kelembapan, dan tekanan udara.", "Koma digunakan untuk memisahkan unsur terakhir dalam perincian."],
    ["Antar kota dibangun pusat pertukaran informasi.", "Antarkota dibangun pusat pertukaran informasi.", "Bentuk terikat antar- ditulis serangkai dengan kata yang mengikutinya."],
    ["Program itu tidak hanya menghemat air, tetapi juga pengurangan biaya.", "Program itu tidak hanya menghemat air, tetapi juga mengurangi biaya.", "Unsur setelah tidak hanya ... tetapi juga ... perlu sejajar secara gramatikal."],
    ["Jika dibandingkan dengan produksi tahun lalu, produksi tahun ini meningkat menjadi lebih tinggi.", "Dibandingkan dengan produksi tahun lalu, produksi tahun ini meningkat.", "Ungkapan meningkat menjadi lebih tinggi mengulang makna kenaikan dan dipadatkan."],
    ["Pihak yang mana mengelola arsip wajib mencatat peminjaman.", "Pihak yang mengelola arsip wajib mencatat peminjaman.", "Bentuk yang mana tidak diperlukan sebagai penghubung klausa pewatas."],
    ["Penelitian ini bertujuan untuk mengetahui tentang pola migrasi.", "Penelitian ini bertujuan mengetahui pola migrasi.", "Untuk dan tentang dapat dihilangkan tanpa mengubah maksud kalimat."]
  ];

  const research = {
    2: [
      ["transportasi pengumpan", "rute bus kecil dari permukiman ke stasiun", "warga pinggiran", 18, 12, "jumlah perjalanan yang ditempuh tanpa kendaraan pribadi", "survei hanya berlangsung selama dua bulan"],
      ["atap peneduh sekolah", "pemasangan peneduh pada halaman yang panas", "siswa sekolah dasar", 31, 24, "suhu rata-rata halaman pada siang hari dalam °C", "pengukuran belum mencakup musim hujan"],
      ["bank pangan lokal", "pengumpulan bahan pangan berlebih dari pasar", "keluarga penerima bantuan", 420, 610, "porsi makanan yang tersalurkan per pekan", "jumlah donatur berbeda tiap pekan"],
      ["lampu jalan hemat energi", "penggantian lampu lama dengan lampu sensor", "pengguna jalan malam hari", 950, 710, "pemakaian listrik bulanan dalam kWh", "uji coba mencakup satu ruas jalan"],
      ["kebun resapan", "penanaman vegetasi pada lahan kosong", "rumah di sekitar lokasi", 14, 9, "genangan yang bertahan lebih dari satu jam setelah hujan", "curah hujan tidak sama pada setiap pengamatan"]
    ],
    3: [
      ["perpustakaan bergerak", "layanan buku keliling di desa berjauhan", "anak usia sekolah", 46, 68, "peminjaman buku per bulan", "jumlah kunjungan relawan berubah-ubah"],
      ["irigasi tetes", "penyaluran air langsung ke pangkal tanaman", "petani sayur", 32, 21, "liter air per petak per hari", "hasil hanya diamati pada satu jenis tanaman"],
      ["jalur aman sekolah", "rambu dan zona penyeberangan di dekat sekolah", "murid yang berjalan kaki", 27, 11, "kendaraan yang melaju di atas batas kecepatan per jam", "pencatatan dilakukan setelah rambu dipasang"],
      ["pengomposan kantin", "pemisahan sisa makanan untuk kompos", "pengelola kantin", 84, 53, "kilogram sampah campuran per pekan", "sebagian sampah berasal dari kegiatan khusus"],
      ["kelas literasi digital", "pendampingan memeriksa sumber informasi daring", "peserta kelas komunitas", 51, 76, "jawaban benar pada tes evaluasi dari 100 soal", "peserta sukarela mungkin lebih termotivasi"]
    ],
    4: [
      ["pendingin pasif pasar", "ventilasi silang dan peneduh pada kios", "pedagang bahan segar", 29, 25, "suhu siang hari di dalam kios dalam °C", "pengukuran dilakukan pada tiga kios"],
      ["panel surya balai warga", "pembangkit surya untuk kebutuhan siang hari", "pengguna balai", 760, 490, "pemakaian listrik dari jaringan dalam kWh per bulan", "produksi panel dipengaruhi cuaca"],
      ["jadwal klinik keliling", "pengaturan kunjungan berdasarkan kebutuhan wilayah", "warga di desa terpencil", 38, 64, "jumlah pemeriksaan kesehatan per bulan", "data belum memisahkan kunjungan baru dan ulang"],
      ["wadah guna ulang", "sistem deposit untuk wadah makanan", "pengunjung pusat jajanan", 1250, 780, "wadah sekali pakai yang digunakan per pekan", "jumlah pengunjung juga berubah"],
      ["peringatan dini banjir", "pesan tinggi muka air melalui pengeras suara", "warga bantaran sungai", 22, 8, "menit keterlambatan warga menerima peringatan", "uji coba belum mencakup malam hari"]
    ]
  };

  const englishResearch = {
    2: [
      ["community solar", "shared rooftop panels", "households in a dense neighborhood", 520, 390, "grid electricity use in kWh per month", "cloud cover varied during the trial"],
      ["school meal planning", "a menu based on seasonal produce", "students at three schools", 41, 63, "meal portions accepted out of 100", "the survey covered only one term"],
      ["bike-share stations", "placing docks near public transit", "commuters in the outer district", 16, 29, "trips combining a bicycle and a train per day", "fuel prices changed during the study"],
      ["library study hours", "opening rooms before the school day", "secondary students", 34, 52, "weekly visits to the study rooms", "attendance was self-selected"]
    ],
    3: [
      ["urban tree care", "scheduled watering for young street trees", "residents on shaded blocks", 58, 79, "young trees still alive after one year out of 100", "the blocks differed in soil quality"],
      ["repair workshops", "free monthly sessions for household devices", "low-income households", 24, 39, "devices repaired rather than discarded per month", "some repairs were reported by participants"],
      ["bus arrival boards", "live updates at neighborhood stops", "daily bus riders", 19, 31, "riders reporting a predictable wait out of 100", "the survey did not include infrequent riders"],
      ["water refill points", "public refill taps near sports fields", "visitors to the park", 680, 430, "single-use bottles sold each month", "sales at nearby shops were not counted"]
    ],
    4: [
      ["wetland monitoring", "volunteer checks of water quality", "villages near the estuary", 6, 11, "sites meeting the oxygen target out of 20", "sampling took place in one season"],
      ["quiet study zones", "sound barriers around a shared campus hall", "students using the hall", 47, 28, "average noise level in decibels", "measurements were taken at midday only"],
      ["food-waste labels", "clearer date labels on cafeteria meals", "cafeteria staff", 73, 54, "kilograms of edible food discarded weekly", "menu size also changed"],
      ["walking school bus", "adults guiding groups along fixed routes", "families living near school", 22, 37, "children walking in groups each morning", "bad-weather days were excluded"]
    ]
  };

  function makePU(week) {
    const items = [];
    const implications = [
      ["padi", "curah hujan tinggi tiga hari berturut-turut", "debit waduk naik", "pintu air dibuka"],
      ["obat", "suhu penyimpanan melewati batas", "mutu obat turun", "stok ditarik"],
      ["jaringan", "beban server melewati kapasitas", "waktu respons melambat", "permintaan dialihkan"],
      ["bibit", "kadar garam tanah meningkat", "pertumbuhan bibit terhambat", "lahan direhabilitasi"],
      ["pengiriman", "dokumen bea cukai belum lengkap", "barang tertahan", "jadwal distribusi berubah"]
    ];
    for (let i = 0; i < 5; i++) {
      const [subject, p, q, r] = implications[(i + week - 2) % implications.length];
      items.push(makeQuestion("PU", week, i + 1, "Logika deduktif dan kontraposisi",
        `Dalam audit sistem ${subject} pada periode ${week}, jika ${p}, maka ${q}. Jika ${q}, maka ${r}.`,
        `Hari ini diketahui bahwa kondisi “${r}” tidak terpenuhi. Simpulan yang pasti mengikuti premis adalah ...`,
        [`${p} pasti terjadi.`, `${q} tetap terjadi.`, `${p} tidak terjadi.`, `${subject} tidak pernah digunakan.`, `Penyebab lain pasti menjadi pemicu.`],
        2, `Rantai implikasi memberi hubungan P → Q → R. Karena R tidak terjadi, kontraposisi menyatakan P tidak terjadi; premis tidak memastikan penyebab alternatif.`));
    }
    for (let i = 0; i < 5; i++) {
      const group = ["peserta pelatihan", "pemasok terdaftar", "relawan lapangan", "kendaraan operasional", "artikel terverifikasi"][(i + week) % 5];
      const requirement = ["lulus uji keselamatan", "memiliki izin aktif", "mengikuti pengarahan", "lolos pemeriksaan rutin", "mencantumkan sumber primer"][(i + week) % 5];
      items.push(makeQuestion("PU", week, i + 6, "Penalaran himpunan dan kuantor",
        `Pada seleksi tahap ${week}, semua ${group} yang diterima program wajib ${requirement}. Sebagian anggota kelompok R termasuk ${group}, tetapi tidak ${requirement}.`,
        "Simpulan paling kuat yang dapat ditarik adalah ...",
        [`Semua anggota kelompok R ditolak.`, `Sebagian anggota kelompok R tidak memenuhi syarat penerimaan.`, `Semua ${group} tidak memenuhi syarat.`, `Tidak ada anggota kelompok R yang diterima.`, `Setiap orang yang ${requirement} pasti diterima.`],
        1, `Sebagian anggota R tidak memenuhi satu syarat wajib. Hal itu cukup untuk menyimpulkan bahwa sebagian dari mereka tidak memenuhi syarat penerimaan, tetapi tidak membenarkan kesimpulan tentang seluruh kelompok.`));
    }
    for (let i = 0; i < 5; i++) {
      const start = 7 + week * 3 + i * 2;
      const firstGap = 3 + i;
      const gapIncrease = 2 + week % 2;
      const terms = [start];
      for (let j = 0; j < 4; j++) terms.push(terms[j] + firstGap + j * gapIncrease);
      const answer = terms[4] + firstGap + 4 * gapIncrease;
      items.push(makeQuestion("PU", week, i + 11, "Pola bilangan bertingkat",
        `Deret indeks produksi tercatat sebagai ${terms.join(", ")}, ...`,
        "Jika selisih antarterm bertambah dengan pola tetap, nilai berikutnya adalah ...",
        numericChoices(answer, gapIncrease), 2,
        `Selisihnya berturut-turut ${terms.slice(1).map((value, j) => value - terms[j]).join(", ")}. Selisih kedua konstan ${gapIncrease}; selisih berikutnya ${firstGap + 4 * gapIncrease}, sehingga suku selanjutnya ${answer}.`));
    }
    for (let i = 0; i < 5; i++) {
      const baseline = 80 + (week - 1) * 100 + i * 20;
      const percent = 10 + ((i + week) % 4) * 5;
      const change = baseline * percent / 100;
      const end = baseline + change;
      items.push(makeQuestion("PU", week, i + 16, "Interpretasi data kuantitatif",
        `Jumlah laporan yang ditangani sebuah unit naik dari ${baseline} menjadi ${end} laporan setelah prosedur baru diterapkan.`,
        `Berapa persen kenaikan jumlah laporan tersebut dibandingkan jumlah awal?`,
        numericChoices(percent, 5, "%"), 2,
        `Kenaikan absolut ${end} − ${baseline} = ${change}. Persentasenya ${change} ÷ ${baseline} × 100% = ${percent}%.`));
    }
    for (let i = 0; i < 5; i++) {
      const rateA = 12 + i * 3;
      const rateB = 18 + ((i + week) % 4) * 3;
      const target = (rateA + rateB) * (3 + i);
      const hours = target / (rateA + rateB);
      items.push(makeQuestion("PU", week, i + 21, "Penalaran kuantitatif dan laju kerja",
        `Tim A menyelesaikan ${rateA} berkas per jam dan Tim B ${rateB} berkas per jam. Keduanya mulai bekerja bersamaan pada tumpukan ${target} berkas.`,
        "Dengan laju tetap dan tanpa berkas ganda, berapa jam yang diperlukan untuk menyelesaikan seluruh tumpukan?",
        numericChoices(hours, 1, " jam"), 2,
        `Laju gabungan adalah ${rateA} + ${rateB} = ${rateA + rateB} berkas per jam. Waktu = ${target} ÷ ${rateA + rateB} = ${hours} jam.`));
    }
    const claims = [
      ["aplikasi antrean", "waktu tunggu turun", "pada bulan yang sama jumlah loket dibuka dua kali lipat"],
      ["kelas tambahan", "nilai rata-rata meningkat", "peserta kelas dipilih dari siswa yang sejak awal memiliki nilai lebih tinggi"],
      ["pupuk baru", "hasil panen bertambah", "musim tanam baru juga memperoleh curah hujan jauh lebih tinggi"],
      ["jalur sepeda", "kemacetan berkurang", "kantor besar di kawasan itu menerapkan kerja jarak jauh"],
      ["kampanye hemat listrik", "pemakaian energi menurun", "pabrik utama menghentikan produksi selama periode pengukuran"]
    ];
    for (let i = 0; i < 5; i++) {
      const [policy, claim, confounder] = claims[(i + week - 2) % claims.length];
      items.push(makeQuestion("PU", week, i + 26, "Evaluasi argumen kausal",
        `Dalam evaluasi periode ${week}, pengelola menyatakan bahwa ${policy} menyebabkan ${claim}.`,
        "Temuan manakah yang paling melemahkan klaim sebab-akibat tersebut?",
        [`Program dijalankan sesuai jadwal.`, `Sebagian warga menyukai program itu.`, `${confounder}, sehingga perubahan hasil dapat dijelaskan oleh faktor lain.`, `Biaya program lebih rendah dari perkiraan.`, `Hasil yang sama terlihat pada satu hari pengamatan.`],
        2, `Temuan itu menunjukkan variabel pengganggu yang dapat menghasilkan perubahan serupa. Karena itu, dampak tidak dapat dikaitkan secara meyakinkan hanya dengan ${policy}.`));
    }
    for (let i = 0; i < 5; i++) {
      const total = 8 + (week - 2) * 5 + i;
      const chosen = 3;
      const totalWays = total * (total - 1) * (total - 2) / 6;
      const invalid = total - 2;
      const answer = totalWays - invalid;
      items.push(makeQuestion("PU", week, i + 31, "Kombinatorika dengan pembatasan",
        `Dari ${total} calon, akan dipilih ${chosen} orang. Ada sepasang calon tertentu yang tidak boleh terpilih bersamaan dalam satu tim.`,
        "Jika tepat satu pasangan terlarang ditetapkan dan anggota lain bebas, berapa tim yang mungkin?",
        numericChoices(answer, 2), 2,
        `Semua tim beranggotakan tiga orang berjumlah C(${total},3) = ${totalWays}. Tim yang memuat pasangan terlarang berjumlah ${total - 2}; setelah dikeluarkan tersisa ${answer} tim.`));
    }
    return items;
  }

  function makePPU(week) {
    const rows = vocab[week];
    const definitions = rows.map((row) => row[1]);
    return rows.map(([word, meaning, sentence], index) => {
      const options = [
        definitions[(index + 2) % rows.length],
        definitions[(index + 3) % rows.length],
        meaning,
        definitions[(index + 4) % rows.length],
        definitions[(index + 5) % rows.length]
      ];
      return makeQuestion("PPU", week, index + 1, "Makna kata dalam konteks", sentence,
        `Makna kata “${word}” pada konteks tersebut adalah ...`, options, 2,
        `Konteks kalimat menunjukkan bahwa “${word}” berarti ${meaning}. Pilihan lain menyatakan konsep yang berbeda.`);
    });
  }

  function makePBM(week) {
    const contexts = [
      "transportasi umum", "pengelolaan arsip", "kesehatan lingkungan", "pelayanan sekolah", "pemantauan cuaca",
      "distribusi pangan", "pelestarian sungai", "penggunaan energi", "kegiatan literasi", "pengembangan desa",
      "keamanan jalan", "layanan perpustakaan", "pengolahan sampah", "penelitian pertanian", "pendataan penduduk",
      "kesiapsiagaan bencana", "fasilitas olahraga", "kualitas udara", "layanan kesehatan", "pelatihan kerja"
    ];
    const subjects = [
      "Tim pemantau", "Para warga", "Pihak sekolah", "Petugas lapangan", "Kelompok peneliti",
      "Panitia kegiatan", "Setiap peserta", "Dinas setempat", "Pengelola arsip", "Relawan desa",
      "Laporan evaluasi", "Hasil pengamatan", "Data bulanan", "Rancangan program", "Kebijakan baru",
      "Siswa kelas akhir", "Para pembicara", "Tim teknis", "Pusat layanan", "Sejumlah responden"
    ];
    return grammar.map(([wrong, correct, explanation], index) => {
      const subject = subjects[(index + week * 3) % subjects.length];
      const stimulus = `Dalam draf laporan ${contexts[index]} minggu ke-${week}, penyunting menemukan kalimat: “${wrong}”`;
      const distractors = [
        `${subject} menyampaikan hasil secara jelas dan terukur.`,
        `${subject} mengumpulkan data, sehingga hasilnya dapat ditelaah.`,
        `${subject} meninjau kembali hasil pengamatan tersebut.`
      ];
      return makeQuestion("PBM", week, index + 1, "Penyuntingan kalimat efektif dan EYD",
        stimulus, "Perbaikan yang paling tepat agar kalimat baku, efektif, dan tidak mengubah maksud adalah ...",
        withCorrect(correct, [wrong, ...distractors]), 2, explanation);
    });
  }

  function makePK(week) {
    const out = [];
    for (let i = 0; i < 20; i++) {
      const family = i % 5;
      const slot = Math.floor(i / 5);
      const n = week * 4 + slot + 3;
      let category, stimulus, question, answer, step, explanation;
      if (family === 0) {
        const a = 2 + slot % 3, x = 5 + n, b = 3 + slot;
        const total = a * (x + b);
        category = "Persamaan dan pemodelan aljabar";
        stimulus = `Sebuah alat memproses ${a} kelompok dengan isi sama. Setelah ditambah ${b} unit cadangan per kelompok, jumlah keseluruhan menjadi ${total} unit.`;
        question = "Banyak unit pada setiap kelompok sebelum cadangan ditambahkan adalah ...";
        answer = x; step = 1;
        explanation = `${a}(x + ${b}) = ${total}; x + ${b} = ${total / a}, sehingga x = ${x}.`;
      } else if (family === 1) {
        const target = 12 + n;
        const values = [target - 4, target - 2, target + 1, target + 5];
        const total = values.reduce((sum, value) => sum + value, 0) + target;
        category = "Statistika dan nilai yang belum diketahui";
        stimulus = `Rata-rata lima pengukuran adalah ${total / 5}. Empat nilai yang sudah tercatat ialah ${values.join(", ")}.`;
        question = "Nilai pengukuran kelima adalah ...";
        answer = target; step = 2;
        explanation = `Jumlah seluruh data = 5 × ${total / 5} = ${total}. Empat data berjumlah ${total - target}, sehingga nilai yang hilang ${total} − ${total - target} = ${target}.`;
      } else if (family === 2) {
        const favorable = 2 + slot;
        const total = 10 + n;
        const gcd = (a, b) => b ? gcd(b, a % b) : a;
        const d = gcd(favorable, total);
        category = "Peluang dan penyederhanaan rasio";
        stimulus = `Kotak berisi ${favorable} kartu bertanda khusus dan ${total - favorable} kartu biasa. Satu kartu diambil secara acak.`;
        question = "Peluang mengambil kartu bertanda khusus dalam bentuk paling sederhana adalah ...";
        answer = 2; step = 1;
        const correct = `${favorable / d}/${total / d}`;
        const options = [`${favorable}/${total + 2}`, `${favorable + 1}/${total}`, correct, `${favorable}/${total - 1}`, `${total - favorable}/${total}`];
        out.push(makeQuestion("PK", week, i + 1, category, stimulus, question, options, answer,
          `Peluang = banyak kartu khusus ÷ seluruh kartu = ${favorable}/${total}. Setelah pembilang dan penyebut dibagi ${d}, diperoleh ${correct}.`));
        continue;
      } else if (family === 3) {
        const length = 5 + n, width = 3 + slot;
        category = "Geometri bidang dan satuan";
        stimulus = `Sebuah papan persegi panjang memiliki panjang ${length} dm dan lebar ${width} dm.`;
        question = "Luas papan tersebut dalam cm² adalah ...";
        answer = length * width * 100; step = 100;
        explanation = `Luas = ${length} × ${width} = ${length * width} dm². Karena 1 dm² = 100 cm², luasnya ${answer} cm².`;
      } else {
        const a = 2 + slot, b = 3 + week, x = 4 + n;
        category = "Fungsi dan komposisi";
        stimulus = `Diberikan f(x) = ${a}x + ${b}.`;
        question = `Nilai f(${x}) adalah ...`;
        answer = a * x + b; step = a;
        explanation = `Substitusikan x = ${x}: f(${x}) = ${a}(${x}) + ${b} = ${answer}.`;
      }
      out.push(makeQuestion("PK", week, i + 1, category, stimulus, question, numericChoices(answer, step), 2, explanation));
    }
    return out;
  }

  function passageQuestions(code, week, startNo, passage, english = false) {
    const [topic, intervention, group, before, after, measure, limitation] = passage;
    const text = english
      ? `A local team introduced ${intervention} for ${group}. Before the trial, the recorded ${measure} was ${before}; during the trial it was ${after}. The team reported the change as promising, but noted that ${limitation}. The report describes an association during the trial, not proof that the intervention alone caused the result.`
      : `Sebuah tim memperkenalkan ${intervention} bagi ${group}. Sebelum uji coba, ${measure} tercatat ${before}; selama uji coba nilainya menjadi ${after}. Tim menilai perubahan ini menjanjikan, tetapi mencatat bahwa ${limitation}. Laporan menunjukkan perubahan yang beriringan dengan program, bukan bukti bahwa program menjadi satu-satunya penyebab.`;
    const decrease = after < before;
    const change = Math.abs(after - before);
    const main = english
      ? `The trial of ${topic} showed a measured change, while its design limits causal claims.`
      : `Uji ${topic} menunjukkan perubahan terukur, tetapi rancangan pengamatan membatasi klaim sebab-akibat.`;
    const fact = english
      ? `The recorded ${measure} changed from ${before} to ${after}.`
      : `Catatan menunjukkan ${measure} berubah dari ${before} menjadi ${after}.`;
    const inference = english
      ? `The direction of change is promising, but the result may not apply to every setting.`
      : `Arah perubahan menjanjikan, tetapi hasilnya belum tentu berlaku di semua kondisi.`;
    const limitationText = english ? limitation : limitation[0].toUpperCase() + limitation.slice(1);
    const questions = english ? [
      ["Main idea and scope", "Which statement best captures the passage?", main, ["The intervention has been proven effective everywhere.", "The report rejects all further trials.", "The measured outcome was unrelated to the trial.", "The group received no service."]],
      ["Retrieving evidence", "Which detail is explicitly reported?", fact, [`The value remained ${before} throughout.`, `The team measured every possible outcome.`, `The trial lasted for several years.`, `The group was randomly selected.`]],
      ["Drawing an inference", "What is the most reasonable inference?", inference, ["The intervention caused every observed change.", "The result is certain to continue indefinitely.", "The limitation has no effect on interpretation.", "The team observed no measurable change."]],
      ["Evaluating evidence", "Which issue most limits a causal conclusion?", limitationText, ["The outcome was recorded numerically.", "The intervention had a defined target group.", "The team reported both initial and trial values.", "The report described the location."]],
      ["Quantitative interpretation", "How did the recorded outcome change?", `${decrease ? "It decreased" : "It increased"} by ${change}.`, ["It changed by exactly 100%.", "It did not change.", `It ${decrease ? "increased" : "decreased"} by ${change}.`, "The passage gives no comparison."]],
      ["Planning further research", "What would best strengthen a follow-up study?", "Compare similar groups with and without the intervention over the same period.", ["Remove the baseline measurement.", "Study only the most successful participant.", "Change several interventions at once.", "Publish the result without further checks."]]
    ] : [
      ["Gagasan utama dan cakupan", "Pernyataan yang paling tepat merangkum bacaan adalah ...", main, ["Program terbukti berhasil di semua tempat.", "Laporan menolak seluruh penelitian lanjutan.", "Tidak ada hasil yang diukur.", "Kelompok sasaran tidak menerima layanan."]],
      ["Menemukan informasi tersurat", "Informasi yang secara eksplisit terdapat dalam bacaan adalah ...", fact, [`Nilai tetap ${before} sepanjang waktu.`, "Semua kemungkinan dampak telah diukur.", "Uji coba berlangsung bertahun-tahun.", "Peserta dipilih secara acak."]],
      ["Menarik inferensi", "Simpulan yang paling wajar berdasarkan bacaan adalah ...", inference, ["Program pasti menjadi satu-satunya penyebab perubahan.", "Hasil dijamin bertahan selamanya.", "Keterbatasan tidak berpengaruh pada penafsiran.", "Tidak ada perubahan terukur."]],
      ["Evaluasi bukti", "Hal yang paling membatasi simpulan kausal adalah ...", limitationText, ["Hasil dicatat secara terukur.", "Program memiliki kelompok sasaran.", "Nilai awal dan nilai saat uji coba dilaporkan.", "Lokasi penelitian disebutkan."]],
      ["Interpretasi data", "Perubahan hasil yang dicatat adalah ...", `${decrease ? "penurunan" : "kenaikan"} sebesar ${change}.`, ["perubahan tepat 100%.", "tidak ada perubahan.", `${decrease ? "kenaikan" : "penurunan"} sebesar ${change}.`, "bacaan tidak menyediakan perbandingan."]],
      ["Evaluasi rancangan lanjutan", "Rancangan lanjutan yang paling kuat untuk menguji dampak program adalah ...", "Membandingkan kelompok serupa dengan dan tanpa program pada periode yang sama.", ["Menghapus pengukuran awal.", "Mengamati hanya peserta yang paling berhasil.", "Mengubah banyak program sekaligus.", "Menerbitkan hasil tanpa pemeriksaan tambahan."]]
    ];
    return questions.map(([category, prompt, correct, distractors], index) =>
      makeQuestion(code, week, startNo + index, category, text, prompt, withCorrect(correct, distractors), 2,
        english
          ? `The passage states that ${measure} moved from ${before} to ${after}, while also noting that ${limitation}. The evidence therefore supports a measured association, not an unrestricted causal claim.`
          : `Bacaan menyebut ${measure} berubah dari ${before} menjadi ${after}, sekaligus mengakui bahwa ${limitation}. Bukti mendukung adanya perubahan terukur, bukan klaim kausal tanpa batas.`));
  }

  function makeLBI(week) {
    return research[week].flatMap((passage, index) => passageQuestions("LBI", week, index * 6 + 1, passage));
  }

  function makeLBE(week) {
    return englishResearch[week].flatMap((passage, index) => passageQuestions("LBE", week, index * 5 + 1, passage, true).slice(0, 5));
  }

  function makePM(week) {
    const contexts = [
      ["koperasi tani", "paket benih", 36 + week * 4, 15 + week, 5],
      ["perpustakaan desa", "rak buku", 24 + week * 3, 12 + week, 4],
      ["dapur umum", "porsi makan", 48 + week * 5, 20 + week, 6],
      ["bengkel sekolah", "kit praktik", 30 + week * 4, 10 + week, 5],
      ["pos kesehatan", "paket pemeriksaan", 42 + week * 2, 14 + week, 7]
    ];
    const items = [];
    contexts.forEach(([place, item, total, rate, width], index) => {
      const no = index * 4 + 1;
      const discount = 10 + ((index + week) % 3) * 5;
      const price = total * 10000;
      const finalPrice = price * (100 - discount) / 100;
      items.push(makeQuestion("PM", week, no, "Aritmetika sosial dan pemodelan",
        `${place} memesan ${total} ${item} seharga Rp${price.toLocaleString("id-ID")}. Pemasok memberi potongan ${discount}% untuk seluruh pesanan.`,
        "Berapakah jumlah yang harus dibayar setelah potongan?",
        numericChoices(finalPrice, 10000, " rupiah"), 2,
        `Potongan = ${discount}% × Rp${price.toLocaleString("id-ID")}. Harga akhir = (${100 - discount}/100) × Rp${price.toLocaleString("id-ID")} = Rp${finalPrice.toLocaleString("id-ID")}.`));
      const batches = 2 + index;
      const perBatch = rate + index;
      const produced = batches * perBatch;
      items.push(makeQuestion("PM", week, no + 1, "Perbandingan dan laju produksi",
        `Selama ${batches} hari, ${place} menyiapkan ${produced} ${item} dengan laju tetap yang sama setiap hari.`,
        `Jika jumlah hari ditambah menjadi ${batches + 2}, berapa ${item} yang dapat disiapkan dengan laju tersebut?`,
        numericChoices((batches + 2) * perBatch, perBatch), 2,
        `Laju harian = ${produced} ÷ ${batches} = ${perBatch}. Dalam ${batches + 2} hari, jumlahnya ${perBatch} × ${batches + 2} = ${(batches + 2) * perBatch}.`));
      const rows = 3 + index, columns = width + week;
      const area = rows * columns;
      items.push(makeQuestion("PM", week, no + 2, "Geometri dan pengukuran",
        `Ruang penyimpanan ${place} berbentuk persegi panjang berukuran ${rows} m × ${columns} m.`,
        `Luas lantai yang perlu ditutup ubin adalah ...`,
        numericChoices(area, 2, " m²"), 2,
        `Luas persegi panjang = panjang × lebar = ${rows} × ${columns} = ${area} m².`));
      const packs = 3 + index;
      const pieces = 4 + week + index;
      const all = packs * pieces;
      items.push(makeQuestion("PM", week, no + 3, "Pembagian dan interpretasi satuan",
        `${place} membagikan ${all} ${item} secara merata ke dalam ${packs} kelompok.`,
        "Banyak item yang diterima setiap kelompok adalah ...",
        numericChoices(pieces), 2,
        `Pembagian merata memberi ${all} ÷ ${packs} = ${pieces} item per kelompok.`));
    });
    return items;
  }

  function createWeek(week) {
    if (![2, 3, 4].includes(week)) {
      throw new errorTypes.QuestionSchemaError(`Minggu ${week} tidak didukung.`, {
        details: { path: "week", value: week }
      });
    }
    const result = {
      PU: makePU(week),
      PPU: makePPU(week),
      PBM: makePBM(week),
      PK: makePK(week),
      LBI: makeLBI(week),
      LBE: makeLBE(week),
      PM: makePM(week)
    };
    result.PU[34] = {
      ...result.PU[34],
      type: "complex_table",
      category: "Evaluasi pernyataan dan interpretasi data",
      topic: "Evaluasi pernyataan dan interpretasi data",
      stimulus: `Pada paket minggu ke-${week}, survei mencatat bahwa jumlah pengguna transportasi umum naik setelah jadwal layanan diperpanjang. Survei tersebut tidak membandingkan wilayah yang jadwalnya tetap.`,
      question: "Tentukan benar atau salah untuk setiap pernyataan berdasarkan informasi tersebut.",
      statements: [
        { text: "Jumlah pengguna transportasi umum tercatat meningkat setelah jadwal diperpanjang." },
        { text: "Survei membuktikan bahwa perpanjangan jadwal merupakan satu-satunya penyebab kenaikan." },
        { text: "Tidak adanya wilayah pembanding membatasi simpulan sebab-akibat." },
        { text: "Survei menyatakan jumlah pengguna menurun." }
      ],
      options: [],
      answer: [true, false, true, false],
      explanation: "Pernyataan pertama sesuai catatan survei. Survei tanpa wilayah pembanding tidak membuktikan penyebab tunggal, sehingga pernyataan kedua salah dan pernyataan ketiga benar. Kenaikan yang dilaporkan membuat pernyataan keempat salah."
    };
    result.PPU[19] = {
      ...result.PPU[19],
      type: "short_answer",
      category: "Makna kata dalam konteks",
      topic: "Makna kata dalam konteks",
      stimulus: `Dalam laporan evaluasi minggu ke-${week}, sebuah prosedur disebut akuntabel karena setiap keputusan memiliki bukti dan penanggung jawab yang jelas.`,
      question: "Tuliskan satu kata yang bermakna dapat dipertanggungjawabkan.",
      options: [],
      answer: "akuntabel",
      explanation: "Akuntabel berarti dapat dipertanggungjawabkan; konteks menegaskan adanya bukti dan penanggung jawab."
    };
    const expected = { PU: 35, PPU: 20, PBM: 20, PK: 20, LBI: 30, LBE: 20, PM: 20 };
    for (const code of CODES) {
      if (result[code].length !== expected[code]) {
        throw new errorTypes.QuestionSchemaError(
          `${code} Minggu ${week} berisi ${result[code].length}, seharusnya ${expected[code]} soal.`,
          { details: { path: `${code}.minggu${week}`, expected: expected[code], actual: result[code].length } }
        );
      }
      result[code].forEach((question, index) =>
        schemaValidator.validateQuestion(question, { path: `${code}.minggu${week}[${index}]` })
      );
    }
    return result;
  }

  const factory = { createWeek, makeQuestion };
  target.UTBKSoalFactory = factory;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = factory;
  }
})();
