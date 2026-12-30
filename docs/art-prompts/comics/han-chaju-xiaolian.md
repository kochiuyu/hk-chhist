# Comic panel spec — `han-chaju-xiaolian`

漢武帝推行察舉孝廉（公元前 134 年） / Emperor Wu Expands Xiaolian Recommendations (134 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-qin-han-gaps-portraits-spec.md`](../portraits/s1-qin-han-gaps-portraits-spec.md). Workflow: [`docs/antigravity-comic-workflow.md`](../../antigravity-comic-workflow.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Generate any missing Qin–Han gap portraits from [`s1-qin-han-gaps-portraits-spec.md`](../portraits/s1-qin-han-gaps-portraits-spec.md) on `art/s1-qin-han-gaps-portraits` before this comic is drawn. Reuse every portrait already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/emperor-wu.jpg` — imperial mianguan matching canonical portrait

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `emperor-wu` | 漢武帝 / Emperor Wu of Han | `public/images/figures/emperor-wu.jpg` | 命郡國察舉孝廉 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed and must look different from the mains and from one another.

## Exact JSON metadata

```json
{
  "id": "han-chaju-xiaolian",
  "grade": "s1",
  "periodId": "qin-han",
  "topicId": "han-politics-exchange",
  "section": "han-founding-wu",
  "timelineEventId": "han-founding-wu-134bc",
  "title": {
    "zh-HK": "漢武帝推行察舉孝廉（公元前 134 年）",
    "zh-CN": "汉武帝推行察举孝廉（公元前 134 年）",
    "en": "Emperor Wu Expands Xiaolian Recommendations (134 BCE)"
  },
  "lead": {
    "zh-HK": "五格港漫，重溫漢武帝命郡國按孝與廉推薦人才，地方聲譽成為入仕途徑，以及寒門可能被忽略的限制。圖中對白為據史事推演的情境演繹。",
    "zh-CN": "五格港漫，重温汉武帝命郡国按孝与廉推荐人才，地方声誉成为入仕途径，以及寒门可能被忽略的限制。图中对白为据史事推演的情境演绎。",
    "en": "Five panels follow Emperor Wu’s order that commanderies recommend men known for filial conduct and integrity, reputation as a route into office, and the risk that poorer candidates were overlooked. Speech is dramatised from the historical situation."
  }
}
```



## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/han-chaju-xiaolian/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/han-chaju-xiaolian/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/han-chaju-xiaolian/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/han-chaju-xiaolian/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/han-chaju-xiaolian/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/han-chaju-xiaolian/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/han-chaju-xiaolian/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in timeline `han-founding-wu-134bc` and the `han-founding-wu` notes. Emperor Wu required local authorities to recommend people known for filial conduct and integrity. Recommendation made local reputation a route into office. Candidates from poor families could be overlooked if officials knew only the leading clans.

## GitHub handoff

Generate this strip on wave branch `art/s1-qin-han-gaps-comics`, or on per-comic branch `art/comic-han-chaju-xiaolian` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-qin-han-gaps-prompts-log.md`. Never push to `main`. Do not generate images in the spec pull request.

---

## Panel 1 — 朝廷求才 / The court needs officials

**File:** `public/images/comics/han-chaju-xiaolian/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 漢武帝時，朝廷需要從各地選拔官吏，單靠舊有門路並不足夠。
**Story beat (zh-CN):** 汉武帝时，朝廷需要从各地选拔官吏，单靠旧有门路并不足够。
**Story beat (en):** Under Emperor Wu the court needed officials from across the empire. Older channels of recruitment were not enough.

**Characters and references**

- 漢武帝 — `emperor-wu.jpg`.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** Emperor Wu.
- Blank registers on the table.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Chang'an hall. Emperor Wu matching portrait. Blank slips. Open upper wall. Match canonical portraits: public/images/figures/emperor-wu.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "need-officials",
  "image": "images/comics/han-chaju-xiaolian/panel-01.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "漢武帝坐於長安殿上，面前有空白簡冊。畫面沒有任何文字。",
    "zh-CN": "汉武帝坐于长安殿上，面前有空白简册。画面没有任何文字。",
    "en": "Emperor Wu sits in a Chang’an hall with blank registers before him. There is no writing."
  },
  "narration": {
    "zh-HK": "漢武帝時，朝廷需要從各地選拔官吏，單靠舊有門路並不足夠。",
    "zh-CN": "汉武帝时，朝廷需要从各地选拔官吏，单靠旧有门路并不足够。",
    "en": "Under Emperor Wu the court needed officials from across the empire. Older channels of recruitment were not enough."
  },
  "caption": {
    "title": {
      "zh-HK": "選官需求",
      "zh-CN": "选官需求",
      "en": "Need for officials"
    },
    "text": {
      "zh-HK": "帝國擴大後，中央要找到能到地方辦事的人。",
      "zh-CN": "帝国扩大后，中央要找到能到地方办事的人。",
      "en": "A larger empire needed people who could serve beyond the capital."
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
        "zh-HK": "西漢皇帝",
        "zh-CN": "西汉皇帝",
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

## Panel 2 — 詔令察舉 / Order to recommend

**File:** `public/images/comics/han-chaju-xiaolian/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 134 年，漢武帝命郡國舉薦孝廉。孝指孝順父母，廉指操守清白。
**Story beat (zh-CN):** 公元前 134 年，汉武帝命郡国举荐孝廉。孝指孝顺父母，廉指操守清白。
**Story beat (en):** In 134 BCE Emperor Wu ordered commanderies and kingdoms to recommend men known for filial conduct and integrity.

**Characters and references**

- 漢武帝 — `emperor-wu.jpg`.
- Supporting: unnamed clerks, varied ages.

**Dialogue / overlay cue:** Optional bubble from Emperor Wu.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Wu.
- **Right:** clerks receiving the blank order.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Court steps. Emperor Wu matching portrait holding a blank edict. Varied clerks. Open sky. Match canonical portraits: public/images/figures/emperor-wu.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "order-recommend",
  "image": "images/comics/han-chaju-xiaolian/panel-02.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "漢武帝頒下空白詔令，郡吏在階下聽命。畫面沒有任何文字。",
    "zh-CN": "汉武帝颁下空白诏令，郡吏在阶下听命。画面没有任何文字。",
    "en": "Emperor Wu issues a blank order while commandery clerks listen below the steps. There is no writing."
  },
  "narration": {
    "zh-HK": "公元前 134 年，漢武帝命郡國舉薦孝廉。孝指孝順父母，廉指操守清白。",
    "zh-CN": "公元前 134 年，汉武帝命郡国举荐孝廉。孝指孝顺父母，廉指操守清白。",
    "en": "In 134 BCE Emperor Wu ordered commanderies and kingdoms to recommend men known for filial conduct and integrity."
  },
  "caption": {
    "title": {
      "zh-HK": "孝廉標準",
      "zh-CN": "孝廉标准",
      "en": "Filial and incorrupt"
    },
    "text": {
      "zh-HK": "察舉把品行名聲寫進入仕條件。",
      "zh-CN": "察举把品行名声写进入仕条件。",
      "en": "Recommendation made conduct and reputation conditions for office."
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
        "zh-HK": "下詔察舉",
        "zh-CN": "下诏察举",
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
          "x": 24,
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
      "label": "emperor-wu"
    }
  ],
  "bubbles": [
    {
      "speaker": "emperor-wu",
      "text": {
        "zh-HK": "郡國各舉孝廉，送到京師任用……",
        "zh-CN": "郡国各举孝廉，送到京师任用……",
        "en": "Let each commandery recommend filial and incorrupt men for service at the capital…"
      }
    }
  ]
}
```

---

## Panel 3 — 地方訪查 / Local inquiry

**File:** `public/images/comics/han-chaju-xiaolian/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 地方長官訪查人選，向朝廷推薦。地方聲譽成為士人入仕的重要條件。
**Story beat (zh-CN):** 地方长官访查人选，向朝廷推荐。地方声誉成为士人入仕的重要条件。
**Story beat (en):** Local officials inquired into candidates and recommended them to the court. Local reputation became an important route into office.

**Characters and references**

- Supporting: unnamed clerks, elders and candidates, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** clerk with blank register.
- **Right:** local candidate and elder.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Han village courtyard. Varied clerks, elders and a young candidate. Blank register. Open sky.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "local-inquiry",
  "image": "images/comics/han-chaju-xiaolian/panel-03.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "郡吏在鄉里訪問長者與士人，簿冊空白。畫面沒有任何文字。",
    "zh-CN": "郡吏在乡里访问长者与士人，簿册空白。画面没有任何文字。",
    "en": "Commandery clerks question elders and local scholars; the register is blank. There is no writing."
  },
  "narration": {
    "zh-HK": "地方長官訪查人選，向朝廷推薦。地方聲譽成為士人入仕的重要條件。",
    "zh-CN": "地方长官访查人选，向朝廷推荐。地方声誉成为士人入仕的重要条件。",
    "en": "Local officials inquired into candidates and recommended them to the court. Local reputation became an important route into office."
  },
  "caption": {
    "title": {
      "zh-HK": "名聲入仕",
      "zh-CN": "名声入仕",
      "en": "Reputation and office"
    },
    "text": {
      "zh-HK": "能否被推薦，往往先取決於地方上怎樣評價一個人。",
      "zh-CN": "能否被推荐，往往先取决于地方上怎样评价一个人。",
      "en": "Whether a man was recommended often depended first on how his locality judged him."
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

## Panel 4 — 太學與察舉 / Academy and recommendation

**File:** `public/images/comics/han-chaju-xiaolian/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 太學重視經學訓練，察舉則讓地方名聲成為入仕途徑。兩條路同時存在。
**Story beat (zh-CN):** 太学重视经学训练，察举则让地方名声成为入仕途径。两条路同时存在。
**Story beat (en):** The Imperial Academy stressed classical training, while recommendation made local reputation a path to office. Both routes existed together.

**Characters and references**

- Supporting: unnamed students and clerks.

**Dialogue / overlay cue:** Narration only. Slips blank.

**Scene and staging (left / centre / right)**

- **Left:** academy students.
- **Right:** recommended candidate departing.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Split Chang'an scene. Academy courtyard and departing recommended scholar. Blank slips. Open sky.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "two-routes",
  "image": "images/comics/han-chaju-xiaolian/panel-04.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "一側太學生捧空白經簡，另一側郡吏送推薦人選上路。畫面沒有任何文字。",
    "zh-CN": "一侧太学生捧空白经简，另一侧郡吏送推荐人选上路。画面没有任何文字。",
    "en": "Academy students hold blank classics on one side; clerks send a recommended candidate on the road on the other. There is no writing."
  },
  "narration": {
    "zh-HK": "太學重視經學訓練，察舉則讓地方名聲成為入仕途徑。兩條路同時存在。",
    "zh-CN": "太学重视经学训练，察举则让地方名声成为入仕途径。两条路同时存在。",
    "en": "The Imperial Academy stressed classical training, while recommendation made local reputation a path to office. Both routes existed together."
  },
  "caption": {
    "title": {
      "zh-HK": "兩條入仕路",
      "zh-CN": "两条入仕路",
      "en": "Two routes to office"
    },
    "text": {
      "zh-HK": "讀書和名聲都可以通向官職，但門檻並不相同。",
      "zh-CN": "读书和名声都可以通向官职，但门槛并不相同。",
      "en": "Study and reputation could both lead to office, but the entry conditions were not the same."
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

## Panel 5 — 寒門難薦 / Poorer candidates overlooked

**File:** `public/images/comics/han-chaju-xiaolian/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 若推薦人只熟悉本地大族，寒門子弟即使有才幹，也可能難以獲薦。
**Story beat (zh-CN):** 若推荐人只熟悉本地大族，寒门子弟即使有才干，也可能难以获荐。
**Story beat (en):** If recommending officials knew only the leading local clans, talented men from poorer families could still be overlooked.

**Characters and references**

- Supporting: unnamed clan candidate, poorer scholar, and clerk, all distinct.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** clan candidate inside.
- **Right:** poorer scholar at the gate.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Commandery gate. Distinct clan youth inside and poorer scholar outside. Clerk between them. Open sky.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "clan-limit",
  "image": "images/comics/han-chaju-xiaolian/panel-05.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "大族子弟被引見，遠處寒士在門外等候。畫面沒有任何文字。",
    "zh-CN": "大族子弟被引见，远处寒士在门外等候。画面没有任何文字。",
    "en": "A son of a leading clan is presented while a poorer scholar waits outside the gate. There is no writing."
  },
  "narration": {
    "zh-HK": "若推薦人只熟悉本地大族，寒門子弟即使有才幹，也可能難以獲薦。",
    "zh-CN": "若推荐人只熟悉本地大族，寒门子弟即使有才干，也可能难以获荐。",
    "en": "If recommending officials knew only the leading local clans, talented men from poorer families could still be overlooked."
  },
  "caption": {
    "title": {
      "zh-HK": "察舉限制",
      "zh-CN": "察举限制",
      "en": "Limits of recommendation"
    },
    "text": {
      "zh-HK": "察舉打開地方入仕之路，也讓地方人際網絡影響誰能被看見。",
      "zh-CN": "察举打开地方入仕之路，也让地方人际网络影响谁能被看见。",
      "en": "Recommendation opened a local route to office, and local networks shaped who was seen."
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

