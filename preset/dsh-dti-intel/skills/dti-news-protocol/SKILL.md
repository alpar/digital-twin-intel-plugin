---
name: dti-news-protocol
description: DTi 情报站采集与验收协议：来源分工、候选字段、去重、日期窗口、来源分级。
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
- 精确标题重复：丢弃。
- URL 规范化后重复：丢弃。
- 跨语言同一事件按实体映射合并：至简动力=Simplexity、傲意=OYMotion、大晓=ACE、自变量=X Square、星动纪元=Robot Era、银河通用=Galbot、逐际动力=LimX、松延=Noetix、宇树=Unitree、智元=AGIBOT。

## 5. 日期窗口
- 主窗口最近 24 小时；补窗最多 4 天。
- Google News 与聚合页会回灌旧文，必须按 event_date 核验首发日期。
- advanced_search 固定 engine=keenable，timeRange 用运行日减一天的绝对日期。
- 禁止自动路由加长串关键词；每主题 3 到 5 个词，最多 2 次查询。
- low uncertainty 不进候选；medium 必须 web_fetch 核验正文；high 可进初筛。
- 旧闻 0 条是硬指标。

## 6. 来源分级
- A / official：官方发布、监管文件、公司博客、论文原文。
- B / media：主流媒体、通讯社、行业媒体。
- C / aggregator：聚合站、转载稿、搜索摘要，仅作线索。
- community：社媒、论坛；无一手证据不得进正文。
- aggregator 与 community 必须有官方或媒体来源佐证，才能升级为候选。

## 7. 统计闭合
raw = dup + out_of_window + ineligible + eligible。
不闭合不得输出 keep 结论。

## 8. 搜索调用预算
- 每主题 1 主查 + 1 补查，总查询不超过 8 次。
- 正文抓取只给 high 之外的可疑候选，最多 5 篇，每篇 10 秒超时。
- 搜索缓存 5 分钟；RSS 当日缓存；失败源按类别冷却，不重复打爆。
- 每轮必须记录 uncertainty、source_tier、event_date 的统计摘要。
