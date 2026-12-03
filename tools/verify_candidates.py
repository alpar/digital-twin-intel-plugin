#!/usr/bin/env python3
"""Verify digital-twin news candidates: dedup, date window, source grade, closed stats."""
import argparse
import hashlib
import html
import json
import os
import re
import sys
from datetime import datetime, timedelta

ENTITY_MAP = {
    "至简动力": "Simplexity", "傲意": "OYMotion", "大晓": "ACE",
    "自变量": "X Square", "星动纪元": "Robot Era", "银河通用": "Galbot",
    "逐际动力": "LimX", "松延": "Noetix", "宇树": "Unitree", "智元": "AGIBOT",
}

A_HINTS = ["官方", "官网", "blog", "arxiv", "论文", "政府", "监管", "交易所", "university", "institute", "lab"]
B_HINTS = ["reuters", "bloomberg", "techcrunch", "forbes", "fortune", "36kr", "机器人大讲堂", "天津日报", "金融界", "智东西", "投中网", "东方财富", "新浪", "搜狐", "cnn", "yahoo", "streetinsider", "thepaper"]


def norm_title(text):
    text = html.unescape(text or "").lower()
    text = re.sub(r"[\s\u3000]+", "", text)
    text = re.sub(r"[^0-9a-z\u4e00-\u9fff]+", "", text)
    return text


def norm_url(url):
    url = (url or "").strip().lower()
    url = re.sub(r"[?#].*$", "", url)
    return url.rstrip("/")


def parse_date(text):
    text = (text or "").strip()
    if not text:
        return None
    for fmt in ("%Y-%m-%d", "%Y/%m/%d", "%Y-%m-%dT%H:%M:%S", "%a, %d %b %Y %H:%M:%S %z"):
        try:
            return datetime.strptime(text[:25], fmt).date()
        except Exception:
            continue
    m = re.search(r"(\d{4})[-/](\d{2})[-/](\d{2})", text)
    if m:
        try:
            return datetime(int(m.group(1)), int(m.group(2)), int(m.group(3))).date()
        except Exception:
            return None
    return None


def source_grade(source):
    low = (source or "").lower()
    if any(h in low for h in A_HINTS):
        return "A"
    if any(h in low for h in B_HINTS):
        return "B"
    return "C"


def load_items(path, lang):
    data = json.load(open(path, encoding="utf-8"))
    raw = data.get("items", []) if isinstance(data, dict) else data
    items = []
    for i, item in enumerate(raw, 1):
        if not isinstance(item, dict):
            continue
        items.append({
            "candidate_id": item.get("candidate_id") or (lang + "-" + str(i).zfill(4)),
            "title": item.get("title", ""),
            "url": item.get("url", ""),
            "source": item.get("source", ""),
            "published_at": item.get("published_at", ""),
            "lang": item.get("lang", lang),
            "snippet": item.get("snippet", ""),
        })
    return items


def load_dedup(path):
    data = json.load(open(path, encoding="utf-8"))
    titles = set(norm_title(t) for t in data.get("items", []) if isinstance(t, str))
    urls = set(norm_url(u) for u in data.get("urls", []) if isinstance(u, str))
    for values in data.get("dates", {}).values():
        if isinstance(values, list):
            for t in values:
                if isinstance(t, str):
                    titles.add(norm_title(t))
    return titles, urls


def load_report_titles(reports_dir, limit=3):
    titles = set()
    if not reports_dir or not os.path.isdir(reports_dir):
        return titles
    files = sorted([f for f in os.listdir(reports_dir) if f.endswith(".md")], reverse=True)[:limit]
    for name in files:
        for line in open(os.path.join(reports_dir, name), encoding="utf-8", errors="ignore"):
            if line.startswith("### "):
                titles.add(norm_title(re.sub(r"^###\s*\d+\.\s*", "", line.strip())))
    return titles


