# Comic panel spec — `chenqiao-song-founding`

後周整軍與趙匡胤陳橋建宋（954–963 年） / Later Zhou Reforms and Song Taizu’s Founding & Centralisation (954–963)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s2-portraits-spec.md`](../portraits/s2-portraits-spec.md).

## Prerequisite

All canonical S2 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/zhou-shizong.jpg` — Later Zhou martial ruler Chai Rong (30s), sharp intense eyes, firm jaw, short trimmed black beard, Five Dynasties iron helmet with bronze rim, dark-steel and crimson lamellar armour with shoulder cloak.
- `public/images/figures/zhao-kuangyin.jpg` — Founding Northern Song emperor (40s), broad resolute martial face, neat dark full beard, Song long-winged *zhanjiao futou* cap, warm ochre-yellow dragon-free plain Song round-collar robe.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `zhou-shizong` | 後周世宗 / Emperor Shizong of Later Zhou | `public/images/figures/zhou-shizong.jpg` | 高平之戰後整頓禁軍、南取江北，為北宋統一奠基 |
| `zhao-kuangyin` | 趙匡胤（宋太祖） / Zhao Kuangyin (Song Taizu) | `public/images/figures/zhao-kuangyin.jpg` | 960 年陳橋兵變建宋，推行強幹弱枝與重文輕武 |

Every figure ID above exists in `src/data/s2/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/chenqiao-song-founding/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/chenqiao-song-founding/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/chenqiao-song-founding/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/chenqiao-song-founding/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/chenqiao-song-founding/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/chenqiao-song-founding/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s2/comics.json` is wired later, store site-relative paths `images/comics/chenqiao-song-founding/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `five-dynasties-song-unification` / `five-ten`, `song-founding-policies`, timeline `gaoping-battle`, `zhou-shouzhou`, `song-960`, `song-founding-policies-961`, `song-founding-policies-963`, and the referenced figure profiles in `src/data/s2/figures.json`. Chai Rong (Emperor Shizong of Later Zhou) spotted army weaknesses at Gaoping (954), reorganized the palace army, captured Shouzhou (957), and took Jiangbei lands from Southern Tang (958) before dying in 959. In 960 Zhao Kuangyin founded Northern Song at Chenqiao and Kaifeng. Around 961 he persuaded veteran generals to relinquish military commands, and around 963 the court moved elite soldiers centrally and tightened fiscal and civil oversight over prefectures. Liao and Northern Han remained outside Song control. Do not depict Zhou Shizong alive after 959, and do not invent banquet quotations.

## GitHub handoff

Generate this strip on wave branch `art/s2-wave1-comics`, or on per-comic branch `art/comic-chenqiao-song-founding` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s2-wave1-prompts-log.md`.

---

## Panel 1 — 高平整軍 / Reorganising the palace army

**File:** `public/images/comics/chenqiao-song-founding/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 954 年，後周世宗在高平擊退北漢軍，察覺禁軍虛實不均。此後他挑選精兵充實禁軍，又南取淮南要地，為後來宋朝統一創造有利條件。
**Story beat (zh-CN):** 公元 954 年，后周世宗在高平击退北汉军，察觉禁军虚实不均。此后他挑选精兵充实禁军，又南取淮南要地，为后来宋朝统一创造有利条件。
**Story beat (en):** In 954 Emperor Shizong of Later Zhou repelled Northern Han at Gaoping and saw weaknesses in the army. He selected elite troops for the palace army and pushed south into Huainan, easing later Song unification.

**Characters and references**

- 後周世宗 — `zhou-shizong.jpg` — steel-and-crimson lamellar armour, directing drill.
- Supporting: unnamed Later Zhou soldiers and officers, varied ages and shields.

**Dialogue / overlay cue:** Narration only. Banners and tally slips stay blank of writing.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Shizong inspecting lined ranks from a timber platform.
- **Centre / right:** disciplined palace-army formations against dusty Gaoping highland dusk.
- Do not include Zhao Kuangyin in this panel.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 2 — 陳橋兵變 / Proclaimed at Chenqiao

**File:** `public/images/comics/chenqiao-song-founding/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 後周世宗去世後，公元 960 年禁軍將領趙匡胤在陳橋兵變中被擁立為帝，改國號為宋，定都開封。五代在中原頻繁更替的局面由此結束。
**Story beat (zh-CN):** 后周世宗去世后，公元 960 年禁军将领赵匡胤在陈桥兵变中被拥立为帝，改国号为宋，定都开封。五代在中原频繁更替的局面由此结束。
**Story beat (en):** After Shizong’s death, palace-army commander Zhao Kuangyin was proclaimed emperor by his troops at Chenqiao in 960. Founding Song at Kaifeng ended the rapid turnover of the Five Dynasties in the north.

