---
title: 明账 FundClear
published: 2026-11-29
draft: false
order: 1
description: 本地优先的定投账本与 XIRR 分析：把散落在银行、三方代销和基金直销的记录，整理成以基金代码为单位、可逐笔核对的账本。
image: ''
tags: [React, TypeScript, 本地优先, XIRR]
link:
  - label: GitHub
    icon: fa7-brands:github
    value: https://github.com/Maplar/fund-insight
  - label: 在线体验
    icon: material-symbols:open-in-new
    value: https://fund-insight-d8gdwshgeur.qoder.website
status: published
lang: ''
---

# 明账 · FundClear

> 只做计算与呈现，不提供买卖建议，不预测走势，不推荐标的。

## 为什么做它

长期在多个渠道定投的人，交易记录通常散在几个地方：银行 App、三方代销、基金直销，外加自己维护的 Excel。想知道「同一只基金到底投了多少、现在值多少、年化多少」，得先把这些记录对齐到同一个口径上。

明账做的事情很窄：把这些记录整理成**以基金代码为单位、可逐笔核对**的账本，然后计算 XIRR。原名「定投透视镜 / Fund Insight」，2026-11-19 更名为「明账 · FundClear」，技术标识 `fund-insight` 保留。

## 它怎么用

1. 导入 Excel/CSV、识别本地截图，或手动补录交易与估值
2. 导入先进入审核页，按基金代码自动分账；新基金必须确认，整批可以回滚
3. 在组合总览看整体，点进单基金工作台核对现金流表和 XIRR
4. 数据只存在本机，迁移时从「更多」里导出 JSON 备份

## 几个设计选择

**本地优先。** 账本存在 IndexedDB，没有账号、没有云同步、没有埋点；截图 OCR 用浏览器里的 Tesseract 完成，图片不上传、不落库。跨设备靠 JSON 导出/导入。

**可解释的 XIRR。** 现金流、期末市值、求解方法、日期口径都会写出来。缺失确认日的买入记录按基金类型推断工作日（境内开放式/货基 T+1、QDII T+2），推断值只参与计算并明确标注，不回写原始日期。

**可回滚的导入。** 每次导入和手动录入都生成批次，出问题整批回滚，而不是逐条撤销。

**不硬算。** 没有估值就不给 XIRR，避免用不完整的数据造一个看起来精确的数字。

## 技术结构

React 19 + TypeScript + Vite + Tailwind + React Router 7 + Zustand + ECharts + SheetJS + PapaParse + Tesseract.js + idb。

领域层是纯函数：大账本、基金账本、XIRR、现金流、校验、匹配、转换；存储层用 `PortfolioRepository` 契约隔离 IndexedDB 与内存实现；所有写入收敛到 `PortfolioService` / `UserLedgerService` 两个入口。

## 现状与边界

2026 Qoder 高校创造力大赛 LifeHack 参赛作品，已作为静态站部署。仓库内有 SPEC、架构文档和测试报告；截至 2026-11-28，Vitest 43 个文件 / 457 项通过，构建通过。

边界一并写清楚：只支持人民币场外公募基金记账，不支持场内交易、股票直投或外币折算；移动端导入与部分真机场景还没有完整验收，PDF 也只验证了两份样本。

## 链接

- 源码：https://github.com/Maplar/fund-insight
- 在线体验：https://fund-insight-d8gdwshgeur.qoder.website

项目已上线，暂时不再继续开发。

---

> 本页内容由 AI 生成，经人工审查。
