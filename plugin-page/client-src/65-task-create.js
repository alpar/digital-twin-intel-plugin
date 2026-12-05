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
