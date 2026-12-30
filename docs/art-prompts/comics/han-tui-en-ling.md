# Comic panel spec — `han-tui-en-ling`

主父偃獻策與推恩令（公元前 127 年） / Zhufu Yan and the Decree of Extended Grace (127 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-qin-han-gaps-portraits-spec.md`](../portraits/s1-qin-han-gaps-portraits-spec.md). Workflow: [`docs/antigravity-comic-workflow.md`](../../antigravity-comic-workflow.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Generate any missing Qin–Han gap portraits from [`s1-qin-han-gaps-portraits-spec.md`](../portraits/s1-qin-han-gaps-portraits-spec.md) on `art/s1-qin-han-gaps-portraits` before this comic is drawn. Reuse every portrait already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/emperor-wu.jpg` — canonical emperor portrait
- `public/images/figures/zhufu-yan.jpg` — policy strategist — generate from the gap portrait spec first

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `emperor-wu` | 漢武帝 / Emperor Wu of Han | `public/images/figures/emperor-wu.jpg` | 採納推恩令 |
| `zhufu-yan` | 主父偃 / Zhufu Yan | `public/images/figures/zhufu-yan.jpg` | 提出推恩建議 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed and must look different from the mains and from one another.

## Exact JSON metadata

```json
{
  "id": "han-tui-en-ling",
  "grade": "s1",
  "periodId": "qin-han",
  "topicId": "han-politics-exchange",
  "section": "han-founding-wu",
  "timelineEventId": "han-founding-wu-127bc",
  "title": {
    "zh-HK": "主父偃獻策與推恩令（公元前 127 年）",
    "zh-CN": "主父偃献策与推恩令（公元前 127 年）",
    "en": "Zhufu Yan and the Decree of Extended Grace (127 BCE)"
  },
  "lead": {
    "zh-HK": "五格港漫，重溫七國之亂後王國仍大、主父偃建議推恩、武帝採納，以及封地逐代縮小。圖中對白為據史事推演的情境演繹。",
    "zh-CN": "五格港漫，重温七国之乱后王国仍大、主父偃建议推恩、武帝采纳，以及封地逐代缩小。图中对白为据史事推演的情境演绎。",
    "en": "Five panels follow large kingdoms after the Seven States revolt, Zhufu Yan’s proposal, Emperor Wu’s adoption of the decree, and domains shrinking across generations. Speech is dramatised from the historical situation."
  }
}
```



## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/han-tui-en-ling/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/han-tui-en-ling/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/han-tui-en-ling/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/han-tui-en-ling/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/han-tui-en-ling/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/han-tui-en-ling/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/han-tui-en-ling/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, seals, coins, plaques, oracle bones, and signs stay **blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, clerks, students) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
- Classroom-safe: no graphic gore. Crisis scenes may show closed curtains, smoke, dust, empty halls, or a surrendered seal with no writing.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.
- Chinese speech uses the six-dot ellipsis `……`. Never start a vertical column with punctuation.

These comics are not yet wired in `src/data/s1/comics.json`. Overlay JSON below is ready for Antigravity to paste after the JPEGs exist. Recheck nameplate stagger against the finished art.

## Historical grounding

Grounded in timeline `han-founding-wu-127bc` and the `han-founding-wu` case study. After the Seven States revolt, kingdoms could still pass large domains to one heir. In 127 BCE Emperor Wu adopted Zhufu Yan’s proposal: kings could share land among several sons as marquisates. Over generations kingdoms shrank and the centre found control easier.

## GitHub handoff

Generate this strip on wave branch `art/s1-qin-han-gaps-comics`, or on per-comic branch `art/comic-han-tui-en-ling` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-qin-han-gaps-prompts-log.md`. Never push to `main`. Do not generate images in the spec pull request.

---

## Panel 1 — 王國仍大 / Kingdoms still large

**File:** `public/images/comics/han-tui-en-ling/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 七國之亂平定後，諸侯王仍可把大片封地整份傳給繼承人。中央仍擔心諸王坐大。
**Story beat (zh-CN):** 七国之乱平定后，诸侯王仍可把大片封地整份传给继承人。中央仍担心诸王坐大。
**Story beat (en):** After the Seven States revolt, kings could still pass large domains intact to one heir. The centre still feared over-mighty kingdoms.

**Characters and references**

- 漢武帝 — `emperor-wu.jpg`.

**Dialogue / overlay cue:** Narration only. Map blank.

**Scene and staging (left / centre / right)**

- **Left:** blank regional map.
- **Right:** Emperor Wu.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Chang'an hall. Blank map with large unmarked regions. Emperor Wu matching portrait. Open wall. Match canonical portraits: public/images/figures/emperor-wu.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "kingdoms-still-large",
  "image": "images/comics/han-tui-en-ling/panel-01.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "地圖上王國範圍仍大，漢武帝在殿中沉思。地圖沒有文字。",
    "zh-CN": "地图上王国范围仍大，汉武帝在殿中沉思。地图没有文字。",
    "en": "A blank map still shows large kingdoms while Emperor Wu ponders in the hall. The map has no writing."
  },
  "narration": {
    "zh-HK": "七國之亂平定後，諸侯王仍可把大片封地整份傳給繼承人。中央仍擔心諸王坐大。",
    "zh-CN": "七国之乱平定后，诸侯王仍可把大片封地整份传给继承人。中央仍担心诸王坐大。",
    "en": "After the Seven States revolt, kings could still pass large domains intact to one heir. The centre still feared over-mighty kingdoms."
  },
  "caption": {
    "title": {
      "zh-HK": "削藩之後",
      "zh-CN": "削藩之后",
      "en": "After the revolt"
    },
    "text": {
      "zh-HK": "叛亂平定，並沒有自動解決王國過大的問題。",
      "zh-CN": "叛乱平定，并没有自动解决王国过大的问题。",
      "en": "Suppressing the revolt did not by itself solve the problem of large kingdoms."
    }
  },
  "nameplates": [
    {
      "figureId": "emperor-wu",
      "name": {
        "zh-HK": "漢武帝",
        "zh-CN": "汉武帝",
        "en": "Emperor Wu of Han"
      },
      "role": {
        "zh-HK": "憂王國大",
        "zh-CN": "忧王国大",
        "en": "Han emperor"
      }
    }
  ],
  "layout": {
    "chinese": {
      "narration": {
        "x": 2,
        "y": 1.6,
        "w": 74
      },
      "nameplates": [
        {
          "x": 2,
          "y": 62
        }
      ]
    },
    "english": {
      "narration": {
        "x": 2,
        "y": 1.8,
        "w": 96
      },
      "nameplates": [
        {
          "x": 2,
          "y": 78
        }
      ]
    }
  },
  "faceZones": [
    {
      "x": 28,
      "y": 30,
      "w": 8,
      "h": 14,
      "label": "emperor-wu"
    }
  ]
}
```

---

## Panel 2 — 主父偃獻策 / Zhufu Yan proposes

**File:** `public/images/comics/han-tui-en-ling/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 主父偃建議推行推恩令：諸侯王可把恩澤推及多個兒子，分出土地封侯。
**Story beat (zh-CN):** 主父偃建议推行推恩令：诸侯王可把恩泽推及多个儿子，分出土地封侯。
**Story beat (en):** Zhufu Yan proposed the decree of extended grace: kings could extend favour to several sons and grant them marquisates.

