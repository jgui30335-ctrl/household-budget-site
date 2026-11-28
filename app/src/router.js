// 路由：看地址栏的 # 决定显示哪一页，顺带管截图摆拍。
// 路由：#/ 总览、#/transactions 记账、#/budgets 预算、#/reports 报表、#/settings 设置。
// ?shot=dashboard|transactions|reports-phone 会先恢复演示数据，再跳到对应页，
// 画好后把 window.__shotReady 置 true，截图脚本就知道可以拍了。

import { CURRENT_MONTH } from './format.js';
import { resetToSeed } from './state.js';
import { renderDashboard } from './views-dashboard.js';
import { renderTransactions } from './views-transactions.js';
import { renderBudgets } from './views-budgets.js';
import { renderReports } from './views-reports.js';
import { renderSettings } from './views-settings.js';

const TITLES = {
  dashboard: '总览',
  transactions: '记账',
  budgets: '预算',
  reports: '报表',
  settings: '设置',
};

const SHOT_ROUTES = {
  dashboard: '#/',
  transactions: '#/transactions',
  'reports-phone': '#/reports',
};

const ui = { month: CURRENT_MONTH, txFilter: null, formKind: 'expense', editId: null, focusForm: false };

function parseHash() {
  const raw = location.hash || '#/';
  const [pathPart, queryPart] = raw.split('?');
  const path = pathPart.replace(/^#/, '') || '/';
  const query = new URLSearchParams(queryPart || '');
  return { path, query };
}

function routeOf(path) {
  if (path === '/' || path === '') return 'dashboard';
  if (path.startsWith('/transactions')) return 'transactions';
  if (path.startsWith('/budgets')) return 'budgets';
  if (path.startsWith('/reports')) return 'reports';
  if (path.startsWith('/settings')) return 'settings';
  return 'dashboard';
}

function render() {
  const app = document.getElementById('app');
  const { path, query } = parseHash();
  const route = routeOf(path);
  if (query.get('new') === '1' && route === 'transactions') ui.focusForm = true;

  window.__shotReady = false;
  document.title = `${TITLES[route]} · 家计簿`;
  document.querySelectorAll('.nav-link').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === route);
  });

  if (route === 'dashboard') renderDashboard(app, ui);
  else if (route === 'transactions') renderTransactions(app, ui);
  else if (route === 'budgets') renderBudgets(app, ui);
  else if (route === 'reports') renderReports(app, ui);
  else if (route === 'settings') renderSettings(app, ui);
  window.scrollTo(0, 0);

  // 等浏览器画完这一帧再报“可以拍了”。
  requestAnimationFrame(() => {
    window.__shotReady = true;
  });
}

export function startRouter() {
  const params = new URLSearchParams(location.search);
  const shot = params.get('shot');
  if (shot && SHOT_ROUTES[shot]) {
    // 摆拍模式：先回到演示数据，截图里的数字每次都一样。
    resetToSeed();
    if (location.hash !== SHOT_ROUTES[shot]) {
      location.hash = SHOT_ROUTES[shot];
    }
  }
  window.addEventListener('hashchange', render);
  render();
}

export function getUi() {
  return ui;
}
