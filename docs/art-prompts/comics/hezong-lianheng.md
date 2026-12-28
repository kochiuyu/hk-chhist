# Comic panel spec — `hezong-lianheng`

合縱連橫：蘇秦與張儀（戰國） / Vertical and Horizontal Alliances: Su Qin and Zhang Yi (Warring States)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave3-portraits-spec.md`](../portraits/s1-wave3-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 3 portraits are specified in [`s1-wave3-portraits-spec.md`](../portraits/s1-wave3-portraits-spec.md) and must be generated on `art/s1-wave3-portraits` before this comic is drawn. Do not invent a second face for any named figure.
    10|
Required references for this strip:

- `public/images/figures/su-qin.jpg` — lean intense persuader, light neat beard, travel-worn dark scholar cap, slate-blue travelling robes, blank bamboo slip. Distinct from Zhang Yi.
- `public/images/figures/zhang-yi.jpg` — sharper cheekbones, thinner moustache, darker Qin-leaning official cap, charcoal-and-muted-crimson robes. Distinct from Su Qin.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
    20|| `su-qin` | 蘇秦 / Su Qin | `public/images/figures/su-qin.jpg` | 遊說東方諸侯合縱抗秦 |
| `zhang-yi` | 張儀 / Zhang Yi | `public/images/figures/zhang-yi.jpg` | 以連橫遊說各國與秦結盟 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/hezong-lianheng/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
    30|| --- | --- | --- |
| 1 | `public/images/comics/hezong-lianheng/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/hezong-lianheng/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/hezong-lianheng/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/hezong-lianheng/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/hezong-lianheng/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/hezong-lianheng/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `spring-autumn-warring-states` / `case-studies`, timeline `hundred-schools-320bc`, and both profiles. The Records of the Grand Historian describes Su Qin urging eastern states to unite against Qin. Zhang Yi promoted separate alliances with Qin. A state bordering Qin needed help urgently; a distant ally faced the cost of troops and grain. If each state made its own pact with Qin, the coalition could not hold. Su Qin died c. 284 BCE; Zhang Yi died in 309 BCE. Do not invent alliance speeches.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave3-comics`, or on per-comic branch `art/comic-hezong-lianheng` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave3-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 強秦壓境 / Qin’s pressure

**File:** `public/images/comics/hezong-lianheng/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 戰國時秦國以關中為根據地，東方諸侯面對兼併威脅。各國要在結盟、單獨求和或其他選擇之間盤算。
**Story beat (zh-CN):** 战国时秦国以关中为根据地，东方诸侯面对兼并威胁。各国要在结盟、单独求和或其他选择之间盘算。
**Story beat (en):** In the Warring States, Qin pressed from Guanzhong. Eastern lords faced annexation and had to weigh alliance, separate terms, or other choices.

**Characters and references**

- Supporting only: unnamed eastern envoys and Qin soldiers on a distant ridge, varied faces.
- 蘇秦 may appear small on the eastern road, matching `su-qin.jpg`.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** eastern city walls.
- **Right:** Qin banners, blank of writing.
- Open sky.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left if 蘇秦 appears.

---

## Panel 2 — 蘇秦說合縱 / Su Qin urges a vertical alliance

**File:** `public/images/comics/hezong-lianheng/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 傳世記載把蘇秦與合縱聯繫起來。他遊說東方諸侯聯合抗秦，反映戰國各國以結盟來求存。
**Story beat (zh-CN):** 传世记载把苏秦与合纵联系起来。他游说东方诸侯联合抗秦，反映战国各国以结盟来求存。
**Story beat (en):** Traditional accounts associate Su Qin with the vertical alliance. He urged the eastern states to unite against Qin.

**Characters and references**

- 蘇秦 — `su-qin.jpg` — travelling robes, blank slip.
- Supporting: unnamed eastern lords, varied ages and caps.

**Dialogue / overlay cue:** Narration only. Do not invent Su Qin’s spoken line.

**Scene and staging (left / centre / right)**

- **Left:** Su Qin speaking.
- **Right:** lords listening, some hesitant.
- Court hall, blank maps.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 合縱難處 / Why the alliance was fragile

**File:** `public/images/comics/hezong-lianheng/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 鄰近秦國的諸侯急需援軍。遠方的諸侯卻要付出運糧和派兵的代價，還可能擔心另一個鄰國乘虛進攻。
**Story beat (zh-CN):** 邻近秦国的诸侯急需援军。远方的诸侯却要付出运粮和派兵的代价，还可能担心另一个邻国乘虚进攻。
**Story beat (en):** A state bordering Qin needed help urgently. A distant ally faced the cost of sending troops and grain, and might fear another neighbour.

**Characters and references**

- 蘇秦 — `su-qin.jpg` — watching two unnamed lords disagree.
- Supporting: grain carts, distant banners, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** a border lord looking west.
- **Centre:** Su Qin.
- **Right:** a farther lord with grain stores, reluctant.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplate lower-left for 蘇秦.

---

## Panel 4 — 張儀說連橫 / Zhang Yi urges separate pacts

**File:** `public/images/comics/hezong-lianheng/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 傳世記載把張儀與連橫聯繫起來。秦可逐一利誘或威嚇各國，遊說它們單獨與秦結盟，以拆散東方的合縱。
**Story beat (zh-CN):** 传世记载把张仪与连横联系起来。秦可逐一利诱或威吓各国，游说它们单独与秦结盟，以拆散东方的合纵。
**Story beat (en):** Traditional accounts associate Zhang Yi with lianheng. Qin could induce or threaten states one by one into separate agreements.

**Characters and references**

- 張儀 — `zhang-yi.jpg` — colder palette, Qin-leaning cap.
- Supporting: one unnamed eastern lord; Qin gifts or a threatening escort, varied faces.

**Dialogue / overlay cue:** Narration only. Do not invent Zhang Yi’s spoken line.

**Scene and staging (left / centre / right)**

- **Left:** Zhang Yi.
- **Right:** a single eastern court, isolated from other lords.
- Distinct from Su Qin’s multi-state hall.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left for 張儀.

---

## Panel 5 — 兩種外交 / Two diplomatic choices

**File:** `public/images/comics/hezong-lianheng/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 六國若各自與秦訂約，合縱便難以維持。連橫說明強國可以拆散對手的同盟，不必一次征服所有國家。
**Story beat (zh-CN):** 六国若各自与秦订约，合纵便难以维持。连横说明强国可以拆散对手的同盟，不必一次征服所有国家。
**Story beat (en):** If each state made its own pact with Qin, the coalition could not hold. Lianheng shows that a strong power could break an alliance without conquering every rival at once.

**Characters and references**

- 蘇秦 — `su-qin.jpg` — eastern travelling persuader.
- 張儀 — `zhang-yi.jpg` — colder Qin-leaning persuader.
- Keep the two faces unmistakably different.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Su Qin among several eastern envoys.
- **Right:** Zhang Yi with one lord and a Qin envoy.
- Split composition, open sky in the centre.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left for 蘇秦 and lower-right for 張儀.
