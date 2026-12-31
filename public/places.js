(function () {
  const root = document.querySelector('[data-places]');
  if (!root) return;
  const dataNode = document.getElementById('places-data');
  if (!dataNode) return;
  const payload = JSON.parse(dataNode.textContent || '{}');
  const places = payload.places || [];
  const byId = new Map(places.map((place) => [place.id, place]));
  const searchInput = root.querySelector('[data-places-search]');
  const periodButtons = [...root.querySelectorAll('[data-places-period]')];
  const pins = [...root.querySelectorAll('[data-place-pin]')];
  const rows = [...root.querySelectorAll('[data-place-row]')];
  const cards = [...root.querySelectorAll('[data-place-card]')];
  const inspector = root.querySelector('[data-places-inspector]');
  const empty = root.querySelector('[data-places-empty]');
  const detail = root.querySelector('[data-places-detail]');
  const svg = root.querySelector('.places-map svg');
  let period = 'all';
  let query = '';
  let sortKey = 'modern';
  let sortDir = 1;

  function fold(text) {
    return String(text || '')
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/['’]/g, '');
  }

  function matches(place) {
    if (!query) return true;
    return fold(place.search).includes(fold(query));
  }

  function periodName(place) {
    if (period === 'all') return place.allPeriodName;
    return place.periodNames[period] || place.short || place.modern;
  }

  function overlaps(a, b) {
    return a.x < b.x + b.w + 1.6 && a.x + a.w + 1.6 > b.x && a.y < b.y + b.h + 1.6 && a.y + a.h + 1.6 > b.y;
  }

  function measuredBox(label, x, y, dx, dy, anchor) {
    label.setAttribute('x', String(dx));
    label.setAttribute('y', String(dy));
    label.setAttribute('text-anchor', anchor);
    const local = label.getBBox();
    return { x: x + local.x, y: y + local.y, w: local.width, h: local.height };
  }

  const OFFSETS = [];
  for (const r of [11, 15, 19, 24, 30, 38, 48, 60, 74, 90, 108, 128, 150, 172]) {
    OFFSETS.push(
      [r, -3, 'start'], [r, 11, 'start'], [-r, -3, 'end'], [-r, 11, 'end'],
      [0, -r, 'middle'], [0, r + 5, 'middle'],
      [Math.round(r * 0.75), -r, 'start'], [-Math.round(r * 0.75), -r, 'end'],
      [Math.round(r * 0.75), r + 4, 'start'], [-Math.round(r * 0.75), r + 4, 'end'],
      [r, -Math.round(r * 0.55), 'start'], [-r, -Math.round(r * 0.55), 'end'],
      [r, Math.round(r * 0.55) + 4, 'start'], [-r, Math.round(r * 0.55) + 4, 'end'],
    );
  }

  function neighbourCount(place) {
    return places.filter((other) => other !== place && Math.hypot(other.x - place.x, other.y - place.y) < 42).length;
  }

  function placeLabels() {
    if (!svg) return;
    const view = svg.viewBox.baseVal;
    const occupied = places.map((place) => ({ x: place.x - 6, y: place.y - 6, w: 12, h: 12 }));
    const visible = pins.filter((pin) => !pin.classList.contains('is-hidden'));
    visible.sort((a, b) => {
      const left = byId.get(a.dataset.placePin);
      const right = byId.get(b.dataset.placePin);
      return neighbourCount(right) - neighbourCount(left) || String(a.dataset.placePin).localeCompare(String(b.dataset.placePin));
    });
    for (const pin of visible) {
      const place = byId.get(pin.dataset.placePin);
      const label = pin.querySelector('[data-place-label]');
      if (!place || !label) continue;
      label.textContent = periodName(place);
      let chosen = OFFSETS[0];
      let chosenBox = null;
      for (const option of OFFSETS) {
        const box = measuredBox(label, place.x, place.y, option[0], option[1], option[2]);
        if (box.x < view.x + 2 || box.y < view.y + 2 || box.x + box.w > view.x + view.width - 2 || box.y + box.h > view.y + view.height - 2) continue;
        if (occupied.some((other) => overlaps(box, other))) continue;
        chosen = option;
        chosenBox = box;
        break;
      }
      if (!chosenBox) chosenBox = measuredBox(label, place.x, place.y, chosen[0], chosen[1], chosen[2]);
      occupied.push(chosenBox);
      label.setAttribute('x', String(chosen[0]));
      label.setAttribute('y', String(chosen[1]));
      label.setAttribute('text-anchor', chosen[2]);
    }
  }

  function renderInspector(id) {
    const place = byId.get(id);
    if (!place || !detail || !empty) return;
    empty.hidden = true;
    detail.hidden = false;
    detail.querySelector('[data-places-kind]').textContent = payload.kinds[place.kind] || place.kind;
    detail.querySelector('[data-places-modern]').textContent = place.modern;
    detail.querySelector('[data-places-region]').textContent = place.region;
    const timeline = detail.querySelector('[data-places-timeline]');
    timeline.replaceChildren(...place.timeline.map((step) => {
      const item = document.createElement('li');
      item.textContent = `${step.dynasty}　${step.name}`;
      return item;
    }));
    detail.querySelector('[data-places-significance]').textContent = place.significance;
    const visitable = detail.querySelector('[data-places-visitable]');
    if (visitable) {
      const site = place.visitableSite;
      visitable.hidden = !site;
      if (site) {
        const image = visitable.querySelector('[data-places-visitable-img]');
        const link = visitable.querySelector('[data-places-visitable-link]');
        const open = visitable.querySelector('[data-places-visitable-open]');
        const credit = visitable.querySelector('[data-places-visitable-credit]');
        const license = visitable.querySelector('[data-places-visitable-license]');
        const badge = visitable.querySelector('[data-places-visitable-badge]');
        const photoCredit = visitable.querySelector('[data-places-visitable-photo-credit]');
        const illustrationCredit = visitable.querySelector('[data-places-visitable-illustration-credit]');
        const illustration = site.kind === 'illustration';
        image.src = site.src;
        image.alt = site.name;
        image.width = site.width;
        image.height = site.height;
        link.href = site.src;
        open.href = site.src;
        visitable.querySelector('[data-places-visitable-name]').textContent = site.name;
        visitable.querySelector('[data-places-visitable-note]').textContent = site.note;
        if (badge) {
          badge.textContent = illustration ? payload.labels.illustrationBadge : payload.labels.visitableBadge;
          badge.classList.toggle('is-illustration', illustration);
        }
        if (photoCredit) photoCredit.hidden = illustration;
        if (illustrationCredit) {
          illustrationCredit.hidden = !illustration;
          illustrationCredit.textContent = payload.labels.illustrationCredit || site.credit;
        }
        if (!illustration) {
          credit.href = site.url;
          credit.textContent = site.credit;
          license.textContent = site.license;
          if (site.licenseUrl) {
            license.href = site.licenseUrl;
            license.hidden = false;
          } else {
            license.removeAttribute('href');
          }
        }
      }
    }
    const links = detail.querySelector('[data-places-links]');
    const items = [];
    for (const lesson of place.lessons) items.push([payload.labels.lessons, lesson]);
    for (const simulation of place.simulations) items.push([payload.labels.simulations, simulation]);
    for (const event of place.events) items.push([payload.labels.events, event]);
    links.replaceChildren(...items.map(([kind, link]) => {
      const item = document.createElement('li');
      const anchor = document.createElement('a');
      anchor.href = link.href;
      anchor.textContent = `${kind}：${link.label}`;
      item.append(anchor);
      return item;
    }));
    pins.forEach((pin) => pin.classList.toggle('is-selected', pin.dataset.placePin === id));
    rows.forEach((row) => row.classList.toggle('is-selected', row.dataset.placeRow === id));
    cards.forEach((card) => card.classList.toggle('is-selected', card.dataset.placeCard === id));
    root.querySelector(`[data-place-pin="${id}"]`)?.scrollIntoView({ block: 'nearest', inline: 'center' });
    inspector?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function applyFilters() {
    for (const pin of pins) {
      const place = byId.get(pin.dataset.placePin);
      const show = place && matches(place);
      pin.classList.toggle('is-hidden', !show);
      pin.classList.toggle('is-match', Boolean(query) && Boolean(show));
      const label = pin.querySelector('[data-place-label]');
      if (label && place) label.textContent = periodName(place);
    }
    for (const row of rows) {
      const place = byId.get(row.dataset.placeRow);
      const show = place && matches(place);
      row.hidden = !show;
      const name = row.querySelector('[data-period-name]');
      if (name && place) name.textContent = periodName(place);
      row.dataset.period = place ? periodName(place) : '';
    }
    for (const card of cards) {
      const place = byId.get(card.dataset.placeCard);
      card.hidden = !(place && matches(place));
    }
    placeLabels();
  }

  function sortRows() {
    const body = root.querySelector('.places-table tbody');
    if (!body) return;
    const ordered = [...rows].sort((a, b) => {
      const left = sortKey === 'period' ? a.dataset.period : sortKey === 'region' ? a.dataset.region : a.dataset.modern;
      const right = sortKey === 'period' ? b.dataset.period : sortKey === 'region' ? b.dataset.region : b.dataset.modern;
      return left.localeCompare(right, payload.locale === 'en' ? 'en' : 'zh-HK') * sortDir;
    });
    ordered.forEach((row) => body.append(row));
  }

  periodButtons.forEach((button) => {
    button.addEventListener('click', () => {
      period = button.dataset.placesPeriod || 'all';
      periodButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      applyFilters();
      sortRows();
    });
  });

  searchInput?.addEventListener('input', () => {
    query = searchInput.value.trim();
    applyFilters();
    const visible = places.filter(matches);
    if (visible.length === 1) renderInspector(visible[0].id);
    else if (visible.length > 0 && query) {
      root.querySelector(`[data-place-pin="${visible[0].id}"]`)?.scrollIntoView({ block: 'nearest', inline: 'center' });
    }
  });

  pins.forEach((pin) => {
    const open = () => renderInspector(pin.dataset.placePin);
    pin.addEventListener('click', open);
    pin.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open();
      }
    });
  });

  rows.forEach((row) => {
    row.querySelector('[data-place-open]')?.addEventListener('click', () => {
      renderInspector(row.dataset.placeRow);
      root.querySelector(`[data-place-pin="${row.dataset.placeRow}"]`)?.scrollIntoView({ block: 'center', inline: 'center' });
    });
  });

  cards.forEach((card) => {
    card.querySelector('[data-place-open]')?.addEventListener('click', () => {
      renderInspector(card.dataset.placeCard);
      root.querySelector(`[data-place-pin="${card.dataset.placeCard}"]`)?.scrollIntoView({ block: 'center', inline: 'center' });
    });
  });

  root.querySelectorAll('[data-places-sort]').forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.dataset.placesSort;
      if (sortKey === key) sortDir *= -1;
      else {
        sortKey = key;
        sortDir = 1;
      }
      sortRows();
    });
  });

  applyFilters();
  sortRows();
  window.addEventListener('resize', placeLabels);
})();
