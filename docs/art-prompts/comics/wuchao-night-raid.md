# Comic panel regeneration spec — `wuchao-night-raid`

官渡之戰：夜襲烏巢（公元 200 年） / Battle of Guandu: Night Raid on Wuchao (200 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-existing-14-portraits-spec.md`](../portraits/s1-existing-14-portraits-spec.md).

## Prerequisite

Regenerate and use the canonical portraits in `public/images/figures/<id>.jpg` (both the 36 from PR #12 and the 14 refreshed portraits) as visual character references so every figure looks identical to their Figures page portrait.

Required references for this strip:

- `public/images/figures/cao-cao.jpg` — shrewd piercing eyes, sculpted dark beard, charcoal-crimson kit; distinct from 劉備 / 關羽 / 張飛. Role on the nameplates: 漢司空 / Minister of Works.
- `public/images/figures/xu-you.jpg`
- `public/images/figures/yuan-shao.jpg`

## Exact output paths and pixel dimensions

Keep the **existing** filenames and sizes already wired in `src/data/s1/comics.json`. Do **not** rename these files to `panel-01.jpg`.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/wuchao-01-guandu-standoff.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |
| 2 | `public/images/comics/wuchao-02-xuyou-defects.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |
| 3 | `public/images/comics/wuchao-03-disguised-march.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |
| 4 | `public/images/comics/wuchao-04-wuchao-ablaze.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |
| 5 | `public/images/comics/wuchao-05-yuanshao-collapse.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |

`comics.json` stores the site-relative paths `images/comics/wuchao-0N-….jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the 36 portraits merged in PR #12.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered by the website’s trilingual HTML/SVG overlay.
- Maps, banners, flags, and camp plaques stay blank of writing. Yuan banners used as disguise must still carry no characters.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting character (soldiers, scouts, officers, remaining riders) must look clearly different from main characters and vary from one another. Cao Cao’s raiders and Yuan Shao’s troops must not share the same generic face.

## GitHub handoff

Push regenerated panels and the verbatim prompt log `docs/art-prompts/comics/wuchao-night-raid-prompts-log.md` to branch `art/s1-refresh-5-comics`. Never push to `main`.

Overlay coordinates below are percentages of panel width/height from `comics.json`. Keep faces and key action out of those zones.

---

## Panel 1 — 官渡對峙・糧草告急 / Standoff at Guandu

**File:** `public/images/comics/wuchao-01-guandu-standoff.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 建安五年（公元200年）冬十月，曹操與袁紹在官渡相持連月，曹軍兵少糧盡。  
**Narration (en):** Winter, 200 CE: after months at Guandu, Cao Cao's smaller army is nearly out of grain.

**Characters and references**

- 曹操 — `cao-cao.jpg` — only named figure on this panel. Hands on grain sacks in the Guandu earthworks.
- Supporting: Cao officers behind him, varied faces; Yuan Shao’s host only as distant banners and silhouettes across the trenches. If Yuan Shao’s face is readable, match `yuan-shao.jpg`.

**Dialogue:** 曹操 (`cao-cao`): 「再過十五日，我替你們破袁紹！」

**Scene and staging (left / centre / right)**

- **Left / centre:** Cao Cao in the earthworks, crimson cloak, hands on grain sacks. His nameplate sits on the left edge. The bubble is upper-right with a **left** tail, so his head should sit left of that bubble, roughly centre-left to centre.
- **Right / background:** trenches and blank Yuan banners on the far ridge. Keep the upper-right sky open enough for the bubble, but do not put Cao Cao’s face in that zone.

**Overlay safe zones**

- Narration: top-left (zh `x:2 y:1.8 w:20`; en `x:2 y:2.2 w:28`) — open sky or empty earthwork at the upper left; keep Cao Cao’s face below and right of this box.
- Bubble (Cao Cao): upper-right (zh `x:70 y:5.5 w:16 tail:left`; en `x:60 y:7 w:36 tail:left`) — leave the upper-right clear; Cao Cao’s head should sit left of the bubble so the left tail reaches him.
- Nameplate: left edge (zh `x:2.2 y:58`; en `x:2.2 y:70`).

---

## Panel 2 — 許攸夜奔・獻計烏巢 / Xu You Defects

**File:** `public/images/comics/wuchao-02-xuyou-defects.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 袁紹謀臣許攸夜投曹操；《曹瞞傳》載曹操聞訊跣足出迎。  
**Narration (en):** Yuan Shao's adviser Xu You defects by night; Cao Man zhuan says Cao Cao ran out barefoot to greet him.

**Characters and references**

- 曹操 — `cao-cao.jpg` — left, opening his hands in welcome. Bare feet are acceptable for this famous night greeting, but the face, beard, and piercing eyes must still match the portrait.
- 許攸 — `xu-you.jpg` — right, holding a **blank** map, lean calculating face, dark scholar robes.
- Supporting: a torch-bearer or night guard if needed, face unlike either lead.

**Dialogue**

- 許攸 (`xu-you`): 「袁軍輜重屯在烏巢，守備不嚴，燒其糧草，三日自敗！」
- 曹操 (`cao-cao`): 「子遠遠來，吾事濟矣！」

**Scene and staging (left / centre / right)**

- **Left:** Cao Cao, nameplate on the left edge. His bubble tail is **left**, so his head sits left of the lower-centre bubble.
- **Right:** Xu You with the blank map, nameplate on the right edge. His bubble sits upper-centre with a **right** tail, so his head sits right of that bubble.
- Torchlight outside the tent. Map stays unlabelled.

**Overlay safe zones**

- Narration: top-left (zh `x:2 y:1.6 w:36`; en `x:2 y:1.8 w:30`) — open tent shadow at upper left; Cao Cao’s face stays below it.
- Xu You bubble (first bubble): upper centre (zh `x:51.2 y:1.6 w:13 tail:right`; en `x:36 y:2.2 w:36 tail:right`) — keep the top-centre clear; Xu You’s head should sit right/below this bubble.
- Cao Cao bubble (second bubble): mid-centre (zh `x:37.5 y:52 w:12 tail:left`; en `x:28 y:46 w:28 tail:left`) — Cao Cao’s head should sit left of this bubble; do not cover either face.
- Nameplates: left for 曹操 (zh `x:1.8 y:52`; en `x:1.6 y:78`); right for 許攸 (zh `x:90.4 y:48`; en `x:80 y:64`).

---

## Panel 3 — 銜枚疾走・偽裝奇襲 / Silent Night March

**File:** `public/images/comics/wuchao-03-disguised-march.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 曹操率步騎五千夜赴烏巢；《曹瞞傳》載其假借袁軍旗幟，銜枚縛馬口，人抱束薪。  
**Narration (en):** Cao Cao leads 5,000 troops by night—carrying Yuan banners, gagged horses, and bundles of firewood (Cao Man zhuan).

**Characters and references**

- 曹操 — `cao-cao.jpg` — leading the night column.
- Supporting: cavalry and infantry of varied faces; horses of mixed colour. Soldiers carry firewood bundles. Blank Yuan banners in the column. None copy Cao Cao’s face.

**Dialogue:** none.

**Scene and staging (left / centre / right)**

- **Left / centre:** Cao Cao at the head of the column under a full moon. Nameplate on the left edge.
- **Centre-right:** troops with firewood, gagged horses, blank Yuan banners stretching into the dark.
- Keep the upper-right as moonlit night sky for narration.

**Overlay safe zones**

- Narration: top-right (zh `x:52 y:2.2 w:45`; en `x:50 y:2.2 w:47`) — open night sky; no faces or banner poles in that band.
- Nameplate: left edge (zh `x:2 y:56`; en `x:2 y:70`).
- No speech bubbles on this panel.

---

## Panel 4 — 火燒烏巢・糧屯沖天 / Wuchao Ablaze

**File:** `public/images/comics/wuchao-04-wuchao-ablaze.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 曹軍圍攻烏巢，大舉放火，盡燒袁軍糧穀，大破守將淳于瓊。  
**Narration (en):** Reaching Wuchao, Cao Cao's raiders surround the depot, burn the grain stores, and defeat Chunyu Qiong.

**Characters and references**

- No nameplates on this panel. If 曹操 appears, match `cao-cao.jpg` and keep him smaller than the fire.
- Supporting: Cao raiders and Yuan guards as two clearly different groups. 淳于瓊 may appear as a distinct Yuan commander, not a copy of Yuan Shao or Cao Cao.

**Dialogue:** none.

**Scene and staging (left / centre / right)**

- Grain depot in flames at centre.
- Cao raiders attacking the camp perimeter; soldiers fighting in the foreground.
- Keep the upper-left as smoke-lit sky for narration. No panel border.

**Overlay safe zones**

- Narration: top-left (zh `x:2 y:2.2 w:40`; en `x:2 y:2.2 w:42`) — open smoke and sky at upper left; keep fighting faces below this band.
- No nameplates and no speech bubbles.

---

## Panel 5 — 袁軍潰敗・渡河北走 / Yuan Shao's Collapse

**File:** `public/images/comics/wuchao-05-yuanshao-collapse.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 袁將張郃、高覽來降，袁軍大潰；袁紹與子袁譚棄軍渡河北走。  
**Narration (en):** Yuan generals Zhang He and Gao Lan defect; Yuan Shao's army collapses and he flees across the Yellow River with his son Yuan Tan.

**Characters and references**

- 袁紹 — `yuan-shao.jpg` — same proud face, now shaken, ornate helmet, pale cloak, riding the riverbank.
- 袁譚 — younger companion rider, clearly not Yuan Shao and not Cao Cao.
- Supporting: remaining troops, varied faces; burning camps behind.

**Dialogue:** none.

**Scene and staging (left / centre / right)**

- **Left / centre:** Yuan Shao on horseback along the riverbank. Nameplate on the left edge, so keep his figure readable on the left half.
- **Right / background:** burning camps, remaining riders, river crossing.
- Keep the upper-left open for narration.

**Overlay safe zones**

- Narration: top-left (zh `x:2 y:1.6 w:28`; en `x:2 y:1.6 w:30`) — open sky; Yuan Shao’s helmet stays below this box.
- Nameplate: left edge (zh `x:2.2 y:62`; en `x:2.2 y:72`).
- No speech bubbles on this panel.
