# DTI 架构重构方案 2.0（CapGen 对照版）

> **已被 `docs/refactor-plan-3.1-typescript-lazy-feishu.md` 取代**。3.1 覆盖 TypeScript 宿主、懒加载/骨架预载与飞书推送配置三条主线。
>
> 版本：2.0 · 2026-12-05
> 对照对象：`@v587d/capital-generation` 2.35.0（含 TypeScript 源码仓）
> 适用范围：`plugin-page/*`、`automation/index.js`、`lib/*` 的结构重构
> 与根目录 `refactor-plan.md` 的关系：那份管「执行层迁移」（宿主 schedule → 自建引擎）；本份管「代码结构」，两者并行不冲突

---

## 0. 结论

DTI 的功能覆盖已经达标。RUBRIC 显示主页 96.4%、任务页 100%、运行页 100%。

真正的短板是实现结构，集中在三处：

| 热点 | 现状 | 问题 |
| --- | --- | --- |
| `plugin-page/client.js` | 3238 行 | 40+ 组件、样式、i18n、helpers 全在一个 factory |
| `plugin-page/data.js` | 1153 行 | 文件 IO、格式化、markdown 渲染、模板解析混在一起 |
| `plugin-page/index.js` `createPageHandler` | 约 850 行 | 一条 if 链直接读文件、拼格式、发响应 |

本轮重构只改结构。不新增功能，不删功能，不改用户可见行为。

---

## 1. 对比基线

| 项目 | CapGen 2.35.0 | DTI 0.25.0 |
| --- | --- | --- |
| 主语言 | TypeScript strict（ES2022 / NodeNext） | JavaScript ESM |
| 生产源码 | 约 6.5 万行（src 41,195 TS + automation 17,683 + client 6,661） | 约 1.0 万行（plugin-page 5,545 + automation 3,869 + lib 659） |
| 最大单文件 | 6,661 行 `automation/client.src.cjs` | 3,238 行 `plugin-page/client.js` |
| 模块粒度 | 约 100 个源文件 / 15 个领域目录 | 3 个平铺目录 |
| 客户端面 | 5 个（automation/config/watchlist/national-team/chart-ui） | 2 个（page/config） |
| 测试 | 157 个测试文件 | 37 个文件 / 440 用例 |
| 构建 | `tsc` + 5 条 esbuild 客户端管线 | 无构建，手写产物直接发布 |
| 版本管理 | `files[]` 显式清单 + `.d.ts` | `files[]` 显式清单，无类型产物 |

---

## 2. 六维对比

### 2.1 架构

| 维度 | CapGen | DTI | 判断 |
| --- | --- | --- | --- |
| 领域划分 | analysis / chart / data-collector / web-retriever 等 15 域 | lib / automation / plugin-page 平铺 | 需分域 |
| 入口模式 | 每工具族一个 `*-entry.ts` 子路径导出，角色按需挂载 | 单 `lib/index.js` 全量注册 | 低优先 |
| 组合根 | `lib/index.js` 164 行，只组装子系统 | `apply` 内联 12+ 回调依赖 | 接近，可收敛 |
| 构建层 | tsc 产类型 + esbuild 产客户端 | 无 | 缺 |
| 包结构 | 主机模块与客户端分包（`@v587d/capital-automation` 独立包） | 同包混排 | 可接受 |

### 2.2 代码实现

| 维度 | CapGen | DTI | 判断 |
| --- | --- | --- | --- |
| 路由 | 单前缀 `/capital-automation` + 子路径表 + 统一 dispatch | 约 25 个分支的 if 链 | 需重构 |
| 服务层 | `automation/service.js` 统一 API 面 | 逻辑内联在 handler | 需新增 |
| 校验 | zod `strictObject`，未知字段即写错误 | 手写校验，部分隐式 | 需补 |
| 错误 | `AutomationError(code, message, status)` | `Error` 挂 `status` 字段，字符串错误码 | 需统一 |
| 数据层 | `store.js` / `board.js` / `brief.js` 分模块 | `data.js` 一个文件混合 | 需拆分 |
| 工具注册 | 按工具族分文件注册 | `automation/index.js` 全量注册 | 低优先 |

### 2.3 UI

| 维度 | CapGen | DTI | 判断 |
| --- | --- | --- | --- |
| 加载契约 | `window.__ModuleLoader__` + `ctx.slots.inject` | 同 | 一致 |
| 客户端源码 | 可读 `.cjs` → esbuild minified `client.js` | 手写 `client.js` 直接发布 | 需构建 |
| 国际化 | 自动化页仅 `zh` 一张表 | `zh` / `en` + 宿主 locale 通道 | DTI 更好 |
| 样式治理 | 类前缀 `capital-automation-*` + `installStyles` | `--dti-*` token + 暗色覆盖 + 裸 hex 测试 | DTI 更好 |
| 状态管理 | 单组件约 40 个 `useState` | `useEndpoint` / `usePagedList` / `usePersistedFlag` | DTI 更清晰 |
| 状态持久化 | localStorage | localStorage | 一致 |

### 2.4 功能

| 页面 | CapGen 对标项 | DTI 现状 |
| --- | --- | --- |
| 看板 | 14 项通用能力 | 13.5 / 14 = 96.4% |
| 任务 | 15 项通用能力 | 15 / 15 = 100% |
| 运行 | 9 项通用能力 | 9 / 9 = 100% |
| 报告 | HTML 详情 + 历史归档 | 已实现全宽 HTML 详情 |
| 模板 | 双格式模板 + 预览 | 已实现 markdown 与 JSON |
| 通知 | 分级 + 未读 | 已实现三级通知 |

