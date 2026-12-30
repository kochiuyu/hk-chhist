# Comic panel spec — `xinhai-revolution-hk-wuchang`

香港革命網絡與辛亥革命：孫中山與中華民國成立（1895–1912 年） / Hong Kong Networks and the 1911 Revolution: Sun Yat-sen and the Republic (1895–1912)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s3-portraits-spec.md`](../portraits/s3-portraits-spec.md).

## Prerequisite

All canonical S3 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure. Keep `mao-zedong.jpg` (1930s–40s Yan'an) and `mao-zedong-prc.jpg` (1950s–60s PRC) strictly separated by era.

Required references for this strip:

- `public/images/figures/sun-yat-sen.jpg` — Founding revolutionary statesman (50s), composed oval face, high forehead, neat trimmed dark moustache, short combed-back hair, classic dark slate-charcoal Zhongshan suit (zero badges or pins).
- `public/images/figures/yuan-shikai.jpg` — Beiyang leader & president (50s), heavy-set rounded face, prominent jowls, thick white-flecked moustache, short greying hair, plain dark-grey-and-muted-gold high-collared Beiyang dress coat (zero readable medals or emblems).

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `sun-yat-sen` | 孫中山 / Sun Yat-sen | `public/images/figures/sun-yat-sen.jpg` | 組織興中會與同盟會，1912 年就任中華民國臨時大總統 |
| `yuan-shikai` | 袁世凱 / Yuan Shikai | `public/images/figures/yuan-shikai.jpg` | 清帝退位後於北京就任臨時大總統 |

Every figure ID above exists in `src/data/s3/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/xinhai-revolution-hk-wuchang/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/xinhai-revolution-hk-wuchang/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/xinhai-revolution-hk-wuchang/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/xinhai-revolution-hk-wuchang/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/xinhai-revolution-hk-wuchang/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/xinhai-revolution-hk-wuchang/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s3/comics.json` is wired later, store site-relative paths `images/comics/xinhai-revolution-hk-wuchang/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century subjects: bold, crisp black ink brushwork, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Same unified look as the S1–S3 portraits already on `main`, presented in a **neutral, dignified textbook editorial tone**.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- **S3 zero-emblem & neutrality rules:** **NO political slogans, NO red stars, NO party emblems, badges, or armbands, NO national or SAR flags with symbols, NO lapel pins, NO medal inscriptions, NO wall posters or mastheads.** Keep all uniforms, caps, lapels, documents, newspapers, banners, ships, and buildings completely plain and free of insignia or text.
- **Neutral textbook portraiture:** No caricature, no propaganda lighting, no heroic haloes, and no demonizing shadows. Keep recent and living figures (including `tung-chee-hwa.jpg`) dignified and understated.
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Supporting extras must stay clearly distinct from named figures and varied in age, face, and dress.
- Classroom-safe: **no graphic blood, gore, shootings, struggle-session violence, dunce caps, or executions**.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, ceiling shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.

These S3 strips are not yet wired in `src/data/s3/comics.json`. The zone notes below are drafting guides for generation, not locked overlay coordinates.

## Historical grounding

Grounded in `xinhai-early-republic` / `revolution-hk`, `warlords`, timeline `revolution-hk-1895`, `hk-revolution`, `tongmenghui-1905`, `wuchang-1911`, `roc-1912`, `warlords-1912`, `yuan-oath`, `warlords-1912-2`, and the referenced figure profiles in `src/data/s3/figures.json`. Sun Yat-sen studied medicine in Hong Kong, and the Revive China Society established its Hong Kong branch in February 1895. Hong Kong's transport and newspapers supported fundraising and liaison (~1895–1912). The Tongmenghui formed in Tokyo in August 1905. The Wuchang Uprising began on 10 October 1911; provinces left the Qing court. The Republic of China was founded on 1 January 1912; the Qing emperor abdicated on 12 February 1912. Yuan Shikai took office as provisional president in Beijing on 10 March 1912, and the Provisional Constitution was issued on 11 March. Zero flags with symbols, zero badges, zero newspaper mastheads.

## GitHub handoff

Generate this strip on wave branch `art/s3-comics`, or on per-comic branch `art/comic-xinhai-revolution-hk-wuchang` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s3-prompts-log.md`.

---

## Panel 1 — 香港興中會與籌款網絡 / Hong Kong revolutionary network

**File:** `public/images/comics/xinhai-revolution-hk-wuchang/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1895 年 2 月，香港興中會成立。孫中山曾於香港習醫，革命黨人利用香港的交通與報刊網絡籌款、聯絡及宣傳。
**Story beat (zh-CN):** 公元 1895 年 2 月，香港兴中会成立。孙中山曾于香港习医，革命党人利用香港的交通与报刊网络筹款、联络及宣传。
**Story beat (en):** In February 1895 the Hong Kong branch of the Revive China Society opened. Sun Yat-sen had studied medicine in Hong Kong, and revolutionaries used its harbour links and press for fundraising and coordination.

**Characters and references**

- 孫中山 — `sun-yat-sen.jpg` — composed oval face, neat dark moustache, dark slate-charcoal Zhongshan suit (or plain early-Republican wool coat, zero pins).
- Supporting: unnamed overseas Chinese merchants and young editors exchanging plain blank folded letters and newspapers.

**Dialogue / overlay cue:** Narration only. Newspaper pages, shop signs, and letters stay completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Sun Yat-sen conversing quietly beneath a colonial brick colonnade evoking old Central Hong Kong.
- **Centre / right:** misty harbour masts and harbour ferry docks linking overseas ports.
- Warm parchment, brick ochre, and harbour slate.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 2 — 東京成立同盟會 / Founding the Tongmenghui

