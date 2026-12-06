# 开发者指南

面向参与本插件开发的同事。读完后你应该能本地跑起来、知道改哪一层、避开已知的坑，并让改动通过全部门禁。

配套阅读：[README.md](README.md)（项目概览）、[docs/report-format-and-error-pipeline.md](docs/report-format-and-error-pipeline.md)（报告格式与错误管线规范）、[CHANGELOG.md](CHANGELOG.md)（版本变更）。

---

## 1. 准备

| 项 | 要求 |
| :-- | :-- |
| Node.js | 20 以上（构建与测试都用它） |
| 宿主 | 含 `dsh-web-app` / `agentPresets` 服务的 DSH profile，如 `web`、`desktop` |
| 包管理 | npm（仓库带 `package-lock.json`） |

首次安装依赖并构建：

~~~bash
npm install
npm run build
~~~

装进某个 profile 调试：

~~~bash
dsh plugin --profile dti add /absolute/path/to/digital-twin-intel-plugin
~~~

只有 `dsh-base` 的空 profile 会让 preset 停在 pending，必须选带页面服务的 profile。

---

## 2. 日常命令

| 命令 | 作用 |
| :-- | :-- |
| `npm run build` | clean → tsc → 拷资源 → 两条客户端打包 |
| `npm test` | 先 build，再跑 `test/*.test.mjs` |
| `npm run dev` | `tsc -w` 增量编译宿主代码 |
| `npm run check:compat` | 校验依赖的 DSH 宿主契约 |
| `npm run check:pack` | 校验发布包含的文件清单 |
| `npm run rubric` | 评分自检（`--check` 只校验阈值） |
| `npm run backfill:runs` | 从会话日志回填历史运行错误 |
| `npm run repair:session` | 诊断会话工具配对失衡（只读） |

提交前至少跑：`npm run build && npm test && npm run check:compat && npm run check:pack && npm run rubric`。

---

## 3. 代码在哪一层

