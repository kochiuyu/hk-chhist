# Comic panel spec — `dongzhongshu-simaqian`

董仲舒獨尊儒術與司馬遷著《史記》（漢武帝時期） / Dong Zhongshu, Confucian Study, and Sima Qian’s Records (Emperor Wu’s reign)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave4-portraits-spec.md`](../portraits/s1-wave4-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 4 portraits are specified in [`s1-wave4-portraits-spec.md`](../portraits/s1-wave4-portraits-spec.md) and must be generated on `art/s1-wave4-portraits` before this comic is drawn. `emperor-wu.jpg` is already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/dong-zhongshu.jpg` — older Confucian scholar, grey beard, tall scholar cap, brown-cream robes, blank classic. Distinct from Sima Qian.
- `public/images/figures/sima-qian.jpg` — younger historian, short dark beard, simpler official cap, ink-blue robes, blank slip. Distinct from Dong Zhongshu.
- `public/images/figures/emperor-wu.jpg` — already on `main`. Han emperor, mianguan, black-vermilion robes.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `dong-zhongshu` | 董仲舒 / Dong Zhongshu | `public/images/figures/dong-zhongshu.jpg` | 建議把儒學放在官學首要位置 |
| `sima-qian` | 司馬遷 / Sima Qian | `public/images/figures/sima-qian.jpg` | 太史令，寫成《史記》 |
| `emperor-wu` | 漢武帝 / Emperor Wu of Han | `public/images/figures/emperor-wu.jpg` | 採納建議，設太學 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed. 司馬談 has no figure ID; keep him unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/dongzhongshu-simaqian/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/dongzhongshu-simaqian/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/dongzhongshu-simaqian/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/dongzhongshu-simaqian/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/dongzhongshu-simaqian/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/dongzhongshu-simaqian/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/dongzhongshu-simaqian/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `han-politics-exchange` / `han-founding-wu`, timeline `academy-124`, and the three profiles. Emperor Wu took advice from Dong Zhongshu and other scholars and made Confucian teachings the core of state education. In 124 BCE the Imperial Academy was established. Sima Qian succeeded his father as court historian and completed the Records of the Grand Historian, running from legendary times to Wu’s reign. Other teachings did not vanish overnight. Do not invent memorial quotations.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave4-comics`, or on per-comic branch `art/comic-dongzhongshu-simaqian` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave4-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 武帝求治 / Emperor Wu seeks officials

**File:** `public/images/comics/dongzhongshu-simaqian/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 漢武帝需要熟悉經典的官吏。文景以後國庫較充實，朝廷有能力興學和選才。
**Story beat (zh-CN):** 汉武帝需要熟悉经典的官吏。文景以后国库较充实，朝廷有能力兴学和选才。
**Story beat (en):** Emperor Wu needed officials trained in the classics. After Wen and Jing the treasury could support schools and recruitment.

**Characters and references**

- 漢武帝 — `emperor-wu.jpg`.
- Supporting: unnamed courtiers.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Wu in mianguan.
- **Centre / right:** Chang’an hall.
- No Dong or Sima yet.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 2 — 董仲舒進言 / Dong Zhongshu’s advice

**File:** `public/images/comics/dongzhongshu-simaqian/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 漢武帝採納董仲舒等人的建議，把儒學放在官學的首要位置，史稱獨尊儒術。
**Story beat (zh-CN):** 汉武帝采纳董仲舒等人的建议，把儒学放在官学的首要位置，史称独尊儒术。
**Story beat (en):** Emperor Wu took advice from Dong Zhongshu and others and made Confucian teachings the core of state education.

**Characters and references**

- 董仲舒 — `dong-zhongshu.jpg`.
- 漢武帝 — `emperor-wu.jpg`.
- Keep scholar and emperor distinct.

**Dialogue / overlay cue:** Narration only. Do not write memorial text.

**Scene and staging (left / centre / right)**

- **Left:** Dong Zhongshu with a blank classic.
- **Right:** Emperor Wu listening.
- Quiet court.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 3 — 太學研經 / Study at the Academy

**File:** `public/images/comics/dongzhongshu-simaqian/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 124 年，朝廷設太學。學生研讀儒家經典，通過考核後有機會做官。其他學說並未立刻消失。
**Story beat (zh-CN):** 公元前 124 年，朝廷设太学。学生研读儒家经典，通过考核后有机会做官。其他学说并未立刻消失。
**Story beat (en):** In 124 BCE the court established the Imperial Academy. Students of the classics could qualify for office. Other teachings did not vanish overnight.

**Characters and references**

- 董仲舒 — `dong-zhongshu.jpg` — teaching, if present.
- Supporting: unnamed students with blank slips.

**Dialogue / overlay cue:** Narration only. Slips stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Dong Zhongshu.
- **Centre / right:** academy courtyard and students.
- No readable classics.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 4 — 司馬遷繼任太史 / Sima Qian becomes historian

**File:** `public/images/comics/dongzhongshu-simaqian/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 司馬遷繼父親之職，任太史令。他整理舊史和見聞，準備寫成一部貫通古今的史書。
**Story beat (zh-CN):** 司马迁继父亲之职，任太史令。他整理旧史和见闻，准备写成一部贯通古今的史书。
**Story beat (en):** Sima Qian succeeded his father as court historian. He gathered older records and reports in order to write a history running across the ages.

**Characters and references**

- 司馬遷 — `sima-qian.jpg`.
- Supporting: an unnamed older historian for Sima Tan; archive shelves with blank slips.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Sima Qian.
- **Centre / right:** archive lamplight and blank bundles.
- Distinct from the academy courtyard.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 5 — 《史記》成書 / Completing the Records

**File:** `public/images/comics/dongzhongshu-simaqian/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 司馬遷寫成《史記》，上起傳說時代，下至漢武帝時期。後人研究前代史事常讀此書，也要與其他文獻和考古材料對讀。
**Story beat (zh-CN):** 司马迁写成《史记》，上起传说时代，下至汉武帝时期。后人研究前代史事常读此书，也要与其他文献和考古材料对读。
**Story beat (en):** Sima Qian completed the Records, from legendary times to Emperor Wu’s reign. Later study often begins here, and still needs other texts and archaeology.

**Characters and references**

- 司馬遷 — `sima-qian.jpg`.
- Optional: 漢武帝 — `emperor-wu.jpg` — only if kept secondary and distinct.
- The finished book stays blank of readable title or text.

**Dialogue / overlay cue:** Narration only. No characters on the manuscript.

**Scene and staging (left / centre / right)**

- **Left:** Sima Qian with a blank bound manuscript.
- **Centre / right:** quiet study.
- Do not place Dong Zhongshu in this panel unless both faces stay distinct.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.
