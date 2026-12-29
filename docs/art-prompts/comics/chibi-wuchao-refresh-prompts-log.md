# Chibi & Wuchao Style Refresh — Combined Verbatim Prompts Log

- **Specs:** [`docs/art-prompts/README.md`](../README.md), [`docs/art-prompts/portraits/s1-existing-14-portraits-spec.md`](../portraits/s1-existing-14-portraits-spec.md), [`docs/art-prompts/comics/chibi-red-cliffs.md`](./chibi-red-cliffs.md), [`docs/art-prompts/comics/wuchao-night-raid.md`](./wuchao-night-raid.md)
- **Branch:** `art/s1-refresh-chibi-wuchao` (branched from `origin/main` `067f0bf`)
- **Outputs:**
  - 5 canonical portraits: `public/images/figures/<id>.jpg` (`480×600` px, 4:5 baseline RGB JPEG, quality `90`)
  - 5 `chibi-red-cliffs` panels: `public/images/comics/chibi/chibi-01-chained-fleet.jpg` … `chibi/chibi-05-northern-retreat.jpg` (`1152×864` px, 4:3 baseline RGB JPEG, quality `90`)
  - 5 `wuchao-night-raid` panels: `public/images/comics/wuchao-01-guandu-standoff.jpg` … `wuchao-05-yuanshao-collapse.jpg` (`1152×864` px, 4:3 baseline RGB JPEG, quality `90`)
- **Generator / Model:** Antigravity `generate_image` (`AspectRatio: "3:4"` for portraits; `AspectRatio: "4:3"` image-conditioned via `ImagePaths` for comic panels)
- **Post-Processing:** Python Pillow `13.0.0` — `ImageOps.fit(img.convert("RGB"), size, method=Image.Resampling.LANCZOS, centering=(0.5, cy))`, saved as baseline JPEG (`quality=90, optimize=True, progressive=False`).
- **Provenance:** Packages the 5 unified HK manhua (`港漫`) portraits originally generated and QA-verified on `art/s1-refresh-14-portraits` (`2bcb415`) together with the 10 reference-matched `chibi-red-cliffs` and `wuchao-night-raid` panels originally generated and QA-verified on `art/s1-refresh-5-comics` (`42ac6bb`), rebased cleanly onto latest `origin/main` (`067f0bf`) without modifying `src/data/` or `main`.

---

## Part 1 — Canonical Portraits (5)

### 1. `public/images/figures/cao-cao.jpg` — 曹操 / Cao Cao
- **Filename:** `cao-cao.jpg`
- **Date (HKT):** `2026-12-28 21:01 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Shrewd late-Han commander Cao Cao (40s), lean intense angular face, narrow piercing calculating eyes, sculpted neat dark beard and moustache (not long flowing), black hair bound in a high knot with a small bronze clasp. Wearing dark charcoal-and-crimson Han chancellor robes layered over dark iron lamellar chest armour, with a deep crimson cloak draped over his shoulders, facing slightly right. Atmospheric misty river-bank and faint military camp dusk haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his hair knot so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on robes/armour/banners, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 2. `public/images/figures/zhou-yu.jpg` — 周瑜 / Zhou Yu
- **Filename:** `zhou-yu.jpg`
- **Date (HKT):** `2026-12-28 21:01 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Handsome, poised Eastern Wu commander Zhou Yu (early 30s), refined balanced noble features, confident calm intelligent eyes, clean-shaven or with a very light neat moustache (no full beard), dark hair tied in a high neat topknot with a small silver-bronze hairpiece (no headband). Wearing a crisp off-white and deep crimson Wu silk cloak draped cleanly over silver-bronze lamellar chest armour, facing slightly left. Atmospheric misty southern Yangtze river-camp haze and warm parchment sky behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the topknot so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on armour or cloak, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 3. `public/images/figures/huang-gai.jpg` — 黃蓋 / Huang Gai
- **Filename:** `huang-gai.jpg`
- **Date (HKT):** `2026-12-28 21:01 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.25)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Rugged veteran Eastern Wu general Huang Gai (60s), broad weathered jaw, fierce loyal eyes, distinct old battle scar across his left brow, full thick white beard and moustache, windswept white hair tied back with a plain dark leather-and-cloth band (no helmet). Wearing heavy battle-worn dark iron lamellar armour over shoulders and chest with a weathered ochre-crimson campaign cloak, facing slightly right. Atmospheric night tent shadow and warm distant river-fire orange haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his hair so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on armour or cloak, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 4. `public/images/figures/yuan-shao.jpg` — 袁紹 / Yuan Shao
- **Filename:** `yuan-shao.jpg`
- **Date (HKT):** `2026-12-28 21:01 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Proud aristocratic northern warlord Yuan Shao (40s to 50s), handsome haughty face, refined nose, arched brows, neat trimmed dark beard and moustache, regal upright bearing. Wearing an ornate golden-bronze aristocratic helmet-cap with trailing pale silk ribbons, polished silver-grey lamellar armour with fine bronze trim, and a pale cream-slate silk cloak draped across his shoulders (more ornamental than Cao Cao, no crimson cloak), facing slightly left. Northern river dusk sky with soft parchment wash and distant muted clouds behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the ornate helmet-cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on helmet/armour/cloak, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 5. `public/images/figures/xu-you.jpg` — 許攸 / Xu You
- **Filename:** `xu-you.jpg`
- **Date (HKT):** `2026-12-28 21:01 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.35)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Lean cunning late-Han adviser Xu You (40s), sharp cheekbones, narrow calculating sidelong eyes, thin sparse dark goatee beard and moustache, wearing a simple tall black Han scholar cloth cap. Dressed in dark teal-black cross-collar scholar robes (no armour, no white robes, no feather fan), holding a plain blank folded parchment map carefully in front of his chest, facing slightly right. Subtle night-camp torchlight glow and dark ink-wash haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the scholar cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO writing or labels on the folded map, NO English labels, NO watermarks, NO borders, NO panel frames.
```

