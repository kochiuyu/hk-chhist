(function () {
  const root = document.querySelector('[data-timeline-explorer]');
  if (!root) return;
  const payloadNode = root.querySelector('[data-timeline-payload]');
  const svg = root.querySelector('[data-ruler]');
  const nodesLayer = svg.querySelector('[data-nodes]');
  const inspectorBody = root.querySelector('[data-inspector-body]');
  const inspectorEmpty = root.querySelector('[data-inspector-empty]');
  const form = root.querySelector('.filters');
  if (!payloadNode || !svg || !nodesLayer || !form) return;

  const payload = JSON.parse(payloadNode.textContent);
  const NS = 'http://www.w3.org/2000/svg';
  const fullStart = payload.spanStart - 1;
  const fullEnd = payload.spanEnd + 1;
  const minSpan = 8;
  let viewStart = fullStart;
  let viewEnd = fullEnd;
  let selectedId = '';
  let drag = null;
  let anim = 0;

  const strandY = { political: 52, cultural: 74, hongkong: 96 };
  const strandFill = { political: '#b53d2e', cultural: '#0f4c5c', hongkong: '#b8860b' };

  function clampView(start, end) {
    let span = Math.max(minSpan, end - start);
    span = Math.min(span, fullEnd - fullStart);
    if (start < fullStart) {
      start = fullStart;
      end = start + span;
    }
    if (end > fullEnd) {
      end = fullEnd;
      start = end - span;
    }
    return [start, end];
  }

  function yearValue(event) {
    return event.year + ((event.month || 1) - 1) / 12 + ((event.day || 1) - 1) / 365;
  }

  function xOf(year) {
    return payload.plotLeft + ((year - viewStart) / (viewEnd - viewStart)) * (payload.plotRight - payload.plotLeft);
  }

  function visibleItem(id) {
    const item = document.getElementById('event-' + id);
    return item && !item.hidden;
  }

  function axisTicks() {
    const span = viewEnd - viewStart;
    const step = span > 4000 ? 1000 : span > 1500 ? 500 : span > 600 ? 100 : span > 200 ? 50 : span > 80 ? 20 : span > 30 ? 10 : span > 12 ? 5 : 1;
    const ticks = [];
    const first = Math.ceil(viewStart / step) * step;
    for (let year = first; year <= viewEnd; year += step) ticks.push(year);
    if (!ticks.includes(Math.round(viewStart))) ticks.unshift(Math.round(viewStart));
    if (!ticks.includes(Math.round(viewEnd))) ticks.push(Math.round(viewEnd));
    return ticks;
  }

  function setText(node, text) {
    node.textContent = text;
  }

  function render() {
    svg.querySelectorAll('[data-regime], [data-tick]').forEach((node) => node.remove());
    nodesLayer.replaceChildren();

    payload.regimes.forEach((regime) => {
      const start = Math.max(regime.start, viewStart);
      const end = Math.min(regime.end, viewEnd);
      if (end <= viewStart || start >= viewEnd) return;
      const x = xOf(start);
      const w = Math.max(2, xOf(end) - x);
      const y = payload.laneY[regime.lane];
      const group = document.createElementNS(NS, 'g');
      group.setAttribute('data-regime', regime.id);
      group.setAttribute('data-lane', String(regime.lane));
      const rect = document.createElementNS(NS, 'rect');
      rect.setAttribute('class', 'band lane-' + regime.lane);
      rect.setAttribute('fill', regime.lane === 1 ? '#ead9c8' : regime.lane === 2 ? '#e4dfc8' : '#d9e6ea');
      rect.setAttribute('x', String(x));
      rect.setAttribute('y', String(y));
      rect.setAttribute('width', String(w));
      rect.setAttribute('height', String(payload.bandH));
      rect.setAttribute('rx', '4');
      group.appendChild(rect);
      const labelWidth = regime.name.length * (/[A-Za-z]/.test(regime.name) ? 6.4 : 12);
      if (w > labelWidth + 10) {
        const label = document.createElementNS(NS, 'text');
        label.setAttribute('class', 'band-label');
        label.setAttribute('x', String(x + 6));
        label.setAttribute('y', String(y + 17));
        setText(label, regime.name);
        group.appendChild(label);
      }
      svg.insertBefore(group, nodesLayer);
    });

    axisTicks().forEach((year) => {
      const x = xOf(year);
      if (x < payload.plotLeft - 2 || x > payload.plotRight + 2) return;
      const group = document.createElementNS(NS, 'g');
      group.setAttribute('class', 'tick');
      group.setAttribute('data-tick', String(year));
      const line = document.createElementNS(NS, 'line');
      line.setAttribute('x1', String(x));
      line.setAttribute('y1', '218');
      line.setAttribute('x2', String(x));
      line.setAttribute('y2', '226');
      const text = document.createElementNS(NS, 'text');
      text.setAttribute('x', String(x));
      text.setAttribute('y', '240');
      text.setAttribute('text-anchor', 'middle');
      setText(text, year < 0 ? Math.abs(year) + ' BCE' : String(year));
      group.append(line, text);
      svg.insertBefore(group, nodesLayer);
    });

    const buckets = new Map();
    payload.events.forEach((event) => {
      if (!visibleItem(event.id)) return;
      const year = yearValue(event);
      if (year < viewStart - 0.2 || year > viewEnd + 0.2) return;
      const x = xOf(year);
      const key = event.strand + ':' + Math.round(x / 8);
      const stack = buckets.get(key) || 0;
      buckets.set(key, stack + 1);
      const y = (strandY[event.strand] || 52) - Math.min(stack, 4) * 8;
      const hit = document.createElementNS(NS, 'circle');
      hit.setAttribute('class', 'event-hit');
      hit.setAttribute('data-timeline-node', event.id);
      hit.setAttribute('data-strand', event.strand);
      hit.setAttribute('cx', String(x));
      hit.setAttribute('cy', String(y));
      hit.setAttribute('r', '7');
      hit.setAttribute('tabindex', '0');
      hit.setAttribute('role', 'button');
      hit.setAttribute('aria-label', event.title);
      hit.setAttribute('aria-pressed', event.id === selectedId ? 'true' : 'false');
      const node = document.createElementNS(NS, 'circle');
      node.setAttribute('class', 'event-node strand-' + event.strand + (event.id === selectedId ? ' is-selected' : ''));
      node.setAttribute('cx', String(x));
      node.setAttribute('cy', String(y));
      node.setAttribute('r', event.id === selectedId ? '7' : '5.5');
      node.setAttribute('fill', strandFill[event.strand] || '#b53d2e');
      node.setAttribute('pointer-events', 'none');
      nodesLayer.append(hit, node);
    });

    svg.dataset.viewStart = String(Math.round(viewStart));
    svg.dataset.viewEnd = String(Math.round(viewEnd));
  }

  function animateTo(start, end) {
    const [nextStart, nextEnd] = clampView(start, end);
    const fromStart = viewStart;
    const fromEnd = viewEnd;
    const began = performance.now();
    cancelAnimationFrame(anim);
    function frame(now) {
      const t = Math.min(1, (now - began) / 280);
      const ease = 1 - Math.pow(1 - t, 3);
      viewStart = fromStart + (nextStart - fromStart) * ease;
      viewEnd = fromEnd + (nextEnd - fromEnd) * ease;
      render();
      if (t < 1) anim = requestAnimationFrame(frame);
    }
    anim = requestAnimationFrame(frame);
  }

  function jumpTo(start, end) {
    const pad = Math.max(4, (end - start) * 0.08);
    animateTo(start - pad, end + pad);
  }

  function fillInspector(id) {
    const item = document.getElementById('event-' + id);
    if (!item) return;
    selectedId = id;
    root.querySelectorAll('.timeline [data-item]').forEach((row) => row.classList.toggle('is-selected', row.id === 'event-' + id));
    const year = item.querySelector('.year')?.innerText.trim() || '';
    const title = item.querySelector('strong')?.textContent || '';
    const explanation = item.querySelector('.explanation');
    inspectorEmpty.hidden = true;
    inspectorBody.hidden = false;
    inspectorBody.replaceChildren();
    const heading = document.createElement('p');
    heading.className = 'inspector-date';
    heading.textContent = year;
    const name = document.createElement('h3');
    name.textContent = title;
    inspectorBody.append(heading, name);
    if (explanation) inspectorBody.appendChild(explanation.cloneNode(true));
    const details = item.querySelector('details');
    if (details) details.open = true;
    render();
  }

  function selectEvent(id, updateHash) {
    fillInspector(id);
    const event = payload.events.find((entry) => entry.id === id);
    if (event) {
      const year = yearValue(event);
      if (year < viewStart || year > viewEnd) jumpTo(year - 20, year + 20);
    }
    if (updateHash) history.replaceState(history.state, '', '#event-' + id);
  }

  root.querySelectorAll('[data-jump]').forEach((button) => {
    button.addEventListener('click', () => {
      if (button.dataset.jump === 'full') animateTo(fullStart, fullEnd);
      else jumpTo(Number(button.dataset.start), Number(button.dataset.end));
    });
  });
  root.querySelector('[data-zoom="in"]')?.addEventListener('click', () => {
    const mid = (viewStart + viewEnd) / 2;
    const span = (viewEnd - viewStart) * 0.6;
    animateTo(mid - span / 2, mid + span / 2);
  });
  root.querySelector('[data-zoom="out"]')?.addEventListener('click', () => {
    const mid = (viewStart + viewEnd) / 2;
    const span = (viewEnd - viewStart) / 0.6;
    animateTo(mid - span / 2, mid + span / 2);
  });
  root.querySelectorAll('[data-level-set]').forEach((button) => {
    button.addEventListener('click', () => {
      const level = form.querySelector('#timeline-level');
      if (!level) return;
      level.value = button.dataset.levelSet;
      form.dispatchEvent(new Event('input', { bubbles: true }));
    });
  });

  svg.addEventListener('pointerdown', (event) => {
    if (event.target.closest('[data-timeline-node]')) return;
    drag = { x: event.clientX, start: viewStart, end: viewEnd };
    svg.setPointerCapture(event.pointerId);
  });
  svg.addEventListener('pointermove', (event) => {
    if (!drag) return;
    const width = svg.getBoundingClientRect().width || 1;
    const delta = ((drag.x - event.clientX) / width) * (drag.end - drag.start);
    [viewStart, viewEnd] = clampView(drag.start + delta, drag.end + delta);
    render();
  });
  function endDrag() { drag = null; }
  svg.addEventListener('pointerup', endDrag);
  svg.addEventListener('pointercancel', endDrag);

  svg.addEventListener('keydown', (event) => {
    const span = viewEnd - viewStart;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      [viewStart, viewEnd] = clampView(viewStart - span * 0.12, viewEnd - span * 0.12);
      render();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      [viewStart, viewEnd] = clampView(viewStart + span * 0.12, viewEnd + span * 0.12);
      render();
    } else if (event.key === '+' || event.key === '=') {
      event.preventDefault();
      root.querySelector('[data-zoom="in"]')?.click();
    } else if (event.key === '-' || event.key === '_') {
      event.preventDefault();
      root.querySelector('[data-zoom="out"]')?.click();
    }
  });

  nodesLayer.addEventListener('click', (event) => {
    const node = event.target.closest('[data-timeline-node]');
    if (node) selectEvent(node.getAttribute('data-timeline-node'), true);
  });
  nodesLayer.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const node = event.target.closest('[data-timeline-node]');
    if (!node) return;
    event.preventDefault();
    selectEvent(node.getAttribute('data-timeline-node'), true);
  });

  root.querySelector('.timeline')?.addEventListener('click', (event) => {
    const item = event.target.closest('[data-item]');
    if (item) fillInspector(item.id.slice('event-'.length));
  });

  form.addEventListener('input', () => requestAnimationFrame(render));
  form.addEventListener('change', () => requestAnimationFrame(render));
  root.querySelector('[data-clear-filters]')?.addEventListener('click', () => requestAnimationFrame(render));

  const grade = form.querySelector('[data-filter="grade"]');
  const period = form.querySelector('[data-filter="period"]');
  grade?.addEventListener('change', () => {
    const jump = payload.jumps.find((entry) => entry.id === grade.value);
    if (jump) jumpTo(jump.start, jump.end);
  });
  period?.addEventListener('change', () => {
    const jump = payload.jumps.find((entry) => entry.id === period.value);
    if (jump) jumpTo(jump.start, jump.end);
  });

  function openHash() {
    const id = location.hash.startsWith('#event-') ? location.hash.slice('#event-'.length) : '';
    if (id) selectEvent(id, false);
  }
  window.addEventListener('hashchange', openHash);
  render();
  openHash();
})();
