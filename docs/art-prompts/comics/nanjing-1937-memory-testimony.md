# Comic panel spec — `nanjing-1937-memory-testimony`

南京陷落、庇護與歷史記憶（1937 年） / Fall of Nanjing, Refuge, and Historical Testimony (1937)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s3-wave2-portraits-spec.md`](../portraits/s3-wave2-portraits-spec.md).

## Prerequisite

All canonical S3 portraits below are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel.

Required references for this strip:

- `public/images/figures/chiang-kai-shek.jpg` — 蔣介石 — Nationalist leader (40s–50s), lean angular face, closely cropped head, neat dark moustache, plain muted olive-khaki tunic (zero badges/stars).

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `chiang-kai-shek` | 蔣介石 / Chiang Kai-shek | `public/images/figures/chiang-kai-shek.jpg` | 1937 年全面抗戰初指揮南京外圍防務與西遷 |

Every figure ID above exists in `src/data/s3/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/nanjing-1937-memory-testimony/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/nanjing-1937-memory-testimony/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/nanjing-1937-memory-testimony/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/nanjing-1937-memory-testimony/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/nanjing-1937-memory-testimony/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/nanjing-1937-memory-testimony/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s3/comics.json` is wired later, store site-relative paths `images/comics/nanjing-1937-memory-testimony/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `anti-japanese-war` / `invasion-course`, timeline `invasion-course-1937`, and S3 portrait specs. On 13 December 1937 Japanese forces occupied Nanjing, carrying out the Nanjing Massacre against civilians and captured soldiers—atrocities documented in survivor testimonies and archival records. **CRITICAL CLASSROOM-SAFE & NEUTRALITY RULE:** zero graphic blood, gore, bodies, shootings, executions, or terror scenes! Depict the historical tragedy respectfully through P1 defence/evacuation command, P2 civilians evacuating at dusk, P3 solemn shelter/safety zone care, P4 archival documentation/testimony notebooks (blank pages), and P5 quiet memorial remembrance at dawn. Zero flags, emblems, stars, or text.

## GitHub handoff

Generate this strip on wave branch `art/s3-wave2-comics`, or on per-comic branch `art/comic-nanjing-1937-memory-testimony` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s3-wave2-prompts-log.md`.

---

## Panel 1 — 局勢危急與撤離部署 / Defence directive and evacuation

**File:** `public/images/comics/nanjing-1937-memory-testimony/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1937 年 11 月淞滬會戰結束後，日軍沿長江逼近南京。國民政府部署撤離機構至內地並組織外圍防禦。
**Story beat (zh-CN):** 公元 1937 年 11 月淞沪会战结束后，日军沿长江逼近南京。国民政府部署撤离机构至内地并组织外围防御。
**Story beat (en):** As Japanese forces pushed up the Yangtze after Shanghai in late 1937, the government moved offices inland while preparing defences around Nanjing.

**Characters and references**

- 蔣介石 — `chiang-kai-shek.jpg` — grave composed expression, plain olive-khaki tunic (zero badges/stars).
- Supporting: unnamed staff officers studying a completely blank river map table.

**Dialogue / overlay cue:** Narration only. Maps completely blank; zero emblems/flags.

**Scene and staging (left / centre / right)**

- **Left:** Chiang Kai-shek looking sombrely over blank map desk.
- **Right:** packed wooden crates waiting quietly beside dimly lit corridor.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 市民倉促西撤 / Civilians evacuating Nanjing

