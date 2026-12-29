# S1 Wave 4 Comic Panels — Prompt Log (60/60)

- **Specs:** 12 Wave 4 specs under `docs/art-prompts/comics/` (`#42 muye-jiangziya` through `#53 libai-dufu-tang-poetry`, 60 panels total)
- **Branch:** `art/s1-wave4-comics` (rebased onto `origin/main`)
- **Date (HKT):** `2026-12-29` to `2026-12-30` (UTC+8)
- **Output Path:** `public/images/comics/<slug>/panel-01.jpg` … `panel-05.jpg` (`1152×864` px, 4:3 baseline RGB JPEG, quality `90`, `progressive=False`)
- **Generator / Model:** Antigravity `generate_image` (`AspectRatio: "4:3"`, image-conditioned with canonical portraits in `public/images/figures/<id>.jpg`)
- **Post-Processing:** Python Pillow — `ImageOps.fit(img.convert("RGB"), (1152, 864), method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))`, saved as baseline JPEG (`quality=90, optimize=True, progressive=False`).
- **Status:** Complete (`60/60` panels saved, verified, and visually inspected on draft safe-zone QA sheets).
- **Note on verbatim logs:** 48/60 panels include exact verbatim prompts directly recorded from the generation calls (`#42` P3–P5 and `#45`–`#53` P1–P5). The 12 panels generated immediately before session context compaction (`#42` P1–P2, `#43` P1–P5, `#44` P1–P5) are recorded below with exact artifact filenames, HKT timestamps, model/settings, and canonical portrait references; their original prompt text was not retained on disk after compaction and is not paraphrased as verbatim.

---

## #42 `muye-jiangziya` — 牧野之戰與姜太公輔周（約公元前 1046 年） (5/5)

### 1. `public/images/comics/muye-jiangziya/panel-01.jpg` — 姜太公輔周 / Jiang Ziya advises Zhou
- **Filename:** `muye-jiangziya/panel-01.jpg`
- **Source Artifact:** `w4_muye_01_r1_1798563333134.jpg`
- **Date (HKT):** `2026-12-30 00:55 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/jiang-ziya.jpg`
- **Verbatim Prompt:** *(Preceded context compaction; original prompt string not retained on disk. Panel generated in the unified HK manhua `港漫` ink-wash 4:3 text-free style per `docs/art-prompts/comics/muye-jiangziya.md` Panel 1.)*

### 2. `public/images/comics/muye-jiangziya/panel-02.jpg` — 商朝動搖 / Shang rule shaken
- **Filename:** `muye-jiangziya/panel-02.jpg`
- **Source Artifact:** `w4_muye_02_r1_1798563335652.jpg`
- **Date (HKT):** `2026-12-30 00:55 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/king-zhou-shang.jpg`
- **Verbatim Prompt:** *(Preceded context compaction; original prompt string not retained on disk. Panel generated in the unified HK manhua `港漫` ink-wash 4:3 text-free style per `docs/art-prompts/comics/muye-jiangziya.md` Panel 2.)*

### 3. `public/images/comics/muye-jiangziya/panel-03.jpg` — 聯軍東進 / Allies march east
- **Filename:** `muye-jiangziya/panel-03.jpg`
- **Source Artifact:** `w4_muye_03_1798552246215.jpg`
- **Date (HKT):** `2026-12-29 21:50 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/king-wu-zhou.jpg`, `public/images/figures/jiang-ziya.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match both named figures exactly to their reference portraits: on the LEFT, King Wu of Zhou (resolute middle-aged king, full dark beard, bronze-era helmet, navy-and-bronze armour, deep crimson cloak); on the RIGHT, elderly Jiang Ziya (70s, long flowing white beard, pale archaic cloth cap, ivory-and-slate robes, plain wooden baton). They look unmistakably distinct in age, beard, headgear, and palette. Staging: Centre midground between them, an archaic allied army column crossing a shallow wide river with completely blank cloth banners and varied unnamed allied warriors of different dress and faces. Leave the top 0–18% strip as open dawn sky and pale river mist with zero heads or tall spears crowding the top corners; keep both named heads in the middle band (y 22–72%) with quiet lower margins at bottom-left and bottom-right. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO watermarks, NO borders, NO panel frames; all banners blank. Classroom-safe.
```

### 4. `public/images/comics/muye-jiangziya/panel-04.jpg` — 牧野之戰 / Battle of Muye
- **Filename:** `muye-jiangziya/panel-04.jpg`
- **Source Artifact:** `w4_muye_04_1798552236329.jpg`
- **Date (HKT):** `2026-12-29 21:50 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/king-wu-zhou.jpg`, `public/images/figures/king-zhou-shang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match both named figures exactly to their reference portraits: on the LEFT, King Wu of Zhou (resolute, bronze-era helmet, navy-and-bronze armour, crimson cloak) leading advancing Zhou ranks and bronze-era chariots; on the RIGHT, King Zhou of Shang (heavy square face, tall ornate bronze-era ceremonial crown, crimson-and-bronze robes) looking stunned as his Shang lines waver in dawn battlefield mist and drifting smoke. Keep both faces unmistakably distinct. Classroom-safe depiction of the Battle of Muye: torn blank cloth banners, smoke, dust, spears lowered or raised, zero blood and zero graphic gore. Leave the top 0–18% strip as open dawn sky and mist with zero named heads in the top corners; keep both named heads in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO watermarks, NO borders, NO panel frames; all banners blank.
```

### 5. `public/images/comics/muye-jiangziya/panel-05.jpg` — 克商後分封 / Grants after the conquest
- **Filename:** `muye-jiangziya/panel-05.jpg`
- **Source Artifact:** `w4_muye_05_1798552207758.jpg`
- **Date (HKT):** `2026-12-29 21:50 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/king-wu-zhou.jpg`, `public/images/figures/jiang-ziya.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match both named figures exactly to their reference portraits: on the LEFT, King Wu of Zhou in a quieter royal court moment (bronze-era helmet or Zhou royal cap matching his face and full dark beard, navy-and-bronze trim with crimson cloak) presenting a completely blank uncarved wooden/jade investiture tablet; on the RIGHT, elderly Jiang Ziya (70s, long flowing white beard, pale archaic cloth cap, ivory-and-slate robes) bowing slightly to receive the blank tablet. Quiet varied unnamed newly granted Zhou lords wait behind them against distant misty eastern coastal hills suggesting Qi (unlabelled). Leave the top 0–18% strip as open pale misty sky and calm hall upper band with zero named heads in the top corners; keep both named heads in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO watermarks, NO borders, NO panel frames; tablets and banners completely blank. Classroom-safe.
```

---

## #43 `chengpu-duke-wen` — 城濮之戰與晉文公稱霸（公元前 632 年） (5/5)

### 6. `public/images/comics/chengpu-duke-wen/panel-01.jpg`
- **Filename:** `chengpu-duke-wen/panel-01.jpg`
- **Source Artifact:** `w4_chengpu_01_1798563394750.jpg`
- **Date (HKT):** `2026-12-30 00:56 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/duke-wen-jin.jpg`
- **Verbatim Prompt:** *(Preceded context compaction; original prompt string not retained on disk. Panel generated in the unified HK manhua `港漫` ink-wash 4:3 text-free style per `docs/art-prompts/comics/chengpu-duke-wen.md` Panel 1.)*

### 7. `public/images/comics/chengpu-duke-wen/panel-02.jpg`
- **Filename:** `chengpu-duke-wen/panel-02.jpg`
- **Source Artifact:** `w4_chengpu_02_1798563394577.jpg`
- **Date (HKT):** `2026-12-30 00:56 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/king-cheng-chu.jpg`
- **Verbatim Prompt:** *(Preceded context compaction; original prompt string not retained on disk. Panel generated in the unified HK manhua `港漫` ink-wash 4:3 text-free style per `docs/art-prompts/comics/chengpu-duke-wen.md` Panel 2.)*

### 8. `public/images/comics/chengpu-duke-wen/panel-03.jpg`
- **Filename:** `chengpu-duke-wen/panel-03.jpg`
- **Source Artifact:** `w4_chengpu_03_1798563395183.jpg`
- **Date (HKT):** `2026-12-30 00:56 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/duke-wen-jin.jpg`
- **Verbatim Prompt:** *(Preceded context compaction; original prompt string not retained on disk. Panel generated in the unified HK manhua `港漫` ink-wash 4:3 text-free style per `docs/art-prompts/comics/chengpu-duke-wen.md` Panel 3.)*

### 9. `public/images/comics/chengpu-duke-wen/panel-04.jpg`
- **Filename:** `chengpu-duke-wen/panel-04.jpg`
- **Source Artifact:** `w4_chengpu_04_1798563396164.jpg`
- **Date (HKT):** `2026-12-30 00:56 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/duke-wen-jin.jpg`, `public/images/figures/king-cheng-chu.jpg`
- **Verbatim Prompt:** *(Preceded context compaction; original prompt string not retained on disk. Panel generated in the unified HK manhua `港漫` ink-wash 4:3 text-free style per `docs/art-prompts/comics/chengpu-duke-wen.md` Panel 4.)*

### 10. `public/images/comics/chengpu-duke-wen/panel-05.jpg`
- **Filename:** `chengpu-duke-wen/panel-05.jpg`
- **Source Artifact:** `w4_chengpu_05_1798563395785.jpg`
- **Date (HKT):** `2026-12-30 00:56 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/duke-wen-jin.jpg`
- **Verbatim Prompt:** *(Preceded context compaction; original prompt string not retained on disk. Panel generated in the unified HK manhua `港漫` ink-wash 4:3 text-free style per `docs/art-prompts/comics/chengpu-duke-wen.md` Panel 5.)*

---

## #44 `linxiangru-lianpo` — 完璧歸趙與將相和（戰國時期） (5/5)

