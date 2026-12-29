# S1 Wave 2 Historical Figure Portraits — Prompt Log

- **Spec:** [`s1-wave2-portraits-spec.md`](./s1-wave2-portraits-spec.md) (Batches 1–4, 30 portraits)
- **Date (HKT):** `2026-12-29` (UTC+8)
- **Output Path:** `public/images/figures/<id>.jpg` (`480×600` px, 4:5 vertical baseline RGB JPEG, quality `90`)
- **Generator / Model:** Antigravity `generate_image` (`AspectRatio: "3:4"`, text-to-image, no reference images for 29/30 portraits; `#29 princess-pingyang.jpg` used a 2-step `AspectRatio: "4:3"` ink-wash landscape anchor + image-conditioned foreground figure pass)
- **Style Reference:** Matched to [`s1-prompts-log.md`](./s1-prompts-log.md) (PR #12 unified Hong Kong manhua `港漫` ink-wash style) and [`s1-existing-14-prompts-log.md`](./s1-existing-14-prompts-log.md)
- **Post-Processing:** Python Pillow `13.0.0` — `ImageOps.fit(img.convert("RGB"), (480, 600), method=Image.Resampling.LANCZOS, centering=(0.5, cy))` (for `#29`, explicit `4:5` crop box `(264, 264, 744, 864)` resized via `LANCZOS` to `(480, 600)`), saved as baseline JPEG (`quality=90, optimize=True, progressive=False`).

---

## Batch 1: 史前至夏商周 (Prehistoric, Xia, Shang & Zhou) — 9 Portraits

### 1. `public/images/figures/pan-geng.jpg` — 盤庚 / Pan Geng
- **Filename:** `pan-geng.jpg`
- **Date (HKT):** `2026-12-29 00:19 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.25)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Mature Shang dynasty king Pan Geng (40s to 50s), long oval face, calm persuasive wise eyes, short dark trimmed beard with a few grey strands, wearing a tall archaic Shang ceremonial headdress simpler than King Wu Ding's ornate crown, dressed in muted ochre and deep charcoal-ink ceremonial cross-collar robes, facing slightly right. Atmospheric misty ancient river bank with a distant low rammed-earth walled settlement behind him (NO oracle bones, NO firelight ritual vessels). Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headdress so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols or writing on robes/headdress, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 2. `public/images/figures/king-you-zhou.jpg` — 周幽王 / King You of Zhou
- **Filename:** `king-you-zhou.jpg`
- **Date (HKT):** `2026-12-29 00:19 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Late Western Zhou king You (30s to 40s), proud tense expression, narrow restless eyes, thin impatient mouth, neat dark moustache (no full beard), wearing a tall formal Zhou flat-topped mian crown with hanging jade beads, dressed in deep crimson and black royal cross-collar robes, facing slightly left. Shadowed night palace terrace haze with a distant dark unlit beacon tower hill behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the crown so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols or writing on robes/crown, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 3. `public/images/figures/king-ping-zhou.jpg` — 周平王 / King Ping of Zhou
- **Filename:** `king-ping-zhou.jpg`
- **Date (HKT):** `2026-12-29 00:19 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Younger Eastern Zhou king Ping (late 20s to early 30s), clean-shaven or with a very light faint moustache, weary yet composed resolute eyes, wearing a simpler modest travel-worn Zhou royal cap (no heavy jade-bead mian crown), dressed in muted jade-green and warm cream royal robes with a dusty weathered travelling cloak draped over his shoulders, facing slightly right. Pale misty dawn over the Luoyi river valley and soft hills behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols or writing on robes/cloak, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 4. `public/images/figures/goujian.jpg` — 勾踐 / Goujian
- **Filename:** `goujian.jpg`
- **Date (HKT):** `2026-12-29 00:19 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Lean Spring and Autumn Yue king Goujian (30s to 40s), weathered southern features, intense restrained determined eyes, angular cheek, short neat dark beard, wearing a practical archaic Yue bronze-and-leather warrior cap (not a Central Plains mian crown), dressed in dark muted teal and ochre cross-collar Yue robes with worn practical texture, facing slightly left. Misty lower Yangtze river and windblown marsh reeds behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols or writing on robes/cap, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 5. `public/images/figures/fuchai.jpg` — 吳王夫差 / King Fuchai of Wu
- **Filename:** `fuchai.jpg`
- **Date (HKT):** `2026-12-29 00:20 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Proud Spring and Autumn Wu king Fuchai (30s), broader handsome aristocratic face, confident slightly careless gaze, well-groomed full dark beard and moustache, wearing an ornate Wu royal cap with trailing pale silk ribbons, dressed in rich deep indigo and muted gold Wu brocade cross-collar robes, facing slightly right. Warm dusky misty lake horizon and distant palace eaves behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the royal cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols or writing on robes/cap, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 6. `public/images/figures/confucius.jpg` — 孔子 / Confucius
- **Filename:** `confucius.jpg`
- **Date (HKT):** `2026-12-29 00:21 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.35)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Older Spring and Autumn sage and teacher Confucius (60s), dignified high forehead, calm grave benevolent eyes, gentle lined face, long flowing grey-white beard and moustache, wearing a simple dark scholar cap. Dressed in muted brown and cream layered travelling cross-collar robes, holding a tied bundle of plain blank bamboo slips against his chest (zero writing or characters), facing slightly left. Soft ancient Lu roadside pines and modest timber hall wash behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the scholar cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO writing on bamboo slips or robes, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 7. `public/images/figures/mencius.jpg` — 孟子 / Mencius
- **Filename:** `mencius.jpg`
- **Date (HKT):** `2026-12-29 00:21 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Warring States Confucian scholar Mencius (50s), rounder earnest upright face, resolute persuasive eyes, shorter neat grey-streaked beard and moustache (distinct from older Confucius's long white beard), wearing a tall pale-slate scholar cap. Dressed in crisp slate-blue travelling cross-collar scholar robes, facing slightly right. Soft misty Warring States court-gate and dusty roadside audience haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the tall cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols or writing on robes/cap, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 8. `public/images/figures/mozi.jpg` — 墨子 / Mozi
- **Filename:** `mozi.jpg`
- **Date (HKT):** `2026-12-29 00:22 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.32)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Austere Warring States Mohist founder Mozi (40s to 50s), lean sun-browned practical craftsman face, intense steady eyes, short practical dark beard and moustache, wearing a plain tied rough cloth head-wrap (NO scholar cap, NO silk robes). Dressed in coarse dark-brown and undyed hemp work robes, holding a plain unmarked wooden measuring rod upright against his chest, facing slightly left. Dusky ancient timber workshop and distant defensive stone city-wall haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his head-wrap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO numbers or writing on the wooden rod or robes, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 9. `public/images/figures/li-bing.jpg` — 李冰 / Li Bing
- **Filename:** `li-bing.jpg`
- **Date (HKT):** `2026-12-29 00:21 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.32)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Qin governor of Shu and hydraulic builder Li Bing (40s to 50s), sturdy broad practical sun-weathered face (wider jaw than Lingqu engineer Shi Lu), determined capable eyes, short neat dark trimmed beard and moustache, wearing a structured black Qin governor's official cap. Dressed in muted teal-grey practical field cross-collar robes with subtle worn trim, holding a plain blank wooden bamboo tally in one hand and resting a thick wooden surveying staff beside his shoulder (no plumb cord), facing slightly right. Misty steep Min River gorge and ancient stone river-dividing weir wash behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO writing on tally/staff/robes, NO English labels, NO watermarks, NO borders, NO panel frames.
```

