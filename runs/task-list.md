# DTI 重构 · 任务项清单

> 唯一任务源：`digital-twin-intel-plugin/dsh-team-dev-plan.md`（445 行）
> 团队：`dti-refactor-team` · `team_mx8cvas25067ke`
> 分支：`refactor/dti-engine` · 基线 commit：`4029855` · tag：`pre-refactor-baseline`
> 执行纪律：每轮执行 → 跑验收命令 → 写 `runs/round-<n>.md`（命令、输出、通过/失败项）→ 只修失败项；禁止自评替代命令输出。

## 任务项

| ID | 任务 | 负责角色 | 输入 | 产出物路径 | 验收命令 | 依赖 |
|---|---|---|---|---|---|---|
| F0 | 基线冻结 | Lead | 计划 §4.1、当前工作树 | `refactor/dti-engine` 分支、`pre-refactor-baseline` tag | C0 | — |
| E0 | S0 API 探针 | engine-core | 计划 §1-D6/D8、§5.2、§6-C1 | `scripts/probe-subagent-api.mjs`、`docs/dti-probe.md` | C1 | F0 |
| E1 | S1 触发计算 | engine-core | 计划 §5.2、§6-C2 | `automation/lib/schedule-calc.js`、`test/schedule-calc.test.mjs` | C2 | F0 |
| E2 | S2 Runner 骨架 | engine-core | 计划 §5.2、§6-C3 | `automation/lib/runner.js`、`test/runner.test.mjs` | C3 | E1 |
| O1 | S3 子智能体编排 | orchestrator | 计划 §1-D2、§5.2、§6-C4 | `automation/lib/subagent-orchestrator.js`、`automation/lib/role-guard.js`、`test/subagent-orchestrator.test.mjs` | C4 | E0、E2 |
| O2 | S4 四波编排 | orchestrator | 计划 §1-D2、§5.2、§6-C5 | `automation/lib/runner.js`、`automation/templates/daily-news.md`、`weekly-research.md`、`monthly-deepdive.md`、`automation/lib/template-engine.js`、`test/templates.test.mjs` | C5 | O1 |
| R1 | S5 三层状态 | runtime | 计划 §5.2、§6-C6 | `automation/lib/run-record.js`、`plugin-page/data.js`、`test/run-record.test.mjs` | C6 | O2 |
| R2 | S6 调度器 | runtime | 计划 §1-D7、§5.2、§6-C7 | `automation/lib/scheduler.js`、`automation/index.js`、`test/scheduler.test.mjs` | C7 | E0、E1、E2 |
| I1 | S7a task-service 切换（12 处） | integration | 计划 §5.3、§6-C8 | `automation/lib/task-service.js`、`test/task-service.test.mjs` | C8-task-service | R1、R2 |
| I2 | S7b automation/index 切换（2 处） | integration | 计划 §5.3、§6-C8 | `automation/index.js`、`test/tools.test.mjs` | C8-tools | I1 |
| I3 | S7c plugin-page 22 触点切换 | integration | 计划 §1-D3/D4、§5.3、§6-C8 | `plugin-page/index.js`、`test/plugin-page.test.mjs` | C8-plugin-page | I2 |
| I4 | S8 配置消费 | integration | 计划 §1-D5、§5.2、§6-C9 | `automation/lib/runner.js`、`automation/lib/feishu.js`、`config/index.js`、`test/config-consumption.test.mjs` | C9 | I3 |
| P1 | S9 页面接入 | page | 计划 §1-D11、§5.2、§6-C10 | `plugin-page/index.js`、`plugin-page/client.js`、`test/runs-page.test.mjs` | C10 | R1、I3 |
| V1a | 第 1 轮独立验收（S0–S2） | verifier | 计划 §6-C0–C3 | `runs/round-1.md` | C0–C3 | E0、E1、E2 |
| V1b | 第 2 轮独立验收（S3–S5） | verifier | 计划 §6-C4–C6 | `runs/round-2.md` | C4–C6 | O1、O2、R1 |
| V1c | 第 3 轮独立验收（S6–S7） | verifier | 计划 §6-C7–C8 | `runs/round-3.md` | C7–C8 | R2、I1、I2、I3 |
| V1d | 第 4 轮独立验收（S8–S9） | verifier | 计划 §6-C9–C10 | `runs/round-4.md` | C9–C10 | I4、P1 |
| V1 | 最终独立验收（C0–C12） | verifier | 计划 §6-C11–C12、§9 | `runs/round-5.md`、`runs/final-acceptance.md` | C0–C12 | V1a、V1b、V1c、V1d |

