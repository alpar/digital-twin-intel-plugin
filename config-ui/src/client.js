window.__ModuleLoader__.load({id: '@dti/digital-twin-intel', factory: require => {
  var module = { exports: {} };
  var exports = module.exports;
  Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
  const React = require('react');
  const h = React.createElement;
  const {
    SettingsForm, SettingsSecretField, SettingsFormModel, SegmentedControl, Switch,
  } = require('@deepseek-ai/dsh-client-ui-primitives');

  const ENTRY_ID = 'dti-config';
  const BUNDLE_NAME = '@dti/digital-twin-intel';
  const LOCALE_NS = 'settings.dti';

  const DEFAULTS = {
    pushEnabled: true,
    pushChannels: ['feishu'],
    pushTimeoutMs: 10000,
    pushRetryCount: 2,
    quietHoursStart: '22:00',
    quietHoursEnd: '08:00',
    feishuWebhook: '',
    feishuAppId: '',
    feishuAppSecretRef: 'FEISHU_APP_SECRET',
    feishuHomeChatId: '',
    feishuDomain: 'feishu',
    feishuAtAll: false,
    reportLimit: 20,
    dedupWindowDays: 4,
    autoPublish: true,
    notifyOnFailure: true,
    dailySchedule: '08:00',
    weeklySchedule: 'MON 09:00'
  };

  // The client bundle cannot import automation/lib/i18n.js (fixed factory), so the
  // lookup lives here too. test/i18n.test.mjs asserts both copies agree.
  const LOCALE_TABLES = {"zh":{"meta":{"locale":"zh","name":"简体中文","title":"数字孪生情报（DTI）","description":"数字孪生 / 物理AI / 世界模型情报插件：多角色编排，产出日报与周期性研究报告。","detail":"plugin-page/README.zh.md"},"card":{"title":"数字孪生情报","unavailable":"dti-config 配置命名空间不可用","save":"保存配置与密钥","saving":"保存中…","saved":"配置已保存","saveFailed":"保存失败：{message}","secretSet":"密钥已写入 DSH credentials","secretFailed":"密钥写入失败：{message}","readOnly":"当前为只读模式，无法修改配置","discard":"放弃修改","pluginUnavailable":"该插件当前未加载，暂时无法配置。","readOnlyNote":"本部署的设置为只读。","saveFailedRetry":"没有保存成功，请再试一次。","saveShort":"保存","saveNow":"保存配置","savingShort":"保存中…","heading":"数字孪生推送配置","headingHint":"分四个分区：连接、推送、报告、安静时段。密钥只写入 DSH credentials，不回显。","tabsLabel":"配置分区","tabPush":"推送","tabFeishu":"飞书","tabReport":"报告","tabQuiet":"安静时段"},"fields":{"pushEnabled":{"label":"启用推送","hint":"关闭后不发送任何报告"},"pushChannels":{"label":"推送通道","hint":"当前仅支持 feishu，逗号分隔"},"pushTimeoutMs":{"label":"推送超时（毫秒）","hint":"1000–30000"},"pushRetryCount":{"label":"重试次数","hint":"0–3"},"quietHoursStart":{"label":"安静时段开始","hint":"HH:mm，该时段内不推送"},"quietHoursEnd":{"label":"安静时段结束","hint":"HH:mm"},"feishuWebhook":{"label":"飞书群机器人 Webhook","hint":"open.feishu.cn/open-apis/bot/v2/hook/ 开头"},
"feishuAppId":{"label":"飞书 App ID","hint":"开放平台应用的 App ID"},"feishuAppSecretRef":{"label":"密钥引用名","hint":"DSH credentials 中的引用名"},"feishuHomeChatId":{"label":"飞书群 ID","hint":"oc_ 开头的 chat_id"},"feishuDomain":{"label":"飞书域名","hint":"feishu 或 lark"},"feishuAtAll":{"label":"推送时 @所有人","hint":"仅在重要告警时建议开启"},"reportLimit":{"label":"日报条数上限","hint":"15–25"},"dedupWindowDays":{"label":"去重窗口天数","hint":"1–7 天"},"autoPublish":{"label":"自动发布","hint":"生成后自动投递"},"notifyOnFailure":{"label":"失败通知","hint":"任务失败时发送提醒"},"dailySchedule":{"label":"日报时间","hint":"HH:mm"},"weeklySchedule":{"label":"周报时间","hint":"WEEKDAY HH:mm"}},"secret":{"label":"飞书 App Secret","hint":"写入 DSH credentials；页面只显示已配置/未配置，不显示明文。","configured":"已配置","notConfigured":"未配置"},"tools":{"templateList":"列出插件内置的数字孪生自动化模板。","templatePreview":"用给定变量渲染一个模板，返回最终任务提示词。","taskCreate":"基于模板创建定时任务，写入本地任务表并由 DTI 调度器执行。","taskList":"列出本地任务表中的定时任务；休眠的模板不会出现在列表里。","secretStatus":"查询飞书 App Secret 是否已配置，只返回配置状态、可写性和掩码。","secretSet":"只写方式写入飞书 App Secret，绝不返回明文。","secretClear":"删除已存储的飞书 App Secret。"},"errors":{"unknownTemplate":"未知模板：{id}","unresolvedVars":"模板变量未解析：{vars}","invalidSecret":"密钥格式非法：长度需 8–256 且不含空白字符","emptyRef":"凭据引用名为空","missingTemplateMeta":"模板 {file} 缺少 id/title/cadence/agentPreset","unsupportedCadence":"不支持的调度周期：{cadence}","upstreamFailed":"{label} 调用失败：{message}"},"params":{"templateId":"模板 id，取自 dti_template_list。","date":"运行日期 YYYY-MM-DD。","runId":"运行 id。","week":"ISO 周标签。","month":"月份 YYYY-MM。","pipelineRoot":"流水线根目录覆盖值。","firstDate":"首次运行日期 YYYY-MM-DD。","firstRunId":"首次运行的运行 id。","cwd":"创建会话使用的工作目录。","active":"true 只看启用任务；false 只看停用任务。","ref":"凭据引用名，默认 FEISHU_APP_SECRET。","secretValue":"明文密钥，写入一次且永不回显。"},"logs":{"taskCreated":"已创建定时任务","taskListed":"已列出定时任务","templateRendered":"已渲染模板","secretWritten":"密钥已写入","secretCleared":"密钥已清除","toolFailed":"工具执行失败"}},"en":{"meta":{"locale":"en","name":"English","title":"Digital Twin Intelligence (DTI)","description":"Digital twin / physical AI / world model intelligence plugin: multi-role orchestration for daily and periodic research.","detail":"plugin-page/README.en.md"},"card":{"title":"Digital Twin Intelligence","unavailable":"dti-config namespace is unavailable","save":"Save settings and secret","saving":"Saving…","saved":"Settings saved","saveFailed":"Save failed: {message}","secretSet":"Secret written to DSH credentials","secretFailed":"Secret write failed: {message}","readOnly":"Read-only mode; settings cannot be changed","discard":"Discard changes","pluginUnavailable":"This plugin is not loaded, so it cannot be configured yet.","readOnlyNote":"Settings are read-only in this deployment.","saveFailedRetry":"The save did not go through; please try again.","saveShort":"Save","saveNow":"Save settings","savingShort":"Saving…","heading":"Digital Twin Push Settings","headingHint":"Four sections: connection, push, report, quiet hours. The secret is written to DSH credentials and never shown.","tabsLabel":"Settings sections","tabPush":"Push","tabFeishu":"Feishu","tabReport":"Report","tabQuiet":"Quiet hours"},"fields":{"pushEnabled":{"label":"Enable push","hint":"When off, no reports are sent"},"pushChannels":{"label":"Push channels","hint":"Only feishu is supported; comma separated"},"pushTimeoutMs":{"label":"Push timeout (ms)","hint":"1000–30000"},"pushRetryCount":{"label":"Retry count","hint":"0–3"},"quietHoursStart":{"label":"Quiet hours start","hint":"HH:mm; no push during this window"},"quietHoursEnd":{"label":"Quiet hours end","hint":"HH:mm"},"feishuWebhook":{"label":"Feishu bot webhook","hint":"Starts with open.feishu.cn/open-apis/bot/v2/hook/"},
"feishuAppId":{"label":"Feishu App ID","hint":"App ID from the open platform"},"feishuAppSecretRef":{"label":"Secret reference","hint":"Reference name in DSH credentials"},"feishuHomeChatId":{"label":"Feishu chat ID","hint":"chat_id starting with oc_"},"feishuDomain":{"label":"Feishu domain","hint":"feishu or lark"},"feishuAtAll":{"label":"Mention everyone","hint":"Enable only for important alerts"},"reportLimit":{"label":"Daily item limit","hint":"15–25"},"dedupWindowDays":{"label":"Dedup window (days)","hint":"1–7 days"},"autoPublish":{"label":"Auto publish","hint":"Deliver automatically after generation"},"notifyOnFailure":{"label":"Failure notification","hint":"Send an alert when a run fails"},"dailySchedule":{"label":"Daily report time","hint":"HH:mm"},"weeklySchedule":{"label":"Weekly report time","hint":"WEEKDAY HH:mm"}},"secret":{"label":"Feishu App Secret","hint":"Written to DSH credentials; the page only shows configured or not, never plaintext.","configured":"Configured","notConfigured":"Not configured"},"tools":{"templateList":"List the digital-twin automation templates bundled with this plugin.","templatePreview":"Render one bundled automation template with variables and return the exact task prompt.","taskCreate":"Create a scheduled automation task from a bundled template, stored in the local task table and run by the DTI scheduler.","taskList":"List tasks in the local task table; hibernated templates do not appear.","secretStatus":"Report whether the Feishu app secret is configured; returns only configured, writable and a mask.","secretSet":"Write-only setter for the Feishu app secret. Never returns the plaintext; only a fixed mask.","secretClear":"Remove the stored Feishu app secret. Returns only configured=false."},"errors":{"unknownTemplate":"unknown template: {id}","unresolvedVars":"unresolved template variables: {vars}","invalidSecret":"invalid secret: length must be 8-256 and contain no whitespace","emptyRef":"credential reference name is empty","missingTemplateMeta":"template {file} is missing id/title/cadence/agentPreset","unsupportedCadence":"unsupported cadence: {cadence}","upstreamFailed":"{label} failed: {message}"},"params":{"templateId":"Template id from dti_template_list.","date":"Run date YYYY-MM-DD.","runId":"Run id.","week":"ISO week label.","month":"Month label YYYY-MM.","pipelineRoot":"Pipeline root override.","firstDate":"First run date YYYY-MM-DD.","firstRunId":"Run id for the first occurrence.","cwd":"Workspace directory for created sessions.","active":"Only active tasks when true; only inactive when false.","ref":"Credential reference name; defaults to FEISHU_APP_SECRET.","secretValue":"Plaintext secret; written once and never returned."},"logs":{"taskCreated":"scheduled task created","taskListed":"scheduled tasks listed","templateRendered":"template rendered","secretWritten":"secret written","secretCleared":"secret cleared","toolFailed":"tool failed"}}};
  // Connection tab copy lives apart from the schema-driven field labels: these
  // strings describe the connection workflow, not a single config field.
  const CONNECT_COPY = {
    zh: {
      tabConnect: '连接', statusTitle: '连接状态', statusLoading: '正在读取连接状态…',
      connected: '已连接', disconnected: '未连接', modeWebhook: '群机器人 Webhook', modeApp: '飞书应用',
      modeLabel: '连接方式', botLabel: '机器人 / 群', appIdLabel: 'App ID', domainLabel: '域名',
      verifiedAt: '最近校验', never: '从未', webhookTitle: '群机器人 Webhook',
      webhookHint: '只显示掩码地址；输入新地址后点「保存并测试」。',
      webhookPlaceholder: 'https://open.feishu.cn/open-apis/bot/v2/hook/…',
      appTitle: '飞书应用', appHint: 'App ID 与 App Secret 用于租户令牌和 IM 发送；密钥只写不回显。',
      appIdPlaceholder: 'cli_xxxxxxxx', chatPlaceholder: 'oc_xxxxxxxx', secretPlaceholder: '输入 App Secret（留空保持不变）',
      saveTest: '保存并测试', verifySave: '验证并保存', test: '发送测试消息', recheck: '重新校验',
      disconnect: '断开连接', testing: '发送中…', saving: '保存中…', confirming: '校验中…',
      confirmDisconnect: '断开后将删除本机保存的凭据，继续？', testSent: '测试消息已发送，请到飞书查看。',
      connectedOk: '连接已保存。', disconnectedOk: '已断开连接。', secretConfigured: '密钥已配置',
      secretMissing: '密钥未配置', invalidWebhook: 'webhook 必须是飞书机器人地址',
      invalidAppId: 'App ID 应形如 cli_xxxxxxxx', invalidSecret: 'App Secret 至少 8 位且不含空白',
      invalidChat: 'chat_id 应以 oc_ 开头', actionFailed: '操作失败：{message}',
    },
    en: {
      tabConnect: 'Connection', statusTitle: 'Connection status', statusLoading: 'Reading connection status…',
      connected: 'Connected', disconnected: 'Not connected', modeWebhook: 'Group bot webhook', modeApp: 'Feishu app',
      modeLabel: 'Mode', botLabel: 'Bot / group', appIdLabel: 'App ID', domainLabel: 'Domain',
      verifiedAt: 'Last verified', never: 'Never', webhookTitle: 'Group bot webhook',
      webhookHint: 'Only the masked address is shown. Enter a new one, then Save and test.',
      webhookPlaceholder: 'https://open.feishu.cn/open-apis/bot/v2/hook/…',
      appTitle: 'Feishu app', appHint: 'App ID and App Secret drive the tenant token and IM send; the secret is write-only.',
      appIdPlaceholder: 'cli_xxxxxxxx', chatPlaceholder: 'oc_xxxxxxxx', secretPlaceholder: 'App Secret (leave blank to keep)',
      saveTest: 'Save and test', verifySave: 'Verify and save', test: 'Send test message', recheck: 'Recheck',
      disconnect: 'Disconnect', testing: 'Sending…', saving: 'Saving…', confirming: 'Verifying…',
      confirmDisconnect: 'Disconnecting deletes the stored credentials on this machine. Continue?',
      testSent: 'Test message sent — check Feishu.', connectedOk: 'Connection saved.',
      disconnectedOk: 'Disconnected.', secretConfigured: 'Secret configured', secretMissing: 'Secret missing',
      invalidWebhook: 'Webhook must be a Feishu bot URL', invalidAppId: 'App ID should look like cli_xxxxxxxx',
      invalidSecret: 'App Secret needs at least 8 characters and no spaces',
      invalidChat: 'chat_id should start with oc_', actionFailed: 'Action failed: {message}',
    },
  };
  function ct(key, vars) {
    const table = CONNECT_COPY[currentLocale] || CONNECT_COPY.zh;
    let text = table[key];
    if (typeof text !== 'string') text = CONNECT_COPY.zh[key];
    if (typeof text !== 'string') return key;
    if (!vars) return text;
    return text.replace(/\{(\w+)\}/g, (whole, name) => (vars[name] === undefined || vars[name] === null ? whole : String(vars[name])));
  }
  const PAGE_ROUTE = '/dti-page';
  async function feishuApi(path, options) {
    const response = await fetch(PAGE_ROUTE + path, {
      method: (options && options.method) || 'GET',
      headers: { accept: 'application/json', ...(options && options.body ? { 'content-type': 'application/json' } : {}) },
      ...(options && options.body ? { body: JSON.stringify(options.body) } : {}),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = new Error(payload.message || payload.detail || payload.reason || payload.error || ('HTTP ' + response.status));
      error.code = payload.error || '';
      throw error;
    }
    return payload;
  }
  function validateQuietHours(start, end) {
    const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;
    const daily = /^([01]\d|2[0-3]):[0-5]\d$/;
    const weekly = /^(MON|TUE|WED|THU|FRI|SAT|SUN) ([01]\d|2[0-3]):[0-5]\d$/;
    if (!HHMM.test(String(start || '')) || !HHMM.test(String(end || ''))) return '时间格式无效，应为 HH:mm';
    if (String(start) === String(end)) return '安静时段起止不能相同';
    if (!daily.test(String(draftTimeGuard.daily || '08:00'))) return '日报时间格式无效，应为 HH:mm';
    if (!weekly.test(String(draftTimeGuard.weekly || 'MON 09:00'))) return '周报时间格式无效，应为 WEEKDAY HH:mm';
    return '';
  }
  // Set by saveAll so the pure validator can also check the two schedule fields.
  const draftTimeGuard = { daily: '08:00', weekly: 'MON 09:00' };
  function validateConnection(mode, values, secretConfigured) {
    if (mode === 'webhook') {
      if (!/^https:\/\/open\.(feishu\.cn|larksuite\.com)\/open-apis\/bot\/v2\/hook\//.test(String(values.webhook || '').trim())) return ct('invalidWebhook');
      return '';
    }
    if (!/^cli_[A-Za-z0-9]+$/.test(String(values.appId || '').trim())) return ct('invalidAppId');
    if (!secretConfigured && !String(values.appSecret || '').trim()) return ct('invalidSecret');
    if (String(values.appSecret || '').trim() && (String(values.appSecret).trim().length < 8 || /\s/.test(String(values.appSecret)))) return ct('invalidSecret');
    if (!/^oc_/.test(String(values.chatId || '').trim())) return ct('invalidChat');
    return '';
  }

  // Active locale, kept in sync with the host locale channel. `props.t` from
  // the host is preferred when the card is rendered; this module-level lookup
  // is the fallback for direct renders and tests.
  let currentLocale = 'zh';
  function digLocale(table, path) {
    let node = table;
    for (const part of String(path).split('.')) {
      if (node == null || typeof node !== 'object') return undefined;
      node = node[part];
    }
    return node;
  }
  function t(key, vars) {
    let text = digLocale(LOCALE_TABLES[currentLocale] || LOCALE_TABLES.zh, key);
    if (typeof text !== 'string') text = digLocale(LOCALE_TABLES.zh, key);
    if (typeof text !== 'string') return key;
    if (!vars) return text;
    return text.replace(/\{(\w+)\}/g, (whole, name) => (vars[name] === undefined || vars[name] === null ? whole : String(vars[name])));
  }

  const TABS_ID = 'dti-config-tabs';
  const STYLE_ID = 'dti-config-style';

  /**
   * Design language copied from CapGen's settings card: 0.5px separators between
   * fields, a 140px auto-fit grid for short numeric fields, and 12px tertiary
   * hints. Hosting it in a <style> tag keeps the JSX readable.
   */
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
    if (typeof document === 'undefined') return;
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.dataset.dtiConfig = 'true';
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  /** One labelled control row: label, control, hint. */
  function field(label, control, hint) {
    return h('div', { className: 'dti-field' },
      h('div', { className: 'dti-field-label' }, label),
      control,
      hint ? h('p', { className: 'dti-field-hint' }, hint) : null
    );
  }

  /** A labelled switch row, matching the host's own switch affordance. */
  function switchRow(label, hint, checked, disabled, onChange) {
    return h('div', { className: 'dti-switch-row' },
      h('div', { className: 'dti-switch-text' },
        h('div', { className: 'dti-field-label' }, label),
        hint ? h('p', { className: 'dti-field-hint' }, hint) : null),
      h(Switch, { label, checked, disabled, onChange })
    );
  }

  /** One read-only fact in the connection status grid. */
  function connItem(label, value) {
    return h('div', { className: 'dti-conn-item' },
      h('div', { className: 'dti-conn-label' }, label),
      h('div', { className: 'dti-conn-value' }, value));
  }

  function input(value, onChange, extra) {
    return h('input', { className: 'dti-input', type: 'text', value: value, onChange, ...(extra || {}) });
  }

  function textInput(value, onChange, disabled) {
    return h('input', { className: 'dti-input', type: 'text', value, disabled, onChange });
  }

  function numberInput(value, min, max, onChange, disabled) {
    return h('input', { className: 'dti-input', type: 'number', min, max, value, disabled, onChange });
  }

  function DtiCard(props) {
    ensureStyle();
    const state = props.useDtiCard(snapshot => snapshot);
    const cfg = state.config || DEFAULTS;
    const [draft, setDraft] = React.useState(cfg);
    const [message, setMessage] = React.useState({ text: '', tone: 'plain' });
    const [busy, setBusy] = React.useState(false);
    const [secretText, setSecretText] = React.useState('');
    const [tab, setTab] = React.useState('connect');
    const [connection, setConnection] = React.useState({ status: 'loading', data: null, error: '' });
    const [connMode, setConnMode] = React.useState('webhook');
    const [webhookDraft, setWebhookDraft] = React.useState('');
    const [appDraft, setAppDraft] = React.useState({ appId: '', appSecret: '', chatId: '', domain: 'feishu' });
    const [connBusy, setConnBusy] = React.useState('');
    const [connMessage, setConnMessage] = React.useState({ text: '', tone: 'plain' });

    const loadConnection = async () => {
      setConnection(current => ({ ...current, status: 'loading' }));
      try {
        const data = await feishuApi('/feishu/status');
        setConnection({ status: 'ready', data, error: '' });
        if (data && (data.mode === 'webhook' || data.mode === 'app')) setConnMode(data.mode);
        if (data && data.domain) setAppDraft(current => ({ ...current, domain: data.domain }));
      } catch (error) {
        setConnection({ status: 'error', data: null, error: error && error.message ? error.message : String(error) });
      }
    };
    React.useEffect(() => { void loadConnection(); }, []);

    React.useEffect(() => { setDraft(cfg); }, [state.config]);
    if (props.view === 'summary') return t('card.title');
    if (state.configStatus === 'unavailable') {
      return h('div', { className: 'dti-message', 'data-tone': 'error', style: { padding: '16px' } }, t('card.unavailable'));
    }

    const markDirty = () => { if (props.edit) props.edit('feishuAppSecret', state.feishuAppSecret?.text || ''); };
    const set = key => event => {
      markDirty();
      const target = event.target;
      setDraft({ ...draft, [key]: target.type === 'checkbox' ? target.checked : target.value });
    };
    const setBool = (key, value) => { markDirty(); setDraft({ ...draft, [key]: value }); };

    const disabled = busy || state.saving || state.configWritable === false;
    const channels = Array.isArray(draft.pushChannels) ? draft.pushChannels.join(',') : String(draft.pushChannels || '');

    const saveAll = async () => {
      draftTimeGuard.daily = draft.dailySchedule || '08:00';
      draftTimeGuard.weekly = draft.weeklySchedule || 'MON 09:00';
      const quietError = validateQuietHours(draft.quietHoursStart || '22:00', draft.quietHoursEnd || '08:00');
      if (quietError) { setMessage({ text: quietError, tone: 'error' }); return; }
      setBusy(true);
      setMessage({ text: '', tone: 'plain' });
      try {
        await props.saveConfig(draft);
        if (secretText.trim()) {
          await props.writeSecret(secretText.trim());
          setSecretText('');
        }
        if (props.discard) await props.discard();
        setMessage({ text: t('card.saved'), tone: 'success' });
      } catch (error) {
        setMessage({ text: t('card.saveFailed', { message: error && error.message ? error.message : String(error) }), tone: 'error' });
      } finally {
        setBusy(false);
      }
    };

    const setApp = key => event => setAppDraft({ ...appDraft, [key]: event.target.value });
    const connectionData = connection.data || {};
    const secretConfigured = connectionData.secret && connectionData.secret.configured === true;

    const connect = async withTest => {
      const validation = validateConnection(connMode, connMode === 'webhook'
        ? { webhook: webhookDraft }
        : { appId: appDraft.appId, appSecret: appDraft.appSecret, chatId: appDraft.chatId }, secretConfigured);
      if (validation) { setConnMessage({ text: validation, tone: 'error' }); return; }
      setConnBusy(withTest ? 'test' : 'connect');
      setConnMessage({ text: '', tone: 'plain' });
      try {
        const body = connMode === 'webhook'
          ? { mode: 'webhook', webhook: webhookDraft.trim(), domain: appDraft.domain || 'feishu' }
          : { mode: 'app', appId: appDraft.appId.trim(), appSecret: appDraft.appSecret.trim(), chatId: appDraft.chatId.trim(), domain: appDraft.domain || 'feishu' };
        const result = await feishuApi('/feishu/connect', { method: 'POST', body });
        if (result.ok === false) throw new Error(result.detail || result.code || 'connect failed');
        if (withTest) {
          const tested = await feishuApi('/feishu/test', { method: 'POST', body: {} });
          setConnMessage({ text: tested.ok ? ct('testSent') : (tested.detail || tested.code), tone: tested.ok ? 'success' : 'error' });
        } else {
          setConnMessage({ text: ct('connectedOk'), tone: 'success' });
        }
        setWebhookDraft('');
        setAppDraft(current => ({ ...current, appSecret: '' }));
        await loadConnection();
      } catch (error) {
        setConnMessage({ text: ct('actionFailed', { message: error && error.message ? error.message : String(error) }), tone: 'error' });
      } finally {
        setConnBusy('');
      }
    };

    const runTest = async () => {
      setConnBusy('test');
      setConnMessage({ text: '', tone: 'plain' });
      try {
        const result = await feishuApi('/feishu/test', { method: 'POST', body: {} });
        setConnMessage({ text: result.ok ? ct('testSent') : (result.detail || result.code), tone: result.ok ? 'success' : 'error' });
        if (result.ok) await loadConnection();
      } catch (error) {
        setConnMessage({ text: ct('actionFailed', { message: error && error.message ? error.message : String(error) }), tone: 'error' });
      } finally {
        setConnBusy('');
      }
    };

    const disconnect = async () => {
      if (typeof window !== 'undefined' && window.confirm && !window.confirm(ct('confirmDisconnect'))) return;
      setConnBusy('disconnect');
      setConnMessage({ text: '', tone: 'plain' });
      try {
        await feishuApi('/feishu/disconnect', { method: 'POST', body: {} });
        setConnMessage({ text: ct('disconnectedOk'), tone: 'success' });
        await loadConnection();
      } catch (error) {
        setConnMessage({ text: ct('actionFailed', { message: error && error.message ? error.message : String(error) }), tone: 'error' });
      } finally {
        setConnBusy('');
      }
    };

    const tabOptions = [
      { value: 'connect', label: ct('tabConnect') },
      { value: 'push', label: t('card.tabPush') },
      { value: 'report', label: t('card.tabReport') },
      { value: 'quiet', label: t('card.tabQuiet') },
    ];
    const panel = (value, children) => h('section', {
      id: TABS_ID + '-' + value + '-panel',
      role: 'tabpanel',
      'aria-labelledby': TABS_ID + '-' + value,
      className: 'dti-config-panel',
      hidden: tab !== value,
    }, ...children);

    return h(SettingsForm, {
      labels: {
        unavailable: t('card.pluginUnavailable'),
        readOnly: t('card.readOnlyNote'),
        saveFailed: t('card.saveFailedRetry'),
        save: t('card.saveShort'),
        saving: t('card.savingShort'),
      },
      state,
      onSave: saveAll,
      onDiscard: props.discard,
    },
      h('div', { className: 'dti-config-card' },
        h('div', { className: 'dti-config-head' },
          h('div', { className: 'dti-config-title' }, t('card.heading')),
          h('div', { className: 'dti-config-sub' }, t('card.headingHint'))),
        h(SegmentedControl, {
          id: TABS_ID,
          value: tab,
          options: tabOptions,
          label: t('card.tabsLabel'),
          disabled: false,
          onChange: setTab,
        }),

        panel('push', [
          switchRow(t('fields.pushEnabled.label'), t('fields.pushEnabled.hint'), draft.pushEnabled !== false, disabled, value => setBool('pushEnabled', value)),
          field(t('fields.pushChannels.label'), textInput(channels, event => {
            markDirty();
            setDraft({ ...draft, pushChannels: event.target.value.split(',').map(x => x.trim()).filter(Boolean) });
          }, disabled), t('fields.pushChannels.hint')),
          h('div', { className: 'dti-grid' },
            field(t('fields.pushTimeoutMs.label'), numberInput(draft.pushTimeoutMs || 10000, 1000, 30000, set('pushTimeoutMs'), disabled), t('fields.pushTimeoutMs.hint')),
            field(t('fields.pushRetryCount.label'), numberInput(draft.pushRetryCount ?? 2, 0, 3, set('pushRetryCount'), disabled), t('fields.pushRetryCount.hint'))),
          switchRow(t('fields.autoPublish.label'), t('fields.autoPublish.hint'), draft.autoPublish !== false, disabled, value => setBool('autoPublish', value)),
          switchRow(t('fields.notifyOnFailure.label'), t('fields.notifyOnFailure.hint'), draft.notifyOnFailure !== false, disabled, value => setBool('notifyOnFailure', value)),
        ]),

        panel('connect', [
          h('div', { className: 'dti-conn-card' },
            h('div', { className: 'dti-conn-head' },
              h('span', { className: 'dti-dot', 'data-on': connectionData.configured === true ? 'true' : 'false' }),
              h('span', { className: 'dti-conn-title' }, ct('statusTitle')),
              h('span', { className: 'dti-conn-badge' },
                connection.status === 'loading' ? ct('statusLoading')
                  : (connectionData.configured === true ? ct('connected') : ct('disconnected')))),
            connection.status === 'error' ? h('div', { className: 'dti-conn-error' }, connection.error) : null,
            h('div', { className: 'dti-conn-grid' },
              connItem(ct('modeLabel'), connMode === 'app' ? ct('modeApp') : ct('modeWebhook')),
              connItem(ct('botLabel'), connectionData.botName || '—'),
              connItem(ct('appIdLabel'), connectionData.appId || draft.feishuAppId || '—'),
              connItem(ct('domainLabel'), connectionData.domain || draft.feishuDomain || 'feishu'),
              connItem(ct('verifiedAt'), connectionData.verifiedAt || ct('never'))),
            h('div', { className: 'dti-conn-actions' },
              h('button', { className: 'dti-btn dti-btn-primary', type: 'button', disabled: Boolean(connBusy) || disabled, onClick: runTest },
                connBusy === 'test' ? ct('testing') : ct('test')),
              h('button', { className: 'dti-btn dti-btn-ghost', type: 'button', disabled: Boolean(connBusy) || disabled, onClick: () => { void loadConnection(); } }, ct('recheck')),
              connectionData.configured === true
                ? h('button', { className: 'dti-btn dti-btn-ghost', type: 'button', disabled: Boolean(connBusy) || disabled, onClick: disconnect },
                    connBusy === 'disconnect' ? ct('confirming') : ct('disconnect'))
                : null)),

          h(SegmentedControl, {
            id: 'dti-conn-mode',
            value: connMode,
            options: [
              { value: 'webhook', label: ct('modeWebhook') },
              { value: 'app', label: ct('modeApp') },
            ],
            label: ct('modeLabel'),
            disabled: false,
            onChange: setConnMode,
          }),

          connMode === 'webhook'
            ? h('div', { className: 'dti-conn-form' },
                field(ct('webhookTitle'), input(webhookDraft, event => setWebhookDraft(event.target.value), { placeholder: ct('webhookPlaceholder'), disabled }),
                  ct('webhookHint')),
                connectionData.webhookMasked ? h('div', { className: 'dti-conn-value' }, connectionData.webhookMasked) : null,
                h('div', { className: 'dti-conn-actions' },
                  h('button', { className: 'dti-btn dti-btn-primary', type: 'button', disabled: Boolean(connBusy) || disabled, onClick: () => { void connect(true); } },
                    connBusy === 'test' ? ct('testing') : ct('saveTest'))))
            : h('div', { className: 'dti-conn-form' },
                field(ct('appIdLabel'), input(appDraft.appId, setApp('appId'), { placeholder: ct('appIdPlaceholder'), disabled }), null),
                h('div', { className: 'dti-field' },
                  h(SettingsSecretField, {
                    id: 'dti-feishu-secret',
                    label: t('secret.label'),
                    hint: t('secret.hint'),
                    text: appDraft.appSecret,
                    configured: secretConfigured,
                    stateLabel: secretConfigured ? ct('secretConfigured') : ct('secretMissing'),
                    disabled: disabled || (connectionData.secret && connectionData.secret.writable === false),
                    onEdit: value => { setAppDraft({ ...appDraft, appSecret: value }); if (props.edit) props.edit('feishuAppSecret', value); },
                  })),
                field('chat_id', input(appDraft.chatId, setApp('chatId'), { placeholder: ct('chatPlaceholder'), disabled }), null),
                field(ct('domainLabel'), h('select', {
                  className: 'dti-input', value: appDraft.domain || 'feishu', disabled, onChange: setApp('domain'),
                }, h('option', { value: 'feishu' }, 'feishu'), h('option', { value: 'lark' }, 'lark')), null),
                switchRow(t('fields.feishuAtAll.label'), t('fields.feishuAtAll.hint'), draft.feishuAtAll === true, disabled, value => setBool('feishuAtAll', value)),
                h('div', { className: 'dti-conn-actions' },
                  h('button', { className: 'dti-btn dti-btn-primary', type: 'button', disabled: Boolean(connBusy) || disabled, onClick: () => { void connect(false); } },
                    connBusy === 'connect' ? ct('saving') : ct('verifySave')))),

          connMessage.text
            ? h('div', { className: connMessage.tone === 'error' ? 'dti-conn-error' : 'dti-conn-ok' }, connMessage.text)
            : null,
        ]),

        panel('report', [
          h('div', { className: 'dti-grid' },
            field(t('fields.reportLimit.label'), numberInput(draft.reportLimit || 20, 15, 25, set('reportLimit'), disabled), t('fields.reportLimit.hint')),
            field(t('fields.dedupWindowDays.label'), numberInput(draft.dedupWindowDays || 4, 1, 7, set('dedupWindowDays'), disabled), t('fields.dedupWindowDays.hint'))),
          h('div', { className: 'dti-grid' },
            field(t('fields.dailySchedule.label'), textInput(draft.dailySchedule || '08:00', set('dailySchedule'), disabled), t('fields.dailySchedule.hint')),
            field(t('fields.weeklySchedule.label'), textInput(draft.weeklySchedule || 'MON 09:00', set('weeklySchedule'), disabled), t('fields.weeklySchedule.hint'))),
        ]),

        panel('quiet', [
          field(t('fields.quietHoursStart.label'), textInput(draft.quietHoursStart || '22:00', set('quietHoursStart'), disabled), t('fields.quietHoursStart.hint')),
          field(t('fields.quietHoursEnd.label'), textInput(draft.quietHoursEnd || '08:00', set('quietHoursEnd'), disabled), t('fields.quietHoursEnd.hint')),
        ]),

        // SettingsForm's footer is disabled until a registered model field is
        // dirty. Configuration fields are local draft state, so keep one explicit
        // save action that writes the whole draft.
        h('div', { className: 'dti-config-actions' },
          h('button', { className: 'dti-btn dti-btn-primary', type: 'button', onClick: saveAll, disabled }, t('card.saveNow'))),
        message.text ? h('div', { className: 'dti-message', 'data-tone': message.tone }, message.text) : null));
  }

  function apply(ctx) {
    // Register the card dictionaries with the host locale channel so labels
    // follow the viewer's language instead of the old hardcoded 'zh'.
    ctx.effect(() => ctx.locale.register(LOCALE_NS, { zh: LOCALE_TABLES.zh, en: LOCALE_TABLES.en }), 'dti-config: dictionaries');
    // Follow the host's active language so the module-level fallback lookup
    // agrees with the injected props.t after a runtime language switch.
    ctx.effect(() => {
      const applySnapshot = snapshot => {
        const active = String(snapshot?.active || '');
        currentLocale = active === 'zh' || active === 'en' ? active : 'zh';
      };
      try { applySnapshot(ctx.locale.getSnapshot()); } catch {}
      ctx.on('locale/change', applySnapshot);
      return () => {};
    }, 'dti-config: locale sync');
    const form = ctx.configForms.get(ENTRY_ID);
    const status = { ref: 'FEISHU_APP_SECRET', configured: false, writable: true };
    const configFields = [
      'pushEnabled', 'pushChannels', 'pushTimeoutMs', 'pushRetryCount',
      'quietHoursStart', 'quietHoursEnd', 'feishuWebhook', 'feishuAppId',
      'feishuAppSecretRef', 'feishuHomeChatId', 'feishuDomain', 'feishuAtAll',
      'reportLimit', 'dedupWindowDays', 'autoPublish', 'notifyOnFailure',
      'dailySchedule', 'weeklySchedule',
    ].map(field => ({ field, write: async () => true }));
    const model = new SettingsFormModel(form, [], [
      ...configFields,
      {
        field: 'feishuAppSecret',
        write: async value => {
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
        feishuAppSecret: { ...model.field('feishuAppSecret'), configured: status.configured, writable: status.writable }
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
      } catch {}
      store.set(projection());
    }
    ctx.effect(() => () => model.dispose(), 'dti-config: form model');
    ctx.effect(() => ctx.remote.$on('credentials/reference-updated', ref => { if (ref === status.ref) void refresh(); }), 'dti-config: credential events');
    ctx.effect(() => form.subscribe(() => {
      status.ref = form.getSnapshot().value?.feishuAppSecretRef || 'FEISHU_APP_SECRET';
      store.set(projection());
    }), 'dti-config: form subscription');
    void refresh();
    ctx.effect(() => ctx.configForms.whileServed([ENTRY_ID], () =>
      ctx.slots.inject('plugins.bundle.config', () =>
        ctx.slots.register({
          name: 'plugins.bundle.config',
          key: BUNDLE_NAME,
          locale: LOCALE_NS,
          inject: () => ({
            hooks: { dtiCard: store },
            ...model.actions(),
            writeSecret: async value => { await ctx.remote.credentials.set(status.ref, value); await refresh(); },
            saveConfig: async patch => {
              for (const [key, value] of Object.entries(patch)) {
                if (key === 'pushChannels') {
                  await form.set(key, Array.isArray(value) ? value : String(value).split(',').map(x => x.trim()).filter(Boolean));
                } else if (typeof value === 'boolean') {
                  await form.set(key, value);
                } else if (['pushTimeoutMs', 'pushRetryCount', 'reportLimit', 'dedupWindowDays'].includes(key)) {
                  await form.set(key, Number(value));
                } else {
                  await form.set(key, String(value || ''));
                }
              }
            }
          })
        }, DtiCard)
      )
    ), 'dti-config: page');
  }
  exports.apply = apply;
  // Exported for the render harness: connection validation is a pure function
  // of the mode and draft, so it can be checked without driving the whole card.
  exports.__test__ = { validateConnection, validateQuietHours, CONNECT_COPY };
  exports.inject = ['slots', 'configForms', 'remote', 'remote.credentials', 'locale'];
  return module.exports;
} });
