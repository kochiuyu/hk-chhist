import type { NarrationCue } from './tts';

export const AUTO_ADVANCE_KEY = 'hkchhist-narration-auto-advance';
export const CUE_TOLERANCE = 0.02;
export const SEEK_LOCK_MS = 280;

export type CueChangeDetail = {
  cue: NarrationCue;
  index: number;
  kind?: NarrationCue['kind'];
  currentTime: number;
  playing: boolean;
};

export function parseCues(player: HTMLElement): NarrationCue[] {
  const raw = player.dataset.ttsCues;
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as NarrationCue[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function cueAtTime(cues: NarrationCue[], time: number, tolerance = CUE_TOLERANCE): NarrationCue | null {
  if (!cues.length) return null;
  let active = cues[0];
  for (const cue of cues) {
    if (time + tolerance >= cue.start) active = cue;
    else break;
  }
  return active;
}

export function cueForIndex(cues: NarrationCue[], index: number): NarrationCue | undefined {
  return cues.find((cue) => cue.index === index && cue.kind !== 'intro');
}

export function readAutoAdvance(): boolean {
  try {
    const saved = localStorage.getItem(AUTO_ADVANCE_KEY);
    if (saved === '0' || saved === 'false') return false;
    if (saved === '1' || saved === 'true') return true;
  } catch {
    // Ignore storage errors (private browsing / quota).
  }
  return true;
}

export function writeAutoAdvance(on: boolean) {
  try {
    localStorage.setItem(AUTO_ADVANCE_KEY, on ? '1' : '0');
  } catch {
    // Ignore storage errors.
  }
}

export function applyAutoAdvanceState(scope: ParentNode = document, on = readAutoAdvance()) {
  for (const button of scope.querySelectorAll<HTMLButtonElement>('[data-narration-auto]')) {
    button.setAttribute('aria-pressed', on ? 'true' : 'false');
    button.classList.toggle('is-on', on);
  }
}

export function audioOf(player: HTMLElement) {
  return player.querySelector<HTMLAudioElement>('[data-narration-audio]');
}

export function narrationHasStarted(player: HTMLElement) {
  const audio = audioOf(player);
  if (!audio) return false;
  return player.dataset.narrationStarted === '1' || !audio.paused || audio.currentTime > 0.05;
}

export function shouldSeekFromVisual(player: HTMLElement) {
  const audio = audioOf(player);
  if (!audio) return false;
  if (!audio.paused) return true;
  return readAutoAdvance() && narrationHasStarted(player);
}

export function seekPlayerToTime(player: HTMLElement, seconds: number) {
  const audio = audioOf(player);
  if (!audio) return;
  if (!audio.getAttribute('src') && audio.dataset.src) audio.src = audio.dataset.src;
  player.dataset.seekLock = '1';
  const target = Math.max(0, seconds);
  const apply = () => {
    audio.currentTime = target;
    window.setTimeout(() => {
      delete player.dataset.seekLock;
    }, SEEK_LOCK_MS);
  };
  if (audio.readyState >= 1) apply();
  else audio.addEventListener('loadedmetadata', apply, { once: true });
}

export function seekPlayerToCue(player: HTMLElement, index: number) {
  const cue = cueForIndex(parseCues(player), index);
  if (!cue) return;
  seekPlayerToTime(player, cue.start);
}

export function emitCueChange(player: HTMLElement) {
  const cues = parseCues(player);
  if (!cues.length) return;
  const audio = audioOf(player);
  if (!audio) return;
  const cue = cueAtTime(cues, audio.currentTime || 0);
  if (!cue) return;
  player.dataset.activeCue = `${cue.kind ?? 'panel'}:${cue.index}`;
  player.dispatchEvent(new CustomEvent<CueChangeDetail>('narration:cuechange', {
    bubbles: true,
    detail: {
      cue,
      index: cue.index,
      kind: cue.kind,
      currentTime: audio.currentTime || 0,
      playing: !audio.paused,
    },
  }));
}

export function activeCueIndex(player: HTMLElement): number | null {
  const cue = cueAtTime(parseCues(player), audioOf(player)?.currentTime || 0);
  return cue ? cue.index : null;
}
