// 设置页：家里人、发薪日、攒钱目标，还有数据的导出和重置。
// 每个控件都真的改数据，不做摆设。

import { getState, setHousehold, addMember, removeMember, resetToSeed, exportJson } from './state.js';

export function renderSettings(el, ui) {
  const state = getState();
  const h = state.household;

  el.innerHTML = `
  <section class="page-head">
    <div>
      <h1>设置</h1>
      <p class="lede">家里人、发薪日和攒钱目标都在这里改，改完立刻生效。</p>
    </div>
  </section>

  <section class="card">
    <div class="card-head"><h2>这个家</h2></div>
    <form id="house-form" class="settings-form">
      <label>家庭名字<input type="text" name="name" maxlength="12" value="${h.name}"></label>
      <label>每月发薪日<input type="number" name="payday" min="1" max="28" value="${h.payday}"> 日</label>
      <label>每月攒钱目标（元）<input type="number" name="savingsGoal" min="0" step="500" value="${h.savingsGoal}"></label>
      <span class="form-actions"><button type="submit" class="btn primary">保存</button></span>
    </form>
    <p class="form-msg" id="house-msg" role="status"></p>
  </section>

  <section class="card">
    <div class="card-head"><h2>家里人</h2><span class="card-note">${state.members.length} 人</span></div>
    <ul class="member-list">
      ${state.members.map((m) => `<li><span class="member-dot" style="background:${m.color}"></span><span class="member-name">${m.name}</span><span class="member-role">${m.role}</span>${state.members.length > 1 ? `<button type="button" class="btn-mini danger" data-remove="${m.id}">移除</button>` : ''}</li>`).join('')}
    </ul>
    <form id="member-form" class="member-form">
      <input type="text" name="name" maxlength="8" placeholder="名字" required>
      <input type="text" name="role" maxlength="8" placeholder="身份，比如：奶奶">
      <button type="submit" class="btn">+ 加一个人</button>
    </form>
  </section>

  <section class="card">
    <div class="card-head"><h2>数据</h2></div>
    <p class="card-note">账本只存在这台设备的浏览器里，不上传到任何地方。现在一共有 ${state.transactions.length} 笔记录。</p>
    <div class="form-actions">
      <a class="btn" id="export-btn" download="jiajibu-backup.json">导出备份（JSON）</a>
      <button type="button" class="btn danger-outline" id="reset-btn">恢复演示数据</button>
    </div>
    <p class="form-msg" id="data-msg" role="status"></p>
  </section>`;

  el.querySelector('#house-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    setHousehold({
      name: (fd.get('name') || '我家').trim(),
      payday: Math.min(28, Math.max(1, Number(fd.get('payday')) || 10)),
      savingsGoal: Math.max(0, Number(fd.get('savingsGoal')) || 0),
    });
    el.querySelector('#house-msg').textContent = '已保存。';
  });

  el.querySelector('#member-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    addMember(fd.get('name'), fd.get('role'));
    renderSettings(el, ui);
  });

  el.querySelectorAll('[data-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = state.members.find((x) => x.id === btn.dataset.remove);
      if (m && window.confirm(`把 ${m.name} 从家里人里移除吗？他记过的账会保留。`)) {
        removeMember(m.id);
        renderSettings(el, ui);
      }
    });
  });

  const exportBtn = el.querySelector('#export-btn');
  exportBtn.href = 'data:application/json;charset=utf-8,' + encodeURIComponent(exportJson());

  el.querySelector('#reset-btn').addEventListener('click', () => {
    if (window.confirm('恢复成最初的演示数据吗？你后来记的账都会被替换掉。')) {
      resetToSeed();
      el.querySelector('#data-msg').textContent = '已恢复演示数据。';
      renderSettings(el, ui);
      el.querySelector('#data-msg').textContent = '已恢复演示数据。';
    }
  });
}
