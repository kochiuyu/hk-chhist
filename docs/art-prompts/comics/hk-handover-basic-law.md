# Comic panel spec — `hk-handover-basic-law`

中英談判、《基本法》與香港回歸：鄧小平、戴卓爾夫人與董建華（1982–1997 年） / Sino-British Talks, Basic Law, and the 1997 Handover: Deng Xiaoping, Margaret Thatcher, and Tung Chee-hwa (1982–1997)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s3-portraits-spec.md`](../portraits/s3-portraits-spec.md).

## Prerequisite

All canonical S3 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure. Keep `mao-zedong.jpg` (1930s–40s Yan'an) and `mao-zedong-prc.jpg` (1950s–60s PRC) strictly separated by era.

Required references for this strip:

- `public/images/figures/deng-xiaoping.jpg` — Architect of Reform & Opening (70s), compact resolute older face, warm shrewd intelligent eyes, short cropped salt-and-pepper hair, clean-shaven, dark charcoal-brown or muted grey tailored Zhongshan suit (zero badges or pins).
- `public/images/figures/margaret-thatcher.jpg` — British Prime Minister visiting China (50s–60s), composed dignified European woman's face, structured softly curled blonde-grey hair, pearl earrings and single modest strand of pearls, tailored royal-slate-blue wool suit jacket with pale silk blouse bow (zero emblem brooches).
- `public/images/figures/tung-chee-hwa.jpg` — First Chief Executive of HKSAR (late 50s–60s; *living figure — dignified textbook portrayal*), calm polite fuller oval face, gentle composed smile, neat short greying-silver hair, clean-shaven, dark slate-navy Western suit, white shirt, muted silk tie (zero lapel pins or emblems).

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `deng-xiaoping` | 鄧小平 / Deng Xiaoping | `public/images/figures/deng-xiaoping.jpg` | 提出「一國兩制」並參與香港前途問題決策 |
| `margaret-thatcher` | 戴卓爾夫人（撒切爾） / Margaret Thatcher | `public/images/figures/margaret-thatcher.jpg` | 1982 年訪華展開香港前途談判的英國首相 |
| `tung-chee-hwa` | 董建華 / Tung Chee-hwa | `public/images/figures/tung-chee-hwa.jpg` | 香港特別行政區首任行政長官（1997 年就職） |

Every figure ID above exists in `src/data/s3/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/hk-handover-basic-law/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/hk-handover-basic-law/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/hk-handover-basic-law/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/hk-handover-basic-law/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/hk-handover-basic-law/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/hk-handover-basic-law/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s3/comics.json` is wired later, store site-relative paths `images/comics/hk-handover-basic-law/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `reform-opening` / `handover-basic-law`, timeline `talks-1982`, `joint-1984`, `handover-basic-law-1985`, `basic-law-1990`, `first-ce-appointment`, `handover-1997`, and the referenced figure profiles in `src/data/s3/figures.json`. In September 1982 British Prime Minister Margaret Thatcher visited Beijing and met Deng Xiaoping to open talks on Hong Kong's future under 'One Country, Two Systems'. The Sino-British Joint Declaration was signed on 19 December 1984 (note: Zhao Ziyang and Margaret Thatcher signed for the governments while Deng Xiaoping attended — do NOT invent an uncatalogued figureId for Zhao Ziyang!). The Basic Law Drafting Committee formed in June 1985; the Basic Law was promulgated on 4 April 1990. Tung Chee-hwa was appointed first Chief Executive in December 1996 (living figure — dignified textbook portrayal) and took office on 1 July 1997. STRICTLY zero flags/emblems/lapel pins/text/neon signs.

## GitHub handoff

Generate this strip on wave branch `art/s3-comics`, or on per-comic branch `art/comic-hk-handover-basic-law` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s3-prompts-log.md`.

---

## Panel 1 — 1982 年香港前途會談 / 1982 talks open in Beijing

**File:** `public/images/comics/hk-handover-basic-law/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1982 年 9 月，英國首相戴卓爾夫人訪華，與鄧小平就香港前途展開談判，中方闡明以「一國兩制」解決問題的方針。
**Story beat (zh-CN):** 公元 1982 年 9 月，英国首相撒切尔夫人访华，与邓小平就香港前途展开谈判，中方阐明以「一国两制」解决问题的方针。
**Story beat (en):** In September 1982 British Prime Minister Margaret Thatcher visited Beijing and met Deng Xiaoping, opening negotiations on Hong Kong’s future under ‘One Country, Two Systems’.

**Characters and references**

- 鄧小平 — `deng-xiaoping.jpg` — left, compact 70s Chinese leader in dark charcoal Zhongshan suit (zero pins).
- 戴卓爾夫人（撒切爾） — `margaret-thatcher.jpg` — right, European woman, blonde-grey structured hair, single pearl strand, tailored royal-slate-blue suit jacket with pale blouse bow (zero emblem brooches).
- Supporting: calm neutral reception hall armchairs, porcelain teacups, and distant draped curtains.

**Dialogue / overlay cue:** Narration only. Zero flags, zero emblems, zero slogans.

**Scene and staging (left / centre / right)**

- **Left:** Deng Xiaoping gesturing calmly beside a low wooden side table.
- **Right:** Margaret Thatcher listening attentively in upright formal posture.
- Neutral respectful textbook diplomacy.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 2 — 《中英聯合聲明》簽署 / Signing the Joint Declaration

