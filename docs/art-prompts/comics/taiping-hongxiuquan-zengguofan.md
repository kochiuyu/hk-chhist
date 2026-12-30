# Comic panel spec — `taiping-hongxiuquan-zengguofan`

太平天國與湘軍崛起：洪秀全與曾國藩（1851–1864 年） / The Taiping Movement and the Xiang Army: Hong Xiuquan and Zeng Guofan (1851–1864)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s2-portraits-spec.md`](../portraits/s2-portraits-spec.md).

## Prerequisite

All canonical S2 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/hong-xiuquan.jpg` — Taiping Heavenly Kingdom leader (30s–40s), earnest intense oval face, long neat dark beard, **unshaved full head of long hair tied beneath a bold yellow-and-crimson Taiping silk headwrap (NO Qing shaved forehead and NO queue)**, bright ochre-yellow and deep crimson Taiping robe with wide sash.
- `public/images/figures/zeng-guofan.jpg` — Disciplined Hunan statesman (50s), broad square stern face, thick salt-and-pepper moustache and medium beard, understated black silk Qing skullcap (*guapimao*), austere dark charcoal-indigo plain *changshan* and riding jacket.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `hong-xiuquan` | 洪秀全 / Hong Xiuquan | `public/images/figures/hong-xiuquan.jpg` | 1851 年金田起義領袖，蓄長髮包黃紅頭巾 |
| `zeng-guofan` | 曾國藩 / Zeng Guofan | `public/images/figures/zeng-guofan.jpg` | 組建湘軍與水師，1864 年攻陷天京 |

Every figure ID above exists in `src/data/s2/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/taiping-hongxiuquan-zengguofan/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/taiping-hongxiuquan-zengguofan/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/taiping-hongxiuquan-zengguofan/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/taiping-hongxiuquan-zengguofan/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/taiping-hongxiuquan-zengguofan/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/taiping-hongxiuquan-zengguofan/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s2/comics.json` is wired later, store site-relative paths `images/comics/taiping-hongxiuquan-zengguofan/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `qing-external-internal` / `taiping`, timeline `taiping-1851`, `xiang-army`, `taiping-1853`, `tianjing-incident`, `anqing-falls`, `taiping-1864`, and the referenced figure profiles in `src/data/s2/figures.json`. In January 1851 Hong Xiuquan launched the Taiping uprising at Jintian in Guangxi (historically critical visual cue: unshaved full hair under a yellow-and-crimson headwrap, NO Qing queue!). Taiping forces captured Nanjing in March 1853 and made it their capital Tianjing. Facing weak regular armies, Qing official Zeng Guofan raised the Xiang Army and river gunboats in Hunan (1853) using local networks and funding. The 1856 Tianjing internal conflict weakened Taiping; Xiang forces took Anqing (1861) and captured Tianjing in July 1864 (after Hong Xiuquan died). Provincial governors emerged with expanded military and fiscal power. Classroom-safe, zero religious slogans or gore.

## GitHub handoff

Generate this strip on wave branch `art/s2-wave2-comics`, or on per-comic branch `art/comic-taiping-hongxiuquan-zengguofan` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s2-wave2-prompts-log.md`.

---

## Panel 1 — 金田起義 / Jintian uprising

**File:** `public/images/comics/taiping-hongxiuquan-zengguofan/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1851 年 1 月，洪秀全在廣西金田發動起義，建立太平天國。追隨者蓄髮反清，動搖了清廷在南方的統治。
**Story beat (zh-CN):** 公元 1851 年 1 月，洪秀全在广西金田发动起义，建立太平天国。追随者蓄发反清，动摇了清廷在南方的统治。
**Story beat (en):** In January 1851 Hong Xiuquan launched the Taiping uprising at Jintian in Guangxi. Wearing unshaved hair in defiance of Qing rule, his movement shook imperial control across the south.

**Characters and references**

- 洪秀全 — `hong-xiuquan.jpg` — **unshaved long hair tied under yellow-and-crimson headwrap (NO Qing queue)**, bright ochre-yellow and deep crimson robe.
- Supporting: unnamed southern followers in varied coarse tunics and coloured cloth headwraps holding plain spears and poles.

**Dialogue / overlay cue:** Narration only. Zero religious text, banners, or slogans.

**Scene and staging (left / centre / right)**

- **Left:** Hong Xiuquan standing earnestly on a rocky Guangxi hillside.
- **Centre / right:** surging followers gathering amidst drifting hill mist.
- Bold ochre-yellow, deep crimson, and smoky hill green.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 2 — 太平軍定都天京 / Capital at Tianjing

**File:** `public/images/comics/taiping-hongxiuquan-zengguofan/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1853 年 3 月，太平軍沿長江東進攻克南京，改稱天京作為都城，與北京清廷形成長期南北對峙。
**Story beat (zh-CN):** 公元 1853 年 3 月，太平军沿长江东进攻克南京，改称天京作为都城，与北京清廷形成长期南北对峙。
**Story beat (en):** In March 1853 Taiping armies advanced down the Yangtze and captured Nanjing, renaming it Tianjing as their capital and creating a prolonged north–south standoff.

