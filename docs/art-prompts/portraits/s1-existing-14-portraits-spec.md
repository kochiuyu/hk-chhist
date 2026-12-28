GitHub branch and prompt-logging conventions: [`docs/art-prompts/README.md`](../README.md).

# Antigravity Portrait Regeneration Spec — S1 Existing 14 Figures

**Handoff for Antigravity (Nano Banana)**

- Commit regenerated portraits to branch `art/s1-refresh-14-portraits`. Never push to `main`.
- Save each file to `public/images/figures/<id>.jpg` using the exact filenames below.
- Log every verbatim prompt in `docs/art-prompts/portraits/s1-existing-14-prompts-log.md`.
- These 14 portraits must match the unified Hong Kong manhua (`港漫`) ink-wash style already used for the 36 portraits in [`s1-portraits-spec.md`](./s1-portraits-spec.md) and logged in [`s1-prompts-log.md`](./s1-prompts-log.md).
- After these 14 files land, comic-panel regeneration on `art/s1-refresh-5-comics` will use them as character references.

Save all portraits as **480×600 px (4:5 vertical portrait)** `.jpg` files, quality ~90 (destination in repo: `public/images/figures/<id>.jpg`). Current files already use those pixel dimensions; keep them.

## Shared Art Style (Apply to Every Portrait)

Use the same style vocabulary Antigravity used for the 36 new S1 portraits:

- **Style:** Traditional Hong Kong manhua (港漫) historical comic illustration — bold, crisp black ink brushwork linework with expressive hatching, dramatic ink-wash shading, and a muted, painterly historical colour palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade).
- **Framing:** Head-and-shoulders to chest-up three-quarter portrait, centred with headroom, facing slightly left or right.
- **Background:** Simple atmospheric painterly backdrop matching their setting (palace interior, misty mountains, battlefield haze, riverbank, canal works, etc.) — uncluttered so the silhouette reads clearly at thumbnail size.
- **Strict Rules:**
  - **NO text, NO Chinese characters, NO English labels, NO watermarks, NO borders or frames.**
  - Maps, scrolls, bamboo slips, banners, coins, and tablets must stay blank of writing, seals, and symbols.
  - **Visual distinction:** Every character must have a clearly distinct face shape, age, facial hair, headgear, and robe/armour colour so no two figures in the same era look like the same person.
  - Keep each figure a **single solo portrait**. Extra soldiers or courtiers in the background make thumbnail faces unreadable.

These 14 files already exist on the S1 Figures page. Regenerate them in the same 港漫 language as PR #12; do not invent a second art style.

---

## Batch A: 戰國 — 荊軻刺秦 (Warring States, Jing Ke) — 4 Portraits

Canonical moment: 227 BCE, Yi River farewell and the Xianyang audience. Keep this group visually separate from Qin unification officials.

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 1 | `jing-ke.jpg` | 荊軻 / Jing Ke | Lean, resolute Yan envoy (late 30s), sharp cheekbones, intense watchful eyes, short dark stubble or a close-trimmed beard, windswept black hair tied in a high warrior topknot with a dark ribbon. Dark charcoal-black travelling cloak over ash-grey robes, bronze sword hilt just visible at the hip. Misty riverbank or shadowed palace-step haze behind him. Distinct from Crown Prince Dan (younger, white mourning dress) and from Qin Wuyang (much younger, nervous). |
| 2 | `yan-taizi-dan.jpg` | 燕太子丹 / Crown Prince Dan of Yan | Young Yan crown prince (late 20s), clean-shaven anxious noble face, fine brows, dark hair under a white mourning cloth cap with trailing white ties. Full white mourning robes (*bai yi guan*), pale and unadorned. Cold Yi River reeds and pale winter sky behind him. Must not look like Jing Ke: no black cloak, no stubble, no warrior topknot. |
| 3 | `qin-wu-yang.jpg` | 秦舞陽 / Qin Wuyang | Nervous Yan deputy, still a teenager or barely early 20s. Smooth youthful face, wide uneasy eyes, no beard, hair under a simple brown cloth cap. Humble brown-ochre attendant robes, both hands clutching a blank cylindrical bamboo map case. Palace brick and torch haze behind him. Must read as frightened youth, never as a hardened adult warrior. |
| 4 | `gao-jian-li.jpg` | 高漸離 / Gao Jianli | Intense *zhu* musician and Jing Ke’s friend (40s). Lean weathered face, grave inward gaze, short grey-streaked beard, white mourning cloth cap and white robes. Hold a wooden *zhu* zither and a thin striking rod so the instrument is unmistakable at thumbnail size. Yi River mist behind him. *Shiji* does not say he was blind at the 227 BCE farewell; later tradition remembers Qin blinding him after Jing Ke’s death. Prefer an intense, half-lidded musician’s gaze. If clouded eyes are used, keep the same face, beard, white dress, and *zhu* so comic panels can match this portrait. |

