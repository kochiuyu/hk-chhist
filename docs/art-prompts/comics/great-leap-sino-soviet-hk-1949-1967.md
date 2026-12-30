# Comic panel spec — `great-leap-sino-soviet-hk-1949-1967`

移民來港、大躍進、蘇聯撤專家與六七反思（1949–1967 年） / Migration to HK, Great Leap, Soviet Withdrawal, and 1967 (1949–1967)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s3-wave2-portraits-spec.md`](../portraits/s3-wave2-portraits-spec.md).

## Prerequisite

All canonical S3 portraits below are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel.

Required references for this strip:

- `public/images/figures/liu-shaoqi.jpg` — 劉少奇 — Senior PRC leader (60s), slender dignified face, combed silver-white hair, plain dark navy-grey high-collared tunic (zero badges/pins).
- `public/images/figures/zhou-enlai.jpg` — 周恩來 — PRC Premier & diplomat (50s–60s), composed lean face, prominent dark brows, plain dark charcoal high-collared tunic (zero badges/pins).

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `liu-shaoqi` | 劉少奇 / Liu Shaoqi | `public/images/figures/liu-shaoqi.jpg` | 經濟困難時期參與調整政策與工業恢復 |
| `zhou-enlai` | 周恩來 / Zhou Enlai | `public/images/figures/zhou-enlai.jpg` | 蘇聯撤專家後協調對外關係與國內技術自力 |

Every figure ID above exists in `src/data/s3/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/great-leap-sino-soviet-hk-1949-1967/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/great-leap-sino-soviet-hk-1949-1967/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/great-leap-sino-soviet-hk-1949-1967/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/great-leap-sino-soviet-hk-1949-1967/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/great-leap-sino-soviet-hk-1949-1967/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/great-leap-sino-soviet-hk-1949-1967/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s3/comics.json` is wired later, store site-relative paths `images/comics/great-leap-sino-soviet-hk-1949-1967/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1–S3 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, scrolls, books, banknotes, clay type blocks, treaties, globes, newspapers, ships, monuments, signs, and plaques stay **completely blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
- **S3 neutral textbook rule:** strictly **NO flags, NO five-pointed stars, NO party emblems, NO military rank badges, NO lapel pins, NO propaganda sunbeams or glowing haloes**.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, merchants, sailors, students) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
- Classroom-safe: **no graphic blood, gore, shootings, bombings, torture, suicides, or executions**. Battle or crisis scenes stay dignified, showing dust, smoke, shelter, maps, or calm resolve.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.

These S3 Wave 2 strips are not yet wired in `src/data/s3/comics.json`. The zone notes below are drafting guides for generation, not locked overlay coordinates.

## Historical grounding

Grounded in `prc-to-1978` / `hk-since-1949`, `founding-socialism`, `foreign-policy`, timeline `hk-refugees-1949`, `founding-socialism-1958`, `foreign-policy-1960`, `hk-since-1949-1967`, and S3 portrait specs. After 1949 large waves of mainland migrants moved to Hong Kong, bringing vital labour while straining housing and social services. In 1958 the Great Leap Forward and people's communes raised unrealistic quotas and disrupted production, worsening subsequent grain shortages. In July–August 1960 the Soviet Union withdrew specialists from China, halting cooperative projects and deepening the split. From May to December 1967 the Hong Kong riots caused casualties and unrest, prompting the colonial government to focus more closely on livelihoods and community communication. **STRICTLY CLASSROOM-SAFE & NEUTRAL:** NO bombs, riots, street violence, gore, flags, emblems, stars, or pins!

## GitHub handoff

Generate this strip on wave branch `art/s3-wave2-comics`, or on per-comic branch `art/comic-great-leap-sino-soviet-hk-1949-1967` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s3-wave2-prompts-log.md`.

---

## Panel 1 — 內地人口移居香港 / Mainland migration after 1949

**File:** `public/images/comics/great-leap-sino-soviet-hk-1949-1967/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1949 年後，大批內地居民移居香港，為香港製造業帶來充足勞動力，亦加重了房屋、醫療與教育等社會服務壓力。
**Story beat (zh-CN):** 公元 1949 年后，大批内地居民移居香港，为香港制造业带来充足劳动力，亦加重了房屋、医疗与教育等社会服务压力。
**Story beat (en):** After 1949 large numbers moved from the mainland to Hong Kong, supplying industrial labour while straining housing and public services.

**Characters and references**

- Supporting: unnamed 1950s families carrying suitcases and plain cloth bundles walking up Kowloon hillside footpaths overlooking early low-rise harbour flats.

**Dialogue / overlay cue:** Narration only. Zero flags or readable shop signs.

**Scene and staging (left / centre / right)**

- **Left / centre:** varied families climbing stone steps beside modest hillside timber dwellings.
- **Right:** misty Victoria Harbour dotted with wooden lighters and industrial chimneys.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 大躍進與人民公社化 / Great Leap Forward and communes

