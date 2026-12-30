# Comic panel spec — `five-dynasties-zhuwen-shijingtang`

朱溫代唐與石敬瑭建後晉（907–936 年） / Zhu Wen Replaces Tang and Shi Jingtang Founds Later Jin (907–936)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s2-wave3-portraits-spec.md`](../portraits/s2-wave3-portraits-spec.md).

## Prerequisite

Requires new S2 Wave 3 portraits from [`s2-wave3-portraits-spec.md`](../portraits/s2-wave3-portraits-spec.md) saved at `public/images/figures/<id>.jpg` before generating panels. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/zhu-wen.jpg` — 朱溫（後梁太祖） — Hardened Five Dynasties warlord-emperor (50s), broad grim face, dark bronze-and-crimson lamellar armour under dark-ochre cloak.
- `public/images/figures/shi-jingtang.jpg` — 石敬瑭 — Wary Shatuo frontier ruler (40s–50s), northern fur-trimmed riding cap, slate-brown-and-bronze brigandine armour over wool collar.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `zhu-wen` | 朱溫（後梁太祖） / Zhu Wen | `public/images/figures/zhu-wen.jpg` | 907 年取代唐朝建後梁，開五代更替之局（912 年去世） |
| `shi-jingtang` | 石敬瑭 / Shi Jingtang | `public/images/figures/shi-jingtang.jpg` | 936 年借契丹兵建後晉，並割讓燕雲十六州 |

Existing IDs are in `src/data/s2/figures.json`; new IDs (`zhu-wen`, `shi-jingtang`) are defined in [`s2-wave3-portraits-spec.md`](../portraits/s2-wave3-portraits-spec.md) and should be wired into `src/data/s2/figures.json` alongside their portraits. Do not invent extra uncatalogued IDs.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/five-dynasties-zhuwen-shijingtang/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/five-dynasties-zhuwen-shijingtang/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/five-dynasties-zhuwen-shijingtang/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/five-dynasties-zhuwen-shijingtang/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/five-dynasties-zhuwen-shijingtang/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/five-dynasties-zhuwen-shijingtang/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s2/comics.json` is wired later, store site-relative paths `images/comics/five-dynasties-zhuwen-shijingtang/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `five-dynasties-song-unification` / `five-ten`, timeline `later-liang-907`, `five-ten-936`, and the S2 Wave 3 portrait spec. In 907 warlord Zhu Wen ended the Tang dynasty and founded Later Liang, opening the Five Dynasties turnover in northern China (Zhu Wen died in 912). In 936 Shatuo general Shi Jingtang borrowed Khitan military backing to found Later Jin and ceded the strategic Sixteen Prefectures of Yan–Yun, weakening later northern defences. Do NOT show Zhu Wen alive in 936 panels (P3–P5). Keep all banners and maps blank.

## GitHub handoff

Generate this strip on wave branch `art/s2-wave3-comics`, or on per-comic branch `art/comic-five-dynasties-zhuwen-shijingtang` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s2-wave3-prompts-log.md`.

---

## Panel 1 — 唐末藩鎮坐大 / Late-Tang warlords rise

**File:** `public/images/comics/five-dynasties-zhuwen-shijingtang/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 唐朝末年，藩鎮割據加劇，朝廷號令難行。原為黃巢部將後歸唐的節度使朱溫掌握中原重兵，逐漸主導北方政局。
**Story beat (zh-CN):** 唐朝末年，藩镇割据加剧，朝廷号令难行。原为黄巢部将后归唐的节度使朱温掌握中原重兵，逐渐主导北方政局。
**Story beat (en):** In the final years of Tang, regional military governors defied court orders. Zhu Wen—once a rebel officer who later joined Tang—gathered strong armies across central China.

**Characters and references**

- 朱溫（後梁太祖） — `zhu-wen.jpg` — broad grim face, bronze-and-crimson armour under dark-ochre cloak.
- Supporting: unnamed late-Tang regional soldiers holding blank banners.

**Dialogue / overlay cue:** Narration only. Banners completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Zhu Wen surveying dusty plains from a Bianzhou stone wall.
- **Centre / right:** disciplined cavalry ranks beneath smoky dusk clouds.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 朱溫代唐建後梁 / Zhu Wen founds Later Liang