**Characters and references**

- 主父偃 — `zhufu-yan.jpg`.
- 漢武帝 — `emperor-wu.jpg`.

**Dialogue / overlay cue:** Optional bubble from Zhufu Yan.

**Scene and staging (left / centre / right)**

- **Left:** Zhufu Yan.
- **Right:** Emperor Wu.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Court audience. Zhufu Yan matching new portrait with blank slips. Emperor Wu matching portrait. Faces distinct. Open wall. Match canonical portraits: public/images/figures/zhufu-yan.jpg, public/images/figures/emperor-wu.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "zhufu-proposes",
  "image": "images/comics/han-tui-en-ling/panel-02.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "主父偃手持空白竹簡向漢武帝進言。畫面沒有任何文字。",
    "zh-CN": "主父偃手持空白竹简向汉武帝进言。画面没有任何文字。",
    "en": "Zhufu Yan presents blank bamboo slips to Emperor Wu. There is no writing."
  },
  "narration": {
    "zh-HK": "主父偃建議推行推恩令：諸侯王可把恩澤推及多個兒子，分出土地封侯。",
    "zh-CN": "主父偃建议推行推恩令：诸侯王可把恩泽推及多个儿子，分出土地封侯。",
    "en": "Zhufu Yan proposed the decree of extended grace: kings could extend favour to several sons and grant them marquisates."
  },
  "caption": {
    "title": {
      "zh-HK": "推恩建議",
      "zh-CN": "推恩建议",
      "en": "The proposal"
    },
    "text": {
      "zh-HK": "建議把分割封地說成推恩，而不是直接削奪。",
      "zh-CN": "建议把分割封地说成推恩，而不是直接削夺。",
      "en": "The proposal framed division as extended favour, not as a sudden seizure."
    }
  },
  "nameplates": [
    {
      "figureId": "zhufu-yan",
      "name": {
        "zh-HK": "主父偃",
        "zh-CN": "主父偃",
        "en": "Zhufu Yan"
      },
      "role": {
        "zh-HK": "獻策謀臣",
        "zh-CN": "献策谋臣",
        "en": "Han adviser"
      }
    },
    {
      "figureId": "emperor-wu",
      "name": {
        "zh-HK": "漢武帝",
        "zh-CN": "汉武帝",
        "en": "Emperor Wu of Han"
      },
      "role": {
        "zh-HK": "聽取建議",
        "zh-CN": "听取建议",
        "en": "Han emperor"
      }
    }
  ],
  "layout": {
    "chinese": {
      "narration": {
        "x": 2,
        "y": 1.6,
        "w": 74
      },
      "nameplates": [
        {
          "x": 2,
          "y": 62
        },
        {
          "x": 78,
          "y": 70
        }
      ],
      "bubbles": [
        {
          "x": 18,
          "y": 16,
          "w": 16,
          "tail": "right",
          "breakAt": 7
        }
      ]
    },
    "english": {
      "narration": {
        "x": 2,
        "y": 1.8,
        "w": 96
      },
      "nameplates": [
        {
          "x": 2,
          "y": 78
        },
        {
          "x": 78,
          "y": 84
        }
      ],
      "bubbles": [
        {
          "x": 8,
          "y": 18,
          "w": 36,
          "tail": "right"
        }
      ]
    }
  },
  "faceZones": [
    {
      "x": 28,
      "y": 30,
      "w": 8,
      "h": 14,
      "label": "zhufu-yan"
    },
    {
      "x": 68,
      "y": 32,
      "w": 8,
      "h": 14,
      "label": "emperor-wu"
    }
  ],
  "bubbles": [
    {
      "speaker": "zhufu-yan",
      "text": {
        "zh-HK": "令諸子分侯，王國自然變小……",
        "zh-CN": "令诸子分侯，王国自然变小……",
        "en": "Let the sons share marquisates, and the kingdoms will shrink of themselves…"
      }
    }
  ]
}
```

---

## Panel 3 — 武帝採納 / Emperor Wu adopts the decree

**File:** `public/images/comics/han-tui-en-ling/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 127 年，漢武帝採納主父偃建議，頒行推恩令。
**Story beat (zh-CN):** 公元前 127 年，汉武帝采纳主父偃建议，颁行推恩令。
**Story beat (en):** In 127 BCE Emperor Wu adopted Zhufu Yan’s proposal and issued the decree of extended grace.

