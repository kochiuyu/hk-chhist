# S1 Wave 4 Historical Figure Portraits — Prompt Log

- **Spec:** [`s1-wave4-portraits-spec.md`](./s1-wave4-portraits-spec.md) (Batches 1–4, 22 portraits)
- **Date (HKT):** `2026-12-29` (UTC+8)
- **Output Path:** `public/images/figures/<id>.jpg` (`480×600` px, 4:5 vertical baseline RGB JPEG, quality `90`)
- **Generator / Model:** Antigravity `generate_image` (`AspectRatio: "3:4"`, text-to-image, no reference images)
- **Style Reference:** Matched to [`s1-prompts-log.md`](./s1-prompts-log.md) (PR #12 unified Hong Kong manhua `港漫` ink-wash style), [`s1-existing-14-prompts-log.md`](./s1-existing-14-prompts-log.md), [`s1-wave2-prompts-log.md`](./s1-wave2-prompts-log.md), and [`s1-wave3-prompts-log.md`](./s1-wave3-prompts-log.md)
- **Post-Processing:** Python Pillow — `ImageOps.fit(img.convert("RGB"), (480, 600), method=Image.Resampling.LANCZOS, centering=(0.5, cy))`, saved as baseline JPEG (`quality=90, optimize=True, progressive=False`).

---

## Batch 1: 史前至夏商周 (Prehistoric, Xia, Shang & Zhou) — 8 Portraits

### 1. `public/images/figures/king-zhou-shang.jpg` — 商紂王 / King Zhou of Shang
- **Filename:** `king-zhou-shang.jpg`
- **Date (HKT):** `2026-12-29 21:17 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.08)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Last Shang dynasty king Zhou of Shang (40s), heavy square jaw face, proud stern eyes, short dark trimmed beard, wearing a tall ornate late-Shang bronze-era ceremonial headdress richer and heavier than King Wu Ding's crown, dressed in deep crimson-and-bronze ceremonial cross-collar royal robes, facing slightly right. Dark palace firelight glow behind him (NOT oracle-pit daylight, NOT blood or gore, classroom-safe). Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 2. `public/images/figures/jiang-ziya.jpg` — 姜子牙（姜尚） / Jiang Ziya (Jiang Shang)
- **Filename:** `jiang-ziya.jpg`
- **Date (HKT):** `2026-12-29 21:13 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Elderly Zhou dynasty strategist Jiang Ziya (70s), weathered narrow lined face, piercing wise eyes, long flowing white beard, wearing a simple pale archaic Zhou cloth cap (NOT a Shang bronze crown), dressed in muted ivory-and-slate-blue layered travelling cross-collar robes, holding a plain wooden command baton completely bare of carvings or symbols, facing slightly left. Soft Wei-valley dusk mist behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 3. `public/images/figures/duke-wen-jin.jpg` — 晉文公（重耳） / Duke Wen of Jin (Chong’er)
- **Filename:** `duke-wen-jin.jpg`
- **Date (HKT):** `2026-12-29 21:13 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.14)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Spring and Autumn hegemon Duke Wen of Jin (50s), long lean exile-hardened face, calm resolute eyes, neat grey-streaked beard, wearing a formal dark Jin ducal cap, dressed in deep teal-and-bronze layered cross-collar robes (NO burgundy-gold), facing slightly right. Misty Chengpu highland dusk haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 4. `public/images/figures/king-cheng-chu.jpg` — 楚成王 / King Cheng of Chu
- **Filename:** `king-cheng-chu.jpg`
- **Date (HKT):** `2026-12-29 21:17 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.10)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Southern Spring and Autumn King Cheng of Chu (40s), noticeably broader rounder sun-warmed face with fuller cheeks and wide jawline, strong arched brows, shorter full dark jawline beard, wearing a distinctive tall flaring southern Chu royal crown with bronze side-wing fittings (NO horizontal hairpin cap), dressed in rich vermilion-and-ink-black cross-collar Chu royal robes with bronze collar trim (NO teal), facing slightly left. Warm Yangzi-north campaign dusk haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 5. `public/images/figures/lin-xiangru.jpg` — 藺相如 / Lin Xiangru
- **Filename:** `lin-xiangru.jpg`
- **Date (HKT):** `2026-12-29 21:17 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Warring States Zhao civil minister Lin Xiangru (40s), lean composed face, fearless calm eyes, light neat dark beard, wearing a dark Zhao civil official cap (NO helmet), dressed in slate-blue layered cross-collar court robes, holding a completely blank pale jade-like circular disc with central hole and zero carving or writing, facing slightly right. Tense shadowed Qin-Zhao palace hall dusk behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, discs, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 6. `public/images/figures/lian-po.jpg` — 廉頗 / Lian Po
- **Filename:** `lian-po.jpg`
- **Date (HKT):** `2026-12-29 21:13 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Veteran Warring States Zhao general Lian Po (late 50s to 60s), broad square weathered face, fierce stalwart eyes, full grey beard, wearing a battered Zhao iron battle helmet, dressed in heavy dark lamellar armour with an ochre frontier cloak over his shoulders, facing slightly left. Misty Changping mountain ridge haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, armour, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 7. `public/images/figures/bai-qi.jpg` — 白起 / Bai Qi
- **Filename:** `bai-qi.jpg`
- **Date (HKT):** `2026-12-29 21:14 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.16)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Warring States Qin military commander Bai Qi (40s to 50s), hard angular hawkish face, cold focused eyes, short dark beard, wearing a sharp Qin iron battle helmet, dressed in dark charcoal-and-black iron lamellar armour with dark shoulder cloak, facing slightly right. Sombre Changping supply-road dusk mist behind him (classroom-safe, NO blood, NO gore). Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, armour, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 8. `public/images/figures/zhao-kuo.jpg` — 趙括 / Zhao Kuo
- **Filename:** `zhao-kuo.jpg`
- **Date (HKT):** `2026-12-29 21:13 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Younger Warring States Zhao commander Zhao Kuo (early 30s), smoother narrower ambitious face, overconfident eyes, light thin dark moustache (NO grey beard), wearing a newer polished Zhao bronze-trimmed helmet, dressed in brighter teal-and-bronze lamellar armour, holding a completely blank unlettered bamboo scroll slip with zero writing or marks, facing slightly left. Pale hillside ridge haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, armour, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

