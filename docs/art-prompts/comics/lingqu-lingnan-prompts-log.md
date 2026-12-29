# Comic Panel Prompts Log — `lingqu-lingnan`

- **Spec:** [`lingqu-lingnan.md`](./lingqu-lingnan.md)
- **Date (HKT):** `2026-12-28` (`23:17 HKT`, UTC+8)
- **Output Path:** `public/images/comics/lingqu-0N-….jpg` (`1152×864` px, 4:3 baseline RGB JPEG, quality `90`)
- **Generator / Model:** Antigravity `generate_image` (`AspectRatio: "4:3"`, image-conditioned with canonical portraits via `ImagePaths`)
- **Post-Processing:** Python Pillow `13.0.0` — `ImageOps.fit(img.convert("RGB"), (1152, 864), method=Image.Resampling.LANCZOS, centering=(0.5, 0.50))`, saved as baseline JPEG (`quality=90, optimize=True, progressive=False`).

---

### Panel 1: `public/images/comics/lingqu-01-imperial-order.jpg` — 奉詔鑿渠 / An Order to Cut the Canal
- **Filename:** `lingqu-01-imperial-order.jpg`
- **Date (HKT):** `2026-12-28 23:17 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/qin-shi-huang.jpg`, `public/images/figures/shi-lu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 regal interior scene inside Xianyang Palace hall, 214 BCE: ordering the Lingqu Canal. Reference images: image 1 is First Emperor Qin Shi Huang (age 45, same broad strong face, heavy brows, sculpted black beard with slight maturity, imperial mianguan crown with jade-bead strands, black-and-crimson dragon robes); image 2 is hydraulic engineer Shi Lu (40s-50s, sun-lined face, short dark beard, modest black Qin cap, muted teal-grey worn field robes, holding a blank bamboo scroll and coiled measuring cord). Composition staging: LEFT side (x=14-34%, head strictly at y=20-38%, well BELOW top narration and ABOVE mid-left lower edge y=40%) stands Qin Shi Huang leaning over a low table, finger pointing firmly at an unrolled river map across the lower table (map shows ONLY vague ink rivers and mountain ridges, zero text or labels). RIGHT side (x=76-92%, head strictly at y=20-38% — well right of x=74% so upper-centre-right stays open) stands Shi Lu holding his blank bamboo scroll and measuring cord, receiving the order. Rear-centre holds three smaller varied palace attendants (different ages and faces, none resembling either lead). Leave the ENTIRE top-centre hall rafters (x=16-62%, y=0-18%), upper-right-of-centre wall (x=56-75%, y=2-26%), and mid-left margin (x=2-16%, y=40-58%) quiet and unobstructed. STRICTLY NO text, NO Chinese characters, NO English letters, NO map labels, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### Panel 2: `public/images/comics/lingqu-02-building-weir.jpg` — 分水建渠 / Dividing the River
- **Filename:** `lingqu-02-building-weir.jpg`
- **Date (HKT):** `2026-12-28 23:17 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/shi-lu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sweeping engineering scene in Xing'an, 214 BCE: constructing the V-shaped ploughshare stone weir (Huazui) dividing the Xiang River. Reference image: image 1 is Shi Lu (40s-50s, sun-lined face, short dark beard, modest black Qin official cap, muted teal-grey field robes, holding straight bamboo surveying pole with tied plumb-cord). Composition staging: LEFT side (x=10-30%, head strictly at y=22-42%) stands Shi Lu firmly on the stone river embankment holding his bamboo surveying pole upright, directing the works. CENTRE-RIGHT (x=42-96%, lower 65%) shows flowing river water split by a bold V-shaped stone masonry ploughshare weir under construction, with many varied Qin labourers and stonemasons hauling stones, hammering timbers, and wading (distinct varied ages, straw/cloth caps, faces — none matching Shi Lu). Dramatic misty green-slate karst limestone peaks rise in the background distance. Leave the entire top-right sky and distant misty peaks (x=36-98%, y=0-20%) and upper-centre air (x=34-58%, y=15-44%) completely open and uncluttered. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### Panel 3: `public/images/comics/lingqu-03-grain-barges.jpg` — 漕糧南運 / Grain Moving South
- **Filename:** `lingqu-03-grain-barges.jpg`
- **Date (HKT):** `2026-12-28 23:17 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/shi-lu.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 scenic riverside vista along the completed Lingqu Canal, 214 BCE: supply grain barges moving smoothly south. Reference image: image 1 is Shi Lu (40s-50s, sun-lined face, short dark beard, modest black Qin cap, muted teal-grey field robes, holding a blank bamboo scroll or resting surveying pole). Composition staging: FAR-LEFT (x=3-16%, head strictly high at y=16-32% on a raised stone canal wall overlooking the water, cleanly left of and above the mid-left bubble area x=9-34%, y=32-54%) stands Shi Lu watching the convoy pass below. CENTRE-RIGHT (x=34-96%, lower 65%) stretches the winding stone-lined canal filled with wooden grain barges heaped with burlap grain sacks moving toward the south, poled along by varied Qin boatmen (mix of straw hats and bare heads, varied faces — none matching Shi Lu). Karst limestone peaks and pale drifting mist frame the distant hills. Leave the entire top-right sky (x=38-98%, y=0-20%) and open pale canal mist around x=16-35%, y=34-54% completely uncluttered. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### Panel 4: `public/images/comics/lingqu-04-pacifying-lingnan.jpg` — 平定嶺南・設三郡 / Lingnan Pacified, Three Commanderies
- **Filename:** `lingqu-04-pacifying-lingnan.jpg`
- **Date (HKT):** `2026-12-28 23:17 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/ren-xiao.jpg`, `public/images/figures/zhao-tuo.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dramatic ridge overlook scene in Lingnan, 214 BCE: establishing the three southern commanderies. Reference images: image 1 is senior commandant Ren Xiao (50s-60s, broad heavy weathered face, thick grey-streaked beard, heavy bronze Qin helmet, dark iron lamellar armour, dark weathered cloak); image 2 is younger deputy magistrate Zhao Tuo (early 30s, sharp clean jaw, very light stubble, NO helmet, high topknot with BOLD crimson headband and fluttering ties, dark iron lamellar armour, deep crimson cape — still a Qin officer, NOT later royal dress). Composition staging: LEFT side (x=10-30%, head strictly at y=22-44%) stands Ren Xiao overlooking the misty valley. RIGHT side (x=70-88%, head strictly at y=22-44%) stands Zhao Tuo looking resolute across the hills. Background lower-centre distance holds smaller varied Qin soldiers and banner-bearers holding completely plain blank black-and-crimson banners overlooking a lush misty southern river valley and mountain ridges. Keep both men unmistakably different in age, beard, helmet vs headband, and cloak colour. Leave the ENTIRE top sky band (x=10-90%, y=0-18%) completely open warm mist and pale clouds, and leave uncluttered valley mist between the two leads (x=34-66%, y=18-42% and y=52-76%). STRICTLY NO text, NO Chinese characters, NO English letters, NO symbols on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### Panel 5: `public/images/comics/lingqu-05-hongkong-territory.jpg` — 香港入版圖 / Hong Kong Enters the Empire
- **Filename:** `lingqu-05-hongkong-territory.jpg`
- **Date (HKT):** `2026-12-28 23:17 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/zhao-tuo.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 warm atmospheric coastal vista along the ancient Hong Kong / Panyu harbour bay, 214 BCE: Yue fishers and northern settlers living together under Qin administration. Reference image: image 1 is Zhao Tuo (early 30s, sharp clean jaw, light stubble, high topknot with BOLD crimson headband and ties, dark iron Qin lamellar armour, deep crimson cape — Qin officer, NOT royal robes). Composition staging: CENTRE-LEFT (x=34-52%, head strictly at y=20-40%, cleanly RIGHT of the upper-left empty zone x=10-33%, y=8-34%!) stands Zhao Tuo calmly on a weathered coastal stone path, looking toward the bay; a completely plain blank black Qin banner stands on a pole slightly behind his shoulder. RIGHT side (x=56-96%, lower 60%) shows friendly interaction along the sandy bay between varied local Yue fishing families (wooden fishing boats offshore, woven baskets, net repair) and northern farming settlers (varied ages including elders and a child, every face unique and distinct from Zhao Tuo). Gentle southern coastal hills ring the harbour across the calm water. Leave the top-right sky (x=64-100%, y=0-20%) AND the upper-left sky/bay (x=8-33%, y=8-34%) completely open and quiet, free of faces or banner poles. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```
