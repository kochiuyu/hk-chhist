import manifest from '../data/tts-manifest.json';
import type { Locale } from './types';

export type NarrationSection = 'comics' | 'diagrams' | 'topics';

export interface NarrationClip {
  path: string;
  bytes: number;
  durationSec: number;
  voice: string;
  audioHash: string;
  sourceTextHash: string;
}

const clips = manifest as Record<string, NarrationClip>;

export function narrationKey(section: NarrationSection, itemId: string, locale: Locale) {
  return `${section}/${itemId}/${locale}`;
}

export function getNarration(section: NarrationSection, itemId: string, locale: Locale): NarrationClip | undefined {
  return clips[narrationKey(section, itemId, locale)];
}

