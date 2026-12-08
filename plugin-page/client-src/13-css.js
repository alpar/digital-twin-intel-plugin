    /* P6 page skeletons: full-layout placeholders painted synchronously before
       the first fetch resolves. The base Skeleton above remains the small atom. */
    .ddi-skel { display: flex; flex-direction: column; gap: 14px; padding: 6px 0; }
    .ddi-skel-bar { height: 10px; border-radius: 4px; background: var(--ddi-surface-alt);
      animation: ddi-shimmer 1.5s ease-in-out infinite; }
    .ddi-skel-stats { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 10px; }
    .ddi-skel-stat { min-height: 64px; padding: 12px 14px; display: flex; flex-direction: column; gap: 9px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-panel); background: var(--ddi-card); }
    .ddi-skel-split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(280px, 320px);
      gap: 20px; align-items: start; }
    .ddi-skel-main, .ddi-skel-side { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
    .ddi-skel-card { padding: 14px; display: flex; flex-direction: column; gap: 9px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-card); background: var(--ddi-card); }
    .ddi-skel-card-head { display: flex; align-items: center; gap: 8px; }
    .ddi-skel-chip { width: 42px; height: 14px; border-radius: 999px; background: var(--ddi-surface-alt); flex: none; }
    .ddi-skel-filters { display: flex; align-items: center; gap: 8px; }
    .ddi-skel-filter { width: 64px; height: 26px; border-radius: 999px; background: var(--ddi-surface-alt); }
    .ddi-skel-search { flex: 1; max-width: 260px; height: 26px; border-radius: 8px; background: var(--ddi-surface-alt); }
    .ddi-skel-thead { height: 30px; border-radius: 6px; background: var(--ddi-surface-alt); }
    .ddi-skel-trow { display: grid; grid-template-columns: 24px 38px minmax(0,1.8fr) minmax(0,1fr) minmax(0,1fr) minmax(0,0.8fr);
      gap: 10px; align-items: center; padding: 12px 14px; border: 0.5px solid var(--ddi-line-soft);
      border-radius: var(--ddi-radius-card); background: var(--ddi-card); }
    .ddi-skel-heat { height: 180px; border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-panel);
      background: var(--ddi-card); }
    .ddi-skel-run { padding: 14px; display: flex; flex-direction: column; gap: 9px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-card); background: var(--ddi-card); }
    .ddi-skel-detail-head { display: flex; flex-direction: column; gap: 10px; padding: 8px 0 4px; }
    .ddi-skel-body { gap: 12px; }
    .ddi-skel-line-row { display: flex; align-items: center; gap: 14px; }
    .ddi-skel-article { display: flex; flex-direction: column; gap: 12px; padding: 22px 26px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-card); background: var(--ddi-card); }
    .ddi-skel-article-body { display: flex; flex-direction: column; gap: 10px; padding-top: 8px; }
    .ddi-state-with-error { display: flex; flex-direction: column; gap: 12px; }
    /* Motion preference is global: every shimmer/pulse stops, not just the base
       skeleton, otherwise the newer page skeletons would still animate. */
    @media (prefers-reduced-motion: reduce) {
      .ddi-skel-bar, [class*="ddi-skel"] .ddi-skel-bar, .ddi-skeleton-bar,
      .ddi-skel-chip, .ddi-skel-filter, .ddi-skel-search, .ddi-skel-thead,
      .ddi-live-dot { animation: none !important; }
    }
    .ddi-health { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px; position: relative;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-panel);
      background: var(--ddi-card); }
    .ddi-health-inrail { padding: 0; border: 0; background: transparent; }
    .ddi-health-chips { display: flex; flex-wrap: wrap; gap: 8px; }
    .ddi-health-chip { display: inline-flex; align-items: baseline; gap: 6px; padding: 5px 10px;
      border: 0.5px solid var(--ddi-border); border-radius: 999px; font-size: 12px; }
    .ddi-health-num { font-weight: 600; color: var(--ddi-text); }
    .ddi-health-label { color: var(--ddi-text-mute); }
    .ddi-health-block { display: flex; flex-direction: column; gap: 4px; padding-top: 6px; }
    .ddi-health-title { font-size: 12px; color: var(--ddi-text-mute); }
    .ddi-health-row { display: flex; align-items: center; gap: 10px; font-size: 12.5px; padding: 3px 0; }
    .ddi-health-name { color: var(--ddi-text); }
    /* The trailing meta (a date) sits flush right so the three rail lists line
       up on one column instead of trailing the title. */
    .ddi-health-row .ddi-card-meta { margin-left: auto; text-align: right; }
    .ddi-pager { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 0; }
    .ddi-reports-page { display: flex; flex-direction: column; gap: 12px; }
    .ddi-card-today { border-color: var(--ddi-brand); }
    .ddi-split { display: grid; grid-template-columns: minmax(0,1fr) minmax(280px, 320px); gap: 20px; align-items: start; }
    .ddi-split-main { min-width: 0; }
    /* The rail stacks panels; the heatmap and the health block sit side by side
       in one column, so the rail needs its own vertical rhythm. */
    .ddi-split-rail { display: flex; flex-direction: column; gap: 12px; min-width: 0;
      position: sticky; top: 12px; }
    .ddi-rail { display: flex; flex-direction: column; gap: 10px; padding: 12px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-panel);
      background: var(--ddi-card); position: sticky; top: 12px; }
    .ddi-rail-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .ddi-rail-toggle { border: 0; background: transparent; cursor: pointer; font-size: 15px;
      color: var(--ddi-text-mute); padding: 2px 6px; }
    .ddi-rail-chips { display: flex; flex-wrap: wrap; gap: 6px; }
    .ddi-rail-block { display: flex; flex-direction: column; gap: 4px; padding-top: 8px;
      border-top: 0.5px solid var(--ddi-border); }
    /* Rail titles lead each block; the shared 26px gap read as a hole at the
       very top of the rail, so the rail uses a tighter 6px. */
    .ddi-rail .ddi-section-label { margin-top: 6px; }
    .ddi-rail-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 12px; }
    .ddi-rail-link { border: 0; background: transparent; cursor: pointer; text-align: left;
      font-size: 12.5px; color: var(--ddi-brand); padding: 3px 0; }
    @media (max-width: 900px) { .ddi-split { grid-template-columns: minmax(0,1fr); } }
    .ddi-menu-wrap { position: relative; }
    .ddi-menu-btn { display: inline-grid; place-items: center; min-width: 26px; height: 24px;
      border: 0; border-radius: 6px; background: transparent; cursor: pointer;
      font-size: 15px; line-height: 1; color: var(--ddi-text-mute); padding: 0 4px; transition: background .15s, color .15s; }
    .ddi-menu-btn:hover, .ddi-menu-btn[aria-expanded="true"] { background: var(--ddi-hover); color: var(--ddi-text); }
    /* Dropdown menu, CapGen style: a rounded card of icon+label rows, a hairline
       divider before the destructive/hibernate group, and a hover tint per row. */
    .ddi-menu { position: absolute; right: 0; top: calc(100% + 6px); z-index: 30; min-width: 200px;
      display: flex; flex-direction: column; padding: 6px;
      background: var(--ddi-card); border: 0.5px solid var(--ddi-line-soft);
      border-radius: 12px; box-shadow: 0 12px 32px rgba(15,17,21,.16), 0 2px 6px rgba(15,17,21,.08); }
    .ddi-menu-item { display: flex; align-items: center; gap: 10px; width: 100%;
      border: 0; background: transparent; cursor: pointer; text-align: left; font: inherit;
      font-size: 13px; line-height: 20px; color: var(--ddi-text); padding: 8px 10px; border-radius: 8px;
      transition: background .15s, color .15s; }
    .ddi-menu-item:hover, .ddi-menu-item:focus-visible { background: var(--ddi-hover); outline: none; }
    .ddi-menu-icon { display: inline-flex; flex: none; width: 18px; height: 18px; color: var(--ddi-text-mute); }
    .ddi-menu-icon svg { width: 18px; height: 18px; display: block; }
    .ddi-menu-item:hover .ddi-menu-icon { color: var(--ddi-text); }
    .ddi-menu-sep { height: 1px; margin: 6px 6px; background: var(--ddi-line-soft); }
    .ddi-menu-danger { color: var(--ddi-err); }
    .ddi-menu-danger .ddi-menu-icon { color: var(--ddi-err); }
    .ddi-menu-danger:hover, .ddi-menu-danger:focus-visible { background: color-mix(in srgb, var(--ddi-err) 10%, var(--ddi-card)); }
    .ddi-empty-actions { display: flex; align-items: center; gap: 12px; padding-top: 12px; }
    /* Table container mirrors CapGen's .capital-automation-table: one card with
       a single outer border, the header ruled by the soft line. */
    /* Menus fly out of the row; clipping the table cuts them off on the last rows. */
    .ddi-table { overflow: visible; border: 0.5px solid var(--ddi-line-soft);
      border-radius: var(--ddi-radius-card); background: var(--ddi-card); }
    .ddi-th { border: 0; background: transparent; padding: 0; font: inherit;
      font-size: 11.5px; color: var(--ddi-caption); cursor: pointer; text-align: left; }
    .ddi-th:hover { color: var(--ddi-text); }
    .ddi-th-on { color: var(--ddi-text); font-weight: 500; }
    .ddi-th-on::after { content: ' ↓'; font-size: 10px; }
    /* These tracks must match .ddi-task-row exactly: the header labels sit over
       the row cells, so a different ratio drifts every label off its column. */
    .ddi-table-head { display: grid; grid-template-columns: 24px 38px minmax(0,1.8fr) 168px 150px 120px;
      align-items: center; gap: 14px; padding: 8px 16px; font-size: 11.5px; color: var(--ddi-caption);
      border-bottom: 0.5px solid var(--ddi-line-soft); }
    /* Page-level banner: a host-wide problem (storage down, load failed) has to
       surface once at the top, not only inside the block that noticed it. */
    .ddi-banner { display: flex; align-items: center; gap: 8px; box-sizing: border-box;
      width: 100%; padding: 10px 13px; border: 0.5px solid var(--ddi-line-soft);
      border-radius: var(--ddi-radius-panel); background: var(--ddi-card);
      color: var(--ddi-text-dim); font-size: 12px; line-height: 19px; }
    .ddi-banner-warn { border-color: color-mix(in srgb, var(--ddi-warn) 38%, var(--ddi-line-soft)); color: var(--ddi-warn); }
    .ddi-banner-err { border-color: color-mix(in srgb, var(--ddi-err) 38%, var(--ddi-line-soft)); color: var(--ddi-err); }
    .ddi-banner-text { flex: 1; min-width: 0; }
    .ddi-banner-close { display: grid; place-items: center; flex: none; width: 20px; height: 20px; padding: 0;
      border: 0; border-radius: 6px; background: transparent; color: inherit; font-size: 15px; line-height: 1;
      cursor: pointer; opacity: .7; }
    .ddi-banner-close:hover { opacity: 1; background: color-mix(in srgb, currentColor 12%, transparent); }
    .ddi-pick { width: 14px; height: 14px; margin: 0; cursor: pointer; accent-color: var(--ddi-business); }
    .ddi-row-picked { background: var(--ddi-hover); }
    .ddi-bulk-bar { display: flex; align-items: center; gap: 8px; padding: 8px 12px;
      border: 0.5px solid var(--ddi-business); border-radius: var(--ddi-radius-card);
      background: color-mix(in srgb, var(--ddi-business) 8%, transparent); }
    .ddi-detail-titlerow { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .ddi-action { display: inline-flex; align-items: center; gap: 8px; }
    .ddi-action-error { font-size: 11.5px; color: var(--ddi-err); }
    /* Field-level validation: the message sits under its own control, and the
       control takes a red ring so the eye lands on the right field. */
    .ddi-field-error { font-size: 11.5px; line-height: 17px; color: var(--ddi-err); }
    .ddi-input[aria-invalid="true"], .ddi-textarea[aria-invalid="true"] { border-color: var(--ddi-err); }
    .ddi-modal-headline[data-invalid="true"] .ddi-input { border-color: var(--ddi-err); }
    /* The form reads in two columns: what the task is on the left, when it runs
       on the right. One long column buried the trigger settings. */
    /* Rows, not columns: title/category, then the description across, then the
       order beside the right panel. Each row aligns on its own top edge. */
    .ddi-form-grid { display: flex; flex-direction: column; gap: 14px; }
    .ddi-form-row2 { display: grid; grid-template-columns: minmax(0,1.6fr) minmax(140px,.75fr);
      gap: 12px; align-items: start; }
    /* The four schedule controls read as one band: category, cadence, clock, zone. */
    .ddi-schedule-row { display: grid; grid-template-columns: minmax(0,1.2fr) minmax(0,.9fr) minmax(100px,.7fr) minmax(0,1fr);
      gap: 12px; align-items: start; }
    .ddi-schedule-row .ddi-input-time { width: 100%; }
    .ddi-form-span { display: block; }
    /* Left is the instruction box, right the workspace/mode/trigger column.
       The right side carries three selects in a row, so it gets the wider
       track; the instruction keeps a 280px floor. */
    /* Left is the instruction box, right the workspace/mode/trigger column.
       1fr : 1.35fr put the left track at 42.55% of the free space; the formula
       below keeps that ratio and widens it by exactly 60px (20 + 40 on request). */
    .ddi-form-split { display: grid;
      grid-template-columns: minmax(280px, calc((100% - 18px) * 0.4255 + 60px)) minmax(0, 1fr);
      gap: 18px; align-items: start; }
    .ddi-form-side { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
    .ddi-form-note { font-size: 11.5px; line-height: 17px; color: var(--ddi-text-mute); margin-top: -6px; }
    .ddi-form-actions { display: flex; align-items: center; gap: 10px;
      padding-top: 10px; margin-top: 4px; border-top: 0.5px solid var(--ddi-line-soft); }
    .ddi-form-section { display: flex; flex-direction: column; gap: 2px; padding-top: 6px;
      border-top: 0.5px solid var(--ddi-line-soft); }
    .ddi-form-card > .ddi-field + .ddi-field { padding-top: 10px; border-top: 0.5px solid var(--ddi-line-soft); }
    .ddi-form-card { display: flex; flex-direction: column; gap: 12px; padding: 12px 14px; flex: 1 1 auto;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-panel);
      background: var(--ddi-surface-alt); }
    .ddi-count { margin-left: auto; font-weight: 400; color: var(--ddi-caption); }
    .ddi-static { font-size: 12.5px; color: var(--ddi-text-dim); }
    .ddi-static-control { display: inline-flex; align-items: center; height: 30px; padding: 0 10px;
      border-radius: 6px; background: var(--ddi-surface-alt);
      box-shadow: inset 0 0 0 0.5px var(--ddi-line-soft); white-space: nowrap; }
    .ddi-static-pill { display: inline-flex; align-items: center; height: 30px; padding: 0 10px;
      border-radius: 6px; background: var(--ddi-surface-alt); width: 100%; }
    .ddi-field-note { font-size: 11px; line-height: 16px; color: var(--ddi-caption); }
    .ddi-trigger-grid { display: flex; flex-wrap: wrap; gap: 10px; align-items: flex-end; }
    .ddi-inline-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
    .ddi-inline-label { font-size: 11px; color: var(--ddi-caption); }
    .ddi-row-between { justify-content: space-between; width: 100%; }
    /* One row per notification: label left, switch right, like a settings list. */
    .ddi-notify-row { display: flex; align-items: center; justify-content: space-between;
      gap: 12px; width: 100%; padding: 9px 0; border: 0; border-top: 0.5px solid var(--ddi-line-soft);
      background: transparent; font: inherit; cursor: pointer; text-align: left; }
    .ddi-notify-row:first-of-type { border-top: 0; }
    .ddi-notify-label { font-size: 12.5px; color: var(--ddi-text); }
    .ddi-notify-row .ddi-switch-on { background: var(--ddi-business); box-shadow: none; }
    .ddi-textarea-sm { min-height: 34px; padding-top: 7px; padding-bottom: 7px; }
    @media (max-width: 900px) { .ddi-form-split, .ddi-form-row2, .ddi-schedule-row { grid-template-columns: minmax(0,1fr); }
      .ddi-run-summary { grid-template-columns: minmax(0,1fr); }
      .ddi-run-actions { grid-template-columns: minmax(0,1fr); } }
    .ddi-form { display: flex; flex-direction: column; gap: 14px; padding: 12px 14px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-panel);
      background: var(--ddi-card); }
    .ddi-field { display: flex; flex-direction: column; gap: 6px; }
    .ddi-field-label { display: flex; align-items: baseline; justify-content: space-between;
      gap: 6px; font-size: 12px; line-height: 18px; color: var(--ddi-text-dim); font-weight: 500; }
    .ddi-input, .ddi-select, .ddi-textarea { font-size: 13px; color: var(--ddi-text);
      background: var(--ddi-surface); border: 0.5px solid var(--ddi-border);
      border-radius: 6px; font-family: inherit; box-sizing: border-box;
      transition: border-color .15s; }
    .ddi-input, .ddi-select { height: 30px; padding: 0 10px; }
    .ddi-textarea { padding: 7px 10px; resize: vertical; line-height: 19px; }
    .ddi-input:focus, .ddi-select:focus, .ddi-textarea:focus { outline: none; border-color: var(--ddi-brand); }
    .ddi-input:focus-visible, .ddi-select:focus-visible, .ddi-textarea:focus-visible { outline: 2px solid color-mix(in srgb, var(--ddi-brand) 22%, transparent); outline-offset: 0; border-color: var(--ddi-brand); }
    /* Keyboard focus was invisible on the card and button surfaces. */
    .ddi-card-click:focus-visible, .ddi-task-main:focus-visible, .ddi-stat-btn:focus-visible,
    .ddi-btn:focus-visible, .ddi-filter:focus-visible, .ddi-day:focus-visible,
    .ddi-rail-link:focus-visible, .ddi-rail-toggle:focus-visible, .ddi-menu-btn:focus-visible,
    .ddi-menu-item:focus-visible, .ddi-heat-cell:focus-visible {
      outline: 2px solid var(--ddi-focus); outline-offset: -2px; }
    .ddi-input-time { width: 120px; }
    .ddi-select { width: 120px; }
    /* Card selects read full-width: workspace and mode titles are long and the
       fixed 120px above clipped them inside the side card. */
    .ddi-select-block { width: 100%; min-width: 0; }
    .ddi-days { display: flex; gap: 6px; }
    .ddi-day { width: 30px; height: 30px; font-size: 12px; border-radius: 8px; cursor: pointer;
      color: var(--ddi-text-dim); background: var(--ddi-surface);
      border: 0.5px solid var(--ddi-border); }
    .ddi-day-on { color: var(--ddi-brand); border-color: var(--ddi-brand); }
    /* A switch reads as state at a glance; a checkbox next to a label does not. */
    .ddi-notify { display: flex; flex-direction: column; gap: 6px; }
    .ddi-switch { display: flex; align-items: center; gap: 10px; padding: 0; border: 0;
      background: transparent; font: inherit; cursor: pointer; text-align: left; }
    .ddi-switch-track { position: relative; flex: none; width: 34px; height: 20px; border-radius: 999px;
      background: var(--ddi-surface-alt); box-shadow: inset 0 0 0 0.5px var(--ddi-border);
      transition: background .15s; }
    .ddi-switch-knob { position: absolute; top: 2px; left: 2px; width: 16px; height: 16px;
      border-radius: 50%; background: var(--ddi-card); box-shadow: 0 1px 2px rgba(0,0,0,.2);
      transition: transform .15s; }
    .ddi-switch-on .ddi-switch-track { background: var(--ddi-business); box-shadow: none; }
    .ddi-switch-on .ddi-switch-knob { transform: translateX(14px); }
    .ddi-switch-label { font-size: 12.5px; color: var(--ddi-text); }
    .ddi-switch:focus-visible { outline: 2px solid var(--ddi-focus); outline-offset: 2px; }
    .ddi-form-foot { display: flex; align-items: center; gap: 12px; }
    .ddi-form-ok { font-size: 11.5px; color: var(--ddi-ok); }
    .ddi-advanced { border: 0.5px solid var(--ddi-border); border-radius: 8px; padding: 8px 12px; }
    .ddi-advanced summary { cursor: pointer; }
    /* Advanced settings now span the full form width, so let the number fields
       flow into a row that wraps instead of locking two narrow columns. */
    .ddi-limit-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 10px; padding-top: 10px; }
    /* Overview: stat strip, then stacked panels (recent runs, execution env). */
    .ddi-overview { display: flex; flex-direction: column; gap: 8px; }
    .ddi-panel { display: flex; flex-direction: column; gap: 10px; padding: 14px 16px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-panel);
      background: var(--ddi-card); }
    .ddi-panel-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .ddi-panel-title { font-size: 13px; font-weight: 600; color: var(--ddi-text); }
    .ddi-panel-subtitle { font-size: 12px; font-weight: 600; color: var(--ddi-text-mute); margin-top: 4px; }
    .ddi-panel-empty { font-size: 12.5px; line-height: 19px; color: var(--ddi-text-mute); padding: 4px 0 2px; }
    .ddi-panel-divider { height: 0.5px; background: var(--ddi-line-soft); margin: 6px 0 2px; }
    .ddi-linkbtn { border: 0; background: transparent; cursor: pointer; font: inherit;
      font-size: 12px; color: var(--ddi-brand); padding: 0; white-space: nowrap; }
    .ddi-linkbtn:hover { text-decoration: underline; }
    .ddi-env-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px 24px; }
    .ddi-env-item { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
    .ddi-env-label { font-size: 11.5px; line-height: 17px; color: var(--ddi-caption); }
    .ddi-env-value { font-size: 13px; line-height: 19px; color: var(--ddi-text); word-break: break-word; }
    .ddi-tech-block { display: flex; flex-direction: column; }
    .ddi-run-mini-list { display: flex; flex-direction: column; }
    .ddi-run-mini { display: grid; grid-template-columns: 8px minmax(0, 1fr) auto; align-items: center;
      gap: 10px; padding: 9px 0; border-top: 0.5px solid var(--ddi-line-soft); }
    .ddi-run-mini:first-child { border-top: 0; }
    .ddi-run-mini-status { width: 6px; height: 6px; border-radius: 50%; background: var(--ddi-text-mute); }
    .ddi-run-mini-status[data-status="succeeded"] { background: var(--ddi-ok); }
    .ddi-run-mini-status[data-status="failed"], .ddi-run-mini-status[data-status="timed_out"],
    .ddi-run-mini-status[data-status="canceled"], .ddi-run-mini-status[data-status="blocked_requires_user"] { background: var(--ddi-err); }
    .ddi-run-mini-status[data-status="queued"], .ddi-run-mini-status[data-status="starting"],
    .ddi-run-mini-status[data-status="running"] { background: var(--ddi-business); }
    .ddi-run-mini-title { font-size: 12.5px; color: var(--ddi-text); min-width: 0;
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .ddi-run-mini-meta { font-size: 11.5px; color: var(--ddi-caption); white-space: nowrap;
      font-variant-numeric: tabular-nums; }
    /* Recent-runs list reuses the runs-page RunRow; inside the panel its card
       chrome is flattened so it reads as a divided list, not a card in a card. */
    .ddi-recent-runs { margin: 0 -16px -8px; }
    /* Task-detail runs pane reuses the same flat, divided list as the runs page. */
    .ddi-run-flat { display: flex; flex-direction: column; border: 0.5px solid var(--ddi-line-soft);
      border-radius: var(--ddi-radius-card); background: var(--ddi-card); overflow: hidden; }
    .ddi-run-flat .ddi-card.ddi-run-row { border-left: 0; border-right: 0; border-top: 0;
      border-radius: 0; background: transparent; }
    .ddi-run-flat .ddi-card.ddi-run-row:last-child { border-bottom: 0; }
    .ddi-recent-runs .ddi-card.ddi-run-row { border-left: 0; border-right: 0; border-top: 0;
      border-radius: 0; background: transparent; }
    .ddi-recent-runs .ddi-card.ddi-run-row:last-child { border-bottom: 0; }
    /* Header row: title beside category; schedule lives in the trigger card. */
    .ddi-form-headrow { display: grid; grid-template-columns: minmax(0, 1fr) minmax(200px, 280px);
      gap: 12px; align-items: start; }
    /* Workspace and mode share one row, each half width, with no card frame. */
    .ddi-field-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; align-items: start; }
    /* Trigger card: two rows, each label inline with its control, a hairline
       between the rows. The first two controls share one fixed-width group so
       they stay aligned whatever the cadence is. */
    .ddi-trig-card { display: flex; flex-direction: column; gap: 10px;
      padding: 10px 12px; border-radius: 12px;
      background: var(--ddi-surface); border: 0.5px solid var(--ddi-border); }
    .ddi-trig-row { display: flex; align-items: center; gap: 10px; min-width: 0; }
    .ddi-trig-row + .ddi-trig-row { border-top: 0.5px solid var(--ddi-line-soft); padding-top: 10px; }
    .ddi-trig-pair { display: flex; align-items: center; gap: 10px; width: 270px; flex: none; min-width: 0; }
    .ddi-trig-clock { margin-left: auto; }
    .ddi-trig-field { display: flex; align-items: center; gap: 8px; min-width: 0; }
    .ddi-trig-label { color: var(--ddi-text-mute); font-size: 12px; white-space: nowrap; flex: none; }
    .ddi-trig-btn { display: inline-flex; align-items: center; gap: 6px; height: 30px;
      padding: 0 10px; border-radius: 8px; cursor: pointer; font: inherit;
      font-size: 12.5px; color: var(--ddi-text);
      background: var(--ddi-card); border: 0.5px solid var(--ddi-border); }
    .ddi-trig-btn:hover { border-color: var(--ddi-brand); }
    .ddi-trig-btn:focus-visible { outline: 2px solid color-mix(in srgb, var(--ddi-brand) 22%, transparent);
      outline-offset: 0; border-color: var(--ddi-brand); }
    .ddi-trig-value { max-width: 150px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .ddi-trig-caret { color: var(--ddi-text-mute); font-size: 11px; flex: none; }
    .ddi-trig-time { width: 118px; }
    @media (max-width: 900px) {
      .ddi-form-headrow, .ddi-field-row, .ddi-env-grid { grid-template-columns: minmax(0, 1fr); }
      .ddi-trig-row { flex-wrap: wrap; }
      .ddi-trig-pair { width: 100%; }
      .ddi-trig-clock { margin-left: 0; }
    }
    .ddi-tpl-section { display: flex; flex-direction: column; gap: 8px; }
    /* 12-month activity calendar: a wide panel with a weekday gutter on the
       left and a horizontally scrollable grid of week columns on the right.
       Dots ride a green ramp by volume; a failed day is a red-outlined cell. */
    /* Full-year activity calendar modelled on the CapGen run-history panel:
       a weekday gutter, a month row and a column-major week grid. Cells ride a
       white-to-green ramp by daily volume; a failed day keeps that volume colour
       and gains a red inset ring, so the ring never hides how busy it was. */
    .ddi-heat { position: relative; display: flex; flex-direction: column; gap: 12px; padding: 16px 18px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-card); background: var(--ddi-card);
      --ddi-heat-gap: 3px; --ddi-heat-month-h: 16px; }
    .ddi-heat-full { width: 100%; }
    .ddi-heat-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
    .ddi-heat-headtit { display: flex; align-items: baseline; gap: 8px; min-width: 0; }
    .ddi-heat-title { font-size: 13.5px; font-weight: 600; color: var(--ddi-text); }
    .ddi-heat-sub { font-size: 11.5px; color: var(--ddi-caption); }
    .ddi-heat-stats { display: flex; align-items: center; gap: 14px; font-size: 12px; color: var(--ddi-text-dim); flex-wrap: wrap; }
    .ddi-heat-stat { display: inline-flex; align-items: center; gap: 5px; }
    .ddi-heat-stat b { font-weight: 600; color: var(--ddi-text); font-variant-numeric: tabular-nums; }
    .ddi-heat-stat-total { color: var(--ddi-caption); padding-left: 14px; border-left: 0.5px solid var(--ddi-border); }
    .ddi-heat-dot { width: 8px; height: 8px; border-radius: 50%; flex: none; }
    .ddi-heat-dot-ok { background: var(--ddi-ok); }
    .ddi-heat-dot-err { background: var(--ddi-err); }
    .ddi-heat-body { display: flex; align-items: flex-start; gap: 8px; min-width: 0; }
    .ddi-heat-weekdays { flex: none; display: grid; grid-template-rows: repeat(7, 1fr); gap: var(--ddi-heat-gap);
      width: 26px; align-self: stretch; padding-top: calc(var(--ddi-heat-month-h) + 6px);
      color: var(--ddi-caption); font-size: 10.5px; line-height: 1; }
    .ddi-heat-weekday { display: flex; align-items: center; justify-content: flex-end; padding-right: 2px; }
    .ddi-heat-scroll { flex: 1 1 auto; min-width: 0; overflow-x: auto; overflow-y: hidden; padding-bottom: 2px; scrollbar-width: thin; }
    .ddi-heat-canvas { min-width: 620px; }
    .ddi-heat-months { display: grid; gap: var(--ddi-heat-gap); height: var(--ddi-heat-month-h); margin-bottom: 6px; }
    .ddi-heat-month { color: var(--ddi-caption); font-size: 10.5px; line-height: var(--ddi-heat-month-h);
      white-space: nowrap; justify-self: start; letter-spacing: .01em; }
    .ddi-heat-grid { display: grid; grid-template-rows: repeat(7, auto); gap: var(--ddi-heat-gap); }
    .ddi-heat-cell { display: block; min-width: 0; aspect-ratio: 1 / 1; border-radius: 2.5px; box-sizing: border-box;
      background: var(--ddi-heat-0); box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--ddi-border) 45%, transparent);
      transition: background .12s, box-shadow .12s, outline-color .12s; }
    .ddi-heat-l0 { background: var(--ddi-heat-0); }
    .ddi-heat-l1 { background: var(--ddi-heat-1); }
    .ddi-heat-l2 { background: var(--ddi-heat-2); }
    .ddi-heat-l3 { background: var(--ddi-heat-3); }
    .ddi-heat-l4 { background: var(--ddi-heat-4); }
    .ddi-heat-fail { box-shadow: inset 0 0 0 1.5px var(--ddi-err); }
    /* Days after today: keep the year's shape without pretending they are quiet. */
    .ddi-heat-future { background: transparent; box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--ddi-border) 28%, transparent); }
    /* Hovering a day draws a dark frame around the point (kept outside the cell
       so a failed day's red inset ring still shows). */
    .ddi-heat-cell:hover { outline: 1.5px solid var(--ddi-text); outline-offset: 1px; }
    .ddi-heat-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px 14px; flex-wrap: wrap;
      color: var(--ddi-caption); font-size: 11px; line-height: 16px; }
    .ddi-heat-range { font-variant-numeric: tabular-nums; }
    .ddi-heat-tip { position: absolute; z-index: 5; min-width: 128px; max-width: 220px; padding: 7px 9px;
      border: 0.5px solid var(--ddi-line); border-radius: 9px; background: var(--ddi-card);
      box-shadow: 0 8px 22px color-mix(in srgb, var(--ddi-text) 26%, transparent);
      color: var(--ddi-text); pointer-events: none; transform: translate(-50%, -100%); }
    .ddi-heat-tipdate { display: block; font-size: 11.5px; font-weight: 600; line-height: 16px; white-space: nowrap; }
    .ddi-heat-tipmeta { display: block; margin-top: 2px; color: var(--ddi-caption); font-size: 11px; line-height: 16px; white-space: nowrap; font-variant-numeric: tabular-nums; }
    .ddi-notices { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-card); background: var(--ddi-card); }
    .ddi-notices-inrail { padding: 0; border: 0; background: transparent; }
    .ddi-notices-inrail .ddi-notice-title { max-width: none; }
    .ddi-notice-list { display: flex; flex-direction: column; gap: 6px; }
    /* Severity ladder on the notice row: a neutral bar for info, then warn/err
       recolour the bar and tint the row. info stays neutral (not ok-green)
       because paused / never-run are not a success signal. */
    .ddi-notice-row { display: flex; align-items: center; gap: 8px; min-width: 0;
      padding: 6px 10px 6px 12px; border-left: 2px solid var(--ddi-border); border-radius: 6px; }
    .ddi-notice-row:has(.ddi-pill-warn) { border-left-color: var(--ddi-warn);
      background: color-mix(in srgb, var(--ddi-warn) 14%, transparent); }
    .ddi-notice-row:has(.ddi-pill-err) { border-left-color: var(--ddi-err);
      background: color-mix(in srgb, var(--ddi-err) 14%, transparent); }
    .ddi-notice-title { font-size: 13px; color: var(--ddi-text); white-space: nowrap;
      overflow: hidden; text-overflow: ellipsis; flex: none; max-width: 260px; }
    .ddi-notice-row .ddi-card-meta { margin-left: auto; text-align: right; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    /* Failure pill: click opens a detail card anchored beside the pill that
       lists the run's real failures, so the one-line rail row stays intact but
       the actual errors are one click away. Fixed so a wider card can open
       toward the page centre instead of being trapped in the narrow rail. */
    .ddi-issue-pill { cursor: pointer; }
    .ddi-issue-pill:hover { filter: brightness(1.06); }
    .ddi-issue-pill[aria-expanded="true"] { outline: 1.5px solid var(--ddi-err); outline-offset: 1px; }
    /* The popover is a transparent fixed shell (.ddi-issue-pop) so its small
       pointer (::after) can protrude past the card; the visible card is
       .ddi-issue-pop-body, which owns the border, shadow, padding and scroll.
       box-sizing keeps the rendered width equal to the inline width — without
       it the content-box default adds padding+border and the card balloons over
       the rail, which is what made it look like it covered the pill. */
    .ddi-issue-pop { box-sizing: border-box; position: fixed; z-index: 60; }
    .ddi-issue-pop::after {
      content: ""; position: absolute; right: -6px; top: 12px;
      width: 15px; height: 15px;
      background: var(--ddi-card);
      border-top: 0.5px solid var(--ddi-line);
      border-right: 0.5px solid var(--ddi-line);
      border-top-right-radius: 5px;
      transform: rotate(45deg);
      box-shadow: 4px -4px 6px color-mix(in srgb, var(--ddi-text) 14%, transparent);
    }
    .ddi-issue-pop-body { box-sizing: border-box; display: flex; flex-direction: column; gap: 7px;
      padding: 10px 12px; border: 0.5px solid var(--ddi-line); border-radius: 10px; background: var(--ddi-card);
      box-shadow: 0 3px 9px color-mix(in srgb, var(--ddi-text) 12%, transparent);
      max-height: min(62vh, 460px); overflow: auto; overscroll-behavior: contain; }
    .ddi-issue-pop-head { display: flex; align-items: center; gap: 8px; }
    .ddi-issue-pop-title { flex: 1; min-width: 0; font-size: 12.5px; font-weight: 600; color: var(--ddi-text);
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .ddi-issue-pop-meta { font-size: 11.5px; line-height: 16px; color: var(--ddi-text-mute);
      font-variant-numeric: tabular-nums; }
    .ddi-issue-pop-errors { display: flex; flex-direction: column; gap: 6px; }
    .ddi-issue-err { display: flex; flex-direction: column; gap: 3px;
      padding: 6px 8px; border-radius: 6px; background: var(--ddi-surface-sunken); }
    .ddi-issue-errhead { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; font-size: 11px; color: var(--ddi-text-mute); }
    .ddi-issue-errtool { font-weight: 600; color: var(--ddi-text-dim); }
    .ddi-issue-errcall { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 10.5px; }
    .ddi-issue-errcode { padding: 0 4px; border-radius: 4px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px; color: var(--ddi-err); background: color-mix(in srgb, var(--ddi-err) 12%, transparent); }
    .ddi-issue-errmsg { font-size: 11.5px; line-height: 16px; color: var(--ddi-text-dim);
      white-space: pre-wrap; word-break: break-word;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace; max-height: 180px; overflow: auto; }
    .ddi-issue-pop-empty { font-size: 11.5px; color: var(--ddi-text-mute); }
    .ddi-pill-warn { color: var(--ddi-warn); border-color: var(--ddi-warn); }
    .ddi-heat-legend { display: flex; align-items: center; gap: 4px 5px; flex-wrap: wrap; }
    .ddi-heat-legendlabel { font-size: 11px; color: var(--ddi-caption); }
    .ddi-heat-key { display: inline-flex; align-items: center; gap: 5px; margin-right: 7px; font-size: 11px; color: var(--ddi-caption); }
    .ddi-heat-sample { width: 10px; height: 10px; flex: none; border-radius: 2px;
      box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--ddi-border) 30%, transparent); }
    .ddi-heat-failbox { width: 10px; height: 10px; flex: none; border-radius: 2px;
      background: var(--ddi-heat-0); box-shadow: inset 0 0 0 1.5px var(--ddi-err); }
    .ddi-tpl-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 10px; }
    .ddi-tpl-card { display: flex; flex-direction: column; gap: 8px; padding: 14px;
    .ddi-tpl-main { display: flex; flex-direction: column; gap: 8px; padding: 0; border: 0;
      background: transparent; text-align: left; cursor: pointer; color: inherit; font: inherit; }
    .ddi-tpl-main:hover .ddi-tpl-title { color: var(--ddi-brand); }
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-card); background: var(--ddi-card); transition: border-color .15s, background .15s; }
    .ddi-tpl-card:hover { border-color: var(--ddi-line); }
    .ddi-tpl-head { display: flex; align-items: center; gap: 8px; }
    .ddi-tpl-title { font-size: 13px; font-weight: 600; color: var(--ddi-text); }
    .ddi-tpl-summary { font-size: 12px; line-height: 18px; color: var(--ddi-text-dim);
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    /* The meta line is long ("内置模板 · 每周一 09:00"); without letting it
       shrink it squeezes the two buttons until they overlap. */
    .ddi-tpl-foot { display: flex; align-items: center; justify-content: space-between;
      gap: 10px; margin-top: auto; flex-wrap: wrap; }
    .ddi-tpl-foot .ddi-card-meta { min-width: 0; flex: 1 1 90px; white-space: normal; }
    .ddi-tpl-foot .ddi-row-gap { flex: none; flex-wrap: nowrap; }
    .ddi-pre { font-size: 13px; line-height: 1.65; white-space: pre-wrap; word-break: break-word; margin: 0;
      color: var(--ddi-text); font-family: inherit; }
    .ddi-btn { height: 30px; padding: 0 14px; font-size: 13px; font-weight: 500; border-radius: 6px; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      color: var(--ddi-text); background: var(--ddi-surface);
      border: 0.5px solid var(--ddi-border); white-space: nowrap;
      transition: background .15s, border-color .15s, color .15s; }
    .ddi-btn:hover:not(:disabled) { background: var(--ddi-hover); }
    .ddi-btn:disabled { opacity: 0.5; cursor: not-allowed; }
    .ddi-btn-primary { background: var(--ddi-business); color: var(--ddi-surface); border-color: transparent; }
    .ddi-btn-primary:hover:not(:disabled) { background: color-mix(in srgb, var(--ddi-business) 88%, var(--ddi-text)); }
    .ddi-card { display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 12px 14px; border: 0.5px solid var(--ddi-line-soft);
      border-radius: var(--ddi-radius-card); background: var(--ddi-card);
      transition: border-color .15s, background .15s; }
    .ddi-card-click { cursor: pointer; }
    .ddi-card-click:hover { background: var(--ddi-hover); }
    .ddi-card-main { display: flex; flex-direction: column; gap: 3px; min-width: 0; flex: 1; }
    .ddi-card-title { font-size: 13px; font-weight: 500; color: var(--ddi-text);
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .ddi-card-meta { display: flex; align-items: center; gap: 6px; flex-wrap: wrap;
      font-size: 12px; line-height: 18px; color: var(--ddi-text-mute); }
    .ddi-pill { display: inline-flex; align-items: center; justify-content: center; justify-self: start;
      font-size: 11px; font-weight: 500; line-height: 17px; padding: 1px 6px;
      border-radius: var(--ddi-radius-pill); white-space: nowrap;
      color: var(--ddi-text-dim); background: var(--ddi-surface-sunken); }
    .ddi-pill-ok { color: var(--ddi-ok); background: var(--ddi-ok-soft); }
    /* Text and fill used the same token, so the label vanished. Tint the fill
       from the error colour instead. */
    .ddi-pill-err { color: var(--ddi-err); background: color-mix(in srgb, var(--ddi-err) 14%, transparent); }
    .ddi-empty-icon { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 14px;
      font-size: 20px; line-height: 1; color: var(--ddi-business);
      background: color-mix(in srgb, var(--ddi-business) 12%, var(--ddi-card)); }
    /* A dashed frame reads as "nothing here yet" instead of an unloaded page. */
    .ddi-empty { display: flex; flex-direction: column; align-items: center; gap: 6px;
      padding: 42px 20px; text-align: center;
      border: 0.5px dashed var(--ddi-line); border-radius: var(--ddi-radius-card); }
    /* Host SegmentedControl exposes no size prop and draws a rounded-rect container
       with no border. Align to CapGen's pill (999px) + hairline border through
       className + structural selectors. The sliding indicator's 4px inset is tied
       to the host's 4px container padding, so that padding stays untouched and the
       selected-state colour remains host-controlled. */
    .ddi-root .ddi-segmented { border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-pill); }
    .ddi-segmented [role="tab"] { border-radius: var(--ddi-radius-pill); padding: 0 14px; font-size: 12.5px; }
    .ddi-segmented > span[aria-hidden="true"] { border-radius: var(--ddi-radius-pill); }
    .ddi-empty-title { font-size: 13px; font-weight: 500; color: var(--ddi-text-dim); }
    .ddi-empty-hint { font-size: 12px; line-height: 18px; color: var(--ddi-text-mute); max-width: 420px; }
    .ddi-error { display: flex; flex-direction: column; gap: 8px; align-items: flex-start; padding: 14px;
      border: 0.5px solid var(--ddi-err); border-radius: var(--ddi-radius-card);
      /* Fill and text were the same token, so the message was invisible. */
      background: color-mix(in srgb, var(--ddi-err) 12%, var(--ddi-card)); }
    .ddi-error-text { font-size: 13px; line-height: 20px; color: var(--ddi-err); }
    .ddi-detail-body { padding: 16px 18px; border: 0.5px solid var(--ddi-line-soft);
      border-radius: var(--ddi-radius-card); background: var(--ddi-card); }
    .ddi-md { font-size: 13px; line-height: 1.7; color: var(--ddi-text); }
    .ddi-md-code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; padding: 1px 5px; border-radius: 4px; background: var(--ddi-surface-sunken); }
    .ddi-md-link { color: var(--ddi-brand); text-decoration: none; }
    .ddi-md-link:hover { text-decoration: underline; }
    .ddi-section-label { font-size: 12px; font-weight: 600; color: var(--ddi-text-mute); margin-top: 26px;
      padding-bottom: 6px; border-bottom: 0.5px solid var(--ddi-line-soft); }
    .ddi-spinner { font-size: 13px; color: var(--ddi-text-mute); padding: 32px 0; text-align: center; }
  `;
