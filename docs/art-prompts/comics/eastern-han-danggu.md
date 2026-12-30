# Comic panel spec — `eastern-han-danggu`

東漢黨錮之禍（公元 166 年） / Eastern Han Partisan Prohibitions (166 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-qin-han-gaps-portraits-spec.md`](../portraits/s1-qin-han-gaps-portraits-spec.md). Workflow: [`docs/antigravity-comic-workflow.md`](../../antigravity-comic-workflow.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Generate any missing Qin–Han gap portraits from [`s1-qin-han-gaps-portraits-spec.md`](../portraits/s1-qin-han-gaps-portraits-spec.md) on `art/s1-qin-han-gaps-portraits` before this comic is drawn. Reuse every portrait already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/li-ying.jpg` — literati official — generate from the gap portrait spec first
- `public/images/figures/emperor-huan-han.jpg` — Emperor Huan — generate from the gap portrait spec first

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `li-ying` | 李膺 / Li Ying | `public/images/figures/li-ying.jpg` | 第一次黨錮中被捕的士人代表 |
| `emperor-huan-han` | 漢桓帝 / Emperor Huan of Han | `public/images/figures/emperor-huan-han.jpg` | 在位期間發生第一次黨錮 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed and must look different from the mains and from one another.

## Exact JSON metadata

```json
{
  "id": "eastern-han-danggu",
  "grade": "s1",
  "periodId": "qin-han",
  "topicId": "han-politics-exchange",
  "section": "consort-eunuch",
  "timelineEventId": "consort-eunuch-166",
  "title": {
    "zh-HK": "東漢黨錮之禍（公元 166 年）",
    "zh-CN": "东汉党锢之祸（公元 166 年）",
    "en": "Eastern Han Partisan Prohibitions (166 CE)"
  },
  "lead": {
    "zh-HK": "五格港漫，重溫士人與太學生批評宦官、李膺等被捕、獲釋後仍不得任官，以及朝廷與士人裂痕加深。圖中對白為據史事推演的情境演繹。",
    "zh-CN": "五格港漫，重温士人与太学生批评宦官、李膺等被捕、获释后仍不得任官，以及朝廷与士人裂痕加深。图中对白为据史事推演的情境演绎。",
    "en": "Five panels follow scholars and academy students criticising eunuchs, the arrest of Li Ying and others, their continued bar from office after release, and the widening rift between court and scholars. Speech is dramatised from the historical situation."
  }
}
```



## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/eastern-han-danggu/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/eastern-han-danggu/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/eastern-han-danggu/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/eastern-han-danggu/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/eastern-han-danggu/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/eastern-han-danggu/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/eastern-han-danggu/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in timeline `consort-eunuch-166` and the `consort-eunuch` notes. Scholars and academy students criticised eunuchs and their clients. Li Ying and others were arrested; after release they remained barred from office. The rift between court and scholars widened. Classroom-safe: no prison torture.

## GitHub handoff

Generate this strip on wave branch `art/s1-qin-han-gaps-comics`, or on per-comic branch `art/comic-eastern-han-danggu` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-qin-han-gaps-prompts-log.md`. Never push to `main`. Do not generate images in the spec pull request.

---

## Panel 1 — 士人批評 / Scholars criticise

**File:** `public/images/comics/eastern-han-danggu/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 士人和太學生批評宦官及其親信干政。公開議論成為朝中緊張的來源。
**Story beat (zh-CN):** 士人和太学生批评宦官及其亲信干政。公开议论成为朝中紧张的来源。
**Story beat (en):** Scholars and academy students criticised eunuchs and their clients for interfering in government. Open comment became a source of court tension.

**Characters and references**

- 李膺 — `li-ying.jpg`.
- Supporting: unnamed students, varied ages.

**Dialogue / overlay cue:** Optional bubble from Li Ying.

**Scene and staging (left / centre / right)**

- **Centre:** Li Ying with students.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Luoyang academy. Li Ying matching new portrait among distinct students. Blank slips. Open sky. Match canonical portraits: public/images/figures/li-ying.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "scholars-criticise",
  "image": "images/comics/eastern-han-danggu/panel-01.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "太學庭中士人聚議，李膺在其中。畫面沒有任何文字。",
    "zh-CN": "太学庭中士人聚议，李膺在其中。画面没有任何文字。",
    "en": "Scholars gather in the academy courtyard, Li Ying among them. There is no writing."
  },
  "narration": {
    "zh-HK": "士人和太學生批評宦官及其親信干政。公開議論成為朝中緊張的來源。",
    "zh-CN": "士人和太学生批评宦官及其亲信干政。公开议论成为朝中紧张的来源。",
    "en": "Scholars and academy students criticised eunuchs and their clients for interfering in government. Open comment became a source of court tension."
  },
  "caption": {
    "title": {
      "zh-HK": "清議興起",
      "zh-CN": "清议兴起",
      "en": "Open criticism"
    },
    "text": {
      "zh-HK": "批評針對的是宦官干政，不是一般讀書。",
      "zh-CN": "批评针对的是宦官干政，不是一般读书。",
      "en": "The criticism targeted eunuch interference, not study itself."
    }
  },
  "nameplates": [
    {
      "figureId": "li-ying",
      "name": {
        "zh-HK": "李膺",
        "zh-CN": "李膺",
        "en": "Li Ying"
      },
      "role": {
        "zh-HK": "士人領袖",
        "zh-CN": "士人领袖",
        "en": "Scholar official"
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
          "x": 58,
          "y": 16,
          "w": 16,
          "tail": "left",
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
        }
      ],
      "bubbles": [
        {
          "x": 50,
          "y": 18,
          "w": 36,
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
      "label": "li-ying"
    }
  ],
  "bubbles": [
    {
      "speaker": "li-ying",
      "text": {
        "zh-HK": "宦官干政，朝綱便難以清明……",
        "zh-CN": "宦官干政，朝纲便难以清明……",
        "en": "If eunuchs steer the court, government cannot stay clear…"
      }
    }
  ]
}
```

---

## Panel 2 — 被指結黨 / Accused of faction

**File:** `public/images/comics/eastern-han-danggu/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 批評者反被指互相勾結。朝廷把公開議論說成結黨。
**Story beat (zh-CN):** 批评者反被指互相勾结。朝廷把公开议论说成结党。
**Story beat (en):** The critics were accused of conspiracy. The court recast open comment as faction.

