> **Note**: Digital Twin Intelligence (DTI) is an intelligence-curation plugin. It gives no investment advice and does not guarantee the completeness or accuracy of sources. Verify every claim against its original source.

Digital Twin Intelligence (DTI) runs in [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) for researchers tracking digital twins, physical AI, and world models. After install, a new **Digital Twin Intelligence · Auto** mode appears in new sessions.

## First run

1. Open "Plugins" → **Digital Twin Intelligence (DTI)**; the config card is **below this article**.
2. Fill in the Feishu App ID and secret if needed. The secret is written only to DSH credentials and never echoed back.
3. Save, start a new session, and select **Digital Twin Intelligence · Auto**.

Install and troubleshooting: [README quick start](../README.md#install).

## Auto mode

Auto mode is the main session. It orchestrates six subagents to produce a daily report and periodic research:

| Stage | Role | Duty |
|---|---|---|
| Collect | collector-cn / collector-en | Gather Chinese and English sources in full, no filtering |
| Verify | verifier | Deduplicate, check first-publish date, grade sources, close counts, lint format |
| Analyze | analyst | Cluster, rank, and find trends and counterexamples |
| Write | daily-writer / research-writer | Draft the daily or research report from the template |

Auto mode never searches directly, pads counts, fabricates, or recycles old news. Every claim must trace back to a source and date. Full architecture: [README](../README.md#architecture).

## Automation tasks

Three built-in templates: daily report, weekly research, monthly deep dive. The task page is under the "Digital Twin Intelligence" sidebar → "Tasks" tab:

- **Add** a template = enable the built-in task (dormant→active, no new record).
- **Copy as my task** = create an editable copy; change its category and instruction.
- **Restore default** = discard edits and return to the template definition.

The task instruction is the only executable order at runtime. The description, category guidance, and execution budget are filled in by the plugin. The detail page shows origin, category, run history, and a heatmap.

## Deliverables

- Daily: 15–25 items, four emoji categories, each with source, date, and link.
- Weekly: 3–5 deep themes, each with an event chain, evidence, and impact.
- Monthly: cross-month trends and a data-quality audit; trends must be backed by scripted numbers.

The only push channel supported today is Feishu. No push happens during quiet hours.

## Config and rollback

Field bounds live in `config/plugin-config.schema.json` (machine readable); field labels live in the locale files next to it. Secrets are write-only.

~~~bash
# uninstall
dsh plugin --profile dti remove @dti/digital-twin-intel
~~~

## More

- [README](../README.md)
- [Changelog](../CHANGELOG.md)
