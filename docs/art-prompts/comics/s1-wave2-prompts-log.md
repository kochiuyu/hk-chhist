# S1 Wave 2 Comic Panels — Prompt Log

- **Specs:** 14 Wave 2 comic specs under `docs/art-prompts/comics/<slug>.md` (listed in [`docs/art-prompts/README.md`](../README.md), strips `#16`–`#29`, 70 panels total)
- **Date (HKT):** `2026-12-29` (UTC+8)
- **Output Path:** `public/images/comics/<slug>/panel-01.jpg` … `panel-05.jpg` (`1152×864` px, 4:3 baseline RGB JPEG, quality `90`)
- **Generator / Model:** Antigravity `generate_image` (`AspectRatio: "4:3"`, image-conditioned with canonical portraits in `public/images/figures/<id>.jpg` via `ImagePaths`; `#21 mengtian-great-wall` references the refreshed `art/s1-refresh-14-portraits` commit `2bcb415` version of `qin-shi-huang.jpg` for unified HK manhua style)
- **Post-Processing:** Python Pillow `13.0.0` — `ImageOps.fit(img.convert("RGB"), (1152, 864), method=Image.Resampling.LANCZOS, centering=(0.5, 0.50))`, saved as baseline JPEG (`quality=90, optimize=True, progressive=False`).

---

## Strip 16: `pangeng-yin` — 盤庚遷殷（相傳約公元前 1300 年）

