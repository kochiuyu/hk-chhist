# Comic panel spec — `zhangqian-western-regions`

張騫出使西域（首次出使公元前 138 年） / Zhang Qian’s Mission to the Western Regions (first journey 138 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-portraits-spec.md`](../portraits/s1-portraits-spec.md).

## Prerequisite

Use the canonical portraits already on `main` in `public/images/figures/<id>.jpg` as visual character references so every named figure looks identical to their Figures page portrait. Wave 1 portraits for this strip are already merged; do not wait for Wave 2.

Required references for this strip:

- `public/images/figures/emperor-wu.jpg` — commanding emperor, aquiline features, neat beard, mianguan with jade tassels, black-vermilion robes.
- `public/images/figures/zhang-qian.jpg` — sun-weathered envoy, windblown beard, travel cap, ochre-indigo cloak, Han jie staff with yak-tail tassels.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `emperor-wu` | 漢武帝 / Emperor Wu of Han | `public/images/figures/emperor-wu.jpg` | 派張騫西行尋盟 |
| `zhang-qian` | 張騫 / Zhang Qian | `public/images/figures/zhang-qian.jpg` | 西漢使者 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/zhangqian-western-regions/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/zhangqian-western-regions/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/zhangqian-western-regions/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/zhangqian-western-regions/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/zhangqian-western-regions/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/zhangqian-western-regions/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/zhangqian-western-regions/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `han-politics-exchange` / `western-regions` and both profiles. First mission begins in 138 BCE to seek an alliance with the Yuezhi against the Xiongnu. No alliance resulted. Zhang Qian later reported goods and routes, including Shu cloth in Bactria bought from Shendu. He was detained by the Xiongnu. Do not invent a return year beyond the curriculum’s first-mission date.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave1-comics`, or on per-comic branch `art/comic-zhangqian-western-regions` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave1-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 武帝遣使 / Emperor Wu sends the envoy

**File:** `public/images/comics/zhangqian-western-regions/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前138年，漢武帝派張騫往大月氏，尋求夾擊匈奴的同盟。
**Story beat (zh-CN):** 公元前138年，汉武帝派张骞往大月氏，寻求夹击匈奴的同盟。
**Story beat (en):** In 138 BCE Emperor Wu sends Zhang Qian to the Yuezhi to seek an alliance against the Xiongnu.

**Characters and references**

- 漢武帝 — `emperor-wu.jpg`.
- 張騫 — `zhang-qian.jpg` — receiving the jie staff.
- Supporting: Chang’an courtiers, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Wu on the Chang’an dais.
- **Right:** Zhang Qian with the jie staff.
- Blank silk or slips only.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left for 漢武帝 and lower-right for 張騫.

---

## Panel 2 — 匈奴扣留 / Detained by the Xiongnu

**File:** `public/images/comics/zhangqian-western-regions/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 西行途中，張騫被匈奴扣留多年，仍保住漢節。
**Story beat (zh-CN):** 西行途中，张骞被匈奴扣留多年，仍保住汉节。
**Story beat (en):** On the westward road Zhang Qian is held by the Xiongnu for years and keeps the Han jie.

**Characters and references**

- 張騫 — `zhang-qian.jpg` — travel-worn, still holding the jie.
- Supporting: Xiongnu riders as a distinct steppe group, varied faces; none copy Zhang Qian.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** Zhang Qian in a felt-tent camp, jie upright.
- **Right:** steppe horses and guards.
- Open northern sky.

**Overlay safe zones**

- Narration: top-right — sky.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 3 — 抵達月氏 / Reaching the Yuezhi

**File:** `public/images/comics/zhangqian-western-regions/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 張騫終於到達大月氏，但未能說服對方出兵。
**Story beat (zh-CN):** 张骞终于到达大月氏，但未能说服对方出兵。
**Story beat (en):** Zhang Qian finally reaches the Yuezhi, but cannot persuade them to attack the Xiongnu.

**Characters and references**

- 張騫 — `zhang-qian.jpg`.
- Supporting: Yuezhi nobles in Central Asian dress, clearly not Han courtiers and not Zhang Qian.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Zhang Qian presenting the Han jie.
- **Right:** Yuezhi court in a river-valley camp or town.
- Blank gifts.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 4 — 大夏見蜀布 / Shu cloth in Bactria

**File:** `public/images/comics/zhangqian-western-regions/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 張騫在大夏見到蜀布。當地人說商人從身毒買來。一匹布可以幾經轉手。
**Story beat (zh-CN):** 张骞在大夏见到蜀布。当地人说商人从身毒买来。一匹布可以几经转手。
**Story beat (en):** In Bactria Zhang Qian sees Shu cloth. Locals say traders bought it from Shendu. A bolt of cloth could change hands many times.

**Characters and references**

- 張騫 — `zhang-qian.jpg` — examining unmarked cloth in a Bactrian market.
- Supporting: Bactrian merchants, varied faces.

**Dialogue / overlay cue:** Narration only. Cloth and stalls stay unlabelled.

**Scene and staging (left / centre / right)**

- **Left / centre:** Zhang Qian holding unmarked Shu cloth.
- **Right:** market goods — cloth, horses, unmarked jars.
- Central Asian street, open sky.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 5 — 歸報西域 / Reporting the routes

**File:** `public/images/comics/zhangqian-western-regions/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 雖未結成同盟，張騫回國後帶回西域交通、物產和各國關係的消息。
**Story beat (zh-CN):** 虽未结成同盟，张骞回国后带回西域交通、物产和各国关系的消息。
**Story beat (en):** No alliance was made, but Zhang Qian brought back news of routes, goods, and relations among western states.

**Characters and references**

- 張騫 — `zhang-qian.jpg` — older, still the same face, reporting.
- 漢武帝 — `emperor-wu.jpg`.
- Supporting: court scribes with blank slips.

**Dialogue / overlay cue:** Narration only. Maps stay unlabelled.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Wu.
- **Right:** Zhang Qian with jie and unmarked travel notes.
- Chang’an hall.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left for 漢武帝 and lower-right for 張騫.
