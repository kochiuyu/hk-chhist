# Comic panel spec — `sui-goguryeo-jiangdu-mutiny`

隋征高句麗受挫與江都兵變（612–618 年） / Sui Goguryeo Campaigns and the Jiangdu Mutiny (612–618 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md).

## Prerequisite

Reuses canonical S1 portraits **already merged on `main`** (`public/images/figures/emperor-yang-sui.jpg`) plus new S1 Wave 5 portraits from [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) (`public/images/figures/yuwen-huaji.jpg`). Wait until the new portraits exist on `main` or the wave branch before generating panels. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/emperor-yang-sui.jpg` — 隋煬帝 — Grand ambitious Sui emperor (40s–50s), ornate gold-trimmed black crown, sumptuous amber-and-crimson Sui imperial robe.
- `public/images/figures/yuwen-huaji.jpg` — 宇文化及 — Grim late-Sui imperial guard commander (40s–50s), peaked iron guard helmet, gunmetal-grey-and-rust brigandine armour.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `emperor-yang-sui` | 隋煬帝 / Emperor Yang of Sui | `public/images/figures/emperor-yang-sui.jpg` | 隋煬帝，大興工程與遠征高句麗（618 年於江都逝世） |
| `yuwen-huaji` | 宇文化及 / Yuwen Huaji | `public/images/figures/yuwen-huaji.jpg` | 618 年發動江都兵變之禁軍將領 |

Existing IDs are in `src/data/s1/figures.json`; new IDs (`yuwen-huaji`) are defined in [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) and should be wired into `src/data/s1/figures.json` alongside their portraits. Do not invent extra uncatalogued IDs.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/sui-goguryeo-jiangdu-mutiny/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/sui-goguryeo-jiangdu-mutiny/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/sui-goguryeo-jiangdu-mutiny/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/sui-goguryeo-jiangdu-mutiny/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/sui-goguryeo-jiangdu-mutiny/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/sui-goguryeo-jiangdu-mutiny/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s1/comics.json` is wired later, store site-relative paths `images/comics/sui-goguryeo-jiangdu-mutiny/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `tang-founding-prosperity` / `tang-founding`, `sui-grand-canal` / `canal-role`, timeline `tang-founding-612`, `jiangdu-mutiny`, and S1 Wave 5 portrait spec. In 612 CE Emperor Yang of Sui's huge campaign against Goguryeo faltered; subsequent campaigns piled heavy taxation and conscription onto canal labour, fuelling spreading rebellions. In 618 CE guards led by Yuwen Huaji launched the Jiangdu mutiny, ending Emperor Yang's reign—even though the canal connected Jiangdu north and south, the emperor had lost the loyalty of the troops around him. **Classroom-safe:** ZERO murder scene, blood, strangulation, or gore!

## GitHub handoff

Generate this strip on wave branch `art/s1-wave5-comics`, or on per-comic branch `art/comic-sui-goguryeo-jiangdu-mutiny` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave5-prompts-log.md`.

---

## Panel 1 — 隋軍大舉遠征高句麗 / Massive expedition to Goguryeo, 612

**File:** `public/images/comics/sui-goguryeo-jiangdu-mutiny/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 612 年，隋煬帝動員龐大軍隊與民夫遠征高句麗。長年築運河與營建工程加上遠征耗費，令民間負擔急增。
**Story beat (zh-CN):** 公元 612 年，隋炀帝动员庞大军队与民夫远征高句丽。长年筑运河与营建工程加上远征耗费，令民间负担急增。
**Story beat (en):** In 612 CE Emperor Yang mobilized massive armies and supply trains against Goguryeo, straining households already burdened by canal and palace works.

**Characters and references**

- 隋煬帝 — `emperor-yang-sui.jpg` — ornate crown, amber-and-crimson Sui imperial robe.
- Supporting: unnamed long lines of supply wagons and tired soldiers crossing misty northern river plain.

**Dialogue / overlay cue:** Narration only. Banners blank.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Yang overlooking departing columns from wooden viewing pavilion.
- **Centre / right:** endless misty supply carts receding across ochre hills.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 遠征受挫與賦役激化 / Campaign setback and rising strain

**File:** `public/images/comics/sui-goguryeo-jiangdu-mutiny/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 遠征軍屢次受挫，後續戰事更令糧食匱乏與逃役加劇，各地民變四起。
**Story beat (zh-CN):** 远征军屡次受挫，后续战事更令粮食匮乏与逃役加剧，各地民变四起。
**Story beat (en):** Setbacks on campaign compounded food shortages and desertion, sparking widespread rebellions back across the empire.