### 11. `public/images/comics/linxiangru-lianpo/panel-01.jpg`
- **Filename:** `linxiangru-lianpo/panel-01.jpg`
- **Source Artifact:** `w4_linxiangru_01_1798563461378.jpg`
- **Date (HKT):** `2026-12-30 00:57 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/lin-xiangru.jpg`
- **Verbatim Prompt:** *(Preceded context compaction; original prompt string not retained on disk. Panel generated in the unified HK manhua `港漫` ink-wash 4:3 text-free style per `docs/art-prompts/comics/linxiangru-lianpo.md` Panel 1.)*

### 12. `public/images/comics/linxiangru-lianpo/panel-02.jpg`
- **Filename:** `linxiangru-lianpo/panel-02.jpg`
- **Source Artifact:** `w4_linxiangru_02_1798563461216.jpg`
- **Date (HKT):** `2026-12-30 00:57 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/lin-xiangru.jpg`
- **Verbatim Prompt:** *(Preceded context compaction; original prompt string not retained on disk. Panel generated in the unified HK manhua `港漫` ink-wash 4:3 text-free style per `docs/art-prompts/comics/linxiangru-lianpo.md` Panel 2.)*

### 13. `public/images/comics/linxiangru-lianpo/panel-03.jpg`
- **Filename:** `linxiangru-lianpo/panel-03.jpg`
- **Source Artifact:** `w4_linxiangru_03_1798563470688.jpg`
- **Date (HKT):** `2026-12-30 00:57 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/lin-xiangru.jpg`
- **Verbatim Prompt:** *(Preceded context compaction; original prompt string not retained on disk. Panel generated in the unified HK manhua `港漫` ink-wash 4:3 text-free style per `docs/art-prompts/comics/linxiangru-lianpo.md` Panel 3.)*

### 14. `public/images/comics/linxiangru-lianpo/panel-04.jpg`
- **Filename:** `linxiangru-lianpo/panel-04.jpg`
- **Source Artifact:** `w4_linxiangru_04_1798563463463.jpg`
- **Date (HKT):** `2026-12-30 00:57 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/lin-xiangru.jpg`, `public/images/figures/lian-po.jpg`
- **Verbatim Prompt:** *(Preceded context compaction; original prompt string not retained on disk. Panel generated in the unified HK manhua `港漫` ink-wash 4:3 text-free style per `docs/art-prompts/comics/linxiangru-lianpo.md` Panel 4.)*

### 15. `public/images/comics/linxiangru-lianpo/panel-05.jpg`
- **Filename:** `linxiangru-lianpo/panel-05.jpg`
- **Source Artifact:** `w4_linxiangru_05_1798563468984.jpg`
- **Date (HKT):** `2026-12-30 00:57 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/lian-po.jpg`, `public/images/figures/lin-xiangru.jpg`
- **Verbatim Prompt:** *(Preceded context compaction; original prompt string not retained on disk. Panel generated in the unified HK manhua `港漫` ink-wash 4:3 text-free style per `docs/art-prompts/comics/linxiangru-lianpo.md` Panel 5.)*

---

## #45 `changping-battle` — 長平之戰與紙上談兵（公元前 260 年） (5/5)

### 16. `public/images/comics/changping-battle/panel-01.jpg` — 上黨對峙 / Stalemate over Shangdang
- **Filename:** `changping-battle/panel-01.jpg`
- **Source Artifact:** `w4_changping_01_1798563633632.jpg`
- **Date (HKT):** `2026-12-30 01:00 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/lian-po.jpg`, `public/images/figures/bai-qi.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, deep crimson, bronze, and muted jade. Scene: Stalemate over Shangdang before the Battle of Changping (260 BCE). Left foreground on a fortified rocky ridge stands veteran Zhao general Lian Po (matching the first reference portrait exactly: weathered face, heavy grey beard, iron helmet, heavy ochre-and-bronze armour over deep teal robe), flanked by unnamed varied Zhao soldiers holding spears and blank cloth banners. Right foreground across a deep valley stands Qin commander Bai Qi (matching the second reference portrait exactly: hard angular face, short dark beard, Qin iron helmet with narrow topknot crest, charcoal-black lamellar armour with crimson sash), looking steadily across the ridge beside unnamed Qin soldiers with blank dark banners. Centre midground shows two sprawling fortified wooden army camps facing each other across hills and a winding dirt supply road with wooden grain carts, completely unlabelled. Composition & safe zones: keep the top strip (top 16-20% of the frame) and upper-left and upper-right corners as wide open pale overcast sky and misty valley haze with zero heads or banners reaching the top edge. Position Lian Po's head in the left middle band (around y 28-62%) and Bai Qi's head in the right middle band (around y 28-62%), leaving quiet rocky earth and lower margins along the bottom edge. Classroom-safe, calm tension. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All banners, flags, and markers must be completely blank.
```

### 17. `public/images/comics/changping-battle/panel-02.jpg` — 廉頗堅守 / Lian Po holds the line
- **Filename:** `changping-battle/panel-02.jpg`
- **Source Artifact:** `w4_changping_02_1798563634334.jpg`
- **Date (HKT):** `2026-12-30 01:00 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/lian-po.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, deep crimson, bronze, and muted jade. Scene: Veteran Zhao general Lian Po holds the defensive line at Changping. Left midground/foreground stands Lian Po (matching the reference portrait exactly: stern weathered face, heavy grey beard, iron helmet, heavy ochre-and-bronze lamellar armour over dark teal), resting his hand firmly on his sword hilt behind sturdy timber palisades and earthen ramparts, resolute and patient. Centre and right stretch quiet, disciplined ranks of unnamed Zhao soldiers (distinct varied ages, faces, and beards—none resembling Lian Po or any younger hero) crouched behind earthen walls, wooden shields, and angled spears overlooking dusty valley slopes and distant misty enemy watchfires. Composition & safe zones: keep the top strip (top 18% of the frame), top-left, and upper-right corners as wide open pale slate-blue sky and thin drifting mist. Place Lian Po's head in the left middle band (around y 28-58%), keeping generous breathing room below and to the left of him and no named heads near the top or bottom edges. Classroom-safe. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All banners and shields are completely blank of writing.
```

### 18. `public/images/comics/changping-battle/panel-03.jpg` — 趙括代將 / Zhao Kuo takes command
- **Filename:** `changping-battle/panel-03.jpg`
- **Source Artifact:** `w4_changping_03_1798563640406.jpg`
- **Date (HKT):** `2026-12-30 01:00 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/lian-po.jpg`, `public/images/figures/zhao-kuo.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, deep crimson, bronze, and muted jade. Scene: Change of command in the Zhao camp pavilion at Changping. Left stands veteran general Lian Po (matching the first reference portrait exactly: older, broader, weathered face, thick grey beard, heavy dull bronze-and-ochre armour), soberly holding out a tied blank bronze-and-cord command tally/scroll without any writing as he hands over command. Right stands younger Zhao commander Zhao Kuo (matching the second reference portrait exactly: smoother youthful face, light neat moustache, brighter teal-bronze scale armour with crisp bronze cap/helmet), stepping forward eagerly while holding a rolled blank bamboo slip completely free of writing. Slightly recessed in the centre midground stands an unnamed older Zhao king in muted ceremonial robe and jade crown (distinct face from both generals) watching with a couple of unnamed guards. Make Lian Po and Zhao Kuo unmistakably different in age, build, beard, face shape, and armour brightness. Composition & safe zones: keep the top strip (top 18-20%) as open muted tent ceiling shadow / pale dusk sky through the open pavilion sides, upper corners clear. Keep both generals' heads clearly inside the middle band (around y 26-62%) with quiet floor margin along the bottom edge. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All bamboo slips, tallies, and banners stay completely blank.
```

### 19. `public/images/comics/changping-battle/panel-04.jpg` — 糧道被截 / Supplies cut
- **Filename:** `changping-battle/panel-04.jpg`
- **Source Artifact:** `w4_changping_04_1798563732780.jpg`
- **Date (HKT):** `2026-12-30 01:02 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/bai-qi.jpg`, `public/images/figures/zhao-kuo.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, deep crimson, bronze, and muted jade. Scene: Battle of Changping — Qin cuts Zhao's grain supply road. Left foreground on a rocky spur stands Qin commander Bai Qi (matching the first reference portrait exactly: hard angular face, short dark beard, Qin iron helmet, charcoal-black lamellar armour, deep crimson cloak), raising one gloved hand sharply to direct columns of unnamed Qin soldiers in black armour down across a narrow mountain valley road. Centre midground shows the dirt supply track completely blocked by Qin barricades and overturned empty wooden grain carts with scattered straw and dust (zero blood, zero gore). Right foreground stands younger Zhao commander Zhao Kuo (matching the second reference portrait exactly: smoother face, light moustache, brighter teal-bronze armour), glancing back in stunned realization at the severed road behind him beside confused unnamed Zhao soldiers. Composition & safe zones: keep the top strip (top 18% of the frame) and upper-left/upper-right corners as open overcast smoky sky and distant pale mountain ridges. Place Bai Qi's head in the left middle band (around y 28-60%) and Zhao Kuo's head in the right middle band (around y 28-60%), with quiet dusty ground along the bottom margin. Classroom-safe, zero gore. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All banners and crates stay completely blank.
```

### 20. `public/images/comics/changping-battle/panel-05.jpg` — 長平慘敗 / Zhao defeat at Changping
- **Filename:** `changping-battle/panel-05.jpg`
- **Source Artifact:** `w4_changping_05_1798563679445.jpg`
- **Date (HKT):** `2026-12-30 01:01 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/bai-qi.jpg`, `public/images/figures/zhao-kuo.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, deep crimson, bronze, and muted jade. Scene: Classroom-safe aftermath and Zhao defeat at Changping (260 BCE). Left stands Qin commander Bai Qi (matching the first reference portrait exactly: hard angular face, short dark beard, Qin iron helmet, charcoal-black lamellar armour), calm and resolute before orderly ranks of unnamed Qin spearmen holding blank dark banners. Right stands younger Zhao commander Zhao Kuo (matching the second reference portrait exactly: smoother face, light moustache, dusty brighter teal-bronze armour, torn teal cape, slight soot on his cheek—no blood or wounds), standing exhausted and grim amid disordered unnamed Zhao soldiers, broken wooden poles, and torn blank cloth banners drifting through drifting grey smoke and ochre dust. Composition & safe zones: keep the top strip (top 18-20% of the frame) and upper corners as open muted smoky dusk sky and soft drifting haze. Place Bai Qi's head in the left middle band (around y 28-60%) and Zhao Kuo's head in the right middle band (around y 28-60%), leaving quiet rocky dusty ground at the bottom edge. Classroom-safe, NO graphic gore, NO corpses, NO blood. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All banners, flags, and fallen slips must be completely blank.
```

