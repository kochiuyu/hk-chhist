# Comic panel spec — `anti-japanese-taierzhuang-yicheng`

全面抗戰正面戰場：李宗仁台兒莊大捷與張自忠宜城殉國（1937–1940 年） / Frontline Resistance: Li Zongren at Taierzhuang and Zhang Zizhong at Yicheng (1937–1940)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s3-portraits-spec.md`](../portraits/s3-portraits-spec.md).

## Prerequisite

All canonical S3 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure. Keep `mao-zedong.jpg` (1930s–40s Yan'an) and `mao-zedong-prc.jpg` (1950s–60s PRC) strictly separated by era.

Required references for this strip:

- `public/images/figures/chiang-kai-shek.jpg` — Nationalist leader (40s–50s), lean firm cheekbones, closely cropped shaved-head hairline, neat short dark moustache, plain muted olive-khaki high-collared Republican officer tunic with Sam Browne belt (zero badges, rank emblems, or medals).
- `public/images/figures/li-zongren.jpg` — Fifth War Area commander (40s), broader square-round calm face, clean-shaven, olive-brown wool wartime field tunic with high collar and heavy cloth overcoat lapel (zero emblems or badges).
- `public/images/figures/zhang-zizhong.jpg` — Frontline commander (40s–50s), rugged broad heroic face, strong dark brows, faint short dark moustache, weathered khaki-grey field uniform with unadorned high collar and dusty dark-brown wool cape/coat (zero emblems or gore).

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `chiang-kai-shek` | 蔣介石 / Chiang Kai-shek | `public/images/figures/chiang-kai-shek.jpg` | 1937 年全面抗戰爆發後統籌國民政府持久抗戰 |
| `li-zongren` | 李宗仁 / Li Zongren | `public/images/figures/li-zongren.jpg` | 第五戰區司令長官，1938 年指揮台兒莊大捷 |
| `zhang-zizhong` | 張自忠 / Zhang Zizhong | `public/images/figures/zhang-zizhong.jpg` | 第三十三集團軍總司令，1940 年棗宜會戰陣亡 |

Every figure ID above exists in `src/data/s3/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/anti-japanese-taierzhuang-yicheng/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/anti-japanese-taierzhuang-yicheng/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/anti-japanese-taierzhuang-yicheng/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/anti-japanese-taierzhuang-yicheng/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/anti-japanese-taierzhuang-yicheng/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/anti-japanese-taierzhuang-yicheng/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s3/comics.json` is wired later, store site-relative paths `images/comics/anti-japanese-taierzhuang-yicheng/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `anti-japanese-war` / `invasion-course`, timeline `july7-1937`, `shanghai-1937`, `taierzhuang-battle`, `invasion-course-1938`, `yicheng-zhang`, and the referenced figure profiles in `src/data/s3/figures.json`. The Marco Polo Bridge Incident (7 July 1937) triggered full-scale war, followed by Shanghai (13 August 1937) and Nanjing (December 1937). In spring 1938 Fifth War Area commander Li Zongren coordinated diverse units around Xuzhou, pinning forces at Taierzhuang while flanking units struck back (April 1938). After Wuhan (1938) moved China into protracted war, Zhang Zizhong—commander of the 33rd Army Group—crossed the Han River during the Zaoyang–Yichang campaign and died surrounded near Yicheng in May 1940. Classroom-safe: ZERO gore, ZERO wounds, ZERO flags/stars/insignia/emblems.

## GitHub handoff

Generate this strip on wave branch `art/s3-comics`, or on per-comic branch `art/comic-anti-japanese-taierzhuang-yicheng` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s3-prompts-log.md`.

---

## Panel 1 — 七七事變與全面抗戰 / Outbreak of full-scale war

**File:** `public/images/comics/anti-japanese-taierzhuang-yicheng/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1937 年 7 月 7 日盧溝橋事變爆發，局部侵略演變為全面抗戰。國民政府調整部署，準備面對漫長而艱苦的戰事。
**Story beat (zh-CN):** 公元 1937 年 7 月 7 日卢沟桥事变爆发，局部侵略演变为全面抗战。国民政府调整部署，准备面对漫长而艰苦的战事。
**Story beat (en):** On 7 July 1937 the Marco Polo Bridge Incident escalated regional aggression into full-scale war, leading the National Government to prepare for prolonged resistance.

**Characters and references**

- 蔣介石 — `chiang-kai-shek.jpg` — lean cropped hair, short moustache, plain olive-khaki tunic (zero badges or medals).
- Supporting: distant misty stone arched bridge evoking Lugouqiao with quiet sentries (zero gunfire gore).

**Dialogue / overlay cue:** Narration only. Zero flags, emblems, or slogans.

**Scene and staging (left / centre / right)**

- **Left:** Chiang Kai-shek looking gravely toward northern horizons in overcast dusk.
- **Centre / right:** silhouetted stone lion bridge vanishing into stormy grey mist.
- Solemn olive-khaki, charcoal, and slate-grey.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 2 — 李宗仁統籌第五戰區 / Coordinating the Fifth War Area

