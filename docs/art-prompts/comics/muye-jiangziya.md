# Comic panel spec — `muye-jiangziya`

牧野之戰與姜太公輔周（約公元前 1046 年） / Muye, Jiang Ziya, and the Zhou Conquest (c. 1046 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave4-portraits-spec.md`](../portraits/s1-wave4-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 4 portraits are specified in [`s1-wave4-portraits-spec.md`](../portraits/s1-wave4-portraits-spec.md) and must be generated on `art/s1-wave4-portraits` before this comic is drawn. `king-wu-zhou.jpg` is already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/jiang-ziya.jpg` — elderly Zhou ally, long white beard, pale cap, ivory-slate robe, blank baton. Distinct from King Zhou and King Wu.
- `public/images/figures/king-zhou-shang.jpg` — last Shang king, heavy square face, short dark beard, tall late-Shang headdress, crimson-bronze robe. Distinct from Jiang Ziya.
- `public/images/figures/king-wu-zhou.jpg` — already on `main`. Resolute Zhou king, full beard, bronze-era helmet, navy-bronze armour, crimson cloak.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `jiang-ziya` | 姜子牙（姜尚） / Jiang Ziya | `public/images/figures/jiang-ziya.jpg` | 輔佐周文王、周武王，克商後受封於齊 |
| `king-zhou-shang` | 商紂王 / King Zhou of Shang | `public/images/figures/king-zhou-shang.jpg` | 商朝末代君主，牧野戰敗 |
| `king-wu-zhou` | 周武王 / King Wu of Zhou | `public/images/figures/king-wu-zhou.jpg` | 率領聯軍在牧野擊敗商軍 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed. 周文王 has no figure ID; keep him unnamed if he appears.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/muye-jiangziya/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/muye-jiangziya/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/muye-jiangziya/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/muye-jiangziya/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/muye-jiangziya/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/muye-jiangziya/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/muye-jiangziya/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `origin-of-chinese-ethnicities` / `xia-shang-zhou`, `western-zhou-feudal` / `feudal-content`, timeline `zhou-start` and `feudal-content-1045bc`, and the three profiles. Around 1046 BCE King Wu and allies defeated Shang at Muye. Jiang Ziya, also called Jiang Shang, is traditionally said to have assisted Kings Wen and Wu and later received Qi. Later texts often explain the Shang fall through King Zhou’s misrule; those details must be checked separately from Yinxu bones. Do not invent speeches or treat later novels as contemporary records.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave4-comics`, or on per-comic branch `art/comic-muye-jiangziya` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave4-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 渭河流域的周人 / Zhou in the Wei valley

**File:** `public/images/comics/muye-jiangziya/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 周人的根據地在西方渭河流域。傳世記載說姜子牙輔佐周文王、周武王，後來參與東征。
**Story beat (zh-CN):** 周人的根据地在西方渭河流域。传世记载说姜子牙辅佐周文王、周武王，后来参与东征。
**Story beat (en):** Zhou power grew in the western Wei valley. Tradition says Jiang Ziya assisted Kings Wen and Wu and later joined the eastern campaign.

**Characters and references**

- 姜子牙 — `jiang-ziya.jpg` — elderly ally beside an unnamed Zhou leader.
- Supporting: unnamed Zhou retainers, varied ages.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Jiang Ziya with the blank baton.
- **Centre / right:** Wei valley settlement and western hills.
- No labelled maps.

**Overlay safe zones**

- Narration: top-left — pale valley haze.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 2 — 商王與晚商都邑 / The last Shang king

**File:** `public/images/comics/muye-jiangziya/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 商紂王是商朝末代君主。晚商王室仍用青銅禮器和占卜，殷墟甲骨屬這一時期的王室記錄。
**Story beat (zh-CN):** 商纣王是商朝末代君主。晚商王室仍用青铜礼器和占卜，殷墟甲骨属这一时期的王室记录。
**Story beat (en):** King Zhou was the last Shang ruler. The late Shang court still used bronze ritual and divination. Yinxu bones belong to this royal world.

**Characters and references**

- 商紂王 — `king-zhou-shang.jpg` — crimson Shang court.
- Supporting: unnamed Shang diviners; bones stay blank.

**Dialogue / overlay cue:** Narration only. No readable characters on bones.

**Scene and staging (left / centre / right)**

- **Left:** King Zhou in the Shang hall.
- **Centre / right:** bronze vessels and blank bones.
- Distinct from the Wei valley.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 3 — 聯軍東進 / Allies march east

**File:** `public/images/comics/muye-jiangziya/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 周武王聯合其他部族東征。姜子牙以功臣身分隨軍，周人要同時調動兵員和盟友。
**Story beat (zh-CN):** 周武王联合其他部族东征。姜子牙以功臣身分随军，周人要同时调动兵员和盟友。
**Story beat (en):** King Wu gathered allies for an eastern campaign. Jiang Ziya marched as a meritorious ally. Zhou had to move both troops and partners.

**Characters and references**

- 周武王 — `king-wu-zhou.jpg`.
- 姜子牙 — `jiang-ziya.jpg`.
- Supporting: unnamed allied contingents, varied dress.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** King Wu in helmet and crimson cloak.
- **Right:** Jiang Ziya, older and white-bearded.
- Centre: river crossing and banners without writing.

**Overlay safe zones**

- Narration: top-centre.
- Upper-left and upper-right clear beside the two heads.
- Nameplates lower-left and lower-right.

---

## Panel 4 — 牧野之戰 / Battle of Muye

**File:** `public/images/comics/muye-jiangziya/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 約公元前 1046 年，周武王聯軍在牧野擊敗商軍。商朝滅亡。戰場勝負要與後世對紂王的評價分開看。
**Story beat (zh-CN):** 约公元前 1046 年，周武王联军在牧野击败商军。商朝灭亡。战场胜负要与后世对纣王的评价分开看。
**Story beat (en):** Around 1046 BCE King Wu’s coalition defeated Shang at Muye, and the dynasty fell. The battlefield result should be read separately from later judgements of King Zhou.

**Characters and references**

- 周武王 — `king-wu-zhou.jpg`.
- 商紂王 — `king-zhou-shang.jpg` — keep him distinct and classroom-safe.
- Supporting: unnamed Zhou and Shang soldiers.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** King Wu and Zhou ranks.
- **Right:** Shang lines and King Zhou, no gore.
- Dawn mist over the field.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 5 — 克商後分封 / Grants after the conquest

**File:** `public/images/comics/muye-jiangziya/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 克商後，周人分封親族和功臣。姜子牙受封於齊，王室既靠同姓，也借助異姓功臣經營東方。
**Story beat (zh-CN):** 克商后，周人分封亲族和功臣。姜子牙受封于齐，王室既靠同姓，也借助异姓功臣经营东方。
**Story beat (en):** After the conquest Zhou granted lands to relatives and allies. Jiang Ziya received Qi. The court relied on both royal kin and allies from other lineages to hold the east.

**Characters and references**

- 姜子牙 — `jiang-ziya.jpg`.
- 周武王 — `king-wu-zhou.jpg`.
- Supporting: unnamed newly granted lords.

**Dialogue / overlay cue:** Narration only. No writing on grant tablets.

**Scene and staging (left / centre / right)**

- **Left:** King Wu in a quieter court moment.
- **Right:** Jiang Ziya receiving a blank tablet.
- Eastern hills suggesting Qi, unlabelled.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplates lower-left and lower-right.
