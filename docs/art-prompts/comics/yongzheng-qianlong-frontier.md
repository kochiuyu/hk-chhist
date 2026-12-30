# Comic panel spec — `yongzheng-qianlong-frontier`

康雍乾盛世與邊疆治理（1691–1796 年） / High Qing Frontier Rule and Turn to Decline: Kangxi, Yongzheng, and Qianlong (1691–1796)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s2-portraits-spec.md`](../portraits/s2-portraits-spec.md).

## Prerequisite

All canonical S2 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/kangxi.jpg` — Long-reigning Qing emperor (40s–50s), lean intelligent watchful face, slim dark moustache and neat chin beard, Qing braided queue under woven rattan summer court hat with red tassel and pearl finial, warm ochre-gold imperial *jifu* with horse-hoof cuffs.
- `public/images/figures/yongzheng.jpg` — Meticulous Qing emperor (40s–50s), noticeably narrower sharper face than Kangxi or Qianlong, intense brows, thin sculpted dark moustache and slim chin tuft, Qing winter sable-trimmed court hat with crimson fringe, royal-indigo-and-muted-gold court robe with horse-hoof cuffs.
- `public/images/figures/qianlong.jpg` — Late High Qing emperor (60s–70s), fuller refined composed face, trimmed silver-white moustache and neatly combed chin beard, Qing formal winter or summer court hat with crimson tassel, warm amber-gold and muted sapphire-blue imperial robe with horse-hoof cuffs.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `kangxi` | 康熙帝 / Kangxi Emperor | `public/images/figures/kangxi.jpg` | 1691 年多倫會盟與 1696 年昭莫多之戰安撫北疆 |
| `yongzheng` | 雍正帝 / Yongzheng Emperor | `public/images/figures/yongzheng.jpg` | 西南改土歸流，調整青海並於 1727 年設駐藏大臣 |
| `qianlong` | 乾隆帝 / Qianlong Emperor | `public/images/figures/qianlong.jpg` | 1762 年設伊犁將軍、1771 年迎土爾扈特東歸；後期由盛轉衰 |

Every figure ID above exists in `src/data/s2/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/yongzheng-qianlong-frontier/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/yongzheng-qianlong-frontier/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/yongzheng-qianlong-frontier/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/yongzheng-qianlong-frontier/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/yongzheng-qianlong-frontier/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/yongzheng-qianlong-frontier/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s2/comics.json` is wired later, store site-relative paths `images/comics/yongzheng-qianlong-frontier/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `qing-multiethnic` / `ethnic-policies`, `mid-decline`, timeline `ethnic-policies-1691`, `jao-modo`, `qinghai-1724`, `ethnic-policies-1726`, `ethnic-policies-1727`, `ethnic-policies-1762`, `torghut-migration`, `white-lotus-1796`, and the referenced figure profiles in `src/data/s2/figures.json`. Under Kangxi, the Dolonnor assembly (1691) and Jao Modo victory (1696) consolidated northern frontiers. Under Yongzheng (1722–1735), the court settled Qinghai unrest (1724), expanded gaitu guiliu in parts of the southwest (c. 1726) replacing hereditary tusi chieftains with court-appointed officials, and stationed imperial residents in Tibet (1727). Under Qianlong (1735–1796), the General of Ili was installed (1762) and the Torghut Mongols returned eastward to Ili (1771). By Qianlong's late reign, rapid population growth, land pressure, and official corruption deepened hardship, followed by the White Lotus uprising (1796). Keep all scenes respectful, multi-ethnic, and text-free.

## GitHub handoff

Generate this strip on wave branch `art/s2-wave2-comics`, or on per-comic branch `art/comic-yongzheng-qianlong-frontier` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s2-wave2-prompts-log.md`.

---

## Panel 1 — 多倫會盟與北疆安撫 / Dolonnor assembly

**File:** `public/images/comics/yongzheng-qianlong-frontier/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1691 年，康熙帝與蒙古各部首領於多倫會盟；1696 年又在昭莫多擊敗噶爾丹，鞏固清廷在北部邊疆的管治。
**Story beat (zh-CN):** 公元 1691 年，康熙帝与蒙古各部首领于多伦会盟；1696 年又在昭莫多击败噶尔丹，巩固清廷在北部边疆的管治。
**Story beat (en):** In 1691 the Kangxi Emperor convened Mongol leaders at Dolonnor, and in 1696 defeated Galdan at Jao Modo, securing Qing authority across the northern frontier.

**Characters and references**

- 康熙帝 — `kangxi.jpg` — lean face, summer rattan court hat with red tassel, warm ochre-gold *jifu*.
- Supporting: unnamed Mongol nobles in fur-trimmed robes gathering calmly beside grassland tents.

**Dialogue / overlay cue:** Narration only. Tents and scrolls remain blank.

**Scene and staging (left / centre / right)**

- **Left:** Kangxi greeting gathered frontier leaders beneath an open ceremonial canopy.
- **Centre / right:** vast northern steppe horizon dotted with pale yurts.
- Sunlit ochre and clear sky-blue wash.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 2 — 雍正西南改土歸流 / Replacing hereditary chieftains

**File:** `public/images/comics/yongzheng-qianlong-frontier/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 雍正帝在位期間，約公元 1726 年在西南部分地區推行「改土歸流」，以朝廷委任的官員逐步取代世襲土司，加強中央管治。
**Story beat (zh-CN):** 雍正帝在位期间，约公元 1726 年在西南部分地区推行「改土归流」，以朝廷委任的官员逐步取代世袭土司，加强中央管治。
**Story beat (en):** During his reign, around 1726 the Yongzheng Emperor expanded *gaitu guiliu* in parts of the southwest, replacing hereditary *tusi* leaders with court-appointed officials.

