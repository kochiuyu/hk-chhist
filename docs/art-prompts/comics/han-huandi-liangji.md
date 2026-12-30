# Comic panel spec — `han-huandi-liangji`

漢桓帝聯宦官誅梁冀（公元 159 年） / Emperor Huan and the Eunuchs Remove Liang Ji (159 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-qin-han-gaps-portraits-spec.md`](../portraits/s1-qin-han-gaps-portraits-spec.md). Workflow: [`docs/antigravity-comic-workflow.md`](../../antigravity-comic-workflow.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Generate any missing Qin–Han gap portraits from [`s1-qin-han-gaps-portraits-spec.md`](../portraits/s1-qin-han-gaps-portraits-spec.md) on `art/s1-qin-han-gaps-portraits` before this comic is drawn. Reuse every portrait already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/emperor-huan-han.jpg` — Emperor Huan — generate from the gap portrait spec first
- `public/images/figures/liang-ji.jpg` — consort-clan general — generate from the gap portrait spec first

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `emperor-huan-han` | 漢桓帝 / Emperor Huan of Han | `public/images/figures/emperor-huan-han.jpg` | 聯合宦官除去梁冀 |
| `liang-ji` | 梁冀 / Liang Ji | `public/images/figures/liang-ji.jpg` | 控制朝政的外戚大將軍 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed and must look different from the mains and from one another.

## Exact JSON metadata

```json
{
  "id": "han-huandi-liangji",
  "grade": "s1",
  "periodId": "qin-han",
  "topicId": "han-politics-exchange",
  "section": "consort-eunuch",
  "timelineEventId": "consort-eunuch-159",
  "title": {
    "zh-HK": "漢桓帝聯宦官誅梁冀（公元 159 年）",
    "zh-CN": "汉桓帝联宦官诛梁冀（公元 159 年）",
    "en": "Emperor Huan and the Eunuchs Remove Liang Ji (159 CE)"
  },
  "lead": {
    "zh-HK": "五格港漫，重溫梁冀控制朝政、桓帝難以調動外廷、宮中聯絡宦官、公元 159 年除去梁冀，以及宦官其後掌權。圖中對白為據史事推演的情境演繹。",
    "zh-CN": "五格港漫，重温梁冀控制朝政、桓帝难以调动外廷、宫中联络宦官、公元 159 年除去梁冀，以及宦官其后掌权。图中对白为据史事推演的情境演绎。",
    "en": "Five panels follow Liang Ji’s control of court business, Emperor Huan’s difficulty using the outer court, secret contact with eunuchs, Liang’s removal in 159 CE, and the eunuchs’ later power. Speech is dramatised from the historical situation."
  }
}
```



## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/han-huandi-liangji/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/han-huandi-liangji/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/han-huandi-liangji/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/han-huandi-liangji/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/han-huandi-liangji/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/han-huandi-liangji/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/han-huandi-liangji/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in timeline `consort-eunuch-159` and the `consort-eunuch` case study. Liang Ji dominated court business. Emperor Huan secretly enlisted palace eunuchs. In 159 CE imperial forces surrounded Liang’s residence and he died. The eunuchs received titles and became a new centre of power. Classroom-safe: no suicide scene, no gore.

## GitHub handoff

Generate this strip on wave branch `art/s1-qin-han-gaps-comics`, or on per-comic branch `art/comic-han-huandi-liangji` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-qin-han-gaps-prompts-log.md`. Never push to `main`. Do not generate images in the spec pull request.

---

## Panel 1 — 梁冀專權 / Liang Ji dominates

**File:** `public/images/comics/han-huandi-liangji/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 東漢大將軍梁冀是外戚，親屬多人身居要職，控制朝政。
**Story beat (zh-CN):** 东汉大将军梁冀是外戚，亲属多人位居要职，控制朝政。
**Story beat (en):** Liang Ji, Eastern Han general-in-chief and imperial relative, placed kinsmen in key posts and dominated court business.

**Characters and references**

- 梁冀 — `liang-ji.jpg`.
- Supporting: unnamed officials, varied ages.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** Liang Ji.
- Officials below.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Luoyang hall. Liang Ji matching new portrait. Varied officials. Open wall. Match canonical portraits: public/images/figures/liang-ji.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "liang-dominates",
  "image": "images/comics/han-huandi-liangji/panel-01.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "梁冀坐於洛陽殿側，百官在下。畫面沒有任何文字。",
    "zh-CN": "梁冀坐于洛阳殿侧，百官在下。画面没有任何文字。",
    "en": "Liang Ji sits to the side of a Luoyang hall while officials stand below. There is no writing."
  },
  "narration": {
    "zh-HK": "東漢大將軍梁冀是外戚，親屬多人身居要職，控制朝政。",
    "zh-CN": "东汉大将军梁冀是外戚，亲属多人位居要职，控制朝政。",
    "en": "Liang Ji, Eastern Han general-in-chief and imperial relative, placed kinsmen in key posts and dominated court business."
  },
  "caption": {
    "title": {
      "zh-HK": "外戚掌權",
      "zh-CN": "外戚掌权",
      "en": "Consort power"
    },
    "text": {
      "zh-HK": "外戚靠親屬關係接近權力中心。",
      "zh-CN": "外戚靠亲属关系接近权力中心。",
      "en": "Consort clans reached power through family ties to the throne."
    }
  },
  "nameplates": [
    {
      "figureId": "liang-ji",
      "name": {
        "zh-HK": "梁冀",
        "zh-CN": "梁冀",
        "en": "Liang Ji"
      },
      "role": {
        "zh-HK": "外戚大將軍",
        "zh-CN": "外戚大将军",
        "en": "Consort general"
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
      "label": "liang-ji"
    }
  ]
}
```

---

## Panel 2 — 桓帝受制 / Emperor Huan constrained

**File:** `public/images/comics/han-huandi-liangji/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 桓帝難以直接調動外廷。梁氏耳目眾多，秘密部署容易外洩。
**Story beat (zh-CN):** 桓帝难以直接调动外廷。梁氏耳目众多，秘密部署容易外泄。
**Story beat (en):** Emperor Huan could hardly use the outer court freely. Liang’s watchers were many, and secret plans leaked easily.

