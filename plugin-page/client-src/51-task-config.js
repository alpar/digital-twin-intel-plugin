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
    // Monthly tasks fire on one day of the month; the cron expression is built
    // from this. 'last' means the final day, which a fixed 1..31 cannot express.
    const [dayOfMonth, setDayOfMonth] = React.useState(
      task.dayOfMonth === 'last' ? 'last' : (Number(task.dayOfMonth) >= 1 && Number(task.dayOfMonth) <= 31 ? Number(task.dayOfMonth) : 1));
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
      weekdays, dayOfMonth, runTimeout, idleTimeout, maxSteps, maxToolCalls,
    };

    const toggleDay = day => {
      setWeekdays(current => current.includes(day)
        ? (current.length === 1 ? current : current.filter(d => d !== day))
        : [...current, day].sort((a, b) => a - b));
    };

    const buildTiming = (state = latest.current) => {
      const { freq, time, timeZone, weekdays, dayOfMonth } = state;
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
      if (freq === 'monthly') {
        // The day-of-month is part of the rule, not a constant: 'last' has no
        // cron syntax, so the caller reads it back from the trigger instead.
        const dom = dayOfMonth === 'last' ? 'last' : Math.min(31, Math.max(1, Number(dayOfMonth) || 1));
        return { kind: 'cron', cron: { expression: clock.split(':')[1] + ' ' + clock.split(':')[0] + ' ' + (dom === 'last' ? '28' : dom) + ' * *', time_zone: zone } };
      }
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
        // Cron cannot express "last day of month", and a numeric 28 in the
        // expression is ambiguous. Send the real value alongside so the server
        // does not have to guess it back.
        ...(state.freq === 'monthly' ? { dayOfMonth: state.dayOfMonth } : {}),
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
            modeTitle(row.id, row.title))))));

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
          : null,
        freq === 'monthly'
          ? h('div', { className: 'ddi-field' },
              h('span', { className: 'ddi-field-label' }, t('dayOfMonth')),
              h('select', {
                className: 'ddi-select', value: String(dayOfMonth),
                onChange: event => { setDayOfMonth(event.target.value === 'last' ? 'last' : Number(event.target.value)); schedule(); },
              },
              monthDayOptions().map(opt => h('option', { key: opt.value, value: opt.value }, opt.label))))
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
