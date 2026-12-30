# Simulation JSON schema

The interactive maps on this site and the later `video-factory` SVG/Manim renderer share the same JSON files. Coordinates live in the projected `960 × 640` space produced by `scripts/build-china-base-map.mjs`. Ancient state borders are schematic. Coastlines, rivers, lakes and mountain ridges use an Albers projection of Natural Earth data.

## Files

| File | Role |
| --- | --- |
| `src/data/simulations/china-base-map.json` | Reusable projected base map for China-theatre simulations with land fill, coastline, lakes, rivers, terrain, passes, sea labels, north mark, disclaimer. |
| `src/data/simulations/eurasia-silk-road-base-map.json` | Wider Eurasia and maritime Asia Albers map for the Han Silk Road and Tang land-and-sea simulations. |
| `src/data/simulations/middle-yangtze-huai-base-map.json` | Zoomed Middle Yangtze–Huai Albers map for the Chibi / Feishui tactical comparison. |
| `src/data/simulations/pearl-river-estuary-base-map.json` | Zoomed Pearl River estuary Albers map for Tang Guangzhou and the Tuen Mun garrison. |
| `src/data/s1/simulations/neolithic-xia-shang-zhou.json` | Neolithic cultures and Xia, Shang and Western Zhou, as far as the origin lesson supports. Hongshan is marked in the northeast without a Niuheliang pin. |
| `src/data/s1/simulations/western-zhou-spring-autumn.json` | Western Zhou enfeoffment and Spring and Autumn hegemons, 1046–476 BCE. |
| `src/data/s1/simulations/qin-unification-war.json` | First prototype: Qin’s conquest of the six states, 230–221 BCE. |
| `src/data/s1/simulations/qin-expansion-collapse.json` | Qin expansion, Lingnan and the late-Qin uprisings, 221–206 BCE. |
| `src/data/s1/simulations/chu-han-contention.json` | Chu–Han contention, 206–202 BCE. |
| `src/data/s1/simulations/three-kingdoms-jin.json` | Warlords, Three Kingdoms and Western Jin, 190–280. |
| `src/data/s1/simulations/yongjia-feishui-southern-northern.json` | Yongjia crossing, Feishui and the Northern and Southern Dynasties, 311–589. |
| `src/data/s1/simulations/north-south-migration-jiangnan.json` | Five Hu inward migration, the southern crossing, Xiaowen’s move to Luoyang, and Jiangnan nodes. |
| `src/data/s1/simulations/sui-founding-conquest-chen.json` | Sui founding and the conquest of Chen, 577–589. Crossing arrows are schematic. |
| `src/data/s1/simulations/sui-grand-canal.json` | Sui Grand Canal network, 605–611. |
| `src/data/s1/simulations/han-xiongnu-silk-road.json` | Han–Xiongnu wars and the overland Silk Road, 138 BCE–97 CE. |
| `src/data/s1/simulations/zhangqian-banchao-missions.json` | Zhang Qian’s two missions, the 60 BCE Protectorate, Ban Chao’s return and Gan Ying’s journey to Tiaozhi, 138 BCE–97 CE. |
| `scripts/project-s1-zhangqian-banchao.mjs` | Projects the Zhang Qian and Ban Chao mission atlas onto the Silk Road overland map. |
| `src/data/s1/simulations/chibi-feishui-tactical.json` | Red Cliffs and Feishui compared on the Middle Yangtze–Huai theatre, 208 / 383. |
| `src/data/s1/simulations/tang-empire-maritime-routes.json` | Tang land and sea routes, including Guangzhou and Tuen Mun, 618–755. |
| `src/data/s1/simulations/tang-cultural-diplomacy-map.json` | Tang cultural exchange: Xuanzang, Princess Wencheng, Jianzhen and Japanese missions. |
| `src/data/s1/simulations/tang-guangzhou-tuen-mun.json` | Tang Guangzhou and the Tuen Mun garrison on the Pearl River estuary. Sea and river routes are schematic. |
| `src/data/s1/simulations/an-lushan-rebellion.json` | An Lushan Rebellion and late-Tang fanzhen, 755–907. |
| `scripts/build-china-base-map.mjs` | Deterministic generator. Downloads Natural Earth 1:10m land, coastline, rivers and lakes into `scripts/.cache/natural-earth/` and writes the China base map. |
| `scripts/build-s1-batch3-base-maps.mjs` | Same Natural Earth Albers pipeline for the Eurasia Silk Road and Middle Yangtze–Huai base maps. |
| `scripts/build-s1-batch-h-base-map.mjs` | Same Natural Earth Albers pipeline for the Pearl River estuary base map. |
| `scripts/project-qin-territories.mjs` | Projects the seven Warring States polygons, capitals and campaign arrows into the same coordinate space. |
| `scripts/project-s1-batch1-simulations.mjs` | Projects the Batch 1 S1 simulations, including verified city and battlefield lat/lon. |
| `scripts/project-s1-batch2-simulations.mjs` | Projects the Batch 2 S1 simulations, including verified city and canal-node lat/lon. |
| `scripts/project-s1-batch3-simulations.mjs` | Projects the Batch 3 S1 simulations onto the Eurasia or Middle Yangtze–Huai maps. |
| `scripts/project-s1-batch-e-simulations.mjs` | Projects the Batch E S1 simulations onto the China or Eurasia maps. |
| `scripts/project-s1-batch-h-simulations.mjs` | Projects the Batch H S1 simulations onto the China or Pearl River estuary maps. |
| `src/data/s1/simulations/warring-states-annexation-shift.json` | Spring and Autumn hegemony to Warring States annexation, 632–260 BCE. |
| `src/data/s1/simulations/wei-jin-grotto-transmission.json` | Buddhist cave-temple art moving east from Gandhara to Dunhuang, Yungang and Longmen (4th–6th centuries). |
| `src/data/s1/simulations/tang-founding-unification-frontier.json` | Li Yuan’s founding of Tang, Hulao, Yangzi pacification, Zhenguan frontiers and Kaiyuan era, 617–741. |
| `scripts/project-s1-batch-l-simulations.mjs` | Projects the Batch L S1 simulations onto the China or Silk Road overland maps. |
| `src/data/s2/simulations/five-dynasties-song-unification.json` | S2 Song–Yuan: Five Dynasties, Ten Kingdoms and Northern Song unification, 907–979. |
| `src/data/s2/simulations/song-liao-jin-mongol.json` | S2 Song–Yuan: Song vs. Liao, Western Xia, Jin and Mongols, 1005–1276. |
| `src/data/s2/simulations/mongol-yuan-eurasia.json` | S2 Song–Yuan: Mongol rise, Yuan unification, postal relays and technologies moving west (1206–14th c.). |
| `scripts/project-s2-batch1-simulations.mjs` | Projects the S2 Unit 1 (Song–Yuan) simulations onto the China or Eurasia Silk Road maps. |
| `src/data/s2/simulations/ming-founding-beijing.json` | S2 Ming: Red Turbans, Zhu Yuanzhang’s unification from Yingtian and the 1421 move to Beijing (1351–1421). |
| `src/data/s2/simulations/zheng-he-ming-frontiers.json` | S2 Ming: Zheng He’s seven voyages, Great Wall Nine Garrisons, Matteo Ricci, Liaoxiang and 1644 (1405–1644). |
| `src/data/s2/simulations/qing-multiethnic-consolidation.json` | S2 Qing: Qing entry, 1661–69 Coastal Evacuation/Return, Three Feudatories, Taiwan, Tibet, Xinjiang and 1796 White Lotus (1644–1796). |
| `src/data/s2/simulations/opium-wars-hong-kong-treaties.json` | S2 Qing: Humen opium destruction and Hong Kong’s three treaties (1842/1860 cessions vs. 1898 99-year lease) on the Pearl River estuary map. |
| `src/data/s2/simulations/late-qing-reforms-network.json` | S2 Qing: Self-Strengthening, 1898 Hundred Days’ Reform, 1901–11 New Policies and the 1911 Wuchang Uprising (1861–1912). |
| `scripts/project-s2-batch2-simulations.mjs` | Projects the S2 Units 2 & 3 (Ming & Qing) simulations onto the China, Eurasia Silk Road, or Pearl River estuary maps. |
| `src/data/s3/simulations/xinhai-may-fourth.json` | S3 ROC: Hong Kong/Tokyo revolutionary networks, 1911 Wuchang, warlord cliques, May Fourth and New Culture (1894–1920s). |
| `src/data/s3/simulations/kmt-cpc-long-march.json` | S3 ROC: First United Front, 1922/1925 HK strikes, 1927 split, Long March and Xi’an Incident (1922–1937). |
| `src/data/s3/simulations/anti-japanese-war-front.json` | S3 ROC: Sept 18, July 7, protracted war, occupied Hong Kong and 1945 liberation (1931–1945). |
| `src/data/s3/simulations/civil-war-cross-strait.json` | S3 ROC: Chongqing talks, Three Campaigns, 1949 PRC founding, Taipei move and HK inflow (1945–1949). |
| `src/data/s3/simulations/prc-founding-diplomacy-hk.json` | S3 PRC: Land reform, First Five-Year Plan, Dongjiang water, Sino-Soviet split, UN 2758 and 1972 openings (1949–1978). |
| `src/data/s3/simulations/reform-opening-prd-hk.json` | S3 PRC: 1978 reform, SEZs, “Front Shop, Back Factory”, 1984/1990/1997 HK milestones, WTO and 2018 HZMB on the Pearl River estuary map. |
| `scripts/project-s3-simulations.mjs` | Projects all 6 S3 Modern History simulations onto the Eurasia Silk Road or Pearl River estuary maps. |
| `src/data/s4/simulations/s4-enfeoffment-to-commanderies.json` | S4 Unit 1 (`a1`–`a3`): Zhou enfeoffments, Shang Yang reforms, Qin commanderies and Han Wu fiscal costs. |
| `src/data/s4/simulations/s4-wei-jin-north-south-shift.json` | S4 Unit 2 (`a4`–`a6`): Han courts, 189 CE crisis, Northern Wei relocation and Southern elites. |
| `src/data/s4/simulations/s4-sui-tang-prosperity-rebellion.json` | S4 Unit 3 (`a7`–`a8`): Kaihuang, Zhenguan, Kaiyuan, 757 Suiyang and Jiang-Huai survival. |
| `src/data/s4/simulations/s4-song-yuan-ming-qing-centralization.json` | S4 Unit 4 (`a9`–`a11`): Song–Yuan central power, Ming–Qing decrees and Qing multiethnic governance. |
| `scripts/project-s4-simulations.mjs` | Projects all 4 S4 HKDSE simulations onto `china-warring-states` or `eurasia-silk-road`. |
| `src/data/s5/simulations/s5-treaty-ports-reforms-1911.json` | S5 Unit 1 (`b1`–`b3`): 1842–1901 treaties, self-strengthening/New Policies and 1911 Sichuan–Wuchang crisis. |
| `src/data/s5/simulations/s5-republic-frontiers-war-transition.json` | S5 Unit 2 (`b4`–`b8`): Dual centres, Mongolia/Tibet divergence, United Fronts, wartime depth and civil war. |
| `src/data/s5/simulations/s5-prc-economy-hk-diplomacy.json` | S5 Unit 3 (`b9`–`b13`): 1st FYP/GLF, CR, contracting/SEZs, HK/Macao handovers and 1971–79 diplomacy. |
| `scripts/project-s5-simulations.mjs` | Projects all 3 S5 HKDSE simulations onto `china-warring-states` or `eurasia-silk-road`. |
| `src/data/s6/simulations/s6-20c-traditional-culture.json` | S6 Unit 1 (`c1`–`c3`): Guocui, New Youth, vernacular scholarship, Four Olds, New Asia 1958 & 1980s debates. |
| `src/data/s6/simulations/s6-three-river-basins-capitals.json` | S6 Unit 2 (`c4`–`c6`): Yellow/Chang'an/Sanmenxia, Yangzi polders/Lin'an, Pearl hongs and Hanyang freight. |
| `src/data/s6/simulations/s6-intellectuals-and-times.json` | S6 Unit 3 (`c7`–`c11`): Confucius, Sima Qian, Wang Anshi, Ho Kai (HK) and Liang Qichao. |
| `src/data/s6/simulations/s6-land-military-exam-systems.json` | S6 Unit 4 (`c12`–`c14`): Equal-field/Two-Tax, Fubing/Weisuo/Qi Jiguang and 1397 exam quotas. |
| `src/data/s6/simulations/s6-religions-cultural-exchange.json` | S6 Unit 5 (`c15`–`c18`): Daoism, Buddhism, Song–Yuan Islam and Jesuit science vs. 1724 Rites clash. |
| `src/data/s6/simulations/s6-womens-status-change.json` | S6 Unit 6 (`c19`–`c21`): Norms/genealogy bias, 1907 schools/1912 suffrage, 1950 Marriage Law & fertility/work. |
| `scripts/project-s6-simulations.mjs` | Projects all 6 S6 HKDSE elective simulations onto `eurasia-silk-road` or `china-warring-states`. |

