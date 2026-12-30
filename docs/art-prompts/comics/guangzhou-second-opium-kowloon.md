# Comic panel spec — `guangzhou-second-opium-kowloon`

丁稅定額、廣州一口通商與第二次鴉片戰爭（1712–1860 年） / Fixed Head-Tax Quota, Guangzhou Trade, and Second Opium War (1712–1860)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s2-wave3-portraits-spec.md`](../portraits/s2-wave3-portraits-spec.md).

## Prerequisite

Reuses canonical S2 portraits **already merged on `main`** (`public/images/figures/kangxi.jpg`, `public/images/figures/qianlong.jpg`) plus new S2 Wave 3 portraits from [`s2-wave3-portraits-spec.md`](../portraits/s2-wave3-portraits-spec.md) (`public/images/figures/emperor-xianfeng.jpg`, `public/images/figures/prince-gong.jpg`). Wait until the new portraits exist on `main` or the wave branch before generating panels. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/kangxi.jpg` — 康熙帝 — Long-reigning Qing emperor (40s–50s), lean watchful face, woven rattan summer court hat with red tassel, warm ochre-gold *jifu*.
- `public/images/figures/qianlong.jpg` — 乾隆帝 — Late High Qing emperor (60s–70s), fuller refined face, silver-white moustache, formal Qing court hat, amber-gold and sapphire-blue robe.
- `public/images/figures/emperor-xianfeng.jpg` — 咸豐帝 — Frail mid-19th-century Qing emperor (late 20s), slender pale face, winter sable-trimmed hat, muted ochre-gold and plum-slate robe.
- `public/images/figures/prince-gong.jpg` — 恭親王奕訢 — Pragmatic Qing diplomat-prince (30s–40s), sharp intelligent face, dark-blue-buttoned winter official hat, navy-indigo and bronze court robe.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `kangxi` | 康熙帝 / Kangxi Emperor | `public/images/figures/kangxi.jpg` | 1712 年固定丁稅總額，減緩人口增長稅負 |
| `qianlong` | 乾隆帝 / Qianlong Emperor | `public/images/figures/qianlong.jpg` | 1757 年將西洋海上貿易集中廣州（1799 年去世） |
| `emperor-xianfeng` | 咸豐帝 / Xianfeng Emperor | `public/images/figures/emperor-xianfeng.jpg` | 第二次鴉片戰爭在位皇帝，1860 年西遷熱河 |
| `prince-gong` | 恭親王奕訢 / Prince Gong (Yixin) | `public/images/figures/prince-gong.jpg` | 1860 年留京代表清廷簽署《北京條約》 |

Existing IDs are in `src/data/s2/figures.json`; new IDs (`emperor-xianfeng`, `prince-gong`) are defined in [`s2-wave3-portraits-spec.md`](../portraits/s2-wave3-portraits-spec.md) and should be wired into `src/data/s2/figures.json` alongside their portraits. Do not invent extra uncatalogued IDs.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/guangzhou-second-opium-kowloon/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/guangzhou-second-opium-kowloon/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/guangzhou-second-opium-kowloon/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/guangzhou-second-opium-kowloon/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/guangzhou-second-opium-kowloon/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/guangzhou-second-opium-kowloon/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s2/comics.json` is wired later, store site-relative paths `images/comics/guangzhou-second-opium-kowloon/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `qing-multiethnic` / `mid-decline`, `qing-external-internal` / `opium-wars-hk`, timeline `mid-decline-1712`, `opium-wars-hk-1757`, `opium-wars-hk-1856`, `opium-wars-hk-1858`, `beijing-1860`, and S2 portrait specs. In 1712 Kangxi fixed the head-tax quota (*shengshi ziding yongbu jiafu*). In 1757 Qianlong restricted Western maritime trade to Guangzhou through the *Cohong*. Over a century later, the Second Opium War began in October 1856, expanding north to the Treaties of Tianjin (June 1858) and the Convention of Beijing (24 October 1860), which ceded southern Kowloon (south of Boundary Street) and Stonecutters Island to Britain. Keep eras strictly separated across panels; zero Kangxi/Qianlong in 1856–1860! Treaties, maps, and shop signs completely blank.

## GitHub handoff

Generate this strip on wave branch `art/s2-wave3-comics`, or on per-comic branch `art/comic-guangzhou-second-opium-kowloon` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s2-wave3-prompts-log.md`.

---

## Panel 1 — 康熙固定丁稅總額 / Kangxi fixes head-tax quota

**File:** `public/images/comics/guangzhou-second-opium-kowloon/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1712 年，康熙帝宣布以當年丁數為定額，此後新增人口不再加徵丁稅，原有稅款則照常徵收，緩和了民間稅負壓力。
**Story beat (zh-CN):** 公元 1712 年，康熙帝宣布以当年丁数为定额，此后新增人口不再加征丁税，原有税款则照常征收，缓和了民间税负压力。
**Story beat (en):** In 1712 Emperor Kangxi fixed the head-tax quota at that year’s count so newly added people would not increase the tax—though existing quotas remained payable.

**Characters and references**

