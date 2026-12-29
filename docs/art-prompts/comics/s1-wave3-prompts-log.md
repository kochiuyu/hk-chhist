# S1 Wave 3 Comic Panels — Prompt Log

- **Specs:** 12 Wave 3 comic specs under `docs/art-prompts/comics/<slug>.md` (listed in [`docs/art-prompts/README.md`](../README.md), strips `#30`–`#41`, 60 panels total)
- **Date (HKT):** `2026-12-29` (UTC+8)
- **Output Path:** `public/images/comics/<slug>/panel-01.jpg` … `panel-05.jpg` (`1152×864` px, 4:3 baseline RGB JPEG, quality `90`)
- **Generator / Model:** Antigravity `generate_image` (`AspectRatio: "4:3"`, image-conditioned with canonical portraits in `public/images/figures/<id>.jpg` via `ImagePaths`)
- **Post-Processing:** Python Pillow — `ImageOps.fit(img.convert("RGB"), (1152, 864), method=Image.Resampling.LANCZOS, centering=(0.5, 0.50))`, saved as baseline JPEG (`quality=90, optimize=True, progressive=False`).

---

## Strip 30: `yu-shang-dynasties` — 大禹治水與夏商興替

### `yu-shang-dynasties/panel-01.jpg` — 洪水與治水 / Floods and channel work
- **Slug / Filename:** `yu-shang-dynasties` / `public/images/comics/yu-shang-dynasties/panel-01.jpg`
- **Date (HKT):** `2026-12-29 19:54 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/yu-the-great.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 archaic Yellow River flood-control scene: Yu the Great working among labourers along muddy river dykes. Reference image: image 1 is Yu the Great (40s-50s, broad weathered sun-lined face, short rough dark beard, simple archaic Xia cloth/hemp cap, undyed ochre-and-reed cross-collar work robe, gripping a plain bare wooden dredging staff). Composition staging: LEFT (x=12-38%, head strictly in middle band y=26-50%) stands Yu the Great holding his plain wooden dredging staff and directing flood work alongside varied unnamed labourers in coarse hemp clothes carrying baskets and wooden digging tools (all supporting workers distinct in age, face, and hair). CENTRE and RIGHT (x=42-92%) show sweeping muddy Yellow River channels, newly piled earthen dykes, bamboo gabions, and swirling river mist. Leave top strip (y=0-16%) as open pale river haze and sky, keep upper-right corner (x=66-98%, y=8-28%) completely clear of faces, and keep bottom margin (y=78-100%) quiet muddy bank for nameplates/captions. Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `yu-shang-dynasties/panel-02.jpg` — 禪讓與世襲 / Chosen successor, then hereditary rule
- **Slug / Filename:** `yu-shang-dynasties` / `public/images/comics/yu-shang-dynasties/panel-02.jpg`
- **Date (HKT):** `2026-12-29 19:54 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/yu-the-great.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 archaic wooden-and-rammed-earth assembly hall scene illustrating early succession (shanrang then hereditary rule). Reference image: image 1 is Yu the Great (40s-50s, broad weathered sun-lined face, short rough dark beard, simple archaic Xia cloth/hemp cap, undyed ochre-and-reed cross-collar work robe). Composition staging: LEFT (x=12-32%, head in middle band y=26-50%) stands an unnamed older tribal leader (older grey-white beard, plain dark archaic cloak, completely different face from Yu) solemnly handing a plain unmarked wooden baton forward. CENTRE (x=36-62%, head strictly in middle band y=26-50%) stands Yu the Great bowing slightly to receive the charge. RIGHT (x=68-88%, smaller in slightly recessed light, head y=30-54%) stands an unnamed younger male successor (clean-shaven, distinct youthful face, muted ochre tunic) waiting attentively. Leave top strip (y=0-16%) as open shadowed timber rafters and pale clay wall, keep both upper corners (y=8-28%) clear of faces, and keep bottom margin (y=78-100%) quiet swept earthen floor. Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `yu-shang-dynasties/panel-03.jpg` — 二里頭的人力 / Labour at Erlitou
- **Slug / Filename:** `yu-shang-dynasties` / `public/images/comics/yu-shang-dynasties/panel-03.jpg`
- **Date (HKT):** `2026-12-29 19:54 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 historical archaeological reconstruction scene of large archaic rammed-earth palace foundations and broad straight roads at an ancient Erlitou-era settlement (no named living figures required). Composition staging: CENTRE (x=22-78%, middle band y=28-68%) showcases towering terraced rammed-earth courtyard platforms, thatched timber hall posts rising under construction, a broad compacted dirt avenue, and faint drifting smoke from distant bronze foundry kilns on the far hill. LEFT and RIGHT margins show scattered unnamed ancient workers of varied ages hauling soil baskets, pounding earth rammers, and laying timber beams (small in scale, plain hemp tunics). Leave top strip (y=0-16%) and upper corners (y=8-28%) as wide calm pale overcast sky and misty ridges, and keep bottom margin (y=78-100%) quiet dusty avenue foreground. Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `yu-shang-dynasties/panel-04.jpg` — 商湯滅夏 / Tang overthrows Xia
- **Slug / Filename:** `yu-shang-dynasties` / `public/images/comics/yu-shang-dynasties/panel-04.jpg`
- **Date (HKT):** `2026-12-29 19:54 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/king-tang-shang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dramatic early Shang dynastic transition scene, c. 1600 BCE: Tang of Shang overthrowing the last Xia ruler as dawn breaks over a new settlement. Reference image: image 1 is Tang of Shang (40s, longer oval face, dignified calm determination, neat dark beard, tall archaic early-Shang ceremonial headdress, deep bronze-and-ink ceremonial cross-collar robe). Composition staging: LEFT (x=12-40%, head strictly in middle band y=24-48%) stands Tang of Shang resolute and commanding alongside varied unnamed early Shang followers carrying blank plain banners and bronze halberds. RIGHT (x=58-88%, slightly receding in dimmer shadow, head y=30-54%) shows a failing rammed-earth Xia hall with leaning timber columns and an unnamed last Xia ruler (decadent gaunt-faced man with dishevelled headdress, completely different face from Tang and Yu the Great) recoiling in defeat. Warm pale dawn breaking behind the Shang settlement hills. Leave top strip (y=0-16%) as calm dawn sky and faint mist, keep upper-right corner (x=66-98%, y=8-28%) clear of faces, and keep bottom margin (y=78-100%) quiet earth courtyard. Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `yu-shang-dynasties/panel-05.jpg` — 晚商甲骨 / Late Shang oracle bones
- **Slug / Filename:** `yu-shang-dynasties` / `public/images/comics/yu-shang-dynasties/panel-05.jpg`
- **Date (HKT):** `2026-12-29 19:54 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 still atmospheric late Shang dynasty royal ritual divination setting centuries after Tang of Shang (NO named living figures, NO Tang of Shang). Composition staging: CENTRE (x=22-78%, y=28-72%) displays weathered archaic bronze ritual tripod ding vessels beside a low timber table laid with completely smooth, uninscribed ox shoulder-blade bones and clean pale tortoise plastron shells (totally blank bone surfaces, zero carved lines or characters, subtle natural bone shading only), gentle curling incense wisp and dim oil-lamp glow in a shadowed rammed-earth sanctuary. LEFT and RIGHT margins stay quiet dark earthen floor and plain plastered walls. Clearly distinct in mood and setting from river flood works. Leave top strip (y=0-16%) and upper corners (y=8-28%) as calm shadowed sanctuary ceiling and hazy wall, and keep bottom margin (y=78-100%) quiet dark stone/earth ledge. Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 31: `hezong-lianheng` — 合縱連橫：蘇秦與張儀

### `hezong-lianheng/panel-01.jpg` — 強秦壓境 / Qin’s pressure
- **Slug / Filename:** `hezong-lianheng` / `public/images/comics/hezong-lianheng/panel-01.jpg`
- **Date (HKT):** `2026-12-29 19:55 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/su-qin.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 tense Warring States frontier landscape showing Qin pressure on the eastern states. Reference image: image 1 is Su Qin (30s-40s, lean intense face, light neat dark beard, travel-worn dark scholar cap, slate-blue-and-ash layered travelling robes). Composition staging: LEFT (x=10-38%) shows ancient eastern city ramparts and a dusty road where Su Qin appears relatively small (head around y=42-56%) watching west with concern alongside a couple of varied unnamed eastern envoys. RIGHT (x=58-92%) shows a distant ridge silhouette lined with marching Qin soldiers carrying completely blank unlettered black-and-crimson banners under moody clouds. Wide open pale sky and haze across top strip (y=0-16%) and upper corners (y=8-28%); quiet dusty roadside along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `hezong-lianheng/panel-02.jpg` — 蘇秦說合縱 / Su Qin urges a vertical alliance
- **Slug / Filename:** `hezong-lianheng` / `public/images/comics/hezong-lianheng/panel-02.jpg`
- **Date (HKT):** `2026-12-29 19:55 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/su-qin.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dramatic Warring States court hall scene: Su Qin earnestly persuading eastern lords to form a vertical alliance against Qin. Reference image: image 1 is Su Qin (30s-40s, lean intense face, light neat dark beard, travel-worn dark scholar cap, slate-blue-and-ash layered travelling robes, holding a completely blank unlettered bamboo slip). Composition staging: LEFT (x=12-38%, head strictly in middle band y=26-50%) stands Su Qin gesturing persuasively with his blank bamboo slip beside a low table laid with a completely blank unrolled map scroll. RIGHT (x=50-90%, heads y=28-56%) sit or stand several varied unnamed eastern lords (distinct ages, beards, caps, muted jade/ochre/slate robes), listening closely with some looking intrigued and others hesitant. Leave top strip (y=0-16%) as open shadowed timber hall rafters and upper-right corner (x=66-98%, y=8-28%) clear of faces; keep bottom margin (y=78-100%) quiet wooden floor. Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `hezong-lianheng/panel-03.jpg` — 合縱難處 / Why the alliance was fragile
- **Slug / Filename:** `hezong-lianheng` / `public/images/comics/hezong-lianheng/panel-03.jpg`
- **Date (HKT):** `2026-12-29 19:55 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/su-qin.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 Warring States diplomatic tension scene showing why the eastern coalition was fragile. Reference image: image 1 is Su Qin (30s-40s, lean intense face, light neat dark beard, travel-worn dark scholar cap, slate-blue-and-ash layered travelling robes). Composition staging: LEFT (x=8-30%, head y=28-52%) stands an anxious unnamed border-state lord (distinct bearded face, crimson-trimmed cap) pointing west toward distant hills. CENTRE (x=38-60%, head strictly in middle band y=26-50%) stands Su Qin watching troubled as the two lords disagree. RIGHT (x=68-92%, head y=28-52%) stands a farther unnamed lord (heavier older face, jade-grey robe) arms folded beside wooden grain carts and stacked supply sacks, refusing to commit grain and troops. Open misty courtyard sky across top strip (y=0-16%) and upper corners (y=8-28%); quiet dirt ground across bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `hezong-lianheng/panel-04.jpg` — 張儀說連橫 / Zhang Yi urges separate pacts
- **Slug / Filename:** `hezong-lianheng` / `public/images/comics/hezong-lianheng/panel-04.jpg`
- **Date (HKT):** `2026-12-29 19:55 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/zhang-yi.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 cold tense Warring States chamber scene: Zhang Yi proposing separate horizontal alliances with Qin in an isolated eastern court. Reference image: image 1 is Zhang Yi (40s, sharper angular cheekbones, cool calculating eyes, thinner dark moustache with no full beard, formal darker Qin-leaning official cap, charcoal-and-muted-crimson robes, holding a completely blank unlettered tally). Composition staging: LEFT (x=12-40%, head strictly in middle band y=26-50%) stands Zhang Yi cool and composed, presenting his blank tally beside a wooden chest of plain silk bolts and bronze vessels (gifts from Qin). RIGHT (x=58-88%, head y=28-54%) sits a single isolated eastern lord (distinct older face, hesitant tense posture) attended by one stern dark-armoured Qin escort standing behind. Clearly colder and smaller private hall than a multi-state assembly. Leave top strip (y=0-16%) and upper-left corner (x=2-34%, y=8-28%) as calm shadowed timber ceiling and empty plaster wall; quiet floor along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `hezong-lianheng/panel-05.jpg` — 兩種外交 / Two diplomatic choices
- **Slug / Filename:** `hezong-lianheng` / `public/images/comics/hezong-lianheng/panel-05.jpg`
- **Date (HKT):** `2026-12-29 19:55 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/su-qin.jpg`, `public/images/figures/zhang-yi.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 atmospheric split-composition Warring States scene contrasting two diplomatic strategies separated by misty open sky down the centre (no hard drawn black border line dividing them, blend softly with ink wash mist). Reference images: image 1 is Su Qin (30s-40s, lean intense face, light neat dark beard, travel-worn dark scholar cap, slate-blue-and-ash travelling robes); image 2 is Zhang Yi (40s, sharper angular cheekbones, cool calculating eyes, thinner dark moustache without full beard, formal darker Qin-leaning official cap, charcoal-and-muted-crimson robes). Keep the two men unmistakably distinct in face, beard, cap, and robe colour. Composition staging: LEFT half (x=8-44%, Su Qin's head in middle band y=26-50%) shows Su Qin holding a blank bamboo slip among several varied unnamed eastern envoys standing together under warm dawn haze. RIGHT half (x=56-92%, Zhang Yi's head in middle band y=26-50%) shows Zhang Yi speaking privately with a single eastern lord and a stern Qin envoy under colder dusk shadow. Leave wide open hazy sky across the top strip (y=0-16%), both upper corners (y=8-28%), and centre divider; quiet low ground across bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 32: `wenjing-reign` — 文景之治與休養生息

