---
name: dti-news-protocol
description: DTi 新闻情报站采集与验收协议：来源分工、候选字段、去重、日期窗口、来源分级。
---

# 采集与验收协议

## 1. 采集分工
- collector-cn：dsh-free-search 网页搜索、Google News 中文、微博、微信公众号、B站线索。
- collector-en：Google News EN、Bing News RSS、Hacker News、GitHub、Reddit、英文科技媒体。

一个来源只能归一个采集角色，禁止重复抓取。Sogou/Bing 直连默认关闭，只作兼容备份。

## 2. 候选字段
candidate_id、title、url、source、published_at、lang、snippet、query、fetched_at、source_health、source_tier、uncertainty、event_date。

source_tier：official / media / aggregator / community。
uncertainty：high / medium / low，来自 advanced_search 的 meta.uncertainty。
event_date：从正文提取的事件日期；publishedAt 只是搜索字段，不等于首发。

## 3. 来源健康
每个源必须写 source_health：
- status：ok / fail / skip
- count：本次条数
- error：失败原因

不得静默跳过失败源。

## 4. 去重规则
脚本对每条候选给三档判定，不是两档：
- `dup`：自动丢弃。命中精确标题、归一化 URL（已去 scheme 与 `www.`）、两个以上共同实体或标识、或标题高度重合。
- `near`：保留但进「疑似重复」清单。只命中一个共同实体，或标题重合度落在灰区。**必须逐条复核，不能当成已去重。**
- `keep`：无命中。

单个实体共现不构成丢弃理由：同一家公司的不同事件会被误杀。旧版本用「实体子串」判重，`ace` 会命中 `space`、`race`，这类判定不得再用。

历史语料按日期取窗口内的全部报告标题（日期取文件名，缺日期用文件 mtime），再加去重库。按文件名倒序取最近几份会取到 `operation-log.md` 与周报，反而取不到当日日报，这是旧版本的缺陷。

别名表 `tools/entity_aliases.json` 可扩展，中英同义写在同一组；用 `--aliases` 指到别的文件也可。

## 5. 日期窗口
- 基准窗口最近 24 小时；`date` 只是文件名与标题用的日期标签，不是窗口起点。
- 窗口按运行时时区计算（默认 `Asia/Shanghai`），英文源的原生 UTC / 美东时间先换算再比对。
- **宁可放宽，不要空窗。** 24 小时只是下限，不是硬上限：碰上周末、法定假日、长假、或源站非工作时段发布稀疏，把窗口往前放宽到 48 至 72 小时，补足条数。
- 判断是否放宽看实际产出：候选不足目标下限时先放宽窗口，再考虑说明缺口；不要因为「超过 24 小时」就把有用资料丢掉。
- 放宽时优先取窗口内更新的事件；旧文只作为背景引用，不进当日主条目。
- 首发时刻不确定的候选照常收入，标 `published_at_confidence: low` 交 verifier 判断，不要直接退。
- Google News 与聚合页会回灌旧文，必须按 event_date 核验首发日期。
- advanced_search 固定 engine=keenable，timeRange 用运行日减一天的绝对日期。
- 禁止自动路由加长串关键词；每主题 3 到 5 个词，最多 2 次查询。
- low uncertainty 不进候选；medium 必须 web_fetch 核验正文；high 可进初筛。
- 旧闻不是禁止项：放宽窗口后收入的事件只要在窗口内、且是窗口内最新进展即可；真正的旧闻（窗口外、已被更新覆盖）才降为背景。
- 条数不够时优先放宽窗口取新料，不要用窗口外的旧闻充数。

## 6. 来源分级
- A / official：官方发布、监管文件、公司博客、论文原文。
- B / media：主流媒体、通讯社、行业媒体。
- C / aggregator：聚合站、转载稿、搜索摘要，仅作线索。
- community：社媒、论坛；无一手证据不得进正文。
- aggregator 与 community 必须有官方或媒体来源佐证，才能升级为候选。

## 7. 统计闭合
raw = dup + out_of_window + ineligible + eligible。
不闭合不得输出 keep 结论。
`near_dup` 是 eligible 的子集，不参与闭合：它是要复核的提醒，不是第四种去向。

## 8. 搜索调用预算
- 每主题 1 主查 + 1 补查，总查询不超过 8 次。
- 正文抓取只给 high 之外的可疑候选，最多 5 篇，每篇 10 秒超时。
- 搜索缓存 5 分钟；RSS 当日缓存；失败源按类别冷却，不重复打爆。
- 每轮必须记录 uncertainty、source_tier、event_date 的统计摘要。
