# Comic panel spec — `hongmen-banquet`

楚漢相爭：鴻門宴（秦亡後，公元前 206 年前後） / Chu–Han Contention: the Feast at Hongmen (after the fall of Qin)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-portraits-spec.md`](../portraits/s1-portraits-spec.md).

## Prerequisite

Use the canonical portraits already on `main` in `public/images/figures/<id>.jpg` as visual character references so every named figure looks identical to their Figures page portrait. Wave 1 portraits for this strip are already merged; do not wait for Wave 2.

Required references for this strip:

- `public/images/figures/liu-bang.jpg` — shrewd middle-aged leader, prominent nose, medium beard, red-black robe, simple cap. Not yet the later imperial look.
- `public/images/figures/xiang-yu.jpg` — towering Chu warlord, late 20s, crimson headband, black-iron armour, scarlet cape.
- `public/images/figures/zhang-liang.jpg` — slender strategist, pale face, light goatee, pale-jade cap, celadon-white robes.
- `public/images/figures/fan-zeng.jpg` — elderly Chu adviser, white brows and beard, brown-purple cap, fur-trimmed cloak.
- `public/images/figures/fan-kuai.jpg` — burly warrior, square face, stubbly beard, iron cuirass, shield.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `liu-bang` | 劉邦 / Liu Bang | `public/images/figures/liu-bang.jpg` | 先入關中，赴鴻門之會 |
| `xiang-yu` | 項羽 / Xiang Yu | `public/images/figures/xiang-yu.jpg` | 西楚霸王，主持鴻門宴 |
| `zhang-liang` | 張良 / Zhang Liang | `public/images/figures/zhang-liang.jpg` | 劉邦謀士，協助應付會面 |
| `fan-zeng` | 范增 / Fan Zeng | `public/images/figures/fan-zeng.jpg` | 項羽謀士，主張除去劉邦 |
| `fan-kuai` | 樊噲 / Fan Kuai | `public/images/figures/fan-kuai.jpg` | 劉邦部將，入帳護衞 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/hongmen-banquet/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/hongmen-banquet/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/hongmen-banquet/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/hongmen-banquet/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/hongmen-banquet/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/hongmen-banquet/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/hongmen-banquet/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `qin-unification` / `qin-fall`, timeline background for `qin-fall-206bc`, and the five profiles. After Qin fell, Xiang Yu met Liu Bang at Hongmen. Fan Zeng urged action against Liu Bang; Zhang Liang helped Liu Bang handle the meeting; Fan Kuai entered the tent to protect him. Xiang Yu then made Liu Bang king of Han. Follow the Shiji scene without inventing extra quotations.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave1-comics`, or on per-comic branch `art/comic-hongmen-banquet` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave1-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 霸上得訊 / Warning at Bashang

**File:** `public/images/comics/hongmen-banquet/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 劉邦先入關中，駐軍霸上。張良得悉項羽方面的消息，協助劉邦準備這次會面。
**Story beat (zh-CN):** 刘邦先入关中，驻军霸上。张良得悉项羽方面的消息，协助刘邦准备这次会面。
**Story beat (en):** Liu Bang has entered Guanzhong and camps at Bashang. Zhang Liang learns of plans on Xiang Yu’s side and helps prepare the meeting.

**Characters and references**

- 劉邦 — `liu-bang.jpg`.
- 張良 — `zhang-liang.jpg`.
- Supporting: Han guards, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Liu Bang in the Bashang tent.
- **Right:** Zhang Liang reporting, celadon robes.
- Night camp, blank maps.

**Overlay safe zones**

- Narration: top-left — tent shadow.
- Upper-right clear.
- Nameplates lower-left for 劉邦 and lower-right for 張良.

---

## Panel 2 — 鴻門赴宴 / Arrival at Hongmen

**File:** `public/images/comics/hongmen-banquet/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 劉邦到鴻門會見項羽。帳中已擺酒宴。
**Story beat (zh-CN):** 刘邦到鸿门会见项羽。帐中已摆酒宴。
**Story beat (en):** Liu Bang arrives at Hongmen to meet Xiang Yu. The feast is already laid.

