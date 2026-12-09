/** Bank soal Minggu 1 — Pemahaman Bacaan dan Menulis. */
(() => {
  const target = typeof window !== "undefined" ? window : globalThis;
  const bank = {
    minggu1: [
      {
        id: "PBM-W1-01",
        topic: "Keefektifan Kalimat (Ketidakjelasan Subjek)",
        stimulus: "<u>Dalam penelitian ini membahas</u> efektivitas metode pembelajaran berbasis proyek terhadap peningkatan kemampuan berpikir kritis siswa SMA.",
        question: "Perbaikan bagian yang digarisbawahi agar menjadi kalimat efektif adalah ....",
        options: [
          "Pada penelitian ini membahas",
          "Penelitian ini membahas",
          "Di dalam penelitian ini dibahas tentang",
          "Untuk penelitian ini membahas",
          "Melalui penelitian ini membahas"
        ],
        answer: 1,
        explanation: "Preposisi 'Dalam' di awal kalimat membuat subjek menjadi kabur (berfungsi sebagai keterangan). Menghilangkan kata 'Dalam' menjadikan 'Penelitian ini' sebagai Subjek yang jelas."
      },
      {
        id: "PBM-W1-02",
        topic: "Penggunaan Tanda Koma (EYD V)",
        stimulus: "(1) Banyak pelaku industri kreatif mulai memanfaatkan kecerdasan buatan untuk mempercepat proses desain. (2) Namun sebagian kreator mengkhawatirkan potensi pelanggaran hak cipta atas karya orisinal mereka. (3) Oleh karena itu pemerintah perlu menyusun regulasi perlindungan kekayaan intelektual yang adaptif.",
        question: "Penggunaan tanda baca koma yang wajib ditambahkan pada kutipan di atas terletak setelah kata ....",
        options: [
          "'kreatif' pada kalimat (1) dan 'buatan' pada kalimat (1)",
          "'Namun' pada kalimat (2) dan 'Oleh karena itu' pada kalimat (3)",
          "'kreator' pada kalimat (2) dan 'regulasi' pada kalimat (3)",
          "'sebagian' pada kalimat (2) dan 'perlu' pada kalimat (3)",
          "Tidak perlu penambahan tanda koma pada ketiga kalimat"
        ],
        answer: 1,
        explanation: "Sesuai kaidah EYD V, konjungsi antarkalimat seperti 'Namun,' dan 'Oleh karena itu,' yang berada di awal kalimat wajib diikuti tanda koma."
      },
      {
        id: "PBM-W1-03",
        topic: "Penulisan Huruf Kapital (Nama Geografi)",
        stimulus: "Ekspedisi ilmiah tersebut menyeberangi (1) <i>Selat Sunda</i> menuju kawasan (2) <i>Teluk Lampung</i> untuk meneliti ekosistem (3) <i>terumbu karang</i> di sekitar (4) <i>Pulau Pahawang</i> sebelum menyusuri (5) <i>Pantai</i> di pesisir selatan.",
        question: "Kesalahan penulisan huruf kapital pada kalimat tersebut terdapat pada nomor ....",
        options: [
          "(1)",
          "(2)",
          "(3)",
          "(4)",
          "(5)"
        ],
        answer: 4,
        explanation: "Kata 'pantai' pada nomor (5) tidak diikuti nama diri geografi, sehingga harus ditulis dengan huruf kecil ('pantai'), bukan kapital."
      },
      {
        id: "PBM-W1-04",
        topic: "Kata Baku dalam Teks",
        stimulus: "Tim medis rumah sakit rujukan telah melakukan (1) <i>diagnosis</i> komprehensif terhadap pasien menggunakan (2) <i>teknologi</i> pencitraan resonansi magnetik guna meminimalkan (3) <i>resiko</i> komplikasi pascaoperasi sesuai (4) <i>standar</i> prosedur operasional.",
        question: "Kata tidak baku pada kalimat tersebut ditunjukkan oleh nomor ....",
        options: [
          "(1)",
          "(2)",
          "(3)",
          "(4)",
          "Semua kata sudah baku"
        ],
        answer: 2,
        explanation: "Kata 'resiko' pada nomor (3) tidak baku; bentuk baku menurut KBBI adalah 'risiko'."
      },
      {
        id: "PBM-W1-05",
        topic: "Penulisan Kata Depan vs Awalan",
        stimulus: "Seluruh berkas proposal penelitian yang telah <u>di periksa</u> oleh komite etik harus segera dikirimkan <u>ke</u> sekretariat fakultas sebelum batas waktu yang <u>ditentukan</u>.",
        question: "Perbaikan penulisan kata bergaris bawah yang tepat adalah ....",
        options: [
          "diperiksa — ke — ditentukan",
          "di periksa — ke — di tentukan",
          "diperiksa — kesekretariat — ditentukan",
          "di periksa — kesekretariat — di tentukan",
          "Sudah benar semua"
        ],
        answer: 0,
        explanation: "'diperiksa' dan 'ditentukan' merupakan verba pasif (awalan di-), sehingga wajib ditulis serangkai. 'ke' merupakan kata depan penunjuk arah/tempat, sehingga ditulis terpisah ('ke sekretariat')."
      },
      {
        id: "PBM-W1-06",
        topic: "Kehematan Kata (Anti-Pleonasme)",
        stimulus: "Para hadirin sekalian dimohon untuk segera memasuki ruang sidang utama agar supaya acara pelantikan dapat dimulai tepat waktu.",
        question: "Perbaikan kalimat di atas agar menjadi hemat dan baku adalah ....",
        options: [
          "Hadirin sekalian dimohon segera memasuki ruang sidang utama agar acara pelantikan dapat dimulai tepat waktu.",
          "Hadirin dimohon segera memasuki ruang sidang utama agar acara pelantikan dapat dimulai tepat waktu.",
          "Para hadirin dimohon untuk segera memasuki ruang sidang utama supaya agar acara pelantikan dimulai tepat waktu.",
          "Sekalian para hadirin dimohon memasuki ruang sidang utama agar acara pelantikan dimulai tepat waktu.",
          "Hadirin dimohon agar supaya segera memasuki ruang sidang utama tepat waktu."
        ],
        answer: 1,
        explanation: "Kata 'hadirin' sudah bermakna jamak sehingga tidak perlu didahului 'para' maupun diikuti 'sekalian'. Konjungsi 'agar supaya' juga mubazir dan cukup dipilih salah satu ('agar')."
      },
      {
        id: "PBM-W1-07",
        topic: "Penulisan Judul Karangan (EYD V)",
        stimulus: "Judul makalah: <i>strategi pemberdayaan ekonomi masyarakat pesisir berbasis kearifan lokal di kabupaten banyuwangi</i>",
        question: "Penulisan judul makalah tersebut yang sesuai dengan kaidah EYD V adalah ....",
        options: [
          "Strategi Pemberdayaan Ekonomi Masyarakat Pesisir Berbasis Kearifan Lokal Di Kabupaten Banyuwangi",
          "Strategi Pemberdayaan Ekonomi Masyarakat Pesisir Berbasis Kearifan Lokal di Kabupaten Banyuwangi",
          "Strategi Pemberdayaan Ekonomi Masyarakat Pesisir berbasis Kearifan Lokal di Kabupaten Banyuwangi",
          "Strategi pemberdayaan ekonomi masyarakat pesisir berbasis kearifan lokal di Kabupaten Banyuwangi",
          "Strategi Pemberdayaan Ekonomi Masyarakat Pesisir Berbasis Kearifan Lokal di kabupaten Banyuwangi"
        ],
        answer: 1,
        explanation: "Dalam judul, setiap kata diawali huruf kapital kecuali kata tugas (preposisi/konjungsi seperti 'di', 'ke', 'dari', 'dan', 'yang') yang tidak terletak di awal judul."
      },
      {
        id: "PBM-W1-08",
        topic: "Penggabungan Kalimat dengan Konjungsi",
        stimulus: "Kalimat 1: Tingkat konsumsi listrik nasional terus meningkat setiap tahun.<br>Kalimat 2: Porsi pembangkit energi baru terbarukan masih perlu dipercepat pembangunannya.",
        question: "Penggabungan kedua kalimat tersebut yang paling tepat menggunakan konjungsi intrakalimat adalah ....",
        options: [
          "Tingkat konsumsi listrik nasional terus meningkat setiap tahun, sehingga porsi pembangkit energi baru terbarukan masih perlu dipercepat pembangunannya.",
          "Tingkat konsumsi listrik nasional terus meningkat setiap tahun, sedangkan porsi pembangkit energi baru terbarukan masih perlu dipercepat pembangunannya.",
          "Tingkat konsumsi listrik nasional terus meningkat setiap tahun, melainkan porsi pembangkit energi baru terbarukan masih perlu dipercepat pembangunannya.",
          "Karena tingkat konsumsi listrik nasional terus meningkat setiap tahun, tetapi porsi pembangkit energi baru terbarukan perlu dipercepat.",
          "Tingkat konsumsi listrik nasional terus meningkat setiap tahun namun porsi pembangkit energi baru terbarukan perlu dipercepat."
        ],
        answer: 1,
        explanation: "Konjungsi intrakalimat 'sedangkan' (didahului tanda koma) tepat untuk mempertentangkan/membandingkan dua klausa setara yang berbeda arah."
      },
      {
        id: "PBM-W1-09",
        topic: "Penulisan Bilangan dalam Teks",
        stimulus: "Dalam rapat koordinasi kemarin, sebanyak (1) <i>15</i> perwakilan kementerian menyepakati alokasi anggaran sebesar (2) <i>Rp2,5 triliun</i> untuk membangun (3) <i>tiga</i> pusat riset energi bersih di (4) <i>2</i> provinsi berbeda.",
        question: "Penulisan bilangan yang TIDAK sesuai dengan kaidah EYD V ditunjukkan oleh nomor ....",
        options: [
          "(1)",
          "(2)",
          "(3)",
          "(4)",
          "Semua penulisan bilangan sudah tepat"
        ],
        answer: 3,
        explanation: "Bilangan dalam teks yang dapat dinyatakan dengan satu atau dua kata (seperti 'dua') harus ditulis dengan huruf ('dua provinsi'), kecuali jika dipakai secara berurutan seperti dalam perincian."
      },
      {
        id: "PBM-W1-10",
        topic: "Penulisan Partikel pun",
        stimulus: "Walaupun hujan deras mengguyur kawasan pelabuhan sejak dini hari, satu <u>pun</u> kapal feri tidak ada yang membatalkan jadwal keberangkatan karena kondisi gelombang masih aman.",
        question: "Manakah pernyataan yang benar mengenai penulisan partikel <i>pun</i> pada kalimat di atas?",
        options: [
          "Salah, karena partikel 'pun' pada 'satupun' harus ditulis serangkai.",
          "Benar, karena partikel 'pun' yang bermakna 'juga/saja' ditulis terpisah dari kata yang mendahuluinya.",
          "Salah, karena partikel 'pun' hanya boleh digunakan di akhir kalimat.",
          "Benar, karena semua bentuk partikel 'pun' dalam bahasa Indonesia wajib ditulis terpisah tanpa pengecualian.",
          "Salah, karena seharusnya diganti dengan partikel '-lah'."
        ],
        answer: 1,
        explanation: "Partikel 'pun' ditulis terpisah dari kata yang mendahuluinya ('satu pun'), kecuali pada kelompok kata penghubung yang sudah padu (seperti 'walaupun', 'meskipun', 'adapun', 'bagaimanapun')."
      },
      {
        id: "PBM-W1-11",
        topic: "Penempatan Kalimat Rumpang",
        stimulus: "(1) Pengelolaan sampah berbasis ekonomi sirkular kini menjadi prioritas pemerintah daerah. (2) Melalui bank sampah digital, warga dapat menukarkan sampah terpilah menjadi saldo tabungan atau token listrik. (3) [...] (4) Dengan demikian, volume sampah yang berakhir di tempat pemrosesan akhir (TPA) dapat ditekan secara signifikan.",
        question: "Kalimat yang paling padu untuk mengisi bagian rumpang nomor (3) adalah ....",
        options: [
          "Tempat pemrosesan akhir di kota-kota besar umumnya sudah melampaui kapasitas tampung.",
          "Insentif ekonomi langsung tersebut terbukti meningkatkan partisipasi rumah tangga dalam memilah sampah dari sumbernya.",
          "Harga token listrik prabayar mengalami penyesuaian tarif pada awal kuartal kedua.",
          "Sampah organik rumah tangga dapat diolah menjadi pupuk kompos cair secara mandiri.",
          "Pemerintah pusat melarang impor limbah plastik dari negara maju sejak dua tahun lalu."
        ],
        answer: 1,
        explanation: "Frasa 'Insentif ekonomi langsung tersebut' merujuk langsung pada saldo tabungan/token listrik di kalimat (2) dan menjadi sebab logis bagi kalimat simpulan (4)."
      },
      {
        id: "PBM-W1-12",
        topic: "Penulisan Unsur Serapan Asing",
        stimulus: "Para akademisi menekankan pentingnya (1) <i>ekosistem</i> riset yang (2) <i>kondusif</i> serta (3) <i>komitmen</i> pendanaan jangka panjang agar (4) <i>kwalitas</i> publikasi ilmiah nasional mampu bersaing di tingkat global.",
        question: "Unsur serapan yang penulisannya tidak baku terdapat pada nomor ....",
        options: [
          "(1)",
          "(2)",
          "(3)",
          "(4)",
          "Semua unsur serapan sudah baku"
        ],
        answer: 3,
        explanation: "Penulisan baku dalam bahasa Indonesia adalah 'kualitas' (menggunakan 'u', bukan 'w')."
      },
      {
        id: "PBM-W1-13",
        topic: "Tanda Hubung (-) vs Tanda Pisah (—)",
        stimulus: "Rangkaian kegiatan seminar nasional tersebut akan diselenggarakan pada tanggal 12–14 November 2026 di Aula Utama Gedung Rektorat.",
        question: "Penggunaan tanda pisah (–) pada '12–14 November 2026' bermakna ....",
        options: [
          "atau",
          "sampai dengan",
          "dan",
          "kecuali",
          "sekitar"
        ],
        answer: 1,
        explanation: "Sesuai EYD V, tanda pisah (–) dipakai di antara dua bilangan, tanggal, atau tempat yang berarti 'sampai dengan' atau 'sampai ke'."
      },
      {
        id: "PBM-W1-14",
        topic: "Kalimat Tidak Logis (Rancu)",
        stimulus: "Bagi peserta yang belum melengkapi dokumen administrasi dimohon segera menghubungi panitia di meja registrasi.",
        question: "Mengapa kalimat di atas dinilai tidak efektif secara struktur sintaksis?",
        options: [
          "Tidak memiliki unsur Predikat yang jelas.",
          "Kehadiran preposisi 'Bagi' di awal kalimat menghilangkan fungsi Subjek.",
          "Kata 'dimohon' seharusnya diganti dengan 'memohon'.",
          "Terjadi pengulangan kata tugas yang berlebihan.",
          "Tidak mencantumkan keterangan waktu yang spesifik."
        ],
        answer: 1,
        explanation: "Preposisi 'Bagi' mengubah frasa nominal 'peserta yang belum melengkapi dokumen administrasi' menjadi Keterangan, sehingga kalimat kehilangan Subjeknya."
      },
      {
        id: "PBM-W1-15",
        topic: "Penulisan Singkatan & Akronim",
        stimulus: "Kementerian Pendidikan Tinggi, Sains, dan Teknologi bekerja sama dengan B.A.P.P.E.N.A.S. menyusun peta jalan pengembangan talenta riset nasional.",
        question: "Perbaikan penulisan akronim nama lembaga pada kalimat tersebut adalah ....",
        options: [
          "Bappenas",
          "BAPPENAS",
          "bappenas",
          "Bap-pe-nas",
          "B.A.P.P.E.N.A.S"
        ],
        answer: 0,
        explanation: "Akronim nama diri yang berupa gabungan suku kata atau gabungan huruf dan suku kata dari deret kata ditulis dengan huruf awal kapital tanpa tanda titik: 'Bappenas'."
      },
      {
        id: "PBM-W1-16",
        topic: "Konjungsi Intrakalimat yang Tepat",
        stimulus: "Banyak investor global tertarik menanamkan modal pada sektor pusat data di Indonesia ... ketersediaan energi hijau dan kepastian perizinan terus ditingkatkan.",
        question: "Konjungsi yang paling tepat untuk melengkapi kalimat tersebut adalah ....",
        options: [
          "meskipun",
          "apabila",
          "sedangkan",
          "melainkan",
          "padahal"
        ],
        answer: 1,
        explanation: "Konjungsi syarat 'apabila' (atau 'jika') tepat menghubungkan ketertarikan investasi dengan kondisi prasyarat yang harus dipenuhi."
      },
      {
        id: "PBM-W1-17",
        topic: "Penulisan Kata Majemuk",
        stimulus: "Pemerintah daerah bekerja sama dengan tim ahli tata kota untuk menata ulang kawasan cagar budaya serta bertanggungjawab atas pemeliharaan fasilitas publik.",
        question: "Kesalahan penulisan gabungan kata pada kalimat tersebut adalah ....",
        options: [
          "'bekerja sama' seharusnya ditulis serangkai",
          "'tata kota' seharusnya ditulis serangkai",
          "'cagar budaya' seharusnya diberi tanda hubung",
          "'bertanggungjawab' seharusnya ditulis terpisah menjadi 'bertanggung jawab'",
          "Semua gabungan kata sudah ditulis dengan benar"
        ],
        answer: 3,
        explanation: "Gabungan kata yang hanya mendapat awalan saja ('ber-') tetap ditulis terpisah: 'bertanggung jawab'. Gabungan kata ditulis serangkai hanya jika mendapat awalan dan akhiran sekaligus ('pertanggungjawaban')."
      },
      {
        id: "PBM-W1-18",
        topic: "Urutan Kalimat Menjadi Paragraf Padu",
        stimulus: "(1) Akibatnya, biaya logistik antarwilayah di Indonesia masih relatif tinggi dibandingkan negara tetangga.<br>(2) Konektivitas maritim yang efisien merupakan kunci utama pemerataan ekonomi di negara kepulauan.<br>(3) Oleh sebab itu, modernisasi pelabuhan dan integrasi jadwal pelayaran perintis menjadi agenda mendesak.<br>(4) Namun, sebagian pelabuhan pengumpan di kawasan timur masih menghadapi keterbatasan fasilitas bongkar muat.",
        question: "Urutan kalimat yang tepat agar membentuk paragraf deduktif yang padu adalah ....",
        options: [
          "(2) - (4) - (1) - (3)",
          "(2) - (1) - (4) - (3)",
          "(4) - (1) - (2) - (3)",
          "(2) - (3) - (4) - (1)",
          "(1) - (2) - (4) - (3)"
        ],
        answer: 0,
        explanation: "Kalimat (2) adalah pernyataan umum (tesis), diikuti masalah pada (4) ('Namun...'), dampak masalah pada (1) ('Akibatnya...'), dan solusi pada (3) ('Oleh sebab itu...')."
      },
      {
        id: "PBM-W1-19",
        topic: "Penulisan Gelar Akademik (EYD V)",
        stimulus: "Narasumber utama dalam kuliah umum tersebut adalah Prof Dr Ir Ahmad Fauzi MSc.",
        question: "Penulisan nama dan gelar akademik yang sesuai dengan EYD V adalah ....",
        options: [
          "Prof. Dr. Ir. Ahmad Fauzi, M.Sc.",
          "Prof, Dr, Ir, Ahmad Fauzi, M.Sc.",
          "Prof. Dr. Ir. Ahmad Fauzi M.Sc",
          "Prof. Dr. Ir Ahmad Fauzi, MSc.",
          "Prof. Dr. Ir. Ahmad Fauzi, M.Sc"
        ],
        answer: 0,
        explanation: "Setiap singkatan gelar di depan nama diakhiri tanda titik (Prof. Dr. Ir.), dipisahkan tanda koma antara nama dan gelar di belakangnya (, M.Sc.)."
      },
      {
        id: "PBM-W1-20",
        topic: "Penyuntingan Teks (Penghilangan Kata Mubazir)",
        stimulus: "Keberhasilan daripada program ketahanan pangan nasional sangat ditentukan oleh sinergi antara petani, peneliti, dan pemangku kebijakan.",
        question: "Kata yang harus dihilangkan agar kalimat tersebut efektif dan baku adalah ....",
        options: [
          "program",
          "daripada",
          "sangat",
          "antara",
          "dan"
        ],
        answer: 1,
        explanation: "Kata 'daripada' hanya digunakan untuk membandingkan dua hal, bukan sebagai penanda hubungan kepemilikan/asal ('Keberhasilan program ketahanan pangan...')."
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
  target.bankSoal.PBM = bank;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = bank;
  }
})();
