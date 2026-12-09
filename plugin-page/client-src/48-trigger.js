  /**
   * One trigger control, built on the host's Menu primitive — the same component
   * the reference plugin uses. Options keep this file's shape (`checked`, `sub`);
   * Menu takes `selectedId`/`selectedIds` and `submenu`, so they are mapped here.
   * The primitive already owns outside-click, Escape and submenu placement.
   */
  function TriggerMenu({ label, display, options, multiple, onPick }) {
    const [open, setOpen] = React.useState(false);
    const items = options.map(option => option.separator === true
      ? { type: 'separator', id: String(option.value) }
      : {
          id: String(option.value),
          label: option.label,
          ...(Array.isArray(option.sub)
            ? { submenu: option.sub.map(item => ({ id: String(item.value), label: item.label })) }
            : {}),
        });
    const selected = options.filter(option => option.checked === true).map(option => String(option.value));
    const selection = multiple ? { selectedIds: selected } : { selectedId: selected[0] };
    return h('div', { className: 'ddi-trig-field' },
      h('span', { className: 'ddi-trig-label' }, label),
      h(Menu, {
        open,
        anchor: h('button', {
          type: 'button',
          className: 'ddi-trig-btn',
          'aria-haspopup': 'menu',
          'aria-expanded': open === true ? 'true' : 'false',
          'aria-label': label + '：' + display,
          title: display,
          onClick: () => setOpen(current => !current),
        },
        h('span', { className: 'ddi-trig-value' }, display),
        h('span', { className: 'ddi-trig-caret' }, '▾')),
        items,
        ...selection,
        onSelect: id => { onPick(id); if (!multiple) setOpen(false); },
        onClose: () => setOpen(false),
        align: 'start',
        portal: true,
      }));
  }

  /**
   * The trigger card: two rows, label inline with its control. Row one holds the
   * cadence (with weekly days or a monthly day when needed) and the clock; row
   * two holds the time zone. Shared by the task config page and the new-task
   * dialog so both read the same and only one place changes.
   */
  function TriggerEditor({ freq, time, timeZone, weekdays, dayOfMonth, patch, disabled }) {
    const freqLabel = t(freq === 'daily' ? 'freqDaily' : freq === 'weekly' ? 'freqWeekly'
      : freq === 'monthly' ? 'freqMonthly' : 'freqOnce');
    const freqMenu = h(TriggerMenu, {
      label: t('freqLabel'),
      display: freqLabel,
      options: [['daily', 'freqDaily'], ['weekly', 'freqWeekly'], ['monthly', 'freqMonthly'], ['once', 'freqOnce']]
        .map(([value, key]) => ({ value, label: t(key), checked: freq === value })),
      onPick: value => patch({ freq: value }),
    });

    // Same shortcuts the reference shows: a full week reads 每天, and the two
    // common subsets get their own words instead of a seven-item list.
    const weekSet = (Array.isArray(weekdays) ? weekdays : []).slice().sort((a, b) => a - b);
    const weekLabel = weekSet.length === 0 ? t('dayNone')
      : weekSet.length === 7 ? t('dayEvery')
        : weekSet.join(',') === '1,2,3,4,5' ? t('dayWorkdays')
          : weekSet.join(',') === '6,7' ? t('dayWeekend')
            : weekSet.map(day => (WEEKDAYS.find(item => item.value === day) || {}).label || '').filter(Boolean).join('、');
    const weekMenu = h(TriggerMenu, {
      label: t('weekdays'),
      display: weekLabel,
      multiple: true,
      options: [
        { value: '__workdays', label: t('dayWorkdays'), checked: weekSet.join(',') === '1,2,3,4,5' },
        { value: '__weekend', label: t('dayWeekend'), checked: weekSet.join(',') === '6,7' },
        { value: '__sep', separator: true },
      ].concat(WEEKDAYS.map(day => ({
        value: String(day.value),
        label: (COPY[locale()].weekdayNames || [])[day.value - 1] || day.label,
        checked: weekSet.includes(day.value),
      }))),
      onPick: value => {
        if (value === '__workdays') { patch({ weekdays: [1, 2, 3, 4, 5] }); return; }
        if (value === '__weekend') { patch({ weekdays: [6, 7] }); return; }
        const day = Number(value);
        if (!WEEKDAYS.some(item => item.value === day)) return;
        const next = weekSet.includes(day) ? weekSet.filter(item => item !== day) : weekSet.concat(day).sort((a, b) => a - b);
        // Never leave the list empty: a weekly task with no day cannot fire.
        if (next.length > 0) patch({ weekdays: next });
      },
    });

    const dayNumber = Number(dayOfMonth);
    const dayLabel = dayOfMonth === 'last' ? t('dayOfMonthLast')
      : dayNumber === 1 ? t('dayFirst')
        : dayNumber === 15 ? t('dayMidMonth')
          : t('dayOfMonthItem', { day: dayNumber });
    const dayMenu = h(TriggerMenu, {
      label: t('dayOfMonth'),
      display: dayLabel,
      options: [
        { value: '1', label: t('dayFirst'), checked: dayNumber === 1 },
        { value: '15', label: t('dayMidMonth'), checked: dayNumber === 15 },
        { value: 'last', label: t('dayOfMonthLast'), checked: dayOfMonth === 'last' },
        {
          value: '__custom', label: t('dayCustom'),
          // The row itself reads as selected for a custom day, exactly like the
          // reference: 1 号 / 月中 / 月末 keep their own rows.
          checked: dayOfMonth !== 'last' && dayNumber !== 1 && dayNumber !== 15,
          sub: MONTH_DAYS.map(day => ({
            value: String(day), label: t('dayOfMonthItem', { day }),
            checked: dayOfMonth !== 'last' && dayNumber === day,
          })),
        },
      ],
      onPick: value => {
        // '__custom' only opens the submenu; a real day arrives from the submenu.
        if (value === '__custom') return;
        patch({ dayOfMonth: value === 'last' ? 'last' : Number(value) });
      },
    });

    return h('div', { className: 'ddi-trig-card' + (disabled === true ? ' ddi-trig-card-off' : '') },
      h('div', { className: 'ddi-trig-row' },
        h('div', { className: 'ddi-trig-pair' },
          freqMenu,
          freq === 'weekly' ? weekMenu : null,
          freq === 'monthly' ? dayMenu : null),
        h('div', { className: 'ddi-trig-clock' },
          h('div', { className: 'ddi-trig-field' },
            h('span', { className: 'ddi-trig-label' }, t('timeLabel')),
            h('input', {
              className: 'ddi-input ddi-input-time ddi-trig-time', type: 'time', value: time,
              disabled: disabled === true,
              onChange: event => patch({ time: event.target.value }),
            })))),
      h('div', { className: 'ddi-trig-row' },
        h(TriggerMenu, {
          label: t('timeZone'),
          display: timeZone,
          options: TIMEZONES.map(zone => ({ value: zone, label: zone, checked: zone === timeZone })),
          onPick: value => patch({ timeZone: value }),
        })));
  }

