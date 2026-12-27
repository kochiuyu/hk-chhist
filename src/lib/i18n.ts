import type { Locale, Localized } from './types';

export const LOCALE_PATH: Record<Locale, string> = {
  'zh-HK': '',
  'zh-CN': 'zh-cn',
  en: 'en',
};

export const HTML_LANG: Record<Locale, string> = {
  'zh-HK': 'zh-HK',
  'zh-CN': 'zh-CN',
  en: 'en',
};

export const LOCALE_LABEL: Record<Locale, string> = {
  'zh-HK': '繁體中文',
  'zh-CN': '简体中文',
  en: 'English',
};

export const STORAGE_KEY = 'hk-chhist-locale';

export function t(value: Localized, locale: Locale): string {
  return value[locale];
}

export function isLocale(value: string): value is Locale {
  return value === 'zh-HK' || value === 'zh-CN' || value === 'en';
}

export function localeFromPath(pathname: string, base: string): Locale {
  const trimmedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  let rest = pathname.startsWith(trimmedBase) ? pathname.slice(trimmedBase.length) : pathname;
  rest = rest.replace(/^\/+/, '');
  if (rest === 'zh-cn' || rest.startsWith('zh-cn/')) return 'zh-CN';
  if (rest === 'en' || rest.startsWith('en/')) return 'en';
  return 'zh-HK';
}

export function stripLocalePrefix(pathname: string, base: string): string {
  const trimmedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  let rest = pathname.startsWith(trimmedBase) ? pathname.slice(trimmedBase.length) : pathname;
  rest = rest.replace(/^\/+/, '').replace(/\/+$/, '');
  if (rest === 'zh-cn' || rest.startsWith('zh-cn/')) {
    rest = rest.slice('zh-cn'.length).replace(/^\/+/, '');
  } else if (rest === 'en' || rest.startsWith('en/')) {
    rest = rest.slice('en'.length).replace(/^\/+/, '');
  }
  return rest;
}

export function withBase(base: string, path: string): string {
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const clean = path.replace(/^\/+/, '');
  return clean ? `${normalizedBase}${clean}` : normalizedBase;
}

export function localeHref(locale: Locale, path: string, base: string): string {
  const prefix = LOCALE_PATH[locale];
  const clean = path.replace(/^\/+/, '').replace(/\/+$/, '');
  const joined = [prefix, clean].filter(Boolean).join('/');
  const href = withBase(base, joined);
  return href.endsWith('/') ? href : `${href}/`;
}
