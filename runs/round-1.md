# Round 1 · 独立验收报告（V1a / S0–S2）

> 验收方：verifier（独立验收，只读执行，未改动任何测试/评分/源码）
> 分支：`refactor/dti-engine` @ `85e4b5b`
> 任务源：`runs/task-list.md` §轮次约定（Round 1 通过条件 = **C1、C2、C3 全部退出码 0**）；`dsh-team-dev-plan.md` §6
> 验收时间：2026-12-04T03:00Z 前后（Asia/Shanghai 11:00）
> 覆盖任务：E0（S0 探针）、E1（S1 触发计算）、E2（S2 Runner 骨架）

## 0. 结论速览

| 项 | 命令 | 退出码 | 判定 |
|---|---|---|---|
| **C1** S0 探针 | `node scripts/probe-subagent-api.mjs` | **0** | ✅ **PASS** |
| **C2** S1 触发计算 | `node --test test/schedule-calc.test.mjs` | **0** | ✅ **PASS**（37/37） |
| **C3** S2 Runner | `node --test test/runner.test.mjs` | **0** | ✅ **PASS**（12/12，三路径齐全） |
| **C0** 基线冻结（补充复核） | `git status --porcelain` / `npm test` / `git tag --list` | 见下 | ✅ 基线完整性满足（代码 316/316）；`npm test` as-is 受沙箱缓存 EPERM 影响，见注 |

**Round 1 权威通过条件（C1/C2/C3 全部退出码 0）：满足。** C0 为 F0（Lead 基线冻结）门禁，本次作补充完整性复核，结论见第 2 节。

## 1. 逐项执行明细

### C1 — S0 API 探针 ✅ PASS（exit 0）

命令原文：
```bash
cd digital-twin-intel-plugin
node scripts/probe-subagent-api.mjs
```

输出摘要（完整见 `runs/.evidence/c1.log`）：
- `ctx.subagents` 枚举含 `startActivation: function`（c1.log:32）。
- `ctx.schedule.list({})`：`ok — total=4 itemCount=4`。
- `scheduleItemKeys: createdAt, id, involvedSessionIds, kind, lastDelivery, prompt, rrule, scheduledAt, status, target, title, updatedAt`；`nextFireAt: absent`。
- 探针自断言 4 项全 `[PASS]`：`dump parsed` / `startActivation: function` / `schedule.list ok with items` / `scheduleItemKeys recorded`。
- `result: PASS — docs/dti-probe.md written`；退出码 0。

判据对照（G1）：输出含 `startActivation: function` ✓；`docs/dti-probe.md` 记录 `scheduleItemKeys` ✓（文件内 3 处含 `scheduleItemKeys`，含 `startActivation: function`）。**通过。**

> 注（验证副作用已清理）：探针为幂等重写，本次复跑仅刷新 `docs/dti-probe.md` 的生成时间戳（`02:38:44Z→03:00:27Z`，内容零实质差异）。为不污染被验收工作树，已 `git checkout -- docs/dti-probe.md` 还原该时间戳；C1 通过证据完整保存在 `runs/.evidence/c1.log`。

### C2 — S1 触发计算 ✅ PASS（exit 0）

命令原文：
```bash
node --test test/schedule-calc.test.mjs
```

输出摘要（`runs/.evidence/c2.log`）：
```
# tests 37
# pass 37
# fail 0
```
覆盖：daily 同/次日/跨年、weekly 跨周/跨年、monthly 跨月/月末 last、once 未来/过去/isDue catch-up、DST 时区安全（共 37 例全过）。

判据对照（G2）：测试全过、失败用例 0 ✓。**通过。**

### C3 — S2 Runner 骨架 ✅ PASS（exit 0）

命令原文：
```bash
node --test test/runner.test.mjs
```

输出摘要（`runs/.evidence/c3.log`）：
```
# tests 12
# pass 12
# fail 0
```
三路径核对（G3 要求成功/失败/超时）：
- success：`success: single role writes its artifact and the run is recorded`、`success: roles of the wave run in parallel`
- failure：`failure: launcher-reported failure is recorded`、`failure: a throwing launcher becomes a failed run`、`failure: claimed success without the declared artifact fails loudly`
- timeout：`timeout: a hanging role is marked timed_out and the run still records`、`timeout: a role that settles before the deadline keeps its own status`
- 另含 `blocked_requires_user`、`NOT_CONFIGURED`、`runs.jsonl` 字段、`createRunner` 装配等。

判据对照（G3）：三条路径测试全过 ✓。**通过。**

## 2. C0 基线冻结 · 补充复核

命令原文：
```bash
cd digital-twin-intel-plugin
git status --porcelain          # 期望空
npm test                        # 期望 267 pass / 0 fail（实际含 S1/S2 新增，总数 316）
git tag --list 'pre-refactor-baseline'
```

