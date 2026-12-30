# Comic panel spec — `yuefei-wentianxiang-song`

兩宋抗爭：岳飛北伐與文天祥過零丁洋（1127–1279 年） / Southern Song Resistance: Yue Fei’s Campaigns and Wen Tianxiang at Lingdingyang (1127–1279)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s2-portraits-spec.md`](../portraits/s2-portraits-spec.md).

## Prerequisite

All canonical S2 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/yue-fei.jpg` — Southern Song general (30s), heroic square-jawed determined face, deep noble brows, clean-shaven or very light moustache, Song crested iron-and-bronze helmet, bright-steel-and-teal *shanwenjia* armour with deep crimson commander cloak (no text or tattoos).
- `public/images/figures/wen-tianxiang.jpg` — Late Southern Song loyalist minister & poet (40s), slender resolute face, neat dark beard touched with early grey, windblown Song dark scholar cap, muted ink-blue and worn ochre cloak over faded crimson lining (no chains or gore).

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `yue-fei` | 岳飛 / Yue Fei | `public/images/figures/yue-fei.jpg` | 南宋抗金將領，1140 年郾城迎擊金軍 |
| `wen-tianxiang` | 文天祥 / Wen Tianxiang | `public/images/figures/wen-tianxiang.jpg` | 南宋末年抗元大臣，1279 年被俘過零丁洋 |

Every figure ID above exists in `src/data/s2/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/yuefei-wentianxiang-song/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/yuefei-wentianxiang-song/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/yuefei-wentianxiang-song/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/yuefei-wentianxiang-song/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/yuefei-wentianxiang-song/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/yuefei-wentianxiang-song/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s2/comics.json` is wired later, store site-relative paths `images/comics/yuefei-wentianxiang-song/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `song-politics-economy` / `southern-trade-hk`, `frontier-extended`, timeline `jingkang-1127`, `southern-trade-hk-1138`, `yancheng-battle`, `shaoxing-1141`, `southern-trade-hk-1276`, `yashan-1279`, `lingding-ocean`, and the referenced figure profiles in `src/data/s2/figures.json`. After the 1127 Jingkang collapse, Southern Song established Lin'an as its temporary capital (1138). Yue Fei trained disciplined troops and repelled Jin cavalry at Yancheng (1140). In 1141 the Shaoxing Peace Accord ended his campaign; Yue Fei was later killed (1142). Over a century later, as Yuan armies drove south in 1276 past the Hong Kong coast, Wen Tianxiang continued resistance after Lin'an fell. Captured in Guangdong, he passed Lingdingyang in the Pearl River estuary in 1279, refusing to urge other Song ministers to surrender (Yashan ended Song in 1279). Classroom-safe: NO back tattoos, NO poem text, NO execution or chains, NO gore.

## GitHub handoff

Generate this strip on wave branch `art/s2-wave1-comics`, or on per-comic branch `art/comic-yuefei-wentianxiang-song` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s2-wave1-prompts-log.md`.

---

## Panel 1 — 靖康南渡與岳家軍 / Southward move and Yue’s army

**File:** `public/images/comics/yuefei-wentianxiang-song/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1127 年靖康之變後，北宋滅亡，宋室南遷至臨安。抗金將領岳飛在長江防線整訓紀律嚴明的岳家軍，準備收復失地。
**Story beat (zh-CN):** 公元 1127 年靖康之变后，北宋灭亡，宋室南迁至临安。抗金将领岳飞在长江防线整训纪律严明的岳家军，准备收复失地。
**Story beat (en):** After the 1127 Jingkang crisis ended Northern Song, the court relocated to Lin’an. General Yue Fei trained a tightly disciplined army along the Yangtze frontier to defend the south.

**Characters and references**

- 岳飛 — `yue-fei.jpg` — crested helmet, bright-steel-and-teal *shanwenjia* armour, crimson cloak (no text or tattoos).
- Supporting: unnamed Song infantry drilling steadily in formation with shields and spears.

**Dialogue / overlay cue:** Narration only. Flags and banners stay completely blank (no 岳 character).

**Scene and staging (left / centre / right)**

- **Left:** Yue Fei standing resolutely on a riverside ridge.
- **Centre / right:** neat ranks of Song soldiers against misty northern hills.
- Steel, teal, and muted crimson palette.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 2 — 郾城迎擊金軍 / Battle of Yancheng

**File:** `public/images/comics/yuefei-wentianxiang-song/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1140 年，岳飛率軍在郾城迎擊金國騎兵，取得重要勝利，展示南宋軍隊仍具正面抗衡北方強敵的能力。
**Story beat (zh-CN):** 公元 1140 年，岳飞率军在郾城迎击金国骑兵，取得重要胜利，展示南宋军队仍具正面抗衡北方强敌的能力。
**Story beat (en):** In 1140 Yue Fei led Southern Song troops against Jin cavalry at Yancheng, winning a major defensive clash and proving the Song army could still stand up to northern forces.