def has_entity_dup(title, known_titles):
    for cn, en in ENTITY_MAP.items():
        if cn in title:
            return any(en.lower() in t for t in known_titles)
        if en.lower() in title.lower():
            return any(cn in t for t in known_titles)
    return False


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--run-dir", required=True)
    ap.add_argument("--dedup-db", required=True)
    ap.add_argument("--reports-dir", default="")
    ap.add_argument("--window-days", type=int, default=4)
    ap.add_argument("--today", default="")
    ap.add_argument("--out", default="")
    args = ap.parse_args()

    today = parse_date(args.today) if args.today else datetime.now().date()
    if today is None:
        raise SystemExit("invalid --today")
    window_start = today - timedelta(days=args.window_days)

    cn = load_items(os.path.join(args.run_dir, "candidates_cn.json"), "cn")
    en = load_items(os.path.join(args.run_dir, "candidates_en.json"), "en")
    known_titles, known_urls = load_dedup(args.dedup_db)
    report_titles = load_report_titles(args.reports_dir)
    known_titles |= report_titles

    stats = {"raw": len(cn) + len(en), "dup": 0, "out_of_window": 0, "ineligible": 0, "eligible": 0, "selected": 0}
    items = []
    for item in cn + en:
        title = item["title"].strip()
        url = item["url"].strip()
        published = parse_date(item["published_at"])
        reason = ""
        if not title or not url or not item["source"]:
            reason = "missing_required_field"
        elif norm_title(title) in known_titles:
            reason = "dup_title"
        elif norm_url(url) in known_urls:
            reason = "dup_url"
        elif has_entity_dup(title, known_titles):
            reason = "dup_entity"
        elif published is None:
            reason = "missing_date"
        elif published < window_start or published > today:
            reason = "out_of_window"

        if reason in ("dup_title", "dup_url", "dup_entity"):
            stats["dup"] += 1
            verdict = "drop"
        elif reason == "out_of_window":
            stats["out_of_window"] += 1
            verdict = "drop"
        elif reason:
            stats["ineligible"] += 1
            verdict = "drop"
        else:
            stats["eligible"] += 1
            stats["selected"] += 1
            verdict = "keep"

        items.append({
            "candidate_id": item["candidate_id"],
            "title": title,
            "url": url,
            "source": item["source"],
            "published_at": item["published_at"],
            "lang": item["lang"],
            "verdict": verdict,
            "reason": reason or "eligible",
            "source_grade": source_grade(item["source"]),
            "first_seen": published.isoformat() if published else "",
            "dedup_key": hashlib.sha1((norm_title(title) + "|" + norm_url(url)).encode("utf-8")).hexdigest(),
        })

    result = {
        "run_id": os.path.basename(os.path.abspath(args.run_dir)),
        "window": {"from": window_start.isoformat(), "to": today.isoformat()},
        "stats": stats,
        "items": items,
    }
    out_path = args.out or os.path.join(args.run_dir, "verified_items.json")
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(result, f, ensure_ascii=False, indent=2)
        f.write("\n")

    report_path = os.path.join(args.run_dir, "verification_report.md")
    with open(report_path, "w", encoding="utf-8") as f:
        f.write("# 候选验收报告\n\n")
        f.write("- run_id: " + result["run_id"] + "\n")
        f.write("- 窗口: " + result["window"]["from"] + " 至 " + result["window"]["to"] + "\n\n")
        f.write("| 指标 | 数量 |\n|---|---|\n")
        for key in ("raw", "dup", "out_of_window", "ineligible", "eligible", "selected"):
            f.write("| " + key + " | " + str(stats[key]) + " |\n")
        f.write("\n统计闭合: " + ("是" if stats["raw"] == stats["dup"] + stats["out_of_window"] + stats["ineligible"] + stats["eligible"] else "否") + "\n")
    print(json.dumps({"ok": True, "out": out_path, "report": report_path, "stats": stats}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
