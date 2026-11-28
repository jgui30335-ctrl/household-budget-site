// 总览页：本月四张数字卡、各分类预算进度、近 6 个月支出、最近几笔。
// 这是站点的首页，也是第一张截图的画面。

import { CURRENT_MONTH, money, moneyShort, monthLabel, monthShift, lastMonths, pct } from './format.js';
import { monthTotals, budgetProgress, transactionsOfMonth } from './state.js';
import { barChart } from './charts.js';
import { statCard, budgetBar, transactionRow } from './views-shared.js';

export function renderDashboard(el, ui) {
  const month = ui.month || CURRENT_MONTH;
  const totals = monthTotals(month);
  const rate = totals.income > 0 ? totals.balance / totals.income : 0;
  const budgets = budgetProgress(month);
  const recent = transactionsOfMonth(month)
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .slice(0, 6);
  const months = lastMonths(month, 6);
  const trend = months.map((m) => {
    const t = monthTotals(m);
    return { label: `${Number(m.slice(5))}月`, value: t.expense, highlight: m === month };
  });
  const overCount = budgets.filter((b) => b.over).length;

  el.innerHTML = `
  <section class="page-head">
    <div>
      <h1>${monthLabel(month)}账本</h1>
      <p class="lede">收入 ${money(totals.income)}，花了 ${money(totals.expense)}，这个月还剩 ${money(totals.balance)}。</p>
    </div>
    <div class="month-nav">
      <button type="button" class="btn" data-month-nav="-1">‹ 上月</button>
      <button type="button" class="btn" data-month-nav="1">下月 ›</button>
    </div>
  </section>

  <section class="stats">
    ${statCard('本月收入', money(totals.income), '工资 + 奖金', 'in')}
    ${statCard('本月支出', money(totals.expense), `${transactionsOfMonth(month).filter((t) => t.kind === 'expense').length} 笔支出`, 'out')}
    ${statCard('本月结余', money(totals.balance), totals.balance >= 0 ? '存下来了' : '超支了', totals.balance >= 0 ? 'save' : 'over')}
    ${statCard('储蓄率', pct(rate), overCount > 0 ? `${overCount} 个分类超预算` : '全部在预算内', 'save')}
  </section>

  <section class="dash-grid">
    <div class="card">
      <div class="card-head"><h2>预算执行</h2><a href="#/budgets">调整预算 ›</a></div>
      <ul class="budget-list">${budgets.map(budgetBar).join('')}</ul>
    </div>
    <div class="card">
      <div class="card-head"><h2>近 6 个月支出</h2><span class="card-note">本月 ${moneyShort(totals.expense)}</span></div>
      ${barChart(trend)}
      <p class="card-note">6 个月一共花了 ${money(trend.reduce((s, v) => s + v.value, 0))}，月均 ${money(trend.reduce((s, v) => s + v.value, 0) / trend.length)}。</p>
    </div>
  </section>

  <section class="card">
    <div class="card-head"><h2>最近几笔</h2><a href="#/transactions">查看全部 ›</a></div>
    <ul class="tx-list">${recent.map((t) => transactionRow(t)).join('')}</ul>
    <div class="card-foot"><a class="btn primary" href="#/transactions?new=1">+ 记一笔</a></div>
  </section>`;

  el.querySelectorAll('[data-month-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.month = monthShift(month, Number(btn.dataset.monthNav));
      renderDashboard(el, ui);
    });
  });
}
