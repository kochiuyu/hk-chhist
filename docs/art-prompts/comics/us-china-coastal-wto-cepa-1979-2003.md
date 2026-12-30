# Comic panel spec — `us-china-coastal-wto-cepa-1979-2003`

中美建交、沿海開放、入世與 CEPA（1979–2003 年） / US–China Ties, Coastal Cities, WTO, and CEPA (1979–2003)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s3-wave2-portraits-spec.md`](../portraits/s3-wave2-portraits-spec.md).

## Prerequisite

Reuses canonical S3 portraits **already merged on `main`** (`public/images/figures/deng-xiaoping.jpg`, `public/images/figures/tung-chee-hwa.jpg`) plus new S3 Wave 2 portraits from [`s3-wave2-portraits-spec.md`](../portraits/s3-wave2-portraits-spec.md) (`public/images/figures/richard-nixon.jpg`, `public/images/figures/henry-kissinger.jpg`). Wait until the new portraits exist on `main` or the wave branch before generating panels. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/richard-nixon.jpg` — 尼克遜 — Early-1970s US President (late 50s), prominent jaw and brow, slicked-back dark hair, plain navy-charcoal suit and slate-blue tie (zero flag pin).
- `public/images/figures/henry-kissinger.jpg` — 基辛格 — Early-1970s US diplomatic adviser (late 40s–50s), dark horn-rimmed eyeglasses, wavy salt-and-pepper hair, charcoal-brown suit (zero lapel pin).
- `public/images/figures/deng-xiaoping.jpg` — 鄧小平 — Senior PRC reform architect (70s–80s), petite dignified frame, short silver-grey hair, plain dark charcoal high-collared tunic (zero badges/pins).
- `public/images/figures/tung-chee-hwa.jpg` — 董建華 — First HKSAR Chief Executive (60s), composed oval face, tidy combed dark-grey hair, dark tailored business suit and plain muted tie (zero pins).

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `richard-nixon` | 尼克遜 / Richard Nixon | `public/images/figures/richard-nixon.jpg` | 1972 年訪華推動中美關係解凍（為 1979 建交鋪路） |
| `henry-kissinger` | 基辛格 / Henry Kissinger | `public/images/figures/henry-kissinger.jpg` | 1971–1972 年參與破冰外交與《上海公報》磋商 |
| `deng-xiaoping` | 鄧小平 / Deng Xiaoping | `public/images/figures/deng-xiaoping.jpg` | 1979 年後推動中美交流與 1984 年沿海開放（1997 年去世） |
| `tung-chee-hwa` | 董建華 / Tung Chee-hwa | `public/images/figures/tung-chee-hwa.jpg` | 香港特區首任行政長官，任內 2003 年簽署 CEPA |

Existing IDs are in `src/data/s3/figures.json`; new IDs (`richard-nixon`, `henry-kissinger`) are defined in [`s3-wave2-portraits-spec.md`](../portraits/s3-wave2-portraits-spec.md) and should be wired into `src/data/s3/figures.json` alongside their portraits. Do not invent extra uncatalogued IDs.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/us-china-coastal-wto-cepa-1979-2003/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/us-china-coastal-wto-cepa-1979-2003/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/us-china-coastal-wto-cepa-1979-2003/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/us-china-coastal-wto-cepa-1979-2003/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/us-china-coastal-wto-cepa-1979-2003/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/us-china-coastal-wto-cepa-1979-2003/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s3/comics.json` is wired later, store site-relative paths `images/comics/us-china-coastal-wto-cepa-1979-2003/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1–S3 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, scrolls, books, banknotes, clay type blocks, treaties, globes, newspapers, ships, monuments, signs, and plaques stay **completely blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
- **S3 neutral textbook rule:** strictly **NO flags, NO five-pointed stars, NO party emblems, NO military rank badges, NO lapel pins, NO propaganda sunbeams or glowing haloes**.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, merchants, sailors, students) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
- Classroom-safe: **no graphic blood, gore, shootings, bombings, torture, suicides, or executions**. Battle or crisis scenes stay dignified, showing dust, smoke, shelter, maps, or calm resolve.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.

