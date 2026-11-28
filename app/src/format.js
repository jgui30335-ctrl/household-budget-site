// 数字与日期的格式化：人民币、月份、百分比，全部本地算，不联网。

// 金额：¥12,345.60；整数也保留两位小数，和账本对得上。
export function money(amount) {
  const n = Number(amount) || 0;
  return '¥' + n.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// 金额简写：¥1.2万（用在图表和卡片上，省地方）。
export function moneyShort(amount) {
  const n = Number(amount) || 0;
  if (Math.abs(n) >= 10000) return '¥' + (n / 10000).toFixed(1) + '万';
  return '¥' + Math.round(n).toLocaleString('zh-CN');
}

// 百分比：0.1234 -> 12.3%
export function pct(value) {
  return (Number(value) * 100).toFixed(1) + '%';
}

// '2026-11' -> '2026年11月'
export function monthLabel(monthKey) {
  const [y, m] = monthKey.split('-');
  return `${y}年${Number(m)}月`;
}

// '2026-11-28' -> '11月28日'
export function dateLabel(dateStr) {
  const [, m, d] = dateStr.split('-');
  return `${Number(m)}月${Number(d)}日`;
}

// '2026-11-28' -> '2026-11'
export function monthOf(dateStr) {
  return dateStr.slice(0, 7);
}

// 月份加减：monthShift('2026-11', -1) -> '2026-10'
export function monthShift(monthKey, delta) {
  const [y, m] = monthKey.split('-').map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

// 最近 n 个月（含本月），从旧到新：['2026-06', ..., '2026-11']
export function lastMonths(currentMonthKey, n) {
  const out = [];
  for (let i = n - 1; i >= 0; i--) out.push(monthShift(currentMonthKey, -i));
  return out;
}

// 今天（演示账本固定在 2026-11-28，截图才对得上）。
export const TODAY = '2026-11-28';
export const CURRENT_MONTH = '2026-11';
