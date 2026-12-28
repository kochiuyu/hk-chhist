# Comic panel spec — `xuanzang-journey-west`

玄奘西行天竺取經（約629年出發，645年返回長安） / Xuanzang’s Journey West to India (departed c. 629; returned to Chang’an in 645)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-portraits-spec.md`](../portraits/s1-portraits-spec.md).

## Prerequisite

Use the canonical portraits already on `main` in `public/images/figures/<id>.jpg` as visual character references so every named figure looks identical to their Figures page portrait. Wave 1 portraits for this strip are already merged; do not wait for Wave 2.

Required references for this strip:

- `public/images/figures/xuanzang.jpg` — Tang monk, shaved head, saffron-rust kasaya over grey, wooden sutra pack. Distinct from later Tanyao.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `xuanzang` | 玄奘 / Xuanzang | `public/images/figures/xuanzang.jpg` | 西行求法並回國譯經 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/xuanzang-journey-west/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/xuanzang-journey-west/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/xuanzang-journey-west/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/xuanzang-journey-west/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/xuanzang-journey-west/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/xuanzang-journey-west/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/xuanzang-journey-west/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `tang-open-society` / `xuanzang` and the Xuanzang profile. Timeline: journey begins about 629; return to Chang’an in 645; Great Tang Records completed 646. He left because Chinese translations disagreed, travelled through the Western Regions, studied at Nalanda under Shilabhadra, and later translated in Chang’an. Bianji compiled his oral account. Shilabhadra and Bianji have no figure IDs; keep them unnamed extras. Do not invent sutra titles on the image.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave1-comics`, or on per-comic branch `art/comic-xuanzang-journey-west` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave1-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 譯本不一 / Translations disagree

**File:** `public/images/comics/xuanzang-journey-west/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 玄奘研讀漢譯佛經，發現譯法不一，決意西行尋求原文。
**Story beat (zh-CN):** 玄奘研读汉译佛经，发现译法不一，决意西行寻求原文。
**Story beat (en):** Xuanzang finds Chinese translations inconsistent and decides to seek original texts in the west.

**Characters and references**

- 玄奘 — `xuanzang.jpg` — in a Chang’an monastery, comparing blank scrolls.
- Supporting: other monks, varied faces; none copy Xuanzang.

**Dialogue / overlay cue:** Narration only. Scrolls stay blank.

**Scene and staging (left / centre / right)**

- **Left / centre:** Xuanzang with blank scrolls.
- **Right:** a closed travel pack.
- Monastery hall.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 2 — 出關西行 / Leaving Chang’an

**File:** `public/images/comics/xuanzang-journey-west/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 貞觀初年，玄奘離開長安，出玉門關，經西域西行。
**Story beat (zh-CN):** 贞观初年，玄奘离开长安，出玉门关，经西域西行。
**Story beat (en):** Early in Zhenguan, Xuanzang leaves Chang’an, passes the Jade Gate, and travels through the Western Regions.

**Characters and references**

- 玄奘 — `xuanzang.jpg` — travel kasaya and sutra pack.
- Supporting: desert guides or gate guards, varied faces.

**Dialogue / overlay cue:** Narration only. Gate plaques stay blank.

**Scene and staging (left / centre / right)**

- **Left / centre:** Xuanzang walking west from a blank-plaque gate.
- **Right:** desert and distant ranges.
- Open sky.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 3 — 雪山與綠洲 / Mountains and oases

**File:** `public/images/comics/xuanzang-journey-west/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 沿路綠洲寺院供應糧食和牲畜，也可寫信介紹他前往下一站。
**Story beat (zh-CN):** 沿路绿洲寺院供应粮食和牲畜，也可写信介绍他前往下一站。
**Story beat (en):** Oasis monasteries supply food and animals and can send letters of introduction to the next stop.

**Characters and references**

- 玄奘 — `xuanzang.jpg`.
- Supporting: oasis monks and hosts, varied faces and dress.

**Dialogue / overlay cue:** Narration only. Letters stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Xuanzang receiving a blank letter and a horse.
- **Right:** snow mountains.
- Oasis poplars.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 4 — 那爛陀求學 / Study at Nalanda

**File:** `public/images/comics/xuanzang-journey-west/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 玄奘在那爛陀寺等地向當地僧人學習。
**Story beat (zh-CN):** 玄奘在那烂陀寺等地向当地僧人学习。
**Story beat (en):** Xuanzang studies with local monks at Nalanda and other centres.

**Characters and references**

- 玄奘 — `xuanzang.jpg` — older from travel, same face.
- Supporting: Indian monks as unnamed extras, distinct robes and faces; the teacher has no figure ID.

**Dialogue / overlay cue:** Narration only. Palm-leaf texts stay blank of readable script.

**Scene and staging (left / centre / right)**

- **Left / centre:** Xuanzang listening.
- **Right:** Nalanda courtyard and unnamed teachers.
- Warm Indian light.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 5 — 歸長安譯經 / Return and translation

**File:** `public/images/comics/xuanzang-journey-west/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 645年玄奘帶佛經回到長安，主持譯場。口述見聞後來整理成《大唐西域記》，並區分親歷與傳聞。
**Story beat (zh-CN):** 645年玄奘带佛经回到长安，主持译场。口述见闻后来整理成《大唐西域记》，并区分亲历与传闻。
**Story beat (en):** In 645 Xuanzang returns to Chang’an with texts and leads translation work. His oral account becomes the Great Tang Records, which separates visits from hearsay.

**Characters and references**

- 玄奘 — `xuanzang.jpg`.
- Supporting: translator-monks, scribes, varied faces. Bianji has no figure ID.

**Dialogue / overlay cue:** Narration only. Manuscripts stay blank.

**Scene and staging (left / centre / right)**

- **Left / centre:** Xuanzang in the translation hall.
- **Right:** scribes with blank sheets and packed sutras.
- Chang’an monastery.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.
