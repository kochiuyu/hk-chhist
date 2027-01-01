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

  function openScene(button) {
    lightboxImg.src = button.dataset.src;
    lightboxImg.alt = button.dataset.alt || button.dataset.title;
    lightboxBadge.textContent = button.dataset.badge || '';
    lightboxBadge.dataset.style = button.closest('[data-visual-style]')?.dataset.visualStyle || '';
    lightboxTitle.textContent = button.dataset.title || '';
    lightboxDesc.textContent = button.dataset.desc || '';
    showLocator(button);
    if (!lightbox.open) lightbox.showModal();
    lightbox.querySelector('[data-close-glossary]').focus();
  }

  function closeScene() {
    if (lightbox.open) lightbox.close();
  }

  root.addEventListener('click', function (event) {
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
  });
})();
