# S1 Qin–Han Comic Gaps — Panel Prompt Log

- **Handoff:** [`s1-qin-han-gaps-handoff.md`](../s1-qin-han-gaps-handoff.md) (10 strips × 5 panels = 50 panels)
- **Date (HKT):** `2026-12-30` (UTC+8)
- **Output Path:** `public/images/comics/<strip-id>/panel-01.jpg` … `panel-05.jpg` (`1152×864` px, 4:3 baseline RGB JPEG, quality `90`)
- **Generator / Model:** Antigravity `generate_image` (`AspectRatio: "4:3"`, with canonical `public/images/figures/<id>.jpg` reference portraits passed via `ImagePaths` where noted)
- **Post-Processing:** Python Pillow — centered 4:3 crop, resized with `Image.Resampling.LANCZOS` to `1152×864`, converted to `RGB`, saved as baseline JPEG (`quality=90, optimize=True, progressive=False`).

---

## fenshu-kengru — 焚書坑儒（公元前 213–前 212 年） / Book Burning and Scholar Executions (213–212 BCE)

### 1. `public/images/comics/fenshu-kengru/panel-01.jpg` (`court-debate-feudal`)
- **Filename:** `fenshu-kengru/panel-01.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/qin-shi-huang.jpg`, `public/images/figures/li-si.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Xianyang audience hall. Left: Qin Shi Huang matching the canonical portrait, tall beaded crown, black-and-crimson robe, seated high. Right: Li Si matching the canonical portrait, holding blank bamboo slips. Varied unnamed courtiers. Open top haze. Match canonical portraits: public/images/figures/qin-shi-huang.jpg, public/images/figures/li-si.jpg.
```

### 2. `public/images/comics/fenshu-kengru/panel-02.jpg` (`li-si-proposes`)
- **Filename:** `fenshu-kengru/panel-02.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/li-si.jpg`, `public/images/figures/qin-shi-huang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Closer court view. Li Si bows slightly with a blank memorial slip. Qin Shi Huang listens, faces matching canonical portraits. Empty upper wall. Match canonical portraits: public/images/figures/li-si.jpg, public/images/figures/qin-shi-huang.jpg.
```

### 3. `public/images/comics/fenshu-kengru/panel-03.jpg` (`exempt-practical-books`)
- **Filename:** `fenshu-kengru/panel-03.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Courtyard of blank bamboo bundles. Unnamed clerks with varied faces sort two piles. Distant thin smoke from a stone brazier, no people harmed. Open sky at top.
```

### 4. `public/images/comics/fenshu-kengru/panel-04.jpg` (`xianyang-212`)
- **Filename:** `fenshu-kengru/panel-04.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** None
- **Note:** Regenerated (`r1`) with explicit full-bleed top sky wording because the initial output drew a hard horizontal border line across the top band.
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Full-bleed edge-to-edge artwork with NO horizontal dividing line, NO empty margin strip, NO top header bar. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Continuous overcast grey sky and distant palace eaves filling the top 20 percent seamlessly. Leave upper-left and upper-right corners uncluttered. Keep human figures in the lower two-thirds. Classroom-safe, no gore. Overcast palace corridor. Unnamed scholars with varied beards walk away into the misty courtyard. Guards stand still. A plain blank scroll lies on the stone steps. No pits, no blood, no execution.
```

### 5. `public/images/comics/fenshu-kengru/panel-05.jpg` (`later-pairing`)
- **Filename:** `fenshu-kengru/panel-05.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/qin-shi-huang.jpg`, `public/images/figures/li-si.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Quiet hall after the policy. Li Si and Qin Shi Huang matching portraits, blank slips on a table, open upper wall. Match canonical portraits: public/images/figures/qin-shi-huang.jpg, public/images/figures/li-si.jpg.
```


## shaqiu-plot-huhai — 沙丘之變與胡亥繼位（公元前 210 年） / The Shaqiu Plot and Huhai’s Accession (210 BCE)

### 6. `public/images/comics/shaqiu-plot-huhai/panel-01.jpg` (`tour-illness`)
- **Filename:** `shaqiu-plot-huhai/panel-01.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/qin-shi-huang.jpg`, `public/images/figures/zhao-gao.jpg`, `public/images/figures/li-si.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Eastern tour dusk. Qin Shi Huang matching portrait inside a pavilion. Zhao Gao clean-shaven and Li Si bearded confer outside. Open sky. Match canonical portraits: public/images/figures/qin-shi-huang.jpg, public/images/figures/zhao-gao.jpg, public/images/figures/li-si.jpg.
```

