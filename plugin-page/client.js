window.__ModuleLoader__.load({ id: '@dti/digital-twin-intel-page', factory: require => {
  var module = { exports: {} };
  var exports = module.exports;
  Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });

  const React = require('react');
  const h = React.createElement;
  const { Button, IconClockOutlineRegular, IconDocumentOutlineRegular, IconListOutlineRegular } =
    require('@deepseek-ai/dsh-client-ui-primitives');

  /** Sidebar row id and main-panel id must agree, or clicking the icon opens nothing. */
  const PANEL_ID = 'dti-daily';

  const COPY = {
    zh: {
      panel: '数字孪生日报',
      title: '数字孪生日报',
      subtitle: '物理 AI / 世界模型 / 数字孪生情报',
      tabList: '列表',
      tabTasks: '任务',
      tabLogs: '日志',
      listEmpty: '还没有生成过日报。',
      listHint: '在「任务」标签里创建定时任务，或让主会话调用 dti_task_create。',
      tasksEmpty: '还没有定时任务。',
      tasksHint: '使用 dti_task_create 创建日报、周报或月度深挖任务。',
      logsEmpty: '还没有运行日志。',
      logsHint: '流水线每次运行都会在这里留下记录。',
      refresh: '刷新',
      loading: '加载中…',
      unavailable: '读不到任务数据，请确认插件已加载。',
    },
    en: {
      panel: 'Digital Twin Daily',
      title: 'Digital Twin Daily',
      subtitle: 'Physical AI / world models / digital twins',
      tabList: 'Reports',
      tabTasks: 'Tasks',
      tabLogs: 'Logs',
      listEmpty: 'No report has been generated yet.',
      listHint: 'Create a scheduled task in Tasks, or call dti_task_create from the main session.',
      tasksEmpty: 'No scheduled task yet.',
      tasksHint: 'Use dti_task_create to schedule daily, weekly or monthly research.',
      logsEmpty: 'No run log yet.',
      logsHint: 'Every pipeline run leaves a record here.',
      refresh: 'Refresh',
      loading: 'Loading…',
      unavailable: 'Task data is unavailable; check that the plugin is loaded.',
    },
  };

  function locale() {
    try {
      const lang = typeof navigator !== 'undefined' ? navigator.language : 'zh';
      return String(lang).toLowerCase().startsWith('en') ? 'en' : 'zh';
    } catch {
      return 'zh';
    }
  }
  const t = key => (COPY[locale()] || COPY.zh)[key] || key;

  const styles = {
    page: { padding: '20px 24px', height: '100%', overflow: 'auto', boxSizing: 'border-box' },
    head: { marginBottom: '16px' },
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
    row: {
      display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px',
      padding: '10px 12px', border: '1px solid var(--dsw-alias-border-secondary)',
      borderRadius: '8px', marginBottom: '8px', fontSize: '13px',
    },
    rowMain: { minWidth: 0 },
    rowTitle: { fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
    rowMeta: { fontSize: '12px', opacity: 0.6, marginTop: '2px' },
    badge: { fontSize: '11px', padding: '2px 8px', borderRadius: '999px', background: 'var(--dsw-alias-bg-secondary)' },
  };

  /** Sidebar glyph. Must be the row's direct icon child: a wrapper lifts it above the label. */
  function DtiPanelIcon({ size }) {
    return h(IconClockOutlineRegular, { size });
  }

  function TabBar({ active, onChange }) {
    const tabs = [['list', t('tabList')], ['tasks', t('tabTasks')], ['logs', t('tabLogs')]];
    return h('div', { style: styles.tabs, role: 'tablist' },
      tabs.map(([id, label]) => h('button', {
        key: id, role: 'tab', 'aria-selected': active === id,
        style: styles.tab(active === id), onClick: () => onChange(id),
      }, label))
    );
  }

  function EmptyState({ title, hint }) {
    return h('div', { style: styles.empty }, h('div', null, title), hint ? h('div', { style: styles.hint }, hint) : null);
  }

  function DataRow({ title, meta, badge }) {
    return h('div', { style: styles.row },
      h('div', { style: styles.rowMain },
        h('div', { style: styles.rowTitle }, title),
        meta ? h('div', { style: styles.rowMeta }, meta) : null),
      badge ? h('span', { style: styles.badge }, badge) : null);
  }

  /**
   * The page reads its data from the host through the injected props the slot
   * hands us. When the host provides nothing (plugin loaded but no tasks yet),
   * render the empty state instead of guessing.
   */
  function DtiDailyPage(props) {
    const [tab, setTab] = React.useState('list');
    const tasks = Array.isArray(props.tasks) ? props.tasks : [];
    const reports = Array.isArray(props.reports) ? props.reports : [];
    const logs = Array.isArray(props.logs) ? props.logs : [];

    let body;
    if (tab === 'list') {
      body = reports.length === 0
        ? h(EmptyState, { title: t('listEmpty'), hint: t('listHint') })
        : reports.map((item, index) => h(DataRow, {
            key: item.id || String(index),
            title: item.title || item.date || '—',
            meta: [item.date, item.items ? item.items + ' 条' : null].filter(Boolean).join(' · '),
            badge: item.status,
          }));
    } else if (tab === 'tasks') {
      body = tasks.length === 0
        ? h(EmptyState, { title: t('tasksEmpty'), hint: t('tasksHint') })
        : tasks.map((item, index) => h(DataRow, {
            key: item.id || String(index),
            title: item.title || item.id || '—',
            meta: [item.scheduledAt, item.agentPreset].filter(Boolean).join(' · '),
            badge: item.status,
          }));
    } else {
      body = logs.length === 0
        ? h(EmptyState, { title: t('logsEmpty'), hint: t('logsHint') })
        : logs.map((item, index) => h(DataRow, {
            key: item.id || String(index),
            title: item.message || item.event || '—',
            meta: item.at || item.time,
          }));
    }

    return h('div', { style: styles.page },
      h('div', { style: styles.head },
        h('h1', { style: styles.title }, t('title')),
        h('div', { style: styles.subtitle }, t('subtitle'))),
      h(TabBar, { active: tab, onChange: setTab }),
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
  return module.exports;
} });