### `pangeng-yin/panel-01.jpg` — 屢遷之後 / After earlier moves
- **Slug / Filename:** `pangeng-yin` / `public/images/comics/pangeng-yin/panel-01.jpg`
- **Date (HKT):** `2026-12-29 10:54 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/pan-geng.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 atmospheric Shang dynasty council scene inside a rammed-earth palace hall, c. 1300 BCE: Pan Geng contemplating another capital relocation. Reference image: image 1 is mature Shang king Pan Geng (40s-50s, long oval face, calm persuasive wise eyes, short dark trimmed beard with grey strands, tall archaic Shang headdress simpler than Wu Ding's crown, muted ochre and deep charcoal-ink cross-collar ceremonial robes). Composition staging: LEFT / CENTRE-LEFT (x=14-42%, head strictly in middle band y=24-48%) stands Pan Geng gravely weighing his decision beside archaic bronze ritual vessels completely blank of inscriptions. RIGHT (x=54-88%, heads in middle band y=28-56%) sit or stand several Shang nobles and elders with varied ages, faces, beards, and modest ceremonial robes, some leaning forward uneasily (none resembling Pan Geng). Leave the top strip (y=0-16%) as open shadowed timber rafters and pale clay wall, keep upper-right corner (x=66-98%, y=8-28%) clear of faces, and keep lower-left margin quiet. STRICTLY NO text, NO Chinese characters, NO English letters, NO oracle inscriptions or symbols on bronze vessels, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `pangeng-yin/panel-02.jpg` — 勸說遷徙 / Urging the move
- **Slug / Filename:** `pangeng-yin` / `public/images/comics/pangeng-yin/panel-02.jpg`
- **Date (HKT):** `2026-12-29 10:54 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/pan-geng.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dramatic outdoor courtyard scene in an archaic Shang walled settlement, c. 1300 BCE: Pan Geng persistently urging reluctant nobles and households to move. Reference image: image 1 is mature Shang king Pan Geng (40s-50s, long oval face, calm persuasive wise eyes, short dark trimmed beard with grey strands, tall simple Shang headdress, muted ochre and deep charcoal-ink cross-collar robes). Composition staging: LEFT side (x=12-36%, head strictly in middle band y=24-48%) stands Pan Geng gesturing steadily as he appeals to the crowd. RIGHT side (x=48-90%, heads y=30-60%) gathers a crowd of hesitant Shang nobles, elderly men, women, and families standing near tied cloth bundles and wooden crates, showing reluctant worried expressions (all supporting figures varied in age, face, hair, and plain earth-toned garments; none copying Pan Geng). Open dusty courtyard floor in foreground. Leave the top strip (y=0-16%) and both upper corners (y=8-28%) as open pale overcast sky well above heads, and keep lower-left margin quiet. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on crates/scrolls/banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `pangeng-yin/panel-03.jpg` — 搬運家產 / Moving homes and stores
- **Slug / Filename:** `pangeng-yin` / `public/images/comics/pangeng-yin/panel-03.jpg`
- **Date (HKT):** `2026-12-29 10:54 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/pan-geng.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 epic outdoor migration scene, c. 1300 BCE: moving the Shang capital's households, goods, and stores toward a distant river. Reference image: image 1 is mature Shang king Pan Geng (40s-50s, long oval face, short grey-streaked dark beard, tall simple Shang headdress, muted ochre and charcoal-ink cross-collar robes). Composition staging: LEFT side (x=12-34%, head strictly in middle band y=24-48%) stands or walks Pan Geng overseeing the moving column. CENTRE and RIGHT (x=36-92%, y=34-76%) stretches a dusty procession of wooden ox-carts piled high with woven baskets, cloth bundles, timber, and plain pottery jars, accompanied by Shang porters and families heading toward a wide misty river winding across the far distance. All porters and travellers have varied ages, faces, and humble coarse garments (none resembling Pan Geng). Leave the top strip (y=0-16%) and upper-left sky (y=8-28%) as open pale hazy sky, and keep lower-left margin quiet. STRICTLY NO text, NO Chinese characters, NO English letters, NO labelled maps, NO writing on banners or carts, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `pangeng-yin/panel-04.jpg` — 渡河營建 / Crossing and building
- **Slug / Filename:** `pangeng-yin` / `public/images/comics/pangeng-yin/panel-04.jpg`
- **Date (HKT):** `2026-12-29 10:54 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/pan-geng.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 outdoor construction scene along the Huan River valley, c. 1300 BCE: crossing the river and building new rammed-earth foundations for Yin. Reference image: image 1 is mature Shang king Pan Geng (40s-50s, long oval face, short grey-streaked dark beard, tall simple Shang headdress, muted ochre and charcoal-ink cross-collar robes). Composition staging: LEFT side (x=12-34%, head strictly in middle band y=24-48%) stands Pan Geng watching new wooden-formwork rammed-earth wall foundations rising. RIGHT side and centre (x=40-92%, y=32-74%) show crews of Shang labourers pounding earth inside timber shuttering with wooden rammers and carrying woven baskets of soil, with the wide Huan River valley and low green hills sweeping into misty distance (all builders varied in age, face, and simple tunics). Leave the top strip (y=0-16%) and upper-right sky (x=66-98%, y=8-28%) as open pale morning sky, and keep lower-left margin quiet. STRICTLY NO text, NO Chinese characters, NO English letters, NO signs or museum labels, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `pangeng-yin/panel-05.jpg` — 殷墟證據 / Later evidence at Yinxu
- **Slug / Filename:** `pangeng-yin` / `public/images/comics/pangeng-yin/panel-05.jpg`
- **Date (HKT):** `2026-12-29 10:54 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 atmospheric landscape-archaeology scene evoking late Shang remains at Yinxu by the Huan River: quiet exposed rammed-earth palace terrace foundations, low excavated foundation pits, ancient clay crucibles and broken bronze-casting mould fragments near weathered workshop earthworks in the foreground, and misty winding river banks fading into pale parchment sky. No living figures needed, timeless painterly historical illustration (NO modern fences, NO modern buildings, NO signs, NO visitors). Composition staging: CENTRE holds the broad stepped rammed-earth foundation lines and bronze workshop debris; LEFT and RIGHT edges remain quiet sloping earth and soft reeds. Leave the entire top strip (y=0-16%) as calm pale river mist and dawn sky, and keep the bottom strip (y=80-100%) quiet earth margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO captions, NO museum plaques, NO speech bubbles, NO narration boxes, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 17: `fenghuo-eastern-zhou` — 烽火戲諸侯與平王東遷（公元前 771–770 年）

### `fenghuo-eastern-zhou/panel-01.jpg` — 改立太子 / Changing the heir
- **Slug / Filename:** `fenghuo-eastern-zhou` / `public/images/comics/fenghuo-eastern-zhou/panel-01.jpg`
- **Date (HKT):** `2026-12-29 10:55 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/king-you-zhou.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 tense night-palace court scene at Haojing, late Western Zhou (c. 770s BCE): King You changes the heir, dividing the royal court. Reference image: image 1 is tense late Western Zhou King You (30s-40s, thin dark moustache, tall formal mian crown with jade beads, deep crimson-and-black court robes). Composition staging: LEFT / CENTRE-LEFT (x=14-42%, head strictly in middle band y=24-48%) sits or stands King You sternly on a raised timber dais flanked by bronze braziers. RIGHT (x=54-88%, heads y=28-56%) stand divided courtiers and Shen envoys in muted Zhou robes arguing or turning away uneasily (varied ages, faces, beards, distinct caps; none resembling King You). Dim lantern-lit night-palace haze. Leave top strip (y=0-16%) as open shadowed rafters and dark palace wall, upper-right corner (x=66-98%, y=8-28%) clear of faces, lower-left margin quiet. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on slips/plaques/banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `fenghuo-eastern-zhou/panel-02.jpg` — 烽火故事 / The later beacon story
- **Slug / Filename:** `fenghuo-eastern-zhou` / `public/images/comics/fenghuo-eastern-zhou/panel-02.jpg`
- **Date (HKT):** `2026-12-29 10:55 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/king-you-zhou.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 atmospheric dusk-to-night mountain ridge scene illustrating the later beacon-fire story of Western Zhou: falsely lit warning fires atop hillside stone beacon towers. Reference image: image 1 is King You of Zhou (30s-40s, thin moustache, tall mian crown, crimson-and-black robes). Composition staging: LEFT side (x=12-34%, head strictly in middle band y=24-48%) stands King You watching smugly or tensely from a stone terrace balustrade. CENTRE (x=38-66%) rises a chain of hillside stone beacon towers sending tall orange fire plumes and dark smoke into the twilight sky. RIGHT distance (x=68-92%, y=46-72%) shows small rushing chariots and confused regional lords with plain blank banners arriving on the winding road below to an empty alarm (varied distant figures, none resembling King You). Leave the entire top strip (y=0-16%) and upper corners (y=8-28%) as open dark indigo-slate night sky, keep lower-left margin quiet. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `fenghuo-eastern-zhou/panel-03.jpg` — 鎬京失守 / Haojing falls
- **Slug / Filename:** `fenghuo-eastern-zhou` / `public/images/comics/fenghuo-eastern-zhou/panel-03.jpg`
- **Date (HKT):** `2026-12-29 10:55 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/king-you-zhou.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dramatic classroom-safe historical siege scene, 771 BCE: the fall of Haojing as Shen and Quanrong attackers breach the western capital gates (NO graphic violence, NO blood, NO gore). Reference image: image 1 is King You of Zhou (30s-40s, thin moustache, tall mian crown slightly askew, crimson-and-black robes). Composition staging: LEFT foreground/midground (x=12-38%, head strictly in middle band y=26-52%) stands King You looking back startled amid drifting smoke as guards retreat at the breached rammed-earth gate. CENTRE and RIGHT (x=42-92%) show incoming steppe Quanrong horsemen wearing fur-trimmed leather coats and Shen troops with completely blank cloth banners pushing through rising smoke across the western capital walls and glowing dusk firelight. All soldiers varied in face, beard, and dress (distinct from King You). Leave top strip (y=0-16%) and upper-right (x=66-98%, y=8-28%) as open smoky dusk sky, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `fenghuo-eastern-zhou/panel-04.jpg` — 諸侯護送 / Lords escort the court
- **Slug / Filename:** `fenghuo-eastern-zhou` / `public/images/comics/fenghuo-eastern-zhou/panel-04.jpg`
- **Date (HKT):** `2026-12-29 10:55 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/king-ping-zhou.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dramatic dawn road-march scene, 770 BCE: young King Ping of Zhou escorted east by allied feudal lords after the fall of Haojing. Reference image: image 1 is younger travel-worn King Ping of Zhou (20s, clean-shaven or sparse youthful face, simpler royal cap, muted jade-and-cream robes under a dusty travelling cloak — unmistakably younger and simpler than King You). Composition staging: LEFT / CENTRE-LEFT (x=14-42%, head strictly in middle band y=24-48%) walks or rides young King Ping on a dusty valley road at dawn looking solemnly eastward. RIGHT (x=50-92%, heads y=30-62%) accompany armoured regional feudal lords, wooden supply carts, and cavalry escorts with plain blank cloth pennants (varied faces, ages, helmets; none resembling King Ping). Rising morning dust and low misty ridges behind. Leave top strip (y=0-16%) and upper-left/upper-right corners (y=8-28%) as open pale dawn sky, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on pennants or carts, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `fenghuo-eastern-zhou/panel-05.jpg` — 東遷洛邑 / Capital at Luoyi
- **Slug / Filename:** `fenghuo-eastern-zhou` / `public/images/comics/fenghuo-eastern-zhou/panel-05.jpg`
- **Date (HKT):** `2026-12-29 10:55 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/king-ping-zhou.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 poignant arrival scene at Luoyi, 770 BCE: King Ping moving the diminished royal court into the eastern capital marking the start of Eastern Zhou. Reference image: image 1 is younger travel-worn King Ping of Zhou (20s, simpler royal cap, muted jade-and-cream robes under a dusty travelling cloak). Composition staging: LEFT / CENTRE-LEFT (x=14-40%, head strictly in middle band y=24-48%) stands King Ping entering through the modest rammed-earth city gate of Luoyi with a few weary remaining officials. RIGHT (x=48-92%) opens onto the serene misty Luo River valley, thatched homes, and modest welcoming townsfolk standing quietly beside the road (varied ages, faces, plain garments; none resembling King Ping). Calm open sky and muted distant hills. Leave top strip (y=0-16%) and upper-right sky (x=66-98%, y=8-28%) clear of heads, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO signs on gate plaques or banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 18: `goujian-perseverance` — 越王勾踐臥薪嘗膽（公元前 494–473 年）

