---
name: ddi-task-template
description: DTi 情报站（DDI）任务模板创建指引：在对话里快速产出一个可被插件列出、可从「从模板创建」添加并运行的模板文件，含两种模板格式、字段 schema、六个角色、占位符、校验与常见错误。
---

# DDI 任务模板创建

本 skill 用于「通过对话快速创建一个 DDI 任务模板」。目标：产出一个格式正确、通过校验、能在看板「从模板创建」里出现并被添加成定时任务的文件。

模板本质是「一个任务等待被创建」：有对应任务后模板从列表消失，删除该任务后模板重新出现。

## 0. 先弄清两种模板，再动手

| 类型 | 存放路径 | 能力 | 是否改代码/测试 |
|---|---|---|---|
| 用户 JSON 模板（简单，推荐用于自定义） | `<pipelineRoot>/templates/<id>.json` | 单波、单 agent 运行；字段简单 | 否 |
| 打包 Markdown 富模板（多波编排） | `automation/templates/<id>.md` | 多波 roles/waves、完整 instruction + 正文 | 是：需更新 `test/templates.test.mjs` 期望的内置 id 列表 |

- `pipelineRoot` 默认 `~/.dsh/automation/digital-twin-intel-pipeline`（环境变量 `DDI_PIPELINE_ROOT` 可覆盖）。
- 页面「从模板创建」列表 = `listTemplates(<pipelineRoot>/templates)`（只读 `.json`）+ `listMarkdownTemplates(打包 automation/templates)`（只读 `.md`）。
- 因此：**用户自定义快速模板用 JSON 放 pipelineRoot/templates**；**要像日报/周报那样多波编排的，才用打包 Markdown**。

## 1. 对话里先问清（给推荐值，一轮问完）

1. 任务目标：一句话说清要产出什么。
2. 频率：`daily` / `weekly` / `monthly`，时间 `HH:mm`，时区（默认 `Asia/Shanghai`）；weekly 给周几（1=周一…7=周日），monthly 默认每月 1 日。
3. 单波还是多波；若多波，各角色与波次（见第 4 节角色清单）。
4. 输出文件名：`reports/{{date}}-xxx.md`（周刊用 `{{week}}`、月刊用 `{{month}}`）。
5. 需要哪些占位符（见第 5 节）。
6. 条数 / 格式 / 来源要求（日报 15–25 条、来源带链接与日期、禁表格与 `---` 等）。

## 2. 方案 A：用户 JSON 模板（快速、单波）

路径：`<pipelineRoot>/templates/<id>.json`（文件名 `<id>.json` 即模板 id）。

必填：`title`、`prompt`。可选：`summary`、`category`、`timeZone`、以及计时字段。

计时二选一：
- 人读串：`"trigger": "每天 09:00"` / `"每周一 09:00"` / `"每月 1 日 10:00"`。
- 结构化：`"cadence": "daily|weekly|monthly"` + `"time": "09:00"` + `"weekdays": [1]`（weekly）/`"dayOfMonth": 1`（monthly）。

示例：

```json
{
  "title": "数字孪生 · 具身智能周度观察",
  "summary": "每周一梳理具身智能整机与核心部件的进展与融资",
  "category": "weekly",
  "timeZone": "Asia/Shanghai",
  "trigger": "每周一 09:00",
  "prompt": "只做本周具身智能观察，产出 3–5 条。每条写清发生了什么、对哪类技术路线或产业环节的影响、来源与首发日期（给链接）。结尾给下周可验证的观察点。正文输出到 reports/{{week}}-embodied-watch.md。禁止编造，来源不足时说明缺口。"
}
```

说明：JSON 模板运行时按单波 `[{ id: 'main', wave: 1 }]` 执行，不解析 `roles`；要分波请用方案 B。

## 3. 方案 B：打包 Markdown 富模板（多波）

路径：`automation/templates/<id>.md`。文件名 `<id>.md`，frontmatter 的 `id` 与之一致。

frontmatter 结构（必填 `id`、`title`、`cadence`）：

```markdown
---
id: my-research
version: 1
title: 数字孪生 · 我的研究
description: 一句话说明频率与产出
category: weekly              # 用于分类与输出指引；缺省取 cadence
cadence: weekly               # daily | weekly | monthly
time: "09:00"
timezone: Asia/Shanghai
weekdays: [1]                 # weekly 必填（1..7）；daily/monthly 用 []
output: reports/{{week}}-my-research.md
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
    output: reports/{{week}}-my-research.md
instruction: 给用户看的一句话任务说明（页面「改为我的任务」时展示）。
variables: [week, runId, pipelineRoot]
---

【数字孪生 · 我的研究 · 自动任务】

周：{{week}}
run_id：{{runId}}
流水线根目录：{{pipelineRoot}}

（正文写执行步骤：各波做什么、验收标准、报告格式与边界。）
```

