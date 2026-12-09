  function DdiDailyPage(props) {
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

    const [railCollapsed, setRailCollapsed] = usePersistedFlag('ddi.rail.collapsed', false);
    // Board time-range filter, lifted so the stats strip and the report list
    // share one window; the filter sits above the stats.
    const [reportDays, setReportDays] = React.useState('0');
    // The board's own signal: if the first report page is already cached, the
    // layout paints instantly; otherwise the whole board skeleton shows now.
    // Must match the paged list's cache key exactly, or the prewarm warms a
    // second copy and the board pays for two reads of the same first page.
    const boardState = useEndpoint('/reports?days=' + (reportDays || '0') + '&limit=20', version);
    const mountAtRef = React.useRef(0);
    if (!mountAtRef.current) mountAtRef.current = nowMs();
    const boardReadyRef = React.useRef(false);

    React.useEffect(() => {
      // First mount: click -> mount. The click may be the sidebar entry rather
      // than a tab, so fall back to the module boot as the clock start.
      const stamp = nowMs();
      const start = lastTabClickAt || pageBootAt;
      if (typeof window !== 'undefined') {
        window.__DDI_LAST_TIMING__ = {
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
      const previous = typeof window !== 'undefined' && window.__DDI_LAST_TIMING__ ? window.__DDI_LAST_TIMING__ : {};
      if (typeof window !== 'undefined') {
        window.__DDI_LAST_TIMING__ = {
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
    const onHeatmap = () => h('div', { id: 'ddi-anchor-heatmap', className: 'ddi-heat-full' },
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
    } else if (tab === 'tasks') body = h(TasksView, { version, onRefresh: () => setVersion(v => v + 1), onOpenSession: openSession });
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
      ? h('div', { className: 'ddi-filter-row ddi-board-filter' },
          h('button', { type: 'button', className: 'ddi-filter' + (reportDays === '7' ? ' ddi-filter-on' : ''), onClick: () => setReportDays('7') }, t('days7')),
          h('button', { type: 'button', className: 'ddi-filter' + (reportDays === '30' ? ' ddi-filter-on' : ''), onClick: () => setReportDays('30') }, t('days30')),
          h('button', { type: 'button', className: 'ddi-filter' + (reportDays === '0' ? ' ddi-filter-on' : ''), onClick: () => setReportDays('0') }, t('daysAll')),
          h(UiButton, { type: 'button', className: 'ddi-btn ddi-btn-sm ddi-force-refresh', onClick: forceReloadPage }, t('forceRefresh')))
      : null;
    // Filter sits directly on top of the stats, tighter than the page rhythm.
    const boardHead = showRail
      ? h('div', { className: 'ddi-board-head' }, boardFilterRow, statsRow)
      : null;

    const mainRow = showRail
      ? h('div', { className: 'ddi-split' },
          h('div', { className: 'ddi-split-main' }, body),
          h('div', { className: 'ddi-split-rail' },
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

    return h('div', { className: 'ddi-page ddi-root' },
      h('div', { className: 'ddi-page-head' },
        h('div', { className: 'ddi-page-titles' },
          h('h1', { className: 'ddi-page-title' }, t('title')),
          h('div', { className: 'ddi-page-sub' }, t('subtitle'))),
        h('div', { className: 'ddi-page-nav' },
          h(SegmentedControl, {
            id: 'ddi-page-tabs',
            value: tab,
            options,
            label: t('title'),
            disabled: false,
            className: 'ddi-segmented',
            onChange: next => { markTabClick(); setTab(next); setOpenDate(''); setPickedDay(''); },
          })),
        h('div', { className: 'ddi-page-actions' },
          h(UiButton, { className: 'ddi-btn ddi-btn-primary', type: 'button', onClick: openNewTask },
            '+ ' + t('newTask')))),
      h('div', { className: 'ddi-page-scroll' },
        h(PageBanners, { version, onRetry: () => setVersion(value => value + 1) }),
        showBoardSkeleton ? null : boardHead,
        renderedMainRow),
      h(NewTaskModal, {
        open: showNewTask,
        onClose: () => setShowNewTask(false),
        onCreated: () => { setShowNewTask(false); setTab('tasks'); setVersion(value => value + 1); },
      }));
  }

  const PAGE_LOCALE_NS = 'ddi.page';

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
    }, DdiPanelIcon));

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
    }, DdiDailyPage));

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

  exports.name = 'ddi-daily-page';
  exports.apply = apply;
  exports.inject = ['slots', 'locale'];
  exports.DdiDailyPage = DdiDailyPage;
  // Exported for the render harness: the detail view is a pure function of a
  // task, so it can be rendered without driving the list's state.
  exports.TaskDetail = TaskDetail;
  exports.TasksView = TasksView;
  exports.TaskConfigForm = TaskConfigForm;
  exports.DdiPanelIcon = DdiPanelIcon;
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
