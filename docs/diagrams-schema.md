# Institutional diagram JSON schema

The interactive SVG diagrams on this site and the later `video-factory` renderer share the same JSON files under `src/data/s1/diagrams/` through `src/data/s6/diagrams/`. Coordinates live in a fixed `960 × 560` viewBox. The website draws nodes, edges, step highlights and the inspection panel from these fields. A later renderer can read the same nodes, edges and trilingual strings without scraping HTML.

## Files

| File | Role |
| --- | --- |
| `src/data/s1/diagrams/western-zhou-feudalism.json` | Western Zhou lineage, ranks, reciprocal duties and the weakening of enfeoffment. Topic: `western-zhou-feudal`. |
| `src/data/s1/diagrams/qin-central-commandery.json` | Qin Three Lords and Nine Ministers, commanderies and counties, compared with Zhou enfeoffment. Topic: `qin-unification`. |
| `src/data/s1/diagrams/qin-unification-standards.json` | Qin unification of writing, cart gauges, banliang coins, weights and measures. Topic: `qin-unification`. |
| `src/data/s1/diagrams/eastern-han-consort-eunuch.json` | Eastern Han cycle of child emperors, consort families and palace eunuchs. Topic: `han-politics-exchange`. |
| `src/data/s1/diagrams/cailun-papermaking.json` | Cai Lun’s improved papermaking, study steps and writing-material comparison. Topic: `han-politics-exchange`. |
| `src/data/s1/diagrams/nine-rank-vs-imperial-exam.json` | Nine-rank assessments compared with Sui–Tang examinations. Topic: `sui-kaihuang`. Also embedded on `wei-jin-culture`. |
| `src/data/s1/diagrams/sui-census-granary-loop.json` | Sui household registers, equal fields, tax and relief granaries. Topic: `sui-kaihuang`. |
| `src/data/s1/diagrams/tang-three-departments.json` | Zhenguan edict workflow through the Three Departments and Six Ministries. Topic: `tang-founding-prosperity`. |
| `src/data/s1/diagrams/dujiangyan-irrigation.json` | Dujiangyan Fish Mouth, Flying Sand Weir and Bottle-Neck Channel. Topic: `spring-autumn-warring-states`. |
| `src/data/s1/diagrams/lingqu-flash-locks.json` | Lingqu Ploughshare split and four-step flash-lock sequence. Topic: `qin-unification`. |
| `src/data/s1/diagrams/zhangheng-seismoscope.json` | Scholarly reconstruction of Zhang Heng’s seismoscope (132). Topic: `han-politics-exchange`. |
| `src/data/s1/diagrams/tang-changan-grid.json` | Tang Chang’an axis, wards, markets and curfew. Topic: `tang-open-society`. |
| `src/data/s1/diagrams/chinese-script-evolution.json` | Early Chinese scripts from oracle bones to clerical forms. Topic: `origin-of-chinese-ethnicities`. |
| `src/data/s1/diagrams/well-field-shangyang.json` | Iron ploughs, older field bounds, private land and Shang Yang’s reforms. Topic: `spring-autumn-warring-states`. |
| `src/data/s1/diagrams/hundred-schools-matrix.json` | Confucian, Daoist, Legalist and Mohist comparison. Topic: `spring-autumn-warring-states`. |
| `src/data/s1/diagrams/han-tui-en-ling.json` | Western Han commanderies and kingdoms, the Seven States, and the decree of extended grace. Topic: `han-politics-exchange`. |
| `src/data/s1/diagrams/xiaowen-sinicization.json` | Emperor Xiaowen’s move from Pingcheng to Luoyang and the sinicisation measures taught in S1. Topic: `north-politics-jiangnan`. |
| `src/data/s1/diagrams/jiangnan-development.json` | Southward migration, Jiangnan waterworks, rice and silk, and Jiankang trade. Topic: `north-politics-jiangnan`. |
| `src/data/s1/diagrams/tang-juntian-fubing-shift.json` | Tang equal fields, zu-yong-diao and fubing, then the twice-yearly tax, paid troops and military governors. Topic: `an-lushan-tang-decline`. |
| `src/data/s1/diagrams/tang-open-society-hub.json` | Tang open society through women’s lives, Xuanzang, Japanese missions and maritime routes. Topic: `tang-open-society`. |
| `src/data/s1/diagrams/spring-autumn-hegemony-vs-annexation.json` | Spring and Autumn hegemony compared with Warring States annexation. Topic: `spring-autumn-warring-states`. |
| `src/data/s1/diagrams/qin-rapid-collapse.json` | Qin compulsory labour, harsh rule, the Dazexiang rising, collapse and Chu–Han contention. Topic: `qin-unification`. |
| `src/data/s1/diagrams/han-recovery-to-emperor-wu.json` | Early Han recovery, then Emperor Wu’s Confucian civil policies and military expansion. Topic: `han-politics-exchange`. |
| `src/data/s1/diagrams/shu-cloth-western-regions.json` | How Shu cloth reached the Western Regions by relay trade, distinct from the Silk Road atlas simulation. Topic: `han-politics-exchange`. |
| `src/data/s1/diagrams/zhangqian-vs-banchao-comparison.json` | Zhang Qian and Ban Chao compared by Western Han and Eastern Han setting, method, reach and Protectorate legacy. Topic: `han-politics-exchange`. |
| `src/data/s1/diagrams/silk-road-two-way-exchange.json` | Han Silk Road exchange in both directions, with westbound goods, eastbound crops, horses, music and Buddhism, and the oasis relay. Topic: `han-politics-exchange`. |
| `src/data/s1/diagrams/cave-temples-cultural-exchange.json` | Cave temples as evidence of Silk Road Buddhist exchange, robe styles, donors and murals. Topic: `wei-jin-culture`. |
| `src/data/s1/diagrams/sui-founding-to-unification.json` | Why founding Sui in 581 and conquering Chen in 589 were eight years apart. Topic: `sui-kaihuang`. |
| `src/data/s1/diagrams/grand-canal-benefit-burden.json` | Cause and effect of the Grand Canal’s help and burden. Topic: `sui-grand-canal`. |
| `src/data/s1/diagrams/tang-guangzhou-tuen-mun.json` | Why the army guarding Guangzhou was stationed at Tuen Mun. Topic: `tang-open-society`. |
| `src/data/s1/diagrams/plural-unity-artefacts.json` | How artefacts show regional diversity and later shared traditions. Topic: `origin-of-chinese-ethnicities`. |
| `src/data/s1/diagrams/zhou-lords-later-hegemony.json` | Why lords who guarded the Zhou royal house later contended for hegemony. Topic: `western-zhou-feudal`. |
| `src/data/s1/diagrams/northern-peoples-coming-together.json` | How northern peoples came together through inward migration, mixed settlement and later unification. Topic: `north-politics-jiangnan`. |
| `src/data/s1/diagrams/li-shimin-throne.json` | After Li Yuan founded Tang, how Li Shimin came to the throne. Topic: `tang-founding-prosperity`. |
| `src/data/s1/diagrams/western-jin-north-south-regimes.json` | After Western Jin unified China, how northern and southern regimes developed. Topic: `wei-jin-division`. |
| `src/data/s1/diagrams/cavalry-meets-yangzi.json` | What happens when northern cavalry meet the Yangzi, and how Western Jin used a fleet. Topic: `wei-jin-division`. |
| `src/data/s1/diagrams/wu-zetian-to-kaiyuan.json` | From Wu Zetian’s rule to the Kaiyuan prosperity. Topic: `tang-founding-prosperity`. |
| `src/data/s1/diagrams/xuanzang-brought-back.json` | What Xuanzang brought back: texts, translations and the Western Regions record. Topic: `tang-open-society`. |
| `src/data/s1/diagrams/xia-shang-zhou-succession-evidence.json` | Evidence left by the rise and fall of Xia, Shang and Zhou. Topic: `origin-of-chinese-ethnicities`. |
| `src/data/s1/diagrams/four-choices-in-disorder.json` | Confucius, Goujian, Su Qin and Jing Ke: four choices in a time of disorder. Topic: `spring-autumn-warring-states`. |
| `src/data/s1/diagrams/tang-horse-riding-woman-figurine.json` | What a Tang horse-riding figurine of a woman can tell us. Topic: `tang-open-society`. |
| `src/data/s1/diagrams/chibi-three-kingdoms-balance.json` | How Red Cliffs (208) shifted the balance of power and preceded the 220–229 imperial declarations. Topic: `wei-jin-division`. |
| `src/data/s1/diagrams/wei-jin-gentry-pedigree.json` | How the Nine-Rank System reinforced pedigree across generations alongside estates, pure conversation and the 353 Lanting gathering. Topic: `wei-jin-culture`. |
| `src/data/s1/diagrams/sui-grand-canal-waterways.json` | How the four Sui Grand Canal sections linked five east-flowing river basins around Luoyang. Topic: `sui-grand-canal`. |
| `src/data/s1/diagrams/late-tang-central-weakness.json` | Why Tang remained weak after recovering the capitals: fanzhen, eunuch guards, Niu–Li factionalism, Huang Chao and 907 fall. Topic: `an-lushan-tang-decline`. |
| `src/data/s2/diagrams/song-centralization-policy.json` | S2 Song–Yuan: early Song strong-trunk / weak-branches and civil-over-military policy and trade-offs. Topic: `five-dynasties-song-unification`. |
| `src/data/s2/diagrams/song-jiaozi-commerce.json` | S2 Song–Yuan: early paper money (jiaozi), Bianjing open markets, shibosi ports and Hong Kong coastal trades. Topic: `song-politics-economy`. |
| `src/data/s2/diagrams/yuan-provinces-four-classes.json` | S2 Song–Yuan: Branch Secretariats (xingsheng), relay stations, Xuanzhengyuan and four-class hierarchy. Topic: `yuan-governance`. |
| `src/data/s2/diagrams/ming-autocracy-structure.json` | S2 Ming: abolition of chancellor (1380), Six Ministries, Three Provincial Offices, secret police, eight-legged essays, Grand Secretariat draft & red-ink approval. Topic: `ming-autocracy`. |
| `src/data/s2/diagrams/ming-fiscal-crisis-loop.json` | S2 Ming: court strife, Liaodong surcharges, Shaanbei famine, peasant revolt loop and 1644 collapse. Topic: `ming-rise-fall`. |
| `src/data/s2/diagrams/qing-multiethnic-governance.json` | S2 Qing: tailored governance across China proper, Mongolia, Tibet, Xinjiang, southwest and HK coastal evacuation, plus 1796 decline. Topic: `qing-multiethnic`. |
| `src/data/s2/diagrams/late-qing-treaty-impact.json` | S2 Qing: Hong Kong’s three treaties (1842/1860 cessions vs. 1898 99-year lease), Taiping governors, 1895 Shimonoseki and 1901 Boxer Protocol. Topic: `qing-external-internal`. |
| `src/data/s2/diagrams/late-qing-three-reforms.json` | S2 Qing: Self-Strengthening, 1898 Hundred Days’ Reform, 1901–11 New Policies and the 1911 turning point. Topic: `late-qing-reforms`. |
| `src/data/s3/diagrams/xinhai-warlords-may4.json` | S3 ROC: Revive China (HK), Tongmenghui, 1911 Wuchang, warlord cliques, 1919 May Fourth and vernacular print. Topic: `xinhai-early-republic`. |
| `src/data/s3/diagrams/kmt-cpc-two-fronts.json` | S3 ROC: First and Second United Fronts, 1927 split, Long March, Xi’an Incident and 1922/1925 HK–Guangzhou strikes. Topic: `kmt-cpc-relations`. |
| `src/data/s3/diagrams/anti-japanese-protracted-war.json` | S3 ROC: 1931 vs. 1937 escalation, regular/guerrilla fronts, inland relocation and occupied HK rationing/rescues. Topic: `anti-japanese-war`. |
| `src/data/s3/diagrams/civil-war-turning-point.json` | S3 ROC: 1945 Chongqing talks deadlock, hyperinflation, Three Campaigns, 1949 PRC/Taipei division and HK inflow. Topic: `civil-war`. |
| `src/data/s3/diagrams/prc-economy-diplomacy-1949-78.json` | S3 PRC: Land reform vs. collectivisation, Great Leap, CR, Soviet alliance to 1971–72 diplomacy, Dongjiang water and 1967. Topic: `prc-to-1978`. |
| `src/data/s3/diagrams/reform-opening-hk-handover.json` | S3 PRC: Reform vs. opening, SEZs/WTO, “Front Shop, Back Factory”, 1984/1990/1997 HK milestones and ration coupons phasing out. Topic: `reform-opening`. |
| `src/data/s4/diagrams/s4-zhou-qin-han-governance.json` | S4 Unit 1: Two Zhou enfeoffments, Shang Yang measures, Qin granary logs and Han Wu Confucian-Legalist finance. Topics: `a1`, `a2`, `a3`. |
| `src/data/s4/diagrams/s4-han-court-weijin-elites.json` | S4 Unit 2: Han consorts/eunuchs/189 CE, Northern Wei Luoyang ranking and Southern lesser lineages. Topics: `a4`, `a5`, `a6`. |
| `src/data/s4/diagrams/s4-sui-tang-golden-ages-survival.json` | S4 Unit 3: Kaihuang/Zhenguan/Kaiyuan comparison, 757 Suiyang siege and Jiang-Huai survival. Topics: `a7`, `a8`. |
| `src/data/s4/diagrams/s4-song-to-qing-autocracy-empire.json` | S4 Unit 4: Song division vs. Yuan provinces, Ming–Qing decree loops and early Qing adaptive frontiers. Topics: `a9`, `a10`, `a11`. |
| `src/data/s5/diagrams/s5-late-qing-sovereignty-reform.json` | S5 Unit 1: 1842–1901 sovereignty/debt squeeze, self-strengthening to New Policies and 1911 railway crisis. Topics: `b1`, `b2`, `b3`. |
| `src/data/s5/diagrams/s5-republic-coalitions-legitimacy.json` | S5 Unit 2: Early Republic law vs. armies, Mongolia/Tibet divergence, two United Fronts and 1945–49. Topics: `b4`, `b5`, `b6`, `b7`, `b8`. |
| `src/data/s5/diagrams/s5-prc-production-opening-diplomacy.json` | S5 Unit 3: 1st FYP vs. Great Leap quotas, CR, reform/dual-track pricing, HK/Macao and UN vs. bilateral diplomacy. Topics: `b9`, `b10`, `b11`, `b12`, `b13`. |
| `src/data/s6/diagrams/s6-20c-culture-debates.json` | S6 Unit 1: Guocui, New Youth/May 4th, vernacular textual study, Four Olds, New Asia 1958 & 1980s debates. Topics: `c1`, `c2`, `c3`. |
| `src/data/s6/diagrams/s6-three-basins-resources.json` | S6 Unit 2: Yellow/Sanmenxia depots, Yangzi polders & Lin'an guilds, Pearl multi-node Canton and Hanyang freight. Topics: `c4`, `c5`, `c6`. |
| `src/data/s6/diagrams/s6-five-intellectuals-paths.json` | S6 Unit 3: Confucius, Sima Qian, Wang Anshi, Ho Kai and Liang Qichao—constraints, media and execution power. Topics: `c7`, `c8`, `c9`, `c10`, `c11`. |
| `src/data/s6/diagrams/s6-land-army-exam-evolution.json` | S6 Unit 4: Equal-field to Two-Tax, Fubing/Weisuo/Qi Jiguang, Song blind grading and the 1397 examination dispute and subsequent regional quotas. Topics: `c12`, `c13`, `c14`. |
| `src/data/s6/diagrams/s6-four-religions-adaptation.json` | S6 Unit 5: Daoist Three Caverns, Buddhist translation/845 purge, Song–Yuan Islam and Jesuit calendar vs. 1724 Rites. Topics: `c15`, `c16`, `c17`, `c18`. |
| `src/data/s6/diagrams/s6-womens-status-metrics.json` | S6 Unit 6: Genealogy bias & silk income, 1907 schools/1912 suffrage, 1950 Marriage Law, childcare & fertility policy. Topics: `c19`, `c20`, `c21`. |
| `src/lib/diagrams.ts` | Loads the registered diagram files, indexes them by topic, and computes edge paths from node boxes. |
| `src/components/InstitutionalDiagram.astro` | Publication-grade SVG renderer with mode tabs, Prev / Next / Play, and clickable node notes. |

