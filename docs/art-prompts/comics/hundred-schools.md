# Comic panel spec — `hundred-schools`

孔子周遊列國與百家爭鳴（春秋末至戰國） / Confucius Travels the States; the Hundred Schools Contend

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 2 portraits are specified in [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md) and must be generated on `art/s1-wave2-portraits` before this comic is drawn. If a Wave 1 portrait is also required, reuse the file already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/confucius.jpg` — older teacher, long grey-white beard, dark scholar cap, brown-cream travelling robes, blank slips.
- `public/images/figures/mencius.jpg` — Warring States Confucian, rounder face, shorter grey beard, pale cap, slate-blue robes. Distinct from Confucius.
- `public/images/figures/mozi.jpg` — austere Mohist, sun-browned face, cloth wrap, hemp robes, blank measuring rod. Distinct from both Confucians.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `confucius` | 孔子 / Confucius | `public/images/figures/confucius.jpg` | 周遊列國，講仁與禮 |
| `mencius` | 孟子 / Mencius | `public/images/figures/mencius.jpg` | 戰國儒家，以民生論仁政 |
| `mozi` | 墨子 / Mozi | `public/images/figures/mozi.jpg` | 墨家，兼愛非攻 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/hundred-schools/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/hundred-schools/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/hundred-schools/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/hundred-schools/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/hundred-schools/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/hundred-schools/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/hundred-schools/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `spring-autumn-warring-states` / `hundred-schools` and `case-studies`, plus the three profiles. Confucius lived 551–479 BCE, travelled among states, taught ren and ritual; disciples recorded him in the Analects. Timeline places Mohist impartial care about 450 BCE and travelling persuaders about 320 BCE. Mencius advised rulers such as King Hui of Liang and King Xuan of Qi on livelihoods. Mozi opposed aggressive war and Mohists studied defence. These three did not share one lifetime debate; show successive responses to disorder. Do not invent Analects quotations on the panels. Xunzi, Han Fei, Laozi, and Zhuangzi have no figure IDs.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave2-comics`, or on per-comic branch `art/comic-hundred-schools` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave2-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 孔子周遊 / Confucius travels

**File:** `public/images/comics/hundred-schools/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 孔子周遊列國，勸君主以身作則，並教導弟子實踐仁和禮。
**Story beat (zh-CN):** 孔子周游列国，劝君主以身作则，并教导弟子实践仁和礼。
**Story beat (en):** Confucius travels among the states, urging rulers to set an example, and teaches disciples benevolence and ritual.

**Characters and references**

- 孔子 — `confucius.jpg` — roadside or modest hall, blank slips.
- Supporting: disciples and a local ruler as unnamed extras, varied faces.

**Dialogue / overlay cue:** Narration only. Do not write Analects lines on slips.

**Scene and staging (left / centre / right)**

- **Left / centre:** Confucius teaching or addressing a court.
- **Right:** disciples with blank slips.
- Spring and Autumn roadside.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left for 孔子.

---

## Panel 2 — 教學傳仁 / Teaching in Lu

**File:** `public/images/comics/hundred-schools/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 弟子及後學把孔子言行記在《論語》中。
**Story beat (zh-CN):** 弟子及后学把孔子言行记在《论语》中。
**Story beat (en):** Disciples and later followers recorded Confucius’s words and deeds in the Analects.

**Characters and references**

- 孔子 — `confucius.jpg`.
- Supporting: disciples of varied ages.

**Dialogue / overlay cue:** Narration only. Bamboo slips stay blank.

**Scene and staging (left / centre / right)**

- **Centre:** Confucius among disciples.
- Quiet hall walls for overlays.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 3 — 孟子論民生 / Mencius on livelihoods

**File:** `public/images/comics/hundred-schools/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 孟子遊說梁惠王、齊宣王等，主張讓百姓有穩定生計，從農時和賦稅談仁政。
**Story beat (zh-CN):** 孟子游说梁惠王、齐宣王等，主张让百姓有稳定生计，从农时和赋税谈仁政。
**Story beat (en):** Mencius advises rulers such as King Hui of Liang and King Xuan of Qi that people need stable livelihoods, starting from the farming calendar and taxes.

**Characters and references**

- 孟子 — `mencius.jpg`.
- Supporting: a Warring States ruler as an unnamed extra, distinct from Mencius. The kings have no figure IDs.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Mencius in slate-blue travelling robes.
- **Right:** an unnamed royal audience.
- Warring States court.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left for 孟子.

---

## Panel 4 — 墨子非攻 / Mozi opposes aggression

**File:** `public/images/comics/hundred-schools/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 墨子主張兼愛、非攻。弟子研究守城，把非攻落到防禦實務。
**Story beat (zh-CN):** 墨子主张兼爱、非攻。弟子研究守城，把非攻落到防御实务。
**Story beat (en):** Mozi teaches impartial care and opposes aggressive war. Followers study city defence to put that opposition into practice.

**Characters and references**

- 墨子 — `mozi.jpg` — hemp robes, measuring rod.
- Supporting: Mohist defenders on a city wall, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Mozi.
- **Right:** a city wall with defensive tools, no labels.
- Dusk siege-prep, classroom-safe.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left for 墨子.

---

## Panel 5 — 百家爭鳴 / Many answers to disorder

**File:** `public/images/comics/hundred-schools/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 士人從不同角度提出主張，互相辯論，形成百家爭鳴。各國難題不同，同一套主張未必處處受歡迎。
**Story beat (zh-CN):** 士人从不同角度提出主张，互相辩论，形成百家争鸣。各国难题不同，同一套主张未必处处受欢迎。
**Story beat (en):** Thinkers argued from different starting points. Rulers facing different problems did not all welcome the same advice.

**Characters and references**

- 孔子、孟子、墨子 should **not** be forced into one impossible meeting. Show three successive vignettes or three separate roadside teachers, each matching his portrait, clearly different centuries of dress and age.
- If only one figure is large, keep the others smaller and still portrait-accurate.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Confucius, older, brown robes.
- **Centre:** Mencius, blue robes.
- **Right:** Mozi, hemp and cloth wrap.
- Three unmistakable silhouettes.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates along the lower edge for all three.