### `goujian-perseverance/panel-01.jpg` — 會稽之困 / Trapped at Kuaiji
- **Slug / Filename:** `goujian-perseverance` / `public/images/comics/goujian-perseverance/panel-01.jpg`
- **Date (HKT):** `2026-12-29 10:56 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/goujian.jpg`, `public/images/figures/fuchai.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dramatic Spring and Autumn southern hills standoff, 494 BCE: King Fuchai of Wu traps King Goujian of Yue at Kuaiji (classroom-safe, no gore). Reference images: image 1 is lean weathered Yue king Goujian (short dark beard, practical dark cap, teal-and-ochre southern Yue robes); image 2 is proud broader-faced Wu king Fuchai (groomed fuller dark beard, ornate golden-indigo crown-cap, rich indigo-and-gold brocade robes). Composition staging: LEFT side (x=12-36%, head strictly in middle band y=26-50%) stands weary defeated Goujian on rocky hillside slopes of Mount Kuaiji surrounded by a few tired Yue guards in lighter teal/brown gear. RIGHT side (x=62-88%, head strictly in middle band y=24-48%) stands victorious Fuchai flanked by well-armoured Wu troops carrying plain blank indigo banners. Misty southern green ridges in background. Leave top strip (y=0-16%) and upper corners (y=8-28%) as open pale misty sky, quiet lower-left/lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `goujian-perseverance/panel-02.jpg` — 入吳服役 / Service in Wu
- **Slug / Filename:** `goujian-perseverance` / `public/images/comics/goujian-perseverance/panel-02.jpg`
- **Date (HKT):** `2026-12-29 10:56 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/goujian.jpg`, `public/images/figures/fuchai.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 tense interior palace dusk scene in the State of Wu: defeated Goujian enduring humble service to preserve Yue while Fuchai watches imperiously. Reference images: image 1 is lean weathered Goujian (same face and short beard, NOW wearing humble coarse grey-brown servant-like cross-collar robes and plain cloth cap, head bowed with quiet steel in his eyes); image 2 is proud broader-faced Fuchai (same groomed beard, ornate cap, rich indigo-and-gold brocade robes seated elevated on the palace dais). Composition staging: LEFT side (x=14-38%, head in middle band y=30-56%) stands or kneels Goujian respectfully holding a plain bronze tray/bridle or folded cloth. RIGHT side (x=60-88%, head in middle band y=24-48%) sits proud Fuchai looking down calmly, attended by varied Wu palace servants in modest caps (distinct from both kings). Leave top strip (y=0-16%) as shadowed wooden palace beams, upper-right (x=66-98%, y=8-28%) clear, quiet lower-left/lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `goujian-perseverance/panel-03.jpg` — 歸越生聚 / Return and rebuilding
- **Slug / Filename:** `goujian-perseverance` / `public/images/comics/goujian-perseverance/panel-03.jpg`
- **Date (HKT):** `2026-12-29 10:56 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/goujian.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 evocative southern river-and-reed scene in the State of Yue: Goujian returning home and patiently rebuilding agricultural and military strength (subtle endurance motif: a hanging dark dried gall bladder sac beside a modest thatched shelter near fields, no text). Reference image: image 1 is lean weathered Yue king Goujian (short beard, practical cap, teal-and-ochre Yue robes). Composition staging: LEFT / CENTRE-LEFT (x=14-42%, head strictly in middle band y=24-48%) stands Goujian in practical teal robes among terraced wet rice fields, wooden river boats, and varied Yue farmers carrying grain sheaves. RIGHT side (x=54-92%) shows stacked granary stores of unmarked sacks and small disciplined Yue troops drilling with spears in misty training yards along reedy riverbanks. All extras varied in age, face, and simple dress (none copying Goujian). Leave top strip (y=0-16%) and upper-left/upper-right (y=8-28%) as open pale morning sky haze, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on sacks/banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `goujian-perseverance/panel-04.jpg` — 夫差北上 / Fuchai looks north
- **Slug / Filename:** `goujian-perseverance` / `public/images/comics/goujian-perseverance/panel-04.jpg`
- **Date (HKT):** `2026-12-29 10:56 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/fuchai.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sweeping river-and-road campaign scene: King Fuchai of Wu ambitiously marching north for hegemony while leaving his home river fleet stretched thin. Reference image: image 1 is proud broader-faced Wu king Fuchai (groomed dark beard, ornate golden-indigo cap, rich indigo-and-gold brocade over bronze armour). Composition staging: LEFT / CENTRE-LEFT (x=14-42%, head strictly in middle band y=24-48%) strides or rides Fuchai proudly northward at the head of marching Wu troops carrying plain blank indigo banners. RIGHT distance (x=54-92%) opens onto a wide misty southern river channel where only a sparse, thinned handful of wooden Wu war-boats remain guarding the home shore (varied distant soldiers, distinct from Fuchai). Leave top strip (y=0-16%) and upper-right sky (x=66-98%, y=8-28%) open pale sky, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `goujian-perseverance/panel-05.jpg` — 越滅吳 / Yue conquers Wu
- **Slug / Filename:** `goujian-perseverance` / `public/images/comics/goujian-perseverance/panel-05.jpg`
- **Date (HKT):** `2026-12-29 10:56 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/goujian.jpg`, `public/images/figures/fuchai.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 classroom-safe river-dusk victory scene, 473 BCE: Yue conquers Wu at the lower Yangzi capital (zero blood, zero gore, restrained historical dignity). Reference images: image 1 is lean weathered Yue king Goujian (short beard, practical cap, teal-and-ochre robes over bronze lamellar); image 2 is proud broader-faced Wu king Fuchai (same groomed beard, ornate cap askew, indigo-and-gold robes — weary and defeated). Composition staging: LEFT side (x=14-38%, head strictly in middle band y=24-48%) enters Goujian steadily with disciplined Yue spearmen holding completely blank teal cloth banners. RIGHT side (x=60-88%, head in middle band y=28-54%) kneels or stands defeated Fuchai among fallen plain blank indigo banners beside dusk river walls and rising smoke haze. All soldiers varied (none copying either king). Leave top strip (y=0-16%) and upper corners (y=8-28%) as open dramatic dusk clouds, quiet lower-left and lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 19: `hundred-schools` — 孔子周遊列國與百家爭鳴（春秋末至戰國）

### `hundred-schools/panel-01.jpg` — 孔子周遊 / Confucius travels
- **Slug / Filename:** `hundred-schools` / `public/images/comics/hundred-schools/panel-01.jpg`
- **Date (HKT):** `2026-12-29 10:57 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/confucius.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 Spring and Autumn roadside travel scene: Confucius travelling among feudal states teaching disciples benevolence and ritual. Reference image: image 1 is elderly Confucius (60s, long flowing grey-white beard, dark scholar cap, muted brown-and-cream cross-collar travelling robes, holding tied completely blank bamboo slips). Composition staging: LEFT / CENTRE-LEFT (x=14-42%, head strictly in middle band y=24-48%) walks or stands Confucius speaking earnestly beside a dusty road and wooden ox-carriage. RIGHT (x=52-90%, heads y=30-60%) gather five varied disciples (younger and middle-aged men, different faces, caps, and plain robes; none resembling Confucius) holding tied completely blank bamboo slip bundles. Distant ancient walled town and willow trees under pale sky. Leave top strip (y=0-16%) and upper-right sky (x=66-98%, y=8-28%) clear of heads, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on bamboo slips, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `hundred-schools/panel-02.jpg` — 教學傳仁 / Teaching in Lu
- **Slug / Filename:** `hundred-schools` / `public/images/comics/hundred-schools/panel-02.jpg`
- **Date (HKT):** `2026-12-29 10:57 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/confucius.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 serene Spring and Autumn teaching hall interior in Lu: Confucius instructing disciples who record lessons on blank bamboo slips. Reference image: image 1 is elderly Confucius (60s, long flowing grey-white beard, dark scholar cap, muted brown-and-cream cross-collar robes). Composition staging: CENTRE (x=34-66%, head strictly in middle band y=24-48%) sits Confucius calmly teaching from a low wooden mat beside a bronze oil lamp and plain blank slips. LEFT and RIGHT foreground/midground (x=8-32% and x=68-92%, heads y=34-64%) sit attentive disciples of varied ages, faces, hair, and muted robes writing with fine brushes on completely blank bamboo slip scrolls (zero characters visible). Quiet open timber hall walls behind them for clean overlays. Leave top strip (y=0-16%) and upper corners (y=8-28%) open shadowed wall/beams, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on bamboo slips or walls, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `hundred-schools/panel-03.jpg` — 孟子論民生 / Mencius on livelihoods
- **Slug / Filename:** `hundred-schools` / `public/images/comics/hundred-schools/panel-03.jpg`
- **Date (HKT):** `2026-12-29 10:57 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/mencius.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 Warring States royal audience chamber: Mencius earnestly advising an unnamed feudal king on stable livelihoods and farming seasons. Reference image: image 1 is Warring States Confucian thinker Mencius (40s-50s, rounder face, shorter neat grey-streaked beard, pale cloth scholar cap, muted slate-blue cross-collar travelling robes — clearly younger and rounder-faced than elderly Confucius). Composition staging: LEFT side (x=14-38%, head strictly in middle band y=24-48%) stands Mencius gesturing persuasively with open hand. RIGHT side (x=58-88%, head in middle band y=24-50%) sits an unnamed Warring States ruler (distinct square jaw, dark beard, royal jade-beaded cap, deep burgundy-ochre robes — clearly NOT Mencius or any other canonical king) listening thoughtfully behind a low lacquered table with plain blank wooden slips. Quiet palace pillars behind. Leave top strip (y=0-16%) and upper-right (x=66-98%, y=8-28%) clear of heads, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on slips/tablets, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `hundred-schools/panel-04.jpg` — 墨子非攻 / Mozi opposes aggression
- **Slug / Filename:** `hundred-schools` / `public/images/comics/hundred-schools/panel-04.jpg`
- **Date (HKT):** `2026-12-29 10:57 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/mozi.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dusk Warring States defensive-engineering scene on a city rampart: Mozi and Mohist followers preparing practical city defences (classroom-safe, no fighting or gore). Reference image: image 1 is austere Mohist teacher Mozi (sun-browned weathered lean face, short stubble/sparse beard, plain tied cloth head-wrap, coarse undyed hemp cross-collar robes, holding a plain blank wooden measuring rod — unmistakably different from silk-robed Confucians). Composition staging: LEFT side (x=12-36%, head strictly in middle band y=24-48%) stands Mozi holding his wooden measuring rod, pointing calmly toward the defensive works. RIGHT side (x=46-92%, y=30-74%) rises a rammed-earth and timber city wall with Mohist disciples of varied ages and faces preparing pulley hoists, timber shields, ladders, and blank wooden surveying tools in warm dusk glow (no labels on tools). Leave top strip (y=0-16%) and upper-left sky (x=2-34%, y=8-28%) as open pale dusk sky, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on banners or tools, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `hundred-schools/panel-05.jpg` — 百家爭鳴 / Many answers to disorder
- **Slug / Filename:** `hundred-schools` / `public/images/comics/hundred-schools/panel-05.jpg`
- **Date (HKT):** `2026-12-29 10:57 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/confucius.jpg`, `public/images/figures/mencius.jpg`, `public/images/figures/mozi.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 conceptual triptych composition separated ONLY by soft swirling misty ink-wash atmosphere (NO black panel dividing lines, NO frame borders!) showing three distinct thinkers from different eras answering disorder in their own ways (NOT meeting each other). Reference images: image 1 is elderly Confucius (60s, long grey-white beard, dark cap, warm brown-cream robes, blank bamboo slips); image 2 is Warring States Mencius (40s-50s, rounder face, shorter grey beard, pale cap, slate-blue robes); image 3 is austere Mozi (sun-browned face, plain cloth head-wrap, coarse undyed hemp robes, blank wooden measuring rod). Composition staging: LEFT third (x=6-30%, head in y=26-50%) stands Confucius before faint misty Spring-and-Autumn willow road & hall; soft cloud mist separates him from CENTRE third (x=37-63%, head in y=26-50%) where Mencius stands before faint misty Warring States palace silhouette; soft cloud mist separates him from RIGHT third (x=70-94%, head in y=26-50%) where Mozi stands before faint misty dusk city rampart. Unmistakably three different silhouettes, ages, faces, headwear, and palettes! Leave top strip (y=0-16%) and upper corners (y=8-28%) as calm pale parchment sky haze, and keep lower edge (y=78-100%) quiet for three nameplates. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 20: `dujiangyan-libing` — 李冰修築都江堰（約公元前 256 年）