---

## Part 2 — `chibi-red-cliffs` Panels (5)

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

---

## Part 3 — `wuchao-night-raid` Panels (5)

### Panel 1: `public/images/comics/wuchao-01-guandu-standoff.jpg` — 官渡對峙・糧草告急 / Standoff at Guandu
- **Filename:** `wuchao-01-guandu-standoff.jpg`
- **Date (HKT):** `2026-12-28 23:19 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/cao-cao.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 gritty winter campaign scene at Guandu, 200 CE: standoff and grain shortage. Reference image: image 1 is Cao Cao (40s, lean intense angular face, narrow piercing eyes, sculpted neat dark beard and moustache, high hair knot with bronze clasp, dark charcoal-and-crimson chancellor robes over dark iron lamellar armour, deep crimson cloak). Composition staging: LEFT-CENTRE (x=28-52%, head strictly at y=20-42%) stands Cao Cao resolutely behind packed earthen ramparts, resting his hands firmly on dwindling half-empty burlap grain sacks; behind him stand two or three weary varied Cao officers (different ages/faces/helmets, none resembling Cao Cao). RIGHT side and distant background show trenches, wooden palisades, winter fog, and Yuan Shao's huge distant camp with forests of completely plain blank banners along the far ridge. Leave the top-left sky/earthwork edge (x=0-32%, y=0-18%) AND the upper-right overcast sky (x=58-98%, y=4-28%) completely open and quiet, clear of Cao Cao's face and banner poles. STRICTLY NO text, NO Chinese characters, NO English letters, NO symbols on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### Panel 2: `public/images/comics/wuchao-02-xuyou-defects.jpg` — 許攸夜奔・獻計烏巢 / Xu You Defects
- **Filename:** `wuchao-02-xuyou-defects.jpg`
- **Date (HKT):** `2026-12-28 23:20 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/cao-cao.jpg`, `public/images/figures/xu-you.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 dramatic torchlit night scene outside a military command tent at Guandu, 200 CE: Xu You defects and Cao Cao hurries out barefoot to welcome him. Reference images: image 1 is Cao Cao (40s, lean intense face, narrow piercing eyes, sculpted neat dark beard, high knot with bronze clasp, charcoal-crimson chancellor robes hastily draped over inner tunic, BARE FEET visible stepping onto the packed dirt!); image 2 is adviser Xu You (40s, sharp cheekbones, narrow calculating eyes, thin dark goatee, tall black Han scholar cap, dark teal-black scholar robes, holding a plain blank folded parchment map). Composition staging: LEFT side (x=12-28%, head strictly at y=22-42%) stands barefoot Cao Cao stepping warmly forward, arms thrown wide open in eager welcome. RIGHT side (x=72-90%, head strictly at y=22-42%) stands Xu You clutching and gesturing toward his plain blank folded map (zero text or labels). Night sky, glowing brazier/torch flames, and a distant torch-bearer guard (completely different face from both leads) illuminate the tent entrance. Leave top-left tent shadow (x=0-38%, y=0-18%), upper-centre night sky (x=34-72%, y=0-22%), and lower mid-centre space (x=28-56%, y=44-68%) open and uncluttered clear of both faces. STRICTLY NO text, NO Chinese characters, NO English letters, NO writing on the map, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### Panel 3: `public/images/comics/wuchao-03-disguised-march.jpg` — 銜枚疾走・偽裝奇襲 / Silent Night March
- **Filename:** `wuchao-03-disguised-march.jpg`
- **Date (HKT):** `2026-12-28 23:19 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/cao-cao.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 atmospheric moonlit night march, 200 CE: Cao Cao's 5,000 raiders stealthily disguised as Yuan troops heading to Wuchao. Reference image: image 1 is Cao Cao (40s, lean intense face, narrow piercing eyes, sculpted dark beard, high knot with bronze clasp, dark charcoal-crimson armour and flowing crimson cloak). Composition staging: LEFT-CENTRE (x=16-44%, head strictly at y=24-44%) rides Cao Cao on a dark warhorse leading the quiet column under crisp moonlight, glancing determinedly forward. CENTRE-RIGHT (lower 60% of frame) winds a dense column of varied cavalry and infantry soldiers (different faces, ages, helmets — none matching Cao Cao) riding mixed-colour horses whose muzzles are tied shut with cloth strips (gagged horses), each foot soldier clutching tied bundles of dry firewood, carrying tall completely plain blank pale/dark Yuan disguise banners dipping low. Rolling shadowy night hills behind. Leave the ENTIRE top-right moonlit sky (x=48-100%, y=0-22%) completely open and quiet, free of banner poles or faces. STRICTLY NO text, NO Chinese characters, NO English letters, NO symbols on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### Panel 4: `public/images/comics/wuchao-04-wuchao-ablaze.jpg` — 火燒烏巢・糧屯沖天 / Wuchao Ablaze
- **Filename:** `wuchao-04-wuchao-ablaze.jpg`
- **Date (HKT):** `2026-12-28 23:19 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 explosive night battle panorama, 200 CE: the raid sets Yuan Shao's Wuchao grain depot ablaze. No named main portraits dominate the close foreground (keep action dramatic and wide). Composition staging: CENTRE erupts with towering golden-orange flames and billowing ink-wash black smoke engulfing massive timber grain storehouses, wooden watchtowers, and overflowing burlap grain mounds. FOREGROUND across the lower half shows fierce clash around the flaming perimeter between two clearly distinct groups of warriors: agile dark-armoured Cao raiders wearing subtle crimson scarves/cloaks hurling blazing torches, versus startled heavier pale-grey/ochre Yuan garrison guards scrambling in disorder, including one burly, wild-eyed older Yuan officer (distinct from Cao Cao and Yuan Shao) shouting helplessly amidst sparks. Leave the ENTIRE upper-left region (x=0-46%, y=0-20%) as atmospheric dark billowing smoke and night sky well above all fighting faces. STRICTLY NO text, NO Chinese characters, NO English letters, NO symbols on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```

