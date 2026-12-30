# Comic panel spec — `song-jiaozi-quanzhou-hk-salt`

交子、泉州港與香港鹽珠：宋代商貿與科技（1023–13 世紀） / Jiaozi Paper Money, Quanzhou Port, and Hong Kong Salt & Pearls (1023–13th c.)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s2-wave3-portraits-spec.md`](../portraits/s2-wave3-portraits-spec.md).

## Prerequisite

Requires new S2 Wave 3 portraits from [`s2-wave3-portraits-spec.md`](../portraits/s2-wave3-portraits-spec.md) saved at `public/images/figures/<id>.jpg` before generating panels. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/bi-sheng.jpg` — 畢昇 — Practical Northern Song artisan-inventor (40s–50s), plain dark cloth headscarf (*jin*), ochre-linen workshop tunic, tray of blank clay cubes.
- `public/images/figures/shen-kuo.jpg` — 沈括 — Observant Northern Song polymath (50s), Song *zhanjiao futou* cap, jade-teal and slate-brown official robe, plain blank brass-and-wood compass tray.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `bi-sheng` | 畢昇 / Bi Sheng | `public/images/figures/bi-sheng.jpg` | 北宋匠人，以泥活字改進排版印刷 |
| `shen-kuo` | 沈括 / Shen Kuo | `public/images/figures/shen-kuo.jpg` | 北宋學者，於《夢溪筆談》記錄科技與活字印刷 |

Existing IDs are in `src/data/s2/figures.json`; new IDs (`bi-sheng`, `shen-kuo`) are defined in [`s2-wave3-portraits-spec.md`](../portraits/s2-wave3-portraits-spec.md) and should be wired into `src/data/s2/figures.json` alongside their portraits. Do not invent extra uncatalogued IDs.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/song-jiaozi-quanzhou-hk-salt/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/song-jiaozi-quanzhou-hk-salt/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/song-jiaozi-quanzhou-hk-salt/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/song-jiaozi-quanzhou-hk-salt/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/song-jiaozi-quanzhou-hk-salt/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/song-jiaozi-quanzhou-hk-salt/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s2/comics.json` is wired later, store site-relative paths `images/comics/song-jiaozi-quanzhou-hk-salt/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1–S3 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, scrolls, books, banknotes, clay type blocks, treaties, globes, newspapers, ships, monuments, signs, and plaques stay **completely blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, merchants, sailors, students) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
- Classroom-safe: **no graphic blood, gore, shootings, bombings, torture, suicides, or executions**. Battle or crisis scenes stay dignified, showing dust, smoke, shelter, maps, or calm resolve.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.

These S2 Wave 3 strips are not yet wired in `src/data/s2/comics.json`. The zone notes below are drafting guides for generation, not locked overlay coordinates.

## Historical grounding

Grounded in `song-politics-economy` / `commerce-cities`, `southern-trade-hk`, `yuan-governance` / `inventions-extended`, timeline `commerce-cities-1023`, `southern-trade-hk-1087`, `song-hk-salt`, and S2 Wave 3 portrait spec. Around 1023 the Song government took over issuing *jiaozi* paper money in Sichuan to ease heavy iron-coin trade. In 1087 the court opened a maritime trade office (*shibosi*) at Quanzhou. During the 12th–13th centuries, coastal Hong Kong developed salt production (e.g. Kwun Tong/Tai O salt pans) and pearl harvesting (Tai Po Sea). Meanwhile Bi Sheng pioneered movable clay type in Northern Song and Shen Kuo recorded scientific observations (including movable type and compass needles). Keep all paper bills, clay type blocks, books, compasses, and harbour plaques **completely blank of text, numerals, or ticks**.

## GitHub handoff

Generate this strip on wave branch `art/s2-wave3-comics`, or on per-comic branch `art/comic-song-jiaozi-quanzhou-hk-salt` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s2-wave3-prompts-log.md`.

---

## Panel 1 — 四川官辦交子 / Official jiaozi paper money

**File:** `public/images/comics/song-jiaozi-quanzhou-hk-salt/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 約公元 1023 年，北宋政府在四川設立益州交子務，由官府統一發行紙幣「交子」，方便大宗遠途貿易，減輕攜帶沉重鐵錢的不便。
**Story beat (zh-CN):** 约公元 1023 年，北宋政府在四川设立益州交子务，由官府统一发行纸币“交子”，方便大宗远途贸易，减轻携带沉重铁钱的不便。
**Story beat (en):** Around 1023 the Song court took over issuing *jiaozi* paper currency in Sichuan, easing bulk long-distance trade weighed down by heavy iron coins.

**Characters and references**

- Supporting: unnamed Song merchants and counter clerks exchanging blank stamped paper sheets beside stacks of plain tied bronze/iron coin strings.

**Dialogue / overlay cue:** Narration only. Paper notes, counter signs, and ledgers stay completely blank of writing or numbers.

**Scene and staging (left / centre / right)**

