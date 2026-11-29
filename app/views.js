// Renderer per halaman AngkaNusa. Semua angka datang dari data.js.
import * as D from './data.js';
import { lineChart, barChart, hbarChart, donut, fmt, fmtInt, PALETTE } from './charts.js';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function srcLine(text) { return `<p class="src">Sumber: ${esc(text)}</p>`; }
function csvBtn(id, label = 'Unduh CSV') { return `<button class="btn" data-csv="${id}">${label}</button>`; }
function card(h) {
  return `<a class="stat" href="#/${h.page}"><span class="stat-label">${h.label}</span>
    <span class="stat-value">${h.value}<span class="stat-unit"> ${h.unit}</span></span>
    <span class="stat-year">${h.year} · ${esc(h.source)}</span></a>`;
}
function topicCard(href, title, desc) {
  return `<a class="topic" href="#/${href}"><strong>${title}</strong><span>${desc}</span><span class="go">Buka →</span></a>`;
}

// ---------- CSV ----------
const CSV = {
  penduduk: () => [
    ['Tahun', 'Penduduk (juta jiwa)'],
    ...D.POP_SERIES.map(p => [p.year, p.pop]),
    [], ['Pulau', 'Penduduk (juta)', 'Pangsa (%)'],
    ...D.ISLANDS.map(i => [i.name, i.pop, i.share]),
  ],
  ekonomi: () => [
    ['Tahun', 'PDB nominal (Rp triliun)', 'Pertumbuhan ekonomi (%)'],
    ...D.GDP_SERIES.map((g, i) => [g.year, g.gdp, D.GROWTH_SERIES[i].v]),
    [], ['Perdagangan 2024', 'Nilai (US$ miliar)', 'Keterangan'],
    ...D.TRADE_2024.map(t => [t.label, t.value, t.change]),
  ],
  'harga-kerja': () => [
    ['Indikator', 'Nilai', 'Periode'],
    ['Inflasi (y-on-y)', D.INFLATION.value + '%', '2024'],
    ['TPT', D.TPT.rate + '%', 'Agustus 2024'],
    ['Pengangguran', D.TPT.unemployed, 'Agustus 2024'],
    ['Penduduk bekerja', D.TPT.employed, 'Agustus 2024'],
    ['Angkatan kerja', D.TPT.laborForce, 'Agustus 2024'],
  ],
  kesejahteraan: () => [
    ['Tahun', 'IPM'],
    ...D.IPM_SERIES.map(p => [p.year, p.v]),
    [], ['Komponen IPM 2024', 'Nilai'],
    ...D.IPM_COMPONENTS_2024.map(c => [c.label, c.value]),
    [], ['IPM DKI Jakarta', 'Nilai'],
    ...D.IPM_DKI.map(p => [p.year, p.v]),
  ],
  provinsi: () => [
    ['Peringkat', 'Provinsi', 'Penduduk (juta, 2024)', 'Kepadatan (jiwa/km2)'],
    ...D.PROVINCES.map(p => [p.rank, p.name, p.pop, p.density ?? '—']),
  ],
};
function downloadCSV(key) {
  const rows = CSV[key]();
  const text = rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\r\n');
  const blob = new Blob([text], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `angkanusa-${key}.csv`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// ---------- Halaman ----------
function home() {
  return `
  <section class="hero">
    <p class="kicker">Portal statistik nasional · Data BPS 2024–2025</p>
    <h1>Indonesia dalam Angka <span>2025</span></h1>
    <p class="lede">Enam angka utama, tujuh halaman, satu sumber: Badan Pusat Statistik.
    Setiap angka di situs ini mencantumkan tahun dan sumbernya — angka yang belum
    terverifikasi kami tulis “—”, bukan kami karang.</p>
  </section>
  <section class="stats">${D.HEADLINE.map(card).join('')}</section>
  <section class="grid2">
    <div class="panel"><h2>Penduduk 2010–2025</h2>
      ${lineChart(D.POP_SERIES.map(p => ({ x: p.year, y: p.pop })), { label: 'Jumlah penduduk Indonesia 2010–2025', dec: 0, showValues: false })}
      ${srcLine('BPS (SUPAS 2025; deret 2010–2024 dirangkum GoodStats dari tabel BPS).')}
      <p><a class="btn" href="#/penduduk">Lihat halaman Penduduk →</a></p></div>
    <div class="panel"><h2>PDB nominal 2021–2025</h2>
      ${barChart(D.GDP_SERIES.map(g => ({ x: g.year, v: g.gdp, label: fmtInt(g.gdp) })), { label: 'PDB nominal Indonesia 2021–2025 dalam Rp triliun' })}
      ${srcLine('BPS, rilis 5 Feb 2026 & 5 Feb 2025.')}
      <p><a class="btn" href="#/ekonomi">Lihat halaman Ekonomi →</a></p></div>
  </section>
  <section class="panel"><h2>Di mana penduduk tinggal?</h2>
    <div class="donut-row">
      ${donut(D.ISLANDS.map((i, k) => ({ v: i.pop, color: [PALETTE.dark, PALETTE.green, PALETTE.light][k] })), { center: '284,67 jt', centerSub: 'jiwa · SUPAS 2025', label: 'Sebaran penduduk per pulau' })}
      <ul class="legend">${D.ISLANDS.map((i, k) => `<li><i style="background:${[PALETTE.dark, PALETTE.green, PALETTE.light][k]}"></i><strong>${i.name}</strong> — ${fmt(i.pop)} juta jiwa (${fmt(i.share)}%)</li>`).join('')}</ul>
    </div>
    ${srcLine('BPS, SUPAS 2025. “Pulau lain” = 284,67 − 158,41 − 62,32 = 63,94 juta (aritmetika dari angka BPS).')}
  </section>
  <section><h2>Jelajahi topik</h2><div class="topics">
    ${topicCard('penduduk', 'Penduduk', '284,67 juta jiwa · Jawa 55,65% · 10 provinsi terbesar')}
    ${topicCard('ekonomi', 'Ekonomi', 'PDB Rp23.821,1 T · tumbuh 5,11% · ekspor–impor 2024')}
    ${topicCard('harga-kerja', 'Harga & Kerja', 'Inflasi 1,57% · pengangguran 4,91% · angkatan kerja 152,11 jt')}
    ${topicCard('kesejahteraan', 'Kesejahteraan', 'Kemiskinan 8,57% · IPM 75,90 · komponen IPM 2024')}
    ${topicCard('provinsi', 'Provinsi', 'Tabel 10 provinsi terbesar — bisa diurutkan & dicari')}
    ${topicCard('tentang', 'Tentang & Sumber', 'Metodologi, daftar sumber, dan apa yang tidak kami tampilkan')}
  </div></section>`;
}

function penduduk() {
  return `
  <h1>Penduduk</h1>
  <p class="lede">Indonesia berpenduduk <strong>284,67 juta jiwa</strong> (SUPAS 2025) dan tumbuh
  <strong>1,08% per tahun</strong> — lebih lambat dari 1,43% pada 2010.</p>
  <section class="stats">
    <div class="stat"><span class="stat-label">Jumlah penduduk</span><span class="stat-value">284,67<span class="stat-unit"> juta jiwa</span></span><span class="stat-year">SUPAS 2025 · BPS</span></div>
    <div class="stat"><span class="stat-label">Laju pertumbuhan</span><span class="stat-value">1,08<span class="stat-unit"> % / tahun</span></span><span class="stat-year">5 tahun terakhir (2010: 1,43%) · BPS</span></div>
    <div class="stat"><span class="stat-label">Rasio ketergantungan</span><span class="stat-value">45,05</span><span class="stat-year">SUPAS 2025 · BPS</span></div>
  </section>
  <section class="panel"><h2>Jumlah penduduk 2010–2025 (juta jiwa)</h2>
    ${lineChart(D.POP_SERIES.map(p => ({ x: p.year, y: p.pop })), { label: 'Jumlah penduduk 2010–2025', dec: 0, showValues: true })}
    ${srcLine('BPS — SUPAS 2025 untuk 2025; deret 2010–2024 dirangkum GoodStats dari tabel BPS.')}
    <p>${csvBtn('penduduk')}</p></section>
  <section class="grid2">
    <div class="panel"><h2>Sebaran per pulau</h2>
      ${donut(D.ISLANDS.map((i, k) => ({ v: i.pop, color: [PALETTE.dark, PALETTE.green, PALETTE.light][k] })), { center: '55,65%', centerSub: 'penduduk di Jawa', label: 'Sebaran penduduk per pulau' })}
      <ul class="legend">${D.ISLANDS.map((i, k) => `<li><i style="background:${[PALETTE.dark, PALETTE.green, PALETTE.light][k]}"></i><strong>${i.name}</strong> — ${fmt(i.pop)} juta (${fmt(i.share)}%)</li>`).join('')}</ul>
      ${srcLine('BPS, SUPAS 2025.')}
    </div>
    <div class="panel"><h2>10 provinsi terbesar (2024)</h2>
      ${hbarChart(D.PROVINCES.map(p => ({ name: p.name, v: p.pop, label: fmt(p.pop) + ' jt' })), { label: 'Sepuluh provinsi berpenduduk terbesar 2024' })}
      ${srcLine('BPS, Infografis 2024 (pertengahan 2024).')}
      <p><a class="btn" href="#/provinsi">Tabel lengkap & urutkan →</a></p></div>
  </section>`;
}

function ekonomi() {
  return `
  <h1>Ekonomi</h1>
  <p class="lede">PDB Indonesia <strong>Rp23.821,1 triliun</strong> pada 2025, tumbuh
  <strong>5,11%</strong> — sedikit di atas 5,03% pada 2024.</p>
  <section class="stats">
    <div class="stat"><span class="stat-label">PDB nominal</span><span class="stat-value">Rp23.821,1<span class="stat-unit"> triliun</span></span><span class="stat-year">2025 · BPS</span></div>
    <div class="stat"><span class="stat-label">PDB per kapita</span><span class="stat-value">Rp83,7<span class="stat-unit"> juta</span></span><span class="stat-year">2025 · US$5.083,4 · BPS</span></div>
    <div class="stat"><span class="stat-label">Pertumbuhan ekonomi</span><span class="stat-value">5,11<span class="stat-unit"> %</span></span><span class="stat-year">2025 (2024: 5,03%) · BPS</span></div>
  </section>
  <section class="grid2">
    <div class="panel"><h2>PDB nominal 2021–2025 (Rp triliun)</h2>
      ${barChart(D.GDP_SERIES.map(g => ({ x: g.year, v: g.gdp, label: fmtInt(g.gdp) })), { label: 'PDB nominal 2021–2025' })}
      ${srcLine('BPS, rilis 5 Feb 2026 & 5 Feb 2025.')}
    </div>
    <div class="panel"><h2>Pertumbuhan ekonomi (% per tahun)</h2>
      ${barChart(D.GROWTH_SERIES.map(g => ({ x: g.year, v: g.v, label: fmt(g.v) + '%', color: g.v >= 5 ? PALETTE.green : PALETTE.gold })), { label: 'Pertumbuhan ekonomi 2021–2025', dec: 2 })}
      ${srcLine('BPS; publikasi Pendapatan Nasional 2021–2025.')}
    </div>
  </section>
  <section class="panel"><h2>Perdagangan luar negeri 2024</h2>
    <div class="trade">
      ${D.TRADE_2024.map(t => `<div class="trade-item"><span class="trade-label">${t.label}</span><span class="trade-value">US$${fmt(t.value)} M</span><span class="trade-note">${t.change}</span></div>`).join('')}
    </div>
    ${barChart(D.TRADE_2024.slice(0, 2).map(t => ({ x: t.label, v: t.value, label: 'US$' + fmt(t.value) + ' M' })), { label: 'Ekspor dan impor 2024', dec: 2 })}
    ${srcLine('BPS via Kemenkeu (BKF). Surplus 2024 US$31,04 M; 2023 US$36,89 M.')}
    <p>${csvBtn('ekonomi')}</p></section>
  <section class="panel"><h2>Kalkulator: PDB per kapita per bulan</h2>
    <p>PDB per kapita 2025 adalah Rp83,7 juta per tahun — sekitar <strong>Rp6,98 juta per bulan</strong>.
    Bandingkan dengan pengeluaran bulananmu:</p>
    <label class="calc">Pengeluaran saya per bulan (Rp)
      <input id="calc-in" type="number" min="0" step="100000" value="5000000" inputmode="numeric">
    </label>
    <button class="btn" id="calc-go">Hitung</button>
    <p id="calc-out" class="calc-out" aria-live="polite"></p>
    ${srcLine('Hitungan dari PDB per kapita BPS 2025 (Rp83,7 juta ÷ 12). Ini perbandingan kasar, bukan ukuran kesejahteraan individu.')}
  </section>`;
}

function hargaKerja() {
  return `
  <h1>Harga &amp; Kerja</h1>
  <p class="lede">Inflasi 2024 hanya <strong>1,57%</strong> — di batas bawah target Bank Indonesia.
  Pengangguran terbuka <strong>4,91%</strong> pada Agustus 2024.</p>
  <section class="stats">
    <div class="stat"><span class="stat-label">Inflasi (y-on-y)</span><span class="stat-value">1,57<span class="stat-unit"> %</span></span><span class="stat-year">2024 · BPS</span></div>
    <div class="stat"><span class="stat-label">Target inflasi BI</span><span class="stat-value">2,5<span class="stat-unit"> % ± 1%</span></span><span class="stat-year">Rentang 1,5–3,5%</span></div>
    <div class="stat"><span class="stat-label">TPT</span><span class="stat-value">4,91<span class="stat-unit"> %</span></span><span class="stat-year">Agustus 2024 · BPS Sakernas</span></div>
  </section>
  <section class="grid2">
    <div class="panel"><h2>Inflasi vs target BI (2024)</h2>
      ${hbarChart([
        { name: 'Batas bawah target', v: 1.5, label: '1,5%', color: PALETTE.light },
        { name: 'Inflasi 2024', v: 1.57, label: '1,57%', color: PALETTE.green },
        { name: 'Target BI', v: 2.5, label: '2,5%', color: PALETTE.gold },
        { name: 'Batas atas target', v: 3.5, label: '3,5%', color: PALETTE.light },
      ], { label: 'Inflasi 2024 dibandingkan target Bank Indonesia', dec: 2 })}
      <p>Inflasi 2024 sebesar 1,57% adalah yang terendah dalam deret yang kami verifikasi,
      dan berada tepat di batas bawah rentang target BI (1,5–3,5%).</p>
      ${srcLine('BPS, rilis 2 Jan 2025. Inflasi tahunan 2020–2023 belum terverifikasi — tidak ditampilkan.')}
    </div>
    <div class="panel"><h2>Pengangguran terbuka (TPT, %)</h2>
      ${barChart(D.TPT.context.map(t => ({ x: t.year, v: t.v, label: fmt(t.v) + '%', color: t.year === 2024 ? PALETTE.dark : PALETTE.green })), { label: 'Tingkat pengangguran terbuka 2005, 2020, 2024', dec: 2 })}
      <p>TPT Agustus 2024 (4,91%) jauh di bawah puncak pandemi 2020 (7,35%) dan puncak
      historis 2005 (11,2%). Tahun 2021–2023 belum terverifikasi — tidak kami isi.</p>
      ${srcLine('BPS Sakernas Agustus 2024; 2005 dari studi UGM/IZA 2026.')}
    </div>
  </section>
  <section class="panel"><h2>Angkatan kerja — Agustus 2024</h2>
    <div class="trade">
      <div class="trade-item"><span class="trade-label">Angkatan kerja</span><span class="trade-value">152,11 jt</span><span class="trade-note">orang</span></div>
      <div class="trade-item"><span class="trade-label">Penduduk bekerja</span><span class="trade-value">144,64 jt</span><span class="trade-note">orang</span></div>
      <div class="trade-item"><span class="trade-label">Pengangguran</span><span class="trade-value">7,47 jt</span><span class="trade-note">orang · TPT 4,91%</span></div>
    </div>
    ${srcLine('BPS, Sakernas Agustus 2024.')}
    <p>${csvBtn('harga-kerja')}</p></section>`;
}

function kesejahteraan() {
  return `
  <h1>Kesejahteraan</h1>
  <p class="lede">Kemiskinan <strong>8,57%</strong> (24,06 juta orang, September 2024).
  IPM naik ke <strong>75,90</strong> pada 2025.</p>
  <section class="stats">
    <div class="stat"><span class="stat-label">Penduduk miskin</span><span class="stat-value">8,57<span class="stat-unit"> %</span></span><span class="stat-year">Sep 2024 · 24,06 jt orang · BPS</span></div>
    <div class="stat"><span class="stat-label">IPM</span><span class="stat-value">75,90</span><span class="stat-year">2025 (2024: 75,02) · BPS</span></div>
    <div class="stat"><span class="stat-label">IPM DKI Jakarta</span><span class="stat-value">84,15</span><span class="stat-year">2024 · tertinggi nasional · BPS</span></div>
  </section>
  <section class="panel"><h2>IPM 2020–2025</h2>
    ${lineChart(D.IPM_SERIES.map(p => ({ x: p.year, y: p.v })), { label: 'Indeks Pembangunan Manusia 2020–2025', dec: 2, showValues: true })}
    ${srcLine('BPS, rilis 5 Nov 2025.')}
    <p>${csvBtn('kesejahteraan')}</p></section>
  <section class="grid2">
    <div class="panel"><h2>Komponen IPM nasional 2024</h2>
      <table class="tbl"><thead><tr><th>Komponen</th><th>Nilai</th></tr></thead><tbody>
      ${D.IPM_COMPONENTS_2024.map(c => `<tr><td>${c.label}</td><td><strong>${c.value}</strong>${c.note ? `<br><span class="muted">${c.note}</span>` : ''}</td></tr>`).join('')}
      </tbody></table>
      ${srcLine('BPS, BRS No. 85/11/Th. XXVII (infografis resmi).')}
    </div>
    <div class="panel"><h2>IPM DKI Jakarta vs nasional</h2>
      ${barChart([
        { x: 'Nasional 2024', v: 75.02, label: '75,02', color: PALETTE.green },
        { x: 'DKI 2024', v: 84.15, label: '84,15', color: PALETTE.dark },
        { x: 'DKI 2025', v: 85.05, label: '85,05', color: PALETTE.gold },
      ], { label: 'IPM DKI Jakarta dibandingkan nasional', dec: 2 })}
      <p>DKI Jakarta adalah satu-satunya provinsi yang IPM-nya terverifikasi di sini
      (2023: 83,55; 2024: 84,15; 2025: 85,05). IPM provinsi lain belum terverifikasi —
      kami tidak menebaknya.</p>
      ${srcLine('BPS via GoodStats.')}
    </div>
  </section>`;
}

function provinsi() {
  return `
  <h1>Provinsi</h1>
  <p class="lede">Sepuluh provinsi berpenduduk terbesar, pertengahan 2024.
  Klik baris untuk detail, ketik untuk mencari, klik judul kolom untuk mengurutkan.</p>
  <section class="panel">
    <div class="toolbar">
      <label>Cari provinsi <input id="prov-filter" type="search" placeholder="mis. Jawa…" autocomplete="off"></label>
      ${csvBtn('provinsi')}
    </div>
    <div class="table-wrap"><table class="tbl sortable" id="prov-table">
      <thead><tr>
        <th data-k="rank">#</th><th data-k="name">Provinsi</th>
        <th data-k="pop">Penduduk (juta)</th><th data-k="share">Pangsa nasional</th>
        <th data-k="density">Kepadatan (jiwa/km²)</th>
      </tr></thead>
      <tbody id="prov-body"></tbody>
    </table></div>
    <p id="prov-empty" class="muted" hidden>Tidak ada provinsi yang cocok dengan pencarianmu.</p>
    <div id="prov-detail" class="detail" hidden></div>
    ${srcLine(D.PROVINCE_SOURCE)}
    <p class="muted">${D.PROVINCE_NOTE} Kepadatan DIY (1.193 jiwa/km²) adalah proyeksi BPS 2025 dan tidak ada di tabel 10 besar ini.</p>
  </section>
  <section class="panel"><h2>Sepuluh terbesar, divisualkan</h2>
    ${hbarChart(D.PROVINCES.map(p => ({ name: p.name, v: p.pop, label: fmt(p.pop) + ' jt' })), { label: 'Sepuluh provinsi berpenduduk terbesar 2024' })}
    ${srcLine('BPS, Infografis 2024.')}
  </section>`;
}

function tentang() {
  return `
  <h1>Tentang &amp; Metodologi</h1>
  <p class="lede"><strong>AngkaNusa</strong> adalah situs statistik nasional Indonesia yang
  berjalan sepenuhnya offline dari file statis — tanpa jaringan, tanpa pelacak, tanpa
  pustaka eksternal. Semua grafik digambar sendiri sebagai SVG.</p>
  <section class="panel"><h2>Prinsip kami</h2>
    <ol class="rules">
      <li><strong>Hanya angka terverifikasi.</strong> Setiap angka di situs ini berasal dari tabel riset kami yang sumbernya BPS atau rilis resmi, lengkap dengan tahunnya.</li>
      <li><strong>Yang tidak terverifikasi ditulis “—”.</strong> Kami tidak menebak, tidak mengisi dari memori, dan tidak menyalin angka dari situs lain tanpa cek.</li>
      <li><strong>Sumber di setiap angka.</strong> Kartu headline, grafik, dan tabel semuanya mencantumkan sumber dan tahun.</li>
      <li><strong>Semua kontrol berfungsi.</strong> Navigasi, pengurutan tabel, pencarian, detail provinsi, kalkulator, dan unduhan CSV semuanya jalan di browser — tanpa server.</li>
    </ol></section>
  <section class="panel"><h2>Daftar sumber</h2>
    <table class="tbl"><thead><tr><th>Data</th><th>Sumber</th></tr></thead><tbody>
    ${D.SOURCES.map(s => `<tr><td>${s.what}</td><td>${s.source}</td></tr>`).join('')}
    </tbody></table></section>
  <section class="panel"><h2>Yang sengaja tidak kami tampilkan</h2>
    <p>Angka-angka di bawah ini belum terverifikasi secara independen saat situs ini dibuat,
    jadi tidak muncul di halaman mana pun:</p>
    <ul>${D.NOT_SHOWN.map(n => `<li>${n}</li>`).join('')}</ul>
    <p class="muted">Bila suatu angka akhirnya terverifikasi, ia akan ditambahkan beserta sumber dan tahunnya.</p></section>
  <section class="panel"><h2>Unduh data</h2>
    <p>Setiap halaman topik punya tombol <strong>Unduh CSV</strong> — datanya diunduh langsung dari
    browsermu, tanpa server. File CSV memakai angka yang sama dengan yang tampil di halaman.</p>
    <p><a class="btn" href="#/provinsi">Coba di halaman Provinsi →</a></p></section>`;
}

export const PAGES = { home, penduduk, ekonomi, 'harga-kerja': hargaKerja, kesejahteraan, provinsi, tentang };

// ---------- Wiring setelah render ----------
export function wire(page, root) {
  root.querySelectorAll('[data-csv]').forEach(b =>
    b.addEventListener('click', () => downloadCSV(b.dataset.csv)));

  if (page === 'ekonomi') {
    const inp = root.querySelector('#calc-in'), out = root.querySelector('#calc-out');
    const go = () => {
      const v = Number(inp.value);
      if (!Number.isFinite(v) || v < 0) { out.textContent = 'Masukkan angka pengeluaran yang valid.'; return; }
      const monthly = 83700000 / 12;
      const pct = Math.round(v / monthly * 100);
      out.textContent = v <= monthly
        ? `Pengeluaranmu Rp${fmtInt(Math.round(v))} per bulan ≈ ${pct}% dari PDB per kapita bulanan (Rp${fmtInt(Math.round(monthly))}). Di bawah rata-rata nasional.`
        : `Pengeluaranmu Rp${fmtInt(Math.round(v))} per bulan ≈ ${pct}% dari PDB per kapita bulanan (Rp${fmtInt(Math.round(monthly))}). Di atas rata-rata nasional.`;
    };
    root.querySelector('#calc-go').addEventListener('click', go);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
    go();
  }

  if (page === 'provinsi') {
    const body = root.querySelector('#prov-body');
    const detail = root.querySelector('#prov-detail');
    const empty = root.querySelector('#prov-empty');
    const filter = root.querySelector('#prov-filter');
    let sortKey = 'rank', sortDir = 1;
    const render = () => {
      const q = filter.value.trim().toLowerCase();
      const rows = D.PROVINCES
        .map(p => ({ ...p, share: p.pop / 281.6 * 100 }))
        .filter(p => !q || p.name.toLowerCase().includes(q))
        .sort((a, b) => {
          const av = a[sortKey], bv = b[sortKey];
          if (av == null && bv == null) return 0;
          if (av == null) return 1; if (bv == null) return -1;
          return (typeof av === 'string' ? av.localeCompare(bv, 'id') : av - bv) * sortDir;
        });
      body.innerHTML = rows.map(p => `<tr data-name="${esc(p.name)}" tabindex="0">
        <td>${p.rank}</td><td><strong>${p.name}</strong></td>
        <td>${fmt(p.pop)} jt</td><td>${fmt(p.share, 1)}%</td>
        <td>${p.density ? fmtInt(p.density) : '—'}</td></tr>`).join('');
      empty.hidden = rows.length > 0;
      body.querySelectorAll('tr').forEach(tr => {
        const show = () => {
          const p = D.PROVINCES.find(x => x.name === tr.dataset.name);
          const share = p.pop / 281.6 * 100;
          detail.hidden = false;
          detail.innerHTML = `<h3>${esc(p.name)}</h3>
            <p><strong>${fmt(p.pop)} juta jiwa</strong> (${fmt(share, 1)}% dari total nasional 281,6 juta, Juni 2024) —
            peringkat #${p.rank} dari 10 provinsi terbesar.</p>
            <p>Kepadatan: <strong>${p.density ? fmtInt(p.density) + ' jiwa/km²' : '— (belum terverifikasi)'}</strong>.
            ${p.name === 'DKI Jakarta' ? 'IPM DKI Jakarta 2024: <strong>84,15</strong> — tertinggi nasional (BPS).' : 'IPM provinsi ini belum terverifikasi — tidak ditampilkan.'}</p>`;
          detail.scrollIntoView({ block: 'nearest' });
        };
        tr.addEventListener('click', show);
        tr.addEventListener('keydown', e => { if (e.key === 'Enter') show(); });
      });
    };
    root.querySelectorAll('#prov-table th').forEach(th => {
      th.addEventListener('click', () => {
        const k = th.dataset.k;
        if (sortKey === k) sortDir *= -1; else { sortKey = k; sortDir = 1; }
        root.querySelectorAll('#prov-table th').forEach(x => x.classList.remove('sorted'));
        th.classList.add('sorted');
        render();
      });
    });
    filter.addEventListener('input', render);
    render();
  }
}
