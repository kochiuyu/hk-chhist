# S1 Wave 1 Comic Panels — Prompt Log

- **Specs:** 15 Wave 1 comic specs under `docs/art-prompts/comics/<slug>.md` (listed in [`docs/art-prompts/README.md`](../README.md))
- **Date (HKT):** `2026-12-29` (UTC+8)
- **Output Path:** `public/images/comics/<slug>/panel-01.jpg` … `panel-05.jpg` (`1152×864` px, 4:3 baseline RGB JPEG, quality `90`)
- **Generator / Model:** Antigravity `generate_image` (`AspectRatio: "4:3"`, image-conditioned with canonical portraits in `public/images/figures/<id>.jpg` via `ImagePaths`)
- **Post-Processing:** Python Pillow `13.0.0` — `ImageOps.fit(img.convert("RGB"), (1152, 864), method=Image.Resampling.LANCZOS, centering=(0.5, 0.50))`, saved as baseline JPEG (`quality=90, optimize=True, progressive=False`).

---

## Strip 1: `wuding-fuhao` — 武丁與婦好出征（殷墟甲骨）

### `wuding-fuhao/panel-01.jpg` — 殷墟占卜 / Divination at Yinxu
- **Slug / Filename:** `wuding-fuhao` / `public/images/comics/wuding-fuhao/panel-01.jpg`
- **Date (HKT):** `2026-12-29 01:33 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/wu-ding.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 atmospheric interior scene inside a Shang dynasty rammed-earth palace hall at Yinxu, c. 13th century BCE: ordering oracle-bone divination. Reference image: image 1 is mature Shang king Wu Ding (40s, strong square jaw, short dark trimmed beard, tall archaic Shang bronze-era headdress, deep ochre and bronze-trimmed ceremonial robes). Composition staging: LEFT / CENTRE-LEFT (x=14-42%, head in middle band y=24-48%) stands Wu Ding watching gravely by warm flickering bronze vessel firelight. CENTRE-RIGHT (x=54-88%, lower 65%) kneels a varied Shang diviner (older bearded man, distinct face and humble cloth cap, clearly NOT Wu Ding) carefully heating a completely blank turtle plastron shell over a small glowing brazier fire; extra blank animal bones rest on a low wooden table. Archaic bronze ritual vessels stand in shadow; ZERO readable oracle inscriptions or characters anywhere on shells, bones, vessels, or walls. Leave the top strip (y=0-16%) as dark open shadowed hall rafters, keep the upper-right wall (x=66-98%, y=8-28%) clear, and keep lower-left margin quiet. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `wuding-fuhao/panel-02.jpg` — 卜辭問征 / Asking about a campaign
- **Slug / Filename:** `wuding-fuhao` / `public/images/comics/wuding-fuhao/panel-02.jpg`
- **Date (HKT):** `2026-12-29 01:33 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/wu-ding.jpg`, `public/images/figures/fu-hao.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dramatic royal war-council scene inside a Shang rammed-earth palace hall at Yinxu, c. 13th century BCE: deciding who will lead the campaign. Reference images: image 1 is mature Shang king Wu Ding (40s, strong square jaw, short dark trimmed beard, tall archaic Shang headdress, deep ochre-and-bronze robes); image 2 is Shang royal consort and military commander Fu Hao (30s, sharp poised features, dark hair pinned up with carved jade hairpins, bronze-plated leather armour over dark crimson robe, holding a broad Shang bronze yue halberd-axe upright). Composition staging: LEFT side (x=12-34%, head strictly in middle band y=24-46%) stands Wu Ding examining a completely blank oracle bone in his hands. RIGHT side (x=66-88%, head strictly in middle band y=24-46%) stands Fu Hao poised and commanding in her bronze-and-crimson armour, holding the broad bronze yue axe upright beside her shoulder — unmistakably a leader, clearly distinct from Wu Ding in age, face, and silhouette. Rear-centre holds two or three smaller varied Shang military officers (different faces, ages, bronze helmets, none resembling Wu Ding or Fu Hao). Leave the top strip (y=0-16%) as open shadowed timber beams and hall wall, upper corners (y=8-28%) clear of faces, and quiet lower-left/lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO inscriptions on bones/vessels/weapons, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `wuding-fuhao/panel-03.jpg` — 婦好領兵 / Fu Hao takes command
- **Slug / Filename:** `wuding-fuhao` / `public/images/comics/wuding-fuhao/panel-03.jpg`
- **Date (HKT):** `2026-12-29 01:35 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/fu-hao.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 epic outdoor departure scene at Yinxu, c. 13th century BCE: Fu Hao leads Shang forces out on campaign. Reference image: image 1 is Shang royal consort and commander Fu Hao (30s, sharp poised features, dark hair pinned up with carved jade hairpins, bronze-plated leather armour over dark crimson robe, holding a broad Shang bronze yue halberd-axe upright). Composition staging: LEFT / CENTRE (x=14-42%, head strictly in middle band y=24-48%) strides or rides Fu Hao confidently at the head of a Shang military column, bronze yue axe upright over her shoulder, crimson robe flaring in the breeze. RIGHT and background stretches a dusty column of varied Shang infantry holding bronze spears/shields and archaic bronze-fitted horse chariots emerging from a massive rammed-earth city gate, carrying completely plain blank ochre/crimson cloth banners (ZERO emblems or characters). Keep all background soldiers varied in age, face, and build (none resembling Fu Hao). Leave the top strip (y=0-16%) and upper-right sky (x=66-98%, y=0-28%) as open pale dawn sky well above Fu Hao's head, and keep lower-left margin quiet. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `wuding-fuhao/panel-04.jpg` — 祭祀與禮器 / Ritual after the campaign
- **Slug / Filename:** `wuding-fuhao` / `public/images/comics/wuding-fuhao/panel-04.jpg`
- **Date (HKT):** `2026-12-29 01:35 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/wu-ding.jpg`, `public/images/figures/fu-hao.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 solemn Shang ritual ceremony scene at a rammed-earth outdoor courtyard altar, c. 13th century BCE: offering ritual bronzes after the campaign. Reference images: image 1 is mature Shang king Wu Ding (40s, square jaw, short dark beard, tall archaic Shang headdress, ochre-and-bronze ceremonial robes); image 2 is Fu Hao (same sharp poised features and dark hair pinned with carved jade hairpins from image 2, NOW wearing full ceremonial deep crimson-and-bronze-trimmed Shang ritual robes with her battle armour set aside!). Composition staging: LEFT side (x=12-32%, head strictly in middle band y=24-48%) stands Wu Ding observing gravely with hands clasped in ceremony. CENTRE displays an elevated rammed-earth altar laden with ornate archaic bronze ding tripod and jue libation vessels (taotie geometric relief allowed, ZERO readable inscriptions or writing). RIGHT side (x=68-88%, head strictly in middle band y=24-48%) stands Fu Hao calmly presenting ceremonial offering vessels. Rear background holds smaller varied ritual attendants in plain muted robes (none matching either lead). Leave the entire top strip (y=0-16%) as open pale dusky courtyard sky and drifting incense smoke well above both heads, with quiet lower-left/lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO inscriptions on bronzes, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `wuding-fuhao/panel-05.jpg` — 墓與卜辭對讀 / Tomb and inscriptions together
- **Slug / Filename:** `wuding-fuhao` / `public/images/comics/wuding-fuhao/panel-05.jpg`
- **Date (HKT):** `2026-12-29 01:35 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 atmospheric still-life chamber scene inspired by the excavated Shang royal tomb of Fu Hao at Xiaotun, Anyang: no living figures, quiet museum-grade historical mood. Composition staging: CENTRE displays a rich dramatic grouping of archaic Shang bronze treasures resting on ancient packed earthen chamber floor under a soft shaft of cool skylight: a broad ornate Shang bronze yue halberd-axe, large patinated bronze ding tripod cauldron, tall gu wine goblets, jue tripod vessel, jade hairpins, and curved jade blades arranged respectfully with aged verdigris patina and crisp taotie relief (ZERO readable characters, ZERO museum labels, ZERO modern plaques or captions). Quiet shadowed rammed-earth chamber walls frame the left, right, and entire top strip (y=0-16%) cleanly, with a calm flat earthen lower floor edge (y=78-100%). STRICTLY NO text, NO Chinese characters, NO English letters, NO inscriptions, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 2: `zhou-feudal-rites` — 武王克商與周公輔成王

### `zhou-feudal-rites/panel-01.jpg` — 牧野克商 / Victory at Muye
- **Slug / Filename:** `zhou-feudal-rites` / `public/images/comics/zhou-feudal-rites/panel-01.jpg`
- **Date (HKT):** `2026-12-29 01:37 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/king-wu-zhou.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sweeping dawn battlefield scene at Muye, c. 1046 BCE: King Wu of Zhou and allied forces defeat the Shang. Reference image: image 1 is resolute Western Zhou king Wu (40s, weathered noble face, neat full dark beard, archaic Zhou bronze battle helmet-cap, dark navy and bronze lamellar gear, deep crimson cloak). Composition staging: LEFT / CENTRE (x=14-42%, head strictly in middle band y=24-48%) stands King Wu commanding decisively amid dawn mist with bronze sword raised forward, leading varied Zhou and allied soldiers and bronze-fitted chariots carrying completely plain blank ochre/crimson banners. RIGHT distant plain shows opposing Shang ranks in pale dust and haze (clearly distinct dress, smaller scale). Leave top strip (y=0-16%) and upper-right sky (x=66-98%, y=0-28%) as open pale gold dawn sky, with quiet lower-left margin. Classroom-safe (no graphic gore). STRICTLY NO text, NO Chinese characters, NO English letters, NO symbols on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `zhou-feudal-rites/panel-02.jpg` — 鎬京分封 / Grants from Haojing
- **Slug / Filename:** `zhou-feudal-rites` / `public/images/comics/zhou-feudal-rites/panel-02.jpg`
- **Date (HKT):** `2026-12-29 01:37 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/king-wu-zhou.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 solemn court investiture scene inside a Western Zhou timber palace hall at Haojing, c. 1045 BCE: granting land and authority to kin and allies. Reference image: image 1 is Western Zhou king Wu (same weathered noble face and neat full dark beard from image 1, dressed in formal dark navy-and-crimson royal ceremonial robes with bronze trim and a royal cap rather than battle armour). Composition staging: LEFT side (x=12-34%, head strictly in middle band y=24-48%) stands King Wu on a low timber dais presenting a plain blank ceremonial jade/bamboo investiture tablet. CENTRE-RIGHT (x=48-90%, lower 65%) kneel and stand several varied newly appointed feudal lords of different ages, beards, caps, and muted robe colours holding completely plain blank tablets and ritual jades (none resembling King Wu). Archaic blank bronze ritual vessels stand beside the dais; ZERO readable inscriptions. Leave the top strip (y=0-16%) as quiet shadowed timber ceiling beams, upper-right wall (x=66-98%, y=8-28%) clear, and quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on tablets or bronzes, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `zhou-feudal-rites/panel-03.jpg` — 成王年幼 / A young king succeeds
- **Slug / Filename:** `zhou-feudal-rites` / `public/images/comics/zhou-feudal-rites/panel-03.jpg`
- **Date (HKT):** `2026-12-29 01:37 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/king-cheng-zhou.jpg`, `public/images/figures/duke-of-zhou.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dignified Western Zhou royal palace scene at Haojing, c. 1043 BCE: young King Cheng succeeds, assisted by his uncle the Duke of Zhou as regent. Reference images: image 1 is young King Cheng of Zhou (late teens/early 20s, earnest clean-shaven youthful face, flat jade-beaded royal ceremonial cap, light gold and deep teal royal robes); image 2 is dignified statesman-regent Duke of Zhou (40s-50s, calm thoughtful face, long neat dark-grey beard, tall formal Western Zhou ceremonial cap, muted jade-green and cream silk court robes with carved jade chest pendant). Composition staging: LEFT side (x=12-34%, head strictly in middle band y=24-48%) stands young King Cheng attentively beside the royal throne dais. RIGHT side (x=66-88%, head strictly in middle band y=24-48%) stands the older Duke of Zhou gracefully offering counsel — unmistakably different in age, beard, cap, and robe palette. Rear-centre holds smaller varied Zhou courtiers in muted robes (none matching either lead). Leave top strip (y=0-16%) as open shadowed palace timber rafters, upper corners (y=8-28%) clear of faces, and quiet lower-left/lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `zhou-feudal-rites/panel-04.jpg` — 周公東征 / The eastern campaign
- **Slug / Filename:** `zhou-feudal-rites` / `public/images/comics/zhou-feudal-rites/panel-04.jpg`
- **Date (HKT):** `2026-12-29 01:37 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/duke-of-zhou.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 atmospheric campaign march scene, c. 1042 BCE: the Duke of Zhou campaigns east to quell resistance. Reference image: image 1 is Duke of Zhou (40s-50s, calm thoughtful face, long neat dark-grey beard, tall ceremonial Zhou cap, jade-green and cream layered robes worn with a restrained bronze-plated leather shoulder guard and travelling cloak for field command). Composition staging: LEFT / CENTRE (x=14-42%, head strictly in middle band y=24-48%) strides or rides the Duke calmly directing a disciplined column of varied Zhou infantry and charioteers carrying completely plain blank banners. RIGHT side opens toward a wide misty eastern river valley and distant walled former Shang settlements in atmospheric haze, with tiny distinct distant eastern opponents. Leave top strip (y=0-16%) and upper-right sky (x=66-98%, y=0-28%) completely open pale sky, with quiet lower-left margin. Classroom-safe (no gore). STRICTLY NO text, NO Chinese characters, NO English letters, NO symbols on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `zhou-feudal-rites/panel-05.jpg` — 營洛與禮樂 / Luoyi and ritual order
- **Slug / Filename:** `zhou-feudal-rites` / `public/images/comics/zhou-feudal-rites/panel-05.jpg`
- **Date (HKT):** `2026-12-29 01:38 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/king-cheng-zhou.jpg`, `public/images/figures/duke-of-zhou.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 majestic civic-ritual panorama overlooking the Luo River valley, c. 1038 BCE: planning Luoyi and establishing Zhou ritual order. Reference images: image 1 is young King Cheng of Zhou (late teens/early 20s, clean-shaven, jade-beaded cap, gold and deep teal robes); image 2 is Duke of Zhou (40s-50s, long dark-grey beard, tall ceremonial cap, jade-green and cream silk robes). Composition staging: LEFT side (x=10-28%, head strictly in middle band y=24-48%) stands young King Cheng watching the ceremonial order. CENTRE displays a low terrace arranged with ranked sets of archaic bronze ding tripods and ceremonial bells in orderly hierarchy (blank surfaces, ZERO inscriptions). RIGHT side (x=70-88%, head strictly in middle band y=24-48%) stands the Duke of Zhou holding a completely plain blank rolled architectural plan, gesturing toward new rising timber halls and rammed-earth walls of Luoyi being built by varied unnamed workers and ritual officers along the hazy Luo valley behind. Leave entire top strip (y=0-16%) as open pale dawn sky over Luoyi, upper corners (y=8-28%) clear, and quiet lower-left/lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on plan or bronzes, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 3: `guanzhong-kuaiqiu` — 管仲相齊與葵丘會盟

