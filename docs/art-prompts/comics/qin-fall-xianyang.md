# Comic panel spec — `qin-fall-xianyang`

劉邦入咸陽與秦朝滅亡（公元前 207 年） / Liu Bang Enters Xianyang and Qin Falls (207 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-qin-han-gaps-portraits-spec.md`](../portraits/s1-qin-han-gaps-portraits-spec.md). Workflow: [`docs/antigravity-comic-workflow.md`](../../antigravity-comic-workflow.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Generate any missing Qin–Han gap portraits from [`s1-qin-han-gaps-portraits-spec.md`](../portraits/s1-qin-han-gaps-portraits-spec.md) on `art/s1-qin-han-gaps-portraits` before this comic is drawn. Reuse every portrait already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/liu-bang.jpg` — cap and robe matching canonical portrait; still a rebel leader, not yet emperor
- `public/images/figures/ziying.jpg` — last Qin ruler — generate from the gap portrait spec first

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `liu-bang` | 劉邦（漢高祖） / Liu Bang (Emperor Gaozu of Han) | `public/images/figures/liu-bang.jpg` | 先入關中的反秦領袖 |
| `ziying` | 子嬰 / Ziying | `public/images/figures/ziying.jpg` | 向劉邦投降的秦王 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed and must look different from the mains and from one another.

## Exact JSON metadata

```json
{
  "id": "qin-fall-xianyang",
  "grade": "s1",
  "periodId": "qin-han",
  "topicId": "qin-unification",
  "section": "qin-fall",
  "timelineEventId": "qin-fall-207",
  "title": {
    "zh-HK": "劉邦入咸陽與秦朝滅亡（公元前 207 年）",
    "zh-CN": "刘邦入咸阳与秦朝灭亡（公元前 207 年）",
    "en": "Liu Bang Enters Xianyang and Qin Falls (207 BCE)"
  },
  "lead": {
    "zh-HK": "五格港漫，重溫各地反抗、劉邦入關、子嬰投降和秦朝滅亡。秦亡後項羽與劉邦隨即爭奪天下。圖中對白為據史事推演的情境演繹。",
    "zh-CN": "五格港漫，重温各地反抗、刘邦入关、子婴投降和秦朝灭亡。秦亡后项羽与刘邦随即争夺天下。图中对白为据史事推演的情境演绎。",
    "en": "Five panels follow spreading revolt, Liu Bang’s entry into the passes, Ziying’s surrender, and the fall of Qin. Xiang Yu and Liu Bang then fought for power. Speech is dramatised from the historical situation."
  }
}
```



## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/qin-fall-xianyang/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/qin-fall-xianyang/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/qin-fall-xianyang/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/qin-fall-xianyang/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/qin-fall-xianyang/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/qin-fall-xianyang/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/qin-fall-xianyang/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in timeline `qin-fall-207` and the `qin-fall` notes. Heavy labour and harsh punishments fuelled revolt. Liu Bang entered Guanzhong and the Qin ruler Ziying surrendered. Xiang Yu and Liu Bang then fought for power. Classroom-safe surrender: no killing of Ziying on the page.

## GitHub handoff

Generate this strip on wave branch `art/s1-qin-han-gaps-comics`, or on per-comic branch `art/comic-qin-fall-xianyang` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-qin-han-gaps-prompts-log.md`. Never push to `main`. Do not generate images in the spec pull request.

---

## Panel 1 — 各地反抗 / Revolt spreads

**File:** `public/images/comics/qin-fall-xianyang/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 沉重的徭役和刑罰激起反抗。大澤鄉之後，各地相繼起兵，秦廷難以同時應付。
**Story beat (zh-CN):** 沉重的徭役和刑罚激起反抗。大泽乡之后，各地相继起兵，秦廷难以同时应付。
**Story beat (en):** Heavy labour and harsh punishments fuelled revolt. After Dazexiang, risings spread and the Qin court could not meet them all at once.

**Characters and references**

- Supporting: unnamed rebels and Qin guards, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left and right:** different rebel columns.
- **Background:** Qin pass.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Late Qin roads. Varied rebel bands. Distant pass. Blank banners. Open sky.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "revolts-spread",
  "image": "images/comics/qin-fall-xianyang/panel-01.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "多路義軍在不同道路前進，秦地關隘告急。畫面沒有任何文字。",
    "zh-CN": "多路义军在不同道路前进，秦地关隘告急。画面没有任何文字。",
    "en": "Several rebel columns move on different roads while Qin passes look strained. There is no writing."
  },
  "narration": {
    "zh-HK": "沉重的徭役和刑罰激起反抗。大澤鄉之後，各地相繼起兵，秦廷難以同時應付。",
    "zh-CN": "沉重的徭役和刑罚激起反抗。大泽乡之后，各地相继起兵，秦廷难以同时应付。",
    "en": "Heavy labour and harsh punishments fuelled revolt. After Dazexiang, risings spread and the Qin court could not meet them all at once."
  },
  "caption": {
    "title": {
      "zh-HK": "秦廷失措",
      "zh-CN": "秦廷失措",
      "en": "Court under strain"
    },
    "text": {
      "zh-HK": "秦亡不只因為一場戰役，還因為各地同時失控。",
      "zh-CN": "秦亡不只因为一场战役，还因为各地同时失控。",
      "en": "Qin fell through more than one battle: many regions slipped from control together."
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

## Panel 2 — 劉邦入關 / Liu Bang enters the passes

**File:** `public/images/comics/qin-fall-xianyang/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 劉邦率軍西進，進入關中。秦廷內鬥未止，已難組織有效抵抗。
**Story beat (zh-CN):** 刘邦率军西进，进入关中。秦廷内斗未止，已难组织有效抵抗。
**Story beat (en):** Liu Bang marched west into Guanzhong. Court infighting continued, and Qin could no longer organise an effective defence.

**Characters and references**

- 劉邦（漢高祖） — `liu-bang.jpg`.
- Supporting: Han-side soldiers, varied faces.

**Dialogue / overlay cue:** Optional bubble from Liu Bang.

**Scene and staging (left / centre / right)**

- **Left:** Liu Bang.
- **Right:** mountain pass.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Guanzhong pass. Liu Bang matching canonical portrait leading troops. Varied soldiers. Open sky. Match canonical portraits: public/images/figures/liu-bang.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "liu-enters-pass",
  "image": "images/comics/qin-fall-xianyang/panel-02.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "劉邦戴冠率軍走向關隘，士卒在後。畫面沒有任何文字。",
    "zh-CN": "刘邦戴冠率军走向关隘，士卒在后。画面没有任何文字。",
    "en": "Liu Bang in a cap leads troops toward a pass, soldiers behind him. There is no writing."
  },
  "narration": {
    "zh-HK": "劉邦率軍西進，進入關中。秦廷內鬥未止，已難組織有效抵抗。",
    "zh-CN": "刘邦率军西进，进入关中。秦廷内斗未止，已难组织有效抵抗。",
    "en": "Liu Bang marched west into Guanzhong. Court infighting continued, and Qin could no longer organise an effective defence."
  },
  "caption": {
    "title": {
      "zh-HK": "先入關中",
      "zh-CN": "先入关中",
      "en": "Into Guanzhong"
    },
    "text": {
      "zh-HK": "先入關中，使劉邦取得咸陽方向的先機。",
      "zh-CN": "先入关中，使刘邦取得咸阳方向的先机。",
      "en": "Entering Guanzhong first gave Liu Bang the nearer road to Xianyang."
    }
  },
  "nameplates": [
    {
      "figureId": "liu-bang",
      "name": {
        "zh-HK": "劉邦（漢高祖）",
        "zh-CN": "刘邦（汉高祖）",
        "en": "Liu Bang"
      },
      "role": {
        "zh-HK": "先入關中",
        "zh-CN": "先入关中",
        "en": "Rebel leader"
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
          "x": 24,
          "y": 16,
          "w": 16,
          "tail": "left",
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
        }
      ],
      "bubbles": [
        {
          "x": 28,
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
      "label": "liu-bang"
    }
  ],
  "bubbles": [
    {
      "speaker": "liu-bang",
      "text": {
        "zh-HK": "先入咸陽，安撫關中父兄……",
        "zh-CN": "先入咸阳，安抚关中父兄……",
        "en": "Enter Xianyang first and reassure the people of Guanzhong…"
      }
    }
  ]
}
```

---

## Panel 3 — 子嬰投降 / Ziying surrenders

**File:** `public/images/comics/qin-fall-xianyang/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 劉邦兵臨咸陽附近，秦王子嬰投降。
**Story beat (zh-CN):** 刘邦兵临咸阳附近，秦王子婴投降。
**Story beat (en):** Liu Bang’s army approached Xianyang, and the Qin ruler Ziying surrendered.

**Characters and references**

- 子嬰 — `ziying.jpg`.
- 劉邦（漢高祖） — `liu-bang.jpg`.

**Dialogue / overlay cue:** Narration only. Seal blank.

**Scene and staging (left / centre / right)**

- **Left:** Ziying.
- **Right:** Liu Bang.
- City gate behind.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Xianyang gate. Ziying matching new portrait offering a blank seal. Liu Bang matching portrait receiving it. No gore. Open sky. Match canonical portraits: public/images/figures/ziying.jpg, public/images/figures/liu-bang.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "ziying-surrenders",
  "image": "images/comics/qin-fall-xianyang/panel-03.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "子嬰在城門前交出無字印綬，劉邦在對面接受。畫面沒有任何文字。",
    "zh-CN": "子婴在城门前交出无字印绶，刘邦在对面接受。画面没有任何文字。",
    "en": "Ziying offers an unmarked seal-ribbon before the gate while Liu Bang receives it opposite. There is no writing."
  },
  "narration": {
    "zh-HK": "劉邦兵臨咸陽附近，秦王子嬰投降。",
    "zh-CN": "刘邦兵临咸阳附近，秦王子婴投降。",
    "en": "Liu Bang’s army approached Xianyang, and the Qin ruler Ziying surrendered."
  },
  "caption": {
    "title": {
      "zh-HK": "秦王出降",
      "zh-CN": "秦王出降",
      "en": "Qin ruler yields"
    },
    "text": {
      "zh-HK": "投降標誌秦朝統治結束，不是楚漢戰爭結束。",
      "zh-CN": "投降标志秦朝统治结束，不是楚汉战争结束。",
      "en": "The surrender ended Qin rule; it did not end the later Chu–Han war."
    }
  },
  "nameplates": [
    {
      "figureId": "ziying",
      "name": {
        "zh-HK": "子嬰",
        "zh-CN": "子婴",
        "en": "Ziying"
      },
      "role": {
        "zh-HK": "秦王出降",
        "zh-CN": "秦王出降",
        "en": "Qin ruler"
      }
    },
    {
      "figureId": "liu-bang",
      "name": {
        "zh-HK": "劉邦（漢高祖）",
        "zh-CN": "刘邦（汉高祖）",
        "en": "Liu Bang"
      },
      "role": {
        "zh-HK": "受降入城",
        "zh-CN": "受降入城",
        "en": "Rebel leader"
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
      "label": "ziying"
    },
    {
      "x": 68,
      "y": 32,
      "w": 8,
      "h": 14,
      "label": "liu-bang"
    }
  ]
}
```

---

## Panel 4 — 秦朝滅亡 / Qin dynasty ends

**File:** `public/images/comics/qin-fall-xianyang/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 207 年，秦朝滅亡。沉重徭役、嚴刑和各地反抗，使這個王朝只維持了短短十餘年。
**Story beat (zh-CN):** 公元前 207 年，秦朝灭亡。沉重徭役、严刑和各地反抗，使这个王朝只维持了短短十余年。
**Story beat (en):** In 207 BCE the Qin dynasty fell. Heavy labour, harsh penalties and widespread revolt had left it lasting only a little over a decade.

**Characters and references**

- Supporting: unnamed townspeople, varied ages. No named execution.

**Dialogue / overlay cue:** Narration only. Blank banners.

**Scene and staging (left / centre / right)**

- **Centre:** palace gate.
- **Foreground:** watching townspeople.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Xianyang after surrender. Low blank banners, varied townspeople, quiet palace. Open sky. No gore.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "qin-ends",
  "image": "images/comics/qin-fall-xianyang/panel-04.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "咸陽宮闕前旗幟低垂，百姓在遠處觀望。畫面沒有任何文字。",
    "zh-CN": "咸阳宫阙前旗帜低垂，百姓在远处观望。画面没有任何文字。",
    "en": "Banners hang low before Xianyang palaces while people watch from a distance. There is no writing."
  },
  "narration": {
    "zh-HK": "公元前 207 年，秦朝滅亡。沉重徭役、嚴刑和各地反抗，使這個王朝只維持了短短十餘年。",
    "zh-CN": "公元前 207 年，秦朝灭亡。沉重徭役、严刑和各地反抗，使这个王朝只维持了短短十余年。",
    "en": "In 207 BCE the Qin dynasty fell. Heavy labour, harsh penalties and widespread revolt had left it lasting only a little over a decade."
  },
  "caption": {
    "title": {
      "zh-HK": "王朝結束",
      "zh-CN": "王朝结束",
      "en": "Dynasty ended"
    },
    "text": {
      "zh-HK": "統一帝國迅速瓦解，說明嚴刑峻法未能換來長久穩定。",
      "zh-CN": "统一帝国迅速瓦解，说明严刑峻法未能换来长久稳定。",
      "en": "The rapid collapse showed that harsh laws had not produced lasting stability."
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

## Panel 5 — 楚漢繼起 / Chu and Han contend next

**File:** `public/images/comics/qin-fall-xianyang/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 秦亡後，項羽與劉邦隨後爭奪天下。秦朝結束，並不等於戰事立刻停止。
**Story beat (zh-CN):** 秦亡后，项羽与刘邦随后争夺天下。秦朝结束，并不等于战事立刻停止。
**Story beat (en):** After Qin fell, Xiang Yu and Liu Bang fought for power. The end of Qin did not mean the wars stopped at once.

**Characters and references**

- 劉邦（漢高祖） — `liu-bang.jpg`.
- Supporting: distant unnamed Chu troops.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Liu Bang regrouping.
- **Right distance:** Chu column.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Guanzhong after Qin. Liu Bang matching portrait regrouping. Distant Chu troops. Blank banners. Open sky. Match canonical portraits: public/images/figures/liu-bang.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "chu-han-begins",
  "image": "images/comics/qin-fall-xianyang/panel-05.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "劉邦在關中整軍，遠方另有楚軍旗號，兩路人馬尚未交鋒。畫面沒有任何文字。",
    "zh-CN": "刘邦在关中整军，远方另有楚军旗号，两路人马尚未交锋。画面没有任何文字。",
    "en": "Liu Bang regroups in Guanzhong while a distant Chu force appears under blank banners; the two sides have not yet clashed. There is no writing."
  },
  "narration": {
    "zh-HK": "秦亡後，項羽與劉邦隨後爭奪天下。秦朝結束，並不等於戰事立刻停止。",
    "zh-CN": "秦亡后，项羽与刘邦随后争夺天下。秦朝结束，并不等于战事立刻停止。",
    "en": "After Qin fell, Xiang Yu and Liu Bang fought for power. The end of Qin did not mean the wars stopped at once."
  },
  "caption": {
    "title": {
      "zh-HK": "下一場爭奪",
      "zh-CN": "下一场争夺",
      "en": "The next contest"
    },
    "text": {
      "zh-HK": "讀秦亡之後，還要接上楚漢相爭。",
      "zh-CN": "读秦亡之后，还要接上楚汉相争。",
      "en": "After Qin’s fall, the Chu–Han struggle still has to be read."
    }
  },
  "nameplates": [
    {
      "figureId": "liu-bang",
      "name": {
        "zh-HK": "劉邦（漢高祖）",
        "zh-CN": "刘邦（汉高祖）",
        "en": "Liu Bang"
      },
      "role": {
        "zh-HK": "整軍關中",
        "zh-CN": "整军关中",
        "en": "Han leader"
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
      "label": "liu-bang"
    }
  ]
}
```

---

