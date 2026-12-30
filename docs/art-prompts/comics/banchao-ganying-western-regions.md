# Comic panel spec — `banchao-ganying-western-regions`

班超鎮西域與甘英出使大秦（公元 91–97 年） / Ban Chao Holds the Western Regions and Sends Gan Ying towards Daqin (91–97 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-western-regions-expansion-portraits-spec.md`](../portraits/s1-western-regions-expansion-portraits-spec.md). Workflow: [`docs/antigravity-comic-workflow.md`](../../antigravity-comic-workflow.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Generate `gan-ying.jpg` from [`s1-western-regions-expansion-portraits-spec.md`](../portraits/s1-western-regions-expansion-portraits-spec.md) before this comic is drawn. Reuse `ban-chao.jpg` already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/ban-chao.jpg` — scholar-general, sharp jaw, short trimmed beard, bronze-leather lamellar over indigo, frontier beacon behind.
- `public/images/figures/gan-ying.jpg` — Eastern Han envoy, lean clerk-envoy face, short neat beard, slate-and-ochre travel robe. Generate this portrait first.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `ban-chao` | 班超 / Ban Chao | `public/images/figures/ban-chao.jpg` | 西域都護，派甘英西行 |
| `gan-ying` | 甘英 / Gan Ying | `public/images/figures/gan-ying.jpg` | 奉命出使大秦 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact JSON metadata

```json
{
  "id": "banchao-ganying-western-regions",
  "grade": "s1",
  "periodId": "qin-han",
  "topicId": "han-politics-exchange",
  "section": "western-regions",
  "timelineEventId": "western-regions-73",
  "title": {
    "zh-HK": "班超鎮西域與甘英出使大秦（公元 91–97 年）",
    "zh-CN": "班超镇西域与甘英出使大秦（公元 91–97 年）",
    "en": "Ban Chao Holds the Western Regions and Sends Gan Ying (91–97 CE)"
  },
  "lead": {
    "zh-HK": "五格港漫，重溫班超於公元 91 年出任西域都護，以及公元 97 年派甘英經安息到條支、止於波斯灣一帶。圖中對白為據史事推演的情境演繹。",
    "zh-CN": "五格港漫，重温班超于公元 91 年出任西域都护，以及公元 97 年派甘英经安息到条支、止于波斯湾一带。图中对白为据史事推演的情境演绎。",
    "en": "Five panels follow Ban Chao’s appointment as Protector-General in 91 CE and Gan Ying’s 97 CE journey through Parthia to Tiaozhi on the Persian Gulf. Speech is dramatised from the historical situation."
  }
}
```

This strip’s `timelineEventId` is `western-regions-73`, which already has the dedicated strip `banchao-western-regions`. After wiring, do **not** replace that mapping. Do not wire this strip until `gan-ying.jpg` exists.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/banchao-ganying-western-regions/`.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/banchao-ganying-western-regions/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/banchao-ganying-western-regions/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/banchao-ganying-western-regions/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/banchao-ganying-western-regions/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/banchao-ganying-western-regions/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/banchao-ganying-western-regions/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- Maps, slips, banners, seals, coins, plaques, and signs stay **blank of writing**.
- **Visual distinction:** Ban Chao and Gan Ying must match their canonical portraits and look unmistakably distinct. Supporting extras must vary from the mains and from one another.
- Classroom-safe: no graphic gore.

## Overlay safe zones (shared contract)

- **Top strip (about y 0–16%):** narration box.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones.
- **Lower edge (about y 78–100%):** nameplates and caption strip.
- Place named heads in the **middle band** (about y 22–72%).
- Chinese speech uses the six-dot ellipsis `……`. Never start a vertical column with punctuation.

These comics are not yet wired in `src/data/s1/comics.json`. Overlay JSON below is ready to paste after the JPEGs exist.

## Historical grounding

Grounded in `han-politics-exchange` / `western-regions` and the Ban Chao and Gan Ying profiles. In 91 CE Ban Chao became Protector-General of the Western Regions. In 97 CE he sent Gan Ying through Parthia to Tiaozhi on the Persian Gulf, aiming at Daqin, the Roman Empire. Gan Ying heard that the sea voyage could be very long and turned back. He did not enter the Roman heartland, yet his reports widened Han knowledge of western Asia. Do not invent a Roman audience or a completed crossing.

## GitHub handoff

Generate this strip on wave branch `art/s1-western-regions-expansion-comics`, or on per-comic branch `art/comic-banchao-ganying-western-regions`. Log every verbatim prompt in `docs/art-prompts/comics/s1-western-regions-expansion-prompts-log.md`. Never push to `main`. Do not generate images in the spec pull request.

---

## Panel 1 — 出任都護 / Appointed Protector-General

**File:** `public/images/comics/banchao-ganying-western-regions/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 91 年，班超出任西域都護，東漢在西域的經營再有較穩定的官職。
**Story beat (zh-CN):** 公元 91 年，班超出任西域都护，东汉在西域的经营再有较稳定的官职。
**Story beat (en):** In 91 CE Ban Chao becomes Protector-General, giving Eastern Han work in the west a more stable office again.

**Characters and references**

- 班超 — `ban-chao.jpg`.
- Supporting: unnamed oasis envoys, varied dress.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette. 1152x864, 4:3, RGB baseline JPEG. Completely text-free. Leave the top 16 percent as open oasis sky. Ban Chao matching the canonical portrait stands in lamellar armour at a Tarim oasis seat, receiving unnamed oasis envoys. Faces distinct. Match canonical portrait: public/images/figures/ban-chao.jpg.
```

**Overlay copy**

```json
{
  "id": "appointed-protector",
  "image": "images/comics/banchao-ganying-western-regions/panel-01.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "班超披甲立於西域綠洲據點，接待各地使者。畫面沒有任何文字。",
    "zh-CN": "班超披甲立于西域绿洲据点，接待各地使者。画面没有任何文字。",
    "en": "Ban Chao stands in armour at a Western Regions oasis seat, receiving envoys. There is no writing."
  },
  "narration": {
    "zh-HK": "公元 91 年，班超出任西域都護，東漢在西域的經營再有較穩定的官職。",
    "zh-CN": "公元 91 年，班超出任西域都护，东汉在西域的经营再有较稳定的官职。",
    "en": "In 91 CE Ban Chao becomes Protector-General, giving Eastern Han work in the west a more stable office again."
  },
  "caption": {
    "title": { "zh-HK": "復置都護", "zh-CN": "复置都护", "en": "Protectorate restored" },
    "text": {
      "zh-HK": "都護要協調綠洲各國，交通才較能維持。",
      "zh-CN": "都护要协调绿洲各国，交通才较能维持。",
      "en": "A Protector-General had to coordinate oasis states if travel was to continue."
    }
  },
  "nameplates": [
    { "figureId": "ban-chao", "name": { "zh-HK": "班超", "zh-CN": "班超", "en": "Ban Chao" }, "role": { "zh-HK": "西域都護", "zh-CN": "西域都护", "en": "Protector-General" } }
  ],
  "layout": {
    "chinese": {
      "narration": { "x": 2, "y": 1.6, "w": 74 },
      "nameplates": [ { "x": 2, "y": 70 } ],
      "bubbles": []
    },
    "english": {
      "narration": { "x": 2, "y": 1.8, "w": 96 },
      "nameplates": [ { "x": 2, "y": 84 } ],
      "bubbles": []
    }
  }
}
```

---

## Panel 2 — 移駐龜茲 / Seat at Qiuci

**File:** `public/images/comics/banchao-ganying-western-regions/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 班超移駐龜茲，並在疏勒等地留守，利用多個據點維持交通和聯絡。
**Story beat (zh-CN):** 班超移驻龟兹，并在疏勒等地留守，利用多个据点维持交通和联络。
**Story beat (en):** Ban Chao moves his seat to Qiuci and keeps posts such as Shule, using several centres to maintain communications.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette. 1152x864, 4:3, RGB baseline JPEG. Completely text-free. Leave the top 16 percent as open mountain-oasis sky. Ban Chao matching the canonical portrait rides toward a northern Tarim oasis town, unnamed soldiers behind, faces distinct. Match canonical portrait: public/images/figures/ban-chao.jpg.
```

**Overlay copy**

```json
{
  "id": "seat-qiuci",
  "image": "images/comics/banchao-ganying-western-regions/panel-02.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "班超率小隊走向天山南麓的綠洲城。畫面沒有任何文字。",
    "zh-CN": "班超率小队走向天山南麓的绿洲城。画面没有任何文字。",
    "en": "Ban Chao leads a small party towards an oasis town south of the mountains. There is no writing."
  },
  "narration": {
    "zh-HK": "班超移駐龜茲，並在疏勒等地留守，利用多個據點維持交通和聯絡。",
    "zh-CN": "班超移驻龟兹，并在疏勒等地留守，利用多个据点维持交通和联络。",
    "en": "Ban Chao moves his seat to Qiuci and keeps posts such as Shule, using several centres to maintain communications."
  },
  "caption": {
    "title": { "zh-HK": "據點相連", "zh-CN": "据点相连", "en": "Linked posts" },
    "text": {
      "zh-HK": "兵力不多，更要靠綠洲據點維持聯絡。",
      "zh-CN": "兵力不多，更要靠绿洲据点维持联络。",
      "en": "With few troops, linked oasis posts kept contact open."
    }
  },
  "nameplates": [
    { "figureId": "ban-chao", "name": { "zh-HK": "班超", "zh-CN": "班超", "en": "Ban Chao" }, "role": { "zh-HK": "西域都護", "zh-CN": "西域都护", "en": "Protector-General" } }
  ],
  "layout": {
    "chinese": {
      "narration": { "x": 2, "y": 1.6, "w": 74 },
      "nameplates": [ { "x": 2, "y": 70 } ],
      "bubbles": []
    },
    "english": {
      "narration": { "x": 2, "y": 1.8, "w": 96 },
      "nameplates": [ { "x": 2, "y": 84 } ],
      "bubbles": []
    }
  }
}
```

---

## Panel 3 — 遣甘英西行 / Sending Gan Ying west

**File:** `public/images/comics/banchao-ganying-western-regions/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 97 年，班超派甘英出使大秦，即漢人對羅馬帝國的稱呼。
**Story beat (zh-CN):** 公元 97 年，班超派甘英出使大秦，即汉人对罗马帝国的称呼。
**Story beat (en):** In 97 CE Ban Chao sends Gan Ying towards Daqin, the Han name for the Roman Empire.