These S3 Wave 2 strips are not yet wired in `src/data/s3/comics.json`. The zone notes below are drafting guides for generation, not locked overlay coordinates.

## Historical grounding

Grounded in `prc-to-1978` / `foreign-policy`, `reform-opening` / `international-role`, `reform-measures`, `handover-basic-law`, timeline `foreign-policy-1972`, `international-role-1979`, `reform-measures-1984`, `reform-measures-1984-2`, `wto-2001`, `handover-basic-law-2003`, and S3 portrait specs. Following Nixon's 1972 visit (supported by Kissinger), China and the United States established formal diplomatic relations on 1 January 1979. In May 1984 China opened 14 coastal port cities (including Shanghai and Tianjin); in October 1984 urban economic reform gave state enterprises more autonomy. Deng Xiaoping died in 1997. On 11 December 2001 China joined the WTO. On 29 June 2003 the Mainland and Hong Kong signed CEPA, easing market access for eligible Hong Kong goods and services. **Strict lifespans & neutrality:** NO Deng Xiaoping in P4 (2001) or P5 (2003)! Zero flags, stars, pins, logos, or readable banners.

## GitHub handoff

Generate this strip on wave branch `art/s3-wave2-comics`, or on per-comic branch `art/comic-us-china-coastal-wto-cepa-1979-2003` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s3-wave2-prompts-log.md`.

---

## Panel 1 — 破冰外交至中美建交 / Thaw in 1972 to 1979 ties

**File:** `public/images/comics/us-china-coastal-wto-cepa-1979-2003/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 繼 1972 年尼克遜訪華及《上海公報》後，中美於公元 1979 年 1 月正式建立外交關係，留學、科技與經貿往來逐漸增多。
**Story beat (zh-CN):** 继 1972 年尼克松访华及《上海公报》后，中美于公元 1979 年 1 月正式建立外交关系，留学、科技与经贸往来逐渐增多。
**Story beat (en):** Building on Richard Nixon’s 1972 visit and the Shanghai Communiqué, China and the United States established formal diplomatic relations in January 1979.

**Characters and references**

- 尼克遜 — `richard-nixon.jpg` — plain navy-charcoal 1970s suit, slate tie (zero flag pin).
- 基辛格 — `henry-kissinger.jpg` — horn-rimmed eyeglasses, charcoal-brown suit (zero pin).
- 鄧小平 — `deng-xiaoping.jpg` — petite elder leader in plain charcoal tunic (split-time diplomatic arc).

**Dialogue / overlay cue:** Narration only. Zero flags, pins, or readable communiqués.

**Scene and staging (left / centre / right)**

- **Left:** Nixon and Kissinger conversing quietly across a plain diplomatic table (1972 thaw context).
- **Right:** Deng Xiaoping greeting plain-suited visitors before soft modern Beijing columns (1979 context).

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 開放十四個沿海港口城市 / Fourteen coastal cities opened, 1984

