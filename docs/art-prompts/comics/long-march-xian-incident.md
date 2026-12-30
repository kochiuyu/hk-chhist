# Comic panel spec — `long-march-xian-incident`

國共分裂、長征與西安事變：蔣介石、毛澤東與張學良（1927–1937 年） / Split, the Long March, and the Xi’an Incident: Chiang Kai-shek, Mao Zedong, and Zhang Xueliang (1927–1937)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s3-portraits-spec.md`](../portraits/s3-portraits-spec.md).

## Prerequisite

All canonical S3 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure. Keep `mao-zedong.jpg` (1930s–40s Yan'an) and `mao-zedong-prc.jpg` (1950s–60s PRC) strictly separated by era.

Required references for this strip:

- `public/images/figures/chiang-kai-shek.jpg` — Nationalist leader (40s–50s), lean firm cheekbones, closely cropped shaved-head hairline, neat short dark moustache, plain muted olive-khaki high-collared Republican officer tunic with Sam Browne belt (zero badges, rank emblems, or medals).
- `public/images/figures/mao-zedong.jpg` — **Wartime / Yan'an era (1930s–40s):** leaner younger-middle-aged face than `mao-zedong-prc.jpg`, swept-back thick dark hair, clean-shaven, faded ash-blue-grey coarse cotton field tunic with open top button (zero red stars, caps, or insignia).
- `public/images/figures/zhang-xueliang.jpg` — Young Marshal of the Northeastern Army (30s), handsome crisp oval face, clean-shaven, conflicted resolute eyes, slicked dark hair, slate-grey-green wool military overcoat over high-collared tunic with wool scarf (zero stars or insignia).

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `chiang-kai-shek` | 蔣介石 / Chiang Kai-shek | `public/images/figures/chiang-kai-shek.jpg` | 1927 年清黨並多次圍剿，西安事變後轉向聯共抗日 |
| `mao-zedong` | 毛澤東 / Mao Zedong | `public/images/figures/mao-zedong.jpg` | 延安時期形象；長征及遵義會議後黨內地位上升 |
| `zhang-xueliang` | 張學良 / Zhang Xueliang | `public/images/figures/zhang-xueliang.jpg` | 東北軍將領，1936 年發動西安事變促請停止內戰 |

Every figure ID above exists in `src/data/s3/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/long-march-xian-incident/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/long-march-xian-incident/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/long-march-xian-incident/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/long-march-xian-incident/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/long-march-xian-incident/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/long-march-xian-incident/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s3/comics.json` is wired later, store site-relative paths `images/comics/long-march-xian-incident/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `kmt-cpc-relations` / `united-fronts`, timeline `purge-1927`, `united-fronts-1930`, `mukden-1931`, `long-march-1934`, `united-fronts-1935`, `xian-1936`, `anti-japanese-appeal`, `united-fronts-1937`, and the referenced figure profiles in `src/data/s3/figures.json`. In April 1927 the KMT purge ended the First United Front and the Nanjing government formed. From 1930–1934 encirclement campaigns fought the Red Army even after Japan occupied the Northeast in the Mukden Incident (Sept 1931). The Red Army began the Long March in October 1934; after the January 1935 Zunyi Conference, Mao Zedong's leadership rose. MUST USE `mao-zedong.jpg` (1930s–40s leaner Yan'an tunic, NOT `mao-zedong-prc.jpg`). On 12 December 1936 Zhang Xueliang (with colleague Yang Hucheng mentioned in narration only — no extra figureId) detained Chiang Kai-shek in Xi'an; peaceful resolution on 25 December opened talks leading to the Second United Front (Sept 1937). Strictly neutral tone, zero red stars, zero KMT emblems, zero gun violence.

## GitHub handoff

Generate this strip on wave branch `art/s3-comics`, or on per-comic branch `art/comic-long-march-xian-incident` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s3-prompts-log.md`.

---

## Panel 1 — 清黨分裂與圍剿 / Split and encirclement

**File:** `public/images/comics/long-march-xian-incident/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1927 年清黨後第一次國共合作破裂，南京國民政府成立並於 1930 至 1934 年間多次圍剿紅軍；同期 1931 年九一八事變爆發。
**Story beat (zh-CN):** 公元 1927 年清党后第一次国共合作破裂，南京国民政府成立并于 1930 至 1934 年间多次围剿红军；同期 1931 年九一八事变爆发。
**Story beat (en):** After the 1927 purge ended the first coalition, the Nanjing government launched encirclement campaigns (1930–1934) even as Japanese occupation began in the Northeast after September 1931.

**Characters and references**

- 蔣介石 — `chiang-kai-shek.jpg` — lean cheekbones, closely cropped hair, short neat moustache, olive-khaki high-collared tunic with Sam Browne belt (zero badges or medals).
- Supporting: unnamed staff officers standing beside blank hillside charts.

**Dialogue / overlay cue:** Narration only. Neutral tone — zero badges, flags, or slogans.

**Scene and staging (left / centre / right)**

- **Left:** Chiang Kai-shek gazing sternly across a misty stone balcony evoking Nanjing.
- **Centre / right:** distant stormy northern ridges hinting at dual pressures of civil war and external threat.
- Muted olive-khaki and overcast slate.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 2 — 紅軍長征與遵義會議 / Long March and Zunyi

