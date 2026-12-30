# Comic panel spec — `opium-war-linzexu-chenhuacheng`

虎門銷煙與第一次鴉片戰爭：林則徐與陳化成（1839–1842 年） / Opium Suppression at Humen and the First Opium War: Lin Zexu and Chen Huacheng (1839–1842)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s2-portraits-spec.md`](../portraits/s2-portraits-spec.md).

## Prerequisite

All canonical S2 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/lin-zexu.jpg` — Upright Qing imperial commissioner (50s), firm dignified round-square face, long neat dark-grey moustache and goatee, Qing official summer conical hat with crimson tassel, dark navy-blue ministerial robe with abstract wave rank panel (zero readable characters).
- `public/images/figures/chen-huacheng.jpg` — Elderly Qing naval commander at Wusong (60s), deeply weathered heroic face, bushy white brows, full white beard, Qing iron-and-cloth coastal battle helmet, worn charcoal-grey-and-muted-crimson studded brigandine armour (no blood or gore).

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `lin-zexu` | 林則徐 / Lin Zexu | `public/images/figures/lin-zexu.jpg` | 1839 年奉命赴廣州禁煙並主持虎門銷煙 |
| `chen-huacheng` | 陳化成 / Chen Huacheng | `public/images/figures/chen-huacheng.jpg` | 1842 年守衞吳淞炮臺抵抗英軍而戰死 |

Every figure ID above exists in `src/data/s2/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/opium-war-linzexu-chenhuacheng/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/opium-war-linzexu-chenhuacheng/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/opium-war-linzexu-chenhuacheng/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/opium-war-linzexu-chenhuacheng/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/opium-war-linzexu-chenhuacheng/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/opium-war-linzexu-chenhuacheng/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s2/comics.json` is wired later, store site-relative paths `images/comics/opium-war-linzexu-chenhuacheng/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1–S3 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, scrolls, books, globes, newspapers, ships, monuments, signs, and plaques stay **completely blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, merchants, sailors) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
- Classroom-safe: **no graphic blood, gore, shootings, or executions**. Battle scenes may show dust, smoke, torn cloth, and tense stances.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.

These S2 strips are not yet wired in `src/data/s2/comics.json`. The zone notes below are drafting guides for generation, not locked overlay coordinates.

## Historical grounding

Grounded in `qing-external-internal` / `opium-wars-hk`, timeline `humen-1839`, `opium-wars-hk-1840`, `opium-wars-hk-1841`, `wusong-batteries`, `nanjing-1842`, and the referenced figure profiles in `src/data/s2/figures.json`. In 1839 Imperial Commissioner Lin Zexu suppressed opium trading in Guangzhou and oversaw dissolving confiscated opium in salt-and-lime trenches at Humen. War widened in 1840; British forces occupied Hong Kong Island in 1841. In June 1842 elderly Jiangnan commander Chen Huacheng defended the Wusong West Battery guarding the approach to Shanghai and fell in action. In August 1842 the Treaty of Nanjing ceded Hong Kong Island and opened treaty ports (later followed by Kowloon South in 1860 and the New Territories lease in 1898). Classroom-safe: zero blood, zero gore, zero flag text/emblems.

## GitHub handoff

Generate this strip on wave branch `art/s2-wave2-comics`, or on per-comic branch `art/comic-opium-war-linzexu-chenhuacheng` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s2-wave2-prompts-log.md`.

---

## Panel 1 — 林則徐赴粵禁煙 / Lin Zexu inspects Guangzhou trade

**File:** `public/images/comics/opium-war-linzexu-chenhuacheng/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 鴉片大量輸入導致白銀外流、損害民生。公元 1839 年，欽差大臣林則徐抵達廣州查辦禁煙，面對外商貿易與防務重壓。
**Story beat (zh-CN):** 鸦片大量输入导致白银外流、损害民生。公元 1839 年，钦差大臣林则徐抵达广州查办禁烟，面对外商贸易与防务重压。
**Story beat (en):** Surging opium imports drained silver and harmed livelihoods. In 1839 Imperial Commissioner Lin Zexu arrived in Guangzhou to enforce suppression amid tense coastal trade.

**Characters and references**

- 林則徐 — `lin-zexu.jpg` — firm round-square face, summer conical hat with crimson tassel, dark navy robe with abstract wave panel.
- Supporting: unnamed Qing clerks beside stacked plain wooden chests along a Pearl River wharf.

**Dialogue / overlay cue:** Narration only. Chests, merchant warehouses, and flags stay blank of writing or symbols.

**Scene and staging (left / centre / right)**

- **Left:** Lin Zexu standing upright beside a dockside desk inspecting sealed plain chests.
- **Centre / right:** misty Guangzhou river harbour with merchant masts and low European-style factory arcades.
- Deep navy, overcast parchment, and weathered timber.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 2 — 虎門銷煙 / Destroying opium at Humen

**File:** `public/images/comics/opium-war-linzexu-chenhuacheng/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1839 年，林則徐在虎門海灘開挖銷煙池，以鹽水與石灰將收繳的鴉片徹底銷毀，展現禁煙決心。
**Story beat (zh-CN):** 公元 1839 年，林则徐在虎门海滩开挖销烟池，以盐水与石灰将收缴的鸦片彻底销毁，展现禁烟决心。
**Story beat (en):** In 1839 Lin Zexu opened coastal trenches at Humen, dissolving confiscated opium chests in salt water and lime to demonstrate firm opposition to the trade.