---

## Batch 2: 秦漢 (Qin & Han) — 6 Portraits

### 10. `public/images/figures/meng-tian.jpg` — 蒙恬 / Meng Tian
- **Filename:** `meng-tian.jpg`
- **Date (HKT):** `2026-12-29 00:23 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Veteran Qin northern frontier commander Meng Tian (40s), strong square weathered face, sharp vigilant eyes, short neat dark trimmed beard and moustache (not grey-streaked like older Ren Xiao), wearing a bronze Qin helmet and heavy dark iron lamellar armour with a weathered ochre frontier cloak draped over his shoulders, facing slightly left. Cold pale northern sky and distant misty Great Wall mountain ridge behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the helmet so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols or writing on helmet/armour/cloak, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 11. `public/images/figures/chen-sheng.jpg` — 陳勝 / Chen Sheng
- **Filename:** `chen-sheng.jpg`
- **Date (HKT):** `2026-12-29 00:24 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.25)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Determined Qin-era conscript uprising leader Chen Sheng (late 20s to early 30s), lean intense angular face, passionate burning eyes, short dark stubble, rain-damp black hair bound under a simple coarse cloth wrap. Dressed in a patched brown-and-ash labourer's cross-collar tunic with a plain leather belt, facing slightly right. Muddy rainy Dazexiang reed marsh and stormy overcast grey sky with faint drifting rain streaks behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head-wrap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols or writing on cloth/tunic, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 12. `public/images/figures/wu-guang.jpg` — 吳廣 / Wu Guang
- **Filename:** `wu-guang.jpg`
- **Date (HKT):** `2026-12-29 00:23 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.25)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Loyal Qin-era conscript co-leader Wu Guang (30s), broader heavier square jaw and thicker dark brows than lean Chen Sheng, heavier short beard shadow and stubble, wearing a darker weathered rain cloak draped over a rust-brown coarse tunic, gripping a sturdy rough wooden staff or plain blank wooden tally in one hand, facing slightly left. Stormy muddy Dazexiang rain and marsh reeds behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his head so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO writing on tally/tunic, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 13. `public/images/figures/emperor-yuan-han.jpg` — 漢元帝 / Emperor Yuan of Han
- **Filename:** `emperor-yuan-han.jpg`
- **Date (HKT):** `2026-12-29 00:26 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Western Han Emperor Yuan (40s), milder oval scholarly face, reserved gentle eyes, neat short dark beard and moustache (softer and quieter than commanding Emperor Wu of Han). Wearing the formal Han flat-topped mianguan crown with hanging jade-bead tassels, dressed in black-and-vermilion Western Han court robes with restrained trim, facing slightly right. Quiet subdued Chang'an wooden palace hall interior behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the crown so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols or writing on robes/crown, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 14. `public/images/figures/wang-zhaojun.jpg` — 王昭君 / Wang Zhaojun
- **Filename:** `wang-zhaojun.jpg`
- **Date (HKT):** `2026-12-29 00:26 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Young Western Han palace lady Wang Zhaojun (late teens to early 20s), serene oval face, calm poised resolute gaze, dark hair swept up in a classic high Han chignon adorned with simple understated gold hairpins (NOT Tang floral ornaments). Wearing layered pale-rose and muted indigo Han cross-collar shenyi silk robes with a warm dark-trimmed fur travelling cloak fastened neatly across her shoulders, facing slightly left. Open northern frontier road wind and pale cool steppe sky behind her. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above her chignon and hairpins so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols or writing on robes/cloak, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 15. `public/images/figures/zhang-heng.jpg` — 張衡 / Zhang Heng
- **Filename:** `zhang-heng.jpg`
- **Date (HKT):** `2026-12-29 00:26 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.35)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Eastern Han astronomer-official and inventor Zhang Heng (50s), thoughtful lined scholarly face, observant calm eyes, neat grey-streaked trimmed beard and moustache, wearing a traditional black gauze jinxian guan official cap. Dressed in muted plum-and-grey Eastern Han cross-collar official robes, holding a small blank bronze armillary ring instrument part carefully in his hands (smooth bronze rings only, ZERO graduation numbers or inscriptions), facing slightly right. Atmospheric twilight stone observatory terrace and dusk blue-slate sky behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO markings on bronze rings or robes, NO English labels, NO watermarks, NO borders, NO panel frames.
```

---

## Batch 3: 三國兩晉南北朝 (Three Kingdoms, Jin & Northern and Southern Dynasties) — 8 Portraits

### 16. `public/images/figures/wang-dao.jpg` — 王導 / Wang Dao
- **Filename:** `wang-dao.jpg`
- **Date (HKT):** `2026-12-29 00:27 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.25)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Eastern Jin chief minister Wang Dao (40s to 50s), refined aristocratic long face, composed wise eyes, neat dark trimmed beard and moustache, wearing a tall formal Eastern Jin official cap. Dressed in pale celadon-and-ink wide-sleeved silk court robes, holding a plain blank flat ivory/wooden court tablet upright against his chest, facing slightly left. Soft Jiankang wooden hall pillar and pale Yangtze river haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the tall cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO writing on tablet or robes, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 17. `public/images/figures/emperor-yuan-jin.jpg` — 晉元帝（司馬睿） / Emperor Yuan of Jin (Sima Rui)
- **Filename:** `emperor-yuan-jin.jpg`
- **Date (HKT):** `2026-12-29 00:27 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Founding Eastern Jin Emperor Yuan, Sima Rui (40s), narrower anxious-noble face, guarded weary eyes, light neat moustache and minimal chin stubble (NO minister's tablet, distinct from Wang Dao), wearing a formal Jin imperial cap. Dressed in dark crimson-and-gold imperial cross-collar court robes, facing slightly right. Subdued shadowed Jiankang palace hall interior behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the imperial cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols or writing on robes/cap, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 18. `public/images/figures/wang-xizhi.jpg` — 王羲之 / Wang Xizhi
- **Filename:** `wang-xizhi.jpg`
- **Date (HKT):** `2026-12-29 00:28 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.30)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Eastern Jin calligrapher-official Wang Xizhi (40s to 50s), elegant lean scholarly face, serene poetic eyes, light neat trimmed beard and moustache, wearing a graceful folded lun-jin scholar cap (distinct from tall court cap). Dressed in flowing pale ink-blue silk robes, holding an uninked wooden calligraphy brush poised calmly near his chest, facing slightly left. Misty Orchid Pavilion garden bamboo and gentle creek wash behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO writing anywhere, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 19. `public/images/figures/tao-yuanming.jpg` — 陶淵明 / Tao Yuanming
- **Filename:** `tao-yuanming.jpg`
- **Date (HKT):** `2026-12-29 00:27 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.32)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Late Eastern Jin retired poet Tao Yuanming (50s), weathered gentle contented face, warm quiet eyes, sparse greying beard and moustache, wearing a simple rustic folded cloth head-wrap (NO silk scholar cap, NO brush). Dressed in humble undyed hemp and muted ochre rural cross-collar robes, holding a sprig of pale golden chrysanthemums and a small plain earthenware wine cup near his chest, facing slightly right. Soft autumn thatched-roof cottage and hazy country hills behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his head-wrap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols or writing on cup or robes, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 20. `public/images/figures/fu-jian.jpg` — 苻堅 / Fu Jian
- **Filename:** `fu-jian.jpg`
- **Date (HKT):** `2026-12-29 00:29 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.25)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Former Qin northern ruler Fu Jian (40s), strong imposing northern face, broad brow, ambitious stern gaze, full neat dark beard and moustache. Wearing a Di / Former Qin royal leather-and-bronze cap edged with dark fur trim (distinct from Eastern Jin silk caps), dressed in heavy deep ochre and dark iron royal armour-robe with warm fur mantle trim, facing slightly left. Misty northern military camp horizon and overcast pale dusk sky behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the fur-trimmed royal cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols or writing on cap/armour/robes, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 21. `public/images/figures/xie-an.jpg` — 謝安 / Xie An
- **Filename:** `xie-an.jpg`
- **Date (HKT):** `2026-12-29 00:29 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.28)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Eastern Jin chief minister Xie An (50s to 60s), calm composed oval face, tranquil intelligent eyes, neat grey trimmed beard and moustache, wearing a pale Eastern Jin scholar-official cloth cap. Dressed in serene white-and-celadon silk court robes (STRICTLY NO armour, NO fur trim, NOT a field general), holding a single small plain blank ivory game piece (go stone) lightly between his thumb and fingers near his chest, facing slightly right. Quiet Jiankang wooden palace hall interior and soft sunlight wash behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols or writing on robes/cap, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 22. `public/images/figures/tanyao.jpg` — 曇曜 / Tanyao
- **Filename:** `tanyao.jpg`
- **Date (HKT):** `2026-12-29 00:29 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.25)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Northern Wei Buddhist monk-official Tanyao (50s), cleanly shaved bald head, serene weathered face, calm meditative heavy-lidded eyes, clean-shaven (NO travel pack, NO conical hat, distinct from Xuanzang). Dressed in layered saffron-ochre and rust-red monastic kasaya robes draped over a muted slate-grey under-robe, facing slightly left. Dramatic Yungang sandstone cliff face and shadowy carved grotto cave-mouth dusk haze behind him (NO readable inscriptions). Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his shaved head so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols or writing on robes/cliff, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 23. `public/images/figures/taiwu.jpg` — 北魏太武帝 / Emperor Taiwu of Northern Wei
- **Filename:** `taiwu.jpg`
- **Date (HKT):** `2026-12-29 00:29 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Tuoba Emperor Taiwu of Northern Wei (30s to 40s), strong rugged steppe-northern face, commanding fierce eyes, short neat dark trimmed beard and moustache, wearing a distinctive Northern Wei imperial cap accented with dark fur trim and restrained gold ornaments (distinct from younger Han-reform Emperor Xiaowen). Dressed in dark iron lamellar royal armour layered over deep crimson robes, facing slightly right. Crisp wind-swept Pingcheng highland plateau and cold pale sky behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols or writing on cap/armour/robes, NO English labels, NO watermarks, NO borders, NO panel frames.
```

