# Comic panel spec — `shangyang-reform`

商鞅立木為信與變法（公元前 356 年起） / Shang Yang Moves the Pole and Launches the Qin Reforms (from 356 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-portraits-spec.md`](../portraits/s1-portraits-spec.md).

## Prerequisite

Use the canonical portraits already on `main` in `public/images/figures/<id>.jpg` as visual character references so every named figure looks identical to their Figures page portrait. Wave 1 portraits for this strip are already merged; do not wait for Wave 2.

Required references for this strip:

- `public/images/figures/shang-yang.jpg` — stern Legalist, angular cheekbones, sparse neat beard, black-ash Qin cap, charcoal robes.
- `public/images/figures/duke-xiao-qin.jpg` — ambitious ruler in his 30s, short dark beard, black-gold ducal cap, charcoal-crimson robes. Distinct from Shang Yang.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `shang-yang` | 商鞅 / Shang Yang | `public/images/figures/shang-yang.jpg` | 秦孝公時變法主持者 |
| `duke-xiao-qin` | 秦孝公 / Duke Xiao of Qin | `public/images/figures/duke-xiao-qin.jpg` | 支持商鞅變法的秦君 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/shangyang-reform/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/shangyang-reform/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/shangyang-reform/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/shangyang-reform/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/shangyang-reform/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/shangyang-reform/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/shangyang-reform/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `spring-autumn-warring-states` / `reforms` and both profiles. Duke Xiao reigned 361–338 BCE. Reforms begin in 356 BCE: open field boundaries, farm rewards, ranks for military merit, counties, and shared measures. The capital moved to Xianyang in 350 BCE. The pole-at-the-gate story is recorded in the Shiji biography of Lord Shang; treat it as that tradition. Shang Yang was killed after Duke Xiao’s death, but many laws remained.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave1-comics`, or on per-comic branch `art/comic-shangyang-reform` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave1-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 孝公求變法 / Duke Xiao seeks reform

**File:** `public/images/comics/shangyang-reform/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 秦孝公在位期間支持變法。秦要與東方強國抗衡，急需糧食和兵員。
**Story beat (zh-CN):** 秦孝公在位期间支持变法。秦要与东方强国抗衡，急需粮食和兵员。
**Story beat (en):** Duke Xiao backs reform. Qin needs grain and recruits to face stronger eastern states.

**Characters and references**

- 秦孝公 — `duke-xiao-qin.jpg`.
- 商鞅 — `shang-yang.jpg` — presenting blank reform slips.
- Supporting: Qin courtiers, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Duke Xiao on the Qin dais.
- **Right:** Shang Yang with blank slips.
- Austere Qin hall.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left for 秦孝公 and lower-right for 商鞅.

---

## Panel 2 — 國門立木 / The pole at the south gate

**File:** `public/images/comics/shangyang-reform/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 《史記》記商鞅在國都南門立木，懸賞招募肯搬木的人，以示新令可信。木上不要寫字。
**Story beat (zh-CN):** 《史记》记商鞅在国都南门立木，悬赏招募肯搬木的人，以示新令可信。木上不要写字。
**Story beat (en):** The Shiji says Shang Yang set a pole at the capital’s south gate and offered a reward to whoever moved it, to show the new orders could be trusted. Leave the pole blank.

**Characters and references**

- 商鞅 — `shang-yang.jpg` — watching the gate.
- Supporting: townspeople of varied ages; one man lifting the blank wooden pole. None copy Shang Yang.

**Dialogue / overlay cue:** Narration only. No characters on the pole or gate.

**Scene and staging (left / centre / right)**

- **Left:** Shang Yang in black-ash robes.
- **Centre:** the tall blank pole at the south gate.
- **Right:** a townsman moving the pole; crowd watching.

**Overlay safe zones**

- Narration: top-left — sky above the gate.
- Upper-right clear.
- Nameplate lower-left for 商鞅.

---

## Panel 3 — 開阡陌與軍功 / Fields and military ranks

**File:** `public/images/comics/shangyang-reform/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前356年起，商鞅開阡陌、承認土地私有、鼓勵開墾；軍中按戰功授爵。
**Story beat (zh-CN):** 公元前356年起，商鞅开阡陌、承认土地私有、鼓励开垦；军中按战功授爵。
**Story beat (en):** From 356 BCE Shang Yang opens field boundaries, recognises private land, encourages clearance, and grants ranks for military merit.

**Characters and references**

- 商鞅 — `shang-yang.jpg` — in the fields or at a rank ceremony.
- 秦孝公 — `duke-xiao-qin.jpg` — may appear smaller, observing.
- Supporting: farmers and soldiers, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** farmers opening old field ridges.
- **Centre:** Shang Yang.
- **Right:** soldiers receiving unmarked rank tokens.

**Overlay safe zones**

- Narration: top-right — sky.
- Upper-left clear.
- Nameplate lower-left for 商鞅.

---

## Panel 4 — 縣制與度量 / Counties and measures

**File:** `public/images/comics/shangyang-reform/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 秦推行縣制，由國君任命官員；各縣統一度量衡，斗的大小相同，才方便比較軍糧。
**Story beat (zh-CN):** 秦推行县制，由国君任命官员；各县统一度量衡，斗的大小相同，才方便比较军粮。
**Story beat (en):** Qin appoints county officials and standardises measures so grain reports can be compared.

**Characters and references**

- 商鞅 — `shang-yang.jpg`.
- Supporting: county clerks and farmers with unmarked dou measures of equal size.

**Dialogue / overlay cue:** Narration only. Measures and slips stay blank.

**Scene and staging (left / centre / right)**

- **Left / centre:** Shang Yang checking equal unmarked scoops.
- **Right:** a county office with blank registers.
- Qin timber architecture.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 5 — 新法仍行 / The laws outlast the reformer

**File:** `public/images/comics/shangyang-reform/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前350年秦遷都咸陽。孝公死後商鞅被殺，但多項新法仍在秦國沿用。
**Story beat (zh-CN):** 公元前350年秦迁都咸阳。孝公死后商鞅被杀，但多项新法仍在秦国沿用。
**Story beat (en):** In 350 BCE Qin moves the capital to Xianyang. After Duke Xiao’s death Shang Yang is killed, yet many reforms remain in use.

**Characters and references**

- No need to show the execution. Prefer later Qin fields, equal measures, and county offices.
- If 商鞅 or 秦孝公 appear, match their portraits and keep the scene classroom-safe.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** Xianyang rising; farmers using equal unmarked measures.
- **Left / right:** quiet margins.
- Do not depict graphic violence.

**Overlay safe zones**

- Narration: top strip — sky over Xianyang.
- No speech bubble required.
- Bottom caption strip along the lower edge.
