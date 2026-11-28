// 启动：把家里名字写进顶栏，然后交给路由。
// 数据第一次打开时由 state.js 负责播种（种子数据在 data.js 里）。

import { getState } from './state.js';
import { startRouter } from './router.js';

window.__shotReady = false;

const household = getState().household;
const brand = document.querySelector('[data-household]');
if (brand) brand.textContent = `${household.name} · 家计簿`;

startRouter();