---

## Batch 4: 隋唐 (Sui & Tang) — 7 Portraits

### 24. `public/images/figures/emperor-wen-sui.jpg` — 隋文帝 / Emperor Wen of Sui
- **Filename:** `emperor-wen-sui.jpg`
- **Date (HKT):** `2026-12-29 00:31 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Founding Sui Emperor Wen (50s), broad sober administrative face, calm stern eyes, neat grey-streaked trimmed beard and moustache, wearing a restrained austere Sui imperial cap (distinct from flamboyant gold-and-purple Emperor Yang of Sui). Dressed in muted ochre and dark slate-blue Sui imperial court robes, facing slightly left. Sober monumental timber Daxing palace hall interior behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the imperial cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols or writing on robes/cap, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 25. `public/images/figures/gao-jiong.jpg` — 高熲 / Gao Jiong
- **Filename:** `gao-jiong.jpg`
- **Date (HKT):** `2026-12-29 00:31 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.28)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Sui founding chancellor and planner Gao Jiong (50s), lean focused administrative face, perceptive eyes, short neat grey beard and moustache, wearing a black Sui futou soft-winged official cap (NO imperial crown). Dressed in dark slate-and-olive official round-collar robes (darker minister dress than architect Yuwen Kai), holding a plain blank rolled architectural parchment plan against his chest (zero drawing lines/labels visible), facing slightly right. Distant misty Daxing capital timber construction haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the futou cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO writing on rolled plan or robes, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 26. `public/images/figures/chen-houzhu.jpg` — 陳後主 / Last emperor of Chen
- **Filename:** `chen-houzhu.jpg`
- **Date (HKT):** `2026-12-29 00:31 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Last Emperor of Chen, Chen Houzhu (30s), softer handsome refined southern features, slightly uneasy distracted eyes, light neat moustache (no full beard, much softer and younger than austere Emperor Wen of Sui). Wearing an ornate decorative southern imperial cap, dressed in pale cream-and-lavender silk court robes with overly rich decorative gold embroidery trim, facing slightly left. Hazy candlelit dusk Jiankang southern palace interior behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the ornate cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols or writing on robes/cap, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 27. `public/images/figures/wu-zetian.jpg` — 武則天（武后） / Wu Zetian (Empress Wu)
- **Filename:** `wu-zetian.jpg`
- **Date (HKT):** `2026-12-29 00:31 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Female Emperor Wu Zetian in her 60s, strong dignified lined face, sharp piercing commanding gaze, composed imperial mouth, high regal Tang imperial chignon adorned with restrained gold crown-pins and ornaments (distinct from Northern Wei Feng Dowager phoenix crown). Dressed in imperial muted gold-yellow and deep crimson layered court robes, facing slightly right. Grand shadowy Luoyang palace hall pillars and warm lantern glow behind her. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above her high chignon so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols or writing on robes, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 28. `public/images/figures/di-renjie.jpg` — 狄仁傑 / Di Renjie
- **Filename:** `di-renjie.jpg`
- **Date (HKT):** `2026-12-29 00:33 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.28)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Tang chancellor Di Renjie (60s to 70s), long lined dignified face, calm wise steady eyes (NOT sterner scowling shorter-bearded Wei Zheng), long neat flowing white beard and moustache, wearing a formal Tang black futou official cap. Dressed in deep crimson Tang official round-collar robes, holding a plain blank flat ivory court tablet upright against his chest, facing slightly left. Quiet grand Luoyang timber palace hall wash behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the futou cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO writing on tablet or robes, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 29. `public/images/figures/princess-pingyang.jpg` — 平陽公主 / Princess Pingyang
- **Filename:** `princess-pingyang.jpg`
- **Date (HKT):** `2026-12-29 10:45 HKT` (background anchor `10:43 HKT`, foreground figure pass `10:44 HKT`)
- **Model / Settings:** Antigravity `generate_image` (2-step `AspectRatio: "4:3"` — Step A text-to-image hills anchor `diag_hills_test_1798512201450.jpg`, Step B image-conditioned foreground figure pass `w2_b4_scene_29_a_1798512298888.jpg`) → Pillow `480×600` baseline RGB JPG (`quality=90`, crop box `(264, 264, 744, 864)` resized via `LANCZOS`)
- **Reference Portrait(s):** None (used intermediate landscape anchor `diag_hills_test_1798512201450.jpg` in Step B to avoid solo text-to-image portrait filtering that blocked earlier `3:4`/`2:3`/`1:1` attempts)
- **Verbatim Prompt (Step A — Background Anchor, `AspectRatio: "4:3"`):**
```text
Traditional Hong Kong manhua ink-wash illustration of misty ancient northern Chinese hills at dawn, muted warm parchment and slate-blue palette. NO text, NO borders.
```
- **Verbatim Prompt (Step B — Foreground Figure Pass, `AspectRatio: "4:3"`, `ImagePaths: [diag_hills_test_1798512201450.jpg]`):**
```text
Add a single historical comic-book figure standing in the foreground centre of this Hong Kong manhua ink-wash mountain painting, drawn in the exact same hand-inked black brushwork, expressive hatching, and muted watercolour-wash illustration style (2D drawn comic art, not photographic). She is an early Tang dynasty woman commander in her late 20s to early 30s, seen from the chest up facing slightly right with a resolute noble gaze, dark hair swept up in a practical high bun secured by a single plain gold pin, wearing lightweight dark-bronze-and-leather Tang lamellar shoulder plates and light lamellar vest over a deep crimson Tang round-collar riding robe. Keep the misty dawn northern hills and muted parchment sky behind her with generous clear headroom above her head. Strictly NO text, NO Chinese characters, NO speech bubbles, NO watermarks, NO borders.
```

### 30. `public/images/figures/jia-dan.jpg` — 賈耽 / Jia Dan
- **Filename:** `jia-dan.jpg`
- **Date (HKT):** `2026-12-29 00:33 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.28)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Tang chancellor and cartographer Jia Dan (60s to 70s), thoughtful scholarly lined face, perceptive calm eyes, full neat white beard and moustache, wearing a formal Tang black futou official cap. Dressed in muted indigo Tang official round-collar robes (distinct from crimson-robed Di Renjie), holding a plain blank rolled parchment map gently against his chest (zero markings or labels), facing slightly left. Soft misty Pearl River estuary horizon, distant water haze and faint coastal hills behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the futou cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO writing on rolled map or robes, NO English labels, NO watermarks, NO borders, NO panel frames.
```