**File:** `public/images/comics/anti-japanese-taierzhuang-yicheng/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1938 年春徐州會戰期間，第五戰區司令長官李宗仁協調不同派系部隊，在台兒莊與外圍部署牽制與反擊。
**Story beat (zh-CN):** 公元 1938 年春徐州会战期间，第五战区司令长官李宗仁协调不同派系部队，在台儿庄与外围部署牵制与反击。
**Story beat (en):** In spring 1938 Fifth War Area commander Li Zongren coordinated troops from different factions around Xuzhou, combining inside defence with outer flanking counterattacks.

**Characters and references**

- 李宗仁 — `li-zongren.jpg` — broader square-round calm face, **clean-shaven**, plain olive-brown wool field tunic and heavy overcoat lapel (zero emblems).
- Supporting: unnamed staff officers gathered calmly around a plain relief table with blank terrain contours.

**Dialogue / overlay cue:** Narration only. Maps and tables contain zero readable text or unit symbols.

**Scene and staging (left / centre / right)**

- **Left:** Li Zongren leaning calmly over a wooden map table.
- **Centre / right:** focused officers in varied plain overcoats beneath hanging lamp glow.
- Warm lamp ochre contrasting muted olive-brown.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 台兒莊大捷 / Victory at Taierzhuang

**File:** `public/images/comics/anti-japanese-taierzhuang-yicheng/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1938 年 4 月，守軍在台兒莊城內牽制日軍，外圍部隊由側後方反擊，取得正面戰場一次鼓舞人心的重要勝利。
**Story beat (zh-CN):** 公元 1938 年 4 月，守军在台儿庄城内牵制日军，外围部队由侧后方反击，取得正面战场一次鼓舞人心的重要胜利。
**Story beat (en):** In April 1938 defenders pinned enemy units inside walled Taierzhuang while flanking forces counterattacked, achieving a major morale-boosting frontline victory.

**Characters and references**

- 李宗仁 — `li-zongren.jpg` — olive-brown overcoat, watching northern plains through clearing smoke.
- Supporting: unnamed weary defenders behind brick town ramparts amidst pale drifting dust (no gore, no bodies).

**Dialogue / overlay cue:** Narration only. Classroom-safe — smoke, cracked brick, and resolve, zero blood.

**Scene and staging (left / centre / right)**

- **Left:** Li Zongren standing firm beside low canal embankment.
- **Centre / right:** battered low brick town wall with defenders holding steady as outer columns advance through mist.
- Bold ink hatching, dusty ochre, and clearing pale sky.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 4 — 張自忠渡漢水出擊 / Crossing the Han River

**File:** `public/images/comics/anti-japanese-taierzhuang-yicheng/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 武漢會戰後抗戰進入相持階段。公元 1940 年 5 月棗宜會戰中，張自忠從漢水西岸渡河，親率部隊迎戰。
**Story beat (zh-CN):** 武汉会战后抗战进入相持阶段。公元 1940 年 5 月枣宜会战中，张自忠从汉水西岸渡河，亲率部队迎战。
**Story beat (en):** As China entered protracted resistance, 33rd Army Group commander Zhang Zizhong crossed the Han River in May 1940 to lead troops directly in the Zaoyang–Yichang campaign.

**Characters and references**

- 張自忠 — `zhang-zizhong.jpg` — rugged broad heroic face, strong dark brows, faint short dark moustache, weathered khaki-grey uniform and dark-brown wool cape/coat (zero emblems).
- Supporting: unnamed soldiers crossing misty riverboats under dawn overcast.

**Dialogue / overlay cue:** Narration only. Zero flags or insignia.

**Scene and staging (left / centre / right)**

- **Left:** Zhang Zizhong standing upright in the bow of a wooden crossing boat.
- **Centre / right:** misty grey riverboats sliding across wide dawn water toward low hills.
- Weathered khaki, dark brown, and cool slate mist.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 5 — 宜城殉國與持久抗戰 / Standing fast at Yicheng

**File:** `public/images/comics/anti-japanese-taierzhuang-yicheng/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 張自忠率軍在湖北宜城一帶遭日軍包圍後陣亡。正面戰場的堅守與敵後游擊隊互相配合，共同支撐起持久抗戰。
**Story beat (zh-CN):** 张自忠率军在湖北宜城一带遭日军包围后阵亡。正面战场的坚守与敌后游击队互相配合，共同支撑起持久抗战。
**Story beat (en):** Surrounded near Yicheng in Hubei, Zhang Zizhong fell in battle. Frontline sacrifice and behind-the-lines guerrilla resistance together sustained the protracted war.

**Characters and references**

- 張自忠 — `zhang-zizhong.jpg` — dignified resolute silhouette on a smoke-veiled hillside ridge (**STRICTLY NO wounds, NO blood, NO corpse**).
- Supporting: distant quiet mountain horizon at dusk.

**Dialogue / overlay cue:** Narration only. Classroom-safe heroic restraint.

**Scene and staging (left / centre / right)**

- **Left:** Zhang Zizhong looking steadily into drifting overcast smoke.
- **Centre / right:** sweeping ink-wash hills fading into soft dusk clouds.
- Solemn muted charcoal, khaki-grey, and fading amber.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplate lower-left.
