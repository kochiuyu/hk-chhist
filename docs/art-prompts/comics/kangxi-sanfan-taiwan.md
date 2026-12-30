# Comic panel spec — `kangxi-sanfan-taiwan`

康熙平定三藩、收復台灣與遷界展界（1661–1684 年） / Kangxi Suppresses the Three Feudatories, Takes Taiwan, and Reopens the Coast (1661–1684)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s2-portraits-spec.md`](../portraits/s2-portraits-spec.md).

## Prerequisite

All canonical S2 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/kangxi.jpg` — Long-reigning Qing emperor (40s–50s), lean intelligent watchful face, slim dark moustache and neat chin beard, Qing braided queue under woven rattan summer court hat with red tassel and pearl finial, warm ochre-gold imperial *jifu* with horse-hoof cuffs.
- `public/images/figures/wu-sangui.jpg` — Ming-to-Qing transition warlord (50s), hardened broad face, wary calculating eyes, thick grizzled dark beard, Qing metal-rimmed battle helmet with fur trim, ornate dark bronze-and-crimson studded brigandine armour with fur cape.
- `public/images/figures/shi-lang.jpg` — Qing Fujian naval admiral (50s–60s), sun-darkened weathered coastal face, sturdy grey-flecked beard, Qing conical dark iron naval helmet with modest crimson fringe, dark slate-indigo-and-bronze coastal brigandine and weathered navy sea cloak.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `kangxi` | 康熙帝 / Kangxi Emperor | `public/images/figures/kangxi.jpg` | 平定三藩、收復台灣，亦經歷遷界與展界開海 |
| `wu-sangui` | 吳三桂 / Wu Sangui | `public/images/figures/wu-sangui.jpg` | 鎮守雲南的藩王，1673 年起兵反清（1678 年病逝） |
| `shi-lang` | 施琅 / Shi Lang | `public/images/figures/shi-lang.jpg` | 1683 年攻取澎湖，建議在台灣派官駐軍 |

Every figure ID above exists in `src/data/s2/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/kangxi-sanfan-taiwan/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/kangxi-sanfan-taiwan/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/kangxi-sanfan-taiwan/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/kangxi-sanfan-taiwan/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/kangxi-sanfan-taiwan/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/kangxi-sanfan-taiwan/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s2/comics.json` is wired later, store site-relative paths `images/comics/kangxi-sanfan-taiwan/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `qing-multiethnic` / `unification-golden`, `coastal-evacuation`, timeline `evacuation-1661`, `coastal-evacuation-1669`, `unification-golden-1673`, `wu-hengzhou`, `kunming-falls`, `taiwan-1683`, `taiwan-prefecture`, `unification-golden-1684`, and the referenced figure profiles in `src/data/s2/figures.json`. To cut maritime supplies to coastal resistance, the early Qing imposed coastal evacuation in 1661, forcing villagers in areas such as Xin'an (including Hong Kong) inland; reopening began gradually in 1669. When Kangxi moved to abolish the Three Feudatories, Wu Sangui rebelled in 1673, proclaiming himself emperor at Hengzhou in 1678 before dying that same year; Qing forces took Kunming in 1681. In 1683 Fujian naval commander Shi Lang captured Penghu, leading to Taiwan's recovery; in 1684 Taiwan Prefecture was established under Fujian and maritime customs opened. Do NOT depict Wu Sangui alive in 1681! Classroom-safe, zero gore.

## GitHub handoff

Generate this strip on wave branch `art/s2-wave2-comics`, or on per-comic branch `art/comic-kangxi-sanfan-taiwan` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s2-wave2-prompts-log.md`.

---

## Panel 1 — 遷界與新安展界 / Coastal evacuation and reopening

**File:** `public/images/comics/kangxi-sanfan-taiwan/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1661 年起，清初為截斷海上補給厲行遷界，迫使包括新安（今香港一帶）在內的沿海村民離鄉。至 1669 年起展界，居民才陸續回遷。
**Story beat (zh-CN):** 公元 1661 年起，清初为截断海上补给厉行迁界，迫使包括新安（今香港一带）在内的沿海村民离乡。至 1669 年起展界，居民才陆续回迁。
**Story beat (en):** From 1661 the early Qing enforced coastal evacuation to sever maritime supplies, displacing Xin’an (Hong Kong area) villagers inland until gradual reopening began in 1669.

**Characters and references**

- 康熙帝 — `kangxi.jpg` — warm ochre-gold *jifu*, summer court hat with red tassel.
- Supporting: unnamed coastal villagers carrying bundles along a misty path toward stone coastal boundary hills (no boundary inscriptions).

**Dialogue / overlay cue:** Narration only. Boundary stones stay completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Kangxi in court perspective issuing calm reassessment orders.
- **Centre / right:** coastal Xin’an families returning along misty headland trails beside quiet fishing coves.
- Slate-blue sea mist transitioning to warm ochre.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 2 — 吳三桂起兵反清 / Rebellion of the Three Feudatories

**File:** `public/images/comics/kangxi-sanfan-taiwan/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 吳三桂原為明末邊將，入清後鎮守雲南掌控地方軍政。公元 1673 年清廷決定撤藩，他便起兵反抗，1678 年更在衡州稱帝。
**Story beat (zh-CN):** 吴三桂原为明末边将，入清后镇守云南掌控地方军政。公元 1673 年清廷决定撤藩，他便起兵反抗，1678 年更在衡州称帝。
**Story beat (en):** Former Ming frontier commander Wu Sangui held Yunnan’s military and fiscal control under the Qing. When the court moved to abolish the feudatories in 1673, he rebelled, later claiming the throne at Hengzhou in 1678.