**File:** `public/images/comics/long-march-xian-incident/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1934 年 10 月紅軍突圍展開長征。1935 年 1 月遵義會議後，毛澤東在黨內的領導地位逐步上升。
**Story beat (zh-CN):** 公元 1934 年 10 月红军突围展开长征。1935 年 1 月遵义会议后，毛泽东在党内的领导地位逐步上升。
**Story beat (en):** In October 1934 the Red Army began the Long March to break encirclement. After the January 1935 Zunyi Conference, Mao Zedong’s leadership role inside the party rose.

**Characters and references**

- 毛澤東 — `mao-zedong.jpg` — **MUST use Yan'an/wartime portrait**: leaner 40s face, thick dark hair, faded ash-blue-grey coarse cotton field tunic (zero red stars, caps, or insignia).
- Supporting: unnamed marching soldiers in plain dusty cotton clothes crossing wooden mountain bridges (zero red flags with stars).

**Dialogue / overlay cue:** Narration only. Do NOT use `mao-zedong-prc.jpg`. Zero red stars or slogans.

**Scene and staging (left / centre / right)**

- **Left:** Mao Zedong walking steadily up a windy mountain trail.
- **Centre / right:** long column winding across mist-shrouded highland gorges toward distant yellow-ochre hills.
- Dry ochre, faded ash-blue, and crisp ink wash.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 東北軍的兩難 / The Young Marshal’s dilemma

**File:** `public/images/comics/long-march-xian-incident/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 九一八事變後東北軍失去家鄉。張學良被派往西北防範紅軍，內心卻傾向停止內戰、集中力量抗日。
**Story beat (zh-CN):** 九一八事变后东北军失去家乡。张学良被派往西北防范红军，内心却倾向停止内战、集中力量抗日。
**Story beat (en):** Having lost his Manchurian base in 1931, Northeastern commander Zhang Xueliang was sent to the northwest against the Red Army while increasingly urging an end to civil war to resist Japan.

**Characters and references**

- 張學良 — `zhang-xueliang.jpg` — 30s clean-shaven oval face, conflicted resolute eyes, slate-grey-green wool military overcoat and scarf (zero stars or insignia).
- Supporting: unnamed shivering Northeastern soldiers standing watch near cold Shaanxi walls.

**Dialogue / overlay cue:** Narration only. Zero cap stars or emblems.

**Scene and staging (left / centre / right)**

- **Left:** Zhang Xueliang standing pensive beside a frost-lined courtyard balustrade.
- **Centre / right:** bare autumn trees and chill loess hills of Xi’an dusk.
- Cool slate-green, grey wind haze, and muted parchment.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 4 — 西安事變 / The Xi’an Incident

**File:** `public/images/comics/long-march-xian-incident/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1936 年 12 月 12 日，張學良與楊虎城在西安扣留蔣介石，促請停止內戰、共同抗日。
**Story beat (zh-CN):** 公元 1936 年 12 月 12 日，张学良与杨虎城在西安扣留蒋介石，促请停止内战、共同抗日。
**Story beat (en):** On 12 December 1936 Zhang Xueliang and Yang Hucheng detained Chiang Kai-shek in Xi’an to press for halting the civil war and uniting against Japan.

**Characters and references**

- 張學良 — `zhang-xueliang.jpg` — left, clean-shaven, slate-green wool overcoat.
- 蔣介石 — `chiang-kai-shek.jpg` — right, lean cropped hair, moustache, olive-khaki tunic.
- Supporting: **one unnamed officer silhouette** further back (representing Yang Hucheng in narration only — do NOT add an uncatalogued `figureId`).

**Dialogue / overlay cue:** Narration only. STRICTLY classroom-safe — calm tense discussion inside a winter courtyard; NO weapons aimed at anyone, NO violence.

**Scene and staging (left / centre / right)**

- **Left:** Zhang Xueliang speaking earnestly with clasped or open hand.
- **Right:** Chiang Kai-shek listening austerely beneath grey winter eaves.
- Unmistakable visual contrast: younger clean-shaven wool overcoat vs leaner moustached khaki tunic.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 5 — 和平解決與第二次合作 / Peaceful resolution and Second United Front

**File:** `public/images/comics/long-march-xian-incident/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 經多方協商，1936 年 12 月 25 日西安事變和平解決。1937 年全面抗戰爆發後，第二次國共合作於 9 月形成。
**Story beat (zh-CN):** 经多方协商，1936 年 12 月 25 日西安事变和平解决。1937 年全面抗战爆发后，第二次国共合作于 9 月形成。
**Story beat (en):** Following negotiations, the Xi’an Incident ended peacefully on 25 December 1936. After full-scale war broke out in 1937, the Second United Front formed that September.

**Characters and references**

- 蔣介石 — `chiang-kai-shek.jpg` — left, olive-khaki tunic.
- 毛澤東 — `mao-zedong.jpg` — right, **wartime Yan'an tunic** (NOT `mao-zedong-prc.jpg`).
- Supporting: none required (borderless split composition; do not imply a direct 1937 handshake).

**Dialogue / overlay cue:** Narration only. Neutral balanced textbook split — zero propaganda lighting, zero emblems/stars.

**Scene and staging (left / centre / right)**

- **Left:** Chiang Kai-shek against cool misty southern city silhouettes.
- **Right:** Mao Zedong against warm ochre loess ridges of Yan’an.
- Balanced neutral daylight across both halves.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.
