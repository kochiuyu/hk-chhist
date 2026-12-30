# Comic panel spec — `early-prc-constitution-korea-1949-1956`

建國綱領、韓戰、首部憲法與三大改造（1949–1956 年） / Common Programme, Korean War, 1954 Constitution, and Transformation (1949–1956)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s3-wave2-portraits-spec.md`](../portraits/s3-wave2-portraits-spec.md).

## Prerequisite

Reuses canonical S3 portraits **already merged on `main`** (`public/images/figures/mao-zedong-prc.jpg`, `public/images/figures/zhou-enlai.jpg`, `public/images/figures/liu-shaoqi.jpg`) plus new S3 Wave 2 portraits from [`s3-wave2-portraits-spec.md`](../portraits/s3-wave2-portraits-spec.md) (`public/images/figures/zhu-de.jpg`). Wait until the new portraits exist on `main` or the wave branch before generating panels. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/mao-zedong-prc.jpg` — 毛澤東（建國後） — Post-1949 PRC leader (60s), fuller face, brushed-back hair, plain pale-grey high-collared tunic (**zero badges, stars, or pins**).
- `public/images/figures/zhou-enlai.jpg` — 周恩來 — PRC Premier & diplomat (50s–60s), composed lean face, prominent dark brows, plain dark charcoal high-collared tunic (zero badges/pins).
- `public/images/figures/zhu-de.jpg` — 朱德 — Elder PRC commander & statesman (60s–70s), broad solid humble face, cropped grey-black hair, plain muted olive-grey high-collared tunic (**zero stars/badges/pins**).
- `public/images/figures/liu-shaoqi.jpg` — 劉少奇 — Senior PRC leader (60s), slender dignified face, combed silver-white hair, plain dark navy-grey high-collared tunic (zero badges/pins).

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `mao-zedong-prc` | 毛澤東（建國後） / Mao Zedong (after 1949) | `public/images/figures/mao-zedong-prc.jpg` | 建國初期國家領導人（建國後造型，零徽章） |
| `zhou-enlai` | 周恩來 / Zhou Enlai | `public/images/figures/zhou-enlai.jpg` | 政務院總理兼外長，處理中蘇外交與建國事務 |
| `zhu-de` | 朱德 / Zhu De | `public/images/figures/zhu-de.jpg` | 開國將領與國家領導人（零星徽、零肩章） |
| `liu-shaoqi` | 劉少奇 / Liu Shaoqi | `public/images/figures/liu-shaoqi.jpg` | 主持第一屆全國人大憲法相關與國家制度工作 |

Existing IDs are in `src/data/s3/figures.json`; new IDs (`zhu-de`) are defined in [`s3-wave2-portraits-spec.md`](../portraits/s3-wave2-portraits-spec.md) and should be wired into `src/data/s3/figures.json` alongside their portraits. Do not invent extra uncatalogued IDs.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/early-prc-constitution-korea-1949-1956/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/early-prc-constitution-korea-1949-1956/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/early-prc-constitution-korea-1949-1956/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/early-prc-constitution-korea-1949-1956/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/early-prc-constitution-korea-1949-1956/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/early-prc-constitution-korea-1949-1956/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s3/comics.json` is wired later, store site-relative paths `images/comics/early-prc-constitution-korea-1949-1956/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `prc-to-1978` / `founding-socialism`, `foreign-policy`, timeline `founding-socialism-1949`, `foreign-policy-1950`, `foreign-policy-1950-2`, `founding-socialism-1951`, `founding-socialism-1954`, `founding-socialism-1956`, and S3 portrait specs. On 29 September 1949 the CPPCC adopted the Common Programme (acting as provisional constitution). On 14 February 1950 China and the Soviet Union signed a Treaty of Friendship, Alliance and Mutual Assistance. From October 1950 to July 1953 Chinese People's Volunteers fought in the Korean War. In 1951–1952 the Three-Anti and Five-Anti campaigns tightened state oversight. On 20 September 1954 the First NPC adopted the first PRC constitution. By 1956 socialist transformation of farming, handicrafts, and private business was largely completed. **ZERO flags, stars, party emblems, lapel pins, badges, or gore.**

## GitHub handoff

Generate this strip on wave branch `art/s3-wave2-comics`, or on per-comic branch `art/comic-early-prc-constitution-korea-1949-1956` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s3-wave2-prompts-log.md`.

---

## Panel 1 — 《共同綱領》與政協建制 / Common Programme, 1949

**File:** `public/images/comics/early-prc-constitution-korea-1949-1956/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1949 年 9 月 29 日，中國人民政治協商會議通過《共同綱領》，在首部憲法頒布前發揮臨時憲法的作用。
**Story beat (zh-CN):** 公元 1949 年 9 月 29 日，中国人民政治协商会议通过《共同纲领》，在首部宪法颁布前发挥临时宪法的作用。
**Story beat (en):** On 29 September 1949 the Chinese People’s Political Consultative Conference adopted the Common Programme, serving as a provisional constitution.

**Characters and references**

- 毛澤東（建國後） — `mao-zedong-prc.jpg` — plain pale-grey high-collared tunic (zero badges/pins).
- 朱德 — `zhu-de.jpg` — broad humble square face, plain olive-grey tunic (zero stars/badges).
- Supporting: unnamed varied civilian delegates seated inside a solemn hall.

