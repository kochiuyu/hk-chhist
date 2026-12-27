# 香港初中中國歷史 · Hong Kong Junior Secondary Chinese History

Prof. Chiu Yu KO (`kochiuyu`) study and revision site for Hong Kong Junior Secondary Chinese History (S1–S3 / 中一至中三), aligned with the Education Bureau 2019 revised curriculum.

Live site: [https://kochiuyu.github.io/hk-chhist/](https://kochiuyu.github.io/hk-chhist/)

## Curriculum sources

- [《中國歷史科課程大綱（中一至中三）(2019)(中英雙語版)》](https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/references-and-resources/chinese-history/chinese_history_framework_bilingual_r.pdf)
- [《中國歷史科課程指引（中一至中三）》(2019)](https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/CHist_Curr_Guide_S1-3_Chi_final.pdf)

The site follows the nine official periods and the three strands 政治演變 / 文化特色 / 香港發展. Suggested allocation is 50 lessons a year and 150 lessons across S1–S3. Suggested lessons exclude the 延伸部分.

## What this release includes

- Thorough S1, S2 and S3 notes, timelines, figures, glossary, schematic study maps, and self-check quizzes for all nine official periods and 27 official topics
- Cross-grade Timeline, Figures, Glossary, and Revision pages with grade, period, and strand filters, missed-question revision, and device `localStorage` progress
- Trilingual routes: Traditional Chinese at `/hk-chhist/`, Simplified Chinese at `/hk-chhist/zh-cn/`, English at `/hk-chhist/en/`

## Local development

```bash
npm ci
npm run dev
```

## Checks and build

```bash
npm run check
npm run build
npm run check:dist
```

`npm run check` validates curriculum and S1–S3 data, locale completeness, quiz integrity, and TypeScript. `npm run check:dist` confirms the built locale routes and internal links under the `/hk-chhist` base path.

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml` and publish `dist/` with GitHub Pages Actions.
