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

## Strip 22: `dazexiang-uprising` — 陳勝吳廣大澤鄉起義（公元前 209 年）

### `dazexiang-uprising/panel-01.jpg` — 赴漁陽 / Bound for Yuyang
- **Slug / Filename:** `dazexiang-uprising` / `public/images/comics/dazexiang-uprising/panel-01.jpg`
- **Date (HKT):** `2026-12-29 11:04 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/chen-sheng.jpg`, `public/images/figures/wu-guang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 gritty outdoor road-march scene, 209 BCE: Chen Sheng and Wu Guang leading poor Qin conscripts north along a muddy road toward Yuyang under gathering grey storm clouds. Reference images: image 1 is lean intense conscript Chen Sheng (late 20s-30s, sharp angular face, short stubble, dark damp cloth head-wrap, patched brown-ash labourer tunic); image 2 is broader heavier fellow commander Wu Guang (30s, wider square jaw, thicker brows, heavier stubble, rust-brown tunic under a coarse straw-and-cloth rain cloak). Composition staging: LEFT side (x=14-38%, head strictly in middle band y=24-48%) walks lean Chen Sheng glancing back urgently. RIGHT side (x=60-86%, head strictly in middle band y=24-48%) strides heavier Wu Guang holding a rough wooden staff. Between and behind them trudge varied ragged rain-damp conscripts carrying bedrolls and plain farming/camp gear (none copying either leader). Leave top strip (y=0-16%) and upper corners (y=8-28%) as open brooding overcast sky, quiet lower-left and lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on tallies/banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `dazexiang-uprising/panel-02.jpg` — 大澤遇雨 / Rain at Dazexiang
- **Slug / Filename:** `dazexiang-uprising` / `public/images/comics/dazexiang-uprising/panel-02.jpg`
- **Date (HKT):** `2026-12-29 14:08 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/chen-sheng.jpg`, `public/images/figures/wu-guang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dramatic torrential-rain marsh scene at Dazexiang, 209 BCE: heavy diagonal rain halts the conscript column beside flooded reed marshes, causing them to miss the strict Qin deadline. Reference images: image 1 is lean intense Chen Sheng (sharp angular face, wet cloth head-wrap, patched brown-ash tunic); image 2 is broader heavier Wu Guang (wider jaw, thicker brows, heavier stubble, rust-brown tunic under dark rain cloak). Composition staging: CENTRE (x=32-68%, both heads clearly visible and unmistakably distinct in middle band y=26-50%) stand Chen Sheng (left-centre) and Wu Guang (right-centre) soaked in slashing rain, exchanging grave tense glances over a flooded impassable mud road. Around and behind them huddle soaked varied conscripts sheltering under woven straw mats in reed-marsh gloom (distinct faces, none copying the two leaders). Leave top strip (y=0-16%) and upper-right (x=66-98%, y=8-28%) as dark stormy rain sky, quiet lower edge. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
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

