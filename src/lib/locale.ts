import type { Locale } from './types';

export function currentLocale(astroLocale: string | undefined): Locale {
  if (astroLocale === 'zh-cn' || astroLocale === 'zh-CN') return 'zh-CN';
  if (astroLocale === 'en') return 'en';
  return 'zh-HK';
}
