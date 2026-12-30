# Comic panel spec — `kublai-yuan-guoshoujing`

忽必烈建元、行省管治與郭守敬修曆治水（1271–1293 年） / Kublai Khan Founds Yuan and Guo Shoujing’s Calendar & Canal (1271–1293)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s2-portraits-spec.md`](../portraits/s2-portraits-spec.md).

## Prerequisite

All canonical S2 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/kublai.jpg` — Founding Yuan emperor (50s–60s), broad solid mature face, hooded eyes, neat white-flecked moustache and pointed chin beard, white-and-sable-trimmed Mongol imperial cap, ivory-white and muted gold *jisün* silk court robe with sable collar.
- `public/images/figures/guo-shoujing.jpg` — Yuan astronomer & hydraulic engineer (50s–60s), observant weathered Han scholarly face, medium salt-and-pepper beard, practical dark Yuan scholar cloth cap, muted ochre-olive and slate official robes, uninscribed bronze sighting ring.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `kublai` | 忽必烈（元世祖） / Kublai Khan (Yuan Shizu) | `public/images/figures/kublai.jpg` | 1271 年定國號為元，推廣行省與驛站管治 |
| `guo-shoujing` | 郭守敬 / Guo Shoujing | `public/images/figures/guo-shoujing.jpg` | 主持觀測與《授時曆》，設計通惠河連通大都 |

Every figure ID above exists in `src/data/s2/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/kublai-yuan-guoshoujing/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/kublai-yuan-guoshoujing/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/kublai-yuan-guoshoujing/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/kublai-yuan-guoshoujing/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/kublai-yuan-guoshoujing/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/kublai-yuan-guoshoujing/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s2/comics.json` is wired later, store site-relative paths `images/comics/kublai-yuan-guoshoujing/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `yuan-governance` / `mongol-rise`, `yuan-ethnic`, `inventions-extended`, timeline `yuan-1271`, `yashan-1279`, `yuan-survey`, `yuan-ethnic-1280`, `inventions-extended-1281`, `yuan-ethnic-1293`, and the referenced figure profiles in `src/data/s2/figures.json`. In 1271 Kublai proclaimed the Yuan dynasty at Dadu while Southern Song still survived until 1279 (Yashan). Around 1280 Yuan expanded branch secretariats (xingsheng) and postal relay stations (yizhan); office-holding differed across groups. In 1279 Guo Shoujing proposed multi-site astronomical observations; in 1281 Yuan promulgated the Shoushi calendar. In 1293 the Tonghui Canal engineered by Guo Shoujing opened, allowing grain boats from Tongzhou to reach Dadu directly. Keep all instruments, calendars, and maps completely free of digits, ticks, or text.

## GitHub handoff

Generate this strip on wave branch `art/s2-wave1-comics`, or on per-comic branch `art/comic-kublai-yuan-guoshoujing` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s2-wave1-prompts-log.md`.

---

## Panel 1 — 定國號為元 / Founding the Yuan dynasty

**File:** `public/images/comics/kublai-yuan-guoshoujing/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1271 年，忽必烈定國號為元，營建大都為中心。當時南宋仍存在，直至 1279 年崖山戰後元朝才完成全國統一。
**Story beat (zh-CN):** 公元 1271 年，忽必烈定国号为元，营建大都为中心。当时南宋仍存在，直至 1279 年崖山战后元朝才完成全国统一。
**Story beat (en):** In 1271 Kublai proclaimed the Yuan dynasty centered at Dadu. Southern Song still existed then, and unification was completed only after the Battle of Yashan in 1279.

**Characters and references**

- 忽必烈（元世祖） — `kublai.jpg` — ivory-white and muted gold *jisün* silk court robe with sable collar, imperial Mongol cap.
- Supporting: unnamed multi-ethnic court attendants and guards standing quietly in symmetrical rows.

**Dialogue / overlay cue:** Narration only. Palace eaves and plaques stay completely blank.

**Scene and staging (left / centre / right)**

- **Centre / left:** Kublai standing calmly on a wide Dadu stone terrace.
- **Right / background:** sweeping timber palace roofs rising through morning haze.
- Crisp ivory, muted gold, and cool sky-blue palette.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 2 — 行省與驛站管治 / Branch secretariats and relay posts

**File:** `public/images/comics/kublai-yuan-guoshoujing/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 約公元 1280 年起，元廷推廣行省分管地方事務，並以驛站網絡傳遞公文。然而不同出身的人在仕途與任官機會上並不相同。
**Story beat (zh-CN):** 约公元 1280 年起，元廷推广行省分管地方事务，并以驿站网络传递公文。然而不同出身的人在仕途与任官机会上并不相同。
**Story beat (en):** From around 1280 the Yuan extended branch secretariats (*xingsheng*) to govern regions and relay stations (*yizhan*) to speed dispatches, though opportunities for office varied across social and ethnic groups.

