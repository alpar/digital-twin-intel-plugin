(() => {
  window.__ModuleLoader__.load({ id: "@dti/digital-twin-intel", factory: (require2) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    const React = require2("react");
    const h = React.createElement;
    const {
      SettingsForm,
      SettingsSecretField,
      SettingsFormModel,
      SegmentedControl,
      Switch
    } = require2("@deepseek-ai/dsh-client-ui-primitives");
    const ENTRY_ID = "dti-config";
    const BUNDLE_NAME = "@dti/digital-twin-intel";
    const LOCALE_NS = "settings.dti";
    const DEFAULTS = {
      pushEnabled: true,
      pushChannels: ["feishu"],
      pushTimeoutMs: 1e4,
      pushRetryCount: 2,
      quietHoursStart: "22:00",
      quietHoursEnd: "08:00",
      feishuWebhook: "",
      feishuAppId: "",
      feishuAppSecretRef: "FEISHU_APP_SECRET",
      feishuHomeChatId: "",
      feishuDomain: "feishu",
      feishuAtAll: false,
      reportLimit: 20,
      dedupWindowDays: 4,
      autoPublish: true,
      notifyOnFailure: true,
      dailySchedule: "08:00",
      weeklySchedule: "MON 09:00"
    };
    const LOCALE_TABLES = { "zh": { "meta": { "locale": "zh", "name": "\u7B80\u4F53\u4E2D\u6587", "title": "\u6570\u5B57\u5B6A\u751F\u60C5\u62A5\uFF08DTI\uFF09", "description": "\u6570\u5B57\u5B6A\u751F / \u7269\u7406AI / \u4E16\u754C\u6A21\u578B\u60C5\u62A5\u63D2\u4EF6\uFF1A\u591A\u89D2\u8272\u7F16\u6392\uFF0C\u4EA7\u51FA\u65E5\u62A5\u4E0E\u5468\u671F\u6027\u7814\u7A76\u62A5\u544A\u3002", "detail": "plugin-page/README.zh.md" }, "card": { "title": "\u6570\u5B57\u5B6A\u751F\u60C5\u62A5", "unavailable": "dti-config \u914D\u7F6E\u547D\u540D\u7A7A\u95F4\u4E0D\u53EF\u7528", "save": "\u4FDD\u5B58\u914D\u7F6E\u4E0E\u5BC6\u94A5", "saving": "\u4FDD\u5B58\u4E2D\u2026", "saved": "\u914D\u7F6E\u5DF2\u4FDD\u5B58", "saveFailed": "\u4FDD\u5B58\u5931\u8D25\uFF1A{message}", "secretSet": "\u5BC6\u94A5\u5DF2\u5199\u5165 DSH credentials", "secretFailed": "\u5BC6\u94A5\u5199\u5165\u5931\u8D25\uFF1A{message}", "readOnly": "\u5F53\u524D\u4E3A\u53EA\u8BFB\u6A21\u5F0F\uFF0C\u65E0\u6CD5\u4FEE\u6539\u914D\u7F6E", "discard": "\u653E\u5F03\u4FEE\u6539", "pluginUnavailable": "\u8BE5\u63D2\u4EF6\u5F53\u524D\u672A\u52A0\u8F7D\uFF0C\u6682\u65F6\u65E0\u6CD5\u914D\u7F6E\u3002", "readOnlyNote": "\u672C\u90E8\u7F72\u7684\u8BBE\u7F6E\u4E3A\u53EA\u8BFB\u3002", "saveFailedRetry": "\u6CA1\u6709\u4FDD\u5B58\u6210\u529F\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21\u3002", "saveShort": "\u4FDD\u5B58", "saveNow": "\u4FDD\u5B58\u914D\u7F6E", "savingShort": "\u4FDD\u5B58\u4E2D\u2026", "heading": "\u6570\u5B57\u5B6A\u751F\u63A8\u9001\u914D\u7F6E", "headingHint": "\u5206\u56DB\u4E2A\u5206\u533A\uFF1A\u8FDE\u63A5\u3001\u63A8\u9001\u3001\u62A5\u544A\u3001\u5B89\u9759\u65F6\u6BB5\u3002\u5BC6\u94A5\u53EA\u5199\u5165 DSH credentials\uFF0C\u4E0D\u56DE\u663E\u3002", "tabsLabel": "\u914D\u7F6E\u5206\u533A", "tabPush": "\u63A8\u9001", "tabFeishu": "\u98DE\u4E66", "tabReport": "\u62A5\u544A", "tabQuiet": "\u5B89\u9759\u65F6\u6BB5" }, "fields": {
      "pushEnabled": { "label": "\u542F\u7528\u63A8\u9001", "hint": "\u5173\u95ED\u540E\u4E0D\u53D1\u9001\u4EFB\u4F55\u62A5\u544A" },
      "pushChannels": { "label": "\u63A8\u9001\u901A\u9053", "hint": "\u5F53\u524D\u4EC5\u652F\u6301 feishu\uFF0C\u9017\u53F7\u5206\u9694" },
      "pushTimeoutMs": { "label": "\u63A8\u9001\u8D85\u65F6\uFF08\u6BEB\u79D2\uFF09", "hint": "1000\u201330000" },
      "pushRetryCount": { "label": "\u91CD\u8BD5\u6B21\u6570", "hint": "0\u20133" },
      "quietHoursStart": { "label": "\u5B89\u9759\u65F6\u6BB5\u5F00\u59CB", "hint": "HH:mm\uFF0C\u8BE5\u65F6\u6BB5\u5185\u4E0D\u63A8\u9001" },
      "quietHoursEnd": { "label": "\u5B89\u9759\u65F6\u6BB5\u7ED3\u675F", "hint": "HH:mm" },
      "feishuWebhook": { "label": "\u98DE\u4E66\u7FA4\u673A\u5668\u4EBA Webhook", "hint": "open.feishu.cn/open-apis/bot/v2/hook/ \u5F00\u5934" },
      "feishuAppId": { "label": "\u98DE\u4E66 App ID", "hint": "\u5F00\u653E\u5E73\u53F0\u5E94\u7528\u7684 App ID" },
      "feishuAppSecretRef": { "label": "\u5BC6\u94A5\u5F15\u7528\u540D", "hint": "DSH credentials \u4E2D\u7684\u5F15\u7528\u540D" },
      "feishuHomeChatId": { "label": "\u98DE\u4E66\u7FA4 ID", "hint": "oc_ \u5F00\u5934\u7684 chat_id" },
      "feishuDomain": { "label": "\u98DE\u4E66\u57DF\u540D", "hint": "feishu \u6216 lark" },
      "feishuAtAll": { "label": "\u63A8\u9001\u65F6 @\u6240\u6709\u4EBA", "hint": "\u4EC5\u5728\u91CD\u8981\u544A\u8B66\u65F6\u5EFA\u8BAE\u5F00\u542F" },
      "reportLimit": { "label": "\u65E5\u62A5\u6761\u6570\u4E0A\u9650", "hint": "15\u201325" },
      "dedupWindowDays": { "label": "\u53BB\u91CD\u7A97\u53E3\u5929\u6570", "hint": "1\u20137 \u5929" },
      "autoPublish": { "label": "\u81EA\u52A8\u53D1\u5E03", "hint": "\u751F\u6210\u540E\u81EA\u52A8\u6295\u9012" },
      "notifyOnFailure": { "label": "\u5931\u8D25\u901A\u77E5", "hint": "\u4EFB\u52A1\u5931\u8D25\u65F6\u53D1\u9001\u63D0\u9192" },
      "dailySchedule": { "label": "\u65E5\u62A5\u65F6\u95F4", "hint": "HH:mm" },
      "weeklySchedule": { "label": "\u5468\u62A5\u65F6\u95F4", "hint": "WEEKDAY HH:mm" }
    }, "secret": { "label": "\u98DE\u4E66 App Secret", "hint": "\u5199\u5165 DSH credentials\uFF1B\u9875\u9762\u53EA\u663E\u793A\u5DF2\u914D\u7F6E/\u672A\u914D\u7F6E\uFF0C\u4E0D\u663E\u793A\u660E\u6587\u3002", "configured": "\u5DF2\u914D\u7F6E", "notConfigured": "\u672A\u914D\u7F6E" }, "tools": { "templateList": "\u5217\u51FA\u63D2\u4EF6\u5185\u7F6E\u7684\u6570\u5B57\u5B6A\u751F\u81EA\u52A8\u5316\u6A21\u677F\u3002", "templatePreview": "\u7528\u7ED9\u5B9A\u53D8\u91CF\u6E32\u67D3\u4E00\u4E2A\u6A21\u677F\uFF0C\u8FD4\u56DE\u6700\u7EC8\u4EFB\u52A1\u63D0\u793A\u8BCD\u3002", "taskCreate": "\u57FA\u4E8E\u6A21\u677F\u521B\u5EFA\u5B9A\u65F6\u4EFB\u52A1\uFF0C\u5199\u5165\u672C\u5730\u4EFB\u52A1\u8868\u5E76\u7531 DTI \u8C03\u5EA6\u5668\u6267\u884C\u3002", "taskList": "\u5217\u51FA\u672C\u5730\u4EFB\u52A1\u8868\u4E2D\u7684\u5B9A\u65F6\u4EFB\u52A1\uFF1B\u4F11\u7720\u7684\u6A21\u677F\u4E0D\u4F1A\u51FA\u73B0\u5728\u5217\u8868\u91CC\u3002", "secretStatus": "\u67E5\u8BE2\u98DE\u4E66 App Secret \u662F\u5426\u5DF2\u914D\u7F6E\uFF0C\u53EA\u8FD4\u56DE\u914D\u7F6E\u72B6\u6001\u3001\u53EF\u5199\u6027\u548C\u63A9\u7801\u3002", "secretSet": "\u53EA\u5199\u65B9\u5F0F\u5199\u5165\u98DE\u4E66 App Secret\uFF0C\u7EDD\u4E0D\u8FD4\u56DE\u660E\u6587\u3002", "secretClear": "\u5220\u9664\u5DF2\u5B58\u50A8\u7684\u98DE\u4E66 App Secret\u3002" }, "errors": { "unknownTemplate": "\u672A\u77E5\u6A21\u677F\uFF1A{id}", "unresolvedVars": "\u6A21\u677F\u53D8\u91CF\u672A\u89E3\u6790\uFF1A{vars}", "invalidSecret": "\u5BC6\u94A5\u683C\u5F0F\u975E\u6CD5\uFF1A\u957F\u5EA6\u9700 8\u2013256 \u4E14\u4E0D\u542B\u7A7A\u767D\u5B57\u7B26", "emptyRef": "\u51ED\u636E\u5F15\u7528\u540D\u4E3A\u7A7A", "missingTemplateMeta": "\u6A21\u677F {file} \u7F3A\u5C11 id/title/cadence/agentPreset", "unsupportedCadence": "\u4E0D\u652F\u6301\u7684\u8C03\u5EA6\u5468\u671F\uFF1A{cadence}", "upstreamFailed": "{label} \u8C03\u7528\u5931\u8D25\uFF1A{message}" }, "params": { "templateId": "\u6A21\u677F id\uFF0C\u53D6\u81EA dti_template_list\u3002", "date": "\u8FD0\u884C\u65E5\u671F YYYY-MM-DD\u3002", "runId": "\u8FD0\u884C id\u3002", "week": "ISO \u5468\u6807\u7B7E\u3002", "month": "\u6708\u4EFD YYYY-MM\u3002", "pipelineRoot": "\u6D41\u6C34\u7EBF\u6839\u76EE\u5F55\u8986\u76D6\u503C\u3002", "firstDate": "\u9996\u6B21\u8FD0\u884C\u65E5\u671F YYYY-MM-DD\u3002", "firstRunId": "\u9996\u6B21\u8FD0\u884C\u7684\u8FD0\u884C id\u3002", "cwd": "\u521B\u5EFA\u4F1A\u8BDD\u4F7F\u7528\u7684\u5DE5\u4F5C\u76EE\u5F55\u3002", "active": "true \u53EA\u770B\u542F\u7528\u4EFB\u52A1\uFF1Bfalse \u53EA\u770B\u505C\u7528\u4EFB\u52A1\u3002", "ref": "\u51ED\u636E\u5F15\u7528\u540D\uFF0C\u9ED8\u8BA4 FEISHU_APP_SECRET\u3002", "secretValue": "\u660E\u6587\u5BC6\u94A5\uFF0C\u5199\u5165\u4E00\u6B21\u4E14\u6C38\u4E0D\u56DE\u663E\u3002" }, "logs": { "taskCreated": "\u5DF2\u521B\u5EFA\u5B9A\u65F6\u4EFB\u52A1", "taskListed": "\u5DF2\u5217\u51FA\u5B9A\u65F6\u4EFB\u52A1", "templateRendered": "\u5DF2\u6E32\u67D3\u6A21\u677F", "secretWritten": "\u5BC6\u94A5\u5DF2\u5199\u5165", "secretCleared": "\u5BC6\u94A5\u5DF2\u6E05\u9664", "toolFailed": "\u5DE5\u5177\u6267\u884C\u5931\u8D25" } }, "en": { "meta": { "locale": "en", "name": "English", "title": "Digital Twin Intelligence (DTI)", "description": "Digital twin / physical AI / world model intelligence plugin: multi-role orchestration for daily and periodic research.", "detail": "plugin-page/README.en.md" }, "card": { "title": "Digital Twin Intelligence", "unavailable": "dti-config namespace is unavailable", "save": "Save settings and secret", "saving": "Saving\u2026", "saved": "Settings saved", "saveFailed": "Save failed: {message}", "secretSet": "Secret written to DSH credentials", "secretFailed": "Secret write failed: {message}", "readOnly": "Read-only mode; settings cannot be changed", "discard": "Discard changes", "pluginUnavailable": "This plugin is not loaded, so it cannot be configured yet.", "readOnlyNote": "Settings are read-only in this deployment.", "saveFailedRetry": "The save did not go through; please try again.", "saveShort": "Save", "saveNow": "Save settings", "savingShort": "Saving\u2026", "heading": "Digital Twin Push Settings", "headingHint": "Four sections: connection, push, report, quiet hours. The secret is written to DSH credentials and never shown.", "tabsLabel": "Settings sections", "tabPush": "Push", "tabFeishu": "Feishu", "tabReport": "Report", "tabQuiet": "Quiet hours" }, "fields": {
      "pushEnabled": { "label": "Enable push", "hint": "When off, no reports are sent" },
      "pushChannels": { "label": "Push channels", "hint": "Only feishu is supported; comma separated" },
      "pushTimeoutMs": { "label": "Push timeout (ms)", "hint": "1000\u201330000" },
      "pushRetryCount": { "label": "Retry count", "hint": "0\u20133" },
      "quietHoursStart": { "label": "Quiet hours start", "hint": "HH:mm; no push during this window" },
      "quietHoursEnd": { "label": "Quiet hours end", "hint": "HH:mm" },
      "feishuWebhook": { "label": "Feishu bot webhook", "hint": "Starts with open.feishu.cn/open-apis/bot/v2/hook/" },
      "feishuAppId": { "label": "Feishu App ID", "hint": "App ID from the open platform" },
      "feishuAppSecretRef": { "label": "Secret reference", "hint": "Reference name in DSH credentials" },
      "feishuHomeChatId": { "label": "Feishu chat ID", "hint": "chat_id starting with oc_" },
      "feishuDomain": { "label": "Feishu domain", "hint": "feishu or lark" },
      "feishuAtAll": { "label": "Mention everyone", "hint": "Enable only for important alerts" },
      "reportLimit": { "label": "Daily item limit", "hint": "15\u201325" },
      "dedupWindowDays": { "label": "Dedup window (days)", "hint": "1\u20137 days" },
      "autoPublish": { "label": "Auto publish", "hint": "Deliver automatically after generation" },
      "notifyOnFailure": { "label": "Failure notification", "hint": "Send an alert when a run fails" },
      "dailySchedule": { "label": "Daily report time", "hint": "HH:mm" },
      "weeklySchedule": { "label": "Weekly report time", "hint": "WEEKDAY HH:mm" }
    }, "secret": { "label": "Feishu App Secret", "hint": "Written to DSH credentials; the page only shows configured or not, never plaintext.", "configured": "Configured", "notConfigured": "Not configured" }, "tools": { "templateList": "List the digital-twin automation templates bundled with this plugin.", "templatePreview": "Render one bundled automation template with variables and return the exact task prompt.", "taskCreate": "Create a scheduled automation task from a bundled template, stored in the local task table and run by the DTI scheduler.", "taskList": "List tasks in the local task table; hibernated templates do not appear.", "secretStatus": "Report whether the Feishu app secret is configured; returns only configured, writable and a mask.", "secretSet": "Write-only setter for the Feishu app secret. Never returns the plaintext; only a fixed mask.", "secretClear": "Remove the stored Feishu app secret. Returns only configured=false." }, "errors": { "unknownTemplate": "unknown template: {id}", "unresolvedVars": "unresolved template variables: {vars}", "invalidSecret": "invalid secret: length must be 8-256 and contain no whitespace", "emptyRef": "credential reference name is empty", "missingTemplateMeta": "template {file} is missing id/title/cadence/agentPreset", "unsupportedCadence": "unsupported cadence: {cadence}", "upstreamFailed": "{label} failed: {message}" }, "params": { "templateId": "Template id from dti_template_list.", "date": "Run date YYYY-MM-DD.", "runId": "Run id.", "week": "ISO week label.", "month": "Month label YYYY-MM.", "pipelineRoot": "Pipeline root override.", "firstDate": "First run date YYYY-MM-DD.", "firstRunId": "Run id for the first occurrence.", "cwd": "Workspace directory for created sessions.", "active": "Only active tasks when true; only inactive when false.", "ref": "Credential reference name; defaults to FEISHU_APP_SECRET.", "secretValue": "Plaintext secret; written once and never returned." }, "logs": { "taskCreated": "scheduled task created", "taskListed": "scheduled tasks listed", "templateRendered": "template rendered", "secretWritten": "secret written", "secretCleared": "secret cleared", "toolFailed": "tool failed" } } };
    const CONNECT_COPY = {
      zh: {
        tabConnect: "\u8FDE\u63A5",
        statusTitle: "\u8FDE\u63A5\u72B6\u6001",
        statusLoading: "\u6B63\u5728\u8BFB\u53D6\u8FDE\u63A5\u72B6\u6001\u2026",
        connected: "\u5DF2\u8FDE\u63A5",
        disconnected: "\u672A\u8FDE\u63A5",
        modeWebhook: "\u7FA4\u673A\u5668\u4EBA Webhook",
        modeApp: "\u98DE\u4E66\u5E94\u7528",
        modeLabel: "\u8FDE\u63A5\u65B9\u5F0F",
        botLabel: "\u673A\u5668\u4EBA / \u7FA4",
        appIdLabel: "App ID",
        domainLabel: "\u57DF\u540D",
        verifiedAt: "\u6700\u8FD1\u6821\u9A8C",
        never: "\u4ECE\u672A",
        webhookTitle: "\u7FA4\u673A\u5668\u4EBA Webhook",
        webhookHint: "\u53EA\u663E\u793A\u63A9\u7801\u5730\u5740\uFF1B\u8F93\u5165\u65B0\u5730\u5740\u540E\u70B9\u300C\u4FDD\u5B58\u5E76\u6D4B\u8BD5\u300D\u3002",
        webhookPlaceholder: "https://open.feishu.cn/open-apis/bot/v2/hook/\u2026",
        appTitle: "\u98DE\u4E66\u5E94\u7528",
        appHint: "App ID \u4E0E App Secret \u7528\u4E8E\u79DF\u6237\u4EE4\u724C\u548C IM \u53D1\u9001\uFF1B\u5BC6\u94A5\u53EA\u5199\u4E0D\u56DE\u663E\u3002",
        appIdPlaceholder: "cli_xxxxxxxx",
        chatPlaceholder: "oc_xxxxxxxx",
        secretPlaceholder: "\u8F93\u5165 App Secret\uFF08\u7559\u7A7A\u4FDD\u6301\u4E0D\u53D8\uFF09",
        saveTest: "\u4FDD\u5B58\u5E76\u6D4B\u8BD5",
        verifySave: "\u9A8C\u8BC1\u5E76\u4FDD\u5B58",
        test: "\u53D1\u9001\u6D4B\u8BD5\u6D88\u606F",
        recheck: "\u91CD\u65B0\u6821\u9A8C",
        disconnect: "\u65AD\u5F00\u8FDE\u63A5",
        testing: "\u53D1\u9001\u4E2D\u2026",
        saving: "\u4FDD\u5B58\u4E2D\u2026",
        confirming: "\u6821\u9A8C\u4E2D\u2026",
        confirmDisconnect: "\u65AD\u5F00\u540E\u5C06\u5220\u9664\u672C\u673A\u4FDD\u5B58\u7684\u51ED\u636E\uFF0C\u7EE7\u7EED\uFF1F",
        testSent: "\u6D4B\u8BD5\u6D88\u606F\u5DF2\u53D1\u9001\uFF0C\u8BF7\u5230\u98DE\u4E66\u67E5\u770B\u3002",
        connectedOk: "\u8FDE\u63A5\u5DF2\u4FDD\u5B58\u3002",
        disconnectedOk: "\u5DF2\u65AD\u5F00\u8FDE\u63A5\u3002",
        secretConfigured: "\u5BC6\u94A5\u5DF2\u914D\u7F6E",
        secretMissing: "\u5BC6\u94A5\u672A\u914D\u7F6E",
        invalidWebhook: "webhook \u5FC5\u987B\u662F\u98DE\u4E66\u673A\u5668\u4EBA\u5730\u5740",
        invalidAppId: "App ID \u5E94\u5F62\u5982 cli_xxxxxxxx",
        invalidSecret: "App Secret \u81F3\u5C11 8 \u4F4D\u4E14\u4E0D\u542B\u7A7A\u767D",
        invalidChat: "chat_id \u5E94\u4EE5 oc_ \u5F00\u5934",
        actionFailed: "\u64CD\u4F5C\u5931\u8D25\uFF1A{message}"
      },
      en: {
        tabConnect: "Connection",
        statusTitle: "Connection status",
        statusLoading: "Reading connection status\u2026",
        connected: "Connected",
        disconnected: "Not connected",
        modeWebhook: "Group bot webhook",
        modeApp: "Feishu app",
        modeLabel: "Mode",
        botLabel: "Bot / group",
        appIdLabel: "App ID",
        domainLabel: "Domain",
        verifiedAt: "Last verified",
        never: "Never",
        webhookTitle: "Group bot webhook",
        webhookHint: "Only the masked address is shown. Enter a new one, then Save and test.",
        webhookPlaceholder: "https://open.feishu.cn/open-apis/bot/v2/hook/\u2026",
        appTitle: "Feishu app",
        appHint: "App ID and App Secret drive the tenant token and IM send; the secret is write-only.",
        appIdPlaceholder: "cli_xxxxxxxx",
        chatPlaceholder: "oc_xxxxxxxx",
        secretPlaceholder: "App Secret (leave blank to keep)",
        saveTest: "Save and test",
        verifySave: "Verify and save",
        test: "Send test message",
        recheck: "Recheck",
        disconnect: "Disconnect",
        testing: "Sending\u2026",
        saving: "Saving\u2026",
        confirming: "Verifying\u2026",
        confirmDisconnect: "Disconnecting deletes the stored credentials on this machine. Continue?",
        testSent: "Test message sent \u2014 check Feishu.",
        connectedOk: "Connection saved.",
        disconnectedOk: "Disconnected.",
        secretConfigured: "Secret configured",
        secretMissing: "Secret missing",
        invalidWebhook: "Webhook must be a Feishu bot URL",
        invalidAppId: "App ID should look like cli_xxxxxxxx",
        invalidSecret: "App Secret needs at least 8 characters and no spaces",
        invalidChat: "chat_id should start with oc_",
        actionFailed: "Action failed: {message}"
      }
    };
    function ct(key, vars) {
      const table = CONNECT_COPY[currentLocale] || CONNECT_COPY.zh;
      let text = table[key];
      if (typeof text !== "string") text = CONNECT_COPY.zh[key];
      if (typeof text !== "string") return key;
      if (!vars) return text;
      return text.replace(/\{(\w+)\}/g, (whole, name) => vars[name] === void 0 || vars[name] === null ? whole : String(vars[name]));
    }
    const PAGE_ROUTE = "/dti-page";
    async function feishuApi(path, options) {
      const response = await fetch(PAGE_ROUTE + path, {
        method: options && options.method || "GET",
        headers: { accept: "application/json", ...options && options.body ? { "content-type": "application/json" } : {} },
        ...options && options.body ? { body: JSON.stringify(options.body) } : {}
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        const error = new Error(payload.message || payload.detail || payload.reason || payload.error || "HTTP " + response.status);
        error.code = payload.error || "";
        throw error;
      }
      return payload;
    }
    function validateConnection(mode, values, secretConfigured) {
      if (mode === "webhook") {
        if (!/^https:\/\/open\.(feishu\.cn|larksuite\.com)\/open-apis\/bot\/v2\/hook\//.test(String(values.webhook || "").trim())) return ct("invalidWebhook");
        return "";
      }
      if (!/^cli_[A-Za-z0-9]+$/.test(String(values.appId || "").trim())) return ct("invalidAppId");
      if (!secretConfigured && !String(values.appSecret || "").trim()) return ct("invalidSecret");
      if (String(values.appSecret || "").trim() && (String(values.appSecret).trim().length < 8 || /\s/.test(String(values.appSecret)))) return ct("invalidSecret");
      if (!/^oc_/.test(String(values.chatId || "").trim())) return ct("invalidChat");
      return "";
    }
    let currentLocale = "zh";
    function digLocale(table, path) {
      let node = table;
      for (const part of String(path).split(".")) {
        if (node == null || typeof node !== "object") return void 0;
        node = node[part];
      }
      return node;
    }
    function t(key, vars) {
      let text = digLocale(LOCALE_TABLES[currentLocale] || LOCALE_TABLES.zh, key);
      if (typeof text !== "string") text = digLocale(LOCALE_TABLES.zh, key);
      if (typeof text !== "string") return key;
      if (!vars) return text;
      return text.replace(/\{(\w+)\}/g, (whole, name) => vars[name] === void 0 || vars[name] === null ? whole : String(vars[name]));
    }
    const TABS_ID = "dti-config-tabs";
    const STYLE_ID = "dti-config-style";
    const CSS = `
    .dti-config-card { display: flex; flex-direction: column; gap: 16px; }
    .dti-config-head { display: flex; flex-direction: column; gap: 4px; }
    .dti-config-title { font-size: 16px; font-weight: 700; color: var(--dsw-alias-label-primary); }
    .dti-config-sub { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
    .dti-config-panel { flex-direction: column; gap: 12px; }
    .dti-config-panel:not([hidden]) { display: flex; }
    .dti-config-panel[hidden] { display: none; }
    .dti-field { display: flex; flex-direction: column; gap: 6px; padding: 12px 0; border-top: 0.5px solid var(--dsw-alias-border-l2); }
    .dti-field:first-child { border-top: none; padding-top: 4px; }
    .dti-field-label { font-size: 13px; font-weight: 500; color: var(--dsw-alias-label-primary); }
    .dti-field-hint { margin: 0; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
    .dti-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 0 16px; }
    .dti-input { width: 100%; height: 32px; padding: 0 10px; box-sizing: border-box; font-size: 13px;
      color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-base);
      border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 6px; outline: none; }
    .dti-input:focus { border-color: var(--dsw-alias-brand-primary); }
    .dti-input:disabled { opacity: 0.55; cursor: not-allowed; }
    .dti-switch-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 0; border-top: 0.5px solid var(--dsw-alias-border-l2); }
    .dti-switch-row:first-child { border-top: none; padding-top: 4px; }
    .dti-switch-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .dti-btn { height: 32px; padding: 0 16px; font-size: 13px; font-weight: 500; border-radius: 6px; cursor: pointer;
      color: var(--dsw-alias-brand-primary); background: transparent;
      border: 0.5px solid var(--dsw-alias-brand-primary); }
    .dti-btn:disabled { opacity: 0.5; cursor: not-allowed; }
    .dti-message { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
    .dti-message[data-tone="error"] { color: var(--dsw-alias-state-error-primary); }
    .dti-message[data-tone="success"] { color: var(--dsw-alias-state-success-primary); }
    /* Our card replaces the host's own rows list; leave the target present for aria-controls. */
    [data-plugin-detail="${BUNDLE_NAME}"]:has(.dti-config-card) section[data-plugin-rows] { display: none; }
    .dti-conn-card { border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 10px; padding: 14px 16px; display: flex; flex-direction: column; gap: 12px; }
    .dti-conn-head { display: flex; align-items: center; gap: 8px; }
    .dti-conn-title { font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary); }
    .dti-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--dsw-alias-label-tertiary); flex: none; }
    .dti-dot[data-on="true"] { background: var(--dsw-alias-state-success-primary); }
    .dti-conn-badge { margin-left: auto; font-size: 12px; color: var(--dsw-alias-label-tertiary); }
    .dti-conn-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 10px 16px; }
    .dti-conn-item { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .dti-conn-label { font-size: 11.5px; color: var(--dsw-alias-label-tertiary); }
    .dti-conn-value { font-size: 13px; color: var(--dsw-alias-label-primary); word-break: break-all; }
    .dti-conn-actions { display: flex; gap: 8px; flex-wrap: wrap; }
    .dti-btn-primary { color: var(--dsw-alias-bg-base); background: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); }
    .dti-btn-ghost { color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-border-l2); }
    .dti-conn-form { display: flex; flex-direction: column; gap: 10px; padding-top: 4px; }
    .dti-conn-error { font-size: 12px; line-height: 18px; color: var(--dsw-alias-state-error-primary); }
    .dti-conn-ok { font-size: 12px; line-height: 18px; color: var(--dsw-alias-state-success-primary); }
  `;
    function ensureStyle() {
      if (typeof document === "undefined") return;
      if (document.getElementById(STYLE_ID)) return;
      const style = document.createElement("style");
      style.id = STYLE_ID;
      style.dataset.dtiConfig = "true";
      style.textContent = CSS;
      document.head.appendChild(style);
    }
    function field(label, control, hint) {
      return h(
        "div",
        { className: "dti-field" },
        h("div", { className: "dti-field-label" }, label),
        control,
        hint ? h("p", { className: "dti-field-hint" }, hint) : null
      );
    }
    function switchRow(label, hint, checked, disabled, onChange) {
      return h(
        "div",
        { className: "dti-switch-row" },
        h(
          "div",
          { className: "dti-switch-text" },
          h("div", { className: "dti-field-label" }, label),
          hint ? h("p", { className: "dti-field-hint" }, hint) : null
        ),
        h(Switch, { label, checked, disabled, onChange })
      );
    }
    function connItem(label, value) {
      return h(
        "div",
        { className: "dti-conn-item" },
        h("div", { className: "dti-conn-label" }, label),
        h("div", { className: "dti-conn-value" }, value)
      );
    }
    function input(value, onChange, extra) {
      return h("input", { className: "dti-input", type: "text", value, onChange, ...extra || {} });
    }
    function textInput(value, onChange, disabled) {
      return h("input", { className: "dti-input", type: "text", value, disabled, onChange });
    }
    function numberInput(value, min, max, onChange, disabled) {
      return h("input", { className: "dti-input", type: "number", min, max, value, disabled, onChange });
    }
    function DtiCard(props) {
      ensureStyle();
      const state = props.useDtiCard((snapshot) => snapshot);
      const cfg = state.config || DEFAULTS;
      const [draft, setDraft] = React.useState(cfg);
      const [message, setMessage] = React.useState({ text: "", tone: "plain" });
      const [busy, setBusy] = React.useState(false);
      const [secretText, setSecretText] = React.useState("");
      const [tab, setTab] = React.useState("connect");
      const [connection, setConnection] = React.useState({ status: "loading", data: null, error: "" });
      const [connMode, setConnMode] = React.useState("webhook");
      const [webhookDraft, setWebhookDraft] = React.useState("");
      const [appDraft, setAppDraft] = React.useState({ appId: "", appSecret: "", chatId: "", domain: "feishu" });
      const [connBusy, setConnBusy] = React.useState("");
      const [connMessage, setConnMessage] = React.useState({ text: "", tone: "plain" });
      const loadConnection = async () => {
        setConnection((current) => ({ ...current, status: "loading" }));
        try {
          const data = await feishuApi("/feishu/status");
          setConnection({ status: "ready", data, error: "" });
          if (data && (data.mode === "webhook" || data.mode === "app")) setConnMode(data.mode);
          if (data && data.domain) setAppDraft((current) => ({ ...current, domain: data.domain }));
        } catch (error) {
          setConnection({ status: "error", data: null, error: error && error.message ? error.message : String(error) });
        }
      };
      React.useEffect(() => {
        void loadConnection();
      }, []);
      React.useEffect(() => {
        setDraft(cfg);
      }, [state.config]);
      if (props.view === "summary") return t("card.title");
      if (state.configStatus === "unavailable") {
        return h("div", { className: "dti-message", "data-tone": "error", style: { padding: "16px" } }, t("card.unavailable"));
      }
      const markDirty = () => {
        if (props.edit) props.edit("feishuAppSecret", state.feishuAppSecret?.text || "");
      };
      const set = (key) => (event) => {
        markDirty();
        const target = event.target;
        setDraft({ ...draft, [key]: target.type === "checkbox" ? target.checked : target.value });
      };
      const setBool = (key, value) => {
        markDirty();
        setDraft({ ...draft, [key]: value });
      };
      const disabled = busy || state.saving || state.configWritable === false;
      const channels = Array.isArray(draft.pushChannels) ? draft.pushChannels.join(",") : String(draft.pushChannels || "");
      const saveAll = async () => {
        setBusy(true);
        setMessage({ text: "", tone: "plain" });
        try {
          await props.saveConfig(draft);
          if (secretText.trim()) {
            await props.writeSecret(secretText.trim());
            setSecretText("");
          }
          if (props.discard) await props.discard();
          setMessage({ text: t("card.saved"), tone: "success" });
        } catch (error) {
          setMessage({ text: t("card.saveFailed", { message: error && error.message ? error.message : String(error) }), tone: "error" });
        } finally {
          setBusy(false);
        }
      };
      const setApp = (key) => (event) => setAppDraft({ ...appDraft, [key]: event.target.value });
      const connectionData = connection.data || {};
      const secretConfigured = connectionData.secret && connectionData.secret.configured === true;
      const connect = async (withTest) => {
        const validation = validateConnection(connMode, connMode === "webhook" ? { webhook: webhookDraft } : { appId: appDraft.appId, appSecret: appDraft.appSecret, chatId: appDraft.chatId }, secretConfigured);
        if (validation) {
          setConnMessage({ text: validation, tone: "error" });
          return;
        }
        setConnBusy(withTest ? "test" : "connect");
        setConnMessage({ text: "", tone: "plain" });
        try {
          const body = connMode === "webhook" ? { mode: "webhook", webhook: webhookDraft.trim(), domain: appDraft.domain || "feishu" } : { mode: "app", appId: appDraft.appId.trim(), appSecret: appDraft.appSecret.trim(), chatId: appDraft.chatId.trim(), domain: appDraft.domain || "feishu" };
          const result = await feishuApi("/feishu/connect", { method: "POST", body });
          if (result.ok === false) throw new Error(result.detail || result.code || "connect failed");
          if (withTest) {
            const tested = await feishuApi("/feishu/test", { method: "POST", body: {} });
            setConnMessage({ text: tested.ok ? ct("testSent") : tested.detail || tested.code, tone: tested.ok ? "success" : "error" });
          } else {
            setConnMessage({ text: ct("connectedOk"), tone: "success" });
          }
          setWebhookDraft("");
          setAppDraft((current) => ({ ...current, appSecret: "" }));
          await loadConnection();
        } catch (error) {
          setConnMessage({ text: ct("actionFailed", { message: error && error.message ? error.message : String(error) }), tone: "error" });
        } finally {
          setConnBusy("");
        }
      };
      const runTest = async () => {
        setConnBusy("test");
        setConnMessage({ text: "", tone: "plain" });
        try {
          const result = await feishuApi("/feishu/test", { method: "POST", body: {} });
          setConnMessage({ text: result.ok ? ct("testSent") : result.detail || result.code, tone: result.ok ? "success" : "error" });
          if (result.ok) await loadConnection();
        } catch (error) {
          setConnMessage({ text: ct("actionFailed", { message: error && error.message ? error.message : String(error) }), tone: "error" });
        } finally {
          setConnBusy("");
        }
      };
      const disconnect = async () => {
        if (typeof window !== "undefined" && window.confirm && !window.confirm(ct("confirmDisconnect"))) return;
        setConnBusy("disconnect");
        setConnMessage({ text: "", tone: "plain" });
        try {
          await feishuApi("/feishu/disconnect", { method: "POST", body: {} });
          setConnMessage({ text: ct("disconnectedOk"), tone: "success" });
          await loadConnection();
        } catch (error) {
          setConnMessage({ text: ct("actionFailed", { message: error && error.message ? error.message : String(error) }), tone: "error" });
        } finally {
          setConnBusy("");
        }
      };
      const tabOptions = [
        { value: "connect", label: ct("tabConnect") },
        { value: "push", label: t("card.tabPush") },
        { value: "report", label: t("card.tabReport") },
        { value: "quiet", label: t("card.tabQuiet") }
      ];
      const panel = (value, children) => h("section", {
        id: TABS_ID + "-" + value + "-panel",
        role: "tabpanel",
        "aria-labelledby": TABS_ID + "-" + value,
        className: "dti-config-panel",
        hidden: tab !== value
      }, ...children);
      return h(
        SettingsForm,
        {
          labels: {
            unavailable: t("card.pluginUnavailable"),
            readOnly: t("card.readOnlyNote"),
            saveFailed: t("card.saveFailedRetry"),
            save: t("card.saveShort"),
            saving: t("card.savingShort")
          },
          state,
          onSave: saveAll,
          onDiscard: props.discard
        },
        h(
          "div",
          { className: "dti-config-card" },
          h(
            "div",
            { className: "dti-config-head" },
            h("div", { className: "dti-config-title" }, t("card.heading")),
            h("div", { className: "dti-config-sub" }, t("card.headingHint"))
          ),
          h(SegmentedControl, {
            id: TABS_ID,
            value: tab,
            options: tabOptions,
            label: t("card.tabsLabel"),
            disabled: false,
            onChange: setTab
          }),
          panel("push", [
            switchRow(t("fields.pushEnabled.label"), t("fields.pushEnabled.hint"), draft.pushEnabled !== false, disabled, (value) => setBool("pushEnabled", value)),
            field(t("fields.pushChannels.label"), textInput(channels, (event) => {
              markDirty();
              setDraft({ ...draft, pushChannels: event.target.value.split(",").map((x) => x.trim()).filter(Boolean) });
            }, disabled), t("fields.pushChannels.hint")),
            h(
              "div",
              { className: "dti-grid" },
              field(t("fields.pushTimeoutMs.label"), numberInput(draft.pushTimeoutMs || 1e4, 1e3, 3e4, set("pushTimeoutMs"), disabled), t("fields.pushTimeoutMs.hint")),
              field(t("fields.pushRetryCount.label"), numberInput(draft.pushRetryCount ?? 2, 0, 3, set("pushRetryCount"), disabled), t("fields.pushRetryCount.hint"))
            ),
            switchRow(t("fields.autoPublish.label"), t("fields.autoPublish.hint"), draft.autoPublish !== false, disabled, (value) => setBool("autoPublish", value)),
            switchRow(t("fields.notifyOnFailure.label"), t("fields.notifyOnFailure.hint"), draft.notifyOnFailure !== false, disabled, (value) => setBool("notifyOnFailure", value))
          ]),
          panel("connect", [
            h(
              "div",
              { className: "dti-conn-card" },
              h(
                "div",
                { className: "dti-conn-head" },
                h("span", { className: "dti-dot", "data-on": connectionData.configured === true ? "true" : "false" }),
                h("span", { className: "dti-conn-title" }, ct("statusTitle")),
                h(
                  "span",
                  { className: "dti-conn-badge" },
                  connection.status === "loading" ? ct("statusLoading") : connectionData.configured === true ? ct("connected") : ct("disconnected")
                )
              ),
              connection.status === "error" ? h("div", { className: "dti-conn-error" }, connection.error) : null,
              h(
                "div",
                { className: "dti-conn-grid" },
                connItem(ct("modeLabel"), connMode === "app" ? ct("modeApp") : ct("modeWebhook")),
                connItem(ct("botLabel"), connectionData.botName || "\u2014"),
                connItem(ct("appIdLabel"), connectionData.appId || draft.feishuAppId || "\u2014"),
                connItem(ct("domainLabel"), connectionData.domain || draft.feishuDomain || "feishu"),
                connItem(ct("verifiedAt"), connectionData.verifiedAt || ct("never"))
              ),
              h(
                "div",
                { className: "dti-conn-actions" },
                h(
                  "button",
                  { className: "dti-btn dti-btn-primary", type: "button", disabled: Boolean(connBusy) || disabled, onClick: runTest },
                  connBusy === "test" ? ct("testing") : ct("test")
                ),
                h("button", { className: "dti-btn dti-btn-ghost", type: "button", disabled: Boolean(connBusy) || disabled, onClick: () => {
                  void loadConnection();
                } }, ct("recheck")),
                connectionData.configured === true ? h(
                  "button",
                  { className: "dti-btn dti-btn-ghost", type: "button", disabled: Boolean(connBusy) || disabled, onClick: disconnect },
                  connBusy === "disconnect" ? ct("confirming") : ct("disconnect")
                ) : null
              )
            ),
            h(SegmentedControl, {
              id: "dti-conn-mode",
              value: connMode,
              options: [
                { value: "webhook", label: ct("modeWebhook") },
                { value: "app", label: ct("modeApp") }
              ],
              label: ct("modeLabel"),
              disabled: false,
              onChange: setConnMode
            }),
            connMode === "webhook" ? h(
              "div",
              { className: "dti-conn-form" },
              field(
                ct("webhookTitle"),
                input(webhookDraft, (event) => setWebhookDraft(event.target.value), { placeholder: ct("webhookPlaceholder"), disabled }),
                ct("webhookHint")
              ),
              connectionData.webhookMasked ? h("div", { className: "dti-conn-value" }, connectionData.webhookMasked) : null,
              h(
                "div",
                { className: "dti-conn-actions" },
                h(
                  "button",
                  { className: "dti-btn dti-btn-primary", type: "button", disabled: Boolean(connBusy) || disabled, onClick: () => {
                    void connect(true);
                  } },
                  connBusy === "test" ? ct("testing") : ct("saveTest")
                )
              )
            ) : h(
              "div",
              { className: "dti-conn-form" },
              field(ct("appIdLabel"), input(appDraft.appId, setApp("appId"), { placeholder: ct("appIdPlaceholder"), disabled }), null),
              h(
                "div",
                { className: "dti-field" },
                h(SettingsSecretField, {
                  id: "dti-feishu-secret",
                  label: t("secret.label"),
                  hint: t("secret.hint"),
                  text: appDraft.appSecret,
                  configured: secretConfigured,
                  stateLabel: secretConfigured ? ct("secretConfigured") : ct("secretMissing"),
                  disabled: disabled || connectionData.secret && connectionData.secret.writable === false,
                  onEdit: (value) => {
                    setAppDraft({ ...appDraft, appSecret: value });
                    if (props.edit) props.edit("feishuAppSecret", value);
                  }
                })
              ),
              field("chat_id", input(appDraft.chatId, setApp("chatId"), { placeholder: ct("chatPlaceholder"), disabled }), null),
              field(ct("domainLabel"), h("select", {
                className: "dti-input",
                value: appDraft.domain || "feishu",
                disabled,
                onChange: setApp("domain")
              }, h("option", { value: "feishu" }, "feishu"), h("option", { value: "lark" }, "lark")), null),
              switchRow(t("fields.feishuAtAll.label"), t("fields.feishuAtAll.hint"), draft.feishuAtAll === true, disabled, (value) => setBool("feishuAtAll", value)),
              h(
                "div",
                { className: "dti-conn-actions" },
                h(
                  "button",
                  { className: "dti-btn dti-btn-primary", type: "button", disabled: Boolean(connBusy) || disabled, onClick: () => {
                    void connect(false);
                  } },
                  connBusy === "connect" ? ct("saving") : ct("verifySave")
                )
              )
            ),
            connMessage.text ? h("div", { className: connMessage.tone === "error" ? "dti-conn-error" : "dti-conn-ok" }, connMessage.text) : null
          ]),
          panel("report", [
            h(
              "div",
              { className: "dti-grid" },
              field(t("fields.reportLimit.label"), numberInput(draft.reportLimit || 20, 15, 25, set("reportLimit"), disabled), t("fields.reportLimit.hint")),
              field(t("fields.dedupWindowDays.label"), numberInput(draft.dedupWindowDays || 4, 1, 7, set("dedupWindowDays"), disabled), t("fields.dedupWindowDays.hint"))
            ),
            h(
              "div",
              { className: "dti-grid" },
              field(t("fields.dailySchedule.label"), textInput(draft.dailySchedule || "08:00", set("dailySchedule"), disabled), t("fields.dailySchedule.hint")),
              field(t("fields.weeklySchedule.label"), textInput(draft.weeklySchedule || "MON 09:00", set("weeklySchedule"), disabled), t("fields.weeklySchedule.hint"))
            )
          ]),
          panel("quiet", [
            field(t("fields.quietHoursStart.label"), textInput(draft.quietHoursStart || "22:00", set("quietHoursStart"), disabled), t("fields.quietHoursStart.hint")),
            field(t("fields.quietHoursEnd.label"), textInput(draft.quietHoursEnd || "08:00", set("quietHoursEnd"), disabled), t("fields.quietHoursEnd.hint"))
          ]),
          // SettingsForm's footer is disabled until a registered model field is
          // dirty. Configuration fields are local draft state, so keep one explicit
          // save action that writes the whole draft.
          h(
            "div",
            { className: "dti-config-actions" },
            h("button", { className: "dti-btn dti-btn-primary", type: "button", onClick: saveAll, disabled }, t("card.saveNow"))
          ),
          message.text ? h("div", { className: "dti-message", "data-tone": message.tone }, message.text) : null
        )
      );
    }
    function apply(ctx) {
      ctx.effect(() => ctx.locale.register(LOCALE_NS, { zh: LOCALE_TABLES.zh, en: LOCALE_TABLES.en }), "dti-config: dictionaries");
      ctx.effect(() => {
        const applySnapshot = (snapshot) => {
          const active = String(snapshot?.active || "");
          currentLocale = active === "zh" || active === "en" ? active : "zh";
        };
        try {
          applySnapshot(ctx.locale.getSnapshot());
        } catch {
        }
        ctx.on("locale/change", applySnapshot);
        return () => {
        };
      }, "dti-config: locale sync");
      const form = ctx.configForms.get(ENTRY_ID);
      const status = { ref: "FEISHU_APP_SECRET", configured: false, writable: true };
      const configFields = [
        "pushEnabled",
        "pushChannels",
        "pushTimeoutMs",
        "pushRetryCount",
        "quietHoursStart",
        "quietHoursEnd",
        "feishuWebhook",
        "feishuAppId",
        "feishuAppSecretRef",
        "feishuHomeChatId",
        "feishuDomain",
        "feishuAtAll",
        "reportLimit",
        "dedupWindowDays",
        "autoPublish",
        "notifyOnFailure",
        "dailySchedule",
        "weeklySchedule"
      ].map((field2) => ({ field: field2, write: async () => true }));
      const model = new SettingsFormModel(form, [], [
        ...configFields,
        {
          field: "feishuAppSecret",
          write: async (value) => {
            await ctx.remote.credentials.set(status.ref, value.trim());
            await refresh();
            return true;
          }
        }
      ]);
      const projection = () => {
        const snapshot = form.getSnapshot();
        return {
          ...model.shell(),
          config: snapshot.value || DEFAULTS,
          configStatus: snapshot.status,
          configWritable: snapshot.writable,
          feishuAppSecret: { ...model.field("feishuAppSecret"), configured: status.configured, writable: status.writable }
        };
      };
      const store = model.bind(projection);
      async function refresh() {
        try {
          const response = await ctx.remote.credentials.describe([status.ref]);
          if (response?.ok) {
            const view = response.value?.[status.ref];
            if (view) {
              status.configured = view.configured === true;
              status.writable = view.writable !== false;
            }
          }
        } catch {
        }
        store.set(projection());
      }
      ctx.effect(() => () => model.dispose(), "dti-config: form model");
      ctx.effect(() => ctx.remote.$on("credentials/reference-updated", (ref) => {
        if (ref === status.ref) void refresh();
      }), "dti-config: credential events");
      ctx.effect(() => form.subscribe(() => {
        status.ref = form.getSnapshot().value?.feishuAppSecretRef || "FEISHU_APP_SECRET";
        store.set(projection());
      }), "dti-config: form subscription");
      void refresh();
      ctx.effect(() => ctx.configForms.whileServed(
        [ENTRY_ID],
        () => ctx.slots.inject(
          "plugins.bundle.config",
          () => ctx.slots.register({
            name: "plugins.bundle.config",
            key: BUNDLE_NAME,
            locale: LOCALE_NS,
            inject: () => ({
              hooks: { dtiCard: store },
              ...model.actions(),
              writeSecret: async (value) => {
                await ctx.remote.credentials.set(status.ref, value);
                await refresh();
              },
              saveConfig: async (patch) => {
                for (const [key, value] of Object.entries(patch)) {
                  if (key === "pushChannels") {
                    await form.set(key, Array.isArray(value) ? value : String(value).split(",").map((x) => x.trim()).filter(Boolean));
                  } else if (typeof value === "boolean") {
                    await form.set(key, value);
                  } else if (["pushTimeoutMs", "pushRetryCount", "reportLimit", "dedupWindowDays"].includes(key)) {
                    await form.set(key, Number(value));
                  } else {
                    await form.set(key, String(value || ""));
                  }
                }
              }
            })
          }, DtiCard)
        )
      ), "dti-config: page");
    }
    exports.apply = apply;
    exports.inject = ["slots", "configForms", "remote", "remote.credentials", "locale"];
    return module.exports;
  } });
})();
