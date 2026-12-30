GitHub branch and prompt-logging conventions: [`docs/art-prompts/README.md`](../README.md).

# Antigravity Portrait Generation Spec — S1 Qin–Han comic gaps (9 portraits)

**Handoff for Antigravity**

- Commit portraits to branch `art/s1-qin-han-gaps-portraits`. Never push to `main`.
- Save each file to `public/images/figures/<id>.jpg` using the exact filenames below.
- Log every verbatim prompt in `docs/art-prompts/portraits/s1-qin-han-gaps-portraits-prompts-log.md`.
- Match the unified Hong Kong manhua (`港漫`) ink-wash style already used for the 36 portraits in [`s1-portraits-spec.md`](./s1-portraits-spec.md), the 14 refresh portraits in [`s1-existing-14-portraits-spec.md`](./s1-existing-14-portraits-spec.md), the 30 Wave 2 portraits in [`s1-wave2-portraits-spec.md`](./s1-wave2-portraits-spec.md), the 21 Wave 3 portraits in [`s1-wave3-portraits-spec.md`](./s1-wave3-portraits-spec.md), and the 22 Wave 4 portraits in [`s1-wave4-portraits-spec.md`](./s1-wave4-portraits-spec.md).

These nine figures are already wired in `src/data/s1/figures.json` with `"portrait": null`. After each JPEG exists, set the matching `portrait` object. Do not invent extra figure IDs. Reuse every Qin–Han face already on `main`.

## Technical contract

- **Size:** `480×600` px, 4:5 vertical portrait
- **Format:** RGB baseline JPEG, quality ~90, `progressive=False`
- **Path:** `public/images/figures/<id>.jpg`
- **Zero text, watermarks, or borders.** No Chinese characters, English labels, seals, or writing on maps, scrolls, bamboo slips, banners, coins, or tablets.

## Qin–Han gap Event-to-Figure table

| S1 event / topic | Figures in this spec | Visual job |
| --- | --- | --- |
| 沙丘之變與胡亥繼位 (`qin-fall-210bc`) | 趙高, 秦二世（胡亥） | Calculating clean-shaven Qin court official vs sheltered young second emperor |
| 劉邦入咸陽與秦朝滅亡 (`qin-fall-207`) | 子嬰 | Last Qin ruler; distinct from 胡亥 and 劉邦 |
| 主父偃獻策與推恩令 (`han-founding-wu-127bc`) | 主父偃 | Sharp Western Han policy strategist; distinct from 漢武帝 and 董仲舒 |
| 鄭吉與西域都護府設立 (`western-regions-60bc`) | 鄭吉, 漢宣帝 | Sun-weathered first Protector-General vs quieter Western Han emperor after 漢武帝 |
| 漢桓帝聯宦官誅梁冀 (`consort-eunuch-159`) | 漢桓帝, 梁冀 | Young Eastern Han emperor vs overbearing consort-clan general |
| 東漢黨錮之禍 (`consort-eunuch-166`) | 李膺 | Austere upright literati official; distinct from 梁冀 and 蔡倫 |

Reuse, do not redraw: `qin-shi-huang`, `li-si`, `xiang-yu`, `liu-bang`, `emperor-wu`, `dong-zhongshu`.

## Shared Art Style (Apply to Every Portrait)

- **Style:** Traditional Hong Kong manhua (港漫) historical comic illustration — bold, crisp black ink brushwork linework with expressive hatching, dramatic ink-wash shading, and a muted, painterly historical colour palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade).
- **Framing:** Head-and-shoulders to chest-up three-quarter portrait, centred with headroom, facing slightly left or right.
- **Background:** Simple atmospheric painterly backdrop matching their setting (palace interior, misty mountains, battlefield haze, riverbank, academy hall, oasis wall, etc.) — uncluttered so the silhouette reads clearly at thumbnail size.
- **Strict Rules:**
  - **NO text, NO Chinese characters, NO English labels, NO watermarks, NO borders or frames.**
  - Maps, scrolls, bamboo slips, banners, coins, and tablets must stay blank of writing, seals, and symbols.
  - **Visual distinction:** Every character must have a clearly distinct face shape, age, facial hair, headgear, and robe/armour colour so no two figures in the same era look like the same person.
  - Keep each figure a **single solo portrait**. Extra soldiers, courtiers, or disciples in the background make thumbnail faces unreadable.
  - Do not copy existing S1 portraits. 秦始皇, 李斯, 項羽, 劉邦, 漢武帝, 董仲舒, 霍光, 漢和帝, and 蔡倫 already have canonical faces.

