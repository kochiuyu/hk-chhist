# S1 Qin–Han Comic Gaps Historical Figure Portraits — Prompt Log

- **Spec:** [`s1-qin-han-gaps-portraits-spec.md`](./s1-qin-han-gaps-portraits-spec.md) (Batches 1–3, 9 portraits)
- **Date (HKT):** `2026-12-30` (UTC+8)
- **Output Path:** `public/images/figures/<id>.jpg` (`480×600` px, 4:5 vertical baseline RGB JPEG, quality `90`)
- **Generator / Model:** Antigravity `generate_image` (`AspectRatio: "3:4"`, text-to-image, no reference images)
- **Post-Processing:** Python Pillow — top-weighted 4:5 center crop (`y_frac` noted per file to preserve crown/cap headroom), resized with `Image.Resampling.LANCZOS` to `480×600`, converted to `RGB`, saved as baseline JPEG (`quality=90, optimize=True, progressive=False`).

---

## Batch 1: 秦末 (Late Qin) — 3 Portraits

### 1. `public/images/figures/zhao-gao.jpg` — 趙高 / Zhao Gao
- **Filename:** `zhao-gao.jpg`
- **Date (HKT):** `2026-12-30 17:29 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `y_frac=0.10`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Hong Kong manhua 港漫 historical portrait, 480x600, 4:5, RGB baseline JPEG. Solo head-and-shoulders three-quarter portrait of Zhao Gao, late-Qin court official in his 40s or 50s: narrow pale face, hooded watchful eyes, completely clean-shaven, tall austere black Qin pleated official cap, dark slate-plum and black court robe with a narrow bronze sash, hands folded inside sleeves. Shadowed Xianyang corridor lamp glow, uncluttered background. Bold black ink linework, hatching, ink-wash shading, muted parchment-slate-ochre-crimson palette. Strictly text-free: no Chinese characters, no English letters, no seals, no watermarks, no borders. Distinct from a bearded Qin chancellor and from a soft young emperor.
```

### 2. `public/images/figures/qin-er-shi.jpg` — 秦二世（胡亥） / Qin Er Shi (Huhai)
- **Filename:** `qin-er-shi.jpg`
- **Date (HKT):** `2026-12-30 17:29 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `y_frac=0.05`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Hong Kong manhua 港漫 historical portrait, 480x600, 4:5, RGB baseline JPEG. Solo head-and-shoulders three-quarter portrait of Qin Er Shi Huhai, sheltered second Qin emperor in his early 20s: slightly soft oval clean-shaven youthful face, restless uneasy eyes, black Qin imperial ribboned flat-ridge crown simpler than a First Emperor beaded crown, muted dark-crimson and dull ochre imperial robe over a charcoal inner tunic. Cool drafty palace dusk, uncluttered background. Bold black ink linework, hatching, ink-wash shading, muted historical palette. Strictly text-free: no Chinese characters, no English letters, no seals, no watermarks, no borders. Younger and weaker than Qin Shi Huang; distinct from a sharp middle-aged clean-shaven court official.
```

### 3. `public/images/figures/ziying.jpg` — 子嬰 / Ziying
- **Filename:** `ziying.jpg`
- **Date (HKT):** `2026-12-30 17:29 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `y_frac=0.15`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Hong Kong manhua 港漫 historical portrait, 480x600, 4:5, RGB baseline JPEG. Solo head-and-shoulders three-quarter portrait of Ziying, last Qin ruler in his 30s: lean careworn face, short neat dark beard, simpler Qin royal cap without First Emperor tassels, muted ash-crimson robe. Xianyang gate dusk, uncluttered background. Bold black ink linework, hatching, ink-wash shading, muted historical palette. Strictly text-free: no Chinese characters, no English letters, no seals, no watermarks, no borders. Distinct from clean-shaven young Huhai and from Liu Bang. Classroom-safe, no gore.
```

---

## Batch 2: 西漢 (Western Han) — 3 Portraits

### 4. `public/images/figures/zhufu-yan.jpg` — 主父偃 / Zhufu Yan
- **Filename:** `zhufu-yan.jpg`
- **Date (HKT):** `2026-12-30 17:30 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `y_frac=0.10`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Hong Kong manhua 港漫 historical portrait, 480x600, 4:5, RGB baseline JPEG. Solo head-and-shoulders three-quarter portrait of Zhufu Yan, Western Han policy strategist in his 40s or 50s: lean keen-featured face, alert shrewd eyes, neat medium dark beard with subtle grey, dark Han cloth scholar cap, muted bronze-olive and indigo long court robe, holding a tied bundle of completely blank bamboo slips with no writing. Soft Chang'an study daylight, uncluttered background. Bold black ink linework, hatching, ink-wash shading, muted historical palette. Strictly text-free: no Chinese characters, no English letters, no seals, no watermarks, no borders. Distinct from Dong Zhongshu and from Emperor Wu of Han.
```

