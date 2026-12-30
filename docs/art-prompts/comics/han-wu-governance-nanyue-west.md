# Comic panel spec — `han-wu-governance-nanyue-west`

察舉、推恩令、平南越與西域都護（公元前 134–60 年） / Recommendations, Tui’en Decree, Nanyue, and Western Regions (134–60 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md).

## Prerequisite

Reuses canonical S1 portraits **already merged on `main`** (`public/images/figures/emperor-wu.jpg`) plus new S1 Wave 5 portraits from [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) (`public/images/figures/zhufu-yan.jpg`, `public/images/figures/zheng-ji.jpg`). Wait until the new portraits exist on `main` or the wave branch before generating panels. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/emperor-wu.jpg` — 漢武帝 — Ambitious Western Han emperor (40s–50s), firm commanding gaze, dark imperial *mianguan* cap, dark crimson-and-black Han imperial robe (died 87 BCE).
- `public/images/figures/zhufu-yan.jpg` — 主父偃 — Incisive Western Han strategist (40s–50s), lean keen face, neat dark beard, Han *jinxiangguan* cap, bronze-olive and indigo long robe.
- `public/images/figures/zheng-ji.jpg` — 鄭吉 — Seasoned Western Han frontier general (40s–50s), wind-bronzed rugged face, iron-and-leather frontier officer helmet, dusty ochre-brown lamellar armour.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `emperor-wu` | 漢武帝 / Emperor Wu of Han | `public/images/figures/emperor-wu.jpg` | 漢武帝，推行察舉孝廉、推恩令與南征南越（前 87 年去世） |
| `zhufu-yan` | 主父偃 / Zhufu Yan | `public/images/figures/zhufu-yan.jpg` | 向漢武帝獻議推行推恩令之謀臣 |
| `zheng-ji` | 鄭吉 / Zheng Ji | `public/images/figures/zheng-ji.jpg` | 公元前 60 年首任西域都護 |

Existing IDs are in `src/data/s1/figures.json`; new IDs (`zhufu-yan`, `zheng-ji`) are defined in [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) and should be wired into `src/data/s1/figures.json` alongside their portraits. Do not invent extra uncatalogued IDs.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/han-wu-governance-nanyue-west/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/han-wu-governance-nanyue-west/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/han-wu-governance-nanyue-west/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/han-wu-governance-nanyue-west/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/han-wu-governance-nanyue-west/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/han-wu-governance-nanyue-west/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s1/comics.json` is wired later, store site-relative paths `images/comics/han-wu-governance-nanyue-west/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1–S3 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, scrolls, books, banknotes, clay type blocks, treaties, globes, newspapers, ships, monuments, signs, and plaques stay **completely blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, merchants, sailors, students) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
- Classroom-safe: **no graphic blood, gore, shootings, bombings, torture, suicides, or executions**. Battle or crisis scenes stay dignified, showing dust, smoke, shelter, maps, or calm resolve.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.

These S1 Wave 5 strips are not yet wired in `src/data/s1/comics.json`. The zone notes below are drafting guides for generation, not locked overlay coordinates.

## Historical grounding

Grounded in `han-politics-exchange` / `han-founding-wu`, `western-regions`, timeline `han-founding-wu-134bc`, `han-founding-wu-127bc`, `nanyue-annexed`, `western-regions-60bc`, and S1 Wave 5 portrait spec. In 134 BCE Emperor Wu expanded *chaju xiaolian* (recommendations for filial piety and integrity). In 127 BCE Zhufu Yan's *tui'enling* decree let princes divide fiefs among all sons, shrinking regional kingdoms peacefully. In 111 BCE Han armies took Panyu, ending Nanyue and placing today's Hong Kong region within Nanhai Commandery / Panyu County. In 60 BCE (after Emperor Wu's death in 87 BCE!) Han established the Protectorate of the Western Regions under Zheng Ji. **Strict lifespan:** NO Emperor Wu in P5 (60 BCE)! Blank maps/slips, zero gore.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave5-comics`, or on per-comic branch `art/comic-han-wu-governance-nanyue-west` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave5-prompts-log.md`.

---

## Panel 1 — 擴大察舉孝廉 / Expanding recommendations for office

**File:** `public/images/comics/han-wu-governance-nanyue-west/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 134 年，漢武帝擴大察舉「孝廉」制度，由郡國按品行與聲譽向朝廷推薦人才，打開士人入仕渠道。
**Story beat (zh-CN):** 公元前 134 年，汉武帝扩大察举“孝廉”制度，由郡国按品行与声誉向朝廷推荐人才，打开士人入仕渠道。
**Story beat (en):** In 134 BCE Emperor Wu expanded the recommendation system (*chaju xiaolian*), inviting commanderies to nominate upright local scholars for office.

**Characters and references**

