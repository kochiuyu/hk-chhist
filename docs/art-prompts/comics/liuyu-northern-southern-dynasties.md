# Comic panel spec — `liuyu-northern-southern-dynasties`

劉裕建宋、北魏統一北方與北周滅齊（420–577 年） / Liu Song, Northern Wei Unification, and Northern Zhou (420–577 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md).

## Prerequisite

Reuses canonical S1 portraits **already merged on `main`** (`public/images/figures/taiwu.jpg`) plus new S1 Wave 5 portraits from [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) (`public/images/figures/liu-yu.jpg`). Wait until the new portraits exist on `main` or the wave branch before generating panels. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/liu-yu.jpg` — 劉裕（宋武帝） — Battle-hardened tall founder of Liu Song (50s), iron-and-bronze commander cap, charcoal-steel lamellar under muted ochre-gold cloak.
- `public/images/figures/taiwu.jpg` — 北魏太武帝 — Vigorous Xianbei Northern Wei emperor (30s–40s), fierce martial gaze, steppe-influenced dark iron-and-bronze armour.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `liu-yu` | 劉裕（宋武帝） / Liu Yu | `public/images/figures/liu-yu.jpg` | 420 年代晉建宋（422 年去世，僅出現於 P1–P2） |
| `taiwu` | 北魏太武帝 / Emperor Taiwu of Northern Wei | `public/images/figures/taiwu.jpg` | 北魏太武帝，439 年統一北方（452 年去世，僅出現於 P3–P4） |

Existing IDs are in `src/data/s1/figures.json`; new IDs (`liu-yu`) are defined in [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) and should be wired into `src/data/s1/figures.json` alongside their portraits. Do not invent extra uncatalogued IDs.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/liuyu-northern-southern-dynasties/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/liuyu-northern-southern-dynasties/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/liuyu-northern-southern-dynasties/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/liuyu-northern-southern-dynasties/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/liuyu-northern-southern-dynasties/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/liuyu-northern-southern-dynasties/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s1/comics.json` is wired later, store site-relative paths `images/comics/liuyu-northern-southern-dynasties/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `wei-jin-division` / `jin-nanbeichao`, `north-politics-jiangnan` / `northern-politics`, timeline `jin-nanbeichao-420`, `northern-wei-439`, `jin-nanbeichao-577`, and S1 Wave 5 portrait spec. In 420 CE general Liu Yu replaced Eastern Jin with Liu Song (capital Jiankang), initiating the Southern Dynasties sequence of Song, Qi, Liang, and Chen (Liu Yu died in 422 CE). In 439 CE the Tuoba Xianbei Northern Wei under Emperor Taiwu conquered Northern Liang, ending the Sixteen Kingdoms in the north (Taiwu died in 452 CE). Over a century later in 577 CE Northern Zhou conquered Northern Qi, reunifying the north and supplying the military-political base inherited by Yang Jian (Emperor Wen of Sui). **Strict lifespans:** Liu Yu ONLY in P1–P2; Taiwu ONLY in P3–P4; NEITHER in P5 (577 CE)!

## GitHub handoff

Generate this strip on wave branch `art/s1-wave5-comics`, or on per-comic branch `art/comic-liuyu-northern-southern-dynasties` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave5-prompts-log.md`.

---

## Panel 1 — 劉裕整軍與北伐聲望 / Liu Yu rises through northern campaigns

**File:** `public/images/comics/liuyu-northern-southern-dynasties/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 東晉末年，出身寒門的將領劉裕屢次率軍平亂並北伐，累積龐大軍政威望。
**Story beat (zh-CN):** 东晋末年，出身寒门的将领刘裕屡次率军平乱并北伐，积累庞大军政威望。
**Story beat (en):** In late Eastern Jin, rising from humble origins, general Liu Yu won wide military prestige through campaigns against unrest and northern rivals.

**Characters and references**

- 劉裕（宋武帝） — `liu-yu.jpg` — rugged square-jawed face, iron-bronze cap, charcoal-steel lamellar under ochre-gold cloak.
- Supporting: unnamed southern river-crossing troops with plain spears.

**Dialogue / overlay cue:** Narration only. Zero text on banners.

**Scene and staging (left / centre / right)**

- **Left:** Liu Yu standing resolute beside riverbank camp rampart.
- **Right:** misty barges carrying infantry across wide northern tributary.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 劉裕代晉建宋 / Liu Yu founds Liu Song, 420

**File:** `public/images/comics/liuyu-northern-southern-dynasties/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 420 年，劉裕取代東晉建立宋朝，仍以建康為都。此後南方相繼經歷宋、齊、梁、陳四朝，合稱南朝。
**Story beat (zh-CN):** 公元 420 年，刘裕取代东晋建立宋朝，仍以建康为都。此后南方相继经历宋、齐、梁、陈四朝，合称南朝。
**Story beat (en):** In 420 CE Liu Yu replaced Eastern Jin with Liu Song at Jiankang, opening the Southern Dynasties sequence of Song, Qi, Liang, and Chen.

