# Comic panel spec — `xuanwumen-lijing`

玄武門之變與李靖滅東突厥（天可汗）（公元 626–630 年） / The Xuanwu Gate Incident and Li Jing’s Defeat of the Eastern Turks (626–630 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave3-portraits-spec.md`](../portraits/s1-wave3-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 3 portraits are specified in [`s1-wave3-portraits-spec.md`](../portraits/s1-wave3-portraits-spec.md) and must be generated on `art/s1-wave3-portraits` before this comic is drawn. `tang-taizong.jpg` is already on `main`. Do not invent a second face for any named figure.
    10|
Required references for this strip:

- `public/images/figures/li-jing.jpg` — Tang commander, long weathered face, neat grey beard, Tang iron helmet, bright-iron lamellar. Distinct from Li Su and Tang Taizong.
- `public/images/figures/tang-taizong.jpg` — already on `main`. Tang emperor, futou, yellow robe, full beard. Keep this canonical face even though 626–630 is early in the reign.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
    20|| `li-jing` | 李靖 / Li Jing | `public/images/figures/li-jing.jpg` | 630年參與擊敗東突厥 |
| `tang-taizong` | 唐太宗 / Emperor Taizong of Tang | `public/images/figures/tang-taizong.jpg` | 玄武門之變後即位 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed. 李淵、李建成、李元吉 have no figure IDs; keep them unnamed. Do not add a new figure ID in this comic spec.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/xuanwumen-lijing/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
    30|| --- | --- | --- |
| 1 | `public/images/comics/xuanwumen-lijing/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/xuanwumen-lijing/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/xuanwumen-lijing/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/xuanwumen-lijing/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/xuanwumen-lijing/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/xuanwumen-lijing/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style
    40|
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, seals, coins, plaques, oracle bones, paper sheets, and palace signs stay **blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, monks, sailors) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
    50|- Classroom-safe: no graphic gore. Battle damage may show torn cloth, smoke, and a wounded stance. The Xuanwu Gate clash may show weapons and a fallen stance without blood detail.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.
    60|
These comics are not yet wired in `src/data/s1/comics.json`. The zone notes below are drafting guides for Antigravity, not locked overlay coordinates.

## Historical grounding

Grounded in `tang-founding-prosperity` / `tang-founding` and `zhenguan`, timeline `tang-626` and `zhenguan-630`, and both profiles. Li Yuan founded Tang in 618 and named Li Jiancheng crown prince. Li Shimin’s military prestige sharpened the rivalry. In 626 Li Shimin ambushed Li Jiancheng and Li Yuanji at Xuanwu Gate. Gaozu later abdicated; Li Shimin became Emperor Taizong. In 630 Tang forces under Li Jing and others defeated Illig Qaghan. Eastern Turks had earlier pressed Chang’an, then suffered internal trouble. Later accounts honour Taizong as Heavenly Qaghan after this northern victory; the S1 notes themselves stress the military result and wider Tang influence on the steppe. Li Jing had earlier urged an immediate advance on Jiangling when the Yangzi rose. Do not invent gate quotations.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave3-comics`, or on per-comic branch `art/comic-xuanwumen-lijing` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave3-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 兄弟爭位 / Brothers and the succession

**File:** `public/images/comics/xuanwumen-lijing/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 高祖已立長子李建成為太子。李世民率軍平定各地，聲望日增，與兄長爭奪皇位。
**Story beat (zh-CN):** 高祖已立长子李建成为太子。李世民率军平定各地，声望日增，与兄长争夺皇位。
**Story beat (en):** Gaozu had named Li Jiancheng crown prince. Li Shimin gained prestige by defeating rival armies and challenged his brother.

**Characters and references**

- 唐太宗 — `tang-taizong.jpg` — here still as Li Shimin, same canonical face.
- Supporting: an unnamed older emperor for Li Yuan; an unnamed crown prince, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Li Shimin.
- **Right:** the unnamed crown prince.
- Tang palace hall.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left for 唐太宗.

