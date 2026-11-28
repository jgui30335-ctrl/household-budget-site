// 家计簿的演示数据：一个三口之家的真实感账本。
// 所有的数字都是写死的演示内容，存在你自己的文件里，不联网。
// 月份以 2026 年 11 月为“本月”，交易一直记到 11 月 28 日。

export const SEED_VERSION = 1;

export const HOUSEHOLD = {
  name: '陈家',
  motto: '一家人的钱，花得明白。',
  payday: 10,
  savingsGoal: 12000,
  currency: 'CNY',
};

export const MEMBERS = [
  { id: 'm1', name: '陈志强', role: '爸爸', color: '#4A7FA5' },
  { id: 'm2', name: '林晓梅', role: '妈妈', color: '#D96C9F' },
  { id: 'm3', name: '陈小宇', role: '儿子', color: '#7A9E7E' },
];

// 支出分类：id、名字、配色、一个汉字作图标。
export const EXPENSE_CATEGORIES = [
  { id: 'food', name: '餐饮', color: '#E07856', glyph: '餐' },
  { id: 'housing', name: '住房', color: '#4A7FA5', glyph: '住' },
  { id: 'transport', name: '交通', color: '#7A9E7E', glyph: '行' },
  { id: 'education', name: '教育', color: '#8B7BC7', glyph: '学' },
  { id: 'daily', name: '日用', color: '#C9A227', glyph: '用' },
  { id: 'leisure', name: '娱乐', color: '#D96C9F', glyph: '乐' },
  { id: 'health', name: '医疗', color: '#5BA8A0', glyph: '医' },
  { id: 'other', name: '其他', color: '#9A9A9A', glyph: '他' },
];

export const INCOME_CATEGORIES = [
  { id: 'salary', name: '工资', color: '#0E7C5B', glyph: '薪' },
  { id: 'bonus', name: '奖金', color: '#C9A227', glyph: '奖' },
  { id: 'other-income', name: '其他收入', color: '#9A9A9A', glyph: '入' },
];

export const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];

// 每月各分类的预算上限（元）。
export const DEFAULT_BUDGETS = {
  food: 4500,
  housing: 5200,
  transport: 1200,
  education: 3000,
  daily: 1500,
  leisure: 1000,
  health: 800,
  other: 600,
};

