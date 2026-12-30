# Comic panel spec — `song-qingli-xining-reforms`

北宋變法與黨爭：范仲淹、王安石與司馬光（1040–1085 年） / Northern Song Reforms and Debate: Fan Zhongyan, Wang Anshi, and Sima Guang (1040–1085)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s2-portraits-spec.md`](../portraits/s2-portraits-spec.md).

## Prerequisite

All canonical S2 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/fan-zhongyan.jpg` — Frontier-seasoned Northern Song scholar-official (50s), weathered noble angular face, neat grey-streaked beard, Song long-winged *futou*, muted indigo-and-ochre official robe with wool-lined travel collar.
- `public/images/figures/wang-anshi.jpg` — Northern Song reformer (40s–50s), lean gaunt intense face, unkempt sparse dark beard, dark Song long-winged *zhanjiao futou*, austere slate-grey-and-charcoal official robe.
- `public/images/figures/sima-guang.jpg` — Upright Northern Song historian & chancellor (50s–60s), broader calm thoughtful face, longer groomed grey-white beard, Song long-winged *futou*, warm muted burgundy-brown official robe with cream inner collar.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `fan-zhongyan` | 范仲淹 / Fan Zhongyan | `public/images/figures/fan-zhongyan.jpg` | 曾守延州邊防，1043 年推動慶曆新政 |
| `wang-anshi` | 王安石 / Wang Anshi | `public/images/figures/wang-anshi.jpg` | 1069 年主持熙寧變法，推行青苗法等新法 |
| `sima-guang` | 司馬光 / Sima Guang | `public/images/figures/sima-guang.jpg` | 《資治通鑑》主編，反對新法並於 1085 年撤改 |

Every figure ID above exists in `src/data/s2/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/song-qingli-xining-reforms/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/song-qingli-xining-reforms/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/song-qingli-xining-reforms/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/song-qingli-xining-reforms/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/song-qingli-xining-reforms/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/song-qingli-xining-reforms/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s2/comics.json` is wired later, store site-relative paths `images/comics/song-qingli-xining-reforms/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1–S3 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, scrolls, books, globes, newspapers, ships, monuments, signs, and plaques stay **completely blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, merchants, sailors) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
- Classroom-safe: **no graphic blood, gore, shootings, or executions**. Battle scenes may show dust, smoke, torn cloth, and tense stances.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.

These S2 strips are not yet wired in `src/data/s2/comics.json`. The zone notes below are drafting guides for generation, not locked overlay coordinates.

## Historical grounding

Grounded in `song-politics-economy` / `literati-reform`, timeline `fanzhongyan-yanzhou`, `literati-reform-1043`, `wang-1069`, `literati-reform-1069`, `sima-letter`, `sima-history`, `literati-reform-1085`, and the referenced figure profiles in `src/data/s2/figures.json`. Fan Zhongyan reorganized frontier defences at Yanzhou (1040) and pushed the Qingli reforms (1043), focusing on official appraisal, schools, and local governance. In 1069 Wang Anshi launched the Xining New Policies, including Green Sprouts farm loans. Sima Guang exchanged letters opposing Wang in 1070, fearing local officials chasing revenue would burden farmers. While out of office in Luoyang, Sima Guang compiled the Comprehensive Mirror and presented it in 1084. Returning to power in 1085, he repealed many New Policies; both men died in 1086. Keep every scroll, letter, and manuscript completely blank.

## GitHub handoff

Generate this strip on wave branch `art/s2-wave1-comics`, or on per-comic branch `art/comic-song-qingli-xining-reforms` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s2-wave1-prompts-log.md`.

---

## Panel 1 — 延州守邊與慶曆新政 / Yanzhou defence and Qingli reforms

**File:** `public/images/comics/song-qingli-xining-reforms/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 范仲淹曾在西北延州整頓邊防。公元 1043 年回朝後，他推動慶曆新政，建議加強考核官員、興辦學校及改善地方管治，反映文官兼理軍政的特色。
**Story beat (zh-CN):** 范仲淹曾在西北延州整顿边防。公元 1043 年回朝后，他推动庆历新政，建议加强考核官员、兴办学校及改善地方管治，反映文官兼理军政的特色。
**Story beat (en):** Fan Zhongyan fortified frontier defences at Yanzhou before urging court reforms in 1043—stricter official reviews, local schools, and cleaner administration—showing how civil officials managed military affairs too.

**Characters and references**

- 范仲淹 — `fan-zhongyan.jpg` — weathered face, indigo-and-ochre official robe with wool-lined travel collar, holding plain ivory tablet.
- Supporting: unnamed border sentries and local students in distant background.

**Dialogue / overlay cue:** Narration only. Tablet and slips stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Fan Zhongyan on a windswept northern rampart overlooking Yanzhou hills.
- **Centre / right:** crisp dawn battlements transitioning into a quiet school courtyard.
- Cool indigo-ochre frontier tones.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 2 — 熙寧變法起步 / Launch of the New Policies

**File:** `public/images/comics/song-qingli-xining-reforms/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1069 年，面對財政與邊防壓力，王安石主持熙寧變法。其中青苗法由官府向農民借出種子錢，希望減輕高利貸負擔並增加國庫收入。
**Story beat (zh-CN):** 公元 1069 年，面对财政与边防压力，王安石主持熙宁变法。其中青苗法由官府向农民借出种子钱，希望减轻高利贷负担并增加国库收入。
**Story beat (en):** Facing fiscal and frontier strain in 1069, Wang Anshi launched the New Policies. Green Sprouts loans lent seed money to farmers, aiming to curb usury while raising revenue.