**File:** `public/images/comics/five-dynasties-zhuwen-shijingtang/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 907 年，朱溫逼迫唐哀帝禪位，建立後梁，唐朝正式滅亡。此後五十多年，中原先後經歷五個短命政權更替，南方則出現十國分立。
**Story beat (zh-CN):** 公元 907 年，朱温逼迫唐哀帝禅位，建立后梁，唐朝正式灭亡。此后五十多年，中原先后经历五个短命政权更替，南方则出现十国分立。
**Story beat (en):** In 907 Zhu Wen forced the last Tang emperor to abdicate and founded Later Liang, ending Tang rule. Over the next half-century five short-lived dynasties cycled through the north while ten states arose in the south.

**Characters and references**

- 朱溫（後梁太祖） — `zhu-wen.jpg` — standing sternly before timber palace columns.
- Supporting: unnamed courtiers bowing silently in cool hall shadows.

**Dialogue / overlay cue:** Narration only. Classroom-safe — zero blood or violence. Edicts stay blank.

**Scene and staging (left / centre / right)**

- **Centre / left:** Zhu Wen standing atop low stone steps holding a blank scroll.
- **Right:** solemn officials beneath dim dawn eaves.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 河東將領石敬瑭起意 / Shi Jingtang at Taiyuan

**File:** `public/images/comics/five-dynasties-zhuwen-shijingtang/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 朱溫逝世二十多年後，公元 936 年後唐河東節度使石敬瑭駐守太原，與後唐朝廷矛盾日深，遂尋求北方契丹勢力支援。
**Story beat (zh-CN):** 朱温逝世二十多年后，公元 936 年后唐河东节度使石敬瑭驻守太原，与后唐朝廷矛盾日深，遂寻求北方契丹势力支援。
**Story beat (en):** More than two decades after Zhu Wen’s death, in 936 Later Tang governor Shi Jingtang clashed with his court from Taiyuan and sought military help from the Khitan Liao to the north.

**Characters and references**

- 石敬瑭 — `shi-jingtang.jpg` — fur-trimmed riding cap, slate-brown brigandine over wool collar.
- Supporting: unnamed messenger riders departing north through mountain mist (do NOT show Zhu Wen).

**Dialogue / overlay cue:** Narration only. Dispatches and maps completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Shi Jingtang gazing northward over rugged Taiyuan highland passes.
- **Centre / right:** lone rider slipping along a winding pass road.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 借契丹兵與割燕雲 / Khitan aid and Yan–Yun ceded

**File:** `public/images/comics/five-dynasties-zhuwen-shijingtang/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 石敬瑭獲契丹出兵協助建立後晉，同時割讓戰略要地燕雲十六州。此地原為中原北部屏障，割讓後南方政權長期面臨北方騎兵威脅。
**Story beat (zh-CN):** 石敬瑭获契丹出兵协助建立后晋，同时割让战略要地燕云十六州。此地原为中原北部屏障，割让后南方政权长期面临北方骑兵威胁。
**Story beat (en):** With Khitan backing, Shi Jingtang founded Later Jin and ceded the strategic Sixteen Prefectures of Yan–Yun—removing the natural mountain barrier guarding central China’s northern plain.

**Characters and references**

- 石敬瑭 — `shi-jingtang.jpg` — presenting a blank folded map bundle.
- Supporting: unnamed northern Khitan horsemen silhouettes along distant ridge walls.

**Dialogue / overlay cue:** Narration only. Map scrolls and boundary markers stay completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Shi Jingtang handing blank rolled maps to an unnamed Khitan envoy.
- **Centre / right:** sweeping northern mountain pass towers fading into cold sky.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 五代動盪留待後周與宋 / Turmoil awaiting Later Zhou and Song

**File:** `public/images/comics/five-dynasties-zhuwen-shijingtang/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 五代頻繁兵變與外援干政令北方民生受損，燕雲失守更成為後世北宋長期面對的邊防難題。
**Story beat (zh-CN):** 五代频繁兵变与外援干政令北方民生受损，燕云失守更成为后世北宋长期面对的边防难题。
**Story beat (en):** Frequent coups and outside intervention strained northern communities throughout the Five Dynasties, and the loss of Yan–Yun remained a lasting strategic challenge for Northern Song.

**Characters and references**

- 朱溫（後梁太祖） — `zhu-wen.jpg` — left, faded historical dusk memory.
- 石敬瑭 — `shi-jingtang.jpg` — right, cold northern pass mist.
- Borderless retrospective split — they ruled decades apart and never met in this scene.

**Dialogue / overlay cue:** Narration only. Zero writing or border dividing frames.

**Scene and staging (left / centre / right)**

- **Left:** Zhu Wen silhouetted before dark Liang city walls.
- **Right:** Shi Jingtang before sweeping slate-grey Yan–Yun mountain ridges.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
