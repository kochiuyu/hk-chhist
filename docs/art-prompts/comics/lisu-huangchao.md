# Comic panel spec — `lisu-huangchao`

李愬雪夜入蔡州與黃巢民變（公元 817–884 年） / Li Su’s Snow Raid on Caizhou and the Huang Chao Rising (817–884 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave3-portraits-spec.md`](../portraits/s1-wave3-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 3 portraits are specified in [`s1-wave3-portraits-spec.md`](../portraits/s1-wave3-portraits-spec.md) and must be generated on `art/s1-wave3-portraits` before this comic is drawn. Do not invent a second face for any named figure.
    10|
Required references for this strip:

- `public/images/figures/li-su.jpg` — mid-Tang commander, narrower resolute face, short dark beard, snow-dusted Tang helmet, dark iron armour, white-grey winter cloak. Distinct from Li Jing and Huang Chao.
- `public/images/figures/huang-chao.jpg` — late Tang rebel leader, hard sun-browned face, short rough beard, practical rebel head-wrap, dark rust-and-ash field robes. Distinct from Li Su.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
    20|| `li-su` | 李愬 / Li Su | `public/images/figures/li-su.jpg` | 817年雪夜攻入蔡州 |
| `huang-chao` | 黃巢 / Huang Chao | `public/images/figures/huang-chao.jpg` | 唐末民變領袖，曾攻入長安 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed. Do not invent a meeting between Li Su and Huang Chao; they lived decades apart. Show two late-Tang problems: a court that could still win one campaign, and a later rising that left regional armies stronger.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/lisu-huangchao/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
    30|| --- | --- | --- |
| 1 | `public/images/comics/lisu-huangchao/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/lisu-huangchao/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/lisu-huangchao/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/lisu-huangchao/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/lisu-huangchao/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/lisu-huangchao/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style
    40|
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, seals, coins, plaques, oracle bones, paper sheets, and palace signs stay **blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, monks, sailors) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
    50|- Classroom-safe: no graphic gore. Battle damage may show torn cloth, smoke, and a wounded stance.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.
    60|
These comics are not yet wired in `src/data/s1/comics.json`. The zone notes below are drafting guides for Antigravity, not locked overlay coordinates.

## Historical grounding

Grounded in `an-lushan-tang-decline` / `late-tang`, timeline `caizhou-night`, `late-tang-875`, `huang-chao-end`, and `tang-907`, and both profiles. Emperor Xianzong concentrated forces against disobedient governors. In 817 Li Su used surrendered officers who knew local roads, marched through snow, bypassed strongpoints, entered Caizhou and captured Wu Yuanji. Other commands temporarily submitted; some Hebei garrisons later chose their own commanders again. Heavy taxes and labour duties continued. From 875 Wang Xianzhi and Huang Chao rose. Huang entered Chang’an for a time. The court again relied on regional troops. Huang died in 884 in Shandong. Former follower Zhu Wen later held military power around Bianzhou. In 907 Zhu Wen replaced Tang with Later Liang. Do not invent raid quotations.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave3-comics`, or on per-comic branch `art/comic-lisu-huangchao` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave3-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 淮西不聽命 / Huaixi defies the court

**File:** `public/images/comics/lisu-huangchao/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 淮西吳氏長期掌握地方軍政。吳元濟接管軍隊後，唐憲宗決定用兵。藩鎮能自行支配軍隊和部分賦稅。
**Story beat (zh-CN):** 淮西吴氏长期掌握地方军政。吴元济接管军队后，唐宪宗决定用兵。藩镇能自行支配军队和部分赋税。
**Story beat (en):** The Wu family had long held Huaixi. After Wu Yuanji took the army, Emperor Xianzong chose war. A fanzhen could keep its troops and part of the taxes.

**Characters and references**

