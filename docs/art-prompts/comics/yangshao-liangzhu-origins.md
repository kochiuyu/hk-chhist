# Comic panel spec — `yangshao-liangzhu-origins`

仰韶彩陶與良渚玉琮：中華文明多元起源（約公元前 5000–2300 年） / Yangshao Pottery and Liangzhu Jade: Diverse Early Cultures (c. 5000–2300 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md).

## Prerequisite

Ensemble archaeological / historical strip — **no named figure portrait references required**. Every human extra must vary naturally in age, face, hair, and era-accurate dress.

## Character reference portrait table

No named historical figure portraits are referenced in this strip. Depict varied unnamed Neolithic potters, builders, jade carvers, and farmers.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/yangshao-liangzhu-origins/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/yangshao-liangzhu-origins/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/yangshao-liangzhu-origins/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/yangshao-liangzhu-origins/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/yangshao-liangzhu-origins/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/yangshao-liangzhu-origins/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s1/comics.json` is wired later, store site-relative paths `images/comics/yangshao-liangzhu-origins/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `origin-of-chinese-ethnicities` / `plural-unity`, timeline `yangshao-era`, `liangzhu-era`. Along the Yellow River basin, Yangshao culture (c. 5000–3000 BCE) left settlements like Banpo with distinctive painted pottery (including fish motifs). Along the lower Yangtze basin, Liangzhu culture (c. 3300–2300 BCE) crafted finely carved jade items (*cong*, *bi*) and built large-scale earthen dams and embankments requiring coordinated labour. Ensemble Neolithic strip — no named historical figures. Zero text or modern archaeological signage.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave5-comics`, or on per-comic branch `art/comic-yangshao-liangzhu-origins` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave5-prompts-log.md`.

---

## Panel 1 — 黃河半坡聚落 / Banpo village on the Yellow River

**File:** `public/images/comics/yangshao-liangzhu-origins/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 約公元前 5000 至前 3000 年，黃河流域的仰韶文化興盛。半坡一帶先民聚居於半地穴與圓形茅屋，逐漸過著定居農耕生活。
**Story beat (zh-CN):** 约公元前 5000 至前 3000 年，黄河流域的仰韶文化兴盛。半坡一带先民聚居于半地穴与圆形茅屋，逐渐过着定居农耕生活。
**Story beat (en):** Between c. 5000 and 3000 BCE, Yangshao culture flourished along the Yellow River, with settled farming villages of thatched round huts like Banpo.

**Characters and references**

- Supporting: unnamed Neolithic villagers of varied ages harvesting millet and carrying plain clay water jars.

**Dialogue / overlay cue:** Narration only. Zero writing or museum placards.

**Scene and staging (left / centre / right)**

- **Left / centre:** clustered thatched timber huts surrounded by low earthen ditch.
- **Right:** broad ochre Yellow River terrace hills under soft dawn sky.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 仰韶魚紋彩陶 / Painted pottery with fish motifs

**File:** `public/images/comics/yangshao-liangzhu-origins/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 考古人員在半坡遺址發現繪有魚紋等圖案的彩陶。比較各聚落的器形與紋飾，有助了解當時製陶技術與日常信仰。
**Story beat (zh-CN):** 考古人员在半坡遗址发现绘有鱼纹等图案的彩陶。比较各聚落的器形与纹饰，有助了解当时制陶技术与日常信仰。
**Story beat (en):** Archaeologists at Banpo uncovered painted pottery decorated with geometric and fish motifs, helping compare craft techniques across Neolithic settlements.

**Characters and references**

- Supporting: unnamed Yangshao potters shaping terracotta bowls and painting simple abstract black fish/wave bands using reed brushes.

**Dialogue / overlay cue:** Narration only. Abstract fish/wave pottery motifs only — zero Chinese characters.

**Scene and staging (left / centre / right)**

- **Left:** artisan smoothing terracotta bowl beside simple outdoor pit kiln.
- **Right:** finished painted basins resting on woven straw mats.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 長江下游良渚玉器 / Liangzhu jade craftsmanship

**File:** `public/images/comics/yangshao-liangzhu-origins/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 約公元前 3300 至前 2300 年，長江下游的良渚文化興起。先民製作精細的玉琮與玉璧等禮器，反映社會分工與階級分化。
**Story beat (zh-CN):** 约公元前 3300 至前 2300 年，长江下游的良渚文化兴起。先民制作精细的玉琮与玉璧等礼器，反映社会分工与阶级分化。
**Story beat (en):** From c. 3300 to 2300 BCE, Liangzhu culture thrived in the lower Yangtze basin, producing finely worked jade tubes (*cong*) and discs (*bi*).

**Characters and references**

- Supporting: unnamed jade carvers shaping muted pale-green stone tubes and discs with sand, cord, and stone tools inside timber shed.

**Dialogue / overlay cue:** Narration only. Jade carvings show subtle abstract geometric ridges only — zero text.

**Scene and staging (left / centre / right)**

- **Left:** focused craftsperson polishing a translucent pale-jade cylinder.
- **Right:** wooden tray displaying varied smooth jade discs in gentle sunlight.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 良渚大型築壩水利 / Liangzhu earthen dam engineering

**File:** `public/images/comics/yangshao-liangzhu-origins/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 除了製玉，良渚人亦修築大規模土壩與水利設施以防洪灌溉。這類工程需要大批人口協作與統一組織。
**Story beat (zh-CN):** 除了制玉，良渚人亦修筑大规模土坝与水利设施以防洪灌溉。这类工程需要大批人口协作与统一组织。
**Story beat (en):** Liangzhu communities also built large earthen dams and water-control embankments—public works requiring sustained labour and central coordination.

**Characters and references**

- Supporting: unnamed workers carrying woven bamboo soil baskets along terraced wet earthen embankments overlooking misty rice paddies.

**Dialogue / overlay cue:** Narration only. Classroom-safe cooperative construction scene.

**Scene and staging (left / centre / right)**

- **Left:** teams packing layered clay-and-grass embankment walls.
- **Centre / right:** winding canal basins reflecting pale green hills.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 滿天星斗、多元一體 / Diverse origins across river basins

**File:** `public/images/comics/yangshao-liangzhu-origins/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 黃河的彩陶與長江的玉器、水利各自精彩，顯示中華文明並非單一起源，而是由多個區域文化長期交流匯聚而成。
**Story beat (zh-CN):** 黄河的彩陶与长江的玉器、水利各自精彩，显示中华文明并非单一起源，而是由多个区域文化长期交流汇聚而成。
**Story beat (en):** Yellow River painted pottery and Yangtze jade and dams together show that early Chinese civilization emerged from diverse regional cultures interacting over millennia.

**Characters and references**

- Borderless split vista: unnamed pottery basin in ochre northern light (left) and jade disc above misty Yangtze hills (right).

**Dialogue / overlay cue:** Narration only. Zero labels or map legends.

**Scene and staging (left / centre / right)**

- **Left:** terracotta vessel silhouette against warm northern loess plateau.
- **Right:** pale jade disc and wet terraced marshes in cool southern light.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
