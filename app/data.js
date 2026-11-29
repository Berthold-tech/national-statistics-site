// AngkaNusa — Indonesia dalam Angka
// SEMUA angka di bawah ini dari tabel terverifikasi RIS1 (BPS dan rilis resmi).
// Angka yang tidak terverifikasi TIDAK ada di file ini — di situs ia tampil "—".
// Setiap angka membawa sumber + tahunnya; tidak ada angka karangan.

export const META = {
  name: 'AngkaNusa',
  tagline: 'Indonesia dalam Angka',
  country: 'Indonesia',
  updated: '29 Nov 2026',
};

// 5.1 — Indikator headline nasional
export const HEADLINE = [
  { label: 'Jumlah penduduk', value: '284,67', unit: 'juta jiwa', year: 'SUPAS 2025', source: 'BPS, BRS No. 51/05/Th. XXIX (rilis 5 Mei 2026)', page: 'penduduk' },
  { label: 'PDB nominal', value: 'Rp23.821,1', unit: 'triliun', year: '2025', source: 'BPS, rilis 5 Feb 2026', page: 'ekonomi' },
  { label: 'Pertumbuhan ekonomi', value: '5,11', unit: '% (c-to-c)', year: '2025', source: 'BPS, rilis 5 Feb 2026', page: 'ekonomi' },
  { label: 'Inflasi (y-on-y)', value: '1,57', unit: '%', year: '2024', source: 'BPS, rilis 2 Jan 2025', page: 'harga-kerja' },
  { label: 'Pengangguran terbuka (TPT)', value: '4,91', unit: '%', year: 'Agustus 2024', source: 'BPS, Sakernas Agustus 2024', page: 'harga-kerja' },
  { label: 'Indeks Pembangunan Manusia', value: '75,90', unit: '', year: '2025', source: 'BPS, rilis 5 Nov 2025', page: 'kesejahteraan' },
];

// 5.2 — Penduduk (juta jiwa), BPS / SUPAS
export const POP_SERIES = [
  { year: 2010, pop: 237.64 }, { year: 2015, pop: 255.18 }, { year: 2020, pop: 270.20 },
  { year: 2022, pop: 275.77 }, { year: 2023, pop: 278.70 }, { year: 2024, pop: 281.60 },
  { year: 2025, pop: 284.67 },
];
export const POP_FACTS = {
  growth: { value: '1,08', note: '% per tahun (5 tahun terakhir; 2010: 1,43%)', source: 'BPS, SUPAS 2025' },
  dependency: { value: '45,05', note: 'rasio ketergantungan', source: 'BPS, SUPAS 2025' },
};
// Pulau — dari angka SUPAS 2025; "Pulau lain" = 284,67 − 158,41 − 62,32 = 63,94 (aritmetika)
export const ISLANDS = [
  { name: 'Pulau Jawa', pop: 158.41, share: 55.65 },
  { name: 'Pulau Sumatera', pop: 62.32, share: 21.89 },
  { name: 'Pulau lain', pop: 63.94, share: 22.46 },
];

// 5.2 — Ekonomi
export const GDP_SERIES = [
  { year: 2021, gdp: 16977 }, { year: 2022, gdp: 18587 }, { year: 2023, gdp: 20892.4 },
  { year: 2024, gdp: 22139.0 }, { year: 2025, gdp: 23821.1 },
];
export const GROWTH_SERIES = [
  { year: 2021, v: 3.70 }, { year: 2022, v: 5.31 }, { year: 2023, v: 5.05 },
  { year: 2024, v: 5.03 }, { year: 2025, v: 5.11 },
];
export const GDP_CAPITA = [
  { year: 2025, idr: 'Rp83,7 juta', usd: 'US$5.083,4' },
  { year: 2024, idr: 'Rp78,6 juta', usd: 'US$4.960,3' },
];
// Perdagangan 2024 (BPS via Kemenkeu/BKF)
export const TRADE_2024 = [
  { label: 'Ekspor', value: 264.70, unit: 'US$ miliar', change: '+2,29% yoy' },
  { label: 'Impor', value: 233.66, unit: 'US$ miliar', change: '+5,31% yoy' },
  { label: 'Surplus neraca perdagangan', value: 31.04, unit: 'US$ miliar', change: '2023: US$36,89 M' },
];

// 5.2/5.1 — Harga & kerja
export const INFLATION = {
  value: 1.57, year: 2024, note: 'terendah; batas bawah target BI 2,5% ± 1% (rentang 1,5–3,5%)',
  source: 'BPS, rilis 2 Jan 2025',
};
export const TPT = {
  rate: 4.91, unemployed: '7,47 juta orang', employed: '144,64 juta', laborForce: '152,11 juta',
  period: 'Agustus 2024', source: 'BPS, Sakernas Agustus 2024',
  context: [
    { year: 2005, v: 11.2, note: 'puncak historis' },
    { year: 2020, v: 7.35, note: 'puncak pandemi' },
    { year: 2024, v: 4.91, note: 'Agustus 2024' },
  ],
};