### `dazexiang-uprising/panel-04.jpg` — 各地響應 / Revolts spread
- **Slug / Filename:** `dazexiang-uprising` / `public/images/comics/dazexiang-uprising/panel-04.jpg`
- **Date (HKT):** `2026-12-29 14:08 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/chen-sheng.jpg`, `public/images/figures/wu-guang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dynamic dual-focus historical spread blended smoothly by drifting mist/smoke (NO black dividing lines, NO panel frames): revolts spreading across former eastern states while Qin struggles to respond everywhere at once. Reference images: image 1 is lean angular Chen Sheng (wet cloth wrap replaced by simple dark band/bronze-trimmed rebel cloak over brown-ash tunic); image 2 is broader square-jawed Wu Guang (thick brows, stubble, rust-brown tunic and cloak). Composition staging: LEFT half (x=8-42%, head strictly in middle band y=24-48%) shows Chen Sheng proclaiming himself king atop earthen ramparts of Chen town amid cheering local rebels and blank cloth banners. RIGHT half (x=56-92%, head strictly in middle band y=26-50%) shows Wu Guang leading a marching rebel column westward along dusty hill roads carrying plain spears and blank banners. Soft swirling ink smoke blends the two theatres naturally. Leave top strip (y=0-16%) and upper corners (y=8-28%) open dramatic sky, quiet lower-left and lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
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

---

## Strip 23: `zhaojun-frontier` — 昭君出塞與漢匈和親（公元前 33 年）

### `zhaojun-frontier/panel-01.jpg` — 呼韓邪請親 / Huhanye seeks a marriage
- **Slug / Filename:** `zhaojun-frontier` / `public/images/comics/zhaojun-frontier/panel-01.jpg`
- **Date (HKT):** `2026-12-29 14:08 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/emperor-yuan-han.jpg`
- **Verbatim Prompt:**
```text
2D hand-drawn traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 formal Western Han audience hall interior at Chang'an, c. 33 BCE: after a Xiongnu split, an envoy from Huhanye requests Han support and a marriage alliance. Reference image: image 1 is milder Western Han Emperor Yuan (40s, oval scholarly face, neat short dark beard, formal flat-topped mianguan crown with jade beads, black-and-vermilion Han court robes). Composition staging: LEFT side (x=12-38%, head strictly in middle band y=24-48%) sits Emperor Yuan thoughtfully on a raised timber dais flanked by quiet palace pillars and bronze braziers. RIGHT side (x=58-88%, head in middle band y=26-52%) stands or bows an unnamed Xiongnu envoy (distinct steppe northern face, braided hair, fur-trimmed leather coat and felt boots — unmistakably NOT a Han courtier). Two smaller varied Han officials wait in rear shadow. Leave top strip (y=0-16%) as open dark hall rafters, upper-right (x=66-98%, y=8-28%) clear of faces, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on slips/plaques/banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `zhaojun-frontier/panel-02.jpg` — 宮中選定 / Zhaojun is chosen
- **Slug / Filename:** `zhaojun-frontier` / `public/images/comics/zhaojun-frontier/panel-02.jpg`
- **Date (HKT):** `2026-12-29 14:08 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/emperor-yuan-han.jpg`, `public/images/figures/wang-zhaojun.jpg`
- **Verbatim Prompt:**
```text
2D hand-drawn traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 quiet dignified Western Han palace court interior at Chang'an, 33 BCE: Emperor Yuan selects palace lady Wang Zhaojun for the northern marriage alliance. Reference images: image 1 is milder Western Han Emperor Yuan (40s, oval scholarly face, short dark beard, mianguan crown, black-and-vermilion court robes); image 2 is young Western Han palace lady Wang Zhaojun (late teens to early 20s, serene oval face, calm poised resolute gaze, high Han chignon with simple understated gold hairpins, pale-rose and muted indigo Han cross-collar shenyi silk robes). Composition staging: LEFT side (x=12-38%, head strictly in middle band y=24-48%) sits Emperor Yuan observing quietly behind a low lacquered table with completely blank silk scrolls. RIGHT side (x=60-86%, head strictly in middle band y=24-48%) stands Wang Zhaojun poised and composed facing slightly left. Two or three smaller varied Han palace attendants stand softly behind (different faces, simpler robes; none copying Wang Zhaojun). Leave top strip (y=0-16%) and upper corners (y=8-28%) as quiet pale palace wall/beams, quiet lower-left and lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on scrolls or screens, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `zhaojun-frontier/panel-03.jpg` — 長安出發 / Leaving Chang'an
- **Slug / Filename:** `zhaojun-frontier` / `public/images/comics/zhaojun-frontier/panel-03.jpg`
- **Date (HKT):** `2026-12-29 14:09 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`, 2nd attempt `w2_zhaojun_03_v2` for realistic human-to-carriage scale) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/wang-zhaojun.jpg`
- **Verbatim Prompt:**
```text
2D hand-drawn traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 poignant outdoor departure scene with realistic natural human-to-horse proportions, 33 BCE: Wang Zhaojun leaving Chang'an's northern gate with an imperial escort caravan along a dusty road. Reference image: image 1 is young Western Han lady Wang Zhaojun (serene oval face, poised resolute gaze, high Han chignon with simple understated gold hairpins, pale-rose and muted indigo Han shenyi robes under a warm dark-trimmed fur travelling cloak fastened across her shoulders). Composition staging: LEFT / CENTRE-LEFT (x=14-38%, head strictly in middle band y=28-50%) stands Wang Zhaojun FULL-BODY on the dusty road glancing back briefly toward the city before stepping into a realistically proportioned covered wooden Han horse carriage parked behind her (natural adult height, standing beside horses and varied Han escort soldiers holding plain blank cloth pennants — none copying Zhaojun). RIGHT distance (x=56-96%) shows the monumental rammed-earth city walls and timber gate tower of Chang'an receding in warm morning haze (gate plaque completely blank). Leave top strip (y=0-16%) and upper-left sky (x=2-34%, y=8-28%) open pale sky, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on gate plaques or banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `zhaojun-frontier/panel-04.jpg` — 塞外行程 / The frontier road
- **Slug / Filename:** `zhaojun-frontier` / `public/images/comics/zhaojun-frontier/panel-04.jpg`
- **Date (HKT):** `2026-12-29 14:08 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/wang-zhaojun.jpg`
- **Verbatim Prompt:**
```text
2D hand-drawn traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sweeping northern frontier steppe journey scene, 33 BCE: Wang Zhaojun travelling across windswept grasslands escorted by both Han and Xiongnu horsemen. Reference image: image 1 is young Western Han lady Wang Zhaojun (serene oval face, calm poised gaze, high Han chignon with simple gold hairpins, pale-rose and muted indigo Han robes under warm fur-trimmed dark travelling cloak). Composition staging: CENTRE (x=36-64%, head strictly in middle band y=26-50%) travels Zhaojun in calm dignity on a gentle horse along a winding dusty steppe trail with windswept cloak. LEFT rear trails a group of Han escort soldiers in Han helmets with plain blank crimson pennants; RIGHT ahead guide varied steppe Xiongnu horsemen in fur-lined coats and conical caps carrying plain blank dark pennants (two unmistakably distinct escort groups; no face copying Zhaojun). Vast rolling ochre steppe hills fading under a wide pale northern sky. Leave top strip (y=0-16%) and upper-right sky (x=66-98%, y=8-28%) open clear sky, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO poem calligraphy, NO writing on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `zhaojun-frontier/panel-05.jpg` — 和親之後 / After the marriage
- **Slug / Filename:** `zhaojun-frontier` / `public/images/comics/zhaojun-frontier/panel-05.jpg`
- **Date (HKT):** `2026-12-29 14:08 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/wang-zhaojun.jpg`
- **Verbatim Prompt:**
```text
2D hand-drawn traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 calm atmospheric steppe dusk scene after the 33 BCE marriage alliance: Wang Zhaojun in the northern camp alongside the unnamed Xiongnu ruler Huhanye, showing ongoing peaceful diplomatic contact while both sides remain armed and watchful. Reference image: image 1 is young Western Han lady Wang Zhaojun (serene oval face, composed dignified gaze, high Han chignon with simple gold hairpins, pale-rose and indigo Han robes with warm fur-trimmed cloak). Composition staging: LEFT side (x=14-38%, head strictly in middle band y=24-48%) stands Zhaojun calmly before distant Han escort tents and silk-loaded carts. RIGHT side (x=58-86%, head in middle band y=24-48%) stands the unnamed Xiongnu chieftain Huhanye (distinct mature steppe northern face, moustache and beard, fur-trimmed leather royal coat and ornate steppe hat — unmistakably distinct from Emperor Yuan and all Han figures) beside felt yurts, glowing campfires, and calm armed steppe horsemen with plain blank banners. Leave top strip (y=0-16%) and upper corners (y=8-28%) open muted dusk sky, quiet lower-left margin for Wang Zhaojun nameplate. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 24: `zhangheng-seismoscope` — 張衡發明候風地動儀（公元 132 年）

### `zhangheng-seismoscope/panel-01.jpg` — 觀測天象 / Watching the heavens
- **Slug / Filename:** `zhangheng-seismoscope` / `public/images/comics/zhangheng-seismoscope/panel-01.jpg`
- **Date (HKT):** `2026-12-29 14:11 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/zhang-heng.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 atmospheric twilight rooftop observatory scene in Eastern Han Luoyang: astronomer-scientist Zhang Heng studying the heavens with his bronze armillary sphere. Reference image: image 1 is Eastern Han scholar-official Zhang Heng (50s, thoughtful lined face, neat grey-streaked beard, black gauze jinxian guan cap, muted plum-and-grey layered robes — distinct from Cai Lun). Composition staging: LEFT / CENTRE-LEFT (x=14-44%, head strictly in middle band y=24-48%) stands Zhang Heng adjusting a gleaming multi-ring bronze armillary sphere mounted on a carved stone pedestal (rings are COMPLETELY SMOOTH BLANK BRONZE — ZERO numbers, ZERO degree ticks, ZERO star labels, ZERO inscriptions). One or two smaller varied observatory assistants hold blank lanterns or tools slightly behind. RIGHT side (x=54-96%) opens to a vast indigo dusk-to-night sky scattered with subtle hand-inked stars over quiet Luoyang tiled rooftops. Leave top strip (y=0-16%) and upper-right sky (x=66-98%, y=8-28%) open night sky, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `zhangheng-seismoscope/panel-02.jpg` — 籌思地動 / Thinking about distant quakes
- **Slug / Filename:** `zhangheng-seismoscope` / `public/images/comics/zhangheng-seismoscope/panel-02.jpg`
- **Date (HKT):** `2026-12-29 14:11 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/zhang-heng.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 warm lantern-lit Eastern Han bronze-casting and drafting workshop scene: Zhang Heng designing an instrument to detect distant earthquakes. Reference image: image 1 is Zhang Heng (50s, thoughtful lined face, neat grey-streaked beard, black gauze jinxian guan cap, muted plum-and-grey layered robes). Composition staging: CENTRE (x=32-66%, head strictly in middle band y=24-48%) stands or leans Zhang Heng over a sturdy wooden workbench covered with unmarked bronze pendulums, rods, castings, gears, and completely blank cream parchment sheets (ZERO text, ZERO numbers, ZERO labelled diagrams). LEFT and RIGHT rear midground show varied Eastern Han metalworkers tending glowing bronze-forge embers and smoothing moulds (different ages, faces, leather aprons; none resembling Zhang Heng). Leave top strip (y=0-16%) and upper-left (x=2-34%, y=8-28%) as quiet shadowed timber workshop wall/rafters, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on parchment or moulds, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `zhangheng-seismoscope/panel-03.jpg` — 候風地動儀 / The seismoscope
- **Slug / Filename:** `zhangheng-seismoscope` / `public/images/comics/zhangheng-seismoscope/panel-03.jpg`
- **Date (HKT):** `2026-12-29 14:11 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/zhang-heng.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 grand Eastern Han court hall demonstration scene, 132 CE: Zhang Heng presenting his finished bronze seismoscope (houfeng didong yi) to curious court observers. Reference image: image 1 is Zhang Heng (50s, thoughtful lined face, grey-streaked beard, black gauze jinxian guan cap, muted plum-and-grey layered robes). Composition staging: LEFT side (x=12-34%, head strictly in middle band y=24-48%) stands Zhang Heng proudly gesturing toward the instrument. CENTRE (x=38-68%, y=30-78%) showcases the iconic domed bronze urn-shaped seismoscope vessel resting on a low timber stand, ringed by eight sculpted bronze dragon heads curving outward above eight seated bronze toads looking upward with open mouths — surface of the bronze vessel is smooth or simple geometric bands ONLY, STRICTLY ZERO Chinese characters or inscriptions carved anywhere on the vessel! RIGHT rear (x=72-94%) stand varied amazed Han court officials watching (different faces, beards, caps, muted robes). Leave top strip (y=0-16%) and upper-right (x=66-98%, y=8-28%) open shadowed hall wall, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `zhangheng-seismoscope/panel-04.jpg` — 龍口吐珠 / A ball falls
- **Slug / Filename:** `zhangheng-seismoscope` / `public/images/comics/zhangheng-seismoscope/panel-04.jpg`
- **Date (HKT):** `2026-12-29 14:11 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/zhang-heng.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dramatic Eastern Han hall moment: a distant earthquake triggers the seismoscope as one bronze dragon mouth drops a bronze ball straight into the open mouth of the bronze toad directly beneath it. Reference image: image 1 is Zhang Heng (50s, lined face, grey-streaked beard, black gauze jinxian guan cap, muted plum-and-grey robes). Composition staging: LEFT side (x=12-34%, head strictly in middle band y=26-50%) stands Zhang Heng intently watching the dropped ball. CENTRE (x=38-68%, y=30-78%) prominently depicts the large bronze urn seismoscope in three-quarter close view — one side dragon jaw open, a gleaming bronze sphere mid-drop into the upturned open mouth of the bronze toad below, subtle radial ink-line motion cue around the falling ball (vessel surface smooth and simple geometric bands only, ZERO characters or inscriptions!). RIGHT rear (x=72-94%) shows two or three astonished Han officials leaning forward wide-eyed (varied faces, none matching Zhang Heng). Leave top strip (y=0-16%) and upper corners (y=8-28%) open quiet hall background, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO sound-effect lettering, NO speech bubbles, NO narration boxes, NO watermarks, NO borders, NO panel frames.
```

