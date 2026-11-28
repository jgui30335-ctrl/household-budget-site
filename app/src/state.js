// 账本的状态层：读、存、增删改，以及各种合计。
// 数据存在浏览器 localStorage 里，key 是 'jiajibu-v1'；
// 没有存过就用 data.js 的种子数据。改一次就存一次。

import { buildSeedState, EXPENSE_CATEGORIES, INCOME_CATEGORIES } from './data.js';
import { monthOf } from './format.js';

const STORAGE_KEY = 'jiajibu-v1';

let state = null;
let listeners = [];

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export function getState() {
  if (!state) load();
  return state;
}

export function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.version === 1 && Array.isArray(parsed.transactions)) {
        state = parsed;
        return state;
      }
    }
  } catch (e) {
    // 存坏了就当没存过，用种子数据重建。
  }
  state = buildSeedState();
  save();
  return state;
}

// 回到演示数据（截图、重置按钮都用它）。
export function resetToSeed() {
  state = buildSeedState();
  save();
  notify();
  return state;
}

export function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // 浏览器不让存就不存，页面照常用内存里的数据。
  }
}

export function subscribe(fn) {
  listeners.push(fn);
  return () => {
    listeners = listeners.filter((f) => f !== fn);
  };
}

function notify() {
  listeners.forEach((fn) => fn());
}

// ---- 交易 ----

export function addTransaction({ date, kind, category, amount, note, member }) {
  const tx = {
    id: 't' + Date.now().toString(36) + Math.floor(Math.random() * 1000),
    date,
    kind,
    category,
    amount: Math.round(Number(amount) * 100) / 100,
    note: (note || '').trim(),
    member,
  };
  state.transactions.push(tx);
  state.transactions.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  save();
  notify();
  return tx;
}

export function updateTransaction(id, patch) {
  const tx = state.transactions.find((t) => t.id === id);
  if (!tx) return null;
  Object.assign(tx, patch);
  if (patch.amount !== undefined) tx.amount = Math.round(Number(patch.amount) * 100) / 100;
  state.transactions.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  save();
  notify();
  return tx;
}

export function deleteTransaction(id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  save();
  notify();
}

export function getTransaction(id) {
  return state.transactions.find((t) => t.id === id) || null;
}

// ---- 预算与设置 ----

export function setBudget(categoryId, limit) {
  state.budgets[categoryId] = Math.max(0, Math.round(Number(limit) || 0));
  save();
  notify();
}

export function setHousehold(patch) {
  Object.assign(state.household, patch);
  save();
  notify();
}

export function addMember(name, role) {
  const member = {
    id: 'm' + Date.now().toString(36),
    name: (name || '').trim(),
    role: (role || '').trim() || '成员',
    color: '#8B7BC7',
  };
  state.members.push(member);
  save();
  notify();
  return member;
}

export function removeMember(id) {
  if (state.members.length <= 1) return false;
  state.members = state.members.filter((m) => m.id !== id);
  save();
  notify();
  return true;
}

// ---- 合计（都是纯函数，拿 state 就能算）----

export function transactionsOfMonth(monthKey) {
  return getState().transactions.filter((t) => monthOf(t.date) === monthKey);
}

export function monthTotals(monthKey) {
  let income = 0;
  let expense = 0;
  for (const t of transactionsOfMonth(monthKey)) {
    if (t.kind === 'income') income += t.amount;
    else expense += t.amount;
  }
  return { income, expense, balance: income - expense };
}

// 某月各支出分类的合计：{ food: 2876, ... }
export function categoryTotals(monthKey, kind) {
  const totals = {};
  const cats = kind === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  for (const c of cats) totals[c.id] = 0;
  for (const t of transactionsOfMonth(monthKey)) {
    if (t.kind !== kind) continue;
    totals[t.category] = (totals[t.category] || 0) + t.amount;
  }
  return totals;
}

// 各分类预算的执行情况：已花 / 上限 / 占比 / 是否超支。
export function budgetProgress(monthKey) {
  const spent = categoryTotals(monthKey, 'expense');
  return EXPENSE_CATEGORIES.map((c) => {
    const limit = getState().budgets[c.id] || 0;
    const used = spent[c.id] || 0;
    return {
      ...c,
      limit,
      used,
      ratio: limit > 0 ? used / limit : 0,
      over: limit > 0 && used > limit,
      remain: limit - used,
    };
  });
}

export function categoryById(id) {
  return (
    EXPENSE_CATEGORIES.find((c) => c.id === id) ||
    INCOME_CATEGORIES.find((c) => c.id === id) ||
    null
  );
}

export function memberById(id) {
  return getState().members.find((m) => m.id === id) || null;
}

export function exportJson() {
  return JSON.stringify(getState(), null, 2);
}

export function nextTransactionId() {
  return 't' + Date.now().toString(36);
}

export { clone };
