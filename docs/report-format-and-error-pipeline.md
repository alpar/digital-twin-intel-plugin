# 报告格式契约与运行错误管线

本文件描述两件事：一份报告长什么样（格式契约与渲染层级），以及一次运行中的失败如何被采集、存储与展示。

两条链路的共同原则：**规则只有一个来源，可观测的东西不靠提示词保证**。

---

## 一、格式契约

`src/automation/lib/report-contract.ts` 是格式规则的唯一来源。验收闸门（`report-gate.ts`）、HTML 渲染器（`plugin-page/server/reports.ts`）与写作技能（`preset/.../ddi-report-templates/SKILL.md`）都从这里取值。

修改一条规则，只应改这一个文件。

### 1.1 导出的常量

| 导出 | 内容 | 用途 |
| :-- | :-- | :-- |
| `REPORT_CATEGORIES` | 四类的 key / emoji / 中文标签 | 日报分类、闸门校验、页面图标 |
| `DAILY_MIN_ITEMS` / `DAILY_MAX_ITEMS` | 15 / 25 | 日报条目数边界 |
| `REPORT_TITLE_TEMPLATES` | 四类标题模板（emoji 前置） | 生成标题、校验标题 |
| `TITLE_EMOJI` | `📰` `📊` | 文档标题装饰，渲染时剥离 |
| `RESEARCH_SECTIONS` | 事件链 / 影响判断 / 反例与不确定性 / 观察指标 | 研究主题四层结构 |
| `LEAD_PREFIXES` | 今日判断 / 核心判断 / 结论先行 / 一句话结论 | 兼容旧写法，渲染前剥离 |
| `SECONDARY_PREFIXES` | 影响 → impact，旁注 → note | 引用块语义分档 |
| `EMOJI_CLASS` | emoji 字符类 | 所有标题解析共用 |

### 1.2 函数

- `reportKindOf(file)` — 从文件名判断 daily / weekly / monthly / research
- `reportTitleFor(kind, period)` — 按模板生成标题
- `categoryLabel(key)` / `categoryEmoji(key)` — 分类查找
- `stripLeadPrefix(text)` / `hasLeadPrefix(text)` — 结论前缀的剥离与检测

### 1.3 日报分类

| key | emoji | 标签 |
| :-- | :-- | :-- |
| digital-twin | 🏭 | 数字孪生 |
| physical-ai | 🤖 | 物理 AI |
| world-model | 🌍 | 世界模型 |
| cross | 🔗 | 跨主题 |

---

## 二、Markdown 形状

### 2.1 文档标题

```markdown
## 📰 数字孪生日报 2026-12-06
```

emoji 在最前。写成末尾也能渲染，渲染器会把它移到最前（`normaliseTitleEmoji`），但 md 本身应该是对的。

### 2.2 日报条目

```markdown
### 1. 🏭 条目标题
主内容：一句话说明这条为何重要（普通段落，缩进一级，字号大于次级内容）。
正文 2–4 句，句末内联来源（[来源名](url)，YYYY-MM-DD，一手/二手）。
> 旁注：口径差异或证据缺口（可选，唯一保留引用块的次级内容）。
```

要点：

- 分类 emoji 在序号之后、标题文字之前
- 来源内联在句末括号里，不再单独占一行
- 不写「影响：」前缀，不把主内容包成引用块
- 只有旁注用 `>`

### 2.3 研究主题

```markdown
### 1. 🤖 主题名
结论先行的一句话（普通段落）。

#### 事件链
- 事实，句末内联来源（[来源名](url)，YYYY-MM-DD，一手/二手）

#### 影响判断
#### 反例与不确定性
#### 观察指标
```

主题四层由 `RESEARCH_SECTIONS` 定义。事件链已含内联来源，不再单列「证据」小节重复。

---

## 三、渲染层级

`plugin-page/server/reports.ts` 的 `markdownToHtml` 把 md 转成一个固定层级。样式 token 对齐 answer-me-with-html：字号 11 / 12 / 13 / 14 / 15 / 24，ink-1..3 三级灰。

### 3.1 引用块分档

`quoteKind()` 按前缀与位置判断：

| 类型 | 判定 | 呈现 |
| :-- | :-- | :-- |
| `lead` | 首个条目之前的引用，或带「今日判断/核心判断」前缀 | 唯一带底色卡片，字号 17px |
| `topic-lead` | 带「结论先行」前缀 | 普通段落（兼容旧写法） |
| `impact` | 带「影响：」前缀 | 普通段落，剥离前缀 |
| `note` | 带「旁注：」前缀 | 点线引用，最小字号 |
| `meta` | 含「数据源」或「共 N 条」 | 11px 等宽小字 |
| `quote` | 其余 | 中性灰线 |

### 3.2 缩进阶梯

| 层级 | 缩进 | 说明 |
| :-- | :-- | :-- |
| 条目标题 | 0 | 定位基准 |
| 主内容段落 | 16px | `p.item-body`，字号 15px |
| 次级内容 | 16px + 左细线 | `.item-section`，仅由 H4 触发 |
| 旁注 | 16px | 与主内容同起点，点线区分 |

