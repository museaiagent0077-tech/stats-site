// Hand-drawn canvas charts for StatNusa — no chart library, no network.
// Each function draws into a <canvas> that already has width/height set in
// the page, and returns nothing. Colours match the site palette.

const PALETTE = ['#0b5e5b', '#c98a1b', '#3a7ca5', '#8a5a9e', '#4d7c4f', '#b4552d', '#6b7c8a', '#a33d5e'];
const GRID = '#e3e8ea';
const AXIS = '#5a6b73';

function setup(canvas) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.font = '12px system-ui, sans-serif';
  return { ctx, w, h };
}

function niceMax(max) {
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  const n = max / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 3 ? 3 : n <= 5 ? 5 : 10;
  return step * pow;
}

export function drawBarChart(canvas, points, opts = {}) {
  const { ctx, w, h } = setup(canvas);
  const padL = opts.padL || 52;
  const padB = 28;
  const padT = 12;
  const max = niceMax(Math.max(...points.map((p) => p.value)) * 1.05);
  const min = opts.min !== undefined ? opts.min : 0;
  const plotW = w - padL - 12;
  const plotH = h - padT - padB;
  ctx.strokeStyle = GRID;
  ctx.fillStyle = AXIS;
  ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i += 1) {
    const v = min + ((max - min) * i) / 4;
    const y = padT + plotH - ((v - min) / (max - min)) * plotH;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(w - 12, y);
    ctx.stroke();
    ctx.fillText(opts.format ? opts.format(v) : String(Math.round(v)), padL - 6, y + 4);
  }
  const slot = plotW / points.length;
  const barW = Math.min(46, slot * 0.62);
  ctx.textAlign = 'center';
  points.forEach((p, i) => {
    const x = padL + slot * i + slot / 2;
    const bh = ((p.value - min) / (max - min)) * plotH;
    ctx.fillStyle = p.color || PALETTE[i % PALETTE.length];
    ctx.fillRect(x - barW / 2, padT + plotH - bh, barW, bh);
    ctx.fillStyle = '#1c2b2e';
    ctx.fillText(opts.label ? opts.label(p) : String(p.value), x, padT + plotH - bh - 6);
    ctx.fillStyle = AXIS;
    ctx.fillText(String(p.label), x, h - 8);
  });
}

export function drawLineChart(canvas, points, opts = {}) {
  const { ctx, w, h } = setup(canvas);
  const padL = opts.padL || 52;
  const padB = 28;
  const padT = 14;
  const values = points.map((p) => p.value);
  let max = Math.max(...values);
  let min = Math.min(...values);
  if (max === min) { max += 1; min -= 1; }
  const pad = (max - min) * 0.15;
  max += pad;
  min -= pad;
  const plotW = w - padL - 12;
  const plotH = h - padT - padB;
  ctx.strokeStyle = GRID;
  ctx.fillStyle = AXIS;
  ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i += 1) {
    const v = min + ((max - min) * i) / 4;
    const y = padT + plotH - ((v - min) / (max - min)) * plotH;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(w - 12, y);
    ctx.stroke();
    ctx.fillText(opts.format ? opts.format(v) : v.toFixed(1), padL - 6, y + 4);
  }
  const xAt = (i) => padL + (plotW * i) / (points.length - 1);
  const yAt = (v) => padT + plotH - ((v - min) / (max - min)) * plotH;
  ctx.strokeStyle = opts.color || '#0b5e5b';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  points.forEach((p, i) => {
    if (i === 0) ctx.moveTo(xAt(i), yAt(p.value));
    else ctx.lineTo(xAt(i), yAt(p.value));
  });
  ctx.stroke();
  ctx.lineWidth = 1;
  ctx.textAlign = 'center';
  points.forEach((p, i) => {
    ctx.fillStyle = opts.color || '#0b5e5b';
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(p.value), 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1c2b2e';
    ctx.fillText(opts.label ? opts.label(p) : String(p.value), Math.min(Math.max(xAt(i), 36), w - 36), yAt(p.value) - 10);
    ctx.fillStyle = AXIS;
    ctx.fillText(String(p.label), xAt(i), h - 8);
  });
}

