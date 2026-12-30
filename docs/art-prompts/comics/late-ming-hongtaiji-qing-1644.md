# Comic panel spec — `late-ming-hongtaiji-qing-1644`

明清易代：陝西民變、皇太極建清與清軍入關（1628–1644 年） / Ming–Qing Transition: Shaanxi Uprisings, Hong Taiji, and 1644

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s2-wave3-portraits-spec.md`](../portraits/s2-wave3-portraits-spec.md).

## Prerequisite

Reuses canonical S2 portraits **already merged on `main`** (`public/images/figures/wu-sangui.jpg`) plus new S2 Wave 3 portraits from [`s2-wave3-portraits-spec.md`](../portraits/s2-wave3-portraits-spec.md) (`public/images/figures/li-zicheng.jpg`, `public/images/figures/chongzhen.jpg`, `public/images/figures/nurhaci.jpg`, `public/images/figures/hong-taiji.jpg`). Wait until the new portraits exist on `main` or the wave branch before generating panels. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/li-zicheng.jpg` — 李自成 — Weathered late-Ming peasant rebel commander (30s–40s), ochre-indigo felt riding hat, dark iron-studded vest over dusty rust-brown coat.
- `public/images/figures/chongzhen.jpg` — 崇禎帝 — Exhausted final Ming emperor (30s), pale lean face, black Ming *yishanguan* crown, sombre amber-ochre and dark slate plain robe.
- `public/images/figures/nurhaci.jpg` — 努爾哈赤 — Vigorous Jurchen founder (50s–60s), conical bronze-rimmed iron helmet with red tassel, dark-steel-and-amber brigandine with sable cape.
- `public/images/figures/hong-taiji.jpg` — 皇太極 — Astute Qing state-builder (40s–50s), sable-trimmed domed court hat with crimson fringe, sapphire-blue and ochre-gold Manchu silk court robe.
- `public/images/figures/wu-sangui.jpg` — 吳三桂 — Ming-to-Qing transition general (50s), hardened broad face, fur-trimmed Qing metal battle helmet, dark bronze-and-crimson brigandine armour.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `li-zicheng` | 李自成 / Li Zicheng | `public/images/figures/li-zicheng.jpg` | 陝西民變領袖，1644 年攻入北京推翻明朝 |
| `chongzhen` | 崇禎帝 / Chongzhen Emperor | `public/images/figures/chongzhen.jpg` | 明末皇帝，面對內憂外患無力回天 |
| `nurhaci` | 努爾哈赤 / Nurhaci | `public/images/figures/nurhaci.jpg` | 女真後金創立者（1626 年去世，僅出現於早期回顧） |
| `hong-taiji` | 皇太極 / Hong Taiji | `public/images/figures/hong-taiji.jpg` | 1636 年改國號為大清（1643 年去世，不出現於 1644 年） |
| `wu-sangui` | 吳三桂 / Wu Sangui | `public/images/figures/wu-sangui.jpg` | 1644 年開山海關引清軍入關之邊將 |

Existing IDs are in `src/data/s2/figures.json`; new IDs (`li-zicheng`, `chongzhen`, `nurhaci`, `hong-taiji`) are defined in [`s2-wave3-portraits-spec.md`](../portraits/s2-wave3-portraits-spec.md) and should be wired into `src/data/s2/figures.json` alongside their portraits. Do not invent extra uncatalogued IDs.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/late-ming-hongtaiji-qing-1644/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/late-ming-hongtaiji-qing-1644/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/late-ming-hongtaiji-qing-1644/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/late-ming-hongtaiji-qing-1644/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/late-ming-hongtaiji-qing-1644/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/late-ming-hongtaiji-qing-1644/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s2/comics.json` is wired later, store site-relative paths `images/comics/late-ming-hongtaiji-qing-1644/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

These S2 Wave 3 strips are not yet wired in `src/data/s2/comics.json`. The zone notes below are drafting guides for generation, not locked overlay coordinates.

## Historical grounding

Grounded in `ming-rise-fall` / `late-ming`, `qing-multiethnic` / `unification-golden`, timeline `late-ming-1628`, `qing-name-1636`, `ming-1644`, `qing-1644`, and S2 portrait specs. Around 1628 drought and unrest sparked major rebellions in Shaanxi; Li Zicheng later led forces into Beijing in April 1644, ending the Ming dynasty (depict Chongzhen dignified and classroom-safe — ZERO suicide imagery!). Meanwhile in the northeast, Nurhaci unified Jurchen tribes (died 1626); his son Hong Taiji proclaimed the Qing dynasty at Shengjing (Shenyang) in 1636 (died 1643). In 1644 Ming frontier general Wu Sangui opened Shanhaiguan, allowing Qing armies to enter the pass. Respect lifespans strictly: NO Nurhaci after 1626, NO Hong Taiji in P5 1644, NO Chongzhen after Ming's fall in P5.

## GitHub handoff

Generate this strip on wave branch `art/s2-wave3-comics`, or on per-comic branch `art/comic-late-ming-hongtaiji-qing-1644` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s2-wave3-prompts-log.md`.

---

## Panel 1 — 陝西旱災與民變擴大 / Uprisings spread in Shaanxi

**File:** `public/images/comics/late-ming-hongtaiji-qing-1644/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 約公元 1628 年，陝西連年旱荒與軍餉拖欠，流民與失業士兵陸續加入民變，李自成等部勢力逐漸坐大。
**Story beat (zh-CN):** 约公元 1628 年，陕西连年旱荒与军饷拖欠，流民与失业士兵陆续加入民变，李自成等部势力逐渐坐大。
**Story beat (en):** Around 1628 drought and unpaid wages drove displaced farmers and soldiers in Shaanxi into growing rebellions, among which Li Zicheng’s force rose to prominence.

