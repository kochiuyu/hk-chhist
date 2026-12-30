# S2 Historical Figure Portraits — Prompt Log

- **Spec:** [`s2-portraits-spec.md`](./s2-portraits-spec.md) (Batches 1–5, 38 portraits)
- **Date (HKT):** `2026-12-30` (UTC+8)
- **Output Path:** `public/images/figures/<id>.jpg` (`480×600` px, 4:5 vertical baseline RGB JPEG, quality `90`)
- **Generator / Model:** Antigravity `generate_image` (`AspectRatio: "3:4"`, text-to-image, no reference images)
- **Style Reference:** Matched to [`s1-prompts-log.md`](./s1-prompts-log.md) (PR #12 unified Hong Kong manhua `港漫` ink-wash style), [`s1-existing-14-prompts-log.md`](./s1-existing-14-prompts-log.md), [`s1-wave2-prompts-log.md`](./s1-wave2-prompts-log.md), [`s1-wave3-prompts-log.md`](./s1-wave3-prompts-log.md), and [`s1-wave4-prompts-log.md`](./s1-wave4-prompts-log.md)
- **Post-Processing:** Python Pillow — `ImageOps.fit(img.convert("RGB"), (480, 600), method=Image.Resampling.LANCZOS, centering=(0.5, cy))`, saved as baseline JPEG (`quality=90, optimize=True, progressive=False`).

---

## Batch 1: 五代與宋 (Five Dynasties & Song) — 9 Portraits

### 1. `public/images/figures/zhao-kuangyin.jpg` — 趙匡胤（宋太祖） / Zhao Kuangyin (Song Taizu)
- **Filename:** `zhao-kuangyin.jpg`
- **Date (HKT):** `2026-12-30 08:33 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Founding Northern Song emperor Zhao Kuangyin (40s), broad resolute martial face, steady commanding eyes, neat dark full beard, wearing the iconic black Song imperial long-winged zhanjiao futou gauze cap with straight horizontal stiff wings (well inside the frame with generous side and top margin), dressed in a warm ochre-yellow plain dragon-free Song imperial round-collar robe (panlingpao) over a pale ivory inner collar, facing slightly right. Soft dawn haze outside a distant Kaifeng camp-palace wall behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 2. `public/images/figures/zhou-shizong.jpg` — 後周世宗 / Emperor Shizong of Later Zhou
- **Filename:** `zhou-shizong.jpg`
- **Date (HKT):** `2026-12-30 08:33 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.14)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Energetic Later Zhou martial ruler Emperor Shizong Chai Rong (30s), sharp intense eyes, firm strong jaw, short neatly trimmed black beard, wearing a Five Dynasties iron war helmet with bronze rim and modest dark crest, dressed in heavy dark-steel and deep crimson lamellar battle armour with a windblown crimson shoulder cloak, facing slightly left. Atmospheric Gaoping highland dusk sky behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 3. `public/images/figures/li-yu.jpg` — 李煜 / Li Yu
- **Filename:** `li-yu.jpg`
- **Date (HKT):** `2026-12-30 08:33 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Southern Tang poet-king Li Yu (late 30s to early 40s), refined melancholic oval face, delicate arched brows, sparse slim moustache and short goatee, wearing a soft dark silk Five Dynasties scholar-king cap (no winged Song futou), dressed in flowing pale muted plum-and-ivory silk cross-collar robes, holding a completely blank unfolded plain paper scroll with zero ink strokes or writing, facing slightly right. Cool mist over a quiet Jinling river pavilion behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 4. `public/images/figures/qian-chu.jpg` — 錢俶 / Qian Chu
- **Filename:** `qian-chu.jpg`
- **Date (HKT):** `2026-12-30 08:33 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.16)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Pragmatic final king of Wuyue Qian Chu (late 40s to 50s), composed slightly fuller face, calm diplomatic eyes, neat trimmed salt-and-pepper beard, wearing a dignified Wuyue royal black gauze cap with short rounded fins, dressed in muted celadon-jade and warm bronze silk robes with a plain uncarved jade belt clasp, facing slightly left. Misty Hangzhou West Lake water and distant hills behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 5. `public/images/figures/wang-anshi.jpg` — 王安石 / Wang Anshi
- **Filename:** `wang-anshi.jpg`
- **Date (HKT):** `2026-12-30 08:33 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Determined Northern Song reformer Wang Anshi (late 40s to 50s), lean gaunt intense face with pronounced cheekbones, slightly weathered skin, unkempt sparse dark beard, wearing a dark Song long-winged zhanjiao futou official cap (fitted well inside the frame margins), dressed in an austere slate-grey-and-charcoal official round-collar robe with a plain dark belt, holding a tied bundle of completely blank uninscribed plain policy paper slips, facing slightly right. Cool overcast Kaifeng secretariat daylight behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 6. `public/images/figures/yue-fei.jpg` — 岳飛 / Yue Fei
- **Filename:** `yue-fei.jpg`
- **Date (HKT):** `2026-12-30 08:34 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.12)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Iconic Southern Song general Yue Fei (30s), heroic square-jawed determined face, deep noble brows, clean-shaven chin with very light neat dark moustache, wearing a Song crested iron-and-bronze war helmet with subtle crimson plume, dressed in bright-steel-and-muted-teal Song mountain-pattern shanwenjia scale armour with a deep crimson commander cloak, gloved hand resting near sword hilt, facing slightly left. Misty Yangtze-north ridge haze behind him. Classroom-safe, zero blood, zero tattoos, zero writing. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 7. `public/images/figures/fan-zhongyan.jpg` — 范仲淹 / Fan Zhongyan
- **Filename:** `fan-zhongyan.jpg`
- **Date (HKT):** `2026-12-30 08:34 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Frontier-seasoned Northern Song scholar-official Fan Zhongyan (50s), weathered noble angular face, resolute wise eyes, neat grey-streaked beard and moustache, wearing a black Song long-winged zhanjiao futou official cap (fitted well inside the frame margins), dressed in a deep muted indigo-and-ochre official round-collar robe with a subtle wool-lined travel collar hinting at Yanzhou border duty, holding a plain unlabelled ivory audience tablet (hu) with zero carvings, facing slightly right. Crisp northern dawn rampart haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 8. `public/images/figures/sima-guang.jpg` — 司馬光 / Sima Guang
- **Filename:** `sima-guang.jpg`
- **Date (HKT):** `2026-12-30 08:34 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Upright Northern Song historian and conservative chancellor Sima Guang (late 50s to 60s), broader calm thoughtful face, gentle wise eyes, longer neatly groomed grey-white beard and moustache, wearing a black Song long-winged zhanjiao futou official cap (fitted well inside the frame margins), dressed in a warm muted burgundy-brown official round-collar robe over a cream inner collar, holding a thick bound completely blank plain cloth-covered manuscript volume with zero title or writing, facing slightly left. Quiet Luoyang lamplit archive shelves haze behind him (zero readable spines or calligraphy). Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 9. `public/images/figures/wen-tianxiang.jpg` — 文天祥 / Wen Tianxiang
- **Filename:** `wen-tianxiang.jpg`
- **Date (HKT):** `2026-12-30 08:34 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.16)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Unyielding late Southern Song loyalist minister and poet Wen Tianxiang (40s), slender resolute face with quiet sorrow and steel in the eyes, neat dark beard touched with early grey, wearing a slightly windblown dark Song soft silk scholar cap (no stiff long wings), dressed in a muted ink-blue robe and tattered ochre traveller cloak draped over faded crimson court lining, facing slightly right. Cool misty sea haze of the Pearl River estuary behind him. Classroom-safe, no chains, no ropes, no blood, no gore. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

---

## Batch 2: 元 (Mongol Empire & Yuan) — 4 Portraits

### 10. `public/images/figures/kublai.jpg` — 忽必烈（元世祖） / Kublai Khan (Yuan Shizu)
- **Filename:** `kublai.jpg`
- **Date (HKT):** `2026-12-30 08:35 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.14)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Founding Yuan emperor Kublai Khan (late 50s to 60s), broad solid mature face, dignified hooded eyes, neat white-flecked moustache and small pointed chin beard, wearing a white-and-sable-trimmed Mongol imperial court cap (mahala) with a modest plain pearl-and-gold finial and zero text or symbols, dressed in a warm ivory-white and muted gold jisun silk court robe with a rich sable fur collar, facing slightly right. Calm sunlit Dadu marble palace-terrace eaves haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 11. `public/images/figures/temujin.jpg` — 鐵木真 / Temujin
- **Filename:** `temujin.jpg`
- **Date (HKT):** `2026-12-30 08:36 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.16)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Unifier of the Mongol tribes Temujin (late 40s to 50s), wind-bronzed rugged angular face, intense piercing gaze, sweeping dark reddish-brown-to-black moustache and forked beard, wearing a conical Mongol iron-and-leather lamellar helmet with fur earflaps and dark braided hair visible below, dressed in heavy dark bronze-brown leather-and-iron steppe lamellar armour with a thick wolf-fur shoulder mantle, facing slightly left. Sweeping windy steppe grassland horizon under dramatic ink-wash clouds behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 12. `public/images/figures/yelu-chucai.jpg` — 耶律楚材 / Yelü Chucai
- **Filename:** `yelu-chucai.jpg`
- **Date (HKT):** `2026-12-30 08:35 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.16)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Tall Khitan statesman serving the Mongol court Yelu Chucai (late 40s to 50s), dignified long oval face, calm wise observant eyes, remarkably long flowing black-and-silver beard reaching down onto his chest, wearing a tall dark silk Liao-Jin-derived statesman cap, dressed in a deep slate-blue and bronze-brown belted long robe with a plain leather satchel strap across his chest, holding a completely blank plain rolled paper tax register with zero text, facing slightly right. Crisp steppe-meets-northern-wall morning haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 13. `public/images/figures/guo-shoujing.jpg` — 郭守敬 / Guo Shoujing
- **Filename:** `guo-shoujing.jpg`
- **Date (HKT):** `2026-12-30 08:35 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Yuan astronomer and hydraulic engineer Guo Shoujing (late 50s to 60s), observant weathered Han scholarly face, focused calm eyes, neat medium-length salt-and-pepper beard, wearing a practical dark Yuan scholar cloth cap, dressed in muted ochre-olive and slate official robes, holding a completely plain smooth uninscribed bronze circular sighting ring with ZERO degree ticks, ZERO numerals, ZERO engravings, facing slightly left. Starlit dusk Dadu stone observatory terrace with faint canal mist behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

---

## Batch 3: 明 (Ming) — 10 Portraits

### 14. `public/images/figures/zhu-yuanzhang.jpg` — 朱元璋（明太祖） / Zhu Yuanzhang (Ming Taizu)
- **Filename:** `zhu-yuanzhang.jpg`
- **Date (HKT):** `2026-12-30 08:37 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.14)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Founding Ming emperor Zhu Yuanzhang Ming Taizu (late 50s to 60s), stern heavy craggy face, prominent square jaw and strong brow, austere grey-streaked full beard and moustache, dignified naturalistic historical portrait (NOT caricatured), wearing a black Ming yishanguan imperial crown with upward rear tabs (kept well inside the top margin), dressed in a deep golden-ochre plain dragon-free Ming imperial round-collar robe with subtle dark crimson piping, facing slightly right. Dramatic warm Nanjing palace eaves dusk behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 15. `public/images/figures/zhang-shicheng.jpg` — 張士誠 / Zhang Shicheng
- **Filename:** `zhang-shicheng.jpg`
- **Date (HKT):** `2026-12-30 08:37 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.16)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wealthy late-Yuan Jiangnan rebel ruler Zhang Shicheng (40s), rounder shrewd merchant-turned-lord face, observant calculating eyes, short neatly trimmed dark beard and moustache, wearing a rich late-Yuan dark brocade cap with a plain uncarved jade front clasp (NOT a Ming yishanguan crown), dressed in an opulent muted plum-and-teal silk robe lined with light fur trim peeking over subtle dark chainmail, facing slightly left. Misty Pingjiang canal town rooftops haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 16. `public/images/figures/xu-da.jpg` — 徐達 / Xu Da
- **Filename:** `xu-da.jpg`
- **Date (HKT):** `2026-12-30 08:37 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.14)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Chief early-Ming general Xu Da (late 40s to 50s), composed broad dependable military face, steady dark eyes, neatly trimmed full dark beard and moustache, wearing a Ming bronze-rimmed iron war helmet with a modest crimson tassel at the crown, dressed in heavy charcoal-iron-and-bronze brigandine armour over a deep rust-red battle tunic, facing slightly right. Northern campaign dust haze and a distant plain city wall silhouette behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 17. `public/images/figures/jianwen.jpg` — 建文帝 / Jianwen Emperor
- **Filename:** `jianwen.jpg`
- **Date (HKT):** `2026-12-30 08:38 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.14)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Young Ming Jianwen Emperor Zhu Yunwen (early 20s), smooth completely clean-shaven earnest youthful face, gentle anxious bright eyes, NO beard, NO moustache, wearing a tall black Ming yishanguan imperial crown with upward rear tabs (generous headroom above crown), dressed in a muted bright-gold and pale jade-trimmed plain dragon-free Ming imperial court robe, facing slightly left. Soft warm Nanjing morning palace colonnade light behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 18. `public/images/figures/zheng-he.jpg` — 鄭和 / Zheng He
- **Filename:** `zheng-he.jpg`
- **Date (HKT):** `2026-12-30 08:37 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.16)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Ming navigator and grand eunuch-admiral Zheng He (late 40s to 50s), dignified calm commanding face, sharp weathered eyes, COMPLETELY CLEAN-SHAVEN smooth chin and upper lip, NO beard, NO moustache, NO stubble, wearing an ornate dark crimson-and-gold Ming tall eunuch-envoy court hat (zero emblems or characters), dressed in a richly tailored deep crimson-and-slate-jade ceremonial voyage robe with a wide plain bronze-trimmed belt and sea cloak fluttering in breeze, holding a completely plain blank wooden-and-brass compass scroll case with zero markings or writing, facing slightly right. Misty sea harbour horizon with faint masts behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 19. `public/images/figures/yongle.jpg` — 明成祖（永樂帝） / Yongle Emperor (Ming Chengzu)
- **Filename:** `yongle.jpg`
- **Date (HKT):** `2026-12-30 08:38 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.14)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Ambitious Ming Yongle Emperor Zhu Di (50s), broad powerful imposing face, resolute penetrating gaze, thick glossy sculpted jet-black beard and moustache, wearing a black Ming yishanguan imperial crown with upward rear tabs (well inside top margin), dressed in a rich dark amber-gold and deep crimson plain dragon-free imperial court robe with a wide sable fur collar trim evoking northern Beijing, facing slightly left. Crisp golden dusk over northern imperial palace eaves behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 20. `public/images/figures/matteo-ricci.jpg` — 利瑪竇 / Matteo Ricci
- **Filename:** `matteo-ricci.jpg`
- **Date (HKT):** `2026-12-30 08:38 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Italian Jesuit missionary-scholar Matteo Ricci in late Ming China (late 40s to 50s), unmistakably European Caucasian features with slightly deeper-set hazel-brown eyes and a prominent nose bridge, full curly-textured brown-and-silver beard and moustache, wearing a tall dark silk Ming literati fangjin square cap, dressed in a muted slate-indigo and plum Ming scholar daopao wide-sleeved cross-collar robe, holding a completely plain unlabelled smooth wooden globe sphere with ZERO lines of text, ZERO letters, ZERO numerals, ZERO map labels, facing slightly right. Warm quiet Ming wooden library window daylight behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 21. `public/images/figures/yu-qian.jpg` — 于謙 / Yu Qian
- **Filename:** `yu-qian.jpg`
- **Date (HKT):** `2026-12-30 08:38 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.16)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Upright Ming Minister of War Yu Qian defending Beijing (50s), lean weathered resolute face, firm mouth, neat dark-grey beard and moustache, wearing a black Ming wushamao gauze official cap with horizontal oval wings (well inside frame margins), dressed in a deep scarlet-vermilion plain Ming official round-collar robe with a subtle dark windblown travel cloak thrown over his shoulders against northern wind, facing slightly left. Overcast Beijing stone battlement dusk behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 22. `public/images/figures/qi-jiguang.jpg` — 戚繼光 / Qi Jiguang
- **Filename:** `qi-jiguang.jpg`
- **Date (HKT):** `2026-12-30 08:38 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.14)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Celebrated Ming coastal and Great Wall general Qi Jiguang (late 40s to 50s), crisp angular weathered face, alert commanding eyes, distinctive neat dark moustache and pointed beard, wearing a Ming peaked steel helmet with bronze rim and subtle small finial, dressed in dark-blue-and-iron studded cloth brigandine armour (bumianjia) with a muted ochre scarf and subtle crimson trim, facing slightly right. Misty stone Great Wall watchtower and distant sea-wind horizon behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 23. `public/images/figures/zhang-juzheng.jpg` — 張居正 / Zhang Juzheng
- **Filename:** `zhang-juzheng.jpg`
- **Date (HKT):** `2026-12-30 08:38 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.16)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Commanding Ming Grand Secretary and reformer Zhang Juzheng (50s), sharp handsome intense face, stern analytical brows, long finely groomed dark beard streaked with silver, wearing a formal black Ming wushamao gauze official cap with horizontal wings (well inside frame margins), dressed in a dignified deep crimson-burgundy plain Ming ministerial round-collar robe with a plain uncarved jade belt ring, holding a plain tied completely blank fiscal ledger scroll with zero writing, facing slightly left. Quiet shadowed Forbidden City secretariat wooden colonnade light behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

---

## Batch 4: 清初盛世 (Early & High Qing) — 5 Portraits

### 24. `public/images/figures/kangxi.jpg` — 康熙帝 / Kangxi Emperor
- **Filename:** `kangxi.jpg`
- **Date (HKT):** `2026-12-30 08:40 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.14)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Long-reigning early Qing Kangxi Emperor (late 40s to 50s), lean intelligent watchful face with clean skin, slim dark moustache and neat small chin beard, subtle hint of Qing braided queue tucked behind shaved temples beneath a conical woven rattan summer imperial court hat with flowing crimson silk tassel and plain pearl-and-gold finial (zero emblems or characters), dressed in a warm ochre-gold plain Qing imperial jifu robe with folded horse-hoof cuffs (mati xiu) and muted dark piping (minimal abstract cloud border, zero dragons with text), facing slightly right. Clear sunlit northern imperial palace terrace haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 25. `public/images/figures/qianlong.jpg` — 乾隆帝 / Qianlong Emperor
- **Filename:** `qianlong.jpg`
- **Date (HKT):** `2026-12-30 08:40 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.14)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Late High Qing Qianlong Emperor (late 60s to 70s), fuller refined composed face with gentle dignified slight smile, neatly trimmed silver-white moustache and combed white chin beard, wearing a Qing winter court hat trimmed in dark fur with crimson silk fringe and plain pearl finial (zero text or symbols), dressed in a sumptuous warm amber-gold and muted sapphire-blue Qing imperial robe with horse-hoof cuffs (mati xiu) and plain silk court beads, facing slightly left. Soft glowing sunset over tranquil palace garden pavilion eaves behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 26. `public/images/figures/wu-sangui.jpg` — 吳三桂 / Wu Sangui
- **Filename:** `wu-sangui.jpg`
- **Date (HKT):** `2026-12-30 08:41 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.14)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Ming-to-Qing transition frontier warlord Wu Sangui (50s), hardened broad weathered face, wary calculating eyes, thick grizzled dark beard and moustache, wearing a Qing-era metal-rimmed iron battle helmet with fur ear-trim and modest plume (NO Ming wushamao), dressed in ornate dark bronze-and-deep-crimson studded heavy brigandine armour with a thick fur cape over his frontier tunic, facing slightly right. Windy misty Yunnan mountain pass backdrop behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 27. `public/images/figures/shi-lang.jpg` — 施琅 / Shi Lang
- **Filename:** `shi-lang.jpg`
- **Date (HKT):** `2026-12-30 08:40 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.14)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Qing Fujian naval admiral Shi Lang (late 50s to 60s), sun-darkened weathered coastal face, resolute squint against salt wind, sturdy grey-flecked beard and moustache, wearing a Qing conical dark iron naval war helmet with modest crimson fringe and steel chin guard (distinct from Wu Sangui's fur-trimmed mountain helmet), dressed in dark slate-indigo-and-bronze coastal brigandine armour and a weathered navy sea cloak fluttering in wind, facing slightly left. Turbulent misty Taiwan Strait ocean dawn haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 28. `public/images/figures/yongzheng.jpg` — 雍正帝 / Yongzheng Emperor
- **Filename:** `yongzheng.jpg`
- **Date (HKT):** `2026-12-30 08:40 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.14)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Meticulous diligent Qing Yongzheng Emperor (late 40s to 50s), noticeably narrower sharper face than Kangxi or Qianlong, intense focused arched brows, thin sculpted dark moustache and slim dark chin tuft, wearing a Qing winter dark sable-fur-trimmed court hat with crimson silk fringe and plain finial, dressed in a deeper royal-indigo-and-muted-gold formal Qing court robe with horse-hoof cuffs (mati xiu) and understated jade court beads, facing slightly right. Quiet cool lamplit imperial study interior haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

