# DTI 重构方案 3.0：TypeScript 宿主 + 懒加载/骨架预载

> **已被 `docs/refactor-plan-3.1-typescript-lazy-feishu.md` 取代**。3.1 增加飞书推送配置主线。
>
> 版本：3.0 · 2026-12-05
> 基准：`@v587d/capital-generation` 2.35.0（TypeScript 源码仓 + 自动化页面）
> 取代：`docs/refactor-plan-2.0-architecture.md` 的结构部分
> 与根目录 `refactor-plan.md` 的关系：那份管「执行层迁移」（宿主 schedule → 自建引擎）；本份管「工程架构与页面体验」，两者并行

---

## 0. 结论

3.0 在 2.0 的结构重构上补两条主线：

1. **宿主侧迁 TypeScript**：`src/` 全 TS，`tsc` 产出 `lib/` 与 `.d.ts`；客户端 bundle 保持 JS。
2. **页面懒加载 + 骨架预载**：标签页首次访问才取数；页面级缓存；六种页面骨架；空闲预热快照；首开耗时埋点。

目标不变：不改用户可见行为。所有阶段以 440 测试 + rubric 100% + pack 0 forbidden 为门禁。

---

## 1. CapGen 的 TS 架构（证据）

| 项目 | 事实 | 作用 |
| --- | --- | --- |
| tsconfig | `ES2022` / `NodeNext` / `strict` / `declaration: true` | 严格类型与声明产物 |
| 目录 | `rootDir: src`，`outDir: lib` | 源码与产物分离 |
| 规模 | 11 个领域，87 个 TS 文件 | 按域组织 |
| 类型密度 | 337 个 `interface`，85 处 `as const` | 契约显式化 |
| 声明产物 | `lib` 内 115 个 `.d.ts` | 对外可消费 |
| 构建 | `npm run clean && tsc && copy-assets && build:*-client` | 单命令可重复 |
| 测试 | `"test": "npm run build && node --test test/*.test.mjs"` | 测的是构建产物 |
| 导出 | 18 个子路径，各带 `types` / `import` | 按需挂载 |
| 客户端构建 | `scripts/build-automation-client.mjs`：esbuild bundle → 包一层 `__ModuleLoader__.load` | 源码可读、产物可压缩 |

**边界**：CapGen 的 TS 只覆盖非浏览器宿主代码。`automation/` 与所有客户端 bundle 仍是 JS；JS 文件用 JSDoc 引用 TS 类型（例如 `/** @type {readonly import('./schema.js').BuiltinDefinition[]} */`）。DTI 照此边界执行，不引入 TSX 工具链。

---

## 2. CapGen 的懒加载与骨架预载（证据）

| 机制 | 实现位置 | 行为 |
| --- | --- | --- |
| 客户端常驻 | 各 `package.json` `dsh.client.immediately: true` | 打开应用即注册，无二次加载 |
| 页面懒挂载 | `ctx.slots.inject('main', () => ctx.slots.register(...))` | 页面按需挂载 |
| 标签懒取 | `useEffect(..., [tab])`，仅进入 tasks/runs 时调 `loadTasks()` / `loadRuns()` | 未访问标签零请求 |
| 数据保留 | 页面级 state 持有 `tasks` / `runs` / `board` | 回访不闪骨架 |
| 首开骨架 | 11 个骨架组件（`BoardSkeleton`、`TaskDashboardSkeleton`、`RunsSkeleton`、`SkeletonHistory`、`SkeletonTaskTable`、`SkeletonRunRow`、`SkeletonTemplateCard` 等） | 首屏不空白 |
| 空闲预热 | `apply()` 内 `requestIdleCallback(startWarm, {timeout: 4000})`，否则 `setTimeout(..., 2000)` | 首次打开已有快照 |
| 快照缓存 | `readBoardSnapshot` / `writeBoardSnapshot`（localStorage） | 先画缓存再校验 |
| 预热节流 | 有快照则跳过；10 秒内重复请求跳过；`warmStarted` 互斥；失败重置 | 不浪费请求 |
| 耗时埋点 | `window.__CA_LAST_TIMING__ = { clickToMountMs, mountToBoardMs, at }` | 量化 click→mount→paint |

关键注释（CapGen 原文）："A cached board paints immediately; the request below still revalidates it." 以及 "unvisited tab never shows a false empty state."

---

## 3. DTI 现状差距

| 维度 | CapGen | DTI 现状 | 差距 |
| --- | --- | --- | --- |
| 类型系统 | 全量 TS + `.d.ts` | 纯 JS，无类型 | 从零建 |
| 构建 | tsc + 5 条客户端管线 | 无 | 从零建 |
| 标签懒取 | 首次访问才拉 | 组件级已懒挂载（切 tab 卸载） | 接近 |
| 数据保留 | 页面级缓存 | 切页即卸载，回访重拉并闪骨架 | 需补 |
| 骨架 | 11 种页面骨架 | 1 种通用三行骨架 `Skeleton` | 需补 |
| 空闲预热 | 有，带快照与节流 | 无 | 需补 |
| 耗时埋点 | 有 | 无 | 需补 |
| 测试 | 157 个测试文件 | 37 个文件 / 440 用例 | DTI 已有基础 |

