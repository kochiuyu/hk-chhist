# Comic panel spec — `dazexiang-uprising`

陳勝吳廣大澤鄉起義（公元前 209 年） / Chen Sheng and Wu Guang Rise at Dazexiang (209 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 2 portraits are specified in [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md) and must be generated on `art/s1-wave2-portraits` before this comic is drawn. If a Wave 1 portrait is also required, reuse the file already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/chen-sheng.jpg` — lean intense conscript, short stubble, rain-damp cloth wrap, patched brown-ash tunic.
- `public/images/figures/wu-guang.jpg` — broader face, thicker brows, heavier stubble, rust-brown tunic, rain cloak. Distinct from Chen Sheng.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `chen-sheng` | 陳勝 / Chen Sheng | `public/images/figures/chen-sheng.jpg` | 大澤鄉起義領袖 |
| `wu-guang` | 吳廣 / Wu Guang | `public/images/figures/wu-guang.jpg` | 同為屯長的戍卒首領 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/dazexiang-uprising/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/dazexiang-uprising/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/dazexiang-uprising/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/dazexiang-uprising/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/dazexiang-uprising/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/dazexiang-uprising/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/dazexiang-uprising/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `qin-unification` / `qin-fall` and both profiles. In 209 BCE Chen Sheng and Wu Guang led conscripts bound for Yuyang. Rain delayed them at Dazexiang; missing the deadline meant punishment under Qin law. They rose; other revolts followed. Chen later declared king at Chen. Wu Guang campaigned west and was killed by subordinates while attacking Xingyang. Chen was later killed by a subordinate, but the risings continued. Both were company commanders. Do not invent the Shiji speeches on the image.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave2-comics`, or on per-comic branch `art/comic-dazexiang-uprising` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave2-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 赴漁陽 / Bound for Yuyang

**File:** `public/images/comics/dazexiang-uprising/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 陳勝、吳廣率領戍卒北上漁陽。秦法嚴，誤期會受重罰。
**Story beat (zh-CN):** 陈胜、吴广率领戍卒北上渔阳。秦法严，误期会受重罚。
**Story beat (en):** Chen Sheng and Wu Guang lead conscripts north toward Yuyang. Qin law punished missed deadlines harshly.

**Characters and references**

- 陳勝 — `chen-sheng.jpg`.
- 吳廣 — `wu-guang.jpg`.
- Supporting: rain-soaked conscripts, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Chen Sheng.
- **Right:** Wu Guang.
- Mud road north.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left for 陳勝 and lower-right for 吳廣.

---

## Panel 2 — 大澤遇雨 / Rain at Dazexiang

**File:** `public/images/comics/dazexiang-uprising/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前209年，隊伍在大澤鄉遇雨誤期。
**Story beat (zh-CN):** 公元前209年，队伍在大泽乡遇雨误期。
**Story beat (en):** In 209 BCE rain stops the column at Dazexiang and the deadline is missed.

**Characters and references**

- 陳勝 — `chen-sheng.jpg`.
- 吳廣 — `wu-guang.jpg`.
- Supporting: conscripts under rain, reed marsh.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** the two leaders under rain.
- **Background:** flooded marsh road.
- Keep both faces distinct.

**Overlay safe zones**

- Narration: top-left — rain sky.
- Upper-right clear.
- Nameplates on the lower edge.

---

## Panel 3 — 大澤鄉起事 / Rising at Dazexiang

**File:** `public/images/comics/dazexiang-uprising/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 戍卒在大澤鄉起事。兩人同為屯長，起事並非只有一名領袖。
**Story beat (zh-CN):** 戍卒在大泽乡起事。两人同为屯长，起事并非只有一名领袖。
**Story beat (en):** The conscripts rise at Dazexiang. Both men were company commanders; the rising had two leaders.

**Characters and references**

- 陳勝 — `chen-sheng.jpg` — speaking to the crowd.
- 吳廣 — `wu-guang.jpg` — beside him.
- Supporting: conscripts raising tools, varied faces.

**Dialogue / overlay cue:** Narration only. Do not write slogans on banners.

**Scene and staging (left / centre / right)**

- **Left:** Chen Sheng.
- **Right:** Wu Guang.
- Blank banners only.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 4 — 各地響應 / Revolts spread

**File:** `public/images/comics/dazexiang-uprising/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 各地相繼響應。陳勝在陳縣稱王。秦朝要同時應付多處反抗。
**Story beat (zh-CN):** 各地相继响应。陈胜在陈县称王。秦朝要同时应付多处反抗。
**Story beat (en):** Other risings follow. Chen Sheng declares himself king at Chen. Qin must face resistance in many places at once.

**Characters and references**

- 陳勝 — `chen-sheng.jpg`.
- 吳廣 — `wu-guang.jpg` — leading a western column.
- Supporting: local rebels, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Chen Sheng at Chen.
- **Right:** Wu Guang marching west.
- Two centres of action.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 5 — 浪潮未止 / The wave continues

**File:** `public/images/comics/dazexiang-uprising/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 吳廣在圍滎陽時被部將所殺；陳勝其後也被部下所殺。反秦浪潮並未因此停止。
**Story beat (zh-CN):** 吴广在围荥阳时被部将所杀；陈胜其后也被部下所杀。反秦浪潮并未因此停止。
**Story beat (en):** Wu Guang is killed by subordinates while attacking Xingyang; Chen Sheng is later killed by a follower. The risings against Qin continue.

**Characters and references**

- Do not show graphic deaths. Prefer later rebel columns still moving after the two leaders are gone.
- If either leader appears, match the portrait and keep the scene classroom-safe.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** continuing rebel bands on different roads.
- **Background:** Qin posts under pressure.
- No gore.

**Overlay safe zones**

- Narration: top-left.
- No speech bubble required.
- Bottom caption strip quiet.