### 7. `public/images/comics/shaqiu-plot-huhai/panel-02.jpg` (`death-concealed`)
- **Filename:** `shaqiu-plot-huhai/panel-02.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zhao-gao.jpg`, `public/images/figures/li-si.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Shaqiu twilight. Closed pavilion curtains, no corpse. Zhao Gao and Li Si whispering, portraits matching. Open mist at top. Match canonical portraits: public/images/figures/zhao-gao.jpg, public/images/figures/li-si.jpg.
```

### 8. `public/images/comics/shaqiu-plot-huhai/panel-03.jpg` (`huhai-persuaded`)
- **Filename:** `shaqiu-plot-huhai/panel-03.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/qin-er-shi.jpg`, `public/images/figures/zhao-gao.jpg`, `public/images/figures/li-si.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Night pavilion. Young Huhai matching portrait between clean-shaven Zhao Gao and bearded Li Si. Faces unmistakably different. Open upper shadow. Match canonical portraits: public/images/figures/qin-er-shi.jpg, public/images/figures/zhao-gao.jpg, public/images/figures/li-si.jpg.
```

### 9. `public/images/comics/shaqiu-plot-huhai/panel-04.jpg` (`huhai-succeeds`)
- **Filename:** `shaqiu-plot-huhai/panel-04.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/qin-er-shi.jpg`, `public/images/figures/zhao-gao.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Xianyang hall. Young Huhai crowned, Zhao Gao behind. No First Emperor. Open upper wall. Match canonical portraits: public/images/figures/qin-er-shi.jpg, public/images/figures/zhao-gao.jpg.
```

### 10. `public/images/comics/shaqiu-plot-huhai/panel-05.jpg` (`works-continue`)
- **Filename:** `shaqiu-plot-huhai/panel-05.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/qin-er-shi.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Vast unfinished Qin terraces. Varied labourers. Young Huhai matching portrait watching from a platform. Dusty sky left clear at top. Match canonical portraits: public/images/figures/qin-er-shi.jpg.
```


## julu-battle-xiangyu — 巨鹿之戰：破釜沉舟（公元前 207 年） / Battle of Julu: Breaking the Cauldrons (207 BCE)

### 11. `public/images/comics/julu-battle-xiangyu/panel-01.jpg` (`qin-siege-zhao`)
- **Filename:** `julu-battle-xiangyu/panel-01.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Julu plain. Allied soldiers of varied faces behind a rampart; Qin siege camps opposite. Dusty sky. No gore.
```

### 12. `public/images/comics/julu-battle-xiangyu/panel-02.jpg` (`xiang-takes-command`)
- **Filename:** `julu-battle-xiangyu/panel-02.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/xiang-yu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Riverbank dawn. Xiang Yu matching canonical portrait, red headband, armour. Varied Chu soldiers. Open sky. Match canonical portraits: public/images/figures/xiang-yu.jpg.
```

### 13. `public/images/comics/julu-battle-xiangyu/panel-03.jpg` (`break-cauldrons`)
- **Filename:** `julu-battle-xiangyu/panel-03.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/xiang-yu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. River crossing aftermath. Smashed clay pots, sinking wooden boats, Xiang Yu matching portrait. No gore. Open sky. Match canonical portraits: public/images/figures/xiang-yu.jpg.
```

### 14. `public/images/comics/julu-battle-xiangyu/panel-04.jpg` (`julu-clash`)
- **Filename:** `julu-battle-xiangyu/panel-04.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/xiang-yu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Julu battlefield dust. Xiang Yu matching portrait directing. Soldiers distinct. Blank banners. No blood. Match canonical portraits: public/images/figures/xiang-yu.jpg.
```

### 15. `public/images/comics/julu-battle-xiangyu/panel-05.jpg` (`rebel-leadership`)
- **Filename:** `julu-battle-xiangyu/panel-05.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/xiang-yu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. After battle dusk. Xiang Yu matching portrait on a rise. Allied commanders of varied ages below. Blank banners. Open sky. Match canonical portraits: public/images/figures/xiang-yu.jpg.
```


## qin-fall-xianyang — 劉邦入咸陽與秦朝滅亡（公元前 207 年） / Liu Bang Enters Xianyang and Qin Falls (207 BCE)

### 16. `public/images/comics/qin-fall-xianyang/panel-01.jpg` (`revolts-spread`)
- **Filename:** `qin-fall-xianyang/panel-01.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Late Qin roads. Varied rebel bands. Distant pass. Blank banners. Open sky.
```

