# Comic panel spec — `shaqiu-plot-huhai`

沙丘之變與胡亥繼位（公元前 210 年） / The Shaqiu Plot and Huhai’s Accession (210 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-qin-han-gaps-portraits-spec.md`](../portraits/s1-qin-han-gaps-portraits-spec.md). Workflow: [`docs/antigravity-comic-workflow.md`](../../antigravity-comic-workflow.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Generate any missing Qin–Han gap portraits from [`s1-qin-han-gaps-portraits-spec.md`](../portraits/s1-qin-han-gaps-portraits-spec.md) on `art/s1-qin-han-gaps-portraits` before this comic is drawn. Reuse every portrait already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/qin-shi-huang.jpg` — First Emperor on tour; do not show him alive after panel 1
- `public/images/figures/zhao-gao.jpg` — clean-shaven pale official — generate from the gap portrait spec first
- `public/images/figures/li-si.jpg` — bearded chancellor
- `public/images/figures/qin-er-shi.jpg` — young Huhai — generate from the gap portrait spec first

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `qin-shi-huang` | 秦始皇 / First Emperor of Qin | `public/images/figures/qin-shi-huang.jpg` | 巡行途中病逝，只出現於第 1 格 |
| `zhao-gao` | 趙高 / Zhao Gao | `public/images/figures/zhao-gao.jpg` | 參與擁立胡亥 |
| `li-si` | 李斯 / Li Si | `public/images/figures/li-si.jpg` | 與趙高一同擁立胡亥 |
| `qin-er-shi` | 秦二世（胡亥） / Qin Er Shi (Huhai) | `public/images/figures/qin-er-shi.jpg` | 繼位為秦二世 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed and must look different from the mains and from one another.

## Exact JSON metadata

```json
{
  "id": "shaqiu-plot-huhai",
  "grade": "s1",
  "periodId": "qin-han",
  "topicId": "qin-unification",
  "section": "qin-fall",
  "timelineEventId": "qin-fall-210bc",
  "title": {
    "zh-HK": "沙丘之變與胡亥繼位（公元前 210 年）",
    "zh-CN": "沙丘之变与胡亥继位（公元前 210 年）",
    "en": "The Shaqiu Plot and Huhai’s Accession (210 BCE)"
  },
  "lead": {
    "zh-HK": "五格港漫，重溫秦始皇巡行病逝、死訊保密、趙高與李斯擁立胡亥，以及秦二世繼續大興工程。圖中對白為據史事推演的情境演繹。",
    "zh-CN": "五格港漫，重温秦始皇巡行病逝、死讯保密、赵高与李斯拥立胡亥，以及秦二世继续大兴工程。图中对白为据史事推演的情境演绎。",
    "en": "Five panels follow the First Emperor’s death on tour, the concealment of the news, Zhao Gao and Li Si installing Huhai, and continued building under the Second Emperor. Speech is dramatised from the historical situation."
  }
}
```



## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/shaqiu-plot-huhai/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/shaqiu-plot-huhai/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/shaqiu-plot-huhai/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/shaqiu-plot-huhai/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/shaqiu-plot-huhai/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/shaqiu-plot-huhai/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/shaqiu-plot-huhai/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in timeline `qin-fall-210bc` and the `qin-fall` notes. In 210 BCE the First Emperor died on tour. Zhao Gao and Li Si backed Huhai. Continued construction under the Second Emperor increased popular burdens. Classroom-safe: closed curtains, no corpse. Lifespan: Qin Shi Huang does not appear alive after panel 1.

## GitHub handoff

Generate this strip on wave branch `art/s1-qin-han-gaps-comics`, or on per-comic branch `art/comic-shaqiu-plot-huhai` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-qin-han-gaps-prompts-log.md`. Never push to `main`. Do not generate images in the spec pull request.

---

## Panel 1 — 巡行病重 / Illness on tour

**File:** `public/images/comics/shaqiu-plot-huhai/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 210 年，秦始皇東巡途中病重。繼承安排尚未公開，隨行大臣開始不安。
**Story beat (zh-CN):** 公元前 210 年，秦始皇东巡途中病重。继承安排尚未公开，随行大臣开始不安。
**Story beat (en):** In 210 BCE the First Emperor fell gravely ill on an eastern tour. The succession was not yet public, and accompanying ministers grew uneasy.

**Characters and references**

- 秦始皇 — `qin-shi-huang.jpg`.
- 趙高 — `zhao-gao.jpg`.
- 李斯 — `li-si.jpg`.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** closed travelling pavilion with the emperor faintly visible.
- **Right:** Zhao Gao and Li Si, faces distinct.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Eastern tour dusk. Qin Shi Huang matching portrait inside a pavilion. Zhao Gao clean-shaven and Li Si bearded confer outside. Open sky. Match canonical portraits: public/images/figures/qin-shi-huang.jpg, public/images/figures/zhao-gao.jpg, public/images/figures/li-si.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "tour-illness",
  "image": "images/comics/shaqiu-plot-huhai/panel-01.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "秦始皇坐於行宮帳中，趙高與李斯在外側低聲商議。畫面沒有任何文字。",
    "zh-CN": "秦始皇坐于行宫帐中，赵高与李斯在外侧低声商议。画面没有任何文字。",
    "en": "The First Emperor sits inside a travelling pavilion while Zhao Gao and Li Si confer outside. There is no writing."
  },
  "narration": {
    "zh-HK": "公元前 210 年，秦始皇東巡途中病重。繼承安排尚未公開，隨行大臣開始不安。",
    "zh-CN": "公元前 210 年，秦始皇东巡途中病重。继承安排尚未公开，随行大臣开始不安。",
    "en": "In 210 BCE the First Emperor fell gravely ill on an eastern tour. The succession was not yet public, and accompanying ministers grew uneasy."
  },
  "caption": {
    "title": {
      "zh-HK": "巡行病重",
      "zh-CN": "巡行病重",
      "en": "Illness on the tour"
    },
    "text": {
      "zh-HK": "繼承未定，隨行權力就變得關鍵。",
      "zh-CN": "继承未定，随行权力就变得关键。",
      "en": "With succession unsettled, those nearest the emperor gained leverage."
    }
  },
  "nameplates": [
    {
      "figureId": "qin-shi-huang",
      "name": {
        "zh-HK": "秦始皇",
        "zh-CN": "秦始皇",
        "en": "First Emperor of Qin"
      },
      "role": {
        "zh-HK": "巡行病重",
        "zh-CN": "巡行病重",
        "en": "Emperor on tour"
      }
    },
    {
      "figureId": "zhao-gao",
      "name": {
        "zh-HK": "趙高",
        "zh-CN": "赵高",
        "en": "Zhao Gao"
      },
      "role": {
        "zh-HK": "隨行近臣",
        "zh-CN": "随行近臣",
        "en": "Palace attendant"
      }
    },
    {
      "figureId": "li-si",
      "name": {
        "zh-HK": "李斯",
        "zh-CN": "李斯",
        "en": "Li Si"
      },
      "role": {
        "zh-HK": "隨行丞相",
        "zh-CN": "随行丞相",
        "en": "Qin chancellor"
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
        },
        {
          "x": 40,
          "y": 54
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
        },
        {
          "x": 40,
          "y": 72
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
      "label": "qin-shi-huang"
    },
    {
      "x": 68,
      "y": 32,
      "w": 8,
      "h": 14,
      "label": "zhao-gao"
    },
    {
      "x": 48,
      "y": 34,
      "w": 8,
      "h": 14,
      "label": "li-si"
    }
  ]
}
```

---

## Panel 2 — 密不發喪 / Death kept secret

**File:** `public/images/comics/shaqiu-plot-huhai/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 秦始皇在沙丘病逝。趙高與李斯密不發喪，車駕仍按日常行進。
**Story beat (zh-CN):** 秦始皇在沙丘病逝。赵高与李斯密不发丧，车驾仍按日常行进。
**Story beat (en):** The First Emperor died at Shaqiu. Zhao Gao and Li Si kept the death secret, and the cortege continued as if nothing had changed.

