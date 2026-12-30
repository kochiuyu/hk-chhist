# Comic panel spec — `zhangjuzheng-ricci-late-ming`

萬曆改革與西學東漸：張居正一條鞭法與利瑪竇來華（1580–1607 年） / Late Ming Reform and Western Learning: Zhang Juzheng and Matteo Ricci (1580–1607)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s2-portraits-spec.md`](../portraits/s2-portraits-spec.md).

## Prerequisite

All canonical S2 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/zhang-juzheng.jpg` — Commanding Ming Grand Secretary (50s), sharp intense face, stern analytical brows, long finely groomed dark beard streaked with silver, formal black Ming *wushamao* cap, deep crimson-burgundy ministerial robe with jade belt ring.
- `public/images/figures/matteo-ricci.jpg` — Italian Jesuit scholar in late Ming (40s–50s), European features, curly brown-and-silver beard and moustache, tall dark silk Ming literati *fangjin* square cap, muted slate-indigo and plum Ming *daopao* wide-sleeved robe.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `zhang-juzheng` | 張居正 / Zhang Juzheng | `public/images/figures/zhang-juzheng.jpg` | 1580–1581 年推動清丈田地與一條鞭法 |
| `matteo-ricci` | 利瑪竇 / Matteo Ricci | `public/images/figures/matteo-ricci.jpg` | 1582 年到澳門、1601 年居北京，介紹西方曆算地理 |

Every figure ID above exists in `src/data/s2/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/zhangjuzheng-ricci-late-ming/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/zhangjuzheng-ricci-late-ming/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/zhangjuzheng-ricci-late-ming/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/zhangjuzheng-ricci-late-ming/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/zhangjuzheng-ricci-late-ming/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/zhangjuzheng-ricci-late-ming/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s2/comics.json` is wired later, store site-relative paths `images/comics/zhangjuzheng-ricci-late-ming/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1–S3 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, scrolls, books, globes, newspapers, ships, monuments, signs, and plaques stay **completely blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, merchants, sailors) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
- Classroom-safe: **no graphic blood, gore, shootings, or executions**. Battle scenes may show dust, smoke, torn cloth, and tense stances.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.

These S2 strips are not yet wired in `src/data/s2/comics.json`. The zone notes below are drafting guides for generation, not locked overlay coordinates.

## Historical grounding

Grounded in `ming-rise-fall` / `late-ming`, `christianity-extended`, timeline `land-survey`, `late-ming-1581`, `ricci-1582`, `ricci-beijing`, `christianity-extended-1607`, `late-ming-1618`, `ming-1644`, and the referenced figure profiles in `src/data/s2/figures.json`. Senior Grand Secretary Zhang Juzheng tightened official accountability, launched a nationwide land survey (1580), and rolled out the Single Whip tax reform (1581) to curb arrears and steady state and frontier spending. He died in 1582, the same year Italian Jesuit Matteo Ricci arrived in Macao. Permitted to reside in Beijing in 1601, Ricci introduced Western astronomy and geography and collaborated with Ming scholar Xu Guangqi (mention in narration only — do NOT add an uncatalogued figureId!) to translate Euclid's Elements in 1607. Later military surtaxes (1618) and unrest culminated in Ming's fall in 1644. All ledgers, globes, diagrams, and books remain completely text-free.

## GitHub handoff

Generate this strip on wave branch `art/s2-wave1-comics`, or on per-comic branch `art/comic-zhangjuzheng-ricci-late-ming` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s2-wave1-prompts-log.md`.

---

## Panel 1 — 清丈田地整頓吏治 / Land survey and accountability

**File:** `public/images/comics/zhangjuzheng-ricci-late-ming/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1580 年，萬曆初年內閣首輔張居正嚴格考核官員辦事期限，並推動全國清丈田地，務求朝廷掌握真實應稅面積。
**Story beat (zh-CN):** 公元 1580 年，万历初年内阁首辅张居正严格考核官员办事期限，并推动全国清丈田地，务求朝廷掌握真实应税面积。
**Story beat (en):** In 1580 Senior Grand Secretary Zhang Juzheng pressed officials to meet deadlines and launched a nationwide land survey so the court could track actual taxable acreage.

**Characters and references**

- 張居正 — `zhang-juzheng.jpg` — stern intense face, black *wushamao*, deep crimson-burgundy robe, holding blank fiscal ledger roll.
- Supporting: unnamed Ming surveyors measuring rural fields with plain wooden rods and ropes in the background.

**Dialogue / overlay cue:** Narration only. Ledgers stay completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Zhang Juzheng reviewing bundled blank land records inside a shadowed secretariat.
- **Centre / right:** sunny village rice plots being measured by survey teams.
- Burgundy dusk interior contrasting muted ochre-green farmland.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 2 — 一條鞭法推向全國 / Single Whip tax reform

**File:** `public/images/comics/zhangjuzheng-ricci-late-ming/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1581 年，張居正把一條鞭法推向全國，將賦稅與徭役折算為銀兩徵收，減少拖欠，暫時穩定財政及邊防開支。
**Story beat (zh-CN):** 公元 1581 年，张居正把一条鞭法推向全国，将赋税与徭役折算为银两征收，减少拖欠，暂时稳定财政及边防开支。
**Story beat (en):** In 1581 Zhang Juzheng extended the Single Whip system nationwide, merging taxes and labour dues into silver payments to reduce arrears and steady state and frontier spending.

