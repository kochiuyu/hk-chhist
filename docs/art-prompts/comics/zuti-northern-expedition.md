# Comic panel spec — `zuti-northern-expedition`

祖逖聞雞起舞與中流擊楫（東晉初年，約 313–321 年） / Zu Ti: Rising at Cockcrow and the Midstream Vow (early Eastern Jin, c. 313–321)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave4-portraits-spec.md`](../portraits/s1-wave4-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 4 portraits are specified in [`s1-wave4-portraits-spec.md`](../portraits/s1-wave4-portraits-spec.md) and must be generated on `art/s1-wave4-portraits` before this comic is drawn. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/zu-ti.jpg` — Eastern Jin commander, weathered determined face, short dark beard, Jin field cap, ash-brown-iron armour. Distinct from Emperor Yuan of Jin.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `zu-ti` | 祖逖 / Zu Ti | `public/images/figures/zu-ti.jpg` | 聞雞起舞，中流擊楫北伐，收復黃河以南部分地區 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed. 劉琨 has no figure ID; keep him unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/zuti-northern-expedition/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/zuti-northern-expedition/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/zuti-northern-expedition/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/zuti-northern-expedition/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/zuti-northern-expedition/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/zuti-northern-expedition/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/zuti-northern-expedition/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `wei-jin-division` / `jin-nanbeichao` and the Zu Ti profile. The north fell into disorder at the end of Western Jin, and many people moved south. Traditional accounts say Zu Ti rose at cockcrow to practise with an unnamed companion, later crossed the Yangzi, and struck the boat’s oar midstream to vow a northern campaign. He recovered some lands south of the Yellow River and died in 321. A local recovery did not mean the north was settled. Do not invent vow quotations. There is no matching timeline event on `main`; do not invent one in the artwork.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave4-comics`, or on per-comic branch `art/comic-zuti-northern-expedition` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave4-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 北方大亂 / Disorder in the north

**File:** `public/images/comics/zuti-northern-expedition/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 西晉末年北方大亂，許多人南渡。東晉在江南立足，仍有人希望收復北方。
**Story beat (zh-CN):** 西晋末年北方大乱，许多人南渡。东晋在江南立足，仍有人希望收复北方。
**Story beat (en):** The north fell into disorder at the end of Western Jin, and many people moved south. Eastern Jin stood in the south, yet some still hoped to recover the north.

**Characters and references**

- 祖逖 — `zu-ti.jpg` — among southbound travellers, still young-adult.
- Supporting: unnamed refugee families, varied ages.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Zu Ti.
- **Centre / right:** river crossing and southbound carts.
- No labelled map.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 2 — 聞雞起舞 / Rising at cockcrow

**File:** `public/images/comics/zuti-northern-expedition/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 傳世記載寫祖逖年輕時聞雞起舞，與同伴練習武藝。這故事說明他立志振作，細節要與後來的北伐分開看。
**Story beat (zh-CN):** 传世记载写祖逖年轻时闻鸡起舞，与同伴练习武艺。这故事说明他立志振作，细节要与后来的北伐分开看。
**Story beat (en):** Traditional accounts say the young Zu Ti rose at cockcrow to practise arms with a companion. The story shows resolve. Its details should be read separately from the later expedition.

**Characters and references**

- 祖逖 — `zu-ti.jpg` — younger, practising at dawn.
- Supporting: an unnamed companion; a rooster on a fence.

**Dialogue / overlay cue:** Narration only. Do not invent spoken vows.

**Scene and staging (left / centre / right)**

- **Left:** Zu Ti with a practice weapon.
- **Right:** unnamed companion.
- Dawn courtyard.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 3 — 中流擊楫 / Midstream vow

**File:** `public/images/comics/zuti-northern-expedition/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 祖逖渡江北伐時，傳統記載說他中流擊楫，表明收復北方的志向。
**Story beat (zh-CN):** 祖逖渡江北伐时，传统记载说他中流击楫，表明收复北方的志向。
**Story beat (en):** When Zu Ti crossed the river for the northern campaign, tradition says he struck the oar midstream to vow recovery of the north.

**Characters and references**

- 祖逖 — `zu-ti.jpg` — on a boat, striking an oar.
- Supporting: unnamed boatmen and soldiers.

**Dialogue / overlay cue:** Narration only. No writing on the boat or banners.

**Scene and staging (left / centre / right)**

- **Centre:** Zu Ti mid-river.
- **Left / right:** Yangzi water and far banks.
- Wind and spray, no gore.

**Overlay safe zones**

- Narration: top strip — open sky.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 4 — 收復河南 / Recovering lands south of the river

**File:** `public/images/comics/zuti-northern-expedition/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 祖逖率部北上，收復黃河以南部分地區。局部收復不等於北方已經平定。
**Story beat (zh-CN):** 祖逖率部北上，收复黄河以南部分地区。局部收复不等于北方已经平定。
**Story beat (en):** Zu Ti led troops north and recovered some lands south of the Yellow River. A local recovery did not mean the north was settled.

**Characters and references**

- 祖逖 — `zu-ti.jpg`.
- Supporting: unnamed Jin soldiers and local villagers.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Zu Ti entering a recovered town.
- **Centre / right:** Yellow River plain, unlabelled.
- Classroom-safe, no gore.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 5 — 北伐的限度 / Limits of the expedition

**File:** `public/images/comics/zuti-northern-expedition/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 祖逖在 321 年去世。朝廷內部的支持、兵糧和北方政權的力量，都會限制北伐能走多遠。
**Story beat (zh-CN):** 祖逖在 321 年去世。朝廷内部的支持、兵粮和北方政权的力量，都会限制北伐能走多远。
**Story beat (en):** Zu Ti died in 321. Court support, supplies and the strength of northern regimes all limited how far an expedition could go.

**Characters and references**

- 祖逖 — `zu-ti.jpg` — older, looking north from a river camp.
- Supporting: thin supply carts; distant northern hills.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Zu Ti.
- **Centre / right:** limited camp and the uncrossed north.
- Quiet, not a funeral scene.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.
