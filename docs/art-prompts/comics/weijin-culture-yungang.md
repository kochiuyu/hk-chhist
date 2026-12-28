# Comic panel spec — `weijin-culture-yungang`

蘭亭雅集、歸去來兮與雲岡石窟（353–約460 年） / Orchid Pavilion, Tao Yuanming’s Return, and Yungang Caves (353–c. 460 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 2 portraits are specified in [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md) and must be generated on `art/s1-wave2-portraits` before this comic is drawn. If a Wave 1 portrait is also required, reuse the file already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/wang-xizhi.jpg` — elegant calligrapher, lun-jin, pale ink-blue robes, blank brush.
- `public/images/figures/tao-yuanming.jpg` — retired poet, cloth wrap, hemp-ochre robes, blank wine cup. Distinct from Wang Xizhi.
- `public/images/figures/tanyao.jpg` — Northern Wei monk-official, shaved head, saffron-rust kasaya. Distinct from Xuanzang.
- `public/images/figures/taiwu.jpg` — Tuoba emperor, fur-or-gold cap, iron-crimson armour-robe. Distinct from Tanyao and Xiaowen.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `wang-xizhi` | 王羲之 / Wang Xizhi | `public/images/figures/wang-xizhi.jpg` | 353年蘭亭雅集並寫序 |
| `tao-yuanming` | 陶淵明 / Tao Yuanming | `public/images/figures/tao-yuanming.jpg` | 辭彭澤令，寫田園生活 |
| `tanyao` | 曇曜 / Tanyao | `public/images/figures/tanyao.jpg` | 倡議開鑿雲岡五窟 |
| `taiwu` | 北魏太武帝 / Emperor Taiwu | `public/images/figures/taiwu.jpg` | 統一北方；446年禁佛，其死後佛教恢復 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/weijin-culture-yungang/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/weijin-culture-yungang/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/weijin-culture-yungang/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/weijin-culture-yungang/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/weijin-culture-yungang/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/weijin-culture-yungang/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/weijin-culture-yungang/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, seals, coins, plaques, oracle bones, paper sheets, and palace signs stay **blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, monks, sailors) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
- Classroom-safe: no graphic gore. Battle damage may show torn cloth, smoke, and a wounded stance.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.

These comics are not yet wired in `src/data/s1/comics.json`. The zone notes below are drafting guides for Antigravity, not locked overlay coordinates.

## Historical grounding

Grounded in `wei-jin-culture` and `north-politics-jiangnan`, plus the four profiles. Orchid Pavilion gathering: 353 CE; Wang Xizhi wrote the preface; cups floated on a stream; papers stay blank. Tao Yuanming resigned as Pengze magistrate in 405 and wrote of farming and neighbours. Taiwu united the north in 439 and ordered a ban on Buddhism in 446; restoration followed under later rulers (timeline: 452). About 460 Yungang was cut on a large scale; caves 16–20 are the Tanyao Five Caves. Do not write the Lanting preface or Guiqulai text on the image.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave2-comics`, or on per-comic branch `art/comic-weijin-culture-yungang` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave2-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 蘭亭雅集 / Orchid Pavilion, 353

**File:** `public/images/comics/weijin-culture-yungang/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 353年王羲之與友人沿水而坐，讓酒杯順流而下，飲酒賦詩。他為詩集寫序。紙上不要寫字。
**Story beat (zh-CN):** 353年王羲之与友人沿水而坐，让酒杯顺流而下，饮酒赋诗。他为诗集写序。纸上不要写字。
**Story beat (en):** In 353 Wang Xizhi and friends sit by a stream, float wine cups, and compose poems. He writes the preface. Leave paper blank.

**Characters and references**

- 王羲之 — `wang-xizhi.jpg` — brush in hand, blank paper.
- Supporting: gentry friends, varied faces; none copy Wang Xizhi.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** Wang Xizhi by the winding stream.
- **Right:** friends and floating cups.
- Kuaiji garden.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left for 王羲之.

---

## Panel 2 — 辭彭澤令 / Tao resigns Pengze

**File:** `public/images/comics/weijin-culture-yungang/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 405年陶淵明辭去彭澤令，回到潯陽柴桑一帶。
**Story beat (zh-CN):** 405年陶渊明辞去彭泽令，回到浔阳柴桑一带。
**Story beat (en):** In 405 Tao Yuanming resigns as Pengze magistrate and returns toward Xunyang and Chaisang.

**Characters and references**

- 陶淵明 — `tao-yuanming.jpg` — leaving the county office.
- Supporting: local clerks, varied faces.

**Dialogue / overlay cue:** Narration only. No poem text on the image.

**Scene and staging (left / centre / right)**

- **Left / centre:** Tao walking away from a modest office.
- **Right:** fields and a thatched roof.
- Open sky.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left for 陶淵明.

---

## Panel 3 — 田園生活 / Fields and neighbours

**File:** `public/images/comics/weijin-culture-yungang/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 陶淵明把耕種、飲酒和鄰里往來寫入詩中，讓我們聽到退隱文人如何看待勞動。
**Story beat (zh-CN):** 陶渊明把耕种、饮酒和邻里往来写入诗中，让我们听到退隐文人如何看待劳动。
**Story beat (en):** Tao writes of farming, wine, and neighbours, showing how a retired scholar saw labour.

**Characters and references**

- 陶淵明 — `tao-yuanming.jpg` — in the fields with a blank cup.
- Supporting: farmer neighbours, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Tao among crops.
- **Right:** neighbours.
- Rural haze.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 4 — 禁佛與恢復 / Ban and restoration

**File:** `public/images/comics/weijin-culture-yungang/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 北魏太武帝統一北方後，446年下令禁佛。其後佛教活動恢復，曇曜負責管理僧眾。
**Story beat (zh-CN):** 北魏太武帝统一北方后，446年下令禁佛。其后佛教活动恢复，昙曜负责管理僧众。
**Story beat (en):** After uniting the north, Emperor Taiwu bans Buddhism in 446. Buddhist activity later resumes, and Tanyao oversees the monks.

**Characters and references**

- 北魏太武帝 — `taiwu.jpg` — for the ban moment.
- 曇曜 — `tanyao.jpg` — for the restoration, not sharing Taiwu’s face.
- If both appear, keep them in successive beats or clearly separated.

**Dialogue / overlay cue:** Narration only. Prefer two clear zones or a time shift within the panel without text labels.

**Scene and staging (left / centre / right)**

- **Left:** Taiwu in Pingcheng, stern.
- **Right:** later, Tanyao among restored monks.
- Do not invent a meeting the sources do not require.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left for 北魏太武帝 and lower-right for 曇曜.

---

## Panel 5 — 曇曜五窟 / The Tanyao Five Caves

**File:** `public/images/comics/weijin-culture-yungang/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 約公元460年雲岡大規模開鑿。曇曜建議在平城以西山崖開五窟，即今第16至20窟。
**Story beat (zh-CN):** 约公元460年云冈大规模开凿。昙曜建议在平城以西山崖开五窟，即今第16至20窟。
**Story beat (en):** About 460 Yungang is cut on a large scale. Tanyao proposes five caves west of Pingcheng, today’s caves 16–20.

**Characters and references**

- 曇曜 — `tanyao.jpg` — at the cliff.
- Supporting: carvers, varied faces.
- Buddha figures may show early heavy robe folds; no carved inscriptions.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Tanyao.
- **Centre-right:** cliff caves and a colossal Buddha in progress.
- Open sky above the cliff.

**Overlay safe zones**

- Narration: top-right — sky.
- Upper-left clear.
- Nameplate lower-left for 曇曜.
