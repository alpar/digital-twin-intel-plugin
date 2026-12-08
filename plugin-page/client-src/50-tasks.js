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
    return h('span', { className: 'ddi-menu-icon', 'aria-hidden': 'true' },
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
      className: 'ddi-menu-item' + (extraClass ? ' ' + extraClass : ''),
      onClick,
    }, h(MenuGlyph, { name: glyph }), h('span', null, label));
    const parts = [
      h('button', {
        className: 'ddi-menu-btn', type: 'button', title: t('more'),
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
        menuItems.push(h('div', { key: 'sep', className: 'ddi-menu-sep' }));
        menuItems.push(item('sync', t('syncTemplate'), () => act('sync')));
        menuItems.push(item('hibernate', t('hibernate'), () => act('hibernate')));
      } else {
        menuItems.push(h('div', { key: 'sep', className: 'ddi-menu-sep' }));
        menuItems.push(item('trash', t('deleteTask'), () => {
          if (typeof window !== 'undefined' && !window.confirm(t('deleteTaskConfirm', { title: task.title || task.id }))) return;
          act('delete', '…');
        }, 'ddi-menu-danger'));
      }
      parts.push(h('div', { className: 'ddi-menu', role: 'menu', onClick: event => event.stopPropagation() }, menuItems));
    }
    if (error) parts.push(h('span', { className: 'ddi-action-error' }, error));
    return h('div', { className: 'ddi-menu-wrap' }, parts);
  }

  /** One task row: the six columns the list needs, plus an inline action menu. */
  function TaskRow({ task, onOpen, picked, onPick, onRefresh }) {
    const statusLabel = task.status === 'active' ? t('enabled') : task.status === 'paused' ? t('paused') : t('ended');
    const pillClass = task.status === 'active' ? ' ddi-pill-ok' : task.status === 'ended' ? ' ddi-pill-err' : '';
    const open = () => onOpen(task);
    return h('div', { className: 'ddi-task-row' + (picked ? ' ddi-row-picked' : '') },
      h('input', {
        className: 'ddi-pick', type: 'checkbox', checked: picked === true,
        'aria-label': task.title || task.id,
        onChange: () => onPick && onPick(),
        onClick: event => event.stopPropagation(),
      }),
      h('div', { className: 'ddi-task-iconcell' }, h(KindIcon, { category: task.category })),
      h('div', { className: 'ddi-task-titleblock', role: 'button', tabIndex: 0, onClick: open,
        onKeyDown: event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); } } },
        h('div', { className: 'ddi-task-namerow' },
          h('span', { className: 'ddi-card-title' }, task.title || task.id),
          task.category ? h('span', { className: 'ddi-cat ddi-cat-' + String(task.category) },
            (COPY[locale()].categories || {})[task.category] || task.category) : null,
          task.origin === 'builtin' ? h('span', { className: 'ddi-tag' }, t('builtin')) : null),
        task.description ? h('div', { className: 'ddi-task-desc' }, task.description) : null),
      h('div', { className: 'ddi-task-sched' },
        h('div', { className: 'ddi-task-sched-trigger' }, task.trigger || '—'),
        task.timeZone ? h('div', { className: 'ddi-task-sched-zone' }, task.timeZone) : null),
      h('div', { className: 'ddi-task-next' },
        h('div', { className: 'ddi-task-next-at' }, task.nextRunAt ? formatTime(task.nextRunAt) : '—'),
        task.nextRunAt ? h('div', { className: 'ddi-task-next-rel' }, relativeDay(task.nextRunAt)) : null),
      h('div', { className: 'ddi-task-statuscell' },
        h('span', { className: 'ddi-pill' + pillClass }, statusLabel),
        h(TaskRowMenu, { task, onOpen, onRefresh })));
  }


  const WEEKDAYS = [
    { value: 1, label: '一' }, { value: 2, label: '二' }, { value: 3, label: '三' },
    { value: 4, label: '四' }, { value: 5, label: '五' }, { value: 6, label: '六' },
    { value: 7, label: '日' },
  ];
  // CapGen's list: the handful of zones a scheduled task realistically lands
  // on. The scheduler itself accepts any IANA zone, so a task already saved on
  // another zone keeps working — only the picker is short.
  const TIMEZONES = [
    'Asia/Shanghai', 'Asia/Hong_Kong', 'Asia/Tokyo', 'Asia/Singapore',
    'Europe/London', 'Europe/Paris', 'America/New_York', 'America/Los_Angeles', 'UTC',
  ];

  // A shipped preset publishes no name; the host resolves it from its locales
  // (see agent-preset-registry/display). The registry roster therefore hands us
  // the bare id, so without this table the picker would read "standard"
  // instead of "标准模式". Same four ids the host treats as built-in.
  const BUILT_IN_MODE_KEYS = {
    standard: 'presetStandardName', ptc: 'presetPtcName',
    minimal: 'presetMinimalName', cordis: 'presetCordisName',
  };
  /** Localized label for a mode id, falling back to the roster title or the id. */
  function modeTitle(id, fallback) {
    const key = BUILT_IN_MODE_KEYS[String(id)];
    return key ? t(key) : String(fallback || id || '');
  }

  // Every day a month can have; a task on the 30th still fires in February's
  // calendar as the 28th, which the scheduler already handles.
  const MONTH_DAYS = Array.from({ length: 31 }, (_, index) => index + 1);

  /**
   * Day-of-month label. 月初/月中 are day 1 and day 15 rather than separate
   * values — the trigger only stores a number or 'last' — so they are named on
   * those rows instead of being duplicated as same-value options.
   */
  function monthDayLabel(day) {
    const key = day === 1 ? 'monthDayLabelStart'
      : day === 15 ? 'monthDayLabelMid' : 'monthDayLabel';
    return t(key, { day });
  }

  /** Day choices: 'last' is its own value, so it leads; then 1..31 in order. */
  function monthDayOptions() {
    return [{ value: 'last', label: t('dayOfMonthLast') }]
      .concat(MONTH_DAYS.map(day => ({ value: String(day), label: monthDayLabel(day) })));
  }

  /** Schedule headline without the clock/zone: those live in the small hint. */
  function scheduleHeadline(task) {
    const kind = String(task && (task.kind || task.cadence) || 'daily');
    if (kind === 'weekly') {
      const days = Array.isArray(task.weekdays)
        ? task.weekdays.map(Number).filter(day => day >= 1 && day <= 7).sort((a, b) => a - b)
        : [];
      const labels = days.map(day => (WEEKDAYS.find(item => item.value === day) || {}).label || '')
        .filter(Boolean).join('、');
      return labels ? '每周' + labels : '每周';
    }
    if (kind === 'monthly' || kind === 'cron') {
      const dom = task.dayOfMonth;
      if (dom === 'last') return '每月月末';
      const day = Number(dom);
      return Number.isFinite(day) && day >= 1 && day <= 31 ? '每月 ' + day + ' 日' : '每月';
    }
    if (kind === 'once' || kind === 'at') return '单次';
    return '每天';
  }

  /** Last-run status word for the overview card, plus its run-status tone. */
  function lastResultStatus(status) {
    const raw = String(status || '').toLowerCase();
    const normalized = ['success', 'passed', 'ok', 'done'].includes(raw) ? 'succeeded'
      : ['error', 'errored'].includes(raw) ? 'failed'
        : ['timeout'].includes(raw) ? 'timed_out'
          : ['cancelled'].includes(raw) ? 'canceled' : raw;
    if (normalized === 'succeeded') return { value: t('success'), tone: 'ok' };
    if (['failed', 'timed_out', 'canceled', 'blocked_requires_user', 'unknown_after_restart'].includes(normalized)) {
      return { value: t('failed'), tone: 'err' };
    }
    if (!normalized) return { value: t('notRunYet'), tone: '' };
    return { value: (COPY[locale()].state || {})[normalized] || normalized, tone: '' };
  }

  /** CapGen-style overview: stat strip, recent runs, then execution environment. */
  function DetailOverview({ stats, runs, runsLabel, emptyRunsLabel, onOpenRuns, onOpenSession, onCancelRun, exec, tech }) {
    return h('div', { className: 'ddi-overview' },
      h('div', { className: 'ddi-stats' }, (stats || []).map((item, index) =>
        h(Stat, { key: String(index), label: item.label, value: item.value, hint: item.hint, tone: item.tone, size: item.size }))),
      h('div', { className: 'ddi-panel' },
        h('div', { className: 'ddi-panel-head' },
          h('div', { className: 'ddi-panel-title' }, runsLabel),
          onOpenRuns ? h('button', { type: 'button', className: 'ddi-linkbtn', onClick: onOpenRuns }, t('fullRecord') + ' ›') : null),
        Array.isArray(runs) && runs.length > 0
          ? h('div', { className: 'ddi-page-body ddi-recent-runs' }, runs.map((run, index) =>
              h(RunRow, {
                key: String(run.runId || run.sessionId || index), run,
                onCancel: onCancelRun, onOpenSession: onOpenSession,
              })))
          : h('div', { className: 'ddi-panel-empty' }, emptyRunsLabel)),
      h('div', { className: 'ddi-panel' },
        h('div', { className: 'ddi-panel-title' }, t('execEnv')),
        h('div', { className: 'ddi-env-grid' }, (exec || []).map((item, index) =>
          h('div', { key: String(index), className: 'ddi-env-item' },
            h('div', { className: 'ddi-env-label' }, item.label),
            h('div', { className: 'ddi-env-value' }, item.value || '—')))),
        Array.isArray(tech) && tech.length > 0
          ? h('div', { className: 'ddi-tech-block' },
              h('div', { className: 'ddi-panel-divider' }),
              h('div', { className: 'ddi-panel-subtitle' }, t('techInfo')),
              tech.map((row, index) =>
                h('div', { key: String(index), className: 'ddi-kv' },
                  h('span', { className: 'ddi-k' }, row.label),
                  h('span', { className: 'ddi-v' }, row.value || '—'))))
          : null));
  }
  function TaskDetail({ task, onBack, version, onChanged, onOpenSession }) {
    const [pane, setPane] = React.useState('overview');
    const runsState = useEndpoint('/runs?taskId=' + encodeURIComponent(task.id), version);
    const noticesState = useEndpoint('/notices', version);
    const modesState = useEndpoint('/modes', 0);
    // A template carries no workspace of its own: it runs in the default one the
    // config card sets, so the overview has to name that workspace, not say
    // "follow the default" and leave it at that.
    const workspacesState = useEndpoint('/workspaces', 0);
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
        const tone = level => (level === 'error' ? ' ddi-pill-err' : level === 'warn' ? ' ddi-pill-warn' : '');
        return h('div', { className: 'ddi-detail-pane' }, mine.map((item, index) =>
          h('div', { key: String(index), className: 'ddi-notice-row' },
            h('span', { className: 'ddi-pill' + tone(item.level) }, item.level),
            h('span', { className: 'ddi-notice-title' }, item.title),
            h('span', { className: 'ddi-card-meta' }, item.detail))));
      });
    } else if (pane === 'runs') {
      body = h(StateBlock, { state: runsState, onRetry: () => location.reload(), skeleton: h(DetailSkeleton) }, data => {
        const runs = Array.isArray(data.runs) ? data.runs : [];
        if (runs.length === 0) return h(Empty, { title: t('noRunRecord') });
        return h('div', { className: 'ddi-run-flat' }, runs.map((run, index) =>
          h(RunRow, {
            key: String(run.runId || run.sessionId || index), run,
            onCancel: onChanged, onOpenSession: onOpenSession,
          })));
      });
    } else {
      const runs = runsState.data && Array.isArray(runsState.data.runs) ? runsState.data.runs : [];
      const catLabel = (COPY[locale()].categories || {})[task.category] || task.category || '—';
      const originLabel = task.origin === 'builtin' ? t('originBuiltin') : (task.origin === 'custom' ? t('originCustom') : '—');
      const modeHit = (modesState.data && Array.isArray(modesState.data.modes) ? modesState.data.modes : []).find(item => String(item.id) === String(task.mode));
      const modeLabel = task.mode ? modeTitle(task.mode, modeHit && (modeHit.title || modeHit.id)) : t('autoMode');
      const workspaceRows = workspacesState.data && Array.isArray(workspacesState.data.workspaces) ? workspacesState.data.workspaces : [];
      const defaultWorkspaceId = workspacesState.data && typeof workspacesState.data.defaultWorkspace === 'string'
        ? workspacesState.data.defaultWorkspace : '';
      const defaultWorkspace = defaultWorkspaceId
        ? workspaceRows.find(row => String(row.id) === defaultWorkspaceId) : undefined;
      const workspaceLabel = task.workspaceTitle || task.workspace
        || (defaultWorkspace
          ? String(defaultWorkspace.title || defaultWorkspace.path || defaultWorkspaceId) + '（' + t('defaultTag') + '）'
          : t('followDefault'));
      const dormant = task.state === 'dormant';
      const stateLabel = dormant ? t('notAdded') : (task.status === 'active' ? t('enabled') : task.status === 'ended' ? t('ended') : t('paused'));
      const nextValue = dormant ? t('noRunHint') : task.status === 'active'
        ? (task.nextRunAt ? formatTime(task.nextRunAt) : t('notRunYet'))
        : (task.status === 'paused' ? t('paused') : t('noRunHint'));
      const last = dormant ? { value: t('notRunYet'), tone: '' } : lastResultStatus(task.lastDeliveryStatus || (task.lastDelivery ? task.lastDelivery.status : ''));
      body = h(DetailOverview, {
        stats: [
          { label: t('status'), value: stateLabel, hint: originLabel, size: 'sm' },
          { label: t('nextRun'), value: nextValue, hint: task.status === 'active' ? '' : t('noAutoRun'), size: 'sm' },
          { label: t('lastResult'), value: last.value, tone: last.tone, hint: task.lastDelivery ? formatTime(task.lastDelivery.deliveredAt) : t('resultAfterRun'), size: 'sm' },
          { label: t('schedule'), value: scheduleHeadline(task), hint: [task.time, task.timeZone].filter(Boolean).join(' · '), size: 'sm' },
        ],
        runs: runs.slice(0, 3),
        runsLabel: t('recentRuns', { count: 3 }),
        emptyRunsLabel: t('noRunRecord'),
        onOpenRuns: () => setPane('runs'),
        onOpenSession: onOpenSession,
        onCancelRun: onChanged,
        exec: [
          { label: t('runMode'), value: modeLabel },
          { label: t('workspace'), value: workspaceLabel },
          { label: t('category'), value: catLabel },
        ],
        tech: [
          { label: t('taskId'), value: task.id },
          { label: t('origin'), value: originLabel },
          task.sourceBuiltinId ? { label: t('templateId'), value: task.sourceBuiltinId } : null,
          { label: t('createdAtLabel'), value: task.createdAt ? formatTime(task.createdAt) : '' },
          { label: t('updatedAtLabel'), value: task.updatedAt ? formatTime(task.updatedAt) : '' },
        ].filter(Boolean),
      });
    }
    return h('div', { className: 'ddi-detail' },
      h('div', null, h('button', { className: 'ddi-btn', type: 'button', onClick: onBack }, '← ' + t('back'))),
      h('div', { className: 'ddi-detail-head' },
        h('div', { className: 'ddi-detail-titlerow' },
          h('div', { className: 'ddi-detail-identity' },
            h(KindIcon, { category: task.category, size: 'lg' }),
            h('div', { className: 'ddi-detail-heading' },
              h('div', { className: 'ddi-detail-namerow' },
                h('h2', { className: 'ddi-detail-title' }, task.title || task.id),
                h('span', { className: 'ddi-pill ' + (task.state === 'dormant' ? 'ddi-pill-warn' : task.status === 'active' ? 'ddi-pill-ok' : task.status === 'ended' ? 'ddi-pill-err' : 'ddi-pill-warn') },
                  task.state === 'dormant' ? t('notAdded') : task.status === 'active' ? t('enabled') : task.status === 'ended' ? t('ended') : t('paused'))),
              task.description ? h('div', { className: 'ddi-detail-sub' }, task.description) : null)),
          h('div', { className: 'ddi-row-gap' },
            task.state === 'dormant'
              ? h(ActionButton, { label: t('addTemplate'), primary: true, busyLabel: '…',
                  onClick: async () => {
                    // Goes through the template route so the server renders the
                    // template body into the run context; the resolved fields
                    // ride along so edits made while dormant survive.
                    await postJson('/task/from-template', {
                      templateId: task.sourceBuiltinId || task.id,
                      title: task.title,
                      description: task.description,
                      instruction: task.instruction,
                      category: task.category,
                    });
                    onBack && onBack();
                    onChanged && onChanged();
                  } })
              : null,
            task.state !== 'dormant' && h(ActionButton, { label: t('runNow'), primary: true, busyLabel: t('running'),
              onClick: async () => { await postJson('/task/action', { id: task.id, action: 'run' }); onChanged && onChanged(); } }),
            task.state !== 'dormant' && h(ActionButton, { label: task.status === 'active' ? t('pause') : t('resume'),
              onClick: async () => { await postJson('/task/action', { id: task.id, action: task.status === 'active' ? 'pause' : 'resume' }); onChanged && onChanged(); } }),
            task.state !== 'dormant' && task.origin === 'builtin'
              ? h(ActionButton, { label: t('copyMine'),
                  onClick: async () => { await postJson('/task/copy', { id: task.id }); onBack && onBack(); onChanged && onChanged(); } })
              : null,
            task.state !== 'dormant' && task.origin === 'builtin'
              ? h(ActionButton, { label: t('hibernate'),
                  onClick: async () => { await postJson('/task/hibernate', { id: task.id }); onBack && onBack(); onChanged && onChanged(); } })
              : null,
            // Deleting is the only destructive action here, and builtins are
            // not deletable: they hibernate back into the template catalog.
            task.state === 'dormant' || task.origin === 'builtin' ? null : h(ActionButton, { label: t('delete'), busyLabel: t('deleting'),
              onClick: async () => {
                if (typeof window !== 'undefined' && !window.confirm(t('deleteConfirm', { title: task.title || task.id }))) return;
                await postJson('/task/action', { id: task.id, action: 'delete' });
                onBack && onBack();
                onChanged && onChanged();
              } }))),
        h('div', { className: 'ddi-card-meta' }, task.trigger || '')),
      h(SegmentedControl, { id: 'ddi-task-panes', value: pane, options: panes, label: t('overview'), disabled: false, className: 'ddi-segmented', onChange: setPane }),
      body);
  }