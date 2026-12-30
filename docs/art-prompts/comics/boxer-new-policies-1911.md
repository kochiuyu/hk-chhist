# Comic panel spec — `boxer-new-policies-1911`

八國聯軍、清末新政與武昌起義（1900–1911 年） / Boxer Crisis, Late Qing New Policies, and Wuchang (1900–1911)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s2-wave3-portraits-spec.md`](../portraits/s2-wave3-portraits-spec.md).

## Prerequisite

Reuses canonical S2 portraits **already merged on `main`** (`public/images/figures/li-hongzhang.jpg`) plus new S2 Wave 3 portraits from [`s2-wave3-portraits-spec.md`](../portraits/s2-wave3-portraits-spec.md) (`public/images/figures/empress-dowager-cixi.jpg`, `public/images/figures/emperor-guangxu.jpg`). Wait until the new portraits exist on `main` or the wave branch before generating panels. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/empress-dowager-cixi.jpg` — 慈禧太后 — Commanding elder Qing ruler (60s), Manchu *liangbatou* headdress with subtle jade-pearl pins, plum-burgundy and antique-gold court robe.
- `public/images/figures/emperor-guangxu.jpg` — 光緒帝 — Earnest young late-Qing emperor (mid-20s), clean-shaven refined face, woven summer conical hat, muted ochre-yellow and slate-blue robe.
- `public/images/figures/li-hongzhang.jpg` — 李鴻章 — Senior late-Qing diplomat (60s–70s), tall lean lined face, wispy white moustache, sable winter official cap, ochre *huang magua* over slate-blue robe.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `empress-dowager-cixi` | 慈禧太后 / Empress Dowager Cixi | `public/images/figures/empress-dowager-cixi.jpg` | 晚清實權統治者，1900 年西逃、1901 年啟動新政（1908 年去世） |
| `emperor-guangxu` | 光緒帝 / Guangxu Emperor | `public/images/figures/emperor-guangxu.jpg` | 光緒帝（1908 年去世） |
| `li-hongzhang` | 李鴻章 / Li Hongzhang | `public/images/figures/li-hongzhang.jpg` | 1901 年 9 月代表清廷簽訂《辛丑條約》（同年 11 月去世） |

Existing IDs are in `src/data/s2/figures.json`; new IDs (`empress-dowager-cixi`, `emperor-guangxu`) are defined in [`s2-wave3-portraits-spec.md`](../portraits/s2-wave3-portraits-spec.md) and should be wired into `src/data/s2/figures.json` alongside their portraits. Do not invent extra uncatalogued IDs.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/boxer-new-policies-1911/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/boxer-new-policies-1911/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/boxer-new-policies-1911/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/boxer-new-policies-1911/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/boxer-new-policies-1911/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/boxer-new-policies-1911/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s2/comics.json` is wired later, store site-relative paths `images/comics/boxer-new-policies-1911/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

These S2 Wave 3 strips are not yet wired in `src/data/s2/comics.json`. The zone notes below are drafting guides for generation, not locked overlay coordinates.

## Historical grounding

Grounded in `qing-external-internal` / `boxer`, `late-qing-reforms` / `new-policies`, timeline `boxer-1900`, `new-policies-1901`, `boxer-1901`, `new-policies-1908`, `xinhai-1911-s2`, and S2 portrait specs. In 1900 the Eight-Nation Alliance entered Beijing and Cixi and Guangxu fled west. In January 1901 the Qing court issued an edict launching the Late Qing New Policies (military, education, civil-service reforms) — notably *before* signing the Boxer Protocol in September 1901 (heavy indemnities and foreign troops allowed between Beijing and the coast). Li Hongzhang died in November 1901. In August 1908 the court issued the Outline of the Imperial Constitution preserving strong imperial powers; both Guangxu and Cixi died in November 1908. On 10 October 1911 the Wuchang Uprising broke out, swiftly collapsing Qing rule (1912 abdication). **Strict lifespans:** NO Li Hongzhang after 1901; NO Cixi or Guangxu in P5 (1911)!

## GitHub handoff

Generate this strip on wave branch `art/s2-wave3-comics`, or on per-comic branch `art/comic-boxer-new-policies-1911` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s2-wave3-prompts-log.md`.

---

## Panel 1 — 八國聯軍入京與西逃 / Alliance enters Beijing, 1900

**File:** `public/images/comics/boxer-new-policies-1911/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1900 年，義和團運動激化後八國聯軍攻入北京，慈禧太后與光緒帝倉促西逃，清廷面臨極為嚴峻的主權危機。
**Story beat (zh-CN):** 公元 1900 年，义和团运动激化后八国联军攻入北京，慈禧太后与光绪帝仓促西逃，清廷面临极为严峻的主权危机。
**Story beat (en):** In 1900 the Eight-Nation Alliance entered Beijing; Empress Dowager Cixi and the Guangxu Emperor fled west, plunging the dynasty into grave crisis.

**Characters and references**

- 慈禧太后 — `empress-dowager-cixi.jpg` — sober *liangbatou* headdress, plum-burgundy court robe.
- 光緒帝 — `emperor-guangxu.jpg` — clean-shaven young face, muted ochre-slate robe.
- Supporting: plain wooden horse-drawn carriage receding from shadowed Beijing gate mist (zero gore/violence).

