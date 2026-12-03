#!/usr/bin/env python3
"""Lint a digital-twin daily or research report for template and format compliance."""
import argparse
import json
import re
import sys

DAILY_TITLE = "## 数字孪生·物理AI·世界模型 行业情报 "
RESEARCH_TITLE = "## 数字孪生·物理AI·世界模型 研究报告 "
EMOJI_RE = r"([🏗🤖🌍🔗])(?:\ufe0f)?"


def lint_daily(lines):
    errors = []
    title = next((line for line in lines if line.startswith("## ")), "")
    if not title.startswith(DAILY_TITLE):
        errors.append("title_format_invalid")
    meta = next((line for line in lines if line.startswith("> ")), "")
    meta_match = re.match(r"^> .* \| 共 (\d+) 条 \| 数据源：.+", meta)
    expected = int(meta_match.group(1)) if meta_match else None
    if not meta_match:
        errors.append("meta_line_invalid")
    headings = []
    for i, line in enumerate(lines):
        if line.startswith("### "):
            m = re.match(r"^### (\d+)\. (.+?) " + EMOJI_RE + r"$", line)
            if not m:
                errors.append("heading_format_invalid:" + str(i + 1))
            else:
                headings.append((i, m.group(1), m.group(2), m.group(3)))
    if expected is not None and expected != len(headings):
        errors.append("count_mismatch:meta=" + str(expected) + ",headings=" + str(len(headings)))
    for idx, num, title_text, emoji in headings:
        block = []
        for line in lines[idx + 1:]:
            if line.startswith("### "):
                break
            block.append(line)
        block_text = "\n".join(block)
        if "- **来源：**" not in block_text:
            errors.append("missing_source:" + num)
        if "- **链接：** [阅读原文](" not in block_text:
            errors.append("missing_link:" + num)
        paragraphs = [l.strip() for l in block if l.strip() and not l.strip().startswith("-")]
        if not paragraphs:
            errors.append("missing_summary:" + num)
    return errors, len(headings)


def lint_research(lines):
    errors = []
    title = next((line for line in lines if line.startswith("## ")), "")
    if not title.startswith(RESEARCH_TITLE):
        errors.append("title_format_invalid")
    meta = next((line for line in lines if line.startswith("> ")), "")
    meta_match = re.match(r"^> .* \| 共 (\d+) 个主题 \| 数据源：.+", meta)
    expected = int(meta_match.group(1)) if meta_match else None
    if not meta_match:
        errors.append("meta_line_invalid")
    headings = []
    for i, line in enumerate(lines):
        if line.startswith("### "):
            m = re.match(r"^### (\d+)\. (.+?) " + EMOJI_RE + r"$", line)
            if not m:
                errors.append("heading_format_invalid:" + str(i + 1))
            else:
                headings.append((i, m.group(1), m.group(2), m.group(3)))
    if expected is not None and expected != len(headings):
        errors.append("count_mismatch:meta=" + str(expected) + ",headings=" + str(len(headings)))
    required = ["#### 事件链", "#### 证据", "#### 影响判断", "#### 反例与不确定性", "#### 下周观察指标"]
    for idx, num, title_text, emoji in headings:
        block = []
        for line in lines[idx + 1:]:
            if line.startswith("### "):
                break
            block.append(line)
        block_text = "\n".join(block)
        for section in required:
            if section not in block_text:
                errors.append("missing_section:" + num + ":" + section.replace("#### ", ""))
    return errors, len(headings)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--report", required=True)
    ap.add_argument("--kind", choices=["auto", "daily", "research"], default="auto")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    text = open(args.report, encoding="utf-8").read()
    lines = text.splitlines()
    errors = []
    if any(line.strip().startswith("|") for line in lines):
        errors.append("markdown_table_not_allowed")
    if any(line.strip() == "---" for line in lines):
        errors.append("horizontal_rule_not_allowed")

    title = next((line for line in lines if line.startswith("## ")), "")
    kind = args.kind
    if kind == "auto":
        kind = "research" if "研究报告" in title else "daily"
    if kind == "research":
        more, count = lint_research(lines)
    else:
        more, count = lint_daily(lines)
    errors.extend(more)
    result = {"ok": len(errors) == 0, "errors": errors, "item_count": count, "kind": kind}
    if args.json:
        print(json.dumps(result, ensure_ascii=False))
    elif errors:
        print("LINT_FAIL " + ",".join(errors))
    else:
        print("LINT_OK kind=" + kind + " count=" + str(count))
    return 0 if result["ok"] else 1


if __name__ == "__main__":
    sys.exit(main())
