# Comic panel spec — `julu-battle-qin-fall`

巨鹿之戰與秦朝滅亡（公元前 207 年） / Battle of Julu and the Fall of Qin (207 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md).

## Prerequisite

Reuses canonical S1 portraits **already merged on `main`** (`public/images/figures/xiang-yu.jpg`, `public/images/figures/liu-bang.jpg`) plus new S1 Wave 5 portraits from [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) (`public/images/figures/qin-er-shi.jpg`). Wait until the new portraits exist on `main` or the wave branch before generating panels. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/xiang-yu.jpg` — 項羽 — Fierce Chu warrior-lord (20s–30s), towering heroic build, dark-bronze helmet and black-crimson heavy armour with cloak.
- `public/images/figures/liu-bang.jpg` — 劉邦 — Pragmatic founder of Han (40s–50s), shrewd broad face, neat dark beard, practical dark-crimson-and-bronze early Han commander robe.
- `public/images/figures/qin-er-shi.jpg` — 秦二世（胡亥） — Sheltered insecure second Qin emperor (early 20s), clean-shaven soft face, ribboned flat-ridge black crown, dull crimson-ochre imperial robe.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `xiang-yu` | 項羽 / Xiang Yu | `public/images/figures/xiang-yu.jpg` | 207 BCE 巨鹿之戰破釜沉舟，取得反秦主導優勢 |
| `liu-bang` | 劉邦（漢高祖） / Liu Bang (Emperor Gaozu of Han) | `public/images/figures/liu-bang.jpg` | 同年率軍進入關中接受子嬰投降，結束秦朝 |
| `qin-er-shi` | 秦二世（胡亥） / Qin Er Shi (Huhai) | `public/images/figures/qin-er-shi.jpg` | 秦末統治崩潰，未能挽回政局 |

Existing IDs are in `src/data/s1/figures.json`; new IDs (`qin-er-shi`) are defined in [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) and should be wired into `src/data/s1/figures.json` alongside their portraits. Do not invent extra uncatalogued IDs.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/julu-battle-qin-fall/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/julu-battle-qin-fall/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/julu-battle-qin-fall/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/julu-battle-qin-fall/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/julu-battle-qin-fall/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/julu-battle-qin-fall/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s1/comics.json` is wired later, store site-relative paths `images/comics/julu-battle-qin-fall/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `qin-unification` / `qin-fall`, timeline `qin-fall-207bc`, `qin-fall-207`, and S1 portrait specs. Heavy taxes, harsh laws, and corvée fuelled widespread anti-Qin revolts. In 207 BCE Xiang Yu smashed cooking pots and sank ferry boats (*po fu chen zhou*) crossing the river to relieve Julu, defeating the main Qin field army and emerging as the dominant rebel leader. That same year Liu Bang marched into Guanzhong, where the last Qin ruler Ziying surrendered peacefully—ending the Qin dynasty and setting up the Chu–Han rivalry. Keep scenes classroom-safe (no gore/killings/bodies) and all banners blank.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave5-comics`, or on per-comic branch `art/comic-julu-battle-qin-fall` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave5-prompts-log.md`.

---

## Panel 1 — 秦末民怨四起 / Harsh rule fuels late-Qin revolts

**File:** `public/images/comics/julu-battle-qin-fall/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 秦朝苛法重役加上秦二世政局混亂，各地反秦武裝紛紛崛起，朝廷疲於調兵應付。
**Story beat (zh-CN):** 秦朝苛法重役加上秦二世政局混乱，各地反秦武装纷纷崛起，朝廷疲于调兵应付。
**Story beat (en):** Under harsh Qin laws and court turmoil during Qin Er Shi’s reign, anti-Qin forces rose across the realm, stretching imperial armies thin.

**Characters and references**

- 秦二世（胡亥） — `qin-er-shi.jpg` — anxious youthful face inside shadowed palace.
- Supporting: unnamed weary labourers and soldiers gathering on distant twilight hills.

**Dialogue / overlay cue:** Narration only. Zero writing or gore.

**Scene and staging (left / centre / right)**

- **Left:** anxious Qin Er Shi standing behind dim palace blinds.
- **Right:** sweeping dusk hills lit by distant rebel campfires.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 項羽破釜沉舟渡河 / Xiang Yu breaks pots and sinks boats