---

## #46 `hanxin-gaixia` — 韓信背水一戰與垓下之戰（公元前 204–前 202 年） (5/5)

### 21. `public/images/comics/hanxin-gaixia/panel-01.jpg` — 兩線作戰 / Two fronts
- **Filename:** `hanxin-gaixia/panel-01.jpg`
- **Source Artifact:** `w4_hanxin_01_1798563773085.jpg`
- **Date (HKT):** `2026-12-30 01:02 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/liu-bang.jpg`, `public/images/figures/han-xin.jpg`, `public/images/figures/xiang-yu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, deep crimson, bronze, and muted jade. Scene: Two fronts of the Chu–Han War (204–202 BCE) shown in a sweeping atmospheric three-part vista without divider borders or frame lines. Left foreground on a fortified hill stands Liu Bang (matching the first reference portrait exactly: shrewd weathered face, light moustache/beard, Han silk cap, deep red court-campaign robe over light armour), holding the main front with unnamed Han troops and blank dark-red banners. Centre midground along a northern mountain pass road advances Han Xin (matching the second reference portrait exactly: lean intense face, light beard, officer helmet, teal-iron lamellar armour), leading a column of unnamed Han cavalry and infantry northward past blank flags. Right foreground on a craggy ridge stands Xiang Yu (matching the third reference portrait exactly: fierce heavy-browed warlord, crimson headband, scarlet cape, bronze-black armour), turning sharply to look both toward Liu Bang's front and Han Xin's northern flanking column in alarm. Keep all three main characters unmistakably distinct in face, headgear, age, build, and colour. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as wide open pale overcast sky and misty mountain horizon with zero heads or tall spears reaching the top edge. Position Liu Bang's, Han Xin's, and Xiang Yu's heads cleanly in the middle band (y 28-64%), leaving quiet margins at lower-left, lower-centre, and lower-right. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames, NO map labels. All banners completely blank.
```

### 22. `public/images/comics/hanxin-gaixia/panel-02.jpg` — 井陘背水 / Back to the river at Jingxing
- **Filename:** `hanxin-gaixia/panel-02.jpg`
- **Source Artifact:** `w4_hanxin_02_1798563781773.jpg`
- **Date (HKT):** `2026-12-30 01:03 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/han-xin.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, deep crimson, bronze, and muted jade. Scene: Battle of Jingxing (204 BCE) — Han Xin's back-to-the-river formation. Left foreground stands Han Xin (matching the reference portrait exactly: lean intense face, light beard, Han officer helmet, teal-iron lamellar armour, slate-teal cloak), calmly gripping his sword hilt and pointing ahead as he deploys his army. Centre and right stretch tight, determined ranks of unnamed Han soldiers (varied ages, faces, beards, none resembling Han Xin) standing on a narrow gravel riverbank facing forward with shields and angled spears; directly behind them flows a wide rushing slate-blue river under misty valley cliffs, illustrating they have nowhere to retreat. Classroom-safe, zero blood, zero gore, resolute atmosphere before clash. Composition & safe zones: keep the top strip (top 18-20%) and upper-left/upper-right corners as wide open pale misty sky and distant mountain fog. Place Han Xin's head in the left middle band (y 28-60%) with clear lower-left margin and no heads touching top or bottom edges. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All banners and shields are completely blank of writing.
```

### 23. `public/images/comics/hanxin-gaixia/panel-03.jpg` — 分地求援 / Territory for allies
- **Filename:** `hanxin-gaixia/panel-03.jpg`
- **Source Artifact:** `w4_hanxin_03_1798563790812.jpg`
- **Date (HKT):** `2026-12-30 01:03 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/liu-bang.jpg`, `public/images/figures/han-xin.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, deep crimson, bronze, and muted jade. Scene: Liu Bang offering territory to secure allied armies inside a Han command tent. Left stands Liu Bang (matching the first reference portrait exactly: shrewd face, light beard/moustache, Han cap, deep crimson robe), leaning forward persuasively and holding out a tied blank bronze-and-cord seal/grant tally with zero writing. Right stands Han Xin (matching the second reference portrait exactly: lean intense face, light beard, officer helmet, teal-iron lamellar armour), receiving the blank grant tally gravely and thoughtfully. Slightly recessed in the centre midground stands an unnamed older regional ally general (distinct square face, fur-trimmed brown cloak and iron cap, representing an unnamed ally) waiting beside blank rolled bamboo slips on a low wooden table. Keep Liu Bang, Han Xin, and the unnamed ally unmistakably distinct. Composition & safe zones: keep the top strip (top 18-20%) as quiet muted tent canopy interior / pale dusk sky outside the open doorway, upper corners clear. Keep both named heads in the middle band (y 26-62%) with quiet floor margins at lower-left and lower-right. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All slips, seals, and banners stay completely blank.
```

### 24. `public/images/comics/hanxin-gaixia/panel-04.jpg` — 垓下合圍 / Encirclement at Gaixia
- **Filename:** `hanxin-gaixia/panel-04.jpg`
- **Source Artifact:** `w4_hanxin_04_1798563787399.jpg`
- **Date (HKT):** `2026-12-30 01:03 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/han-xin.jpg`, `public/images/figures/xiang-yu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, deep crimson, bronze, and muted jade. Scene: Encirclement at Gaixia (202 BCE) at cold blue-amber dusk. Left foreground stands Han Xin (matching the first reference portrait exactly: lean intense face, light beard, officer helmet, teal-iron lamellar armour), standing calm and focused beside orderly ranks of unnamed Han soldiers carrying spears, glowing lanterns, and blank banners forming a vast encircling ring of campfires fading into the misty hills. Right foreground stands Xiang Yu (matching the second reference portrait exactly: fierce heavy-browed warlord, crimson headband, scarlet cape, dark bronze armour), weary yet defiant inside a thinning Chu camp beside tired unnamed Chu soldiers, empty overturned wooden grain carts, and sputtering braziers. Keep both men unmistakably distinct. Classroom-safe dusk atmosphere, zero gore, zero blood. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as open moody slate-indigo dusk sky with soft drifting campfire smoke. Place Han Xin's head in the left middle band (y 28-60%) and Xiang Yu's head in the right middle band (y 28-60%), keeping quiet lower margins at bottom-left and bottom-right. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All banners and supply carts completely blank.
```

### 25. `public/images/comics/hanxin-gaixia/panel-05.jpg` — 楚漢結束 / The Chu–Han war ends
- **Filename:** `hanxin-gaixia/panel-05.jpg`
- **Source Artifact:** `w4_hanxin_05_1798563788834.jpg`
- **Date (HKT):** `2026-12-30 01:03 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/liu-bang.jpg`, `public/images/figures/han-xin.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, deep crimson, bronze, and muted jade. Scene: End of the Chu–Han War (202 BCE) at quiet pale dawn. Left foreground stands Liu Bang (matching the first reference portrait exactly: shrewd face, Han cap, deep crimson robe), standing soberly and thoughtfully as he looks across the quiet misty plain. Right foreground stands Han Xin (matching the second reference portrait exactly: lean intense face, light beard, officer helmet, teal-iron lamellar armour), standing slightly apart with quiet, reserved tension—foreshadowing the delicate balance between ruler and powerful vassal kings. Centre midground shows a vast quiet empty battlefield covered in morning mist, wheel ruts, and in the far distance a single empty tilted blank crimson-and-black Chu banner pole stuck into the earth (no fallen bodies, no death depicted, no blood, no gore). Unnamed Han soldiers stand quietly far in the rear. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as wide open soft golden-grey dawn sky. Place Liu Bang's head in the left middle band (y 28-60%) and Han Xin's head in the right middle band (y 28-60%), with quiet grassy earth along the bottom edge. Classroom-safe. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All banners completely blank.
```

---

## #47 `dongzhongshu-simaqian` — 董仲舒獨尊儒術與司馬遷著《史記》（漢武帝時期） (5/5)

### 26. `public/images/comics/dongzhongshu-simaqian/panel-01.jpg` — 武帝求治 / Emperor Wu seeks officials
- **Filename:** `dongzhongshu-simaqian/panel-01.jpg`
- **Source Artifact:** `w4_dongzhongshu_01_1798563837391.jpg`
- **Date (HKT):** `2026-12-30 01:03 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/emperor-wu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, deep crimson, bronze, and muted jade. Scene: Emperor Wu of Han seeking capable officials trained in the classics inside a grand Western Han palace hall in Chang'an. Left foreground stands Emperor Wu of Han (matching the reference portrait exactly: dignified resolute Han emperor, imperial mianguan jade-beaded flat crown, black-and-vermilion embroidered imperial robes), gazing thoughtfully across the hall. Centre and right stretch the cavernous timber-pillared Chang'an audience hall with bronze tripods, daylight streaming across stone steps, and two rows of quiet unnamed courtiers in dark official robes (varied ages, faces, and beards—none resembling the emperor or Dong Zhongshu) bowing attentively with blank bamboo slips tucked in their hands. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as quiet shadowed high ceiling beams and pale misty light through upper clerestory openings with zero heads crowding the top edge. Place Emperor Wu's head in the left middle band (y 28-62%) leaving quiet floor margin at lower-left. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All palace plaques, screens, and bamboo slips stay completely blank.
```

