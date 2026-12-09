/** Bank soal Minggu 1 — Literasi Bahasa Indonesia. */
(() => {
  const target = typeof window !== "undefined" ? window : globalThis;
  const bank = {
    minggu1: [
      {
        id: "LBI-W1-01",
        topic: "Teks Saintek: Ekologi Laut Dalam",
        stimulus: "<b>[1]</b> Pencemaran mikroplastik di perairan Indonesia tidak lagi sekadar persoalan estetika permukaan pantai, melainkan ancaman ekologis yang telah menjangkau palung laut dalam. Kajian oseanografi terbaru mengungkap bahwa partikel plastik berukuran kurang dari lima milimeter terdeteksi hingga kedalaman 2.450 meter di jalur utama Arus Lintas Indonesia (Arlindo).<br><b>[2]</b> Pemodelan hidrodinamika aliran sungai menunjukkan bahwa sekitar 92 persen sampah plastik yang hanyut melalui daerah aliran sungai di Indonesia tidak terbawa jauh ke samudra lepas, melainkan terperangkap oleh arus pesisir dan terdampar kembali di garis pantai Nusantara.<br><b>[3]</b> Karena ukurannya menyerupai plankton, mikroplastik kerap tertelan oleh organisme <i>filter feeder</i> seperti kerang dan ikan pelagis kecil, lalu mengalami biomagnifikasi pada predator tingkat atas termasuk ikan konsumsi manusia.<br><b>[4]</b> Permukaan mikroplastik bersifat hidrofobik sehingga menyerap polutan organik persisten dan logam berat, sementara senyawa aditif seperti ftalat dan bisfenol-A berpotensi mengganggu sistem endokrin. Oleh karena itu, upaya pembersihan sampah di pesisir semata tidak akan memutus krisis ini tanpa pengendalian ketat kebocoran limbah plastik langsung dari hulu di daratan.",
        question: "Berdasarkan teks di atas, manakah pernyataan yang paling tepat mengenai distribusi sampah plastik di perairan Indonesia?",
        options: [
          "Seluruh sampah plastik yang hanyut dari sungai terbawa arus hingga ke samudra lepas.",
          "Sebagian besar sampah plastik yang mengalir dari sungai terperangkap arus pesisir dan kembali terdampar di pantai Nusantara.",
          "Mikroplastik hanya ditemukan di lapisan permukaan perairan pesisir dangkal.",
          "Fragmen polimer sintetik tidak dapat menjangkau kedalaman di bawah 1.000 meter.",
          "Organisme filter feeder mampu menguraikan senyawa ftalat menjadi nutrisi alami."
        ],
        answer: 1,
        explanation: "Paragraf [2] secara eksplisit menyebutkan sekitar 92 persen (sebagian besar) sampah plastik sungai terperangkap arus pesisir dan terdampar kembali di pantai Nusantara."
      },
      {
        id: "LBI-W1-02",
        topic: "Teks Saintek: Mekanisme Trofik",
        stimulus: "<b>[1]</b> Pencemaran mikroplastik di perairan Indonesia tidak lagi sekadar persoalan estetika permukaan pantai, melainkan ancaman ekologis yang telah menjangkau palung laut dalam. Kajian oseanografi terbaru mengungkap bahwa partikel plastik berukuran kurang dari lima milimeter terdeteksi hingga kedalaman 2.450 meter di jalur utama Arus Lintas Indonesia (Arlindo).<br><b>[2]</b> Pemodelan hidrodinamika aliran sungai menunjukkan bahwa sekitar 92 persen sampah plastik yang hanyut melalui daerah aliran sungai di Indonesia tidak terbawa jauh ke samudra lepas, melainkan terperangkap oleh arus pesisir dan terdampar kembali di garis pantai Nusantara.<br><b>[3]</b> Karena ukurannya menyerupai plankton, mikroplastik kerap tertelan oleh organisme <i>filter feeder</i> seperti kerang dan ikan pelagis kecil, lalu mengalami biomagnifikasi pada predator tingkat atas termasuk ikan konsumsi manusia.<br><b>[4]</b> Permukaan mikroplastik bersifat hidrofobik sehingga menyerap polutan organik persisten dan logam berat, sementara senyawa aditif seperti ftalat dan bisfenol-A berpotensi mengganggu sistem endokrin. Oleh karena itu, upaya pembersihan sampah di pesisir semata tidak akan memutus krisis ini tanpa pengendalian ketat kebocoran limbah plastik langsung dari hulu di daratan.",
        question: "Mekanisme utama yang menyebabkan senyawa aditif plastik seperti ftalat dan bisfenol-A dapat mengganggu sistem endokrin manusia adalah ....",
        options: [
          "pelarutan langsung polimer ke dalam jaringan air minum perkotaan",
          "perpindahan partikel mikroplastik melalui jejaring trofik dari organisme filter feeder hingga ke ikan konsumsi manusia",
          "penguapan polutan organik dari permukaan pantai yang terhirup warga pesisir",
          "penyumbatan insang ikan predator tingkat atas di palung laut dalam",
          "peningkatan suhu air laut akibat pantulan sinar ultraviolet pada makroplastik"
        ],
        answer: 1,
        explanation: "Paragraf [3] menjelaskan mekanisme trofik (bioakumulasi/biomagnifikasi dari filter feeder ke ikan konsumsi) dan paragraf [4] menjelaskan dampaknya saat masuk ke rantai pangan manusia."
      },
      {
        id: "LBI-W1-03",
        topic: "Teks Saintek: Hubungan Antarparagraf",
        stimulus: "<b>[1]</b> Pencemaran mikroplastik di perairan Indonesia tidak lagi sekadar persoalan estetika permukaan pantai, melainkan ancaman ekologis yang telah menjangkau palung laut dalam. Kajian oseanografi terbaru mengungkap bahwa partikel plastik berukuran kurang dari lima milimeter terdeteksi hingga kedalaman 2.450 meter di jalur utama Arus Lintas Indonesia (Arlindo).<br><b>[2]</b> Pemodelan hidrodinamika aliran sungai menunjukkan bahwa sekitar 92 persen sampah plastik yang hanyut melalui daerah aliran sungai di Indonesia tidak terbawa jauh ke samudra lepas, melainkan terperangkap oleh arus pesisir dan terdampar kembali di garis pantai Nusantara.<br><b>[3]</b> Karena ukurannya menyerupai plankton, mikroplastik kerap tertelan oleh organisme <i>filter feeder</i> seperti kerang dan ikan pelagis kecil, lalu mengalami biomagnifikasi pada predator tingkat atas termasuk ikan konsumsi manusia.<br><b>[4]</b> Permukaan mikroplastik bersifat hidrofobik sehingga menyerap polutan organik persisten dan logam berat, sementara senyawa aditif seperti ftalat dan bisfenol-A berpotensi mengganggu sistem endokrin. Oleh karena itu, upaya pembersihan sampah di pesisir semata tidak akan memutus krisis ini tanpa pengendalian ketat kebocoran limbah plastik langsung dari hulu di daratan.",
        question: "Apa hubungan fungsional antara paragraf [2] dan paragraf [1] dalam bacaan tersebut?",
        options: [
          "Paragraf [2] menyanggah temuan oseanografi pada paragraf [1].",
          "Paragraf [2] menjelaskan akar penyebab di wilayah daratan yang melatarbelakangi krisis pencemaran laut pada paragraf [1].",
          "Paragraf [2] memaparkan teknologi penyaringan mikroplastik di palung laut dalam.",
          "Paragraf [2] merinci dampak kesehatan sistem endokrin akibat fenomena di paragraf [1].",
          "Paragraf [2] membandingkan pencemaran laut Indonesia dengan samudra lepas."
        ],
        answer: 1,
        explanation: "Paragraf [1] memaparkan fakta pencemaran laut dalam, sedangkan paragraf [2] menjelaskan sumber penyebabnya yang berakar dari tata kelola limbah daratan dan aliran sungai."
      },
      {
        id: "LBI-W1-04",
        topic: "Teks Saintek: Evaluasi Argumen",
        stimulus: "Pada akhir paragraf [4], penulis menegaskan bahwa pembersihan sampah di pesisir semata tidak akan memutus krisis mikroplastik tanpa pengendalian ketat kebocoran limbah plastik dari hulu di daratan.",
        question: "Manakah bukti empiris berikut yang paling MEMPERKUAT simpulan penulis tersebut?",
        options: [
          "Aksi bersih pantai mingguan di kawasan pesisir tetap menghasilkan tonase sampah plastik baru yang serupa pada pekan berikutnya.",
          "Peningkatan kapasitas kapal penyapu sampah di laut lepas mampu mengurangi plastik permukaan samudra.",
          "Wisatawan mancanegara lebih menyukai pantai yang memiliki fasilitas tempat sampah terpilah.",
          "Sebagian besar makroplastik di laut dalam berasal dari jaring kapal penangkap ikan asing.",
          "Biaya operasional pembersihan pantai lebih murah daripada pembangunan instalasi pengolahan limbah."
        ],
        answer: 0,
        explanation: "Fakta bahwa sampah pantai terus muncul dalam volume serupa meski rutin dibersihkan membuktikan bahwa pembersihan hilir tidak menyelesaikan akar masalah di hulu."
      },
      {
        id: "LBI-W1-05",
        topic: "Teks Saintek: Ekstrapolasi Dampak",
        stimulus: "<b>[1]</b> Pencemaran mikroplastik di perairan Indonesia tidak lagi sekadar persoalan estetika permukaan pantai, melainkan ancaman ekologis yang telah menjangkau palung laut dalam. Kajian oseanografi terbaru mengungkap bahwa partikel plastik berukuran kurang dari lima milimeter terdeteksi hingga kedalaman 2.450 meter di jalur utama Arus Lintas Indonesia (Arlindo).<br><b>[2]</b> Pemodelan hidrodinamika aliran sungai menunjukkan bahwa sekitar 92 persen sampah plastik yang hanyut melalui daerah aliran sungai di Indonesia tidak terbawa jauh ke samudra lepas, melainkan terperangkap oleh arus pesisir dan terdampar kembali di garis pantai Nusantara.<br><b>[3]</b> Karena ukurannya menyerupai plankton, mikroplastik kerap tertelan oleh organisme <i>filter feeder</i> seperti kerang dan ikan pelagis kecil, lalu mengalami biomagnifikasi pada predator tingkat atas termasuk ikan konsumsi manusia.<br><b>[4]</b> Permukaan mikroplastik bersifat hidrofobik sehingga menyerap polutan organik persisten dan logam berat, sementara senyawa aditif seperti ftalat dan bisfenol-A berpotensi mengganggu sistem endokrin. Oleh karena itu, upaya pembersihan sampah di pesisir semata tidak akan memutus krisis ini tanpa pengendalian ketat kebocoran limbah plastik langsung dari hulu di daratan.",
        question: "Apabila laju kebocoran limbah plastik dari koridor sungai terus dibiarkan tanpa intervensi kebijakan dalam dua dekade mendatang, dampak jangka panjang yang paling logis terjadi adalah ....",
        options: [
          "berhentinya sirkulasi vertikal Arus Lintas Indonesia secara total",
          "meningkatnya risiko gangguan hormonal pada populasi manusia yang bergantung pada komoditas perikanan tangkap",
          "punahnya seluruh mikroba laut karena tidak mampu memecah makroplastik",
          "hilangnya kandungan logam berat di perairan pesisir secara permanen",
          "beralihnya pola makan ikan predator menjadi konsumsi makroplastik murni"
        ],
        answer: 1,
        explanation: "Berdasarkan mekanisme biomagnifikasi pada ikan konsumsi dan sifat hidrofobik mikroplastik yang membawa pengganggu endokrin (hormonal), risiko kesehatan konsumen perikanan tangkap akan meningkat."
      },
      {
        id: "LBI-W1-06",
        topic: "Teks Teknologi: Perbandingan Baterai LFP vs NMC",
        stimulus: "Persaingan baterai kendaraan listrik didominasi oleh LFP (<i>Lithium Iron Phosphate</i>) dan NMC (<i>Nickel Manganese Cobalt</i>). Baterai NMC memiliki katode berlapis dengan kepadatan energi spesifik 150–250 Wh/kg sehingga jarak tempuhnya jauh, tetapi umur siklusnya 1.000–2.000 siklus dan ambang stabilitas termalnya moderat (±210°C). Sebaliknya, LFP memiliki struktur olivin dengan ikatan kovalen fosfat-oksigen yang kuat sehingga stabilitas termalnya tinggi (>270°C), umur siklus 3.000–5.000 siklus, dan biaya lebih murah (US$81/kWh dibanding US$128/kWh pada NMC), meski kepadatan energinya 90–160 Wh/kg.",
        question: "Berdasarkan bacaan tersebut, manakah pernyataan yang akurat?",
        options: [
          "Baterai NMC memiliki ambang dekomposisi termal lebih tinggi dibandingkan baterai LFP.",
          "Untuk kapasitas energi yang sama, paket baterai LFP lebih ringan daripada baterai NMC.",
          "Rata-rata biaya paket baterai NMC lebih mahal sekitar US$47/kWh dibandingkan LFP, tetapi umur siklusnya lebih pendek.",
          "Baterai LFP membutuhkan persentase kecil kobalt untuk menjaga stabilitas struktur olivin.",
          "Kepadatan energi spesifik baterai LFP selalu lebih tinggi daripada baterai NMC."
        ],
        answer: 2,
        explanation: "Selisih biaya US$128 - US$81 = US$47/kWh lebih mahal pada NMC, dan umur siklus NMC (1.000–2.000) memang lebih pendek dari LFP (3.000–5.000)."
      },
      {
        id: "LBI-W1-07",
        topic: "Teks Teknologi: Rasionalitas Adopsi",
        stimulus: "Persaingan baterai kendaraan listrik didominasi oleh LFP (<i>Lithium Iron Phosphate</i>) dan NMC (<i>Nickel Manganese Cobalt</i>). Baterai NMC memiliki katode berlapis dengan kepadatan energi spesifik 150–250 Wh/kg sehingga jarak tempuhnya jauh, tetapi umur siklusnya 1.000–2.000 siklus dan ambang stabilitas termalnya moderat (±210°C). Sebaliknya, LFP memiliki struktur olivin dengan ikatan kovalen fosfat-oksigen yang kuat sehingga stabilitas termalnya tinggi (>270°C), umur siklus 3.000–5.000 siklus, dan biaya lebih murah (US$81/kWh dibanding US$128/kWh pada NMC), meski kepadatan energinya 90–160 Wh/kg.",
        question: "Mengapa baterai LFP dinilai lebih rasional untuk armada transportasi publik perkotaan meskipun kepadatan energinya lebih rendah?",
        options: [
          "Rute perkotaan tidak membutuhkan jarak tempuh sangat jauh sekali isi, sementara frekuensi pengisiannya tinggi sehingga butuh umur siklus panjang dan biaya rendah.",
          "Bus listrik perkotaan memiliki ruang bagasi sangat sempit sehingga butuh katode berlapis.",
          "Armada perkotaan selalu beroperasi pada suhu di atas 300°C.",
          "Cadangan besi dan fosfat hanya tersedia di negara-negara Asia Tenggara.",
          "Baterai NMC tidak dapat diisi ulang menggunakan stasiun pengisian cepat."
        ],
        answer: 0,
        explanation: "Transportasi publik perkotaan menempuh rute tetap jarak menengah dengan siklus pengisian harian tinggi, sehingga keunggulan umur siklus (3.000–5.000) dan biaya rendah LFP jauh lebih menguntungkan."
      },
      {
        id: "LBI-W1-08",
        topic: "Teks Teknologi: Gagasan Utama Strategis",
        stimulus: "Meskipun Indonesia menguasai cadangan nikel terbesar dunia sebagai bahan utama baterai NMC, tren pasar otomotif global justru meningkatkan pangsa LFP yang bebas nikel dan kobalt. Oleh karena itu, strategi industri baterai nasional tidak cukup bertumpu pada kelimpahan bijih nikel, melainkan perlu menyeimbangkan efisiensi biaya rantai pasok serta riset daur ulang katode.",
        question: "Gagasan utama yang hendak ditegaskan penulis dalam kutipan tersebut adalah ....",
        options: [
          "Indonesia harus menghentikan seluruh kegiatan penambangan dan hilirisasi nikel.",
          "Industri baterai nasional perlu mengoptimalkan efisiensi rantai pasok dan riset daur ulang agar tetap kompetitif di tengah tren baterai LFP.",
          "Baterai NMC akan segera punah di seluruh sektor transportasi global.",
          "Pemerintah wajib melarang impor kendaraan listrik yang menggunakan baterai LFP.",
          "Kelimpahan bijih nikel otomatis menjamin dominasi Indonesia di pasar baterai dunia."
        ],
        answer: 1,
        explanation: "Kalimat terakhir menegaskan bahwa strategi nasional tidak cukup bertumpu pada cadangan nikel, tetapi harus disertai efisiensi rantai pasok dan riset daur ulang."
      },
      {
        id: "LBI-W1-09",
        topic: "Teks Teknologi: Makna Istilah Teknis",
        stimulus: "Ikatan kovalen fosfat-oksigen pada struktur olivin baterai LFP mencegah pelepasan oksigen secara spontan saat terjadi lonjakan suhu ekstrem yang memicu fenomena <i>thermal runaway</i>.",
        question: "Berdasarkan konteks kalimat tersebut, fenomena <i>thermal runaway</i> merujuk pada kondisi ....",
        options: [
          "penurunan efisiensi pengisian daya saat cuaca dingin",
          "reaksi peningkatan suhu tak terkendali akibat pelepasan oksigen yang berisiko memicu kebakaran baterai",
          "perpindahan ion litium secara cepat dari anode ke katode",
          "proses pendinginan otomatis pada sistem manajemen baterai",
          "pengurangan kapasitas simpan baterai setelah 5.000 siklus"
        ],
        answer: 1,
        explanation: "Konteks menghubungkan lonjakan suhu ekstrem dan pelepasan oksigen spontan sebagai pemicu fenomena thermal runaway (pelarian termal/panas tak terkendali)."
      },
      {
        id: "LBI-W1-10",
        topic: "Teks Teknologi: Inferensi Kuantitatif",
        stimulus: "Baterai kendaraan listrik tersedia antara lain dalam jenis NMC (<i>Nickel Manganese Cobalt</i>) dengan umur siklus 1.000–2.000 pengisian dan LFP (<i>Lithium Iron Phosphate</i>) dengan umur siklus 3.000–5.000 pengisian. Satu siklus merupakan satu kali pengisian penuh. Umur siklus dapat digunakan untuk memperkirakan masa pakai apabila frekuensi pengisian harian diketahui.",
        question: "Jika sebuah bus listrik beroperasi dan diisi dayanya sebanyak 1 kali setiap hari (365 hari/tahun), simpulan yang paling tepat adalah ....",
        options: [
          "baterai LFP berpotensi bertahan lebih dari 8 tahun sebelum mencapai batas bawah umur siklusnya",
          "baterai NMC mampu bertahan lebih dari 10 tahun pada pola operasional tersebut",
          "kedua jenis baterai akan mengalami degradasi total dalam waktu kurang dari 2 tahun",
          "baterai LFP harus diganti setiap 3 tahun sekali",
          "umur siklus baterai tidak dipengaruhi oleh frekuensi pengisian daya harian"
        ],
        answer: 0,
        explanation: "Batas bawah siklus LFP adalah 3.000 siklus. Jika diisi 1 kali/hari, 3.000 / 365 ≈ 8,2 tahun (> 8 tahun)."
      },
      {
        id: "LBI-W1-11",
        topic: "Teks Soshum: Urban Sprawl & Komuter",
        stimulus: "<b>[1]</b> Fenomena <i>urban sprawl</i> terjadi akibat lonjakan harga lahan pusat kota yang memaksa masyarakat berpenghasilan menengah ke bawah mencari hunian di pinggiran kabupaten penyangga tanpa dukungan jaringan transportasi massal.<br><b>[2]</b> Survei biaya hidup memperlihatkan pekerja komuter di koridor penyangga Jabodetabek menghabiskan 25 hingga 30 persen pendapatan bulanan hanya untuk biaya transportasi harian, melampaui batas ideal Bank Dunia sebesar 10 persen.<br><b>[3]</b> Ketergantungan pada kendaraan pribadi akibat minimnya angkutan pengumpan (<i>feeder</i>) memicu kemacetan kronis serta menyusutkan lahan pertanian produktif.<br><b>[4]</b> Oleh sebab itu, paradigma pembangunan harus digeser ke kawasan berorientasi transit (TOD) vertikal di dekat simpul transportasi publik agar tidak melanggengkan pemiskinan struktural komuter.",
        question: "Manakah pernyataan berikut yang sesuai dengan informasi tersurat dalam teks?",
        options: [
          "Pengeluaran transportasi komuter Jabodetabek berada tepat pada batas ideal Bank Dunia.",
          "Minimnya angkutan pengumpan (feeder) mendorong ketergantungan komuter pada kendaraan pribadi dan memicu kemacetan kronis.",
          "Fenomena urban sprawl berhasil melestarikan lahan pertanian produktif di wilayah hulu.",
          "Kebijakan perumahan bersubsidi selama ini sudah terintegrasi penuh dengan simpul transportasi.",
          "Harga lahan di pusat kota lebih terjangkau dibandingkan di kabupaten penyangga."
        ],
        answer: 1,
        explanation: "Paragraf [3] secara tersurat menyebutkan ketergantungan tinggi terhadap kendaraan pribadi akibat minimnya angkutan pengumpan memicu kemacetan kronis."
      },
      {
        id: "LBI-W1-12",
        topic: "Teks Soshum: Inti Argumen Penulis",
        stimulus: "<b>[1]</b> Fenomena <i>urban sprawl</i> terjadi akibat lonjakan harga lahan pusat kota yang memaksa masyarakat berpenghasilan menengah ke bawah mencari hunian di pinggiran kabupaten penyangga tanpa dukungan jaringan transportasi massal.<br><b>[2]</b> Survei biaya hidup memperlihatkan pekerja komuter di koridor penyangga Jabodetabek menghabiskan 25 hingga 30 persen pendapatan bulanan hanya untuk biaya transportasi harian, melampaui batas ideal Bank Dunia sebesar 10 persen.<br><b>[3]</b> Ketergantungan pada kendaraan pribadi akibat minimnya angkutan pengumpan (<i>feeder</i>) memicu kemacetan kronis serta menyusutkan lahan pertanian produktif.<br><b>[4]</b> Oleh sebab itu, paradigma pembangunan harus digeser ke kawasan berorientasi transit (TOD) vertikal di dekat simpul transportasi publik agar tidak melanggengkan pemiskinan struktural komuter.",
        question: "Inti argumen yang hendak disampaikan penulis melalui keseluruhan bacaan tersebut adalah ....",
        options: [
          "kenaikan harga lahan pusat kota merupakan hukum alam yang tidak dapat diintervensi",
          "pembangunan perumahan terjangkau di pinggiran tanpa integrasi transportasi membebani ekonomi komuter dan merusak efisiensi kota, sehingga perlu dialihkan ke konsep TOD vertikal",
          "Bank Dunia mewajibkan larangan kepemilikan kendaraan pribadi di seluruh kota besar",
          "kepemilikan rumah tapak di wilayah satelit selalu meningkatkan kesejahteraan rumah tangga",
          "kemacetan perkotaan hanya dapat diatasi dengan pelebaran jalan tol antarwilayah"
        ],
        answer: 1,
        explanation: "Keseluruhan alur bacaan mengkritik pembangunan hunian pinggiran yang terpisah dari angkutan massal dan menawarkan solusi pergeseran ke TOD vertikal."
      },
      {
        id: "LBI-W1-13",
        topic: "Teks Soshum: Sikap Penulis",
        stimulus: "<b>[1]</b> Fenomena <i>urban sprawl</i> terjadi akibat lonjakan harga lahan pusat kota yang memaksa masyarakat berpenghasilan menengah ke bawah mencari hunian di pinggiran kabupaten penyangga tanpa dukungan jaringan transportasi massal.<br><b>[2]</b> Survei biaya hidup memperlihatkan pekerja komuter di koridor penyangga Jabodetabek menghabiskan 25 hingga 30 persen pendapatan bulanan hanya untuk biaya transportasi harian, melampaui batas ideal Bank Dunia sebesar 10 persen.<br><b>[3]</b> Ketergantungan pada kendaraan pribadi akibat minimnya angkutan pengumpan (<i>feeder</i>) memicu kemacetan kronis serta menyusutkan lahan pertanian produktif.<br><b>[4]</b> Oleh sebab itu, paradigma pembangunan harus digeser ke kawasan berorientasi transit (TOD) vertikal di dekat simpul transportasi publik agar tidak melanggengkan pemiskinan struktural komuter.",
        question: "Bagaimana sikap atau keberpihakan penulis terhadap kebijakan penyediaan perumahan rakyat yang berjalan selama ini?",
        options: [
          "Netral dan sekadar memaparkan statistik harga properti tanpa evaluasi.",
          "Apresiatif karena menilai program tersebut berhasil meningkatkan aset warga.",
          "Kritis dan korektif karena menilai orientasi kuantitas di pinggiran tanpa dukungan transportasi memicu pemiskinan struktural komuter dan mendesak pergeseran ke TOD vertikal.",
          "Pesimistis karena menganggap masalah tata ruang kota mustahil diperbaiki.",
          "Konservatif karena menolak segala bentuk pembangunan hunian vertikal."
        ],
        answer: 2,
        explanation: "Penulis mengkritisi dampak negatif kebijakan saat ini ('melanggengkan pemiskinan struktural komuter') sekaligus memberikan rekomendasi korektif (TOD vertikal)."
      },
      {
        id: "LBI-W1-14",
        topic: "Teks Soshum: Memperlemah Argumen",
        stimulus: "<b>[1]</b> Fenomena <i>urban sprawl</i> terjadi akibat lonjakan harga lahan pusat kota yang memaksa masyarakat berpenghasilan menengah ke bawah mencari hunian di pinggiran kabupaten penyangga tanpa dukungan jaringan transportasi massal.<br><b>[2]</b> Survei biaya hidup memperlihatkan pekerja komuter di koridor penyangga Jabodetabek menghabiskan 25 hingga 30 persen pendapatan bulanan hanya untuk biaya transportasi harian, melampaui batas ideal Bank Dunia sebesar 10 persen.<br><b>[3]</b> Ketergantungan pada kendaraan pribadi akibat minimnya angkutan pengumpan (<i>feeder</i>) memicu kemacetan kronis serta menyusutkan lahan pertanian produktif.<br><b>[4]</b> Oleh sebab itu, paradigma pembangunan harus digeser ke kawasan berorientasi transit (TOD) vertikal di dekat simpul transportasi publik agar tidak melanggengkan pemiskinan struktural komuter.",
        question: "Manakah pernyataan yang apabila terbukti benar akan paling MEMPERLEMAH argumen penulis?",
        options: [
          "Sebagian besar perumahan bersubsidi dibangun berjarak lebih dari 15 km dari stasiun kereta komuter.",
          "Transformasi kerja jarak jauh (remote working) dan desentralisasi kawasan industri satelit membuat 80% penghuni perumahan pinggiran tidak lagi melakukan perjalanan ulang-alik ke pusat kota.",
          "Alih fungsi lahan sawah di kabupaten penyangga meningkat 12% dalam lima tahun terakhir.",
          "Waktu tempuh kendaraan pribadi menuju pusat kota bertambah 25 menit pada jam sibuk.",
          "Tarif parkir di kawasan perkantoran pusat kota mengalami kenaikan tahunan."
        ],
        answer: 1,
        explanation: "Jika 80% penghuni tidak lagi pulang-pergi ke pusat kota karena kerja jarak jauh dan desentralisasi lapangan kerja, maka asumsi beban biaya dan kemacetan komuter menjadi lemah."
      },
      {
        id: "LBI-W1-15",
        topic: "Teks Sastra: Konflik & Motif Tokoh",
        stimulus: "Di beranda rumah panggung yang kayunya mulai lapuk dimakan garam angin laut, Arum masih menekuni pembidangan tenun tua warisan ibunya. Sejak awal tahun, sebagian besar penenun muda di pesisir itu beralih menjadi buruh pabrik cetak motif karena upahnya dibayar mingguan tanpa harus menunggu berbulan-bulan. Adiknya, Raka, membujuk Arum menjual alat tenun itu demi biaya sekolah anak-anak dan tagihan obat ibunya.",
        question: "Peristiwa yang mendorong sebagian besar penenun muda di kampung Arum beralih menjadi buruh pabrik cetak motif adalah ....",
        options: [
          "rusaknya alat tenun kayu akibat terjangan badai pesisir",
          "kepastian sistem pengupahan mingguan di pabrik tanpa harus menunggu pengerjaan kain berbulan-bulan",
          "larangan pemerintah desa untuk memproduksi kain songket tradisional",
          "tingginya harga jual kain cetak mesin di kalangan kolektor ibu kota",
          "paksaan dari pemilik gudang koperasi di ujung kampung"
        ],
        answer: 1,
        explanation: "Teks secara tersurat menyebutkan penenun muda beralih menjadi buruh pabrik karena upahnya dibayar mingguan tanpa menunggu berbulan-bulan."
      },
      {
        id: "LBI-W1-16",
        topic: "Teks Sastra: Makna Simbolis & Metafora",
        stimulus: "Bagi Arum, <i>benang lungsi</i> yang terentang lurus di pembidangan bukan sekadar susunan serat kapas, melainkan tulang punggung martabat keluarganya yang bertahan melewati berbagai musim paceklik. Sementara <i>benang pakan</i> yang melintang di atasnya adalah pilihan-pilihan hidup yang harus ia rajut sendiri agar tidak tercerai-berai oleh zaman.",
        question: "Makna simbolis yang paling tepat dari perpaduan metafora <i>benang lungsi</i> dan <i>benang pakan</i> tersebut adalah ....",
        options: [
          "pertentangan antara kewajiban merawat ibu yang sakit dan ambisi meraih kekayaan",
          "perpaduan antara keteguhan prinsip martabat keluarga yang diwariskan dan kebijaksanaan merajut keputusan di tengah tekanan perubahan zaman",
          "kerapuhan seni tenun tradisional yang tidak memiliki nilai estetika",
          "keterpaksaan seorang kakak mengikuti seluruh keinginan adiknya",
          "keharmonisan hubungan antara pengrajin tradisional dan pemilik pabrik modern"
        ],
        answer: 1,
        explanation: "Benang lungsi melambangkan fondasi/prinsip martabat warisan keluarga, sedangkan benang pakan melambangkan pilihan-pilihan adaptif untuk menjaga keutuhan hidup."
      },
      {
        id: "LBI-W1-17",
        topic: "Teks Sastra: Nilai Kehidupan & Relevansi",
        stimulus: "Di beranda rumah panggung yang kayunya mulai lapuk dimakan garam angin laut, Arum masih menekuni pembidangan tenun tua warisan ibunya. Sejak awal tahun, sebagian besar penenun muda di pesisir itu beralih menjadi buruh pabrik cetak motif karena upahnya dibayar mingguan tanpa harus menunggu berbulan-bulan. Adiknya, Raka, membujuk Arum menjual alat tenun itu demi biaya sekolah anak-anak dan tagihan obat ibunya. Bagi Arum, benang lungsi melambangkan martabat keluarga yang diwariskan, sementara benang pakan mengingatkannya bahwa pilihan hidup harus dirajut sendiri. Setelah menyelesaikan songket terakhirnya, ia mempertimbangkan bekerja di pabrik demi memenuhi kebutuhan keluarga.",
        question: "Nilai kehidupan dalam kutipan cerpen tersebut yang paling relevan dengan realitas sosial-ekonomi pengrajin tradisional masa kini adalah ....",
        options: [
          "pelestarian warisan budaya takbenda sering kali berada dalam posisi rentan ketika berhadapan dengan industrialisasi cepat dan desakan kebutuhan ekonomi dasar pelaku seninya",
          "generasi muda pesisir sama sekali tidak peduli terhadap kelestarian budaya lokal",
          "karya seni tradisional hanya bertahan jika dibeli oleh kolektor luar negeri",
          "kemajuan mesin cetak tekstil selalu merugikan kesejahteraan masyarakat desa",
          "menjaga tradisi mengharuskan seseorang mengabaikan kesehatan keluarganya"
        ],
        answer: 0,
        explanation: "Kisah Arum merefleksikan dilema nyata pengrajin tradisional antara mempertahankan warisan budaya bernilai tinggi yang lambat secara ekonomi versus desakan kebutuhan hidup mendesak."
      },
      {
        id: "LBI-W1-18",
        topic: "Teks Soshum: Ulasan Kritis Film Dokumenter",
        stimulus: "Film dokumenter <i>Jejak Bara di Tanah Gambut</i> berhasil merekam pergulatan masyarakat adat Kalimantan menjaga hutan rawa gambut dari ekspansi perkebunan monokultur dengan sinematografi udara yang memukau. Namun, alur tuturan di paruh kedua terasa melambat akibat pengulangan wawancara pakar kebijakan yang terlalu teknis, sehingga mengurangi kedalaman emosi yang sudah terbangun kuat di babak awal.",
        question: "Manakah penilaian yang paling tepat mengenai kelemahan karya berdasarkan ulasan kritis tersebut?",
        options: [
          "Pengambilan gambar udara gagal memperlihatkan kerusakan ekosistem rawa gambut.",
          "Porsi wawancara pakar yang terlalu teknis dan berulang pada paruh kedua menurunkan intensitas emosional alur film.",
          "Film tersebut tidak melibatkan perspektif masyarakat adat setempat sama sekali.",
          "Durasi film terlalu singkat untuk menjelaskan konflik agraria di lahan gambut.",
          "Kualitas tata suara dan penyuntingan gambar di babak awal sangat buruk."
        ],
        answer: 1,
        explanation: "Kalimat kedua ulasan secara spesifik mengkritik pengulangan wawancara pakar yang terlalu teknis di paruh kedua yang melambatkan alur dan mengurangi kedalaman emosi."
      },
      {
        id: "LBI-W1-19",
        topic: "Teks Soshum: Fakta vs Opini Pengulas",
        stimulus: "(1) Dokumenter <i>Jejak Bara di Tanah Gambut</i> berdurasi 94 menit dan dirilis pada festival film lingkungan tahun 2025. (2) Film ini disutradarai oleh Dimas Prakoso setelah melakukan riset lapangan selama dua tahun. (3) Karya ini merupakan dokumenter ekologi terbaik dekade ini yang wajib ditonton oleh seluruh pembuat kebijakan.",
        question: "Kalimat yang memuat opini subjektif pengulas ditunjukkan oleh nomor ....",
        options: [
          "(1) saja",
          "(2) saja",
          "(3) saja",
          "(1) dan (2)",
          "(2) dan (3)"
        ],
        answer: 2,
        explanation: "Kalimat (1) dan (2) memuat data faktual (durasi, tahun rilis, nama sutradara, lama riset), sedangkan kalimat (3) berisi penilaian subjektif ('terbaik dekade ini', 'wajib ditonton')."
      },
      {
        id: "LBI-W1-20",
        topic: "Teks Saintek: Bioteknologi Pangan",
        stimulus: "Pengembangan varietas padi <i>biofortifikasi</i> kaya zat besi dan seng dirancang untuk menekan prevalensi anemia dan tengkes (<i>stunting</i>) di wilayah pedesaan. Kendati uji multilokasi menunjukkan produktivitas gabah setara varietas unggul biasa, adopsi di tingkat petani masih terkendala persepsi konsumen terhadap warna bulir beras yang sedikit kekuningan serta belum adanya insentif harga jual di tingkat penggilingan.",
        question: "Tantangan utama penerapan riset padi biofortifikasi di masyarakat berdasarkan teks adalah ....",
        options: [
          "rendahnya hasil panen gabah dibandingkan varietas padi konvensional",
          "kandungan zat besi yang hilang sepenuhnya saat beras dimasak",
          "preferensi konsumen terhadap warna bulir beras dan ketiadaan insentif harga di tingkat penggilingan",
          "ketidakmampuan padi biofortifikasi tumbuh di lahan sawah tadah hujan",
          "larangan peredaran benih hasil rekayasa nutrisi oleh kementerian kesehatan"
        ],
        answer: 2,
        explanation: "Teks menyebutkan secara eksplisit dua kendala adopsi: persepsi konsumen terhadap warna bulir kekuningan dan belum adanya insentif harga di penggilingan."
      },
      {
        id: "LBI-W1-21",
        topic: "Teks Saintek: Tujuan Penulisan",
        stimulus: "Pengembangan varietas padi <i>biofortifikasi</i> kaya zat besi dan seng dirancang untuk menekan prevalensi anemia dan tengkes (<i>stunting</i>) di wilayah pedesaan. Kendati uji multilokasi menunjukkan produktivitas gabah setara varietas unggul biasa, adopsi di tingkat petani masih terkendala persepsi konsumen terhadap warna bulir beras yang sedikit kekuningan serta belum adanya insentif harga jual di tingkat penggilingan.",
        question: "Tujuan utama penulis menyajikan bacaan tersebut adalah ....",
        options: [
          "mempromosikan merek benih padi unggul milik perusahaan swasta",
          "menginformasikan manfaat nutrisi padi biofortifikasi sekaligus mengidentifikasi hambatan sosial-ekonomi dalam adopsinya",
          "mengkritik kegagalan peneliti pertanian dalam meningkatkan produktivitas gabah",
          "mengajak masyarakat beralih mengonsumsi umbi-umbian sebagai pengganti beras",
          "menjelaskan proses kimiawi penyerapan zat besi pada akar tanaman padi"
        ],
        answer: 1,
        explanation: "Paragraf tersebut memaparkan tujuan kesehatan padi biofortifikasi (menekan anemia/stunting) diikuti tantangan adopsi pasar (persepsi warna dan insentif harga)."
      },
      {
        id: "LBI-W1-22",
        topic: "Teks Soshum: Psikologi Digital (Echo Chamber)",
        stimulus: "Algoritma kurasi konten pada platform media sosial modern bekerja dengan memaksimalkan waktu layar pengguna melalui penyajian informasi yang selaras dengan riwayat klik dan preferensi sebelumnya. Dalam jangka panjang, mekanisme ini menciptakan fenomena <i>ruang gema</i> (<i>echo chamber</i>), yakni kondisi ketika individu hanya terpapar pandangan homogen yang terus mengafirmasi keyakinan awalnya, sehingga menurunkan toleransi terhadap perbedaan perspektif di ruang publik.",
        question: "Berdasarkan bacaan tersebut, hubungan sebab-akibat yang tepat adalah ....",
        options: [
          "menurunnya toleransi publik memaksa perusahaan teknologi menghapus algoritma kurasi",
          "penyajian konten homogen oleh algoritma memicu terbentuknya ruang gema yang mengikis keterbukaan terhadap sudut pandang berbeda",
          "peningkatan waktu layar pengguna otomatis meningkatkan kualitas literasi politik warga",
          "ruang gema hanya terjadi pada pengguna media sosial yang tidak memiliki akses berita arus utama",
          "algoritma media sosial dirancang untuk mempertemukan kelompok yang berseberangan secara seimbang"
        ],
        answer: 1,
        explanation: "Alur kausalitas teks: algoritma menyajikan konten selaras preferensi → terbentuk ruang gema homogen → menurunkan toleransi terhadap perbedaan perspektif."
      },
      {
        id: "LBI-W1-23",
        topic: "Teks Soshum: Solusi Mitigasi Ruang Gema",
        stimulus: "Algoritma kurasi konten pada platform media sosial modern bekerja dengan memaksimalkan waktu layar pengguna melalui penyajian informasi yang selaras dengan riwayat klik dan preferensi sebelumnya. Dalam jangka panjang, mekanisme ini menciptakan fenomena <i>ruang gema</i> (<i>echo chamber</i>), yakni kondisi ketika individu hanya terpapar pandangan homogen yang terus mengafirmasi keyakinan awalnya, sehingga menurunkan toleransi terhadap perbedaan perspektif di ruang publik.",
        question: "Langkah strategis tingkat individu yang paling relevan untuk memutus efek <i>ruang gema</i> tersebut adalah ....",
        options: [
          "menghapus seluruh aplikasi berita dan hanya mengandalkan grup percakapan keluarga",
          "secara sadar mengakses sumber informasi lintas perspektif dan memverifikasi klaim melalui kanal jurnalisme kredibel",
          "menyukai dan membagikan setiap unggahan yang sesuai dengan pandangan pribadi",
          "memblokir semua akun yang memiliki perbedaan opini politik maupun sosial",
          "meningkatkan durasi penggunaan media sosial pada malam hari"
        ],
        answer: 1,
        explanation: "Untuk keluar dari keterpaparan informasi homogen, pengguna perlu secara aktif mendiversifikasi sumber informasi dan melakukan verifikasi silang."
      },
      {
        id: "LBI-W1-24",
        topic: "Teks Personal: Esai Reflektif Kegagalan",
        stimulus: "Dalam budaya yang terobsesi pada kecepatan dan hasil instan, kegagalan kerap dipersepsikan sebagai aib yang harus disembunyikan rapat-rapat. Padahal, dalam sejarah penemuan ilmiah maupun pematangan karakter manusia, kekeliruan justru berfungsi sebagai kompas korektif. Seseorang yang tidak pernah mencicipi pahitnya revisi gagasan sering kali rapuh ketika berhadapan dengan realitas yang tak terduga.",
        question: "Pesan reflektif utama yang hendak disampaikan penulis melalui esai singkat tersebut adalah ....",
        options: [
          "kecepatan meraih kesuksesan merupakan satu-satunya tolok ukur kecerdasan seseorang",
          "kegagalan dan proses revisi merupakan bagian esensial dalam pembentukan ketangguhan serta perbaikan arah hidup",
          "penemuan ilmiah hanya dapat dicapai oleh ilmuwan yang tidak pernah melakukan kesalahan",
          "masyarakat modern harus menolak seluruh kemajuan teknologi yang serba cepat",
          "setiap kegagalan sebaiknya dirahasiakan agar tidak menjatuhkan reputasi sosial"
        ],
        answer: 1,
        explanation: "Penulis memaknai kegagalan sebagai 'kompas korektif' dan proses revisi sebagai pembentuk ketangguhan mental."
      },
      {
        id: "LBI-W1-25",
        topic: "Teks Personal: Makna Ungkapan Metaforis",
        stimulus: "Dalam budaya yang terobsesi pada kecepatan dan hasil instan, kegagalan kerap dipersepsikan sebagai aib yang harus disembunyikan rapat-rapat. Padahal, dalam sejarah penemuan ilmiah maupun pematangan karakter manusia, kekeliruan justru berfungsi sebagai kompas korektif. Seseorang yang tidak pernah mencicipi pahitnya revisi gagasan sering kali rapuh ketika berhadapan dengan realitas yang tak terduga.",
        question: "Makna ungkapan <i>kompas korektif</i> dalam konteks teks tersebut adalah ....",
        options: [
          "alat navigasi magnetik yang digunakan dalam ekspedisi lapangan",
          "penunjuk arah yang membantu seseorang mengevaluasi dan memperbaiki langkah setelah mengalami kekeliruan",
          "hukuman sosial yang diberikan kepada individu yang gagal mencapai target",
          "pedoman baku yang menjamin seseorang terbebas dari segala bentuk kesalahan",
          "perbandingan statistik antara keberhasilan dan kegagalan penelitian"
        ],
        answer: 1,
        explanation: "Kompas adalah penunjuk arah, dan korektif berarti bersifat memperbaiki; sehingga 'kompas korektif' bermakna penunjuk untuk memperbaiki kesalahan arah."
      },
      {
        id: "LBI-W1-26",
        topic: "Teks Saintek: Ekonomi Biru & Karbon Biru",
        stimulus: "Ekosistem pesisir seperti hutan mangrove, padang lamun, dan rawa payau menyimpan cadangan <i>karbon biru</i> (<i>blue carbon</i>) hingga empat kali lebih padat per hektare dibandingkan hutan hujan tropis daratan. Sayangnya, laju konversi hutan mangrove menjadi tambak intensif dan kawasan industri pesisir tidak hanya menghilangkan fungsi penahan abrasi, tetapi juga melepaskan kembali ratusan juta ton karbon yang tersimpan selama berabad-abad ke atmosfer.",
        question: "Manakah pernyataan yang paling tepat berdasarkan teks tersebut?",
        options: [
          "Hutan hujan tropis daratan menyimpan karbon lebih padat per hektare daripada hutan mangrove.",
          "Konversi hutan mangrove mengubah ekosistem tersebut dari penyerap karbon menjadi sumber emisi karbon masif.",
          "Padang lamun tidak termasuk dalam kategori ekosistem penyimpan karbon biru.",
          "Tambak intensif memiliki kemampuan menahan abrasi pantai yang setara dengan hutan mangrove.",
          "Karbon biru hanya tersimpan pada lapisan daun mangrove yang gugur di permukaan air."
        ],
        answer: 1,
        explanation: "Teks menyatakan konversi mangrove melepaskan kembali ratusan juta ton karbon yang tersimpan ke atmosfer, mengubahnya menjadi sumber emisi."
      },
      {
        id: "LBI-W1-27",
        topic: "Teks Soshum: Sejarah Jalur Rempah",
        stimulus: "Jaringan pelayaran Jalur Rempah Nusantara pada abad ke-15 hingga ke-17 bukan sekadar lintasan pertukaran komoditas cengkih, pala, dan lada. Pelabuhan-pelabuhan niaga seperti Malaka, Banten, Makassar, dan Ternate tumbuh menjadi ruang perjumpaan kosmopolitan tempat terjadinya pertukaran bahasa, teknologi perkapalan, sistem hukum laut, serta akulturasi tradisi kuliner dan arsitektur.",
        question: "Simpulan yang paling sesuai dengan bacaan sejarah tersebut adalah ....",
        options: [
          "Perdagangan rempah Nusantara hanya melibatkan pedagang lokal antarpulau tanpa interaksi global.",
          "Jalur Rempah berperan sebagai medium pertukaran peradaban dan budaya kosmopolitan, bukan sekadar transaksi ekonomi komoditas.",
          "Pelabuhan Ternate dan Makassar baru berkembang setelah berakhirnya perdagangan rempah abad ke-17.",
          "Komoditas utama yang diperdagangkan di pelabuhan Nusantara adalah tekstil dan logam mulia.",
          "Akulturasi budaya di pelabuhan niaga menghilangkan seluruh identitas lokal masyarakat pesisir."
        ],
        answer: 1,
        explanation: "Kalimat pertama dan kedua menegaskan Jalur Rempah bukan sekadar pertukaran komoditas, melainkan ruang pertukaran bahasa, teknologi, hukum, dan budaya."
      },
      {
        id: "LBI-W1-28",
        topic: "Teks Saintek: Epidemiologi & Resistensi Antibiotik",
        stimulus: "Penggunaan antibiotik tanpa resep dokter maupun penghentian konsumsi sebelum dosis habis memicu seleksi alam pada populasi bakteri patogen. Bakteri yang memiliki mutasi genetik tahan obat akan bertahan hidup dan berkembang biak, melahirkan fenomena <i>resistensi antimikroba</i> (AMR) yang membuat infeksi umum menjadi sulit disembuhkan serta meningkatkan biaya perawatan rumah sakit secara drastis.",
        question: "Berdasarkan teks tersebut, faktor perilaku manusia yang secara langsung mempercepat munculnya resistensi antimikroba adalah ....",
        options: [
          "vaksinasi rutin pada anak usia dini",
          "konsumsi antibiotik tanpa indikasi medis yang tepat dan tidak menghabiskan dosis yang diresepkan",
          "peningkatan fasilitas sanitasi dan air bersih di rumah sakit",
          "pengembangan antibiotik generasi baru oleh lembaga riset farmasi",
          "pemeriksaan laboratorium sebelum pemberian obat infeksi"
        ],
        answer: 1,
        explanation: "Kalimat pertama menyebutkan dua perilaku pemicu seleksi bakteri kebal obat: penggunaan antibiotik tanpa resep dan penghentian konsumsi sebelum dosis habis."
      },
      {
        id: "LBI-W1-29",
        topic: "Teks Soshum: Literasi Membaca Mendalam",
        stimulus: "Kebiasaan membaca teks pendek secara terfragmentasi di layar gawai melatih otak untuk memindai kata kunci secara cepat (<i>skimming</i>), tetapi secara perlahan melemahkan kapasitas <i>deep reading</i> atau membaca mendalam. Padahal, kemampuan <i>deep reading</i> sangat diperlukan untuk menganalisis argumen kompleks, membangun empati kognitif, serta mengevaluasi kesahihan informasi secara kritis.",
        question: "Implikasi dari menurunnya kapasitas <i>deep reading</i> pada masyarakat digital menurut teks adalah ....",
        options: [
          "meningkatnya kecepatan memahami buku filsafat dan jurnal ilmiah tebal",
          "melemahnya kemampuan menganalisis argumen kompleks dan mengevaluasi informasi secara kritis",
          "berkurangnya minat masyarakat menggunakan gawai pintar",
          "meningkatnya empati kognitif dalam diskusi publik daring",
          "hilangnya kebutuhan terhadap teknik pemindaian kata kunci"
        ],
        answer: 1,
        explanation: "Karena deep reading diperlukan untuk menganalisis argumen kompleks dan mengevaluasi kesahihan informasi, pelemahannya berimplikasi pada menurunnya kemampuan-kemampuan tersebut."
      },
      {
        id: "LBI-W1-30",
        topic: "Teks Sastra: Sudut Pandang & Suasana Batin",
        stimulus: "Aku berdiri mematung di peron stasiun yang mulai lengang, menggenggam tiket kepulangan yang tanggalnya sudah terlewat tiga hari. Di seberang rel, lampu-lampu kota berkedip dingin di balik tirai gerimis, seolah ikut menertawakan keraguanku untuk mengetuk pintu rumah masa kecil setelah sepuluh tahun memilih pergi tanpa pamit.",
        question: "Suasana batin tokoh 'Aku' yang tergambar melalui pilihan diksi dan citraan dalam kutipan tersebut adalah ....",
        options: [
          "kegembiraan meluap-luap menyambut pertemuan keluarga",
          "kebimbangan, rasa bersalah, dan keterasingan saat hendak pulang",
          "kemarahan dan dendam terhadap masa lalu di kampung halaman",
          "ketenangan batin setelah berhasil meraih kesuksesan di kota besar",
          "ketergesaan mengejar jadwal kereta terakhir menuju ibu kota"
        ],
        answer: 1,
        explanation: "Diksi 'mematung', 'tiket terlewat tiga hari', 'lampu berkedip dingin seolah menertawakan keraguanku', dan 'pergi tanpa pamit' menggambarkan kebimbangan mendalam dan rasa bersalah."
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
  target.bankSoal.LBI = bank;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = bank;
  }
})();
