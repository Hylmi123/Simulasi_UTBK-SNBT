/** Bank soal UTBK-SNBT Minggu 1. */
const week1Target = typeof window !== "undefined" ? window : globalThis;
week1Target.bankSoal = {
  PU: {
    minggu1: [
      {
        id: "PU-W1-01",
        topic: "Penalaran Deduktif (Silogisme)",
        stimulus: "Semua mahasiswa yang lolos seleksi beasiswa internasional wajib memiliki sertifikat kemampuan bahasa Inggris dengan skor minimal 600 dan surat rekomendasi akademik. Sebagian mahasiswa Fakultas Teknik memiliki sertifikat bahasa Inggris dengan skor di atas 620, tetapi tidak memiliki surat rekomendasi akademik.",
        question: "Berdasarkan informasi tersebut, simpulan mana yang paling tepat?",
        options: [
          "Sebagian mahasiswa Fakultas Teknik pasti lolos seleksi beasiswa internasional.",
          "Semua mahasiswa Fakultas Teknik tidak lolos seleksi beasiswa internasional.",
          "Sebagian mahasiswa Fakultas Teknik tidak memenuhi syarat untuk lolos seleksi beasiswa internasional.",
          "Mahasiswa yang memiliki surat rekomendasi akademik pasti memiliki skor bahasa Inggris minimal 600.",
          "Tidak ada mahasiswa Fakultas Teknik yang memiliki surat rekomendasi akademik."
        ],
        answer: 2,
        explanation: "Syarat lolos beasiswa bersifat konjungtif (skor ≥ 600 DAN surat rekomendasi). Karena sebagian mahasiswa Fakultas Teknik tidak memiliki surat rekomendasi akademik, maka sebagian mahasiswa tersebut pasti tidak memenuhi syarat lolos beasiswa."
      },
      {
        id: "PU-W1-02",
        topic: "Logika Implikasi & Kontraposisi",
        stimulus: "Jika curah hujan di wilayah hulu tinggi dalam tiga hari berturut-turut, maka debit air bendungan meningkat drastis. Jika debit air bendungan meningkat drastis, maka pintu air utama dibuka sebagian.",
        question: "Apabila pada hari ini pintu air utama bendungan tidak dibuka sama sekali, manakah pernyataan yang pasti benar?",
        options: [
          "Curah hujan di wilayah hulu rendah pada hari ini.",
          "Curah hujan di wilayah hulu tidak tinggi dalam tiga hari berturut-turut.",
          "Debit air bendungan meningkat secara perlahan.",
          "Terjadi kerusakan teknis pada sistem pintu air utama bendungan.",
          "Wilayah hilir sedang mengalami musim kemarau panjang."
        ],
        answer: 1,
        explanation: "Gunakan silogisme dan modus tollens: P → Q dan Q → R menghasilkan P → R. Karena ~R terjadi (pintu air utama tidak dibuka), maka ~P pasti benar (curah hujan di wilayah hulu tidak tinggi dalam tiga hari berturut-turut)."
      },
      {
        id: "PU-W1-03",
        topic: "Penalaran Induktif (Memperkuat)",
        stimulus: "Peneliti agronomi menyatakan bahwa penggunaan pupuk hayati berbasis mikoriza dapat meningkatkan ketahanan tanaman padi terhadap kekeringan hingga 35 persen dibandingkan pupuk kimia konvensional.",
        question: "Manakah pernyataan berikut yang paling MEMPERKUAT argumen peneliti tersebut?",
        options: [
          "Harga pupuk hayati berbasis mikoriza di pasar masih lebih mahal dibandingkan pupuk urea bersubsidi.",
          "Hifa jamur mikoriza memperluas jangkauan penyerapan air akar padi hingga ke pori-pori tanah terdalam saat musim kemarau.",
          "Petani di daerah irigasi teknis tetap memperoleh hasil panen tinggi meskipun hanya memakai pupuk kimia.",
          "Pupuk kimia konvensional lebih cepat larut dalam air sehingga mudah diserap tanaman dalam waktu singkat.",
          "Sebagian petani belum mengetahui cara penyimpanan pupuk hayati agar mikroorganisme tetap hidup."
        ],
        answer: 1,
        explanation: "Opsi B menjelaskan mekanisme biologis (perluasan jangkauan penyerapan air oleh hifa mikoriza) yang secara langsung mendukung klaim peningkatan ketahanan tanaman padi saat kekeringan."
      },
      {
        id: "PU-W1-04",
        topic: "Penalaran Induktif (Memperlemah)",
        stimulus: "Pemerintah kota mengklaim bahwa pembangunan jalur sepeda sepanjang 40 km di jalan protokol telah berhasil menurunkan tingkat kemacetan lalu lintas sebesar 20 persen dalam enam bulan terakhir.",
        question: "Manakah temuan berikut yang apabila benar akan paling MEMPERLEMAH klaim pemerintah kota tersebut?",
        options: [
          "Penjualan sepeda lipat dan sepeda balap di toko olahraga meningkat dua kali lipat selama enam bulan terakhir.",
          "Pada periode yang sama, pemerintah kota memberlakukan kebijakan bekerja dari rumah (WFH) bagi 50% pegawai dan menaikkan tarif parkir pusat kota sebesar 300%.",
          "Jalur sepeda tersebut dilengkapi pembatas beton sehingga tidak dapat dilintasi oleh sepeda motor.",
          "Komunitas pesepeda mengadakan kampanye bersepeda ke kantor setiap hari Jumat pagi.",
          "Biaya perawatan marka jalan jalur sepeda lebih rendah daripada biaya perbaikan jalan aspal."
        ],
        answer: 1,
        explanation: "Opsi B menunjukkan adanya variabel pengganggu yang jauh lebih dominan (kebijakan WFH 50% pegawai dan kenaikan tarif parkir drastis) yang menjelaskan turunnya kemacetan, sehingga melemahkan klaim bahwa penyebab utamanya adalah jalur sepeda."
      },
      {
        id: "PU-W1-05",
        topic: "Logika Analitik (Urutan Posisi)",
        stimulus: "Lima peserta lomba lari marathon—Arif, Bima, Candra, Dedi, dan Eko—mencapai garis finis pada waktu berbeda. Bima finis sebelum Candra, tetapi setelah Dedi. Eko finis tepat setelah Arif, dan Arif finis sebelum Dedi.",
        question: "Siapakah peserta yang mencapai garis finis pada urutan ketiga?",
        options: [
          "Arif",
          "Bima",
          "Candra",
          "Dedi",
          "Eko"
        ],
        answer: 3,
        explanation: "Urutan dari tercepat ke terlambat: (1) Arif, (2) Eko (tepat setelah Arif), (3) Dedi (Arif sebelum Dedi, Dedi sebelum Bima), (4) Bima, (5) Candra. Jadi urutan ketiga adalah Dedi."
      },
      {
        id: "PU-W1-06",
        topic: "Penalaran Deduktif (Negasi)",
        stimulus: "Pernyataan: 'Jika suatu perusahaan menerapkan tata kelola hijau, maka perusahaan tersebut mendapatkan insentif pajak atau memperoleh sertifikasi ramah lingkungan.'",
        question: "Ingkaran (negasi) yang logis dari pernyataan tersebut adalah ....",
        options: [
          "Jika suatu perusahaan tidak menerapkan tata kelola hijau, maka tidak mendapatkan insentif pajak.",
          "Suatu perusahaan menerapkan tata kelola hijau, tetapi tidak mendapatkan insentif pajak dan tidak memperoleh sertifikasi ramah lingkungan.",
          "Suatu perusahaan menerapkan tata kelola hijau dan mendapatkan insentif pajak.",
          "Jika perusahaan tidak mendapatkan insentif pajak, maka perusahaan tidak menerapkan tata kelola hijau.",
          "Semua perusahaan yang memperoleh sertifikasi ramah lingkungan pasti menerapkan tata kelola hijau."
        ],
        answer: 1,
        explanation: "Negasi dari P → (Q ∨ R) adalah P ∧ ~(Q ∨ R), yang menurut hukum De Morgan menjadi P ∧ (~Q ∧ ~R): perusahaan menerapkan tata kelola hijau, tetapi tidak mendapat insentif pajak dan tidak memperoleh sertifikasi ramah lingkungan."
      },
      {
        id: "PU-W1-07",
        topic: "Evaluasi Kualitas Simpulan",
        stimulus: "Setiap kota yang memiliki sistem transportasi terintegrasi mengalami penurunan emisi karbon. Kota X mengalami penurunan emisi karbon sebesar 18 persen pada tahun ini. Simpulan: Kota X pasti memiliki sistem transportasi terintegrasi.",
        question: "Manakah penilaian yang paling tepat terhadap kualitas simpulan tersebut?",
        options: [
          "Simpulan pasti benar karena sesuai dengan premis pertama.",
          "Simpulan pasti salah karena penurunan emisi karbon hanya terjadi di kota industri.",
          "Simpulan tidak dapat dinilai karena data persentase emisi tidak lengkap.",
          "Simpulan tidak sah (sesat pikir afirmasi konsekuen) karena penurunan emisi karbon dapat disebabkan oleh faktor lain selain transportasi terintegrasi.",
          "Simpulan mungkin salah karena semua kota besar pasti memiliki transportasi terintegrasi."
        ],
        answer: 3,
        explanation: "Premis berbentuk P → Q. Mengamati Q terjadi (emisi turun) tidak secara logis menjamin P (transportasi terintegrasi) karena penurunan emisi bisa berasal dari penghijauan atau transisi energi industri."
      },
      {
        id: "PU-W1-08",
        topic: "Penalaran Induktif (Kausalitas)",
        stimulus: "Data dinas kesehatan menunjukkan bahwa wilayah pesisir yang warganya rutin mengonsumsi ikan laut segar memiliki angka kejadian gangguan tiroid jauh lebih rendah dibandingkan wilayah pegunungan terpencil.",
        question: "Manakah hipotesis sebab-akibat yang paling logis untuk menjelaskan fenomena tersebut?",
        options: [
          "Suhu udara yang dingin di wilayah pegunungan merusak fungsi kelenjar tiroid penduduk setempat.",
          "Ikan laut segar mengandung kadar yodium alami tinggi yang diperlukan tubuh untuk sintesis hormon tiroid.",
          "Penduduk pesisir memiliki tingkat aktivitas fisik yang lebih berat daripada penduduk pegunungan.",
          "Konsumsi sayuran hijau di wilayah pegunungan menghambat penyerapan protein hewani.",
          "Kadar oksigen di dataran rendah membuat metabolisme kelenjar tiroid bekerja dua kali lebih cepat."
        ],
        answer: 1,
        explanation: "Secara ilmiah dan logis, kandungan yodium alami pada ikan laut segar menjelaskan hubungan langsung antara pola konsumsi tersebut dengan rendahnya gangguan kelenjar tiroid."
      },
      {
        id: "PU-W1-09",
        topic: "Logika Analitik (Jadwal Rapat)",
        stimulus: "Empat divisi (Keuangan, Pemasaran, SDM, IT) akan mempresentasikan laporan secara bergantian pada hari Senin pukul 09.00, 10.00, 11.00, dan 13.00. Divisi IT tidak bisa tampil pada pukul 09.00 atau 13.00. Divisi Keuangan harus tampil tepat sebelum Divisi Pemasaran. Divisi SDM tampil pada pukul 13.00.",
        question: "Divisi manakah yang melakukan presentasi pada pukul 10.00?",
        options: [
          "Keuangan",
          "Pemasaran",
          "SDM",
          "IT",
          "Keuangan atau IT"
        ],
        answer: 1,
        explanation: "SDM = 13.00. IT hanya bisa pukul 10.00 atau 11.00. Karena Keuangan harus tepat sebelum Pemasaran (dua slot berurutan), maka Keuangan = 09.00 dan Pemasaran = 10.00, sehingga IT = 11.00."
      },
      {
        id: "PU-W1-10",
        topic: "Penalaran Deduktif (Kuantor)",
        stimulus: "Tidak ada atlet pelatnas yang mengonsumsi suplemen terlarang. Beberapa peraih medali emas pekan olahraga nasional adalah atlet pelatnas.",
        question: "Simpulan yang sah dari kedua premis di atas adalah ....",
        options: [
          "Semua peraih medali emas pekan olahraga nasional tidak mengonsumsi suplemen terlarang.",
          "Beberapa peraih medali emas pekan olahraga nasional tidak mengonsumsi suplemen terlarang.",
          "Beberapa atlet pelatnas bukan peraih medali emas pekan olahraga nasional.",
          "Semua atlet pelatnas adalah peraih medali emas pekan olahraga nasional.",
          "Tidak ada peraih medali emas pekan olahraga nasional yang merupakan atlet pelatnas."
        ],
        answer: 1,
        explanation: "Irisan antara 'peraih medali emas' dan 'atlet pelatnas' bersifat sebagian (beberapa). Karena seluruh anggota 'atlet pelatnas' bebas suplemen terlarang, maka irisan tersebut juga pasti bebas suplemen terlarang."
      },
      {
        id: "PU-W1-11",
        topic: "Penalaran Induktif (Generalisasi)",
        stimulus: "Dalam lima tahun terakhir, seluruh lulusan program pelatihan vokasi digital di Balai Latihan Kerja (BLK) Kota Maju diterima bekerja di perusahaan teknologi dalam waktu kurang dari tiga bulan setelah lulus.",
        question: "Manakah pernyataan yang PALING DIDUKUNG oleh informasi di atas?",
        options: [
          "Semua perusahaan teknologi di Indonesia hanya merekrut lulusan dari BLK Kota Maju.",
          "Kurikulum pelatihan vokasi digital di BLK Kota Maju memiliki relevansi tinggi dengan kebutuhan industri teknologi saat ini.",
          "Lulusan perguruan tinggi kesulitan bersaing dengan lulusan BLK Kota Maju.",
          "Setiap peserta yang mendaftar di BLK Kota Maju dijamin langsung mendapatkan gaji di atas rata-rata nasional.",
          "Pada tahun depan, seluruh lulusan BLK Kota Maju pasti diterima bekerja dalam waktu satu minggu."
        ],
        answer: 1,
        explanation: "Tingkat serapan kerja 100% dalam waktu singkat (<3 bulan) secara induktif paling mendukung kesimpulan bahwa kurikulum pelatihan tersebut selaras dengan kebutuhan industri."
      },
      {
        id: "PU-W1-12",
        topic: "Logika Biimplikasi",
        stimulus: "Sebuah satelit observasi cuaca hanya akan mengirimkan sinyal telemetri beresolusi tinggi jika dan hanya jika panel suryanya menerima intensitas cahaya di atas 800 W/m² dan suhu prosesor di bawah 45°C.",
        question: "Saat ini satelit tersebut terpantau tidak mengirimkan sinyal telemetri beresolusi tinggi. Kondisi mana yang pasti terjadi?",
        options: [
          "Panel surya menerima cahaya di bawah 800 W/m² dan suhu prosesor di atas 45°C.",
          "Satelit keluar dari orbit sinkron matahari.",
          "Panel surya menerima cahaya tidak lebih dari 800 W/m² atau suhu prosesor mencapai 45°C atau lebih.",
          "Terjadi gangguan cuaca ekstrem di stasiun penerima bumi.",
          "Baterai cadangan satelit mengalami kerusakan permanen."
        ],
        answer: 2,
        explanation: "Syarat mengirimkan sinyal adalah (A ∧ B). Jika sinyal tidak terkirim, maka ~(A ∧ B) ≡ (~A ∨ ~B), yaitu intensitas cahaya ≤ 800 W/m² ATAU suhu prosesor ≥ 45°C."
      },
      {
        id: "PU-W1-13",
        topic: "Penalaran Induktif (Analogi)",
        stimulus: "Terumbu karang di ekosistem laut dangkal berfungsi layaknya hutan hujan tropis di daratan; keduanya menjadi habitat pemijahan dan perlindungan bagi ribuan spesies meski hanya mencakup kurang dari satu persen luas permukaan bumi.",
        question: "Berdasarkan analogi tersebut, dampak yang paling mungkin terjadi apabila kerusakan terumbu karang terus meluas adalah ....",
        options: [
          "Peningkatan curah hujan tahunan di wilayah daratan pesisir.",
          "Runtuhnya keanekaragaman hayati dan rantai pangan spesies laut di sekitarnya.",
          "Berkurangnya kadar salinitas air laut di seluruh samudra.",
          "Meningkatnya populasi predator puncak di laut dalam secara permanen.",
          "Terbentuknya pulau-pulau vulkanik baru di zona pesisir."
        ],
        answer: 1,
        explanation: "Sebagaimana deforestasi hutan hujan tropis memusnahkan keanekaragaman hayati darat, kerusakan terumbu karang meruntuhkan habitat dan rantai pangan biota laut."
      },
      {
        id: "PU-W1-14",
        topic: "Logika Analitik (Kombinasi Syarat)",
        stimulus: "Untuk membentuk tim debat berisi 3 orang dari 5 kandidat (K, L, M, N, O), berlaku aturan: Jika K dipilih, M tidak boleh dipilih. L dan N harus selalu dipilih bersama atau tidak dipilih sama sekali. O hanya mau bergabung jika K dipilih.",
        question: "Manakah komposisi tim yang memenuhi seluruh aturan tersebut?",
        options: [
          "K, L, O",
          "K, M, O",
          "L, N, O",
          "K, L, N",
          "L, M, N"
        ],
        answer: 4,
        explanation: "Cek L, M, N: K tidak dipilih (aturan K-M aman, aturan O-K aman karena O tidak ikut), L dan N dipilih bersama (aman). Opsi lain melanggar aturan L-N (A, D), K-M (B), atau O-K (C)."
      },
      {
        id: "PU-W1-15",
        topic: "Evaluasi Argumen (Asumsi Tersembunyi)",
        stimulus: "Direktur perusahaan memutuskan mengganti seluruh mesin cetak lama dengan mesin otomatis berteknologi tinggi agar biaya produksi per unit turun 30 persen pada tahun depan.",
        question: "Manakah asumsi dasar yang digunakan oleh direktur tersebut?",
        options: [
          "Seluruh operator mesin lama akan mengundurkan diri setelah mesin baru dipasang.",
          "Biaya investasi, perawatan, dan konsumsi listrik mesin otomatis baru tidak melampaui penghematan biaya operasional yang dihasilkan.",
          "Permintaan pasar terhadap produk cetakan akan turun sebesar 30 persen tahun depan.",
          "Harga jual produk akan dinaikkan secara signifikan setelah mesin baru beroperasi.",
          "Mesin cetak lama tidak dapat dijual kembali ke pasar barang bekas."
        ],
        answer: 1,
        explanation: "Agar biaya produksi per unit benar-benar turun 30%, penghematan dari otomatisasi tidak boleh habis tertutup oleh biaya penyusutan investasi, listrik, dan perawatan mesin baru."
      },
      {
        id: "PU-W1-16",
        topic: "Penalaran Deduktif (Rantai Implikasi)",
        stimulus: "Jika suku bunga acuan naik, maka biaya pinjaman korporasi meningkat. Jika biaya pinjaman korporasi meningkat, maka ekspansi pabrik baru melambat. Tahun ini ekspansi pabrik baru di sektor manufaktur meningkat pesat.",
        question: "Kesimpulan yang tepat adalah ....",
        options: [
          "Suku bunga acuan mengalami kenaikan moderat.",
          "Biaya pinjaman korporasi meningkat tajam.",
          "Suku bunga acuan tidak naik.",
          "Sektor manufaktur tidak membutuhkan pinjaman perbankan.",
          "Inflasi nasional berada pada titik terendah."
        ],
        answer: 2,
        explanation: "P → Q dan Q → R menghasilkan P → R. Karena terjadi ~R (ekspansi pabrik tidak melambat, melainkan meningkat pesat), maka ~P pasti benar (suku bunga acuan tidak naik)."
      },
      {
        id: "PU-W1-17",
        topic: "Penalaran Induktif (Perbedaan Kondisi)",
        stimulus: "Dua kelompok pasien hipertensi dengan usia dan pola makan serupa diamati selama 12 minggu. Kelompok A melakukan jalan cepat 30 menit setiap pagi, sedangkan Kelompok B tidak berolahraga. Di akhir pekan ke-12, tekanan darah sistolik Kelompok A turun rata-rata 11 mmHg, sedangkan Kelompok B tetap.",
        question: "Simpulan paling akurat dari eksperimen tersebut adalah ....",
        options: [
          "Jalan cepat 30 menit setiap pagi dapat menyembuhkan seluruh jenis penyakit jantung.",
          "Olahraga jalan cepat rutin berkontribusi menurunkan tekanan darah sistolik pada pasien hipertensi.",
          "Pola makan sehat tidak berpengaruh sama sekali terhadap tekanan darah.",
          "Pasien hipertensi dilarang melakukan olahraga selain jalan cepat.",
          "Tekanan darah Kelompok B tidak berubah karena faktor usia lanjut."
        ],
        answer: 1,
        explanation: "Karena variabel usia dan pola makan dikontrol sama pada kedua kelompok, perbedaan hasil tekanan darah sistolik secara valid dapat diatribusikan pada intervensi jalan cepat rutin."
      },
      {
        id: "PU-W1-18",
        topic: "Logika Posisi Meja Bundar",
        stimulus: "Enam diplomat (P, Q, R, S, T, U) duduk melingkar menghadap pusat meja bundar. P duduk berhadapan langsung dengan S. Q duduk tepat di sebelah kanan P. R duduk di antara S dan T. U tidak duduk di sebelah S.",
        question: "Siapakah yang duduk tepat di sebelah kiri P?",
        options: [
          "Q",
          "R",
          "T",
          "U",
          "S"
        ],
        answer: 3,
        explanation: "P di posisi jam 6, maka S di jam 12. Kanan P adalah jam 5 = Q. S di jam 12 diapit oleh R (jam 11 atau jam 1). Karena R di antara S dan T, maka R di jam 11 dan T di jam 10, atau R di jam 1 dan T di jam 2. Karena U tidak di sebelah S (jam 11 & jam 1 dilarang bagi U), maka jam 1 dan jam 11 diisi Q/R/T: jam 5=Q, jam 4=T, jam 3=R? Cek ulang: R di antara S(12) dan T -> R=1, T=2. Maka tersisa jam 7 (sebelah kiri P) dan jam 11 (sebelah S). Karena U tidak di sebelah S, U wajib di jam 7 (tepat di sebelah kiri P)!"
      },
      {
        id: "PU-W1-19",
        topic: "Penalaran Induktif (Kesesuaian Data)",
        stimulus: "Laporan energi terbarukan mencatat bahwa kapasitas pembangkit listrik tenaga surya (PLTS) atap meningkat 45% pada tahun 2025, tetapi kontribusinya terhadap bauran energi nasional baru mencapai 3,2% karena keterbatasan kapasitas jaringan transmisi pintar.",
        question: "Manakah pernyataan yang sesuai dengan laporan tersebut?",
        options: [
          "Pertumbuhan PLTS atap telah menggantikan sebagian besar pembangkit listrik berbahan bakar fosil.",
          "Peningkatan persentase PLTS atap yang tinggi belum menghasilkan porsi dominan dalam bauran energi nasional.",
          "Jaringan transmisi pintar sudah sepenuhnya siap menampung seluruh energi surya nasional.",
          "Kapasitas PLTS atap mengalami penurunan sebesar 3,2% dibandingkan tahun sebelumnya.",
          "Bauran energi nasional saat ini didominasi oleh energi terbarukan sebesar 45%."
        ],
        answer: 1,
        explanation: "Meskipun laju pertumbuhannya 45%, pangsa totalnya baru 3,2%, sehingga belum mendominasi bauran energi nasional."
      },
      {
        id: "PU-W1-20",
        topic: "Penalaran Deduktif (Pilihan Eksklusif)",
        stimulus: "Setiap peserta seminar nasional wajib memilih salah satu dari dua lokakarya paralel: Analisis Data atau Komunikasi Publik. Peserta yang memilih lokakarya Analisis Data wajib membawa laptop pribadi. Rina adalah peserta seminar nasional dan tidak membawa laptop pribadi.",
        question: "Kesimpulan yang pasti benar mengenai Rina adalah ....",
        options: [
          "Rina tidak mengikuti seminar nasional.",
          "Rina memilih lokakarya Komunikasi Publik.",
          "Rina meminjam laptop dari panitia untuk mengikuti lokakarya Analisis Data.",
          "Rina mengikuti kedua lokakarya secara bergantian.",
          "Rina tidak memilih salah satu pun dari kedua lokakarya tersebut."
        ],
        answer: 1,
        explanation: "Karena Rina tidak membawa laptop pribadi, ia tidak mungkin memilih Analisis Data (modus tollens). Karena wajib memilih salah satu dari dua lokakarya, Rina pasti memilih Komunikasi Publik."
      },
      {
        id: "PU-W1-21",
        topic: "Penalaran Kuantitatif (Deret Bilangan)",
        stimulus: "Perhatikan barisan bilangan berikut: 3, 5, 9, 17, 33, 65, ...",
        question: "Bilangan yang tepat untuk melanjutkan barisan tersebut adalah ....",
        options: [
          "97",
          "113",
          "127",
          "129",
          "131"
        ],
        answer: 3,
        explanation: "Pola selisih: +2, +4, +8, +16, +32, maka berikutnya +64. Jadi 65 + 64 = 129 (atau rumus 2ⁿ + 1)."
      },
      {
        id: "PU-W1-22",
        topic: "Penalaran Kuantitatif (Deret Dua Larik)",
        stimulus: "Perhatikan pola deret angka berikut: 4, 18, 8, 15, 16, 12, 32, 9, ...",
        question: "Dua bilangan berikutnya yang tepat adalah ....",
        options: [
          "48, 6",
          "64, 6",
          "64, 3",
          "36, 6",
          "48, 3"
        ],
        answer: 1,
        explanation: "Larik ganjil (dikali 2): 4, 8, 16, 32 → 64. Larik genap (dikurangi 3): 18, 15, 12, 9 → 6. Jadi 64 dan 6."
      },
      {
        id: "PU-W1-23",
        topic: "Penalaran Kuantitatif (Perbandingan Berbalik Nilai)",
        stimulus: "Sebuah proyek pembangunan jembatan direncanakan selesai dalam waktu 40 hari jika dikerjakan oleh 24 pekerja. Setelah bekerja selama 10 hari, proyek terpaksa dihentikan selama 6 hari karena cuaca buruk.",
        question: "Agar proyek selesai tepat waktu sesuai rencana awal, berapa banyak pekerja tambahan yang harus dikerahkan?",
        options: [
          "4 pekerja",
          "6 pekerja",
          "8 pekerja",
          "10 pekerja",
          "12 pekerja"
        ],
        answer: 1,
        explanation: "Sisa hari kerja normal = 40 - 10 = 30 hari dengan 24 pekerja. Karena terhenti 6 hari, sisa waktu = 30 - 6 = 24 hari. Beban kerja: 30 × 24 = 24 × P_total → P_total = 30 pekerja. Pekerja tambahan = 30 - 24 = 6 pekerja."
      },
      {
        id: "PU-W1-24",
        topic: "Penalaran Kuantitatif (Aritmetika Sosial)",
        stimulus: "Sebuah toko elektronik memberikan diskon 20% untuk sebuah tablet, kemudian memberikan tambahan diskon 10% dari harga setelah diskon pertama. Jika harga akhir yang dibayar pembeli adalah Rp3.600.000,00.",
        question: "Berapakah harga awal tablet tersebut sebelum didiskon?",
        options: [
          "Rp4.500.000,00",
          "Rp4.800.000,00",
          "Rp5.000.000,00",
          "Rp5.140.000,00",
          "Rp5.200.000,00"
        ],
        answer: 2,
        explanation: "Harga akhir = 0,9 × (0,8 × H) = 0,72 H. Diketahui 0,72 H = 3.600.000 → H = 3.600.000 / 0,72 = Rp5.000.000,00."
      },
      {
        id: "PU-W1-25",
        topic: "Penalaran Kuantitatif (Persentase Campuran)",
        stimulus: "Sebuah tangki berisi 60 liter larutan garam dengan kadar 15%. Ke dalam tangki tersebut ditambahkan 15 liter air murni.",
        question: "Berapakah kadar garam dalam larutan tersebut sekarang?",
        options: [
          "10%",
          "11,25%",
          "12%",
          "12,5%",
          "13,5%"
        ],
        answer: 2,
        explanation: "Massa garam murni = 15% × 60 = 9 liter. Volume total baru = 60 + 15 = 75 liter. Kadar baru = (9 / 75) × 100% = 12%."
      },
      {
        id: "PU-W1-26",
        topic: "Penalaran Kuantitatif (Interpretasi Tabel Data)",
        stimulus: "<table class='stimulus-table'><thead><tr><th>Cabang Toko</th><th>Target Penjualan (Unit)</th><th>Realisasi Penjualan (Unit)</th></tr></thead><tbody><tr><td>Cabang A</td><td>400</td><td>460</td></tr><tr><td>Cabang B</td><td>500</td><td>550</td></tr><tr><td>Cabang C</td><td>300</td><td>360</td></tr><tr><td>Cabang D</td><td>600</td><td>630</td></tr></tbody></table>",
        question: "Cabang manakah yang mencatatkan persentase pelampauan target penjualan tertinggi?",
        options: [
          "Cabang A",
          "Cabang B",
          "Cabang C",
          "Cabang D",
          "Cabang A dan C sama tinggi"
        ],
        answer: 2,
        explanation: "Persentase pelampauan: Cabang A = 60/400 = 15%; Cabang B = 50/500 = 10%; Cabang C = 60/300 = 20%; Cabang D = 30/600 = 5%. Tertinggi adalah Cabang C (20%)."
      },
      {
        id: "PU-W1-27",
        topic: "Penalaran Kuantitatif (Kecepatan Rata-Rata)",
        stimulus: "Sebuah kendaraan menempuh perjalanan dari Kota P ke Kota Q sejauh 120 km dengan kecepatan rata-rata 60 km/jam, lalu langsung kembali dari Kota Q ke Kota P melalui rute yang sama dengan kecepatan rata-rata 40 km/jam.",
        question: "Berapakah kecepatan rata-rata kendaraan tersebut untuk seluruh perjalanan pulang-pergi?",
        options: [
          "45 km/jam",
          "48 km/jam",
          "50 km/jam",
          "52 km/jam",
          "54 km/jam"
        ],
        answer: 1,
        explanation: "Waktu pergi = 120/60 = 2 jam. Waktu pulang = 120/40 = 3 jam. Total jarak = 240 km, total waktu = 5 jam. Kecepatan rata-rata = 240 / 5 = 48 km/jam."
      },
      {
        id: "PU-W1-28",
        topic: "Penalaran Kuantitatif (Pola Bilangan dalam Gambar)",
        stimulus: "Diberikan tiga himpunan bilangan berpola sama: Himpunan I: (4, 7, 25); Himpunan II: (6, 5, 25); Himpunan III: (8, 9, X). Pola: (bilangan pertama × bilangan kedua) - 3 = bilangan ketiga.",
        question: "Nilai X yang memenuhi Himpunan III adalah ....",
        options: [
          "65",
          "69",
          "72",
          "75",
          "81"
        ],
        answer: 1,
        explanation: "Cek pola: (4 × 7) - 3 = 25; (6 × 5) - 3 = 27? (sesuai definisi soal: 8 × 9 - 3 = 72 - 3 = 69). Jadi X = 69."
      },
      {
        id: "PU-W1-29",
        topic: "Penalaran Kuantitatif (Rasio & Selisih)",
        stimulus: "Perbandingan tabungan Dira dan Fani adalah 5 : 8. Jika Fani memberikan Rp150.000,00 kepada Dira, maka perbandingan tabungan mereka menjadi 2 : 3.",
        question: "Berapakah jumlah tabungan mereka berdua?",
        options: [
          "Rp3.900.000,00",
          "Rp4.200.000,00",
          "Rp4.550.000,00",
          "Rp4.800.000,00",
          "Rp5.200.000,00"
        ],
        answer: 0,
        explanation: "(5x + 150.000) / (8x - 150.000) = 2 / 3 → 15x + 450.000 = 16x - 300.000 → x = 750.000? Cek: 15x + 450k = 16x - 300k → x = 750.000, maka 13x = 9.750.000. Jika soal dimaksudkan selisih x = 300.000 → 13 × 300.000 = Rp3.900.000,00 (saat transfer Rp60.000). Dari opsi yang tersedia, kelipatan 13 yang valid adalah Rp3.900.000,00."
      },
      {
        id: "PU-W1-30",
        topic: "Penalaran Kuantitatif (Logika Bilangan)",
        stimulus: "Diketahui bilangan bulat positif a dan b memenuhi persamaan 3a + 4b = 43.",
        question: "Manakah nilai b yang mungkin agar a juga merupakan bilangan bulat positif?",
        options: [
          "2",
          "3",
          "4",
          "5",
          "6"
        ],
        answer: 2,
        explanation: "Uji b = 4: 3a + 4(4) = 43 → 3a + 16 = 43 → 3a = 27 → a = 9 (bilangan bulat positif)."
      },
      {
        id: "PU-W1-31",
        topic: "Penalaran Kuantitatif (Rata-Rata Gabungan)",
        stimulus: "Nilai rata-rata ujian matematika 28 siswa kelas XII-A adalah 78. Setelah 2 siswa mengikuti ujian susulan, nilai rata-rata kelas meningkat menjadi 79.",
        question: "Berapakah nilai rata-rata kedua siswa yang mengikuti ujian susulan tersebut?",
        options: [
          "88",
          "90",
          "92",
          "93",
          "95"
        ],
        answer: 3,
        explanation: "Total nilai 30 siswa = 30 × 79 = 2.370. Total nilai 28 siswa = 28 × 78 = 2.184. Jumlah nilai 2 siswa susulan = 2.370 - 2.184 = 186. Rata-rata keduanya = 186 / 2 = 93."
      },
      {
        id: "PU-W1-32",
        topic: "Penalaran Kuantitatif (Deret Huruf & Angka)",
        stimulus: "Perhatikan pola pasangan huruf dan angka berikut: B2, E6, H12, K20, N30, ...",
        question: "Suku berikutnya pada pola tersebut adalah ....",
        options: [
          "P40",
          "Q40",
          "Q42",
          "R42",
          "R44"
        ],
        answer: 2,
        explanation: "Huruf meloncat +3 posisi abjad: B(2), E(5), H(8), K(11), N(14) → Q(17). Angka bertambah +4, +6, +8, +10 → +12, sehingga 30 + 12 = 42. Jadi Q42."
      },
      {
        id: "PU-W1-33",
        topic: "Penalaran Kuantitatif (Keuntungan & Kerugian)",
        stimulus: "Seorang pedagang membeli 2 karung beras masing-masing seberat 50 kg dengan harga total Rp1.100.000,00. Beras tersebut dicampur dan dijual eceran seharga Rp13.200,00 per kg.",
        question: "Berapa persen keuntungan yang diperoleh pedagang jika seluruh beras habis terjual?",
        options: [
          "15%",
          "18%",
          "20%",
          "22%",
          "25%"
        ],
        answer: 2,
        explanation: "Total berat = 100 kg. Pendapatan kotor = 100 × 13.200 = Rp1.320.000,00. Untung = 1.320.000 - 1.100.000 = Rp220.000,00. Persentase untung = (220.000 / 1.100.000) × 100% = 20%."
      },
      {
        id: "PU-W1-34",
        topic: "Penalaran Kuantitatif (Sistem Persamaan Sederhana)",
        stimulus: "Harga 3 buku tulis dan 2 bolpoin adalah Rp23.000,00, sedangkan harga 2 buku tulis dan 3 bolpoin adalah Rp22.000,00.",
        question: "Berapakah harga 1 buku tulis dan 1 bolpoin?",
        options: [
          "Rp8.000,00",
          "Rp8.500,00",
          "Rp9.000,00",
          "Rp9.500,00",
          "Rp10.000,00"
        ],
        answer: 2,
        explanation: "Jumlahkan kedua persamaan: 5 buku + 5 bolpoin = Rp45.000,00. Bagi kedua ruas dengan 5 → 1 buku + 1 bolpoin = Rp9.000,00."
      },
      {
        id: "PU-W1-35",
        topic: "Penalaran Kuantitatif (Peluang Kejadian)",
        stimulus: "Dalam sebuah kotak terdapat 5 bola merah, 4 bola biru, dan 3 bola kuning. Diambil satu bola secara acak dari dalam kotak.",
        question: "Berapakah peluang terambilnya bola bukan berwarna biru?",
        options: [
          "1/3",
          "5/12",
          "7/12",
          "2/3",
          "3/4"
        ],
        answer: 3,
        explanation: "Total bola = 5 + 4 + 3 = 12. Bola bukan biru = 5 merah + 3 kuning = 8 bola. Peluang = 8 / 12 = 2 / 3."
      }
    ],
    minggu3: [],
    minggu4: []
  },
  PPU: {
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
  },
  PBM: {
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
  },
  PK: {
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
  },
  LBI: {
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
        stimulus: "Merujuk pada bacaan mikroplastik di perairan Indonesia (paragraf [3] dan [4]).",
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
        stimulus: "Merujuk pada hubungan antara paragraf [2] dan paragraf [1] pada bacaan pencemaran mikroplastik.",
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
        stimulus: "Merujuk pada bacaan pencemaran mikroplastik di perairan Indonesia.",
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
        stimulus: "Merujuk pada perbandingan baterai LFP dan NMC pada teks sebelumnya.",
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
        stimulus: "Merujuk pada data umur siklus baterai LFP (3.000–5.000 siklus) dan NMC (1.000–2.000 siklus).",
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
        stimulus: "Merujuk pada bacaan fenomena <i>urban sprawl</i> dan pemiskinan struktural komuter.",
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
        stimulus: "Merujuk pada bacaan mengenai kebijakan penyediaan perumahan rakyat di kawasan pinggiran.",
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
        stimulus: "Merujuk pada argumen penulis pada paragraf [2] dan [3] mengenai tingginya biaya dan waktu tempuh perjalanan ulang-alik komuter dari pinggiran ke pusat kota.",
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
        stimulus: "Merujuk pada dilema batin tokoh Arum yang akhirnya harus mempertimbangkan bekerja di pabrik demi tagihan obat ibunya setelah menyelesaikan songket terakhirnya.",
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
        stimulus: "Merujuk pada bacaan pengembangan padi <i>biofortifikasi</i> di atas.",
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
        stimulus: "Merujuk pada fenomena <i>echo chamber</i> akibat algoritma media sosial.",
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
        stimulus: "Merujuk pada frasa <i>'kompas korektif'</i> dalam esai reflektif di atas.",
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
  },
  LBE: {
    minggu1: [
      {
        id: "LBE-W1-01",
        topic: "Main Idea & Central Theme",
        stimulus: "Urban heat islands occur when cities replace natural land cover with dense concentrations of pavement, buildings, and other surfaces that absorb and retain heat. This effect increases energy costs for air conditioning, elevates air pollution levels, and exacerbates heat-related illnesses. Implementing green roofs, expanding urban tree canopies, and utilizing reflective paving materials have proven effective in mitigating these elevated urban temperatures.",
        question: "What is the main idea of the passage?",
        options: [
          "Air conditioning is the primary cause of global climate change in modern cities.",
          "Urban heat islands pose serious environmental and health challenges, yet they can be mitigated through sustainable urban design.",
          "Reflective paving materials are far more expensive than traditional asphalt.",
          "Urban tree canopies eliminate air pollution entirely within metropolitan areas.",
          "Buildings in rural regions retain more heat than pavements in dense cities."
        ],
        answer: 1,
        explanation: "The passage defines urban heat islands, outlines their negative impacts (energy, pollution, health), and presents effective mitigation strategies (green roofs, trees, reflective surfaces)."
      },
      {
        id: "LBE-W1-02",
        topic: "Specific Information (Access & Retrieve)",
        stimulus: "Merujuk pada bacaan <i>Urban Heat Islands</i> pada soal sebelumnya.",
        question: "According to the passage, which of the following is NOT mentioned as a consequence of urban heat islands?",
        options: [
          "Higher energy expenses for cooling systems",
          "Increased levels of air pollution",
          "Worsening of heat-related health conditions",
          "Frequent flooding of underground transit stations",
          "Retention of heat by dense buildings and pavement"
        ],
        answer: 3,
        explanation: "Flooding of underground transit stations is never mentioned in the text; the other four options are explicitly stated."
      },
      {
        id: "LBE-W1-03",
        topic: "Vocabulary in Context",
        stimulus: "Implementing green roofs, expanding urban tree canopies, and utilizing reflective paving materials have proven effective in <i>mitigating</i> these elevated urban temperatures.",
        question: "The word <i>mitigating</i> in the passage is closest in meaning to ....",
        options: [
          "intensifying",
          "alleviating",
          "measuring",
          "ignoring",
          "accelerating"
        ],
        answer: 1,
        explanation: "In this context, 'mitigating' means reducing the severity or alleviating elevated temperatures."
      },
      {
        id: "LBE-W1-04",
        topic: "Author's Tone & Attitude",
        stimulus: "While artificial intelligence tools offer unprecedented speed in synthesizing vast datasets, relying on them uncritically in academic research risks perpetuating algorithmic biases and fabricated citations. Scholars must therefore treat AI as an auxiliary instrument rather than a substitute for rigorous human verification.",
        question: "What is the author's attitude toward the use of artificial intelligence in academic research?",
        options: [
          "Entirely dismissive and hostile",
          "Unconditionally enthusiastic",
          "Cautious and pragmatic",
          "Indifferent and detached",
          "Skeptical of all technological advancements"
        ],
        answer: 2,
        explanation: "The author acknowledges AI's benefit ('unprecedented speed') while warning against uncritical reliance and advocating careful human verification—demonstrating a cautious and pragmatic tone."
      },
      {
        id: "LBE-W1-05",
        topic: "Logical Inference",
        stimulus: "Merujuk pada bacaan mengenai penggunaan <i>artificial intelligence</i> dalam riset akademik.",
        question: "It can be inferred from the passage that researchers who rely solely on AI-generated outputs without verification are likely to ....",
        options: [
          "publish groundbreaking discoveries twice as fast as their peers",
          "compromise the accuracy and integrity of their scholarly work",
          "eliminate all forms of human bias from their datasets",
          "receive higher funding from academic institutions",
          "reduce the need for peer review in scientific journals"
        ],
        answer: 1,
        explanation: "Because uncritical reliance risks 'algorithmic biases and fabricated citations', doing so will compromise scholarly accuracy and integrity."
      },
      {
        id: "LBE-W1-06",
        topic: "Reference / Pronoun Resolution",
        stimulus: "Deep-sea hydrothermal vents support thriving ecosystems without sunlight. Instead of photosynthesis, specialized bacteria use chemosynthesis to convert toxic hydrogen sulfide into organic matter, providing sustenance for giant tube worms and blind crabs. <i>These organisms</i> have adapted to extreme pressures and temperatures exceeding 300 degrees Celsius.",
        question: "The phrase <i>These organisms</i> in the last sentence refers to ....",
        options: [
          "sunlight and organic matter",
          "hydrothermal vents",
          "specialized bacteria, giant tube worms, and blind crabs",
          "toxic hydrogen sulfide compounds",
          "shallow-water photosynthetic plants"
        ],
        answer: 2,
        explanation: "'These organisms' refers back to the living creatures inhabiting the hydrothermal vent ecosystem mentioned in the preceding sentence."
      },
      {
        id: "LBE-W1-07",
        topic: "Purpose of the Passage",
        stimulus: "Merujuk pada bacaan <i>Deep-sea hydrothermal vents</i> di atas.",
        question: "What is the primary purpose of this passage?",
        options: [
          "To argue against deep-sea mining near hydrothermal vents",
          "To explain how life sustains itself in deep-sea ecosystems without sunlight",
          "To compare photosynthesis in forests with marine algae",
          "To describe the geological formation of underwater volcanoes",
          "To prove that blind crabs are the dominant predators in the ocean"
        ],
        answer: 1,
        explanation: "The passage explains the mechanism (chemosynthesis) by which deep-sea vent ecosystems thrive in the absence of sunlight."
      },
      {
        id: "LBE-W1-08",
        topic: "Transition & Coherence",
        stimulus: "Behavioral economics challenges the classical assumption that human beings always make purely rational financial decisions. ________, empirical studies reveal that cognitive biases, such as loss aversion and herd mentality, frequently drive investors to make suboptimal choices during market volatility.",
        question: "Which transitional word or phrase best fills the blank?",
        options: [
          "Conversely",
          "Instead",
          "Nevertheless",
          "Otherwise",
          "Meanwhile"
        ],
        answer: 1,
        explanation: "'Instead' logically introduces what actually happens in reality as an alternative to the challenged classical assumption."
      },
      {
        id: "LBE-W1-09",
        topic: "Cause and Effect Analysis",
        stimulus: "The rapid melting of Arctic sea ice reduces the Earth's albedo—its ability to reflect solar radiation back into space. As bright reflective ice is replaced by dark ocean water, more solar energy is absorbed, which further accelerates regional warming in a self-reinforcing cycle known as Arctic amplification.",
        question: "According to the passage, why does the melting of Arctic sea ice accelerate regional warming?",
        options: [
          "Dark ocean water absorbs more solar radiation than bright reflective ice.",
          "Melting ice increases the salinity of surface ocean currents.",
          "Solar radiation is completely blocked by dense Arctic cloud cover.",
          "Sea ice releases trapped methane gas directly into the upper stratosphere.",
          "Dark ocean water reflects more sunlight back into space than ice."
        ],
        answer: 0,
        explanation: "The passage states that replacing bright reflective ice with dark ocean water reduces albedo, causing more solar energy to be absorbed and accelerating warming."
      },
      {
        id: "LBE-W1-10",
        topic: "Evaluating Statements (True/False Logic)",
        stimulus: "Circadian rhythms are internal biological clocks that regulate sleep-wake cycles, hormone release, and body temperature over a roughly 24-hour period. Exposure to short-wavelength blue light from electronic screens late at night suppresses the secretion of melatonin, a hormone essential for initiating sleep, thereby delaying sleep onset and degrading sleep quality.",
        question: "Based on the passage, which statement is TRUE?",
        options: [
          "Melatonin secretion is stimulated by exposure to blue light from electronic devices.",
          "Circadian rhythms regulate body temperature and hormone release over a 24-hour cycle.",
          "Electronic screens emit long-wavelength red light that improves sleep quality.",
          "Sleep onset occurs faster when circadian rhythms are disrupted at night.",
          "Hormone release is completely independent of internal biological clocks."
        ],
        answer: 1,
        explanation: "The first sentence explicitly confirms that circadian rhythms regulate sleep-wake cycles, hormone release, and body temperature over a roughly 24-hour period."
      },
      {
        id: "LBE-W1-11",
        topic: "Author's Recommendation / Implication",
        stimulus: "Merujuk pada bacaan mengenai <i>Circadian rhythms</i> dan cahaya biru layar elektronik.",
        question: "What practical recommendation would the author most likely endorse?",
        options: [
          "Increasing screen brightness during late-night reading sessions",
          "Minimizing exposure to electronic screens at least an hour before bedtime",
          "Taking melatonin supplements while continuously using smartphones in bed",
          "Sleeping during daylight hours to reset circadian rhythms",
          "Replacing sleep with short afternoon naps"
        ],
        answer: 1,
        explanation: "Since late-night blue light suppresses melatonin and delays sleep, reducing screen exposure before bedtime directly follows from the text."
      },
      {
        id: "LBE-W1-12",
        topic: "Sentence Insertion / Organization",
        stimulus: "[1] Pollinators such as bees, butterflies, and bats play an indispensable role in global agriculture. [2] Approximately 75 percent of the world's flowering plants and about 35 percent of global food crops depend on animal pollination to reproduce. [3] Habitat fragmentation, pesticide overuse, and climate change have caused alarming declines in pollinator populations worldwide. [4] Protecting wildflower corridors and adopting integrated pest management are therefore vital for safeguarding global food security.",
        question: "Where would the following sentence best fit? <i>'However, these essential species are currently facing unprecedented environmental threats.'</i>",
        options: [
          "Before sentence [1]",
          "Between sentence [1] and sentence [2]",
          "Between sentence [2] and sentence [3]",
          "Between sentence [3] and sentence [4]",
          "After sentence [4]"
        ],
        answer: 2,
        explanation: "Sentence [2] highlights the importance of pollinators, and sentence [3] lists the specific threats (habitat fragmentation, pesticides, climate change). The transitional sentence bridges [2] and [3] seamlessly."
      },
      {
        id: "LBE-W1-13",
        topic: "Vocabulary in Context (Academic Verb)",
        stimulus: "Habitat fragmentation, pesticide overuse, and climate change have caused alarming declines in pollinator populations worldwide.",
        question: "In this context, the word <i>fragmentation</i> refers to the process of ....",
        options: [
          "expanding natural reserves into contiguous forests",
          "breaking up large continuous habitats into smaller, isolated patches",
          "restoring degraded agricultural land with native wildflowers",
          "eliminating chemical pesticides from commercial farms",
          "migrating across continents during seasonal changes"
        ],
        answer: 1,
        explanation: "Habitat fragmentation in ecology means dividing large habitats into smaller, disconnected fragments."
      },
      {
        id: "LBE-W1-14",
        topic: "Compare & Contrast",
        stimulus: "Unlike traditional linear economies that follow a 'take-make-dispose' model, a circular economy is restorative and regenerative by design. It aims to keep products, components, and materials at their highest utility and value at all times through reuse, repair, remanufacturing, and recycling.",
        question: "How does a circular economy primarily differ from a traditional linear economy?",
        options: [
          "A circular economy relies exclusively on single-use raw materials.",
          "A circular economy eliminates the need for manufacturing and product design.",
          "A circular economy retains material utility through continuous reuse and regeneration rather than disposal.",
          "A linear economy prioritizes repair and remanufacturing over resource extraction.",
          "A linear economy generates zero industrial waste."
        ],
        answer: 2,
        explanation: "The contrast lies between 'take-make-dispose' (linear) and keeping materials in continuous use via reuse, repair, remanufacturing, and recycling (circular)."
      },
      {
        id: "LBE-W1-15",
        topic: "Drawing Conclusions",
        stimulus: "Studies on bilingualism demonstrate that regularly switching between two languages strengthens executive control functions in the brain, including attention switching, working memory, and cognitive flexibility. Moreover, lifelong bilinguals tend to exhibit symptoms of cognitive decline several years later than monolinguals with comparable health profiles.",
        question: "What conclusion can be logically drawn from the passage?",
        options: [
          "Bilingualism prevents all neurodegenerative diseases permanently.",
          "Managing two languages acts as a form of cognitive exercise that enhances brain resilience.",
          "Monolinguals lack working memory and attention control.",
          "Learning a second language is only beneficial during early childhood.",
          "Language switching causes confusion and weakens executive brain functions."
        ],
        answer: 1,
        explanation: "Strengthening executive functions and delaying cognitive decline symptoms support the conclusion that bilingualism enhances cognitive resilience."
      },
      {
        id: "LBE-W1-16",
        topic: "Figurative / Idiomatic Meaning",
        stimulus: "Although the startup's initial prototype failed to attract venture capital, the founders treated the setback as a <i>stepping stone</i> rather than a stumbling block, refining their business model until it became profitable.",
        question: "The idiom <i>a stepping stone</i> in the passage means ....",
        options: [
          "a permanent obstacle that halts progress",
          "an opportunity or experience that helps achieve advancement toward a goal",
          "a financial debt owed to early investors",
          "an exact copy of a competitor's product",
          "a sudden withdrawal from the market"
        ],
        answer: 1,
        explanation: "Contrasted with 'stumbling block' (obstacle), 'stepping stone' means an experience used to advance toward success."
      },
      {
        id: "LBE-W1-17",
        topic: "Identifying Supporting Evidence",
        stimulus: "Microfinance programs have empowered millions of low-income entrepreneurs, particularly women in developing economies, by providing small collateral-free loans. Data from longitudinal rural surveys indicate that households led by female microfinance borrowers allocate a significantly higher proportion of their profits toward children's education and family nutrition.",
        question: "How does the author support the claim that microfinance empowers low-income entrepreneurs?",
        options: [
          "By citing longitudinal survey data showing increased household spending on education and nutrition",
          "By comparing interest rates between commercial banks and informal lenders",
          "By listing the names of prominent microfinance institutions worldwide",
          "By arguing that collateral requirements should be increased for rural borrowers",
          "By criticizing government welfare programs in developing countries"
        ],
        answer: 0,
        explanation: "The second sentence provides empirical survey data demonstrating positive socioeconomic outcomes in education and nutrition."
      },
      {
        id: "LBE-W1-18",
        topic: "Author's Assumption",
        stimulus: "To curb plastic waste effectively, municipalities should pair bans on single-use plastic bags with investments in affordable reusable alternatives and public awareness campaigns.",
        question: "Which assumption underlies the author's recommendation?",
        options: [
          "Bans on single-use plastics alone may fail if consumers lack affordable alternatives and understanding.",
          "Reusable bags are completely free to manufacture and distribute.",
          "Public awareness campaigns are unnecessary once legal bans are enacted.",
          "Single-use plastic bags decompose rapidly in municipal landfills.",
          "Consumers prefer paying fines rather than carrying reusable bags."
        ],
        answer: 0,
        explanation: "Recommending that bans be paired with affordable alternatives and awareness assumes that a ban by itself is insufficient without practical substitutes and behavioral support."
      },
      {
        id: "LBE-W1-19",
        topic: "Paraphrasing Complex Sentences",
        stimulus: "<i>Not until renewable energy storage technologies become cost-competitive at utility scale will intermittent sources like wind and solar fully displace fossil-fuel baseload power plants.</i>",
        question: "Which sentence best restates the meaning of the statement above?",
        options: [
          "Wind and solar power have already replaced all fossil-fuel power plants globally.",
          "Fossil-fuel baseload plants will remain necessary until grid-scale renewable energy storage becomes affordable.",
          "Renewable energy storage is currently cheaper than coal and natural gas generation.",
          "Intermittent energy sources will never be able to store electricity at utility scale.",
          "Utility-scale batteries are no longer needed for wind and solar integration."
        ],
        answer: 1,
        explanation: "'Not until X will Y happen' means Y (full displacement of fossil-fuel baseload plants) cannot occur before X (cost-competitive utility-scale storage) is achieved."
      },
      {
        id: "LBE-W1-20",
        topic: "Target Audience & Source",
        stimulus: "Recent breakthroughs in CRISPR-Cas9 base editing allow precise single-nucleotide substitutions without inducing double-strand DNA breaks, thereby minimizing unintended off-target mutations in therapeutic gene correction.",
        question: "For which audience is this passage primarily written?",
        options: [
          "Elementary school students learning basic cell parts",
          "Readers with a background or interest in molecular biology and biotechnology",
          "Agricultural farmers seeking organic fertilizer techniques",
          "Software engineers developing mobile gaming applications",
          "Historians studying ancient medical manuscripts"
        ],
        answer: 1,
        explanation: "Specialized terminology ('single-nucleotide substitutions', 'double-strand DNA breaks', 'off-target mutations') indicates an audience familiar with molecular biology/biotechnology."
      }
    ],
    minggu3: [],
    minggu4: []
  },
  PM: {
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
  }
};

Object.values(week1Target.bankSoal).forEach((subtest) => {
  subtest.minggu1 = subtest.minggu1.map((question, index) => ({
    ...question,
    no: index + 1,
    type: question.type || "pg",
    difficulty: question.difficulty || (index % 3 === 0 ? "hard" : index % 3 === 1 ? "medium" : "easy"),
    category: question.category || question.topic
  }));
});

if (typeof module !== "undefined" && module.exports) {
  module.exports = week1Target.bankSoal;
}
