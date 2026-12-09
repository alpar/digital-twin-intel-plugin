  /**
   * Same design language as the settings card: 0.5px separators, 10px card
   * radius, 12px tertiary meta. Kept in one stylesheet so list and detail agree.
   */
  const CSS = `
    /* Width and rhythm copied from CapGen's automation container so the two
       pages read as one product: 1080px cap, centred, fluid gutters. */
    /* Semantic token layer: components reference --ddi-*, never a raw host alias,
       so one override block can retheme the page without touching each rule. */
    .ddi-root {
      /* Base surfaces and text. Every rule below reads --ddi-*, never a raw
         host alias, so one override block rethemes the whole page. */
      --ddi-surface: var(--dsw-alias-bg-base);
      --ddi-surface-alt: var(--dsw-alias-bg-l2);
      --ddi-border: var(--dsw-alias-border-l2);
      --ddi-text: var(--dsw-alias-label-primary);
      --ddi-text-dim: var(--dsw-alias-label-secondary);
      --ddi-text-mute: var(--dsw-alias-label-tertiary);
      --ddi-brand: var(--dsw-alias-brand-primary);
      --ddi-ok: var(--dsw-alias-state-success-primary);
      /* CapGen names the warn token after the label alias, not a -primary one.
         state-warning-primary does not exist in the host palette. */
      --ddi-warn: var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warning-primary));
      /* CapGen names the error token state-error-primary. state-danger-primary
         does not exist in the host palette, so the old name resolved to nothing. */
      --ddi-err: var(--dsw-alias-state-error-primary, var(--dsw-alias-state-danger-primary));
      --ddi-ok-soft: var(--dsw-alias-state-success-tertiary);
      --ddi-surface-sunken: var(--dsw-alias-bg-module-platform);
      --ddi-hover: var(--dsw-alias-interactive-bg-hover);
      /* CapGen semantic roles that DDI was missing. Each keeps a fallback so an
         older host palette still resolves to a sane layer. */
      --ddi-card: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-layer-1));
      --ddi-line: var(--dsw-alias-border-l3, var(--dsw-alias-border-l1));
      --ddi-line-soft: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1));
      --ddi-caption: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary));
      --ddi-field: var(--dsw-alias-bg-module-platform);
      --ddi-business: var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary));
      --ddi-focus: var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
      /* CapGen role aliases kept alongside the DDI-native names, so the eleven
         semantic roles read the same as the CapGen token table. */
      --ddi-muted: var(--dsw-alias-label-tertiary);
      --ddi-success: var(--dsw-alias-state-success-primary);
      --ddi-error: var(--dsw-alias-state-error-primary, var(--dsw-alias-state-danger-primary));
      /* Heatmap ramp: five fixed steps derived from --ddi-ok on the surface
         base, plus an independent failure colour so a failed day never shares a
         hue with low activity. Keeping the mix here lets the dark override
         re-point one surface token instead of every ramp step. */
      --ddi-heat-0: color-mix(in srgb, var(--ddi-text) 13%, var(--ddi-card));
      --ddi-heat-1: color-mix(in srgb, var(--ddi-ok) 30%, var(--ddi-card));
      --ddi-heat-2: color-mix(in srgb, var(--ddi-ok) 52%, var(--ddi-card));
      --ddi-heat-3: color-mix(in srgb, var(--ddi-ok) 76%, var(--ddi-card));
      --ddi-heat-4: var(--ddi-ok);
      --ddi-radius-card: 16px;
      --ddi-radius-panel: 12px;
      --ddi-radius-pill: 999px;
      /* Category palette: one gradient pair and one tag-text colour per task
         category, the same shape CapGen's task tones use. Seven categories
         cannot share the four semantic roles — weekly/research/review would
         all read green and monthly/monitor both amber — so each owns its hue.
         These are brand colours, not surface aliases, so they are literal here
         and referenced as variables everywhere below. */
      --ddi-cat-daily-a: #5b9dff;    --ddi-cat-daily-b: #2563eb;    --ddi-cat-daily-text: #2f6fd0;
      --ddi-cat-weekly-a: #39d7a8;   --ddi-cat-weekly-b: #0d9488;   --ddi-cat-weekly-text: #0f766e;
      --ddi-cat-monthly-a: #ffbd4a;  --ddi-cat-monthly-b: #f97316;  --ddi-cat-monthly-text: #a85a08;
      --ddi-cat-research-a: #84cc16; --ddi-cat-research-b: #4d7c0f; --ddi-cat-research-text: #4d7c0f;
      --ddi-cat-monitor-a: #06b6d4;  --ddi-cat-monitor-b: #0e7490;  --ddi-cat-monitor-text: #0e7490;
      --ddi-cat-review-a: #b18cff;   --ddi-cat-review-b: #7c3aed;   --ddi-cat-review-text: #6d4ac4;
      --ddi-cat-market-a: #f472b6;   --ddi-cat-market-b: #db2777;   --ddi-cat-market-text: #b3246d;
      /* Lighter tag text for dark surfaces: the hues above sit under the 4.5:1
         contrast floor on a near-black card. The tile gradient keeps its pair,
         because white glyphs read on both. */
      --ddi-cat-daily-text-dark: #6ba6ff;    --ddi-cat-weekly-text-dark: #56d9b4;
      --ddi-cat-monthly-text-dark: #ffb45c;  --ddi-cat-research-text-dark: #a3e635;
      --ddi-cat-monitor-text-dark: #22d3ee;  --ddi-cat-review-text-dark: #b79aff;
      --ddi-cat-market-text-dark: #f79bc3;
      /* Glyph colour on a category tile: white reads on every gradient stop. */
      --ddi-on-cat: #fff;
    }
    /* CapGen keys dark mode on a body attribute, DDI on the media query. Support
       both, because the host may set the attribute without the media query
       following. This block sits inside the token layer so it may name host
       aliases directly; every rule below still reads --ddi-*. */
    /* The host's own dark switch. Keep this block in step with the media query
       below: both must re-point the same set of tokens. */
    body[data-ds-dark-theme] .ddi-root {
      --ddi-surface-alt: var(--dsw-alias-bg-l1);
      --ddi-border: var(--dsw-alias-border-l1);
      --ddi-card: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-layer-1));
      --ddi-line: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1));
      --ddi-line-soft: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1));
      --ddi-field: var(--dsw-alias-bg-layer-1);
    }
    @media (prefers-color-scheme: dark) {
      /* line and line-soft must move together: re-pointing only the soft one
         left the stronger rule on a light-only alias and it vanished. */
      .ddi-root { --ddi-surface-alt: var(--dsw-alias-bg-l1); --ddi-border: var(--dsw-alias-border-l1);
        --ddi-card: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-layer-1));
        --ddi-line: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1));
        --ddi-line-soft: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1));
        --ddi-field: var(--dsw-alias-bg-layer-1); }
    }
    .ddi-page { display: flex; flex-direction: column; gap: 18px; height: 100%; min-height: 0; box-sizing: border-box;
      width: min(1080px, 100%); margin: 0 auto; padding: 20px clamp(20px, 3vw, 36px) 0; }
    /* Title + nav header stays put; only the body beneath it scrolls. */
    .ddi-page-scroll { flex: 1 1 auto; min-height: 0; overflow: auto; display: flex; flex-direction: column;
      gap: 18px; padding-bottom: 72px; scrollbar-width: none; -ms-overflow-style: none; }
    .ddi-page-scroll::-webkit-scrollbar { display: none; width: 0; height: 0; }
    .ddi-page-head { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: center; gap: 16px; flex: none; }
    .ddi-page-titles { display: flex; flex-direction: column; gap: 4px; min-width: 0; max-width: 760px; }
    .ddi-page-title { font-size: 18px; font-weight: 700; color: var(--ddi-text); margin: 0; }
    .ddi-page-sub { font-size: 12.5px; line-height: 19px; color: var(--ddi-text-dim); max-width: 760px; }
    .ddi-page-nav { display: flex; justify-content: center; min-width: 0; }
    .ddi-page-actions { display: flex; justify-content: flex-end; align-items: center; gap: 8px; min-width: 0; }
    @media (max-width: 900px) {
      .ddi-page-head { grid-template-columns: minmax(0, 1fr); gap: 10px; }
      .ddi-page-nav { justify-content: flex-start; }
      .ddi-page-actions { justify-content: flex-start; }
    }
    .ddi-page-body { display: flex; flex-direction: column; gap: 8px; }
    /* Fixed column count keeps card widths from jumping as counts change;
       the breakpoints drop to fewer columns before the cards get cramped. */
    /* The board now sits in a split layout, so the stats column is ~700px wide
       even on a large window: a fixed 5-up grid wrapped onto a second row. */
    /* 5 stats must stay on one row inside the ~700px main column, so the floor
       is what decides it: 130px x 5 + 4 gaps fits, 150px does not. */
    /* Six cards now; 126px squeezed every label into two lines. */
    .ddi-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(158px, 1fr)); gap: 8px; }
    .ddi-stats-full { width: 100%; margin-bottom: 12px;
      grid-template-columns: repeat(6, minmax(0, 1fr)); }
    @media (max-width: 1100px) { .ddi-stats-full { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    @media (max-width: 640px) { .ddi-stats-full { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    /* Report list: aligned columns like the run table, one row per report. */
    .ddi-report-list { display: flex; flex-direction: column; border: 0.5px solid var(--ddi-line-soft);
      border-radius: var(--ddi-radius-panel); overflow: hidden; background: var(--ddi-card); }
    .ddi-report-head, .ddi-report-row { display: grid; align-items: center; gap: 12px;
      grid-template-columns: 108px minmax(0, 1fr) 72px 52px; padding: 10px 14px; }
    .ddi-report-head { font-size: 11.5px; color: var(--ddi-text-mute);
      border-bottom: 0.5px solid var(--ddi-border); }
    .ddi-report-head > :last-child, .ddi-report-row > :last-child { text-align: right; }
    .ddi-report-row { min-height: 52px; border-bottom: 0.5px solid var(--ddi-border); }
    .ddi-report-row:last-child { border-bottom: 0; }
    .ddi-report-row:hover { background: var(--ddi-hover); }
    .ddi-report-date { font-size: 12px; color: var(--ddi-text-dim); font-variant-numeric: tabular-nums; }
    .ddi-report-title { font-size: 13px; color: var(--ddi-text); min-width: 0;
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .ddi-report-count { font-size: 12px; color: var(--ddi-text-dim); font-variant-numeric: tabular-nums; }
    .ddi-report-today { background: color-mix(in srgb, var(--ddi-brand) 6%, transparent); }
    @media (max-width: 640px) {
      .ddi-report-head, .ddi-report-row { grid-template-columns: 84px minmax(0, 1fr) 52px; }
      .ddi-report-head > :nth-child(3), .ddi-report-count { display: none; }
    }
    /* Brief cards: mirror the host's timed-session card. A coloured icon tile
       and two chips identify the kind; title and digest sit below as one block.
       Each card is a single button so keyboard and click targets stay equal. */
    .ddi-brief-list { display: flex; flex-direction: column; gap: 10px; }
    .ddi-report-frame { width: 100%; height: 72vh; border: 0; border-radius: 10px; background: var(--ddi-card); }
    .ddi-report-loading { padding: 40px 0; text-align: center; font-size: 13px; color: var(--ddi-caption); }
    .ddi-report-detail { display: flex; flex-direction: column; gap: 10px; }
    .ddi-report-detail-bar { display: flex; align-items: center; gap: 8px; }
    .ddi-detail-spacer { flex: 1 1 auto; min-width: 0; }
    .ddi-report-frame-page { height: calc(100vh - 150px); }
    .ddi-brief-card { display: flex; flex-direction: column; gap: 8px; width: 100%;
      padding: 12px 14px 14px; text-align: left; font: inherit; cursor: pointer;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-card);
      background: var(--ddi-card); transition: border-color .15s, background .15s, transform .15s; }
    .ddi-brief-card:hover { background: var(--ddi-hover); border-color: var(--ddi-line); transform: translateY(-1px); }
    .ddi-brief-card:focus-visible { outline: 2px solid var(--ddi-focus); outline-offset: 2px; }
    .ddi-brief-top { display: flex; align-items: center; gap: 8px; min-width: 0; }
    /* One icon family for reports, tasks, templates and details. A coloured
       tile carries a line glyph; the category palette supplies both gradient
       stops so every surface reads the same category the same way. */
    .ddi-kind-icon { display: inline-grid; place-items: center; flex: none;
      width: 30px; height: 30px; border-radius: 9px; color: var(--ddi-on-cat);
      background: linear-gradient(135deg, var(--cat-a, var(--ddi-cat-daily-a)), var(--cat-b, var(--ddi-cat-daily-b)));
      box-shadow: inset 0 1px 0 rgb(255 255 255 / .22), 0 1px 2px rgb(0 0 0 / .08); }
    .ddi-kind-icon svg { width: 16px; height: 16px; display: block; }
    .ddi-kind-icon.sm { width: 22px; height: 22px; border-radius: 7px; }
    .ddi-kind-icon.sm svg { width: 13px; height: 13px; }
    .ddi-kind-icon.lg { width: 40px; height: 40px; border-radius: 12px; }
    .ddi-kind-icon.lg svg { width: 21px; height: 21px; }
    /* One category palette drives the icon tile and the category tag, so a row's
       tag always matches its icon. Seven categories need seven hues: mapping
       them onto the four semantic roles collapsed weekly/research/review into
       one green and monthly/monitor into one amber. The colours live in the
       token layer above; these rules only bind a category to its three vars. */
    .ddi-kind-icon.daily,    .ddi-cat-daily    { --cat-a: var(--ddi-cat-daily-a);    --cat-b: var(--ddi-cat-daily-b);    --cat-text: var(--ddi-cat-daily-text); }
    .ddi-kind-icon.weekly,   .ddi-cat-weekly   { --cat-a: var(--ddi-cat-weekly-a);   --cat-b: var(--ddi-cat-weekly-b);   --cat-text: var(--ddi-cat-weekly-text); }
    .ddi-kind-icon.monthly,  .ddi-cat-monthly  { --cat-a: var(--ddi-cat-monthly-a);  --cat-b: var(--ddi-cat-monthly-b);  --cat-text: var(--ddi-cat-monthly-text); }
    .ddi-kind-icon.research, .ddi-cat-research { --cat-a: var(--ddi-cat-research-a); --cat-b: var(--ddi-cat-research-b); --cat-text: var(--ddi-cat-research-text); }
    .ddi-kind-icon.monitor,  .ddi-cat-monitor  { --cat-a: var(--ddi-cat-monitor-a);  --cat-b: var(--ddi-cat-monitor-b);  --cat-text: var(--ddi-cat-monitor-text); }
    .ddi-kind-icon.review,   .ddi-cat-review   { --cat-a: var(--ddi-cat-review-a);   --cat-b: var(--ddi-cat-review-b);   --cat-text: var(--ddi-cat-review-text); }
    .ddi-kind-icon.market,   .ddi-cat-market   { --cat-a: var(--ddi-cat-market-a);   --cat-b: var(--ddi-cat-market-b);   --cat-text: var(--ddi-cat-market-text); }
    /* Dark surfaces need lighter tag text: the light hues above sit under the
       4.5:1 contrast floor on a near-black card. CapGen re-points the same table
       for its dark theme, so this mirrors it. The tile gradient is unchanged —
       white glyphs already read on both. */
    body[data-ds-dark-theme] .ddi-cat-daily    { --cat-text: var(--ddi-cat-daily-text-dark); }
    body[data-ds-dark-theme] .ddi-cat-weekly   { --cat-text: var(--ddi-cat-weekly-text-dark); }
    body[data-ds-dark-theme] .ddi-cat-monthly  { --cat-text: var(--ddi-cat-monthly-text-dark); }
    body[data-ds-dark-theme] .ddi-cat-research { --cat-text: var(--ddi-cat-research-text-dark); }
    body[data-ds-dark-theme] .ddi-cat-monitor  { --cat-text: var(--ddi-cat-monitor-text-dark); }
    body[data-ds-dark-theme] .ddi-cat-review   { --cat-text: var(--ddi-cat-review-text-dark); }
    body[data-ds-dark-theme] .ddi-cat-market   { --cat-text: var(--ddi-cat-market-text-dark); }
    @media (prefers-color-scheme: dark) {
      .ddi-cat-daily    { --cat-text: var(--ddi-cat-daily-text-dark); }
      .ddi-cat-weekly   { --cat-text: var(--ddi-cat-weekly-text-dark); }
      .ddi-cat-monthly  { --cat-text: var(--ddi-cat-monthly-text-dark); }
      .ddi-cat-research { --cat-text: var(--ddi-cat-research-text-dark); }
      .ddi-cat-monitor  { --cat-text: var(--ddi-cat-monitor-text-dark); }
      .ddi-cat-review   { --cat-text: var(--ddi-cat-review-text-dark); }
      .ddi-cat-market   { --cat-text: var(--ddi-cat-market-text-dark); }
    }
    .ddi-brief-kind { font-size: 13px; font-weight: 600; color: var(--ddi-text); white-space: nowrap; }
    .ddi-brief-top .ddi-cat { font-size: 11.5px; height: 18px; }
    .ddi-brief-spacer { flex: 1 1 auto; min-width: 0; }
    .ddi-brief-time { font-size: 12px; color: var(--ddi-caption); white-space: nowrap;
      font-variant-numeric: tabular-nums; }
    .ddi-brief-open { display: grid; place-items: center; flex: none;
      width: 24px; height: 24px; border-radius: 7px; font-size: 14px;
      color: var(--ddi-text-dim); border: 0.5px solid var(--ddi-line-soft);
      background: var(--ddi-surface); }
    .ddi-brief-title { font-size: 16px; font-weight: 650; line-height: 22px;
      color: var(--ddi-text); overflow: hidden; text-overflow: ellipsis;
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
    .ddi-brief-summary { font-size: 13.5px; line-height: 20px; color: var(--ddi-text-dim);
      overflow: hidden; text-overflow: ellipsis; display: -webkit-box;
      -webkit-line-clamp: 6; -webkit-box-orient: vertical; }
    @media (max-width: 640px) {
      .ddi-brief-card { padding: 10px 12px 12px; }
      .ddi-brief-title { font-size: 15px; }
    }
    /* A five-column task row cannot fit a phone: drop the time and status
       columns, keeping the pick box, the title and the actions. */
    @media (max-width: 760px) {
      /* A fixed 96px label leaves no room for the value on a phone. */
      .ddi-kv { flex-direction: column; gap: 2px; }
      .ddi-k { width: auto; }
      .ddi-task-row { grid-template-columns: 24px 38px minmax(0, 1fr) auto; gap: 10px; }
      .ddi-task-sched, .ddi-task-next { display: none; }
      .ddi-table-head { grid-template-columns: 24px 38px minmax(0, 1fr) auto; }
      .ddi-table-head > span:nth-child(4), .ddi-table-head > span:nth-child(5) { display: none; }
    }
    /* Stats are panels, so they share the panel family's rule, radius and
       padding; only the type scale differs. */
    .ddi-stat { display: flex; flex-direction: column; gap: 2px; min-height: 66px;
      padding: 12px 14px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-panel);
      background: var(--ddi-card); transition: border-color .15s, background .15s, transform .15s; }
    .ddi-stat-btn { padding: 0; text-align: left; font: inherit; cursor: pointer;
      display: block; width: 100%; background: transparent; border: 0; }
    .ddi-stat-btn:hover .ddi-stat { border-color: var(--ddi-line); background: var(--ddi-hover); transform: translateY(-1px); }
    .ddi-stat-btn:focus-visible .ddi-stat { outline: 2px solid var(--ddi-focus); outline-offset: 2px; }
    .ddi-stat-label { display: flex; align-items: center; gap: 4px;
      font-size: 11.5px; line-height: 17px; color: var(--ddi-caption); }
    .ddi-stat-value { font-size: 23px; font-weight: 600; line-height: 28px;
      color: var(--ddi-text); font-variant-numeric: tabular-nums; }
    .ddi-stat-err { color: var(--ddi-err); }
    .ddi-stat-ok { color: var(--ddi-ok); }
    /* Three overview cards use a smaller headline so the value fits. */
    .ddi-stat-value-sm { font-size: 17px; line-height: 22px; }
    .ddi-stat-hint { margin-top: 1px; font-size: 11px; color: var(--ddi-text-mute);
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    /* A small category chip: the label alone did not separate a daily report
       from a monitor task when scanning the list. */
    .ddi-cat { display: inline-flex; align-items: center; height: 17px; padding: 0 6px;
      border-radius: 999px; font-size: 10.5px; font-weight: 500;
      background: color-mix(in srgb, var(--cat-text, var(--ddi-cat-daily-text)) 12%, var(--ddi-card));
      color: var(--cat-text, var(--ddi-cat-daily-text)); }
    .ddi-task-row { display: grid; grid-template-columns: 24px 38px minmax(0,1.8fr) 168px 150px 120px;
      align-items: center; gap: 14px; padding: 11px 16px; min-height: 57px;
      position: relative;
      border-top: 0.5px solid var(--ddi-line-soft);
      background: var(--ddi-card); transition: background .15s; }
    /* The table header already rules the top of the list, so the first row drops
       its top divider instead of doubling the line (CapGen .capital-automation-trow). */
    .ddi-table-head + .ddi-task-row { border-top: 0; }
    .ddi-task-main { cursor: pointer; }
    /* Hover the clickable title and lift the whole row, matching the report
       cards' .ddi-card-click:hover affordance. */
    .ddi-task-row:has(.ddi-task-main:hover) { background: var(--ddi-hover); }
    .ddi-task-row:hover, .ddi-task-row:focus-within { z-index: 5; }
    /* The row is a four-column grid, so the wrapper dissolves and its children
       land in columns two and three; the action group takes column four. */
    .ddi-task-cols { display: contents; }
    .ddi-task-actions { display: flex; align-items: center; justify-content: flex-end;
      gap: 8px; min-width: 0; }
    .ddi-task-time { justify-self: start; font-size: 12px; color: var(--ddi-text-mute); white-space: nowrap; }
    .ddi-task-iconcell { display: flex; align-items: center; justify-content: center; }
    .ddi-task-titleblock { display: flex; flex-direction: column; gap: 3px; min-width: 0; cursor: pointer; }
    .ddi-task-namerow { display: flex; align-items: center; gap: 8px; min-width: 0; flex-wrap: wrap; }
    .ddi-task-namerow .ddi-card-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 100%; }
    .ddi-tag { display: inline-flex; align-items: center; height: 17px; padding: 0 6px; border-radius: 6px;
      font-size: 10.5px; color: var(--ddi-text-mute); background: var(--ddi-surface-alt); border: 0.5px solid var(--ddi-line-soft); }
    .ddi-task-desc { font-size: 12px; line-height: 17px; color: var(--ddi-text-dim);
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .ddi-task-sched, .ddi-task-next { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .ddi-task-sched-trigger, .ddi-task-next-at { font-size: 12px; color: var(--ddi-text);
      font-variant-numeric: tabular-nums; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .ddi-task-sched-zone, .ddi-task-next-rel { font-size: 11px; color: var(--ddi-caption); }
    .ddi-task-statuscell { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .ddi-row-gap { display: flex; align-items: center; gap: 8px; flex: none; }
    .ddi-detail { display: flex; flex-direction: column; gap: 12px; }
    .ddi-detail-head { display: flex; flex-direction: column; gap: 4px; }
    /* Identity block: an icon tile anchors the header the way the reference page
       does; without it the detail view opened on a bare line of text. */
    .ddi-detail-identity { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
    .ddi-detail-icon { display: grid; place-items: center; flex: none;
      width: 40px; height: 40px; border-radius: 12px; font-size: 18px;
      background: color-mix(in srgb, var(--ddi-business) 12%, var(--ddi-card));
      color: var(--ddi-business); }
    .ddi-detail-heading { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
    .ddi-detail-namerow { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .ddi-detail-sub { font-size: 12px; line-height: 18px; color: var(--ddi-text-dim);
      overflow: hidden; text-overflow: ellipsis; display: -webkit-box;
      -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
    .ddi-detail-title { font-size: 16px; font-weight: 600; color: var(--ddi-text); margin: 0; }
    .ddi-detail-pane { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-panel);
      background: var(--ddi-card); }
    .ddi-kv { display: flex; gap: 12px; align-items: flex-start; padding: 8px 0;
      border-bottom: 0.5px solid var(--ddi-border); }
    .ddi-k { font-size: 12px; color: var(--ddi-text-mute); width: 96px; flex: none; }
    .ddi-v { font-size: 13px; color: var(--ddi-text); word-break: break-word; }
    .ddi-tasks-page { display: flex; flex-direction: column; gap: 18px; }
    /* Search pill mirrors CapGen: icon + transparent input, blue border on focus. */
    .ddi-task-filters { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px; }
    .ddi-search { display: inline-flex; align-items: center; gap: 6px; box-sizing: border-box; height: 30px; padding: 0 9px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: 999px; background: var(--ddi-card); color: var(--ddi-muted);
      margin-left: 0; }
    .ddi-search:focus-within { border-color: var(--ddi-brand); box-shadow: 0 0 0 2px color-mix(in srgb, var(--ddi-brand) 20%, transparent); }
    .ddi-search svg { flex: none; color: var(--ddi-muted); }
    .ddi-search input { width: 140px; min-width: 0; padding: 0; border: 0; outline: 0; background: transparent; color: var(--ddi-text); font: inherit; font-size: 12px; }
    .ddi-search input::placeholder { color: var(--ddi-caption); }
    /* Type filter: a CapGen-style pill dropdown sitting just before the search. */
    .ddi-type-filter-wrap { position: relative; display: inline-flex; align-items: center; margin-left: auto; }
    .ddi-type-filter { appearance: none; -webkit-appearance: none; height: 30px; padding: 0 28px 0 12px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: 999px; background: var(--ddi-card); color: var(--ddi-text);
      font: inherit; font-size: 12px; cursor: pointer; }
    .ddi-type-filter:hover { border-color: var(--ddi-line); }
    .ddi-type-filter:focus-visible { outline: 2px solid color-mix(in srgb, var(--ddi-brand) 22%, transparent); outline-offset: 0; border-color: var(--ddi-brand); }
    .ddi-type-filter-chev { position: absolute; right: 10px; pointer-events: none; color: var(--ddi-muted); }
    .ddi-filter-row { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; }
    /* Same chip language as the runs page filter (.ddi-run-filter): a transparent
       pill that tints on hover and reads as a filled accent when active. */
    .ddi-filter { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 28px; padding: 0 10px;
      border: 0; border-radius: 999px; background: transparent; color: var(--ddi-text-mute); font: inherit;
      font-size: 12px; line-height: 28px; cursor: pointer; transition: background .15s, color .15s, box-shadow .15s; }
    .ddi-filter:hover { background: var(--ddi-hover); color: var(--ddi-text); }
    .ddi-filter-on, .ddi-filter[aria-pressed="true"] { background: color-mix(in srgb, var(--ddi-business) 11%, var(--ddi-card));
      box-shadow: inset 0 0 0 .5px color-mix(in srgb, var(--ddi-business) 28%, transparent); color: var(--ddi-business); font-weight: 600; }
    .ddi-board-filter { margin: 0; }
    /* Pinned to the right end of the board filter row. */
    .ddi-force-refresh { margin-left: auto; }
    .ddi-board-head { display: flex; flex-direction: column; gap: 14px; }
    .ddi-runs-page { display: flex; flex-direction: column; gap: 14px; }
    /* CapGen draws runs as one continuous list: a rule between rows, not a
       stack of separate cards, so a long history reads as a timeline. */
    /* Must outrank the base .ddi-card rule; otherwise its align-items:center
       collapses the detail panel into a narrow centered column. */
    .ddi-card.ddi-run-row { display: flex; flex-direction: column; align-items: stretch;
      justify-content: flex-start; gap: 0; width: 100%; padding: 0;
      border-bottom: 0.5px solid var(--ddi-line); transition: background .15s; }
    .ddi-card.ddi-run-row:last-child { border-bottom: 0; }
    .ddi-card.ddi-run-row:hover { background: var(--ddi-hover); }
    /* Runs page header: title + hint, with the status filter as counted chips. */
    .ddi-runs-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
    .ddi-runs-headtext { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .ddi-runs-title { font-size: 14px; font-weight: 600; color: var(--ddi-text); margin: 0; }
    .ddi-runs-hint { font-size: 11.5px; color: var(--ddi-caption); }
    .ddi-run-filters { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; }
    .ddi-run-filter { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 28px; padding: 0 10px; border: 0; border-radius: 999px; background: transparent; color: var(--ddi-text-mute); font: inherit; font-size: 12px; line-height: 28px; cursor: pointer; transition: background .15s, color .15s, box-shadow .15s; }
    .ddi-run-filter:hover { background: var(--ddi-hover); color: var(--ddi-text); }
    .ddi-run-filter[aria-pressed="true"] { background: color-mix(in srgb, var(--ddi-business) 11%, var(--ddi-card)); box-shadow: inset 0 0 0 .5px color-mix(in srgb, var(--ddi-business) 28%, transparent); color: var(--ddi-business); font-weight: 600; }
    .ddi-run-filter:focus-visible { outline: 2px solid var(--ddi-focus); outline-offset: 1px; }
    .ddi-run-filtercount { display: inline-flex; align-items: center; justify-content: center; min-width: 17px; height: 17px; padding: 0 4px; border-radius: 999px; background: color-mix(in srgb, currentColor 13%, transparent); font-size: 10.5px; line-height: 17px; font-variant-numeric: tabular-nums; }
    .ddi-run-filter[aria-pressed="true"] .ddi-run-filtercount { background: var(--ddi-business); color: var(--ddi-surface); }
    .ddi-run-summary { display: grid; grid-template-columns: minmax(0,1fr) auto;
      align-items: center; gap: 14px; padding: 12px 14px; cursor: pointer; }
    .ddi-run-main { display: flex; flex-direction: column; gap: 4px; min-width: 0; width: 100%; }
    .ddi-run-titleline { display: flex; align-items: center; gap: 8px; min-width: 0; flex-wrap: wrap; }
    .ddi-run-metaline { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 14px; margin-top: 2px; }
    .ddi-run-meta { font-size: 11px; line-height: 17px; color: var(--ddi-caption); font-variant-numeric: tabular-nums; }
    .ddi-run-headactions { display: flex; align-items: center; gap: 8px; flex: none; justify-self: end; }
    .ddi-run-status { display: inline-flex; align-items: center; gap: 5px;
      font-size: 11.5px; font-weight: 500; line-height: 18px; color: var(--ddi-text-dim); }
    .ddi-run-status[data-status="succeeded"] { color: var(--ddi-ok); }
    .ddi-run-status[data-status="failed"], .ddi-run-status[data-status="timed_out"], .ddi-run-status[data-status="canceled"], .ddi-run-status[data-status="blocked_requires_user"], .ddi-run-status[data-status="unknown_after_restart"] { color: var(--ddi-err); }
    .ddi-run-status[data-status="queued"], .ddi-run-status[data-status="starting"], .ddi-run-status[data-status="running"] { color: var(--ddi-business); }
    .ddi-run-statusdot { width: 5px; height: 5px; border-radius: 50%; background: currentColor; flex: none; }
    .ddi-run-errorbadge { box-sizing: border-box; display: inline-flex; align-items: center; gap: 4px; height: 20px; padding: 0 8px; border: 0.5px solid color-mix(in srgb, currentColor 38%, var(--ddi-line-soft)); border-radius: 999px; background: color-mix(in srgb, currentColor 8%, var(--ddi-card)); color: var(--ddi-warn); font: inherit; font-size: 11px; font-weight: 500; line-height: 18px; white-space: nowrap; cursor: pointer; }
    .ddi-run-errorbadge:hover { background: color-mix(in srgb, currentColor 14%, var(--ddi-card)); }
    .ddi-run-errorbadge[data-tone="error"] { color: var(--ddi-err); }
    .ddi-run-errorchev { font-size: 9px; }
    .ddi-run-errors { display: flex; flex-direction: column; gap: 8px; margin: 0 14px 12px; padding: 9px 11px; border: 0.5px solid var(--ddi-line-soft); border-radius: 10px; background: var(--ddi-surface-alt); max-height: 420px; overflow: auto; }
    .ddi-run-error { display: grid; grid-template-columns: 6px minmax(0,1fr) auto; align-items: start; gap: 8px; color: var(--ddi-text-dim); font-size: 11.5px; line-height: 17px; }
    .ddi-run-errordot { width: 6px; height: 6px; margin-top: 5px; border-radius: 50%; background: var(--ddi-warn); flex: none; }
    .ddi-run-error[data-severity="error"] .ddi-run-errordot { background: var(--ddi-err); }
    .ddi-run-errorbody { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .ddi-run-errorhead { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; min-width: 0; }
    .ddi-run-errortool { color: var(--ddi-text); font-size: 11px; font-weight: 600; font-family: ui-monospace, SFMono-Regular, monospace; }
    .ddi-run-errorcall { color: var(--ddi-caption); font-size: 10.5px; font-family: ui-monospace, SFMono-Regular, monospace; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 100%; }
    .ddi-run-errormessage { min-width: 0; overflow-wrap: anywhere; white-space: pre-wrap; }
    .ddi-run-errormessage.ddi-clamped { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; cursor: pointer; }
    .ddi-run-errormore { align-self: flex-start; padding: 0; border: 0; background: none; color: var(--ddi-business); font: inherit; font-size: 10.5px; cursor: pointer; }
    .ddi-run-errorcode { max-width: 200px; overflow: hidden; color: var(--ddi-caption); font-size: 10.5px; line-height: 16px; text-overflow: ellipsis; white-space: nowrap; font-family: ui-monospace, SFMono-Regular, monospace; }
    .ddi-btn-danger { color: var(--ddi-err); border-color: color-mix(in srgb, var(--ddi-err) 40%, var(--ddi-line-soft)); }
    .ddi-btn-danger:hover { background: color-mix(in srgb, var(--ddi-err) 10%, var(--ddi-card)); }
    /* The live strip: one soft panel, one row per running task. The tint is a
       wash of the accent rather than a warning border — a run in progress is a
       normal state, not a problem to flag. */
    .ddi-running-list { display: flex; flex-direction: column; gap: 10px; margin-bottom: 10px;
      padding: 12px 14px; border: 0.5px solid color-mix(in srgb, var(--ddi-business) 30%, var(--ddi-line-soft));
      border-radius: 14px; background: color-mix(in srgb, var(--ddi-business) 7%, var(--ddi-card)); }
    .ddi-running-row { display: flex; flex-wrap: wrap; align-items: center; gap: 10px;
      width: 100%; min-width: 0; }
    .ddi-running-live { display: inline-flex; align-items: center; gap: 6px; flex: none;
      color: var(--ddi-business); font-size: 12px; line-height: 16px; }
    .ddi-live-dot { width: 7px; height: 7px; border-radius: 50%; flex: none;
      background: currentColor; animation: ddi-pulse 1.6s ease-in-out infinite; }
    .ddi-running-title { min-width: 0; max-width: 100%; overflow: hidden; text-overflow: ellipsis;
      white-space: nowrap; padding: 0; border: 0; background: transparent; color: var(--ddi-text);
      font: inherit; font-size: 13px; font-weight: 500; text-align: left; cursor: pointer; }
    .ddi-running-title:hover { color: var(--ddi-business); }
    .ddi-running-title:focus-visible { outline: 2px solid var(--ddi-business); outline-offset: 2px; border-radius: 4px; }
    .ddi-running-meta { color: var(--ddi-caption); font-size: 12px; white-space: nowrap; }
    .ddi-running-actions { display: flex; flex: none; align-items: center; gap: 8px; margin-left: auto; }
    @media (prefers-reduced-motion: reduce) { .ddi-live-dot { animation: none; } }
    @keyframes ddi-pulse { 0%, 100% { opacity: 1 } 50% { opacity: 0.25 } }
    .ddi-modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.35);
      display: flex; align-items: center; justify-content: center; z-index: 60; padding: 24px; }
    .ddi-modal { background: var(--ddi-card); border-radius: var(--ddi-radius-panel); padding: 20px;
      width: min(560px, 100%); max-height: 86vh; overflow: auto;
      display: flex; flex-direction: column; gap: 12px;
      border: 0.5px solid var(--ddi-border); }
    .ddi-modal-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .ddi-modal-new { width: min(640px, 100%); }
    .ddi-modal-title { flex: 1; font-size: 15px; font-weight: 600; }
    .ddi-modal-actions { display: flex; justify-content: flex-end; gap: 8px; padding-top: 4px; }
    .ddi-modal-headline { display: flex; align-items: center; gap: 10px; }
    .ddi-modal-section { display: flex; flex-direction: column; gap: 6px; }
    .ddi-modal-content, .ddi-modal-form { display: flex; flex-direction: column; gap: 12px; }
    .ddi-prompt-toolbar { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; font-size: 12px; color: var(--ddi-text-dim); }
    .ddi-skeleton { display: flex; flex-direction: column; gap: 10px; padding: 12px 0; }
    .ddi-skeleton-row { display: flex; flex-direction: column; gap: 6px; padding: 12px 14px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-card);
      background: var(--ddi-card); }
    .ddi-skeleton-bar { height: 10px; border-radius: 4px; background: var(--ddi-surface-alt);
      animation: ddi-shimmer 1.5s ease-in-out infinite; }
    .ddi-skeleton-lg { width: 42%; }
    .ddi-skeleton-sm { width: 68%; height: 8px; }
    @keyframes ddi-shimmer { 0%, 100% { opacity: 0.55 } 50% { opacity: 1 } }
