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
  const regionButtons = [...root.querySelectorAll('[data-places-region]')];
  const pins = [...root.querySelectorAll('[data-place-pin]')];
  const rows = [...root.querySelectorAll('[data-place-row]')];
  const cards = [...root.querySelectorAll('[data-place-card]')];
  const inspector = root.querySelector('[data-places-inspector]');
  const empty = root.querySelector('[data-places-empty]');
  const detail = root.querySelector('[data-places-detail]');
  const countNode = root.querySelector('[data-places-count]');
  const svg = root.querySelector('.places-map svg');
  let period = 'all';
  let region = 'all';
  let query = '';
  let sortKey = 'modern';
  let sortDir = 1;
  let selectedId = '';
  let hoverId = '';
  const home = parseView(svg?.dataset.homeViewbox || svg?.getAttribute('viewBox') || '0 0 100 100');
  let view = { ...home };
  let dragging = false;
  let dragMoved = false;
  let dragStart = null;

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

  const hongKongIds = new Set(['hongkong', 'central-hk', 'sheungwan', 'aberdeen', 'stanley', 'kowloon-walled-city', 'shatin', 'tuenmun', 'pingshan', 'yuenlong', 'fanling', 'taipo', 'saikung', 'lantau', 'cheungchau', 'tsuenwan', 'wanchai', 'saiyingpun', 'tsimshatsui', 'shamshuipo', 'pokfulam']);
  const gbaCoreIds = new Set([
    'guangzhou', 'foshan', 'humen', 'shenzhen', 'hongkong', 'central-hk', 'sheungwan', 'aberdeen', 'stanley',
    'tuenmun', 'pingshan', 'yuenlong', 'fanling', 'taipo', 'saikung', 'lantau', 'cheungchau', 'kowloon-walled-city', 'shatin', 'macau',
    'kaiping', 'yashan', 'zhongshan', 'zhuhai', 'zhaoqing', 'huizhou', 'meizhou', 'shaoguan', 'zhanjiang', 'dongguan',
    'tsuenwan', 'wanchai', 'yangjiang', 'saiyingpun', 'tsimshatsui', 'qingyuan', 'shamshuipo', 'pokfulam', 'maoming',
  ]);
  const jiangnanCoreIds = new Set([
    'shanghai', 'suzhou', 'wuxi', 'zhenjiang', 'yangzhou', 'nanjing',
    'hangzhou', 'liangzhu', 'shaoxing', 'hemudu', 'ningbo',
    'jiaxing', 'huzhou', 'changzhou', 'nantong', 'huaian',
  ]);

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

  function clampView(next) {
    const minW = home.w / 18;
    const minH = home.h / 18;
    const w = Math.min(home.w, Math.max(minW, next.w));
    const h = Math.min(home.h, Math.max(minH, next.h));
    const x = Math.min(home.x + home.w - w, Math.max(home.x, next.x));
    const y = Math.min(home.y + home.h - h, Math.max(home.y, next.y));
    return { x, y, w, h };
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
    const radius = (compact ? 4.6 : 4.2) / pxPerUnit;
    const stroke = 1.2 / pxPerUnit;
    pins.forEach((pin) => {
      const circle = pin.querySelector('circle');
      if (!circle) return;
      circle.setAttribute('r', String(radius));
      circle.setAttribute('stroke-width', String(stroke));
    });
    return pxPerUnit;
  }

  function applyView() {
    if (!svg) return;
    svg.setAttribute('viewBox', `${view.x} ${view.y} ${view.w} ${view.h}`);
    svg.style.setProperty('--places-zoom', String(zoomLevel()));
    syncMapScale();
    placeLabels();
  }

  function zoomAt(factor, cx, cy) {
    const nextW = view.w / factor;
    const nextH = view.h / factor;
    const nx = cx - ((cx - view.x) * nextW) / view.w;
    const ny = cy - ((cy - view.y) * nextH) / view.h;
    view = clampView({ x: nx, y: ny, w: nextW, h: nextH });
    applyView();
  }

  function resetView() {
    view = { ...home };
    applyView();
  }

  function zoomToPlaces(list) {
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
    applyView();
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

  function revealMatchingLabels() {
    return Boolean(query) || region !== 'all' || period !== 'all' || zoomLevel() >= 1.2;
  }

  function placeLabels() {
    if (!svg) return;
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

  function renderInspector(id) {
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
    placeLabels();
    inspector?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function applyFilters() {
    let shown = 0;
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
      const show = Boolean(place && matches(place));
      card.hidden = !show;
      if (show) shown += 1;
    }
    if (countNode && payload.labels.cardCount) {
      countNode.textContent = payload.labels.cardCount.replace('{n}', String(shown));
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

  regionButtons.forEach((button) => {
    button.addEventListener('click', () => {
      region = button.dataset.placesRegion || 'all';
      regionButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      applyFilters();
      sortRows();
      if (region === 'all') resetView();
      else if (region === 'gba') {
        zoomToPlaces(places.filter((place) => gbaCoreIds.has(place.id)));
        if (view.w > home.w / 16) {
          const cx = view.x + view.w / 2;
          const cy = view.y + view.h / 2;
          zoomAt(view.w / (home.w / 16), cx, cy);
        }
      } else if (region === 'hongkong') {
        zoomToPlaces(places.filter((place) => hongKongIds.has(place.id)));
        if (view.w > home.w / 18) {
          const cx = view.x + view.w / 2;
          const cy = view.y + view.h / 2;
          zoomAt(view.w / (home.w / 18), cx, cy);
        }
      } else if (region === 'jiangnan') {
        zoomToPlaces(places.filter((place) => jiangnanCoreIds.has(place.id)));
        if (view.w > home.w / 8) {
          const cx = view.x + view.w / 2;
          const cy = view.y + view.h / 2;
          zoomAt(view.w / (home.w / 8), cx, cy);
        }
      } else zoomToPlaces(places.filter(matches));
    });
  });

  searchInput?.addEventListener('input', () => {
    query = searchInput.value.trim();
    applyFilters();
    const visible = places.filter(matches);
    if (!query) resetView();
    else if (visible.length === 1) renderInspector(visible[0].id);
    else if (visible.length > 0) zoomToPlaces(visible);
  });

  pins.forEach((pin) => {
    const open = () => {
      if (dragMoved) return;
      renderInspector(pin.dataset.placePin);
    };
    pin.addEventListener('click', open);
    pin.addEventListener('mouseenter', () => {
      hoverId = pin.dataset.placePin;
      placeLabels();
    });
    pin.addEventListener('mouseleave', () => {
      hoverId = '';
      placeLabels();
    });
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
    });
  });

  cards.forEach((card) => {
    card.querySelector('[data-place-open]')?.addEventListener('click', () => {
      renderInspector(card.dataset.placeCard);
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

  root.querySelectorAll('[data-places-zoom]').forEach((button) => {
    button.addEventListener('click', () => {
      const action = button.dataset.placesZoom;
      if (action === 'reset') resetView();
      else zoomAt(action === 'in' ? 1.35 : 1 / 1.35, view.x + view.w / 2, view.y + view.h / 2);
    });
  });

  if (svg) {
    svg.addEventListener('wheel', (event) => {
      event.preventDefault();
      const point = svg.createSVGPoint();
      point.x = event.clientX;
      point.y = event.clientY;
      const mapped = point.matrixTransform(svg.getScreenCTM().inverse());
      zoomAt(event.deltaY < 0 ? 1.18 : 1 / 1.18, mapped.x, mapped.y);
    }, { passive: false });

    svg.addEventListener('pointerdown', (event) => {
      if (event.target.closest('[data-place-pin]')) return;
      dragging = true;
      dragMoved = false;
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
      svg.setAttribute('viewBox', `${view.x} ${view.y} ${view.w} ${view.h}`);
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      dragStart = null;
      placeLabels();
      setTimeout(() => { dragMoved = false; }, 0);
    };
    svg.addEventListener('pointerup', endDrag);
    svg.addEventListener('pointercancel', endDrag);
  }

  applyFilters();
  sortRows();
  applyView();
  window.addEventListener('resize', applyView);
})();