### 27. `public/images/comics/dongzhongshu-simaqian/panel-02.jpg` — 董仲舒進言 / Dong Zhongshu’s advice
- **Filename:** `dongzhongshu-simaqian/panel-02.jpg`
- **Source Artifact:** `w4_dongzhongshu_02_1798563874826.jpg`
- **Date (HKT):** `2026-12-30 01:04 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/dong-zhongshu.jpg`, `public/images/figures/emperor-wu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, deep crimson, bronze, and muted jade. Scene: Quiet audience inside the Western Han court as Confucian scholar Dong Zhongshu offers counsel to Emperor Wu. Left foreground stands Dong Zhongshu (matching the first reference portrait exactly: older Confucian scholar with long grey beard, tall archaic scholar cap, layered brown-and-cream robes), calmly holding open a tied blank bamboo-slip classic completely free of writing as he presents his advice with composed dignity. Right foreground seated slightly higher on a low imperial dais is Emperor Wu of Han (matching the second reference portrait exactly: resolute middle-aged emperor, mianguan jade-beaded flat crown, black-and-vermilion imperial robes), leaning forward listening intently. Keep scholar and emperor unmistakably distinct in age, beard, headgear, and robe colours. Soft daylight enters from an open courtyard behind the quiet pillars. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as quiet dark eaves/high wall shadow and pale sky haze with zero heads in the top corners. Keep Dong Zhongshu's head in the left middle band (y 28-62%) and Emperor Wu's head in the right middle band (y 26-60%), with quiet tiled floor margins along the bottom edge. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All scrolls, slips, and plaques stay completely blank.
```

### 28. `public/images/comics/dongzhongshu-simaqian/panel-03.jpg` — 太學研經 / Study at the Academy
- **Filename:** `dongzhongshu-simaqian/panel-03.jpg`
- **Source Artifact:** `w4_dongzhongshu_03_1798563836613.jpg`
- **Date (HKT):** `2026-12-30 01:03 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/dong-zhongshu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, deep crimson, bronze, and muted jade. Scene: The Imperial Academy (Taixue, 124 BCE) courtyard in Chang'an. Left foreground under a timber veranda stands Dong Zhongshu (matching the reference portrait exactly: older Confucian scholar, grey beard, tall scholar cap, layered brown-and-cream robes), gesturing calmly while holding a blank tied bamboo classic. Centre and right stretch a sunlit stone courtyard framed by pine trees and Han tiled roof eaves where a circle of unnamed young Han students (varied faces, haircuts, ages, and muted slate/ochre/cream robes) sit on low woven mats studying blank unrolled bamboo slips and wooden writing tablets with brushes. Peaceful scholarly atmosphere. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as wide open pale warm morning sky and soft hazy distant rooftops with zero heads near the top edge. Place Dong Zhongshu's head in the left middle band (y 28-60%) with clear breathing room along the lower-left and lower edge. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All bamboo slips, banners, and signboards stay completely blank.
```

### 29. `public/images/comics/dongzhongshu-simaqian/panel-04.jpg` — 司馬遷繼任太史 / Sima Qian becomes historian
- **Filename:** `dongzhongshu-simaqian/panel-04.jpg`
- **Source Artifact:** `w4_dongzhongshu_04_1798563826859.jpg`
- **Date (HKT):** `2026-12-30 01:03 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/sima-qian.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, deep crimson, bronze, and muted jade. Scene: Warm lamplit imperial archive in Chang'an, distinct from the sunlit academy courtyard. Left foreground stands Sima Qian (matching the reference portrait exactly: younger historian, clean resolute face, short dark beard, simpler dark official Han cap, ink-blue robes), seated carefully beside a wooden desk organising blank bamboo-slip bundles with a brush and oil lamp. Centre and right show tall wooden archive shelves stacked densely with neatly tied blank bamboo-slip rolls and silk scrolls, illuminated by warm amber oil lamps; slightly recessed stands an unnamed elderly historian in muted grey-brown robe (representing his father, distinct older white-haired face and beard) placing a tied blank bundle into Sima Qian's care. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as quiet shadowed plaster wall and dark timber archive beams with zero heads crowding the top edge. Place Sima Qian's head in the left middle band (y 28-62%) with quiet dark wooden floor margin along the bottom edge. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Every single bamboo slip, label tag, and scroll must stay completely blank of writing.
```

### 30. `public/images/comics/dongzhongshu-simaqian/panel-05.jpg` — 《史記》成書 / Completing the Records
- **Filename:** `dongzhongshu-simaqian/panel-05.jpg`
- **Source Artifact:** `w4_dongzhongshu_05_1798563876507.jpg`
- **Date (HKT):** `2026-12-30 01:04 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/sima-qian.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, deep crimson, bronze, and muted jade. Scene: Quiet dusk-lit scholar's study upon the completion of the Records of the Grand Historian (Shiji). Left foreground stands Sima Qian (matching the reference portrait exactly: slightly older yet still intense resolute historian, short dark beard, simpler official Han cap, ink-blue robes), cradling a stack of neatly bound, completely blank bamboo-and-silk manuscript volumes with quiet solemn pride. Centre and right show a calm timber-framed study overlooking misty twilight hills and courtyard bamboo through an open wooden window, with a low writing table, inkstone, resting brush, bronze oil lamp glowing warmly, and stacked wooden chests holding blank scroll rolls. Do not include Dong Zhongshu. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as wide open pale twilight sky seen outside the open lattice window and quiet shadowed upper timber wall. Place Sima Qian's head in the left middle band (y 28-62%) with generous quiet lower margin along the bottom edge. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All manuscript covers, scrolls, and bamboo slips must be completely blank with zero readable title or writing.
```

---

## #48 `wangmang-guangwu` — 王莽改制與光武中興（公元 9–57 年） (5/5)

### 31. `public/images/comics/wangmang-guangwu/panel-01.jpg` — 外戚輔政 / Consort relatives in power
- **Filename:** `wangmang-guangwu/panel-01.jpg`
- **Source Artifact:** `w4_wangmang_01_1798563921617.jpg`
- **Date (HKT):** `2026-12-30 01:05 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/wang-mang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, deep crimson, bronze, and muted jade. Scene: Late Western Han court with consort relatives in power. Left foreground stands Wang Mang (matching the reference portrait exactly: pale controlled face, thin dark beard, ornate dark court cap, deep purple-black robes with subdued gold trim), standing calmly yet calculatingly beside the throne. Centre midground seated on a high dais is an unnamed elderly empress dowager in dignified formal slate-and-ochre court robes and hairpins (distinct older female face). Right midground seated lower on the imperial throne is a smaller unnamed child emperor in oversized dark-red Han imperial robe and small jade crown, looking uncertain as Wang Mang effectively overshadows the court. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as quiet shadowed high palace beams and pale empty wall with zero heads near the top edge. Place Wang Mang's head in the left middle band (y 28-62%), leaving quiet floor margins at lower-left and along the bottom edge. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All palace plaques and bamboo slips stay completely blank.
```

### 32. `public/images/comics/wangmang-guangwu/panel-02.jpg` — 建新改制 / Xin and the reforms
- **Filename:** `wangmang-guangwu/panel-02.jpg`
- **Source Artifact:** `w4_wangmang_02_1798563922243.jpg`
- **Date (HKT):** `2026-12-30 01:05 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/wang-mang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette with cooler slate-purple Xin court lighting (warm parchment, slate blue, cool grey, purple-black, bronze, ochre). Scene: Wang Mang founds the Xin dynasty (9 CE) and issues land and currency reforms. Left foreground stands Wang Mang (matching the reference portrait exactly: pale controlled face, thin dark beard, ornate imperial cap/crown, deep purple-black Xin imperial robes), holding a completely blank wooden edict tablet with austere ambition. Centre and right show a cooler stone courtyard terrace where varied unnamed officials (different ages, faces, and beards) receive completely blank tied bamboo tallies while inspecting trays of freshly cast completely blank round bronze coin moulds and plain uninscribed metal coin discs beside distant open agricultural field terraces seen beyond the courtyard wall. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as open cool pale overcast sky and quiet shaded eaves with zero heads near the top edge. Place Wang Mang's head in the left middle band (y 28-62%) with clear lower-left margin. Strictly NO text, NO Chinese characters, NO English letters, NO digits, NO coin inscriptions, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Coins, moulds, tallies, and edicts must stay completely blank.
```

### 33. `public/images/comics/wangmang-guangwu/panel-03.jpg` — 改革受挫與民變 / Resistance, famine, revolt
- **Filename:** `wangmang-guangwu/panel-03.jpg`
- **Source Artifact:** `w4_wangmang_03_1798563916099.jpg`
- **Date (HKT):** `2026-12-30 01:05 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/wang-mang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, dusty ochre, grey, deep purple-black, and muted crimson. Scene: Resistance, famine, and uprisings deepen the crisis leading to Xin's fall (23 CE). Left foreground stands Wang Mang (matching the reference portrait exactly: pale face, thin dark beard, ornate imperial cap, deep purple-black Xin robes), standing isolated and tense in the shadowed doorway of a dim hall, gripping a blank fallen bamboo tally strip. Centre and right open outward to a stark contrast of parched cracked farmland, withered dry crops, and distant dusty unrest where varied unnamed hungry villagers and ragged insurgent groups (varied faces, ages, holding wooden staffs and blank cloth banners) move along a dry ridge under smoky haze. Classroom-safe, zero blood, zero gore, no burning corpses. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as open muted smoky amber-grey sky and dark upper hall shadow with zero heads in the top corners. Place Wang Mang's head in the left middle band (y 28-62%) with quiet stone floor margin at lower-left. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All banners and slips stay completely blank.
```

### 34. `public/images/comics/wangmang-guangwu/panel-04.jpg` — 劉秀稱帝 / Liu Xiu takes the throne
- **Filename:** `wangmang-guangwu/panel-04.jpg`
- **Source Artifact:** `w4_wangmang_04_1798563925923.jpg`
- **Date (HKT):** `2026-12-30 01:05 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/emperor-guangwu-han.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, deep crimson, bronze, and muted jade. Scene: Liu Xiu (Emperor Guangwu of Han) takes the imperial title in 25 CE at warm golden-rose dawn, restoring the Han dynasty. Left foreground stands Liu Xiu (matching the reference portrait exactly: firmer younger open face, short dark beard, quieter Han imperial cap, dignified crimson-and-black restoration robes), unmistakably younger, warmer, and firmer than Wang Mang, stepping forward with quiet resolve onto a low stone terrace. Centre and right show a hopeful dawn army camp and timber ceremonial platform where varied unnamed Han officers and soldiers (distinct ages, faces, beards, muted armour, blank crimson banners) bow or raise spears in quiet solemn support as morning light breaks over distant hills. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as wide open soft pale dawn sky and drifting mist with zero heads or spears crowding the top edge. Place Liu Xiu's head in the left middle band (y 28-60%) with clear quiet margin along the lower-left and bottom edge. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All banners and plaques stay completely blank.
```