### `wenjing-reign/panel-01.jpg` — 漢初荒田 / Idle fields after war
- **Slug / Filename:** `wenjing-reign` / `public/images/comics/wenjing-reign/panel-01.jpg`
- **Date (HKT):** `2026-12-29 19:57 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/emperor-wen-han.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 quiet early Western Han countryside scene showing idle post-war farmland beginning to recover. Reference image: image 1 is Emperor Wen of Han (40s-50s, mild gentle oval face, neat short dark beard with grey strands, restrained Han flat-topped mianguan crown, muted black-and-ochre court robes). Composition staging: LEFT (x=10-28%, head around y=34-54%) stands Emperor Wen relatively small at the field edge looking sympathetically across the land with one plain attendant slightly behind. CENTRE and RIGHT (x=34-92%) stretch overgrown fallow fields, an old wooden plough, and a few returning farming families of varied ages carrying hoes and seed baskets to restart farming. Wide open pale sky across top strip (y=0-16%) and upper corners (y=8-28%); quiet dirt lane along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `wenjing-reign/panel-02.jpg` — 文帝輕徭薄賦 / Emperor Wen eases burdens
- **Slug / Filename:** `wenjing-reign` / `public/images/comics/wenjing-reign/panel-02.jpg`
- **Date (HKT):** `2026-12-29 19:57 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/emperor-wen-han.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 serene restrained Western Han court hall scene: Emperor Wen reducing land taxes and curbing spending so households can recover. Reference image: image 1 is Emperor Wen of Han (40s-50s, mild gentle oval face, neat short dark beard with grey strands, restrained Han flat-topped mianguan crown, muted black-and-ochre court robes). Composition staging: LEFT (x=12-38%, head strictly in middle band y=26-50%) stands Emperor Wen calmly presenting completely blank unlettered wooden tallies (NO tax figures or writing). RIGHT (x=48-90%, heads y=30-58%) show unnamed Han officials passing grain baskets and clay jars to grateful ordinary farming families (varied faces, ages, humble hemp clothes) visible in the courtyard threshold beyond the open hall doorway. Leave top strip (y=0-16%) and upper-right corner (x=66-98%, y=8-28%) as calm plain hall beams and pale courtyard sky; quiet floor along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `wenjing-reign/panel-03.jpg` — 景帝延續恢復 / Emperor Jing continues the recovery
- **Slug / Filename:** `wenjing-reign` / `public/images/comics/wenjing-reign/panel-03.jpg`
- **Date (HKT):** `2026-12-29 19:57 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/emperor-jing-han.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 prosperous austere Western Han state granary scene: Emperor Jing continuing recovery as grain reserves fill. Reference image: image 1 is Emperor Jing of Han (30s-40s, narrower firmer angular face, harder set mouth, tenser vigilant gaze, shorter neat dark beard, Han flat-topped mianguan crown, darker deep-crimson-and-black imperial court robes — clearly younger and firmer than Emperor Wen). Composition staging: LEFT (x=12-36%, head strictly in middle band y=26-50%) stands Emperor Jing inspecting reserves with steady watchful posture. RIGHT (x=46-92%) shows wide open wooden state granary storehouses piled high with woven grain sacks and overflowing millet bins as varied unnamed granary workers stack and weigh grain using blank unmarked measures. Leave top strip (y=0-16%) and upper-left corner (x=2-34%, y=8-28%) as calm pale overcast sky above granary eaves; quiet packed-earth yard across bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `wenjing-reign/panel-04.jpg` — 削藩與七國 / Reducing kingdoms, then revolt
- **Slug / Filename:** `wenjing-reign` / `public/images/comics/wenjing-reign/panel-04.jpg`
- **Date (HKT):** `2026-12-29 19:57 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/emperor-jing-han.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 tense Western Han political-crisis scene, 154 BCE: Emperor Jing reducing feudal kingdom lands as the Seven States rise in revolt. Reference image: image 1 is Emperor Jing of Han (30s-40s, narrower firmer angular face, harder set mouth, tenser vigilant gaze, shorter neat dark beard, Han flat-topped mianguan crown, darker deep-crimson-and-black imperial court robes). Composition staging: LEFT (x=10-38%, head strictly in middle band y=26-50%) stands Emperor Jing stern inside a shadowed Chang'an palace colonnade holding a completely blank edict scroll. RIGHT (x=48-92%, blended across an open misty courtyard into the distant provinces) shows unnamed regional kings and marching rebel kingdom troops of varied faces (none copying Jing) advancing under completely blank unlettered banners with tense storm clouds overhead. Leave top strip (y=0-16%) and upper-right corner (x=66-98%, y=8-28%) as open shadowed rafters and pale stormy sky; quiet stone margin at bottom (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `wenjing-reign/panel-05.jpg` — 平亂之後 / After the revolt
- **Slug / Filename:** `wenjing-reign` / `public/images/comics/wenjing-reign/panel-05.jpg`
- **Date (HKT):** `2026-12-29 19:57 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/emperor-jing-han.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sober aftermath scene after the Seven States revolt is crushed: Emperor Jing consolidating court administration over the kingdoms. Reference image: image 1 is Emperor Jing of Han (30s-40s, narrower firmer angular face, harder set mouth, tenser vigilant gaze, shorter neat dark beard, Han flat-topped mianguan crown, darker deep-crimson-and-black imperial court robes). Composition staging: LEFT (x=12-36%, head strictly in middle band y=26-50%) stands Emperor Jing calm yet guarded overlooking the courtyard. RIGHT (x=48-90%) shows a quieter regional kingdom office hall where newly appointed imperial Han court officials (varied ages and faces in formal black-and-ochre court caps) take charge of completely blank wooden tally racks and unlabelled stacked bamboo slips. Leave top strip (y=0-16%) and both upper corners (y=8-28%) as calm pale sky and uncluttered shadowed eaves; quiet stone terrace along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 33: `weiqing-huoqubing` — 衛青、霍去病北擊匈奴

### `weiqing-huoqubing/panel-01.jpg` — 武帝北顧 / Emperor Wu looks north
- **Slug / Filename:** `weiqing-huoqubing` / `public/images/comics/weiqing-huoqubing/panel-01.jpg`
- **Date (HKT):** `2026-12-29 19:58 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/emperor-wu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 commanding Western Han Chang'an war-council hall scene: Emperor Wu turning his gaze north to curb Xiongnu incursions. Reference image: image 1 is Emperor Wu of Han (40s, sharp aquiline features, keen authoritative eyes, neat black trimmed beard, Han imperial flat-topped mianguan crown with white jade beads, black-and-vermilion imperial silk robes with gold embroidered borders, NO field helmet). Composition staging: LEFT (x=12-40%, head strictly in middle band y=26-50%) stands Emperor Wu authoritative beside varied unnamed Han military officers (distinct older/younger faces in Han dark caps/light armour). RIGHT (x=50-92%) displays a large completely blank unlabelled raised terrain table / northern landscape relief showing rivers, steppe ridges, and passes with zero writing or labels, fading into faint northern mountain mist. Leave top strip (y=0-16%) and upper-right corner (x=66-98%, y=8-28%) as calm shadowed timber hall beams; quiet stone floor along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `weiqing-huoqubing/panel-02.jpg` — 衛青收復河套 / Wei Qing recovers the Ordos
- **Slug / Filename:** `weiqing-huoqubing` / `public/images/comics/weiqing-huoqubing/panel-02.jpg`
- **Date (HKT):** `2026-12-29 19:58 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/wei-qing.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sweeping Western Han northern frontier campaign scene: veteran commander Wei Qing recovering the Ordos region. Reference image: image 1 is Wei Qing (40s, broad square weathered face, steady battle-hardened eyes, short dark beard, Han iron field helmet, dark iron lamellar armour, muted ochre frontier cloak — older and heavier in build). Composition staging: LEFT (x=12-40%, head strictly in middle band y=26-50%) shows Wei Qing mounted on horseback or standing firmly on the Ordos grassland bluff giving a steady command hand signal. RIGHT (x=46-94%) sweeps across a broad bending northern river (Yellow River loop) and open windy steppe where varied Han cavalry advance and distant unnamed Xiongnu riders withdraw under blank banners. Wide pale northern sky across top strip (y=0-16%) and upper-left corner (x=2-34%, y=8-28%); quiet grassy bluff along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `weiqing-huoqubing/panel-03.jpg` — 霍去病進軍河西 / Huo Qubing enters Hexi
- **Slug / Filename:** `weiqing-huoqubing` / `public/images/comics/weiqing-huoqubing/panel-03.jpg`
- **Date (HKT):** `2026-12-29 19:58 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/huo-qubing.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dynamic Western Han cavalry expedition scene, 121 BCE: young commander Huo Qubing sweeping rapidly into the Hexi Corridor. Reference image: image 1 is Huo Qubing (late teens to early 20s, lean intense youthful face, clean-shaven, fierce sharp eyes, lighter bronze-and-leather cavalry helmet, dark teal-and-iron light riding armour with fluttering crimson neck-scarf — much younger, leaner, and faster silhouette than veteran Wei Qing). Composition staging: LEFT (x=12-40%, head strictly in middle band y=26-50%) shows Huo Qubing riding briskly forward on a dark warhorse, wind whipping his scarf. RIGHT (x=46-94%) opens onto the sweeping arid Hexi Corridor with gravel plains, pale desert dunes, distant snow-rimmed mountains, and swift varied Han cavalry riders kicking up dust under blank pennants. Wide pale desert sky across top strip (y=0-16%) and upper-right corner (x=66-98%, y=8-28%); quiet dusty trail along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `weiqing-huoqubing/panel-04.jpg` — 分路深入漠北 / Separate advances north of the Gobi
- **Slug / Filename:** `weiqing-huoqubing` / `public/images/comics/weiqing-huoqubing/panel-04.jpg`
- **Date (HKT):** `2026-12-29 19:58 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/wei-qing.jpg`, `public/images/figures/huo-qubing.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 epic 119 BCE Mobei campaign panorama: Wei Qing and Huo Qubing advancing on separate columns deep across the Gobi desert while heavy supply carts struggle behind. Reference images: image 1 is veteran Wei Qing (40s, broad square weathered face, short dark beard, Han iron helmet, dark lamellar armour, ochre frontier cloak); image 2 is young Huo Qubing (late teens/early 20s, lean clean-shaven youthful face, bronze-and-leather helmet, dark teal-and-iron light armour, crimson scarf). Keep their ages, faces, helmets, and silhouettes unmistakably distinct. Composition staging: LEFT (x=8-38%, Wei Qing's head in middle band y=28-52%) shows Wei Qing leading his sturdy cavalry column with wooden fodder carts struggling in dust behind him. CENTRE (x=38-62%) shows vast pale Gobi desert haze and drifting wind separating the two routes. RIGHT (x=62-92%, Huo Qubing's head in middle band y=28-52%) shows Huo Qubing leading his lighter swift cavalry column northward under blank pennants. Wide open pale desert sky across top strip (y=0-16%) and both upper corners (y=8-28%); quiet dusty steppe across bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `weiqing-huoqubing/panel-05.jpg` — 封狼居胥與代價 / Langjuxu and the cost
- **Slug / Filename:** `weiqing-huoqubing` / `public/images/comics/weiqing-huoqubing/panel-05.jpg`
- **Date (HKT):** `2026-12-29 19:58 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/huo-qubing.jpg`, `public/images/figures/wei-qing.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 solemn yet sobering aftermath scene of the 119 BCE northern steppe expedition: Huo Qubing performing the mountain sacrifice rite while exhausted horses and empty supply carts reveal the enormous cost. Reference images: image 1 is young Huo Qubing (late teens/early 20s, lean clean-shaven youthful face, bronze-and-leather helmet, dark teal-and-iron light armour, crimson scarf); image 2 is veteran Wei Qing (40s, broad square weathered face, short dark beard, Han iron helmet, dark lamellar armour, ochre cloak). Composition staging: LEFT (x=10-42%, Huo Qubing's head strictly in middle band y=26-50%) stands Huo Qubing on a windswept rocky height before a simple piled bare earth-and-stone ritual mound/altar (COMPLETELY bare uncarved rocks — ZERO inscriptions, ZERO stele writing, ZERO banners with text), offering a quiet bronze ritual vessel. RIGHT (x=54-92%) slopes down to weary spent warhorses with drooping heads, empty cracked wooden fodder carts, tired varied soldiers, and a smaller Wei Qing standing beside the distant second column. Wide cold pale northern sky across top strip (y=0-16%) and upper corners (y=8-28%); quiet stony slope along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```
