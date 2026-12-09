# DTI 重构方案 3.1：TypeScript 宿主 + 懒加载预载 + 飞书推送配置

> 版本：3.1 · 2026-12-05
> 基准：`@v587d/capital-generation` 2.35.0、`dsh-plugin-feishu-im` 1.16.1
> 取代：`docs/refactor-plan-3.0-typescript-lazy.md`（3.1 在其上增加飞书推送配置主线）
> 与根目录 `refactor-plan.md` 的关系：那份管「执行层迁移」；本份管「工程架构与页面体验」

---

## 0. 结论

3.1 有三条主线：

1. **宿主侧迁 TypeScript**：`src/` 全 TS，`tsc` 产出 `lib/` 与 `.d.ts`；客户端 bundle 保持 JS。
2. **页面懒加载 + 骨架预载**：标签页首次访问才取数；页面级缓存；六种页面骨架；空闲预热快照；首开耗时埋点。
3. **飞书推送配置重构**：参照 feishu-im，把「裸输入框」升级为「连接状态 + 双模式 + 校验 + 测试 + 断开」的完整流程。

不改用户可见行为（飞书配置属于明确的体验修复，除外）。所有阶段以 440 测试 + rubric 100% + pack 0 forbidden 为门禁。

---

## 1. CapGen 的 TS 架构（证据）

| 项目 | 事实 | 作用 |
| --- | --- | --- |
| tsconfig | `ES2022` / `NodeNext` / `strict` / `declaration: true` | 严格类型与声明产物 |
| 目录 | `rootDir: src`，`outDir: lib` | 源码与产物分离 |
| 规模 | 11 个领域，87 个 TS 文件 | 按域组织 |
| 类型密度 | 337 个 `interface`，85 处 `as const` | 契约显式化 |
| 声明产物 | `lib` 内 115 个 `.d.ts` | 对外可消费 |
| 构建 | `clean && tsc && copy-assets && build:*-client` | 单命令可重复 |
| 测试 | `"test": "npm run build && node --test test/*.test.mjs"` | 测的是构建产物 |
| 导出 | 18 个子路径，各带 `types` / `import` | 按需挂载 |

**边界**：CapGen 的 TS 只覆盖非浏览器宿主代码。`automation/` 与所有客户端 bundle 仍是 JS；JS 文件用 JSDoc 引用 TS 类型。

---

## 2. CapGen 的懒加载与骨架预载（证据）

| 机制 | 实现 | 行为 |
| --- | --- | --- |
| 客户端常驻 | `dsh.client.immediately: true` | 打开应用即注册 |
| 页面懒挂载 | `ctx.slots.inject('main', () => ctx.slots.register(...))` | 页面按需挂载 |
| 标签懒取 | `useEffect(..., [tab])` | 未访问标签零请求 |
| 数据保留 | 页面级 state 持有各标签数据 | 回访不闪骨架 |
| 首开骨架 | 11 个骨架组件 | 首屏不空白 |
| 空闲预热 | `requestIdleCallback(startWarm, {timeout: 4000})` | 首次打开已有快照 |
| 快照缓存 | `readBoardSnapshot` / `writeBoardSnapshot` | 先画缓存再校验 |
| 预热节流 | 有快照跳过；10 秒内重复跳过；失败重置 | 不浪费请求 |
| 耗时埋点 | `window.__CA_LAST_TIMING__` | 量化 click→mount→paint |

---

## 3. feishu-im 的飞书配置模式（证据）

来源：`~/.dsh/profiles/desktop/node_modules/dsh-plugin-feishu-im`
（index.js 876 行 + client.js 831 行 + lib 约 3.6k 行）

| 维度 | 实现 | 可借鉴点 |
| --- | --- | --- |
| 配置载体 | `settings.section` 独立设置页（order 18） | 连接与偏好分区 |
| 连接状态 | 状态点 + 机器人名 + App ID + open_id | 一眼看出是否可用 |
| 双路径 | 扫码创建（device code + QR）/ 手动凭据 | 降低接入门槛 |
| 校验 | App ID `/^cli_[A-Za-z0-9]+$/`；Secret ≥8；domain `feishu\|lark` | 校验通过才落盘 |
| 密钥 | `state.json` 0600，`publicState()` 剔除 appSecret | 永不回显 |
| 接口 | `/api/feishu-im` 精确路由，仅 owner-peers | 最小暴露面 |
| 传输 | 纯 fetch：tenant token + IM 发送 | 不依赖 SDK |
| 测试 | 一键发送测试消息 | 证明出站链路 |
| 偏好 | 任务完成 / 需要授权 / 需要回答三个开关 | 按事件订阅 |
| 断开 | 清状态并回未连接态 | 可恢复 |

