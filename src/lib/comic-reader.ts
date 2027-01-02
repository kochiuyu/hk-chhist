import { initComicStripLayers } from './comic-layers';
import {
  applyAutoAdvanceState,
  audioOf,
  readAutoAdvance,
  seekPlayerToCue,
  shouldSeekFromVisual,
  type CueChangeDetail,
} from './narration-sync';

type ReaderMode = 'focus' | 'stream';

type ComicMeta = {
  id: string;
  index: number;
  href: string;
  title: string;
  period: string;
};

type FetchedComic = {
  entry: HTMLElement;
  docTitle: string;
};

const MODE_STORAGE_KEY = 'hkchhist-comic-mode';
const WHEEL_COOLDOWN_MS = 360;
const SWIPE_CLICK_GUARD_MS = 280;

function measureInkCenter(
  canvas: HTMLCanvasElement,
  ch: string,
  font: string,
  size: number,
): { cx: number; cy: number } | null {
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  const pad = Math.ceil(size * 0.5);
  canvas.width = size * 3;
  canvas.height = size * 3;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = font;
  ctx.fillStyle = '#000';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  const originX = pad;
  const originY = pad + size;
  ctx.fillText(ch, originX, originY);
  const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const i = (y * width + x) * 4;
      if (data[i + 3] < 40) continue;
      const luma = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
      if (luma > 90) continue;
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
  }
  if (maxX < 0) return null;
  return { cx: (minX + maxX) / 2 - originX, cy: (minY + maxY) / 2 - originY };
}

function centerComicPunctuationIn(scope: HTMLElement) {
  const size = 96;
  let canvas: HTMLCanvasElement | undefined;
  for (const column of scope.querySelectorAll<HTMLElement>('.bubble-zh .zh-col')) {
    const glyphs = [...column.querySelectorAll<HTMLElement>('.zh-glyph')];
    const puncts = glyphs.filter((glyph) => glyph.classList.contains('zh-punct'));
    if (!puncts.length) continue;
    const sample = glyphs.find((glyph) => !glyph.classList.contains('zh-punct')) ?? puncts[0];
    const sampleChar = sample.textContent?.trim() ?? '';
    if (!sampleChar) continue;
    const sampleStyle = getComputedStyle(sample);
    canvas ??= document.createElement('canvas');
    const sampleInk = measureInkCenter(
      canvas,
      sampleChar,
      `${sampleStyle.fontStyle} ${sampleStyle.fontWeight} ${size}px ${sampleStyle.fontFamily}`,
      size,
    );
    if (!sampleInk) continue;
    for (const punct of puncts) {
      const ch = punct.textContent?.trim() ?? '';
      if (!ch) continue;
      const pStyle = getComputedStyle(punct);
      const ink = measureInkCenter(
        canvas,
        ch,
        `${pStyle.fontStyle} ${pStyle.fontWeight} ${size}px ${pStyle.fontFamily}`,
        size,
      );
      if (!ink) continue;
      const dx = (sampleInk.cx - ink.cx) / size;
      const dy = (sampleInk.cy - ink.cy) / size;
      punct.style.transform = `translate(${dx.toFixed(4)}em, ${dy.toFixed(4)}em)`;
    }
  }
  for (const bubble of scope.querySelectorAll<HTMLElement>('.bubble-zh')) {
    bubble.dataset.punctCentered = '1';
  }
}

function ensureStageChevrons(scope: HTMLElement) {
  for (const stage of scope.querySelectorAll<HTMLElement>('.stage')) {
    if (stage.querySelector('.stage-chevron')) continue;
    const prev = document.createElement('span');
    prev.className = 'stage-chevron prev';
    prev.setAttribute('aria-hidden', 'true');
    prev.textContent = '‹';
    const next = document.createElement('span');
    next.className = 'stage-chevron next';
    next.setAttribute('aria-hidden', 'true');
    next.textContent = '›';
    stage.append(prev, next);
  }
}

function formatTemplate(template: string, vars: Record<string, string | number>) {
  let out = template;
  for (const [key, value] of Object.entries(vars)) {
    out = out.replaceAll(`{${key}}`, String(value));
  }
  return out;
}

