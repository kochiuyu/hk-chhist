# Comic panel regeneration spec — `lingqu-lingnan`

開鑿靈渠、平定嶺南（前 214 年） / Digging the Lingqu Canal and Pacifying Lingnan (214 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-existing-14-portraits-spec.md`](../portraits/s1-existing-14-portraits-spec.md).

## Prerequisite

Regenerate and use the canonical portraits in `public/images/figures/<id>.jpg` (both the 36 from PR #12 and the 14 refreshed portraits) as visual character references so every figure looks identical to their Figures page portrait.

Required references for this strip:

- `public/images/figures/qin-shi-huang.jpg` — in 214 BCE he is **age 45**, still the same canonical First Emperor face.
- `public/images/figures/shi-lu.jpg`
- `public/images/figures/ren-xiao.jpg`
- `public/images/figures/zhao-tuo.jpg` — still a Qin officer / Longchuan magistrate, crimson headband and cape, clearly younger than Ren Xiao.

## Exact output paths and pixel dimensions

Keep the **existing** filenames and sizes already wired in `src/data/s1/comics.json`. Do **not** rename these files to `panel-01.jpg`.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/lingqu-01-imperial-order.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |
| 2 | `public/images/comics/lingqu-02-building-weir.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |
| 3 | `public/images/comics/lingqu-03-grain-barges.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |
| 4 | `public/images/comics/lingqu-04-pacifying-lingnan.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |
| 5 | `public/images/comics/lingqu-05-hongkong-territory.jpg` | 1152×864 px, 4:3 JPG, quality ~90 |

`comics.json` stores the site-relative paths `images/comics/lingqu-0N-….jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the 36 portraits merged in PR #12.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered by the website’s trilingual HTML/SVG overlay.
- River maps, bamboo slips, banners, and flags stay blank of writing and emblems with letters.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting character (attendants, masons, boatmen, soldiers, Yue fishers, settlers) must look clearly different from main characters and vary from one another.

## GitHub handoff

Push regenerated panels and the verbatim prompt log `docs/art-prompts/comics/lingqu-lingnan-prompts-log.md` to branch `art/s1-refresh-5-comics`. Never push to `main`.

Overlay coordinates below are percentages of panel width/height from `comics.json`. Keep faces and key action out of those zones.

---

## Panel 1 — 奉詔鑿渠 / An Order to Cut the Canal

**File:** `public/images/comics/lingqu-01-imperial-order.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 南征五嶺運糧難，命監祿鑿渠通湘灕。  
**Narration (en):** Grain ran short across the Five Ridges. Cut a canal from the Xiang to the Li.

**Characters and references**

- 秦始皇 — `qin-shi-huang.jpg`, age 45, pointing at the map.
- 史祿 — `shi-lu.jpg`, holding a blank bamboo scroll and measuring cord.
- Supporting: three palace attendants behind, varied faces, none matching the two leads.

**Dialogue**

- 秦始皇 (`qin-shi-huang`): 「南征糧道不通，着鑿靈渠。」
- 史祿 (`shi-lu`): 「臣領命，即鑿渠通糧。」

**Scene and staging (left / centre / right)**

- **Left:** Qin Shi Huang leaning over a table, finger on a **blank** river map (ink landscape only, no labels).
- **Right:** Shi Lu standing with scroll and cord, receiving the order.
- Attendants in the rear centre. Keep the map free of characters.

**Overlay safe zones**

- Narration: top-centre (zh `x:28.5 y:1.2 w:30`; en `x:18 y:1.2 w:38`) — open upper hall; both faces stay below it.
- Emperor bubble: mid-left (zh `x:15.2 y:40.2 w:13 tail:top`; en `x:1.6 y:42 w:16 tail:top`) — leave space above the emperor’s pointing hand; do not cover his face.
- Shi Lu bubble: top-right (zh `x:61.2 y:2.2 w:12 tail:right`; en `x:57.4 y:6.2 w:16 tail:right`) — Shi Lu’s head should sit left/below this bubble.
- Nameplates: left for 秦始皇 (zh `x:1.4 y:62`; en `x:1.2 y:56`); right for 史祿 (zh `x:91.4 y:58`; en `x:80.5 y:80`).

---

## Panel 2 — 分水建渠 / Dividing the River

**File:** `public/images/comics/lingqu-02-building-weir.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 史祿在興安築分水堰，後世稱為鏵嘴與大小天平。南渠入漓江，北渠仍通湘江，長江與珠江水系因而相通。  
**Narration (en):** Shi Lu built the Xing’an weir, later called the Ploughshare and Balances, and joined the Yangzi and Pearl River systems.

**Characters and references**

- 史祿 — `shi-lu.jpg` — surveying pole, official cap, teal-grey field robes.
- Supporting: Qin labourers and masons of varied age, dress, and face; none look like Shi Lu.

**Dialogue:** 史祿 (`shi-lu`): 「分水入漓，糧道可通。」

**Scene and staging (left / centre / right)**

- **Left:** Shi Lu on the stone bank, pole in hand, watching the works.
- **Centre-right:** masons building a V-shaped / ploughshare stone weir in the river, karst hills behind.
- Keep the upper-right sky and hills open for narration.

**Overlay safe zones**

- Narration: top-right (zh `x:38 y:1.2 w:58`; en `x:42 y:1.2 w:54`) — open sky and distant peaks; no faces in that band.
- Bubble (Shi Lu): upper-centre (zh `x:40.5 y:16 w:13 tail:left`; en `x:34.8 y:28.5 w:18 tail:left`) — Shi Lu’s head should sit left of the bubble.
- Nameplate: left edge (zh `x:1.4 y:62`; en `x:1.6 y:84`).

---

## Panel 3 — 漕糧南運 / Grain Moving South

**File:** `public/images/comics/lingqu-03-grain-barges.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 糧船經靈渠南下，秦軍補給得以接續，運糧瓶頸因而紓解。  
**Narration (en):** Grain barges now moved south through the Lingqu, easing the army’s supply bottleneck.

**Characters and references**

- 史祿 — `shi-lu.jpg` — standing on the canal bank.
- Supporting: boatmen poling grain barges, varied faces, straw hats or bare heads mixed; none match Shi Lu.

**Dialogue:** 史祿 (`shi-lu`): 「糧船過渠，南運可繼。」

**Scene and staging (left / centre / right)**

- **Left:** Shi Lu on the stone canal wall, looking toward the boats. His bubble sits to his right and points left at him.
- **Centre-right:** grain barges with stacked sacks moving through the Lingqu, boatmen poling.
- Karst peaks and mist in the distance; keep the upper-right open.

**Overlay safe zones**

- Narration: top-right (zh `x:40 y:1.2 w:56`; en `x:48 y:1.2 w:48`) — open sky and peaks.
- Bubble (Shi Lu): mid-left (zh `x:21.4 y:39.2 w:13 tail:left`; en `x:8.4 y:32 w:16 tail:left`) — leave Shi Lu’s face clear; the tail points left toward him.
- Nameplate: left edge (zh `x:1.4 y:62`; en `x:1.6 y:84`).

---

## Panel 4 — 平定嶺南・設三郡 / Lingnan Pacified, Three Commanderies

**File:** `public/images/comics/lingqu-04-pacifying-lingnan.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 公元前214年，秦平嶺南，置桂林、象郡、南海。《史記》記南海尉任囂、龍川令趙佗。  
**Narration (en):** In 214 BCE Qin pacified Lingnan and set up Guilin, Xiang and Nanhai. The Records name Ren Xiao as Nanhai commandant and Zhao Tuo as magistrate of Longchuan.

**Characters and references**

- 任囂 — `ren-xiao.jpg` — older, grey-streaked beard, bronze helmet, heavy armour.
- 趙佗 — `zhao-tuo.jpg` — younger, crimson headband, crimson cape, clean-shaven or light stubble.
- Supporting: Qin banner-bearers, varied faces; banners blank.

**Dialogue**

- 任囂 (`ren-xiao`): 「三郡既設，當安嶺南。」
- 趙佗 (`zhao-tuo`): 「龍川雖遠，仍守南疆。」

**Scene and staging (left / centre / right)**

- **Left:** Ren Xiao in helmet and armour, overlooking the valley.
- **Right:** Zhao Tuo in the crimson headband, clearly a different man.
- Rear: Qin soldiers with blank black-and-crimson banners, Lingnan river valley beyond.
- The two leads must not share age, beard, helmet, or cape colour.

**Overlay safe zones**

- Narration: nearly full-width top band (zh `x:16 y:1.0 w:68`; en `x:14 y:1.0 w:72`) — keep the top as open sky; both faces stay below it.
- Chinese bubbles sit high: Ren Xiao `x:35.6 y:18.8 w:12 tail:left`; Zhao Tuo `x:54.4 y:20.4 w:12 tail:right`. English bubbles sit lower: Ren Xiao `x:27.5 y:54.5 w:24 tail:left`; Zhao Tuo `x:50.5 y:68.8 w:26 tail:right`. Place the two heads in the upper-middle of each figure so both language layouts can clear the faces.
- Nameplates: left for 任囂 (zh `x:1.4 y:62`; en `x:1.6 y:88`); right for 趙佗 (zh `x:91.4 y:58`; en `x:76 y:88`).

---

## Panel 5 — 香港入版圖 / Hong Kong Enters the Empire

**File:** `public/images/comics/lingqu-05-hongkong-territory.jpg` — 1152×864, 4:3.

**Narration (zh-HK):** 香港地區隸屬南海郡番禺縣，自此正式納入中國版圖。  
**Narration (en):** Hong Kong belonged to Panyu County, Nanhai, and entered Chinese territory.

**Characters and references**

- 趙佗 — `zhao-tuo.jpg` — crimson headband and cape, Qin officer, not later royal dress.
- Supporting: Yue fishers and northern settlers of mixed ages, including elders and a child if needed; every extra face different from Zhao Tuo and from each other.

**Dialogue:** 趙佗 (`zhao-tuo`): 「戍卒與越雜處。」

**Scene and staging (left / centre / right)**

- **Left / centre-left:** Zhao Tuo on a coastal stone path. His nameplate and bubble sit on the left; the bubble tail points right toward him.
- **Right:** Yue fishers and northern farming households meeting by the bay; boats offshore; hills around a southern harbour.
- A blank black banner on a pole behind him — no characters.

**Overlay safe zones**

- Narration: top-right (zh `x:68 y:1.6 w:30`; en `x:66 y:1.4 w:32`) — open sky or distant hills on the upper right.
- Bubble (Zhao Tuo): upper-left (zh `x:16.6 y:10.2 w:13 tail:right`; en `x:12.2 y:11.2 w:20 tail:right`) — Zhao Tuo’s head should sit right/below this bubble.
- Nameplate: left-of-centre (zh `x:15.4 y:63`; en `x:14.8 y:80`) — leave a quiet margin beside his torso.
