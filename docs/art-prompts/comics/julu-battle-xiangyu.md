# Comic panel spec — `julu-battle-xiangyu`

巨鹿之戰：破釜沉舟（公元前 207 年） / Battle of Julu: Breaking the Cauldrons (207 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-qin-han-gaps-portraits-spec.md`](../portraits/s1-qin-han-gaps-portraits-spec.md). Workflow: [`docs/antigravity-comic-workflow.md`](../../antigravity-comic-workflow.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Generate any missing Qin–Han gap portraits from [`s1-qin-han-gaps-portraits-spec.md`](../portraits/s1-qin-han-gaps-portraits-spec.md) on `art/s1-qin-han-gaps-portraits` before this comic is drawn. Reuse every portrait already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/xiang-yu.jpg` — red headband, armour, matching canonical portrait

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `xiang-yu` | 項羽 / Xiang Yu | `public/images/figures/xiang-yu.jpg` | 破釜沉舟，擊敗秦軍 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed and must look different from the mains and from one another.

## Exact JSON metadata

```json
{
  "id": "julu-battle-xiangyu",
  "grade": "s1",
  "periodId": "qin-han",
  "topicId": "qin-unification",
  "section": "qin-fall",
  "timelineEventId": "qin-fall-207bc",
  "title": {
    "zh-HK": "巨鹿之戰：破釜沉舟（公元前 207 年）",
    "zh-CN": "巨鹿之战：破釜沉舟（公元前 207 年）",
    "en": "Battle of Julu: Breaking the Cauldrons (207 BCE)"
  },
  "lead": {
    "zh-HK": "五格港漫，重溫秦軍圍趙、援軍觀望、項羽破釜沉舟擊敗秦軍，並取得反秦諸軍的領導優勢。圖中對白為據史事推演的情境演繹。",
    "zh-CN": "五格港漫，重温秦军围赵、援军观望、项羽破釜沉舟击败秦军，并取得反秦诸军的领导优势。图中对白为据史事推演的情境演绎。",
    "en": "Five panels follow the Qin siege of Zhao, hesitant relief armies, Xiang Yu’s destruction of retreat, and his rise among the rebel forces. Speech is dramatised from the historical situation."
  }
}
```



## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/julu-battle-xiangyu/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/julu-battle-xiangyu/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/julu-battle-xiangyu/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/julu-battle-xiangyu/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/julu-battle-xiangyu/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/julu-battle-xiangyu/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/julu-battle-xiangyu/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in timeline `qin-fall-207bc`. Qin besieged Zhao while relief armies hesitated. Xiang Yu destroyed his means of retreat, defeated Qin, and gained leadership among the rebels. Classroom-safe: dust, smoke, broken cooking pots and sunk boats; no gore.

## GitHub handoff

Generate this strip on wave branch `art/s1-qin-han-gaps-comics`, or on per-comic branch `art/comic-julu-battle-xiangyu` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-qin-han-gaps-prompts-log.md`. Never push to `main`. Do not generate images in the spec pull request.

---

## Panel 1 — 秦軍圍趙 / Qin besieges Zhao

**File:** `public/images/comics/julu-battle-xiangyu/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 207 年，秦軍圍攻趙地。諸侯援軍到達後，多不敢進擊。
**Story beat (zh-CN):** 公元前 207 年，秦军围攻赵地。诸侯援军到达后，多不敢进击。
**Story beat (en):** In 207 BCE Qin forces besieged Zhao. Relief armies arrived but mostly held back from attack.

**Characters and references**

- Supporting: unnamed Qin and allied soldiers, varied faces. Xiang Yu may appear small in the allied camp.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** allied camp watching.
- **Right:** Qin siege lines.
- City walls in haze.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Julu plain. Allied soldiers of varied faces behind a rampart; Qin siege camps opposite. Dusty sky. No gore.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "qin-siege-zhao",
  "image": "images/comics/julu-battle-xiangyu/panel-01.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "遠處秦軍營壘圍城，近處諸侯軍在壁壘後觀望。畫面沒有任何文字。",
    "zh-CN": "远处秦军营垒围城，近处诸侯军在壁垒后观望。画面没有任何文字。",
    "en": "Qin camps surround a distant city while allied troops watch from behind their own walls. There is no writing."
  },
  "narration": {
    "zh-HK": "公元前 207 年，秦軍圍攻趙地。諸侯援軍到達後，多不敢進擊。",
    "zh-CN": "公元前 207 年，秦军围攻赵地。诸侯援军到达后，多不敢进击。",
    "en": "In 207 BCE Qin forces besieged Zhao. Relief armies arrived but mostly held back from attack."
  },
  "caption": {
    "title": {
      "zh-HK": "援軍觀望",
      "zh-CN": "援军观望",
      "en": "Relief armies wait"
    },
    "text": {
      "zh-HK": "援軍雖多，卻未立刻投入決戰。",
      "zh-CN": "援军虽多，却未立刻投入决战。",
      "en": "Many relief troops arrived, yet they did not at once join a decisive fight."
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

## Panel 2 — 項羽掌兵 / Xiang Yu takes command

**File:** `public/images/comics/julu-battle-xiangyu/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 項羽取得軍權，決定渡河救趙，不再等待觀望。
**Story beat (zh-CN):** 项羽取得军权，决定渡河救赵，不再等待观望。
**Story beat (en):** Xiang Yu took command and resolved to cross the river to relieve Zhao instead of waiting.

**Characters and references**

- 項羽 — `xiang-yu.jpg`.
- Supporting: Chu soldiers, varied faces.

**Dialogue / overlay cue:** Optional bubble from Xiang Yu.

**Scene and staging (left / centre / right)**

- **Left:** Xiang Yu.
- **Right:** river and waiting boats.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Riverbank dawn. Xiang Yu matching canonical portrait, red headband, armour. Varied Chu soldiers. Open sky. Match canonical portraits: public/images/figures/xiang-yu.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "xiang-takes-command",
  "image": "images/comics/julu-battle-xiangyu/panel-02.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "項羽束紅巾披甲立於河岸，士卒在後整裝。畫面沒有任何文字。",
    "zh-CN": "项羽束红巾披甲立于河岸，士卒在后整装。画面没有任何文字。",
    "en": "Xiang Yu in a red headband and armour stands on the riverbank while soldiers prepare behind him. There is no writing."
  },
  "narration": {
    "zh-HK": "項羽取得軍權，決定渡河救趙，不再等待觀望。",
    "zh-CN": "项羽取得军权，决定渡河救赵，不再等待观望。",
    "en": "Xiang Yu took command and resolved to cross the river to relieve Zhao instead of waiting."
  },
  "caption": {
    "title": {
      "zh-HK": "渡河救趙",
      "zh-CN": "渡河救赵",
      "en": "Crossing to relieve Zhao"
    },
    "text": {
      "zh-HK": "主將改變，援軍才由觀望轉為進擊。",
      "zh-CN": "主将改变，援军才由观望转为进击。",
      "en": "A change of commander turned waiting into an advance."
    }
  },
  "nameplates": [
    {
      "figureId": "xiang-yu",
      "name": {
        "zh-HK": "項羽",
        "zh-CN": "项羽",
        "en": "Xiang Yu"
      },
      "role": {
        "zh-HK": "楚軍主將",
        "zh-CN": "楚军主将",
        "en": "Chu commander"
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
          "x": 22,
          "y": 16,
          "w": 14,
          "tail": "left",
          "breakAt": 5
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
          "w": 32,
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
      "label": "xiang-yu"
    }
  ],
  "bubbles": [
    {
      "speaker": "xiang-yu",
      "text": {
        "zh-HK": "今日渡河，只准向前……",
        "zh-CN": "今日渡河，只准向前……",
        "en": "Cross today, and do not turn back…"
      }
    }
  ]
}
```

---

## Panel 3 — 破釜沉舟 / Cauldrons broken, boats sunk

**File:** `public/images/comics/julu-battle-xiangyu/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 渡河後，項羽下令破釜沉舟，只帶三日糧，表示有進無退。
**Story beat (zh-CN):** 渡河后，项羽下令破釜沉舟，只带三日粮，表示有进无退。
**Story beat (en):** After crossing, Xiang Yu ordered the cauldrons broken and the boats sunk, taking only three days’ grain, to show there would be no retreat.

**Characters and references**

- 項羽 — `xiang-yu.jpg`.
- Supporting: soldiers smashing pots, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** broken pots.
- **Centre:** sinking boats.
- **Right:** Xiang Yu.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. River crossing aftermath. Smashed clay pots, sinking wooden boats, Xiang Yu matching portrait. No gore. Open sky. Match canonical portraits: public/images/figures/xiang-yu.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "break-cauldrons",
  "image": "images/comics/julu-battle-xiangyu/panel-03.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "士卒砸破陶釜，河上舟船下沉，項羽立於岸上。畫面沒有任何文字。",
    "zh-CN": "士卒砸破陶釜，河上舟船下沉，项羽立于岸上。画面没有任何文字。",
    "en": "Soldiers smash clay cooking pots while boats sink; Xiang Yu stands on the bank. There is no writing."
  },
  "narration": {
    "zh-HK": "渡河後，項羽下令破釜沉舟，只帶三日糧，表示有進無退。",
    "zh-CN": "渡河后，项羽下令破釜沉舟，只带三日粮，表示有进无退。",
    "en": "After crossing, Xiang Yu ordered the cauldrons broken and the boats sunk, taking only three days’ grain, to show there would be no retreat."
  },
  "caption": {
    "title": {
      "zh-HK": "斷絕退路",
      "zh-CN": "断绝退路",
      "en": "Retreat cut off"
    },
    "text": {
      "zh-HK": "破釜沉舟是斷退路，不是單純的勇猛姿態。",
      "zh-CN": "破釜沉舟是断退路，不是单纯的勇猛姿态。",
      "en": "Breaking the cauldrons cut off retreat; it was more than a gesture of courage."
    }
  },
  "nameplates": [
    {
      "figureId": "xiang-yu",
      "name": {
        "zh-HK": "項羽",
        "zh-CN": "项羽",
        "en": "Xiang Yu"
      },
      "role": {
        "zh-HK": "斷絕退路",
        "zh-CN": "断绝退路",
        "en": "Chu commander"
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
      "label": "xiang-yu"
    }
  ]
}
```

---

## Panel 4 — 巨鹿交戰 / Fighting at Julu

**File:** `public/images/comics/julu-battle-xiangyu/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 楚軍與秦軍在巨鹿交戰。項羽軍無退路，攻勢猛烈，秦軍受挫。
**Story beat (zh-CN):** 楚军与秦军在巨鹿交战。项羽军无退路，攻势猛烈，秦军受挫。
**Story beat (en):** Chu and Qin fought at Julu. With no retreat, Xiang Yu’s army pressed hard and Qin forces were checked.

**Characters and references**

- 項羽 — `xiang-yu.jpg`.
- Supporting: Chu and Qin soldiers, helmets and faces varied.

**Dialogue / overlay cue:** Narration only. Classroom-safe battle.

**Scene and staging (left / centre / right)**

- **Foreground:** Xiang Yu.
- **Background:** dust and banners without writing.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Julu battlefield dust. Xiang Yu matching portrait directing. Soldiers distinct. Blank banners. No blood. Match canonical portraits: public/images/figures/xiang-yu.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "julu-clash",
  "image": "images/comics/julu-battle-xiangyu/panel-04.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "煙塵中兩軍交鋒，項羽在前景指揮。畫面只有煙塵與兵器，沒有血腥，也沒有文字。",
    "zh-CN": "烟尘中两军交锋，项羽在前景指挥。画面只有烟尘与兵器，没有血腥，也没有文字。",
    "en": "Two armies clash in dust while Xiang Yu directs from the foreground. Dust and weapons only, no gore, no writing."
  },
  "narration": {
    "zh-HK": "楚軍與秦軍在巨鹿交戰。項羽軍無退路，攻勢猛烈，秦軍受挫。",
    "zh-CN": "楚军与秦军在巨鹿交战。项羽军无退路，攻势猛烈，秦军受挫。",
    "en": "Chu and Qin fought at Julu. With no retreat, Xiang Yu’s army pressed hard and Qin forces were checked."
  },
  "caption": {
    "title": {
      "zh-HK": "秦軍受挫",
      "zh-CN": "秦军受挫",
      "en": "Qin checked"
    },
    "text": {
      "zh-HK": "勝負改變了反秦陣營的力量對比。",
      "zh-CN": "胜负改变了反秦阵营的力量对比。",
      "en": "The result changed the balance among the forces opposing Qin."
    }
  },
  "nameplates": [
    {
      "figureId": "xiang-yu",
      "name": {
        "zh-HK": "項羽",
        "zh-CN": "项羽",
        "en": "Xiang Yu"
      },
      "role": {
        "zh-HK": "前線指揮",
        "zh-CN": "前线指挥",
        "en": "Chu commander"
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
      "label": "xiang-yu"
    }
  ]
}
```

---

## Panel 5 — 諸侯推戴 / Leadership among the rebels

**File:** `public/images/comics/julu-battle-xiangyu/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 巨鹿戰後，項羽取得領導反秦諸軍的優勢。秦軍主力受挫，秦廷更難挽回局面。
**Story beat (zh-CN):** 巨鹿战后，项羽取得领导反秦诸军的优势。秦军主力受挫，秦廷更难挽回局面。
**Story beat (en):** After Julu, Xiang Yu gained leadership among the rebel armies. With Qin’s main force checked, the court found recovery harder.

**Characters and references**

- 項羽 — `xiang-yu.jpg`.
- Supporting: allied commanders, varied armour and ages.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** Xiang Yu on a rise.
- **Lower sides:** allied commanders.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. After battle dusk. Xiang Yu matching portrait on a rise. Allied commanders of varied ages below. Blank banners. Open sky. Match canonical portraits: public/images/figures/xiang-yu.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "rebel-leadership",
  "image": "images/comics/julu-battle-xiangyu/panel-05.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "項羽立於高處，各路諸侯將領在下方拱手。畫面沒有任何文字。",
    "zh-CN": "项羽立于高处，各路诸侯将领在下方拱手。画面没有任何文字。",
    "en": "Xiang Yu stands on a rise while allied commanders bow below. There is no writing."
  },
  "narration": {
    "zh-HK": "巨鹿戰後，項羽取得領導反秦諸軍的優勢。秦軍主力受挫，秦廷更難挽回局面。",
    "zh-CN": "巨鹿战后，项羽取得领导反秦诸军的优势。秦军主力受挫，秦廷更难挽回局面。",
    "en": "After Julu, Xiang Yu gained leadership among the rebel armies. With Qin’s main force checked, the court found recovery harder."
  },
  "caption": {
    "title": {
      "zh-HK": "領導優勢",
      "zh-CN": "领导优势",
      "en": "Lead among rebels"
    },
    "text": {
      "zh-HK": "巨鹿之勝讓項羽成為反秦聯軍的核心人物。",
      "zh-CN": "巨鹿之胜让项羽成为反秦联军的核心人物。",
      "en": "Victory at Julu made Xiang Yu the central figure among the anti-Qin armies."
    }
  },
  "nameplates": [
    {
      "figureId": "xiang-yu",
      "name": {
        "zh-HK": "項羽",
        "zh-CN": "项羽",
        "en": "Xiang Yu"
      },
      "role": {
        "zh-HK": "諸侯上將軍",
        "zh-CN": "诸侯上将军",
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
      "label": "xiang-yu"
    }
  ]
}
```

---