**Characters and references**

- Supporting: unnamed exhausted northern farmers abandoning cracked dry carts beneath grey rain clouds; distant watchtower smoke.

**Dialogue / overlay cue:** Narration only. Classroom-safe — zero battlefield corpses or gore.

**Scene and staging (left / centre / right)**

- **Left:** weary peasants resting beside overturned empty wooden cart.
- **Right:** dark rainy sky over distant northern frontier mountains.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 南幸江都、遠離北方 / Emperor Yang retreats south to Jiangdu

**File:** `public/images/comics/sui-goguryeo-jiangdu-mutiny/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 面對中原動盪，隋煬帝乘龍舟經運河退駐江南江都。雖有水路聯通南北，但朝廷與北方戰局愈加脫節。
**Story beat (zh-CN):** 面对中原动荡，隋炀帝乘龙舟经运河退驻江南江都。虽有水路联通南北，但朝廷与北方战局愈加脱节。
**Story beat (en):** As unrest grew across the north, Emperor Yang sailed down the Grand Canal to Jiangdu—secure along waterways yet cut off from northern realities.

**Characters and references**

- 隋煬帝 — `emperor-yang-sui.jpg` — pensive isolated profile at ornate river-boat rail.
- Supporting: unnamed silent palace guards watching misty canal banks.

**Dialogue / overlay cue:** Narration only. Canal boats completely free of text.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Yang standing quietly beneath gilded boat eaves.
- **Right:** tranquil moonlit canal waters hiding tense shadows.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 江都兵變醞釀 / Mutiny brews under Yuwen Huaji

**File:** `public/images/comics/sui-goguryeo-jiangdu-mutiny/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 隨行禁軍多為北方人，長期滯留南方思鄉不滿。公元 618 年，宇文化及等人暗中串連發動江都兵變。
**Story beat (zh-CN):** 随行禁军多为北方人，长期滞留南方思乡不满。公元 618 年，宇文化及等人暗中串连发动江都兵变。
**Story beat (en):** Homesick northern guards stranded in the south grew restless; in 618 CE commanders including Yuwen Huaji organized a mutiny at Jiangdu.

**Characters and references**

- 宇文化及 — `yuwen-huaji.jpg` — grim angular jaw, peaked iron guard helmet, gunmetal-and-rust brigandine.
- Supporting: unnamed restless Sui guards clutching torches inside foggy night courtyard.

**Dialogue / overlay cue:** Narration only. Torchlight haze — zero drawn blood.

**Scene and staging (left / centre / right)**

- **Left:** Yuwen Huaji signalling quietly beneath dark archway.
- **Right:** hushed ranks of guards gathering in damp night mist.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 隋朝覆亡與歷史借鏡 / End of Sui’s brief rule

**File:** `public/images/comics/sui-goguryeo-jiangdu-mutiny/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 江都兵變結束了隋煬帝的統治，同年唐朝建立。隋代開創制度與運河，卻因急政失民而短促覆亡。
**Story beat (zh-CN):** 江都兵变结束了隋炀帝的统治，同年唐朝建立。隋代开创制度与运河，却因急政失民而短促覆亡。
**Story beat (en):** The Jiangdu mutiny ended Emperor Yang’s reign in 618 CE—the same year Tang was founded, leaving Sui’s canal legacy beside a stark lesson on overreach.

**Characters and references**

- Supporting: closed darkened timber palace doors viewed from across quiet dawn canal mist (**classroom-safe: NO murder, NO body, NO blood**).

**Dialogue / overlay cue:** Narration only. Sombre pale-slate and parchment morning finale.

**Scene and staging (left / centre / right)**

- **Left:** empty moored canal boat drifting quietly beside stone quay.
- **Right:** heavy closed wooden hall gates under drifting grey fog.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
