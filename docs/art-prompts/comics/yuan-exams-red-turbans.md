# Comic panel spec — `yuan-exams-red-turbans`

元朝科舉重開與紅巾軍起義（1315–1356 年） / Yuan Examinations Restored and the Red Turban Uprisings (1315–1356)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s2-wave3-portraits-spec.md`](../portraits/s2-wave3-portraits-spec.md).

## Prerequisite

All canonical S2 portraits below are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel.

Required references for this strip:

- `public/images/figures/zhu-yuanzhang.jpg` — 朱元璋（明太祖） — Founding Ming emperor (younger rebel leader in P5), stern craggy face, prominent square jaw, plain rust-ochre tunic.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `zhu-yuanzhang` | 朱元璋（明太祖） / Zhu Yuanzhang (Ming Taizu) | `public/images/figures/zhu-yuanzhang.jpg` | 元末加入紅巾軍起義隊伍（早期平民布衣／起義領袖造型） |

Every figure ID above exists in `src/data/s2/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/yuan-exams-red-turbans/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/yuan-exams-red-turbans/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/yuan-exams-red-turbans/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/yuan-exams-red-turbans/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/yuan-exams-red-turbans/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/yuan-exams-red-turbans/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s2/comics.json` is wired later, store site-relative paths `images/comics/yuan-exams-red-turbans/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

These S2 Wave 3 strips are not yet wired in `src/data/s2/comics.json`. The zone notes below are drafting guides for generation, not locked overlay coordinates.

## Historical grounding

Grounded in `yuan-governance` / `yuan-ethnic`, `ming-autocracy` / `late-yuan-founding`, timeline `yuan-ethnic-1315`, `late-yuan-founding-1351`, `late-yuan-founding-1356`, and S2 portrait specs. In 1315 Yuan held its first nationwide metropolitan civil-service examination (*huishi*), though quotas and exam requirements differed across ethnic groups. By the mid-14th century, Yellow River floods, heavy corvée labour, fiscal strain, and social unrest sparked the Red Turban uprisings in 1351. Zhu Yuanzhang later joined one branch of the rebels before rising in Jiangnan. Keep exam halls, papers, and banners completely blank; classroom-safe, zero gore.

## GitHub handoff

Generate this strip on wave branch `art/s2-wave3-comics`, or on per-comic branch `art/comic-yuan-exams-red-turbans` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s2-wave3-prompts-log.md`.

---

## Panel 1 — 元朝首次全國科舉會試 / First Yuan metropolitan examination

**File:** `public/images/comics/yuan-exams-red-turbans/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1315 年，元朝首次舉行全國科舉會試，重新打開士人藉考試入仕的途徑，但不同出身的考生在考試規定與名額上仍有差別。
**Story beat (zh-CN):** 公元 1315 年，元朝首次举行全国科举会试，重新打开士人借考试入仕的途径，但不同出身的考生在考试规定与名额上仍有差别。
**Story beat (en):** In 1315 Yuan held its first nationwide metropolitan exam, reopening a scholarly route into office—though rules and quotas differed across ethnic groups.

**Characters and references**

- Supporting: unnamed Yuan exam candidates of varied dress and ages writing quietly inside timber courtyard booths supervised by robed examiners.

**Dialogue / overlay cue:** Narration only. Exam sheets and gate plaques completely blank.

**Scene and staging (left / centre / right)**

- **Left / centre:** quiet grey-stone examination courtyard rows with seated candidates.
- **Right:** overseers standing beneath shadowed eaves.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 黃河水災與賦役沉重 / Yellow River floods and heavy labour

