(() => {
  const atlas = document.querySelector('[data-battle-atlas]');
  const map = document.querySelector('[data-battle-atlas-map]');
  const filters = document.querySelector('[data-battle-filters]');
  const cards = [...document.querySelectorAll('[data-battle-card]')];
  const pins = [...document.querySelectorAll('[data-atlas-pin]')];
  const clusterLayer = document.querySelector('[data-atlas-clusters]');
  const previewTitle = document.querySelector('[data-preview-title]');
  const previewMeta = document.querySelector('[data-preview-meta]');
  const previewShort = document.querySelector('[data-preview-short]');
  const previewCluster = document.querySelector('[data-preview-cluster]');
  const previewJump = document.querySelector('[data-preview-jump]');
  const countEl = document.querySelector('[data-filter-count]');
  const compareLeft = document.querySelector('[data-compare-left]');
  const compareRight = document.querySelector('[data-compare-right]');
  if (!atlas || !map || !filters || !clusterLayer) return;

  const cardById = new Map(cards.map((card) => [card.getAttribute('data-battle-card'), card]));
  let scope = 'china';
  let selectedId = 'red-cliffs';
  const clusterRadius = 14;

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

  function pinVisible(pin, visibleIds) {
    const id = pin.getAttribute('data-atlas-pin');
    if (!visibleIds.has(id)) return false;
    if (scope === 'china' && pin.getAttribute('data-scope') === 'eurasia') return false;
    return true;
  }

  function clusterPins(activePins) {
    const remaining = activePins.map((pin) => ({
      pin,
      id: pin.getAttribute('data-atlas-pin'),
      x: Number(pin.getAttribute('data-cx')),
      y: Number(pin.getAttribute('data-cy')),
    }));
    const clusters = [];
    while (remaining.length) {
      const seed = remaining.shift();
      const group = [seed];
      for (let i = remaining.length - 1; i >= 0; i -= 1) {
        const item = remaining[i];
        const near = group.some((member) => Math.hypot(member.x - item.x, member.y - item.y) <= clusterRadius);
        if (near) {
          group.push(item);
          remaining.splice(i, 1);
        }
      }
      clusters.push(group);
    }
    return clusters;
  }

  function renderAtlas() {
    const visible = visibleCards();
    const visibleIds = new Set(visible.map((card) => card.getAttribute('data-battle-card')));
    const activePins = pins.filter((pin) => pinVisible(pin, visibleIds));
    const clusters = clusterPins(activePins);
    clusterLayer.replaceChildren();
    for (const pin of pins) {
      pin.classList.add('is-hidden');
      pin.classList.toggle('is-selected', pin.getAttribute('data-atlas-pin') === selectedId);
    }
    for (const group of clusters) {
      const selected = group.find((item) => item.id === selectedId);
      if (group.length === 1) {
        group[0].pin.classList.remove('is-hidden');
        continue;
      }
      if (selected) {
        selected.pin.classList.remove('is-hidden');
        const badge = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        badge.setAttribute('class', 'atlas-cluster atlas-cluster-selected');
        badge.setAttribute('data-atlas-cluster', group.map((item) => item.id).join(' '));
        badge.setAttribute('tabindex', '0');
        badge.setAttribute('role', 'button');
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', String(selected.x + 14));
        circle.setAttribute('cy', String(selected.y - 14));
        circle.setAttribute('r', '8');
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', String(selected.x + 14));
        text.setAttribute('y', String(selected.y - 14));
        text.textContent = String(group.length);
        badge.append(circle, text);
        const openCluster = () => selectBattle(selected.id, group.map((item) => item.id));
        badge.addEventListener('click', openCluster);
        badge.addEventListener('keydown', (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openCluster();
          }
        });
        clusterLayer.append(badge);
        continue;
      }
      const cx = group.reduce((sum, item) => sum + item.x, 0) / group.length;
      const cy = group.reduce((sum, item) => sum + item.y, 0) / group.length;
      const badge = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      badge.setAttribute('class', 'atlas-cluster');
      badge.setAttribute('data-atlas-cluster', group.map((item) => item.id).join(' '));
      badge.setAttribute('tabindex', '0');
      badge.setAttribute('role', 'button');
      badge.setAttribute('aria-label', group.map((item) => cardById.get(item.id)?.dataset.title || item.id).join(', '));
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', String(cx));
      circle.setAttribute('cy', String(cy));
      circle.setAttribute('r', '11');
      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', String(cx));
      text.setAttribute('y', String(cy));
      text.textContent = String(group.length);
      badge.append(circle, text);
      const openCluster = () => selectBattle(group[0].id, group.map((item) => item.id));
      badge.addEventListener('click', openCluster);
      badge.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openCluster();
        }
      });
      clusterLayer.append(badge);
    }
    if (countEl) countEl.textContent = String(visible.length);
    for (const card of cards) {
      card.classList.toggle('is-hidden', !visibleIds.has(card.getAttribute('data-battle-card')));
    }
  }

  function fillPreview(id, clusterIds) {
    const card = cardById.get(id);
    if (!card) return;
    if (previewTitle) previewTitle.textContent = card.dataset.title || '';
    if (previewMeta) previewMeta.textContent = `${card.dataset.year || ''} · ${card.dataset.dynastyLabel || ''}`;
    if (previewShort) previewShort.textContent = card.dataset.short || '';
    if (previewJump) previewJump.setAttribute('href', `#battle-${id}`);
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
    const pin = pins.find((item) => item.getAttribute('data-atlas-pin') === id);
    if (!pin) return [id];
    const visible = visibleCards();
    const visibleIds = new Set(visible.map((card) => card.getAttribute('data-battle-card')));
    const activePins = pins.filter((item) => pinVisible(item, visibleIds));
    const group = clusterPins(activePins).find((items) => items.some((item) => item.id === id));
    return group ? group.map((item) => item.id) : [id];
  }

  function selectBattle(id, clusterIds) {
    selectedId = id;
    fillPreview(id, clusterIds && clusterIds.length ? clusterIds : clusterMembers(id));
    renderAtlas();
    const pin = document.querySelector(`[data-atlas-pin="${id}"]`);
    if (pin) pin.classList.add('is-selected');
  }

  function setScope(next) {
    scope = next;
    const viewBox = next === 'eurasia' ? atlas.getAttribute('data-eurasia-viewbox') : atlas.getAttribute('data-china-viewbox');
    map.setAttribute('viewBox', viewBox);
    for (const button of atlas.querySelectorAll('[data-atlas-scope]')) {
      button.setAttribute('aria-pressed', button.getAttribute('data-atlas-scope') === next ? 'true' : 'false');
    }
    const selected = cardById.get(selectedId);
    if (next === 'china' && selected?.dataset.scope === 'eurasia') {
      const fallback = visibleCards().find((card) => card.dataset.scope !== 'eurasia');
      if (fallback) selectedId = fallback.getAttribute('data-battle-card');
    }
    renderAtlas();
    fillPreview(selectedId, clusterMembers(selectedId));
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
    const activate = () => selectBattle(pin.getAttribute('data-atlas-pin'));
    pin.addEventListener('click', activate);
    pin.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        activate();
      }
    });
  }

  for (const button of atlas.querySelectorAll('[data-atlas-scope]')) {
    button.addEventListener('click', () => setScope(button.getAttribute('data-atlas-scope')));
  }

  filters.addEventListener('input', () => {
    renderAtlas();
    const visible = visibleCards();
    if (!visible.some((card) => card.getAttribute('data-battle-card') === selectedId) && visible[0]) {
      selectBattle(visible[0].getAttribute('data-battle-card'));
    }
  });
  filters.addEventListener('change', () => {
    renderAtlas();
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
    };
    compareLeft.addEventListener('change', syncCompare);
    compareRight.addEventListener('change', syncCompare);
    syncCompare();
  }

  const hash = decodeURIComponent((location.hash || '').replace(/^#/, ''));
  if (hash.startsWith('battle-') && cardById.has(hash.slice(7))) selectedId = hash.slice(7);
  const hashedCard = cardById.get(selectedId);
  selectBattle(selectedId);
  setScope(hashedCard?.dataset.scope === 'eurasia' ? 'eurasia' : 'china');
})();
