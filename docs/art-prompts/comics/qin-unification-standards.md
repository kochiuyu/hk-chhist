# Comic panel regeneration spec — `qin-unification-standards`

秦始皇書同文、統一度量衡（公元前 221 年） / Qin Shi Huang Unifies Script, Weights and Measures (221 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-existing-14-portraits-spec.md`](../portraits/s1-existing-14-portraits-spec.md).

## Prerequisite

Regenerate and use the canonical portraits in `public/images/figures/<id>.jpg` (both the 36 from PR #12 and the 14 refreshed portraits) as visual character references so every figure looks identical to their Figures page portrait.

Required references for this strip:

- `public/images/figures/qin-shi-huang.jpg` — in 221 BCE he is **age 38**, First Emperor, commanding imperial presence.
- `public/images/figures/li-si.jpg` — in 221 BCE he is **廷尉 / Commandant of Justice**, not yet shown as a later chancellor. Same sharp Legalist face as the portrait.

## Exact output paths and pixel dimensions

Keep the **existing** filenames and sizes already wired in `src/data/s1/comics.json`. Do **not** rename these files to `panel-01.jpg`.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/qin-01-chaotic-six-states.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |
| 2 | `public/images/comics/qin-02-xianyang-decree.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |
| 3 | `public/images/comics/qin-03-unified-script.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |
| 4 | `public/images/comics/qin-04-coins-and-measures.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |
| 5 | `public/images/comics/qin-05-imperial-highway.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |

`comics.json` stores the site-relative paths `images/comics/qin-0N-….jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the 36 portraits merged in PR #12.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered by the website’s trilingual HTML/SVG overlay.
- Coins may show a square hole and round rim, but **no coin legends**. Bamboo slips, measures, banners, shop signs, and gate plaques stay blank.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting character (merchants, scribes, founders, carters) must look clearly different from main characters and vary from one another.

## GitHub handoff

Push regenerated panels and the verbatim prompt log `docs/art-prompts/comics/qin-unification-standards-prompts-log.md` to branch `art/s1-refresh-5-comics`. Never push to `main`.

Overlay coordinates below are percentages of panel width/height from `comics.json`. Keep faces and key action out of those zones.

---

## Panel 1 — 六國舊市・標準不一 / Uneven Standards after Conquest

**File:** `public/images/comics/qin-01-chaotic-six-states.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 公元前221年，秦統一六國，但各地貨幣、量器和文字仍不相同。  
**Narration (en):** In 221 BCE Qin united the six states, but coins, measures, and scripts still differed from place to place.

**Characters and references**

- No named S1 figure. Five merchants only.
- Make the five merchants unmistakably different: vary age, build, beard, cap, and robe colour. None should resemble 秦始皇 or 李斯.

**Dialogue:** 商人 (`merchant`): 「這斗比我的大！這錢又怎麼算？」

**Scene and staging (left / centre / right)**

- A market table across the lower half holds mismatched spade coins, knife coins, shell coins, and wooden rules of unequal length — all unmarked.
- **Left to right:** five arguing merchants behind the table. Put the speaking merchant toward the **right**, pointing at a scoop or coins, so the bubble can sit at the lower-right and point up toward him.
- Open sky above the market roofs.

**Overlay safe zones**

- Narration: top-left (zh `x:2 y:1.6 w:52`; en `x:2 y:1.8 w:46`) — keep the upper-left as open sky; merchant heads stay below that band.
- Bubble (merchant): lower-right (zh `x:82.4 y:56.5 w:15 tail:top`; en `x:62 y:58 w:34 tail:top`) — the speaking merchant’s head should sit just above this bubble; leave the lower-right table edge readable but do not hide his face.

---

## Panel 2 — 咸陽議制・法度歸一 / Decree in Xianyang

**File:** `public/images/comics/qin-02-xianyang-decree.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 咸陽宮中，秦始皇與廷尉李斯議定統一制度。  
**Narration (en):** In Xianyang Palace, Qin Shi Huang and Li Si, the Commandant of Justice, settle on uniform standards.

**Characters and references**

- 秦始皇 — `qin-shi-huang.jpg`, age 38, imperial bead crown, black-and-crimson robes, holding a blank slip.
- 李斯 — `li-si.jpg`, Commandant of Justice, long white beard, black official cap, holding a blank scroll.

**Dialogue**

- 秦始皇 (`qin-shi-huang`): 「天下初定，法度、文字、車軌都要歸於一。」
- 李斯 (`li-si`): 「臣請以秦制為準，罷各地不合之制。」

**Scene and staging (left / centre / right)**

- **Left:** Qin Shi Huang standing at a document table, slip in hand. His bubble tail points toward him from the centre.
- **Right:** Li Si holding a scroll. His bubble sits near him.
- Table in the lower centre with blank slips and a blank rolled scroll. Palace pillars and braziers at the sides; keep the top of the hall open.

**Overlay safe zones**

- Narration: top-left in Chinese (zh `x:1.6 y:1.2 w:36`); top-centre in English (en `x:18 y:1.2 w:64`) — leave the top band as open palace architecture; both faces stay below it.
- Chinese bubbles: emperor `x:43.2 y:16.5 w:14 tail:left`; Li Si `x:84.2 y:6.5 w:13 tail:left`. English bubbles sit lower: emperor `x:3 y:55 w:46 tail:top`; Li Si `x:51 y:55 w:46 tail:top`. Keep both faces in the upper-middle of the figures, clear of the English lower bubbles and of the Chinese upper bubbles.
- Nameplates: left for 秦始皇 (zh `x:1.6 y:62`; en `x:1.6 y:84`); right for 李斯 (zh `x:91.2 y:58`; en `x:72 y:84`).

---

## Panel 3 — 書同文字・小篆為準 / One Script in Small Seal

**File:** `public/images/comics/qin-03-unified-script.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 李斯奏請統一文字，以大篆為基礎整理成小篆，廢去與秦文不合的寫法。  
**Narration (en):** Li Si proposed one script: small seal script, adapted from the older large seal script, replacing forms that did not match Qin writing.

**Characters and references**

- 李斯 — `li-si.jpg` — standing at left, instructing.
- Supporting: four scribes of different ages and faces, copying onto **blank** bamboo slips of matching length. No readable characters on the slips.

**Dialogue:** 李斯 (`li-si`): 「簡牘長短一致，字形也要一致。」

**Scene and staging (left / centre / right)**

- **Left:** Li Si standing, one hand raised in instruction. His nameplate sits on the left edge; his bubble tail points left toward him.
- **Centre-right:** four scribes at a long table, slips blank and equal in length.
- Lattice window light on the right; keep the upper-right as quiet interior.

**Overlay safe zones**

- Narration: top-centre / top-right (zh `x:42 y:1.4 w:42`; en `x:36 y:1.2 w:50`) — open upper wall or window light; Li Si’s cap and the scribes’ heads stay below it.
- Bubble (Li Si): mid-left (zh `x:33.2 y:24 w:13 tail:left`; en `x:34 y:35 w:32 tail:left`) — Li Si’s face should sit left of the bubble so the left tail reaches him; do not cover his eyes.
- Nameplate: left edge (zh `x:1.6 y:58`; en `x:1.6 y:74`).

---

## Panel 4 — 權量與半兩錢 / Weights, Measures and Banliang

**File:** `public/images/comics/qin-04-coins-and-measures.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 秦統一度量衡；貨幣分為二等，黃金為上幣，銅錢「半兩」圓形方孔，為下幣。  
**Narration (en):** Qin standardized weights and measures. Currency had two grades: gold as the higher, and round copper Banliang coins with square holes as the lower.

**Characters and references**

- 李斯 — `li-si.jpg` — inspecting the table.
- Supporting: foundry workers of varied age and build; none should look like Li Si.

**Dialogue:** 李斯 (`li-si`): 「權、量、錢，都照同一標準鑄造。」

**Scene and staging (left / centre / right)**

- **Left / centre-left:** bronze weights, a balance scale, and foundry workers.
- **Centre-right:** Li Si holding a blank slip, looking down at unmarked round coins with square holes and square bronze measures.
- Furnace glow in the background. Coins show shape only, never legends.

**Overlay safe zones**

- Narration: nearly full-width top band (zh `x:6 y:1.0 w:88`; en `x:8 y:1.0 w:84`) — keep the entire top strip as open foundry shadow or wall; every face stays below it.
- Bubble (Li Si): Chinese mid-centre `x:46.8 y:17.2 w:13 tail:right`; English lower-centre `x:48 y:54 w:34 tail:top`. Place Li Si’s head so the Chinese right-pointing tail and the English top-pointing tail can reach him without covering his face.
- Nameplate: Chinese `x:62.5 y:62`; English `x:56 y:87` — leave a quiet lower-right or mid-right margin beside Li Si.

---

## Panel 5 — 車同軌・馳道通衢 / One Gauge on the Imperial Road

**File:** `public/images/comics/qin-05-imperial-highway.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 《史記》記：「一法度衡石丈尺。車同軌。書同文字。」  
**Narration (en):** The Records of the Grand Historian: “He unified the laws and the measures of weight and length; carts had axles of one gauge; writing used one script.”

**Characters and references**

- No named S1 figure required. Distant carters may appear small; vary them if faces are readable.
- No 秦始皇 close-up unless he stays tiny and still matches `qin-shi-huang.jpg`.

**Dialogue:** none.

**Scene and staging (left / centre / right)**

- Sunset imperial highway running toward a Qin pass gate.
- Carts share one wheel gauge; parallel ruts are the point of the picture.
- Gate flag and any roadside marker stay blank. Open sky fills the top.

**Overlay safe zones**

- Narration: top-left (zh `x:2 y:1.8 w:62`; en `x:2 y:1.8 w:52`) — keep the upper-left sky empty of carts, flags, or faces.
- No nameplates and no speech bubbles.
