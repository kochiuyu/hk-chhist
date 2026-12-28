# Comic panel spec — `xiaowen-luoyang`

北魏孝文帝遷都洛陽與漢化（公元 494 年） / Emperor Xiaowen Moves to Luoyang and Promotes Han Institutions (494 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-portraits-spec.md`](../portraits/s1-portraits-spec.md).

## Prerequisite

Use the canonical portraits already on `main` in `public/images/figures/<id>.jpg` as visual character references so every named figure looks identical to their Figures page portrait. Wave 1 portraits for this strip are already merged; do not wait for Wave 2.

Required references for this strip:

- `public/images/figures/emperor-xiaowen.jpg` — young reform emperor, Han-style cap, vermilion and dark-blue wide-sleeved robes.
- `public/images/figures/feng-dowager.jpg` — authoritative regent, high chignon, gold phoenix pins, burgundy-gold robes. Died 490 CE, before the 494 move; show her in the earlier Pingcheng reforms, not at the Luoyang ceremony.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `emperor-xiaowen` | 北魏孝文帝 / Emperor Xiaowen | `public/images/figures/emperor-xiaowen.jpg` | 494年遷都洛陽並推行漢化 |
| `feng-dowager` | 馮太后 / Empress Dowager Feng | `public/images/figures/feng-dowager.jpg` | 孝文帝早期主持朝政，遷都前已行均田、三長 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/xiaowen-luoyang/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/xiaowen-luoyang/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/xiaowen-luoyang/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/xiaowen-luoyang/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/xiaowen-luoyang/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/xiaowen-luoyang/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/xiaowen-luoyang/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `north-politics-jiangnan` / `xiaowen` and both profiles. Feng Dowager (442–490) directed government while Xiaowen was young; equal-field orders came in 485 and the three-heads system in 486. Xiaowen moved the capital from Pingcheng to Luoyang in 494, restricted northern speech at court in 495, and changed the imperial surname from Tuoba to Yuan in 496. Frontier soldiers later lost status. Do not place Feng at the 494 Luoyang move.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave1-comics`, or on per-comic branch `art/comic-xiaowen-luoyang` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave1-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 平城與均田 / Pingcheng reforms

**File:** `public/images/comics/xiaowen-luoyang/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 遷都前，馮太后主持朝政。485年頒均田令，486年行三長制，清查戶口土地。
**Story beat (zh-CN):** 迁都前，冯太后主持朝政。485年颁均田令，486年行三长制，清查户口土地。
**Story beat (en):** Before the move, Empress Dowager Feng directs the court. Equal-field orders come in 485 and the three-heads system in 486.

**Characters and references**

- 馮太后 — `feng-dowager.jpg`.
- 北魏孝文帝 — `emperor-xiaowen.jpg` — still young, at Pingcheng.
- Supporting: clerks with blank registers.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Feng Dowager.
- **Right:** young Xiaowen.
- Pingcheng hall, northern plateau light.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left for 馮太后 and lower-right for 北魏孝文帝.

---

## Panel 2 — 決意南遷 / Deciding to move south

**File:** `public/images/comics/xiaowen-luoyang/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 北魏統一北方後，平城離中原糧區和士族較遠。孝文帝決定遷都洛陽。
**Story beat (zh-CN):** 北魏统一北方后，平城离中原粮区和士族较远。孝文帝决定迁都洛阳。
**Story beat (en):** After Northern Wei united the north, Pingcheng lay far from Central Plains grain and great families. Xiaowen decides to move to Luoyang.

**Characters and references**

- 北魏孝文帝 — `emperor-xiaowen.jpg`.
- Supporting: Xianbei nobles, some reluctant, varied faces; none copy the emperor.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** Xiaowen with an unmarked map of north and south.
- **Right:** Pingcheng walls and a southward road.
- Map stays blank of labels.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 遷洛 / The move to Luoyang

**File:** `public/images/comics/xiaowen-luoyang/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元494年，孝文帝遷都洛陽。
**Story beat (zh-CN):** 公元494年，孝文帝迁都洛阳。
**Story beat (en):** In 494 CE Emperor Xiaowen moves the capital to Luoyang.

**Characters and references**

- 北魏孝文帝 — `emperor-xiaowen.jpg` — travelling with the court.
- Supporting: carts, officials, and families on the south road, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** Xiaowen on the road, Luoyang ahead.
- **Right:** the Luo valley and old Han city.
- Open sky.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 4 — 改服改姓 / Dress, speech, and surname

**File:** `public/images/comics/xiaowen-luoyang/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 孝文帝要求朝臣改穿漢服、在朝廷說漢語；495年限制北語，496年拓跋改姓元，並鼓勵鮮卑與漢人士族通婚。
**Story beat (zh-CN):** 孝文帝要求朝臣改穿汉服、在朝廷说汉语；495年限制北语，496年拓跋改姓元，并鼓励鲜卑与汉人士族通婚。
**Story beat (en):** Xiaowen requires Han dress and court speech; northern language is restricted in 495 and Tuoba becomes Yuan in 496. Intermarriage with Han great families is encouraged.

**Characters and references**

- 北魏孝文帝 — `emperor-xiaowen.jpg` — now fully in Han-style court dress.
- Supporting: Xianbei and Han officials in similar wide sleeves, varied faces. No written surname boards.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** Xiaowen in the Luoyang hall.
- **Left / right:** officials in Han dress.
- No readable edicts.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 5 — 邊鎮不滿 / Frontier discontent

**File:** `public/images/comics/xiaowen-luoyang/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 朝廷南移後，北方邊鎮軍人地位下降。這些不滿是後來六鎮起兵的原因之一。
**Story beat (zh-CN):** 朝廷南移后，北方边镇军人地位下降。这些不满是后来六镇起兵的原因之一。
**Story beat (en):** After the court moved south, northern garrison soldiers lost status. Those grievances later fed the Six Garrisons rising.

**Characters and references**

- No named figure required. If 孝文帝 appears, keep him small in Luoyang, matching the portrait.
- Supporting: northern garrison soldiers in older frontier kit, distinct from Luoyang courtiers.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Luoyang court roofs in the distance.
- **Right:** a northern garrison under a colder sky.
- Show contrast, not a riot close-up.

**Overlay safe zones**

- Narration: top-centre — sky between the two places.
- No speech bubble required.
- Bottom caption strip quiet.
