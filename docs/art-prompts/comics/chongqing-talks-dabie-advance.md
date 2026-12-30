# Comic panel spec — `chongqing-talks-dabie-advance`

重慶談判至挺進大別山：蔣介石、毛澤東與劉伯承（1945–1947 年） / From Chongqing Talks to the Dabie Mountains: Chiang Kai-shek, Mao Zedong, and Liu Bocheng (1945–1947)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s3-portraits-spec.md`](../portraits/s3-portraits-spec.md).

## Prerequisite

All canonical S3 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure. Keep `mao-zedong.jpg` (1930s–40s Yan'an) and `mao-zedong-prc.jpg` (1950s–60s PRC) strictly separated by era.

Required references for this strip:

- `public/images/figures/chiang-kai-shek.jpg` — Nationalist leader (40s–50s), lean firm cheekbones, closely cropped shaved-head hairline, neat short dark moustache, plain muted olive-khaki high-collared Republican officer tunic with Sam Browne belt (zero badges, rank emblems, or medals).
- `public/images/figures/mao-zedong.jpg` — **Wartime / Yan'an era (1930s–40s):** leaner younger-middle-aged face than `mao-zedong-prc.jpg`, swept-back thick dark hair, clean-shaven, faded ash-blue-grey coarse cotton field tunic with open top button (zero red stars, caps, or insignia).
- `public/images/figures/liu-bocheng.jpg` — PLA commander (50s), dignified weathered face, **thin wire-rimmed round spectacles**, clean-shaven, olive-drab quilted field jacket and dark-grey visorless plain cloth cap (zero red stars or insignia).

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `chiang-kai-shek` | 蔣介石 / Chiang Kai-shek | `public/images/figures/chiang-kai-shek.jpg` | 1945 年重慶談判，1946 年內戰爆發後領導國軍 |
| `mao-zedong` | 毛澤東 / Mao Zedong | `public/images/figures/mao-zedong.jpg` | 延安時期形象；重慶談判與撤離延安轉戰陝北 |
| `liu-bocheng` | 劉伯承 / Liu Bocheng | `public/images/figures/liu-bocheng.jpg` | 1947 年率部渡黃河挺進大別山 |

Every figure ID above exists in `src/data/s3/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/chongqing-talks-dabie-advance/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/chongqing-talks-dabie-advance/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/chongqing-talks-dabie-advance/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/chongqing-talks-dabie-advance/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/chongqing-talks-dabie-advance/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/chongqing-talks-dabie-advance/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s3/comics.json` is wired later, store site-relative paths `images/comics/chongqing-talks-dabie-advance/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `civil-war` / `civil-war-overview`, timeline `civil-war-overview-1945`, `chongqing-pcc`, `truce-1946`, `civil-war-1946`, `yanan-withdrawal`, `dabie-advance`, and the referenced figure profiles in `src/data/s3/figures.json`. After Japan's surrender, Chiang Kai-shek and Mao Zedong held the Chongqing negotiations resulting in the Double Tenth Agreement (10 October 1945). The Political Consultative Conference and truce followed in January 1946, yet army integration and local authority remained unresolved, and full-scale civil war began in June 1946. In March 1947 CPC leaders withdrew from Yan'an. In August 1947 Liu Bocheng (with political commissar Deng Xiaoping mentioned in narration only — do NOT add `deng-xiaoping` portrait since that portrait is 70s Reform era!) crossed the Yellow River southward into the Dabie Mountains. MUST use `mao-zedong.jpg` (1930s–40s Yan'an tunic, NOT `mao-zedong-prc.jpg`). Strictly neutral, zero red stars/emblems/badges/flags, zero gore.

## GitHub handoff

Generate this strip on wave branch `art/s3-comics`, or on per-comic branch `art/comic-chongqing-talks-dabie-advance` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s3-prompts-log.md`.

---

## Panel 1 — 重慶談判與《雙十協定》 / Chongqing talks

**File:** `public/images/comics/chongqing-talks-dabie-advance/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 抗戰勝利後，公元 1945 年 10 月 10 日國共在重慶達成《雙十協定》。然而軍隊整編與地方政權等核心問題仍未解決。
**Story beat (zh-CN):** 抗战胜利后，公元 1945 年 10 月 10 日国共在重庆达成《双十协定》。然而军队整编与地方政权等核心问题仍未解决。
**Story beat (en):** After victory over Japan, the KMT and CPC signed the Double Tenth Agreement in Chongqing on 10 October 1945, though army integration and regional authority remained unresolved.

**Characters and references**

- 蔣介石 — `chiang-kai-shek.jpg` — left, lean cropped hair, moustache, plain olive-khaki tunic (zero badges).
- 毛澤東 — `mao-zedong.jpg` — right, **wartime leaner 40s–early 50s face**, dark hair, plain ash-blue-grey Zhongshan/field tunic (NOT `mao-zedong-prc.jpg`, zero pins/stars).
- Supporting: quiet wooden meeting table with completely blank treaty folders.

**Dialogue / overlay cue:** Narration only. Strictly balanced neutral staging; zero flags, slogans, or emblems.

**Scene and staging (left / centre / right)**

- **Left:** Chiang Kai-shek seated upright beside a teacup and blank folio.
- **Right:** Mao Zedong seated calmly across a sunlit window room overlooking misty Chongqing hills.
- Neutral warm-grey palette, dignified parity.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 2 — 停戰破裂與全面內戰 / Truce fails, civil war begins

**File:** `public/images/comics/chongqing-talks-dabie-advance/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 儘管公元 1946 年 1 月召開政協並達成停戰協議，雙方互信不足，6 月全面內戰終究爆發，和平希望落空。
**Story beat (zh-CN):** 尽管公元 1946 年 1 月召开政协并达成停战协议，双方互信不足，6 月全面内战终究爆发，和平希望落空。
**Story beat (en):** Despite the January 1946 truce and Political Consultative Conference, mistrust persisted and full-scale civil war erupted in June 1946.

**Characters and references**

- 蔣介石 — `chiang-kai-shek.jpg` — austere profile beside tall window looking out toward gathering storm clouds.
- Supporting: unnamed staff officers carrying blank dispatch tubes along shadowed corridors.

**Dialogue / overlay cue:** Narration only. Zero flags or emblems; neutral sombre mood.

**Scene and staging (left / centre / right)**

- **Left:** Chiang Kai-shek standing grave and still in overcast light.
- **Centre / right:** darkening rain-swept courtyard and distant ridge horizon.
- Subdued olive-khaki and charcoal slate.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 3 — 撤離延安轉戰陝北 / Withdrawing from Yan’an

**File:** `public/images/comics/chongqing-talks-dabie-advance/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1947 年 3 月，中共中央主動撤離延安，轉入陝北黃土高原採取運動戰術，牽制對方主力部隊。
**Story beat (zh-CN):** 公元 1947 年 3 月，中共中央主动撤离延安，转入陕北黄土高原采取运动战术，牵制对方主力部队。
**Story beat (en):** In March 1947 the CPC leadership withdrew from Yan’an into northern Shaanxi’s loess hills, shifting to mobile operations to tie down opposing forces.

**Characters and references**

- 毛澤東 — `mao-zedong.jpg` — **MUST use Yan'an portrait**: leaner face, thick dark hair, faded ash-blue-grey coarse cotton field tunic (zero red stars or insignia).
- Supporting: unnamed attendants and pack mules moving quietly up dry ochre loess paths.

**Dialogue / overlay cue:** Narration only. Zero red stars, flags, or slogans.

**Scene and staging (left / centre / right)**

- **Left:** Mao Zedong pausing to glance back over windy highland ridges.
- **Centre / right:** sweeping terraced loess cliffs fading into pale spring dust.
- Dry warm ochre and faded ash-blue.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 4 — 強渡黃河南下 / Crossing the Yellow River

**File:** `public/images/comics/chongqing-talks-dabie-advance/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1947 年 8 月，劉伯承與政治委員鄧小平率部渡過黃河，展開南下進軍，改變了戰局原有的進攻態勢。
**Story beat (zh-CN):** 公元 1947 年 8 月，刘伯承与政治委员邓小平率部渡过黄河，展开南下进军，改变了战局原有的进攻态势。
**Story beat (en):** In August 1947 Liu Bocheng and political commissar Deng Xiaoping led troops across the Yellow River southward, shifting the war’s strategic momentum.

**Characters and references**

- 劉伯承 — `liu-bocheng.jpg` — 50s dignified weathered face, **thin wire-rimmed round spectacles**, clean-shaven, olive-drab quilted jacket, dark-grey visorless plain cap (zero red stars or insignia).
- Supporting: unnamed PLA soldiers rowing timber barges across wide ochre river waters (**do NOT use the 1970s `deng-xiaoping.jpg` portrait here** — mention Deng Xiaoping in narration only).

**Dialogue / overlay cue:** Narration only. Zero cap stars, zero flags, zero gore.

**Scene and staging (left / centre / right)**

- **Left:** Liu Bocheng watching boat formations steadily from the muddy riverbank.
- **Centre / right:** sweeping wooden riverboats pushing through broad misty Yellow River currents.
- Muted olive-drab, silt ochre, and dawn slate.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 5 — 挺進大別山 / Entering the Dabie Mountains

**File:** `public/images/comics/chongqing-talks-dabie-advance/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 劉鄧大軍隨即進入大別山區，把戰線推進到國民政府控制區的腹地，為翌年的大規模決戰鋪開形勢。
**Story beat (zh-CN):** 刘邓大军随即进入大别山区，把战线推进到国民政府控制区的腹地，为翌年的大规模决战铺开形势。
**Story beat (en):** Advancing into the Dabie Mountains brought the fighting into the heartland of Nationalist-controlled territory, setting the stage for the decisive campaigns of 1948.

**Characters and references**

- 劉伯承 — `liu-bocheng.jpg` — wire-rimmed spectacles, visorless plain cap (zero stars), standing on a misty forested ridge.
- Supporting: unnamed columns descending fog-filled mountain passes in quiet order.

**Dialogue / overlay cue:** Narration only. Zero stars or banners.

**Scene and staging (left / centre / right)**

- **Left:** Liu Bocheng peering thoughtfully down misty wooded ridges.
- **Centre / right:** layered ink-wash peaks receding into soft morning haze.
- Calm olive-drab, slate-green, and parchment mist.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.