---

## Batch 2: 秦漢 (Qin & Han) — 5 Portraits

### 9. `public/images/figures/han-xin.jpg` — 韓信 / Han Xin
- **Filename:** `han-xin.jpg`
- **Date (HKT):** `2026-12-29 21:18 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Western Han field commander Han Xin (early 30s), lean intense angular face, sharp strategic eyes, light short dark beard, wearing a dark Han bronze-and-iron officer helmet (NO red headband, NO emperor cap), dressed in dark teal-and-iron lamellar armour with a weathered slate-grey river-campaign cloak (NO scarlet cape), facing slightly right. Misty Jingxing or Gaixia dusk river valley haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, armour, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 10. `public/images/figures/dong-zhongshu.jpg` — 董仲舒 / Dong Zhongshu
- **Filename:** `dong-zhongshu.jpg`
- **Date (HKT):** `2026-12-29 21:18 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.14)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Western Han Confucian scholar Dong Zhongshu (50s), calm deeply lined scholar's face, gentle wise eyes, neat grey-streaked beard, wearing a tall dark Western Han scholar cap (NO mianguan crown), dressed in muted brown-and-cream layered cross-collar Confucian robes, holding a completely blank unlettered rolled bamboo classic slip with zero writing or marks, facing slightly left. Soft warm Chang'an academy hall interior haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 11. `public/images/figures/sima-qian.jpg` — 司馬遷 / Sima Qian
- **Filename:** `sima-qian.jpg`
- **Date (HKT):** `2026-12-29 21:18 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.16)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Western Han court historian Sima Qian (40s), narrower thoughtful intense face, slightly weary observant eyes, short dark neat beard (less grey than an older scholar), wearing a simpler flatter Han official cap, dressed in ink-blue-and-ash cross-collar historian robes, holding a completely blank unlettered bamboo writing slip with zero writing or marks, facing slightly right. Quiet warm archive lamplight glow behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 12. `public/images/figures/wang-mang.jpg` — 王莽 / Wang Mang
- **Filename:** `wang-mang.jpg`
- **Date (HKT):** `2026-12-29 21:18 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.10)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Xin dynasty founder Wang Mang (50s), pale controlled aristocratic face, thin stern calculating eyes, thin neat trimmed beard with silver streaks, wearing an ornate tall late-Western-Han and Xin ceremonial cap, dressed in dark purple-and-black reform-court robes, facing slightly left. Cold shadowy Chang'an palace hall interior light behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 13. `public/images/figures/emperor-guangwu-han.jpg` — 漢光武帝（劉秀） / Emperor Guangwu of Han (Liu Xiu)
- **Filename:** `emperor-guangwu-han.jpg`
- **Date (HKT):** `2026-12-29 21:18 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.14)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Eastern Han restorer Emperor Guangwu Liu Xiu (late 30s to early 40s), firmer open vigorous face, resolute warm eyes, short dark beard, wearing a quieter restrained Han imperial crown-cap (less gold embroidery than Emperor Wu), dressed in muted crimson-and-black restoration court robes, facing slightly right. Soft golden Luoyang dawn haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

---

## Batch 3: 三國兩晉南北朝 (Three Kingdoms, Jin & Northern and Southern Dynasties) — 3 Portraits

### 14. `public/images/figures/zu-ti.jpg` — 祖逖 / Zu Ti
- **Filename:** `zu-ti.jpg`
- **Date (HKT):** `2026-12-29 21:19 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.16)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Eastern Jin northern-expedition commander Zu Ti (40s), weathered resolute sun-lined face, fierce determined eyes, short dark beard, wearing a practical dark Jin field cloth-and-leather cap (NO emperor crown), dressed in ash-brown-and-iron travelling lamellar armour with windblown dark cloak, facing slightly right. Misty wind-swept Yangzi River crossing haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, armour, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 15. `public/images/figures/zu-chongzhi.jpg` — 祖沖之 / Zu Chongzhi
- **Filename:** `zu-chongzhi.jpg`
- **Date (HKT):** `2026-12-29 21:19 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Southern Dynasties mathematician and astronomer Zu Chongzhi (40s to 50s), refined scholarly face, calm intelligent eyes, neat short dark beard, wearing a neat southern official black silk cap, dressed in muted jade-green-and-ink cross-collar robes, holding a plain unengraved bronze circular sighting ring instrument completely bare of markings or numbers, facing slightly left. Soft indoor Jiankang study daylight haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols, numerals, or writing on instruments, robes, headgear, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 16. `public/images/figures/jia-sixie.jpg` — 賈思勰 / Jia Sixie
- **Filename:** `jia-sixie.jpg`
- **Date (HKT):** `2026-12-29 21:19 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Northern Dynasties agronomist Jia Sixie (40s to 50s), broader sun-tanned outdoor face, grounded practical eyes, short rugged dark beard, wearing a simple practical northern official cap, dressed in ochre-and-hemp-brown cross-collar robes, holding a completely blank wooden farm tally tablet with zero writing or marks, facing slightly right. Open golden autumn northern farmland after harvest haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