**File:** `public/images/comics/hk-handover-basic-law/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 經多輪談判，中英雙方於公元 1984 年 12 月 19 日在北京正式簽署《中英聯合聲明》，確定 1997 年 7 月 1 日香港回歸安排。
**Story beat (zh-CN):** 经多轮谈判，中英双方于公元 1984 年 12 月 19 日在北京正式签署《中英联合声明》，确定 1997 年 7 月 1 日香港回归安排。
**Story beat (en):** After extensive negotiations, China and Britain signed the Sino-British Joint Declaration in Beijing on 19 December 1984, setting out Hong Kong’s 1 July 1997 handover.

**Characters and references**

- 鄧小平 — `deng-xiaoping.jpg` — standing calmly behind the signing table observing.
- 戴卓爾夫人（撒切爾） — `margaret-thatcher.jpg` — seated at the long table signing a blank bound folder.
- Supporting: unnamed senior Chinese and British officials at the opposite seat (do NOT invent a `figureId` for Zhao Ziyang).

**Dialogue / overlay cue:** Narration only. ZERO flags, ZERO national emblems, ZERO text on folders or walls.

**Scene and staging (left / centre / right)**

- **Left:** Deng Xiaoping standing quietly alongside unnamed officials in dark suits.
- **Right:** Margaret Thatcher signing a completely blank leather-bound folio across a draped table.
- Even calm chandelier warmth and muted slate shadows.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 3 — 起草與頒布《基本法》 / Drafting and promulgating the Basic Law

**File:** `public/images/comics/hk-handover-basic-law/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1985 年 6 月基本法起草委員會成立，經多年諮詢與修訂，公元 1990 年 4 月 4 日《香港特別行政區基本法》正式頒布。
**Story beat (zh-CN):** 公元 1985 年 6 月基本法起草委员会成立，经多年咨询与修订，公元 1990 年 4 月 4 日《香港特别行政区基本法》正式颁布。
**Story beat (en):** Formed in June 1985, the Basic Law Drafting Committee consulted widely for nearly five years before the Basic Law of the Hong Kong SAR was promulgated on 4 April 1990.

**Characters and references**

- No named historical figure (`figureId` none).
- Supporting: unnamed Mainland and Hong Kong legal/civic committee members (varied ages, men and women) conferring thoughtfully around a round table with blank bound drafts overlooking misty harbour hills.

**Dialogue / overlay cue:** Narration only. Book covers, papers, and wall plaques stay completely blank.

**Scene and staging (left / centre / right)**

- **Left / centre / right:** balanced semicircular conference table in bright airy room overlooking distant Victoria Harbour skyline.
- Calm ivory, slate-blue, and muted burgundy palette.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- No named nameplate.

---

## Panel 4 — 籌備特區與首任行政長官 / Preparing for the SAR

**File:** `public/images/comics/hk-handover-basic-law/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1996 年 12 月，董建華經推選委員會選出並獲中央人民政府任命為首任行政長官，展開香港特區成立前的各項籌備工作。
**Story beat (zh-CN):** 公元 1996 年 12 月，董建华经推选委员会选举并获中央人民政府任命为首任行政长官，展开香港特区成立前的各项筹备工作。
**Story beat (en):** In December 1996 Tung Chee-hwa was elected by the Selection Committee and appointed by the Central People’s Government as the first Chief Executive, leading final preparations for the HKSAR.

**Characters and references**

- 董建華 — `tung-chee-hwa.jpg` — *living figure, dignified textbook portrayal*: calm polite fuller oval face, gentle composed smile, neat short greying-silver hair, dark slate-navy Western suit and muted silk tie (**zero lapel pins or emblems**).
- Supporting: unnamed Hong Kong civic planners and staff holding blank folders beside tall office glass.

**Dialogue / overlay cue:** Narration only. Zero logos, pins, or flags.

**Scene and staging (left / centre / right)**

- **Left:** Tung Chee-hwa speaking calmly beside a glass-walled room.
- **Centre / right:** Hong Kong harbour hills and neat high-rise blocks in serene afternoon mist.
- Understated slate-navy, parchment, and misty blue.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 5 — 1997 年 7 月 1 日香港回歸 / Hong Kong handover, 1 July 1997

**File:** `public/images/comics/hk-handover-basic-law/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1997 年 7 月 1 日，香港回歸祖國，香港特別行政區成立。董建華宣誓就任首任行政長官，維港兩岸燈火映照新篇章。
**Story beat (zh-CN):** 公元 1997 年 7 月 1 日，香港回归祖国，香港特别行政区成立。董建华宣誓就任首任行政长官，维港两岸灯火映照新篇章。
**Story beat (en):** On 1 July 1997 Hong Kong returned to China and the Hong Kong SAR was established. Tung Chee-hwa took office as first Chief Executive as Victoria Harbour shone into a new chapter.

**Characters and references**

- 董建華 — `tung-chee-hwa.jpg` — calm dignified understated slate-navy suit, white shirt, muted tie (**zero lapel pins, zero emblems**).
- Supporting: serene architectural harbour silhouettes and quiet twilight attendees standing respectfully in background.

**Dialogue / overlay cue:** Narration only. **STRICTLY zero national/SAR flags, zero bauhinia/emblems, zero text or banners**.

**Scene and staging (left / centre / right)**

- **Left:** Tung Chee-hwa standing poised beside a sleek curved waterfront terrace.
- **Centre / right:** sweeping twilight panorama of illuminated Victoria Harbour and mountain ridge silhouette.
- Dignified deep harbour slate, warm amber lights, and calm evening wash.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.