| 子项 | 期望 | 实测 | 判定 |
|---|---|---|---|
| C0-1 工作树干净 | `git status --porcelain` 为空 | `?? runs/`（**唯一**未跟踪项 = 验证日志目录，内含 task-list.md/round-1.md/.evidence；**tracked 源文件零改动**） | ⚠️ 仅验证日志目录未跟踪，源码树干净 |
| C0-2 npm test | 0 fail | **as-is：316 tests / 315 pass / 1 fail**（`test/packaging.test.mjs` 触发 `npm pack` 撞 `~/.npm` 缓存 `EPERM`）；**隔离可写缓存复跑：316 / 316 pass / 0 fail，exit 0** | ✅ 代码全绿（as-is 失败为环境问题，见下） |
| C0-3 tag 存在 | `pre-refactor-baseline` 存在 | `pre-refactor-baseline` | ✅ PASS |

**C0-2 环境 RCA（关键，非代码缺陷）：**
- 失败用例：`test/packaging.test.mjs:21` → `scripts/check-pack.mjs` 内部执行 `npm pack --dry-run --json`，npm 报 `EPERM syscall open path /Users/alpar.wen/.npm/_cacache/tmp/...`。npm 附带提示「cache folder contains root-owned files」为**误导性通用文案**。
- 实证排除 root 归属：`find ~/.npm -user root | wc -l = 0`；`~/.npm`、`~/.npm/_cacache` 属主均为 `alpar.wen:staff`。
- 真因：**本 verifier 为 subagent，权限固定为 workspace-write 沙箱，无法写 `~/.npm/_cacache`**，`npm pack` 因此 EPERM（子问题仅在逐包打包用例上暴露）。
- 反证：把 `npm_config_cache` 指向工作区内可写目录（`.tmp/npm-cache-verify`）后，`npm pack --dry-run --json` 立即 exit 0 并返回合法 JSON；全量 `npm test` **316/316 pass / 0 fail**（`runs/.evidence/npm-test-isolated.log`）。
- 结论：**代码本身全绿**；as-is 的打包用例失败是 subagent 沙箱 npm 缓存写权限所致，在正常 shell（`~/.npm` 可写）下不会出现。

> 补充说明：总数 316 = 基线 267 + S1 新增 37 + S2 新增 12，题数增长符合 S0–S2 任务预期，非异常。

### 2.1 并发写入提示（重要，供 Lead 判读）

共享工作树在本次验收尾声（约 03:01–03:02）出现由**并发队友**写入的、与 E0–E2 无关的 WIP 文件：` M automation/lib/role-guard.js`、`?? automation/lib/scheduler.js`、`?? automation/lib/subagent-orchestrator.js`（属 S3/S6，O1/R2 任务）。因此此刻再跑 `git status --porcelain` 会看到这些 WIP 项——属团队并行作业的正常现象，**不是 E0–E2 的改动**。本报告的 C1/C2/C3 与 `npm test` 结果均在 **03:01:24 之前、工作树仅 `?? runs/`（tracked 干净）** 时取得，对 E0–E2 有效。判 C0「工作树干净」时应以此干净快照为准，或待并行轮次收敛后统一复核。

## 3. 处置建议（给 Lead / 后续轮次）

1. **C0 工作树**：`runs/` 未进 `.gitignore`，会让 `git status --porcelain` 恒非空。建议将 `runs/` 加入 `.gitignore` 或在轮次结束后统一提交 round 日志，使 C0 的「工作树干净」在字面口径下也为空。
2. **C0 npm test**：verifier 沙箱无法写 `~/.npm` 缓存。请在**正常终端**重跑 `npm test`，或设 `npm_config_cache=<工作区内可写目录> npm test`，即可得 316/316 的干净字面记录。该项属环境，不影响 S0–S2 代码质量。
3. 后续 V1b–V1d 沿用同一沙箱时，`npm test` 的 `packaging.test.mjs` 会重复出现该 EPERM，验收时请带 `npm_config_cache` 复跑。

## 4. 证据文件

- `runs/.evidence/c1.log` — C1 探针完整输出
- `runs/.evidence/c2.log` — C2 全量用例
- `runs/.evidence/c3.log` — C3 全量用例
- `runs/.evidence/npm-test.log` — C0 `npm test` as-is（315/316，1 fail，缓存 EPERM）
- `runs/.evidence/npm-test-isolated.log` — C0 `npm test` 隔离可写缓存（316/316 pass）

## 5. 最终判定

**Round 1（C1/C2/C3）全部退出码 0 → 通过。** C0 基线完整性满足（tag 存在、tracked 源码树干净、代码 316/316 全绿）；唯一 as-is 异常 `packaging.test.mjs` 为 subagent 沙箱 npm 缓存 EPERM，已用隔离缓存复跑证明为环境问题，非代码缺陷。