---

## Batch 1: 秦末 (Late Qin) — 3 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 1 | `zhao-gao.jpg` | 趙高 / Zhao Gao | Late-Qin court official (40s–50s), narrow pale face, hooded watchful eyes, completely clean-shaven, tall austere black Qin pleated official cap, dark slate-plum and black court robe with a narrow bronze sash, hands folded inside sleeves. Shadowed Xianyang corridor lamp glow. Distinct from 李斯 (bearded broad statesman) and 秦二世 (soft anxious youth). |
| 2 | `qin-er-shi.jpg` | 秦二世（胡亥） / Qin Er Shi (Huhai) | Sheltered second Qin emperor (early 20s), slightly soft oval clean-shaven youthful face, restless uneasy eyes, black Qin imperial ribboned flat-ridge crown simpler than 秦始皇’s heavy beaded *mianguan*, muted dark-crimson and dull ochre imperial robe over charcoal inner tunic. Cool drafty palace dusk. Unmistakably younger and weaker than 秦始皇 and distinct from 趙高. |
| 3 | `ziying.jpg` | 子嬰 / Ziying | Last Qin ruler (30s), leaner more careworn face than 胡亥, short neat dark beard, simpler Qin royal cap without imperial tassels of the First Emperor, muted ash-crimson robe. Xianyang gate dusk. Distinct from 秦二世 (younger, clean-shaven, dull ochre) and from 劉邦 (red robe, Han founding look comes later). Classroom-safe, no gore. |

### Ready-to-paste Nano Banana prompts — Batch 1

**`zhao-gao.jpg`**

```text
Hong Kong manhua 港漫 historical portrait, 480x600, 4:5, RGB baseline JPEG. Solo head-and-shoulders three-quarter portrait of Zhao Gao, late-Qin court official in his 40s or 50s: narrow pale face, hooded watchful eyes, completely clean-shaven, tall austere black Qin pleated official cap, dark slate-plum and black court robe with a narrow bronze sash, hands folded inside sleeves. Shadowed Xianyang corridor lamp glow, uncluttered background. Bold black ink linework, hatching, ink-wash shading, muted parchment-slate-ochre-crimson palette. Strictly text-free: no Chinese characters, no English letters, no seals, no watermarks, no borders. Distinct from a bearded Qin chancellor and from a soft young emperor.
```

**`qin-er-shi.jpg`**

```text
Hong Kong manhua 港漫 historical portrait, 480x600, 4:5, RGB baseline JPEG. Solo head-and-shoulders three-quarter portrait of Qin Er Shi Huhai, sheltered second Qin emperor in his early 20s: slightly soft oval clean-shaven youthful face, restless uneasy eyes, black Qin imperial ribboned flat-ridge crown simpler than a First Emperor beaded crown, muted dark-crimson and dull ochre imperial robe over a charcoal inner tunic. Cool drafty palace dusk, uncluttered background. Bold black ink linework, hatching, ink-wash shading, muted historical palette. Strictly text-free: no Chinese characters, no English letters, no seals, no watermarks, no borders. Younger and weaker than Qin Shi Huang; distinct from a sharp middle-aged clean-shaven court official.
```

**`ziying.jpg`**

```text
Hong Kong manhua 港漫 historical portrait, 480x600, 4:5, RGB baseline JPEG. Solo head-and-shoulders three-quarter portrait of Ziying, last Qin ruler in his 30s: lean careworn face, short neat dark beard, simpler Qin royal cap without First Emperor tassels, muted ash-crimson robe. Xianyang gate dusk, uncluttered background. Bold black ink linework, hatching, ink-wash shading, muted historical palette. Strictly text-free: no Chinese characters, no English letters, no seals, no watermarks, no borders. Distinct from clean-shaven young Huhai and from Liu Bang. Classroom-safe, no gore.
```

---

