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
