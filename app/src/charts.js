// 图表：纯 SVG 字符串，不引任何库，也不画 canvas。
// 输入是算好的数字，输出是一段能直接插进页面的 SVG。

import { moneyShort } from './format.js';

// 柱状图：每月支出。values: [{ label: '6月', value: 12345 }, ...]
// 高 180，宽自适应 viewBox，柱子是圆角的。
export function barChart(values, { height = 180 } = {}) {
  const width = 560;
  const max = Math.max(...values.map((v) => v.value), 1);
  const gap = 14;
  const barW = (width - gap * (values.length + 1)) / values.length;
  const base = height - 26;
  const scale = (height - 56) / max;
  let bars = '';
  let labels = '';
  values.forEach((v, i) => {
    const h = Math.max(3, v.value * scale);
    const x = gap + i * (barW + gap);
    const y = base - h;
    const fill = v.highlight ? '#0E7C5B' : '#BFDCD2';
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="4" fill="${fill}"><title>${v.label} ${moneyShort(v.value)}</title></rect>`;
    labels += `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#6B7280">${v.label}</text>`;
    if (v.value > 0) {
      labels += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#1E2A24">${moneyShort(v.value)}</text>`;
    }
  });
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="每月支出柱状图">${bars}${labels}<line x1="0" y1="${base}" x2="${width}" y2="${base}" stroke="#E5E0D5" stroke-width="1"/></svg>`;
}

// 环形图：各分类占比。slices: [{ label, value, color }, ...]
// 中心显示总金额。
export function donutChart(slices, total) {
  const size = 200;
  const cx = size / 2;
  const cy = size / 2;
  const r = 78;
  const inner = 52;
  const totalValue = slices.reduce((s, x) => s + x.value, 0);
  if (totalValue <= 0) {
    return `<svg viewBox="0 0 ${size} ${size}" width="100%" role="img" aria-label="暂无支出"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#EFEAE0" stroke-width="26"/><text x="${cx}" y="${cy}" text-anchor="middle" font-size="13" fill="#6B7280">本月暂无支出</text></svg>`;
  }
  let start = -Math.PI / 2;
  let paths = '';
  for (const s of slices) {
    if (s.value <= 0) continue;
    const frac = s.value / totalValue;
    const end = start + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x1 = cx + r * Math.cos(start);
    const y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end);
    const y2 = cy + r * Math.sin(end);
    const xi1 = cx + inner * Math.cos(end);
    const yi1 = cy + inner * Math.sin(end);
    const xi2 = cx + inner * Math.cos(start);
    const yi2 = cy + inner * Math.sin(start);
    paths += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi2.toFixed(1)} ${yi2.toFixed(1)} Z" fill="${s.color}"><title>${s.label} ${moneyShort(s.value)}</title></path>`;
    start = end;
  }
  return `<svg viewBox="0 0 ${size} ${size}" width="100%" role="img" aria-label="支出分类占比"><g>${paths}</g><text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="12" fill="#6B7280">本月支出</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="16" font-weight="700" fill="#1E2A24">${moneyShort(total)}</text></svg>`;
}

// 趋势折线：values 同 barChart；点连线 + 面积淡色。
export function trendChart(values, { height = 170 } = {}) {
  const width = 560;
  const max = Math.max(...values.map((v) => v.value), 1);
  const min = Math.min(...values.map((v) => v.value), 0);
  const padL = 8;
  const padR = 8;
  const padT = 22;
  const padB = 26;
  const span = max - min || 1;
  const xAt = (i) => padL + (i * (width - padL - padR)) / Math.max(values.length - 1, 1);
  const yAt = (v) => padT + (1 - (v - min) / span) * (height - padT - padB);
  const points = values.map((v, i) => `${xAt(i).toFixed(1)},${yAt(v.value).toFixed(1)}`).join(' ');
  const area = `${padL},${height - padB} ${points} ${xAt(values.length - 1).toFixed(1)},${height - padB}`;
  let dots = '';
  let labels = '';
  values.forEach((v, i) => {
    dots += `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(v.value).toFixed(1)}" r="4.5" fill="#0E7C5B" stroke="#fff" stroke-width="2"><title>${v.label} ${moneyShort(v.value)}</title></circle>`;
    labels += `<text x="${xAt(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#6B7280">${v.label}</text>`;
    labels += `<text x="${xAt(i).toFixed(1)}" y="${(yAt(v.value) - 10).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#1E2A24">${moneyShort(v.value)}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="支出趋势"><polygon points="${area}" fill="#0E7C5B" opacity="0.08"/><polyline points="${points}" fill="none" stroke="#0E7C5B" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}${labels}</svg>`;
}
