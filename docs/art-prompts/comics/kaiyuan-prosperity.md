# Comic panel spec — `kaiyuan-prosperity`

姚崇輔政與開元盛世（公元 713–741 年） / Yao Chong and the Kaiyuan Prosperity (713–741 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave3-portraits-spec.md`](../portraits/s1-wave3-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 3 portraits are specified in [`s1-wave3-portraits-spec.md`](../portraits/s1-wave3-portraits-spec.md) and must be generated on `art/s1-wave3-portraits` before this comic is drawn. `tang-xuanzong.jpg` is already on `main`. Do not invent a second face for any named figure.
    10|
Required references for this strip:

- `public/images/figures/yao-chong.jpg` — early Kaiyuan chancellor, lined administrative face, neat grey-white beard, Tang black *futou*, muted crimson official robe, ivory tablet. Distinct from Xuanzong.
- `public/images/figures/tang-xuanzong.jpg` — already on `main`. Canonical white-bearded emperor, futou, yellow robe. Reuse this face even though 713 is early in the reign; do not invent a second youthful emperor.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
    20|| `yao-chong` | 姚崇 / Yao Chong | `public/images/figures/yao-chong.jpg` | 開元初年宰相，整頓吏治 |
| `tang-xuanzong` | 唐玄宗 / Emperor Xuanzong of Tang | `public/images/figures/tang-xuanzong.jpg` | 改元開元，任用姚崇等大臣 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed. 宋璟 has no figure ID.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/kaiyuan-prosperity/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
    30|| --- | --- | --- |
| 1 | `public/images/comics/kaiyuan-prosperity/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/kaiyuan-prosperity/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/kaiyuan-prosperity/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/kaiyuan-prosperity/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/kaiyuan-prosperity/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/kaiyuan-prosperity/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style
    40|
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, seals, coins, plaques, oracle bones, paper sheets, and palace signs stay **blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, monks, sailors) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
    50|- Classroom-safe: no graphic gore. Battle damage may show torn cloth, smoke, and a wounded stance.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.
    60|
These comics are not yet wired in `src/data/s1/comics.json`. The zone notes below are drafting guides for Antigravity, not locked overlay coordinates.

## Historical grounding

Grounded in `tang-founding-prosperity` / `wu-kaiyuan`, timeline `kaiyuan-713`, and both profiles. After the Shenlong coup of 705 restored Tang, Xuanzong began the Kaiyuan era in 713. Early in that era he appointed Yao Chong and other ministers to improve administration. Song Jing and others continued the work. Officials checked local government and unregistered households and fields. Higher register totals could reflect growth or better registration. Fuller granaries and busy markets help judge recovery. Chang’an’s Eastern and Western Markets were regulated; luxury goods alone can overstate ordinary purchasing power. Kaiyuan prosperity describes 713–741, not Xuanzong’s whole reign. Yao Chong lived 650–721. Do not invent memorial quotations.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave3-comics`, or on per-comic branch `art/comic-kaiyuan-prosperity` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave3-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 改元開元 / Beginning Kaiyuan

**File:** `public/images/comics/kaiyuan-prosperity/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 武周結束後，唐廷經歷多次權力爭奪。713 年唐玄宗改元開元，初年要整頓吏治。
**Story beat (zh-CN):** 武周结束后，唐廷经历多次权力争夺。713 年唐玄宗改元开元，初年要整顿吏治。
**Story beat (en):** After Wu’s Zhou, the Tang court saw repeated power struggles. In 713 Xuanzong began the Kaiyuan era and needed to repair administration.

**Characters and references**

- 唐玄宗 — `tang-xuanzong.jpg` — canonical face.
- Supporting: unnamed courtiers, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Xuanzong.
- **Right:** Chang’an hall.
- Open wall at the top.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 2 — 姚崇輔政 / Yao Chong takes office