**Characters and references**

- 漢桓帝 — `emperor-huan-han.jpg`.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** Emperor Huan.
- Window toward guarded courtyard.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Inner Luoyang hall. Emperor Huan matching portrait. Distant guards. Open shadow at top. Match canonical portraits: public/images/figures/emperor-huan-han.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "huan-constrained",
  "image": "images/comics/han-huandi-liangji/panel-02.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "漢桓帝在內殿沉思，窗外有梁府方向的守衛。畫面沒有任何文字。",
    "zh-CN": "汉桓帝在内殿沉思，窗外有梁府方向的守卫。画面没有任何文字。",
    "en": "Emperor Huan ponders in an inner hall while guards toward the Liang residence stand outside. There is no writing."
  },
  "narration": {
    "zh-HK": "桓帝難以直接調動外廷。梁氏耳目眾多，秘密部署容易外洩。",
    "zh-CN": "桓帝难以直接调动外廷。梁氏耳目众多，秘密部署容易外泄。",
    "en": "Emperor Huan could hardly use the outer court freely. Liang’s watchers were many, and secret plans leaked easily."
  },
  "caption": {
    "title": {
      "zh-HK": "外廷難用",
      "zh-CN": "外廷难用",
      "en": "Outer court unsafe"
    },
    "text": {
      "zh-HK": "皇帝有名位，卻未必能自由指揮外朝大臣。",
      "zh-CN": "皇帝有名位，却未必能自由指挥外朝大臣。",
      "en": "The emperor held the title, yet could not freely command outer ministers."
    }
  },
  "nameplates": [
    {
      "figureId": "emperor-huan-han",
      "name": {
        "zh-HK": "漢桓帝",
        "zh-CN": "汉桓帝",
        "en": "Emperor Huan of Han"
      },
      "role": {
        "zh-HK": "受制皇帝",
        "zh-CN": "受制皇帝",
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
      "label": "emperor-huan-han"
    }
  ]
}
```

---

## Panel 3 — 密結宦官 / Secret pact with eunuchs

**File:** `public/images/comics/han-huandi-liangji/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 桓帝避開梁氏耳目，在宮中秘密聯絡宦官，準備收回權力。
**Story beat (zh-CN):** 桓帝避开梁氏耳目，在宫中秘密联络宦官，准备收回权力。
**Story beat (en):** Emperor Huan avoided Liang’s watchers and secretly contacted palace eunuchs in order to recover power.