### `zhangheng-seismoscope/panel-05.jpg` — 兩儀分工 / Two instruments, two jobs
- **Slug / Filename:** `zhangheng-seismoscope` / `public/images/comics/zhangheng-seismoscope/panel-05.jpg`
- **Date (HKT):** `2026-12-29 14:11 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/zhang-heng.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 balanced educational showcase scene on a serene Luoyang stone courtyard terrace at dusk: clearly contrasting Zhang Heng's two distinct bronze inventions side by side. Reference image: image 1 is Zhang Heng (50s, lined face, grey-streaked beard, black gauze jinxian guan cap, muted plum-and-grey robes). Composition staging: LEFT (x=8-34%, y=32-76%) sits the gleaming multi-ring bronze armillary sphere on its stone pedestal against faint twilight stars (smooth blank bronze rings, ZERO markings/numbers). CENTRE (x=38-62%, head strictly in middle band y=24-48%) stands Zhang Heng serenely with hands slightly open presenting both instruments. RIGHT (x=66-92%, y=34-76%) sits the domed bronze seismoscope vessel with eight sculpted dragons and eight seated bronze toads below (smooth blank bronze body, ZERO inscriptions/characters). Quiet pale twilight sky across the upper third. Leave top strip (y=0-16%) and upper corners (y=8-28%) completely open pale sky, quiet lower-left margin for Zhang Heng nameplate. STRICTLY NO text, NO Chinese characters, NO English letters, NO labels, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 25: `eastern-jin-feishui` — 東晉立國與淝水之戰（317 年與 383 年）

### `eastern-jin-feishui/panel-01.jpg` — 南渡建康 / Crossing south to Jiankang
- **Slug / Filename:** `eastern-jin-feishui` / `public/images/comics/eastern-jin-feishui/panel-01.jpg`
- **Date (HKT):** `2026-12-29 14:13 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/wang-dao.jpg`, `public/images/figures/emperor-yuan-jin.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 atmospheric Yangzi River crossing scene after Yongjia (c. 310s CE): Wang Dao assisting Sima Rui (later Emperor Yuan of Jin) as northern migrants cross south to Jiankang. Reference images: image 1 is refined Eastern Jin chief minister Wang Dao (40s-50s, long calm face, neat dark beard, tall Jin official cap, pale celadon-and-ink silk robes); image 2 is Sima Rui / future Emperor Yuan of Jin (40s, narrower anxious-noble face, light moustache, Jin cap, dark crimson-and-gold robes — unmistakably distinct from Wang Dao). Composition staging: LEFT side (x=14-38%, head strictly in middle band y=24-48%) stands poised Wang Dao advising calmly on the south riverbank landing. RIGHT side (x=60-86%, head strictly in middle band y=24-48%) stands weary Sima Rui gazing across the misty Yangzi. Midground and distant river hold wooden ferry boats carrying varied migrating northern families, bundles, and carts (none resembling either lead). Leave top strip (y=0-16%) and upper corners (y=8-28%) open pale river mist sky, quiet lower-left and lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `eastern-jin-feishui/panel-02.jpg` — 東晉建立 / Eastern Jin founded
- **Slug / Filename:** `eastern-jin-feishui` / `public/images/comics/eastern-jin-feishui/panel-02.jpg`
- **Date (HKT):** `2026-12-29 14:13 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/emperor-yuan-jin.jpg`, `public/images/figures/wang-dao.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 formal Eastern Jin palace court interior at Jiankang, 318 CE: Emperor Yuan of Jin enthroned beside his powerful chief minister Wang Dao ("Wang and Sima sharing the realm"). Reference images: image 1 is Emperor Yuan of Jin (40s, narrower anxious-noble face, light moustache, Jin imperial cap, dark crimson-and-gold court robes); image 2 is chief minister Wang Dao (40s-50s, long refined face, neat dark beard, tall Jin official cap, pale celadon-and-ink silk robes, holding a completely blank ivory court tablet). Composition staging: LEFT side (x=12-38%, head strictly in middle band y=24-48%) sits Emperor Yuan on a raised wooden dais looking guarded and respectful. RIGHT side (x=58-86%, head strictly in middle band y=24-48%) stands Wang Dao composed and influential holding his blank court tablet upright (clearly NOT holding a sword or wearing armour). Varied Jiankang courtiers stand softly behind. Leave top strip (y=0-16%) and upper-right (x=66-98%, y=8-28%) open shadowed palace rafters/wall, quiet lower-left and lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on tablets or plaques, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `eastern-jin-feishui/panel-03.jpg` — 苻堅南下 / Fu Jian marches south
- **Slug / Filename:** `eastern-jin-feishui` / `public/images/comics/eastern-jin-feishui/panel-03.jpg`
- **Date (HKT):** `2026-12-29 14:13 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/fu-jian.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sweeping 383 CE northern-campaign vista: Former Qin ruler Fu Jian launching a vast southbound army toward the Huai-Fei river country. Reference image: image 1 is ambitious heavy-built Former Qin ruler Fu Jian (40s, strong northern face, full dark beard, fur-trimmed Di/Former Qin royal cap, deep ochre-and-iron royal armour-robe). Composition staging: LEFT / CENTRE-LEFT (x=14-42%, head strictly in middle band y=24-48%) rides Fu Jian resolutely on a heavy warhorse heading a vast column of varied northern cavalry and infantry carrying completely blank ochre/dark banners. RIGHT distance (x=54-94%) stretches across wide misty Huai-Fei river plains, reeds, and distant winding waters under overcast clouds. All soldiers varied (none resembling Fu Jian). Leave top strip (y=0-16%) and upper-left sky (x=2-34%, y=8-28%) open pale cold sky, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `eastern-jin-feishui/panel-04.jpg` — 謝安運籌 / Xie An directs from Jiankang
- **Slug / Filename:** `eastern-jin-feishui` / `public/images/comics/eastern-jin-feishui/panel-04.jpg`
- **Date (HKT):** `2026-12-29 14:13 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/xie-an.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 calm refined Eastern Jin hall interior at Jiankang, 383 CE: chief minister Xie An calmly directing strategy from the capital (STRICTLY NO ARMOUR, NO BATTLEFIELD, NO WEAPONS — calm civil statesman in white-celadon court robes!). Reference image: image 1 is Eastern Jin chief minister Xie An (50s-60s, calm oval face, neat grey beard, pale Jin scholar-official cap, white-and-celadon silk court robes, holding a blank ivory court tablet or smooth unmarked white/black weiqi game piece). Composition staging: LEFT / CENTRE-LEFT (x=14-42%, head strictly in middle band y=24-48%) sits Xie An serenely behind a low timber table beside a plain wooden weiqi board (simple grid, NO written labels) handing sealed blank dispatch slips to a respectful messenger. RIGHT side (x=58-92%) shows two varied unnamed Jin military messengers (distinct armoured officers, NOT Xie An) hurrying outward through an open sunlit veranda toward waiting horses. Leave top strip (y=0-16%) and upper-right (x=66-98%, y=8-28%) clear pale hall wall/sky, quiet lower-left margin for Xie An nameplate. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on slips/maps, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `eastern-jin-feishui/panel-05.jpg` — 淝水之勝 / Victory at the Fei River
- **Slug / Filename:** `eastern-jin-feishui` / `public/images/comics/eastern-jin-feishui/panel-05.jpg`
- **Date (HKT):** `2026-12-29 14:13 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/fu-jian.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dramatic classroom-safe Battle of Fei River vista, 383 CE (zero blood, zero gore, no close-up violence): disciplined Eastern Jin Beifu troops holding the southern riverbank as Former Qin forces break and retreat northward in confusion. Reference image: image 1 is Former Qin ruler Fu Jian (40s, full dark beard, fur-trimmed royal cap, ochre-and-iron royal armour-robe — small/midground retreating figure on the far northern shore). Composition staging: LEFT / CENTRE (x=10-56%) shows disciplined Eastern Jin troops in muted celadon/dark-blue gear advancing steadily with shields and spears along the shallow southern bank of the Fei River carrying completely blank pale banners. RIGHT distance (x=60-94%) shows the larger Former Qin host retreating northward across reeds and hills in dusty disorder, with recognizable Fu Jian looking back anxiously from horseback amid falling blank ochre banners. Leave top strip (y=0-16%) and upper-right sky (x=66-98%, y=8-28%) open pale river sky, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 26: `weijin-culture-yungang` — 蘭亭雅集、歸去來兮與雲岡石窟（353–約460 年）

