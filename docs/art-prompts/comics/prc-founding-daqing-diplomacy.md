# Comic panel spec — `prc-founding-daqing-diplomacy`

新中國建立、大慶開發與外交突破：毛澤東、王進喜與周恩來（1949–1972 年） / Founding the PRC, Daqing Oilfield, and Diplomatic Shifts: Mao Zedong, Wang Jinxi, and Zhou Enlai (1949–1972)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s3-portraits-spec.md`](../portraits/s3-portraits-spec.md).

## Prerequisite

All canonical S3 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure. Keep `mao-zedong.jpg` (1930s–40s Yan'an) and `mao-zedong-prc.jpg` (1950s–60s PRC) strictly separated by era.

Required references for this strip:

- `public/images/figures/mao-zedong-prc.jpg` — **PRC era (1950s–60s):** fuller older mature face than `mao-zedong.jpg`, receding combed-back greying dark hair, clean-shaven, formal dark slate-grey tailored Zhongshan suit with crisp white inner collar edge (zero badges or pins).
- `public/images/figures/wang-jinxi.jpg` — Daqing oilfield drilling foreman (30s–40s), sturdy sun-and-wind-weathered face, clean-shaven, dark padded winter work cap with earflaps tied up, thick grease-dusted slate-blue quilted cotton work jacket and knitted scarf (zero slogans).
- `public/images/figures/zhou-enlai.jpg` — Premier of the PRC & diplomat (50s–60s), lean handsome refined face, distinctive thick dark sweeping eyebrows, clean-shaven, dark-grey-streaked swept hair, dark charcoal-navy tailored Zhongshan suit (zero pins).

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `mao-zedong-prc` | 毛澤東（建國後） / Mao Zedong (after 1949) | `public/images/figures/mao-zedong-prc.jpg` | 建國後形象；1949 年宣告中央人民政府成立，推動首個五年計劃 |
| `wang-jinxi` | 王進喜 / Wang Jinxi | `public/images/figures/wang-jinxi.jpg` | 1960 年參與大慶油田開發的鑽井隊長 |
| `zhou-enlai` | 周恩來 / Zhou Enlai | `public/images/figures/zhou-enlai.jpg` | 總理及外交主導者，參與萬隆會議及中美解凍 |

Every figure ID above exists in `src/data/s3/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/prc-founding-daqing-diplomacy/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/prc-founding-daqing-diplomacy/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/prc-founding-daqing-diplomacy/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/prc-founding-daqing-diplomacy/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/prc-founding-daqing-diplomacy/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/prc-founding-daqing-diplomacy/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s3/comics.json` is wired later, store site-relative paths `images/comics/prc-founding-daqing-diplomacy/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century subjects: bold, crisp black ink brushwork, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Same unified look as the S1–S3 portraits already on `main`, presented in a **neutral, dignified textbook editorial tone**.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- **S3 zero-emblem & neutrality rules:** **NO political slogans, NO red stars, NO party emblems, badges, or armbands, NO national or SAR flags with symbols, NO lapel pins, NO medal inscriptions, NO wall posters or mastheads.** Keep all uniforms, caps, lapels, documents, newspapers, banners, ships, and buildings completely plain and free of insignia or text.
- **Neutral textbook portraiture:** No caricature, no propaganda lighting, no heroic haloes, and no demonizing shadows. Keep recent and living figures (including `tung-chee-hwa.jpg`) dignified and understated.
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Supporting extras must stay clearly distinct from named figures and varied in age, face, and dress.
- Classroom-safe: **no graphic blood, gore, shootings, struggle-session violence, dunce caps, or executions**.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, ceiling shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.

These S3 strips are not yet wired in `src/data/s3/comics.json`. The zone notes below are drafting guides for generation, not locked overlay coordinates.

## Historical grounding