### 35. `public/images/comics/wangmang-guangwu/panel-05.jpg` — 定都洛陽 / Capital at Luoyang
- **Filename:** `wangmang-guangwu/panel-05.jpg`
- **Source Artifact:** `w4_wangmang_05_1798563915514.jpg`
- **Date (HKT):** `2026-12-30 01:05 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/emperor-guangwu-han.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, deep crimson, bronze, and muted jade. Scene: Emperor Guangwu of Han establishes the Eastern Han capital at Luoyang (Guangwu Restoration). Left foreground on an elevated palace terrace stands Emperor Guangwu (matching the reference portrait exactly: firmer open face, short dark beard, quieter Han imperial cap, crimson-and-black imperial robes), looking out peacefully over the eastern plain. Centre and right reveal the ordered grey-tiled palace rooftops, sturdy timber gates, broad city walls of Luoyang, winding Luo river, and fertile green-and-ochre eastern farmland stretching toward hazy hills, with a few unnamed civil officials in dark muted robes standing respectfully further along the stone balustrade (varied faces and ages). Quiet, hopeful restoration atmosphere. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as wide open serene pale morning sky and light clouds with zero heads near the top edge. Place Emperor Guangwu's head in the left middle band (y 28-60%) with quiet stone terrace margin along the bottom edge. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames, NO city labels or maps. All banners and gate plaques stay completely blank.
```

---

## #49 `zuti-northern-expedition` — 祖逖聞雞起舞與中流擊楫（東晉初年，約 313–321 年） (5/5)

### 36. `public/images/comics/zuti-northern-expedition/panel-01.jpg` — 北方大亂 / Disorder in the north
- **Filename:** `zuti-northern-expedition/panel-01.jpg`
- **Source Artifact:** `w4_zuti_01_1798563972001.jpg`
- **Date (HKT):** `2026-12-30 01:06 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zu-ti.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, ash-brown, muted crimson, and muted jade. Scene: Disorder in the north at the end of Western Jin — families crossing south over a wide misty river. Left foreground stands young-adult Zu Ti (matching the reference portrait exactly: determined weathered angular features, short dark beard/stubble, Eastern Jin cloth field cap, ash-brown traveller-commander tunic with subdued iron shoulder trim), pausing to look back firmly toward the hazy northern hills while shielding a cart wheel. Centre and right show wooden ferry boats and slow ox-carts packed with household bundles crossing a broad river jetty alongside varied unnamed refugee families (elderly grandparents, women, children, young men in plain worn muted tunics). Classroom-safe, poignant historical mood. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as wide open pale overcast sky and misty northern horizon with zero heads near the top edge. Place Zu Ti's head in the left middle band (y 28-60%) leaving quiet margin along the lower-left and bottom edge. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames, NO maps. All banners completely blank.
```

### 37. `public/images/comics/zuti-northern-expedition/panel-02.jpg` — 聞雞起舞 / Rising at cockcrow
- **Filename:** `zuti-northern-expedition/panel-02.jpg`
- **Source Artifact:** `w4_zuti_02_1798563980803.jpg`
- **Date (HKT):** `2026-12-30 01:06 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zu-ti.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, cool pre-dawn slate blue, pale amber sunrise, ash-brown, and muted jade. Scene: Rising at cockcrow (聞雞起舞) — a quiet misty pre-dawn courtyard. Left foreground stands a younger energetic Zu Ti (matching the reference portrait's eyes, brows, and jaw—slightly younger with lighter short beard, plain dark cloth headscarf/Jin cap, tied-sleeve ash-brown practice tunic), mid-stance holding a wooden/iron practice sword with focused resolve. Right midground stands an unnamed young companion (clearly distinct rounder face, clean-shaven or very light stubble, muted slate-blue tied-sleeve tunic) practising beside him with a second practice sword. Between them on a rustic wooden fence perches a crowing rooster silhouetted against soft pale dawn mist. Quiet humble courtyard wall and leafless branches behind. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as wide open soft pre-dawn slate-blue-to-pale-amber sky with zero heads crowding the top edge. Place Zu Ti's head in the left middle band (y 28-60%) with clear lower-left margin. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. No written vows or plaques.
```

### 38. `public/images/comics/zuti-northern-expedition/panel-03.jpg` — 中流擊楫 / Midstream vow
- **Filename:** `zuti-northern-expedition/panel-03.jpg`
- **Source Artifact:** `w4_zuti_03_1798563992184.jpg`
- **Date (HKT):** `2026-12-30 01:06 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zu-ti.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, ash-brown-iron, deep river teal, and muted jade. Scene: Midstream vow crossing the Yangzi River (中流擊楫). Centre foreground on the pitching bow of a wooden river transport boat stands Zu Ti (matching the reference portrait exactly: weathered determined face, short dark beard, Jin field cap, ash-brown-and-iron lamellar armour, wind-whipped cloak), raising and forcefully striking a sturdy wooden oar down against the wooden gunwale sending crisp spray droplets flying across the deck. Left and right spread the choppy slate-blue waters of the wide Yangzi River, accompanying wooden troop boats, unnamed boatmen leaning on oars, and varied unnamed Jin soldiers holding plain blank banners facing the distant hazy northern shoreline. Dramatic wind and river spray, classroom-safe, zero gore. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as wide open windy pale overcast sky and faint northern hills with zero heads or banner tips touching the top edge. Place Zu Ti's head near the centre middle band (y 26-58%) with clear lower-left and lower-right water/deck margins. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Boat hull and banners stay completely blank.
```

### 39. `public/images/comics/zuti-northern-expedition/panel-04.jpg` — 收復河南 / Recovering lands south of the river
- **Filename:** `zuti-northern-expedition/panel-04.jpg`
- **Source Artifact:** `w4_zuti_04_1798563972133.jpg`
- **Date (HKT):** `2026-12-30 01:06 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zu-ti.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, ash-brown-iron, and muted jade. Scene: Zu Ti leads Eastern Jin forces to recover lands south of the Yellow River. Left foreground entering an open weathered wooden-and-rammed-earth town gate stands Zu Ti (matching the reference portrait exactly: weathered determined face, short dark beard, Jin field cap, ash-brown-iron lamellar armour), leading disciplined unnamed Jin soldiers carrying blank cloth banners. Centre and right stretch the broad sunlit Yellow River plain with tidy ochre fields, winding river bend in the far distance, and humble mud-brick village homes where varied unnamed local villagers (elders, women, farmers with muted brown/grey robes) gather peacefully beside the gate. Hopeful yet sober atmosphere, classroom-safe, zero gore. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as wide open pale sky and flat northern horizon with zero heads crowding the top edge. Place Zu Ti's head in the left middle band (y 28-60%) leaving quiet lower-left dirt road margin. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames, NO town plaques or maps. All banners and gate signs stay completely blank.
```

### 40. `public/images/comics/zuti-northern-expedition/panel-05.jpg` — 北伐的限度 / Limits of the expedition
- **Filename:** `zuti-northern-expedition/panel-05.jpg`
- **Source Artifact:** `w4_zuti_05_1798563995693.jpg`
- **Date (HKT):** `2026-12-30 01:06 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zu-ti.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, cool autumn slate blue, ochre, ash-brown-iron, and muted jade. Scene: Limits of the northern expedition (quiet autumn dusk, NOT a funeral scene). Left foreground stands an older, slightly greyed Zu Ti (matching the reference portrait's features, aged subtly with silver streaks in his short beard and heavier lines of fatigue, Jin field cap, ash-brown-iron armour and heavy cloak), standing on a low earthen river embankment gazing quietly northward across the misty river. Centre and right reveal a modest, sparse field camp with only a few worn timber tents, sparse supply carts half-empty of grain sacks, small watchfires, and beyond the broad river the vast shadowy, uncrossed northern plains and distant mountain ranges under chilly twilight clouds. Quiet, reflective mood of endurance and constraint. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as wide open pale slate-amber twilight sky with zero heads crowding the top edge. Place Zu Ti's head in the left middle band (y 28-60%) leaving quiet grassy embankment along the bottom edge. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All banners stay completely blank.
```

---

## #50 `zuchongzhi-jiasixie` — 祖沖之圓周率與賈思勰《齊民要術》（5–6 世紀） (5/5)

### 41. `public/images/comics/zuchongzhi-jiasixie/panel-01.jpg` — 南朝的觀測 / Southern observation
- **Filename:** `zuchongzhi-jiasixie/panel-01.jpg`
- **Source Artifact:** `w4_zuchongzhi_01_1798564044980.jpg`
- **Date (HKT):** `2026-12-30 01:07 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zu-chongzhi.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of cool southern twilight indigo, slate blue, warm lantern ochre, muted jade, bronze, and parchment. Scene: Southern observation terrace under the Liu Song and Southern Qi dynasties (5th century) — Zu Chongzhi studying astronomy and the calendar. Left foreground stands Zu Chongzhi (matching the reference portrait exactly: fine scholarly southern face, neat short dark beard, Southern Dynasties scholar cap, jade-ink layered silk robes), holding a plain bronze circular armillary ring completely free of engraved markings or numerals while gazing calmly toward the starry twilight sky. Centre and right stretch a refined stone terrace overlooking misty southern hills and a tranquil dark river, with two unnamed younger assistants (distinct varied faces) holding plain uninscribed wooden sighting frames and blank rolled slips beside glowing bronze oil lamps. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as wide open starry deep-indigo twilight sky and soft haze with zero heads crowding the top edge. Place Zu Chongzhi's head in the left middle band (y 28-62%) leaving quiet stone terrace margin at lower-left. Strictly NO text, NO Chinese characters, NO English letters, NO numerals, NO digits, NO pi symbol, NO engraved ticks/numbers on instruments, NO speech bubbles, NO narration boxes, NO captions, NO watermarks, NO borders, NO panel frames.
```

