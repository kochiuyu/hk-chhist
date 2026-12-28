# Comic panel spec — `sunquan-three-kingdoms`

孫權定江東與三國鼎立（公元 208–229 年） / Sun Quan Holds Jiangdong and the Three Kingdoms Take Shape (208–229 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave3-portraits-spec.md`](../portraits/s1-wave3-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 3 portraits are specified in [`s1-wave3-portraits-spec.md`](../portraits/s1-wave3-portraits-spec.md) and must be generated on `art/s1-wave3-portraits` before this comic is drawn. `zhou-yu.jpg` is already on `main`. Do not invent a second face for any named figure.
    10|
Required references for this strip:

- `public/images/figures/sun-quan.jpg` — Jiangdong ruler, broad confident face, neat dark beard, Wu noble cap, indigo-and-crimson robes. Distinct from Zhou Yu and Cao Pi.
- `public/images/figures/cao-pi.jpg` — Wei founder, leaner scholarly-imperial face, neat short beard, Wei imperial cap, black-and-gold court robes. Distinct from Cao Cao and Sun Quan.
- `public/images/figures/zhou-yu.jpg` — already on `main`. Younger Wu commander, handsome, white-crimson cloak. Distinct from Sun Quan.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
    20|| `sun-quan` | 孫權 / Sun Quan | `public/images/figures/sun-quan.jpg` | 繼承江東，後稱吳帝 |
| `cao-pi` | 魏文帝（曹丕） / Emperor Wen of Wei (Cao Pi) | `public/images/figures/cao-pi.jpg` | 220年代漢建魏 |
| `zhou-yu` | 周瑜 / Zhou Yu | `public/images/figures/zhou-yu.jpg` | 赤壁之戰主持江東軍務 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed. 劉備 has a figure ID but is not required; if he appears, use `liu-bei.jpg` already on `main`.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/sunquan-three-kingdoms/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

    30|| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/sunquan-three-kingdoms/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/sunquan-three-kingdoms/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/sunquan-three-kingdoms/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/sunquan-three-kingdoms/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/sunquan-three-kingdoms/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/sunquan-three-kingdoms/panel-0N.jpg` with `"width": 1152, "height": 864`.

    40|## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, seals, coins, plaques, oracle bones, paper sheets, and palace signs stay **blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
    50|- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, monks, sailors) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
- Classroom-safe: no graphic gore. Battle damage may show torn cloth, smoke, and a wounded stance.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
    60|- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.

These comics are not yet wired in `src/data/s1/comics.json`. The zone notes below are drafting guides for Antigravity, not locked overlay coordinates.

## Historical grounding

Grounded in `wei-jin-division` / `three-kingdoms`, timeline `red-cliffs-208`, `wei-220`, and `wu-229`, and the three profiles. Sun Quan inherited Sun Ce’s power in Jiangdong and relied on Zhou Yu and later commanders. In 208 Zhou Yu led the allied stand at Red Cliffs; Sun Quan kept Jiangdong. Cao Pi replaced Emperor Xian in 220 and ruled from Luoyang as emperor of Wei. Liu Bei claimed the imperial title in 221. Sun Quan ruled first as king of Wu and took the imperial title in 229, moving from Wuchang to Jianye. Territorial power and formal accession were separate processes. Do not invent Red Cliffs quotations. Do not redraw the existing `chibi-red-cliffs` fire-attack sequence; this strip uses Red Cliffs only as the moment Sun Quan kept Jiangdong.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave3-comics`, or on per-comic branch `art/comic-sunquan-three-kingdoms` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave3-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 繼承江東 / Inheriting Jiangdong

**File:** `public/images/comics/sunquan-three-kingdoms/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 孫權繼承兄長孫策在江東的勢力，倚重周瑜等將領。守住下游的家園，也要考慮誰控制上游。
**Story beat (zh-CN):** 孙权继承兄长孙策在江东的势力，倚重周瑜等将领。守住下游的家园，也要考虑谁控制上游。
**Story beat (en):** Sun Quan inherited Sun Ce’s power in Jiangdong and relied on commanders including Zhou Yu. Defending the lower Yangzi meant watching the upstream reaches.

**Characters and references**