Grounded in `prc-to-1978` / `founding-socialism`, `foreign-policy`, `hk-since-1949`, timeline `prc-1949`, `founding-socialism-1950`, `five-year-1953`, `bandung-1955`, `daqing-oil`, `dongjiang-1965`, `un-1971`, `foreign-policy-1972`, and the referenced figure profiles in `src/data/s3/figures.json`. The PRC was founded on 1 October 1949. Land reform (1950) and the First Five-Year Plan (1953) launched socialist construction and heavy industry. MUST USE `mao-zedong-prc.jpg` (1950s–60s fuller older face, formal slate-grey Zhongshan suit — NOT `mao-zedong.jpg`). Premier Zhou Enlai attended the Bandung Conference (April 1955). Amid economic strain and Soviet expert withdrawal (1960), drilling foreman Wang Jinxi led crews developing Daqing oilfield (March 1960). Practical ties with Hong Kong persisted as Dongjiang water began supplying Hong Kong (March 1965). After ping-pong diplomacy and restoration of the UN seat (Oct 1971), Nixon visited China in Feb 1972. STRICTLY neutral textbook tone: zero slogans, zero red stars, zero national flags/emblems, zero lapel pins.

## GitHub handoff

Generate this strip on wave branch `art/s3-comics`, or on per-comic branch `art/comic-prc-founding-daqing-diplomacy` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s3-prompts-log.md`.

---

## Panel 1 — 建國與首個五年計劃 / Founding and First Five-Year Plan

**File:** `public/images/comics/prc-founding-daqing-diplomacy/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1949 年 10 月 1 日中華人民共和國成立。此後頒布土地改革法，並於 1953 年啟動第一個五年計劃，優先發展重工業。
**Story beat (zh-CN):** 公元 1949 年 10 月 1 日中华人民共和国成立。此后颁布土地改革法，并于 1953 年启动第一个五年计划，优先发展重工业。
**Story beat (en):** On 1 October 1949 the People’s Republic of China was founded. Land reform followed in 1950, and the First Five-Year Plan (1953) prioritized heavy industry.

**Characters and references**

- 毛澤東（建國後） — `mao-zedong-prc.jpg` — **MUST use PRC portrait**: fuller mature face, receding greying hair, formal dark slate-grey Zhongshan suit with white inner collar (zero pins/badges).
- Supporting: distant quiet silhouettes of brick factory chimneys and farmers under clear morning light.

**Dialogue / overlay cue:** Narration only. Zero flags, zero Tiananmen portraits/emblems, zero slogans, zero red stars.

**Scene and staging (left / centre / right)**

- **Left:** Mao Zedong (PRC era) standing calmly on a stone terrace looking out.
- **Centre / right:** understated classical Beijing eaves blending into distant industrial rooftops and cranes.
- Neutral slate-grey, warm parchment, and muted brick.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 2 — 周恩來出席萬隆會議 / Zhou Enlai at Bandung

**File:** `public/images/comics/prc-founding-daqing-diplomacy/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1955 年 4 月，總理周恩來率團出席印尼萬隆會議，與亞非新興國家交流，拓展外交空間。
**Story beat (zh-CN):** 公元 1955 年 4 月，总理周恩来率团出席印尼万隆会议，与亚非新兴国家交流，拓展外交空间。
**Story beat (en):** In April 1955 Premier Zhou Enlai attended the Asian–African Conference in Bandung, engaging newly independent states and broadening diplomatic ties.

**Characters and references**

- 周恩來 — `zhou-enlai.jpg` — lean refined face, thick dark sweeping eyebrows, dark charcoal-navy tailored Zhongshan suit (zero pins).
- Supporting: unnamed Asian and African delegates in varied dignified suits and traditional garments conversing calmly.

**Dialogue / overlay cue:** Narration only. Zero country nameplates, zero flags, zero text.

**Scene and staging (left / centre / right)**

- **Left:** Zhou Enlai conversing politely with hands relaxed.
- **Centre / right:** varied international delegates seated in a sunlit tropical-modern conference foyer.
- Crisp charcoal-navy contrasting warm ivory hall light.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 王進喜與大慶油田 / Daqing oilfield

**File:** `public/images/comics/prc-founding-daqing-diplomacy/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 經濟困難與蘇聯專家撤離之際，公元 1960 年 3 月大慶油田大規模開發。鑽井隊長王進喜在設備不足下帶領工人克服嚴寒施工。
**Story beat (zh-CN):** 经济困难与苏联专家撤离之际，公元 1960 年 3 月大庆油田大规模开发。钻井队长王进喜在设备不足下带领工人克服严寒施工。
**Story beat (en):** Amid economic hardship and the withdrawal of Soviet experts, Daqing oilfield opened in March 1960. Foreman Wang Jinxi led drilling crews working through harsh winter conditions with scarce equipment.

