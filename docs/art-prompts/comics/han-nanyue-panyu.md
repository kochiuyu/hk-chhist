# Comic panel spec — `han-nanyue-panyu`

漢平南越與番禺歸漢（公元前 111 年） / Han Conquest of Nanyue and the Fall of Panyu (111 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-qin-han-gaps-portraits-spec.md`](../portraits/s1-qin-han-gaps-portraits-spec.md). Workflow: [`docs/antigravity-comic-workflow.md`](../../antigravity-comic-workflow.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Generate any missing Qin–Han gap portraits from [`s1-qin-han-gaps-portraits-spec.md`](../portraits/s1-qin-han-gaps-portraits-spec.md) on `art/s1-qin-han-gaps-portraits` before this comic is drawn. Reuse every portrait already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/emperor-wu.jpg` — canonical portrait; Zhao Tuo died in 137 BCE and must not appear as a living king in 111 BCE

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `emperor-wu` | 漢武帝 / Emperor Wu of Han | `public/images/figures/emperor-wu.jpg` | 下令南征南越 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed and must look different from the mains and from one another.

## Exact JSON metadata

```json
{
  "id": "han-nanyue-panyu",
  "grade": "s1",
  "periodId": "qin-han",
  "topicId": "han-politics-exchange",
  "section": "han-founding-wu",
  "timelineEventId": "nanyue-annexed",
  "title": {
    "zh-HK": "漢平南越與番禺歸漢（公元前 111 年）",
    "zh-CN": "汉平南越与番禺归汉（公元前 111 年）",
    "en": "Han Conquest of Nanyue and the Fall of Panyu (111 BCE)"
  },
  "lead": {
    "zh-HK": "五格港漫，重溫南越內部爭論、漢軍南下、攻取番禺、嶺南設郡，以及今香港一帶屬南海郡番禺縣。趙佗已卒，不出現於本篇。圖中對白為據史事推演的情境演繹。",
    "zh-CN": "五格港漫，重温南越内部争论、汉军南下、攻取番禺、岭南设郡，以及今香港一带属南海郡番禺县。赵佗已卒，不出现于本篇。图中对白为据史事推演的情境演绎。",
    "en": "Five panels follow the split at the Nanyue court, Han’s southern campaign, the taking of Panyu, the new Lingnan commanderies, and present-day Hong Kong within Panyu County of Nanhai. Zhao Tuo had already died and does not appear. Speech is dramatised from the historical situation."
  }
}
```

Do not use `zhao-tuo.jpg` in this strip. Zhao Tuo died in 137 BCE. The 111 BCE Nanyue court is shown with unnamed figures.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/han-nanyue-panyu/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/han-nanyue-panyu/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/han-nanyue-panyu/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/han-nanyue-panyu/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/han-nanyue-panyu/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/han-nanyue-panyu/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/han-nanyue-panyu/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in timeline `nanyue-annexed`. Nanyue had been centred on Panyu since the fall of Qin. Under Emperor Wu, its court split over whether to accept direct Han rule. In 111 BCE Han forces took Panyu and the kingdom ended. Han established commanderies in Lingnan. Present-day Hong Kong lay in Panyu County, Nanhai Commandery. Classroom-safe: no gore.

## GitHub handoff

Generate this strip on wave branch `art/s1-qin-han-gaps-comics`, or on per-comic branch `art/comic-han-nanyue-panyu` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-qin-han-gaps-prompts-log.md`. Never push to `main`. Do not generate images in the spec pull request.

---

## Panel 1 — 南越內爭 / Nanyue court divides

**File:** `public/images/comics/han-nanyue-panyu/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 到漢武帝時，南越朝廷內部就應否歸入漢朝直接管治發生衝突。
**Story beat (zh-CN):** 到汉武帝时，南越朝廷内部就应否归入汉朝直接管治发生冲突。
**Story beat (en):** Under Emperor Wu, the Nanyue court split over whether to accept direct Han rule.

**Characters and references**

- Supporting: unnamed Nanyue courtiers, varied southern dress and faces. Zhao Tuo absent.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left and right:** opposing court groups.
- Panyu hall.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Panyu palace. Unnamed Nanyue courtiers of varied ages arguing. No Zhao Tuo. Open wall.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "nanyue-split",
  "image": "images/comics/han-nanyue-panyu/panel-01.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "番禺殿中兩派南越官員對立，神情緊張。畫面沒有任何文字。",
    "zh-CN": "番禺殿中两派南越官员对立，神情紧张。画面没有任何文字。",
    "en": "Two groups of Nanyue officials face each other tensely in a Panyu hall. There is no writing."
  },
  "narration": {
    "zh-HK": "到漢武帝時，南越朝廷內部就應否歸入漢朝直接管治發生衝突。",
    "zh-CN": "到汉武帝时，南越朝廷内部就应否归入汉朝直接管治发生冲突。",
    "en": "Under Emperor Wu, the Nanyue court split over whether to accept direct Han rule."
  },
  "caption": {
    "title": {
      "zh-HK": "歸漢爭論",
      "zh-CN": "归汉争论",
      "en": "Debate over Han rule"
    },
    "text": {
      "zh-HK": "南越並非鐵板一塊，內部已有是否歸漢的分歧。",
      "zh-CN": "南越并非铁板一块，内部已有是否归汉的分歧。",
      "en": "Nanyue was not united; its court already disagreed over submission to Han."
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

## Panel 2 — 漢軍南下 / Han armies move south

**File:** `public/images/comics/han-nanyue-panyu/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 漢武帝決定用兵。漢軍向嶺南推進，目標是南越中心番禺。
**Story beat (zh-CN):** 汉武帝决定用兵。汉军向岭南推进，目标是南越中心番禺。
**Story beat (en):** Emperor Wu chose war. Han armies moved into Lingnan toward Panyu, the Nanyue centre.

**Characters and references**

- 漢武帝 — `emperor-wu.jpg`.
- Supporting: unnamed Han soldiers.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Upper:** Emperor Wu.
- **Lower:** river campaign.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Chang'an order above, Lingnan river boats below. Emperor Wu matching portrait. Varied soldiers. Open sky. Match canonical portraits: public/images/figures/emperor-wu.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "han-southward",
  "image": "images/comics/han-nanyue-panyu/panel-02.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "漢武帝在長安下令，下方漢軍沿嶺南水道前進。畫面沒有任何文字。",
    "zh-CN": "汉武帝在长安下令，下方汉军沿岭南水道前进。画面没有任何文字。",
    "en": "Emperor Wu gives orders in Chang’an while Han troops advance along Lingnan waterways below. There is no writing."
  },
  "narration": {
    "zh-HK": "漢武帝決定用兵。漢軍向嶺南推進，目標是南越中心番禺。",
    "zh-CN": "汉武帝决定用兵。汉军向岭南推进，目标是南越中心番禺。",
    "en": "Emperor Wu chose war. Han armies moved into Lingnan toward Panyu, the Nanyue centre."
  },
  "caption": {
    "title": {
      "zh-HK": "南征開始",
      "zh-CN": "南征开始",
      "en": "Southern campaign"
    },
    "text": {
      "zh-HK": "朝廷爭論失敗後，戰爭成為解決南越問題的手段。",
      "zh-CN": "朝廷争论失败后，战争成为解决南越问题的手段。",
      "en": "When court bargaining failed, war became the means of settling Nanyue."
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
        "zh-HK": "下令南征",
        "zh-CN": "下令南征",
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

## Panel 3 — 攻取番禺 / Panyu is taken

**File:** `public/images/comics/han-nanyue-panyu/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 111 年，漢軍攻入番禺，南越國結束。
**Story beat (zh-CN):** 公元前 111 年，汉军攻入番禺，南越国结束。
**Story beat (en):** In 111 BCE Han forces entered Panyu and the kingdom of Nanyue ended.

**Characters and references**

- Supporting: unnamed Han and Nanyue soldiers, varied faces.

**Dialogue / overlay cue:** Narration only. Classroom-safe.

**Scene and staging (left / centre / right)**

- **Centre:** Panyu gate.
- Han troops entering, defenders yielding.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Panyu gate. Han soldiers enter; Nanyue defenders lower weapons. No blood. Open sky.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "panyu-taken",
  "image": "images/comics/han-nanyue-panyu/panel-03.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "漢軍進入番禺城門，南越守軍放下兵器。畫面沒有血腥，也沒有文字。",
    "zh-CN": "汉军进入番禺城门，南越守军放下兵器。画面没有血腥，也没有文字。",
    "en": "Han troops enter the Panyu gate as Nanyue defenders lower their weapons. No gore and no writing."
  },
  "narration": {
    "zh-HK": "公元前 111 年，漢軍攻入番禺，南越國結束。",
    "zh-CN": "公元前 111 年，汉军攻入番禺，南越国结束。",
    "en": "In 111 BCE Han forces entered Panyu and the kingdom of Nanyue ended."
  },
  "caption": {
    "title": {
      "zh-HK": "南越結束",
      "zh-CN": "南越结束",
      "en": "Nanyue ends"
    },
    "text": {
      "zh-HK": "番禺失守，標誌南越作為獨立王國的終結。",
      "zh-CN": "番禺失守，标志南越作为独立王国的终结。",
      "en": "The fall of Panyu marked the end of Nanyue as a separate kingdom."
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

## Panel 4 — 嶺南設郡 / Commanderies in Lingnan

**File:** `public/images/comics/han-nanyue-panyu/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 漢軍攻入番禺後，朝廷在嶺南設郡，把當地納入直接管治。
**Story beat (zh-CN):** 汉军攻入番禺后，朝廷在岭南设郡，把当地纳入直接管治。
**Story beat (en):** After taking Panyu, the court established commanderies in Lingnan and brought the region under direct administration.

**Characters and references**

- Supporting: unnamed Han clerks and local people.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** new office.
- **Right:** clerks with blank registers.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Panyu after conquest. Han office, blank registers, varied local people. Open sky.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "lingnan-commanderies",
  "image": "images/comics/han-nanyue-panyu/panel-04.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "漢吏在番禺設立官署，丈量土地，簿冊空白。畫面沒有任何文字。",
    "zh-CN": "汉吏在番禺设立官署，丈量土地，簿册空白。画面没有任何文字。",
    "en": "Han clerks set up offices in Panyu and measure land; the registers are blank. There is no writing."
  },
  "narration": {
    "zh-HK": "漢軍攻入番禺後，朝廷在嶺南設郡，把當地納入直接管治。",
    "zh-CN": "汉军攻入番禺后，朝廷在岭南设郡，把当地纳入直接管治。",
    "en": "After taking Panyu, the court established commanderies in Lingnan and brought the region under direct administration."
  },
  "caption": {
    "title": {
      "zh-HK": "改為郡縣",
      "zh-CN": "改为郡县",
      "en": "Commanderies replace the kingdom"
    },
    "text": {
      "zh-HK": "設郡表示地方長官改由朝廷任免。",
      "zh-CN": "设郡表示地方长官改由朝廷任免。",
      "en": "Commanderies meant local chiefs were now appointed and dismissed by the court."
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

## Panel 5 — 香港屬番禺 / Hong Kong within Panyu

**File:** `public/images/comics/han-nanyue-panyu/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 今香港一帶在南海郡番禺縣範圍內。地方沿革要放回嶺南政局理解。
**Story beat (zh-CN):** 今香港一带在南海郡番禺县范围内。地方沿革要放回岭南政局理解。
**Story beat (en):** The area of present-day Hong Kong lay in Panyu County, Nanhai Commandery. Local history has to be read within Lingnan politics.

**Characters and references**

- Supporting: unnamed coastal villagers and a Han clerk.

**Dialogue / overlay cue:** Narration only. No modern skyline.

**Scene and staging (left / centre / right)**

- **Foreground:** coast and boats.
- **Distance:** Han office.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Ancient Nanhai coast, islands, fishing boats, distant Han office. No modern Hong Kong skyline. No writing. Open sky.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "hong-kong-nanhai",
  "image": "images/comics/han-nanyue-panyu/panel-05.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "南海沿岸島嶼與漁舟，遠方漢式官署。畫面沒有任何文字或現代建築。",
    "zh-CN": "南海沿岸岛屿与渔舟，远方汉式官署。画面没有任何文字或现代建筑。",
    "en": "Coastal islands and fishing boats of the Nanhai shore, with a Han office in the distance. No writing and no modern buildings."
  },
  "narration": {
    "zh-HK": "今香港一帶在南海郡番禺縣範圍內。地方沿革要放回嶺南政局理解。",
    "zh-CN": "今香港一带在南海郡番禺县范围内。地方沿革要放回岭南政局理解。",
    "en": "The area of present-day Hong Kong lay in Panyu County, Nanhai Commandery. Local history has to be read within Lingnan politics."
  },
  "caption": {
    "title": {
      "zh-HK": "地方與嶺南",
      "zh-CN": "地方与岭南",
      "en": "Local and regional"
    },
    "text": {
      "zh-HK": "香港早期行政隸屬，要從南海郡和番禺縣說起。",
      "zh-CN": "香港早期行政隶属，要从南海郡和番禺县说起。",
      "en": "Early administration of Hong Kong starts from Nanhai Commandery and Panyu County."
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

