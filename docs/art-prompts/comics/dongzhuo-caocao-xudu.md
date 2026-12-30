# Comic panel spec — `dongzhuo-caocao-xudu`

董卓入洛陽與曹操迎獻帝至許（189–196 年） / Dong Zhuo Enters Luoyang and Cao Cao Brings Emperor Xian to Xu (189–196 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md).

## Prerequisite

Reuses canonical S1 portraits **already merged on `main`** (`public/images/figures/cao-cao.jpg`) plus new S1 Wave 5 portraits from [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) (`public/images/figures/dong-zhuo.jpg`, `public/images/figures/emperor-xian-han.jpg`). Wait until the new portraits exist on `main` or the wave branch before generating panels. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/dong-zhuo.jpg` — 董卓 — Burly Liangzhou frontier warlord (50s), broad ruddy face, coarse grizzled beard, bronze-rimmed iron war cap, wolf-pelt mantle over iron lamellar (died 192 CE).
- `public/images/figures/emperor-xian-han.jpg` — 漢獻帝 — Vulnerable teenage Han emperor, pale clean-shaven oval face, small jade-pinned imperial cap, oversized muted gold-and-pale-crimson robe.
- `public/images/figures/cao-cao.jpg` — 曹操 — Sharp ambitious late-Han strategist (40s–50s), keen slanted eyes, sculpted dark moustache and beard, dark-bronze cap/armour or navy-crimson chancellor robe.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `dong-zhuo` | 董卓 / Dong Zhuo | `public/images/figures/dong-zhuo.jpg` | 189 年入洛陽專權（192 年去世，不出現於 P4–P5） |
| `emperor-xian-han` | 漢獻帝 / Emperor Xian of Han | `public/images/figures/emperor-xian-han.jpg` | 漢獻帝，年少受制於董卓與群雄之間 |
| `cao-cao` | 曹操 / Cao Cao | `public/images/figures/cao-cao.jpg` | 196 年迎漢獻帝到許並推行屯田供軍 |

Existing IDs are in `src/data/s1/figures.json`; new IDs (`dong-zhuo`, `emperor-xian-han`) are defined in [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) and should be wired into `src/data/s1/figures.json` alongside their portraits. Do not invent extra uncatalogued IDs.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/dongzhuo-caocao-xudu/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/dongzhuo-caocao-xudu/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/dongzhuo-caocao-xudu/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/dongzhuo-caocao-xudu/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/dongzhuo-caocao-xudu/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/dongzhuo-caocao-xudu/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s1/comics.json` is wired later, store site-relative paths `images/comics/dongzhuo-caocao-xudu/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `wei-jin-division` / `three-kingdoms`, timeline `three-kingdoms-189`, `three-kingdoms-196`, and S1 Wave 5 portrait spec. In 189 CE Liangzhou warlord Dong Zhuo entered Luoyang and took control of the Han court, prompting regional coalitions to rise and deepening warlord fragmentation (Dong Zhuo died in 192 CE). In 196 CE Cao Cao brought young Emperor Xian to Xu, issuing commands in the court's name and establishing agricultural garrisons (*tuntian*) around Xu to feed his army. **Strict lifespan:** NO Dong Zhuo alive in P4–P5 (196 CE)! Classroom-safe, zero gore/executions.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave5-comics`, or on per-comic branch `art/comic-dongzhuo-caocao-xudu` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave5-prompts-log.md`.

---

## Panel 1 — 董卓領兵入洛陽 / Dong Zhuo enters Luoyang, 189

**File:** `public/images/comics/dongzhuo-caocao-xudu/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 189 年，漢靈帝病逝引發宮廷內亂，涼州將領董卓趁勢帶兵進入洛陽，逐步控制朝廷中樞。
**Story beat (zh-CN):** 公元 189 年，汉灵帝病逝引发宫廷内乱，凉州将领董卓趁势带兵进入洛阳，逐步控制朝廷中枢。
**Story beat (en):** In 189 CE amid palace turmoil following Emperor Ling’s death, frontier warlord Dong Zhuo marched his troops into Luoyang and seized the court.

**Characters and references**

- 董卓 — `dong-zhuo.jpg` — burly broad face, wolf-pelt mantle over iron lamellar armour.
- Supporting: unnamed rugged Liangzhou cavalry entering stone city gates beneath smoke haze.

**Dialogue / overlay cue:** Narration only. Zero gore; banners blank.

