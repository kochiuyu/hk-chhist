(function () {
  const root = document.querySelector('[data-places]');
  if (!root) return;
  const dataUrl = root.getAttribute('data-places-src');
  if (!dataUrl) return;

  const searchInput = root.querySelector('[data-places-search]');
  const periodButtons = [...root.querySelectorAll('[data-places-period]')];
  const regionButtons = [...root.querySelectorAll('[data-places-region]')];
  const inspector = root.querySelector('[data-places-inspector]');
  const empty = root.querySelector('[data-places-empty]');
  const detail = root.querySelector('[data-places-detail]');
  const countNode = root.querySelector('[data-places-count]');
  const grid = root.querySelector('[data-places-grid]');
  const moreButton = root.querySelector('[data-places-more]');
  const tableBody = root.querySelector('[data-places-table-body]');
  const pinLayer = root.querySelector('[data-places-pins]');
  const clusterLayer = root.querySelector('[data-places-clusters]');
  const tooltip = root.querySelector('[data-places-tooltip]');
  const clusterToggle = root.querySelector('[data-places-cluster-toggle]');
  const pinCountNode = root.querySelector('[data-places-pin-count]');
  const svg = root.querySelector('.places-map svg');
  const svgWrap = root.querySelector('.places-svg-wrap');

  let payload = { locale: root.dataset.locale || 'zh-HK', places: [], kinds: {}, labels: {}, pageSize: 24 };
  let places = [];
  let byId = new Map();
  let pins = [];
  let rows = [];
  let cards = [];
  let period = 'all';
  let region = 'all';
  let query = '';
  let sortKey = 'modern';
  let sortDir = 1;
  let selectedId = '';
  let hoverId = '';
  let shownLimit = 24;
  let clusterMode = true;
  let interacting = false;
  const home = parseView(svg?.dataset.homeViewbox || svg?.getAttribute('viewBox') || '0 0 100 100');
  let view = { ...home };
  let dragging = false;
  let dragMoved = false;
  let dragStart = null;
  let viewRaf = 0;
  let settleTimer = 0;
  let searchTimer = 0;
  let pendingView = null;

  const hongKongIds = new Set();
  const gbaCoreIds = new Set();
  const jiangnanCoreIds = new Set();
  const clusterRegions = ['north', 'jiangnan', 'gba', 'west'];

  function parseView(text) {
    const [x, y, w, h] = String(text).trim().split(/\s+/).map(Number);
    return { x, y, w, h };
  }

  function fold(text) {
    return String(text || '')
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/['’]/g, '');
  }

  function matches(place) {
    if (region === 'hongkong') {
      if (!hongKongIds.has(place.id)) return false;
    } else if (region !== 'all' && place.mapRegion !== region) {
      return false;
    }
    if (!query) return true;
    return fold(place.search).includes(fold(query));
  }

  function periodName(place) {
    if (period === 'all') return place.allPeriodName;
    return place.periodNames[period] || place.short || place.modern;
  }

  function zoomLevel() {
    return home.w / view.w;
  }

  function clusterViewActive() {
    return clusterMode && region === 'all' && !query && zoomLevel() < 1.2;
  }

  function clampView(next) {
    const minW = home.w / 18;
    const minH = home.h / 18;
    const w = Math.min(home.w, Math.max(minW, next.w));
    const h = Math.min(home.h, Math.max(minH, next.h));
    const x = Math.min(home.x + home.w - w, Math.max(home.x, next.x));
    const y = Math.min(home.y + home.h - h, Math.max(home.y, next.y));
    return { x, y, w, h };
  }

  function regionLabel(id) {
    const labels = payload.labels || {};
    if (id === 'north') return labels.regionNorth || id;
    if (id === 'jiangnan') return labels.regionJiangnan || id;
    if (id === 'gba') return labels.regionGba || id;
    if (id === 'hongkong') return labels.regionHongKong || id;
    if (id === 'west') return labels.regionWest || id;
    return id;
  }

  function syncMapScale() {
    if (!svg) return 1;
    const rect = svg.getBoundingClientRect();
    const pxPerUnit = rect.width > 0 ? rect.width / view.w : 1;
    const compact = rect.width < 560;
    const fontPx = compact ? 12 : 11;
    svg.style.setProperty('--places-label-size', `${fontPx / pxPerUnit}px`);
    svg.style.setProperty('--places-label-stroke', `${2.6 / pxPerUnit}px`);
    svg.style.setProperty('--places-pin-stroke', `${1.2 / pxPerUnit}px`);
    const primary = (compact ? 4.6 : 4.2) / pxPerUnit;
    const secondary = (compact ? 3.3 : 3.05) / pxPerUnit;
    const stroke = 1.2 / pxPerUnit;
    pins.forEach((pin) => {
      const circle = pin.querySelector('circle');
      if (!circle) return;
      const place = byId.get(pin.dataset.placePin);
      circle.setAttribute('r', String(place?.labelPriority ? primary : secondary));
      circle.setAttribute('stroke-width', String(stroke));
    });
    clusterLayer?.querySelectorAll('[data-place-cluster]').forEach((cluster) => {
      const circle = cluster.querySelector('circle');
      const countText = cluster.querySelector('.places-cluster-count');
      const nameText = cluster.querySelector('.places-cluster-name');
      const count = Number(cluster.dataset.count || 0);
      const radius = Math.max(15, Math.min(22, 11 + Math.sqrt(count) * 0.7)) / pxPerUnit;
      if (circle) {
        circle.setAttribute('r', String(radius));
        circle.setAttribute('stroke-width', String(1.6 / pxPerUnit));
      }
      if (countText) {
        countText.setAttribute('font-size', String((compact ? 12 : 11) / pxPerUnit));
        countText.setAttribute('y', String(4 / pxPerUnit));
      }
      if (nameText) {
        nameText.setAttribute('font-size', String((compact ? 12 : 11) / pxPerUnit));
        nameText.setAttribute('y', String(radius + 13 / pxPerUnit));
      }
    });
    return pxPerUnit;
  }

  function applyViewBox() {
    if (!svg) return;
    svg.setAttribute('viewBox', `${view.x} ${view.y} ${view.w} ${view.h}`);
    svg.style.setProperty('--places-zoom', String(zoomLevel()));
    syncMapScale();
  }

  function applyView(options) {
    applyViewBox();
    if (!options || options.labels !== false) settleMap();
  }

  function scheduleView() {
    pendingView = { ...view };
    if (viewRaf) return;
    viewRaf = requestAnimationFrame(() => {
      viewRaf = 0;
      if (pendingView) view = pendingView;
      applyViewBox();
    });
    interacting = true;
    window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(() => {
      interacting = false;
      settleMap();
    }, 120);
  }

  function settleMap() {
    interacting = false;
    syncClustersAndPins();
    placeLabels();
    updatePinCount();
  }

  function zoomAt(factor, cx, cy, immediate) {
    const nextW = view.w / factor;
    const nextH = view.h / factor;
    const nx = cx - ((cx - view.x) * nextW) / view.w;
    const ny = cy - ((cy - view.y) * nextH) / view.h;
    view = clampView({ x: nx, y: ny, w: nextW, h: nextH });
    if (immediate) applyView();
    else scheduleView();
  }

  function resetView() {
    view = { ...home };
    applyView();
  }

  function zoomToPlaces(list, immediate) {
    if (!list.length) {
      resetView();
      return;
    }
    const xs = list.map((place) => place.x);
    const ys = list.map((place) => place.y);
    const padX = 36;
    const padY = 28;
    let minX = Math.min(...xs) - padX;
    let minY = Math.min(...ys) - padY;
    let maxX = Math.max(...xs) + padX;
    let maxY = Math.max(...ys) + padY;
    let w = Math.max(70, maxX - minX);
    let h = Math.max(50, maxY - minY);
    const aspect = home.w / home.h;
    if (w / h > aspect) h = w / aspect;
    else w = h * aspect;
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    view = clampView({ x: cx - w / 2, y: cy - h / 2, w, h });
    if (immediate) applyView();
    else {
      applyViewBox();
      settleMap();
    }
  }

  function overlaps(a, b, pxPerUnit) {
    const padPx = svg && svg.getBoundingClientRect().width < 560 ? 2.2 : 1.4;
    const pad = padPx / (pxPerUnit || 1);
    return a.x < b.x + b.w + pad && a.x + a.w + pad > b.x && a.y < b.y + b.h + pad && a.y + a.h + pad > b.y;
  }

  function measuredBox(label, x, y, dx, dy, anchor) {
    label.setAttribute('x', String(dx));
    label.setAttribute('y', String(dy));
    label.setAttribute('text-anchor', anchor);
    const local = label.getBBox();
    return { x: x + local.x, y: y + local.y, w: local.width, h: local.height, local };
  }

  function nearestDistance(box, x, y) {
    const nx = Math.max(box.x, Math.min(x, box.x + box.w));
    const ny = Math.max(box.y, Math.min(y, box.y + box.h));
    return Math.hypot(nx - x, ny - y);
  }

  function revealMatchingLabels() {
    return Boolean(query) || region !== 'all' || period !== 'all' || zoomLevel() >= 1.2;
  }

  function labelOffsets(pxPerUnit) {
    const unit = pxPerUnit > 0 ? pxPerUnit : 1;
    const radii = revealMatchingLabels() ? [7, 9, 11, 13, 15, 18, 22, 26, 30, 34, 36] : [7, 9, 11, 13, 15];
    const options = [];
    for (const r of radii) {
      options.push(
        [r, -2, 'start'], [-r, -2, 'end'],
        [0, -r - 1, 'middle'], [0, r + 8, 'middle'],
        [r * 0.72, r + 6, 'start'], [-r * 0.72, r + 6, 'end'],
        [r * 0.72, -r, 'start'], [-r * 0.72, -r, 'end'],
        [r, 8, 'start'], [-r, 8, 'end'],
        [r * 0.4, -r - 2, 'start'], [-r * 0.4, -r - 2, 'end'],
      );
    }
    return options.map(([dx, dy, anchor]) => [dx / unit, dy / unit, anchor]);
  }

  function setLeader(pin, box, distancePx) {
    const line = pin.querySelector('[data-place-leader]');
    if (!line) return;
    if (!box || distancePx <= 8) {
      line.setAttribute('visibility', 'hidden');
      return;
    }
    const local = box.local;
    const nx = Math.max(local.x, Math.min(0, local.x + local.width));
    const ny = Math.max(local.y, Math.min(0, local.y + local.height));
    line.setAttribute('visibility', 'visible');
    line.setAttribute('x1', '0');
    line.setAttribute('y1', '0');
    line.setAttribute('x2', String(nx));
    line.setAttribute('y2', String(ny));
  }

  function neighbourCount(place) {
    return places.filter((other) => other !== place && Math.hypot(other.x - place.x, other.y - place.y) < 42).length;
  }

  function hideTooltip() {
    if (!tooltip) return;
    tooltip.hidden = true;
    tooltip.textContent = '';
  }

  function showTooltip(place, pin) {
    if (!tooltip || !svgWrap || !place || !pin) return;
    const circle = pin.querySelector('circle');
    if (!circle) return;
    const wrapBox = svgWrap.getBoundingClientRect();
    const pinBox = circle.getBoundingClientRect();
    tooltip.hidden = false;
    tooltip.replaceChildren();
    const modern = document.createElement('strong');
    modern.textContent = place.modern;
    const historical = document.createElement('span');
    historical.textContent = periodName(place);
    tooltip.append(modern, historical);
    const left = pinBox.left - wrapBox.left + pinBox.width / 2;
    const top = pinBox.top - wrapBox.top;
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${Math.max(8, top - 8)}px`;
  }

  function placeLabels() {
    if (!svg || interacting) return;
    if (clusterViewActive()) {
      pins.forEach((pin) => {
        pin.classList.add('is-label-hidden');
        setLeader(pin, null, 0);
      });
      return;
    }
    const pxPerUnit = syncMapScale();
    const pinRadius = 5.2 / pxPerUnit;
    const pinBoxes = places.map((place) => ({ id: place.id, x: place.x - pinRadius, y: place.y - pinRadius, w: pinRadius * 2, h: pinRadius * 2 }));
    const occupied = [];
    const visible = pins.filter((pin) => !pin.classList.contains('is-hidden'));
    const reveal = revealMatchingLabels();
    const offsets = labelOffsets(pxPerUnit);
    visible.sort((a, b) => {
      const left = byId.get(a.dataset.placePin);
      const right = byId.get(b.dataset.placePin);
      const leftForce = Number(left?.id === selectedId || left?.id === hoverId) * 2 + Number(left?.labelPriority);
      const rightForce = Number(right?.id === selectedId || right?.id === hoverId) * 2 + Number(right?.labelPriority);
      return rightForce - leftForce || neighbourCount(right) - neighbourCount(left) || String(a.dataset.placePin).localeCompare(String(b.dataset.placePin));
    });
    const pending = [];
    for (const pin of visible) {
      const place = byId.get(pin.dataset.placePin);
      const label = pin.querySelector('[data-place-label]');
      if (!place || !label) continue;
      label.textContent = periodName(place);
      pin.classList.remove('is-label-hidden');
      const focused = place.id === selectedId || place.id === hoverId;
      let chosen = offsets[0];
      let chosenBox = null;
      let chosenDistance = Infinity;
      const skipSecondary = !reveal && !focused && !place.labelPriority;
      const maxPushPx = reveal ? 36 : focused || place.labelPriority ? 16 : 14;
      if (!skipSecondary) for (const option of offsets) {
        const box = measuredBox(label, place.x, place.y, option[0], option[1], option[2]);
        const distancePx = nearestDistance(box, place.x, place.y) * pxPerUnit;
        if (distancePx > maxPushPx) continue;
        const edge = 2 / pxPerUnit;
        if (box.x < view.x + edge || box.y < view.y + edge || box.x + box.w > view.x + view.w - edge || box.y + box.h > view.y + view.h - edge) continue;
        if (pinBoxes.some((other) => other.id !== place.id && overlaps(box, other, pxPerUnit))) continue;
        if (occupied.some((other) => overlaps(box, other, pxPerUnit))) continue;
        chosen = option;
        chosenBox = box;
        chosenDistance = distancePx;
        break;
      }
      if (!chosenBox && !focused) {
        pin.classList.add('is-label-hidden');
        setLeader(pin, null, 0);
        pending.push(pin);
        continue;
      }
      if (!chosenBox) {
        chosenBox = measuredBox(label, place.x, place.y, chosen[0], chosen[1], chosen[2]);
        chosenDistance = nearestDistance(chosenBox, place.x, place.y) * pxPerUnit;
      }
      occupied.push(chosenBox);
      label.setAttribute('x', String(chosen[0]));
      label.setAttribute('y', String(chosen[1]));
      label.setAttribute('text-anchor', chosen[2]);
      setLeader(pin, chosenBox, chosenDistance);
    }
    if (!reveal) return;
    const fallbackOffsets = [];
    const unit = pxPerUnit > 0 ? pxPerUnit : 1;
    for (const r of [34, 40, 46, 54, 62, 72, 84, 96, 108]) {
      fallbackOffsets.push(
        [r / unit, -2 / unit, 'start'], [-r / unit, -2 / unit, 'end'],
        [0, (-r - 1) / unit, 'middle'], [0, (r + 8) / unit, 'middle'],
        [(r * 0.72) / unit, (r + 6) / unit, 'start'], [(-r * 0.72) / unit, (r + 6) / unit, 'end'],
        [(r * 0.72) / unit, -r / unit, 'start'], [(-r * 0.72) / unit, -r / unit, 'end'],
        [(r * 0.4) / unit, (-r - 2) / unit, 'start'], [(-r * 0.4) / unit, (-r - 2) / unit, 'end'],
        [r / unit, 8 / unit, 'start'], [-r / unit, 8 / unit, 'end'],
      );
    }
    for (const pin of pending) {
      const place = byId.get(pin.dataset.placePin);
      const label = pin.querySelector('[data-place-label]');
      if (!place || !label) continue;
      if (place.x < view.x || place.x > view.x + view.w || place.y < view.y || place.y > view.y + view.h) continue;
      let chosenBox = null;
      let chosen = null;
      let chosenDistance = Infinity;
      for (const option of fallbackOffsets) {
        const box = measuredBox(label, place.x, place.y, option[0], option[1], option[2]);
        const distancePx = nearestDistance(box, place.x, place.y) * pxPerUnit;
        if (distancePx > 112) continue;
        const edge = 2 / pxPerUnit;
        if (box.x < view.x + edge || box.y < view.y + edge || box.x + box.w > view.x + view.w - edge || box.y + box.h > view.y + view.h - edge) continue;
        if (pinBoxes.some((other) => other.id !== place.id && overlaps(box, other, pxPerUnit))) continue;
        if (occupied.some((other) => overlaps(box, other, pxPerUnit))) continue;
        chosen = option;
        chosenBox = box;
        chosenDistance = distancePx;
        break;
      }
      if (!chosenBox) continue;
      pin.classList.remove('is-label-hidden');
      occupied.push(chosenBox);
      label.setAttribute('x', String(chosen[0]));
      label.setAttribute('y', String(chosen[1]));
      label.setAttribute('text-anchor', chosen[2]);
      setLeader(pin, chosenBox, chosenDistance);
    }
  }

  function matchingPlaces() {
    return places.filter(matches);
  }

  function cardMarkup(place) {
    const article = document.createElement('article');
    article.className = 'places-card';
    article.dataset.placeCard = place.id;
    article.dataset.mapRegion = place.mapRegion || '';
    if (place.id === selectedId) article.classList.add('is-selected');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'places-card-open';
    button.dataset.placeOpen = place.id;
    const photo = document.createElement('span');
    photo.className = 'places-card-photo';
    if (place.visitableSite) {
      const image = document.createElement('img');
      image.src = place.visitableSite.src;
      image.width = place.visitableSite.width;
      image.height = place.visitableSite.height;
      image.alt = place.visitableSite.name;
      image.loading = 'lazy';
      image.decoding = 'async';
      const badge = document.createElement('span');
      const illustration = place.visitableSite.kind === 'illustration';
      badge.className = illustration ? 'places-visitable-badge is-illustration' : 'places-visitable-badge';
      badge.textContent = illustration ? payload.labels.illustrationBadge : payload.labels.visitableBadge;
      photo.append(image, badge);
    } else {
      photo.classList.add('places-card-empty');
      photo.textContent = payload.labels.noPhoto || '';
    }
    const body = document.createElement('span');
    body.className = 'places-card-body';
    const title = document.createElement('strong');
    title.textContent = place.modern;
    const subtitle = document.createElement('span');
    subtitle.textContent = place.visitableSite ? place.visitableSite.name : place.region;
    body.append(title, subtitle);
    button.append(photo, body);
    article.append(button);
    return article;
  }

  function renderCards() {
    if (!grid) return;
    const matched = matchingPlaces();
    const visible = matched.slice(0, shownLimit);
    grid.replaceChildren(...visible.map(cardMarkup));
    cards = [...grid.querySelectorAll('[data-place-card]')];
    if (countNode && payload.labels.shownCount) {
      countNode.textContent = payload.labels.shownCount
        .replace('{shown}', String(visible.length))
        .replace('{total}', String(matched.length));
    }
    if (moreButton) {
      moreButton.hidden = visible.length >= matched.length;
      moreButton.textContent = payload.labels.showMore || moreButton.textContent;
    }
  }

  function renderTable() {
    if (!tableBody) return;
    const fragment = document.createDocumentFragment();
    for (const place of places) {
      const row = document.createElement('tr');
      row.id = `place-row-${place.id}`;
      row.dataset.placeRow = place.id;
      row.dataset.mapRegion = place.mapRegion || '';
      row.dataset.modern = place.modern;
      row.dataset.region = place.region;
      row.dataset.period = periodName(place);
      const nameCell = document.createElement('th');
      nameCell.scope = 'row';
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.placeOpen = place.id;
      button.dataset.periodName = '';
      button.textContent = periodName(place);
      nameCell.append(button);
      const modern = document.createElement('td');
      modern.textContent = place.modern;
      const regionCell = document.createElement('td');
      regionCell.textContent = place.region;
      const timeline = document.createElement('td');
      timeline.textContent = place.timeline.map((step) => `${step.dynasty} ${step.name}`).join(' → ');
      row.append(nameCell, modern, regionCell, timeline);
      fragment.append(row);
    }
    tableBody.replaceChildren(fragment);
    rows = [...tableBody.querySelectorAll('[data-place-row]')];
    sortRows();
  }

  function ensurePins() {
    if (!pinLayer || pins.length) return;
    const fragment = document.createDocumentFragment();
    for (const place of places) {
      const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      group.setAttribute('class', place.labelPriority ? 'places-pin is-primary' : 'places-pin is-secondary');
      group.dataset.placePin = place.id;
      group.dataset.mapRegion = place.mapRegion || '';
      group.setAttribute('transform', `translate(${place.x} ${place.y})`);
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('r', '4.2');
      circle.setAttribute('tabindex', '0');
      circle.setAttribute('role', 'button');
      circle.setAttribute('aria-label', `${place.modern} · ${place.periodNames['qin-han'] || place.short}`);
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('class', 'places-leader');
      line.dataset.placeLeader = '';
      line.setAttribute('visibility', 'hidden');
      line.setAttribute('x1', '0');
      line.setAttribute('y1', '0');
      line.setAttribute('x2', '0');
      line.setAttribute('y2', '0');
      line.setAttribute('vector-effect', 'non-scaling-stroke');
      const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      label.setAttribute('class', 'places-label');
      label.dataset.placeLabel = place.id;
      label.textContent = place.short;
      group.append(circle, line, label);
      fragment.append(group);
    }
    pinLayer.append(fragment);
    pins = [...pinLayer.querySelectorAll('[data-place-pin]')];
  }

  function renderClusters() {
    if (!clusterLayer) return;
    const fragment = document.createDocumentFragment();
    for (const id of clusterRegions) {
      const members = matchingPlaces().filter((place) => place.mapRegion === id);
      if (!members.length) continue;
      const x = members.reduce((sum, place) => sum + place.x, 0) / members.length;
      const y = members.reduce((sum, place) => sum + place.y, 0) / members.length;
      const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      group.setAttribute('class', 'places-cluster');
      group.dataset.placeCluster = id;
      group.dataset.count = String(members.length);
      group.setAttribute('transform', `translate(${x} ${y})`);
      group.setAttribute('tabindex', '0');
      group.setAttribute('role', 'button');
      group.setAttribute('aria-label', `${regionLabel(id)} · ${members.length}`);
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('r', '18');
      const count = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      count.setAttribute('class', 'places-cluster-count');
      count.setAttribute('text-anchor', 'middle');
      count.setAttribute('y', '4');
      count.textContent = String(members.length);
      const name = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      name.setAttribute('class', 'places-cluster-name');
      name.setAttribute('text-anchor', 'middle');
      name.setAttribute('y', '32');
      name.textContent = regionLabel(id);
      group.append(circle, count, name);
      fragment.append(group);
    }
    clusterLayer.replaceChildren(fragment);
  }

  function updatePinCount() {
    if (!pinCountNode) return;
    const visible = matchingPlaces().length;
    const template = payload.labels.pinCount || '{n}';
    pinCountNode.textContent = template.replace('{n}', String(clusterViewActive() ? clusterRegions.filter((id) => matchingPlaces().some((place) => place.mapRegion === id)).length : visible));
  }

  function syncClusterToggle() {
    if (!clusterToggle) return;
    clusterToggle.setAttribute('aria-pressed', String(clusterMode));
    clusterToggle.textContent = clusterMode
      ? (payload.labels.clusters || clusterToggle.textContent)
      : (payload.labels.allPins || clusterToggle.textContent);
  }

  function syncClustersAndPins() {
    ensurePins();
    const clustered = clusterViewActive();
    if (clusterLayer) clusterLayer.toggleAttribute('hidden', !clustered);
    if (pinLayer) pinLayer.toggleAttribute('hidden', clustered);
    if (clustered) {
      renderClusters();
      pins.forEach((pin) => {
        pin.classList.add('is-hidden');
        const place = byId.get(pin.dataset.placePin);
        const label = pin.querySelector('[data-place-label]');
        if (label && place) label.textContent = periodName(place);
      });
    } else {
      for (const pin of pins) {
        const place = byId.get(pin.dataset.placePin);
        const show = Boolean(place && matches(place));
        pin.classList.toggle('is-hidden', !show);
        pin.classList.toggle('is-match', Boolean(query) && show);
        pin.classList.toggle('is-selected', pin.dataset.placePin === selectedId);
        const label = pin.querySelector('[data-place-label]');
        if (label && place) label.textContent = periodName(place);
      }
    }
    syncClusterToggle();
    updatePinCount();
  }

  function setHash(id) {
    const next = id ? `#place-${id}` : '';
    if ((location.hash || '') === next) return;
    history.replaceState(null, '', `${location.pathname}${location.search}${next}`);
  }

  function hashPlaceId() {
    const raw = decodeURIComponent((location.hash || '').replace(/^#/, ''));
    if (!raw) return '';
    if (raw.startsWith('place-')) return raw.slice(6);
    return byId.has(raw) ? raw : '';
  }

  function renderInspector(id, options) {
    const place = byId.get(id);
    if (!place || !detail || !empty) return;
    selectedId = id;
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
        image.decoding = 'async';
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
    hideTooltip();
    pins.forEach((pin) => pin.classList.toggle('is-selected', pin.dataset.placePin === id));
    rows.forEach((row) => row.classList.toggle('is-selected', row.dataset.placeRow === id));
    cards.forEach((card) => card.classList.toggle('is-selected', card.dataset.placeCard === id));
    if (!options || options.hash !== false) setHash(id);
    if (clusterViewActive()) {
      clusterMode = false;
      zoomToPlaces([place], true);
    }
    placeLabels();
    if (!options || options.scroll !== false) inspector?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function applyFilters(options) {
    if (!options || options.resetPage !== false) shownLimit = payload.pageSize || 24;
    for (const row of rows) {
      const place = byId.get(row.dataset.placeRow);
      const show = Boolean(place && matches(place));
      row.hidden = !show;
      const name = row.querySelector('[data-period-name]');
      if (name && place) name.textContent = periodName(place);
      row.dataset.period = place ? periodName(place) : '';
    }
    renderCards();
    syncClustersAndPins();
    placeLabels();
  }

  function sortRows() {
    if (!tableBody) return;
    const ordered = [...rows].sort((a, b) => {
      const left = sortKey === 'period' ? a.dataset.period : sortKey === 'region' ? a.dataset.region : a.dataset.modern;
      const right = sortKey === 'period' ? b.dataset.period : sortKey === 'region' ? b.dataset.region : b.dataset.modern;
      return left.localeCompare(right, payload.locale === 'en' ? 'en' : 'zh-HK') * sortDir;
    });
    ordered.forEach((row) => tableBody.append(row));
  }

  function selectRegion(next, zoom) {
    region = next || 'all';
    regionButtons.forEach((item) => item.setAttribute('aria-pressed', String(item.dataset.placesRegion === region)));
    applyFilters();
    sortRows();
    if (!zoom) return;
    if (region === 'all') resetView();
    else if (region === 'gba') {
      zoomToPlaces(places.filter((place) => gbaCoreIds.has(place.id)), true);
      if (view.w > home.w / 16) {
        const cx = view.x + view.w / 2;
        const cy = view.y + view.h / 2;
        zoomAt(view.w / (home.w / 16), cx, cy, true);
      }
    } else if (region === 'hongkong') {
      zoomToPlaces(places.filter((place) => hongKongIds.has(place.id)), true);
      if (view.w > home.w / 18) {
        const cx = view.x + view.w / 2;
        const cy = view.y + view.h / 2;
        zoomAt(view.w / (home.w / 18), cx, cy, true);
      }
    } else if (region === 'jiangnan') {
      zoomToPlaces(places.filter((place) => jiangnanCoreIds.has(place.id)), true);
      if (view.w > home.w / 8) {
        const cx = view.x + view.w / 2;
        const cy = view.y + view.h / 2;
        zoomAt(view.w / (home.w / 8), cx, cy, true);
      }
    } else zoomToPlaces(places.filter(matches), true);
  }

  function bindUi() {
    periodButtons.forEach((button) => {
      button.addEventListener('click', () => {
        period = button.dataset.placesPeriod || 'all';
        periodButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
        applyFilters();
        sortRows();
      });
    });

    regionButtons.forEach((button) => {
      button.addEventListener('click', () => {
        selectRegion(button.dataset.placesRegion || 'all', true);
      });
    });

    searchInput?.addEventListener('input', () => {
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(() => {
        query = searchInput.value.trim();
        applyFilters();
        const visible = matchingPlaces();
        if (!query) resetView();
        else if (visible.length === 1) {
          zoomToPlaces(visible, true);
          renderInspector(visible[0].id);
        } else if (visible.length > 0) zoomToPlaces(visible, true);
      }, 120);
    });

    moreButton?.addEventListener('click', () => {
      shownLimit += payload.pageSize || 24;
      renderCards();
    });

    clusterToggle?.addEventListener('click', () => {
      clusterMode = !clusterMode;
      if (clusterMode && (region !== 'all' || query)) {
        query = '';
        if (searchInput) searchInput.value = '';
        selectRegion('all', true);
        return;
      }
      applyFilters({ resetPage: false });
    });

    root.addEventListener('click', (event) => {
      const cluster = event.target.closest('[data-place-cluster]');
      if (cluster && root.contains(cluster)) {
        selectRegion(cluster.dataset.placeCluster, true);
        return;
      }
      const pin = event.target.closest('[data-place-pin]');
      if (pin && root.contains(pin)) {
        if (dragMoved) return;
        renderInspector(pin.dataset.placePin);
        return;
      }
      const open = event.target.closest('[data-place-open]');
      if (open && root.contains(open)) renderInspector(open.dataset.placeOpen);
    });

    root.addEventListener('keydown', (event) => {
      const cluster = event.target.closest('[data-place-cluster]');
      if (cluster && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        selectRegion(cluster.dataset.placeCluster, true);
        return;
      }
      const pin = event.target.closest('[data-place-pin]');
      if (pin && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        renderInspector(pin.dataset.placePin);
      }
    });

    root.addEventListener('pointerover', (event) => {
      const pin = event.target.closest('[data-place-pin]');
      if (!pin || pin.classList.contains('is-hidden')) return;
      hoverId = pin.dataset.placePin;
      showTooltip(byId.get(hoverId), pin);
    });
    root.addEventListener('pointerout', (event) => {
      const pin = event.target.closest('[data-place-pin]');
      if (!pin) return;
      if (pin.contains(event.relatedTarget)) return;
      hoverId = '';
      hideTooltip();
    });
    root.addEventListener('focusin', (event) => {
      const pin = event.target.closest('[data-place-pin]');
      if (!pin) return;
      hoverId = pin.dataset.placePin;
      showTooltip(byId.get(hoverId), pin);
    });
    root.addEventListener('focusout', (event) => {
      const pin = event.target.closest('[data-place-pin]');
      if (!pin) return;
      hoverId = '';
      hideTooltip();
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

    root.querySelectorAll('[data-places-zoom]').forEach((button) => {
      button.addEventListener('click', () => {
        const action = button.dataset.placesZoom;
        if (action === 'reset') resetView();
        else zoomAt(action === 'in' ? 1.35 : 1 / 1.35, view.x + view.w / 2, view.y + view.h / 2, false);
      });
    });

    if (svg) {
      svg.addEventListener('wheel', (event) => {
        event.preventDefault();
        const point = svg.createSVGPoint();
        point.x = event.clientX;
        point.y = event.clientY;
        const mapped = point.matrixTransform(svg.getScreenCTM().inverse());
        zoomAt(event.deltaY < 0 ? 1.18 : 1 / 1.18, mapped.x, mapped.y, false);
      }, { passive: false });

      svg.addEventListener('pointerdown', (event) => {
        if (event.target.closest('[data-place-pin], [data-place-cluster]')) return;
        dragging = true;
        dragMoved = false;
        interacting = true;
        dragStart = { x: event.clientX, y: event.clientY, view: { ...view } };
        svg.setPointerCapture(event.pointerId);
      });
      svg.addEventListener('pointermove', (event) => {
        if (!dragging || !dragStart) return;
        const dx = event.clientX - dragStart.x;
        const dy = event.clientY - dragStart.y;
        if (Math.hypot(dx, dy) > 3) dragMoved = true;
        const rect = svg.getBoundingClientRect();
        view = clampView({
          x: dragStart.view.x - (dx / rect.width) * dragStart.view.w,
          y: dragStart.view.y - (dy / rect.height) * dragStart.view.h,
          w: dragStart.view.w,
          h: dragStart.view.h,
        });
        scheduleView();
      });
      const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        dragStart = null;
        interacting = false;
        settleMap();
        setTimeout(() => { dragMoved = false; }, 0);
      };
      svg.addEventListener('pointerup', endDrag);
      svg.addEventListener('pointercancel', endDrag);
    }

    window.addEventListener('resize', () => applyView());
    window.addEventListener('hashchange', () => {
      const id = hashPlaceId();
      if (id && byId.has(id)) renderInspector(id, { hash: false });
    });
  }

  async function boot() {
    bindUi();
    const response = await fetch(dataUrl);
    payload = await response.json();
    places = payload.places || [];
    byId = new Map(places.map((place) => [place.id, place]));
    shownLimit = payload.pageSize || 24;
    for (const id of payload.hongKongIds || []) hongKongIds.add(id);
    for (const id of payload.gbaCoreIds || []) gbaCoreIds.add(id);
    for (const id of payload.jiangnanCoreIds || []) jiangnanCoreIds.add(id);
    renderTable();
    applyFilters();
    applyView();
    const deepLink = hashPlaceId();
    if (deepLink && byId.has(deepLink)) renderInspector(deepLink, { hash: false, scroll: false });
    root.setAttribute('data-places-ready', 'true');
  }

  boot().catch((error) => {
    console.error(error);
  });
})();
