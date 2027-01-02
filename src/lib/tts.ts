import manifest from '../data/tts-manifest.json';
import cues from '../data/tts-cues.json';
import type { Locale } from './types';

export type NarrationSection = 'comics' | 'diagrams' | 'topics' | 'glossary' | 'timeline' | 'figures' | 'lessons';

export interface NarrationCue {
  index: number;
  start: number;
  end: number;
  kind?: 'intro' | 'step';
}

export interface NarrationClip {
  path: string;
  bytes: number;
  durationSec: number;
  voice: string;
  audioHash: string;
  sourceTextHash: string;
}

const clips = manifest as Record<string, NarrationClip>;
const cueMap = cues as Record<string, NarrationCue[]>;

export function narrationKey(section: NarrationSection, itemId: string, locale: Locale) {
  return `${section}/${itemId}/${locale}`;
}

export function getNarration(section: NarrationSection, itemId: string, locale: Locale): NarrationClip | undefined {
  return clips[narrationKey(section, itemId, locale)];
}

export function getNarrationCues(section: NarrationSection, itemId: string, locale: Locale): NarrationCue[] | undefined {
  if (section === 'topics' || section === 'glossary' || section === 'timeline' || section === 'figures' || section === 'lessons') return undefined;
  return cueMap[narrationKey(section, itemId, locale)];
}

