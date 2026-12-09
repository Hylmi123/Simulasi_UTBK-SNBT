/** Bank soal Minggu 1 — Pengetahuan dan Pemahaman Umum. */
(() => {
  const target = typeof window !== "undefined" ? window : globalThis;
  const bank = {
    minggu1: [
      {
        id: "PPU-W1-01",
        topic: "Makna Kata Kontekstual",
        stimulus: "Pemerintah mulai menerapkan kebijakan <i>disinsentif</i> parkir bagi kendaraan beremisi tinggi di kawasan pusat bisnis guna mendorong peralihan masyarakat ke transportasi publik.",
        question: "Makna kata <i>disinsentif</i> dalam kalimat tersebut adalah ....",
        options: [
          "potongan tarif khusus bagi pengguna kendaraan ramah lingkungan",
          "kebijakan pembebanan biaya atau hambatan untuk mencegah perilaku tertentu",
          "penghapusan retribusi parkir di seluruh ruas jalan protokol",
          "subsidi silang operasional angkutan massal perkotaan",
          "sanksi pidana bagi pelanggar aturan ganjil-genap"
        ],
        answer: 1,
        explanation: "Dalam KBBI dan ekonomi kebijakan publik, disinsentif berarti sesuatu (seperti tarif lebih tinggi atau pembatasan) yang membuat orang enggan melakukan tindakan tertentu."
      },
      {
        id: "PPU-W1-02",
        topic: "Pembentukan Kata & Peluluhan",
        stimulus: "Proses (1) <i>pengkajian</i> ulang terhadap regulasi tata ruang pesisir perlu (2) <i>mensinergikan</i> berbagai kepentingan agar tidak (3) <i>memengaruhi</i> kelestarian ekosistem mangrove dan (4) <i>mengkritisi</i> izin reklamasi secara objektif.",
        question: "Bentukkan kata berimbuhan yang TIDAK baku pada kalimat di atas ditunjukkan oleh nomor ....",
        options: [
          "(1)",
          "(2)",
          "(3)",
          "(4)",
          "Semua bentukan kata sudah baku"
        ],
        answer: 1,
        explanation: "Kata dasar 'sinergi' diawali huruf 's' yang diikuti huruf vokal 'i', sehingga awalan meN- wajib meluluhkan 's' menjadi 'menyinergikan', bukan 'mensinergikan'."
      },
      {
        id: "PPU-W1-03",
        topic: "Relasi Makna (Hipernim - Hiponim)",
        stimulus: "Dalam ekosistem hutan hujan tropis, berbagai jenis <i>epifit</i> seperti anggrek hutan, paku tanduk rusa, dan lumut kerak tumbuh menempel pada batang pohon inang tanpa mengambil sari makanannya.",
        question: "Hubungan makna antara kata <i>epifit</i> dan <i>anggrek hutan</i> dalam kalimat tersebut sejajar dengan pasangan kata ....",
        options: [
          "predator — mangsa",
          "logam — tembaga",
          "akar — daun",
          "hutan — gundul",
          "simbiosis — parasitisme"
        ],
        answer: 1,
        explanation: "'Epifit' adalah hipernim (kata umum) dan 'anggrek hutan' adalah hiponim (kata khusus), sejajar dengan 'logam' (hipernim) dan 'tembaga' (hiponim)."
      },
      {
        id: "PPU-W1-04",
        topic: "Makna Imbuhan",
        stimulus: "Para peneliti sedang menguji <i>kelaikan</i> jembatan gantung yang menghubungkan dua desa terpencil tersebut sebelum dibuka untuk umum.",
        question: "Makna imbuhan <i>ke-an</i> pada kata <i>kelaikan</i> sama dengan makna imbuhan <i>ke-an</i> pada kata ....",
        options: [
          "kebanjiran",
          "kedinginan",
          "kelayakan",
          "kelurahan",
          "kesiangan"
        ],
        answer: 2,
        explanation: "Kata 'kelaikan' bermakna 'hal atau keadaan laik/memenuhi syarat', yang bersinonim dan memiliki pola pembentukan nomina abstrak yang sama dengan 'kelayakan'."
      },
      {
        id: "PPU-W1-05",
        topic: "Kalimat Sumbang dalam Paragraf",
        stimulus: "(1) Literasi keuangan menjadi keterampilan esensial bagi generasi muda di era transaksi digital. (2) Kemudahan akses pinjaman daring dan fitur pembayaran tunda kerap memicu perilaku konsumtif tanpa perencanaan matang. (3) Oleh karena itu, pemahaman mengenai manajemen anggaran dan rasio utang sehat harus ditanamkan sejak bangku sekolah. (4) Sektor perbankan nasional mencatatkan pertumbuhan laba bersih sebesar 14 persen pada kuartal ketiga tahun ini. (5) Dengan bekal literasi yang kuat, generasi muda dapat terhindar dari jerat gagal bayar di masa depan.",
        question: "Kalimat yang tidak padu (sumbang) dalam paragraf di atas adalah kalimat nomor ....",
        options: [
          "(1)",
          "(2)",
          "(3)",
          "(4)",
          "(5)"
        ],
        answer: 3,
        explanation: "Paragraf membahas urgensi literasi keuangan generasi muda. Kalimat (4) membahas pertumbuhan laba bersih sektor perbankan sehingga menyimpang dari gagasan utama."
      },
      {
        id: "PPU-W1-06",
        topic: "Frasa & Struktur Paralel",
        stimulus: "Program revitalisasi sungai tersebut meliputi pengerukan sedimen dasar, penataan sempadan sungai, dan <u>menanam kembali vegetasi pelindung</u>.",
        question: "Perbaikan frasa bergaris bawah agar memiliki kesejajaran bentuk (paralelisme) yang tepat adalah ....",
        options: [
          "penanaman kembali vegetasi pelindung",
          "ditanamnya kembali vegetasi pelindung",
          "tanaman kembali vegetasi pelindung",
          "tertanamnya kembali vegetasi pelindung",
          "bertanam kembali vegetasi pelindung"
        ],
        answer: 0,
        explanation: "Unsur sebelumnya menggunakan nomina berimbuhan peN-an ('pengerukan', 'penataan'), sehingga unsur ketiga harus sejajar menjadi 'penanaman kembali vegetasi pelindung'."
      },
      {
        id: "PPU-W1-07",
        topic: "Sinonim Kontekstual",
        stimulus: "Perubahan iklim global telah memicu <i>anomali</i> cuaca ekstrem yang menyulitkan petani menentukan awal musim tanam.",
        question: "Kata <i>anomali</i> dalam konteks kalimat tersebut paling dekat maknanya dengan kata ....",
        options: [
          "keteraturan",
          "penyimpangan",
          "percepatan",
          "pemulihan",
          "keseimbangan"
        ],
        answer: 1,
        explanation: "Anomali berarti penyimpangan atau kelainan dari keadaan normal yang biasa terjadi."
      },
      {
        id: "PPU-W1-08",
        topic: "Makna Konotatif & Ungkapan",
        stimulus: "Meskipun berbagai bukti audit forensik telah dipaparkan di hadapan rapat pemegang saham, direktur keuangan itu tetap <i>pasang badan</i> untuk melindungi bawahannya dari tuduhan kelalaian.",
        question: "Makna ungkapan <i>pasang badan</i> dalam kalimat tersebut adalah ....",
        options: [
          "menolak seluruh hasil pemeriksaan auditor",
          "bersedia menanggung risiko atau tanggung jawab demi membela pihak lain",
          "mengundurkan diri secara tiba-tiba dari jabatan",
          "menyerahkan seluruh aset pribadi untuk menutup kerugian",
          "bersikap acuh tak acuh terhadap masalah perusahaan"
        ],
        answer: 1,
        explanation: "Ungkapan 'pasang badan' bermakna idiomatis bersedia mengambil risiko atau menjadi tameng tanggung jawab untuk melindungi orang lain."
      },
      {
        id: "PPU-W1-09",
        topic: "Hubungan Antarkalimat",
        stimulus: "(1) Pengembangan kecerdasan buatan generatif mampu meningkatkan efisiensi pengolahan dokumen hukum hingga 60 persen. (2) Akan tetapi, teknologi ini masih rentan menghasilkan kutipan preseden fiktif apabila tidak diverifikasi oleh tenaga ahli.",
        question: "Hubungan makna antara kalimat (2) dan kalimat (1) adalah ....",
        options: [
          "penambahan informasi",
          "hubungan sebab-akibat",
          "pertentangan atau pembatasan",
          "pemerincian contoh",
          "simpulan akhir"
        ],
        answer: 2,
        explanation: "Konjungsi antarkalimat 'Akan tetapi,' menandai hubungan pertentangan/pembatasan antara keunggulan efisiensi (kalimat 1) dan kelemahan akurasi (kalimat 2)."
      },
      {
        id: "PPU-W1-10",
        topic: "Penulisan Bentuk Terikat",
        stimulus: "Kegiatan seminar <i>antaruniversitas</i> tersebut membahas strategi mitigasi bencana <i>pascagempa</i> di wilayah pesisir selatan Jawa.",
        question: "Manakah pernyataan yang tepat mengenai penulisan kata <i>antaruniversitas</i> dan <i>pascagempa</i>?",
        options: [
          "Keduanya salah karena bentuk terikat harus dipisah dengan spasi.",
          "Keduanya sudah baku karena bentuk terikat ditulis serangkai dengan kata dasar.",
          "Hanya 'antaruniversitas' yang baku, sedangkan 'pascagempa' harus diberi tanda hubung.",
          "Hanya 'pascagempa' yang baku, sedangkan 'antaruniversitas' harus dipisah.",
          "Keduanya harus ditulis menggunakan huruf miring karena berasal dari bahasa asing."
        ],
        answer: 1,
        explanation: "Sesuai kaidah EYD V, bentuk terikat seperti 'antar-' dan 'pasca-' ditulis serangkai dengan kata dasar yang mengikutinya apabila bukan kata berhuruf kapital."
      },
      {
        id: "PPU-W1-11",
        topic: "Gagasan Utama Paragraf",
        stimulus: "Arsitektur vernakular Nusantara dirancang berdasarkan adaptasi ekologis terhadap iklim tropis lembap. Atap limasan yang menjulang tinggi berfungsi mempercepat sirkulasi udara panas ke atas, sementara kolong rumah panggung melindungi penghuni dari kelembapan tanah serta luapan air banjir. Penggunaan material kayu dan bambu lokal juga memberikan fleksibilitas struktural saat terjadi guncangan gempa.",
        question: "Gagasan utama paragraf tersebut adalah ....",
        options: [
          "fungsi atap limasan dalam mengatur suhu ruangan",
          "keunggulan kayu dan bambu sebagai bahan bangunan tahan gempa",
          "rancangan arsitektur vernakular Nusantara yang beradaptasi dengan iklim tropis lembap",
          "perlindungan rumah panggung terhadap ancaman banjir musiman",
          "perbandingan arsitektur tradisional dan arsitektur modern"
        ],
        answer: 2,
        explanation: "Kalimat pertama merupakan kalimat utama yang merangkum keseluruhan isi paragraf mengenai adaptasi ekologis arsitektur vernakular Nusantara."
      },
      {
        id: "PPU-W1-12",
        topic: "Polisemi & Medan Makna",
        stimulus: "Kata <i>akar</i> dapat digunakan dalam berbagai konteks: (1) akar tunggang pohon jati, (2) akar permasalahan kemiskinan struktural, (3) akar persamaan kuadrat.",
        question: "Fenomena kebahasaan yang tampak pada ketiga penggunaan kata <i>akar</i> tersebut disebut ....",
        options: [
          "homofon",
          "homograf",
          "polisemi",
          "antonimi",
          "sinestesia"
        ],
        answer: 2,
        explanation: "Polisemi adalah satu kata yang memiliki beberapa makna yang masih saling bertalian secara konseptual (bagian dasar/asal/penopang)."
      },
      {
        id: "PPU-W1-13",
        topic: "Istilah Teknis Sosial-Ekonomi",
        stimulus: "Fenomena <i>gentrifikasi</i> di kawasan kota tua sering kali meningkatkan nilai estetika dan investasi properti, tetapi di sisi lain mendesak keluar penduduk asli berpenghasilan rendah akibat lonjakan biaya sewa.",
        question: "Berdasarkan konteks kalimat tersebut, <i>gentrifikasi</i> merujuk pada proses ....",
        options: [
          "penurunan kualitas infrastruktur permukiman kumuh",
          "peremajaan kawasan kota yang mengubah struktur sosial dan menggusur warga berpendapatan rendah",
          "perpindahan penduduk desa ke kota secara besar-besaran",
          "pembangunan kawasan industri berat di pinggiran kota",
          "pelestarian bangunan cagar budaya tanpa melibatkan sektor swasta"
        ],
        answer: 1,
        explanation: "Konteks menjelaskan gentrifikasi sebagai peremajaan kawasan yang menaikkan nilai properti sekaligus mendesak keluar warga asli berpenghasilan rendah."
      },
      {
        id: "PPU-W1-14",
        topic: "Kata Penghubung Korelatif",
        stimulus: "Keberhasilan transisi energi bersih tidak hanya bergantung pada ketersediaan teknologi pembangkit, ... pada kesiapan regulasi dan insentif pembiayaan hijau.",
        question: "Pasangan konjungsi korelatif yang tepat untuk melengkapi bagian rumpang tersebut adalah ....",
        options: [
          "melainkan juga",
          "tetapi juga",
          "sedangkan pula",
          "bahkan pula",
          "namun juga"
        ],
        answer: 1,
        explanation: "Pasangan konjungsi korelatif yang baku dalam bahasa Indonesia adalah 'tidak hanya ..., tetapi juga ...' (sedangkan 'bukan ..., melainkan ...')."
      },
      {
        id: "PPU-W1-15",
        topic: "Makna Kata Berimbuhan peN-an",
        stimulus: "<i>Pemberdayaan</i> pelaku UMKM melalui digitalisasi rantai pasok terbukti memperluas jangkauan pasar hingga ke tingkat ekspor.",
        question: "Makna kata <i>pemberdayaan</i> dalam kalimat tersebut adalah ....",
        options: [
          "tempat melakukan kegiatan usaha",
          "hasil dari peningkatan modal usaha",
          "proses atau cara membuat berdaya",
          "alat untuk mengukur kapasitas usaha",
          "kumpulan pelaku usaha mikro"
        ],
        answer: 2,
        explanation: "Konfiks peN-an pada 'pemberdayaan' menyatakan proses, cara, atau perbuatan memberdayakan (membuat berdaya)."
      },
      {
        id: "PPU-W1-16",
        topic: "Ketepatan Diksi",
        stimulus: "Para peneliti harus bersikap ... dalam menafsirkan data hasil eksperimen agar tidak terjebak pada bias konfirmasi.",
        question: "Kata sifat baku dan tepat untuk melengkapi kalimat tersebut adalah ....",
        options: [
          "obyektif",
          "objektif",
          "subyektif",
          "spekulatif",
          "intuitif"
        ],
        answer: 1,
        explanation: "Bentuk baku dalam KBBI adalah 'objektif' (menggunakan huruf j, bukan y) dan bermakna sesuai keadaan sebenarnya tanpa dipengaruhi pendapat pribadi."
      },
      {
        id: "PPU-W1-17",
        topic: "Pertanyaan yang Jawabannya Ada dalam Teks",
        stimulus: "Sertifikasi ekolabel pada produk hasil hutan kayu menjamin bahwa bahan baku diperoleh dari hutan yang dikelola secara lestari tanpa merusak keanekaragaman hayati maupun hak masyarakat adat setempat.",
        question: "Pertanyaan manakah yang jawabannya terdapat secara eksplisit dalam kalimat di atas?",
        options: [
          "Berapa biaya pengurusan sertifikasi ekolabel bagi perusahaan kehutanan?",
          "Apa jaminan yang diberikan oleh sertifikasi ekolabel pada produk hasil hutan kayu?",
          "Negara mana saja yang mewajibkan sertifikasi ekolabel untuk produk impor?",
          "Bagaimana prosedur audit lapangan dalam penerbitan sertifikat ekolabel?",
          "Sejak kapan sertifikasi ekolabel diterapkan di Indonesia?"
        ],
        answer: 1,
        explanation: "Kalimat tersebut secara langsung menjawab apa yang dijamin oleh sertifikasi ekolabel, yaitu perolehan bahan baku dari hutan yang dikelola lestari tanpa merusak hayati dan hak masyarakat adat."
      },
      {
        id: "PPU-W1-18",
        topic: "Antonim Kontekstual",
        stimulus: "Kebijakan moneter yang bersifat <i>ekspansif</i> diterapkan bank sentral untuk mendorong pertumbuhan ekonomi saat terjadi perlambatan daya beli.",
        question: "Lawan kata (antonim) yang tepat untuk istilah <i>ekspansif</i> dalam konteks kebijakan moneter adalah ....",
        options: [
          "progresif",
          "kontraktif",
          "inklusif",
          "adaptif",
          "spekulatif"
        ],
        answer: 1,
        explanation: "Dalam ilmu ekonomi, kebalikan dari kebijakan moneter ekspansif (melonggarkan likuiditas) adalah kebijakan moneter kontraktif (mengetatkan likuiditas)."
      },
      {
        id: "PPU-W1-19",
        topic: "Perubahan Makna (Sinestesia)",
        stimulus: "Kritik yang disampaikan pengulas sastra itu terasa sangat <i>pedas</i> meskipun dibungkus dengan pemilihan diksi yang santun.",
        question: "Perubahan makna yang terjadi pada kata <i>pedas</i> dalam kalimat di atas termasuk jenis ....",
        options: [
          "ameliorasi",
          "peyorasi",
          "sinestesia",
          "generalisasi",
          "spesialisasi"
        ],
        answer: 2,
        explanation: "Sinestesia adalah pertukaran tanggapan dua indra yang berbeda: kata 'pedas' (indra pengecap) digunakan untuk menggambarkan kritik yang didengar/dibaca (indra pendengaran/penglihatan)."
      },
      {
        id: "PPU-W1-20",
        topic: "Simpulan Tersirat",
        stimulus: "Meskipun tingkat penetrasi internet di wilayah pedesaan meningkat pesat dalam tiga tahun terakhir, pemanfaatannya masih didominasi oleh konsumsi hiburan media sosial dibandingkan aktivitas produktif berbasis ekonomi digital.",
        question: "Simpulan yang paling tepat berdasarkan pernyataan tersebut adalah ....",
        options: [
          "Infrastruktur jaringan internet di pedesaan lebih cepat daripada di perkotaan.",
          "Peningkatan akses internet di pedesaan belum berbanding lurus dengan optimalisasi literasi ekonomi digital.",
          "Masyarakat pedesaan tidak tertarik menggunakan media sosial untuk hiburan.",
          "Pemerintah harus membatasi akses internet di wilayah pedesaan.",
          "Ekonomi digital hanya dapat berkembang di kawasan perkotaan."
        ],
        answer: 1,
        explanation: "Tingginya penetrasi akses belum diikuti pemanfaatan produktif, sehingga peningkatan akses belum berbanding lurus dengan optimalisasi literasi ekonomi digital."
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
  target.bankSoal.PPU = bank;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = bank;
  }
})();
