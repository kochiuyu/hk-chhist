# Comic panel spec — `self-strengthening-zhangzhidong-zhantianyou`

洋務實業與京張鐵路：李鴻章、張之洞與詹天佑（1865–1909 年） / Self-Strengthening Industry and the Beijing–Zhangjiakou Railway: Li Hongzhang, Zhang Zhidong, and Zhan Tianyou (1865–1909)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s2-portraits-spec.md`](../portraits/s2-portraits-spec.md).

## Prerequisite

All canonical S2 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/li-hongzhang.jpg` — Senior late-Qing statesman & diplomat (60s–70s), tall lean lined face, wispy long white moustache and drooping beard, Qing sable-trimmed winter official cap with plain peacock feather, muted ochre-yellow riding jacket (*huang magua*) over deep slate-blue silk robe.
- `public/images/figures/zhang-zhidong.jpg` — Huguang Viceroy (60s), lean narrow sharp-featured face, long slender silver-streaked beard, formal dark Qing official winter cap, deep slate-blue silk robe with plain fur-trimmed dark riding jacket.
- `public/images/figures/zhan-tianyou.jpg` — Chief engineer of Beijing–Zhangjiakou railway (40s–50s), practical calm tanned face, short neat dark hair (no queue), tidy dark moustache, tailored charcoal-brown wool Western suit, waistcoat, white collar, and dark tie.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `li-hongzhang` | 李鴻章 / Li Hongzhang | `public/images/figures/li-hongzhang.jpg` | 洋務運動重臣，創辦江南製造局、輪船招商局（1901 年去世） |
| `zhang-zhidong` | 張之洞 / Zhang Zhidong | `public/images/figures/zhang-zhidong.jpg` | 湖廣總督，1890 年籌辦漢陽鐵廠並興辦學堂 |
| `zhan-tianyou` | 詹天佑 / Zhan Tianyou | `public/images/figures/zhan-tianyou.jpg` | 京張鐵路總工程師，1909 年建成折返式山區鐵路 |

Every figure ID above exists in `src/data/s2/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/self-strengthening-zhangzhidong-zhantianyou/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/self-strengthening-zhangzhidong-zhantianyou/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/self-strengthening-zhangzhidong-zhantianyou/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/self-strengthening-zhangzhidong-zhantianyou/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/self-strengthening-zhangzhidong-zhantianyou/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/self-strengthening-zhangzhidong-zhantianyou/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s2/comics.json` is wired later, store site-relative paths `images/comics/self-strengthening-zhangzhidong-zhantianyou/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `late-qing-reforms` / `self-strengthening`, `new-policies`, timeline `yangwu-1861`, `self-strengthening-1865`, `self-strengthening-1872`, `hanyang-iron`, `new-policies-1905`, `jingzhang-start`, `hanyeping`, `jingzhang-open`, and the referenced figure profiles in `src/data/s2/figures.json`. Self-Strengthening (from 1860s) linked arsenals (Jiangnan Arsenal, 1865), steamships (China Merchants Steam Navigation, 1872), mines, and modern schools. In 1890 Huguang Viceroy Zhang Zhidong launched Hanyang Ironworks (using Daye ore) and modern schools in Hubei. Li Hongzhang died in 1901 — do NOT depict him in 1905+ panels! Under Late Qing New Policies, the imperial exam ended in September 1905. Chief engineer Zhan Tianyou began the Beijing–Zhangjiakou railway in 1905 and opened it in October 1909 using tunnels and switchback tracks across steep mountain passes. Zero text on signs, locomotives, or blueprints.

## GitHub handoff

Generate this strip on wave branch `art/s2-wave2-comics`, or on per-comic branch `art/comic-self-strengthening-zhangzhidong-zhantianyou` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s2-wave2-prompts-log.md`.

---

## Panel 1 — 江南製造局與招商局 / Arsenals and steamships

**File:** `public/images/comics/self-strengthening-zhangzhidong-zhantianyou/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 洋務運動自 1860 年代展開。李鴻章等大臣推動江南製造總局（1865）與輪船招商局（1872），把軍工、航運與新式學堂聯繫起來。
**Story beat (zh-CN):** 洋务运动自 1860 年代展开。李鸿章等大臣推动江南制造总局（1865）与轮船招商局（1872），把军工、航运与新式学堂联系起来。
**Story beat (en):** Self-Strengthening began in the 1860s. Statesmen including Li Hongzhang backed the Jiangnan Arsenal (1865) and China Merchants Steam Navigation (1872), linking industry, shipping, and new technical schools.

**Characters and references**

- 李鴻章 — `li-hongzhang.jpg` — ochre *huang magua* over slate-blue silk robe, winter official cap.
- Supporting: unnamed Chinese machinists and young students observing brick workshops and moored coastal steamers.

**Dialogue / overlay cue:** Narration only. No text on chimneys, ship hulls, or signs.

**Scene and staging (left / centre / right)**

- **Left:** Li Hongzhang walking beside a coastal brick wharf.
- **Centre / right:** steaming smokestacks, dockyard cranes, and an iron-hulled merchant steamer.
- Muted ochre, soot charcoal, and harbour slate.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 2 — 張之洞創辦漢陽鐵廠 / Hanyang Ironworks

**File:** `public/images/comics/self-strengthening-zhangzhidong-zhantianyou/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1890 年，湖廣總督張之洞在漢陽籌建鐵廠，結合大冶鐵礦生產鋼鐵，並興辦新式學堂培育工業及行政人才。
**Story beat (zh-CN):** 公元 1890 年，湖广总督张之洞在汉阳筹建铁厂，结合大冶铁矿生产钢铁，并兴办新式学堂培育工业及行政人才。
**Story beat (en):** In 1890 Huguang Viceroy Zhang Zhidong built Hanyang Ironworks to turn Daye ore into steel, while opening modern schools in Hubei to train industrial and administrative talent.

