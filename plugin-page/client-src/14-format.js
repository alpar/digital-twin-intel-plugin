
  /** ISO timestamps are unreadable; show local date and time instead. */
  function formatTime(value) {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    const pad = n => String(n).padStart(2, '0');
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()) +
      ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes());
  }

  /** Compact run timestamp: MM/DD HH:mm, matching the runs list. */
  function formatRunTime(value) {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    const pad = n => String(n).padStart(2, '0');
    return pad(date.getMonth() + 1) + '/' + pad(date.getDate()) +
      ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes());
  }

  /**
   * Elapsed time since a run started, in the same shape CapGen uses: 刚刚 /
   * N 分钟前 / N 小时前 / N 天前. A live row needs "how long has this been
   * going", not the wall-clock start.
   */
  function formatElapsed(value) {
    if (!value) return '';
    const started = Date.parse(String(value));
    if (!Number.isFinite(started)) return '';
    const minutes = Math.max(0, Math.floor((Date.now() - started) / 60000));
    if (minutes < 1) return t('elapsedNow');
    if (minutes < 60) return t('elapsedMinutes', { count: minutes });
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return t('elapsedHours', { count: hours });
    return t('elapsedDays', { count: Math.floor(hours / 24) });
  }

  /** Relative day label for "next run": today / tomorrow / in N days / in Nh. */
  function relativeDay(value) {
    if (!value) return '';
    const when = new Date(value);
    if (Number.isNaN(when.getTime())) return '';
    const startToday = new Date(); startToday.setHours(0, 0, 0, 0);
    const startTarget = new Date(when); startTarget.setHours(0, 0, 0, 0);
    const days = Math.round((startTarget.getTime() - startToday.getTime()) / 86400000);
    if (days === 0) return t('relToday');
    if (days === 1) return t('relTomorrow');
    if (days === 2) return t('relAfterTomorrow');
    if (days > 2) return t('relDays', { n: days });
    if (days === -1) return t('relDaysAgo', { n: 1 });
    if (days < -1) return t('relDaysAgo', { n: Math.abs(days) });
    return '';
  }

  function ensureStyle() {
    if (typeof document === 'undefined') return;
    const existing = document.getElementById(STYLE_ID);
    if (existing) {
      // HMR replaces the client module but keeps the old <style> node. Without
      // refreshing its text, CSS fixes appear to not apply until an app restart.
      if (existing.textContent !== CSS) existing.textContent = CSS;
      return;
    }
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.dataset.dtiPage = 'true';
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  /** Sidebar glyph. Must be the row's direct icon child: a wrapper lifts it above the label. */
  function DdiPanelIcon({ size }) {
    return h(IconClockOutlineRegular, { size });
  }
