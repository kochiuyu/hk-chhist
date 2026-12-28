# Comic panel spec — `cailun-papermaking`

蔡倫改進造紙術（約公元 105 年） / Cai Lun Improves Papermaking (c. 105 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-portraits-spec.md`](../portraits/s1-portraits-spec.md).

## Prerequisite

Use the canonical portraits already on `main` in `public/images/figures/<id>.jpg` as visual character references so every named figure looks identical to their Figures page portrait. Wave 1 portraits for this strip are already merged; do not wait for Wave 2.

Required references for this strip:

- `public/images/figures/cai-lun.jpg` — meticulous court official, clean-shaven, black gauze jinxian guan, plum-grey robes, holding a pale blank sheet.
- `public/images/figures/emperor-he-han.jpg` — youthful Eastern Han emperor, clean-shaven, red-gold cap ornaments, crimson and dark-blue robes.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `cai-lun` | 蔡倫 / Cai Lun | `public/images/figures/cai-lun.jpg` | 東漢改進造紙的官員 |
| `emperor-he-han` | 漢和帝 / Emperor He of Han | `public/images/figures/emperor-he-han.jpg` | 蔡倫呈報造紙時的東漢皇帝 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/cailun-papermaking/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/cailun-papermaking/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/cailun-papermaking/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/cailun-papermaking/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/cailun-papermaking/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/cailun-papermaking/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/cailun-papermaking/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `han-politics-exchange` / `han-extended` and both profiles. Paper already existed in Western Han. About 105 CE Cai Lun reported a method using bark, hemp waste, rags, and fishing nets. Emperor He reigned 88–106 CE. Do not claim Cai Lun invented paper from nothing.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave1-comics`, or on per-comic branch `art/comic-cailun-papermaking` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave1-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 簡帛不便 / Bamboo, wood, and silk

**File:** `public/images/comics/cailun-papermaking/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 西漢已有紙張。此前文書多用竹木簡或縑帛，笨重或昂貴。
**Story beat (zh-CN):** 西汉已有纸张。此前文书多用竹木简或缣帛，笨重或昂贵。
**Story beat (en):** Paper already existed in Western Han. Earlier documents often used heavy bamboo or wooden slips, or costly silk.

**Characters and references**

- Supporting only: Eastern Han clerks carrying blank slips and silk rolls; none should look like Cai Lun.
- 蔡倫 may appear small, matching `cai-lun.jpg`.

**Dialogue / overlay cue:** Narration only. Slips stay blank.

**Scene and staging (left / centre / right)**

- **Left:** stacks of blank bamboo slips.
- **Centre:** a clerk lifting a heavy bundle.
- **Right:** a silk roll, unmarked.

**Overlay safe zones**

- Narration: top-left — workshop shadow.
- No named bubble required.
- Bottom caption strip quiet.

---

## Panel 2 — 收集原料 / Gathering materials

**File:** `public/images/comics/cailun-papermaking/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 蔡倫用樹皮、麻頭、破布和漁網等材料造紙，原料較容易找到。
**Story beat (zh-CN):** 蔡伦用树皮、麻头、破布和渔网等材料造纸，原料较容易找到。
**Story beat (en):** Cai Lun uses bark, hemp waste, rags, and fishing nets — materials easier to find.

**Characters and references**

- 蔡倫 — `cai-lun.jpg` — inspecting bark, rags, and nets.
- Supporting: workshop helpers, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** Cai Lun with baskets of bark and old nets.
- **Right:** helpers sorting rags.
- Eastern Han workshop.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left for 蔡倫.

---

## Panel 3 — 漚煮成漿 / Pulping

**File:** `public/images/comics/cailun-papermaking/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 工匠把材料製成紙漿。
**Story beat (zh-CN):** 工匠把材料制成纸浆。
**Story beat (en):** Workers beat and cook the materials into pulp.

**Characters and references**

- 蔡倫 — `cai-lun.jpg` — supervising vats.
- Supporting: pulp workers, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** steaming vats and pulp.
- **Left:** Cai Lun.
- No labels on vats.

**Overlay safe zones**

- Narration: top-left — steam and wall.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 4 — 抄紙晾乾 / Lifting and drying sheets

**File:** `public/images/comics/cailun-papermaking/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 把紙漿抄成薄片，晾乾成紙。
**Story beat (zh-CN):** 把纸浆抄成薄片，晾干成纸。
**Story beat (en):** A thin layer is lifted from the vat and dried into a sheet.

**Characters and references**

- 蔡倫 — `cai-lun.jpg` — holding a fresh blank sheet.
- Supporting: workers hanging blank sheets to dry.

**Dialogue / overlay cue:** Narration only. Sheets stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Cai Lun with a pale blank sheet.
- **Right:** drying racks of blank paper.
- Soft workshop light.

**Overlay safe zones**

- Narration: top-right — wall above the racks.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 5 — 呈報朝廷 / Reporting to Emperor He

**File:** `public/images/comics/cailun-papermaking/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 約公元105年，蔡倫向朝廷呈報改良造紙的方法。漢和帝在位期間此事見於《後漢書》。
**Story beat (zh-CN):** 约公元105年，蔡伦向朝廷呈报改良造纸的方法。汉和帝在位期间此事见于《后汉书》。
**Story beat (en):** About 105 CE Cai Lun reports the improved method to the court. The Book of the Later Han places this in Emperor He’s reign.

**Characters and references**

- 蔡倫 — `cai-lun.jpg` — presenting blank sheets.
- 漢和帝 — `emperor-he-han.jpg`.
- Supporting: Luoyang courtiers, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Emperor He.
- **Right:** Cai Lun offering blank paper.
- Eastern Han hall.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left for 漢和帝 and lower-right for 蔡倫.