**Characters and references**

- 漢桓帝 — `emperor-huan-han.jpg`.
- Supporting: unnamed eunuchs, clean-shaven, varied ages. Do not reuse Liang Ji’s face.

**Dialogue / overlay cue:** Optional bubble from Emperor Huan.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Huan.
- **Right:** distinct eunuchs.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Palace corridor night. Emperor Huan matching portrait. Distinct unnamed eunuchs. Open shadow. Match canonical portraits: public/images/figures/emperor-huan-han.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "secret-eunuchs",
  "image": "images/comics/han-huandi-liangji/panel-03.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "漢桓帝與數名宦官在宮廊低聲商議。宦官面貌各不相同。畫面沒有任何文字。",
    "zh-CN": "汉桓帝与数名宦官在宫廊低声商议。宦官面貌各不相同。画面没有任何文字。",
    "en": "Emperor Huan confers quietly with several eunuchs in a palace corridor. The eunuchs have distinct faces. There is no writing."
  },
  "narration": {
    "zh-HK": "桓帝避開梁氏耳目，在宮中秘密聯絡宦官，準備收回權力。",
    "zh-CN": "桓帝避开梁氏耳目，在宫中秘密联络宦官，准备收回权力。",
    "en": "Emperor Huan avoided Liang’s watchers and secretly contacted palace eunuchs in order to recover power."
  },
  "caption": {
    "title": {
      "zh-HK": "近臣可用",
      "zh-CN": "近臣可用",
      "en": "Attendants as allies"
    },
    "text": {
      "zh-HK": "宦官能接近皇帝，因此成為秘密傳令的渠道。",
      "zh-CN": "宦官能接近皇帝，因此成为秘密传令的渠道。",
      "en": "Eunuchs could approach the emperor, so they became a channel for secret orders."
    }
  },
  "nameplates": [
    {
      "figureId": "emperor-huan-han",
      "name": {
        "zh-HK": "漢桓帝",
        "zh-CN": "汉桓帝",
        "en": "Emperor Huan of Han"
      },
      "role": {
        "zh-HK": "密謀收回",
        "zh-CN": "密谋收回",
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
      ],
      "bubbles": [
        {
          "x": 20,
          "y": 16,
          "w": 16,
          "tail": "left",
          "breakAt": 8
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
      ],
      "bubbles": [
        {
          "x": 26,
          "y": 18,
          "w": 34,
          "tail": "left"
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
      "label": "emperor-huan-han"
    }
  ],
  "bubbles": [
    {
      "speaker": "emperor-huan-han",
      "text": {
        "zh-HK": "此事只可在宮中密議……",
        "zh-CN": "此事只可在宫中密议……",
        "en": "This can be discussed only in secret inside the palace…"
      }
    }
  ]
}
```

---

## Panel 4 — 梁冀被誅 / Liang Ji removed

**File:** `public/images/comics/han-huandi-liangji/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 159 年，桓帝調動宮中力量包圍梁冀府第，梁冀敗亡。畫面不表現自殺細節。
**Story beat (zh-CN):** 公元 159 年，桓帝调动宫中力量包围梁冀府第，梁冀败亡。画面不表现自杀细节。
**Story beat (en):** In 159 CE Emperor Huan used palace forces to surround Liang Ji’s residence, and Liang fell. The scene does not show a suicide.

**Characters and references**

- 梁冀 — `liang-ji.jpg`.
- 漢桓帝 may appear at a distance.
- Supporting: palace guards.

**Dialogue / overlay cue:** Narration only. Classroom-safe.

**Scene and staging (left / centre / right)**

- **Left:** palace troops at the gate.
- **Right:** Liang Ji isolated.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Liang residence gate. Troops surround. Liang Ji matching portrait isolated. No suicide, no blood. Open sky. Match canonical portraits: public/images/figures/liang-ji.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "liang-removed",
  "image": "images/comics/han-huandi-liangji/panel-04.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "宮中甲士包圍梁府大門，梁冀在門內孤立。畫面沒有血腥，也沒有文字。",
    "zh-CN": "宫中甲士包围梁府大门，梁冀在门内孤立。画面没有血腥，也没有文字。",
    "en": "Palace troops surround the Liang residence gate while Liang Ji stands isolated inside. No gore and no writing."
  },
  "narration": {
    "zh-HK": "公元 159 年，桓帝調動宮中力量包圍梁冀府第，梁冀敗亡。畫面不表現自殺細節。",
    "zh-CN": "公元 159 年，桓帝调动宫中力量包围梁冀府第，梁冀败亡。画面不表现自杀细节。",
    "en": "In 159 CE Emperor Huan used palace forces to surround Liang Ji’s residence, and Liang fell. The scene does not show a suicide."
  },
  "caption": {
    "title": {
      "zh-HK": "外戚倒台",
      "zh-CN": "外戚倒台",
      "en": "Consort clan falls"
    },
    "text": {
      "zh-HK": "皇帝借助近臣，才打破外戚對朝政的控制。",
      "zh-CN": "皇帝借助近臣，才打破外戚对朝政的控制。",
      "en": "The emperor broke consort control only by using close palace attendants."
    }
  },
  "nameplates": [
    {
      "figureId": "liang-ji",
      "name": {
        "zh-HK": "梁冀",
        "zh-CN": "梁冀",
        "en": "Liang Ji"
      },
      "role": {
        "zh-HK": "府第被圍",
        "zh-CN": "府第被围",
        "en": "Consort general"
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
      "label": "liang-ji"
    }
  ]
}
```

---

## Panel 5 — 宦官掌權 / Eunuchs gain power

**File:** `public/images/comics/han-huandi-liangji/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 協助皇帝的宦官獲封侯，成為新的權勢集團。除去一個外戚，並沒有結束近臣爭權。
**Story beat (zh-CN):** 协助皇帝的宦官获封侯，成为新的权势集团。除去一个外戚，并没有结束近臣争权。
**Story beat (en):** The eunuchs who helped the emperor received noble titles and became a new centre of power. Removing one consort clan did not end struggles among close attendants.

**Characters and references**

- 漢桓帝 — `emperor-huan-han.jpg`.
- Supporting: unnamed titled eunuchs.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Huan.
- **Right:** eunuchs.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Luoyang hall after 159. Emperor Huan matching portrait. Distinct eunuchs. Open wall. Match canonical portraits: public/images/figures/emperor-huan-han.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "eunuchs-rise",
  "image": "images/comics/han-huandi-liangji/panel-05.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "漢桓帝在殿上，受封宦官在側，氣勢已不同往日。畫面沒有任何文字。",
    "zh-CN": "汉桓帝在殿上，受封宦官在侧，气势已不同往日。画面没有任何文字。",
    "en": "Emperor Huan sits in hall with newly titled eunuchs beside him, their bearing already changed. There is no writing."
  },
  "narration": {
    "zh-HK": "協助皇帝的宦官獲封侯，成為新的權勢集團。除去一個外戚，並沒有結束近臣爭權。",
    "zh-CN": "协助皇帝的宦官获封侯，成为新的权势集团。除去一个外戚，并没有结束近臣争权。",
    "en": "The eunuchs who helped the emperor received noble titles and became a new centre of power. Removing one consort clan did not end struggles among close attendants."
  },
  "caption": {
    "title": {
      "zh-HK": "新的權勢",
      "zh-CN": "新的权势",
      "en": "A new power centre"
    },
    "text": {
      "zh-HK": "戚宦政治的循環，在梁冀敗亡後仍然繼續。",
      "zh-CN": "戚宦政治的循环，在梁冀败亡后仍然继续。",
      "en": "The cycle of consort and eunuch politics continued after Liang Ji fell."
    }
  },
  "nameplates": [
    {
      "figureId": "emperor-huan-han",
      "name": {
        "zh-HK": "漢桓帝",
        "zh-CN": "汉桓帝",
        "en": "Emperor Huan of Han"
      },
      "role": {
        "zh-HK": "宦官受封",
        "zh-CN": "宦官受封",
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
      "label": "emperor-huan-han"
    }
  ]
}
```

---

