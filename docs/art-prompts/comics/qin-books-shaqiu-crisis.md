# Comic panel spec — `qin-books-shaqiu-crisis`

焚書坑儒爭議與沙丘之變（公元前 213–210 年） / Book Burning, Scholar Executions, and Shaqiu (213–210 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md).

## Prerequisite

Reuses canonical S1 portraits **already merged on `main`** (`public/images/figures/qin-shi-huang.jpg`, `public/images/figures/li-si.jpg`) plus new S1 Wave 5 portraits from [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) (`public/images/figures/zhao-gao.jpg`, `public/images/figures/qin-er-shi.jpg`). Wait until the new portraits exist on `main` or the wave branch before generating panels. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/qin-shi-huang.jpg` — 秦始皇 — First Emperor of Qin (50s), stern imposing face, tall beaded *mianguan*, black-and-crimson Qin imperial robe (died 210 BCE).
- `public/images/figures/li-si.jpg` — 李斯 — Qin Chancellor (50s–60s), composed broad face, neat grey-flecked beard, tall Qin official cap, dark slate-and-crimson court robe.
- `public/images/figures/zhao-gao.jpg` — 趙高 — Calculating clean-shaven late-Qin eunuch (40s–50s), narrow pale face, tall pleated black cap, dark slate-plum and black court robe.
- `public/images/figures/qin-er-shi.jpg` — 秦二世（胡亥） — Sheltered insecure second Qin emperor (early 20s), clean-shaven soft face, ribboned flat-ridge black crown, dull crimson-ochre imperial robe.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `qin-shi-huang` | 秦始皇 / First Emperor of Qin | `public/images/figures/qin-shi-huang.jpg` | 秦始皇（210 BCE 病逝，不出現於 P5 繼位朝議） |
| `li-si` | 李斯 / Li Si | `public/images/figures/li-si.jpg` | 廷尉／丞相李斯，213 BCE 提出焚書建議 |
| `zhao-gao` | 趙高 / Zhao Gao | `public/images/figures/zhao-gao.jpg` | 中車府令趙高，210 BCE 參與擁立胡亥 |
| `qin-er-shi` | 秦二世（胡亥） / Qin Er Shi (Huhai) | `public/images/figures/qin-er-shi.jpg` | 胡亥，秦始皇逝世後繼位為秦二世 |

Existing IDs are in `src/data/s1/figures.json`; new IDs (`zhao-gao`, `qin-er-shi`) are defined in [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) and should be wired into `src/data/s1/figures.json` alongside their portraits. Do not invent extra uncatalogued IDs.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/qin-books-shaqiu-crisis/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/qin-books-shaqiu-crisis/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/qin-books-shaqiu-crisis/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/qin-books-shaqiu-crisis/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/qin-books-shaqiu-crisis/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/qin-books-shaqiu-crisis/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s1/comics.json` is wired later, store site-relative paths `images/comics/qin-books-shaqiu-crisis/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `qin-unification` / `qin-measures`, `qin-fall`, timeline `qin-measures-213bc`, `qin-measures-212bc`, `qin-fall-210bc`, and S1 Wave 5 portrait spec. In 213 BCE Li Si proposed burning certain private historical/classical books to curb criticism using the past (exempting medicine, farming, and divination texts). In 212 BCE *Shiji* records executions of scholars/alchemists at Xianyang—historians note debates over their exact identity (*fangshi* vs Confucians), often paired later with the book burning. In 210 BCE Qin Shi Huang fell ill and died on tour; Zhao Gao and Li Si installed Huhai (Qin Er Shi), who kept up massive building works. **Classroom-safe:** ZERO burning corpses, ZERO executions/pits/blood! **Lifespan:** NO Qin Shi Huang alive in P5.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave5-comics`, or on per-comic branch `art/comic-qin-books-shaqiu-crisis` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave5-prompts-log.md`.

---

## Panel 1 — 李斯建議禁毀私書 / Li Si proposes book burning, 213 BCE

**File:** `public/images/comics/qin-books-shaqiu-crisis/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 213 年，丞相李斯建議焚毀民間若干典籍以防「以古非今」，但醫藥、卜筮與種樹等實用書籍獲准豁免。
**Story beat (zh-CN):** 公元前 213 年，丞相李斯建议焚毁民间若干典籍以防“以古非今”，但医药、卜筮与种树等实用书籍获准豁免。
**Story beat (en):** In 213 BCE Chancellor Li Si proposed confiscating and burning certain private historical and philosophical books to curb criticism of current rule, exempting practical manuals.

**Characters and references**

- 秦始皇 — `qin-shi-huang.jpg` — stern imposing face, tall *mianguan*, black-and-crimson imperial robe.
- 李斯 — `li-si.jpg` — broad composed bearded statesman bowing slightly with blank memorial slip.