### 42. `public/images/comics/zuchongzhi-jiasixie/panel-02.jpg` — 精算圓周率 / Calculating pi
- **Filename:** `zuchongzhi-jiasixie/panel-02.jpg`
- **Source Artifact:** `w4_zuchongzhi_02_1798564043930.jpg`
- **Date (HKT):** `2026-12-30 01:07 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zu-chongzhi.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, muted jade-ink, bronze, and soft lamplight amber. Scene: Quiet southern scholar's study — Zu Chongzhi calculating the ratio of a circle (pi) geometrically with counting rods. Centre foreground sits Zu Chongzhi (matching the reference portrait exactly: fine scholarly southern face, neat short beard, Southern Dynasties scholar cap, jade-ink robes), intently leaning forward over a wide low wooden table. On the table lies a large sheet of plain unruled parchment showing ONLY a cleanly drawn compass circle with an inscribed regular polygon (pure geometric lines ONLY, zero letters, zero numbers, zero symbols!), alongside neat clusters of plain unmarked wooden counting rods, a bronze compass-divider tool, and an oil lamp. Quiet bamboo lattice screens, calm shelves of plain blank scroll rolls, and southern courtyard mist visible in the left and right margins. Do not include Jia Sixie. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as quiet shadowed plaster wall and calm upper timber beams with zero heads near the top edge. Place Zu Chongzhi's head near the centre middle band (y 26-58%) with quiet study floor margins at bottom-left and bottom-right. Strictly NO text, NO Chinese characters, NO English letters, NO numerals, NO digits, NO pi symbol, NO mathematical formulae, NO speech bubbles, NO narration boxes, NO captions, NO watermarks, NO borders, NO panel frames.
```

### 43. `public/images/comics/zuchongzhi-jiasixie/panel-03.jpg` — 曆法修訂 / Calendar reform
- **Filename:** `zuchongzhi-jiasixie/panel-03.jpg`
- **Source Artifact:** `w4_zuchongzhi_03_1798564056052.jpg`
- **Date (HKT):** `2026-12-30 01:07 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zu-chongzhi.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, soft southern daylight slate blue, muted jade-ink, ochre, deep crimson trim, and bronze. Scene: Southern Dynasties court audience — Zu Chongzhi presenting his calendar reform findings. Left foreground stands Zu Chongzhi (matching the reference portrait exactly: fine scholarly face, neat short dark beard, Southern Dynasties scholar cap, jade-ink silk robes), respectfully holding forward a neatly tied bundle of completely blank bamboo calendar slips. Right midground stand two or three unnamed Southern court officials in muted plum, ochre, and grey official robes (clearly distinct ages, faces, and beards—none resembling Zu Chongzhi or Jia Sixie), examining a plain bronze sundial/gnomon silhouette and receiving the blank slips beneath open wooden eaves overlooking southern garden mist and distant soft willow trees. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as quiet shadowed upper eaves and pale hazy sky with zero heads near the top edge. Place Zu Chongzhi's head in the left middle band (y 28-62%) leaving quiet tiled floor margin along the bottom edge. Strictly NO text, NO Chinese characters, NO English letters, NO numerals, NO digits, NO calendar markings, NO speech bubbles, NO narration boxes, NO captions, NO watermarks, NO borders, NO panel frames. All slips, plaques, and instruments stay completely blank.
```

### 44. `public/images/comics/zuchongzhi-jiasixie/panel-04.jpg` — 北方農事 / Northern farming
- **Filename:** `zuchongzhi-jiasixie/panel-04.jpg`
- **Source Artifact:** `w4_zuchongzhi_04_1798564060862.jpg`
- **Date (HKT):** `2026-12-30 01:07 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/jia-sixie.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette distinct from the southern panels—warm sunlit northern ochre, dry earth tones, muted wheat-gold, olive green, weathered brown, and pale blue sky. Scene: Northern Wei / Eastern Wei countryside (6th century) — agronomist Jia Sixie studying northern farming, herding, and food processing. Do NOT include Zu Chongzhi (they never met). Left foreground stands Jia Sixie (matching the reference portrait exactly: broader practical outdoor northern face, weathered neat full beard, simple practical cloth cap, ochre-brown wool/hemp robes), holding a bundle of golden millet stalks in one hand and a completely blank wooden farm tally board in the other, conversing observantly. Centre and right stretch broad flat northern farmland with swaying millet rows, an ox-drawn wooden plough, grazing sheep and cattle, earthenware pickling/fermentation jars, and varied unnamed northern farmers and herders (men and women of distinct ages and weathered faces) working steadily across sunlit fields. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as wide open pale northern sky and distant flat horizon with zero heads crowding the top edge. Place Jia Sixie's head in the left middle band (y 28-60%) leaving quiet dirt path margin at bottom-left. Strictly NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO watermarks, NO borders, NO panel frames. Tally board completely blank.
```

### 45. `public/images/comics/zuchongzhi-jiasixie/panel-05.jpg` — 《齊民要術》 / Compiling the Qimin Yaoshu
- **Filename:** `zuchongzhi-jiasixie/panel-05.jpg`
- **Source Artifact:** `w4_zuchongzhi_05_1798564059618.jpg`
- **Date (HKT):** `2026-12-30 01:07 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/jia-sixie.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm ochre-brown, pale timber, parchment, muted olive, dry earth, and soft northern afternoon daylight. Scene: Quiet northern timber-and-earth study (6th century) — Jia Sixie compiling his agricultural treatise Qimin Yaoshu (c. 533–544). Do NOT include Zu Chongzhi. Left foreground sits Jia Sixie (matching the reference portrait exactly: broader practical outdoor face, practical dark-flecked beard, simple cloth cap, ochre-brown robes), resting his brush thoughtfully above a neatly bound stack of completely blank paper/silk manuscript booklets and blank wooden sheets completely free of writing or titles. Centre and right display a sturdy rustic table arranged with practical agricultural specimens—small woven trays of grain seeds, dried millet ears, hemp twine, small earthenware fermentation jars, pruning shears—beside a sunlit paper lattice window overlooking quiet northern courtyard soil and autumn trees. Quiet scholarly-practical atmosphere. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as quiet shadowed plaster wall and calm upper rafters with zero heads near the top edge. Place Jia Sixie's head in the left middle band (y 28-62%) leaving quiet wooden floor margin along the bottom edge. Strictly NO text, NO Chinese characters, NO English letters, NO digits, NO readable book titles, NO speech bubbles, NO narration boxes, NO captions, NO watermarks, NO borders, NO panel frames. All manuscripts, sheets, and jars completely blank.
```

---

## #51 `liyuan-fangdu` — 唐高祖建唐與房謀杜斷（617–630 年） (5/5)

### 46. `public/images/comics/liyuan-fangdu/panel-01.jpg` — 太原起兵 / Rising at Taiyuan
- **Filename:** `liyuan-fangdu/panel-01.jpg`
- **Source Artifact:** `w4_liyuan_01_1798564126880.jpg`
- **Date (HKT):** `2026-12-30 01:08 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/li-yuan.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, deep crimson, bronze, muted gold, and muted jade. Scene: Rising at Taiyuan (617 CE) — Li Yuan raises troops against the faltering Sui court. Left foreground stands Li Yuan (matching the reference portrait exactly: heavier mature face, neat grey beard, early Tang official/military cap, muted crimson-and-gold commander coat over subdued bronze-iron lamellar armour), gesturing firmly as he gathers forces. Centre and right show the sturdy grey ramparts and gate tower of Taiyuan with rows of mustering unnamed officers and soldiers (distinct varied faces, ages, beards) carrying spears, warhorses, and blank cloth banners against distant misty hills. Classroom-safe, determined atmosphere. No Tang Taizong as emperor. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as wide open pale overcast sky and faint northern mountain fog with zero heads or spear tips reaching the top edge. Place Li Yuan's head in the left middle band (y 28-60%) leaving quiet stone ground at lower-left. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All banners and gate plaques completely blank.
```

### 47. `public/images/comics/liyuan-fangdu/panel-02.jpg` — 攻取長安 / Taking Chang’an
- **Filename:** `liyuan-fangdu/panel-02.jpg`
- **Source Artifact:** `w4_liyuan_02_1798564115142.jpg`
- **Date (HKT):** `2026-12-30 01:08 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/li-yuan.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, deep crimson, bronze, and muted gold. Scene: Taking Daxing / Chang'an (617–618 CE) — Li Yuan enters the grand capital city gate. Left foreground mounted or standing firmly before the broad avenue stands Li Yuan (matching the reference portrait exactly: heavier mature face, grey beard, early Tang cap, muted crimson-gold coat over armour), looking up steadily at the towering capital walls. Centre and right stretch the colossal rammed-earth-and-timber gatehouse of Daxing (later Tang Chang'an), orderly columns of unnamed Tang troops marching peacefully through the open timber gate with blank ochre-and-crimson banners under soft golden afternoon light. Classroom-safe, zero gore, zero burning ruins. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as wide open serene pale sky and hazy clouds with zero heads near the top edge. Place Li Yuan's head in the left middle band (y 28-60%) leaving quiet avenue stone margin along the bottom edge. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Gate plaques and banners stay completely blank.
```

