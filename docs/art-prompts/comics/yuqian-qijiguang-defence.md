# Comic panel spec — `yuqian-qijiguang-defence`

明代邊防：于謙保衛北京與戚繼光抗倭守長城（1449–1569 年） / Ming Defence: Yu Qian Defends Beijing and Qi Jiguang Guards Coast & Wall (1449–1569)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s2-portraits-spec.md`](../portraits/s2-portraits-spec.md).

## Prerequisite

All canonical S2 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/yu-qian.jpg` — Upright Ming Minister of War (50s), lean weathered resolute face, neat dark-grey beard, black Ming *wushamao* gauze cap with horizontal wings, deep scarlet-vermilion Ming official robe with dark wind cloak.
- `public/images/figures/qi-jiguang.jpg` — Ming coastal & Great Wall general (40s–50s), crisp angular weathered face, neat dark moustache and pointed beard, Ming peaked steel helmet with bronze rim, dark-blue-and-iron studded cloth brigandine with ochre scarf and subtle crimson trim.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `yu-qian` | 于謙 / Yu Qian | `public/images/figures/yu-qian.jpg` | 土木堡之變後組織北京保衞戰的兵部尚書 |
| `qi-jiguang` | 戚繼光 / Qi Jiguang | `public/images/figures/qi-jiguang.jpg` | 先在浙江抗倭、後整修薊鎮長城的明將 |

Every figure ID above exists in `src/data/s2/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/yuqian-qijiguang-defence/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/yuqian-qijiguang-defence/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/yuqian-qijiguang-defence/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/yuqian-qijiguang-defence/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/yuqian-qijiguang-defence/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/yuqian-qijiguang-defence/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s2/comics.json` is wired later, store site-relative paths `images/comics/yuqian-qijiguang-defence/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `ming-rise-fall` / `wall-beijing`, timeline `wall-beijing-1449`, `beijing-defended`, `yingzong-return`, `taizhou-victory`, `wall-beijing-1569`, and the referenced figure profiles in `src/data/s2/figures.json`. After the Tumu Crisis (1449) when Emperor Yingzong was captured, some courtiers urged moving south. Minister of War Yu Qian insisted on holding Beijing, mobilizing troops and grain and deploying defenders outside the gates until Yingzong returned in 1450. Over a century later, Qi Jiguang drilled mutually supporting squads in Zhejiang, winning against coastal raiders near Taizhou (1561). Transferred north to Jizhen around 1569, he rebuilt brick wall sections and watchtowers. Note they lived a century apart — do NOT show them meeting! Classroom-safe, zero gore.

## GitHub handoff

Generate this strip on wave branch `art/s2-wave1-comics`, or on per-comic branch `art/comic-yuqian-qijiguang-defence` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s2-wave1-prompts-log.md`.

---

## Panel 1 — 土木堡之變與堅守之議 / Tumu Crisis and call to hold Beijing

**File:** `public/images/comics/yuqian-qijiguang-defence/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1449 年土木堡之變後，明英宗被俘，部分大臣主張南遷避難。兵部尚書于謙堅決主張守住北京，穩住朝野人心。
**Story beat (zh-CN):** 公元 1449 年土木堡之变后，明英宗被俘，部分大臣主张南迁避难。兵部尚书于谦坚决主张守住北京，稳住朝野人心。
**Story beat (en):** After Emperor Yingzong’s capture at Tumu in 1449, some ministers urged fleeing south. Minister of War Yu Qian insisted on holding Beijing to steady the court and realm.

**Characters and references**

- 于謙 — `yu-qian.jpg` — lean weathered face, black *wushamao*, deep scarlet-vermilion robe with dark cloak.
- Supporting: unnamed nervous courtiers leaning in beside blank memorial tables.

**Dialogue / overlay cue:** Narration only. Do not invent court quotations. Scrolls stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Yu Qian standing firm, gesturing steadily downward toward the floor.
- **Centre / right:** agitated courtiers in overcast hall shadow.
- Tense slate-grey vs resolute vermilion palette.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 2 — 北京保衞戰部署 / Defending Beijing’s gates

**File:** `public/images/comics/yuqian-qijiguang-defence/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 于謙調集各地軍隊與糧草，在北京城門外布防迎敵，成功守住京師。翌年明英宗獲釋返京，北方局勢暫告穩定。
**Story beat (zh-CN):** 于谦调集各地军队与粮草，在北京城门外布防迎敌，成功守住京师。翌年明英宗获释返京，北方局势暂告稳定。
**Story beat (en):** Yu Qian mobilized troops and grain outside Beijing’s city gates and successfully held the capital. Yingzong was released and returned the following year, easing the immediate crisis.

