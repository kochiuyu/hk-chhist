GitHub branch and prompt-logging conventions: [`docs/art-prompts/README.md`](../README.md).

# Antigravity Portrait Generation Spec — S1 Western Regions expansion (1 portrait)

**Handoff for Antigravity**

- Commit the portrait to branch `art/s1-western-regions-expansion-portraits`. Never push to `main`.
- Save the file to `public/images/figures/gan-ying.jpg`.
- Log the verbatim prompt in `docs/art-prompts/portraits/s1-western-regions-expansion-portraits-prompts-log.md`.
- Match the unified Hong Kong manhua (`港漫`) ink-wash style already used for the S1 portraits on `main`.

`gan-ying` is already wired in `src/data/s1/figures.json` with `"portrait": null`. After the JPEG exists, set the matching `portrait` object. Do not invent extra figure IDs. Reuse every Western Regions face already on `main`.

## Technical contract

- **Size:** `480×600` px, 4:5 vertical portrait
- **Format:** RGB baseline JPEG, quality ~90, `progressive=False`
- **Path:** `public/images/figures/gan-ying.jpg`
- **Zero text, watermarks, or borders.** No Chinese characters, English labels, seals, or writing on maps, scrolls, bamboo slips, banners, coins, or tablets.

## Event-to-Figure table

| S1 event / topic | Figure in this spec | Visual job |
| --- | --- | --- |
| 甘英奉命出使大秦 (`western-regions-97`) | 甘英 | Eastern Han envoy sent west by 班超; distinct from 班超 and 張騫 |

Reuse, do not redraw: `zhang-qian`, `ban-chao`, `zheng-ji`, `emperor-wu`, `emperor-xuan-han`.

## Shared Art Style

- **Style:** Traditional Hong Kong manhua (港漫) historical comic illustration — bold, crisp black ink brushwork linework with expressive hatching, dramatic ink-wash shading, and a muted, painterly historical colour palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade).
- **Framing:** Head-and-shoulders to chest-up three-quarter portrait, centred with headroom, facing slightly left or right.
- **Background:** Simple atmospheric painterly backdrop — uncluttered so the silhouette reads clearly at thumbnail size.
- **Strict Rules:**
  - **NO text, NO Chinese characters, NO English labels, NO watermarks, NO borders or frames.**
  - Maps, scrolls, bamboo slips, banners, coins, and tablets must stay blank of writing, seals, and symbols.
  - **Visual distinction:** Every character must have a clearly distinct face shape, age, facial hair, headgear, and robe colour so no two figures in the same era look like the same person.
  - Keep the figure a **single solo portrait**.
  - Do not copy existing S1 portraits. 張騫, 班超, 鄭吉, 漢武帝, and 漢宣帝 already have canonical faces.

## Portrait

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 1 | `gan-ying.jpg` | 甘英 / Gan Ying | Eastern Han envoy (30s), leaner clerk-envoy face, short neat beard, travel-worn dark Han cloth cap quieter than 張騫’s windblown look, muted slate-blue and ochre travel robe with a light cloak, holding a blank wooden tally without writing. Distant arid coast haze suggesting the Persian Gulf approach, not a Roman city. Distinct from 班超 (armoured scholar-general, sharp jaw, frontier beacon) and 張騫 (Western Han envoy with jie staff and yak-tail tassels). |

### Ready-to-paste Nano Banana prompt

**`gan-ying.jpg`**

```text
Hong Kong manhua 港漫 historical portrait, 480x600, 4:5, RGB baseline JPEG. Solo head-and-shoulders three-quarter portrait of Gan Ying, Eastern Han envoy in his 30s: lean clerk-envoy face, short neat beard, travel-worn dark Han cloth cap, muted slate-blue and ochre travel robe with a light cloak, holding a completely blank wooden tally with no writing. Distant arid coast haze, uncluttered background, no city labels. Bold black ink linework, hatching, ink-wash shading, muted parchment-slate-ochre-crimson palette. Strictly text-free: no Chinese characters, no English letters, no seals, no watermarks, no borders. Distinct from Ban Chao in lamellar armour and from Zhang Qian holding a jie staff with yak-tail tassels.
```

After the JPEG exists, set:

```json
"portrait": {
  "file": "images/figures/gan-ying.jpg",
  "width": 480,
  "height": 600,
  "alt": {
    "zh-HK": "港漫畫像：甘英戴漢代旅行冠，着青灰與赭色行袍，手持空白木符，立於西行海岸薄霧前。",
    "zh-CN": "港漫画像：甘英戴汉代旅行冠，着青灰与赭色行袍，手持空白木符，立于西行海岸薄雾前。",
    "en": "Comic portrait of Gan Ying in a Han travel cap and slate-and-ochre travelling robes, holding a blank wooden tally before a hazy western coast."
  }
}
```
