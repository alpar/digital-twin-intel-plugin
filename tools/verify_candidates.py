#!/usr/bin/env python3
"""Verify digital-twin news candidates: dedup, date window, source grade, closed stats.

Three dedup verdicts, not two:

  dup    high-confidence duplicate, dropped automatically;
  near   one shared entity or a close headline, kept but listed for review;
  keep   nothing matched.

The third bucket is the point. A run reported the script dropping seven items it
should have kept and missing eight events published earlier the same day. Both
came from the same weakness: a single crude rule producing a confident verdict.
The rules here need two independent signals before they drop anything, and the
rest is surfaced instead of guessed.

History comes from two places: report headlines dated inside the window, and the
dedup database. Reading headlines by filename order used to take
`operation-log.md` and a weekly note ahead of the day's own daily, so the newest
publish was never compared at all.
"""
import argparse
import hashlib
import html
import json
import os
import re
import sys
from datetime import datetime, timedelta

# Chinese name -> English name for entities the collectors see in both languages.
# Kept for the old behaviour of matching across scripts; the alias table below
# generalizes it.
ENTITY_MAP = {
    "至简动力": "Simplexity", "傲意": "OYMotion", "大晓": "ACE",
    "自变量": "X Square", "星动纪元": "Robot Era", "银河通用": "Galbot",
    "逐际动力": "LimX", "松延": "Noetix", "宇树": "Unitree", "智元": "AGIBOT",
}

# Concept groups: every spelling in one group names the same thing, so a
# Chinese and an English headline about one event share a concept instead of
# sharing nothing. Extend with --aliases or by editing entity_aliases.json.
DEFAULT_ALIASES = {
    "rapidus": ["rapidus"],
    "horizon-robotics": ["地平线", "horizon robotics"],
    "faraday-future": ["faraday future", "ffr", "贾跃亭"],
    "eu": ["欧盟", "european commission", "european union"],
    "digital-product-passport": ["数字产品护照", "digital product passport"],
    "hwm-0": ["hwm-0", "hwm 0"],
    "unitree": ["宇树", "unitree"],
    "agibot": ["智元", "agibot"],
    "galbot": ["银河通用", "galbot"],
    "robot-era": ["星动纪元", "robot era"],
    "limx": ["逐际动力", "limx"],
    "noetix": ["松延", "noetix"],
    "oymotion": ["傲意", "oymotion"],
    "simplexity": ["至简动力", "simplexity"],
    "x-square": ["自变量", "x square"],
    "ace-robotics": ["大晓", "ace robotics"],
    "sensenova": ["sensenova", "商汤"],
    "nvidia": ["英伟达", "nvidia"],
    "omniverse": ["omniverse"],
    "synopsys": ["synopsys", "新思科技", "新思"],
    "siemens": ["西门子", "siemens"],
    "vfan": ["维泛"],
    "ricoh": ["理光", "ricoh"],
    "noble-machines": ["noble machines", "noble"],
    "dream": ["rapidus dream", "dream 平台"],
    "kairos": ["kairos"],
}

A_HINTS = ["官方", "官网", "blog", "arxiv", "论文", "政府", "监管", "交易所", "university", "institute", "lab"]
B_HINTS = ["reuters", "bloomberg", "techcrunch", "forbes", "fortune", "36kr", "机器人大讲堂", "天津日报", "金融界", "智东西", "投中网", "东方财富", "新浪", "搜狐", "cnn", "yahoo", "streetinsider", "thepaper"]

CJK = r"\u4e00-\u9fff"


def norm_title(text):
    text = html.unescape(text or "").lower()
    text = re.sub(r"[\s\u3000]+", "", text)
    return re.sub(r"[^0-9a-z" + CJK + r"]+", "", text)


def norm_url(url):
    """Strip scheme, leading ``www.``, query, fragment and trailing slash.

    ``www.`` mattered: the same SCMP article stored with and without it missed
    the exact-URL check and only fell out through a cruder entity rule.
    """
    url = (url or "").strip().lower()
    url = re.sub(r"^https?://", "", url)
    url = re.sub(r"^www\.", "", url)
    url = re.sub(r"[?#].*$", "", url)
    return url.rstrip("/")


