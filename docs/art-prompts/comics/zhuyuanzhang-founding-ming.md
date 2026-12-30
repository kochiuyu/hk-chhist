# Comic panel spec — `zhuyuanzhang-founding-ming`

元末群雄與明朝建立：朱元璋、張士誠與徐達（1356–1382 年） / Founding the Ming and Autocracy: Zhu Yuanzhang, Zhang Shicheng, and Xu Da (1356–1382)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s2-portraits-spec.md`](../portraits/s2-portraits-spec.md).

## Prerequisite

All canonical S2 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/zhu-yuanzhang.jpg` — Founding Ming emperor (50s–60s), stern heavy craggy face, prominent square jaw, austere grey-streaked full beard (naturalistic and respectful), black Ming *yishanguan* crown, deep golden-ochre dragon-free plain imperial robe with dark crimson piping.
- `public/images/figures/zhang-shicheng.jpg` — Late-Yuan Jiangnan rival ruler (40s), rounder shrewd merchant-turned-lord face, short dark trimmed beard, rich dark late-Yuan brocade cap with jade clasp (not *yishanguan*), muted plum-and-teal silk robe with light fur trim.
- `public/images/figures/xu-da.jpg` — Chief early-Ming general (40s–50s), composed broad dependable military face, neatly trimmed full dark beard, Ming bronze-rimmed iron helmet with crimson tassel, charcoal-iron-and-bronze brigandine armour over deep rust-red tunic.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `zhu-yuanzhang` | 朱元璋（明太祖） / Zhu Yuanzhang (Ming Taizu) | `public/images/figures/zhu-yuanzhang.jpg` | 1368 年建立明朝，廢丞相並設錦衣衞強化集權 |
| `zhang-shicheng` | 張士誠 / Zhang Shicheng | `public/images/figures/zhang-shicheng.jpg` | 元末以平江為據點的富庶江南割據者 |
| `xu-da` | 徐達 / Xu Da | `public/images/figures/xu-da.jpg` | 1367 年攻克平江，翌年北伐攻入元大都 |

Every figure ID above exists in `src/data/s2/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/zhuyuanzhang-founding-ming/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/zhuyuanzhang-founding-ming/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/zhuyuanzhang-founding-ming/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/zhuyuanzhang-founding-ming/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/zhuyuanzhang-founding-ming/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/zhuyuanzhang-founding-ming/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s2/comics.json` is wired later, store site-relative paths `images/comics/zhuyuanzhang-founding-ming/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `ming-autocracy` / `late-yuan-founding`, `autocratic-measures`, timeline `late-yuan-founding-1356`, `zhang-pingjiang`, `pingjiang-falls`, `ming-1368`, `ming-princes`, `hu-1380`, `autocratic-measures-1382`, and the referenced figure profiles in `src/data/s2/figures.json`. Amid Yellow River floods and Red Turban unrest (1351), Zhu Yuanzhang captured Jiqing (Nanjing) in 1356 while former salt-transporter Zhang Shicheng took Pingjiang (Suzhou), controlling the rich Taihu area. In 1367 General Xu Da captured Pingjiang. In 1368 Zhu Yuanzhang founded Ming at Nanjing and Xu Da marched north into Dadu. In 1370 Ming Taizu enfeoffed princes; in 1380, after the Hu Weiyong case, he abolished the chancellorship so the Six Ministries reported directly to the emperor; in 1382 he established the Embroidered Uniform Guard (Jinyiwei). Keep Zhu Yuanzhang naturalistic and dignified (never caricatured); keep all memorials blank and scenes classroom-safe.

## GitHub handoff

Generate this strip on wave branch `art/s2-wave1-comics`, or on per-comic branch `art/comic-zhuyuanzhang-founding-ming` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s2-wave1-prompts-log.md`.

---

## Panel 1 — 元末江南爭雄 / Rivals in Jiangnan

**File:** `public/images/comics/zhuyuanzhang-founding-ming/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 元末水災與賦役令民怨沸騰。公元 1356 年，朱元璋攻取集慶，張士誠則佔領平江，控制太湖一帶富庶地區，群雄並立。
**Story beat (zh-CN):** 元末水灾与赋役令民怨沸腾。公元 1356 年，朱元璋攻取集庆，张士诚则占领平江，控制太湖一带富庶地区，群雄并立。
**Story beat (en):** Amid late-Yuan floods and uprisings, Zhu Yuanzhang captured Jiqing in 1356 while wealthy former salt-transporter Zhang Shicheng held Pingjiang, commanding the prosperous Taihu region.

**Characters and references**

- 朱元璋（明太祖） — `zhu-yuanzhang.jpg` — stern craggy face (naturalistic), plain ochre-and-rust early rebel/commander tunic (prior to crown, or early Ming cap).
- 張士誠 — `zhang-shicheng.jpg` — rounder shrewd face, rich plum-and-teal silk robe with brocade cap.
- Supporting: unnamed river boats and guards on each side.

**Dialogue / overlay cue:** Narration only. Split composition — rivals do not share one hall. Banners stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Zhu Yuanzhang gazing steadily from Jiqing’s stone wall (ochre-rust palette).
- **Right:** Zhang Shicheng overlooking Pingjiang canal docks (plum-teal palette).
- Clear visual contrast in face, build, and costume.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 2 — 徐達攻克平江 / Xu Da takes Pingjiang

**File:** `public/images/comics/zhuyuanzhang-founding-ming/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1367 年，朱元璋派大將徐達圍攻平江，最終攻克城池，結束張士誠的江南割據，為建立明朝掃清障礙。
**Story beat (zh-CN):** 公元 1367 年，朱元璋派大将徐达围攻平江，最终攻克城池，结束张士诚的江南割据，为建立明朝扫清障碍。
**Story beat (en):** In 1367 General Xu Da besieged and captured Pingjiang, ending Zhang Shicheng’s Taihu regime and clearing the way for founding the Ming dynasty.