- 孫權 — `sun-quan.jpg`.
- 周瑜 — `zhou-yu.jpg` — younger, white-crimson cloak.
- Supporting: Wu officers, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Sun Quan.
- **Right:** Zhou Yu.
- Yangzi river haze.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplates lower-left for 孫權 and lower-right for 周瑜.

---

## Panel 2 — 赤壁之後保住江東 / After Red Cliffs

**File:** `public/images/comics/sunquan-three-kingdoms/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 208 年，周瑜主持江東軍務。孫權和劉備的聯軍在長江擊退曹操，孫權保住南方據點。
**Story beat (zh-CN):** 208 年，周瑜主持江东军务。孙权和刘备的联军在长江击退曹操，孙权保住南方据点。
**Story beat (en):** In 208 Zhou Yu directed Jiangdong’s forces. The allied armies drove Cao Cao back on the Yangzi, and Sun Quan kept his southern base.

**Characters and references**

- 孫權 — `sun-quan.jpg` — watching from a river command post.
- 周瑜 — `zhou-yu.jpg`.
- Supporting: Wu sailors, varied faces. Do not copy the existing Chibi fire panels shot for shot.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Sun Quan.
- **Centre:** Zhou Yu.
- **Right:** retreating northern ships, distant smoke.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left for 孫權 and lower-right for 周瑜.

---

## Panel 3 — 曹丕代漢 / Cao Pi replaces Han

**File:** `public/images/comics/sunquan-three-kingdoms/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 220 年，曹丕取代漢獻帝，在洛陽稱帝，國號魏。曹氏已控制朝廷和北方軍隊。
**Story beat (zh-CN):** 220 年，曹丕取代汉献帝，在洛阳称帝，国号魏。曹氏已控制朝廷和北方军队。
**Story beat (en):** In 220 Cao Pi replaced Emperor Xian and ruled from Luoyang as emperor of Wei. The Cao family already controlled the court and northern armies.

**Characters and references**

- 曹丕 — `cao-pi.jpg` — black-gold Wei court dress.
- Supporting: an unnamed last Han emperor; Wei officials, varied faces. Do not reuse Cao Cao’s face.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Cao Pi.
- **Right:** the unnamed Han emperor yielding the hall.
- Luoyang palace.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left for 曹丕.

---

## Panel 4 — 稱帝有先後 / Imperial titles came later

**File:** `public/images/comics/sunquan-three-kingdoms/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 次年劉備在成都稱帝。孫權先稱吳王，229 年才稱帝。勢力範圍的形成與正式稱帝，是兩個不同的過程。
**Story beat (zh-CN):** 次年刘备在成都称帝。孙权先称吴王，229 年才称帝。势力范围的形成与正式称帝，是两个不同的过程。
**Story beat (en):** Liu Bei claimed the imperial title the next year. Sun Quan ruled first as king of Wu and became emperor in 229. Territorial power and formal accession were separate.

**Characters and references**

- 孫權 — `sun-quan.jpg` — still as Wu king, not yet the later imperial look if the portrait can show a slightly earlier moment; otherwise keep the canonical face.
- Supporting: Wu officials, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Sun Quan in Wuchang or Jiangdong.
- **Right:** river fleet, blank banners.
- Do not show three emperors in one year.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 5 — 229 年三國並立 / Three emperors by 229

**File:** `public/images/comics/sunquan-three-kingdoms/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 孫權稱帝，當年從武昌遷都建業。魏、蜀漢、吳三方各有自己的皇帝。赤壁之戰後的南北對峙，早於三位皇帝全部出現。
**Story beat (zh-CN):** 孙权称帝，当年从武昌迁都建业。魏、蜀汉、吴三方各有自己的皇帝。赤壁之战后的南北对峙，早于三位皇帝全部出现。
**Story beat (en):** Sun Quan took the imperial title in 229 and moved from Wuchang to Jianye. Wei, Shu Han and Wu each had an emperor. The north–south balance after Red Cliffs existed before all three emperors had appeared.

**Characters and references**

- 孫權 — `sun-quan.jpg`.
- 曹丕 — `cao-pi.jpg` — may appear smaller in a northern hall, still distinct.
- Keep 孫權 and 曹丕 unmistakably different.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Sun Quan at Jianye.
- **Right:** Cao Pi in Luoyang, smaller.
- Split composition, open sky.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left for 孫權 and lower-right for 曹丕.