**File:** `public/images/comics/great-leap-sino-soviet-hk-1949-1967/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1958 年推行大躍進與人民公社化，高指標、浮誇風氣與勞力錯配嚴重擾亂工農業生產，加劇隨後的糧食危機。
**Story beat (zh-CN):** 公元 1958 年推行大跃进与人民公社化，高指标、浮夸风气与劳力错配严重扰乱工农业生产，加剧随后的粮食危机。
**Story beat (en):** In 1958 the Great Leap Forward and people’s communes introduced unrealistic targets and misallocated labour, disrupting production and worsening grain shortages.

**Characters and references**

- Supporting: unnamed rural workers tending small brick backyard furnaces beneath heavy overcast sky while neighbouring grain fields sit untended.

**Dialogue / overlay cue:** Narration only. Sober neutral documentary mood; zero propaganda sunbeams/banners/emblems/gore.

**Scene and staging (left / centre / right)**

- **Left:** tired villagers hauling baskets beside smoky plain brick kilns.
- **Right:** flat grey-ochre farmland awaiting harvest under heavy clouds.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 蘇聯撤走在華專家 / Soviet specialists withdrawn, 1960

**File:** `public/images/comics/great-leap-sino-soviet-hk-1949-1967/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1960 年 7 至 8 月，蘇聯撤走在華專家，部分合作工程被迫中斷，中國須自行籌劃技術與設備，兩國關係持續惡化。
**Story beat (zh-CN):** 公元 1960 年 7 至 8 月，苏联撤走在华专家，部分合作工程被迫中断，中国须自行筹划技术与设备，两国关系持续恶化。
**Story beat (en):** In July–August 1960 the Soviet Union withdrew specialists from China, halting joint projects and straining bilateral ties as China adapted independently.

**Characters and references**

- 周恩來 — `zhou-enlai.jpg` — plain dark charcoal tunic (zero pins).
- Supporting: unnamed Soviet engineers carrying plain leather suitcases toward a waiting steam train while Chinese technicians hold blank blueprints beside idle factory frames.

**Dialogue / overlay cue:** Narration only. Blueprints, train signs, and station boards completely blank; zero flags/stars.

**Scene and staging (left / centre / right)**

- **Left:** departing engineers silhouetted beside grey train platform.
- **Right:** Zhou Enlai conferring calmly with Chinese engineers beside blank industrial drawings.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 國民經濟調整時期 / Early-1960s economic adjustment

**File:** `public/images/comics/great-leap-sino-soviet-hk-1949-1967/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 經歷三年經濟困難後，劉少奇等人協助調整政策、調低指標並恢復農業與工業秩序，民生逐步回穩。
**Story beat (zh-CN):** 经历三年经济困难后，刘少奇等人协助调整政策、调低指标并恢复农业与工业秩序，民生逐步回稳。
**Story beat (en):** Following severe economic hardship, leaders including Liu Shaoqi helped lower production targets and restore agricultural and industrial order.

**Characters and references**

- 劉少奇 — `liu-shaoqi.jpg` — silver-white hair, plain dark navy-grey tunic (zero badges/pins).
- Supporting: unnamed factory mechanics inspecting looms and farmers sorting modest grain sacks.

**Dialogue / overlay cue:** Narration only. Zero banners, stars, or text.

**Scene and staging (left / centre / right)**

- **Left:** Liu Shaoqi checking calm blank ledgers in sunlit workshop.
- **Right:** quiet orderly harvest courtyard lit by soft autumn light.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 1967 年後香港加強民生溝通 / Hong Kong post-1967 livelihood focus

**File:** `public/images/comics/great-leap-sino-soviet-hk-1949-1967/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 1967 年香港發生「六七暴動」，衝突與襲擊造成傷亡。事件過後，港府更加重視房屋、福利與地區溝通，以紓緩社會矛盾。
**Story beat (zh-CN):** 1967 年香港发生“六七暴动”，冲突与袭击造成伤亡。事件过后，港府更加重视房屋、福利与地区沟通，以纾缓社会矛盾。
**Story beat (en):** After the 1967 riots caused casualties and unrest in Hong Kong, the government paid closer attention to public housing, welfare, and neighbourhood communication.

**Characters and references**

- Supporting: unnamed late-1960s Hong Kong residents, elders, and civic liaison officers talking calmly outside a concrete public-housing estate courtyard (zero bombs, riots, police batons, or violence).

**Dialogue / overlay cue:** Narration only. Classroom-safe documentary reflection; zero readable signs, flags, or emblems.

**Scene and staging (left / centre / right)**

- **Left:** civic liaison officers listening attentively with clipboards in hand (blank pages).
- **Right:** early multi-storey Hong Kong public-housing blocks and bustling calm street market.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
