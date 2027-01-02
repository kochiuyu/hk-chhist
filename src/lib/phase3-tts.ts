import index from '../data/phase3-tts-index.json';
import type { Locale } from './types';

export const PHASE3_AUDIO_HOST = index.host;
export const PHASE3_AUDIO_MANIFEST = index.source;

const FILE_LOCALE: Record<Locale, 'zh-hk' | 'zh-cn' | 'en'> = {
  'zh-HK': 'zh-hk',
  'zh-CN': 'zh-cn',
  en: 'en',
};

const entries = index.lessons as Record<string, Partial<Record<Locale, string>>>;

export function lessonAudioFileLocale(locale: Locale) {
  return FILE_LOCALE[locale];
}

export function lessonAudioPath(sectionId: string, locale: Locale): string | undefined {
  return entries[sectionId]?.[locale];
}

export function lessonAudioUrl(sectionId: string, locale: Locale): string | undefined {
  const path = lessonAudioPath(sectionId, locale);
  if (!path) return undefined;
  return `${PHASE3_AUDIO_HOST}/${path}`;
}

export function lessonAudioSectionIds() {
  return Object.keys(entries);
}
