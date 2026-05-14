// 20 soal asesmen "Karakter Peduli Lingkungan" — Kelas V SD (kelas tinggi)
// Mengukur SIKAP & KARAKTER (bukan kognitif murni). Termasuk soal HOTS (analisis).
// Pretest dan Posttest memakai soal yang SAMA.

export type QuizQuestion = { q: string; options: string[]; answer: number; type?: "sikap" | "hots" };

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    q: "Saat istirahat kamu melihat bungkus permen tergeletak di lantai kelas. Apa yang sebaiknya kamu lakukan?",
    options: [
      "Membiarkannya, itu bukan sampahku",
      "Memungutnya dan membuang ke tempat sampah",
      "Menendangnya keluar dari kelas",
      "Melapor ke guru saja tanpa memungutnya",
    ],
    answer: 1,
    type: "sikap",
  },
  {
    q: "Ibu memberimu uang jajan dan kantong plastik. Sikap peduli lingkungan yang kamu pilih adalah…",
    options: [
      "Memakai plastik baru setiap hari biar praktis",
      "Membawa tas kain sendiri agar tidak menambah sampah plastik",
      "Membiarkan ibu yang memutuskan",
      "Membuang plastik begitu sampai sekolah",
    ],
    answer: 1,
    type: "sikap",
  },
  {
    q: "Teman sebangkumu membuang botol plastik ke laci meja. Apa reaksimu?",
    options: [
      "Diam saja, takut dia marah",
      "Mengejeknya jorok di depan kelas",
      "Mengingatkan dengan sopan dan mengajaknya membuang ke tempat sampah",
      "Ikut menyimpan sampah di laci juga",
    ],
    answer: 2,
    type: "sikap",
  },
  {
    q: "Kamu diminta menyiram tanaman piket kelas, tapi sedang malas. Sikap yang menunjukkan peduli lingkungan…",
    options: [
      "Tidak menyiram, biar besok saja",
      "Menyuruh teman lain mengerjakannya",
      "Tetap menyiram karena tanaman butuh air agar hidup",
      "Menyiramnya dengan air sangat banyak supaya cepat selesai",
    ],
    answer: 2,
    type: "sikap",
  },
  {
    q: "Saat menggosok gigi, kebiasaan yang paling ramah lingkungan adalah…",
    options: [
      "Membiarkan keran mengalir terus",
      "Memakai gelas dan mematikan keran saat menyikat",
      "Memakai air sebanyak-banyaknya biar bersih",
      "Tidak menggosok gigi sama sekali",
    ],
    answer: 1,
    type: "sikap",
  },
  {
    q: "Di kantin sekolah disediakan piring biasa dan styrofoam. Pilihanmu…",
    options: [
      "Styrofoam, lebih keren",
      "Piring biasa, karena bisa dipakai berulang",
      "Dua-duanya biar banyak",
      "Membawa pulang styrofoam untuk dipakai lagi",
    ],
    answer: 1,
    type: "sikap",
  },
  {
    q: "Kamu melihat kakak kelas mencoret-coret tembok taman sekolah. Tindakanmu…",
    options: [
      "Ikut mencoret biar seru",
      "Pura-pura tidak melihat",
      "Menegur dengan sopan dan melapor pada guru",
      "Memfoto lalu menertawakannya",
    ],
    answer: 2,
    type: "sikap",
  },
  {
    q: "Lampu kelas masih menyala saat semua siswa pulang. Tindakanmu…",
    options: [
      "Membiarkan, itu tugas penjaga",
      "Mematikan lampu sebelum keluar kelas",
      "Menyalakan semua lampu sekalian",
      "Menyalakan kipas juga supaya ramai",
    ],
    answer: 1,
    type: "sikap",
  },
  {
    q: "ANALISIS: Sebuah keluarga membuang sampah dapur (sisa sayur & kulit buah) bercampur baterai bekas dalam satu kantong plastik ke sungai. Manakah dampak yang PALING SERIUS dari tindakan ini?",
    options: [
      "Sungai jadi lebih dalam",
      "Air sungai tercemar racun baterai dan membahayakan ikan & manusia yang memakainya",
      "Sampah organik membuat ikan kenyang",
      "Plastik akan langsung terurai di air",
    ],
    answer: 1,
    type: "hots",
  },
  {
    q: "ANALISIS: Sekolahmu pakai 5 botol air mineral plastik per hari per kelas (10 kelas). Dalam seminggu (5 hari sekolah), berapa banyak sampah botol yang dihasilkan, dan apa solusi paling tepat?",
    options: [
      "50 botol — biarkan saja, sudah biasa",
      "250 botol — solusinya menyuruh petugas sekolah membersihkannya",
      "250 botol — solusi terbaik membiasakan membawa botol minum sendiri",
      "100 botol — tidak masalah karena bisa dijual",
    ],
    answer: 2,
    type: "hots",
  },
  {
    q: "ANALISIS: Di kompleksmu warga rajin menyapu tapi hasil sapuan dibakar setiap pagi. Apa yang KURANG TEPAT dari kebiasaan ini?",
    options: [
      "Tidak ada masalah, lingkungan jadi bersih",
      "Asap pembakaran mencemari udara dan mengganggu pernapasan; sampah organik lebih baik dijadikan kompos",
      "Sebaiknya dibakar lebih banyak lagi",
      "Sebaiknya dibuang ke sungai saja",
    ],
    answer: 1,
    type: "hots",
  },
  {
    q: "ANALISIS: Andi membeli mainan baru setiap minggu lalu membuang yang lama. Rina memperbaiki mainan rusaknya. Sikap siapa yang menunjukkan karakter peduli lingkungan, dan mengapa?",
    options: [
      "Andi, karena ia bahagia",
      "Rina, karena ia mengurangi sampah dan menerapkan prinsip Reuse",
      "Keduanya sama saja",
      "Andi, karena membantu pabrik tetap produksi",
    ],
    answer: 1,
    type: "hots",
  },
  {
    q: "ANALISIS: Sebuah taman kota dipenuhi sampah setelah acara. Solusi yang menunjukkan karakter gotong royong & peduli lingkungan adalah…",
    options: [
      "Menunggu petugas kebersihan saja",
      "Mengajak teman-teman bersama-sama membersihkan dan memilah sampahnya",
      "Pindah ke taman lain",
      "Mengeluh di media sosial tanpa bertindak",
    ],
    answer: 1,
    type: "hots",
  },
  {
    q: "ANALISIS: Pak Tani membuang pestisida bekas ke selokan dekat sawah. Beberapa bulan kemudian ikan di sungai mati. Apa hubungan keduanya?",
    options: [
      "Tidak berhubungan, ikan mati karena cuaca",
      "Pestisida mengalir ke sungai, mencemari air, dan meracuni ikan",
      "Ikan mati karena terlalu banyak makan",
      "Karena pak tani jarang menyiram sawah",
    ],
    answer: 1,
    type: "hots",
  },
  {
    q: "ANALISIS: Di sekolah ada 3 tempat sampah berwarna hijau, kuning, dan merah, tapi siswa membuang asal. Akibat paling berbahaya dari kebiasaan ini adalah…",
    options: [
      "Tempat sampah cepat penuh",
      "Sampah B3 (baterai, lampu) tercampur dengan organik sehingga mencemari kompos & sulit didaur ulang",
      "Warnanya tidak terlihat lagi",
      "Tidak ada akibat apapun",
    ],
    answer: 1,
    type: "hots",
  },
  {
    q: "Kamu menemukan kucing kecil terjebak dalam kantong plastik di selokan. Sikap pedulimu…",
    options: [
      "Membiarkannya, takut kotor",
      "Menolong kucing dan membersihkan plastik dari selokan",
      "Mengambil foto untuk lucu-lucuan",
      "Menutup selokan agar tak terlihat",
    ],
    answer: 1,
    type: "sikap",
  },
  {
    q: "Saat ulang tahun kamu boleh memilih kado. Yang paling mencerminkan peduli lingkungan…",
    options: [
      "Banyak balon plastik & confetti sekali pakai",
      "Pohon kecil untuk ditanam di halaman",
      "Mainan plastik baru tiap hari",
      "Pesta besar dengan banyak styrofoam",
    ],
    answer: 1,
    type: "sikap",
  },
  {
    q: "Bapak guru memberi tugas membuat poster lingkungan. Sikap kamu sebagai anggota kelompok…",
    options: [
      "Membiarkan teman lain yang kerjakan",
      "Aktif berdiskusi, membagi tugas, dan menyumbang ide",
      "Menolak ikut karena tidak suka menggambar",
      "Mengambil hasil teman lalu menamai sendiri",
    ],
    answer: 1,
    type: "sikap",
  },
  {
    q: "Saat hujan deras, kamu melihat got tersumbat sampah plastik di depan rumah. Tindakan paling bertanggung jawab…",
    options: [
      "Menonton banjir saja",
      "Membersihkan sampah dari got bersama keluarga supaya air mengalir lancar",
      "Menambahkan sampah lagi ke got",
      "Berlari ke tempat lain",
    ],
    answer: 1,
    type: "sikap",
  },
  {
    q: "ANALISIS: Mengapa membuang sisa makanan ke tempat sampah organik LEBIH baik daripada ke tempat sampah biasa bercampur plastik?",
    options: [
      "Agar tempat sampah lebih berat",
      "Karena sampah organik bisa dijadikan kompos pupuk; jika tercampur plastik justru sulit terurai dan mencemari tanah",
      "Tidak ada bedanya",
      "Karena warnanya bagus",
    ],
    answer: 1,
    type: "hots",
  },
];
