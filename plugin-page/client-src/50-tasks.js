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
