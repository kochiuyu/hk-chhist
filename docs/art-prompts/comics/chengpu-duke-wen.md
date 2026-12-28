# Comic panel spec — `chengpu-duke-wen`

城濮之戰：晉文公退避三舍（公元前 632 年） / Chengpu: Duke Wen of Jin Withdraws Three Stages (632 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave4-portraits-spec.md`](../portraits/s1-wave4-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 4 portraits are specified in [`s1-wave4-portraits-spec.md`](../portraits/s1-wave4-portraits-spec.md) and must be generated on `art/s1-wave4-portraits` before this comic is drawn. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/duke-wen-jin.jpg` — Jin hegemon, exile-hardened face, grey-streaked beard, teal-bronze robes. Distinct from King Cheng of Chu.
- `public/images/figures/king-cheng-chu.jpg` — Chu king, broader warmer face, shorter black beard, vermilion-ink Chu robes. Distinct from Duke Wen.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `duke-wen-jin` | 晉文公（重耳） / Duke Wen of Jin | `public/images/figures/duke-wen-jin.jpg` | 城濮勝楚後主持會盟，取得霸主地位 |
| `king-cheng-chu` | 楚成王 / King Cheng of Chu | `public/images/figures/king-cheng-chu.jpg` | 楚國北上爭霸，城濮戰敗後仍保有國力 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/chengpu-duke-wen/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/chengpu-duke-wen/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/chengpu-duke-wen/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/chengpu-duke-wen/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/chengpu-duke-wen/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/chengpu-duke-wen/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/chengpu-duke-wen/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `spring-autumn-warring-states` / `wars`, timeline `wars-632bc`, and both profiles. Chong’er returned from exile and became Duke Wen of Jin. Chu under King Cheng pressed north. In 632 BCE Jin defeated Chu at Chengpu; Duke Wen then presided at Jiantu and claimed leadership. Tradition says Jin first withdrew three stages to repay an earlier debt to Chu. Chu kept its ruler and armies. Do not invent battle quotations. Do not treat a hegemon as a ruler who could command every lord alone.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave4-comics`, or on per-comic branch `art/comic-chengpu-duke-wen` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave4-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 重耳歸國 / Chong’er returns

**File:** `public/images/comics/chengpu-duke-wen/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 重耳流亡多年後回國即位，是為晉文公。晉國其後再與楚國爭奪中原諸侯。
**Story beat (zh-CN):** 重耳流亡多年后回国即位，是为晋文公。晋国其后与楚国争夺中原诸侯。
**Story beat (en):** Chong’er returned from long exile and became Duke Wen of Jin. Jin then competed with Chu for allies in the Central Plains.

**Characters and references**

- 晉文公 — `duke-wen-jin.jpg` — returning ruler, travel-worn but ducal.
- Supporting: unnamed Jin retainers.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Duke Wen entering a Jin hall.
- **Centre / right:** northern highland city, unlabelled.
- No Chu king in this panel.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 2 — 楚國北上 / Chu presses north

**File:** `public/images/comics/chengpu-duke-wen/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 楚成王在位期間，楚國向北擴張，與中原諸侯爭奪盟友。晉楚爭霸，背後是軍隊、糧食和盟國。
**Story beat (zh-CN):** 楚成王在位期间，楚国向北扩张，与中原诸侯争夺盟友。晋楚争霸，背后是军队、粮食和盟国。
**Story beat (en):** Under King Cheng, Chu expanded north and competed for allies. Jin–Chu rivalry depended on armies, grain and partners.

**Characters and references**

- 楚成王 — `king-cheng-chu.jpg`.
- Supporting: unnamed Chu officers and northern envoys, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** King Cheng in vermilion Chu dress.
- **Centre / right:** southern army moving toward the Central Plains.
- Keep him distinct from Duke Wen.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 3 — 退避三舍 / Withdrawal of three stages

**File:** `public/images/comics/chengpu-duke-wen/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 傳統記載說晉軍先退避三舍，以償還流亡時受楚接待的恩惠。這是後世熟悉的敘事，仍要與戰役本身分開理解。
**Story beat (zh-CN):** 传统记载说晋军先退避三舍，以偿还流亡时受楚接待的恩惠。这是后世熟悉的叙事，仍要与战役本身分开理解。
**Story beat (en):** Tradition says Jin first withdrew three stages to repay Chu’s earlier hospitality to the exile. That is a later familiar narrative and should be read beside the battle itself.

**Characters and references**

- 晉文公 — `duke-wen-jin.jpg` — watching the Jin ranks pull back.
- Supporting: unnamed Jin soldiers withdrawing in order.

**Dialogue / overlay cue:** Narration only. Do not write 退避三舍 on any banner.

**Scene and staging (left / centre / right)**

- **Left:** Duke Wen.
- **Centre / right:** Jin columns stepping back across open ground.
- Chu army small in the far distance, no named Chu face required.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 4 — 城濮交戰 / Battle of Chengpu

**File:** `public/images/comics/chengpu-duke-wen/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 632 年，晉軍在城濮擊敗楚軍。一次戰勝改變當下的形勢，卻未消滅楚國。
**Story beat (zh-CN):** 公元前 632 年，晋军在城濮击败楚军。一次战胜改变当下的形势，却未消灭楚国。
**Story beat (en):** In 632 BCE Jin defeated Chu at Chengpu. One victory changed the moment. It did not destroy Chu.

**Characters and references**

- 晉文公 — `duke-wen-jin.jpg`.
- 楚成王 — `king-cheng-chu.jpg` — keep both faces distinct.
- Supporting: unnamed Jin and Chu soldiers.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Duke Wen and Jin ranks.
- **Right:** King Cheng and Chu ranks falling back.
- Highland battlefield, no gore.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 5 — 踐土會盟 / Meeting at Jiantu

**File:** `public/images/comics/chengpu-duke-wen/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 晉隨後召集諸侯會盟，晉文公取得領導地位。楚雖戰敗，仍有自己的國君和軍隊。霸主須使其他國家願意或不得不跟隨。
**Story beat (zh-CN):** 晋随后召集诸侯会盟，晋文公取得领导地位。楚虽战败，仍有自己的国君和军队。霸主须使其他国家愿意或不得不跟随。
**Story beat (en):** Jin then assembled the lords, and Duke Wen claimed leadership. Chu retained its ruler and armies. A hegemon still needed other states to follow, willingly or under pressure.

**Characters and references**

- 晉文公 — `duke-wen-jin.jpg`.
- Supporting: unnamed lords, varied caps and robes. Do not add King Cheng unless he stays clearly defeated and distinct.

**Dialogue / overlay cue:** Narration only. Covenant slips stay blank.

**Scene and staging (left / centre / right)**

- **Centre:** Duke Wen presiding.
- **Left / right:** assembled lords.
- Quiet court ground, no labelled map.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplate lower-left.