**File:** `public/images/comics/yuan-exams-red-turbans/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 元末朝政日衰，加上黃河屢次決堤、糧價上升與沉重治河勞役，中原百姓生活困苦，社會不滿迅速累積。
**Story beat (zh-CN):** 元末朝政日衰，加上黄河屡次决堤、粮价上升与沉重治河劳役，中原百姓生活困苦，社会不满迅速累积。
**Story beat (en):** In late Yuan, repeated Yellow River floods, rising grain costs, and heavy dyke-repair conscription strained ordinary households across northern China.

**Characters and references**

- Supporting: unnamed muddy river-dyke labourers pulling timber posts and woven earth baskets along swollen flooded embankments beneath dark rain clouds.

**Dialogue / overlay cue:** Narration only. Classroom-safe, dignified hardship — zero violence.

**Scene and staging (left / centre / right)**

- **Left:** weary labourers reinforcing breached earthen embankment with wooden stakes.
- **Centre / right:** broad brown floodwaters spreading across submerged rural huts.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 紅巾軍起義爆發 / Red Turban uprisings begin

**File:** `public/images/comics/yuan-exams-red-turbans/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1351 年，潁州等地爆發以紅巾為記的起義，各地武裝迅速並起，元廷難以同時平息。
**Story beat (zh-CN):** 公元 1351 年，颍州等地爆发以红巾为记的起义，各地武装迅速并起，元廷难以同时平息。
**Story beat (en):** In 1351 uprisings broke out at Yingzhou and elsewhere under plain crimson cloth headscarves, spreading quickly across rural prefectures beyond Yuan control.

**Characters and references**

- Supporting: unnamed late-Yuan peasants and boatmen tying plain blank crimson cloth bands around their heads, holding wooden staves and farm tools.

**Dialogue / overlay cue:** Narration only. Crimson headbands and cloth banners completely free of text or symbols. Zero gore.

**Scene and staging (left / centre / right)**

- **Left / centre:** surging line of varied rural recruits gathering along a dusty ridge at twilight.
- **Right:** distant county watchtower against amber storm sky.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 群雄各自割據 / Regional forces fragment late Yuan

**File:** `public/images/comics/yuan-exams-red-turbans/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 戰亂蔓延至江淮與江南，各地勢力分別據守城池與水路，元朝對地方的控制力大幅削弱。
**Story beat (zh-CN):** 战乱蔓延至江淮与江南，各地势力分别据守城池与水路，元朝对地方的控制力大幅削弱。
**Story beat (en):** Unrest spread along the Huai and Yangtze basins as rival regional bands seized walled towns and canal junctions, eroding Yuan authority.

**Characters and references**

- Supporting: unnamed riverboat bands and town militias watching across misty canal crossings in varied earth-toned robes.

**Dialogue / overlay cue:** Narration only. Banners and boat flags stay completely blank.

**Scene and staging (left / centre / right)**

- **Left / right:** wooden canal boats moored beneath overcast river-town walls.
- **Centre:** drifting morning mist separating rival factions.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 朱元璋投身起義 / Zhu Yuanzhang joins the movement

**File:** `public/images/comics/yuan-exams-red-turbans/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 家境貧寒的朱元璋其後加入淮西一支起義隊伍，逐步展現組織與統兵能力，為日後攻取集慶與建立明朝埋下伏筆。
**Story beat (zh-CN):** 家境贫寒的朱元璋其后加入淮西一支起义队伍，逐步展现组织与统兵能力，为日后攻取集庆与建立明朝埋下伏笔。
**Story beat (en):** Coming from a poor peasant household, Zhu Yuanzhang later joined a regional rebel band, rising through discipline and organization toward his 1356 advance on Jiqing.

**Characters and references**

- 朱元璋（明太祖） — `zhu-yuanzhang.jpg` — younger lean craggy face (naturalistic), plain worn ochre-rust cloth tunic and simple cloth headwrap (no Ming crown yet).

**Dialogue / overlay cue:** Narration only. Banners completely blank.

**Scene and staging (left / centre / right)**

- **Left:** young Zhu Yuanzhang standing steadily amidst dusty camp tents.
- **Centre / right:** winding road toward distant Yangtze hills lit by breaking sunrise.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
