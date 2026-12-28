# Comic panel spec — `western-jin-unification`

晉武帝統一與八王之亂（公元 266–291 年及其後） / Emperor Wu of Jin Unifies the Realm, then the Eight Princes Fight (266–291 CE and after)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave3-portraits-spec.md`](../portraits/s1-wave3-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 3 portraits are specified in [`s1-wave3-portraits-spec.md`](../portraits/s1-wave3-portraits-spec.md) and must be generated on `art/s1-wave3-portraits` before this comic is drawn. Do not invent a second face for any named figure.
    10|
Required references for this strip:

- `public/images/figures/emperor-wu-jin.jpg` — Western Jin founder, composed square-oval face, neat dark beard, Jin imperial cap, muted crimson-and-gold robes. Distinct from Emperor Yuan of Jin and from Cao Pi.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `emperor-wu-jin` | 晉武帝（司馬炎） / Emperor Wu of Jin (Sima Yan) | `public/images/figures/emperor-wu-jin.jpg` | 代魏建晉，280年滅吳統一 |
    20|
Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed. The eight princes have no figure IDs.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/western-jin-unification/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/western-jin-unification/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
    30|| 2 | `public/images/comics/western-jin-unification/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/western-jin-unification/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/western-jin-unification/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/western-jin-unification/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/western-jin-unification/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1 portraits already on `main`.
    40|
## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, seals, coins, plaques, oracle bones, paper sheets, and palace signs stay **blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, monks, sailors) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
- Classroom-safe: no graphic gore. Battle damage may show torn cloth, smoke, and a wounded stance.

    50|## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.

These comics are not yet wired in `src/data/s1/comics.json`. The zone notes below are drafting guides for Antigravity, not locked overlay coordinates.

    60|## Historical grounding

Grounded in `wei-jin-division` / `jin-nanbeichao`, timeline `jin-nanbeichao-263`, `jin-nanbeichao-266`, `jin-unify-280`, and `northern-politics-291`, and the Emperor Wu of Jin profile. Wei conquered Shu Han in 263. Sima Yan founded Jin in the twelfth lunar month of Xianxi 2. Traditional chronologies often list 265; the Western calendar date falls in early 266. Jin conquered Wu in 280 and ended the three-way division. Western Jin then granted princes military commands. The War of the Eight Princes began in 291 and weakened northern defences. Emperor Wu died in 290. Do not invent accession quotations.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave3-comics`, or on per-comic branch `art/comic-western-jin-unification` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave3-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 魏滅蜀漢 / Wei conquers Shu Han

**File:** `public/images/comics/western-jin-unification/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 263 年魏滅蜀漢，三國只剩魏、吳。當時主持軍政的是司馬氏，國號仍是魏。
**Story beat (zh-CN):** 263 年魏灭蜀汉，三国只剩魏、吴。当时主持军政的是司马氏，国号仍是魏。
**Story beat (en):** Wei conquered Shu Han in 263, leaving Wei and Wu. The Sima family directed the campaign, while the dynastic name was still Wei.

**Characters and references**

- Supporting: unnamed Wei officers and Shu defenders, varied faces.
- Do not put 晉武帝 in imperial Jin dress in 263.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** Chengdu surrender scene, classroom-safe.
- **Left / right:** mountain roads.
- No labelled maps.

**Overlay safe zones**

- Narration: top strip.
- No speech bubble required.
- Bottom caption strip quiet.

---

## Panel 2 — 代魏建晉 / Founding Jin

**File:** `public/images/comics/western-jin-unification/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 司馬炎在魏咸熙二年十二月代魏建晉。按傳統紀年常記作 265 年，換算公曆已是 266 年初。他在洛陽稱帝，史稱西晉。
**Story beat (zh-CN):** 司马炎在魏咸熙二年十二月代魏建晋。按传统纪年常记作 265 年，换算公历已是 266 年初。他在洛阳称帝，史称西晋。
**Story beat (en):** Sima Yan founded Jin in the twelfth lunar month of Xianxi 2. Often listed as 265, the Western date falls in early 266. He ruled from Luoyang.

**Characters and references**

- 晉武帝 — `emperor-wu-jin.jpg`.
- Supporting: unnamed Wei-Jin officials, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Wu of Jin.
- **Right:** Luoyang hall.
- Distinct from Cao Pi’s Wei black-gold look.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 準備攻吳 / Preparing against Wu

**File:** `public/images/comics/western-jin-unification/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 西晉繼承魏的資源，接掌北方和四川，準備攻吳。
**Story beat (zh-CN):** 西晋继承魏的资源，接掌北方和四川，准备攻吴。
**Story beat (en):** Western Jin inherited Wei’s resources, including the north and Sichuan, and prepared to attack Wu.

**Characters and references**

- 晉武帝 — `emperor-wu-jin.jpg`.
- Supporting: shipwrights and officers, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Wu.
- **Right:** river shipyards, blank banners.
- Open sky.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 4 — 滅吳統一 / Conquering Wu

**File:** `public/images/comics/western-jin-unification/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 280 年西晉滅吳，結束三國分立。統一完成，並不表示此後可以長治久安。
**Story beat (zh-CN):** 280 年西晋灭吴，结束三国分立。统一完成，并不表示此后可以长治久安。
**Story beat (en):** In 280 Jin conquered Wu and ended the three kingdoms. Unification did not guarantee lasting peace.

**Characters and references**

- 晉武帝 — `emperor-wu-jin.jpg`.
- Supporting: Jin troops entering a southern river city, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Wu.
- **Right:** Yangzi crossing, classroom-safe.
- No gore.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 5 — 八王之亂 / War of the Eight Princes

**File:** `public/images/comics/western-jin-unification/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 西晉分封宗室，部分諸王掌握兵權。291 年起宗室爭奪朝政，反覆動兵，北方防務和農業都受破壞。
**Story beat (zh-CN):** 西晋分封宗室，部分诸王掌握兵权。291 年起宗室争夺朝政，反复动兵，北方防务和农业都受破坏。
**Story beat (en):** Western Jin granted princes military commands. From 291 rival princes fought for the court, damaging northern defences and farming.

**Characters and references**

- 晉武帝 may be absent; he died in 290. If a later Jin court appears, do not reuse his face for another prince.
- Supporting: unnamed princes with troops, varied faces and ages.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** two princely camps facing each other.
- **Left / right:** damaged fields.
- Classroom-safe, no gore.

**Overlay safe zones**

- Narration: top strip.
- No speech bubble required.
- Bottom caption strip quiet.
