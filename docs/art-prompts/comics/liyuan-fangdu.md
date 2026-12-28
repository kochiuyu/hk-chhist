# Comic panel spec — `liyuan-fangdu`

唐高祖建唐與房謀杜斷（617–630 年） / Li Yuan Founds Tang; Fang Plans and Du Decides (617–630)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave4-portraits-spec.md`](../portraits/s1-wave4-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 4 portraits are specified in [`s1-wave4-portraits-spec.md`](../portraits/s1-wave4-portraits-spec.md) and must be generated on `art/s1-wave4-portraits` before this comic is drawn. `tang-taizong.jpg` is already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/li-yuan.jpg` — Tang founder, heavier mature face, grey beard, early Tang cap, muted crimson-gold robes. Distinct from Taizong.
- `public/images/figures/fang-xuanling.jpg` — older planning chancellor, long face, grey beard, *futou*, crimson robe, ivory tablet. Distinct from Du Ruhui.
- `public/images/figures/du-ruhui.jpg` — younger deciding chancellor, shorter face, dark beard, teal-crimson robe. Distinct from Fang Xuanling.
- `public/images/figures/tang-taizong.jpg` — already on `main`. Tang emperor, *futou*, golden-yellow robe.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `li-yuan` | 唐高祖（李淵） / Emperor Gaozu of Tang | `public/images/figures/li-yuan.jpg` | 太原起兵，618 年建立唐朝 |
| `fang-xuanling` | 房玄齡 / Fang Xuanling | `public/images/figures/fang-xuanling.jpg` | 貞觀宰相，以謀劃見稱 |
| `du-ruhui` | 杜如晦 / Du Ruhui | `public/images/figures/du-ruhui.jpg` | 貞觀宰相，以決斷見稱 |
| `tang-taizong` | 唐太宗 / Emperor Taizong of Tang | `public/images/figures/tang-taizong.jpg` | 任用房玄齡、杜如晦 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/liyuan-fangdu/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/liyuan-fangdu/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/liyuan-fangdu/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/liyuan-fangdu/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/liyuan-fangdu/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/liyuan-fangdu/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/liyuan-fangdu/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `tang-founding-prosperity` / `tang-founding` and `zhenguan`, timeline `tang-founding-617`, `tang-618` and `zhenguan-627`, and the four profiles. In 617 Li Yuan raised troops at Taiyuan, took Daxing and in 618 founded Tang at Chang’an. Rival armies still held much of the country. After the Xuanwu Gate Incident in 626, Taizong employed Fang Xuanling, Du Ruhui and Wei Zheng. Later writers summed Fang and Du as planning and deciding. Du died in 630. Do not invent court quotations. Do not depict the Xuanwu Gate killings in graphic detail.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave4-comics`, or on per-comic branch `art/comic-liyuan-fangdu` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave4-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 太原起兵 / Rising at Taiyuan

**File:** `public/images/comics/liyuan-fangdu/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 617 年，太原留守李淵起兵。隋朝各地反抗四起，中央難以調兵。
**Story beat (zh-CN):** 617 年，太原留守李渊起兵。隋朝各地反抗四起，中央难以调兵。
**Story beat (en):** In 617 Li Yuan, defender of Taiyuan, raised troops. Uprisings had stretched Sui forces.

**Characters and references**

- 唐高祖 — `li-yuan.jpg` — still in late Sui / early rising dress, same face as the portrait.
- Supporting: unnamed Taiyuan officers.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Li Yuan.
- **Centre / right:** Taiyuan walls and mustering troops.
- No Taizong as emperor yet.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 2 — 攻取長安 / Taking Chang’an

**File:** `public/images/comics/liyuan-fangdu/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 李淵進入關中，攻取隋都大興城，即後來的唐長安。618 年他稱帝，建立唐朝。
**Story beat (zh-CN):** 李渊进入关中，攻取隋都大兴城，即后来的唐长安。618 年他称帝，建立唐朝。
**Story beat (en):** Li Yuan entered Guanzhong and took Daxing, later Tang Chang’an. In 618 he became emperor and founded Tang.

**Characters and references**

- 唐高祖 — `li-yuan.jpg`.
- Supporting: unnamed Tang troops at the city gate.

**Dialogue / overlay cue:** Narration only. Gate plaques stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Li Yuan before the captured capital.
- **Centre / right:** Daxing / Chang’an walls.
- Classroom-safe.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 3 — 建唐未統一 / A capital is not the whole realm

**File:** `public/images/comics/liyuan-fangdu/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 建立唐朝只是取得一個政治中心。各地仍有多支軍隊爭奪天下，統一還要經過其後多年戰事。
**Story beat (zh-CN):** 建立唐朝只是取得一个政治中心。各地仍有多支军队争夺天下，统一还要经过其后多年战事。
**Story beat (en):** Founding Tang secured a political centre. Rival armies still held much of the country, and unification took further years of war.

**Characters and references**

- 唐高祖 — `li-yuan.jpg` — now in founding imperial robes.
- Supporting: unnamed rival camps on distant horizons.

**Dialogue / overlay cue:** Narration only. No labelled map of warlords.

**Scene and staging (left / centre / right)**

- **Left:** Li Yuan in Chang’an.
- **Centre / right:** distant smoke of other armies, unlabelled.
- Quiet court, not a gore battle.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 4 — 太宗用人 / Taizong’s Zhenguan court

**File:** `public/images/comics/liyuan-fangdu/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 626 年以後，唐太宗任用房玄齡、杜如晦等人。貞觀年間開始，朝廷讓不同意見有機會傳到皇帝耳中。
**Story beat (zh-CN):** 626 年以后，唐太宗任用房玄龄、杜如晦等人。贞观年间开始，朝廷让不同意见有机会传到皇帝耳中。
**Story beat (en):** After 626 Taizong employed Fang Xuanling, Du Ruhui and others. The Zhenguan court allowed disagreement to reach the emperor.

**Characters and references**

- 唐太宗 — `tang-taizong.jpg`.
- 房玄齡 — `fang-xuanling.jpg`.
- 杜如晦 — `du-ruhui.jpg`.
- Keep all three faces distinct. Li Yuan need not appear.

**Dialogue / overlay cue:** Narration only. Tablets stay blank.

**Scene and staging (left / centre / right)**

- **Centre:** Taizong in yellow.
- **Left:** Fang Xuanling, older, grey beard.
- **Right:** Du Ruhui, younger, darker beard.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left, lower-centre, and lower-right.

---

## Panel 5 — 房謀杜斷 / Fang plans, Du decides

**File:** `public/images/comics/liyuan-fangdu/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 後世用「房謀杜斷」概括兩人：房玄齡長於籌劃，杜如晦能作出決斷。貞觀政務是多人分工，不能只記一位宰相。杜如晦在 630 年去世。
**Story beat (zh-CN):** 后世用「房谋杜断」概括两人：房玄龄长于筹划，杜如晦能作出决断。贞观政务是多人分工，不能只记一位宰相。杜如晦在 630 年去世。
**Story beat (en):** Later writers said Fang planned and Du decided. Zhenguan government was shared work. Du Ruhui died in 630.

**Characters and references**

- 房玄齡 — `fang-xuanling.jpg` — with blank planning slips.
- 杜如晦 — `du-ruhui.jpg` — making a decision gesture.
- Optional: 唐太宗 — `tang-taizong.jpg` — secondary.

**Dialogue / overlay cue:** Narration only. Do not write 房謀杜斷 on any object.

**Scene and staging (left / centre / right)**

- **Left:** Fang Xuanling planning.
- **Right:** Du Ruhui deciding.
- Quiet secretariat.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.
