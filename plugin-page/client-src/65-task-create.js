  /**
   * Templates are a section under the task list, not its own tab: CapGen puts
   * them there because adding a template is the main way a task gets created.
   * Rendered as a grid of cards so a two-line summary does not get truncated
   * into a single row.
   */
  /** Create a custom task from scratch, mirroring CapGen's NewTaskModal. */
  function NewTaskModal({ open, onClose, onCreated }) {
    const cats = COPY[locale()].categories || {};
    const workspacesState = useEndpoint('/workspaces', 0);
    const modesState = useEndpoint('/modes', 0);
    const [title, setTitle] = React.useState('');
    const [description, setDescription] = React.useState('');
    const [instruction, setInstruction] = React.useState('');
    const [freq, setFreq] = React.useState('daily');
    const [time, setTime] = React.useState('09:00');
    const [timeZone, setTimeZone] = React.useState('Asia/Shanghai');
    const [weekdays, setWeekdays] = React.useState([1]);
    const [dayOfMonth, setDayOfMonth] = React.useState(1);
    const [workspace, setWorkspace] = React.useState('');
    const [workspaceTitle, setWorkspaceTitle] = React.useState('');
    // Mirrors the config page: the dialog opens on the configured default
    // workspace, but an untouched prefill still creates a "follow default" task.
    const workspacePrefilled = React.useRef(false);
    const workspaceTouched = React.useRef(false);
    const [mode, setMode] = React.useState('dsh-dti-intel');
    const [category, setCategory] = React.useState('research');
    const [limits, setLimits] = React.useState({
      runTimeoutMinutes: 60, idleTimeoutMinutes: 5, maxSteps: 300, maxToolCalls: 1200,
    });
    // Same four switches the config page owns; they are independent there, so
    // they stay independent here.
    const [notify, setNotify] = React.useState({ inApp: true, onFailure: true, onSuccess: true, feishu: true });
    const [busy, setBusy] = React.useState(false);
    const [error, setError] = React.useState('');
    // Field errors only surface after the field is blurred or the user submits,
    // so a fresh dialog does not open covered in red.
    const [touched, setTouched] = React.useState({});

    React.useEffect(() => {
      if (!open) return;
      setTitle(t('newTaskDefaultTitle'));
      setDescription('');
      setInstruction('');
      setFreq('daily');
      setTime('09:00');
      setTimeZone('Asia/Shanghai');
      setWeekdays([1]);
      setDayOfMonth(1);
      setWorkspace('');
      setWorkspaceTitle('');
      workspacePrefilled.current = false;
      workspaceTouched.current = false;
      setMode('dsh-dti-intel');
      setCategory('research');
      setLimits({ runTimeoutMinutes: 60, idleTimeoutMinutes: 5, maxSteps: 300, maxToolCalls: 1200 });
      setNotify({ inApp: true, onFailure: true, onSuccess: true, feishu: true });
      setBusy(false);
      setError('');
      setTouched({});
    }, [open]);

    React.useEffect(() => {
      if (!open || workspacePrefilled.current) return;
      const data = workspacesState.data;
      if (!data) return;
      workspacePrefilled.current = true;
      if (workspaceTouched.current || workspace) return;
      const defaultId = typeof data.defaultWorkspace === 'string' ? data.defaultWorkspace : '';
      if (!defaultId) return;
      const rows = Array.isArray(data.workspaces) ? data.workspaces : [];
      const hit = rows.find(row => String(row.id) === defaultId);
      setWorkspace(defaultId);
      setWorkspaceTitle(hit ? String(hit.title || hit.path || defaultId) : defaultId);
    }, [open, workspacesState.data, workspace]);

    if (!open) return null;

    const issues = {};
    if (title.trim().length === 0) issues.title = t('titleRequired');
    if (instruction.trim().length === 0) issues.instruction = t('instructionRequired');
    const errorFor = field => (touched[field] === true ? issues[field] : undefined);
    const touch = field => setTouched(current => (current[field] === true ? current : { ...current, [field]: true }));

    const create = async () => {
      if (Object.keys(issues).length > 0) { setTouched({ title: true, instruction: true }); return; }
      setBusy(true); setError('');
      try {
        const created = await postJson('/task/create', {
          title: title.trim(),
          description: description.trim(),
          instruction: instruction.trim(),
          category,
          mode,
          // An untouched prefill keeps the task on "follow the default workspace".
          workspace: workspaceTouched.current ? workspace : '',
          workspaceTitle: workspaceTouched.current ? workspaceTitle : '',
          limits,
          trigger: {
            cadence: freq,
            time,
            timeZone,
            ...(freq === 'weekly' ? { weekdays } : {}),
            ...(freq === 'monthly' ? { dayOfMonth } : {}),
          },
          notifications: notify,
        });
        onCreated && onCreated(created.task || created.result || null);
      } catch (failure) {
        setError(failure.message || t('createFailed'));
      } finally { setBusy(false); }
    };

    const patchTrigger = partial => {
      if (partial.freq !== undefined) setFreq(partial.freq);
      if (partial.time !== undefined) setTime(partial.time);
      if (partial.timeZone !== undefined) setTimeZone(partial.timeZone);
      if (partial.weekdays !== undefined) setWeekdays(partial.weekdays);
      if (partial.dayOfMonth !== undefined) setDayOfMonth(partial.dayOfMonth);
    };

    const workspaceRows = workspacesState.data && Array.isArray(workspacesState.data.workspaces)
      ? workspacesState.data.workspaces : [];
    const defaultWorkspaceId = workspacesState.data && typeof workspacesState.data.defaultWorkspace === 'string'
      ? workspacesState.data.defaultWorkspace : '';
    const modeRows = modesState.data && Array.isArray(modesState.data.modes) ? modesState.data.modes : [];
    // Same fallback the config page uses: never render a blank select when the
    // stored mode is missing from the roster.
    const modeOptions = modeRows.slice();
    if (mode && !modeOptions.some(row => String(row.id) === String(mode))) modeOptions.push({ id: mode, title: mode });
    const workspaceOptionLabel = row => {
      const text = row.title || row.path || String(row.id);
      return String(row.id) === defaultWorkspaceId ? text + '（' + t('defaultTag') + '）' : text;
    };

    const field = (label, node, note) => h('label', { className: 'dti-field' },
      h('span', { className: 'dti-field-label' }, label, note ? h('span', { className: 'dti-count' }, note) : null),
      node);

    const limitFields = [
      ['runTimeoutMinutes', t('runTimeout')], ['idleTimeoutMinutes', t('idleTimeout')],
      ['maxSteps', t('maxSteps')], ['maxToolCalls', t('maxToolCalls')],
    ].map(([key, label]) => h('label', { key, className: 'dti-field' },
      h('span', { className: 'dti-field-label' }, label),
      h('input', {
        className: 'dti-input', type: 'number', value: limits[key],
        onChange: event => setLimits(current => ({ ...current, [key]: Number(event.target.value) })),
      })));

    const titleError = errorFor('title');
    const instructionError = errorFor('instruction');

    return h('div', {
      className: 'dti-modal-backdrop',
      onMouseDown: event => { if (!busy && event.target === event.currentTarget) onClose(); },
    },
    h('div', { className: 'dti-modal dti-modal-new', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('newTaskTitle') },
      h('div', { className: 'dti-modal-head' },
        h('h2', { className: 'dti-detail-title' }, t('newTaskTitle')),
        h(UiButton, { className: 'dti-btn dti-btn-sm', type: 'button', onClick: onClose, 'aria-label': t('cancel') }, '×')),
      h('div', { className: 'dti-modal-headline', 'data-invalid': titleError ? 'true' : undefined },
        h(KindIcon, { category, size: 'lg' }),
        h('input', {
          className: 'dti-input dti-modal-title', value: title, maxLength: 120,
          placeholder: t('titlePlaceholder'), 'aria-label': t('taskTitle'),
          'aria-invalid': titleError ? 'true' : undefined,
          onChange: event => setTitle(event.target.value),
          onBlur: () => touch('title'),
        })),
      titleError ? h('span', { className: 'dti-field-error', role: 'alert' }, titleError) : null,
      field(t('descriptionField'), h('input', {
        className: 'dti-input', value: description, maxLength: 500,
        placeholder: t('descriptionPlaceholder'),
        onChange: event => setDescription(event.target.value),
      }), String(description.length) + '/500'),
      h('div', { className: 'dti-modal-section' },
        h('span', { className: 'dti-field-label' }, t('trigger')),
        h(TriggerEditor, { freq, time, timeZone, weekdays, dayOfMonth, patch: patchTrigger, disabled: busy })),
      h('div', { className: 'dti-modal-section' },
        h('span', { className: 'dti-field-label' }, t('instructionField')),
        h('textarea', {
          className: 'dti-textarea', rows: 8, value: instruction,
          placeholder: t('instructionPlaceholder'),
          'aria-invalid': instructionError ? 'true' : undefined,
          onChange: event => setInstruction(event.target.value),
          onBlur: () => touch('instruction'),
        }),
        h('div', { className: 'dti-prompt-toolbar' },
          h('span', null, t('workspace')),
          h('select', {
            className: 'dti-select', value: workspace,
            onChange: event => {
              const hit = workspaceRows.find(row => String(row.id) === event.target.value);
              workspaceTouched.current = true;
              setWorkspace(event.target.value);
              setWorkspaceTitle(hit ? String(hit.title || hit.path || '') : '');
            },
          },
          h('option', { value: '' }, t('followDefault')),
          workspaceRows.map(row => h('option', { key: String(row.id), value: String(row.id) }, workspaceOptionLabel(row)))),
          h('span', null, t('categoryField')),
          h('select', { className: 'dti-select', value: category, onChange: event => setCategory(event.target.value) },
            Object.keys(cats).map(key => h('option', { key, value: key }, cats[key]))),
          h('span', null, t('mode')),
          h('select', { className: 'dti-select', value: mode, onChange: event => setMode(event.target.value) },
            modeOptions.map(row => h('option', { key: String(row.id), value: String(row.id) },
              modeTitle(row.id, row.title))))),
        instructionError ? h('span', { className: 'dti-field-error', role: 'alert' }, instructionError) : null),
      h('details', { className: 'dti-advanced' },
        h('summary', { className: 'dti-field-label' }, t('advanced')),
        h('div', { className: 'dti-limit-grid' }, limitFields),
        h('p', { className: 'dti-empty-hint' }, t('tasksHint'))),
      h('div', { className: 'dti-modal-section' },
        h('span', { className: 'dti-field-label' }, t('notifySection')),
        [['inApp', t('notifyInApp')], ['onFailure', t('notifyOnFailure')],
          ['onSuccess', t('notifyOnSuccess')], ['feishu', t('notifyFeishu')]].map(([key, label]) =>
          h('div', { key, className: 'dti-notify-row' },
            h('span', { className: 'dti-notify-label' }, label),
            h(Switch, {
              checked: notify[key] === true,
              onChange: value => setNotify(current => ({ ...current, [key]: value })),
              label,
            }))),
        h('p', { className: 'dti-empty-hint' }, t('notifyHint'))),
      error ? h('div', { className: 'dti-action-error', role: 'alert' }, error) : null,
      h('div', { className: 'dti-modal-actions' },
        h(UiButton, { className: 'dti-btn', type: 'button', onClick: onClose, disabled: busy }, t('cancel')),
        h(UiButton, { className: 'dti-btn dti-btn-primary', type: 'button', onClick: create, disabled: busy },
          busy ? t('creating') : t('create')))));
  }

  // The catalog is the dormant slice of the task table, so a card is just a
  // task row. Opening it goes to the shared detail view.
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
                h(KindIcon, { category: taskCategory(tpl), size: 'sm' }),
                h('span', { className: 'dti-tpl-title' }, tpl.title),
                // Same category chip the task row draws: one value drives both
                // the tile colour and the label, so a template never reads as
                // "daily" just because the row carries no cadence field.
                h('span', { className: 'dti-cat dti-cat-' + taskCategory(tpl) },
                  (COPY[locale()].categories || {})[taskCategory(tpl)] || taskCategory(tpl))),
              h('div', { className: 'dti-tpl-summary' }, tpl.description || '—')),
            h('div', { className: 'dti-tpl-foot' },
              h('span', { className: 'dti-card-meta' }, [tpl.origin === 'builtin' ? t('builtin') : t('manual'), scheduleLine(tpl)].filter(Boolean).join(' · ')),
              h(UiButton, {
                className: 'dti-btn dti-btn-primary dti-btn-sm', type: 'button',
                onClick: () => onOpen && onOpen(tpl),
              }, '+ ' + t('addTemplate')))))));
  }