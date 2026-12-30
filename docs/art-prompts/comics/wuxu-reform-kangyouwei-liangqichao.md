# Comic panel spec — `wuxu-reform-kangyouwei-liangqichao`

戊戌維新與報刊啟蒙：康有為與梁啟超（1896–1898 年） / The Hundred Days’ Reform and the Press: Kang Youwei and Liang Qichao (1896–1898)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s2-portraits-spec.md`](../portraits/s2-portraits-spec.md).

## Prerequisite

All canonical S2 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/kang-youwei.jpg` — Senior 1898 reform leader (40s), scholarly rounded-oval face, round wire-rimmed spectacles, neat short dark moustache and beard, understated dark silk skullcap with queue tucked back, muted slate-and-brown *changshan* and short *magua* vest.
- `public/images/figures/liang-qichao.jpg` — Young reformist thinker & journalist (mid-20s), bright earnest slightly rounded youthful face, clean-shaven, short cropped dark hair, pale ochre-grey and slate-blue traditional *changshan* robe.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `kang-youwei` | 康有為 / Kang Youwei | `public/images/figures/kang-youwei.jpg` | 1898 年戊戌維新領袖，上書主張變法圖強 |
| `liang-qichao` | 梁啟超 / Liang Qichao | `public/images/figures/liang-qichao.jpg` | 主持《時務報》筆政，政變後流亡日本續辦報刊 |

Every figure ID above exists in `src/data/s2/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/wuxu-reform-kangyouwei-liangqichao/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/wuxu-reform-kangyouwei-liangqichao/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/wuxu-reform-kangyouwei-liangqichao/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/wuxu-reform-kangyouwei-liangqichao/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/wuxu-reform-kangyouwei-liangqichao/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/wuxu-reform-kangyouwei-liangqichao/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s2/comics.json` is wired later, store site-relative paths `images/comics/wuxu-reform-kangyouwei-liangqichao/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1–S3 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, scrolls, books, globes, newspapers, ships, monuments, signs, and plaques stay **completely blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, merchants, sailors) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
- Classroom-safe: **no graphic blood, gore, shootings, or executions**. Battle scenes may show dust, smoke, torn cloth, and tense stances.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.

These S2 strips are not yet wired in `src/data/s2/comics.json`. The zone notes below are drafting guides for generation, not locked overlay coordinates.

## Historical grounding

Grounded in `late-qing-reforms` / `hundred-days`, timeline `current-affairs`, `wuxu-1898`, `september-coup`, and the referenced figure profiles in `src/data/s2/figures.json`. In 1896 Liang Qichao edited Shiwubao in Shanghai, using newspapers to spread reform ideas. In June 1898, backed by the Guangxu Emperor, Kang Youwei and reformers pushed the Hundred Days' Reform through rapid decrees on education, commerce, and administration, though implementation met wide bureaucratic hesitation and opposition. On 21 September 1898 Empress Dowager Cixi intervened in a palace coup (mention in narration only — do NOT add an uncatalogued figureId!), halting the reforms as Kang and Liang fled abroad. In exile in Japan, Liang continued writing about institutions and civic duty. Classroom-safe — ZERO execution scenes, ZERO newspaper mastheads or readable text.

## GitHub handoff

Generate this strip on wave branch `art/s2-wave2-comics`, or on per-comic branch `art/comic-wuxu-reform-kangyouwei-liangqichao` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s2-wave2-prompts-log.md`.

---

## Panel 1 — 上海《時務報》倡議變法 / Advocating reform in Shiwubao

**File:** `public/images/comics/wuxu-reform-kangyouwei-liangqichao/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1896 年，年輕的梁啟超在上海主持《時務報》筆政，利用報刊向士人與市民討論變法圖強的需要。
**Story beat (zh-CN):** 公元 1896 年，年轻的梁启超在上海主持《时务报》笔政，利用报刊向士人与市民讨论变法图强的需要。
**Story beat (en):** In 1896 young writer Liang Qichao led editorial work at *Shiwubao* in Shanghai, using the press to argue for institutional reform.

**Characters and references**

- 梁啟超 — `liang-qichao.jpg` — youthful mid-20s clean-shaven face, short cropped hair, pale ochre-grey and slate-blue *changshan*, holding folded blank broadsheet.
- Supporting: unnamed print-shop workers stacking plain blank folded paper beside a vintage wooden desk.

**Dialogue / overlay cue:** Narration only. Newspaper pages stay completely blank (zero masthead or print).

**Scene and staging (left / centre / right)**

- **Left:** Liang Qichao seated eagerly by a bright Shanghai study window.
- **Centre / right:** stacks of plain newsprint and reading citizens in soft indoor light.
- Fresh pale ochre, slate-blue, and warm window daylight.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 2 — 康有為上書主張維新 / Kang Youwei submits memorials

**File:** `public/images/comics/wuxu-reform-kangyouwei-liangqichao/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1898 年，維新派領袖康有為屢次上書，主張學習西方制度推行變法，希望推動君主立憲式的改革。
**Story beat (zh-CN):** 公元 1898 年，维新派领袖康有为屡次上书，主张学习西方制度推行变法，希望推动君主立宪式的改革。
**Story beat (en):** In 1898 senior reformer Kang Youwei submitted memorials urging institutional and constitutional-style change to strengthen the empire.

