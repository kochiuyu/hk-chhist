# Comic panel spec — `sui-grand-canal`

隋煬帝開鑿大運河與營建東都（公元 605 年起） / Emperor Yang Opens the Grand Canal and Builds the Eastern Capital (from 605 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-portraits-spec.md`](../portraits/s1-portraits-spec.md).

## Prerequisite

Use the canonical portraits already on `main` in `public/images/figures/<id>.jpg` as visual character references so every named figure looks identical to their Figures page portrait. Wave 1 portraits for this strip are already merged; do not wait for Wave 2.

Required references for this strip:

- `public/images/figures/emperor-yang-sui.jpg` — imperious Sui emperor, trimmed moustache and goatee, gold-trimmed cap, golden-ochre and purple robes.
- `public/images/figures/yuwen-kai.jpg` — master architect, salt-and-pepper beard, black futou, olive-brown robes, blank rolled plan.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `emperor-yang-sui` | 隋煬帝 / Emperor Yang of Sui | `public/images/figures/emperor-yang-sui.jpg` | 下令開河並營建東都 |
| `yuwen-kai` | 宇文愷 / Yuwen Kai | `public/images/figures/yuwen-kai.jpg` | 參與營建東都洛陽的建築專家 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/sui-grand-canal/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/sui-grand-canal/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/sui-grand-canal/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/sui-grand-canal/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/sui-grand-canal/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/sui-grand-canal/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/sui-grand-canal/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `sui-grand-canal` and both profiles. Emperor Yang succeeded in 604. In 605 he began large canal works, repaired the Hangou, and built the eastern capital Luoyang; Yuwen Kai worked on Luoyang. Yongji Canal 608; Jiangnan Canal to Yuhang 610. Luoyang was the hub linking Hai, Yellow, Huai, Yangzi, and Qiantang systems. Later Tang still used the waterway; contemporary labourers paid the cost. Yuwen Kai died in 612.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave1-comics`, or on per-comic branch `art/comic-sui-grand-canal` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave1-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 營建東都 / Building Luoyang

**File:** `public/images/comics/sui-grand-canal/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元605年，隋煬帝營建東都洛陽。宇文愷參與規劃，選址要考慮供水、糧運和交通。
**Story beat (zh-CN):** 公元605年，隋炀帝营建东都洛阳。宇文恺参与规划，选址要考虑供水、粮运和交通。
**Story beat (en):** In 605 Emperor Yang builds the eastern capital at Luoyang. Yuwen Kai helps plan it, weighing water, grain transport, and roads.

**Characters and references**

- 隋煬帝 — `emperor-yang-sui.jpg`.
- 宇文愷 — `yuwen-kai.jpg` — blank rolled plan.
- Supporting: surveyors, varied faces.

**Dialogue / overlay cue:** Narration only. Plans stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Yang.
- **Right:** Yuwen Kai with the blank plan; Luoyang works behind.
- No written labels on the plan.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left for 隋煬帝 and lower-right for 宇文愷.

---

## Panel 2 — 通濟渠與邗溝 / Tongji and Hangou

**File:** `public/images/comics/sui-grand-canal/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 605年開通濟渠，又整修邗溝，先接通洛陽與江淮。
**Story beat (zh-CN):** 605年开通济渠，又整修邗沟，先接通洛阳与江淮。
**Story beat (en):** In 605 the Tongji Canal is cut and the Hangou repaired, linking Luoyang with the Huai and Yangzi.

**Characters and references**

- 隋煬帝 — `emperor-yang-sui.jpg` — inspecting works, or keep him smaller.
- Supporting: canal labourers, varied faces; none copy the emperor.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** workers cutting a canal between older river channels.
- **Left / right:** spoil banks and blank survey poles.
- Open sky.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left if the emperor is shown.

---

## Panel 3 — 永濟渠北上 / Yongji Canal north

**File:** `public/images/comics/sui-grand-canal/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元608年開永濟渠，把運網伸向涿郡。
**Story beat (zh-CN):** 公元608年开永济渠，把运网伸向涿郡。
**Story beat (en):** In 608 the Yongji Canal extends the network north toward Zhuojun.

**Characters and references**

- Supporting: northern canal crews, varied faces.
- 隋煬帝 may appear small, matching the portrait.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** a northbound channel through the Hebei plain.
- **Background:** grain boats, blank sails.
- Open northern sky.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Bottom caption strip quiet.

---

## Panel 4 — 江南河北運 / Jiangnan Canal and grain boats

**File:** `public/images/comics/sui-grand-canal/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元610年江南河延至餘杭。糧船可由餘杭北上，洛陽是樞紐。漕運比車馬省力。
**Story beat (zh-CN):** 公元610年江南河延至余杭。粮船可由余杭北上，洛阳是枢纽。漕运比车马省力。
**Story beat (en):** In 610 the Jiangnan Canal reaches Yuhang. Grain boats can travel north; Luoyang is the hub. Water transport is easier than carts.

**Characters and references**

- Supporting: boatmen and merchants, varied faces.
- 宇文愷 need not appear.

**Dialogue / overlay cue:** Narration only. Boat flags stay blank.

**Scene and staging (left / centre / right)**

- **Left:** a Jiangnan grain boat entering the canal.
- **Centre-right:** the waterway running north.
- Rice sacks unmarked.

**Overlay safe zones**

- Narration: top-left — sky.
- No named bubble required.
- Bottom caption strip quiet.

---

## Panel 5 — 利與勞役 / Benefit and burden

**File:** `public/images/comics/sui-grand-canal/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 運河便利後世運輸，但開河徵發大批民夫，加上巡遊和戰事徭役，加深隋末危機。
**Story beat (zh-CN):** 运河便利后世运输，但开河征发大批民夫，加上巡游和战事徭役，加深隋末危机。
**Story beat (en):** The canal later aided transport, but mass labour, imperial tours, and campaigns deepened the late-Sui crisis.

**Characters and references**

- 隋煬帝 — `emperor-yang-sui.jpg` — on a canal barge or bank, same face.
- Supporting: weary labourers, varied faces; none copy the emperor.

**Dialogue / overlay cue:** Narration only. Classroom-safe hardship: tired workers, empty fields; no gore.

**Scene and staging (left / centre / right)**

- **Left:** labourers resting by the cut.
- **Right:** the emperor’s richer barge or escort.
- Show both the waterway and the cost.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplate lower-right for 隋煬帝.