DTI 待迁宿主代码约 7,094 行：`lib` 659 + `automation` 3,869 + `config` 259 + `plugin-page` 服务端 2,307。客户端 `plugin-page/client.js` 3,238 行保持 JS。

---

## 4. 目标架构

```
src/                       TypeScript 源码（全部宿主代码）
  index.ts                 插件入口（原 lib/index.js）
  paths.ts                 路径解析
  config/index.ts          配置 schema（schemastery）
  automation/
    index.ts               组合根
    tools/                 template / task / secret 工具族
    lib/                   调度、执行、存储、通知、守卫
  plugin-page/
    index.ts               apply 只做组装
    contract.ts            路由、错误码、上限的单一来源
    errors.ts              PageError(code, message, status)
    route.ts               路由表 + dispatch
    service/               reports / runs / tasks / templates / system / board
    server/                纯函数内核：report-parse / run-state / heatmap / task-row / template-parse / logs / summary
    prompt.ts
  types/
    contracts.ts           共享 DTO 与 API 类型
lib/                       tsc 输出（js + .d.ts），不再手写
config-ui/client.js        配置客户端（从 lib/client.js 迁出，保持 JS）
plugin-page/
  client.src.js            页面客户端可读源码（JS + JSDoc）
  client.js                esbuild 产物（P4 起生成）
scripts/
  build-server.mjs         tsc -p tsconfig.json
  build-client.mjs         esbuild → plugin-page/client.js
tsconfig.json
```

`lib/` 从「源码目录」改为「构建产物」。迁移期在 `plugin-page/index.js` 保留一层兼容 shim，避免 `cordis.patch.yml` 路径断裂。

---