### Panel 5: `public/images/comics/wuchao-05-yuanshao-collapse.jpg` — 袁軍潰敗・渡河北走 / Yuan Shao's Collapse
- **Filename:** `wuchao-05-yuanshao-collapse.jpg`
- **Date (HKT):** `2026-12-28 23:20 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.50)`)
- **Reference Portrait(s):** `public/images/figures/yuan-shao.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wide 4:3 tragic dawn collapse scene along the Yellow River bank, 200 CE: Yuan Shao abandons his shattered army and flees north with his son Yuan Tan. Reference image: image 1 is Yuan Shao (40s-50s, handsome aristocratic face now stricken, shaken and soot-streaked, neat trimmed dark beard, ornate golden-bronze helmet-cap with pale silk ribbons slightly askew, polished silver-grey lamellar armour, torn pale cream-slate silk cloak). Composition staging: LEFT-CENTRE (x=18-46%, head strictly at y=22-44%) rides Yuan Shao urgently on horseback along the muddy riverbank, looking grimly back over his shoulder. Just beside/behind him rides his younger clean-shaven son Yuan Tan (20s, distinct narrower face and plainer bronze helmet — clearly NOT Yuan Shao and NOT Cao Cao). RIGHT side and distant background show burning Yuan camp tents, billowing dark smoke pillars, panicked retreating soldiers of varied faces, and wooden boats/riders crossing the wide mist-choked Yellow River toward the northern shore. Leave the ENTIRE top-left sky (x=0-34%, y=0-20%) open dawn cloud wash well above Yuan Shao's helmet crest. STRICTLY NO text, NO Chinese characters, NO English letters, NO symbols on banners, NO speech bubbles, NO narration boxes, NO sound effects, NO watermarks, NO borders, NO panel frames.
```
