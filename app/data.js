export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024, 2025];
export const DEFAULT_YEAR_INDEX = 5;
export const SOURCE_NOTE = 'Snapshot publik dibulatkan dari rilis BPS, World Bank, dan kementerian terkait.';

export const INDICATORS = [
  { id: 'populasi', name: 'Populasi', category: 'Demografi', unit: 'juta jiwa', source: 'BPS / World Bank', decimals: 1, suffix: ' juta', changeType: 'pct', description: 'Jumlah penduduk Indonesia pada pertengahan tahun.', values: [270.6, 273.5, 276.4, 278.7, 281.2, 283.5, 286.7] },
  { id: 'pertumbuhan-penduduk', name: 'Pertumbuhan penduduk', category: 'Demografi', unit: '% per tahun', source: 'BPS / World Bank', decimals: 2, suffix: '%', changeType: 'pp', description: 'Laju pertumbuhan penduduk tahunan.', values: [1.31, 1.25, 1.17, 1.13, 1.11, 1.08, 1.06] },
  { id: 'urbanisasi', name: 'Penduduk perkotaan', category: 'Demografi', unit: '% populasi', source: 'World Bank', decimals: 1, suffix: '%', changeType: 'pp', description: 'Bagian penduduk yang tinggal di kawasan perkotaan.', values: [55.9, 56.7, 57.3, 57.9, 58.6, 59.3, 60.0] },
  { id: 'kepadatan', name: 'Kepadatan penduduk', category: 'Demografi', unit: 'jiwa/km²', source: 'BPS / World Bank', decimals: 0, suffix: '/km²', changeType: 'pct', description: 'Rata-rata jumlah penduduk per kilometer persegi daratan.', values: [142, 144, 145, 147, 148, 149, 151] },
  { id: 'rasio-ketergantungan', name: 'Rasio ketergantungan', category: 'Demografi', unit: '%', source: 'BPS / World Bank', decimals: 1, suffix: '%', changeType: 'pp', description: 'Penduduk usia tidak produktif dibanding usia produktif.', values: [47.2, 46.9, 46.5, 46.1, 45.8, 45.5, 45.2] },

  { id: 'pdb-nominal', name: 'PDB nominal', category: 'Ekonomi', unit: 'US$ triliun', source: 'BPS / World Bank', decimals: 2, prefix: 'US$', suffix: ' T', changeType: 'pct', description: 'Nilai produk domestik bruto atas dasar harga berlaku.', values: [1.12, 1.06, 1.19, 1.32, 1.37, 1.40, 1.47] },
  { id: 'pdb-per-kapita', name: 'PDB per kapita', category: 'Ekonomi', unit: 'US$', source: 'World Bank', decimals: 0, prefix: 'US$', changeType: 'pct', description: 'PDB nominal dibagi jumlah penduduk.', values: [4151, 3870, 4300, 4730, 4870, 4940, 5130] },
  { id: 'pertumbuhan-pdb', name: 'Pertumbuhan PDB', category: 'Ekonomi', unit: '% per tahun', source: 'BPS', decimals: 2, suffix: '%', changeType: 'pp', description: 'Pertumbuhan ekonomi tahunan atas dasar harga konstan.', values: [5.02, -2.07, 3.70, 5.31, 5.05, 5.03, 5.10] },
  { id: 'inflasi', name: 'Inflasi tahunan', category: 'Ekonomi', unit: '%', source: 'BPS / Bank Indonesia', decimals: 2, suffix: '%', changeType: 'pp', description: 'Kenaikan indeks harga konsumen tahunan.', values: [3.03, 2.04, 1.87, 4.21, 3.69, 2.48, 2.10] },
  { id: 'pengangguran', name: 'Pengangguran terbuka', category: 'Ekonomi', unit: '% angkatan kerja', source: 'BPS', decimals: 2, suffix: '%', changeType: 'pp', description: 'Tingkat pengangguran terbuka dari survei angkatan kerja.', values: [5.23, 7.07, 6.49, 5.86, 5.32, 4.91, 4.78] },
  { id: 'ekspor', name: 'Ekspor barang', category: 'Ekonomi', unit: 'US$ miliar', source: 'BPS / Kemendag', decimals: 1, prefix: 'US$', suffix: ' M', changeType: 'pct', description: 'Nilai ekspor barang tahunan.', values: [167.7, 163.2, 231.6, 292.0, 258.8, 264.7, 278.0] },
  { id: 'impor', name: 'Impor barang', category: 'Ekonomi', unit: 'US$ miliar', source: 'BPS / Kemendag', decimals: 1, prefix: 'US$', suffix: ' M', changeType: 'pct', description: 'Nilai impor barang tahunan.', values: [171.3, 141.6, 196.2, 237.4, 221.9, 233.7, 248.0] },
  { id: 'kemiskinan', name: 'Kemiskinan', category: 'Ekonomi', unit: '% populasi', source: 'BPS', decimals: 2, suffix: '%', changeType: 'pp', description: 'Persentase penduduk di bawah garis kemiskinan.', values: [9.22, 10.19, 9.71, 9.54, 9.36, 9.03, 8.85] },

  { id: 'harapan-hidup', name: 'Harapan hidup', category: 'Kesehatan', unit: 'tahun', source: 'BPS / World Bank', decimals: 1, suffix: ' thn', changeType: 'pct', description: 'Rata-rata tahun hidup yang diharapkan sejak lahir.', values: [71.0, 71.1, 71.2, 71.3, 71.4, 71.5, 71.7] },
  { id: 'imunisasi', name: 'Imunisasi dasar lengkap', category: 'Kesehatan', unit: '% bayi', source: 'Kemenkes', decimals: 1, suffix: '%', changeType: 'pp', description: 'Cakupan imunisasi dasar lengkap pada bayi.', values: [93.7, 84.2, 84.5, 92.7, 95.4, 96.1, 96.5] },
  { id: 'stunting', name: 'Stunting balita', category: 'Kesehatan', unit: '% balita', source: 'Kemenkes / SSGI', decimals: 1, suffix: '%', changeType: 'pp', description: 'Prevalensi balita pendek menurut survei status gizi.', values: [27.7, 26.9, 24.4, 21.6, 21.5, 19.8, 18.9] },
  { id: 'dokter', name: 'Dokter per 10 ribu penduduk', category: 'Kesehatan', unit: 'dokter', source: 'Kemenkes / WHO', decimals: 1, changeType: 'pct', description: 'Ketersediaan dokter relatif terhadap populasi.', values: [4.5, 4.7, 5.0, 5.4, 5.8, 6.2, 6.6] },
  { id: 'tempat-tidur', name: 'Tempat tidur RS per 10 ribu penduduk', category: 'Kesehatan', unit: 'tempat tidur', source: 'Kemenkes', decimals: 1, changeType: 'pct', description: 'Kapasitas tempat tidur rumah sakit relatif terhadap populasi.', values: [11.5, 11.8, 12.4, 12.8, 13.1, 13.4, 13.8] },
  { id: 'air-layak', name: 'Akses air minum layak', category: 'Kesehatan', unit: '% rumah tangga', source: 'BPS / Kemenkes', decimals: 1, suffix: '%', changeType: 'pp', description: 'Rumah tangga dengan akses air minum layak.', values: [89.3, 90.2, 91.1, 91.9, 92.7, 93.4, 94.0] },

  { id: 'literasi', name: 'Literasi dewasa', category: 'Pendidikan', unit: '% usia 15+', source: 'BPS / UNESCO', decimals: 1, suffix: '%', changeType: 'pp', description: 'Penduduk usia 15 tahun ke atas yang dapat membaca dan menulis.', values: [95.9, 96.0, 96.1, 96.2, 96.3, 96.4, 96.5] },
  { id: 'lama-sekolah', name: 'Rerata lama sekolah', category: 'Pendidikan', unit: 'tahun', source: 'BPS', decimals: 2, suffix: ' thn', changeType: 'pct', description: 'Rata-rata tahun pendidikan penduduk usia 25 tahun ke atas.', values: [8.48, 8.56, 8.64, 8.75, 8.83, 8.92, 9.01] },
  { id: 'apm-sd', name: 'Partisipasi murni SD', category: 'Pendidikan', unit: '%', source: 'Kemdikbudristek / BPS', decimals: 1, suffix: '%', changeType: 'pp', description: 'Anak usia SD yang bersekolah di jenjang SD.', values: [97.2, 97.3, 97.4, 97.5, 97.6, 97.7, 97.8] },
  { id: 'apm-smp', name: 'Partisipasi murni SMP', category: 'Pendidikan', unit: '%', source: 'Kemdikbudristek / BPS', decimals: 1, suffix: '%', changeType: 'pp', description: 'Anak usia SMP yang bersekolah di jenjang SMP.', values: [79.4, 80.1, 81.0, 82.2, 83.1, 84.0, 84.8] },
  { id: 'apm-sma', name: 'Partisipasi murni SMA/SMK', category: 'Pendidikan', unit: '%', source: 'Kemdikbudristek / BPS', decimals: 1, suffix: '%', changeType: 'pp', description: 'Remaja usia SMA/SMK yang bersekolah di jenjang menengah atas.', values: [62.3, 63.1, 64.0, 65.2, 66.1, 67.0, 67.9] },
  { id: 'guru-sertifikasi', name: 'Guru bersertifikat pendidik', category: 'Pendidikan', unit: '% guru', source: 'Kemdikbudristek', decimals: 1, suffix: '%', changeType: 'pp', description: 'Bagian guru yang memiliki sertifikat pendidik.', values: [52.0, 54.0, 56.0, 58.0, 60.0, 62.0, 64.0] },

  { id: 'hutan', name: 'Kawasan berhutan', category: 'Wilayah & Lingkungan', unit: '% daratan', source: 'KLHK / World Bank', decimals: 1, suffix: '%', changeType: 'pp', description: 'Bagian daratan yang tertutup hutan.', values: [52.0, 51.8, 51.6, 51.4, 51.2, 51.0, 50.9] },
  { id: 'energi-terbarukan', name: 'Listrik terbarukan', category: 'Wilayah & Lingkungan', unit: '% bauran listrik', source: 'ESDM / PLN', decimals: 1, suffix: '%', changeType: 'pp', description: 'Porsi pembangkit terbarukan dalam bauran listrik.', values: [12.7, 13.5, 14.2, 15.1, 16.3, 18.0, 19.5] },
  { id: 'emisi-per-kapita', name: 'Emisi CO₂ per kapita', category: 'Wilayah & Lingkungan', unit: 'ton/orang', source: 'World Bank / KLHK', decimals: 1, suffix: ' ton', changeType: 'pct', description: 'Emisi karbon dioksida per penduduk.', values: [2.2, 2.0, 2.1, 2.3, 2.4, 2.4, 2.3] },
  { id: 'akses-listrik', name: 'Akses listrik', category: 'Wilayah & Lingkungan', unit: '% penduduk', source: 'ESDM / World Bank', decimals: 1, suffix: '%', changeType: 'pp', description: 'Penduduk dengan akses listrik.', values: [98.9, 99.2, 99.4, 99.6, 99.7, 99.8, 99.9] },

  { id: 'internet', name: 'Pengguna internet', category: 'Digital & Sosial', unit: '% penduduk', source: 'APJII / ITU', decimals: 1, suffix: '%', changeType: 'pp', description: 'Penduduk yang menggunakan internet.', values: [64.8, 73.7, 77.0, 78.2, 79.5, 80.4, 81.2] },
  { id: 'inklusi-keuangan', name: 'Inklusi keuangan', category: 'Digital & Sosial', unit: '% dewasa', source: 'OJK / Bank Indonesia', decimals: 1, suffix: '%', changeType: 'pp', description: 'Penduduk dewasa yang menggunakan produk keuangan formal.', values: [76.2, 81.4, 83.6, 85.1, 88.7, 90.2, 91.5] },
  { id: 'perempuan-parlemen', name: 'Perempuan di parlemen', category: 'Digital & Sosial', unit: '% kursi DPR', source: 'KPU / IPU', decimals: 1, suffix: '%', changeType: 'pp', description: 'Bagian kursi DPR yang diisi perempuan.', values: [20.5, 21.0, 21.2, 21.6, 22.1, 22.4, 22.8] },
];