功能不是本轮重点。

### 2.5 逻辑

CapGen 请求单向下行：

```
浏览器 → /capital-automation → route.js → service.js → store/board → 文件存储
```

路由只做鉴权、校验和转发；业务逻辑在 service；数据读写由 store 与 board 收敛。

DTI 请求：

```
浏览器 → /dti-page → createPageHandler（if 链）→ data.js / 文件存储 / 12 个回调依赖
```

if 分支直接读文件、拼格式、发响应。服务层缺失，导致路由不可单测。

### 2.6 机制

| 机制 | CapGen | DTI | 建议 |
| --- | --- | --- | --- |
| 鉴权 | 首语句鉴权，无连接即 401（fail-closed） | 无连接时放行（为无头测试） | 收紧 |
| 请求体 | 上限 + 严格 JSON | 64KB + JSON | 接近 |
| 查询参数 | 白名单 + 去重 + 长度限制 | 直接 `searchParams.get` | 补齐 |
| 错误码 | 统一 code + status + 日志 | 零散字符串 | 统一 |
| 请求追踪 | `x-request-id` + 失败日志 | 无 | 新增 |
| 就绪降级 | lazy proxy 返回 503 `automation_unavailable` | 无 | 新增 |
| 分页 | 游标 | offset + limit | 保留 |

---

## 3. 可抄与不可抄

### 3.1 CapGen 值得抄的七个模式

| 模式 | CapGen 做法 | DTI 落地 |
| --- | --- | --- |
| 领域分模块 | 每域 tools/runtime/types/schemas 分层 | `plugin-page/service/` + `plugin-page/kernel/` |
| 组合根 | `apply` 只做组装 | `plugin-page/index.js` 只组装 |
| 服务层 | 一个 service 统一 API 面 | `service/*.js` 五个模块 |
| 单路由多路复用 | 前缀 + 子路径表 | `route.js` 路由表 |
| 严格 schema | zod 严格对象 | 轻量 `validate.js`（不新增依赖） |
| 构建管线 | esbuild 生成客户端 | `scripts/build-client.mjs` |
| 错误码体系 | code + status + 日志 | `PageError` |

### 3.2 不该照搬的四件事

| 不做 | 理由 | 替代 |
| --- | --- | --- |
| 搬 6 万行 TS 架构 | DTI 规模约为其六分之一 | 按需取模式 |
| 全量迁 TypeScript | 无 TS 工具链，收益低于成本 | 先 JSDoc 标注 |
| 扩到 5 个客户端面 | DTI 只需页面 + 配置两个面 | 不扩张 |
| 拆 25 个 host 模块 | `automation/` 已足够清晰 | 只拆 `automation/index.js` |

---

## 4. 目标结构

```
plugin-page/
  index.js            只做组装，目标 ≤150 行
+ contract.js         路由、错误码、上限的单一来源
+ errors.js           PageError(code, message, status)
+ route.js            路由表 + dispatch，目标 ≤250 行
+ service/            五个服务模块：reports / runs / tasks / templates / system
+ kernel/             纯函数内核：解析、状态、热力图、模板
~ data.js             改为 barrel 后删除，目标 ≤40 行
  client.js           构建产物，不再手改
+ client-src/         可读源码：constants / i18n / api / format
+ client-src/components/  原子组件与业务组件
+ client-src/pages/       board / tasks / runs / reports / detail
+ scripts/build-client.mjs  esbuild 构建脚本
~ automation/index.js 拆为 tools/ 与 plugin.js
```

---

## 5. 六阶段落地

| 阶段 | 内容 | 工作量 | 验收门 |
| --- | --- | --- | --- |
| P0 契约骨架 | 新增 `contract.js` / `errors.js`，行为不变 | S | 440 测试全绿 |
| P1 内核拆分 | `data.js` 拆 `kernel/*` + barrel | M | 440 绿 + 内核单测 |
| P2 服务与路由 | `service/*` + 路由表替换 if 链 | M | 路由测试 + 440 |
| P3 客户端构建 | 引入 esbuild，源码原样迁移 | S | factory 测试 + 截图 |
| P4 客户端拆分 | 拆 `components/` / `pages/` | L | 全量 + 四页截图 |
| P5 工具族拆分 | `automation/index.js` 拆分 | S | preset + pack |

每阶段结束跑同一组门禁：440 测试、rubric 100%、pack 0 forbidden。

---

## 6. 验收硬指标

| 指标 | 现状 | 目标 |
| --- | --- | --- |
| `client.js` | 3238 行手写 | 构建产物，源码模块 ≤500 行 |
| `data.js` | 1153 行混合 | ≤40 行 barrel 或删除 |
| `createPageHandler` | 约 850 行 | ≤120 行 |
| 路由分支 | if 链 | 100% 走路由表 |
| 错误响应 | 零散 | 100% 带 code + status |
| 测试 | 440 用例 | ≥440，新增 ≥30 |

---

## 7. 风险与回滚

| 风险 | 触发点 | 处置 |
| --- | --- | --- |
| 测试文本耦合 | 拆 `client.js` | P3 先建构建产物，测试不动 |
| 行为漂移 | 路由改写 | 路由快照 + 新旧双跑对比 |
| 构建失败 | esbuild 升级 | 产物入库，构建可跳过 |
| 包体积膨胀 | 源码入 files | 只发布构建产物 |

---

## 8. 立即执行

先做 P0 与 P1，不动 UI。两步都可独立回滚，且不改变任何接口。
