# Comic panel spec — `jiawu-dengshichang-lihongzhang`

甲午戰爭與《馬關條約》：鄧世昌與李鴻章（1888–1898 年） / First Sino-Japanese War and Treaty of Shimonoseki: Deng Shichang and Li Hongzhang (1888–1898)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s2-portraits-spec.md`](../portraits/s2-portraits-spec.md).

## Prerequisite

All canonical S2 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/li-hongzhang.jpg` — Senior late-Qing statesman & diplomat (60s–70s), tall lean lined face, wispy long white moustache and drooping beard, Qing sable-trimmed winter official cap with plain peacock feather, muted ochre-yellow riding jacket (*huang magua*) over deep slate-blue silk robe.
- `public/images/figures/deng-shichang.jpg` — Beiyang Fleet captain of *Zhiyuan* (40s), firm crisp handsome face, neat dark moustache (clean-shaven chin), plain dark-navy Western-cut late-Qing naval officer visor cap and double-breasted high-collared brass-button tunic (zero text or readable badges).

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `li-hongzhang` | 李鴻章 / Li Hongzhang | `public/images/figures/li-hongzhang.jpg` | 主持北洋海軍，1895 年赴馬關談判簽約 |
| `deng-shichang` | 鄧世昌 / Deng Shichang | `public/images/figures/deng-shichang.jpg` | 致遠艦管帶，1894 年黃海海戰殉職 |

Every figure ID above exists in `src/data/s2/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/jiawu-dengshichang-lihongzhang/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/jiawu-dengshichang-lihongzhang/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/jiawu-dengshichang-lihongzhang/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/jiawu-dengshichang-lihongzhang/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/jiawu-dengshichang-lihongzhang/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/jiawu-dengshichang-lihongzhang/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s2/comics.json` is wired later, store site-relative paths `images/comics/jiawu-dengshichang-lihongzhang/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `qing-external-internal` / `jiawu-nt`, timeline `self-strengthening-1888`, `jiawu-1894`, `yalu-battle`, `weihai-fall`, `jiawu-nt-1895`, `nt-lease-1898`, and the referenced figure profiles in `src/data/s2/figures.json`. The Beiyang Fleet formally commissioned in 1888 under senior statesman Li Hongzhang. Fuzhou-trained captain Deng Shichang commanded the cruiser Zhiyuan. War broke out in July 1894; in the September 1894 Yellow Sea battle, Zhiyuan was heavily damaged and sank with Deng Shichang and many crew. Weihaiwei fell in February 1895. Li Hongzhang signed the Treaty of Shimonoseki in April 1895. Defeat intensified foreign rivalry for railways, mines, and leased territories, including Britain's 99-year lease of the New Territories in June 1898. Strictly zero ship lettering, zero flag emblems, zero gore.

## GitHub handoff

Generate this strip on wave branch `art/s2-wave2-comics`, or on per-comic branch `art/comic-jiawu-dengshichang-lihongzhang` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s2-wave2-prompts-log.md`.

---

## Panel 1 — 北洋海軍成軍 / Beiyang Fleet commissioned

**File:** `public/images/comics/jiawu-dengshichang-lihongzhang/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1888 年，李鴻章主持的北洋海軍正式成軍。曾在福州船政學堂受訓並赴歐接艦的鄧世昌，出任致遠艦管帶。
**Story beat (zh-CN):** 公元 1888 年，李鸿章主持的北洋海军正式成军。曾在福州船政学堂受训并赴欧接舰的邓世昌，出任致远舰管带。
**Story beat (en):** In 1888 the Beiyang Fleet—overseen by Li Hongzhang—was formally commissioned. Fuzhou-trained Captain Deng Shichang took command of the cruiser *Zhiyuan*.

**Characters and references**

- 李鴻章 — `li-hongzhang.jpg` — tall lean 60s–70s face, wispy white moustache/beard, sable cap with peacock feather, ochre *huang magua* over slate-blue robe.
- 鄧世昌 — `deng-shichang.jpg` — crisp 40s face, neat dark moustache, dark-navy Western-cut visor cap and brass-button tunic (zero text/badges).
- Supporting: steel cruisers anchored in misty northern harbour.

**Dialogue / overlay cue:** Narration only. Hulls, life rings, and flags carry ZERO lettering or emblems.

**Scene and staging (left / centre / right)**

- **Left:** Li Hongzhang inspecting calmly from a stone quay.
- **Right:** Deng Shichang standing crisp and upright beside a ship’s gangway.
- Clear visual contrast: robed elder statesman vs modern naval captain.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.

---

## Panel 2 — 黃海海戰 / Battle of the Yellow Sea

**File:** `public/images/comics/jiawu-dengshichang-lihongzhang/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1894 年 7 月甲午戰爭爆發，9 月黃海海戰激戰連場。鄧世昌鎮定指揮致遠艦迎戰，海面煙塵滾滾。
**Story beat (zh-CN):** 公元 1894 年 7 月甲午战争爆发，9 月黄海海战激战连场。邓世昌镇定指挥致远舰迎战，海面烟尘滚滚。
**Story beat (en):** War erupted in July 1894, and in September the Yellow Sea battle raged across smoky waters. Deng Shichang commanded *Zhiyuan* steadily under heavy fire.