**Characters and references**

- 班超 — `ban-chao.jpg`.
- 甘英 — `gan-ying.jpg`.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette. 1152x864, 4:3, RGB baseline JPEG. Completely text-free. Leave the top 16 percent as open courtyard sky. Left: Ban Chao matching the canonical portrait in armour. Right: Gan Ying matching the new canonical portrait in travel robes, receiving a blank tally. Faces unmistakably distinct. Match canonical portraits: public/images/figures/ban-chao.jpg, public/images/figures/gan-ying.jpg.
```

**Overlay copy**

```json
{
  "id": "send-gan-ying",
  "image": "images/comics/banchao-ganying-western-regions/panel-03.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "班超在左側把空白符節交給右側的甘英。畫面沒有任何文字。",
    "zh-CN": "班超在左侧把空白符节交给右侧的甘英。画面没有任何文字。",
    "en": "Ban Chao at left hands a blank tally to Gan Ying at right. There is no writing."
  },
  "narration": {
    "zh-HK": "公元 97 年，班超派甘英出使大秦，即漢人對羅馬帝國的稱呼。",
    "zh-CN": "公元 97 年，班超派甘英出使大秦，即汉人对罗马帝国的称呼。",
    "en": "In 97 CE Ban Chao sends Gan Ying towards Daqin, the Han name for the Roman Empire."
  },
  "caption": {
    "title": { "zh-HK": "西使大秦", "zh-CN": "西使大秦", "en": "Mission towards Daqin" },
    "text": {
      "zh-HK": "這次出使要把漢使的西行推到更遠的地方。",
      "zh-CN": "这次出使要把汉使的西行推到更远的地方。",
      "en": "The mission aimed to send a Han envoy farther west than before."
    }
  },
  "nameplates": [
    { "figureId": "ban-chao", "name": { "zh-HK": "班超", "zh-CN": "班超", "en": "Ban Chao" }, "role": { "zh-HK": "西域都護", "zh-CN": "西域都护", "en": "Protector-General" } },
    { "figureId": "gan-ying", "name": { "zh-HK": "甘英", "zh-CN": "甘英", "en": "Gan Ying" }, "role": { "zh-HK": "漢使", "zh-CN": "汉使", "en": "Han envoy" } }
  ],
  "layout": {
    "chinese": {
      "narration": { "x": 2, "y": 1.6, "w": 74 },
      "nameplates": [ { "x": 2, "y": 62 }, { "x": 78, "y": 70 } ],
      "bubbles": [ { "x": 58, "y": 18, "w": 16, "tail": "left", "breakAt": 8 } ]
    },
    "english": {
      "narration": { "x": 2, "y": 1.8, "w": 96 },
      "nameplates": [ { "x": 2, "y": 78 }, { "x": 78, "y": 84 } ],
      "bubbles": [ { "x": 52, "y": 20, "w": 36, "tail": "left" } ]
    }
  },
  "faceZones": [
    { "x": 28, "y": 30, "w": 8, "h": 14, "label": "ban-chao" },
    { "x": 68, "y": 32, "w": 8, "h": 14, "label": "gan-ying" }
  ],
  "bubbles": [
    {
      "speaker": "ban-chao",
      "text": {
        "zh-HK": "你西行往大秦，沿途記下所見……",
        "zh-CN": "你西行往大秦，沿途记下所见……",
        "en": "Travel west towards Daqin and note what you see……"
      }
    }
  ]
}
```

---

## Panel 4 — 經安息到條支 / Through Parthia to Tiaozhi

**File:** `public/images/comics/banchao-ganying-western-regions/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 甘英經安息到達條支，來到波斯灣一帶。
**Story beat (zh-CN):** 甘英经安息到达条支，来到波斯湾一带。
**Story beat (en):** Gan Ying travels through Parthia to Tiaozhi and reaches the Persian Gulf area.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette. 1152x864, 4:3, RGB baseline JPEG. Completely text-free. Leave the top 16 percent as open coastal sky. Gan Ying matching the canonical portrait stands on an arid gulf shore with unnamed local sailors, faces distinct. No city labels, no Roman architecture. Match canonical portrait: public/images/figures/gan-ying.jpg.
```

**Overlay copy**

```json
{
  "id": "reach-tiaozhi",
  "image": "images/comics/banchao-ganying-western-regions/panel-04.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "甘英立於波斯灣一帶的海岸，遠望水面。畫面沒有任何文字。",
    "zh-CN": "甘英立于波斯湾一带的海岸，远望水面。画面没有任何文字。",
    "en": "Gan Ying stands on a Persian Gulf shore looking out over the water. There is no writing."
  },
  "narration": {
    "zh-HK": "甘英經安息到達條支，來到波斯灣一帶。",
    "zh-CN": "甘英经安息到达条支，来到波斯湾一带。",
    "en": "Gan Ying travels through Parthia to Tiaozhi and reaches the Persian Gulf area."
  },
  "caption": {
    "title": { "zh-HK": "止於條支", "zh-CN": "止于条支", "en": "As far as Tiaozhi" },
    "text": {
      "zh-HK": "漢使西行至此，已遠超張騫當年到達的大夏。",
      "zh-CN": "汉使西行至此，已远超张骞当年到达的大夏。",
      "en": "A Han envoy had now gone farther west than Bactria, where Zhang Qian had arrived."
    }
  },
  "nameplates": [
    { "figureId": "gan-ying", "name": { "zh-HK": "甘英", "zh-CN": "甘英", "en": "Gan Ying" }, "role": { "zh-HK": "漢使", "zh-CN": "汉使", "en": "Han envoy" } }
  ],
  "layout": {
    "chinese": {
      "narration": { "x": 2, "y": 1.6, "w": 74 },
      "nameplates": [ { "x": 2, "y": 70 } ],
      "bubbles": []
    },
    "english": {
      "narration": { "x": 2, "y": 1.8, "w": 96 },
      "nameplates": [ { "x": 2, "y": 84 } ],
      "bubbles": []
    }
  }
}
```

---

## Panel 5 — 折返與見聞 / Turning back with reports

**File:** `public/images/comics/banchao-ganying-western-regions/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 甘英聽說渡海航程漫長，便折返。他沒有到達大秦本土，卻帶回西亞更遠地方的見聞。
**Story beat (zh-CN):** 甘英听说渡海航程漫长，便折返。他没有到达大秦本土，却带回西亚更远地方的见闻。
**Story beat (en):** Hearing that the sea voyage could be very long, Gan Ying turns back. He does not enter the Roman heartland, yet his reports widen Han knowledge of western Asia.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette. 1152x864, 4:3, RGB baseline JPEG. Completely text-free. Leave the top 16 percent as open sky. Gan Ying matching the canonical portrait turns back from the gulf shore with a small unnamed party, looking inland rather than boarding a ship. Classroom-safe. Match canonical portrait: public/images/figures/gan-ying.jpg.
```

**Overlay copy**

```json
{
  "id": "turn-back",
  "image": "images/comics/banchao-ganying-western-regions/panel-05.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "甘英在海岸轉身折返，沒有登船出海。畫面沒有任何文字。",
    "zh-CN": "甘英在海岸转身折返，没有登船出海。画面没有任何文字。",
    "en": "Gan Ying turns back from the shore without boarding a ship. There is no writing."
  },
  "narration": {
    "zh-HK": "甘英聽說渡海航程漫長，便折返。他沒有到達大秦本土，卻帶回西亞更遠地方的見聞。",
    "zh-CN": "甘英听说渡海航程漫长，便折返。他没有到达大秦本土，却带回西亚更远地方的见闻。",
    "en": "Hearing that the sea voyage could be very long, Gan Ying turns back. He does not enter the Roman heartland, yet his reports widen Han knowledge of western Asia."
  },
  "caption": {
    "title": { "zh-HK": "見聞東返", "zh-CN": "见闻东返", "en": "Reports brought east" },
    "text": {
      "zh-HK": "讀甘英的報告時，要分開親眼所見和轉述所得。",
      "zh-CN": "读甘英的报告时，要分开亲眼所见和转述所得。",
      "en": "When reading Gan Ying’s report, separate what he saw from what others told him."
    }
  },
  "nameplates": [
    { "figureId": "gan-ying", "name": { "zh-HK": "甘英", "zh-CN": "甘英", "en": "Gan Ying" }, "role": { "zh-HK": "漢使", "zh-CN": "汉使", "en": "Han envoy" } }
  ],
  "layout": {
    "chinese": {
      "narration": { "x": 2, "y": 1.6, "w": 74 },
      "nameplates": [ { "x": 2, "y": 70 } ],
      "bubbles": [ { "x": 18, "y": 18, "w": 16, "tail": "right", "breakAt": 8 } ]
    },
    "english": {
      "narration": { "x": 2, "y": 1.8, "w": 96 },
      "nameplates": [ { "x": 2, "y": 84 } ],
      "bubbles": [ { "x": 8, "y": 20, "w": 36, "tail": "right" } ]
    }
  },
  "faceZones": [
    { "x": 42, "y": 34, "w": 8, "h": 14, "label": "gan-ying" }
  ],
  "bubbles": [
    {
      "speaker": "gan-ying",
      "text": {
        "zh-HK": "航程太長，且先把沿途見聞帶回……",
        "zh-CN": "航程太长，且先把沿途见闻带回……",
        "en": "The voyage is too long. I should take these reports back first……"
      }
    }
  ]
}
```
