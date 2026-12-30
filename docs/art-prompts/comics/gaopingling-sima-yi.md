# Comic panel spec — `gaopingling-sima-yi`

高平陵之變與司馬氏掌權（249 年） / Gaoping Tombs Coup and the Rise of the Sima Clan (249 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md).

## Prerequisite

Requires new S1 Wave 5 portraits from [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) saved at `public/images/figures/<id>.jpg` before generating panels. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/sima-yi.jpg` — 司馬懿 — Watchful aged Cao Wei strategist (60s–70s), lean hawkish face, long silver-white beard, black flat-topped *wuguan* cap, obsidian-slate robe with fur collar.
- `public/images/figures/cao-shuang.jpg` — 曹爽 — Privileged young Cao Wei regent (30s), fuller smooth jaw, ornate black-and-gold Wei cap, muted plum-amber silk court robe.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `sima-yi` | 司馬懿 / Sima Yi | `public/images/figures/sima-yi.jpg` | 曹魏太傅司馬懿，249 年趁曹爽外出控制洛陽 |
| `cao-shuang` | 曹爽 / Cao Shuang | `public/images/figures/cao-shuang.jpg` | 曹魏宗室輔政大臣，失勢後實權歸司馬氏 |

Existing IDs are in `src/data/s1/figures.json`; new IDs (`sima-yi`, `cao-shuang`) are defined in [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) and should be wired into `src/data/s1/figures.json` alongside their portraits. Do not invent extra uncatalogued IDs.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/gaopingling-sima-yi/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/gaopingling-sima-yi/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/gaopingling-sima-yi/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/gaopingling-sima-yi/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/gaopingling-sima-yi/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/gaopingling-sima-yi/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s1/comics.json` is wired later, store site-relative paths `images/comics/gaopingling-sima-yi/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1–S3 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, scrolls, books, banknotes, clay type blocks, treaties, globes, newspapers, ships, monuments, signs, and plaques stay **completely blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, merchants, sailors, students) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
- Classroom-safe: **no graphic blood, gore, shootings, bombings, torture, suicides, or executions**. Battle or crisis scenes stay dignified, showing dust, smoke, shelter, maps, or calm resolve.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.

These S1 Wave 5 strips are not yet wired in `src/data/s1/comics.json`. The zone notes below are drafting guides for generation, not locked overlay coordinates.

## Historical grounding

Grounded in `wei-jin-division` / `jin-nanbeichao`, timeline `gaopingling`, and S1 Wave 5 portrait spec. In 249 CE while Cao Wei regent Cao Shuang escorted the young emperor out of Luoyang to sacrifice at the Gaoping Tombs, aged grand tactician Sima Yi acted swiftly to seize the capital gates, armouries, and court control. Though Wei emperors stayed on the throne temporarily, real power shifted decisively to the Sima family—paving the way for Western Jin in 266 CE. **Classroom-safe:** ZERO executions or blood.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave5-comics`, or on per-comic branch `art/comic-gaopingling-sima-yi` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave5-prompts-log.md`.

---

## Panel 1 — 洛陽朝堂暗潮洶湧 / Silent rivalry at the Wei court

**File:** `public/images/comics/gaopingling-sima-yi/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 曹魏後期，年輕的宗室大臣曹爽獨攬大權，年老多謀的太傅司馬懿表面稱病退讓，實則靜觀時機。
**Story beat (zh-CN):** 曹魏后期，年轻的宗室大臣曹爽独揽大权，年老多谋的太傅司马懿表面称病退让，实则静观时机。
**Story beat (en):** In late Cao Wei, privileged young regent Cao Shuang dominated the court while aged strategist Sima Yi feigned quiet illness and watched carefully.

**Characters and references**

- 曹爽 — `cao-shuang.jpg` — relaxed proud posture, plum-amber silk court robe.
- 司馬懿 — `sima-yi.jpg` — gaunt silver-bearded face in obsidian-slate robe, calm hooded gaze.

**Dialogue / overlay cue:** Narration only. Zero writing.

**Scene and staging (left / centre / right)**

- **Left:** Cao Shuang passing confidently between bright hall columns.
- **Right:** Sima Yi seated still behind dim wooden lattice screen.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 曹爽隨帝拜祭高平陵 / Procession departs to Gaoping Tombs

