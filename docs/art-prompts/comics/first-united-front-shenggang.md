# Comic panel spec — `first-united-front-shenggang`

第一次國共合作與省港大罷工：孫中山、廖仲愷與鄧中夏（1924–1926 年） / First United Front and Canton–Hong Kong Strike: Sun Yat-sen, Liao Zhongkai, and Deng Zhongxia (1924–1926)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s3-portraits-spec.md`](../portraits/s3-portraits-spec.md).

## Prerequisite

All canonical S3 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure. Keep `mao-zedong.jpg` (1930s–40s Yan'an) and `mao-zedong-prc.jpg` (1950s–60s PRC) strictly separated by era.

Required references for this strip:

- `public/images/figures/sun-yat-sen.jpg` — Founding revolutionary statesman (50s), composed oval face, high forehead, neat trimmed dark moustache, short combed-back hair, classic dark slate-charcoal Zhongshan suit (zero badges or pins).
- `public/images/figures/liao-zhongkai.jpg` — Supportive KMT statesman (40s), gentle determined fuller face, round dark-rimmed spectacles, neat short dark moustache, dark charcoal-brown plain Zhongshan tunic (zero pins).
- `public/images/figures/deng-zhongxia.jpg` — Young labour-strike organizer (30s), earnest lean face, clean-shaven, slightly tousled dark hair, practical dark slate-blue coarse cotton collared worker jacket over pale open shirt.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `sun-yat-sen` | 孫中山 / Sun Yat-sen | `public/images/figures/sun-yat-sen.jpg` | 1924 年改組國民黨，推動聯俄容共（1925 年 3 月逝世） |
| `liao-zhongkai` | 廖仲愷 / Liao Zhongkai | `public/images/figures/liao-zhongkai.jpg` | 籌措黃埔軍校經費並支持工農運動（1925 年 8 月遇刺） |
| `deng-zhongxia` | 鄧中夏 / Deng Zhongxia | `public/images/figures/deng-zhongxia.jpg` | 參與領導省港大罷工的工運組織者 |

Every figure ID above exists in `src/data/s3/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/first-united-front-shenggang/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/first-united-front-shenggang/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/first-united-front-shenggang/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/first-united-front-shenggang/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/first-united-front-shenggang/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/first-united-front-shenggang/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s3/comics.json` is wired later, store site-relative paths `images/comics/first-united-front-shenggang/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `kmt-cpc-relations` / `united-fronts`, `hk-1920s`, timeline `kmt-reorg-1924`, `united-fronts-1924`, `shenggang-1925`, `liao-shot`, `northern-expedition-1926`, `strike-ends`, and the referenced figure profiles in `src/data/s3/figures.json`. In January 1924 Sun Yat-sen reorganized the KMT in Guangzhou with Liao Zhongkai supporting coalition policy, worker/peasant efforts, and funding for Whampoa Military Academy (opened 16 June 1924). Sun died in March 1925 — do NOT depict Sun alive in panels 2–5! From June 1925 to October 1926 the Canton–Hong Kong Strike disrupted Hong Kong's port; Deng Zhongxia helped organize worker housing, meals, and strike committees in Guangzhou. Liao Zhongkai was assassinated in Guangzhou on 20 August 1925. The Northern Expedition launched in July 1926, and the strike ended in October 1926. Classroom-safe: ZERO shooting/gore, ZERO political emblems, flags, stars, or slogans.

## GitHub handoff

Generate this strip on wave branch `art/s3-comics`, or on per-comic branch `art/comic-first-united-front-shenggang` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s3-prompts-log.md`.

---

## Panel 1 — 國民黨改組與黃埔軍校 / KMT reorganisation and Whampoa

**File:** `public/images/comics/first-united-front-shenggang/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1924 年，孫中山在廣州改組國民黨，廖仲愷積極參與並籌措黃埔軍校經費，為打倒軍閥的共同目標作準備。
**Story beat (zh-CN):** 公元 1924 年，孙中山在广州改组国民党，廖仲恺积极参与并筹措黄埔军校经费，为打倒军阀的共同目标作准备。
**Story beat (en):** In 1924 Sun Yat-sen reorganized the KMT in Guangzhou while Liao Zhongkai helped fund Whampoa Military Academy, preparing for cooperation against warlord fragmentation.

**Characters and references**

- 孫中山 — `sun-yat-sen.jpg` — older 50s unspectacled face, dark slate-charcoal Zhongshan suit.
- 廖仲愷 — `liao-zhongkai.jpg` — 40s fuller face, round dark-rimmed spectacles, neat short dark moustache, charcoal-brown Zhongshan tunic.
- Supporting: unnamed cadets standing at a misty riverside parade ground (zero badges or stars).

**Dialogue / overlay cue:** Narration only. Zero party emblems, flags, or slogans.

**Scene and staging (left / centre / right)**

- **Left:** Sun Yat-sen gesturing calmly across a sunlit Guangzhou veranda.
- **Right:** Liao Zhongkai holding blank budget ledgers beside him.
- Clear distinction: unspectacled older Sun vs spectacled Liao.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 2 — 省港大罷工爆發 / Canton–Hong Kong Strike begins

