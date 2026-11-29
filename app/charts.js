// Chart SVG hand-drawn — tanpa library, tanpa network.
// lineChart(data, {x, y, ...}), barChart, hbarChart, donut.

const NS = 'http://www.w3.org/2000/svg';
const C = { green: '#0e7a55', dark: '#0b5c41', light: '#7fc4a5', gold: '#c98a1b', red: '#b4452f', ink: '#1c2b26', grey: '#8a9a92', grid: '#e3e8e2' };

export function fmt(n, dec = 2) {
  return n.toLocaleString('id-ID', { minimumFractionDigits: dec, maximumFractionDigits: dec });
}
export function fmtInt(n) { return n.toLocaleString('id-ID'); }

function niceTicks(min, max, n = 4) {
  const step = (max - min) / n;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const s = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const st = s * mag;
  const out = [];
  for (let v = Math.ceil(min / st) * st; v <= max + 1e-9; v += st) out.push(v);
  return out;
}

export function lineChart(points, opts = {}) {
  const W = opts.width || 640, H = opts.height || 210, P = { l: 52, r: 14, t: 16, b: 30 };
  const xs = points.map(p => p.x), ys = points.map(p => p.y);
  const xmin = Math.min(...xs), xmax = Math.max(...xs);
  let ymin = Math.min(...ys), ymax = Math.max(...ys);
  const pad = (ymax - ymin) * 0.12 || 1;
  ymin -= pad; ymax += pad;
  const X = x => P.l + (x - xmin) / (xmax - xmin || 1) * (W - P.l - P.r);
  const Y = y => H - P.b - (y - ymin) / (ymax - ymin) * (H - P.t - P.b);
  const ticks = niceTicks(ymin, ymax, 4);
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${opts.label || 'grafik garis'}" class="chart">`;
  for (const t of ticks) {
    s += `<line x1="${P.l}" y1="${Y(t)}" x2="${W - P.r}" y2="${Y(t)}" stroke="${C.grid}" stroke-width="1"/>`;
    s += `<text x="${P.l - 6}" y="${Y(t) + 4}" text-anchor="end" font-size="11" fill="${C.grey}">${fmt(t, opts.dec ?? 0)}</text>`;
  }
  const d = points.map((p, i) => (i ? 'L' : 'M') + X(p.x).toFixed(1) + ' ' + Y(p.y).toFixed(1)).join(' ');
  s += `<path d="${d}" fill="none" stroke="${C.green}" stroke-width="2.5" stroke-linejoin="round"/>`;
  for (const p of points) {
    s += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3.5" fill="#fff" stroke="${C.green}" stroke-width="2"/>`;
    if (opts.showValues) s += `<text x="${X(p.x)}" y="${Y(p.y) - 9}" text-anchor="middle" font-size="11" font-weight="700" fill="${C.ink}">${fmt(p.y, opts.dec ?? 0)}</text>`;
  }
  for (const p of points) s += `<text x="${X(p.x)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="${C.grey}">${p.x}</text>`;
  return s + '</svg>';
}

export function barChart(items, opts = {}) {
  const W = opts.width || 640, H = opts.height || 210, P = { l: 52, r: 14, t: 26, b: 30 };
  const vals = items.map(i => i.v);
  const max = Math.max(...vals) * 1.12;
  const bw = (W - P.l - P.r) / items.length;
  const ticks = niceTicks(0, max, 4);
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${opts.label || 'grafik batang'}" class="chart">`;
  for (const t of ticks) {
    const y = H - P.b - t / max * (H - P.t - P.b);
    s += `<line x1="${P.l}" y1="${y}" x2="${W - P.r}" y2="${y}" stroke="${C.grid}" stroke-width="1"/>`;
    s += `<text x="${P.l - 6}" y="${y + 4}" text-anchor="end" font-size="11" fill="${C.grey}">${fmtInt(Math.round(t))}</text>`;
  }
  items.forEach((it, i) => {
    const h = it.v / max * (H - P.t - P.b);
    const x = P.l + i * bw + bw * 0.18, w = bw * 0.64;
    const col = it.color || (i === items.length - 1 ? C.dark : C.green);
    s += `<rect x="${x.toFixed(1)}" y="${(H - P.b - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${col}"/>`;
    s += `<text x="${(x + w / 2).toFixed(1)}" y="${(H - P.b - h - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="${C.ink}">${it.label ?? fmt(it.v, opts.dec ?? 0)}</text>`;
    s += `<text x="${(x + w / 2).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="${C.grey}">${it.x}</text>`;
  });
  return s + '</svg>';
}

export function hbarChart(items, opts = {}) {
  const rowH = opts.rowH || 34, W = opts.width || 640;
  const H = items.length * rowH + 14;
  const max = Math.max(...items.map(i => i.v));
  const labelW = opts.labelW || 130;
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${opts.label || 'grafik batang horizontal'}" class="chart">`;
  items.forEach((it, i) => {
    const y = 7 + i * rowH;
    const w = it.v / max * (W - labelW - 64);
    s += `<text x="0" y="${y + 15}" font-size="12" fill="${C.ink}">${it.name}</text>`;
    s += `<rect x="${labelW}" y="${y + 3}" width="${w.toFixed(1)}" height="18" rx="3" fill="${it.color || C.green}"/>`;
    s += `<text x="${(labelW + w + 8).toFixed(1)}" y="${y + 17}" font-size="12" font-weight="700" fill="${C.ink}">${it.label ?? fmt(it.v, opts.dec ?? 2)}</text>`;
  });
  return s + '</svg>';
}

export function donut(segments, opts = {}) {
  const size = opts.size || 220, cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = r * 0.62;
  const total = segments.reduce((a, s) => a + s.v, 0);
  let s = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="${opts.label || 'grafik donat'}" class="chart donut">`;
  let a0 = -Math.PI / 2;
  for (const seg of segments) {
    const a1 = a0 + seg.v / total * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    s += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${seg.color}"/>`;
    a0 = a1;
  }
  s += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="22" font-weight="800" fill="${C.ink}">${opts.center || ''}</text>`;
  s += `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="${C.grey}">${opts.centerSub || ''}</text></svg>`;
  return s;
}

export const PALETTE = { green: C.green, dark: C.dark, light: C.light, gold: C.gold, red: C.red };
