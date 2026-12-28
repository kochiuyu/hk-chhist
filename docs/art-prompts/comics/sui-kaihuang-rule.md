# Comic panel spec — `sui-kaihuang-rule`

隋文帝統一與開皇之治（581–589 年及其後） / Emperor Wen Founds Sui, Conquers Chen, and Rules in Kaihuang (581–589 CE and after)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 2 portraits are specified in [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md) and must be generated on `art/s1-wave2-portraits` before this comic is drawn. If a Wave 1 portrait is also required, reuse the file already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/emperor-wen-sui.jpg` — founding emperor, grey-streaked beard, Sui cap, ochre-dark-blue robes. Distinct from Emperor Yang.
- `public/images/figures/gao-jiong.jpg` — Sui minister, lean face, short grey beard, black futou, slate-olive robes, blank plan.
- `public/images/figures/chen-houzhu.jpg` — younger southern emperor, light moustache, ornate cap, pale rich silk. Distinct from Emperor Wen.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `emperor-wen-sui` | 隋文帝 / Emperor Wen of Sui | `public/images/figures/emperor-wen-sui.jpg` | 581年建隋，開皇年間整頓戶籍田倉 |
| `gao-jiong` | 高熲 / Gao Jiong | `public/images/figures/gao-jiong.jpg` | 參與建都與平陳 |
| `chen-houzhu` | 陳後主 / Last emperor of Chen | `public/images/figures/chen-houzhu.jpg` | 589年建康陷落時的陳帝 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/sui-kaihuang-rule/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/sui-kaihuang-rule/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/sui-kaihuang-rule/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/sui-kaihuang-rule/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/sui-kaihuang-rule/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/sui-kaihuang-rule/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/sui-kaihuang-rule/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `sui-kaihuang` and the three profiles. Yang Jian founded Sui in 581. In 588 Sui attacked on several routes; in 589 Jiankang fell and Chen ended. Gao Jiong helped plan Daxing and the conquest of Chen. After unification: household checks (dasuo maoyue, 585), equal-field allotment, public granaries (585), and frugality. Yang Su has a figure ID but is not required in this strip. Do not invent battle quotations.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave2-comics`, or on per-comic branch `art/comic-sui-kaihuang-rule` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave2-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 建隋開皇 / Founding Sui

**File:** `public/images/comics/sui-kaihuang-rule/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 581年楊堅取代北周，建立隋朝，年號開皇。長江以南仍有陳朝。
**Story beat (zh-CN):** 581年杨坚取代北周，建立隋朝，年号开皇。长江以南仍有陈朝。
**Story beat (en):** In 581 Yang Jian replaces Northern Zhou and founds Sui, reign title Kaihuang. Chen still rules south of the Yangzi.

**Characters and references**

- 隋文帝 — `emperor-wen-sui.jpg`.
- 高熲 — `gao-jiong.jpg`.
- Supporting: northern courtiers.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Wen.
- **Right:** Gao Jiong.
- Daxing hall.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left for 隋文帝 and lower-right for 高熲.

---

## Panel 2 — 分路伐陳 / Crossing on several routes

**File:** `public/images/comics/sui-kaihuang-rule/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 588年隋軍分路伐陳。上游船隊順江而下，下游部隊渡江進逼建康。
**Story beat (zh-CN):** 588年隋军分路伐陈。上游船队顺江而下，下游部队渡江进逼建康。
**Story beat (en):** In 588 Sui attacks Chen on several routes: ships downstream from the upper river, and crossings nearer Jiankang.

**Characters and references**

- 高熲 — `gao-jiong.jpg` — planning, blank map.
- 隋文帝 may appear in the north.
- Supporting: Sui sailors and Chen river guards as two groups.

**Dialogue / overlay cue:** Narration only. Maps stay unlabelled.

**Scene and staging (left / centre / right)**

- **Left:** Gao Jiong with a blank Yangzi plan.
- **Right:** Sui fleets on the river.
- Open river sky.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left for 高熲.

---

## Panel 3 — 建康陷落 / Jiankang falls

**File:** `public/images/comics/sui-kaihuang-rule/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 589年隋軍攻入建康，陳後主被俘，陳亡。南北再由同一個朝廷管治。
**Story beat (zh-CN):** 589年隋军攻入建康，陈后主被俘，陈亡。南北再由同一个朝廷管治。
**Story beat (en):** In 589 Sui enters Jiankang, the last Chen emperor is captured, and Chen ends. One court again rules north and south.

**Characters and references**

- 陳後主 — `chen-houzhu.jpg` — captive, classroom-safe, same face.
- Supporting: Sui troops; Chen palace attendants.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** Chen Houzhu in the fallen southern palace.
- **Right:** Sui troops at the gate.
- No gore.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left for 陳後主.

---

## Panel 4 — 大索貌閱 / Checking the registers

**File:** `public/images/comics/sui-kaihuang-rule/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 隋文帝命官員核對年齡、相貌和戶籍，查出漏報人口。戶口增加也可能是登記比以前完備。
**Story beat (zh-CN):** 隋文帝命官员核对年龄、相貌和户籍，查出漏报人口。户口增加也可能是登记比以前完备。
**Story beat (en):** Emperor Wen orders officials to match ages and faces to the registers. A rise in registered population may also mean better recording.

**Characters and references**

- 隋文帝 — `emperor-wen-sui.jpg`.
- Supporting: clerks and village households, varied faces.

**Dialogue / overlay cue:** Narration only. Registers stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Wen.
- **Right:** officials checking households.
- Village lane.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left for 隋文帝.

---

## Panel 5 — 授田與義倉 / Fields and granaries

**File:** `public/images/comics/sui-kaihuang-rule/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 朝廷沿用均田，按戶籍徵稅徵役，各地設義倉備荒。這些措施和文帝節儉作風是開皇之治的重要內容。
**Story beat (zh-CN):** 朝廷沿用均田，按户籍征税征役，各地设义仓备荒。这些措施和文帝节俭作风是开皇之治的重要内容。
**Story beat (en):** The court continues equal-field allotment, taxes from registers, and local granaries for famine. These measures and Wen’s frugality mark Kaihuang rule.

**Characters and references**

- 隋文帝 — `emperor-wen-sui.jpg`.
- 高熲 — `gao-jiong.jpg` — may assist.
- Supporting: farmers receiving land and grain, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Wen, austere dress.
- **Centre:** a granary of unmarked sacks.
- **Right:** allotted fields.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplate lower-left for 隋文帝.
