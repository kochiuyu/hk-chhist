# Comic panel spec — `three-visits-cottage`

三顧草廬（赤壁之戰前） / Three Visits to the Thatched Cottage (before Red Cliffs)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-portraits-spec.md`](../portraits/s1-portraits-spec.md).

## Prerequisite

Use the canonical portraits already on `main` in `public/images/figures/<id>.jpg` as visual character references so every named figure looks identical to their Figures page portrait. Wave 1 portraits for this strip are already merged; do not wait for Wave 2.

Required references for this strip:

- `public/images/figures/liu-bei.jpg` — warm dignified leader, long earlobes, neat beard, dark-green gold-trimmed robes.
- `public/images/figures/zhuge-liang.jpg` — calm strategist, late 20s, light goatee, lun-jin cap, white robes, white feather fan. In 208 CE he is still young.
- `public/images/figures/guan-yu.jpg` — ruddy complexion, phoenix eyes, long black beard, green headscarf, emerald robe over bronze armour.
- `public/images/figures/zhang-fei.jpg` — round glaring eyes, wild black beard, iron armour, leopard trim, red sash. Must not share Guan Yu’s face or beard.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `liu-bei` | 劉備 / Liu Bei | `public/images/figures/liu-bei.jpg` | 多次拜訪諸葛亮 |
| `zhuge-liang` | 諸葛亮 / Zhuge Liang | `public/images/figures/zhuge-liang.jpg` | 隆中隱居的謀士 |
| `guan-yu` | 關羽 / Guan Yu | `public/images/figures/guan-yu.jpg` | 隨劉備拜訪 |
| `zhang-fei` | 張飛 / Zhang Fei | `public/images/figures/zhang-fei.jpg` | 隨劉備拜訪 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/three-visits-cottage/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/three-visits-cottage/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/three-visits-cottage/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/three-visits-cottage/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/three-visits-cottage/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/three-visits-cottage/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/three-visits-cottage/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in the four profiles and S1 visuals that gloss 三顧 as Liu Bei’s repeated visits asking Zhuge Liang to help. The Records of the Three Kingdoms records the visits; later fiction elaborates them. Place the episode before the 208 CE Red Cliffs campaign. Do not invent a year that the site timeline does not give, and do not use Romance-only quotations.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave1-comics`, or on per-comic branch `art/comic-three-visits-cottage` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave1-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 求賢 / Seeking a strategist

**File:** `public/images/comics/three-visits-cottage/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 赤壁之戰前，劉備輾轉依附，急需謀士。他聽說諸葛亮隱居隆中。
**Story beat (zh-CN):** 赤壁之战前，刘备辗转依附，急需谋士。他听说诸葛亮隐居隆中。
**Story beat (en):** Before Red Cliffs, Liu Bei has moved among patrons and needs a strategist. He hears that Zhuge Liang lives quietly at Longzhong.

**Characters and references**

- 劉備 — `liu-bei.jpg`.
- 關羽 — `guan-yu.jpg`.
- 張飛 — `zhang-fei.jpg`.
- Supporting: a local informant as an unnamed extra.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Liu Bei.
- **Centre:** Guan Yu.
- **Right:** Zhang Fei.
- The three must be instantly distinct: green robes / long black beard / wild beard and leopard trim.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates along the lower edge, spaced so faces stay clear.

---

## Panel 2 — 一顧不遇 / First visit: not at home

**File:** `public/images/comics/three-visits-cottage/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 劉備第一次到草廬，諸葛亮不在。
**Story beat (zh-CN):** 刘备第一次到草庐，诸葛亮不在。
**Story beat (en):** On the first visit Zhuge Liang is not at the cottage.

**Characters and references**

- 劉備 — `liu-bei.jpg` — waiting at the thatched gate.
- 關羽、張飛 behind him.
- Supporting: a cottage boy or farmer, unnamed, unlike the four leads.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** the three visitors.
- **Right:** empty thatched cottage, blank door.
- Longzhong hills.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left for 劉備.

---

## Panel 3 — 再訪仍虛 / Second visit

**File:** `public/images/comics/three-visits-cottage/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 劉備再次前往，仍未見到諸葛亮。
**Story beat (zh-CN):** 刘备再次前往，仍未见到诸葛亮。
**Story beat (en):** Liu Bei goes again and still does not meet Zhuge Liang.

**Characters and references**

- 劉備 — `liu-bei.jpg`.
- 關羽、張飛.
- Supporting: a different unnamed household member, not a copy of Zhuge Liang.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** Liu Bei at the fence, patient.
- **Right:** Zhang Fei impatient, Guan Yu restraining him — keep both faces distinct.
- Same cottage, different weather or time of day.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplates lower-left for 劉備.

---

## Panel 4 — 三顧得見 / Third visit: the meeting

**File:** `public/images/comics/three-visits-cottage/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 第三次拜訪，劉備見到諸葛亮。
**Story beat (zh-CN):** 第三次拜访，刘备见到诸葛亮。
**Story beat (en):** On the third visit Liu Bei meets Zhuge Liang.

**Characters and references**

- 劉備 — `liu-bei.jpg`.
- 諸葛亮 — `zhuge-liang.jpg` — lun-jin, white robes, feather fan.
- 關羽、張飛 wait outside or at the edge.

**Dialogue / overlay cue:** Narration only. Do not invent a Longzhong dialogue quotation.

**Scene and staging (left / centre / right)**

- **Left:** Liu Bei bowing.
- **Right:** Zhuge Liang with fan.
- Cottage interior, blank slips, no writing.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left for 劉備 and lower-right for 諸葛亮.

---

## Panel 5 — 出山相助 / Zhuge Liang agrees to help

**File:** `public/images/comics/three-visits-cottage/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 諸葛亮答應出山相助。此後劉備有了重要謀士，為赤壁前後的聯合與立國準備條件。
**Story beat (zh-CN):** 诸葛亮答应出山相助。此后刘备有了重要谋士，为赤壁前后的联合与立国准备条件。
**Story beat (en):** Zhuge Liang agrees to leave the cottage and help. Liu Bei now has a chief strategist before the Red Cliffs years.

**Characters and references**

- 諸葛亮 — `zhuge-liang.jpg` — leaving with fan and blank bundle.
- 劉備 — `liu-bei.jpg`.
- 關羽、張飛.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** Zhuge Liang and Liu Bei walking from the cottage.
- **Right:** Guan Yu and Zhang Fei with horses.
- Open hill sky.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplates lower-left for 諸葛亮 and lower-right for 劉備.
