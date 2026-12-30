# Comic panel spec — `mongol-rise-yelu-chucai`

鐵木真統一蒙古與耶律楚材理財（1206–1234 年） / Temujin Unites the Mongols and Yelü Chucai Plans Taxation (1206–1234)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s2-portraits-spec.md`](../portraits/s2-portraits-spec.md).

## Prerequisite

All canonical S2 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/temujin.jpg` — Unifier of Mongol tribes (40s–50s), wind-bronzed rugged angular face, piercing gaze, sweeping dark reddish-brown-to-black moustache and forked beard, conical Mongol iron-and-leather helmet with fur earflaps and braids, dark bronze-brown leather-and-iron steppe lamellar armour with wolf-fur mantle.
- `public/images/figures/yelu-chucai.jpg` — Tall Khitan statesman (40s–50s), dignified long oval face, calm wise eyes, long flowing black-and-silver chest-length beard, tall dark silk Liao/Jin-derived statesman cap, deep slate-blue and bronze-brown belted robe.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `temujin` | 鐵木真 / Temujin | `public/images/figures/temujin.jpg` | 1206 年統一蒙古各部，被尊為成吉思汗（1227 年去世） |
| `yelu-chucai` | 耶律楚材 / Yelü Chucai | `public/images/figures/yelu-chucai.jpg` | 契丹謀士，1230 年規劃華北徵稅制度 |

Every figure ID above exists in `src/data/s2/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/mongol-rise-yelu-chucai/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/mongol-rise-yelu-chucai/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/mongol-rise-yelu-chucai/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/mongol-rise-yelu-chucai/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/mongol-rise-yelu-chucai/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/mongol-rise-yelu-chucai/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s2/comics.json` is wired later, store site-relative paths `images/comics/mongol-rise-yelu-chucai/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1–S3 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, scrolls, books, globes, newspapers, ships, monuments, signs, and plaques stay **completely blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, merchants, sailors) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
- Classroom-safe: **no graphic blood, gore, shootings, or executions**. Battle scenes may show dust, smoke, torn cloth, and tense stances.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.

These S2 strips are not yet wired in `src/data/s2/comics.json`. The zone notes below are drafting guides for generation, not locked overlay coordinates.

## Historical grounding

Grounded in `yuan-governance` / `mongol-rise`, `yuan-ethnic`, timeline `genghis-1206`, `mongol-jin`, `zhongdu-fall`, `khitan-tax`, `mongol-rise-1234`, and the referenced figure profiles in `src/data/s2/figures.json`. In 1206 Mongol groups acclaimed Temujin as Chinggis Khan; he reorganized tribes into disciplined units, attacked Jin from 1211, and took Zhongdu in 1215 before dying in 1227. Khitan scholar Yelü Chucai, who had served Jin, advised Mongol rulers to preserve settled farming and collect regular taxes in North China (1230) instead of converting fields into pasture. In 1234 Mongol and Song forces jointly ended Jin. Do NOT show Temujin alive after 1227 (panels 4–5 must not include him).

## GitHub handoff

Generate this strip on wave branch `art/s2-wave1-comics`, or on per-comic branch `art/comic-mongol-rise-yelu-chucai` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s2-wave1-prompts-log.md`.

---

## Panel 1 — 草原推舉成吉思汗 / Acclaimed Chinggis Khan

**File:** `public/images/comics/mongol-rise-yelu-chucai/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1206 年，鐵木真統一蒙古草原各部，被共推為成吉思汗。他打破部分舊有部落界限，重新編組軍隊，奠定蒙古擴張的基礎。
**Story beat (zh-CN):** 公元 1206 年，铁木真统一蒙古草原各部，被共推为成吉思汗。他打破部分旧有部落界限，重新编组军队，奠定蒙古扩张的基础。
**Story beat (en):** In 1206 Mongol groups united behind Temujin and acclaimed him Chinggis Khan. Breaking older clan boundaries, he reorganized the army into disciplined units that launched Mongol expansion.

**Characters and references**

- 鐵木真 — `temujin.jpg` — conical Mongol helmet, wolf-fur mantle, bronze-brown lamellar armour.
- Supporting: unnamed steppe chieftains and riders around plain yak-tail standards.

**Dialogue / overlay cue:** Narration only. Standards and tents stay free of text or symbols.

**Scene and staging (left / centre / right)**

- **Centre / left:** Temujin standing resolute before a wide grassland slope.
- **Right / background:** sweeping ranks of mounted steppe tribesmen beneath dramatic clouds.
- Wind-bronzed ochre, dark leather, and slate sky.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 2 — 揮師攻金中都 / Campaign toward Zhongdu

**File:** `public/images/comics/mongol-rise-yelu-chucai/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1211 年起，蒙古大舉進攻金朝；1215 年蒙古軍攻佔金中都（今北京一帶），草原勢力深入華北農耕地區。
**Story beat (zh-CN):** 公元 1211 年起，蒙古大举进攻金朝；1215 年蒙古军攻占金中都（今北京一带），草原势力深入华北农耕地区。
**Story beat (en):** From 1211 Mongol armies campaigned heavily against the Jin dynasty, taking Zhongdu in 1215 and bringing steppe power deep into northern China’s farming plains.

