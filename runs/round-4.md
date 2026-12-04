# Round 4 · 独立验收报告（V1d / S8–S9）

> 验收方：verifier（独立验收，只读执行，未改动任何测试/评分/源码）
> 分支：`refactor/dti-engine` @ `204bcc8`（S8 `a94f0d2` + S9 `204bcc8` P1）
> 任务源：`runs/task-list.md` §轮次约定（Round 4 通过条件 = **C9、C10 全部退出码 0**）；`dsh-team-dev-plan.md` §6.2 / §6.3 / D11
> 验收时间：2026-12-04T03:25Z 前后（Asia/Shanghai 11:25）
> 覆盖任务：I4（S8 配置消费）、P1（S9 页面接入 / waves 端点）

## 0. 结论速览

| 项 | 命令 / 判据 | 退出码 | 判定 |
|---|---|---|---|
| **C9** S8 配置消费 | `grep -c 'ctx.config' runner.js ≥1`；`! grep 'export function apply() {}' config/index.js`；`node --test test/config-consumption.test.mjs test/dedup-feishu.test.mjs` | **0**（条件成立；13/13） | ✅ **PASS** |
| **C10** S9 页面接入 | `node --test test/runs-page.test.mjs test/plugin-page.test.mjs` | **0**（58/58） | ✅ **PASS** |
| **附加** waves 端点 | `/dti-page/runs/:id/waves` 返回 waves 数组（独立函数级验证 + 提交内测试） | **0** | ✅ **VERIFIED** |

**Round 4 权威通过条件（C9/C10 全部退出码 0）：满足。**

## 1. 逐项执行明细（均 @ HEAD 204bcc8 干净提交态）

### C9 — S8 配置消费 ✅ PASS（exit 0）

命令原文：
```bash
test "$(grep -c 'ctx.config' automation/lib/runner.js)" -ge 1
! grep -q "export function apply() {}" config/index.js
node --test test/config-consumption.test.mjs test/dedup-feishu.test.mjs
```
实测：
- `grep -c 'ctx.config' automation/lib/runner.js` = **1** → `test 1 -ge 1` exit 0 ✓
- `grep -q "export function apply() {}" config/index.js` → 无匹配（exit 1）→ `!` → **PASS**（旧空壳 apply 已被真实消费取代）✓
- `config-consumption.test.mjs` + `dedup-feishu.test.mjs`：
```
# tests 13
# pass 13
# fail 0
```
判据（G9）：条件成立 ✓ 且测试全过 ✓。**通过。**

### C10 — S9 页面接入 ✅ PASS（exit 0）

命令原文：
```bash
node --test test/runs-page.test.mjs test/plugin-page.test.mjs
```
实测（`runs/.evidence/c10-tests.log`）：
```
# tests 58
# pass 58
# fail 0
```
判据（G10 前半）：测试全过 ✓。

### 附加 — `/dti-page/runs/:id/waves` 返回 waves 数组 ✅ VERIFIED

**方式一：提交内直测（`test/runs-page.test.mjs:180`）**
```
test('/runs/:id/waves serves the wave layer as an array', ...)
  assert.ok(Array.isArray(data.waves), 'waves must be an array')
  assert.equal(data.waves.length, 2)
  assert.equal(data.waves[0].wave, 1)
  ... unknown run => assert.deepEqual(...waves, [], 'an unknown run still yields an array')
```
该用例随 S9 提交纳入 C10 测试集，58/58 全过。

**方式二：独立函数级验证（`runs/.evidence/c10-waves-verify.log`）**
用 `createPageHandler({pipelineRoot})` 构造真实 handler，造 `runs/<runId>/waves.jsonl`（2 波），直接请求 `/dti-page/runs/<id>/waves`：
```
[1] runId     status=200 body={"runId":"run-X","waves":[{"wave":1,...},{"wave":2,...}],"total":2}  => PASS（waves 为数组、长度 2）
[2] sessionId status=200 解析回 runId 的同一 waves 数组                                                    => PASS
[3] missing   status=200 body={"runId":"no-such-run","waves":[],"total":0}                                 => PASS（未知 run 仍返空数组）
RESULT: PASS — /dti-page/runs/:id/waves returns waves array   [exit 0]
```
两路证据一致：**端点确实返回 `waves` 数组**（含 runId/ sessionId 解析、缺失降级为空数组），满足 G10 与 D11 要求。

## 2. 额外完整性核验（非门禁）

全量回归（`runs/.evidence/r4-npm-test.log`）：
```bash
npm test            # 隔离可写缓存
# tests 362
# pass 362
# fail 0        exit 0
```
362 = 上轮 354 + S8/S9 新增用例，**S8–S9 未打破任何既有用例，零回归**。

## 3. 并发说明与最终锁定

- 首次执行时（约 11:21）S9 改动尚在工作树未提交，且 `test/runs-page.test.mjs` 仍被 P1 编辑中；为避免「测试的是提交前/半成品工作树」的竞态，**待 P1 落提交（`204bcc8`）后，于干净提交态 HEAD 完整重跑 C9/C10/waves/全量**，本报告所有结论均以 HEAD `204bcc8`、工作树 `?? runs/` 干净态为准。

## 4. 证据文件

- `runs/.evidence/c9-tests.log` — C9 用例（13/13）
- `runs/.evidence/c10-tests.log` — C10 用例（58/58，含 waves 直测）
- `runs/.evidence/c10-waves-verify.log` — waves 端点独立函数级验证
- `runs/.evidence/r4-npm-test.log` — 全量回归（362/362）

## 5. 最终判定

**Round 4（C9/C10）全部退出码 0 → 通过。** `/dti-page/runs/:id/waves` 已验证返回 waves 数组（提交内测试 + 独立函数级验证双证）；额外全量回归 362/362 全绿，S8–S9 无回归。