### `weijin-culture-yungang/panel-01.jpg` — 蘭亭雅集 / Orchid Pavilion, 353
- **Slug / Filename:** `weijin-culture-yungang` / `public/images/comics/weijin-culture-yungang/panel-01.jpg`
- **Date (HKT):** `2026-12-29 14:15 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/wang-xizhi.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 serene Eastern Jin garden gathering at Orchid Pavilion (Lanting), Kuaiji, 353 CE: Wang Xizhi and scholar friends seated along a winding bamboo-shaded stream floating small wine cups and composing poems. Reference image: image 1 is refined calligrapher-official Wang Xizhi (40s-50s, elegant lean face, light neat beard, lun-jin cloth scholar cap, pale ink-blue silk robes, holding a fine brush). Composition staging: LEFT / CENTRE-LEFT (x=12-40%, head strictly in middle band y=26-50%) sits Wang Xizhi on a low woven mat beside the winding brook holding his ink brush poised over a COMPLETELY BLANK unrolled sheet of pale cream paper (STRICTLY ZERO calligraphy strokes, ZERO characters, ZERO writing anywhere on the paper!). RIGHT side (x=48-92%) shows varied gentry friends lounging beside the curved stone-edged stream watching small lacquered wine cups drift downstream beneath swaying green bamboo and misty spring hills (none copying Wang Xizhi). Leave top strip (y=0-16%) and upper-right (x=66-98%, y=8-28%) open pale sky/bamboo mist, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO Lanting preface text, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `weijin-culture-yungang/panel-02.jpg` — 辭彭澤令 / Tao resigns Pengze
- **Slug / Filename:** `weijin-culture-yungang` / `public/images/comics/weijin-culture-yungang/panel-02.jpg`
- **Date (HKT):** `2026-12-29 14:15 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/tao-yuanming.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 calm rural departure scene, 405 CE: Tao Yuanming resigning as Pengze county magistrate and walking away toward rural fields and a thatched home (NO poem text). Reference image: image 1 is retired Eastern Jin poet Tao Yuanming (50s, weathered gentle face, sparse grey beard, simple folded cloth head-wrap, undyed hemp-and-ochre rural robes — unmistakably rustic and simpler than silk-robed Wang Xizhi). Composition staging: LEFT / CENTRE-LEFT (x=14-42%, head strictly in middle band y=24-48%) walks Tao Yuanming calmly away from a modest wooden county gate carrying only a small cloth bundle and leaving behind his formal black magistrate cap/sash with two surprised varied local clerks (no plaque text on gate). RIGHT side (x=54-94%) opens onto sunlit autumn fields, swaying chrysanthemums, dirt footpaths, and a peaceful thatched cottage in misty Jiangxi hills. Leave top strip (y=0-16%) and upper-left sky (x=2-34%, y=8-28%) open pale autumn sky, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on plaques or scrolls, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `weijin-culture-yungang/panel-03.jpg` — 田園生活 / Fields and neighbours
- **Slug / Filename:** `weijin-culture-yungang` / `public/images/comics/weijin-culture-yungang/panel-03.jpg`
- **Date (HKT):** `2026-12-29 14:15 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/tao-yuanming.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 warm peaceful rural dusk scene in Xunyang/Chaisang: retired scholar-poet Tao Yuanming resting among fields with farmer neighbours. Reference image: image 1 is Tao Yuanming (50s, weathered gentle face, sparse grey beard, simple cloth head-wrap, undyed hemp-and-ochre rural robes, holding a plain blank earthenware wine cup). Composition staging: LEFT side (x=14-40%, head strictly in middle band y=24-48%) stands or sits Tao Yuanming gently holding a plain unmarked ceramic wine cup beside blooming yellow chrysanthemums and a wooden hoe leaning near crop rows. RIGHT side (x=54-92%) shows three or four varied cheerful farmer neighbours (different ages, faces, straw hats, coarse work clothes — none copying Tao) carrying harvest baskets and chatting along a footpath before a thatched farmhouse and distant hazy southern hills. Leave top strip (y=0-16%) and upper-right sky (x=66-98%, y=8-28%) open pale rural dusk sky, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `weijin-culture-yungang/panel-04.jpg` — 禁佛與恢復 / Ban and restoration
- **Slug / Filename:** `weijin-culture-yungang` / `public/images/comics/weijin-culture-yungang/panel-04.jpg`
- **Date (HKT):** `2026-12-29 14:15 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/taiwu.jpg`, `public/images/figures/tanyao.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dual-era scene separated ONLY by soft swirling ink mist across the centre (NO hard black dividing line, NO panel border, NO invented meeting between these two figures!): left shows Northern Wei Emperor Taiwu issuing the 446 CE ban on Buddhism; right shows a later time when Buddhism resumes and monk-official Tanyao oversees restored monks. Reference images: image 1 is Tuoba ruler Emperor Taiwu of Northern Wei (30s-40s, strong steppe-northern face, short dark beard, fur-and-gold imperial cap, dark iron-and-crimson armour-robe); image 2 is monk-official Tanyao (50s, shaved head, calm heavy-lidded eyes, saffron-and-rust patchwork kasaya robe over grey under-robe). Composition staging: LEFT half (x=8-42%, head strictly in middle band y=24-48%) stands stern Emperor Taiwu in dim Pingcheng palace hall gesturing downward over a blank scroll (classroom-safe, no destruction violence). Soft swirling pale mist bridges centre. RIGHT half (x=58-92%, head strictly in middle band y=24-48%) stands serene Tanyao in warm golden sunlight before a simple temple courtyard with varied restored shaved-head monks standing peacefully behind (none copying Tanyao). Leave top strip (y=0-16%) and upper corners (y=8-28%) open mist/sky/shadow, quiet lower-left and lower-right margins for both nameplates. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `weijin-culture-yungang/panel-05.jpg` — 曇曜五窟 / The Tanyao Five Caves
- **Slug / Filename:** `weijin-culture-yungang` / `public/images/comics/weijin-culture-yungang/panel-05.jpg`
- **Date (HKT):** `2026-12-29 14:15 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/tanyao.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 awe-inspiring northern sandstone cliff scene near Pingcheng, c. 460 CE: monk-official Tanyao inspecting the large-scale excavation of the monumental Yungang Grottoes (Tanyao Five Caves). Reference image: image 1 is monk-official Tanyao (50s, shaved head, calm heavy-lidded eyes, saffron-and-rust patchwork kasaya robe over slate-grey under-robe). Composition staging: LEFT side (x=10-32%, head strictly in middle band y=26-50%) stands Tanyao calmly observing from the dusty plateau ledge. CENTRE and RIGHT (x=34-96%, y=20-84%) towers a sunlit ochre-sandstone cliff face pierced by five monumental dark cave mouths, with the grand seated colossal stone Buddha emerging inside the largest open arch showing early heavy draped robe folds (NO carved inscriptions anywhere!), surrounded by bamboo scaffolding and varied stone-carvers chiselling rock in warm dusk light. Leave top strip (y=0-16%) and upper-left/upper-right sky (y=8-28%) open crisp plateau blue sky above the cliff edge, quiet lower-left margin for Tanyao nameplate. STRICTLY NO text, NO Chinese characters, NO English letters, NO carved inscriptions on cliff, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 27: `sui-kaihuang-rule` — 隋文帝統一與開皇之治（581–589 年及其後）

### `sui-kaihuang-rule/panel-01.jpg` — 建隋開皇 / Founding Sui
- **Slug / Filename:** `sui-kaihuang-rule` / `public/images/comics/sui-kaihuang-rule/panel-01.jpg`
- **Date (HKT):** `2026-12-29 14:21 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/emperor-wen-sui.jpg`, `public/images/figures/gao-jiong.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 solemn imperial hall scene at Daxing, 581 CE: Emperor Wen founding the Sui dynasty with chief planner Gao Jiong beside him. Reference images: image 1 is austere founding Sui Emperor Wen (50s, broad sober face, neat grey-streaked beard, Sui imperial cap, muted ochre-and-dark-blue court robes — restrained, NOT flamboyant Emperor Yang); image 2 is lean Sui minister Gao Jiong (50s, lean planning face, short grey beard, black Sui futou official cap, slate-and-olive official robes, holding a blank rolled plan). Composition staging: LEFT side (x=12-38%, head strictly in middle band y=24-48%) sits or stands Emperor Wen gravely on the Daxing timber dais. RIGHT side (x=60-86%, head strictly in middle band y=24-48%) stands Gao Jiong respectfully holding his blank rolled parchment plan. Varied northern courtiers stand quietly in rear shadows (none copying either lead). Leave top strip (y=0-16%) and upper corners (y=8-28%) open shadowed hall beams/wall, quiet lower-left and lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on plan/plaques/banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `sui-kaihuang-rule/panel-02.jpg` — 分路伐陳 / Crossing on several routes
- **Slug / Filename:** `sui-kaihuang-rule` / `public/images/comics/sui-kaihuang-rule/panel-02.jpg`
- **Date (HKT):** `2026-12-29 14:21 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/gao-jiong.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sweeping 588 CE Yangzi river-campaign planning scene: Sui minister Gao Jiong directing multi-route river fleets advancing against Chen. Reference image: image 1 is lean Sui minister Gao Jiong (50s, short grey beard, black Sui futou official cap, slate-and-olive official robes). Composition staging: LEFT side (x=12-36%, head strictly in middle band y=24-48%) stands Gao Jiong on a northern riverbank ridge holding an unrolled COMPLETELY BLANK parchment map scroll (no writing, no labels, only faint blank parchment or subtle river contours without text). RIGHT side and centre (x=42-94%) sweeps across the broad misty Yangzi River filled with multiple multi-deck wooden Sui warships sailing downstream and crossing toward distant southern watchtowers defended by smaller distinct Chen river guards (plain blank banners on both sides, varied sailors). Leave top strip (y=0-16%) and upper-right sky (x=66-98%, y=8-28%) open pale river sky, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO labels on map/banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `sui-kaihuang-rule/panel-03.jpg` — 建康陷落 / Jiankang falls
- **Slug / Filename:** `sui-kaihuang-rule` / `public/images/comics/sui-kaihuang-rule/panel-03.jpg`
- **Date (HKT):** `2026-12-29 14:21 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/chen-houzhu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dramatic classroom-safe dusk scene inside the fallen southern palace at Jiankang, 589 CE: Sui troops enter the capital and capture the last Chen emperor, ending the north-south division (zero blood, zero gore, restrained historical dignity). Reference image: image 1 is softer younger Last Emperor of Chen, Chen Houzhu (30s, handsome weary uneasy face, light neat moustache, ornate southern imperial cap slightly askew, pale cream-and-lavender silk robes with overly rich gold embroidery — unmistakably softer and younger than austere Emperor Wen). Composition staging: LEFT / CENTRE-LEFT (x=14-42%, head strictly in middle band y=24-48%) stands or sits Chen Houzhu guarded calmly beside upset palace silk curtains and two worried varied Chen palace attendants. RIGHT side (x=58-92%) shows disciplined armoured Sui infantry advancing steadily through the open timber palace gate carrying plain blank dark-ochre banners (varied faces, none matching Chen Houzhu). Leave top strip (y=0-16%) and upper-left (x=2-34%, y=8-28%) shadowed courtyard dusk sky/wall, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on plaques/banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `sui-kaihuang-rule/panel-04.jpg` — 大索貌閱 / Checking the registers
- **Slug / Filename:** `sui-kaihuang-rule` / `public/images/comics/sui-kaihuang-rule/panel-04.jpg`
- **Date (HKT):** `2026-12-29 14:21 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/emperor-wen-sui.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 crisp administrative village-inspection scene during Sui Kaihuang rule (dasuo maoyue household registration checks): Emperor Wen observing officials verifying family ages and faces against blank registers. Reference image: image 1 is austere founding Sui Emperor Wen (50s, broad sober face, neat grey-streaked beard, Sui imperial cap, muted ochre-and-dark-blue court robes). Composition staging: LEFT side (x=12-34%, head strictly in middle band y=24-48%) stands Emperor Wen attentively overseeing the inspection along a clean earthen village lane. RIGHT side (x=42-94%, heads y=28-62%) shows Sui census clerks seated at a wooden table comparing completely blank open paper ledger books and unmarked bamboo tallies against a line of varied village families — elderly grandparents, parents, and children (distinct faces, plain hemp clothes). Leave top strip (y=0-16%) and upper-right sky (x=66-98%, y=8-28%) open pale morning sky, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing inside ledger books, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `sui-kaihuang-rule/panel-05.jpg` — 授田與義倉 / Fields and granaries
- **Slug / Filename:** `sui-kaihuang-rule` / `public/images/comics/sui-kaihuang-rule/panel-05.jpg`
- **Date (HKT):** `2026-12-29 14:21 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/emperor-wen-sui.jpg`, `public/images/figures/gao-jiong.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 bright orderly Sui Kaihuang rural-governance panorama: equal-field allotments and public famine-relief granaries (yicang) marked by Emperor Wen's frugality. Reference images: image 1 is austere founding Sui Emperor Wen (50s, sober face, grey-streaked beard, Sui imperial cap, muted ochre-and-dark-blue robes — plain understated trim); image 2 is lean Sui minister Gao Jiong (50s, short grey beard, black Sui futou cap, slate-and-olive robes assisting calmly behind left). Composition staging: LEFT side (x=10-34%, heads strictly in middle band y=24-48%) stands austere Emperor Wen inspecting grain stores with Gao Jiong right behind him. CENTRE (x=38-64%, y=34-76%) features an open-timber public granary stacked with neat piles of completely unmarked burlap grain sacks and woven baskets. RIGHT side (x=68-94%) stretches orderly sunlit newly allotted green fields where varied joyful farming families work with hoes and wooden carts (none copying either lead). Leave top strip (y=0-16%) and upper corners (y=8-28%) open clear sky, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on sacks/plaques, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 28: `wuzetian-direnjie` — 武則天稱帝與狄仁傑輔政（690–705 年）