三种报告共用同一套缩进，日报、周报、月报的阅读深度一致。

### 3.3 单一渲染器

`/report/html` 只由插件渲染：读取 md、渲染、覆盖同名 `.html`。writer 不再自己出 HTML，避免同一份报告出现两套观感。

---

## 四、运行错误管线

### 4.1 采集

`automation/lib/session-runner.ts` 在运行期间监听 `session/event`：

1. `tool/call` / `tool/ptc-dispatch` — 记录 callId → 工具名、callId → 调用目标（url / query / path）
2. `tool/result` — `message.isError === true` 时生成一条错误

**关键**：`session/event` 的 session 把 header 扁平暴露，`parentSession` 在顶层字段而非 `.header` 内。血缘判断两种形态都要读，否则子代理的失败全部丢失。

**订阅必须 `{ global: true }`**：定时运行在 scheduler 上下文里执行，与页面手动运行的上下文不同。不带 `global` 的监听会被上下文过滤掉该会话（及其子代理）的事件，运行列表就会把「有失败」误报成「无错误」。另外 `parentSession` 与 sessionId 的 `session-` 前缀在比较前统一归一化（主会话带前缀、子代理 id 可能不带）。

### 4.2 错误条目

```ts
interface RunErrorEntry {
  at: string          // ISO 时间
  phase: string       // turn / tool / timeout / storage / session / delivery
  severity: 'error' | 'warn'
  code: string        // INVALID_ARGS / tool_error / ...
  message: string     // 脱敏后，上限 2000 字符
  tool?: string       // 工具名
  callId?: string     // 调用 id，用于关联
  call?: string       // 调用目标（url / query / path）
}
```

### 4.3 脱敏

`sanitizeRunMessage()`：

- 删除控制字符、统一换行
- 抹除 `Bearer …`、`sk-…` 与同时含大小写和数字的长 token
- 只替换绝对路径前缀，**保留堆栈的文件名与行号**（这是最有用的部分）

上限 2000 字符，与 CapGen 一致。上限过小会截掉关键堆栈。

### 4.4 运行结论不受错误影响

运行状态只由 `turn/end` 与实际执行异常决定。工具失败、投递失败只写入 `errors[]`，成功运行可以带错误——这能解释某天报告覆盖为何偏薄。

### 4.5 展示

运行页每条错误显示：工具名、调用目标、多行消息、错误码。超过两行折叠，点击展开。

---

## 五、历史回溯

`scripts/backfill-run-errors.mjs`（`npm run backfill:runs`）从会话日志重读失败并回填 `runs.jsonl`。

~~~bash
npm run backfill:runs -- --dry   # 只预览，不写入
npm run backfill:runs            # 写入
~~~

行为：

- 按运行记录的 `sessionId` 找会话日志（支持 zstd 多帧解压）
- 沿子代理血缘展开整棵会话树
- 与已有 `errors[]` 合并去重，保留最近 20 条
- 支持 `--run <runId>` 只回填单个运行；仍在 running 的运行自动跳过（其终态行会覆盖，等结算后再补）
- 幂等：重复执行不叠加

边界：无 `sessionId` 的运行无法回溯；有 `sessionId` 且日志中无 `isError` 的运行确认干净。

---

## 六、验收

`report-gate.ts` 的 `checkDailyReport(md, { kind })` 是可观测项的权威判定：

| 检查 | daily | 研究类 |
| :-- | :-- | :-- |
| 条目数 15–25 | 是 | 否 |
| 四分类齐全 | 是 | 否 |
| 每条含来源链接 | 是 | 是 |
| 无表格 / 无 `---` | 是 | 是 |
| emoji 位置告警 | 是 | 是 |
| 判断前缀告警 | 是 | 是 |

研究报告只查形状（来源、禁用标记、位置），不套用日报的条数与分类规则。

---

## 七、改规则的正确姿势

1. 改 `report-contract.ts` 的常量
2. 若涉及渲染，改 `reports.ts`
3. 同步 `ddi-report-templates/SKILL.md` 与写作人设
4. 补或改测试（`test/page-data.test.mjs`、`test/report-gate.test.mjs`、`test/report-style-prompt.test.mjs`）
5. `npm run build && npm test`

不要只改其中一处：三处各自为政正是历史上排版反复返工的根因。

---

## 八、会话工具配对失衡的诊断

Compaction 要求 surface 上每个 `tool/result` 都有对应的工具调用。若一次检查点的替换区间收尾落在「发起工具调用的 assistant 消息」上，它的结果会留在 surface，下一次 compaction 报
`tool-pairing balance: tool/result at surface seq N has no matching tool-call (corrupt surface)`。

~~~bash
node scripts/repair-session-pairing.mjs ~/.dsh/sessions/<group>/<session-id>
~~~

脚本只做诊断，列出缺陷的检查点区间与孤儿结果，不修改日志。从原始事件重建 DSH 的精确 surface 顺序并不可靠，写回有丢事件风险，因此不做自动修复。

受影响会话的处理：新建会话（surface 干净，compaction 正常），或继续使用但不压缩。两种情况都不丢历史。
