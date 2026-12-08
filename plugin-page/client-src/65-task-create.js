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
    const [dayOfMonth, setDayOfMonth] = React.useState(1);
    const [category, setCategory] = React.useState('research');
    const [notify, setNotify] = React.useState({ inApp: true, onFailure: true, onSuccess: true });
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
      setDayOfMonth(1);
      setCategory('research');
      setNotify({ inApp: true, onFailure: true, onSuccess: true });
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
            ...(freq === 'monthly' ? { dayOfMonth } : {}),
          },
          notifications: notify,
        });
        onCreated && onCreated(created.task || created.result || null);
      } catch (failure) {
        setError(failure.message || t('createFailed'));
      } finally { setBusy(false); }
    };

    const field = (label, node) => h('label', { className: 'ddi-field' },
      h('span', { className: 'ddi-field-label' }, label), node);

    return h('div', {
      className: 'ddi-modal-backdrop',
      onMouseDown: event => { if (!busy && event.target === event.currentTarget) onClose(); },
    },
    h('div', { className: 'ddi-modal ddi-modal-new', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('newTaskTitle') },
      h('div', { className: 'ddi-modal-head' },
        h('h2', { className: 'ddi-detail-title' }, t('newTaskTitle')),
        h('button', { className: 'ddi-btn ddi-btn-sm', type: 'button', onClick: onClose, 'aria-label': t('cancel') }, '×')),
      h('div', { className: 'ddi-modal-headline' },
        h(KindIcon, { category, size: 'lg' }),
        h('input', {
          className: 'ddi-input ddi-modal-title', value: title, maxLength: 120,
          placeholder: t('titlePlaceholder'), 'aria-label': t('taskTitle'),
          onChange: event => setTitle(event.target.value),
        })),
      field(t('descriptionField'), h('input', {
        className: 'ddi-input', value: description, maxLength: 100,
        placeholder: t('descriptionPlaceholder'),
        onChange: event => setDescription(event.target.value),
      })),
      h('div', { className: 'ddi-modal-section' },
        h('span', { className: 'ddi-field-label' }, t('trigger')),
        h('div', { className: 'ddi-form-row2' },
          h('select', { className: 'ddi-select', value: freq, onChange: event => setFreq(event.target.value) },
            h('option', { value: 'daily' }, t('freqDaily')),
            h('option', { value: 'weekly' }, t('freqWeekly')),
            h('option', { value: 'monthly' }, t('freqMonthly'))),
          h('input', { className: 'ddi-input ddi-input-time', type: 'time', value: time, onChange: event => setTime(event.target.value) }),
          h('span', { className: 'ddi-static ddi-static-control' }, 'Asia/Shanghai')),
        freq === 'weekly'
          ? h('div', { className: 'ddi-days' }, WEEKDAYS.map(day => h('button', {
              key: day.value, type: 'button',
              className: 'ddi-day' + (weekdays.includes(day.value) ? ' ddi-day-on' : ''),
              onClick: () => toggleDay(day.value),
            }, day.label)))
          : null,
        freq === 'monthly'
          ? h('div', { className: 'ddi-field ddi-modal-inlinefield' },
              h('span', { className: 'ddi-field-label' }, t('dayOfMonth')),
              h('select', {
                className: 'ddi-select', value: String(dayOfMonth),
                onChange: event => setDayOfMonth(event.target.value === 'last' ? 'last' : Number(event.target.value)),
              },
              monthDayOptions().map(opt => h('option', { key: opt.value, value: opt.value }, opt.label))))
          : null),
      h('div', { className: 'ddi-modal-section' },
        h('span', { className: 'ddi-field-label' }, t('instructionField')),
        h('textarea', {
          className: 'ddi-textarea', rows: 7, value: instruction, maxLength: 1000,
          placeholder: t('instructionPlaceholder'),
          onChange: event => setInstruction(event.target.value),
        }),
        h('div', { className: 'ddi-prompt-toolbar' },
          h('span', null, t('workspace') + '：' + t('followDefault')),
          h('span', null, t('categoryField') + '：'),
          h('select', { className: 'ddi-select', value: category, onChange: event => setCategory(event.target.value) },
            Object.keys(cats).map(key => h('option', { key, value: key }, cats[key]))),
          h('span', { className: 'ddi-pill' }, '✦ ' + t('autoMode')))),
      h('details', { className: 'ddi-advanced' },
        h('summary', { className: 'ddi-field-label' }, t('advanced')),
        h('p', { className: 'ddi-empty-hint' }, t('tasksHint'))),
      h('div', { className: 'ddi-modal-section' },
        h('span', { className: 'ddi-field-label' }, t('notifySection')),
        [['inApp', t('notifyInApp')], ['onFailure', t('notifyOnFailure')], ['onSuccess', t('notifyOnSuccess')]].map(([key, label]) =>
          h('button', {
            key, type: 'button', role: 'switch', 'aria-checked': notify[key] ? 'true' : 'false',
            className: 'ddi-notify-row', onClick: () => setNotify(current => ({ ...current, [key]: !current[key] })),
          }, h('span', { className: 'ddi-notify-label' }, label),
             h('span', { className: 'ddi-switch-track' + (notify[key] ? ' ddi-switch-on' : '') },
               h('span', { className: 'ddi-switch-knob' })))),
        h('p', { className: 'ddi-empty-hint' }, t('notifyHint'))),
      error ? h('div', { className: 'ddi-action-error', role: 'alert' }, error) : null,
      h('div', { className: 'ddi-modal-actions' },
        h('button', { className: 'ddi-btn', type: 'button', onClick: onClose, disabled: busy }, t('cancel')),
        h('button', { className: 'ddi-btn ddi-btn-primary', type: 'button', onClick: create, disabled: busy },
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
    const [dayOfMonth, setDayOfMonth] = React.useState(
      template.dayOfMonth === 'last' ? 'last' : (Number(template.dayOfMonth) >= 1 ? Number(template.dayOfMonth) : 1));
    const [instruction, setInstruction] = React.useState(template.instruction || template.summary || '');
    const [workspace, setWorkspace] = React.useState('');
    const [workspaceTitle, setWorkspaceTitle] = React.useState('');
    const [mode, setMode] = React.useState('dsh-dti-intel');
    const workspacesState = useEndpoint('/workspaces', 0);
    const modesState = useEndpoint('/modes', 0);
    const [busy, setBusy] = React.useState(false);
    const [error, setError] = React.useState('');
    const [notify, setNotify] = React.useState({ inApp: true, onFailure: true, onSuccess: true });
    const [pane, setPane] = React.useState('overview');

    React.useEffect(() => {
      setTitle(template.title || '');
      setDescription(template.summary || template.description || '');
      setCategory(categoryOf());
      setFreq(template.cadence || 'daily');
      setTime(template.time || '08:00');
      setWeekdays(Array.isArray(template.weekdays) && template.weekdays.length > 0 ? template.weekdays : [1]);
      setDayOfMonth(template.dayOfMonth === 'last' ? 'last' : (Number(template.dayOfMonth) >= 1 ? Number(template.dayOfMonth) : 1));
      setInstruction(template.instruction || template.summary || '');
      setWorkspace('');
      setWorkspaceTitle('');
      setMode('dsh-dti-intel');
      setNotify({ inApp: true, onFailure: true, onSuccess: true });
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
    const modeHit = modeRows.find(item => String(item.id) === String(mode));
    const modeLabel = mode ? modeTitle(mode, modeHit && (modeHit.title || modeHit.id)) : t('autoMode');
    const defaultWorkspaceId = workspacesState.data ? String(workspacesState.data.defaultWorkspace || '') : '';
    const effectiveWorkspaceId = workspace || defaultWorkspaceId;
    const effectiveWorkspaceRow = workspaceRows.find(row => String(row.id) === String(effectiveWorkspaceId));
    const workspaceLabel = effectiveWorkspaceId
      ? (workspaceTitle || (effectiveWorkspaceRow && (effectiveWorkspaceRow.title || effectiveWorkspaceRow.path)) || effectiveWorkspaceId)
      : t('followDefault');
    if (mode && !modeOptions.some(row => String(row.id) === String(mode))) {
      modeOptions.push({ id: mode, title: mode });
    }

    // Default workspace comes from the plugin config; the default mode is the
    // plugin's own agent preset (DTi 情报站).
    React.useEffect(() => {
      const data = workspacesState.data;
      if (!data) return;
      const fallback = String(data.defaultWorkspace || '');
      if (!fallback || workspace) return;
      const row = (Array.isArray(data.workspaces) ? data.workspaces : []).find(item => String(item.id) === fallback);
      setWorkspace(fallback);
      setWorkspaceTitle(row ? (row.title || row.path || fallback) : '');
    }, [workspacesState.data, workspace]);
    React.useEffect(() => {
      const rows = modesState.data && Array.isArray(modesState.data.modes) ? modesState.data.modes : [];
      if (rows.length === 0) return;
      if (rows.some(item => String(item.id) === String(mode))) return;
      const preset = rows.find(item => String(item.title || item.name || '') === 'DTi 情报站');
      if (preset) setMode(String(preset.id));
    }, [modesState.data, mode]);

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
          notifications: notify,
          trigger: {
            cadence: freq,
            time,
            timeZone: template.timeZone || 'Asia/Shanghai',
            ...(freq === 'weekly' ? { weekdays } : {}),
            ...(freq === 'monthly' ? { dayOfMonth } : {}),
          },
        });
        onAdded && onAdded();
        onBack && onBack();
      } catch (failure) { setError(failure.message || String(failure)); }
      finally { setBusy(false); }
    };

    const field = (label, node) => h('label', { className: 'ddi-field' },
      h('span', { className: 'ddi-field-label' }, label), node);

    const workspaceSelect = h('select', {
      className: 'ddi-select ddi-select-block', value: workspace,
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
      className: 'ddi-select ddi-select-block', value: mode, onChange: event => setMode(event.target.value),
    }, modeOptions.map(row => h('option', { key: String(row.id), value: String(row.id) },
      row.title || String(row.id))));

    const catLabel = cats[template.category] || template.category || '—';
    const overview = h(DetailOverview, {
      stats: [
        { label: t('status'), value: t('notAdded'), hint: template.builtin ? t('builtin') : t('manual'), size: 'sm' },
        { label: t('nextRun'), value: t('noRunHint'), hint: t('noAutoRun'), size: 'sm' },
        { label: t('lastResult'), value: t('notRunYet'), hint: t('resultAfterRun'), size: 'sm' },
        { label: t('schedule'), value: scheduleHeadline({ kind: template.cadence || (template.timing ? template.timing.kind : 'daily'), weekdays: template.weekdays }), hint: [template.time, template.timeZone].filter(Boolean).join(' · '), size: 'sm' },
      ],
      runs: [],
      runsLabel: t('recentRuns', { count: 3 }),
      emptyRunsLabel: t('noRunRecord'),
      onOpenRuns: null,
      exec: [
        { label: t('runMode'), value: modeLabel },
        { label: t('workspace'), value: workspaceLabel },
        { label: t('category'), value: catLabel },
      ],
      tech: [
        { label: t('templateId'), value: template.id },
        { label: t('origin'), value: template.builtin ? t('originBuiltin') : t('originCustom') },
        { label: t('versionLabel'), value: template.version ? String(template.version) : '' },
        { label: t('createdAtLabel'), value: '' },
        { label: t('updatedAtLabel'), value: '' },
      ],
    });

    const titleField = h('label', { className: 'ddi-field' },
      h('span', { className: 'ddi-field-label' }, t('taskTitle')),
      h('input', { className: 'ddi-input', value: title, maxLength: 120,
        onChange: event => setTitle(event.target.value) }),
      template.builtin ? h('span', { className: 'ddi-field-note' }, t('builtinNote')) : null);
    const categoryField = field(t('categoryField'), h('select', {
      className: 'ddi-select ddi-select-block', value: category,
      onChange: event => setCategory(event.target.value),
    }, Object.keys(cats).map(key => h('option', { key, value: key }, cats[key]))));
    const descriptionField = field(t('descriptionField'), h('input', {
      className: 'ddi-input', value: description, maxLength: 100,
      placeholder: t('descriptionPlaceholder'),
      onChange: event => setDescription(event.target.value),
    }));
    const promptField = h('label', { className: 'ddi-field ddi-field-grow' },
      h('span', { className: 'ddi-field-label' }, t('instructionField')),
      h('textarea', {
        className: 'ddi-textarea', rows: 9, value: instruction, maxLength: 1000,
        placeholder: t('instructionPlaceholder'),
        onChange: event => setInstruction(event.target.value),
      }));
    const workspaceFields = h('div', { className: 'ddi-field-row' },
      field(t('workspace'), workspaceSelect),
      field(t('mode'), modeSelect));
    const triggerCard = h('div', { className: 'ddi-form-card' },
      h('div', { className: 'ddi-field' },
        h('span', { className: 'ddi-field-label' }, t('trigger')),
        h('div', { className: 'ddi-trigger-cols' },
          field(t('freqLabel'), h('select', {
            className: 'ddi-select', value: freq, onChange: event => setFreq(event.target.value),
          },
            h('option', { value: 'daily' }, t('freqDaily')),
            h('option', { value: 'weekly' }, t('freqWeekly')),
            h('option', { value: 'monthly' }, t('freqMonthly')))),
          field(t('timeLabel'), h('input', {
            className: 'ddi-input ddi-input-time', type: 'time', value: time,
            onChange: event => setTime(event.target.value),
          })),
          field(t('timeZone'), h('span', { className: 'ddi-static ddi-static-control' }, template.timeZone || 'Asia/Shanghai')))),
      freq === 'weekly'
        ? h('div', { className: 'ddi-field' },
            h('span', { className: 'ddi-field-label' }, t('weekdays')),
            h('div', { className: 'ddi-days' }, WEEKDAYS.map(day => h('button', {
              key: day.value, type: 'button',
              className: 'ddi-day' + (weekdays.includes(day.value) ? ' ddi-day-on' : ''),
              onClick: () => toggleDay(day.value),
            }, day.label))))
        : null,
      freq === 'monthly'
        ? h('div', { className: 'ddi-field' },
            h('span', { className: 'ddi-field-label' }, t('dayOfMonth')),
            h('select', {
              className: 'ddi-select', value: String(dayOfMonth),
              onChange: event => setDayOfMonth(event.target.value === 'last' ? 'last' : Number(event.target.value)),
            },
            monthDayOptions().map(opt => h('option', { key: opt.value, value: opt.value }, opt.label))))
        : null);
    const configForm = h('div', { className: 'ddi-form' },
      h('div', { className: 'ddi-form-grid' },
        h('div', { className: 'ddi-form-headrow' }, titleField, categoryField),
        h('div', { className: 'ddi-form-span' }, descriptionField),
        h('div', { className: 'ddi-form-split' },
          promptField,
          h('div', { className: 'ddi-form-side' }, workspaceFields, triggerCard)),
        h('div', { className: 'ddi-form-span' },
          h('details', { className: 'ddi-advanced' },
            h('summary', { className: 'ddi-field-label' }, t('advanced')),
            h('p', { className: 'ddi-empty-hint' }, t('templateLimitsNote'))))),
      h('div', { className: 'ddi-form-section' },
        h('div', { className: 'ddi-section-label' }, t('notifySection')),
        [['inApp', t('notifyInApp')], ['onFailure', t('notifyOnFailure')], ['onSuccess', t('notifyOnSuccess')]].map(([key, label]) =>
          h('button', {
            key, type: 'button', role: 'switch', 'aria-checked': notify[key] ? 'true' : 'false',
            className: 'ddi-notify-row', onClick: () => setNotify(current => ({ ...current, [key]: !current[key] })),
          }, h('span', { className: 'ddi-notify-label' }, label),
             h('span', { className: 'ddi-switch-track' + (notify[key] ? ' ddi-switch-on' : '') },
               h('span', { className: 'ddi-switch-knob' })))),
        h('p', { className: 'ddi-empty-hint' }, t('notifyHint'))));

    const head = h('div', { className: 'ddi-detail-head' },
      h('div', { className: 'ddi-detail-titlerow' },
        h('div', { className: 'ddi-detail-identity' },
          h(KindIcon, { category: categoryOf(), size: 'lg' }),
          h('div', { className: 'ddi-detail-heading' },
            h('div', { className: 'ddi-detail-namerow' },
              h('h2', { className: 'ddi-detail-title' }, template.title || template.id),
              h('span', { className: 'ddi-pill' }, template.builtin ? t('builtin') : t('manual'))),
            h('div', { className: 'ddi-detail-sub' }, template.summary || ''))),
        h('div', { className: 'ddi-row-gap' },
          h('button', { className: 'ddi-btn ddi-btn-primary', type: 'button', disabled: busy, onClick: add },
            busy ? '…' : '+ ' + t('addTemplate')))));

    const panes = [
      { value: 'overview', label: t('overview') },
      { value: 'config', label: t('config') },
    ];

    return h('div', { className: 'ddi-detail' },
      h('div', null, h('button', { className: 'ddi-btn', type: 'button', onClick: onBack }, '← ' + t('back'))),
      head,
      h(SegmentedControl, { id: 'ddi-template-panes', value: pane, options: panes, label: t('overview'), disabled: false, className: 'ddi-segmented', onChange: setPane }),
      pane === 'config' ? configForm : overview,
      error ? h('div', { className: 'ddi-action-error', role: 'alert' }, error) : null);
  }

  function TemplatesSection({ version, onRefresh, onOpen }) {
    const state = useEndpoint('/templates', version);
    if (state.status === 'error' && !state.data) return null;
    const templates = state.data && Array.isArray(state.data.templates) ? state.data.templates : [];
    return h('div', { className: 'ddi-tpl-section' },
      h('div', { className: 'ddi-section-label' }, t('sectionTemplates')),
      templates.length === 0
        // Every template is already in use: say so, otherwise the section looks
        // broken rather than finished.
        ? h('div', { className: 'ddi-empty-hint' }, state.data?.total > 0 ? t('allTemplatesAdded') : t('noTemplatesHint'))
        : h('div', { className: 'ddi-tpl-grid' }, templates.map(tpl => h('div', { key: tpl.id, className: 'ddi-tpl-card' },
            h('button', {
              className: 'ddi-tpl-main', type: 'button',
              onClick: () => onOpen && onOpen(tpl),
              'aria-label': tpl.title,
            },
              h('div', { className: 'ddi-tpl-head' },
                h(KindIcon, { category: tpl.category || tpl.cadence || 'daily', size: 'sm' }),
                h('span', { className: 'ddi-tpl-title' }, tpl.title),
                tpl.category ? h('span', { className: 'ddi-pill' }, tpl.category) : null),
              h('div', { className: 'ddi-tpl-summary' }, tpl.summary || '—')),
            h('div', { className: 'ddi-tpl-foot' },
              h('span', { className: 'ddi-card-meta' }, [tpl.builtin ? t('builtin') : t('manual'), tpl.trigger].filter(Boolean).join(' · ')),
              h('button', {
                className: 'ddi-btn ddi-btn-primary ddi-btn-sm', type: 'button',
                disabled: !tpl.timing,
                onClick: () => onOpen && onOpen(tpl),
              }, '+ ' + t('addTemplate')))))));
  }