**Characters and references**

- 洪秀全 — `hong-xiuquan.jpg` — yellow-crimson headwrap and robe, NO queue.
- Supporting: unnamed Taiping guards lining city walls and river junks along the wide Yangtze.

**Dialogue / overlay cue:** Narration only. Gate plaques and flags stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Hong Xiuquan standing tall before monumental stone city walls.
- **Centre / right:** broad Yangtze river filled with wooden troop boats under sweeping clouds.
- Ochre, crimson, and slate-blue river haze.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 3 — 曾國藩湖南辦湘軍 / Raising the Xiang Army

**File:** `public/images/comics/taiping-hongxiuquan-zengguofan/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 同年，曾國藩依靠湖南地方關係招募湘軍、組建水師並籌措糧餉，反映清廷愈益倚靠地方武裝平亂。
**Story beat (zh-CN):** 同年，曾国藩依靠湖南地方关系招募湘军、组建水师并筹措粮饷，反映清廷愈益倚靠地方武装平乱。
**Story beat (en):** That same year Zeng Guofan drew on Hunan local networks to raise the Xiang Army, build river gunboats, and gather regional funds—showing the court’s growing reliance on provincial armies.

**Characters and references**

- 曾國藩 — `zeng-guofan.jpg` — broad stern square face, black silk skullcap (*guapimao*), austere dark charcoal-indigo *changshan* and riding jacket.
- Supporting: unnamed Hunan recruits drilling on a foggy riverbank beside modest wooden gunboats.

**Dialogue / overlay cue:** Narration only. Flags and muster sheets stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Zeng Guofan observing recruitment quietly from a river camp terrace.
- **Centre / right:** neat drills beside fog-wrapped riverboats in Hunan.
- Austere charcoal-indigo and misty river grey.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 4 — 天京內訌與攻佔安慶 / Internal rift and fall of Anqing

**File:** `public/images/comics/taiping-hongxiuquan-zengguofan/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1856 年天京事變令太平天國元氣大傷。1861 年湘軍水陸並進攻佔安慶，逐步收緊對天京的包圍。
**Story beat (zh-CN):** 公元 1856 年天京事变令太平天国元气大伤。1861 年湘军水陆并进攻占安庆，逐步收紧对天京的包围。
**Story beat (en):** The 1856 Tianjing internal rift badly weakened the Taiping leadership. By 1861 Zeng Guofan’s land and river forces captured Anqing, tightening the ring around Tianjing.

**Characters and references**

- 曾國藩 — `zeng-guofan.jpg` — austere skullcap and charcoal-indigo coat.
- Supporting: unnamed Xiang river vessels and land columns advancing beside mist-draped Anqing walls (zero gore).

**Dialogue / overlay cue:** Narration only. No battle carnage or graphic clashes.

**Scene and staging (left / centre / right)**

- **Left:** Zeng Guofan studying a blank river-bend chart inside a tent opening.
- **Centre / right:** distant stone ramparts of Anqing surrounded by quiet drifting smoke and gunboats.
- Subdued cool slate, charcoal, and faint ochre lantern glow.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 5 — 天京陷落與督撫權重 / End of Taiping, rise of governors

**File:** `public/images/comics/taiping-hongxiuquan-zengguofan/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1864 年 7 月湘軍攻陷天京，太平天國覆亡。戰後地方督撫掌握了更多兵權與財權，影響晚清政治格局。
**Story beat (zh-CN):** 公元 1864 年 7 月湘军攻陷天京，太平天国覆亡。战后地方督抚掌握了更多兵权与财权，影响晚清政治格局。
**Story beat (en):** In July 1864 Xiang troops captured Tianjing, ending the Taiping movement. In its wake, provincial governors held expanded military and fiscal authority, reshaping late-Qing politics.

**Characters and references**

- 曾國藩 — `zeng-guofan.jpg` — calm sombre expression before distant Nanjing walls (do NOT show Hong Xiuquan alive — he died shortly before the fall).
- Supporting: unnamed officials and guards standing silently amid settled dust.

**Dialogue / overlay cue:** Narration only. Classroom-safe — zero corpses or fire deaths.

**Scene and staging (left / centre / right)**

- **Left:** Zeng Guofan gazing solemnly across a hushed courtyard.
- **Centre / right:** tall weathered walls of Nanjing under clearing overcast sky.
- Restrained charcoal, parchment, and pale-blue wash.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.