**Characters and references**

- 吳三桂 — `wu-sangui.jpg` — grizzled thick beard, fur-trimmed helmet, ornate bronze-and-crimson heavy brigandine armour.
- Supporting: unnamed frontier cavalry raising plain banners in rugged Yunnan mountain passes.

**Dialogue / overlay cue:** Narration only. Banners stay blank of writing.

**Scene and staging (left / centre / right)**

- **Left:** Wu Sangui gesturing sternly against misty southern peaks.
- **Centre / right:** column of troops winding across high mountain roads.
- Bronze, deep crimson, and stormy grey ink wash.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 康熙平定三藩 / Suppressing the revolt

**File:** `public/images/comics/kangxi-sanfan-taiwan/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 面對歷時八年的三藩之亂，康熙帝統籌調兵遣將。公元 1681 年清軍攻取昆明，平定戰亂，穩固了清廷在南方的統治。
**Story beat (zh-CN):** 面对历时八年的三藩之乱，康熙帝统筹调兵遣将。公元 1681 年清军攻取昆明，平定战乱，稳固了清廷在南方的统治。
**Story beat (en):** Directing campaigns over eight years, the Kangxi Emperor saw Qing armies capture Kunming in 1681, ending the Three Feudatories revolt and securing southern governance.

**Characters and references**

- 康熙帝 — `kangxi.jpg` — lean watchful face, ochre-gold *jifu*.
- Supporting: unnamed Qing officers receiving blank dispatch tubes outside a mountain-flanked gate (do NOT depict Wu Sangui alive — he died in 1678).

**Dialogue / overlay cue:** Narration only. Maps and dispatch tubes stay blank. Zero gore.

**Scene and staging (left / centre / right)**

- **Left:** Kangxi standing composed beside a blank strategic table.
- **Centre / right:** distant misty walls of Kunming opening quietly under clearing dawn clouds.
- Clear warm ochre and slate palette.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 4 — 施琅攻取澎湖 / Shi Lang takes Penghu

**File:** `public/images/comics/kangxi-sanfan-taiwan/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1683 年，熟悉東南海域的福建水師提督施琅率清軍橫渡海峽，攻取澎湖，鄭氏政權其後歸降，台灣納入清朝版圖。
**Story beat (zh-CN):** 公元 1683 年，熟悉东南海域的福建水师提督施琅率清军横渡海峡，攻取澎湖，郑氏政权其后归降，台湾纳入清朝版图。
**Story beat (en):** In 1683 Fujian naval commander Shi Lang crossed the Taiwan Strait and took Penghu. The Zheng regime subsequently surrendered, bringing Taiwan under Qing rule.

**Characters and references**

- 施琅 — `shi-lang.jpg` — weathered coastal face, conical dark iron helmet, slate-indigo-and-bronze coastal brigandine and navy sea cloak.
- Supporting: unnamed Qing sailors maneuvering timber war junks across choppy waves.

**Dialogue / overlay cue:** Narration only. Sails stay blank. Classroom-safe naval mist, zero gore.

**Scene and staging (left / centre / right)**

- **Left:** Shi Lang braced firmly at the bow amidst salt spray.
- **Centre / right:** wooden war junks advancing through turbulent Taiwan Strait dawn haze.
- Slate-indigo sea, weathered bronze, and white spray.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 5 — 設台灣府與開海設關 / Taiwan Prefecture and open ports

**File:** `public/images/comics/kangxi-sanfan-taiwan/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1684 年，施琅陳述台灣海防價值後，清廷設台灣府隸屬福建，並開海設關，東南沿海貿易逐步恢復。
**Story beat (zh-CN):** 公元 1684 年，施琅陈述台湾海防价值后，清廷设台湾府隶属福建，并开海设关，东南沿海贸易逐步恢复。
**Story beat (en):** Following Shi Lang’s advice on coastal defence, the Qing created Taiwan Prefecture under Fujian in 1684 and opened maritime customs, reviving southeastern coastal trade.

**Characters and references**

- 康熙帝 — `kangxi.jpg` — warm ochre-gold imperial robe.
- 施琅 — `shi-lang.jpg` — slate-indigo coastal armour/cloak.
- Supporting: distant harbour merchant vessels sailing cleanly past customs piers.

**Dialogue / overlay cue:** Narration only. Memorial scrolls and harbour flags stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Kangxi approving the blank memorial presented calmly.
- **Right:** Shi Lang bowing beside a bright maritime horizon cueing trade revival.
- Sharp contrast between imperial gold and naval indigo.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.