**Characters and references**

- 雍正帝 — `yongzheng.jpg` — narrower sharper face, intense brows, sable winter court hat, royal-indigo-and-gold court robe.
- Supporting: unnamed appointed officials and local southwestern leaders in distinct embroidered-trim plain jackets.

**Dialogue / overlay cue:** Narration only. Seals and registers stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Yongzheng examining dispatches in a cool lamplit study.
- **Centre / right:** misty karst hills of the southwest where new local magistrates walk among terraced villages.
- Distinct royal-indigo study vs misty jade hills.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 設駐藏大臣與青海善後 / Qinghai and Tibet arrangements

**File:** `public/images/comics/yongzheng-qianlong-frontier/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1724 年清廷平定青海亂事，1727 年設駐藏大臣。清朝因應不同地區原有制度，在各地採取不同的官制與軍政安排。
**Story beat (zh-CN):** 公元 1724 年清廷平定青海乱事，1727 年设驻藏大臣。清朝因应不同地区原有制度，在各地采取不同的官制与军政安排。
**Story beat (en):** After settling Qinghai in 1724, the Qing stationed imperial residents in Tibet in 1727—using flexible local institutions suited to each frontier region.

**Characters and references**

- 雍正帝 — `yongzheng.jpg` — focused royal-indigo winter robe.
- Supporting: unnamed envoys journeying beneath snow-capped plateau peaks toward dignified stone monastery-style walls (zero religious writing).

**Dialogue / overlay cue:** Narration only. Maps, prayer flags, and plaques stay free of text or symbols.

**Scene and staging (left / centre / right)**

- **Left:** Yongzheng reviewing plateau dispatches.
- **Centre / right:** caravan winding peacefully along misty Himalayan foothills and stone terraces.
- Cool indigo, slate, and snow-parchment palette.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 4 — 設伊犁將軍與土爾扈特東歸 / General of Ili and Torghut return

**File:** `public/images/comics/yongzheng-qianlong-frontier/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 乾隆帝於公元 1762 年設伊犁將軍統管新疆防務；1771 年土爾扈特部眾長途東歸抵達伊犁，標誌多民族清帝國疆域的鞏固。
**Story beat (zh-CN):** 乾隆帝于公元 1762 年设伊犁将军统管新疆防务；1771 年土尔扈特部众长途东归抵达伊犁，标志多民族清帝国疆域的巩固。
**Story beat (en):** The Qianlong Emperor installed the General of Ili in 1762 and welcomed the returning Torghut Mongols in 1771, marking the consolidation of the High Qing multi-ethnic empire.

**Characters and references**

- 乾隆帝 — `qianlong.jpg` — fuller refined face (60s), trimmed silver-white moustache and beard, warm amber-gold and sapphire-blue imperial robe.
- Supporting: unnamed Torghut families, horsemen, and camels arriving across sunlit western river valleys.

**Dialogue / overlay cue:** Narration only. Respectful dignified depiction of frontier peoples; zero text.

**Scene and staging (left / centre / right)**

- **Left:** Qianlong looking out warmly from a glowing palace pavilion terrace.
- **Centre / right:** sweeping western steppe valley with arriving herds and riders framed by distant snow peaks.
- Rich amber-gold and sapphire glow.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 5 — 盛世背後的隱憂 / Pressures beneath High Qing prosperity

**File:** `public/images/comics/yongzheng-qianlong-frontier/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 然而乾隆後期人口激增帶來耕地與生計壓力，加上吏治貪腐加深民怨。公元 1796 年白蓮教起義爆發，清朝漸由盛轉衰。
**Story beat (zh-CN):** 然而乾隆后期人口激增带来耕地与生计压力，加上吏治贪腐加深民怨。公元 1796 年白莲教起义爆发，清朝渐由盛转衰。
**Story beat (en):** Yet by Qianlong’s late reign rapid population growth strained farmland while official corruption deepened grievances. When the White Lotus uprising began in 1796, High Qing prosperity turned toward decline.

**Characters and references**

- 乾隆帝 — `qianlong.jpg` — older silver-bearded profile in dimming dusk pavilion light.
- Supporting: unnamed crowded rural farmers looking anxious beside sparse terraced plots and heavy distant clouds.

**Dialogue / overlay cue:** Narration only. Classroom-safe, zero gore or protest slogans.

**Scene and staging (left / centre / right)**

- **Left:** aging Qianlong silhouetted before ornate darkened eaves.
- **Right:** weary rural families crowding narrow dry farmland below lowering clouds.
- Shift from golden warmth to muted slate-grey.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplate lower-left.
