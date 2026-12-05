---
name: dti-pipeline-roots
description: 数字孪生情报流水线的项目根发现与路径约定：在任何机器、任何 profile、任何工作区下定位根目录与 DSH 工具，禁止硬编码用户目录。
---

# 流水线根与工具定位

## 1. 何时使用
任务需要读写流水线文件（`task-prompt.md`、`RUNBOOK.md`、`scripts/`、`reports/`、`runs/`）或调用 DSH 自带工具时使用本 skill。文档中的 `<PIPELINE_ROOT>` 是占位符，不是真实路径。

## 2. 根目录发现顺序
按序取第一个通过特征文件校验的目录：
1. 环境变量 `DTI_PIPELINE_ROOT`（新规范，首选）。
2. 环境变量 `HERMES_HOME`（兼容旧布局）。
3. 当前会话工作区根目录（任务若在流水线工作区运行）。
4. `<cwd>/digital-twin-intel-pipeline`、`<cwd>/work/digital-twin-intel-pipeline`。
5. `<home>/.dsh/automation/digital-twin-intel-pipeline`（默认布局）。
6. 各已安装 profile 目录下的 `digital-twin-intel-pipeline`。

特征文件校验：目录必须同时含 `task-prompt.md`、`RUNBOOK.md`、`scripts/collect_news.py`。三者缺一即判定不是流水线根，继续下一候选；全部落空时报告「无法定位流水线根」并停止，禁止猜测路径。

## 3. 相对路径约定
根目录确定后，所有内部路径用相对写法：
- 作业手册：`<PIPELINE_ROOT>/RUNBOOK.md`、`task-definition.json`、`task-prompt.md`。
- 采集：`<PIPELINE_ROOT>/scripts/collect_news.py`，日志写 `<PIPELINE_ROOT>/logs/`。
- 数据：`<PIPELINE_ROOT>/data/news-pipeline/`、`cron/dedup_db_industry_intel.json`。
- 产出：`<PIPELINE_ROOT>/reports/`、`runs/<run_id>/`。
- 来源参数：`<PIPELINE_ROOT>/skills/cron/daily-news-pipeline/references/sources.yaml`。

shell 中先 `cd "$ROOT"` 再用相对路径；不要拼接 `/Users/...` 或 `~/.dsh/profiles/desktop/...`。

## 4. 工具定位
- MCP 检索：优先环境变量 `MCP_FREE_SEARCH_BIN`；否则在所有 `<home>/.dsh/profiles/*/node_modules/.bin/` 下找 `dsh-free-search-mcp`。profile 名不止 `desktop`，不要写死。
- 飞书脚本：优先 `DSH_FEISHU_PLUGIN_DIR`；否则跨 profile 找 `dsh-plugin-feishu-im`。状态文件优先 `DSH_FEISHU_STATE`，默认 `<home>/.dsh/feishu-im/state.json`。
- 插件包：跨 profile 找 `node_modules/@dti/digital-twin-intel`，用 `require.resolve('@dti/digital-twin-intel/package.json')` 取其真实目录。

## 5. 任务工作区边界
会话在任务选定的工作区运行，写文件只落在会话工作区内；流水线根的 `runs/`、`reports/` 由宿主在回合结束后同步。不要在 prompt 里要求 Agent 直接写流水线根，也不要为访问流水线根提权。

## 6. 历史任务兼容
旧任务文本里可能含某台机器的绝对路径（含 `digital-twin-intel-pipeline` 段）。运行时由 `buildRunPrompt` 与 `session-runner` 统一改写为当前根或会话工作区；Agent 若读到旧路径，按本 skill 重新发现，不要照抄执行。
