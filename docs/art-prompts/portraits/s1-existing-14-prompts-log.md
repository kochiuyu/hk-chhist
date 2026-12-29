# S1 Existing 14 Historical Figure Portraits — Prompt Log

- **Spec:** [`s1-existing-14-portraits-spec.md`](./s1-existing-14-portraits-spec.md) (Batches A–C, 14 portraits)
- **Date (HKT):** `2026-12-28` (`20:59–21:01 HKT`, UTC+8)
- **Output Path:** `public/images/figures/<id>.jpg` (`480×600` px, 4:5 vertical baseline RGB JPEG, quality `90`)
- **Generator / Model:** Antigravity `generate_image` (`AspectRatio: "3:4"`, text-to-image, no reference images)
- **Style Reference:** Matched to [`s1-prompts-log.md`](./s1-prompts-log.md) (PR #12 unified Hong Kong manhua `港漫` ink-wash style)
- **Post-Processing:** Python Pillow `13.0.0` — `ImageOps.fit(img.convert("RGB"), (480, 600), method=Image.Resampling.LANCZOS, centering=(0.5, cy))`, saved as baseline JPEG (`quality=90, optimize=True, progressive=False`).

---

## Batch A: 戰國 — 荊軻刺秦 (Warring States, Jing Ke) — 4 Portraits

### 1. `public/images/figures/jing-ke.jpg` — 荊軻 / Jing Ke
- **Filename:** `jing-ke.jpg`
- **Date (HKT):** `2026-12-28 20:59 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.25)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Lean, resolute Warring States Yan envoy Jing Ke (late 30s), sharp cheekbones, intense watchful eyes, short dark stubble and close-trimmed beard, windswept black hair tied in a high warrior topknot with a dark ribbon. Wearing a dark charcoal-black travelling cloak over ash-grey cross-collar robes, a plain bronze sword hilt just visible near his lower shoulder/hip, facing slightly right. Misty pale winter riverbank and soft shadowed palace-step haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the topknot so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on robes/sword/armour, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 2. `public/images/figures/yan-taizi-dan.jpg` — 燕太子丹 / Crown Prince Dan of Yan
- **Filename:** `yan-taizi-dan.jpg`
- **Date (HKT):** `2026-12-28 20:59 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.25)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Young Warring States Yan crown prince Dan (late 20s), clean-shaven anxious noble face, fine brows, pale tense eyes, dark hair under a white mourning cloth cap with trailing plain white ties. Dressed in full unadorned pale white mourning robes (bai yi guan), no black cloak and no armour, facing slightly left. Cold misty Yi River reeds and pale grey winter sky behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the white cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on robes, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 3. `public/images/figures/qin-wu-yang.jpg` — 秦舞陽 / Qin Wuyang
- **Filename:** `qin-wu-yang.jpg`
- **Date (HKT):** `2026-12-28 20:59 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.35)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Nervous Warring States Yan deputy Qin Wuyang, still a teenager (around 17 to 20 years old), smooth youthful beardless face, wide uneasy frightened eyes, hair tucked under a simple humble brown cloth cap. Wearing plain brown-ochre attendant cross-collar robes, both hands clutching a plain blank cylindrical bamboo map case against his chest, facing slightly right. Dim ancient palace brick wall and faint warm torchlight haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO writing or seals on the map case, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 4. `public/images/figures/gao-jian-li.jpg` — 高漸離 / Gao Jianli
- **Filename:** `gao-jian-li.jpg`
- **Date (HKT):** `2026-12-28 20:59 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.45)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Intense Warring States musician Gao Jianli (40s), lean weathered face, grave inward half-lidded musician's gaze, short grey-streaked beard and moustache, wearing a white mourning cloth cap and unadorned pale white mourning robes. Holding an ancient wooden zhu zither (narrow elongated stringed wooden box instrument) angled across his lower chest with a thin wooden striking rod in his other hand so the instrument reads unmistakably, facing slightly left. Soft cold Yi River mist and warm parchment ink-wash sky behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the white cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on robes or instrument, NO English labels, NO watermarks, NO borders, NO panel frames.
```

---

## Batch B: 秦 — 書同文與靈渠嶺南 (Qin Unification, Lingqu & Lingnan) — 5 Portraits

### 5. `public/images/figures/qin-shi-huang.jpg` — 秦始皇 / Qin Shi Huang
- **Filename:** `qin-shi-huang.jpg`
- **Date (HKT):** `2026-12-28 21:00 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.25)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Commanding First Emperor Qin Shi Huang (late 30s), broad strong jaw and face, heavy resolute brows, sharp ambitious eyes, full sculpted black beard and moustache. Wearing the tall imperial black-and-gold mianguan flat-topped crown with hanging jade-bead strands at front and back, dressed in black-and-crimson imperial cross-collar robes with subtle muted gold dragon embroidery, holding a plain blank narrow bamboo slip in one hand, facing slightly right. Dark imposing Xianyang palace hall pillars and subtle torch glow behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the imperial crown so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO writing or seals on the bamboo slip or robes, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 6. `public/images/figures/li-si.jpg` — 李斯 / Li Si
- **Filename:** `li-si.jpg`
- **Date (HKT):** `2026-12-28 21:00 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.25)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Sharp Legalist minister Li Si (50s to 60s), lean lined scholarly face, narrow calculating eyes, long neat flowing white beard and moustache. Wearing a tall structured black Qin official cap, dressed in slate-blue and charcoal cross-collar Qin official robes with restrained dark trim, holding a plain blank rolled bamboo slip document tied with plain cord against his chest, facing slightly left. Quiet dark timber Qin palace hall interior with soft atmospheric haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the tall black cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO writing or symbols on the bamboo scroll or robes, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 7. `public/images/figures/shi-lu.jpg` — 史祿 / Shi Lu
- **Filename:** `shi-lu.jpg`
- **Date (HKT):** `2026-12-28 21:00 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.30)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Weathered Qin hydraulic engineer Shi Lu (40s to 50s), sun-lined practical face, steady focused eyes, short dark trimmed beard and moustache. Wearing a modest black Qin official cap, dressed in muted teal-grey practical field cross-collar robes with subtle worn edges, holding a plain blank rolled bamboo scroll in one hand and resting a straight bamboo surveying pole with a tied measuring cord beside his shoulder so he reads unmistakably as a canal engineer, facing slightly right. Misty southern karst river peaks and stone embankment wash behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO writing or symbols on the scroll, pole, or robes, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 8. `public/images/figures/ren-xiao.jpg` — 任囂 / Ren Xiao
- **Filename:** `ren-xiao.jpg`
- **Date (HKT):** `2026-12-28 21:00 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.25)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Veteran senior Qin commander Ren Xiao (50s to 60s), broad heavy weathered face, firm battle-hardened gaze, thick grey-streaked beard and moustache. Wearing a heavy archaic bronze Qin helmet, dark iron lamellar armour plates over thick shoulder guards, and a dark weathered cloak fastened across his chest, facing slightly left. Misty Lingnan river-valley hills and muted parchment haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the helmet so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no background soldiers). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on helmet or armour, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 9. `public/images/figures/zhao-tuo.jpg` — 趙佗 / Zhao Tuo
- **Filename:** `zhao-tuo.jpg`
- **Date (HKT):** `2026-12-28 21:00 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Energetic younger Qin deputy general Zhao Tuo (early 30s), sharp clean jawline, very light stubble (no full beard), determined bright eyes, thick black hair tied in a high warrior topknot bound with a bold crimson fabric headband with fluttering ties. Wearing dark iron Qin lamellar armour with a dramatic deep crimson cape draped over his shoulders (no helmet, no royal crown), facing slightly right. Misty green-slate Lingnan hills and warm parchment sky behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the topknot so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no background soldiers). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on armour or headband, NO English labels, NO watermarks, NO borders, NO panel frames.
```

---

## Batch C: 東漢末 / 三國 — 官渡之戰與赤壁火攻 (Late Han / Three Kingdoms) — 5 Portraits

### 10. `public/images/figures/cao-cao.jpg` — 曹操 / Cao Cao
- **Filename:** `cao-cao.jpg`
- **Date (HKT):** `2026-12-28 21:01 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Shrewd late-Han commander Cao Cao (40s), lean intense angular face, narrow piercing calculating eyes, sculpted neat dark beard and moustache (not long flowing), black hair bound in a high knot with a small bronze clasp. Wearing dark charcoal-and-crimson Han chancellor robes layered over dark iron lamellar chest armour, with a deep crimson cloak draped over his shoulders, facing slightly right. Atmospheric misty river-bank and faint military camp dusk haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his hair knot so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on robes/armour/banners, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 11. `public/images/figures/yuan-shao.jpg` — 袁紹 / Yuan Shao
- **Filename:** `yuan-shao.jpg`
- **Date (HKT):** `2026-12-28 21:01 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Proud aristocratic northern warlord Yuan Shao (40s to 50s), handsome haughty face, refined nose, arched brows, neat trimmed dark beard and moustache, regal upright bearing. Wearing an ornate golden-bronze aristocratic helmet-cap with trailing pale silk ribbons, polished silver-grey lamellar armour with fine bronze trim, and a pale cream-slate silk cloak draped across his shoulders (more ornamental than Cao Cao, no crimson cloak), facing slightly left. Northern river dusk sky with soft parchment wash and distant muted clouds behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the ornate helmet-cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on helmet/armour/cloak, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 12. `public/images/figures/xu-you.jpg` — 許攸 / Xu You
- **Filename:** `xu-you.jpg`
- **Date (HKT):** `2026-12-28 21:01 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.35)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Lean cunning late-Han adviser Xu You (40s), sharp cheekbones, narrow calculating sidelong eyes, thin sparse dark goatee beard and moustache, wearing a simple tall black Han scholar cloth cap. Dressed in dark teal-black cross-collar scholar robes (no armour, no white robes, no feather fan), holding a plain blank folded parchment map carefully in front of his chest, facing slightly right. Subtle night-camp torchlight glow and dark ink-wash haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the scholar cap so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO writing or labels on the folded map, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 13. `public/images/figures/zhou-yu.jpg` — 周瑜 / Zhou Yu
- **Filename:** `zhou-yu.jpg`
- **Date (HKT):** `2026-12-28 21:01 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Handsome, poised Eastern Wu commander Zhou Yu (early 30s), refined balanced noble features, confident calm intelligent eyes, clean-shaven or with a very light neat moustache (no full beard), dark hair tied in a high neat topknot with a small silver-bronze hairpiece (no headband). Wearing a crisp off-white and deep crimson Wu silk cloak draped cleanly over silver-bronze lamellar chest armour, facing slightly left. Atmospheric misty southern Yangtze river-camp haze and warm parchment sky behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the topknot so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on armour or cloak, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 14. `public/images/figures/huang-gai.jpg` — 黃蓋 / Huang Gai
- **Filename:** `huang-gai.jpg`
- **Date (HKT):** `2026-12-28 21:01 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.25)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Rugged veteran Eastern Wu general Huang Gai (60s), broad weathered jaw, fierce loyal eyes, distinct old battle scar across his left brow, full thick white beard and moustache, windswept white hair tied back with a plain dark leather-and-cloth band (no helmet). Wearing heavy battle-worn dark iron lamellar armour over shoulders and chest with a weathered ochre-crimson campaign cloak, facing slightly right. Atmospheric night tent shadow and warm distant river-fire orange haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above his hair so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only. STRICTLY NO text, NO Chinese characters, NO calligraphy, NO symbols on armour or cloak, NO English labels, NO watermarks, NO borders, NO panel frames.
```
