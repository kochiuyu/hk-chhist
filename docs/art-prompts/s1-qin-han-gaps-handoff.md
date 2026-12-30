# Antigravity handoff — S1 Qin–Han comic gaps

This spec wave covers the remaining Qin–Han rows on `/events/` that currently show no comic. Specs only: do **not** generate JPEGs in the spec pull request. Follow [`docs/antigravity-comic-workflow.md`](../antigravity-comic-workflow.md). Never push to `main`. Never merge.

## Coverage

`/events/` currently lists 27 Qin–Han important events. After this wave is generated and wired, every row should have a comic:

| Event ID | Coverage |
| --- | --- |
| `qin-measures-214bc` | Related comic already on `main`: `lingqu-lingnan`. Mapping added in this spec PR. |
| `qin-measures-213bc` | New strip `fenshu-kengru` |
| `qin-measures-212bc` | Same strip as 213 BCE. After wiring, add `"qin-measures-212bc": "fenshu-kengru"` to `relatedComics`. |
| `qin-fall-210bc` | New strip `shaqiu-plot-huhai` |
| `qin-fall-207bc` | New strip `julu-battle-xiangyu` |
| `qin-fall-207` | New strip `qin-fall-xianyang` |
| `han-founding-wu-134bc` | New strip `han-chaju-xiaolian` |
| `han-founding-wu-127bc` | New strip `han-tui-en-ling` |
| `nanyue-annexed` | New strip `han-nanyue-panyu` |
| `western-regions-60bc` | New strip `western-regions-protectorate` |
| `consort-eunuch-159` | New strip `han-huandi-liangji` |
| `consort-eunuch-166` | New strip `eastern-han-danggu` |

Do **not** add `relatedComics` entries for the ten new strips until those comics exist in `src/data/s1/comics.json`. `npm run check` rejects unknown comic IDs.

## New figures and portraits

**9** new figures are already in `src/data/s1/figures.json` with `"portrait": null`:

`zhao-gao`, `qin-er-shi`, `ziying`, `zhufu-yan`, `zheng-ji`, `emperor-xuan-han`, `emperor-huan-han`, `liang-ji`, `li-ying`

Portrait spec: [`docs/art-prompts/portraits/s1-qin-han-gaps-portraits-spec.md`](./portraits/s1-qin-han-gaps-portraits-spec.md)

Reuse existing portraits on `main`: `qin-shi-huang`, `li-si`, `xiang-yu`, `liu-bang`, `emperor-wu`. Do not redraw them. Do not use `zhao-tuo` in the 111 BCE Nanyue strip (he died in 137 BCE). Do not use `emperor-wu` in the 60 BCE protectorate strip (he died in 87 BCE).

## Ten comic specs

| # | Strip ID | Spec | timelineEventId |
| --- | --- | --- | --- |
| 1 | `fenshu-kengru` | [`comics/fenshu-kengru.md`](./comics/fenshu-kengru.md) | `qin-measures-213bc` (also covers `qin-measures-212bc`) |
| 2 | `shaqiu-plot-huhai` | [`comics/shaqiu-plot-huhai.md`](./comics/shaqiu-plot-huhai.md) | `qin-fall-210bc` |
| 3 | `julu-battle-xiangyu` | [`comics/julu-battle-xiangyu.md`](./comics/julu-battle-xiangyu.md) | `qin-fall-207bc` |
| 4 | `qin-fall-xianyang` | [`comics/qin-fall-xianyang.md`](./comics/qin-fall-xianyang.md) | `qin-fall-207` |
| 5 | `han-chaju-xiaolian` | [`comics/han-chaju-xiaolian.md`](./comics/han-chaju-xiaolian.md) | `han-founding-wu-134bc` |
| 6 | `han-tui-en-ling` | [`comics/han-tui-en-ling.md`](./comics/han-tui-en-ling.md) | `han-founding-wu-127bc` |
| 7 | `han-nanyue-panyu` | [`comics/han-nanyue-panyu.md`](./comics/han-nanyue-panyu.md) | `nanyue-annexed` |
| 8 | `western-regions-protectorate` | [`comics/western-regions-protectorate.md`](./comics/western-regions-protectorate.md) | `western-regions-60bc` |
| 9 | `han-huandi-liangji` | [`comics/han-huandi-liangji.md`](./comics/han-huandi-liangji.md) | `consort-eunuch-159` |
| 10 | `eastern-han-danggu` | [`comics/eastern-han-danggu.md`](./comics/eastern-han-danggu.md) | `consort-eunuch-166` |

Each spec contains metadata, portrait paths, five Nano Banana prompts, and overlay JSON ready to paste into `src/data/s1/comics.json`.

## Step-by-step checklist

1. Read [`docs/antigravity-comic-workflow.md`](../antigravity-comic-workflow.md).
2. Fetch latest `origin/main`. Either create one combined wave branch `art/s1-qin-han-gaps` (completing and wiring the portraits before drawing the comics), or split into `art/s1-qin-han-gaps-portraits` followed by `art/s1-qin-han-gaps-comics`.
3. Generate the 9 portraits from the portrait spec. Save `public/images/figures/<id>.jpg` as `480×600` RGB baseline JPEG. Log verbatim prompts in `docs/art-prompts/portraits/s1-qin-han-gaps-portraits-prompts-log.md`.
4. Set each new figure’s `portrait` object in `src/data/s1/figures.json`.
5. If splitting into two PRs, run `npm run check`, `npm run build`, and `npm run check:dist`, then open a portrait PR against `main`. Do not merge.
6. After portraits exist, create `art/s1-qin-han-gaps-comics` (if using split branches; otherwise stay on `art/s1-qin-han-gaps`).
7. Generate `public/images/comics/<strip-id>/panel-01.jpg` … `panel-05.jpg` at `1152×864`, text-free, using the ten comic specs.
8. Log verbatim prompts in `docs/art-prompts/comics/s1-qin-han-gaps-prompts-log.md`.
9. Wire each strip into `src/data/s1/comics.json` using the overlay JSON in the spec. Replace placeholder `faceZones` with artwork-measured coordinates (omitting placeholder `faceZones` on unnamed 0-bubble panels), and recheck nameplate stagger and bubble placement against the finished art.
10. Add `"qin-measures-212bc": "fenshu-kengru"` to `relatedComics`.
11. Run `npm run check`, `npm run build`, `npm run check:dist`, `npm run check:bubbles`, and standalone `npm run check:nameplates`.
12. Open a PR against `main`. Do not merge.

## relatedComics note

- Already in this spec PR: `"qin-measures-214bc": "lingqu-lingnan"`
- Antigravity must add after wiring `fenshu-kengru`: `"qin-measures-212bc": "fenshu-kengru"`
