# Comic panel spec — `zhenghe-maritime-voyages`

鄭和七下西洋（1405–1433 年） / Zheng He’s Seven Maritime Voyages (1405–1433)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s2-portraits-spec.md`](../portraits/s2-portraits-spec.md).

## Prerequisite

All canonical S2 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/yongle.jpg` — Ambitious Ming emperor Zhu Di (50s), broad powerful imposing face, resolute gaze, thick glossy sculpted black beard, black Ming *yishanguan* crown, rich dark amber-gold and deep crimson court robe with wide sable trim.
- `public/images/figures/zheng-he.jpg` — Ming navigator & grand eunuch-admiral (40s–50s), dignified calm commanding face, completely clean-shaven, ornate dark crimson-and-gold tall Ming eunuch/envoy court hat, deep crimson-and-slate-jade voyage robe with wide bronze-trimmed belt.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `yongle` | 明成祖（永樂帝） / Yongle Emperor (Ming Chengzu) | `public/images/figures/yongle.jpg` | 下令派遣鄭和出使西洋（1424 年去世） |
| `zheng-he` | 鄭和 / Zheng He | `public/images/figures/zheng-he.jpg` | 1405–1433 年七次率船隊遠航西洋 |

Every figure ID above exists in `src/data/s2/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/zhenghe-maritime-voyages/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/zhenghe-maritime-voyages/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/zhenghe-maritime-voyages/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/zhenghe-maritime-voyages/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/zhenghe-maritime-voyages/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/zhenghe-maritime-voyages/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s2/comics.json` is wired later, store site-relative paths `images/comics/zhenghe-maritime-voyages/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `ming-rise-fall` / `zheng-he`, timeline `zhenghe-1405`, `zheng-he-1433`, and the referenced figure profiles in `src/data/s2/figures.json`. Commissioned by the Yongle Emperor, grand eunuch Zheng He led seven voyages between 1405 and 1433 across Southeast Asia, South Asia, Arabia, and the East African coast. The fleets combined imperial diplomacy (tribute relations) and maritime trade (silk, porcelain, spices) aboard the same ships. Note Yongle died in 1424 — do NOT depict Yongle alive in Panel 5 (1433). Keep compasses, sails, banners, and scrolls completely free of writing or numbers.

## GitHub handoff

Generate this strip on wave branch `art/s2-wave1-comics`, or on per-comic branch `art/comic-zhenghe-maritime-voyages` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s2-wave1-prompts-log.md`.

---

## Panel 1 — 永樂命使出洋 / Yongle commissions the fleet

**File:** `public/images/comics/zhenghe-maritime-voyages/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1405 年，明成祖（永樂帝）派遣宦官鄭和率領龐大船隊下西洋，宣揚國威並開拓海上朝貢與貿易往來。
**Story beat (zh-CN):** 公元 1405 年，明成祖（永乐帝）派遣宦官郑和率领庞大船队下西洋，宣扬国威并开拓海上朝贡与贸易往来。
**Story beat (en):** In 1405 the Yongle Emperor commissioned court eunuch Zheng He to lead a vast fleet across the Western Oceans, projecting Ming prestige and building diplomatic and trade ties.

**Characters and references**

- 明成祖（永樂帝） — `yongle.jpg` — bearded *yishanguan*, amber-gold and crimson robe.
- 鄭和 — `zheng-he.jpg` — clean-shaven, ornate crimson-and-gold tall eunuch court hat, crimson-and-slate-jade voyage robe.
- Supporting: unnamed court attendants.

**Dialogue / overlay cue:** Narration only. Scroll edict stays blank.

**Scene and staging (left / centre / right)**

- **Left:** Yongle standing above the court steps presenting a blank silk scroll.
- **Right:** Zheng He bowing calmly with composed resolve.
- Crisp facial contrast: bearded emperor vs clean-shaven admiral.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 2 — 寶船啟航南洋 / Setting sail for Southeast Asia

**File:** `public/images/comics/zhenghe-maritime-voyages/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 多桅木構寶船由長江口啟航，憑季候風駛向南洋各地。船隊規模宏大，載有使節、官兵與各類物資。
**Story beat (zh-CN):** 多桅木构宝船由长江口启航，凭季候风驶向南洋各地。船队规模宏大，载有使节、官兵与各类物资。
**Story beat (en):** Multi-masted timber treasure ships sailed from the Yangtze coast on seasonal monsoon winds toward Southeast Asia, carrying envoys, crews, and rich cargos.

