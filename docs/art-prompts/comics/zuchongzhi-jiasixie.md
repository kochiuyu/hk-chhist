# Comic panel spec — `zuchongzhi-jiasixie`

祖沖之圓周率與賈思勰《齊民要術》（5–6 世紀） / Zu Chongzhi’s Pi and Jia Sixie’s Qimin Yaoshu (5th–6th centuries)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave4-portraits-spec.md`](../portraits/s1-wave4-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 4 portraits are specified in [`s1-wave4-portraits-spec.md`](../portraits/s1-wave4-portraits-spec.md) and must be generated on `art/s1-wave4-portraits` before this comic is drawn. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/zu-chongzhi.jpg` — southern mathematician-astronomer, fine scholarly face, neat short beard, jade-ink robes, blank circular instrument. Distinct from Jia Sixie.
- `public/images/figures/jia-sixie.jpg` — northern agronomist, broader outdoor face, practical beard, ochre-brown robes, blank farm tally. Distinct from Zu Chongzhi.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `zu-chongzhi` | 祖沖之 / Zu Chongzhi | `public/images/figures/zu-chongzhi.jpg` | 南朝精算圓周率，並參與曆法修訂 |
| `jia-sixie` | 賈思勰 / Jia Sixie | `public/images/figures/jia-sixie.jpg` | 寫成《齊民要術》，記述北方農事 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/zuchongzhi-jiasixie/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/zuchongzhi-jiasixie/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/zuchongzhi-jiasixie/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/zuchongzhi-jiasixie/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/zuchongzhi-jiasixie/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/zuchongzhi-jiasixie/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/zuchongzhi-jiasixie/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `wei-jin-culture` / `gentry-life`, `north-politics-jiangnan` / `xiaowen`, and both profiles. Zu Chongzhi (429–500) lived under the Liu Song and Southern Qi, calculated pi to a very precise value for his time, and worked on calendar reform. Jia Sixie compiled the Qimin Yaoshu c. 533–544 on northern farming, herding and food processing. The two men did not meet. Political division did not stop southern calculation or northern agronomy. Do not write numerals, formulae or book titles on any object. There is no matching timeline event on `main`.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave4-comics`, or on per-comic branch `art/comic-zuchongzhi-jiasixie` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave4-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 南朝的觀測 / Southern observation

**File:** `public/images/comics/zuchongzhi-jiasixie/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 祖沖之生活在南朝宋、齊時期。分裂時代的南方仍有人整理天文和曆法。
**Story beat (zh-CN):** 祖冲之生活在南朝宋、齐时期。分裂时代的南方仍有人整理天文和历法。
**Story beat (en):** Zu Chongzhi lived under the Liu Song and Southern Qi. Even in an age of division, southern scholars still organised astronomy and the calendar.

**Characters and references**

- 祖沖之 — `zu-chongzhi.jpg`.
- Supporting: unnamed assistants with blank instruments.

**Dialogue / overlay cue:** Narration only. No numerals on instruments.

**Scene and staging (left / centre / right)**

- **Left:** Zu Chongzhi.
- **Centre / right:** night-study terrace or observatory haze.
- Indoor-southern palette.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 2 — 精算圓周率 / Calculating pi

**File:** `public/images/comics/zuchongzhi-jiasixie/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 祖沖之精算圓周率，把數值推到當時很精密的程度。數值顯示結果，還要看方法和計算條件。
**Story beat (zh-CN):** 祖冲之精算圆周率，把数值推到当时很精密的程度。数值显示结果，还要看方法和计算条件。
**Story beat (en):** Zu Chongzhi calculated pi to a very precise value for his time. The number records a result. Method and calculating conditions also matter.

**Characters and references**

- 祖沖之 — `zu-chongzhi.jpg` — working with a blank circle and counting rods that carry no written numbers.

**Dialogue / overlay cue:** Narration only. No digits, no π symbol.

**Scene and staging (left / centre / right)**

- **Centre:** Zu Chongzhi and a drawn circle.
- **Left / right:** quiet study margins.
- Keep rods and slips blank.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 3 — 曆法修訂 / Calendar reform

**File:** `public/images/comics/zuchongzhi-jiasixie/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 祖沖之又參與曆法修訂。曆法關係農時和祭祀，計算要與觀測互相核對。
**Story beat (zh-CN):** 祖冲之又参与历法修订。历法关系农时和祭祀，计算要与观测互相核对。
**Story beat (en):** Zu Chongzhi also worked on calendar reform. The calendar served farming seasons and ritual, so calculation had to be checked against observation.

**Characters and references**

- 祖沖之 — `zu-chongzhi.jpg`.
- Supporting: unnamed court officers; blank calendar slips.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Zu Chongzhi presenting a blank slip.
- **Right:** unnamed officers.
- Southern court light.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 4 — 北方農事 / Northern farming

**File:** `public/images/comics/zuchongzhi-jiasixie/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 賈思勰生活在北魏至東魏時期，記錄北方的耕種、畜牧和食品加工。他與祖沖之並未會面。
**Story beat (zh-CN):** 贾思勰生活在北魏至东魏时期，记录北方的耕种、畜牧和食品加工。他与祖冲之并未会面。
**Story beat (en):** Jia Sixie lived from late Northern Wei into Eastern Wei and recorded northern farming, herding and food processing. He and Zu Chongzhi did not meet.

**Characters and references**

- 賈思勰 — `jia-sixie.jpg`.
- Supporting: unnamed farmers and herders, varied ages.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Jia Sixie in the fields.
- **Centre / right:** millet, livestock and farm work.
- Outdoor northern palette, distinct from Zu’s study.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 5 — 《齊民要術》 / Compiling the Qimin Yaoshu

**File:** `public/images/comics/zuchongzhi-jiasixie/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 《齊民要術》約成於公元 533–544 年。書中保存農事方法，由士人整理寫成，不能直接代表所有北朝農民的生活。
**Story beat (zh-CN):** 《齐民要术》约成于公元 533–544 年。书中保存农事方法，由士人整理写成，不能直接代表所有北朝农民的生活。
**Story beat (en):** The Qimin Yaoshu was compiled c. 533–544. It preserves farming methods collected by a scholar and cannot stand for every northern farmer’s life.

**Characters and references**

- 賈思勰 — `jia-sixie.jpg` — writing or compiling blank sheets.
- The book stays blank of title and text.

**Dialogue / overlay cue:** Narration only. No readable characters.

**Scene and staging (left / centre / right)**

- **Left:** Jia Sixie at a desk.
- **Centre / right:** farm samples and blank manuscripts.
- Quiet indoor-northern light.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.
