# Comic panel spec — `three-campaigns-beiping-peace`

三大戰役與北平和平協議：林彪與傅作義（1948–1949 年） / The Three Major Campaigns and Peaceful Handover of Beiping: Lin Biao and Fu Zuoyi (1948–1949)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s3-portraits-spec.md`](../portraits/s3-portraits-spec.md).

## Prerequisite

All canonical S3 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure. Keep `mao-zedong.jpg` (1930s–40s Yan'an) and `mao-zedong-prc.jpg` (1950s–60s PRC) strictly separated by era.

Required references for this strip:

- `public/images/figures/lin-biao.jpg` — Northeast Field Army commander (early 40s), narrower gaunt pale face, plain olive-grey fur-earflap winter field cap (zero stars or badges), unadorned faded khaki-grey padded winter greatcoat with fleece collar.
- `public/images/figures/fu-zuoyi.jpg` — Veteran northern garrison commander (50s), broad solid weary face, deep forehead creases, clean-shaven, cropped greying hair, plain muted brown-grey heavy wool military overcoat (zero insignia).

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `lin-biao` | 林彪 / Lin Biao | `public/images/figures/lin-biao.jpg` | 遼瀋戰役時任東北野戰軍司令員，1948 年攻佔錦州 |
| `fu-zuoyi` | 傅作義 / Fu Zuoyi | `public/images/figures/fu-zuoyi.jpg` | 1949 年 1 月接受北平和平協議的華北守軍統帥 |

Every figure ID above exists in `src/data/s3/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/three-campaigns-beiping-peace/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/three-campaigns-beiping-peace/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/three-campaigns-beiping-peace/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/three-campaigns-beiping-peace/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/three-campaigns-beiping-peace/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/three-campaigns-beiping-peace/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s3/comics.json` is wired later, store site-relative paths `images/comics/three-campaigns-beiping-peace/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `civil-war` / `civil-war-overview`, timeline `civil-war-overview-1948`, `jinzhou-capture`, `huaihai-battle`, `tianjin-assault`, `beiping-agreement`, `civil-war-overview-1949`, `civil-war-overview-1949-2`, and the referenced figure profiles in `src/data/s3/figures.json`. From September 1948 to January 1949, the Liaoshen, Huaihai, and Pingjin campaigns transformed the military balance. Lin Biao and Luo Ronghuan led the Northeast Field Army to capture Jinzhou (15 October 1948), severing rail links to North China, before entering Shanhai Pass for Pingjin. After Tianjin fell (15 January 1949), North China commander Fu Zuoyi accepted a peaceful settlement for Beiping (31 January 1949), sparing the historic city heavy street fighting. Peace talks broke down on 20 April 1949; PLA forces crossed the Yangtze and took Nanjing (23 April), and in December 1949 the ROC government relocated to Taiwan. Strictly neutral, zero red stars, zero KMT emblems, zero flags, zero gore.

## GitHub handoff

Generate this strip on wave branch `art/s3-comics`, or on per-comic branch `art/comic-three-campaigns-beiping-peace` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s3-prompts-log.md`.

---

## Panel 1 — 遼瀋戰役與攻佔錦州 / Liaoshen and Jinzhou

**File:** `public/images/comics/three-campaigns-beiping-peace/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1948 年 10 月 15 日，林彪等指揮東北野戰軍攻佔錦州，截斷東北國軍經山海關通往華北的鐵路，扭轉戰局。
**Story beat (zh-CN):** 公元 1948 年 10 月 15 日，林彪等指挥东北野战军攻占锦州，截断东北国军经山海关通往华北的铁路，扭转战局。
**Story beat (en):** On 15 October 1948 Lin Biao and the Northeast Field Army captured Jinzhou, cutting the rail corridor between Manchuria and North China and shifting the balance.

**Characters and references**

- 林彪 — `lin-biao.jpg` — early 40s narrower gaunt pale face, **plain olive-grey fur-earflap winter cap (zero stars or badges)**, faded khaki-grey padded greatcoat.
- Supporting: unnamed winter-clad troops advancing past misty steel railway tracks (zero gore, zero flags).

**Dialogue / overlay cue:** Narration only. Zero cap stars, zero flags, zero station signs.

**Scene and staging (left / centre / right)**

- **Left:** Lin Biao observing intently against chill Manchurian dusk.
- **Centre / right:** steel rail tracks and distant brick junction fading into cold autumn smoke.
- Dusty khaki-grey, iron slate, and cold dusk mist.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 2 — 部隊入關與三大戰役 / Entering North China

