# Comic panel spec — `kumarajiva-changan-translation`

鳩摩羅什長安譯經與文化交融（401 年） / Kumarajiva’s Translation Workshop in Chang’an (401 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md).

## Prerequisite

Requires new S1 Wave 5 portraits from [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) saved at `public/images/figures/<id>.jpg` before generating panels. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/kumarajiva.jpg` — 鳩摩羅什 — Serene Central Asian (Kuchean) Buddhist monk (50s–60s), completely shaven head/face, saffron-ochre and faded brick-rust *kasaya*, blank tied sutra bundle.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `kumarajiva` | 鳩摩羅什 / Kumarajiva | `public/images/figures/kumarajiva.jpg` | 401 年抵達長安主持大規模佛經漢譯 |

Existing IDs are in `src/data/s1/figures.json`; new IDs (`kumarajiva`) are defined in [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) and should be wired into `src/data/s1/figures.json` alongside their portraits. Do not invent extra uncatalogued IDs.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/kumarajiva-changan-translation/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/kumarajiva-changan-translation/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/kumarajiva-changan-translation/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/kumarajiva-changan-translation/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/kumarajiva-changan-translation/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/kumarajiva-changan-translation/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s1/comics.json` is wired later, store site-relative paths `images/comics/kumarajiva-changan-translation/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `wei-jin-culture` / `grotto-art`, timeline `kumarajiva-changan`, and S1 Wave 5 portrait spec. In 401 CE Kuchean Buddhist scholar-monk Kumarajiva arrived in Chang'an, leading an organized translation workshop where monks explained source texts, debated terms, and refined Chinese prose. Accessible Chinese translations spread Buddhist stories widely—letting students compare translated sutras with contemporary grotto murals to study how stories travel in text and image. **All scrolls, palm-leaf bundles, and murals stay completely blank of writing.**

## GitHub handoff

Generate this strip on wave branch `art/s1-wave5-comics`, or on per-comic branch `art/comic-kumarajiva-changan-translation` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave5-prompts-log.md`.

---

## Panel 1 — 沿絲路抵達長安 / Arriving in Chang’an along the Silk Road

**File:** `public/images/comics/kumarajiva-changan-translation/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 401 年，來自龜茲（今新疆庫車一帶）的僧人鳩摩羅什抵達長安，帶來豐富的西域與印度佛學知識。
**Story beat (zh-CN):** 公元 401 年，来自龟兹（今新疆库车一带）的僧人鸠摩罗什抵达长安，带来丰富的西域与印度佛学知识。
**Story beat (en):** In 401 CE the Kuchean scholar-monk Kumarajiva arrived in Chang’an, bringing deep mastery of Central Asian and Indian Buddhist texts.

**Characters and references**

- 鳩摩羅什 — `kumarajiva.jpg` — serene Central Asian monk, shaven head, saffron-ochre and faded brick-rust *kasaya*, blank tied sutra bundle.
- Supporting: unnamed travellers and pack horses pausing outside tall timber city gate.

**Dialogue / overlay cue:** Narration only. Gate plaque and sutra bundles completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Kumarajiva walking calmly through golden dusty morning gate.
- **Right:** towering Chang’an eaves and distant misty Zhongnan mountains.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 譯場講解與討論詞義 / Collaborative translation workshop

**File:** `public/images/comics/kumarajiva-changan-translation/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 長安譯場分工細密：先由鳩摩羅什講解梵文原義，再由眾僧反覆討論詞語，務求準確而通順地譯為漢文。
**Story beat (zh-CN):** 长安译场分工细密：先由鸠摩罗什讲解梵文原义，再由众僧反复讨论词语，务求准确而通顺地译为汉文。
**Story beat (en):** Inside the Chang’an workshop, translation was collaborative: Kumarajiva explained original meanings while fellow monks debated wording and refined Chinese phrasing.

**Characters and references**

- 鳩摩羅什 — `kumarajiva.jpg` — seated calmly explaining with gentle open hand.
- Supporting: unnamed varied Chinese and Central Asian monks seated around low lacquer desks holding brushes over blank sheets.

**Dialogue / overlay cue:** Narration only. Scrolls and palm leaves strictly blank — ZERO Sanskrit or Chinese writing.

**Scene and staging (left / centre / right)**

- **Left:** Kumarajiva seated upon woven mat beneath sunlit timber lattice.
- **Right:** semicircular group of attentive monks taking notes on blank paper.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 潤飾漢文利於傳播 / Refining prose for wider readers

**File:** `public/images/comics/kumarajiva-changan-translation/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 經過反覆修訂的漢譯佛經文字流暢，使更多不懂梵文的讀者得以認識佛教思想與故事。
**Story beat (zh-CN):** 经过反复修订的汉译佛经文字流畅，使更多不懂梵文的读者得以认识佛教思想与故事。
**Story beat (en):** Careful editing yielded lucid Chinese translations, allowing far more readers beyond monastic specialists to engage with Buddhist thought and stories.

**Characters and references**

- Supporting: unnamed lay scholars and elderly townspeople reading quiet bound blank volumes together inside a sunlit wooden courtyard pavilion.

**Dialogue / overlay cue:** Narration only. Books completely blank.

**Scene and staging (left / centre / right)**

- **Left:** calm monk handing a tied blank volume to visiting scholar.
- **Right:** warm afternoon courtyard bathed in soft ink-wash light.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 經文故事與石窟圖像對讀 / Comparing sutras and grotto murals

**File:** `public/images/comics/kumarajiva-changan-translation/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 比較漢譯經文與石窟壁畫，可見同一個宗教故事如何透過文字與繪畫雕塑兩種媒介在各地傳播。
**Story beat (zh-CN):** 比较汉译经文与石窟壁画，可见同一个宗教故事如何通过文字与绘画雕塑两种媒介在各地传播。
**Story beat (en):** Comparing translated texts with cave-grotto artwork lets learners trace how shared stories travelled through both writing and visual art.

**Characters and references**

- Supporting: unnamed artisans carving serene rounded stone niches and painting faint geometric lotus-cloud wall washes beside a visiting monk holding a blank scroll.

**Dialogue / overlay cue:** Narration only. Wall paintings show soft abstract cloud/lotus shapes only — zero text.

**Scene and staging (left / centre / right)**

- **Left:** sunlit cliffside grotto entrance with carved stone arch.
- **Right:** painter carefully brushing soft muted ochre-and-jade abstract cloud curves.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 中外文化交流的持久印記 / Lasting imprint of cross-cultural exchange

**File:** `public/images/comics/kumarajiva-changan-translation/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 鳩摩羅什的譯業反映魏晉南北朝時期絲路交流的深度，豐富了中國文學、語言與藝術的內涵。
**Story beat (zh-CN):** 鸠摩罗什的译业反映魏晋南北朝时期丝路交流的深度，丰富了中国文学、语言与艺术的内涵。
**Story beat (en):** Kumarajiva’s workshop exemplified the depth of Silk Road exchange during the Southern and Northern Dynasties, enriching literature, language, and visual arts.

**Characters and references**

- 鳩摩羅什 — `kumarajiva.jpg` — tranquil three-quarter silhouette gazing across peaceful lotus pond courtyard.

**Dialogue / overlay cue:** Narration only. Warm parchment and muted saffron evening glow.

**Scene and staging (left / centre / right)**

- **Left:** Kumarajiva standing quietly beside wooden veranda column.
- **Right:** calm reflections in monastery courtyard pond beneath pale dusk sky.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