def tokenize(text):
    """ASCII words plus CJK bigrams: enough to compare headlines without a model."""
    low = html.unescape(text or "").lower()
    out = set()
    for word in re.findall(r"[a-z0-9][a-z0-9._-]*[a-z0-9]|[a-z0-9]", low):
        if len(word) >= 2:
            out.add(word)
    for run in re.findall("[" + CJK + "]+", low):
        for i in range(len(run) - 1):
            out.add(run[i:i + 2])
    return out


def concepts(text, aliases):
    """Canonical ids named by ``text``; a name in either language gives the same id."""
    low = html.unescape(text or "").lower()
    found = set()
    for cid, forms in aliases.items():
        for form in forms:
            if re.search(r"[a-z]", form):
                # An ASCII form may appear in the plural: "digital product
                # passports" is the same concept as the singular alias.
                if re.search(r"(?<![a-z0-9])" + re.escape(form) + r"(?:s|es)?(?![a-z0-9])", low):
                    found.add(cid)
                    break
            elif form in low:
                found.add(cid)
                break
    return found


def build_aliases(path):
    """Default groups plus ENTITY_MAP, optionally extended by a JSON file."""
    aliases = {cid: list(forms) for cid, forms in DEFAULT_ALIASES.items()}
    for cn, en in ENTITY_MAP.items():
        key = en.lower().replace(" ", "-")
        forms = aliases.setdefault(key, [])
        for form in (cn, en):
            if form not in forms:
                forms.append(form)
    if path and os.path.isfile(path):
        extra = json.load(open(path, encoding="utf-8"))
        if isinstance(extra, dict):
            for cid, forms in extra.items():
                if isinstance(forms, list) and forms:
                    aliases.setdefault(cid, [])
                    for form in forms:
                        if isinstance(form, str) and form not in aliases[cid]:
                            aliases[cid].append(form)
    return aliases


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
    # Collectors write `{run_id, lang, window, candidates: [...]}`; older runs and
    # hand-built fixtures used a bare list or an `items` key. Read all three so a
    # schema change can never make this script report a closed-but-empty result.
    if isinstance(data, dict):
        raw = data.get("candidates")
        if raw is None:
            raw = data.get("items")
        if raw is None:
            raise SystemExit(
                "no candidate array in " + path + ": expected a `candidates` or `items` list, got keys "
                + ", ".join(sorted(data.keys()))
            )
    else:
        raw = data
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


def entry_of(raw, origin, aliases):
    return {
        "title": raw,
        "origin": origin,
        "norm": norm_title(raw),
        "tokens": tokenize(raw),
        "concepts": concepts(raw, aliases),
    }


def load_dedup(path, aliases):
    data = json.load(open(path, encoding="utf-8"))
    entries = []
    urls = set(norm_url(u) for u in data.get("urls", []) if isinstance(u, str))
    for title in data.get("items", []):
        if isinstance(title, str):
            entries.append(entry_of(title, "dedup-db", aliases))
    for values in data.get("dates", {}).values():
        if isinstance(values, list):
            for title in values:
                if isinstance(title, str):
                    entries.append(entry_of(title, "dedup-db", aliases))
    return entries, urls


def report_date(name, path):
    """Date a report file belongs to: from its name, else its mtime."""
    m = re.search(r"(\d{4})-(\d{2})-(\d{2})", name)
    if m:
        try:
            return datetime(int(m.group(1)), int(m.group(2)), int(m.group(3))).date()
        except Exception:
            pass
    m = re.search(r"(\d{4})-W(\d{2})", name)
    if m:
        try:
            return datetime.fromisocalendar(int(m.group(1)), int(m.group(2)), 1).date()
        except Exception:
            pass
    try:
        return datetime.fromtimestamp(os.path.getmtime(path)).date()
    except Exception:
        return None


def load_report_entries(reports_dir, start, today, aliases):
    """Every headline from every report dated inside the window.

    Selection used to be "three newest filenames", which is not newsrecency:
    `operation-log.md` and `policy-daily-2026-W50.md` sort ahead of the date
    prefix, so the day's own daily was skipped. Date comes from the filename and
    the window decides membership, so widening the window widens the history.
    """
    entries = []
    if not reports_dir or not os.path.isdir(reports_dir):
        return entries
    for name in sorted(os.listdir(reports_dir)):
        if not name.endswith(".md"):
            continue
        path = os.path.join(reports_dir, name)
        day = report_date(name, path)
        if day is None or day < start or day > today:
            continue
        try:
            lines = open(path, encoding="utf-8", errors="ignore").read().splitlines()
        except Exception:
            continue
        for line in lines:
            if line.startswith("### "):
                raw = re.sub(r"^###\s*\d+\.\s*", "", line.strip())
                entries.append(entry_of(raw, name, aliases))
    return entries


