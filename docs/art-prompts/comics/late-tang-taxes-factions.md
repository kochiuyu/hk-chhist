# Comic panel spec — `late-tang-taxes-factions`

兩稅法、永貞革新、牛李黨爭與甘露之變（780–835 年） / Twice-Yearly Tax, Yongzhen Reforms, Factions, and Sweet Dew (780–835 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md).

## Prerequisite

Requires new S1 Wave 5 portraits from [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) saved at `public/images/figures/<id>.jpg` before generating panels. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/yang-yan.jpg` — 楊炎 — Sharp practical mid-Tang fiscal chancellor (50s), dark gauze winged *futou*, teal-slate and muted crimson round-collar Tang official robe.
- `public/images/figures/wang-shuwen.jpg` — 王叔文 — Earnest urgent early-9th-century Tang reformer (40s–50s), soft dark *futou*, ochre-brown and faded indigo round-collar robe.
- `public/images/figures/tang-wenzong.jpg` — 唐文宗 — Anxious restrained late-Tang emperor (late 20s–30s), upturned dark imperial *futou*, dull ochre-gold and plum-slate plain round-collar robe.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `yang-yan` | 楊炎 / Yang Yan | `public/images/figures/yang-yan.jpg` | 780 年推行兩稅法之宰相（781 年去世，僅出現於 P1–P2） |
| `wang-shuwen` | 王叔文 / Wang Shuwen | `public/images/figures/wang-shuwen.jpg` | 805 年永貞革新核心人物（806 年去世，僅出現於 P3） |
| `tang-wenzong` | 唐文宗 / Emperor Wenzong | `public/images/figures/tang-wenzong.jpg` | 835 年甘露之變在位唐文宗（840 年去世，僅出現於 P4–P5） |

Existing IDs are in `src/data/s1/figures.json`; new IDs (`yang-yan`, `wang-shuwen`, `tang-wenzong`) are defined in [`s1-wave5-portraits-spec.md`](../portraits/s1-wave5-portraits-spec.md) and should be wired into `src/data/s1/figures.json` alongside their portraits. Do not invent extra uncatalogued IDs.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/late-tang-taxes-factions/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/late-tang-taxes-factions/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/late-tang-taxes-factions/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/late-tang-taxes-factions/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/late-tang-taxes-factions/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/late-tang-taxes-factions/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s1/comics.json` is wired later, store site-relative paths `images/comics/late-tang-taxes-factions/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `an-lushan-tang-decline` / `late-tang`, timeline `late-tang-780`, `late-tang-805`, `late-tang-820`, `late-tang-835`, and S1 Wave 5 portrait spec. After the An Lushan Rebellion weakened household registers, Chancellor Yang Yan introduced the Twice-Yearly Tax (*liangshuifa*) in 780 CE—assessing property/residence rather than head counts, collected in summer and autumn. In 805 CE Wang Shuwen and allies attempted the Yongzhen reforms to recover military power, but eunuchs defeated them swiftly. Around 820 CE factional struggles (the Niu–Li factions) undermined policy continuity. In 835 CE the Sweet Dew Incident failed, leaving Tang emperors even deeper under eunuch control. **Strict lifespans:** Yang Yan ONLY P1–P2; Wang Shuwen ONLY P3; Tang Wenzong ONLY P4–P5. **Classroom-safe:** zero killings/blood/executions.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave5-comics`, or on per-comic branch `art/comic-late-tang-taxes-factions` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave5-prompts-log.md`.

---

## Panel 1 — 楊炎提出兩稅法 / Yang Yan proposes twice-yearly tax, 780

**File:** `public/images/comics/late-tang-taxes-factions/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 安史之亂後戶籍散失，租庸調難以維持。公元 780 年，宰相楊炎推行兩稅法，改按現居地與資產田畝核稅，以穩定財政。
**Story beat (zh-CN):** 安史之乱后户籍散失，租庸调难以维持。公元 780 年，宰相杨炎推行两税法，改按现居地与资产田亩核税，以稳定财政。
**Story beat (en):** With old registers shattered after the rebellion, Chancellor Yang Yan launched the Twice-Yearly Tax in 780 CE, assessing residence and assets instead of head counts.

**Characters and references**

- 楊炎 — `yang-yan.jpg` — sharp analytical face, teal-slate and muted crimson Tang robe, blank account roll.

**Dialogue / overlay cue:** Narration only. Account rolls and plaques completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Yang Yan presenting blank fiscal scrolls inside overcast treasury corridor.
- **Right:** clerks neatly tallying grain sacks and plain bolts of cloth.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 夏秋兩季徵收 / Summer and autumn collection

