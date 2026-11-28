// 各页面共用的小片段：交易行、分类徽标、预算条、空状态。
// 只拼 HTML 字符串，不绑事件；事件由各页面自己绑。

import { money, dateLabel } from './format.js';
import { categoryById, memberById } from './state.js';

export function escapeHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// 分类小方块：一个汉字 + 名字。
export function categoryChip(categoryId) {
  const c = categoryById(categoryId);
  if (!c) return '';
  return `<span class="chip"><span class="chip-glyph" style="background:${c.color}">${c.glyph}</span>${c.name}</span>`;
}

// 一条交易：日期、分类、备注、记账人、金额（收入绿、支出深）。
export function transactionRow(tx, { actions = false } = {}) {
  const c = categoryById(tx.category);
  const member = memberById(tx.member);
  const sign = tx.kind === 'income' ? '+' : '−';
  const cls = tx.kind === 'income' ? 'amt-in' : 'amt-out';
  return `<li class="tx-row" data-id="${tx.id}">
    <span class="tx-glyph" style="background:${c ? c.color : '#9A9A9A'}">${c ? c.glyph : '?'}</span>
    <span class="tx-main">
      <span class="tx-note">${escapeHtml(tx.note) || (c ? c.name : '')}</span>
      <span class="tx-meta">${dateLabel(tx.date)} · ${c ? c.name : ''}${member ? ' · ' + member.name : ''}</span>
    </span>
    <span class="tx-amt ${cls}">${sign}${money(tx.amount)}</span>
    ${actions ? `<span class="tx-actions"><button type="button" class="btn-mini" data-act="edit">改</button><button type="button" class="btn-mini danger" data-act="del">删</button></span>` : ''}
  </li>`;
}

// 预算进度条：已花 / 上限，超了变红。
export function budgetBar(item) {
  const width = Math.min(100, item.ratio * 100);
  const over = item.over ? ' over' : '';
  const status = item.over
    ? `超支 ${money(item.used - item.limit)}`
    : `还剩 ${money(item.remain)}`;
  return `<li class="budget-row">
    <span class="budget-head"><span class="chip"><span class="chip-glyph" style="background:${item.color}">${item.glyph}</span>${item.name}</span><span class="budget-nums">${money(item.used)} / ${money(item.limit)}</span></span>
    <span class="bar${over}"><span class="bar-fill" style="width:${width.toFixed(1)}%;background:${item.over ? '#C2410C' : item.color}"></span></span>
    <span class="budget-status${over}">${(item.ratio * 100).toFixed(0)}% · ${status}</span>
  </li>`;
}

// 四个数字卡片：标题 + 金额 + 小字说明。
export function statCard(label, value, sub, tone) {
  return `<div class="stat${tone ? ' tone-' + tone : ''}">
    <div class="stat-label">${label}</div>
    <div class="stat-value">${value}</div>
    <div class="stat-sub">${sub}</div>
  </div>`;
}

export function emptyState(text) {
  return `<div class="empty">${text}</div>`;
}
