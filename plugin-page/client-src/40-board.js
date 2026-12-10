  /** Timed-brief style relative time; falls back to the report date. */
  function briefTime(report) {
    const stamp = Date.parse(report && report.createdAt) || Date.parse(String(report && report.date || '') + 'T08:00:00')
    if (!Number.isFinite(stamp)) return t('dateAgo', { date: String(report && report.date || '') })
    const minutes = Math.max(0, Math.floor((Date.now() - stamp) / 60000))
    if (minutes < 1) return t('justNow')
    if (minutes < 60) return t('minutesAgo', { n: minutes })
    if (minutes < 1440) return t('hoursAgo', { n: Math.floor(minutes / 60) })
    if (minutes < 43200) return t('daysAgo', { n: Math.floor(minutes / 1440) })
    return t('dateAgo', { date: String(report && report.date || '') })
  }

  function ReportsTab({ version, days, onOpen, onGotoTasks }) {
    const activeDays = days || '0';
    const { state, loadMore, reload, loadingMore } = usePagedList('/reports' + '?days=' + activeDays, version, 'reports', 20);
    const today = new Date().toISOString().slice(0, 10);
    // The time-range filter lives above the stats strip in the page shell and is
    // shared with the counters, so this tab only lists the reports.
    const parts = [];
    if (state.status === 'loading') parts.push(h(ReportsSkeleton));
    else {
      if (state.status === 'error') {
        parts.push(h(ErrorBanner, { message: state.error, code: state.code, onRetry: reload }));
      }
      if (state.items.length === 0) {
        if (state.status !== 'error') {
          // Graded: no report yet means the user needs a task, not a blank list.
          parts.push(h('div', { className: 'dti-empty' },
            h('div', { className: 'dti-empty-icon' }, '◷'),
            h('div', { className: 'dti-empty-title' }, t('listEmpty')),
            h('div', { className: 'dti-empty-hint' }, t('listHint')),
            h('div', { className: 'dti-empty-actions' },
              h(UiButton, { className: 'dti-btn dti-btn-primary', type: 'button', onClick: () => onGotoTasks && onGotoTasks() },
                t('viewTasks') + ' →'))));
        }
      } else {
        // Timed-brief cards: icon + kind + schedule + relative time on top,
        // then the headline and a short digest from the report body. The whole
        // card is the click target, so mouse and keyboard share one affordance.
        // The kind label shares the task-category lexicon: report.category uses
        // the same keys (daily/weekly/monthly/research/…), and an unknown key
        // still falls back to the raw value instead of an empty chip.
        const kinds = (COPY[locale()] || COPY.zh).categories || {}
        const rows = state.items.map(report => {
          const category = report.category || 'daily'
          return h('button', {
            key: report.key || report.date,
            type: 'button',
            className: 'dti-brief-card' + (report.date === today ? ' dti-report-today' : ''),
            title: report.title || report.date,
            onClick: () => onOpen(report.key || report.date),
          },
            h('span', { className: 'dti-brief-top' },
              h(KindIcon, { category }),
              h('span', { className: 'dti-brief-kind' }, kinds[category] || category),
              h('span', { className: 'dti-cat' }, t('scheduled')),
              h('span', { className: 'dti-brief-spacer' }),
              h('span', { className: 'dti-brief-time' }, briefTime(report)),
              h('span', { className: 'dti-brief-open', 'aria-hidden': 'true' }, '↗')),
            h('span', { className: 'dti-brief-title' }, report.title || report.date),
            h('span', { className: 'dti-brief-summary' },
              report.summary || t('items', { count: report.items })));
        });
        parts.push(h('div', { className: 'dti-brief-list' }, ...rows));
        parts.push(h(Pager, { shown: state.items.length, total: state.total, hasMore: state.hasMore, onMore: loadMore, busy: loadingMore }));
      }
    }
    return h('div', { className: 'dti-reports-page' }, parts);
  }

  function ReportView({ date, onBack }) {
    // A dedicated detail page: fetch the report's HTML through the page's authed
    // channel and render it full-height (an iframe src navigation would 401).
    const [state, setState] = React.useState({ status: 'loading', html: '', error: '' });
    React.useEffect(() => {
      let alive = true;
      setState({ status: 'loading', html: '', error: '' });
      fetch(PAGE_ROUTE + '/report/html?date=' + encodeURIComponent(date), { headers: { accept: 'text/html' } })
        .then(r => (r.ok ? r.text() : Promise.reject(new Error('HTTP ' + r.status))))
        .then(text => { if (alive) setState({ status: 'ready', html: text, error: '' }); })
        .catch(err => { if (alive) setState({ status: 'error', html: '', error: err && err.message ? err.message : String(err) }); });
      return () => { alive = false; };
    }, [date]);
    const html = state.html;
    const error = state.error;
    const [openError, setOpenError] = React.useState('');
    // The desktop renderer drops a blob: popup and a tokenless http URL would
    // fail the host auth gate, so ask the host to open the report's rendered
    // .html file in the local browser. This is the only path that actually shows
    // the report instead of silently doing nothing.
    const openTab = async () => {
      setOpenError('');
      try {
        await postJson('/report/open', { date });
      } catch (err) {
        setOpenError(err && err.message ? err.message : String(err));
      }
    };
    return h('div', { className: 'dti-report-detail' },
      h('div', { className: 'dti-report-detail-bar' },
        h(UiButton, { className: 'dti-btn', type: 'button', onClick: onBack }, '← ' + t('back')),
        h('span', { className: 'dti-detail-spacer', 'aria-hidden': 'true' }),
        openError ? h('span', { className: 'dti-action-error' }, openError) : null,
        h(UiButton, { className: 'dti-btn dti-btn-sm', type: 'button', onClick: openTab, title: t('openHtml') }, t('openHtml'))),
      error
        ? h('div', { className: 'dti-error' }, h('div', { className: 'dti-error-text' }, t('loadFailed', { message: error })))
        : state.status === 'loading'
          ? h(ReportViewSkeleton)
          : h('iframe', { className: 'dti-report-frame dti-report-frame-page', srcDoc: html, title: date }));
  }

  function NoticesSection({ version, inRail }) {
    const state = useEndpoint('/notices', version);
    if (!state.data) return null;
    const notices = Array.isArray(state.data?.notices) ? state.data.notices : [];
    const shown = notices.slice(0, 4);
    const rest = notices.length - shown.length;
    const tone = level => (level === 'error' ? ' dti-pill-err' : level === 'warn' ? ' dti-pill-warn' : '');
    return h('div', { className: inRail ? 'dti-notices dti-notices-inrail' : 'dti-notices' },
      inRail ? null : h('div', { className: 'dti-section-label' }, t('notices')),
      shown.length === 0
        ? h('div', { className: 'dti-empty-hint' }, t('noticesEmpty'))
        : h('div', { className: 'dti-notice-list' }, shown.map((notice, index) => h('div', {
            key: notice.kind + '-' + index,
            className: 'dti-notice-row',
          },
            h(Pill, { className: 'dti-pill' + tone(notice.level) }, noticeLabel(notice)),
            h('span', { className: 'dti-notice-title' }, notice.title),
            h('span', { className: 'dti-card-meta' }, noticeText(notice))))),
      rest > 0 ? h('div', { className: 'dti-empty-hint' }, t('noticeMore', { count: rest })) : null);
  }
  /**
   * Runs per day for the trailing window. Intensity comes from the real count
   * of run records; a day with no record stays at level 0 and is never
   * interpolated.
   */
  function HeatmapSection({ version }) {
    // A full-year activity calendar modelled on CapGen's run-history panel: a
    // weekday gutter, a month row and a column-major week grid. Cells ride a
    // white-to-green ramp by daily volume; a failed day keeps that volume colour
    // and gains a red inset ring. Hovering a day shows a small stat tooltip;
    // cells are not clickable, matching CapGen.
    const state = useEndpoint('/heatmap?year=1', version);
    const cardRef = React.useRef(null);
    const [tip, setTip] = React.useState(null);
    if (!state.data) return null;
    const cells = Array.isArray(state.data?.cells) ? state.data.cells : [];
    if (cells.length === 0) return null;
    const summary = state.data?.summary || cells.reduce((acc, cell) => {
      acc.total += cell.total || 0; acc.success += cell.success || 0; acc.failed += cell.failed || 0;
      return acc;
    }, { total: 0, success: 0, failed: 0 });
    // Absolute levels, not a share of the peak: a single run must read as green.
    const level = total => (total <= 0 ? 0 : total === 1 ? 1 : total === 2 ? 2 : total <= 4 ? 3 : 4);
    // A failed day keeps its volume colour and gains the fail ring on top.
    const cellClass = cell => 'dti-heat-cell dti-heat-l' + level(cell.total)
      + (cell.failed > 0 ? ' dti-heat-fail' : '')
      + (cell.future && cell.total === 0 ? ' dti-heat-future' : '');
    const weekdayIndex = date => (new Date(date + 'T00:00:00').getDay() + 6) % 7;
    const pad = weekdayIndex(cells[0].date);
    const slots = [];
    for (let index = 0; index < pad; index += 1) slots.push(null);
    cells.forEach(cell => slots.push(cell));
    const weeks = Math.ceil(slots.length / 7);
    const firstDate = new Date(cells[0].date + 'T00:00:00');
    const startMonday = new Date(firstDate); startMonday.setDate(firstDate.getDate() - pad);
    const monthsShort = COPY[locale()].monthsShort || [];
    const firstCellMonth = firstDate.getMonth();
    const monthCells = [];
    let lastMonth = -1;
    let lastLabelWeek = -99;
    for (let week = 0; week < weeks; week += 1) {
      const day = new Date(startMonday); day.setDate(startMonday.getDate() + week * 7);
      const month = day.getMonth();
      const fresh = month !== lastMonth;
      if (fresh) lastMonth = month;
      const leadingPartial = week === 0 && month !== firstCellMonth;
      const roomy = week - lastLabelWeek >= 3;
      const show = fresh && !leadingPartial && roomy;
      if (show) lastLabelWeek = week;
      monthCells.push({ key: week, label: show ? (monthsShort[month] || String(month + 1)) : '' });
    }
    const weekdays = COPY[locale()].heatWeekdays || ['', '', '', '', '', '', ''];
    const rangeLabel = (() => {
      const start = cells[0].date, end = cells[cells.length - 1].date;
      const fmt = date => date.slice(0, 4) + '.' + date.slice(5, 7);
      return fmt(start) + ' – ' + fmt(end);
    })();
    // Tooltip text: a date line and a compact run/success/failure summary.
    const weekdayShort = COPY[locale()].weekdayShort || [];
    const two = n => String(n).padStart(2, '0');
    const tipDate = cell => {
      const d = new Date(cell.date + 'T00:00:00');
      const wd = weekdayShort[d.getDay()] || '';
      return locale() === 'zh'
        ? d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + wd
        : wd + ' ' + d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate());
    };
    const tipMeta = cell => {
      if (cell.future && cell.total === 0) return t('heatFuture');
      if (cell.total === 0) return t('heatNoRuns');
      const parts = [cell.total + ' ' + t('totalRuns')];
      if (cell.success > 0) parts.push(cell.success + ' ' + t('success'));
      if (cell.failed > 0) parts.push(cell.failed + ' ' + t('failed'));
      return parts.join(' · ');
    };
    const showTip = (cell, event) => {
      const card = cardRef.current;
      if (!card) return;
      const box = event.currentTarget.getBoundingClientRect();
      const base = card.getBoundingClientRect();
      const half = 110;
      const left = Math.min(Math.max(box.left - base.left + box.width / 2, half), Math.max(half, base.width - half));
      setTip({ cell, left, top: box.top - base.top - 7 });
    };
    const weeksStyle = { gridTemplateColumns: 'repeat(' + weeks + ', minmax(0, 1fr))' };
    const monthRow = [];
    monthCells.forEach(cell => {
      if (cell.label) monthRow.push(h('span', { key: 'm' + cell.key, className: 'dti-heat-month', style: { gridColumn: cell.key + 1 } }, cell.label));
    });
    const gutter = [];
    weekdays.forEach((label, index) => {
      if (label) gutter.push(h('span', { key: 'w' + index, className: 'dti-heat-weekday', style: { gridRow: index + 1 } }, label));
    });
    const gridCells = [];
    for (let week = 0; week < weeks; week += 1) {
      for (let day = 0; day < 7; day += 1) {
        const cell = slots[week * 7 + day];
        if (!cell) continue;
        gridCells.push(h('div', {
          key: cell.date,
          className: cellClass(cell),
          style: { gridColumn: week + 1, gridRow: day + 1 },
          onMouseEnter: event => showTip(cell, event),
          'aria-label': cell.date,
        }));
      }
    }
    const legend = [];
    if (summary.failed > 0) {
      legend.push(h('span', { key: 'fk', className: 'dti-heat-key' },
        h('span', { className: 'dti-heat-failbox' }), t('hasFailure')));
    }
    legend.push(h('span', { key: 'll', className: 'dti-heat-legendlabel' }, t('less')));
    [0, 1, 2, 3, 4].forEach(l => legend.push(h('span', { key: 'l' + l, className: 'dti-heat-sample dti-heat-l' + l })));
    legend.push(h('span', { key: 'lm', className: 'dti-heat-legendlabel' }, t('heatMore')));
    return h('div', { className: 'dti-heat', ref: cardRef },
      h('div', { className: 'dti-heat-head' },
        h('div', { className: 'dti-heat-headtit' },
          h('span', { className: 'dti-heat-title' }, t('heatmap')),
          h('span', { className: 'dti-heat-sub' }, t('heatmapYear', { year: (cells[0].date || '').slice(0, 4) }))),
        h('div', { className: 'dti-heat-stats' },
          h('span', { className: 'dti-heat-stat' },
            h('span', { className: 'dti-heat-dot dti-heat-dot-ok', 'aria-hidden': 'true' }),
            h('b', null, String(summary.success)), t('success')),
          h('span', { className: 'dti-heat-stat' },
            h('span', { className: 'dti-heat-dot dti-heat-dot-err', 'aria-hidden': 'true' }),
            h('b', null, String(summary.failed)), t('failed')),
          h('span', { className: 'dti-heat-stat dti-heat-stat-total' },
            h('b', null, String(summary.total)), t('totalRuns')))),
      h('div', { className: 'dti-heat-body' },
        h('div', { className: 'dti-heat-weekdays', 'aria-hidden': 'true' }, gutter),
        h('div', { className: 'dti-heat-scroll' },
          h('div', { className: 'dti-heat-canvas' },
            h('div', { className: 'dti-heat-months', style: weeksStyle, 'aria-hidden': 'true' }, monthRow),
            h('div', { className: 'dti-heat-grid', style: weeksStyle, role: 'img', 'aria-label': t('heatmap'), onMouseLeave: () => setTip(null) }, gridCells)))),
      h('div', { className: 'dti-heat-foot' },
        h('span', { className: 'dti-heat-range' }, rangeLabel),
        h('span', { className: 'dti-heat-legend' }, legend)),
      tip === null ? null : h('div', { className: 'dti-heat-tip', role: 'tooltip', style: { left: tip.left + 'px', top: tip.top + 'px' } },
        h('span', { className: 'dti-heat-tipdate' }, tipDate(tip.cell)),
        h('span', { className: 'dti-heat-tipmeta' }, tipMeta(tip.cell))));
  }


  /** Run health: per-state counts, the newest issues, and the next scheduled runs. */
  function RunHealthPanel({ health, inRail }) {
    // Hooks run before the guard so the hook order stays stable across renders.
    const rootRef = React.useRef(null);
    const [pop, setPop] = React.useState(null);
    // Clicking outside the pill or its card dismisses the card; so does Escape,
    // so a keyboard user is never trapped inside it.
    React.useEffect(() => {
      if (!pop) return undefined;
      const onDown = event => {
        const target = event.target;
        if (target && target.closest && (target.closest('.dti-issue-pop') || target.closest('.dti-issue-pill'))) return;
        setPop(null);
      };
      const onKey = event => { if (event.key === 'Escape') setPop(null); };
      // A fixed card would detach from its pill on scroll, so dismiss instead.
      const onReflow = () => setPop(null);
      document.addEventListener('mousedown', onDown);
      document.addEventListener('keydown', onKey);
      window.addEventListener('scroll', onReflow, true);
      window.addEventListener('resize', onReflow, true);
      return () => {
        document.removeEventListener('mousedown', onDown);
        document.removeEventListener('keydown', onKey);
        window.removeEventListener('scroll', onReflow, true);
        window.removeEventListener('resize', onReflow, true);
      };
    }, [pop]);
    if (!health || typeof health !== 'object') return null;
    const counts = health.counts && typeof health.counts === 'object' ? health.counts : {};
    const states = Object.keys(counts);
    const issues = Array.isArray(health.recentIssues) ? health.recentIssues : [];
    const nextRuns = Array.isArray(health.nextRuns) ? health.nextRuns : [];
    const labels = COPY[locale()].state || {};
    // Keep the card entirely OUTSIDE the rail: anchor its right edge to the
    // rail's left border (minus a gap) rather than the pill, so neither the card
    // nor its shadow can ever reach the failure pill. Inside the rail the pill
    // sits a padding right of the border, which only adds to the clearance.
    // The small pointer on the shell protrudes ~7px, so place the shell so its
    // right edge sits ~9px left of the pill: the pointer tip lands ~2px from the
    // pill edge, and the card body itself stays clear of the pill text. With no
    // room on the left, drop under the pill so it never covers it.
    const togglePop = (issue, index, event) => {
      if (event && event.stopPropagation) event.stopPropagation();
      if (pop && pop.index === index) { setPop(null); return; }
      const pillRect = event.currentTarget.getBoundingClientRect();
      const maxW = 380;
      const minW = 240;
      const tipGap = 9;      // shell right edge -> pill left
      const arrowDrop = 10;  // shell top above pill top, so the pointer centres on the pill
      const width = Math.min(maxW, Math.max(minW, window.innerWidth - 24));
      let left = pillRect.left - tipGap - width;
      let top;
      if (left < 8) {
        left = Math.max(8, Math.min(pillRect.left, window.innerWidth - width - 8));
        top = pillRect.bottom + 12;
      } else {
        top = Math.max(8, pillRect.top - arrowDrop);
      }
      setPop({ issue, index, left, top, width });
    };
    // Inside the right rail the section title lives in the rail head, so the
    // panel drops its own title and card chrome to avoid a nested box.
    const parts = inRail ? [] : [h('div', { className: 'dti-section-label' }, t('runHealth'))];
    parts.push(h('div', { className: 'dti-health-chips' }, states.map(key =>
      h('span', { key, className: 'dti-health-chip' },
        h('span', { className: 'dti-health-num' }, String(counts[key])),
        h('span', { className: 'dti-health-label' }, labels[key] || key)))));
    if (issues.length > 0) {
      parts.push(h('div', { className: 'dti-health-block' },
        h('div', { className: 'dti-health-title' }, t('recentIssues')),
        issues.map((issue, index) => h('div', { key: String(index), className: 'dti-health-row' },
          h('span', {
            className: 'dti-pill dti-pill-err dti-issue-pill',
            role: 'button',
            tabIndex: 0,
            'aria-expanded': pop && pop.index === index ? 'true' : 'false',
            title: t('recentIssues'),
            onClick: event => togglePop(issue, index, event),
            onKeyDown: event => {
              if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
                event.preventDefault();
                togglePop(issue, index, event);
              }
            },
          }, labels[issue.status] || issue.status),
          h('span', { className: 'dti-health-name' }, issue.title || issue.taskId || '—'),
          h('span', { className: 'dti-card-meta' }, formatTime(issue.startedAt))))));
    }
    if (nextRuns.length > 0) {
      parts.push(h('div', { className: 'dti-health-block' },
        h('div', { className: 'dti-health-title' }, t('nextRuns')),
        nextRuns.map((task, index) => h('div', { key: String(index), className: 'dti-health-row' },
          h('span', { className: 'dti-health-name' }, task.title || task.id),
          h('span', { className: 'dti-card-meta' }, formatTime(task.nextRunAt))))));
    }
    if (states.length === 0 && issues.length === 0) {
      parts.push(h('div', { className: 'dti-empty-hint' }, t('noRunRecord')));
    }
    if (pop) {
      const issue = pop.issue || {};
      const errs = Array.isArray(issue.errors) ? issue.errors : [];
      parts.push(h('div', {
        className: 'dti-issue-pop',
        role: 'dialog',
        style: { left: pop.left + 'px', top: pop.top + 'px', width: pop.width + 'px' },
      },
        h('div', { className: 'dti-issue-pop-body' },
          h('div', { className: 'dti-issue-pop-head' },
            h('span', { className: 'dti-issue-pop-title' }, issue.title || issue.taskId || '—')),
          h('div', { className: 'dti-issue-pop-meta' },
            (labels[issue.status] || issue.status || '—') + ' · '
            + t('errors', { count: Number(issue.errorCount) || 0 }) + ' · '
            + (issue.startedAt ? formatTime(issue.startedAt) : '—')),
          errs.length === 0
            ? h('div', { className: 'dti-issue-pop-empty' }, t('noRunRecord'))
            : h('div', { className: 'dti-issue-pop-errors' }, errs.map((err, i) =>
                h('div', { key: 'err' + i, className: 'dti-issue-err' },
                  (err.tool || err.call || err.code)
                    ? h('div', { className: 'dti-issue-errhead' },
                        err.tool ? h('span', { className: 'dti-issue-errtool' }, err.tool) : null,
                        err.call ? h('span', { className: 'dti-issue-errcall', title: String(err.call) }, String(err.call)) : null,
                        err.code ? h('code', { className: 'dti-issue-errcode' }, String(err.code)) : null)
                    : null,
                  h('div', { className: 'dti-issue-errmsg' }, String(err.message || ''))))))));
    }
    return h('div', { ref: rootRef, className: inRail ? 'dti-health dti-health-inrail' : 'dti-health' }, parts);
  }

  /** Full-width stat strip: five counters spanning the whole board page. */
  function BoardStats({ version, days, onGotoTasks }) {
    // A days window drives the counters; day 0 (all) shares the rail's cache.
    const summaryUrl = '/summary' + (days && days !== '0' ? '?days=' + days : '');
    const state = useEndpoint(summaryUrl, version);
    return h(StateBlock, { state, onRetry: () => location.reload() }, data => {
      const cards = [
        { label: t('reports'), value: data.reportCount, hint: data.latestReport || '—', jump: 'reports' },
        { label: t('latestItems'), value: data.latestReportItems, hint: t('items', { count: data.latestReportItems }), jump: 'reports' },
        { label: t('taskTotal'), value: data.taskCount, hint: t('enabledTasks') + ' ' + data.enabledTasks, jump: 'tasks' },
        { label: t('totalRuns'), value: data.runCount, hint: t('success') + ' ' + data.successCount + ' · ' + t('failed') + ' ' + data.failureCount, jump: 'heatmap' },
        { label: t('totalErrors'), value: data.totalErrors, hint: t('todayReport') + ' ' + data.todayRuns, tone: data.totalErrors > 0 ? 'err' : '', jump: 'notices' },
      ];
      return h('div', { className: 'dti-stats dti-stats-full' }, cards.map(card => h(Stat, {
        key: card.label, label: card.label, value: card.value, hint: card.hint,
        tone: card.tone,
        onClick: card.jump === 'tasks' && onGotoTasks
          ? onGotoTasks
          : () => jumpTo(card.jump),
      })));
    });
  }

  /** Board: the report reading column; stats and rail live outside it. */
  function BoardView({ version, days, onOpenReport, onGotoTasks }) {
    return h('div', { className: 'dti-page-body' },
      h('div', { id: 'dti-anchor-reports' }, h(ReportsTab, { version, days, onOpen: onOpenReport, onGotoTasks })));
  }

  /** Persisted boolean: a preference the user sets should survive a reload. */
  function usePersistedFlag(key, fallback) {
    const [value, setValue] = React.useState(() => {
      try {
        const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null;
        return raw === null ? fallback : raw === '1';
      } catch { return fallback; }
    });
    const set = next => {
      setValue(next);
      try { if (typeof localStorage !== 'undefined') localStorage.setItem(key, next ? '1' : '0'); } catch {}
    };
    return [value, set];
  }

  /** Right rail: run health at a glance plus jump targets. Collapsible, persisted. */
  function BoardRail({ version, onGotoTasks, onGotoRuns, collapsed, onToggle }) {
    const state = useEndpoint('/summary', version);
    if (collapsed) {
      return h('button', {
        className: 'dti-rail-toggle', type: 'button', title: t('expandRail'),
        onClick: onToggle,
      }, '‹');
    }
    const health = state.data && state.data.health ? state.data.health : null;
    const parts = [
      h('div', { className: 'dti-rail-head' },
        h('span', { className: 'dti-section-label' }, t('runHealth')),
        h('button', { className: 'dti-rail-toggle', type: 'button', title: t('collapseRail'), onClick: onToggle }, '›')),
    ];
    if (!health) {
      parts.push(h('div', { className: 'dti-empty-hint' }, t('loading')));
    } else {
      // The full health panel (counts, recent issues, next runs) lives here;
      // the reading column stays focused on stats and reports.
      parts.push(h(RunHealthPanel, { health, inRail: true }));
    }
    // Notices move to the rail too. The anchor stays here so the "累计错误"
    // stat card can still scroll to it.
    parts.push(h('div', { id: 'dti-anchor-notices', className: 'dti-rail-block' },
      h('div', { className: 'dti-section-label' }, t('notices')),
      h(NoticesSection, { version, inRail: true })));
    return h('aside', { className: 'dti-rail' }, parts);
  }