**Characters and references**

- 忽必烈（元世祖） — `kublai.jpg` — reviewing regional affairs.
- Supporting: unnamed mounted relay couriers riding across distant stone roads, plus regional officials in varied robes.

**Dialogue / overlay cue:** Narration only. Maps, seals, and saddle pouches stay blank of writing.

**Scene and staging (left / centre / right)**

- **Left:** Kublai beside a blank regional table in a sunlit hall.
- **Centre / right:** fast relay horsemen travelling from a timber post station across wide plains.
- Earthy ochre, muted jade, and parchment ink wash.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 3 — 多地觀測天象 / Multi-site sky observation

**File:** `public/images/comics/kublai-yuan-guoshoujing/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1279 年，元代學者郭守敬建議於多地觀測天象，並改進天文儀器，為精確推算曆法收集實測數據。
**Story beat (zh-CN):** 公元 1279 年，元代学者郭守敬建议于多地观测天象，并改进天文仪器，为精确推算历法收集实测数据。
**Story beat (en):** In 1279 astronomer Guo Shoujing proposed measuring the skies from multiple sites across the realm, refining bronze instruments to gather accurate data for a new calendar.

**Characters and references**

- 郭守敬 — `guo-shoujing.jpg` — muted ochre-olive and slate scholar robes, holding a plain uninscribed bronze circular sighting ring.
- Supporting: two unnamed assistants adjusting a large bronze armillary-like frame (zero degree ticks or numerals).

**Dialogue / overlay cue:** Narration only. Instruments stay completely uninscribed (no ticks, letters, or numbers).

**Scene and staging (left / centre / right)**

- **Left:** Guo Shoujing peering calmly toward the dusk horizon with his bronze sighting ring.
- **Centre / right:** stone Dadu observatory terrace beneath crisp star-flecked twilight sky.
- Deep indigo sky contrasting warm bronze.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 4 — 頒行《授時曆》 / Promulgating the Shoushi calendar

**File:** `public/images/comics/kublai-yuan-guoshoujing/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1281 年，元廷頒行郭守敬等人參與制定的《授時曆》，以指導全國農時與政務，反映當時曆算技術的成就。
**Story beat (zh-CN):** 公元 1281 年，元廷颁行郭守敬等人参与制定的《授时历》，以指导全国农时与政务，反映当时历算技术的成就。
**Story beat (en):** In 1281 the Yuan promulgated the *Shoushi* calendar produced by Guo Shoujing and his team, guiding farming seasons and administration across the empire.

**Characters and references**

- 忽必烈（元世祖） — `kublai.jpg` — seated or standing on the right in ivory-gold *jisün*.
- 郭守敬 — `guo-shoujing.jpg` — on the left in olive-slate robes, presenting a blank bound volume.

**Dialogue / overlay cue:** Narration only. Calendar covers and pages remain blank.

**Scene and staging (left / centre / right)**

- **Left:** Guo Shoujing holding forth the thick blank calendar book.
- **Right:** Kublai receiving it approvingly beside bronze pillars.
- Clear visual contrast in headgear, build, and robe colour.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 5 — 通惠河通航運糧 / Opening the Tonghui Canal

**File:** `public/images/comics/kublai-yuan-guoshoujing/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1293 年，郭守敬勘察大都一帶水源後修成的通惠河通航，江南糧船得以直抵大都，大大便利首都物資供應。
**Story beat (zh-CN):** 公元 1293 年，郭守敬勘察大都一带水源后修成的通惠河通航，江南粮船得以直抵大都，大大便利首都物资供应。
**Story beat (en):** In 1293 the Tonghui Canal—surveyed and engineered by Guo Shoujing—opened to traffic, letting southern grain barges reach Dadu directly to supply the capital.

**Characters and references**

- 郭守敬 — `guo-shoujing.jpg` — watching barges glide through a stone lock gate.
- Supporting: unnamed boatmen guiding grain barges laden with plain woven sacks.

**Dialogue / overlay cue:** Narration only. Boat sails and stone lock plaques stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Guo Shoujing standing on a timber-and-stone bank beside the sluice.
- **Centre / right:** loaded grain boats gliding cleanly along a curving canal toward Dadu’s distant walls.
- Bright misty morning blue-and-ochre wash.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.