feishu-im 的 `lib/feishu.js` 明确使用 `fetch`，SDK 只在入站长连接时懒加载。DTI 只需出站，可以不引入 SDK。

---

## 4. DTI 现状与差距

| 维度 | 现状 | 差距 |
| --- | --- | --- |
| 飞书配置页 | `lib/client.js` 4 个 tab，飞书页 6 个裸输入 + 密钥框 | 无状态、无校验、无测试 |
| 配置字段 | `config/index.js` 18 个，其中 5 个飞书应用字段无消费 | 假控件 |
| 实际通道 | `automation/lib/feishu.js` 仅 webhook | 应用模式未实现 |
| 测试端点 | `/dti-page/feishu/test` 已存在 | UI 无入口 |
| 密钥 | 写入 DSH credentials | 无「已连接」反馈 |
| 配置客户端 | `lib/client.js` 380 行 | 未纳入 TS 与构建计划 |
| 配置 schema | `config/index.js` 86 行 | 未纳入 TS 迁移 |

5 个无消费字段：`feishuAppId`、`feishuAppSecretRef`、`feishuHomeChatId`、`feishuDomain`、`feishuAtAll`。唯一在用的是 `feishuWebhook` 与 `feishuTitlePrefix`。

---

## 5. 目标架构

```
src/                       TypeScript 源码（全部宿主代码）
  index.ts                 插件入口（原 lib/index.js）
  paths.ts                 路径解析
  config/index.ts          配置 schema（拆连接与偏好）
  automation/
    index.ts               组合根
    tools/                 template / task / secret 工具族
    lib/                   调度、执行、存储、通知、守卫
  feishu/
    client.ts              纯 fetch：tenant token + IM 发送
    state.ts               0600 状态文件读写
    service.ts             连接、校验、测试、断开
  plugin-page/
    index.ts               apply 只做组装
    contract.ts            路由、错误码、上限的单一来源
    errors.ts              PageError(code, message, status)
    route.ts               路由表 + dispatch
    service/               reports / runs / tasks / templates / system / board / feishu
    server/                纯函数内核
    prompt.ts
  types/
    contracts.ts           共享 DTO 与 API 类型
lib/                       tsc 输出（js + .d.ts），不再手写
config-ui/
  src/                     配置客户端源码（JS + JSDoc）
  client.js                esbuild 产物（从 lib/client.js 迁出）
plugin-page/
  client.src.js            页面客户端可读源码（JS + JSDoc）
  client.js                esbuild 产物（P5 起生成）
scripts/
  build-server.mjs         tsc -p tsconfig.json
  build-client.mjs         esbuild → plugin-page/client.js
  build-config-client.mjs  esbuild → config-ui/client.js
tsconfig.json
```

`lib/` 从「源码目录」改为「构建产物」。迁移期在 `plugin-page/index.js` 保留一层兼容 shim，避免 `cordis.patch.yml` 路径断裂。

---

## 6. tsconfig（草案）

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

- `allowJs` 只在迁移期开启，P7 删除。
- 新文件一律 `.ts`，从第一天起受 `strict` 约束。
- 依赖新增：`typescript`、`esbuild`（devDependencies）；`zod`（runtime，服务端写入校验）。

---

## 7. 类型边界与迁移批次

| 层 | 语言 | 理由 |
| --- | --- | --- |
| 入口与配置 | TS | 契约稳定，收益高 |
| automation | TS | 调度与状态机复杂 |
| feishu 连接 | TS | 校验与错误码密集 |
| plugin-page 宿主 | TS | 路由与服务需要类型 |
| plugin-page 客户端 | JS + JSDoc | 与 CapGen 一致 |
| config-ui 客户端 | JS + JSDoc | 复用同一套构建 |
| scripts / preset / tools | JS / Python | 不参与运行时 |

