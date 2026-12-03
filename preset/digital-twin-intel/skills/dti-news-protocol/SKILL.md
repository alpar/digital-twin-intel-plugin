---
name: dti-news-protocol
description: 数字孪生情报采集与验收协议：来源分工、候选字段、去重、日期窗口、来源分级。
---

# 采集与验收协议

## 1. 采集分工
- collector-cn：Sogou 微信、Sogou 网页、微博、微信公众号、B站线索。
- collector-en：Google News EN、Bing EN、Hacker News、GitHub、Reddit、英文科技媒体。

一个来源只能归一个采集角色，禁止重复抓取。

## 2. 候选字段
candidate_id、title、url、source、published_at、lang、snippet、query、fetched_at、source_health。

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
- Google News 会回灌旧文，必须核验首发日期。
- 旧闻 0 条是硬指标。

## 6. 来源分级
- A：官方发布、监管文件、公司博客、论文原文。
- B：主流媒体、通讯社、行业媒体。
- C：聚合站、社媒、论坛，仅作线索。

## 7. 统计闭合
raw = dup + out_of_window + ineligible + eligible。
不闭合不得输出 keep 结论。
