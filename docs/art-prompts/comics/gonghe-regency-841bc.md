# Comic panel spec — `gonghe-regency-841bc`

國人暴動與共和行政（公元前 841 年） / The Capital Revolt and the Gonghe Regency (841 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md).

## Prerequisite

Requires new S1 Wave 5 portraits from [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) saved at `public/images/figures/<id>.jpg` before generating panels. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/king-li-zhou.jpg` — 周厲王 — Rigid haughty Western Zhou king (40s), heavy angular jaw, trimmed dark beard, dark woven Zhou crown, charcoal-black and muted crimson silk *shenyi*.
- `public/images/figures/duke-mu-shao.jpg` — 召穆公 — Measured Western Zhou elder minister (50s–60s), long weathered face, silver-streaked beard, dark *bian* cap, ochre-parchment and slate-jade court robe.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `king-li-zhou` | 周厲王 / King Li of Zhou | `public/images/figures/king-li-zhou.jpg` | 周厲王，施政苛急引發公元前 841 年國人暴動 |
| `duke-mu-shao` | 召穆公 / Duke Mu of Shao | `public/images/figures/duke-mu-shao.jpg` | 召穆公，平息危機並主持或參與共和行政過渡 |

Existing IDs are in `src/data/s1/figures.json`; new IDs (`king-li-zhou`, `duke-mu-shao`) are defined in [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) and should be wired into `src/data/s1/figures.json` alongside their portraits. Do not invent extra uncatalogued IDs.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/gonghe-regency-841bc/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/gonghe-regency-841bc/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/gonghe-regency-841bc/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/gonghe-regency-841bc/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/gonghe-regency-841bc/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/gonghe-regency-841bc/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s1/comics.json` is wired later, store site-relative paths `images/comics/gonghe-regency-841bc/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `western-zhou-feudal` / `feudal-effects`, timeline `feudal-effects-841bc`, and S1 Wave 5 portrait spec. In 841 BCE discontent over harsh rule and restrictions on speech/resources provoked the Capital Revolt (*guoren baodong*); King Li of Zhou fled Haojing and power passed to temporary regency (*Gonghe* administration, associated with ministers such as Duke Mu of Shao or Gongbo He). Crucially, 841 BCE marks the beginning of continuous exact annual chronology in Chinese history (*Shiji*). Keep bamboo slips, bronze vessels, and palace plaques blank; classroom-safe, zero gore.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave5-comics`, or on per-comic branch `art/comic-gonghe-regency-841bc` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave5-prompts-log.md`.

---

## Panel 1 — 周厲王嚴管言論與山林 / King Li’s harsh rule

**File:** `public/images/comics/gonghe-regency-841bc/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 西周後期，周厲王嚴密監察國人言論，又壟斷山林川澤之利，令都城鎬京內外怨聲載道。
**Story beat (zh-CN):** 西周后期，周厉王严密监察国人言论，又垄断山林川泽之利，令都城镐京内外怨声载道。
**Story beat (en):** In late Western Zhou, King Li curtailed open criticism and tightened royal control over forests and streams, stirring growing resentment in the capital Haojing.

**Characters and references**

- 周厲王 — `king-li-zhou.jpg` — heavy stern jaw, dark woven crown, charcoal-black and muted crimson silk *shenyi*.
- Supporting: unnamed stern palace guards standing outside dim colonnade.

**Dialogue / overlay cue:** Narration only. Zero writing on bamboo slips or wooden gates.

**Scene and staging (left / centre / right)**

- **Left:** King Li gesturing sharply from shadowed timber dais.
- **Right:** subdued townspeople glancing warily past palace pillars.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 召穆公進言勸誡 / Duke Mu urges restraint