**Characters and references**

- 徐達 — `xu-da.jpg` — charcoal-iron-and-bronze brigandine armour, bronze-rimmed helmet with crimson tassel.
- 張士誠 — `zhang-shicheng.jpg` — plum-teal robe, weary defeated posture.
- Supporting: unnamed Ming soldiers advancing past a stone canal gate (no gore).

**Dialogue / overlay cue:** Narration only. Classroom-safe — no slaughter or burning bodies.

**Scene and staging (left / centre / right)**

- **Left:** Xu Da advancing firmly along the breached canal-city embankment.
- **Right:** Zhang Shicheng stepping back sombrely before shadowed city arches.
- Drifting smoke and crisp wet-stone ink washes.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 3 — 建明與北伐大都 / Founding Ming and taking Dadu

**File:** `public/images/comics/zhuyuanzhang-founding-ming/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1368 年，朱元璋在南京稱帝建立明朝。同年徐達率軍北伐攻入元大都，元朝退出中原，全國統治進入明代。
**Story beat (zh-CN):** 公元 1368 年，朱元璋在南京称帝建立明朝。同年徐达率军北伐攻入元大都，元朝退出中原，全国统治进入明代。
**Story beat (en):** In 1368 Zhu Yuanzhang founded the Ming dynasty in Nanjing. That same year Xu Da marched north and entered Yuan Dadu, ending Yuan rule over central China.

**Characters and references**

- 朱元璋（明太祖） — `zhu-yuanzhang.jpg` — black *yishanguan* crown, golden-ochre dragon-free plain imperial robe.
- 徐達 — `xu-da.jpg` — iron-bronze armour marching north in a split vista.
- Supporting: unnamed Ming guards and northern wall silhouettes.

**Dialogue / overlay cue:** Narration only. Palace and gate plaques remain blank.

**Scene and staging (left / centre / right)**

- **Left:** Ming Taizu standing atop Nanjing’s golden-lit palace terrace.
- **Right:** Xu Da riding with northern columns toward distant misty walls of Dadu.
- Split-mood triumphant golden-ochre and dusty steel palette.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 4 — 廢丞相、六部直屬 / Abolishing the chancellorship

**File:** `public/images/comics/zhuyuanzhang-founding-ming/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1380 年，胡惟庸案後明太祖廢除丞相，改由六部直接向皇帝報告。皇權高度集中，皇帝亦須親自批閱大量奏章。
**Story beat (zh-CN):** 公元 1380 年，胡惟庸案后明太祖废除丞相，改由六部直接向皇帝报告。皇权高度集中，皇帝亦须亲自批阅大量奏章。
**Story beat (en):** After the Hu Weiyong case in 1380, Ming Taizu abolished the chancellorship so the Six Ministries reported directly to the throne—centralising power while piling daily paperwork on the emperor.

**Characters and references**

- 朱元璋（明太祖） — `zhu-yuanzhang.jpg` — intense weary focus behind tall stacks of blank folded memorials.
- Supporting: six unnamed ministry officials in crimson and slate *wushamao* caps standing quietly below the dais.

**Dialogue / overlay cue:** Narration only. Memorials and tablets stay completely blank.

**Scene and staging (left / centre / right)**

- **Centre / left:** Ming Taizu seated behind towering stacks of plain memorial booklets.
- **Right:** neat line of officials waiting below in cool hall shadows.
- Warm lamp glow contrasting dark wooden pillars.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 5 — 設錦衣衞與集權皇政 / Establishing the Jinyiwei

**File:** `public/images/comics/zhuyuanzhang-founding-ming/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 明太祖一方面分封諸王鎮守邊防，一方面於公元 1382 年設立錦衣衞監察官民，進一步強化君主集權，也為後來政局埋下伏筆。
**Story beat (zh-CN):** 明太祖一方面分封诸王镇守边防，一方面于公元 1382 年设立锦衣卫监察官民，进一步强化君主集权，也为后来政局埋下伏笔。
**Story beat (en):** While enfeoffing princes along strategic frontiers, Ming Taizu founded the Embroidered Uniform Guard (*Jinyiwei*) in 1382 to monitor officials and subjects, tightening autocracy while sowing later tensions.

**Characters and references**

- 朱元璋（明太祖） — `zhu-yuanzhang.jpg` — austere silhouette framed by twilight palace doors.
- Supporting: two unnamed Jinyiwei guards in quiet dark-crimson embroidered-style plain coats standing vigilant by the courtyard steps (no text badges or weapons drawn).

**Dialogue / overlay cue:** Narration only. Classroom-safe — no torture or arrest violence.

**Scene and staging (left / centre / right)**

- **Left:** Ming Taizu standing calmly before the towering vermilion palace hall.
- **Centre / right:** vigilant guards silhouetted along the dusk courtyard stone walkway.
- Moody Nanjing dusk crimson and charcoal ink wash.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.
