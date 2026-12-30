# Comic panel spec — `eastern-han-consort-partisans`

東漢外戚專權與第一次黨錮之禍（159–166 年） / Consort-Clan Dominance and First Partisan Proscription (159–166 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md).

## Prerequisite

Requires new S1 Wave 5 portraits from [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) saved at `public/images/figures/<id>.jpg` before generating panels. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/liang-ji.jpg` — 梁冀 — Overbearing Eastern Han consort-clan general (40s), heavy arrogant face, tall black-and-bronze noble cap, crimson-burgundy and antique-gold silk robe.
- `public/images/figures/li-ying.jpg` — 李膺 — Upright Eastern Han literati censor (50s), spare resolute face, silver-flecked beard, tall dark *guan* cap, bleached-parchment and slate-blue scholar robe.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `liang-ji` | 梁冀 / Liang Ji | `public/images/figures/liang-ji.jpg` | 外戚大將軍梁冀，159 年被漢桓帝聯手宦官除去 |
| `li-ying` | 李膺 / Li Ying | `public/images/figures/li-ying.jpg` | 清流士人代表李膺，166 年第一次黨錮之禍被牽連 |

Existing IDs are in `src/data/s1/figures.json`; new IDs (`liang-ji`, `li-ying`) are defined in [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) and should be wired into `src/data/s1/figures.json` alongside their portraits. Do not invent extra uncatalogued IDs.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/eastern-han-consort-partisans/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/eastern-han-consort-partisans/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/eastern-han-consort-partisans/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/eastern-han-consort-partisans/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/eastern-han-consort-partisans/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/eastern-han-consort-partisans/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s1/comics.json` is wired later, store site-relative paths `images/comics/eastern-han-consort-partisans/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `han-politics-exchange` / `consort-eunuch`, timeline `consort-eunuch-159`, `consort-eunuch-166`, and S1 Wave 5 portrait spec. In Eastern Han young emperors relied on consort families (*waiqi*) and later turned to palace eunuchs to overthrow them. In 159 CE eunuchs helped Emperor Huan remove powerful General-in-Chief Liang Ji—only for eunuchs themselves to gain vast influence. In 166 CE the First Partisan Proscription saw upright officials like Li Ying arrested and barred from office even after release, deepening the rift between court and educated elites. **Classroom-safe:** ZERO chains, torture, blood, or executions.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave5-comics`, or on per-comic branch `art/comic-eastern-han-consort-partisans` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave5-prompts-log.md`.

---

## Panel 1 — 外戚大將軍梁冀專政 / Consort-clan general Liang Ji

**File:** `public/images/comics/eastern-han-consort-partisans/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 東漢中後期多位皇帝年幼即位，外戚乘勢掌權。大將軍梁冀把持朝政多年，威勢蓋過百官。
**Story beat (zh-CN):** 东汉中后期多位皇帝年幼即位，外戚乘势掌权。大将军梁冀把持朝政多年，威势盖过百官。
**Story beat (en):** With several child emperors in Eastern Han, consort families rose to dominance; General-in-Chief Liang Ji long overshadowed the Luoyang court.

**Characters and references**

- 梁冀 — `liang-ji.jpg` — heavy arrogant face, tall black-and-bronze noble cap, crimson-burgundy and gold silk robe.
- Supporting: unnamed subdued court ministers stepping back inside shadowed hall.

**Dialogue / overlay cue:** Narration only. Zero writing.

**Scene and staging (left / centre / right)**

- **Left:** Liang Ji dominating tall lacquer colonnade.
- **Right:** uneasy elder officials whispering softly beneath dusk eaves.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 宦官助桓帝誅梁冀 / Eunuchs help remove Liang Ji, 159

