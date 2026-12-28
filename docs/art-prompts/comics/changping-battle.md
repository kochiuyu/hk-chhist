# Comic panel spec — `changping-battle`

長平之戰與紙上談兵（公元前 260 年） / Changping and the Limits of Book Learning (260 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave4-portraits-spec.md`](../portraits/s1-wave4-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 4 portraits are specified in [`s1-wave4-portraits-spec.md`](../portraits/s1-wave4-portraits-spec.md) and must be generated on `art/s1-wave4-portraits` before this comic is drawn. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/bai-qi.jpg` — Qin commander, hard angular face, short dark beard, Qin iron helmet, charcoal-black lamellar. Distinct from Zhao Kuo.
- `public/images/figures/zhao-kuo.jpg` — younger Zhao commander, smoother face, light moustache, brighter teal-bronze armour, blank slip. Distinct from Lian Po and Bai Qi.
- `public/images/figures/lian-po.jpg` — veteran Zhao general, grey beard, heavier armour. Distinct from Zhao Kuo.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `bai-qi` | 白起 / Bai Qi | `public/images/figures/bai-qi.jpg` | 長平之戰的秦軍主將 |
| `zhao-kuo` | 趙括 / Zhao Kuo | `public/images/figures/zhao-kuo.jpg` | 後期取代廉頗的趙將 |
| `lian-po` | 廉頗 / Lian Po | `public/images/figures/lian-po.jpg` | 長平初戰堅守的趙國名將 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/changping-battle/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/changping-battle/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/changping-battle/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/changping-battle/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/changping-battle/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/changping-battle/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/changping-battle/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `spring-autumn-warring-states` / `wars`, timeline `wars-260bc`, and the three profiles. In 260 BCE Qin and Zhao fought at Changping over Shangdang. Lian Po first held a defensive line. Zhao later replaced him with Zhao Kuo. Bai Qi’s Qin army cut Zhao’s supplies and crushed the Zhao force. Later writers used “talking war on paper” for relying on texts while ignoring the field; that is a later summary, not a contemporary official term. Do not invent casualty speeches. Keep the defeat classroom-safe.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave4-comics`, or on per-comic branch `art/comic-changping-battle` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave4-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 上黨對峙 / Stalemate over Shangdang

**File:** `public/images/comics/changping-battle/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 秦趙爭奪上黨，兩軍長期對峙。長平之戰要從這場爭地和糧道說起。
**Story beat (zh-CN):** 秦赵争夺上党，两军长期对峙。长平之战要从这场争地和粮道说起。
**Story beat (en):** Qin and Zhao faced a long struggle over Shangdang. Changping begins with that contest for land and supply.

**Characters and references**

- 廉頗 — `lian-po.jpg` — Zhao camp.
- 白起 — `bai-qi.jpg` — Qin camp, distant but distinct.
- Supporting: unnamed soldiers of both sides.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Lian Po on a Zhao ridge.
- **Right:** Bai Qi in Qin black iron.
- Centre: two camps and a supply road, unlabelled.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 2 — 廉頗堅守 / Lian Po holds the line

**File:** `public/images/comics/changping-battle/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 長平初戰，廉頗採取堅守，避免與秦軍硬拼。堅守說明趙軍一度避免決戰。
**Story beat (zh-CN):** 长平初战，廉颇采取坚守，避免与秦军硬拼。坚守说明赵军一度避免决战。
**Story beat (en):** Early at Changping, Lian Po held a defensive line and avoided a rush against Qin. The defence shows that Zhao at first refused a decisive battle.

**Characters and references**

- 廉頗 — `lian-po.jpg`.
- Supporting: unnamed Zhao soldiers behind field works.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Lian Po, grey-bearded, helmeted.
- **Centre / right:** Zhao ramparts and quiet ranks.
- No Zhao Kuo yet.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 趙括代將 / Zhao Kuo takes command

**File:** `public/images/comics/changping-battle/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 對峙後期，趙王改用趙括。趙括熟讀兵書，卻改變堅守策略。換將是趙國的決定。
**Story beat (zh-CN):** 对峙后期，赵王改用赵括。赵括熟读兵书，却改变坚守策略。换将是赵国的决定。
**Story beat (en):** Late in the stalemate, the Zhao king replaced Lian Po with Zhao Kuo. Zhao Kuo knew military texts, then left the defensive plan. The change of command was a Zhao decision.

**Characters and references**

- 趙括 — `zhao-kuo.jpg` — younger, blank slip in hand.
- 廉頗 — `lian-po.jpg` — older, handing over command.
- Supporting: an unnamed Zhao king.

**Dialogue / overlay cue:** Narration only. Slips stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Lian Po, older and heavier.
- **Right:** Zhao Kuo, younger and brighter armour.
- Keep the two Zhao faces unmistakably different.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 4 — 糧道被截 / Supplies cut

**File:** `public/images/comics/changping-battle/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 趙括出兵與秦軍交戰。白起指揮秦軍截斷趙軍糧道。前線無糧，趙軍難以再戰。
**Story beat (zh-CN):** 赵括出兵与秦军交战。白起指挥秦军截断赵军粮道。前线无粮，赵军难以再战。
**Story beat (en):** Zhao Kuo marched out and fought Qin. Bai Qi’s army cut Zhao’s supply road. Without grain, the Zhao front could not keep fighting.

**Characters and references**

- 白起 — `bai-qi.jpg`.
- 趙括 — `zhao-kuo.jpg`.
- Supporting: unnamed Qin troops on the supply road; empty Zhao carts.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Bai Qi directing the cut-off.
- **Right:** Zhao Kuo realising the road is lost.
- Centre: blocked supply track, no gore.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 5 — 長平慘敗 / Zhao defeat at Changping

**File:** `public/images/comics/changping-battle/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 260 年，趙軍慘敗。東方抗秦的一支主力受到重創。後世用「紙上談兵」概括此事，這是後人的說法。
**Story beat (zh-CN):** 公元前 260 年，赵军惨败。东方抗秦的一支主力受到重创。后世用「纸上谈兵」概括此事，这是后人的说法。
**Story beat (en):** In 260 BCE the Zhao army was crushed, and a major eastern opponent was badly weakened. Later writers called this “talking war on paper.” That is a later summary.

**Characters and references**

- 趙括 — `zhao-kuo.jpg` — defeated, classroom-safe.
- 白起 — `bai-qi.jpg` — Qin victory, no gore.
- Supporting: broken Zhao banners without writing.

**Dialogue / overlay cue:** Narration only. Do not write 紙上談兵 on any object.

**Scene and staging (left / centre / right)**

- **Left:** Bai Qi and Qin ranks.
- **Right:** Zhao Kuo among disordered Zhao troops.
- Smoke and torn cloth only.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and lower-right.
