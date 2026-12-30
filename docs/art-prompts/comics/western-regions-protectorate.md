# Comic panel spec — `western-regions-protectorate`

鄭吉與西域都護府設立（公元前 60 年） / Zheng Ji and the Protectorate of the Western Regions (60 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-qin-han-gaps-portraits-spec.md`](../portraits/s1-qin-han-gaps-portraits-spec.md). Workflow: [`docs/antigravity-comic-workflow.md`](../../antigravity-comic-workflow.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Generate any missing Qin–Han gap portraits from [`s1-qin-han-gaps-portraits-spec.md`](../portraits/s1-qin-han-gaps-portraits-spec.md) on `art/s1-qin-han-gaps-portraits` before this comic is drawn. Reuse every portrait already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/emperor-xuan-han.jpg` — Emperor Xuan — generate from the gap portrait spec first; do not use emperor-wu.jpg
- `public/images/figures/zheng-ji.jpg` — first Protector-General — generate from the gap portrait spec first

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `emperor-xuan-han` | 漢宣帝 / Emperor Xuan of Han | `public/images/figures/emperor-xuan-han.jpg` | 在位期間設西域都護 |
| `zheng-ji` | 鄭吉 / Zheng Ji | `public/images/figures/zheng-ji.jpg` | 首任西域都護 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed and must look different from the mains and from one another.

## Exact JSON metadata

```json
{
  "id": "western-regions-protectorate",
  "grade": "s1",
  "periodId": "qin-han",
  "topicId": "han-politics-exchange",
  "section": "western-regions",
  "timelineEventId": "western-regions-60bc",
  "title": {
    "zh-HK": "鄭吉與西域都護府設立（公元前 60 年）",
    "zh-CN": "郑吉与西域都护府设立（公元前 60 年）",
    "en": "Zheng Ji and the Protectorate of the Western Regions (60 BCE)"
  },
  "lead": {
    "zh-HK": "五格港漫，重溫漢使商旅往來綠洲、交通需要協調、漢宣帝時設西域都護，以及鄭吉協調駐軍與各國關係。漢武帝已卒，不出現於本篇。",
    "zh-CN": "五格港漫，重温汉使商旅往来绿洲、交通需要协调、汉宣帝时设西域都护，以及郑吉协调驻军与各国关系。汉武帝已卒，不出现于本篇。",
    "en": "Five panels follow envoys and traders among oasis states, the need to coordinate routes, the protectorate under Emperor Xuan, and Zheng Ji’s work with garrisons and local rulers. Emperor Wu had already died and does not appear."
  }
}
```

Do not use `emperor-wu.jpg`. Emperor Wu died in 87 BCE. The protectorate was established in 60 BCE under Emperor Xuan.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/western-regions-protectorate/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/western-regions-protectorate/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/western-regions-protectorate/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/western-regions-protectorate/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/western-regions-protectorate/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/western-regions-protectorate/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/western-regions-protectorate/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in timeline `western-regions-60bc` and the `western-regions` notes. Han envoys and traders crossed oasis states with different security needs. In 60 BCE Zheng Ji became Protector-General, coordinating garrisons and relations with oasis rulers to protect communication routes.

## GitHub handoff

Generate this strip on wave branch `art/s1-qin-han-gaps-comics`, or on per-comic branch `art/comic-western-regions-protectorate` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-qin-han-gaps-prompts-log.md`. Never push to `main`. Do not generate images in the spec pull request.

---

## Panel 1 — 綠洲往來 / Traffic among oases

**File:** `public/images/comics/western-regions-protectorate/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 漢使和商隊往來綠洲各國。一條路上要經過多個政權，安全和補給並不一致。
**Story beat (zh-CN):** 汉使和商队往来绿洲各国。一条路上要经过多个政权，安全和补给并不一致。
**Story beat (en):** Han envoys and traders moved among oasis states. One route crossed several powers, and safety and supplies were uneven.

**Characters and references**

- Supporting: unnamed envoys, traders and oasis people, varied faces and dress.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** camel train.
- **Background:** oasis town.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Tarim oasis road. Varied envoys and traders with camels. No writing on packs. Open sky.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "oasis-traffic",
  "image": "images/comics/western-regions-protectorate/panel-01.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "沙漠綠洲路上，漢使與商隊牽駝前行。畫面沒有任何文字。",
    "zh-CN": "沙漠绿洲路上，汉使与商队牵驼前行。画面没有任何文字。",
    "en": "Han envoys and a camel train move along an oasis road. There is no writing."
  },
  "narration": {
    "zh-HK": "漢使和商隊往來綠洲各國。一條路上要經過多個政權，安全和補給並不一致。",
    "zh-CN": "汉使和商队往来绿洲各国。一条路上要经过多个政权，安全和补给并不一致。",
    "en": "Han envoys and traders moved among oasis states. One route crossed several powers, and safety and supplies were uneven."
  },
  "caption": {
    "title": {
      "zh-HK": "西域交通",
      "zh-CN": "西域交通",
      "en": "Western routes"
    },
    "text": {
      "zh-HK": "絲路是多段路程接起來的網絡，不是一條由一人走完的路。",
      "zh-CN": "丝路是多段路程接起来的网络，不是一条由一人走完的路。",
      "en": "The routes formed a network of stages, not one road walked by a single traveller."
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

## Panel 2 — 防務不一 / Uneven security

**File:** `public/images/comics/western-regions-protectorate/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 各國防務和態度不同，單靠臨時出使，難以長期保障交通。
**Story beat (zh-CN):** 各国防务和态度不同，单靠临时出使，难以长期保障交通。
**Story beat (en):** Oasis states differed in defence and attitude. Occasional missions alone could not keep the routes secure for long.

**Characters and references**

- Supporting: unnamed envoy and oasis guards.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** envoy waiting.
- **Right:** oasis wall.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Oasis gate. Distinct envoy and guards. Blank gate plaque. Open sky.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "need-coordination",
  "image": "images/comics/western-regions-protectorate/panel-02.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "綠洲城主在城頭觀望，漢使在城下等待通行。畫面沒有任何文字。",
    "zh-CN": "绿洲城主在城头观望，汉使在城下等待通行。画面没有任何文字。",
    "en": "An oasis ruler watches from the wall while a Han envoy waits below for passage. There is no writing."
  },
  "narration": {
    "zh-HK": "各國防務和態度不同，單靠臨時出使，難以長期保障交通。",
    "zh-CN": "各国防务和态度不同，单靠临时出使，难以长期保障交通。",
    "en": "Oasis states differed in defence and attitude. Occasional missions alone could not keep the routes secure for long."
  },
  "caption": {
    "title": {
      "zh-HK": "需要協調",
      "zh-CN": "需要协调",
      "en": "Need to coordinate"
    },
    "text": {
      "zh-HK": "交通問題同時是外交問題和駐軍問題。",
      "zh-CN": "交通问题同时是外交问题和驻军问题。",
      "en": "Keeping the routes open was both a diplomatic problem and a garrison problem."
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

## Panel 3 — 都護設立 / Protectorate established

**File:** `public/images/comics/western-regions-protectorate/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 60 年，漢宣帝時朝廷設西域都護，鄭吉出任都護。
**Story beat (zh-CN):** 公元前 60 年，汉宣帝时朝廷设西域都护，郑吉出任都护。
**Story beat (en):** In 60 BCE, under Emperor Xuan, the court established the Protectorate of the Western Regions and appointed Zheng Ji.

**Characters and references**

- 漢宣帝 — `emperor-xuan-han.jpg`.
- 鄭吉 — `zheng-ji.jpg`.

**Dialogue / overlay cue:** Optional bubble from Emperor Xuan.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Xuan.
- **Right:** Zheng Ji.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Chang'an hall. Emperor Xuan and Zheng Ji matching new portraits, clearly distinct. Blank appointment tablet. Open wall. No Emperor Wu. Match canonical portraits: public/images/figures/emperor-xuan-han.jpg, public/images/figures/zheng-ji.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "protectorate-founded",
  "image": "images/comics/western-regions-protectorate/panel-03.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "漢宣帝在殿中任命鄭吉，鄭吉披甲受命。畫面沒有任何文字。",
    "zh-CN": "汉宣帝在殿中任命郑吉，郑吉披甲受命。画面没有任何文字。",
    "en": "Emperor Xuan appoints Zheng Ji in the hall; Zheng Ji receives the charge in armour. There is no writing."
  },
  "narration": {
    "zh-HK": "公元前 60 年，漢宣帝時朝廷設西域都護，鄭吉出任都護。",
    "zh-CN": "公元前 60 年，汉宣帝时朝廷设西域都护，郑吉出任都护。",
    "en": "In 60 BCE, under Emperor Xuan, the court established the Protectorate of the Western Regions and appointed Zheng Ji."
  },
  "caption": {
    "title": {
      "zh-HK": "常設官職",
      "zh-CN": "常设官职",
      "en": "A standing office"
    },
    "text": {
      "zh-HK": "都護是常設職務，不同於一次性的出使。",
      "zh-CN": "都护是常设职务，不同于一次性的出使。",
      "en": "The protectorate was a standing post, unlike a one-off mission."
    }
  },
  "nameplates": [
    {
      "figureId": "emperor-xuan-han",
      "name": {
        "zh-HK": "漢宣帝",
        "zh-CN": "汉宣帝",
        "en": "Emperor Xuan of Han"
      },
      "role": {
        "zh-HK": "設都護",
        "zh-CN": "设都护",
        "en": "Han emperor"
      }
    },
    {
      "figureId": "zheng-ji",
      "name": {
        "zh-HK": "鄭吉",
        "zh-CN": "郑吉",
        "en": "Zheng Ji"
      },
      "role": {
        "zh-HK": "受任都護",
        "zh-CN": "受任都护",
        "en": "Han protector"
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
      "label": "emperor-xuan-han"
    },
    {
      "x": 68,
      "y": 32,
      "w": 8,
      "h": 14,
      "label": "zheng-ji"
    }
  ],
  "bubbles": [
    {
      "speaker": "emperor-xuan-han",
      "text": {
        "zh-HK": "你去西域，協調駐軍與各國……",
        "zh-CN": "你去西域，协调驻军与各国……",
        "en": "Go west, coordinate the garrisons and the oasis states…"
      }
    }
  ]
}
```

---

## Panel 4 — 鄭吉協調 / Zheng Ji coordinates

**File:** `public/images/comics/western-regions-protectorate/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 鄭吉協調駐軍和各國關係，處理綠洲之間的防務和往來。
**Story beat (zh-CN):** 郑吉协调驻军和各国关系，处理绿洲之间的防务和往来。
**Story beat (en):** Zheng Ji coordinated garrisons and relations with local rulers, handling defence and movement among the oases.

**Characters and references**

- 鄭吉 — `zheng-ji.jpg`.
- Supporting: unnamed oasis envoys and Han soldiers.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Zheng Ji.
- **Right:** oasis envoys.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Western camp. Zheng Ji matching portrait. Distinct oasis envoys. Blank banners. Open sky. Match canonical portraits: public/images/figures/zheng-ji.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "zheng-coordinates",
  "image": "images/comics/western-regions-protectorate/panel-04.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "鄭吉在西域營壘與綠洲使者會面，漢兵在後。畫面沒有任何文字。",
    "zh-CN": "郑吉在西域营垒与绿洲使者会面，汉兵在后。画面没有任何文字。",
    "en": "Zheng Ji meets oasis envoys at a western camp, Han soldiers behind him. There is no writing."
  },
  "narration": {
    "zh-HK": "鄭吉協調駐軍和各國關係，處理綠洲之間的防務和往來。",
    "zh-CN": "郑吉协调驻军和各国关系，处理绿洲之间的防务和往来。",
    "en": "Zheng Ji coordinated garrisons and relations with local rulers, handling defence and movement among the oases."
  },
  "caption": {
    "title": {
      "zh-HK": "駐軍與外交",
      "zh-CN": "驻军与外交",
      "en": "Garrisons and diplomacy"
    },
    "text": {
      "zh-HK": "都護既要管兵，也要維持與各國的往來。",
      "zh-CN": "都护既要管兵，也要维持与各国的往来。",
      "en": "The Protector-General had to manage troops and keep dealings with local states."
    }
  },
  "nameplates": [
    {
      "figureId": "zheng-ji",
      "name": {
        "zh-HK": "鄭吉",
        "zh-CN": "郑吉",
        "en": "Zheng Ji"
      },
      "role": {
        "zh-HK": "西域都護",
        "zh-CN": "西域都护",
        "en": "Han protector"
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
      "label": "zheng-ji"
    }
  ]
}
```

---

## Panel 5 — 保障交通 / Routes protected

**File:** `public/images/comics/western-regions-protectorate/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 都護設立後，漢廷較能保障西域交通。商旅和使者有了協調防務的中心。
**Story beat (zh-CN):** 都护设立后，汉廷较能保障西域交通。商旅和使者有了协调防务的中心。
**Story beat (en):** After the protectorate was set up, the Han court could better protect western communications. Traders and envoys had a centre for coordinating defence.