### `dujiangyan-libing/panel-01.jpg` — 岷江水患 / Min River floods and drought
- **Slug / Filename:** `dujiangyan-libing` / `public/images/comics/dujiangyan-libing/panel-01.jpg`
- **Date (HKT):** `2026-12-29 11:01 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/li-bing.jpg` (optional distant ridge figure)
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 atmospheric split-contrast landscape scene of the Min River leaving misty rugged mountains for the Chengdu plain, c. 256 BCE: alternating floods and droughts before Dujiangyan. Composition staging: LEFT half (x=0-48%) shows rushing brown floodwater overflowing into muddy fields with worried Shu farmers rescuing woven baskets; RIGHT half (x=52-100%) shows cracked parched dry soil plots and withered crops under a dusty haze with struggling farmers. Towering mountain river gorge rises across the distant centre horizon. Optionally include a small distant figure of Qin Shu governor Li Bing (from image 1, black Qin cap, teal-grey robes) observing from a riverbank ridge. All Shu farmers varied in age, face, and simple tunics. Leave the top strip (y=0-16%) as open pale sky haze across the entire width, and keep the bottom strip (y=80-100%) quiet. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO dividing line between left and right, NO panel frames.
```

### `dujiangyan-libing/panel-02.jpg` — 李冰勘察 / Li Bing surveys the river
- **Slug / Filename:** `dujiangyan-libing` / `public/images/comics/dujiangyan-libing/panel-02.jpg`
- **Date (HKT):** `2026-12-29 11:01 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/li-bing.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 outdoor river-surveying scene beside the rushing Min River gorge in Shu, c. 256 BCE: governor Li Bing studying the water current and terrain. Reference image: image 1 is Qin governor of Shu Li Bing (40s-50s, weathered resolute face, short dark beard, black Qin official cap, muted teal-grey field robes, holding a wooden surveying staff and completely blank wooden tally). Composition staging: LEFT / CENTRE-LEFT (x=14-42%, head strictly in middle band y=24-48%) stands Li Bing firmly on the rocky riverbank studying the rushing gorge water, holding his surveying staff and blank wooden tally. RIGHT side (x=48-94%) sweeps into the dramatic Min River canyon emerging from forested cliffs, with a few Qin-Shu workmen standing nearby with bamboo measuring poles and ropes (varied ages, faces, humble work attire; none resembling Li Bing). Leave top strip (y=0-16%) and upper-right sky (x=66-98%, y=8-28%) as open pale sky, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO labelled maps or writing on tally, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `dujiangyan-libing/panel-03.jpg` — 分水魚嘴 / Splitting the river
- **Slug / Filename:** `dujiangyan-libing` / `public/images/comics/dujiangyan-libing/panel-03.jpg`
- **Date (HKT):** `2026-12-29 11:01 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/li-bing.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sweeping engineering-construction scene on the Min River, c. 256 BCE: building the fish-mouth dividing levee (Yuzui) out of woven bamboo gabion baskets filled with river boulders and timber tripods. Reference image: image 1 is Qin governor Li Bing (weathered face, short beard, black Qin cap, teal-grey field robes, surveying staff). Composition staging: LEFT side (x=10-32%, head strictly in middle band y=24-48%) stands Li Bing on the stone bank directing the work. CENTRE and RIGHT (x=34-94%, y=30-78%) dramatically show a tapered fish-mouth-shaped stone-and-bamboo levee island splitting the rushing turquoise-slate river into two clear curving channels (left outer channel and right inner irrigation channel), with crews of varied workmen carrying woven stone baskets and setting timber frames (no resemblance to Li Bing). Leave top strip (y=0-16%) and upper-right sky (x=66-98%, y=8-28%) open misty mountain sky, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO modern labels or concrete, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `dujiangyan-libing/panel-04.jpg` — 灌溉平原 / Watering the plain
- **Slug / Filename:** `dujiangyan-libing` / `public/images/comics/dujiangyan-libing/panel-04.jpg`
- **Date (HKT):** `2026-12-29 11:01 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/li-bing.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 serene sunlit agricultural scene on the fertile Chengdu plain, c. 256 BCE: diverted river water flowing cleanly through irrigation ditches into lush green fields. Reference image: image 1 is Qin governor Li Bing (weathered face, short beard, black Qin cap, teal-grey field robes, surveying staff). Composition staging: LEFT side (x=12-34%, head strictly in middle band y=24-48%) stands Li Bing calmly inspecting a branching earthen irrigation channel from a low embankment. CENTRE and RIGHT (x=38-94%) stretch lush terraced jade-green rice and grain fields watered by shimmering branching canals where varied Shu farmers open wooden sluice boards with hoes (distinct ages, faces, straw hats, plain garments). Distant misty mountains behind. Leave top strip (y=0-16%) and upper-right sky (x=66-98%, y=8-28%) as open pale sunlit sky, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `dujiangyan-libing/panel-05.jpg` — 後世維修 / Later maintenance
- **Slug / Filename:** `dujiangyan-libing` / `public/images/comics/dujiangyan-libing/panel-05.jpg`
- **Date (HKT):** `2026-12-29 11:01 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 serene timeless ink-wash panorama of the working Dujiangyan fish-mouth stone weir and curving irrigation channels nestled below misty forested western Sichuan peaks at dawn: clear flowing river splitting smoothly around the weathered stone-and-bamboo-basket dividing dike with small traditional timber maintenance frames and calm quiet grassy banks on both left and right edges. No modern concrete bridges, NO tourists, NO modern railings, NO signage — pure timeless historical-craftsmanship mood suggesting enduring upkeep across centuries (small distant figures dredging silt optional). Leave the entire top strip (y=0-16%) as calm pale misty sky, and keep bottom edge (y=80-100%) quiet water/bank margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO inscriptions carved on stones, NO plaques, NO speech bubbles, NO narration boxes, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 21: `mengtian-great-wall` — 蒙恬北擊匈奴與築長城（公元前 215–212 年）

### `mengtian-great-wall/panel-01.jpg` — 始皇北顧 / The emperor looks north
- **Slug / Filename:** `mengtian-great-wall` / `public/images/comics/mengtian-great-wall/panel-01.jpg`
- **Date (HKT):** `2026-12-29 11:04 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`, 2nd attempt `w2_mengtian_01_v2` removing background banner glyph) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/qin-shi-huang.jpg` (refreshed HK manhua version from `art/s1-refresh-14-portraits` commit `2bcb415`), `public/images/figures/meng-tian.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 imposing Qin imperial palace hall scene at Xianyang, c. 215 BCE: First Emperor Qin Shi Huang ordering veteran general Meng Tian north against the Xiongnu. Reference images: image 1 is Qin Shi Huang (40s, severe imperious face, black-and-gold imperial mianguan crown with jade beads, black-and-gold imperial dragon robes); image 2 is veteran Qin general Meng Tian (square weathered face, short dark beard, bronze helmet, dark iron lamellar armour, ochre commander cloak). Composition staging: LEFT side (x=12-38%, head strictly in middle band y=24-48%) sits Qin Shi Huang on his dark timber throne extending completely blank tied bamboo slips issuing the command. RIGHT side (x=60-88%, head strictly in middle band y=24-48%) kneels Meng Tian resolutely clasping fists in acceptance. Keep rear timber pillars completely bare — NO hanging flags, NO hanging banners, NO wall calligraphy, NO plaques anywhere in the hall! Small varied Xianyang officers stand in shadow behind. Leave top strip (y=0-16%) as shadowed palace rafters, upper corners (y=8-28%) clear, quiet lower-left and lower-right margins. STRICTLY NO text, NO Chinese characters, NO seal script, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `mengtian-great-wall/panel-02.jpg` — 收復河套 / Campaign in the Ordos
- **Slug / Filename:** `mengtian-great-wall` / `public/images/comics/mengtian-great-wall/panel-02.jpg`
- **Date (HKT):** `2026-12-29 11:04 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/meng-tian.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sweeping classroom-safe northern frontier campaign scene, 215 BCE: Meng Tian leading Qin troops to recover the Ordos grasslands along the Yellow River loop (no blood, no gore). Reference image: image 1 is veteran Qin commander Meng Tian (square weathered face, short beard, bronze helmet, iron lamellar armour, ochre cloak). Composition staging: LEFT / CENTRE-LEFT (x=14-42%, head strictly in middle band y=24-48%) stands or rides Meng Tian on a windswept loess ridge beside Qin infantry and cavalry carrying completely blank dark-charcoal/ochre cloth banners. RIGHT distance (x=52-94%) sweeps across the bending Yellow River loop and wide arid grasslands where small distant retreating steppe Xiongnu riders in fur hats and leather coats pull back northward (clearly distinct from Qin troops). Leave top strip (y=0-16%) and upper-right sky (x=66-98%, y=8-28%) open pale cold sky, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `mengtian-great-wall/panel-03.jpg` — 連接長城 / Linking the walls
- **Slug / Filename:** `mengtian-great-wall` / `public/images/comics/mengtian-great-wall/panel-03.jpg`
- **Date (HKT):** `2026-12-29 11:04 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/meng-tian.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 epic cold-frontier engineering scene, c. 215 BCE: Qin linking and extending rammed-earth and rough stone Great Wall segments along rugged northern mountain ridges. Reference image: image 1 is veteran Qin commander Meng Tian (square weathered face, short beard, bronze helmet, iron lamellar armour, ochre cloak). Composition staging: LEFT side (x=10-32%, head strictly in middle band y=24-48%) stands Meng Tian inspecting the wall line on a stone outcrop. CENTRE and RIGHT (x=36-94%, y=30-76%) show large crews of conscripted labourers carrying rough stones, earth baskets, and ramming wooden shuttering forms to connect earlier wall segments winding far along cold arid northern crests (varied ages, faces, rough padded hemp tunics; none resembling Meng Tian). Cold windswept overcast northern sky. Leave top strip (y=0-16%) and upper-left sky (x=2-34%, y=8-28%) clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `mengtian-great-wall/panel-04.jpg` — 開闢直道 / The Straight Road
- **Slug / Filename:** `mengtian-great-wall` / `public/images/comics/mengtian-great-wall/panel-04.jpg`
- **Date (HKT):** `2026-12-29 11:04 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/meng-tian.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 vast landscape-engineering scene, 212 BCE: cutting through loess hills and filling valleys to build the Qin Straight Road running north from Guanzhong toward Jiuyuan. Reference image: image 1 is veteran Qin commander Meng Tian (square weathered face, short beard, bronze helmet, iron lamellar armour, ochre cloak). Composition staging: LEFT side (x=12-34%, head strictly in middle band y=24-48%) stands Meng Tian overlooking a broad carved straight earthen roadbed. RIGHT side and centre (x=38-94%) show the wide arrow-straight packed-earth highway cutting dramatically across hills and filled ravines toward northern horizons, with road-building crews hauling dirt baskets and horse-mounted Qin couriers galloping down the finished lane (varied faces and work clothes; none resembling Meng Tian). Leave top strip (y=0-16%) and upper-right sky (x=66-98%, y=8-28%) open pale sky, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO milestones with writing, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `mengtian-great-wall/panel-05.jpg` — 戍守與徭役 / Garrison and labour
- **Slug / Filename:** `mengtian-great-wall` / `public/images/comics/mengtian-great-wall/panel-05.jpg`
- **Date (HKT):** `2026-12-29 11:04 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/meng-tian.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 solemn dusk frontier contrast scene (classroom-safe hardship, no gore): showing both the strategic defence and the heavy human cost of Qin frontier walls and garrisons. Reference image: image 1 is veteran Qin commander Meng Tian (square weathered face, short beard, bronze helmet, iron lamellar armour, ochre cloak). Composition staging: LEFT half (x=8-48%, lower-mid y=36-78%) shows weary thin conscripted labourers in plain coarse hemp clothes bent hauling heavy woven earth baskets and unmarked grain sacks up a windy slope under cold dusk light (varied worn faces, ages). RIGHT side (x=58-92%, head strictly in middle band y=24-48%) stands Meng Tian atop the completed rammed-earth stone wall parapet flanked by orderly Qin garrison spearmen keeping watch over the northern frontier haze. Leave top strip (y=0-16%) and upper corners (y=8-28%) open pale twilight sky, quiet lower-right margin for Meng Tian nameplate. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on sacks or banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 22: `dazexiang-uprising` — 陳勝吳廣大澤鄉起義（公元前 209 年） *(WIP: 3/5 panels; P2 & P4 pending quota reset)*

### `dazexiang-uprising/panel-01.jpg` — 赴漁陽 / Bound for Yuyang
- **Slug / Filename:** `dazexiang-uprising` / `public/images/comics/dazexiang-uprising/panel-01.jpg`
- **Date (HKT):** `2026-12-29 11:04 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/chen-sheng.jpg`, `public/images/figures/wu-guang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 gritty outdoor road-march scene, 209 BCE: Chen Sheng and Wu Guang leading poor Qin conscripts north along a muddy road toward Yuyang under gathering grey storm clouds. Reference images: image 1 is lean intense conscript Chen Sheng (late 20s-30s, sharp angular face, short stubble, dark damp cloth head-wrap, patched brown-ash labourer tunic); image 2 is broader heavier fellow commander Wu Guang (30s, wider square jaw, thicker brows, heavier stubble, rust-brown tunic under a coarse straw-and-cloth rain cloak). Composition staging: LEFT side (x=14-38%, head strictly in middle band y=24-48%) walks lean Chen Sheng glancing back urgently. RIGHT side (x=60-86%, head strictly in middle band y=24-48%) strides heavier Wu Guang holding a rough wooden staff. Between and behind them trudge varied ragged rain-damp conscripts carrying bedrolls and plain farming/camp gear (none copying either leader). Leave top strip (y=0-16%) and upper corners (y=8-28%) as open brooding overcast sky, quiet lower-left and lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on tallies/banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `dazexiang-uprising/panel-03.jpg` — 大澤鄉起事 / Rising at Dazexiang
- **Slug / Filename:** `dazexiang-uprising` / `public/images/comics/dazexiang-uprising/panel-03.jpg`
- **Date (HKT):** `2026-12-29 11:04 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/chen-sheng.jpg`, `public/images/figures/wu-guang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 electric night-rain uprising scene at Dazexiang, 209 BCE: both company commanders launching the revolt together before roaring campfires (classroom-safe, no blood, no slogans). Reference images: image 1 is lean intense Chen Sheng (angular face, wet cloth head-wrap, patched brown-ash tunic); image 2 is broader heavier Wu Guang (square jaw, thick brows, heavier stubble, rust-brown tunic and rain cloak). Composition staging: LEFT side (x=14-38%, head strictly in middle band y=24-48%) stands Chen Sheng elevated on a muddy bank raising his fist passionately as he speaks. RIGHT side (x=60-86%, head strictly in middle band y=24-48%) stands Wu Guang gripping a wooden pole beside him backing the call. Background and lower midground pack roaring conscripts raising bamboo poles, wooden staves, hoes, and completely blank ragged crimson/cloth banners under warm firelight and dark rain sky (all extras varied in age, face, and dress). Leave top strip (y=0-16%) and upper corners (y=8-28%) open smoky night sky, quiet lower-left/lower-right margins. STRICTLY NO text, NO Chinese characters, NO slogans on banners, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `dazexiang-uprising/panel-05.jpg` — 浪潮未止 / The wave continues
- **Slug / Filename:** `dazexiang-uprising` / `public/images/comics/dazexiang-uprising/panel-05.jpg`
- **Date (HKT):** `2026-12-29 11:04 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 atmospheric dusk panoramic scene after 209 BCE showing the anti-Qin wave spreading irreversibly across China even without its original two leaders (classroom-safe, NO corpses, NO deaths, NO gore). Composition staging: CENTRE and FOREGROUND (y=36-82%) show multiple separate rebel columns marching along branching dusty hill roads from every direction toward distant valleys, carrying wooden spears, staves, and completely blank ragged banners of muted crimson, ochre, and grey (all figures varied ordinary farmers and soldiers — NOT Chen Sheng or Wu Guang). BACKGROUND horizon shows small besieged dark Qin watchtowers and beacon smoke plumes flaring across mountain ridges under dramatic sunset clouds. Leave top strip (y=0-16%) and upper-left sky (x=2-34%, y=8-28%) open pale sunset-slate sky, quiet bottom strip (y=80-100%). STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```