### 5. `public/images/figures/zheng-ji.jpg` — 鄭吉 / Zheng Ji
- **Filename:** `zheng-ji.jpg`
- **Date (HKT):** `2026-12-30 17:30 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `y_frac=0.10`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Hong Kong manhua 港漫 historical portrait, 480x600, 4:5, RGB baseline JPEG. Solo head-and-shoulders three-quarter portrait of Zheng Ji, first Protector-General of the Western Regions in his 40s or 50s: wind-bronzed rugged face, steady loyal eyes, trimmed dark salt-and-pepper beard, practical Han dark iron-and-leather frontier officer cap, dusty ochre-brown and iron lamellar armour with a heavy travel cloak. Arid oasis wall and hazy mountains, uncluttered background. Bold black ink linework, hatching, ink-wash shading, muted historical palette. Strictly text-free: no Chinese characters, no English letters, no seals, no watermarks, no borders. Distinct from Ban Chao and from Zhang Qian.
```

### 6. `public/images/figures/emperor-xuan-han.jpg` — 漢宣帝 / Emperor Xuan of Han
- **Filename:** `emperor-xuan-han.jpg`
- **Date (HKT):** `2026-12-30 17:30 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `y_frac=0.00`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Hong Kong manhua 港漫 historical portrait, 480x600, 4:5, RGB baseline JPEG. Solo head-and-shoulders three-quarter portrait of Emperor Xuan of Han in his 30s: composed narrower face, short neat dark beard, Han imperial cap quieter than Emperor Wu's gold-embroidered look, muted black-and-crimson robes. Chang'an hall cooler daylight, uncluttered background. Bold black ink linework, hatching, ink-wash shading, muted historical palette. Strictly text-free: no Chinese characters, no English letters, no seals, no watermarks, no borders. Distinct from the heavier commanding face of Emperor Wu.
```

---

## Batch 3: 東漢 (Eastern Han) — 3 Portraits

### 7. `public/images/figures/emperor-huan-han.jpg` — 漢桓帝 / Emperor Huan of Han
- **Filename:** `emperor-huan-han.jpg`
- **Date (HKT):** `2026-12-30 17:30 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `y_frac=0.00`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Hong Kong manhua 港漫 historical portrait, 480x600, 4:5, RGB baseline JPEG. Solo head-and-shoulders three-quarter portrait of Emperor Huan of Han in his late 20s: youthful tense face, light neat moustache, Han imperial cap, muted gold-and-crimson court robe. Dim Luoyang inner hall, uncluttered background. Bold black ink linework, hatching, ink-wash shading, muted historical palette. Strictly text-free: no Chinese characters, no English letters, no seals, no watermarks, no borders. Distinct from Emperor He of Han and from Liang Ji.
```

### 8. `public/images/figures/liang-ji.jpg` — 梁冀 / Liang Ji
- **Filename:** `liang-ji.jpg`
- **Date (HKT):** `2026-12-30 17:30 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `y_frac=0.05`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Hong Kong manhua 港漫 historical portrait, 480x600, 4:5, RGB baseline JPEG. Solo head-and-shoulders three-quarter portrait of Liang Ji, Eastern Han consort-clan General-in-Chief in his 40s: heavy arrogant face, sharp downward brows, dense sculpted black moustache and short beard, tall ornate black-and-bronze Han noble official cap, opulent dark crimson-burgundy and antique-gold silk court robe over a partial lacquer-iron shoulder guard. Dim Luoyang grand hall shadow, uncluttered background. Bold black ink linework, hatching, ink-wash shading, muted historical palette. Strictly text-free: no Chinese characters, no English letters, no seals, no watermarks, no borders. Distinct from Huo Guang and from Li Ying. Classroom-safe, no gore.
```

### 9. `public/images/figures/li-ying.jpg` — 李膺 / Li Ying
- **Filename:** `li-ying.jpg`
- **Date (HKT):** `2026-12-30 17:31 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `y_frac=0.10`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Hong Kong manhua 港漫 historical portrait, 480x600, 4:5, RGB baseline JPEG. Solo head-and-shoulders three-quarter portrait of Li Ying, Eastern Han literati official in his 50s: spare resolute face, calm piercing eyes, neat long silver-flecked beard, understated tall dark Han literati cap, austere bleached-parchment and muted slate-blue scholar robe holding a plain blank memorial tablet with no writing. Overcast grey Luoyang academy haze, uncluttered background. Bold black ink linework, hatching, ink-wash shading, muted historical palette. Strictly text-free: no Chinese characters, no English letters, no seals, no watermarks, no borders. Distinct from Liang Ji and from Cai Lun. Classroom-safe, no prison gore.
```
