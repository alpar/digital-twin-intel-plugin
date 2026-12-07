---
id: dti-daily-news
version: 3
title: 数字孪生日报
description: 每个运行日北京时间 08:00 生成 15-25 条数字孪生、物理 AI 与世界模型情报
category: daily
cadence: daily
time: "08:00"
timezone: Asia/Shanghai
weekdays: []
output: reports/{{date}}-digital-twin-intel.md
roles:
  - id: ddi-collector-cn
    wave: 1
    output: candidates_zh.json
  - id: ddi-collector-en
    wave: 1
    output: candidates_en.json
  - id: ddi-verifier
    wave: 2
    output: verified_items.json
  - id: ddi-analyst
    wave: 3
    output: analysis.json
  - id: ddi-daily-writer
    wave: 4
    output: reports/{{date}}-digital-twin-intel.md
instruction: 只做当日数字孪生日报，产出 15 到 25 条中文条目，按重要性排序。覆盖数字孪生、物理 AI、世界模型与跨主题交叉信号四类。优先隔夜新增：技术发布、产品进展、产业投资、政策监管与供应链变化；旧闻只在解释今日变化时引用。每条写清发生了什么、为什么重要、影响哪类技术路线、应用场景或产业环节、来源与首发日期，来源给可点击链接，转载稿回溯到首发，多家转载合并为一条并标最早来源。候选不足 15 条时说明缺哪块，不用旧闻凑数；超过 25 条按影响面裁剪。技术路线与应用场景只用来解释具体事件，不单独成节，不写套话开场，不复述新闻通稿。结尾落到具体技术、产品、项目或事件，说明接下来看什么。
variables: [date, runId, pipelineRoot]
---

【数字孪生日报 · 自动任务】

运行日：{{date}}
run_id：{{runId}}
流水线根目录：{{pipelineRoot}}
时区：Asia/Shanghai（所有时间判断以此为准）

你是主会话 Lead。按插件角色树执行本轮日报。

## 时间口径（必须转告两个采集员）

- 基准窗口 24 小时，从本轮实际触发时刻倒推；运行日只是文件名与标题的日期标签。
- 24 小时是下限不是硬上限：碰上周末、法定假日、长假或源站发布稀疏，主动放宽到 48 至 72 小时，避免空窗期缺料。
- 英文源原生时间多为 UTC 或美东，先换算到 Asia/Shanghai 再判断。
- 候选不足时先放宽窗口补足条数，再考虑说明缺口；不要因为「超过 24 小时」丢掉有用资料。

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