### 17. `public/images/comics/qin-fall-xianyang/panel-02.jpg` (`liu-enters-pass`)
- **Filename:** `qin-fall-xianyang/panel-02.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/liu-bang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Guanzhong pass. Liu Bang matching canonical portrait leading troops. Varied soldiers. Open sky. Match canonical portraits: public/images/figures/liu-bang.jpg.
```

### 18. `public/images/comics/qin-fall-xianyang/panel-03.jpg` (`ziying-surrenders`)
- **Filename:** `qin-fall-xianyang/panel-03.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/ziying.jpg`, `public/images/figures/liu-bang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Xianyang gate. Ziying matching new portrait offering a blank seal. Liu Bang matching portrait receiving it. No gore. Open sky. Match canonical portraits: public/images/figures/ziying.jpg, public/images/figures/liu-bang.jpg.
```

### 19. `public/images/comics/qin-fall-xianyang/panel-04.jpg` (`qin-ends`)
- **Filename:** `qin-fall-xianyang/panel-04.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Xianyang after surrender. Low blank banners, varied townspeople, quiet palace. Open sky. No gore.
```

### 20. `public/images/comics/qin-fall-xianyang/panel-05.jpg` (`chu-han-begins`)
- **Filename:** `qin-fall-xianyang/panel-05.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/liu-bang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Guanzhong after Qin. Liu Bang matching portrait regrouping. Distant Chu troops. Blank banners. Open sky. Match canonical portraits: public/images/figures/liu-bang.jpg.
```


## han-chaju-xiaolian — 漢武帝推行察舉孝廉（公元前 134 年） / Emperor Wu Expands Xiaolian Recommendations (134 BCE)

### 21. `public/images/comics/han-chaju-xiaolian/panel-01.jpg` (`need-officials`)
- **Filename:** `han-chaju-xiaolian/panel-01.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/emperor-wu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Chang'an hall. Emperor Wu matching portrait. Blank slips. Open upper wall. Match canonical portraits: public/images/figures/emperor-wu.jpg.
```

### 22. `public/images/comics/han-chaju-xiaolian/panel-02.jpg` (`order-recommend`)
- **Filename:** `han-chaju-xiaolian/panel-02.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/emperor-wu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Court steps. Emperor Wu matching portrait holding a blank edict. Varied clerks. Open sky. Match canonical portraits: public/images/figures/emperor-wu.jpg.
```

### 23. `public/images/comics/han-chaju-xiaolian/panel-03.jpg` (`local-inquiry`)
- **Filename:** `han-chaju-xiaolian/panel-03.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Han village courtyard. Varied clerks, elders and a young candidate. Blank register. Open sky.
```

### 24. `public/images/comics/han-chaju-xiaolian/panel-04.jpg` (`two-routes`)
- **Filename:** `han-chaju-xiaolian/panel-04.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Split Chang'an scene. Academy courtyard and departing recommended scholar. Blank slips. Open sky.
```

### 25. `public/images/comics/han-chaju-xiaolian/panel-05.jpg` (`clan-limit`)
- **Filename:** `han-chaju-xiaolian/panel-05.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Commandery gate. Distinct clan youth inside and poorer scholar outside. Clerk between them. Open sky.
```


## han-tui-en-ling — 主父偃獻策與推恩令（公元前 127 年） / Zhufu Yan and the Decree of Extended Grace (127 BCE)

### 26. `public/images/comics/han-tui-en-ling/panel-01.jpg` (`kingdoms-still-large`)
- **Filename:** `han-tui-en-ling/panel-01.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/emperor-wu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Chang'an hall. Blank map with large unmarked regions. Emperor Wu matching portrait. Open wall. Match canonical portraits: public/images/figures/emperor-wu.jpg.
```

### 27. `public/images/comics/han-tui-en-ling/panel-02.jpg` (`zhufu-proposes`)
- **Filename:** `han-tui-en-ling/panel-02.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zhufu-yan.jpg`, `public/images/figures/emperor-wu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Court audience. Zhufu Yan matching new portrait with blank slips. Emperor Wu matching portrait. Faces distinct. Open wall. Match canonical portraits: public/images/figures/zhufu-yan.jpg, public/images/figures/emperor-wu.jpg.
```

