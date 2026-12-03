window.__ModuleLoader__.load({ id: '@dti/digital-twin-intel-page', factory: require => {
  var module = { exports: {} };
  var exports = module.exports;
  Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });

  const React = require('react');
  const h = React.createElement;
  const { IconClockOutlineRegular, SegmentedControl } = require('@deepseek-ai/dsh-client-ui-primitives');

  /** Sidebar row id and main-panel id must agree, or clicking the icon opens nothing. */
  const PANEL_ID = 'dti-daily';
  /** Must match PAGE_ROUTE in plugin-page/index.js; drift = the page never loads. */
  const PAGE_ROUTE = '/dti-page';
  const STYLE_ID = 'dti-page-style';

  const COPY = {
    zh: {
      panel: '数字孪生情报',
      title: '数字孪生情报',
      subtitle: '物理 AI / 世界模型 / 数字孪生情报',
      tabList: '列表', tabTasks: '任务', tabLogs: '日志',
      refresh: '刷新',
      loading: '加载中…',
      loadFailed: '读取失败：{message}',
      retry: '重试',
      listEmpty: '还没有生成过日报',
      listHint: '在「任务」标签里创建定时任务，或让主会话调用 dti_task_create。',
      tasksEmpty: '还没有定时任务',
      tasksHint: '使用 dti_task_create 创建日报、周报或月度深挖任务。',
      logsEmpty: '还没有运行日志',
      logsHint: '流水线每次运行都会在这里留下记录。',
      items: '{count} 条',
      back: '返回列表',
      noPreview: '这份日报读不到正文。',
      logFiles: '日志文件',
      scheduleUnavailable: '任务服务未挂载，暂时读不到定时任务。',
      hostNotReady: '页面宿主端还没有加载新版本的路由。重启 DSH 后即可读取数据。',
      updatedAt: '更新于 {time}',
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
      listEmpty: 'No report has been generated yet',
      listHint: 'Create a scheduled task in Tasks, or call dti_task_create from the main session.',
      tasksEmpty: 'No scheduled task yet',
      tasksHint: 'Use dti_task_create to schedule daily, weekly or monthly research.',
      logsEmpty: 'No run log yet',
      logsHint: 'Every pipeline run leaves a record here.',
      items: '{count} items',
      back: 'Back to reports',
      noPreview: 'This report has no readable body.',
      logFiles: 'Log files',
      scheduleUnavailable: 'The schedule service is not mounted, so tasks are unavailable.',
      hostNotReady: 'The page host has not loaded the new route yet. Restart DSH to read data.',
      updatedAt: 'Updated {time}',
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

  /**
   * Same design language as the settings card: 0.5px separators, 10px card
   * radius, 12px tertiary meta. Kept in one stylesheet so list and detail agree.
   */
  const CSS = `
    .dti-page { display: flex; flex-direction: column; gap: 16px; padding: 20px 24px; height: 100%; box-sizing: border-box; overflow: auto; }
    .dti-page-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; }
    .dti-page-titles { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
    .dti-page-title { font-size: 18px; font-weight: 700; color: var(--dsw-alias-label-primary); margin: 0; }
    .dti-page-sub { font-size: 13px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
    .dti-page-body { display: flex; flex-direction: column; gap: 8px; }
    .dti-btn { height: 30px; padding: 0 14px; font-size: 13px; font-weight: 500; border-radius: 6px; cursor: pointer;
      color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-base);
      border: 0.5px solid var(--dsw-alias-border-l2); white-space: nowrap; }
    .dti-btn:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); }
    .dti-btn:disabled { opacity: 0.5; cursor: not-allowed; }
    .dti-btn-primary { color: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); }
    .dti-card { display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 12px 14px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 10px;
      background: var(--dsw-alias-bg-base); }
    .dti-card-click { cursor: pointer; }
    .dti-card-click:hover { background: var(--dsw-alias-interactive-bg-hover); }
    .dti-card-main { display: flex; flex-direction: column; gap: 3px; min-width: 0; flex: 1; }
    .dti-card-title { font-size: 13px; font-weight: 500; color: var(--dsw-alias-label-primary);
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .dti-card-meta { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
    .dti-pill { font-size: 11px; line-height: 18px; padding: 0 8px; border-radius: 999px; white-space: nowrap;
      color: var(--dsw-alias-label-secondary); background: var(--dsw-alias-bg-module-platform); }
    .dti-pill-ok { color: var(--dsw-alias-state-success-primary); background: var(--dsw-alias-state-success-tertiary); }
    .dti-pill-err { color: var(--dsw-alias-state-error-primary); background: var(--dsw-alias-state-error-tertiary); }
    .dti-empty { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 48px 16px; text-align: center; }
    .dti-empty-title { font-size: 13px; font-weight: 500; color: var(--dsw-alias-label-secondary); }
    .dti-empty-hint { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); max-width: 420px; }
    .dti-error { display: flex; flex-direction: column; gap: 8px; align-items: flex-start; padding: 14px;
      border: 0.5px solid var(--dsw-alias-state-error-tertiary); border-radius: 10px;
      background: var(--dsw-alias-state-error-tertiary); }
    .dti-error-text { font-size: 13px; line-height: 20px; color: var(--dsw-alias-state-error-primary); }
    .dti-detail { display: flex; flex-direction: column; gap: 12px; }
    .dti-detail-body { padding: 16px 18px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 10px;
      background: var(--dsw-alias-bg-base); }
    .dti-md { font-size: 13px; line-height: 1.7; color: var(--dsw-alias-label-primary); }
    .dti-md-code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; padding: 1px 5px; border-radius: 4px; background: var(--dsw-alias-bg-module-platform); }
    .dti-md-link { color: var(--dsw-alias-brand-primary); text-decoration: none; }
    .dti-md-link:hover { text-decoration: underline; }
    .dti-pre { white-space: pre-wrap; word-break: break-word; font-size: 13px; line-height: 1.65; margin: 0;
      font-family: inherit; color: var(--dsw-alias-label-primary); }
    .dti-section-label { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-tertiary); margin-top: 8px; }
    .dti-spinner { font-size: 13px; color: var(--dsw-alias-label-tertiary); padding: 32px 0; text-align: center; }
  `;


  /**
   * Minimal, safe markdown renderer.
   *
   * Escapes HTML first, so a report containing <script> or an onerror attribute
   * cannot inject anything: every tag below is created by React, never parsed
   * from the source text. Only the constructs our reports actually use are
   * handled; anything else falls through as plain text.
   */
  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /** Inline spans: **bold**, `code`, [text](url). Input is already escaped. */
  function renderInline(text, keyPrefix) {
    const nodes = [];
    const pattern = /\*\*([^*]+)\*\*|`([^`]+)`|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;
    let last = 0;
    let match;
    let index = 0;
    while ((match = pattern.exec(text)) !== null) {
      if (match.index > last) nodes.push(text.slice(last, match.index));
      const key = keyPrefix + '-i' + (index++);
      if (match[1] !== undefined) nodes.push(h('strong', { key }, match[1]));
      else if (match[2] !== undefined) nodes.push(h('code', { key, className: 'dti-md-code' }, match[2]));
      else nodes.push(h('a', { key, className: 'dti-md-link', href: match[4], target: '_blank', rel: 'noopener noreferrer' }, match[3]));
      last = match.index + match[0].length;
    }
    if (last < text.length) nodes.push(text.slice(last));
    return nodes.length > 0 ? nodes : [text];
  }

  const MD_STYLES = {
    h2: { fontSize: '16px', fontWeight: 700, margin: '18px 0 8px', color: 'var(--dsw-alias-label-primary)' },
    h3: { fontSize: '14px', fontWeight: 600, margin: '16px 0 6px', color: 'var(--dsw-alias-label-primary)' },
    h4: { fontSize: '13px', fontWeight: 600, margin: '12px 0 4px', color: 'var(--dsw-alias-label-secondary)' },
    p: { margin: '0 0 10px', lineHeight: 1.7 },
    quote: { margin: '0 0 12px', padding: '8px 12px', borderLeft: '2px solid var(--dsw-alias-border-l2)',
      color: 'var(--dsw-alias-label-secondary)', background: 'var(--dsw-alias-bg-module-platform)', borderRadius: '0 6px 6px 0' },
    ul: { margin: '0 0 10px', paddingLeft: '20px' },
    li: { margin: '0 0 4px', lineHeight: 1.65 },
    hr: { border: 'none', borderTop: '0.5px solid var(--dsw-alias-border-l2)', margin: '16px 0' },
  };

  function renderMarkdown(source) {
    const lines = String(source || '').split('\n');
    const blocks = [];
    let list = null;
    let paragraph = [];

    const flushParagraph = () => {
      if (paragraph.length === 0) return;
      const text = paragraph.join(' ');
      blocks.push(h('p', { key: 'p' + blocks.length, style: MD_STYLES.p }, renderInline(text, 'p' + blocks.length)));
      paragraph = [];
    };
    const flushList = () => {
      if (!list) return;
      blocks.push(h('ul', { key: 'u' + blocks.length, style: MD_STYLES.ul },
        list.map((item, index) => h('li', { key: index, style: MD_STYLES.li }, renderInline(item, 'l' + blocks.length + '-' + index)))));
      list = null;
    };

    for (const raw of lines) {
      const line = raw.trimEnd();
      if (line.trim() === '') { flushParagraph(); flushList(); continue; }
      const heading = /^(#{1,4})\s+(.*)$/.exec(line);
      if (heading) {
        flushParagraph(); flushList();
        const level = heading[1].length;
        const tag = level <= 2 ? 'h2' : level === 3 ? 'h3' : 'h4';
        blocks.push(h(tag, { key: 'h' + blocks.length, style: MD_STYLES[tag] }, renderInline(heading[2], 'h' + blocks.length)));
        continue;
      }
      if (/^---+$/.test(line.trim())) { flushParagraph(); flushList(); blocks.push(h('hr', { key: 'r' + blocks.length, style: MD_STYLES.hr })); continue; }
      const bullet = /^[-*]\s+(.*)$/.exec(line.trim());
      if (bullet) { flushParagraph(); (list = list || []).push(bullet[1]); continue; }
      const quote = /^>\s?(.*)$/.exec(line.trim());
      if (quote) {
        flushParagraph(); flushList();
        blocks.push(h('blockquote', { key: 'q' + blocks.length, style: MD_STYLES.quote }, renderInline(quote[1], 'q' + blocks.length)));
        continue;
      }
      paragraph.push(line.trim());
    }
    flushParagraph(); flushList();
    return blocks;
  }

  /** ISO timestamps are unreadable; show local date and time instead. */
  function formatTime(value) {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    const pad = n => String(n).padStart(2, '0');
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()) +
      ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes());
  }

  function ensureStyle() {
    if (typeof document === 'undefined') return;
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.dataset.dtiPage = 'true';
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  /** Sidebar glyph. Must be the row's direct icon child: a wrapper lifts it above the label. */
  function DtiPanelIcon({ size }) {
    return h(IconClockOutlineRegular, { size });
  }

  /** One fetch per tab; refetch when `version` changes (the Refresh button). */
  function useEndpoint(path, version) {
    const [state, setState] = React.useState({ status: 'loading', data: null, error: '', code: '' });
    React.useEffect(() => {
      let alive = true;
      setState({ status: 'loading', data: null, error: '', code: '' });
      fetch(PAGE_ROUTE + path, { headers: { accept: 'application/json' } })
        .then(async response => {
          if (response.status === 404) {
            const error = new Error('host_not_ready');
            error.code = 'host_not_ready';
            throw error;
          }
          const body = await response.json().catch(() => ({}));
          if (!response.ok) throw new Error(body.error || ('HTTP ' + response.status));
          return body;
        })
        .then(body => { if (alive) setState({ status: 'ready', data: body, error: '', code: '' }); })
        .catch(error => { if (alive) setState({ status: 'error', data: null, error: error.message || String(error), code: error.code || '' }); });
      return () => { alive = false; };
    }, [path, version]);
    return state;
  }

  function StateBlock({ state, onRetry, children }) {
    if (state.status === 'loading') return h('div', { className: 'dti-spinner' }, t('loading'));
    if (state.status === 'error') {
      const message = state.code === 'host_not_ready' ? t('hostNotReady') : t('loadFailed', { message: state.error });
      return h('div', { className: 'dti-error' },
        h('div', { className: 'dti-error-text' }, message),
        h('button', { className: 'dti-btn', type: 'button', onClick: onRetry }, t('retry')));
    }
    return children(state.data);
  }

  function Empty({ title, hint }) {
    return h('div', { className: 'dti-empty' },
      h('div', { className: 'dti-empty-title' }, title),
      hint ? h('div', { className: 'dti-empty-hint' }, hint) : null);
  }

  function ReportsTab({ version, onOpen }) {
    const state = useEndpoint('/reports', version);
    return h(StateBlock, { state, onRetry: () => location.reload() }, data => {
      const reports = Array.isArray(data.reports) ? data.reports : [];
      if (reports.length === 0) return h(Empty, { title: t('listEmpty'), hint: t('listHint') });
      return h('div', { className: 'dti-page-body' }, reports.map(report => h('div', {
        key: report.date,
        className: 'dti-card dti-card-click',
        role: 'button',
        tabIndex: 0,
        onClick: () => onOpen(report.date),
        onKeyDown: event => { if (event.key === 'Enter') onOpen(report.date); },
      },
        h('div', { className: 'dti-card-main' },
          h('div', { className: 'dti-card-title' }, report.title || report.date),
          h('div', { className: 'dti-card-meta' }, [report.date, t('items', { count: report.items })].filter(Boolean).join(' · '))),
        h('span', { className: 'dti-pill' }, report.date))));
    });
  }

  function ReportView({ date, onBack }) {
    const state = useEndpoint('/report?date=' + encodeURIComponent(date), 0);
    return h('div', { className: 'dti-detail' },
      h('div', null, h('button', { className: 'dti-btn', type: 'button', onClick: onBack }, '← ' + t('back'))),
      h(StateBlock, { state, onRetry: () => location.reload() }, data =>
        data && data.markdown
          ? h('div', { className: 'dti-detail-body dti-md' }, renderMarkdown(data.markdown))
          : h(Empty, { title: t('noPreview') })));
  }

  function TasksTab({ version }) {
    const state = useEndpoint('/tasks', version);
    return h(StateBlock, { state, onRetry: () => location.reload() }, data => {
      if (data && data.unavailable) return h(Empty, { title: t('scheduleUnavailable') });
      const tasks = Array.isArray(data.tasks) ? data.tasks : [];
      if (tasks.length === 0) return h(Empty, { title: t('tasksEmpty'), hint: t('tasksHint') });
      return h('div', { className: 'dti-page-body' }, tasks.map(task => h('div', { key: task.id || task.title, className: 'dti-card' },
        h('div', { className: 'dti-card-main' },
          h('div', { className: 'dti-card-title' }, task.title || task.id),
          h('div', { className: 'dti-card-meta' }, [task.scheduledAt, task.agentPreset].filter(Boolean).join(' · '))),
        task.status ? h('span', {
          className: 'dti-pill' + (task.status === 'active' ? ' dti-pill-ok' : ''),
        }, task.status) : null)));
    });
  }

  function LogsTab({ version }) {
    const state = useEndpoint('/logs', version);
    return h(StateBlock, { state, onRetry: () => location.reload() }, data => {
      const entries = Array.isArray(data.entries) ? data.entries : [];
      const files = Array.isArray(data.files) ? data.files : [];
      if (entries.length === 0 && files.length === 0) return h(Empty, { title: t('logsEmpty'), hint: t('logsHint') });
      return h('div', { className: 'dti-page-body' },
        entries.length > 0 ? entries.map((entry, index) => h('div', { key: String(index), className: 'dti-card' },
          h('div', { className: 'dti-card-main' },
            h('div', { className: 'dti-card-title' }, entry.heading || '—'),
            entry.details && entry.details.length > 0
              ? h('div', { className: 'dti-card-meta' }, entry.details.slice(0, 3).join(' · '))
              : null))) : null,
        files.length > 0 ? h('div', { className: 'dti-section-label' }, t('logFiles')) : null,
        files.map(file => h('div', { key: file.name, className: 'dti-card' },
          h('div', { className: 'dti-card-main' },
            h('div', { className: 'dti-card-title' }, file.name),
            h('div', { className: 'dti-card-meta' }, (file.bytes / 1024).toFixed(1) + ' KB · ' + formatTime(file.modifiedAt)))))); 
    });
  }

  function DtiDailyPage() {
    ensureStyle();
    const [tab, setTab] = React.useState('list');
    const [version, setVersion] = React.useState(0);
    const [openDate, setOpenDate] = React.useState('');

    const options = [
      { value: 'list', label: t('tabList') },
      { value: 'tasks', label: t('tabTasks') },
      { value: 'logs', label: t('tabLogs') },
    ];

    let body;
    if (tab === 'list') {
      body = openDate
        ? h(ReportView, { date: openDate, onBack: () => setOpenDate('') })
        : h(ReportsTab, { version, onOpen: setOpenDate });
    } else if (tab === 'tasks') body = h(TasksTab, { version });
    else body = h(LogsTab, { version });

    return h('div', { className: 'dti-page' },
      h('div', { className: 'dti-page-head' },
        h('div', { className: 'dti-page-titles' },
          h('h1', { className: 'dti-page-title' }, t('title')),
          h('div', { className: 'dti-page-sub' }, t('subtitle'))),
        h('button', { className: 'dti-btn', type: 'button', onClick: () => setVersion(value => value + 1) }, t('refresh'))),
      h(SegmentedControl, {
        id: 'dti-page-tabs',
        value: tab,
        options,
        label: t('title'),
        disabled: false,
        onChange: next => { setTab(next); setOpenDate(''); },
      }),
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
