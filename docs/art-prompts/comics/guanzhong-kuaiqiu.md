# Comic panel spec — `guanzhong-kuaiqiu`

管仲相齊與葵丘會盟（尊王攘夷）（公元前 7 世紀） / Guan Zhong Serves Qi; the Kuiqiu Meeting (7th century BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-portraits-spec.md`](../portraits/s1-portraits-spec.md).

## Prerequisite

Use the canonical portraits already on `main` in `public/images/figures/<id>.jpg` as visual character references so every named figure looks identical to their Figures page portrait. Wave 1 portraits for this strip are already merged; do not wait for Wave 2.

Required references for this strip:

- `public/images/figures/duke-huan-qi.jpg` — charismatic hegemon, broad face, moustache and goatee, ornate Qi ducal cap, burgundy-gold robes.
- `public/images/figures/guan-zhong.jpg` — sharp-eyed prime minister, lean scholarly face, silver-streaked goatee, tall dark cap, slate-blue robes, blank bamboo slips.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `duke-huan-qi` | 齊桓公 / Duke Huan of Qi | `public/images/figures/duke-huan-qi.jpg` | 任用管仲、主持會盟的春秋霸主 |
| `guan-zhong` | 管仲 / Guan Zhong | `public/images/figures/guan-zhong.jpg` | 齊卿，整頓國政、發展魚鹽 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/guanzhong-kuaiqiu/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/guanzhong-kuaiqiu/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/guanzhong-kuaiqiu/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/guanzhong-kuaiqiu/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/guanzhong-kuaiqiu/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/guanzhong-kuaiqiu/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/guanzhong-kuaiqiu/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `spring-autumn-warring-states` and the two profiles. Duke Huan reigned 685–643 BCE; Guan Zhong died in 645 BCE. Timeline: 656 BCE Qi leads allies against Chu and the Shaoling pact; 651 BCE Kuiqiu meeting, where the Zhou king sent gifts. Hegemony used the slogan of honouring the king and repelling outside threats. Do not invent a Kuiqiu speech.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave1-comics`, or on per-comic branch `art/comic-guanzhong-kuaiqiu` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave1-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 桓公用管仲 / Duke Huan employs Guan Zhong

**File:** `public/images/comics/guanzhong-kuaiqiu/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 齊桓公任用管仲整頓國政。《史記·齊太公世家》記此事。
**Story beat (zh-CN):** 齐桓公任用管仲整顿国政。《史记·齐太公世家》记此事。
**Story beat (en):** Duke Huan of Qi employs Guan Zhong to reorder the state, as recorded in the Qi hereditary house chapter of the Shiji.

**Characters and references**

- 齊桓公 — `duke-huan-qi.jpg` — ducal cap, burgundy robes.
- 管仲 — `guan-zhong.jpg` — slate-blue robes, blank slips.
- Supporting: Qi courtiers, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Duke Huan, nameplate lower-left.
- **Right:** Guan Zhong presenting blank slips, nameplate lower-right.
- Linzi hall, no written plaques.

**Overlay safe zones**

- Narration: top-centre — open hall wall.
- Upper-left and upper-right clear.
- Nameplates on both lower edges.

---

## Panel 2 — 魚鹽之利 / Salt, fish, and grain

**File:** `public/images/comics/guanzhong-kuaiqiu/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 管仲主張發展魚鹽之利，使齊國有較充足的財源。會盟出兵仍要靠糧食、兵員和盟國。
**Story beat (zh-CN):** 管仲主张发展鱼盐之利，使齐国有较充足的财源。会盟出兵仍要靠粮食、兵员和盟国。
**Story beat (en):** Guan Zhong promoted salt and fish revenues. Alliance meetings and campaigns still needed grain, troops, and partners.

**Characters and references**

- 管仲 — `guan-zhong.jpg` — inspecting coastal salt pans or a market of unmarked goods.
- Supporting: salt workers and merchants, varied faces; none copy Guan Zhong.

**Dialogue / overlay cue:** Narration only. Baskets and measures stay unmarked.

**Scene and staging (left / centre / right)**

- **Left / centre:** Guan Zhong among salt pans and fishing boats.
- **Right:** grain carts, blank sacks.
- Open coastal sky.

**Overlay safe zones**

- Narration: top-right — sea sky.
- Upper-left clear.
- Nameplate lower-left for 管仲.

---

## Panel 3 — 召陵伐楚 / The Shaoling campaign

**File:** `public/images/comics/guanzhong-kuaiqiu/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前656年，齊桓公率諸侯伐楚，雙方在召陵訂盟。
**Story beat (zh-CN):** 公元前656年，齐桓公率诸侯伐楚，双方在召陵订盟。
**Story beat (en):** In 656 BCE Duke Huan leads allied lords against Chu; the two sides make a pact at Shaoling.

**Characters and references**

- 齊桓公 — `duke-huan-qi.jpg` — commanding the coalition.
- Supporting: allied lords and troops of mixed dress; Chu envoys as a distinct southern group. Blank banners.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** Duke Huan with allied chariots.
- **Right:** Chu camp across a river or plain.
- Keep the duke’s face readable.

**Overlay safe zones**

- Narration: top-left — open sky.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 4 — 葵丘會盟 / The Kuiqiu meeting

**File:** `public/images/comics/guanzhong-kuaiqiu/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前651年，齊桓公在葵丘主持會盟，仍以禮尊周天子。
**Story beat (zh-CN):** 公元前651年，齐桓公在葵丘主持会盟，仍以礼尊周天子。
**Story beat (en):** In 651 BCE Duke Huan presides at Kuiqiu and still honours the Zhou king with ritual.

**Characters and references**

- 齊桓公 — `duke-huan-qi.jpg`.
- 管仲 — `guan-zhong.jpg` — standing slightly behind as Qi minister.
- Supporting: assembled lords, varied ages and caps; a Zhou royal envoy may appear as an unnamed extra, not a new figure ID.

**Dialogue / overlay cue:** Narration only. Covenant slips stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Duke Huan at the altar.
- **Centre:** blank covenant vessels.
- **Right:** Guan Zhong and other lords.

**Overlay safe zones**

- Narration: top strip — open sky over the altar.
- Upper corners clear.
- Nameplates lower-left for 齊桓公 and lower-right for 管仲.

---

## Panel 5 — 天子賜禮 / Royal gifts at Kuiqiu

**File:** `public/images/comics/guanzhong-kuaiqiu/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 據《史記》，周王派使者到葵丘賜禮給齊桓公。霸主的號召力和周王的名義地位可以並存。
**Story beat (zh-CN):** 据《史记》，周王派使者到葵丘赐礼给齐桓公。霸主的号召力和周王的名义地位可以并存。
**Story beat (en):** The Shiji says a royal envoy brought gifts to Duke Huan at Kuiqiu. A hegemon’s leadership and the king’s rank could coexist.

**Characters and references**

- 齊桓公 — `duke-huan-qi.jpg` — receiving gifts with ritual respect.
- Supporting: the Zhou envoy as an unnamed extra, older court dress, clearly not Guan Zhong or the duke.

**Dialogue / overlay cue:** Narration only. Gift boxes stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Duke Huan bowing to receive blank ritual gifts.
- **Right:** the royal envoy.
- Kuiqiu altar in the background.

**Overlay safe zones**

- Narration: top-left — sky.
- Upper-right clear.
- Nameplate lower-left for 齊桓公.
