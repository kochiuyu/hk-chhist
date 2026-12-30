# Comic panel spec — `cultural-revolution-transition-1976`

經濟調整、文化大革命與 1976 年轉折：劉少奇、毛澤東與華國鋒（1962–1977 年） / Economic Adjustment, the Cultural Revolution, and the 1976 Transition: Liu Shaoqi, Mao Zedong, and Hua Guofeng (1962–1977)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s3-portraits-spec.md`](../portraits/s3-portraits-spec.md).

## Prerequisite

All canonical S3 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure. Keep `mao-zedong.jpg` (1930s–40s Yan'an) and `mao-zedong-prc.jpg` (1950s–60s PRC) strictly separated by era.

Required references for this strip:

- `public/images/figures/liu-shaoqi.jpg` — Former State Chairman (60s), dignified stern calm face, fuller forehead with swept-back **silver-white hair**, clean-shaven, charcoal-brown-grey tailored Zhongshan suit (zero badges).
- `public/images/figures/mao-zedong-prc.jpg` — **PRC era (1950s–60s):** fuller older mature face than `mao-zedong.jpg`, receding combed-back greying dark hair, clean-shaven, formal dark slate-grey tailored Zhongshan suit with crisp white inner collar edge (zero badges or pins).
- `public/images/figures/hua-guofeng.jpg` — Premier during 1976 transition (50s), broad calm square-round face, thick dark hair cropped high, clean-shaven, muted mid-grey plain Zhongshan suit (zero badges).

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `liu-shaoqi` | 劉少奇 / Liu Shaoqi | `public/images/figures/liu-shaoqi.jpg` | 曾任國家主席，大躍進後參與調整經濟，文革遭迫害 |
| `mao-zedong-prc` | 毛澤東（建國後） / Mao Zedong (after 1949) | `public/images/figures/mao-zedong-prc.jpg` | 建國後形象；1966 年發動文化大革命 |
| `hua-guofeng` | 華國鋒 / Hua Guofeng | `public/images/figures/hua-guofeng.jpg` | 1976 年政局轉變時的國務院總理 |

Every figure ID above exists in `src/data/s3/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/cultural-revolution-transition-1976/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/cultural-revolution-transition-1976/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/cultural-revolution-transition-1976/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/cultural-revolution-transition-1976/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/cultural-revolution-transition-1976/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/cultural-revolution-transition-1976/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s3/comics.json` is wired later, store site-relative paths `images/comics/cultural-revolution-transition-1976/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `prc-to-1978` / `founding-socialism`, `cultural-revolution`, timeline `founding-socialism-1959`, `cadres-conference`, `cr-1966`, `cultural-revolution-1968`, `liu-shaoqi-death`, `succession-1976`, `cultural-revolution-1976`, `cultural-revolution-1977`, and the referenced figure profiles in `src/data/s3/figures.json`. Following the Great Leap Forward and severe famine (1959–1961), the 7,000 Cadres Conference (Jan–Feb 1962) reviewed policy as State Chairman Liu Shaoqi helped adjust the economy. Mao Zedong launched the Cultural Revolution in May 1966 (`mao-zedong-prc.jpg` — NOT `mao-zedong.jpg`!). Schools were disrupted and youth sent to the countryside (Dec 1968). Persecuted during the campaign, Liu Shaoqi died in Kaifeng on 12 November 1969 (rehabilitated in 1980). After Mao's death, Premier Hua Guofeng worked with Ye Jianying and others to arrest the 'Gang of Four' on 6 October 1976, ending the Cultural Revolution. University entrance exams resumed in late 1977. STRICTLY classroom-safe & dignified: ZERO struggle-session violence, ZERO dunce caps/placards, ZERO slogans, ZERO armbands, ZERO red stars/badges/posters.

## GitHub handoff

Generate this strip on wave branch `art/s3-comics`, or on per-comic branch `art/comic-cultural-revolution-transition-1976` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s3-prompts-log.md`.

---

## Panel 1 — 七千人大會與經濟調整 / 1962 review and adjustment

**File:** `public/images/comics/cultural-revolution-transition-1976/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 大躍進與嚴重饑荒（1959–1961）後，公元 1962 年初召開七千人大會檢討工作。國家主席劉少奇等參與經濟調整。
**Story beat (zh-CN):** 大跃进与严重饥荒（1959–1961）后，公元 1962 年初召开七千人大会检讨工作。国家主席刘少奇等参与经济调整。
**Story beat (en):** Following the Great Leap Forward and the 1959–1961 famine, the 1962 7,000 Cadres Conference reviewed mistakes while State Chairman Liu Shaoqi helped guide economic recovery.

**Characters and references**

- 劉少奇 — `liu-shaoqi.jpg` — 60s stern calm face, **swept-back silver-white hair**, charcoal-brown-grey tailored Zhongshan suit (zero badges).
- Supporting: unnamed seated delegates reviewing plain blank report folders inside a vast quiet wood-panelled hall.

**Dialogue / overlay cue:** Narration only. Zero banners, slogans, or wall posters.

**Scene and staging (left / centre / right)**

- **Left:** Liu Shaoqi speaking calmly behind a plain wooden podium.
- **Centre / right:** orderly rows of quiet listening delegates under soft overcast hall lighting.
- Restrained charcoal-brown, warm wood, and neutral grey.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 2 — 文化大革命發動 / Launch of the Cultural Revolution

