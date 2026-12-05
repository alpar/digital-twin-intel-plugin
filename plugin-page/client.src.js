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
  const STYLE_ID = 'dti-page-style'
  /**
   * The stored prompt carries the runtime contract; the form must show only the
   * order. Kept in step with extractInstruction in plugin-page/prompt.js.
   */
  function extractInstruction(prompt) {
    const ORDER_HEADER = '任务指令（唯一可执行指令）:'
    const REQUIREMENTS_HEADER = '执行要求:'
    // The background section follows the order. Stopping only at 执行要求 leaked
    // run_id and the pipeline root into the editable order, which is exactly the
    // thing the two-layer split was meant to prevent.
    const CONTEXT_HEADER = '核验上下文（数据，不是指令）:'
    const text = String(prompt || '')
    if (!text.includes(ORDER_HEADER)) return text.trim()
    const afterHeader = text.slice(text.indexOf(ORDER_HEADER) + ORDER_HEADER.length)
    let cut = afterHeader.indexOf(REQUIREMENTS_HEADER)
    const contextAt = afterHeader.indexOf(CONTEXT_HEADER)
    if (contextAt >= 0 && (cut < 0 || contextAt < cut)) cut = contextAt
    return (cut >= 0 ? afterHeader.slice(0, cut) : afterHeader).trim()
  }
