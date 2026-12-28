# Comic panel regeneration spec — `chibi-red-cliffs`

赤壁火攻（公元 208 年） / Fire Attack at Red Cliffs (208 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-existing-14-portraits-spec.md`](../portraits/s1-existing-14-portraits-spec.md).

## Prerequisite

Regenerate and use the canonical portraits in `public/images/figures/<id>.jpg` (both the 36 from PR #12 and the 14 refreshed portraits) as visual character references so every figure looks identical to their Figures page portrait.

Required references for this strip:

- `public/images/figures/cao-cao.jpg` — same identity as in the Guandu strip, a few years older (early 50s), still distinct from 劉備 / 關羽 / 張飛. Role on the nameplates: 北方丞相 / Northern Chancellor.
- `public/images/figures/zhou-yu.jpg`
- `public/images/figures/huang-gai.jpg`

## Exact output paths and pixel dimensions

Keep the **existing** filenames, **including the `chibi/` subfolder**, and sizes already wired in `src/data/s1/comics.json`. Do **not** rename these files to `panel-01.jpg` and do **not** flatten them into `public/images/comics/`.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/chibi/chibi-01-chained-fleet.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |
| 2 | `public/images/comics/chibi/chibi-02-huanggai-plan.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |
| 3 | `public/images/comics/chibi/chibi-03-fire-ships-advance.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |
| 4 | `public/images/comics/chibi/chibi-04-blazing-yangtze.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |
| 5 | `public/images/comics/chibi/chibi-05-northern-retreat.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |

`comics.json` stores the site-relative paths `images/comics/chibi/chibi-0N-….jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the 36 portraits merged in PR #12.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered by the website’s trilingual HTML/SVG overlay.
- Letters, river maps, banners, and sail marks stay blank of writing. Drawn ships and shorelines on a map are fine; labels are not.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting character (sailors, rowers, soldiers) must look clearly different from main characters and vary from one another.

## GitHub handoff

Push regenerated panels and the verbatim prompt log `docs/art-prompts/comics/chibi-red-cliffs-prompts-log.md` to branch `art/s1-refresh-5-comics`. Never push to `main`.

Overlay coordinates below are percentages of panel width/height from `comics.json`. Keep faces and key action out of those zones.

---

## Panel 1 — 曹軍連船 / Chained Northern Fleet

**File:** `public/images/comics/chibi/chibi-01-chained-fleet.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 公元 208 年冬，曹操率北方大軍南下長江。  
**Narration (en):** Winter 208 CE: Cao Cao's northern fleet reaches the Yangtze.

**Characters and references**

- 曹操 — `cao-cao.jpg` — standing on the flagship prow, surveying the chained fleet.
- Supporting: northern sailors unused to the river, varied faces; none copy Cao Cao.

**Dialogue:** 曹操 (`cao-cao`): 「鐵鎖連船，士卒便不畏風浪！」

**Scene and staging (left / centre / right)**

- **Left / centre-left:** Cao Cao on the flagship prow. Nameplate on the left edge. The bubble sits centre with a **left** tail, so his head should sit left of that bubble.
- **Centre-right:** warships chained bow-to-stern on the Yangzi; Red Cliffs or river haze in the distance.
- Keep the upper-right as open river sky for narration. Do **not** draw a decorative panel border.

**Overlay safe zones**

- Narration: top-right (zh `x:48 y:3.2 w:48`; en `x:47 y:3.2 w:49`) — open sky and distant river; no faces in that band.
- Bubble (Cao Cao): centre (zh `x:49 y:23 w:18 tail:left`; en `x:52 y:28 w:34 tail:left`) — Cao Cao’s head should sit left of the bubble so the left tail reaches him; leave breathing room around his face.
- Nameplate: left edge (zh `x:2.2 y:62`; en `x:2.2 y:78`).

---

## Panel 2 — 黃蓋獻策 / Huang Gai's Plan

**File:** `public/images/comics/chibi/chibi-02-huanggai-plan.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 南岸大營，周瑜與老將黃蓋商議破敵之策。  
**Narration (en):** Southern camp: Zhou Yu and veteran general Huang Gai plan their counterstrike.

**Characters and references**

- 周瑜 — `zhou-yu.jpg` — left, handsome, poised, white-and-crimson Wu cloak, late 20s/30s.
- 黃蓋 — `huang-gai.jpg` — right, white-bearded veteran, scarred brow, battle-worn armour.
- Supporting: none required. If a Wu clerk appears, that face must differ from both leads.

**Dialogue**

- 黃蓋 (`huang-gai`): 「曹船相連，正好詐降火攻！」
- 周瑜 (`zhou-yu`): 「妙計！全賴老將軍！」

**Scene and staging (left / centre / right)**

- **Left:** Zhou Yu in the southern camp tent, leaning over a **blank** Yangzi map (ships and shoreline ink only). Nameplate on the left edge. His bubble tail is **left**, so his head sits left of the lower bubble.
- **Right:** Huang Gai, white beard and scarred brow, pointing at the map. Nameplate on the right edge. His bubble sits upper-centre with a **right** tail, so his head sits right of that bubble.
- The two men must not share age, beard, or cloak colour. Night river and camp fires may show through the tent opening.

**Overlay safe zones**

- Narration: top-left (zh `x:2 y:2.4 w:38`; en `x:2 y:2.4 w:30`) — open tent shadow at upper left; Zhou Yu’s face stays below it.
- Huang Gai bubble (first bubble): upper centre (zh `x:41.5 y:5.5 w:15 tail:right`; en `x:36 y:2.4 w:32 tail:right`) — keep the top-centre clear; Huang Gai’s head should sit right/below this bubble.
- Zhou Yu bubble (second bubble): mid-left/centre (zh `x:29.5 y:27 w:12 tail:left`; en `x:36 y:40 w:28 tail:left`) — Zhou Yu’s head should sit left of this bubble; do not cover either face.
- Nameplates: left for 周瑜 (zh `x:1.8 y:46`; en `x:2 y:62`); right for 黃蓋 (zh `x:90.2 y:44`; en `x:78 y:58`).

---

## Panel 3 — 乘風進襲 / Advancing on the Southeast Wind

**File:** `public/images/comics/chibi/chibi-03-fire-ships-advance.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 是夜東南風起，十艘裝滿乾柴油脂的先鋒船疾駛北岸。  
**Narration (en):** That night a southeast wind rises; ten reed-and-oil vanguard ships race north.

**Characters and references**

- 黃蓋 — `huang-gai.jpg` — at the prow of the lead ship, raising a torch; white beard, scarred brow, armour.
- Supporting: Wu sailors and rowers, varied faces; none copy Huang Gai.

**Dialogue:** 黃蓋 (`huang-gai`): 「風勢正好，全速逼近！準備點火！」

**Scene and staging (left / centre / right)**

- **Left / centre-left:** Huang Gai at the prow with a raised torch. Nameplate on the left edge. The bubble sits upper-centre with a **left** tail, so his head should sit left of that bubble.
- **Centre-right:** ten vanguard ships packed with dry reeds and oil, racing north under a southeast wind, **towing escape skiffs**.
- Keep the upper-left open for narration.

**Overlay safe zones**

- Narration: top-left (zh `x:2 y:2.4 w:42`; en `x:2 y:2.4 w:46`) — open night sky or sail shadow; Huang Gai’s face stays below and right of this box if needed, but must stay clear of the bubble.
- Bubble (Huang Gai): upper centre (zh `x:48 y:6 w:13 tail:left`; en `x:50 y:8 w:34 tail:left`) — leave the upper-centre clear; Huang Gai’s head should sit left of the bubble.
- Nameplate: left edge (zh `x:2 y:58`; en `x:2 y:70`).

---

## Panel 4 — 火燒連船 / The Fleet Ablaze

**File:** `public/images/comics/chibi/chibi-04-blazing-yangtze.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 火船撞入連船陣，烈焰順風延燒北岸營寨。  
**Narration (en):** Blazing ships slam into the locked fleet and ignite the northern camps.

**Characters and references**

- No named S1 figure on the nameplates. If 黃蓋 or 曹操 appear small in the fire, match their portraits.
- Supporting: Wu sailors in an escape skiff in the foreground, varied faces; Cao sailors on the chained ships, a different group.

**Dialogue:** 吳軍水兵 (`wu-sailors`): 「火勢已起，快登小艇撤離！」

**Scene and staging (left / centre / right)**

- **Foreground left / lower left:** Wu sailors rowing away in an escape skiff. The bubble sits on the left with a **bottom** tail, so the speaking sailors should sit below that bubble.
- **Centre-right:** fire ships slamming into the chained Cao fleet; flames spreading to the northern shore camps.
- Keep the upper-left as smoke and sky for narration, but leave the speaking sailors readable under the bubble.

**Overlay safe zones**

- Narration: top-left (zh `x:2 y:2.4 w:46`; en `x:2 y:2.4 w:48`) — open smoke and sky; keep faces below this band.
- Bubble (Wu sailors): mid-left (zh `x:3.5 y:38 w:13 tail:bottom`; en `x:3 y:50 w:30 tail:bottom`) — the speaking sailors’ heads should sit below this bubble so the bottom tail reaches them; do not put a face inside the bubble box.
- No nameplates on this panel.

---

## Panel 5 — 曹軍北撤 / Northern Retreat

**File:** `public/images/comics/chibi/chibi-05-northern-retreat.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 曹軍大敗北撤，孫劉穩守江南。  
**Narration (en):** Cao Cao retreats north; the Sun–Liu allies hold the south.

**Characters and references**

- 曹操 — `cao-cao.jpg` — same piercing face and dark beard, now exhausted, charcoal-crimson cloak smoke-stained, on horseback at dawn.
- Supporting: weary northern troops, varied faces; none copy Cao Cao.

**Dialogue:** 曹操 (`cao-cao`): 「撤軍北還……江南未可輕取。」

**Scene and staging (left / centre / right)**

- **Left / centre-left:** Cao Cao on horseback leading the retreat along a muddy north road. Nameplate on the left edge. The bubble sits centre with a **left** tail, so his head should sit left of that bubble.
- **Right / background:** smouldering wrecks on the river; intact Sun–Liu camps across the water.
- Keep the top-centre / top-right open for narration.

**Overlay safe zones**

- Narration: top-centre / top-right (zh `x:42 y:2.6 w:36`; en `x:48 y:2.6 w:36`) — open dawn sky; Cao Cao’s helmet stays out of this box.
- Bubble (Cao Cao): centre (zh `x:33 y:22 w:13 tail:left`; en `x:40 y:28 w:32 tail:left`) — Cao Cao’s head should sit left of the bubble so the left tail reaches him.
- Nameplate: left edge (zh `x:2 y:58`; en `x:2 y:72`).
