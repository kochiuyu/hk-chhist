# Comic panel spec — `wenjing-reign`

文景之治與休養生息（公元前 180–前 141 年） / The Wen–Jing Recovery (180–141 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave3-portraits-spec.md`](../portraits/s1-wave3-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 3 portraits are specified in [`s1-wave3-portraits-spec.md`](../portraits/s1-wave3-portraits-spec.md) and must be generated on `art/s1-wave3-portraits` before this comic is drawn. Do not invent a second face for any named figure.
    10|
Required references for this strip:

- `public/images/figures/emperor-wen-han.jpg` — milder older recovery emperor, neat short beard, quieter Han *mianguan*, muted black-and-ochre robes. Distinct from Jing and from Emperor Wu.
- `public/images/figures/emperor-jing-han.jpg` — younger firmer successor, shorter beard, darker crimson-black robes, tenser gaze. Distinct from Wen.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
    20|| `emperor-wen-han` | 漢文帝 / Emperor Wen of Han | `public/images/figures/emperor-wen-han.jpg` | 文景之治開端，減輕田租、節省開支 |
| `emperor-jing-han` | 漢景帝 / Emperor Jing of Han | `public/images/figures/emperor-jing-han.jpg` | 延續休養生息，並平定七國之亂 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/wenjing-reign/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
    30|| --- | --- | --- |
| 1 | `public/images/comics/wenjing-reign/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/wenjing-reign/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/wenjing-reign/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/wenjing-reign/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/wenjing-reign/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/wenjing-reign/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style
    40|
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, seals, coins, plaques, oracle bones, paper sheets, and palace signs stay **blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, monks, sailors) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
    50|- Classroom-safe: no graphic gore. Battle damage may show torn cloth, smoke, and a wounded stance.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.
    60|
These comics are not yet wired in `src/data/s1/comics.json`. The zone notes below are drafting guides for Antigravity, not locked overlay coordinates.

## Historical grounding

Grounded in `han-politics-exchange` / `han-founding-wu`, timeline `han-founding-wu-180bc` and `han-founding-wu-154bc`, and both profiles. Liu Bang founded Western Han in 202 BCE. Early Han fields lay idle. Under Emperors Wen and Jing the court cut land taxes and restrained spending so farming families could recover. Emperor Wen reigned 180–157 BCE; Emperor Jing reigned 157–141 BCE. Early Han kings held large domains. When Jing reduced those lands, Wu, Chu and five other kingdoms rebelled in 154 BCE. After the revolt failed, the court took greater control of the kingdoms. Farm recovery did not mean the kings accepted tighter control. Do not invent tax edict quotations.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave3-comics`, or on per-comic branch `art/comic-wenjing-reign` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave3-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 漢初荒田 / Idle fields after war

**File:** `public/images/comics/wenjing-reign/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 秦末戰亂使不少田地荒廢。漢初戶口減少，農戶需要時間恢復耕作。
**Story beat (zh-CN):** 秦末战乱使不少田地荒废。汉初户口减少，农户需要时间恢复耕作。
**Story beat (en):** War had left fields untended. Early Han households needed time to farm again.

**Characters and references**

- Supporting: unnamed farming families, varied ages.
- 漢文帝 may appear small at a field edge, matching `emperor-wen-han.jpg`.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** idle fields and a few returning farmers.
- **Left:** Wen if present.
- Open sky.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left if 漢文帝 appears.

---

## Panel 2 — 文帝輕徭薄賦 / Emperor Wen eases burdens

**File:** `public/images/comics/wenjing-reign/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 文帝在位期間，朝廷減輕田租、節省開支，讓農民休養生息。農戶可留下較多糧食作口糧和種子。
**Story beat (zh-CN):** 文帝在位期间，朝廷减轻田租、节省开支，让农民休养生息。农户可留下较多粮食作口粮和种子。
**Story beat (en):** Under Emperor Wen the court cut land taxes and restrained spending. Farmers could keep more grain for food and seed.

**Characters and references**

- 漢文帝 — `emperor-wen-han.jpg` — quiet court robes.
- Supporting: unnamed officials and farmers receiving grain, varied faces.

**Dialogue / overlay cue:** Narration only. Do not write tax figures on slips.

**Scene and staging (left / centre / right)**

- **Left:** Wen in a restrained Chang’an hall.
- **Right:** farmers with grain jars.
- Blank tallies.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 景帝延續恢復 / Emperor Jing continues the recovery

**File:** `public/images/comics/wenjing-reign/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 景帝延續休養生息，農業恢復，國庫逐漸充實。文景之治為後來的積蓄奠下基礎。
**Story beat (zh-CN):** 景帝延续休养生息，农业恢复，国库逐渐充实。文景之治为后来的积蓄奠下基础。
**Story beat (en):** Emperor Jing continued the recovery. Agriculture revived and state reserves grew.

**Characters and references**

- 漢景帝 — `emperor-jing-han.jpg` — younger, firmer face.
- Supporting: granary workers, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Jing.
- **Right:** fuller granaries.
- Keep Jing visually distinct from Wen.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 4 — 削藩與七國 / Reducing kingdoms, then revolt

**File:** `public/images/comics/wenjing-reign/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 漢初同姓諸侯王擁有大片封地。景帝下令削藩，公元前 154 年吳、楚等七國起兵。
**Story beat (zh-CN):** 汉初同姓诸侯王拥有大片封地。景帝下令削藩，公元前 154 年吴、楚等七国起兵。
**Story beat (en):** Early Han kings held large domains. When Jing reduced those lands, Wu, Chu and five other kingdoms rebelled in 154 BCE.

**Characters and references**

- 漢景帝 — `emperor-jing-han.jpg`.
- Supporting: unnamed rebel kings and Han troops, varied faces. Do not copy Jing’s face.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Jing in the Chang’an hall.
- **Right:** kingdom banners, blank of writing, troops moving.
- Classroom-safe, no gore.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 5 — 平亂之後 / After the revolt

**File:** `public/images/comics/wenjing-reign/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 叛亂被平定後，朝廷進一步收回王國的行政權。農業恢復不等於諸侯王已服從朝廷。
**Story beat (zh-CN):** 叛乱被平定后，朝廷进一步收回王国的行政权。农业恢复不等于诸侯王已服从朝廷。
**Story beat (en):** After the revolt failed, the court took greater control of the kingdoms. Farm recovery did not mean the kings accepted tighter control.

**Characters and references**

- 漢景帝 — `emperor-jing-han.jpg`.
- Supporting: unnamed officials taking over kingdom offices.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Jing.
- **Right:** a quieter kingdom hall now under court officials.
- Open sky.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplate lower-left.