**Characters and references**

- 林則徐 — `lin-zexu.jpg` — calm upright supervision on the shore embankment.
- Supporting: unnamed labourers pushing wooden tools across foaming trenches as white steam plumes rise.

**Dialogue / overlay cue:** Narration only. No banners or signs with characters.

**Scene and staging (left / centre / right)**

- **Left:** Lin Zexu watching gravely from a stone platform.
- **Centre / right:** wide lime pits sending thick white vapour clouds across the dusk Humen shoreline.
- Dramatic steam contrast against dark navy and slate sky.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 3 — 戰火北移與吳淞備戰 / Fortifying Wusong batteries

**File:** `public/images/comics/opium-war-linzexu-chenhuacheng/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1840 年戰爭擴大，1841 年英軍佔領香港島。江南提督陳化成在通往上海的吳淞口整修炮臺、操練水師，嚴陣以待。
**Story beat (zh-CN):** 公元 1840 年战争扩大，1841 年英军占领香港岛。江南提督陈化成在通往上海的吴淞口整修炮台、操练水师，严阵以待。
**Story beat (en):** After war widened in 1840 and British forces occupied Hong Kong Island in 1841, veteran commander Chen Huacheng repaired batteries and drilled troops at Wusong guarding Shanghai.

**Characters and references**

- 陳化成 — `chen-huacheng.jpg` — elderly 60s heroic face, bushy white brows, full white beard, Qing iron-and-cloth coastal helmet, charcoal-and-muted-crimson brigandine.
- Supporting: unnamed gunners positioning iron coastal cannons along earth-and-stone embankments.

**Dialogue / overlay cue:** Narration only. Cannons and banners stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Chen Huacheng resting one hand on a heavy iron cannon breech.
- **Centre / right:** overcast Yangtze estuary mouth with earthen ramparts and distant misty masts.
- Charcoal, muted crimson, and cold estuary slate.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 4 — 吳淞西炮臺力戰 / Stand at Wusong West Battery

**File:** `public/images/comics/opium-war-linzexu-chenhuacheng/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1842 年 6 月，英軍艦隊進攻吳淞。陳化成在西炮臺堅守陣地抵抗，最終戰死陣中，反映軍備懸殊下的頑強防衞。
**Story beat (zh-CN):** 公元 1842 年 6 月，英军舰队进攻吴淞。陈化成在西炮台坚守阵地抵抗，最终战死阵中，反映军备悬殊下的顽强防卫。
**Story beat (en):** In June 1842 British warships attacked Wusong. Elderly Chen Huacheng held his ground at the West Battery until falling in battle amid overwhelming naval firepower.

**Characters and references**

- 陳化成 — `chen-huacheng.jpg` — steadfast heroic profile amid swirling grey cannon smoke, NO blood or gore.
- Supporting: unnamed defenders silhouetted through drifting coastal haze; distant steam-and-sail warships offshore.

**Dialogue / overlay cue:** Narration only. Classroom-safe — smoke and resolve, zero wounds, zero gore.

**Scene and staging (left / centre / right)**

- **Left:** Chen Huacheng framed heroically amidst pale billowing gunsmoke.
- **Centre / right:** offshore warships silhouetted through dark mist and high water splashes.
- Bold ink brushwork, high-contrast smoke washes.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 5 — 《南京條約》與香港地圖改變 / Treaty of Nanjing and Hong Kong

**File:** `public/images/comics/opium-war-linzexu-chenhuacheng/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1842 年 8 月，清廷簽訂《南京條約》，割讓香港島並開放通商口岸。此後 1860 年割九龍半島南部、1898 年租借新界，香港地圖逐步改寫。
**Story beat (zh-CN):** 公元 1842 年 8 月，清廷签订《南京条约》，割让香港岛并开放通商口岸。此后 1860 年割九龙半岛南部、1898 年租借新界，香港地图逐步改写。
**Story beat (en):** In August 1842 the Treaty of Nanjing ceded Hong Kong Island and opened treaty ports. Followed by Kowloon South (1860) and the New Territories lease (1898), Hong Kong’s map reshaped step by step.

**Characters and references**

- No named historical figure (`figureId` none).
- Supporting: unnamed Qing and British envoys seated calmly across a ship-cabin table with a blank treaty folio (zero flag symbols or text), paired with misty Hong Kong Island coastline.

**Dialogue / overlay cue:** Narration only. Treaty paper, maps, and ships carry zero text or flag emblems.

**Scene and staging (left / centre / right)**

- **Left:** calm shadowed cabin signing scene with unnamed envoys in dark wool and silk robes.
- **Right:** misty Victoria Peak and quiet Hong Kong Island shoreline beneath overcast sky.
- Subdued slate-blue, ochre wood, and solemn mist.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- No named nameplate.