**File:** `public/images/comics/gaopingling-sima-yi/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 249 年正月，曹爽陪同魏帝離開洛陽往城南高平陵拜祭，京城防務一時出現空隙。
**Story beat (zh-CN):** 公元 249 年正月，曹爽陪同魏帝离开洛阳往城南高平陵拜祭，京城防务一时出现空隙。
**Story beat (en):** In early 249 CE Cao Shuang accompanied the emperor out of Luoyang to pay rites at the Gaoping Tombs, leaving capital defences momentarily unguarded.

**Characters and references**

- 曹爽 — `cao-shuang.jpg` — riding calmly beside covered royal carriage procession exiting southern gate.

**Dialogue / overlay cue:** Narration only. Banners blank.

**Scene and staging (left / centre / right)**

- **Left:** solemn winter carriage procession winding along misty stone hill road.
- **Right:** receding silhouettes of Luoyang’s outer city gates.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 司馬懿迅速控制洛陽 / Sima Yi secures Luoyang gates

**File:** `public/images/comics/gaopingling-sima-yi/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 司馬懿把握時機，迅速調動舊部關閉城門、接管武庫與宮禁，並在洛水浮橋布防阻斷曹爽回城之路。
**Story beat (zh-CN):** 司马懿把握时机，迅速调动旧部关闭城门、接管武库与宫禁，并在洛水浮桥布防阻断曹爽回城之路。
**Story beat (en):** Seizing the moment, Sima Yi mobilized loyal troops to close city gates, take the armoury, and hold the Luo River bridge against Cao Shuang’s return.

**Characters and references**

- 司馬懿 — `sima-yi.jpg` — focused commanding composure wrapped in fur-collared slate cloak.
- Supporting: unnamed Wei soldiers quietly locking heavy bronze-studded wooden city gates.

**Dialogue / overlay cue:** Narration only. Classroom-safe — zero bloodshed or fighting.

**Scene and staging (left / centre / right)**

- **Left:** Sima Yi issuing crisp calm signals beneath overcast winter sky.
- **Right:** heavy city gates shut fast while sentries line Luo River pontoon.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 曹爽交權退讓 / Cao Shuang relinquishes power

**File:** `public/images/comics/gaopingling-sima-yi/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 大勢已去之下，曹爽選擇放棄抵抗交出軍權，結束其輔政地位。
**Story beat (zh-CN):** 大势已去之下，曹爽选择放弃抵抗交出军权，结束其辅政地位。
**Story beat (en):** Outmanoeuvred outside the capital, Cao Shuang laid down resistance and yielded military authority.

**Characters and references**

- 曹爽 — `cao-shuang.jpg` — weary defeated posture handing blank bronze seal-box to waiting messenger (**classroom-safe: zero chains, zero executions**).

**Dialogue / overlay cue:** Narration only. Seal box completely blank.

**Scene and staging (left / centre / right)**

- **Left:** subdued Cao Shuang standing beside dim riverside camp tent.
- **Right:** distant overcast skyline of locked Luoyang towers.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 曹魏實權轉歸司馬氏 / Real power shifts to the Sima clan

**File:** `public/images/comics/gaopingling-sima-yi/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 高平陵之變後，魏帝雖然仍在位，但軍政實權已落入司馬氏手中，為日後司馬炎代魏建晉鋪平道路。
**Story beat (zh-CN):** 高平陵之变后，魏帝虽然仍在位，但军政实权已落入司马氏手中，为日后司马炎代魏建晋铺平道路。
**Story beat (en):** Although Wei emperors remained formally on the throne, real authority now passed into Sima hands—opening the path to Western Jin’s founding in 266 CE.

**Characters and references**

- 司馬懿 — `sima-yi.jpg` — calm upright silhouette standing atop frosty Luoyang palace terrace looking across wide hall.

**Dialogue / overlay cue:** Narration only. Cool slate-grey winter light.

**Scene and staging (left / centre / right)**

- **Left:** Sima Yi paused before shadowed grand hall doors.
- **Right:** sweeping misty rooftops of Luoyang at twilight.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
