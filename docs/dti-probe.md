# DTI E0 S0 API 探针记录（dti-probe）

> 任务：dsh-team E0（S0 探针）· 执行：engine-core · 生成：2026-12-04T02:38:44.238Z
> 复现命令：`node scripts/probe-subagent-api.mjs`（退出码 0 = C1 通过）

## 1. 结论速览

- **C1 通过**：CLI 0.2.2-rc.1 运行时 `ctx.subagents.startActivation` 为 function；`ctx.schedule.list({})` 返回真实条目。
- **Q2（scheduleItemKeys）**：`createdAt, id, involvedSessionIds, kind, lastDelivery, prompt, rrule, scheduledAt, status, target, title, updatedAt`
- **nextFireAt**：**不存在**——D7 的 carrierNextFireAt 证实无此字段，R2 双写比对需改用 scheduledAt/lastDelivery + 自算下次触发时间
- **Q3（rc.1 vs rc.5）**：两个运行时都有 startActivation，但 **Spec 形状不同**（rc.1 嵌套 request / rc.5 扁平 + name?）——见第 5 节，O1 必须按 desktop rc.5 形状编码。
- **Q4（临时工具注册）**：可用（dti_probe_subagents 注册成功）

## 2. 探针方法（可复现）

一次性宿主探针，不依赖也不改动生产宿主：
1. `DSH_HOME=<repo>/.tmp/e0-home`（gitignored）+ 临时 profile `e0-probe` = `@deepseek-ai/dsh-base` + `@deepseek-ai/dsh-web-app`（schedule 服务在 web-app 层提供）+ 临时探针插件 `e0-probe-plugin`（scripts/e0-probe-plugin.mjs 复制入 `.tmp/`）。
2. 插件 `inject: ['subagents', 'schedule', 'tools']`（cordis 按 inject 守卫属性访问，缺 'tools' 则 ctx.tools 取值抛错），`apply(ctx)` 枚举服务表面（原型链逐层、不触发访问器）、调用 `ctx.schedule.list({})`、注册临时工具 `dti_probe_subagents`（parameters 用纯 JSON schema record，非 schemastery 对象），结果原子写入 `.tmp/e0-probe-dump.json`。
3. 宿主调度存储种子：真实 storages/schedule.json 拷贝（全部条目置 paused）（全部条目强制 paused，一次性宿主不投递、不建会话、零 LLM 消耗）。
4. 脚本等待最终 dump（含 scheduleList）后 SIGTERM 整个进程组并 SIGKILL 兜底；host 日志留在 `.tmp/e0-host.log`（含 token，不外传）。

## 3. 运行时表面（CLI 0.2.2-rc.1，真实 apply(ctx) 枚举）

### 3.1 ctx.subagents 成员（key: typeof）

```
@deepseek-ai/dsh-typert-protocol/remote-methods: object
assertCapabilities: function
config: object
ctx: object
drainChildren: function
drainDescendants: function
emitLifecycle: function
expectProvider: function
getProvider: function
interrupt: function
interruptByParent: function
list: function
listChildren: function
listDescendants: function
manager: object
name: string
observeActivation: function
prepareContinuable: function
prompt: function
providers: object
registerProvider: function
requireManager: function
resolveMaxDepth: function
sendMessage: function
startActivation: function
Symbol(cordis.extend): function
Symbol(cordis.filter): function
Symbol(cordis.init): function
Symbol(cordis.resolveConfig): function
Symbol(cordis.tracker): object
Symbol(dsh.subagent.deliverPrompt): function
typertRemote: object
waitForChildren: function
```

### 3.2 ctx.schedule.list({})

```
total=4 shown=4 limit=100 offset=0 itemCount=4
scheduleItemKeys: createdAt, id, involvedSessionIds, kind, lastDelivery, prompt, rrule, scheduledAt, status, target, title, updatedAt
nextFireAt: absent
```

首条目标量样例（长文截断）：

```json
{
  "id": "schedule-b8472fe3-d722-46ca-a92e-9740d6d4f73e",
  "kind": "rrule",
  "title": "数字孪生/物理AI/世界模型 24小时新闻调研日报",
  "prompt": "【数字孪生/物理AI/世界模型 · 24 小时新闻调研日报 · DSH 自动化任务】\n\n你是数字孪生 / 物理AI / 世界模型 行业情报分析师。每个运行日北京时间 08:00，执行一轮「最近 24 小时新闻调研」，产出一份中文 Markd…(6349 chars)",
  "rrule": "DTSTART;TZID=Asia/Shanghai:20261203T080000\nRRULE:FREQ=DAILY;INTERVAL=1",
  "scheduledAt": "2026-12-05T00:00:00.000Z",
  "target": "{object}",
  "involvedSessionIds": "[array:2]",
  "status": "paused",
  "createdAt": "2026-12-02T12:15:15.336Z",
  "updatedAt": "2026-12-04T00:00:02.506Z",
  "lastDelivery": "{object}"
}
```

### 3.3 ctx.schedule 服务成员（供 R2/I1-I3 迁移参考）