- 漢武帝 — `emperor-wu.jpg` — imposing dark *mianguan*, crimson-and-black imperial robe.
- Supporting: unnamed local elders recommending a humble young scholar carrying blank bamboo bundles.

**Dialogue / overlay cue:** Narration only. Bamboo slips blank.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Wu inspecting recommendation rolls from raised Chang’an hall.
- **Right:** orderly regional scholars waiting beneath sunny courtyard trees.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 主父偃獻「推恩令」 / Zhufu Yan’s Tui’en Decree, 127 BCE

**File:** `public/images/comics/han-wu-governance-nanyue-west/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 127 年，漢武帝採納主父偃建議頒行「推恩令」，容許諸侯王把封地分給眾子。封國逐代縮小，中央無須動兵便強化控制。
**Story beat (zh-CN):** 公元前 127 年，汉武帝采纳主父偃建议颁行“推恩令”，容许诸侯王把封地分给众子。封国逐代缩小，中央无须动兵便强化控制。
**Story beat (en):** In 127 BCE Emperor Wu enacted Zhufu Yan’s decree letting princes divide fiefs among all sons, peacefully shrinking regional estates and easing central control.

**Characters and references**

- 漢武帝 — `emperor-wu.jpg` — left, approving gesture.
- 主父偃 — `zhufu-yan.jpg` — lean keen face, bronze-olive and indigo robe, holding blank bamboo diagram.

**Dialogue / overlay cue:** Narration only. Maps and tablets completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Wu leaning over blank wooden territory grid.
- **Right:** Zhufu Yan gesturing calmly across neatly divided blank wooden blocks.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 漢軍攻取番禺、嶺南設郡 / Han takes Panyu and Nanyue, 111 BCE

**File:** `public/images/comics/han-wu-governance-nanyue-west/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 111 年，漢軍攻取番禺，結束南越國，並於嶺南設立南海等郡。今香港一帶隸屬南海郡番禺縣，融入漢朝行政體系。
**Story beat (zh-CN):** 公元前 111 年，汉军攻取番禺，结束南越国，并于岭南设立南海等郡。今香港一带隶属南海郡番禺县，融入汉朝行政体系。
**Story beat (en):** In 111 BCE Han armies entered Panyu, ending the kingdom of Nanyue and placing today’s Hong Kong region within Nanhai Commandery’s Panyu County.

**Characters and references**

- Supporting: unnamed Han river fleet approaching subtropical Panyu timber quays flanked by misty southern hills echoing Pearl River estuary (classroom-safe, zero gore).

**Dialogue / overlay cue:** Narration only. Sails and banners blank.

**Scene and staging (left / centre / right)**

- **Left / centre:** wooden Han riverboats gliding toward coastal stockade walls.
- **Right:** lush misty southern peaks framing the Pearl River delta.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 絲路往來與西域需要護衛 / Safeguarding Silk Road corridors

**File:** `public/images/comics/han-wu-governance-nanyue-west/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 隨着張騫通西域及貿易展開，漢廷在河西與西域沿線設立烽燧與屯田，保障商隊往來與各國聯絡。
**Story beat (zh-CN):** 随着张骞通西域及贸易展开，汉廷在河西与西域沿线设立烽燧与屯田，保障商队往来与各国联络。
**Story beat (en):** Following Silk Road contact, Han maintained watch-beacons and oasis farms across the western corridor to keep caravans and envoys moving safely.

**Characters and references**

- Supporting: unnamed merchant camels winding past earthen watchtower and irrigated oasis palms below arid snow peaks.

**Dialogue / overlay cue:** Narration only. Zero writing on pennants.

**Scene and staging (left / centre / right)**

- **Left:** desert watchtower silhouetted against warm amber dusk.
- **Right:** camel caravan following slender green oasis stream.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 公元前 60 年設西域都護 / Protectorate of the Western Regions

**File:** `public/images/comics/han-wu-governance-nanyue-west/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 60 年，漢廷設立西域都護府，由鄭吉出任首任都護，統籌駐軍與協調西域各國關係，守護絲路暢通。
**Story beat (zh-CN):** 公元前 60 年，汉廷设立西域都护府，由郑吉出任首任都护，统筹驻军与协调西域各国关系，守护丝路畅通。
**Story beat (en):** In 60 BCE—after Emperor Wu’s lifetime—Han established the Protectorate of the Western Regions under Zheng Ji to coordinate garrisons and relations with oasis states.

**Characters and references**

- 鄭吉 — `zheng-ji.jpg` — wind-bronzed frontier officer, iron-and-leather helmet, dusty ochre-brown armour (**NO Emperor Wu alive — died 87 BCE**).
- Supporting: unnamed oasis envoys greeting Han sentries beneath timber gate.

**Dialogue / overlay cue:** Narration only. Banners and frontier tablet completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Zheng Ji standing resolute outside earthen Wulei fortress gate.
- **Right:** distant snowy Tianshan peaks framing peaceful oasis trade road.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