**Characters and references**

- 鄭吉 — `zheng-ji.jpg`.
- Supporting: unnamed caravan.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Foreground:** caravan.
- **Distance:** Zheng Ji at camp.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Oasis beacon and caravan. Zheng Ji matching portrait in distant camp. Open sky. Match canonical portraits: public/images/figures/zheng-ji.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "routes-protected",
  "image": "images/comics/western-regions-protectorate/panel-05.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "商隊在烽燧下通過綠洲，鄭吉在遠處營中。畫面沒有任何文字。",
    "zh-CN": "商队在烽燧下通过绿洲，郑吉在远处营中。画面没有任何文字。",
    "en": "A caravan passes an oasis beacon while Zheng Ji stands in a distant camp. There is no writing."
  },
  "narration": {
    "zh-HK": "都護設立後，漢廷較能保障西域交通。商旅和使者有了協調防務的中心。",
    "zh-CN": "都护设立后，汉廷较能保障西域交通。商旅和使者有了协调防务的中心。",
    "en": "After the protectorate was set up, the Han court could better protect western communications. Traders and envoys had a centre for coordinating defence."
  },
  "caption": {
    "title": {
      "zh-HK": "交通得護",
      "zh-CN": "交通得护",
      "en": "Communications guarded"
    },
    "text": {
      "zh-HK": "西域都護把出使、駐軍和商路連在同一套安排裏。",
      "zh-CN": "西域都护把出使、驻军和商路连在同一套安排里。",
      "en": "The protectorate linked missions, garrisons and trade routes in one arrangement."
    }
  },
  "nameplates": [
    {
      "figureId": "zheng-ji",
      "name": {
        "zh-HK": "鄭吉",
        "zh-CN": "郑吉",
        "en": "Zheng Ji"
      },
      "role": {
        "zh-HK": "保障交通",
        "zh-CN": "保障交通",
        "en": "Han protector"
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
      "label": "zheng-ji"
    }
  ]
}
```

---

