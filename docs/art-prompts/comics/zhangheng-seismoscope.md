# Comic panel spec — `zhangheng-seismoscope`

張衡發明候風地動儀（公元 132 年） / Zhang Heng Makes the Seismoscope (132 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 2 portraits are specified in [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md) and must be generated on `art/s1-wave2-portraits` before this comic is drawn. If a Wave 1 portrait is also required, reuse the file already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/zhang-heng.jpg` — Eastern Han scholar-official, grey-streaked beard, jinxian guan, plum-grey robes. Distinct from Cai Lun.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `zhang-heng` | 張衡 / Zhang Heng | `public/images/figures/zhang-heng.jpg` | 東漢科學家，製渾天儀與地動儀 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/zhangheng-seismoscope/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/zhangheng-seismoscope/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/zhangheng-seismoscope/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/zhangheng-seismoscope/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/zhangheng-seismoscope/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/zhangheng-seismoscope/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/zhangheng-seismoscope/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `han-politics-exchange` / `han-extended` and the Zhang Heng profile. Zhang Heng lived 78–139 CE. Timeline: in 132 CE he made the seismoscope. He also made an armillary sphere to demonstrate heavenly motion. The seismoscope indicated the direction of a distant earthquake. Do not invent a modern labelled diagram or claim a surviving original instrument.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave2-comics`, or on per-comic branch `art/comic-zhangheng-seismoscope` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave2-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 觀測天象 / Watching the heavens

**File:** `public/images/comics/zhangheng-seismoscope/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 張衡研製渾天儀，用來演示天體運行。
**Story beat (zh-CN):** 张衡研制浑天仪，用来演示天体运行。
**Story beat (en):** Zhang Heng makes an armillary sphere to demonstrate the motion of the heavens.

**Characters and references**

- 張衡 — `zhang-heng.jpg` — with a blank bronze ring instrument.
- Supporting: observatory assistants, varied faces.

**Dialogue / overlay cue:** Narration only. No star labels or characters on the instrument.

**Scene and staging (left / centre / right)**

- **Left / centre:** Zhang Heng with the armillary rings.
- **Right:** night sky.
- Luoyang observatory dusk.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 2 — 籌思地動 / Thinking about distant quakes

**File:** `public/images/comics/zhangheng-seismoscope/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 遠方地震傳到京師往往已遲。張衡要製作能察覺遠方地震方向的儀器。
**Story beat (zh-CN):** 远方地震传到京师往往已迟。张衡要制作能察觉远方地震方向的仪器。
**Story beat (en):** News of a distant earthquake often reached the capital late. Zhang Heng works on an instrument that can show the direction of such a shock.

**Characters and references**

- 張衡 — `zhang-heng.jpg` — sketching with unmarked rods and bronze parts.
- Supporting: metalworkers, varied faces.

**Dialogue / overlay cue:** Narration only. Sketches stay blank of writing.

**Scene and staging (left / centre / right)**

- **Centre:** Zhang Heng among bronze parts.
- Workshop light.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 3 — 候風地動儀 / The seismoscope

**File:** `public/images/comics/zhangheng-seismoscope/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元132年，張衡製作候風地動儀。外形可表現為銅尊與八方龍頭、蟾蜍，但器上不要寫字。
**Story beat (zh-CN):** 公元132年，张衡制作候风地动仪。外形可表现为铜尊与八方龙头、蟾蜍，但器上不要写字。
**Story beat (en):** In 132 CE Zhang Heng makes the seismoscope. It may appear as a bronze vessel with dragons and toads in eight directions, with no writing on the vessel.

**Characters and references**

- 張衡 — `zhang-heng.jpg` — beside the finished instrument.
- Supporting: court observers.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** the bronze seismoscope, dragons and toads, blank of characters.
- **Left:** Zhang Heng.
- Hall interior.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 4 — 龍口吐珠 / A ball falls

**File:** `public/images/comics/zhangheng-seismoscope/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 儀器察覺遠方震動後，一方龍口吐珠，指示方向。
**Story beat (zh-CN):** 仪器察觉远方震动后，一方龙口吐珠，指示方向。
**Story beat (en):** When the instrument senses a distant shock, a ball drops from one dragon mouth and shows a direction.

**Characters and references**

- 張衡 — `zhang-heng.jpg` — watching the fallen ball.
- Supporting: astonished officials, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** one dragon releasing a ball into a toad’s mouth.
- **Left:** Zhang Heng.
- Keep faces out of the top strip.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 5 — 兩儀分工 / Two instruments, two jobs

**File:** `public/images/comics/zhangheng-seismoscope/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 渾天儀演示天體運行，地動儀指示遠方地震方向。兩器用途不同。
**Story beat (zh-CN):** 浑天仪演示天体运行，地动仪指示远方地震方向。两器用途不同。
**Story beat (en):** The armillary sphere shows heavenly motion; the seismoscope indicates a distant earthquake’s direction. The two instruments do different jobs.

**Characters and references**

- 張衡 — `zhang-heng.jpg`.
- Both instruments visible, unmarked.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** armillary sphere.
- **Right:** seismoscope.
- **Centre:** Zhang Heng between them.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.