### `guanzhong-kuaiqiu/panel-01.jpg` — 桓公用管仲 / Duke Huan employs Guan Zhong
- **Slug / Filename:** `guanzhong-kuaiqiu` / `public/images/comics/guanzhong-kuaiqiu/panel-01.jpg`
- **Date (HKT):** `2026-12-29 01:40 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/duke-huan-qi.jpg`, `public/images/figures/guan-zhong.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 regal Spring and Autumn court scene inside Linzi palace hall, 7th century BCE: Duke Huan employs Guan Zhong to reorder the state of Qi. Reference images: image 1 is charismatic hegemon Duke Huan of Qi (40s, broad strong face, dark moustache and goatee, ornate Qi ducal crown-cap with jade pin, rich burgundy and gold brocade robes); image 2 is sharp-eyed prime minister Guan Zhong (50s, lean scholarly face, silver-streaked goatee, tall dark silk official cap, slate-blue robes, holding tied plain blank bamboo slips). Composition staging: LEFT side (x=12-34%, head strictly in middle band y=24-48%) sits or stands Duke Huan warmly receptive. RIGHT side (x=66-88%, head strictly in middle band y=24-48%) stands Guan Zhong presenting tied plain blank bamboo slips (zero characters). Rear holds varied Qi courtiers in muted robes (none matching either lead). Quiet hall beams across top strip (y=0-16%), open upper corners (y=8-28%), quiet lower margins. ZERO plaques with writing. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `guanzhong-kuaiqiu/panel-02.jpg` — 魚鹽之利 / Salt, fish, and grain
- **Slug / Filename:** `guanzhong-kuaiqiu` / `public/images/comics/guanzhong-kuaiqiu/panel-02.jpg`
- **Date (HKT):** `2026-12-29 01:40 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/guan-zhong.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 bustling coastal economic scene in Qi, 7th century BCE: salt pans, fisheries, and grain supply. Reference image: image 1 is prime minister Guan Zhong (50s, lean scholarly face, silver-streaked goatee, tall dark silk official cap, slate-blue robes, holding plain blank bamboo slips). Composition staging: LEFT / CENTRE-LEFT (x=12-38%, head strictly in middle band y=24-48%) stands Guan Zhong inspecting coastal wooden salt-evaporation trays and baskets of fresh fish, accompanied by varied salt workers and merchants (different ages, straw hats, aprons — none copying Guan Zhong). RIGHT side shows wooden grain carts piled with plain unmarked burlap sacks moving near wooden fishing boats moored along the coast. Leave top strip (y=0-16%) and upper-right coastal sky (x=66-98%, y=0-28%) completely open pale sky, with quiet lower-left margin. Zero writing on baskets, measures, or sails. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `guanzhong-kuaiqiu/panel-03.jpg` — 召陵伐楚 / The Shaoling campaign
- **Slug / Filename:** `guanzhong-kuaiqiu` / `public/images/comics/guanzhong-kuaiqiu/panel-03.jpg`
- **Date (HKT):** `2026-12-29 01:40 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/duke-huan-qi.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dramatic Spring and Autumn coalition standoff at Shaoling, 656 BCE: Qi and allied lords face Chu across the plain. Reference image: image 1 is charismatic Duke Huan of Qi (40s, broad strong face, dark moustache and goatee, ornate Qi ducal cap with jade pin, burgundy-and-gold robes layered with restrained bronze battle trim and cloak). Composition staging: LEFT / CENTRE (x=12-40%, head strictly in middle band y=24-48%) commands Duke Huan beside horse-drawn allied war chariots and varied northern feudal troops bearing completely plain blank banners. RIGHT side across a broad grassy plain/riverbank shows the distinct southern Chu camp and envoys wearing darker lacquer/feather-plumed southern attire and blank banners. Leave top strip (y=0-16%) and upper-right sky (x=66-98%, y=0-28%) completely open sky, with quiet lower-left margin. Classroom-safe. STRICTLY NO text, NO Chinese characters, NO English letters, NO symbols on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `guanzhong-kuaiqiu/panel-04.jpg` — 葵丘會盟 / The Kuiqiu meeting
- **Slug / Filename:** `guanzhong-kuaiqiu` / `public/images/comics/guanzhong-kuaiqiu/panel-04.jpg`
- **Date (HKT):** `2026-12-29 01:40 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/duke-huan-qi.jpg`, `public/images/figures/guan-zhong.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 ceremonial outdoor interstate assembly at Kuiqiu, 651 BCE: hegemon Duke Huan presides over the feudal covenant while honouring the Zhou king. Reference images: image 1 is Duke Huan of Qi (40s, broad face, goatee, ornate Qi ducal cap, burgundy-and-gold robes); image 2 is Guan Zhong (50s, lean face, silver-streaked goatee, tall dark cap, slate-blue robes). Composition staging: LEFT side (x=12-32%, head strictly in middle band y=24-48%) stands Duke Huan solemnly before an elevated stone-and-earth covenant altar. CENTRE displays ornate blank bronze covenant vessels and blank bamboo covenant slips on the altar. RIGHT side (x=68-88%, head strictly in middle band y=24-48%) stands Guan Zhong slightly behind an older unnamed Zhou royal envoy in ceremonial jade-and-cream court dress (distinct from both leads), flanked by assembled varied feudal lords in mixed caps and muted robes. Leave entire top strip (y=0-16%) as open pale sky over the altar, upper corners clear, and quiet lower-left/lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on slips or vessels, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `guanzhong-kuaiqiu/panel-05.jpg` — 天子賜禮 / Royal gifts at Kuiqiu
- **Slug / Filename:** `guanzhong-kuaiqiu` / `public/images/comics/guanzhong-kuaiqiu/panel-05.jpg`
- **Date (HKT):** `2026-12-29 01:40 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/duke-huan-qi.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dignified outdoor ritual scene at Kuiqiu, 651 BCE: a Zhou royal envoy presents royal gifts to Duke Huan of Qi. Reference image: image 1 is Duke Huan of Qi (40s, broad face, dark moustache and goatee, ornate Qi ducal cap with jade pin, rich burgundy-and-gold brocade robes). Composition staging: LEFT side (x=14-38%, head strictly in middle band y=26-50%) bows Duke Huan respectfully with cupped hands to receive ceremonial ritual gifts (plain unmarked dark lacquered gift boxes and jade disc). RIGHT side (x=64-86%, head strictly in middle band y=24-48%) stands an older unnamed Zhou royal envoy in formal pale cream-and-jade royal court dress (completely distinct face, beard, and cap from Duke Huan and Guan Zhong), offering the blank gift boxes. Background shows the stone Kuiqiu covenant altar and distant blank banners under warm sky. Leave top strip (y=0-16%) and upper-right sky (x=66-98%, y=0-28%) open and quiet, with quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on boxes or banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 4: `shangyang-reform` — 商鞅立木為信與變法

### `shangyang-reform/panel-01.jpg` — 孝公求變法 / Duke Xiao seeks reform
- **Slug / Filename:** `shangyang-reform` / `public/images/comics/shangyang-reform/panel-01.jpg`
- **Date (HKT):** `2026-12-29 01:42 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/duke-xiao-qin.jpg`, `public/images/figures/shang-yang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 austere Warring States court scene inside a Qin palace hall, mid-4th century BCE: Duke Xiao seeks reform. Reference images: image 1 is ambitious ruler Duke Xiao of Qin (30s, strong brow, short dark trimmed beard, black-and-gold Qin ducal cap, charcoal and muted crimson ducal robes with ornate bronze clasp); image 2 is stern Legalist reformer Shang Yang (30s-40s, angular sharp cheekbones, thin intense eyes, sparse neat dark beard, austere black-and-ash Qin official cap, stiff charcoal robes). Composition staging: LEFT side (x=12-34%, head strictly in middle band y=24-48%) sits Duke Xiao on an austere Qin dais leaning forward intently. RIGHT side (x=66-88%, head strictly in middle band y=24-48%) stands stern Shang Yang presenting tied plain blank bamboo reform slips (zero writing). Rear holds varied Qin courtiers in dark robes (none resembling either lead). Top strip (y=0-16%) open dark timber rafters, upper corners clear, quiet lower margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on slips, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `shangyang-reform/panel-02.jpg` — 國門立木 / The pole at the south gate
- **Slug / Filename:** `shangyang-reform` / `public/images/comics/shangyang-reform/panel-02.jpg`
- **Date (HKT):** `2026-12-29 01:45 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`; 2nd attempt `w1_shangyang_02_v2` to ensure exactly one wooden pole) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/shang-yang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dramatic street scene before the towering rammed-earth south gate of the Qin capital, c. 356 BCE: Shang Yang's famous pole-moving reward test. Reference image: image 1 is stern reformer Shang Yang (30s-40s, angular cheekbones, sparse dark beard, black-and-ash Qin cap, stiff charcoal robes). Composition staging: LEFT side (x=10-28%, head strictly in middle band y=24-48%) stands Shang Yang calmly watching with hands folded inside sleeves. CENTRE-RIGHT shows a sturdy townsman hoisting and shouldering ONE SINGLE plain smooth bare wooden log pole (EXACTLY ONE wooden pole in the entire scene — NO second pole standing in the ground!), lifting it cleanly toward the north gate while an amazed crowd of varied townspeople of different ages, caps, and humble robes looks on (none matching Shang Yang). The massive stone city gate behind has completely blank plaques with ZERO writing. Leave top strip (y=0-16%) and upper-right sky (x=66-98%, y=0-28%) as open overcast parchment sky, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `shangyang-reform/panel-03.jpg` — 開阡陌與軍功 / Fields and military ranks
- **Slug / Filename:** `shangyang-reform` / `public/images/comics/shangyang-reform/panel-03.jpg`
- **Date (HKT):** `2026-12-29 01:42 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/shang-yang.jpg`, `public/images/figures/duke-xiao-qin.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sweeping Qin reform panorama, from 356 BCE: opening field boundaries for agriculture and rewarding military merit. Reference images: image 1 is stern Shang Yang (30s-40s, angular cheekbones, sparse beard, black-ash cap, stiff charcoal robes); image 2 is Duke Xiao of Qin (30s, short dark beard, black-gold ducal cap, charcoal-crimson robes). Composition staging: LEFT side shows varied peasant farmers with wooden spades and oxen opening old narrow earth field ridges into broad fertile farmland under sunlight. CENTRE (x=40-58%, head strictly in middle band y=24-48%) stands Shang Yang overseeing clearly, with Duke Xiao standing slightly smaller/behind him observing. RIGHT side shows varied Qin soldiers standing before an officer receiving plain blank bronze rank tokens (zero inscriptions). Leave top strip (y=0-16%) and upper-right sky (x=66-98%, y=0-28%) completely open pale sky, with quiet lower-left margin. Classroom-safe. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on tokens or banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `shangyang-reform/panel-04.jpg` — 縣制與度量 / Counties and measures
- **Slug / Filename:** `shangyang-reform` / `public/images/comics/shangyang-reform/panel-04.jpg`
- **Date (HKT):** `2026-12-29 01:42 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/shang-yang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 crisp administrative courtyard scene at a newly built Qin county office, mid-4th century BCE: uniform grain measures and appointed county clerks. Reference image: image 1 is stern reformer Shang Yang (30s-40s, angular cheekbones, sparse dark beard, black-and-ash Qin cap, stiff charcoal robes). Composition staging: LEFT / CENTRE (x=12-40%, head strictly in middle band y=24-48%) stands Shang Yang beside a low table carefully checking identical plain unmarked wooden dou grain scoops filled level with millet grain, matching bronze standard weights beside them. RIGHT side opens into a timber county office porch where varied appointed clerks and farmers stand with completely plain blank bamboo register slips and burlap grain sacks (zero markings or text). Quiet roof eaves and sky across top strip (y=0-16%), open upper-right (x=66-98%, y=8-28%), quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `shangyang-reform/panel-05.jpg` — 新法仍行 / The laws outlast the reformer
- **Slug / Filename:** `shangyang-reform` / `public/images/comics/shangyang-reform/panel-05.jpg`
- **Date (HKT):** `2026-12-29 01:42 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 hopeful, enduring dusk landscape of rising Xianyang after 350 BCE: the Qin reforms outlast their founder. No execution, no violence, no named close-up portraits needed. Composition staging: CENTRE background rises the grand new walled city of Xianyang with tiered timber palace halls, rammed-earth battlements, and blank crimson-black pennants catching warm sunset glow. FOREGROUND across the wide lower plain shows bustling peaceful order: neat wide newly cleared agricultural fields, varied Qin farmers unloading grain sacks and county clerks measuring grain with identical plain unmarked wooden dou scoops on tables, and uniform ox-carts rolling down a straight packed-earth road. Leave the entire top strip (y=0-16%) as calm wide warm sunset sky above the palace roofs, with quiet left/right margins and uncluttered foreground bottom edge. STRICTLY NO text, NO Chinese characters, NO English letters, NO symbols on pennants or measures, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 5: `hongmen-banquet` — 楚漢相爭：鴻門宴

### `hongmen-banquet/panel-01.jpg` — 霸上得訊 / Warning at Bashang
- **Slug / Filename:** `hongmen-banquet` / `public/images/comics/hongmen-banquet/panel-01.jpg`
- **Date (HKT):** `2026-12-29 01:45 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/liu-bang.jpg`, `public/images/figures/zhang-liang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 tense torchlit night scene inside Liu Bang's military command tent at Bashang, c. 206 BCE: warning before the Hongmen feast. Reference images: image 1 is shrewd middle-aged leader Liu Bang (40s-50s, prominent nose, medium dark beard, simple dark bronze-clasped cap, Han red-and-black robes — NOT later imperial crown); image 2 is slender strategist Zhang Liang (30s, refined pale clean-shaven/light-goatee face, pale-jade scholar cap, flowing celadon-white silk robes). Composition staging: LEFT side (x=12-34%, head strictly in middle band y=24-48%) sits or stands Liu Bang leaning attentively over a low map table bearing a completely blank unrolled terrain map (ink contour lines only, zero labels). RIGHT side (x=66-88%, head strictly in middle band y=24-48%) stands Zhang Liang speaking urgently and gesturing at the blank map. Rear tent doorway holds two smaller varied Han guards (different faces/helmets, none resembling either lead). Warm oil-lamp glow against dark shadowed tent ceiling across top strip (y=0-16%), upper corners clear, quiet lower margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on map, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `hongmen-banquet/panel-02.jpg` — 鴻門赴宴 / Arrival at Hongmen
- **Slug / Filename:** `hongmen-banquet` / `public/images/comics/hongmen-banquet/panel-02.jpg`
- **Date (HKT):** `2026-12-29 01:45 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/liu-bang.jpg`, `public/images/figures/xiang-yu.jpg`, `public/images/figures/fan-zeng.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dramatic candlelit banquet scene inside the grand Chu command tent at Hongmen, c. 206 BCE: Liu Bang arrives for the feast hosted by Xiang Yu. Reference images: image 1 is Liu Bang (40s-50s, prominent nose, medium beard, simple cap, red-and-black robes); image 2 is towering fierce Chu warlord Xiang Yu (late 20s, crimson headband, windswept dark hair, heavy black-iron and bronze Chu armour, billowing scarlet cape); image 3 is elderly Chu adviser Fan Zeng (70s, white bushy brows and long white beard, brown-purple cap, fur-trimmed cloak). Composition staging: LEFT side (x=10-30%, head strictly in middle band y=24-48%) enters Liu Bang bowing cautiously with hands cupped. CENTRE stretches low lacquered feast tables laden with plain blank bronze wine jars and cups. RIGHT side (x=66-92%, heads strictly in middle band y=24-48%) sits towering Xiang Yu imposing on the host dais with elderly white-bearded Fan Zeng seated right beside him watching Liu Bang sharply. Rear edge holds varied Chu guards holding blank halberds (distinct faces). Top strip (y=0-16%) dark shadowed tent canvas roof, upper corners clear, quiet lower margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `hongmen-banquet/panel-03.jpg` — 范增舉玦 / Fan Zeng’s signal
- **Slug / Filename:** `hongmen-banquet` / `public/images/comics/hongmen-banquet/panel-03.jpg`
- **Date (HKT):** `2026-12-29 01:45 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/fan-zeng.jpg`, `public/images/figures/xiang-yu.jpg`, `public/images/figures/liu-bang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 razor-tense interior feast scene inside the Hongmen tent, c. 206 BCE: Fan Zeng silently signals Xiang Yu by raising his slit jade jue pendant three times. Reference images: image 1 is elderly Chu adviser Fan Zeng (70s, white bushy brows and long white beard, brown-purple cap, fur-trimmed cloak); image 2 is towering Chu warlord Xiang Yu (late 20s, crimson headband, black-iron Chu armour, scarlet cape); image 3 is Liu Bang (40s-50s, prominent nose, medium beard, simple cap, red-and-black robes). Composition staging: LEFT side (x=10-32%, head strictly in middle band y=24-48%) sits Fan Zeng leaning urgently, conspicuously raising a round green-jade jue ring pendant (with a clear notch/slit cut in one side!) high in his fingers as a silent signal. CENTRE (x=40-62%, head strictly in middle band y=24-48%) sits imposing Xiang Yu staring stoically and hesitantly straight ahead, refusing to move. RIGHT side (x=70-90%, head strictly in middle band y=24-48%) sits tense wary Liu Bang across the low feast table watching them quietly. Warm flickering braziers, dark shadowed tent roof across top strip (y=0-16%), upper corners clear, quiet lower margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `hongmen-banquet/panel-04.jpg` — 樊噲入帳 / Fan Kuai enters
- **Slug / Filename:** `hongmen-banquet` / `public/images/comics/hongmen-banquet/panel-04.jpg`
- **Date (HKT):** `2026-12-29 01:45 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/fan-kuai.jpg`, `public/images/figures/liu-bang.jpg`, `public/images/figures/xiang-yu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 explosive dramatic entrance inside the Hongmen banquet tent, c. 206 BCE: Fan Kuai bursts in armed with sword and shield to guard Liu Bang. Reference images: image 1 is burly warrior Fan Kuai (30s-40s, broad fierce square jaw, thick stubbly beard, heavy dark iron cuirass, holding a bronze sword and broad rectangular shield); image 2 is Liu Bang (40s-50s, prominent nose, medium beard, simple cap, red-and-black robes); image 3 is towering Xiang Yu (late 20s, crimson headband, black-iron armour, scarlet cape). Composition staging: LEFT side (x=10-36%, head strictly in middle band y=24-48%) charges burly Fan Kuai through parted tent curtains raising his iron shield and gripping his sword hilt, past startled varied Chu guards stepping back (distinct faces). CENTRE (x=42-62%, head strictly in middle band y=26-50%) stands Liu Bang glancing alertly behind Fan Kuai's protection. RIGHT side (x=68-92%, head strictly in middle band y=24-48%) rises towering Xiang Yu resting his hand on his sword hilt, impressed and tense. Leave top strip (y=0-16%) as dark shadowed tent canvas roof, upper-right clear, quiet lower margins. Classroom-safe (no gore). STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `hongmen-banquet/panel-05.jpg` — 劉邦脫身 / Liu Bang leaves
- **Slug / Filename:** `hongmen-banquet` / `public/images/comics/hongmen-banquet/panel-05.jpg`
- **Date (HKT):** `2026-12-29 01:46 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/liu-bang.jpg`, `public/images/figures/zhang-liang.jpg`, `public/images/figures/fan-kuai.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 atmospheric escape scene at cool twilight-dawn outside the Hongmen encampment, c. 206 BCE: Liu Bang departs safely back toward Bashang. Reference images: image 1 is Liu Bang (40s-50s, prominent nose, medium beard, simple cap, red-and-black robes); image 2 is slender strategist Zhang Liang (30s, pale-jade scholar cap, celadon-white silk robes); image 3 is burly warrior Fan Kuai (30s-40s, square stubbly jaw, iron cuirass and shield). Composition staging: LEFT / CENTRE (x=10-58%, heads strictly in middle band y=24-48%) rides Liu Bang swiftly on horseback along a misty dirt road, flanked closely by loyal Fan Kuai on foot/horseback carrying his shield and calm Zhang Liang riding beside him — all three unmistakably distinct! RIGHT background distance shows the glowing Hongmen Chu tent camp with blank dark banners under fading torchlight and pale hills (a tiny distant crimson-caped figure silhouetted at the tent mouth). Leave top strip (y=0-16%) and upper-right sky (x=66-98%, y=0-28%) as wide open cool dawn sky, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO symbols on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 6: `zhangqian-western-regions` — 張騫出使西域（首次出使公元前 138 年）