**Characters and references**

- 王安石 — `wang-anshi.jpg` — lean gaunt intense face, sparse dark beard, austere slate-grey-and-charcoal official robe, holding blank policy slips.
- Supporting: unnamed rural farmers and clerks beside plain grain sacks and bronze coin strings.

**Dialogue / overlay cue:** Narration only. Policy slips and sacks stay blank; no readable characters on coins.

**Scene and staging (left / centre / right)**

- **Left:** Wang Anshi examining tied blank policy bundles in overcast Kaifeng light.
- **Centre / right:** village farmers receiving modest loans beside spring fields.
- Austere slate-grey balanced with muted green-ochre fields.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 書信論新法 / Debate by letter

**File:** `public/images/comics/song-qingli-xining-reforms/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1070 年，司馬光致信王安石辯論新法。他擔心地方官員急於追求收入與政績，強制攤派借貸，反而加重百姓負擔。
**Story beat (zh-CN):** 公元 1070 年，司马光致信王安石辩论新法。他担心地方官员急于追求收入与政绩，强制摊派借贷，反而加重百姓负担。
**Story beat (en):** In 1070 Sima Guang debated Wang Anshi by letter, warning that local officials chasing quotas and revenue could turn state loans into a heavy burden on ordinary farmers.

**Characters and references**

- 王安石 — `wang-anshi.jpg` — lean slate-grey robe.
- 司馬光 — `sima-guang.jpg` — broader calmer face, longer grey-white beard, burgundy-brown official robe.
- Supporting: none required (quiet split correspondence scene).

**Dialogue / overlay cue:** Narration only. Unfolded letter sheets stay completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Wang Anshi standing firmly by a cool secretariat window reading a blank sheet.
- **Right:** Sima Guang seated thoughtfully beside a warm lamp brushing a blank reply.
- Subtle atmospheric split inside one borderless panel.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 4 — 洛陽編《資治通鑑》 / Compiling the Comprehensive Mirror

**File:** `public/images/comics/song-qingli-xining-reforms/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 退出政壇核心後，司馬光長期在洛陽主持編撰史書，於公元 1084 年呈上《資治通鑑》，希望以歷代興衰作為施政借鏡。
**Story beat (zh-CN):** 退出政坛核心后，司马光长期在洛阳主持编撰史书，于公元 1084 年呈上《资治通鉴》，希望以历代兴衰作为施政借镜。
**Story beat (en):** Out of central office in Luoyang, Sima Guang led compilation of a vast chronicle, presenting the *Comprehensive Mirror* in 1084 as a historical guide for rulers and ministers.

**Characters and references**

- 司馬光 — `sima-guang.jpg` — calm scholar in burgundy-brown robe holding a thick bound blank manuscript.
- Supporting: two unnamed assistant scholars arranging plain stacks of paper and bamboo brush rests.

**Dialogue / overlay cue:** Narration only. No book titles or calligraphy text visible.

**Scene and staging (left / centre / right)**

- **Centre / left:** Sima Guang seated at a wide wooden archive desk piled with blank volumes.
- **Right:** assistant scholars carrying scrolls past warm lamplit bookshelves.
- Warm parchment, mahogany, and burgundy palette.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 5 — 新舊黨爭與政策轉向 / Factional rivalry and reversal

**File:** `public/images/comics/song-qingli-xining-reforms/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1085 年，司馬光回朝執政並撤改多項新法。此後新舊黨爭反覆拉鋸，朝政隨派系更替頻頻轉向，削弱了北宋的政策延續性。
**Story beat (zh-CN):** 公元 1085 年，司马光回朝执政并撤改多项新法。此后新旧党争反复拉锯，朝政随派系更替频频转向，削弱了北宋的政策延续性。
**Story beat (en):** Returning to power in 1085, Sima Guang repealed many New Policies. Recurring factional struggles between reformers and conservatives kept reversing policy and weakened Northern Song continuity.

**Characters and references**

- 司馬光 — `sima-guang.jpg` — burgundy-brown robe, presiding solemnly at court.
- 王安石 — `wang-anshi.jpg` — slate-grey robe, looking reflective in distant retirement on the opposing side (both died in 1086).
- Supporting: unnamed court officials divided silently on left and right.

**Dialogue / overlay cue:** Narration only. Split mood showing contrasting political stances without inventing shouting quotes.

**Scene and staging (left / centre / right)**

- **Left:** Sima Guang standing before divided court rows in cool daylight.
- **Right:** aging Wang Anshi gazing quietly out over distant hills.
- Contrasting burgundy and slate-grey tones.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.