## Batch 2: 西漢 (Western Han) — 3 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 4 | `zhufu-yan.jpg` | 主父偃 / Zhufu Yan | Incisive Western Han political strategist (40s–50s), lean keen-featured face, alert shrewd eyes, neat medium dark beard with subtle grey, Han dark cloth scholar cap, muted bronze-olive and indigo long court robe, holding a tied bundle of completely blank bamboo slips. Soft Chang’an study daylight. Distinct from 董仲舒 (calm cream-slate Confucian) and 漢武帝 (imperial crimson-gold *mianguan*). |
| 5 | `zheng-ji.jpg` | 鄭吉 / Zheng Ji | Seasoned Western Han frontier general and first Protector-General (40s–50s), wind-bronzed rugged face, steady loyal eyes, trimmed dark salt-and-pepper beard, practical Han dark iron-and-leather frontier officer cap, dusty ochre-brown-and-iron lamellar armour with a heavy travel cloak. Arid oasis wall and hazy mountains. Distinct from 班超 (later Eastern Han) and 張騫 (envoy robes). |
| 6 | `emperor-xuan-han.jpg` | 漢宣帝 / Emperor Xuan of Han | Western Han emperor (30s), composed narrower face, short neat dark beard, Han imperial cap quieter than 漢武帝’s gold-embroidered look, muted black-and-crimson restoration-era robes. Chang’an hall, cooler daylight. Distinct from 漢武帝 (heavier commanding 40s–50s) and from 漢元帝. |

### Ready-to-paste Nano Banana prompts — Batch 2

**`zhufu-yan.jpg`**

```text
Hong Kong manhua 港漫 historical portrait, 480x600, 4:5, RGB baseline JPEG. Solo head-and-shoulders three-quarter portrait of Zhufu Yan, Western Han policy strategist in his 40s or 50s: lean keen-featured face, alert shrewd eyes, neat medium dark beard with subtle grey, dark Han cloth scholar cap, muted bronze-olive and indigo long court robe, holding a tied bundle of completely blank bamboo slips with no writing. Soft Chang'an study daylight, uncluttered background. Bold black ink linework, hatching, ink-wash shading, muted historical palette. Strictly text-free: no Chinese characters, no English letters, no seals, no watermarks, no borders. Distinct from Dong Zhongshu and from Emperor Wu of Han.
```

**`zheng-ji.jpg`**

```text
Hong Kong manhua 港漫 historical portrait, 480x600, 4:5, RGB baseline JPEG. Solo head-and-shoulders three-quarter portrait of Zheng Ji, first Protector-General of the Western Regions in his 40s or 50s: wind-bronzed rugged face, steady loyal eyes, trimmed dark salt-and-pepper beard, practical Han dark iron-and-leather frontier officer cap, dusty ochre-brown and iron lamellar armour with a heavy travel cloak. Arid oasis wall and hazy mountains, uncluttered background. Bold black ink linework, hatching, ink-wash shading, muted historical palette. Strictly text-free: no Chinese characters, no English letters, no seals, no watermarks, no borders. Distinct from Ban Chao and from Zhang Qian.
```

**`emperor-xuan-han.jpg`**

```text
Hong Kong manhua 港漫 historical portrait, 480x600, 4:5, RGB baseline JPEG. Solo head-and-shoulders three-quarter portrait of Emperor Xuan of Han in his 30s: composed narrower face, short neat dark beard, Han imperial cap quieter than Emperor Wu's gold-embroidered look, muted black-and-crimson robes. Chang'an hall cooler daylight, uncluttered background. Bold black ink linework, hatching, ink-wash shading, muted historical palette. Strictly text-free: no Chinese characters, no English letters, no seals, no watermarks, no borders. Distinct from the heavier commanding face of Emperor Wu.
```

---