### 28. `public/images/comics/han-tui-en-ling/panel-03.jpg` (`decree-adopted`)
- **Filename:** `han-tui-en-ling/panel-03.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/emperor-wu.jpg`, `public/images/figures/zhufu-yan.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Decree scene. Emperor Wu and Zhufu Yan matching portraits. Blank edict. Open wall. Match canonical portraits: public/images/figures/emperor-wu.jpg, public/images/figures/zhufu-yan.jpg.
```

### 29. `public/images/comics/han-tui-en-ling/panel-04.jpg` (`younger-sons-gain`)
- **Filename:** `han-tui-en-ling/panel-04.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Kingdom courtyard. Varied princes with blank tallies. Open sky.
```

### 30. `public/images/comics/han-tui-en-ling/panel-05.jpg` (`kingdoms-shrink`)
- **Filename:** `han-tui-en-ling/panel-05.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Later generation landscape. Smaller unmarked domains, envoy on the road. Open sky.
```


## han-nanyue-panyu — 漢平南越與番禺歸漢（公元前 111 年） / Han Conquest of Nanyue and the Fall of Panyu (111 BCE)

### 31. `public/images/comics/han-nanyue-panyu/panel-01.jpg` (`nanyue-split`)
- **Filename:** `han-nanyue-panyu/panel-01.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Panyu palace. Unnamed Nanyue courtiers of varied ages arguing. No Zhao Tuo. Open wall.
```

### 32. `public/images/comics/han-nanyue-panyu/panel-02.jpg` (`han-southward`)
- **Filename:** `han-nanyue-panyu/panel-02.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/emperor-wu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Chang'an order above, Lingnan river boats below. Emperor Wu matching portrait. Varied soldiers. Open sky. Match canonical portraits: public/images/figures/emperor-wu.jpg.
```

### 33. `public/images/comics/han-nanyue-panyu/panel-03.jpg` (`panyu-taken`)
- **Filename:** `han-nanyue-panyu/panel-03.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Panyu gate. Han soldiers enter; Nanyue defenders lower weapons. No blood. Open sky.
```

### 34. `public/images/comics/han-nanyue-panyu/panel-04.jpg` (`lingnan-commanderies`)
- **Filename:** `han-nanyue-panyu/panel-04.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Panyu after conquest. Han office, blank registers, varied local people. Open sky.
```

### 35. `public/images/comics/han-nanyue-panyu/panel-05.jpg` (`hong-kong-nanhai`)
- **Filename:** `han-nanyue-panyu/panel-05.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Ancient Nanhai coast, islands, fishing boats, distant Han office. No modern Hong Kong skyline. No writing. Open sky.
```


## western-regions-protectorate — 鄭吉與西域都護府設立（公元前 60 年） / Zheng Ji and the Protectorate of the Western Regions (60 BCE)

### 36. `public/images/comics/western-regions-protectorate/panel-01.jpg` (`oasis-traffic`)
- **Filename:** `western-regions-protectorate/panel-01.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Tarim oasis road. Varied envoys and traders with camels. No writing on packs. Open sky.
```

### 37. `public/images/comics/western-regions-protectorate/panel-02.jpg` (`need-coordination`)
- **Filename:** `western-regions-protectorate/panel-02.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Oasis gate. Distinct envoy and guards. Blank gate plaque. Open sky.
```

### 38. `public/images/comics/western-regions-protectorate/panel-03.jpg` (`protectorate-founded`)
- **Filename:** `western-regions-protectorate/panel-03.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/emperor-xuan-han.jpg`, `public/images/figures/zheng-ji.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Chang'an hall. Emperor Xuan and Zheng Ji matching new portraits, clearly distinct. Blank appointment tablet. Open wall. No Emperor Wu. Match canonical portraits: public/images/figures/emperor-xuan-han.jpg, public/images/figures/zheng-ji.jpg.
```

### 39. `public/images/comics/western-regions-protectorate/panel-04.jpg` (`zheng-coordinates`)
- **Filename:** `western-regions-protectorate/panel-04.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zheng-ji.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Western camp. Zheng Ji matching portrait. Distinct oasis envoys. Blank banners. Open sky. Match canonical portraits: public/images/figures/zheng-ji.jpg.
```

### 40. `public/images/comics/western-regions-protectorate/panel-05.jpg` (`routes-protected`)
- **Filename:** `western-regions-protectorate/panel-05.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zheng-ji.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Oasis beacon and caravan. Zheng Ji matching portrait in distant camp. Open sky. Match canonical portraits: public/images/figures/zheng-ji.jpg.
```


## han-huandi-liangji — 漢桓帝聯宦官誅梁冀（公元 159 年） / Emperor Huan and the Eunuchs Remove Liang Ji (159 CE)