Register a later diagram by adding another JSON file and importing it in `src/lib/diagrams.ts`. Keep `viewBox` at `"0 0 960 560"`.

## Top-level fields

- `id`, `grade` (`s1`–`s6` via `AllGradeId`), `topicId`, `periodId` (senior lessons use `s4-1`..`s6-6` unit IDs and `a1`..`c21` codes)
- optional `alsoTopicIds[]` for other lessons that should embed the same diagram. [Place the diagram](lesson-media.md) at the matching passage in each linked lesson.
- `viewBox`: always `"0 0 960 560"`
- optional trilingual `kicker` for the small heading above the title; older files fall back to the institutional kicker
- trilingual `title`, `subtitle`, `disclaimer` (`zh-HK`, `zh-CN`, `en`)
- `nodes[]`, `edges[]`, `modes[]`

Do not invent dates, quotations or offices that the S1 lessons and glossary do not support. The one named historical judgement used here is the Jin assessment of the nine-rank abuse, 「上品無寒門，下品無勢族」, which later histories attribute to Liu Yi. Engineering diagrams may name the works taught with the lesson, such as the Fish Mouth or the Lingqu gates, but they must say when a drawing is a later teaching reconstruction. Zhang Heng’s seismoscope original is lost, so that file is labelled as a scholarly reconstruction.

