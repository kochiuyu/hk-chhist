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

---

## Strip 34: `huoguang-yellow-turbans` — 霍光輔政至東漢黃巾起義

### `huoguang-yellow-turbans/panel-01.jpg` — 幼主即位 / A child on the throne
- **Slug / Filename:** `huoguang-yellow-turbans` / `public/images/comics/huoguang-yellow-turbans/panel-01.jpg`
- **Date (HKT):** `2026-12-29 20:03 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/huo-guang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 solemn Western Han Chang'an palace court scene, 87 BCE: regent-minister Huo Guang guiding a very young child emperor. Reference image: image 1 is Huo Guang (50s, heavy solemn lined face, firm composed gaze, neat grey-streaked beard, tall black Han official court cap, dark plum-and-ink official court robes, holding a completely blank unlettered ivory-and-wood court tablet). Composition staging: LEFT (x=12-40%, head strictly in middle band y=26-50%) stands Huo Guang authoritative and steady holding his blank tablet. RIGHT (x=54-88%, head y=32-58%) sits a much smaller unnamed child emperor (boy around 8-10 in oversized muted Han imperial robes and small flat-topped crown, distinct youthful face) flanked by varied unnamed older ministers bowing quietly in the hall background. Leave top strip (y=0-16%) and upper-right corner (x=66-98%, y=8-28%) as calm shadowed timber hall beams and empty plaster wall; quiet stone floor across bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `huoguang-yellow-turbans/panel-02.jpg` — 廢立之權 / Replacing an emperor
- **Slug / Filename:** `huoguang-yellow-turbans` / `public/images/comics/huoguang-yellow-turbans/panel-02.jpg`
- **Date (HKT):** `2026-12-29 20:02 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/huo-guang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 tense Western Han Chang'an throne-hall politics scene: Huo Guang orchestrating the deposition of one prince and elevation of another. Reference image: image 1 is Huo Guang (50s, heavy solemn lined face, firm composed gaze, neat grey-streaked beard, tall black Han official court cap, dark plum-and-ink official court robes). Composition staging: LEFT (x=12-38%, head strictly in middle band y=26-50%) stands Huo Guang gravely presenting a completely blank unrolled memorial scroll beside stern palace guards in shadow. RIGHT (x=48-90%, heads y=28-56%) shows two completely distinct unnamed Han princes: one slightly heavier young prince turning away down a shadowed hall corridor leaving the court, and another composed younger prince stepping forward in plain noble robes (neither copying Huo Guang's face). Leave top strip (y=0-16%) and upper corners (y=8-28%) as open shadowed hall rafters; quiet stone floor across bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `huoguang-yellow-turbans/panel-03.jpg` — 東漢末年民怨 / Late Eastern Han distress
- **Slug / Filename:** `huoguang-yellow-turbans` / `public/images/comics/huoguang-yellow-turbans/panel-03.jpg`
- **Date (HKT):** `2026-12-29 20:02 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 bleak late Eastern Han rural village scene centuries after Huo Guang showing land concentration, drought, disease, and hardship (NO named figures, NO Huo Guang, NO court officials). Composition staging: CENTRE (x=16-84%, y=30-74%) depicts a dusty crowded village lane flanked by weathered thatched huts and dry parched fields with thin stunted crops; tired poor farming families, elderly villagers resting weakly on wooden stools, and worried parents carrying small empty grain baskets move quietly along the lane (all varied ages, faces, worn hemp clothes). Keep LEFT and RIGHT edges as quiet earthen margins and leaning fences. Wide pale grey overcast sky across top strip (y=0-16%) and upper corners (y=8-28%); quiet dusty lane foreground across bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `huoguang-yellow-turbans/panel-04.jpg` — 張角與太平道 / Zhang Jue and the Way of Great Peace
- **Slug / Filename:** `huoguang-yellow-turbans` / `public/images/comics/huoguang-yellow-turbans/panel-04.jpg`
- **Date (HKT):** `2026-12-29 20:02 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/zhang-jiao.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dramatic late Eastern Han rain-dusk gathering scene, 184 CE: Zhang Jue rallying followers of the Way of Great Peace outside a modest rural shrine. Reference image: image 1 is Zhang Jue (40s-50s, intense gaunt hollow-cheeked face, fervent piercing eyes, longer slightly unkempt dark beard with grey strands, weathered muted-yellow cloth head-wrap tied around head, coarse patched ochre-and-hemp robes — NO official cap, NO court tablet, NO armour). Composition staging: LEFT (x=12-38%, head strictly in middle band y=26-50%) stands Zhang Jue raising one hand in fervent address under slanting light rain beside a plain weathered rural shrine. RIGHT (x=46-92%, heads y=32-62%) gathers a dense varied crowd of impoverished farmers and followers wearing plain blank yellow cloth headbands (distinct ages, faces, rough tunics, carrying plain wooden staves — ZERO talisman papers, ZERO slogans, ZERO written banners). Moody rainy overcast dusk sky across top strip (y=0-16%) and upper-right corner (x=66-98%, y=8-28%); quiet wet dirt ground across bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `huoguang-yellow-turbans/panel-05.jpg` — 地方將領坐大 / Regional commanders gain armies
- **Slug / Filename:** `huoguang-yellow-turbans` / `public/images/comics/huoguang-yellow-turbans/panel-05.jpg`
- **Date (HKT):** `2026-12-29 20:02 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 late Eastern Han military-power-shift scene (NO named figures, Zhang Jue absent): regional commanders growing strong while raising local armies to suppress unrest. Composition staging: LEFT (x=10-42%, head strictly in middle band y=26-50%) shows a stern unnamed regional Han commander (distinct bearded face, Han iron helmet, dark lamellar armour, crimson cloak) standing on a wooden review platform inspecting newly recruited local troops forming ranks below with completely blank unlettered banners. RIGHT (x=54-92%) opens over hazy rural hills with distant drifting grey smoke above faraway settlements and quiet dusk sky (classroom-safe, no fighting or gore). Wide pale smoky sky across top strip (y=0-16%) and upper-left corner (x=2-34%, y=8-28%); quiet packed-earth camp yard across bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 35: `sunquan-three-kingdoms` — 孫權定江東與三國鼎立

### `sunquan-three-kingdoms/panel-01.jpg` — 繼承江東 / Inheriting Jiangdong
- **Slug / Filename:** `sunquan-three-kingdoms` / `public/images/comics/sunquan-three-kingdoms/panel-01.jpg`
- **Date (HKT):** `2026-12-29 20:04 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/sun-quan.jpg`, `public/images/figures/zhou-yu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 misty Jiangdong Yangtze command scene: Sun Quan inheriting leadership and consulting his trusted commander Zhou Yu on defending the lower river. Reference images: image 1 is Sun Quan (30s, broad square confident face, neat dark trimmed beard, Eastern Wu noble dark silk cap with pale flowing ribbons, indigo-and-muted-crimson Wu court robes); image 2 is Zhou Yu (early 30s, refined noble features, clean-shaven, high neat topknot with silver-bronze hairpiece, crisp off-white and deep crimson silk cloak over silver-bronze lamellar armour). Keep both faces, builds, and outfits unmistakably distinct. Composition staging: LEFT (x=12-38%, head strictly in middle band y=26-50%) stands Sun Quan poised overlooking the river. RIGHT (x=54-84%, head y=26-50%) stands Zhou Yu beside varied unnamed Wu officers gesturing calmly toward the distant misty upstream Yangtze channels behind them. Wide pale river haze sky across top strip (y=0-16%) and upper-right corner (x=66-98%, y=8-28%); quiet timber terrace along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `sunquan-three-kingdoms/panel-02.jpg` — 赤壁之後保住江東 / After Red Cliffs
- **Slug / Filename:** `sunquan-three-kingdoms` / `public/images/comics/sunquan-three-kingdoms/panel-02.jpg`
- **Date (HKT):** `2026-12-29 20:04 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/sun-quan.jpg`, `public/images/figures/zhou-yu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 fresh riverside hilltop command-post scene AFTER the 208 CE Battle of Red Cliffs (calm aftermath perspective from land — NOT a close-up blazing fire-ship battle shot). Reference images: image 1 is Sun Quan (30s, broad square confident face, neat dark trimmed beard, Eastern Wu dark silk cap with pale ribbons, indigo-and-crimson robes); image 2 is Zhou Yu (early 30s, refined noble clean-shaven face, high neat topknot with silver-bronze hairpiece, off-white and deep crimson cloak over silver-bronze armour). Keep both faces unmistakably distinct. Composition staging: LEFT (x=10-34%, head strictly in middle band y=26-50%) stands Sun Quan steadying the southern shore command post. CENTRE (x=38-60%, head y=28-52%) stands Zhou Yu watching the river calmly alongside varied unnamed Wu sailors and officers. RIGHT (x=62-94%) reveals the wide misty Yangtze far below with small distant northern ships retreating north under fading smoke clouds. Wide pale sky across top strip (y=0-16%) and both upper corners (y=8-28%); quiet grassy ridge across bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `sunquan-three-kingdoms/panel-03.jpg` — 曹丕代漢 / Cao Pi replaces Han
- **Slug / Filename:** `sunquan-three-kingdoms` / `public/images/comics/sunquan-three-kingdoms/panel-03.jpg`
- **Date (HKT):** `2026-12-29 20:04 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/cao-pi.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 solemn formal Luoyang palace hall scene, 220 CE: Cao Pi replacing the last Han emperor and founding Wei. Reference image: image 1 is Cao Pi (30s, leaner scholarly-imperial oval face, poised cool eyes, neat short dark beard, formal Wei imperial cap crown, dark charcoal-black and muted-gold court robes — clearly distinct from Cao Cao, NO battlefield cloak or armour). Composition staging: LEFT (x=12-40%, head strictly in middle band y=26-50%) stands Cao Pi poised and formal in the elevated Wei court position, flanked by varied unnamed Wei officials in dark court caps. RIGHT (x=54-88%, head y=30-56%) shows the unnamed last Han emperor (younger tired face, muted pale Han robes, smaller humbled posture — distinct from Cao Pi) calmly stepping aside and bowing slightly to yield the hall. Leave top strip (y=0-16%) and upper-right corner (x=66-98%, y=8-28%) as calm shadowed timber hall beams and empty plaster wall; quiet stone floor along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `sunquan-three-kingdoms/panel-04.jpg` — 稱帝有先後 / Imperial titles came later
- **Slug / Filename:** `sunquan-three-kingdoms` / `public/images/comics/sunquan-three-kingdoms/panel-04.jpg`
- **Date (HKT):** `2026-12-29 20:04 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/sun-quan.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 measured Jiangdong river-fortress scene showing Sun Quan ruling Wuchang as King of Wu before taking the imperial title years later (do NOT show other emperors in this panel). Reference image: image 1 is Sun Quan (30s, broad square confident face, neat dark trimmed beard, Eastern Wu noble dark silk cap with pale flowing ribbons, indigo-and-muted-crimson Wu court robes). Composition staging: LEFT (x=12-38%, head strictly in middle band y=26-50%) stands Sun Quan calm and watchful on a riverside stone balcony beside varied unnamed Wu civil officials holding blank tablets. RIGHT (x=48-94%) reveals the broad Yangtze fleet moored in orderly ranks with completely blank unlettered sails and pennants under steady coastal clouds. Wide pale sky across top strip (y=0-16%) and upper-left corner (x=2-34%, y=8-28%); quiet stone balustrade along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `sunquan-three-kingdoms/panel-05.jpg` — 229 年三國並立 / Three emperors by 229
- **Slug / Filename:** `sunquan-three-kingdoms` / `public/images/comics/sunquan-three-kingdoms/panel-05.jpg`
- **Date (HKT):** `2026-12-29 20:04 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/sun-quan.jpg`, `public/images/figures/cao-pi.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 atmospheric soft-blend split composition illustrating the established Three Kingdoms imperial standoff by 229 CE (soft misty ink-wash transition down the centre, NO hard black divider line). Reference images: image 1 is Sun Quan (30s, broad square confident face, neat dark trimmed beard, Eastern Wu noble dark silk cap with pale ribbons, indigo-and-muted-crimson robes); image 2 is Cao Pi (30s, leaner scholarly-imperial oval face, cool discerning eyes, neat short dark beard, Wei imperial flat-topped crown, dark charcoal-black and muted-gold court robes). Keep the two rulers unmistakably distinct in face, headgear, and palette. Composition staging: LEFT half (x=8-44%, Sun Quan's head strictly in middle band y=26-50%) shows Sun Quan presiding solemnly at his southern Jianye court terrace with misty river sails behind him. RIGHT half (x=58-92%, slightly smaller in recessed northern light, Cao Pi's head y=30-54%) shows Cao Pi standing composed inside a shadowed northern Luoyang hall. Wide open pale sky across top strip (y=0-16%), both upper corners (y=8-28%), and central mist divider; quiet low stone terrace along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 36: `western-jin-unification` — 晉武帝統一與八王之亂