---

## Batch 4: 隋唐 (Sui & Tang) — 6 Portraits

### 17. `public/images/figures/li-yuan.jpg` — 唐高祖（李淵） / Emperor Gaozu of Tang (Li Yuan)
- **Filename:** `li-yuan.jpg`
- **Date (HKT):** `2026-12-29 21:20 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.14)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Early Tang founding emperor Gaozu Li Yuan (50s), heavier mature dignified face, calm authoritative eyes, full neatly trimmed dark-grey beard, wearing an early Tang imperial black-and-gold cap with quiet rounded form (NOT golden-yellow Tang Taizong futou), dressed in muted crimson-and-gold founding imperial robes, facing slightly right. Warm Chang'an palace hall dusk haze after the Taiyuan rising behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 18. `public/images/figures/fang-xuanling.jpg` — 房玄齡 / Fang Xuanling
- **Filename:** `fang-xuanling.jpg`
- **Date (HKT):** `2026-12-29 21:20 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.14)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Tang Zhenguan chancellor Fang Xuanling (50s), long thoughtful planning scholar's face, gentle observant eyes, neat grey-streaked full beard, wearing a Tang black silk winged futou official cap, dressed in muted crimson round-collar Tang official court robe, holding a plain blank ivory court tablet completely bare of writing or marks, facing slightly left. Soft warm Chang'an court hall interior haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 19. `public/images/figures/du-ruhui.jpg` — 杜如晦 / Du Ruhui
- **Filename:** `du-ruhui.jpg`
- **Date (HKT):** `2026-12-29 21:20 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.14)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Younger Tang Zhenguan chancellor Du Ruhui (early 40s), shorter firmer decisive square-jaw face, sharp focused eyes, short dark neat beard (NO grey beard), wearing a Tang black silk winged futou official cap, dressed in darker deep-teal-and-muted-crimson round-collar Tang official court robe, holding a plain blank ivory court tablet completely bare of writing or marks, facing slightly right. Crisp cool-lit Chang'an court hall column haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 20. `public/images/figures/jianzhen.jpg` — 鑑真 / Jianzhen
- **Filename:** `jianzhen.jpg`
- **Date (HKT):** `2026-12-29 21:21 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Tang dynasty monk Jianzhen (50s to 60s), shaved head, travel-worn calm serene compassionate face with subtle age lines, clean-shaven, eyes peacefully lowered or gentle steady gaze, wearing a saffron-and-rust draped kasaya monastic robe with a muted slate-grey sea-travelling cloak over one shoulder (NO desert backpack), facing slightly left. Soft misty East China Sea coastal horizon haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his head so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra monks, sailors, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, scrolls, or tablets, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 21. `public/images/figures/li-bai.jpg` — 李白 / Li Bai
- **Filename:** `li-bai.jpg`
- **Date (HKT):** `2026-12-29 21:21 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). High Tang poet Li Bai (40s), lively open charismatic face, spirited bright eyes, slight smile, light neatly trimmed dark beard, wearing a soft loose pale-slate scholar cloth cap, dressed in flowing pale ivory-moonlight-and-wine-tinted Tang layered scholar robes, holding a plain ceramic wine cup completely bare of patterns or writing, facing slightly right. Atmospheric moonlit misty mountain night haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra figures, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on cups, robes, headgear, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 22. `public/images/figures/du-fu.jpg` — 杜甫 / Du Fu
- **Filename:** `du-fu.jpg`
- **Date (HKT):** `2026-12-29 21:21 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Tang poet of the rebellion years Du Fu (late 40s to 50s), thinner gaunt careworn lined face, deeply empathetic sorrowful steady eyes, sparser grey-streaked beard, wearing a worn dark cloth scholar cap, dressed in modest ash-brown-and-ink-charcoal layered scholar robes, facing slightly left. Quiet muted Chang'an autumn dusk haze with distant grey rooftops behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra figures, soldiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```