## Routes and lesson embeds

Add a file under `src/data/<grade>/simulations/` and register it in `warSimulations` in `src/lib/simulations.ts`. The array sets the browsing order. Each simulation page loads one map. The first uses `/simulations/` and the others use `/simulations/<id>/`. Build links with `localeHref(locale, simulationPath(id), base)` and append `#sim-<id>`. Old hub bookmarks with this fragment redirect to the selected map when JavaScript is enabled.

`TopicPage.astro` (S1–S3) and `CoursePage.astro` (S4–S6) embed the same `WarSimulation` player. Set `topicId` for the primary lesson and `alsoTopicIds` for other lessons that should embed it. [Place the simulation](lesson-media.md) at a passage in each linked lesson. A step link uses a **one-based** `step` query and the matching map fragment, including on pages with several players. For example, [step 2 on the map page](https://kochiuyu.github.io/hk-chhist/en/simulations/an-lushan-rebellion/?step=2#sim-an-lushan-rebellion) opens the same stage as [step 2 in the lesson](https://kochiuyu.github.io/hk-chhist/en/s1/sui-tang/an-lushan-tang-decline/?step=2#sim-an-lushan-rebellion).

## Map comparison challenges

Add one entry per simulation ID in `src/data/<grade>/simulation-challenges.json`. See the [S1 examples](../src/data/s1/simulation-challenges.json).

- `from` and `to` are **zero-based** indices into `phases`, with `0 <= from < to < phases.length`. Choose a revealing contrast. Check the pair again if steps change order.
- `question`, `evidence` and `explanation` each require `zh-HK`, `zh-CN` and `en`. Ask a distinct question about both maps. Give two visible observations in `evidence` (2 marks), then explain the inference, historical context or limits in `explanation` (2 marks).
- Use **Compare maps** to verify that each observation is visible at the same scale in the player. `SimulationChallenge.astro` supplies the question and self-marking controls. Distinguish schematic arrows from documented itineraries. For thematic comparisons, avoid assuming a chronological sequence.

Run `npm run check` to validate the pair and translations. After `npm run build`, run `npm run check:dist` and `npm run check:simulations` to check routes and playback.

## Base map (`china-base-map.json`)

- `id`: map key. Existing China-theatre simulations use `china-warring-states`. Batch 3 adds `eurasia-silk-road` and `middle-yangtze-huai`. Batch H adds `pearl-river-estuary`. A simulation JSON selects its map with `baseMapId`; if the field is omitted, the site defaults to `china-warring-states`.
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
node scripts/build-s1-batch3-base-maps.mjs
node scripts/project-s1-batch3-simulations.mjs
node scripts/project-s1-zhangqian-banchao.mjs
node scripts/project-s1-batch-e-simulations.mjs
node scripts/build-s1-batch-h-base-map.mjs
node scripts/project-s1-batch-h-simulations.mjs
node scripts/project-s1-batch-l-simulations.mjs
node scripts/project-s2-batch1-simulations.mjs
node scripts/project-s2-batch2-simulations.mjs
```

## War simulation

Required top-level fields:

- `id`, `grade`, `topicId`, `periodId`, `baseMapId`
- trilingual `title`, `subtitle`, `schematicDisclaimer`
- `factions[]`: `id`, trilingual `name`, `color`, `ink`
- `territories[]`: `id`, home `faction`, `annexedYear` (`null` for Qin), SVG polygon `d`, label point, trilingual `note`
- `capitals[]`: `id`, `faction`, trilingual `name`, `x`, `y`, label offset, optional `labelEn` offset, trilingual `note`
- `phases[]`: ordered steps

Optional top-level field: `terrainLabelOffsets?: Record<string, { dx?: number; dy?: number }>` nudges specific base-map terrain labels without modifying the shared base map.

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

## Batch 3 S1 simulations

Han–Xiongnu and the Silk Road (`han-politics-exchange`, `eurasia-silk-road`): 長安 34.26°N, 108.94°E; 敦煌／玉門關 40.14°N, 94.66°E; 樓蘭 40.52°N, 89.91°E; 龜茲 41.72°N, 82.96°E; 疏勒 39.47°N, 75.99°E; 大宛 40.38°N, 71.78°E; 大月氏 36.76°N, 66.90°E; 安息方向 35.69°N, 51.39°E.

Tang land and sea routes (`tang-open-society`, `eurasia-silk-road`): 長安 34.26°N, 108.94°E; 敦煌 40.14°N, 94.66°E; 邏些／拉薩 29.65°N, 91.17°E; 那爛陀 25.14°N, 85.44°E; 揚州 32.39°N, 119.41°E; 奈良 34.69°N, 135.80°E; 廣州 23.13°N, 113.26°E; 屯門 22.39°N, 113.97°E. 室利佛逝中心巨港在 5°N 以南，圖上以馬六甲海峽北口 5.65°N, 100.49°E 標示海路。

Chibi and Feishui (`wei-jin-division`, `middle-yangtze-huai`): 江陵 30.35°N, 112.19°E; 烏林 29.88°N, 113.57°E; 赤壁 29.87°N, 113.62°E; 夏口 30.59°N, 114.30°E; 建業／建康 32.06°N, 118.79°E; 壽陽 32.57°N, 116.79°E; 洛澗 32.65°N, 117.13°E; 八公山 32.63°N, 116.99°E.

## Batch E S1 simulations

Neolithic cultures through Western Zhou (`origin-of-chinese-ethnicities`): 半坡 34.27°N, 109.05°E; 城子崖 36.73°N, 117.35°E; 良渚 30.39°N, 119.99°E; 河姆渡 29.96°N, 121.35°E; 二里頭 34.69°N, 112.69°E; 鄭州 34.75°N, 113.68°E; 殷墟 36.12°N, 114.32°E; 鎬京 34.26°N, 108.94°E; 牧野 35.30°N, 113.90°E; 洛邑 34.62°N, 112.45°E. 牛河梁 41.33°N, 119.51°E falls above the 960×640 crop, so the Hongshan northeast is marked without a site pin.

North–south migration and Jiangnan (`north-politics-jiangnan`): 平城 40.08°N, 113.30°E; 洛陽 34.62°N, 112.45°E; 長安 34.26°N, 108.94°E; 建康 32.06°N, 118.79°E; 京口 32.20°N, 119.45°E; 吳／蘇州 31.30°N, 120.62°E; 會稽 30.00°N, 120.58°E. Five Hu routes are schematic.

Tang cultural diplomacy (`tang-open-society`, `eurasia-silk-road`): 長安 34.26°N, 108.94°E; 敦煌 40.14°N, 94.66°E; 高昌 42.85°N, 89.53°E; 那爛陀 25.14°N, 85.44°E; 邏些／拉薩 29.65°N, 91.17°E; 揚州 32.39°N, 119.41°E; 奈良 34.69°N, 135.80°E. Xuanzang, Wencheng, 遣唐使 and Jianzhen routes are schematic.

## Batch H S1 simulations

Sui founding and the conquest of Chen (`sui-kaihuang`): 大興 34.26°N, 108.94°E; 建康 32.06°N, 118.79°E. Crossing arrows show relative upstream, middle and downstream directions only.

Tang Guangzhou and Tuen Mun (`tang-open-society`, `pearl-river-estuary`): 廣州 23.13°N, 113.26°E; 屯門 22.39°N, 113.97°E; 今香港 22.28°N, 114.17°E. The continental Tang map names Guangzhou and Tuen Mun with pins about 12 pixels apart, so this estuary map shows why the garrison stood near the river mouth. Sea and river routes are schematic. The lesson does not date the garrison, so phases use 唐代.

## Batch L S1 simulations

From hegemony to annexation (`spring-autumn-warring-states`): 咸陽 34.34°N, 108.71°E; 新田 35.62°N, 111.35°E; 城濮 35.72°N, 115.46°E; 邯鄲 36.61°N, 114.49°E; 大梁 34.79°N, 114.31°E; 新鄭 34.39°N, 113.74°E; 長平 35.80°N, 112.92°E; 臨淄 36.82°N, 118.31°E; 郢 30.35°N, 112.19°E; 薊 39.90°N, 116.40°E.

Cave-temple art moving east (`wei-jin-culture`, `silk-road-overland`): 犍陀羅 33.75°N, 72.83°E; 龜茲 41.72°N, 82.96°E; 敦煌 40.04°N, 94.80°E; 炳靈寺 35.81°N, 103.05°E; 麥積山 34.35°N, 106.00°E; 長安 34.26°N, 108.94°E; 雲岡 40.11°N, 113.13°E; 龍門 34.55°N, 112.47°E.

Founding Tang and Zhenguan frontiers (`tang-founding-prosperity`): 太原 37.87°N, 112.55°E; 長安 34.26°N, 108.94°E; 洛陽 34.62°N, 112.45°E; 虎牢 34.84°N, 113.21°E; 江都 32.39°N, 119.41°E; 江陵 30.35°N, 112.19°E; 丹陽 32.00°N, 119.57°E; 馬邑方向 39.33°N, 112.43°E.

## Batch 1 S2 simulations

Five Dynasties, Ten Kingdoms and Song unification (`five-dynasties-song-unification`): 汴京 34.79°N, 114.31°E; 洛陽 34.62°N, 112.45°E; 太原 37.87°N, 112.55°E; 幽州 39.90°N, 116.40°E; 成都 30.67°N, 104.07°E; 江陵 30.35°N, 112.19°E; 金陵 32.06°N, 118.79°E; 杭州 30.27°N, 120.15°E; 陳橋 34.96°N, 114.44°E.

Song, Liao, Western Xia, Jin and Mongols (`song-politics-economy`): 幽州／燕京 39.90°N, 116.40°E; 興慶 38.47°N, 106.27°E; 澶淵 35.76°N, 115.03°E; 汴京 34.79°N, 114.31°E; 襄陽 32.01°N, 112.14°E; 臨安 30.27°N, 120.15°E.

Mongol rise, Yuan unification and Eurasian exchange (`yuan-governance`, `eurasia-silk-road`): 和林 47.21°N, 102.85°E; 撒馬爾罕 39.65°N, 66.96°E; 興慶 38.47°N, 106.27°E; 大都 39.90°N, 116.40°E; 拉薩 29.65°N, 91.17°E; 臨安 30.27°N, 120.15°E; 泉州 24.87°N, 118.67°E; 崖山 22.18°N, 113.07°E.

## Batch 2 S2 simulations

Red Turbans, Ming founding and the move to Beijing (`ming-autocracy`): 大都／北京 39.90°N, 116.40°E; 山海關 40.01°N, 119.75°E; 汴梁 34.79°N, 114.31°E; 武昌 30.59°N, 114.30°E; 應天 32.06°N, 118.79°E; 平江 31.30°N, 120.62°E.

Zheng He’s voyages, Ming frontiers and late-Ming crises (`ming-rise-fall`, `eurasia-silk-road`): 南京 32.06°N, 118.79°E; 北京 39.90°N, 116.40°E; 嘉峪關 39.80°N, 98.22°E; 占城 15.88°N, 108.33°E; 馬六甲方向 5.65°N, 100.49°E; 古里 11.26°N, 75.78°E; 阿拉伯半島 23.61°N, 58.54°E; 陝北 36.60°N, 109.49°E; 遼東方向 41.80°N, 123.43°E.

Early Qing unification, coastal evacuation and multi-ethnic frontiers (`qing-multiethnic`, `eurasia-silk-road`): 盛京 41.80°N, 123.43°E; 北京 39.90°N, 116.40°E; 東北邊界 47.00°N, 125.00°E; 新安／香港 22.30°N, 114.17°E; 台灣／澎湖 23.00°N, 120.20°E; 雲南 25.04°N, 102.71°E; 拉薩 29.65°N, 91.17°E; 伊犁 43.92°N, 81.33°E.

Humen opium destruction and Hong Kong’s three treaties (`qing-external-internal`, `pearl-river-estuary`): 廣州 23.13°N, 113.26°E; 虎門 22.74°N, 113.66°E; 深圳河／新界 22.52°N, 114.12°E; 九龍南部 22.33°N, 114.17°E; 香港島 22.28°N, 114.17°E.

Late Qing Self-Strengthening, reforms and the 1911 turning point (`late-qing-reforms`): 北京 39.90°N, 116.40°E; 天津／開平 38.98°N, 117.71°E; 威海衛 37.51°N, 122.12°E; 南京 32.06°N, 118.79°E; 上海 31.23°N, 121.47°E; 武昌 30.59°N, 114.30°E. Foochow Arsenal (福州船政局) falls south of the `china-base-map.json` crop.

## S3 simulations

The 1911 Revolution, Warlords and May Fourth (`xinhai-early-republic`, `eurasia-silk-road`): 香港 22.28°N, 114.17°E; 東京 35.68°N, 139.69°E; 武昌 30.59°N, 114.30°E; 南京 32.06°N, 118.79°E; 北京 39.90°N, 116.40°E; 山東青島 36.07°N, 120.38°E; 上海 31.23°N, 121.47°E.

KMT–CPC Relations, HK Strike and the Long March (`kmt-cpc-relations`, `eurasia-silk-road`): 廣州 23.13°N, 113.26°E; 香港 22.28°N, 114.17°E; 上海 31.23°N, 121.47°E; 瑞金 25.89°N, 116.03°E; 延安／陝北 36.60°N, 109.49°E; 西安 34.26°N, 108.94°E; 北京 39.90°N, 116.40°E (長征路徑經遵義 27.73°N, 106.93°E).

The Anti-Japanese War and Wartime Hong Kong (`anti-japanese-war`, `eurasia-silk-road`): 瀋陽 41.80°N, 123.43°E; 北平／盧溝橋 39.90°N, 116.40°E; 南京 32.06°N, 118.79°E; 重慶 29.56°N, 106.55°E; 延安 36.60°N, 109.49°E; 香港 22.28°N, 114.17°E; 台灣 25.03°N, 121.56°E; 東京 35.68°N, 139.69°E.

The Chinese Civil War and Cross-Strait Division (`civil-war`, `eurasia-silk-road`): 重慶 29.56°N, 106.55°E; 瀋陽 41.80°N, 123.43°E; 北平／北京 39.90°N, 116.40°E; 徐州周邊 34.70°N, 117.80°E; 南京 32.06°N, 118.79°E; 香港 22.28°N, 114.17°E; 台北 25.03°N, 121.56°E.

PRC Founding, Diplomacy and Hong Kong Links (`prc-to-1978`, `eurasia-silk-road`): 北京 39.90°N, 116.40°E; 大慶方向 46.59°N, 125.10°E; 朝鮮半島 39.04°N, 125.76°E; 邊境衝突區 46.49°N, 133.85°E; 東京 35.68°N, 139.69°E; 香港 22.28°N, 114.17°E; 亞非外交方向 28.61°N, 77.21°E.

Reform & Opening, the PRD and Hong Kong’s Handover (`reform-opening`, `pearl-river-estuary`): 廣州 23.13°N, 113.26°E; 東莞 23.02°N, 113.75°E; 深圳 22.54°N, 114.06°E; 珠海 22.27°N, 113.57°E; 香港 22.28°N, 114.17°E. Shantou and Xiamen SEZs lie east of the `pearl-river-estuary` crop.

## S4 HKDSE simulations (`AllGradeId` + `alsoTopicIds`)

- `s4-enfeoffment-to-commanderies` (`a1`, also `a2`, `a3`; `china-warring-states`): 鎬京／長安 34.26°N, 108.94°E; 咸陽 34.33°N, 108.71°E; 洛邑 34.62°N, 112.45°E; 魯曲阜 35.60°N, 116.99°E; 齊臨淄 36.82°N, 118.30°E; 燕薊城 39.90°N, 116.40°E; 趙邯鄲 36.61°N, 114.49°E; 蘭州／河西方向 36.06°N, 103.83°E.
- `s4-wei-jin-north-south-shift` (`a5`, also `a4`, `a6`; `china-warring-states`): 長安 34.26°N, 108.94°E; 洛陽 34.62°N, 112.45°E; 平城 40.08°N, 113.30°E; 晉陽方向 37.87°N, 112.55°E; 建康 32.06°N, 118.79°E; 荊州軍鎮 30.33°N, 112.24°E; 成都 30.67°N, 104.07°E.
- `s4-sui-tang-prosperity-rebellion` (`a7`, also `a8`; `china-warring-states`): 長安 34.26°N, 108.94°E; 洛陽 34.62°N, 112.45°E; 范陽 39.90°N, 116.40°E; 太原 37.87°N, 112.55°E; 睢陽 34.41°N, 115.65°E; 揚州／江淮 32.39°N, 119.41°E; 成都 30.67°N, 104.07°E.
- `s4-song-yuan-ming-qing-centralization` (`a9`, also `a10`, `a11`; `eurasia-silk-road`): 大都／北京 39.90°N, 116.40°E; 盛京 41.80°N, 123.43°E; 南京 32.06°N, 118.79°E; 臨安／劉家港方向 30.27°N, 120.15°E; 雲貴改流 25.04°N, 102.71°E; 拉薩 29.65°N, 91.17°E; 伊犁 43.92°N, 81.33°E; 台灣 23.00°N, 120.20°E.

## S5 HKDSE simulations (`AllGradeId` + `alsoTopicIds`)

- `s5-treaty-ports-reforms-1911` (`b1`, also `b2`, `b3`; `china-warring-states`): 北京 39.90°N, 116.40°E; 天津／開平 39.13°N, 117.20°E; 威海／北洋 37.51°N, 122.12°E; 上海／江南局 31.23°N, 121.47°E; 寧波 29.87°N, 121.55°E; 南京 32.06°N, 118.79°E; 武昌 30.55°N, 114.30°E; 成都 30.67°N, 104.07°E.
- `s5-republic-frontiers-war-transition` (`b5`, also `b4`, `b6`, `b7`, `b8`; `eurasia-silk-road`): 北京／北平 39.90°N, 116.40°E; 廣州／黃埔 23.13°N, 113.26°E; 庫倫 47.92°N, 106.91°E; 恰克圖 50.35°N, 106.45°E; 拉薩 29.65°N, 91.17°E; 西姆拉方向 31.10°N, 77.17°E; 延安 36.59°N, 109.49°E; 南京 32.06°N, 118.79°E; 瀋陽 41.80°N, 123.43°E; 重慶 29.56°N, 106.55°E; 昆明／聯大 25.04°N, 102.71°E.
- `s5-prc-economy-hk-diplomacy` (`b11`, also `b9`, `b10`, `b12`, `b13`; `eurasia-silk-road`): 北京 39.90°N, 116.40°E; 瀋陽／鞍山方向 41.80°N, 123.43°E; 大慶 46.59°N, 125.10°E; 上海 31.23°N, 121.47°E; 安徽包產 31.86°N, 117.28°E; 深圳／港澳 22.32°N, 114.17°E; 台北 25.03°N, 121.56°E; 中蘇邊境 43.24°N, 76.89°E.

## S6 HKDSE elective simulations (`AllGradeId` + `alsoTopicIds`)

- `s6-20c-traditional-culture` (`c1`, also `c2`, `c3`; `eurasia-silk-road`): 北京 39.90°N, 116.40°E; 上海 31.23°N, 121.47°E; 香港新亞 22.32°N, 114.17°E; 台北 25.03°N, 121.56°E; 東京 35.69°N, 139.69°E.
- `s6-three-river-basins-capitals` (`c4`, also `c5`, `c6`; `eurasia-silk-road`): 長安 34.26°N, 108.94°E; 洛陽／三門 34.62°N, 112.45°E; 揚州 32.39°N, 119.41°E; 臨安 30.27°N, 120.15°E; 漢陽鐵廠 30.55°N, 114.30°E; 廣州／黃埔 23.13°N, 113.26°E.
- `s6-intellectuals-and-times` (`c7`, also `c8`, `c9`, `c10`, `c11`; `eurasia-silk-road`): 魯曲阜 35.60°N, 116.99°E; 長安 34.26°N, 108.94°E; 開封 34.80°N, 114.35°E; 香港 22.32°N, 114.17°E; 上海 31.23°N, 121.47°E; 橫濱 35.44°N, 139.64°E.
- `s6-land-military-exam-systems` (`c12`, also `c13`, `c14`; `china-warring-states`): 平城 40.08°N, 113.30°E; 長安 34.26°N, 108.94°E; 范陽 39.90°N, 116.40°E; 開封 34.80°N, 114.35°E; 南京 32.06°N, 118.79°E; 寧波／浙江 29.87°N, 121.55°E.
- `s6-religions-cultural-exchange` (`c16`, also `c15`, `c17`, `c18`; `eurasia-silk-road`): 長安 34.26°N, 108.94°E; 洛陽 34.62°N, 112.45°E; 那爛陀 25.13°N, 85.44°E; 雲南 25.04°N, 102.71°E; 泉州／景德鎮方向 24.87°N, 118.68°E; 澳門 22.19°N, 113.54°E; 北京 39.90°N, 116.40°E.
- `s6-womens-status-change` (`c19`, also `c20`, `c21`; `eurasia-silk-road`): 長安 34.26°N, 108.94°E; 北京 39.90°N, 116.40°E; 南京 32.06°N, 118.79°E; 上海 31.23°N, 121.47°E; 東京 35.69°N, 139.69°E; 深圳／沿海 22.54°N, 114.06°E.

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
