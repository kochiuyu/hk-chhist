# Comic panel regeneration spec — `jingke-assassination`

荊軻刺秦（公元前 227 年） / Jing Ke Assassinates the King of Qin (227 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-existing-14-portraits-spec.md`](../portraits/s1-existing-14-portraits-spec.md).

## Prerequisite

Regenerate and use the canonical portraits in `public/images/figures/<id>.jpg` (both the 36 from PR #12 and the 14 refreshed portraits) as visual character references so every figure looks identical to their Figures page portrait.

Required references for this strip:

- `public/images/figures/jing-ke.jpg`
- `public/images/figures/yan-taizi-dan.jpg`
- `public/images/figures/qin-wu-yang.jpg`
- `public/images/figures/gao-jian-li.jpg`
- `public/images/figures/qin-shi-huang.jpg` — in this comic he is still **秦王政, age 32 in 227 BCE**: same canonical face, slightly younger than the post-221 BCE Figures-page imperial look.

## Exact output paths and pixel dimensions

Keep the **existing** filenames and sizes already wired in `src/data/s1/comics.json`. Do **not** rename these files to `panel-01.jpg`.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/jingke-01-yishui-farewell.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |
| 2 | `public/images/comics/jingke-02-palace-entry.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |
| 3 | `public/images/comics/jingke-03-map-unrolled.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |
| 4 | `public/images/comics/jingke-04-around-pillar.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |
| 5 | `public/images/comics/jingke-05-failed-assassination.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |

`comics.json` stores the site-relative paths `images/comics/jingke-0N-….jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the 36 portraits merged in PR #12.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered by the website’s trilingual HTML/SVG overlay.
- Maps, slips, banners, seals, and palace plaques stay blank of writing.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting character (soldiers, courtiers, guests, guards) must look clearly different from main characters and vary from one another.

## GitHub handoff

Push regenerated panels and the verbatim prompt log `docs/art-prompts/comics/jingke-assassination-prompts-log.md` to branch `art/s1-refresh-5-comics`. Never push to `main`.

Overlay coordinates below are percentages of panel width/height from `comics.json` (`x`, `y`, `w`, `tail`). Keep faces and key action out of those zones; leave open sky, wall, floor, or water as breathing room.

---

## Panel 1 — 易水送別 / Farewell at the Yi River

**File:** `public/images/comics/jingke-01-yishui-farewell.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 公元前227年，易水之上。太子及賓客知其事者，皆白衣冠以送之。高漸離擊筑。  
**Narration (en):** 227 BCE, Yi River. All wore white. Gao Jianli played the zhu.

**Characters and references**

- 燕太子丹 — `yan-taizi-dan.jpg` — white mourning cap and robes, late 20s, clean-shaven.
- 高漸離 — `gao-jian-li.jpg` — white mourning dress, *zhu* and striking rod; match the portrait’s intense musician face.
- 荊軻 — `jing-ke.jpg` — dark cloak, warrior topknot, late 30s.
- Supporting: several Yan guests in white, visually varied ages and faces; a carriage driver who is not Jing Ke.

**Dialogue:** 荊軻 (`jing-ke`): 「風蕭蕭兮易水寒，壯士一去兮不復還！」

**Scene and staging (left / centre / right)**

- **Left:** Crown Prince Dan standing in white, slightly behind the musician.
- **Centre-left / lower left:** Gao Jianli kneeling or seated, striking the *zhu*.
- **Right:** Jing Ke in the dark cloak, walking toward a carriage at the far right, singing. His head sits mid-right so the bubble tail can reach him.
- Guests in white fill the middle distance; keep them smaller and clearly not the three named figures.

**Overlay safe zones**

- Narration: top-left (zh `x:2 y:1.4 w:44`; en `x:2 y:1.4 w:42`) — keep open sky or pale river haze there; do not put Dan’s or Gao’s faces in the top-left corner.
- Bubble (Jing Ke): upper centre-right (zh `x:50.5 y:2.2 w:15.5 tail:right`; en `x:46.4 y:1.5 w:20 tail:right`) — Jing Ke’s head should sit below/right of this bubble.
- Nameplates: left edge for Dan (zh `x:1.6 y:40`; en `x:1.6 y:38`) and Gao (zh `x:1.6 y:70`; en `x:1.6 y:84`); right edge for Jing Ke (zh `x:90.4 y:46`; en `x:80 y:68`). Leave a quiet left margin beside Dan/Gao and a quiet right margin beside Jing Ke.

---

## Panel 2 — 獻圖進宮 / Entering the Palace with the Map

**File:** `public/images/comics/jingke-02-palace-entry.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 咸陽宮。荊軻奉樊於期頭函，秦舞陽奉地圖匣。至陛，秦舞陽色變振恐。  
**Narration (en):** Xianyang Palace. Jing Ke brought Fan Yuqi’s head; Qin Wuyang brought the map. At the steps Qin Wuyang turned pale.

**Characters and references**

- 秦舞陽 — `qin-wu-yang.jpg` — young, pale, frightened, holding the blank map case.
- 荊軻 — `jing-ke.jpg` — dark cloak, carrying a closed lacquered box (no writing on the lid).
- Supporting: Qin guards and courtiers on the palace steps, varied faces, none matching Jing Ke or Qin Wuyang. 秦王政 may appear only as a distant throne silhouette; if his face is readable, use `qin-shi-huang.jpg` aged 32.

**Dialogue:** 荊軻 (`jing-ke`): 「北蕃蠻夷之鄙人，未嘗見天子，故振慴。」

**Scene and staging (left / centre / right)**

- **Left / centre-left:** Qin Wuyang on the steps, map case in both hands, face pale.
- **Centre / right-of-centre:** Jing Ke a step ahead, looking back with a controlled half-smile, lacquered box in hand. Place his head so a left-pointing bubble tail can reach him.
- Guards and pillars occupy the sides; keep the top of the stair and palace doorway as open dark architecture.

**Overlay safe zones**

- Narration: top-left (zh `x:2 y:1.3 w:48`; en `x:2 y:1.3 w:46`) — open palace shadow or sky above the left steps; keep Wuyang’s and Jing Ke’s faces below this band.
- Bubble (Jing Ke): top-right (zh `x:70.2 y:2.4 w:15.5 tail:left`; en `x:76.2 y:1.4 w:22 tail:left`) — leave the upper-right clear; Jing Ke’s head should sit left/below the bubble.
- Nameplates: left for Qin Wuyang (zh `x:1.6 y:58`; en `x:1.6 y:78`); right for Jing Ke (zh `x:90.6 y:42`; en `x:78 y:62`). Keep a quiet left margin by Wuyang and a quiet right margin by Jing Ke.

---

## Panel 3 — 圖窮匕見 / The Dagger Appears

**File:** `public/images/comics/jingke-03-map-unrolled.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 秦王發圖，圖窮而匕首見。荊軻左手把秦王之袖，右手持匕首。袖絕，秦王驚起。  
**Narration (en):** The map ran out. The dagger showed.

**Characters and references**

- 荊軻 — `jing-ke.jpg` — left hand seizing the king’s sleeve, right hand on the dagger.
- 秦始皇 / 秦王政 — `qin-shi-huang.jpg`, **age 32**, shocked, recoiling; king’s robes and cap, not a later frail look.
- Supporting: unarmed Qin courtiers behind, varied ages; no weapons in their hands.

**Dialogue:** none.

**Scene and staging (left / centre / right)**

- **Left:** Jing Ke lunging across a low table, unrolled **blank** map (landscape ink only, no labels) with the dagger visible at the map’s end.
- **Right:** 秦王政 recoiling, torn sleeve, alarmed face.
- Courtiers stand in the rear centre, smaller, clearly not the two leads.

**Overlay safe zones**

- Narration: top-centre (zh `x:43 y:1.0 w:30`; en `x:43 y:0.8 w:28`) — keep the top-centre as open hall shadow or empty wall; do not put either face in that band.
- Nameplates: left for Jing Ke (zh `x:1.6 y:42`; en `x:1.6 y:56`); right for 秦始皇 (zh `x:90.8 y:38`; en `x:76 y:86`). Leave quiet left and right edges beside each lead.
- No speech bubbles on this panel.

---

## Panel 4 — 繞柱而走 / Circling the Pillar

**File:** `public/images/comics/jingke-04-around-pillar.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 秦法：群臣侍殿上者不得持尺寸之兵。秦王環柱而走，劍長，操其室，未能立拔。  
**Narration (en):** Hall weapons were barred. The king could not draw.

**Characters and references**

- 荊軻 — `jing-ke.jpg` — dagger in hand, circling.
- 秦始皇 / 秦王政 — `qin-shi-huang.jpg`, **age 32**, gripping a long sword still in its scabbard.
- Supporting: unarmed courtiers shouting, hands raised, varied faces.

**Dialogue:** 群臣 (`courtiers`): 「王負劍！」

**Scene and staging (left / centre / right)**

- **Left:** Jing Ke lunging around the pillar with the dagger.
- **Centre:** a thick palace pillar; leave the upper centre relatively open so the courtiers’ bubble can sit above the action.
- **Right:** 秦王政 circling the other side of the pillar, both hands on the sheathed sword.
- Courtiers cluster behind and to the sides, never copying either lead’s face.

**Overlay safe zones**

- Narration: top-left (zh `x:2 y:1.2 w:30`; en `x:2 y:1.2 w:34`) — open upper-left wall or pillar shadow; keep Jing Ke’s face below it.
- Bubble (courtiers): top-centre / top-right (zh `x:63.8 y:1.4 w:10.5 tail:bottom`; en `x:52.4 y:1.2 w:21.5 tail:bottom`) — leave the upper middle clear; the tail points down toward the shouting courtiers, not through a lead’s eyes.
- Nameplates: left for Jing Ke (zh `x:1.6 y:58`; en `x:1.6 y:76`); right for 秦始皇 (zh `x:90.6 y:52`; en `x:70 y:80`).

---

## Panel 5 — 行刺失敗 / The Attack Fails

**File:** `public/images/comics/jingke-05-failed-assassination.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 秦王拔劍擊荊軻，斷其左股。荊軻引匕首擿秦王，不中，中桐柱。荊軻被創，倚柱而笑。  
**Narration (en):** The king drew his sword and cut Jing Ke’s left thigh. The thrown dagger hit the pillar. Jing Ke leaned there and laughed.

**Characters and references**

- 荊軻 — `jing-ke.jpg` — wounded, seated or slumped against the pillar, laughing; match the same face.
- 秦始皇 / 秦王政 — `qin-shi-huang.jpg`, **age 32**, sword now drawn, advancing.
- Supporting: halberd guards rushing the steps, varied faces; keep gore restrained and classroom-safe (torn cloth, a wounded stance; no graphic dismemberment).

**Dialogue:** 荊軻 (`jing-ke`): 「事所以不成者，以欲生劫之，必得約契以報太子也。」

**Scene and staging (left / centre / right)**

- **Left:** Jing Ke against the pillar; the thrown dagger stuck in the pillar, no writing on the blade or pillar.
- **Centre:** open floor between the two men so the bubble can sit above Jing Ke’s shoulder.
- **Right:** 秦王政 with the drawn sword; guards on the rear-right steps.

**Overlay safe zones**

- Narration: top-centre (zh `x:22 y:1.2 w:56`; en `x:22 y:1.2 w:56`) — keep the top band as open hall architecture; both faces stay below it.
- Bubble (Jing Ke): mid-upper centre (zh `x:50.5 y:14.8 w:15.5 tail:left`; en `x:51.5 y:20 w:22 tail:left`) — Jing Ke’s head should sit left of this bubble so the left tail reaches him; leave breathing room above his shoulder.
- Nameplates: left for Jing Ke (zh `x:1.6 y:48`; en `x:1.6 y:72`); right for 秦始皇 (zh `x:90.4 y:42`; en `x:72 y:64`).
