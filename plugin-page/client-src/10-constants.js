  /** Sidebar row id and main-panel id must agree, or clicking the icon opens nothing. */
  const PANEL_ID = 'ddi-daily';
  /** Must match PAGE_ROUTE in plugin-page/index.js; drift = the page never loads. */
  const PAGE_ROUTE = '/ddi-page';
  const STYLE_ID = 'ddi-page-style'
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
      panel: 'DTi 情报站',
      title: 'DTi 情报站',
      subtitle: '多领域情报 · 日报 · 周期研究',
      tabList: '列表', tabTasks: '任务', tabLogs: '日志',
      refresh: '刷新',
      newTask: '新建任务',
      loading: '加载中…',
      loadFailed: '读取失败：{message}',
      retry: '重试',
      listEmpty: '还没有生成过日报',
      colDate: '日期', colTitle: '报告', colItems: '条数',
      listHint: '在「任务」标签里创建定时任务，或让主会话调用 ddi_task_create。',
      tasksEmpty: '还没有定时任务',
      tasksHint: '使用 ddi_task_create 创建日报、周报或月度深挖任务。',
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
      reports: '日报', templates: '模板', addTemplate: '添加', reportPreview: '报告预览', openHtml: '↗ 浏览器打开', closePreview: '关闭',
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
      
      legend: '少 → 多', added: '已添加', addFailed: '添加失败', toggleFailed: '操作失败',
      notRunYet: '尚未运行', openSession: '打开 session',
      execEnv: '执行环境', runMode: '运行模式', workspace: '工作区',
      followDefault: '跟随默认工作区', category: '任务分类',
      techInfo: '技术信息', taskId: '任务 ID', runId: '运行 ID', sessionId: '会话 ID', startedAt: '开始时间', finishedAt: '结束时间', errorCount: '错误数', roleCount: '角色数', waveCount: '波次数', delivery: '交付', deliverySent: '成功', deliveryFailed: '失败', message: '消息', taskPrompt: '任务指令',
      noAutoRun: '当前不会自动运行', resultAfterRun: '运行后可在这里查看结果',
      recentRuns: '最近 {count} 次运行', fullRecord: '完整记录',
      templateId: '模板 ID', versionLabel: '模板版本', createdAtLabel: '创建时间', updatedAtLabel: '更新时间',
      builtinNote: '内置模板的图标固定；复制为我的任务后可更换。',
      templateLimitsNote: '模板不保留执行限制，添加任务后可在任务配置里调整。',
      runHistory: '运行历史', noRunRecord: '还没有运行记录',
      totalRuns: '次运行', success: '成功', failed: '失败',
      todayReport: '今日日报', latestItems: '最新条数', taskTotal: '任务总数',
      enabledTasks: '启用中', totalErrors: '累计错误',
      duration: '耗时', steps: '步骤', toolCalls: '工具调用', errors: '{count} 条错误',
      runsTitle: '运行', runsHint: '每次运行都使用新的 session；终态后才能打开 session。',
      runFilterAll: '全部', runFilterActive: '进行中', runFilterSucceeded: '成功', runFilterFailed: '失败', runFilterLabel: '筛选运行记录',
      active: '进行中', showErrorDetails: '查看错误详情', hideErrorDetails: '收起错误详情', errorDetailsLabel: '错误详情', expandError: '展开全文', collapseError: '收起',
      triggerManual: '手动', triggerScheduled: '定时',
      templateHint: '内置模板，添加后可改为我的任务',
      builtin: '内置模板', manual: '手动',
      noTemplates: '还没有模板', noTemplatesHint: '把常用指令存成模板后会出现在这里。',
      sectionTemplates: '模板',
      runNow: '立即运行', running: '运行中…', pause: '暂停', resume: '启用',
      trigger: '触发器', freqDaily: '每天', freqWeekly: '每周', freqMonthly: '每月', weekdays: '星期',
      dayOfMonth: '日期', dayOfMonthLast: '月末',
      dayFirst: '1 号', dayMidMonth: '月中', dayCustom: '自定义', dayOfMonthItem: '{day} 日',
      dayWorkdays: '工作日', dayWeekend: '周末', dayEvery: '每天', dayNone: '未选择', defaultTag: '默认',
      monthDayLabel: '{day} 日', monthDayLabelStart: '{day} 日（月初）', monthDayLabelMid: '{day} 日（月中）',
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
      timeZone: '时区', workspace: '工作区', mode: '模式', autoMode: '自动模式', notAdded: '未添加', followDefault: '跟随默认工作区',
      presetStandardName: '标准模式', presetPtcName: 'PTC 模式', presetMinimalName: '极简模式', presetCordisName: '创造模式',
      notifySectionOld: '推送通知', notifyInApp: '写入任务通知中心', notifyOnFailure: '失败或超时时推送',
      notifyOnSuccess: '成功时推送', notifyFeishu: '推送到飞书',
      notifyFeishuHint: '飞书 webhook 在插件设置里配置；未配置时此处开关不生效。',
      autosaveHint: '修改后自动保存', autosavePending: '等待保存…', autosaveSaved: '已自动保存', autosaveFailed: '保存失败', autosaveRetry: '重试',
      autosaving: '正在保存…',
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
      newTask: '新建任务', newTaskTitle: '新建情报任务', newTaskDefaultTitle: '我的情报任务', newTaskHint: '从零创建一个定时任务', titlePlaceholder: '给任务起个名字', instructionPlaceholder: '例如：读取今日相关领域的技术发布、产业动态与政策信号，按「结论—证据—风险」整理成一份可复核的情报简报。', autoMode: '自动模式', notifyHint: '只写入当前 profile 的任务通知中心；不会发送邮件或外部消息。', creating: '创建中…', titleRequired: '请输入任务标题', instructionRequired: '请输入任务指令', create: '创建', createFailed: '创建失败',
      forceRefresh: '强制刷新',
      instructionField: '任务指令', descriptionField: '任务说明',
      runningNow: '运行中', cancel: '取消', reset: '重置',
      runHealth: '运行健康', recentIssues: '最近问题', nextRuns: '下次运行', loadMore: '加载更多',
      tasksEmptyOrTemplate: '或从下方模板一键添加', lastRun: '最近运行', status: '状态', today: '今日', expandRail: '展开侧栏', collapseRail: '收起侧栏', more: '更多操作', freqOnce: '仅一次', newFromTemplate: '从模板创建', allTemplatesAdded: '所有模板都已添加。删除对应任务后，模板会重新出现在这里。', tasksFromTemplateOnly: '任务由模板创建，下方模板区选一个即可。', duplicate: '复制任务', deleteTask: '删除任务', deleteTaskConfirm: '确定删除「{title}」？此操作不可恢复。', sortBy: '排序', sortRecent: '最近运行', sortTitle: '名称', sortStatus: '状态', pickedCount: '{count} 项已选', clearPicked: '取消选择', bulkFailed: '{count}/{total} 项操作失败：{reason}', bannerScheduleUnavailable: '任务服务当前不可用，任务与运行数据无法读取', bannerRecentIssues: '有 {count} 个任务最近运行异常', dismissBanner: '关闭提示', deliveryStarted: '交付开始', deliveryFinished: '交付完成', actionFailed: '操作失败', 
    },
    en: {
      panel: 'DTi Intelligence',
      title: 'DTi Intelligence',
      subtitle: 'Multi-domain intelligence · daily · periodic',
      tabList: 'Reports', tabTasks: 'Tasks', tabLogs: 'Logs',
      refresh: 'Refresh',
      newTask: 'New task',
      loading: 'Loading…',
      loadFailed: 'Failed to load: {message}',
      retry: 'Retry',
      listEmpty: 'No report has been generated yet',
      colDate: 'Date', colTitle: 'Report', colItems: 'Items',
      listHint: 'Create a scheduled task in Tasks, or call ddi_task_create from the main session.',
      tasksEmpty: 'No scheduled task yet',
      tasksHint: 'Use ddi_task_create to schedule daily, weekly or monthly research.',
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
      reports: 'Reports', templates: 'Templates', addTemplate: 'Add', reportPreview: 'Report preview', openHtml: '↗ Open in browser', closePreview: 'Close',
      overview: 'Overview', config: 'Config', runs: 'Runs', notices: 'Notices',
      status: 'Status', nextRun: 'Next run', lastResult: 'Last result', schedule: 'Schedule',
      enabled: 'Enabled', paused: 'Paused', ended: 'Ended',
      notAdded: 'Not added', noRunYet: 'Not run yet', noRunHint: 'Add it to start scheduling',
      notRunYet: 'Not run yet', openSession: 'Open session',
      execEnv: 'Execution', runMode: 'Mode', workspace: 'Workspace',
      followDefault: 'Follow the default workspace', category: 'Category',
      techInfo: 'Technical', taskId: 'Task ID', runId: 'Run ID', sessionId: 'Session ID', startedAt: 'Started at', finishedAt: 'Finished at', errorCount: 'Errors', roleCount: 'Roles', waveCount: 'Waves', delivery: 'Delivery', deliverySent: 'sent', deliveryFailed: 'failed', message: 'Message', taskPrompt: 'Task prompt',
      noAutoRun: 'This task will not run on its own', resultAfterRun: 'Results appear here after a run',
      recentRuns: 'Recent {count} runs', fullRecord: 'Full history',
      templateId: 'Template ID', versionLabel: 'Version', createdAtLabel: 'Created', updatedAtLabel: 'Updated',
      builtinNote: 'The icon of a built-in template is fixed; copy it as your own task to change it.',
      templateLimitsNote: 'Templates do not keep run limits; adjust them after adding the task.',
      runHistory: 'Run history', noRunRecord: 'No run recorded yet',
      totalRuns: 'runs', success: 'Succeeded', failed: 'Failed',
      todayReport: 'Reports today', latestItems: 'Latest items', taskTotal: 'Tasks',
      enabledTasks: 'Enabled', totalErrors: 'Total errors',
      duration: 'Duration', steps: 'Steps', toolCalls: 'Tool calls', errors: '{count} errors',
      runsTitle: 'Runs', runsHint: 'Each run uses a new session; open it only after it finishes.',
      runFilterAll: 'All', runFilterActive: 'Active', runFilterSucceeded: 'Succeeded', runFilterFailed: 'Failed', runFilterLabel: 'Filter runs',
      active: 'Active', showErrorDetails: 'Show error details', hideErrorDetails: 'Hide error details', errorDetailsLabel: 'Error details', expandError: 'Show full text', collapseError: 'Collapse',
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
      
      legend: 'Less → More', added: 'Added', addFailed: 'Add failed', toggleFailed: 'Action failed',
      runNow: 'Run now', running: 'Running…', pause: 'Pause', resume: 'Enable',
      trigger: 'Trigger', freqDaily: 'Daily', freqWeekly: 'Weekly', freqMonthly: 'Monthly', weekdays: 'Weekdays',
      dayOfMonth: 'Day', dayOfMonthLast: 'Last day',
      dayFirst: '1st', dayMidMonth: 'Mid-month', dayCustom: 'Custom', dayOfMonthItem: '{day}',
      dayWorkdays: 'Workdays', dayWeekend: 'Weekend', dayEvery: 'Every day', dayNone: 'None', defaultTag: 'default',
      monthDayLabel: '{day}', monthDayLabelStart: '{day} (month start)', monthDayLabelMid: '{day} (mid-month)',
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
      timeZone: 'Time zone', workspace: 'Workspace', mode: 'Mode', autoMode: 'Auto mode', notAdded: 'Not added', followDefault: 'Follow the default workspace',
      presetStandardName: 'Standard', presetPtcName: 'PTC', presetMinimalName: 'Minimal', presetCordisName: 'Creator',
      notifySectionOld: 'Notifications', notifyInApp: 'Write to the task inbox', notifyOnFailure: 'Push on failure or timeout',
      notifyOnSuccess: 'Push on success', notifyFeishu: 'Push to Feishu',
      notifyFeishuHint: 'The Feishu webhook is set in the plugin settings; this switch does nothing until it is.',
      autosaveHint: 'Edits save automatically', autosavePending: 'Pending…', autosaveSaved: 'Saved', autosaveFailed: 'Save failed', autosaveRetry: 'Retry',
      autosaving: 'Saving…',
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
      newTask: 'New task', newTaskTitle: 'New research task', newTaskDefaultTitle: 'My research task', newTaskHint: 'Create a scheduled task from scratch', titlePlaceholder: 'Name this task', instructionPlaceholder: 'e.g. Read today’s relevant-domain technical releases, industry moves and policy signals, then write a verifiable intelligence brief under Conclusion — Evidence — Risk.', autoMode: 'Auto mode', notifyHint: 'Writes to this profile’s task inbox only; no email or external message is sent.', creating: 'Creating…', titleRequired: 'Task title is required', instructionRequired: 'Task instruction is required', create: 'Create', createFailed: 'Create failed',
      forceRefresh: 'Force refresh',
      instructionField: 'Task instruction', descriptionField: 'Description',
      runningNow: 'Running', cancel: 'Cancel', reset: 'Reset',
      runHealth: 'Run health', recentIssues: 'Recent issues', nextRuns: 'Next runs', loadMore: 'Load more',
      tasksEmptyOrTemplate: 'or add one from a template below', lastRun: 'Last run', status: 'Status', today: 'Today', expandRail: 'Expand rail', collapseRail: 'Collapse rail', more: 'More actions', freqOnce: 'Once', newFromTemplate: 'From template', allTemplatesAdded: 'Every template is already added. Delete its task and the template returns here.', tasksFromTemplateOnly: 'Tasks come from templates; pick one below.', duplicate: 'Duplicate', deleteTask: 'Delete task', deleteTaskConfirm: 'Delete "{title}"? This cannot be undone.', sortBy: 'Sort', sortRecent: 'Recent', sortTitle: 'Title', sortStatus: 'Status', pickedCount: '{count} selected', clearPicked: 'Clear', bulkFailed: '{count}/{total} failed: {reason}', bannerScheduleUnavailable: 'The schedule service is unavailable; tasks and runs cannot be read', bannerRecentIssues: '{count} task(s) failed recently', dismissBanner: 'Dismiss', deliveryStarted: 'Delivery start', deliveryFinished: 'Delivery end', actionFailed: 'Action failed', 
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
    const cls = 'ddi-kind-icon ' + kind + (size ? ' ' + size : '');
    return h('span', { className: cls, 'aria-hidden': 'true' },
      h('svg', { viewBox: '0 0 22 22', fill: 'none', stroke: 'currentColor',
        'stroke-width': '1.7', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
        h('path', { d: KIND_GLYPHS[kind] })));
  }
