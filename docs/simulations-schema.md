# Simulation JSON schema

The interactive maps on this site and the later `video-factory` SVG/Manim renderer share the same JSON files. Coordinates live in the projected `960 × 640` space produced by `scripts/build-china-base-map.mjs`. Ancient state borders remain schematic; the coastline, rivers, lakes and mountain ridges use a real Albers projection of Natural Earth data.

## Files

| File | Role |
| --- | --- |
| `src/data/simulations/china-base-map.json` | Reusable projected base map: land fill, coastline, lakes, rivers, terrain, passes, sea labels, north mark, disclaimer. |
| `src/data/s1/simulations/western-zhou-spring-autumn.json` | Western Zhou enfeoffment and Spring and Autumn hegemons, 1046–476 BCE. |
| `src/data/s1/simulations/qin-unification-war.json` | First prototype: Qin’s conquest of the six states, 230–221 BCE. |
| `src/data/s1/simulations/qin-expansion-collapse.json` | Qin expansion, Lingnan and the late-Qin uprisings, 221–206 BCE. |
| `src/data/s1/simulations/chu-han-contention.json` | Chu–Han contention, 206–202 BCE. |
| `src/data/s1/simulations/three-kingdoms-jin.json` | Warlords, Three Kingdoms and Western Jin, 190–280. |
| `src/data/s1/simulations/yongjia-feishui-southern-northern.json` | Yongjia crossing, Feishui and the Northern and Southern Dynasties, 311–589. |
| `src/data/s1/simulations/sui-grand-canal.json` | Sui Grand Canal network, 605–611. |
| `src/data/s1/simulations/an-lushan-rebellion.json` | An Lushan Rebellion and late-Tang fanzhen, 755–907. |
| `scripts/build-china-base-map.mjs` | Deterministic generator. Downloads Natural Earth 1:10m land, coastline, rivers and lakes into `scripts/.cache/natural-earth/` and writes the base map. |
| `scripts/project-qin-territories.mjs` | Projects the seven Warring States polygons, capitals and campaign arrows into the same coordinate space. |
| `scripts/project-s1-batch1-simulations.mjs` | Projects the Batch 1 S1 simulations, including verified city and battlefield lat/lon. |
| `scripts/project-s1-batch2-simulations.mjs` | Projects the Batch 2 S1 simulations, including verified city and canal-node lat/lon. |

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
node scripts/project-s1-batch1-simulations.mjs
node scripts/project-s1-batch2-simulations.mjs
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

## Batch 1 S1 simulations

Verified projected places for the later S1 maps use the same Albers fit.

Chu–Han contention (`han-politics-exchange`): 咸陽／長安 34.34°N, 108.71°E; 漢中 33.07°N, 107.02°E; 彭城 34.26°N, 117.18°E; 滎陽 34.79°N, 113.38°E; 井陘 38.03°N, 114.14°E; 垓下 33.32°N, 117.56°E.

Three Kingdoms to Western Jin (`wei-jin-division`): 洛陽 34.62°N, 112.45°E; 許昌 34.04°N, 113.85°E; 官渡 34.72°N, 114.01°E; 鄴城 36.26°N, 114.51°E; 赤壁 29.87°N, 113.62°E; 成都 30.67°N, 104.07°E; 建業 32.06°N, 118.79°E.

An Lushan Rebellion (`an-lushan-tang-decline`): 范陽 39.90°N, 116.40°E; 洛陽 34.62°N, 112.45°E; 潼關 34.55°N, 110.24°E; 長安 34.26°N, 108.94°E; 成都 30.67°N, 104.07°E; 睢陽 34.39°N, 115.65°E; 靈武 38.10°N, 106.33°E; 蔡州 33.00°N, 114.36°E.

## Batch 2 S1 simulations

Western Zhou and Spring and Autumn (`western-zhou-feudal`): 鎬京 34.26°N, 108.94°E; 牧野 35.30°N, 113.90°E; 朝歌 35.61°N, 114.20°E; 洛邑 34.62°N, 112.45°E; 曲阜 35.60°N, 116.99°E; 臨淄 36.82°N, 118.31°E; 薊 39.90°N, 116.40°E; 郢 30.35°N, 112.19°E; 姑蘇 31.30°N, 120.62°E; 會稽 30.00°N, 120.58°E.

Qin expansion and collapse (`qin-unification`): 咸陽 34.34°N, 108.71°E; 九原 40.66°N, 109.84°E; 大澤鄉 33.54°N, 117.07°E; 鉅鹿 37.22°N, 115.03°E; 武關 33.28°N, 110.62°E. 靈渠 25.61°N, 110.67°E and 番禺 23.13°N, 113.26°E fall south of the 960×640 crop, so the map marks the in-frame Xiang / Dongting corridor at 岳陽 29.37°N, 113.13°E.

Yongjia, Feishui and the Northern and Southern Dynasties (`north-politics-jiangnan`): 洛陽 34.62°N, 112.45°E; 長安 34.26°N, 108.94°E; 建康 32.06°N, 118.79°E; 壽陽 32.57°N, 116.79°E; 平城 40.08°N, 113.30°E; 鄴城 36.26°N, 114.51°E.

Sui Grand Canal (`sui-grand-canal`): 洛陽 34.62°N, 112.45°E; 長安 34.26°N, 108.94°E; 板渚 34.86°N, 113.38°E; 楚州 33.50°N, 119.14°E; 江都 32.39°N, 119.41°E; 京口 32.20°N, 119.45°E; 餘杭 30.27°N, 120.15°E; 涿郡 39.90°N, 116.40°E. Canal phases use `kind: "canal"` arrows.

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
