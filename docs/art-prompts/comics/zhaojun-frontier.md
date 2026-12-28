# Comic panel spec — `zhaojun-frontier`

昭君出塞與漢匈和親（公元前 33 年） / Wang Zhaojun Goes North: Han–Xiongnu Marriage Alliance (33 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 2 portraits are specified in [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md) and must be generated on `art/s1-wave2-portraits` before this comic is drawn. If a Wave 1 portrait is also required, reuse the file already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/wang-zhaojun.jpg` — young palace woman, high Han chignon, pale-rose and indigo shenyi, fur-trim travelling cloak. Distinct from Princess Wencheng.
- `public/images/figures/emperor-yuan-han.jpg` — milder Western Han emperor, short beard, mianguan, quieter black-vermilion robes than Emperor Wu.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `wang-zhaojun` | 王昭君 / Wang Zhaojun | `public/images/figures/wang-zhaojun.jpg` | 出塞和親的西漢宮人 |
| `emperor-yuan-han` | 漢元帝 / Emperor Yuan of Han | `public/images/figures/emperor-yuan-han.jpg` | 在位時昭君出塞 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/zhaojun-frontier/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/zhaojun-frontier/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/zhaojun-frontier/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/zhaojun-frontier/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/zhaojun-frontier/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/zhaojun-frontier/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/zhaojun-frontier/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `han-politics-exchange` and both profiles. After Xiongnu division, Huhanye sought Han support and requested a marriage. In 33 BCE Emperor Yuan gave palace woman Wang Zhaojun to Huhanye. The Hanshu places the marriage among ongoing contacts; later poetry imagines her homesickness. Frontier peace still depended on the balance of power. Huhanye has no figure ID; keep him an unnamed extra distinct from Han figures.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave2-comics`, or on per-comic branch `art/comic-zhaojun-frontier` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave2-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 呼韓邪請親 / Huhanye seeks a marriage

**File:** `public/images/comics/zhaojun-frontier/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 匈奴內部分裂後，呼韓邪單于向漢朝尋求支持，並請求結親。呼韓邪沒有獨立人物條目，畫面中作無名配角。
**Story beat (zh-CN):** 匈奴内部分裂后，呼韩邪单于向汉朝寻求支持，并请求结亲。呼韩邪没有独立人物条目，画面中作无名配角。
**Story beat (en):** After a Xiongnu split, Huhanye seeks Han support and asks for a marriage. He has no figure ID; show him as an unnamed extra.

**Characters and references**

- 漢元帝 — `emperor-yuan-han.jpg`.
- Supporting: an unnamed Xiongnu envoy, steppe dress, clearly not a Han courtier.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Yuan.
- **Right:** the unnamed Xiongnu envoy.
- Chang’an hall.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left for 漢元帝.

---

## Panel 2 — 宮中選定 / Zhaojun is chosen

**File:** `public/images/comics/zhaojun-frontier/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前33年，漢元帝把宮人王昭君嫁給呼韓邪。
**Story beat (zh-CN):** 公元前33年，汉元帝把宫人王昭君嫁给呼韩邪。
**Story beat (en):** In 33 BCE Emperor Yuan gives palace woman Wang Zhaojun in marriage to Huhanye.

**Characters and references**

- 漢元帝 — `emperor-yuan-han.jpg`.
- 王昭君 — `wang-zhaojun.jpg`.
- Supporting: palace women, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Yuan.
- **Right:** Wang Zhaojun.
- Keep both faces distinct.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left for 漢元帝 and lower-right for 王昭君.

---

## Panel 3 — 長安出發 / Leaving Chang’an

**File:** `public/images/comics/zhaojun-frontier/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 王昭君離開長安，踏上北路。
**Story beat (zh-CN):** 王昭君离开长安，踏上北路。
**Story beat (en):** Wang Zhaojun leaves Chang’an and takes the northern road.

**Characters and references**

- 王昭君 — `wang-zhaojun.jpg` — travelling cloak.
- Supporting: Han escort, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** Zhaojun with the northbound party.
- **Right:** Chang’an behind.
- Open road sky.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 4 — 塞外行程 / The frontier road

**File:** `public/images/comics/zhaojun-frontier/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 出塞路上是草原與邊塞。後世詩歌常從離鄉女子的角度想像她的心情；史書則把婚事放在雙方往來中記述。
**Story beat (zh-CN):** 出塞路上是草原与边塞。后世诗歌常从离乡女子的角度想象她的心情；史书则把婚事放在双方往来中记述。
**Story beat (en):** The road runs through steppe and frontier. Later poems imagine a woman leaving home; the histories set the marriage among ongoing contacts.

**Characters and references**

- 王昭君 — `wang-zhaojun.jpg`.
- Supporting: mixed Han and Xiongnu escort, two distinct groups.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** Zhaojun on the steppe road.
- **Background:** pale northern sky.
- No poem text on the image.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 5 — 和親之後 / After the marriage

**File:** `public/images/comics/zhaojun-frontier/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 這樁婚事鞏固了已有的往來，邊境局勢仍受雙方力量消長影響。
**Story beat (zh-CN):** 这桩婚事巩固了已有的往来，边境局势仍受双方力量消长影响。
**Story beat (en):** The marriage consolidated existing contacts. The frontier still depended on the balance of power.

**Characters and references**

- 王昭君 — `wang-zhaojun.jpg`.
- Supporting: unnamed Huhanye as a steppe ruler extra; Han and Xiongnu camps at peace but still armed.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Wang Zhaojun in the northern camp.
- **Right:** unnamed Xiongnu host.
- Steppe dusk.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplate lower-left for 王昭君.
