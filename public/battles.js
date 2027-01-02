(() => {
  const atlas = document.querySelector('[data-battle-atlas]');
  const canvas = document.querySelector('[data-battle-atlas-canvas]');
  const stage = document.querySelector('[data-atlas-stage]');
  const filters = document.querySelector('[data-battle-filters]');
  const cards = [...document.querySelectorAll('[data-battle-card]')];
  const pins = [...document.querySelectorAll('[data-atlas-pin]')];
  const clusterLayer = document.querySelector('[data-atlas-clusters]');
  const labelLayer = document.querySelector('[data-atlas-labels]');
  const outlierLayer = document.querySelector('[data-atlas-outliers]');
  const fan = document.querySelector('[data-atlas-fan]');
  const previewTitle = document.querySelector('[data-preview-title]');
  const previewMeta = document.querySelector('[data-preview-meta]');
  const previewSides = document.querySelector('[data-preview-sides]');
  const previewCommanders = document.querySelector('[data-preview-commanders]');
  const previewTurning = document.querySelector('[data-preview-turning]');
  const previewCluster = document.querySelector('[data-preview-cluster]');
  const previewJump = document.querySelector('[data-preview-jump]');
  const previewImage = document.querySelector('[data-preview-image]');
  const previewCompare = document.querySelector('[data-preview-compare]');
  const countEl = document.querySelector('[data-filter-count]');
  const compareLeft = document.querySelector('[data-compare-left]');
  const compareRight = document.querySelector('[data-compare-right]');
  const loadingEl = document.querySelector('[data-atlas-loading]');
  const scaleEl = document.querySelector('[data-atlas-scale]');
  const inset = document.querySelector('[data-atlas-inset]');
  const canalToggle = document.querySelector('[data-atlas-canal]');
  if (!atlas || !canvas || !stage || !filters || !clusterLayer) return;

  const locale = atlas.getAttribute('data-locale') || 'zh-HK';
  const ctx = canvas.getContext('2d');
  const cardById = new Map(cards.map((card) => [card.getAttribute('data-battle-card'), card]));
  const pinById = new Map(pins.map((pin) => [pin.getAttribute('data-atlas-pin'), pin]));
  const MAX_ZOOM = 20;
  const CLUSTER_PX = 28;
  const NANJING = new Set(['jin-conquest-of-wu', 'sui-conquest-of-chen', 'yangtze-crossing-campaign']);

  let mapData = null;
  let mapPaths = null;
  let selectedId = 'red-cliffs';
  let preset = 'china';
  let showCanal = false;
  let previewMode = 'scene';
  let compareTouched = false;
  let cssW = 1;
  let cssH = 1;
  let dpr = 1;
  let home = { x: 0, y: 0, w: 960, h: 720 };
  let view = { ...home };
  let dragging = false;
  let dragStart = null;
  let pointers = new Map();
  let pinchStart = null;

  function rad(deg) { return (deg * Math.PI) / 180; }
  function project(lon, lat) {
    const { lon0, lat0, standardParallels, fit } = mapData.projection;
    const phi = rad(lat);
    const phi0 = rad(lat0);
    const phi1 = rad(standardParallels[0]);
    const phi2 = rad(standardParallels[1]);
    const n = (Math.sin(phi1) + Math.sin(phi2)) / 2;
    const c = Math.cos(phi1) ** 2 + 2 * n * Math.sin(phi1);
    const rho0 = Math.sqrt(c - 2 * n * Math.sin(phi0)) / n;
    const rho = Math.sqrt(Math.max(0, c - 2 * n * Math.sin(phi))) / n;
    const theta = n * rad(lon - lon0);
    const x = rho * Math.sin(theta);
    const y = rho0 - rho * Math.cos(theta);
    return {
      x: fit.ox + (x - fit.minX) * fit.scale,
      y: fit.oy + (fit.maxY - y) * fit.scale,
    };
  }

  function locName(entry) {
    if (!entry) return '';
    if (typeof entry === 'string') return entry;
    return entry[locale] || entry['zh-HK'] || entry.en || '';
  }

  function visibleCards() {
    const grade = filters.querySelector('[data-filter-grade]').value;
    const dynasty = filters.querySelector('[data-filter-dynasty]').value;
    const type = filters.querySelector('[data-filter-type]').value;
    const context = filters.querySelector('[data-filter-context]').value;
    const edbOnly = filters.querySelector('[data-filter-edb]').checked;
    const query = filters.querySelector('[data-filter-search]').value.trim().toLowerCase();
    return cards.filter((card) => {
      if (grade !== 'all' && card.dataset.grade !== grade) return false;
      if (dynasty !== 'all' && card.dataset.dynasty !== dynasty) return false;
      if (type !== 'all' && card.dataset.type !== type) return false;
      if (context !== 'all' && card.dataset.context !== context) return false;
      if (edbOnly && card.dataset.edb !== 'true') return false;
      if (query && !(card.dataset.search || '').toLowerCase().includes(query)) return false;
      return true;
    });
  }

  function pinAllowed(pin, visibleIds) {
    const id = pin.getAttribute('data-atlas-pin');
    if (!visibleIds.has(id)) return false;
    if (preset !== 'eurasia' && pin.getAttribute('data-scope') === 'eurasia' && preset === 'china') return false;
    return true;
  }

  function resizeCanvas() {
    const rect = stage.getBoundingClientRect();
    cssW = Math.max(1, Math.round(rect.width));
    cssH = Math.max(1, Math.round(rect.height));
    dpr = Math.max(1, window.devicePixelRatio || 1);
    canvas.style.width = `${cssW}px`;
    canvas.style.height = `${cssH}px`;
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
  }

  function fittedView(box) {
    const canvasAspect = cssW / cssH;
    const boxAspect = box.w / box.h;
    let w = box.w;
    let h = box.h;
    if (boxAspect > canvasAspect) h = w / canvasAspect;
    else w = h * canvasAspect;
    return {
      x: box.x + box.w / 2 - w / 2,
      y: box.y + box.h / 2 - h / 2,
      w,
      h,
    };
  }

  function clampView(next) {
    const minW = home.w / MAX_ZOOM;
    const minH = home.h / MAX_ZOOM;
    const w = Math.min(home.w * 1.04, Math.max(minW, next.w));
    const h = Math.min(home.h * 1.04, Math.max(minH, next.h));
    const padX = w * 0.08;
    const padY = h * 0.08;
    const x = Math.min(home.x + home.w - w + padX, Math.max(home.x - padX, next.x));
    const y = Math.min(home.y + home.h - h + padY, Math.max(home.y - padY, next.y));
    return { x, y, w, h };
  }

  function mapToScreen(x, y, current = view) {
    return {
      x: ((x - current.x) / current.w) * cssW,
      y: ((y - current.y) / current.h) * cssH,
    };
  }

  function zoomAt(factor, sx, sy) {
    const cx = view.x + (sx / cssW) * view.w;
    const cy = view.y + (sy / cssH) * view.h;
    const nextW = view.w / factor;
    const nextH = view.h / factor;
    view = clampView({
      x: cx - ((cx - view.x) * nextW) / view.w,
      y: cy - ((cy - view.y) * nextH) / view.h,
      w: nextW,
      h: nextH,
    });
    draw();
  }

  function parseMap(map) {
    if (!map?.land?.d || typeof Path2D !== 'function') return null;
    return {
      land: new Path2D(map.land.d),
      coast: new Path2D(map.land.coast || ''),
      grid: map.grid?.d ? new Path2D(map.grid.d) : null,
      lakes: (map.lakes || []).map((lake) => ({ path: new Path2D(lake.d), lake })),
      rivers: (map.rivers || []).map((river) => ({ path: new Path2D(river.d), river })),
      canal: map.canal?.d ? new Path2D(map.canal.d) : null,
    };
  }

  function theatreIds() {
    const ids = new Set([selectedId]);
    if (compareTouched && compareLeft && compareRight) {
      ids.add(compareLeft.value);
      ids.add(compareRight.value);
    }
    return ids;
  }

  function drawGeography() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = mapData?.sea?.fill || '#d7e4ea';
    ctx.fillRect(0, 0, cssW, cssH);
    if (!mapPaths) return;
    const sx = cssW / view.w;
    const sy = cssH / view.h;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, cssW, cssH);
    ctx.clip();
    ctx.setTransform(dpr * sx, 0, 0, dpr * sy, -view.x * dpr * sx, -view.y * dpr * sy);

    ctx.fillStyle = mapData.land.fill || '#f3ead8';
    ctx.fill(mapPaths.land);

    if (mapPaths.grid) {
      ctx.strokeStyle = 'rgba(142, 133, 117, 0.16)';
      ctx.lineWidth = 0.7 / sx;
      ctx.stroke(mapPaths.grid);
    }

    ctx.fillStyle = '#c5d7e0';
    ctx.strokeStyle = '#7f93a0';
    ctx.lineWidth = 0.8 / sx;
    for (const lake of mapPaths.lakes) {
      ctx.fill(lake.path);
      ctx.stroke(lake.path);
    }

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const river of mapPaths.rivers) {
      ctx.strokeStyle = river.river.kind === 'tributary' ? '#6f97a8' : '#5b8aa0';
      ctx.lineWidth = (river.river.kind === 'tributary' ? 0.95 : 1.35) / sx;
      ctx.stroke(river.path);
    }

    if (showCanal && mapPaths.canal) {
      ctx.setLineDash([4 / sx, 3 / sx]);
      ctx.strokeStyle = '#8a6a32';
      ctx.lineWidth = 1.15 / sx;
      ctx.stroke(mapPaths.canal);
      ctx.setLineDash([]);
    }

    ctx.strokeStyle = 'rgba(168, 196, 206, 0.85)';
    ctx.lineWidth = 3.2 / sx;
    ctx.stroke(mapPaths.coast);
    ctx.strokeStyle = mapData.land.stroke || '#8a7d68';
    ctx.lineWidth = 1.05 / sx;
    ctx.stroke(mapPaths.coast);

    const ids = theatreIds();
    for (const id of ids) {
      const pin = pinById.get(id);
      if (!pin) continue;
      const bbox = pin.getAttribute('data-bbox');
      if (bbox) {
        try {
          const [minLon, minLat, maxLon, maxLat] = JSON.parse(bbox);
          const ring = [
            project(minLon, minLat), project(maxLon, minLat),
            project(maxLon, maxLat), project(minLon, maxLat),
          ];
          ctx.beginPath();
          ring.forEach((pt, i) => (i ? ctx.lineTo(pt.x, pt.y) : ctx.moveTo(pt.x, pt.y)));
          ctx.closePath();
          ctx.fillStyle = 'rgba(176, 92, 64, 0.16)';
          ctx.fill();
        } catch { /* ignore bad bbox */ }
      }
      const route = pin.getAttribute('data-route');
      if (route) {
        try {
          const pts = JSON.parse(route).map(([lon, lat]) => project(lon, lat));
          if (pts.length >= 2) {
            ctx.beginPath();
            pts.forEach((pt, i) => (i ? ctx.lineTo(pt.x, pt.y) : ctx.moveTo(pt.x, pt.y)));
            ctx.strokeStyle = 'rgba(184, 132, 42, 0.9)';
            ctx.lineWidth = 1.6 / sx;
            ctx.stroke();
          }
        } catch { /* ignore bad route */ }
      }
    }
    ctx.restore();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function pinScreen(pin) {
    const pt = project(Number(pin.getAttribute('data-lon')), Number(pin.getAttribute('data-lat')));
    pin._map = pt;
    return mapToScreen(pt.x, pt.y);
  }

  function clusterItems(active) {
    const items = active.map((pin) => {
      const screen = pinScreen(pin);
      return { pin, id: pin.getAttribute('data-atlas-pin'), sx: screen.x, sy: screen.y };
    }).filter((item) => item.sx > -20 && item.sy > -20 && item.sx < cssW + 20 && item.sy < cssH + 20);
    const clusters = [];
    for (const item of items) {
      let best = null;
      let bestD = CLUSTER_PX;
      for (const cluster of clusters) {
        const d = Math.hypot(cluster.sx - item.sx, cluster.sy - item.sy);
        if (d <= bestD) {
          best = cluster;
          bestD = d;
        }
      }
      if (best) {
        best.members.push(item);
        best.sx = best.members.reduce((sum, member) => sum + member.sx, 0) / best.members.length;
        best.sy = best.members.reduce((sum, member) => sum + member.sy, 0) / best.members.length;
      } else {
        clusters.push({ sx: item.sx, sy: item.sy, members: [item] });
      }
    }
    return clusters;
  }

  function hideFan() {
    if (fan) {
      fan.hidden = true;
      fan.replaceChildren();
    }
  }

  function showFan(ids, sx, sy) {
    if (!fan) return;
    fan.replaceChildren();
    for (const id of ids) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = cardById.get(id)?.dataset.title || id;
      button.addEventListener('click', () => {
        hideFan();
        selectBattle(id, ids);
      });
      fan.append(button);
    }
    fan.hidden = false;
    fan.style.left = `${Math.min(cssW - 160, Math.max(8, sx + 16))}px`;
    fan.style.top = `${Math.min(cssH - 90, Math.max(8, sy - 12))}px`;
  }

  function renderOverlay() {
    const visible = visibleCards();
    const visibleIds = new Set(visible.map((card) => card.getAttribute('data-battle-card')));
    const activePins = pins.filter((pin) => pinAllowed(pin, visibleIds));
    const clusters = clusterItems(activePins);
    clusterLayer.replaceChildren();
    for (const pin of pins) {
      pin.classList.add('is-hidden');
      pin.classList.toggle('is-selected', pin.getAttribute('data-atlas-pin') === selectedId);
    }
    const covered = new Set();
    for (const group of clusters) {
      const ids = group.members.map((item) => item.id);
      ids.forEach((id) => covered.add(id));
      const colocated = ids.length > 1 && ids.every((id) => NANJING.has(id) || ids.every((other) => {
        const a = pinById.get(id);
        const b = pinById.get(other);
        return a && b && Math.hypot(Number(a.dataset.lon) - Number(b.dataset.lon), Number(a.dataset.lat) - Number(b.dataset.lat)) < 0.05;
      }));
      if (group.members.length === 1 || (colocated && view.w < home.w / 3.2)) {
        if (group.members.length === 1) {
          const pin = group.members[0].pin;
          pin.classList.remove('is-hidden');
          pin.style.left = `${group.members[0].sx}px`;
          pin.style.top = `${group.members[0].sy}px`;
        } else {
          group.members.forEach((item, index) => {
            const angle = (-Math.PI / 2) + (index * 2 * Math.PI) / group.members.length;
            item.pin.classList.remove('is-hidden');
            item.pin.style.left = `${group.sx + Math.cos(angle) * 16}px`;
            item.pin.style.top = `${group.sy + Math.sin(angle) * 16}px`;
          });
        }
        continue;
      }
      const selected = group.members.find((item) => item.id === selectedId);
      if (selected && group.members.length > 1 && !colocated) {
        selected.pin.classList.remove('is-hidden');
        selected.pin.style.left = `${selected.sx}px`;
        selected.pin.style.top = `${selected.sy}px`;
      }
      const badge = document.createElement('button');
      badge.type = 'button';
      badge.className = 'atlas-cluster';
      badge.setAttribute('data-atlas-cluster', ids.join(' '));
      badge.setAttribute('aria-label', ids.map((id) => cardById.get(id)?.dataset.title || id).join(', '));
      badge.textContent = String(group.members.length);
      badge.style.left = `${selected && !colocated ? selected.sx + 16 : group.sx}px`;
      badge.style.top = `${selected && !colocated ? selected.sy - 16 : group.sy}px`;
      badge.addEventListener('click', (event) => {
        event.stopPropagation();
        if (colocated) showFan(ids, group.sx, group.sy);
        else {
          view = clampView({
            x: group.members[0].pin._map.x - view.w / 4,
            y: group.members[0].pin._map.y - view.h / 4,
            w: view.w / 2.1,
            h: view.h / 2.1,
          });
          selectBattle(ids[0], ids);
        }
      });
      clusterLayer.append(badge);
    }
    renderLabels(activePins, clusters);
    renderOutliers(visibleIds);
    if (countEl) countEl.textContent = String(visible.length);
    for (const card of cards) {
      card.classList.toggle('is-hidden', !visibleIds.has(card.getAttribute('data-battle-card')));
    }
    atlas.setAttribute('data-atlas-ready', 'true');
    atlas.setAttribute('data-atlas-covered', [...covered].join(' '));
  }

  function boxesOverlap(a, b) {
    return !(a.x + a.w < b.x || b.x + b.w < a.x || a.y + a.h < b.y || b.y + b.h < a.y);
  }

  function renderLabels(activePins, clusters) {
    if (!labelLayer || !mapData) return;
    labelLayer.replaceChildren();
    const occupied = [];
    const zoom = home.w / view.w;
    for (const group of clusters) {
      if (group.members.length < 2) continue;
      occupied.push({ x: group.sx - 20, y: group.sy - 20, w: 40, h: 40 });
    }
    for (const pin of activePins) {
      if (pin.classList.contains('is-hidden')) continue;
      const screen = pin._map ? mapToScreen(pin._map.x, pin._map.y) : pinScreen(pin);
      occupied.push({ x: screen.x - 12, y: screen.y - 12, w: 24, h: 24 });
    }
    const addLabel = (text, x, y, className) => {
      const screen = mapToScreen(x, y);
      if (screen.x < 8 || screen.y < 8 || screen.x > cssW - 8 || screen.y > cssH - 8) return;
      const w = Math.max(28, text.length * (locale === 'en' ? 6.4 : 12.5));
      const h = 15;
      const candidates = [
        { x: screen.x - w / 2, y: screen.y - h / 2 },
        { x: screen.x - w / 2, y: screen.y - h - 10 },
        { x: screen.x - w / 2, y: screen.y + 10 },
        { x: screen.x + 12, y: screen.y - h / 2 },
        { x: screen.x - w - 12, y: screen.y - h / 2 },
        { x: screen.x - w / 2, y: screen.y - h - 22 },
        { x: screen.x - w / 2, y: screen.y + 22 },
        { x: screen.x + 22, y: screen.y - h / 2 },
        { x: screen.x - w - 22, y: screen.y - h / 2 },
      ];
      for (const pos of candidates) {
        const box = { x: pos.x, y: pos.y, w, h };
        if (occupied.some((other) => boxesOverlap(box, other))) continue;
        if (box.x < 2 || box.y < 2 || box.x + box.w > cssW - 2 || box.y + box.h > cssH - 2) continue;
        occupied.push(box);
        const node = document.createElement('span');
        node.className = `atlas-label ${className || ''}`.trim();
        node.textContent = text;
        node.style.left = `${box.x + box.w / 2}px`;
        node.style.top = `${box.y + box.h / 2}px`;
        labelLayer.append(node);
        return;
      }
    };

    for (const river of mapData.rivers || []) {
      if (river.kind === 'tributary' && zoom < 1.8) continue;
      addLabel(locName(river.name), river.label.x, river.label.y, '');
    }
    if (zoom < 2.4) {
      for (const water of mapData.waters || []) addLabel(locName(water.name), water.x, water.y, 'is-water');
    }
    for (const capital of mapData.capitals || []) addLabel(locName(capital.name), capital.x, capital.y - 8, 'is-capital');
    if (showCanal && mapData.canal) addLabel(locName(mapData.canal.name), mapData.canal.label.x, mapData.canal.label.y, '');
    if (zoom >= 2.2) {
      for (const pin of activePins) {
        if (pin.classList.contains('is-hidden') && pin.getAttribute('data-atlas-pin') !== selectedId) continue;
        const clustered = clusters.some((group) => group.members.length > 1 && group.members.some((item) => item.id === pin.getAttribute('data-atlas-pin')));
        if (clustered && pin.getAttribute('data-atlas-pin') !== selectedId) continue;
        const pt = pin._map || project(Number(pin.dataset.lon), Number(pin.dataset.lat));
        addLabel(pin.dataset.title || '', pt.x, pt.y - 10, '');
      }
    } else if (selectedId) {
      const pin = pinById.get(selectedId);
      if (pin && !pin.classList.contains('is-hidden')) {
        const pt = pin._map || project(Number(pin.dataset.lon), Number(pin.dataset.lat));
        addLabel(pin.dataset.title || '', pt.x, pt.y - 10, '');
      }
    }
  }

  function renderOutliers(visibleIds) {
    if (!outlierLayer || !mapData) return;
    outlierLayer.replaceChildren();
    if (preset !== 'china') return;
    for (const item of mapData.outlying || []) {
      if (!visibleIds.has(item.id)) continue;
      const screen = mapToScreen(item.x, item.y);
      const pin = pinById.get(item.id);
      if (pin && !pin.classList.contains('is-hidden')) continue;
      const inset = 28;
      const cx = cssW / 2;
      const cy = cssH / 2;
      let dx = screen.x - cx;
      let dy = screen.y - cy;
      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) dy = -1;
      const scaleX = dx === 0 ? Infinity : ((dx > 0 ? cssW - inset : inset) - cx) / dx;
      const scaleY = dy === 0 ? Infinity : ((dy > 0 ? cssH - inset : inset) - cy) / dy;
      const scale = Math.min(scaleX, scaleY);
      const x = cx + dx * scale;
      const y = cy + dy * scale;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'atlas-outlier';
      button.setAttribute('data-atlas-outlier', item.id);
      button.textContent = locName(item.name);
      outlierLayer.append(button);
      const bw = button.offsetWidth || 64;
      const bh = button.offsetHeight || 22;
      button.style.left = `${Math.min(cssW - bw - 6, Math.max(6, x - bw / 2))}px`;
      button.style.top = `${Math.min(cssH - bh - 6, Math.max(6, y - bh / 2))}px`;
      button.style.transform = 'none';
      button.addEventListener('click', () => {
        setPreset('eurasia');
        selectBattle(item.id);
      });
    }
  }

  function updateChrome() {
    if (scaleEl && mapData) {
      const kmPerPx = (mapData.projection.kmPerUnit || 1) * (view.w / cssW);
      let km = 200;
      if (kmPerPx * 80 > 400) km = 500;
      if (kmPerPx * 80 < 80) km = 50;
      if (kmPerPx * 80 < 30) km = 20;
      const px = Math.max(36, Math.min(120, km / kmPerPx));
      scaleEl.querySelector('span').style.width = `${px}px`;
      const unit = locale === 'en' ? 'km' : '公里';
      scaleEl.querySelector('em').textContent = `${km} ${unit}`;
    }
    if (inset) {
      const zoomed = home.w / view.w > 1.35;
      inset.hidden = !zoomed;
      if (zoomed && mapPaths) {
        const ictx = inset.getContext('2d');
        const iw = inset.width = 108;
        const ih = inset.height = 81;
        ictx.fillStyle = mapData.sea.fill;
        ictx.fillRect(0, 0, iw, ih);
        ictx.save();
        ictx.scale(iw / mapData.width, ih / mapData.height);
        ictx.fillStyle = mapData.land.fill;
        ictx.fill(mapPaths.land);
        ictx.strokeStyle = '#8a7d68';
        ictx.lineWidth = 1.2;
        ictx.stroke(mapPaths.coast);
        ictx.restore();
        ictx.strokeStyle = '#0f4c5c';
        ictx.lineWidth = 1.2;
        ictx.strokeRect((view.x / mapData.width) * iw, (view.y / mapData.height) * ih, (view.w / mapData.width) * iw, (view.h / mapData.height) * ih);
      }
    }
  }

  function draw() {
    if (!mapData) return;
    drawGeography();
    renderOverlay();
    updateChrome();
  }

  function fillPreview(id, clusterIds) {
    const card = cardById.get(id);
    if (!card) return;
    if (previewTitle) previewTitle.textContent = card.dataset.title || '';
    if (previewMeta) previewMeta.textContent = `${card.dataset.year || ''} · ${card.dataset.dynastyLabel || ''}`;
    if (previewSides) previewSides.textContent = card.dataset.sides || '';
    if (previewCommanders) previewCommanders.textContent = card.dataset.commanders || '';
    if (previewTurning) previewTurning.textContent = card.dataset.turning || '';
    if (previewJump) previewJump.setAttribute('href', `#battle-${id}`);
    if (previewImage) {
      const src = previewMode === 'map' ? card.dataset.mapSrc : card.dataset.sceneSrc;
      previewImage.setAttribute('src', src || '');
      previewImage.setAttribute('alt', `${card.dataset.title || ''} · ${previewMode === 'map' ? (locale === 'en' ? 'Map' : locale === 'zh-CN' ? '地图' : '地圖') : (locale === 'en' ? 'Scene' : locale === 'zh-CN' ? '场景' : '場景')}`);
    }
    if (previewCluster) {
      previewCluster.replaceChildren();
      const extras = (clusterIds || []).filter((item) => item !== id);
      previewCluster.hidden = extras.length === 0;
      for (const extraId of extras) {
        const extra = cardById.get(extraId);
        if (!extra) continue;
        const li = document.createElement('li');
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = extra.dataset.title || extraId;
        button.addEventListener('click', () => selectBattle(extraId));
        li.append(button);
        previewCluster.append(li);
      }
    }
  }

  function clusterMembers(id) {
    const visible = visibleCards();
    const visibleIds = new Set(visible.map((card) => card.getAttribute('data-battle-card')));
    const activePins = pins.filter((item) => pinAllowed(item, visibleIds));
    const group = clusterItems(activePins).find((items) => items.members.some((item) => item.id === id));
    return group ? group.members.map((item) => item.id) : [id];
  }

  function selectBattle(id, clusterIds) {
    selectedId = id;
    fillPreview(id, clusterIds && clusterIds.length ? clusterIds : clusterMembers(id));
    draw();
  }

  function setPreset(next) {
    preset = next;
    const box = mapData?.presets?.[next] || mapData?.presets?.china || home;
    home = fittedView(next === 'eurasia' ? { x: 0, y: 0, w: mapData.width, h: mapData.height } : box);
    if (next === 'eurasia') home = fittedView({ x: 0, y: 0, w: mapData.width, h: mapData.height });
    view = { ...home };
    for (const button of atlas.querySelectorAll('[data-atlas-preset]')) {
      button.setAttribute('aria-pressed', button.getAttribute('data-atlas-preset') === next ? 'true' : 'false');
    }
    const selected = cardById.get(selectedId);
    if (next === 'china' && selected?.dataset.scope === 'eurasia') {
      const fallback = visibleCards().find((card) => card.dataset.scope !== 'eurasia');
      if (fallback) selectedId = fallback.getAttribute('data-battle-card');
    }
    hideFan();
    fillPreview(selectedId, clusterMembers(selectedId));
    draw();
  }

  function fillCompare(side, id) {
    const card = cardById.get(id);
    const panel = document.querySelector(`[data-compare-card="${side}"]`);
    if (!card || !panel) return;
    panel.setAttribute('data-battle-id', id);
    panel.querySelector('[data-compare-title]').textContent = card.dataset.title || '';
    panel.querySelector('[data-compare-era]').textContent = `${card.dataset.year || ''} · ${card.dataset.dynastyLabel || ''}`;
    panel.querySelector('[data-compare-type]').textContent = card.dataset.typeLabel || '';
    panel.querySelector('[data-compare-sides]').textContent = card.dataset.sides || '';
    panel.querySelector('[data-compare-commanders]').textContent = card.dataset.commanders || '';
    panel.querySelector('[data-compare-turning]').textContent = card.dataset.turning || '';
    panel.querySelector('[data-compare-impact]').textContent = card.dataset.impact || '';
  }

  for (const pin of pins) {
    pin.addEventListener('click', (event) => {
      event.stopPropagation();
      selectBattle(pin.getAttribute('data-atlas-pin'));
    });
  }

  for (const button of atlas.querySelectorAll('[data-atlas-preset]')) {
    button.addEventListener('click', () => setPreset(button.getAttribute('data-atlas-preset')));
  }
  for (const button of atlas.querySelectorAll('[data-atlas-zoom]')) {
    button.addEventListener('click', () => {
      const action = button.getAttribute('data-atlas-zoom');
      if (action === 'reset') setPreset(preset);
      else zoomAt(action === 'in' ? 1.35 : 1 / 1.35, cssW / 2, cssH / 2);
    });
  }
  if (canalToggle) {
    canalToggle.addEventListener('change', () => {
      showCanal = canalToggle.checked;
      draw();
    });
  }
  for (const button of atlas.querySelectorAll('[data-preview-visual]')) {
    button.addEventListener('click', () => {
      previewMode = button.getAttribute('data-preview-visual');
      for (const other of atlas.querySelectorAll('[data-preview-visual]')) {
        other.setAttribute('aria-pressed', other === button ? 'true' : 'false');
      }
      fillPreview(selectedId, clusterMembers(selectedId));
    });
  }
  if (previewCompare) {
    previewCompare.addEventListener('click', () => {
      if (!compareRight) return;
      compareTouched = true;
      compareRight.value = selectedId;
      fillCompare('right', selectedId);
      draw();
      document.querySelector('[data-battle-compare]')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  filters.addEventListener('input', () => {
    const visible = visibleCards();
    if (!visible.some((card) => card.getAttribute('data-battle-card') === selectedId) && visible[0]) {
      selectedId = visible[0].getAttribute('data-battle-card');
    }
    fillPreview(selectedId, clusterMembers(selectedId));
    draw();
  });
  filters.addEventListener('change', () => {
    fillPreview(selectedId, clusterMembers(selectedId));
    draw();
  });

  for (const card of cards) {
    for (const button of card.querySelectorAll('[data-show-visual]')) {
      button.addEventListener('click', () => {
        const image = card.querySelector('[data-battle-image]');
        const mode = button.getAttribute('data-show-visual');
        image.setAttribute('src', mode === 'map' ? image.getAttribute('data-map-src') : image.getAttribute('data-scene-src'));
        for (const other of card.querySelectorAll('[data-show-visual]')) {
          other.setAttribute('aria-pressed', other === button ? 'true' : 'false');
        }
      });
    }
  }

  if (compareLeft && compareRight) {
    const syncCompare = () => {
      fillCompare('left', compareLeft.value);
      fillCompare('right', compareRight.value);
      if (compareTouched) draw();
    };
    compareLeft.addEventListener('change', () => { compareTouched = true; syncCompare(); });
    compareRight.addEventListener('change', () => { compareTouched = true; syncCompare(); });
    fillCompare('left', compareLeft.value);
    fillCompare('right', compareRight.value);
  }

  canvas.addEventListener('wheel', (event) => {
    if (!(event.ctrlKey || event.metaKey)) return;
    event.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const factor = Math.exp(-event.deltaY * 0.0024);
    zoomAt(factor, event.clientX - rect.left, event.clientY - rect.top);
  }, { passive: false });

  canvas.addEventListener('dblclick', (event) => {
    const rect = canvas.getBoundingClientRect();
    zoomAt(1.6, event.clientX - rect.left, event.clientY - rect.top);
  });

  canvas.addEventListener('keydown', (event) => {
    const pan = 0.12;
    if (event.key === '+' || event.key === '=') {
      event.preventDefault();
      zoomAt(1.35, cssW / 2, cssH / 2);
    } else if (event.key === '-' || event.key === '_') {
      event.preventDefault();
      zoomAt(1 / 1.35, cssW / 2, cssH / 2);
    } else if (event.key === '0') {
      event.preventDefault();
      setPreset(preset);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      view = clampView({ ...view, x: view.x - view.w * pan });
      draw();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      view = clampView({ ...view, x: view.x + view.w * pan });
      draw();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      view = clampView({ ...view, y: view.y - view.h * pan });
      draw();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      view = clampView({ ...view, y: view.y + view.h * pan });
      draw();
    }
  });

  const onPointerDown = (event) => {
    if (event.pointerType === 'touch' && pointers.size === 0 && !event.isPrimary) return;
    canvas.setPointerCapture?.(event.pointerId);
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.size === 2) {
      const pts = [...pointers.values()];
      pinchStart = {
        dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1,
        view: { ...view },
        midX: (pts[0].x + pts[1].x) / 2,
        midY: (pts[0].y + pts[1].y) / 2,
      };
      dragging = false;
      return;
    }
    if (event.pointerType === 'touch') return;
    dragging = true;
    dragStart = { x: event.clientX, y: event.clientY, view: { ...view } };
  };

  const onPointerMove = (event) => {
    if (pointers.has(event.pointerId)) pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.size === 2 && pinchStart) {
      const pts = [...pointers.values()];
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
      const rect = canvas.getBoundingClientRect();
      const factor = dist / pinchStart.dist;
      const sx = pinchStart.midX - rect.left;
      const sy = pinchStart.midY - rect.top;
      const cx = pinchStart.view.x + (sx / cssW) * pinchStart.view.w;
      const cy = pinchStart.view.y + (sy / cssH) * pinchStart.view.h;
      const nextW = pinchStart.view.w / factor;
      const nextH = pinchStart.view.h / factor;
      const dx = ((pts[0].x + pts[1].x) / 2 - pinchStart.midX) / cssW * pinchStart.view.w;
      const dy = ((pts[0].y + pts[1].y) / 2 - pinchStart.midY) / cssH * pinchStart.view.h;
      view = clampView({
        x: cx - ((cx - pinchStart.view.x) * nextW) / pinchStart.view.w - dx,
        y: cy - ((cy - pinchStart.view.y) * nextH) / pinchStart.view.h - dy,
        w: nextW,
        h: nextH,
      });
      draw();
      return;
    }
    if (dragging && dragStart) {
      const dx = event.clientX - dragStart.x;
      const dy = event.clientY - dragStart.y;
      view = clampView({
        x: dragStart.view.x - (dx / cssW) * dragStart.view.w,
        y: dragStart.view.y - (dy / cssH) * dragStart.view.h,
        w: dragStart.view.w,
        h: dragStart.view.h,
      });
      draw();
    }
  };

  const endPointer = (event) => {
    pointers.delete(event.pointerId);
    if (pointers.size < 2) pinchStart = null;
    dragging = false;
    dragStart = null;
  };

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);

  window.addEventListener('resize', () => {
    resizeCanvas();
    if (mapData) {
      home = fittedView(mapData.presets[preset] || mapData.presets.china);
      if (preset === 'eurasia') home = fittedView({ x: 0, y: 0, w: mapData.width, h: mapData.height });
      view = clampView(view);
      draw();
    }
  });

  const hash = decodeURIComponent((location.hash || '').replace(/^#/, ''));
  if (hash.startsWith('battle-') && cardById.has(hash.slice(7))) selectedId = hash.slice(7);

  resizeCanvas();
  fetch(atlas.getAttribute('data-battles-map'))
    .then((response) => {
      if (!response.ok) throw new Error(`battles map ${response.status}`);
      return response.json();
    })
    .then((map) => {
      mapData = map;
      mapPaths = parseMap(map);
      if (loadingEl) loadingEl.hidden = true;
      const hashed = cardById.get(selectedId);
      setPreset(hashed?.dataset.scope === 'eurasia' ? 'eurasia' : 'china');
      selectBattle(selectedId);
    })
    .catch((error) => {
      if (loadingEl) loadingEl.textContent = String(error.message || error);
    });
})();