**File:** `public/images/comics/julu-battle-qin-fall/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 207 年，項羽率軍馳援巨鹿，下令砸毀炊具、鑿沉渡船，以決一死戰的氣勢激勵士卒迎擊秦軍主力。
**Story beat (zh-CN):** 公元前 207 年，项羽率军驰援巨鹿，下令砸毁炊具、凿沉渡船，以决一死战的气势激励士卒迎击秦军主力。
**Story beat (en):** In 207 BCE Xiang Yu led troops across the river toward Julu, breaking cooking pots and sinking boats behind them to commit his army fully to battle.

**Characters and references**

- 項羽 — `xiang-yu.jpg` — heroic dark-bronze helmet, heavy black-crimson armour.
- Supporting: unnamed Chu soldiers wading ashore from tilted empty wooden boats beside broken earthen pots.

**Dialogue / overlay cue:** Narration only. Blank banners; zero gore.

**Scene and staging (left / centre / right)**

- **Left:** Xiang Yu gesturing boldly forward from rocky riverbank.
- **Right:** Chu soldiers pressing inland past half-sunk empty river ferries.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 巨鹿決戰擊破秦軍 / Victory at the Battle of Julu

**File:** `public/images/comics/julu-battle-qin-fall/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 楚軍士氣高昂，在巨鹿連戰擊退秦軍主力。項羽由此確立在反秦諸軍中的領袖優勢。
**Story beat (zh-CN):** 楚军士气高昂，在巨鹿连战击退秦军主力。项羽由此确立在反秦诸军中的领袖优势。
**Story beat (en):** Buoyed by fierce resolve, Chu troops broke the main Qin army at Julu, establishing Xiang Yu’s pre-eminence among the rival anti-Qin coalitions.

**Characters and references**

- 項羽 — `xiang-yu.jpg` — resolute stance atop dusty earthen ridge.
- Supporting: unnamed rival rebel commanders watching respectfully from behind misty banners.

**Dialogue / overlay cue:** Narration only. Classroom-safe — dust, haze, tense stance, zero gore.

**Scene and staging (left / centre / right)**

- **Left:** Xiang Yu overlooking retreating dusty Qin lines across the valley.
- **Right:** allied rebel officers bowing toward the Chu ridge.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 劉邦西入關中 / Liu Bang enters Guanzhong

**File:** `public/images/comics/julu-battle-qin-fall/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 與此同時，劉邦率軍避開主力繞道西進，率先進入關中地區，約法三章以爭取地方民心。
**Story beat (zh-CN):** 与此同时，刘邦率军避开主力绕道西进，率先进入关中地区，约法三章以争取地方民心。
**Story beat (en):** Meanwhile Liu Bang marched west into Guanzhong ahead of Xiang Yu, winning local goodwill with simpler, restrained rules.

**Characters and references**

- 劉邦 — `liu-bang.jpg` — shrewd broad face, neat dark beard, dark-crimson-and-bronze early Han robe.
- Supporting: unnamed townspeople welcoming orderly Han column outside stone pass gate.

**Dialogue / overlay cue:** Narration only. Gate plaques blank.

**Scene and staging (left / centre / right)**

- **Left:** Liu Bang raising calm hand beside wooden scroll cart.
- **Right:** open sunlit Guanzhong valley town gate.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 子嬰投降、秦亡 / Ziying surrenders; Qin falls

**File:** `public/images/comics/julu-battle-qin-fall/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 207 年，秦王子嬰向劉邦投降，秦朝僅歷十五年便告滅亡。劉邦與項羽隨即展開楚漢相爭。
**Story beat (zh-CN):** 公元前 207 年，秦王子婴向刘邦投降，秦朝仅历十五年便告灭亡。刘邦与项羽随即展开楚汉相争。
**Story beat (en):** In 207 BCE the final Qin ruler Ziying surrendered to Liu Bang, ending the Qin dynasty after fifteen years and opening the Chu–Han struggle.

**Characters and references**

- 劉邦 — `liu-bang.jpg` — standing respectfully at left beside stone carriageway.
- Supporting: unnamed young Qin prince Ziying dressed in plain unbleached white robe holding a blank jade seal box (no uncatalogued figureId).

**Dialogue / overlay cue:** Narration only. Classroom-safe dignified handover; zero chains or gore.

**Scene and staging (left / centre / right)**

- **Left:** Liu Bang stepping forward calmly to receive the sealed box.
- **Right:** receding shadow of Xianyang’s quiet palace walls under slate clouds.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
