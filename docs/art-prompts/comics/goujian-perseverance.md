# Comic panel spec — `goujian-perseverance`

越王勾踐臥薪嘗膽（公元前 494–473 年） / King Goujian of Yue Endures Defeat and Rebuilds (494–473 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 2 portraits are specified in [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md) and must be generated on `art/s1-wave2-portraits` before this comic is drawn. If a Wave 1 portrait is also required, reuse the file already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/goujian.jpg` — lean Yue king, weathered southern face, short beard, teal-ochre Yue robes, practical cap.
- `public/images/figures/fuchai.jpg` — proud Wu king, broader face, groomed beard, indigo-gold brocade. Distinct from Goujian.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `goujian` | 勾踐 / Goujian | `public/images/figures/goujian.jpg` | 敗於吳後重整越國，最終滅吳 |
| `fuchai` | 吳王夫差 / King Fuchai of Wu | `public/images/figures/fuchai.jpg` | 困勾踐於會稽，後北上爭霸 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/goujian-perseverance/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/goujian-perseverance/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/goujian-perseverance/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/goujian-perseverance/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/goujian-perseverance/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/goujian-perseverance/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/goujian-perseverance/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `spring-autumn-warring-states` / `case-studies` and both profiles. Fuchai reigned 495–473 BCE; Goujian 496–465 BCE. In 494 BCE Wu trapped Goujian at Kuaiji. Goujian later rebuilt Yue. Fuchai campaigned north and dispersed Wu’s strength. Yue destroyed Wu in 473 BCE. Later people used 臥薪嘗膽 for Goujian’s endurance; the Shiji records tasting gall. Do not treat the firewood story as the whole explanation of Yue’s victory. Fan Li and Wen Zhong have no figure IDs.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave2-comics`, or on per-comic branch `art/comic-goujian-perseverance` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave2-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 會稽之困 / Trapped at Kuaiji

**File:** `public/images/comics/goujian-perseverance/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前494年，吳王夫差在會稽困住越王勾踐。
**Story beat (zh-CN):** 公元前494年，吴王夫差在会稽困住越王勾践。
**Story beat (en):** In 494 BCE Fuchai of Wu traps Goujian of Yue at Kuaiji.

**Characters and references**

- 勾踐 — `goujian.jpg` — defeated, same face.
- 夫差 — `fuchai.jpg` — victorious, richer dress.
- Supporting: Wu and Yue soldiers as two distinct groups.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Goujian on Kuaiji.
- **Right:** Fuchai with Wu troops.
- Southern hills.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left for 勾踐 and lower-right for 吳王夫差.

---

## Panel 2 — 入吳服役 / Service in Wu

**File:** `public/images/comics/goujian-perseverance/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 勾踐敗後入吳。史書記他忍辱保全越國。
**Story beat (zh-CN):** 勾践败后入吴。史书记他忍辱保全越国。
**Story beat (en):** After the defeat Goujian goes to Wu. The histories record his endurance in order to preserve Yue.

**Characters and references**

- 勾踐 — `goujian.jpg` — humbler dress, same face.
- 夫差 — `fuchai.jpg` — in the Wu palace.
- Supporting: Wu attendants.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Goujian in Wu.
- **Right:** Fuchai.
- Wu palace dusk.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplates lower-left and lower-right.

---

## Panel 3 — 歸越生聚 / Return and rebuilding

**File:** `public/images/comics/goujian-perseverance/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 勾踐回到越國後重新積聚國力。後人以「臥薪嘗膽」形容他的忍耐和決心；滅吳還要看國力、時機和夫差北上。
**Story beat (zh-CN):** 勾践回到越国后重新积聚国力。后人以「卧薪尝胆」形容他的忍耐和决心；灭吴还要看国力、时机和夫差北上。
**Story beat (en):** Goujian returns and rebuilds Yue’s strength. Later tradition uses “sleeping on brushwood and tasting gall”; victory also depended on resources, timing, and Fuchai’s northern campaigns.

**Characters and references**

- 勾踐 — `goujian.jpg` — working among Yue farmers or tasting gall as the Shiji motif.
- Supporting: Yue farmers and soldiers, varied faces.

**Dialogue / overlay cue:** Narration only. Do not invent a speech.

**Scene and staging (left / centre / right)**

- **Left / centre:** Goujian in Yue, teal robes, among fields and boats.
- **Right:** stored grain and training yards.
- Reed-and-river haze.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 4 — 夫差北上 / Fuchai looks north

**File:** `public/images/comics/goujian-perseverance/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 夫差其後北上爭霸，軍力分散。
**Story beat (zh-CN):** 夫差其后北上争霸，军力分散。
**Story beat (en):** Fuchai later campaigns north for hegemony and disperses Wu’s forces.

**Characters and references**

- 夫差 — `fuchai.jpg` — proud, leading a northern expedition.
- Supporting: Wu troops, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** Fuchai on the northern march.
- **Right:** Wu river fleet left thinner at home.
- Open sky.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left for 吳王夫差.

---

## Panel 5 — 越滅吳 / Yue conquers Wu

**File:** `public/images/comics/goujian-perseverance/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前473年，越王勾踐滅吳，改變長江下游的勢力分佈。
**Story beat (zh-CN):** 公元前473年，越王勾践灭吴，改变长江下游的势力分布。
**Story beat (en):** In 473 BCE Goujian conquers Wu and shifts power in the lower Yangzi.

**Characters and references**

- 勾踐 — `goujian.jpg`.
- 夫差 — `fuchai.jpg` — defeated, same face, classroom-safe.
- Supporting: Yue troops.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Goujian entering the Wu centre.
- **Right:** Fuchai’s fallen banners, blank.
- River dusk.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left for 勾踐 and lower-right for 吳王夫差.