**Characters and references**

- 項羽 — `xiang-yu.jpg` — host, scarlet cape.
- 劉邦 — `liu-bang.jpg` — guest, smaller escort.
- 范增 — `fan-zeng.jpg` — seated near Xiang Yu.
- Supporting: Chu guards, none matching the leads.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Liu Bang entering.
- **Centre:** feast tables, blank wine vessels.
- **Right:** Xiang Yu; Fan Zeng beside him.

**Overlay safe zones**

- Narration: top strip — tent roof shadow.
- Upper corners clear.
- Nameplates lower-left for 劉邦 and lower-right for 項羽.

---

## Panel 3 — 范增舉玦 / Fan Zeng’s signal

**File:** `public/images/comics/hongmen-banquet/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 《史記·項羽本紀》記范增在席上屢次示意項羽，項羽沒有下手。
**Story beat (zh-CN):** 《史记·项羽本纪》记范增在席上屡次示意项羽，项羽没有下手。
**Story beat (en):** The Xiang Yu annals say Fan Zeng repeatedly signalled Xiang Yu during the feast, but Xiang Yu did not act.

**Characters and references**

- 范增 — `fan-zeng.jpg` — lifting a jade *jue* pendant as the recorded signal.
- 項羽 — `xiang-yu.jpg` — unmoved or hesitant.
- 劉邦 — `liu-bang.jpg` — tense, still seated.

**Dialogue / overlay cue:** Narration only. Do not invent Fan Zeng’s spoken line.

**Scene and staging (left / centre / right)**

- **Left:** Fan Zeng with the jade jue.
- **Centre:** Xiang Yu.
- **Right:** Liu Bang watching.

**Overlay safe zones**

- Narration: top-centre.
- Upper-left and upper-right clear.
- Nameplates lower-left for 范增 and lower-right for 項羽.

---

## Panel 4 — 樊噲入帳 / Fan Kuai enters

**File:** `public/images/comics/hongmen-banquet/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 樊噲帶劍持盾闖入營帳，站在劉邦身邊。
**Story beat (zh-CN):** 樊哙带剑持盾闯入营帐，站在刘邦身边。
**Story beat (en):** Fan Kuai bursts into the tent with sword and shield and stands by Liu Bang.

**Characters and references**

- 樊噲 — `fan-kuai.jpg` — sword and shield, square face.
- 劉邦 — `liu-bang.jpg`.
- 項羽 — `xiang-yu.jpg` — reacting.
- Supporting: Chu guards stepping back, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Fan Kuai entering, shield raised.
- **Centre:** Liu Bang.
- **Right:** Xiang Yu and Chu guards.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplates lower-left for 樊噲 and lower-right for 劉邦.

---

## Panel 5 — 劉邦脫身 / Liu Bang leaves

**File:** `public/images/comics/hongmen-banquet/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 劉邦得以離開鴻門，返回霸上軍中。其後項羽分封諸侯，劉邦受封漢王。
**Story beat (zh-CN):** 刘邦得以离开鸿门，返回霸上军中。其后项羽分封诸侯，刘邦受封汉王。
**Story beat (en):** Liu Bang leaves Hongmen and returns to Bashang. Xiang Yu then distributes kingdoms and makes Liu Bang king of Han.

**Characters and references**

- 劉邦 — `liu-bang.jpg` — leaving with Zhang Liang and Fan Kuai.
- 張良 — `zhang-liang.jpg`.
- 樊噲 — `fan-kuai.jpg`.
- 項羽 may remain small in the tent mouth, matching `xiang-yu.jpg`.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** Liu Bang’s party riding back toward Bashang.
- **Right:** Hongmen tents behind.
- Dawn or night road, open sky.

**Overlay safe zones**

- Narration: top-right — sky.
- Upper-left clear.
- Nameplate lower-left for 劉邦.