---

## Batch 5: 晚清內憂外患與改革 (Late Qing Crises & Reforms) — 10 Portraits

### 29. `public/images/figures/lin-zexu.jpg` — 林則徐 / Lin Zexu
- **Filename:** `lin-zexu.jpg`
- **Date (HKT):** `2026-12-30 08:43 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.14)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Upright Qing imperial commissioner Lin Zexu at Humen (50s), firm dignified round-square face, stern principled eyes, long neat dark-grey moustache and goatee, wearing a Qing conical woven official summer hat with crimson silk tassel and plain pearl finial, dressed in a dark navy-blue Qing ministerial robe with a plain understated square silk chest panel featuring ONLY abstract stylized wave lines (zero readable birds, emblems, or characters) and muted jade court beads, facing slightly right. Coastal Humen dusk with faint drifting white lime-pit smoke over misty water behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 30. `public/images/figures/hong-xiuquan.jpg` — 洪秀全 / Hong Xiuquan
- **Filename:** `hong-xiuquan.jpg`
- **Date (HKT):** `2026-12-30 08:43 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.14)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Taiping Heavenly Kingdom leader Hong Xiuquan (late 30s to early 40s), earnest intense oval face, slightly hollow cheeks, long neat dark beard and moustache, WEARING A FULL UNSHAVED HEAD OF THICK BLACK HAIR visible along the entire hairline, front temples, ears, and hanging long down the nape behind his neck — STRICTLY NO shaved Qing forehead, NO Qing braided queue — hair tied beneath a bold bright ochre-yellow and deep crimson wrapped Taiping silk headwrap turban, dressed in a bright ochre-yellow and deep crimson patterned traditional Han-style cross-collar Taiping robe with a wide crimson sash, facing slightly left. Smoky southern hillside haze behind him. Classroom-safe, zero religious text, zero slogans, zero emblems. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 31. `public/images/figures/li-hongzhang.jpg` — 李鴻章 / Li Hongzhang
- **Filename:** `li-hongzhang.jpg`
- **Date (HKT):** `2026-12-30 08:43 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.14)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Senior late-Qing statesman and diplomat Li Hongzhang (late 60s to 70s), notably tall lean lined face, shrewd tired observant eyes, distinctive wispy long white moustache and drooping white chin beard, wearing a Qing sable-fur-trimmed dark winter official cap with plain crystal finial and single plain peacock feather trailing behind (zero text or symbols), dressed in a muted ochre-yellow riding jacket (huang magua) with simple frog buttons over a deep slate-blue silk robe, facing slightly right. Muted misty diplomatic harbour dusk behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 32. `public/images/figures/chen-huacheng.jpg` — 陳化成 / Chen Huacheng
- **Filename:** `chen-huacheng.jpg`
- **Date (HKT):** `2026-12-30 08:51 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.80)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Elderly Qing naval commander Chen Huacheng defending Wusong fort (60s), deeply weathered heroic face, bushy white eyebrows, full white beard and moustache, wearing a Qing iron-and-cloth coastal battle helmet with a modest dark rim and small short plume, dressed in worn charcoal-grey and muted crimson studded brigandine armour, facing slightly left. Slightly zoomed-out chest-up framing with VERY GENEROUS empty sky headroom above the helmet and plume (at least 18 percent blank overcast sky above the highest tip of the plume so nothing comes close to the top edge). Dramatic overcast Yangtze-estuary fort rampart haze with faint drifting cannon smoke behind him. Classroom-safe, zero blood, zero gore, zero writing. Centred three-quarter portrait so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 33. `public/images/figures/zeng-guofan.jpg` — 曾國藩 / Zeng Guofan
- **Filename:** `zeng-guofan.jpg`
- **Date (HKT):** `2026-12-30 08:43 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.16)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Disciplined Hunan statesman and Xiang Army organizer Zeng Guofan (50s), broad square stern face, heavy thoughtful eyelids, thick salt-and-pepper moustache and medium full beard, wearing a simple understated black silk round Qing skullcap (guapimao, distinct from conical official court hats), dressed in an austere dark charcoal-indigo plain changshan robe and short dark sleeveless riding jacket (magua) with plain cloth frog buttons, facing slightly right. Quiet foggy riverside military study camp backdrop behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 34. `public/images/figures/deng-shichang.jpg` — 鄧世昌 / Deng Shichang
- **Filename:** `deng-shichang.jpg`
- **Date (HKT):** `2026-12-30 08:45 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.16)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Heroic late-Qing Beiyang Fleet naval captain Deng Shichang (40s), firm crisp handsome determined face, steady resolute gaze, neat trimmed dark moustache with clean-shaven chin, wearing a completely plain dark-navy Western-cut 1890s naval officer peaked visor cap with a plain smooth black band and ZERO cap badge, ZERO emblem, ZERO lettering, ZERO gold script, dressed in a plain dark-navy double-breasted high-collared wool naval tunic with simple smooth round brass buttons and plain cuffs (ZERO ship-name lettering, ZERO readable collar badges, ZERO medals), facing slightly left. Cool slate-blue Yellow Sea ocean mist and faint distant warship funnel smoke behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 35. `public/images/figures/kang-youwei.jpg` — 康有為 / Kang Youwei
- **Filename:** `kang-youwei.jpg`
- **Date (HKT):** `2026-12-30 08:44 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Senior 1898 Hundred Days reform leader Kang Youwei (40s), scholarly rounded-oval face, intense visionary eyes behind thin round wire-rimmed spectacles, neat short dark moustache and short beard, wearing an understated dark silk round Qing skullcap with queue tucked out of sight behind neck, dressed in a muted slate-and-brown traditional changshan robe under a short dark magua vest with plain frog buttons, holding a completely blank folded cream paper memorial sheet with zero ink or writing, facing slightly right. Cool Beijing courtyard wall dusk haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 36. `public/images/figures/zhang-zhidong.jpg` — 張之洞 / Zhang Zhidong
- **Filename:** `zhang-zhidong.jpg`
- **Date (HKT):** `2026-12-30 08:44 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.14)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Reform-minded late-Qing Viceroy of Huguang Zhang Zhidong (60s), lean narrow sharp-featured scholarly face, alert penetrating gaze, long slender silver-streaked beard and moustache, wearing a formal dark Qing winter official cap with dark fur brim and plain finial (no text or symbols), dressed in a deep slate-blue silk robe beneath a plain dark fur-trimmed riding jacket with simple cloth buttons, facing slightly left. Atmospheric hazy dusk with distant brick chimneys and subtle warm amber furnace glow evoking Hanyang ironworks behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 37. `public/images/figures/zhan-tianyou.jpg` — 詹天佑 / Zhan Tianyou
- **Filename:** `zhan-tianyou.jpg`
- **Date (HKT):** `2026-12-30 08:44 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Western-trained chief engineer of the Beijing-Zhangjiakou railway Zhan Tianyou (late 40s to 50s), practical calm tanned face, steady intelligent eyes, SHORT NEAT COMBED MODERN DARK HAIR (NO Qing queue, NO skullcap), tidy dark moustache with clean-shaven chin, dressed in a tailored charcoal-brown wool Western Edwardian suit coat, matching waistcoat, crisp white shirt collar, and plain dark silk tie, holding a rolled completely blank smooth cream drafting sheet with zero lines or text, facing slightly right. Misty stone mountain railway viaduct arch across hazy hills behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 38. `public/images/figures/liang-qichao.jpg` — 梁啟超 / Liang Qichao
- **Filename:** `liang-qichao.jpg`
- **Date (HKT):** `2026-12-30 08:45 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Young reformist thinker and journalist Liang Qichao (mid-20s), bright earnest slightly rounded youthful face, energetic clear eyes, COMPLETELY CLEAN-SHAVEN (NO beard, NO moustache, NO spectacles), neat short cropped modern dark hair (NO skullcap), dressed in a simple pale ochre-grey and slate-blue traditional changshan scholar robe, holding a folded completely blank plain unprinted cream broadsheet newspaper with ZERO masthead, ZERO columns, ZERO ink strokes, ZERO text, facing slightly left. Soft warm daylight through a quiet study window behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or crowds). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO numerals, NO insignia, NO emblems, NO symbols or writing on robes, hats, scrolls, books, maps, globes, tablets, banners, or uniforms, NO English labels, NO watermarks, NO borders, NO panel frames.
```