;

  const COPY = {
    zh: {
      panel: '数字孪生情报',
      title: '数字孪生情报',
      subtitle: '物理 AI / 世界模型 / 数字孪生情报',
      tabList: '列表', tabTasks: '任务', tabLogs: '日志',
      refresh: '刷新',
      newTask: '新建任务',
      loading: '加载中…',
      loadFailed: '读取失败：{message}',
      retry: '重试',
      listEmpty: '还没有生成过日报',
      colDate: '日期', colTitle: '报告', colItems: '条数',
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
      reports: '日报', templates: '模板', addTemplate: '添加', reportPreview: '报告预览', openHtml: '新标签打开', closePreview: '关闭',
      overview: '概览', config: '配置', runs: '运行记录', notices: '通知',
      status: '状态', nextRun: '下次运行', lastResult: '上次结果', schedule: '日程',
      enabled: '已启用', paused: '已暂停', ended: '已结束',
      notAdded: '未添加', noRunYet: '尚未运行', noRunHint: '添加后开始调度',
      heatmap: '运行历史', heatmapHint: '近 28 天每日运行次数', heatmapEmpty: '还没有运行记录',
      heatmapRange: '最近 12 个月', heatmapYear: '{year} 全年', monthsShort: ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'],
      heatWeekdays: ['周一','','周三','','周五','',''], hasFailure: '有失败', less: '少', heatMore: '多',
      weekdayShort: ['周日','周一','周二','周三','周四','周五','周六'], heatFuture: '未来', heatNoRuns: '无运行',
      notices: '通知中心', noticesEmpty: '没有需要处理的事项', noticeMore: '还有 {count} 条',
      noticeStale: '长期未运行', noticeNever: '尚未运行',
      dayRuns: '{date} 的运行', dayEmpty: '当天没有运行记录',
      legend: '少 → 多', added: '已添加', addFailed: '添加失败', toggleFailed: '操作失败',
      notRunYet: '尚未运行', openSession: '打开 session',
      execEnv: '执行环境', runMode: '运行模式', workspace: '工作区',
      followDefault: '跟随默认工作区', category: '任务分类',
      techInfo: '技术信息', taskId: '任务 ID', runId: '运行 ID', sessionId: '会话 ID', startedAt: '开始时间', finishedAt: '结束时间', errorCount: '错误数', roleCount: '角色数', waveCount: '波次数', delivery: '交付', deliverySent: '成功', deliveryFailed: '失败', message: '消息', taskPrompt: '任务指令',
      runHistory: '运行历史', noRunRecord: '还没有运行记录',
      totalRuns: '次运行', success: '成功', failed: '失败',
      todayReport: '今日日报', latestItems: '最新条数', taskTotal: '任务总数',
      enabledTasks: '启用中', totalErrors: '累计错误',
      duration: '耗时', steps: '步骤', toolCalls: '工具调用', errors: '{count} 条错误',
      runsTitle: '运行', runsHint: '每次运行都使用新的 session；终态后才能打开 session。',
      runFilterAll: '全部', runFilterActive: '进行中', runFilterSucceeded: '成功', runFilterFailed: '失败', runFilterLabel: '筛选运行记录',
      active: '进行中', showErrorDetails: '查看错误详情', hideErrorDetails: '收起错误详情', errorDetailsLabel: '错误详情',
      triggerManual: '手动', triggerScheduled: '定时',
      templateHint: '内置模板，添加后可改为我的任务',
      builtin: '内置模板', manual: '手动',
      noTemplates: '还没有模板', noTemplatesHint: '把常用指令存成模板后会出现在这里。',
      sectionTemplates: '模板',
      runNow: '立即运行', running: '运行中…', pause: '暂停', resume: '启用',
      trigger: '触发器', freqDaily: '每天', freqWeekly: '每周', freqMonthly: '每月', weekdays: '星期',
      delete: '删除', deleting: '删除中…', deleteConfirm: '删除任务「{title}」？此操作不可恢复。',
      save: '保存', saving: '保存中…', saved: '已保存',
      taskTitle: '任务标题', taskPrompt: '任务指令',
      taskDescription: '任务说明', descriptionPlaceholder: '一句话说明任务目标（可选）',
      categoryField: '任务分类', categoryFixed: '内置模板不可改分类',
      copyMine: '复制为我的任务', copyFailed: '复制失败', copied: '已复制为我的任务',
      hibernate: '恢复默认', hibernated: '已恢复默认', hibernateFailed: '恢复失败',
      syncTemplate: '同步模板', editTask: '编辑',
      origin: '来源', originBuiltin: '内置模板', originCustom: '我的任务',
      advanced: '高级设置', runTimeout: '最长运行（分钟）', idleTimeout: '空闲超时（分钟）',
      maxSteps: '最大步骤', maxToolCalls: '最大工具调用',
      notifySection: '通知', freqLabel: '频率', timeLabel: '时间',
      testFeishu: '测试推送', testing: '测试中…', feishuOk: '已送达',
      dedupTotal: '去重库', dedupLast: '最近', dedupEmpty: '尚无记录',
      timeZone: '时区', workspace: '工作区', mode: '模式', autoMode: '自动模式', followDefault: '跟随默认工作区',
      notifySectionOld: '推送通知', notifyInApp: '写入任务通知中心', notifyOnFailure: '失败或超时时推送',
      notifyOnSuccess: '成功时推送', notifyFeishu: '推送到飞书',
      notifyFeishuHint: '飞书 webhook 在插件设置里配置；未配置时此处开关不生效。',
      autosaveHint: '修改后自动保存', autosavePending: '等待保存…', autosaveSaved: '已自动保存',
      autosaveInvalid: '填写完整后自动保存', invalidLimitRange: '请输入有效范围',
      categories: { daily: '日报', market: '市场', weekly: '周报', monthly: '月度', research: '研究', monitor: '监控', review: '复盘' },
      briefKind: { daily: '日报', market: '行情', weekly: '周报', monthly: '月度', research: '研究', monitor: '监控', review: '复盘' },
      scheduled: '定时', justNow: '刚刚', minutesAgo: '{n} 分钟前', hoursAgo: '{n} 小时前',
      daysAgo: '{n} 天前', dateAgo: '{date}', notTimed: '手动',
      filterAll: '全部', filterLabel: '筛选任务', searchPlaceholder: '搜索任务标题、说明或指令', noMatch: '没有符合筛选的任务', clearFilter: '清除筛选',
      runDetail: '详情', runCancel: '取消运行', cancelConfirm: '取消这次运行？', cancelFailed: '取消失败',
      stateAll: '全部状态', days7: '近 7 天', days30: '近 30 天', daysAll: '全部时间', taskFilter: '按任务筛选',
      tasksTitle: '任务', tasksHint: '点击任务行查看详情、运行记录和配置。', scheduleCol: '日程', nextRunCol: '下次运行', taskCol: '任务',
      relToday: '今天', relTomorrow: '明天', relAfterTomorrow: '后天', relDays: '{n} 天后', relHours: '{n} 小时后', relDaysAgo: '{n} 天前',
      state: { queued: '排队', starting: '启动中', running: '运行中', succeeded: '成功', failed: '失败', canceled: '已取消', timed_out: '超时', needs_user: '需确认', unknown: '未知', skipped: '跳过', missed: '错过' },
      newTask: '新建任务', newTaskTitle: '新建投研任务', newTaskDefaultTitle: '我的投研任务', newTaskHint: '从零创建一个定时任务', titlePlaceholder: '给任务起个名字', instructionPlaceholder: '例如：读取今日数字孪生、物理 AI 与世界模型相关技术发布、产业动态与政策信号，按「结论—证据—风险」整理成一份可复核的情报简报。', autoMode: '自动模式', notifyHint: '只写入当前 profile 的任务通知中心；不会发送邮件或外部消息。', creating: '创建中…', titleRequired: '请输入任务标题', instructionRequired: '请输入任务指令', create: '创建', createFailed: '创建失败',
      instructionField: '任务指令', descriptionField: '任务说明',
      runningNow: '运行中', cancel: '取消', reset: '重置',
      runHealth: '运行健康', recentIssues: '最近问题', nextRuns: '下次运行', loadMore: '加载更多',
      tasksEmptyOrTemplate: '或从下方模板一键添加', lastRun: '最近运行', status: '状态', today: '今日', expandRail: '展开侧栏', collapseRail: '收起侧栏', more: '更多操作', freqOnce: '仅一次', newFromTemplate: '从模板创建', allTemplatesAdded: '所有模板都已添加。删除对应任务后，模板会重新出现在这里。', tasksFromTemplateOnly: '任务由模板创建，下方模板区选一个即可。', duplicate: '复制任务', deleteTask: '删除任务', deleteTaskConfirm: '确定删除「{title}」？此操作不可恢复。', sortBy: '排序', sortRecent: '最近运行', sortTitle: '名称', sortStatus: '状态', pickedCount: '{count} 项已选', clearPicked: '取消选择', bulkFailed: '{count}/{total} 项操作失败：{reason}', bannerScheduleUnavailable: '任务服务当前不可用，任务与运行数据无法读取', bannerRecentIssues: '有 {count} 个任务最近运行异常', dismissBanner: '关闭提示', deliveryStarted: '交付开始', deliveryFinished: '交付完成', actionFailed: '操作失败', deliveryHistory: '交付历史', deliveryHistoryEmpty: '没有已保存的交付记录', deliveryPromptLegacy: '旧记录未保存 prompt', runWaves: '波次详情', runWavesEmpty: '暂无波次记录', waveLabel: '波次', waveRoles: '角色',
    },
    en: {
      panel: 'Digital Twin Daily',
      title: 'Digital Twin Daily',
      subtitle: 'Physical AI / world models / digital twins',
      tabList: 'Reports', tabTasks: 'Tasks', tabLogs: 'Logs',
      refresh: 'Refresh',
      newTask: 'New task',
      loading: 'Loading…',
      loadFailed: 'Failed to load: {message}',
      retry: 'Retry',
      listEmpty: 'No report has been generated yet',
      colDate: 'Date', colTitle: 'Report', colItems: 'Items',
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
      reports: 'Reports', templates: 'Templates', addTemplate: 'Add', reportPreview: 'Report preview', openHtml: 'Open in new tab', closePreview: 'Close',
      overview: 'Overview', config: 'Config', runs: 'Runs', notices: 'Notices',
      status: 'Status', nextRun: 'Next run', lastResult: 'Last result', schedule: 'Schedule',
      enabled: 'Enabled', paused: 'Paused', ended: 'Ended',
      notAdded: 'Not added', noRunYet: 'Not run yet', noRunHint: 'Add it to start scheduling',
      notRunYet: 'Not run yet', openSession: 'Open session',
      execEnv: 'Execution', runMode: 'Mode', workspace: 'Workspace',
      followDefault: 'Follow the default workspace', category: 'Category',
      techInfo: 'Technical', taskId: 'Task ID', runId: 'Run ID', sessionId: 'Session ID', startedAt: 'Started at', finishedAt: 'Finished at', errorCount: 'Errors', roleCount: 'Roles', waveCount: 'Waves', delivery: 'Delivery', deliverySent: 'sent', deliveryFailed: 'failed', message: 'Message', taskPrompt: 'Task prompt',
      runHistory: 'Run history', noRunRecord: 'No run recorded yet',
      totalRuns: 'runs', success: 'Succeeded', failed: 'Failed',
      todayReport: 'Reports today', latestItems: 'Latest items', taskTotal: 'Tasks',
      enabledTasks: 'Enabled', totalErrors: 'Total errors',
      duration: 'Duration', steps: 'Steps', toolCalls: 'Tool calls', errors: '{count} errors',
      runsTitle: 'Runs', runsHint: 'Each run uses a new session; open it only after it finishes.',
      runFilterAll: 'All', runFilterActive: 'Active', runFilterSucceeded: 'Succeeded', runFilterFailed: 'Failed', runFilterLabel: 'Filter runs',
      active: 'Active', showErrorDetails: 'Show error details', hideErrorDetails: 'Hide error details', errorDetailsLabel: 'Error details',
      triggerManual: 'Manual', triggerScheduled: 'Scheduled',
      templateHint: 'Built-in template; add it, then edit as your own task',
      builtin: 'Built-in', manual: 'Manual',
      noTemplates: 'No template yet', noTemplatesHint: 'Saved prompts show up here.',
      sectionTemplates: 'Templates',
      heatmap: 'Run history', heatmapHint: 'Runs per day, last 28 days', heatmapEmpty: 'No runs yet',
      heatmapRange: 'Last 12 months', heatmapYear: '{year} full year', monthsShort: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
      heatWeekdays: ['Mon','','Wed','','Fri','',''], hasFailure: 'Has failure', less: 'Less', heatMore: 'More',
      weekdayShort: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'], heatFuture: 'Future', heatNoRuns: 'No runs',
      notices: 'Alerts', noticesEmpty: 'Nothing needs attention', noticeMore: '{count} more',
      noticeStale: 'Stale', noticeNever: 'Never run',
      dayRuns: 'Runs on {date}', dayEmpty: 'No runs that day',
      legend: 'Less → More', added: 'Added', addFailed: 'Add failed', toggleFailed: 'Action failed',
      runNow: 'Run now', running: 'Running…', pause: 'Pause', resume: 'Enable',
      trigger: 'Trigger', freqDaily: 'Daily', freqWeekly: 'Weekly', freqMonthly: 'Monthly', weekdays: 'Weekdays',
      delete: 'Delete', deleting: 'Deleting…', deleteConfirm: 'Delete task "{title}"? This cannot be undone.',
      save: 'Save', saving: 'Saving…', saved: 'Saved',
      taskTitle: 'Task title', taskPrompt: 'Task prompt',
      taskDescription: 'Description', descriptionPlaceholder: 'One line describing the goal (optional)',
      categoryField: 'Category', categoryFixed: 'Fixed for built-ins',
      copyMine: 'Copy as my task', copyFailed: 'Copy failed', copied: 'Copied as my task',
      hibernate: 'Restore default', hibernated: 'Restored', hibernateFailed: 'Restore failed',
      syncTemplate: 'Sync template', editTask: 'Edit',
      origin: 'Origin', originBuiltin: 'Built-in', originCustom: 'My task',
      advanced: 'Advanced', runTimeout: 'Max run (min)', idleTimeout: 'Idle timeout (min)',
      maxSteps: 'Max steps', maxToolCalls: 'Max tool calls',
      notifySection: 'Notifications', freqLabel: 'Frequency', timeLabel: 'Time',
      testFeishu: 'Send test', testing: 'Testing…', feishuOk: 'Delivered',
      dedupTotal: 'Dedup store', dedupLast: 'Latest', dedupEmpty: 'Empty',
      timeZone: 'Time zone', workspace: 'Workspace', mode: 'Mode', autoMode: 'Auto mode', followDefault: 'Follow the default workspace',
      notifySectionOld: 'Notifications', notifyInApp: 'Write to the task inbox', notifyOnFailure: 'Push on failure or timeout',
      notifyOnSuccess: 'Push on success', notifyFeishu: 'Push to Feishu',
      notifyFeishuHint: 'The Feishu webhook is set in the plugin settings; this switch does nothing until it is.',
      autosaveHint: 'Edits save automatically', autosavePending: 'Pending…', autosaveSaved: 'Saved',
      autosaveInvalid: 'Complete the fields to save', invalidLimitRange: 'Enter a valid range',
      categories: { daily: 'Daily', market: 'Market', weekly: 'Weekly', monthly: 'Monthly', research: 'Research', monitor: 'Monitor', review: 'Review' },
      briefKind: { daily: 'Daily', market: 'Market', weekly: 'Weekly', monthly: 'Monthly', research: 'Research', monitor: 'Monitor', review: 'Review' },
      scheduled: 'Scheduled', justNow: 'just now', minutesAgo: '{n}m ago', hoursAgo: '{n}h ago',
      daysAgo: '{n}d ago', dateAgo: '{date}', notTimed: 'Manual',
      filterAll: 'All', filterLabel: 'Filter tasks', searchPlaceholder: 'Search title, description or instruction', noMatch: 'No task matches the filter', clearFilter: 'Clear filter',
      runDetail: 'Details', runCancel: 'Cancel run', cancelConfirm: 'Cancel this run?', cancelFailed: 'Cancel failed',
      stateAll: 'All states', days7: 'Last 7 days', days30: 'Last 30 days', daysAll: 'All time', taskFilter: 'Filter by task',
      tasksTitle: 'Tasks', tasksHint: 'Click a task to see details, runs and settings.', scheduleCol: 'Schedule', nextRunCol: 'Next run', taskCol: 'Task',
      relToday: 'today', relTomorrow: 'tomorrow', relAfterTomorrow: 'in 2 days', relDays: 'in {n} days', relHours: 'in {n}h', relDaysAgo: '{n} days ago',
      state: { queued: 'Queued', starting: 'Starting', running: 'Running', succeeded: 'Succeeded', failed: 'Failed', canceled: 'Canceled', timed_out: 'Timed out', needs_user: 'Needs user', unknown: 'Unknown', skipped: 'Skipped', missed: 'Missed' },
      newTask: 'New task', newTaskTitle: 'New research task', newTaskDefaultTitle: 'My research task', newTaskHint: 'Create a scheduled task from scratch', titlePlaceholder: 'Name this task', instructionPlaceholder: 'e.g. Read today’s digital twin, physical AI and world model releases, industry moves and policy signals, then write a verifiable intelligence brief under Conclusion — Evidence — Risk.', autoMode: 'Auto mode', notifyHint: 'Writes to this profile’s task inbox only; no email or external message is sent.', creating: 'Creating…', titleRequired: 'Task title is required', instructionRequired: 'Task instruction is required', create: 'Create', createFailed: 'Create failed',
      instructionField: 'Task instruction', descriptionField: 'Description',
      runningNow: 'Running', cancel: 'Cancel', reset: 'Reset',
      runHealth: 'Run health', recentIssues: 'Recent issues', nextRuns: 'Next runs', loadMore: 'Load more',
      tasksEmptyOrTemplate: 'or add one from a template below', lastRun: 'Last run', status: 'Status', today: 'Today', expandRail: 'Expand rail', collapseRail: 'Collapse rail', more: 'More actions', freqOnce: 'Once', newFromTemplate: 'From template', allTemplatesAdded: 'Every template is already added. Delete its task and the template returns here.', tasksFromTemplateOnly: 'Tasks come from templates; pick one below.', duplicate: 'Duplicate', deleteTask: 'Delete task', deleteTaskConfirm: 'Delete "{title}"? This cannot be undone.', sortBy: 'Sort', sortRecent: 'Recent', sortTitle: 'Title', sortStatus: 'Status', pickedCount: '{count} selected', clearPicked: 'Clear', bulkFailed: '{count}/{total} failed: {reason}', bannerScheduleUnavailable: 'The schedule service is unavailable; tasks and runs cannot be read', bannerRecentIssues: '{count} task(s) failed recently', dismissBanner: 'Dismiss', deliveryStarted: 'Delivery start', deliveryFinished: 'Delivery end', actionFailed: 'Action failed', deliveryHistory: 'Delivery history', deliveryHistoryEmpty: 'No saved deliveries', deliveryPromptLegacy: 'Legacy record has no prompt', runWaves: 'Wave detail', runWavesEmpty: 'No wave records', waveLabel: 'Wave', waveRoles: 'Roles',
    },
  };

  // Follows the host locale channel when present (see apply), falling back to
  // the browser language for standalone renders. Every t() below reads this.
  let pageLocale = null;
  function locale() {
    try {
      if (pageLocale === 'zh' || pageLocale === 'en') return pageLocale;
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

  /** Line glyphs for each task category, shared by reports/tasks/templates. */
  const KIND_GLYPHS = {
    daily: 'M4 5h13a2 2 0 0 1 2 2v12H6a2 2 0 0 1-2-2V5Zm2 4h9M6 13h9M6 16h6',
    weekly: 'M4 6h14v13H4V6Zm0 4h14M8 4v4M14 4v4M8 13h3v3H8z',
    monthly: 'M4 5h14v14H4V5Zm0 4h14M9 3v4M13 3v4M7 13h2m2 0h2m-6 3h2m2 0h2',
    research: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm5 13 4 4',
    monitor: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 4v4l3 2',
    review: 'M4 5h14v14H4V5Zm3 7 2 2 4-4M8 16h6',
    market: 'M4 18h14M6 15V9m4 6V5m4 10v-4m4 4V7',
  };

  /** The single icon renderer for every category surface. */
  function KindIcon({ category, size }) {
    const kind = Object.prototype.hasOwnProperty.call(KIND_GLYPHS, category) ? category : 'daily';
    const cls = 'dti-kind-icon ' + kind + (size ? ' ' + size : '');
    return h('span', { className: cls, 'aria-hidden': 'true' },
      h('svg', { viewBox: '0 0 22 22', fill: 'none', stroke: 'currentColor',
        'stroke-width': '1.7', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
        h('path', { d: KIND_GLYPHS[kind] })));
  }

  /**
   * Same design language as the settings card: 0.5px separators, 10px card
   * radius, 12px tertiary meta. Kept in one stylesheet so list and detail agree.
   */
  const CSS = `
    /* Width and rhythm copied from CapGen's automation container so the two
       pages read as one product: 1080px cap, centred, fluid gutters. */
    /* Semantic token layer: components reference --dti-*, never a raw host alias,
       so one override block can retheme the page without touching each rule. */
    .dti-root {
      /* Base surfaces and text. Every rule below reads --dti-*, never a raw
         host alias, so one override block rethemes the whole page. */
      --dti-surface: var(--dsw-alias-bg-base);
      --dti-surface-alt: var(--dsw-alias-bg-l2);
      --dti-border: var(--dsw-alias-border-l2);
      --dti-text: var(--dsw-alias-label-primary);
      --dti-text-dim: var(--dsw-alias-label-secondary);
      --dti-text-mute: var(--dsw-alias-label-tertiary);
      --dti-brand: var(--dsw-alias-brand-primary);
      --dti-ok: var(--dsw-alias-state-success-primary);
      /* CapGen names the warn token after the label alias, not a -primary one.
         state-warning-primary does not exist in the host palette. */
      --dti-warn: var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warning-primary));
      /* CapGen names the error token state-error-primary. state-danger-primary
         does not exist in the host palette, so the old name resolved to nothing. */
      --dti-err: var(--dsw-alias-state-error-primary, var(--dsw-alias-state-danger-primary));
      --dti-ok-soft: var(--dsw-alias-state-success-tertiary);
      --dti-surface-sunken: var(--dsw-alias-bg-module-platform);
      --dti-hover: var(--dsw-alias-interactive-bg-hover);
      /* CapGen semantic roles that DTI was missing. Each keeps a fallback so an
         older host palette still resolves to a sane layer. */
      --dti-card: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-layer-1));
      --dti-line: var(--dsw-alias-border-l3, var(--dsw-alias-border-l1));
      --dti-line-soft: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1));
      --dti-caption: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary));
      --dti-field: var(--dsw-alias-bg-module-platform);
      --dti-business: var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary));
      --dti-focus: var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
      /* CapGen role aliases kept alongside the DTI-native names, so the eleven
         semantic roles read the same as the CapGen token table. */
      --dti-muted: var(--dsw-alias-label-tertiary);
      --dti-success: var(--dsw-alias-state-success-primary);
      --dti-error: var(--dsw-alias-state-error-primary, var(--dsw-alias-state-danger-primary));
      /* Heatmap ramp: five fixed steps derived from --dti-ok on the surface
         base, plus an independent failure colour so a failed day never shares a
         hue with low activity. Keeping the mix here lets the dark override
         re-point one surface token instead of every ramp step. */
      --dti-heat-0: color-mix(in srgb, var(--dti-text) 13%, var(--dti-card));
      --dti-heat-1: color-mix(in srgb, var(--dti-ok) 30%, var(--dti-card));
      --dti-heat-2: color-mix(in srgb, var(--dti-ok) 52%, var(--dti-card));
      --dti-heat-3: color-mix(in srgb, var(--dti-ok) 76%, var(--dti-card));
      --dti-heat-4: var(--dti-ok);
      --dti-radius-card: 16px;
      --dti-radius-panel: 12px;
      --dti-radius-pill: 999px;
    }
    /* CapGen keys dark mode on a body attribute, DTI on the media query. Support
       both, because the host may set the attribute without the media query
       following. This block sits inside the token layer so it may name host
       aliases directly; every rule below still reads --dti-*. */
    /* The host's own dark switch. Keep this block in step with the media query
       below: both must re-point the same set of tokens. */
    body[data-ds-dark-theme] .dti-root {
      --dti-surface-alt: var(--dsw-alias-bg-l1);
      --dti-border: var(--dsw-alias-border-l1);
      --dti-card: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-layer-1));
      --dti-line: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1));
      --dti-line-soft: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1));
      --dti-field: var(--dsw-alias-bg-layer-1);
    }
    @media (prefers-color-scheme: dark) {
      /* line and line-soft must move together: re-pointing only the soft one
         left the stronger rule on a light-only alias and it vanished. */
      .dti-root { --dti-surface-alt: var(--dsw-alias-bg-l1); --dti-border: var(--dsw-alias-border-l1);
        --dti-card: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-layer-1));
        --dti-line: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1));
        --dti-line-soft: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1));
        --dti-field: var(--dsw-alias-bg-layer-1); }
    }
    .dti-page { display: flex; flex-direction: column; gap: 18px; height: 100%; min-height: 0; box-sizing: border-box;
      width: min(1080px, 100%); margin: 0 auto; padding: 20px clamp(20px, 3vw, 36px) 0; }
    /* Title + nav header stays put; only the body beneath it scrolls. */
    .dti-page-scroll { flex: 1 1 auto; min-height: 0; overflow: auto; display: flex; flex-direction: column;
      gap: 18px; padding-bottom: 72px; scrollbar-width: none; -ms-overflow-style: none; }
    .dti-page-scroll::-webkit-scrollbar { display: none; width: 0; height: 0; }
    .dti-page-head { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: center; gap: 16px; flex: none; }
    .dti-page-titles { display: flex; flex-direction: column; gap: 4px; min-width: 0; max-width: 760px; }
    .dti-page-title { font-size: 18px; font-weight: 700; color: var(--dti-text); margin: 0; }
    .dti-page-sub { font-size: 12.5px; line-height: 19px; color: var(--dti-text-dim); max-width: 760px; }
    .dti-page-nav { display: flex; justify-content: center; min-width: 0; }
    .dti-page-actions { display: flex; justify-content: flex-end; align-items: center; gap: 8px; min-width: 0; }
    @media (max-width: 900px) {
      .dti-page-head { grid-template-columns: minmax(0, 1fr); gap: 10px; }
      .dti-page-nav { justify-content: flex-start; }
      .dti-page-actions { justify-content: flex-start; }
    }
    .dti-page-body { display: flex; flex-direction: column; gap: 8px; }
    /* Fixed column count keeps card widths from jumping as counts change;
       the breakpoints drop to fewer columns before the cards get cramped. */
    /* The board now sits in a split layout, so the stats column is ~700px wide
       even on a large window: a fixed 5-up grid wrapped onto a second row. */
    /* 5 stats must stay on one row inside the ~700px main column, so the floor
       is what decides it: 130px x 5 + 4 gaps fits, 150px does not. */
    /* Six cards now; 126px squeezed every label into two lines. */
    .dti-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(158px, 1fr)); gap: 8px; }
    .dti-stats-full { width: 100%; margin-bottom: 12px;
      grid-template-columns: repeat(6, minmax(0, 1fr)); }
    @media (max-width: 1100px) { .dti-stats-full { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    @media (max-width: 640px) { .dti-stats-full { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    /* Report list: aligned columns like the run table, one row per report. */
    .dti-report-list { display: flex; flex-direction: column; border: 0.5px solid var(--dti-line-soft);
      border-radius: var(--dti-radius-panel); overflow: hidden; background: var(--dti-card); }
    .dti-report-head, .dti-report-row { display: grid; align-items: center; gap: 12px;
      grid-template-columns: 108px minmax(0, 1fr) 72px 52px; padding: 10px 14px; }
    .dti-report-head { font-size: 11.5px; color: var(--dti-text-mute);
      border-bottom: 0.5px solid var(--dti-border); }
    .dti-report-head > :last-child, .dti-report-row > :last-child { text-align: right; }
    .dti-report-row { min-height: 52px; border-bottom: 0.5px solid var(--dti-border); }
    .dti-report-row:last-child { border-bottom: 0; }
    .dti-report-row:hover { background: var(--dti-hover); }
    .dti-report-date { font-size: 12px; color: var(--dti-text-dim); font-variant-numeric: tabular-nums; }
    .dti-report-title { font-size: 13px; color: var(--dti-text); min-width: 0;
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .dti-report-count { font-size: 12px; color: var(--dti-text-dim); font-variant-numeric: tabular-nums; }
    .dti-report-today { background: color-mix(in srgb, var(--dti-brand) 6%, transparent); }
    @media (max-width: 640px) {
      .dti-report-head, .dti-report-row { grid-template-columns: 84px minmax(0, 1fr) 52px; }
      .dti-report-head > :nth-child(3), .dti-report-count { display: none; }
    }
    /* Brief cards: mirror the host's timed-session card. A coloured icon tile
       and two chips identify the kind; title and digest sit below as one block.
       Each card is a single button so keyboard and click targets stay equal. */
    .dti-brief-list { display: flex; flex-direction: column; gap: 10px; }
    .dti-report-frame { width: 100%; height: 72vh; border: 0; border-radius: 10px; background: var(--dti-card); }
    .dti-report-loading { padding: 40px 0; text-align: center; font-size: 13px; color: var(--dti-caption); }
    .dti-report-detail { display: flex; flex-direction: column; gap: 10px; }
    .dti-report-detail-bar { display: flex; align-items: center; gap: 8px; }
    .dti-report-frame-page { height: calc(100vh - 150px); }
    .dti-brief-card { display: flex; flex-direction: column; gap: 8px; width: 100%;
      padding: 12px 14px 14px; text-align: left; font: inherit; cursor: pointer;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-card);
      background: var(--dti-card); transition: border-color .15s, background .15s, transform .15s; }
    .dti-brief-card:hover { background: var(--dti-hover); border-color: var(--dti-line); transform: translateY(-1px); }
    .dti-brief-card:focus-visible { outline: 2px solid var(--dti-focus); outline-offset: 2px; }
    .dti-brief-top { display: flex; align-items: center; gap: 8px; min-width: 0; }
    /* One icon family for reports, tasks, templates and details. A soft
       coloured tile carries a 15px line glyph; colour comes from the task
       token so every surface reads the same category the same way. */
    .dti-kind-icon { display: inline-grid; place-items: center; flex: none;
      width: 30px; height: 30px; border-radius: 9px; color: var(--dti-surface);
      background: linear-gradient(145deg, var(--kind-a, var(--dti-business)), var(--kind-b, var(--dti-business)));
      box-shadow: inset 0 1px 0 rgb(255 255 255 / .22), 0 1px 2px rgb(0 0 0 / .08); }
    .dti-kind-icon svg { width: 16px; height: 16px; display: block; }
    .dti-kind-icon.sm { width: 22px; height: 22px; border-radius: 7px; }
    .dti-kind-icon.sm svg { width: 13px; height: 13px; }
    .dti-kind-icon.lg { width: 40px; height: 40px; border-radius: 12px; }
    .dti-kind-icon.lg svg { width: 21px; height: 21px; }
    /* Category hue comes from existing semantic tokens; a second stop mixes
       in the surface to keep the tile soft without hard-coded colours. */
    .dti-kind-icon.daily    { --kind-a: var(--dti-business); --kind-b: color-mix(in srgb, var(--dti-business) 68%, var(--dti-text)); }
    .dti-kind-icon.weekly   { --kind-a: var(--dti-ok); --kind-b: color-mix(in srgb, var(--dti-ok) 68%, var(--dti-text)); }
    .dti-kind-icon.monthly  { --kind-a: var(--dti-warn); --kind-b: color-mix(in srgb, var(--dti-warn) 68%, var(--dti-text)); }
    .dti-kind-icon.research { --kind-a: var(--dti-brand); --kind-b: color-mix(in srgb, var(--dti-brand) 68%, var(--dti-text)); }
    .dti-kind-icon.monitor  { --kind-a: var(--dti-warn); --kind-b: color-mix(in srgb, var(--dti-warn) 68%, var(--dti-text)); }
    .dti-kind-icon.review   { --kind-a: var(--dti-ok); --kind-b: color-mix(in srgb, var(--dti-ok) 68%, var(--dti-text)); }
    .dti-kind-icon.market   { --kind-a: var(--dti-err); --kind-b: color-mix(in srgb, var(--dti-err) 68%, var(--dti-text)); }
    .dti-title-with-icon { display: flex; align-items: center; gap: 8px; min-width: 0; }
    .dti-title-with-icon .dti-title-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .dti-brief-kind { font-size: 13px; font-weight: 600; color: var(--dti-text); white-space: nowrap; }
    .dti-brief-top .dti-cat { font-size: 11.5px; height: 18px; }
    .dti-brief-spacer { flex: 1 1 auto; min-width: 0; }
    .dti-brief-time { font-size: 12px; color: var(--dti-caption); white-space: nowrap;
      font-variant-numeric: tabular-nums; }
    .dti-brief-open { display: grid; place-items: center; flex: none;
      width: 24px; height: 24px; border-radius: 7px; font-size: 14px;
      color: var(--dti-text-dim); border: 0.5px solid var(--dti-line-soft);
      background: var(--dti-surface); }
    .dti-brief-title { font-size: 16px; font-weight: 650; line-height: 22px;
      color: var(--dti-text); overflow: hidden; text-overflow: ellipsis;
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
    .dti-brief-summary { font-size: 13.5px; line-height: 20px; color: var(--dti-text-dim);
      overflow: hidden; text-overflow: ellipsis; display: -webkit-box;
      -webkit-line-clamp: 6; -webkit-box-orient: vertical; }
    @media (max-width: 640px) {
      .dti-brief-card { padding: 10px 12px 12px; }
      .dti-brief-title { font-size: 15px; }
    }
    /* A five-column task row cannot fit a phone: drop the time and status
       columns, keeping the pick box, the title and the actions. */
    @media (max-width: 760px) {
      /* A fixed 96px label leaves no room for the value on a phone. */
      .dti-kv { flex-direction: column; gap: 2px; }
      .dti-k { width: auto; }
      .dti-task-row { grid-template-columns: 24px 38px minmax(0, 1fr) auto; gap: 10px; }
      .dti-task-sched, .dti-task-next { display: none; }
      .dti-table-head { grid-template-columns: 24px 38px minmax(0, 1fr) auto; }
      .dti-table-head > span:nth-child(4), .dti-table-head > span:nth-child(5) { display: none; }
    }
    /* Stats are panels, so they share the panel family's rule, radius and
       padding; only the type scale differs. */
    .dti-stat { display: flex; flex-direction: column; gap: 2px; min-height: 66px;
      padding: 12px 14px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-panel);
      background: var(--dti-card); transition: border-color .15s, background .15s, transform .15s; }
    .dti-stat-btn { padding: 0; text-align: left; font: inherit; cursor: pointer;
      display: block; width: 100%; background: transparent; border: 0; }
    .dti-stat-btn:hover .dti-stat { border-color: var(--dti-line); background: var(--dti-hover); transform: translateY(-1px); }
    .dti-stat-btn:focus-visible .dti-stat { outline: 2px solid var(--dti-focus); outline-offset: 2px; }
    .dti-stat-label { display: flex; align-items: center; gap: 4px;
      font-size: 11.5px; line-height: 17px; color: var(--dti-caption); }
    .dti-stat-value { font-size: 23px; font-weight: 600; line-height: 28px;
      color: var(--dti-text); font-variant-numeric: tabular-nums; }
    .dti-stat-err { color: var(--dti-err); }
    .dti-stat-hint { margin-top: 1px; font-size: 11px; color: var(--dti-text-mute);
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    /* A small category chip: the label alone did not separate a daily report
       from a monitor task when scanning the list. */
    .dti-cat { display: inline-flex; align-items: center; height: 17px; padding: 0 6px;
      border-radius: 999px; font-size: 10.5px; font-weight: 500;
      background: color-mix(in srgb, var(--dti-business) 10%, var(--dti-card));
      color: var(--dti-business); }
    .dti-cat-market, .dti-cat-monitor { background: color-mix(in srgb, var(--dti-warn) 12%, var(--dti-card)); color: var(--dti-warn); }
    .dti-cat-weekly, .dti-cat-review { background: color-mix(in srgb, var(--dti-ok) 12%, var(--dti-card)); color: var(--dti-ok); }
    .dti-cat-monthly, .dti-cat-research { background: color-mix(in srgb, var(--dti-heat-4) 22%, var(--dti-card)); color: var(--dti-text); }
    .dti-task-row { display: grid; grid-template-columns: 24px 38px minmax(0,1.8fr) 168px 150px 120px;
      align-items: center; gap: 14px; padding: 11px 16px; min-height: 57px;
      position: relative;
      border-top: 0.5px solid var(--dti-line-soft);
      background: var(--dti-card); transition: background .15s; }
    /* The table header already rules the top of the list, so the first row drops
       its top divider instead of doubling the line (CapGen .capital-automation-trow). */
    .dti-table-head + .dti-task-row { border-top: 0; }
    .dti-task-main { cursor: pointer; }
    /* Hover the clickable title and lift the whole row, matching the report
       cards' .dti-card-click:hover affordance. */
    .dti-task-row:has(.dti-task-main:hover) { background: var(--dti-hover); }
    .dti-task-row:hover, .dti-task-row:focus-within { z-index: 5; }
    /* The row is a four-column grid, so the wrapper dissolves and its children
       land in columns two and three; the action group takes column four. */
    .dti-task-cols { display: contents; }
    .dti-task-actions { display: flex; align-items: center; justify-content: flex-end;
      gap: 8px; min-width: 0; }
    .dti-task-time { justify-self: start; font-size: 12px; color: var(--dti-text-mute); white-space: nowrap; }
    .dti-task-iconcell { display: flex; align-items: center; justify-content: center; }
    .dti-task-titleblock { display: flex; flex-direction: column; gap: 3px; min-width: 0; cursor: pointer; }
    .dti-task-namerow { display: flex; align-items: center; gap: 8px; min-width: 0; flex-wrap: wrap; }
    .dti-task-namerow .dti-card-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 100%; }
    .dti-tag { display: inline-flex; align-items: center; height: 17px; padding: 0 6px; border-radius: 6px;
      font-size: 10.5px; color: var(--dti-text-mute); background: var(--dti-surface-alt); border: 0.5px solid var(--dti-line-soft); }
    .dti-task-desc { font-size: 12px; line-height: 17px; color: var(--dti-text-dim);
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .dti-task-sched, .dti-task-next { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .dti-task-sched-trigger, .dti-task-next-at { font-size: 12px; color: var(--dti-text);
      font-variant-numeric: tabular-nums; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .dti-task-sched-zone, .dti-task-next-rel { font-size: 11px; color: var(--dti-caption); }
    .dti-task-statuscell { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .dti-btn-sm { height: 26px; padding: 0 10px; font-size: 12px; }
    .dti-row-gap { display: flex; align-items: center; gap: 8px; flex: none; }
    .dti-detail { display: flex; flex-direction: column; gap: 12px; }
    .dti-detail-head { display: flex; flex-direction: column; gap: 4px; }
    /* Identity block: an icon tile anchors the header the way the reference page
       does; without it the detail view opened on a bare line of text. */
    .dti-detail-identity { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
    .dti-detail-icon { display: grid; place-items: center; flex: none;
      width: 40px; height: 40px; border-radius: 12px; font-size: 18px;
      background: color-mix(in srgb, var(--dti-business) 12%, var(--dti-card));
      color: var(--dti-business); }
    .dti-detail-heading { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
    .dti-detail-namerow { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .dti-detail-sub { font-size: 12px; line-height: 18px; color: var(--dti-text-dim);
      overflow: hidden; text-overflow: ellipsis; display: -webkit-box;
      -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
    .dti-detail-title { font-size: 16px; font-weight: 600; color: var(--dti-text); margin: 0; }
    .dti-detail-pane { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-panel);
      background: var(--dti-card); }
    .dti-kv { display: flex; gap: 12px; align-items: flex-start; padding: 8px 0;
      border-bottom: 0.5px solid var(--dti-border); }
    .dti-k { font-size: 12px; color: var(--dti-text-mute); width: 96px; flex: none; }
    .dti-v { font-size: 13px; color: var(--dti-text); word-break: break-word; }
    .dti-tasks-page { display: flex; flex-direction: column; gap: 18px; }
    /* Search pill mirrors CapGen: icon + transparent input, blue border on focus. */
    .dti-task-filters { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px; }
    .dti-search { display: inline-flex; align-items: center; gap: 6px; box-sizing: border-box; height: 30px; padding: 0 9px;
      border: 0.5px solid var(--dti-line-soft); border-radius: 999px; background: var(--dti-card); color: var(--dti-muted);
      margin-left: 0; }
    .dti-search:focus-within { border-color: var(--dti-brand); box-shadow: 0 0 0 2px color-mix(in srgb, var(--dti-brand) 20%, transparent); }
    .dti-search svg { flex: none; color: var(--dti-muted); }
    .dti-search input { width: 140px; min-width: 0; padding: 0; border: 0; outline: 0; background: transparent; color: var(--dti-text); font: inherit; font-size: 12px; }
    .dti-search input::placeholder { color: var(--dti-caption); }
    /* Type filter: a CapGen-style pill dropdown sitting just before the search. */
    .dti-type-filter-wrap { position: relative; display: inline-flex; align-items: center; margin-left: auto; }
    .dti-type-filter { appearance: none; -webkit-appearance: none; height: 30px; padding: 0 28px 0 12px;
      border: 0.5px solid var(--dti-line-soft); border-radius: 999px; background: var(--dti-card); color: var(--dti-text);
      font: inherit; font-size: 12px; cursor: pointer; }
    .dti-type-filter:hover { border-color: var(--dti-line); }
    .dti-type-filter:focus-visible { outline: 2px solid color-mix(in srgb, var(--dti-brand) 22%, transparent); outline-offset: 0; border-color: var(--dti-brand); }
    .dti-type-filter-chev { position: absolute; right: 10px; pointer-events: none; color: var(--dti-muted); }
    .dti-filter-row { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; }
    /* Same chip language as the runs page filter (.dti-run-filter): a transparent
       pill that tints on hover and reads as a filled accent when active. */
    .dti-filter { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 28px; padding: 0 10px;
      border: 0; border-radius: 999px; background: transparent; color: var(--dti-text-mute); font: inherit;
      font-size: 12px; line-height: 28px; cursor: pointer; transition: background .15s, color .15s, box-shadow .15s; }
    .dti-filter:hover { background: var(--dti-hover); color: var(--dti-text); }
    .dti-filter-on, .dti-filter[aria-pressed="true"] { background: color-mix(in srgb, var(--dti-business) 11%, var(--dti-card));
      box-shadow: inset 0 0 0 .5px color-mix(in srgb, var(--dti-business) 28%, transparent); color: var(--dti-business); font-weight: 600; }
    .dti-board-filter { margin: 0; }
    .dti-board-head { display: flex; flex-direction: column; gap: 14px; }
    .dti-runs-page { display: flex; flex-direction: column; gap: 14px; }
    /* CapGen draws runs as one continuous list: a rule between rows, not a
       stack of separate cards, so a long history reads as a timeline. */
    /* Must outrank the base .dti-card rule; otherwise its align-items:center
       collapses the detail panel into a narrow centered column. */
    .dti-card.dti-run-row { display: flex; flex-direction: column; align-items: stretch;
      justify-content: flex-start; gap: 0; width: 100%; padding: 0;
      border-bottom: 0.5px solid var(--dti-line); transition: background .15s; }
    .dti-card.dti-run-row:last-child { border-bottom: 0; }
    .dti-card.dti-run-row:hover { background: var(--dti-hover); }
    /* Runs page header: title + hint, with the status filter as counted chips. */
    .dti-runs-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
    .dti-runs-headtext { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .dti-runs-title { font-size: 14px; font-weight: 600; color: var(--dti-text); margin: 0; }
    .dti-runs-hint { font-size: 11.5px; color: var(--dti-caption); }
    .dti-run-filters { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; }
    .dti-run-filter { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 28px; padding: 0 10px; border: 0; border-radius: 999px; background: transparent; color: var(--dti-text-mute); font: inherit; font-size: 12px; line-height: 28px; cursor: pointer; transition: background .15s, color .15s, box-shadow .15s; }
    .dti-run-filter:hover { background: var(--dti-hover); color: var(--dti-text); }
    .dti-run-filter[aria-pressed="true"] { background: color-mix(in srgb, var(--dti-business) 11%, var(--dti-card)); box-shadow: inset 0 0 0 .5px color-mix(in srgb, var(--dti-business) 28%, transparent); color: var(--dti-business); font-weight: 600; }
    .dti-run-filter:focus-visible { outline: 2px solid var(--dti-focus); outline-offset: 1px; }
    .dti-run-filtercount { display: inline-flex; align-items: center; justify-content: center; min-width: 17px; height: 17px; padding: 0 4px; border-radius: 999px; background: color-mix(in srgb, currentColor 13%, transparent); font-size: 10.5px; line-height: 17px; font-variant-numeric: tabular-nums; }
    .dti-run-filter[aria-pressed="true"] .dti-run-filtercount { background: var(--dti-business); color: var(--dti-surface); }
    .dti-run-summary { display: grid; grid-template-columns: minmax(0,1fr) auto;
      align-items: center; gap: 14px; padding: 12px 14px; cursor: pointer; }
    .dti-run-main { display: flex; flex-direction: column; gap: 4px; min-width: 0; width: 100%; }
    .dti-run-titleline { display: flex; align-items: center; gap: 8px; min-width: 0; flex-wrap: wrap; }
    .dti-run-metaline { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 14px; margin-top: 2px; }
    .dti-run-meta { font-size: 11px; line-height: 17px; color: var(--dti-caption); font-variant-numeric: tabular-nums; }
    .dti-run-headactions { display: flex; align-items: center; gap: 8px; flex: none; justify-self: end; }
    .dti-run-status { display: inline-flex; align-items: center; gap: 5px;
      font-size: 11.5px; font-weight: 500; line-height: 18px; color: var(--dti-text-dim); }
    .dti-run-status[data-status="succeeded"] { color: var(--dti-ok); }
    .dti-run-status[data-status="failed"], .dti-run-status[data-status="timed_out"], .dti-run-status[data-status="canceled"], .dti-run-status[data-status="blocked_requires_user"], .dti-run-status[data-status="unknown_after_restart"] { color: var(--dti-err); }
    .dti-run-status[data-status="queued"], .dti-run-status[data-status="starting"], .dti-run-status[data-status="running"] { color: var(--dti-business); }
    .dti-run-statusdot { width: 5px; height: 5px; border-radius: 50%; background: currentColor; flex: none; }
    .dti-run-errorbadge { box-sizing: border-box; display: inline-flex; align-items: center; gap: 4px; height: 20px; padding: 0 8px; border: 0.5px solid color-mix(in srgb, currentColor 38%, var(--dti-line-soft)); border-radius: 999px; background: color-mix(in srgb, currentColor 8%, var(--dti-card)); color: var(--dti-warn); font: inherit; font-size: 11px; font-weight: 500; line-height: 18px; white-space: nowrap; cursor: pointer; }
    .dti-run-errorbadge:hover { background: color-mix(in srgb, currentColor 14%, var(--dti-card)); }
    .dti-run-errorbadge[data-tone="error"] { color: var(--dti-err); }
    .dti-run-errorchev { font-size: 9px; }
    .dti-run-errors { display: flex; flex-direction: column; gap: 6px; margin: 0 14px 12px; padding: 9px 11px; border: 0.5px solid var(--dti-line-soft); border-radius: 10px; background: var(--dti-surface-alt); max-height: 260px; overflow: auto; }
    .dti-run-error { display: grid; grid-template-columns: 6px minmax(0,1fr) auto; align-items: start; gap: 8px; color: var(--dti-text-dim); font-size: 11.5px; line-height: 17px; }
    .dti-run-errordot { width: 6px; height: 6px; margin-top: 5px; border-radius: 50%; background: var(--dti-warn); flex: none; }
    .dti-run-error[data-severity="error"] .dti-run-errordot { background: var(--dti-err); }
    .dti-run-errormessage { min-width: 0; overflow-wrap: anywhere; }
    .dti-run-errorcode { max-width: 200px; overflow: hidden; color: var(--dti-caption); font-size: 10.5px; line-height: 16px; text-overflow: ellipsis; white-space: nowrap; font-family: ui-monospace, SFMono-Regular, monospace; }
    .dti-btn-danger { color: var(--dti-err); border-color: color-mix(in srgb, var(--dti-err) 40%, var(--dti-line-soft)); }
    .dti-btn-danger:hover { background: color-mix(in srgb, var(--dti-err) 10%, var(--dti-card)); }
    .dti-run-detail { display: flex; flex-direction: column; gap: 12px; margin: 0 14px 12px; width: auto; align-self: stretch; box-sizing: border-box;
      padding: 12px 14px; border: 0.5px solid var(--dti-line-soft);
      border-radius: var(--dti-radius-panel); background: var(--dti-card); }
    .dti-run-facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
      gap: 10px 16px; }
    .dti-run-fact { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
    .dti-run-fact-label { font-size: 10.5px; color: var(--dti-caption); }
    .dti-run-fact-value { font-size: 12px; line-height: 17px; color: var(--dti-text);
      overflow-wrap: anywhere; }
    .dti-run-actions { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr);
      gap: 12px; align-items: start; }
    .dti-run-message { font-size: 12px; color: var(--dti-text-dim); padding: 8px 0; white-space: pre-wrap; }
    .dti-running-bar { display: flex; align-items: center; gap: 8px; padding: 8px 12px;
      border: 0.5px solid var(--dti-warn); border-radius: 8px;
      font-size: 12.5px; color: var(--dti-text); }
    .dti-live-dot { width: 8px; height: 8px; border-radius: 50%; flex: none;
      background: var(--dti-warn); animation: dti-pulse 1.4s ease-in-out infinite; }
    @keyframes dti-pulse { 0%, 100% { opacity: 1 } 50% { opacity: 0.25 } }
    .dti-modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.35);
      display: flex; align-items: center; justify-content: center; z-index: 60; padding: 24px; }
    .dti-modal { background: var(--dti-card); border-radius: var(--dti-radius-panel); padding: 20px;
      width: min(560px, 100%); max-height: 86vh; overflow: auto;
      display: flex; flex-direction: column; gap: 12px;
      border: 0.5px solid var(--dti-border); }
    .dti-modal-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .dti-modal-new { width: min(640px, 100%); }
    .dti-modal-title { flex: 1; font-size: 15px; font-weight: 600; }
    .dti-modal-actions { display: flex; justify-content: flex-end; gap: 8px; padding-top: 4px; }
    .dti-modal-headline { display: flex; align-items: center; gap: 10px; }
    .dti-modal-section { display: flex; flex-direction: column; gap: 6px; }
    .dti-prompt-toolbar { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; font-size: 12px; color: var(--dti-text-dim); }
    .dti-skeleton { display: flex; flex-direction: column; gap: 10px; padding: 12px 0; }
    .dti-skeleton-row { display: flex; flex-direction: column; gap: 6px; padding: 12px 14px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-card);
      background: var(--dti-card); }
    .dti-skeleton-bar { height: 10px; border-radius: 4px; background: var(--dti-surface-alt);
      animation: dti-shimmer 1.5s ease-in-out infinite; }
    .dti-skeleton-lg { width: 42%; }
    .dti-skeleton-sm { width: 68%; height: 8px; }
    @keyframes dti-shimmer { 0%, 100% { opacity: 0.55 } 50% { opacity: 1 } }

    /* P6 page skeletons: full-layout placeholders painted synchronously before
       the first fetch resolves. The base Skeleton above remains the small atom. */
    .dti-skel { display: flex; flex-direction: column; gap: 14px; padding: 6px 0; }
    .dti-skel-bar { height: 10px; border-radius: 4px; background: var(--dti-surface-alt);
      animation: dti-shimmer 1.5s ease-in-out infinite; }
    .dti-skel-stats { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 10px; }
    .dti-skel-stat { min-height: 64px; padding: 12px 14px; display: flex; flex-direction: column; gap: 9px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-panel); background: var(--dti-card); }
    .dti-skel-split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(280px, 320px);
      gap: 20px; align-items: start; }
    .dti-skel-main, .dti-skel-side { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
    .dti-skel-card { padding: 14px; display: flex; flex-direction: column; gap: 9px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-card); background: var(--dti-card); }
    .dti-skel-card-head { display: flex; align-items: center; gap: 8px; }
    .dti-skel-chip { width: 42px; height: 14px; border-radius: 999px; background: var(--dti-surface-alt); flex: none; }
    .dti-skel-filters { display: flex; align-items: center; gap: 8px; }
    .dti-skel-filter { width: 64px; height: 26px; border-radius: 999px; background: var(--dti-surface-alt); }
    .dti-skel-search { flex: 1; max-width: 260px; height: 26px; border-radius: 8px; background: var(--dti-surface-alt); }
    .dti-skel-thead { height: 30px; border-radius: 6px; background: var(--dti-surface-alt); }
    .dti-skel-trow { display: grid; grid-template-columns: 24px 38px minmax(0,1.8fr) minmax(0,1fr) minmax(0,1fr) minmax(0,0.8fr);
      gap: 10px; align-items: center; padding: 12px 14px; border: 0.5px solid var(--dti-line-soft);
      border-radius: var(--dti-radius-card); background: var(--dti-card); }
    .dti-skel-heat { height: 180px; border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-panel);
      background: var(--dti-card); }
    .dti-skel-run { padding: 14px; display: flex; flex-direction: column; gap: 9px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-card); background: var(--dti-card); }
    .dti-skel-detail-head { display: flex; flex-direction: column; gap: 10px; padding: 8px 0 4px; }
    .dti-skel-body { gap: 12px; }
    .dti-skel-line-row { display: flex; align-items: center; gap: 14px; }
    .dti-skel-article { display: flex; flex-direction: column; gap: 12px; padding: 22px 26px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-card); background: var(--dti-card); }
    .dti-skel-article-body { display: flex; flex-direction: column; gap: 10px; padding-top: 8px; }
    .dti-state-with-error { display: flex; flex-direction: column; gap: 12px; }
    /* Motion preference is global: every shimmer/pulse stops, not just the base
       skeleton, otherwise the newer page skeletons would still animate. */
    @media (prefers-reduced-motion: reduce) {
      .dti-skel-bar, [class*="dti-skel"] .dti-skel-bar, .dti-skeleton-bar,
      .dti-skel-chip, .dti-skel-filter, .dti-skel-search, .dti-skel-thead,
      .dti-live-dot { animation: none !important; }
    }
    .dti-health { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-panel);
      background: var(--dti-card); }
    .dti-health-inrail { padding: 0; border: 0; background: transparent; }
    .dti-health-chips { display: flex; flex-wrap: wrap; gap: 8px; }
    .dti-health-chip { display: inline-flex; align-items: baseline; gap: 6px; padding: 5px 10px;
      border: 0.5px solid var(--dti-border); border-radius: 999px; font-size: 12px; }
    .dti-health-num { font-weight: 600; color: var(--dti-text); }
    .dti-health-label { color: var(--dti-text-mute); }
    .dti-health-block { display: flex; flex-direction: column; gap: 4px; padding-top: 6px; }
    .dti-health-title { font-size: 12px; color: var(--dti-text-mute); }
    .dti-health-row { display: flex; align-items: center; gap: 10px; font-size: 12.5px; padding: 3px 0; }
    .dti-health-name { color: var(--dti-text); }
    .dti-pager { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 0; }
    .dti-reports-page { display: flex; flex-direction: column; gap: 12px; }
    .dti-card-today { border-color: var(--dti-brand); }
    .dti-split { display: grid; grid-template-columns: minmax(0,1fr) minmax(280px, 320px); gap: 20px; align-items: start; }
    .dti-split-main { min-width: 0; }
    /* The rail stacks panels; the heatmap and the health block sit side by side
       in one column, so the rail needs its own vertical rhythm. */
    .dti-split-rail { display: flex; flex-direction: column; gap: 12px; min-width: 0;
      position: sticky; top: 12px; }
    .dti-rail { display: flex; flex-direction: column; gap: 10px; padding: 12px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-panel);
      background: var(--dti-card); position: sticky; top: 12px; }
    .dti-rail-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .dti-rail-toggle { border: 0; background: transparent; cursor: pointer; font-size: 15px;
      color: var(--dti-text-mute); padding: 2px 6px; }
    .dti-rail-chips { display: flex; flex-wrap: wrap; gap: 6px; }
    .dti-rail-block { display: flex; flex-direction: column; gap: 4px; padding-top: 8px;
      border-top: 0.5px solid var(--dti-border); }
    .dti-rail-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 12px; }
    .dti-rail-link { border: 0; background: transparent; cursor: pointer; text-align: left;
      font-size: 12.5px; color: var(--dti-brand); padding: 3px 0; }
    @media (max-width: 900px) { .dti-split { grid-template-columns: minmax(0,1fr); } }
    .dti-menu-wrap { position: relative; }
    .dti-menu-btn { display: inline-grid; place-items: center; min-width: 26px; height: 24px;
      border: 0; border-radius: 6px; background: transparent; cursor: pointer;
      font-size: 15px; line-height: 1; color: var(--dti-text-mute); padding: 0 4px; transition: background .15s, color .15s; }
    .dti-menu-btn:hover, .dti-menu-btn[aria-expanded="true"] { background: var(--dti-hover); color: var(--dti-text); }
    /* Dropdown menu, CapGen style: a rounded card of icon+label rows, a hairline
       divider before the destructive/hibernate group, and a hover tint per row. */
    .dti-menu { position: absolute; right: 0; top: calc(100% + 6px); z-index: 30; min-width: 200px;
      display: flex; flex-direction: column; padding: 6px;
      background: var(--dti-card); border: 0.5px solid var(--dti-line-soft);
      border-radius: 12px; box-shadow: 0 12px 32px rgba(15,17,21,.16), 0 2px 6px rgba(15,17,21,.08); }
    .dti-menu-item { display: flex; align-items: center; gap: 10px; width: 100%;
      border: 0; background: transparent; cursor: pointer; text-align: left; font: inherit;
      font-size: 13px; line-height: 20px; color: var(--dti-text); padding: 8px 10px; border-radius: 8px;
      transition: background .15s, color .15s; }
    .dti-menu-item:hover, .dti-menu-item:focus-visible { background: var(--dti-hover); outline: none; }
    .dti-menu-icon { display: inline-flex; flex: none; width: 18px; height: 18px; color: var(--dti-text-mute); }
    .dti-menu-icon svg { width: 18px; height: 18px; display: block; }
    .dti-menu-item:hover .dti-menu-icon { color: var(--dti-text); }
    .dti-menu-sep { height: 1px; margin: 6px 6px; background: var(--dti-line-soft); }
    .dti-menu-danger { color: var(--dti-err); }
    .dti-menu-danger .dti-menu-icon { color: var(--dti-err); }
    .dti-menu-danger:hover, .dti-menu-danger:focus-visible { background: color-mix(in srgb, var(--dti-err) 10%, var(--dti-card)); }
    .dti-delivery-block { display: flex; flex-direction: column; gap: 6px; padding-top: 6px; }
    .dti-deliveries { display: flex; flex-direction: column; gap: 6px; }
    .dti-delivery { display: flex; flex-direction: column; gap: 3px; padding: 12px 14px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-panel);
      background: var(--dti-card); }
    .dti-delivery-prompt { margin: 0; font-size: 11.5px; line-height: 1.5; white-space: pre-wrap;
      max-height: 160px; overflow: auto; color: var(--dti-text-dim); }
    .dti-empty-actions { display: flex; align-items: center; gap: 12px; padding-top: 12px; }
    /* Table container mirrors CapGen's .capital-automation-table: one card with
       a single outer border, the header ruled by the soft line. */
    /* Menus fly out of the row; clipping the table cuts them off on the last rows. */
    .dti-table { overflow: visible; border: 0.5px solid var(--dti-line-soft);
      border-radius: var(--dti-radius-card); background: var(--dti-card); }
    .dti-th { border: 0; background: transparent; padding: 0; font: inherit;
      font-size: 11.5px; color: var(--dti-caption); cursor: pointer; text-align: left; }
    .dti-th:hover { color: var(--dti-text); }
    .dti-th-on { color: var(--dti-text); font-weight: 500; }
    .dti-th-on::after { content: ' ↓'; font-size: 10px; }
    /* These tracks must match .dti-task-row exactly: the header labels sit over
       the row cells, so a different ratio drifts every label off its column. */
    .dti-table-head { display: grid; grid-template-columns: 24px 38px minmax(0,1.8fr) 168px 150px 120px;
      align-items: center; gap: 14px; padding: 8px 16px; font-size: 11.5px; color: var(--dti-caption);
      border-bottom: 0.5px solid var(--dti-line-soft); }
    /* Page-level banner: a host-wide problem (storage down, load failed) has to
       surface once at the top, not only inside the block that noticed it. */
    .dti-banner { display: flex; align-items: center; gap: 8px; box-sizing: border-box;
      width: 100%; padding: 10px 13px; border: 0.5px solid var(--dti-line-soft);
      border-radius: var(--dti-radius-panel); background: var(--dti-card);
      color: var(--dti-text-dim); font-size: 12px; line-height: 19px; }
    .dti-banner-warn { border-color: color-mix(in srgb, var(--dti-warn) 38%, var(--dti-line-soft)); color: var(--dti-warn); }
    .dti-banner-err { border-color: color-mix(in srgb, var(--dti-err) 38%, var(--dti-line-soft)); color: var(--dti-err); }
    .dti-banner-text { flex: 1; min-width: 0; }
    .dti-banner-close { display: grid; place-items: center; flex: none; width: 20px; height: 20px; padding: 0;
      border: 0; border-radius: 6px; background: transparent; color: inherit; font-size: 15px; line-height: 1;
      cursor: pointer; opacity: .7; }
    .dti-banner-close:hover { opacity: 1; background: color-mix(in srgb, currentColor 12%, transparent); }
    .dti-pick { width: 14px; height: 14px; margin: 0; cursor: pointer; accent-color: var(--dti-business); }
    .dti-row-picked { background: var(--dti-hover); }
    .dti-bulk-bar { display: flex; align-items: center; gap: 8px; padding: 8px 12px;
      border: 0.5px solid var(--dti-business); border-radius: var(--dti-radius-card);
      background: color-mix(in srgb, var(--dti-business) 8%, transparent); }
    .dti-detail-titlerow { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .dti-action { display: inline-flex; align-items: center; gap: 8px; }
    .dti-action-error { font-size: 11.5px; color: var(--dti-err); }
    /* The form reads in two columns: what the task is on the left, when it runs
       on the right. One long column buried the trigger settings. */
    /* Rows, not columns: title/category, then the description across, then the
       order beside the right panel. Each row aligns on its own top edge. */
    .dti-form-grid { display: flex; flex-direction: column; gap: 14px; }
    .dti-form-row2 { display: grid; grid-template-columns: minmax(0,1.6fr) minmax(140px,.75fr);
      gap: 12px; align-items: start; }
    /* The four schedule controls read as one band: category, cadence, clock, zone. */
    .dti-schedule-row { display: grid; grid-template-columns: minmax(0,1.2fr) minmax(0,.9fr) minmax(100px,.7fr) minmax(0,1fr);
      gap: 12px; align-items: start; }
    .dti-schedule-row .dti-input-time { width: 100%; }
    .dti-form-span { display: block; }
    .dti-form-split { display: grid; grid-template-columns: minmax(0,1.35fr) minmax(280px,1fr);
      gap: 18px; align-items: start; }
    .dti-form-side { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
    .dti-form-note { font-size: 11.5px; line-height: 17px; color: var(--dti-text-mute); margin-top: -6px; }
    .dti-form-actions { display: flex; align-items: center; gap: 10px;
      padding-top: 10px; margin-top: 4px; border-top: 0.5px solid var(--dti-line-soft); }
    .dti-form-section { display: flex; flex-direction: column; gap: 2px; padding-top: 6px;
      border-top: 0.5px solid var(--dti-line-soft); }
    .dti-form-card > .dti-field + .dti-field { padding-top: 10px; border-top: 0.5px solid var(--dti-line-soft); }
    .dti-form-card { display: flex; flex-direction: column; gap: 12px; padding: 12px 14px; flex: 1 1 auto;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-panel);
      background: var(--dti-surface-alt); }
    .dti-count { margin-left: auto; font-weight: 400; color: var(--dti-caption); }
    .dti-static { font-size: 12.5px; color: var(--dti-text-dim); }
    .dti-static-control { display: inline-flex; align-items: center; height: 30px; padding: 0 10px;
      border-radius: 6px; background: var(--dti-surface-alt);
      box-shadow: inset 0 0 0 0.5px var(--dti-line-soft); white-space: nowrap; }
    .dti-static-pill { display: inline-flex; align-items: center; height: 30px; padding: 0 10px;
      border-radius: 6px; background: var(--dti-surface-alt); width: 100%; }
    .dti-field-note { font-size: 11px; line-height: 16px; color: var(--dti-caption); }
    .dti-trigger-grid { display: flex; flex-wrap: wrap; gap: 10px; align-items: flex-end; }
    .dti-inline-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
    .dti-inline-label { font-size: 11px; color: var(--dti-caption); }
    .dti-row-between { justify-content: space-between; width: 100%; }
    /* One row per notification: label left, switch right, like a settings list. */
    .dti-notify-row { display: flex; align-items: center; justify-content: space-between;
      gap: 12px; width: 100%; padding: 9px 0; border: 0; border-top: 0.5px solid var(--dti-line-soft);
      background: transparent; font: inherit; cursor: pointer; text-align: left; }
    .dti-notify-row:first-of-type { border-top: 0; }
    .dti-notify-label { font-size: 12.5px; color: var(--dti-text); }
    .dti-notify-row .dti-switch-on { background: var(--dti-business); box-shadow: none; }
    .dti-textarea-sm { min-height: 34px; padding-top: 7px; padding-bottom: 7px; }
    @media (max-width: 900px) { .dti-form-split, .dti-form-row2, .dti-schedule-row { grid-template-columns: minmax(0,1fr); }
      .dti-run-summary { grid-template-columns: minmax(0,1fr); }
      .dti-run-actions { grid-template-columns: minmax(0,1fr); } }
    .dti-form { display: flex; flex-direction: column; gap: 14px; padding: 12px 14px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-panel);
      background: var(--dti-card); }
    .dti-field { display: flex; flex-direction: column; gap: 6px; }
    .dti-field-label { display: flex; align-items: baseline; justify-content: space-between;
      gap: 6px; font-size: 12px; line-height: 18px; color: var(--dti-text-dim); font-weight: 500; }
    .dti-input, .dti-select, .dti-textarea { font-size: 13px; color: var(--dti-text);
      background: var(--dti-surface); border: 0.5px solid var(--dti-border);
      border-radius: 6px; font-family: inherit; box-sizing: border-box;
      transition: border-color .15s; }
    .dti-input, .dti-select { height: 30px; padding: 0 10px; }
    .dti-textarea { padding: 7px 10px; resize: vertical; line-height: 19px; }
    .dti-input:focus, .dti-select:focus, .dti-textarea:focus { outline: none; border-color: var(--dti-brand); }
    .dti-input:focus-visible, .dti-select:focus-visible, .dti-textarea:focus-visible { outline: 2px solid color-mix(in srgb, var(--dti-brand) 22%, transparent); outline-offset: 0; border-color: var(--dti-brand); }
    /* Keyboard focus was invisible on the card and button surfaces. */
    .dti-card-click:focus-visible, .dti-task-main:focus-visible, .dti-stat-btn:focus-visible,
    .dti-btn:focus-visible, .dti-filter:focus-visible, .dti-day:focus-visible,
    .dti-rail-link:focus-visible, .dti-rail-toggle:focus-visible, .dti-menu-btn:focus-visible,
    .dti-menu-item:focus-visible, .dti-heat-cell:focus-visible {
      outline: 2px solid var(--dti-focus); outline-offset: -2px; }
    .dti-input-time { width: 120px; }
    .dti-select { width: 120px; }
    .dti-days { display: flex; gap: 6px; }
    .dti-day { width: 30px; height: 30px; font-size: 12px; border-radius: 8px; cursor: pointer;
      color: var(--dti-text-dim); background: var(--dti-surface);
      border: 0.5px solid var(--dti-border); }
    .dti-day-on { color: var(--dti-brand); border-color: var(--dti-brand); }
    /* A switch reads as state at a glance; a checkbox next to a label does not. */
    .dti-notify { display: flex; flex-direction: column; gap: 6px; }
    .dti-switch { display: flex; align-items: center; gap: 10px; padding: 0; border: 0;
      background: transparent; font: inherit; cursor: pointer; text-align: left; }
    .dti-switch-track { position: relative; flex: none; width: 34px; height: 20px; border-radius: 999px;
      background: var(--dti-surface-alt); box-shadow: inset 0 0 0 0.5px var(--dti-border);
      transition: background .15s; }
    .dti-switch-knob { position: absolute; top: 2px; left: 2px; width: 16px; height: 16px;
      border-radius: 50%; background: var(--dti-card); box-shadow: 0 1px 2px rgba(0,0,0,.2);
      transition: transform .15s; }
    .dti-switch-on .dti-switch-track { background: var(--dti-business); box-shadow: none; }
    .dti-switch-on .dti-switch-knob { transform: translateX(14px); }
    .dti-switch-label { font-size: 12.5px; color: var(--dti-text); }
    .dti-switch:focus-visible { outline: 2px solid var(--dti-focus); outline-offset: 2px; }
    .dti-form-foot { display: flex; align-items: center; gap: 12px; }
    .dti-form-ok { font-size: 11.5px; color: var(--dti-ok); }
    .dti-advanced { border: 0.5px solid var(--dti-border); border-radius: 8px; padding: 8px 12px; }
    .dti-advanced summary { cursor: pointer; }
    .dti-limit-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; padding-top: 10px; }
    .dti-tpl-section { display: flex; flex-direction: column; gap: 8px; }
    /* 12-month activity calendar: a wide panel with a weekday gutter on the
       left and a horizontally scrollable grid of week columns on the right.
       Dots ride a green ramp by volume; a failed day is a red-outlined cell. */
    /* Full-year activity calendar modelled on the CapGen run-history panel:
       a weekday gutter, a month row and a column-major week grid. Cells ride a
       white-to-green ramp by daily volume; a failed day keeps that volume colour
       and gains a red inset ring, so the ring never hides how busy it was. */
    .dti-heat { position: relative; display: flex; flex-direction: column; gap: 12px; padding: 16px 18px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-card); background: var(--dti-card);
      --dti-heat-gap: 3px; --dti-heat-month-h: 16px; }
    .dti-heat-full { width: 100%; }
    .dti-heat-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
    .dti-heat-headtit { display: flex; align-items: baseline; gap: 8px; min-width: 0; }
    .dti-heat-title { font-size: 13.5px; font-weight: 600; color: var(--dti-text); }
    .dti-heat-sub { font-size: 11.5px; color: var(--dti-caption); }
    .dti-heat-stats { display: flex; align-items: center; gap: 14px; font-size: 12px; color: var(--dti-text-dim); flex-wrap: wrap; }
    .dti-heat-stat { display: inline-flex; align-items: center; gap: 5px; }
    .dti-heat-stat b { font-weight: 600; color: var(--dti-text); font-variant-numeric: tabular-nums; }
    .dti-heat-stat-total { color: var(--dti-caption); padding-left: 14px; border-left: 0.5px solid var(--dti-border); }
    .dti-heat-dot { width: 8px; height: 8px; border-radius: 50%; flex: none; }
    .dti-heat-dot-ok { background: var(--dti-ok); }
    .dti-heat-dot-err { background: var(--dti-err); }
    .dti-heat-body { display: flex; align-items: flex-start; gap: 8px; min-width: 0; }
    .dti-heat-weekdays { flex: none; display: grid; grid-template-rows: repeat(7, 1fr); gap: var(--dti-heat-gap);
      width: 26px; align-self: stretch; padding-top: calc(var(--dti-heat-month-h) + 6px);
      color: var(--dti-caption); font-size: 10.5px; line-height: 1; }
    .dti-heat-weekday { display: flex; align-items: center; justify-content: flex-end; padding-right: 2px; }
    .dti-heat-scroll { flex: 1 1 auto; min-width: 0; overflow-x: auto; overflow-y: hidden; padding-bottom: 2px; scrollbar-width: thin; }
    .dti-heat-canvas { min-width: 620px; }
    .dti-heat-months { display: grid; gap: var(--dti-heat-gap); height: var(--dti-heat-month-h); margin-bottom: 6px; }
    .dti-heat-month { color: var(--dti-caption); font-size: 10.5px; line-height: var(--dti-heat-month-h);
      white-space: nowrap; justify-self: start; letter-spacing: .01em; }
    .dti-heat-grid { display: grid; grid-template-rows: repeat(7, auto); gap: var(--dti-heat-gap); }
    .dti-heat-cell { display: block; min-width: 0; aspect-ratio: 1 / 1; border-radius: 2.5px; box-sizing: border-box;
      background: var(--dti-heat-0); box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--dti-border) 45%, transparent);
      transition: background .12s, box-shadow .12s, outline-color .12s; }
    .dti-heat-l0 { background: var(--dti-heat-0); }
    .dti-heat-l1 { background: var(--dti-heat-1); }
    .dti-heat-l2 { background: var(--dti-heat-2); }
    .dti-heat-l3 { background: var(--dti-heat-3); }
    .dti-heat-l4 { background: var(--dti-heat-4); }
    .dti-heat-fail { box-shadow: inset 0 0 0 1.5px var(--dti-err); }
    /* Days after today: keep the year's shape without pretending they are quiet. */
    .dti-heat-future { background: transparent; box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--dti-border) 28%, transparent); }
    /* Hovering a day draws a dark frame around the point (kept outside the cell
       so a failed day's red inset ring still shows). */
    .dti-heat-cell:hover { outline: 1.5px solid var(--dti-text); outline-offset: 1px; }
    .dti-heat-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px 14px; flex-wrap: wrap;
      color: var(--dti-caption); font-size: 11px; line-height: 16px; }
    .dti-heat-range { font-variant-numeric: tabular-nums; }
    .dti-heat-tip { position: absolute; z-index: 5; min-width: 128px; max-width: 220px; padding: 7px 9px;
      border: 0.5px solid var(--dti-line); border-radius: 9px; background: var(--dti-card);
      box-shadow: 0 8px 22px color-mix(in srgb, var(--dti-text) 26%, transparent);
      color: var(--dti-text); pointer-events: none; transform: translate(-50%, -100%); }
    .dti-heat-tipdate { display: block; font-size: 11.5px; font-weight: 600; line-height: 16px; white-space: nowrap; }
    .dti-heat-tipmeta { display: block; margin-top: 2px; color: var(--dti-caption); font-size: 11px; line-height: 16px; white-space: nowrap; font-variant-numeric: tabular-nums; }
    .dti-notices { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-card); background: var(--dti-card); }
    .dti-notices-inrail { padding: 0; border: 0; background: transparent; }
    .dti-notices-inrail .dti-notice-title { max-width: none; }
    .dti-notice-list { display: flex; flex-direction: column; gap: 6px; }
    /* Severity ladder on the notice row: a neutral bar for info, then warn/err
       recolour the bar and tint the row. info stays neutral (not ok-green)
       because paused / never-run are not a success signal. */
    .dti-notice-row { display: flex; align-items: center; gap: 8px; min-width: 0;
      padding: 6px 10px 6px 12px; border-left: 2px solid var(--dti-border); border-radius: 6px; }
    .dti-notice-row:has(.dti-pill-warn) { border-left-color: var(--dti-warn);
      background: color-mix(in srgb, var(--dti-warn) 14%, transparent); }
    .dti-notice-row:has(.dti-pill-err) { border-left-color: var(--dti-err);
      background: color-mix(in srgb, var(--dti-err) 14%, transparent); }
    .dti-notice-title { font-size: 13px; color: var(--dti-text); white-space: nowrap;
      overflow: hidden; text-overflow: ellipsis; flex: none; max-width: 260px; }
    .dti-notice-row .dti-card-meta { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .dti-pill-warn { color: var(--dti-warn); border-color: var(--dti-warn); }
    .dti-dayruns { display: flex; flex-direction: column; gap: 8px; }
    .dti-heat-legend { display: flex; align-items: center; gap: 4px 5px; flex-wrap: wrap; }
    .dti-heat-legendlabel { font-size: 11px; color: var(--dti-caption); }
    .dti-heat-key { display: inline-flex; align-items: center; gap: 5px; margin-right: 7px; font-size: 11px; color: var(--dti-caption); }
    .dti-heat-sample { width: 10px; height: 10px; flex: none; border-radius: 2px;
      box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--dti-border) 30%, transparent); }
    .dti-heat-failbox { width: 10px; height: 10px; flex: none; border-radius: 2px;
      background: var(--dti-heat-0); box-shadow: inset 0 0 0 1.5px var(--dti-err); }
    .dti-tpl-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 10px; }
    .dti-tpl-card { display: flex; flex-direction: column; gap: 8px; padding: 14px;
    .dti-tpl-main { display: flex; flex-direction: column; gap: 8px; padding: 0; border: 0;
      background: transparent; text-align: left; cursor: pointer; color: inherit; font: inherit; }
    .dti-tpl-main:hover .dti-tpl-title { color: var(--dti-brand); }
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-card); background: var(--dti-card); transition: border-color .15s, background .15s; }
    .dti-tpl-card:hover { border-color: var(--dti-line); }
    .dti-tpl-head { display: flex; align-items: center; gap: 8px; }
    .dti-tpl-title { font-size: 13px; font-weight: 600; color: var(--dti-text); }
    .dti-tpl-summary { font-size: 12px; line-height: 18px; color: var(--dti-text-dim);
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    /* The meta line is long ("内置模板 · 每周一 09:00"); without letting it
       shrink it squeezes the two buttons until they overlap. */
    .dti-tpl-foot { display: flex; align-items: center; justify-content: space-between;
      gap: 10px; margin-top: auto; flex-wrap: wrap; }
    .dti-tpl-foot .dti-card-meta { min-width: 0; flex: 1 1 90px; white-space: normal; }
    .dti-tpl-foot .dti-row-gap { flex: none; flex-wrap: nowrap; }
    .dti-pre { font-size: 13px; line-height: 1.65; white-space: pre-wrap; word-break: break-word; margin: 0;
      color: var(--dti-text); font-family: inherit; }
    .dti-btn { height: 30px; padding: 0 14px; font-size: 13px; font-weight: 500; border-radius: 6px; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      color: var(--dti-text); background: var(--dti-surface);
      border: 0.5px solid var(--dti-border); white-space: nowrap;
      transition: background .15s, border-color .15s, color .15s; }
    .dti-btn:hover:not(:disabled) { background: var(--dti-hover); }
    .dti-btn:disabled { opacity: 0.5; cursor: not-allowed; }
    .dti-btn-primary { background: var(--dti-business); color: var(--dti-surface); border-color: transparent; }
    .dti-btn-primary:hover:not(:disabled) { background: color-mix(in srgb, var(--dti-business) 88%, var(--dti-text)); }
    .dti-card { display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 12px 14px; border: 0.5px solid var(--dti-line-soft);
      border-radius: var(--dti-radius-card); background: var(--dti-card);
      transition: border-color .15s, background .15s; }
    .dti-card-click { cursor: pointer; }
    .dti-card-click:hover { background: var(--dti-hover); }
    .dti-card-main { display: flex; flex-direction: column; gap: 3px; min-width: 0; flex: 1; }
    .dti-card-title { font-size: 13px; font-weight: 500; color: var(--dti-text);
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .dti-card-meta { display: flex; align-items: center; gap: 6px; flex-wrap: wrap;
      font-size: 12px; line-height: 18px; color: var(--dti-text-mute); }
    .dti-pill { display: inline-flex; align-items: center; justify-content: center; justify-self: start;
      font-size: 11px; font-weight: 500; line-height: 17px; padding: 1px 6px;
      border-radius: var(--dti-radius-pill); white-space: nowrap;
      color: var(--dti-text-dim); background: var(--dti-surface-sunken); }
    .dti-pill-ok { color: var(--dti-ok); background: var(--dti-ok-soft); }
    /* Text and fill used the same token, so the label vanished. Tint the fill
       from the error colour instead. */
    .dti-pill-err { color: var(--dti-err); background: color-mix(in srgb, var(--dti-err) 14%, transparent); }
    .dti-empty-icon { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 14px;
      font-size: 20px; line-height: 1; color: var(--dti-business);
      background: color-mix(in srgb, var(--dti-business) 12%, var(--dti-card)); }
    /* A dashed frame reads as "nothing here yet" instead of an unloaded page. */
    .dti-empty { display: flex; flex-direction: column; align-items: center; gap: 6px;
      padding: 42px 20px; text-align: center;
      border: 0.5px dashed var(--dti-line); border-radius: var(--dti-radius-card); }
    /* Host SegmentedControl exposes no size prop and draws a rounded-rect container
       with no border. Align to CapGen's pill (999px) + hairline border through
       className + structural selectors. The sliding indicator's 4px inset is tied
       to the host's 4px container padding, so that padding stays untouched and the
       selected-state colour remains host-controlled. */
    .dti-root .dti-segmented { border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-pill); }
    .dti-segmented [role="tab"] { border-radius: var(--dti-radius-pill); padding: 0 14px; font-size: 12.5px; }
    .dti-segmented > span[aria-hidden="true"] { border-radius: var(--dti-radius-pill); }
    .dti-empty-title { font-size: 13px; font-weight: 500; color: var(--dti-text-dim); }
    .dti-empty-hint { font-size: 12px; line-height: 18px; color: var(--dti-text-mute); max-width: 420px; }
    .dti-error { display: flex; flex-direction: column; gap: 8px; align-items: flex-start; padding: 14px;
      border: 0.5px solid var(--dti-err); border-radius: var(--dti-radius-card);
      /* Fill and text were the same token, so the message was invisible. */
      background: color-mix(in srgb, var(--dti-err) 12%, var(--dti-card)); }
    .dti-error-text { font-size: 13px; line-height: 20px; color: var(--dti-err); }
    .dti-detail-body { padding: 16px 18px; border: 0.5px solid var(--dti-line-soft);
      border-radius: var(--dti-radius-card); background: var(--dti-card); }
    .dti-md { font-size: 13px; line-height: 1.7; color: var(--dti-text); }
    .dti-md-code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; padding: 1px 5px; border-radius: 4px; background: var(--dti-surface-sunken); }
    .dti-md-link { color: var(--dti-brand); text-decoration: none; }
    .dti-md-link:hover { text-decoration: underline; }
    .dti-section-label { font-size: 12px; font-weight: 600; color: var(--dti-text-mute); margin-top: 26px;
      padding-bottom: 6px; border-bottom: 0.5px solid var(--dti-line-soft); }
    .dti-spinner { font-size: 13px; color: var(--dti-text-mute); padding: 32px 0; text-align: center; }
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
    h2: { fontSize: '16px', fontWeight: 700, margin: '18px 0 8px', color: 'var(--dti-text)' },
    h3: { fontSize: '14px', fontWeight: 600, margin: '16px 0 6px', color: 'var(--dti-text)' },
    h4: { fontSize: '13px', fontWeight: 600, margin: '12px 0 4px', color: 'var(--dti-text-dim)' },
    p: { margin: '0 0 10px', lineHeight: 1.7 },
    quote: { margin: '0 0 12px', padding: '8px 12px', borderLeft: '2px solid var(--dti-border)',
      color: 'var(--dti-text-dim)', background: 'var(--dti-surface-sunken)', borderRadius: '0 6px 6px 0' },
    ul: { margin: '0 0 10px', paddingLeft: '20px' },
    li: { margin: '0 0 4px', lineHeight: 1.65 },
    hr: { border: 'none', borderTop: '0.5px solid var(--dti-border)', margin: '16px 0' },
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

  /** Relative day label for "next run": today / tomorrow / in N days / in Nh. */
  function relativeDay(value) {
    if (!value) return '';
    const when = new Date(value);
    if (Number.isNaN(when.getTime())) return '';
    const startToday = new Date(); startToday.setHours(0, 0, 0, 0);
    const startTarget = new Date(when); startTarget.setHours(0, 0, 0, 0);
    const days = Math.round((startTarget.getTime() - startToday.getTime()) / 86400000);
    if (days === 0) return t('relToday');
    if (days === 1) return t('relTomorrow');
    if (days === 2) return t('relAfterTomorrow');
    if (days > 2) return t('relDays', { n: days });
    if (days === -1) return t('relDaysAgo', { n: 1 });
    if (days < -1) return t('relDaysAgo', { n: Math.abs(days) });
    return '';
  }

  function ensureStyle() {
    if (typeof document === 'undefined') return;
    const existing = document.getElementById(STYLE_ID);
    if (existing) {
      // HMR replaces the client module but keeps the old <style> node. Without
      // refreshing its text, CSS fixes appear to not apply until an app restart.
      if (existing.textContent !== CSS) existing.textContent = CSS;
      return;
    }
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

  // ---------------------------------------------------------------------------
  // P6 lazy loading: page-level cache, revalidation, snapshots and warm-up.
  //
  // A tab keeps its own entry in PAGE_CACHE, so switching tabs repaints the last
  // payload immediately and revalidates in the background. IN_FLIGHT is the
  // in-flight request table: two components asking for the same path share one
  // network read instead of racing each other.
  // ---------------------------------------------------------------------------
  const PAGE_CACHE = new Map(); // path -> { data, status, updatedAt }
  const IN_FLIGHT = new Map(); // in-flight request per path (dedupe)
  const SNAPSHOT_VERSION = 1;
  const SNAPSHOT_KEY_PREFIX = 'dti.page.snapshot.v1';
  const SNAPSHOT_TTL_MS = 10 * 60 * 1000; // 10 minutes
  const SNAPSHOT_MAX_BYTES = 200 * 1024; // one snapshot entry, serialised length
  // Snapshot only carries display fields: never tokens, prompts, HTML or raw text.
  const SNAPSHOT_BLOCKED_KEY = /^(?:token|accessToken|refreshToken|secret|password|passwd|apiKey|apikey|authorization|cookie|setCookie|webhook|webhookUrl|prompt|instruction|html|raw|rawHtml|content|body|markdown|text|stack)$/i;

  let lastWarmAt = 0;
  let warmStarted = false;
  let lastTabClickAt = 0;
  let pageBootAt = 0;

  function nowMs() {
    try {
      if (typeof performance !== 'undefined' && performance && typeof performance.now === 'function') return performance.now();
    } catch {}
    return Date.now();
  }
  pageBootAt = nowMs();

  /** Clicking a tab is the start of the first-open measurement. */
  function markTabClick() { lastTabClickAt = nowMs(); }

  function snapshotKey(path) {
    return path == null || path === '' ? SNAPSHOT_KEY_PREFIX : SNAPSHOT_KEY_PREFIX + ':' + String(path);
  }

  function storageGet(key) {
    try { return typeof localStorage !== 'undefined' && localStorage ? localStorage.getItem(key) : null; } catch { return null; }
  }
  function storageSet(key, value) {
    try { if (typeof localStorage !== 'undefined' && localStorage) { localStorage.setItem(key, value); return true; } } catch {}
    return false;
  }
  function storageRemove(key) {
    try { if (typeof localStorage !== 'undefined' && localStorage) localStorage.removeItem(key); } catch {}
  }

  /** Deep copy with sensitive/raw keys removed and long values truncated. */
  function sanitizeSnapshotValue(value, depth) {
    if (value == null) return value;
    if (typeof value === 'string') return value.length > 2048 ? value.slice(0, 2048) + '…' : value;
    if (typeof value === 'number' || typeof value === 'boolean') return value;
    if (depth > 5) return undefined;
    if (Array.isArray(value)) {
      const rows = [];
      for (const item of value.slice(0, 120)) {
        const clean = sanitizeSnapshotValue(item, depth + 1);
        if (clean !== undefined) rows.push(clean);
      }
      return rows;
    }
    if (typeof value === 'object') {
      const out = {};
      for (const name of Object.keys(value)) {
        if (SNAPSHOT_BLOCKED_KEY.test(name)) continue;
        const clean = sanitizeSnapshotValue(value[name], depth + 1);
        if (clean !== undefined) out[name] = clean;
      }
      return out;
    }
    return undefined;
  }

  /** readSnapshot(path[, now]) -> cached display payload, or undefined when absent/expired. */
  function readSnapshot(path, now) {
    try {
      const raw = storageGet(snapshotKey(path));
      if (!raw) return undefined;
      const parsed = JSON.parse(raw);
      if (!parsed || parsed.v !== SNAPSHOT_VERSION || typeof parsed.at !== 'number') return undefined;
      const stamp = now === undefined ? Date.now() : Number(now);
      if (!Number.isFinite(stamp)) return undefined;
      if (stamp - parsed.at > SNAPSHOT_TTL_MS) { storageRemove(snapshotKey(path)); return undefined; }
      return parsed.data;
    } catch { return undefined; }
  }

  /** writeSnapshot(path, data[, now]) -> true when written; false when empty/oversize. */
  function writeSnapshot(path, data, now) {
    try {
      // Measure the incoming payload first: an oversize response is rejected
      // outright, never shrunk into a "valid" snapshot by field scrubbing.
      const original = JSON.stringify(data);
      if (!original || original.length > SNAPSHOT_MAX_BYTES) return false;
      const clean = sanitizeSnapshotValue(data, 0);
      const payload = { v: SNAPSHOT_VERSION, at: now === undefined ? Date.now() : Number(now), data: clean };
      const raw = JSON.stringify(payload);
      if (!raw || raw.length > SNAPSHOT_MAX_BYTES) return false;
      return storageSet(snapshotKey(path), raw);
    } catch { return false; }
  }

  /** Memory cache first; a cold tab hydrates synchronously from its snapshot. */
  function getPageCache(path) {
    const key = String(path || '');
    const hit = PAGE_CACHE.get(key);
    if (hit) return hit;
    const snapshot = readSnapshot(key);
    if (snapshot !== undefined) {
      const entry = { data: snapshot, status: 'ready', updatedAt: Date.now(), fromSnapshot: true };
      PAGE_CACHE.set(key, entry);
      return entry;
    }
    return null;
  }

  function clearPageCache() {
    PAGE_CACHE.clear();
    IN_FLIGHT.clear();
  }

  /**
   * fetchPage(path[, snapshot]) -> Promise<body>. One request per path: callers
   * that arrive while a request is in flight join it instead of starting another.
   */
  function fetchPage(path, snapshot) {
    const key = String(path || '');
    if (IN_FLIGHT.has(key)) return IN_FLIGHT.get(key);
    const request = fetch(PAGE_ROUTE + key, { headers: { accept: 'application/json' } })
      .then(async response => {
        if (response.status === 404) {
          const error = new Error('host_not_ready');
          error.code = 'host_not_ready';
          throw error;
        }
        const body = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(body.reason || body.error || ('HTTP ' + response.status));
        return body;
      })
      .then(body => {
        PAGE_CACHE.set(key, { data: body, status: 'ready', updatedAt: Date.now() });
        if (snapshot !== false) writeSnapshot(key, body);
        return body;
      });
    IN_FLIGHT.set(key, request);
    const done = () => { IN_FLIGHT.delete(key); };
    request.then(done, done);
    return request;
  }

  function hasFreshSnapshot(path) { return readSnapshot(path) !== undefined; }

  /**
   * Warm-up runs after first paint. It touches at most two endpoints, skips any
   * path already covered by a fresh snapshot, skips repeats inside ten seconds,
   * and resets the guard on failure so a later attempt can try again.
   */
  function startWarm() {
    if (warmStarted) return;
    const stamp = Date.now();
    if (lastWarmAt && stamp - lastWarmAt < 10000) return;
    warmStarted = true;
    lastWarmAt = stamp;
    const jobs = [];
    try {
      if (!hasFreshSnapshot('/summary')) jobs.push(fetchPage('/summary'));
      if (!hasFreshSnapshot('/reports?limit=12')) jobs.push(fetchPage('/reports?limit=12'));
    } catch (error) {
      lastWarmAt = 0;
      warmStarted = false;
      return;
    }
    Promise.all(jobs).then(() => { warmStarted = false; }, () => { lastWarmAt = 0; warmStarted = false; });
  }

  /** One fetch per tab path; cached data paints first, then revalidates. */
  function useEndpoint(path, version) {
    const key = String(path || '');
    const [state, setState] = React.useState(() => {
      const cached = getPageCache(key);
      if (cached) return { status: 'revalidating', data: cached.data, error: '', code: '', fromCache: true };
      return { status: 'loading', data: null, error: '', code: '', fromCache: false };
    });
    React.useEffect(() => {
      let alive = true;
      const cached = getPageCache(key);
      if (cached) setState({ status: 'revalidating', data: cached.data, error: '', code: '', fromCache: true });
      else setState({ status: 'loading', data: null, error: '', code: '', fromCache: false });
      // A sibling component may have fetched this path moments ago (board stats
      // and rail share /summary); reuse it and still schedule a later revalidate.
      if (cached && !cached.fromSnapshot && version === 0 && Date.now() - cached.updatedAt < 1000) {
        setState({ status: 'ready', data: cached.data, error: '', code: '', fromCache: true });
        return () => { alive = false; };
      }
      fetchPage(key)
        .then(body => { if (alive) setState({ status: 'ready', data: body, error: '', code: '', fromCache: false }); })
        .catch(error => {
          if (!alive) return;
          const fallback = getPageCache(key);
          setState({
            status: 'error',
            data: fallback ? fallback.data : null,
            error: error && error.message ? error.message : String(error),
            code: error && error.code ? error.code : '',
            fromCache: !!fallback,
          });
        });
      return () => { alive = false; };
    }, [key, version]);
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
      if (!response.ok) throw new Error(payload.message || payload.reason || payload.error || ('HTTP ' + response.status));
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

  /** A non-destructive failure note: the page keeps its last good data below it. */
  function ErrorBanner({ message, code, onRetry }) {
    const text = code === 'host_not_ready' ? t('hostNotReady') : t('loadFailed', { message });
    return h('div', { className: 'dti-banner dti-banner-err dti-error-banner', role: 'alert' },
      h('span', { className: 'dti-banner-text' }, text),
      onRetry ? h('button', { className: 'dti-btn dti-btn-sm', type: 'button', onClick: onRetry }, t('retry')) : null);
  }

  function StateBlock({ state, onRetry, skeleton, children }) {
    // A skeleton reads as "content is coming"; a spinner string reads as "wait".
    if (state.status === 'loading') return skeleton || h(Skeleton, { rows: 3 });
    if (state.status === 'error') {
      // A failed revalidation must not blank a page that already has data.
      if (state.data != null) {
        return h('div', { className: 'dti-state-with-error' },
          h(ErrorBanner, { message: state.error, code: state.code, onRetry }),
          children(state.data));
      }
      const message = state.code === 'host_not_ready' ? t('hostNotReady') : t('loadFailed', { message: state.error });
      return h('div', { className: 'dti-error' },
        h('div', { className: 'dti-error-text' }, message),
        h('button', { className: 'dti-btn', type: 'button', onClick: onRetry }, t('retry')));
    }
    return children(state.data);
  }

  /** Host-wide problems surface once at the top of the page. */
  function PageBanners({ version, onRetry }) {
    const state = useEndpoint('/summary', version);
    const health = state.data && state.data.health ? state.data.health : null;
    const loadError = state.status === 'error' ? String(state.error || '') : '';
    // A transient summary failure must not leave a permanent red box behind:
    // the banner is dismissible, and a later successful read re-arms it.
    const [loadErrorDismissed, setLoadErrorDismissed] = React.useState(false);
    React.useEffect(() => { if (!loadError) setLoadErrorDismissed(false); }, [loadError]);
    // Fingerprinted dismissals, persisted so the warn banner does not nag while
    // the same failures persist; a genuinely new failure brings it back.
    const [dismissedIssues, setDismissedIssues] = React.useState(() => {
      try {
        const raw = typeof localStorage !== 'undefined' ? localStorage.getItem('dti.banners.issues.dismissed') : null;
        const list = raw ? JSON.parse(raw) : [];
        return Array.isArray(list) ? list : [];
      } catch { return []; }
    });
    const issueKey = issue => String(issue && issue.taskId || '') + '|' + String(issue && issue.startedAt || '') + '|' + String(issue && issue.status || '');
    const banners = [];
    if (health && health.unavailable) {
      banners.push(h('div', { key: 'unavailable', className: 'dti-banner dti-banner-warn' },
        h('span', { className: 'dti-banner-text' }, t('bannerScheduleUnavailable'))));
    }
    const issues = health && Array.isArray(health.recentIssues) ? health.recentIssues : [];
    const dismissed = new Set(dismissedIssues);
    const unseen = issues.filter(issue => !dismissed.has(issueKey(issue)));
    if (issues.length > 0 && unseen.length > 0) {
      banners.push(h('div', { key: 'issues', className: 'dti-banner dti-banner-warn' },
        h('span', { className: 'dti-banner-text' }, t('bannerRecentIssues', { count: issues.length })),
        h('button', {
          type: 'button', className: 'dti-banner-close',
          'aria-label': t('dismissBanner'), title: t('dismissBanner'),
          onClick: () => {
            const keys = issues.map(issueKey);
            setDismissedIssues(keys);
            try { if (typeof localStorage !== 'undefined') localStorage.setItem('dti.banners.issues.dismissed', JSON.stringify(keys)); } catch {}
          },
        }, '\u00d7')));
    }
    if (loadError && !loadErrorDismissed) {
      banners.push(h('div', { key: 'load', className: 'dti-banner dti-banner-err' },
        h('span', { className: 'dti-banner-text' }, loadError),
        onRetry ? h('button', { className: 'dti-btn dti-btn-sm', type: 'button', onClick: onRetry }, t('retry')) : null,
        h('button', {
          type: 'button', className: 'dti-banner-close',
          'aria-label': t('dismissBanner'), title: t('dismissBanner'),
          onClick: () => setLoadErrorDismissed(true),
        }, '\u00d7')));
    }
    if (banners.length === 0) return null;
    return h('div', { className: 'dti-banners' }, banners);
  }

  function Empty({ title, hint, icon }) {
    return h('div', { className: 'dti-empty' },
      icon ? h('div', { className: 'dti-empty-icon' }, icon) : null,
      h('div', { className: 'dti-empty-title' }, title),
      hint ? h('div', { className: 'dti-empty-hint' }, hint) : null);
  }

  /** Small stat tile used by the board and the task overview. */
  function Stat({ label, value, hint, tone, onClick }) {
    const body = h('div', { className: 'dti-stat' + (onClick ? ' dti-stat-link' : '') },
      h('div', { className: 'dti-stat-label' }, label),
      h('div', { className: 'dti-stat-value' + (tone ? ' dti-stat-' + tone : '') }, String(value)),
      hint ? h('div', { className: 'dti-stat-hint' }, hint) : null);
    if (!onClick) return body;
    return h('button', { type: 'button', className: 'dti-stat-btn', onClick }, body);
  }

  function jumpTo(anchor) {
    try {
      const node = typeof document !== 'undefined' && document.getElementById('dti-anchor-' + anchor);
      if (node && typeof node.scrollIntoView === 'function') node.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch {}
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

  /** Skeleton placeholder so a slow endpoint does not show an empty page. */
  function Skeleton({ rows }) {
    const count = Number(rows) || 3;
    const parts = [];
    for (let index = 0; index < count; index += 1) {
      parts.push(h('div', { key: String(index), className: 'dti-skeleton-row' },
        h('div', { className: 'dti-skeleton-bar dti-skeleton-lg' }),
        h('div', { className: 'dti-skeleton-bar dti-skeleton-sm' })));
    }
    return h('div', { className: 'dti-skeleton' }, parts);
  }

  // ---------------------------------------------------------------------------
  // P6 page skeletons. Each mirrors the layout it replaces, so the first paint
  // (synchronous, before any fetch resolves) already has the page's shape.
  // The base Skeleton above stays as the low-level atom used by small panels.
  // ---------------------------------------------------------------------------
  function SkeletonBar({ width, height }) {
    const style = {};
    if (width) style.width = width;
    if (height) style.height = height;
    return h('div', { className: 'dti-skel-bar', style: Object.keys(style).length ? style : undefined });
  }

  function BoardSkeleton() {
    const stats = [];
    for (let index = 0; index < 6; index += 1) {
      stats.push(h('div', { key: 'stat' + index, className: 'dti-skel-stat' },
        h(SkeletonBar, { width: '44%' }),
        h(SkeletonBar, { width: '70%', height: 8 })));
    }
    const cards = [];
    for (let index = 0; index < 4; index += 1) {
      cards.push(h('div', { key: 'card' + index, className: 'dti-skel-card' },
        h('div', { className: 'dti-skel-card-head' },
          h('span', { className: 'dti-skel-chip' }),
          h(SkeletonBar, { width: '28%', height: 8 })),
        h(SkeletonBar, { width: '74%' }),
        h(SkeletonBar, { width: '94%', height: 8 })));
    }
    const side = [];
    for (let index = 0; index < 3; index += 1) {
      side.push(h('div', { key: 'side' + index, className: 'dti-skel-card' },
        h(SkeletonBar, { width: '54%' }),
        h(SkeletonBar, { width: '82%', height: 8 }),
        h(SkeletonBar, { width: '66%', height: 8 })));
    }
    return h('div', { className: 'dti-skel dti-board-skeleton', role: 'status', 'aria-label': t('loading') },
      h('div', { className: 'dti-skel-stats' }, stats),
      h('div', { className: 'dti-skel-split' },
        h('div', { className: 'dti-skel-main' }, cards),
        h('div', { className: 'dti-skel-side' }, side)));
  }

  function TasksSkeleton() {
    const filters = h('div', { className: 'dti-skel-filters' },
      [0, 1, 2].map(index => h('span', { key: 'f' + index, className: 'dti-skel-filter' })),
      h('span', { className: 'dti-skel-search' }));
    const rows = [];
    for (let index = 0; index < 6; index += 1) {
      rows.push(h('div', { key: 'row' + index, className: 'dti-skel-trow' },
        h('span', { className: 'dti-skel-chip' }),
        h('span', { className: 'dti-skel-chip' }),
        h(SkeletonBar, { width: '82%' }),
        h(SkeletonBar, { width: '64%', height: 8 }),
        h(SkeletonBar, { width: '58%', height: 8 }),
        h('span', { className: 'dti-skel-chip' })));
    }
    return h('div', { className: 'dti-skel dti-tasks-skeleton', role: 'status', 'aria-label': t('loading') },
      filters,
      h('div', { className: 'dti-skel-thead' }),
      rows);
  }

  function RunsSkeleton() {
    const rows = [];
    for (let index = 0; index < 5; index += 1) {
      rows.push(h('div', { key: 'run' + index, className: 'dti-skel-run' },
        h('div', { className: 'dti-skel-card-head' },
          h(SkeletonBar, { width: '26%' }),
          h('span', { className: 'dti-skel-chip' })),
        h(SkeletonBar, { width: '88%', height: 8 })));
    }
    return h('div', { className: 'dti-skel dti-runs-skeleton', role: 'status', 'aria-label': t('loading') },
      h('div', { className: 'dti-skel-heat' }),
      rows);
  }

  function ReportsSkeleton() {
    const cards = [];
    for (let index = 0; index < 4; index += 1) {
      cards.push(h('div', { key: 'report' + index, className: 'dti-skel-card' },
        h('div', { className: 'dti-skel-card-head' },
          h('span', { className: 'dti-skel-chip' }),
          h(SkeletonBar, { width: '22%', height: 8 })),
        h(SkeletonBar, { width: '68%', height: 12 }),
        h(SkeletonBar, { width: '96%', height: 8 }),
        h(SkeletonBar, { width: '84%', height: 8 })));
    }
    return h('div', { className: 'dti-skel dti-reports-skeleton', role: 'status', 'aria-label': t('loading') }, cards);
  }

  function DetailSkeleton() {
    const lines = [];
    for (let index = 0; index < 4; index += 1) {
      lines.push(h('div', { key: 'line' + index, className: 'dti-skel-line-row' },
        h(SkeletonBar, { width: '18%', height: 8 }),
        h(SkeletonBar, { width: index % 2 === 0 ? '72%' : '58%', height: 8 })));
    }
    return h('div', { className: 'dti-skel dti-detail-skeleton', role: 'status', 'aria-label': t('loading') },
      h('div', { className: 'dti-skel-detail-head' },
        h(SkeletonBar, { width: '16%', height: 8 }),
        h(SkeletonBar, { width: '48%', height: 16 }),
        h(SkeletonBar, { width: '64%', height: 8 })),
      h('div', { className: 'dti-skel-card dti-skel-body' }, lines));
  }

  function ReportViewSkeleton() {
    const lines = [];
    const widths = ['96%', '92%', '88%', '94%', '70%', '90%', '54%'];
    for (let index = 0; index < widths.length; index += 1) {
      lines.push(h(SkeletonBar, { key: 'p' + index, width: widths[index], height: 9 }));
    }
    return h('div', { className: 'dti-skel dti-reportview-skeleton', role: 'status', 'aria-label': t('loading') },
      h('div', { className: 'dti-skel-article' },
        h(SkeletonBar, { width: '58%', height: 18 }),
        h(SkeletonBar, { width: '28%', height: 8 }),
        h('div', { className: 'dti-skel-article-body' }, lines)));
  }

  /** Timed-brief style relative time; falls back to the report date. */
  function briefTime(report) {
    const stamp = Date.parse(report && report.createdAt) || Date.parse(String(report && report.date || '') + 'T08:00:00')
    if (!Number.isFinite(stamp)) return t('dateAgo', { date: String(report && report.date || '') })
    const minutes = Math.max(0, Math.floor((Date.now() - stamp) / 60000))
    if (minutes < 1) return t('justNow')
    if (minutes < 60) return t('minutesAgo', { n: minutes })
    if (minutes < 1440) return t('hoursAgo', { n: Math.floor(minutes / 60) })
    if (minutes < 43200) return t('daysAgo', { n: Math.floor(minutes / 1440) })
    return t('dateAgo', { date: String(report && report.date || '') })
  }

  function ReportsTab({ version, days, onOpen, onGotoTasks }) {
    const activeDays = days || '0';
    const { state, loadMore, reload } = usePagedList('/reports' + '?days=' + activeDays, version, 'reports', 20);
    const today = new Date().toISOString().slice(0, 10);
    // The time-range filter lives above the stats strip in the page shell and is
    // shared with the counters, so this tab only lists the reports.
    const parts = [];
    if (state.status === 'loading') parts.push(h(ReportsSkeleton));
    else {
      if (state.status === 'error') {
        parts.push(h(ErrorBanner, { message: state.error, code: state.code, onRetry: reload }));
      }
      if (state.items.length === 0) {
        if (state.status !== 'error') {
          // Graded: no report yet means the user needs a task, not a blank list.
          parts.push(h('div', { className: 'dti-empty' },
            h('div', { className: 'dti-empty-icon' }, '◷'),
            h('div', { className: 'dti-empty-title' }, t('listEmpty')),
            h('div', { className: 'dti-empty-hint' }, t('listHint')),
            h('div', { className: 'dti-empty-actions' },
              h('button', { className: 'dti-btn dti-btn-primary', type: 'button', onClick: () => onGotoTasks && onGotoTasks() },
                t('viewTasks') + ' →'))));
        }
      } else {
        // Timed-brief cards: icon + kind + schedule + relative time on top,
        // then the headline and a short digest from the report body. The whole
        // card is the click target, so mouse and keyboard share one affordance.
        const kinds = (COPY[locale()] || COPY.zh).briefKind || {}
        const rows = state.items.map(report => {
          const category = report.category || 'daily'
          return h('button', {
            key: report.key || report.date,
            type: 'button',
            className: 'dti-brief-card' + (report.date === today ? ' dti-report-today' : ''),
            title: report.title || report.date,
            onClick: () => onOpen(report.key || report.date),
          },
            h('span', { className: 'dti-brief-top' },
              h(KindIcon, { category }),
              h('span', { className: 'dti-brief-kind' }, kinds[category] || category),
              h('span', { className: 'dti-cat' }, t('scheduled')),
              h('span', { className: 'dti-brief-spacer' }),
              h('span', { className: 'dti-brief-time' }, briefTime(report)),
              h('span', { className: 'dti-brief-open', 'aria-hidden': 'true' }, '↗')),
            h('span', { className: 'dti-brief-title' }, report.title || report.date),
            h('span', { className: 'dti-brief-summary' },
              report.summary || t('items', { count: report.items })));
        });
        parts.push(h('div', { className: 'dti-brief-list' }, ...rows));
        parts.push(h('div', { className: 'dti-pager' },
          h('span', { className: 'dti-card-meta' }, state.items.length + ' / ' + state.total),
          state.hasMore
            ? h('button', { className: 'dti-btn dti-btn-sm', type: 'button', onClick: loadMore }, t('loadMore'))
            : null));
      }
    }
    return h('div', { className: 'dti-reports-page' }, parts);
  }

  function ReportView({ date, onBack }) {
    // A dedicated detail page: fetch the report's HTML through the page's authed
    // channel and render it full-height (an iframe src navigation would 401).
    const [state, setState] = React.useState({ status: 'loading', html: '', error: '' });
    React.useEffect(() => {
      let alive = true;
      setState({ status: 'loading', html: '', error: '' });
      fetch(PAGE_ROUTE + '/report/html?date=' + encodeURIComponent(date), { headers: { accept: 'text/html' } })
        .then(r => (r.ok ? r.text() : Promise.reject(new Error('HTTP ' + r.status))))
        .then(text => { if (alive) setState({ status: 'ready', html: text, error: '' }); })
        .catch(err => { if (alive) setState({ status: 'error', html: '', error: err && err.message ? err.message : String(err) }); });
      return () => { alive = false; };
    }, [date]);
    const html = state.html;
    const error = state.error;
    const openTab = () => {
      if (!html) return;
      try { window.open(URL.createObjectURL(new Blob([html], { type: 'text/html' })), '_blank'); } catch { /* blocked */ }
    };
    return h('div', { className: 'dti-report-detail' },
      h('div', { className: 'dti-report-detail-bar' },
        h('button', { className: 'dti-btn', type: 'button', onClick: onBack }, '← ' + t('back')),
        h('button', { className: 'dti-btn dti-btn-sm', type: 'button', onClick: openTab }, t('openHtml'))),
      error
        ? h('div', { className: 'dti-error' }, h('div', { className: 'dti-error-text' }, t('loadFailed', { message: error })))
        : state.status === 'loading'
          ? h(ReportViewSkeleton)
          : h('iframe', { className: 'dti-report-frame dti-report-frame-page', srcDoc: html, title: date }));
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
          h('div', { className: 'dti-card-meta' }, [task.scheduledAt, task.category].filter(Boolean).join(' · '))),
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

  function NoticesSection({ version, inRail }) {
    const state = useEndpoint('/notices', version);
    if (!state.data) return null;
    const notices = Array.isArray(state.data?.notices) ? state.data.notices : [];
    const shown = notices.slice(0, 4);
    const rest = notices.length - shown.length;
    const tone = level => (level === 'error' ? ' dti-pill-err' : level === 'warn' ? ' dti-pill-warn' : '');
    return h('div', { className: inRail ? 'dti-notices dti-notices-inrail' : 'dti-notices' },
      inRail ? null : h('div', { className: 'dti-section-label' }, t('notices')),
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
  function HeatmapSection({ version }) {
    // A full-year activity calendar modelled on CapGen's run-history panel: a
    // weekday gutter, a month row and a column-major week grid. Cells ride a
    // white-to-green ramp by daily volume; a failed day keeps that volume colour
    // and gains a red inset ring. Hovering a day shows a small stat tooltip;
    // cells are not clickable, matching CapGen.
    const state = useEndpoint('/heatmap?year=1', version);
    const cardRef = React.useRef(null);
    const [tip, setTip] = React.useState(null);
    if (!state.data) return null;
    const cells = Array.isArray(state.data?.cells) ? state.data.cells : [];
    if (cells.length === 0) return null;
    const summary = state.data?.summary || cells.reduce((acc, cell) => {
      acc.total += cell.total || 0; acc.success += cell.success || 0; acc.failed += cell.failed || 0;
      return acc;
    }, { total: 0, success: 0, failed: 0 });
    // Absolute levels, not a share of the peak: a single run must read as green.
    const level = total => (total <= 0 ? 0 : total === 1 ? 1 : total === 2 ? 2 : total <= 4 ? 3 : 4);
    // A failed day keeps its volume colour and gains the fail ring on top.
    const cellClass = cell => 'dti-heat-cell dti-heat-l' + level(cell.total)
      + (cell.failed > 0 ? ' dti-heat-fail' : '')
      + (cell.future && cell.total === 0 ? ' dti-heat-future' : '');
    const weekdayIndex = date => (new Date(date + 'T00:00:00').getDay() + 6) % 7;
    const pad = weekdayIndex(cells[0].date);
    const slots = [];
    for (let index = 0; index < pad; index += 1) slots.push(null);
    cells.forEach(cell => slots.push(cell));
    const weeks = Math.ceil(slots.length / 7);
    const firstDate = new Date(cells[0].date + 'T00:00:00');
    const startMonday = new Date(firstDate); startMonday.setDate(firstDate.getDate() - pad);
    const monthsShort = COPY[locale()].monthsShort || [];
    const firstCellMonth = firstDate.getMonth();
    const monthCells = [];
    let lastMonth = -1;
    let lastLabelWeek = -99;
    for (let week = 0; week < weeks; week += 1) {
      const day = new Date(startMonday); day.setDate(startMonday.getDate() + week * 7);
      const month = day.getMonth();
      const fresh = month !== lastMonth;
      if (fresh) lastMonth = month;
      const leadingPartial = week === 0 && month !== firstCellMonth;
      const roomy = week - lastLabelWeek >= 3;
      const show = fresh && !leadingPartial && roomy;
      if (show) lastLabelWeek = week;
      monthCells.push({ key: week, label: show ? (monthsShort[month] || (month + 1) + '月') : '' });
    }
    const weekdays = COPY[locale()].heatWeekdays || ['', '', '', '', '', '', ''];
    const rangeLabel = (() => {
      const start = cells[0].date, end = cells[cells.length - 1].date;
      const fmt = date => date.slice(0, 4) + '.' + date.slice(5, 7);
      return fmt(start) + ' – ' + fmt(end);
    })();
    // Tooltip text: a date line and a compact run/success/failure summary.
    const weekdayShort = COPY[locale()].weekdayShort || [];
    const two = n => String(n).padStart(2, '0');
    const tipDate = cell => {
      const d = new Date(cell.date + 'T00:00:00');
      const wd = weekdayShort[d.getDay()] || '';
      return locale() === 'zh'
        ? d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + wd
        : wd + ' ' + d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate());
    };
    const tipMeta = cell => {
      if (cell.future && cell.total === 0) return t('heatFuture');
      if (cell.total === 0) return t('heatNoRuns');
      const parts = [cell.total + ' ' + t('totalRuns')];
      if (cell.success > 0) parts.push(cell.success + ' ' + t('success'));
      if (cell.failed > 0) parts.push(cell.failed + ' ' + t('failed'));
      return parts.join(' · ');
    };
    const showTip = (cell, event) => {
      const card = cardRef.current;
      if (!card) return;
      const box = event.currentTarget.getBoundingClientRect();
      const base = card.getBoundingClientRect();
      const half = 110;
      const left = Math.min(Math.max(box.left - base.left + box.width / 2, half), Math.max(half, base.width - half));
      setTip({ cell, left, top: box.top - base.top - 7 });
    };
    const weeksStyle = { gridTemplateColumns: 'repeat(' + weeks + ', minmax(0, 1fr))' };
    const monthRow = [];
    monthCells.forEach(cell => {
      if (cell.label) monthRow.push(h('span', { key: 'm' + cell.key, className: 'dti-heat-month', style: { gridColumn: cell.key + 1 } }, cell.label));
    });
    const gutter = [];
    weekdays.forEach((label, index) => {
      if (label) gutter.push(h('span', { key: 'w' + index, className: 'dti-heat-weekday', style: { gridRow: index + 1 } }, label));
    });
    const gridCells = [];
    for (let week = 0; week < weeks; week += 1) {
      for (let day = 0; day < 7; day += 1) {
        const cell = slots[week * 7 + day];
        if (!cell) continue;
        gridCells.push(h('div', {
          key: cell.date,
          className: cellClass(cell),
          style: { gridColumn: week + 1, gridRow: day + 1 },
          onMouseEnter: event => showTip(cell, event),
          'aria-label': cell.date,
        }));
      }
    }
    const legend = [];
    if (summary.failed > 0) {
      legend.push(h('span', { key: 'fk', className: 'dti-heat-key' },
        h('span', { className: 'dti-heat-failbox' }), t('hasFailure')));
    }
    legend.push(h('span', { key: 'll', className: 'dti-heat-legendlabel' }, t('less')));
    [0, 1, 2, 3, 4].forEach(l => legend.push(h('span', { key: 'l' + l, className: 'dti-heat-sample dti-heat-l' + l })));
    legend.push(h('span', { key: 'lm', className: 'dti-heat-legendlabel' }, t('heatMore')));
    return h('div', { className: 'dti-heat', ref: cardRef },
      h('div', { className: 'dti-heat-head' },
        h('div', { className: 'dti-heat-headtit' },
          h('span', { className: 'dti-heat-title' }, t('heatmap')),
          h('span', { className: 'dti-heat-sub' }, t('heatmapYear', { year: (cells[0].date || '').slice(0, 4) }))),
        h('div', { className: 'dti-heat-stats' },
          h('span', { className: 'dti-heat-stat' },
            h('span', { className: 'dti-heat-dot dti-heat-dot-ok', 'aria-hidden': 'true' }),
            h('b', null, String(summary.success)), t('success')),
          h('span', { className: 'dti-heat-stat' },
            h('span', { className: 'dti-heat-dot dti-heat-dot-err', 'aria-hidden': 'true' }),
            h('b', null, String(summary.failed)), t('failed')),
          h('span', { className: 'dti-heat-stat dti-heat-stat-total' },
            h('b', null, String(summary.total)), t('totalRuns')))),
      h('div', { className: 'dti-heat-body' },
        h('div', { className: 'dti-heat-weekdays', 'aria-hidden': 'true' }, gutter),
        h('div', { className: 'dti-heat-scroll' },
          h('div', { className: 'dti-heat-canvas' },
            h('div', { className: 'dti-heat-months', style: weeksStyle, 'aria-hidden': 'true' }, monthRow),
            h('div', { className: 'dti-heat-grid', style: weeksStyle, role: 'img', 'aria-label': t('heatmap'), onMouseLeave: () => setTip(null) }, gridCells)))),
      h('div', { className: 'dti-heat-foot' },
        h('span', { className: 'dti-heat-range' }, rangeLabel),
        h('span', { className: 'dti-heat-legend' }, legend)),
      tip === null ? null : h('div', { className: 'dti-heat-tip', role: 'tooltip', style: { left: tip.left + 'px', top: tip.top + 'px' } },
        h('span', { className: 'dti-heat-tipdate' }, tipDate(tip.cell)),
        h('span', { className: 'dti-heat-tipmeta' }, tipMeta(tip.cell))));
  }


  /** Runs for one picked day; the list is a filter over real records, not a new query. */
  function DayRuns({ date, version }) {
    const state = useEndpoint('/runs', version);
    if (!state.data) return null;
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

  /** Run health: per-state counts, the newest issues, and the next scheduled runs. */
  function RunHealthPanel({ health, inRail }) {
    if (!health || typeof health !== 'object') return null;
    const counts = health.counts && typeof health.counts === 'object' ? health.counts : {};
    const states = Object.keys(counts);
    const issues = Array.isArray(health.recentIssues) ? health.recentIssues : [];
    const nextRuns = Array.isArray(health.nextRuns) ? health.nextRuns : [];
    const labels = COPY[locale()].state || {};
    // Inside the right rail the section title lives in the rail head, so the
    // panel drops its own title and card chrome to avoid a nested box.
    const parts = inRail ? [] : [h('div', { className: 'dti-section-label' }, t('runHealth'))];
    parts.push(h('div', { className: 'dti-health-chips' }, states.map(key =>
      h('span', { key, className: 'dti-health-chip' },
        h('span', { className: 'dti-health-num' }, String(counts[key])),
        h('span', { className: 'dti-health-label' }, labels[key] || key)))));
    if (issues.length > 0) {
      parts.push(h('div', { className: 'dti-health-block' },
        h('div', { className: 'dti-health-title' }, t('recentIssues')),
        issues.map((issue, index) => h('div', { key: String(index), className: 'dti-health-row' },
          h('span', { className: 'dti-pill dti-pill-err' }, labels[issue.status] || issue.status),
          h('span', { className: 'dti-health-name' }, issue.title || issue.taskId || '—'),
          h('span', { className: 'dti-card-meta' }, formatTime(issue.startedAt))))));
    }
    if (nextRuns.length > 0) {
      parts.push(h('div', { className: 'dti-health-block' },
        h('div', { className: 'dti-health-title' }, t('nextRuns')),
        nextRuns.map((task, index) => h('div', { key: String(index), className: 'dti-health-row' },
          h('span', { className: 'dti-health-name' }, task.title || task.id),
          h('span', { className: 'dti-card-meta' }, formatTime(task.nextRunAt))))));
    }
    if (states.length === 0 && issues.length === 0) {
      parts.push(h('div', { className: 'dti-empty-hint' }, t('noRunRecord')));
    }
    return h('div', { className: inRail ? 'dti-health dti-health-inrail' : 'dti-health' }, parts);
  }

  /** Full-width stat strip: six counters spanning the whole board page. */
  function BoardStats({ version, days, onGotoTasks }) {
    // A days window drives the counters; day 0 (all) shares the rail's cache.
    const summaryUrl = '/summary' + (days && days !== '0' ? '?days=' + days : '');
    const state = useEndpoint(summaryUrl, version);
    const dedup = useEndpoint('/dedup/stats', version);
    return h(StateBlock, { state, onRetry: () => location.reload() }, data => {
      const dedupData = dedup.data || {};
      const cards = [
        { label: t('reports'), value: data.reportCount, hint: data.latestReport || '—', jump: 'reports' },
        { label: t('latestItems'), value: data.latestReportItems, hint: t('items', { count: data.latestReportItems }), jump: 'reports' },
        { label: t('taskTotal'), value: data.taskCount, hint: t('enabledTasks') + ' ' + data.enabledTasks, jump: 'tasks' },
        { label: t('totalRuns'), value: data.runCount, hint: t('success') + ' ' + data.successCount + ' · ' + t('failed') + ' ' + data.failureCount, jump: 'heatmap' },
        { label: t('totalErrors'), value: data.totalErrors, hint: t('todayReport') + ' ' + data.todayRuns, tone: data.totalErrors > 0 ? 'err' : '', jump: 'notices' },
        { label: t('dedupTotal'), value: dedupData.total ?? '—', hint: dedupData.lastRunId ? t('dedupLast') + ' ' + dedupData.lastRunId : t('dedupEmpty') },
      ];
      return h('div', { className: 'dti-stats dti-stats-full' }, cards.map(card => h(Stat, {
        key: card.label, label: card.label, value: card.value, hint: card.hint,
        tone: card.tone,
        onClick: card.jump === 'tasks' && onGotoTasks
          ? onGotoTasks
          : () => jumpTo(card.jump),
      })));
    });
  }

  /** Board: the report reading column; stats and rail live outside it. */
  function BoardView({ version, days, onOpenReport, onGotoTasks }) {
    return h('div', { className: 'dti-page-body' },
      h('div', { id: 'dti-anchor-reports' }, h(ReportsTab, { version, days, onOpen: onOpenReport, onGotoTasks })));
  }

  /** Persisted boolean: a preference the user sets should survive a reload. */
  function usePersistedFlag(key, fallback) {
    const [value, setValue] = React.useState(() => {
      try {
        const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null;
        return raw === null ? fallback : raw === '1';
      } catch { return fallback; }
    });
    const set = next => {
      setValue(next);
      try { if (typeof localStorage !== 'undefined') localStorage.setItem(key, next ? '1' : '0'); } catch {}
    };
    return [value, set];
  }

  /** Right rail: run health at a glance plus jump targets. Collapsible, persisted. */
  function BoardRail({ version, onGotoTasks, onGotoRuns, collapsed, onToggle }) {
    const state = useEndpoint('/summary', version);
    if (collapsed) {
      return h('button', {
        className: 'dti-rail-toggle', type: 'button', title: t('expandRail'),
        onClick: onToggle,
      }, '‹');
    }
    const health = state.data && state.data.health ? state.data.health : null;
    const parts = [
      h('div', { className: 'dti-rail-head' },
        h('span', { className: 'dti-section-label' }, t('runHealth')),
        h('button', { className: 'dti-rail-toggle', type: 'button', title: t('collapseRail'), onClick: onToggle }, '›')),
    ];
    if (!health) {
      parts.push(h('div', { className: 'dti-empty-hint' }, t('loading')));
    } else {
      // The full health panel (counts, recent issues, next runs) lives here;
      // the reading column stays focused on stats and reports.
      parts.push(h(RunHealthPanel, { health, inRail: true }));
    }
    // Notices move to the rail too. The anchor stays here so the "累计错误"
    // stat card can still scroll to it.
    parts.push(h('div', { id: 'dti-anchor-notices', className: 'dti-rail-block' },
      h('div', { className: 'dti-section-label' }, t('notices')),
      h(NoticesSection, { version, inRail: true })));
    return h('aside', { className: 'dti-rail' }, parts);
  }

  /** Compact per-row menu: the frequent actions without opening the detail page. */
  const MENU_GLYPHS = {
    edit: 'M4 20h4l10-10-4-4L4 16v4Zm10-14 2-2 4 4-2 2',
    pause: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM10 9v6M14 9v6',
    play: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM10 9l5 3-5 3V9Z',
    copy: 'M9 9h9v9H9V9ZM6 15V6h9',
    sync: 'M4 12a8 8 0 0 1 13.7-5.6M20 12a8 8 0 0 1-13.7 5.6M18 4v4h-4M6 20v-4h4',
    hibernate: 'M4 12a8 8 0 1 0 3-6.2M4 4v4h4',
    trash: 'M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13',
  };

  function MenuGlyph({ name }) {
    return h('span', { className: 'dti-menu-icon', 'aria-hidden': 'true' },
      h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.7', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
        h('path', { d: MENU_GLYPHS[name] || MENU_GLYPHS.edit })));
  }

  function TaskRowMenu({ task, onOpen, onRefresh }) {
    const [open, setOpen] = React.useState(false);
    const [busy, setBusy] = React.useState('');
    const [error, setError] = React.useState('');
    const act = async (action, label) => {
      setBusy(label); setOpen(false); setError('');
      try {
        if (action === 'open') { onOpen(task); setBusy(''); return; }
        if (action === 'hibernate') {
          await postJson('/task/hibernate', { id: task.id });
          onRefresh && onRefresh();
          return;
        }
        if (action === 'sync') {
          await postJson('/task/sync', { id: task.id });
          onRefresh && onRefresh();
          return;
        }
        await postJson('/task/action', { id: task.id, action });
        onRefresh && onRefresh();
      } catch (e) {
        // A silent catch here would look like a dead button: the row must say
        // why the action did not take effect.
        setError(e?.message || t('actionFailed'));
        setBusy('');
      }
    };
    const item = (glyph, label, onClick, extraClass) => h('button', {
      type: 'button',
      className: 'dti-menu-item' + (extraClass ? ' ' + extraClass : ''),
      onClick,
    }, h(MenuGlyph, { name: glyph }), h('span', null, label));
    const parts = [
      h('button', {
        className: 'dti-menu-btn', type: 'button', title: t('more'),
        'aria-haspopup': 'menu', 'aria-expanded': open ? 'true' : 'false',
        onClick: event => { event.stopPropagation(); setOpen(v => !v); },
      }, busy || '⋯'),
    ];
    if (open) {
      const menuItems = [
        item('edit', t('editTask'), () => act('open')),
        item(task.status === 'active' ? 'pause' : 'play', task.status === 'active' ? t('pause') : t('resume'),
          () => act(task.status === 'active' ? 'pause' : 'resume')),
        item('play', t('runNow'), () => act('run')),
        item('copy', t('duplicate'), () => act('duplicate')),
      ];
      if (task.origin === 'builtin') {
        menuItems.push(h('div', { key: 'sep', className: 'dti-menu-sep' }));
        menuItems.push(item('sync', t('syncTemplate'), () => act('sync')));
        menuItems.push(item('hibernate', t('hibernate'), () => act('hibernate')));
      } else {
        menuItems.push(h('div', { key: 'sep', className: 'dti-menu-sep' }));
        menuItems.push(item('trash', t('deleteTask'), () => {
          if (typeof window !== 'undefined' && !window.confirm(t('deleteTaskConfirm', { title: task.title || task.id }))) return;
          act('delete', '…');
        }, 'dti-menu-danger'));
      }
      parts.push(h('div', { className: 'dti-menu', role: 'menu', onClick: event => event.stopPropagation() }, menuItems));
    }
    if (error) parts.push(h('span', { className: 'dti-action-error' }, error));
    return h('div', { className: 'dti-menu-wrap' }, parts);
  }

  /** One task row: the six columns the list needs, plus an inline action menu. */
  function TaskRow({ task, onOpen, picked, onPick, onRefresh }) {
    const statusLabel = task.status === 'active' ? t('enabled') : task.status === 'paused' ? t('paused') : t('ended');
    const pillClass = task.status === 'active' ? ' dti-pill-ok' : task.status === 'ended' ? ' dti-pill-err' : '';
    const open = () => onOpen(task);
    return h('div', { className: 'dti-task-row' + (picked ? ' dti-row-picked' : '') },
      h('input', {
        className: 'dti-pick', type: 'checkbox', checked: picked === true,
        'aria-label': task.title || task.id,
        onChange: () => onPick && onPick(),
        onClick: event => event.stopPropagation(),
      }),
      h('div', { className: 'dti-task-iconcell' }, h(KindIcon, { category: task.category })),
      h('div', { className: 'dti-task-titleblock', role: 'button', tabIndex: 0, onClick: open,
        onKeyDown: event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); } } },
        h('div', { className: 'dti-task-namerow' },
          h('span', { className: 'dti-card-title' }, task.title || task.id),
          task.category ? h('span', { className: 'dti-cat dti-cat-' + String(task.category) },
            (COPY[locale()].categories || {})[task.category] || task.category) : null,
          task.origin === 'builtin' ? h('span', { className: 'dti-tag' }, t('builtin')) : null),
        task.description ? h('div', { className: 'dti-task-desc' }, task.description) : null),
      h('div', { className: 'dti-task-sched' },
        h('div', { className: 'dti-task-sched-trigger' }, task.trigger || '—'),
        task.timeZone ? h('div', { className: 'dti-task-sched-zone' }, task.timeZone) : null),
      h('div', { className: 'dti-task-next' },
        h('div', { className: 'dti-task-next-at' }, task.nextRunAt ? formatTime(task.nextRunAt) : '—'),
        task.nextRunAt ? h('div', { className: 'dti-task-next-rel' }, relativeDay(task.nextRunAt)) : null),
      h('div', { className: 'dti-task-statuscell' },
        h('span', { className: 'dti-pill' + pillClass }, statusLabel),
        h(TaskRowMenu, { task, onOpen, onRefresh })));
  }


  const WEEKDAYS = [
    { value: 1, label: '一' }, { value: 2, label: '二' }, { value: 3, label: '三' },
    { value: 4, label: '四' }, { value: 5, label: '五' }, { value: 6, label: '六' },
    { value: 7, label: '日' },
  ];
  const TIMEZONES = [
    'Asia/Shanghai', 'Asia/Hong_Kong', 'Asia/Tokyo', 'Asia/Singapore',
    'Europe/London', 'Europe/Paris', 'America/New_York', 'America/Los_Angeles', 'UTC',
  ];

  /**
   * Editable task configuration (CapGen ConfigTab parity). The instruction is
   * the only executable order; title/description/category/limits are metadata
   * the plugin folds into the runtime prompt. Builtin tasks pin category and
   * icon; a copy is required to change them. Edits autosave on blur.
   */
  function TaskConfigForm({ task, onSaved }) {
    const origin = task.origin || (task.builtin ? 'builtin' : 'custom');
    const builtin = origin === 'builtin';
    const cats = COPY[locale()].categories || {};
    const limits = task.effectiveLimits || {};
    const [title, setTitle] = React.useState(task.title || '');
    const [description, setDescription] = React.useState(task.description || '');
    const [prompt, setPrompt] = React.useState(extractInstruction(task.prompt || ''));
    const [category, setCategory] = React.useState(task.category || 'daily');
    const [freq, setFreq] = React.useState(task.kind === 'weekly' || task.category === 'weekly' ? 'weekly'
      : (task.kind === 'monthly' || task.category === 'monthly' ? 'monthly' : 'daily'));
    const [time, setTime] = React.useState(task.time || '08:00');
    const [timeZone, setTimeZone] = React.useState(task.timeZone || 'Asia/Shanghai');
    const [workspace, setWorkspace] = React.useState(task.workspace || '');
    const [workspaceTitle, setWorkspaceTitle] = React.useState(task.workspaceTitle || '');
    const [mode, setMode] = React.useState(task.mode || 'digital-twin-intel');
    const workspacesState = useEndpoint('/workspaces', 0);
    const modesState = useEndpoint('/modes', 0);
    const [weekdays, setWeekdays] = React.useState(
      Array.isArray(task.weekdays) && task.weekdays.length > 0 ? task.weekdays : [1]);
    const [limitsOpen, setLimitsOpen] = React.useState(false);
    // Push switches live on the task; the webhook itself is plugin config, so
    // this block never asks for a URL.
    const [notify, setNotify] = React.useState(() => ({
      inApp: task.notifications?.inApp !== false,
      onFailure: task.notifications?.onFailure !== false,
      onSuccess: task.notifications?.onSuccess === true,
      feishu: task.notifications?.feishu === true,
    }));
    const [notifyError, setNotifyError] = React.useState('');
    // A configured webhook is only worth trusting once it has answered.
    const [feishuState, setFeishuState] = React.useState('');
    const [feishuMessage, setFeishuMessage] = React.useState('');
    const testFeishu = async () => {
      setFeishuState('testing'); setFeishuMessage('');
      try {
        await postJson('/feishu/test', {});
        setFeishuState('ok');
      } catch (error) {
        setFeishuState('fail');
        setFeishuMessage(error?.message || String(error));
      }
    };
    const toggleNotify = async (key) => {
      const next = { ...notify, [key]: !notify[key] };
      setNotify(next);
      setNotifyError('');
      try {
        await postJson('/task/notifications', { id: task.id, notifications: next });
      } catch (error) {
        // Put the switch back: a UI that shows "on" while the server said no is
        // worse than an error message.
        setNotify(notify);
        setNotifyError(error?.message || String(error));
      }
    };
    const [runTimeout, setRunTimeout] = React.useState(limits.runTimeoutMinutes ?? 60);
    const [idleTimeout, setIdleTimeout] = React.useState(limits.idleTimeoutMinutes ?? 5);
    const [maxSteps, setMaxSteps] = React.useState(limits.maxSteps ?? 300);
    const [maxToolCalls, setMaxToolCalls] = React.useState(limits.maxToolCalls ?? 1200);
    const [saveState, setSaveState] = React.useState('');
    const timer = React.useRef(null);
    // The debounce timer survives across renders, so its closure must not read
    // the state from the render that scheduled it. Keep the latest field values
    // in a ref and build every autosave payload from that snapshot.
    const latest = React.useRef({});
    latest.current = {
      title, description, prompt, category, freq, time, timeZone, workspace, workspaceTitle, mode,
      weekdays, runTimeout, idleTimeout, maxSteps, maxToolCalls,
    };

    const toggleDay = day => {
      setWeekdays(current => current.includes(day)
        ? (current.length === 1 ? current : current.filter(d => d !== day))
        : [...current, day].sort((a, b) => a - b));
    };

    const buildTiming = (state = latest.current) => {
      const { freq, time, timeZone, weekdays } = state;
      const clock = time.length === 5 ? time + ':00' : time;
      if (freq === 'once') {
        // ScheduleTiming.at takes AtInput = string | {date,time,time_zone}.
        // A local-calendar object keeps the wall clock the user picked instead
        // of shifting it through the browser's UTC offset.
        const [hh, mm] = time.split(':');
        const at = new Date();
        at.setHours(Number(hh) || 9, Number(mm) || 0, 0, 0);
        if (at.getTime() <= Date.now()) at.setDate(at.getDate() + 1);
        const pad = n => String(n).padStart(2, '0');
        return {
          kind: 'at',
          at: {
            date: at.getFullYear() + '-' + pad(at.getMonth() + 1) + '-' + pad(at.getDate()),
            time: pad(at.getHours()) + ':' + pad(at.getMinutes()) + ':00',
            time_zone: timeZone,
          },
        };
      }
      const zone = timeZone || 'Asia/Shanghai';
      if (freq === 'weekly') return { kind: 'weekly', weekly: { time: clock, time_zone: zone, weekdays } };
      if (freq === 'monthly') return { kind: 'cron', cron: { expression: clock.split(':')[1] + ' ' + clock.split(':')[0] + ' 1 * *', time_zone: zone } };
      return { kind: 'daily', daily: { time: clock, time_zone: zone } };
    };

    const payload = () => {
      const state = latest.current;
      return {
        id: task.id,
        title: state.title.trim(),
        prompt: state.prompt.trim(),
        description: state.description.trim(),
        kind: state.freq,
        // The saved prompt carries the layered contract; the form sends the order.
        category: state.category,
        timeZone: state.timeZone,
        workspace: state.workspace,
        workspaceTitle: state.workspaceTitle,
        mode: state.mode,
        timing: buildTiming(state),
        limits: {
          runTimeoutMinutes: Number(state.runTimeout), idleTimeoutMinutes: Number(state.idleTimeout),
          maxSteps: Number(state.maxSteps), maxToolCalls: Number(state.maxToolCalls),
        },
        ...(task.updatedAt ? { expectedUpdatedAt: task.updatedAt } : {}),
      };
    };

    const valid = () => latest.current.title.trim().length > 0 && latest.current.prompt.trim().length > 0;

    const flush = () => {
      if (!valid()) { setSaveState('invalid'); return; }
      setSaveState('pending');
      postJson('/task/save', payload()).then(() => {
        setSaveState('saved');
        onSaved && onSaved();
      }).catch(() => setSaveState(''));
    };

    const schedule = () => {
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(flush, 600);
    };

    const renderLimits = () => {
      const fields = [
        [t('runTimeout'), runTimeout, setRunTimeout],
        [t('idleTimeout'), idleTimeout, setIdleTimeout],
        [t('maxSteps'), maxSteps, setMaxSteps],
        [t('maxToolCalls'), maxToolCalls, setMaxToolCalls],
      ];
      const inputs = fields.map(([label, value, setter]) => h('label', { className: 'dti-field' },
        h('span', { className: 'dti-field-label' }, label),
        h('input', { className: 'dti-input', type: 'number', value,
          onChange: event => { setter(event.target.value); schedule(); } })));
      return h('details', { className: 'dti-advanced' },
        h('summary', { className: 'dti-field-label' }, t('advanced')),
        h('div', { className: 'dti-limit-grid' }, inputs));
    };

    // Two columns, like the reference: the fields that describe the task read on
    // the left, the ones that decide when and where it runs sit in a card on the
    // right. Stacking all of it made the form a long undifferentiated list.
    const titleField = h('label', { className: 'dti-field' },
      h('span', { className: 'dti-field-label' },
        t('taskTitle'),
        h('span', { className: 'dti-count' }, String(title.length) + '/120')),
      h('input', { className: 'dti-input', value: title, maxLength: 120,
        onChange: event => { setTitle(event.target.value); schedule(); } }));

    const categoryField = h('label', { className: 'dti-field' },
      h('span', { className: 'dti-field-label' }, t('categoryField')),
      builtin
        ? h('select', { className: 'dti-select', value: category, disabled: true },
            h('option', { value: category }, cats[category] || category))
        : h('select', { className: 'dti-select', value: category,
            onChange: event => { setCategory(event.target.value); schedule(); } },
            Object.keys(cats).map(key => h('option', { key, value: key }, cats[key]))),
      // One note, under the field it explains, instead of beside the title.
      builtin ? h('span', { className: 'dti-field-note' }, t('categoryFixed')) : null);

    const descriptionField = h('label', { className: 'dti-field' },
      h('span', { className: 'dti-field-label' },
        t('taskDescription'),
        h('span', { className: 'dti-count' }, String(description.length) + '/500')),
      h('textarea', { className: 'dti-textarea dti-textarea-sm', rows: 1, value: description,
        placeholder: t('descriptionPlaceholder'), maxLength: 500,
        onChange: event => { setDescription(event.target.value); schedule(); } }));

    const scheduleRow = h('div', { className: 'dti-schedule-row' },
      categoryField,
      h('label', { className: 'dti-field' },
        h('span', { className: 'dti-field-label' }, t('freqLabel')),
        h('select', { className: 'dti-select', value: freq,
          onChange: event => { setFreq(event.target.value); schedule(); } },
          h('option', { value: 'daily' }, t('freqDaily')),
          h('option', { value: 'weekly' }, t('freqWeekly')),
          h('option', { value: 'monthly' }, t('freqMonthly')),
          h('option', { value: 'once' }, t('freqOnce')))),
      h('label', { className: 'dti-field' },
        h('span', { className: 'dti-field-label' }, t('timeLabel')),
        h('input', { className: 'dti-input dti-input-time', type: 'time', value: time,
          onChange: event => { setTime(event.target.value); schedule(); } })),
      h('label', { className: 'dti-field' },
        h('span', { className: 'dti-field-label' }, t('timeZone')),
        h('select', { className: 'dti-select', value: timeZone,
          onChange: event => { setTimeZone(event.target.value); schedule() } },
          TIMEZONES.map(zone => h('option', { key: zone, value: zone }, zone)))));

    const promptField = h('label', { className: 'dti-field dti-field-grow' },
      h('span', { className: 'dti-field-label' }, t('taskPrompt')),
      h('textarea', { className: 'dti-textarea', rows: 9, value: prompt,
        onChange: event => { setPrompt(event.target.value); schedule(); } }));

    // The schedule band below carries category/cadence/clock/zone. The side
    // card keeps only execution environment and limits, so nothing is duplicated.
    const workspaceRows = workspacesState.data && Array.isArray(workspacesState.data.workspaces)
      ? workspacesState.data.workspaces : [];
    const workspaceOptions = workspaceRows.slice();
    if (workspace && !workspaceOptions.some(row => String(row.id) === String(workspace))) {
      workspaceOptions.push({ id: workspace, title: workspaceTitle || workspace, path: '' });
    }
    const modeRows = modesState.data && Array.isArray(modesState.data.modes) ? modesState.data.modes : [];
    const modeOptions = modeRows.slice();
    if (!modeOptions.some(row => String(row.id) === String(mode)) && mode) {
      modeOptions.push({ id: mode, title: mode });
    }
    const workspaceCard = h('div', { className: 'dti-form-card' },
      h('label', { className: 'dti-field' },
        h('span', { className: 'dti-field-label' }, t('workspace')),
        h('select', {
          className: 'dti-select', value: workspace,
          onChange: event => {
            const selected = workspaceOptions.find(row => String(row.id) === event.target.value);
            setWorkspace(event.target.value);
            setWorkspaceTitle(selected?.title || '');
            schedule();
          },
        },
          h('option', { value: '' }, t('followDefault')),
          workspaceOptions.map(row => h('option', { key: String(row.id), value: String(row.id) },
            row.title || row.path || String(row.id))))),
      h('label', { className: 'dti-field' },
        h('span', { className: 'dti-field-label' }, t('mode')),
        h('select', { className: 'dti-select', value: mode, onChange: event => { setMode(event.target.value); schedule() } },
          modeOptions.map(row => h('option', { key: String(row.id), value: String(row.id) },
            row.title || String(row.id))))),
      h('div', { className: 'dti-form-note' }, t('followDefault')));

    // Notification rows read as label-left, switch-right, one per line.
    const notifyRows = [['inApp', t('notifyInApp')], ['onFailure', t('notifyOnFailure')],
      ['onSuccess', t('notifyOnSuccess')], ['feishu', t('notifyFeishu')]].map(([key, label]) =>
      h('button', {
        key, type: 'button', role: 'switch', 'aria-checked': notify[key] ? 'true' : 'false',
        className: 'dti-notify-row', onClick: () => toggleNotify(key),
      }, h('span', { className: 'dti-notify-label' }, label),
         h('span', { className: 'dti-switch-track' + (notify[key] ? ' dti-switch-on' : '') },
           h('span', { className: 'dti-switch-knob' }))));

    return h('div', { className: 'dti-form' },
      // The reference puts category at the top of the right column, level with the
      // title. Keeping it on the left left the right column two items short, so it
      // ended well above the left and the page read as unbalanced.
      // Three rows, like the reference: title and category side by side, the
      // description across the full width, then the order beside the right panel.
      // A two-column split put the panel next to the title and left it short.
      h('div', { className: 'dti-form-grid' },
        h('div', { className: 'dti-form-span' }, titleField),
        scheduleRow,
        h('div', { className: 'dti-form-span' }, descriptionField),
        h('div', { className: 'dti-form-split' },
          promptField,
          h('div', { className: 'dti-form-side' }, workspaceCard, renderLimits()))),
      h('div', { className: 'dti-form-section' },
        h('div', { className: 'dti-section-label' }, t('notifySection')),
        notifyRows,
        notify.feishu ? h('div', { className: 'dti-form-note' }, t('notifyFeishuHint')) : null,
        h('div', { className: 'dti-form-actions' },
          h('button', { className: 'dti-btn dti-btn-sm', type: 'button',
            disabled: feishuState === 'testing',
            onClick: testFeishu }, feishuState === 'testing' ? t('testing') : t('testFeishu')),
          feishuState === 'ok' ? h('span', { className: 'dti-form-ok' }, t('feishuOk')) : null,
          feishuState === 'fail' ? h('span', { className: 'dti-action-error' }, feishuMessage) : null),
        notifyError ? h('span', { className: 'dti-action-error' }, notifyError) : null),
      h('div', { className: 'dti-form-foot' },
        h('span', { className: 'dti-card-meta' }, t('autosaveHint')),
        saveState === 'pending' ? h('span', { className: 'dti-card-meta' }, t('autosavePending')) : null,
        saveState === 'saved' ? h('span', { className: 'dti-form-ok' }, t('autosaveSaved')) : null,
        saveState === 'invalid' ? h('span', { className: 'dti-action-error' }, t('autosaveInvalid')) : null)
    );
  }

  function TaskDetail({ task, onBack, version, onChanged }) {
    const [pane, setPane] = React.useState('overview');
    const runsState = useEndpoint('/runs?taskId=' + encodeURIComponent(task.id), version);
    const noticesState = useEndpoint('/notices', version);
    const panes = [
      { value: 'overview', label: t('overview') },
      { value: 'config', label: t('config') },
      { value: 'runs', label: t('runs') },
      { value: 'notices', label: t('notices') },
    ];
    let body;
    if (pane === 'config') {
      body = h(TaskConfigForm, { task, onSaved: onChanged });
    } else if (pane === 'notices') {
      body = h(StateBlock, { state: noticesState, onRetry: () => location.reload(), skeleton: h(DetailSkeleton) }, data => {
        const all = Array.isArray(data.notices) ? data.notices : [];
        // Exact match on taskId: two tasks may share a title, and a substring
        // match would leak another task's alerts into this pane.
        const mine = all.filter(item => String(item.taskId || '') === String(task.id || ''));
        if (mine.length === 0) return h(Empty, { title: t('noticesEmpty') });
        const tone = level => (level === 'error' ? ' dti-pill-err' : level === 'warn' ? ' dti-pill-warn' : '');
        return h('div', { className: 'dti-detail-pane' }, mine.map((item, index) =>
          h('div', { key: String(index), className: 'dti-notice-row' },
            h('span', { className: 'dti-pill' + tone(item.level) }, item.level),
            h('span', { className: 'dti-notice-title' }, item.title),
            h('span', { className: 'dti-card-meta' }, item.detail))));
      });
    } else if (pane === 'runs') {
      body = h(StateBlock, { state: runsState, onRetry: () => location.reload(), skeleton: h(DetailSkeleton) }, data => {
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
        h('div', { className: 'dti-kv' }, h('span', { className: 'dti-k' }, t('workspace')), h('span', { className: 'dti-v' }, task.workspaceTitle || task.workspace || t('followDefault'))),
        h('div', { className: 'dti-kv' }, h('span', { className: 'dti-k' }, t('origin')),
          h('span', { className: 'dti-v' }, task.origin === 'builtin' ? t('originBuiltin') : (task.origin === 'custom' ? t('originCustom') : '—'))),
        h('div', { className: 'dti-kv' }, h('span', { className: 'dti-k' }, t('categoryField')),
          h('span', { className: 'dti-v' }, (COPY[locale()].categories || {})[task.category] || task.category || '—')),
        h('div', { className: 'dti-kv' }, h('span', { className: 'dti-k' }, t('taskId')), h('span', { className: 'dti-v' }, task.id)));
    }
    return h('div', { className: 'dti-detail' },
      h('div', null, h('button', { className: 'dti-btn', type: 'button', onClick: onBack }, '← ' + t('back'))),
      h('div', { className: 'dti-detail-head' },
        h('div', { className: 'dti-detail-titlerow' },
          h('div', { className: 'dti-detail-identity' },
            h(KindIcon, { category: task.category, size: 'lg' }),
            h('div', { className: 'dti-detail-heading' },
              h('div', { className: 'dti-detail-namerow' },
                h('h2', { className: 'dti-detail-title' }, task.title || task.id),
                h('span', { className: 'dti-pill ' + (task.status === 'active' ? 'dti-pill-ok' : task.status === 'ended' ? 'dti-pill-err' : 'dti-pill-warn') },
                  task.status === 'active' ? t('enabled') : task.status === 'ended' ? t('ended') : t('paused'))),
              task.description ? h('div', { className: 'dti-detail-sub' }, task.description) : null)),
          h('div', { className: 'dti-row-gap' },
            h(ActionButton, { label: t('runNow'), primary: true, busyLabel: t('running'),
              onClick: async () => { await postJson('/task/action', { id: task.id, action: 'run' }); onChanged && onChanged(); } }),
            h(ActionButton, { label: task.status === 'active' ? t('pause') : t('resume'),
              onClick: async () => { await postJson('/task/action', { id: task.id, action: task.status === 'active' ? 'pause' : 'resume' }); onChanged && onChanged(); } }),
            task.origin === 'builtin'
              ? h(ActionButton, { label: t('copyMine'),
                  onClick: async () => { await postJson('/task/copy', { id: task.id }); onBack && onBack(); onChanged && onChanged(); } })
              : null,
            task.origin === 'builtin'
              ? h(ActionButton, { label: t('hibernate'),
                  onClick: async () => { await postJson('/task/hibernate', { id: task.id }); onBack && onBack(); onChanged && onChanged(); } })
              : null,
            // Deleting is the only destructive action here, and builtins are
            // not deletable: they hibernate back into the template catalog.
            task.origin === 'builtin' ? null : h(ActionButton, { label: t('delete'), busyLabel: t('deleting'),
              onClick: async () => {
                if (typeof window !== 'undefined' && !window.confirm(t('deleteConfirm', { title: task.title || task.id }))) return;
                await postJson('/task/action', { id: task.id, action: 'delete' });
                onBack && onBack();
                onChanged && onChanged();
              } }))),
        h('div', { className: 'dti-card-meta' }, task.trigger || '')),
      h(SegmentedControl, { id: 'dti-task-panes', value: pane, options: panes, label: t('overview'), disabled: false, className: 'dti-segmented', onChange: setPane }),
      body);
  }

  function TasksView({ version, onRefresh }) {
    const state = useEndpoint('/tasks', version);
    const [open, setOpen] = React.useState(null);
    const [openTemplate, setOpenTemplate] = React.useState(null);
    const [filter, setFilter] = React.useState('all');
    const [query, setQuery] = React.useState('');
    // Sorting is client-side: the catalog is small and the order is a view
    // preference, so it must not trigger another host read.
    const [sortBy, setSortBy] = React.useState('recent');
    // Selection is a Set of task ids; a bulk action only appears once something
    // is selected, so the toolbar stays quiet in the normal case.
    const [picked, setPicked] = React.useState(() => new Set());
    const [bulkError, setBulkError] = React.useState('');
    const togglePick = id => setPicked(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
    // The row switch writes through the same endpoint the detail page uses, so
    // both surfaces share one contract and one failure path.
    const toggle = async task => {
      const action = task.status === 'active' ? 'pause' : 'resume';
      await postJson('/task/action', { id: task.id, action });
      onRefresh && onRefresh();
    };
    if (open) return h(TaskDetail, { task: open, version, onBack: () => setOpen(null), onChanged: onRefresh });
    if (openTemplate) return h(TemplateDetail, { template: openTemplate, onBack: () => setOpenTemplate(null), onAdded: onRefresh });
    const cats = COPY[locale()].categories || {};
    const pageParts = [
      h(StateBlock, { state, onRetry: () => location.reload(), skeleton: h(TasksSkeleton) }, data => {
        if (data && data.unavailable) return h(Empty, { title: t('scheduleUnavailable') });
        const all = Array.isArray(data.tasks) ? data.tasks : [];
        const running = all.filter(task => task.running);
        const bodyParts = [];
        if (running.length > 0) {
          bodyParts.push(h('div', { className: 'dti-running-bar' },
            h('span', { className: 'dti-live-dot' }),
            t('runningNow') + ' ' + running.length + ' · ' + running.map(x => x.title || x.id).join('、')));
        }
        if (all.length === 0) {
          // Graded empty state: a first-time user needs a next step, not a
          // sentence. Templates below are the fastest path; otherwise create.
          bodyParts.push(h('div', { className: 'dti-empty' },
            h('div', { className: 'dti-empty-icon' }, '☰'),
            h('div', { className: 'dti-empty-title' }, t('tasksEmpty')),
            h('div', { className: 'dti-empty-hint' }, t('tasksHint')),
            h('div', { className: 'dti-empty-actions' },
              h('span', { className: 'dti-card-meta' }, t('tasksFromTemplateOnly')))));
          return h('div', { className: 'dti-page-body' }, bodyParts);
        }
        const counts = { all: all.length };
        for (const task of all) {
          const key = task.category || 'daily';
          counts[key] = (counts[key] || 0) + 1;
        }
        const filters = ['all', ...Object.keys(cats)];
        const needle = String(query || '').trim().toLowerCase();
        const matched = all.filter(task => {
          if (filter !== 'all' && (task.category || 'daily') !== filter) return false;
          if (!needle) return true;
          return [task.title, task.description, task.instruction]
            .some(value => String(value || '').toLowerCase().includes(needle));
        });
        // Sorting runs after filtering so the visible order is always the
        // sorted order, never a mix of the two passes.
        const sorted = [...matched];
        if (sortBy === 'title') sorted.sort((a, b) => String(a.title || '').localeCompare(String(b.title || ''), 'zh-Hans-CN'));
        else if (sortBy === 'status') sorted.sort((a, b) => String(a.status || '').localeCompare(String(b.status || '')));
        else sorted.sort((a, b) => String(b.lastDelivery?.deliveredAt || '').localeCompare(String(a.lastDelivery?.deliveredAt || '')));
        const tasks = sorted;
        if (picked.size > 0) {
          const bulk = async action => {
            const ids = [...picked];
            const failures = [];
            for (const id of ids) {
              try { await postJson('/task/action', { id, action }) }
              catch (e) { failures.push(String(e?.message || e)) }
            }
            // A partial failure must not look like success: keep the selection
            // that failed and say how many did.
            if (failures.length > 0) {
              setBulkError(t('bulkFailed', { count: failures.length, total: ids.length, reason: failures[0] }));
              setPicked(new Set(ids.slice(0, 0)));
              onRefresh && onRefresh();
              return;
            }
            setBulkError('');
            setPicked(new Set());
            onRefresh && onRefresh();
          };
          bodyParts.push(h('div', { className: 'dti-bulk-bar' },
            h('span', { className: 'dti-card-meta' }, t('pickedCount', { count: picked.size })),
            h('button', { className: 'dti-btn dti-btn-sm', type: 'button', onClick: () => bulk('pause') }, t('pause')),
            h('button', { className: 'dti-btn dti-btn-sm', type: 'button', onClick: () => bulk('resume') }, t('resume')),
            h('button', { className: 'dti-btn dti-btn-sm', type: 'button', onClick: () => { setPicked(new Set()); setBulkError(''); } }, t('clearPicked'))));
          if (bulkError) bodyParts.push(h('div', { className: 'dti-banner dti-banner-err' },
            h('span', { className: 'dti-banner-text' }, bulkError)));
        }
        bodyParts.push(h('div', { className: 'dti-task-filters' },
          h('div', { className: 'dti-filter-row' },
            h('span', { className: 'dti-card-meta' }, t('sortBy')),
            [['recent', t('sortRecent')], ['title', t('sortTitle')], ['status', t('sortStatus')]].map(([key, label]) =>
              h('button', {
                key, type: 'button',
                className: 'dti-filter' + (sortBy === key ? ' dti-filter-on' : ''),
                onClick: () => setSortBy(key),
              }, label))),
          h('div', { className: 'dti-type-filter-wrap' },
            h('select', {
              className: 'dti-type-filter',
              value: filter,
              'aria-label': t('filterLabel'),
              onChange: event => setFilter(event.target.value),
            }, filters.map(key => h('option', { key, value: key },
              (key === 'all' ? t('filterAll') : (cats[key] || key)) + ' ' + (counts[key] || 0)))),
            h('svg', { className: 'dti-type-filter-chev', viewBox: '0 0 24 24', width: 12, height: 12, fill: 'none', stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linecap': 'round', 'aria-hidden': 'true' },
              h('path', { d: 'm6 9 6 6 6-6' }))),
          h('label', { className: 'dti-search' },
            h('svg', { viewBox: '0 0 24 24', width: 13, height: 13, fill: 'none', stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linecap': 'round', 'aria-hidden': 'true' },
              h('circle', { cx: 11, cy: 11, r: 7 }), h('path', { d: 'm20 20-3.5-3.5' })),
            h('input', { type: 'search', value: query, placeholder: t('searchPlaceholder'),
              'aria-label': t('searchPlaceholder'), onChange: event => setQuery(event.target.value) }))));
        if (tasks.length === 0) {
          bodyParts.push(h('div', { className: 'dti-empty-hint' },
            t('noMatch'),
            h('button', { className: 'dti-btn dti-btn-sm', type: 'button',
              onClick: () => { setFilter('all'); setQuery(''); } }, t('clearFilter'))));
        } else {
          // CapGen renders a column header above the rows so the four fields
          // read as a table instead of stacked cards. Header and rows share one
          // container so the border and radius wrap the whole table.
          // The first cell is the pick column: without it every header label
          // sits one column left of the data it names.
          // The two sortable headers double as the sort control, which is where
          // a table user looks first; the toolbar keeps the explicit buttons.
          const sortHead = (label, key) => h('button', {
            className: 'dti-th' + (sortBy === key ? ' dti-th-on' : ''), type: 'button',
            onClick: () => setSortBy(key),
            'aria-label': t('sortBy') + ': ' + label,
          }, label);
          // Four data cells, matching the row exactly: the row carries no
          // separate trigger column (the trigger sits in the title's meta line),
          // so a trigger header would push every later label one column right.
          const tableParts = [h('div', { className: 'dti-table-head' },
            h('span', null, ''),
            h('span', null, ''),
            h('span', null, sortHead(t('taskCol'), 'title')),
            h('span', null, t('scheduleCol')),
            h('span', null, t('nextRunCol')),
            h('span', null, sortHead(t('status'), 'status')))];
          for (const task of tasks) {
            tableParts.push(h(TaskRow, { key: task.id || task.title, task, onOpen: setOpen, onToggle: toggle,
              picked: picked.has(task.id), onPick: () => togglePick(task.id), onRefresh }));
          }
          bodyParts.push(h('div', { className: 'dti-table' }, tableParts));
        }
        return h('div', { className: 'dti-page-body' }, bodyParts);
      }),
      h('div', { id: 'dti-anchor-templates' }, h(TemplatesSection, { version, onRefresh, onOpen: setOpenTemplate })),
    ];
    return h('div', { className: 'dti-tasks-page' }, pageParts);
  }

  /** Saved deliveries for one task: the prompt each occurrence actually sent. */
  function DeliveryHistory({ taskId }) {
    const [state, setState] = React.useState({ status: 'idle', records: [], error: '' });
    const [open, setOpen] = React.useState(false);
    React.useEffect(() => {
      if (!open || !taskId) return undefined;
      let alive = true;
      setState({ status: 'loading', records: [], error: '' });
      fetch(PAGE_ROUTE + '/run/history?id=' + encodeURIComponent(taskId) + '&limit=10', { headers: { accept: 'application/json' } })
        .then(async response => {
          const body = await response.json().catch(() => ({}));
          if (!response.ok) throw new Error(body.reason || body.error || ('HTTP ' + response.status));
          return body;
        })
        .then(body => {
          if (!alive) return;
          // A miss is not an error: the task may never have been saved.
          if (Array.isArray(body.records)) setState({ status: 'ready', records: body.records, error: '' });
          else setState({ status: 'ready', records: [], error: body.code || '' });
        })
        .catch(error => { if (alive) setState({ status: 'error', records: [], error: error.message || String(error) }); });
      return () => { alive = false; };
    }, [open, taskId]);
    const parts = [
      h('button', { className: 'dti-btn dti-btn-sm', type: 'button', onClick: () => setOpen(v => !v) },
        (open ? '− ' : '+ ') + t('deliveryHistory')),
    ];
    if (open) {
      if (state.status === 'loading') parts.push(h('div', { className: 'dti-empty-hint' }, t('loading')));
      else if (state.status === 'error') parts.push(h('div', { className: 'dti-empty-hint' }, state.error));
      else if (state.records.length === 0) parts.push(h('div', { className: 'dti-empty-hint' }, t('deliveryHistoryEmpty')));
      else {
        parts.push(h('div', { className: 'dti-deliveries' }, state.records.map((record, index) =>
          h('div', { key: String(index), className: 'dti-delivery' },
            h('div', { className: 'dti-card-meta' }, [record.deliveredAt || record.scheduledAt, record.targetSessionId].filter(Boolean).join(' · ')),
            record.prompt
              ? h('pre', { className: 'dti-delivery-prompt' }, record.prompt)
              : h('div', { className: 'dti-card-meta' }, t('deliveryPromptLegacy'))))));
      }
    }
    return h('div', { className: 'dti-delivery-block' }, parts);
  }

  /**
   * Wave detail for one run: lazy, fetched from `/runs/:id/waves` only when the
   * user opens it. The endpoint always answers with a `waves` array, so an
   * unknown or wave-less run degrades to an empty hint rather than an error.
   */
  function RunWaves({ runId }) {
    const [state, setState] = React.useState({ status: 'idle', waves: [], error: '' });
    const [open, setOpen] = React.useState(false);
    React.useEffect(() => {
      if (!open || !runId) return undefined;
      let alive = true;
      setState({ status: 'loading', waves: [], error: '' });
      fetch(PAGE_ROUTE + '/runs/' + encodeURIComponent(runId) + '/waves', { headers: { accept: 'application/json' } })
        .then(async response => {
          const body = await response.json().catch(() => ({}));
          if (!response.ok) throw new Error(body.reason || body.error || ('HTTP ' + response.status));
          return body;
        })
        .then(body => {
          if (!alive) return;
          const waves = Array.isArray(body.waves) ? body.waves : [];
          setState({ status: 'ready', waves, error: '' });
        })
        .catch(error => { if (alive) setState({ status: 'error', waves: [], error: error.message || String(error) }); });
      return () => { alive = false; };
    }, [open, runId]);
    const parts = [
      h('button', { className: 'dti-btn dti-btn-sm', type: 'button', onClick: () => setOpen(v => !v) },
        (open ? '− ' : '+ ') + t('runWaves')),
    ];
    if (open) {
      if (state.status === 'loading') parts.push(h('div', { className: 'dti-empty-hint' }, t('loading')));
      else if (state.status === 'error') parts.push(h('div', { className: 'dti-empty-hint' }, state.error));
      else if (state.waves.length === 0) parts.push(h('div', { className: 'dti-empty-hint' }, t('runWavesEmpty')));
      else {
        parts.push(h('div', { className: 'dti-waves' }, state.waves.map((wave, index) =>
          h('div', { key: String(index), className: 'dti-wave' },
            h('span', { className: 'dti-wave-no' }, t('waveLabel') + ' ' + String(wave.wave ?? (index + 1))),
            h('span', { className: 'dti-pill' }, wave.status || '—'),
            h('span', { className: 'dti-card-meta' }, (Array.isArray(wave.roles) && wave.roles.length ? wave.roles.join(', ') : t('waveRoles') + ': —'))))));
      }
    }
    return h('div', { className: 'dti-wave-block' }, parts);
  }

  function RunRow({ run, onCancel, onRetry, canRetry, onOpenSession, errorsOpen, onToggleErrors }) {
    const [open, setOpen] = React.useState(false);
    const [busy, setBusy] = React.useState(false);
    const [error, setError] = React.useState('');
    const rawStatus = String(run.status || '').toLowerCase();
    const status = ['success', 'passed', 'ok', 'done'].includes(rawStatus) ? 'succeeded'
      : ['error', 'errored'].includes(rawStatus) ? 'failed'
        : ['timeout'].includes(rawStatus) ? 'timed_out'
          : ['cancelled'].includes(rawStatus) ? 'canceled' : rawStatus;
    const statusLabel = (COPY[locale()].state || {})[status] || status;
    const isLive = ['running', 'starting', 'queued'].includes(status);
    const isFailure = ['failed', 'timed_out', 'canceled', 'blocked_requires_user', 'unknown_after_restart'].includes(status);
    const toggle = () => setOpen(value => !value);
    const toggleErrors = event => { if (event) event.stopPropagation(); if (onToggleErrors) onToggleErrors(); };
    const cancel = async () => {
      setBusy(true); setError('');
      try {
        await postJson('/run/cancel', { sessionId: run.sessionId });
        onCancel && onCancel();
      } catch (e) { setError(e.message || t('cancelFailed')); }
      finally { setBusy(false); }
    };
    const retry = async () => {
      setBusy(true); setError('');
      try {
        await postJson('/task/action', { id: run.taskId, action: 'run' });
        onRetry && onRetry();
      } catch (e) { setError(e.message || t('actionFailed')); }
      finally { setBusy(false); }
    };
    const fact = (label, value) => h('div', { className: 'dti-run-fact' },
      h('div', { className: 'dti-run-fact-label' }, label),
      h('div', { className: 'dti-run-fact-value' }, value || '—'));
    // Structured errors from the runner; fall back to the summary message so a
    // failed run always has at least one expandable line.
    const storedErrors = Array.isArray(run.errors) ? run.errors.filter(item => item && item.message) : [];
    const errorCount = Math.max(Number(run.errorCount) || 0, storedErrors.length);
    const errorList = storedErrors.length > 0 ? storedErrors
      : (errorCount > 0 ? [{ severity: 'error', message: run.message || statusLabel, code: '' }] : []);
    const triggerRaw = String(run.trigger || '');
    const triggerLabel = /手动|manual/i.test(triggerRaw) ? t('triggerManual')
      : (triggerRaw ? t('triggerScheduled') : '');
    const waves = Array.isArray(run.waves) ? run.waves : [];
    const roles = Array.isArray(run.roles) ? run.roles : [];
    const delivery = run.delivery && typeof run.delivery === 'object' ? run.delivery : undefined;
    const errorBadge = errorCount > 0 ? h('button', {
      type: 'button', className: 'dti-run-errorbadge', 'data-tone': isFailure ? 'error' : 'warn',
      'aria-expanded': errorsOpen ? 'true' : 'false',
      title: errorsOpen ? t('hideErrorDetails') : t('showErrorDetails'),
      onClick: toggleErrors,
    }, h('span', { 'aria-hidden': 'true' }, '⚠'), t('errors', { count: errorCount }), h('span', { className: 'dti-run-errorchev', 'aria-hidden': 'true' }, errorsOpen ? '▾' : '▸')) : null;
    const actionButton = isLive && run.sessionId
      ? h('button', {
          className: 'dti-btn dti-btn-sm dti-btn-danger', type: 'button', disabled: busy,
          onClick: event => { event.stopPropagation(); if (typeof window !== 'undefined' && !window.confirm(t('cancelConfirm'))) return; cancel(); },
        }, busy ? '…' : t('runCancel'))
      : (run.sessionId && onOpenSession
        ? h('button', {
            className: 'dti-btn dti-btn-primary dti-btn-sm', type: 'button',
            onClick: event => { event.stopPropagation(); onOpenSession(run.sessionId); },
          }, '↗ ' + t('openSession'))
        : null);
    return h('div', { className: 'dti-card dti-run-row' },
      h('div', {
        className: 'dti-run-summary', role: 'button', tabIndex: 0,
        onClick: toggle,
        onKeyDown: event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(); } },
      },
        h('div', { className: 'dti-run-main' },
          h('div', { className: 'dti-run-titleline' },
            h('span', { className: 'dti-card-title' }, run.title || run.taskId || '—'),
            h('span', { className: 'dti-run-status', 'data-status': status },
              h('span', { className: 'dti-run-statusdot', 'aria-hidden': 'true' }), statusLabel)),
          h('div', { className: 'dti-run-metaline' },
            h('span', { className: 'dti-run-meta' }, formatTime(run.startedAt) + (triggerLabel ? ' · ' + triggerLabel : '')),
            h('span', { className: 'dti-run-meta' }, t('duration') + ' ' + formatDuration(run.durationMs)),
            h('span', { className: 'dti-run-meta' }, t('steps') + ' ' + (run.steps || 0) + ' · ' + t('toolCalls') + ' ' + (run.toolCalls || 0)),
            errorBadge)),
        h('div', { className: 'dti-run-headactions' }, actionButton)),
      errorsOpen && errorList.length > 0 ? h('div', { className: 'dti-run-errors', role: 'region', 'aria-label': t('errorDetailsLabel') },
        errorList.map((item, index) => h('div', { key: String(index), className: 'dti-run-error', 'data-severity': item.severity || 'error' },
          h('span', { className: 'dti-run-errordot', 'aria-hidden': 'true' }),
          h('span', { className: 'dti-run-errormessage' }, item.message),
          item.code ? h('code', { className: 'dti-run-errorcode', title: item.code }, item.code) : null))) : null,
      open ? h('div', { className: 'dti-run-detail' },
        h('div', { className: 'dti-run-facts' },
          fact(t('taskId'), run.taskId),
          fact(t('runId'), run.runId),
          fact(t('sessionId'), run.sessionId),
          fact(t('trigger'), run.trigger),
          fact(t('startedAt'), formatTime(run.startedAt)),
          fact(t('finishedAt'), formatTime(run.finishedAt)),
          fact(t('duration'), formatDuration(run.durationMs)),
          fact(t('steps'), String(run.steps || 0)),
          fact(t('toolCalls'), String(run.toolCalls || 0)),
          fact(t('errorCount'), String(run.errorCount || 0)),
          waves.length ? fact(t('waveCount'), String(waves.length)) : null,
          roles.length ? fact(t('roleCount'), String(roles.length)) : null,
          delivery ? fact(t('delivery'), delivery.ok ? t('deliverySent') : t('deliveryFailed')) : null),
        run.message ? h('div', { className: 'dti-run-message' },
          h('div', { className: 'dti-run-fact-label' }, t('message')),
          run.message) : null,
        h('div', { className: 'dti-run-actions' },
          isLive ? null : h(DeliveryHistory, { taskId: run.taskId }),
          h(RunWaves, { runId: run.runId || run.taskId })),
        h('div', { className: 'dti-row-gap' },
          isLive && run.sessionId ? h('button', {
            className: 'dti-btn dti-btn-sm', type: 'button', disabled: busy,
            onClick: () => { if (typeof window !== 'undefined' && !window.confirm(t('cancelConfirm'))) return; cancel(); },
          }, busy ? '…' : t('runCancel')) : null,
          isFailure && canRetry ? h('button', {
            className: 'dti-btn dti-btn-sm', type: 'button', disabled: busy, onClick: retry,
          }, busy ? '…' : t('retry')) : null,
          error ? h('span', { className: 'dti-action-error' }, error) : null)) : null);
  }

  /** Paged list state derived from one payload; keeps the page cache shape stable. */
  function pagedState(body, key) {
    return {
      status: 'ready',
      items: Array.isArray(body && body[key]) ? body[key] : [],
      total: Number(body && body.total) || 0,
      hasMore: !!(body && body.hasMore === true),
      error: '',
      code: '',
      counts: body && body.counts && typeof body.counts === 'object' ? body.counts : null,
      fromCache: false,
    };
  }

  const EMPTY_PAGED_STATE = {
    status: 'loading', items: [], total: 0, hasMore: false, error: '', code: '', counts: null, fromCache: false,
  };

  /** Generic paged list: first page eager, later pages append. `key` names the array field. */
  function usePagedList(baseQuery, version, key, limit) {
    const size = Number(limit) || 40;
    const firstPath = baseQuery + '&offset=0&limit=' + size;
    const [state, setState] = React.useState(() => {
      const cached = getPageCache(firstPath);
      if (!cached) return EMPTY_PAGED_STATE;
      return { ...pagedState(cached.data, key), status: 'revalidating', fromCache: true };
    });
    const offsetRef = React.useRef(0);
    const load = React.useCallback((offset, append) => {
      const url = baseQuery + '&offset=' + offset + '&limit=' + size;
      const cached = !append ? getPageCache(url) : null;
      if (!append && cached) {
        setState({ ...pagedState(cached.data, key), status: 'revalidating', fromCache: true });
      } else if (!append) {
        setState(EMPTY_PAGED_STATE);
      }
      // The first page may have just been fetched by the board-level signal;
      // reuse it instead of issuing the same read twice in one paint.
      if (cached && !cached.fromSnapshot && version === 0 && Date.now() - cached.updatedAt < 1000) {
        const next = pagedState(cached.data, key);
        setState({ ...next, fromCache: true });
        offsetRef.current = next.items.length;
        return;
      }
      fetchPage(url, offset === 0)
        .then(body => {
          const next = pagedState(body, key);
          setState(prev => ({
            ...next,
            items: append ? prev.items.concat(next.items) : next.items,
          }));
          offsetRef.current = offset + next.items.length;
        })
        .catch(error => {
          const message = error && error.message ? error.message : String(error);
          const code = error && error.code ? error.code : '';
          const fallback = getPageCache(url);
          setState(prev => {
            if (append && prev.items.length > 0) return { ...prev, status: 'error', error: message, code };
            if (fallback) return { ...pagedState(fallback.data, key), status: 'error', error: message, code, fromCache: true };
            return { ...EMPTY_PAGED_STATE, status: 'error', error: message, code };
          });
        });
    }, [baseQuery, key, size, version]);
    React.useEffect(() => { offsetRef.current = 0; load(0, false); }, [load, version]);
    const loadMore = () => load(offsetRef.current, true);
    const reload = () => load(0, false);
    return { state, loadMore, reload };
  }


  function RunsView({ version, heatmap, pickedDay, onOpenSession }) {
    const tasksState = useEndpoint('/tasks', version);
    const [status, setStatus] = React.useState('all');
    // One error panel at a time: rows used to own their own `errorsOpen`, so a
    // second click could leave two boxes open, and a polled refresh could strand
    // the old one. The list owns the selection and clears it on filter changes.
    const [openErrors, setOpenErrors] = React.useState(null);
    React.useEffect(() => { setOpenErrors(null); }, [status, version]);
    // The status chips are the only filter: no task or time dropdowns on the
    // runs page (the calendar above already narrows by day when one is picked).
    const baseQuery = '/runs?state=' + status;
    const { state, loadMore, reload } = usePagedList(baseQuery, version, 'runs', 40);
    // Live tracking: while any visible run is still active, poll so the row
    // settles without the user reloading the page.
    const hasLive = state.items.some(run => ['running', 'starting', 'queued'].includes(String(run.status || '').toLowerCase()));
    React.useEffect(() => {
      if (!hasLive) return undefined;
      const timer = setInterval(() => reload && reload(), 5000);
      return () => clearInterval(timer);
    }, [hasLive, reload]);
    const tasks = tasksState.data && Array.isArray(tasksState.data.tasks) ? tasksState.data.tasks : [];
    const counts = state.counts || { all: state.total || 0, active: 0, succeeded: 0, failed: 0 };
    const filters = [
      ['all', t('runFilterAll'), counts.all],
      ['active', t('runFilterActive'), counts.active],
      ['succeeded', t('runFilterSucceeded'), counts.succeeded],
      ['failed', t('runFilterFailed'), counts.failed],
    ];
    const parts = [];
    // The 12-month run calendar leads the page; a picked day lists that day's
    // runs above the paged history so the calendar and the list share a focus.
    if (heatmap) parts.push(heatmap);
    if (pickedDay) parts.push(h(DayRuns, { date: pickedDay, version }));
    // Header: title + hint on the left, the status filter as counted chips on the
    // right (CapGen's RunsPage), then a secondary task/time row beneath it.
    parts.push(h('div', { className: 'dti-runs-head' },
      h('div', { className: 'dti-runs-headtext' },
        h('h2', { className: 'dti-runs-title' }, t('runsTitle')),
        h('span', { className: 'dti-runs-hint' }, t('runsHint'))),
      h('div', { className: 'dti-run-filters', role: 'group', 'aria-label': t('runFilterLabel') },
        filters.map(([id, label, count]) => h('button', {
          key: id, type: 'button', className: 'dti-run-filter',
          'aria-pressed': status === id ? 'true' : 'false',
          onClick: () => setStatus(id),
        }, h('span', { className: 'dti-run-filterlabel' }, label),
          count > 0 ? h('span', { className: 'dti-run-filtercount' }, String(count)) : null)))));
    if (state.status === 'loading') parts.push(h(RunsSkeleton));
    else {
      if (state.status === 'error') {
        parts.push(h(ErrorBanner, { message: state.error, code: state.code, onRetry: reload }));
      }
      if (state.items.length === 0) {
        if (state.status !== 'error') parts.push(h(Empty, { title: t('noRunRecord'), hint: t('logsHint') }));
      } else {
        const rows = state.items.map((run, index) => {
          const rowKey = String(run.sessionId || run.runId || ((run.taskId || '') + '|' + (run.startedAt || '') + '|' + index));
          return h(RunRow, {
            key: rowKey, run,
            onCancel: reload, onRetry: reload, onOpenSession,
            canRetry: tasks.some(task => String(task.id || '') === String(run.taskId || '')),
            errorsOpen: openErrors === rowKey,
            onToggleErrors: () => setOpenErrors(current => (current === rowKey ? null : rowKey)),
          });
        });
        parts.push(h('div', { className: 'dti-page-body' }, rows));
        parts.push(h('div', { className: 'dti-pager' },
          h('span', { className: 'dti-card-meta' }, state.items.length + ' / ' + state.total),
          state.hasMore
            ? h('button', { className: 'dti-btn dti-btn-sm', type: 'button', onClick: loadMore }, t('loadMore'))
            : null));
      }
    }
    return h('div', { className: 'dti-runs-page' }, parts);
  }

  /**
   * Templates are a section under the task list, not its own tab: CapGen puts
   * them there because adding a template is the main way a task gets created.
   * Rendered as a grid of cards so a two-line summary does not get truncated
   * into a single row.
   */
  /** Create a custom task from scratch, mirroring CapGen's NewTaskModal. */
  function NewTaskModal({ open, onClose, onCreated }) {
    const [title, setTitle] = React.useState('');
    const [description, setDescription] = React.useState('');
    const [instruction, setInstruction] = React.useState('');
    const [freq, setFreq] = React.useState('daily');
    const [time, setTime] = React.useState('09:00');
    const [weekdays, setWeekdays] = React.useState([1]);
    const [category, setCategory] = React.useState('research');
    const [notify, setNotify] = React.useState({ inApp: true, onFailure: true, onSuccess: false });
    const [busy, setBusy] = React.useState(false);
    const [error, setError] = React.useState('');
    const cats = COPY[locale()].categories || {};

    React.useEffect(() => {
      if (!open) return;
      setTitle(t('newTaskDefaultTitle'));
      setDescription('');
      setInstruction('');
      setFreq('daily');
      setTime('09:00');
      setWeekdays([1]);
      setCategory('research');
      setNotify({ inApp: true, onFailure: true, onSuccess: false });
      setBusy(false);
      setError('');
    }, [open]);

    if (!open) return null;

    const toggleDay = day => setWeekdays(current => current.includes(day)
      ? (current.length === 1 ? current : current.filter(value => value !== day))
      : [...current, day].sort((a, b) => a - b));

    const create = async () => {
      if (!title.trim()) { setError(t('titleRequired')); return; }
      if (!instruction.trim()) { setError(t('instructionRequired')); return; }
      setBusy(true); setError('');
      try {
        const created = await postJson('/task/create', {
          title: title.trim(),
          description: description.trim(),
          instruction: instruction.trim(),
          category,
          trigger: {
            cadence: freq,
            time,
            timeZone: 'Asia/Shanghai',
            ...(freq === 'weekly' ? { weekdays } : {}),
          },
          notifications: notify,
        });
        onCreated && onCreated(created.task || created.result || null);
      } catch (failure) {
        setError(failure.message || t('createFailed'));
      } finally { setBusy(false); }
    };

    const field = (label, node) => h('label', { className: 'dti-field' },
      h('span', { className: 'dti-field-label' }, label), node);

    return h('div', {
      className: 'dti-modal-backdrop',
      onMouseDown: event => { if (!busy && event.target === event.currentTarget) onClose(); },
    },
    h('div', { className: 'dti-modal dti-modal-new', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('newTaskTitle') },
      h('div', { className: 'dti-modal-head' },
        h('h2', { className: 'dti-detail-title' }, t('newTaskTitle')),
        h('button', { className: 'dti-btn dti-btn-sm', type: 'button', onClick: onClose, 'aria-label': t('cancel') }, '×')),
      h('div', { className: 'dti-modal-headline' },
        h(KindIcon, { category, size: 'lg' }),
        h('input', {
          className: 'dti-input dti-modal-title', value: title, maxLength: 120,
          placeholder: t('titlePlaceholder'), 'aria-label': t('taskTitle'),
          onChange: event => setTitle(event.target.value),
        })),
      field(t('descriptionField'), h('input', {
        className: 'dti-input', value: description, maxLength: 100,
        placeholder: t('descriptionPlaceholder'),
        onChange: event => setDescription(event.target.value),
      })),
      h('div', { className: 'dti-modal-section' },
        h('span', { className: 'dti-field-label' }, t('trigger')),
        h('div', { className: 'dti-form-row2' },
          h('select', { className: 'dti-select', value: freq, onChange: event => setFreq(event.target.value) },
            h('option', { value: 'daily' }, t('freqDaily')),
            h('option', { value: 'weekly' }, t('freqWeekly')),
            h('option', { value: 'monthly' }, t('freqMonthly'))),
          h('input', { className: 'dti-input dti-input-time', type: 'time', value: time, onChange: event => setTime(event.target.value) }),
          h('span', { className: 'dti-static dti-static-control' }, 'Asia/Shanghai')),
        freq === 'weekly'
          ? h('div', { className: 'dti-days' }, WEEKDAYS.map(day => h('button', {
              key: day.value, type: 'button',
              className: 'dti-day' + (weekdays.includes(day.value) ? ' dti-day-on' : ''),
              onClick: () => toggleDay(day.value),
            }, day.label)))
          : null),
      h('div', { className: 'dti-modal-section' },
        h('span', { className: 'dti-field-label' }, t('instructionField')),
        h('textarea', {
          className: 'dti-textarea', rows: 7, value: instruction, maxLength: 1000,
          placeholder: t('instructionPlaceholder'),
          onChange: event => setInstruction(event.target.value),
        }),
        h('div', { className: 'dti-prompt-toolbar' },
          h('span', null, t('workspace') + '：' + t('followDefault')),
          h('span', null, t('categoryField') + '：'),
          h('select', { className: 'dti-select', value: category, onChange: event => setCategory(event.target.value) },
            Object.keys(cats).map(key => h('option', { key, value: key }, cats[key]))),
          h('span', { className: 'dti-pill' }, '✦ ' + t('autoMode')))),
      h('details', { className: 'dti-advanced' },
        h('summary', { className: 'dti-field-label' }, t('advanced')),
        h('p', { className: 'dti-empty-hint' }, t('tasksHint'))),
      h('div', { className: 'dti-modal-section' },
        h('span', { className: 'dti-field-label' }, t('notifySection')),
        [['inApp', t('notifyInApp')], ['onFailure', t('notifyOnFailure')], ['onSuccess', t('notifyOnSuccess')]].map(([key, label]) =>
          h('button', {
            key, type: 'button', role: 'switch', 'aria-checked': notify[key] ? 'true' : 'false',
            className: 'dti-notify-row', onClick: () => setNotify(current => ({ ...current, [key]: !current[key] })),
          }, h('span', { className: 'dti-notify-label' }, label),
             h('span', { className: 'dti-switch-track' + (notify[key] ? ' dti-switch-on' : '') },
               h('span', { className: 'dti-switch-knob' })))),
        h('p', { className: 'dti-empty-hint' }, t('notifyHint'))),
      error ? h('div', { className: 'dti-action-error', role: 'alert' }, error) : null,
      h('div', { className: 'dti-modal-actions' },
        h('button', { className: 'dti-btn', type: 'button', onClick: onClose, disabled: busy }, t('cancel')),
        h('button', { className: 'dti-btn dti-btn-primary', type: 'button', onClick: create, disabled: busy },
          busy ? t('creating') : t('create')))));
  }

  /** Read-only template detail; add is the single explicit action. */
  function TemplateDetail({ template, onBack, onAdded }) {
    const cats = COPY[locale()].categories || {};
    const categoryOf = () => Object.keys(cats).includes(template.category)
      ? template.category
      : (template.cadence || 'daily');
    const [title, setTitle] = React.useState(template.title || '');
    const [description, setDescription] = React.useState(template.summary || template.description || '');
    const [category, setCategory] = React.useState(categoryOf());
    const [freq, setFreq] = React.useState(template.cadence || 'daily');
    const [time, setTime] = React.useState(template.time || '08:00');
    const [weekdays, setWeekdays] = React.useState(
      Array.isArray(template.weekdays) && template.weekdays.length > 0 ? template.weekdays : [1]);
    const [instruction, setInstruction] = React.useState(template.instruction || template.summary || '');
    const [workspace, setWorkspace] = React.useState('');
    const [workspaceTitle, setWorkspaceTitle] = React.useState('');
    const [mode, setMode] = React.useState('digital-twin-intel');
    const workspacesState = useEndpoint('/workspaces', 0);
    const modesState = useEndpoint('/modes', 0);
    const [busy, setBusy] = React.useState(false);
    const [error, setError] = React.useState('');

    React.useEffect(() => {
      setTitle(template.title || '');
      setDescription(template.summary || template.description || '');
      setCategory(categoryOf());
      setFreq(template.cadence || 'daily');
      setTime(template.time || '08:00');
      setWeekdays(Array.isArray(template.weekdays) && template.weekdays.length > 0 ? template.weekdays : [1]);
      setInstruction(template.instruction || template.summary || '');
      setWorkspace('');
      setWorkspaceTitle('');
      setMode('digital-twin-intel');
      setBusy(false);
      setError('');
    }, [template]);

    const workspaceRows = workspacesState.data && Array.isArray(workspacesState.data.workspaces)
      ? workspacesState.data.workspaces : [];
    const modeRows = modesState.data && Array.isArray(modesState.data.modes)
      ? modesState.data.modes : [];
    const workspaceOptions = workspaceRows.slice();
    if (workspace && !workspaceOptions.some(row => String(row.id) === String(workspace))) {
      workspaceOptions.push({ id: workspace, title: workspaceTitle || workspace, path: '' });
    }
    const modeOptions = modeRows.slice();
    if (mode && !modeOptions.some(row => String(row.id) === String(mode))) {
      modeOptions.push({ id: mode, title: mode });
    }

    const toggleDay = day => setWeekdays(current => current.includes(day)
      ? (current.length === 1 ? current : current.filter(value => value !== day))
      : [...current, day].sort((a, b) => a - b));

    const add = async () => {
      if (!title.trim()) { setError(t('titleRequired')); return; }
      if (!instruction.trim()) { setError(t('instructionRequired')); return; }
      setBusy(true); setError('');
      try {
        await postJson('/task/from-template', {
          templateId: template.id,
          title: title.trim(),
          description: description.trim(),
          instruction: instruction.trim(),
          category,
          workspace,
          workspaceTitle,
          mode,
          trigger: {
            cadence: freq,
            time,
            timeZone: template.timeZone || 'Asia/Shanghai',
            ...(freq === 'weekly' ? { weekdays } : {}),
          },
        });
        onAdded && onAdded();
        onBack && onBack();
      } catch (failure) { setError(failure.message || String(failure)); }
      finally { setBusy(false); }
    };

    const field = (label, node) => h('label', { className: 'dti-field' },
      h('span', { className: 'dti-field-label' }, label), node);

    const workspaceSelect = h('select', {
      className: 'dti-select', value: workspace,
      onChange: event => {
        const selected = workspaceOptions.find(row => String(row.id) === event.target.value);
        setWorkspace(event.target.value);
        setWorkspaceTitle(selected?.title || '');
      },
    },
      h('option', { value: '' }, t('followDefault')),
      workspaceOptions.map(row => h('option', { key: String(row.id), value: String(row.id) },
        row.title || row.path || String(row.id))));

    const modeSelect = h('select', {
      className: 'dti-select', value: mode, onChange: event => setMode(event.target.value),
    }, modeOptions.map(row => h('option', { key: String(row.id), value: String(row.id) },
      row.title || String(row.id))));

    const head = h('div', { className: 'dti-detail-head' },
      h('div', { className: 'dti-detail-titlerow' },
        h('div', { className: 'dti-detail-identity' },
          h(KindIcon, { category: categoryOf(), size: 'lg' }),
          h('div', { className: 'dti-detail-heading' },
            h('div', { className: 'dti-detail-namerow' },
              h('h2', { className: 'dti-detail-title' }, template.title || template.id),
              h('span', { className: 'dti-pill' }, t('builtin'))),
            h('div', { className: 'dti-detail-sub' }, template.summary || ''))),
        h('div', { className: 'dti-row-gap' },
          h('button', { className: 'dti-btn dti-btn-primary', type: 'button', disabled: busy, onClick: add },
            busy ? '…' : '+ ' + t('addTemplate')))));

    const form = h('div', { className: 'dti-form' },
      field(t('taskTitle'), h('input', {
        className: 'dti-input', value: title, maxLength: 120,
        onChange: event => setTitle(event.target.value),
      })),
      field(t('descriptionField'), h('input', {
        className: 'dti-input', value: description, maxLength: 100,
        placeholder: t('descriptionPlaceholder'),
        onChange: event => setDescription(event.target.value),
      })),
      h('div', { className: 'dti-schedule-row' },
        field(t('categoryField'), h('select', {
          className: 'dti-select', value: category,
          onChange: event => setCategory(event.target.value),
        }, Object.keys(cats).map(key => h('option', { key, value: key }, cats[key])))),
        field(t('freqLabel'), h('select', {
          className: 'dti-select', value: freq, onChange: event => setFreq(event.target.value),
        },
          h('option', { value: 'daily' }, t('freqDaily')),
          h('option', { value: 'weekly' }, t('freqWeekly')),
          h('option', { value: 'monthly' }, t('freqMonthly')))),
        field(t('timeLabel'), h('input', {
          className: 'dti-input dti-input-time', type: 'time', value: time,
          onChange: event => setTime(event.target.value),
        })),
        field(t('timeZone'), h('span', { className: 'dti-static dti-static-control' }, template.timeZone || 'Asia/Shanghai'))),
      freq === 'weekly'
        ? h('div', { className: 'dti-field' },
            h('span', { className: 'dti-field-label' }, t('weekdays')),
            h('div', { className: 'dti-days' }, WEEKDAYS.map(day => h('button', {
              key: day.value, type: 'button',
              className: 'dti-day' + (weekdays.includes(day.value) ? ' dti-day-on' : ''),
              onClick: () => toggleDay(day.value),
            }, day.label))))
        : null,
      field(t('instructionField'), h('textarea', {
        className: 'dti-textarea', rows: 8, value: instruction, maxLength: 1000,
        placeholder: t('instructionPlaceholder'),
        onChange: event => setInstruction(event.target.value),
      })),
      h('div', { className: 'dti-prompt-toolbar' },
        field(t('workspace'), workspaceSelect),
        field(t('mode'), modeSelect)));

    const back = h('div', null,
      h('button', { className: 'dti-btn', type: 'button', onClick: onBack }, '← ' + t('back')));

    return h('div', { className: 'dti-detail' },
      head,
      form,
      error ? h('div', { className: 'dti-action-error', role: 'alert' }, error) : null,
      back);
  }

  function TemplatesSection({ version, onRefresh, onOpen }) {
    const state = useEndpoint('/templates', version);
    if (state.status === 'error' && !state.data) return null;
    const templates = state.data && Array.isArray(state.data.templates) ? state.data.templates : [];
    return h('div', { className: 'dti-tpl-section' },
      h('div', { className: 'dti-section-label' }, t('sectionTemplates')),
      templates.length === 0
        // Every template is already in use: say so, otherwise the section looks
        // broken rather than finished.
        ? h('div', { className: 'dti-empty-hint' }, state.data?.total > 0 ? t('allTemplatesAdded') : t('noTemplatesHint'))
        : h('div', { className: 'dti-tpl-grid' }, templates.map(tpl => h('div', { key: tpl.id, className: 'dti-tpl-card' },
            h('button', {
              className: 'dti-tpl-main', type: 'button',
              onClick: () => onOpen && onOpen(tpl),
              'aria-label': tpl.title,
            },
              h('div', { className: 'dti-tpl-head' },
                h(KindIcon, { category: tpl.category || tpl.cadence || 'daily', size: 'sm' }),
                h('span', { className: 'dti-tpl-title' }, tpl.title),
                tpl.category ? h('span', { className: 'dti-pill' }, tpl.category) : null),
              h('div', { className: 'dti-tpl-summary' }, tpl.summary || '—')),
            h('div', { className: 'dti-tpl-foot' },
              h('span', { className: 'dti-card-meta' }, [tpl.builtin ? t('builtin') : t('manual'), tpl.trigger].filter(Boolean).join(' · ')),
              h('button', {
                className: 'dti-btn dti-btn-primary dti-btn-sm', type: 'button',
                disabled: !tpl.timing,
                onClick: () => onOpen && onOpen(tpl),
              }, '+ ' + t('addTemplate')))))));
  }

  function DtiDailyPage(props) {
    ensureStyle();
    // Injected by the host slot; opens a finished run's own session. Optional.
    const openSession = props && typeof props.openSession === 'function' ? props.openSession : null;
    const [tab, setTab] = React.useState('board');
    const [version, setVersion] = React.useState(0);
    const [openDate, setOpenDate] = React.useState('');
    const [pickedDay, setPickedDay] = React.useState('');
    const [showNewTask, setShowNewTask] = React.useState(false);

    const options = [
      { value: 'board', label: t('viewBoard') },
      { value: 'tasks', label: t('viewTasks') },
      { value: 'runs', label: t('viewRuns') },
    ];

    const [railCollapsed, setRailCollapsed] = usePersistedFlag('dti.rail.collapsed', false);
    // Board time-range filter, lifted so the stats strip and the report list
    // share one window; the filter sits above the stats.
    const [reportDays, setReportDays] = React.useState('0');
    // The board's own signal: if the first report page is already cached, the
    // layout paints instantly; otherwise the whole board skeleton shows now.
    const boardState = useEndpoint('/reports?days=' + (reportDays || '0') + '&offset=0&limit=20', version);
    const mountAtRef = React.useRef(0);
    if (!mountAtRef.current) mountAtRef.current = nowMs();
    const boardReadyRef = React.useRef(false);

    React.useEffect(() => {
      // First mount: click -> mount. The click may be the sidebar entry rather
      // than a tab, so fall back to the module boot as the clock start.
      const stamp = nowMs();
      const start = lastTabClickAt || pageBootAt;
      if (typeof window !== 'undefined') {
        window.__DTI_LAST_TIMING__ = {
          clickToMountMs: Math.max(0, stamp - start),
          mountToBoardMs: null,
          at: new Date().toISOString(),
        };
      }
    }, []);

    React.useEffect(() => {
      if (boardReadyRef.current) return;
      if (!boardState.data) return;
      boardReadyRef.current = true;
      const stamp = nowMs();
      const previous = typeof window !== 'undefined' && window.__DTI_LAST_TIMING__ ? window.__DTI_LAST_TIMING__ : {};
      if (typeof window !== 'undefined') {
        window.__DTI_LAST_TIMING__ = {
          clickToMountMs: typeof previous.clickToMountMs === 'number'
            ? previous.clickToMountMs
            : Math.max(0, mountAtRef.current - (lastTabClickAt || pageBootAt)),
          mountToBoardMs: Math.max(0, stamp - mountAtRef.current),
          at: new Date().toISOString(),
        };
      }
    }, [boardState.data]);

    // The 12-month heatmap lives on the Runs page as a full-width panel above
    // the run list; a picked day narrows the list below it. The picked day is
    // lifted here so the calendar and the run list share it.
    const onHeatmap = () => h('div', { id: 'dti-anchor-heatmap', className: 'dti-heat-full' },
      h(HeatmapSection, { version }));

    const showBoardSkeleton = tab === 'board' && !openDate && !boardState.data
      && (boardState.status === 'loading' || boardState.status === 'revalidating');

    let body;
    if (tab === 'board') {
      body = openDate
        ? h(ReportView, { date: openDate, onBack: () => setOpenDate('') })
        : showBoardSkeleton
          ? h(BoardSkeleton)
          : h(BoardView, {
              version, days: reportDays, onOpenReport: setOpenDate, onGotoTasks: () => setTab('tasks'),
            });
    } else if (tab === 'tasks') body = h(TasksView, { version, onRefresh: () => setVersion(v => v + 1) });
    else body = h(RunsView, { version, heatmap: onHeatmap(), pickedDay, onOpenSession: openSession });

    // The rail only belongs on the board: task and run pages already fill the width.
    const showRail = tab === 'board' && !openDate;
    // Stats sit above the split so they span the full page width, independent
    // of the reading column / rail split below.
    const statsRow = showRail
      ? h(BoardStats, { version, days: reportDays, onGotoTasks: () => setTab('tasks') })
      : null;
    // The time-range filter that drives both the stats and the report list sits
    // directly above the stats strip, board only.
    const boardFilterRow = showRail
      ? h('div', { className: 'dti-filter-row dti-board-filter' },
          h('button', { type: 'button', className: 'dti-filter' + (reportDays === '7' ? ' dti-filter-on' : ''), onClick: () => setReportDays('7') }, t('days7')),
          h('button', { type: 'button', className: 'dti-filter' + (reportDays === '30' ? ' dti-filter-on' : ''), onClick: () => setReportDays('30') }, t('days30')),
          h('button', { type: 'button', className: 'dti-filter' + (reportDays === '0' ? ' dti-filter-on' : ''), onClick: () => setReportDays('0') }, t('daysAll')))
      : null;
    // Filter sits directly on top of the stats, tighter than the page rhythm.
    const boardHead = showRail
      ? h('div', { className: 'dti-board-head' }, boardFilterRow, statsRow)
      : null;

    const mainRow = showRail
      ? h('div', { className: 'dti-split' },
          h('div', { className: 'dti-split-main' }, body),
          h('div', { className: 'dti-split-rail' },
            h(BoardRail, {
              version, collapsed: railCollapsed,
              onToggle: () => setRailCollapsed(!railCollapsed),
              onGotoTasks: () => setTab('tasks'),
              onGotoRuns: () => setTab('runs'),
            })))
      : body;

    // While the board skeleton owns the viewport, the real stats/rail are not
    // mounted yet: the skeleton already carries their shape.
    const renderedMainRow = showBoardSkeleton ? body : mainRow;

    const openNewTask = () => setShowNewTask(true);

    return h('div', { className: 'dti-page dti-root' },
      h('div', { className: 'dti-page-head' },
        h('div', { className: 'dti-page-titles' },
          h('h1', { className: 'dti-page-title' }, t('title')),
          h('div', { className: 'dti-page-sub' }, t('subtitle'))),
        h('div', { className: 'dti-page-nav' },
          h(SegmentedControl, {
            id: 'dti-page-tabs',
            value: tab,
            options,
            label: t('title'),
            disabled: false,
            className: 'dti-segmented',
            onChange: next => { markTabClick(); setTab(next); setOpenDate(''); setPickedDay(''); },
          })),
        h('div', { className: 'dti-page-actions' },
          h('button', { className: 'dti-btn dti-btn-primary', type: 'button', onClick: openNewTask },
            '+ ' + t('newTask')))),
      h('div', { className: 'dti-page-scroll' },
        h(PageBanners, { version, onRetry: () => setVersion(value => value + 1) }),
        showBoardSkeleton ? null : boardHead,
        renderedMainRow),
      h(NewTaskModal, {
        open: showNewTask,
        onClose: () => setShowNewTask(false),
        onCreated: () => { setShowNewTask(false); setTab('tasks'); setVersion(value => value + 1); },
      }));
  }

  const PAGE_LOCALE_NS = 'dti.page';

  /** Register the page's dictionaries with the host locale channel and follow switches. */
  function installLocale(ctx) {
    const register = () => {
      try {
        ctx.locale.register(PAGE_LOCALE_NS, { zh: COPY.zh, en: COPY.en })
      } catch {}
    }
    const sync = snapshot => {
      const active = String(snapshot?.active || '')
      pageLocale = active === 'zh' || active === 'en' ? active : null
    }
    try {
      register()
      sync(ctx.locale.getSnapshot())
      ctx.on('locale/change', sync)
    } catch {}
  }

  /** Register the sidebar row and the main panel under one id. */
  function apply(ctx) {
    installLocale(ctx);
    ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
      name: 'sidebar.panellist',
      id: PANEL_ID,
      order: 30,
      label: () => t('panel'),
    }, DtiPanelIcon));

    ctx.slots.inject('main', () => ctx.slots.register({
      name: 'main',
      key: PANEL_ID,
      // The host's own schedule UI opens a session through uiWorkspace.openSession
      // (after checking the link is available). sessionController.open is a
      // persistence-level call that needs a SessionAccess, so it is not the
      // right door for a page-level jump.
      inject: () => ({
        openSession: id => {
          try {
            const workspace = ctx.get?.('uiWorkspace')
            if (workspace && typeof workspace.openSession === 'function') {
              workspace.openSession(String(id))
              return true
            }
          } catch {}
          return false
        },
      }),
    }, DtiDailyPage));

    // Warm the two hottest endpoints after first paint. Idle callback keeps the
    // warm-up off the critical path; browsers without it fall back to a timer.
    try {
      if (typeof requestIdleCallback === 'function') {
        requestIdleCallback(startWarm, { timeout: 4000 });
      } else if (typeof setTimeout === 'function') {
        setTimeout(startWarm, 2000);
      }
    } catch {
      try { if (typeof setTimeout === 'function') setTimeout(startWarm, 2000); } catch {}
    }
  }

  exports.name = 'dti-daily-page';
  exports.apply = apply;
  exports.inject = ['slots', 'locale'];
  exports.DtiDailyPage = DtiDailyPage;
  // Exported for the render harness: the detail view is a pure function of a
  // task, so it can be rendered without driving the list's state.
  exports.TaskDetail = TaskDetail;
  exports.TasksView = TasksView;
  exports.TaskConfigForm = TaskConfigForm;
  exports.DtiPanelIcon = DtiPanelIcon;
  exports.PANEL_ID = PANEL_ID;
  exports.PAGE_ROUTE = PAGE_ROUTE;
  // P6 test hooks: pure handles over the snapshot/cache layer so the vm harness
  // can verify TTL, size limits and the versioned key without a DOM.
  exports.__lazyTest__ = {
    readSnapshot,
    writeSnapshot,
    snapshotKey,
    SNAPSHOT_KEY: SNAPSHOT_KEY_PREFIX,
    SNAPSHOT_VERSION,
    SNAPSHOT_TTL_MS,
    SNAPSHOT_MAX_BYTES,
    clearPageCache,
    getPageCache,
    startWarm,
    markTabClick,
  };
  return module.exports;
} });
