# Comic panel spec — `hk-occupation-writers-rescue`

日佔香港與秘密大營救：茅盾撤離與港九抗日（1941–1945 年） / Occupied Hong Kong and the Secret Rescue: Mao Dun’s Escape and Local Resistance (1941–1945)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s3-portraits-spec.md`](../portraits/s3-portraits-spec.md).

## Prerequisite

All canonical S3 portraits are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel below. Do not invent a second face for any named figure. Keep `mao-zedong.jpg` (1930s–40s Yan'an) and `mao-zedong-prc.jpg` (1950s–60s PRC) strictly separated by era.

Required references for this strip:

- `public/images/figures/mao-dun.jpg` — Writer rescued from wartime Hong Kong (40s–50s), sensitive thin scholarly face, neat dark moustache, round tortoiseshell spectacles, modest dark olive-grey *changshan* with knitted wool scarf, plain blank notebook.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `mao-dun` | 茅盾 / Mao Dun | `public/images/figures/mao-dun.jpg` | 香港淪陷後於 1942 年獲秘密營救離港的作家 |

Every figure ID above exists in `src/data/s3/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/hk-occupation-writers-rescue/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/hk-occupation-writers-rescue/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/hk-occupation-writers-rescue/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/hk-occupation-writers-rescue/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/hk-occupation-writers-rescue/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/hk-occupation-writers-rescue/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s3/comics.json` is wired later, store site-relative paths `images/comics/hk-occupation-writers-rescue/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century subjects: bold, crisp black ink brushwork, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Same unified look as the S1–S3 portraits already on `main`, presented in a **neutral, dignified textbook editorial tone**.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- **S3 zero-emblem & neutrality rules:** **NO political slogans, NO red stars, NO party emblems, badges, or armbands, NO national or SAR flags with symbols, NO lapel pins, NO medal inscriptions, NO wall posters or mastheads.** Keep all uniforms, caps, lapels, documents, newspapers, banners, ships, and buildings completely plain and free of insignia or text.
- **Neutral textbook portraiture:** No caricature, no propaganda lighting, no heroic haloes, and no demonizing shadows. Keep recent and living figures (including `tung-chee-hwa.jpg`) dignified and understated.
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Supporting extras must stay clearly distinct from named figures and varied in age, face, and dress.
- Classroom-safe: **no graphic blood, gore, shootings, struggle-session violence, dunce caps, or executions**.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, ceiling shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.

These S3 strips are not yet wired in `src/data/s3/comics.json`. The zone notes below are drafting guides for generation, not locked overlay coordinates.

## Historical grounding

Grounded in `anti-japanese-war` / `hk-occupation`, timeline `hk-occupation-1941`, `hk-fall-1941`, `writers-rescue`, `hk-occupation-1942`, `dongjiang-column`, `victory-1945`, `hk-occupation-1945`, and the referenced figure profiles in `src/data/s3/figures.json`. Japan attacked Hong Kong on 8 December 1941; Hong Kong fell on 25 December 1941. Writer Mao Dun (Shen Dehong), who had edited literary journals in Hong Kong, escaped with his wife in January 1942 aided by underground workers and local guerrilla guides, later writing Notes on Escaping Danger. The Hong Kong–Kowloon Independent Brigade formed in February 1942 and joined the Dongjiang Column in December 1943, relaying intelligence and supporting rescues during occupation. War ended in August 1945 and Hong Kong's surrender ceremony took place on 16 September 1945. Classroom-safe: zero occupation atrocities, zero flags with symbols, zero armbands/stars.

## GitHub handoff

Generate this strip on wave branch `art/s3-comics`, or on per-comic branch `art/comic-hk-occupation-writers-rescue` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s3-prompts-log.md`.

---

## Panel 1 — 香港淪陷與日佔生活 / Hong Kong falls, December 1941

**File:** `public/images/comics/hk-occupation-writers-rescue/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1941 年 12 月 25 日香港淪陷，市民陷入糧食配給與物資短缺的艱難歲月。留在港島的作家茅盾，面臨隨時被搜查的風險。
**Story beat (zh-CN):** 公元 1941 年 12 月 25 日香港沦陷，市民陷入粮食配给与物资短缺的艰难岁月。留在港岛的作家茅盾，面临随时被搜查的风险。
**Story beat (en):** Hong Kong fell on 25 December 1941, bringing rationing and severe shortages. Writer Mao Dun, remaining on Hong Kong Island, faced growing risk under occupation.

**Characters and references**

- 茅盾 — `mao-dun.jpg` — sensitive thin scholarly face, neat dark moustache, round tortoiseshell spectacles, dark olive-grey *changshan* with knitted wool scarf, plain blank notebook.
- Supporting: unnamed residents queueing quietly beside darkened stone hillside shophouses (zero flags or signs).

**Dialogue / overlay cue:** Narration only. Zero Japanese/Allied flags, zero shop signs, zero violence.

**Scene and staging (left / centre / right)**

- **Left:** Mao Dun looking cautiously out from a rain-streaked balcony.
- **Centre / right:** misty grey Hong Kong hillside steps and shuttered arcades at dusk.
- Rainy slate-blue, muted olive-grey, and dim lamp amber.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 2 — 暗夜渡海秘密撤離 / Night crossing by sampan

