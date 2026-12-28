# Comic panel spec — `zhenguan-remonstrance`

貞觀之治：唐太宗納諫魏徵（627–649 年） / Zhenguan Rule: Taizong Accepts Wei Zheng’s Remonstrance (627–649 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-portraits-spec.md`](../portraits/s1-portraits-spec.md).

## Prerequisite

Use the canonical portraits already on `main` in `public/images/figures/<id>.jpg` as visual character references so every named figure looks identical to their Figures page portrait. Wave 1 portraits for this strip are already merged; do not wait for Wave 2.

Required references for this strip:

- `public/images/figures/tang-taizong.jpg` — heroic Tang emperor, full black beard, black futou, golden-yellow yuanlingpao.
- `public/images/figures/wei-zheng.jpg` — upright remonstrator, lean stern face, long grey-streaked beard, black futou, crimson round-collar robe, ivory hu tablet.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `tang-taizong` | 唐太宗 / Emperor Taizong of Tang | `public/images/figures/tang-taizong.jpg` | 貞觀皇帝，聽取直言 |
| `wei-zheng` | 魏徵 / Wei Zheng | `public/images/figures/wei-zheng.jpg` | 直言勸諫的大臣 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/zhenguan-remonstrance/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/zhenguan-remonstrance/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/zhenguan-remonstrance/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/zhenguan-remonstrance/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/zhenguan-remonstrance/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/zhenguan-remonstrance/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/zhenguan-remonstrance/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `tang-founding-prosperity` / `zhenguan` and both profiles. Taizong reigned 626–649; Zhenguan begins 627. Wei Zheng had served Li Jiancheng and was retained after the Xuanwu Gate incident. Timeline: about 630 the Three Departments divide drafting, review, and execution; 637 Wei Zheng submits the “Ten Thoughts” memorial. Do not invent memorial wording beyond naming that recorded memorial.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave1-comics`, or on per-comic branch `art/comic-zhenguan-remonstrance` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave1-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 任用舊屬 / Keeping a former rival’s adviser

**File:** `public/images/comics/zhenguan-remonstrance/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 魏徵原在太子李建成身邊任職。玄武門之變後，李世民仍加以任用。
**Story beat (zh-CN):** 魏征原在太子李建成身边任职。玄武门之变后，李世民仍加以任用。
**Story beat (en):** Wei Zheng had served Crown Prince Li Jiancheng. After the Xuanwu Gate incident, Li Shimin still employs him.

**Characters and references**

- 唐太宗 — `tang-taizong.jpg`.
- 魏徵 — `wei-zheng.jpg`.
- Supporting: Tang courtiers, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Taizong.
- **Right:** Wei Zheng with ivory hu.
- Chang’an hall.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left for 唐太宗 and lower-right for 魏徵.

---

## Panel 2 — 直言進諫 / Frank remonstrance

**File:** `public/images/comics/zhenguan-remonstrance/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 魏徵多次上疏，提醒皇帝注意百姓負擔和用人得失。太宗親歷隋亡，知道只聽喜訊的危險。
**Story beat (zh-CN):** 魏征多次上疏，提醒皇帝注意百姓负担和用人得失。太宗亲历隋亡，知道只听喜讯的危险。
**Story beat (en):** Wei Zheng memorialises repeatedly on burdens on the people and the use of officials. Taizong has seen Sui fall and knows the danger of hearing only good news.

**Characters and references**

- 魏徵 — `wei-zheng.jpg` — presenting a blank memorial.
- 唐太宗 — `tang-taizong.jpg` — listening.
- Supporting: silent courtiers.

**Dialogue / overlay cue:** Narration only. Memorial paper stays blank.

**Scene and staging (left / centre / right)**

- **Left:** Wei Zheng, stern frown.
- **Right:** Taizong receiving the blank scroll.
- Keep both faces clear of the top strip.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplates lower-left for 魏徵 and lower-right for 唐太宗.

---

## Panel 3 — 三省分工 / Three Departments

**File:** `public/images/comics/zhenguan-remonstrance/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 中書省草擬詔令，門下省審議，尚書省交有關部門執行。發現遺漏可以把草案退回。
**Story beat (zh-CN):** 中书省草拟诏令，门下省审议，尚书省交有关部门执行。发现遗漏可以把草案退回。
**Story beat (en):** Zhongshu drafts edicts, Menxia reviews them, and Shangshu sends approved orders to the ministries. A flawed draft can be sent back.

**Characters and references**

- Supporting: three groups of Tang officials at separate desks, varied faces; none copy Taizong or Wei Zheng.
- 唐太宗、魏徵 may appear small.

**Dialogue / overlay cue:** Narration only. Drafts stay blank.

**Scene and staging (left / centre / right)**

- **Left:** drafting officials.
- **Centre:** reviewing officials returning a blank draft.
- **Right:** executing officials.
- Three visually distinct desks.

**Overlay safe zones**

- Narration: top strip.
- No named bubble required.
- Bottom caption strip quiet.

---

## Panel 4 — 十思疏 / The Ten Thoughts memorial

**File:** `public/images/comics/zhenguan-remonstrance/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元637年，魏徵上疏勸太宗「十思」。
**Story beat (zh-CN):** 公元637年，魏征上疏劝太宗「十思」。
**Story beat (en):** In 637 Wei Zheng submits a memorial urging Taizong to think ten times before acting.

**Characters and references**

- 魏徵 — `wei-zheng.jpg`.
- 唐太宗 — `tang-taizong.jpg`.
- The memorial itself stays blank of writing.

**Dialogue / overlay cue:** Narration only. Do not write the memorial text on the paper.

**Scene and staging (left / centre / right)**

- **Left:** Wei Zheng offering the blank memorial.
- **Right:** Taizong reading in silence.
- Quiet hall.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left for 魏徵 and lower-right for 唐太宗.

---

## Panel 5 — 貞觀氣象 / Zhenguan order

**File:** `public/images/comics/zhenguan-remonstrance/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 貞觀年間減輕刑罰、鼓勵耕作，科舉取士。627至649年社會漸趨安定，史稱貞觀之治。
**Story beat (zh-CN):** 贞观年间减轻刑罚、鼓励耕作，科举取士。627至649年社会渐趋安定，史称贞观之治。
**Story beat (en):** Zhenguan eases punishments, encourages farming, and uses examinations. The years 627–649 grow more stable.

**Characters and references**

- 唐太宗 — `tang-taizong.jpg` — looking over fields or an examination hall.
- 魏徵 may stand behind, matching the portrait.
- Supporting: farmers or candidates, varied faces.

**Dialogue / overlay cue:** Narration only. Examination papers stay blank.

**Scene and staging (left / centre / right)**

- **Left / centre:** Taizong.
- **Right:** fields or candidates with blank papers.
- Open sky.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left for 唐太宗.