### `zhangqian-western-regions/panel-01.jpg` — 武帝遣使 / Emperor Wu sends the envoy
- **Slug / Filename:** `zhangqian-western-regions` / `public/images/comics/zhangqian-western-regions/panel-01.jpg`
- **Date (HKT):** `2026-12-29 01:58 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/emperor-wu.jpg`, `public/images/figures/zhang-qian.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 Western Han palace audience scene at Chang'an, 138 BCE: Emperor Wu dispatches envoy Zhang Qian westward. Reference images: image 1 is commanding Emperor Wu of Han (aquiline features, neat dark beard, imperial mianguan crown with jade tassels, black-and-vermilion imperial robes); image 2 is sun-weathered envoy Zhang Qian (windblown beard, travel cap, ochre-indigo cloak, holding a Han jie diplomatic staff with yak-tail tassels). Composition staging: LEFT side (x=12-34%, head strictly in middle band y=24-48%) sits or stands Emperor Wu on the elevated Chang'an palace dais dispatching the envoy gravely. RIGHT side (x=66-88%, head strictly in middle band y=24-48%) kneels or bows Zhang Qian respectfully receiving the Han jie staff with yak-tail tassels. Rear holds smaller varied Chang'an courtiers (different faces, ages, beards, none matching either lead) and completely blank silk scrolls or bamboo slips only (zero writing). Leave the top strip (y=0-16%) as dark shadowed palace beams, keep upper corners (y=8-28%) clear of faces, and keep lower-left/lower-right margins quiet. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `zhangqian-western-regions/panel-02.jpg` — 匈奴扣留 / Detained by the Xiongnu
- **Slug / Filename:** `zhangqian-western-regions` / `public/images/comics/zhangqian-western-regions/panel-02.jpg`
- **Date (HKT):** `2026-12-29 01:58 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/zhang-qian.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 windswept northern steppe detention camp scene: Zhang Qian held captive by the Xiongnu yet refusing to yield the Han jie staff. Reference image: image 1 is travel-worn Zhang Qian (sun-weathered face, windblown beard, worn ochre-indigo travel cloak, travel cap, firmly gripping his Han jie staff upright with weathered yak-tail tassels). Composition staging: LEFT / CENTRE (x=14-42%, head strictly in middle band y=24-48%) stands Zhang Qian resilient and dignified beside dark felt yurts with the Han jie staff held firmly upright. RIGHT side (x=58-92%) shows Xiongnu steppe riders and mounted guards in fur-trimmed nomadic attire on sturdy steppe horses (varied faces, clearly distinct steppe group, none resembling Zhang Qian). Open northern steppe sky across top strip (y=0-16%) and upper-right sky (x=66-98%, y=0-28%), upper-left clear, quiet lower-left margin. Zero symbols or writing on tents or banners. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `zhangqian-western-regions/panel-03.jpg` — 抵達月氏 / Reaching the Yuezhi
- **Slug / Filename:** `zhangqian-western-regions` / `public/images/comics/zhangqian-western-regions/panel-03.jpg`
- **Date (HKT):** `2026-12-29 01:58 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/zhang-qian.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 diplomatic meeting inside a Central Asian river-valley camp pavilion of the Yuezhi: Zhang Qian seeks an alliance against the Xiongnu. Reference image: image 1 is Zhang Qian (same sun-weathered face, windblown beard, travel cap, worn ochre-indigo travel cloak, Han jie staff with yak-tail tassels). Composition staging: LEFT side (x=12-36%, head strictly in middle band y=24-48%) stands Zhang Qian earnestly presenting his worn Han jie staff. RIGHT side (x=58-90%, heads strictly in middle band y=26-52%) sit the Yuezhi ruler and nobles in a patterned Central Asian pavilion wearing rich embroidered Central Asian coats, belts, and caps or turbans (varied faces, clearly NOT Han courtiers and NOT resembling Zhang Qian), looking calm and unmoved to go to war. Plain unmarked diplomatic gifts (blank silk bolts, plain vessels) rest on a woven rug between them. Leave top strip (y=0-16%) as open sky and pavilion shadow above the heads, upper-right clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `zhangqian-western-regions/panel-04.jpg` — 大夏見蜀布 / Shu cloth in Bactria
- **Slug / Filename:** `zhangqian-western-regions` / `public/images/comics/zhangqian-western-regions/panel-04.jpg`
- **Date (HKT):** `2026-12-29 01:58 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/zhang-qian.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sunlit Central Asian bazaar street in Bactria (Daxia): Zhang Qian discovers Shu cloth from southwestern China. Reference image: image 1 is Zhang Qian (same sun-weathered face, windblown beard, travel cap, ochre-indigo travel cloak). Composition staging: LEFT / CENTRE (x=12-40%, head strictly in middle band y=24-48%) stands Zhang Qian examining an unrolled bolt of completely plain unmarked woven Shu cloth (fine natural textile weave, ZERO letters or writing) with keen realization. RIGHT side (x=56-92%) shows varied Bactrian merchants (distinct Central Asian faces, beards, tunics, caps, none resembling Zhang Qian) beside market stalls piled with blank cloth bolts, tethered horses, and plain unmarked clay and bronze jars. Strictly ZERO stall signs, labels, or shop banners with writing! Open desert-town sky across top strip (y=0-16%) and upper-right sky (x=66-98%, y=0-28%), upper-left clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `zhangqian-western-regions/panel-05.jpg` — 歸報西域 / Reporting the routes
- **Slug / Filename:** `zhangqian-western-regions` / `public/images/comics/zhangqian-western-regions/panel-05.jpg`
- **Date (HKT):** `2026-12-29 01:58 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/emperor-wu.jpg`, `public/images/figures/zhang-qian.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 return-report audience inside the Chang'an palace hall: older Zhang Qian reports on the Western Regions to Emperor Wu. Reference images: image 1 is commanding Emperor Wu of Han (aquiline features, neat dark beard, imperial mianguan crown with jade tassels, black-and-vermilion imperial robes); image 2 is older, more weathered Zhang Qian (same recognizable face, slightly greyer windblown beard, travel cap, worn ochre-indigo cloak, carrying his battered Han jie staff and plain completely blank travel scrolls/slips — zero labels or text). Composition staging: LEFT side (x=12-34%, head strictly in middle band y=24-48%) leans Emperor Wu forward intently on the elevated palace dais. RIGHT side (x=66-88%, head strictly in middle band y=24-48%) stands Zhang Qian reporting earnestly with his battered jie staff and completely blank unmarked route notes. Rear holds smaller varied Han court scribes with blank bamboo slips (distinct faces, none matching either lead). Shadowed palace ceiling beams across top strip (y=0-16%), upper corners clear, quiet lower-left/lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on scrolls or maps, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 7: `cailun-papermaking` — 蔡倫改進造紙術（約公元 105 年）

### `cailun-papermaking/panel-01.jpg` — 簡帛不便 / Bamboo, wood, and silk
- **Slug / Filename:** `cailun-papermaking` / `public/images/comics/cailun-papermaking/panel-01.jpg`
- **Date (HKT):** `2026-12-29 01:59 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/cai-lun.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dim Eastern Han palace archive and clerical storehouse: showing heavy bamboo slips and costly silk before improved paper spread. Reference image: image 1 is meticulous clean-shaven court official Cai Lun (black gauze jinxian guan cap, plum-grey layered robes). Composition staging: LEFT side (x=6-34%) shows tall cumbersome stacks of completely BLANK tied bamboo and wooden slips (ZERO writing or strokes on any slip). CENTRE (x=36-64%, head strictly in middle band y=28-52%) stands an unnamed bearded Eastern Han clerk straining to lift a heavy tied bundle of blank bamboo slips (humble dark cap and brown robe, clearly NOT Cai Lun). RIGHT side (x=68-94%) shows a second varied unnamed clerk carefully unrolling a costly plain unmarked pale silk bolt on a wooden table. In the distant rear-left midground stands small Cai Lun (matching image 1: clean-shaven, black jinxian guan, plum-grey robes) observing thoughtfully. Leave top strip (y=0-16%) as quiet dark timber ceiling beams and workshop shadow, upper corners clear, and keep lower strip (y=78-100%) quiet. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on slips or silk, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `cailun-papermaking/panel-02.jpg` — 收集原料 / Gathering materials
- **Slug / Filename:** `cailun-papermaking` / `public/images/comics/cailun-papermaking/panel-02.jpg`
- **Date (HKT):** `2026-12-29 08:49 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/cai-lun.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sunlit Eastern Han craft workshop: gathering affordable raw materials for papermaking. Reference image: image 1 is meticulous clean-shaven court official Cai Lun (black gauze jinxian guan cap, plum-grey layered robes). Composition staging: LEFT / CENTRE (x=12-40%, head strictly in middle band y=24-48%) stands Cai Lun examining woven bamboo baskets piled with strips of rough tree bark, raw hemp fibres, torn old linen rags, and knotted old fishing nets. RIGHT side (x=56-92%) shows varied unnamed workshop helpers (different ages, faces, rolled sleeves, rough tunics — none resembling Cai Lun) sorting old rags, hemp, and bark strips beside plain wooden tables. Top strip (y=0-16%) and upper-right (x=66-98%, y=0-28%) show quiet open plaster workshop wall and rafters, upper-left clear, quiet lower-left margin. Zero writing on baskets or walls. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `cailun-papermaking/panel-03.jpg` — 漚煮成漿 / Pulping
- **Slug / Filename:** `cailun-papermaking` / `public/images/comics/cailun-papermaking/panel-03.jpg`
- **Date (HKT):** `2026-12-29 08:49 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/cai-lun.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 steaming Eastern Han papermaking workshop interior: soaking, boiling, and beating fibres into pulp. Reference image: image 1 is meticulous clean-shaven court official Cai Lun (black gauze jinxian guan cap, plum-grey layered robes). Composition staging: LEFT side (x=10-32%, head strictly in middle band y=24-48%) stands Cai Lun supervising calmly beside the steam. CENTRE (x=36-78%) shows large plain unlabelled wooden soaking vats and a steaming cauldron over a glowing brick hearth fire, where varied unnamed workers (different ages, faces, cloth headbands, rolled sleeves — none resembling Cai Lun) beat softened fibres with heavy wooden mallets on stone blocks and stir wet pale fibrous pulp. ZERO labels or symbols on vats! Leave top strip (y=0-16%) as drifting pale white steam against quiet shadowed timber wall, upper-right clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `cailun-papermaking/panel-04.jpg` — 抄紙晾乾 / Lifting and drying sheets
- **Slug / Filename:** `cailun-papermaking` / `public/images/comics/cailun-papermaking/panel-04.jpg`
- **Date (HKT):** `2026-12-29 08:49 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/cai-lun.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 softly lit Eastern Han papermaking workshop veranda: lifting thin wet sheets and drying finished paper. Reference image: image 1 is meticulous clean-shaven court official Cai Lun (black gauze jinxian guan cap, plum-grey layered robes). Composition staging: LEFT side (x=10-36%, head strictly in middle band y=24-48%) stands Cai Lun holding up a thin, smooth, pale parchment-white completely BLANK sheet of finished paper to inspect its even texture. CENTRE-RIGHT (x=46-94%) shows varied unnamed workers lifting a wet pale sheet from a shallow wooden pulp vat on a rectangular bamboo mesh screen and hanging rows of completely BLANK pale paper sheets along simple wooden drying racks. Strictly ZERO writing, lines, or calligraphy on ANY sheet! Leave top strip (y=0-16%) and upper-right (x=66-98%, y=0-28%) as quiet plain plaster wall above the drying racks, upper-left clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `cailun-papermaking/panel-05.jpg` — 呈報朝廷 / Reporting to Emperor He
- **Slug / Filename:** `cailun-papermaking` / `public/images/comics/cailun-papermaking/panel-05.jpg`
- **Date (HKT):** `2026-12-29 08:49 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/emperor-he-han.jpg`, `public/images/figures/cai-lun.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 solemn Eastern Han palace court hall in Luoyang, c. 105 CE: Cai Lun reports the improved papermaking method to Emperor He. Reference images: image 1 is youthful clean-shaven Emperor He of Han (red-gold imperial cap ornaments, crimson and dark-blue court robes); image 2 is meticulous clean-shaven court official Cai Lun (black gauze jinxian guan cap, plum-grey layered robes). Composition staging: LEFT side (x=12-34%, head strictly in middle band y=24-48%) sits youthful Emperor He on the palace throne dais examining the presentation attentively. RIGHT side (x=66-88%, head strictly in middle band y=24-48%) bows Cai Lun respectfully while presenting a neat stack of thin pale completely BLANK paper sheets on a dark lacquer tray. Rear holds smaller varied bearded Luoyang courtiers (distinct ages, faces, beards, none resembling either lead). Top strip (y=0-16%) dark shadowed palace hall beams, upper corners clear, quiet lower-left/lower-right margins. Strictly ZERO writing on paper sheets, scrolls, or hall signs. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 8: `banchao-western-regions` — 班超投筆從戎、經營西域（公元 73 年起）

