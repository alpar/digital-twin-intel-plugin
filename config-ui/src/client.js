window.__ModuleLoader__.load({id: '@alpar/dsh-dti-intel', factory: require => {
  var module = { exports: {} };
  var exports = module.exports;
  Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
  const React = require('react');
  const h = React.createElement;
  const {
    SettingsForm, SettingsFormModel, SegmentedControl, Switch,
  } = require('@deepseek-ai/dsh-client-ui-primitives');
  const ENTRY_ID = 'dti-config';
  const BUNDLE_NAME = '@alpar/dsh-dti-intel';
  const LOCALE_NS = 'settings.dti';
  // The Feishu IM plugin that actually delivers pushes via its app mode.
  const FEISHU_IM_PACKAGE = 'dsh-plugin-feishu-im';
  const FEISHU_IM_REPO = 'https://github.com/drliuhuan/dsh-plugin-feishu-im#readme';

  const DEFAULTS = { pushEnabled: true, feishuHomeChatId: '' };

  // The client bundle cannot import automation/lib/i18n.js (fixed factory), so
  // the lookup lives here too. test/i18n.test.mjs asserts both copies agree.
  const LOCALE_TABLES = {"zh":{"meta":{"locale":"zh","name":"简体中文","title":"DTi 情报站","description":"通用情报站：多角色编排，产出日报与周期性研究报告。","detail":"plugin-page/README.zh.md"},"card":{"title":"DTi 情报站","unavailable":"dti-config 配置命名空间不可用","saving":"保存中…","saved":"配置已保存","saveFailed":"保存失败：{message}","readOnly":"当前为只读模式，无法修改配置","discard":"放弃修改","pluginUnavailable":"该插件当前未加载，暂时无法配置。","readOnlyNote":"本部署的设置为只读。","saveFailedRetry":"没有保存成功，请再试一次。","saveShort":"保存","savingShort":"保存中…","heading":"DTi 推送配置","headingHint":"推送总开关作为所有任务推送的前置开关：关闭后任何任务都不推送飞书。","tabsLabel":"配置分区","tabPush":"推送","componentsTitle":"包含的组件","componentsHint":"组件清单由 DSH 绘制，显示在下方。"},"fields":{"pushEnabled":{"label":"启用推送","hint":"总开关；关闭后所有任务都不推送飞书"},"feishuHomeChatId":{"label":"飞书群 ID","hint":"oc_ 开头的 chat_id；留空用 feishu-im 插件默认群"}},"tools":{"templateList":"列出插件内置的自动化模板。","templatePreview":"用给定变量渲染一个模板，返回最终任务提示词。","taskCreate":"基于模板创建定时任务，写入本地任务表并由 DTI 调度器执行。","taskList":"列出本地任务表中的定时任务；休眠的模板不会出现在列表里。","secretStatus":"查询飞书 App Secret 是否已配置，只返回配置状态、可写性和掩码。","secretSet":"只写方式写入飞书 App Secret，绝不返回明文。","secretClear":"删除已存储的飞书 App Secret。"},"errors":{"unknownTemplate":"未知模板：{id}","unresolvedVars":"模板变量未解析：{vars}","invalidSecret":"密钥格式非法：长度需 8–256 且不含空白字符","emptyRef":"凭据引用名为空","missingTemplateMeta":"模板 {file} 缺少 id/title/cadence/agentPreset","unsupportedCadence":"不支持的调度周期：{cadence}","upstreamFailed":"{label} 调用失败：{message}"},"params":{"templateId":"模板 id，取自 dti_template_list。","date":"运行日期 YYYY-MM-DD。","runId":"运行 id。","week":"ISO 周标签。","month":"月份 YYYY-MM。","pipelineRoot":"流水线根目录覆盖值。","firstDate":"首次运行日期 YYYY-MM-DD。","firstRunId":"首次运行的运行 id。","cwd":"创建会话使用的工作目录。","active":"true 只看启用任务；false 只看停用任务。","ref":"凭据引用名，默认 FEISHU_APP_SECRET。","secretValue":"明文密钥，写入一次且永不回显。"},"logs":{"taskCreated":"已创建定时任务","taskListed":"已列出定时任务","templateRendered":"已渲染模板","secretWritten":"密钥已写入","secretCleared":"密钥已清除","toolFailed":"工具执行失败"}},"en":{"meta":{"locale":"en","name":"English","title":"DTi Intelligence","description":"A general intelligence station: multi-role orchestration for daily and periodic research reports.","detail":"plugin-page/README.en.md"},"card":{"title":"DTi Intelligence","unavailable":"dti-config namespace is unavailable","saving":"Saving…","saved":"Settings saved","saveFailed":"Save failed: {message}","readOnly":"Read-only mode; settings cannot be changed","discard":"Discard changes","pluginUnavailable":"This plugin is not loaded, so it cannot be configured yet.","readOnlyNote":"Settings are read-only in this deployment.","saveFailedRetry":"The save did not go through; please try again.","saveShort":"Save","savingShort":"Saving…","heading":"DTi Push Settings","headingHint":"The push gate is the master switch for every task: when off, no task pushes to Feishu.","tabsLabel":"Settings sections","tabPush":"Push","componentsTitle":"Components","componentsHint":"The component list is drawn by DSH and appears below."},"fields":{"pushEnabled":{"label":"Enable push","hint":"Master switch; when off, no task pushes to Feishu"},"feishuHomeChatId":{"label":"Feishu chat ID","hint":"chat_id starting with oc_; blank uses the feishu-im default chat"}},"tools":{"templateList":"List the automation templates bundled with this plugin.","templatePreview":"Render one bundled automation template with variables and return the exact task prompt.","taskCreate":"Create a scheduled automation task from a bundled template, stored in the local task table and run by the DTI scheduler.","taskList":"List tasks in the local task table; hibernated templates do not appear.","secretStatus":"Report whether the Feishu app secret is configured; returns only configured, writable and a mask.","secretSet":"Write-only setter for the Feishu app secret. Never returns the plaintext; only a fixed mask.","secretClear":"Remove the stored Feishu app secret. Returns only configured=false."},"errors":{"unknownTemplate":"unknown template: {id}","unresolvedVars":"unresolved template variables: {vars}","invalidSecret":"invalid secret: length must be 8-256 and contain no whitespace","emptyRef":"credential reference name is empty","missingTemplateMeta":"template {file} is missing id/title/cadence/agentPreset","unsupportedCadence":"unsupported cadence: {cadence}","upstreamFailed":"{label} failed: {message}"},"params":{"templateId":"Template id from dti_template_list.","date":"Run date YYYY-MM-DD.","runId":"Run id.","week":"ISO week label.","month":"Month label YYYY-MM.","pipelineRoot":"Pipeline root override.","firstDate":"First run date YYYY-MM-DD.","firstRunId":"Run id for the first occurrence.","cwd":"Workspace directory for created sessions.","active":"Only active tasks when true; only inactive when false.","ref":"Credential reference name; defaults to FEISHU_APP_SECRET.","secretValue":"Plaintext secret; written once and never returned."},"logs":{"taskCreated":"scheduled task created","taskListed":"scheduled tasks listed","templateRendered":"template rendered","secretWritten":"secret written","secretCleared":"secret cleared","toolFailed":"tool failed"}}};

  // Connection tab copy lives apart from the schema-driven field labels: these
  // strings describe the plugin-detection workflow, not a config field.
  const CONNECT_COPY = {
    zh: {
      tabPush: '推送',
      chatIdLabel: '飞书群 ID', chatIdHint: '飞书推送发送到的群，oc_ 开头。留空则用 feishu-im 插件默认绑定的群。',
      pluginTitle: '飞书推送依赖', pluginInstalled: '已检测到 dsh-plugin-feishu-im', pluginMissing: '未检测到 dsh-plugin-feishu-im',
      pluginInstalledHint: '飞书 IM 插件已安装，推送通过它发送。群 ID 在 feishu-im 插件里绑定。',
      pluginMissingHint: '飞书推送依赖 dsh-plugin-feishu-im 插件。请先安装并重启 DSH，再回来查看状态。',
      pluginInstallDocs: '查看安装说明', pluginRecheck: '重新检测', pluginChecking: '检测中…',
    },
    en: {
      tabPush: 'Push',
      chatIdLabel: 'Feishu chat ID', chatIdHint: 'The chat that receives Feishu pushes, starting with oc_. Leave blank to use the feishu-im plugin default chat.',
      pluginTitle: 'Feishu push dependency', pluginInstalled: 'dsh-plugin-feishu-im detected', pluginMissing: 'dsh-plugin-feishu-im not detected',
      pluginInstalledHint: 'The Feishu IM plugin is installed. Push is delivered through it; the chat is bound in the feishu-im plugin.',
      pluginMissingHint: 'Feishu push depends on dsh-plugin-feishu-im. Install it and restart DSH, then check again.',
      pluginInstallDocs: 'Installation guide', pluginRecheck: 'Recheck', pluginChecking: 'Checking…',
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

  const CSS = `
    .dti-config-card { display: flex; flex-direction: column; gap: 12px; }
    .dti-config-head { display: flex; flex-direction: column; gap: 4px; }
    .dti-config-title { color: var(--dsw-alias-label-primary); font-size: 14px; font-weight: 600; line-height: 22px; }
    .dti-config-sub { color: var(--dsw-alias-label-tertiary); font-size: 12px; line-height: 18px; }
    .dti-config-panel { display: flex; flex-direction: column; gap: 12px; }
    /* The host's component rows are the "components" tab: hidden on any other
       tab, and left to the host (drawn below the card) while that tab is active. */
    [data-plugin-detail]:has(.dti-config-card:not([data-dti-config-tab="components"])) section[data-plugin-rows] { display: none; }
    .dti-config-panel[data-dti-config-panel="components"] { margin-bottom: -20px; }
    .dti-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
    .dti-field { display: flex; flex-direction: column; gap: 4px; }
    .dti-field-label { color: var(--dsw-alias-label-primary); font-size: 12.5px; line-height: 20px; }
    .dti-field-hint { margin: 0; color: var(--dsw-alias-label-tertiary); font-size: 11.5px; line-height: 17px; }
    .dti-input { height: 30px; padding: 0 8px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 6px;
      background: var(--dsw-alias-bg-body); color: var(--dsw-alias-label-primary); font-size: 12.5px; outline: none; }
    .dti-input:focus { border-color: var(--dsw-alias-border-focus); }
    .dti-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 8px; }
    .dti-switch-row { display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 10px 0; border-bottom: 0.5px solid var(--dsw-alias-border-l2); }
    .dti-switch-text { display: flex; flex-direction: column; gap: 2px; }
    .dti-btn { display: inline-flex; align-items: center; justify-content: center; height: 28px; padding: 0 10px;
      border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 6px; background: var(--dsw-alias-bg-module-platform);
      color: var(--dsw-alias-label-primary); font-size: 12px; text-decoration: none; cursor: pointer; }
    .dti-btn:disabled { opacity: 0.5; cursor: default; }
    .dti-message { font-size: 12px; line-height: 18px; }
    .dti-message[data-tone="error"] { color: var(--dsw-alias-state-error-primary); }
    .dti-conn-card { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px;
      border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 8px; background: var(--dsw-alias-bg-module-platform); }
    .dti-conn-head { display: flex; align-items: center; gap: 8px; }
    .dti-conn-title { color: var(--dsw-alias-label-primary); font-size: 13px; font-weight: 500; line-height: 20px; }
    .dti-dot { width: 8px; height: 8px; flex: none; border-radius: 50%; background: var(--dsw-alias-label-tertiary); }
    .dti-dot[data-on="true"] { background: var(--dsw-alias-state-success-primary); }
    .dti-conn-badge { display: inline-flex; align-items: center; height: 20px; padding: 0 8px; margin-left: auto;
      border-radius: 999px; background: var(--dsw-alias-bg-module-platform); color: var(--dsw-alias-label-secondary);
      font-size: 11px; line-height: 16px; }
    .dti-conn-actions { display: flex; flex-wrap: wrap; gap: 8px; }
    .dti-section-head { margin: 10px 0 0; color: var(--dsw-alias-label-secondary); font-size: 12px; font-weight: 500; line-height: 18px; }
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

  function field(label, control, hint, htmlFor) {
    return h('div', { className: 'dti-field' },
      htmlFor
        ? h('label', { className: 'dti-field-label', htmlFor }, label)
        : h('div', { className: 'dti-field-label' }, label),
      control,
      hint ? h('p', { className: 'dti-field-hint' }, hint) : null
    );
  }

  function switchRow(label, hint, checked, disabled, onChange) {
    return h('div', { className: 'dti-switch-row' },
      h('div', { className: 'dti-switch-text' },
        h('div', { className: 'dti-field-label' }, label),
        hint ? h('p', { className: 'dti-field-hint' }, hint) : null),
      h(Switch, { label, checked, disabled, onChange })
    );
  }

  function textInput(id, value, onStage, onCommit, disabled, extra) {
    return h('input', {
      id, className: 'dti-input', type: 'text', defaultValue: value, disabled,
      onChange: event => onStage(event.target.value),
      onBlur: event => onCommit(event.target.value, event.target),
      ...(extra || {}),
    });
  }

  function validatePreference(key, raw) {
    return { ok: true, value: String(raw) };
  }

  function coercePreference(key, raw) {
    if (key === 'pushEnabled') return raw === true || raw === 'true';
    if (raw === 'true') return true;
    if (raw === 'false') return false;
    return String(raw ?? '');
  }

  function DtiCard(props) {
    ensureStyle();
    const state = props.useDtiCard(snapshot => snapshot);
    const cfg = state.config || DEFAULTS;
    const [message, setMessage] = React.useState({ text: '', tone: 'plain' });
    const [tab, setTab] = React.useState('push');
    const [pluginState, setPluginState] = React.useState({ status: 'loading', installed: false });

    const checkPlugin = async () => {
      setPluginState(current => ({ ...current, status: 'loading' }));
      try {
        const installed = await props.checkPlugin();
        setPluginState({ status: 'ready', installed: installed === true });
      } catch {
        setPluginState({ status: 'ready', installed: false });
      }
    };
    React.useEffect(() => { void checkPlugin(); }, [props.checkPlugin]);
    const [pushOn, setPushOn] = React.useState(cfg.pushEnabled !== false);
    const [pushSaving, setPushSaving] = React.useState(false);
    const [rowCount, setRowCount] = React.useState(null);
    const pushTimer = React.useRef(null);
    React.useEffect(() => { setPushOn(cfg.pushEnabled !== false); }, [cfg.pushEnabled]);
    React.useEffect(() => { let alive = true; void (async () => { try { const count = await props.bundleRowCount(); if (alive) setRowCount(typeof count === 'number' ? count : null); } catch { if (alive) setRowCount(null); } })(); return () => { alive = false; }; }, [props.bundleRowCount]);
    React.useEffect(() => () => { if (pushTimer.current) clearTimeout(pushTimer.current); }, []);

    if (props.view === 'summary') return t('card.title');

    const readOnly = state.configWritable === false;
    const disabled = readOnly;
    const stageField = (key, raw) => {
      if (disabled || !props.edit) return;
      props.edit(key, String(raw));
    };
    const commitField = (key, raw, input) => {
      if (disabled || !props.edit) return;
      const checked = validatePreference(key, raw);
      setMessage({ text: '', tone: 'plain' });
      props.edit(key, checked.value);
    };
    // The push gate writes straight to the Host and auto-saves after a short
    // pause, so one click takes effect without a separate Save press.
    const onTogglePush = value => {
      if (disabled) return;
      setPushOn(value);
      setMessage({ text: '', tone: 'plain' });
      if (pushTimer.current) clearTimeout(pushTimer.current);
      pushTimer.current = setTimeout(async () => {
        setPushSaving(true);
        try {
          await props.saveConfig({ pushEnabled: value });
          setMessage({ text: t('card.saved'), tone: 'plain' });
        } catch (error) {
          setPushOn(!value);
          setMessage({ text: t('card.saveFailed', { message: String((error && error.message) || error) }), tone: 'error' });
        } finally {
          setPushSaving(false);
        }
      }, 1200);
    };
    const reloadRowCount = async () => {
      try { const count = await props.bundleRowCount(); setRowCount(typeof count === 'number' ? count : null); } catch { /* retry on next switch */ }
    };

    const withCount = (label, count) => Number.isInteger(count) ? label + ' ' + count : label;
    const tabOptions = [
      { value: 'push', label: ct('tabPush') },
      { value: 'components', label: withCount(t('card.componentsTitle'), rowCount) },
    ];
    const panel = (value, children) => h('section', {
      id: TABS_ID + '-' + value + '-panel',
      role: 'tabpanel',
      'aria-labelledby': TABS_ID + '-' + value,
      className: 'dti-config-panel',
      'data-dti-config-panel': value,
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
      onSave: props.save,
      onDiscard: props.discard,
    },
      h('div', { className: 'dti-config-card', 'data-dti-config-tab': tab },
        h('div', { className: 'dti-config-head' },
          h('div', { className: 'dti-config-title' }, t('card.heading')),
          h('div', { className: 'dti-config-sub' }, t('card.headingHint'))),
        h(SegmentedControl, {
          id: TABS_ID,
          value: tab,
          options: tabOptions,
          label: t('card.tabsLabel'),
          disabled: false,
          onChange: next => { setTab(next); if (next === 'components') void reloadRowCount(); },
        }),

        panel('push', [
          switchRow(t('fields.pushEnabled.label'), t('fields.pushEnabled.hint'), pushOn, disabled || pushSaving, onTogglePush),
          h('div', { className: 'dti-conn-card' },
            h('div', { className: 'dti-conn-head' },
              h('span', { className: 'dti-dot', 'data-on': pluginState.installed ? 'true' : 'false' }),
              h('span', { className: 'dti-conn-title' }, ct('pluginTitle')),
              h('span', { className: 'dti-conn-badge' },
                pluginState.status === 'loading' ? ct('pluginChecking')
                  : (pluginState.installed ? ct('pluginInstalled') : ct('pluginMissing')))),
            h('p', { className: 'dti-field-hint' },
              pluginState.status === 'loading' ? ct('pluginChecking')
                : (pluginState.installed ? ct('pluginInstalledHint') : ct('pluginMissingHint'))),
            h('div', { className: 'dti-conn-actions' },
              h('button', { className: 'dti-btn', type: 'button', disabled: pluginState.status === 'loading', onClick: () => { void checkPlugin(); } }, ct('pluginRecheck')),
              h('a', {
                className: 'dti-btn',
                href: FEISHU_IM_REPO,
                target: '_blank',
                rel: 'noopener noreferrer',
              }, ct('pluginInstallDocs')))),

          h('div', { className: 'dti-grid' },
            field(ct('chatIdLabel'), textInput('dti-conn-chatId', cfg.feishuHomeChatId || '', v => stageField('feishuHomeChatId', v), (v, el) => commitField('feishuHomeChatId', v, el), disabled), ct('chatIdHint'), 'dti-conn-chatId')),
        ]),
        panel('components', [
          h('span', { className: 'dti-sr-only' }, t('card.componentsHint')),
        ]),
        message.text ? h('div', { className: 'dti-message', 'data-tone': message.tone }, message.text) : null));
  }

  function apply(ctx) {
    ctx.effect(() => ctx.locale.register(LOCALE_NS, { zh: LOCALE_TABLES.zh, en: LOCALE_TABLES.en }), 'dti-config: dictionaries');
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
    const configFields = ['pushEnabled', 'feishuHomeChatId'].map(field => ({
      field,
      write: async (text) => {
        const checked = validatePreference(field, String(text).trim());
        await form.set(field, coercePreference(field, checked.value));
        return true;
      },
    }));
    const model = new SettingsFormModel(form, [], configFields);
    const projection = () => {
      const snapshot = form.getSnapshot();
      return {
        ...model.shell(),
        config: { ...DEFAULTS, ...(snapshot.value || {}) },
        configStatus: snapshot.status,
        configWritable: snapshot.writable !== false,
      };
    };
    const store = model.bind(projection);
    ctx.effect(() => () => model.dispose(), 'dti-config: form model');
    ctx.effect(() => form.subscribe(() => { store.set(projection()); }), 'dti-config: form subscription');
    store.set(projection());

    const checkPlugin = async () => {
      const pm = ctx.remote && ctx.remote.pluginManager;
      if (!pm || typeof pm.listBundles !== 'function') return false;
      try {
        const answer = await pm.listBundles();
        const bundles = answer && answer.ok === true ? (answer.value || []) : [];
        return bundles.some(b => b && b.name === FEISHU_IM_PACKAGE);
      } catch {
        return false;
      }
    };
    const readBundleRowCount = async () => {
      const pm = ctx.remote && ctx.remote.pluginManager;
      if (!pm || typeof pm.listBundles !== 'function') return null;
      try {
        const answer = await pm.listBundles();
        const bundles = answer && answer.ok === true ? (answer.value || []) : [];
        const bundle = bundles.find(b => b && b.name === BUNDLE_NAME);
        return bundle && Array.isArray(bundle.rows) ? bundle.rows.length : null;
      } catch {
        return null;
      }
    };
    ctx.effect(() => ctx.remote.$on('plugin-manager/changed', () => { void checkPlugin(); }), 'dti-config: plugin install events');

    ctx.effect(() => ctx.configForms.whileServed([ENTRY_ID], () =>
      ctx.slots.inject('plugins.bundle.config', () =>
        ctx.slots.register({
          name: 'plugins.bundle.config',
          key: BUNDLE_NAME,
          locale: LOCALE_NS,
          inject: () => ({
            hooks: { dtiCard: store },
            ...model.actions(),
            checkPlugin,
            bundleRowCount: readBundleRowCount,
            saveConfig: async patch => {
              for (const [key, value] of Object.entries(patch)) {
                await form.set(key, coercePreference(key, value));
              }
            }
          })
        }, DtiCard)
      )
    ), 'dti-config: page');
  }
  exports.apply = apply;
  exports.__test__ = { CONNECT_COPY };
  exports.inject = ['slots', 'configForms', 'remote', 'remote.pluginManager', 'locale'];
  return module.exports;
} });
