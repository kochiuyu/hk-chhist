# Comic panel spec — `late-sui-rebellions`

楊玄感反隋與瓦崗軍起義（公元 588–617 年） / Yang Xuangan’s Revolt and the Wagang Rising (588–617 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave3-portraits-spec.md`](../portraits/s1-wave3-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 3 portraits are specified in [`s1-wave3-portraits-spec.md`](../portraits/s1-wave3-portraits-spec.md) and must be generated on `art/s1-wave3-portraits` before this comic is drawn. Do not invent a second face for any named figure.
    10|
Required references for this strip:

- `public/images/figures/yang-su.jpg` — veteran Sui commander, broad weathered face, full grey-streaked beard, Sui iron helmet, dark lamellar. Distinct from Yang Xuangan and Li Mi.
- `public/images/figures/yang-xuangan.jpg` — Yang Su’s son, narrower ambitious face, short dark beard, Sui official-military cap, dark teal-and-bronze robes over light armour. Distinct from Yang Su.
- `public/images/figures/li-mi-wagang.jpg` — Wagang leader, lean planning face, light beard, practical rebel cap, ash-brown-and-ochre field robes. Distinct from both Yangs.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
    20|| `yang-su` | 楊素 / Yang Su | `public/images/figures/yang-su.jpg` | 從長江上游出兵伐陳的隋將 |
| `yang-xuangan` | 楊玄感 / Yang Xuangan | `public/images/figures/yang-xuangan.jpg` | 613年在黎陽督運時起兵 |
| `li-mi-wagang` | 李密 / Li Mi | `public/images/figures/li-mi-wagang.jpg` | 建議奪取興洛倉的瓦崗軍領袖 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed. 翟讓 has no figure ID.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/late-sui-rebellions/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

    30|| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/late-sui-rebellions/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/late-sui-rebellions/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/late-sui-rebellions/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/late-sui-rebellions/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/late-sui-rebellions/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/late-sui-rebellions/panel-0N.jpg` with `"width": 1152, "height": 864`.

    40|## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, seals, coins, plaques, oracle bones, paper sheets, and palace signs stay **blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
    50|- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, monks, sailors) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
- Classroom-safe: no graphic gore. Battle damage may show torn cloth, smoke, and a wounded stance.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
    60|- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.

These comics are not yet wired in `src/data/s1/comics.json`. The zone notes below are drafting guides for Antigravity, not locked overlay coordinates.

## Historical grounding

Grounded in `sui-kaihuang`, `sui-grand-canal` / `canal-role`, timeline `sui-chen-fronts`, `jiangnan-rising`, `liyang-revolt`, and `xingluo-grain`, and the three profiles. In 588 Yang Su advanced from the upper Yangzi against Chen. After Chen fell, Jiangnan rising in 590 still required his army. Yang Su died in 606. In 613 Yang Xuangan, ordered to supervise supplies at Liyang, used the concentrated workers and goods to revolt and attack Luoyang, forcing Emperor Yang to withdraw from the Goguryeo campaign. Yang Xuangan died in 613. Li Mi had advised Yang Xuangan, then joined Zhai Rang’s Wagang army. In 617 the Wagang forces took Xingluo Granary, also called Luokou, and distributed grain. Do not invent revolt speeches.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave3-comics`, or on per-comic branch `art/comic-late-sui-rebellions` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave3-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 楊素出上游 / Yang Su on the upper Yangzi

**File:** `public/images/comics/late-sui-rebellions/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 588 年隋朝分路出兵伐陳。楊素從上游信州出兵，在上游製造大型戰船，沿江東下，牽制陳軍。
**Story beat (zh-CN):** 588 年隋朝分路出兵伐陈。杨素从上游信州出兵，在上游制造大型战船，沿江东下，牵制陈军。
**Story beat (en):** In 588 Sui attacked Chen on several routes. Yang Su built large warships upstream and advanced east to tie down Chen forces.

**Characters and references**