- **Left / centre:** busy wooden market counter in misty Chengdu street with merchants counting plain blank note slips.
- **Right:** pack mules laden with silk and tea bales heading down stone road.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 畢昇泥活字排版 / Bi Sheng’s movable clay type

**File:** `public/images/comics/song-jiaozi-quanzhou-hk-salt/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 北宋慶曆年間，工匠畢昇製作泥活字並嘗試排版印刷，令印書較整版雕印更靈活，推動知識與書籍傳播。
**Story beat (zh-CN):** 北宋庆历年间，工匠毕昇制作泥活字并尝试排版印刷，令印书较整版雕印更灵活，推动知识与书籍传播。
**Story beat (en):** In Northern Song, artisan Bi Sheng crafted movable clay type blocks and arranged them in iron frames, making typesetting more flexible and aiding the spread of books.

**Characters and references**

- 畢昇 — `bi-sheng.jpg` — plain cloth headscarf, ochre-linen tunic, clay dust on cuffs, holding smooth blank tray of uncarved clay cubes.
- Supporting: small kiln stove and wooden press rack softly shadowed behind.

**Dialogue / overlay cue:** Narration only. Clay cubes and printed sheets show ZERO characters or strokes.

**Scene and staging (left / centre / right)**

- **Left:** Bi Sheng carefully setting tiny smooth blank clay cubes onto a flat wooden tray.
- **Centre / right:** warm lamplit Song timber workshop with stacked blank paper reams.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 沈括記錄科技觀察 / Shen Kuo records Song science

**File:** `public/images/comics/song-jiaozi-quanzhou-hk-salt/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 北宋學者沈括在《夢溪筆談》中記錄畢昇活字法、指南針應用及水文天文觀察，展現宋代士人對實用技術與實測的重視。
**Story beat (zh-CN):** 北宋学者沈括在《梦溪笔谈》中记录毕昇活字法、指南针应用及水文天文观察，展现宋代士人对实用技术与实测的重视。
**Story beat (en):** Northern Song polymath Shen Kuo documented Bi Sheng’s movable type alongside magnetic compasses and hydrological observations, reflecting Song interest in practical measurement.

**Characters and references**

- 沈括 — `shen-kuo.jpg` — Song *zhanjiao futou*, jade-teal and slate-brown robe, holding a plain smooth wooden-and-brass compass dish (zero ticks or letters).

**Dialogue / overlay cue:** Narration only. Open books and compass dish remain completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Shen Kuo examining a slender bronze pointer balanced inside a plain water bowl.
- **Centre / right:** sunlit riverside terrace overlooking misty Jiangnan hills and boat sails.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 泉州設市舶司 / Quanzhou maritime trade office

**File:** `public/images/comics/song-jiaozi-quanzhou-hk-salt/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1087 年，宋廷在泉州設立市舶司，專責管理海外貿易、徵收關稅及核驗商船貨物，反映宋代海上絲路商貿日趨繁盛。
**Story beat (zh-CN):** 公元 1087 年，宋廷在泉州设立市舶司，专责管理海外贸易、征收关税及核验商船货物，反映宋代海上丝路商贸日趋繁盛。
**Story beat (en):** In 1087 the Song court established a maritime trade office (*shibosi*) at Quanzhou to inspect cargoes, levy duties, and regulate thriving overseas commerce.

**Characters and references**

- Supporting: unnamed Song port officials in muted crimson/slate robes beside varied Arab and Southeast Asian merchants unpacking plain silk bolts, porcelain jars, and spice chests.

**Dialogue / overlay cue:** Narration only. Harbour signs, crates, and sails completely blank.

**Scene and staging (left / centre / right)**

- **Left:** port officials checking cargo bundles beside timber quay steps.
- **Centre / right:** broad ocean-going Song wooden merchant junks anchored off sunlit stone harbour.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 香港沿海製鹽與採珠 / Salt and pearls on Hong Kong’s coast

**File:** `public/images/comics/song-jiaozi-quanzhou-hk-salt/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 十二至十三世紀期間，香港沿海的鹽場與大埔海採珠業相當活躍，顯示香港一帶早於兩宋時期已融入華南經濟與海防網絡。
**Story beat (zh-CN):** 十二至十三世纪期间，香港沿海的盐场与大埔海采珠业相当活跃，显示香港一带早于两宋时期已融入华南经济与海防网络。
**Story beat (en):** During the 12th and 13th centuries, coastal salt pans and pearl diving in Tai Po Sea tied Hong Kong’s shoreline into southern China’s Song economy.

**Characters and references**

- Supporting: unnamed coastal salt workers raking shallow pale sea-salt evaporation ponds and fishermen hauling small wooden pearl boats in soft bay mist.

**Dialogue / overlay cue:** Narration only. Zero writing or signboards.

**Scene and staging (left / centre / right)**

- **Left:** shallow coastal stone salt-evaporation pans glistening at dawn.
- **Centre / right:** misty subtropical bay echoing Tai Po / Lantau coastline with wooden sampans and distant low green peaks.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
