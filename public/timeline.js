(function () {
  const root = document.querySelector('[data-timeline-explorer]');
  if (!root) return;
  const find = selector => root.querySelector(selector);
  const chart = find('#chart');
  const svg = find('[data-ruler]');
  const grid = find('[data-grid]');
  const nodes = find('[data-nodes]');
  const jump = find('[data-jump-select]');
  const slider = find('[data-zoom-slider]');
  const panel = find('[data-inspector]');
  const heading = find('[data-panel-title]');
  const choices = find('[data-cluster]');
  const body = find('[data-inspector-body]');
  const form = find('.filters');
  const level = find('#timeline-level');
  const payload = JSON.parse(find('[data-timeline-payload]').textContent);
  const { labels, locale } = payload;
  const rows = { political: 60, cultural: 115, hongkong: 170 };
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  // Continuous coordinates, with adjacent years 1 BCE and 1 CE. The right
  // boundary is exclusive so a one-year window includes all twelve months.
  const coordinate = year => year < 0 ? year + 1 : year;
  const formatYear = year => year <= 0 ? labels.before.replace('{n}', 1 - year) : String(year);
  const first = coordinate(payload.spanStart);
  const last = coordinate(payload.spanEnd) + 1;
  const extent = last - first;
  const months = Array.from({ length: 12 }, (_, i) =>
    new Date(2000, i, 1).toLocaleString(locale, { month: 'short' }));
  const events = payload.events.map(event => ({
    ...event,
    item: document.getElementById('event-' + event.id),
    time: coordinate(event.year) + (event.month - 1 + (event.day - 1) / 31) / 12,
  }));
  const byId = new Map(events.map(event => [event.id, event]));
  const bands = Array.from(svg.querySelectorAll('[data-regime]'), group => ({
    group, rect: group.querySelector('rect'), label: group.querySelector('text'),
    lane: Number(group.dataset.lane),
    from: coordinate(Number(group.dataset.from)),
    to: Number(group.dataset.to) === payload.spanEnd ? last : coordinate(Number(group.dataset.to)),
  }));
  let matches = [];
  let selected;
  let start = first;
  let span = extent;
  let left, width;
  const x = time => left + (time - start) / span * width;
  const inView = event => event.time >= start && event.time < start + span;
  const countLabel = n => labels.count.replace('{n}', n);
  function rangeLabel(begin, end) {
    const from = formatYear(Math.floor(begin));
    const to = formatYear(Math.floor(end));
    return from === to ? from : from + ' – ' + to;
  }

  function attrs(element, values) {
    for (const [key, value] of Object.entries(values)) element.setAttribute(key, String(value));
  }

  function draw(parent, tag, attributes, text) {
    const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
    attrs(element, attributes);
    if (text !== undefined) element.textContent = text;
    parent.appendChild(element);
    return element;
  }

  function drawBands() {
    const height = bands.some(b => b.lane === 3 && b.to > start && b.from < start + span) ? 23 : 31;
    for (const { group, rect, label, lane, from, to } of bands) {
      const a = Math.max(start, from);
      const b = Math.min(start + span, to);
      if (a >= b) {
        group.setAttribute('display', 'none');
        continue;
      }
      group.removeAttribute('display');
      const y = 202 + lane * height;
      const w = x(b) - x(a);
      attrs(rect, { x: x(a), y, width: w, height: height - 2 });
      attrs(label, { x: x(a) + w / 2, y: y + height / 2 + 3, 'text-anchor': 'middle' });
      label.style.visibility = label.getComputedTextLength() + 8 <= w ? 'visible' : 'hidden';
    }
  }

  // Choose a calendar interval that leaves room for the actual locale's
  // labels. Never force a second endpoint label into an occupied space.
  function drawGrid() {
    grid.replaceChildren();
    const showMonths = span < 2;
    const spacing = showMonths ? 49 : start < 1 ? 78 : 55;
    const target = span * (showMonths ? 12 : 1) * spacing / width;
    const steps = showMonths ? [1, 2, 3, 4, 6, 12] : [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000];
    const step = steps.find(value => value >= target) ?? steps.at(-1);
    const ticks = [];
    function tick(time, text) {
      const px = x(time);
      if (time < start || time >= start + span || ticks.some(other => Math.abs(other - px) < spacing - 1)) return;
      ticks.push(px);
      draw(grid, 'line', { class: 'grid-line', x1: px, x2: px, y1: 30, y2: 196 });
      const labelX = Math.min(px, svg.clientWidth - (time < 1 && !showMonths ? 38 : 24));
      draw(grid, 'text', { x: labelX, y: 21, 'text-anchor': 'middle' }, text);
    }
    if (showMonths) {
      for (let i = Math.ceil(start * 12 / step) * step; i < (start + span) * 12; i += step) {
        tick(i / 12, months[(i % 12 + 12) % 12]);
      }
    } else {
      // Include the CE boundary instead of a year zero.
      tick(1, '1');
      const begin = Math.floor(start - 1);
      for (let year = Math.ceil(begin / step) * step; year < start + span; year += step) {
        if (year !== 0) tick(coordinate(year), formatYear(coordinate(year)));
      }
    }
    if (!showMonths) {
      tick(Math.ceil(start), formatYear(Math.ceil(start)));
      tick(Math.ceil(start + span) - 1, formatYear(Math.ceil(start + span) - 1));
    }
    for (const [strand, cy] of Object.entries(rows)) {
      draw(grid, 'line', { class: 'track ' + strand, x1: left, x2: left + width, y1: cy, y2: cy });
      draw(grid, 'text', { x: 12, y: cy + 4, class: 'row-label' }, labels[strand]);
    }
    draw(grid, 'text', { x: 12, y: 220, class: 'row-label' }, labels.regimes);
  }

  // Merge neighbours within a touch target, separately for each strand.
  // Keep the full membership so even two events on the same day can be read.
  function groupEvents(entries) {
    const groups = [];
    for (const event of entries) {
      let group = { x: x(event.time), events: [event] };
      while (groups.length && group.x - groups.at(-1).x < 46) {
        const previous = groups.pop();
        previous.events.push(...group.events);
        previous.x = (x(previous.events[0].time) + x(event.time)) / 2;
        group = previous;
      }
      groups.push(group);
    }
    return groups;
  }

  function drawMarker({ x: cx, events: members }, strand, cy) {
    const event = members[0];
    const n = members.length;
    const description = n === 1
      ? event.item.querySelector('[data-memory]').textContent + ' · ' + event.title
      : rangeLabel(event.time, members.at(-1).time) + ' · ' + countLabel(n);
    const marker = draw(nodes, 'g', {
      class: strand, transform: 'translate(' + cx + ' ' + cy + ')',
      'data-timeline-node': (n === 1 ? '' : 'group-') + event.id,
      'data-strand': strand, 'data-count': n, tabindex: 0, role: 'button',
      'aria-label': labels[strand] + ' · ' + description,
      'aria-pressed': members.includes(selected),
    });
    draw(marker, 'title', {}, description);
    draw(marker, 'circle', { r: 22, fill: 'transparent' });
    draw(marker, 'circle', { r: n === 1 ? 12 : 20, class: 'ring' });
    draw(marker, 'circle', { r: n === 1 ? 8 : n < 10 ? 15 : 18, class: 'marker' });
    if (n > 1) draw(marker, 'text', { class: 'number', y: 4.5, 'text-anchor': 'middle' }, n);
    marker.addEventListener('click', () => {
      if (n === 1) showEvent(event, true);
      else showGroup(members);
    });
  }

  function render() {
    if (chart.hidden) return;
    const frame = svg.clientWidth;
    if (!frame) return;
    left = locale === 'en' ? 100 : 63;
    width = Math.max(1, frame - left - 30);
    const visible = matches.filter(inView);
    const heldFocus = nodes.contains(document.activeElement);
    nodes.replaceChildren();
    drawGrid();
    drawBands();
    for (const [strand, cy] of Object.entries(rows)) {
      const groups = groupEvents(visible.filter(event => event.strand === strand));
      groups.forEach(group => drawMarker(group, strand, cy));
    }
    if (heldFocus) svg.focus({ preventScroll: true });
    const range = rangeLabel(start, Math.ceil(start + span) - 1);
    svg.dataset.viewStart = String(start);
    svg.dataset.viewEnd = String(start + span);
    find('[data-span]').textContent = range;
    find('[data-in-view]').textContent = visible.length;
    find('[data-empty-view]').hidden = visible.length > 0;
    find('[data-fit]').hidden = !matches.length;
    find('[data-zoom="in"]').disabled = span <= 1;
    find('[data-zoom="out"]').disabled = span >= extent;
    find('[data-pan="-1"]').disabled = start <= first;
    find('[data-pan="1"]').disabled = start + span >= last;
    slider.value = String(Math.round(Math.log(extent / span) / Math.log(extent) * Number(slider.max)));
    slider.setAttribute('aria-valuetext', range);
  }

  function move(begin, size, preset = '') {
    span = clamp(size, 1, extent);
    start = clamp(begin, first, last - span);
    jump.value = preset;
    if (!choices.hidden || (selected && !inView(selected))) dismiss();
    render();
  }

  function fit(items, maxSpan = extent) {
    if (!items.length) return move(first, extent);
    const from = Math.floor(items[0].time);
    const to = Math.floor(items.at(-1).time) + 1;
    if (to - from <= maxSpan) move(from, to - from);
  }

  function zoom(size) {
    size = clamp(size, 1, extent);
    // At overview the midpoint is prehistoric. Follow the recent edge until
    // the student pans, jumps to a period or picks an event.
    const followRecent = span > 4000 || start + span === last;
    const anchor = selected ? (selected.time - start) / span : followRecent ? 1 : .5;
    let begin = start + (span - size) * anchor;
    if (size === 1) begin = selected ? Math.floor(selected.time) : Math.round(begin);
    move(begin, size);
  }

  function pan(direction) {
    move(start + direction * Math.max(1, Math.round(span / 3)), span);
  }

  function dismiss() {
    if (selected) {
      selected.item.classList.remove('is-selected');
      if (location.hash === '#' + selected.item.id) {
        history.replaceState(history.state, '', location.pathname + location.search);
      }
    }
    selected = undefined;
    panel.hidden = body.hidden = choices.hidden = true;
    choices.replaceChildren();
    body.replaceChildren();
  }

  function openPanel(title, isGroup) {
    heading.textContent = title;
    choices.hidden = !isGroup;
    body.hidden = isGroup;
    panel.hidden = false;
    heading.focus({ preventScroll: true });
    if (heading.getBoundingClientRect().bottom > innerHeight - 165) {
      heading.scrollIntoView({ block: 'center' });
    }
  }

  function showEvent(event, fromChart) {
    if (!event || event.item.hidden || chart.hidden) return;
    if (selected) selected.item.classList.remove('is-selected');
    selected = event;
    const item = event.item;
    item.classList.add('is-selected');
    const title = document.createElement('h3');
    title.textContent = event.title;
    const scene = item.querySelector('[data-scene]');
    body.replaceChildren(
      ...(scene ? [scene.cloneNode(true)] : []),
      title,
      item.querySelector('.explanation').cloneNode(true),
    );
    const date = item.querySelector('[data-memory]').textContent;
    const era = item.querySelector('.era').textContent;
    choices.hidden = true;
    if (!fromChart) {
      // Links from maps and profiles should open a useful local scale.
      const size = Math.min(Math.ceil(span), 40);
      move(Math.floor(event.time) - Math.floor(size / 2), size);
      heading.textContent = [date, era].filter(Boolean).join(' · ');
      panel.hidden = body.hidden = false;
    } else {
      item.querySelector('details').open = true;
      history.replaceState(history.state, '', '#' + item.id);
      render();
      openPanel([date, era].filter(Boolean).join(' · '), false);
    }
  }

  function showGroup(members) {
    const containsSelection = members.includes(selected);
    dismiss();
    const previousSpan = span;
    fit(members, span);
    // A large group is a zoom target. Offer a chooser for small groups
    // and whenever zoom alone can no longer separate the events.
    if (!containsSelection && members.length > 12 && span < previousSpan) return;
    const buttons = members.map(event => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'secondary';
      button.dataset.pickEvent = event.id;
      const date = document.createElement('b');
      date.textContent = event.item.querySelector('[data-memory]').textContent;
      button.append(date, event.title);
      button.addEventListener('click', () => showEvent(event, true));
      return button;
    });
    choices.replaceChildren(...buttons);
    openPanel(labels[members[0].strand] + ' · ' + countLabel(members.length), true);
    choices.scrollTop = 0;
  }

  function closePanel() {
    dismiss();
    render();
    svg.focus();
  }

  find('[data-close-panel]').addEventListener('click', closePanel);
  find('.back').addEventListener('click', event => {
    event.preventDefault();
    chart.scrollIntoView({ block: 'start' });
    svg.focus({ preventScroll: true });
  });
  panel.addEventListener('keydown', event => {
    if (event.key === 'Escape') closePanel();
  });
  find('[data-jump="full"]').addEventListener('click', () => {
    dismiss();
    move(first, extent);
  });
  jump.addEventListener('change', () => {
    const { start: from, end: to } = jump.selectedOptions[0].dataset;
    if (!from) return;
    dismiss();
    const begin = coordinate(Number(from));
    move(begin, coordinate(Number(to)) + 1 - begin, jump.value);
  });
  find('[data-fit]').addEventListener('click', () => fit(matches));
  find('[data-zoom="in"]').addEventListener('click', () => zoom(span / 2));
  find('[data-zoom="out"]').addEventListener('click', () => zoom(span * 2));
  slider.addEventListener('input', () => zoom(extent ** (1 - slider.valueAsNumber / Number(slider.max))));
  root.querySelectorAll('[data-pan]').forEach(button => {
    button.addEventListener('click', () => pan(Number(button.dataset.pan)));
  });
  svg.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const marker = event.target.closest('[data-timeline-node]');
    switch (event.key) {
      case 'ArrowLeft': pan(-1); break;
      case 'ArrowRight': pan(1); break;
      case '+': case '=': zoom(span / 2); break;
      case '-': case '_': zoom(span * 2); break;
      case 'Home': move(first, extent); break;
      case 'Enter': case ' ':
        if (!marker) return;
        marker.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        break;
      default: return;
    }
    event.preventDefault();
  });

  // Track a drag or a two-finger pinch from its initial scale. Capture only
  // after movement so a simple tap still reaches the marker under the finger.
  const pointers = new Map();
  let gesture;
  function position() {
    const [a, b = a] = pointers.values();
    return {
      center: (a.clientX + b.clientX) / 2,
      distance: Math.max(10, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)),
    };
  }
  function fraction(clientX) {
    return (clientX - svg.getBoundingClientRect().left - left) / width;
  }
  function beginGesture() {
    const { center, distance } = position();
    gesture = { center, distance, anchor: start + span * fraction(center), span, moving: pointers.size === 2 };
  }
  svg.addEventListener('pointerdown', event => {
    if (event.button !== 0 || pointers.size >= 2) return;
    pointers.set(event.pointerId, event);
    beginGesture();
    if (pointers.size === 2) for (const id of pointers.keys()) svg.setPointerCapture(id);
  });
  svg.addEventListener('pointermove', event => {
    if (!pointers.has(event.pointerId)) return;
    pointers.set(event.pointerId, event);
    const { center, distance } = position();
    if (!gesture.moving) {
      if (Math.abs(center - gesture.center) < 5) return;
      gesture.moving = true;
      svg.setPointerCapture(event.pointerId);
    }
    const size = clamp(gesture.span * gesture.distance / distance, 1, extent);
    move(gesture.anchor - fraction(center) * size, size);
  });
  function release(event) {
    if (pointers.delete(event.pointerId) && pointers.size) beginGesture();
  }
  for (const type of ['pointercancel', 'pointerup', 'lostpointercapture', 'pointerleave']) {
    svg.addEventListener(type, release);
  }

  // The list is the source of truth for search, strand, level and grade.
  // Zooming changes the ruler only. Filtering also refits the visible range.
  function filter() {
    dismiss();
    matches = events.filter(event => !event.item.hidden);
    for (const button of root.querySelectorAll('[data-level-set]')) {
      button.setAttribute('aria-pressed', String(level.value === button.dataset.levelSet));
    }
    fit(matches);
  }
  root.querySelectorAll('[data-level-set]').forEach(button => {
    button.addEventListener('click', () => {
      level.value = button.dataset.levelSet;
      form.dispatchEvent(new Event('input', { bubbles: true }));
    });
  });
  form.addEventListener('input', filter);
  find('[data-clear-filters]').addEventListener('click', filter);
  find('[data-recall]').addEventListener('click', () => {
    chart.hidden = !chart.hidden;
    dismiss();
    render();
  });
  find('.timeline').addEventListener('click', event => {
    const summary = event.target.closest('summary');
    if (summary && !summary.parentElement.open) {
      showEvent(byId.get(summary.closest('[data-item]').id.slice(6)), false);
    }
  });
  function openHash() {
    if (location.hash.startsWith('#event-')) showEvent(byId.get(location.hash.slice(7)), false);
  }
  window.addEventListener('hashchange', openHash);
  window.addEventListener('popstate', () => {
    filter();
    openHash();
  });
  const lightbox = find('[data-scene-lightbox]');
  const lightboxImg = lightbox.querySelector('[data-scene-full]');
  const lightboxMeta = lightbox.querySelector('[data-scene-meta]');
  const lightboxTitle = lightbox.querySelector('[data-scene-title]');
  const lightboxDesc = lightbox.querySelector('[data-scene-desc]');
  const lightboxNarration = lightbox.querySelector('[data-timeline-lightbox-narration]');
  function stopLightboxNarration() {
    const player = lightboxNarration?.querySelector('[data-narration-player]');
    const audio = player?.querySelector('[data-narration-audio]');
    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
    }
    if (player) player.classList.remove('is-playing');
  }
  function bindLightboxNarration(button) {
    if (!lightboxNarration) return;
    const eventId = button.dataset.eventId;
    const item = eventId ? document.getElementById('event-' + eventId) : button.closest('[data-item]');
    const cardPlayer = item?.querySelector('[data-narration-section="timeline"]');
    const player = lightboxNarration.querySelector('[data-narration-player]');
    const audio = player?.querySelector('[data-narration-audio]');
    const src = cardPlayer?.querySelector('[data-narration-audio]')?.dataset.src;
    if (!player || !audio || !src) {
      lightboxNarration.hidden = true;
      stopLightboxNarration();
      return;
    }
    stopLightboxNarration();
    player.dataset.narrationId = cardPlayer.dataset.narrationId || eventId || '';
    player.dataset.duration = '0.000';
    audio.dataset.src = src;
    const fallback = player.querySelector('noscript audio');
    if (fallback) fallback.setAttribute('src', src);
    const current = player.querySelector('[data-narration-current]');
    const total = player.querySelector('[data-narration-total]');
    const seek = player.querySelector('[data-narration-seek]');
    if (current) current.textContent = '0:00';
    if (total) total.textContent = '0:00';
    if (seek) {
      seek.value = '0';
      seek.max = '1';
    }
    lightboxNarration.hidden = false;
  }
  function openScene(button) {
    lightboxImg.src = button.dataset.src;
    lightboxImg.alt = button.dataset.title;
    lightboxMeta.textContent = [button.dataset.date, button.dataset.era].filter(Boolean).join(' · ');
    lightboxTitle.textContent = button.dataset.title;
    lightboxDesc.textContent = button.dataset.desc;
    bindLightboxNarration(button);
    if (!lightbox.open) lightbox.showModal();
    lightbox.querySelector('[data-close-scene]').focus();
  }
  function closeScene() {
    if (lightbox.open) lightbox.close();
  }
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-scene]');
    if (!button || !root.contains(button)) return;
    event.preventDefault();
    openScene(button);
  });
  find('[data-close-scene]').addEventListener('click', closeScene);
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) closeScene();
  });
  lightbox.addEventListener('close', () => {
    lightboxImg.removeAttribute('src');
    if (lightboxNarration) lightboxNarration.hidden = true;
    stopLightboxNarration();
  });

  chart.hidden = find('.level-switch').hidden = false;
  filter();
  openHash();
  new ResizeObserver(render).observe(svg);
})();
