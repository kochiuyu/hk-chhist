const normalize = (text: string) => text.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f’'‘]/g, '');

export function mountDirectory() {
  const hub = document.querySelector<HTMLElement>('[data-study-hub]')!;
  const opener = hub.querySelector<HTMLAnchorElement>('.library-link')!;
  const directory = document.querySelector<HTMLElement>('[data-directory]')!;
  const find = <T extends HTMLElement = HTMLElement>(selector: string) => directory.querySelector<T>(selector)!;
  const other = find<HTMLAnchorElement>('[data-directory-switch]');
  const close = find<HTMLButtonElement>('[data-directory-close]');
  const grade = find<HTMLSelectElement>('[data-filter-grade]');
  const period = find<HTMLSelectElement>('[data-filter-period]');
  const options = Array.from(period.options);
  const query = find<HTMLInputElement>('[data-filter-map]');
  const reset = find<HTMLButtonElement>('[data-clear-search]');
  const grid = find<HTMLOListElement>('[data-directory-grid]');
  const prev = find<HTMLButtonElement>('[data-directory-prev]');
  const next = find<HTMLButtonElement>('[data-directory-next]');
  const jump = find<HTMLSelectElement>('[data-directory-page]');
  const rows = Array.from(grid.querySelectorAll('li'), row => {
    const link = row.querySelector<HTMLAnchorElement>('.directory-item')!;
    const info = row.querySelector<HTMLButtonElement>('[data-details]')!;
    const dialog = row.querySelector('dialog')!;
    info.hidden = false;
    info.addEventListener('click', () => dialog.showModal());
    row.querySelector('[data-open-item]')!.addEventListener('click', () => {
      dialog.close();
      link.click();
    });
    return {
      row, link, grade: row.dataset.grade, periods: row.dataset.periods!.split(' '),
      keywords: normalize(row.dataset.keywords + ' ' + link.textContent),
    };
  });

  let matches = rows;
  let page = 1;
  let capacity = 0;
  let savedSearch = '';
  function render(requested: number) {
    const pages = Math.max(1, Math.ceil(matches.length / capacity));
    page = Math.min(pages, Math.max(1, requested));
    const start = (page - 1) * capacity;
    const visible = new Set(matches.slice(start, start + capacity));
    grid.start = start + 1;
    find('[data-no-maps]').hidden = !!matches.length;
    find('[data-sim-count]').textContent = String(matches.length);
    find('[data-directory-status]').textContent = ' · ' + jump.getAttribute('aria-label') + ' ' + page + ' / ' + pages;
    if (jump.length !== pages) {
      jump.replaceChildren(...Array.from({ length: pages }, (_, i) => new Option((i + 1) + ' / ' + pages, String(i + 1))));
    }
    jump.value = String(page);
    jump.disabled = pages === 1;
    prev.disabled = page === 1;
    next.disabled = page === pages;
    reset.disabled = !grade.value && !period.value && !query.value;

    // Keep a shareable URL for the directory, independent of the player's step.
    const url = new URL(location.href);
    url.search = '';
    if (grade.value) url.searchParams.set('grade', grade.value);
    if (period.value) url.searchParams.set('period', period.value);
    if (query.value) url.searchParams.set('q', query.value);
    other.search = url.search;
    if (page > 1) url.searchParams.set('page', String(page));
    savedSearch = url.search;
    if (url.href !== location.href) history.replaceState(history.state, '', url);
    for (const item of rows) {
      item.row.hidden = !visible.has(item);
      if (!item.row.hidden) item.link.search = savedSearch;
    }
  }

  // Keep the first visible result on screen when the viewport changes.
  function measure() {
    const style = getComputedStyle(grid);
    const cols = Number(style.getPropertyValue('--columns'));
    const gap = parseFloat(style.rowGap);
    const min = parseFloat(style.gridAutoRows);
    const lines = Math.max(1, Math.min(6, Math.floor((grid.clientHeight + gap) / (min + gap))));
    grid.style.setProperty('--rows', String(lines));
    return lines * cols;
  }
  new ResizeObserver(() => {
    if (directory.hidden) return;
    const first = (page - 1) * capacity;
    capacity = measure();
    render(1 + Math.floor(first / capacity));
  }).observe(grid);

  function filter(requested = 1) {
    const words = normalize(query.value).trim().split(/\s+/);
    matches = rows.filter(item => (!grade.value || item.grade === grade.value)
      && (!period.value || item.periods.includes(period.value))
      && words.every(word => item.keywords.includes(word)));
    render(requested);
  }
  function setPeriod(value: string) {
    const valid = new Set(rows.filter(item => !grade.value || item.grade === grade.value).flatMap(item => item.periods));
    period.replaceChildren(...options.filter(option => !option.value || valid.has(option.value)));
    period.value = valid.has(value) ? value : '';
  }
  grade.addEventListener('change', () => {
    setPeriod(period.value);
    filter();
  });
  period.addEventListener('change', () => filter());
  query.addEventListener('input', () => filter());
  reset.addEventListener('click', () => {
    grade.value = query.value = '';
    setPeriod('');
    filter();
    grade.focus({ preventScroll: true });
  });
  prev.addEventListener('click', () => render(page - 1));
  next.addEventListener('click', () => render(page + 1));
  jump.addEventListener('change', () => render(Number(jump.value)));

  function sync() {
    const browsing = location.hash === opener.hash;
    const wasBrowsing = hub.hidden;
    directory.querySelector<HTMLDialogElement>('dialog[open]')?.close();
    hub.hidden = browsing;
    directory.hidden = !browsing;
    if (browsing) {
      hub.querySelector('[data-war-sim]')?.dispatchEvent(new Event('war-sim:pause'));
      hub.querySelector('[data-diagram-panel]:not([hidden]) [data-inst-diagram]')?.dispatchEvent(new Event('diagram:pause'));
      const params = new URLSearchParams(location.search);
      grade.value = params.get('grade') || '';
      if (grade.selectedIndex < 0) grade.value = '';
      setPeriod(params.get('period') || '');
      query.value = params.get('q') || '';
      const requested = Number(params.get('page'));
      capacity = measure();
      filter(Number.isInteger(requested) ? requested : 1);
      find('#directory-title').focus({ preventScroll: true });
    } else {
      // Simulations can load on a different page. Remember their directory
      // position in this history entry, keeping shared activity links clean.
      const url = new URL(location.href);
      const params = new URLSearchParams();
      for (const key of ['grade', 'period', 'q', 'page']) {
        const value = url.searchParams.get(key);
        if (value) params.set(key, value);
        url.searchParams.delete(key);
      }
      if (params.size) {
        savedSearch = '?' + params;
        history.replaceState({ ...history.state, directoryQuery: savedSearch }, '', url);
      } else if (!wasBrowsing && history.state?.directoryQuery) {
        savedSearch = history.state.directoryQuery;
      }
      if (wasBrowsing) opener.focus({ preventScroll: true });
    }
    if (browsing || wasBrowsing) window.scrollTo(0, 0);
  }

  opener.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    history.pushState({ fromActivity: true }, '', location.pathname + savedSearch + opener.hash);
    sync();
  });
  close.addEventListener('click', () => {
    if (history.state?.fromActivity) history.back();
    else location.hash = find<HTMLAnchorElement>('.directory-item[aria-current]').hash;
  });
  directory.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !directory.querySelector('dialog[open]') && !event.isComposing) close.click();
  });
  find('.directory-filters').hidden = find('.directory-pages').hidden = close.hidden = false;
  directory.classList.add('is-paged');
  // Back/Forward between filtered and clean URLs can change the query as
  // well as the fragment. In that case the browser only emits popstate.
  window.addEventListener('popstate', sync);
  window.addEventListener('hashchange', () => {
    if (hub.hidden !== (location.hash === opener.hash)) sync();
  });
  window.addEventListener('pageshow', event => { if (event.persisted) sync(); });
  sync();
}