**Characters and references**

- 王進喜 — `wang-jinxi.jpg` — sturdy weathered face, dark padded winter cap with earflaps tied up, grease-dusted slate-blue quilted work jacket and knitted scarf.
- Supporting: unnamed drill workers hauling steel pipes against snowy plains and distant oil derricks.

**Dialogue / overlay cue:** Narration only. Zero painted slogans, banners, or signs on derricks.

**Scene and staging (left / centre / right)**

- **Left:** Wang Jinxi bracing steel pipe wrench firmly against icy wind.
- **Centre / right:** snowy flat horizon punctuated by silhouettes of steel oil derricks under crisp overcast sky.
- Slate-blue, grease charcoal, and pale winter snow.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 4 — 東江水供應香港 / Dongjiang water reaches Hong Kong

**File:** `public/images/comics/prc-founding-daqing-diplomacy/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 內地形勢起伏之際，兩地民生聯繫並未中斷。公元 1965 年 3 月起東江水開始供應香港，紓緩長期食水緊張。
**Story beat (zh-CN):** 内地形势起伏之际，两地民生联系并未中断。公元 1965 年 3 月起东江水开始供应香港，纾缓长期食水紧张。
**Story beat (en):** Through turbulent years on the Mainland, practical cross-border links persisted. Starting in March 1965, water from the Dongjiang began supplying Hong Kong, easing chronic shortages.

**Characters and references**

- No named historical figure (`figureId` none).
- Supporting: unnamed civil engineers inspecting large steel water pipelines curving across green hillside valleys toward a reservoir.

**Dialogue / overlay cue:** Narration only. Pipes, pump stations, and signs carry zero lettering.

**Scene and staging (left / centre / right)**

- **Left / centre:** gleaming slate-steel water pipes winding along terraced southern green hills.
- **Right:** calm reservoir surface reflecting misty Hong Kong/Guangdong border peaks.
- Quiet muted jade, steel grey, and misty sky.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- No named nameplate.

---

## Panel 5 — 重返聯合國與中美解凍 / UN seat and 1972 opening

**File:** `public/images/comics/prc-founding-daqing-diplomacy/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1971 年乒乓外交後，中華人民共和國恢復聯合國席位；1972 年 2 月周恩來在北京接待美國總統尼克遜，國際關係出現重大轉折。
**Story beat (zh-CN):** 公元 1971 年乒乓外交后，中华人民共和国恢复联合国席位；1972 年 2 月周恩来在北京接待美国总统尼克松，国际关系出现重大转折。
**Story beat (en):** Following ping-pong diplomacy and restoration of the UN seat in October 1971, Zhou Enlai hosted US President Nixon in February 1972, marking a major diplomatic shift.

**Characters and references**

- 周恩來 — `zhou-enlai.jpg` — thick dark brows, poised charcoal-navy Zhongshan suit (zero pins).
- Supporting: **one unnamed Western visiting envoy** in dark wool coat (do NOT invent a figureId or caricature) plus restrained reception hall columns.

**Dialogue / overlay cue:** Narration only. Zero flags, zero airport banners, zero text.

**Scene and staging (left / centre / right)**

- **Left:** Zhou Enlai extending calm diplomatic greeting in an airy modernist hall.
- **Right:** unnamed visiting Western envoy bowing slightly across open carpet.
- Cool neutral slate-blue and warm dusk parchment.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.
