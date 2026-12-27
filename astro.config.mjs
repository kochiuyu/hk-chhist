import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kochiuyu.github.io',
  base: '/hk-chhist',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  i18n: {
    defaultLocale: 'zh-hk',
    locales: ['zh-hk', 'zh-cn', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