## Nodes

Each node is an archival card in viewBox space:

- `id`
- `kind`: `seal` (imperial or ritual authority), `card` (office or rank), `box` (stage or comparison cell), `band` (wide summary bar)
- `tone`: `cinnabar`, `jade`, `ochre`, `ink`, `paper`
- `x`, `y`, `w`, `h`: top-left corner and size. Keep at least 8 units inside the viewBox. Leave gutters so labels and arrows do not collide.
- trilingual `label`
- optional trilingual `sublabel` for a second line
- trilingual `note`: the inspection-panel explanation shown when a reader clicks or focuses the node

Keep labels short. Put the teaching sentence in `note`, not in the SVG card.

## Edges

Each edge is an arrow between two node ids:

- `id`, `from`, `to`
- `route`: `straight`, `orthogonal` or `curve`
- `style`: `solid` or `dashed` (use dashed for a return or check, such as 封駁退回)
- `tone`
- `fromAnchor` / `toAnchor`: `top`, `bottom`, `left`, `right`
- optional `mid`: shared y for vertical orthogonal elbows, or shared x for horizontal elbows
- optional `curve`: horizontal bend in viewBox units for `curve` routes
- optional trilingual `label`, `labelOffset` `{x, y}`, and English `labelOffsetEn`

`video-factory` can recompute the same path: take the named anchors, insert the orthogonal mid-line or quadratic control point, then stop the stem short of a triangular arrowhead.

