# Comic panel spec — `reform-opening-hk-prd`

改革開放起步與港商北上：鄧小平、麥理浩與霍英東（1978–1992 年） / Reform & Opening and Hong Kong’s Role: Deng Xiaoping, Murray MacLehose, and Henry Fok (1978–1992)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s3-portraits-spec.md`](../portraits/s3-portraits-spec.md).

## Prerequisite

All canonical S3 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure. Keep `mao-zedong.jpg` (1930s–40s Yan'an) and `mao-zedong-prc.jpg` (1950s–60s PRC) strictly separated by era.

Required references for this strip:

- `public/images/figures/deng-xiaoping.jpg` — Architect of Reform & Opening (70s), compact resolute older face, warm shrewd intelligent eyes, short cropped salt-and-pepper hair, clean-shaven, dark charcoal-brown or muted grey tailored Zhongshan suit (zero badges or pins).
- `public/images/figures/murray-maclehose.jpg` — Hong Kong Governor visiting Beijing in 1979 (60s), tall dignified Scottish diplomat, fair complexion, neatly parted silver-grey hair, clean-shaven, charcoal-navy British single-breasted suit, white shirt, muted striped silk tie.
- `public/images/figures/henry-fok.jpg` — Hong Kong businessman (60s), warm approachable composed Cantonese face, neat receding dark-grey hair, clean-shaven, dark navy Western business suit, white shirt, muted burgundy-patterned tie.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `deng-xiaoping` | 鄧小平 / Deng Xiaoping | `public/images/figures/deng-xiaoping.jpg` | 推動十一屆三中全會改革開放及 1992 年南方談話 |
| `murray-maclehose` | 麥理浩 / Murray MacLehose | `public/images/figures/murray-maclehose.jpg` | 1979 年訪京與鄧小平會面的香港總督 |
| `henry-fok` | 霍英東 / Henry Fok Ying-tung | `public/images/figures/henry-fok.jpg` | 參與興建廣州白天鵝賓館的香港商人 |

Every figure ID above exists in `src/data/s3/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/reform-opening-hk-prd/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/reform-opening-hk-prd/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/reform-opening-hk-prd/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/reform-opening-hk-prd/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/reform-opening-hk-prd/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/reform-opening-hk-prd/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s3/comics.json` is wired later, store site-relative paths `images/comics/reform-opening-hk-prd/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `reform-opening` / `reform-measures`, `hk-reform-role`, timeline `reform-measures-1978`, `reform-1978`, `maclehose-beijing`, `through-train`, `sez-1980`, `white-swan-hotel`, `hk-reform-role-1985`, `reform-measures-1992`, and the referenced figure profiles in `src/data/s3/figures.json`. In November 1978 farmers began contracting output to households; in December 1978 the Third Plenum launched Reform and Opening led by Deng Xiaoping. In March 1979 Hong Kong Governor Murray MacLehose met Deng Xiaoping in Beijing, raising the New Territories land-lease expiry; the Kowloon–Canton through train resumed on 4 April 1979. Special Economic Zones were established in 1980. Hong Kong businessman Henry Fok partnered with Guangdong to build Guangzhou's White Swan Hotel (opened Feb 1983), and by ~1985 'front shop, back factory' linked Hong Kong with Pearl River Delta factories. In Jan–Feb 1992 Deng Xiaoping's Southern Tour accelerated reform. Zero slogans, zero billboards, zero pins/flags.

## GitHub handoff

Generate this strip on wave branch `art/s3-comics`, or on per-comic branch `art/comic-reform-opening-hk-prd` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s3-prompts-log.md`.

---

## Panel 1 — 十一屆三中全會與包產到戶 / Third Plenum and household farming

**File:** `public/images/comics/reform-opening-hk-prd/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1978 年 11 月農戶試行包產到戶，12 月十一屆三中全會召開，改革開放正式起步，農戶與企業漸獲更多生產選擇。
**Story beat (zh-CN):** 公元 1978 年 11 月农户试行包产到户，12 月十一届三中全会召开，改革开放正式起步，农户与企业渐获更多生产选择。
**Story beat (en):** In November 1978 farmers began piloting household output contracts, and in December the Third Plenum launched Reform and Opening under Deng Xiaoping, widening choices for farms and enterprises.

**Characters and references**

- 鄧小平 — `deng-xiaoping.jpg` — compact resolute 70s face, shrewd warm eyes, short salt-and-pepper hair, dark charcoal-brown tailored Zhongshan suit (zero pins).
- Supporting: unnamed rural farmers harvesting golden rice plots across open sunlit fields.

**Dialogue / overlay cue:** Narration only. Zero wall slogans, banners, or badges.

**Scene and staging (left / centre / right)**

- **Left:** Deng Xiaoping standing calmly beside a sunlit architectural colonnade.
- **Centre / right:** bright terraced farmland with smiling farm families gathering sheaves.
- Warm dawn ochre gold and neutral charcoal-brown.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 2 — 麥理浩訪京與直通車復通 / MacLehose visits Beijing