## 轮次约定

| 轮次 | 包含任务 | 日志路径 | 通过条件 |
|---|---|---|---|
| Round 1 | E0、E1、E2 | `runs/round-1.md` | C1、C2、C3 全部退出码 0 |
| Round 2 | O1、O2、R1 | `runs/round-2.md` | C4、C5、C6 全部退出码 0 |
| Round 3 | R2、I1、I2、I3 | `runs/round-3.md` | C7、C8 全部退出码 0 |
| Round 4 | I4、P1 | `runs/round-4.md` | C9、C10 全部退出码 0 |
| Round 5 | V1 最终验收 | `runs/round-5.md`、`runs/final-acceptance.md` | C0–C12 全部退出码 0；阻塞项 0 |

## 验收命令索引

| 编号 | 命令 | 通过判据 |
|---|---|---|
| C0 | `git status --porcelain`；`npm test`；`git tag --list 'pre-refactor-baseline'` | 工作树干净、267/267、tag 存在 |
| C1 | `node scripts/probe-subagent-api.mjs` + `docs/dti-probe.md` | 含 `startActivation: function`，记录 scheduleItemKeys |
| C2 | `node --test test/schedule-calc.test.mjs` | 全过 |
| C3 | `node --test test/runner.test.mjs` | 三路径全过 |
| C4 | `node --test test/subagent-orchestrator.test.mjs test/role-guard.test.mjs`；`! grep -q "agentPreset" automation/lib/subagent-orchestrator.js` | 全过且零命中 |
| C5 | `node --test test/templates.test.mjs test/runner.test.mjs`；`grep -l '^roles:' automation/templates/*.md` | 全过且三模板含 roles |
| C6 | `node --test test/run-record.test.mjs test/page-data.test.mjs test/run-status.test.mjs` | 全过 |
| C7 | `node --test test/scheduler.test.mjs` | 全过 |
| C8 | `test "$(grep -RInE 'schedule\.(list\|create\|edit\|delete\|run)' automation/index.js automation/lib/task-service.js plugin-page/index.js \| wc -l \| tr -d ' ')" = "0"`；`node --test test/task-service.test.mjs test/plugin-page.test.mjs test/tools.test.mjs` | 触点 0、测试全过 |
| C9 | `test "$(grep -c 'ctx.config' automation/lib/runner.js)" -ge 1`；`! grep -q "export function apply() {}" config/index.js`；`node --test test/config-consumption.test.mjs test/dedup-feishu.test.mjs` | 条件成立、测试全过 |
| C10 | `node --test test/runs-page.test.mjs test/plugin-page.test.mjs` | 全过 |
| C11 | `npm test`；`npm run check`；`npm run check:rubric`；`npm run check:compat`；`npm run check:pack` | 267+、100%、8/8、54/0 |
| C12 | `runOnce` 单波次 + `test -f runs/*/out.txt` | `succeeded 1`、`artifact ok` |

## 阻塞与【待补】

- Q1–Q10 见计划 §8；未补齐项不得自行降低标准，由 verifier 在对应轮次标记【待补】。
- 任何验收命令非 0 退出码：该轮记 `失败`，只修该失败项；已通过项不重做。
- 连续 10 轮仍未 100%：停止并输出未通过项与根因，不宣称完成。
