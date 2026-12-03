---
id: weekly-research
version: 1
title: 数字孪生周度研究
description: 每周一北京时间 09:00 生成 3-5 个深度主题的研究报告
category: weekly
cadence: weekly
time: "09:00"
timezone: Asia/Shanghai
weekdays: [1]
agentPreset: digital-twin-intel
output: reports/{{week}}-research-brief.md
instruction: 只做本周深度研究：围绕一个主线聚合一周信号，给出趋势判断与反例，产出可执行的观察清单。
variables: [week, runId, pipelineRoot]
---

【数字孪生周度研究 · 自动任务】

研究周：{{week}}
run_id：{{runId}}
流水线根目录：{{pipelineRoot}}

你是主会话 Lead。本轮产出周度研究报告，不重复日报的逐条罗列：

1. 复用 collector-cn、collector-en，把采集窗口扩大到最近 7 天。
2. verifier 按 7 天窗口去重与日期核验，输出 verified_items.json。
3. analyst 产出 3-5 个研究主题，每个主题包含事件链、证据、影响判断、反例与不确定性、下周观察指标。
4. research-writer 写 reports/{{week}}-research-brief.md。
5. Lead 验收：主题数 3-5、每个主题五要素齐全、所有判断有证据级别、无编造。
6. 发布飞书周报卡片；不更新日报去重库，周报独立归档。

硬约束：研究报不是日报合集；不得把推测写成事实；Lead 不直接检索。
