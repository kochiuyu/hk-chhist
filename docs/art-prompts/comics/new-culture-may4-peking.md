# Comic panel spec — `new-culture-may4-peking`

新文化運動與五四風潮：陳獨秀、胡適與蔡元培（1915–1920 年） / The New Culture Movement and May Fourth: Chen Duxiu, Hu Shi, and Cai Yuanpei (1915–1920)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s3-portraits-spec.md`](../portraits/s3-portraits-spec.md).

## Prerequisite

All canonical S3 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure. Keep `mao-zedong.jpg` (1930s–40s Yan'an) and `mao-zedong-prc.jpg` (1950s–60s PRC) strictly separated by era.

Required references for this strip:

- `public/images/figures/chen-duxiu.jpg` — New Culture editor (30s–40s), intense angular face, strong brows, thick neat dark moustache, swept-back hair, dark charcoal-brown *changshan* with tweed waistcoat collar peeking out, blank slim journal.
- `public/images/figures/hu-shi.jpg` — Republican scholar & vernacular advocate (30s), smooth clean-shaven face, thin round gold-rimmed spectacles, neatly parted dark hair, muted-brown Western three-piece suit, white collar, and dark silk tie.
- `public/images/figures/cai-yuanpei.jpg` — Peking University chancellor (50s), dignified calm oval face, salt-and-pepper moustache, receding greying hair, subtle thin wire-rimmed glasses, dark navy-ink traditional *changshan* under plain short black jacket (*magua*).

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `chen-duxiu` | 陳獨秀 / Chen Duxiu | `public/images/figures/chen-duxiu.jpg` | 1915 年創辦《青年雜誌》，提倡民主與科學 |
| `hu-shi` | 胡適 / Hu Shi | `public/images/figures/hu-shi.jpg` | 1917 年提倡白話文與文學改良 |
| `cai-yuanpei` | 蔡元培 / Cai Yuanpei | `public/images/figures/cai-yuanpei.jpg` | 1917 年出任北大校長，提倡學術自由並於 1920 年招收女生 |

Every figure ID above exists in `src/data/s3/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/new-culture-may4-peking/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/new-culture-may4-peking/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/new-culture-may4-peking/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/new-culture-may4-peking/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/new-culture-may4-peking/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/new-culture-may4-peking/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s3/comics.json` is wired later, store site-relative paths `images/comics/new-culture-may4-peking/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `xinhai-early-republic` / `republican-culture`, `diplomacy-may4`, timeline `republican-culture-1915`, `republican-culture-1917`, `cai-peking`, `may4-1919`, `versailles-refusal`, `republican-culture-1920`, and the referenced figure profiles in `src/data/s3/figures.json`. Chen Duxiu launched Youth Magazine (later New Youth) in Shanghai on 15 September 1915, advocating democracy and science. In January 1917 Hu Shi promoted vernacular Chinese writing, and Cai Yuanpei became President of Peking University, inviting scholars of diverse views. Outraged by the Paris Peace Conference decision on Shandong, Beijing students protested on 4 May 1919, later joined by workers and merchants; China refused to sign the Treaty of Versailles on 28 June 1919. In 1920 Peking University opened admissions to female students. Strictly ZERO text on banners, journals, newspapers, or signs.

## GitHub handoff

Generate this strip on wave branch `art/s3-comics`, or on per-comic branch `art/comic-new-culture-may4-peking` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s3-prompts-log.md`.

---

## Panel 1 — 《青年雜誌》倡議新思潮 / Launching New Youth

**File:** `public/images/comics/new-culture-may4-peking/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1915 年 9 月，陳獨秀在上海創辦《青年雜誌》（後改名《新青年》），提倡民主與科學，推動新文化運動。
**Story beat (zh-CN):** 公元 1915 年 9 月，陈独秀在上海创办《青年杂志》（后改名《新青年》），提倡民主与科学，推动新文化运动。
**Story beat (en):** In September 1915 Chen Duxiu launched *Youth Magazine* (later *New Youth*) in Shanghai, advocating democracy and science and sparking the New Culture Movement.

**Characters and references**

- 陳獨秀 — `chen-duxiu.jpg` — intense angular face, thick dark moustache, dark charcoal-brown *changshan* with tweed waistcoat collar, holding blank slim journal.
- Supporting: unnamed young readers reading plain blank pamphlets beside a lamplit Shanghai desk.

**Dialogue / overlay cue:** Narration only. Journal covers and pages stay COMPLETELY blank (zero mastheads or text).

**Scene and staging (left / centre / right)**

- **Left:** Chen Duxiu seated beside warm desk lamp and stacks of plain journals.
- **Centre / right:** airy brick-lane Shanghai study window with readers looking engaged.
- Warm lamp ochre and dark charcoal-brown.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 2 — 胡適提倡白話文 / Hu Shi champions vernacular writing