---

## Batch B: 秦 — 書同文與靈渠嶺南 (Qin unification, Lingqu & Lingnan) — 5 Portraits

Canonical Figures-page look is the post-221 BCE First Emperor and his Qin officials. Comic strips then age or dress the same faces for 227 BCE, 221 BCE, and 214 BCE.

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 5 | `qin-shi-huang.jpg` | 秦始皇 / Qin Shi Huang | Commanding First Emperor (late 30s on the Figures page; born 259 BCE). Broad strong face, heavy brows, full sculpted black beard, imperial *mianguan* with hanging jade-bead strands. Black-and-crimson imperial robes with muted gold dragon embroidery, holding a blank bamboo slip. Dark Xianyang hall behind him. **Age note for comics:** in the Jing Ke strip he is still 秦王政, age 32 in 227 BCE — same face, slightly younger, still a king’s cap rather than a later retired look. In 221 BCE he is 38; in 214 BCE he is 45. Keep one canonical identity. |
| 6 | `li-si.jpg` | 李斯 / Li Si | Sharp Legalist minister (50s–60s). Lean lined face, narrow calculating eyes, long white beard, tall black Qin official cap, slate-blue and charcoal official robes, holding a blank rolled bamboo document. Timber palace interior. Distinct from Shang Yang (younger, sparse beard, colder reformer) and from Shi Lu (field engineer, shorter beard, surveying pole). In 221 BCE he is still 廷尉 / Commandant of Justice, not yet shown as a later chancellor. |
| 7 | `shi-lu.jpg` | 史祿 / Shi Lu | Weathered Qin hydraulic engineer / 監御史 (40s–50s). Sun-lined practical face, short dark beard, black official cap, muted teal-grey field robes. Hold a blank bamboo scroll **and** a bamboo surveying pole or measuring cord so he reads as a canal builder, not a court scribe. Misty karst river and stone embankment behind him. Distinct from Li Si (older, long white beard, court cap) and from Yuwen Kai (Sui architect, *futou*). |
| 8 | `ren-xiao.jpg` | 任囂 / Ren Xiao | Veteran senior Qin commander of Nanhai (50s–60s). Broad weathered face, grey-streaked beard, bronze Qin helmet, heavy dark iron lamellar armour, dark cloak. Lingnan river-valley haze behind him. Older, heavier, and greyer than Zhao Tuo. Keep the portrait a solo chest-up figure; background troops belong in the comic, not the thumbnail. |
| 9 | `zhao-tuo.jpg` | 趙佗 / Zhao Tuo | Energetic younger Qin deputy general and later King of Nanyue (30s). Clean-shaven or very light stubble, sharp jaw, black hair in a high knot bound with a **crimson headband**, dark lamellar armour and a crimson cape. Lingnan hills behind him. Must not share Ren Xiao’s grey beard, bronze helmet, or senior bulk. For the Qin comic he is still a Qin officer / Longchuan magistrate, not yet in later Nanyue royal dress. |

