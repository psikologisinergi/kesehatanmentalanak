export const OPTIONS = [
  { v: 0, label: 'Tidak benar' },
  { v: 1, label: 'Agak benar' },
  { v: 2, label: 'Pasti benar' },
]

// TEMPEL TEKS RESMI SDQ versi Indonesia (laporan diri 11-17 th) dari sdqinfo.org.
// Urutan HARUS butir 1-25. Teks resmi tidak boleh diubah. Komentar = topik butir untuk membantu mencocokkan.
export const ITEMS = [
  '', // 1  prososial: peduli perasaan orang lain
  '', // 2  hiperaktivitas: gelisah, sulit diam lama
  '', // 3  emosional: sering sakit kepala/perut/mual
  '', // 4  prososial: mau berbagi
  '', // 5  perilaku: sering marah meledak
  '', // 6  teman sebaya: cenderung menyendiri
  '', // 7  perilaku: penurut (DINILAI TERBALIK)
  '', // 8  emosional: banyak kekhawatiran
  '', // 9  prososial: membantu yang sedang sakit/sedih
  '', // 10 hiperaktivitas: terus bergerak/menggeliat
  '', // 11 teman sebaya: punya sahabat (TERBALIK)
  '', // 12 perilaku: sering berkelahi
  '', // 13 emosional: sering sedih/murung
  '', // 14 teman sebaya: disukai teman (TERBALIK)
  '', // 15 hiperaktivitas: mudah teralih perhatian
  '', // 16 emosional: gugup di situasi baru
  '', // 17 prososial: baik pada anak lebih kecil
  '', // 18 perilaku: sering berbohong/curang
  '', // 19 teman sebaya: diganggu/dirundung
  '', // 20 prososial: sukarela membantu
  '', // 21 hiperaktivitas: berpikir sebelum bertindak (TERBALIK)
  '', // 22 perilaku: mengambil barang bukan miliknya
  '', // 23 teman sebaya: lebih cocok dengan orang dewasa
  '', // 24 emosional: banyak ketakutan
  '', // 25 hiperaktivitas: menyelesaikan tugas, perhatian baik (TERBALIK)
]

export const CAT_COLOR = { Normal: '#4f9d9a', Borderline: '#e0a85c', Abnormal: '#d9695f' }

// bands: urutan kiri-kanan pada bar; angka = jumlah nilai skor (sel) pada pita itu
export const SCALES = [
  { key: 'emotional', label: 'Gejala Emosional', max: 10, bands: [['Normal', 6], ['Borderline', 1], ['Abnormal', 4]] },
  { key: 'conduct', label: 'Masalah Perilaku', max: 10, bands: [['Normal', 4], ['Borderline', 1], ['Abnormal', 6]] },
  { key: 'hyperactivity', label: 'Hiperaktivitas', max: 10, bands: [['Normal', 6], ['Borderline', 1], ['Abnormal', 4]] },
  { key: 'peer', label: 'Masalah Teman Sebaya', max: 10, bands: [['Normal', 3], ['Borderline', 1], ['Abnormal', 7]] },
  { key: 'prosocial', label: 'Perilaku Prososial', max: 10, bands: [['Abnormal', 5], ['Borderline', 1], ['Normal', 5]] },
  { key: 'total', label: 'Total Kesulitan', max: 40, bands: [['Normal', 16], ['Borderline', 4], ['Abnormal', 21]] },
]

export const KEC_PALU = ['Mantikulore', 'Palu Barat', 'Palu Selatan', 'Palu Timur', 'Palu Utara', 'Tatanga', 'Tawaeli', 'Ulujadi']
export const KAB_SULTENG = ['Banggai', 'Banggai Kepulauan', 'Banggai Laut', 'Buol', 'Donggala', 'Kota Palu', 'Morowali', 'Morowali Utara', 'Parigi Moutong', 'Poso', 'Sigi', 'Tojo Una-Una', 'Tolitoli']