**Characters and references**

- 劉裕（宋武帝） — `liu-yu.jpg` — calm upright monarch overlooking Jiankang palace terrace.
- Supporting: unnamed civil scholars awaiting audience below marble steps.

**Dialogue / overlay cue:** Narration only. Palace eaves completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Liu Yu facing south-west across sunlit Jiankang rooftops.
- **Right:** tranquil emerald hills and broad city avenues.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 北魏太武帝統一北方 / Northern Wei unifies the north, 439

**File:** `public/images/comics/liuyu-northern-southern-dynasties/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 439 年，鮮卑拓跋氏建立的北魏在太武帝統率下攻滅北涼，結束十六國分立局面，統一黃河流域。
**Story beat (zh-CN):** 公元 439 年，鲜卑拓跋氏建立的北魏在太武帝统率下攻灭北凉，结束十六国分立局面，统一黄河流域。
**Story beat (en):** In 439 CE the Xianbei-led Northern Wei under Emperor Taiwu defeated Northern Liang, ending the Sixteen Kingdoms and unifying northern China.

**Characters and references**

- 北魏太武帝 — `taiwu.jpg` — vigorous Xianbei warrior-emperor in iron-and-bronze armour (**NO Liu Yu — died 422**).
- Supporting: unnamed northern cavalry riding past arid Hexi corridor ridge.

**Dialogue / overlay cue:** Narration only. Classroom-safe; banners blank.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Taiwu leading cavalry past stony mountain pass.
- **Right:** vast ochre plains beneath sweeping northern clouds.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 南北對峙並立 / North–South division endures

**File:** `public/images/comics/liuyu-northern-southern-dynasties/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 北方統一後仍與南朝隔淮河、長江分治，形成南北朝並立格局，但商貿、移民與佛教藝術仍持續跨界交流。
**Story beat (zh-CN):** 北方统一后仍与南朝隔淮河、长江分治，形成南北朝并立格局，但商贸、移民与佛教艺术仍持续跨界交流。
**Story beat (en):** Though Northern Wei and the Southern Dynasties ruled separate halves of China, trade, migration, and Buddhist art continued moving across the frontier.

**Characters and references**

- 北魏太武帝 — `taiwu.jpg` — distant northern ridge silhouette (borderless contrast).
- Supporting: unnamed riverboat merchants crossing broad misty central valley between north and south.

**Dialogue / overlay cue:** Narration only. Zero labels.

**Scene and staging (left / centre / right)**

- **Left:** cool stone northern watchtower overlooking dusty plain.
- **Right:** gentle river barges gliding south toward green willow banks.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 北周滅北齊、統一前奏 / Northern Zhou conquers Northern Qi, 577

**File:** `public/images/comics/liuyu-northern-southern-dynasties/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 一個多世紀後，公元 577 年北周攻滅北齊，北方再度統一。楊堅其後承繼北周軍政基礎，為隋朝統一全國鋪平道路。
**Story beat (zh-CN):** 一个多世纪后，公元 577 年北周攻灭北齐，北方再度统一。杨坚其后承继北周军政基础，为隋朝统一全国铺平道路。
**Story beat (en):** Over a century later in 577 CE, Northern Zhou conquered Northern Qi to reunify northern China—laying the institutional base Yang Jian inherited to found Sui.

**Characters and references**

- Supporting: unnamed 6th-century Northern Zhou iron-clad infantry marching steadily along mountain pass ridge toward misty eastern walls (**do NOT show Liu Yu or Taiwu — both lived over a century earlier**).

**Dialogue / overlay cue:** Narration only. Classroom-safe — zero blood/gore; banners blank.

**Scene and staging (left / centre / right)**

- **Left / centre:** disciplined northern columns descending stone valley road at dawn.
- **Right:** vast northern horizon opening into bright pale sunlight.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