**Dialogue / overlay cue:** Narration only. Zero flags or emblems.

**Scene and staging (left / centre / right)**

- **Left:** Cixi and Guangxu inside a plain carriage departing through dusty western city gates.
- **Right:** distant overcast Beijing watchtowers under slate smoke haze.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 清末新政先行啟動 / Late Qing New Policies begin

**File:** `public/images/comics/boxer-new-policies-1911/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1901 年 1 月，清廷下詔求變，啟動清末新政，陸續改革軍隊、教育與官制，時間早於同年九月簽署《辛丑條約》。
**Story beat (zh-CN):** 公元 1901 年 1 月，清廷下诏求变，启动清末新政，陆续改革军队、教育与官制，时间早于同年九月签署《辛丑条约》。
**Story beat (en):** In January 1901—months before signing the Boxer Protocol—the court launched the New Policies, reforming education, government offices, and the military.

**Characters and references**

- 慈禧太后 — `empress-dowager-cixi.jpg` — seated beside blank reform decrees.
- Supporting: unnamed students entering a new-style brick school building and modern-drilled soldiers in background.

**Dialogue / overlay cue:** Narration only. Edicts and school signs completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Cixi reviewing blank rolled decree sheets in a quiet western temporary hall.
- **Right:** sunlit split vista of students carrying blank books past brick school arches.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 簽訂《辛丑條約》 / Boxer Protocol signed

**File:** `public/images/comics/boxer-new-policies-1911/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1901 年 9 月，李鴻章代表清廷簽訂《辛丑條約》，承擔巨額賠款並准許外國軍隊駐守北京至沿海若干要地，主權進一步受損。
**Story beat (zh-CN):** 公元 1901 年 9 月，李鸿章代表清廷签订《辛丑条约》，承担巨额赔款并准许外国军队驻守北京至沿海若干要地，主权进一步受损。
**Story beat (en):** In September 1901 Li Hongzhang signed the Boxer Protocol, committing Qing to huge indemnities and foreign troops guarding key points between Beijing and the sea.

**Characters and references**

- 李鴻章 — `li-hongzhang.jpg` — frail elderly white-bearded diplomat in ochre *magua* over slate-blue robe.
- Supporting: unnamed foreign representatives in plain dark 1901 suits seated across a shadowed table.

**Dialogue / overlay cue:** Narration only. Treaty sheets completely blank; zero flags.

**Scene and staging (left / centre / right)**

- **Left:** elderly Li Hongzhang seated wearily at a long wooden negotiation table.
- **Right:** blank treaty folios resting in solemn overcast light.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 《欽定憲法大綱》頒布 / Imperial Constitutional Outline, 1908

**File:** `public/images/comics/boxer-new-policies-1911/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1908 年 8 月，清廷頒布《欽定憲法大綱》，仍保留皇帝批准法律等大權，令不少立憲人士對改革步伐與幅度感到失望。
**Story beat (zh-CN):** 公元 1908 年 8 月，清廷颁布《钦定宪法大纲》，仍保留皇帝批准法律等大权，令不少立宪人士对改革步伐与幅度感到失望。
**Story beat (en):** In August 1908 the court issued the Outline of the Imperial Constitution keeping broad royal authority intact, disappointing many constitutional reformers.

**Characters and references**

- 光緒帝 — `emperor-guangxu.jpg` — quiet restrained stance beside palace pillar (NO Li Hongzhang — died Nov 1901).
- Supporting: unnamed coastal constitutional petitioners standing thoughtfully outside hall steps holding blank petitions.

**Dialogue / overlay cue:** Narration only. Constitutional booklet completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Guangxu looking calmly across the marble steps.
- **Right:** disappointed scholars in slate *changshan* conferring in courtyard shadows.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 武昌起義與清廷瓦解 / Wuchang Uprising ends Qing

**File:** `public/images/comics/boxer-new-policies-1911/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 清末新政未能挽救政局。公元 1911 年 10 月 10 日武昌起義爆發，各省相繼響應，翌年宣統帝退位，結束中國兩千多年帝制。
**Story beat (zh-CN):** 清末新政未能挽救政局。公元 1911 年 10 月 10 日武昌起义爆发，各省相继响应，翌年宣统帝退位，结束中国两千多年帝制。
**Story beat (en):** Unable to save the dynasty, the New Policies gave way to the Wuchang Uprising on 10 October 1911. Provinces rallied swiftly, leading to the emperor’s abdication in 1912.

**Characters and references**

- Supporting: unnamed 1911 New Army soldiers and young citizens marching peacefully past Wuchang red-brick buildings at dawn (**do NOT show Cixi, Guangxu, or Li Hongzhang — all had passed away before 1911**).

**Dialogue / overlay cue:** Narration only. Banners and flags completely blank; zero gore.

**Scene and staging (left / centre / right)**

- **Left / centre:** Wuchang brick barracks gate opening beneath golden breaking dawn.
- **Right:** wide misty Yangtze horizon evoking rapid nationwide change.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
