# Comic panel spec — `yu-shang-dynasties`

大禹治水與夏商興替（傳統紀年約公元前 2070–前 1600 年） / Yu the Great, Flood Control, and the Xia–Shang Transition (traditional dates c. 2070–1600 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave3-portraits-spec.md`](../portraits/s1-wave3-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 3 portraits are specified in [`s1-wave3-portraits-spec.md`](../portraits/s1-wave3-portraits-spec.md) and must be generated on `art/s1-wave3-portraits` before this comic is drawn. If a later Shang portrait is also required, wait for that file. Do not invent a second face for any named figure.
    10|
Required references for this strip:

- `public/images/figures/yu-the-great.jpg` — legendary Xia flood-controller, broad weathered face, short dark beard, archaic cap, ochre-reed work robe, wooden dredging staff. Distinct from Tang of Shang.
- `public/images/figures/king-tang-shang.jpg` — early Shang founder, longer oval face, neat dark beard, tall archaic Shang headdress, bronze-and-ink ceremonial robe. Distinct from Yu, Pan Geng, and Wu Ding.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
    20|| `yu-the-great` | 大禹 / Yu the Great | `public/images/figures/yu-the-great.jpg` | 相傳治水，並與夏朝建立相關 |
| `king-tang-shang` | 商湯 / Tang of Shang | `public/images/figures/king-tang-shang.jpg` | 相傳滅夏建商 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed. 舜、啟、夏桀 have no figure IDs; keep them unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/yu-shang-dynasties/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
    30|| --- | --- | --- |
| 1 | `public/images/comics/yu-shang-dynasties/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/yu-shang-dynasties/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/yu-shang-dynasties/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/yu-shang-dynasties/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/yu-shang-dynasties/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/yu-shang-dynasties/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `origin-of-chinese-ethnicities` / `xia-shang-zhou`, timeline `xia-start`, `xia-shang-zhou-1800bc`, and `shang-start`, and both profiles. Traditional histories place Xia first, around 2070–1600 BCE. Legend says Shun chose Yu because of flood work; this is shanrang. Yu’s son Qi then succeeded him, beginning hereditary rule. Large buildings at Erlitou show organised labour; scholars still debate whether those leaders were the Xia kings of later texts. Tradition says Tang overthrew Jie of Xia and founded Shang c. 1600 BCE. Yinxu oracle bones belong to the late Shang, long after Tang, and cannot be read as his own records. Do not invent flood quotations or treat Erlitou as proven Xia.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave3-comics`, or on per-comic branch `art/comic-yu-shang-dynasties` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave3-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 洪水與治水 / Floods and channel work

**File:** `public/images/comics/yu-shang-dynasties/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 相傳大禹以治水見稱。傳說說明後人怎樣記述早期領袖，不能單憑傳說證明夏朝已經建立。
**Story beat (zh-CN):** 相传大禹以治水见称。传说说明后人怎样记述早期领袖，不能单凭传说证明夏朝已经建立。
**Story beat (en):** Tradition credits Yu with flood control. The legend shows how later writers described an early leader. It cannot by itself prove that Xia was founded.

**Characters and references**

- 大禹 — `yu-the-great.jpg` — among workers on a riverbank.
- Supporting: unnamed labourers with wooden tools, varied ages.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Yu with the dredging staff.
- **Centre / right:** Yellow River channels, earthworks, mist.
- No labelled maps.

**Overlay safe zones**

- Narration: top-left — pale river haze.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 2 — 禪讓與世襲 / Chosen successor, then hereditary rule

**File:** `public/images/comics/yu-shang-dynasties/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 相傳舜把首領之位讓給禹，這叫禪讓。後來禹的兒子啟繼位，王位由同一家族繼承，這叫世襲。
**Story beat (zh-CN):** 相传舜把首领之位让给禹，这叫禅让。后来禹的儿子启继位，王位由同一家族继承，这叫世袭。
**Story beat (en):** Legend says Shun passed leadership to Yu. This is shanrang. Yu’s son Qi then succeeded him, beginning hereditary rule.

**Characters and references**

- 大禹 — `yu-the-great.jpg`.
- Supporting: an unnamed older leader for Shun; an unnamed younger successor for Qi. Neither copies Yu or Tang.

**Dialogue / overlay cue:** Narration only. Do not write 禪讓 or 世襲 on any object.

**Scene and staging (left / centre / right)**

- **Left:** the older unnamed leader.
- **Centre:** Yu receiving the charge.
- **Right:** a younger unnamed successor in a later moment of the same hall, or keep Qi smaller in the background.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplate lower-left for 大禹.

---

## Panel 3 — 二里頭的人力 / Labour at Erlitou

**File:** `public/images/comics/yu-shang-dynasties/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 二里頭遺址有大型夯土建築和道路，顯示當時有人能調動大批人力。遺址是否屬夏，學者仍有爭議。
**Story beat (zh-CN):** 二里头遗址有大型夯土建筑和道路，显示当时有人能调动大批人力。遗址是否属夏，学者仍有争议。
**Story beat (en):** Large rammed-earth buildings and roads at Erlitou show organised labour. Whether the site belongs to Xia remains disputed.

**Characters and references**

- No named living figure required. If 大禹 appears, match `yu-the-great.jpg` and keep him secondary to the remains.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** rammed-earth foundations, broad roads, bronze workshop haze.
- **Left / right:** unnamed workers, varied faces.
- No modern museum captions.

**Overlay safe zones**

- Narration: top strip.
- No speech bubble required.
- Bottom caption strip quiet.

---

## Panel 4 — 商湯滅夏 / Tang overthrows Xia

**File:** `public/images/comics/yu-shang-dynasties/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 據記載，商湯推翻夏桀，建立商朝。後世史書以夏桀失政解釋商人興起。年代和細節都要與考古材料分開查證。
**Story beat (zh-CN):** 据记载，商汤推翻夏桀，建立商朝。后世史书以夏桀失政解释商人兴起。年代和细节都要与考古材料分开查证。
**Story beat (en):** Tradition says Tang overthrew Jie of Xia and founded Shang. Later histories linked Shang’s rise to Jie’s misrule. Date and details must be checked separately from archaeology.

**Characters and references**

- 商湯 — `king-tang-shang.jpg` — ceremonial robe, Shang headdress.
- Supporting: an unnamed last Xia ruler; Shang followers, varied faces. Do not reuse Yu’s face for Jie.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Tang and Shang followers.
- **Right:** a failing Xia hall, unnamed Jie.
- Dawn over a new Shang settlement.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left for 商湯.

---

## Panel 5 — 晚商甲骨 / Late Shang oracle bones

**File:** `public/images/comics/yu-shang-dynasties/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 殷墟甲骨文屬商代晚期，比商湯時代晚得多，不能直接當作商湯本人的記錄。甲骨記錄的是晚商王室的占卜。
**Story beat (zh-CN):** 殷墟甲骨文属商代晚期，比商汤时代晚得多，不能直接当作商汤本人的记录。甲骨记录的是晚商王室的占卜。
**Story beat (en):** Yinxu oracle bones belong to the late Shang, long after Tang, and cannot be read as his own records. They preserve late Shang royal divination.

**Characters and references**

- No living named figure required. Do not place 商湯 beside Yinxu pits as if the bones were his.

**Dialogue / overlay cue:** Narration only. Bones stay blank of readable characters.

**Scene and staging (left / centre / right)**

- **Centre:** late Shang ritual setting, bronze vessels, blank bones and shells.
- **Left / right:** quiet earth margins.
- Distinct from the earlier Xia river works.

**Overlay safe zones**

- Narration: top strip.
- No speech bubble required.
- Bottom caption strip quiet.
