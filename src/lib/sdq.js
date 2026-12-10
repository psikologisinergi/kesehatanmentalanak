export const OPTIONS = [
  { v: 0, label: "Tidak benar" },
  { v: 1, label: "Agak benar" },
  { v: 2, label: "Pasti benar" },
];

// TEMPEL TEKS RESMI SDQ versi Indonesia (laporan diri 11-17 th) dari sdqinfo.org.
// Urutan HARUS butir 1-25. Teks resmi tidak boleh diubah. Komentar = topik butir untuk membantu mencocokkan.
export const ITEMS = [
  "Saya berusaha bersikap baik kepada orang lain. Saya peduli dengan perasaan mereka", // 1  prososial: peduli perasaan orang lain
  "Saya gelisah, saya tidak dapat diam untuk waktu lama", // 2  hiperaktivitas: gelisah, sulit diam lama
  "Saya sering sakit kepala, sakit perut, atau macam-macam sakit lain", // 3  emosional: sering sakit kepala/perut/mual
  "Kalau saya memiliki mainan CD atau makanan saya biasanya berbagi dengan orang lain", // 4  prososial: mau berbagi
  "Saya menjadi sangat marah dan sering tidak bisa mengendalikan kemarahan saya", // 5  perilaku: sering marah meledak
  "Saya lebih suka sendirian daripada bersama dengan orang-orang yang seumur saya", // 6  teman sebaya: cenderung menyendiri
  "Saya biasanya melakukan apa yang diperintahkan oleh orang lain", // 7  perilaku: penurut (DINILAI TERBALIK)
  "Saya banyak merasa cemas atau khawatir terhadap apapun", // 8  emosional: banyak kekhawatiran
  "Saya selalu siap menolong jika ada orang yang terluka, kevewa atau merasa sakit hati", // 9  prososial: membantu yang sedang sakit/sedih
  "Bila sedang gelisah atau cemas badan saya sering bergerak-gerak tanpa saya sadari", // 10 hiperaktivitas: terus bergerak/menggeliat
  "Saya mempunyai satu teman baik atau lebih", // 11 teman sebaya: punya sahabat (TERBALIK)
  "Saya sering bertengkar dengan orang lain. Saya dapat memaksa orang lain melakukan apa yang saya inginkan", // 12 perilaku: sering berkelahi
  "Saya sering merasa tidak bahagia, sedih atau menangis", // 13 emosional: sering sedih/murung
  "Orang lain seumur saya pada umumnya menyukai saya", // 14 teman sebaya: disukai teman (TERBALIK)
  "Perhatian saya mudah teralihkan. Saya sulit memusatkan perhatian pada apapun", // 15 hiperaktivitas: mudah teralih perhatian
  "Saya merasa gugup dalam situasi baru. Saya mudah kehilangan rasa percaya diri", // 16 emosional: gugup di situasi baru
  "Saya bersikap baik pada anakanak yang lebih muda dari", // 17 prososial: baik pada anak lebih kecil
  "Saya sering dituduh berbohong atau berbuat curang", // 18 perilaku: sering berbohong/curang
  "Saya sering diganggu atau dipermainkan oleh anak-anak atau remaja lainnya", // 19 teman sebaya: diganggu/dirundung
  "Saya sering menawarkan diri untuk membantu orang lain, orang tua, guru, atau anak-anak", // 20 prososial: sukarela membantu
  "Sebelum melakukan sesuatu saya berpikir dahulu tentang akibatnya", // 21 hiperaktivitas: berpikir sebelum bertindak (TERBALIK)
  "Saya mengambil barang yang bukan milik saya dari rumah, sekolah atau dari mana saja", // 22 perilaku: mengambil barang bukan miliknya
  "Saya lebih mudah berteman dengan orang dewasa daripada dengan orang-orang seumur saya", // 23 teman sebaya: lebih cocok dengan orang dewasa
  "Banyak yang saya takuti, saya mudah menjadi takut", // 24 emosional: banyak ketakutan
  "Saya menyelesaikan pekerjaan yang sedang saya lakukan. Saya mempunyai perhatian yang baik terhadap apapun", // 25 hiperaktivitas: menyelesaikan tugas, perhatian baik (TERBALIK)
];

export const CAT_COLOR = {
  Normal: "#4f9d9a",
  Borderline: "#e0a85c",
  Abnormal: "#d9695f",
};

// bands: urutan kiri-kanan pada bar; angka = jumlah nilai skor (sel) pada pita itu
export const SCALES = [
  {
    key: "emotional",
    label: "Gejala Emosional",
    max: 10,
    bands: [
      ["Normal", 6],
      ["Borderline", 1],
      ["Abnormal", 4],
    ],
  },
  {
    key: "conduct",
    label: "Masalah Perilaku",
    max: 10,
    bands: [
      ["Normal", 4],
      ["Borderline", 1],
      ["Abnormal", 6],
    ],
  },
  {
    key: "hyperactivity",
    label: "Hiperaktivitas",
    max: 10,
    bands: [
      ["Normal", 6],
      ["Borderline", 1],
      ["Abnormal", 4],
    ],
  },
  {
    key: "peer",
    label: "Masalah Teman Sebaya",
    max: 10,
    bands: [
      ["Normal", 3],
      ["Borderline", 1],
      ["Abnormal", 7],
    ],
  },
  {
    key: "prosocial",
    label: "Perilaku Prososial",
    max: 10,
    bands: [
      ["Abnormal", 5],
      ["Borderline", 1],
      ["Normal", 5],
    ],
  },
  {
    key: "total",
    label: "Total Kesulitan",
    max: 40,
    bands: [
      ["Normal", 16],
      ["Borderline", 4],
      ["Abnormal", 21],
    ],
  },
];

export const KEC_PALU = [
  "Mantikulore",
  "Palu Barat",
  "Palu Selatan",
  "Palu Timur",
  "Palu Utara",
  "Tatanga",
  "Tawaeli",
  "Ulujadi",
];
export const KAB_SULTENG = [
  "Banggai",
  "Banggai Kepulauan",
  "Banggai Laut",
  "Buol",
  "Donggala",
  "Kota Palu",
  "Morowali",
  "Morowali Utara",
  "Parigi Moutong",
  "Poso",
  "Sigi",
  "Tojo Una-Una",
  "Tolitoli",
];
