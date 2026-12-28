# Comic panel spec — `yijing-maritime-silk-road`

義淨海路求法與海上絲路（公元 671–695 年） / Yijing’s Sea Journey and the Maritime Silk Road (671–695 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave3-portraits-spec.md`](../portraits/s1-wave3-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 3 portraits are specified in [`s1-wave3-portraits-spec.md`](../portraits/s1-wave3-portraits-spec.md) and must be generated on `art/s1-wave3-portraits` before this comic is drawn. Do not invent a second face for any named figure.
    10|
Required references for this strip:

- `public/images/figures/yijing.jpg` — Tang sea-route monk, shaved head, calm travel-worn face, saffron-and-rust kasaya with a sea-cloak, small blank palm-leaf bundle. Distinct from Xuanzang’s desert pack and overland dust.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `yijing` | 義淨 / Yijing | `public/images/figures/yijing.jpg` | 671年由廣州乘船求法，其後回洛陽譯經 |
    20|
Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed. 玄奘 has a figure ID and a portrait on `main`, but this strip follows Yijing’s sea route. If a comparison panel needs a land-route monk, use `xuanzang.jpg` and keep the two faces distinct.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/yijing-maritime-silk-road/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/yijing-maritime-silk-road/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
    30|| 2 | `public/images/comics/yijing-maritime-silk-road/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/yijing-maritime-silk-road/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/yijing-maritime-silk-road/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/yijing-maritime-silk-road/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/yijing-maritime-silk-road/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `tang-open-society` / `xuanzang`, timeline `yijing-departs` and `yijing-luoyang`, and the Yijing profile. Xuanzang had travelled overland. In 671 Yijing sailed from Guangzhou, agreeing passage with a Persian shipmaster, and studied Sanskrit at Srivijaya before continuing to India. Both monks studied at Nalanda. Travellers relied on shipmasters, local rulers and monasteries. A stop of several months allowed language study, route questions, and arrangements for ships and supplies. Yijing returned to Luoyang in 695 with texts and continued translating. His accounts of other pilgrims let later readers compare land and sea risks. Yijing lived 635–713. Do not invent sutra titles on the image. Do not label Tuen Mun unless the panel is only a distant Pearl River mouth; this strip’s dated events are Guangzhou, Srivijaya, India, and Luoyang.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave3-comics`, or on per-comic branch `art/comic-yijing-maritime-silk-road` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave3-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 廣州候船 / Waiting at Guangzhou

**File:** `public/images/comics/yijing-maritime-silk-road/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 玄奘經陸路西行後，仍有僧人前往印度求學。廣州有海外商船往來，提供另一種選擇。
**Story beat (zh-CN):** 玄奘经陆路西行后，仍有僧人前往印度求学。广州有海外商船往来，提供另一种选择。
**Story beat (en):** After Xuanzang’s overland journey, other monks still sought study in India. Guangzhou’s overseas ships offered another route.

**Characters and references**

- 義淨 — `yijing.jpg` — harbour light, sea-cloak.
- Supporting: unnamed foreign and Chinese sailors, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Yijing on the Guangzhou waterfront.
- **Right:** merchant ships, blank sails.
- Distinct from Xuanzang’s desert.

**Overlay safe zones**

- Narration: top-left — harbour haze.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 2 — 與波斯船主同行 / Passage with a Persian shipmaster

**File:** `public/images/comics/yijing-maritime-silk-road/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 671 年，義淨與波斯船主相約南行。商船運載貨物，也讓學生和宗教知識跨海流動。
**Story beat (zh-CN):** 671 年，义净与波斯船主相约南行。商船运载货物，也让学生和宗教知识跨海流动。
**Story beat (en):** In 671 Yijing agreed to sail south with a Persian shipmaster. Merchant ships carried goods and also moved students and religious knowledge.

**Characters and references**

- 義淨 — `yijing.jpg`.
- Supporting: an unnamed Persian shipmaster, clearly different in dress and face.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Yijing boarding.
- **Right:** the unnamed shipmaster.
- Open sea sky.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 3 — 佛逝學梵語 / Sanskrit at Srivijaya

**File:** `public/images/comics/yijing-maritime-silk-road/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 義淨到佛逝後先學習梵語。途中停留數月，除了等候順風，還可學習語言、查問下一段航程，並安排船隻和補給。
**Story beat (zh-CN):** 义净到佛逝后先学习梵语。途中停留数月，除了等候顺风，还可学习语言、查问下一段航程，并安排船只和补给。
**Story beat (en):** At Srivijaya Yijing first studied Sanskrit. A stop of several months allowed language study, questions about the next leg, and arrangements for ships and supplies.

**Characters and references**

- 義淨 — `yijing.jpg` — with a blank palm-leaf bundle.
- Supporting: unnamed local monks and teachers, varied faces.

**Dialogue / overlay cue:** Narration only. Leaves stay blank of writing.

**Scene and staging (left / centre / right)**

- **Left:** Yijing studying.
- **Right:** a Southeast Asian monastery and harbour.
- Warm coastal light.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 4 — 續往印度 / Onward to India

**File:** `public/images/comics/yijing-maritime-silk-road/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 義淨其後再往印度。他和玄奘都曾在那爛陀寺求學。求學者依靠商人使用的海港和陸路交通網。
**Story beat (zh-CN):** 义净其后再往印度。他和玄奘都曾在那烂陀寺求学。求学者依靠商人使用的海港和陆路交通网。
**Story beat (en):** Yijing then continued to India. He and Xuanzang both studied at Nalanda. Scholars relied on the ports and overland routes used by traders.

**Characters and references**

- 義淨 — `yijing.jpg`.
- Supporting: unnamed Indian monks, varied faces.
- Do not copy Xuanzang’s desert pack onto Yijing.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Yijing arriving.
- **Right:** a monastery courtyard.
- Open sky.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 5 — 回到洛陽 / Return to Luoyang

**File:** `public/images/comics/yijing-maritime-silk-road/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 695 年義淨回到洛陽，帶回佛教典籍，繼續譯經。他記述其他求法僧人的經歷，讓後人能比較陸路和海路的風險。
**Story beat (zh-CN):** 695 年义净回到洛阳，带回佛教典籍，继续译经。他记述其他求法僧人的经历，让后人能比较陆路和海路的风险。
**Story beat (en):** In 695 Yijing returned to Luoyang with texts and continued translating. His accounts of other pilgrims let later readers compare land and sea risks.

**Characters and references**

- 義淨 — `yijing.jpg` — older travel-worn monk.
- Supporting: unnamed translators and scribes, varied faces.

**Dialogue / overlay cue:** Narration only. Manuscripts stay blank of readable titles.

**Scene and staging (left / centre / right)**

- **Left:** Yijing in a Luoyang translation hall.
- **Right:** blank manuscripts and sea-stained travel bundles.
- Quiet wall at the top.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.