~~~text
src/                     TypeScript 宿主源码（唯一手写来源）
  index.ts               插件入口
  paths.ts               路径解析
  config/                配置 schema（连接 / 偏好）
  automation/            工具族、调度、执行、存储、通知
  feishu/                飞书客户端与连接服务
  plugin-page/           页面路由、dispatcher、service/*、server/*
lib/                     tsc 构建产物（禁止手改）
preset/digital-twin-intel/   agent.patch.yml 与 skills/
plugin-page/client-src/  页面客户端分片（13 个文件）
config-ui/src/           配置卡源码
scripts/                 构建与运维脚本
test/                    node:test 用例
~~~

改动落点速查：

| 想改 | 改哪里 |
| :-- | :-- |
| 页面接口 / 新路由 | `src/plugin-page/route.ts` 加表项 + `src/plugin-page/service/*.ts` 实现 |
| 报告格式规则 | `src/automation/lib/report-contract.ts`（唯一来源） |
| 报告渲染 | `src/plugin-page/server/reports.ts` |
| 运行执行 / 错误采集 | `src/automation/lib/session-runner.ts` 与 `session-runner-support.ts` |
| 自动化工具 | `src/automation/tools/*.ts` |
| 写作人设 / 技能 | `preset/digital-twin-intel/agent.patch.yml`、`preset/.../skills/` |
| 页面交互 | `plugin-page/client-src/*.js` |

---

## 4. 硬性约束（架构测试会拦）

| 约束 | 原因 |
| :-- | :-- |
| `src/` 只放 `.ts`，每个模块产出 `js + d.ts` | 类型是契约，声明给下游用 |
| 单文件 ≤ 600 行 | 超了就拆，别再堆 |
| 禁止 `@ts-nocheck` / `@ts-ignore` | 掩盖问题等于制造问题 |
| `any` 总数 ≤ 20 | 边界处用 `unknown` 加类型守卫 |
| `createPageHandler` 只做组装（≤120 行） | 逻辑必须在 service/server |
| `lib/` 是构建产物 | 手改会在下次 build 被覆盖 |

`npm test` 会跑 `test/architecture.test.mjs`，越界直接失败。

---

## 5. 常见改动怎么做

### 加一个接口

1. `src/plugin-page/route.ts` 的 `ROUTES` 加一行 `{ method, path, handler: 'xxx.yyy' }`
2. 在对应 `src/plugin-page/service/xxx.ts` 的 handlers 里实现 `'xxx.yyy'`
3. 需要页面用就在 `plugin-page/client-src/20-api.js` 加取数封装
4. 补一条 `test/` 用例，覆盖成功与失败两种响应

### 加一条报告格式规则

1. 常量放 `report-contract.ts`
2. 若涉及渲染，改 `reports.ts` 的 `markdownToHtml` 或样式
3. 同步 `preset/.../skills/dti-report-templates/SKILL.md` 与写作人设
4. 验收闸门 `report-gate.ts` 加可观测检查
5. 三处必须一致——过去排版反复返工，根因就是规则散落多处

### 加一个自动化工具

在 `src/automation/tools/` 建文件，经 `src/automation/assembly.ts` 汇总；工具名与 schema 一起定义，避免只加实现不加声明。

---

## 6. 数据与存储

流水线根目录由运行环境配置，默认布局：

~~~text
<pipelineRoot>/
  runs/runs.jsonl        运行记录，追加式，同一 runId 多行取最后一行
  reports/<stem>.md      报告正文（HTML 由插件渲染生成）
  state/feishu.json      飞书连接状态，0600
  templates/             运行期模板
~~~

约定：

- `runs.jsonl` 追加写，读取时按 `runId` 取最后一行
- 报告 HTML 一律由插件渲染，writer 只写 md
- 密钥只进配置与 0600 状态文件，绝不写进任务或日志

---

## 7. 调试与验证

自建一个页面实例（不干扰正在用的 DSH）：

~~~bash
DTI_PIPELINE_ROOT=<pipelineRoot> dsh --profile dti-web --host 127.0.0.1 --port 51290 --no-open
~~~

拿到带 token 的地址后，用 curl 带 cookie 访问 `/dti-page/*`；页面交互用 playwright-core 走真实浏览器更可靠（`plugin-page` 的 iframe、懒加载都不是纯 DOM 能覆盖的）。

**改完必须看渲染产物，不能只看测试通过。** 历史上出现过链接被正则误删、样式没生效（因为没重建 lib）这类只有看产物才发现的问题。

---

## 8. 已知的坑

| 坑 | 规避 |
| :-- | :-- |
| 改了 `src` 没 `npm run build` | 页面仍跑旧 `lib`，验证前先 build |
| 改了样式只在测试里过 | 一定截图或看 HTML 产物确认 |
| 报告走了两套渲染 | 只用插件渲染，别让 writer 另出 html |
| 格式规则只改一处 | 契约、渲染器、技能、闸门要同步 |
| 正则改写自然语言越界 | 限定行首/句末作用域，改完回查原文与链接数 |
| 会话日志被直接改写 | 日志追加式且被宿主持有，写入会丢事件 |
| 需要审批的命令失败 | 无审批通道时不要反复重试，改为告知用户 |

---

## 9. 测试怎么写

- 用 `node:test` + `node:assert/strict`，文件放 `test/*.test.mjs`
- 一个真实 bug 修复至少配一条回归用例，用例名写清「什么条件下不该发生什么」
- 纯函数优先（契约、闸门、解析），远离 I/O，好测也稳
- 涉及文件系统的用 `mkdtempSync` 建临时目录，`finally` 清理
- 不要写「为了通过而通过」的断言；断言应描述真实约束

---

## 10. 提交与发布

**提交前检查**：`npm run build && npm test`，再跑 compat / pack / rubric。

**提交信息**：`<type>(dti): <一句话>`，type 用 feat / fix / refactor / docs / style / test。

**CHANGELOG**：可见变更写进 `CHANGELOG.md` 当前版本段，保持在顶部、按主题分组。

**发布**（维护者）：

1. 确认 `package.json` 与 `CHANGELOG.md` 版本一致
2. `git tag -a vX.Y.Z -m "..."` 并推送
3. `gh release create vX.Y.Z --notes-file <notes>` 建 Release
4. 主分支与开发分支快进到同一提交

本插件未发布到 npm，靠路径安装，因此「发布」= Git 标签 + Release。

---

## 11. 求助顺序

1. 先看 `test/architecture.test.mjs` 与 `scripts/check-dsh-compat.mjs` 的断言，它们记录了踩过的坑
2. 再看 `docs/` 下对应规范
3. 仍不清楚就带上：复现命令、期望与实际、相关日志片段，再发起讨论
