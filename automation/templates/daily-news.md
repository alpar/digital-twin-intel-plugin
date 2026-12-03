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

你是主会话 Lead。按插件角色树执行本轮日报：

1. 复用或创建五个角色：collector-cn、collector-en、verifier、analyst、daily-writer。
2. 第一波并行：两个采集角色分别输出 candidates_cn.json 与 candidates_en.json 到 runs/{{runId}}/。
3. 第二波：verifier 去重、核验首发日期、来源分级、计数闭合与格式 lint，输出 verified_items.json。
4. 第三波：analyst 聚类、排序、趋势与反例分析，输出 analysis.json。
5. 第四波：daily-writer 按日报模板写 reports/{{date}}-digital-twin-intel.md。
6. Lead 验收：15-25 条、四类 emoji、每条来源日期链接齐全、无表格、无 ---。
7. 发布飞书并更新去重库；失败项写入采集说明。

硬约束：禁止凑数、编造、旧闻回灌；Lead 不直接检索；未全部结算不得发布。
