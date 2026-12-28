# S1 Historical Figure Portraits — Prompt Log

- **Spec:** [`s1-portraits-spec.md`](./s1-portraits-spec.md) (Batches 1–4, 36 portraits; Optional Bonus skipped)
- **Date (HKT):** `2026-12-28` (`19:01–19:26 HKT`, UTC+8)
- **Output Path:** `public/images/figures/<id>.jpg` (`480×600` px, 4:5 vertical baseline RGB JPEG, quality `90`)
- **Generator / Tool:** Antigravity `generate_image` (`AspectRatio: "3:4"`, text-to-image, no reference images)
- **Post-Processing:** Python Pillow `13.0.0` — `ImageOps.fit(img.convert("RGB"), (480, 600), method=Image.Resampling.LANCZOS, centering=(0.5, cy))`, saved as baseline JPEG (`quality=90, optimize=True, progressive=False`).

---

## Batch 1: 史前至夏商周 (Prehistoric, Xia, Shang & Zhou) — 9 Portraits

### 1. `public/images/figures/wu-ding.jpg` — 武丁 / Wu Ding
- **Filename:** `wu-ding.jpg`
- **Date (HKT):** `2026-12-28 19:01 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Mature Shang dynasty king Wu Ding (40s), strong square jaw, short dark trimmed beard and mustache, wearing a tall archaic Shang bronze-era headdress, dressed in deep ochre and bronze-trimmed ceremonial cross-collar robes, facing slightly right with dignified commanding expression. Behind him is warm flickering oracle-bone divination firelight and soft silhouettes of ancient bronze ritual vessels in shadow. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO oracle inscriptions visible, NO symbols on flags/banners/scrolls/paper/tablets/armour, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 2. `public/images/figures/fu-hao.jpg` — 婦好 / Fu Hao
- **Filename:** `fu-hao.jpg`
- **Date (HKT):** `2026-12-28 19:07 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images; 3rd attempt `spec_b1_fu_hao_v2` after two transient generation errors/timeouts) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold black ink brushwork, expressive hatching, ink-wash shading, muted historical palette (warm parchment, ochre, deep crimson, bronze, muted jade). Noble female Shang dynasty commander in her 30s, sharp poised features, dark hair pinned up with carved jade hairpins, bronze-plated leather armour over dark crimson robe, holding a broad bronze halberd-axe upright beside her shoulder, facing slightly left against a dusky ancient courtyard haze. Head-and-shoulders chest-up three-quarter portrait with clear headroom above the hairpins, single solo figure. NO text, NO Chinese characters, NO watermarks, NO borders, NO frames.
```

### 3. `public/images/figures/king-wu-zhou.jpg` — 周武王 / King Wu of Zhou
- **Filename:** `king-wu-zhou.jpg`
- **Date (HKT):** `2026-12-28 19:01 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.28)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Resolute Western Zhou king King Wu of Zhou (40s), weathered noble face, neat full dark beard, wearing an archaic Zhou bronze-era battle helmet-cap, dressed in dark navy and bronze lamellar battle gear with a deep crimson cloak draped over his shoulders, facing slightly right. Atmospheric misty dawn battlefield horizon behind him with soft clouds and warm pale gold sky glow (NO banners with characters or symbols). Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the helmet so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on flags/banners/scrolls/paper/tablets/armour, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 4. `public/images/figures/duke-of-zhou.jpg` — 周公 / Duke of Zhou
- **Filename:** `duke-of-zhou.jpg`
- **Date (HKT):** `2026-12-28 19:01 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Dignified Western Zhou statesman-regent Duke of Zhou (40s–50s), calm narrow eyes, thoughtful noble face, long neat dark-grey beard, wearing a tall formal Western Zhou ceremonial cap (mian/bian with restrained jade cords), dressed in muted jade-green and cream silk court robes with a carved jade pendant visible on his chest sash, facing slightly left. Soft warm Western Zhou timber palace hall backdrop with subtle atmospheric light. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the ceremonial cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on flags/banners/scrolls/paper/tablets/armour, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 5. `public/images/figures/king-cheng-zhou.jpg` — 周成王 / King Cheng of Zhou
- **Filename:** `king-cheng-zhou.jpg`
- **Date (HKT):** `2026-12-28 19:01 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Young Western Zhou monarch King Cheng of Zhou (late teens to early 20s), clean-shaven earnest youthful face, gentle resolute eyes, wearing a royal flat jade-beaded ceremonial cap, dressed in light gold and deep teal royal cross-collar robes, facing slightly right. Simple warm ancient palace timber pillars in soft hazy sunlight behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the beaded cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on flags/banners/scrolls/paper/tablets/armour, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 6. `public/images/figures/duke-huan-qi.jpg` — 齊桓公 / Duke Huan of Qi
- **Filename:** `duke-huan-qi.jpg`
- **Date (HKT):** `2026-12-28 19:03 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Charismatic Spring and Autumn hegemon Duke Huan of Qi (40s), broad strong face, well-groomed dark moustache and goatee, wearing an ornate Qi ducal crown-cap with jade pin, dressed in rich burgundy and gold brocade cross-collar robes, facing slightly left. Uncluttered sunlit cloudy sky and ancient carved stone terrace edge behind him (NO flags, NO banners). Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the crown-cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on flags/banners/scrolls/paper/tablets/armour, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 7. `public/images/figures/guan-zhong.jpg` — 管仲 / Guan Zhong
- **Filename:** `guan-zhong.jpg`
- **Date (HKT):** `2026-12-28 19:03 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Sharp-eyed Spring and Autumn prime minister Guan Zhong (50s), lean scholarly face, perceptive calm eyes, silver-streaked goatee and moustache, wearing a tall dark silk official cap, dressed in slate-blue cross-collar official robes, holding a tied blank bamboo slip scroll against his chest (slips are completely plain blank wood), facing slightly right. Quiet subdued ancient timber chamber backdrop with soft warm light. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the official cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on bamboo slips/scrolls/paper, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 8. `public/images/figures/shang-yang.jpg` — 商鞅 / Shang Yang
- **Filename:** `shang-yang.jpg`
- **Date (HKT):** `2026-12-28 19:03 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Stern Legalist reformer Shang Yang (30s–40s), angular sharp cheekbones, thin intense eyes, sparse neat dark beard and moustache, cold decisive expression, wearing an austere black-and-ash Qin official cap, dressed in stiff black-trimmed charcoal cross-collar official robes, facing slightly left. Bleak overcast grey sky and austere stone walls behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the official cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on flags/banners/scrolls/paper/tablets/armour, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 9. `public/images/figures/duke-xiao-qin.jpg` — 秦孝公 / Duke Xiao of Qin
- **Filename:** `duke-xiao-qin.jpg`
- **Date (HKT):** `2026-12-28 19:03 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Ambitious Warring States ruler Duke Xiao of Qin (30s), strong decisive brow, intense watchful eyes, short dark trimmed beard, wearing a Qin ducal black-and-gold cap, dressed in deep charcoal and muted crimson ducal cross-collar robes with an ornate bronze belt clasp visible at chest/waist, facing slightly right. Dramatic warm-shadowed Qin timber palace backdrop. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the ducal cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on flags/banners/scrolls/paper/tablets/armour, NO English labels, NO watermarks, NO borders, NO panel frames.
```

---

## Batch 2: 秦漢 (Qin & Han) — 10 Portraits

### 10. `public/images/figures/liu-bang.jpg` — 劉邦 / Liu Bang
- **Filename:** `liu-bang.jpg`
- **Date (HKT):** `2026-12-28 19:11 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Shrewd, approachable middle-aged Han dynasty founder Liu Bang (40s–50s), prominent nose, lively watchful eyes, medium dark beard and moustache, pre-imperial/early Han look wearing a simple dark bronze-clasped cap and Han red-and-black high-collar cross-collar robes, facing slightly right. Warm twilight ancient courtyard glow behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on flags/banners/scrolls/paper/tablets/armour, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 11. `public/images/figures/xiang-yu.jpg` — 項羽 / Xiang Yu
- **Filename:** `xiang-yu.jpg`
- **Date (HKT):** `2026-12-28 19:11 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Towering, fierce Chu warlord Xiang Yu (late 20s), intense piercing gaze with striking double-pupil glint, light rugged stubble, windswept dark hair tied back with a crimson headband, wearing heavy black-iron and bronze Chu lamellar armour with a billowing scarlet cape over his shoulders, facing slightly left. Dramatic smoky battlefield dusk sky behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his hair so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on flags/banners/scrolls/paper/tablets/armour, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 12. `public/images/figures/zhang-liang.jpg` — 張良 / Zhang Liang
- **Filename:** `zhang-liang.jpg`
- **Date (HKT):** `2026-12-28 19:11 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Refined, slender Han strategist Zhang Liang (30s), pale delicate scholar face, serene piercing intelligence, clean-shaven or very light wispy goatee, wearing a tall pale-jade and ivory silk scholar cap, dressed in flowing light celadon and white silk cross-collar robes, facing slightly right. Simple serene misty mountain haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the scholar cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on flags/banners/scrolls/paper/tablets/armour, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 13. `public/images/figures/fan-zeng.jpg` — 范增 / Fan Zeng
- **Filename:** `fan-zeng.jpg`
- **Date (HKT):** `2026-12-28 19:11 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Elderly Chu advisor Fan Zeng (70s), deeply wrinkled severe weathered face, bushy white eyebrows, long flowing white beard and mustache, wearing a dark brown-and-purple Chu elder's cloth cap, dressed in a heavy fur-trimmed dark brown and muted purple cloak, facing slightly left. Dimly lit atmospheric war-tent interior shadows behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on flags/banners/scrolls/paper/tablets/armour, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 14. `public/images/figures/fan-kuai.jpg` — 樊噲 / Fan Kuai
- **Filename:** `fan-kuai.jpg`
- **Date (HKT):** `2026-12-28 19:11 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.24)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Burly fearless early Han warrior Fan Kuai (30s–40s), broad square rugged face, thick dark eyebrows, rough stubbly beard, bare-headed or topknot tied with dark cloth strap, wearing a sturdy leather-strapped dark iron cuirass armour, holding the curved rim of a plain unmarked bronze shield at the lower edge of the frame, facing slightly right. Smoky warm torchlit stone gateway behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his head so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on shield/armour, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 15. `public/images/figures/emperor-wu.jpg` — 漢武帝 / Emperor Wu of Han
- **Filename:** `emperor-wu.jpg`
- **Date (HKT):** `2026-12-28 19:12 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Commanding, visionary Western Han emperor Emperor Wu of Han (40s), sharp aquiline features, keen authoritative eyes, neat black trimmed beard and mustache, wearing a Han imperial mianguan (flat black mortarboard crown with front and back white-jade bead tassels), dressed in black-and-vermilion imperial silk robes with gold embroidered borders, facing slightly left. Grand atmospheric shadowed Han palace interior with subtle warm brazier glow behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the crown so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on flags/banners/scrolls/paper/tablets/armour, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 16. `public/images/figures/zhang-qian.jpg` — 張騫 / Zhang Qian
- **Filename:** `zhang-qian.jpg`
- **Date (HKT):** `2026-12-28 19:13 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Sun-weathered Silk Road envoy Zhang Qian (30s–40s), tanned resolute face, steady eyes, windblown dark beard and mustache, wearing a travel-worn Han cloth cap, dressed in a dusty ochre-and-indigo layered travel cloak over Han tunic, holding the wooden Han imperial envoy staff (Han jie) topped with fluffy yak-tail tassels upright near his shoulder, facing slightly right. Soft golden desert sand dunes and hazy muted western sky behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on staff/flags/scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 17. `public/images/figures/cai-lun.jpg` — 蔡倫 / Cai Lun
- **Filename:** `cai-lun.jpg`
- **Date (HKT):** `2026-12-28 19:13 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Meticulous Eastern Han court official and inventor Cai Lun (40s–50s), clean-shaven refined face, gentle focused eyes, wearing an Eastern Han tall black gauze court cap (jinxian guan), dressed in muted plum-and-grey layered official silk robes, holding up a completely blank undecorated empty sheet of pale cream handmade paper between his hands (paper is 100% pure blank surface), facing slightly left. Soft quiet ancient studio interior light behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO writing or marks on the blank paper, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 18. `public/images/figures/emperor-he-han.jpg` — 漢和帝 / Emperor He of Han
- **Filename:** `emperor-he-han.jpg`
- **Date (HKT):** `2026-12-28 19:13 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Youthful Eastern Han emperor Emperor He of Han (20s), clean-shaven composed earnest face, wearing an Eastern Han imperial cap with red-and-gold ridge ornaments and hairpins, dressed in deep crimson and dark-blue layered court silk robes with restrained gold trim, facing slightly right. Warm shadowed Eastern Han palace hall interior behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the imperial cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on flags/banners/scrolls/paper/tablets/armour, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 19. `public/images/figures/ban-chao.jpg` — 班超 / Ban Chao
- **Filename:** `ban-chao.jpg`
- **Date (HKT):** `2026-12-28 19:13 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Bold Eastern Han scholar-general Ban Chao (30s–40s), sharp firm jaw, intense vigilant eyes, short trimmed dark beard, dark topknot with bronze band or simple frontier cap, wearing frontier bronze-and-leather Han lamellar armour over a dark indigo tunic, facing slightly left. Vast arid desert frontier haze with a small distant weathered clay beacon tower under muted dusk sky behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his head so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on flags/banners/scrolls/paper/tablets/armour, NO English labels, NO watermarks, NO borders, NO panel frames.
```