**File:** `public/images/comics/new-culture-may4-peking/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1917 年 1 月，胡適提倡文學改良與白話文，令書寫更貼近日常語言，讓更多市民讀者能參與公共討論。
**Story beat (zh-CN):** 公元 1917 年 1 月，胡适提倡文学改良与白话文，令书写更贴近日常语言，让更多市民读者能参与公共讨论。
**Story beat (en):** In January 1917 Hu Shi advocated literary reform and vernacular Chinese, bringing written language closer to everyday speech so far more readers could join public debate.

**Characters and references**

- 胡適 — `hu-shi.jpg` — smooth clean-shaven 30s face, round gold-rimmed spectacles, muted-brown Western three-piece suit and dark silk tie.
- Supporting: unnamed university students taking notes beside tall wooden library shelves.

**Dialogue / overlay cue:** Narration only. Manuscripts and books stay blank of writing.

**Scene and staging (left / centre / right)**

- **Left:** Hu Shi standing comfortably beside a sunlit library table.
- **Centre / right:** bright airy shelves and young readers holding open blank notebooks.
- Crisp warm parchment and muted brown.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 蔡元培掌北大、兼容並包 / Academic freedom at Peking University

**File:** `public/images/comics/new-culture-may4-peking/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 同年，蔡元培出任北京大學校長，聘任不同立場的學者並鼓勵學生組設學會，令北大成為新文化運動的討論重鎮。
**Story beat (zh-CN):** 同年，蔡元培出任北京大学校长，聘任不同立场的学者并鼓励学生组设学会，令北大成为新文化运动的讨论重镇。
**Story beat (en):** That same year Cai Yuanpei became president of Peking University, recruiting scholars of differing viewpoints and turning the campus into a lively centre of debate.

**Characters and references**

- 蔡元培 — `cai-yuanpei.jpg` — 50s calm oval face, salt-and-pepper moustache, navy-ink *changshan* and short black *magua* jacket.
- 陳獨秀 — `chen-duxiu.jpg` — angular dark-moustached *changshan*.
- 胡適 — `hu-shi.jpg` — clean-shaven, round gold spectacles, brown Western suit.

**Dialogue / overlay cue:** Narration only. Three-character distinction: older *magua* chancellor vs intense moustached editor vs youthful suited scholar.

**Scene and staging (left / centre / right)**

- **Centre:** Cai Yuanpei standing warmly in a golden-autumn courtyard.
- **Left:** Chen Duxiu gesturing thoughtfully beside campus brick eaves.
- **Right:** Hu Shi holding blank notebook smiling calmly.
- Golden autumn leaves and quiet Beijing courtyard grey.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left (Chen), lower-centre (Cai), lower-right (Hu) — stagger cleanly.

---

## Panel 4 — 五四風潮走上街頭 / May Fourth protests

**File:** `public/images/comics/new-culture-may4-peking/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1919 年 5 月 4 日，因巴黎和會山東權益問題，北京學生走上街頭，工人與商人陸續聲援；中國代表其後拒簽《凡爾賽和約》。
**Story beat (zh-CN):** 公元 1919 年 5 月 4 日，因巴黎和会山东权益问题，北京学生走上街头，工人与商人陆续声援；中国代表其后拒签《凡尔赛和约》。
**Story beat (en):** On 4 May 1919, angered by the Paris Peace Conference decision on Shandong, Beijing students marched in protest, soon backed by workers and merchants; China later refused to sign the Treaty of Versailles.

**Characters and references**

- 蔡元培 — `cai-yuanpei.jpg` — watchful concerned presence standing near the university gate.
- Supporting: unnamed students in modest pale-blue tunics and skirts marching calmly holding **completely BLANK white/cream cloth banners** (ZERO slogans, ZERO characters, ZERO violence).

**Dialogue / overlay cue:** Narration only. STRICTLY no protest slogans, no characters on banners, no clashes or police violence.

**Scene and staging (left / centre / right)**

- **Left:** Cai Yuanpei observing thoughtfully beside classical grey-brick gate pillars.
- **Centre / right:** orderly crowd of young students and townsfolk walking along broad dusty Beijing avenue with blank cloth pennants.
- Overcast parchment sky, slate tunics, calm historic energy.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 5 — 報刊普及與北大招收女生 / Female students and wider public debate

**File:** `public/images/comics/new-culture-may4-peking/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1920 年，北京大學開始招收女學生，白話報刊亦令新思潮觸及更廣社會階層，改變民初文化與教育面貌。
**Story beat (zh-CN):** 公元 1920 年，北京大学开始招收女学生，白话报刊亦令新思潮触及更广社会阶层，改变民初文化与教育面貌。
**Story beat (en):** In 1920 Peking University opened its doors to female students, while vernacular newspapers broadened public debate and reshaped early-Republican education and society.

**Characters and references**

- 蔡元培 — `cai-yuanpei.jpg` — welcoming calm posture on campus steps.
- 胡適 — `hu-shi.jpg` — standing slightly further right beside stacks of blank campus journals.
- Supporting: unnamed female and male university students in dignified 1920s jackets and long skirts walking across sunlit courtyard.

**Dialogue / overlay cue:** Narration only. Books, newspapers, and campus signs stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Cai Yuanpei welcoming students entering a sunlit courtyard arch.
- **Right:** Hu Shi conversing with smiling female and male students carrying blank volumes.
- Warm optimistic autumn daylight.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.