**Characters and references**

- 鄭和 — `zheng-he.jpg` — standing steadily at the bow rail, cloak fluttering in sea breeze.
- Supporting: unnamed Ming sailors hauling rigging across wooden decks.

**Dialogue / overlay cue:** Narration only. Sails and pennants stay completely blank (no 鄭 or 明 characters).

**Scene and staging (left / centre / right)**

- **Left:** Zheng He looking forward across open sea spray.
- **Centre / right:** towering ribbed battened sails of Ming ships departing misty estuary hills.
- Sweeping slate-blue, ochre-wood, and crimson-cloak palette.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 3 — 朝貢與互市並行 / Diplomacy and trade aboard

**File:** `public/images/comics/zhenghe-maritime-voyages/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 同一艘船既載使節也載貨物。船隊在海外港口會見當地使者，交換絲綢、瓷器與香料，呈現朝貢與貿易並行不悖的特色。
**Story beat (zh-CN):** 同一艘船既载使节也载货物。船队在海外港口会见当地使者，交换丝绸、瓷器与香料，呈现朝贡与贸易并行不悖的特色。
**Story beat (en):** Diplomacy and trade travelled together: at overseas ports Zheng He received local envoys while bolts of silk, blue-and-white porcelain, and spice chests changed hands.

**Characters and references**

- 鄭和 — `zheng-he.jpg` — welcoming posture beside plain silk bolts and ceramic jars.
- Supporting: unnamed foreign envoys and merchants in varied Southeast/South Asian draped textiles and turbans, dignified and distinct.

**Dialogue / overlay cue:** Narration only. No labels on crates, jars, or port signs.

**Scene and staging (left / centre / right)**

- **Left:** Zheng He with Ming attendants offering folded silk and porcelain.
- **Right:** foreign envoys examining wares beneath palm-shaded stone port arches.
- Warm sunlight ochre, jade porcelain, and deep crimson.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 4 — 遠航印度洋至東非 / Across the Indian Ocean

**File:** `public/images/comics/zhenghe-maritime-voyages/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 船隊憑藉羅盤與星象導航，橫渡印度洋，遠達阿拉伯半島與東非沿岸，寫下明初遠洋航海的重要紀錄。
**Story beat (zh-CN):** 船队凭借罗盘与星象导航，横渡印度洋，远达阿拉伯半岛与东非沿岸，写下明初远洋航海的重要纪录。
**Story beat (en):** Navigating by magnetic compass and stars, the fleet crossed the Indian Ocean to Arabia and the East African coast, marking a high point in early Ming seafaring.

**Characters and references**

- 鄭和 — `zheng-he.jpg` — holding a plain wooden-and-brass compass case (zero letters or numerals).
- Supporting: unnamed navigators and lookouts scanning a distant coastal silhouette.

**Dialogue / overlay cue:** Narration only. Compass dials and sea charts stay completely free of writing or numbers.

**Scene and staging (left / centre / right)**

- **Left:** Zheng He reading a plain bronze compass needle beneath twilight stars.
- **Centre / right:** ships silhouetted on a deep indigo ocean against distant arid coastal cliffs.
- Dramatic indigo twilight and warm brass glow.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 5 — 第七次遠航與明廷轉向 / Seventh voyage and policy shift

**File:** `public/images/comics/zhenghe-maritime-voyages/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1433 年，鄭和船隊完成第七次遠航。此後明廷因財政與北方邊防壓力逐漸收縮海務，國勢由外張轉向內守。
**Story beat (zh-CN):** 公元 1433 年，郑和船队完成第七次远航。此后明廷因财政与北方边防压力逐渐收缩海务，国势由外张转向内守。
**Story beat (en):** In 1433 Zheng He’s fleet completed its seventh and final voyage. Rising fiscal strain and northern defence needs then drew Ming attention inland, ending state-led expeditions.

**Characters and references**

- 鄭和 — `zheng-he.jpg` — slightly older weathered composure on a quiet pier (do NOT show Yongle — he died in 1424).
- Supporting: unnamed dockhands mooring weathered ships in late-afternoon mist.

**Dialogue / overlay cue:** Narration only. Harbour markers stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Zheng He standing quietly watching anchored sails fold in evening light.
- **Centre / right:** vast sea horizon turning golden-slate as the fleet settles into port.
- Reflective closing dusk mood.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.
