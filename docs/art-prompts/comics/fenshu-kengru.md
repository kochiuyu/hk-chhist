# Comic panel spec — `fenshu-kengru`

焚書坑儒（公元前 213–前 212 年） / Book Burning and Scholar Executions (213–212 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-qin-han-gaps-portraits-spec.md`](../portraits/s1-qin-han-gaps-portraits-spec.md). Workflow: [`docs/antigravity-comic-workflow.md`](../../antigravity-comic-workflow.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Generate any missing Qin–Han gap portraits from [`s1-qin-han-gaps-portraits-spec.md`](../portraits/s1-qin-han-gaps-portraits-spec.md) on `art/s1-qin-han-gaps-portraits` before this comic is drawn. Reuse every portrait already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/qin-shi-huang.jpg` — stern First Emperor, tall mianguan, black-and-crimson robe
- `public/images/figures/li-si.jpg` — broad composed chancellor, neat beard, Qin official cap

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `qin-shi-huang` | 秦始皇 / First Emperor of Qin | `public/images/figures/qin-shi-huang.jpg` | 下令限制民間典籍 |
| `li-si` | 李斯 / Li Si | `public/images/figures/li-si.jpg` | 提出焚書建議的丞相 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed and must look different from the mains and from one another.

## Exact JSON metadata

```json
{
  "id": "fenshu-kengru",
  "grade": "s1",
  "periodId": "qin-han",
  "topicId": "qin-unification",
  "section": "qin-measures",
  "timelineEventId": "qin-measures-213bc",
  "title": {
    "zh-HK": "焚書坑儒（公元前 213–前 212 年）",
    "zh-CN": "焚书坑儒（公元前 213–前 212 年）",
    "en": "Book Burning and Scholar Executions (213–212 BCE)"
  },
  "lead": {
    "zh-HK": "五格港漫，重溫李斯建議限制民間典籍、實用書籍獲豁免，以及《史記》所載咸陽處死事件。後世常把兩事合稱焚書坑儒，但死者身分仍有討論。圖中對白為據史事推演的情境演繹。",
    "zh-CN": "五格港漫，重温李斯建议限制民间典籍、实用书籍获豁免，以及《史记》所载咸阳处死事件。后世常把两事合称焚书坑儒，但死者身份仍有讨论。图中对白为据史事推演的情境演绎。",
    "en": "Five panels follow Li Si’s proposal to restrict private books, the exemption of practical manuals, and the Shiji account of executions at Xianyang. Later writers paired the two events, while the victims’ identities remain debated. Speech is dramatised from the historical situation."
  }
}
```

This strip’s `timelineEventId` is `qin-measures-213bc`. After Antigravity wires the comic, also add `"qin-measures-212bc": "fenshu-kengru"` to `relatedComics` in `src/data/important-events.json`, because the 212 BCE row has no strip of its own.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/fenshu-kengru/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/fenshu-kengru/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/fenshu-kengru/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/fenshu-kengru/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/fenshu-kengru/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/fenshu-kengru/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/fenshu-kengru/panel-0N.jpg` with `"width": 1152, "height": 864`.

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

Grounded in `qin-unification` / `qin-measures` and `qin-fall`, timeline `qin-measures-213bc` and `qin-measures-212bc`. In 213 BCE Li Si proposed restricting private historical and classical books to curb criticism using the past. Medical, farming and divination texts were exempt. The Shiji records executions at Xianyang in 212 BCE; later writers paired this with book burning, while the victims’ identities remain debated. Classroom-safe: no burning bodies, no pits, no executions on the page.

## GitHub handoff

Generate this strip on wave branch `art/s1-qin-han-gaps-comics`, or on per-comic branch `art/comic-fenshu-kengru` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-qin-han-gaps-prompts-log.md`. Never push to `main`. Do not generate images in the spec pull request.

---

## Panel 1 — 朝臣爭論分封 / Court debate on enfeoffment

**File:** `public/images/comics/fenshu-kengru/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 213 年前後，朝臣爭論應否恢復分封。秦始皇要防止有人以古非今。
**Story beat (zh-CN):** 公元前 213 年前后，朝臣争论应否恢复分封。秦始皇要防止有人以古非今。
**Story beat (en):** Around 213 BCE officials disputed whether to restore hereditary states. The emperor sought to stop criticism that used the past against the present.

**Characters and references**

- 秦始皇 — `qin-shi-huang.jpg`.
- 李斯 — `li-si.jpg`.
- Supporting: unnamed Qin courtiers, varied ages and caps.

**Dialogue / overlay cue:** Optional bubble from Li Si. Slips blank.

**Scene and staging (left / centre / right)**

- **Left:** Qin Shi Huang on the dais.
- **Right:** Li Si with blank slips.
- Courtiers behind, faces distinct.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Xianyang audience hall. Left: Qin Shi Huang matching the canonical portrait, tall beaded crown, black-and-crimson robe, seated high. Right: Li Si matching the canonical portrait, holding blank bamboo slips. Varied unnamed courtiers. Open top haze. Match canonical portraits: public/images/figures/qin-shi-huang.jpg, public/images/figures/li-si.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "court-debate-feudal",
  "image": "images/comics/fenshu-kengru/panel-01.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "秦始皇坐於左側殿上，李斯立於右側持空白竹簡。畫面沒有任何文字。",
    "zh-CN": "秦始皇坐于左侧殿上，李斯立于右侧持空白竹简。画面没有任何文字。",
    "en": "The First Emperor sits at left in the hall while Li Si stands at right holding blank bamboo slips. There is no writing."
  },
  "narration": {
    "zh-HK": "公元前 213 年前後，朝臣爭論應否恢復分封。秦始皇要防止有人以古非今。",
    "zh-CN": "公元前 213 年前后，朝臣争论应否恢复分封。秦始皇要防止有人以古非今。",
    "en": "Around 213 BCE officials disputed whether to restore hereditary states. The emperor sought to stop criticism that used the past against the present."
  },
  "caption": {
    "title": {
      "zh-HK": "以古議今",
      "zh-CN": "以古议今",
      "en": "Using the past to criticise"
    },
    "text": {
      "zh-HK": "分封爭論成為限制民間典籍的背景。",
      "zh-CN": "分封争论成为限制民间典籍的背景。",
      "en": "The enfeoffment dispute formed the background to restrictions on private books."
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
        "zh-HK": "秦帝",
        "zh-CN": "秦帝",
        "en": "Qin emperor"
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
        "zh-HK": "秦相",
        "zh-CN": "秦相",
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
      ],
      "bubbles": [
        {
          "x": 58,
          "y": 18,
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
        },
        {
          "x": 78,
          "y": 84
        }
      ],
      "bubbles": [
        {
          "x": 52,
          "y": 20,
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
      "label": "qin-shi-huang"
    },
    {
      "x": 68,
      "y": 32,
      "w": 8,
      "h": 14,
      "label": "li-si"
    }
  ],
  "bubbles": [
    {
      "speaker": "li-si",
      "text": {
        "zh-HK": "若以古非今，法令便難以通行……",
        "zh-CN": "若以古非今，法令便难以通行……",
        "en": "If the past is used against today’s laws, orders will not hold…"
      }
    }
  ]
}
```

---

## Panel 2 — 李斯建議禁書 / Li Si proposes the book ban

**File:** `public/images/comics/fenshu-kengru/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 李斯建議禁毀民間若干典籍，限制私人收藏《詩》《書》一類書籍。
**Story beat (zh-CN):** 李斯建议禁毁民间若干典籍，限制私人收藏《诗》《书》一类书籍。
**Story beat (en):** Li Si proposed destroying certain private texts and restricting private copies of works such as the Odes and Documents.

**Characters and references**

- 李斯 — `li-si.jpg`.
- 秦始皇 — `qin-shi-huang.jpg`.

**Dialogue / overlay cue:** Narration only. Memorial slip blank.

**Scene and staging (left / centre / right)**

- **Centre-left:** Li Si presenting the blank slip.
- **Right:** the emperor listening.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Closer court view. Li Si bows slightly with a blank memorial slip. Qin Shi Huang listens, faces matching canonical portraits. Empty upper wall. Match canonical portraits: public/images/figures/li-si.jpg, public/images/figures/qin-shi-huang.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "li-si-proposes",
  "image": "images/comics/fenshu-kengru/panel-02.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "李斯在殿中呈上空白奏簡，秦始皇在旁聽取。畫面沒有任何文字。",
    "zh-CN": "李斯在殿中呈上空白奏简，秦始皇在旁听取。画面没有任何文字。",
    "en": "Li Si presents a blank memorial slip in the hall while the First Emperor listens. There is no writing."
  },
  "narration": {
    "zh-HK": "李斯建議禁毀民間若干典籍，限制私人收藏《詩》《書》一類書籍。",
    "zh-CN": "李斯建议禁毁民间若干典籍，限制私人收藏《诗》《书》一类书籍。",
    "en": "Li Si proposed destroying certain private texts and restricting private copies of works such as the Odes and Documents."
  },
  "caption": {
    "title": {
      "zh-HK": "焚書建議",
      "zh-CN": "焚书建议",
      "en": "The book-burning proposal"
    },
    "text": {
      "zh-HK": "建議針對民間私藏，並非焚毀所有書籍。",
      "zh-CN": "建议针对民间私藏，并非焚毁所有书籍。",
      "en": "The proposal targeted private holdings, not every book in the empire."
    }
  },
  "nameplates": [
    {
      "figureId": "li-si",
      "name": {
        "zh-HK": "李斯",
        "zh-CN": "李斯",
        "en": "Li Si"
      },
      "role": {
        "zh-HK": "提出建議",
        "zh-CN": "提出建议",
        "en": "Policy proposer"
      }
    },
    {
      "figureId": "qin-shi-huang",
      "name": {
        "zh-HK": "秦始皇",
        "zh-CN": "秦始皇",
        "en": "First Emperor of Qin"
      },
      "role": {
        "zh-HK": "聽取建議",
        "zh-CN": "听取建议",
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
      "label": "li-si"
    },
    {
      "x": 68,
      "y": 32,
      "w": 8,
      "h": 14,
      "label": "qin-shi-huang"
    }
  ]
}
```

---

## Panel 3 — 收繳與豁免 / Surrender and exemption

**File:** `public/images/comics/fenshu-kengru/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 朝廷收繳民間若干典籍。醫藥、卜筮和種樹等實用書籍獲准豁免。
**Story beat (zh-CN):** 朝廷收缴民间若干典籍。医药、卜筮和种树等实用书籍获准豁免。
**Story beat (en):** The court gathered certain private texts. Medical, divination and farming manuals were exempt.

**Characters and references**

- Supporting: unnamed Qin clerks of different ages. No named figure required.

**Dialogue / overlay cue:** Narration only. All slips blank.

**Scene and staging (left / centre / right)**

- **Left:** clerks stacking blank classical slips.
- **Right:** a separate pile of practical manuals.
- Distant courtyard smoke only, no bodies.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Courtyard of blank bamboo bundles. Unnamed clerks with varied faces sort two piles. Distant thin smoke from a stone brazier, no people harmed. Open sky at top.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "exempt-practical-books",
  "image": "images/comics/fenshu-kengru/panel-03.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "秦吏在庭中分揀空白竹簡，一側另放實用書堆。畫面沒有任何文字。",
    "zh-CN": "秦吏在庭中分拣空白竹简，一侧另放实用书堆。画面没有任何文字。",
    "en": "Qin clerks sort blank bamboo slips in a courtyard, with a separate pile of practical manuals. There is no writing."
  },
  "narration": {
    "zh-HK": "朝廷收繳民間若干典籍。醫藥、卜筮和種樹等實用書籍獲准豁免。",
    "zh-CN": "朝廷收缴民间若干典籍。医药、卜筮和种树等实用书籍获准豁免。",
    "en": "The court gathered certain private texts. Medical, divination and farming manuals were exempt."
  },
  "caption": {
    "title": {
      "zh-HK": "實用書獲免",
      "zh-CN": "实用书获免",
      "en": "Practical books spared"
    },
    "text": {
      "zh-HK": "豁免說明禁令有範圍，並非一切書寫都被禁止。",
      "zh-CN": "豁免说明禁令有范围，并非一切书写都被禁止。",
      "en": "The exemption shows the ban had limits; not all writing was forbidden."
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

## Panel 4 — 史載咸陽事件 / The Xianyang account of 212 BCE

**File:** `public/images/comics/fenshu-kengru/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 《史記》記述公元前 212 年咸陽有多人被處死。死者身分仍有爭議，後世常把此事與焚書並論。
**Story beat (zh-CN):** 《史记》记述公元前 212 年咸阳有多人被处死。死者身份仍有争议，后世常把此事与焚书并论。
**Story beat (en):** The Shiji records executions at Xianyang in 212 BCE. The victims’ identities remain debated. Later writers paired this event with book burning.

**Characters and references**

- Supporting: unnamed scholars and guards, varied faces. No execution.

**Dialogue / overlay cue:** Narration only. Classroom-safe.

**Scene and staging (left / centre / right)**

- **Left:** quiet guards at an arch.
- **Right:** scholars walking away.
- Fallen blank scroll on the steps.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Overcast palace corridor. Unnamed scholars with varied beards walk away. Guards stand still. A blank scroll on the steps. No pits, no blood, no execution.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "xianyang-212",
  "image": "images/comics/fenshu-kengru/panel-04.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "陰沉的咸陽廊道，學者神情凝重離去，地上有空白書卷。畫面沒有處決場面，也沒有文字。",
    "zh-CN": "阴沉的咸阳廊道，学者神情凝重离去，地上有空白书卷。画面没有处决场面，也没有文字。",
    "en": "A sombre Xianyang corridor; scholars leave with grave faces beside blank scrolls. No execution is shown and there is no writing."
  },
  "narration": {
    "zh-HK": "《史記》記述公元前 212 年咸陽有多人被處死。死者身分仍有爭議，後世常把此事與焚書並論。",
    "zh-CN": "《史记》记述公元前 212 年咸阳有多人被处死。死者身份仍有争议，后世常把此事与焚书并论。",
    "en": "The Shiji records executions at Xianyang in 212 BCE. The victims’ identities remain debated. Later writers paired this event with book burning."
  },
  "caption": {
    "title": {
      "zh-HK": "史有爭議",
      "zh-CN": "史有争议",
      "en": "A debated record"
    },
    "text": {
      "zh-HK": "課堂只採用史書記載與後世並稱，不把爭議身分寫成定論。",
      "zh-CN": "课堂只采用史书记载与后世并称，不把争议身份写成定论。",
      "en": "The classroom uses the historical record and the later pairing, without settling the disputed identities."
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

## Panel 5 — 後世合稱 / Later pairing of the two events

**File:** `public/images/comics/fenshu-kengru/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 後世把限制典籍和咸陽處死合稱焚書坑儒，用來說明秦朝壓制異議。閱讀時仍要分開兩年的記載。
**Story beat (zh-CN):** 后世把限制典籍和咸阳处死合称焚书坑儒，用来说明秦朝压制异议。阅读时仍要分开两年的记载。
**Story beat (en):** Later writers joined the book restrictions and the Xianyang executions under one label to describe Qin’s silencing of criticism. The two years of records should still be read separately.

**Characters and references**

- 秦始皇 — `qin-shi-huang.jpg`.
- 李斯 — `li-si.jpg`.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Li Si.
- **Right:** Qin Shi Huang.
- Blank slips on the table.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Quiet hall after the policy. Li Si and Qin Shi Huang matching portraits, blank slips on a table, open upper wall. Match canonical portraits: public/images/figures/qin-shi-huang.jpg, public/images/figures/li-si.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "later-pairing",
  "image": "images/comics/fenshu-kengru/panel-05.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "李斯與秦始皇分立殿中，案上只有空白竹簡。畫面沒有任何文字。",
    "zh-CN": "李斯与秦始皇分立殿中，案上只有空白竹简。画面没有任何文字。",
    "en": "Li Si and the First Emperor stand apart in the hall with only blank slips on the table. There is no writing."
  },
  "narration": {
    "zh-HK": "後世把限制典籍和咸陽處死合稱焚書坑儒，用來說明秦朝壓制異議。閱讀時仍要分開兩年的記載。",
    "zh-CN": "后世把限制典籍和咸阳处死合称焚书坑儒，用来说明秦朝压制异议。阅读时仍要分开两年的记载。",
    "en": "Later writers joined the book restrictions and the Xianyang executions under one label to describe Qin’s silencing of criticism. The two years of records should still be read separately."
  },
  "caption": {
    "title": {
      "zh-HK": "合稱與分讀",
      "zh-CN": "合称与分读",
      "en": "A later label"
    },
    "text": {
      "zh-HK": "合稱方便記憶，但 213 年和 212 年仍是兩條記載。",
      "zh-CN": "合称方便记忆，但 213 年和 212 年仍是两条记载。",
      "en": "The joint label is easy to remember, yet 213 BCE and 212 BCE remain two records."
    }
  },
  "nameplates": [
    {
      "figureId": "li-si",
      "name": {
        "zh-HK": "李斯",
        "zh-CN": "李斯",
        "en": "Li Si"
      },
      "role": {
        "zh-HK": "秦相",
        "zh-CN": "秦相",
        "en": "Qin chancellor"
      }
    },
    {
      "figureId": "qin-shi-huang",
      "name": {
        "zh-HK": "秦始皇",
        "zh-CN": "秦始皇",
        "en": "First Emperor of Qin"
      },
      "role": {
        "zh-HK": "秦帝",
        "zh-CN": "秦帝",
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
      "label": "li-si"
    },
    {
      "x": 68,
      "y": 32,
      "w": 8,
      "h": 14,
      "label": "qin-shi-huang"
    }
  ]
}
```

---

