# Simulation JSON schema

The interactive maps on this site and the later `video-factory` SVG/Manim renderer share the same JSON files. Coordinates live in the projected `960 × 640` space produced by `scripts/build-china-base-map.mjs`. Ancient state borders remain schematic; the coastline, rivers, lakes and mountain ridges use a real Albers projection of Natural Earth data.

## Files

| File | Role |
| --- | --- |
| `src/data/simulations/china-base-map.json` | Reusable projected base map: land fill, coastline, lakes, rivers, terrain, passes, sea labels, north mark, disclaimer. |
| `src/data/s1/simulations/qin-unification-war.json` | First prototype: Qin’s conquest of the six states, 230–221 BCE. |
| `scripts/build-china-base-map.mjs` | Deterministic generator. Downloads Natural Earth 1:10m land, coastline, rivers and lakes into `scripts/.cache/natural-earth/` and writes the base map. |
| `scripts/project-qin-territories.mjs` | Projects the seven Warring States polygons, capitals and campaign arrows into the same coordinate space. |

Later S1/S2/S3 simulations should add another file under `src/data/s1/simulations/` (or the matching grade folder) and register it in `src/lib/simulations.ts`.

## Base map (`china-base-map.json`)

- `id`: map key, currently `china-warring-states`.
- `kind`: `projected-historical-atlas`.
- `viewBox`: always `"0 0 960 640"`. Optional `mobileViewBox` crops empty margins on narrow screens.
- `schematic`: `true`. Ancient borders are approximate even though the geographic base is real.
- `projection`: Albers parameters, geographic frame (`102.8°E–125.0°E`, `25.6°N–43.1°N`), fit constants, and Natural Earth source note.
- `disclaimer` / `badge`: trilingual `zh-HK`, `zh-CN`, `en`. The badge text is `歷史示意圖` / `Schematic Historical Map`.
- `land.d`: filled land polygons clipped to the viewBox.
- `land.coast`: coastline stroke, separate from inland clip edges.
- `lakes[]`: Dongting, Poyang, Tai, Hongze and Chao.
- `rivers[]`: `id`, trilingual `name`, full path `d`, tapered `segments[]`, label point and optional `angle`. Optional `labelEn` places the English river name. The Qin prototype uses the Yellow River, Yangtze, Huai and Wei. The lower Yellow River follows the Warring States course into the Bohai.
- `terrain[]`: Qinling, Taihang and Yanshan ridges, with optional peak ticks.
- `waters[]`: sea labels such as Bohai, Yellow Sea and East China Sea.
- `passes[]`: Hangu Pass, projected from verified coordinates, with optional `labelEn` offset.
- `lakes[]`: projected lake rings; Dongting and Poyang may carry a short trilingual `name`.
- `places`: projected capitals and passes, keyed by id.
- `north`: compass mark.

Rebuild with:

```bash
node scripts/build-china-base-map.mjs
node scripts/project-qin-territories.mjs
```

## War simulation

Required top-level fields:

- `id`, `grade`, `topicId`, `periodId`, `baseMapId`
- trilingual `title`, `subtitle`, `schematicDisclaimer`
- `factions[]`: `id`, trilingual `name`, `color`, `ink`
- `territories[]`: `id`, home `faction`, `annexedYear` (`null` for Qin), SVG polygon `d`, label point, trilingual `note`
- `capitals[]`: `id`, `faction`, trilingual `name`, `x`, `y`, label offset, optional `labelEn` offset, trilingual `note`
- `phases[]`: ordered steps

Each phase contains:

- `id`, numeric `year` (BCE as a negative integer), trilingual `yearLabel`
- `fallen`: faction id annexed in that step, or `null` for the opening balance
- trilingual `label`, `summary`, `keyTakeaway`
- `ownership`: map of territory id → controlling faction id at that step
- `arrows[]`: `from`, `to`, `controlPoint` as `[x, y]`, trilingual `label`, optional `labelOffset` `{x, y}`, and optional English `labelOffsetEn` `{x, y}`
- `highlightCapitals[]`: capital ids
- `relatedFigures[]`: ids from the grade `figures.json`
- `relatedComics[]`: ids from the grade `comics.json`

Territory polygons are drawn in the projected space and clipped to `land.d`, so coastal states follow the real shoreline. `video-factory` can read `ownership` to recolour polygons, `arrows` to draw campaign paths, and the trilingual strings for captions. The website uses the same fields for playback, the territory bar, and the info cards.

## Qin unification prototype

The seven verified steps are:

1. Before 230 BCE — seven states still stand.
2. 230 BCE — Han falls; Yingchuan commandery.
3. 228 BCE — Handan falls; Jing Ke’s attempt follows in 227 BCE.
4. 225 BCE — Wang Ben floods Daliang; Wei falls.
5. 223 BCE — Wang Jian takes Shouchun; Chu falls.
6. 222 BCE — Liaodong taken; Yan falls; Dai pacified.
7. 221 BCE — Linzi falls; King Zheng takes the title First Emperor.

Do not invent dates, quotations or extra campaigns in these files.

Verified projected places:

| Place | Coordinates |
| --- | --- |
| 咸陽 Xianyang | 34.34°N, 108.71°E |
| 函谷關 Hangu Pass | 34.63°N, 110.92°E |
| 新鄭 Xinzheng | 34.39°N, 113.74°E |
| 邯鄲 Handan | 36.61°N, 114.49°E |
| 大梁 Daliang | 34.79°N, 114.31°E |
| 壽春 Shouchun | 32.57°N, 116.79°E |
| 薊 Ji | 39.90°N, 116.40°E |
| 臨淄 Linzi | 36.82°N, 118.31°E |
