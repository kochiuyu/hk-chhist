# Comic panel spec — `jianwen-yongle-jingnan`

建文削藩、靖難之役與永樂遷都（1398–1421 年） / Jianwen’s Reduction of Princes, Jingnan Campaign, and Yongle’s Beijing (1398–1421)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s2-portraits-spec.md`](../portraits/s2-portraits-spec.md).

## Prerequisite

All canonical S2 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/jianwen.jpg` — Young Ming emperor Zhu Yunwen (early 20s), smooth clean-shaven earnest youthful face, gentle anxious eyes, tall black Ming *yishanguan* crown, muted bright-gold and pale jade-trimmed court robe.
- `public/images/figures/yongle.jpg` — Ambitious Ming emperor Zhu Di (50s), broad powerful imposing face, resolute gaze, thick glossy sculpted black beard, black Ming *yishanguan* crown, rich dark amber-gold and deep crimson court robe with wide sable trim.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `jianwen` | 建文帝 / Jianwen Emperor | `public/images/figures/jianwen.jpg` | 明太祖之孫，1398 年即位削藩，1402 年下落不明 |
| `yongle` | 明成祖（永樂帝） / Yongle Emperor (Ming Chengzu) | `public/images/figures/yongle.jpg` | 燕王朱棣，發動靖難之役，成內閣並於 1421 年遷都北京 |

Every figure ID above exists in `src/data/s2/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/jianwen-yongle-jingnan/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/jianwen-yongle-jingnan/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/jianwen-yongle-jingnan/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/jianwen-yongle-jingnan/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/jianwen-yongle-jingnan/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/jianwen-yongle-jingnan/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s2/comics.json` is wired later, store site-relative paths `images/comics/jianwen-yongle-jingnan/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `ming-autocracy` / `autocratic-measures`, `ming-rise-fall` / `wall-beijing`, timeline `jianwen-succession`, `autocratic-measures-1399`, `jinchuan-gate`, `autocratic-measures-1402`, `wall-beijing-1406`, `wall-beijing-1411`, `beijing-1421`, and the referenced figure profiles in `src/data/s2/figures.json`. In 1398 Zhu Yunwen (Jianwen Emperor) succeeded Ming Taizu and moved to reduce the power of frontier princes. In 1399 his uncle Zhu Di (Prince of Yan) launched the Jingnan campaign. In 1402 Yan forces entered Nanjing through Jinchuan Gate; Jianwen's fate remains uncertain in historical records. Ascending as the Yongle Emperor, Zhu Di began relying on Grand Secretaries (Neige) in 1402, started building the Beijing palace city (1406), dredged the Huitong Canal (1411), and formally relocated the Ming capital to Beijing in 1421. Classroom-safe: no fire deaths or gore.

## GitHub handoff

Generate this strip on wave branch `art/s2-wave1-comics`, or on per-comic branch `art/comic-jianwen-yongle-jingnan` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s2-wave1-prompts-log.md`.

---

## Panel 1 — 皇太孫即位削藩 / Jianwen reduces the princes

**File:** `public/images/comics/jianwen-yongle-jingnan/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1398 年，明太祖之孫建文帝即位。面對手握重兵的諸位叔父藩王，朝廷開始推行削藩，引起北方燕王不滿。
**Story beat (zh-CN):** 公元 1398 年，明太祖之孙建文帝即位。面对手握重兵的诸位叔父藩王，朝廷开始推行削藩，引起北方燕王不满。
**Story beat (en):** In 1398 the young Jianwen Emperor succeeded Ming Taizu. Concerned over powerful frontier uncles, his court moved to curtail the princes’ authority, provoking the Prince of Yan.

**Characters and references**

- 建文帝 — `jianwen.jpg` — youthful clean-shaven 20s face, tall black *yishanguan*, bright-gold and pale jade-trimmed robe.
- Supporting: two unnamed elder civil advisers holding blank rolled edicts.

**Dialogue / overlay cue:** Narration only. Decrees and maps stay completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Jianwen Emperor seated or standing earnestly in soft morning Nanjing palace light.
- **Centre / right:** advisers pointing quietly across a blank northern frontier layout.
- Gentle gold and pale-jade palette.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 2 — 燕王起兵靖難 / Prince of Yan rises

**File:** `public/images/comics/jianwen-yongle-jingnan/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1399 年，燕王朱棣自北平起兵南下，發動歷時三年的靖難之役，明廷內部爆發激烈內戰。
**Story beat (zh-CN):** 公元 1399 年，燕王朱棣自北平起兵南下，发动历时三年的靖难之役，明廷内部爆发激烈内战。
**Story beat (en):** In 1399 Zhu Di, Prince of Yan, mobilized troops at Beiping and marched south in the three-year Jingnan campaign, plunging the early Ming court into civil war.

