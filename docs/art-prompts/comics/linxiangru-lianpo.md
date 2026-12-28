# Comic panel spec — `linxiangru-lianpo`

藺相如完璧歸趙與負荊請罪（趙惠文王時期） / Lin Xiangru, the Zhao Jade, and Reconciliation with Lian Po (reign of King Huiwen of Zhao)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave4-portraits-spec.md`](../portraits/s1-wave4-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 4 portraits are specified in [`s1-wave4-portraits-spec.md`](../portraits/s1-wave4-portraits-spec.md) and must be generated on `art/s1-wave4-portraits` before this comic is drawn. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/lin-xiangru.jpg` — Zhao civil minister, lean composed face, light beard, dark official cap, slate-blue robes, blank disc. Distinct from Lian Po.
- `public/images/figures/lian-po.jpg` — veteran Zhao general, square weathered face, full grey beard, iron helmet, dark lamellar. Distinct from Lin Xiangru.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `lin-xiangru` | 藺相如 / Lin Xiangru | `public/images/figures/lin-xiangru.jpg` | 出使護璧、澠池維護趙王，後來位在廉頗之上 |
| `lian-po` | 廉頗 / Lian Po | `public/images/figures/lian-po.jpg` | 趙國名將，與藺相如由不和到和解 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed. The Qin king and King Huiwen of Zhao have no figure IDs; keep them unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/linxiangru-lianpo/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/linxiangru-lianpo/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/linxiangru-lianpo/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/linxiangru-lianpo/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/linxiangru-lianpo/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/linxiangru-lianpo/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/linxiangru-lianpo/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `spring-autumn-warring-states` / `case-studies` and both profiles. The Records of the Grand Historian, written under the Han, place Lin Xiangru under King Huiwen of Zhao: he kept the He jade on a Qin mission, defended Zhao at Mianchi, and later ranked above Lian Po. The two men then reconciled. Dates of missions can be checked against Warring States chronologies; private dialogue cannot be verified word for word. Do not invent quotations.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave4-comics`, or on per-comic branch `art/comic-linxiangru-lianpo` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave4-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 秦索和氏璧 / Qin asks for the jade

**File:** `public/images/comics/linxiangru-lianpo/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 《史記》記秦國向趙索取和氏璧。趙國既怕得罪強秦，又不肯輕易交出寶物。
**Story beat (zh-CN):** 《史记》记秦国向赵索取和氏璧。赵国既怕得罪强秦，又不肯轻易交出宝物。
**Story beat (en):** The Records say Qin asked Zhao for the He jade. Zhao feared offending Qin and did not wish to give the treasure away lightly.

**Characters and references**

- 藺相如 — `lin-xiangru.jpg` — present at the Zhao court.
- Supporting: an unnamed Zhao king; unnamed Qin envoy.

**Dialogue / overlay cue:** Narration only. The jade stays a blank disc with no inscription.

**Scene and staging (left / centre / right)**

- **Left:** Lin Xiangru.
- **Centre:** the blank jade disc on a stand.
- **Right:** unnamed Zhao king and Qin envoy.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 2 — 完璧歸趙 / The jade returns to Zhao

**File:** `public/images/comics/linxiangru-lianpo/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 藺相如奉璧入秦，察覺秦王無意償城，便設法把璧送回趙國。這是弱國使臣在強秦壓力下的周旋。
**Story beat (zh-CN):** 蔺相如奉璧入秦，察觉秦王无意偿城，便设法把璧送回赵国。这是弱国使臣在强秦压力下的周旋。
**Story beat (en):** Lin Xiangru took the jade to Qin. Seeing that Qin would not give the promised cities, he arranged for the jade to return to Zhao. This is a weaker state’s envoy under Qin pressure.

**Characters and references**

- 藺相如 — `lin-xiangru.jpg`.
- Supporting: an unnamed Qin king; unnamed attendants.

**Dialogue / overlay cue:** Narration only. Do not invent speech-bubble wording.

**Scene and staging (left / centre / right)**

- **Left:** Lin Xiangru holding the blank disc.
- **Right:** unnamed Qin king on a colder Qin dais.
- Palace tension, no gore.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 澠池之會 / Meeting at Mianchi

**File:** `public/images/comics/linxiangru-lianpo/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 後來秦趙在澠池相會。藺相如維護趙王的地位，不讓趙國在禮儀上受辱。
**Story beat (zh-CN):** 后来秦赵在渑池相会。蔺相如维护赵王的地位，不让赵国在礼仪上受辱。
**Story beat (en):** Qin and Zhao later met at Mianchi. Lin Xiangru defended the Zhao king’s standing so that Zhao would not be humiliated in the ceremony.

**Characters and references**

- 藺相如 — `lin-xiangru.jpg`.
- Supporting: unnamed Zhao and Qin kings; musicians with blank instruments.

**Dialogue / overlay cue:** Narration only. No writing on vessels or tablets.

**Scene and staging (left / centre / right)**

- **Left:** unnamed Zhao king.
- **Centre:** Lin Xiangru standing forward.
- **Right:** unnamed Qin king.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-centre or lower-left.

---

## Panel 4 — 位在廉頗之上 / Ranked above Lian Po

**File:** `public/images/comics/linxiangru-lianpo/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 回國後，藺相如位在廉頗之上。廉頗不服，揚言要羞辱他。一文一武的不和，削弱的是趙國自己。
**Story beat (zh-CN):** 回国后，蔺相如位在廉颇之上。廉颇不服，扬言要羞辱他。一文一武的不和，削弱的是赵国自己。
**Story beat (en):** After returning, Lin Xiangru ranked above Lian Po. Lian Po resented this and threatened to humiliate him. Discord between the civil minister and the general weakened Zhao itself.

**Characters and references**

- 藺相如 — `lin-xiangru.jpg`.
- 廉頗 — `lian-po.jpg`.
- Keep civil cap and general’s helmet unmistakably different.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Lin Xiangru in court robes.
- **Right:** Lian Po in armour, turning away.
- Street or court gate between them.

**Overlay safe zones**

- Narration: top-centre.
- Upper-left and upper-right clear.
- Nameplates lower-left and lower-right.

---

## Panel 5 — 負荊請罪 / Lian Po asks pardon

**File:** `public/images/comics/linxiangru-lianpo/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 藺相如避讓廉頗，說要以國事為先。廉頗其後負荊請罪，兩人和解。後世稱為將相和。
**Story beat (zh-CN):** 蔺相如避让廉颇，说要以国事为先。廉颇其后负荆请罪，两人和解。后世称为将相和。
**Story beat (en):** Lin Xiangru avoided a clash and put the state first. Lian Po later came with a thorn branch to ask pardon, and the two reconciled. Later tradition calls this the harmony of general and minister.

**Characters and references**

- 廉頗 — `lian-po.jpg` — bare upper back or loosened armour, carrying a thorn branch, no gore.
- 藺相如 — `lin-xiangru.jpg` — receiving him.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Lian Po with the thorn branch.
- **Right:** Lin Xiangru stepping forward.
- Quiet courtyard.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and lower-right.
