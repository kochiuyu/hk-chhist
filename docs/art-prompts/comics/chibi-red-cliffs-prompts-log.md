# Comic Panel Prompts Log — `chibi-red-cliffs`

- **Spec:** [`chibi-red-cliffs.md`](./chibi-red-cliffs.md)
- **Date (HKT):** `2026-12-28` (`23:21–23:25 HKT`, UTC+8)
- **Output Path:** `public/images/comics/chibi/chibi-0N-….jpg` (`1152×864` px, 4:3 baseline RGB JPEG, quality `90`)
- **Generator / Model:** Antigravity `generate_image` (`AspectRatio: "4:3"`, image-conditioned with canonical portraits via `ImagePaths` where named figures appear)
- **Post-Processing:** Python Pillow `13.0.0` — `ImageOps.fit(img.convert("RGB"), (1152, 864), method=Image.Resampling.LANCZOS, centering=(0.5, 0.50))`, saved as baseline JPEG (`quality=90, optimize=True, progressive=False`).

---

### Panel 1: `public/images/comics/chibi/chibi-01-chained-fleet.jpg` — 曹軍連船 / Chained Northern Fleet
- **Filename:** `chibi/chibi-01-chained-fleet.jpg`
- **Date (HKT):** `2026-12-28 23:21 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/cao-cao.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sweeping winter naval vista on the Yangtze River, 208 CE: Cao Cao's chained northern fleet approaching Red Cliffs. Reference image: image 1 is Cao Cao (early 50s — slightly more weathered/mature version of the exact same face, piercing narrow eyes, sculpted dark beard with very subtle silver touch, high knot with bronze clasp, charcoal-crimson chancellor robes over dark lamellar armour, deep crimson cloak). Composition staging: LEFT-CENTRE (x=16-44%, head strictly at y=22-44%) stands Cao Cao confidently on the wooden prow of the lead warship, hand on railing or sword hilt, gazing across the water; behind him on deck stand smaller northern sailors and guards unused to boats (varied faces, none matching Cao Cao). CENTRE-RIGHT (lower half) stretches dozens of massive northern wooden warships lashed tightly bow-to-stern with heavy iron chains on chopping slate-blue Yangtze waters, towering steep dark Red Cliffs mist-wrapped in the far distance, blank unmarked banners fluttering. Leave the ENTIRE top-right sky (x=45-98%, y=0-18%) AND upper-centre river/sky gap (x=48-86%, y=22-46%) completely open and quiet clear of Cao Cao's face and tall masts. STRICTLY NO text, NO Chinese characters, NO English letters, NO symbols on sails or banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### Panel 2: `public/images/comics/chibi/chibi-02-huanggai-plan.jpg` — 黃蓋獻策 / Huang Gai's Plan
- **Filename:** `chibi/chibi-02-huanggai-plan.jpg`
- **Date (HKT):** `2026-12-28 23:25 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`; 2nd attempt `comic_chibi_02_v2` for wider centre clearance) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/zhou-yu.jpg`, `public/images/figures/huang-gai.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 tense war-council scene inside Eastern Wu's southern riverside command tent at night, 208 CE: Huang Gai proposes the fire-ship ruse to Zhou Yu. Reference images: image 1 is handsome young commander Zhou Yu (early 30s, refined noble features, light neat moustache, high topknot with silver-bronze clasp, crisp off-white and crimson Wu silk cloak over silver-bronze armour); image 2 is rugged veteran general Huang Gai (60s, broad weathered jaw, scar across left brow, thick full white beard and windswept white hair tied back, heavy dark iron armour, weathered ochre-crimson campaign cloak). Composition staging — WIDE SEPARATION: FAR-LEFT (x=8-25%, head strictly inside x=12-24%, y=20-40%, leaving everything right of x=28% completely open!) stands Zhou Yu leaning slightly forward over a wide low map table bearing an unrolled Yangtze River map (drawn ONLY with simple ink river shorelines and tiny boat silhouettes — zero text or labels). FAR-RIGHT (x=68-88%, head strictly inside x=70-86%, y=20-40%) stands white-bearded Huang Gai leaning forward pointing decisively at the river bend on the map. The ENTIRE wide central zone between the two men (x=28-68%, y=0-55%) shows only the open rear tent doorway framing distant dark night Yangtze waters, tiny warm orange campfire points, and shadowy tent ceiling — zero heads or faces in that wide gap! STRICTLY NO text, NO Chinese characters, NO English letters, NO map labels, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### Panel 3: `public/images/comics/chibi/chibi-03-fire-ships-advance.jpg` — 乘風進襲 / Advancing on the Southeast Wind
- **Filename:** `chibi/chibi-03-fire-ships-advance.jpg`
- **Date (HKT):** `2026-12-28 23:21 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/huang-gai.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 thrilling moonlit naval charge on the Yangtze River, 208 CE: riding the southeast wind toward Cao Cao's fleet. Reference image: image 1 is veteran Eastern Wu general Huang Gai (60s, broad weathered jaw, scar across left brow, thick full white beard and windswept white hair tied back, heavy dark iron armour, weathered ochre-crimson campaign cloak). Composition staging: LEFT / CENTRE-LEFT (x=16-44%, head strictly at y=24-46%) stands Huang Gai fiercely on the prow of the lead vanguard ship, billowing cloak in the wind, holding a blazing pitch torch raised high in one hand; varied Wu sailors crouched behind him bracing oars and lines (none resembling Huang Gai). CENTRE-RIGHT (lower 65%) shows ten wooden vanguard fire ships racing swiftly diagonally across choppy dark water under billowing completely blank unmarked square sails, decks piled high with dry reed bundles and oil jars, EACH fire ship visibly TOWING a small wooden escape skiff behind its stern by a taut rope! Leave the top-left night sky/sail shadow (x=0-48%, y=0-18%) AND upper-centre night sky (x=48-84%, y=5-26%) completely open and quiet clear of Huang Gai's face and torch head. STRICTLY NO text, NO Chinese characters, NO English letters, NO sail emblems, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### Panel 4: `public/images/comics/chibi/chibi-04-blazing-yangtze.jpg` — 火燒連船 / The Fleet Ablaze
- **Filename:** `chibi/chibi-04-blazing-yangtze.jpg`
- **Date (HKT):** `2026-12-28 23:22 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 titanic night fire-battle panorama on the Yangtze River, 208 CE: blazing fire ships slam into Cao Cao's iron-chained fleet and ignite the northern shore camps. No named close-up portraits dominate. Composition staging: LOWER-LEFT FOREGROUND (x=8-34%, sailors' heads strictly LOW at y=68-82% — WELL BELOW the empty mid-left smoke/water zone x=2-36%, y=36-64%!) shows three or four varied Eastern Wu sailors in dark tunics urgently rowing a small wooden escape skiff away from the inferno, looking back over their shoulders (distinct varied faces). CENTRE-RIGHT (entire mid/right side) erupts in colossal roaring amber-crimson flames, flying embers, and dense black ink-wash smoke as reed-packed fire ships crash into tightly iron-chained northern warships, flames leaping deck-to-deck and roaring up into the wooden northern river-bank palisades and tents. Leave the top-left smoke-lit sky (x=0-50%, y=0-18%) AND mid-left dark smoky water area (x=2-36%, y=36-64%) open and uncluttered directly above the rowing sailors' heads. STRICTLY NO text, NO Chinese characters, NO English letters, NO sail marks, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### Panel 5: `public/images/comics/chibi/chibi-05-northern-retreat.jpg` — 曹軍北撤 / Northern Retreat
- **Filename:** `chibi/chibi-05-northern-retreat.jpg`
- **Date (HKT):** `2026-12-28 23:22 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/cao-cao.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 sombre pale-dawn aftermath scene along a muddy northern road overlooking the Yangtze River, 208 CE: Cao Cao retreats north after Red Cliffs. Reference image: image 1 is Cao Cao (early 50s — weathered, exhausted, smoke-stained face with slight soot streaks, exact same angular features, piercing weary eyes, sculpted dark beard with subtle grey touch, slightly dishevelled high hair knot with bronze clasp, charcoal-crimson armour and torn smoke-darkened crimson cloak). Composition staging: LEFT side (x=10-30%, head strictly at y=24-44% — strictly LEFT of x=33%!) rides weary Cao Cao hunched slightly on horseback leading a bedraggled column of tired, soot-stained varied northern troops retreating along the muddy road (none matching Cao Cao). RIGHT side and distant background (lower half) shows the cold dawn Yangtze River littered with blackened smouldering warship wrecks drifting in mist, and intact pale banners of the Sun-Liu allied camps standing quietly across the southern shore. Leave the ENTIRE top-centre/right dawn sky (x=40-86%, y=0-18%) AND centre mist/sky (x=32-74%, y=22-46%) completely open and quiet clear of Cao Cao's face and banners. STRICTLY NO text, NO Chinese characters, NO English letters, NO symbols on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```
