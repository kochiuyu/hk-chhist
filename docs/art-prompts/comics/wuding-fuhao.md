# Comic panel spec — `wuding-fuhao`

武丁與婦好出征（殷墟甲骨）（約公元前 13 世紀） / Wu Ding and Fu Hao on Campaign, with Yinxu Oracle Bones (c. 13th century BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-portraits-spec.md`](../portraits/s1-portraits-spec.md).

## Prerequisite

Use the canonical portraits already on `main` in `public/images/figures/<id>.jpg` as visual character references so every named figure looks identical to their Figures page portrait. Wave 1 portraits for this strip are already merged; do not wait for Wave 2.

Required references for this strip:

- `public/images/figures/wu-ding.jpg` — mature Shang king, square jaw, short dark beard, tall archaic headdress, ochre-and-bronze robe. Match the portrait exactly.
- `public/images/figures/fu-hao.jpg` — Shang royal consort and commander, jade hairpins, bronze-plated leather armour over dark crimson, Shang bronze *yue* axe. Distinct from Wu Ding in age, dress, and silhouette.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `wu-ding` | 武丁 / Wu Ding | `public/images/figures/wu-ding.jpg` | 商王，主持占卜與調兵 |
| `fu-hao` | 婦好 / Fu Hao | `public/images/figures/fu-hao.jpg` | 武丁配偶之一，卜辭記其領兵與祭祀 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/wuding-fuhao/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/wuding-fuhao/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/wuding-fuhao/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/wuding-fuhao/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/wuding-fuhao/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/wuding-fuhao/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/wuding-fuhao/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `src/data/s1/topics.json` (`origin-of-chinese-ethnicities` / `xia-shang-zhou`) and the Wu Ding and Fu Hao profiles. Dates stay approximate: Wu Ding and Fu Hao are c. 13th century BCE. Timeline marks Wu Ding oracle records c. 1250 BCE and Fu Hao’s command c. 1200 BCE. Oracle-bone inscriptions record questions; a question is not itself a record of the outcome. Fu Hao’s tomb bronzes and inscriptions should be read together. Do not invent a precise campaign year.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave1-comics`, or on per-comic branch `art/comic-wuding-fuhao` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave1-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 殷墟占卜 / Divination at Yinxu

**File:** `public/images/comics/wuding-fuhao/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 約公元前13世紀，殷墟。武丁就戰事、收成或祭祀命人占卜，問題將刻在龜甲或獸骨上。
**Story beat (zh-CN):** 约公元前13世纪，殷墟。武丁就战事、收成或祭祀命人占卜，问题将刻在龟甲或兽骨上。
**Story beat (en):** c. 13th century BCE, Yinxu. Wu Ding orders divination on war, harvest, or ritual. The question will be cut into turtle shell or bone.

**Characters and references**

- 武丁 — `wu-ding.jpg` — standing by the divination fire, watching the prepared blank shell.
- Supporting: Shang diviners and attendants, varied ages; none copy Wu Ding’s square jaw or tall headdress. Shells and bones stay blank of readable characters.

**Dialogue / overlay cue:** Narration only. Do not invent a spoken oracle formula.

**Scene and staging (left / centre / right)**

- **Left / centre-left:** Wu Ding in ochre-bronze ceremonial dress, tall Shang headdress, firelight on bronze vessels.
- **Centre-right:** a diviner heating a blank turtle plastron over a small fire; other blank bones on a low table.
- Rammed-earth palace hall, bronze ritual vessels, no readable inscriptions anywhere.

**Overlay safe zones**

- Narration: top-left — open hall shadow; Wu Ding’s face stays below the top strip.
- No speech bubble required. If a later overlay is added, keep the upper-right as firelit wall.
- Nameplate: lower-left edge for 武丁. Bottom caption strip stays relatively quiet.

---

## Panel 2 — 卜辭問征 / Asking about a campaign

**File:** `public/images/comics/wuding-fuhao/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 同一場戰事可能留下多次占卜。王室要決定選將、調兵和出兵日期。
**Story beat (zh-CN):** 同一场战事可能留下多次占卜。王室要决定选将、调兵和出兵日期。
**Story beat (en):** One campaign could leave several consultations. The court had to choose a commander, raise troops, and pick a date.

**Characters and references**

- 武丁 — `wu-ding.jpg` — seated or standing, considering a blank bone.
- 婦好 — `fu-hao.jpg` — present at court in armour-robe, bronze *yue* held upright, clearly a commander rather than a background consort.
- Supporting: officers of mixed ages, none matching either lead.

**Dialogue / overlay cue:** Study cue only: the court is deciding who should lead. Do not invent a quotation.

**Scene and staging (left / centre / right)**

- **Left:** Wu Ding with the blank bone, nameplate lower-left.
- **Right:** Fu Hao in bronze-trimmed armour, jade pins, *yue* vertical, nameplate lower-right.
- Keep both faces in the middle band, clearly two different people.

**Overlay safe zones**

- Narration: top-centre — empty beam or wall; both faces below.
- Upper-left and upper-right stay open for possible bubbles.
- Nameplates lower-left and lower-right; bottom caption strip clear of faces.

---

## Panel 3 — 婦好領兵 / Fu Hao takes command

**File:** `public/images/comics/wuding-fuhao/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 殷墟卜辭記下婦好參與軍事。她整軍出發，銅鉞既是兵器，也可象徵身分。
**Story beat (zh-CN):** 殷墟卜辞记下妇好参与军事。她整军出发，铜钺既是兵器，也可象征身分。
**Story beat (en):** Yinxu inscriptions record Fu Hao in military activity. She leads troops out. The bronze axe is both weapon and mark of rank.

**Characters and references**

- 婦好 — `fu-hao.jpg` — at the head of a Shang column, *yue* on the shoulder or upright.
- Supporting: Shang infantry and charioteers with bronze weapons, varied faces; none copy Fu Hao.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** Fu Hao leading, crimson robe under bronze-plated armour.
- **Right / background:** chariots and infantry leaving a rammed-earth gate; blank banners only.
- Open sky above the column for narration.

**Overlay safe zones**

- Narration: top-right — open sky; Fu Hao’s head stays left and below.
- Upper-left clear if a bubble is later added.
- Nameplate: lower-left for 婦好.

---

## Panel 4 — 祭祀與禮器 / Ritual after the campaign

**File:** `public/images/comics/wuding-fuhao/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 婦好也參與祭祀。青銅禮器把王室女性的軍事與祭祀角色連在一起。
**Story beat (zh-CN):** 妇好也参与祭祀。青铜礼器把王室女性的军事与祭祀角色连在一起。
**Story beat (en):** Fu Hao also took part in ritual. Bronze vessels link her military and ceremonial roles.

**Characters and references**

- 婦好 — `fu-hao.jpg` — now in ritual dress with the same face and jade pins, presenting or standing beside blank bronze vessels.
- 武丁 — `wu-ding.jpg` — observing the rite, distinct headdress and beard.
- Supporting: ritual attendants, varied faces.

**Dialogue / overlay cue:** Narration only. Vessel surfaces may show taotie relief, but no readable inscription.

**Scene and staging (left / centre / right)**

- **Left:** Wu Ding.
- **Centre:** bronze *ding* and *jue* on a rammed-earth altar, blank of writing.
- **Right:** Fu Hao in ceremonial crimson, armour set aside but the same face.

**Overlay safe zones**

- Narration: top strip — open sky above the altar.
- Keep both faces out of the top band.
- Nameplates lower-left for 武丁 and lower-right for 婦好.

---

## Panel 5 — 墓與卜辭對讀 / Tomb and inscriptions together

**File:** `public/images/comics/wuding-fuhao/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 安陽小屯婦好墓出土帶名銅器、兵器和禮器。文字與實物要對讀，一件兵器本身未足以證明領兵。
**Story beat (zh-CN):** 安阳小屯妇好墓出土带名铜器、兵器和礼器。文字与实物要对照，一件兵器本身未足以证明领兵。
**Story beat (en):** Fu Hao’s tomb at Xiaotun yielded named bronzes, weapons, and ritual vessels. Texts and objects must be read together; one weapon alone does not prove command.

**Characters and references**

- No living named figure required. If 婦好 appears as a commemorative presence, match `fu-hao.jpg` and keep her smaller than the objects.
- Supporting: later or imagined tomb-side attendants only if needed; prefer objects and architecture.

**Dialogue / overlay cue:** Narration only. Bronze inscriptions stay unreadable marks, not modern labels.

**Scene and staging (left / centre / right)**

- **Centre:** an excavated-style display of blank-inscribed bronzes, a *yue*, and ritual vessels in an Anyang tomb chamber mood.
- **Left / right:** quiet earth walls for nameplate margins if a figure is shown.
- Do not add museum labels or modern captions.

**Overlay safe zones**

- Narration: top-left — open tomb shadow.
- No speech bubble.
- Bottom caption strip along the lower earth floor.