**Characters and references**

- 岳飛 — `yue-fei.jpg` — hand on hilt, commanding forward movement amidst drifting dust.
- Supporting: unnamed Song infantry with long shields braced against distant unnamed Jin cavalry charges.

**Dialogue / overlay cue:** Narration only. Classroom-safe dramatic dust and momentum; zero blood or gore.

**Scene and staging (left / centre / right)**

- **Left:** Yue Fei leading disciplined Song shield-and-pike lines.
- **Centre / right:** charging silhouettes of distant Jin riders kicking up dust across flat northern plain.
- Dynamic ink brushwork and muted ochre dust.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 3 — 紹興和議與忠將蒙冤 / Shaoxing peace and Yue’s recall

**File:** `public/images/comics/yuefei-wentianxiang-song/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1141 年，南宋朝廷召回將領並與金達成《紹興和議》，岳飛其後被殺害。此事反映南宋朝政中和戰抉擇與君臣猜忌的複雜局面。
**Story beat (zh-CN):** 公元 1141 年，南宋朝廷召回将领并与金达成《绍兴和议》，岳飞其后被杀害。此事反映南宋朝政中和战抉择与君臣猜忌的复杂局面。
**Story beat (en):** In 1141 the court recalled its generals and concluded the Shaoxing Peace Accord with Jin; Yue Fei was later killed, highlighting the painful tension between war, peace, and court suspicion.

**Characters and references**

- 岳飛 — `yue-fei.jpg` — quiet dignified resolve, holding a blank rolled recall decree in dim overcast light.
- Supporting: unnamed court messenger standing somberly on the right with bowed head.

**Dialogue / overlay cue:** Narration only. Classroom-safe — NO prison chains, NO execution, NO blood. Decree stays blank.

**Scene and staging (left / centre / right)**

- **Left:** Yue Fei pausing solemnly in a shadowed camp pavilion.
- **Right:** receding rain-swept courier road and overcast mountains.
- Subdued cool charcoal, indigo, and fading crimson.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 4 — 宋廷南逃經香港沿海 / Retreat past coastal Hong Kong

**File:** `public/images/comics/yuefei-wentianxiang-song/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 一個多世紀後，元軍南下攻陷臨安。公元 1276 年宋廷南逃經過香港一帶沿海，文天祥仍四處組織兵馬抵抗元軍。
**Story beat (zh-CN):** 一个多世纪后，元军南下攻陷临安。公元 1276 年宋廷南逃经过香港一带沿海，文天祥仍四处组织兵马抵抗元军。
**Story beat (en):** Over a century later, Yuan armies captured Lin’an and the Song court fled south past the Hong Kong coast in 1276. Minister Wen Tianxiang kept rallying resistance forces.

**Characters and references**

- 文天祥 — `wen-tianxiang.jpg` — windblown ink-blue and worn ochre cloak over faded crimson lining.
- Supporting: unnamed weary Song retainers and coastal fishing boats in harbour mist.

**Dialogue / overlay cue:** Narration only. Do NOT depict Yue Fei (lived a century earlier).

**Scene and staging (left / centre / right)**

- **Left:** Wen Tianxiang gazing out over rocky coastal cliffs and misty islands evoking southern Guangdong / Hong Kong.
- **Centre / right:** scattered Song timber ships slipping through coastal haze.
- Atmospheric ink-blue sea wash.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 5 — 過零丁洋 / Crossing Lingdingyang

**File:** `public/images/comics/yuefei-wentianxiang-song/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1279 年，文天祥被俘後經珠江口零丁洋押送北上，寫下《過零丁洋》並拒絕勸降其他宋臣。同年崖山戰後南宋正式滅亡。
**Story beat (zh-CN):** 公元 1279 年，文天祥被俘后经珠江口零丁洋押送北上，写下《过零丁洋》并拒绝劝降其他宋臣。同年崖山战后南宋正式灭亡。
**Story beat (en):** Captured in Guangdong, Wen Tianxiang was carried past Lingdingyang in the Pearl River estuary in 1279, refusing to urge fellow Song ministers to surrender. That same year Song ended after Yashan.

**Characters and references**

- 文天祥 — `wen-tianxiang.jpg` — calm unyielding stance on a ship’s wooden deck, NO chains or gore.
- Supporting: unnamed escort guard silhouette further back in mist.

**Dialogue / overlay cue:** Narration only. Do NOT write poem lines on the sky or scrolls.

**Scene and staging (left / centre / right)**

- **Left:** Wen Tianxiang upright at the rail, wind tugging his cloak.
- **Centre / right:** vast choppy grey-jade estuary mist dissolving into pale horizon.
- Poignant restrained ink-wash finale.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplate lower-left.