---

## Panel 2 — 玄武門 / Xuanwu Gate

**File:** `public/images/comics/xuanwumen-lijing/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 626 年，李世民在玄武門伏擊太子李建成等人。其後他成為太子，同年接替父親李淵登位。
**Story beat (zh-CN):** 626 年，李世民在玄武门伏击太子李建成等人。其后他成为太子，同年接替父亲李渊登位。
**Story beat (en):** In 626 Li Shimin ambushed Crown Prince Li Jiancheng and others at Xuanwu Gate. He then became crown prince and succeeded his father Li Yuan the same year.

**Characters and references**

- 唐太宗 — `tang-taizong.jpg`.
- Supporting: unnamed brothers and gate guards, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Li Shimin at the gate.
- **Right:** the palace gate and unnamed riders.
- Classroom-safe, no gore.

**Overlay safe zones**

- Narration: top-centre — gate shadow.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 3 — 東突厥逼近 / Eastern Turks near Chang’an

**File:** `public/images/comics/xuanwumen-lijing/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 東突厥曾進逼長安，後來內部不穩。唐太宗即位後，北方草原仍是唐廷要處理的邊患。
**Story beat (zh-CN):** 东突厥曾进逼长安，后来内部不稳。唐太宗即位后，北方草原仍是唐廷要处理的边患。
**Story beat (en):** The Eastern Turks had pressed Chang’an, then suffered internal trouble. After Taizong took the throne, the northern steppe remained a frontier problem.

**Characters and references**

- 唐太宗 — `tang-taizong.jpg` — now in imperial yellow.
- Supporting: unnamed Turkic riders on a distant ridge, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Taizong.
- **Right:** northern horizon beyond Chang’an walls.
- Open sky.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 4 — 李靖北擊 / Li Jing strikes north

**File:** `public/images/comics/xuanwumen-lijing/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 630 年，李靖等越過北方草原，突襲東突厥。他利用對方以為唐軍不會立即進攻的時機。
**Story beat (zh-CN):** 630 年，李靖等越过北方草原，突袭东突厥。他利用对方以为唐军不会立即进攻的时机。
**Story beat (en):** In 630 Li Jing and other commanders crossed the northern steppe and struck the Eastern Turks when an attack seemed unlikely.

**Characters and references**

- 李靖 — `li-jing.jpg` — older grey-bearded commander.
- Supporting: Tang cavalry and unnamed Turkic camps, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Li Jing.
- **Right:** steppe dawn.
- Distinct from Taizong’s court dress.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left for 李靖.

---

## Panel 5 — 擊敗頡利 / Defeat of Illig Qaghan

**File:** `public/images/comics/xuanwumen-lijing/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 李靖等擊敗頡利可汗，唐朝在北方草原的影響擴大。後來的尊號說明這場勝利的分量，課堂上仍要回到戰事本身和邊疆局勢。
**Story beat (zh-CN):** 李靖等击败颉利可汗，唐朝在北方草原的影响扩大。后来的尊号说明这场胜利的分量，课堂上仍要回到战事本身和边疆局势。
**Story beat (en):** Li Jing and others defeated Illig Qaghan, and Tang influence on the northern steppe grew. Later honorifics mark the weight of that victory; the classroom still returns to the campaign and the frontier balance.

**Characters and references**

- 李靖 — `li-jing.jpg`.
- 唐太宗 — `tang-taizong.jpg` — receiving news in Chang’an, or standing with Li Jing if both faces stay distinct.
- Supporting: an unnamed captured qaghan, varied from Li Jing.

**Dialogue / overlay cue:** Narration only. Do not write 天可汗 on a banner.

**Scene and staging (left / centre / right)**

- **Left:** Li Jing.
- **Right:** Taizong.
- Steppe or Chang’an hall, open sky.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left for 李靖 and lower-right for 唐太宗.