**Characters and references**

- 趙高 — `zhao-gao.jpg`.
- 李斯 — `li-si.jpg`.
- 秦始皇已逝，不露面。

**Dialogue / overlay cue:** Narration only. Closed curtains.

**Scene and staging (left / centre / right)**

- **Centre:** closed crimson curtains.
- **Right:** Zhao Gao and Li Si.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Shaqiu twilight. Closed pavilion curtains, no corpse. Zhao Gao and Li Si whispering, portraits matching. Open mist at top. Match canonical portraits: public/images/figures/zhao-gao.jpg, public/images/figures/li-si.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "death-concealed",
  "image": "images/comics/shaqiu-plot-huhai/panel-02.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "緊閉的行宮帷幕，趙高與李斯在帳外低語。畫面沒有遺體，也沒有文字。",
    "zh-CN": "紧闭的行宫帷幕，赵高与李斯在帐外低语。画面没有遗体，也没有文字。",
    "en": "Closed pavilion curtains; Zhao Gao and Li Si speak quietly outside. No body is shown and there is no writing."
  },
  "narration": {
    "zh-HK": "秦始皇在沙丘病逝。趙高與李斯密不發喪，車駕仍按日常行進。",
    "zh-CN": "秦始皇在沙丘病逝。赵高与李斯密不发丧，车驾仍按日常行进。",
    "en": "The First Emperor died at Shaqiu. Zhao Gao and Li Si kept the death secret, and the cortege continued as if nothing had changed."
  },
  "caption": {
    "title": {
      "zh-HK": "死訊保密",
      "zh-CN": "死讯保密",
      "en": "News withheld"
    },
    "text": {
      "zh-HK": "保密是為了先決定誰繼位。",
      "zh-CN": "保密是为了先决定谁继位。",
      "en": "Secrecy bought time to decide the successor."
    }
  },
  "nameplates": [
    {
      "figureId": "zhao-gao",
      "name": {
        "zh-HK": "趙高",
        "zh-CN": "赵高",
        "en": "Zhao Gao"
      },
      "role": {
        "zh-HK": "密謀繼位",
        "zh-CN": "密谋继位",
        "en": "Succession plotter"
      }
    },
    {
      "figureId": "li-si",
      "name": {
        "zh-HK": "李斯",
        "zh-CN": "李斯",
        "en": "Li Si"
      },
      "role": {
        "zh-HK": "知情丞相",
        "zh-CN": "知情丞相",
        "en": "Qin chancellor"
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
      "label": "zhao-gao"
    },
    {
      "x": 68,
      "y": 32,
      "w": 8,
      "h": 14,
      "label": "li-si"
    }
  ]
}
```

---

## Panel 3 — 擁立胡亥 / Huhai is persuaded

**File:** `public/images/comics/shaqiu-plot-huhai/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 趙高說服胡亥，又爭取李斯同意，改立胡亥為繼承人。
**Story beat (zh-CN):** 赵高说服胡亥，又争取李斯同意，改立胡亥为继承人。
**Story beat (en):** Zhao Gao persuaded Huhai and won Li Si’s agreement to install Huhai as heir.