- 楊素 — `yang-su.jpg` — grey veteran admiral.
- Supporting: Sui sailors, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Yang Su.
- **Right:** tall warships on the Yangzi.
- Open river sky.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 2 — 江南再亂 / Jiangnan rises again

**File:** `public/images/comics/late-sui-rebellions/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 陳亡後，江南再有反抗。朝廷仍要派楊素率兵處理。佔領都城和在各地建立穩定管治，是兩段不同的工作。
**Story beat (zh-CN):** 陈亡后，江南再有反抗。朝廷仍要派杨素率兵处理。占领都城和在各地建立稳定管治，是两段不同的工作。
**Story beat (en):** After Chen fell, resistance broke out in Jiangnan. The court sent Yang Su back into the field. Taking a capital and governing the regions were different tasks.

**Characters and references**

- 楊素 — `yang-su.jpg`.
- Supporting: unnamed local fighters, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Yang Su.
- **Right:** southern towns and river smoke, classroom-safe.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 3 — 黎陽督運 / Supplies at Liyang

**File:** `public/images/comics/late-sui-rebellions/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 隋煬帝再征高句麗，派楊玄感在黎陽督運軍糧。運糧的民夫和物資都在這裏集中。
**Story beat (zh-CN):** 隋炀帝再征高句丽，派杨玄感在黎阳督运军粮。运粮的民夫和物资都在这里集中。
**Story beat (en):** During another Goguryeo campaign, Yang Xuangan supervised grain transport at Liyang, where workers and supplies were concentrated.

**Characters and references**

- 楊玄感 — `yang-xuangan.jpg` — younger, official-military cap.
- Supporting: grain porters, varied faces. Do not reuse Yang Su’s grey admiral face.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Yang Xuangan.
- **Right:** granary yards and carts.
- Distinct from his father’s river fleet.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 4 — 楊玄感起兵 / Yang Xuangan revolts

**File:** `public/images/comics/late-sui-rebellions/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 613 年楊玄感在黎陽起兵，轉攻洛陽。隋煬帝撤回前線軍隊。負責供應的官員反叛，既威脅運輸，又迫使朝廷抽兵保衞東都。
**Story beat (zh-CN):** 613 年杨玄感在黎阳起兵，转攻洛阳。隋炀帝撤回前线军队。负责供应的官员反叛，既威胁运输，又迫使朝廷抽兵保卫东都。
**Story beat (en):** In 613 Yang Xuangan revolted at Liyang and attacked Luoyang. Emperor Yang recalled front-line troops. A supply official’s revolt threatened transport and the eastern capital.

**Characters and references**

- 楊玄感 — `yang-xuangan.jpg`.
- 李密 may appear as a younger adviser, matching `li-mi-wagang.jpg`.
- Supporting: rebel workers, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Yang Xuangan.
- **Right:** Li Mi if present; otherwise Luoyang walls in the distance.
- Classroom-safe.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left for 楊玄感 and lower-right for 李密 if he appears.

---

## Panel 5 — 瓦崗開倉 / Wagang opens the granary

**File:** `public/images/comics/late-sui-rebellions/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 617 年，李密建議翟讓攻取興洛倉。瓦崗軍開倉分糧，吸引更多人投奔，並能在洛陽附近維持大軍。
**Story beat (zh-CN):** 617 年，李密建议翟让攻取兴洛仓。瓦岗军开仓分粮，吸引更多人投奔，并能在洛阳附近维持大军。
**Story beat (en):** In 617 Li Mi proposed taking Xingluo Granary. The Wagang army distributed grain, drew recruits, and could keep a large force near Luoyang.

**Characters and references**

- 李密 — `li-mi-wagang.jpg` — grain-camp strategist, no Sui splendour.
- Supporting: unnamed Zhai Rang; hungry people receiving grain, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Li Mi.
- **Right:** open granary and grain sacks.
- Keep Li Mi distinct from both Yangs.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left for 李密.
