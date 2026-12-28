# Comic panel spec — `zhou-feudal-rites`

武王克商與周公輔成王（分封與制禮作樂）（約公元前 11 世紀） / King Wu Conquers Shang; the Duke of Zhou Assists King Cheng (c. 11th century BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-portraits-spec.md`](../portraits/s1-portraits-spec.md).

## Prerequisite

Use the canonical portraits already on `main` in `public/images/figures/<id>.jpg` as visual character references so every named figure looks identical to their Figures page portrait. Wave 1 portraits for this strip are already merged; do not wait for Wave 2.

Required references for this strip:

- `public/images/figures/king-wu-zhou.jpg` — resolute Western Zhou king, full beard, bronze-era helmet, navy-bronze armour, crimson cloak.
- `public/images/figures/duke-of-zhou.jpg` — dignified regent, long dark-grey beard, formal Zhou ceremonial cap, jade-green and cream robes.
- `public/images/figures/king-cheng-zhou.jpg` — young king, late teens/early 20s, clean-shaven, jade-beaded cap, gold and teal robes. Must not look like the Duke or King Wu.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `king-wu-zhou` | 周武王 / King Wu of Zhou | `public/images/figures/king-wu-zhou.jpg` | 牧野克商的周王 |
| `duke-of-zhou` | 周公 / Duke of Zhou | `public/images/figures/duke-of-zhou.jpg` | 武王之弟，成王初年輔政 |
| `king-cheng-zhou` | 周成王 / King Cheng of Zhou | `public/images/figures/king-cheng-zhou.jpg` | 年幼繼位的西周君主 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/zhou-feudal-rites/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/zhou-feudal-rites/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/zhou-feudal-rites/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/zhou-feudal-rites/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/zhou-feudal-rites/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/zhou-feudal-rites/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/zhou-feudal-rites/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `western-zhou-feudal` and the three figure profiles. Timeline: King Wu defeats Shang at Muye c. 1046 BCE; early grants c. 1045 BCE; Duke of Zhou’s regency c. 1043 BCE; eastern campaign c. 1042 BCE; Luoyi as an eastern centre c. 1038 BCE. King Cheng was young. Luoyi under Cheng is an eastern base while the western capital still stood — different from King Ping’s later eastward move.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave1-comics`, or on per-comic branch `art/comic-zhou-feudal-rites` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave1-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 牧野克商 / Victory at Muye

**File:** `public/images/comics/zhou-feudal-rites/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 約公元前1046年，周武王與盟軍在牧野擊敗商軍。
**Story beat (zh-CN):** 约公元前1046年，周武王与盟军在牧野击败商军。
**Story beat (en):** c. 1046 BCE: King Wu and allied forces defeat the Shang at Muye.

**Characters and references**

- 周武王 — `king-wu-zhou.jpg` — on the Zhou side, helmet and crimson cloak.
- Supporting: Zhou and allied troops, varied faces; Shang troops as a clearly different group. No readable banners.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** King Wu in dawn battlefield mist, nameplate lower-left.
- **Right:** opposing Shang ranks in the distance, smaller.
- Keep the king’s face in the middle band.

**Overlay safe zones**

- Narration: top-right — dawn sky.
- Upper-left open for a possible bubble.
- Nameplate lower-left; bottom caption strip quiet.

---

## Panel 2 — 鎬京分封 / Grants from Haojing

**File:** `public/images/comics/zhou-feudal-rites/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 武王把土地與管治權授予親族和功臣。諸侯須朝覲、進貢，戰時出兵。
**Story beat (zh-CN):** 武王把土地与管治权授予亲族和功臣。诸侯须朝觐、进贡，战时出兵。
**Story beat (en):** King Wu grants land and local authority to kin and allies. Lords owe court visits, tribute, and troops.

**Characters and references**

- 周武王 — `king-wu-zhou.jpg` — now in court, same face, royal rather than battle emphasis.
- Supporting: newly appointed lords of varied ages receiving blank tablets or ritual jades; none copy the king.

**Dialogue / overlay cue:** Narration only. Tablets stay blank.

**Scene and staging (left / centre / right)**

- **Left:** King Wu on a Haojing dais.
- **Centre-right:** lords kneeling or standing in ranks, blank tablets.
- Western Zhou timber hall, bronze vessels, no inscriptions.

**Overlay safe zones**

- Narration: top-left — hall shadow.
- Upper-right open wall.
- Nameplate lower-left for 周武王.

---

## Panel 3 — 成王年幼 / A young king succeeds

**File:** `public/images/comics/zhou-feudal-rites/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 武王去世後，成王年幼。據《史記》，武王之弟周公代為處理政務。
**Story beat (zh-CN):** 武王去世后，成王年幼。据《史记》，武王之弟周公代为处理政务。
**Story beat (en):** After King Wu’s death, King Cheng is young. The Records of the Grand Historian say the Duke of Zhou, Wu’s brother, takes charge of affairs.

**Characters and references**

- 周成王 — `king-cheng-zhou.jpg` — young, earnest, jade-beaded cap.
- 周公 — `duke-of-zhou.jpg` — older, long grey-dark beard, ceremonial cap, standing as regent.
- Supporting: courtiers, none matching either lead.

**Dialogue / overlay cue:** Narration only. Do not invent a regency speech.

**Scene and staging (left / centre / right)**

- **Left:** young King Cheng, nameplate lower-left.
- **Right:** the Duke of Zhou, nameplate lower-right.
- The two must differ in age, beard, cap, and robe colour.

**Overlay safe zones**

- Narration: top-centre — open palace wall.
- Upper-left and upper-right clear.
- Nameplates on both lower edges.

---

## Panel 4 — 周公東征 / The eastern campaign

**File:** `public/images/comics/zhou-feudal-rites/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 武王死後東方出現反抗。周公平定叛亂，周室重新安排東方封國。
**Story beat (zh-CN):** 武王死后东方出现反抗。周公平定叛乱，周室重新安排东方封国。
**Story beat (en):** Resistance rises in the east after King Wu’s death. The Duke campaigns east and Zhou reorders the eastern grants.

**Characters and references**

- 周公 — `duke-of-zhou.jpg` — in campaign dress but the same face and beard; ceremonial dignity kept.
- Supporting: Zhou troops, varied faces; eastern opponents as a separate group.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** the Duke directing the march, nameplate lower-left.
- **Right:** river and former Shang lands in haze.
- Blank banners only.

**Overlay safe zones**

- Narration: top-right — open sky.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 5 — 營洛與禮樂 / Luoyi and ritual order

**File:** `public/images/comics/zhou-feudal-rites/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 成王時召公、周公參與規劃洛邑，讓王室在較近東方諸侯的地方辦事。禮樂規定典禮中的位置和禮器，讓人看出等級。
**Story beat (zh-CN):** 成王时召公、周公参与规划洛邑，让王室在较近东方诸侯的地方办事。礼乐规定典礼中的位置和礼器，让人看出等级。
**Story beat (en):** Under King Cheng, the dukes of Shao and Zhou help plan Luoyi so the court can work nearer the eastern lords. Ritual music and vessel ranks make hierarchy visible.

**Characters and references**

- 周成王 — `king-cheng-zhou.jpg`.
- 周公 — `duke-of-zhou.jpg` — holding a blank plan or ritual tablet.
- Supporting: builders and ritual officers, varied faces. 召公 has no figure ID; if shown, keep him an unnamed extra distinct from the Duke.

**Dialogue / overlay cue:** Narration only. Plans and vessels stay blank of writing.

**Scene and staging (left / centre / right)**

- **Left:** King Cheng watching the rite or the new eastern centre.
- **Centre:** bronze vessels in ranked order, blank.
- **Right:** the Duke of Zhou with a blank plan; Luoyi timber halls rising by the Luo valley.

**Overlay safe zones**

- Narration: top strip — open sky over Luoyi.
- Upper corners clear for bubbles.
- Nameplates lower-left for 周成王 and lower-right for 周公.
