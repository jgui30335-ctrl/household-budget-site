// 预算页：每月各分类的上限、已花多少、还剩多少，超支的标红。
// 上限点一下就能改，改完立刻重新算。

import { CURRENT_MONTH, money, monthLabel, monthShift } from './format.js';
import { getState, budgetProgress, monthTotals, setBudget } from './state.js';
import { budgetBar, statCard } from './views-shared.js';

export function renderBudgets(el, ui) {
  const month = ui.month || CURRENT_MONTH;
  const state = getState();
  const totals = monthTotals(month);
  const budgets = budgetProgress(month);
  const totalLimit = budgets.reduce((s, b) => s + b.limit, 0);
  const totalUsed = budgets.reduce((s, b) => s + b.used, 0);
  const goal = state.household.savingsGoal || 0;
  const goalRatio = goal > 0 ? totals.balance / goal : 0;

  el.innerHTML = `
  <section class="page-head">
    <div>
      <h1>${monthLabel(month)}预算</h1>
      <p class="lede">预算总额 ${money(totalLimit)}，已花 ${money(totalUsed)}，还剩 ${money(totalLimit - totalUsed)}。</p>
    </div>
    <div class="month-nav">
      <button type="button" class="btn" data-month-nav="-1">‹ 上月</button>
      <button type="button" class="btn" data-month-nav="1">下月 ›</button>
    </div>
  </section>

  <section class="stats">
    ${statCard('预算总额', money(totalLimit), '8 个分类加起来', '')}
    ${statCard('已花', money(totalUsed), `${((totalUsed / totalLimit) * 100).toFixed(0)}% 的预算`, totalUsed > totalLimit ? 'over' : '')}
    ${statCard('本月结余', money(totals.balance), '收入 − 支出', totals.balance >= 0 ? 'save' : 'over')}
    ${statCard('攒钱目标', money(goal), totals.balance >= goal ? '这个月达标了' : `完成 ${(goalRatio * 100).toFixed(0)}%`, totals.balance >= goal ? 'save' : '')}
  </section>

  <section class="card">
    <div class="card-head"><h2>各分类预算</h2><span class="card-note">点金额可以直接改</span></div>
    <ul class="budget-list edit">
      ${budgets.map((b) => `<li class="budget-row">
        <span class="budget-head"><span class="chip"><span class="chip-glyph" style="background:${b.color}">${b.glyph}</span>${b.name}</span>
        <label class="budget-edit">预算 <input type="number" min="0" step="100" value="${b.limit}" data-cat="${b.id}" aria-label="${b.name}预算"> 元</label></span>
        <span class="bar${b.over ? ' over' : ''}"><span class="bar-fill" style="width:${Math.min(100, b.ratio * 100).toFixed(1)}%;background:${b.over ? '#C2410C' : b.color}"></span></span>
        <span class="budget-status${b.over ? ' over' : ''}">已花 ${money(b.used)} · ${(b.ratio * 100).toFixed(0)}% · ${b.over ? '超支 ' + money(b.used - b.limit) : '还剩 ' + money(b.remain)}</span>
      </li>`).join('')}
    </ul>
    <p class="card-note">小建议：餐饮和教育这个月花得最快，先看看这两类能不能收一收；房租是固定支出，预算照实写就行。</p>
  </section>`;

  el.querySelectorAll('[data-month-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.month = monthShift(month, Number(btn.dataset.monthNav));
      renderBudgets(el, ui);
    });
  });

  el.querySelectorAll('.budget-edit input').forEach((input) => {
    input.addEventListener('change', () => {
      setBudget(input.dataset.cat, Number(input.value));
      renderBudgets(el, ui);
    });
  });
}