// 每条记录：[日期, 收支, 分类, 金额, 备注, 记账人]
// kind: 'expense' | 'income'
export const SEED_TRANSACTIONS = [
  // ---- 2026-06 ----
  ['2026-06-01', 'expense', 'transport', 180, '地铁月卡', 'm1'],
  ['2026-06-03', 'expense', 'food', 512.4, '超市大采购', 'm2'],
  ['2026-06-05', 'expense', 'housing', 5200, '房租', 'm1'],
  ['2026-06-08', 'expense', 'food', 296.8, '周末买菜', 'm2'],
  ['2026-06-10', 'income', 'salary', 18000, '爸爸工资', 'm1'],
  ['2026-06-10', 'income', 'salary', 12000, '妈妈工资', 'm2'],
  ['2026-06-12', 'expense', 'education', 1200, '数学课', 'm2'],
  ['2026-06-15', 'expense', 'daily', 214, '日用品', 'm2'],
  ['2026-06-18', 'expense', 'food', 342.5, '超市补货', 'm2'],
  ['2026-06-20', 'expense', 'leisure', 188, '电影票', 'm2'],
  ['2026-06-24', 'expense', 'transport', 260, '油费', 'm1'],
  ['2026-06-27', 'expense', 'food', 428.9, '家庭聚餐', 'm1'],
  // ---- 2026-07 ----
  ['2026-07-02', 'expense', 'transport', 180, '地铁月卡', 'm1'],
  ['2026-07-04', 'expense', 'food', 486.2, '超市大采购', 'm2'],
  ['2026-07-05', 'expense', 'housing', 5200, '房租', 'm1'],
  ['2026-07-09', 'expense', 'education', 800, '钢琴课', 'm2'],
  ['2026-07-10', 'income', 'salary', 18000, '爸爸工资', 'm1'],
  ['2026-07-10', 'income', 'salary', 12000, '妈妈工资', 'm2'],
  ['2026-07-13', 'expense', 'food', 268.4, '周末买菜', 'm2'],
  ['2026-07-16', 'expense', 'health', 240, '体检', 'm2'],
  ['2026-07-19', 'expense', 'daily', 326, '换季衣物', 'm2'],
  ['2026-07-22', 'expense', 'leisure', 420, '短途出游', 'm1'],
  ['2026-07-26', 'expense', 'food', 512.7, '超市采购', 'm2'],
  ['2026-07-29', 'expense', 'transport', 96, '打车', 'm1'],
  // ---- 2026-08 ----
  ['2026-08-01', 'expense', 'transport', 180, '地铁月卡', 'm1'],
  ['2026-08-03', 'expense', 'food', 498.6, '超市大采购', 'm2'],
  ['2026-08-05', 'expense', 'housing', 5200, '房租', 'm1'],
  ['2026-08-08', 'expense', 'education', 1500, '暑期班', 'm2'],
  ['2026-08-10', 'income', 'salary', 18000, '爸爸工资', 'm1'],
  ['2026-08-10', 'income', 'salary', 12000, '妈妈工资', 'm2'],
  ['2026-08-12', 'expense', 'leisure', 680, '水上乐园', 'm3'],
  ['2026-08-15', 'expense', 'food', 312.9, '周末买菜', 'm2'],
  ['2026-08-18', 'expense', 'daily', 198, '洗护用品', 'm2'],
  ['2026-08-21', 'expense', 'food', 445.3, '超市补货', 'm2'],
  ['2026-08-25', 'expense', 'transport', 300, '油费', 'm1'],
  ['2026-08-28', 'expense', 'other', 240, '礼品', 'm2'],
  // ---- 2026-09 ----
  ['2026-09-01', 'expense', 'transport', 180, '地铁月卡', 'm1'],
  ['2026-09-02', 'expense', 'food', 502.1, '超市大采购', 'm2'],
  ['2026-09-05', 'expense', 'housing', 5200, '房租', 'm1'],
  ['2026-09-06', 'expense', 'education', 950, '奥数班', 'm2'],
  ['2026-09-10', 'income', 'salary', 18000, '爸爸工资', 'm1'],
  ['2026-09-10', 'income', 'salary', 12000, '妈妈工资', 'm2'],
  ['2026-09-11', 'expense', 'food', 288.6, '周末买菜', 'm2'],
  ['2026-09-14', 'expense', 'daily', 264, '日用品', 'm2'],
  ['2026-09-17', 'expense', 'food', 356.2, '超市采购', 'm2'],
  ['2026-09-20', 'expense', 'leisure', 158, '电影票', 'm2'],
  ['2026-09-23', 'expense', 'transport', 88, '打车', 'm1'],
  ['2026-09-27', 'expense', 'food', 402.8, '家庭聚餐', 'm1'],
  // ---- 2026-10 ----
  ['2026-10-01', 'expense', 'transport', 180, '地铁月卡', 'm1'],
  ['2026-10-03', 'expense', 'food', 518.4, '超市大采购', 'm2'],
  ['2026-10-05', 'expense', 'housing', 5200, '房租', 'm1'],
  ['2026-10-07', 'expense', 'education', 1200, '数学课', 'm2'],
  ['2026-10-10', 'income', 'salary', 18000, '爸爸工资', 'm1'],
  ['2026-10-10', 'income', 'salary', 12000, '妈妈工资', 'm2'],
  ['2026-10-12', 'expense', 'food', 294.5, '周末买菜', 'm2'],
  ['2026-10-15', 'income', 'bonus', 2000, '季度奖金', 'm1'],
  ['2026-10-16', 'expense', 'health', 186, '感冒药', 'm2'],
  ['2026-10-19', 'expense', 'daily', 342, '换季衣物', 'm2'],
  ['2026-10-22', 'expense', 'leisure', 320, '游乐场', 'm3'],
  ['2026-10-25', 'expense', 'food', 468.9, '超市采购', 'm2'],
  ['2026-10-28', 'expense', 'transport', 240, '油费', 'm1'],
  // ---- 2026-11（本月，记到 11 月 28 日）----
  ['2026-11-01', 'expense', 'food', 486.5, '超市大采购', 'm2'],
  ['2026-11-02', 'expense', 'transport', 100, '地铁充值', 'm1'],
  ['2026-11-03', 'expense', 'food', 86, '工作日午餐', 'm1'],
  ['2026-11-04', 'expense', 'education', 1200, '数学课', 'm2'],
  ['2026-11-05', 'expense', 'housing', 5200, '房租', 'm1'],
  ['2026-11-06', 'expense', 'daily', 236, '日用品采购', 'm2'],
  ['2026-11-07', 'expense', 'food', 328, '家庭聚餐', 'm1'],
  ['2026-11-08', 'expense', 'leisure', 128, '电影票', 'm2'],
  ['2026-11-09', 'expense', 'food', 214.8, '超市补货', 'm2'],
  ['2026-11-10', 'income', 'salary', 18000, '爸爸工资', 'm1'],
  ['2026-11-10', 'income', 'salary', 12000, '妈妈工资', 'm2'],
  ['2026-11-11', 'expense', 'transport', 46, '打车', 'm1'],
  ['2026-11-12', 'expense', 'education', 158, '英语绘本', 'm2'],
  ['2026-11-13', 'expense', 'food', 132, '工作日午餐', 'm1'],
  ['2026-11-14', 'expense', 'daily', 189, '洗护用品', 'm2'],
  ['2026-11-15', 'expense', 'health', 320, '牙科检查', 'm2'],
  ['2026-11-16', 'expense', 'food', 456, '周末大餐', 'm1'],
  ['2026-11-17', 'expense', 'transport', 300, '油费', 'm1'],
  ['2026-11-18', 'expense', 'education', 800, '钢琴课', 'm2'],
  ['2026-11-19', 'expense', 'food', 389.2, '超市采购', 'm2'],
  ['2026-11-20', 'expense', 'leisure', 260, '游乐场门票', 'm3'],
  ['2026-11-21', 'expense', 'daily', 520, '换季衣物', 'm2'],
  ['2026-11-22', 'expense', 'food', 96, '外卖', 'm1'],
  ['2026-11-23', 'expense', 'transport', 60, '停车费', 'm1'],
  ['2026-11-24', 'expense', 'education', 950, '奥数班', 'm2'],
  ['2026-11-25', 'expense', 'food', 301.4, '超市采购', 'm2'],
  ['2026-11-26', 'expense', 'health', 86, '感冒药', 'm2'],
  ['2026-11-27', 'expense', 'food', 388, '家庭聚餐', 'm1'],
  ['2026-11-28', 'expense', 'transport', 100, '地铁充值', 'm1'],
];

// 把种子记录转成带 id 的交易对象。
export function buildSeedState() {
  const transactions = SEED_TRANSACTIONS.map(([date, kind, category, amount, note, member], i) => ({
    id: `t${i + 1}`,
    date,
    kind,
    category,
    amount,
    note,
    member,
  }));
  return {
    version: SEED_VERSION,
    household: { ...HOUSEHOLD },
    members: MEMBERS.map((m) => ({ ...m })),
    budgets: { ...DEFAULT_BUDGETS },
    transactions,
  };
}
