// charts.js — small SVG chart builders, one job each: turn a data series
// into an inline SVG string. No library, no network, no canvas.

function svgOpen(width, height, label) {
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid meet">`;
}

function niceMax(value) {
  const power = 10 ** Math.floor(Math.log10(value));
  return Math.ceil(value / power) * power;
}

// Vertical bars with a value label on each bar.
export function barChart(series, opts) {
  const { width = 640, height = 300, getValue, getLabel, getNote, barColor = "#0e6b5c" } = opts;
  const pad = { top: 34, right: 16, bottom: 34, left: 52 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const max = niceMax(Math.max(...series.map(getValue)) * 1.08);
  const slot = innerW / series.length;
  const barW = Math.min(64, slot * 0.58);
  let out = svgOpen(width, height, opts.label || "Bar chart");
  out += `<line x1="${pad.left}" y1="${pad.top + innerH}" x2="${width - pad.right}" y2="${pad.top + innerH}" stroke="#c9c2b2" stroke-width="1"/>`;
  for (let i = 1; i <= 3; i++) {
    const y = pad.top + innerH - (innerH * i) / 4;
    out += `<line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}" stroke="#e7e1d2" stroke-width="1"/>`;
    out += `<text x="${pad.left - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#6b6558">${Math.round((max * i) / 4).toLocaleString("en-US")}</text>`;
  }
  series.forEach((item, i) => {
    const v = getValue(item);
    const h = (v / max) * innerH;
    const x = pad.left + slot * i + (slot - barW) / 2;
    const y = pad.top + innerH - h;
    out += `<rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="3" fill="${barColor}"><title>${getLabel(item)}: ${getNote ? getNote(item) : v}</title></rect>`;
    out += `<text x="${x + barW / 2}" y="${y - 7}" text-anchor="middle" font-size="12" font-weight="700" fill="#12261f">${getNote ? getNote(item) : v.toLocaleString("en-US")}</text>`;
    out += `<text x="${x + barW / 2}" y="${pad.top + innerH + 20}" text-anchor="middle" font-size="12" fill="#4c463c">${getLabel(item)}</text>`;
  });
  out += "</svg>";
  return out;
}

// Horizontal bars, best for ranked lists such as sector shares.
export function hbarChart(rows, opts) {
  const { width = 640, rowHeight = 34, getValue, getLabel, getNote, barColor = "#0e6b5c" } = opts;
  const height = rows.length * rowHeight + 16;
  const labelW = 210;
  const max = niceMax(Math.max(...rows.map(getValue)) * 1.05);
  let out = svgOpen(width, height, opts.label || "Horizontal bar chart");
  rows.forEach((row, i) => {
    const v = getValue(row);
    const y = 8 + i * rowHeight;
    const w = ((width - labelW - 70) * v) / max;
    out += `<text x="0" y="${y + 15}" font-size="13" fill="#12261f">${getLabel(row)}</text>`;
    out += `<rect x="${labelW}" y="${y}" width="${w}" height="20" rx="3" fill="${barColor}"><title>${getLabel(row)}: ${getNote ? getNote(row) : v}</title></rect>`;
    out += `<text x="${labelW + w + 8}" y="${y + 15}" font-size="13" font-weight="700" fill="#12261f">${getNote ? getNote(row) : v}</text>`;
  });
  out += "</svg>";
  return out;
}

// A line chart with dots and value labels.
export function lineChart(series, opts) {
  const { width = 640, height = 280, getValue, getLabel, getNote, lineColor = "#b3541e" } = opts;
  const pad = { top: 30, right: 20, bottom: 34, left: 52 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const values = series.map(getValue);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const lo = min - span * 0.25;
  const hi = max + span * 0.25;
  const xAt = (i) => pad.left + (innerW * i) / (series.length - 1);
  const yAt = (v) => pad.top + innerH - ((v - lo) / (hi - lo)) * innerH;
  let out = svgOpen(width, height, opts.label || "Line chart");
  for (let i = 0; i <= 3; i++) {
    const y = pad.top + (innerH * i) / 3;
    const val = hi - ((hi - lo) * i) / 3;
    out += `<line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}" stroke="#e7e1d2" stroke-width="1"/>`;
    out += `<text x="${pad.left - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#6b6558">${val.toFixed(1)}</text>`;
  }
  const points = series.map((item, i) => `${xAt(i)},${yAt(getValue(item))}`).join(" ");
  out += `<polyline points="${points}" fill="none" stroke="${lineColor}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
  series.forEach((item, i) => {
    const v = getValue(item);
    out += `<circle cx="${xAt(i)}" cy="${yAt(v)}" r="5" fill="#f7f4ec" stroke="${lineColor}" stroke-width="3"><title>${getLabel(item)}: ${getNote ? getNote(item) : v}</title></circle>`;
    out += `<text x="${xAt(i)}" y="${yAt(v) - 11}" text-anchor="middle" font-size="12" font-weight="700" fill="#12261f">${getNote ? getNote(item) : v}</text>`;
    out += `<text x="${xAt(i)}" y="${pad.top + innerH + 20}" text-anchor="middle" font-size="12" fill="#4c463c">${getLabel(item)}</text>`;
  });
  out += "</svg>";
  return out;
}

// A population pyramid: men to the left, women to the right.
export function pyramidChart(groups, opts) {
  const { width = 640, rowHeight = 24, showPercent = false } = opts;
  const height = groups.length * rowHeight + 46;
  const mid = width / 2;
  const totals = groups.map((g) => g.male + g.female);
  const totalPop = totals.reduce((a, b) => a + b, 0);
  const maxSide = Math.max(...groups.map((g) => Math.max(g.male, g.female)));
  const scale = (mid - 46) / maxSide;
  let out = svgOpen(width, height, opts.label || "Population pyramid");
  out += `<text x="${mid - 60}" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0e6b5c">MEN</text>`;
  out += `<text x="${mid + 60}" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#b3541e">WOMEN</text>`;
  groups.forEach((g, i) => {
    const y = 26 + i * rowHeight;
    const mw = g.male * scale;
    const fw = g.female * scale;
    const mLabel = showPercent ? `${((g.male / totalPop) * 100).toFixed(1)}%` : `${g.male.toFixed(1)}m`;
    const fLabel = showPercent ? `${((g.female / totalPop) * 100).toFixed(1)}%` : `${g.female.toFixed(1)}m`;
    out += `<rect x="${mid - mw}" y="${y}" width="${mw}" height="17" rx="2" fill="#0e6b5c"><title>Men ${g.group}: ${g.male.toFixed(1)} million</title></rect>`;
    out += `<rect x="${mid}" y="${y}" width="${fw}" height="17" rx="2" fill="#b3541e"><title>Women ${g.group}: ${g.female.toFixed(1)} million</title></rect>`;
    out += `<text x="${mid}" y="${y + 13}" text-anchor="middle" font-size="11" font-weight="700" fill="#12261f" paint-order="stroke" stroke="#f7f4ec" stroke-width="3">${g.group}</text>`;
    if (i % 2 === 0) {
      out += `<text x="${mid - mw - 6}" y="${y + 13}" text-anchor="end" font-size="10" fill="#6b6558">${mLabel}</text>`;
      out += `<text x="${mid + fw + 6}" y="${y + 13}" font-size="10" fill="#6b6558">${fLabel}</text>`;
    }
  });
  out += `<text x="${mid}" y="${height - 6}" text-anchor="middle" font-size="11" fill="#6b6558">Age group · ${showPercent ? "share of population" : "millions of people"} · BPS 2024</text>`;
  out += "</svg>";
  return out;
}
