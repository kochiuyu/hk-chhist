import index from '../data/phase2-tts-index.json';
import type { Locale } from './types';

export const PHASE2_AUDIO_HOST = index.host;
export const PHASE2_AUDIO_MANIFEST = index.source;

const FILE_LOCALE: Record<Locale, 'zh-hk' | 'zh-cn' | 'en'> = {
  'zh-HK': 'zh-hk',
  'zh-CN': 'zh-cn',
  en: 'en',
};

type Phase2Section = 'timeline' | 'figures';

const timelineEntries = index.timeline as Record<string, Partial<Record<Locale, string>>>;
const figureEntries = index.figures as Record<string, Partial<Record<Locale, string>>>;

export function phase2AudioFileLocale(locale: Locale) {
  return FILE_LOCALE[locale];
}

function entriesFor(section: Phase2Section) {
  return section === 'timeline' ? timelineEntries : figureEntries;
}

export function phase2AudioPath(section: Phase2Section, itemId: string, locale: Locale): string | undefined {
  return entriesFor(section)[itemId]?.[locale];
}

export function phase2AudioUrl(section: Phase2Section, itemId: string, locale: Locale): string | undefined {
  const path = phase2AudioPath(section, itemId, locale);
  if (!path) return undefined;
  return `${PHASE2_AUDIO_HOST}/${path}`;
}

export function timelineAudioUrl(itemId: string, locale: Locale): string | undefined {
  return phase2AudioUrl('timeline', itemId, locale);
}

export function figureAudioUrl(itemId: string, locale: Locale): string | undefined {
  return phase2AudioUrl('figures', itemId, locale);
}

export function phase2AudioItemIds(section: Phase2Section) {
  return Object.keys(entriesFor(section));
}
