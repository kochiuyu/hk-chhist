# Comic panel spec — `wangmang-guangwu`

王莽改制與光武中興（公元 9–57 年） / Wang Mang’s Xin Reforms and the Guangwu Restoration (9–57 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave4-portraits-spec.md`](../portraits/s1-wave4-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 4 portraits are specified in [`s1-wave4-portraits-spec.md`](../portraits/s1-wave4-portraits-spec.md) and must be generated on `art/s1-wave4-portraits` before this comic is drawn. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/wang-mang.jpg` — Xin founder, pale controlled face, thin beard, ornate cap, purple-black robes. Distinct from Guangwu.
- `public/images/figures/emperor-guangwu-han.jpg` — Eastern Han restorer, firmer open face, short dark beard, quieter imperial cap, crimson-black robes. Distinct from Wang Mang.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `wang-mang` | 王莽 / Wang Mang | `public/images/figures/wang-mang.jpg` | 以外戚掌權，公元 9 年建新並推行改制 |
| `emperor-guangwu-han` | 漢光武帝（劉秀） / Emperor Guangwu | `public/images/figures/emperor-guangwu-han.jpg` | 公元 25 年重建漢朝，定都洛陽 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed. 王政君 has no figure ID; keep her unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/wangmang-guangwu/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/wangmang-guangwu/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/wangmang-guangwu/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/wangmang-guangwu/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/wangmang-guangwu/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/wangmang-guangwu/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/wangmang-guangwu/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `han-politics-exchange` / `consort-eunuch`, timeline `xin-9` and `eastern-han-25`, and both profiles. Wang Mang, nephew of Empress Dowager Wang, gained power as a consort relative and founded Xin in 9 CE. Land and currency reforms met resistance. Famine and the Lulin and Red Eyebrows uprisings deepened the crisis. Xin fell in 23 CE. Liu Xiu took the imperial title in 25 CE, restored Han and made Luoyang the capital. Do not invent edict quotations. Coins stay blank of writing.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave4-comics`, or on per-comic branch `art/comic-wangmang-guangwu` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave4-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 外戚輔政 / Consort relatives in power

**File:** `public/images/comics/wangmang-guangwu/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 西漢末年幼主在位，外戚輔政。王莽是王政君太后的侄兒，逐步掌握朝政。
**Story beat (zh-CN):** 西汉末年幼主在位，外戚辅政。王莽是王政君太后的侄儿，逐步掌握朝政。
**Story beat (en):** Late Western Han rulers were young and relied on maternal relatives. Wang Mang, a nephew of the empress dowager, gradually took control of the court.

**Characters and references**

- 王莽 — `wang-mang.jpg`.
- Supporting: an unnamed empress dowager; an unnamed child emperor.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Wang Mang.
- **Centre:** unnamed dowager.
- **Right:** unnamed child ruler, smaller.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 2 — 建新改制 / Xin and the reforms

**File:** `public/images/comics/wangmang-guangwu/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 9 年，王莽建立新朝。他推行土地、幣制等改革，希望重整秩序。
**Story beat (zh-CN):** 公元 9 年，王莽建立新朝。他推行土地、币制等改革，希望重整秩序。
**Story beat (en):** In 9 CE Wang Mang founded Xin. He issued land and currency reforms in the hope of restoring order.

**Characters and references**

- 王莽 — `wang-mang.jpg` — now in imperial dress.
- Supporting: unnamed officials receiving blank tallies; blank coins.

**Dialogue / overlay cue:** Narration only. Coins and edicts stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Wang Mang.
- **Centre / right:** officials, fields, and blank coin moulds.
- Colder Xin court light.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 改革受挫與民變 / Resistance, famine, revolt

**File:** `public/images/comics/wangmang-guangwu/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 新朝改革遇到阻力。災荒與綠林、赤眉等民變加劇危機，新朝在公元 23 年滅亡。
**Story beat (zh-CN):** 新朝改革遇到阻力。灾荒与绿林、赤眉等民变加剧危机，新朝在公元 23 年灭亡。
**Story beat (en):** Resistance, famine and uprisings such as the Lulin and Red Eyebrows deepened the crisis. Xin fell in 23 CE.

**Characters and references**

- 王莽 — `wang-mang.jpg` — isolated in a failing court.
- Supporting: unnamed hungry villagers and rebel bands, varied faces. No gore.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Wang Mang in a dim hall.
- **Centre / right:** dry fields and distant unrest.
- Classroom-safe.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 4 — 劉秀稱帝 / Liu Xiu takes the throne

**File:** `public/images/comics/wangmang-guangwu/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 新莽末年各地豪強爭奪政權。劉秀在公元 25 年稱帝，重建漢朝。
**Story beat (zh-CN):** 新莽末年各地豪强争夺政权。刘秀在公元 25 年称帝，重建汉朝。
**Story beat (en):** Late in Xin, regional leaders fought for power. Liu Xiu took the imperial title in 25 CE and restored Han.

**Characters and references**

- 漢光武帝 — `emperor-guangwu-han.jpg`.
- Supporting: unnamed Han officers, varied faces.
- Do not reuse Wang Mang’s face.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Liu Xiu in restoration robes.
- **Centre / right:** camp or hall at dawn.
- Keep him younger and firmer than Wang Mang.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 5 — 定都洛陽 / Capital at Luoyang

**File:** `public/images/comics/wangmang-guangwu/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 光武帝定都洛陽。洛陽在長安以東，故稱東漢。他逐步削平群雄，史稱光武中興。
**Story beat (zh-CN):** 光武帝定都洛阳。洛阳在长安以东，故称东汉。他逐步削平群雄，史称光武中兴。
**Story beat (en):** Guangwu made Luoyang the capital. Luoyang lay east of Chang’an, hence Eastern Han. He gradually defeated rival leaders in the Guangwu restoration.

**Characters and references**

- 漢光武帝 — `emperor-guangwu-han.jpg`.
- Supporting: unnamed officials and Luoyang roofs.

**Dialogue / overlay cue:** Narration only. No labelled city map.

**Scene and staging (left / centre / right)**

- **Left:** Guangwu.
- **Centre / right:** Luoyang walls and eastern plain.
- Quiet restoration mood.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.
