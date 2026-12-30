# Comic panel spec — `three-jin-wuling-archery`

三家分晉與趙武靈王胡服騎射（公元前 403–307 年） / Partition of Jin and King Wuling’s Mounted Archery (403–307 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md).

## Prerequisite

Requires new S1 Wave 5 portraits from [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) saved at `public/images/figures/<id>.jpg` before generating panels. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/king-wuling-zhao.jpg` — 趙武靈王 — Bold Warring States ruler (30s–40s), fur-trimmed dark felt riding cap, fitted teal-and-bronze cavalry tunic (*hufu*), leather bracers, muted crimson scarf.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `king-wuling-zhao` | 趙武靈王 / King Wuling of Zhao | `public/images/figures/king-wuling-zhao.jpg` | 趙武靈王，公元前 307 年推行胡服騎射改革軍備 |

Existing IDs are in `src/data/s1/figures.json`; new IDs (`king-wuling-zhao`) are defined in [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) and should be wired into `src/data/s1/figures.json` alongside their portraits. Do not invent extra uncatalogued IDs.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/three-jin-wuling-archery/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/three-jin-wuling-archery/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/three-jin-wuling-archery/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/three-jin-wuling-archery/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/three-jin-wuling-archery/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/three-jin-wuling-archery/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s1/comics.json` is wired later, store site-relative paths `images/comics/three-jin-wuling-archery/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1–S3 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, scrolls, books, banknotes, clay type blocks, treaties, globes, newspapers, ships, monuments, signs, and plaques stay **completely blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, merchants, sailors, students) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
- Classroom-safe: **no graphic blood, gore, shootings, bombings, torture, suicides, or executions**. Battle or crisis scenes stay dignified, showing dust, smoke, shelter, maps, or calm resolve.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.

These S1 Wave 5 strips are not yet wired in `src/data/s1/comics.json`. The zone notes below are drafting guides for generation, not locked overlay coordinates.

## Historical grounding

Grounded in `spring-autumn-warring-states` / `wars`, `reforms`, timeline `wars-403bc`, `zhao-riding`, and S1 Wave 5 portrait spec. In 403 BCE the Zhou king formally recognized Han, Zhao, and Wei as feudal states—confirming vassals could partition an older ducal house and crystallizing the Seven Warring States. In 307 BCE King Wuling of Zhao adopted steppe-style cavalry garments (*hufu*) and trained horse archers (*qishe*) to modernize Zhao's army—offering a sharp contrast with Qin's merit-rank rewards. Keep all decrees, maps, and banners blank; classroom-safe, zero gore.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave5-comics`, or on per-comic branch `art/comic-three-jin-wuling-archery` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave5-prompts-log.md`.

---

## Panel 1 — 三家分晉獲周王承認 / Han, Zhao, and Wei recognised

**File:** `public/images/comics/three-jin-wuling-archery/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 403 年，周天子正式承認韓、趙、魏三家為諸侯。舊有晉國被臣下瓜分，象徵禮樂秩序鬆動，戰國七雄格局漸成。
**Story beat (zh-CN):** 公元前 403 年，周天子正式承认韩、赵、魏三家为诸侯。旧有晋国被臣下瓜分，象征礼乐秩序松动，战国七雄格局渐成。
**Story beat (en):** In 403 BCE the Zhou king formally recognized Han, Zhao, and Wei as feudal states, confirming the breakup of old Jin and shaping the Seven Warring States.

**Characters and references**

- Supporting: unnamed three noble envoys kneeling separately before an elder Zhou king shadow holding three blank jade/bronze investiture tallies.

**Dialogue / overlay cue:** Narration only. Tallies and court banners completely blank.

**Scene and staging (left / centre / right)**

- **Left:** solemn Zhou royal dais in dim hall light.
- **Right:** three distinct envoys of Han, Zhao, and Wei accepting blank bronze tokens.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 北境邊患與戰車侷限 / Northern border limits chariots

