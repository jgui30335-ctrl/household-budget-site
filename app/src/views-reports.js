// 报表页：分类占比环形图、近 6 个月趋势、花得最多的几笔。
// 手机截图就是这一页，所以窄屏下也要排得开。

import { CURRENT_MONTH, money, moneyShort, monthLabel, monthShift, lastMonths, pct } from './format.js';
import { monthTotals, categoryTotals, transactionsOfMonth } from './state.js';
import { EXPENSE_CATEGORIES } from './data.js';
import { donutChart, trendChart } from './charts.js';

export function renderReports(el, ui) {
  const month = ui.month || CURRENT_MONTH;
  const totals = monthTotals(month);
  const cats = categoryTotals(month, 'expense');
  const slices = EXPENSE_CATEGORIES
    .map((c) => ({ label: c.name, value: cats[c.id] || 0, color: c.color }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
  const months = lastMonths(month, 6);
  const trend = months.map((m) => {
    const t = monthTotals(m);
    return { label: `${Number(m.slice(5))}月`, value: t.expense, highlight: m === month };
  });
  const top = transactionsOfMonth(month)
    .filter((t) => t.kind === 'expense')
    .slice()
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);
  const avgExpense = trend.reduce((s, v) => s + v.value, 0) / trend.length;
  const biggest = slices[0];

  el.innerHTML = `
  <section class="page-head">
    <div>
      <h1>${monthLabel(month)}报表</h1>
      <p class="lede">本月花了 ${money(totals.expense)}，${biggest ? `最大头是${biggest.label}，${money(biggest.value)}，占 ${pct(biggest.value / totals.expense)}` : '还没有支出'}；6 个月月均支出 ${money(avgExpense)}。</p>
    </div>
    <div class="month-nav">
      <button type="button" class="btn" data-month-nav="-1">‹ 上月</button>
      <button type="button" class="btn" data-month-nav="1">下月 ›</button>
    </div>
  </section>

  <section class="dash-grid">
    <div class="card">
      <div class="card-head"><h2>钱花在哪了</h2><span class="card-note">${monthLabel(month)}</span></div>
      <div class="donut-wrap">${donutChart(slices, totals.expense)}</div>
      <ul class="legend">
        ${slices.map((s) => `<li><span class="dot" style="background:${s.color}"></span>${s.label}<span class="legend-nums">${money(s.value)} · ${pct(s.value / totals.expense)}</span></li>`).join('')}
      </ul>
    </div>
    <div class="card">
      <div class="card-head"><h2>近 6 个月趋势</h2><span class="card-note">支出</span></div>
      ${trendChart(trend)}
      <p class="card-note">${trend[trend.length - 1].label}比上个月${trend[trend.length - 1].value >= trend[trend.length - 2].value ? '多' : '少'}花了 ${money(Math.abs(trend[trend.length - 1].value - trend[trend.length - 2].value))}。</p>
    </div>
  </section>

  <section class="card">
    <div class="card-head"><h2>本月花得最多的 5 笔</h2><a href="#/transactions">去记账 ›</a></div>
    <ol class="top-list">
      ${top.map((t, i) => `<li><span class="top-rank">${i + 1}</span><span class="top-note">${t.note}</span><span class="top-cat">${(EXPENSE_CATEGORIES.find((c) => c.id === t.category) || {}).name || ''}</span><span class="top-amt">${money(t.amount)}</span></li>`).join('')}
    </ol>
    <p class="card-note">6 个月里最省的是 ${trend.slice().sort((a, b) => a.value - b.value)[0].label}（${moneyShort(trend.slice().sort((a, b) => a.value - b.value)[0].value)}），花得最多的是 ${trend.slice().sort((a, b) => b.value - a.value)[0].label}（${moneyShort(trend.slice().sort((a, b) => b.value - a.value)[0].value)}）。</p>
  </section>`;

  el.querySelectorAll('[data-month-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.month = monthShift(month, Number(btn.dataset.monthNav));
      renderReports(el, ui);
    });
  });
}