### `banchao-western-regions/panel-01.jpg` — 投筆 / Leaving the clerk’s brush
- **Slug / Filename:** `banchao-western-regions` / `public/images/comics/banchao-western-regions/panel-01.jpg`
- **Date (HKT):** `2026-12-29 08:54 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/ban-chao.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 Eastern Han government clerk office in Luoyang: Ban Chao resolves to leave copying documents for frontier service. Reference image: image 1 is Ban Chao (sharp resolute jaw, intense eyes, short neat trimmed beard; shown slightly younger here wearing simple dark indigo-and-grey Han clerk scholar robes and a simple black cloth cap instead of armour). Composition staging: LEFT / CENTRE (x=14-44%, head strictly in middle band y=24-48%) rises Ban Chao decisively from a low wooden writing desk, setting his ink brush firmly down beside stacks of completely BLANK bamboo slips and an inkstone (ZERO writing on any slip!); behind him two varied unnamed copyists look up in surprise (distinct ages, faces, beards, none copying Ban Chao). RIGHT side (x=66-94%) features an open wooden doorway framing a sunlit road winding outward toward distant western hills. Leave top strip (y=0-16%) as quiet shadowed office timber beams, upper-right clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on slips or walls, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `banchao-western-regions/panel-02.jpg` — 出使西域 / Entering the Western Regions
- **Slug / Filename:** `banchao-western-regions` / `public/images/comics/banchao-western-regions/panel-02.jpg`
- **Date (HKT):** `2026-12-29 08:54 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/ban-chao.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sweeping Tarim Basin desert track, 73 CE: Ban Chao enters the Western Regions. Reference image: image 1 is scholar-general Ban Chao (sharp resolute jaw, intense eyes, short neat trimmed beard, bronze-and-leather lamellar frontier armour over indigo robes). Composition staging: LEFT / CENTRE (x=14-42%, head strictly in middle band y=24-48%) marches or rides Ban Chao resolutely forward gripping a Han jie diplomatic staff with yak-tail tassels, accompanied by a small varied Han frontier escort behind (distinct faces and helmets, none copying Ban Chao), with a weathered rammed-earth Han beacon tower rising far in the distance behind. RIGHT side (x=58-96%) sweeps across rolling ochre sand dunes leading toward a distant green oasis settlement and tiny distant oasis hosts in Central Asian dress. Wide open desert sky across top strip (y=0-16%) and upper-right sky (x=66-98%, y=0-28%), upper-left clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `banchao-western-regions/panel-03.jpg` — 立足疏勒 / A base at Shule
- **Slug / Filename:** `banchao-western-regions` / `public/images/comics/banchao-western-regions/panel-03.jpg`
- **Date (HKT):** `2026-12-29 08:54 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/ban-chao.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sunlit mud-brick oasis town compound at Shule: Ban Chao builds local alliances. Reference image: image 1 is scholar-general Ban Chao (sharp resolute jaw, intense eyes, short neat trimmed beard, bronze-and-leather lamellar frontier armour over indigo robes). Composition staging: LEFT side (x=12-36%, head strictly in middle band y=24-48%) stands Ban Chao poised and diplomatic in the sunlit mud-brick courtyard. RIGHT side (x=58-92%, heads strictly in middle band y=26-54%) stand Shule oasis leaders wearing distinct local Central Asian embroidered robes, fur-trimmed caps, and turbans (varied faces, clearly NOT Han soldiers and NOT resembling Ban Chao) offering plain unmarked alliance gifts (blank silk bolts, jade disc, plain bronze vessels). Mud-brick arches and tall poplar trees stand behind. ZERO maps or writing anywhere! Open sky and plain courtyard wall across top-left (y=0-16%), upper-right clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `banchao-western-regions/panel-04.jpg` — 移駐龜茲 / Moving to Qiuci
- **Slug / Filename:** `banchao-western-regions` / `public/images/comics/banchao-western-regions/panel-04.jpg`
- **Date (HKT):** `2026-12-29 08:54 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/ban-chao.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 formal outdoor reception outside the mud-brick city walls and poplar-lined caravan road of Qiuci: Ban Chao moves his headquarters and manages western routes. Reference image: image 1 is slightly older, seasoned Ban Chao (same sharp jaw, intense eyes, subtle silver in short neat trimmed beard, bronze-and-leather lamellar armour over indigo cloak). Composition staging: CENTRE (x=36-62%, head strictly in middle band y=24-48%) stands Ban Chao receiving visiting oasis envoys with calm authority. LEFT side (x=6-30%) stands a group of varied Han frontier officers beneath completely plain BLANK crimson and ochre banners (ZERO emblems or characters). RIGHT side (x=68-94%) stand oasis envoys in distinct Central Asian embroidered robes and caps bowing respectfully (two clearly distinct groups, varied faces). Background features Qiuci mud-brick battlements and tall poplar trees lining the road. Wide open pale western sky across top strip (y=0-16%), upper corners clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO symbols on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `banchao-western-regions/panel-05.jpg` — 都護與西使 / Protector-General
- **Slug / Filename:** `banchao-western-regions` / `public/images/comics/banchao-western-regions/panel-05.jpg`
- **Date (HKT):** `2026-12-29 08:54 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`; 3rd attempt `w1_banchao_05_v3` — v2 replaced modern salute with gongshou bow, v3 ensured single sheathed sword) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/ban-chao.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sunlit western oasis garrison gateway, 91-97 CE: Protector-General Ban Chao dispatches an envoy farther west. Reference image: image 1 is older distinguished Ban Chao as Protector-General (same sharp jaw, subtle silver in short neat trimmed beard, bronze-and-leather lamellar armour over indigo cloak). Composition staging: LEFT side (x=12-36%, head strictly in middle band y=24-48%) stands Ban Chao firmly beside the mud-brick oasis gate arch, his left hand raised pointing westward toward the desert road and his right hand resting naturally on the hilt of ONE single sheathed sword at his hip (strictly ONE sword total, empty belt elsewhere). RIGHT side (x=60-94%) shows an unnamed mounted Han westbound envoy (distinct face, moustache, travel cap, and ochre cloak — clearly NOT Ban Chao) turning back in his saddle to bow respectfully with clasped fist-and-palm cupped hands (traditional ancient Chinese gongshou farewell gesture — NO modern military forehead salute!), leading a small camel-and-horse escort out through the oasis gate onto the vast western desert road. Wide open western sky across top strip (y=0-16%) and upper-right sky (x=66-98%, y=0-28%), upper-left clear, quiet lower-left margin. Zero writing on banners or gate plaques. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 9: `three-visits-cottage` — 三顧草廬（赤壁之戰前）

