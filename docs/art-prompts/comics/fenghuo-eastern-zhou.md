# Comic panel spec — `fenghuo-eastern-zhou`

烽火戲諸侯與平王東遷（公元前 771–770 年） / Beacon Fires, the Fall of Haojing, and King Ping’s Move East (771–770 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 2 portraits are specified in [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md) and must be generated on `art/s1-wave2-portraits` before this comic is drawn. If a Wave 1 portrait is also required, reuse the file already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/king-you-zhou.jpg` — tense late Western Zhou king, thin moustache, tall mian crown, crimson-black robes, night-palace mood.
- `public/images/figures/king-ping-zhou.jpg` — younger travel-worn king, simpler cap, jade-cream robes, dusty cloak. Distinct from King You.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `king-you-zhou` | 周幽王 / King You of Zhou | `public/images/figures/king-you-zhou.jpg` | 西周末代君主 |
| `king-ping-zhou` | 周平王 / King Ping of Zhou | `public/images/figures/king-ping-zhou.jpg` | 770年東遷洛邑 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/fenghuo-eastern-zhou/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/fenghuo-eastern-zhou/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/fenghuo-eastern-zhou/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/fenghuo-eastern-zhou/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/fenghuo-eastern-zhou/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/fenghuo-eastern-zhou/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/fenghuo-eastern-zhou/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, seals, coins, plaques, oracle bones, paper sheets, and palace signs stay **blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, monks, sailors) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
- Classroom-safe: no graphic gore. Battle damage may show torn cloth, smoke, and a wounded stance.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.

These comics are not yet wired in `src/data/s1/comics.json`. The zone notes below are drafting guides for Antigravity, not locked overlay coordinates.

## Historical grounding

Grounded in `western-zhou-feudal` / `feudal-effects`, `spring-autumn-warring-states`, and both profiles. The Shiji records that King You changed the heir and fell out with Shen. In 771 BCE Shen joined the Quanrong and others, Haojing fell, and King You was killed. Later tradition tells of beacon fires used to trick the lords; that story must be checked separately from the court split and the fall of the capital. In 770 BCE King Ping moved the capital to Luoyi; historians use this to divide Western and Eastern Zhou. Bao Si has no figure ID.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave2-comics`, or on per-comic branch `art/comic-fenghuo-eastern-zhou` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave2-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 改立太子 / Changing the heir

**File:** `public/images/comics/fenghuo-eastern-zhou/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 《史記》記周幽王改立太子，與申侯交惡，王室內部分裂。
**Story beat (zh-CN):** 《史记》记周幽王改立太子，与申侯交恶，王室内部分裂。
**Story beat (en):** The Shiji says King You changed the heir, fell out with the lord of Shen, and split the court.

**Characters and references**

- 周幽王 — `king-you-zhou.jpg`.
- Supporting: Shen envoys and Zhou courtiers as unnamed extras, varied faces. Bao Si has no figure ID; if shown, keep her an unnamed extra distinct from any named king.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** King You on the Haojing dais.
- **Right:** divided courtiers.
- Night-palace haze.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 2 — 烽火故事 / The later beacon story

**File:** `public/images/comics/fenghuo-eastern-zhou/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 後世以「烽火戲諸侯」講述幽王失信。這則故事要和王室內部分裂、都城失守分開查證，不能單憑它解釋鎬京為何失守。
**Story beat (zh-CN):** 后世以「烽火戏诸侯」讲述幽王失信。这则故事要和王室内部分裂、都城失守分开查证，不能单凭它解释镐京为何失守。
**Story beat (en):** Later tradition tells of beacon fires used to trick the lords. Check that story separately from the court split and the fall of Haojing.

**Characters and references**

- 周幽王 — `king-you-zhou.jpg` — on a beacon terrace if the later story is illustrated.
- Supporting: beacon keepers and distant lords who arrive and leave, varied faces.

**Dialogue / overlay cue:** Narration only. Present this as later tradition, not as the sole cause of 771.

**Scene and staging (left / centre / right)**

- **Centre:** unlit or falsely lit beacon towers on hills.
- **Left:** King You.
- **Right:** lords arriving to empty alarm.

**Overlay safe zones**

- Narration: top-centre — night sky.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 3 — 鎬京失守 / Haojing falls

**File:** `public/images/comics/fenghuo-eastern-zhou/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前771年，申侯聯合犬戎等攻破鎬京，幽王被殺。
**Story beat (zh-CN):** 公元前771年，申侯联合犬戎等攻破镐京，幽王被杀。
**Story beat (en):** In 771 BCE Shen joined the Quanrong and others, Haojing fell, and King You was killed.

**Characters and references**

- 周幽王 — `king-you-zhou.jpg` — last appearance, classroom-safe: city falling, no graphic death.
- Supporting: Quanrong and Shen forces as unnamed extras, distinct from Zhou guards.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Haojing gates under attack.
- **Right:** smoke over the western capital.
- Keep violence restrained.

**Overlay safe zones**

- Narration: top-left — smoke and sky.
- Upper-right clear.
- Nameplate lower-left if the king is readable.

---

## Panel 4 — 諸侯護送 / Lords escort the court

**File:** `public/images/comics/fenghuo-eastern-zhou/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 鎬京失守後，王室更倚重諸侯護衛。東遷要靠諸侯護送。
**Story beat (zh-CN):** 镐京失守后，王室更倚重诸侯护卫。东迁要靠诸侯护送。
**Story beat (en):** After Haojing fell, the royal house depended more on the lords. The eastward move needed their escort.

**Characters and references**

- 周平王 — `king-ping-zhou.jpg` — younger, travel-worn.
- Supporting: escorting lords and carts, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** King Ping on the eastward road.
- **Right:** lordly escorts.
- Dust and dawn.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left for 周平王.

---

## Panel 5 — 東遷洛邑 / Capital at Luoyi

**File:** `public/images/comics/fenghuo-eastern-zhou/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前770年，周平王把都城遷到洛邑。王室失去西方部分土地和收入。史家以此為西周、東周之界。
**Story beat (zh-CN):** 公元前770年，周平王把都城迁到洛邑。王室失去西方部分土地和收入。史家以此为西周、东周之界。
**Story beat (en):** In 770 BCE King Ping moves the capital to Luoyi. The house loses western lands and income. Historians mark this as the start of Eastern Zhou.

**Characters and references**

- 周平王 — `king-ping-zhou.jpg`.
- Supporting: Luoyi residents and remaining officials, varied faces.

**Dialogue / overlay cue:** Narration only. Distinguish this forced eastern move from the earlier Luoyi base under King Cheng.

**Scene and staging (left / centre / right)**

- **Left / centre:** King Ping entering Luoyi.
- **Right:** the Luo valley.
- Open sky.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.
