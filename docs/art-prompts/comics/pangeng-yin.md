# Comic panel spec — `pangeng-yin`

盤庚遷殷（相傳約公元前 1300 年） / Pan Geng’s Move to Yin (traditional date c. 1300 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 2 portraits are specified in [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md) and must be generated on `art/s1-wave2-portraits` before this comic is drawn. If a Wave 1 portrait is also required, reuse the file already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/pan-geng.jpg` — mature Shang king, long oval face, short beard with grey strands, simpler Shang headdress than Wu Ding, ochre-ink robe. Distinct from Wu Ding.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `pan-geng` | 盤庚 / Pan Geng | `public/images/figures/pan-geng.jpg` | 傳世文獻記述曾遷都的商王 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/pangeng-yin/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/pangeng-yin/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/pangeng-yin/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/pangeng-yin/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/pangeng-yin/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/pangeng-yin/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/pangeng-yin/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `origin-of-chinese-ethnicities` and the Pan Geng profile. Traditional timeline: Pan Geng’s move to Yin c. 1300 BCE. The Book of Documents chapters show a king urging people to move; repeated appeals suggest resistance. Relocation meant moving goods and rebuilding homes, and powerful families had to cooperate. Huanbei walls cannot by themselves identify which king commissioned them. Yinxu later preserves late Shang palaces, tombs, and workshops. Do not invent a speech quotation.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave2-comics`, or on per-comic branch `art/comic-pangeng-yin` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave2-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 屢遷之後 / After earlier moves

**File:** `public/images/comics/pangeng-yin/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 傳世文獻記述商王多次遷都。盤庚面對是否再遷的抉擇。
**Story beat (zh-CN):** 传世文献记述商王多次迁都。盘庚面对是否再迁的抉择。
**Story beat (en):** Later texts describe repeated Shang capital moves. Pan Geng faces another decision to relocate.

**Characters and references**

- 盤庚 — `pan-geng.jpg`.
- Supporting: Shang nobles and elders, varied faces; none copy Pan Geng or Wu Ding.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** Pan Geng in a rammed-earth hall.
- **Right:** nobles listening, some uneasy.
- Bronze vessels, blank of writing.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 2 — 勸說遷徙 / Urging the move

**File:** `public/images/comics/pangeng-yin/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 《尚書》〈盤庚〉保存以王的口吻勸眾人遷徙的言辭。反覆勸說透露有人不願遷徙。
**Story beat (zh-CN):** 《尚书》〈盘庚〉保存以王的口吻劝众人迁徙的言辞。反复劝说透露有人不愿迁徙。
**Story beat (en):** The Pan Geng chapters preserve royal appeals to move. Repeated urging suggests resistance.

**Characters and references**

- 盤庚 — `pan-geng.jpg` — addressing families.
- Supporting: reluctant nobles and ordinary households, varied ages.

**Dialogue / overlay cue:** Narration only. Do not write the Documents text on any object.

**Scene and staging (left / centre / right)**

- **Left:** Pan Geng speaking.
- **Right:** families with packed goods, unwilling faces.
- Open courtyard.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 3 — 搬運家產 / Moving homes and stores

**File:** `public/images/comics/pangeng-yin/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 遷都意味搬走家產、重建住處。王也要說服有權勢的家族合作。
**Story beat (zh-CN):** 迁都意味搬走家产、重建住处。王也要说服有权势的家族合作。
**Story beat (en):** Moving the capital meant carrying goods and rebuilding houses. Powerful families had to cooperate.

**Characters and references**

- 盤庚 — `pan-geng.jpg` — among the moving column.
- Supporting: porters, ox-carts, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** carts and bundles crossing toward a river.
- **Left:** Pan Geng.
- No labelled maps.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 4 — 渡河營建 / Crossing and building

**File:** `public/images/comics/pangeng-yin/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 相傳盤庚遷殷。新邑要重新築室、安置居民。
**Story beat (zh-CN):** 相传盘庚迁殷。新邑要重新筑室、安置居民。
**Story beat (en):** Tradition says Pan Geng moved to Yin. The new centre had to be built and people resettled.

**Characters and references**

- 盤庚 — `pan-geng.jpg`.
- Supporting: builders ramming earth, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Pan Geng watching rammed-earth foundations.
- **Right:** the Huan River valley.
- Do not label the site with modern museum text.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 5 — 殷墟證據 / Later evidence at Yinxu

**File:** `public/images/comics/pangeng-yin/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 今天安陽殷墟保存晚商宮殿、王陵和作坊。洹北商城早於殷墟繁盛期；單憑城牆還不能判定是哪位商王主持興建。
**Story beat (zh-CN):** 今天安阳殷墟保存晚商宫殿、王陵和作坊。洹北商城早于殷墟繁盛期；单凭城墙还不能判定是哪位商王主持兴建。
**Story beat (en):** Yinxu at Anyang preserves late Shang palaces, tombs, and workshops. Huanbei predates Yinxu’s height; walls alone cannot name the king who ordered them.

**Characters and references**

- No living named figure required. If 盤庚 appears, match `pan-geng.jpg` and keep him secondary to the remains.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** rammed-earth palace bases, bronze workshop debris, river haze.
- **Left / right:** quiet earth margins.
- No modern captions.

**Overlay safe zones**

- Narration: top strip.
- No speech bubble required.
- Bottom caption strip quiet.