**Dialogue / overlay cue:** Narration only. ZERO flags, stars, banners, emblems, or writing anywhere.

**Scene and staging (left / centre / right)**

- **Left:** Mao and Zhu De seated calmly beside blank document folders at plain wooden dais.
- **Right:** rows of delegates listening quietly inside warm timber-and-stone hall.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 中蘇締約與工業援助 / Sino-Soviet alliance treaty, 1950

**File:** `public/images/comics/early-prc-constitution-korea-1949-1956/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1950 年 2 月，中蘇簽訂《中蘇友好同盟互助條約》。此後數年，蘇聯協助中國興建多項重工業與基礎設施項目。
**Story beat (zh-CN):** 公元 1950 年 2 月，中苏签订《中苏友好同盟互助条约》。此后数年，苏联协助中国兴建多项重工业与基础设施项目。
**Story beat (en):** In February 1950 China and the Soviet Union signed a treaty of alliance; over the next years Soviet aid supported numerous heavy-industry projects.

**Characters and references**

- 周恩來 — `zhou-enlai.jpg` — plain dark charcoal high-collared tunic (zero pins/badges).
- Supporting: unnamed plain-suited Soviet diplomat across conference table; distant steel-works chimneys beyond window.

**Dialogue / overlay cue:** Narration only. Treaty folio completely blank; zero flags/stars.

**Scene and staging (left / centre / right)**

- **Left:** Zhou Enlai reviewing blank folded treaty sheets across polished table.
- **Right:** distant hazy industrial factory roofs and construction cranes.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 志願軍入朝參戰 / Korean War entry, 1950–1953

**File:** `public/images/comics/early-prc-constitution-korea-1949-1956/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1950 年 10 月起，中國人民志願軍進入朝鮮作戰，與美國主導的聯合國軍交鋒直至 1953 年 7 月停戰，中美對立隨之加深。
**Story beat (zh-CN):** 公元 1950 年 10 月起，中国人民志愿军进入朝鲜作战，与美国主导的联合国军交锋直至 1953 年 7 月停战，中美对立随之加深。
**Story beat (en):** From October 1950 Chinese People’s Volunteers fought in Korea against US-led UN forces until the July 1953 armistice, deepening Sino-US estrangement.

**Characters and references**

- Supporting: unnamed soldiers in plain padded winter cotton coats and earflap caps marching across snowy mountain ridges at dawn (**ZERO stars, badges, weapons firing, or gore**).

**Dialogue / overlay cue:** Narration only. Classroom-safe wintry logistics march; zero emblems or flags.

**Scene and staging (left / centre / right)**

- **Left / centre:** quiet column of winter-coated figures crossing snowy mountain trail.
- **Right:** misty frozen valley fading into pale steel sky.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 三反五反與首部憲法 / Campaigns and 1954 Constitution

**File:** `public/images/comics/early-prc-constitution-korea-1949-1956/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 1951 至 1952 年的三反、五反運動加強了國家對官員與企業的監管；公元 1954 年 9 月，第一屆全國人大通過首部《中華人民共和國憲法》。
**Story beat (zh-CN):** 1951 至 1952 年的三反、五反运动加强了国家对官员与企业的监管；公元 1954 年 9 月，第一届全国人大通过首部《中华人民共和国宪法》。
**Story beat (en):** After the 1951–1952 Three-Anti and Five-Anti campaigns widened state oversight, the First NPC adopted the first PRC constitution in September 1954.

**Characters and references**

- 劉少奇 — `liu-shaoqi.jpg` — silver-white hair, plain dark navy-grey tunic (zero badges/pins).
- Supporting: unnamed delegates holding blank folded constitutional booklets inside bright hall.

**Dialogue / overlay cue:** Narration only. Booklets and podium completely blank; zero emblems/stars.

**Scene and staging (left / centre / right)**

- **Left:** Liu Shaoqi standing calmly at plain wooden lectern beside blank thick volume.
- **Right:** orderly hall rows lit by tall vertical daylight windows.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 三大改造基本完成 / Socialist transformation, 1956

**File:** `public/images/comics/early-prc-constitution-korea-1949-1956/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 至公元 1956 年，農業合作社普及，私營工商業多轉為公私合營，社會所有制結構出現根本轉變。
**Story beat (zh-CN):** 至公元 1956 年，农业合作社普及，私营工商业多转为公私合营，社会所有制结构出现根本转变。
**Story beat (en):** By 1956 most rural households joined cooperatives and private firms converted into joint state-private enterprises, reshaping China’s ownership structure.

**Characters and references**

- Supporting: unnamed farmers working together across terraced green fields on the left; shopkeepers and clerks reviewing blank ledgers in calm sunlit workshop on the right.

**Dialogue / overlay cue:** Narration only. Shop signs and banners completely blank; zero emblems/stars.

**Scene and staging (left / centre / right)**

- **Left:** rural cooperative farmers guiding wooden ploughs and hand-carts in morning haze.
- **Right:** town workshop craftsmen inspecting plain cloth bolts and metal parts.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