### `three-visits-cottage/panel-01.jpg` — 求賢 / Seeking a strategist
- **Slug / Filename:** `three-visits-cottage` / `public/images/comics/three-visits-cottage/panel-01.jpg`
- **Date (HKT):** `2026-12-29 08:54 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/liu-bei.jpg`, `public/images/figures/guan-yu.jpg`, `public/images/figures/zhang-fei.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 rustic Jingzhou hillside courtyard before 208 CE: Liu Bei learns that a strategist lives quietly at Longzhong. Reference images: image 1 is warm dignified leader Liu Bei (long earlobes, neat beard, dark-green gold-trimmed robes); image 2 is calm warrior Guan Yu (ruddy complexion, phoenix eyes, long sleek flowing black beard, green headscarf, emerald robe over bronze armour); image 3 is fierce burly warrior Zhang Fei (round glaring eyes, wild bushy black beard, dark iron armour with leopard-fur shoulder trim and red sash — unmistakably different face, beard, and build from Guan Yu!). Composition staging: LEFT side (x=10-32%, head strictly in middle band y=24-48%) stands Liu Bei listening attentively beside an elderly unnamed local rural informant in plain grey hemp cloth gesturing toward distant pine hills. CENTRE (x=38-58%, head strictly in middle band y=24-48%) stands calm Guan Yu stroking his long sleek beard. RIGHT side (x=66-88%, head strictly in middle band y=24-48%) stands burly Zhang Fei arms folded in leopard-trimmed iron armour. Top strip (y=0-16%) open pale sky and misty Longzhong hills, upper corners clear, quiet spaced lower edge (y=78-100%). STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `three-visits-cottage/panel-02.jpg` — 一顧不遇 / First visit: not at home
- **Slug / Filename:** `three-visits-cottage` / `public/images/comics/three-visits-cottage/panel-02.jpg`
- **Date (HKT):** `2026-12-29 08:54 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/liu-bei.jpg`, `public/images/figures/guan-yu.jpg`, `public/images/figures/zhang-fei.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 crisp autumn day in the pine hills of Longzhong: Liu Bei's first visit to the thatched cottage, finding the strategist away. Reference images: image 1 is warm dignified Liu Bei (long earlobes, neat beard, dark-green gold-trimmed robes); image 2 is calm Guan Yu (ruddy face, phoenix eyes, long sleek black beard, green headscarf, emerald robe over bronze armour); image 3 is fierce burly Zhang Fei (round glaring eyes, wild bushy black beard, dark iron armour with leopard-fur trim and red sash — clearly distinct from Guan Yu!). Composition staging: LEFT side (x=10-48%, heads strictly in middle band y=24-48%) stands Liu Bei courteously in front at a rustic woven-bamboo fence gate, with Guan Yu and Zhang Fei standing patiently behind him. RIGHT side (x=56-94%) stands a humble thatched-roof timber cottage with a completely plain BLANK wooden door (ZERO couplets, plaques, or writing!), where an unnamed young rural cottage boy (simple tunic, topknot, clearly unlike all leads) bows apologetically. Open autumn hill sky across top strip (y=0-16%), upper-right clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `three-visits-cottage/panel-03.jpg` — 再訪仍虛 / Second visit
- **Slug / Filename:** `three-visits-cottage` / `public/images/comics/three-visits-cottage/panel-03.jpg`
- **Date (HKT):** `2026-12-29 08:54 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/liu-bei.jpg`, `public/images/figures/guan-yu.jpg`, `public/images/figures/zhang-fei.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 overcast wintry snowy day at the same Longzhong thatched cottage (visibly snow-dusted roofs, pines, and path, cold slate winter sky): Liu Bei's second visit, still not meeting the strategist. Reference images: image 1 is Liu Bei (long earlobes, neat beard, dark-green gold-trimmed robes with winter cloak); image 2 is calm Guan Yu (ruddy face, phoenix eyes, long sleek black beard, green headscarf, emerald cloak over bronze armour); image 3 is fierce burly Zhang Fei (round glaring eyes, wild bushy black beard, dark iron armour with leopard-fur trim and red sash — unmistakably different from Guan Yu!). Composition staging: LEFT / CENTRE (x=12-40%, head strictly in middle band y=24-48%) stands patient Liu Bei bowing courteously at the snow-dusted bamboo fence to a different unnamed rural household elder in a humble grey padded coat beside the plain blank cottage doorway (clearly NOT Zhuge Liang). RIGHT side (x=58-92%, heads strictly in middle band y=26-50%) shows impatient frowning Zhang Fei gesturing irritably while calm Guan Yu places a steadying hand on his shoulder — keep both faces unmistakably distinct! Open pale snowy sky across top strip (y=0-16%) and upper-right (x=66-98%, y=0-28%), upper-left clear, quiet lower-left margin. Zero writing on doorway or fence. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `three-visits-cottage/panel-04.jpg` — 三顧得見 / Third visit: the meeting
- **Slug / Filename:** `three-visits-cottage` / `public/images/comics/three-visits-cottage/panel-04.jpg`
- **Date (HKT):** `2026-12-29 08:54 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/liu-bei.jpg`, `public/images/figures/zhuge-liang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 warm sunlit interior of the humble Longzhong thatched cottage, c. 207 CE: on the third visit Liu Bei finally meets young Zhuge Liang. Reference images: image 1 is warm dignified Liu Bei (long earlobes, neat beard, dark-green gold-trimmed robes); image 2 is calm youthful strategist Zhuge Liang (late 20s, refined young face, light trimmed goatee, tall black Daoist lun-jin cap, flowing white scholar robes, holding a crisp white feather fan — MUST look late 20s, NOT elderly!). Composition staging: LEFT side (x=12-36%, head strictly in middle band y=24-48%) stands Liu Bei bowing sincerely with cupped hands. RIGHT side (x=64-88%, head strictly in middle band y=24-48%) sits or stands young Zhuge Liang serenely holding his white feather fan. A low wooden table holds completely BLANK bamboo slips and plain clay tea bowls (ZERO writing!). Through the open cottage doorway in the rear midground, two small distant figures wait quietly outside (emerald-robed long-bearded Guan Yu and burly leopard-trimmed Zhang Fei). Shadowed thatched timber rafters across top strip (y=0-16%), upper corners clear, quiet lower-left/lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on slips or scrolls, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `three-visits-cottage/panel-05.jpg` — 出山相助 / Zhuge Liang agrees to help
- **Slug / Filename:** `three-visits-cottage` / `public/images/comics/three-visits-cottage/panel-05.jpg`
- **Date (HKT):** `2026-12-29 08:54 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/zhuge-liang.jpg`, `public/images/figures/liu-bei.jpg`, `public/images/figures/guan-yu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 bright scenic pine hill trail descending from the Longzhong thatched cottage: Zhuge Liang agrees to leave the cottage and help Liu Bei. Reference images: image 1 is youthful late-20s strategist Zhuge Liang (refined young face, light trimmed goatee, black lun-jin cap, flowing white scholar robes, crisp white feather fan); image 2 is warm dignified Liu Bei (long earlobes, neat beard, dark-green gold-trimmed robes); image 3 is calm Guan Yu (ruddy face, phoenix eyes, long sleek black beard, green headscarf, emerald robe over bronze armour). Composition staging: LEFT / CENTRE (x=12-54%, heads strictly in middle band y=24-48%) walks youthful Zhuge Liang (left-centre, holding white feather fan and plain blank cloth travel bundle) beside warmly pleased Liu Bei (centre) down from the small thatched cottage nestled on the wooded hill behind. RIGHT side (x=64-94%, heads strictly in middle band y=28-54%) wait Guan Yu (matching image 3) and burly Zhang Fei (round glaring eyes, wild bushy black beard, dark iron armour with leopard-fur shoulder trim and red sash — unmistakably distinct from Guan Yu!) eagerly with saddled horses. Wide open bright hill sky across top strip (y=0-16%) and upper-right sky (x=66-98%, y=0-28%), upper-left clear, quiet lower-left and lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 10: `xiaowen-luoyang` — 北魏孝文帝遷都洛陽與漢化（公元 494 年）

### `xiaowen-luoyang/panel-01.jpg` — 平城與均田 / Pingcheng reforms
- **Slug / Filename:** `xiaowen-luoyang` / `public/images/comics/xiaowen-luoyang/panel-01.jpg`
- **Date (HKT):** `2026-12-29 08:56 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/feng-dowager.jpg`, `public/images/figures/emperor-xiaowen.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 solemn Northern Wei palace court hall at Pingcheng in crisp northern plateau light, 485-486 CE: Empress Dowager Feng directs land-and-household reforms while young Emperor Xiaowen learns beside her. Reference images: image 1 is authoritative Empress Dowager Feng (high dark chignon with ornate gold phoenix hairpins, burgundy-and-gold court robes, commanding regal gaze); image 2 is young Emperor Xiaowen (clean-shaven youthful reform emperor, Han-style cap, vermilion and dark-blue wide-sleeved robes). Composition staging: LEFT side (x=12-34%, head strictly in middle band y=24-48%) sits or stands Empress Dowager Feng directing court policy firmly. RIGHT side (x=66-88%, head strictly in middle band y=24-48%) stands or sits young Emperor Xiaowen attentively beside the dais. Midground shows varied Northern Wei clerks holding completely BLANK land-and-household register slips and plain scrolls (distinct faces, none copying either lead; ZERO writing!). Top strip (y=0-16%) shadowed timber palace ceiling beams, upper corners clear, quiet lower-left/lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on registers or plaques, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `xiaowen-luoyang/panel-02.jpg` — 決意南遷 / Deciding to move south
- **Slug / Filename:** `xiaowen-luoyang` / `public/images/comics/xiaowen-luoyang/panel-02.jpg`
- **Date (HKT):** `2026-12-29 08:56 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/emperor-xiaowen.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dramatic Northern Wei palace council at Pingcheng, c. 493-494 CE (no female regent present — ONLY Emperor Xiaowen and male Xianbei aristocrats): deciding to move the capital south to Luoyang. Reference image: image 1 is young Emperor Xiaowen (clean-shaven youthful reform emperor, Han-style cap, vermilion and dark-blue wide-sleeved robes). Composition staging: LEFT / CENTRE (x=12-42%, head strictly in middle band y=24-48%) stands Xiaowen pointing resolutely at a completely BLANK unrolled geographic map resting on a table (drawn ink river curves and mountains ONLY, ZERO labels or writing!). RIGHT side (x=58-92%) shows several varied Xianbei aristocrats wearing older northern fur-trimmed coats and narrow-sleeved tunics (distinct faces, varied ages and beards, clearly NOT matching Xiaowen) reacting reluctantly, while an open colonnade gallery behind reveals grey Pingcheng walls and a dusty southward road. Top strip (y=0-16%) quiet shadowed hall beams and northern sky, upper-right clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO labels on map, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `xiaowen-luoyang/panel-03.jpg` — 遷洛 / The move to Luoyang
- **Slug / Filename:** `xiaowen-luoyang` / `public/images/comics/xiaowen-luoyang/panel-03.jpg`
- **Date (HKT):** `2026-12-29 08:56 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/emperor-xiaowen.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sweeping southward imperial procession, 494 CE (NO female regent present): Emperor Xiaowen moves the Northern Wei capital south to Luoyang. Reference image: image 1 is young Emperor Xiaowen (clean-shaven youthful emperor, Han-style cap, vermilion and dark-blue wide-sleeved robes layered with a travelling cloak). Composition staging: LEFT / CENTRE (x=12-42%, head strictly in middle band y=24-48%) rides Xiaowen southward on horseback along a wide dusty highway accompanied by varied court officials, travelling families, and wooden ox-carts piled with unmarked goods and blank rolled bundles (diverse faces, none copying Xiaowen). RIGHT side (x=56-96%) opens into the broad green Luo River valley stretching toward the grand distant walls and palace roofs of ancient Luoyang. Wide open parchment-blue sky across top strip (y=0-16%) and upper-right sky (x=66-98%, y=0-28%), upper-left clear, quiet lower-left margin. Zero symbols or writing on banners. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `xiaowen-luoyang/panel-04.jpg` — 改服改姓 / Dress, speech, and surname
- **Slug / Filename:** `xiaowen-luoyang` / `public/images/comics/xiaowen-luoyang/panel-04.jpg`
- **Date (HKT):** `2026-12-29 08:56 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/emperor-xiaowen.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 grand newly restored Northern Wei palace court hall in Luoyang, 495-496 CE (NO female regent present): officials adopt Han-style court dress and customs. Reference image: image 1 is young Emperor Xiaowen (clean-shaven youthful reform emperor, Han-style cap, vermilion and dark-blue wide-sleeved Han-style court robes). Composition staging: CENTRE (x=38-62%, head strictly in middle band y=24-48%) sits Emperor Xiaowen presiding calmly from the elevated Luoyang throne dais in full Han-style court dress. LEFT side (x=6-32%) and RIGHT side (x=68-94%) stand assembled Xianbei and Han court officials (varied faces, ages, and beards — none resembling Xiaowen) dressed uniformly in elegant wide-sleeved Han-style silk court robes and scholar caps, conversing and bowing harmoniously. Strictly NO written surname boards, NO readable edicts, NO plaques or scrolls with characters! Top strip (y=0-16%) shadowed Luoyang palace hall rafters, upper corners clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `xiaowen-luoyang/panel-05.jpg` — 邊鎮不滿 / Frontier discontent
- **Slug / Filename:** `xiaowen-luoyang` / `public/images/comics/xiaowen-luoyang/panel-05.jpg`
- **Date (HKT):** `2026-12-29 08:56 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 continuous panoramic landscape showing quiet atmospheric contrast between southern Luoyang and the northern frontier garrisons (NO comic split-border line, NO riot or fighting, NO close-up named portrait!). Composition staging: LEFT distance (x=4-44%) glows warm sunlit distant tiled palace roofs and lush green terraces of southern Luoyang resting in soft golden valley haze. RIGHT foreground and midground (x=50-96%, heads strictly in middle band y=28-56%) rises a bleak windswept northern frontier garrison earthen rampart and timber watchtower beneath a colder slate-grey sky, where several varied northern garrison soldiers in worn older fur-and-iron steppe frontier kit stand grim-faced beside a plain blank tattered pennant, leaning on spears and gazing resentfully southward toward the distant bright valley. Wide continuous sky shifting smoothly from warm parchment-gold left to cold slate-grey right across the entire top strip (y=0-16%), upper corners clear, quiet uncluttered lower edge (y=78-100%). STRICTLY NO text, NO Chinese characters, NO English letters, NO symbols on pennant, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 11: `sui-grand-canal` — 隋煬帝開鑿大運河與營建東都（公元 605 年起）

