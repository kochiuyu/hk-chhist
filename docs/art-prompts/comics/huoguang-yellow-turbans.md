# Comic panel spec — `huoguang-yellow-turbans`

霍光輔政至東漢黃巾起義（公元前 87 年至公元 184 年） / Huo Guang’s Regency to the Yellow Turban Rising (87 BCE–184 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave3-portraits-spec.md`](../portraits/s1-wave3-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 3 portraits are specified in [`s1-wave3-portraits-spec.md`](../portraits/s1-wave3-portraits-spec.md) and must be generated on `art/s1-wave3-portraits` before this comic is drawn. Do not invent a second face for any named figure.
    10|
Required references for this strip:

- `public/images/figures/huo-guang.jpg` — Western Han regent, heavy lined face, neat grey-streaked beard, black official cap, dark plum-and-ink robes, blank court tablet. Distinct from Zhang Jue.
- `public/images/figures/zhang-jiao.jpg` — late Eastern Han religious leader, gaunt intense face, longer unkempt beard, yellow cloth head-wrap, coarse ochre-hemp robes. Distinct from Huo Guang.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
    20|| `huo-guang` | 霍光 / Huo Guang | `public/images/figures/huo-guang.jpg` | 昭帝時主持朝政，參與廢立 |
| `zhang-jiao` | 張角 / Zhang Jue | `public/images/figures/zhang-jiao.jpg` | 太平道首領，黃巾起義主要領袖 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed. Do not invent a meeting between Huo Guang and Zhang Jue; they lived centuries apart. Show two linked problems of power: who decides when a ruler is a child, and how late Eastern Han unrest put armies into regional hands.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/huoguang-yellow-turbans/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
    30|| --- | --- | --- |
| 1 | `public/images/comics/huoguang-yellow-turbans/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/huoguang-yellow-turbans/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/huoguang-yellow-turbans/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/huoguang-yellow-turbans/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/huoguang-yellow-turbans/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/huoguang-yellow-turbans/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `han-politics-exchange` / `consort-eunuch`, timeline `huoguang-regent` and `yellow-turban-184`, and both profiles. In 87 BCE Emperor Wu entrusted the young Emperor Zhao to Huo Guang and other ministers. Huo Guang directed military and political affairs. When Zhao died without a son, Huo and his colleagues first installed Liu He, then sought his removal and backed the future Emperor Xuan. Huo Guang died in 68 BCE. Late Eastern Han saw land concentration, disease and poverty. Zhang Jue organised followers through the Way of Great Peace; the Yellow Turban rising broke out in 184. The court relied on regional commanders. Once those commanders held armies, the centre found the provinces harder to control. Zhang Jue died in 184. Do not invent memorial quotations.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave3-comics`, or on per-comic branch `art/comic-huoguang-yellow-turbans` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave3-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 幼主即位 / A child on the throne

**File:** `public/images/comics/huoguang-yellow-turbans/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 漢武帝晚年把輔政責任交給霍光等大臣。昭帝年幼，霍光逐漸掌握朝政。
**Story beat (zh-CN):** 汉武帝晚年把辅政责任交给霍光等大臣。昭帝年幼，霍光逐渐掌握朝政。
**Story beat (en):** Near the end of his life, Emperor Wu entrusted the young Emperor Zhao to Huo Guang and other ministers. Huo Guang came to direct the court.

**Characters and references**

- 霍光 — `huo-guang.jpg` — court tablet.
- Supporting: an unnamed child emperor; other unnamed ministers, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Huo Guang.
- **Right:** the child emperor, smaller, unnamed.
- Chang’an hall.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 2 — 廢立之權 / Replacing an emperor

**File:** `public/images/comics/huoguang-yellow-turbans/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 昭帝死後沒有兒子。霍光等先擁立昌邑王劉賀，又奏請廢黜他，改立後來的漢宣帝。皇位仍在劉氏家族內，但掌兵的大臣可左右人選。
**Story beat (zh-CN):** 昭帝死后没有儿子。霍光等先拥立昌邑王刘贺，又奏请废黜他，改立后来的汉宣帝。皇位仍在刘氏家族内，但掌兵的大臣可左右人选。
**Story beat (en):** Zhao died without a son. Huo Guang first installed Liu He, then backed the future Emperor Xuan. The throne stayed in the Liu family, while ministers with court and army could shape the choice.

**Characters and references**

- 霍光 — `huo-guang.jpg`.
- Supporting: unnamed Liu princes, varied faces. Do not invent portrait IDs for Liu He or Emperor Xuan.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Huo Guang presenting a blank memorial.
- **Right:** two unnamed princes, one leaving, one arriving.
- Hall interior.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 3 — 東漢末年民怨 / Late Eastern Han distress

**File:** `public/images/comics/huoguang-yellow-turbans/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 東漢末年土地兼併、疫病和貧困加深民怨。許多農民失去生計。這一幕已離開霍光的時代。
**Story beat (zh-CN):** 东汉末年土地兼并、疫病和贫困加深民怨。许多农民失去生计。这一幕已离开霍光的时代。
**Story beat (en):** Late Eastern Han saw land concentration, disease and poverty. Many farmers lost their livelihoods. This scene is centuries after Huo Guang.

**Characters and references**

- Supporting: unnamed poor farmers and sick villagers, varied ages.
- Do not place 霍光 in this Eastern Han village.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** a crowded rural lane, thin harvest.
- **Left / right:** quiet margins.
- No named face required.

**Overlay safe zones**

- Narration: top strip.
- No speech bubble required.
- Bottom caption strip quiet.

---

## Panel 4 — 張角與太平道 / Zhang Jue and the Way of Great Peace

**File:** `public/images/comics/huoguang-yellow-turbans/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 張角以太平道組織信眾。184 年黃巾起義爆發。他的黃巾和布衣要與霍光的朝服明顯不同。
**Story beat (zh-CN):** 张角以太平道组织信众。184 年黄巾起义爆发。他的黄巾和布衣要与霍光的朝服明显不同。
**Story beat (en):** Zhang Jue organised followers through the Way of Great Peace. The Yellow Turban rising broke out in 184. His yellow wrap and hemp robes must not resemble Huo Guang’s court dress.

**Characters and references**

- 張角 — `zhang-jiao.jpg`.
- Supporting: unnamed followers with yellow cloth, varied faces.

**Dialogue / overlay cue:** Narration only. Do not write talismans or slogans.

**Scene and staging (left / centre / right)**

- **Left:** Zhang Jue.
- **Right:** followers gathering in a rain-field or rural shrine.
- Yellow cloth, no official cap.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 5 — 地方將領坐大 / Regional commanders gain armies

**File:** `public/images/comics/huoguang-yellow-turbans/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 朝廷要靠各地將領募兵平亂。將領掌握兵力後，中央更難控制地方。黃巾主力被擊破後，仍不能說東漢已經穩固。
**Story beat (zh-CN):** 朝廷要靠各地将领募兵平乱。将领掌握兵力后，中央更难控制地方。黄巾主力被击破后，仍不能说东汉已经稳固。
**Story beat (en):** The court relied on regional commanders to recruit troops. Once those commanders held armies, the centre found the provinces harder to control.

**Characters and references**

- 張角 may appear small or already absent; if present, match `zhang-jiao.jpg`.
- Supporting: unnamed regional commanders with newly raised troops, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** a local commander reviewing recruits.
- **Right:** distant smoke, classroom-safe.
- No gore.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left if 張角 appears.