**File:** `public/images/comics/three-campaigns-beiping-peace/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 遼瀋戰役後，東北野戰軍入關參與平津戰役；同期淮海戰役在徐州一帶展開，三大戰役徹底改變雙方力量對比。
**Story beat (zh-CN):** 辽沈战役后，东北野战军入关参与平津战役；同期淮海战役在徐州一带展开，三大战役彻底改变双方力量对比。
**Story beat (en):** After Liaoshen, Northeast columns passed through Shanhai Pass for the Pingjin campaign while the Huaihai campaign unfolded near Xuzhou, reshaping the balance of forces.

**Characters and references**

- 林彪 — `lin-biao.jpg` — fur-earflap cap (zero stars) and heavy winter greatcoat.
- Supporting: unnamed long columns of padded-coat soldiers marching beneath an ancient mountain pass wall in light snow.

**Dialogue / overlay cue:** Narration only. Pass plaques and banners stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Lin Biao watching columns file steadily through misty stone archway.
- **Centre / right:** winding snow-dusted highway flanked by low winter hills.
- Crisp wintry charcoal, pale snow parchment, and khaki-grey.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 天津易手與北平圍城 / Decision at encircled Beiping

**File:** `public/images/comics/three-campaigns-beiping-peace/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1949 年 1 月 15 日天津失守後，駐守北平的傅作義面對重圍，思量如何避免古城及百姓陷入慘烈巷戰。
**Story beat (zh-CN):** 公元 1949 年 1 月 15 日天津失守后，驻守北平的傅作义面对重围，思量如何避免古城及百姓陷入惨烈巷战。
**Story beat (en):** After Tianjin fell on 15 January 1949, North China commander Fu Zuoyi surveyed encircled Beiping, weighing how to spare the ancient city destructive street fighting.

**Characters and references**

- 傅作義 — `fu-zuoyi.jpg` — 50s broad solid weary face, deep forehead creases, clean-shaven, cropped greying hair, plain brown-grey heavy wool overcoat (zero insignia).
- Supporting: distant quiet grey snow-dusted walls and tiled roofs of old Beiping.

**Dialogue / overlay cue:** Narration only. Zero insignia or flags; dignified restrained tone.

**Scene and staging (left / centre / right)**

- **Left:** Fu Zuoyi resting both hands solemnly on a cold stone wall parapet.
- **Centre / right:** sweeping calm rooftops and watchtowers of winter Beiping veiled in mist.
- Distinct broader brown-grey wool coat vs Lin Biao’s gaunt earflap cap.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 4 — 北平和平協議 / Peaceful handover of Beiping

**File:** `public/images/comics/three-campaigns-beiping-peace/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1949 年 1 月 31 日，傅作義接受和平協議。守軍分批出城接受改編，北平古城得以免受戰火破壞。
**Story beat (zh-CN):** 公元 1949 年 1 月 31 日，傅作义接受和平协议。守军分批出城接受改编，北平古城得以免受战火破坏。
**Story beat (en):** On 31 January 1949 Fu Zuoyi accepted a peaceful settlement. Garrison troops marched out in order for reorganization, sparing Beiping’s historic neighbourhoods from heavy combat.

**Characters and references**

- 傅作義 — `fu-zuoyi.jpg` — calm weary relief as he gazes past an open stone city gate.
- Supporting: unnamed orderly garrison troops exiting calmly while civilians stand safely behind shop eaves (zero flags or slogans).

**Dialogue / overlay cue:** Narration only. Gate plaques stay blank; zero celebratory propaganda banners.

**Scene and staging (left / centre / right)**

- **Left:** Fu Zuoyi standing quietly beside a tall weathered city gate pillar.
- **Centre / right:** wide snowy street with orderly exiting columns beneath clearing pale winter sky.
- Soft slate, parchment snow, and quiet ochre brick.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 5 — 渡江戰役與兩岸分治 / Yangtze crossing and separation

**File:** `public/images/comics/three-campaigns-beiping-peace/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 1949 年 4 月北平和談破裂，解放軍發動渡江戰役並進入南京。同年 12 月中華民國政府遷往台灣，形成兩岸分治。
**Story beat (zh-CN):** 1949 年 4 月北平和谈破裂，解放军发动渡江战役并进入南京。同年 12 月中华民国政府迁往台湾，形成两岸分治。
**Story beat (en):** After April 1949 peace talks broke down, PLA forces crossed the Yangtze and entered Nanjing. In December 1949 the ROC government relocated to Taiwan, beginning cross-strait separation.

**Characters and references**

- No named historical figure (`figureId` none).
- Supporting: unnamed river-crossing wooden sails drifting across the vast misty Yangtze at dawn (zero political flags, stars, or emblems).

**Dialogue / overlay cue:** Narration only. Neutral textbook overview.

**Scene and staging (left / centre / right)**

- **Left / centre:** broad sweeping river currents carrying silhouettes of plain wooden crossing boats.
- **Right:** distant misty shoreline fading into pale overcast dawn.
- Calm poetic slate-blue and parchment ink wash.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- No named nameplate.
