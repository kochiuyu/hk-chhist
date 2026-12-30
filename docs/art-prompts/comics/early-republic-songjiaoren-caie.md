# Comic panel spec — `early-republic-songjiaoren-caie`

民初政局與護國運動：宋教仁、袁世凱與蔡鍔（1912–1916 年） / Early Republican Politics and National Protection: Song Jiaoren, Yuan Shikai, and Cai E (1912–1916)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s3-portraits-spec.md`](../portraits/s3-portraits-spec.md).

## Prerequisite

All canonical S3 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure. Keep `mao-zedong.jpg` (1930s–40s Yan'an) and `mao-zedong-prc.jpg` (1950s–60s PRC) strictly separated by era.

Required references for this strip:

- `public/images/figures/song-jiaoren.jpg` — Young constitutional politician (early 30s), earnest slender oval face, short neat dark moustache, neatly parted dark hair, dark navy Western lounge suit, plain dark tie.
- `public/images/figures/yuan-shikai.jpg` — Beiyang leader & president (50s), heavy-set rounded face, prominent jowls, thick white-flecked moustache, short greying hair, plain dark-grey-and-muted-gold high-collared Beiyang dress coat (zero readable medals or emblems).
- `public/images/figures/cai-e.jpg` — National Protection Army general (early 30s), crisp gaunt resolute face, short trimmed moustache, plain olive-khaki early-Republican field cap (zero stars/badges) and high-collared khaki tunic with leather cross-strap.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `song-jiaoren` | 宋教仁 / Song Jiaoren | `public/images/figures/song-jiaoren.jpg` | 組建國民黨推動政黨內閣，1913 年於上海遇刺 |
| `yuan-shikai` | 袁世凱 / Yuan Shikai | `public/images/figures/yuan-shikai.jpg` | 集權並於 1915 年底接受帝位，1916 年去世 |
| `cai-e` | 蔡鍔 / Cai E | `public/images/figures/cai-e.jpg` | 1916 年率護國軍自雲南入川反對帝制 |

Every figure ID above exists in `src/data/s3/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/early-republic-songjiaoren-caie/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/early-republic-songjiaoren-caie/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/early-republic-songjiaoren-caie/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/early-republic-songjiaoren-caie/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/early-republic-songjiaoren-caie/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/early-republic-songjiaoren-caie/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s3/comics.json` is wired later, store site-relative paths `images/comics/early-republic-songjiaoren-caie/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `xinhai-early-republic` / `warlords`, timeline `party-1912`, `song-assassination`, `warlords-1913`, `warlords-1915`, `protection-sichuan`, `yuan-death-1916`, and the referenced figure profiles in `src/data/s3/figures.json`. In August 1912 the Tongmenghui merged with other groups to form the KMT. Song Jiaoren campaigned for parliamentary seats hoping to form a party cabinet. His assassination in Shanghai on 20 March 1913 deepened conflict with Yuan Shikai. After the failed Second Revolution (Sept 1913), Yuan accepted the imperial throne in December 1915. In January 1916 General Cai E led the National Protection Army from Yunnan into Sichuan. After Yuan Shikai died on 6 June 1916, Beiyang generals fractured into rival warlord cliques. STRICTLY classroom-safe: zero gun violence, zero blood, zero deathbed scenes, zero stars or emblems.

## GitHub handoff

Generate this strip on wave branch `art/s3-comics`, or on per-comic branch `art/comic-early-republic-songjiaoren-caie` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s3-prompts-log.md`.

---

## Panel 1 — 宋教仁推動政黨內閣 / Campaigning for a party cabinet

**File:** `public/images/comics/early-republic-songjiaoren-caie/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1912 年 8 月同盟會等團體合組國民黨。宋教仁積極競選國會議席，希望由在國會佔優勢的政黨組閣，實踐憲政。
**Story beat (zh-CN):** 公元 1912 年 8 月同盟会等团体合组国民党。宋教仁积极竞选国会席位，希望由在国会占优势的政党组阁，实践宪政。
**Story beat (en):** After the Tongmenghui merged into the KMT in August 1912, Song Jiaoren campaigned energetically for parliamentary seats, hoping the winning party would form a constitutional cabinet.

**Characters and references**

- 宋教仁 — `song-jiaoren.jpg` — early 30s slender oval face, short neat dark moustache, dark navy Western lounge suit, holding blank folded document.
- Supporting: unnamed urban listeners and journalists in early-1910s suits and *changshan*.

**Dialogue / overlay cue:** Narration only. Documents, podiums, and banners stay completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Song Jiaoren speaking earnestly beside a plain wooden lecture table.
- **Centre / right:** attentive parliamentary-style audience inside a bright early-Republican brick hall.
- Crisp navy, warm wood, and pale cream palette.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 2 — 上海車站遇刺風雲 / Crisis at Shanghai station

