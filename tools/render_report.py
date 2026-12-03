#!/usr/bin/env python3
"""Render a daily or research report skeleton from analysis.json and verified_items.json."""
import argparse
import json
import os
import re
import sys


def load_items(path):
    data = json.load(open(path, encoding="utf-8"))
    return {item["candidate_id"]: item for item in data.get("items", []) if item.get("verdict") == "keep"}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--analysis", required=True)
    ap.add_argument("--verified", required=True)
    ap.add_argument("--kind", choices=["daily", "research"], required=True)
    ap.add_argument("--date", default="")
    ap.add_argument("--period", default="")
    ap.add_argument("--out", required=True)
    args = ap.parse_args()

    analysis = json.load(open(args.analysis, encoding="utf-8"))
    items = load_items(args.verified)
    date = args.date or analysis.get("date", "")
    period = args.period or analysis.get("period", date)
    source_stats = analysis.get("source_stats", "候选验收包")
    lines = []

    if args.kind == "daily":
        clusters = analysis.get("clusters", [])
        lines.append("## 数字孪生·物理AI·世界模型 行业情报 " + date + " 📰")
        lines.append("")
        lines.append("> " + date + " | 共 " + str(len(clusters)) + " 条 | 数据源：" + source_stats)
        lines.append("")
        for i, cluster in enumerate(clusters, 1):
            ref = items.get((cluster.get("item_ids") or [""])[0], {})
            lines.append("### " + str(i) + ". " + cluster.get("title", "未命名") + " " + cluster.get("emoji", "🏗️"))
            lines.append("- **来源：** " + ref.get("source", "待补") + " · " + ref.get("published_at", date))
            lines.append("- **链接：** [阅读原文](" + ref.get("url", "#") + ")")
            lines.append("")
            lines.append(cluster.get("summary", ""))
            lines.append("")
    else:
        themes = analysis.get("themes", [])
        lines.append("## 数字孪生·物理AI·世界模型 研究报告 " + period + " 📰")
        lines.append("")
        lines.append("> " + period + " | 共 " + str(len(themes)) + " 个主题 | 数据源：" + source_stats)
        lines.append("")
        for i, theme in enumerate(themes, 1):
            lines.append("### " + str(i) + ". " + (theme.get("title") or theme.get("theme") or "未命名") + " " + theme.get("emoji", "🔗"))
            lines.append("")
            lines.append("#### 事件链")
            lines.append(theme.get("event_chain", ""))
            lines.append("")
            lines.append("#### 证据")
            lines.append(theme.get("evidence", ""))
            lines.append("")
            lines.append("#### 影响判断")
            lines.append(theme.get("impact", ""))
            lines.append("")
            lines.append("#### 反例与不确定性")
            lines.append(theme.get("counterpoints", ""))
            lines.append("")
            lines.append("#### 下周观察指标")
            lines.append(theme.get("watch_next", ""))
            lines.append("")

    out = "\n".join(lines).rstrip() + "\n"
    os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)
    open(args.out, "w", encoding="utf-8").write(out)
    print(json.dumps({"ok": True, "out": args.out, "kind": args.kind, "bytes": len(out.encode("utf-8"))}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