**File:** `public/images/comics/eastern-han-consort-partisans/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 159 年，漢桓帝倚靠近身宦官聯手除去梁冀。然而外戚失勢後，受封賞的宦官又迅速掌握朝中大權，形成惡性循環。
**Story beat (zh-CN):** 公元 159 年，汉桓帝倚靠近身宦官联手除去梁冀。然而外戚失势后，受封赏的宦官又迅速掌握朝中大权，形成恶性循环。
**Story beat (en):** In 159 CE Emperor Huan relied on palace eunuchs to topple Liang Ji—yet the rewarded eunuchs quickly became the new power behind the throne.

**Characters and references**

- 梁冀 — `liang-ji.jpg` — stunned shadowed silhouette leaving courtyard.
- Supporting: unnamed clean-shaven Han eunuch attendants holding blank sealed edicts in dim lantern corridor (classroom-safe, zero blood/violence).

**Dialogue / overlay cue:** Narration only. Scrolls blank.

**Scene and staging (left / centre / right)**

- **Left:** retreating dark silhouette of Liang Ji past closed bronze doors.
- **Right:** quiet eunuch officials conferring behind glowing paper lanterns.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 清流士人批評朝政 / Literati scholars critique the court

**File:** `public/images/comics/eastern-han-consort-partisans/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 面對宦官專權與政風敗壞，太學生與李膺等清流官員互相聲援，直言批評朝政得失，在社會上甚具聲望。
**Story beat (zh-CN):** 面对宦官专权与政风败坏，太学生与李膺等清流官员互相声援，直言批评朝政得失，在社会上甚具声望。
**Story beat (en):** Against eunuch dominance, upright officials such as Li Ying and Imperial Academy students voiced criticism of corruption and drew wide moral respect.

**Characters and references**

- 李膺 — `li-ying.jpg` — spare resolute face, bleached-parchment and slate-blue scholar robe.
- Supporting: unnamed academy students listening respectfully beneath pine trees.

**Dialogue / overlay cue:** Narration only. Tablets and banners completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Li Ying standing firm on Imperial Academy stone terrace.
- **Right:** varied young scholars debating earnestly in overcast courtyard.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 第一次黨錮之禍爆發 / First partisan proscription, 166

**File:** `public/images/comics/eastern-han-consort-partisans/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 166 年，朝廷以結黨罪名拘捕李膺等名士。翌年雖獲釋放，卻仍被禁錮終身不得任官，史稱第一次黨錮之禍。
**Story beat (zh-CN):** 公元 166 年，朝廷以结党罪名拘捕李膺等名士。翌年虽获释放，却仍被禁锢终身不得任官，史称第一次党锢之祸。
**Story beat (en):** In 166 CE the court arrested Li Ying and fellow scholars on faction charges; even after release they remained barred from office.

**Characters and references**

- 李膺 — `li-ying.jpg` — dignified calm composure walking past palace gate without chains (NO Liang Ji alive!).
- Supporting: unnamed anxious students watching silently from side street.

**Dialogue / overlay cue:** Narration only. **Classroom-safe:** NO chains, NO torture, NO prison gore.

**Scene and staging (left / centre / right)**

- **Left:** Li Ying escorted calmly across quiet rain-damp stone courtyard.
- **Right:** bowed scholars standing solemnly beneath grey eaves.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 朝廷與士人裂痕加深 / Deepening rift in late Eastern Han

**File:** `public/images/comics/eastern-han-consort-partisans/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 黨錮事件令朝廷失去大批廉潔士人支持，內憂積聚，為漢末群雄割據與黃巾起義埋下遠因。
**Story beat (zh-CN):** 党锢事件令朝廷失去大批廉洁士人支持，内忧积聚，为汉末群雄割据与黄巾起义埋下远因。
**Story beat (en):** Alienating educated elites eroded court legitimacy and deepened Eastern Han’s institutional decay on the eve of late-Han unrest.

**Characters and references**

- 李膺 — `li-ying.jpg` — solitary back-angle profile gazing toward fading sunset horizon over Luoyang walls.

**Dialogue / overlay cue:** Narration only. Moody cool slate-and-amber twilight.

**Scene and staging (left / centre / right)**

- **Left:** Li Ying pausing quietly outside city gate.
- **Centre / right:** mist creeping over empty academy courtyard.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
