import index from '../data/glossary-tts-index.json';
import type { Locale } from './types';

export const GLOSSARY_AUDIO_HOST = index.host;
export const GLOSSARY_AUDIO_MANIFEST = index.source;

const FILE_LOCALE: Record<Locale, 'zh-hk' | 'zh-cn' | 'en'> = {
  'zh-HK': 'zh-hk',
  'zh-CN': 'zh-cn',
  en: 'en',
};

const entries = index.entries as Record<string, Partial<Record<Locale, string>>>;

export function glossaryAudioFileLocale(locale: Locale) {
  return FILE_LOCALE[locale];
}

export function glossaryAudioPath(itemId: string, locale: Locale): string | undefined {
  return entries[itemId]?.[locale];
}

export function glossaryAudioUrl(itemId: string, locale: Locale): string | undefined {
  const path = glossaryAudioPath(itemId, locale);
  if (!path) return undefined;
  return `${GLOSSARY_AUDIO_HOST}/${path}`;
}

export function glossaryAudioItemIds() {
  return Object.keys(entries);
}
