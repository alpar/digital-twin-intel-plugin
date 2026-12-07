---
id: dti-weekly-research
version: 2
title: 数字孪生周度研究
description: 每周一北京时间 09:00 生成 3-5 个数字孪生深度主题研究
category: weekly
cadence: weekly
time: "09:00"
timezone: Asia/Shanghai
weekdays: [1]
output: reports/{{week}}-research-brief.md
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
  - id: ddi-research-writer
    wave: 4
    output: reports/{{week}}-research-brief.md
instruction: 只做本周数字孪生深度研究，产出 3 到 5 个主题，每个主题独立成节。选主题的标准是本周有实质进展且下周仍会发酵，不做泛泛综述。每个主题写四层：本周发生了什么事实、与上月相比变了什么、这个变化对哪类技术路线、应用场景或产业环节最有利或最不利、如果判断错了会先看到什么信号。必须给反例：列出与主结论相反的证据，并说明为什么仍然维持判断，或据此下调结论强度。结尾产出可执行的观察清单：每个主题给两到三个下周可验证的观察点，写明具体技术、产品、项目、事件或数据，不要写关注后续这类空话。引用来源要给链接与日期，区分一手披露与二手转述。证据不足时降低结论强度并写明缺什么，不要用推测填补。
variables: [week, runId, pipelineRoot]
---

【数字孪生周度研究 · 自动任务】

研究周：{{week}}
run_id：{{runId}}
流水线根目录：{{pipelineRoot}}
时区：Asia/Shanghai（所有时间判断以此为准）

你是主会话 Lead。本轮产出周度研究报告，不重复日报的逐条罗列：

1. 复用 collector-cn、collector-en，把采集窗口扩大到最近 7 天。
2. verifier 按 7 天窗口去重与日期核验，输出 verified_items.json。
3. analyst 产出 3-5 个研究主题，每个主题包含事件链、证据、影响判断、反例与不确定性、下周观察指标。
4. research-writer 写 reports/{{week}}-research-brief.md。
5. Lead 验收：主题数 3-5、每个主题五要素齐全、所有判断有证据级别、无编造。
6. 发布飞书周报卡片：运行 `node <PIPELINE_ROOT>/scripts/dsh_feishu_send.mjs --report <PIPELINE_ROOT>/reports/{{week}}-research-brief.md --task ddi_builtin_dti-weekly-research`。默认标题为 📰 + 任务名称 + 研究周，副标题为 DSH 自动生成 · 每周一 09:00。本轮若需特定措辞，可用 --title/--subtitle 传入覆盖；不传则按任务信息生成。不更新日报去重库，周报独立归档。

硬约束：研究报不是日报合集；不得把推测写成事实；Lead 不直接检索。