// 5.1/5.2/5.4 — Kesejahteraan
export const POVERTY = { rate: 8.57, people: '24,06 juta orang', period: 'September 2024', source: 'BPS (via InfoPublik/Kemenko)' };
export const IPM_SERIES = [
  { year: 2020, v: 72.81 }, { year: 2021, v: 73.16 }, { year: 2022, v: 73.77 },
  { year: 2023, v: 74.39 }, { year: 2024, v: 75.02 }, { year: 2025, v: 75.90 },
];
export const IPM_COMPONENTS_2024 = [
  { label: 'Rata-rata lama sekolah', value: '8,85 tahun' },
  { label: 'Harapan lama sekolah', value: '13,21 tahun' },
  { label: 'Pengeluaran riil per kapita disesuaikan', value: 'Rp12.341.000 / tahun' },
  { label: 'Umur harapan hidup', value: '—', note: 'sumber BPS berbeda (74,15 vs 73,9 tahun) — belum ditampilkan' },
];
export const IPM_DKI = [
  { year: 2023, v: 83.55 }, { year: 2024, v: 84.15 }, { year: 2025, v: 85.05 },
];

// 5.3 — 10 provinsi berpenduduk terbesar, pertengahan 2024 (BPS)
// Kepadatan hanya untuk 6 provinsi yang terverifikasi; sisanya "—".
export const PROVINCES = [
  { rank: 1, name: 'Jawa Barat', pop: 50.35, density: 1359 },
  { rank: 2, name: 'Jawa Timur', pop: 41.81, density: 870 },
  { rank: 3, name: 'Jawa Tengah', pop: 37.89, density: 1104 },
  { rank: 4, name: 'Sumatera Utara', pop: 15.59, density: null },
  { rank: 5, name: 'Banten', pop: 12.43, density: 1329 },
  { rank: 6, name: 'DKI Jakarta', pop: 10.68, density: 16165 },
  { rank: 7, name: 'Sulawesi Selatan', pop: 9.46, density: null },
  { rank: 8, name: 'Lampung', pop: 9.42, density: null },
  { rank: 9, name: 'Sumatera Selatan', pop: 8.84, density: null },
  { rank: 10, name: 'Riau', pop: 6.73, density: null },
];
export const PROVINCE_SOURCE = 'BPS, Infografis 2024 (pertengahan 2024); total nasional 281,6 juta jiwa (Juni 2024). Kepadatan: BPS 2024.';
export const PROVINCE_NOTE = 'Hanya 10 provinsi terbesar yang datanya terverifikasi. Provinsi lain tidak ditampilkan dengan angka — bukan nol, melainkan belum terverifikasi di sini.';

// Sumber lengkap untuk halaman Tentang
export const SOURCES = [
  { what: 'Jumlah penduduk, laju pertumbuhan, sebaran pulau, rasio ketergantungan (SUPAS 2025)', source: 'BPS, BRS No. 51/05/Th. XXIX, rilis 5 Mei 2026' },
  { what: 'Deret penduduk 2010–2024', source: 'BPS (dirangkum GoodStats dari tabel BPS)' },
  { what: 'PDB nominal & per kapita, pertumbuhan ekonomi 2021–2025', source: 'BPS, rilis 5 Feb 2026 & 5 Feb 2025; publikasi Pendapatan Nasional 2021–2025' },
  { what: 'Inflasi 2024', source: 'BPS, rilis 2 Jan 2025' },
  { what: 'TPT, angkatan kerja, penduduk bekerja (Agustus 2024)', source: 'BPS, Sakernas Agustus 2024' },
  { what: 'TPT 2005 (puncak historis)', source: 'Studi UGM/IZA 2026' },
  { what: 'Kemiskinan September 2024', source: 'BPS (via InfoPublik / Kemenko)' },
  { what: 'IPM 2020–2025 & komponen 2024', source: 'BPS, rilis 5 Nov 2025; BRS No. 85/11/Th. XXVII' },
  { what: 'IPM DKI Jakarta 2023–2025', source: 'BPS via GoodStats' },
  { what: 'Ekspor, impor, surplus perdagangan 2024', source: 'BPS via Kemenkeu (BKF)' },
  { what: '10 provinsi terbesar & kepadatan', source: 'BPS, Infografis 2024' },
];

// Yang sengaja TIDAK ditampilkan (angka belum terverifikasi) — ditampilkan sebagai "—" di situs
export const NOT_SHOWN = [
  'Rasio gini 2024',
  'Inflasi tahunan 2020–2023',
  'TPT tahunan 2021–2023 dan TPT per provinsi',
  'Kemiskinan per provinsi dan garis kemiskinan',
  'PDB sektoral dan PDB per provinsi',
  'IPM per provinsi selain DKI Jakarta',
  'Umur harapan hidup (dua sumber BPS berbeda)',
];