## Batch 3: 東漢 (Eastern Han) — 3 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 7 | `emperor-huan-han.jpg` | 漢桓帝 / Emperor Huan of Han | Eastern Han emperor (late 20s), youthful tense face, light neat moustache, Han imperial cap, muted gold-and-crimson court robe quieter than Western Han founders. Dim Luoyang inner hall. Distinct from 漢和帝 and from 梁冀. |
| 8 | `liang-ji.jpg` | 梁冀 / Liang Ji | Overbearing Eastern Han consort-clan General-in-Chief (40s), heavy arrogant face, sharp downward brows, dense sculpted black moustache and short beard, tall ornate black-and-bronze Han noble official cap, opulent dark crimson-burgundy and antique-gold silk court robe over a partial lacquer-iron shoulder guard. Dim Luoyang grand hall shadow. Distinct from 霍光 (austere Western Han regent) and 李膺 (lean frugal censor). Classroom-safe, no suicide, no gore. |
| 9 | `li-ying.jpg` | 李膺 / Li Ying | Upright Eastern Han literati official (50s), spare resolute face, calm piercing eyes, neat long silver-flecked beard, understated tall dark Han literati cap, austere bleached-parchment and muted slate-blue scholar robe holding a plain blank memorial tablet. Overcast grey Luoyang academy haze. Distinct from 梁冀 (heavy crimson-gold) and 蔡倫 (clean-shaven artisan). Classroom-safe, no prison gore. |

### Ready-to-paste Nano Banana prompts — Batch 3

**`emperor-huan-han.jpg`**

```text
Hong Kong manhua 港漫 historical portrait, 480x600, 4:5, RGB baseline JPEG. Solo head-and-shoulders three-quarter portrait of Emperor Huan of Han in his late 20s: youthful tense face, light neat moustache, Han imperial cap, muted gold-and-crimson court robe. Dim Luoyang inner hall, uncluttered background. Bold black ink linework, hatching, ink-wash shading, muted historical palette. Strictly text-free: no Chinese characters, no English letters, no seals, no watermarks, no borders. Distinct from Emperor He of Han and from Liang Ji.
```

**`liang-ji.jpg`**

```text
Hong Kong manhua 港漫 historical portrait, 480x600, 4:5, RGB baseline JPEG. Solo head-and-shoulders three-quarter portrait of Liang Ji, Eastern Han consort-clan General-in-Chief in his 40s: heavy arrogant face, sharp downward brows, dense sculpted black moustache and short beard, tall ornate black-and-bronze Han noble official cap, opulent dark crimson-burgundy and antique-gold silk court robe over a partial lacquer-iron shoulder guard. Dim Luoyang grand hall shadow, uncluttered background. Bold black ink linework, hatching, ink-wash shading, muted historical palette. Strictly text-free: no Chinese characters, no English letters, no seals, no watermarks, no borders. Distinct from Huo Guang and from Li Ying. Classroom-safe, no gore.
```

**`li-ying.jpg`**

```text
Hong Kong manhua 港漫 historical portrait, 480x600, 4:5, RGB baseline JPEG. Solo head-and-shoulders three-quarter portrait of Li Ying, Eastern Han literati official in his 50s: spare resolute face, calm piercing eyes, neat long silver-flecked beard, understated tall dark Han literati cap, austere bleached-parchment and muted slate-blue scholar robe holding a plain blank memorial tablet with no writing. Overcast grey Luoyang academy haze, uncluttered background. Bold black ink linework, hatching, ink-wash shading, muted historical palette. Strictly text-free: no Chinese characters, no English letters, no seals, no watermarks, no borders. Distinct from Liang Ji and from Cai Lun. Classroom-safe, no prison gore.
```

---

## Distinction checklist (same event)

- 趙高 ≠ 李斯 ≠ 秦二世: clean-shaven pale official / bearded chancellor / soft young emperor.
- 子嬰 ≠ 秦二世 ≠ 劉邦: careworn last Qin ruler / younger Huhai / Han leader in a red robe.
- 主父偃 ≠ 漢武帝 ≠ 董仲舒: keen olive-indigo strategist / imperial *mianguan* / cream-slate academy scholar.
- 鄭吉 ≠ 漢宣帝 ≠ 漢武帝: frontier armour / quieter 30s emperor / heavier Wu imperial look.
- 漢桓帝 ≠ 梁冀 ≠ 李膺: youthful tense emperor / heavy crimson-gold consort general / spare silver-bearded literati.

Also keep 趙高 distinct from 蔡倫, 鄭吉 distinct from 班超 and 張騫, 漢宣帝 distinct from 漢元帝, and 漢桓帝 distinct from 漢和帝.

## Prompt-log reminder

For each generated file, record filename, date (HKT), generator/model, and the exact verbatim prompt in `docs/art-prompts/portraits/s1-qin-han-gaps-portraits-prompts-log.md`.