```
@deepseek-ai/dsh-typert-protocol/remote-methods: object
catalog: function
chain: object
create: function
ctx: object
deleteInactive: function
deliveryLimits: function
edit: function
emitChanged: function
entries: function
entry: function
getDomain: function
history: function
initialized: function
limits: object
list: function
name: string
notifications: object
notify: function
queueNotification: function
ready: object
remoteCreate: function
remoteEdit: function
remoteHistory: function
remoteList: function
removeRows: function
requireSessionCreation: function
resolveTarget: function
resolveWebAgent: undefined
run: function
runtime: object
serialize: function
stopping: boolean
stopSessionTasks: function
Symbol(cordis.extend): function
Symbol(cordis.filter): function
Symbol(cordis.init): function
Symbol(cordis.resolveConfig): function
Symbol(cordis.tracker): object
typertRemote: object
validateTarget: function
view: function
```

## 4. Q4 临时工具注册结果

`ctx.tools.register(defineTool({ name: 'dti_probe_subagents', ... }))` 成功——宿主支持临时插件工具注册（计划 D8 的方式 A 可行）。工具随一次性宿主结束即消失，全程未触碰 automation/index.js。

## 5. Q3 关键差异：rc.1 与 rc.5 的 SubagentActivationSpec

| 运行时 | Spec 形状 | 出处 |
|---|---|---|
| CLI 0.2.2-rc.1（本次探针对象） | 嵌套 `request: Omit<SubagentStartRequest,...>` | ~/.openclaw/tools/node-v22.22.0/.../dsh-subagent/lib/typert.host.js:828（startActivation 签名 L193-L201） |
| app 0.2.2-rc.5（DTI 实际生产宿主） | 扁平 `extends Omit<SubagentStartRequest,...>` + `name?` | /Applications/DeepSeek Harness.app/.../dsh-subagent/lib/typert.host.js:791（startActivation 签名 L146-L156） |

rc.1：

```ts
export interface SubagentActivationSpec {
    readonly provider: string;
    readonly label: string;
    readonly childId?: SessionId;
    readonly request: Omit<SubagentStartRequest, 'label' | 'signal'>;
    readonly signal: AbortSignal;
    readonly delivery: 'parent' | 'caller';
}
```

rc.5：

```ts
export interface SubagentActivationSpec extends Omit<SubagentStartRequest, 'label' | 'signal'> {
    readonly provider: string;
    readonly label: string;
    readonly name?: string;
    readonly childId?: SessionId;
    readonly signal: AbortSignal;
    readonly delivery: 'parent' | 'caller';
}
```

约束：**O1（subagent-orchestrator）必须按 desktop rc.5 扁平形状编码**（prompt/parent 等直接放在 spec 上层），不得沿用 rc.1 的嵌套 request；upgrade-guide/v0.2.1-rc.2/subagent-activation-options：rc.5 已移除嵌套 request 字段，rc.1 仍要求 request 嵌套。

## 6. 静态旁证（app 0.2.2-rc.5，活宿主不可重启枚举）

- dsh-tool-subagent/lib/index.js:468 — ctx.subagents.startActivation({...})（app 0.2.2-rc.5）
- ScheduleCatalogEntry = ScheduleRecord & { target; involvedSessionIds; status; createdAt?; updatedAt?; executionActive?; deliveryFloorEndsAt?; lastDelivery? }（dsh-schedule/lib/typert.host.js:2316，app rc.5）
- ~/.dsh/profiles/desktop/package.json — "@dti/digital-twin-intel": "link:<workspace>/digital-twin-intel-plugin"；node_modules/@dti/digital-twin-intel 为指向本仓库的 symlink。（活宿主加载的就是本仓库代码，改代码后需宿主重载才生效。）
- 活宿主 0.2.2-rc.5 运行时证据：本探针会话自身即 `startActivation` 的产物（dsh-team spawn 出的真实 sub-agent 会话）；桌面宿主无法在会话内安全重启/重载插件（subagent 权限固定，审批类操作自动拒绝），故 rc.5 的 typeof 枚举以静态源码 + 本条运行时旁证为准。
- 活宿主真实调度存储：`~/.dsh/storages/schedule.json`（unit schedule v2；record: id/kind/title/prompt/rrule/scheduledAt；条目壳: record/involvedSessionIds/status/createdAt/updatedAt/target/lastDelivery/deliveryHistory）。

## 7. 限制与未决

- rc.5 运行时的 `startActivation: function` 字面枚举未直接取得（活宿主不可重启）；若 O1/R2 需要，可由 Lead 在宿主重启窗口用同一探针 profile（换 CLI 为 app runtime）复测。
- 一次性宿主为 CLI rc.1；desktop rc.5 的行为差异以第 5/6 节静态源码为准。
- scheduleItemKeys 来自 paused 条目：`executionActive`/`deliveryFloorEndsAt` 为运行时可选字段，paused 种子未触发（静态类型见第 6 节）。
- 失败分支：本脚本退出码非 0 时，按 dsh-team-dev-plan §7——E0 failurePolicy=abort_team，退化为「保留宿主调度 + 只做波次编排」。