**File:** `public/images/comics/three-jin-wuling-archery/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 戰國時期，趙國毗鄰北方騎兵部族。寬袖長袍與笨重戰車在山谷草原難以追擊，迫使趙國思索改革軍備。
**Story beat (zh-CN):** 战国时期，赵国毗邻北方骑兵部族。宽袖长袍与笨重战车在山谷草原难以追击，迫使赵国思索改革军备。
**Story beat (en):** Bordering nimble northern horsemen, Zhao found wide ceremonial robes and heavy chariots ill-suited to rough terrain, spurring military reform.

**Characters and references**

- 趙武靈王 — `king-wuling-zhao.jpg` — observing intently from dusty northern ridge.
- Supporting: unnamed Zhao charioteers struggling along steep stony road beside swift distant steppe riders.

**Dialogue / overlay cue:** Narration only. Classroom-safe manoeuvres.

**Scene and staging (left / centre / right)**

- **Left:** King Wuling watching from windswept frontier tower.
- **Right:** heavy wooden chariot slowing down on rocky northern slope.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 推行胡服騎射 / Adopting Hu dress and mounted archery

**File:** `public/images/comics/three-jin-wuling-archery/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 307 年，趙武靈王力排眾議，率先換上便於騎乘的緊袖短衣與長靴，下令將士勤練騎射。
**Story beat (zh-CN):** 公元前 307 年，赵武灵王力排众议，率先换上便于骑乘的紧袖短衣与长靴，下令将士勤练骑射。
**Story beat (en):** In 307 BCE King Wuling overcame conservative objections, putting on fitted cavalry tunics himself and training Zhao troops in mounted archery.

**Characters and references**

- 趙武靈王 — `king-wuling-zhao.jpg` — fur-trimmed riding cap, fitted teal-and-bronze *hufu* tunic, leather bracers, crimson scarf.
- Supporting: unnamed hesitant elder ministers in long wide sleeves looking on from right.

**Dialogue / overlay cue:** Narration only. Zero writing on decrees.

**Scene and staging (left / centre / right)**

- **Left:** King Wuling standing agilely in fitted cavalry attire with wooden bow strapped behind.
- **Right:** traditional wide-sleeved ministers debating quietly inside courtyard.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 騎射訓練強軍 / Mounted archery drills on the plains

**File:** `public/images/comics/three-jin-wuling-archery/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 趙軍換裝後在草原操演控馬與開弓射擊，部隊機動性與邊境防禦能力明顯提升。
**Story beat (zh-CN):** 赵军换装后在草原操演控马与开弓射击，部队机动性与边境防御能力明显提升。
**Story beat (en):** Dressed for riding, Zhao cavalry practiced controlling horses while drawing bows at speed, boosting mobility along the northern frontier.

**Characters and references**

- 趙武靈王 — `king-wuling-zhao.jpg` — riding steadily ahead beside practice targets.
- Supporting: unnamed Zhao horse archers drawing plain wooden bows at straw targets (zero live violence).

**Dialogue / overlay cue:** Narration only. Target discs and banners completely blank.

**Scene and staging (left / centre / right)**

- **Left:** King Wuling leading agile galloping line.
- **Centre / right:** dust-swept steppe training ground with horsemen aiming at distant straw discs.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 各國變法強兵對照 / Contrasting paths to military strength

**File:** `public/images/comics/three-jin-wuling-archery/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 趙國從服飾裝備與訓練著手，秦國則以商鞅軍功爵制激勵戰意，可見戰國列強各有不同的強兵策略。
**Story beat (zh-CN):** 赵国从服饰装备与训练着手，秦国则以商鞅军功爵制激励战意，可见战国列强各有不同的强兵策略。
**Story beat (en):** Zhao strengthened itself through gear and cavalry drill, whereas Qin used Shang Yang’s merit-rank rewards—contrasting routes to Warring States power.

**Characters and references**

- 趙武靈王 — `king-wuling-zhao.jpg` — left, crisp northern steppe horizon.
- Supporting: right side distant Qin infantry rank silhouette holding blank bronze merit tallies.

**Dialogue / overlay cue:** Narration only. Borderless split contrast.

**Scene and staging (left / centre / right)**

- **Left:** King Wuling overlooking nimble cavalry.
- **Right:** distant Qin infantry formations marching across ochre valley.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
