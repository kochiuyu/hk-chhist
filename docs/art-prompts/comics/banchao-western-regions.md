# Comic panel spec — `banchao-western-regions`

班超投筆從戎、經營西域（公元 73 年起） / Ban Chao Leaves the Brush and Works in the Western Regions (from 73 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-portraits-spec.md`](../portraits/s1-portraits-spec.md).

## Prerequisite

Use the canonical portraits already on `main` in `public/images/figures/<id>.jpg` as visual character references so every named figure looks identical to their Figures page portrait. Wave 1 portraits for this strip are already merged; do not wait for Wave 2.

Required references for this strip:

- `public/images/figures/ban-chao.jpg` — scholar-general, sharp jaw, short trimmed beard, bronze-leather lamellar over indigo, frontier beacon behind.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `ban-chao` | 班超 / Ban Chao | `public/images/figures/ban-chao.jpg` | 東漢使者、將領和西域都護 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/banchao-western-regions/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/banchao-western-regions/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/banchao-western-regions/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/banchao-western-regions/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/banchao-western-regions/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/banchao-western-regions/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/banchao-western-regions/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `han-politics-exchange` / `western-regions` and the Ban Chao profile. Born 32 CE, died 102 CE. Timeline: 73 CE mission to the Western Regions; 91 CE appointed Protector-General; 97 CE Gan Ying sent west. Ban Chao stayed long in the oases, based himself at Shule, later moved to Qiuci, and used local alliances. Gan Ying has no figure ID; if shown, keep him an unnamed extra. The Hou Hanshu records Ban Chao’s turn from clerical work; do not invent extra quotations.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave1-comics`, or on per-comic branch `art/comic-banchao-western-regions` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave1-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 投筆 / Leaving the clerk’s brush

**File:** `public/images/comics/banchao-western-regions/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 班超早年曾為官府抄寫。他決意投筆，尋求在西域立功。
**Story beat (zh-CN):** 班超早年曾为官府抄写。他决意投笔，寻求在西域立功。
**Story beat (en):** Ban Chao once copied documents for the government. He sets the brush aside and seeks service in the Western Regions.

**Characters and references**

- 班超 — `ban-chao.jpg` — younger clerk-scholar moment, same face, brush set down on blank slips.
- Supporting: other copyists, varied faces.

**Dialogue / overlay cue:** Narration only. Do not invent the famous later quotation on the panel.

**Scene and staging (left / centre / right)**

- **Left / centre:** Ban Chao rising from a writing desk of blank slips.
- **Right:** an open door toward the frontier road.
- Luoyang clerk office.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 2 — 出使西域 / Entering the Western Regions

**File:** `public/images/comics/banchao-western-regions/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元73年，班超出使西域。綠洲路上要靠據點補給。
**Story beat (zh-CN):** 公元73年，班超出使西域。绿洲路上要靠据点补给。
**Story beat (en):** In 73 CE Ban Chao goes to the Western Regions. Oasis posts supply the desert road.

**Characters and references**

- 班超 — `ban-chao.jpg` — now in frontier armour, jie or blank tally.
- Supporting: a small Han escort, varied faces; oasis hosts distinct from Han soldiers.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** Ban Chao on the desert track, beacon tower far behind.
- **Right:** dunes and a distant oasis.
- Open sky.

**Overlay safe zones**

- Narration: top-right — desert sky.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 3 — 立足疏勒 / A base at Shule

**File:** `public/images/comics/banchao-western-regions/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 班超在疏勒立足，借助綠洲政權之間的關係爭取盟友。
**Story beat (zh-CN):** 班超在疏勒立足，借助绿洲政权之间的关系争取盟友。
**Story beat (en):** Ban Chao establishes himself at Shule and uses oasis politics to win allies.

**Characters and references**

- 班超 — `ban-chao.jpg`.
- Supporting: Shule hosts in local dress, varied faces; none copy Ban Chao.

**Dialogue / overlay cue:** Narration only. No labelled maps.

**Scene and staging (left / centre / right)**

- **Left:** Ban Chao in the Shule compound.
- **Right:** oasis leaders offering alliance gifts, unmarked.
- Mud-brick oasis town.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 4 — 移駐龜茲 / Moving to Qiuci

**File:** `public/images/comics/banchao-western-regions/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 班超其後移駐龜茲，繼續經營西域交通。
**Story beat (zh-CN):** 班超其后移驻龟兹，继续经营西域交通。
**Story beat (en):** Ban Chao later shifts his base to Qiuci and continues to manage western routes.

**Characters and references**

- 班超 — `ban-chao.jpg` — older, same face.
- Supporting: Han officers and oasis envoys, two distinct groups.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** Ban Chao receiving oasis envoys.
- **Background:** Qiuci walls and poplar roads.
- Blank banners.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 5 — 都護與西使 / Protector-General

**File:** `public/images/comics/banchao-western-regions/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元91年班超出任西域都護。公元97年他派甘英向西出使，東漢因此得到更多西方交通消息。
**Story beat (zh-CN):** 公元91年班超出任西域都护。公元97年他派甘英向西出使，东汉因此得到更多西方交通消息。
**Story beat (en):** In 91 CE Ban Chao becomes Protector-General. In 97 CE he sends Gan Ying west, bringing Eastern Han more news of western routes.

**Characters and references**

- 班超 — `ban-chao.jpg` — Protector-General, same face.
- 甘英 has no figure ID: if shown, an unnamed Han envoy distinct from Ban Chao.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Ban Chao as protector.
- **Right:** an unnamed westbound envoy leaving the oasis gate.
- Open western sky.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left for 班超.