**Characters and references**

- 漢桓帝 — `emperor-huan-han.jpg`.
- Supporting: unnamed eunuchs.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** eunuchs.
- **Right:** Emperor Huan.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Luoyang hall. Emperor Huan matching portrait. Distinct eunuchs. Open wall. Match canonical portraits: public/images/figures/emperor-huan-han.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "accused-faction",
  "image": "images/comics/eastern-han-danggu/panel-02.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "宦官在殿中向漢桓帝陳訴，神情激動。畫面沒有任何文字。",
    "zh-CN": "宦官在殿中向汉桓帝陈诉，神情激动。画面没有任何文字。",
    "en": "Eunuchs address Emperor Huan excitedly in the hall. There is no writing."
  },
  "narration": {
    "zh-HK": "批評者反被指互相勾結。朝廷把公開議論說成結黨。",
    "zh-CN": "批评者反被指互相勾结。朝廷把公开议论说成结党。",
    "en": "The critics were accused of conspiracy. The court recast open comment as faction."
  },
  "caption": {
    "title": {
      "zh-HK": "議論變罪名",
      "zh-CN": "议论变罪名",
      "en": "Criticism becomes a charge"
    },
    "text": {
      "zh-HK": "同一番批評，可以被說成忠言，也可以被說成結黨。",
      "zh-CN": "同一番批评，可以被说成忠言，也可以被说成结党。",
      "en": "The same criticism could be called loyal advice or faction."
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
        "zh-HK": "聽取指控",
        "zh-CN": "听取指控",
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

## Panel 3 — 李膺被捕 / Li Ying arrested

**File:** `public/images/comics/eastern-han-danggu/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 166 年，李膺等被捕。太學生和士人受到牽連。
**Story beat (zh-CN):** 公元 166 年，李膺等被捕。太学生和士人受到牵连。
**Story beat (en):** In 166 CE Li Ying and others were arrested. Academy students and scholars were implicated.

**Characters and references**

- 李膺 — `li-ying.jpg`.
- Supporting: officers and students.

**Dialogue / overlay cue:** Narration only. Classroom-safe.

**Scene and staging (left / centre / right)**

- **Centre:** Li Ying led away.
- Students at the side.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Academy gate. Li Ying matching portrait led by officers. Distinct students. No torture. Open sky. Match canonical portraits: public/images/figures/li-ying.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "li-ying-arrested",
  "image": "images/comics/eastern-han-danggu/panel-03.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "吏卒帶走李膺，太學生在門外不安觀望。畫面沒有刑具特寫，也沒有文字。",
    "zh-CN": "吏卒带走李膺，太学生在门外不安观望。画面没有刑具特写，也没有文字。",
    "en": "Officers lead Li Ying away while students watch uneasily at the gate. No torture close-up and no writing."
  },
  "narration": {
    "zh-HK": "公元 166 年，李膺等被捕。太學生和士人受到牽連。",
    "zh-CN": "公元 166 年，李膺等被捕。太学生和士人受到牵连。",
    "en": "In 166 CE Li Ying and others were arrested. Academy students and scholars were implicated."
  },
  "caption": {
    "title": {
      "zh-HK": "第一次黨錮",
      "zh-CN": "第一次党锢",
      "en": "First prohibition"
    },
    "text": {
      "zh-HK": "逮捕把士人批評變成政治案件。",
      "zh-CN": "逮捕把士人批评变成政治案件。",
      "en": "The arrests turned scholar criticism into a political case."
    }
  },
  "nameplates": [
    {
      "figureId": "li-ying",
      "name": {
        "zh-HK": "李膺",
        "zh-CN": "李膺",
        "en": "Li Ying"
      },
      "role": {
        "zh-HK": "被捕士人",
        "zh-CN": "被捕士人",
        "en": "Scholar official"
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
      "label": "li-ying"
    }
  ]
}
```

---

## Panel 4 — 釋而禁仕 / Released but barred

**File:** `public/images/comics/eastern-han-danggu/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 李膺等其後獲釋，但仍不得任官。黨錮限制的是入仕資格，不只是一時囚禁。
**Story beat (zh-CN):** 李膺等其后获释，但仍不得任官。党锢限制的是入仕资格，不只是一时囚禁。
**Story beat (en):** Li Ying and others were later released, yet remained barred from office. The prohibition restricted eligibility for office, not only a period of imprisonment.

**Characters and references**

- 李膺 — `li-ying.jpg`.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** prison gate.
- **Right:** closed office gate.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Luoyang street. Li Ying matching portrait between prison and closed office. Open sky. Match canonical portraits: public/images/figures/li-ying.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "barred-after-release",
  "image": "images/comics/eastern-han-danggu/panel-04.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "李膺走出獄門，卻被擋在官署之外。畫面沒有任何文字。",
    "zh-CN": "李膺走出狱门，却被挡在官署之外。画面没有任何文字。",
    "en": "Li Ying leaves the prison gate but is kept outside the government office. There is no writing."
  },
  "narration": {
    "zh-HK": "李膺等其後獲釋，但仍不得任官。黨錮限制的是入仕資格，不只是一時囚禁。",
    "zh-CN": "李膺等其后获释，但仍不得任官。党锢限制的是入仕资格，不只是一时囚禁。",
    "en": "Li Ying and others were later released, yet remained barred from office. The prohibition restricted eligibility for office, not only a period of imprisonment."
  },
  "caption": {
    "title": {
      "zh-HK": "終身禁仕",
      "zh-CN": "终身禁仕",
      "en": "Barred from office"
    },
    "text": {
      "zh-HK": "獲釋不等於恢復原來的仕途。",
      "zh-CN": "获释不等于恢复原来的仕途。",
      "en": "Release did not restore a former official career."
    }
  },
  "nameplates": [
    {
      "figureId": "li-ying",
      "name": {
        "zh-HK": "李膺",
        "zh-CN": "李膺",
        "en": "Li Ying"
      },
      "role": {
        "zh-HK": "禁錮不得仕",
        "zh-CN": "禁锢不得仕",
        "en": "Barred official"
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
      "label": "li-ying"
    }
  ]
}
```

---

## Panel 5 — 裂痕加深 / Rift widens

**File:** `public/images/comics/eastern-han-danggu/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 朝廷與士人的裂痕加深。皇帝靠身邊親信除去對手，公開批評朝政的渠道卻愈來愈窄。
**Story beat (zh-CN):** 朝廷与士人的裂痕加深。皇帝靠身边亲信除去对手，公开批评朝政的渠道却愈来愈窄。
**Story beat (en):** The rift between court and scholars widened. The emperor relied on close attendants against rivals, while open criticism of government narrowed.

**Characters and references**

- Supporting: unnamed eunuchs and students. Li Ying may stand with the students.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** eunuchs.
- **Right:** students.
- Empty courtyard between.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Split courtyard. Distinct eunuchs and students. Li Ying matching portrait among students. Open sky. Match canonical portraits: public/images/figures/li-ying.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "rift-widens",
  "image": "images/comics/eastern-han-danggu/panel-05.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "一邊是宮中宦官，一邊是沉默的太學生，中間隔着空庭。畫面沒有任何文字。",
    "zh-CN": "一边是宫中宦官，一边是沉默的太学生，中间隔着空庭。画面没有任何文字。",
    "en": "Eunuchs stand on one side of an empty courtyard and silent academy students on the other. There is no writing."
  },
  "narration": {
    "zh-HK": "朝廷與士人的裂痕加深。皇帝靠身邊親信除去對手，公開批評朝政的渠道卻愈來愈窄。",
    "zh-CN": "朝廷与士人的裂痕加深。皇帝靠身边亲信除去对手，公开批评朝政的渠道却愈来愈窄。",
    "en": "The rift between court and scholars widened. The emperor relied on close attendants against rivals, while open criticism of government narrowed."
  },
  "caption": {
    "title": {
      "zh-HK": "朝野對立",
      "zh-CN": "朝野对立",
      "en": "Court and scholars split"
    },
    "text": {
      "zh-HK": "黨錮之後，東漢朝廷更難靠士人公開議論來糾正政事。",
      "zh-CN": "党锢之后，东汉朝廷更难靠士人公开议论来纠正政事。",
      "en": "After the prohibition, the Eastern Han court found it harder to correct policy through open scholar debate."
    }
  },
  "nameplates": [
    {
      "figureId": "li-ying",
      "name": {
        "zh-HK": "李膺",
        "zh-CN": "李膺",
        "en": "Li Ying"
      },
      "role": {
        "zh-HK": "士人代表",
        "zh-CN": "士人代表",
        "en": "Scholar official"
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
      "label": "li-ying"
    }
  ]
}
```

---

