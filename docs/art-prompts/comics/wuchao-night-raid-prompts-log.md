# Comic Panel Prompts Log — `wuchao-night-raid`

- **Spec:** [`wuchao-night-raid.md`](./wuchao-night-raid.md)
- **Date (HKT):** `2026-12-28` (`23:19–23:20 HKT`, UTC+8)
- **Output Path:** `public/images/comics/wuchao-0N-….jpg` (`1152×864` px, 4:3 baseline RGB JPEG, quality `90`)
- **Generator / Model:** Antigravity `generate_image` (`AspectRatio: "4:3"`, image-conditioned with canonical portraits via `ImagePaths` where named figures appear)
- **Post-Processing:** Python Pillow `13.0.0` — `ImageOps.fit(img.convert("RGB"), (1152, 864), method=Image.Resampling.LANCZOS, centering=(0.5, 0.50))`, saved as baseline JPEG (`quality=90, optimize=True, progressive=False`).

---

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
