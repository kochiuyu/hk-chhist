# Comic panel spec — `weiqing-huoqubing`

衛青、霍去病北擊匈奴（漢武帝時期，公元前 121–前 119 年） / Wei Qing and Huo Qubing Strike North (Emperor Wu’s reign, 121–119 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave3-portraits-spec.md`](../portraits/s1-wave3-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 3 portraits are specified in [`s1-wave3-portraits-spec.md`](../portraits/s1-wave3-portraits-spec.md) and must be generated on `art/s1-wave3-portraits` before this comic is drawn. `emperor-wu.jpg` is already on `main`. Do not invent a second face for any named figure.
    10|
Required references for this strip:

- `public/images/figures/wei-qing.jpg` — veteran Ordos commander, square weathered face, short dark beard, Han iron helmet, dark lamellar. Distinct from Huo Qubing and Emperor Wu.
- `public/images/figures/huo-qubing.jpg` — young cavalry commander, clean-shaven or very light moustache, lighter helmet, dark teal-and-iron riding armour. Distinct from Wei Qing.
- `public/images/figures/emperor-wu.jpg` — already on `main`. Han emperor, mianguan, black-vermilion court robes. Distinct from both generals.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
    20|| `wei-qing` | 衛青 / Wei Qing | `public/images/figures/wei-qing.jpg` | 收復河套，並於公元前 119 年深入漠北 |
| `huo-qubing` | 霍去病 / Huo Qubing | `public/images/figures/huo-qubing.jpg` | 公元前 121 年進軍河西，其後參與漠北之戰 |
| `emperor-wu` | 漢武帝 / Emperor Wu of Han | `public/images/figures/emperor-wu.jpg` | 派兵北擊匈奴 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/weiqing-huoqubing/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

    30|| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/weiqing-huoqubing/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/weiqing-huoqubing/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/weiqing-huoqubing/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/weiqing-huoqubing/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/weiqing-huoqubing/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/weiqing-huoqubing/panel-0N.jpg` with `"width": 1152, "height": 864`.

    40|## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, seals, coins, plaques, oracle bones, paper sheets, and palace signs stay **blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
    50|- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, monks, sailors) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
- Classroom-safe: no graphic gore. Battle damage may show torn cloth, smoke, and a wounded stance.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
    60|- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.

These comics are not yet wired in `src/data/s1/comics.json`. The zone notes below are drafting guides for Antigravity, not locked overlay coordinates.

## Historical grounding

Grounded in `han-politics-exchange` / `han-founding-wu` and `western-regions`, timeline `western-regions-121bc` and `han-founding-wu-119bc`, and the three profiles. Early Han used marriage alliances to reduce frontier conflict. Under Emperor Wu, Wei Qing recovered the Ordos. In 121 BCE Huo Qubing entered Hexi; Han gains there allowed commanderies to be set up later. In 119 BCE Wei Qing and Huo Qubing advanced separately north of the Gobi. The histories record Huo Qubing’s sacrifice at Mount Langjuxu. Cavalry moved fast, while fodder, grain and horses grew more costly. Huo Qubing died in 117 BCE. Do not invent battle quotations. Do not give a year for the Ordos recovery unless a later site update adds one.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave3-comics`, or on per-comic branch `art/comic-weiqing-huoqubing` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave3-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 武帝北顧 / Emperor Wu looks north

**File:** `public/images/comics/weiqing-huoqubing/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 漢初曾以和親減少邊境衝突。漢武帝希望削弱匈奴南下的能力，多次派兵北擊匈奴。
**Story beat (zh-CN):** 汉初曾以和亲减少边境冲突。汉武帝希望削弱匈奴南下的能力，多次派兵北击匈奴。
**Story beat (en):** Early Han used marriage alliances to reduce frontier conflict. Emperor Wu sought to reduce Xiongnu incursions and sent armies north.

**Characters and references**

