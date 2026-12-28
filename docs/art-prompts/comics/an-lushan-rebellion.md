# Comic panel spec — `an-lushan-rebellion`

安史之亂：漁陽鼙鼓與睢陽保衛戰（755–757 年） / An Lushan Rebellion: Drums from Fanyang and the Defence of Suiyang (755–757 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-portraits-spec.md`](../portraits/s1-portraits-spec.md).

## Prerequisite

Use the canonical portraits already on `main` in `public/images/figures/<id>.jpg` as visual character references so every named figure looks identical to their Figures page portrait. Wave 1 portraits for this strip are already merged; do not wait for Wave 2.

Required references for this strip:

- `public/images/figures/tang-xuanzong.jpg` — aging emperor, silver-white beard, imperial futou, golden-amber and crimson robes.
- `public/images/figures/an-lushan.jpg` — heavy-set frontier governor, round face, thick beard, gilded lamellar, fur collar.
- `public/images/figures/guo-ziyi.jpg` — veteran general, silver-grey beard, bright mingguang armour, navy-red cloak.
- `public/images/figures/zhang-xun.jpg` — gaunt defender, smoke-smudged face, scruffy dark beard, scarred armour. Distinct from Guo Ziyi.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `tang-xuanzong` | 唐玄宗 / Emperor Xuanzong | `public/images/figures/tang-xuanzong.jpg` | 天寶末年皇帝，756年奔蜀 |
| `an-lushan` | 安祿山 / An Lushan | `public/images/figures/an-lushan.jpg` | 三鎮節度使，755年起兵 |
| `guo-ziyi` | 郭子儀 / Guo Ziyi | `public/images/figures/guo-ziyi.jpg` | 率軍反攻、參與收復兩京 |
| `zhang-xun` | 張巡 / Zhang Xun | `public/images/figures/zhang-xun.jpg` | 守雍丘、睢陽 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/an-lushan-rebellion/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/an-lushan-rebellion/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/an-lushan-rebellion/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/an-lushan-rebellion/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/an-lushan-rebellion/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/an-lushan-rebellion/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/an-lushan-rebellion/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, seals, coins, plaques, oracle bones, paper sheets, and palace signs stay **blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, monks, sailors) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
- Classroom-safe: no graphic gore. Battle damage may show torn cloth, smoke, and a wounded stance.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.

These comics are not yet wired in `src/data/s1/comics.json`. The zone notes below are drafting guides for Antigravity, not locked overlay coordinates.

## Historical grounding

Grounded in `an-lushan-tang-decline` and the four profiles. In Tianbao, An Lushan held Fanyang, Pinglu, and Hedong; timeline notes Hedong added in 751. He rebelled in 755. Rebels took Luoyang, then Chang’an in 756; Xuanzong fled to Shu. Zhang Xun defended Yongqiu in 756 and Suiyang in 757; the city fell after food ran out, and he was killed. Guo Ziyi helped recover the two capitals in 757. The war ended only in 763. Keep famine at Suiyang classroom-safe; the histories’ praise and the hunger records should both be readable as context, without graphic cannibalism.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave1-comics`, or on per-comic branch `art/comic-an-lushan-rebellion` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave1-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 三鎮精兵 / Three commands

**File:** `public/images/comics/an-lushan-rebellion/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 唐玄宗天寶年間，安祿山兼任范陽、平盧、河東三鎮節度使，掌握大批邊兵。
**Story beat (zh-CN):** 唐玄宗天宝年间，安禄山兼任范阳、平卢、河东三镇节度使，掌握大批边兵。
**Story beat (en):** In Xuanzong’s Tianbao era An Lushan holds Fanyang, Pinglu, and Hedong and commands a large frontier army.

**Characters and references**

- 安祿山 — `an-lushan.jpg`.
- 唐玄宗 — `tang-xuanzong.jpg` — may appear in Chang’an, unaware of the coming break.
- Supporting: frontier cavalry, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** An Lushan reviewing frontier troops.
- **Right:** distant Chang’an as a smaller court vignette, or keep the emperor off this panel.
- Blank banners.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left for 安祿山.

---

## Panel 2 — 范陽起兵 / Rising at Fanyang

**File:** `public/images/comics/an-lushan-rebellion/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 755年，安祿山以討伐楊國忠為名起兵，叛軍南下。
**Story beat (zh-CN):** 755年，安禄山以讨伐杨国忠为名起兵，叛军南下。
**Story beat (en):** In 755 An Lushan rises, claiming to punish Yang Guozhong, and the rebel army marches south.

**Characters and references**

- 安祿山 — `an-lushan.jpg` — leading the march.
- Supporting: rebel troops, distinct from later Tang loyalists.
- 楊國忠 has no figure ID; do not invent one.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** An Lushan on horseback.
- **Right:** the southward column.
- Open sky.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 3 — 玄宗奔蜀 / Xuanzong flees to Shu

**File:** `public/images/comics/an-lushan-rebellion/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 叛軍先取洛陽，756年入長安。玄宗逃往蜀地。
**Story beat (zh-CN):** 叛军先取洛阳，756年入长安。玄宗逃往蜀地。
**Story beat (en):** The rebels take Luoyang, then enter Chang’an in 756. Xuanzong flees toward Shu.

**Characters and references**

- 唐玄宗 — `tang-xuanzong.jpg` — weary, same face, travelling.
- Supporting: fleeing court escort, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** Xuanzong on the mountain road.
- **Right:** smoke over the abandoned capital road behind.
- Classroom-safe: no massacre close-up.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left for 唐玄宗.

---

## Panel 4 — 睢陽苦守 / Holding Suiyang

**File:** `public/images/comics/an-lushan-rebellion/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 張巡先守雍丘，後與許遠守睢陽，牽制叛軍。757年城中糧盡。許遠沒有獨立人物條目，若出現須作無名配角並與張巡區分。
**Story beat (zh-CN):** 张巡先守雍丘，后与许远守睢阳，牵制叛军。757年城中粮尽。许远没有独立人物条目，若出现须作无名配角并与张巡区分。
**Story beat (en):** Zhang Xun holds Yongqiu, then Suiyang with Xu Yuan, pinning rebel forces. In 757 food runs out. Xu Yuan has no figure ID; if shown, keep him an unnamed extra distinct from Zhang Xun.

**Characters and references**

- 張巡 — `zhang-xun.jpg` — gaunt, resolute, on the wall.
- Supporting: thin defenders, varied faces; rebel besiegers outside.

**Dialogue / overlay cue:** Narration only. No graphic starvation imagery.

**Scene and staging (left / centre / right)**

- **Left / centre:** Zhang Xun on the Suiyang wall.
- **Right:** rebel camps below.
- Smoke and dusk, faces still readable.

**Overlay safe zones**

- Narration: top-right — smoky sky.
- Upper-left clear.
- Nameplate lower-left for 張巡.

---

## Panel 5 — 郭子儀反攻 / Guo Ziyi counterattacks

**File:** `public/images/comics/an-lushan-rebellion/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 郭子儀等率軍反攻，唐軍又得回紇援助，757年收復兩京。戰爭到763年才結束。
**Story beat (zh-CN):** 郭子仪等率军反攻，唐军又得回纥援助，757年收复两京。战争到763年才结束。
**Story beat (en):** Guo Ziyi and other generals counterattack. With Uyghur help, Tang recovers both capitals in 757. The war ends only in 763.

**Characters and references**

- 郭子儀 — `guo-ziyi.jpg` — mingguang armour, silver beard.
- Supporting: Tang infantry and unnamed Uyghur allies as a distinct group.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** Guo Ziyi leading the advance.
- **Right:** a recovered capital gate, blank plaques.
- Open sky.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left for 郭子儀.
