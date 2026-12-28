# Comic panel spec — `princess-wencheng-tibet`

文成公主入藏（公元 641 年） / Princess Wencheng Goes to Tibet (641 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-portraits-spec.md`](../portraits/s1-portraits-spec.md).

## Prerequisite

Use the canonical portraits already on `main` in `public/images/figures/<id>.jpg` as visual character references so every named figure looks identical to their Figures page portrait. Wave 1 portraits for this strip are already merged; do not wait for Wave 2.

Required references for this strip:

- `public/images/figures/tang-taizong.jpg` — same canonical Taizong face as the Zhenguan strip.
- `public/images/figures/princess-wencheng.jpg` — young Tang princess, high-piled hair with floral gold ornaments, turquoise-coral-cream ruqun and pibo. Distinct from later Princess Pingyang.
- `public/images/figures/songtsen-gampo.jpg` — Tubo king, highland features, light moustache, red-silk turban, crimson-white royal robe, snow peaks behind.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `tang-taizong` | 唐太宗 / Emperor Taizong | `public/images/figures/tang-taizong.jpg` | 遣文成公主和親 |
| `princess-wencheng` | 文成公主 / Princess Wencheng | `public/images/figures/princess-wencheng.jpg` | 641年入吐蕃 |
| `songtsen-gampo` | 松贊干布 / Songtsen Gampo | `public/images/figures/songtsen-gampo.jpg` | 吐蕃贊普 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/princess-wencheng-tibet/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/princess-wencheng-tibet/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/princess-wencheng-tibet/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/princess-wencheng-tibet/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/princess-wencheng-tibet/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/princess-wencheng-tibet/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/princess-wencheng-tibet/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `tang-founding-prosperity` and the three profiles. Old Tang Book places Princess Wencheng’s journey to Tibet in Zhenguan 15, 641 CE; she died in 680. Songtsen Gampo died in 650. The marriage increased envoys, craftspeople, and goods. Later legends attribute many crafts to her; keep the comic to the recorded journey and marriage, not later folklore inventions.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave1-comics`, or on per-comic branch `art/comic-princess-wencheng-tibet` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave1-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 吐蕃請婚 / Tibet seeks a marriage

**File:** `public/images/comics/princess-wencheng-tibet/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 松贊干布統一青藏高原諸部後，吐蕃成為唐朝西面的強鄰。唐蕃議和親。
**Story beat (zh-CN):** 松赞干布统一青藏高原诸部后，吐蕃成为唐朝西面的强邻。唐蕃议和亲。
**Story beat (en):** After Songtsen Gampo unifies highland groups, Tibet is a strong western neighbour. Tang and Tibet arrange a marriage alliance.

**Characters and references**

- 唐太宗 — `tang-taizong.jpg`.
- Supporting: Tubo envoys in highland dress, unnamed, distinct from Tang courtiers. Songtsen need not yet appear.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Taizong receiving unnamed Tubo envoys.
- **Right:** highland envoys with unmarked gifts.
- Chang’an hall.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left for 唐太宗.

---

## Panel 2 — 公主奉命 / The princess is chosen

**File:** `public/images/comics/princess-wencheng-tibet/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 唐太宗把文成公主嫁給松贊干布。
**Story beat (zh-CN):** 唐太宗把文成公主嫁给松赞干布。
**Story beat (en):** Emperor Taizong gives Princess Wencheng in marriage to Songtsen Gampo.

**Characters and references**

- 唐太宗 — `tang-taizong.jpg`.
- 文成公主 — `princess-wencheng.jpg`.
- Supporting: palace women, varied faces; none copy the princess.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Taizong.
- **Right:** Princess Wencheng in Tang silk.
- Keep both faces distinct.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left for 唐太宗 and lower-right for 文成公主.

---

## Panel 3 — 長安出發 / Leaving Chang’an

**File:** `public/images/comics/princess-wencheng-tibet/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 641年，文成公主離開長安西行。
**Story beat (zh-CN):** 641年，文成公主离开长安西行。
**Story beat (en):** In 641 Princess Wencheng leaves Chang’an and travels west.

**Characters and references**

- 文成公主 — `princess-wencheng.jpg` — travelling cloak over Tang dress.
- Supporting: Tang escort and carts, varied faces.

**Dialogue / overlay cue:** Narration only. Carriage banners stay blank.

**Scene and staging (left / centre / right)**

- **Left / centre:** the princess with the westbound party.
- **Right:** Chang’an gate behind.
- Open road sky.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 4 — 高原行程 / The plateau road

**File:** `public/images/comics/princess-wencheng-tibet/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 行程把長安宮廷和吐蕃王室連在一起。沿途雪山、河谷與唐蕃護送並行。
**Story beat (zh-CN):** 行程把长安宫廷和吐蕃王室连在一起。沿途雪山、河谷与唐蕃护送并行。
**Story beat (en):** The journey links the Chang’an court with the Tibetan royal house. Snow ranges, valleys, and a mixed escort mark the road.

**Characters and references**

- 文成公主 — `princess-wencheng.jpg`.
- Supporting: Tang and Tubo escorts as two distinct groups.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** the princess on the plateau road.
- **Background:** snow peaks.
- Open sky for narration.

**Overlay safe zones**

- Narration: top-left — plateau sky.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 5 — 入藏會盟親 / Arrival and later exchange

**File:** `public/images/comics/princess-wencheng-tibet/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 文成公主到達吐蕃，嫁給松贊干布。此後使節、工匠和物品往來增加。後世傳說要和史書記載分開。
**Story beat (zh-CN):** 文成公主到达吐蕃，嫁给松赞干布。此后使节、工匠和物品往来增加。后世传说要和史书记载分开。
**Story beat (en):** Princess Wencheng arrives and marries Songtsen Gampo. Envoys, craftspeople, and goods then travel more often. Later legends should be kept apart from the histories.

**Characters and references**

- 文成公主 — `princess-wencheng.jpg`.
- 松贊干布 — `songtsen-gampo.jpg`.
- Supporting: Tubo attendants, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Princess Wencheng.
- **Right:** Songtsen Gampo in red turban and highland robe.
- Lhasa-valley or royal tent setting; snow peaks.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left for 文成公主 and lower-right for 松贊干布.