**Characters and references**

- 張之洞 — `zhang-zhidong.jpg` — lean narrow sharp face, long silver-streaked beard, dark Qing winter cap, slate-blue robe with fur-trimmed dark jacket.
- Supporting: unnamed foundry workers near glowing blast-furnace brick chimneys in the dusk distance.

**Dialogue / overlay cue:** Narration only. Factory walls and rails carry zero lettering.

**Scene and staging (left / centre / right)**

- **Left:** Zhang Zhidong standing observant on a raised embankment.
- **Centre / right:** glowing amber blast furnaces and brick chimneys rising against hazy Yangtze twilight.
- Dramatic warm furnace amber contrasting cool slate-blue.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 清末新政與停止科舉 / Abolishing the imperial exam

**File:** `public/images/comics/self-strengthening-zhangzhidong-zhantianyou/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1901 年後清廷推行新政，並於 1905 年下詔停止科舉。傳統讀書人與軍人的出路徹底改變，卻仍難平息社會要求政改的呼聲。
**Story beat (zh-CN):** 公元 1901 年后清廷推行新政，并于 1905 年下诏停止科举。传统读书人与军人的出路彻底改变，却仍难平息社会要求政改的呼声。
**Story beat (en):** Under the Late Qing New Policies, the court abolished the imperial examination in 1905—transforming career paths for scholars and soldiers, yet failing to quiet demands for political reform.

**Characters and references**

- 張之洞 — `zhang-zhidong.jpg` — older reflective Viceroy (do NOT show Li Hongzhang — he died in 1901).
- Supporting: unnamed young scholars in plain gowns closing empty exam desks or walking toward a brick modern-style school gate.

**Dialogue / overlay cue:** Narration only. Exam booklets and school plaques stay completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Zhang Zhidong holding a blank decree roll beside quiet timber columns.
- **Centre / right:** scholars leaving shadowed traditional halls into sunlit street toward a newer brick school.
- Warm transition from dusk slate to morning parchment.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 4 — 詹天佑勘測京張鐵路 / Surveying Beijing–Zhangjiakou

**File:** `public/images/comics/self-strengthening-zhangzhidong-zhantianyou/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 同年，曾留學美國的總工程師詹天佑主持京張鐵路工程，面對險峻山勢，利用隧道與折返式（「人」字形）路線應付高差。
**Story beat (zh-CN):** 同年，曾留学美国的总工程师詹天佑主持京张铁路工程，面对险峻山势，利用隧道与折返式（「人」字形）路线应付高差。
**Story beat (en):** Also in 1905, US-trained chief engineer Zhan Tianyou launched the Beijing–Zhangjiakou railway, tackling steep mountain passes with tunnels and a switchback route.

**Characters and references**

- 詹天佑 — `zhan-tianyou.jpg` — short neat dark hair (no queue), tidy dark moustache, tailored charcoal-brown wool Western suit, holding blank drafting sheet.
- Supporting: unnamed railway surveyors with wooden tripod transit instruments and stone-cutters on steep slopes.

**Dialogue / overlay cue:** Narration only. Drafting sheets stay completely blank (only faint mountain contours, zero text or numerals).

**Scene and staging (left / centre / right)**

- **Left:** Zhan Tianyou checking a tripod level beside a rolled blank drawing.
- **Centre / right:** rocky mountain pass with cut-stone tunnel arch and curving hillside roadbed.
- Crisp mountain parchment, slate stone, and charcoal wool.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 5 — 京張鐵路通車 / Opening the railway

**File:** `public/images/comics/self-strengthening-zhangzhidong-zhantianyou/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1909 年 10 月，京張鐵路全線通車，標誌中國人自行設計施工的幹線鐵路落成，成為晚清實業建設的重要成果。
**Story beat (zh-CN):** 公元 1909 年 10 月，京张铁路全线通车，标志中国人自行设计施工的干线铁路落成，成为晚清实业建设的重要成果。
**Story beat (en):** In October 1909 the Beijing–Zhangjiakou railway opened end to end—a landmark trunk line designed and built by Chinese engineers during the final decade of Qing rule.

**Characters and references**

- 詹天佑 — `zhan-tianyou.jpg` — calm proud expression watching the passing train.
- Supporting: unnamed railway workers and travellers standing quietly along a hillside path.

**Dialogue / overlay cue:** Narration only. Locomotive carries ZERO numbers, nameplates, or lettering.

**Scene and staging (left / centre / right)**

- **Left:** Zhan Tianyou in three-quarter view beside the embankment rail.
- **Centre / right:** classic dark steam locomotive puffing white plumes across a curved stone mountain viaduct.
- Uplifting golden-ochre autumn light.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.
