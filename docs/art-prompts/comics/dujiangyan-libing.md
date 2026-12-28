# Comic panel spec — `dujiangyan-libing`

李冰修築都江堰（約公元前 256 年） / Li Bing Builds Dujiangyan (c. 256 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 2 portraits are specified in [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md) and must be generated on `art/s1-wave2-portraits` before this comic is drawn. If a Wave 1 portrait is also required, reuse the file already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/li-bing.jpg` — Qin Shu governor, weathered face, short beard, black Qin cap, teal-grey field robes, blank tally and surveying staff. Distinct from Shi Lu.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `li-bing` | 李冰 / Li Bing | `public/images/figures/li-bing.jpg` | 秦國蜀守，主持岷江水利 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/dujiangyan-libing/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/dujiangyan-libing/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/dujiangyan-libing/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/dujiangyan-libing/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/dujiangyan-libing/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/dujiangyan-libing/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/dujiangyan-libing/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `spring-autumn-warring-states` / `reforms` and the Li Bing profile. Qin took Shu in 316 BCE. About 256 BCE Li Bing directed works that split and diverted the Min River onto the Chengdu plain, reducing floods and watering fields. Later generations kept repairing the system. Do not invent a precise engineering diagram with labels.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave2-comics`, or on per-comic branch `art/comic-dujiangyan-libing` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave2-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 岷江水患 / Min River floods and drought

**File:** `public/images/comics/dujiangyan-libing/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 岷江出山進入成都平原，雨季水大，旱時農田又缺水。
**Story beat (zh-CN):** 岷江出山进入成都平原，雨季水大，旱时农田又缺水。
**Story beat (en):** The Min River leaves the mountains for the Chengdu plain. Wet-season floods alternate with dry-season shortages.

**Characters and references**

- Supporting: Shu farmers, varied faces.
- 李冰 may appear small, matching `li-bing.jpg`.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** flooded fields.
- **Right:** cracked dry plots.
- Mountain gorge behind.

**Overlay safe zones**

- Narration: top-centre — sky.
- No named bubble required.
- Bottom caption strip quiet.

---

## Panel 2 — 李冰勘察 / Li Bing surveys the river

**File:** `public/images/comics/dujiangyan-libing/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 秦國蜀守李冰主持工程。他先察看江水流向和地勢。
**Story beat (zh-CN):** 秦国蜀守李冰主持工程。他先察看江水流向和地势。
**Story beat (en):** Li Bing, Qin’s governor of Shu, directs the works. He first studies the river’s course and the land.

**Characters and references**

- 李冰 — `li-bing.jpg` — surveying staff and blank tally.
- Supporting: Qin-Shu workmen, varied faces; none copy Li Bing.

**Dialogue / overlay cue:** Narration only. No labelled map.

**Scene and staging (left / centre / right)**

- **Left / centre:** Li Bing on the riverbank.
- **Right:** the Min gorge.
- Open sky.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 分水魚嘴 / Splitting the river

**File:** `public/images/comics/dujiangyan-libing/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 工程把岷江一部分河水引入成都平原。分水既能減洪，也能灌溉。
**Story beat (zh-CN):** 工程把岷江一部分河水引入成都平原。分水既能减洪，也能灌溉。
**Story beat (en):** The works divert part of the Min onto the Chengdu plain. Splitting the flow reduces floods and feeds irrigation.

**Characters and references**

- 李冰 — `li-bing.jpg` — directing the divide.
- Supporting: labourers with baskets and timber, varied faces.

**Dialogue / overlay cue:** Narration only. No modern labels on the weir.

**Scene and staging (left / centre / right)**

- **Centre:** a fish-mouth-like divide in the river, water splitting left and right.
- **Left:** Li Bing.
- Stone and timber works.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 4 — 灌溉平原 / Watering the plain

**File:** `public/images/comics/dujiangyan-libing/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 河水流到較遠的農田，農業增產，秦有較充足的糧源。
**Story beat (zh-CN):** 河水流到较远的农田，农业增产，秦有较充足的粮源。
**Story beat (en):** Water reaches farther fields. Farm output rises, giving Qin a stronger grain base.

**Characters and references**

- 李冰 — `li-bing.jpg` — watching channels.
- Supporting: farmers opening field inlets, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Li Bing.
- **Centre-right:** green Chengdu-plain fields and channels.
- Open sky.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 5 — 後世維修 / Later maintenance

**File:** `public/images/comics/dujiangyan-libing/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 都江堰經後世不斷維修，至今仍有作用。讀工程時要記得後代也參與修護。
**Story beat (zh-CN):** 都江堰经后世不断维修，至今仍有作用。读工程时要记得后代也参与修护。
**Story beat (en):** Later generations kept repairing Dujiangyan, and the system still works. Later maintenance is part of the story.

**Characters and references**

- No need to show Li Bing. If he appears, match the portrait and keep him in the Qin moment, not a modern scene.

**Dialogue / overlay cue:** Narration only. Avoid modern tourist signage.

**Scene and staging (left / centre / right)**

- **Centre:** the working weir and channels.
- **Left / right:** quiet banks.
- No text on stones.

**Overlay safe zones**

- Narration: top strip.
- No speech bubble required.
- Bottom caption strip quiet.