### 48. `public/images/comics/liyuan-fangdu/panel-03.jpg` — 建唐未統一 / A capital is not the whole realm
- **Filename:** `liyuan-fangdu/panel-03.jpg`
- **Source Artifact:** `w4_liyuan_03_1798564117968.jpg`
- **Date (HKT):** `2026-12-30 01:08 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/li-yuan.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, deep crimson, muted gold, and cool grey haze. Scene: Founding Tang at Chang'an (618 CE) — a capital is not yet the whole realm. Left foreground on an elevated quiet palace terrace stands Li Yuan, now Emperor Gaozu of Tang (matching the reference portrait exactly: heavier mature face, grey beard, early Tang imperial cap, dignified muted crimson-gold founding imperial robes), gazing soberly out toward distant frontiers. Centre and right stretch the ordered rooftops of Chang'an fading into broad misty plains where, very far on the distant horizon, thin quiet wisps of grey smoke rise from several scattered unlabelled rival army camps under moody skies, conveying that unification will take further years of war. Quiet court terrace, zero gore. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as wide open pale slate-amber sky with zero heads crowding the top edge. Place Li Yuan's head in the left middle band (y 28-60%) with quiet balustrade/stone terrace along the lower edge. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames, NO maps. All banners and plaques stay completely blank.
```

### 49. `public/images/comics/liyuan-fangdu/panel-04.jpg` — 太宗用人 / Taizong’s Zhenguan court
- **Filename:** `liyuan-fangdu/panel-04.jpg`
- **Source Artifact:** `w4_liyuan_04_1798564141789.jpg`
- **Date (HKT):** `2026-12-30 01:09 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/fang-xuanling.jpg`, `public/images/figures/tang-taizong.jpg`, `public/images/figures/du-ruhui.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, deep crimson, golden yellow, muted teal, and bronze. Scene: Emperor Taizong's Zhenguan court in Chang'an (after 626 CE) — harmonious open counsel inside a dignified Tang timber palace hall. Left foreground stands older planning chancellor Fang Xuanling (matching the first reference portrait exactly: longer scholarly face, grey beard, black Tang futou wing cap, deep crimson court robe, holding a completely blank pale ivory court tablet). Centre slightly raised on a low imperial dais stands Emperor Taizong of Tang (matching the second reference portrait exactly: dignified resolute Tang emperor, black futou cap, golden-yellow embroidered imperial dragon robe), listening attentively with open expression. Right foreground stands younger deciding chancellor Du Ruhui (matching the third reference portrait exactly: shorter sharper face, neat dark beard, black Tang futou cap, muted teal-and-crimson court robe), speaking calmly and decisively while holding a blank rolled scroll. Make all three faces, ages, beards, and robe colours unmistakably distinct; do NOT include Li Yuan. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as quiet shadowed high palace rafters and calm open sky light through upper clerestory screens with zero heads crowding the top edge. Place all three heads cleanly inside the middle band (y 26-62%), leaving quiet floor margins at lower-left, lower-centre, and lower-right. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Tablets, scrolls, and plaques completely blank.
```

### 50. `public/images/comics/liyuan-fangdu/panel-05.jpg` — 房謀杜斷 / Fang plans, Du decides
- **Filename:** `liyuan-fangdu/panel-05.jpg`
- **Source Artifact:** `w4_liyuan_05_1798564119846.jpg`
- **Date (HKT):** `2026-12-30 01:08 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/fang-xuanling.jpg`, `public/images/figures/du-ruhui.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, deep crimson, muted teal, and bronze. Scene: Quiet Tang Imperial Secretariat — Fang plans and Du decides (房謀杜斷). Left foreground beside a broad dark wooden planning table stands older chancellor Fang Xuanling (matching the first reference portrait exactly: longer face, grey beard, black Tang futou cap, crimson court robe), thoughtfully laying out several neat completely blank rolled scrolls and blank wooden planning slips free of any writing. Right foreground stands younger chancellor Du Ruhui (matching the second reference portrait exactly: shorter sharper face, neat dark beard, black Tang futou cap, muted teal-and-crimson court robe), leaning in crisply and gesturing decisively with one hand over the blank documents to mark a choice. Keep Fang Xuanling and Du Ruhui unmistakably distinct in age, face shape, beard, and robe colour. Soft daylight filters through wooden Tang lattice windows overlooking quiet courtyard pines and pale sky. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as quiet shadowed timber wall beams and pale daylight through lattice openings with zero heads near the top edge. Place both heads inside the middle band (y 26-62%) leaving quiet lower-left and lower-right floor margins. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Scrolls, slips, and plaques stay completely blank.
```

---

## #52 `jianzhen-eastward` — 鑑真六次東渡日本（753–754 年抵達） (5/5)

### 51. `public/images/comics/jianzhen-eastward/panel-01.jpg` — 日本僧人來請 / Japanese monks invite a teacher
- **Filename:** `jianzhen-eastward/panel-01.jpg`
- **Source Artifact:** `w4_jianzhen_01_1798564209925.jpg`
- **Date (HKT):** `2026-12-30 01:10 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/jianzhen.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, slate blue, ochre, saffron-rust, dark timber, bronze, and muted jade. Scene: Quiet Tang Buddhist monastery courtyard in Yangzhou — visiting Japanese monks invite Master Jianzhen to teach monastic rules in Japan. Left foreground stands Jianzhen (matching the reference portrait exactly: senior Tang monk with shaved head, travel-worn calm dignified face, warm saffron-rust kasaya monastic robe over muted grey-brown under-robe), clasping his hands calmly in attentive greeting. Right midground stand two unnamed visiting Japanese monks in distinctly different dark slate-indigo and ochre travel robes, woven straw hats tucked or carried, holding plain blank tied sutra bundles as they bow respectfully in invitation. Quiet timber hall eaves, incense burner with curling smoke, and ancient pine tree behind. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as quiet shadowed temple eaves and pale morning sky with zero heads near the top edge. Place Jianzhen's head in the left middle band (y 28-62%) leaving quiet courtyard stone margin at lower-left. Strictly NO text, NO Chinese characters, NO English letters, NO Japanese kana, NO speech bubbles, NO narration boxes, NO captions, NO watermarks, NO borders, NO panel frames. Temple plaques and scrolls completely blank.
```

### 52. `public/images/comics/jianzhen-eastward/panel-02.jpg` — 渡海受阻 / Failed crossings
- **Filename:** `jianzhen-eastward/panel-02.jpg`
- **Source Artifact:** `w4_jianzhen_02_1798564219879.jpg`
- **Date (HKT):** `2026-12-30 01:10 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/jianzhen.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of stormy slate blue, deep sea teal, warm parchment spray, saffron-rust, weathered timber, and ash-grey. Scene: Failed eastward sea crossings — storm winds turn Jianzhen's ship back. Left foreground on the wet pitching deck of a Tang wooden seagoing ship stands Jianzhen (matching the reference portrait exactly: shaved head, calm resolute face even in wind and rain, saffron-rust kasaya and heavy dark sea-cloak whipped by gusts), bracing firmly against a wooden rail with eyes steady and peaceful. Centre and right show churning storm waves, surging spray, dark rain clouds, a leaning wooden ship with reefed plain uninscribed bamboo-batten sails turning back toward a distant hazy rocky shore, and varied unnamed Tang sailors straining at ropes and oars. Classroom-safe, zero drowning, zero gore, dramatic natural weather. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as wide open brooding slate storm sky and faint rain streaks with zero heads or masts touching the top edge. Place Jianzhen's head in the left middle band (y 28-60%) leaving quiet wet deck margin at lower-left. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Sails and hull completely blank.
```

### 53. `public/images/comics/jianzhen-eastward/panel-03.jpg` — 再候順風 / Waiting for wind
- **Filename:** `jianzhen-eastward/panel-03.jpg`
- **Source Artifact:** `w4_jianzhen_03_1798564207280.jpg`
- **Date (HKT):** `2026-12-30 01:10 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/jianzhen.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, calm harbour slate blue, ochre timber, saffron-rust, and muted jade. Scene: Waiting years for favourable monsoon wind and repairing ships at a southern Tang coastal harbour. Left foreground on a weathered timber wharf stands a slightly older Jianzhen (matching the reference portrait exactly, aged slightly with deeper calm lines of patience and endurance, shaved head, saffron-rust kasaya and sea-cloak), gazing peacefully across the calmer harbour water. Centre and right show wooden seagoing ships hauled along drydock trestles, unnamed shipwrights replacing planks and caulking hulls, stacked timber beams, coils of hemp rope, water casks, and unnamed accompanying monks checking plain unmarked supply crates beside calm bay waters and distant coastal hills. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as wide open calm pale overcast sky and misty headland haze with zero heads crowding the top edge. Place Jianzhen's head in the left middle band (y 28-60%) leaving quiet timber pier margin along the bottom edge. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO watermarks, NO borders, NO panel frames. Sails, crates, and harbour markers stay completely blank.
```

### 54. `public/images/comics/jianzhen-eastward/panel-04.jpg` — 753 年抵日 / Arrival in 753
- **Filename:** `jianzhen-eastward/panel-04.jpg`
- **Source Artifact:** `w4_jianzhen_04_r1_1798564435737.jpg`
- **Date (HKT):** `2026-12-30 01:13 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/jianzhen.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of serene golden dawn parchment, clear slate blue sea, coastal pine green, saffron-rust, and warm ochre. Scene: Arrival in Japan (753 CE) — clear calm dawn after years of storms. Left foreground stepping ashore from a wooden ship's gangplank onto a sandy pebbled bay stands an older, travel-worn yet serene Jianzhen (matching the reference portrait exactly: shaved head, deeply peaceful enduring face, slightly faded saffron-rust kasaya and sea-cloak, resting one hand gently on a plain wooden walking staff or supported lightly by an unnamed attending monk). Centre and right reveal the quiet scenic coastline of Japan framed by curved dark coastal pines, gentle morning surf, the anchored Tang ship with plain blank lowered sails, and a welcoming line of varied unnamed Japanese monks and local greeters bowing politely in morning light. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as wide open clear pale golden-blue dawn sky with zero heads crowding the top edge. Place Jianzhen's head in the left middle band (y 28-60%) leaving quiet wet sand and stone shore along the bottom edge. Strictly NO text, NO Chinese characters, NO English letters, NO Japanese kana, NO speech bubbles, NO narration boxes, NO captions, NO watermarks, NO borders, NO panel frames, NO maps. All sails and banners completely blank.
```