**Characters and references**

- 秦二世（胡亥） — `qin-er-shi.jpg`.
- 趙高 — `zhao-gao.jpg`.
- 李斯 — `li-si.jpg`.

**Dialogue / overlay cue:** Optional bubble from Zhao Gao.

**Scene and staging (left / centre / right)**

- **Centre:** Huhai.
- **Left:** Zhao Gao.
- **Right:** Li Si.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Night pavilion. Young Huhai matching portrait between clean-shaven Zhao Gao and bearded Li Si. Faces unmistakably different. Open upper shadow. Match canonical portraits: public/images/figures/qin-er-shi.jpg, public/images/figures/zhao-gao.jpg, public/images/figures/li-si.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "huhai-persuaded",
  "image": "images/comics/shaqiu-plot-huhai/panel-03.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "年輕的胡亥立於中央，趙高在側，李斯在另一側。畫面沒有任何文字。",
    "zh-CN": "年轻的胡亥立于中央，赵高在侧，李斯在另一侧。画面没有任何文字。",
    "en": "Young Huhai stands centre, with Zhao Gao on one side and Li Si on the other. There is no writing."
  },
  "narration": {
    "zh-HK": "趙高說服胡亥，又爭取李斯同意，改立胡亥為繼承人。",
    "zh-CN": "赵高说服胡亥，又争取李斯同意，改立胡亥为继承人。",
    "en": "Zhao Gao persuaded Huhai and won Li Si’s agreement to install Huhai as heir."
  },
  "caption": {
    "title": {
      "zh-HK": "三人定議",
      "zh-CN": "三人定议",
      "en": "Three men decide"
    },
    "text": {
      "zh-HK": "繼位不是公開推選，而是隨行權力的安排。",
      "zh-CN": "继位不是公开推选，而是随行权力的安排。",
      "en": "The succession was arranged by those in attendance, not by a public choice."
    }
  },
  "nameplates": [
    {
      "figureId": "qin-er-shi",
      "name": {
        "zh-HK": "秦二世（胡亥）",
        "zh-CN": "秦二世（胡亥）",
        "en": "Qin Er Shi"
      },
      "role": {
        "zh-HK": "待立皇子",
        "zh-CN": "待立皇子",
        "en": "Qin prince"
      }
    },
    {
      "figureId": "zhao-gao",
      "name": {
        "zh-HK": "趙高",
        "zh-CN": "赵高",
        "en": "Zhao Gao"
      },
      "role": {
        "zh-HK": "擁立者",
        "zh-CN": "拥立者",
        "en": "Palace attendant"
      }
    },
    {
      "figureId": "li-si",
      "name": {
        "zh-HK": "李斯",
        "zh-CN": "李斯",
        "en": "Li Si"
      },
      "role": {
        "zh-HK": "同意擁立",
        "zh-CN": "同意拥立",
        "en": "Qin chancellor"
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
        },
        {
          "x": 40,
          "y": 54
        }
      ],
      "bubbles": [
        {
          "x": 18,
          "y": 16,
          "w": 16,
          "tail": "right",
          "breakAt": 6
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
        },
        {
          "x": 40,
          "y": 72
        }
      ],
      "bubbles": [
        {
          "x": 8,
          "y": 18,
          "w": 34,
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
      "label": "qin-er-shi"
    },
    {
      "x": 68,
      "y": 32,
      "w": 8,
      "h": 14,
      "label": "zhao-gao"
    },
    {
      "x": 48,
      "y": 34,
      "w": 8,
      "h": 14,
      "label": "li-si"
    }
  ],
  "bubbles": [
    {
      "speaker": "zhao-gao",
      "text": {
        "zh-HK": "先定繼位，再回咸陽發喪……",
        "zh-CN": "先定继位，再回咸阳发丧……",
        "en": "Settle the heir first, then return to Xianyang to announce the death…"
      }
    }
  ]
}
```

---

## Panel 4 — 胡亥繼位 / Huhai succeeds

**File:** `public/images/comics/shaqiu-plot-huhai/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 回到咸陽後發喪，胡亥繼位，是為秦二世。
**Story beat (zh-CN):** 回到咸阳后发丧，胡亥继位，是为秦二世。
**Story beat (en):** After the return to Xianyang the death was announced, and Huhai succeeded as the Second Emperor.