- 李愬 — `li-su.jpg` — receiving the campaign order.
- Supporting: an unnamed Huaixi commander; Tang officers, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Li Su.
- **Right:** a fortified Huaixi town.
- Open winter sky.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 2 — 降將指路 / Surrendered officers as guides

**File:** `public/images/comics/lisu-huangchao/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 李愬任用熟悉當地道路和守備的降將。進攻一方行軍艱苦，需要嚮導辨路。
**Story beat (zh-CN):** 李愬任用熟悉当地道路和守备的降将。进攻一方行军艰苦，需要向导辨路。
**Story beat (en):** Li Su employed surrendered officers who knew local roads and defences. The attackers needed guides.

**Characters and references**

- 李愬 — `li-su.jpg`.
- Supporting: unnamed surrendered guides, varied faces. Do not copy Li Su’s face.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Li Su.
- **Right:** guides pointing along a snow path.
- Blank maps.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 3 — 雪夜入蔡州 / Snow night into Caizhou

**File:** `public/images/comics/lisu-huangchao/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 817 年，李愬趁雪夜進軍蔡州，避開重兵，直入蔡州擒獲吳元濟。守軍以為對手不會冒雪進軍，因而疏於防備。
**Story beat (zh-CN):** 817 年，李愬趁雪夜进军蔡州，避开重兵，直入蔡州擒获吴元济。守军以为对手不会冒雪进军，因而疏于防备。
**Story beat (en):** In 817 Li Su advanced through a snowy night, bypassed strongpoints, entered Caizhou and captured Wu Yuanji. Defenders relaxed because they thought snow ruled out an attack.

**Characters and references**

- 李愬 — `li-su.jpg` — snow-dusted helmet and winter cloak.
- Supporting: Tang soldiers in snow; unnamed Wu Yuanji, varied from Li Su.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Li Su entering the city.
- **Right:** a surprised unnamed defender.
- Night snow, classroom-safe.

**Overlay safe zones**

- Narration: top-centre — snow sky.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 4 — 黃巢起兵 / Huang Chao rises

**File:** `public/images/comics/lisu-huangchao/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 唐末賦役沉重。875 年起，王仙芝、黃巢相繼起兵。這一幕已離開李愬的時代。黃巢沒有唐將的盔甲。
**Story beat (zh-CN):** 唐末赋役沉重。875 年起，王仙芝、黄巢相继起兵。这一幕已离开李愬的时代。黄巢没有唐将的盔甲。
**Story beat (en):** Late Tang taxes and labour duties were heavy. From 875 Wang Xianzhi and Huang Chao rose. This scene is decades after Li Su. Huang Chao does not wear a Tang general’s armour.

**Characters and references**

- 黃巢 — `huang-chao.jpg` — rebel wrap, rust-ash robes.
- Supporting: unnamed Wang Xianzhi; hungry villagers, varied faces.
- Do not place 李愬 in this panel.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Huang Chao.
- **Right:** a famine road and rising villagers.
- Distinct from the snow-raid general.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left for 黃巢.

---

## Panel 5 — 長安與敗亡之後 / Chang’an, defeat, and aftermath

**File:** `public/images/comics/lisu-huangchao/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 黃巢一度攻入長安。朝廷倚靠地方武將平亂，藩鎮勢力更大。884 年黃巢敗亡。907 年朱溫取代唐朝。
**Story beat (zh-CN):** 黄巢一度攻入长安。朝廷倚靠地方武将平乱，藩镇势力更大。884 年黄巢败亡。907 年朱温取代唐朝。
**Story beat (en):** Huang Chao entered Chang’an for a time. The court relied on regional commanders, whose armies grew stronger. Huang died in 884. In 907 Zhu Wen replaced Tang.

**Characters and references**

- 黃巢 — `huang-chao.jpg`.
- Supporting: unnamed regional commanders; an unnamed Zhu Wen extra, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Huang Chao before Chang’an smoke, classroom-safe.
- **Right:** regional troops gathering after the rising.
- No gore.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.