**File:** `public/images/comics/hk-occupation-writers-rescue/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1942 年 1 月，在地下工作者協助下，茅盾與妻子混入撤離隊伍，趁夜色悄然渡過維多利亞港前往九龍。
**Story beat (zh-CN):** 公元 1942 年 1 月，在地下工作者协助下，茅盾与妻子混入撤离队伍，趁夜色悄然渡过维多利亚港前往九龙。
**Story beat (en):** In January 1942, aided by underground workers, Mao Dun and his wife slipped quietly across dark Victoria Harbour waters toward Kowloon to leave occupied Hong Kong.

**Characters and references**

- 茅盾 — `mao-dun.jpg` — tortoiseshell spectacles, knitted scarf huddled slightly against harbour wind.
- Supporting: unnamed wife and plain-clad local boatmen rowing a wooden sampan across dark ripples.

**Dialogue / overlay cue:** Narration only. Dark moody secrecy without gunfire or panic.

**Scene and staging (left / centre / right)**

- **Left:** Mao Dun and unnamed companions seated low inside a timber sampan.
- **Centre / right:** shimmering dark harbour reflections against distant unlit Kowloon hills.
- Deep indigo-ink wash and pale moonlight mist.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 3 — 翻越新界山路 / Guided through New Territories trails

**File:** `public/images/comics/hk-occupation-writers-rescue/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 文化人士沿新界鄉間山路北行，在當地嚮導與游擊隊接應下，避開檢查站，安全轉移至內地。
**Story beat (zh-CN):** 文化人士沿新界乡间山路北行，在当地向导与游击队接应下，避开检查站，安全转移至内地。
**Story beat (en):** Guided through misty New Territories hill paths by local resistance scouts, the rescued writers bypassed checkpoints and reached safety inland.

**Characters and references**

- 茅盾 — `mao-dun.jpg` — walking carefully with cloth bag along rocky path.
- Supporting: unnamed plain-clothed rural guides and fellow writers of varied ages (zero stars, armbands, or insignia).

**Dialogue / overlay cue:** Narration only. No military badges or banners.

**Scene and staging (left / centre / right)**

- **Left:** Mao Dun ascending a narrow dirt trail in morning fog.
- **Centre / right:** winding terraced hills and tall grass concealing distant silhouettes of the rescue group.
- Muted moss-green, mist grey, and warm earth ochre.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplate lower-left.

---

## Panel 4 — 港九大隊與敵後堅持 / Local resistance during occupation

**File:** `public/images/comics/hk-occupation-writers-rescue/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1942 年 2 月港九大隊成立，翌年 12 月編入東江縱隊。在日佔三年零八個月間，游擊隊冒險傳遞情報、破壞補給並營救人員。
**Story beat (zh-CN):** 公元 1942 年 2 月港九大队成立，翌年 12 月编入东江纵队。在日占三年零八个月间，游击队冒险传递情报、破坏补给并营救人员。
**Story beat (en):** Formed in February 1942 and incorporated into the Dongjiang Column in late 1943, local resistance units relayed intelligence, disrupted supplies, and helped rescues throughout occupation.

**Characters and references**

- No named historical figure (`figureId` none).
- Supporting: unnamed young men and women local scouts in varied plain rural jackets passing a folded blank note under coastal trees (zero red stars, armbands, or weapons pointed).

**Dialogue / overlay cue:** Narration only. Notes stay completely blank; zero emblems.

**Scene and staging (left / centre / right)**

- **Centre / left:** two plain-clothed coastal scouts conferring quietly by banyan roots.
- **Right:** distant Sai Kung-style coastal bay veiled in morning mist.
- Quiet muted jade, earth brown, and sea fog.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- No named nameplate.

---

## Panel 5 — 1945 年香港重光與《脫險雜記》 / Liberation and Notes on Escaping Danger

**File:** `public/images/comics/hk-occupation-writers-rescue/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1945 年 8 月抗戰勝利、香港重光。茅盾後來寫下《脫險雜記》，為這段患難與共的香港歷史留下見證。
**Story beat (zh-CN):** 公元 1945 年 8 月抗战胜利、香港重光。茅盾后来写下《脱险杂记》，为这段患难与共的香港历史留下见证。
**Story beat (en):** When the war ended in August 1945 and Hong Kong was liberated, Mao Dun later recorded the rescue in *Notes on Escaping Danger*, preserving witness testimony of the period.

**Characters and references**

- 茅盾 — `mao-dun.jpg` — calm reflective slight smile at a sunlit desk with an open completely blank notebook.
- Supporting: bright open window revealing clear Victoria Harbour hills.

**Dialogue / overlay cue:** Narration only. Notebook pages and harbour ships stay completely blank of writing or flags.

**Scene and staging (left / centre / right)**

- **Left:** Mao Dun dipping a pen quietly over a blank notebook.
- **Centre / right:** sunlit harbour horizon clearing after years of storm.
- Warm parchment gold and bright slate-blue.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.
