# Comic panel spec — `eastern-jin-feishui`

東晉立國與淝水之戰（317 年與 383 年） / Eastern Jin Founded, and the Battle of Fei River (317 and 383 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 2 portraits are specified in [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md) and must be generated on `art/s1-wave2-portraits` before this comic is drawn. If a Wave 1 portrait is also required, reuse the file already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/wang-dao.jpg` — Eastern Jin minister, long face, neat beard, tall cap, celadon-ink robes, blank tablet.
- `public/images/figures/emperor-yuan-jin.jpg` — founding emperor, anxious-noble face, light moustache, crimson-gold robes. Distinct from Wang Dao.
- `public/images/figures/fu-jian.jpg` — Former Qin ruler, full dark beard, fur-trim royal cap, ochre-iron armour-robe.
- `public/images/figures/xie-an.jpg` — Jin chief minister, calm oval face, grey beard, white-celadon robes. Do not show him as a field general.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `wang-dao` | 王導 / Wang Dao | `public/images/figures/wang-dao.jpg` | 協助司馬睿在建康立足 |
| `emperor-yuan-jin` | 晉元帝 / Emperor Yuan of Jin | `public/images/figures/emperor-yuan-jin.jpg` | 在建康重建晉室 |
| `fu-jian` | 苻堅 / Fu Jian | `public/images/figures/fu-jian.jpg` | 前秦君主，383年南下 |
| `xie-an` | 謝安 / Xie An | `public/images/figures/xie-an.jpg` | 淝水時在建康主持朝政 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/eastern-jin-feishui/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/eastern-jin-feishui/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/eastern-jin-feishui/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/eastern-jin-feishui/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/eastern-jin-feishui/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/eastern-jin-feishui/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/eastern-jin-feishui/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, seals, coins, plaques, oracle bones, paper sheets, and palace signs stay **blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, monks, sailors) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
- Classroom-safe: no graphic gore. Battle damage may show torn cloth, smoke, and a wounded stance.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.

These comics are not yet wired in `src/data/s1/comics.json`. The zone notes below are drafting guides for Antigravity, not locked overlay coordinates.

## Historical grounding

Grounded in `wei-jin-division`, `north-politics-jiangnan`, and the four profiles. After Yongjia, Sima Rui, with Wang Dao, rebuilt Jin at Jiankang: 317 Jin king, 318 emperor. A saying described Wang and Sima as sharing the realm. In 383 Fu Jian marched south and was defeated at the Fei River. Xie An directed the court at Jiankang; Xie Shi and Xie Xuan led the Beifu troops. Those two generals have no figure IDs. Separate the planner from the field commanders.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave2-comics`, or on per-comic branch `art/comic-eastern-jin-feishui` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave2-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 南渡建康 / Crossing south to Jiankang

**File:** `public/images/comics/eastern-jin-feishui/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 永嘉之亂後人口南遷。司馬睿在南方士族和南來士族支持下，準備在建康立足。
**Story beat (zh-CN):** 永嘉之乱后人口南迁。司马睿在南方士族和南来士族支持下，准备在建康立足。
**Story beat (en):** After Yongjia, people move south. Sima Rui, supported by southern and migrant families, prepares to stand at Jiankang.

**Characters and references**

- 晉元帝 — `emperor-yuan-jin.jpg` — still Sima Rui, same face.
- 王導 — `wang-dao.jpg`.
- Supporting: migrant families crossing the Yangzi, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Wang Dao.
- **Right:** Sima Rui.
- Yangzi crossing.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left for 王導 and lower-right for 晉元帝.

---

## Panel 2 — 東晉建立 / Eastern Jin founded

**File:** `public/images/comics/eastern-jin-feishui/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 317年司馬睿稱晉王，318年稱帝，史稱東晉。時人有「王與馬，共天下」的說法。
**Story beat (zh-CN):** 317年司马睿称晋王，318年称帝，史称东晋。时人有「王与马，共天下」的说法。
**Story beat (en):** In 317 Sima Rui becomes king of Jin and in 318 emperor: Eastern Jin. A saying spoke of Wang and Sima sharing the realm.

**Characters and references**

- 晉元帝 — `emperor-yuan-jin.jpg`.
- 王導 — `wang-dao.jpg`.
- Supporting: Jiankang courtiers.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Yuan of Jin.
- **Right:** Wang Dao with blank tablet.
- Jiankang hall.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplates lower-left and lower-right.

---

## Panel 3 — 苻堅南下 / Fu Jian marches south

**File:** `public/images/comics/eastern-jin-feishui/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 前秦在苻堅時統一北方。383年他大舉南下。
**Story beat (zh-CN):** 前秦在苻坚时统一北方。383年他大举南下。
**Story beat (en):** Under Fu Jian, Former Qin united the north. In 383 he launches a huge southern campaign.

**Characters and references**

- 苻堅 — `fu-jian.jpg`.
- Supporting: northern infantry and cavalry, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** Fu Jian with the southbound host.
- **Right:** the Huai–Fei river country.
- Blank banners.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left for 苻堅.

---

## Panel 4 — 謝安運籌 / Xie An directs from Jiankang

**File:** `public/images/comics/eastern-jin-feishui/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 淝水之戰時，謝安在建康主持朝政，謝石、謝玄等率北府兵出戰。要把運籌的宰相和前線將領分開。
**Story beat (zh-CN):** 淝水之战时，谢安在建康主持朝政，谢石、谢玄等率北府兵出战。要把运筹的宰相和前线将领分开。
**Story beat (en):** During the Fei River battle Xie An directs the court at Jiankang; Xie Shi and Xie Xuan lead Beifu troops. Keep the planner separate from the field commanders.

**Characters and references**

- 謝安 — `xie-an.jpg` — in Jiankang, white robes, not armour.
- Supporting: unnamed Jin officers receiving orders; do not invent figure IDs for Xie Shi or Xie Xuan.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** Xie An in the Jiankang hall.
- **Right:** messengers leaving for the front.
- Calm interior, not a battlefield.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left for 謝安.

---

## Panel 5 — 淝水之勝 / Victory at the Fei River

**File:** `public/images/comics/eastern-jin-feishui/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 383年前秦在淝水被東晉擊敗。戰後北方再度分裂，東晉保住南方。
**Story beat (zh-CN):** 383年前秦在淝水被东晋击败。战后北方再度分裂，东晋保住南方。
**Story beat (en):** In 383 Former Qin is defeated at the Fei River. The north splits again; Eastern Jin holds the south.

**Characters and references**

- Supporting: Jin and Former Qin troops as two groups; Fu Jian may appear in retreat, matching `fu-jian.jpg`.
- 謝安 need not be on the battlefield.

**Dialogue / overlay cue:** Narration only. Classroom-safe battle.

**Scene and staging (left / centre / right)**

- **Centre:** the Fei River fight, Jin holding the south bank.
- **Right:** northern retreat.
- Open sky.

**Overlay safe zones**

- Narration: top-left — river sky.
- Upper-right clear.
- Nameplate lower-left if 苻堅 is readable.