### 41. `public/images/comics/han-huandi-liangji/panel-01.jpg` (`liang-dominates`)
- **Filename:** `han-huandi-liangji/panel-01.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/liang-ji.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Luoyang hall. Liang Ji matching new portrait. Varied officials. Open wall. Match canonical portraits: public/images/figures/liang-ji.jpg.
```

### 42. `public/images/comics/han-huandi-liangji/panel-02.jpg` (`huan-constrained`)
- **Filename:** `han-huandi-liangji/panel-02.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/emperor-huan-han.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Inner Luoyang hall. Emperor Huan matching portrait. Distant guards. Open shadow at top. Match canonical portraits: public/images/figures/emperor-huan-han.jpg.
```

### 43. `public/images/comics/han-huandi-liangji/panel-03.jpg` (`secret-eunuchs`)
- **Filename:** `han-huandi-liangji/panel-03.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/emperor-huan-han.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Palace corridor night. Emperor Huan matching portrait. Distinct unnamed eunuchs. Open shadow. Match canonical portraits: public/images/figures/emperor-huan-han.jpg.
```

### 44. `public/images/comics/han-huandi-liangji/panel-04.jpg` (`liang-removed`)
- **Filename:** `han-huandi-liangji/panel-04.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/liang-ji.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Liang residence gate. Troops surround. Liang Ji matching portrait isolated. No suicide, no blood. Open sky. Match canonical portraits: public/images/figures/liang-ji.jpg.
```

### 45. `public/images/comics/han-huandi-liangji/panel-05.jpg` (`eunuchs-rise`)
- **Filename:** `han-huandi-liangji/panel-05.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/emperor-huan-han.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Luoyang hall after 159. Emperor Huan matching portrait. Distinct eunuchs. Open wall. Match canonical portraits: public/images/figures/emperor-huan-han.jpg.
```


## eastern-han-danggu — 東漢黨錮之禍（公元 166 年） / Eastern Han Partisan Prohibitions (166 CE)

### 46. `public/images/comics/eastern-han-danggu/panel-01.jpg` (`scholars-criticise`)
- **Filename:** `eastern-han-danggu/panel-01.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/li-ying.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Luoyang academy. Li Ying matching new portrait among distinct students. Blank slips. Open sky. Match canonical portraits: public/images/figures/li-ying.jpg.
```

### 47. `public/images/comics/eastern-han-danggu/panel-02.jpg` (`accused-faction`)
- **Filename:** `eastern-han-danggu/panel-02.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/emperor-huan-han.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Luoyang hall. Emperor Huan matching portrait. Distinct eunuchs. Open wall. Match canonical portraits: public/images/figures/emperor-huan-han.jpg.
```

### 48. `public/images/comics/eastern-han-danggu/panel-03.jpg` (`li-ying-arrested`)
- **Filename:** `eastern-han-danggu/panel-03.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/li-ying.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Academy gate. Li Ying matching portrait led by officers. Distinct students. No torture. Open sky. Match canonical portraits: public/images/figures/li-ying.jpg.
```

### 49. `public/images/comics/eastern-han-danggu/panel-04.jpg` (`barred-after-release`)
- **Filename:** `eastern-han-danggu/panel-04.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/li-ying.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Luoyang street. Li Ying matching portrait between prison and closed office. Open sky. Match canonical portraits: public/images/figures/li-ying.jpg.
```

### 50. `public/images/comics/eastern-han-danggu/panel-05.jpg` (`rift-widens`)
- **Filename:** `eastern-han-danggu/panel-05.jpg`
- **Date (HKT):** `2026-12-30`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/li-ying.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua 港漫 historical comic illustration, bold crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette of warm parchment, slate blue, ochre, deep crimson, bronze and muted jade. 1152x864, 4:3, RGB baseline JPEG. Completely text-free: no Chinese characters, no English letters, no speech bubbles, no narration boxes, no captions, no sound-effect lettering, no watermarks, no borders or panel frames. Maps, slips, banners, seals, coins, plaques and signs stay blank of writing. Leave the top 16 percent as open sky, haze or empty wall for narration. Leave upper-left and upper-right corners clear for speech bubbles. Keep named heads in the middle band and quiet lower-left and lower-right margins for nameplates. Classroom-safe, no gore. Split courtyard. Distinct eunuchs and students. Li Ying matching portrait among students. Open sky. Match canonical portraits: public/images/figures/li-ying.jpg.
```

