# Comic Panel Prompts Log — `qin-unification-standards`

- **Spec:** [`qin-unification-standards.md`](./qin-unification-standards.md)
- **Date (HKT):** `2026-12-28` (`23:16 HKT`, UTC+8)
- **Output Path:** `public/images/comics/qin-0N-….jpg` (`1152×864` px, 4:3 baseline RGB JPEG, quality `90`)
- **Generator / Model:** Antigravity `generate_image` (`AspectRatio: "4:3"`, image-conditioned with canonical portraits via `ImagePaths` where named figures appear)
- **Post-Processing:** Python Pillow `13.0.0` — `ImageOps.fit(img.convert("RGB"), (1152, 864), method=Image.Resampling.LANCZOS, centering=(0.5, 0.50))`, saved as baseline JPEG (`quality=90, optimize=True, progressive=False`).

---

### Panel 1: `public/images/comics/qin-01-chaotic-six-states.jpg` — 六國舊市・標準不一 / Uneven Standards after Conquest
- **Filename:** `qin-01-chaotic-six-states.jpg`
- **Date (HKT):** `2026-12-28 23:16 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 lively market scene in 221 BCE just after Qin conquered the six states: five merchants arguing over incompatible coins and measures. No named emperors or ministers appear. Composition staging: across the lower half stretches a wooden market table covered with mismatched ancient metal coins (blank spade-shaped coins, knife-shaped coins, small cowrie shells — completely unmarked, zero legends or writing), mismatched wooden measuring scoops, and unequal wooden rulers (zero markings or numbers). Behind the table stand FIVE unmistakably different arguing merchants of varied ages, heights, facial hair, caps, and muted robe colours (e.g. stout older bearded man left, thin middle-aged man with cloth cap, young clean-shaven peddler, tall furrowed scholar-trader, and on the RIGHT side a frustrated merchant around x=72-88%, head strictly at y=24-44%, pointing sharply downward at the coins and uneven wooden scoop). Leave the entire upper-left sky above the low market roofs (x=0-55%, y=0-22%) as open pale overcast parchment sky, and leave the lower-right front table area below the right merchant's chest (x=62-97%, y=56-85%) relatively calm and dark so an overlay fits cleanly without touching his face. No shop signs with characters. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### Panel 2: `public/images/comics/qin-02-xianyang-decree.jpg` — 咸陽議制・法度歸一 / Decree in Xianyang
- **Filename:** `qin-02-xianyang-decree.jpg`
- **Date (HKT):** `2026-12-28 23:16 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/qin-shi-huang.jpg`, `public/images/figures/li-si.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 regal interior scene inside Xianyang Palace hall, 221 BCE: settling unified imperial standards. Reference images: image 1 is First Emperor Qin Shi Huang (age 38, broad face, heavy brows, sculpted black beard, tall black-and-gold mianguan crown with jade-bead strands, black-and-crimson imperial dragon robes, holding a plain blank bamboo slip); image 2 is Li Si, Commandant of Justice (50s-60s, lean lined face, narrow eyes, long neat flowing white beard, tall black Qin official cap, slate-blue and charcoal robes, holding a plain blank rolled bamboo scroll). Composition staging: LEFT side (x=14-34%, head strictly at y=22-44%) stands Qin Shi Huang gesturing firmly at a low document table in the lower centre holding blank bamboo slips and a plain rolled scroll. RIGHT side (x=64-78%, head strictly at y=22-44% — well left of the x=83% right edge so the upper-right margin stays open) stands Li Si bowing attentively holding his blank scroll. Towering palace timber pillars and glowing bronze braziers frame the far sides. Leave the ENTIRE top band (x=0-100%, y=0-16%) as quiet dark shadowed timber rafters, keep the far upper-right (x=82-98%, y=5-28%) and mid-centre (x=42-58%, y=16-38%) uncluttered, and keep both men's faces high in y=22-44% completely clear of the lower half (y=55-85%). STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### Panel 3: `public/images/comics/qin-03-unified-script.jpg` — 書同文字・小篆為準 / One Script in Small Seal
- **Filename:** `qin-03-unified-script.jpg`
- **Date (HKT):** `2026-12-28 23:16 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/li-si.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 calm, focused interior scene inside a sunlit Qin chancery workshop, 221 BCE: unifying writing into Small Seal script. Reference image: image 1 is Li Si (50s-60s, lean lined face, narrow eyes, long neat flowing white beard, tall black Qin official cap, slate-blue and charcoal official robes). Composition staging: LEFT side (x=10-30%, head strictly at y=22-44%) stands Li Si in full dignified profile-three-quarter view, one hand raised calmly in instruction, other hand holding a blank bamboo slip. CENTRE-RIGHT (x=52-92%, heads lower at y=36-56%) sit four varied Qin scribes of different ages, builds, beards, caps, and muted ochre/grey robes along a long low wooden desk, holding brushes over uniform equal-length blank bamboo slips (slips appear plain blank wood with ZERO legible characters or calligraphy). Soft afternoon sunlight enters through tall lattice windows on the far right wall. Leave the upper-centre and upper-right wall (x=34-88%, y=0-18%) completely quiet and open, and leave uncluttered mid-left wall breathing room (x=32-52%, y=22-52%) to the right of Li Si's face. STRICTLY NO text, NO Chinese characters, NO English letters, NO calligraphy on slips or walls, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### Panel 4: `public/images/comics/qin-04-coins-and-measures.jpg` — 權量與半兩錢 / Weights, Measures and Banliang
- **Filename:** `qin-04-coins-and-measures.jpg`
- **Date (HKT):** `2026-12-28 23:16 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/li-si.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 warm atmospheric scene inside a Qin imperial bronze foundry and inspection hall, 221 BCE: standardized weights, measures, and round Banliang coins. Reference image: image 1 is Li Si (50s-60s, lean lined face, narrow eyes, long neat flowing white beard, tall black Qin official cap, slate-blue and charcoal official robes). Composition staging: LEFT / CENTRE-LEFT (x=8-44%) shows two or three varied foundry workers (different ages, builds, faces, caps — none resembling Li Si) operating a bronze balance scale with standardised dome-shaped bronze weights and pouring warm molten bronze near a glowing distant furnace. Across the lower table lie neat stacks of completely unmarked round copper coins with square centre holes (smooth metal surface ONLY, ZERO coin legends or writing), and square plain bronze measuring boxes. CENTRE-RIGHT (x=64-86%, head strictly at y=22-44%) stands Li Si holding a plain blank bamboo slip, gazing down approvingly at the coins and measures. Leave the ENTIRE top strip (x=4-96%, y=0-16%) as open dark shadowed foundry wall and rafters well above all heads, plus open dark background space in mid-centre (x=46-62%, y=16-36%) and lower-centre (x=46-84%, y=52-72%) clear of Li Si's face. STRICTLY NO text, NO Chinese characters, NO English letters, NO coin legends, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### Panel 5: `public/images/comics/qin-05-imperial-highway.jpg` — 車同軌・馳道通衢 / One Gauge on the Imperial Road
- **Filename:** `qin-05-imperial-highway.jpg`
- **Date (HKT):** `2026-12-28 23:16 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sweeping cinematic landscape at warm amber sunset, 221 BCE: the newly unified Qin imperial highway (chidao) leading straight toward a monumental stone-and-timber Qin pass gate in the distance. Emphasize the dramatic converging parallel wheel ruts carved neatly into the packed-earth road, shared identically by three or four wooden ox-carts and horse-chariots rolling smoothly forward along the exact same uniform axle gauge. Distant small carters look varied in silhouette and dress (no close-up portraits). Tall plain blank crimson-black banner flutters from the pass gate tower and a plain stone roadside marker stands at the shoulder — completely blank of writing, seals, or emblems. Pine-clad ridges border the right side and lower distance. Leave the entire upper-left sky (x=0-65%, y=0-24%) completely open warm sunset clouds and parchment ink-wash sky, free of carts, tall banner poles, or mountains. STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```