**File:** `public/images/comics/early-republic-songjiaoren-caie/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1913 年 3 月 20 日，宋教仁在上海火車站遇刺。事件震動全國，國民黨與袁世凱的衝突迅速激化，二次革命隨之受挫。
**Story beat (zh-CN):** 公元 1913 年 3 月 20 日，宋教仁在上海火车站遇刺。事件震动全国，国民党与袁世凯的冲突迅速激化，二次革命随之受挫。
**Story beat (en):** On 20 March 1913 Song Jiaoren was assassinated at Shanghai railway station. The shock sharply deepened conflict between the KMT and Yuan Shikai, followed by the failed Second Revolution.

**Characters and references**

- 宋教仁 — `song-jiaoren.jpg` — dark navy suit, turning startled beneath iron station lamps beside misty locomotive steam (**STRICTLY NO guns, NO wounds, NO blood**).
- Supporting: unnamed startled passengers retreating into dim shadows.

**Dialogue / overlay cue:** Narration only. Classroom-safe dramatic suspense — use lamp shadows, dropped blank papers, and drifting train steam instead of violence.

**Scene and staging (left / centre / right)**

- **Left:** Song Jiaoren pausing under tall iron station eaves amidst mist.
- **Centre / right:** looming dark steam train and startled silhouettes fading into foggy night.
- High-contrast ink wash, muted amber station lamps, deep charcoal.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 袁世凱集權與稱帝 / Yuan Shikai claims the throne

**File:** `public/images/comics/early-republic-songjiaoren-caie/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 壓下二次革命後，袁世凱不斷擴張權力，並於公元 1915 年 12 月接受帝位，引發各地強烈反彈，護國運動由此興起。
**Story beat (zh-CN):** 压下二次革命后，袁世凯不断扩张权力，并于公元 1915 年 12 月接受帝位，引发各地强烈反弹，护国运动由此兴起。
**Story beat (en):** After crushing the Second Revolution, Yuan Shikai steadily concentrated authority and accepted the imperial throne in December 1915, sparking nationwide opposition and the National Protection movement.

**Characters and references**

- 袁世凱 — `yuan-shikai.jpg` — heavy-set 50s face, thick white-flecked moustache, plain dark-grey-and-gold Beiyang dress coat (zero readable medals/emblems).
- Supporting: unnamed quiet officials and guards standing along cold stone Beijing corridors.

**Dialogue / overlay cue:** Narration only. Neutral textbook framing — zero caricature, zero dragon slogans or flags.

**Scene and staging (left / centre / right)**

- **Left:** Yuan Shikai standing solidly beside towering vermilion-and-slate Beijing hall doors.
- **Centre / right:** hushed overcast courtyard stretching outward into winter mist.
- Heavy muted gold, cold grey, and charcoal.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 4 — 蔡鍔率護國軍入川 / Cai E enters Sichuan

**File:** `public/images/comics/early-republic-songjiaoren-caie/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1916 年 1 月，將領蔡鍔率領護國軍自雲南出發進入四川，與各地反袁力量呼應，對北京政府形成巨大軍事壓力。
**Story beat (zh-CN):** 公元 1916 年 1 月，将领蔡锷率领护国军自云南出发进入四川，与各地反袁力量呼应，对北京政府形成巨大军事压力。
**Story beat (en):** In January 1916 General Cai E led the National Protection Army from Yunnan into Sichuan, linking with anti-monarchy forces to mount heavy pressure on Beijing.

**Characters and references**

- 蔡鍔 — `cai-e.jpg` — early 30s gaunt resolute face, short trimmed moustache, plain olive-khaki cap (zero stars/badges) and high-collared tunic with leather cross-strap.
- Supporting: unnamed soldiers marching along steep misty Yunnan–Sichuan mountain trails.

**Dialogue / overlay cue:** Narration only. Zero cap stars, zero flag lettering, zero gore.

**Scene and staging (left / centre / right)**

- **Left:** Cai E gazing intently up a winding mountain pass.
- **Centre / right:** disciplined khaki columns moving through misty southwestern gorges.
- Olive-khaki, cool mountain slate, and ink-wash fog.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 5 — 帝制取消與軍閥割據 / End of monarchy and warlord split

**File:** `public/images/comics/early-republic-songjiaoren-caie/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 護國壓力迫使帝制取消。公元 1916 年 6 月袁世凱去世後，北洋體系失去中心，軍閥割據局面隨即展開。
**Story beat (zh-CN):** 护国压力迫使帝制取消。公元 1916 年 6 月袁世凯去世后，北洋体系失去中心，军阀割据局面随即展开。
**Story beat (en):** Mounting opposition forced the monarchy’s cancellation. After Yuan Shikai died in June 1916, the Beiyang system fractured into competing regional warlord cliques.

**Characters and references**

- 蔡鍔 — `cai-e.jpg` — reflective silhouette overlooking misty mountain ridges (do NOT depict Yuan Shikai’s deathbed).
- Supporting: unnamed soldiers resting quietly beside distant dusk campfires across separate hills hinting at division.

**Dialogue / overlay cue:** Narration only. No labelled warlord map.

**Scene and staging (left / centre / right)**

- **Left:** Cai E pausing thoughtfully on a high rocky lookout.
- **Centre / right:** wide valley fading into scattered evening smoke plumes under cool grey sky.
- Sombre reflective dusk wash.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplate lower-left.
