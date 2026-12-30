# Comic panel spec — `southern-tang-wuyue-song`

宋平江南：李煜亡南唐與錢俶納土歸宋（974–978 年） / Song Unifies Jiangnan: Li Yu of Southern Tang and Qian Chu’s Submission (974–978)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s2-portraits-spec.md`](../portraits/s2-portraits-spec.md).

## Prerequisite

All canonical S2 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/li-yu.jpg` — Southern Tang poet-king (30s–40s), refined melancholic oval face, delicate arched brows, sparse slim moustache and short goatee, soft dark Five Dynasties scholar-king cap (no winged *futou*), pale plum-and-ivory silk robes.
- `public/images/figures/qian-chu.jpg` — Pragmatic final king of Wuyue (40s–50s), composed fuller face, neat salt-and-pepper beard, Wuyue black gauze cap with short rounded fins, muted celadon-jade and bronze silk robes.
- `public/images/figures/zhao-kuangyin.jpg` — Founding Northern Song emperor (40s), broad resolute martial face, neat dark full beard, Song long-winged *zhanjiao futou* cap, warm ochre-yellow dragon-free plain Song round-collar robe.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `li-yu` | 李煜 / Li Yu | `public/images/figures/li-yu.jpg` | 南唐後主，詞人；金陵陷落後被送往開封 |
| `qian-chu` | 錢俶 / Qian Chu | `public/images/figures/qian-chu.jpg` | 吳越最後一位國王，978 年選擇納土歸宋 |
| `zhao-kuangyin` | 趙匡胤（宋太祖） / Zhao Kuangyin (Song Taizu) | `public/images/figures/zhao-kuangyin.jpg` | 974 年遣宋軍渡江攻南唐（976 年去世） |

Every figure ID above exists in `src/data/s2/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/southern-tang-wuyue-song/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/southern-tang-wuyue-song/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/southern-tang-wuyue-song/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/southern-tang-wuyue-song/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/southern-tang-wuyue-song/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/southern-tang-wuyue-song/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s2/comics.json` is wired later, store site-relative paths `images/comics/southern-tang-wuyue-song/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `five-dynasties-song-unification` / `song-founding-policies`, timeline `huainan-cession`, `song-crossing-jinling`, `song-founding-policies-975`, `wuyue-submission`, `song-979`, and the referenced figure profiles in `src/data/s2/figures.json`. Before Li Yu succeeded, Southern Tang had already ceded Jiangbei lands in 958. From Jinling, Li Yu sent tribute to Song yet could not stop Song troops bridging the Yangtze in 974 with Wuyue assistance. Jinling fell in 975 and Li Yu was sent north to Kaifeng. Song Taizu died in 976. In 978 Wuyue king Qian Chu chose peaceful submission, handing over his prefectures to Song. In 979 Song Taizong took Northern Han while Liao kept control further north. Do NOT show Zhao Kuangyin alive in 978! Keep all scenes dignified and free of poem text or gore.

## GitHub handoff

Generate this strip on wave branch `art/s2-wave1-comics`, or on per-comic branch `art/comic-southern-tang-wuyue-song` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s2-wave1-prompts-log.md`.

---

## Panel 1 — 金陵詞主 / Poet-king in Jinling

**File:** `public/images/comics/southern-tang-wuyue-song/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 李煜即位前，南唐已失去江北土地。他偏居金陵寫詞寄情，雖不斷向北宋進貢，仍難以阻擋宋朝南下的大勢。
**Story beat (zh-CN):** 李煜即位前，南唐已失去江北土地。他偏居金陵写词寄情，虽不断向北宋进贡，仍难以阻挡宋朝南下的大势。
**Story beat (en):** Before Li Yu’s reign, Southern Tang had lost its lands north of the Huai River. From Jinling he composed lyrics and sent tribute to Song, yet could not halt Song’s southward pressure.

**Characters and references**

- 李煜 — `li-yu.jpg` — pale plum-and-ivory silk robes, soft scholar-king cap, holding a blank unfolded paper scroll.
- Supporting: unnamed Jinling court retainers looking anxious in the background.

**Dialogue / overlay cue:** Narration only. Scrolls stay completely blank; no poem characters.

**Scene and staging (left / centre / right)**

- **Left:** Li Yu standing by a misty riverside pavilion balustrade.
- **Centre / right:** wide Yangtze waters under grey southern clouds.
- Melancholic plum, ivory, and misty slate palette.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 2 — 浮橋渡江 / Pontoon bridge across the Yangtze

**File:** `public/images/comics/southern-tang-wuyue-song/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 974 年，宋軍架浮橋渡過長江圍攻南唐。杭州的吳越王錢俶亦派兵協助宋軍，兩路壓力令金陵岌岌可危。
**Story beat (zh-CN):** 公元 974 年，宋军架浮桥渡过长江围攻南唐。杭州的吴越王钱俶亦派兵协助宋军，两路压力令金陵岌岌可危。
**Story beat (en):** In 974 Song forces bridged the Yangtze with pontoons to attack Southern Tang. Wuyue king Qian Chu sent troops from Hangzhou to aid Song, placing Jinling under mounting pressure.

