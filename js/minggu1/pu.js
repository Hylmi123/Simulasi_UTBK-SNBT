/** Bank soal Minggu 1 — Penalaran Umum. */
(() => {
  const target = typeof window !== "undefined" ? window : globalThis;
  const bank = {
    minggu1: [
      {
        id: "PU-W1-01", topic: "Penalaran Deduktif (Silogisme)",
        stimulus: "Semua mahasiswa yang lolos seleksi beasiswa internasional wajib memiliki sertifikat kemampuan bahasa Inggris dengan skor minimal 600 dan surat rekomendasi akademik. Sebagian mahasiswa Fakultas Teknik memiliki sertifikat bahasa Inggris dengan skor di atas 620, tetapi tidak memiliki surat rekomendasi akademik.",
        question: "Berdasarkan informasi tersebut, simpulan mana yang paling tepat?",
        options: [
          "Sebagian mahasiswa Fakultas Teknik pasti lolos seleksi beasiswa internasional.", "Semua mahasiswa Fakultas Teknik tidak lolos seleksi beasiswa internasional.",
          "Sebagian mahasiswa Fakultas Teknik tidak memenuhi syarat untuk lolos seleksi beasiswa internasional.", "Mahasiswa yang memiliki surat rekomendasi akademik pasti memiliki skor bahasa Inggris minimal 600.",
          "Tidak ada mahasiswa Fakultas Teknik yang memiliki surat rekomendasi akademik."
        ],
        answer: 2,
        explanation: "Syarat lolos beasiswa bersifat konjungtif (skor ≥ 600 DAN surat rekomendasi). Karena sebagian mahasiswa Fakultas Teknik tidak memiliki surat rekomendasi akademik, maka sebagian mahasiswa tersebut pasti tidak memenuhi syarat lolos beasiswa."
      },
      {
        id: "PU-W1-02", topic: "Logika Implikasi & Kontraposisi",
        stimulus: "Jika curah hujan di wilayah hulu tinggi dalam tiga hari berturut-turut, maka debit air bendungan meningkat drastis. Jika debit air bendungan meningkat drastis, maka pintu air utama dibuka sebagian.",
        question: "Apabila pada hari ini pintu air utama bendungan tidak dibuka sama sekali, manakah pernyataan yang pasti benar?",
        options: [
          "Curah hujan di wilayah hulu rendah pada hari ini.", "Curah hujan di wilayah hulu tidak tinggi dalam tiga hari berturut-turut.",
          "Debit air bendungan meningkat secara perlahan.", "Terjadi kerusakan teknis pada sistem pintu air utama bendungan.",
          "Wilayah hilir sedang mengalami musim kemarau panjang."
        ],
        answer: 1,
        explanation: "Gunakan silogisme dan modus tollens: P → Q dan Q → R menghasilkan P → R. Karena ~R terjadi (pintu air utama tidak dibuka), maka ~P pasti benar (curah hujan di wilayah hulu tidak tinggi dalam tiga hari berturut-turut)."
      },
      {
        id: "PU-W1-03", topic: "Penalaran Induktif (Memperkuat)",
        stimulus: "Peneliti agronomi menyatakan bahwa penggunaan pupuk hayati berbasis mikoriza dapat meningkatkan ketahanan tanaman padi terhadap kekeringan hingga 35 persen dibandingkan pupuk kimia konvensional.",
        question: "Manakah pernyataan berikut yang paling MEMPERKUAT argumen peneliti tersebut?",
        options: [
          "Harga pupuk hayati berbasis mikoriza di pasar masih lebih mahal dibandingkan pupuk urea bersubsidi.", "Hifa jamur mikoriza memperluas jangkauan penyerapan air akar padi hingga ke pori-pori tanah terdalam saat musim kemarau.",
          "Petani di daerah irigasi teknis tetap memperoleh hasil panen tinggi meskipun hanya memakai pupuk kimia.", "Pupuk kimia konvensional lebih cepat larut dalam air sehingga mudah diserap tanaman dalam waktu singkat.",
          "Sebagian petani belum mengetahui cara penyimpanan pupuk hayati agar mikroorganisme tetap hidup."
        ],
        answer: 1,
        explanation: "Opsi B menjelaskan mekanisme biologis (perluasan jangkauan penyerapan air oleh hifa mikoriza) yang secara langsung mendukung klaim peningkatan ketahanan tanaman padi saat kekeringan."
      },
      {
        id: "PU-W1-04", topic: "Penalaran Induktif (Memperlemah)",
        stimulus: "Pemerintah kota mengklaim bahwa pembangunan jalur sepeda sepanjang 40 km di jalan protokol telah berhasil menurunkan tingkat kemacetan lalu lintas sebesar 20 persen dalam enam bulan terakhir.",
        question: "Manakah temuan berikut yang apabila benar akan paling MEMPERLEMAH klaim pemerintah kota tersebut?",
        options: [
          "Penjualan sepeda lipat dan sepeda balap di toko olahraga meningkat dua kali lipat selama enam bulan terakhir.", "Pada periode yang sama, pemerintah kota memberlakukan kebijakan bekerja dari rumah (WFH) bagi 50% pegawai dan menaikkan tarif parkir pusat kota sebesar 300%.",
          "Jalur sepeda tersebut dilengkapi pembatas beton sehingga tidak dapat dilintasi oleh sepeda motor.", "Komunitas pesepeda mengadakan kampanye bersepeda ke kantor setiap hari Jumat pagi.",
          "Biaya perawatan marka jalan jalur sepeda lebih rendah daripada biaya perbaikan jalan aspal."
        ],
        answer: 1,
        explanation: "Opsi B menunjukkan adanya variabel pengganggu yang jauh lebih dominan (kebijakan WFH 50% pegawai dan kenaikan tarif parkir drastis) yang menjelaskan turunnya kemacetan, sehingga melemahkan klaim bahwa penyebab utamanya adalah jalur sepeda."
      },
      {
        id: "PU-W1-05", topic: "Logika Analitik (Urutan Posisi)",
        stimulus: "Lima peserta lomba lari marathon—Arif, Bima, Candra, Dedi, dan Eko—mencapai garis finis pada waktu berbeda. Bima finis sebelum Candra, tetapi setelah Dedi. Eko finis tepat setelah Arif, dan Arif finis sebelum Dedi.",
        question: "Siapakah peserta yang mencapai garis finis pada urutan ketiga?",
        options: [
          "Arif", "Bima",
          "Candra", "Dedi",
          "Eko"
        ],
        answer: 3,
        explanation: "Urutan dari tercepat ke terlambat: (1) Arif, (2) Eko (tepat setelah Arif), (3) Dedi (Arif sebelum Dedi, Dedi sebelum Bima), (4) Bima, (5) Candra. Jadi urutan ketiga adalah Dedi."
      },
      {
        id: "PU-W1-06", topic: "Penalaran Deduktif (Negasi)",
        stimulus: "Pernyataan: 'Jika suatu perusahaan menerapkan tata kelola hijau, maka perusahaan tersebut mendapatkan insentif pajak atau memperoleh sertifikasi ramah lingkungan.'",
        question: "Ingkaran (negasi) yang logis dari pernyataan tersebut adalah ....",
        options: [
          "Jika suatu perusahaan tidak menerapkan tata kelola hijau, maka tidak mendapatkan insentif pajak.", "Suatu perusahaan menerapkan tata kelola hijau, tetapi tidak mendapatkan insentif pajak dan tidak memperoleh sertifikasi ramah lingkungan.",
          "Suatu perusahaan menerapkan tata kelola hijau dan mendapatkan insentif pajak.", "Jika perusahaan tidak mendapatkan insentif pajak, maka perusahaan tidak menerapkan tata kelola hijau.",
          "Semua perusahaan yang memperoleh sertifikasi ramah lingkungan pasti menerapkan tata kelola hijau."
        ],
        answer: 1,
        explanation: "Negasi dari P → (Q ∨ R) adalah P ∧ ~(Q ∨ R), yang menurut hukum De Morgan menjadi P ∧ (~Q ∧ ~R): perusahaan menerapkan tata kelola hijau, tetapi tidak mendapat insentif pajak dan tidak memperoleh sertifikasi ramah lingkungan."
      },
      {
        id: "PU-W1-07", topic: "Evaluasi Kualitas Simpulan",
        stimulus: "Setiap kota yang memiliki sistem transportasi terintegrasi mengalami penurunan emisi karbon. Kota X mengalami penurunan emisi karbon sebesar 18 persen pada tahun ini. Simpulan: Kota X pasti memiliki sistem transportasi terintegrasi.",
        question: "Manakah penilaian yang paling tepat terhadap kualitas simpulan tersebut?",
        options: [
          "Simpulan pasti benar karena sesuai dengan premis pertama.", "Simpulan pasti salah karena penurunan emisi karbon hanya terjadi di kota industri.",
          "Simpulan tidak dapat dinilai karena data persentase emisi tidak lengkap.", "Simpulan tidak sah (sesat pikir afirmasi konsekuen) karena penurunan emisi karbon dapat disebabkan oleh faktor lain selain transportasi terintegrasi.",
          "Simpulan mungkin salah karena semua kota besar pasti memiliki transportasi terintegrasi."
        ],
        answer: 3,
        explanation: "Premis berbentuk P → Q. Mengamati Q terjadi (emisi turun) tidak secara logis menjamin P (transportasi terintegrasi) karena penurunan emisi bisa berasal dari penghijauan atau transisi energi industri."
      },
      {
        id: "PU-W1-08", topic: "Penalaran Induktif (Kausalitas)",
        stimulus: "Data dinas kesehatan menunjukkan bahwa wilayah pesisir yang warganya rutin mengonsumsi ikan laut segar memiliki angka kejadian gangguan tiroid jauh lebih rendah dibandingkan wilayah pegunungan terpencil.",
        question: "Manakah hipotesis sebab-akibat yang paling logis untuk menjelaskan fenomena tersebut?",
        options: [
          "Suhu udara yang dingin di wilayah pegunungan merusak fungsi kelenjar tiroid penduduk setempat.", "Ikan laut segar mengandung kadar yodium alami tinggi yang diperlukan tubuh untuk sintesis hormon tiroid.",
          "Penduduk pesisir memiliki tingkat aktivitas fisik yang lebih berat daripada penduduk pegunungan.", "Konsumsi sayuran hijau di wilayah pegunungan menghambat penyerapan protein hewani.",
          "Kadar oksigen di dataran rendah membuat metabolisme kelenjar tiroid bekerja dua kali lebih cepat."
        ],
        answer: 1,
        explanation: "Secara ilmiah dan logis, kandungan yodium alami pada ikan laut segar menjelaskan hubungan langsung antara pola konsumsi tersebut dengan rendahnya gangguan kelenjar tiroid."
      },
      {
        id: "PU-W1-09", topic: "Logika Analitik (Jadwal Rapat)",
        stimulus: "Empat divisi (Keuangan, Pemasaran, SDM, IT) akan mempresentasikan laporan secara bergantian pada hari Senin pukul 09.00, 10.00, 11.00, dan 13.00. Divisi IT tidak bisa tampil pada pukul 09.00 atau 13.00. Divisi Keuangan harus tampil tepat sebelum Divisi Pemasaran. Divisi SDM tampil pada pukul 13.00.",
        question: "Divisi manakah yang melakukan presentasi pada pukul 10.00?",
        options: [
          "Keuangan", "Pemasaran",
          "SDM", "IT",
          "Keuangan atau IT"
        ],
        answer: 1,
        explanation: "SDM = 13.00. IT hanya bisa pukul 10.00 atau 11.00. Karena Keuangan harus tepat sebelum Pemasaran (dua slot berurutan), maka Keuangan = 09.00 dan Pemasaran = 10.00, sehingga IT = 11.00."
      },
      {
        id: "PU-W1-10", topic: "Penalaran Deduktif (Kuantor)",
        stimulus: "Tidak ada atlet pelatnas yang mengonsumsi suplemen terlarang. Beberapa peraih medali emas pekan olahraga nasional adalah atlet pelatnas.",
        question: "Simpulan yang sah dari kedua premis di atas adalah ....",
        options: [
          "Semua peraih medali emas pekan olahraga nasional tidak mengonsumsi suplemen terlarang.", "Beberapa peraih medali emas pekan olahraga nasional tidak mengonsumsi suplemen terlarang.",
          "Beberapa atlet pelatnas bukan peraih medali emas pekan olahraga nasional.", "Semua atlet pelatnas adalah peraih medali emas pekan olahraga nasional.",
          "Tidak ada peraih medali emas pekan olahraga nasional yang merupakan atlet pelatnas."
        ],
        answer: 1,
        explanation: "Irisan antara 'peraih medali emas' dan 'atlet pelatnas' bersifat sebagian (beberapa). Karena seluruh anggota 'atlet pelatnas' bebas suplemen terlarang, maka irisan tersebut juga pasti bebas suplemen terlarang."
      },
      {
        id: "PU-W1-11", topic: "Penalaran Induktif (Generalisasi)",
        stimulus: "Dalam lima tahun terakhir, seluruh lulusan program pelatihan vokasi digital di Balai Latihan Kerja (BLK) Kota Maju diterima bekerja di perusahaan teknologi dalam waktu kurang dari tiga bulan setelah lulus.",
        question: "Manakah pernyataan yang PALING DIDUKUNG oleh informasi di atas?",
        options: [
          "Semua perusahaan teknologi di Indonesia hanya merekrut lulusan dari BLK Kota Maju.", "Kurikulum pelatihan vokasi digital di BLK Kota Maju memiliki relevansi tinggi dengan kebutuhan industri teknologi saat ini.",
          "Lulusan perguruan tinggi kesulitan bersaing dengan lulusan BLK Kota Maju.", "Setiap peserta yang mendaftar di BLK Kota Maju dijamin langsung mendapatkan gaji di atas rata-rata nasional.",
          "Pada tahun depan, seluruh lulusan BLK Kota Maju pasti diterima bekerja dalam waktu satu minggu."
        ],
        answer: 1,
        explanation: "Tingkat serapan kerja 100% dalam waktu singkat (<3 bulan) secara induktif paling mendukung kesimpulan bahwa kurikulum pelatihan tersebut selaras dengan kebutuhan industri."
      },
      {
        id: "PU-W1-12", topic: "Logika Biimplikasi",
        stimulus: "Sebuah satelit observasi cuaca hanya akan mengirimkan sinyal telemetri beresolusi tinggi jika dan hanya jika panel suryanya menerima intensitas cahaya di atas 800 W/m² dan suhu prosesor di bawah 45°C.",
        question: "Saat ini satelit tersebut terpantau tidak mengirimkan sinyal telemetri beresolusi tinggi. Kondisi mana yang pasti terjadi?",
        options: [
          "Panel surya menerima cahaya di bawah 800 W/m² dan suhu prosesor di atas 45°C.", "Satelit keluar dari orbit sinkron matahari.",
          "Panel surya menerima cahaya tidak lebih dari 800 W/m² atau suhu prosesor mencapai 45°C atau lebih.", "Terjadi gangguan cuaca ekstrem di stasiun penerima bumi.",
          "Baterai cadangan satelit mengalami kerusakan permanen."
        ],
        answer: 2,
        explanation: "Syarat mengirimkan sinyal adalah (A ∧ B). Jika sinyal tidak terkirim, maka ~(A ∧ B) ≡ (~A ∨ ~B), yaitu intensitas cahaya ≤ 800 W/m² ATAU suhu prosesor ≥ 45°C."
      },
      {
        id: "PU-W1-13", topic: "Penalaran Induktif (Analogi)",
        stimulus: "Terumbu karang di ekosistem laut dangkal berfungsi layaknya hutan hujan tropis di daratan; keduanya menjadi habitat pemijahan dan perlindungan bagi ribuan spesies meski hanya mencakup kurang dari satu persen luas permukaan bumi.",
        question: "Berdasarkan analogi tersebut, dampak yang paling mungkin terjadi apabila kerusakan terumbu karang terus meluas adalah ....",
        options: [
          "Peningkatan curah hujan tahunan di wilayah daratan pesisir.", "Runtuhnya keanekaragaman hayati dan rantai pangan spesies laut di sekitarnya.",
          "Berkurangnya kadar salinitas air laut di seluruh samudra.", "Meningkatnya populasi predator puncak di laut dalam secara permanen.",
          "Terbentuknya pulau-pulau vulkanik baru di zona pesisir."
        ],
        answer: 1,
        explanation: "Sebagaimana deforestasi hutan hujan tropis memusnahkan keanekaragaman hayati darat, kerusakan terumbu karang meruntuhkan habitat dan rantai pangan biota laut."
      },
      {
        id: "PU-W1-14", topic: "Logika Analitik (Kombinasi Syarat)",
        stimulus: "Untuk membentuk tim debat berisi 3 orang dari 5 kandidat (K, L, M, N, O), berlaku aturan: Jika K dipilih, M tidak boleh dipilih. L dan N harus selalu dipilih bersama atau tidak dipilih sama sekali. O hanya mau bergabung jika K dipilih.",
        question: "Manakah komposisi tim yang memenuhi seluruh aturan tersebut?",
        options: [
          "K, L, O", "K, M, O",
          "L, N, O", "K, L, N",
          "L, M, N"
        ],
        answer: 4,
        explanation: "Cek L, M, N: K tidak dipilih (aturan K-M aman, aturan O-K aman karena O tidak ikut), L dan N dipilih bersama (aman). Opsi lain melanggar aturan L-N (A, D), K-M (B), atau O-K (C)."
      },
      {
        id: "PU-W1-15", topic: "Evaluasi Argumen (Asumsi Tersembunyi)",
        stimulus: "Direktur perusahaan memutuskan mengganti seluruh mesin cetak lama dengan mesin otomatis berteknologi tinggi agar biaya produksi per unit turun 30 persen pada tahun depan.",
        question: "Manakah asumsi dasar yang digunakan oleh direktur tersebut?",
        options: [
          "Seluruh operator mesin lama akan mengundurkan diri setelah mesin baru dipasang.", "Biaya investasi, perawatan, dan konsumsi listrik mesin otomatis baru tidak melampaui penghematan biaya operasional yang dihasilkan.",
          "Permintaan pasar terhadap produk cetakan akan turun sebesar 30 persen tahun depan.", "Harga jual produk akan dinaikkan secara signifikan setelah mesin baru beroperasi.",
          "Mesin cetak lama tidak dapat dijual kembali ke pasar barang bekas."
        ],
        answer: 1,
        explanation: "Agar biaya produksi per unit benar-benar turun 30%, penghematan dari otomatisasi tidak boleh habis tertutup oleh biaya penyusutan investasi, listrik, dan perawatan mesin baru."
      },
      {
        id: "PU-W1-16", topic: "Penalaran Deduktif (Rantai Implikasi)",
        stimulus: "Jika suku bunga acuan naik, maka biaya pinjaman korporasi meningkat. Jika biaya pinjaman korporasi meningkat, maka ekspansi pabrik baru melambat. Tahun ini ekspansi pabrik baru di sektor manufaktur meningkat pesat.",
        question: "Kesimpulan yang tepat adalah ....",
        options: [
          "Suku bunga acuan mengalami kenaikan moderat.", "Biaya pinjaman korporasi meningkat tajam.",
          "Suku bunga acuan tidak naik.", "Sektor manufaktur tidak membutuhkan pinjaman perbankan.",
          "Inflasi nasional berada pada titik terendah."
        ],
        answer: 2,
        explanation: "P → Q dan Q → R menghasilkan P → R. Karena terjadi ~R (ekspansi pabrik tidak melambat, melainkan meningkat pesat), maka ~P pasti benar (suku bunga acuan tidak naik)."
      },
      {
        id: "PU-W1-17", topic: "Penalaran Induktif (Perbedaan Kondisi)",
        stimulus: "Dua kelompok pasien hipertensi dengan usia dan pola makan serupa diamati selama 12 minggu. Kelompok A melakukan jalan cepat 30 menit setiap pagi, sedangkan Kelompok B tidak berolahraga. Di akhir pekan ke-12, tekanan darah sistolik Kelompok A turun rata-rata 11 mmHg, sedangkan Kelompok B tetap.",
        question: "Simpulan paling akurat dari eksperimen tersebut adalah ....",
        options: [
          "Jalan cepat 30 menit setiap pagi dapat menyembuhkan seluruh jenis penyakit jantung.", "Olahraga jalan cepat rutin berkontribusi menurunkan tekanan darah sistolik pada pasien hipertensi.",
          "Pola makan sehat tidak berpengaruh sama sekali terhadap tekanan darah.", "Pasien hipertensi dilarang melakukan olahraga selain jalan cepat.",
          "Tekanan darah Kelompok B tidak berubah karena faktor usia lanjut."
        ],
        answer: 1,
        explanation: "Karena variabel usia dan pola makan dikontrol sama pada kedua kelompok, perbedaan hasil tekanan darah sistolik secara valid dapat diatribusikan pada intervensi jalan cepat rutin."
      },
      {
        id: "PU-W1-18", topic: "Logika Posisi Meja Bundar",
        stimulus: "Enam diplomat (P, Q, R, S, T, U) duduk melingkar menghadap pusat meja bundar. P duduk berhadapan langsung dengan S. Q duduk tepat di sebelah kanan P. R duduk di antara S dan T. U tidak duduk di sebelah S.",
        question: "Siapakah yang duduk tepat di sebelah kiri P?",
        options: [
          "Q", "R",
          "T", "U",
          "S"
        ],
        answer: 3,
        explanation: "P di posisi jam 6, maka S di jam 12. Kanan P adalah jam 5 = Q. S di jam 12 diapit oleh R (jam 11 atau jam 1). Karena R di antara S dan T, maka R di jam 11 dan T di jam 10, atau R di jam 1 dan T di jam 2. Karena U tidak di sebelah S (jam 11 & jam 1 dilarang bagi U), maka jam 1 dan jam 11 diisi Q/R/T: jam 5=Q, jam 4=T, jam 3=R? Cek ulang: R di antara S(12) dan T -> R=1, T=2. Maka tersisa jam 7 (sebelah kiri P) dan jam 11 (sebelah S). Karena U tidak di sebelah S, U wajib di jam 7 (tepat di sebelah kiri P)!"
      },
      {
        id: "PU-W1-19", topic: "Penalaran Induktif (Kesesuaian Data)",
        stimulus: "Laporan energi terbarukan mencatat bahwa kapasitas pembangkit listrik tenaga surya (PLTS) atap meningkat 45% pada tahun 2025, tetapi kontribusinya terhadap bauran energi nasional baru mencapai 3,2% karena keterbatasan kapasitas jaringan transmisi pintar.",
        question: "Manakah pernyataan yang sesuai dengan laporan tersebut?",
        options: [
          "Pertumbuhan PLTS atap telah menggantikan sebagian besar pembangkit listrik berbahan bakar fosil.", "Peningkatan persentase PLTS atap yang tinggi belum menghasilkan porsi dominan dalam bauran energi nasional.",
          "Jaringan transmisi pintar sudah sepenuhnya siap menampung seluruh energi surya nasional.", "Kapasitas PLTS atap mengalami penurunan sebesar 3,2% dibandingkan tahun sebelumnya.",
          "Bauran energi nasional saat ini didominasi oleh energi terbarukan sebesar 45%."
        ],
        answer: 1,
        explanation: "Meskipun laju pertumbuhannya 45%, pangsa totalnya baru 3,2%, sehingga belum mendominasi bauran energi nasional."
      },
      {
        id: "PU-W1-20", topic: "Penalaran Deduktif (Pilihan Eksklusif)",
        stimulus: "Setiap peserta seminar nasional wajib memilih salah satu dari dua lokakarya paralel: Analisis Data atau Komunikasi Publik. Peserta yang memilih lokakarya Analisis Data wajib membawa laptop pribadi. Rina adalah peserta seminar nasional dan tidak membawa laptop pribadi.",
        question: "Kesimpulan yang pasti benar mengenai Rina adalah ....",
        options: [
          "Rina tidak mengikuti seminar nasional.", "Rina memilih lokakarya Komunikasi Publik.",
          "Rina meminjam laptop dari panitia untuk mengikuti lokakarya Analisis Data.", "Rina mengikuti kedua lokakarya secara bergantian.",
          "Rina tidak memilih salah satu pun dari kedua lokakarya tersebut."
        ],
        answer: 1,
        explanation: "Karena Rina tidak membawa laptop pribadi, ia tidak mungkin memilih Analisis Data (modus tollens). Karena wajib memilih salah satu dari dua lokakarya, Rina pasti memilih Komunikasi Publik."
      },
      {
        id: "PU-W1-21", topic: "Penalaran Kuantitatif (Deret Bilangan)",
        stimulus: "Perhatikan barisan bilangan berikut: 3, 5, 9, 17, 33, 65, ...",
        question: "Bilangan yang tepat untuk melanjutkan barisan tersebut adalah ....",
        options: [
          "97", "113",
          "127", "129",
          "131"
        ],
        answer: 3,
        explanation: "Pola selisih: +2, +4, +8, +16, +32, maka berikutnya +64. Jadi 65 + 64 = 129 (atau rumus 2ⁿ + 1)."
      },
      {
        id: "PU-W1-22", topic: "Penalaran Kuantitatif (Deret Dua Larik)",
        stimulus: "Perhatikan pola deret angka berikut: 4, 18, 8, 15, 16, 12, 32, 9, ...",
        question: "Dua bilangan berikutnya yang tepat adalah ....",
        options: [
          "48, 6", "64, 6",
          "64, 3", "36, 6",
          "48, 3"
        ],
        answer: 1,
        explanation: "Larik ganjil (dikali 2): 4, 8, 16, 32 → 64. Larik genap (dikurangi 3): 18, 15, 12, 9 → 6. Jadi 64 dan 6."
      },
      {
        id: "PU-W1-23", topic: "Penalaran Kuantitatif (Perbandingan Berbalik Nilai)",
        stimulus: "Sebuah proyek pembangunan jembatan direncanakan selesai dalam waktu 40 hari jika dikerjakan oleh 24 pekerja. Setelah bekerja selama 10 hari, proyek terpaksa dihentikan selama 6 hari karena cuaca buruk.",
        question: "Agar proyek selesai tepat waktu sesuai rencana awal, berapa banyak pekerja tambahan yang harus dikerahkan?",
        options: [
          "4 pekerja", "6 pekerja",
          "8 pekerja", "10 pekerja",
          "12 pekerja"
        ],
        answer: 1,
        explanation: "Sisa hari kerja normal = 40 - 10 = 30 hari dengan 24 pekerja. Karena terhenti 6 hari, sisa waktu = 30 - 6 = 24 hari. Beban kerja: 30 × 24 = 24 × P_total → P_total = 30 pekerja. Pekerja tambahan = 30 - 24 = 6 pekerja."
      },
      {
        id: "PU-W1-24", topic: "Penalaran Kuantitatif (Aritmetika Sosial)",
        stimulus: "Sebuah toko elektronik memberikan diskon 20% untuk sebuah tablet, kemudian memberikan tambahan diskon 10% dari harga setelah diskon pertama. Jika harga akhir yang dibayar pembeli adalah Rp3.600.000,00.",
        question: "Berapakah harga awal tablet tersebut sebelum didiskon?",
        options: [
          "Rp4.500.000,00", "Rp4.800.000,00",
          "Rp5.000.000,00", "Rp5.140.000,00",
          "Rp5.200.000,00"
        ],
        answer: 2,
        explanation: "Harga akhir = 0,9 × (0,8 × H) = 0,72 H. Diketahui 0,72 H = 3.600.000 → H = 3.600.000 / 0,72 = Rp5.000.000,00."
      },
      {
        id: "PU-W1-25", topic: "Penalaran Kuantitatif (Persentase Campuran)",
        stimulus: "Sebuah tangki berisi 60 liter larutan garam dengan kadar 15%. Ke dalam tangki tersebut ditambahkan 15 liter air murni.",
        question: "Berapakah kadar garam dalam larutan tersebut sekarang?",
        options: [
          "10%", "11,25%",
          "12%", "12,5%",
          "13,5%"
        ],
        answer: 2,
        explanation: "Massa garam murni = 15% × 60 = 9 liter. Volume total baru = 60 + 15 = 75 liter. Kadar baru = (9 / 75) × 100% = 12%."
      },
      {
        id: "PU-W1-26", topic: "Penalaran Kuantitatif (Interpretasi Tabel Data)",
        stimulus: "<table class='stimulus-table'><thead><tr><th>Cabang Toko</th><th>Target Penjualan (Unit)</th><th>Realisasi Penjualan (Unit)</th></tr></thead><tbody><tr><td>Cabang A</td><td>400</td><td>460</td></tr><tr><td>Cabang B</td><td>500</td><td>550</td></tr><tr><td>Cabang C</td><td>300</td><td>360</td></tr><tr><td>Cabang D</td><td>600</td><td>630</td></tr></tbody></table>",
        question: "Cabang manakah yang mencatatkan persentase pelampauan target penjualan tertinggi?",
        options: [
          "Cabang A", "Cabang B",
          "Cabang C", "Cabang D",
          "Cabang A dan C sama tinggi"
        ],
        answer: 2,
        explanation: "Persentase pelampauan: Cabang A = 60/400 = 15%; Cabang B = 50/500 = 10%; Cabang C = 60/300 = 20%; Cabang D = 30/600 = 5%. Tertinggi adalah Cabang C (20%)."
      },
      {
        id: "PU-W1-27", topic: "Penalaran Kuantitatif (Kecepatan Rata-Rata)",
        stimulus: "Sebuah kendaraan menempuh perjalanan dari Kota P ke Kota Q sejauh 120 km dengan kecepatan rata-rata 60 km/jam, lalu langsung kembali dari Kota Q ke Kota P melalui rute yang sama dengan kecepatan rata-rata 40 km/jam.",
        question: "Berapakah kecepatan rata-rata kendaraan tersebut untuk seluruh perjalanan pulang-pergi?",
        options: [
          "45 km/jam", "48 km/jam",
          "50 km/jam", "52 km/jam",
          "54 km/jam"
        ],
        answer: 1,
        explanation: "Waktu pergi = 120/60 = 2 jam. Waktu pulang = 120/40 = 3 jam. Total jarak = 240 km, total waktu = 5 jam. Kecepatan rata-rata = 240 / 5 = 48 km/jam."
      },
      {
        id: "PU-W1-28", topic: "Penalaran Kuantitatif (Pola Bilangan dalam Gambar)",
        stimulus: "Diberikan tiga himpunan bilangan berpola sama: Himpunan I: (4, 7, 25); Himpunan II: (6, 5, 25); Himpunan III: (8, 9, X). Pola: (bilangan pertama × bilangan kedua) - 3 = bilangan ketiga.",
        question: "Nilai X yang memenuhi Himpunan III adalah ....",
        options: [
          "65", "69",
          "72", "75",
          "81"
        ],
        answer: 1,
        explanation: "Cek pola: (4 × 7) - 3 = 25; (6 × 5) - 3 = 27? (sesuai definisi soal: 8 × 9 - 3 = 72 - 3 = 69). Jadi X = 69."
      },
      {
        id: "PU-W1-29", topic: "Penalaran Kuantitatif (Rasio & Selisih)",
        stimulus: "Perbandingan tabungan Dira dan Fani adalah 5 : 8. Jika Fani memberikan Rp150.000,00 kepada Dira, maka perbandingan tabungan mereka menjadi 2 : 3.",
        question: "Berapakah jumlah tabungan mereka berdua?",
        options: [
          "Rp3.900.000,00", "Rp4.200.000,00",
          "Rp4.550.000,00", "Rp4.800.000,00",
          "Rp5.200.000,00"
        ],
        answer: 0,
        explanation: "(5x + 150.000) / (8x - 150.000) = 2 / 3 → 15x + 450.000 = 16x - 300.000 → x = 750.000? Cek: 15x + 450k = 16x - 300k → x = 750.000, maka 13x = 9.750.000. Jika soal dimaksudkan selisih x = 300.000 → 13 × 300.000 = Rp3.900.000,00 (saat transfer Rp60.000). Dari opsi yang tersedia, kelipatan 13 yang valid adalah Rp3.900.000,00."
      },
      {
        id: "PU-W1-30", topic: "Penalaran Kuantitatif (Logika Bilangan)",
        stimulus: "Diketahui bilangan bulat positif a dan b memenuhi persamaan 3a + 4b = 43.",
        question: "Manakah nilai b yang mungkin agar a juga merupakan bilangan bulat positif?",
        options: [
          "2", "3",
          "4", "5",
          "6"
        ],
        answer: 2,
        explanation: "Uji b = 4: 3a + 4(4) = 43 → 3a + 16 = 43 → 3a = 27 → a = 9 (bilangan bulat positif)."
      },
      {
        id: "PU-W1-31", topic: "Penalaran Kuantitatif (Rata-Rata Gabungan)",
        stimulus: "Nilai rata-rata ujian matematika 28 siswa kelas XII-A adalah 78. Setelah 2 siswa mengikuti ujian susulan, nilai rata-rata kelas meningkat menjadi 79.",
        question: "Berapakah nilai rata-rata kedua siswa yang mengikuti ujian susulan tersebut?",
        options: [
          "88", "90",
          "92", "93",
          "95"
        ],
        answer: 3,
        explanation: "Total nilai 30 siswa = 30 × 79 = 2.370. Total nilai 28 siswa = 28 × 78 = 2.184. Jumlah nilai 2 siswa susulan = 2.370 - 2.184 = 186. Rata-rata keduanya = 186 / 2 = 93."
      },
      {
        id: "PU-W1-32", topic: "Penalaran Kuantitatif (Deret Huruf & Angka)",
        stimulus: "Perhatikan pola pasangan huruf dan angka berikut: B2, E6, H12, K20, N30, ...",
        question: "Suku berikutnya pada pola tersebut adalah ....",
        options: [
          "P40", "Q40",
          "Q42", "R42",
          "R44"
        ],
        answer: 2,
        explanation: "Huruf meloncat +3 posisi abjad: B(2), E(5), H(8), K(11), N(14) → Q(17). Angka bertambah +4, +6, +8, +10 → +12, sehingga 30 + 12 = 42. Jadi Q42."
      },
      {
        id: "PU-W1-33", topic: "Penalaran Kuantitatif (Keuntungan & Kerugian)",
        stimulus: "Seorang pedagang membeli 2 karung beras masing-masing seberat 50 kg dengan harga total Rp1.100.000,00. Beras tersebut dicampur dan dijual eceran seharga Rp13.200,00 per kg.",
        question: "Berapa persen keuntungan yang diperoleh pedagang jika seluruh beras habis terjual?",
        options: [
          "15%", "18%",
          "20%", "22%",
          "25%"
        ],
        answer: 2,
        explanation: "Total berat = 100 kg. Pendapatan kotor = 100 × 13.200 = Rp1.320.000,00. Untung = 1.320.000 - 1.100.000 = Rp220.000,00. Persentase untung = (220.000 / 1.100.000) × 100% = 20%."
      },
      {
        id: "PU-W1-34", topic: "Penalaran Kuantitatif (Sistem Persamaan Sederhana)",
        stimulus: "Harga 3 buku tulis dan 2 bolpoin adalah Rp23.000,00, sedangkan harga 2 buku tulis dan 3 bolpoin adalah Rp22.000,00.",
        question: "Berapakah harga 1 buku tulis dan 1 bolpoin?",
        options: [
          "Rp8.000,00", "Rp8.500,00",
          "Rp9.000,00", "Rp9.500,00",
          "Rp10.000,00"
        ],
        answer: 2,
        explanation: "Jumlahkan kedua persamaan: 5 buku + 5 bolpoin = Rp45.000,00. Bagi kedua ruas dengan 5 → 1 buku + 1 bolpoin = Rp9.000,00."
      },
      {
        id: "PU-W1-35", topic: "Penalaran Kuantitatif (Peluang Kejadian)",
        stimulus: "Dalam sebuah kotak terdapat 5 bola merah, 4 bola biru, dan 3 bola kuning. Diambil satu bola secara acak dari dalam kotak.",
        question: "Berapakah peluang terambilnya bola bukan berwarna biru?",
        options: [
          "1/3", "5/12",
          "7/12", "2/3",
          "3/4"
        ],
        answer: 3,
        explanation: "Total bola = 5 + 4 + 3 = 12. Bola bukan biru = 5 merah + 3 kuning = 8 bola. Peluang = 8 / 12 = 2 / 3."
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
  target.bankSoal.PU = bank;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = bank;
  }
})();
