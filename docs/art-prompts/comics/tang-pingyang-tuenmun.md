# Comic panel spec — `tang-pingyang-tuenmun`

平陽公主娘子軍與唐代屯門軍鎮（617 年與唐代海路） / Princess Pingyang’s Army and the Tang Garrison at Tuen Mun (617 CE and the Tang sea route)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 2 portraits are specified in [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md) and must be generated on `art/s1-wave2-portraits` before this comic is drawn. If a Wave 1 portrait is also required, reuse the file already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/princess-pingyang.jpg` — princess-commander, practical high knot, light lamellar over crimson riding robe. Distinct from Princess Wencheng.
- `public/images/figures/jia-dan.jpg` — Tang chancellor-geographer, white beard, futou, indigo robes, blank rolled map. Distinct from Di Renjie.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `princess-pingyang` | 平陽公主 / Princess Pingyang | `public/images/figures/princess-pingyang.jpg` | 617年在關中起兵 |
| `jia-dan` | 賈耽 / Jia Dan | `public/images/figures/jia-dan.jpg` | 整理海路資料，記錄經屯門的航線 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/tang-pingyang-tuenmun/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/tang-pingyang-tuenmun/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/tang-pingyang-tuenmun/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/tang-pingyang-tuenmun/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/tang-pingyang-tuenmun/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/tang-pingyang-tuenmun/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/tang-pingyang-tuenmun/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `tang-open-society` / `tang-women` and `maritime-tuen-mun`, plus both profiles. Timeline: 617 Princess Pingyang raises troops in Guanzhong; 623 she is buried with military rites. Tuen Mun garrison and the Guangzhou sea route are noted about 736. Jia Dan presented the Hai Nei Hua Yi Tu in 801; the New Tang Book route out of Guangzhou passes Tuen Mun Shan. A Tang zhen was a military post guarding the approaches to Guangzhou. Do not invent a meeting between Pingyang and Jia Dan; they lived in different centuries. Show two linked Tang stories: women and military action in the founding years, and Hong Kong’s later maritime role.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave2-comics`, or on per-comic branch `art/comic-tang-pingyang-tuenmun` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave2-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 關中起兵 / Rising in Guanzhong

**File:** `public/images/comics/tang-pingyang-tuenmun/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 617年，平陽公主在關中招兵，聯絡各地武裝。她能動用家族財富和人際關係。
**Story beat (zh-CN):** 617年，平阳公主在关中招兵，联络各地武装。她能动用家族财富和人际关系。
**Story beat (en):** In 617 Princess Pingyang recruits troops in Guanzhong and contacts local armed groups, using family wealth and connections.

**Characters and references**

- 平陽公主 — `princess-pingyang.jpg` — armour over crimson riding robe.
- Supporting: Guanzhong recruits, varied faces; none copy the princess.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** Princess Pingyang reviewing recruits.
- **Right:** Guanzhong hills.
- Blank banners.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 2 — 娘子軍 / The women’s army

**File:** `public/images/comics/tang-pingyang-tuenmun/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 史書記錄了她的軍功。畫面表現她領兵，不要把普通唐代婦女的生活都畫成與她相同。
**Story beat (zh-CN):** 史书记录了她的军功。画面表现她领兵，不要把普通唐代妇女的生活都画成与她相同。
**Story beat (en):** The histories record her military achievements. Show her command; do not imply that ordinary Tang women lived the same way.

**Characters and references**

- 平陽公主 — `princess-pingyang.jpg` — leading troops.
- Supporting: mixed soldiers, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** the princess on horseback with her force.
- Open sky.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 3 — 軍禮送葬 / Military funeral rites

**File:** `public/images/comics/tang-pingyang-tuenmun/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 623年，平陽公主以軍禮送葬。朝廷曾爭論女子喪禮規格。
**Story beat (zh-CN):** 623年，平阳公主以军礼送葬。朝廷曾争论女子丧礼规格。
**Story beat (en):** In 623 Princess Pingyang is buried with military rites. The court debated the proper funeral rank for a woman.

**Characters and references**

- No living portrait required. If she is recalled, do not invent a deathbed scene with gore.
- Supporting: honour guard with blank banners, varied faces.

**Dialogue / overlay cue:** Narration only. Classroom-safe funeral, no body shown.

**Scene and staging (left / centre / right)**

- **Centre:** military honour guard and blank banners.
- **Background:** Chang’an.
- Quiet sky.

**Overlay safe zones**

- Narration: top-left.
- No speech bubble required.
- Bottom caption strip quiet.

---

## Panel 4 — 廣州海路 / The Guangzhou sea route

**File:** `public/images/comics/tang-pingyang-tuenmun/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 唐代廣州是海外商船雲集的港口。商船到珠江口後，還要沿水道內航。今天香港的屯門靠近珠江口。
**Story beat (zh-CN):** 唐代广州是海外商船云集的港口。商船到珠江口后，还要沿水道内航。今天香港的屯门靠近珠江口。
**Story beat (en):** Tang Guangzhou drew overseas ships. After the Pearl River mouth, ships still had to sail inland. Tuen Mun in today’s Hong Kong lies near that estuary.

**Characters and references**

- Supporting: Arab, Persian, and Chinese sailors as distinct groups, varied faces.
- 賈耽 need not appear yet.

**Dialogue / overlay cue:** Narration only. No modern city labels.

**Scene and staging (left / centre / right)**

- **Left:** ocean-going ships at the estuary.
- **Right:** the inner river toward Guangzhou.
- Hills of the Tuen Mun coast.

**Overlay safe zones**

- Narration: top-centre — sea sky.
- No named bubble required.
- Bottom caption strip quiet.

---

## Panel 5 — 屯門鎮與賈耽 / Tuen Mun garrison and Jia Dan

**File:** `public/images/comics/tang-pingyang-tuenmun/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 唐朝在屯門設鎮，駐兵守衛進出廣州的航道。賈耽整理中外交通資料；801年呈上地圖。把軍鎮和地理記錄合看，可見香港在唐代海路上的位置。
**Story beat (zh-CN):** 唐朝在屯门设镇，驻兵守卫进出广州的航道。贾耽整理中外交通资料；801年呈上地图。把军镇和地理记录合看，可见香港在唐代海路上的位置。
**Story beat (en):** Tang stationed troops at Tuen Mun to guard the Guangzhou route. Jia Dan compiled travel geography and presented a map in 801. Read together, the garrison and the route show Hong Kong’s place on the Tang sea road.

**Characters and references**

- 賈耽 — `jia-dan.jpg` — with a blank rolled map.
- Supporting: Tuen Mun garrison soldiers, varied faces.
- Do not place 平陽公主 in this 8th–9th century panel.

**Dialogue / overlay cue:** Narration only. Maps stay unlabelled.

**Scene and staging (left / centre / right)**

- **Left:** Tuen Mun garrison watching the channel.
- **Right:** Jia Dan with the blank map.
- Estuary haze.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-right for 賈耽.