**Characters and references**

- 秦二世（胡亥） — `qin-er-shi.jpg`.
- 趙高 — `zhao-gao.jpg`.

**Dialogue / overlay cue:** Narration only. No Qin Shi Huang.

**Scene and staging (left / centre / right)**

- **Centre:** Huhai on the throne.
- **Right rear:** Zhao Gao.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Xianyang hall. Young Huhai crowned, Zhao Gao behind. No First Emperor. Open upper wall. Match canonical portraits: public/images/figures/qin-er-shi.jpg, public/images/figures/zhao-gao.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "huhai-succeeds",
  "image": "images/comics/shaqiu-plot-huhai/panel-04.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "胡亥戴冠坐於殿上，趙高立於側後。畫面沒有秦始皇，也沒有文字。",
    "zh-CN": "胡亥戴冠坐于殿上，赵高立于侧后。画面没有秦始皇，也没有文字。",
    "en": "Huhai sits crowned in the hall with Zhao Gao behind him. Qin Shi Huang is absent and there is no writing."
  },
  "narration": {
    "zh-HK": "回到咸陽後發喪，胡亥繼位，是為秦二世。",
    "zh-CN": "回到咸阳后发丧，胡亥继位，是为秦二世。",
    "en": "After the return to Xianyang the death was announced, and Huhai succeeded as the Second Emperor."
  },
  "caption": {
    "title": {
      "zh-HK": "秦二世即位",
      "zh-CN": "秦二世即位",
      "en": "Second Emperor enthroned"
    },
    "text": {
      "zh-HK": "新君年輕，近臣更容易左右朝政。",
      "zh-CN": "新君年轻，近臣更容易左右朝政。",
      "en": "A young ruler left more room for close attendants to steer the court."
    }
  },
  "nameplates": [
    {
      "figureId": "qin-er-shi",
      "name": {
        "zh-HK": "秦二世（胡亥）",
        "zh-CN": "秦二世（胡亥）",
        "en": "Qin Er Shi"
      },
      "role": {
        "zh-HK": "秦二世",
        "zh-CN": "秦二世",
        "en": "Qin emperor"
      }
    },
    {
      "figureId": "zhao-gao",
      "name": {
        "zh-HK": "趙高",
        "zh-CN": "赵高",
        "en": "Zhao Gao"
      },
      "role": {
        "zh-HK": "宮中近臣",
        "zh-CN": "宫中近臣",
        "en": "Palace attendant"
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
      "label": "qin-er-shi"
    },
    {
      "x": 68,
      "y": 32,
      "w": 8,
      "h": 14,
      "label": "zhao-gao"
    }
  ]
}
```

---

## Panel 5 — 工程未止 / Building continues

**File:** `public/images/comics/shaqiu-plot-huhai/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 秦二世繼續大興宮殿與工程，民間徭役負擔加重。
**Story beat (zh-CN):** 秦二世继续大兴宫殿与工程，民间徭役负担加重。
**Story beat (en):** The Second Emperor continued lavish building. Compulsory labour weighed more heavily on ordinary households.