**File:** `public/images/comics/cultural-revolution-transition-1976/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1966 年 5 月，毛澤東發動文化大革命，政治運動迅速衝擊政府機關、學校秩序與日常生活。
**Story beat (zh-CN):** 公元 1966 年 5 月，毛泽东发动文化大革命，政治运动迅速冲击政府机关、学校秩序与日常生活。
**Story beat (en):** In May 1966 Mao Zedong launched the Cultural Revolution, sending political upheaval across government offices, schools, and everyday life.

**Characters and references**

- 毛澤東（建國後） — `mao-zedong-prc.jpg` — **MUST use PRC portrait**: fuller older face, slate-grey Zhongshan suit (zero pins).
- Supporting: distant quiet crowd shadows along a grey boulevard with shuttered school gates (STRICTLY ZERO armbands, posters, banners, or slogans).

**Dialogue / overlay cue:** Narration only. Neutral overcast textbook tone — zero propaganda lighting, zero text posters.

**Scene and staging (left / centre / right)**

- **Left:** Mao Zedong standing somberly against grey stone colonnades.
- **Centre / right:** overcast urban street with empty schoolyard desks visible through iron gates.
- Cool muted slate and charcoal ink wash.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 劉少奇遭迫害與知青下鄉 / Upheaval, persecution, and youth sent down

**File:** `public/images/comics/cultural-revolution-transition-1976/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 運動期間，大批知識青年於 1968 年底上山下鄉；劉少奇亦遭迫害監禁，1969 年 11 月病逝開封（1980 年獲平反）。
**Story beat (zh-CN):** 运动期间，大批知识青年于 1968 年底上山下乡；刘少奇亦遭迫害监禁，1969 年 11 月病逝开封（1980 年获平反）。
**Story beat (en):** As students departed for the countryside in late 1968, Liu Shaoqi suffered persecution and died in Kaifeng in November 1969 (posthumously rehabilitated in 1980).

**Characters and references**

- 劉少奇 — `liu-shaoqi.jpg` — **silver-white hair**, quiet dignified posture seated solitary beside a frosted window (**STRICTLY NO struggle-session crowds, NO dunce caps, NO violence, NO placards**).
- Supporting: far right subtle mist vignette of unnamed students carrying simple cloth packs toward distant rural hills.

**Dialogue / overlay cue:** Narration only. Respectful classroom-safe restraint; zero cruelty or slogans.

**Scene and staging (left / centre / right)**

- **Left:** solitary Liu Shaoqi looking out a quiet overcast brick-room window.
- **Right:** distant misty train/country lane with young people walking quietly away.
- Subdued ash-grey, faded charcoal, and winter frost.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 4 — 1976 年政局轉變 / The October 1976 transition

**File:** `public/images/comics/cultural-revolution-transition-1976/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 毛澤東逝世後，公元 1976 年 10 月 6 日國務院總理華國鋒與葉劍英等人拘捕「四人幫」，結束持續十年的文化大革命。
**Story beat (zh-CN):** 毛泽东逝世后，公元 1976 年 10 月 6 日国务院总理华国锋与叶剑英等人拘捕「四人帮」，结束持续十年的文化大革命。
**Story beat (en):** Following Mao Zedong’s death, Premier Hua Guofeng worked with Ye Jianying and other leaders to arrest the ‘Gang of Four’ on 6 October 1976, ending the decade-long Cultural Revolution.

**Characters and references**

- 華國鋒 — `hua-guofeng.jpg` — 50s broad calm square-round face, thick dark hair cropped high, muted mid-grey plain Zhongshan suit (zero badges).
- Supporting: unnamed senior colleagues sitting quietly around a pale lamplit conference table (zero weapons or arrests depicted).

**Dialogue / overlay cue:** Narration only. Quiet historic turning point; zero slogans or flags.

**Scene and staging (left / centre / right)**

- **Left:** Hua Guofeng seated upright and composed inside a muted wood-panelled Beijing room.
- **Centre / right:** hushed colleagues nodding soberly under calm evening light.
- Distinct younger darker hair and broader face vs Liu Shaoqi.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 5 — 1977 年恢復高考 / University exams resume, 1977

**File:** `public/images/comics/cultural-revolution-transition-1976/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1977 年底恢復高等學校招生考試（高考），中斷多年的正常升學渠道重啟，為翌年改革開放培育新一代人才。
**Story beat (zh-CN):** 公元 1977 年底恢复高等学校招生考试（高考），中断多年的正常升学渠道重启，为翌年改革开放培育新一代人才。
**Story beat (en):** In late 1977 national university entrance exams resumed, reopening disrupted education pathways and helping prepare a new generation for reform.

**Characters and references**

- No named historical figure (`figureId` none).
- Supporting: unnamed examinees of varied ages (late teens to late 20s) in plain winter sweaters and jackets writing calmly at wooden desks on completely blank test sheets.

**Dialogue / overlay cue:** Narration only. Exam sheets, blackboards, and windows stay completely blank of writing.

**Scene and staging (left / centre / right)**

- **Left / centre / right:** bright sunlit rows of wooden desks stretching back toward wide tall classroom windows.
- Hopeful transition from wintry slate to warm morning parchment.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- No named nameplate.