**Characters and references**

- 趙匡胤（宋太祖） — `zhao-kuangyin.jpg` — ochre-yellow plain imperial robe draped over military shoulders at dawn.
- Supporting: unnamed Song officers kneeling or holding plain cloth banners, varied faces.

**Dialogue / overlay cue:** Narration only. No characters on banners or gate plaques. Do not show Zhou Shizong alive.

**Scene and staging (left / centre / right)**

- **Centre:** Zhao Kuangyin standing composed in early morning mist.
- **Left / right:** officers and camp tents framing Kaifeng’s distant wall silhouette.
- Warm dawn gold breaking through cool grey mist.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 3 — 釋去宿將兵權 / Releasing veteran generals’ commands

**File:** `public/images/comics/chenqiao-song-founding/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 約公元 961 年，宋太祖以厚爵與田宅安撫宿將，收回中央禁軍統帥權，防止五代武將擁兵奪位的情況重演。
**Story beat (zh-CN):** 约公元 961 年，宋太祖以厚爵与田宅安抚宿将，收回中央禁军统帅权，防止五代武将拥兵夺位的情况重演。
**Story beat (en):** Around 961 Song Taizu rewarded veteran generals with titles and estates in exchange for giving up top military commands, reducing the risk of another Five Dynasties military coup.

**Characters and references**

- 趙匡胤（宋太祖） — `zhao-kuangyin.jpg` — composed in Song *zhanjiao futou* cap and plain ochre-yellow robe.
- Supporting: three or four unnamed veteran generals in quieter dark robes, holding simple ceramic wine cups; varied beards and faces.

**Dialogue / overlay cue:** Narration only. Do not invent banquet dialogue.

**Scene and staging (left / centre / right)**

- **Left:** Song Taizu seated calmly beside a low lacquer banquet table.
- **Centre / right:** veteran generals nodding solemnly across warm lantern-lit hall.
- Restrained, dignified court atmosphere.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 4 — 強幹弱枝與文官治地方 / Strong centre, civil local rule

**File:** `public/images/comics/chenqiao-song-founding/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 約公元 963 年起，宋廷將精兵集中於中央禁軍，並派文官出任地方知州及掌管財政，削弱地方將領的兵權與財權，奠定重文輕武的格局。
**Story beat (zh-CN):** 约公元 963 年起，宋廷将精兵集中于中央禁军，并派文官出任地方知州及掌管财政，削弱地方将领的兵权与财权，奠定重文轻武的格局。
**Story beat (en):** From around 963 the Song court concentrated elite troops in the capital while sending civil officials to govern prefectures and oversee taxes, curbing regional military power.

**Characters and references**

- 趙匡胤（宋太祖） — `zhao-kuangyin.jpg` — reviewing state policy beside civil officials.
- Supporting: unnamed civil officials in dark-slate and muted-jade robes holding blank fiscal ledgers and seal boxes.

**Dialogue / overlay cue:** Narration only. Ledgers, maps, and decrees stay blank of writing.

**Scene and staging (left / centre / right)**

- **Left:** Song Taizu gesturing toward a blank wooden table spread with tied scrolls.
- **Centre / right:** civil officials departing past a palace archway toward distant prefectures.
- Balanced ochre, parchment, and slate palette.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 5 — 汴京立基與北疆格局 / Kaifeng stabilised, north still divided

**File:** `public/images/comics/chenqiao-song-founding/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 宋初集權措施穩定了開封政局，但北方仍有遼朝控制燕雲地區，北漢亦尚待討平，統一大業仍須逐步推進。
**Story beat (zh-CN):** 宋初集权措施稳定了开封政局，但北方仍有辽朝控制燕云地区，北汉亦尚待讨平，统一大业仍须逐步推进。
**Story beat (en):** Early centralisation stabilised Kaifeng’s rule, yet the Liao dynasty still held northern border lands and Northern Han remained independent. Full unification still lay ahead.

**Characters and references**

- 趙匡胤（宋太祖） — `zhao-kuangyin.jpg` — gazing northward from a high Kaifeng terrace.
- Supporting: unnamed palace attendants standing well back in the shade.

**Dialogue / overlay cue:** Narration only. No labelled border map.

**Scene and staging (left / centre / right)**

- **Left:** Song Taizu in three-quarter rear-side view looking north.
- **Centre / right:** sweeping rooftops of Kaifeng fading into distant northern mountain haze.
- Reflective warm-to-cool atmospheric transition.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.