| 批次 | 范围 | 行数 |
| --- | --- | --- |
| B1 | `lib/index.js`、`lib/paths.js`、`config/` | 365 |
| B2 | `automation/lib/` 纯函数模块 | 约 1,600 |
| B3 | `automation/` 执行模块 | 约 1,300 |
| B4 | `plugin-page/data.js` 内核 | 1,153 |
| B5 | `plugin-page/index.js` 路由 | 1,135 |
| B6 | `automation/index.js` 组合根 | 505 |
| B7 | `config-ui` 与客户端 JSDoc | 380 + 3,238 |

---

## 8. 飞书推送配置目标设计

### 8.1 界面结构

配置卡保留 `configForms` 载体，不改成独立设置页。Tab 调整为：连接 / 推送 / 报告 / 安静时段。

**连接 tab**

| 区块 | 内容 | 交互 |
| --- | --- | --- |
| 连接状态卡 | 状态点、通道模式、机器人或群、App ID、domain、最近校验时间 | 发送测试消息 / 重新校验 / 断开连接 |
| 连接方式 | 群机器人 Webhook / 飞书应用 | SegmentedControl 二选一 |
| Webhook 表单 | 只显示掩码地址 | 前缀校验后「保存并测试」 |
| 应用表单 | App ID、App Secret、domain、chat_id、@全体 | 「验证并保存」 |

**推送 tab**：总开关、通道、超时、重试、推送内容开关（任务完成 / 失败提醒 / 日报周报）。

**报告 tab / 安静时段 tab**：沿用现有字段，仅迁移与校验。

### 8.2 校验规则（照抄 feishu-im）

| 字段 | 规则 | 错误提示 |
| --- | --- | --- |
| App ID | `/^cli_[A-Za-z0-9]+$/` | App ID 应形如 cli_xxxxxxxx |
| App Secret | 长度 ≥ 8，无空白 | App Secret 看起来不完整 |
| Webhook | `^https://open\.(feishu\.cn\|larksuite\.com)/open-apis/bot/v2/hook/` | webhook 必须是飞书机器人地址 |
| domain | `feishu` / `lark` | 只支持这两个域名 |
| chat_id | `oc_` 前缀 | chat_id 应以 oc_ 开头 |
| 安静时段 | `HH:mm`，起止不可相同 | 时间格式或区间无效 |

### 8.3 接口与存储

| 项 | 设计 |
| --- | --- |
| `GET /dti-page/feishu/status` | 返回 `{ mode, configured, verifiedAt, botName?, domain, webhookMasked, secret: {configured, writable} }` |
| `POST /dti-page/feishu/connect` | body `{ mode, webhook?, appId?, appSecret?, domain?, chatId? }`；校验后写 credentials 与状态文件 |
| `POST /dti-page/feishu/test` | 复用现有端点；返回 `{ ok, code, detail }` |
| `POST /dti-page/feishu/disconnect` | 清除状态与密钥，保留推送偏好 |
| 状态文件 | `<pipelineRoot>/state/feishu.json`，0600；只存 `mode/appId/domain/botName/verifiedAt` |
| 密钥 | DSH credentials，引用名 `FEISHU_APP_SECRET`；永不返回明文 |
| 传输 | `src/feishu/client.ts`：纯 fetch，tenant token + IM 发送 |

### 8.4 统一 verdict code

`push_disabled` / `channel_disabled` / `quiet_hours` / `not_configured` / `invalid_webhook` / `auth_failed` / `timeout` / `network` / `rejected` / `sent`

现有 `automation/lib/feishu.js` 已有前 5 个与 `timeout/network/rejected/sent`；新增 `auth_failed`。

### 8.5 应用模式（可选二期）

- 一期只做 webhook 全流程，先把状态卡、校验、测试、断开跑通。
- 二期接应用模式：`getTenantToken` + `getBotInfo` 校验，`sendMessage` 发送。
- 扫码创建不在本期；它需要 QR 依赖与设备码轮询，收益低于成本。

---

## 9. 懒加载状态机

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

## 10. 骨架体系

| 骨架 | 覆盖页面 | 结构 |
| --- | --- | --- |
| `BoardSkeleton` | 看板 | 统计条 + 卡片流 + 侧栏 |
| `TasksSkeleton` | 任务 | 筛选行 + 表头 + 六行 |
| `RunsSkeleton` | 运行 | 热力图块 + 五条运行行 |
| `ReportsSkeleton` | 报告 | 四张报告卡 |
| `DetailSkeleton` | 任务详情 | 标题 + 元信息 + 正文行 |
| `ReportViewSkeleton` | 报告详情 | 文章标题 + 段落行 |