## 5. tsconfig（草案）

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "moduleDetection": "force",
    "rootDir": "./src",
    "outDir": "./lib",
    "declaration": true,
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "allowJs": true
  },
  "include": ["src/**/*"]
}
```

- `allowJs` 只在迁移期开启，P6 删除。
- 新文件一律 `.ts`，从第一天起受 `strict` 约束。
- 旧 `.js` 迁入 `src/` 时先原样编译，再逐批改 `.ts`。
- 依赖新增：`typescript`、`esbuild`（devDependencies）；`zod`（runtime，用于服务端写入校验，CapGen 同款）。

---

## 6. 类型边界与迁移批次

| 层 | 语言 | 理由 |
| --- | --- | --- |
| 入口与配置 | TS | 契约稳定，收益高 |
| automation | TS | 调度与状态机复杂 |
| plugin-page 宿主 | TS | 路由与服务需要类型 |
| plugin-page 客户端 | JS + JSDoc | 与 CapGen 一致，避免 TSX 工具链 |
| scripts / preset / tools | JS / Python | 不参与运行时 |

| 批次 | 范围 | 行数 |
| --- | --- | --- |
| B1 | `lib/index.js`、`lib/paths.js`、`config/` | 365 |
| B2 | `automation/lib/` 纯函数模块（template-engine、schedule-calc、run-status、report-gate、dedup） | 约 1,600 |
| B3 | `automation/` 执行模块（task-store、task-service、runner、scheduler、session-runner、subagent-orchestrator） | 约 1,300 |
| B4 | `plugin-page/data.js` 内核 | 1,153 |
| B5 | `plugin-page/index.js` 路由 | 1,135 |
| B6 | `automation/index.js` 组合根 | 505 |
| B7 | 客户端 JSDoc 与 `checkJs` | 3,238 |

---

## 7. 懒加载状态机

```
[*] → 冷启动
冷启动 → 骨架：首次进入
骨架 → 就绪：数据到达
就绪 → 后台校验：再次进入
后台校验 → 就绪：新数据到达
骨架 → 错误：请求失败
错误 → 骨架：点击重试
```

四个状态对应四个 UI 分支。冷启动与骨架只出现一次。回访直接画缓存，不闪骨架。

实现要点：

- 页面级 `Map<tabKey, { data, status, updatedAt }>`，切换标签不销毁。
- 首次进入某标签才发请求；之后回访先画缓存再后台校验。
- 错误保留旧数据，用横幅提示，不清空页面。

---

## 8. 骨架体系

| 骨架 | 覆盖页面 | 结构 |
| --- | --- | --- |
| `BoardSkeleton` | 看板 | 统计条 + 卡片流 + 侧栏 |
| `TasksSkeleton` | 任务 | 筛选行 + 表头 + 六行 |
| `RunsSkeleton` | 运行 | 热力图块 + 五条运行行 |
| `ReportsSkeleton` | 报告 | 四张报告卡 |
| `DetailSkeleton` | 任务详情 | 标题 + 元信息 + 正文行 |
| `ReportViewSkeleton` | 报告详情 | 文章标题 + 段落行 |

现有 `Skeleton` 保留为底层原子。新骨架由它组合，不重复 CSS。所有 shimmer 动画尊重 `prefers-reduced-motion`。

---

## 9. 预热与快照策略

| 规则 | 取值 | 说明 |
| --- | --- | --- |
| 触发时机 | `requestIdleCallback`，4 秒超时 | 不阻塞首屏 |
| 兜底 | `setTimeout` 2 秒 | 无 idle API 时 |
| 预热内容 | 看板聚合 + 报告首页 | 只发一到两个请求 |
| 存储 | localStorage，键带版本 | 结构变更即失效 |
| 有效期 | 10 分钟 | 超时只做兜底 |
| 节流 | 10 秒内不重复 | 与 CapGen 一致 |
| 失败 | 静默重试下一次 | 不打扰用户 |
| 安全 | 不存密钥与原文 | 只存展示字段 |
| 上限 | 单条 ≤ 200KB | 超限不写 |

打开页面先读快照并立即绘制。随后发新鲜请求覆盖。快照永不标记为已校验。

---

## 10. 性能埋点

```js
window.__DTI_LAST_TIMING__ = {
  clickToMountMs: 12,
  mountToBoardMs: 86,
  at: '2026-12-05T23:40:00+08:00'
}
```

- `clickToMountMs`：导航点击到页面挂载。
- `mountToBoardMs`：挂载到看板绘制第一帧。
- 只读诊断，不发送遥测。

验证方式：DevTools 网络面板。未访问标签应为零请求；第二次打开应 ≤100ms 出快照。

---

## 11. 七阶段计划

| 阶段 | 内容 | 工作量 | 验收门 |
| --- | --- | --- | --- |
| P0 工程基线 | tsconfig、`src/`、`build-server.mjs`、兼容 shim、`config-ui` 迁出 | M | build 通过 + 440 绿 + pack 不变 |
| P1 契约与错误 | `contract.ts`、`errors.ts`、路由骨架 | S | 契约测试 + 440 |
| P2 内核迁 TS | `data.js` 拆 `server/*.ts` + barrel | M | 类型 0 错 + 440 |
| P3 服务与路由 | `service/*.ts` + 路由表 + `/board` 聚合端点 | M | 响应 diff 0 + 440 |
| P4 客户端构建 | `client.src.js` → esbuild（先不压缩） | S | factory 测试 + 四页截图 |
| P5 懒加载预载 | 状态机、六种骨架、warm、埋点 | M | 网络与截图验证 |
| P6 拆分与收尾 | 客户端拆模块、automation 拆族、开压缩 | L | 全量 + ≥30 新测 |

每阶段结束跑同一组门禁：440 测试、rubric 100%、pack 0 forbidden。

### 为什么 P4 先不压缩

DTI 现有 8 个测试文件直接读 `client.js` 源码文本（如 `'function TasksTab'`）。压缩会破坏这些断言。P4 只做 bundle，不做 minify；P6 把文本断言迁移为组件行为测试后，再开启压缩。

---

## 12. 验收硬指标

| 指标 | 现状 | 目标 |
| --- | --- | --- |
| TS 覆盖率 | 0 | `src/` 下 100% `.ts` |
| 类型检查 | 无 | `strict` 0 error |
| `any` 数量 | 不适用 | ≤20 且只在新迁移文件 |
| 声明产物 | 无 | `lib/*.d.ts` 全量生成 |
| 单文件 | 3,238 行 | 源码模块 ≤600 行 |
| `createPageHandler` | 约 850 行 | ≤120 行 |
| 首开骨架 | 三行占位 | 页面级骨架 ≤50ms 出现 |
| 回访绘制 | 重拉并闪骨架 | 快照 ≤100ms 绘制 |
| 未访问标签请求 | 未知 | 0 |
| 测试 | 440 | ≥470 |

---

## 13. 风险与回滚

| 风险 | 触发点 | 处置 |
| --- | --- | --- |
| 双份真相 | `src` 与 `lib` 并存 | `lib` 只由构建生成，禁止手改 |
| 测试文本耦合 | 客户端压缩 | P4 先不压缩，P6 再开 |
| 路径迁移断裂 | 包入口改路径 | 保留一层兼容 shim |
| 构建拖慢开发 | 每次改码要 build | `tsc --watch` + 提交前全量 |
| 快照脏数据 | 结构升级 | 键名带版本，自动失效 |
| 类型迁移停滞 | 长期 `allowJs` | P6 强制删除 `allowJs`，未迁文件列入清单 |

---

## 14. 立即执行

先做 P0：只建工程骨架，不改业务逻辑。P0 通过后再做 P1 与 P2。

P0 完成标准：

1. `npm run build` 从零生成 `lib/` 与 `.d.ts`。
2. `npm test` 在 build 后 440 全绿。
3. `npm run check:pack` 仍是 67 文件、0 forbidden。
4. 页面与配置卡片行为不变。
