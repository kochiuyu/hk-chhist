# Comic panel spec — `yiling-luxun-fire`

夷陵之戰：陸遜火攻蜀營（222 年） / Battle of Yiling: Lu Xun’s Fire Attack (222 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md).

## Prerequisite

Reuses canonical S1 portraits **already merged on `main`** (`public/images/figures/liu-bei.jpg`, `public/images/figures/sun-quan.jpg`) plus new S1 Wave 5 portraits from [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) (`public/images/figures/lu-xun.jpg`). Wait until the new portraits exist on `main` or the wave branch before generating panels. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/lu-xun.jpg` — 陸遜 — Composed young Eastern Wu scholar-commander (30s–40s), Wu bronze-trimmed leather cap, jade-teal and charcoal-iron light armour over green-blue robe.
- `public/images/figures/liu-bei.jpg` — 劉備 — Seasoned Shu Han ruler (50s–60s), dignified warm face, modest dark beard, imperial/royal dark-ochre-and-crimson Shu attire.
- `public/images/figures/sun-quan.jpg` — 孫權 — Decisive Eastern Wu ruler (30s–40s), crisp angular jaw, neat trimmed beard, jade-green and bronze Wu commander robe.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `lu-xun` | 陸遜 / Lu Xun | `public/images/figures/lu-xun.jpg` | 東吳都督，冷靜待敵疲憊後火攻破營 |
| `liu-bei` | 劉備 / Liu Bei | `public/images/figures/liu-bei.jpg` | 蜀漢先主，率軍東征後退守白帝城 |
| `sun-quan` | 孫權 / Sun Quan | `public/images/figures/sun-quan.jpg` | 東吳之主，任命陸遜統率長江防線 |

Existing IDs are in `src/data/s1/figures.json`; new IDs (`lu-xun`) are defined in [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) and should be wired into `src/data/s1/figures.json` alongside their portraits. Do not invent extra uncatalogued IDs.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/yiling-luxun-fire/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/yiling-luxun-fire/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/yiling-luxun-fire/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/yiling-luxun-fire/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/yiling-luxun-fire/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/yiling-luxun-fire/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s1/comics.json` is wired later, store site-relative paths `images/comics/yiling-luxun-fire/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `wei-jin-division` / `arms`, timeline `battle-yiling`, and S1 Wave 5 portrait spec. In 222 CE Liu Bei marched east down the Yangtze against Eastern Wu. Sun Quan entrusted defence to young scholar-general Lu Xun, who held firm through the summer heat while Shu pitched linked wooden camps in forested ravines. Once Shu grew fatigued, Lu Xun struck with fire, breaking camp after camp and forcing Liu Bei back to Baidi City—halting Shu's drive into the middle Yangtze. **Classroom-safe:** distant orange glow & smoke over empty timber palisades — ZERO burning bodies or gore!

## GitHub handoff

Generate this strip on wave branch `art/s1-wave5-comics`, or on per-comic branch `art/comic-yiling-luxun-fire` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave5-prompts-log.md`.

---

## Panel 1 — 蜀軍沿江東進 / Shu advances down the Yangtze

**File:** `public/images/comics/yiling-luxun-fire/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 222 年，劉備親率蜀軍沿長江峽谷東進進攻東吳，意圖奪回荊州要地。
**Story beat (zh-CN):** 公元 222 年，刘备亲率蜀军沿长江峡谷东进进攻东吴，意图夺回荆州要地。
**Story beat (en):** In 222 CE Liu Bei led Shu armies eastward down the Yangtze gorges against Eastern Wu, aiming to recover key middle-river lands.

**Characters and references**

- 劉備 — `liu-bei.jpg` — grave determined elder ruler in dark-ochre-and-crimson Shu attire.
- Supporting: unnamed Shu boats and infantry winding beneath steep misty cliffs.

**Dialogue / overlay cue:** Narration only. Banners blank.

**Scene and staging (left / centre / right)**

- **Left:** Liu Bei standing on wooden command barge.
- **Right:** dramatic Three Gorges cliffs framing advancing fleet.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 孫權託付年輕都督陸遜 / Sun Quan appoints Lu Xun

**File:** `public/images/comics/yiling-luxun-fire/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 面對強勢來犯，孫權力排舊將質疑，任命年富力強的陸遜出任都督，統籌夷陵一帶防務。
**Story beat (zh-CN):** 面对强势来犯，孙权力排旧将质疑，任命年富力强的陆逊出任都督，统筹夷陵一带防务。
**Story beat (en):** Putting faith in calm judgement over bluster, Sun Quan appointed scholar-commander Lu Xun to lead Wu’s defences at Yiling.