---

## Batch 3: 三國兩晉南北朝 (Three Kingdoms, Jin & Northern and Southern Dynasties) — 6 Portraits

### 20. `public/images/figures/liu-bei.jpg` — 劉備 / Liu Bei
- **Filename:** `liu-bei.jpg`
- **Date (HKT):** `2026-12-28 19:17 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Warm, dignified Shu-Han leader Liu Bei (40s), noticeably long earlobes, gentle resolute eyes, balanced noble features, neat medium dark beard and moustache, wearing a simple Han-style noble crown-cap, dressed in dark-green and gold-trimmed silk cross-collar robes, facing slightly right. Soft misty dawn mountain valley backdrop behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the crown-cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on flags/banners/scrolls/paper/tablets/armour, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 21. `public/images/figures/zhuge-liang.jpg` — 諸葛亮 / Zhuge Liang
- **Filename:** `zhuge-liang.jpg`
- **Date (HKT):** `2026-12-28 19:17 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Calm, luminous Three Kingdoms strategist Zhuge Liang (late 20s–30s), refined serene features, luminous perceptive eyes, light graceful dark goatee, wearing the iconic Taoist-style lun-jin folded dark silk scholar cap, dressed in flowing white and pale crane-feather-patterned silk cross-collar robes, holding a white feather fan near his chest, facing slightly left. Soft misty pine-and-bamboo mountain haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the folded cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on fan/robes/scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 22. `public/images/figures/guan-yu.jpg` — 關羽 / Guan Yu
- **Filename:** `guan-yu.jpg`
- **Date (HKT):** `2026-12-28 19:17 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Majestic Three Kingdoms general Guan Yu (40s), distinctive warm ruddy complexion, long narrowed phoenix eyes, thick dramatic eyebrows, long flowing glossy black beard reaching down his chest, wearing a dark-green silk headscarf cap, dressed in a dark-emerald battle robe draped over bronze-and-gold lamellar armour, facing slightly right. Dramatic atmospheric amber-grey clouds behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his green cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on flags/banners/armour, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 23. `public/images/figures/zhang-fei.jpg` — 張飛 / Zhang Fei
- **Filename:** `zhang-fei.jpg`
- **Date (HKT):** `2026-12-28 19:17 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Boisterous, fierce Three Kingdoms general Zhang Fei (30s–40s), round glaring eyes, wide heavy jaw, bristling wild bushy black beard and thick flaring eyebrows, windswept dark hair tied loosely back, wearing dark iron-plated armour with leopard-skin fur collar trim and a bold red cloth sash, facing slightly left. Stormy dusk battlefield mist behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his head so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on flags/banners/armour, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 24. `public/images/figures/emperor-xiaowen.jpg` — 北魏孝文帝 / Emperor Xiaowen of Northern Wei
- **Filename:** `emperor-xiaowen.jpg`
- **Date (HKT):** `2026-12-28 19:17 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Earnest, reform-minded young Northern Wei emperor Emperor Xiaowen (20s–30s), refined youthful face, clean-shaven or very light neat moustache, wearing a Han-style imperial cap (tongtian guan / mianguan-inspired ceremonial court cap), dressed in Northern-Wei-turned-Han wide-sleeved ceremonial court robes in vermilion and dark blue with restrained gold trim, facing slightly right. Warm misty Luoyang palace eaves and soft sky behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his imperial cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on flags/banners/scrolls/robes, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 25. `public/images/figures/feng-dowager.jpg` — 馮太后 / Empress Dowager Feng
- **Filename:** `feng-dowager.jpg`
- **Date (HKT):** `2026-12-28 19:17 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Authoritative Northern Wei regent Empress Dowager Feng (40s), poised sharp intelligent gaze, regal composed features, dark hair styled in a regal high chignon adorned with delicate gold phoenix hairpins, dressed in layered deep-burgundy and gold-embroidered court silk robes with high structured collar, facing slightly left. Atmospheric shadowed palace interior with warm soft lantern light behind her. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the high chignon and gold hairpins so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on robes/screens/background, NO English labels, NO watermarks, NO borders, NO panel frames.
```

---

## Batch 4: 隋唐 (Sui & Tang) — 11 Portraits

### 26. `public/images/figures/emperor-yang-sui.jpg` — 隋煬帝 / Emperor Yang of Sui
- **Filename:** `emperor-yang-sui.jpg`
- **Date (HKT):** `2026-12-28 19:22 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Imperious, flamboyant Sui emperor Emperor Yang of Sui (40s), proud intense gaze, arched brows, trimmed dark moustache and pointed goatee, wearing an ornate Sui gold-trimmed black imperial cap, dressed in sumptuous golden-ochre and royal-purple dragon-patterned silk court robes, facing slightly left. Opulent twilight palace haze with soft amber glow behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his imperial cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on flags/banners/scrolls/robes, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 27. `public/images/figures/yuwen-kai.jpg` — 宇文愷 / Yuwen Kai
- **Filename:** `yuwen-kai.jpg`
- **Date (HKT):** `2026-12-28 19:22 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Thoughtful Sui chief architect Yuwen Kai (50s), weathered scholarly face, calm observant eyes, neatly trimmed salt-and-pepper beard, wearing a Sui black silk futou soft cap, dressed in muted olive-brown official round-collar robes, holding a tightly rolled completely blank parchment scroll in his hands (NO markings, NO diagrams, NO text visible), facing slightly right. Quiet warm timber-beam drafting room atmosphere behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his black cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO diagrams or writing on scroll/paper, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 28. `public/images/figures/tang-taizong.jpg` — 唐太宗 / Emperor Taizong of Tang
- **Filename:** `tang-taizong.jpg`
- **Date (HKT):** `2026-12-28 19:22 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Heroic, open-minded Tang emperor Emperor Taizong of Tang (30s–40s), strong noble brow, confident warm piercing eyes, full sculpted dark black beard and mustache, wearing a Tang black silk futou imperial cap, dressed in an imperial golden-yellow round-collar robe (yuanlingpao) with subtle bronze-gold embroidered trim, facing slightly left. Bright warm Chang'an palace court atmosphere behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his futou cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on flags/banners/robes, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 29. `public/images/figures/wei-zheng.jpg` — 魏徵 / Wei Zheng
- **Filename:** `wei-zheng.jpg`
- **Date (HKT):** `2026-12-28 19:22 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Upright, fearless Tang remonstrance minister Wei Zheng (50s–60s), lean stern face, deep frown lines, sharp unwavering eyes, long grey-streaked beard and moustache, wearing a Tang black silk futou official cap, dressed in a crimson-vermilion Tang official round-collar robe, holding a plain completely blank undecorated pale ivory court tablet (hu) upright before his chest, facing slightly right. Austere shadowed Tang palace pillar interior behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his futou cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO writing on the ivory tablet, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 30. `public/images/figures/princess-wencheng.jpg` — 文成公主 / Princess Wencheng
- **Filename:** `princess-wencheng.jpg`
- **Date (HKT):** `2026-12-28 19:24 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Graceful young early Tang princess Princess Wencheng (late teens to early 20s), serene gentle noble expression, soft poised features, early Tang high-piled black hair adorned with delicate floral gold ornaments and hairpins, dressed in a layered turquoise, coral, and cream early Tang ruqun silk dress with a flowing translucent silk shawl (pibo) draped over her shoulders, facing slightly left. Soft golden-blue distant mountain horizon haze behind her. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above her high hairstyle and ornaments so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on robes/background, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 31. `public/images/figures/songtsen-gampo.jpg` — 松贊干布 / Songtsen Gampo
- **Filename:** `songtsen-gampo.jpg`
- **Date (HKT):** `2026-12-28 19:24 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Regal Tibetan Tubo king Songtsen Gampo (20s–30s), strong sculpted highland features, proud determined eyes, light neat dark moustache, wearing a tall red-silk wrapped Tibetan royal turban with a central gold ornament, dressed in rich crimson and cream-white wool-and-silk Tubo royal robes with gold-trimmed border, facing slightly right. Crisp snowy Himalayan plateau mountain peaks under a muted slate-blue sky behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the tall red turban so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on turban/robes/background, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 32. `public/images/figures/xuanzang.jpg` — 玄奘 / Xuanzang
- **Filename:** `xuanzang.jpg`
- **Date (HKT):** `2026-12-28 19:24 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Serene, determined Tang Buddhist monk Xuanzang (30s–40s), cleanly shaved head, calm compassionate eyes, weathered resolute face, clean-shaven, dressed in a weathered saffron-and-rust monk's patchwork kasaya robe over a slate-grey inner robe, sturdy leather-and-wooden sutra pack strap visible over his shoulder, facing slightly left. Soft dusty arid western desert hills haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his shaved head so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on robe/straps/background, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 33. `public/images/figures/tang-xuanzong.jpg` — 唐玄宗 / Emperor Xuanzong of Tang
- **Filename:** `tang-xuanzong.jpg`
- **Date (HKT):** `2026-12-28 19:24 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Aging High Tang emperor Emperor Xuanzong of Tang (60s), dignified slightly weary noble face, silver-white trimmed beard and mustache, weathered thoughtful eyes, wearing a Tang black silk imperial futou cap, dressed in rich golden-amber and dark crimson Tang court silk round-collar robes with subtle gold trim, facing slightly right. Warm lantern-lit Tang pavilion glow behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his futou cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on robes/lanterns/background, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 34. `public/images/figures/an-lushan.jpg` — 安祿山 / An Lushan
- **Filename:** `an-lushan.jpg`
- **Date (HKT):** `2026-12-28 19:26 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Heavy-set, cunning Tang frontier military governor An Lushan (50s), broad round heavy face with distinct Sogdian-Turkic features, thick bushy beard and mustache, shrewd squinting eyes, dark hair under a heavy frontier cap or bare-headed with braided side locks, wearing ornate frontier Tang gilded iron lamellar armour with a thick dark fur collar, facing slightly left. Cold brooding northern frontier twilight haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his head so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on armour/flags/background, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 35. `public/images/figures/guo-ziyi.jpg` — 郭子儀 / Guo Ziyi
- **Filename:** `guo-ziyi.jpg`
- **Date (HKT):** `2026-12-28 19:26 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.24)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Steadfast veteran Tang general Guo Ziyi (50s–60s), weathered noble steady face, strong jaw, neat silver-grey trimmed beard and mustache, wearing a polished Tang iron helmet-cap or high grey-streaked topknot with bronze pin, dressed in gleaming bright-iron Tang mingguang breastplate armour (with twin round polished chest discs) worn over a deep navy-and-red commander's cloak, facing slightly right. Smoky muted autumn battlefield sky haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his head so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on armour/flags/background, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 36. `public/images/figures/zhang-xun.jpg` — 張巡 / Zhang Xun
- **Filename:** `zhang-xun.jpg`
- **Date (HKT):** `2026-12-28 19:26 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`, no reference images) → Pillow `480×600` baseline JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Fierce, unyielding Tang Suiyang defender Zhang Xun (40s), gaunt weathered smoke-smudged face, blazing resolute eyes, scruffy dark beard and mustache, windswept dark hair tied tightly with a frayed cloth band, wearing battle-scarred dark iron lamellar armour over torn dark robes, facing slightly left. Dark siege smoke billowing with drifting warm fire embers glowing behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his hair so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on armour/flags/background, NO English labels, NO watermarks, NO borders, NO panel frames.
```