- 康熙帝 — `kangxi.jpg` — summer rattan court hat, ochre-gold *jifu* robe.
- Supporting: unnamed Qing scribes holding blank census registers beside village farmers.

**Dialogue / overlay cue:** Narration only. Census books completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Kangxi reviewing plain blank registers inside a bright hall.
- **Right:** peaceful rural fields and busy village homes under morning light.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 西洋商船集中廣州 / Trade concentrated at Guangzhou

**File:** `public/images/comics/guangzhou-second-opium-kowloon/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1757 年，乾隆廷將西洋海上貿易集中於廣州一港，多經廣州行商辦理。口岸限制與貿易條款日後成為中英交涉的焦點。
**Story beat (zh-CN):** 公元 1757 年，乾隆廷将西洋海上贸易集中于广州一港，多经广州行商办理。口岸限制与贸易条款日后成为中英交涉的焦点。
**Story beat (en):** In 1757 the Qianlong court concentrated Western maritime trade at Guangzhou through licensed *Cohong* merchants, shaping later diplomatic disputes over ports and trade rules.

**Characters and references**

- 乾隆帝 — `qianlong.jpg` — aged 60s–70s, formal hat, amber-gold and sapphire-blue robe.
- Supporting: distant Pearl River docks with unnamed *Cohong* merchants beside Western three-masted ships.

**Dialogue / overlay cue:** Narration only. Warehouse banners and crates completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Qianlong issuing trade decree scroll inside a warm palace hall.
- **Centre / right:** misty Guangzhou river quay with European sailing vessels anchored beside Chinese junks.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 第二次鴉片戰爭爆發 / Second Opium War begins

**File:** `public/images/comics/guangzhou-second-opium-kowloon/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 一個世紀後，公元 1856 年 10 月第二次鴉片戰爭爆發，戰事由廣州迅速北擴，清廷再次在軍事壓力下被逼展開交涉。
**Story beat (zh-CN):** 一个世纪后，公元 1856 年 10 月第二次鸦片战争爆发，战事由广州迅速北扩，清廷再次在军事压力下被逼展开交涉。
**Story beat (en):** A century later, the Second Opium War broke out in October 1856 and spread north from Guangzhou, placing renewed military pressure on the Qing court.

**Characters and references**

- 咸豐帝 — `emperor-xianfeng.jpg` — pale young late-20s face, winter hat, ochre-gold and plum-slate robe (NO Kangxi/Qianlong!).
- Supporting: distant smoky harbour forts with plain steam-and-sail warships.

**Dialogue / overlay cue:** Narration only. Classroom-safe — distant smoke only, zero gore or casualties.

**Scene and staging (left / centre / right)**

- **Left:** anxious Xianfeng standing beside blank coastal report desk.
- **Right:** dark overcast sea haze with distant warships off Guangzhou forts.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 《天津條約》與換約風波 / Treaties of Tianjin

**File:** `public/images/comics/guangzhou-second-opium-kowloon/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1858 年 6 月，清廷先後簽訂《天津條約》，增開口岸並容許外國公使駐京。其後換約爭議令戰事再起，北京面臨危機。
**Story beat (zh-CN):** 公元 1858 年 6 月，清廷先后签订《天津条约》，增开口岸并容许外国公使驻京。其后换约争议令战事再起，北京面临危机。
**Story beat (en):** In June 1858 the Treaties of Tianjin opened additional ports and allowed foreign envoys to reside in Beijing. Disputes over ratification soon reignited fighting.

**Characters and references**

- Supporting: unnamed Qing negotiators and plain Western diplomats in dark 1850s coats seated across a long table with blank treaty folios.

**Dialogue / overlay cue:** Narration only. Treaties and maps completely blank.

**Scene and staging (left / centre / right)**

- **Left / right:** sober interior meeting hall with diplomats facing one another across blank parchment sheets.
- **Background:** grey northern river clouds seen through lattice windows.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 《北京條約》割九龍半島南部 / Convention of Beijing cedes Kowloon

**File:** `public/images/comics/guangzhou-second-opium-kowloon/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1860 年 10 月，恭親王奕訢留京簽署《北京條約》，九龍半島界限街以南及昂船洲割讓予英國，英方遂控制維多利亞港兩岸。
**Story beat (zh-CN):** 公元 1860 年 10 月，恭亲王奕訢留京签署《北京条约》，九龙半岛界限街以南及昂船洲割让予英国，英方遂控制维多利亚港两岸。
**Story beat (en):** In October 1860 Prince Gong signed the Convention of Beijing, ceding the Kowloon Peninsula south of Boundary Street and Stonecutters Island to Britain—placing both sides of Victoria Harbour under British control.

**Characters and references**

- 恭親王奕訢 — `prince-gong.jpg` — composed sharp-featured prince in navy-indigo court robe.
- Supporting: faint misty vista of Victoria Harbour linking Hong Kong Island and Kowloon shore (zero text/maps).

**Dialogue / overlay cue:** Narration only. Treaty folio completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Prince Gong stepping out calmly from a shadowed Beijing hall holding a blank rolled folio.
- **Right:** pale misty view across Victoria Harbour framing Kowloon peninsula’s low hills.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