### `sui-grand-canal/panel-01.jpg` — 營建東都 / Building Luoyang
- **Slug / Filename:** `sui-grand-canal` / `public/images/comics/sui-grand-canal/panel-01.jpg`
- **Date (HKT):** `2026-12-29 09:02 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/emperor-yang-sui.jpg`, `public/images/figures/yuwen-kai.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sweeping timber overlook terrace above the rising Eastern Capital Luoyang construction site, 605 CE: Emperor Yang reviews the city plan with architect Yuwen Kai. Reference images: image 1 is imperious Sui emperor Yang (trimmed moustache and goatee, gold-trimmed imperial cap, golden-ochre and purple robes); image 2 is master architect Yuwen Kai (salt-and-pepper beard, black futou cap, olive-brown robes, holding a rolled architectural plan). Composition staging: LEFT side (x=12-34%, head strictly in middle band y=24-48%) stands Emperor Yang gesturing imperiously toward the rising city. RIGHT side (x=66-88%, head strictly in middle band y=24-48%) stands Yuwen Kai unrolling a completely BLANK architectural plan (faint drawn wall and canal lines ONLY, ZERO labels or text!). Background below shows rising rammed-earth Luoyang walls, timber scaffolding, waterways, and varied unnamed surveyors (distinct faces, none copying either lead). Wide open parchment sky across top strip (y=0-16%), upper corners clear, quiet lower-left/lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO labels on plan, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `sui-grand-canal/panel-02.jpg` — 通濟渠與邗溝 / Tongji and Hangou
- **Slug / Filename:** `sui-grand-canal` / `public/images/comics/sui-grand-canal/panel-02.jpg`
- **Date (HKT):** `2026-12-29 09:02 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/emperor-yang-sui.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 vast earthen canal-digging scene in central China, 605 CE: excavating the Tongji Canal and repairing the Hangou waterway to link Luoyang with the Huai and Yangzi rivers. Reference image: image 1 is imperious Sui emperor Yang (trimmed moustache and goatee, gold-trimmed cap, golden-ochre and purple robes). Composition staging: LEFT side (x=10-30%, head strictly in middle band y=24-48%) stands Emperor Yang inspecting from a raised earthen bank with a small escort behind. CENTRE (x=34-80%) stretches a massive channel cut between older riverways where varied unnamed canal labourers in rough tunics dig steadily with wooden spades and woven earth baskets (diverse ages, faces, straw hats — none copying the emperor). Embankments display spoil mounds and completely plain blank wooden survey poles (ZERO markings or flags with text!). Wide open sky across top strip (y=0-16%), upper-right clear, quiet lower-left margin. Classroom-safe (no whips or gore). STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `sui-grand-canal/panel-03.jpg` — 永濟渠北上 / Yongji Canal north
- **Slug / Filename:** `sui-grand-canal` / `public/images/comics/sui-grand-canal/panel-03.jpg`
- **Date (HKT):** `2026-12-29 09:02 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 expansive flat northern Hebei plain landscape, 608 CE: the newly cut Yongji Canal extending straight northward toward Zhuojun. Composition staging: CENTRE displays a broad, straight newly dug northbound waterway receding toward the distant northern plain horizon, carrying wooden grain boats under completely BLANK pale canvas sails and plain blank pennants. LEFT and RIGHT earthen embankments show varied unnamed northern canal crews in padded rough northern tunics finishing the banks and hauling tow-ropes along muddy towpaths (diverse faces, ages, hats). Wide open pale northern sky across the entire top strip (y=0-16%) and upper-right (x=66-98%, y=0-28%), upper-left clear, quiet lower edge (y=78-100%). STRICTLY NO text, NO Chinese characters, NO English letters, NO symbols on sails or pennants, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `sui-grand-canal/panel-04.jpg` — 江南河北運 / Jiangnan Canal and grain boats
- **Slug / Filename:** `sui-grand-canal` / `public/images/comics/sui-grand-canal/panel-04.jpg`
- **Date (HKT):** `2026-12-29 09:02 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 lush misty Jiangnan waterway scene, 610 CE: grain barges entering the Jiangnan Canal headed north toward the hub at Luoyang. Composition staging: LEFT side (x=8-46%) shows a large wooden Jiangnan grain barge gliding into the canal piled high with plain unmarked burlap rice sacks, poled by varied unnamed boatmen in bamboo rain hats and simple tunics beneath completely BLANK cloth boat flags (ZERO writing on flags or rice sacks!). CENTRE-RIGHT (x=48-96%) sweeps along the broad shimmering canal winding northward past willow-lined stone quays, a graceful stone arch bridge, and distant smaller grain boats. Wide open pale sky across top strip (y=0-16%) and top-left corner, quiet lower edge (y=78-100%). STRICTLY NO text, NO Chinese characters, NO English letters, NO symbols on flags or sacks, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `sui-grand-canal/panel-05.jpg` — 利與勞役 / Benefit and burden
- **Slug / Filename:** `sui-grand-canal` / `public/images/comics/sui-grand-canal/panel-05.jpg`
- **Date (HKT):** `2026-12-29 09:02 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/emperor-yang-sui.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 classroom-safe atmospheric contrast scene along the completed Grand Canal at dusk (NO gore, NO violence, NO whips!): showing both the waterway's grandeur and the heavy toll on labourers. Reference image: image 1 is imperious Sui emperor Yang (trimmed moustache and goatee, gold-trimmed cap, golden-ochre and purple robes). Composition staging: LEFT foreground embankment (x=8-46%, heads in y=34-62%) shows weary dust-streaked unnamed canal labourers in worn rough tunics resting exhausted beside wooden spades and an empty unplanted fallow field along the towpath (varied faces and ages, none copying the emperor). RIGHT midground canal water (x=58-92%, head strictly in middle band y=24-48%) glides an ornate multi-tiered imperial dragon-prow wooden canal barge bearing Emperor Yang standing beneath a golden silk canopy flanked by guards and completely BLANK crimson-gold pennants (zero characters!). Overcast muted sunset sky across top strip (y=0-16%), upper corners clear, quiet lower-right margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO symbols on pennants, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 12: `zhenguan-remonstrance` — 貞觀之治：唐太宗納諫魏徵（627–649 年）

### `zhenguan-remonstrance/panel-01.jpg` — 任用舊屬 / Keeping a former rival’s adviser
- **Slug / Filename:** `zhenguan-remonstrance` / `public/images/comics/zhenguan-remonstrance/panel-01.jpg`
- **Date (HKT):** `2026-12-29 09:04 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/tang-taizong.jpg`, `public/images/figures/wei-zheng.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 stately Tang dynasty palace audience hall at Chang'an, 626-627 CE: Emperor Taizong employs Wei Zheng despite his earlier service to a rival prince. Reference images: image 1 is heroic Emperor Taizong of Tang (full black beard, black futou cap, golden-yellow yuanlingpao round-collar robe); image 2 is upright remonstrator Wei Zheng (lean stern face, long grey-streaked beard, black futou cap, crimson round-collar robe, holding a plain blank ivory hu tablet). Composition staging: LEFT side (x=12-34%, head strictly in middle band y=24-48%) sits or stands Taizong gesturing magnanimously from the palace dais. RIGHT side (x=66-88%, head strictly in middle band y=24-48%) stands lean stern Wei Zheng holding his plain blank ivory hu tablet upright with composed dignity. Rear holds varied Tang courtiers (distinct faces, ages, beards, robes — none copying either lead). Dark shadowed timber hall beams across top strip (y=0-16%), upper corners clear, quiet lower-left/lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `zhenguan-remonstrance/panel-02.jpg` — 直言進諫 / Frank remonstrance
- **Slug / Filename:** `zhenguan-remonstrance` / `public/images/comics/zhenguan-remonstrance/panel-02.jpg`
- **Date (HKT):** `2026-12-29 09:04 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/wei-zheng.jpg`, `public/images/figures/tang-taizong.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 tense respectful Tang audience hall at Chang'an: Wei Zheng speaks bluntly and presents a memorial to Emperor Taizong. Reference images: image 1 is upright remonstrator Wei Zheng (lean stern face, long grey-streaked beard, black futou cap, crimson round-collar robe); image 2 is heroic Emperor Taizong (full black beard, black futou cap, golden-yellow yuanlingpao robe). Composition staging: LEFT side (x=12-34%, head strictly in middle band y=24-48%) stands stern frowning Wei Zheng earnestly presenting an unrolled completely BLANK pale paper memorial scroll (ZERO writing or strokes!). RIGHT side (x=66-88%, head strictly in middle band y=24-48%) listens Emperor Taizong gravely while reaching out to receive the blank scroll. Rear holds silent watchful varied Tang courtiers (distinct faces, none copying either lead). Dark shadowed hall ceiling beams across top strip (y=0-16%), upper-right clear, quiet lower-left/lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on scroll, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `zhenguan-remonstrance/panel-03.jpg` — 三省分工 / Three Departments
- **Slug / Filename:** `zhenguan-remonstrance` / `public/images/comics/zhenguan-remonstrance/panel-03.jpg`
- **Date (HKT):** `2026-12-29 09:04 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 continuous panoramic Tang multi-bay timber secretariat hall illustrating the Three Departments workflow (ONE continuous architectural room — strictly NO comic panel borders, NO vertical split lines!): three visually distinct wooden official desks arranged left, centre, and right. Composition staging: LEFT desk (x=6-32%, heads in y=28-56%) has varied Tang drafting officials (Zhongshu) writing calmly on completely BLANK pale paper edict scrolls. CENTRE desk (x=36-64%, heads in y=28-56%) has varied senior reviewing officials (Menxia) firmly extending and handing back a completely BLANK paper draft scroll toward the left desk for revision. RIGHT desk (x=68-94%, heads in y=28-56%) has varied executing officials (Shangshu) passing approved completely BLANK bound scrolls to ministry clerks. Distinct ages, faces, beards, and muted Tang round-collar robes across all three groups (ZERO plaques or signs with writing!). Quiet dark timber ceiling beams across top strip (y=0-16%), quiet uncluttered lower edge (y=78-100%). STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on scrolls or plaques, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `zhenguan-remonstrance/panel-04.jpg` — 十思疏 / The Ten Thoughts memorial
- **Slug / Filename:** `zhenguan-remonstrance` / `public/images/comics/zhenguan-remonstrance/panel-04.jpg`
- **Date (HKT):** `2026-12-29 09:04 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/wei-zheng.jpg`, `public/images/figures/tang-taizong.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 quiet sunlit Tang imperial study hall, 637 CE: Wei Zheng submits his memorial urging reflection before action, and Taizong reads it in silence. Reference images: image 1 is upright remonstrator Wei Zheng (lean stern face, long grey-streaked beard, black futou cap, crimson round-collar robe, plain blank ivory hu tablet); image 2 is heroic Emperor Taizong (full black beard, black futou cap, golden-yellow yuanlingpao robe). Composition staging: LEFT side (x=12-34%, head strictly in middle band y=24-48%) stands composed Wei Zheng holding his blank ivory hu tablet respectfully. RIGHT side (x=64-88%, head strictly in middle band y=24-48%) sits Emperor Taizong thoughtfully at a low timber desk absorbed in reading a completely BLANK unrolled pale paper memorial (ZERO characters or brushwork lines!). Subtle curling incense smoke rises between them beside a carved bronze censer. Shadowed hall ceiling beams across top strip (y=0-16%), upper corners clear, quiet lower-left/lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on memorial, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `zhenguan-remonstrance/panel-05.jpg` — 貞觀氣象 / Zhenguan order
- **Slug / Filename:** `zhenguan-remonstrance` / `public/images/comics/zhenguan-remonstrance/panel-05.jpg`
- **Date (HKT):** `2026-12-29 09:04 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/tang-taizong.jpg`, `public/images/figures/wei-zheng.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 bright hopeful Tang palace terrace overlooking an orderly examination courtyard and lush green terraced farmland beyond, 627-649 CE: the stability of Zhenguan rule. Reference images: image 1 is heroic Emperor Taizong (full black beard, black futou cap, golden-yellow yuanlingpao robe); image 2 is upright Wei Zheng (lean stern face, long grey-streaked beard, black futou cap, crimson round-collar robe). Composition staging: LEFT / CENTRE (x=12-44%, heads strictly in middle band y=24-48%) stands Emperor Taizong gazing calmly over the thriving orderly realm, with Wei Zheng standing respectfully a step behind him. RIGHT side (x=54-94%) shows varied Tang scholarly exam candidates seated quietly at open-air pavilion desks writing on completely BLANK paper examination sheets (ZERO characters!), with distant lush green terraced fields and farmers working peacefully beyond. Wide bright sky across top strip (y=0-16%) and upper-right (x=66-98%, y=0-28%), upper-left clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on exam sheets, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 13: `princess-wencheng-tibet` — 文成公主入藏（公元 641 年）