def similarity(cand_tokens, entry_tokens):
    """Return (overlap, jaccard, containment) for two token sets."""
    overlap = len(cand_tokens & entry_tokens)
    if overlap == 0:
        return 0, 0.0, 0.0
    union = len(cand_tokens | entry_tokens)
    smallest = min(len(cand_tokens), len(entry_tokens)) or 1
    return overlap, overlap / union, overlap / smallest


def judge(cand, entries):
    """Classify one candidate: (verdict, reason, evidence) against the corpus.

    Dropping needs a second signal. One shared entity is not enough — that rule
    used to drop a fresh announcement because the same company appeared in an
    older headline, and a substring match on "ace" fired on "space" and "race".
    """
    best = None
    for entry in entries:
        shared = cand["concepts"] & entry["concepts"]
        overlap, jaccard, containment = similarity(cand["tokens"], entry["tokens"])
        # A cross-language pair shares no tokens at all; concepts are the only
        # signal there, so skipping zero-overlap entries would blind the rule.
        if overlap == 0 and not shared:
            continue
        score = 2.0 * len(shared) + 1.5 * jaccard + containment
        if best is None or score > best["score"]:
            best = {
                "score": score, "overlap": overlap, "jaccard": jaccard,
                "containment": containment, "shared": shared, "entry": entry,
            }
    if best is None:
        return "keep", "", None
    evidence = {"title": best["entry"]["title"], "origin": best["entry"]["origin"]}
    if best["entry"]["norm"] == cand["norm"]:
        return "dup", "dup_title", evidence
    if len(best["shared"]) >= 2:
        return "dup", "dup_entity_pair", evidence
    if best["overlap"] >= 4 and best["jaccard"] >= 0.55:
        return "dup", "dup_title_similar", evidence
    if len(best["shared"]) >= 1 and best["containment"] >= 0.55:
        return "dup", "dup_entity_similar", evidence
    # Not confident enough to drop: hand it to the reviewer with the evidence.
    if len(best["shared"]) >= 1 or best["containment"] >= 0.40 or best["jaccard"] >= 0.30:
        return "near", "near_duplicate", evidence
    return "keep", "", None


