  /**
   * A static status chip is the host Tag. The old class names still say which
   * state it is, and this maps them to a tone. The interactive issue chip is not
   * a Tag — it opens a popover — so it keeps its own element.
   */
  function Pill(props) {
    const cls = String(props.className || '');
    const tone = cls.includes('dti-pill-ok') ? 'success'
      : cls.includes('dti-pill-warn') ? 'warning'
        : cls.includes('dti-pill-err') ? 'danger' : 'neutral';
    const rest = { ...props };
    delete rest.className;
    return h(Tag, { tone, ...rest });
  }

  /**
   * The page's buttons are the host Button now. A call site keeps saying what the
   * button *is* (primary/danger/small) through the old class names, and this one
   * wrapper turns that into a host variant — so the mapping lives in one place.
   * `dti-btn-danger` survives as a class because the host has no destructive
   * variant; its color rule stays in the stylesheet.
   */
  function UiButton(props) {
    const cls = String(props.className || '');
    const variant = cls.includes('dti-btn-primary') ? 'primary'
      : cls.includes('dti-btn-ghost') ? 'ghost' : 'outline';
    const size = cls.includes('dti-btn-sm') ? 'sm' : undefined;
    const rest = { ...props };
    delete rest.className;
    const keep = cls.split(/\s+/).filter(name => name && !name.startsWith('dti-btn') ).concat(
      cls.includes('dti-btn-danger') ? ['dti-btn-danger'] : [],
    ).join(' ');
    return h(Button, {
      variant,
      ...(size === undefined ? {} : { size }),
      ...rest,
      ...(keep ? { className: keep } : {}),
    });
  }

  /** A task action button that reports its own progress and failure. */
  function ActionButton({ label, onClick, primary, busyLabel }) {
    const [busy, setBusy] = React.useState(false);
    const [error, setError] = React.useState('');
    return h('span', { className: 'dti-action' },
      h(UiButton, {
        className: 'dti-btn' + (primary ? ' dti-btn-primary' : '') + ' dti-btn-sm',
        type: 'button',
        disabled: busy,
        onClick: async () => {
          setBusy(true); setError('');
          try { await onClick(); }
          catch (e) { setError(e.message || String(e)); }
          finally { setBusy(false); }
        },
      }, busy ? (busyLabel || '…') : label),
      error ? h('span', { className: 'dti-action-error' }, error) : null);
  }

  /** A non-destructive failure note: the page keeps its last good data below it. */
  function ErrorBanner({ message, code, onRetry }) {
    const text = code === 'host_not_ready' ? t('hostNotReady') : t('loadFailed', { message });
    return h('div', { className: 'dti-banner dti-banner-err dti-error-banner', role: 'alert' },
      h('span', { className: 'dti-banner-text' }, text),
      onRetry ? h(UiButton, { className: 'dti-btn dti-btn-sm', type: 'button', onClick: onRetry }, t('retry')) : null);
  }

  /** A notice's text is the client's job: the server only says what happened. */
  function noticeText(notice) {
    const kind = String((notice && notice.kind) || '');
    if (kind === 'ended') return t('noticeTextEnded');
    if (kind === 'failed') return t('noticeTextFailed', { count: Number(notice.errorCount) || 0 });
    if (kind === 'succeeded') return t('noticeTextSucceeded');
    if (kind === 'paused') return t('noticeTextPaused');
    if (kind === 'stale') return t('noticeTextStale', { hours: Number(notice.hours) || 0 });
    return String((notice && notice.detail) || '');
  }

  /** One load-more footer for every paged list, so the pattern cannot drift. */
  function Pager({ shown, total, hasMore, onMore, busy }) {
    // `busy` disables the button while a page is in flight: a second click
    // reuses the same cursor and appends the same rows twice.
    return h('div', { className: 'dti-pager' },
      h('span', { className: 'dti-card-meta' }, shown + ' / ' + total),
      hasMore ? h(UiButton, { className: 'dti-btn dti-btn-sm', type: 'button', onClick: onMore, disabled: busy === true },
        busy === true ? t('loading') : t('loadMore')) : null);
  }

  function StateBlock({ state, onRetry, skeleton, children }) {
    // A skeleton reads as "content is coming"; a spinner string reads as "wait".
    if (state.status === 'loading') return skeleton || h(Skeleton, { rows: 3 });
    if (state.status === 'error') {
      // A failed revalidation must not blank a page that already has data.
      if (state.data != null) {
        return h('div', { className: 'dti-state-with-error' },
          h(ErrorBanner, { message: state.error, code: state.code, onRetry }),
          children(state.data));
      }
      const message = state.code === 'host_not_ready' ? t('hostNotReady') : t('loadFailed', { message: state.error });
      return h('div', { className: 'dti-error' },
        h('div', { className: 'dti-error-text' }, message),
        h(UiButton, { className: 'dti-btn', type: 'button', onClick: onRetry }, t('retry')));
    }
    return children(state.data);
  }

  /** Host-wide problems surface once at the top of the page. */
  function PageBanners({ version, onRetry }) {
    const state = useEndpoint('/summary', version);
    const health = state.data && state.data.health ? state.data.health : null;
    const loadError = state.status === 'error' ? String(state.error || '') : '';
    // A transient summary failure must not leave a permanent red box behind:
    // the banner is dismissible, and a later successful read re-arms it.
    const [loadErrorDismissed, setLoadErrorDismissed] = React.useState(false);
    React.useEffect(() => { if (!loadError) setLoadErrorDismissed(false); }, [loadError]);
    // Fingerprinted dismissals, persisted so the warn banner does not nag while
    // the same failures persist; a genuinely new failure brings it back.
    const [dismissedIssues, setDismissedIssues] = React.useState(() => {
      try {
        const raw = typeof localStorage !== 'undefined' ? localStorage.getItem('dti.banners.issues.dismissed') : null;
        const list = raw ? JSON.parse(raw) : [];
        return Array.isArray(list) ? list : [];
      } catch { return []; }
    });
    const issueKey = issue => String(issue && issue.taskId || '') + '|' + String(issue && issue.startedAt || '') + '|' + String(issue && issue.status || '');
    const banners = [];
    if (health && health.unavailable) {
      banners.push(h('div', { key: 'unavailable', className: 'dti-banner dti-banner-warn' },
        h('span', { className: 'dti-banner-text' }, t('bannerScheduleUnavailable'))));
    }
    const issues = health && Array.isArray(health.recentIssues) ? health.recentIssues : [];
    const dismissed = new Set(dismissedIssues);
    const unseen = issues.filter(issue => !dismissed.has(issueKey(issue)));
    if (issues.length > 0 && unseen.length > 0) {
      banners.push(h('div', { key: 'issues', className: 'dti-banner dti-banner-warn' },
        h('span', { className: 'dti-banner-text' }, t('bannerRecentIssues', { count: issues.length })),
        h('button', {
          type: 'button', className: 'dti-banner-close',
          'aria-label': t('dismissBanner'), title: t('dismissBanner'),
          onClick: () => {
            const keys = issues.map(issueKey);
            setDismissedIssues(keys);
            try { if (typeof localStorage !== 'undefined') localStorage.setItem('dti.banners.issues.dismissed', JSON.stringify(keys)); } catch {}
          },
        }, '\u00d7')));
    }
    if (loadError && !loadErrorDismissed) {
      banners.push(h('div', { key: 'load', className: 'dti-banner dti-banner-err' },
        h('span', { className: 'dti-banner-text' }, loadError),
        onRetry ? h(UiButton, { className: 'dti-btn dti-btn-sm', type: 'button', onClick: onRetry }, t('retry')) : null,
        h('button', {
          type: 'button', className: 'dti-banner-close',
          'aria-label': t('dismissBanner'), title: t('dismissBanner'),
          onClick: () => setLoadErrorDismissed(true),
        }, '\u00d7')));
    }
    if (banners.length === 0) return null;
    return h('div', { className: 'dti-banners' }, banners);
  }

  function Empty({ title, hint, icon }) {
    return h('div', { className: 'dti-empty' },
      icon ? h('div', { className: 'dti-empty-icon' }, icon) : null,
      h('div', { className: 'dti-empty-title' }, title),
      hint ? h('div', { className: 'dti-empty-hint' }, hint) : null);
  }

  /** Small stat tile used by the board and the task overview. */
  function Stat({ label, value, hint, tone, size, onClick }) {
    const body = h('div', { className: 'dti-stat' + (onClick ? ' dti-stat-link' : '') },
      h('div', { className: 'dti-stat-label' }, label),
      h('div', { className: 'dti-stat-value' + (size === 'sm' ? ' dti-stat-value-sm' : '') + (tone ? ' dti-stat-' + tone : '') }, String(value)),
      hint ? h('div', { className: 'dti-stat-hint' }, hint) : null);
    if (!onClick) return body;
    return h('button', { type: 'button', className: 'dti-stat-btn', onClick }, body);
  }

  function jumpTo(anchor) {
    try {
      const node = typeof document !== 'undefined' && document.getElementById('dti-anchor-' + anchor);
      if (node && typeof node.scrollIntoView === 'function') node.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch {}
  }

  function formatDuration(ms) {
    const value = Number(ms) || 0;
    if (value <= 0) return '—';
    if (value < 1000) return value + 'ms';
    const seconds = Math.round(value / 1000);
    if (seconds < 60) return seconds + 's';
    const minutes = Math.floor(seconds / 60);
    return minutes + 'm ' + (seconds % 60) + 's';
  }

  /**
   * Alerts built from real run records and task state. Severity decides the
   * colour; an empty list is a real answer, not a placeholder.
   */
  /** A label that names the actual condition, not a generic severity word. */
  function noticeLabel(notice) {
    if (notice.kind === 'failed') return t('failed');
    if (notice.kind === 'stale') return t('noticeStale');
    if (notice.kind === 'never') return t('noticeNever');
    if (notice.kind === 'paused') return t('paused');
    if (notice.kind === 'ended') return t('ended');
    return t('status');
  }

  /** Skeleton placeholder so a slow endpoint does not show an empty page. */
  function Skeleton({ rows }) {
    const count = Number(rows) || 3;
    const parts = [];
    for (let index = 0; index < count; index += 1) {
      parts.push(h('div', { key: String(index), className: 'dti-skeleton-row' },
        h('div', { className: 'dti-skeleton-bar dti-skeleton-lg' }),
        h('div', { className: 'dti-skeleton-bar dti-skeleton-sm' })));
    }
    return h('div', { className: 'dti-skeleton' }, parts);
  }

  // ---------------------------------------------------------------------------
  // P6 page skeletons. Each mirrors the layout it replaces, so the first paint
  // (synchronous, before any fetch resolves) already has the page's shape.
  // The base Skeleton above stays as the low-level atom used by small panels.
  // ---------------------------------------------------------------------------
  function SkeletonBar({ width, height }) {
    const style = {};
    if (width) style.width = width;
    if (height) style.height = height;
    return h('div', { className: 'dti-skel-bar', style: Object.keys(style).length ? style : undefined });
  }

  function BoardSkeleton() {
    const stats = [];
    for (let index = 0; index < 6; index += 1) {
      stats.push(h('div', { key: 'stat' + index, className: 'dti-skel-stat' },
        h(SkeletonBar, { width: '44%' }),
        h(SkeletonBar, { width: '70%', height: 8 })));
    }
    const cards = [];
    for (let index = 0; index < 4; index += 1) {
      cards.push(h('div', { key: 'card' + index, className: 'dti-skel-card' },
        h('div', { className: 'dti-skel-card-head' },
          h('span', { className: 'dti-skel-chip' }),
          h(SkeletonBar, { width: '28%', height: 8 })),
        h(SkeletonBar, { width: '74%' }),
        h(SkeletonBar, { width: '94%', height: 8 })));
    }
    const side = [];
    for (let index = 0; index < 3; index += 1) {
      side.push(h('div', { key: 'side' + index, className: 'dti-skel-card' },
        h(SkeletonBar, { width: '54%' }),
        h(SkeletonBar, { width: '82%', height: 8 }),
        h(SkeletonBar, { width: '66%', height: 8 })));
    }
    return h('div', { className: 'dti-skel dti-board-skeleton', role: 'status', 'aria-label': t('loading') },
      h('div', { className: 'dti-skel-stats' }, stats),
      h('div', { className: 'dti-skel-split' },
        h('div', { className: 'dti-skel-main' }, cards),
        h('div', { className: 'dti-skel-side' }, side)));
  }

  function TasksSkeleton() {
    const filters = h('div', { className: 'dti-skel-filters' },
      [0, 1, 2].map(index => h('span', { key: 'f' + index, className: 'dti-skel-filter' })),
      h('span', { className: 'dti-skel-search' }));
    const rows = [];
    for (let index = 0; index < 6; index += 1) {
      rows.push(h('div', { key: 'row' + index, className: 'dti-skel-trow' },
        h('span', { className: 'dti-skel-chip' }),
        h('span', { className: 'dti-skel-chip' }),
        h(SkeletonBar, { width: '82%' }),
        h(SkeletonBar, { width: '64%', height: 8 }),
        h(SkeletonBar, { width: '58%', height: 8 }),
        h('span', { className: 'dti-skel-chip' })));
    }
    return h('div', { className: 'dti-skel dti-tasks-skeleton', role: 'status', 'aria-label': t('loading') },
      filters,
      h('div', { className: 'dti-skel-thead' }),
      rows);
  }

  function RunsSkeleton() {
    const rows = [];
    for (let index = 0; index < 5; index += 1) {
      rows.push(h('div', { key: 'run' + index, className: 'dti-skel-run' },
        h('div', { className: 'dti-skel-card-head' },
          h(SkeletonBar, { width: '26%' }),
          h('span', { className: 'dti-skel-chip' })),
        h(SkeletonBar, { width: '88%', height: 8 })));
    }
    return h('div', { className: 'dti-skel dti-runs-skeleton', role: 'status', 'aria-label': t('loading') },
      h('div', { className: 'dti-skel-heat' }),
      rows);
  }

  function ReportsSkeleton() {
    const cards = [];
    for (let index = 0; index < 4; index += 1) {
      cards.push(h('div', { key: 'report' + index, className: 'dti-skel-card' },
        h('div', { className: 'dti-skel-card-head' },
          h('span', { className: 'dti-skel-chip' }),
          h(SkeletonBar, { width: '22%', height: 8 })),
        h(SkeletonBar, { width: '68%', height: 12 }),
        h(SkeletonBar, { width: '96%', height: 8 }),
        h(SkeletonBar, { width: '84%', height: 8 })));
    }
    return h('div', { className: 'dti-skel dti-reports-skeleton', role: 'status', 'aria-label': t('loading') }, cards);
  }

  function DetailSkeleton() {
    const lines = [];
    for (let index = 0; index < 4; index += 1) {
      lines.push(h('div', { key: 'line' + index, className: 'dti-skel-line-row' },
        h(SkeletonBar, { width: '18%', height: 8 }),
        h(SkeletonBar, { width: index % 2 === 0 ? '72%' : '58%', height: 8 })));
    }
    return h('div', { className: 'dti-skel dti-detail-skeleton', role: 'status', 'aria-label': t('loading') },
      h('div', { className: 'dti-skel-detail-head' },
        h(SkeletonBar, { width: '16%', height: 8 }),
        h(SkeletonBar, { width: '48%', height: 16 }),
        h(SkeletonBar, { width: '64%', height: 8 })),
      h('div', { className: 'dti-skel-card dti-skel-body' }, lines));
  }

  function ReportViewSkeleton() {
    const lines = [];
    const widths = ['96%', '92%', '88%', '94%', '70%', '90%', '54%'];
    for (let index = 0; index < widths.length; index += 1) {
      lines.push(h(SkeletonBar, { key: 'p' + index, width: widths[index], height: 9 }));
    }
    return h('div', { className: 'dti-skel dti-reportview-skeleton', role: 'status', 'aria-label': t('loading') },
      h('div', { className: 'dti-skel-article' },
        h(SkeletonBar, { width: '58%', height: 18 }),
        h(SkeletonBar, { width: '28%', height: 8 }),
        h('div', { className: 'dti-skel-article-body' }, lines)));
  }

  /**
   * Plain-text editor matching CapGen's PlainTextEditor: a contenteditable that
   * syncs from `value` when not focused, enforces maxLength, pastes as plain
   * text, and reports committed text via onChange. Placeholder renders through
   * CSS `:empty:before` reading `data-placeholder`.
   */
  function PlainTextEditor(props) {
    const { value, onChange, onBlur, placeholder, disabled, ariaLabel, invalid, className, maxLength } = props
    const ref = React.useRef(null)
    const limit = typeof maxLength === 'number' ? maxLength : undefined
    React.useEffect(() => {
      const node = ref.current
      if (node === null || node === undefined) return
      const next = value ?? ''
      if (document.activeElement !== node && node.innerText !== next) node.innerText = next
    }, [value])
    const read = node => (node.innerText ?? '').replace(/\r\n?/g, '\n')
    const commit = node => {
      let text = read(node)
      if (limit !== undefined && Array.from(text).length > limit) {
        text = Array.from(text).slice(0, limit).join('')
        node.innerText = text
        const range = document.createRange()
        range.selectNodeContents(node)
        range.collapse(false)
        const selection = window.getSelection()
        if (selection) { selection.removeAllRanges(); selection.addRange(range) }
      }
      if (text.length === 0 && node.innerHTML !== '') node.innerHTML = ''
      onChange(text)
    }
    return h('div', {
      ref,
      className,
      contentEditable: disabled === true ? 'false' : 'true',
      role: 'textbox',
      'aria-multiline': 'true',
      'aria-label': ariaLabel,
      'aria-invalid': invalid ? 'true' : undefined,
      'data-placeholder': placeholder,
      spellCheck: false,
      suppressContentEditableWarning: true,
      onInput: event => commit(event.currentTarget),
      onBlur: event => { commit(event.currentTarget); if (typeof onBlur === 'function') onBlur() },
      onPaste: event => {
        const text = event.clipboardData ? event.clipboardData.getData('text/plain') : undefined
        if (typeof text !== 'string') return
        event.preventDefault()
        const selection = window.getSelection()
        if (selection === null || selection.rangeCount === 0) return
        selection.deleteFromDocument()
        const range = selection.getRangeAt(0)
        const node = document.createTextNode(text)
        range.insertNode(node)
        range.setStartAfter(node)
        range.collapse(true)
        selection.removeAllRanges()
        selection.addRange(range)
        commit(event.currentTarget)
      },
    })
  }