**File:** `public/images/comics/reform-opening-hk-prd/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1979 年 3 月，港督麥理浩在北京會見鄧小平，提出新界地契期限問題。翌月廣九直通客車恢復行駛，兩地往來更趨頻密。
**Story beat (zh-CN):** 公元 1979 年 3 月，港督麦理浩在北京会见邓小平，提出新界地契期限问题。翌月广九直通客车恢复行驶，两地往来更趋频密。
**Story beat (en):** In March 1979 Hong Kong Governor Murray MacLehose met Deng Xiaoping in Beijing to raise the New Territories lease expiry. The next month the Kowloon–Canton through train resumed.

**Characters and references**

- 鄧小平 — `deng-xiaoping.jpg` — left, compact 70s Chinese leader in dark Zhongshan suit.
- 麥理浩 — `murray-maclehose.jpg` — right, tall silver-haired Scottish diplomat in charcoal-navy British suit, white shirt, muted striped tie.
- Supporting: quiet diplomatic armchairs and teacups (zero flags/signs).

**Dialogue / overlay cue:** Narration only. Dignified respectful diplomatic meeting; zero text.

**Scene and staging (left / centre / right)**

- **Left:** Deng Xiaoping seated upright in calm conversation.
- **Right:** noticeably taller Murray MacLehose leaning politely forward beside a low tea table.
- Crisp height and attire contrast, neutral warm hall light.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 3 — 設立經濟特區 / Special Economic Zones

**File:** `public/images/comics/reform-opening-hk-prd/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1980 年，國家設立深圳等經濟特區，試行吸引外資與新管理模式的政策，沿海港口與工廠隨之迅速興起。
**Story beat (zh-CN):** 公元 1980 年，国家设立深圳等经济特区，试行吸引外资与新管理模式的政策，沿海港口与工厂随之迅速兴起。
**Story beat (en):** In 1980 Special Economic Zones including Shenzhen opened to attract overseas investment and test new management, spurring rapid growth in coastal docks and factories.

**Characters and references**

- 鄧小平 — `deng-xiaoping.jpg` — standing calmly overlooking coastal construction from a hillside terrace.
- Supporting: unnamed engineers, crane operators, and early container docks rising beside muddy bays.

**Dialogue / overlay cue:** Narration only. ZERO billboards, ZERO slogans, ZERO logos on cranes or buildings.

**Scene and staging (left / centre / right)**

- **Left:** Deng Xiaoping observing intently beside simple metal railing.
- **Centre / right:** emerging coastal skyline of scaffolding, harbour cranes, and low factory blocks against morning haze.
- Hopeful parchment dawn, slate harbour, and ochre steel.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 4 — 霍英東與白天鵝賓館（「前店後廠」） / White Swan Hotel and Pearl River Delta

**File:** `public/images/comics/reform-opening-hk-prd/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 香港商人霍英東與廣東合作興建白天鵝賓館（1983 年開業），引進設計與服務培訓；約 1985 年起，珠三角逐步形成「前店後廠」分工。
**Story beat (zh-CN):** 香港商人霍英东与广东合作兴建白天鹅宾馆（1983 年开业），引进设计与服务培训；约 1985 年起，珠三角逐步形成「前店后厂」分工。
**Story beat (en):** Hong Kong businessman Henry Fok partnered with Guangdong on Guangzhou’s White Swan Hotel (opened 1983), sharing design and training, while ‘front shop, back factory’ linked Hong Kong with Delta workshops.

**Characters and references**

- 霍英東 — `henry-fok.jpg` — warm approachable 60s Cantonese face, receding dark-grey hair, dark navy Western suit and burgundy-patterned tie.
- Supporting: unnamed hotel staff in tidy plain jackets beside a bright Pearl River atrium window overlooking ferries.

**Dialogue / overlay cue:** Narration only. Zero hotel signage or text anywhere.

**Scene and staging (left / centre / right)**

- **Left:** Henry Fok conversing warmly with young hospitality trainees.
- **Centre / right:** airy modern riverside hotel windows looking across the Pearl River toward modest docks and workshops.
- Warm ivory atrium, navy suit, and river slate-blue.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 5 — 1992 年南方談話 / 1992 Southern Tour

**File:** `public/images/comics/reform-opening-hk-prd/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1992 年初，鄧小平視察南方並發表談話，重申持續改革開放，推動沿海經濟與港粵合作進一步提速。
**Story beat (zh-CN):** 公元 1992 年初，邓小平视察南方并发表谈话，重申持续改革开放，推动沿海经济与港粤合作进一步提速。
**Story beat (en):** In early 1992 Deng Xiaoping’s Southern Tour reaffirmed reform and opening, accelerating coastal development and economic integration between Hong Kong and Guangdong.

**Characters and references**

- 鄧小平 — `deng-xiaoping.jpg` — older dignified 1992 posture, calm warm smile, muted grey Zhongshan suit.
- Supporting: bright modern coastal towers, harbour shipping lanes, and unnamed onlookers in crisp 1990s attire.

**Dialogue / overlay cue:** Narration only. Zero billboards, neon signs, or slogans.

**Scene and staging (left / centre / right)**

- **Left:** Deng Xiaoping standing gracefully along a sunlit southern waterfront promenade.
- **Centre / right:** busy modern harbour bay framed by clean high-rises and container ships.
- Uplifting golden-ochre and crisp coastal blue.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.