def intra_run(reviewed, analysis):
    """Mark a same-run pair that reports one event in two languages.

    Both are already kept, so this never removes anything: the second one is
    listed for review with the first as evidence.
    """
    for i, left in enumerate(reviewed):
        for right in reviewed[i + 1:]:
            if left["lang"] == right["lang"]:
                continue
            shared = analysis[left["candidate_id"]]["concepts"] & analysis[right["candidate_id"]]["concepts"]
            if len(shared) < 2:
                continue
            _, _, containment = similarity(analysis[left["candidate_id"]]["tokens"], analysis[right["candidate_id"]]["tokens"])
            if containment < 0.3 and len(shared) < 3:
                continue
            if not left.get("near_against"):
                left["near_against"] = {"title": right["title"], "origin": "same-run"}
                left["near_reason"] = "near_in_run"
    return reviewed


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--run-dir", required=True)
    ap.add_argument("--dedup-db", required=True)
    ap.add_argument("--reports-dir", default="")
    ap.add_argument("--window-days", type=int, default=4)
    ap.add_argument("--today", default="")
    ap.add_argument("--out", default="")
    ap.add_argument("--aliases", default="")
    args = ap.parse_args()

    today = parse_date(args.today) if args.today else datetime.now().date()
    if today is None:
        raise SystemExit("invalid --today")
    window_start = today - timedelta(days=args.window_days)

    aliases = build_aliases(args.aliases)
    cn = load_items(os.path.join(args.run_dir, "candidates_cn.json"), "cn")
    en = load_items(os.path.join(args.run_dir, "candidates_en.json"), "en")
    db_entries, known_urls = load_dedup(args.dedup_db, aliases)
    known_titles = set(entry["norm"] for entry in db_entries)
    report_entries = load_report_entries(args.reports_dir, window_start, today, aliases)
    known_titles |= set(entry["norm"] for entry in report_entries)
    corpus = db_entries + report_entries

    analysis = {}
    stats = {"raw": len(cn) + len(en), "dup": 0, "out_of_window": 0, "ineligible": 0, "eligible": 0, "selected": 0, "near_dup": 0}
    items = []
    for item in cn + en:
        title = item["title"].strip()
        url = item["url"].strip()
        published = parse_date(item["published_at"])
        cand = {
            "title": title,
            "norm": norm_title(title),
            "tokens": tokenize(title),
            "concepts": concepts(title, aliases),
            "lang": item["lang"],
        }
        reason = ""
        evidence = None
        # Freshness decides first: an item outside the window is stale whatever
        # else it matches, and letting a "near duplicate" label win here would
        # count it as eligible and break the closure identity.
        if not title or not url or not item["source"]:
            reason = "missing_required_field"
        elif published is None:
            reason = "missing_date"
        elif published < window_start or published > today:
            reason = "out_of_window"
        elif cand["norm"] in known_titles:
            reason = "dup_title"
            evidence = {"title": "", "origin": "history"}
        elif norm_url(url) in known_urls:
            reason = "dup_url"
            evidence = {"title": "", "origin": "dedup-db"}
        else:
            verdict, reason, evidence = judge(cand, corpus)
            if verdict == "keep":
                reason = ""
            elif verdict == "near":
                reason = "near_duplicate"

        if reason == "near_duplicate":
            stats["near_dup"] += 1
        if reason in ("dup_title", "dup_url", "dup_entity_pair", "dup_title_similar", "dup_entity_similar"):
            stats["dup"] += 1
            verdict = "drop"
        elif reason == "out_of_window":
            stats["out_of_window"] += 1
            verdict = "drop"
        elif reason and reason != "near_duplicate":
            stats["ineligible"] += 1
            verdict = "drop"
        else:
            stats["eligible"] += 1
            stats["selected"] += 1
            verdict = "keep"

        record = {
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
        }
        analysis[item["candidate_id"]] = cand
        if evidence:
            key = "dup_against" if verdict == "drop" else "near_against"
            record[key] = evidence
        items.append(record)

    kept = [record for record in items if record["verdict"] == "keep"]
    intra_run(kept, analysis)
    for record in items:
        if record["verdict"] == "keep" and record.get("near_against") and record["reason"] == "eligible":
            record["reason"] = record.get("near_reason", "near_in_run")
            stats["near_dup"] += 1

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

    # The companion report follows --out so a dry run into another directory
    # cannot overwrite the run's real verification_report.md.
    report_path = os.path.join(os.path.dirname(os.path.abspath(out_path)), "verification_report.md")
    with open(report_path, "w", encoding="utf-8") as f:
        f.write("# 候选验收报告\n\n")
        f.write("- run_id: " + result["run_id"] + "\n")
        f.write("- 窗口: " + result["window"]["from"] + " 至 " + result["window"]["to"] + "\n")
        f.write("- 历史语料: 去重库 " + str(len(db_entries)) + " 条 + 窗口内报告 " + str(len(report_entries)) + " 条\n\n")
        f.write("| 指标 | 数量 |\n|---|---|\n")
        for key in ("raw", "dup", "out_of_window", "ineligible", "eligible", "selected", "near_dup"):
            f.write("| " + key + " | " + str(stats[key]) + " |\n")
        f.write("\n统计闭合: " + ("是" if stats["raw"] == stats["dup"] + stats["out_of_window"] + stats["ineligible"] + stats["eligible"] else "否") + "\n")
        f.write("\n`near_dup` 是 eligible 的子集，不参与闭合：这些条目已保留，但请逐条复核。\n")
        near = [record for record in items if record["reason"].startswith("near")]
        if near:
            f.write("\n## 疑似重复（保留，需复核）\n\n")
            f.write("| 候选 | 命中 | 来源 |\n|---|---|---|\n")
            for record in near:
                against = record.get("near_against") or {}
                hit = (against.get("title") or "")[:60].replace("|", "/")
                origin = against.get("origin") or ""
                f.write("| " + record["candidate_id"] + " " + record["title"][:50].replace("|", "/") + " | " + hit + " | " + origin + " |\n")
    print(json.dumps({"ok": True, "out": out_path, "report": report_path, "stats": stats}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())