**Characters and references**

- 孫權 — `sun-quan.jpg` — decisive Wu ruler in jade-green and bronze robe.
- 陸遜 — `lu-xun.jpg` — composed angular face, jade-teal light armour.

**Dialogue / overlay cue:** Narration only. Command tallies completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Sun Quan handing plain wooden command tally to Lu Xun.
- **Right:** misty Wu river camp and silent sceptical veteran officers behind.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 深林連營與盛夏相持 / Linked camps in summer heat

**File:** `public/images/comics/yiling-luxun-fire/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 陸遜選擇堅守不戰，消耗蜀軍銳氣。劉備在炎夏山林間連設數十座木寨，補給線拉長、防備漸露破綻。
**Story beat (zh-CN):** 陆逊选择坚守不战，消耗蜀军锐气。刘备在炎夏山林间连设数十座木寨，补给线拉长、防备渐露破绽。
**Story beat (en):** Lu Xun held back patiently through summer heat while Shu stretched dozens of linked timber camps along forested ridges—exposing them to dry winds and fatigue.

**Characters and references**

- 陸遜 — `lu-xun.jpg` — peering calmly through spy-tower slats at distant wooded ravines.
- Supporting: unnamed tired Shu soldiers resting beneath dry pines.

**Dialogue / overlay cue:** Narration only. Blank map board.

**Scene and staging (left / centre / right)**

- **Left:** Lu Xun observing quietly from high wooden watchtower.
- **Right:** distant winding chain of wooden camp palisades among dense trees.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 陸遜夜行火攻破營 / Fire attack breaks the linked camps

**File:** `public/images/comics/yiling-luxun-fire/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 待敵軍疲憊且風勢有利，陸遜下令順風縱火，連環攻破多座蜀軍木營，扭轉戰局。
**Story beat (zh-CN):** 待敌军疲惫且风势有利，陆逊下令顺风纵火，连环攻破多座蜀军木营，扭转战局。
**Story beat (en):** When exhaustion peaked and winds turned, Lu Xun launched coordinated fire attacks against the linked wooden camps, shattering the Shu line.

**Characters and references**

- 陸遜 — `lu-xun.jpg` — calm firm gesture on windy dusk hill.
- Supporting: distant orange embers and thick smoke rising above timber palisades (**classroom-safe: zero burning people or gore**).

**Dialogue / overlay cue:** Narration only. Dramatic amber glow and swirling ink smoke.

**Scene and staging (left / centre / right)**

- **Left:** Lu Xun directing Wu banner-free ranks along ridge.
- **Centre / right:** towering dusk smoke over distant glowing camp fences.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 退守白帝城、三國僵局 / Retreat to Baidi City

**File:** `public/images/comics/yiling-luxun-fire/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 蜀軍敗退至白帝城，由上游打進長江中游的計劃受挫。此後魏、蜀、吳三國鼎立形勢更加穩固。
**Story beat (zh-CN):** 蜀军败退至白帝城，由上游打进长江中游的计划受挫。此后魏、蜀、吴三国鼎立形势更加稳固。
**Story beat (en):** Forcing Liu Bei back to Baidi City halted Shu’s push downriver, cementing the three-way stalemate among Wei, Shu, and Wu.

**Characters and references**

- 劉備 — `liu-bei.jpg` — weary contemplative profile atop misty river stone fortress wall.

**Dialogue / overlay cue:** Narration only. Reflective indigo river dusk.

**Scene and staging (left / centre / right)**

- **Left:** Liu Bei standing quietly beside mossy Baidi City battlements.
- **Right:** vast mist-wrapped Yangtze river sweeping eastward.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
