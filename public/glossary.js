(function () {
  const root = document.querySelector('[data-glossary-visuals]');
  if (!root) return;
  const lightbox = root.querySelector('[data-glossary-lightbox]');
  if (!lightbox) return;
  const lightboxImg = lightbox.querySelector('[data-glossary-full]');
  const lightboxBadge = lightbox.querySelector('[data-glossary-badge]');
  const lightboxTitle = lightbox.querySelector('[data-glossary-title]');
  const lightboxDesc = lightbox.querySelector('[data-glossary-desc]');
  const lightboxLocator = lightbox.querySelector('[data-glossary-locator]');
  const lightboxLocatorCaption = lightbox.querySelector('[data-glossary-locator-caption]');
  const lightboxLocatorMap = lightbox.querySelector('[data-glossary-locator-map]');
  const lightboxTabs = lightbox.querySelector('[data-lightbox-visual-tabs]');
  const visualFilter = root.querySelector('[data-filter="visual"]');
  let activeButton = null;

  function visualChoice(button, style) {
    const companion = button.dataset.companionStyle;
    if (companion && style === companion) {
      return {
        src: button.dataset.companionSrc,
        style: button.dataset.companionStyle,
        badge: button.dataset.companionBadge,
        alt: button.dataset.companionAlt,
      };
    }
    return {
      src: button.dataset.primarySrc || button.dataset.src,
      style: button.dataset.primaryStyle || button.dataset.style,
      badge: button.dataset.primaryBadge || button.dataset.badge,
      alt: button.dataset.primaryAlt || button.dataset.alt,
    };
  }

  function applyCardVisual(button, style) {
    const choice = visualChoice(button, style);
    const img = button.querySelector('[data-glossary-thumb]');
    const badge = button.querySelector('[data-glossary-card-badge]');
    if (img) {
      img.src = choice.src;
      img.alt = choice.alt || '';
    }
    if (badge) {
      badge.textContent = choice.badge || '';
      badge.dataset.style = choice.style || '';
    }
    button.dataset.src = choice.src;
    button.dataset.badge = choice.badge || '';
    button.dataset.alt = choice.alt || '';
    button.dataset.style = choice.style || '';
    const toggle = button.parentElement?.querySelector('[data-visual-toggle]');
    toggle?.querySelectorAll('[data-show-style]').forEach(function (node) {
      node.setAttribute('aria-pressed', String(node.getAttribute('data-show-style') === choice.style));
    });
  }

  function showLocator(button) {
    if (!lightboxLocator) return;
    const locatorId = button.dataset.locatorId;
    const highlights = lightboxLocator.querySelectorAll('[data-locator-highlight]');
    highlights.forEach(function (node) {
      node.style.display = node.getAttribute('data-locator-highlight') === locatorId ? '' : 'none';
    });
    if (!locatorId) {
      lightboxLocator.hidden = true;
      if (lightboxLocatorCaption) lightboxLocatorCaption.textContent = '';
      return;
    }
    lightboxLocator.hidden = false;
    if (lightboxLocatorCaption) lightboxLocatorCaption.textContent = button.dataset.locatorCaption || '';
    if (lightboxLocatorMap && button.dataset.locatorCaption) {
      lightboxLocatorMap.setAttribute('aria-label', button.dataset.locatorCaption);
    }
  }

  function syncLightboxTabs(button) {
    if (!lightboxTabs) return;
    const hasCompanion = Boolean(button.dataset.companionSrc);
    lightboxTabs.hidden = !hasCompanion;
    if (!hasCompanion) return;
    const current = button.dataset.style;
    lightboxTabs.querySelectorAll('[data-lightbox-style]').forEach(function (node) {
      const selected = node.getAttribute('data-lightbox-style') === current;
      node.setAttribute('aria-selected', String(selected));
    });
  }

  function openScene(button) {
    activeButton = button;
    lightboxImg.src = button.dataset.src;
    lightboxImg.alt = button.dataset.alt || button.dataset.title;
    lightboxBadge.textContent = button.dataset.badge || '';
    lightboxBadge.dataset.style = button.dataset.style || button.closest('[data-visual-style]')?.dataset.visualStyle || '';
    lightboxTitle.textContent = button.dataset.title || '';
    lightboxDesc.textContent = button.dataset.desc || '';
    showLocator(button);
    syncLightboxTabs(button);
    if (!lightbox.open) lightbox.showModal();
    lightbox.querySelector('[data-close-glossary]').focus();
  }

  function closeScene() {
    if (lightbox.open) lightbox.close();
  }

  function syncVisualPills() {
    const value = visualFilter?.value || 'all';
    root.querySelectorAll('[data-visual-filter]').forEach(function (pill) {
      pill.setAttribute('aria-pressed', String(pill.getAttribute('data-visual-filter') === value));
    });
  }

  function applyFilterDefault(visual) {
    root.querySelectorAll('[data-companion-src]').forEach(function (button) {
      if (visual === 'concrete_manhua' || visual === 'historical_map') applyCardVisual(button, visual);
      else applyCardVisual(button, button.dataset.primaryStyle);
    });
  }

  root.querySelectorAll('[data-visual-filter]').forEach(function (pill) {
    pill.addEventListener('click', function () {
      if (!visualFilter) return;
      visualFilter.value = pill.getAttribute('data-visual-filter') || 'all';
      visualFilter.dispatchEvent(new Event('input', { bubbles: true }));
      syncVisualPills();
    });
  });

  root.addEventListener('glossary-filter-applied', function (event) {
    syncVisualPills();
    applyFilterDefault(event.detail?.visual || visualFilter?.value || 'all');
  });

  root.addEventListener('click', function (event) {
    const toggleBtn = event.target.closest('[data-show-style]');
    if (toggleBtn && root.contains(toggleBtn) && toggleBtn.closest('[data-visual-toggle]')) {
      event.preventDefault();
      event.stopPropagation();
      const button = toggleBtn.closest('.scene-frame')?.querySelector('[data-glossary-scene]');
      if (button) applyCardVisual(button, toggleBtn.getAttribute('data-show-style'));
      return;
    }
    const tab = event.target.closest('[data-lightbox-style]');
    if (tab && lightbox.contains(tab) && activeButton) {
      event.preventDefault();
      applyCardVisual(activeButton, tab.getAttribute('data-lightbox-style'));
      openScene(activeButton);
      return;
    }
    const button = event.target.closest('[data-glossary-scene]');
    if (!button || !root.contains(button)) return;
    event.preventDefault();
    openScene(button);
  });
  lightbox.querySelector('[data-close-glossary]').addEventListener('click', closeScene);
  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) closeScene();
  });
  lightbox.addEventListener('close', function () {
    lightboxImg.removeAttribute('src');
    if (lightboxLocator) lightboxLocator.hidden = true;
    if (lightboxTabs) lightboxTabs.hidden = true;
    activeButton = null;
  });
  syncVisualPills();
})();