**Characters and references**

- 康有為 — `kang-youwei.jpg` — 40s face, round wire-rimmed spectacles, neat short dark moustache and beard, dark silk skullcap, slate-and-brown *changshan* and *magua* vest.
- Supporting: unnamed Beijing courtyard attendants carrying blank memorial folders.

**Dialogue / overlay cue:** Narration only. Memorial sheets stay completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Kang Youwei holding a folded blank memorial sheet in a cool Beijing courtyard.
- **Centre / right:** traditional grey-tiled eaves leading toward misty distant palace gates.
- Slate, brown, and parchment dusk light.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 百日維新詔令與推行阻力 / Reform decrees meet resistance

**File:** `public/images/comics/wuxu-reform-kangyouwei-liangqichao/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1898 年 6 月戊戌維新展開，光緒帝連頒多道新政詔令；然而不少守舊官員觀望拖延，一道詔令難以迅速推行至全國。
**Story beat (zh-CN):** 公元 1898 年 6 月戊戌维新展开，光绪帝连颁多道新政诏令；然而不少守旧官员观望拖延，一道诏令难以迅速推行至全国。
**Story beat (en):** Starting in June 1898, decrees poured out on schools, exams, and commerce. Yet conservative resistance and hesitation among provincial officials left orders stalled across much of the country.

**Characters and references**

- 康有為 — `kang-youwei.jpg` — spectacles, bearded 40s, slate-brown.
- 梁啟超 — `liang-qichao.jpg` — clean-shaven 20s, pale ochre-grey.
- Supporting: unnamed older Qing officials in dark caps standing arms-folded or hesitating beside stacked blank edicts.

**Dialogue / overlay cue:** Narration only. Decrees stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Kang Youwei and younger Liang Qichao conferring intently over plain scrolls.
- **Right:** distant silent group of skeptical officials in shadowed courtyard corridors.
- Unmistakable age/glasses/beard distinction between Kang and Liang.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left (Kang and Liang staggered safely or Kang left, Liang centre-left).

---

## Panel 4 — 戊戌政變 / The September coup

**File:** `public/images/comics/wuxu-reform-kangyouwei-liangqichao/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1898 年 9 月 21 日，慈禧太后重新掌權並發動政變，維新措施中止，康有為與梁啟超被迫倉促出走海外。
**Story beat (zh-CN):** 公元 1898 年 9 月 21 日，慈禧太后重新掌权并发动政变，维新措施中止，康有为与梁启超被迫仓促出走海外。
**Story beat (en):** On 21 September 1898 conservative court forces under Empress Dowager Cixi intervened, halting the reforms and forcing Kang Youwei and Liang Qichao to flee abroad.

**Characters and references**

- 康有為 — `kang-youwei.jpg` — hurried dusk departure along darkened lane.
- 梁啟超 — `liang-qichao.jpg` — glancing back anxiously near a shadowed harbour gangway.
- Do NOT depict Cixi or any execution scenes.

**Dialogue / overlay cue:** Narration only. Classroom-safe urgent departure; zero blood or executions.

**Scene and staging (left / centre / right)**

- **Left:** Kang Youwei hastening toward a waiting coastal boat.
- **Right:** Liang Qichao stepping briskly behind into cool evening mist beside shuttered walls.
- Tense slate-blue twilight and deep shadows.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 5 — 流亡海外與輿論延續 / Continuing debate in exile

**File:** `public/images/comics/wuxu-reform-kangyouwei-liangqichao/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 政變後梁啟超流亡日本，仍透過報刊討論國家制度與國民責任。溫和維新受挫後，愈來愈多人對清廷失去信心。
**Story beat (zh-CN):** 政变后梁启超流亡日本，仍透过报刊讨论国家制度与国民责任。温和维新受挫后，愈来愈多人对清廷失去信心。
**Story beat (en):** From exile in Japan, Liang Qichao continued publishing journals on institutions and civic responsibility. As peaceful reform stalled, disappointment with the Qing court grew.

**Characters and references**

- 梁啟超 — `liang-qichao.jpg` — calm determined young writer at a quiet wooden desk by a sliding window.
- Supporting: blank stacked journals and misty distant ocean horizon.

**Dialogue / overlay cue:** Narration only. Pages stay completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Liang Qichao dipping a brush beside a blank folded journal.
- **Centre / right:** airy study window opening onto quiet coastal dawn mist.
- Soft hopeful parchment and cool sea-blue wash.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.