**Characters and references**

- 于謙 — `yu-qian.jpg` — windblown dark cloak over vermilion official robe on battlement.
- Supporting: unnamed Ming defenders lining city gates with plain spears and grain carts below.

**Dialogue / overlay cue:** Narration only. Classroom-safe, zero gore. Gate plaques stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Yu Qian directing defenders along towering stone battlements.
- **Centre / right:** orderly Ming rows deployed outside the closed city gate amid northern dust.
- Dramatic overcast battlement dusk.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 3 — 戚繼光浙江抗倭 / Qi Jiguang defends the coast

**File:** `public/images/comics/yuqian-qijiguang-defence/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 一個多世紀後，戚繼光在浙江招募訓練士兵，以小隊互相掩護的陣法應對沿海襲擊，公元 1561 年於台州一帶取得勝利。
**Story beat (zh-CN):** 一个多世纪后，戚继光在浙江招募训练士兵，以小队互相掩护的阵法应对沿海袭击，公元 1561 年于台州一带取得胜利。
**Story beat (en):** Over a century later, Qi Jiguang trained recruits in Zhejiang using small squads that shielded and supported one another, winning key victories against coastal raiders near Taizhou in 1561.

**Characters and references**

- 戚繼光 — `qi-jiguang.jpg` — peaked steel helmet, dark-blue-and-iron cloth brigandine, ochre scarf.
- Supporting: unnamed Ming squad soldiers holding bamboo-branch spears, shields, and halberds in tight cooperative formation.

**Dialogue / overlay cue:** Narration only. Do NOT depict Yu Qian. Classroom-safe training/skirmish stance, zero gore.

**Scene and staging (left / centre / right)**

- **Left:** Qi Jiguang directing cooperative squad drills.
- **Centre / right:** compact Ming unit advancing along misty coastal rice-field dyke against faint distant sails.
- Slate-blue sea mist, ochre scarf, and crisp brushwork.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 4 — 整修薊鎮長城與敵臺 / Strengthening the Jizhen Great Wall

**File:** `public/images/comics/yuqian-qijiguang-defence/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 約公元 1569 年，戚繼光調任薊鎮，整修磚石邊牆與空心敵臺，讓沿線駐軍能彼此呼應，加強北部防禦。
**Story beat (zh-CN):** 约公元 1569 年，戚继光调任蓟镇，整修砖石边墙与空心敌台，让沿线驻军能彼此呼应，加强北部防御。
**Story beat (en):** Around 1569, transferred to Jizhen on the northern frontier, Qi Jiguang reinforced brick Great Wall stretches and hollow watchtowers so garrisons could mutually support one another.

**Characters and references**

- 戚繼光 — `qi-jiguang.jpg` — inspecting brickwork atop a mountain ridge.
- Supporting: unnamed masons, haulers, and wall sentries lifting stone blocks.

**Dialogue / overlay cue:** Narration only. Stones and watchtower walls stay blank of inscriptions.

**Scene and staging (left / centre / right)**

- **Left:** Qi Jiguang pointing along a newly strengthened hollow watchtower.
- **Centre / right:** serpentine brick wall cresting steep mist-wrapped northern ridges.
- Cool mountain mist, slate brick, and ochre accents.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 5 — 京師與邊牆的雙重重擔 / Twin burdens of Ming defence

**File:** `public/images/comics/yuqian-qijiguang-defence/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 從守衛京師到經營海防與長城，明廷長期承擔龐大軍費與築防開支，亦使晚明財政壓力愈益沉重。
**Story beat (zh-CN):** 从守卫京师到经营海防与长城，明廷长期承担庞大军费与筑防开支，亦使晚明财政压力愈益沉重。
**Story beat (en):** From holding Beijing to reinforcing coast and wall, prolonged military and fortification costs weighed heavily on Ming finances across the dynasty’s later decades.

**Characters and references**

- 于謙 — `yu-qian.jpg` — left side, Beijing gate dusk.
- 戚繼光 — `qi-jiguang.jpg` — right side, Great Wall ridge mist.
- Split-era retrospective: they lived a century apart and are not meeting.

**Dialogue / overlay cue:** Narration only. Borderless split-mood panel.

**Scene and staging (left / centre / right)**

- **Left:** Yu Qian against towering crimson-lit Beijing battlements.
- **Right:** Qi Jiguang against sweeping blue-grey mountain wall.
- Unmistakable visual distinction: civil *wushamao* vs iron helmet.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.