校验要求：
- `roles[].id` 必须来自第 4 节六个角色之一，缺 id 会抛错；`wave` 从 1 起，按波串行、波内并行。
- 正文只能用第 5 节允许的占位符，且每个都要能在 `variables` 里声明、运行时被替换。
- **新增打包模板后必须更新 `test/templates.test.mjs` 里 `loads three templates` 的期望 id 列表**，否则该测试会因数量变化失败。

## 4. 角色清单（roles.id 只能取这六个）

- `ddi-collector-cn`：中文源采集，产出 `candidates_*.json`（wave 1）
- `ddi-collector-en`：英文源采集，产出 `candidates_*.json`（wave 1）
- `ddi-verifier`：去重、核验首发日期与来源分级，产出 `verified_items.json`（wave 2）
- `ddi-analyst`：聚类、排序、给趋势与反例，产出 `analysis.json`（wave 3）
- `ddi-daily-writer`：写日报（wave 4）
- `ddi-research-writer`：写研究/周报/月报（wave 4）

## 5. 占位符（运行时由 defaultVars 提供）

可用：`date`（YYYY-MM-DD）、`runId`、`week`（YYYY-Www）、`month`（YYYY-MM）、`pipelineRoot`、`reportRoot`。

规则：正文里出现的每个 `{{x}}` 都必须是上面之一，并在 `variables` 里声明；渲染后 `unresolvedVars()` 必须为空。

## 6. 校验与自检

Markdown 富模板（改完先跑）：

```bash
node --input-type=module -e '
import { loadTemplates, renderTemplate, unresolvedVars, buildRrule } from "./automation/lib/template-engine.js"
const t = (await loadTemplates("./automation/templates")).find(x => x.id === "my-research")
const p = renderTemplate(t, { date: "2026-12-06", runId: "r1", week: "2026-W49", month: "2026-12", pipelineRoot: "/tmp/p", reportRoot: "/tmp/p/reports" })
console.log("unresolved:", unresolvedVars(p), "rrule:", JSON.stringify(buildRrule(t)))
'
node --test test/templates.test.mjs   # 先更新期望 id
```

JSON 用户模板（写完可让页面直接读到）：

```bash
node --input-type=module -e '
import { listTemplates } from "./plugin-page/data.js"
console.log(listTemplates(process.env.DDI_PIPELINE_ROOT ? process.env.DDI_PIPELINE_ROOT + "/templates" : process.env.HOME + "/.dsh/automation/digital-twin-intel-pipeline/templates").find(r => r.id === "my-watch"))
'
```

报告类模板还要满足 report-gate 的格式（见 `automation/lib/report-gate.js` 与 `tools/lint_report.py`）：禁 Markdown 表格、禁 `---` 分割线、emoji 在标题文字之后、每条含来源/日期/链接、条数与摘要行一致。

## 7. 常见错误与修复

| 现象 | 原因 | 修复 |
|---|---|---|
| `is missing id/title/cadence` | frontmatter 缺字段 | 补齐 `id`、`title`、`cadence` |
| `roles[i] is missing id` | roles 项没写 id 或写成预设名 | 用第 4 节六个角色 id |
| 正文出现 `{{x}}` 未被替换 | 变量名拼错或未在 `variables` 声明 | 改用第 5 节占位符并声明 |
| `unsupported cadence` | cadence 不是 daily/weekly/monthly | 改成三者之一 |
| 周报时间解析成每天 | weekly 没写 `weekdays` | 补 `weekdays: [1]` 等 |
| templates 测试失败（股票词） | 文案含「自选股/个股/标的/行情」等 | 保持数字孪生领域用语 |
| 富模板加完测试变红 | 未更新 `loads three templates` 期望 | 同步改 `test/templates.test.mjs` |

## 8. 交付

1. 写好文件并通过第 6 节校验。
2. 富模板：重启 DSH 生效；用户 JSON 模板：页面刷新后在「从模板创建」出现。
3. 在页面选该模板 → 添加/改为我的任务 → 保存，即生成定时任务。

## 9. 参考

- 现成范例：`automation/templates/daily-news.md`、`weekly-research.md`、`monthly-deepdive.md`
- 解析/校验：`automation/lib/template-engine.js`（`loadTemplates` / `normalizeRoles` / `unresolvedVars` / `buildRrule`）；`plugin-page/data.js`（`listTemplates` / `listMarkdownTemplates` / `templateTiming`）
