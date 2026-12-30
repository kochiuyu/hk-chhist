# Comic panel spec — `liuyuan-western-jin-jiangnan`

劉淵建漢、西晉滅亡與江南僑州郡縣（304–320 年） / Liu Yuan’s Han State, Fall of Western Jin, and Southern Settlements (304–320 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md).

## Prerequisite

Reuses canonical S1 portraits **already merged on `main`** (`public/images/figures/emperor-yuan-jin.jpg`, `public/images/figures/wang-dao.jpg`) plus new S1 Wave 5 portraits from [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) (`public/images/figures/liu-yuan.jpg`). Wait until the new portraits exist on `main` or the wave branch before generating panels. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/liu-yuan.jpg` — 劉淵 — Learned Xiongnu-Han prince-ruler (50s), fur-trimmed bronze-ringed silk cap, deep crimson-brown and dark slate belted robe (died 310 CE).
- `public/images/figures/emperor-yuan-jin.jpg` — 晉元帝（司馬睿） — Gentle slender Eastern Jin founder (40s), black Jin court cap, pale slate-blue and ivory southern aristocratic robe.
- `public/images/figures/wang-dao.jpg` — 王導 — Elder pragmatic Jin chancellor (40s–50s), calm composed oval face, neat grey-streaked beard, muted jade-and-charcoal Jin minister robe.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `liu-yuan` | 劉淵 / Liu Yuan | `public/images/figures/liu-yuan.jpg` | 304 年於山西建立漢政權（310 年去世，不出現於 316/320） |
| `emperor-yuan-jin` | 晉元帝（司馬睿） / Emperor Yuan of Jin (Sima Rui) | `public/images/figures/emperor-yuan-jin.jpg` | 晉元帝（司馬睿），南渡建康重建晉室 |
| `wang-dao` | 王導 / Wang Dao | `public/images/figures/wang-dao.jpg` | 東晉丞相王導，協助安置南遷士民 |

Existing IDs are in `src/data/s1/figures.json`; new IDs (`liu-yuan`) are defined in [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) and should be wired into `src/data/s1/figures.json` alongside their portraits. Do not invent extra uncatalogued IDs.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/liuyuan-western-jin-jiangnan/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/liuyuan-western-jin-jiangnan/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/liuyuan-western-jin-jiangnan/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/liuyuan-western-jin-jiangnan/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/liuyuan-western-jin-jiangnan/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/liuyuan-western-jin-jiangnan/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s1/comics.json` is wired later, store site-relative paths `images/comics/liuyuan-western-jin-jiangnan/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `north-politics-jiangnan` / `northern-politics`, `jiangnan`, `wei-jin-division` / `jin-nanbeichao`, timeline `northern-politics-304`, `jin-nanbeichao-316`, `jiangnan-320`, and S1 Wave 5 portrait spec. Amid Western Jin turmoil, Xiongnu prince Liu Yuan established a Han state in Shanxi in 304 CE, launching the Sixteen Kingdoms period (Liu Yuan died in 310 CE). In 316 CE Chang'an fell, ending Western Jin as Sima Rui (Emperor Yuan of Jin) became the rallying point in the south. Around 320 CE Eastern Jin set up *qiaozhou junxian* (emigrant commanderies carrying northern place-names) to organize northern migrants who joined in clearing and farming Jiangnan. **Strict lifespan:** NO Liu Yuan in P3–P5 (died 310 CE)! Zero gore.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave5-comics`, or on per-comic branch `art/comic-liuyuan-western-jin-jiangnan` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave5-prompts-log.md`.

---

## Panel 1 — 劉淵在山西起兵建漢 / Liu Yuan founds Han in Shanxi, 304

**File:** `public/images/comics/liuyuan-western-jin-jiangnan/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 304 年，匈奴貴族劉淵趁西晉八王之亂在山西起兵建漢，北方多個政權隨之相繼出現，進入十六國時期。
**Story beat (zh-CN):** 公元 304 年，匈奴贵胄刘渊趁西晋八王之乱在山西起兵建汉，北方多个政权随之相继出现，进入十六国时期。
**Story beat (en):** In 304 CE amid Western Jin’s civil wars, Xiongnu leader Liu Yuan raised a Han state in Shanxi, ushering in the fragmented Sixteen Kingdoms era.

**Characters and references**

- 劉淵 — `liu-yuan.jpg` — fur-trimmed silk cap, crimson-brown and dark slate belted robe.
- Supporting: unnamed northern steppe-and-Han officers raising blank banners against mountain pass.