**Characters and references**

- 明成祖（永樂帝） — `yongle.jpg` — broad imposing 50s face, thick sculpted black beard, dark amber-gold and crimson robe under northern sable-trimmed cloak (military prince attire matching face).
- Supporting: unnamed northern cavalry riding out through drifting snow.

**Dialogue / overlay cue:** Narration only. Banners stay blank. Classroom-safe, no gore.

**Scene and staging (left / centre / right)**

- **Left:** Zhu Di gesturing southward against wintry northern city walls.
- **Centre / right:** marching ranks receding through cold grey dust and snow flurries.
- Deep crimson, amber, and cold slate palette.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 3 — 燕軍入金川門 / Entering Jinchuan Gate

**File:** `public/images/comics/jianwen-yongle-jingnan/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1402 年，燕軍由金川門進入南京。宮城煙起，建文帝的下落至今眾說紛紜，史料仍有不同記載。
**Story beat (zh-CN):** 公元 1402 年，燕军由金川门进入南京。宫城烟起，建文帝的下落至今众说纷纭，史料仍有不同记载。
**Story beat (en):** In 1402 Yan troops entered Nanjing through Jinchuan Gate. As smoke rose over the palace, the Jianwen Emperor disappeared, leaving differing historical accounts of his fate.

**Characters and references**

- 明成祖（永樂帝） — `yongle.jpg` — entering the stone gate below.
- 建文帝 — `jianwen.jpg` — faint distant figure pausing inside hazy mist (no fire deaths or gore).
- Supporting: unnamed soldiers securing the gate without combat carnage.

**Dialogue / overlay cue:** Narration only. Gate plaque stays blank; keep Jianwen’s fate visually open and respectful.

**Scene and staging (left / centre / right)**

- **Left:** Zhu Di advancing through Nanjing’s tall archway.
- **Right:** distant misty palace roofs veiled in drifting grey smoke where Jianwen fades out of view.
- Split tension of dark crimson and pale ash mist.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 4 — 內閣初成與疏浚運河 / Grand Secretariat and Huitong Canal

**File:** `public/images/comics/jianwen-yongle-jingnan/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 朱棣即位為永樂帝後，公元 1402 年起選任官員入值處理公文，內閣逐步形成；1411 年又疏浚會通河，打通南北漕運。
**Story beat (zh-CN):** 朱棣即位为永乐帝后，公元 1402 年起选任官员入值处理公文，内阁逐步形成；1411 年又疏浚会通河，打通南北漕运。
**Story beat (en):** Ascending as the Yongle Emperor, Zhu Di began appointing officials to assist with paperwork in 1402—the seed of the Grand Secretariat (*Neige*)—and dredged the Huitong Canal in 1411 to carry grain north.

**Characters and references**

- 明成祖（永樂帝） — `yongle.jpg` — *yishanguan* crown, amber-gold and crimson imperial court robe.
- Supporting: unnamed Grand Secretaries with blank scrolls on one side; distant canal dredge workers and boats on the other.

**Dialogue / overlay cue:** Narration only. Scrolls and canal signs remain blank.

**Scene and staging (left / centre / right)**

- **Left:** Yongle conferring calmly with two robed secretaries beside blank document piles.
- **Centre / right:** window vista or misty montage of grain barges sailing north along the cleared canal.
- Warm imperial gold balanced with slate-blue water.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 5 — 營建北京與正式遷都 / Building and moving to Beijing

**File:** `public/images/comics/jianwen-yongle-jingnan/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 明成祖自公元 1406 年籌建北京宮城，至公元 1421 年正式遷都北京。政治重心北移，加強了對北方邊防的直接掌控。
**Story beat (zh-CN):** 明成祖自公元 1406 年筹建北京宫城，至公元 1421 年正式迁都北京。政治重心北移，加强了对北方边防的直接掌控。
**Story beat (en):** After beginning construction of Beijing’s palace city in 1406, the Yongle Emperor formally moved the Ming capital north in 1421, placing the court closer to the northern frontier.

**Characters and references**

- 明成祖（永樂帝） — `yongle.jpg` — commanding presence atop a broad northern marble terrace.
- Supporting: unnamed court attendants standing far back beneath golden palace eaves.

**Dialogue / overlay cue:** Narration only. No characters on palace nameplates.

**Scene and staging (left / centre / right)**

- **Left:** Yongle looking out proudly over crisp northern horizons.
- **Centre / right:** sweeping tiered golden roofs and marble courtyards of newly built Beijing.
- Crisp golden dusk over slate-blue northern sky.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.
