// 记账页：记一笔的表单、筛选、全部交易，可改可删。
// 表单和列表都在同一页，改完立刻在列表里看到。

import { CURRENT_MONTH, TODAY, money, monthLabel, monthShift } from './format.js';
import { getState, transactionsOfMonth, addTransaction, updateTransaction, deleteTransaction, getTransaction } from './state.js';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from './data.js';
import { transactionRow, emptyState } from './views-shared.js';

export function renderTransactions(el, ui) {
  const month = ui.month || CURRENT_MONTH;
  const state = getState();
  const f = ui.txFilter || (ui.txFilter = { kind: 'all', category: 'all', q: '' });
  const editing = ui.editId ? getTransaction(ui.editId) : null;

  const catsFor = (kind) => (kind === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES);

  let list = transactionsOfMonth(month).slice().sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  if (f.kind !== 'all') list = list.filter((t) => t.kind === f.kind);
  if (f.category !== 'all') list = list.filter((t) => t.category === f.category);
  if (f.q.trim()) {
    const q = f.q.trim();
    list = list.filter((t) => (t.note || '').includes(q));
  }
  const expCount = list.filter((t) => t.kind === 'expense').length;
  const incCount = list.filter((t) => t.kind === 'income').length;

  const formKind = editing ? editing.kind : ui.formKind || 'expense';
  const formCats = catsFor(formKind);
  const formCat = editing ? editing.category : formCats[0].id;

  el.innerHTML = `
  <section class="page-head">
    <div>
      <h1>记账</h1>
      <p class="lede">${monthLabel(month)}共 ${list.length} 笔（支出 ${expCount} 笔，收入 ${incCount} 笔）。</p>
    </div>
    <div class="month-nav">
      <button type="button" class="btn" data-month-nav="-1">‹ 上月</button>
      <button type="button" class="btn" data-month-nav="1">下月 ›</button>
    </div>
  </section>

  <section class="card form-card">
    <h2>${editing ? '改这笔' : '记一笔'}</h2>
    <form id="tx-form" class="tx-form">
      <label>日期<input type="date" name="date" value="${editing ? editing.date : TODAY}" required></label>
      <label>收支
        <select name="kind" id="tx-kind">
          <option value="expense" ${formKind === 'expense' ? 'selected' : ''}>支出</option>
          <option value="income" ${formKind === 'income' ? 'selected' : ''}>收入</option>
        </select>
      </label>
      <label>分类<select name="category" id="tx-category">
        ${formCats.map((c) => `<option value="${c.id}" ${c.id === formCat ? 'selected' : ''}>${c.name}</option>`).join('')}
      </label>
      <label>金额（元）<input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" value="${editing ? editing.amount : ''}" required></label>
      <label class="wide">备注<input type="text" name="note" maxlength="40" placeholder="比如：超市大采购" value="${editing ? editing.note.replace(/"/g, '&quot;') : ''}"></label>
      <label>记账人
        <select name="member">
          ${state.members.map((m) => `<option value="${m.id}" ${editing && editing.member === m.id ? 'selected' : ''}>${m.name}</option>`).join('')}
        </select>
      </label>
      <span class="form-actions">
        <button type="submit" class="btn primary">${editing ? '保存修改' : '记一笔'}</button>
        ${editing ? '<button type="button" class="btn" id="tx-cancel">取消</button>' : ''}
      </span>
    </form>
    <p class="form-msg" id="tx-msg" role="status"></p>
  </section>

  <section class="card">
    <div class="filters">
      <label>收支
        <select id="f-kind">
          <option value="all" ${f.kind === 'all' ? 'selected' : ''}>全部</option>
          <option value="expense" ${f.kind === 'expense' ? 'selected' : ''}>支出</option>
          <option value="income" ${f.kind === 'income' ? 'selected' : ''}>收入</option>
        </select>
      </label>
      <label>分类
        <select id="f-cat">
          <option value="all">全部</option>
          ${[...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES].map((c) => `<option value="${c.id}" ${f.category === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}
        </select>
      </label>
      <label class="wide">搜索备注<input type="search" id="f-q" placeholder="搜备注，比如：超市" value="${f.q.replace(/"/g, '&quot;')}"></label>
    </div>
    ${list.length ? `<ul class="tx-list">${list.map((t) => transactionRow(t, { actions: true })).join('')}</ul>` : emptyState('这个月还没有符合条件的记录，上面记一笔吧。')}
  </section>`;

  el.querySelectorAll('[data-month-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.month = monthShift(month, Number(btn.dataset.monthNav));
      ui.editId = null;
      renderTransactions(el, ui);
    });
  });

  const kindSel = el.querySelector('#tx-kind');
  const catSel = el.querySelector('#tx-category');
  kindSel.addEventListener('change', () => {
    ui.formKind = kindSel.value;
    ui.editId = null;
    renderTransactions(el, ui);
  });

  el.querySelector('#tx-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const amount = Number(fd.get('amount'));
    const msg = el.querySelector('#tx-msg');
    if (!amount || amount <= 0) {
      msg.textContent = '金额要大于 0。';
      return;
    }
    const data = {
      date: fd.get('date'),
      kind: fd.get('kind'),
      category: fd.get('category'),
      amount,
      note: fd.get('note'),
      member: fd.get('member'),
    };
    if (editing) {
      updateTransaction(editing.id, data);
      msg.textContent = '已保存。';
      ui.editId = null;
    } else {
      addTransaction(data);
      msg.textContent = '记好了。';
      e.target.reset();
      ui.formKind = 'expense';
    }
    renderTransactions(el, ui);
    const after = el.querySelector('#tx-msg');
    if (after) after.textContent = msg.textContent;
  });

  const cancel = el.querySelector('#tx-cancel');
  if (cancel) cancel.addEventListener('click', () => {
    ui.editId = null;
    renderTransactions(el, ui);
  });

  el.querySelector('#f-kind').addEventListener('change', (e) => {
    f.kind = e.target.value;
    renderTransactions(el, ui);
  });
  el.querySelector('#f-cat').addEventListener('change', (e) => {
    f.category = e.target.value;
    renderTransactions(el, ui);
  });
  el.querySelector('#f-q').addEventListener('input', (e) => {
    f.q = e.target.value;
    renderTransactions(el, ui);
    const q = el.querySelector('#f-q');
    q.focus();
    q.setSelectionRange(q.value.length, q.value.length);
  });

  el.querySelectorAll('.tx-row').forEach((row) => {
    row.addEventListener('click', (e) => {
      const act = e.target.closest('[data-act]');
      if (!act) return;
      const id = row.dataset.id;
      if (act.dataset.act === 'del') {
        const tx = getTransaction(id);
        if (tx && window.confirm(`删除“${tx.note || '这笔'}”${money(tx.amount)}吗？`)) {
          deleteTransaction(id);
          renderTransactions(el, ui);
        }
      } else if (act.dataset.act === 'edit') {
        ui.editId = id;
        renderTransactions(el, ui);
        el.querySelector('.form-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  if (ui.focusForm) {
    ui.focusForm = false;
    const amount = el.querySelector('input[name="amount"]');
    if (amount) amount.focus();
  }
}
