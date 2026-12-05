
  /**
   * Minimal, safe markdown renderer.
   *
   * Escapes HTML first, so a report containing <script> or an onerror attribute
   * cannot inject anything: every tag below is created by React, never parsed
   * from the source text. Only the constructs our reports actually use are
   * handled; anything else falls through as plain text.
   */
  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /** Inline spans: **bold**, `code`, [text](url). Input is already escaped. */
  function renderInline(text, keyPrefix) {
    const nodes = [];
    const pattern = /\*\*([^*]+)\*\*|`([^`]+)`|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;
    let last = 0;
    let match;
    let index = 0;
    while ((match = pattern.exec(text)) !== null) {
      if (match.index > last) nodes.push(text.slice(last, match.index));
      const key = keyPrefix + '-i' + (index++);
      if (match[1] !== undefined) nodes.push(h('strong', { key }, match[1]));
      else if (match[2] !== undefined) nodes.push(h('code', { key, className: 'dti-md-code' }, match[2]));
      else nodes.push(h('a', { key, className: 'dti-md-link', href: match[4], target: '_blank', rel: 'noopener noreferrer' }, match[3]));
      last = match.index + match[0].length;
    }
    if (last < text.length) nodes.push(text.slice(last));
    return nodes.length > 0 ? nodes : [text];
  }

  const MD_STYLES = {
    h2: { fontSize: '16px', fontWeight: 700, margin: '18px 0 8px', color: 'var(--dti-text)' },
    h3: { fontSize: '14px', fontWeight: 600, margin: '16px 0 6px', color: 'var(--dti-text)' },
    h4: { fontSize: '13px', fontWeight: 600, margin: '12px 0 4px', color: 'var(--dti-text-dim)' },
    p: { margin: '0 0 10px', lineHeight: 1.7 },
    quote: { margin: '0 0 12px', padding: '8px 12px', borderLeft: '2px solid var(--dti-border)',
      color: 'var(--dti-text-dim)', background: 'var(--dti-surface-sunken)', borderRadius: '0 6px 6px 0' },
    ul: { margin: '0 0 10px', paddingLeft: '20px' },
    li: { margin: '0 0 4px', lineHeight: 1.65 },
    hr: { border: 'none', borderTop: '0.5px solid var(--dti-border)', margin: '16px 0' },
  };

  function renderMarkdown(source) {
    const lines = String(source || '').split('\n');
    const blocks = [];
    let list = null;
    let paragraph = [];

    const flushParagraph = () => {
      if (paragraph.length === 0) return;
      const text = paragraph.join(' ');
      blocks.push(h('p', { key: 'p' + blocks.length, style: MD_STYLES.p }, renderInline(text, 'p' + blocks.length)));
      paragraph = [];
    };
    const flushList = () => {
      if (!list) return;
      blocks.push(h('ul', { key: 'u' + blocks.length, style: MD_STYLES.ul },
        list.map((item, index) => h('li', { key: index, style: MD_STYLES.li }, renderInline(item, 'l' + blocks.length + '-' + index)))));
      list = null;
    };

    for (const raw of lines) {
      const line = raw.trimEnd();
      if (line.trim() === '') { flushParagraph(); flushList(); continue; }
      const heading = /^(#{1,4})\s+(.*)$/.exec(line);
      if (heading) {
        flushParagraph(); flushList();
        const level = heading[1].length;
        const tag = level <= 2 ? 'h2' : level === 3 ? 'h3' : 'h4';
        blocks.push(h(tag, { key: 'h' + blocks.length, style: MD_STYLES[tag] }, renderInline(heading[2], 'h' + blocks.length)));
        continue;
      }
      if (/^---+$/.test(line.trim())) { flushParagraph(); flushList(); blocks.push(h('hr', { key: 'r' + blocks.length, style: MD_STYLES.hr })); continue; }
      const bullet = /^[-*]\s+(.*)$/.exec(line.trim());
      if (bullet) { flushParagraph(); (list = list || []).push(bullet[1]); continue; }
      const quote = /^>\s?(.*)$/.exec(line.trim());
      if (quote) {
        flushParagraph(); flushList();
        blocks.push(h('blockquote', { key: 'q' + blocks.length, style: MD_STYLES.quote }, renderInline(quote[1], 'q' + blocks.length)));
        continue;
      }
      paragraph.push(line.trim());
    }
    flushParagraph(); flushList();
    return blocks;
  }

  /** ISO timestamps are unreadable; show local date and time instead. */
  function formatTime(value) {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    const pad = n => String(n).padStart(2, '0');
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()) +
      ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes());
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
  function DtiPanelIcon({ size }) {
    return h(IconClockOutlineRegular, { size });
  }