**Characters and references**

- 鄧世昌 — `deng-shichang.jpg` — dark-navy officer uniform, resolute stance on steel bridge rail.
- Supporting: unnamed sailors operating deck controls amid pale shell-splash plumes (zero gore).

**Dialogue / overlay cue:** Narration only. Zero hull text, zero flag symbols, zero blood.

**Scene and staging (left / centre / right)**

- **Left:** Deng Shichang holding binoculars or rail on *Zhiyuan*’s bridge.
- **Centre / right:** steel warships veiled in soaring white water columns and dark coal smoke.
- Slate-blue sea, charcoal smoke, dramatic brushwork.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 3 — 致遠沉沒與威海衞失守 / Loss of Zhiyuan and Weihaiwei

**File:** `public/images/comics/jiawu-dengshichang-lihongzhang/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 黃海海戰中，致遠艦受重創沉沒，鄧世昌與多名官兵殉職。至 1895 年 2 月威海衞陷落，北洋艦隊覆沒。
**Story beat (zh-CN):** 黄海海战中，致远舰受重创沉没，邓世昌与多名官兵殉职。至 1895 年 2 月威海卫陷落，北洋舰队覆没。
**Story beat (en):** Heavily damaged, *Zhiyuan* sank in the Yellow Sea with Deng Shichang and many crew. In February 1895 Weihaiwei fell, ending the Beiyang Fleet.

**Characters and references**

- 鄧世昌 — `deng-shichang.jpg` — dignified calm silhouette fading into heavy sea mist and smoke (classroom-safe, zero drowning bodies or gore).
- Supporting: distant darkened harbour fort silhouette representing Weihaiwei.

**Dialogue / overlay cue:** Narration only. Zero text or gore.

**Scene and staging (left / centre / right)**

- **Left:** quiet resolute figure of Deng Shichang framed by drifting smoke on tilting steel deck.
- **Centre / right:** grey ocean swell and dark fading funnels sinking gently into mist.
- Solemn slate, charcoal, and pale sea-grey.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 4 — 馬關談判 / Treaty of Shimonoseki

**File:** `public/images/comics/jiawu-dengshichang-lihongzhang/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1895 年 4 月，年邁的李鴻章赴日本馬關談判並簽訂《馬關條約》，清廷面臨巨額賠款與割地壓力。
**Story beat (zh-CN):** 公元 1895 年 4 月，年迈的李鸿章赴日本马关谈判并签订《马关条约》，清廷面临巨额赔款与割地压力。
**Story beat (en):** In April 1895 aging statesman Li Hongzhang travelled to Shimonoseki to negotiate and sign the treaty imposing heavy indemnities and territorial losses on the Qing.

**Characters and references**

- 李鴻章 — `li-hongzhang.jpg` — grave weary expression, ochre *huang magua* over slate-blue robe.
- Supporting: unnamed Chinese and Japanese delegates seated quietly around a dark wooden negotiation table (no caricatures, zero flag emblems).

**Dialogue / overlay cue:** Narration only. Treaty sheets stay completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Li Hongzhang seated upright beside a dark wooden desk and blank treaty folio.
- **Right:** unnamed opposing delegates in restrained dark late-19th-century suits.
- Quiet overcast room, heavy diplomatic gravity.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 5 — 列強競逐與租借新界 / Foreign scramble and New Territories

**File:** `public/images/comics/jiawu-dengshichang-lihongzhang/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 甲午戰敗後，列強爭相在華爭取鐵路、採礦及租借地權益。公元 1898 年 6 月，英國租借新界九十九年。
**Story beat (zh-CN):** 甲午战败后，列强争相在华争取铁路、采矿及租借地权益。公元 1898 年 6 月，英国租借新界九十九年。
**Story beat (en):** After the 1895 defeat, foreign powers competed for railways, mines, and leased territories across China. In June 1898 Britain leased the New Territories for ninety-nine years.

**Characters and references**

- 李鴻章 — `li-hongzhang.jpg` — solitary reflective silhouette gazing out over quiet misty coastal hills.
- Supporting: faint distant steamships and railway survey silhouettes.

**Dialogue / overlay cue:** Narration only. Harbour maps and boundary stones stay completely blank.

**Scene and staging (left / centre / right)**

- **Left:** elderly Li Hongzhang in profile against dusk sky.
- **Centre / right:** misty rolling hills evoking the New Territories stretching toward distant harbour waters.
- Sombre slate-blue, dusk ochre, and parchment.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.