**Characters and references**

- 鐵木真 — `temujin.jpg` — surveying distant walled city from horseback.
- Supporting: unnamed Mongol cavalry moving along a dusty ridge.

**Dialogue / overlay cue:** Narration only. Classroom-safe, zero gore or sack violence.

**Scene and staging (left / centre / right)**

- **Left:** Temujin on horseback against swirling northern dust.
- **Centre / right:** distant stone towers of Zhongdu under heavy dusk smoke.
- Dramatic contrast of steppe riders and walled plains.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 3 — 契丹謀士進言 / The Khitan adviser’s counsel

**File:** `public/images/comics/mongol-rise-yelu-chucai/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 曾仕金朝的契丹人耶律楚材後來為蒙古統治者效力。他建議保留華北農田和城鎮，而非盡數改作牧場，以求長遠收益。
**Story beat (zh-CN):** 曾仕金朝的契丹人耶律楚材后来为蒙古统治者效力。他建议保留华北农田和城镇，而非尽数改作牧场，以求长远收益。
**Story beat (en):** Khitan statesman Yelü Chucai, formerly a Jin official, advised Mongol rulers to preserve northern farmland and towns rather than turn them into pasture, arguing steady governance yielded greater value.

**Characters and references**

- 耶律楚材 — `yelu-chucai.jpg` — tall Khitan statesman, long chest-length beard, dark silk cap, slate-blue-and-bronze robe.
- Supporting: unnamed Mongol court noble listening across a felt tent carpet.

**Dialogue / overlay cue:** Narration only. Rolled scrolls stay completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Yelü Chucai standing tall and calm beside a wooden brazier.
- **Right:** unnamed Mongol noble seated thoughtfully inside a sunlit timber-and-felt pavilion.
- Crisp slate-blue contrasting warm felt ochre.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 4 — 華北設官徵稅 / Regular taxation in North China

**File:** `public/images/comics/mongol-rise-yelu-chucai/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1230 年，耶律楚材建議在華北設立稅收制度，按農產與商貨穩定徵稅，既保障農業生產，亦令蒙古統治者獲得較穩定收入。
**Story beat (zh-CN):** 公元 1230 年，耶律楚材建议在华北设立税收制度，按农产与商货稳定征税，既保障农业生产，亦令蒙古统治者获得较稳定收入。
**Story beat (en):** In 1230 Yelü Chucai organized regular taxes on farming and trade across North China, protecting settled agriculture while giving Mongol rulers predictable revenue.

**Characters and references**

- 耶律楚材 — `yelu-chucai.jpg` — holding a blank rolled tax register.
- Supporting: unnamed Han clerks and farmers with grain baskets and plain wooden tallies (do NOT depict Temujin — he died in 1227).

**Dialogue / overlay cue:** Narration only. Tax registers and tallies stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Yelü Chucai overseeing a calm outdoor tax desk.
- **Centre / right:** orderly northern grain market and plowed fields under bright morning haze.
- Balanced ochre, sage, and slate palette.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 5 — 蒙宋滅金與草原新局 / Fall of Jin and new order

**File:** `public/images/comics/mongol-rise-yelu-chucai/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1234 年，蒙宋合力滅金。此後數十年，蒙古統治者面臨如何管理龐大農耕人口的新課題，為日後元朝統治鋪路。
**Story beat (zh-CN):** 公元 1234 年，蒙宋合力灭金。此后数十年，蒙古统治者面临如何管理庞大农耕人口的新课题，为日后元朝统治铺路。
**Story beat (en):** In 1234 Mongol and Song forces jointly ended the Jin dynasty. Governing vast settled farming populations became a central challenge that later shaped Yuan rule.

**Characters and references**

- 耶律楚材 — `yelu-chucai.jpg` — gazing calmly from a northern city terrace.
- Supporting: unnamed northern villagers repairing irrigation channels and market carts below.

**Dialogue / overlay cue:** Narration only. No labelled map or banners.

**Scene and staging (left / centre / right)**

- **Left:** Yelü Chucai in profile on a stone terrace.
- **Centre / right:** wide northern river valley showing fields, carts, and distant steppe hills meeting.
- Clear hopeful slate-and-ochre dawn.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.
