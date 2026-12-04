# Round 2 · 独立验收报告（V1b / S3–S5）

> 验收方：verifier（独立验收，只读执行，未改动任何测试/评分/源码）
> 分支：`refactor/dti-engine` @ `23c6931`（含 S3/S4/S5/S6 提交）
> 任务源：`runs/task-list.md` §轮次约定（Round 2 通过条件 = **C4、C5、C6 全部退出码 0**）；`dsh-team-dev-plan.md` §6.2
> 验收时间：2026-12-04T03:06Z 前后（Asia/Shanghai 11:06）
> 覆盖任务：O1（S3 子智能体编排）、O2（S4 四波编排）、R1（S5 三层状态）
> 运行环境注：本轮测试不触发 `npm pack`，无上轮缓存 EPERM 问题；仍预置 `npm_config_cache=<工作区可写目录>` 防御性运行。

## 0. 结论速览

| 项 | 命令 | 退出码 | 判定 |
|---|---|---|---|
| **C4** S3 编排 + 角色守卫 | `node --test test/subagent-orchestrator.test.mjs test/role-guard.test.mjs`；`! grep -q "agentPreset" automation/lib/subagent-orchestrator.js` | **0**（21/21；agentPreset=0） | ✅ **PASS** |
| **C5** S4 四波编排 | `node --test test/templates.test.mjs test/runner.test.mjs`；`grep -l '^roles:' automation/templates/*.md` | **0**（17/17；3/3 模板含 roles） | ✅ **PASS** |
| **C6** S5 三层状态 | `node --test test/run-record.test.mjs test/page-data.test.mjs test/run-status.test.mjs` | **0**（48/48） | ✅ **PASS** |

**Round 2 权威通过条件（C4/C5/C6 全部退出码 0）：满足。**

## 1. 逐项执行明细

### C4 — S3 子智能体编排 + 角色守卫 ✅ PASS（exit 0）

命令原文：
```bash
node --test test/subagent-orchestrator.test.mjs test/role-guard.test.mjs
! grep -q "agentPreset" automation/lib/subagent-orchestrator.js
```
输出摘要（`runs/.evidence/c4-tests.log`）：
```
# tests 21
# pass 21
# fail 0
```
- 覆盖：role-guard 叶子拒绝兄弟控制/写工具、非叶子放行、缺失注册表/异常 fail-open、`registerRoleGuard` 幂等；orchestrator `buildActivationSpec` 生成 **rc.5 扁平 spec**、`spec never carries a preset pointer field`（无 preset）、`spawnRole calls startActivation ... with no preset field`、`resultToStatus/mapStopReason` 未知原因判 failed、`createLauncher` 失败不抛异常等。
- 零命中判据：`grep -c "agentPreset" automation/lib/subagent-orchestrator.js` = **0**；`! grep -q "agentPreset" ...` → grep 无匹配（exit 1）→ 取反 **exit 0 = PASS**。
判据对照（G4）：测试全过 ✓ 且 `agentPreset` 零命中 ✓。**通过。**

### C5 — S4 四波编排 ✅ PASS（exit 0）

命令原文：
```bash
node --test test/templates.test.mjs test/runner.test.mjs
grep -l '^roles:' automation/templates/*.md
```
输出摘要（`runs/.evidence/c5-tests.log`）：
```
# tests 17
# pass 17
# fail 0
```
模板 roles 判据：
```
automation/templates/daily-news.md
automation/templates/monthly-deepdive.md
automation/templates/weekly-research.md
```
判据对照（G5）：`templates.test.mjs` 与 `runner.test.mjs` 全过 ✓；三个模板都含 `^roles:` ✓。**通过。**

### C6 — S5 三层状态与去重读取 ✅ PASS（exit 0）

命令原文：
```bash
node --test test/run-record.test.mjs test/page-data.test.mjs test/run-status.test.mjs
```
输出摘要（`runs/.evidence/c6-tests.log`）：
```
# tests 48
# pass 48
# fail 0
```
- 三层写入：`writes the run, wave and agent layers to their own files`；`wave and agent layers are isolated per runId`。
- 去重读取：`same runId written many times: readRunHistory returns only the last line`；`keeps legacy rows without a runId distinct`。
- 状态语义：`status sets are disjoint and complete`；`outcomeOf maps every observed signal to a terminal status`；`settle keeps the first terminal status and is idempotent`。
判据对照（G6）：三层写入 + 去重读取测试全过 ✓。**通过。**

## 2. 额外完整性核验（非门禁，冰山下面还有冰山）

全量回归（`runs/.evidence/r2-npm-test.log`）：
```bash
npm test            # 隔离可写缓存
# tests 352
# pass 352
# fail 0        exit 0
```
352 = 267 基线 + S1–S6 各阶段新增用例（S1 37、S2 12、S3/S4/S5/S6 若干），**S3–S5 未打破任何基线用例，零回归**。

## 3. 并发与工作树

- 本轮执行期间工作树保持 `?? runs/`（仅验证日志目录未跟踪），tracked 源码树干净；HEAD `23c6931`。
- 本轮未观察到新一轮并发 WIP 写入（S3–S6 已全部提交）。

## 4. 证据文件

- `runs/.evidence/c4-tests.log` — C4 用例（21/21）
- `runs/.evidence/c5-tests.log` — C5 用例（17/17）
- `runs/.evidence/c6-tests.log` — C6 用例（48/48）
- `runs/.evidence/r2-npm-test.log` — 全量回归（352/352）

## 5. 最终判定

**Round 2（C4/C5/C6）全部退出码 0 → 通过。** 额外全量回归 352/352 全绿，S3–S5 无回归、无环境异常。