现有 `Skeleton` 保留为底层原子。所有 shimmer 动画尊重 `prefers-reduced-motion`。

---

## 11. 预热与快照策略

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

性能埋点：

```js
window.__DTI_LAST_TIMING__ = {
  clickToMountMs: 12,
  mountToBoardMs: 86,
  at: '2026-12-05T23:40:00+08:00'
}
```

---

## 12. 八阶段计划

| 阶段 | 内容 | 工作量 | 验收门 |
| --- | --- | --- | --- |
| P0 工程基线 | tsconfig、`src/`、`build-server.mjs`、兼容 shim、`config-ui` 迁出 | M | build 通过 + 440 绿 + pack 不变 |
| P1 契约与错误 | `contract.ts`、`errors.ts`、路由骨架 | S | 契约测试 + 440 |
| P2 内核迁 TS | `data.js` 拆 `server/*.ts` + barrel | M | 类型 0 错 + 440 |
| P3 服务与路由 | `service/*.ts` + 路由表 + `/board` 聚合端点 | M | 响应 diff 0 + 440 |
| P4 飞书配置 | schema 拆分、feishu 服务、配置卡重构 | L | 状态/校验/测试用例 |
| P5 客户端构建 | page 与 config 两条 esbuild 管线 | S | factory 测试 + 四页截图 |
| P6 懒加载预载 | 状态机、六种骨架、warm、埋点 | M | 网络与截图验证 |
| P7 拆分与收尾 | 客户端拆模块、automation 拆族、开压缩 | L | 全量 + ≥50 新测 |

每阶段结束跑同一组门禁：440 测试、rubric 100%、pack 0 forbidden。

### 为什么 P5 先不压缩

DTI 现有 8 个测试文件直接读 `client.js` 源码文本（如 `'function TasksTab'`）。压缩会破坏这些断言。P5 只做 bundle，不做 minify；P7 把文本断言迁移为组件行为测试后，再开启压缩。

---

## 13. 验收硬指标

| 指标 | 现状 | 目标 |
| --- | --- | --- |
| TS 覆盖率 | 0 | `src/` 下 100% `.ts` |
| 类型检查 | 无 | `strict` 0 error |
| `any` 数量 | 不适用 | ≤20 且只在新迁移文件 |
| 声明产物 | 无 | `lib/*.d.ts` 全量生成 |
| 单文件 | 3,238 行 | 源码模块 ≤600 行 |
| `createPageHandler` | 约 850 行 | ≤120 行 |
| 飞书字段消费率 | 13 / 18 | 100% 有消费或删除 |
| 飞书连接态 | 无 | 未连接 / 已连接 / 校验失败 |
| 飞书测试入口 | 无 UI | 一键测试并显示判定 |
| 密钥回显 | 无保证 | 全链路 0 回显 |
| 首开骨架 | 三行占位 | 页面级骨架 ≤50ms 出现 |
| 回访绘制 | 重拉并闪骨架 | 快照 ≤100ms 绘制 |
| 未访问标签请求 | 未知 | 0 |
| 测试 | 440 | ≥490 |

---

## 14. 风险与回滚

| 风险 | 触发点 | 处置 |
| --- | --- | --- |
| 双份真相 | `src` 与 `lib` 并存 | `lib` 只由构建生成，禁止手改 |
| 测试文本耦合 | 客户端压缩 | P5 先不压缩，P7 再开 |
| 路径迁移断裂 | 包入口改路径 | 保留一层兼容 shim |
| 飞书应用模式复杂 | token 校验与错误码 | 先做 webhook 全流程，再开应用模式 |
| 类型迁移停滞 | 长期 `allowJs` | P7 强制删除 `allowJs` |
| 配置迁移丢项 | 18 个字段 | 字段级清单逐项对账 |

---

## 15. 立即执行

先做 P0：只建工程骨架，不改业务逻辑。P0 通过后做 P1 与 P2。

P0 完成标准：

1. `npm run build` 从零生成 `lib/` 与 `.d.ts`。
2. `npm test` 在 build 后 440 全绿。
3. `npm run check:pack` 仍是 67 文件、0 forbidden。
4. 页面与配置卡片行为不变。
