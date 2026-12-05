  /** Saved deliveries for one task: the prompt each occurrence actually sent. */
  function DeliveryHistory({ taskId }) {
    const [state, setState] = React.useState({ status: 'idle', records: [], error: '' });
    const [open, setOpen] = React.useState(false);
    React.useEffect(() => {
      if (!open || !taskId) return undefined;
      let alive = true;
      setState({ status: 'loading', records: [], error: '' });
      fetch(PAGE_ROUTE + '/run/history?id=' + encodeURIComponent(taskId) + '&limit=10', { headers: { accept: 'application/json' } })
        .then(async response => {
          const body = await response.json().catch(() => ({}));
          if (!response.ok) throw new Error(body.reason || body.error || ('HTTP ' + response.status));
          return body;
        })
        .then(body => {
          if (!alive) return;
          // A miss is not an error: the task may never have been saved.
          if (Array.isArray(body.records)) setState({ status: 'ready', records: body.records, error: '' });
          else setState({ status: 'ready', records: [], error: body.code || '' });
        })
        .catch(error => { if (alive) setState({ status: 'error', records: [], error: error.message || String(error) }); });
      return () => { alive = false; };
    }, [open, taskId]);
    const parts = [
      h('button', { className: 'dti-btn dti-btn-sm', type: 'button', onClick: () => setOpen(v => !v) },
        (open ? '− ' : '+ ') + t('deliveryHistory')),
    ];
    if (open) {
      if (state.status === 'loading') parts.push(h('div', { className: 'dti-empty-hint' }, t('loading')));
      else if (state.status === 'error') parts.push(h('div', { className: 'dti-empty-hint' }, state.error));
      else if (state.records.length === 0) parts.push(h('div', { className: 'dti-empty-hint' }, t('deliveryHistoryEmpty')));
      else {
        parts.push(h('div', { className: 'dti-deliveries' }, state.records.map((record, index) =>
          h('div', { key: String(index), className: 'dti-delivery' },
            h('div', { className: 'dti-card-meta' }, [record.deliveredAt || record.scheduledAt, record.targetSessionId].filter(Boolean).join(' · ')),
            record.prompt
              ? h('pre', { className: 'dti-delivery-prompt' }, record.prompt)
              : h('div', { className: 'dti-card-meta' }, t('deliveryPromptLegacy'))))));
      }
    }
    return h('div', { className: 'dti-delivery-block' }, parts);
  }

  /**
   * Wave detail for one run: lazy, fetched from `/runs/:id/waves` only when the
   * user opens it. The endpoint always answers with a `waves` array, so an
   * unknown or wave-less run degrades to an empty hint rather than an error.
   */
  function RunWaves({ runId }) {
    const [state, setState] = React.useState({ status: 'idle', waves: [], error: '' });
    const [open, setOpen] = React.useState(false);
    React.useEffect(() => {
      if (!open || !runId) return undefined;
      let alive = true;
      setState({ status: 'loading', waves: [], error: '' });
      fetch(PAGE_ROUTE + '/runs/' + encodeURIComponent(runId) + '/waves', { headers: { accept: 'application/json' } })
        .then(async response => {
          const body = await response.json().catch(() => ({}));
          if (!response.ok) throw new Error(body.reason || body.error || ('HTTP ' + response.status));
          return body;
        })
        .then(body => {
          if (!alive) return;
          const waves = Array.isArray(body.waves) ? body.waves : [];
          setState({ status: 'ready', waves, error: '' });
        })
        .catch(error => { if (alive) setState({ status: 'error', waves: [], error: error.message || String(error) }); });
      return () => { alive = false; };
    }, [open, runId]);
    const parts = [
      h('button', { className: 'dti-btn dti-btn-sm', type: 'button', onClick: () => setOpen(v => !v) },
        (open ? '− ' : '+ ') + t('runWaves')),
    ];
    if (open) {
      if (state.status === 'loading') parts.push(h('div', { className: 'dti-empty-hint' }, t('loading')));
      else if (state.status === 'error') parts.push(h('div', { className: 'dti-empty-hint' }, state.error));
      else if (state.waves.length === 0) parts.push(h('div', { className: 'dti-empty-hint' }, t('runWavesEmpty')));
      else {
        parts.push(h('div', { className: 'dti-waves' }, state.waves.map((wave, index) =>
          h('div', { key: String(index), className: 'dti-wave' },
            h('span', { className: 'dti-wave-no' }, t('waveLabel') + ' ' + String(wave.wave ?? (index + 1))),
            h('span', { className: 'dti-pill' }, wave.status || '—'),
            h('span', { className: 'dti-card-meta' }, (Array.isArray(wave.roles) && wave.roles.length ? wave.roles.join(', ') : t('waveRoles') + ': —'))))));
      }
    }
    return h('div', { className: 'dti-wave-block' }, parts);
  }

  function RunRow({ run, onCancel, onRetry, canRetry, onOpenSession, errorsOpen, onToggleErrors }) {
    const [open, setOpen] = React.useState(false);
    const [busy, setBusy] = React.useState(false);
    const [error, setError] = React.useState('');
    const rawStatus = String(run.status || '').toLowerCase();
    const status = ['success', 'passed', 'ok', 'done'].includes(rawStatus) ? 'succeeded'
      : ['error', 'errored'].includes(rawStatus) ? 'failed'
        : ['timeout'].includes(rawStatus) ? 'timed_out'
          : ['cancelled'].includes(rawStatus) ? 'canceled' : rawStatus;
    const statusLabel = (COPY[locale()].state || {})[status] || status;
    const isLive = ['running', 'starting', 'queued'].includes(status);
    const isFailure = ['failed', 'timed_out', 'canceled', 'blocked_requires_user', 'unknown_after_restart'].includes(status);
    const toggle = () => setOpen(value => !value);
    const toggleErrors = event => { if (event) event.stopPropagation(); if (onToggleErrors) onToggleErrors(); };
    const cancel = async () => {
      setBusy(true); setError('');
      try {
        await postJson('/run/cancel', { sessionId: run.sessionId });
        onCancel && onCancel();
      } catch (e) { setError(e.message || t('cancelFailed')); }
      finally { setBusy(false); }
    };
    const retry = async () => {
      setBusy(true); setError('');
      try {
        await postJson('/task/action', { id: run.taskId, action: 'run' });
        onRetry && onRetry();
      } catch (e) { setError(e.message || t('actionFailed')); }
      finally { setBusy(false); }
    };
    const fact = (label, value) => h('div', { className: 'dti-run-fact' },
      h('div', { className: 'dti-run-fact-label' }, label),
      h('div', { className: 'dti-run-fact-value' }, value || '—'));
    // Structured errors from the runner; fall back to the summary message so a
    // failed run always has at least one expandable line.
    const storedErrors = Array.isArray(run.errors) ? run.errors.filter(item => item && item.message) : [];
    const errorCount = Math.max(Number(run.errorCount) || 0, storedErrors.length);
    const errorList = storedErrors.length > 0 ? storedErrors
      : (errorCount > 0 ? [{ severity: 'error', message: run.message || statusLabel, code: '' }] : []);
    const triggerRaw = String(run.trigger || '');
    const triggerLabel = /手动|manual/i.test(triggerRaw) ? t('triggerManual')
      : (triggerRaw ? t('triggerScheduled') : '');
    const waves = Array.isArray(run.waves) ? run.waves : [];
    const roles = Array.isArray(run.roles) ? run.roles : [];
    const delivery = run.delivery && typeof run.delivery === 'object' ? run.delivery : undefined;
    const errorBadge = errorCount > 0 ? h('button', {
      type: 'button', className: 'dti-run-errorbadge', 'data-tone': isFailure ? 'error' : 'warn',
      'aria-expanded': errorsOpen ? 'true' : 'false',
      title: errorsOpen ? t('hideErrorDetails') : t('showErrorDetails'),
      onClick: toggleErrors,
    }, h('span', { 'aria-hidden': 'true' }, '⚠'), t('errors', { count: errorCount }), h('span', { className: 'dti-run-errorchev', 'aria-hidden': 'true' }, errorsOpen ? '▾' : '▸')) : null;
    const actionButton = isLive && run.sessionId
      ? h('button', {
          className: 'dti-btn dti-btn-sm dti-btn-danger', type: 'button', disabled: busy,
          onClick: event => { event.stopPropagation(); if (typeof window !== 'undefined' && !window.confirm(t('cancelConfirm'))) return; cancel(); },
        }, busy ? '…' : t('runCancel'))
      : (run.sessionId && onOpenSession
        ? h('button', {
            className: 'dti-btn dti-btn-primary dti-btn-sm', type: 'button',
            onClick: event => { event.stopPropagation(); onOpenSession(run.sessionId); },
          }, '↗ ' + t('openSession'))
        : null);
    return h('div', { className: 'dti-card dti-run-row' },
      h('div', {
        className: 'dti-run-summary', role: 'button', tabIndex: 0,
        onClick: toggle,
        onKeyDown: event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(); } },
      },
        h('div', { className: 'dti-run-main' },
          h('div', { className: 'dti-run-titleline' },
            h('span', { className: 'dti-card-title' }, run.title || run.taskId || '—'),
            h('span', { className: 'dti-run-status', 'data-status': status },
              h('span', { className: 'dti-run-statusdot', 'aria-hidden': 'true' }), statusLabel)),
          h('div', { className: 'dti-run-metaline' },
            h('span', { className: 'dti-run-meta' }, formatTime(run.startedAt) + (triggerLabel ? ' · ' + triggerLabel : '')),
            h('span', { className: 'dti-run-meta' }, t('duration') + ' ' + formatDuration(run.durationMs)),
            h('span', { className: 'dti-run-meta' }, t('steps') + ' ' + (run.steps || 0) + ' · ' + t('toolCalls') + ' ' + (run.toolCalls || 0)),
            errorBadge)),
        h('div', { className: 'dti-run-headactions' }, actionButton)),
      errorsOpen && errorList.length > 0 ? h('div', { className: 'dti-run-errors', role: 'region', 'aria-label': t('errorDetailsLabel') },
        errorList.map((item, index) => h('div', { key: String(index), className: 'dti-run-error', 'data-severity': item.severity || 'error' },
          h('span', { className: 'dti-run-errordot', 'aria-hidden': 'true' }),
          h('span', { className: 'dti-run-errormessage' }, item.message),
          item.code ? h('code', { className: 'dti-run-errorcode', title: item.code }, item.code) : null))) : null,
      open ? h('div', { className: 'dti-run-detail' },
        h('div', { className: 'dti-run-facts' },
          fact(t('taskId'), run.taskId),
          fact(t('runId'), run.runId),
          fact(t('sessionId'), run.sessionId),
          fact(t('trigger'), run.trigger),
          fact(t('startedAt'), formatTime(run.startedAt)),
          fact(t('finishedAt'), formatTime(run.finishedAt)),
          fact(t('duration'), formatDuration(run.durationMs)),
          fact(t('steps'), String(run.steps || 0)),
          fact(t('toolCalls'), String(run.toolCalls || 0)),
          fact(t('errorCount'), String(run.errorCount || 0)),
          waves.length ? fact(t('waveCount'), String(waves.length)) : null,
          roles.length ? fact(t('roleCount'), String(roles.length)) : null,
          delivery ? fact(t('delivery'), delivery.ok ? t('deliverySent') : t('deliveryFailed')) : null),
        run.message ? h('div', { className: 'dti-run-message' },
          h('div', { className: 'dti-run-fact-label' }, t('message')),
          run.message) : null,
        h('div', { className: 'dti-run-actions' },
          isLive ? null : h(DeliveryHistory, { taskId: run.taskId }),
          h(RunWaves, { runId: run.runId || run.taskId })),
        h('div', { className: 'dti-row-gap' },
          isLive && run.sessionId ? h('button', {
            className: 'dti-btn dti-btn-sm', type: 'button', disabled: busy,
            onClick: () => { if (typeof window !== 'undefined' && !window.confirm(t('cancelConfirm'))) return; cancel(); },
          }, busy ? '…' : t('runCancel')) : null,
          isFailure && canRetry ? h('button', {
            className: 'dti-btn dti-btn-sm', type: 'button', disabled: busy, onClick: retry,
          }, busy ? '…' : t('retry')) : null,
          error ? h('span', { className: 'dti-action-error' }, error) : null)) : null);
  }

  /** Paged list state derived from one payload; keeps the page cache shape stable. */
  function pagedState(body, key) {
    return {
      status: 'ready',
      items: Array.isArray(body && body[key]) ? body[key] : [],
      total: Number(body && body.total) || 0,
      hasMore: !!(body && body.hasMore === true),
      error: '',
      code: '',
      counts: body && body.counts && typeof body.counts === 'object' ? body.counts : null,
      fromCache: false,
    };
  }

  const EMPTY_PAGED_STATE = {
    status: 'loading', items: [], total: 0, hasMore: false, error: '', code: '', counts: null, fromCache: false,
  };

  /** Generic paged list: first page eager, later pages append. `key` names the array field. */
  function usePagedList(baseQuery, version, key, limit) {
    const size = Number(limit) || 40;
    const firstPath = baseQuery + '&offset=0&limit=' + size;
    const [state, setState] = React.useState(() => {
      const cached = getPageCache(firstPath);
      if (!cached) return EMPTY_PAGED_STATE;
      return { ...pagedState(cached.data, key), status: 'revalidating', fromCache: true };
    });
    const offsetRef = React.useRef(0);
    const load = React.useCallback((offset, append) => {
      const url = baseQuery + '&offset=' + offset + '&limit=' + size;
      const cached = !append ? getPageCache(url) : null;
      if (!append && cached) {
        setState({ ...pagedState(cached.data, key), status: 'revalidating', fromCache: true });
      } else if (!append) {
        setState(EMPTY_PAGED_STATE);
      }
      // The first page may have just been fetched by the board-level signal;
      // reuse it instead of issuing the same read twice in one paint.
      if (cached && !cached.fromSnapshot && version === 0 && Date.now() - cached.updatedAt < 1000) {
        const next = pagedState(cached.data, key);
        setState({ ...next, fromCache: true });
        offsetRef.current = next.items.length;
        return;
      }
      fetchPage(url, offset === 0)
        .then(body => {
          const next = pagedState(body, key);
          setState(prev => ({
            ...next,
            items: append ? prev.items.concat(next.items) : next.items,
          }));
          offsetRef.current = offset + next.items.length;
        })
        .catch(error => {
          const message = error && error.message ? error.message : String(error);
          const code = error && error.code ? error.code : '';
          const fallback = getPageCache(url);
          setState(prev => {
            if (append && prev.items.length > 0) return { ...prev, status: 'error', error: message, code };
            if (fallback) return { ...pagedState(fallback.data, key), status: 'error', error: message, code, fromCache: true };
            return { ...EMPTY_PAGED_STATE, status: 'error', error: message, code };
          });
        });
    }, [baseQuery, key, size, version]);
    React.useEffect(() => { offsetRef.current = 0; load(0, false); }, [load, version]);
    const loadMore = () => load(offsetRef.current, true);
    const reload = () => load(0, false);
    return { state, loadMore, reload };
  }


  function RunsView({ version, heatmap, pickedDay, onOpenSession }) {
    const tasksState = useEndpoint('/tasks', version);
    const [status, setStatus] = React.useState('all');
    // One error panel at a time: rows used to own their own `errorsOpen`, so a
    // second click could leave two boxes open, and a polled refresh could strand
    // the old one. The list owns the selection and clears it on filter changes.
    const [openErrors, setOpenErrors] = React.useState(null);
    React.useEffect(() => { setOpenErrors(null); }, [status, version]);
    // The status chips are the only filter: no task or time dropdowns on the
    // runs page (the calendar above already narrows by day when one is picked).
    const baseQuery = '/runs?state=' + status;
    const { state, loadMore, reload } = usePagedList(baseQuery, version, 'runs', 40);
    // Live tracking: while any visible run is still active, poll so the row
    // settles without the user reloading the page.
    const hasLive = state.items.some(run => ['running', 'starting', 'queued'].includes(String(run.status || '').toLowerCase()));
    React.useEffect(() => {
      if (!hasLive) return undefined;
      const timer = setInterval(() => reload && reload(), 5000);
      return () => clearInterval(timer);
    }, [hasLive, reload]);
    const tasks = tasksState.data && Array.isArray(tasksState.data.tasks) ? tasksState.data.tasks : [];
    const counts = state.counts || { all: state.total || 0, active: 0, succeeded: 0, failed: 0 };
    const filters = [
      ['all', t('runFilterAll'), counts.all],
      ['active', t('runFilterActive'), counts.active],
      ['succeeded', t('runFilterSucceeded'), counts.succeeded],
      ['failed', t('runFilterFailed'), counts.failed],
    ];
    const parts = [];
    // The 12-month run calendar leads the page; a picked day lists that day's
    // runs above the paged history so the calendar and the list share a focus.
    if (heatmap) parts.push(heatmap);
    if (pickedDay) parts.push(h(DayRuns, { date: pickedDay, version }));
    // Header: title + hint on the left, the status filter as counted chips on the
    // right (CapGen's RunsPage), then a secondary task/time row beneath it.
    parts.push(h('div', { className: 'dti-runs-head' },
      h('div', { className: 'dti-runs-headtext' },
        h('h2', { className: 'dti-runs-title' }, t('runsTitle')),
        h('span', { className: 'dti-runs-hint' }, t('runsHint'))),
      h('div', { className: 'dti-run-filters', role: 'group', 'aria-label': t('runFilterLabel') },
        filters.map(([id, label, count]) => h('button', {
          key: id, type: 'button', className: 'dti-run-filter',
          'aria-pressed': status === id ? 'true' : 'false',
          onClick: () => setStatus(id),
        }, h('span', { className: 'dti-run-filterlabel' }, label),
          count > 0 ? h('span', { className: 'dti-run-filtercount' }, String(count)) : null)))));
    if (state.status === 'loading') parts.push(h(RunsSkeleton));
    else {
      if (state.status === 'error') {
        parts.push(h(ErrorBanner, { message: state.error, code: state.code, onRetry: reload }));
      }
      if (state.items.length === 0) {
        if (state.status !== 'error') parts.push(h(Empty, { title: t('noRunRecord'), hint: t('logsHint') }));
      } else {
        const rows = state.items.map((run, index) => {
          const rowKey = String(run.sessionId || run.runId || ((run.taskId || '') + '|' + (run.startedAt || '') + '|' + index));
          return h(RunRow, {
            key: rowKey, run,
            onCancel: reload, onRetry: reload, onOpenSession,
            canRetry: tasks.some(task => String(task.id || '') === String(run.taskId || '')),
            errorsOpen: openErrors === rowKey,
            onToggleErrors: () => setOpenErrors(current => (current === rowKey ? null : rowKey)),
          });
        });
        parts.push(h('div', { className: 'dti-page-body' }, rows));
        parts.push(h('div', { className: 'dti-pager' },
          h('span', { className: 'dti-card-meta' }, state.items.length + ' / ' + state.total),
          state.hasMore
            ? h('button', { className: 'dti-btn dti-btn-sm', type: 'button', onClick: loadMore }, t('loadMore'))
            : null));
      }
    }
    return h('div', { className: 'dti-runs-page' }, parts);
  }
