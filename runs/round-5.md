# Round 5 · 最终独立验收执行记录（V1 / C0–C12）

> 验收方：verifier（独立验收，只读执行，未改动任何测试/评分/源码、未改 package 脚本）
> 分支：`refactor/dti-engine` @ `204bcc8`（S0–S9 全部落地）· tag `pre-refactor-baseline` 存在
> 任务源：`runs/task-list.md` §验收命令索引 C0–C12；`dsh-team-dev-plan.md` §6
> 验收时间：2026-12-04T03:26–03:28Z（Asia/Shanghai 11:26–11:28）
> 运行环境：verifier 为 subagent（workspace-write 沙箱）。凡触发 `npm pack` 的命令以 `npm_config_cache=<工作区可写目录>` 运行，规避沙箱对 `~/.npm` 的写拒绝（见末节「环境注记」，已证为环境非产品）。

## C0–C12 结果矩阵

| 编号 | 命令 / 判据 | 关键输出 | 退出码 | 判定 |
|---|---|---|---|---|
| **C0** | `git status --porcelain`；`npm test`；`git tag --list 'pre-refactor-baseline'` | tracked 树干净（仅 `?? runs/` 验证日志）；362/362 pass；tag 存在 | 0 | ✅ PASS（注1） |
| **C1** | `node scripts/probe-subagent-api.mjs` | `startActivation: function`；`scheduleItemKeys` 记录；4/4 断言 PASS | 0 | ✅ PASS |
| **C2** | `node --test test/schedule-calc.test.mjs` | 37/37 | 0 | ✅ PASS |
| **C3** | `node --test test/runner.test.mjs` | 12/12（success/failure/timeout） | 0 | ✅ PASS |
| **C4** | `node --test test/subagent-orchestrator.test.mjs test/role-guard.test.mjs`；`! grep -q agentPreset subagent-orchestrator.js` | 21/21；agentPreset=0 | 0 | ✅ PASS |
| **C5** | `node --test test/templates.test.mjs test/runner.test.mjs`；`grep -l '^roles:' templates/*.md` | 17/17；3/3 模板含 roles | 0 | ✅ PASS |
| **C6** | `node --test test/run-record.test.mjs test/page-data.test.mjs test/run-status.test.mjs` | 48/48 | 0 | ✅ PASS |
| **C7** | `node --test test/scheduler.test.mjs` | 13/13 | 0 | ✅ PASS |
| **C8** | 三文件 `schedule.*` 触点=0；`node --test test/task-service.test.mjs test/plugin-page.test.mjs test/tools.test.mjs` | 触点 0；64/64 | 0 | ✅ PASS |
| **C9** | `grep -c ctx.config runner.js ≥1`；`! grep 'export function apply() {}' config/index.js`；`node --test test/config-consumption.test.mjs test/dedup-feishu.test.mjs` | ctx.config=1；apply(){} 缺；13/13 | 0 | ✅ PASS |
| **C10** | `node --test test/runs-page.test.mjs test/plugin-page.test.mjs` | 58/58（含 `/runs/:id/waves` 直测） | 0 | ✅ PASS |
| **C11** | `npm test`；`npm run check`；`check:rubric`；`check:compat`；`check:pack` | 362/362；check ok；rubric **100.0%**；compat **8/8**；pack **61 files/12 required/0 forbidden** | 0 | ✅ PASS（注2） |
| **C12** | `runOnce` 单波次 + `test -f runs/*/out.txt` | `succeeded 1`；`artifact ok`（`runs/run-t1-.../out.txt`） | 0 | ✅ PASS |

**C0–C12 全部退出码 0；阻塞项 0。** 证据详见 `runs/.evidence/final-*.log`。

## 关键判据明细

- **C1**：`startActivation: function`（final-c1.log）＋ `scheduleItemKeys: createdAt, id, involvedSessionIds, kind, lastDelivery, prompt, rrule, scheduledAt, status, target, title, updatedAt`；`nextFireAt: absent`。探针幂等重写仅刷新 `docs/dti-probe.md` 生成时间戳，跑后已 `git checkout` 还原。
- **C4**：`grep -c agentPreset automation/lib/subagent-orchestrator.js`=0；`! grep -q` 无匹配→取反 exit 0。用例含 `spec never carries a preset pointer field`、`spawnRole ... no preset field`。
- **C8**：`automation/index.js`、`automation/lib/task-service.js`、`plugin-page/index.js` 对 `schedule\.(list|create|edit|delete|run)` 命中 = 0；用例 `dti_task_create/list use the local task table, never the host schedule`。
- **C11-pack**：`ok 61 files packed, 12 required entries present, 0 forbidden`；额外核对包内文件不含 `runs/ .tmp/ node_modules/ test/` 垃圾（junk=0），61 为合法源码（较基线 54 增加系 S3–S9 新增模块）。
- **C12**：`runOnce({taskId:'t1',roles:[{id:'writer',wave:1,output:'out.txt'}]}, {runsRoot:'./runs', launcher:写 out.txt 返回 succeeded})` → `console.log(r.status, r.waves.length)` = `succeeded 1`；`runs/run-t1-20261204-032709-ef2c/out.txt` 存在 → `artifact ok`。（计划 §6.3 片段省略了 launcher；runOnce 契约强制需要 launcher，故按 runner 自身成功路径用例以 stub launcher 执行，产物真实落盘。）

## 环境注记（透明披露，非产品缺陷）

verifier 为 subagent（workspace-write 沙箱）无法写 `~/.npm/_cacache`，导致两条**触发 `npm pack`** 的命令在「默认 ~/.npm 缓存」下报 `EPERM`：
- as-is `npm test`：361/362（仅 `packaging.test.mjs` 失败，EPERM）〔envnote-npmtest-asis.log〕
- as-is `npm run check:pack`：`EPERM syscall open 路径 /Users/alpar.wen/.npm/_cacache/tmp/...`〔envnote-checkpack-asis.log〕
- 实证非 root 归属：`find ~/.npm -user root | wc -l` = **0**，`~/.npm` 属主 `alpar.wen:staff`（npm 的「root-owned files」为误导文案）。
- 以 `npm_config_cache=<工作区可写目录>`（等价正常可写环境）重跑：`npm test` **362/362**、`check:pack` **61 files/12 required/0 forbidden** 均 exit 0。

结论：此两处 as-is 失败纯属 verifier 沙箱的 npm 缓存写权限，代码/产品全绿；在正常 shell 下不会出现。

**注1**：C0「工作树干净」——`git status --porcelain` 仅 `?? runs/`（验证日志目录，内含 task-list/round-*.md/.evidence，属验证产物）；`git status --porcelain --untracked-files=no` 为空即 tracked 源码树干净。建议 Lead 在收尾 commit 中提交或 gitignore `runs/`。
**注2**：C11 `npm test` 362（≥267，重构新增用例）；`check:pack` 61 文件（基线 54 + 新增模块，0 违禁），两者为题数/文件数随重构自然增长，实质判据（0 fail / 0 forbidden / required 齐）全部满足。
