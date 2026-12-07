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
    const [mode, setMode] = React.useState(task.mode || 'dsh-dti-intel');
    const workspacesState = useEndpoint('/workspaces', 0);
    const modesState = useEndpoint('/modes', 0);
    const [weekdays, setWeekdays] = React.useState(
      Array.isArray(task.weekdays) && task.weekdays.length > 0 ? task.weekdays : [1]);
    // Push switches live on the task; the webhook itself is plugin config, so
    // this block never asks for a URL.
    const [notify, setNotify] = React.useState(() => ({
      inApp: task.notifications?.inApp !== false,
      onFailure: task.notifications?.onFailure !== false,
      onSuccess: task.notifications?.onSuccess !== false,
      feishu: task.notifications?.feishu !== false,
    }));
    const [notifyError, setNotifyError] = React.useState('');
    // A configured webhook is only worth trusting once it has answered.
    const [feishuState, setFeishuState] = React.useState('');
    const [feishuMessage, setFeishuMessage] = React.useState('');
    const testFeishu = async () => {
      setFeishuState('testing'); setFeishuMessage('');
      try {
        await postJson('/feishu/test', { taskId: task.id, dryRun: false });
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
      const inputs = fields.map(([label, value, setter]) => h('label', { className: 'ddi-field' },
        h('span', { className: 'ddi-field-label' }, label),
        h('input', { className: 'ddi-input', type: 'number', value,
          onChange: event => { setter(event.target.value); schedule(); } })));
      return h('details', { className: 'ddi-advanced' },
        h('summary', { className: 'ddi-field-label' }, t('advanced')),
        h('div', { className: 'ddi-limit-grid' }, inputs));
    };

    // Header row: title beside category. The description runs full width; the
    // instruction keeps the wide column and the execution controls sit in a card
    // on the right, matching the CapGen config pane.
    const titleField = h('label', { className: 'ddi-field' },
      h('span', { className: 'ddi-field-label' },
        t('taskTitle'),
        h('span', { className: 'ddi-count' }, String(title.length) + '/120')),
      h('input', { className: 'ddi-input', value: title, maxLength: 120,
        onChange: event => { setTitle(event.target.value); schedule(); } }),
      builtin ? h('span', { className: 'ddi-field-note' }, t('builtinNote')) : null);

    const categoryField = h('label', { className: 'ddi-field' },
      h('span', { className: 'ddi-field-label' }, t('categoryField')),
      builtin
        ? h('select', { className: 'ddi-select ddi-select-block', value: category, disabled: true },
            h('option', { value: category }, cats[category] || category))
        : h('select', { className: 'ddi-select ddi-select-block', value: category,
            onChange: event => { setCategory(event.target.value); schedule(); } },
            Object.keys(cats).map(key => h('option', { key, value: key }, cats[key]))));

    const descriptionField = h('label', { className: 'ddi-field' },
      h('span', { className: 'ddi-field-label' },
        t('taskDescription'),
        h('span', { className: 'ddi-count' }, String(description.length) + '/500')),
      h('textarea', { className: 'ddi-textarea ddi-textarea-sm', rows: 1, value: description,
        placeholder: t('descriptionPlaceholder'), maxLength: 500,
        onChange: event => { setDescription(event.target.value); schedule(); } }));

    const promptField = h('label', { className: 'ddi-field ddi-field-grow' },
      h('span', { className: 'ddi-field-label' }, t('taskPrompt')),
      h('textarea', { className: 'ddi-textarea', rows: 9, value: prompt,
        onChange: event => { setPrompt(event.target.value); schedule(); } }));

    // Workspace + mode card, then the trigger card: when and where it runs.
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
    const workspaceFields = h('div', { className: 'ddi-field-row' },
      h('label', { className: 'ddi-field' },
        h('span', { className: 'ddi-field-label' }, t('workspace')),
        h('select', {
          className: 'ddi-select ddi-select-block', value: workspace,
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
      h('label', { className: 'ddi-field' },
        h('span', { className: 'ddi-field-label' }, t('mode')),
        h('select', { className: 'ddi-select ddi-select-block', value: mode,
          onChange: event => { setMode(event.target.value); schedule(); } },
          modeOptions.map(row => h('option', { key: String(row.id), value: String(row.id) },
            row.title || String(row.id))))));

    const triggerCard = h('div', { className: 'ddi-form-card' },
      h('div', { className: 'ddi-field' },
        h('span', { className: 'ddi-field-label' }, t('trigger')),
        h('div', { className: 'ddi-trigger-cols' },
          h('label', { className: 'ddi-field' },
            h('span', { className: 'ddi-field-label' }, t('freqLabel')),
            h('select', { className: 'ddi-select', value: freq,
              onChange: event => { setFreq(event.target.value); schedule(); } },
              h('option', { value: 'daily' }, t('freqDaily')),
              h('option', { value: 'weekly' }, t('freqWeekly')),
              h('option', { value: 'monthly' }, t('freqMonthly')),
              h('option', { value: 'once' }, t('freqOnce')))),
          h('label', { className: 'ddi-field' },
            h('span', { className: 'ddi-field-label' }, t('timeLabel')),
            h('input', { className: 'ddi-input ddi-input-time', type: 'time', value: time,
              onChange: event => { setTime(event.target.value); schedule(); } })),
          h('label', { className: 'ddi-field' },
            h('span', { className: 'ddi-field-label' }, t('timeZone')),
            h('select', { className: 'ddi-select', value: timeZone,
              onChange: event => { setTimeZone(event.target.value); schedule() } },
              TIMEZONES.map(zone => h('option', { key: zone, value: zone }, zone))))),
        freq === 'weekly'
          ? h('div', { className: 'ddi-field' },
              h('span', { className: 'ddi-field-label' }, t('weekdays')),
              h('div', { className: 'ddi-days' }, WEEKDAYS.map(day => h('button', {
                key: day.value, type: 'button',
                className: 'ddi-day' + (weekdays.includes(day.value) ? ' ddi-day-on' : ''),
                onClick: () => { toggleDay(day.value); schedule(); },
              }, day.label))))
          : null));

    // Notification rows read as label-left, switch-right, one per line.
    const notifyRows = [['inApp', t('notifyInApp')], ['onFailure', t('notifyOnFailure')],
      ['onSuccess', t('notifyOnSuccess')], ['feishu', t('notifyFeishu')]].map(([key, label]) =>
      h('button', {
        key, type: 'button', role: 'switch', 'aria-checked': notify[key] ? 'true' : 'false',
        className: 'ddi-notify-row', onClick: () => toggleNotify(key),
      }, h('span', { className: 'ddi-notify-label' }, label),
         h('span', { className: 'ddi-switch-track' + (notify[key] ? ' ddi-switch-on' : '') },
           h('span', { className: 'ddi-switch-knob' }))));

    return h('div', { className: 'ddi-form' },
      h('div', { className: 'ddi-form-grid' },
        h('div', { className: 'ddi-form-headrow' }, titleField, categoryField),
        h('div', { className: 'ddi-form-span' }, descriptionField),
        h('div', { className: 'ddi-form-split' },
          promptField,
          h('div', { className: 'ddi-form-side' }, workspaceFields, triggerCard)),
        h('div', { className: 'ddi-form-span' }, renderLimits())),
      h('div', { className: 'ddi-form-section' },
        h('div', { className: 'ddi-section-label' }, t('notifySection')),
        notifyRows,
        notify.feishu ? h('div', { className: 'ddi-form-note' }, t('notifyFeishuHint')) : null,
        h('div', { className: 'ddi-form-actions' },
          h('button', { className: 'ddi-btn ddi-btn-sm', type: 'button',
            disabled: feishuState === 'testing',
            onClick: testFeishu }, feishuState === 'testing' ? t('testing') : t('testFeishu')),
          feishuState === 'ok' ? h('span', { className: 'ddi-form-ok' }, t('feishuOk')) : null,
          feishuState === 'fail' ? h('span', { className: 'ddi-action-error' }, feishuMessage) : null),
        notifyError ? h('span', { className: 'ddi-action-error' }, notifyError) : null),
      h('div', { className: 'ddi-form-foot' },
        h('span', { className: 'ddi-card-meta' }, t('autosaveHint')),
        saveState === 'pending' ? h('span', { className: 'ddi-card-meta' }, t('autosavePending')) : null,
        saveState === 'saved' ? h('span', { className: 'ddi-form-ok' }, t('autosaveSaved')) : null,
        saveState === 'invalid' ? h('span', { className: 'ddi-action-error' }, t('autosaveInvalid')) : null)
    );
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
    if (kind === 'monthly' || kind === 'cron') return '每月';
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
      const modeLabel = modeHit ? String(modeHit.title || modeHit.id) : (task.mode || t('autoMode'));
      const stateLabel = task.status === 'active' ? t('enabled') : task.status === 'ended' ? t('ended') : t('paused');
      const nextValue = task.status === 'active'
        ? (task.nextRunAt ? formatTime(task.nextRunAt) : t('notRunYet'))
        : (task.status === 'paused' ? t('paused') : t('noRunHint'));
      const last = lastResultStatus(task.lastDeliveryStatus || (task.lastDelivery ? task.lastDelivery.status : ''));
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
          { label: t('workspace'), value: task.workspaceTitle || task.workspace || t('followDefault') },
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
                h('span', { className: 'ddi-pill ' + (task.status === 'active' ? 'ddi-pill-ok' : task.status === 'ended' ? 'ddi-pill-err' : 'ddi-pill-warn') },
                  task.status === 'active' ? t('enabled') : task.status === 'ended' ? t('ended') : t('paused'))),
              task.description ? h('div', { className: 'ddi-detail-sub' }, task.description) : null)),
          h('div', { className: 'ddi-row-gap' },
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
        h('div', { className: 'ddi-card-meta' }, task.trigger || '')),
      h(SegmentedControl, { id: 'ddi-task-panes', value: pane, options: panes, label: t('overview'), disabled: false, className: 'ddi-segmented', onChange: setPane }),
      body);
  }