**File:** `public/images/comics/us-china-coastal-wto-cepa-1979-2003/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1984 年 5 月，中國進一步開放上海、天津等十四個沿海港口城市，擴大對外貿易與外商投資合作。
**Story beat (zh-CN):** 公元 1984 年 5 月，中国进一步开放上海、天津等十四个沿海港口城市，扩大对外贸易与外商投资合作。
**Story beat (en):** In May 1984 China opened fourteen coastal port cities—including Shanghai and Tianjin—extending foreign trade and investment cooperation along the coast.

**Characters and references**

- 鄧小平 — `deng-xiaoping.jpg` — standing calmly overlooking a busy coastal harbour terrace.
- Supporting: unnamed harbour engineers and merchant freighters at container cranes in clear daylight.

**Dialogue / overlay cue:** Narration only. Cranes, containers, and ship hulls completely blank of logos or text.

**Scene and staging (left / centre / right)**

- **Left:** Deng Xiaoping inspecting coastal port vistas with unlabelled planners.
- **Centre / right:** broad modernising harbour skyline with cranes and freighters.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 城市經濟體制改革加快 / Urban enterprise reform accelerates

**File:** `public/images/comics/us-china-coastal-wto-cepa-1979-2003/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1984 年 10 月，城市經濟體制改革加快，國營企業逐步取得更多經營自主權，管理者須更重視成本、產品質素與市場需求。
**Story beat (zh-CN):** 公元 1984 年 10 月，城市经济体制改革加快，国营企业逐步取得更多经营自主权，管理者须更重视成本、产品质量与市场需求。
**Story beat (en):** In October 1984 urban economic reform accelerated, giving enterprises more autonomy and pushing managers to watch costs, quality, and market demand.

**Characters and references**

- Supporting: unnamed 1980s Chinese factory managers, accountants, and technicians in varied plain coats examining blank production charts and textile/electronic parts in bright workshop.

**Dialogue / overlay cue:** Narration only. Charts, clipboards, and factory slogans completely blank.

**Scene and staging (left / centre / right)**

- **Left:** managers comparing sample parts beside sunlit workbench.
- **Right:** busy orderly assembly floor showing growing urban industry.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 中國加入世界貿易組織 / China joins the WTO, 2001

**File:** `public/images/comics/us-china-coastal-wto-cepa-1979-2003/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 2001 年 12 月 11 日，中國正式加入世界貿易組織（WTO），對外貿易大幅擴展，與全球供應鏈更緊密接軌。
**Story beat (zh-CN):** 公元 2001 年 12 月 11 日，中国正式加入世界贸易组织（WTO），对外贸易大幅扩展，与全球供应链更紧密接轨。
**Story beat (en):** On 11 December 2001 China joined the World Trade Organization, rapidly expanding international trade and deeper integration with global supply chains.

**Characters and references**

- Supporting: unnamed international conference delegates in muted business suits applauding gently inside a curved modern auditorium (**do NOT show Deng Xiaoping — died 1997**).

**Dialogue / overlay cue:** Narration only. Zero flags, WTO logos, banners, or readable placards.

**Scene and staging (left / centre / right)**

- **Left / centre:** quiet modern assembly hall with varied international delegates.
- **Right:** glowing dusk sea-port montage of container ships sailing open waters.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 內地與香港簽署 CEPA / Mainland and Hong Kong sign CEPA, 2003

**File:** `public/images/comics/us-china-coastal-wto-cepa-1979-2003/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 2003 年 6 月 29 日，內地與香港簽署《內地與香港關於建立更緊密經貿關係的安排》（CEPA），符合條件的香港貨物與服務逐步獲優惠待遇。
**Story beat (zh-CN):** 公元 2003 年 6 月 29 日，内地与香港签署《内地与香港关于建立更紧密经贸关系的安排》（CEPA），符合条件的香港货物与服务逐步获优惠待遇。
**Story beat (en):** On 29 June 2003 the Mainland and Hong Kong signed CEPA, opening preferential access for eligible Hong Kong goods and services entering the Mainland market.

**Characters and references**

- 董建華 — `tung-chee-hwa.jpg` — composed dark business suit and plain tie (zero lapel pin; **NO Deng Xiaoping**).
- Supporting: unnamed Mainland and Hong Kong trade officials standing politely behind a signing desk with blank folios.

**Dialogue / overlay cue:** Narration only. Zero flags, seals, logos, or readable backdrop banners.

**Scene and staging (left / centre / right)**

- **Left:** Tung Chee-hwa and an unnamed Mainland official shaking hands warmly across a plain signing table.
- **Right:** sunlit modern Hong Kong skyline and harbour ferries across calm blue water.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
