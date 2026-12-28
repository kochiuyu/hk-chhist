# Comic panel spec — `mengtian-great-wall`

蒙恬北擊匈奴與築長城（公元前 215–212 年） / Meng Tian Strikes North and Builds the Wall (215–212 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 2 portraits are specified in [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md) and must be generated on `art/s1-wave2-portraits` before this comic is drawn. If a Wave 1 portrait is also required, reuse the file already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/meng-tian.jpg` — veteran Qin commander, square weathered face, short beard, bronze helmet, iron lamellar, ochre cloak.
- `public/images/figures/qin-shi-huang.jpg` — already on `main`. In 215–212 BCE he is in his 40s; keep the canonical First Emperor face, imperial mianguan.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `meng-tian` | 蒙恬 / Meng Tian | `public/images/figures/meng-tian.jpg` | 秦北方將領，築城與直道 |
| `qin-shi-huang` | 秦始皇 / Qin Shi Huang | `public/images/figures/qin-shi-huang.jpg` | 命蒙恬北守並開直道 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/mengtian-great-wall/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/mengtian-great-wall/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/mengtian-great-wall/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/mengtian-great-wall/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/mengtian-great-wall/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/mengtian-great-wall/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/mengtian-great-wall/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `qin-unification` and both profiles. Timeline: 215 BCE Meng Tian campaigns against the Xiongnu, Qin takes parts of the Ordos, and walls are built and linked. 212 BCE Meng Tian is ordered to open the Straight Road from Guanzhong to Jiuyuan. Meng Tian died in 210 BCE. Labour burdens belong in the story. Qin Shi Huang’s portrait is already on `main`.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave2-comics`, or on per-comic branch `art/comic-mengtian-great-wall` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave2-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 始皇北顧 / The emperor looks north

**File:** `public/images/comics/mengtian-great-wall/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 秦統一後要守衛北方農牧交界。秦始皇命蒙恬北擊匈奴。
**Story beat (zh-CN):** 秦统一后要守卫北方农牧交界。秦始皇命蒙恬北击匈奴。
**Story beat (en):** After unification Qin must guard the northern farming–pastoral frontier. The First Emperor orders Meng Tian north against the Xiongnu.

**Characters and references**

- 秦始皇 — `qin-shi-huang.jpg`.
- 蒙恬 — `meng-tian.jpg`.
- Supporting: Xianyang officers.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Qin Shi Huang.
- **Right:** Meng Tian receiving the order.
- Blank slips only.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left for 秦始皇 and lower-right for 蒙恬.

---

## Panel 2 — 收復河套 / Campaign in the Ordos

**File:** `public/images/comics/mengtian-great-wall/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前215年，秦軍奪取河套部分地區。
**Story beat (zh-CN):** 公元前215年，秦军夺取河套部分地区。
**Story beat (en):** In 215 BCE Qin takes parts of the Ordos.

**Characters and references**

- 蒙恬 — `meng-tian.jpg` — commanding.
- Supporting: Qin infantry and cavalry; Xiongnu riders as a distinct steppe group.

**Dialogue / overlay cue:** Narration only. Classroom-safe battle.

**Scene and staging (left / centre / right)**

- **Left / centre:** Meng Tian on the northern ridge.
- **Right:** Yellow River loop and grassland.
- Blank banners.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 連接長城 / Linking the walls

**File:** `public/images/comics/mengtian-great-wall/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 秦軍修築和連接長城，徵發大量人力。
**Story beat (zh-CN):** 秦军修筑和连接长城，征发大量人力。
**Story beat (en):** Qin builds and joins wall sections, drafting large numbers of workers.

**Characters and references**

- 蒙恬 — `meng-tian.jpg` — inspecting rammed-earth and stone wall works.
- Supporting: wall labourers, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** workers joining wall segments on a ridge.
- **Left:** Meng Tian.
- Cold northern sky.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 4 — 開闢直道 / The Straight Road

**File:** `public/images/comics/mengtian-great-wall/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前212年，蒙恬奉命開山填谷，修築關中通往九原的直道，以便傳令和運糧。
**Story beat (zh-CN):** 公元前212年，蒙恬奉命开山填谷，修筑关中通往九原的直道，以便传令和运粮。
**Story beat (en):** In 212 BCE Meng Tian is ordered to cut hills and fill valleys for the Straight Road from Guanzhong to Jiuyuan, speeding orders and supplies.

**Characters and references**

- 蒙恬 — `meng-tian.jpg`.
- Supporting: road crews, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Meng Tian on the new road cut.
- **Right:** the road running north.
- Open sky.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 5 — 戍守與徭役 / Garrison and labour

**File:** `public/images/comics/mengtian-great-wall/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 駐守邊境需要糧食和人員。築城築路的利益和負擔落在不同人身上。
**Story beat (zh-CN):** 驻守边境需要粮食和人员。筑城筑路的利益和负担落在不同人身上。
**Story beat (en):** Frontier garrisons needed grain and men. The gains and the burdens of walls and roads fell on different people.

**Characters and references**

- 蒙恬 — `meng-tian.jpg` — on the wall.
- Supporting: weary labourers and garrison soldiers, two distinct groups.

**Dialogue / overlay cue:** Narration only. Classroom-safe hardship.

**Scene and staging (left / centre / right)**

- **Left:** labourers hauling earth.
- **Right:** Meng Tian and garrison troops.
- Show both defence and cost.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplate lower-right for 蒙恬.
