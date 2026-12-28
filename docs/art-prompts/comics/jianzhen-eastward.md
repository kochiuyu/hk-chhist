# Comic panel spec — `jianzhen-eastward`

鑑真六次東渡日本（753–754 年抵達） / Jianzhen’s Crossings to Japan (arrival 753–754)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave4-portraits-spec.md`](../portraits/s1-wave4-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 4 portraits are specified in [`s1-wave4-portraits-spec.md`](../portraits/s1-wave4-portraits-spec.md) and must be generated on `art/s1-wave4-portraits` before this comic is drawn. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/jianzhen.jpg` — Tang monk of the Japan crossing, shaved head, travel-worn calm face, saffron-rust kasaya and sea-cloak. Distinct from Yijing and Xuanzang.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `jianzhen` | 鑑真 / Jianzhen | `public/images/figures/jianzhen.jpg` | 多次渡海失敗後抵達日本，在奈良授戒 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed. Japanese inviting monks have no figure IDs; keep them unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/jianzhen-eastward/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/jianzhen-eastward/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/jianzhen-eastward/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/jianzhen-eastward/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/jianzhen-eastward/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/jianzhen-eastward/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/jianzhen-eastward/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `tang-open-society` / `maritime-tuen-mun`, timeline `maritime-tuen-mun-754`, and the Jianzhen profile. Japanese monks came to Tang China seeking a teacher of monastic rules. Jianzhen attempted the crossing repeatedly. Tradition counts six efforts. He reached Japan in 753 and ordained monks at Nara in 754. Adverse winds, storms and damaged ships could delay a voyage for years. The sea route carried religion, art and institutional knowledge. Do not invent sermon quotations. Do not reuse Yijing’s younger harbour face.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave4-comics`, or on per-comic branch `art/comic-jianzhen-eastward` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave4-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 日本僧人來請 / Japanese monks invite a teacher

**File:** `public/images/comics/jianzhen-eastward/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 日本僧人來唐，邀請高僧傳授戒律。海上往來把求法者和唐朝寺院連在一起。
**Story beat (zh-CN):** 日本僧人来唐，邀请高僧传授戒律。海上往来把求法者和唐朝寺院连在一起。
**Story beat (en):** Japanese monks came to Tang China and invited a senior monk to teach monastic rules. Sea travel linked those visitors with Tang monasteries.

**Characters and references**

- 鑑真 — `jianzhen.jpg`.
- Supporting: unnamed Japanese monks, distinct dress and faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Jianzhen in a Tang monastery.
- **Right:** unnamed visiting monks.
- Quiet temple court.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 2 — 渡海受阻 / Failed crossings

**File:** `public/images/comics/jianzhen-eastward/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 鑑真多次準備東渡，卻因風浪、船隻或行程阻滯未能成行。失敗記錄說明渡海受季節和自然條件限制。
**Story beat (zh-CN):** 鉴真多次准备东渡，却因风浪、船只或行程阻滞未能成行。失败记录说明渡海受季节和自然条件限制。
**Story beat (en):** Jianzhen prepared to cross more than once, yet wind, ships or other delays stopped the voyage. The failed attempts show that season and weather limited the sea road.

**Characters and references**

- 鑑真 — `jianzhen.jpg` — on a damaged or weather-bound ship.
- Supporting: unnamed sailors.

**Dialogue / overlay cue:** Narration only. No writing on sails.

**Scene and staging (left / centre / right)**

- **Left:** Jianzhen.
- **Centre / right:** rough sea and a turned-back boat.
- Classroom-safe, no drowning gore.

**Overlay safe zones**

- Narration: top strip — storm sky.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 3 — 再候順風 / Waiting for wind

**File:** `public/images/comics/jianzhen-eastward/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 逆風、風暴和船隻損壞都可能令行程延誤多年。旅人要等候季節，也要修船和補給。
**Story beat (zh-CN):** 逆风、风暴和船只损坏都可能令行程延误多年。旅人要等候季节，也要修船和补给。
**Story beat (en):** Adverse winds, storms and damaged ships could delay a voyage for years. Travellers waited for the season and repaired ships and stores.

**Characters and references**

- 鑑真 — `jianzhen.jpg` — older, still determined.
- Supporting: unnamed shipwrights and monks.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Jianzhen watching the harbour.
- **Centre / right:** repairs and waiting boats.
- Calmer water than Panel 2.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 4 — 753 年抵日 / Arrival in 753

**File:** `public/images/comics/jianzhen-eastward/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 753 年，鑑真終於到達日本。多年延誤之後，海路仍把唐朝僧人送到對岸。
**Story beat (zh-CN):** 753 年，鉴真终于到达日本。多年延误之后，海路仍把唐朝僧人送到对岸。
**Story beat (en):** In 753 Jianzhen finally reached Japan. After years of delay, the sea route still carried a Tang monk to the opposite shore.

**Characters and references**

- 鑑真 — `jianzhen.jpg` — landing, travel-worn.
- Supporting: unnamed Japanese greeters and sailors.

**Dialogue / overlay cue:** Narration only. No labelled harbour map.

**Scene and staging (left / centre / right)**

- **Left:** Jianzhen stepping ashore.
- **Centre / right:** Japanese coast and waiting figures.
- Dawn or clear weather after the earlier storms.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 5 — 奈良授戒 / Ordination at Nara

**File:** `public/images/comics/jianzhen-eastward/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 754 年，鑑真在奈良授戒。他的東渡說明海路也能傳播宗教、藝術和制度知識。
**Story beat (zh-CN):** 754 年，鉴真在奈良授戒。他的东渡说明海路也能传播宗教、艺术和制度知识。
**Story beat (en):** In 754 Jianzhen ordained monks at Nara. His crossing shows that sea routes also carried religion, art and institutional knowledge.

**Characters and references**

- 鑑真 — `jianzhen.jpg`.
- Supporting: unnamed Japanese ordinands; blank ritual objects.

**Dialogue / overlay cue:** Narration only. No writing on tablets or scrolls.

**Scene and staging (left / centre / right)**

- **Left:** Jianzhen in a Nara hall.
- **Centre / right:** ordinands and quiet temple architecture.
- Distinct from the earlier harbour panels.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.