**Characters and references**

- 漢武帝 — `emperor-wu.jpg`.
- 主父偃 — `zhufu-yan.jpg`.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** Emperor Wu with blank decree.
- **Side:** Zhufu Yan.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Decree scene. Emperor Wu and Zhufu Yan matching portraits. Blank edict. Open wall. Match canonical portraits: public/images/figures/emperor-wu.jpg, public/images/figures/zhufu-yan.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "decree-adopted",
  "image": "images/comics/han-tui-en-ling/panel-03.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "漢武帝頒下空白詔令，主父偃在側。畫面沒有任何文字。",
    "zh-CN": "汉武帝颁下空白诏令，主父偃在侧。画面没有任何文字。",
    "en": "Emperor Wu issues a blank decree with Zhufu Yan beside him. There is no writing."
  },
  "narration": {
    "zh-HK": "公元前 127 年，漢武帝採納主父偃建議，頒行推恩令。",
    "zh-CN": "公元前 127 年，汉武帝采纳主父偃建议，颁行推恩令。",
    "en": "In 127 BCE Emperor Wu adopted Zhufu Yan’s proposal and issued the decree of extended grace."
  },
  "caption": {
    "title": {
      "zh-HK": "推恩令頒行",
      "zh-CN": "推恩令颁行",
      "en": "Decree issued"
    },
    "text": {
      "zh-HK": "政策由謀臣提出，再由皇帝決定是否施行。",
      "zh-CN": "政策由谋臣提出，再由皇帝决定是否施行。",
      "en": "An adviser proposed the policy; the emperor decided to put it into force."
    }
  },
  "nameplates": [
    {
      "figureId": "emperor-wu",
      "name": {
        "zh-HK": "漢武帝",
        "zh-CN": "汉武帝",
        "en": "Emperor Wu of Han"
      },
      "role": {
        "zh-HK": "頒行推恩",
        "zh-CN": "颁行推恩",
        "en": "Han emperor"
      }
    },
    {
      "figureId": "zhufu-yan",
      "name": {
        "zh-HK": "主父偃",
        "zh-CN": "主父偃",
        "en": "Zhufu Yan"
      },
      "role": {
        "zh-HK": "建議獲採",
        "zh-CN": "建议获采",
        "en": "Han adviser"
      }
    }
  ],
  "layout": {
    "chinese": {
      "narration": {
        "x": 2,
        "y": 1.6,
        "w": 74
      },
      "nameplates": [
        {
          "x": 2,
          "y": 62
        },
        {
          "x": 78,
          "y": 70
        }
      ]
    },
    "english": {
      "narration": {
        "x": 2,
        "y": 1.8,
        "w": 96
      },
      "nameplates": [
        {
          "x": 2,
          "y": 78
        },
        {
          "x": 78,
          "y": 84
        }
      ]
    }
  },
  "faceZones": [
    {
      "x": 28,
      "y": 30,
      "w": 8,
      "h": 14,
      "label": "emperor-wu"
    },
    {
      "x": 68,
      "y": 32,
      "w": 8,
      "h": 14,
      "label": "zhufu-yan"
    }
  ]
}
```

---

## Panel 4 — 諸子分侯 / Younger sons receive fiefs

**File:** `public/images/comics/han-tui-en-ling/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 原本無權繼承王位的子弟，也可分得侯國。對他們來說，這是得益的機會。
**Story beat (zh-CN):** 原本无权继承王位的子弟，也可分得侯国。对他们来说，这是得益的机会。
**Story beat (en):** Sons who would not inherit the kingdom could now receive marquisates. For them this was a gain.