## Modes and steps

`modes[]` supply the group labels in the step menu, such as 等級結構 or 對比模式. Each mode has one or more `steps[]`.

Each step contains:

- `id`
- trilingual `label`, `summary`, `takeaway`
- `visibleNodes[]`, `highlightNodes[]`
- `visibleEdges[]`, `highlightEdges[]`

Playback follows the steps of each mode in sequence, moving into the next mode at the end of a section. The website numbers the complete sequence starting at 1. Keep the IDs of modes and steps stable. Every step needs at least one highlighted, visible node.

## Reading prompts and exercises

Each grade has two data files alongside its `diagrams/` directory. Use the same diagram ID as the top-level key in both.

- `diagram-guide.json` maps each step ID to a short reading prompt. Point students towards evidence they can see at that step, such as a split in a waterway or the direction of an arrow. The explanation and takeaway come from the step itself.
- `diagram-practice.json` identifies the evidence with `mode` and `step` IDs. Supply a multiple-choice `question`, four distinct `choices`, a zero-based `answer` index and a `rationale`. Add a separate short-answer `prompt` and `model` using a diagram detail to explain a historical point.

Prompts, choices, explanations and models use `zh-HK`, `zh-CN` and `en`. Run `npm run check`, `npm run build`, `npm run check:dist` and `npm run check:diagrams` to verify coverage, embeds, layout and interactions.

## Classroom use

1. Pick a step from the grouped menu or follow the sequence with **Previous**, **Next** or **Play**. The page arrows turn the reading pages for the current step. **Read** expands the text and **Show visual** returns to the diagram. Collapse **Step explanation** to let students answer the reading prompt first.
2. Choose **Fit all** for the whole diagram or **Focus step** to follow the highlighted boxes. Drag to pan and pinch to zoom. With the diagram focused, use the arrow keys to pan, + and − to zoom and 0 to fit.
3. Select a box with a pointer, Enter or Space to read its note. Follow the links to explore incoming and outgoing arrows.
4. **Practice** opens the relevant evidence. Returning restores the previous walkthrough step and zoom. Written responses are temporary. Shared links contain only the stage and diagram ID.
5. For a direct link, append `?stage=2#diagram-dujiangyan-irrigation` to the diagram library or a lesson containing that diagram. Use `?stage=practice` with the same fragment to open the questions.

The separate `video-factory` renderer can use `modes[].steps[]` as a shot list.
