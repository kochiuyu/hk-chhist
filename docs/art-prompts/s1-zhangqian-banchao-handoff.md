# Antigravity handoff — S1 Zhang Qian and Ban Chao Western Regions expansion

This spec wave adds two comic strips and one portrait for the deepened Western Regions lesson. Specs only: do **not** generate JPEGs in the spec pull request. Follow [`docs/antigravity-comic-workflow.md`](../antigravity-comic-workflow.md). Never push to `main`. Never merge.

## Coverage

| Item | Status on this spec PR |
| --- | --- |
| Lesson `han-politics-exchange` / `western-regions` | Expanded in `src/data/s1/topics.json` |
| Figures `zhang-qian`, `ban-chao` | Bios enriched |
| Figure `gan-ying` | Added with `"portrait": null` |
| Simulation `zhangqian-banchao-missions` | Wired |
| Diagrams `zhangqian-vs-banchao-comparison`, `silk-road-two-way-exchange` | Wired |
| Comics `zhangqian-second-mission-wusun`, `banchao-ganying-western-regions` | Specs only; not wired |

Do **not** add `relatedComics` entries or `comics.json` rows for the two new strips until those comics exist. `npm run check` rejects unknown comic IDs. Do not attach `gan-ying` to a wired comic until `public/images/figures/gan-ying.jpg` exists.

Existing strips already on `main` and reused by the new simulation: `zhangqian-western-regions`, `western-regions-protectorate`, `banchao-western-regions`.

## New figure and portrait

**1** new figure is already in `src/data/s1/figures.json` with `"portrait": null`:

`gan-ying`

Portrait spec: [`docs/art-prompts/portraits/s1-western-regions-expansion-portraits-spec.md`](./portraits/s1-western-regions-expansion-portraits-spec.md)

Reuse existing portraits on `main`: `zhang-qian`, `ban-chao`, `emperor-wu`, `zheng-ji`, `emperor-xuan-han`. Do not redraw them.

## Two comic specs

| # | Strip ID | Spec | timelineEventId |
| --- | --- | --- | --- |
| 1 | `zhangqian-second-mission-wusun` | [`comics/zhangqian-second-mission-wusun.md`](./comics/zhangqian-second-mission-wusun.md) | `zhang-qian-138` is already used by `zhangqian-western-regions`. After wiring, do **not** replace that mapping. |
| 2 | `banchao-ganying-western-regions` | [`comics/banchao-ganying-western-regions.md`](./comics/banchao-ganying-western-regions.md) | `western-regions-73` is already used by `banchao-western-regions`. After wiring, map supplement rows only if they have no dedicated strip. |

Each spec contains metadata, portrait paths, five Nano Banana prompts, and overlay JSON ready to paste into `src/data/s1/comics.json` after the JPEGs exist.

## Step-by-step checklist

1. Read [`docs/antigravity-comic-workflow.md`](../antigravity-comic-workflow.md).
2. Fetch latest `origin/main`. Either create one combined wave branch `art/s1-western-regions-expansion` (complete and wire the portrait before drawing the Ban Chao / Gan Ying comic), or split into `art/s1-western-regions-expansion-portraits` followed by `art/s1-western-regions-expansion-comics`.
3. Generate `public/images/figures/gan-ying.jpg` at `480×600` RGB baseline JPEG from the portrait spec. Log the verbatim prompt.
4. Set `gan-ying.portrait` in `src/data/s1/figures.json`.
5. If splitting into two PRs, run `npm run check`, `npm run build`, and `npm run check:dist`, then open a portrait PR against `main`. Do not merge.
6. After the portrait exists, generate `public/images/comics/<strip-id>/panel-01.jpg` … `panel-05.jpg` at `1152×864`, text-free, using the two comic specs.
7. Log verbatim prompts in `docs/art-prompts/comics/s1-western-regions-expansion-prompts-log.md`.
8. Wire each strip into `src/data/s1/comics.json` using the overlay JSON in the spec. Replace placeholder `faceZones` with artwork-measured coordinates.
9. Run `npm run check`, `npm run build`, `npm run check:dist`, `npm run check:bubbles`, and standalone `npm run check:nameplates`.
10. Open a PR against `main`. Do not merge.

## relatedComics note

- Keep `"zhang-qian-138": "zhangqian-western-regions"` and `"western-regions-73": "banchao-western-regions"`.
- Do not add mappings for the two new strips in this spec PR.