export function initComicReader() {
  const root = document.querySelector<HTMLElement>('[data-comic-reader]');
  if (!root || root.dataset.readerBound === '1') return;
  root.dataset.readerBound = '1';

  const feed = root.querySelector<HTMLElement>('[data-comic-feed]');
  const jumpSelect = root.querySelector<HTMLSelectElement>('[data-comic-jump]');
  const prevComicBtn = root.querySelector<HTMLButtonElement>('[data-comic-prev-btn]');
  const nextComicBtn = root.querySelector<HTMLButtonElement>('[data-comic-next-btn]');
  const counterEl = root.querySelector<HTMLElement>('[data-comic-counter]');
  const optionsBtn = root.querySelector<HTMLButtonElement>('[data-theater-options]');
  const theaterBtn = root.querySelector<HTMLButtonElement>('[data-theater-btn]');
  const modeBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-mode-btn]')];
  const focusControls = root.querySelector<HTMLElement>('[data-focus-controls]');
  const focusPrevBtn = root.querySelector<HTMLButtonElement>('[data-focus-prev]');
  const focusNextBtn = root.querySelector<HTMLButtonElement>('[data-focus-next]');
  const focusDots = root.querySelector<HTMLElement>('[data-focus-dots]');
  const hintEl = root.querySelector<HTMLElement>('[data-reader-hint]');
  const sentinel = root.querySelector<HTMLElement>('[data-stream-sentinel]');
  const streamStatus = root.querySelector<HTMLElement>('[data-stream-status]');
  const streamLoadBtn = root.querySelector<HTMLButtonElement>('[data-stream-load-btn]');
  const pagerPrevSlot = root.querySelector<HTMLElement>('[data-pager-prev]');
  const pagerNextSlot = root.querySelector<HTMLElement>('[data-pager-next]');

  if (!feed || !jumpSelect) return;

  const comics: ComicMeta[] = [...jumpSelect.options].map((option, idx) => ({
    id: option.dataset.comicId ?? '',
    index: Number(option.dataset.comicIndex ?? idx),
    href: option.value,
    title: option.dataset.comicTitle ?? option.textContent?.trim() ?? '',
    period: option.dataset.comicPeriod ?? '',
  }));
  if (!comics.length) return;

  const labels = {
    prevPanel: root.dataset.labelPrevPanel ?? 'Prev panel',
    nextPanel: root.dataset.labelNextPanel ?? 'Next panel',
    prevComic: root.dataset.labelPrevComic ?? 'Previous comic',
    nextComic: root.dataset.labelNextComic ?? 'Next comic',
    theaterEnter: root.dataset.labelTheaterEnter ?? 'Theater',
    theaterExit: root.dataset.labelTheaterExit ?? 'Exit theater',
    progress: root.dataset.labelProgress ?? '{n} / {total}',
    hintFocus: root.dataset.labelHintFocus ?? '',
    hintStream: root.dataset.labelHintStream ?? '',
    loadingNext: root.dataset.labelLoadingNext ?? 'Loading {title}…',
    loadNext: root.dataset.labelLoadNext ?? 'Load next: {title} ↓',
    endOfSeries: root.dataset.labelEnd ?? 'End of series ({total})',
    panel: root.dataset.labelPanel ?? 'Panel {n}',
    navComics: root.dataset.navComics ?? 'Comics',
    siteTitle: root.dataset.siteTitle ?? '',
  };

  const initialEntry = feed.querySelector<HTMLElement>('[data-comic-entry]');
  if (!initialEntry) return;

  let activeComicIndex = Number(initialEntry.dataset.entryIndex ?? 0);
  // A collage link opens the selected panel without changing the student's
  // saved reading mode. A link opened directly still has a normal reader exit.
  const preview = root.dataset.fullscreen === 'true';
  const panel = Number(new URLSearchParams(location.search).get('panel'));
  let activePanelIndex = preview && Number.isInteger(panel) && panel > 0 ? panel - 1 : 0;
  let returnToPreview = preview && history.length > 1 && !!document.referrer
    && new URL(document.referrer).origin === location.origin;
  let mode: ReaderMode = root.dataset.mode === 'stream' ? 'stream' : 'focus';
  let fullscreen = root.dataset.fullscreen === 'true';
  let loadingFocus = false;
  let loadingStream = false;
  let lastWheelAt = 0;
  let lastSwipeAt = 0;
  let applyingCue = false;

  const fetchCache = new Map<string, Promise<FetchedComic | null>>();
  const docTitleCache = new Map<string, string>();
  docTitleCache.set(comics[activeComicIndex]?.id ?? '', document.title);

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  const initialStrip = initialEntry.querySelector<HTMLElement>('[data-comic]');
  if (initialStrip) initComicStripLayers(initialStrip);

  ensureStageChevrons(initialEntry);
  root.dataset.readerReady = '1';

  const entriesInFeed = () =>
    [...feed.querySelectorAll<HTMLElement>('[data-comic-entry]')];

  const getEntryElement = (index: number) =>
    feed.querySelector<HTMLElement>(`[data-comic-entry][data-entry-index="${index}"]`);

  const getPanelsOf = (entry: HTMLElement) =>
    [...entry.querySelectorAll<HTMLElement>('.comic-panels > li')];

  const activeComicPlayer = () =>
    getEntryElement(activeComicIndex)?.querySelector<HTMLElement>('[data-narration-player]') ?? null;

  function maybeSeekComicAudio(index: number) {
    if (applyingCue) return;
    const player = activeComicPlayer();
    if (!player || !shouldSeekFromVisual(player)) return;
    seekPlayerToCue(player, index);
  }

  function goToPanel(index: number) {
    activePanelIndex = index;
    renderFocusState();
    maybeSeekComicAudio(index);
  }

  function applyComicCue(index: number) {
    if (mode !== 'focus' || !readAutoAdvance()) return;
    const player = activeComicPlayer();
    if (!player) return;
    if (player.dataset.seekLock === '1') return;
    if (index === activePanelIndex) return;
    const panels = getPanelsOf(getEntryElement(activeComicIndex)!);
    if (index < 0 || index >= panels.length) return;
    applyingCue = true;
    activePanelIndex = index;
    renderFocusState();
    applyingCue = false;
  }

  function insertEntrySorted(entry: HTMLElement) {
    const targetIdx = Number(entry.dataset.entryIndex ?? 0);
    const existing = getEntryElement(targetIdx);
    if (existing) return existing;
    const after = entriesInFeed().find((el) => Number(el.dataset.entryIndex ?? 0) > targetIdx);
    if (after) feed!.insertBefore(entry, after);
    else feed!.appendChild(entry);
    return entry;
  }

  function prepareFetchedEntry(entry: HTMLElement) {
    ensureStageChevrons(entry);
    const strip = entry.querySelector<HTMLElement>('[data-comic]');
    if (strip) initComicStripLayers(strip);
    applyAutoAdvanceState(entry);
    const printBtn = entry.querySelector<HTMLButtonElement>('[data-print]');
    printBtn?.addEventListener('click', () => window.print());
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => centerComicPunctuationIn(entry));
    } else {
      centerComicPunctuationIn(entry);
    }
    scrollObserver?.observe(entry);
  }

  function fetchComicEntry(id: string): Promise<FetchedComic | null> {
    const cached = fetchCache.get(id);
    if (cached) return cached;
    const meta = comics.find((item) => item.id === id);
    if (!meta) return Promise.resolve(null);
    const task = fetch(meta.href)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((html) => {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const raw = doc.querySelector<HTMLElement>('[data-comic-entry]');
        if (!raw) return null;
        const entry = document.importNode(raw, true) as HTMLElement;
        const heading = entry.querySelector('h1');
        if (heading) {
          const h2 = document.createElement('h2');
          if (heading.id) h2.id = heading.id;
          h2.className = 'comic-entry-title';
          h2.textContent = heading.textContent ?? '';
          heading.replaceWith(h2);
        }
        entry.dataset.entryIndex = String(meta.index);
        entry.dataset.entryId = meta.id;
        delete entry.dataset.activeEntry;
        const imgs = [...entry.querySelectorAll<HTMLImageElement>('.stage img')];
        for (const img of imgs.slice(0, 2)) {
          const src = img.getAttribute('src');
          if (src) {
            const preload = new Image();
            preload.src = src;
          }
        }
        const docTitle = doc.title || `${meta.title} · ${labels.navComics} · ${labels.siteTitle}`;
        docTitleCache.set(meta.id, docTitle);
        return { entry, docTitle };
      })
      .catch(() => {
        fetchCache.delete(id);
        return null;
      });
    fetchCache.set(id, task);
    return task;
  }

  async function ensureEntryMounted(index: number): Promise<HTMLElement | null> {
    const existing = getEntryElement(index);
    if (existing) return existing;
    const meta = comics[index];
    if (!meta) return null;
    const fetched = await fetchComicEntry(meta.id);
    if (!fetched) return null;
    const mounted = getEntryElement(index);
    if (mounted) return mounted;
    insertEntrySorted(fetched.entry);
    prepareFetchedEntry(fetched.entry);
    return fetched.entry;
  }

  function updatePagerSlot(slot: HTMLElement | null, meta: ComicMeta | undefined, dir: 'prev' | 'next') {
    if (!slot) return;
    if (!meta) {
      slot.innerHTML = '';
      return;
    }
    const link = document.createElement('a');
    link.href = meta.href;
    const span = document.createElement('span');
    span.textContent = dir === 'prev' ? `← ${labels.prevComic}` : `${labels.nextComic} →`;
    const strong = document.createElement('strong');
    strong.textContent = meta.title;
    link.append(span, strong);
    slot.replaceChildren(link);
  }

  function syncActiveMetadata(index: number) {
    const meta = comics[index];
    if (!meta) return;
    activeComicIndex = index;
    jumpSelect!.value = meta.href;
    if (counterEl) {
      counterEl.textContent = formatTemplate(labels.progress, {
        n: index + 1,
        total: comics.length,
      });
    }
    if (prevComicBtn) prevComicBtn.disabled = index <= 0;
    if (nextComicBtn) nextComicBtn.disabled = index >= comics.length - 1;

    const crumbLast = document.querySelector<HTMLElement>('.crumbs ol li:last-child');
    if (crumbLast) crumbLast.textContent = meta.title;

    const title = docTitleCache.get(meta.id) ?? `${meta.title} · ${labels.navComics} · ${labels.siteTitle}`;
    document.title = title;

    for (const link of document.querySelectorAll<HTMLAnchorElement>('.lang-switch a[data-locale]')) {
      const href = link.getAttribute('href');
      if (!href) continue;
      link.setAttribute('href', href.replace(/\/comics\/[^/]+\//, `/comics/${meta.id}/`));
    }

    updatePagerSlot(pagerPrevSlot, index > 0 ? comics[index - 1] : undefined, 'prev');
    updatePagerSlot(pagerNextSlot, index < comics.length - 1 ? comics[index + 1] : undefined, 'next');

    syncReaderUrl();
  }

  function syncReaderUrl() {
    const href = comics[activeComicIndex].href;
    const params = new URLSearchParams(location.search);
    let url = href;
    if (preview && fullscreen) url += '?theater=1&panel=' + (activePanelIndex + 1);
    else if (params.has('mode')) url += '?mode=' + mode;
    if (location.pathname + location.search !== url) history.replaceState(history.state, '', url);
  }

  function renderFocusState() {
    const activeEntry = getEntryElement(activeComicIndex);
    if (!activeEntry) return;
    for (const entry of entriesInFeed()) {
      if (entry === activeEntry) entry.dataset.activeEntry = 'true';
      else delete entry.dataset.activeEntry;
    }

    const list = activeEntry.querySelector<HTMLElement>('.comic-panels');
    const panels = getPanelsOf(activeEntry);
    if (!panels.length) return;
    if (activePanelIndex < 0) activePanelIndex = 0;
    if (activePanelIndex >= panels.length) activePanelIndex = panels.length - 1;

    if (fullscreen) activeEntry.querySelector<HTMLElement>('.comic-strip')!.scrollTop = 0;
    if (preview) syncReaderUrl();
    if (list) list.dataset.panelsInit = '1';
    panels.forEach((li, idx) => {
      if (idx === activePanelIndex) li.dataset.activePanel = 'true';
      else delete li.dataset.activePanel;
    });

    if (focusDots) {
      const buttons = panels.map((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'panel-dot';
        dot.dataset.panelDot = String(idx);
        dot.setAttribute('aria-label', formatTemplate(labels.panel, { n: idx + 1 }));
        if (idx === activePanelIndex) dot.setAttribute('aria-current', 'step');
        dot.addEventListener('click', () => {
          goToPanel(idx);
        });
        return dot;
      });
      focusDots.replaceChildren(...buttons);
    }

    if (focusPrevBtn) {
      const atFirstPanel = activePanelIndex === 0;
      const hasPrevComic = activeComicIndex > 0;
      focusPrevBtn.disabled = atFirstPanel && !hasPrevComic;
      focusPrevBtn.textContent = atFirstPanel && hasPrevComic
        ? `← ${labels.prevComic}`
        : `← ${labels.prevPanel}`;
    }

    if (focusNextBtn) {
      const atLastPanel = activePanelIndex === panels.length - 1;
      const hasNextComic = activeComicIndex < comics.length - 1;
      focusNextBtn.disabled = atLastPanel && !hasNextComic;
      if (atLastPanel && hasNextComic) {
        const nextMeta = comics[activeComicIndex + 1];
        focusNextBtn.textContent = `${labels.nextComic}: ${nextMeta.title} →`.replace(': ', '：');
      } else {
        focusNextBtn.textContent = `${labels.nextPanel} →`;
      }
    }

    if (activePanelIndex >= panels.length - 2 && activeComicIndex + 1 < comics.length) {
      void fetchComicEntry(comics[activeComicIndex + 1].id);
    }
  }

  function nextContiguousIndexFrom(startIndex: number): number {
    const present = new Set(entriesInFeed().map((el) => Number(el.dataset.entryIndex)));
    let idx = startIndex;
    while (present.has(idx)) idx += 1;
    return idx;
  }

  function updateStreamSentinel() {
    if (!sentinel) return;
    const nextIdx = nextContiguousIndexFrom(activeComicIndex);
    if (nextIdx >= comics.length) {
      if (streamStatus) {
        streamStatus.textContent = formatTemplate(labels.endOfSeries, { total: comics.length });
        streamStatus.hidden = false;
      }
      if (streamLoadBtn) streamLoadBtn.hidden = true;
      return;
    }
    const nextMeta = comics[nextIdx];
    if (loadingStream) {
      if (streamStatus) {
        streamStatus.textContent = formatTemplate(labels.loadingNext, { title: nextMeta.title });
        streamStatus.hidden = false;
      }
      if (streamLoadBtn) streamLoadBtn.hidden = true;
    } else {
      if (streamStatus) streamStatus.hidden = true;
      if (streamLoadBtn) {
        streamLoadBtn.textContent = formatTemplate(labels.loadNext, { title: nextMeta.title });
        streamLoadBtn.hidden = false;
      }
    }
  }

  async function appendNextInStream() {
    if (loadingStream) return;
    const nextIdx = nextContiguousIndexFrom(activeComicIndex);
    if (nextIdx >= comics.length) {
      updateStreamSentinel();
      return;
    }
    loadingStream = true;
    updateStreamSentinel();
    try {
      await ensureEntryMounted(nextIdx);
    } finally {
      loadingStream = false;
      updateStreamSentinel();
    }
  }

  function setFullscreen(on: boolean) {
    if (!on && returnToPreview) {
      history.back();
      return;
    }
    if (on && mode !== 'focus') setMode('focus', { persist: true });
    fullscreen = on;
    root!.classList.remove('show-options');
    optionsBtn?.setAttribute('aria-expanded', 'false');
    root!.dataset.fullscreen = String(on);
    document.documentElement.classList.toggle('has-comic-theater', on);
    for (const element of document.querySelectorAll<HTMLElement>('.skip, .masthead, .crumbs, .site-footer')) {
      element.inert = on;
    }
    if (theaterBtn) {
      theaterBtn.setAttribute('aria-pressed', String(on));
      theaterBtn.textContent = returnToPreview ? '× ' + root!.dataset.labelBack
        : on ? labels.theaterExit : labels.theaterEnter;
    }
    if (preview) syncReaderUrl();
    if (on) {
      const player = activeComicPlayer();
      const audio = player ? audioOf(player) : null;
      if (player && audio && (!audio.paused || audio.currentTime > 0.05) && readAutoAdvance()) {
        const cueIndex = Number((player.dataset.activeCue ?? '').split(':').pop());
        if (Number.isInteger(cueIndex)) applyComicCue(cueIndex);
      }
    }
  }

  function setMode(next: ReaderMode, options: { persist?: boolean; scrollToActive?: boolean } = {}) {
    mode = next;
    root!.dataset.mode = next;
    if (next === 'stream' && fullscreen) {
      returnToPreview = false;
      setFullscreen(false);
    }
    if (options.persist !== false) {
      try {
        localStorage.setItem(MODE_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors (private browsing / quota).
      }
    }
    for (const btn of modeBtns) {
      btn.setAttribute('aria-pressed', String(btn.dataset.modeBtn === next));
    }
    if (focusControls) focusControls.hidden = next !== 'focus';
    if (sentinel) sentinel.hidden = next !== 'stream';
    if (hintEl) hintEl.textContent = next === 'focus' ? labels.hintFocus : labels.hintStream;

    if (next === 'focus') {
      renderFocusState();
      if (options.scrollToActive) {
        root!.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
      }
    } else {
      updateStreamSentinel();
      if (options.scrollToActive) {
        const entry = getEntryElement(activeComicIndex);
        entry?.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    }
  }

  async function goToComic(index: number, panelTarget: 'first' | 'last' | number = 'first') {
    if (index < 0 || index >= comics.length || loadingFocus) return;
    loadingFocus = true;
    try {
      const entry = await ensureEntryMounted(index);
      if (!entry) {
        location.href = comics[index].href;
        return;
      }
      const panels = getPanelsOf(entry);
      if (panelTarget === 'first') activePanelIndex = 0;
      else if (panelTarget === 'last') activePanelIndex = Math.max(0, panels.length - 1);
      else activePanelIndex = Math.max(0, Math.min(panelTarget, panels.length - 1));
      for (const other of entriesInFeed()) {
        if (other === entry) continue;
        for (const player of other.querySelectorAll<HTMLElement>('[data-narration-player]')) {
          audioOf(player)?.pause();
        }
      }
      syncActiveMetadata(index);
      maybeSeekComicAudio(activePanelIndex);
      if (mode === 'focus') {
        renderFocusState();
        if (!fullscreen) {
          root!.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
        }
      } else {
        updateStreamSentinel();
        entry.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
      }
    } finally {
      loadingFocus = false;
    }
  }

  async function stepPanel(delta: -1 | 1) {
    if (loadingFocus) return;
    const activeEntry = getEntryElement(activeComicIndex);
    if (!activeEntry) return;
    const panels = getPanelsOf(activeEntry);
    const nextPanel = activePanelIndex + delta;
    if (nextPanel >= 0 && nextPanel < panels.length) {
      goToPanel(nextPanel);
      return;
    }
    if (delta > 0 && activeComicIndex + 1 < comics.length) {
      await goToComic(activeComicIndex + 1, 'first');
    } else if (delta < 0 && activeComicIndex > 0) {
      await goToComic(activeComicIndex - 1, 'last');
    }
  }

  // Event wiring
  for (const btn of modeBtns) {
    btn.addEventListener('click', () => {
      const next = btn.dataset.modeBtn === 'stream' ? 'stream' : 'focus';
      if (next !== mode) setMode(next, { persist: true });
    });
  }

  optionsBtn?.addEventListener('click', () => {
    const open = root.classList.toggle('show-options');
    optionsBtn.setAttribute('aria-expanded', String(open));
    const strip = getEntryElement(activeComicIndex)?.querySelector<HTMLElement>('.comic-strip');
    if (strip) strip.scrollTop = 0;
  });
  theaterBtn?.addEventListener('click', () => setFullscreen(!fullscreen));
  prevComicBtn?.addEventListener('click', () => void goToComic(activeComicIndex - 1, 'first'));
  nextComicBtn?.addEventListener('click', () => void goToComic(activeComicIndex + 1, 'first'));
  focusPrevBtn?.addEventListener('click', () => void stepPanel(-1));
  focusNextBtn?.addEventListener('click', () => void stepPanel(1));
  streamLoadBtn?.addEventListener('click', () => void appendNextInStream());

  jumpSelect.addEventListener('change', () => {
    const selected = jumpSelect.selectedOptions[0];
    const index = Number(selected?.dataset.comicIndex ?? activeComicIndex);
    void goToComic(index, 'first');
  });

  // Click / tap delegation on comic stages
  feed.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    if (!target) return;
    if (target.closest('a, button, select, input')) return;
    if (Date.now() - lastSwipeAt < SWIPE_CLICK_GUARD_MS) return;
    const stage = target.closest<HTMLElement>('.stage');
    if (!stage) return;

    if (mode === 'focus') {
      const rect = stage.getBoundingClientRect();
      const ratio = rect.width > 0 ? (event.clientX - rect.left) / rect.width : 0.5;
      void stepPanel(ratio < 0.33 ? -1 : 1);
      return;
    }

    const entry = stage.closest<HTMLElement>('[data-comic-entry]');
    const li = stage.closest<HTMLElement>('.comic-panels > li');
    if (!entry || !li) return;
    const idx = Number(entry.dataset.entryIndex ?? activeComicIndex);
    const panelIdx = getPanelsOf(entry).indexOf(li);
    if (panelIdx >= 0) {
      activePanelIndex = panelIdx;
      syncActiveMetadata(idx);
      setMode('focus', { persist: true, scrollToActive: true });
      maybeSeekComicAudio(panelIdx);
    }
  });

  // Touch swipe in focus mode
  let touchStartX = 0;
  let touchStartY = 0;
  let touchPanel: HTMLElement | null = null;
  let swipingHorizontal = false;

  feed.addEventListener('touchstart', (event) => {
    if (mode !== 'focus' || event.touches.length !== 1) return;
    const target = event.target as HTMLElement | null;
    const stage = target?.closest<HTMLElement>('.stage');
    if (!stage) return;
    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;
    touchPanel = stage.closest<HTMLElement>('.comic-panel');
    swipingHorizontal = false;
  }, { passive: true });

  feed.addEventListener('touchmove', (event) => {
    if (!touchPanel || event.touches.length !== 1 || mode !== 'focus') return;
    const dx = event.touches[0].clientX - touchStartX;
    const dy = event.touches[0].clientY - touchStartY;
    if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      swipingHorizontal = true;
      if (!reducedMotion.matches) {
        const clamped = Math.max(-36, Math.min(36, dx * 0.22));
        touchPanel.style.transform = `translateX(${clamped.toFixed(1)}px)`;
      }
    }
  }, { passive: true });

  const endTouch = (event: TouchEvent, cancelled: boolean) => {
    if (!touchPanel) return;
    const panel = touchPanel;
    panel.style.transform = '';
    touchPanel = null;
    if (cancelled || mode !== 'focus') return;
    const touch = event.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartX;
    const dy = touch.clientY - touchStartY;
    if ((swipingHorizontal || Math.abs(dx) > 36) && Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      lastSwipeAt = Date.now();
      void stepPanel(dx < 0 ? 1 : -1);
    }
  };
  feed.addEventListener('touchend', (event) => endTouch(event, false), { passive: true });
  feed.addEventListener('touchcancel', (event) => endTouch(event, true), { passive: true });

  // Wheel / trackpad gestures
  root.addEventListener('wheel', (event) => {
    if (mode !== 'focus') return;
    const now = Date.now();
    if (fullscreen) {
      const absX = Math.abs(event.deltaX);
      const absY = Math.abs(event.deltaY);
      const strip = getEntryElement(activeComicIndex)?.querySelector<HTMLElement>('.comic-strip');
      if (absY > absX && strip && strip.scrollHeight > strip.clientHeight + 1) return;
      if (absY >= 24 || absX >= 24) {
        event.preventDefault();
        if (now - lastWheelAt < WHEEL_COOLDOWN_MS) return;
        lastWheelAt = now;
        const delta = absX > absY ? event.deltaX : event.deltaY;
        void stepPanel(delta > 0 ? 1 : -1);
      }
      return;
    }
    const target = event.target as HTMLElement | null;
    if (!target?.closest('.stage')) return;
    if (Math.abs(event.deltaX) >= 28 && Math.abs(event.deltaX) > Math.abs(event.deltaY) * 1.4) {
      event.preventDefault();
      if (now - lastWheelAt < WHEEL_COOLDOWN_MS) return;
      lastWheelAt = now;
      void stepPanel(event.deltaX > 0 ? 1 : -1);
    }
  }, { passive: false });

  // Keyboard shortcuts
  document.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target as HTMLElement | null;
    if (event.key === 'Escape' && fullscreen) {
      event.preventDefault();
      setFullscreen(false);
      return;
    }
    if (target && target.closest('input, select, textarea, [contenteditable="true"]')) return;
    if (event.key === 'f' || event.key === 'F') {
      event.preventDefault();
      setFullscreen(!fullscreen);
      return;
    }
    if (event.key === 'o' || event.key === 'O') {
      const activeEntry = getEntryElement(activeComicIndex);
      const toggle = activeEntry?.querySelector<HTMLButtonElement>('[data-comic-toggle]');
      if (toggle) {
        event.preventDefault();
        toggle.click();
      }
      return;
    }
    if (mode !== 'focus') return;
    if (event.key === 'ArrowRight' || event.key === 'PageDown' || event.key === ' ') {
      event.preventDefault();
      void stepPanel(1);
    } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
      event.preventDefault();
      void stepPanel(-1);
    } else if (fullscreen && event.key === 'ArrowDown') {
      event.preventDefault();
      void stepPanel(1);
    } else if (fullscreen && event.key === 'ArrowUp') {
      event.preventDefault();
      void stepPanel(-1);
    }
  });

  // Infinite continuous scroll observer & active-entry tracker in stream mode
  let scrollObserver: IntersectionObserver | null = null;
  if ('IntersectionObserver' in window) {
    if (sentinel) {
      const loadObserver = new IntersectionObserver(
        (entries) => {
          if (mode !== 'stream') return;
          if (entries.some((item) => item.isIntersecting)) {
            void appendNextInStream();
          }
        },
        { rootMargin: '900px 0px' },
      );
      loadObserver.observe(sentinel);
    }
    scrollObserver = new IntersectionObserver(
      (entries) => {
        if (mode !== 'stream') return;
        const visible = entries
          .filter((item) => item.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (!visible) return;
        const idx = Number((visible.target as HTMLElement).dataset.entryIndex ?? -1);
        if (idx >= 0 && idx !== activeComicIndex) {
          syncActiveMetadata(idx);
          updateStreamSentinel();
        }
      },
      { rootMargin: '-25% 0px -55% 0px' },
    );
    scrollObserver.observe(initialEntry);
  }

  document.addEventListener('narration:cuechange', (event) => {
    const player = event.target;
    if (!(player instanceof HTMLElement) || player !== activeComicPlayer()) return;
    const detail = (event as CustomEvent<CueChangeDetail>).detail;
    if (!detail) return;
    applyComicCue(detail.index);
  });

  document.addEventListener('narration:autoadvance', (event) => {
    const on = (event as CustomEvent<{ on: boolean }>).detail?.on;
    if (!on) return;
    const player = activeComicPlayer();
    if (!player) return;
    const cueIndex = Number((player.dataset.activeCue ?? '').split(':').pop());
    if (Number.isInteger(cueIndex)) applyComicCue(cueIndex);
  });

  applyAutoAdvanceState(root);

  // Initialize state cleanly without overwriting URL unless needed
  setMode(mode, { persist: false });
  if (preview) setFullscreen(true);
  syncActiveMetadata(activeComicIndex);
}