**Dialogue / overlay cue:** Narration only. Zero writing on banners.

**Scene and staging (left / centre / right)**

- **Left:** Liu Yuan standing firm on rocky Shanxi ridge.
- **Right:** riders gathering beneath misty autumn pass walls.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 北方多政權並立 / Northern fragmentation expands

**File:** `public/images/comics/liuyuan-western-jin-jiangnan/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 劉淵逝世（310 年）後，北方戰事頻仍，各族領袖先後建立不同政權，百姓紛紛南遷避禍。
**Story beat (zh-CN):** 刘渊逝世（310 年）后，北方战事频仍，各族领袖相继建立不同政权，百姓纷纷南迁避祸。
**Story beat (en):** Following Liu Yuan’s death in 310 CE, recurring conflicts drove waves of northern families southward seeking safety.

**Characters and references**

- Supporting: unnamed varied northern families loading wooden ox-carts and walking along dusty roads across misty autumn hills (NO Liu Yuan alive).

**Dialogue / overlay cue:** Narration only. Classroom-safe migration scene.

**Scene and staging (left / centre / right)**

- **Left / centre:** quiet winding column of wooden carts crossing river ford.
- **Right:** overcast northern mountains receding behind drifting mist.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 長安陷落、西晉滅亡 / Fall of Chang’an ends Western Jin, 316

**File:** `public/images/comics/liuyuan-western-jin-jiangnan/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 316 年長安陷落，晉愍帝投降，西晉正式滅亡。司馬睿在江南成為重建晉室的核心人物。
**Story beat (zh-CN):** 公元 316 年长安陷落，晋愍帝投降，西晋正式灭亡。司马睿在江南成为重建晋室的核心人物。
**Story beat (en):** In 316 CE Chang’an fell and Emperor Min surrendered, ending Western Jin as Sima Rui emerged as the anchor for rebuilding Jin in the south.

**Characters and references**

- 晉元帝（司馬睿） — `emperor-yuan-jin.jpg` — slender civil aristocrat in pale slate-blue and ivory Jin robe (**NO Liu Yuan alive**).
- Supporting: unnamed southern noble officials greeting northern refugees beside Jiankang river dock.

**Dialogue / overlay cue:** Narration only. Split mood: fading misty Chang’an wall left vs serene Jiankang dawn right. Zero gore.

**Scene and staging (left / centre / right)**

- **Left:** distant overcast silhouette of quiet western wall.
- **Right:** Emperor Yuan stepping warmly down timber terrace steps in Jiankang.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 江南設僑州郡縣 / Emigrant administrations in Jiangnan

**File:** `public/images/comics/liuyuan-western-jin-jiangnan/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 約公元 320 年起，東晉沿用北方原籍地名在江南設立「僑州郡縣」，安置並編管南來移民。
**Story beat (zh-CN):** 约公元 320 年起，东晋沿用北方原籍地名在江南设立“侨州郡县”，安置并编管南来移民。
**Story beat (en):** From c. 320 CE Eastern Jin established emigrant prefectures and counties preserving northern place-names to settle and register incoming migrants.

**Characters and references**

- 王導 — `wang-dao.jpg` — calm pragmatic Jin chancellor in muted jade-and-charcoal robe.
- Supporting: unnamed scribes checking blank household wooden slips beside newcomer families.

**Dialogue / overlay cue:** Narration only. Wooden registers and signboards completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Wang Dao gesturing calmly over blank administrative rolls.
- **Right:** varied migrant households receiving plain timber plot markers.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 北人南遷促進江南開發 / Migrants boost southern development

**File:** `public/images/comics/liuyuan-western-jin-jiangnan/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 南來勞動力與北方耕作技術結合，推動江南開墾荒地、修築水利與興建城鎮，逐步改變南北經濟格局。
**Story beat (zh-CN):** 南来劳动力与北方耕作技术结合，推动江南开垦荒地、修筑水利与兴建城镇，逐步改变南北经济格局。
**Story beat (en):** Northern labour and farming skills joined local communities in clearing land and building irrigation, laying groundwork for Jiangnan’s economic rise.

**Characters and references**

- Supporting: unnamed farmers ploughing wet emerald rice paddies with oxen beside new tiled village homes and wooden canal boats.

**Dialogue / overlay cue:** Narration only. Bright hopeful celadon-green and parchment morning wash.

**Scene and staging (left / centre / right)**

- **Left / centre:** teams planting rice and turning earth along irrigation ditches.
- **Right:** sunlit Jiangnan river town framed by willow trees.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