- 漢武帝 — `emperor-wu.jpg` — imperial crown, no field helmet.
- Supporting: unnamed Han officers, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Wu in Chang’an.
- **Right:** a northern map-like landscape, blank of labels.
- Open hall shadow at the top.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 2 — 衛青收復河套 / Wei Qing recovers the Ordos

**File:** `public/images/comics/weiqing-huoqubing/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 武帝時，衛青收復河套一帶。收復河套改變了北邊據點，還要看其後遠征的補給。
**Story beat (zh-CN):** 武帝时，卫青收复河套一带。收复河套改变了北边据点，还要看其后远征的补给。
**Story beat (en):** Under Emperor Wu, Wei Qing recovered the Ordos. That changed the northern bases. Later campaigns still required supplies.

**Characters and references**

- 衛青 — `wei-qing.jpg` — veteran helmet and beard.
- Supporting: Han cavalry and unnamed Xiongnu riders, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Wei Qing on the Ordos grassland.
- **Right:** river bend and open steppe.
- Keep him older and heavier than Huo Qubing.

**Overlay safe zones**

- Narration: top-right — pale sky.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 3 — 霍去病進軍河西 / Huo Qubing enters Hexi

**File:** `public/images/comics/weiqing-huoqubing/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 121 年，霍去病進軍河西。漢軍取得當地優勢，朝廷其後陸續置郡，商旅和使者有了沿途據點。
**Story beat (zh-CN):** 公元前 121 年，霍去病进军河西。汉军取得当地优势，朝廷其后陆续置郡，商旅和使者有了沿途据点。
**Story beat (en):** In 121 BCE Huo Qubing entered Hexi. Han gains there allowed commanderies later, giving merchants and envoys more reliable stops.

**Characters and references**

- 霍去病 — `huo-qubing.jpg` — young, lighter armour.
- Supporting: Hexi riders, varied faces. Do not reuse Wei Qing’s veteran face.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Huo Qubing.
- **Right:** Hexi corridor and pale desert sky.
- Faster, younger silhouette.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 4 — 分路深入漠北 / Separate advances north of the Gobi

**File:** `public/images/comics/weiqing-huoqubing/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 119 年，衛青、霍去病分路深入漠北。騎兵走得快，糧草和戰馬的消耗也隨遠征增加。
**Story beat (zh-CN):** 公元前 119 年，卫青、霍去病分路深入漠北。骑兵走得快，粮草和战马的消耗也随远征增加。
**Story beat (en):** In 119 BCE Wei Qing and Huo Qubing advanced separately north of the Gobi. Cavalry moved fast, while fodder, grain and horses grew more costly.

**Characters and references**

- 衛青 — `wei-qing.jpg`.
- 霍去病 — `huo-qubing.jpg`.
- Supporting: supply columns struggling behind cavalry, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Wei Qing’s column.
- **Right:** Huo Qubing’s younger column.
- Desert haze between them.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left for 衛青 and lower-right for 霍去病.

---

## Panel 5 — 封狼居胥與代價 / Langjuxu and the cost

**File:** `public/images/comics/weiqing-huoqubing/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 史書記霍去病封狼居胥。匈奴主力北移，漢朝也耗費大量戰馬和糧餉。戰功要與河西通道和遠征代價一起理解。
**Story beat (zh-CN):** 史书记霍去病封狼居胥。匈奴主力北移，汉朝也耗费大量战马和粮饷。战功要与河西通道和远征代价一起理解。
**Story beat (en):** The histories record Huo Qubing’s sacrifice at Mount Langjuxu. Xiongnu forces moved north, while Han spent heavily on horses and provisions.

**Characters and references**

- 霍去病 — `huo-qubing.jpg` — on a northern height.
- 衛青 may remain smaller with the other column, matching `wei-qing.jpg`.
- Supporting: tired horses and empty fodder carts, varied faces.

**Dialogue / overlay cue:** Narration only. Do not write 封狼居胥 on a stele.

**Scene and staging (left / centre / right)**

- **Left:** Huo Qubing at the mountain rite, no readable inscription.
- **Right:** spent horses and supply carts.
- Open northern sky.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left for 霍去病.