**Characters and references**

- 秦二世（胡亥） — `qin-er-shi.jpg`.
- Supporting: unnamed labourers of varied ages.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** labourers.
- **Right:** Huhai on a platform.
- Unfinished works behind.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Vast unfinished Qin terraces. Varied labourers. Young Huhai matching portrait watching from a platform. Dusty sky left clear at top. Match canonical portraits: public/images/figures/qin-er-shi.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "works-continue",
  "image": "images/comics/shaqiu-plot-huhai/panel-05.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "遠處未完成的夯土台基，近處民夫搬運土石，胡亥在高台上遠望。畫面沒有任何文字。",
    "zh-CN": "远处未完成的夯土台基，近处民夫搬运土石，胡亥在高台上远望。画面没有任何文字。",
    "en": "Unfinished rammed-earth terraces in the distance; labourers carry earth while Huhai looks on from a platform. There is no writing."
  },
  "narration": {
    "zh-HK": "秦二世繼續大興宮殿與工程，民間徭役負擔加重。",
    "zh-CN": "秦二世继续大兴宫殿与工程，民间徭役负担加重。",
    "en": "The Second Emperor continued lavish building. Compulsory labour weighed more heavily on ordinary households."
  },
  "caption": {
    "title": {
      "zh-HK": "負擔加重",
      "zh-CN": "负担加重",
      "en": "Heavier burdens"
    },
    "text": {
      "zh-HK": "繼承已定，民間負擔卻沒有減輕。",
      "zh-CN": "继承已定，民间负担却没有减轻。",
      "en": "The succession was settled, but popular burdens did not ease."
    }
  },
  "nameplates": [
    {
      "figureId": "qin-er-shi",
      "name": {
        "zh-HK": "秦二世（胡亥）",
        "zh-CN": "秦二世（胡亥）",
        "en": "Qin Er Shi"
      },
      "role": {
        "zh-HK": "續興工程",
        "zh-CN": "续兴工程",
        "en": "Qin emperor"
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
      "label": "qin-er-shi"
    }
  ]
}
```

---