**File:** `public/images/comics/late-tang-taxes-factions/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 兩稅法將繁雜賦役合併，分夏、秋兩季徵收，令各地商旅與定居者皆按實有資產納稅，成為後世稅制重要轉折。
**Story beat (zh-CN):** 两税法将繁杂赋役合并，分夏、秋两季征收，令各地商旅与定居者皆按实有资产纳税，成为后世税制重要转折。
**Story beat (en):** Collected each summer and autumn, the simplified tax folded assorted dues together and marked a lasting shift in Chinese fiscal history.

**Characters and references**

- 楊炎 — `yang-yan.jpg` — calm distant oversight from courtyard porch.
- Supporting: unnamed farmers and merchants presenting plain woven cloth bolts and sacks under soft sunlight.

**Dialogue / overlay cue:** Narration only. Zero writing or coin text.

**Scene and staging (left / centre / right)**

- **Left:** golden autumn grain baskets beside village tax pavilion.
- **Right:** calm Tang clerks tying unlabelled tax bundles.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 805 年永貞革新受挫 / Yongzhen reforms fail, 805

**File:** `public/images/comics/late-tang-taxes-factions/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 805 年，王叔文等試圖整頓朝政、收回禁軍兵權，卻遭握有實權的宦官聯手反擊，改革者迅速遭貶，顯出宦官勢力根深蒂固。
**Story beat (zh-CN):** 公元 805 年，王叔文等试图整顿朝政、收回禁军兵权，却遭握有实权的宦官联手反击，改革者迅速遭贬，显出宦官势力根深蒂固。
**Story beat (en):** In 805 CE Wang Shuwen and allies moved to recover palace-army command, but entrenched eunuchs thwarted them quickly and drove the reformers into exile.

**Characters and references**

- 王叔文 — `wang-shuwen.jpg` — tense urgent reformer in ochre-brown and indigo Tang robe (**NO Yang Yan — died 781**).
- Supporting: unnamed clean-shaven Tang eunuch silhouettes closing dark wooden palace gates.

**Dialogue / overlay cue:** Narration only. Rainy courtyard tension; zero violence.

**Scene and staging (left / centre / right)**

- **Left:** Wang Shuwen standing firmly in courtyard rain holding blank decree.
- **Right:** dark palace archway blocked calmly by silent eunuch attendants.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 牛李黨爭延續 / Niu–Li factional struggles

**File:** `public/images/comics/late-tang-taxes-factions/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 約公元 820 年起，朝中不同科舉與門第派別輪流得勢、互相排斥，令各項重要政策難以持續推行。
**Story beat (zh-CN):** 约公元 820 年起，朝中不同科举与门第派别轮流得势、互相排斥，令各项重要政策难以持续推行。
**Story beat (en):** From c. 820 CE rival court factions alternated in office and blocked each other’s proposals, stalling sustained reform across late Tang.

**Characters and references**

- 唐文宗 — `tang-wenzong.jpg` — refined weary young emperor looking tiredly down hall steps (**NO Wang Shuwen — died 806**).
- Supporting: unnamed divided court rows in contrasting muted crimson and slate robes facing away from each other.

**Dialogue / overlay cue:** Narration only. Zero shouting bubbles or text.

**Scene and staging (left / centre / right)**

- **Centre:** young Emperor Wenzong seated quietly between divided lines.
- **Left / right:** two distinct silent blocs of officials turning aside.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 835 年甘露之變 / Sweet Dew Incident, 835

**File:** `public/images/comics/late-tang-taxes-factions/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 835 年，唐文宗與部分朝臣圖謀削弱宦官卻告敗露，禁軍大肆殺害多名大臣。此後晚唐皇帝更難擺脫宦官控制。
**Story beat (zh-CN):** 公元 835 年，唐文宗与部分朝臣图谋削弱宦官却告败露，禁军大肆杀害多名大臣。此后晚唐皇帝更难摆脱宦官控制。
**Story beat (en):** In 835 CE an attempt by Emperor Wenzong and ministers to curb eunuch power collapsed, leaving palace guards dominant and tightening eunuch control over the throne.

**Characters and references**

- 唐文宗 — `tang-wenzong.jpg` — solemn pale shadowed silhouette behind dim palace curtains.
- Supporting: unnamed lantern-lit palace guards patrolling silent mist-drenched courtyard (**classroom-safe: zero killings, zero blood**).

**Dialogue / overlay cue:** Narration only. Moody midnight indigo and pale lantern glow.

**Scene and staging (left / centre / right)**

- **Left:** solitary young emperor framed by tall shuttered lattice window.
- **Right:** silent armed silhouettes crossing quiet misty stone courtyard.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
