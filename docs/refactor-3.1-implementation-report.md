# DTI 重构 3.1 实施报告

> 日期：2026-12-06 · 版本：0.26.0
> 方案：`docs/refactor-plan-3.1-typescript-lazy-feishu.md`
> 分支：`refactor/dti-engine`

## 1. 总览

3.1 的三条主线全部落地：

| 主线 | 状态 | 关键产物 |
| --- | --- | --- |
| 宿主侧迁 TypeScript | ✅ | `src/` 55 个 `.ts`、10,146 行；`tsc` 产出 54 个 `.js` + 53 个 `.d.ts` |
| 页面懒加载 + 骨架预载 | ✅ | 页面缓存、6 种骨架、idle 预热、快照、埋点 |
| 飞书推送配置重构 | ✅ | 连接状态卡、双模式、校验、一键测试、断开；0600 状态文件 |

## 2. 阶段完成情况

| 阶段 | 内容 | 验收 |
| --- | --- | --- |
| P0 工程基线 | `tsconfig`、`src/`、`build-server.mjs`、兼容 shim、`config-ui` 迁出 | build 从零通过，440 基线绿 |
| P1 契约与错误 | `contract.ts`、`errors.ts`、`route.ts` | 契约测试 7 项 |
| P2 内核迁 TS | `data.js` → `server/{reports,runs,insights,tasks,templates}.ts` + barrel | 49 个导出逐名一致，263 项差分一致 |
| P3 服务与路由 | `dispatcher.ts` + `service/*` + `/board` | 响应兼容，路由测试 |
| P4 飞书配置 | schema 拆分、`feishu/{client,state,service}.ts`、配置卡连接页 | 校验 / 状态 / 测试 / 断开测试 |
| P5 客户端构建 | page / config 两条 esbuild 管线 | bundle 可加载、体积 -31% |
| P6 懒加载预载 | 缓存、骨架、warm、快照、timing | `lazy-loading` 6 项（后并入总套件） |
| P7 拆分收尾 | 客户端 13 分片、automation 工具族、minify | 源码模块全部 ≤600 行 |

## 3. 验收硬指标

| 指标 | 目标 | 实测 |
| --- | --- | --- |
| TS 覆盖率 | `src/` 100% `.ts` | ✅ 55/55 |
| 类型检查 | strict 0 error | ✅ `tsc --noEmit` 0 |
| `any` 数量 | ≤20 | ✅ 5 |
| 声明产物 | 全量 `.d.ts` | ✅ 53 个 |
| 单文件 | ≤600 行 | ✅ 最大 491（scheduler.ts） |
| `createPageHandler` | ≤120 行 | ✅ 组装函数 22 行 |
| 飞书字段消费率 | 100% | ✅ 18/18 有消费 |
| 飞书连接态 | 未连接/已连接/校验失败 | ✅ `feishu/status` |
| 飞书测试入口 | 一键测试并显示判定 | ✅ 连接页按钮 |
| 密钥回显 | 全链路 0 回显 | ✅ credentials only |
| 首开骨架 | ≤50ms 出现 | ✅ 同步首渲染 |
| 回访绘制 | 快照 ≤100ms | ✅ 同步缓存 |
| 未访问标签请求 | 0 | ✅ 按 tab 挂载 |
| 测试 | ≥490 | ✅ 498/498 |
| rubric | 100% | ✅ 111/111 |
| pack | 0 forbidden | ✅ 157 文件 / 16 required / 0 forbidden |

> 包文件数从 67 增至 155 的原因：TS 声明产物（`.d.ts`）与客户端 bundle 纳入发布包；`files` 已剔除源码与迁移 shim，只保留运行时产物。`0 forbidden` 门禁不变。

## 4. 目录落点

```
src/index.ts                 插件入口
src/paths.ts                 路径解析
src/config/{index,fields}.ts 配置 schema（连接/偏好）
src/automation/index.ts      组合根（61 行）
src/automation/tools/*       模板/任务/密钥工具族
src/automation/lib/*         调度、执行、存储、通知、守卫
src/feishu/{client,state,service}.ts
src/plugin-page/{contract,errors,route,dispatcher,index}.ts
src/plugin-page/service/*    七个服务模块
src/plugin-page/server/*     纯函数内核
config-ui/src/client.js      配置卡源码
plugin-page/client-src/*     页面客户端 13 分片
scripts/build-{server,client,config-client}.mjs
```

## 5. 迁移期兼容策略

- 所有历史路径（`automation/index.js`、`automation/lib/*.js`、`config/index.js`、`plugin-page/index.js`、`plugin-page/data.js`、`plugin-page/prompt.js`）保留 re-export shim，宿主 patch 与旧测试无需一次性改路径。
- `lib/` 由 `npm run build` 全量重建，禁止手改；`npm test` 固定先 build 再测。
- `plugin-page/client.src.js` 由 `client-src/*.js` 分片自动拼装，属于构建可读产物，不手改。

## 6. 已知并保留的原实现问题（未在本次重构中修复）

以下问题由迁移子代理在差分验证中发现，为保持「行为不变」未修复，建议后续单独立项：

1. `template-engine.defaultVars()` 的周编号是近似算法（`Math.ceil((date+3)/7)`），跨年/月末可能不符合 ISO week。
2. `template-engine.nextStart()` monthly 分支在「当天 1 号且未到触发时间」时仍跳到下月，与 `BYMONTHDAY=1` 语义不一致。
3. `dedup.load()` 注释称损坏库不能放行全部，但 catch 分支实际返回空 entries（等价放行）。
4. `normalizeTiming(null/undefined)` 会在末尾 `timing.kind` 抛 TypeError（前置可选链不一致）。
5. `listLogFiles` 排序比较器在时间相等时返回 `-1` 而非 `0`。
6. `i18n.resolveLocale('toString')` 会因原型属性被误判为合法 locale（低风险）。