### `wuzetian-direnjie/panel-01.jpg` — 稱帝改周 / Taking the imperial title
- **Slug / Filename:** `wuzetian-direnjie` / `public/images/comics/wuzetian-direnjie/panel-01.jpg`
- **Date (HKT):** `2026-12-29 14:22 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/wu-zetian.jpg`
- **Verbatim Prompt:**
```text
2D hand-drawn traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 majestic imperial court scene in Luoyang, 690 CE: Wu Zetian enthroned as female emperor upon taking the imperial title and proclaiming Zhou. Reference image: image 1 is female emperor Wu Zetian (60s, strong dignified lined face, sharp commanding gaze, high regal Tang imperial chignon adorned with gold crown-pins, imperial golden-yellow and deep crimson layered court robes — distinct from Northern Wei Feng Dowager). Composition staging: CENTRE (x=34-66%, head strictly in middle band y=24-48%) sits commanding Wu Zetian enthroned on an elevated carved timber dais flanked by bronze incense braziers. LEFT and RIGHT lower midground (x=6-28% and x=72-94%, heads y=38-64%) bow varied Luoyang court officials in crimson, purple, and slate round-collar robes and black futou caps (none resembling Wu Zetian). Open bare timber palace hall walls behind — NO written dynastic plaques or hanging banners. Leave top strip (y=0-16%) and upper-right (x=66-98%, y=8-28%) open shadowed hall rafters/wall, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `wuzetian-direnjie/panel-02.jpg` — 科舉取士 / Examinations
- **Slug / Filename:** `wuzetian-direnjie` / `public/images/comics/wuzetian-direnjie/panel-02.jpg`
- **Date (HKT):** `2026-12-29 14:22 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/wu-zetian.jpg`
- **Verbatim Prompt:**
```text
2D hand-drawn traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 bright orderly Tang/Zhou palace examination hall scene: Empress Wu Zetian emphasizing imperial examinations to recruit capable scholars beyond the old aristocratic clans. Reference image: image 1 is female emperor Wu Zetian (60s, strong dignified lined face, high Tang imperial chignon with gold ornaments, golden-yellow and deep crimson imperial court robes). Composition staging: LEFT side (x=12-36%, head strictly in middle band y=24-48%) stands or sits Wu Zetian observing attentively beside a wooden balustrade. RIGHT side (x=46-94%, heads y=30-62%) shows rows of varied examination candidates seated at low wooden writing tables with fine brushes poised over COMPLETELY BLANK pale paper sheets (ZERO writing or calligraphy visible; candidates vary in age, face, humble/scholarly attire). Leave top strip (y=0-16%) and upper-right (x=66-98%, y=8-28%) quiet open hall rafters/wall, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on exam papers or plaques, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `wuzetian-direnjie/panel-03.jpg` — 狄仁傑被貶再相 / Demotion and return
- **Slug / Filename:** `wuzetian-direnjie` / `public/images/comics/wuzetian-direnjie/panel-03.jpg`
- **Date (HKT):** `2026-12-29 14:22 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/di-renjie.jpg`
- **Verbatim Prompt:**
```text
2D hand-drawn traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dignified return-to-court scene in Luoyang after 692 CE: veteran chancellor Di Renjie recalled from provincial demotion back to the grand Tang/Zhou imperial capital. Reference image: image 1 is Tang chancellor Di Renjie (60s-70s, long lined dignified face, calm wise steady eyes, long neat flowing white beard and moustache, black Tang futou official cap, deep crimson round-collar official robes, holding a completely blank ivory court tablet). Composition staging: LEFT / CENTRE-LEFT (x=14-44%, head strictly in middle band y=24-48%) strides Di Renjie calmly up the sunlit stone palace steps toward the Luoyang court hall wearing his restored crimson chancellor robes and holding his blank ivory court tablet. RIGHT midground (x=54-88%) shows a respectful court herald presenting an unrolled COMPLETELY BLANK cream recall edict scroll (zero characters, tied silk ribbon) beside varied watching courtiers (distinct faces, none copying Di Renjie). Distant misty Luoyang timber eaves. Leave top strip (y=0-16%) and upper-right sky (x=66-98%, y=8-28%) open pale sky, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on scroll or tablet, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `wuzetian-direnjie/panel-04.jpg` — 勸定皇嗣 / Advice on the heir
- **Slug / Filename:** `wuzetian-direnjie` / `public/images/comics/wuzetian-direnjie/panel-04.jpg`
- **Date (HKT):** `2026-12-29 14:22 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/di-renjie.jpg`, `public/images/figures/wu-zetian.jpg`
- **Verbatim Prompt:**
```text
2D hand-drawn traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 tense respectful private-council scene inside the Luoyang imperial hall, c. 698 CE: chancellor Di Renjie earnestly advising Wu Zetian on restoring her son as crown prince and imperial heir. Reference images: image 1 is Tang chancellor Di Renjie (60s-70s, long lined dignified face, long flowing white beard, black Tang futou cap, deep crimson round-collar robe, blank ivory court tablet); image 2 is female emperor Wu Zetian (60s, strong lined commanding face, high imperial chignon with gold crown-pins, golden-yellow and deep crimson court robes). Composition staging: LEFT side (x=14-40%, head strictly in middle band y=24-48%) stands Di Renjie bowing slightly yet speaking firmly with his blank ivory court tablet. RIGHT side (x=60-88%, head strictly in middle band y=24-48%) sits Wu Zetian on her carved throne leaning slightly forward listening deeply and thoughtfully. Quiet warm lantern light and tall bare timber palace pillars behind. Leave top strip (y=0-16%) and upper corners (y=8-28%) open shadowed hall wall/beams, quiet lower-left and lower-right margins for both nameplates. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on tablet or screens, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `wuzetian-direnjie/panel-05.jpg` — 神龍復唐 / Tang restored
- **Slug / Filename:** `wuzetian-direnjie` / `public/images/comics/wuzetian-direnjie/panel-05.jpg`
- **Date (HKT):** `2026-12-29 14:22 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/wu-zetian.jpg`
- **Verbatim Prompt:**
```text
2D hand-drawn traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 solemn dignified classroom-safe historical transition scene in Luoyang, 705 CE (NO violence, NO bloodshed, NO slogans): the Shenlong court transition restoring Tang rule as an aged Wu Zetian steps quietly away from the centre of power. Reference image: image 1 is older female emperor Wu Zetian (70s-80s, same recognizable strong bone structure now more deeply lined and weary, high imperial chignon with restrained gold pins, deep crimson-and-gold robes — dignified and calm). Composition staging: LEFT side (x=12-36%, head strictly in middle band y=26-50%) stands aged Wu Zetian turning quietly down a serene palace colonnade accompanied by two respectful attendants. CENTRE and RIGHT (x=44-94%) show Tang officials in crimson/indigo robes and black futou caps alongside disciplined palace guards changing watch peacefully beneath warm dawn light entering the open hall doors (all extras varied faces, blank unlabelled banners). Leave top strip (y=0-16%) and upper-right (x=66-98%, y=8-28%) open pale hall rafters/sky, quiet lower-left margin for Wu Zetian nameplate. STRICTLY NO text, NO Chinese characters, NO English letters, NO slogans on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 29: `tang-pingyang-tuenmun` — 平陽公主娘子軍與唐代屯門軍鎮（617 年與唐代海路）

### `tang-pingyang-tuenmun/panel-01.jpg` — 關中起兵 / Rising in Guanzhong
- **Slug / Filename:** `tang-pingyang-tuenmun` / `public/images/comics/tang-pingyang-tuenmun/panel-01.jpg`
- **Date (HKT):** `2026-12-29 14:24 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/princess-pingyang.jpg`
- **Verbatim Prompt:**
```text
2D hand-drawn traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dramatic early Tang gathering scene in the rolling hills of Guanzhong, 617 CE: Princess Pingyang recruiting local troops using family wealth and connections. Reference image: image 1 is early Tang woman commander Princess Pingyang (late 20s-early 30s, resolute noble face, dark hair pinned up neatly in a practical high bun secured by a single plain gold hairpin, lightweight dark-bronze-and-leather Tang lamellar shoulder plates and light lamellar cuirass worn over a deep crimson Tang robe — distinct from Princess Wencheng). Composition staging: LEFT / CENTRE-LEFT (x=14-42%, head strictly in middle band y=24-48%) stands Princess Pingyang confidently reviewing assembled volunteers standing beside wooden supply crates and plain blank crimson/ochre cloth banners. RIGHT background (x=52-94%) stretches misty rolling Guanzhong hills and camp tents filled with varied male and female local recruits of different ages, faces, and humble garments (none copying Princess Pingyang). Leave top strip (y=0-16%) and upper-right sky (x=66-98%, y=8-28%) open pale morning sky, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `tang-pingyang-tuenmun/panel-02.jpg` — 娘子軍 / The women's army
- **Slug / Filename:** `tang-pingyang-tuenmun` / `public/images/comics/tang-pingyang-tuenmun/panel-02.jpg`
- **Date (HKT):** `2026-12-29 14:24 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/princess-pingyang.jpg`
- **Verbatim Prompt:**
```text
2D hand-drawn traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 heroic early Tang march scene, 617 CE: Princess Pingyang leading her organized army column across the open valleys of Guanzhong. Reference image: image 1 is early Tang woman commander Princess Pingyang (late 20s-early 30s, resolute noble face, dark hair pinned up in a practical high bun with single plain gold hairpin, lightweight bronze-and-dark-leather Tang lamellar shoulder plates and cuirass over deep crimson Tang robe). Composition staging: CENTRE (x=36-64%, head strictly in middle band y=24-48%) sits Princess Pingyang mounted proudly on horseback in three-quarter view commanding forward, wearing her crimson cloak fluttering over light bronze lamellar. Flanking LEFT and RIGHT behind her march disciplined ranks of varied mixed Tang infantry and cavalry carrying spears and completely blank crimson/ochre cloth banners (distinct faces, ages, helmets; none resembling Princess Pingyang). Wide pale open sky above misty mountain ridges. Leave top strip (y=0-16%) and upper-left sky (x=2-34%, y=8-28%) clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `tang-pingyang-tuenmun/panel-03.jpg` — 軍禮送葬 / Military funeral rites
- **Slug / Filename:** `tang-pingyang-tuenmun` / `public/images/comics/tang-pingyang-tuenmun/panel-03.jpg`
- **Date (HKT):** `2026-12-29 14:24 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 solemn dignified early Tang state funeral procession outside Chang'an, 623 CE (classroom-safe, NO body shown, NO gore): honouring Princess Pingyang with rare military funeral rites. Composition staging: CENTRE (x=20-84%, y=34-80%) stretches a solemn formation of Tang military honour guards wearing iron helmets and dark muted crimson cloaks, carrying tall completely blank silk banners, ceremonial bronze-fitted halberds, and large wooden procession drums draped in pale mourning cloth along a wide dusty avenue. Distant misty rammed-earth city walls and gate towers of Chang'an rise softly in the background beneath drifting quiet autumn clouds (gate plaques completely blank). All honour guards have varied ages, faces, and beards. Leave the entire top strip (y=0-16%) as serene pale slate-parchment sky, and keep the bottom strip (y=80-100%) quiet earth margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on banners/drums/plaques, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `tang-pingyang-tuenmun/panel-04.jpg` — 廣州海路 / The Guangzhou sea route
- **Slug / Filename:** `tang-pingyang-tuenmun` / `public/images/comics/tang-pingyang-tuenmun/panel-04.jpg`
- **Date (HKT):** `2026-12-29 14:24 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 vibrant Tang dynasty maritime trade panorama at the Pearl River estuary near the misty coastal hills of Tuen Mun (Hong Kong), 8th century CE: overseas merchant vessels entering the inland waterway toward Guangzhou. Composition staging: LEFT / FOREGROUND (x=6-48%, y=30-80%) displays ocean-going lateen-rigged Arab/Persian wooden dhow ships and multi-masted Chinese wooden junks anchored or sailing past green rugged coastal hills resembling Tuen Mun; foreground dock/deck shows varied Arab, Persian, and Chinese sailors and merchants working ropes and unmarked cargo amphorae/crates (distinct headgear, turbans, beards, robes, and faces across the three groups). RIGHT distance (x=54-96%) sweeps inland up the broad shimmering river estuary channel lined with small trading junks heading toward distant misty Guangzhou port hills. Leave the entire top strip (y=0-16%) as open pale coastal sky and clouds, quiet lower margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO modern city skyline or labels, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `tang-pingyang-tuenmun/panel-05.jpg` — 屯門鎮與賈耽 / Tuen Mun garrison and Jia Dan
- **Slug / Filename:** `tang-pingyang-tuenmun` / `public/images/comics/tang-pingyang-tuenmun/panel-05.jpg`
- **Date (HKT):** `2026-12-29 14:24 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/jia-dan.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 atmospheric late-8th-century maritime-geography panorama (NO Princess Pingyang — strictly 736-801 CE era!): Tang garrison at Tuen Mun guarding the sea route to Guangzhou alongside chancellor-cartographer Jia Dan presenting his compiled geography. Reference image: image 1 is Tang chancellor and geographer Jia Dan (60s-70s, scholarly lined face, full neat white beard and moustache, formal black Tang futou official cap, muted indigo official round-collar robes, holding a completely blank rolled parchment map — distinct from crimson-robed Di Renjie). Composition staging: LEFT half (x=6-48%, y=30-78%) shows a timber-and-stone Tang coastal garrison watchtower (Tuen Mun zhen) overlooking misty sea channels where wooden merchant junks and dhows sail past, staffed by varied Tang garrison soldiers with spears and completely blank pennants (none copying Jia Dan). Soft estuary haze blends into RIGHT side (x=58-92%, head strictly in middle band y=24-48%) where Jia Dan stands calmly holding his completely blank rolled parchment map against subtle coastal Pearl River hills. Leave top strip (y=0-16%) and upper-right sky (x=66-98%, y=8-28%) open pale estuary sky, quiet lower-right margin for Jia Dan nameplate. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on rolled map or banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```