**Characters and references**

- Supporting: unnamed princes of varied ages. No named extra IDs.

**Dialogue / overlay cue:** Narration only. Tallies blank.

**Scene and staging (left / centre / right)**

- **Centre:** princes receiving grants.
- Blank tallies.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Kingdom courtyard. Varied princes with blank tallies. Open sky.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "younger-sons-gain",
  "image": "images/comics/han-tui-en-ling/panel-04.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "數名王子在王國庭中接受分封，各持空白符節。畫面沒有任何文字。",
    "zh-CN": "数名王子在王国庭中接受分封，各持空白符节。画面没有任何文字。",
    "en": "Several princes receive grants in a kingdom courtyard, each holding a blank tally. There is no writing."
  },
  "narration": {
    "zh-HK": "原本無權繼承王位的子弟，也可分得侯國。對他們來說，這是得益的機會。",
    "zh-CN": "原本无权继承王位的子弟，也可分得侯国。对他们来说，这是得益的机会。",
    "en": "Sons who would not inherit the kingdom could now receive marquisates. For them this was a gain."
  },
  "caption": {
    "title": {
      "zh-HK": "子弟得益",
      "zh-CN": "子弟得益",
      "en": "Sons gain land"
    },
    "text": {
      "zh-HK": "推恩令能推行，也因為它讓部分宗室子弟得到土地。",
      "zh-CN": "推恩令能推行，也因为它让部分宗室子弟得到土地。",
      "en": "The decree could be carried out partly because some royal sons gained land."
    }
  },
  "nameplates": [],
  "layout": {
    "chinese": {
      "narration": {
        "x": 2,
        "y": 1.6,
        "w": 74
      },
      "nameplates": []
    },
    "english": {
      "narration": {
        "x": 2,
        "y": 1.8,
        "w": 96
      },
      "nameplates": []
    }
  },
  "faceZones": [
    {
      "x": 28,
      "y": 30,
      "w": 8,
      "h": 14,
      "label": "crowd"
    }
  ]
}
```

---

## Panel 5 — 封地縮小 / Domains shrink

**File:** `public/images/comics/han-tui-en-ling/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 王國經過幾代分割，能供一位諸侯王調用的兵糧就少了，中央較易控制地方。
**Story beat (zh-CN):** 王国经过几代分割，能供一位诸侯王调用的兵粮就少了，中央较易控制地方。
**Story beat (en):** Over successive generations each king had fewer troops and supplies, and the centre found local control easier.