**Characters and references**

- 李自成 — `li-zicheng.jpg` — felt riding hat, studded vest over dusty rust-brown coat.
- Supporting: unnamed weathered peasants and mounted scouts crossing arid Loess valley.

**Dialogue / overlay cue:** Narration only. Zero gore or text banners.

**Scene and staging (left / centre / right)**

- **Left:** Li Zicheng leading tired rural bands across dusty canyon ridge.
- **Centre / right:** parched ochre plateau hills and sparse dry farms.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 明廷兩面受困 / Chongzhen faces twin crises

**File:** `public/images/comics/late-ming-hongtaiji-qing-1644/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 崇禎年間，明廷既須應付西北民變，又要在遼東抵禦後金壓力。財政捉襟見肘，朝廷疲於奔命。
**Story beat (zh-CN):** 崇祯年间，明廷既须应付西北民变，又要在辽东抵御后金压力。财政捉襟见肘，朝廷疲于奔命。
**Story beat (en):** During the Chongzhen reign, the Ming court struggled simultaneously with expanding rebellions in the northwest and rising Jurchen power on the northeast frontier.

**Characters and references**

- 崇禎帝 — `chongzhen.jpg` — pale exhausted 30s face, *yishanguan* crown, sombre amber-ochre and dark slate robe.
- Supporting: unnamed weary ministers beside stacked blank dispatches.

**Dialogue / overlay cue:** Narration only. Memorials and frontier maps completely blank. Zero suicide cues.

**Scene and staging (left / centre / right)**

- **Left:** Chongzhen standing quietly beside blank palace map desk at dusk.
- **Right:** cold twilight window overlooking Forbidden City roofs.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 努爾哈赤崛起遼東 / Nurhaci rises in Liaodong

**File:** `public/images/comics/late-ming-hongtaiji-qing-1644/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 此前，女真領袖努爾哈赤已在東北統一各部並建立後金（1626 年去世），編設八旗，對明朝北部邊防構成嚴重威脅。
**Story beat (zh-CN):** 此前，女真领袖努尔哈赤已在东北统一各部并建立后金（1626 年去世），编设八旗，对明朝北部边防构成严重威胁。
**Story beat (en):** Earlier, Jurchen leader Nurhaci had united tribes in the northeast and organized the Eight Banners (dying in 1626), challenging Ming frontier defences.

**Characters and references**

- 努爾哈赤 — `nurhaci.jpg` — conical bronze-rimmed helmet, dark-steel-and-amber brigandine, sable cape.
- Supporting: unnamed northern cavalry riding past snowy pines with plain uninscribed banners.

**Dialogue / overlay cue:** Narration only. Zero writing or emblems on banners.

**Scene and staging (left / centre / right)**

- **Left:** Nurhaci surveying Liaodong snowy valley from horseback or ridge.
- **Centre / right:** banner cavalry receding through crisp winter mist.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 皇太極改國號為清 / Hong Taiji takes the name Qing

**File:** `public/images/comics/late-ming-hongtaiji-qing-1644/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1636 年，皇太極在盛京（今瀋陽）稱帝，改國號為大清，並已將蒙古與漢人部眾納入統治（1643 年去世）。當時明朝仍在北京。
**Story beat (zh-CN):** 公元 1636 年，皇太极在盛京（今沈阳）称帝，改国号为大清，并已将蒙古与汉人部众纳入统治（1643 年去世）。当时明朝仍在北京。
**Story beat (en):** In 1636 Hong Taiji proclaimed the Great Qing dynasty at Shengjing (Shenyang), governing Manchu, Mongol, and Han subjects—while Ming still ruled from Beijing. Hong Taiji died in 1643.

**Characters and references**

- 皇太極 — `hong-taiji.jpg` — winter sable-trimmed domed court hat, sapphire-blue and ochre-gold Manchu silk robe.
- Supporting: unnamed multi-ethnic court attendants bowing silently in Shengjing courtyard (do NOT show Nurhaci).

**Dialogue / overlay cue:** Narration only. Palace plaques completely blank.

**Scene and staging (left / centre / right)**

- **Centre / left:** Hong Taiji standing calmly atop Shengjing marble terrace.
- **Right:** crisp northern dawn illuminating blue-glazed timber eaves.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 李自成入京與清軍入關 / Li Zicheng and Qing enter 1644

**File:** `public/images/comics/late-ming-hongtaiji-qing-1644/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1644 年，李自成攻入北京，明朝滅亡；同年鎮守山海關的吳三桂開關迎入清軍。清朝隨即展開統一全國的進程。
**Story beat (zh-CN):** 公元 1644 年，李自成攻入北京，明朝灭亡；同年镇守山海关的吴三桂开关迎入清军。清朝随即展开统一全国的进程。
**Story beat (en):** In 1644 Li Zicheng entered Beijing, ending Ming rule. That same year Ming general Wu Sangui opened Shanhaiguan, letting Qing forces enter the pass to begin national unification.

**Characters and references**

- 李自成 — `li-zicheng.jpg` — left, receding dusty twilight Beijing wall silhouette (zero Chongzhen or Hong Taiji alive!).
- 吳三桂 — `wu-sangui.jpg` — right, opening monumental Shanhaiguan timber gate toward advancing unnamed Qing cavalry.

**Dialogue / overlay cue:** Narration only. Borderless split vista. Classroom-safe, zero gore, gate plaques blank.

**Scene and staging (left / centre / right)**

- **Left:** Li Zicheng’s columns beneath Beijing’s shadowed dusk wall.
- **Right:** Wu Sangui beside the open stone gate of Shanhaiguan.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