// Two series on one line chart (for unemployment vs poverty). Each series
// is { label, color, points: [{label, value}] } sharing the same x labels.
export function drawTwoLines(canvas, seriesList, opts = {}) {
  const { ctx, w, h } = setup(canvas);
  const padL = 52;
  const padB = 28;
  const padT = 14;
  const all = seriesList.flatMap((s) => s.points.map((p) => p.value));
  let max = Math.max(...all);
  let min = Math.min(...all);
  if (max === min) { max += 1; min -= 1; }
  const pad = (max - min) * 0.15;
  max += pad;
  min -= pad;
  const plotW = w - padL - 12;
  const plotH = h - padT - padB;
  const labels = seriesList[0].points.map((p) => p.label);
  ctx.strokeStyle = GRID;
  ctx.fillStyle = AXIS;
  ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i += 1) {
    const v = min + ((max - min) * i) / 4;
    const y = padT + plotH - ((v - min) / (max - min)) * plotH;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(w - 12, y);
    ctx.stroke();
    ctx.fillText(opts.format ? opts.format(v) : v.toFixed(1), padL - 6, y + 4);
  }
  const xAt = (i) => padL + (plotW * i) / (labels.length - 1);
  const yAt = (v) => padT + plotH - ((v - min) / (max - min)) * plotH;
  seriesList.forEach((s) => {
    ctx.strokeStyle = s.color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    s.points.forEach((p, i) => {
      if (i === 0) ctx.moveTo(xAt(i), yAt(p.value));
      else ctx.lineTo(xAt(i), yAt(p.value));
    });
    ctx.stroke();
    ctx.lineWidth = 1;
    s.points.forEach((p, i) => {
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(xAt(i), yAt(p.value), 4, 0, Math.PI * 2);
      ctx.fill();
    });
  });
  ctx.textAlign = 'center';
  ctx.fillStyle = AXIS;
  labels.forEach((label, i) => ctx.fillText(String(label), xAt(i), h - 8));
  // Legend, top right.
  ctx.textAlign = 'left';
  let lx = w - 12;
  seriesList.forEach((s) => {
    const text = s.label;
    ctx.font = '12px system-ui, sans-serif';
    const tw = ctx.measureText(text).width;
    lx -= tw + 18;
    ctx.fillStyle = s.color;
    ctx.fillRect(lx, 4, 11, 11);
    ctx.fillStyle = '#1c2b2e';
    ctx.fillText(text, lx + 15, 14);
    lx -= 8;
  });
}

export function drawDonut(canvas, slices, opts = {}) {
  const { ctx, w, h } = setup(canvas);
  const cx = opts.centerX !== undefined ? opts.centerX : w * 0.32;
  const cy = h / 2;
  const r = Math.min(h / 2 - 10, 110);
  const total = slices.reduce((s, x) => s + x.value, 0);
  let angle = -Math.PI / 2;
  slices.forEach((s, i) => {
    const sweep = (s.value / total) * Math.PI * 2;
    ctx.fillStyle = s.color || PALETTE[i % PALETTE.length];
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, angle, angle + sweep);
    ctx.closePath();
    ctx.fill();
    angle += sweep;
  });
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.55, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c2b2e';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(opts.centerLabel || '', cx, cy - 2);
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillStyle = AXIS;
  ctx.fillText(opts.centerSub || '', cx, cy + 16);
  // Legend, right of the donut.
  const lx = w * 0.62;
  let ly = 18;
  ctx.textAlign = 'left';
  ctx.font = '12px system-ui, sans-serif';
  slices.forEach((s, i) => {
    if (ly > h - 8) return;
    ctx.fillStyle = s.color || PALETTE[i % PALETTE.length];
    ctx.fillRect(lx, ly - 9, 11, 11);
    ctx.fillStyle = '#1c2b2e';
    const pct = ((s.value / total) * 100).toFixed(1);
    ctx.fillText(`${s.label} — ${pct}%`, lx + 17, ly + 1);
    ly += 20;
  });
}
