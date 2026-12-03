window.__ModuleLoader__.load({id: '@dti/digital-twin-intel', factory: require => {
  var module = { exports: {} };
  var exports = module.exports;
  Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
  const React = require('react');
  const h = React.createElement;
  const { SettingsForm, SettingsSecretField, SettingsFormModel, SegmentedControl } = require('@deepseek-ai/dsh-client-ui-primitives');
  // The client bundle cannot import automation/lib/i18n.js (fixed factory), so the
  // lookup lives here too. test/i18n.test.mjs asserts both copies agree.
  const LOCALE_TABLES = {"zh":{"meta":{"locale":"zh","name":"简体中文"},"card":{"title":"数字孪生推送配置","unavailable":"dti-config 配置命名空间不可用","save":"保存配置与密钥","saving":"保存中…","saved":"配置已保存","saveFailed":"保存失败：{message}","secretSet":"密钥已写入 DSH credentials","secretFailed":"密钥写入失败：{message}","readOnly":"当前为只读模式，无法修改配置","discard":"放弃修改","pluginUnavailable":"该插件当前未加载，暂时无法配置。","readOnlyNote":"本部署的设置为只读。","saveFailedRetry":"没有保存成功，请再试一次。","saveShort":"保存","savingShort":"保存中…","heading":"数字孪生推送配置","headingHint":"分四个分区：推送、飞书、报告、安静时段。密钥只写入 DSH credentials，不回显。","tabsLabel":"配置分区","tabPush":"推送","tabFeishu":"飞书","tabReport":"报告","tabQuiet":"安静时段"},"fields":{"pushEnabled":{"label":"启用推送","hint":"关闭后不发送任何报告"},"pushChannels":{"label":"推送通道","hint":"当前仅支持 feishu，逗号分隔"},"pushTimeoutMs":{"label":"推送超时（毫秒）","hint":"1000–30000"},"pushRetryCount":{"label":"重试次数","hint":"0–3"},"quietHoursStart":{"label":"安静时段开始","hint":"HH:mm，该时段内不推送"},"quietHoursEnd":{"label":"安静时段结束","hint":"HH:mm"},"feishuAppId":{"label":"飞书 App ID","hint":"开放平台应用的 App ID"},"feishuAppSecretRef":{"label":"密钥引用名","hint":"DSH credentials 中的引用名"},"feishuHomeChatId":{"label":"飞书群 ID","hint":"oc_ 开头的 chat_id"},"feishuDomain":{"label":"飞书域名","hint":"feishu 或 lark"},"feishuAtAll":{"label":"推送时 @所有人","hint":"仅在重要告警时建议开启"},"reportLimit":{"label":"日报条数上限","hint":"15–25"},"dedupWindowDays":{"label":"去重窗口天数","hint":"1–7 天"},"autoPublish":{"label":"自动发布","hint":"生成后自动投递"},"notifyOnFailure":{"label":"失败通知","hint":"任务失败时发送提醒"},"dailySchedule":{"label":"日报时间","hint":"HH:mm"},"weeklySchedule":{"label":"周报时间","hint":"WEEKDAY HH:mm"}},"secret":{"label":"飞书 App Secret","hint":"写入 DSH credentials；页面只显示已配置/未配置，不显示明文。","configured":"已配置","notConfigured":"未配置"},"tools":{"templateList":"列出插件内置的数字孪生自动化模板。","templatePreview":"用给定变量渲染一个模板，返回最终任务提示词。","taskCreate":"基于模板创建定时任务，使用宿主 schedule 服务。","taskList":"列出本插件创建的定时任务（标题以 [DTI] 开头）。","secretStatus":"查询飞书 App Secret 是否已配置，只返回配置状态、可写性和掩码。","secretSet":"只写方式写入飞书 App Secret，绝不返回明文。","secretClear":"删除已存储的飞书 App Secret。"},"errors":{"unknownTemplate":"未知模板：{id}","unresolvedVars":"模板变量未解析：{vars}","invalidSecret":"密钥格式非法：长度需 8–256 且不含空白字符","emptyRef":"凭据引用名为空","missingTemplateMeta":"模板 {file} 缺少 id/title/cadence/agentPreset","unsupportedCadence":"不支持的调度周期：{cadence}","upstreamFailed":"{label} 调用失败：{message}"},"params":{"templateId":"模板 id，取自 dti_template_list。","date":"运行日期 YYYY-MM-DD。","runId":"运行 id。","week":"ISO 周标签。","month":"月份 YYYY-MM。","pipelineRoot":"流水线根目录覆盖值。","firstDate":"首次运行日期 YYYY-MM-DD。","firstRunId":"首次运行的运行 id。","cwd":"创建会话使用的工作目录。","active":"true 只看启用任务；false 只看停用任务。","ref":"凭据引用名，默认 FEISHU_APP_SECRET。","secretValue":"明文密钥，写入一次且永不回显。"},"logs":{"taskCreated":"已创建定时任务","taskListed":"已列出定时任务","templateRendered":"已渲染模板","secretWritten":"密钥已写入","secretCleared":"密钥已清除","toolFailed":"工具执行失败"}},"en":{"meta":{"locale":"en","name":"English"},"card":{"title":"Digital Twin Push Settings","unavailable":"dti-config namespace is unavailable","save":"Save settings and secret","saving":"Saving…","saved":"Settings saved","saveFailed":"Save failed: {message}","secretSet":"Secret written to DSH credentials","secretFailed":"Secret write failed: {message}","readOnly":"Read-only mode; settings cannot be changed","discard":"Discard changes","pluginUnavailable":"This plugin is not loaded, so it cannot be configured yet.","readOnlyNote":"Settings are read-only in this deployment.","saveFailedRetry":"The save did not go through; please try again.","saveShort":"Save","savingShort":"Saving…","heading":"Digital Twin Push Settings","headingHint":"Four sections: push, Feishu, report, quiet hours. The secret is written to DSH credentials and never shown.","tabsLabel":"Settings sections","tabPush":"Push","tabFeishu":"Feishu","tabReport":"Report","tabQuiet":"Quiet hours"},"fields":{"pushEnabled":{"label":"Enable push","hint":"When off, no reports are sent"},"pushChannels":{"label":"Push channels","hint":"Only feishu is supported; comma separated"},"pushTimeoutMs":{"label":"Push timeout (ms)","hint":"1000–30000"},"pushRetryCount":{"label":"Retry count","hint":"0–3"},"quietHoursStart":{"label":"Quiet hours start","hint":"HH:mm; no push during this window"},"quietHoursEnd":{"label":"Quiet hours end","hint":"HH:mm"},"feishuAppId":{"label":"Feishu App ID","hint":"App ID from the open platform"},"feishuAppSecretRef":{"label":"Secret reference","hint":"Reference name in DSH credentials"},"feishuHomeChatId":{"label":"Feishu chat ID","hint":"chat_id starting with oc_"},"feishuDomain":{"label":"Feishu domain","hint":"feishu or lark"},"feishuAtAll":{"label":"Mention everyone","hint":"Enable only for important alerts"},"reportLimit":{"label":"Daily item limit","hint":"15–25"},"dedupWindowDays":{"label":"Dedup window (days)","hint":"1–7 days"},"autoPublish":{"label":"Auto publish","hint":"Deliver automatically after generation"},"notifyOnFailure":{"label":"Failure notification","hint":"Send an alert when a run fails"},"dailySchedule":{"label":"Daily report time","hint":"HH:mm"},"weeklySchedule":{"label":"Weekly report time","hint":"WEEKDAY HH:mm"}},"secret":{"label":"Feishu App Secret","hint":"Written to DSH credentials; the page only shows configured or not, never plaintext.","configured":"Configured","notConfigured":"Not configured"},"tools":{"templateList":"List the digital-twin automation templates bundled with this plugin.","templatePreview":"Render one bundled automation template with variables and return the exact task prompt.","taskCreate":"Create a scheduled automation task from a bundled template. Uses the host schedule service.","taskList":"List scheduled tasks created from this plugin (titles prefixed [DTI]).","secretStatus":"Report whether the Feishu app secret is configured; returns only configured, writable and a mask.","secretSet":"Write-only setter for the Feishu app secret. Never returns the plaintext; only a fixed mask.","secretClear":"Remove the stored Feishu app secret. Returns only configured=false."},"errors":{"unknownTemplate":"unknown template: {id}","unresolvedVars":"unresolved template variables: {vars}","invalidSecret":"invalid secret: length must be 8-256 and contain no whitespace","emptyRef":"credential reference name is empty","missingTemplateMeta":"template {file} is missing id/title/cadence/agentPreset","unsupportedCadence":"unsupported cadence: {cadence}","upstreamFailed":"{label} failed: {message}"},"params":{"templateId":"Template id from dti_template_list.","date":"Run date YYYY-MM-DD.","runId":"Run id.","week":"ISO week label.","month":"Month label YYYY-MM.","pipelineRoot":"Pipeline root override.","firstDate":"First run date YYYY-MM-DD.","firstRunId":"Run id for the first occurrence.","cwd":"Workspace directory for created sessions.","active":"Only active tasks when true; only inactive when false.","ref":"Credential reference name; defaults to FEISHU_APP_SECRET.","secretValue":"Plaintext secret; written once and never returned."},"logs":{"taskCreated":"scheduled task created","taskListed":"scheduled tasks listed","templateRendered":"template rendered","secretWritten":"secret written","secretCleared":"secret cleared","toolFailed":"tool failed"}}};
  const LOCALE = 'zh';
  function digLocale(table, path) {
    let node = table;
    for (const part of String(path).split('.')) {
      if (node == null || typeof node !== 'object') return undefined;
      node = node[part];
    }
    return node;
  }
  function t(key, vars) {
    let text = digLocale(LOCALE_TABLES[LOCALE] || LOCALE_TABLES.zh, key);
    if (typeof text !== 'string') text = digLocale(LOCALE_TABLES.zh, key);
    if (typeof text !== 'string') return key;
    if (!vars) return text;
    return text.replace(/\{(\w+)\}/g, (whole, name) => (vars[name] === undefined || vars[name] === null ? whole : String(vars[name])));
  }
  const ENTRY_ID = 'dti-config';
  const BUNDLE_NAME = '@dti/digital-twin-intel';
  const DEFAULTS = {
    pushEnabled: true,
    pushChannels: ['feishu'],
    pushTimeoutMs: 10000,
    pushRetryCount: 2,
    quietHoursStart: '22:00',
    quietHoursEnd: '08:00',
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

  function field(label, control, hint) {
    return h('label', { style: { display: 'block', marginBottom: '10px' } },
      h('div', { style: { fontWeight: 600, marginBottom: '4px' } }, label),
      control,
      hint ? h('div', { style: { fontSize: '12px', opacity: 0.65, marginTop: '2px' } }, hint) : null
    );
  }

  function DtiCard(props) {
    const state = props.useDtiCard(snapshot => snapshot);
    const cfg = state.config || DEFAULTS;
    const [draft, setDraft] = React.useState(cfg);
    const [message, setMessage] = React.useState('');
    const [busy, setBusy] = React.useState(false);
    const [secretText, setSecretText] = React.useState('');
    // Active settings page; the SegmentedControl and the panels share this value.
    const [tab, setTab] = React.useState('push');
    React.useEffect(() => { setDraft(cfg); }, [state.config]);
    if (props.view === 'summary') return t('card.title');
    if (state.configStatus === 'unavailable') return h('div', { style: { padding: '16px', color: 'var(--err)' } }, t('card.unavailable'));
    const markDirty = () => { if (props.edit) props.edit('feishuAppSecret', state.feishuAppSecret?.text || ''); };
    const set = (key) => (event) => { markDirty(); setDraft({ ...draft, [key]: event.target.type === 'checkbox' ? event.target.checked : event.target.value }); };
    const disabled = busy || state.saving || state.configWritable === false;
    const channels = Array.isArray(draft.pushChannels) ? draft.pushChannels.join(',') : String(draft.pushChannels || '');
    const saveAll = async () => {
      setBusy(true);
      setMessage('');
      try {
        await props.saveConfig(draft);
        if (secretText.trim()) {
          await props.writeSecret(secretText.trim());
          setSecretText('');
        }
        if (props.discard) await props.discard();
        setMessage(t('card.saved'));
      } catch (error) {
        setMessage(t('card.saveFailed', { message: error && error.message ? error.message : String(error) }));
      } finally {
        setBusy(false);
      }
    };
    // Field groups drive both the SegmentedControl pages and their order.
    // Keeping the list declarative means adding a field is one line, not four places.
    const TABS_ID = 'dti-config-tabs';
    const groups = {
      push: [
        field(t('fields.pushEnabled.label'), h('input', { type: 'checkbox', checked: draft.pushEnabled !== false, disabled, onChange: set('pushEnabled') }), t('fields.pushEnabled.hint')),
        field(t('fields.pushChannels.label'), h('input', { type: 'text', value: channels, disabled, onChange: event => { markDirty(); setDraft({ ...draft, pushChannels: event.target.value.split(',').map(x => x.trim()).filter(Boolean) }) }, style: { width: '100%' } }), t('fields.pushChannels.hint')),
        field(t('fields.pushTimeoutMs.label'), h('input', { type: 'number', min: 1000, max: 30000, value: draft.pushTimeoutMs || 10000, disabled, onChange: set('pushTimeoutMs'), style: { width: '100%' } }), t('fields.pushTimeoutMs.hint')),
        field(t('fields.pushRetryCount.label'), h('input', { type: 'number', min: 0, max: 3, value: draft.pushRetryCount ?? 2, disabled, onChange: set('pushRetryCount'), style: { width: '100%' } }), t('fields.pushRetryCount.hint')),
        field(t('fields.autoPublish.label'), h('input', { type: 'checkbox', checked: draft.autoPublish !== false, disabled, onChange: set('autoPublish') }), t('fields.autoPublish.hint')),
        field(t('fields.notifyOnFailure.label'), h('input', { type: 'checkbox', checked: draft.notifyOnFailure !== false, disabled, onChange: set('notifyOnFailure') }), t('fields.notifyOnFailure.hint'))
      ],
      feishu: [
        field(t('fields.feishuAppId.label'), h('input', { type: 'text', value: draft.feishuAppId || '', disabled, onChange: set('feishuAppId'), style: { width: '100%' } }), t('fields.feishuAppId.hint')),
        field(t('fields.feishuAppSecretRef.label'), h('input', { type: 'text', value: draft.feishuAppSecretRef || 'FEISHU_APP_SECRET', disabled, onChange: set('feishuAppSecretRef'), style: { width: '100%' } }), t('fields.feishuAppSecretRef.hint')),
        field(t('fields.feishuHomeChatId.label'), h('input', { type: 'text', value: draft.feishuHomeChatId || '', disabled, onChange: set('feishuHomeChatId'), style: { width: '100%' } }), t('fields.feishuHomeChatId.hint')),
        field(t('fields.feishuDomain.label'), h('select', { value: draft.feishuDomain || 'feishu', disabled, onChange: set('feishuDomain'), style: { width: '100%' } }, h('option', { value: 'feishu' }, 'feishu'), h('option', { value: 'lark' }, 'lark')), t('fields.feishuDomain.hint')),
        field(t('fields.feishuAtAll.label'), h('input', { type: 'checkbox', checked: draft.feishuAtAll === true, disabled, onChange: set('feishuAtAll') }), t('fields.feishuAtAll.hint')),
        h(SettingsSecretField, { id: 'dti-feishu-secret', label: t('secret.label'), hint: t('secret.hint'), text: secretText, configured: state.feishuAppSecret?.configured === true, stateLabel: state.feishuAppSecret?.configured ? t('secret.configured') : t('secret.notConfigured'), disabled: disabled || state.feishuAppSecret?.writable === false, onEdit: value => { setSecretText(value); if (props.edit) props.edit('feishuAppSecret', value); } })
      ],
      report: [
        field(t('fields.reportLimit.label'), h('input', { type: 'number', min: 15, max: 25, value: draft.reportLimit || 20, disabled, onChange: set('reportLimit'), style: { width: '100%' } }), t('fields.reportLimit.hint')),
        field(t('fields.dedupWindowDays.label'), h('input', { type: 'number', min: 1, max: 7, value: draft.dedupWindowDays || 4, disabled, onChange: set('dedupWindowDays'), style: { width: '100%' } }), t('fields.dedupWindowDays.hint')),
        field(t('fields.dailySchedule.label'), h('input', { type: 'text', value: draft.dailySchedule || '08:00', disabled, onChange: set('dailySchedule'), style: { width: '100%' } }), t('fields.dailySchedule.hint')),
        field(t('fields.weeklySchedule.label'), h('input', { type: 'text', value: draft.weeklySchedule || 'MON 09:00', disabled, onChange: set('weeklySchedule'), style: { width: '100%' } }), t('fields.weeklySchedule.hint'))
      ],
      quiet: [
        field(t('fields.quietHoursStart.label'), h('input', { type: 'text', value: draft.quietHoursStart || '22:00', disabled, onChange: set('quietHoursStart'), style: { width: '100%' } }), t('fields.quietHoursStart.hint')),
        field(t('fields.quietHoursEnd.label'), h('input', { type: 'text', value: draft.quietHoursEnd || '08:00', disabled, onChange: set('quietHoursEnd'), style: { width: '100%' } }), t('fields.quietHoursEnd.hint'))
      ]
    };
    const tabOptions = [
      { value: 'push', label: t('card.tabPush') },
      { value: 'feishu', label: t('card.tabFeishu') },
      { value: 'report', label: t('card.tabReport') },
      { value: 'quiet', label: t('card.tabQuiet') }
    ];
    const panel = (value, children) => h('section', {
      id: TABS_ID + '-' + value + '-panel',
      role: 'tabpanel',
      'aria-labelledby': TABS_ID + '-' + value,
      hidden: tab !== value,
      style: { paddingTop: '12px' }
    }, ...children);

    return h(SettingsForm, {
      labels: { unavailable: t('card.pluginUnavailable'), readOnly: t('card.readOnlyNote'), saveFailed: t('card.saveFailedRetry'), save: t('card.saveShort'), saving: t('card.savingShort') },
      state,
      onSave: saveAll,
      onDiscard: props.discard
    },
      h('div', { style: { fontSize: '16px', fontWeight: 700, marginBottom: '4px' } }, t('card.heading')),
      h('div', { style: { fontSize: '12px', opacity: 0.65, marginBottom: '12px' } }, t('card.headingHint')),
      h(SegmentedControl, {
        id: TABS_ID,
        value: tab,
        options: tabOptions,
        label: t('card.tabsLabel'),
        disabled: false,
        onChange: setTab
      }),
      panel('push', groups.push),
      panel('feishu', groups.feishu),
      panel('report', groups.report),
      panel('quiet', groups.quiet),
      h('button', { type: 'button', onClick: saveAll, disabled, style: { padding: '6px 14px', borderRadius: '6px', marginTop: '14px' } }, t('card.save')),
      message ? h('div', { style: { marginTop: '10px', fontSize: '13px' } }, message) : null
    );
  }

  function apply(ctx) {
    const form = ctx.configForms.get(ENTRY_ID);
    const status = { ref: 'FEISHU_APP_SECRET', configured: false, writable: true };
    const model = new SettingsFormModel(form, [], [{
      field: 'feishuAppSecret',
      write: async value => {
        await ctx.remote.credentials.set(status.ref, value.trim());
        await refresh();
        return true;
      }
    }]);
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
  exports.inject = ['slots', 'configForms', 'remote', 'remote.credentials'];
  return module.exports;
}});
