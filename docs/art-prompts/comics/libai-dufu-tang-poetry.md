# Comic panel spec — `libai-dufu-tang-poetry`

李白與杜甫：盛唐氣象與安史詩史（701–770 年） / Li Bai and Du Fu: High Tang Culture and the Poetry of Rebellion (701–770)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave4-portraits-spec.md`](../portraits/s1-wave4-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 4 portraits are specified in [`s1-wave4-portraits-spec.md`](../portraits/s1-wave4-portraits-spec.md) and must be generated on `art/s1-wave4-portraits` before this comic is drawn. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/li-bai.jpg` — High Tang poet, lively open face, light beard, soft scholar cap, pale robes. Distinct from Du Fu.
- `public/images/figures/du-fu.jpg` — rebellion-era poet, thinner careworn face, greyer beard, worn cap, ash-brown robes. Distinct from Li Bai.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `li-bai` | 李白 / Li Bai | `public/images/figures/li-bai.jpg` | 盛唐詩人，後世稱為詩仙 |
| `du-fu` | 杜甫 / Du Fu | `public/images/figures/du-fu.jpg` | 經歷安史之亂，後世稱為詩聖 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/libai-dufu-tang-poetry/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/libai-dufu-tang-poetry/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/libai-dufu-tang-poetry/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/libai-dufu-tang-poetry/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/libai-dufu-tang-poetry/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/libai-dufu-tang-poetry/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/libai-dufu-tang-poetry/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `tang-founding-prosperity` / `wu-kaiyuan`, `an-lushan-tang-decline` / `rebellion`, and both profiles. Li Bai (701–762) lived through Kaiyuan and Tianbao and into the rebellion; later readers called him the Immortal of Poetry. Du Fu (712–770) lived through the An Lushan years. The S1 notes already cite his Chang’an line that a letter from home was worth ten thousand in gold. Poems show feeling and observation; battle dates still need chronicles. Do not paint readable poem text on paper. There is no matching timeline event on `main`.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave4-comics`, or on per-comic branch `art/comic-libai-dufu-tang-poetry` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave4-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 盛唐長安 / High Tang Chang’an

**File:** `public/images/comics/libai-dufu-tang-poetry/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 開元、天寶年間，長安城市生活繁盛。李白在這段時期寫詩，後世稱為詩仙。
**Story beat (zh-CN):** 开元、天宝年间，长安城市生活繁盛。李白在这段时期写诗，后世称为诗仙。
**Story beat (en):** In the Kaiyuan and Tianbao years Chang’an city life flourished. Li Bai wrote in this High Tang world. Later readers called him the Immortal of Poetry.

**Characters and references**

- 李白 — `li-bai.jpg`.
- Supporting: unnamed city travellers and wine-shop figures, varied faces.

**Dialogue / overlay cue:** Narration only. No poem text on paper or shop signs.

**Scene and staging (left / centre / right)**

- **Left:** Li Bai.
- **Centre / right:** Chang’an street and market haze.
- Bright High Tang palette.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 2 — 山水與行旅 / Landscape and travel

**File:** `public/images/comics/libai-dufu-tang-poetry/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 李白的詩想像奔放，常寫山水、行旅和個人懷抱。只讀豪放詩句，仍不能完整看到盛唐社會。
**Story beat (zh-CN):** 李白的诗想象奔放，常写山水、行旅和个人怀抱。只读豪放诗句，仍不能完整看到盛唐社会。
**Story beat (en):** Li Bai’s poems are known for bold imagination, landscape, travel and personal feeling. Those lines alone cannot give a full picture of High Tang society.

**Characters and references**

- 李白 — `li-bai.jpg` — travelling among mountains or a river.
- Supporting: unnamed boatmen or innkeepers.

**Dialogue / overlay cue:** Narration only. Scrolls stay blank.

**Scene and staging (left / centre / right)**

- **Left:** Li Bai.
- **Centre / right:** mountains, river, open sky.
- Keep him lively and distinct from Du Fu.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 3 — 安史兵起 / Rebellion begins

**File:** `public/images/comics/libai-dufu-tang-poetry/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 755 年安史之亂爆發。北方戰事打斷道路和家書，盛唐城市生活不再安穩。
**Story beat (zh-CN):** 755 年安史之乱爆发。北方战事打断道路和家书，盛唐城市生活不再安稳。
**Story beat (en):** The An Lushan Rebellion began in 755. Northern war broke roads and family letters. High Tang city life was no longer secure.

**Characters and references**

- 杜甫 — `du-fu.jpg` — watching smoke on the road.
- Supporting: unnamed refugees, varied ages. No gore.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Du Fu.
- **Centre / right:** wartime road and distant smoke.
- Darker palette than Panel 1.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 4 — 長安家書 / A letter from home

**File:** `public/images/comics/libai-dufu-tang-poetry/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 杜甫在長安寫下「家書抵萬金」，讓我們看到戰爭怎樣打斷一家人的聯繫。詩句能保存感受，仍要與紀年對讀。
**Story beat (zh-CN):** 杜甫在长安写下「家书抵万金」，让我们看到战争怎样打断一家人的联系。诗句能保存感受，仍要与纪年对读。
**Story beat (en):** In Chang’an Du Fu wrote that a letter from home was worth ten thousand in gold. The line shows how war cut family ties. Feeling still needs dates and other records.

**Characters and references**

- 杜甫 — `du-fu.jpg` — receiving or hoping for a blank letter.
- Supporting: unnamed messenger or empty street.

**Dialogue / overlay cue:** Narration only. The letter stays blank of writing.

**Scene and staging (left / centre / right)**

- **Left:** Du Fu.
- **Centre / right:** wartime Chang’an lane.
- Quiet, careworn mood.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 5 — 詩仙與詩聖 / Two poets, two ages

**File:** `public/images/comics/libai-dufu-tang-poetry/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 後人稱李白為詩仙，稱杜甫為詩聖，並把杜甫的一些作品當作詩史來讀。兩人的詩都要與時代和其他記載一起看。
**Story beat (zh-CN):** 后人称李白为诗仙，称杜甫为诗圣，并把杜甫的一些作品当作诗史来读。两人的诗都要与时代和其他记载一起看。
**Story beat (en):** Later readers called Li Bai the Immortal of Poetry and Du Fu the Sage of Poetry, and read some of Du Fu’s work as poetic history. Both poets need their times and other records.

**Characters and references**

- 李白 — `li-bai.jpg`.
- 杜甫 — `du-fu.jpg`.
- Keep lively pale robes and careworn ash robes unmistakably different. They need not be shown as meeting.

**Dialogue / overlay cue:** Narration only. No poem text.

**Scene and staging (left / centre / right)**

- **Left:** Li Bai against a brighter High Tang sky.
- **Right:** Du Fu against a quieter wartime dusk.
- Split mood, one panel, no border frame.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.