**Characters and references**

- 趙匡胤（宋太祖） — `zhao-kuangyin.jpg` — ochre-yellow Song robe.
- 錢俶 — `qian-chu.jpg` — celadon-jade and bronze Wuyue robes, rounded-fin black gauze cap.
- Supporting: unnamed Song and Wuyue soldiers crossing wooden pontoon boats.

**Dialogue / overlay cue:** Narration only. Split staging clarifies they acted from separate camps rather than necessarily meeting at the bridge.

**Scene and staging (left / centre / right)**

- **Left:** Song Taizu issuing marching orders (warm ochre tone).
- **Centre:** long timber pontoon bridge crossing wide misty river.
- **Right:** Qian Chu dispatching Wuyue river boats (cool celadon-jade tone). Zero gore.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 3 — 金陵城破 / Fall of Jinling

**File:** `public/images/comics/southern-tang-wuyue-song/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 975 年，金陵陷落，南唐滅亡。李煜離開故土，被送往開封。江南割據局面開始走向結束。
**Story beat (zh-CN):** 公元 975 年，金陵陷落，南唐灭亡。李煜离开故土，被送往开封。江南割据局面开始走向结束。
**Story beat (en):** In 975 Jinling fell and Southern Tang ended. Li Yu left his homeland to be sent north to Kaifeng as regional division in Jiangnan drew to a close.

**Characters and references**

- 李煜 — `li-yu.jpg` — dignified sorrow, looking back once from a covered river carriage or boat.
- Supporting: unnamed Song escort guards holding plain halberds, standing respectfully apart.

**Dialogue / overlay cue:** Narration only. Classroom-safe, zero chains, zero gore, no burning corpses.

**Scene and staging (left / centre / right)**

- **Left:** Li Yu in pale plum silk stepping aboard a northern-bound river barge.
- **Centre / right:** misty stone walls of Jinling receding behind drifting smoke.
- Quiet muted dusk hues.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 4 — 杭州抉擇 / Choice at Hangzhou

**File:** `public/images/comics/southern-tang-wuyue-song/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 南唐既亡，杭州的吳越王錢俶面對大勢所趨，在西湖旁權衡戰禍與民生，思量是否以和平方式交出管治權。
**Story beat (zh-CN):** 南唐既亡，杭州的吴越王钱俶面对大势所趋，在西湖旁权衡战祸与民生，思量是否以和平方式交出管治权。
**Story beat (en):** With Southern Tang fallen, Wuyue king Qian Chu stood by West Lake in Hangzhou weighing the cost of war on local people against peaceful submission.

**Characters and references**

- 錢俶 — `qian-chu.jpg` — thoughtful composed expression, celadon-jade robe.
- Supporting: unnamed Wuyue ministers in muted earth tones standing behind him.

**Dialogue / overlay cue:** Narration only. Do not show Zhao Kuangyin (died 976).

**Scene and staging (left / centre / right)**

- **Left:** Qian Chu resting a hand on a stone terrace railing.
- **Centre / right:** serene misty West Lake, pagodas, and bustling rooftops spared from war.
- Soft jade, mist, and parchment palette.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 5 — 納土歸宋 / Submitting Wuyue’s prefectures

**File:** `public/images/comics/southern-tang-wuyue-song/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 978 年，錢俶選擇把所領州縣和平交給宋廷，吳越結束獨立管治。翌年宋太宗滅北漢，但北方部分地區仍在遼朝手中。
**Story beat (zh-CN):** 公元 978 年，钱俶选择把所领州县和平交给宋廷，吴越结束独立管治。翌年宋太宗灭北汉，但北方部分地区仍在辽朝手中。
**Story beat (en):** In 978 Qian Chu peacefully handed Wuyue’s prefectures over to the Song court, sparing Jiangnan further fighting. The next year Song Taizong defeated Northern Han, though Liao still held northern borderlands.

**Characters and references**

- 錢俶 — `qian-chu.jpg` — presenting tied blank land-register bundles calmly.
- Supporting: an unnamed Song court envoy in plain burgundy-or-slate official robe receiving the registers (do NOT draw Zhao Kuangyin, who died in 976).

**Dialogue / overlay cue:** Narration only. Land registers and seals stay completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Qian Chu stepping forward calmly in celadon-jade silk.
- **Right:** unnamed Song court official bowing respectfully to receive the blank scrolls.
- Quiet pale-stone hall, dignified closure.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplate lower-left.