---

## Batch C: 東漢末 / 三國 — 官渡之戰與赤壁火攻 (Late Han / Three Kingdoms) — 5 Portraits

These five must stay unmistakably distinct from Batch 3 of the 36 new portraits: 劉備 (long earlobes, dark-green robes), 關羽 (ruddy face, long black beard, green cap), 張飛 (round glaring eyes, wild beard, leopard trim), and 諸葛亮 (white robes, *lun-jin*, feather fan).

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 10 | `cao-cao.jpg` | 曹操 / Cao Cao | Shrewd late-Han commander (40s at Guandu in 200 CE; early 50s at Red Cliffs in 208 CE). Lean intense face, piercing narrow eyes, sculpted dark beard and moustache, black hair in a high knot with a small bronze clasp. Dark charcoal-and-crimson Han chancellor robes over lamellar armour, deep crimson cloak. River or camp haze behind him. **Not** Liu Bei’s gentle long-eared green-robe look, **not** Guan Yu’s ruddy phoenix eyes and floor-length beard, **not** Zhang Fei’s wild bristling beard. |
| 11 | `yuan-shao.jpg` | 袁紹 / Yuan Shao | Proud aristocratic northern warlord (40s–50s). Handsome haughty face, neat dark beard, ornate golden-bronze helmet or noble cap with pale ribbons, silver-grey lamellar armour, pale silk cloak, regal upright posture. Northern river dusk behind him. Richer and more ornamental than Cao Cao; never a copy of Cao Cao’s charcoal-crimson kit. |
| 12 | `xu-you.jpg` | 許攸 / Xu You | Lean cunning adviser (40s). Narrow calculating eyes, thin dark beard, black scholar cap, dark teal-black scholar robes, holding a blank folded map. Night-camp torch haze. Distinct from Zhuge Liang (younger, white robes, feather fan) and from Cao Cao (armoured commander, crimson cloak). |
| 13 | `zhou-yu.jpg` | 周瑜 / Zhou Yu | Handsome, poised Eastern Wu commander (late 20s / early 30s; born 175 CE, so about 33 at Red Cliffs). Clean-shaven or a very light neat moustache, refined features, dark hair in a high knot. Crisp white-and-crimson Wu silk cloak over silver-bronze armour. Southern river-camp haze. Distinct from Zhao Tuo (Qin crimson headband, no Wu cloak) and from Cao Cao (older, full dark beard). |
| 14 | `huang-gai.jpg` | 黃蓋 / Huang Gai | Rugged veteran Wu general in his 60s. White beard and hair, scarred brow, heavy battle-worn iron armour, weathered campaign cloak. Tent or river-fire haze. Distinct from Fan Zeng (Chu elder, fur-trimmed cloak, no Wu armour) and from Ren Xiao (Qin bronze helmet, grey-streaked rather than fully white beard). |

---

## Distinction checklist (same era)

- Jing Ke ≠ Yan太子丹 ≠ 秦舞陽 ≠ 高漸離: black cloak / white prince / frightened youth / *zhu* musician.
- 秦始皇 ≠ 李斯 ≠ 史祿: imperial bead crown / long white-bearded廷尉 / field engineer with pole and scroll.
- 任囂 ≠ 趙佗: grey-bearded senior commandant in a bronze helmet / younger crimson-headband deputy.
- 曹操 ≠ 袁紹 ≠ 許攸: piercing chancellor in charcoal-crimson / ornate aristocratic warlord / lean map-bearing adviser.
- 周瑜 ≠ 黃蓋: handsome young Wu commander / white-bearded scarred veteran.
- 曹操 ≠ 劉備 ≠ 關羽 ≠ 張飛: keep the four late-Han leaders readable as four different men.

## Prompt-log reminder

For each regenerated file, record filename, date (HKT), generator/model, and the exact verbatim prompt in `docs/art-prompts/portraits/s1-existing-14-prompts-log.md`.