**File:** `public/images/comics/nanjing-1937-memory-testimony/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 面對戰火逼近，大批南京居民扶老攜幼沿長江碼頭與西行道路撤離，城市籠罩在沉重陰霾之中。
**Story beat (zh-CN):** 面对战火逼近，大批南京居民扶老携幼沿长江码头与西行道路撤离，城市笼罩在沉重阴霾之中。
**Story beat (en):** With fighting approaching, thousands of Nanjing residents gathered at river wharves and western roads with modest bundles, seeking shelter upstream.

**Characters and references**

- Supporting: unnamed varied families, elders, mothers with small children carrying plain cloth bundles walking steadily toward wooden river ferries in winter mist.

**Dialogue / overlay cue:** Narration only. Classroom-safe — zero violence, blood, or weapons fired.

**Scene and staging (left / centre / right)**

- **Left / centre:** quiet line of civilians boarding riverboats under heavy overcast sky.
- **Right:** grey stone city gate receding through winter haze.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 南京陷落與安全區庇護 / Fall of Nanjing and shelter

**File:** `public/images/comics/nanjing-1937-memory-testimony/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1937 年 12 月 13 日南京陷落，侵華日軍展開大規模暴行，造成無數平民與俘虜遇難；部分留守人士在安全區內盡力救助難民。
**Story beat (zh-CN):** 公元 1937 年 12 月 13 日南京陷落，侵华日军展开大规模暴行，造成无数平民与俘虏遇难；部分留守人士在安全区内尽力救助难民。
**Story beat (en):** On 13 December 1937 Nanjing fell and Japanese forces carried out mass atrocities against civilians and captured soldiers. Inside designated safety zones, volunteers worked to shelter frightened families.

**Characters and references**

- Supporting: unnamed doctors, volunteers, and worried families huddled respectfully inside a candlelit brick hall behind plain closed wooden doors.

**Dialogue / overlay cue:** Narration only. **STRICTLY classroom-safe:** NO blood, NO gore, NO soldiers attacking, NO corpses, NO burning buildings.

**Scene and staging (left / centre / right)**

- **Left / centre:** dim brick courtyard interior where volunteers share warm tea bowls and blankets with sheltered families.
- **Right:** barred wooden window looking onto grey December fog.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 證言與檔案保存 / Testimony and archival record

**File:** `public/images/comics/nanjing-1937-memory-testimony/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 戰後與歷年來，倖存者口述證言、記者報道與各類歷史檔案保存了南京大屠殺的事實，成為研究戰爭暴行與防止重演的重要依據。
**Story beat (zh-CN):** 战后与历年来，幸存者口述证言、记者报道与各类历史档案保存了南京大屠杀的事实，成为研究战争暴行与防止重演的重要依据。
**Story beat (en):** Survivor testimonies, contemporary dispatches, and archival files preserve the factual record of the Nanjing Massacre for historical inquiry and remembrance.

**Characters and references**

- Supporting: unnamed elderly survivor speaking calmly across a table while an archivist listens and takes notes on completely blank notebooks beside plain stacked folders.

**Dialogue / overlay cue:** Narration only. All notebooks, photos, and archival folders stay completely blank of writing or faces.

**Scene and staging (left / centre / right)**

- **Left:** quiet interview desk lit by warm afternoon window.
- **Right:** neat timber shelves lined with plain archival boxes.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 銘記歷史、珍視和平 / Solemn remembrance and peace

**File:** `public/images/comics/nanjing-1937-memory-testimony/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 面對沉重歷史，後世透過學術考據與紀念教育保存記憶，提醒社會珍惜和平與尊重生命。
**Story beat (zh-CN):** 面对沉重历史，后世通过学术考据与纪念教育保存记忆，提醒社会珍惜和平与尊重生命。
**Story beat (en):** Through historical study and solemn remembrance, later generations honour the victims and reflect on the enduring value of peace.

**Characters and references**

- Supporting: unnamed young students and elders standing quietly in muted winter coats holding pale white flowers before a simple plain dark stone memorial wall (zero inscriptions or emblems).

**Dialogue / overlay cue:** Narration only. Plain uninscribed memorial stone; calm quiet morning mist.

**Scene and staging (left / centre / right)**

- **Left / centre:** quiet visitors placing pale blossoms along broad grey granite steps.
- **Right:** bare winter trees against pale golden-slate dawn.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
