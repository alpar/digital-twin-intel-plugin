window.__ModuleLoader__.load({ id: '@dti/digital-twin-intel-page', factory: require => {
  var module = { exports: {} };
  var exports = module.exports;
  Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });

  const React = require('react');
  const h = React.createElement;
  const { IconClockOutlineRegular } = require('@deepseek-ai/dsh-client-ui-primitives');

  /** Sidebar row id and main-panel id must agree, or clicking the icon opens nothing. */
  const PANEL_ID = 'dti-daily';
  /** Must match PAGE_ROUTE in plugin-page/index.js; drift = the page never loads. */
  const PAGE_ROUTE = '/dti-page';

  const COPY = {
    zh: {
      panel: '数字孪生日报',
      title: '数字孪生日报',
      subtitle: '物理 AI / 世界模型 / 数字孪生情报',
      tabList: '列表', tabTasks: '任务', tabLogs: '日志',
      refresh: '刷新',
      loading: '加载中…',
      loadFailed: '读取失败：{message}',
      retry: '重试',
      listEmpty: '还没有生成过日报。',
      listHint: '在「任务」标签里创建定时任务，或让主会话调用 dti_task_create。',
      tasksEmpty: '还没有定时任务。',
      tasksHint: '使用 dti_task_create 创建日报、周报或月度深挖任务。',
      logsEmpty: '还没有运行日志。',
      logsHint: '流水线每次运行都会在这里留下记录。',
      items: '{count} 条',
      back: '返回列表',
      noPreview: '这份日报读不到正文。',
      logFiles: '日志文件',
      scheduleUnavailable: '任务服务未挂载，暂时读不到定时任务。',
      hostNotReady: '页面宿主端还没有加载新版本的路由。重启 DSH 后即可读取数据。',
    },
    en: {
      panel: 'Digital Twin Daily',
      title: 'Digital Twin Daily',
      subtitle: 'Physical AI / world models / digital twins',
      tabList: 'Reports', tabTasks: 'Tasks', tabLogs: 'Logs',
      refresh: 'Refresh',
      loading: 'Loading…',
      loadFailed: 'Failed to load: {message}',
      retry: 'Retry',
      listEmpty: 'No report has been generated yet.',
      listHint: 'Create a scheduled task in Tasks, or call dti_task_create from the main session.',
      tasksEmpty: 'No scheduled task yet.',
      tasksHint: 'Use dti_task_create to schedule daily, weekly or monthly research.',
      logsEmpty: 'No run log yet.',
      logsHint: 'Every pipeline run leaves a record here.',
      items: '{count} items',
      back: 'Back to reports',
      noPreview: 'This report has no readable body.',
      logFiles: 'Log files',
      scheduleUnavailable: 'The schedule service is not mounted, so tasks are unavailable.',
      hostNotReady: 'The page host has not loaded the new route yet. Restart DSH to read data.',
    },
  };

  function locale() {
    try {
      const lang = typeof navigator !== 'undefined' ? navigator.language : 'zh';
      return String(lang).toLowerCase().startsWith('en') ? 'en' : 'zh';
    } catch { return 'zh'; }
  }
  const t = (key, vars) => {
    let text = (COPY[locale()] || COPY.zh)[key] || key;
    if (!vars) return text;
    return text.replace(/\{(\w+)\}/g, (whole, name) =>
      vars[name] === undefined || vars[name] === null ? whole : String(vars[name]));
  };

  const s = {
    page: { padding: '20px 24px', height: '100%', overflow: 'auto', boxSizing: 'border-box' },
    head: { marginBottom: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' },
    title: { fontSize: '18px', fontWeight: 700, margin: 0, color: 'var(--dsw-alias-label-primary)' },
    subtitle: { fontSize: '13px', opacity: 0.65, marginTop: '4px' },
    tabs: { display: 'flex', gap: '4px', borderBottom: '1px solid var(--dsw-alias-border-secondary)', marginBottom: '16px' },
    tab: active => ({
      padding: '8px 14px', fontSize: '13px', cursor: 'pointer', background: 'none', border: 'none',
      borderBottom: active ? '2px solid var(--dsw-alias-brand-primary)' : '2px solid transparent',
      color: active ? 'var(--dsw-alias-label-primary)' : 'var(--dsw-alias-label-secondary)',
      fontWeight: active ? 600 : 400,
    }),
    empty: { padding: '32px 16px', textAlign: 'center', color: 'var(--dsw-alias-label-secondary)', fontSize: '13px' },
    hint: { fontSize: '12px', opacity: 0.7, marginTop: '6px' },
    card: {
      display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px',
      padding: '10px 12px', border: '1px solid var(--dsw-alias-border-secondary)',
      borderRadius: '8px', marginBottom: '8px', fontSize: '13px', cursor: 'pointer',
      background: 'var(--dsw-alias-bg-primary)',
    },
    rowMain: { minWidth: 0, flex: 1 },
    rowTitle: { fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
    rowMeta: { fontSize: '12px', opacity: 0.6, marginTop: '2px' },
    badge: { fontSize: '11px', padding: '2px 8px', borderRadius: '999px', background: 'var(--dsw-alias-bg-secondary)', whiteSpace: 'nowrap' },
    err: { padding: '12px', borderRadius: '8px', background: 'var(--dsw-alias-bg-secondary)', fontSize: '13px', marginBottom: '12px' },
    pre: { whiteSpace: 'pre-wrap', fontSize: '13px', lineHeight: 1.6, margin: 0, fontFamily: 'inherit' },
  };

  /** Sidebar glyph. Must be the row's direct icon child: a wrapper lifts it above the label. */
  function DtiPanelIcon({ size }) {
    return h(IconClockOutlineRegular, { size });
  }

  /** One fetch per tab, cached until the user refreshes. */
  function useEndpoint(path, version) {
    const [state, setState] = React.useState({ status: 'loading', data: null, error: '' });
    React.useEffect(() => {
      let alive = true;
      setState({ status: 'loading', data: null, error: '' });
      fetch(PAGE_ROUTE + path, { headers: { accept: 'application/json' } })
        .then(async response => {
          const body = await response.json().catch(() => ({}));
          // A 404 here means the host half that owns this route was not loaded,
          // not that the data is missing. Say so instead of showing a bare status.
          if (response.status === 404) {
            const error = new Error('host_not_ready');
            error.code = 'host_not_ready';
            throw error;
          }
          if (!response.ok) throw new Error(body.error || ('HTTP ' + response.status));
          return body;
        })
        .then(body => { if (alive) setState({ status: 'ready', data: body, error: '' }); })
        .catch(error => { if (alive) setState({ status: 'error', data: null, error: error.message || String(error), code: error.code || '' }); });
      return () => { alive = false; };
    }, [path, version]);
    return state;
  }

  function StateBlock({ state, onRetry, children }) {
    if (state.status === 'loading') return h('div', { style: s.empty }, t('loading'));
    if (state.status === 'error') {
      const message = state.code === 'host_not_ready'
        ? t('hostNotReady')
        : t('loadFailed', { message: state.error });
      return h('div', { style: s.err },
        h('div', null, message),
        h('button', { type: 'button', onClick: onRetry, style: { marginTop: '8px' } }, t('retry')));
    }
    return children(state.data);
  }

  function Empty({ title, hint }) {
    return h('div', { style: s.empty }, h('div', null, title), hint ? h('div', { style: s.hint }, hint) : null);
  }

  function ReportsTab({ version, onOpen }) {
    const state = useEndpoint('/reports', version);
    return h(StateBlock, { state, onRetry: () => location.reload() }, data => {
      const reports = Array.isArray(data.reports) ? data.reports : [];
      if (reports.length === 0) return h(Empty, { title: t('listEmpty'), hint: t('listHint') });
      return reports.map(report => h('div', {
        key: report.date, style: s.card, role: 'button', tabIndex: 0,
        onClick: () => onOpen(report.date),
        onKeyDown: event => { if (event.key === 'Enter') onOpen(report.date); },
      },
        h('div', { style: s.rowMain },
          h('div', { style: s.rowTitle }, report.title || report.date),
          h('div', { style: s.rowMeta }, [report.date, t('items', { count: report.items })].filter(Boolean).join(' · '))),
        h('span', { style: s.badge }, report.date)));
    });
  }

  function ReportView({ date, onBack }) {
    const state = useEndpoint('/report?date=' + encodeURIComponent(date), 0);
    return h('div', null,
      h('button', { type: 'button', onClick: onBack, style: { marginBottom: '12px' } }, t('back')),
      h(StateBlock, { state, onRetry: () => location.reload() }, data =>
        data && data.markdown ? h('pre', { style: s.pre }, data.markdown) : h('div', { style: s.empty }, t('noPreview'))));
  }

  function TasksTab({ version }) {
    const state = useEndpoint('/tasks', version);
    return h(StateBlock, { state, onRetry: () => location.reload() }, data => {
      if (data && data.unavailable) return h(Empty, { title: t('scheduleUnavailable') });
      const tasks = Array.isArray(data.tasks) ? data.tasks : [];
      if (tasks.length === 0) return h(Empty, { title: t('tasksEmpty'), hint: t('tasksHint') });
      return tasks.map(task => h('div', { key: task.id || task.title, style: s.card },
        h('div', { style: s.rowMain },
          h('div', { style: s.rowTitle }, task.title || task.id),
          h('div', { style: s.rowMeta }, [task.scheduledAt, task.agentPreset].filter(Boolean).join(' · '))),
        task.status ? h('span', { style: s.badge }, task.status) : null));
    });
  }

  function LogsTab({ version }) {
    const state = useEndpoint('/logs', version);
    return h(StateBlock, { state, onRetry: () => location.reload() }, data => {
      const entries = Array.isArray(data.entries) ? data.entries : [];
      const files = Array.isArray(data.files) ? data.files : [];
      if (entries.length === 0 && files.length === 0) return h(Empty, { title: t('logsEmpty'), hint: t('logsHint') });
      return h('div', null,
        entries.length > 0 ? entries.map((entry, index) => h('div', { key: String(index), style: s.card },
          h('div', { style: s.rowMain },
            h('div', { style: s.rowTitle }, entry.heading || '—'),
            entry.details && entry.details.length > 0
              ? h('div', { style: s.rowMeta }, entry.details.slice(0, 3).join(' · '))
              : null))) : null,
        files.length > 0 ? h('div', { style: { ...s.rowMeta, marginTop: '14px', marginBottom: '6px' } }, t('logFiles')) : null,
        files.map(file => h('div', { key: file.name, style: s.card },
          h('div', { style: s.rowMain },
            h('div', { style: s.rowTitle }, file.name),
            h('div', { style: s.rowMeta }, (file.bytes / 1024).toFixed(1) + ' KB · ' + file.modifiedAt)))));
    });
  }

  function DtiDailyPage() {
    const [tab, setTab] = React.useState('list');
    const [version, setVersion] = React.useState(0);
    const [openDate, setOpenDate] = React.useState('');

    const tabs = [['list', t('tabList')], ['tasks', t('tabTasks')], ['logs', t('tabLogs')]];
    let body;
    if (tab === 'list') body = openDate ? h(ReportView, { date: openDate, onBack: () => setOpenDate('') }) : h(ReportsTab, { version, onOpen: setOpenDate });
    else if (tab === 'tasks') body = h(TasksTab, { version });
    else body = h(LogsTab, { version });

    return h('div', { style: s.page },
      h('div', { style: s.head },
        h('div', null,
          h('h1', { style: s.title }, t('title')),
          h('div', { style: s.subtitle }, t('subtitle'))),
        h('button', { type: 'button', onClick: () => setVersion(value => value + 1) }, t('refresh'))),
      h('div', { style: s.tabs, role: 'tablist' },
        tabs.map(([id, label]) => h('button', {
          key: id, role: 'tab', 'aria-selected': tab === id,
          style: s.tab(tab === id),
          onClick: () => { setTab(id); setOpenDate(''); },
        }, label))),
      body);
  }

  /** Register the sidebar row and the main panel under one id. */
  function apply(ctx) {
    ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
      name: 'sidebar.panellist',
      id: PANEL_ID,
      order: 30,
      label: () => t('panel'),
    }, DtiPanelIcon));

    ctx.slots.inject('main', () => ctx.slots.register({
      name: 'main',
      key: PANEL_ID,
    }, DtiDailyPage));
  }

  exports.name = 'dti-daily-page';
  exports.apply = apply;
  exports.inject = ['slots'];
  exports.DtiDailyPage = DtiDailyPage;
  exports.DtiPanelIcon = DtiPanelIcon;
  exports.PANEL_ID = PANEL_ID;
  exports.PAGE_ROUTE = PAGE_ROUTE;
  return module.exports;
} });