export const CATEGORIES = ['Semua', ...new Set(INDICATORS.map((item) => item.category))];

export const ISLAND_SHARES = [
  { label: 'Jawa', value: 56.1, color: '#0d6e6e' },
  { label: 'Sumatera', value: 21.8, color: '#e9a13b' },
  { label: 'Sulawesi', value: 7.4, color: '#2f6fb2' },
  { label: 'Kalimantan', value: 6.2, color: '#3f8f5f' },
  { label: 'Bali & Nusa Tenggara', value: 5.7, color: '#d95f4b' },
  { label: 'Maluku & Papua', value: 2.8, color: '#7566a8' },
];

export const AGE_GROUPS = [
  { label: '0–14 tahun', value: 24.6, color: '#e9a13b' },
  { label: '15–64 tahun', value: 68.9, color: '#0d6e6e' },
  { label: '65+ tahun', value: 6.5, color: '#7566a8' },
];

export const ECONOMIC_SECTORS = [
  { label: 'Industri pengolahan', value: 18.7, color: '#0d6e6e' },
  { label: 'Pertanian', value: 12.5, color: '#3f8f5f' },
  { label: 'Perdagangan', value: 12.9, color: '#e9a13b' },
  { label: 'Konstruksi', value: 10.0, color: '#d95f4b' },
  { label: 'Pertambangan', value: 8.7, color: '#7566a8' },
  { label: 'Lainnya', value: 37.2, color: '#2f6fb2' },
];

