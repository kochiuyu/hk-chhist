# Comic panel spec — `zhangqian-second-mission-wusun`

張騫再使烏孫與絲路開通（公元前 119–前 115 年） / Zhang Qian’s Second Mission to the Wusun and the Opening of Regular Contact (119–115 BCE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-portraits-spec.md`](../portraits/s1-portraits-spec.md). Workflow: [`docs/antigravity-comic-workflow.md`](../../antigravity-comic-workflow.md).

## Prerequisite

Use the canonical portraits already on `main` in `public/images/figures/<id>.jpg` as visual character references. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/emperor-wu.jpg` — commanding emperor, aquiline features, neat beard, mianguan with jade tassels, black-vermilion robes.
- `public/images/figures/zhang-qian.jpg` — sun-weathered envoy, windblown beard, travel cap, ochre-indigo cloak, Han jie staff with yak-tail tassels.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `emperor-wu` | 漢武帝 / Emperor Wu of Han | `public/images/figures/emperor-wu.jpg` | 再遣張騫出使烏孫 |
| `zhang-qian` | 張騫 / Zhang Qian | `public/images/figures/zhang-qian.jpg` | 率三百人再使西域 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed and must look different from the mains and from one another.

## Exact JSON metadata

```json
{
  "id": "zhangqian-second-mission-wusun",
  "grade": "s1",
  "periodId": "qin-han",
  "topicId": "han-politics-exchange",
  "section": "western-regions",
  "timelineEventId": "zhang-qian-138",
  "title": {
    "zh-HK": "張騫再使烏孫與絲路開通（公元前 119–前 115 年）",
    "zh-CN": "张骞再使乌孙与丝路开通（公元前 119–前 115 年）",
    "en": "Zhang Qian’s Second Mission to the Wusun (119–115 BCE)"
  },
  "lead": {
    "zh-HK": "五格港漫，重溫張騫再率約三百人攜金帛牛羊出使烏孫，並派副使分赴大宛、康居、大月氏、大夏、安息、身毒。圖中對白為據史事推演的情境演繹。",
    "zh-CN": "五格港漫，重温张骞再率约三百人携金帛牛羊出使乌孙，并派副使分赴大宛、康居、大月氏、大夏、安息、身毒。图中对白为据史事推演的情境演绎。",
    "en": "Five panels follow Zhang Qian’s second mission with about three hundred men, gold, silk and cattle to the Wusun, and the deputy envoys sent onward. Speech is dramatised from the historical situation."
  }
}
```

This strip’s `timelineEventId` is `zhang-qian-138`, which already has the dedicated strip `zhangqian-western-regions`. After wiring, do **not** replace that `relatedComics` mapping.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/zhangqian-second-mission-wusun/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/zhangqian-second-mission-wusun/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/zhangqian-second-mission-wusun/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/zhangqian-second-mission-wusun/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/zhangqian-second-mission-wusun/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/zhangqian-second-mission-wusun/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/zhangqian-second-mission-wusun/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, seals, coins, plaques, and signs stay **blank of writing**.
- Keep the image completely text-free.
- **Visual distinction:** Main characters must match their canonical portraits. Every supporting extra must look clearly different from the mains and vary from one another.
- Classroom-safe: no graphic gore.

## Overlay safe zones (shared contract)

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones.
- **Lower edge (about y 78–100%):** character nameplates and a bottom caption strip.
- Place named heads in the **middle band** (about y 22–72%).
- Chinese speech uses the six-dot ellipsis `……`. Never start a vertical column with punctuation.

These comics are not yet wired in `src/data/s1/comics.json`. Overlay JSON below is ready for Antigravity to paste after the JPEGs exist.

## Historical grounding

Grounded in `han-politics-exchange` / `western-regions` and the Zhang Qian profile. In 119 BCE Zhang Qian set out again with about three hundred men, gold, silk and cattle, aiming chiefly at the Wusun. He sent deputies to Dayuan, Kangju, the Yuezhi, Bactria, Parthia and Shendu. Return missions followed, and diplomacy and trade became more regular. He returned by 115 BCE. Do not invent speeches from the histories on the image.

## GitHub handoff

Generate this strip on wave branch `art/s1-western-regions-expansion-comics`, or on per-comic branch `art/comic-zhangqian-second-mission-wusun` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-western-regions-expansion-prompts-log.md`. Never push to `main`. Do not generate images in the spec pull request.

---

## Panel 1 — 武帝再遣 / Emperor Wu sends Zhang Qian again

**File:** `public/images/comics/zhangqian-second-mission-wusun/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元前 119 年，漢武帝再派張騫出使西域，這次以烏孫為主要對象。
**Story beat (zh-CN):** 公元前 119 年，汉武帝再派张骞出使西域，这次以乌孙为主要对象。
**Story beat (en):** In 119 BCE Emperor Wu sends Zhang Qian west again, this time aiming chiefly at the Wusun.

**Characters and references**

- 漢武帝 — `emperor-wu.jpg`.
- 張騫 — `zhang-qian.jpg`.
- Supporting: unnamed Han courtiers, varied ages and caps.

**Dialogue / overlay cue:** Optional bubble from Emperor Wu. Tablets blank.

**Scene and staging (left / centre / right)**

- **Left:** Emperor Wu on the Chang’an dais.
- **Right:** Zhang Qian holding the jie staff.
- Courtiers behind, faces distinct.

**Overlay safe zones**

- Narration: top strip.
- Upper corners reserved for bubbles if used.
- Nameplates staggered on the lower edge.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals and signs stay blank of writing. Leave the top 16 percent as open hall haze for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe. Chang'an audience hall. Left: Emperor Wu of Han matching the canonical portrait, seated high. Right: Zhang Qian matching the canonical portrait, holding the Han jie staff with yak-tail tassels. Varied unnamed courtiers. Match canonical portraits: public/images/figures/emperor-wu.jpg, public/images/figures/zhang-qian.jpg.
```

**Overlay copy for `src/data/s1/comics.json`**

```json
{
  "id": "wu-sends-again",
  "image": "images/comics/zhangqian-second-mission-wusun/panel-01.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "漢武帝坐於左側殿上，張騫立於右側持節杖。畫面沒有任何文字。",
    "zh-CN": "汉武帝坐于左侧殿上，张骞立于右侧持节杖。画面没有任何文字。",
    "en": "Emperor Wu sits at left in the hall while Zhang Qian stands at right holding the envoy staff. There is no writing."
  },
  "narration": {
    "zh-HK": "公元前 119 年，漢武帝再派張騫出使西域，這次以烏孫為主要對象。",
    "zh-CN": "公元前 119 年，汉武帝再派张骞出使西域，这次以乌孙为主要对象。",
    "en": "In 119 BCE Emperor Wu sends Zhang Qian west again, this time aiming chiefly at the Wusun."
  },
  "caption": {
    "title": { "zh-HK": "再使西域", "zh-CN": "再使西域", "en": "A second western mission" },
    "text": {
      "zh-HK": "第二次出使不再只尋找一個盟國。",
      "zh-CN": "第二次出使不再只寻找一个盟国。",
      "en": "The second mission was no longer seeking only one ally."
    }
  },
  "nameplates": [
    { "figureId": "emperor-wu", "name": { "zh-HK": "漢武帝", "zh-CN": "汉武帝", "en": "Emperor Wu of Han" }, "role": { "zh-HK": "漢帝", "zh-CN": "汉帝", "en": "Han emperor" } },
    { "figureId": "zhang-qian", "name": { "zh-HK": "張騫", "zh-CN": "张骞", "en": "Zhang Qian" }, "role": { "zh-HK": "漢使", "zh-CN": "汉使", "en": "Han envoy" } }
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
    { "x": 28, "y": 30, "w": 8, "h": 14, "label": "emperor-wu" },
    { "x": 68, "y": 32, "w": 8, "h": 14, "label": "zhang-qian" }
  ],
  "bubbles": [
    {
      "speaker": "emperor-wu",
      "text": {
        "zh-HK": "此行以烏孫為主，再遣副使分赴各國……",
        "zh-CN": "此行以乌孙为主，再遣副使分赴各国……",
        "en": "Make the Wusun the main aim, then send deputies onward……"
      }
    }
  ]
}
```

---

## Panel 2 — 三百人西行 / Three hundred men set out

**File:** `public/images/comics/zhangqian-second-mission-wusun/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 張騫率領約三百人，攜帶金帛和牛羊，由長安經河西走廊西行。
**Story beat (zh-CN):** 张骞率领约三百人，携带金帛和牛羊，由长安经河西走廊西行。
**Story beat (en):** Zhang Qian leads about three hundred men with gold, silk and cattle west from Chang’an through the Hexi Corridor.

