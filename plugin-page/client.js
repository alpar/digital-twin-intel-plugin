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
      viewBoard: '看板', viewTasks: '任务', viewRuns: '运行',
      reports: '日报', templates: '模板', addTemplate: '添加',
      overview: '概览', config: '配置', runs: '运行记录', notices: '通知',
      status: '状态', nextRun: '下次运行', lastResult: '上次结果', schedule: '日程',
      enabled: '已启用', paused: '已暂停', ended: '已结束',
      notAdded: '未添加', noRunYet: '尚未运行', noRunHint: '添加后开始调度',
      heatmap: '运行热力图', heatmapHint: '近 28 天每日运行次数', heatmapEmpty: '还没有运行记录',
      notices: '通知中心', noticesEmpty: '没有需要处理的事项', noticeMore: '还有 {count} 条',
      noticeStale: '长期未运行', noticeNever: '尚未运行',
      dayRuns: '{date} 的运行', dayEmpty: '当天没有运行记录',
      legend: '少 → 多', added: '已添加', addFailed: '添加失败', toggleFailed: '操作失败',
      notRunYet: '尚未运行', openSession: '打开 session',
      execEnv: '执行环境', runMode: '运行模式', workspace: '工作区',
      followDefault: '跟随默认工作区', category: '任务分类',
      techInfo: '技术信息', presetKey: '预设标识', taskPrompt: '任务指令',
      runHistory: '运行历史', noRunRecord: '还没有运行记录',
      totalRuns: '次运行', success: '成功', failed: '失败',
      todayReport: '今日日报', latestItems: '最新条数', taskTotal: '任务总数',
      enabledTasks: '启用中', totalErrors: '累计错误',
      duration: '耗时', steps: '步骤', toolCalls: '工具调用', errors: '{count} 条错误',
      templateHint: '内置模板，添加后可改为我的任务',
      builtin: '内置模板', manual: '手动',
      noTemplates: '还没有模板', noTemplatesHint: '把常用指令存成模板后会出现在这里。',
      sectionTemplates: '模板',
      runNow: '立即运行', running: '运行中…', pause: '暂停', resume: '启用',
      trigger: '触发器', freqDaily: '每天', freqWeekly: '每周', weekdays: '星期',
      delete: '删除', deleting: '删除中…', deleteConfirm: '删除任务「{title}」？此操作不可恢复。',
      save: '保存', saving: '保存中…', saved: '已保存',
      taskTitle: '任务标题', taskPrompt: '任务指令',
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
      viewBoard: 'Board', viewTasks: 'Tasks', viewRuns: 'Runs',
      reports: 'Reports', templates: 'Templates', addTemplate: 'Add',
      overview: 'Overview', config: 'Config', runs: 'Runs', notices: 'Notices',
      status: 'Status', nextRun: 'Next run', lastResult: 'Last result', schedule: 'Schedule',
      enabled: 'Enabled', paused: 'Paused', ended: 'Ended',
      notAdded: 'Not added', noRunYet: 'Not run yet', noRunHint: 'Add it to start scheduling',
      notRunYet: 'Not run yet', openSession: 'Open session',
      execEnv: 'Execution', runMode: 'Mode', workspace: 'Workspace',
      followDefault: 'Follow the default workspace', category: 'Category',
      techInfo: 'Technical', presetKey: 'Preset key', taskPrompt: 'Task prompt',
      runHistory: 'Run history', noRunRecord: 'No run recorded yet',
      totalRuns: 'runs', success: 'Succeeded', failed: 'Failed',
      todayReport: 'Reports today', latestItems: 'Latest items', taskTotal: 'Tasks',
      enabledTasks: 'Enabled', totalErrors: 'Total errors',
      duration: 'Duration', steps: 'Steps', toolCalls: 'Tool calls', errors: '{count} errors',
      templateHint: 'Built-in template; add it, then edit as your own task',
      builtin: 'Built-in', manual: 'Manual',
      noTemplates: 'No template yet', noTemplatesHint: 'Saved prompts show up here.',
      sectionTemplates: 'Templates',
      heatmap: 'Run heatmap', heatmapHint: 'Runs per day, last 28 days', heatmapEmpty: 'No runs yet',
      notices: 'Alerts', noticesEmpty: 'Nothing needs attention', noticeMore: '{count} more',
      noticeStale: 'Stale', noticeNever: 'Never run',
      dayRuns: 'Runs on {date}', dayEmpty: 'No runs that day',
      legend: 'Less → More', added: 'Added', addFailed: 'Add failed', toggleFailed: 'Action failed',
      runNow: 'Run now', running: 'Running…', pause: 'Pause', resume: 'Enable',
      trigger: 'Trigger', freqDaily: 'Daily', freqWeekly: 'Weekly', weekdays: 'Weekdays',
      delete: 'Delete', deleting: 'Deleting…', deleteConfirm: 'Delete task "{title}"? This cannot be undone.',
      save: 'Save', saving: 'Saving…', saved: 'Saved',
      taskTitle: 'Task title', taskPrompt: 'Task prompt',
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
    /* Width and rhythm copied from CapGen's automation container so the two
       pages read as one product: 1080px cap, centred, fluid gutters. */
    .dti-page { display: flex; flex-direction: column; gap: 18px; height: 100%; box-sizing: border-box; overflow: auto;
      width: min(1080px, 100%); margin: 0 auto; padding: 20px clamp(20px, 3vw, 36px) 72px; }
    .dti-page-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; flex: none; }
    .dti-page-titles { max-width: 760px; }
    .dti-page-titles { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
    .dti-page-title { font-size: 18px; font-weight: 700; color: var(--dsw-alias-label-primary); margin: 0; }
    .dti-page-sub { font-size: 12.5px; line-height: 19px; color: var(--dsw-alias-label-secondary); max-width: 760px; }
    .dti-page-body { display: flex; flex-direction: column; gap: 8px; }
    .dti-stats { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 8px; }
    .dti-stat { display: flex; flex-direction: column; gap: 4px; padding: 12px 14px;
      border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 10px; background: var(--dsw-alias-bg-base); }
    .dti-stat-label { font-size: 12px; color: var(--dsw-alias-label-tertiary); }
    .dti-stat-value { font-size: 20px; font-weight: 600; color: var(--dsw-alias-label-primary); }
    .dti-stat-err { color: var(--dsw-alias-state-error-primary); }
    .dti-stat-hint { font-size: 11px; color: var(--dsw-alias-label-tertiary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .dti-task-row { display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 12px 14px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 10px; background: var(--dsw-alias-bg-base); }
    .dti-task-main { cursor: pointer; }
    .dti-task-cols { display: flex; align-items: center; gap: 10px; flex: none; }
    .dti-task-time { font-size: 12px; color: var(--dsw-alias-label-tertiary); white-space: nowrap; }
    .dti-btn-sm { height: 26px; padding: 0 10px; font-size: 12px; }
    .dti-row-gap { display: flex; align-items: center; gap: 8px; flex: none; }
    .dti-detail { display: flex; flex-direction: column; gap: 14px; }
    .dti-detail-head { display: flex; flex-direction: column; gap: 4px; }
    .dti-detail-title { font-size: 16px; font-weight: 600; color: var(--dsw-alias-label-primary); margin: 0; }
    .dti-detail-pane { display: flex; flex-direction: column; gap: 8px; }
    .dti-kv { display: flex; gap: 12px; align-items: flex-start; padding: 8px 0;
      border-bottom: 0.5px solid var(--dsw-alias-border-l2); }
    .dti-k { font-size: 12px; color: var(--dsw-alias-label-tertiary); width: 96px; flex: none; }
    .dti-v { font-size: 13px; color: var(--dsw-alias-label-primary); word-break: break-word; }
    .dti-tasks-page { display: flex; flex-direction: column; gap: 18px; }
    .dti-detail-titlerow { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .dti-action { display: inline-flex; align-items: center; gap: 8px; }
    .dti-action-error { font-size: 11.5px; color: var(--dsw-alias-state-error-primary); }
    .dti-form { display: flex; flex-direction: column; gap: 14px; }
    .dti-field { display: flex; flex-direction: column; gap: 6px; }
    .dti-field-label { font-size: 12px; color: var(--dsw-alias-label-tertiary); }
    .dti-input, .dti-select, .dti-textarea { font-size: 13px; color: var(--dsw-alias-label-primary);
      background: var(--dsw-alias-bg-base); border: 0.5px solid var(--dsw-alias-border-l2);
      border-radius: 8px; padding: 7px 10px; font-family: inherit; box-sizing: border-box; }
    .dti-input:focus, .dti-select:focus, .dti-textarea:focus { outline: none; border-color: var(--dsw-alias-brand-primary); }
    .dti-input-time { width: 120px; }
    .dti-select { width: 120px; }
    .dti-textarea { resize: vertical; line-height: 19px; }
    .dti-days { display: flex; gap: 6px; }
    .dti-day { width: 30px; height: 30px; font-size: 12px; border-radius: 8px; cursor: pointer;
      color: var(--dsw-alias-label-secondary); background: var(--dsw-alias-bg-base);
      border: 0.5px solid var(--dsw-alias-border-l2); }
    .dti-day-on { color: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); }
    .dti-form-foot { display: flex; align-items: center; gap: 12px; }
    .dti-form-ok { font-size: 11.5px; color: var(--dsw-alias-state-success-primary); }
    .dti-tpl-section { display: flex; flex-direction: column; gap: 8px; }
    .dti-heat { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px;
      border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 10px; background: var(--dsw-alias-bg-base); }
    .dti-heat-grid { display: grid; grid-template-columns: repeat(28, 1fr); gap: 3px; }
    .dti-heat-cell { aspect-ratio: 1 / 1; border-radius: 3px;
      background: var(--dsw-alias-bg-l2); box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l2); }
    .dti-heat-l1 { background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 22%, var(--dsw-alias-bg-l2)); }
    .dti-heat-l2 { background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 45%, var(--dsw-alias-bg-l2)); }
    .dti-heat-l3 { background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 70%, var(--dsw-alias-bg-l2)); }
    .dti-heat-l4 { background: var(--dsw-alias-state-success-primary); }
    .dti-heat-cell[role="button"] { cursor: pointer; }
    .dti-heat-sel { box-shadow: inset 0 0 0 1.5px var(--dsw-alias-label-primary); }
    .dti-heat-foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .dti-notices { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px;
      border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 10px; background: var(--dsw-alias-bg-base); }
    .dti-notice-list { display: flex; flex-direction: column; gap: 6px; }
    .dti-notice-row { display: flex; align-items: center; gap: 8px; min-width: 0; }
    .dti-notice-title { font-size: 13px; color: var(--dsw-alias-label-primary); white-space: nowrap;
      overflow: hidden; text-overflow: ellipsis; flex: none; max-width: 260px; }
    .dti-notice-row .dti-card-meta { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .dti-pill-warn { color: var(--dsw-alias-state-warning-primary); border-color: var(--dsw-alias-state-warning-primary); }
    .dti-dayruns { display: flex; flex-direction: column; gap: 8px; }
    .dti-heat-legend { display: flex; align-items: center; gap: 3px; }
    .dti-heat-legend .dti-heat-cell { width: 10px; height: 10px; aspect-ratio: auto; }
    .dti-tpl-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 10px; }
    .dti-tpl-card { display: flex; flex-direction: column; gap: 8px; padding: 14px;
      border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 10px; background: var(--dsw-alias-bg-base); }
    .dti-tpl-head { display: flex; align-items: center; gap: 8px; }
    .dti-tpl-title { font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary); }
    .dti-tpl-summary { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary);
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .dti-tpl-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: auto; }
    .dti-pre { font-size: 12px; line-height: 18px; white-space: pre-wrap; margin: 0;
      color: var(--dsw-alias-label-primary); font-family: inherit; }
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
    .dti-section-label { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-tertiary); margin-top: 26px; }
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

  /** Write helper: one POST, JSON in, JSON out, errors surfaced verbatim. */
  function postJson(path, body) {
    return fetch(PAGE_ROUTE + path, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify(body || {}),
    }).then(async response => {
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.reason || payload.error || ('HTTP ' + response.status));
      return payload;
    });
  }

  /** A task action button that reports its own progress and failure. */
  function ActionButton({ label, onClick, primary, busyLabel }) {
    const [busy, setBusy] = React.useState(false);
    const [error, setError] = React.useState('');
    return h('span', { className: 'dti-action' },
      h('button', {
        className: 'dti-btn' + (primary ? ' dti-btn-primary' : '') + ' dti-btn-sm',
        type: 'button',
        disabled: busy,
        onClick: async () => {
          setBusy(true); setError('');
          try { await onClick(); }
          catch (e) { setError(e.message || String(e)); }
          finally { setBusy(false); }
        },
      }, busy ? (busyLabel || '…') : label),
      error ? h('span', { className: 'dti-action-error' }, error) : null);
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


  /** Small stat tile used by the board and the task overview. */
  function Stat({ label, value, hint, tone }) {
    return h('div', { className: 'dti-stat' },
      h('div', { className: 'dti-stat-label' }, label),
      h('div', { className: 'dti-stat-value' + (tone ? ' dti-stat-' + tone : '') }, String(value)),
      hint ? h('div', { className: 'dti-stat-hint' }, hint) : null);
  }

  function formatDuration(ms) {
    const value = Number(ms) || 0;
    if (value <= 0) return '—';
    if (value < 1000) return value + 'ms';
    const seconds = Math.round(value / 1000);
    if (seconds < 60) return seconds + 's';
    const minutes = Math.floor(seconds / 60);
    return minutes + 'm ' + (seconds % 60) + 's';
  }

  /**
   * Alerts built from real run records and task state. Severity decides the
   * colour; an empty list is a real answer, not a placeholder.
   */
  /** A label that names the actual condition, not a generic severity word. */
  function noticeLabel(notice) {
    if (notice.kind === 'failed') return t('failed');
    if (notice.kind === 'stale') return t('noticeStale');
    if (notice.kind === 'never') return t('noticeNever');
    if (notice.kind === 'paused') return t('paused');
    if (notice.kind === 'ended') return t('ended');
    return t('status');
  }

  function NoticesSection({ version }) {
    const state = useEndpoint('/notices', version);
    if (state.status !== 'ready') return null;
    const notices = Array.isArray(state.data?.notices) ? state.data.notices : [];
    const shown = notices.slice(0, 4);
    const rest = notices.length - shown.length;
    const tone = level => (level === 'error' ? ' dti-pill-err' : level === 'warn' ? ' dti-pill-warn' : '');
    return h('div', { className: 'dti-notices' },
      h('div', { className: 'dti-section-label' }, t('notices')),
      shown.length === 0
        ? h('div', { className: 'dti-empty-hint' }, t('noticesEmpty'))
        : h('div', { className: 'dti-notice-list' }, shown.map((notice, index) => h('div', {
            key: notice.kind + '-' + index,
            className: 'dti-notice-row',
          },
            h('span', { className: 'dti-pill' + tone(notice.level) }, noticeLabel(notice)),
            h('span', { className: 'dti-notice-title' }, notice.title),
            h('span', { className: 'dti-card-meta' }, notice.detail)))),
      rest > 0 ? h('div', { className: 'dti-empty-hint' }, t('noticeMore', { count: rest })) : null);
  }
  /**
   * Runs per day for the trailing window. Intensity comes from the real count
   * of run records; a day with no record stays at level 0 and is never
   * interpolated.
   */
  function HeatmapSection({ version, onPick, selected }) {
    const state = useEndpoint('/heatmap?days=28', version);
    if (state.status !== 'ready') return null;
    const cells = Array.isArray(state.data?.cells) ? state.data.cells : [];
    if (cells.length === 0) return null;
    const peak = cells.reduce((max, cell) => Math.max(max, cell.total), 0);
    const level = total => (total === 0 ? 0 : peak <= 1 ? 1 : Math.min(4, Math.ceil((total / peak) * 4)));
    return h('div', { className: 'dti-heat' },
      h('div', { className: 'dti-section-label' }, t('heatmap')),
      h('div', { className: 'dti-heat-grid' }, cells.map(cell => h('div', {
        key: cell.date,
        className: 'dti-heat-cell dti-heat-l' + level(cell.total) + (selected === cell.date ? ' dti-heat-sel' : ''),
        role: onPick ? 'button' : undefined,
        tabIndex: onPick ? 0 : undefined,
        onClick: onPick ? () => onPick(cell.date) : undefined,
        onKeyDown: onPick ? event => { if (event.key === 'Enter') onPick(cell.date); } : undefined,
        title: cell.date + ' · ' + cell.total + ' / ' + t('success') + ' ' + cell.success + ' · ' + t('failed') + ' ' + cell.failed,
      }))),
      h('div', { className: 'dti-heat-foot' },
        h('span', { className: 'dti-card-meta' }, t('heatmapHint')),
        h('span', { className: 'dti-heat-legend' },
          h('span', { className: 'dti-card-meta' }, t('legend')),
          [0, 1, 2, 3, 4].map(l => h('span', { key: l, className: 'dti-heat-cell dti-heat-l' + l })))));
  }

  /** Runs for one picked day; the list is a filter over real records, not a new query. */
  function DayRuns({ date, version }) {
    const state = useEndpoint('/runs', version);
    if (state.status !== 'ready') return null;
    const runs = (Array.isArray(state.data?.runs) ? state.data.runs : [])
      .filter(run => String(run.startedAt || "").slice(0, 10) === date);
    return h("div", { className: "dti-dayruns" },
      h("div", { className: "dti-section-label" }, t("dayRuns", { date })),
      runs.length === 0
        ? h("div", { className: "dti-empty-hint" }, t("dayEmpty"))
        : h("div", { className: "dti-page-body" }, runs.map((run, index) => h("div", { key: String(index), className: "dti-card" },
            h("div", { className: "dti-card-main" },
              h("div", { className: "dti-card-title" }, run.title || run.taskId || "—"),
              h("div", { className: "dti-card-meta" }, [formatTime(run.startedAt), t("duration") + " " + formatDuration(run.durationMs), t("steps") + " " + run.steps].filter(Boolean).join(" · "))),
            h("span", { className: "dti-pill" + (run.status === "success" ? " dti-pill-ok" : " dti-pill-err") },
              run.status === "success" ? t("success") : t("failed"))))));
  }
  /** Board: today's counters plus the newest reports and runs. */
  function BoardView({ version, onOpenReport, onOpenTask }) {
    const state = useEndpoint('/summary', version);
    const [pickedDay, setPickedDay] = React.useState('');
    return h(StateBlock, { state, onRetry: () => location.reload() }, data => {
      const cards = [
        { label: t('reports'), value: data.reportCount, hint: data.latestReport || '—' },
        { label: t('latestItems'), value: data.latestReportItems, hint: t('items', { count: data.latestReportItems }) },
        { label: t('taskTotal'), value: data.taskCount, hint: t('enabledTasks') + ' ' + data.enabledTasks },
        { label: t('totalRuns'), value: data.runCount, hint: t('success') + ' ' + data.successCount + ' · ' + t('failed') + ' ' + data.failureCount },
        { label: t('totalErrors'), value: data.totalErrors, hint: t('todayReport') + ' ' + data.todayRuns, tone: data.totalErrors > 0 ? 'err' : '' },
      ];
      return h('div', { className: 'dti-page-body' },
        h('div', { className: 'dti-stats' }, cards.map(card => h(Stat, { key: card.label, ...card }))),
        h(NoticesSection, { version }),
        // Clicking a cell toggles its day: the same click clears the filter, so
        // there is no separate "clear" control to find.
        h(HeatmapSection, { version, selected: pickedDay, onPick: day => setPickedDay(current => (current === day ? '' : day)) }),
        pickedDay ? h(DayRuns, { date: pickedDay, version }) : null,
        h(ReportsTab, { version, onOpen: onOpenReport }));
    });
  }

  /** One task row: the six columns the list needs, plus an inline action menu. */
  function TaskRow({ task, onOpen, onToggle }) {
    const [busy, setBusy] = React.useState(false);
    const [error, setError] = React.useState('');
    const statusLabel = task.status === 'active' ? t('enabled') : task.status === 'paused' ? t('paused') : t('ended');
    const pillClass = task.status === 'active' ? ' dti-pill-ok' : task.status === 'ended' ? ' dti-pill-err' : '';
    const toggle = async () => {
      setBusy(true); setError('');
      try { await onToggle(task); }
      catch (e) { setError(e.message || String(e)); }
      finally { setBusy(false); }
    };
    return h('div', { className: 'dti-task-row' },
      h('div', { className: 'dti-card-main dti-task-main', role: 'button', tabIndex: 0,
        onClick: () => onOpen(task),
        onKeyDown: event => { if (event.key === 'Enter') onOpen(task); } },
        h('div', { className: 'dti-card-title' }, task.title || task.id),
        h('div', { className: 'dti-card-meta' }, task.trigger || '—')),
      h('div', { className: 'dti-task-cols' },
        h('span', { className: 'dti-pill' + pillClass }, statusLabel),
        h('span', { className: 'dti-task-time' }, task.lastDelivery ? formatTime(task.lastDelivery.deliveredAt) : '—'),
        h('button', { className: 'dti-btn dti-btn-sm', type: 'button', disabled: busy, onClick: toggle },
          busy ? '…' : (task.status === 'active' ? t('paused') : t('enabled'))),
        error ? h('span', { className: 'dti-action-error' }, error) : null) );
  }


  const WEEKDAYS = [
    { value: 1, label: '一' }, { value: 2, label: '二' }, { value: 3, label: '三' },
    { value: 4, label: '四' }, { value: 5, label: '五' }, { value: 6, label: '六' },
    { value: 7, label: '日' },
  ];

  /**
   * Editable task configuration. The timing editor only builds the shapes the
   * host accepts (daily / weekly), so the payload never carries a rule the
   * service would reject.
   */
  function TaskConfigForm({ task, onSaved }) {
    const [title, setTitle] = React.useState(task.title || '');
    const [prompt, setPrompt] = React.useState(task.prompt || '');
    const [freq, setFreq] = React.useState(task.kind === 'weekly' ? 'weekly' : 'daily');
    const [time, setTime] = React.useState(task.time || '08:00');
    const [weekdays, setWeekdays] = React.useState(
      Array.isArray(task.weekdays) && task.weekdays.length > 0 ? task.weekdays : [1]);
    const [saving, setSaving] = React.useState(false);
    const [message, setMessage] = React.useState('');
    const [error, setError] = React.useState('');

    const toggleDay = day => {
      setWeekdays(current => current.includes(day)
        ? (current.length === 1 ? current : current.filter(d => d !== day))
        : [...current, day].sort((a, b) => a - b));
    };

    const buildTiming = () => {
      const clock = time.length === 5 ? time + ':00' : time;
      const zone = task.timeZone || 'Asia/Shanghai';
      if (freq === 'weekly') return { kind: 'weekly', weekly: { time: clock, time_zone: zone, weekdays } };
      return { kind: 'daily', daily: { time: clock, time_zone: zone } };
    };

    const save = async () => {
      setSaving(true); setError(''); setMessage('');
      try {
        await postJson('/task/save', {
          id: task.id,
          title: title.trim(),
          prompt: prompt.trim(),
          timing: buildTiming(),
          ...(task.updatedAt ? { expectedUpdatedAt: task.updatedAt } : {}),
        });
        setMessage(t('saved'));
        onSaved && onSaved();
      } catch (e) {
        setError(e.message || String(e));
      } finally { setSaving(false); }
    };

    return h('div', { className: 'dti-form' },
      h('label', { className: 'dti-field' },
        h('span', { className: 'dti-field-label' }, t('taskTitle')),
        h('input', { className: 'dti-input', value: title, maxLength: 120,
          onChange: event => setTitle(event.target.value) })),
      h('label', { className: 'dti-field' },
        h('span', { className: 'dti-field-label' }, t('taskPrompt')),
        h('textarea', { className: 'dti-textarea', rows: 6, value: prompt,
          onChange: event => setPrompt(event.target.value) })),
      h('div', { className: 'dti-field' },
        h('span', { className: 'dti-field-label' }, t('trigger')),
        h('div', { className: 'dti-row-gap' },
          h('select', { className: 'dti-select', value: freq, onChange: event => setFreq(event.target.value) },
            h('option', { value: 'daily' }, t('freqDaily')),
            h('option', { value: 'weekly' }, t('freqWeekly'))),
          h('input', { className: 'dti-input dti-input-time', type: 'time', value: time,
            onChange: event => setTime(event.target.value) }))),
      freq === 'weekly'
        ? h('div', { className: 'dti-field' },
            h('span', { className: 'dti-field-label' }, t('weekdays')),
            h('div', { className: 'dti-days' }, WEEKDAYS.map(day => h('button', {
              key: day.value,
              type: 'button',
              className: 'dti-day' + (weekdays.includes(day.value) ? ' dti-day-on' : ''),
              onClick: () => toggleDay(day.value),
            }, day.label))))
        : null,
      h('div', { className: 'dti-form-foot' },
        h('button', { className: 'dti-btn dti-btn-primary', type: 'button', disabled: saving, onClick: save },
          saving ? t('saving') : t('save')),
        message ? h('span', { className: 'dti-form-ok' }, message) : null,
        error ? h('span', { className: 'dti-action-error' }, error) : null));
  }

  function TaskDetail({ task, onBack, version, onChanged }) {
    const [pane, setPane] = React.useState('overview');
    const runsState = useEndpoint('/runs?taskId=' + encodeURIComponent(task.id), version);
    const panes = [
      { value: 'overview', label: t('overview') },
      { value: 'config', label: t('config') },
      { value: 'runs', label: t('runs') },
    ];
    let body;
    if (pane === 'config') {
      body = h(TaskConfigForm, { task, onSaved: onChanged });
    } else if (pane === 'runs') {
      body = h(StateBlock, { state: runsState, onRetry: () => location.reload() }, data => {
        const runs = Array.isArray(data.runs) ? data.runs : [];
        if (runs.length === 0) return h(Empty, { title: t('noRunRecord') });
        return h('div', { className: 'dti-detail-pane' }, runs.map((run, index) => h('div', { key: String(index), className: 'dti-card' },
          h('div', { className: 'dti-card-main' },
            h('div', { className: 'dti-card-title' }, (run.status === 'success' ? '● ' : '● ') + (run.title || task.title)),
            h('div', { className: 'dti-card-meta' }, [formatTime(run.startedAt), t('duration') + ' ' + formatDuration(run.durationMs), t('steps') + ' ' + run.steps, t('toolCalls') + ' ' + run.toolCalls].filter(Boolean).join(' · '))),
          run.errorCount > 0 ? h('span', { className: 'dti-pill dti-pill-err' }, t('errors', { count: run.errorCount })) : null)));
      });
    } else {
      body = h('div', { className: 'dti-detail-pane' },
        h('div', { className: 'dti-stats' },
          h(Stat, { label: t('status'), value: task.status === 'active' ? t('enabled') : t('paused') }),
          h(Stat, { label: t('nextRun'), value: task.nextRunAt ? formatTime(task.nextRunAt) : '—' }),
          h(Stat, { label: t('lastResult'), value: task.lastDelivery ? formatTime(task.lastDelivery.deliveredAt) : t('notRunYet') }),
          h(Stat, { label: t('schedule'), value: task.trigger || '—' })),
        h('div', { className: 'dti-section-label' }, t('execEnv')),
        h('div', { className: 'dti-kv' }, h('span', { className: 'dti-k' }, t('runMode'))), h('span', { className: 'dti-v' }, task.agentPreset || '—')),
        h('div', { className: 'dti-kv' }, h('span', { className: 'dti-k' }, t('workspace')), h('span', { className: 'dti-v' }, t('followDefault'))),
        h('div', { className: 'dti-kv' }, h('span', { className: 'dti-k' }, t('presetKey')), h('span', { className: 'dti-v' }, task.id));
    }
    return h('div', { className: 'dti-detail' },
      h('div', null, h('button', { className: 'dti-btn', type: 'button', onClick: onBack }, '← ' + t('back'))),
      h('div', { className: 'dti-detail-head' },
        h('div', { className: 'dti-detail-titlerow' },
          h('h2', { className: 'dti-detail-title' }, task.title || task.id),
          h('div', { className: 'dti-row-gap' },
            h(ActionButton, { label: t('runNow'), primary: true, busyLabel: t('running'),
              onClick: async () => { await postJson('/task/action', { id: task.id, action: 'run' }); onChanged && onChanged(); } }),
            h(ActionButton, { label: task.status === 'active' ? t('pause') : t('resume'),
              onClick: async () => { await postJson('/task/action', { id: task.id, action: task.status === 'active' ? 'pause' : 'resume' }); onChanged && onChanged(); } }),
            // Deleting is the only destructive action here, so it asks first.
            h(ActionButton, { label: t('delete'), busyLabel: t('deleting'),
              onClick: async () => {
                if (typeof window !== 'undefined' && !window.confirm(t('deleteConfirm', { title: task.title || task.id }))) return;
                await postJson('/task/action', { id: task.id, action: 'delete' });
                onBack && onBack();
                onChanged && onChanged();
              } }))),
        h('div', { className: 'dti-card-meta' }, task.trigger || '')),
      h(SegmentedControl, { id: 'dti-task-panes', value: pane, options: panes, label: t('overview'), disabled: false, onChange: setPane }),
      body);
  }

  function TasksView({ version, onRefresh }) {
    const state = useEndpoint('/tasks', version);
    const [open, setOpen] = React.useState(null);
    // The row switch writes through the same endpoint the detail page uses, so
    // both surfaces share one contract and one failure path.
    const toggle = async task => {
      const action = task.status === 'active' ? 'pause' : 'resume';
      await postJson('/task/action', { id: task.id, action });
      onRefresh && onRefresh();
    };
    if (open) return h(TaskDetail, { task: open, version, onBack: () => setOpen(null), onChanged: onRefresh });
    return h('div', { className: 'dti-tasks-page' },
      h(StateBlock, { state, onRetry: () => location.reload() }, data => {
        if (data && data.unavailable) return h(Empty, { title: t('scheduleUnavailable') });
        const tasks = Array.isArray(data.tasks) ? data.tasks : [];
        if (tasks.length === 0) return h(Empty, { title: t('tasksEmpty'), hint: t('tasksHint') });
        return h('div', { className: 'dti-page-body' }, tasks.map(task =>
          h(TaskRow, { key: task.id || task.title, task, onOpen: setOpen, onToggle: toggle })));
      }),
      h(TemplatesSection, { version, onRefresh }));
  }

  function RunsView({ version }) {
    const state = useEndpoint('/runs', version);
    return h(StateBlock, { state, onRetry: () => location.reload() }, data => {
      const runs = Array.isArray(data.runs) ? data.runs : [];
      if (runs.length === 0) return h(Empty, { title: t('noRunRecord'), hint: t('logsHint') });
      return h('div', { className: 'dti-page-body' }, runs.map((run, index) => h('div', { key: String(index), className: 'dti-card' },
        h('div', { className: 'dti-card-main' },
          h('div', { className: 'dti-card-title' }, (run.status === 'success' ? '● ' : '● ') + (run.title || run.taskId)),
          h('div', { className: 'dti-card-meta' }, [formatTime(run.startedAt), t('duration') + ' ' + formatDuration(run.durationMs), t('steps') + ' ' + run.steps].filter(Boolean).join(' · '))),
        h('span', { className: 'dti-pill' + (run.status === 'success' ? ' dti-pill-ok' : ' dti-pill-err') },
          run.status === 'success' ? t('success') : t('failed')))));
    });
  }

  /**
   * Templates are a section under the task list, not its own tab: CapGen puts
   * them there because adding a template is the main way a task gets created.
   * Rendered as a grid of cards so a two-line summary does not get truncated
   * into a single row.
   */
  function TemplatesSection({ version, onRefresh }) {
    const state = useEndpoint('/templates', version);
    const [busyId, setBusyId] = React.useState('');
    const [error, setError] = React.useState('');
    const add = async templateId => {
      setBusyId(templateId); setError('');
      try {
        await postJson('/task/from-template', { templateId });
        onRefresh && onRefresh();
      } catch (e) { setError(e.message || String(e)); }
      finally { setBusyId(''); }
    };
    if (state.status === 'error') return null;
    const templates = state.status === 'ready' && Array.isArray(state.data?.templates) ? state.data.templates : [];
    return h('div', { className: 'dti-tpl-section' },
      h('div', { className: 'dti-section-label' }, t('sectionTemplates')),
      templates.length === 0
        ? h('div', { className: 'dti-empty-hint' }, t('noTemplatesHint'))
        : h('div', { className: 'dti-tpl-grid' }, templates.map(tpl => h('div', { key: tpl.id, className: 'dti-tpl-card' },
            h('div', { className: 'dti-tpl-head' },
              h('span', { className: 'dti-tpl-title' }, tpl.title),
              tpl.category ? h('span', { className: 'dti-pill' }, tpl.category) : null),
            h('div', { className: 'dti-tpl-summary' }, tpl.summary || '—'),
            h('div', { className: 'dti-tpl-foot' },
              h('span', { className: 'dti-card-meta' }, [tpl.builtin ? t('builtin') : t('manual'), tpl.trigger].filter(Boolean).join(' · ')),
              h('button', {
                className: 'dti-btn dti-btn-primary dti-btn-sm',
                type: 'button',
                disabled: !tpl.timing || busyId === tpl.id,
                onClick: () => add(tpl.id),
              }, busyId === tpl.id ? '…' : '+ ' + t('addTemplate')))))),
      error ? h('div', { className: 'dti-action-error' }, error) : null);
  }

  function DtiDailyPage() {
    ensureStyle();
    const [tab, setTab] = React.useState('board');
    const [version, setVersion] = React.useState(0);
    const [openDate, setOpenDate] = React.useState('');

    const options = [
      { value: 'board', label: t('viewBoard') },
      { value: 'tasks', label: t('viewTasks') },
      { value: 'runs', label: t('viewRuns') },
    ];

    let body;
    if (tab === 'board') {
      body = openDate
        ? h(ReportView, { date: openDate, onBack: () => setOpenDate('') })
        : h(BoardView, { version, onOpenReport: setOpenDate });
    } else if (tab === 'tasks') body = h(TasksView, { version, onRefresh: () => setVersion(v => v + 1) });
    else body = h(RunsView, { version });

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