**Dialogue / overlay cue:** Narration only. Bamboo slips completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Qin Shi Huang seated high on Xianyang bronze-trimmed dais.
- **Right:** Li Si presenting a tied blank bamboo bundle.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 典籍歸繳與豁免 / Books surrendered and practical texts spared

**File:** `public/images/comics/qin-books-shaqiu-crisis/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 朝廷收繳多批民間竹簡集中銷毀，僅留博士官掌管及實用農醫書籍，思想言論空間大幅收窄。
**Story beat (zh-CN):** 朝廷收缴多批民间竹简集中销毁，仅留博士官掌管及实用农医书籍，思想言论空间大幅收窄。
**Story beat (en):** Clerks gathered stacks of private bamboo scrolls for destruction in courtyards while setting aside agricultural and medical volumes, tightening intellectual control.

**Characters and references**

- Supporting: unnamed Qin clerks sorting blank bamboo scroll piles beside a distant glowing stone brazier (smoke only, zero text).

**Dialogue / overlay cue:** Narration only. All scrolls strictly blank.

**Scene and staging (left / centre / right)**

- **Left:** solemn clerks stacking blank bamboo bundles on wooden shelf.
- **Right:** distant grey smoke curling upward from courtyard brazier.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 史載咸陽坑儒爭議 / Debate over the 212 BCE executions

**File:** `public/images/comics/qin-books-shaqiu-crisis/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 《史記》記載公元前 212 年咸陽有多名儒生方士被處死。後世常與焚書並論，但學者對死者實際身分仍有討論。
**Story beat (zh-CN):** 《史记》记载公元前 212 年咸阳有多名儒生方士被处死。后世常与焚书并论，但学者对死者实际身份仍有讨论。
**Story beat (en):** Records in *Shiji* state many scholars or alchemists were executed at Xianyang in 212 BCE. Often paired with book burning, their exact identities remain debated.

**Characters and references**

- Supporting: unnamed Qin scholars walking somberly down a dim stone corridor away from anxious onlookers (**STRICTLY classroom-safe: zero pits, zero burials, zero executions, zero blood**).

**Dialogue / overlay cue:** Narration only. Restrained overcast visual mood.

**Scene and staging (left / centre / right)**

- **Left:** shadowed palace courtyard archway with guards standing still.
- **Right:** fallen blank scroll cylinder resting beside stone steps.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 秦始皇巡行病逝 / First Emperor dies on tour, 210 BCE

**File:** `public/images/comics/qin-books-shaqiu-crisis/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 210 年，秦始皇東巡途中於沙丘行宮病逝。隨行掌權的趙高與李斯密而不發，謀劃繼位人選。
**Story beat (zh-CN):** 公元前 210 年，秦始皇东巡途中于沙丘行宫病逝。随行掌权的赵高与李斯密而不发，谋划继位人选。
**Story beat (en):** In 210 BCE Qin Shi Huang died during an eastern inspection tour at Shaqiu. Zhao Gao and Li Si kept the death secret while deciding the succession.

**Characters and references**

- 趙高 — `zhao-gao.jpg` — narrow clean-shaven pale face, pleated black cap, slate-plum robe.
- 李斯 — `li-si.jpg` — tense troubled expression beside closed imperial pavilion curtains.

**Dialogue / overlay cue:** Narration only. Closed silk curtains preserve dignity — zero corpse.

**Scene and staging (left / centre / right)**

- **Left:** closed crimson curtains of the silent royal carriage-pavilion in twilight mist.
- **Right:** Zhao Gao and Li Si whispering cautiously outside dim lantern eaves.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 胡亥繼位與重役延續 / Huhai succeeds as Qin Er Shi

**File:** `public/images/comics/qin-books-shaqiu-crisis/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 趙高與李斯擁立胡亥為秦二世。他繼續大興宮殿與繁重工程，令各地民間負擔日益沉重。
**Story beat (zh-CN):** 赵高与李斯拥立胡亥为秦二世。他继续大兴宫殿与繁重工程，令各地民间负担日益沉重。
**Story beat (en):** Installed by Zhao Gao and Li Si, Huhai became Qin Er Shi and pressed ahead with lavish construction, piling heavy labour demands onto ordinary people.

**Characters and references**

- 秦二世（胡亥） — `qin-er-shi.jpg` — soft youthful clean-shaven face, flat-ridge crown, dull crimson-ochre robe.
- 趙高 — `zhao-gao.jpg` — standing closely behind in shadow (**NO Qin Shi Huang alive**).

**Dialogue / overlay cue:** Narration only. Zero writing.

**Scene and staging (left / centre / right)**

- **Left:** uncertain young Qin Er Shi seated on wide throne with Zhao Gao looming slightly behind.
- **Right:** distant mist framing vast unfinished stone terrace construction.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