**File:** `public/images/comics/first-united-front-shenggang/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1925 年 6 月，省港大罷工爆發，大批香港工人離港前往廣州，繁忙的港口裝卸與航運大受影響。
**Story beat (zh-CN):** 公元 1925 年 6 月，省港大罢工爆发，大批香港工人离港前往广州，繁忙的港口装卸与航运大受影响。
**Story beat (en):** In June 1925 the Canton–Hong Kong Strike began. Large numbers of Hong Kong workers left for Guangzhou, sharply slowing port loading and harbour trade.

**Characters and references**

- 鄧中夏 — `deng-zhongxia.jpg` — 30s lean clean-shaven face, slate-blue coarse cotton collared worker jacket over open pale shirt.
- Supporting: unnamed dockworkers walking calmly northward carrying cloth bundles past quiet anchored freighters (do NOT show Sun Yat-sen — he died March 1925).

**Dialogue / overlay cue:** Narration only. Zero banners, slogans, or ship lettering.

**Scene and staging (left / centre / right)**

- **Left:** Deng Zhongxia conversing urgently yet calmly with departing workers.
- **Centre / right:** still Victoria Harbour piers with idle wooden cargo crates and moored steamships in morning haze.
- Slate-blue, harbour mist, and muted ochre.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 3 — 廣州支援與工運組織 / Organising strike support in Guangzhou

**File:** `public/images/comics/first-united-front-shenggang/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 工人抵廣州後，鄧中夏等組織者須妥善安排食宿、宣傳與協調工作，大罷工才得以持續超過一年。
**Story beat (zh-CN):** 工人抵广州后，邓中夏等组织者须妥善安排食宿、宣传与协调工作，大罢工才得以持续超过一年。
**Story beat (en):** In Guangzhou, organizers including Deng Zhongxia arranged meals, lodging, and daily committees so the prolonged strike could endure for over a year.

**Characters and references**

- 鄧中夏 — `deng-zhongxia.jpg` — slate-blue cotton worker jacket, rolling up sleeves beside a wooden table.
- Supporting: unnamed workers eating rice bowls peacefully and carrying plain blank record sheets in a tiled courtyard.

**Dialogue / overlay cue:** Narration only. Bulletins, posters, and ledgers stay completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Deng Zhongxia checking blank attendance sheets beside volunteers.
- **Centre / right:** lively yet orderly courtyard kitchen and shade trees in warm southern daylight.
- Earthy ochre, slate-blue, and warm courtyard brick.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 4 — 廖仲愷遇刺與合作裂痕 / Assassination of Liao Zhongkai

**File:** `public/images/comics/first-united-front-shenggang/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 支持國共合作的廖仲愷於公元 1925 年 8 月 20 日在廣州遇刺身亡，聯盟內部的政治分歧與猜忌隨即加深。
**Story beat (zh-CN):** 支持国共合作的廖仲恺于公元 1925 年 8 月 20 日在广州遇刺身亡，联盟内部的政治分歧与猜忌随即加深。
**Story beat (en):** On 20 August 1925 Liao Zhongkai—a key supporter of KMT–CPC cooperation—was assassinated in Guangzhou, sharpening tensions inside the coalition.

**Characters and references**

- 廖仲愷 — `liao-zhongkai.jpg` — quiet dignified pause atop stone steps overlooking shadowed Guangzhou arcade (**STRICTLY NO guns, NO wounds, NO blood**).
- Supporting: unnamed shocked clerks receding into soft dusk shadow.

**Dialogue / overlay cue:** Narration only. Classroom-safe dramatic stillness — dropped blank folio and lengthening twilight shadow, zero violence.

**Scene and staging (left / centre / right)**

- **Left:** Liao Zhongkai stepping quietly beneath overcast stone colonnade.
- **Centre / right:** empty shadowed walkway and pale dusk clouds overhead.
- Subdued charcoal, muted brown, and quiet evening slate.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 5 — 罷工結束與北伐展開 / Strike ends as Northern Expedition starts

**File:** `public/images/comics/first-united-front-shenggang/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1926 年 7 月國民革命軍北伐，同年 10 月省港大罷工結束。表面合作仍在繼續，但兩黨矛盾已漸漸浮現。
**Story beat (zh-CN):** 公元 1926 年 7 月国民革命军北伐，同年 10 月省港大罢工结束。表面合作仍在继续，但两党矛盾已渐渐浮现。
**Story beat (en):** In July 1926 the Northern Expedition marched north, and in October the Canton–Hong Kong Strike ended. Cooperation persisted on the surface even as deep tensions grew.

**Characters and references**

- 鄧中夏 — `deng-zhongxia.jpg` — thoughtful resolute gaze overlooking reopening docks.
- Supporting: unnamed dockworkers returning across misty piers while distant troops march northward on a far ridge (zero flags or emblems).

**Dialogue / overlay cue:** Narration only. Neutral textbook mood.

**Scene and staging (left / centre / right)**

- **Left:** Deng Zhongxia looking out over bustling harbour waters returning to movement.
- **Centre / right:** quiet distant ridge silhouetted with tiny marching columns under overcast autumn sky.
- Slate-blue, ochre, and cool parchment.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.