**Scene and staging (left / centre / right)**

- **Left:** Dong Zhuo striding boldly past towering Luoyang gate arches.
- **Centre / right:** dusty frontier cavalry advancing down wide city avenue.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 挾持少帝與諸侯起兵 / Controlling the court sparks coalition

**File:** `public/images/comics/dongzhuo-caocao-xudu/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 董卓廢立皇帝並遷都長安，各地將領紛紛起兵討伐，漢末群雄割據局面進一步加劇。
**Story beat (zh-CN):** 董卓废立皇帝并迁都长安，各地将领纷纷起兵讨伐，汉末群雄割据局面进一步加剧。
**Story beat (en):** As Dong Zhuo manipulated the throne and moved west to Chang’an, regional leaders formed coalitions, accelerating warlord fragmentation.

**Characters and references**

- 董卓 — `dong-zhuo.jpg` — intimidating presence in background.
- 漢獻帝 — `emperor-xian-han.jpg` — pale anxious teenage emperor in oversized muted gold-crimson robe.

**Dialogue / overlay cue:** Narration only. Classroom-safe, respectful tension.

**Scene and staging (left / centre / right)**

- **Left:** young Emperor Xian sitting quietly on raised carriage seat.
- **Right:** towering shadowed silhouette of Dong Zhuo gazing across misty road.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 洛陽荒殘與漢室流離 / Warlord chaos after Dong Zhuo

**File:** `public/images/comics/dongzhuo-caocao-xudu/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 董卓敗亡（192 年）後，關中與中原依然混戰不斷，年少的漢獻帝輾轉流離，皇室威信跌至低谷。
**Story beat (zh-CN):** 董卓败亡（192 年）后，关中与中原依然混战不断，年少的汉献帝辗转流离，皇室威信跌至低谷。
**Story beat (en):** After Dong Zhuo’s death in 192 CE, fighting persisted across the north, leaving Emperor Xian wandering among rival warlords.

**Characters and references**

- 漢獻帝 — `emperor-xian-han.jpg` — weary quiet teenage ruler stepping through windswept ruined gateway (**NO Dong Zhuo alive**).

**Dialogue / overlay cue:** Narration only. Smoke haze only — zero corpses or gore.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Xian looking wistfully back at crumbling empty timber hall.
- **Right:** weathered royal attendants gathering plain wooden supply carts.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 曹操迎獻帝到許 / Cao Cao brings Emperor Xian to Xu, 196

**File:** `public/images/comics/dongzhuo-caocao-xudu/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 196 年，曹操把漢獻帝迎至許地（今許昌），借朝廷名義號令各地諸侯，在政治上取得重大主動。
**Story beat (zh-CN):** 公元 196 年，曹操把汉献帝迎至许地（今许昌），借朝廷名义号令各地诸侯，在政治上取得重大主动。
**Story beat (en):** In 196 CE Cao Cao brought Emperor Xian to Xu, issuing directives in the Han court’s name and winning major political leverage over rivals.

**Characters and references**

- 曹操 — `cao-cao.jpg` — keen strategist in dark navy-crimson robe.
- 漢獻帝 — `emperor-xian-han.jpg` — seated calmly inside tidy new wooden hall.

**Dialogue / overlay cue:** Narration only. Decrees stay completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Cao Cao bowing formally while presenting blank administrative rolls.
- **Right:** composed Emperor Xian seated beside clean palace screen.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 許下屯田供養軍糧 / Tuntian garrison farming around Xu

**File:** `public/images/comics/dongzhuo-caocao-xudu/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 同時曹操在許附近招募流民推行屯田，開墾荒地儲備軍糧，為日後官渡之戰與統一北方奠定經濟基礎。
**Story beat (zh-CN):** 同时曹操在许附近招募流民推行屯田，开垦荒地储备军粮，为日后官渡之战与统一北方奠定经济基础。
**Story beat (en):** Around Xu, Cao Cao organized *tuntian* state farming to resettle displaced people and build steady grain stores for his armies.

**Characters and references**

- 曹操 — `cao-cao.jpg` — watching fertile fields from earthen ridge.
- Supporting: unnamed farmers ploughing fields and stacking grain sacks.

**Dialogue / overlay cue:** Narration only. Zero writing.

**Scene and staging (left / centre / right)**

- **Left:** Cao Cao standing calmly beside wooden supply cart.
- **Centre / right:** broad golden-green terraced fields stretching toward Xu city walls.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
