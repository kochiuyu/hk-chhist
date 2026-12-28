# Simulation JSON schema

The interactive maps on this site and the later `video-factory` SVG/Manim renderer share the same JSON files. Keep coordinates in the schematic `960 × 640` space. Do not treat the drawings as modern GPS borders.

## Files

| File | Role |
| --- | --- |
| `src/data/simulations/china-base-map.json` | Reusable schematic base map: coastline, rivers, terrain, passes, north mark, disclaimer. |
| `src/data/s1/simulations/qin-unification-war.json` | First prototype: Qin’s conquest of the six states, 230–221 BCE. |

Later S1/S2/S3 simulations should add another file under `src/data/s1/simulations/` (or the matching grade folder) and register it in `src/lib/simulations.ts`.

## Base map (`china-base-map.json`)

- `id`: map key, currently `china-warring-states`.
- `viewBox`: always `"0 0 960 640"`.
- `schematic`: `true`.
- `disclaimer` / `badge`: trilingual `zh-HK`, `zh-CN`, `en`. The badge text is `歷史示意圖` / `Schematic Historical Map`.
- `land.d`: simplified coastline path.
- `rivers[]`: `id`, trilingual `name`, SVG path `d`, label point. The Qin prototype uses the Yellow River, Yangtze, Huai and Wei.
- `terrain[]` and `passes[]`: optional study accents such as Qinling, Taihang and Hangu Pass.
- `north`: compass mark.

## War simulation

Required top-level fields:

- `id`, `grade`, `topicId`, `periodId`, `baseMapId`
- trilingual `title`, `subtitle`, `schematicDisclaimer`
- `factions[]`: `id`, trilingual `name`, `color`, `ink`
- `territories[]`: `id`, home `faction`, `annexedYear` (`null` for Qin), SVG polygon `d`, label point, trilingual `note`
- `capitals[]`: `id`, `faction`, trilingual `name`, `x`, `y`, label offset, trilingual `note`
- `phases[]`: ordered steps

Each phase contains:

- `id`, numeric `year` (BCE as a negative integer), trilingual `yearLabel`
- `fallen`: faction id annexed in that step, or `null` for the opening balance
- trilingual `label`, `summary`, `keyTakeaway`
- `ownership`: map of territory id → controlling faction id at that step
- `arrows[]`: `from`, `to`, `controlPoint` as `[x, y]`, plus trilingual `label`
- `highlightCapitals[]`: capital ids
- `relatedFigures[]`: ids from the grade `figures.json`
- `relatedComics[]`: ids from the grade `comics.json`

`video-factory` can read `ownership` to recolour polygons, `arrows` to draw campaign paths, and the trilingual strings for captions. The website uses the same fields for playback, the territory bar, and the info cards.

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