### `princess-wencheng-tibet/panel-01.jpg` — 吐蕃請婚 / Tibet seeks a marriage
- **Slug / Filename:** `princess-wencheng-tibet` / `public/images/comics/princess-wencheng-tibet/panel-01.jpg`
- **Date (HKT):** `2026-12-29 09:08 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/tang-taizong.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 grand Tang dynasty palace audience hall at Chang'an, c. 640 CE: Tibetan (Tubo) envoys request a marriage alliance from Emperor Taizong (the Tibetan king is NOT present yet). Reference image: image 1 is heroic Emperor Taizong of Tang (full black beard, black futou cap, golden-yellow yuanlingpao round-collar robe). Composition staging: LEFT side (x=12-34%, head strictly in middle band y=24-48%) sits Emperor Taizong on the elevated palace dais receiving the embassy with stately composure. RIGHT side (x=58-92%, heads strictly in middle band y=26-52%) kneel or bow unnamed Tubo envoys wearing distinct highland wool-and-brocade robes, fur trims, and red or woven headwraps (varied highland faces, clearly distinct from Tang courtiers) presenting plain unmarked diplomatic tribute gifts (golden vessels, folded plain silks). Shadowed Tang hall timber rafters across top strip (y=0-16%), upper-right clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `princess-wencheng-tibet/panel-02.jpg` — 公主奉命 / The princess is chosen
- **Slug / Filename:** `princess-wencheng-tibet` / `public/images/comics/princess-wencheng-tibet/panel-02.jpg`
- **Date (HKT):** `2026-12-29 09:08 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/tang-taizong.jpg`, `public/images/figures/princess-wencheng.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 serene Tang palace pavilion courtyard at Chang'an, 641 CE: Emperor Taizong entrusts Princess Wencheng with the marriage alliance to Tibet. Reference images: image 1 is heroic Emperor Taizong (full black beard, black futou cap, golden-yellow yuanlingpao robe); image 2 is graceful young Tang noblewoman Princess Wencheng (high-piled Tang hair with delicate gold floral ornaments, turquoise-coral-cream ruqun dress and flowing pibo silk shawl). Composition staging: LEFT side (x=12-34%, head strictly in middle band y=24-48%) stands Emperor Taizong conferring the mission solemnly. RIGHT side (x=66-88%, head strictly in middle band y=24-48%) stands graceful Princess Wencheng bowing respectfully with poised dignity. Rear midground shows smaller varied unnamed Tang palace women (different hairstyles, faces, and muted pastel robes — none copying Wencheng). Shadowed pavilion eaves and pale morning sky across top strip (y=0-16%), upper corners clear, quiet lower-left/lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `princess-wencheng-tibet/panel-03.jpg` — 長安出發 / Leaving Chang’an
- **Slug / Filename:** `princess-wencheng-tibet` / `public/images/comics/princess-wencheng-tibet/panel-03.jpg`
- **Date (HKT):** `2026-12-29 09:08 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`; 2nd attempt `w1_wencheng_03_v2` to separate Princess Wencheng cleanly inside a harnessed royal carriage) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/princess-wencheng.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 wide westbound road outside the monumental western city gate of Chang'an, 641 CE: Princess Wencheng departs for Tibet. Reference image: image 1 is graceful young Princess Wencheng (high-piled Tang hair with floral gold ornaments, turquoise-coral-cream Tang ruqun dress layered with a warm travelling cloak). Composition staging: LEFT / CENTRE (x=12-40%, head strictly in middle band y=24-48%) sits Princess Wencheng gracefully inside the open window-curtain of an ornate Tang royal covered wooden carriage pulled by a harness team well ahead (OR riding a completely separate unharnessed horse with NO carriage shafts attached to her horse!), accompanied by varied Tang cavalry with completely BLANK silk banners and wooden supply carts piled with unmarked chests (diverse faces, none copying Wencheng). RIGHT background (x=58-96%) recedes the towering western city gate of Chang'an in soft morning mist (completely BLANK gate plaque, ZERO characters or signs!). Wide open road sky across top strip (y=0-16%) and upper-right sky (x=66-98%, y=0-28%), upper-left clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on banners or gate plaques, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `princess-wencheng-tibet/panel-04.jpg` — 高原行程 / The plateau road
- **Slug / Filename:** `princess-wencheng-tibet` / `public/images/comics/princess-wencheng-tibet/panel-04.jpg`
- **Date (HKT):** `2026-12-29 09:08 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/princess-wencheng.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dramatic Qinghai-Tibet highland valley road framed by towering sunlit snow-capped peaks, 641 CE: the mixed Tang-Tibetan royal escort journeys across the plateau. Reference image: image 1 is graceful young Princess Wencheng (high-piled Tang hair with gold floral pins, turquoise-coral-cream Tang dress layered beneath a warm travelling cloak). Composition staging: CENTRE (x=34-62%, head strictly in middle band y=24-48%) rides Princess Wencheng steadily on horseback along the winding highland track. LEFT side (x=6-32%) and RIGHT side (x=66-94%) show the escort clearly divided into TWO distinct groups: Tang guards and attendants in Tang caps and lamellar armour, and Tibetan (Tubo) horsemen in highland robes, sheepskin cloaks, and red headwraps (varied faces, none copying Wencheng), alongside sturdy pack yaks and horses carrying unmarked wooden chests. Crisp open plateau sky and distant snow peaks across top strip (y=0-16%), upper-right clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO symbols on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `princess-wencheng-tibet/panel-05.jpg` — 入藏會盟親 / Arrival and later exchange
- **Slug / Filename:** `princess-wencheng-tibet` / `public/images/comics/princess-wencheng-tibet/panel-05.jpg`
- **Date (HKT):** `2026-12-29 09:08 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/princess-wencheng.jpg`, `public/images/figures/songtsen-gampo.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dignified sunlit outdoor royal reception in a Lhasa-valley royal tent pavilion framed by distant snow-capped peaks, 641 CE: Princess Wencheng arrives and greets Tibetan king Songtsen Gampo. Reference images: image 1 is graceful young Princess Wencheng (high-piled Tang hair with gold floral pins, turquoise-coral-cream Tang ruqun dress and flowing pibo shawl); image 2 is Tubo king Songtsen Gampo (highland features, light moustache, tall red-silk turban, crimson-and-white royal highland robe). Composition staging: LEFT side (x=12-36%, head strictly in middle band y=24-48%) stands Princess Wencheng greeting warmly with graceful poised dignity. RIGHT side (x=64-88%, head strictly in middle band y=24-48%) stands Songtsen Gampo welcoming her calmly in his red-silk turban and crimson-white royal robe. Background shows varied unnamed Tibetan attendants and Tang retainers exchanging plain unmarked folded silk bolts and golden vessels beneath woven pavilion hangings. Wide open highland valley sky and distant snow peaks across top strip (y=0-16%), upper corners clear, quiet lower-left/lower-right margins. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 14: `an-lushan-rebellion` — 安史之亂：漁陽鼙鼓與睢陽保衛戰（755–757 年）