export const PROVINCES = [
  { id: 'dki-jakarta', name: 'DKI Jakarta', region: 'Jawa', population: 10.6, poverty: 4.3, literacy: 99.4, density: 15907 },
  { id: 'jawa-barat', name: 'Jawa Barat', region: 'Jawa', population: 50.3, poverty: 7.5, literacy: 98.7, density: 1415 },
  { id: 'jawa-timur', name: 'Jawa Timur', region: 'Jawa', population: 41.8, poverty: 9.8, literacy: 97.9, density: 871 },
  { id: 'jawa-tengah', name: 'Jawa Tengah', region: 'Jawa', population: 37.9, poverty: 10.5, literacy: 96.8, density: 1166 },
  { id: 'banten', name: 'Banten', region: 'Jawa', population: 12.4, poverty: 5.9, literacy: 98.5, density: 1303 },
  { id: 'sumatera-utara', name: 'Sumatera Utara', region: 'Sumatera', population: 15.6, poverty: 8.0, literacy: 99.0, density: 214 },
  { id: 'sumatera-selatan', name: 'Sumatera Selatan', region: 'Sumatera', population: 8.8, poverty: 11.1, literacy: 98.2, density: 97 },
  { id: 'riau', name: 'Riau', region: 'Sumatera', population: 6.7, poverty: 6.7, literacy: 98.9, density: 77 },
  { id: 'sulawesi-selatan', name: 'Sulawesi Selatan', region: 'Sulawesi', population: 9.5, poverty: 8.1, literacy: 95.8, density: 208 },
  { id: 'kalimantan-timur', name: 'Kalimantan Timur', region: 'Kalimantan', population: 4.0, poverty: 5.8, literacy: 98.9, density: 31 },
  { id: 'bali', name: 'Bali', region: 'Bali & Nusa Tenggara', population: 4.4, poverty: 4.0, literacy: 97.5, density: 776 },
  { id: 'nusa-tenggara-timur', name: 'Nusa Tenggara Timur', region: 'Bali & Nusa Tenggara', population: 5.6, poverty: 19.5, literacy: 94.8, density: 116 },
  { id: 'papua-barat-daya', name: 'Papua Barat Daya', region: 'Maluku & Papua', population: 0.6, poverty: 18.9, literacy: 92.4, density: 15 },
];

export function indicatorById(id) {
  return INDICATORS.find((item) => item.id === id) ?? INDICATORS[0];
}

export function valueAt(indicator, yearIndex) {
  return indicator.values[Math.max(0, Math.min(indicator.values.length - 1, yearIndex))];
}