**File:** `public/images/comics/gonghe-regency-841bc/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 大臣召穆公提醒周厲王，壓制民口難以長久化解不滿，若不順應民情恐致危機，但厲王未予採納。
**Story beat (zh-CN):** 大臣召穆公提醒周厉王，压制民口难以长久化解不满，若不顺应民情恐致危机，但厉王未予采纳。
**Story beat (en):** Elder minister Duke Mu of Shao cautioned that silencing public discontent could not hold back rising anger for long, yet King Li refused to change course.

**Characters and references**

- 召穆公 — `duke-mu-shao.jpg` — long weathered face, silver-streaked beard, ochre-parchment and slate-jade robe.
- 周厲王 — `king-li-zhou.jpg` — turning coldly away beside bronze tripod.

**Dialogue / overlay cue:** Narration only. Do not invent verbatim quotes.

**Scene and staging (left / centre / right)**

- **Left:** Duke Mu stepping forward earnestly holding a blank ivory tablet.
- **Right:** King Li turning rigidly toward dark hall hangings.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 公元前 841 年國人暴動 / Capital Revolt, 841 BCE

**File:** `public/images/comics/gonghe-regency-841bc/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 841 年，積怨已久的鎬京國人起來反抗。周厲王倉促出奔彘地，王宮秩序一時動搖。
**Story beat (zh-CN):** 公元前 841 年，积怨已久的镐京国人起来反抗。周厉王仓促出奔彘地，王宫秩序一时动摇。
**Story beat (en):** In 841 BCE frustrated capital residents rose up in protest. King Li fled Haojing into exile at Zhi, leaving the royal palace shaken.

**Characters and references**

- Supporting: unnamed Zhou capital townspeople gathering firmly with wooden staves outside closed bronze-studded palace gates (classroom-safe, zero blood/violence).

**Dialogue / overlay cue:** Narration only. Banners and walls completely blank.

**Scene and staging (left / centre / right)**

- **Left / centre:** determined crowd pressing calmly toward outer courtyard gate in dusk dust.
- **Right:** solitary royal chariot speeding away along distant river road.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 共和行政穩定王政 / Gonghe regency keeps order

**File:** `public/images/comics/gonghe-regency-841bc/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 厲王出奔後，周王室由大臣暫代政務，史稱「共和行政」，穩住了西周中央的日常運作。
**Story beat (zh-CN):** 厉王出奔后，周王室由大臣暂代政务，史称“共和行政”，稳住了西周中央的日常运作。
**Story beat (en):** With King Li in exile, interim regency rule—the Gonghe administration—managed court affairs and preserved stability in Western Zhou.

**Characters and references**

- 召穆公 — `duke-mu-shao.jpg` — composed calm statesman directing affairs beside court bronze vessels.
- Supporting: unnamed Zhou scribes sorting plain tied bamboo slips quietly.

**Dialogue / overlay cue:** Narration only. Slips and vessels completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Duke Mu conferring steadily with fellow elder nobles.
- **Right:** sunlit morning courtyard returning to calm order.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 中國歷史確切紀年之始 / Start of continuous chronology

**File:** `public/images/comics/gonghe-regency-841bc/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 841 年是司馬遷《史記》得以確切繫年的起點，自此中國歷史擁有連續而清晰的年度紀錄。
**Story beat (zh-CN):** 公元前 841 年是司马迁《史记》得以确切系年的起点，自此中国历史拥有连续而清晰的年度纪录。
**Story beat (en):** The year 841 BCE is the earliest point from which Sima Qian’s records establish exact year-by-year chronology, anchoring continuous Chinese historical dating.

**Characters and references**

- Supporting: unnamed historian-scribe arranging neat plain tied bamboo chronicles across a sunlit wooden table beside a bronze bell.

**Dialogue / overlay cue:** Narration only. Bamboo slips stay strictly blank — ZERO digits or characters.

**Scene and staging (left / centre / right)**

- **Left:** calm hands tying neat blank bamboo chronicle bundles.
- **Centre / right:** warm parchment light across palace terrace symbolizing enduring record-keeping.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