**File:** `public/images/comics/xinhai-revolution-hk-wuchang/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1905 年 8 月，孫中山等人在東京成立中國同盟會，聯合多個革命團體，提出三民主義作為共同目標。
**Story beat (zh-CN):** 公元 1905 年 8 月，孙中山等人在东京成立中国同盟会，联合多个革命团体，提出三民主义作为共同目标。
**Story beat (en):** In August 1905 Sun Yat-sen and fellow revolutionaries formed the Tongmenghui in Tokyo, uniting scattered groups under the Three Principles of the People.

**Characters and references**

- 孫中山 — `sun-yat-sen.jpg` — standing calmly beside a wooden podium.
- Supporting: unnamed students and delegates in plain early-1900s dark coats and modest *changshan* listening attentively.

**Dialogue / overlay cue:** Narration only. Zero wall banners, slogans, or party emblems.

**Scene and staging (left / centre / right)**

- **Left:** Sun Yat-sen addressing a quiet meeting hall.
- **Centre / right:** rows of attentive young delegates beneath soft daylight windows.
- Restrained charcoal, muted brown, and pale parchment.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 武昌起義與各省響應 / Wuchang Uprising

**File:** `public/images/comics/xinhai-revolution-hk-wuchang/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1911 年 10 月 10 日武昌起義爆發，多省先後脫離清廷。身在海外的孫中山獲悉消息後，加緊籌措返國與外交聯絡。
**Story beat (zh-CN):** 公元 1911 年 10 月 10 日武昌起义爆发，多省先后脱离清廷。身在海外的孙中山获悉消息后，加紧筹措返国与外交联络。
**Story beat (en):** On 10 October 1911 the Wuchang Uprising broke out and provinces rapidly declared independence from the Qing. Learning the news abroad, Sun Yat-sen hurried to coordinate diplomacy and his return.

**Characters and references**

- 孫中山 — `sun-yat-sen.jpg` — left, reading a plain blank telegram sheet intently.
- Supporting: right, unnamed Wuchang soldiers and citizens before brick city gate silhouettes under drifting dusk smoke (zero flags with stars or emblems, zero gore).

**Dialogue / overlay cue:** Narration only. Telegram sheets and banners stay completely blank.

**Scene and staging (left / centre / right)**

- **Left:** Sun Yat-sen standing under cool overseas streetlamps holding a blank telegram.
- **Right:** distant Wuchang city tower against glowing dusk horizon.
- Split composition inside one borderless panel.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 4 — 南京就任臨時大總統 / Republic founded in Nanjing

**File:** `public/images/comics/xinhai-revolution-hk-wuchang/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1912 年 1 月 1 日，中華民國臨時政府在南京成立，孫中山就任臨時大總統，中國結束二千多年帝制。
**Story beat (zh-CN):** 公元 1912 年 1 月 1 日，中华民国临时政府在南京成立，孙中山就任临时大总统，中国结束二千多年帝制。
**Story beat (en):** On 1 January 1912 the Provisional Government of the Republic of China was established in Nanjing, with Sun Yat-sen inaugurated as provisional president, ending over two millennia of imperial rule.

**Characters and references**

- 孫中山 — `sun-yat-sen.jpg` — dark slate-charcoal Zhongshan suit, calm dignified posture (zero pins or sashes with lettering).
- Supporting: unnamed assembly delegates and plain-uniformed guards standing symmetrically along stone steps.

**Dialogue / overlay cue:** Narration only. Zero flags with emblems, zero banners, zero text.

**Scene and staging (left / centre / right)**

- **Centre / left:** Sun Yat-sen descending or standing upright before classical pale-brick entrance arches.
- **Right:** assembled delegates applauding quietly in cool winter morning sun.
- Dignified muted slate, pale gold daylight, and stone grey.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 5 — 清帝退位與南北妥協 / Abdication and transition to Beijing

**File:** `public/images/comics/xinhai-revolution-hk-wuchang/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 1912 年 2 月清帝退位。為求南北統一，孫中山讓位；3 月袁世凱在北京就任臨時大總統，《臨時約法》同時公布。
**Story beat (zh-CN):** 1912 年 2 月清帝退位。为求南北统一，孙中山让位；3 月袁世凯在北京就任临时大总统，《临时约法》同时公布。
**Story beat (en):** In February 1912 the Qing emperor abdicated. To preserve unity, Sun Yat-sen stepped aside; in March Yuan Shikai took office in Beijing as the Provisional Constitution was promulgated.

**Characters and references**

- 孫中山 — `sun-yat-sen.jpg` — left, slimmer oval face, dark Zhongshan suit.
- 袁世凱 — `yuan-shikai.jpg` — right, heavy-set rounded face, thick white-flecked moustache, plain dark-grey-and-gold Beiyang dress coat (zero readable medals/emblems).
- Supporting: unnamed diplomats holding blank bound constitution folio.

**Dialogue / overlay cue:** Narration only. Split political transition; neutral respectful tone, zero emblems.

**Scene and staging (left / centre / right)**

- **Left:** Sun Yat-sen looking calmly onward against sunlit Nanjing archway.
- **Right:** Yuan Shikai standing solidly before overcast Beijing brick hall.
- Crisp visual distinction: leaner Zhongshan suit vs heavy-set Beiyang coat.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left and lower-right.
