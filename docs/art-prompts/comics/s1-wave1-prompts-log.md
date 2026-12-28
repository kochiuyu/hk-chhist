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

## Strip 7: `cailun-papermaking` — 蔡倫改進造紙術（約公元 105 年） *(partial: 1/5 completed before quota limit)*

### `cailun-papermaking/panel-01.jpg` — 簡帛不便 / Bamboo, wood, and silk
- **Slug / Filename:** `cailun-papermaking` / `public/images/comics/cailun-papermaking/panel-01.jpg`
- **Date (HKT):** `2026-12-29 01:59 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/cai-lun.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dim Eastern Han palace archive and clerical storehouse: showing heavy bamboo slips and costly silk before improved paper spread. Reference image: image 1 is meticulous clean-shaven court official Cai Lun (black gauze jinxian guan cap, plum-grey layered robes). Composition staging: LEFT side (x=6-34%) shows tall cumbersome stacks of completely BLANK tied bamboo and wooden slips (ZERO writing or strokes on any slip). CENTRE (x=36-64%, head strictly in middle band y=28-52%) stands an unnamed bearded Eastern Han clerk straining to lift a heavy tied bundle of blank bamboo slips (humble dark cap and brown robe, clearly NOT Cai Lun). RIGHT side (x=68-94%) shows a second varied unnamed clerk carefully unrolling a costly plain unmarked pale silk bolt on a wooden table. In the distant rear-left midground stands small Cai Lun (matching image 1: clean-shaven, black jinxian guan, plum-grey robes) observing thoughtfully. Leave top strip (y=0-16%) as quiet dark timber ceiling beams and workshop shadow, upper corners clear, and keep lower strip (y=78-100%) quiet. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on slips or silk, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```