### `western-jin-unification/panel-01.jpg` — 魏滅蜀漢 / Wei conquers Shu Han
- **Slug / Filename:** `western-jin-unification` / `public/images/comics/western-jin-unification/panel-01.jpg`
- **Date (HKT):** `2026-12-29 20:06 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 solemn 263 CE military transition scene: Wei forces receiving the peaceful surrender of Chengdu from Shu Han (NO Emperor Wu of Jin, NO Jin imperial dress). Composition staging: CENTRE (x=22-78%, y=30-72%) depicts the open city gate of Chengdu framed by misty wooden walls where varied unnamed Wei officers in dark grey-black armour accept a folded blank document from subdued unnamed Shu defenders in muted jade-and-brown robes laying down plain wooden spears (classroom-safe, zero fighting or gore, blank banners). LEFT and RIGHT margins show steep winding misty Sichuan mountain roads disappearing into haze. Wide pale overcast sky across top strip (y=0-16%) and upper corners (y=8-28%); quiet dusty gate approach along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `western-jin-unification/panel-02.jpg` — 代魏建晉 / Founding Jin
- **Slug / Filename:** `western-jin-unification` / `public/images/comics/western-jin-unification/panel-02.jpg`
- **Date (HKT):** `2026-12-29 20:06 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/emperor-wu-jin.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 grand yet restrained Luoyang palace hall scene, 265/266 CE: Sima Yan founding the Western Jin dynasty as Emperor Wu of Jin. Reference image: image 1 is Emperor Wu of Jin / Sima Yan (30s-40s, composed square-oval face, dignified assured gaze, neat full dark beard, formal Jin flat-topped imperial crown, muted deep-crimson-and-gold court robes — clearly distinct from Cao Pi's leaner black-gold Wei look). Composition staging: LEFT (x=12-40%, head strictly in middle band y=26-50%) stands Emperor Wu of Jin poised and dignified on a low stone dais. RIGHT (x=50-90%, heads y=30-58%) shows the warm timber Luoyang throne hall lined with varied unnamed Wei-Jin civil and military officials bowing politely in quiet formal robes. Leave top strip (y=0-16%) and upper-right corner (x=66-98%, y=8-28%) as calm shadowed timber hall beams and plain plaster wall; quiet stone floor along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `western-jin-unification/panel-03.jpg` — 準備攻吳 / Preparing against Wu
- **Slug / Filename:** `western-jin-unification` / `public/images/comics/western-jin-unification/panel-03.jpg`
- **Date (HKT):** `2026-12-29 20:06 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/emperor-wu-jin.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 industrious Western Jin military preparation scene: Emperor Wu of Jin overseeing river shipyard construction ahead of the campaign against Wu. Reference image: image 1 is Emperor Wu of Jin (30s-40s, composed square-oval face, dignified assured gaze, neat full dark beard, formal Jin flat-topped imperial crown, muted deep-crimson-and-gold court robes). Composition staging: LEFT (x=12-38%, head strictly in middle band y=26-50%) stands Emperor Wu of Jin on a wooden overlook beside two varied unnamed Jin officers pointing down toward the yards. RIGHT (x=46-94%) sweeps across bustling wooden riverbank shipyards where towering timber warship hulls sit on scaffolding while varied shipwrights hammer planks, carry beams, and raise completely blank unlettered sails and pennants. Wide pale overcast sky across top strip (y=0-16%) and upper-left corner (x=2-34%, y=8-28%); quiet dirt bank across bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `western-jin-unification/panel-04.jpg` — 滅吳統一 / Conquering Wu
- **Slug / Filename:** `western-jin-unification` / `public/images/comics/western-jin-unification/panel-04.jpg`
- **Date (HKT):** `2026-12-29 20:06 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/emperor-wu-jin.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sweeping 280 CE unification scene: Western Jin ending the Three Kingdoms as forces cross the Yangtze to conquer Wu. Reference image: image 1 is Emperor Wu of Jin (30s-40s, composed square-oval face, dignified assured gaze, neat full dark beard, formal Jin flat-topped imperial crown, muted deep-crimson-and-gold court robes). Composition staging: LEFT (x=12-38%, head strictly in middle band y=26-50%) stands Emperor Wu of Jin calm and resolute on a raised river terrace. RIGHT (x=46-94%) opens onto the broad misty Yangtze where orderly Jin transport boats and soldiers (varied faces, blank crimson-and-ochre banners) cross smoothly toward an open southern walled city gate in the distance (classroom-safe, zero combat or gore). Wide pale sky across top strip (y=0-16%) and upper-right corner (x=66-98%, y=8-28%); quiet stone landing along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `western-jin-unification/panel-05.jpg` — 八王之亂 / War of the Eight Princes
- **Slug / Filename:** `western-jin-unification` / `public/images/comics/western-jin-unification/panel-05.jpg`
- **Date (HKT):** `2026-12-29 20:06 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 tense sobering Western Jin civil-strife landscape, 291 CE onward: the War of the Eight Princes weakening northern defences and damaging farmland (NO Emperor Wu of Jin — he died in 290; NO living figure copying his face). Composition staging: CENTRE (x=16-84%, y=30-74%) depicts two rival unnamed Jin princely military camps facing off across a broad trampled plain, each headed by distinct unnamed aristocratic commanders (varied ages, beards, helmets/caps) surrounded by spear-bearing troops under completely blank unlettered banners of differing muted tones (slate-blue vs rust-ochre). LEFT and RIGHT margins show torn trampled wheat fields, overturned carts, and thin distant smoke haze drifting calmly (classroom-safe, zero fighting or gore). Wide moody pale grey sky across top strip (y=0-16%) and upper corners (y=8-28%); quiet rutted field margin along bottom (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 37: `late-sui-rebellions` — 楊玄感反隋與瓦崗軍起義

### `late-sui-rebellions/panel-01.jpg` — 楊素出上游 / Yang Su on the upper Yangzi
- **Slug / Filename:** `late-sui-rebellions` / `public/images/comics/late-sui-rebellions/panel-01.jpg`
- **Date (HKT):** `2026-12-29 20:08 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/yang-su.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sweeping 588 CE Sui upper Yangtze river campaign scene: veteran admiral Yang Su advancing east against Chen aboard large river warships. Reference image: image 1 is Yang Su (50s, broad weathered commanding face, full grey-streaked dark beard, Sui iron field helmet, dark iron lamellar armour, slate-blue river-campaign cloak). Composition staging: LEFT (x=12-38%, head strictly in middle band y=26-50%) stands Yang Su resolute on the forward wooden deck of a flagship alongside varied unnamed Sui sailors and oarsmen. RIGHT (x=46-94%) sweeps down the misty upper Yangtze gorges lined with towering multi-deck wooden Sui warships under completely blank unlettered sails and pennants. Wide pale river sky across top strip (y=0-16%) and upper-right corner (x=66-98%, y=8-28%); quiet deck rail along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `late-sui-rebellions/panel-02.jpg` — 江南再亂 / Jiangnan rises again
- **Slug / Filename:** `late-sui-rebellions` / `public/images/comics/late-sui-rebellions/panel-02.jpg`
- **Date (HKT):** `2026-12-29 20:08 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/yang-su.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 tense 590 CE Jiangnan campaign scene after the fall of Chen: veteran Sui commander Yang Su sent back into the field to pacify southern local resistance. Reference image: image 1 is Yang Su (50s, broad weathered commanding face, full grey-streaked dark beard, Sui iron field helmet, dark iron lamellar armour, slate-blue river-campaign cloak). Composition staging: LEFT (x=12-38%, head strictly in middle band y=26-50%) stands Yang Su watchful along a stone canal bank with Sui soldiers carrying blank banners. RIGHT (x=48-92%) shows southern whitewashed canal-town roofs, stone arch bridges, distant thin rising smoke, and scattered unnamed local fighters retreating across mist (classroom-safe, zero fighting or gore). Wide pale overcast sky across top strip (y=0-16%) and upper-left corner (x=2-34%, y=8-28%); quiet canal bank along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `late-sui-rebellions/panel-03.jpg` — 黎陽督運 / Supplies at Liyang
- **Slug / Filename:** `late-sui-rebellions` / `public/images/comics/late-sui-rebellions/panel-03.jpg`
- **Date (HKT):** `2026-12-29 20:08 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/yang-xuangan.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 busy 613 CE Sui logistics-depot scene at Liyang granary: ambitious young official Yang Xuangan overseeing concentrated workers and military grain carts (clearly distinct from his grey-bearded father Yang Su's river fleet). Reference image: image 1 is Yang Xuangan (30s, narrower sharp angular face, restless ambitious eyes, short dark trimmed beard, Sui official-military lacquered dark cap, dark teal-and-bronze robes over light breast armour). Composition staging: LEFT (x=12-38%, head strictly in middle band y=26-50%) stands Yang Xuangan calculating and watchful beside a stack of blank unlettered supply tallies. RIGHT (x=46-94%) spreads out sprawling walled Liyang granary yards packed with timber storehouses, lined wooden grain carts, piled hemp sacks, and crowded varied grain porters hauling loads at dusk. Wide pale dusk sky across top strip (y=0-16%) and upper-right corner (x=66-98%, y=8-28%); quiet dusty granary lane along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `late-sui-rebellions/panel-04.jpg` — 楊玄感起兵 / Yang Xuangan revolts
- **Slug / Filename:** `late-sui-rebellions` / `public/images/comics/late-sui-rebellions/panel-04.jpg`
- **Date (HKT):** `2026-12-29 20:08 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/yang-xuangan.jpg`, `public/images/figures/li-mi-wagang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 urgent 613 CE revolt scene: Yang Xuangan revolting at Liyang with his adviser Li Mi looking toward distant Luoyang walls. Reference images: image 1 is Yang Xuangan (30s, narrower sharp angular face, short dark beard, Sui official-military lacquered dark cap, dark teal-and-bronze robes over light breast armour); image 2 is Li Mi (30s, lean calculating planning face, alert brows, light neat beard, practical dark cloth-and-leather cap, ash-brown-and-ochre layered field robes — clearly distinct from Yang Xuangan). Composition staging: LEFT (x=10-38%, Yang Xuangan's head strictly in middle band y=26-50%) shows Yang Xuangan gesturing determinedly as varied armed supply workers and rebel recruits rally beneath completely blank unlettered banners. RIGHT (x=54-86%, Li Mi's head strictly in middle band y=26-50%) shows adviser Li Mi holding a blank wooden tally and looking intently toward the distant fortified walls of Luoyang under moody dusk clouds. Wide pale dusk sky across top strip (y=0-16%) and both upper corners (y=8-28%); quiet dusty road across bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `late-sui-rebellions/panel-05.jpg` — 瓦崗開倉 / Wagang opens the granary
- **Slug / Filename:** `late-sui-rebellions` / `public/images/comics/late-sui-rebellions/panel-05.jpg`
- **Date (HKT):** `2026-12-29 20:08 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/li-mi-wagang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dramatic 617 CE Wagang uprising scene: Li Mi at Xingluo Granary distributing grain to hungry crowds (NO Sui official splendour, distinct from both Yangs). Reference image: image 1 is Li Mi (30s, lean calculating planning face, alert brows, light neat dark beard, practical dark cloth-and-leather rebel commander cap, ash-brown-and-ochre layered field robes). Composition staging: LEFT (x=12-40%, head strictly in middle band y=26-50%) stands Li Mi directing grain distribution alongside an unnamed rugged bearded rebel chief (for Zhai Rang, completely different older broad face and rough leather coat). RIGHT (x=48-94%) shows massive open wooden granary doors piled with overflowing sacks of millet and grain being ladled out to crowds of relieved hungry commoners, women, elderly, and young recruits carrying cloth bags and baskets (varied ages and faces). Wide pale overcast sky across top strip (y=0-16%) and upper-right corner (x=66-98%, y=8-28%); quiet earthen yard across bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 38: `xuanwumen-lijing` — 玄武門之變與李靖滅東突厥（天可汗）

### `xuanwumen-lijing/panel-01.jpg` — 兄弟爭位 / Brothers and the succession
- **Slug / Filename:** `xuanwumen-lijing` / `public/images/comics/xuanwumen-lijing/panel-01.jpg`
- **Date (HKT):** `2026-12-29 20:13 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/tang-taizong.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 tense early Tang Chang'an palace court scene before 626 CE: royal brothers competing over the succession. Reference image: image 1 is Emperor Taizong of Tang / Li Shimin (30s, strong noble brow, keen resolute eyes, full sculpted dark black beard and mustache, Tang black silk futou cap — here wearing dark slate-blue-and-crimson Tang PRINCE court robes, NOT imperial yellow yet!). Composition staging: LEFT (x=12-38%, head strictly in middle band y=26-50%) stands Li Shimin composed yet intense, hands resting quietly near his belt. RIGHT (x=54-88%, head y=28-52%) stands the unnamed crown prince (distinct slightly broader face, muted jade-and-crimson noble robes) gazing back coolly; between them in the deeper hall recess sits an older unnamed grey-bearded emperor (Li Yuan) in golden-amber Tang imperial robes observing heavily. Leave top strip (y=0-16%) and upper-right corner (x=66-98%, y=8-28%) as calm shadowed timber hall beams and empty plaster wall; quiet stone floor along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `xuanwumen-lijing/panel-02.jpg` — 玄武門 / Xuanwu Gate
- **Slug / Filename:** `xuanwumen-lijing` / `public/images/comics/xuanwumen-lijing/panel-02.jpg`
- **Date (HKT):** `2026-12-29 20:13 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/tang-taizong.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 tense dawn standoff scene at Xuanwu Gate, 626 CE (classroom-safe, zero bloodshed or gore). Reference image: image 1 is Li Shimin / future Emperor Taizong (30s, strong noble brow, keen resolute eyes, full sculpted dark black beard, Tang iron-and-leather light armour over dark slate-blue prince tunic — NOT imperial yellow yet). Composition staging: LEFT (x=12-38%, head strictly in middle band y=26-50%) shows Li Shimin gripping his bow/sword hilt resolutely inside the shadowed stone gate courtyard flanked by alert loyal guards. RIGHT (x=48-92%) shows the looming dark timber-and-brick Xuanwu Gate archway (completely blank gate plaque) as unnamed rival mounted brothers and nervous gate guards halt in a tense morning-mist standoff under raised spears. Shadowed gate eaves and pale dawn sky across top strip (y=0-16%) and upper corners (y=8-28%); quiet flagstone courtyard along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `xuanwumen-lijing/panel-03.jpg` — 東突厥逼近 / Eastern Turks near Chang’an
- **Slug / Filename:** `xuanwumen-lijing` / `public/images/comics/xuanwumen-lijing/panel-03.jpg`
- **Date (HKT):** `2026-12-29 20:13 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/tang-taizong.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 commanding early Tang frontier-watch scene: newly enthroned Emperor Taizong looking north from Chang'an walls toward the distant steppe pressure of the Eastern Turks. Reference image: image 1 is Emperor Taizong of Tang (30s-40s, strong noble brow, confident piercing eyes, full sculpted dark black beard, Tang black silk futou imperial cap, NOW wearing an imperial golden-yellow round-collar robe yuanlingpao with subtle bronze-gold trim). Composition staging: LEFT (x=12-38%, head strictly in middle band y=26-50%) stands Emperor Taizong resolute on the stone rampart terrace. RIGHT (x=48-94%) stretches beyond Chang'an's outer walls toward windswept northern steppe hills where small distant unnamed Turkic cavalry riders watch from a ridge under completely blank banners. Wide pale northern sky across top strip (y=0-16%) and upper-right corner (x=66-98%, y=8-28%); quiet stone parapet along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `xuanwumen-lijing/panel-04.jpg` — 李靖北擊 / Li Jing strikes north
- **Slug / Filename:** `xuanwumen-lijing` / `public/images/comics/xuanwumen-lijing/panel-04.jpg`
- **Date (HKT):** `2026-12-29 20:13 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/li-jing.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sweeping 630 CE northern steppe campaign scene: veteran Tang general Li Jing leading a surprise dawn cavalry advance against the Eastern Turks (clearly distinct from Taizong's golden court dress). Reference image: image 1 is Li Jing (50s, long weathered noble face, calm sharp strategic eyes, neat grey beard, Tang iron helmet, bright-iron lamellar armour, muted dark northern campaign cloak). Composition staging: LEFT (x=12-40%, head strictly in middle band y=26-50%) shows grey-bearded Li Jing mounted on horseback giving a crisp forward command alongside varied Tang cavalrymen carrying blank pennants. RIGHT (x=48-94%) opens across pale frost-mist steppe dawn toward distant startled unnamed Turkic felt-tent camps (yurts) and rushing figures. Wide pale dawn sky across top strip (y=0-16%) and upper-left corner (x=2-34%, y=8-28%); quiet steppe grass along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `xuanwumen-lijing/panel-05.jpg` — 擊敗頡利 / Defeat of Illig Qaghan
- **Slug / Filename:** `xuanwumen-lijing` / `public/images/comics/xuanwumen-lijing/panel-05.jpg`
- **Date (HKT):** `2026-12-29 20:13 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/li-jing.jpg`, `public/images/figures/tang-taizong.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dignified 630 CE Tang victory ceremony scene outdoors on a broad Chang'an courtyard terrace: general Li Jing reporting the defeat of Illig Qaghan to Emperor Taizong. Reference images: image 1 is Li Jing (50s, long weathered noble face, neat grey beard, Tang iron helmet, bright-iron lamellar armour, dark northern cloak); image 2 is Emperor Taizong of Tang (30s-40s, strong noble brow, full sculpted dark black beard, Tang black silk futou cap, imperial golden-yellow round-collar robe). Keep both faces, beards, and outfits unmistakably distinct. Composition staging: LEFT (x=10-38%, Li Jing's head strictly in middle band y=26-50%) stands armoured Li Jing bowing slightly to report victory, with a distinct unnamed captured steppe qaghan (heavy fur-trimmed nomad coat, distinct face, bowed posture, unarmed, hands unbound or held calmly by guards) further back in the midground. RIGHT (x=58-88%, Emperor Taizong's head strictly in middle band y=26-50%) stands Emperor Taizong in imperial yellow receiving the report serenely beneath blank pennants and open northern sky (STRICTLY NO characters or honorifics written on any banner!). Wide open pale sky across top strip (y=0-16%) and upper corners (y=8-28%); quiet stone courtyard along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 39: `kaiyuan-prosperity` — 姚崇輔政與開元盛世

### `kaiyuan-prosperity/panel-01.jpg` — 改元開元 / Beginning Kaiyuan
- **Slug / Filename:** `kaiyuan-prosperity` / `public/images/comics/kaiyuan-prosperity/panel-01.jpg`
- **Date (HKT):** `2026-12-29 20:20 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/tang-xuanzong.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dignified High Tang Chang'an palace throne hall scene, 713 CE: Emperor Xuanzong inaugurating the Kaiyuan era to restore order and governance. Reference image: image 1 is Emperor Xuanzong of Tang (mature/aging noble face, silver-white trimmed beard and mustache, Tang black silk imperial futou cap, golden-amber and dark crimson Tang round-collar imperial robes with subtle gold trim). Composition staging: LEFT (x=12-38%, head strictly in middle band y=26-50%) stands Emperor Xuanzong composed and attentive before a carved low dais. RIGHT (x=48-90%, heads y=30-58%) opens across the bright orderly Chang'an hall lined with varied unnamed Tang courtiers in crimson, slate-blue, and muted jade robes bowing with blank ivory court tablets. Leave top strip (y=0-16%) and upper-right corner (x=66-98%, y=8-28%) as calm shadowed timber hall beams and empty plaster wall; quiet stone floor across bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `kaiyuan-prosperity/panel-02.jpg` — 姚崇輔政 / Yao Chong takes office
- **Slug / Filename:** `kaiyuan-prosperity` / `public/images/comics/kaiyuan-prosperity/panel-02.jpg`
- **Date (HKT):** `2026-12-29 20:15 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/yao-chong.jpg`, `public/images/figures/tang-xuanzong.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 warm authoritative Tang court administration scene: early Kaiyuan chancellor Yao Chong advising Emperor Xuanzong alongside fellow ministers. Reference images: image 1 is Yao Chong (60s, lined experienced administrative face, wise steady eyes, neat grey-white beard, Tang black winged futou official cap, muted crimson round-collar official Tang court robe, holding a completely blank unlettered ivory court tablet); image 2 is Emperor Xuanzong of Tang (dignified noble face, silver-white trimmed beard, Tang black silk futou cap, rich golden-amber and dark crimson imperial robes — clearly keep chancellor crimson distinct from imperial golden-amber). Composition staging: LEFT (x=12-40%, Yao Chong's head strictly in middle band y=26-50%) stands Yao Chong presenting his blank tablet beside an unnamed fellow Tang minister (distinct middle-aged face in muted slate-blue robe). RIGHT (x=58-88%, Xuanzong's head strictly in middle band y=26-50%) stands Emperor Xuanzong listening thoughtfully beside a wooden screen completely blank of writing. Leave top strip (y=0-16%) and upper corners (y=8-28%) as calm shadowed timber hall beams; quiet stone floor along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `kaiyuan-prosperity/panel-03.jpg` — 清查戶籍田畝 / Checking registers and fields
- **Slug / Filename:** `kaiyuan-prosperity` / `public/images/comics/kaiyuan-prosperity/panel-03.jpg`
- **Date (HKT):** `2026-12-29 20:15 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/yao-chong.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 grounded Tang local-governance inspection scene: chancellor Yao Chong overseeing county clerks checking household and farmland registers. Reference image: image 1 is Yao Chong (60s, lined experienced administrative face, wise steady eyes, neat grey-white beard, Tang black winged futou official cap, muted crimson round-collar official Tang court robe). Composition staging: LEFT (x=12-36%, head strictly in middle band y=26-50%) stands Yao Chong attentively inspecting the work. RIGHT (x=46-92%) shows a sunlit open-sided Tang county office porch where varied unnamed clerks and village heads (older peasants, young scribes in plain cloth caps) lay open completely blank unlettered ledger books, smooth empty wooden scrolls, and plain bamboo abacus/tally counters (ZERO writing, ZERO characters, ZERO seals on any register or page!). Leave top strip (y=0-16%) and upper-right corner (x=66-98%, y=8-28%) as calm pale courtyard sky and timber eaves; quiet stone courtyard along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `kaiyuan-prosperity/panel-04.jpg` — 長安市井 / Chang’an markets
- **Slug / Filename:** `kaiyuan-prosperity` / `public/images/comics/kaiyuan-prosperity/panel-04.jpg`
- **Date (HKT):** `2026-12-29 20:15 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 vibrant authentic High Tang Chang'an regulated market street scene during the Kaiyuan era (NO named figures required). Composition staging: LEFT (x=10-34%, head y=30-54%) stands a Tang market official (black futou cap, slate-blue round-collar robe) checking a merchant's completely blank unmarked bronze balance scale and grain measure. CENTRE (x=34-70%) stretches a lively tiled-roof market lane lined with stalls selling silk bolts, pottery, spices, and flatbreads under completely BLANK plain cloth awnings and completely BLANK unpainted wooden hanging shop signs (ZERO writing or characters anywhere!). RIGHT (x=72-92%, head y=32-56%) shows a modest ordinary poorer buyer (simple hemp tunic, carrying a small woven basket with a few vegetables) contrasting quietly with wealthier merchants nearby. Wide pale morning sky across top strip (y=0-16%) and upper corners (y=8-28%); quiet cobblestone lane along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `kaiyuan-prosperity/panel-05.jpg` — 盛世只說明這段時期 / Prosperity belongs to this period
- **Slug / Filename:** `kaiyuan-prosperity` / `public/images/comics/kaiyuan-prosperity/panel-05.jpg`
- **Date (HKT):** `2026-12-29 20:20 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/yao-chong.jpg`, `public/images/figures/tang-xuanzong.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 balanced reflective High Tang scene reminding viewers that Kaiyuan prosperity belonged to one era and must be judged alongside ordinary rural life. Reference images: image 1 is Yao Chong (60s, lined experienced face, neat grey-white beard, Tang black winged futou cap, muted crimson round-collar official robe); image 2 is Emperor Xuanzong of Tang (dignified noble face, silver-white trimmed beard, Tang black silk futou cap, rich golden-amber and dark crimson imperial robes). Composition staging: LEFT (x=8-42%, Yao Chong's head strictly in middle band y=26-50%) stands Yao Chong beside a distinct unnamed successor chancellor (for Song Jing, leaner stern 50s official in dark jade-green round-collar robe and black futou). RIGHT (x=60-88%, Xuanzong's head strictly in middle band y=26-50%) stands Emperor Xuanzong inside the open-pillared palace veranda. Through the wide open colonnade behind the centre (x=36-62%) stretch sunlit distant patchwork rural farms, tiny thatched cottages, and farmers tending fields under calm open sky. Leave top strip (y=0-16%) and upper-left corner (x=2-34%, y=8-28%) as calm shadowed timber eaves and pale sky; quiet stone veranda floor across bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 40: `lisu-huangchao` — 李愬雪夜入蔡州與黃巢民變

### `lisu-huangchao/panel-01.jpg` — 淮西不聽命 / Huaixi defies the court
- **Slug / Filename:** `lisu-huangchao` / `public/images/comics/lisu-huangchao/panel-01.jpg`
- **Date (HKT):** `2026-12-29 20:22 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/li-su.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 crisp winter Tang military campaign scene, 817 CE: commander Li Su preparing to march on defiant Huaixi. Reference image: image 1 is Li Su (40s, narrower resolute face, steely gaze, short dark beard, snow-dusted Tang iron spiked helmet, dark iron lamellar armour under a heavy white-grey winter cloak). Composition staging: LEFT (x=12-38%, head strictly in middle band y=26-50%) stands Li Su receiving a blank unlettered campaign edict scroll from an unnamed court messenger beside varied Tang officers in winter cloaks. RIGHT (x=50-92%) shows a distant grey-walled fortified Huaixi town (blank banners, winter bare trees, light frost) across open fields under cold overcast winter sky. Wide pale winter sky across top strip (y=0-16%) and upper-right corner (x=66-98%, y=8-28%); quiet frosty dirt camp ground along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `lisu-huangchao/panel-02.jpg` — 降將指路 / Surrendered officers as guides
- **Slug / Filename:** `lisu-huangchao` / `public/images/comics/lisu-huangchao/panel-02.jpg`
- **Date (HKT):** `2026-12-29 20:22 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/li-su.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 atmospheric winter Tang scouting scene, 817 CE: Li Su consulting surrendered local officers who know the snowy roads into Huaixi. Reference image: image 1 is Li Su (40s, narrower resolute face, steely gaze, short dark beard, snow-dusted Tang iron spiked helmet, dark iron lamellar armour under a heavy white-grey winter cloak). Composition staging: LEFT (x=12-38%, head strictly in middle band y=26-50%) stands Li Su listening intently with one hand on a completely blank unlettered folded map parchment held flat. RIGHT (x=48-90%, heads y=28-54%) stand two completely distinct unnamed surrendered local guides (varied older/younger faces, worn fur-trimmed dark padded coats, NO Tang imperial cloak) pointing ahead along a winding snow-covered country path leading toward distant faint hills. Wide pale winter sky across top strip (y=0-16%) and upper-left corner (x=2-34%, y=8-28%); quiet snowy path foreground along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `lisu-huangchao/panel-03.jpg` — 雪夜入蔡州 / Snow night into Caizhou
- **Slug / Filename:** `lisu-huangchao` / `public/images/comics/lisu-huangchao/panel-03.jpg`
- **Date (HKT):** `2026-12-29 20:25 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/li-su.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dramatic iconic 817 CE night snow-raid scene: Li Su surprising Caizhou through heavy falling snow (classroom-safe, zero bloodshed or gore). Reference image: image 1 is Li Su (40s, narrower resolute face, steely gaze, short dark beard, snow-dusted Tang iron spiked helmet, dark iron lamellar armour under a heavy white-grey winter cloak covered with light snowflakes). Composition staging: LEFT (x=10-42%, head strictly in middle band y=26-50%) shows Li Su advancing decisively through an open snowy city gate courtyard leading quiet varied Tang soldiers dusted in snow beneath faint warm lantern glow. RIGHT (x=54-88%, head y=30-54%) shows an unnamed startled local governor/defender (for Wu Yuanji, distinct heavier face in loose night robe and fur cloak) stepping out of a shadowed timber doorway in shock alongside unarmed sleepy guards. Swirls of softly falling snow against dark blue-grey night sky across top strip (y=0-16%) and upper corners (y=8-28%); quiet snow-blanketed flagstones along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `lisu-huangchao/panel-04.jpg` — 黃巢起兵 / Huang Chao rises
- **Slug / Filename:** `lisu-huangchao` / `public/images/comics/lisu-huangchao/panel-04.jpg`
- **Date (HKT):** `2026-12-29 20:25 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/huang-chao.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 bleak late Tang uprising scene decades after Li Su, 875 CE: Huang Chao rising with hungry peasants along a famine road (DO NOT include Li Su; Huang Chao wears NO Tang general armour or helmet). Reference image: image 1 is Huang Chao (40s, hard sun-browned rugged face, grim fierce eyes, short rough dark beard, practical dark cloth rebel head-wrap, coarse dark rust-and-ash field robes). Composition staging: LEFT (x=12-38%, head strictly in middle band y=26-50%) stands Huang Chao grim and determined gripping a plain wooden staff/blade handle beside an unnamed older rugged rebel companion (for Wang Xianzhi, distinct broader weathered face and dark hemp coat). RIGHT (x=46-94%) stretches a bleak dry famine road filled with impoverished rising villagers, farmers with farm tools, and sparse bundles marching under completely blank tattered cloth banners against hazy dusk clouds. Wide pale smoky dusk sky across top strip (y=0-16%) and upper-right corner (x=66-98%, y=8-28%); quiet dusty road along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `lisu-huangchao/panel-05.jpg` — 長安與敗亡之後 / Chang’an, defeat, and aftermath
- **Slug / Filename:** `lisu-huangchao` / `public/images/comics/lisu-huangchao/panel-05.jpg`
- **Date (HKT):** `2026-12-29 20:25 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/huang-chao.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sobering late Tang collapse scene, 880s-907 CE: Huang Chao before smoke-veiled Chang'an ramparts while powerful regional commanders gather armies (classroom-safe, zero gore). Reference image: image 1 is Huang Chao (40s, hard sun-browned rugged face, grim fierce eyes, short rough dark beard, practical dark cloth rebel head-wrap, coarse dark rust-and-ash field robes). Composition staging: LEFT (x=10-40%, head strictly in middle band y=26-50%) stands Huang Chao tense and isolated before hazy outer city walls of Chang'an with calm distant grey smoke drifting across the horizon (classroom-safe, no bodies or blood). RIGHT (x=50-92%) shows rising rival regional military governors and armed Tang-era provincial troops (including one distinct sharp-eyed ambitious unnamed commander for Zhu Wen in dark iron lamellar and slate cloak — completely distinct face from Huang Chao) marshalling under completely blank unlettered banners. Wide pale smoky sky across top strip (y=0-16%) and upper-left corner (x=2-34%, y=8-28%); quiet dusty stone rampart approach along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 41: `yijing-maritime-silk-road` — 義淨海路求法與海上絲路

### `yijing-maritime-silk-road/panel-01.jpg` — 廣州候船 / Waiting at Guangzhou
- **Slug / Filename:** `yijing-maritime-silk-road` / `public/images/comics/yijing-maritime-silk-road/panel-01.jpg`
- **Date (HKT):** `2026-12-29 20:28 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/yijing.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 atmospheric Tang coastal harbour scene, c. 671 CE: monk Yijing waiting at Guangzhou waterfront for an overseas merchant vessel (NO desert pack, NO overland dust — distinctly maritime). Reference image: image 1 is Yijing (30s-40s, completely shaved head, calm travel-worn gentle face, clean-shaven, saffron-and-rust monastic kasaya robes with muted dark sea-travel cloak over one shoulder, carrying a small completely blank tied palm-leaf bundle). Composition staging: LEFT (x=12-38%, head strictly in middle band y=26-50%) stands Yijing serenely on weathered wooden harbour piers gazing seaward. RIGHT (x=46-94%) stretches Guangzhou's misty harbour with tall wooden overseas merchant ships moored along docks, completely blank unlettered mat sails and pennants, stacked ceramic jars and silk crates, and varied unnamed Chinese and foreign sailors loading cargo. Wide pale sea-mist sky across top strip (y=0-16%) and upper-right corner (x=66-98%, y=8-28%); quiet wooden dock planks along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `yijing-maritime-silk-road/panel-02.jpg` — 與波斯船主同行 / Passage with a Persian shipmaster
- **Slug / Filename:** `yijing-maritime-silk-road` / `public/images/comics/yijing-maritime-silk-road/panel-02.jpg`
- **Date (HKT):** `2026-12-29 20:28 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/yijing.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 warm Tang maritime Silk Road departure scene, 671 CE: Yijing boarding a merchant vessel under agreement with a Persian shipmaster. Reference image: image 1 is Yijing (30s-40s, completely shaved head, calm travel-worn gentle face, clean-shaven, saffron-and-rust monastic kasaya robes with muted dark sea-travel cloak over one shoulder, holding his small blank tied palm-leaf bundle). Composition staging: LEFT (x=12-40%, head strictly in middle band y=26-50%) shows Yijing stepping calmly up a wooden gangplank toward the deck, palms pressed lightly in greeting. RIGHT (x=54-88%, head y=26-50%) stands an unnamed Persian shipmaster (completely distinct older face, fuller curled dark-grey beard, light ochre-and-indigo wrapped turban, dark teal merchant kaftan and sash) welcoming him warmly beside rope coils and wooden cargo barrels. Open sea horizon and pale maritime sky across top strip (y=0-16%) and upper-left corner (x=2-34%, y=8-28%); quiet wooden dock/water margin at bottom (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `yijing-maritime-silk-road/panel-03.jpg` — 佛逝學梵語 / Sanskrit at Srivijaya
- **Slug / Filename:** `yijing-maritime-silk-road` / `public/images/comics/yijing-maritime-silk-road/panel-03.jpg`
- **Date (HKT):** `2026-12-29 20:28 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/yijing.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 warm tropical Southeast Asian coastal monastery scene at Srivijaya: Yijing studying Sanskrit during a months-long stopover awaiting favourable monsoon winds. Reference image: image 1 is Yijing (30s-40s, completely shaved head, calm travel-worn gentle face, clean-shaven, saffron-and-rust monastic kasaya robes with dark sea-travel cloak resting beside him). Composition staging: LEFT (x=12-42%, head strictly in middle band y=26-50%) shows Yijing seated peacefully at a low timber veranda table studying completely blank unlettered tied palm-leaf strips (ZERO writing, ZERO Sanskrit/Chinese script, smooth empty leaves only). RIGHT (x=48-92%) features an airy carved timber-and-stone Southeast Asian Buddhist monastery courtyard shaded by palm trees, two varied unnamed local monk-teachers (distinct Southeast Asian features, saffron/ochre robes) conversing gently, and a sunlit tropical harbour with moored wooden ships visible beyond the trees. Wide warm coastal sky across top strip (y=0-16%) and upper-right corner (x=66-98%, y=8-28%); quiet stone veranda edge along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `yijing-maritime-silk-road/panel-04.jpg` — 續往印度 / Onward to India
- **Slug / Filename:** `yijing-maritime-silk-road` / `public/images/comics/yijing-maritime-silk-road/panel-04.jpg`
- **Date (HKT):** `2026-12-29 20:30 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/yijing.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 serene Indian Buddhist monastery arrival scene (Nalanda style): monk Yijing arriving after his sea journey to study in India (DO NOT give him a tall desert backpack frame like Xuanzang — keep only his modest dark sea-travel cloak and small blank tied palm-leaf bundle). Reference image: image 1 is Yijing (30s-40s, completely shaved head, calm travel-worn gentle face, clean-shaven, saffron-and-rust monastic kasaya robes with muted dark sea-travel cloak draped lightly over shoulder). Composition staging: LEFT (x=12-40%, head strictly in middle band y=26-50%) shows Yijing entering respectfully with his small blank tied palm-leaf bundle and simple cloth shoulder satchel. RIGHT (x=48-94%) reveals a grand sunlit red-brick Indian monastery courtyard with tiered brick stupas, arched colonnades, and varied unnamed Indian monks (distinct South Asian faces, saffron-ochre drapes) greeting him calmly beneath open sky. Wide warm pale sky across top strip (y=0-16%) and upper corners (y=8-28%); quiet dusty brick courtyard foreground along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `yijing-maritime-silk-road/panel-05.jpg` — 回到洛陽 / Return to Luoyang
- **Slug / Filename:** `yijing-maritime-silk-road` / `public/images/comics/yijing-maritime-silk-road/panel-05.jpg`
- **Date (HKT):** `2026-12-29 20:30 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/yijing.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 calm contemplative Tang translation-hall scene, 695 CE: an older travel-worn Yijing returned to Luoyang translating Buddhist texts brought by sea. Reference image: image 1 is Yijing (here slightly older late 50s-60s version of the same canonical face, completely shaved head, gentle weathered lines, calm dignified eyes, clean-shaven, saffron-and-rust monastic kasaya robes). Composition staging: LEFT (x=12-38%, head strictly in middle band y=26-50%) shows Yijing seated quietly at a low polished timber desk holding a plain bamboo brush hovering over a completely blank unlettered paper scroll (ZERO writing or titles on any scroll or cover!). RIGHT (x=48-92%) displays orderly stacks of completely blank tied palm-leaf bundles, unlabelled rolled manuscripts, weathered sea-stained cloth travel bundles beside wooden sea-chests, and varied unnamed Tang monk-translators and scribes (distinct ages and faces) assisting quietly in warm lantern-and-daylight interior. Leave top strip (y=0-16%) and upper-right corner (x=66-98%, y=8-28%) as calm empty plastered wall and shadowed timber hall beams; quiet wooden floor along bottom margin (y=78-100%). Classroom-safe, zero graphic gore. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy, NO writing, seals, or symbols on banners, maps, slips, tallies, tablets, oracle bones, steles, palm leaves, scrolls, shop signs, or armour, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames.
```