**File:** `public/images/comics/kaiyuan-prosperity/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 玄宗初年重用姚崇等大臣。姚崇是開元初年的重要宰相，整頓吏治還有其他大臣參與。
**Story beat (zh-CN):** 玄宗初年重用姚崇等大臣。姚崇是开元初年的重要宰相，整顿吏治还有其他大臣参与。
**Story beat (en):** Early in the reign Xuanzong relied on Yao Chong and other ministers. Yao Chong led early Kaiyuan government; he was not the only official involved.

**Characters and references**

- 姚崇 — `yao-chong.jpg` — futou and tablet.
- 唐玄宗 — `tang-xuanzong.jpg`.
- Supporting: unnamed fellow ministers, including a possible Song Jing extra with no figure ID.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Yao Chong.
- **Right:** Xuanzong.
- Keep chancellor crimson distinct from imperial yellow.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left for 姚崇 and lower-right for 唐玄宗.

---

## Panel 3 — 清查戶籍田畝 / Checking registers and fields

**File:** `public/images/comics/kaiyuan-prosperity/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 玄宗初年，朝廷整頓地方官吏，又清查逃離戶籍的人口和土地。戶籍數字上升，可能因人口增加，也可能因登記更完備。
**Story beat (zh-CN):** 玄宗初年，朝廷整顿地方官吏，又清查逃离户籍的人口和土地。户籍数字上升，可能因人口增加，也可能因登记更完备。
**Story beat (en):** Officials checked local administration and unregistered households and fields. Higher totals could mean growth or better registration.

**Characters and references**

- 姚崇 — `yao-chong.jpg`.
- Supporting: unnamed clerks and village heads, varied faces.

**Dialogue / overlay cue:** Narration only. Registers stay blank of writing.

**Scene and staging (left / centre / right)**

- **Left:** Yao Chong.
- **Right:** clerks with blank registers in a county office.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 4 — 長安市井 / Chang’an markets

**File:** `public/images/comics/kaiyuan-prosperity/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 開元年間經濟和文化蓬勃發展。長安東市、西市有官員管理開市閉市，檢查秤和量器。只看珠寶香料，容易高估普通家庭的消費能力。
**Story beat (zh-CN):** 开元年间经济和文化蓬勃发展。长安东市、西市有官员管理开市闭市，检查秤和量器。只看珠宝香料，容易高估普通家庭的消费能力。
**Story beat (en):** Commerce and culture flourished in Kaiyuan. Officials regulated Chang’an’s markets and inspected scales. Luxury goods alone can overstate ordinary purchasing power.

**Characters and references**

- Supporting: unnamed merchants, market officers, and ordinary buyers, varied faces.
- 姚崇 may appear small, matching `yao-chong.jpg`.

**Dialogue / overlay cue:** Narration only. Shop signs stay blank.

**Scene and staging (left / centre / right)**

- **Centre:** a busy market street.
- **Left:** a market officer with a blank scale.
- **Right:** a poorer buyer with a small basket.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left if 姚崇 appears.

---

## Panel 5 — 盛世只說明這段時期 / Prosperity belongs to this period

**File:** `public/images/comics/kaiyuan-prosperity/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 其後宋璟等人繼續理政，史稱開元之治。開元的繁榮只說明這段時期，不能用來概括玄宗整段統治。
**Story beat (zh-CN):** 其后宋璟等人继续理政，史称开元之治。开元的繁荣只说明这段时期，不能用来概括玄宗整段统治。
**Story beat (en):** Song Jing and others continued the work. Kaiyuan prosperity describes this period, not Xuanzong’s whole reign.

**Characters and references**

- 姚崇 — `yao-chong.jpg`.
- 唐玄宗 — `tang-xuanzong.jpg`.
- Supporting: an unnamed later chancellor for Song Jing; rural households in the distance, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Yao Chong and the unnamed successor minister.
- **Right:** Xuanzong.
- Distant fields beyond the palace, reminding viewers to look past the capital.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplates lower-left for 姚崇 and lower-right for 唐玄宗.