**Characters and references**

- Supporting: unnamed envoy and local lords.

**Dialogue / overlay cue:** Narration only. Map blank.

**Scene and staging (left / centre / right)**

- **Foreground:** blank map of smaller units.
- **Road:** envoy.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Later generation landscape. Smaller unmarked domains, envoy on the road. Open sky.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "kingdoms-shrink",
  "image": "images/comics/han-tui-en-ling/panel-05.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "同一片土地被分成多個較小侯國，長安使者在道上巡視。地圖沒有文字。",
    "zh-CN": "同一片土地被分成多个较小侯国，长安使者在道上巡视。地图没有文字。",
    "en": "The same land is split into smaller marquisates while a Chang’an envoy travels the road. The map has no writing."
  },
  "narration": {
    "zh-HK": "王國經過幾代分割，能供一位諸侯王調用的兵糧就少了，中央較易控制地方。",
    "zh-CN": "王国经过几代分割，能供一位诸侯王调用的兵粮就少了，中央较易控制地方。",
    "en": "Over successive generations each king had fewer troops and supplies, and the centre found local control easier."
  },
  "caption": {
    "title": {
      "zh-HK": "中央較易控制",
      "zh-CN": "中央较易控制",
      "en": "Centre gains leverage"
    },
    "text": {
      "zh-HK": "推恩令用漸進分割代替再次大規模削藩。",
      "zh-CN": "推恩令用渐进分割代替再次大规模削藩。",
      "en": "The decree used gradual division instead of another sweeping cut of the kingdoms."
    }
  },
  "nameplates": [],
  "layout": {
    "chinese": {
      "narration": {
        "x": 2,
        "y": 1.6,
        "w": 74
      },
      "nameplates": []
    },
    "english": {
      "narration": {
        "x": 2,
        "y": 1.8,
        "w": 96
      },
      "nameplates": []
    }
  },
  "faceZones": [
    {
      "x": 28,
      "y": 30,
      "w": 8,
      "h": 14,
      "label": "crowd"
    }
  ]
}
```

---