### 55. `public/images/comics/jianzhen-eastward/panel-05.jpg` — 奈良授戒 / Ordination at Nara
- **Filename:** `jianzhen-eastward/panel-05.jpg`
- **Source Artifact:** `w4_jianzhen_05_1798564245393.jpg`
- **Date (HKT):** `2026-12-30 01:10 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/jianzhen.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted painterly historical palette of warm parchment, cedar timber, deep vermilion temple accents, muted gold, slate shadows, and saffron-rust. Scene: Ordination ceremony at Nara, Japan (754 CE) — distinct quiet timber temple hall interior. Left foreground seated serenely on a low raised wooden ordination seat stands/sits Master Jianzhen (matching the reference portrait exactly: senior shaved-headed Tang monk, serene weathered face, calm closed or softly lowered eyes of gentle dignity, saffron-rust kasaya robe), resting beside a plain bronze incense vessel and neatly tied completely blank sutra scrolls on a lacquered tray. Centre and right show kneeling rows of varied unnamed Japanese ordinand monks in subdued charcoal, grey, and muted ochre robes bowing in solemn quiet reverence beneath soaring cedar temple pillars, warm paper lantern glow, and soft afternoon sunlight through tall wooden doorway overlooking peaceful Nara courtyard pines. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as quiet shadowed high temple rafters and calm plain plaster wall with zero heads near the top edge. Place Jianzhen's head in the left middle band (y 28-60%) leaving quiet polished wood floor margin along the bottom edge. Strictly NO text, NO Chinese characters, NO English letters, NO Japanese kana, NO speech bubbles, NO narration boxes, NO captions, NO watermarks, NO borders, NO panel frames. All scrolls, plaques, and ritual tablets completely blank.
```

---

## #53 `libai-dufu-tang-poetry` — 李白與杜甫：盛唐氣象與安史詩史（701–770 年） (5/5)

### 56. `public/images/comics/libai-dufu-tang-poetry/panel-01.jpg` — 盛唐長安 / High Tang Chang’an
- **Filename:** `libai-dufu-tang-poetry/panel-01.jpg`
- **Source Artifact:** `w4_libaidufu_01_r1_1798564651334.jpg`
- **Date (HKT):** `2026-12-30 01:17 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/li-bai.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, bright warm High Tang painterly palette (warm sunlit parchment, golden ochre, slate blue, vermilion accents, pale ivory, muted jade). Scene: Flourishing High Tang Chang'an (Kaiyuan and Tianbao years) — Li Bai in the vibrant capital. Left foreground stands Li Bai (matching the reference portrait exactly: lively open spirited face, light neat dark beard, soft dark Tang scholar cap, flowing pale ivory-and-slate-blue poet robes), smiling warmly with relaxed poetic energy while holding a plain ceramic wine cup and resting one hand lightly near a completely blank rolled paper scroll tucked in his sleeve. Centre and right open onto a lively sunlit Chang'an market street framed by grand Tang tiled eaves, lanterns, willow trees, open wooden wine-shop veranda, and varied unnamed Tang city travellers, merchants, musicians, and pedestrians (distinct ages, faces, and dress). Zero poem text on any shop sign, lantern, banner, or scroll. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as wide open bright golden-blue Tang sky and soft distant pagoda haze with zero heads crowding the top edge. Place Li Bai's head in the left middle band (y 28-60%) leaving quiet stone street margin at lower-left. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO watermarks, NO borders, NO panel frames. All shop signs, banners, and lanterns completely blank.
```

### 57. `public/images/comics/libai-dufu-tang-poetry/panel-02.jpg` — 山水與行旅 / Landscape and travel
- **Filename:** `libai-dufu-tang-poetry/panel-02.jpg`
- **Source Artifact:** `w4_libaidufu_02_1798564387737.jpg`
- **Date (HKT):** `2026-12-30 01:13 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/li-bai.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, luminous High Tang ink-wash palette (warm parchment, mist blue, muted jade, pale ivory robes, ochre cliffs, bronze accents). Scene: Li Bai travelling freely amid soaring mountains and a winding river. Left foreground standing near the prow rail of a quiet wooden riverboat or rocky overlook stands Li Bai (matching the reference portrait exactly: lively open spirited face, light beard, soft scholar cap, flowing wind-lifted pale ivory-and-slate robes), looking out with bright wonder and poetic imagination, holding a completely blank unrolled scroll lightly in one hand. Centre and right sweep across dramatic misty karst peaks, waterfalls, drifting ink-wash clouds, a broad jade-blue river winding through gorges, and a small unnamed boatman guiding a distant skiff. Bright open expansive mood, unmistakably distinct from Du Fu's darker wartime scenes. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as wide open pale sunlit sky and drifting mountain clouds with zero heads near the top edge. Place Li Bai's head in the left middle band (y 28-60%) leaving quiet rock/deck margin at lower-left. Strictly NO text, NO Chinese characters, NO English letters, NO poem calligraphy, NO speech bubbles, NO narration boxes, NO captions, NO watermarks, NO borders, NO panel frames. Scrolls completely blank.
```

### 58. `public/images/comics/libai-dufu-tang-poetry/panel-03.jpg` — 安史兵起 / Rebellion begins
- **Filename:** `libai-dufu-tang-poetry/panel-03.jpg`
- **Source Artifact:** `w4_libaidufu_03_1798564429978.jpg`
- **Date (HKT):** `2026-12-30 01:13 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/du-fu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted darker wartime palette distinct from Li Bai's bright scenes (ash-brown, slate grey, overcast ochre, smoky amber, muted parchment). Scene: Outbreak of the An Lushan Rebellion (755 CE) — Du Fu watching smoke and fleeing travellers on a northern road. Left foreground stands Du Fu (matching the reference portrait exactly: thinner careworn gaunt face, greyer sparse beard, worn simple dark cloth cap, patched ash-brown scholar robes), standing gravely with deeply worried compassionate eyes looking across the road. Centre and right stretch a dusty wartime dirt road where varied unnamed refugee families (elderly, women, children pushing wheelbarrows and carrying bundled cloth sacks—none resembling Du Fu or Li Bai) travel southward under drifting grey-amber smoke plumes rising from distant hills. Classroom-safe, zero blood, zero gore, zero burning corpses. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as wide open moody overcast smoky grey-ochre sky with zero heads crowding the top edge. Place Du Fu's head in the left middle band (y 28-60%) leaving quiet dusty roadside margin at lower-left. Strictly NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO watermarks, NO borders, NO panel frames. All banners and bundles completely blank.
```

### 59. `public/images/comics/libai-dufu-tang-poetry/panel-04.jpg` — 長安家書 / A letter from home
- **Filename:** `libai-dufu-tang-poetry/panel-04.jpg`
- **Source Artifact:** `w4_libaidufu_04_1798564389235.jpg`
- **Date (HKT):** `2026-12-30 01:13 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/du-fu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, subdued muted autumn twilight palette (ash-brown, slate grey, dusty ochre, faded parchment, soft amber dusk). Scene: Wartime Chang'an lane — Du Fu treasuring a blank folded letter from home (evoking the sentiment without any text). Left foreground stands Du Fu (matching the reference portrait exactly: thinner careworn face, greyer beard, worn dark cloth cap, muted ash-brown robes), holding a folded, completely blank cream paper letter gently with both hands, eyes glistening with quiet longing and relief as he stands beside a weathered timber courtyard doorway. Centre and right reveal a quiet, slightly empty wartime Chang'an back lane with closed shutters, drifting autumn leaves, grey tiled walls, and a lone unnamed weary courier/messenger in faded travel cloak leading a horse further down the shadowed lane. Zero writing on the letter, door plaques, or paper! Composition & safe zones: keep the top strip (top 18-20%) and upper corners as quiet pale dusk sky above tiled lane eaves with zero heads near the top edge. Place Du Fu's head in the left middle band (y 28-60%) leaving quiet stone lane margin at lower-left. Strictly NO text, NO Chinese characters, NO English letters, NO poem text, NO speech bubbles, NO narration boxes, NO captions, NO watermarks, NO borders, NO panel frames. The letter must stay completely blank.
```

### 60. `public/images/comics/libai-dufu-tang-poetry/panel-05.jpg` — 詩仙與詩聖 / Two poets, two ages
- **Filename:** `libai-dufu-tang-poetry/panel-05.jpg`
- **Source Artifact:** `w4_libaidufu_05_1798564404261.jpg`
- **Date (HKT):** `2026-12-30 01:13 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/li-bai.jpg`, `public/images/figures/du-fu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration in 4:3 landscape format: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, harmonious atmospheric transition palette blending bright warm sunlit High Tang gold-and-azure on the left into quieter careworn amber-slate wartime dusk on the right seamlessly in one continuous painted vista with NO hard dividing line and NO border frame. Scene: Two poets, two ages — Li Bai and Du Fu contrasted visually (not depicted as meeting inside a room, rather framed in a poetic atmospheric dual vista). Left foreground stands Li Bai (matching the first reference portrait exactly: lively open spirited face, light dark beard, soft dark scholar cap, flowing pale ivory-and-slate-blue robes) bathed in brighter High Tang golden sky over misty mountains and blooming courtyard willows, holding a completely blank scroll lightly. Right foreground stands Du Fu (matching the second reference portrait exactly: thinner careworn gaunt face, greyer beard, worn dark cap, muted ash-brown robes) against a quieter slate-blue-and-dusk-amber sky overlooking calm tiled rooftops and thin fading evening smoke, holding a blank folded paper gently. Keep both faces, ages, expressions, and robe colours unmistakably distinct. Composition & safe zones: keep the top strip (top 18-20%) and upper corners as open sky smoothly transitioning from bright dawn gold-blue on left to muted twilight slate on right, zero heads near the top edge. Place Li Bai's head in left middle band (y 28-60%) and Du Fu's head in right middle band (y 28-60%), with quiet foreground margins along the bottom edge. Strictly NO text, NO Chinese characters, NO English letters, NO poem text, NO speech bubbles, NO narration boxes, NO captions, NO watermarks, NO borders, NO panel frames, NO dividing line between halves.
```
