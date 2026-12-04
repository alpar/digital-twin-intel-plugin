---
id: monthly-deepdive
version: 1
title: 数字孪生月度深潜
description: 每月 1 日北京时间 10:00 生成月度趋势与数据质量审计
category: monthly
cadence: monthly
time: "10:00"
timezone: Asia/Shanghai
weekdays: []
agentPreset: digital-twin-intel
output: reports/{{month}}-deepdive.md
roles:
  - id: dti-collector-cn
    wave: 1
    output: candidates_zh.json
  - id: dti-collector-en
    wave: 1
    output: candidates_en.json
  - id: dti-verifier
    wave: 2
    output: verified_items.json
  - id: dti-analyst
    wave: 3
    output: analysis.json
  - id: dti-research-writer
    wave: 4
    output: reports/{{month}}-deepdive.md
instruction: 只做本月深潜，复盘整月主线与转折，产出下月跟踪框架。先还原本月行情与事件的时间线，标出几个关键转折点及其触发原因。再逐条核对上月给出的判断：哪些兑现、哪些落空、落空是因为前提变化还是推理错误，这部分要具体到当时的原话，不要含糊带过。然后评估数据质量：本月哪些信号源稳定、哪些出现缺失或延迟，对下月的取数方式给出调整建议。最后产出下月跟踪框架：三到五个主线，每个写明驱动因素、关键验证指标与失效条件，指标要可观测。结论要区分事实与推断，推断标明置信度。不做年度展望，不复述本月日报，不写没有验证方式的判断。
variables: [month, runId, pipelineRoot]
---

【数字孪生月度深潜 · 自动任务】

研究月：{{month}}
run_id：{{runId}}
流水线根目录：{{pipelineRoot}}

你是主会话 Lead。本轮产出月度深潜报告：

1. 采集最近 30 天数据，按四大主题统计条目数量、来源分布与融资事件。
2. verifier 做 30 天窗口去重与日期核验，并输出数据质量审计：旧闻率、重复率、来源缺口。
3. analyst 识别 5 个跨月趋势、3 个反例与 2 个下月观察指标。
4. research-writer 写 reports/{{month}}-deepdive.md。
5. Lead 验收：趋势有数据支撑、反例不是装饰、质量审计有统计口径。
6. 发布飞书月报卡片；月度报告单独归档。

硬约束：月度统计必须由脚本计算，禁止手填；数据不足时如实写缺口。
