# Comic panel spec — `hanxin-gaixia`

韓信背水一戰與垓下之戰（公元前 204–前 202 年） / Han Xin at Jingxing and Gaixia (204–202 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave4-portraits-spec.md`](../portraits/s1-wave4-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 4 portraits are specified in [`s1-wave4-portraits-spec.md`](../portraits/s1-wave4-portraits-spec.md) and must be generated on `art/s1-wave4-portraits` before this comic is drawn. `liu-bang.jpg` and `xiang-yu.jpg` are already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/han-xin.jpg` — Han field commander, lean intense face, light beard, officer helmet, teal-iron armour. Distinct from Liu Bang and Xiang Yu.
- `public/images/figures/liu-bang.jpg` — already on `main`. Shrewd Han founder, cap and red robe.
- `public/images/figures/xiang-yu.jpg` — already on `main`. Fierce Chu warlord, crimson headband, scarlet cape.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `han-xin` | 韓信 / Han Xin | `public/images/figures/han-xin.jpg` | 北攻魏趙、東取齊，並參與垓下合圍 |
| `liu-bang` | 劉邦 / Liu Bang | `public/images/figures/liu-bang.jpg` | 正面牽制項羽，並以分地爭取援軍 |
| `xiang-yu` | 項羽 / Xiang Yu | `public/images/figures/xiang-yu.jpg` | 楚軍領袖，垓下糧少援絕 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed. 彭越 has no figure ID; keep him unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/hanxin-gaixia/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/hanxin-gaixia/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/hanxin-gaixia/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/hanxin-gaixia/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/hanxin-gaixia/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/hanxin-gaixia/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/hanxin-gaixia/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `qin-unification` / `qin-fall`, timeline `gaixia`, and the three profiles. While Liu Bang held Xiang Yu on the main front, Han Xin campaigned north against Wei and Zhao and then east into Qi. Traditional accounts describe his back-to-the-river deployment at Jingxing in 204 BCE. At Gaixia in 202 BCE Liu Bang combined several armies, including Han Xin’s, while Chu ran short of food and relief. Liu Bang offered territory to secure help from Han Xin and others. Do not invent battle quotations.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave4-comics`, or on per-comic branch `art/comic-hanxin-gaixia` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave4-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 兩線作戰 / Two fronts

**File:** `public/images/comics/hanxin-gaixia/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 劉邦正面牽制項羽時，韓信向北攻魏、趙，再向東取齊。項羽既要保衞後方，又要應付正面戰事。
**Story beat (zh-CN):** 刘邦正面牵制项羽时，韩信向北攻魏、赵，再向东取齐。项羽既要保卫后方，又要应付正面战事。
**Story beat (en):** While Liu Bang tied down Xiang Yu, Han Xin campaigned north against Wei and Zhao and then east into Qi. Xiang Yu had to defend his rear as well as his front.

**Characters and references**

- 劉邦 — `liu-bang.jpg`.
- 韓信 — `han-xin.jpg`.
- 項羽 — `xiang-yu.jpg` — keep all three distinct.

**Dialogue / overlay cue:** Narration only. No labelled campaign map.

**Scene and staging (left / centre / right)**

- **Left:** Liu Bang on the main front.
- **Centre:** Han Xin marching north.
- **Right:** Xiang Yu looking both ways.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left, lower-centre, and lower-right.

---

## Panel 2 — 井陘背水 / Back to the river at Jingxing

**File:** `public/images/comics/hanxin-gaixia/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 傳世記載記韓信在井陘背水列陣，士兵無路可退，只能向前死戰。這是後世熟悉的戰例，細節仍要與紀年對讀。
**Story beat (zh-CN):** 传世记载记韩信在井陉背水列阵，士兵无路可退，只能向前死战。这是后世熟悉的战例，细节仍要与纪年对读。
**Story beat (en):** Traditional accounts say Han Xin drew up his army with the river at its back at Jingxing, so the troops had to fight forward. This is a later familiar battle story; details still need checking against the chronology.

**Characters and references**

- 韓信 — `han-xin.jpg`.
- Supporting: unnamed Han soldiers with the river behind them.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Han Xin.
- **Centre / right:** Han ranks facing forward, river behind.
- No gore.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 分地求援 / Territory for allies

**File:** `public/images/comics/hanxin-gaixia/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 劉邦以分地爭取韓信、彭越等人出兵。勝利要靠多路軍隊會合，不只靠一處戰場。
**Story beat (zh-CN):** 刘邦以分地争取韩信、彭越等人出兵。胜利要靠多路军队会合，不只靠一处战场。
**Story beat (en):** Liu Bang offered territory to secure help from Han Xin, Peng Yue and others. Victory depended on combining several armies, not on one field alone.

**Characters and references**

- 劉邦 — `liu-bang.jpg`.
- 韓信 — `han-xin.jpg`.
- Supporting: an unnamed ally for Peng Yue.

**Dialogue / overlay cue:** Narration only. Grant slips stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Liu Bang offering a blank tally.
- **Right:** Han Xin receiving the charge.
- Unnamed ally smaller in the background.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 4 — 垓下合圍 / Encirclement at Gaixia

**File:** `public/images/comics/hanxin-gaixia/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 項羽退到垓下，兵少糧盡。漢軍與諸侯合圍，楚軍糧少援絕。
**Story beat (zh-CN):** 项羽退到垓下，兵少粮尽。汉军与诸侯合围，楚军粮少援绝。
**Story beat (en):** Xiang Yu fell back to Gaixia with few troops and little food. Han and its allies surrounded the Chu army, which had no relief.

**Characters and references**

- 韓信 — `han-xin.jpg`.
- 項羽 — `xiang-yu.jpg`.
- Supporting: unnamed Han and Chu soldiers; empty Chu grain carts.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Han Xin and Han ranks closing in.
- **Right:** Xiang Yu in a thinning Chu camp.
- Night or dusk, classroom-safe.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 5 — 楚漢結束 / The Chu–Han war ends

**File:** `public/images/comics/hanxin-gaixia/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 項羽突圍後敗亡，楚漢相爭結束。劉邦當時借助盟友的做法，也留下日後異姓諸侯王的問題。
**Story beat (zh-CN):** 项羽突围后败亡，楚汉相争结束。刘邦当时借助盟友的做法，也留下日后异姓诸侯王的问题。
**Story beat (en):** Xiang Yu broke out but died in defeat, and the Chu–Han war ended. The allies who helped Liu Bang win also left powerful kings outside the imperial clan.

**Characters and references**

- 劉邦 — `liu-bang.jpg`.
- 韓信 — `han-xin.jpg`.
- Do not show Xiang Yu’s death in graphic detail; a distant empty Chu standard is enough.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Liu Bang.
- **Right:** Han Xin.
- Centre: quiet field after the battle, no gore.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and lower-right.
