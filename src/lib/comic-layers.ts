export type ComicLayerKey = 'nameplates' | 'narration' | 'bubbles' | 'caption';
export type ComicLayerState = Record<ComicLayerKey, boolean>;

export const LAYERS_STORAGE_KEY = 'hkchhist-comic-layers';

const LAYER_KEYS: ComicLayerKey[] = ['nameplates', 'narration', 'bubbles', 'caption'];
const NARROW_QUERY = '(max-width: 40rem)';

let narrowBound = false;

export function readSavedLayers(): ComicLayerState | null {
  try {
    const raw = localStorage.getItem(LAYERS_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    const record = parsed as Record<string, unknown>;
    if (LAYER_KEYS.some((key) => typeof record[key] !== 'boolean')) return null;
    return {
      nameplates: record.nameplates as boolean,
      narration: record.narration as boolean,
      bubbles: record.bubbles as boolean,
      caption: record.caption as boolean,
    };
  } catch {
    return null;
  }
}

export function writeSavedLayers(state: ComicLayerState): void {
  try {
    localStorage.setItem(LAYERS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors (private browsing / quota).
  }
}

export function defaultLayers(narrowMatches: boolean): ComicLayerState {
  return {
    nameplates: !narrowMatches,
    narration: !narrowMatches,
    bubbles: !narrowMatches,
    caption: true,
  };
}

function readStripState(strip: HTMLElement, narrowMatches: boolean): ComicLayerState {
  if (
    strip.dataset.layerNameplates &&
    strip.dataset.layerNarration &&
    strip.dataset.layerBubbles &&
    strip.dataset.layerCaption
  ) {
    return {
      nameplates: strip.dataset.layerNameplates === 'on',
      narration: strip.dataset.layerNarration === 'on',
      bubbles: strip.dataset.layerBubbles === 'on',
      caption: strip.dataset.layerCaption === 'on',
    };
  }
  return readSavedLayers() ?? defaultLayers(narrowMatches);
}

export function applyLayersToStrip(
  strip: HTMLElement,
  state: ComicLayerState,
  isUserChoice: boolean,
): void {
  strip.dataset.layerNameplates = state.nameplates ? 'on' : 'off';
  strip.dataset.layerNarration = state.narration ? 'on' : 'off';
  strip.dataset.layerBubbles = state.bubbles ? 'on' : 'off';
  strip.dataset.layerCaption = state.caption ? 'on' : 'off';

  const hasBubbles = strip.dataset.hasBubbles === '1';
  const hasNameplates = strip.dataset.hasNameplates !== '0';
  const overlaysOn =
    state.narration || (hasNameplates && state.nameplates) || (hasBubbles && state.bubbles);
  strip.dataset.overlays = overlaysOn ? 'on' : 'off';

  if (isUserChoice) strip.dataset.userOverlays = '1';
  else delete strip.dataset.userOverlays;

  const master = strip.querySelector<HTMLButtonElement>('[data-comic-toggle]');
  if (master) {
    const hide = master.dataset.hide ?? '';
    const show = master.dataset.show ?? hide;
    master.setAttribute('aria-pressed', String(overlaysOn));
    master.textContent = overlaysOn ? hide : show;
  }

  for (const btn of strip.querySelectorAll<HTMLButtonElement>('[data-layer-toggle]')) {
    const key = btn.dataset.layerToggle as ComicLayerKey | undefined;
    if (!key || !LAYER_KEYS.includes(key)) continue;
    btn.setAttribute('aria-pressed', String(state[key]));
  }
}

export function broadcastLayers(state: ComicLayerState): void {
  writeSavedLayers(state);
  for (const strip of document.querySelectorAll<HTMLElement>('[data-comic]')) {
    applyLayersToStrip(strip, state, true);
  }
}

function ensureNarrowListener(narrow: MediaQueryList): void {
  if (narrowBound) return;
  narrowBound = true;
  narrow.addEventListener('change', () => {
    if (readSavedLayers() !== null) return;
    const next = defaultLayers(narrow.matches);
    for (const strip of document.querySelectorAll<HTMLElement>('[data-comic]')) {
      if (strip.dataset.userOverlays === '1') continue;
      applyLayersToStrip(strip, next, false);
    }
  });
}

export function initComicStripLayers(strip: HTMLElement): void {
  if (strip.dataset.layersBound === '1') return;
  strip.dataset.layersBound = '1';

  const narrow = matchMedia(NARROW_QUERY);
  ensureNarrowListener(narrow);

  const saved = readSavedLayers();
  if (saved) applyLayersToStrip(strip, saved, true);
  else applyLayersToStrip(strip, defaultLayers(narrow.matches), false);

  const master = strip.querySelector<HTMLButtonElement>('[data-comic-toggle]');
  master?.addEventListener('click', () => {
    const current = readSavedLayers() ?? defaultLayers(narrow.matches);
    const nextOn = strip.dataset.overlays !== 'on';
    broadcastLayers({
      ...current,
      nameplates: nextOn,
      narration: nextOn,
      bubbles: nextOn,
    });
  });

  for (const btn of strip.querySelectorAll<HTMLButtonElement>('[data-layer-toggle]')) {
    const key = btn.dataset.layerToggle as ComicLayerKey | undefined;
    if (!key || !LAYER_KEYS.includes(key)) continue;
    btn.addEventListener('click', () => {
      const current = readStripState(strip, narrow.matches);
      broadcastLayers({
        ...current,
        [key]: !current[key],
      });
    });
  }
}

export function initAllComicStrips(scope: ParentNode = document): void {
  for (const strip of scope.querySelectorAll<HTMLElement>('[data-comic]')) {
    initComicStripLayers(strip);
  }
}
