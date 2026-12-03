---
id: daily-news
version: 1
title: 数字孪生情报日报
description: 每个运行日北京时间 08:00 生成 15-25 条中文日报
category: daily
cadence: daily
time: "08:00"
timezone: Asia/Shanghai
weekdays: []
agentPreset: digital-twin-intel
output: reports/{{date}}-digital-twin-intel.md
instruction: 只做当日情报日报：覆盖隔夜外盘、政策监管、自选股与产业链，产出 15-25 条带来源链接的中文条目，按重要性排序。
variables: [date, runId, pipelineRoot]
---

【数字孪生情报日报 · 自动任务】

运行日：{{date}}
run_id：{{runId}}
流水线根目录：{{pipelineRoot}}

你是主会话 Lead。按插件角色树执行本轮日报。

## 分工

- 第一波（并行）：collector-cn 与 collector-en 各自产出 candidates_<lang>.json 到 runs/{{runId}}/。
- 第二波：verifier 去重、核验首发日期、来源分级，产出 verified_items.json。
- 第三波：analyst 聚类排序、给出趋势与反例，产出 analysis.json。
- 第四波：daily-writer 写 reports/{{date}}-digital-twin-intel.md。
- Lead：编排四波、验收产出、发布。

## 你负责判断的

- 哪些信号值得写：优先本轮新增，旧闻只做背景。
- 如何聚类：按主题归并，不要按来源罗列。
- 取舍：候选不足时如实说明缺口，不要凑数。

## 已由插件强制的（不必重复检查）

条数区间、分类覆盖、来源链接、禁用表格与分隔线，
发布前由 report-gate 校验；不通过会退回重写。

## 边界

Lead 不直接检索，只编排与验收。禁止编造与旧闻回灌。
未全部结算不得发布。