**Characters and references**

- 張居正 — `zhang-juzheng.jpg` — observing tax collection calmly.
- Supporting: unnamed Ming clerks weighing plain silver ingots on brass scales while taxpayers wait orderly.

**Dialogue / overlay cue:** Narration only. Silver ingots, scale bars, and ledgers carry zero text or numerals.

**Scene and staging (left / centre / right)**

- **Left:** Zhang Juzheng inspecting plain treasury balance sheets.
- **Centre / right:** clean timber counter with brass scales and neat silver ingots.
- Warm parchment, bronze, and burgundy tones.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 利瑪竇抵澳習儒學 / Matteo Ricci arrives in Macao

**File:** `public/images/comics/zhangjuzheng-ricci-late-ming/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1582 年，耶穌會傳教士利瑪竇抵達澳門。他其後改穿明代儒士服飾、研習中文典籍，以促進與士大夫的交流。
**Story beat (zh-CN):** 公元 1582 年，耶稣会传教士利玛窦抵达澳门。他其后改穿明代儒士服饰、研习中文典籍，以促进与士大夫的交流。
**Story beat (en):** In 1582 Italian Jesuit Matteo Ricci arrived in Macao. Adopting Ming scholar robes and studying Chinese classics, he prepared for dialogue with educated officials.

**Characters and references**

- 利瑪竇 — `matteo-ricci.jpg` — European features, curly brown-silver beard, dark *fangjin* square cap, slate-indigo and plum *daopao* robe, holding blank wooden globe.
- Supporting: unnamed harbour porters and distant tiled roofs evoking Macao.

**Dialogue / overlay cue:** Narration only. Globe and books stay completely blank (no lines of text or labels).

**Scene and staging (left / centre / right)**

- **Left:** Matteo Ricci stepping quietly beside coastal arched cloisters.
- **Centre / right:** misty Macao bay with distant Ming junks and tiled hills.
- Soft coastal ochre, indigo, and plum wash.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 4 — 居留北京與合譯《幾何原本》 / Beijing and Euclid’s Elements

**File:** `public/images/comics/zhangjuzheng-ricci-late-ming/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1601 年，利瑪竇抵達北京獲准居留，介紹西方曆算與地理知識。1607 年他與明代學者徐光啟合譯《幾何原本》，推動中西學術交流。
**Story beat (zh-CN):** 公元 1601 年，利玛窦抵达北京获准居留，介绍西方历算与地理知识。1607 年他与明代学者徐光启合译《几何原本》，推动中西学术交流。
**Story beat (en):** Permitted to reside in Beijing from 1601, Ricci introduced Western astronomy and geography. In 1607 he collaborated with Ming scholar Xu Guangqi to translate Euclid’s *Elements*.

**Characters and references**

- 利瑪竇 — `matteo-ricci.jpg` — seated beside a plain unlabelled globe and wooden compasses.
- Supporting: **one unnamed Ming scholar** in teal-grey *daopao* (representing Xu Guangqi in narration only — do NOT add an uncatalogued `figureId` or label).

**Dialogue / overlay cue:** Narration only. Open sheets show only faint abstract triangles/circles with ZERO letters, numerals, or text.

**Scene and staging (left / centre / right)**

- **Left:** Matteo Ricci demonstrating a wooden compass over a blank sheet.
- **Right:** unnamed Ming scholar leaning thoughtfully forward beside brush rests and blank bound volumes.
- Quiet sunlit Beijing library interior.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 5 — 晚明財政危機與交流餘韻 / Late-Ming strain and scholarly legacy

**File:** `public/images/comics/zhangjuzheng-ricci-late-ming/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 張居正逝世後改革漸鬆，晚明軍費加徵與民變終令明朝於 1644 年滅亡；然而中西曆算與譯書交流，卻留下深遠影響。
**Story beat (zh-CN):** 张居正逝世后改革渐松，晚明军费加征与民变终令明朝于 1644 年灭亡；然而中西历算与译书交流，却留下深远影响。
**Story beat (en):** After Zhang Juzheng’s death, reforms eased and soaring military surtaxes deepened rural distress toward Ming’s fall in 1644—yet Sino-Western translation left a lasting intellectual legacy.

**Characters and references**

- 張居正 — `zhang-juzheng.jpg` — left, stern burgundy silhouette.
- 利瑪竇 — `matteo-ricci.jpg` — right, calm scholar holding blank globe.
- Retrospective split panel (Zhang died in 1582, the year Ricci reached Macao).

**Dialogue / overlay cue:** Narration only. Borderless split panel.

**Scene and staging (left / centre / right)**

- **Left:** Zhang Juzheng against dusk clouds over northern frontier walls.
- **Right:** Matteo Ricci against quiet starlit Beijing library eaves.
- Unmistakable visual contrast in face, beard, hat, and palette.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.
