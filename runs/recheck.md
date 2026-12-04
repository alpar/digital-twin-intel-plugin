# DTI 重构 · 复查研发进度与验收（recheck）

> 复查时间：2026-12-04 11:33 (GMT+8)
> 计划源：`dsh-team-dev-plan.md`（445 行，v1.0）· 唯一任务源
> 分支：`refactor/dti-engine` · HEAD：`7b419a9` · 基线 tag：`pre-refactor-baseline`（`4029855`）
> 复查性质：按计划 §6 C0–C12 原样重跑；命令原始输出在 `runs/.evidence/recheck-*.log`

## 一、复查结论

**通过。** C0–C12 全部退出码 0；任务 17/17 `done`；产品阻塞 0；工作树在提交前为干净状态。

前五轮日志齐全：`runs/round-1.md` … `runs/round-5.md`；最终独立验收：`runs/final-acceptance.md`。本轮为交付后的第 6 次复查，不重做已通过项，只复核现状与命令证据。

## 二、C0–C12 复查矩阵

| 编号 | 命令 | 退出码 | 关键输出 | 日志 |
|---|---|---|---|---|
| C0 | `git status --porcelain`；`npm test`；`git tag --list 'pre-refactor-baseline'` | 0 | 工作树干净；362/362；tag 存在 | `recheck-c0-*.log` |
| C1 | `node scripts/probe-subagent-api.mjs` | 0 | 4/4 PASS：`startActivation: function`、scheduleItemKeys 已记录 | `recheck-c1-probe.log` |
| C2 | `node --test test/schedule-calc.test.mjs` | 0 | 37/37 | `recheck-c2-schedule.log` |
| C3 | `node --test test/runner.test.mjs` | 0 | 12/12 | `recheck-c3-runner.log` |
| C4 | `node --test test/subagent-orchestrator.test.mjs test/role-guard.test.mjs`；`! grep -q agentPreset ...` | 0 | 21/21；agentPreset 零命中 | `recheck-c4-*.log` |
| C5 | `node --test test/templates.test.mjs test/runner.test.mjs`；`grep -l '^roles:' automation/templates/*.md` | 0 | 17/17；3/3 模板含 roles | `recheck-c5-*.log` |
| C6 | `node --test test/run-record.test.mjs test/page-data.test.mjs test/run-status.test.mjs` | 0 | 48/48 | `recheck-c6-record.log` |
| C7 | `node --test test/scheduler.test.mjs` | 0 | 13/13 | `recheck-c7-scheduler.log` |
| C8 | 三文件 `schedule\.(list\|create\|edit\|delete\|run)` 计数 = 0；`node --test test/task-service.test.mjs test/plugin-page.test.mjs test/tools.test.mjs` | 0 | 触点 0；64/64 | `recheck-c8-*.log` |
| C9 | `grep -c ctx.config automation/lib/runner.js` ≥1；`! grep 'export function apply() {}' config/index.js`；`node --test test/config-consumption.test.mjs test/dedup-feishu.test.mjs` | 0 | ctx.config=1；apply 空函数 0；13/13 | `recheck-c9-*.log` |
| C10 | `node --test test/runs-page.test.mjs test/plugin-page.test.mjs` | 0 | 58/58 | `recheck-c10-page.log` |
| C11 | `npm test`；`npm run check`；`npm run check:rubric`；`npm run check:compat`；`npm run check:pack` | 0 | 362/362；check ok；100.0%；8/8；61 files/12 required/0 forbidden | `recheck-c11-*.log` |
| C12 | `runOnce` 单波次 + `test -f runs/run-recheck-*/out.txt` | 0 | `succeeded 1`；`artifact ok` | `recheck-c12.log` |

## 三、任务项覆盖

`runs/task-list.md` 的 17 个任务项均有明确产出物路径。关键产出文件核对：

| 任务 | 产出物 | 状态 |
|---|---|---|
| E0 | `scripts/probe-subagent-api.mjs`、`docs/dti-probe.md` | 存在 |
| E1 | `automation/lib/schedule-calc.js`、`test/schedule-calc.test.mjs` | 存在、37/37 |
| E2 | `automation/lib/runner.js`、`test/runner.test.mjs` | 存在、12/12 |
| O1 | `automation/lib/subagent-orchestrator.js`、`role-guard.js`、`test/subagent-orchestrator.test.mjs` | 存在、21/21 |
| O2 | `automation/lib/runner.js`、`template-engine.js`、三个模板、`test/templates.test.mjs` | 存在、17/17 |
| R1 | `automation/lib/run-record.js`、`plugin-page/data.js`、`test/run-record.test.mjs` | 存在、48/48 |
| R2 | `automation/lib/scheduler.js`、`automation/index.js`、`test/scheduler.test.mjs` | 存在、13/13 |
| I1–I4 | `task-service.js`、`automation/index.js`、`plugin-page/index.js`、`runner.js`、`feishu.js`、`config/index.js` + 测试 | 存在、C8/C9 全过 |
| P1 | `plugin-page/index.js`、`client.js`、`test/runs-page.test.mjs` | 存在、C10 58/58 |
| V1a–V1 | `runs/round-1.md` … `round-5.md`、`runs/final-acceptance.md` | 存在 |

## 四、未解决项与根因

| 编号 | 未解决/待补 | 根因 | 影响 |
|---|---|---|---|
| Q5 | 连续 7 天双写观察 | 开发期无法模拟真实 7 天调度 | 发布灰度门禁，不是开发验收阻塞 |
| Q9 | 模板 `agentPreset` 兼容字段仍保留 | 删除会打断 `automation.test.mjs`/`tools.test.mjs` 既有断言；当前 orchestrator 不读取该字段 | 待后续清理任务同步测试 |
| Q1 | 38 端点计数口径 | 方案与仓库计数不一致，实测路由分支 25 个；实际新增 2 个端点 | 不影响功能验收，仅文档口径待统一 |
| 环境 | subagent npm 缓存 EPERM | verifier 沙箱写不了 `~/.npm`；用工作区 `npm_config_cache` 复跑 362/362 | Lead 正常 shell 的 C11 五条命令已全部 exit 0，不是产品缺陷 |

## 五、交付判定

| 检查项 | 结果 |
|---|---|
| 计划覆盖 | 17/17 任务均有产出物路径 |
| 验收可执行 | C0–C12 全部原样执行、退出码 0 |
| 循环留痕 | `round-1.md`–`round-5.md` + `recheck-*.log` 均有命令与输出 |
| 阻塞项 | 产品阻塞 0（Q5/Q9/Q1 为发布门禁或文档待补） |

**结论**：可以按当前 `refactor/dti-engine @ 7b419a9` 视为候选完成；不宣称已上线，Q5 的 7 天双写仍须灰度观察。