### `an-lushan-rebellion/panel-01.jpg` — 三鎮精兵 / Three commands
- **Slug / Filename:** `an-lushan-rebellion` / `public/images/comics/an-lushan-rebellion/panel-01.jpg`
- **Date (HKT):** `2026-12-29 09:08 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/an-lushan.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sweeping northern frontier military parade ground at Fanyang, c. 751-755 CE: frontier governor An Lushan commands a massive border army. Reference image: image 1 is heavy-set frontier governor An Lushan (broad round face, thick dark beard, gilded lamellar armour, heavy fur collar). Composition staging: LEFT side (x=12-38%, head strictly in middle band y=24-48%) stands imposing An Lushan on a timber review platform surveying his forces. RIGHT side (x=46-96%) shows dense disciplined ranks of heavily armed northern frontier cavalry, large wooden war drums, and spearmen gathered beneath completely BLANK banners (varied faces and helmets, none copying An Lushan). Wide open pale northern sky across top strip (y=0-16%), upper-right clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO symbols on banners or drums, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `an-lushan-rebellion/panel-02.jpg` — 范陽起兵 / Rising at Fanyang
- **Slug / Filename:** `an-lushan-rebellion` / `public/images/comics/an-lushan-rebellion/panel-02.jpg`
- **Date (HKT):** `2026-12-29 09:08 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/an-lushan.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dramatic dust-swept southward rebel march from Fanyang, 755 CE: An Lushan raises the rebellion and marches south. Reference image: image 1 is heavy-set frontier governor An Lushan (broad round face, thick dark beard, gilded lamellar armour, heavy fur collar). Composition staging: LEFT / CENTRE (x=12-44%, head strictly in middle band y=24-48%) rides An Lushan powerfully on a dark warhorse raising his sword forward to lead the march. RIGHT side (x=52-96%) surges a long column of rebel frontier cavalry and infantry marching southward past large war drums and completely BLANK dark-ochre banners (frontier attire distinct from loyal Tang troops; varied faces). Turbulent overcast parchment sky across top strip (y=0-16%) and upper-right (x=66-98%, y=0-28%), upper-left clear, quiet lower-left margin. Classroom-safe (no gore). STRICTLY NO text, NO Chinese characters, NO English letters, NO symbols on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `an-lushan-rebellion/panel-03.jpg` — 玄宗奔蜀 / Xuanzong flees to Shu
- **Slug / Filename:** `an-lushan-rebellion` / `public/images/comics/an-lushan-rebellion/panel-03.jpg`
- **Date (HKT):** `2026-12-29 09:08 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/tang-xuanzong.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sombre misty mountain road southwest toward Shu, 756 CE (classroom-safe: NO massacre, NO blood, NO gore!): aging Emperor Xuanzong flees Chang'an. Reference image: image 1 is aging Emperor Xuanzong of Tang (silver-white beard, black imperial futou cap, golden-amber and crimson imperial robes worn beneath a dusty travel cloak). Composition staging: LEFT / CENTRE (x=12-42%, head strictly in middle band y=24-48%) rides deeply weary sorrowful Xuanzong slowly on horseback along the steep rocky mountain trail surrounded by a small tired Tang imperial escort (varied anxious faces and ages, none copying Xuanzong). RIGHT background distance (x=56-96%) shows distant dark smoke plumes rising across the far abandoned lowland capital road beneath heavy clouds. Overcast mountain sky across top strip (y=0-16%), upper-right clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `an-lushan-rebellion/panel-04.jpg` — 睢陽苦守 / Holding Suiyang
- **Slug / Filename:** `an-lushan-rebellion` / `public/images/comics/an-lushan-rebellion/panel-04.jpg`
- **Date (HKT):** `2026-12-29 09:12 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`; 2nd attempt `w1_anlushan_04_v2` for clean unstained steel blade) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/zhang-xun.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 smoke-shrouded dusk battlements of the walled city of Suiyang, 757 CE (strictly classroom-safe: NO blood anywhere, clean unstained steel blades, NO gore, NO graphic starvation, NO corpses!): Zhang Xun holds the walls as supplies run out. Reference image: image 1 is gaunt resolute defender Zhang Xun (lean weathered smoke-smudged face, scruffy dark beard, scarred worn Tang armour). Composition staging: LEFT / CENTRE (x=12-42%, head strictly in middle band y=24-48%) stands defiant Zhang Xun gripping his clean unstained notched steel sword atop the chipped brick battlements beside a few weary thin unnamed Tang defenders holding spears (including one distinct unnamed co-commander Xu Yuan with a rounder calm face and shorter neat beard, clearly NOT Zhang Xun), near an empty overturned wooden grain bucket showing exhausted supplies. All faces remain clearly lit and readable. RIGHT below the wall (x=56-96%) stretch sprawling distant rebel siege camps with blank dark banners and drifting dusk smoke plumes. Smoky dusk sky across top strip (y=0-16%) and upper-right (x=66-98%, y=0-28%), upper-left clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO symbols on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `an-lushan-rebellion/panel-05.jpg` — 郭子儀反攻 / Guo Ziyi counterattacks
- **Slug / Filename:** `an-lushan-rebellion` / `public/images/comics/an-lushan-rebellion/panel-05.jpg`
- **Date (HKT):** `2026-12-29 09:08 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/guo-ziyi.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 triumphant dawn Tang counterattack advancing toward a recovered walled capital gate, 757 CE: veteran general Guo Ziyi leads loyalist Tang forces and Uyghur allies. Reference image: image 1 is veteran general Guo Ziyi (dignified authoritative face, silver-grey beard, bright polished mingguang breastplate armour, sweeping navy-and-red cloak — unmistakably distinct from Zhang Xun!). Composition staging: LEFT / CENTRE (x=12-42%, head strictly in middle band y=24-48%) rides Guo Ziyi boldly forward on horseback leading disciplined loyal Tang infantry and a visually distinct allied contingent of unnamed Uyghur (Huihe) steppe horsemen wearing fur-trimmed caps and steppe lamellar coats (varied faces, blank banners). RIGHT side (x=60-96%) rises a monumental recovered Tang capital gate opening in warm dawn light with completely BLANK gate plaques (ZERO characters!). Wide dawn sky across top strip (y=0-16%), upper-right clear, quiet lower-left margin. Classroom-safe (no gore). STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on plaques or banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

---

## Strip 15: `xuanzang-journey-west` — 玄奘西行天竺取經（約629年出發，645年返回長安）

### `xuanzang-journey-west/panel-01.jpg` — 譯本不一 / Translations disagree
- **Slug / Filename:** `xuanzang-journey-west` / `public/images/comics/xuanzang-journey-west/panel-01.jpg`
- **Date (HKT):** `2026-12-29 09:12 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/xuanzang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 quiet candlelit Tang dynasty monastery library hall in Chang'an, c. 628 CE: monk Xuanzang compares scriptures and resolves to travel west. Reference image: image 1 is Tang Buddhist monk Xuanzang (calm resolute shaved-head face, saffron-rust kasaya outer robe draped over grey monastic inner robe). Composition staging: LEFT / CENTRE (x=12-48%, head strictly in middle band y=24-48%) sits Xuanzang at a low wooden study desk comparing several unrolled completely BLANK pale paper sutra scrolls side by side (ZERO readable characters, lines, or titles!). Behind him two varied unnamed monks in plain grey robes read quietly (distinct ages and faces, none copying Xuanzang). RIGHT side (x=66-92%) rests a closed wooden travel sutra-pack backpack frame beside straw sandals and a walking staff leaning against the wall, ready for departure. Shadowed monastery timber rafters across top strip (y=0-16%), upper-right clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on scrolls, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `xuanzang-journey-west/panel-02.jpg` — 出關西行 / Leaving Chang’an
- **Slug / Filename:** `xuanzang-journey-west` / `public/images/comics/xuanzang-journey-west/panel-02.jpg`
- **Date (HKT):** `2026-12-29 09:12 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/xuanzang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 weathered rammed-earth frontier gatehouse (Jade Gate) opening onto the vast western desert, c. 629 CE: Xuanzang departs China westward. Reference image: image 1 is Tang monk Xuanzang (calm resolute shaved-head face, saffron-rust travel kasaya over grey robe, carrying his tall wooden sutra backpack frame strapped on his back and gripping a wooden walking staff). Composition staging: LEFT / CENTRE (x=12-42%, head strictly in middle band y=24-48%) strides Xuanzang steadily westward past the weathered earthen gatehouse arch (completely BLANK gate plaque, ZERO characters or signs!) with varied small frontier guards or a desert guide looking on (distinct faces, none copying Xuanzang). RIGHT side (x=54-96%) opens across vast sweeping ochre desert dunes leading toward distant jagged misty mountains. Wide open pale sky across top strip (y=0-16%) and upper-right sky (x=66-98%, y=0-28%), upper-left clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on gate plaque, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `xuanzang-journey-west/panel-03.jpg` — 雪山與綠洲 / Mountains and oases
- **Slug / Filename:** `xuanzang-journey-west` / `public/images/comics/xuanzang-journey-west/panel-03.jpg`
- **Date (HKT):** `2026-12-29 09:12 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/xuanzang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sunlit Silk Road oasis monastery courtyard lined with tall golden-green poplar trees and towering white snow-capped peaks on the horizon: oasis hosts supply Xuanzang for the onward journey. Reference image: image 1 is Tang monk Xuanzang (calm shaved-head face, saffron-rust kasaya over grey robe). Composition staging: LEFT side (x=12-38%, head strictly in middle band y=24-48%) bows Xuanzang gratefully while an unnamed local Central Asian oasis monastery host/monk (distinct Central Asian face, cap/hood, warm maroon-brown robes — clearly NOT Xuanzang) hands him a completely BLANK folded paper letter scroll (ZERO writing!) and the reins of a sturdy saddled travel horse loaded with plain unmarked supply bags. RIGHT background (x=56-96%) rises dramatic towering snow-capped mountain passes above mud-brick oasis walls and tall poplar trees. Wide crisp plateau sky across top strip (y=0-16%), upper-right clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on letter, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `xuanzang-journey-west/panel-04.jpg` — 那爛陀求學 / Study at Nalanda
- **Slug / Filename:** `xuanzang-journey-west` / `public/images/comics/xuanzang-journey-west/panel-04.jpg`
- **Date (HKT):** `2026-12-29 09:12 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/xuanzang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 warm golden sunlit red-brick pillared courtyard of Nalanda Monastery in ancient India: Xuanzang studies under Indian masters. Reference image: image 1 is slightly older travel-seasoned Tang monk Xuanzang (same calm shaved-head face, saffron-rust kasaya over grey robe). Composition staging: LEFT / CENTRE (x=12-40%, head strictly in middle band y=24-48%) sits Xuanzang attentively listening and holding plain completely BLANK narrow horizontal palm-leaf manuscript strips (ZERO readable script or letters!). RIGHT side (x=54-94%, heads strictly in middle band y=26-54%) sit an elderly revered unnamed Indian master monk and varied unnamed Indian scholars on low stone plinths wearing draped saffron-ochre Indian monastic robes (distinct South Asian faces and drapery — none resembling Xuanzang) gesturing calmly in scholarly teaching before red-brick Nalanda arches and carved stupa silhouettes. Warm sunlit sky and monastery roofline across top strip (y=0-16%), upper corners clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO Sanskrit or English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### `xuanzang-journey-west/panel-05.jpg` — 歸長安譯經 / Return and translation
- **Slug / Filename:** `xuanzang-journey-west` / `public/images/comics/xuanzang-journey-west/panel-05.jpg`
- **Date (HKT):** `2026-12-29 09:12 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/xuanzang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 bright orderly Tang dynasty translation hall inside a Chang'an monastery, 645-646 CE: Xuanzang returns with scriptures and leads translation work. Reference image: image 1 is calm dignified Tang monk Xuanzang (shaved head, saffron-rust kasaya over grey robe). Composition staging: LEFT / CENTRE (x=12-42%, head strictly in middle band y=24-48%) sits Xuanzang at the chief translator's timber table beside neat stacked tied bundles of completely plain unmarked palm-leaf manuscripts, calmly dictating and directing the hall. RIGHT side (x=54-94%) sits a circle of varied unnamed Tang translator-monks and scribes (different ages, faces, grey monastic robes and Tang scholar caps — none copying Xuanzang) writing thoughtfully on completely BLANK pale paper sheets beside open wooden sutra chests. Strictly ZERO readable text, calligraphy, or book titles on any sheet! Shadowed monastery rafters across top strip (y=0-16%), upper-right clear, quiet lower-left margin. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```
