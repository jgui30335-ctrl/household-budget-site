[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/jgui30335-ctrl/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/jgui30335-ctrl/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

# 家计簿 · 家庭预算管家

一家人的钱，花得明白。

一个纯静态的家庭预算站：打开就能用，不联网、不注册、不上传数据。账本存在你自己的浏览器里。

- **总览**：本月收入 / 支出 / 结余 / 储蓄率，各分类预算进度，近 6 个月支出。
- **记账**：记一笔、改一笔、删一笔，按收支、分类、备注筛选。
- **预算**：每月各分类上限，点金额直接改，超支标红。
- **报表**：钱花在哪了（环形图）、近 6 个月趋势、花得最多的 5 笔。
- **设置**：家里人、发薪日、攒钱目标，导出备份、恢复演示数据。

内置一个三口之家的演示账本（2026 年 6–11 月，人民币），第一次打开就是它；你记的每一笔都会存下来。

## 本地运行

```sh
node serve.ts
# 打开 http://localhost:8080
```

打包交卷（生成 `dossier.json`）：

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## 截图摆拍

每张截图对应一个 `?shot=` 地址，打开后先恢复演示数据、再跳到对应页面，画好后置 `window.__shotReady = true`：

| 截图 | 地址 |
| --- | --- |
| 1-dashboard.jpg | `?shot=dashboard`（1280×800） |
| 2-transactions.jpg | `?shot=transactions`（1280×800） |
| 3-reports-phone.jpg | `?shot=reports-phone`（390×844） |

参赛页面：https://make.fun/bounty/best-household-budget-site-20261126-1457