**Characters and references**

- 張騫 — `zhang-qian.jpg`.
- Supporting: unnamed Han attendants, varied ages; cattle and pack animals without branded writing.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no watermarks, no borders. Banners and packs stay blank. Leave the top 16 percent as open sky for narration. Leave upper corners clear for speech bubbles. Keep named heads in the middle band. Hexi Corridor road. Zhang Qian matching the canonical portrait leads a column of about three hundred unnamed attendants with cattle and silk bundles. Match canonical portrait: public/images/figures/zhang-qian.jpg.
```

**Overlay copy**

```json
{
  "id": "three-hundred-west",
  "image": "images/comics/zhangqian-second-mission-wusun/panel-02.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "張騫率領隊伍和牛羊沿河西走廊西行。畫面沒有任何文字。",
    "zh-CN": "张骞率领队伍和牛羊沿河西走廊西行。画面没有任何文字。",
    "en": "Zhang Qian leads a column and cattle west along the Hexi Corridor. There is no writing."
  },
  "narration": {
    "zh-HK": "張騫率領約三百人，攜帶金帛和牛羊，由長安經河西走廊西行。",
    "zh-CN": "张骞率领约三百人，携带金帛和牛羊，由长安经河西走廊西行。",
    "en": "Zhang Qian leads about three hundred men with gold, silk and cattle west from Chang’an through the Hexi Corridor."
  },
  "caption": {
    "title": { "zh-HK": "金帛牛羊", "zh-CN": "金帛牛羊", "en": "Gold, silk and cattle" },
    "text": {
      "zh-HK": "這次出使帶備禮物，準備與烏孫往來。",
      "zh-CN": "这次出使带备礼物，准备与乌孙往来。",
      "en": "This mission carried gifts for contact with the Wusun."
    }
  },
  "nameplates": [
    { "figureId": "zhang-qian", "name": { "zh-HK": "張騫", "zh-CN": "张骞", "en": "Zhang Qian" }, "role": { "zh-HK": "漢使", "zh-CN": "汉使", "en": "Han envoy" } }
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

## Panel 3 — 抵達烏孫 / Arrival among the Wusun

**File:** `public/images/comics/zhangqian-second-mission-wusun/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 張騫到達烏孫，以禮物和使者身分與當地領袖會面。
**Story beat (zh-CN):** 张骞到达乌孙，以礼物和使者身分与当地领袖会面。
**Story beat (en):** Zhang Qian reaches the Wusun and meets local leaders as a Han envoy with gifts.

**Characters and references**

- 張騫 — `zhang-qian.jpg`.
- Supporting: unnamed Wusun leaders, distinct faces, steppe dress; no named extra IDs.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette. 1152x864, 4:3, RGB baseline JPEG. Completely text-free. Leave the top 16 percent as open steppe sky. Zhang Qian matching the canonical portrait presents blank gift bundles to unnamed Wusun leaders in felt caps and fur-trimmed coats, faces distinct from Zhang Qian and from one another. Grassland tents behind. Match canonical portrait: public/images/figures/zhang-qian.jpg.
```

**Overlay copy**

```json
{
  "id": "arrive-wusun",
  "image": "images/comics/zhangqian-second-mission-wusun/panel-03.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "張騫在草原營帳前與烏孫領袖會面。畫面沒有任何文字。",
    "zh-CN": "张骞在草原营帐前与乌孙领袖会面。画面没有任何文字。",
    "en": "Zhang Qian meets Wusun leaders before grassland tents. There is no writing."
  },
  "narration": {
    "zh-HK": "張騫到達烏孫，以禮物和使者身分與當地領袖會面。",
    "zh-CN": "张骞到达乌孙，以礼物和使者身分与当地领袖会面。",
    "en": "Zhang Qian reaches the Wusun and meets local leaders as a Han envoy with gifts."
  },
  "caption": {
    "title": { "zh-HK": "出使烏孫", "zh-CN": "出使乌孙", "en": "Mission to the Wusun" },
    "text": {
      "zh-HK": "烏孫是這次出使的主要對象。",
      "zh-CN": "乌孙是这次出使的主要对象。",
      "en": "The Wusun were the main object of this mission."
    }
  },
  "nameplates": [
    { "figureId": "zhang-qian", "name": { "zh-HK": "張騫", "zh-CN": "张骞", "en": "Zhang Qian" }, "role": { "zh-HK": "漢使", "zh-CN": "汉使", "en": "Han envoy" } }
  ],
  "layout": {
    "chinese": {
      "narration": { "x": 2, "y": 1.6, "w": 74 },
      "nameplates": [ { "x": 2, "y": 70 } ],
      "bubbles": [ { "x": 18, "y": 18, "w": 16, "tail": "right", "breakAt": 7 } ]
    },
    "english": {
      "narration": { "x": 2, "y": 1.8, "w": 96 },
      "nameplates": [ { "x": 2, "y": 84 } ],
      "bubbles": [ { "x": 8, "y": 20, "w": 36, "tail": "right" } ]
    }
  },
  "faceZones": [
    { "x": 30, "y": 34, "w": 8, "h": 14, "label": "zhang-qian" }
  ],
  "bubbles": [
    {
      "speaker": "zhang-qian",
      "text": {
        "zh-HK": "漢廷願與烏孫往來……",
        "zh-CN": "汉廷愿与乌孙往来……",
        "en": "The Han court wishes to keep contact with the Wusun……"
      }
    }
  ]
}
```

---

## Panel 4 — 副使四出 / Deputies sent onward

**File:** `public/images/comics/zhangqian-second-mission-wusun/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 張騫派副使分赴大宛、康居、大月氏、大夏、安息、身毒等地。
**Story beat (zh-CN):** 张骞派副使分赴大宛、康居、大月氏、大夏、安息、身毒等地。
**Story beat (en):** Zhang Qian sends deputy envoys to Dayuan, Kangju, the Yuezhi, Bactria, Parthia and Shendu.

**Characters and references**

- 張騫 — `zhang-qian.jpg`.
- Supporting: unnamed deputy envoys leaving in different directions, varied ages and dress.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette. 1152x864, 4:3, RGB baseline JPEG. Completely text-free. Maps stay blank. Leave the top 16 percent as open sky. Zhang Qian matching the canonical portrait stands at a western oasis crossroads while several unnamed deputy envoys ride out on different tracks. Faces distinct. Match canonical portrait: public/images/figures/zhang-qian.jpg.
```

**Overlay copy**

```json
{
  "id": "deputies-onward",
  "image": "images/comics/zhangqian-second-mission-wusun/panel-04.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "張騫在綠洲路口目送副使分道西行。畫面沒有任何文字。",
    "zh-CN": "张骞在绿洲路口目送副使分道西行。画面没有任何文字。",
    "en": "Zhang Qian watches deputy envoys leave an oasis crossroads on separate tracks. There is no writing."
  },
  "narration": {
    "zh-HK": "張騫派副使分赴大宛、康居、大月氏、大夏、安息、身毒等地。",
    "zh-CN": "张骞派副使分赴大宛、康居、大月氏、大夏、安息、身毒等地。",
    "en": "Zhang Qian sends deputy envoys to Dayuan, Kangju, the Yuezhi, Bactria, Parthia and Shendu."
  },
  "caption": {
    "title": { "zh-HK": "副使四出", "zh-CN": "副使四出", "en": "Deputies sent onward" },
    "text": {
      "zh-HK": "漢廷開始同時聯絡多個西域和中亞政權。",
      "zh-CN": "汉廷开始同时联络多个西域和中亚政权。",
      "en": "The Han court now sought contact with several western states at once."
    }
  },
  "nameplates": [
    { "figureId": "zhang-qian", "name": { "zh-HK": "張騫", "zh-CN": "张骞", "en": "Zhang Qian" }, "role": { "zh-HK": "漢使", "zh-CN": "汉使", "en": "Han envoy" } }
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

## Panel 5 — 往來漸成常規 / Contact becomes regular

**File:** `public/images/comics/zhangqian-second-mission-wusun/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 各國後來回派使者。漢與西域的外交和商貿往來逐漸成為常規。張騫在公元前 115 年前後返回。
**Story beat (zh-CN):** 各国后来回派使者。汉与西域的外交和商贸往来逐渐成为常规。张骞在公元前 115 年前后返回。
**Story beat (en):** Return missions followed. Diplomacy and trade with the west became more regular. Zhang Qian returned around 115 BCE.

**Characters and references**

- 張騫 — `zhang-qian.jpg`.
- Supporting: unnamed western envoys arriving at Chang’an, varied dress.

**Ready-to-paste Nano Banana prompt**

```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette. 1152x864, 4:3, RGB baseline JPEG. Completely text-free. Leave the top 16 percent as open Chang'an sky. Zhang Qian matching the canonical portrait returns toward the Han capital while unnamed western envoys arrive with pack animals. Faces distinct. Match canonical portrait: public/images/figures/zhang-qian.jpg.
```

**Overlay copy**

```json
{
  "id": "regular-contact",
  "image": "images/comics/zhangqian-second-mission-wusun/panel-05.jpg",
  "width": 1152,
  "height": 864,
  "alt": {
    "zh-HK": "張騫返回長安，西域使者牽着牲畜隨後到來。畫面沒有任何文字。",
    "zh-CN": "张骞返回长安，西域使者牵着牲畜随后到来。画面没有任何文字。",
    "en": "Zhang Qian returns towards Chang’an as western envoys arrive behind him with pack animals. There is no writing."
  },
  "narration": {
    "zh-HK": "各國後來回派使者。漢與西域的外交和商貿往來逐漸成為常規。",
    "zh-CN": "各国后来回派使者。汉与西域的外交和商贸往来逐渐成为常规。",
    "en": "Return missions followed. Diplomacy and trade with the west became more regular."
  },
  "caption": {
    "title": { "zh-HK": "絲路開通", "zh-CN": "丝路开通", "en": "Regular western contact" },
    "text": {
      "zh-HK": "第二次出使把一次尋盟，轉為較常往來的道路。",
      "zh-CN": "第二次出使把一次寻盟，转为较常往来的道路。",
      "en": "The second mission turned a search for one ally into more regular contact."
    }
  },
  "nameplates": [
    { "figureId": "zhang-qian", "name": { "zh-HK": "張騫", "zh-CN": "张骞", "en": "Zhang Qian" }, "role": { "zh-HK": "漢使", "zh-CN": "汉使", "en": "Han envoy" } }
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
