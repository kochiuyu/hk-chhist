# S1 Wave 3 Historical Figure Portraits — Prompt Log

- **Spec:** [`s1-wave3-portraits-spec.md`](./s1-wave3-portraits-spec.md) (Batches 1–4, 21 portraits)
- **Date (HKT):** `2026-12-29` (UTC+8)
- **Output Path:** `public/images/figures/<id>.jpg` (`480×600` px, 4:5 vertical baseline RGB JPEG, quality `90`)
- **Generator / Model:** Antigravity `generate_image` (`AspectRatio: "3:4"`, text-to-image, no reference images)
- **Style Reference:** Matched to [`s1-prompts-log.md`](./s1-prompts-log.md) (PR #12 unified Hong Kong manhua `港漫` ink-wash style), [`s1-existing-14-prompts-log.md`](./s1-existing-14-prompts-log.md), and [`s1-wave2-prompts-log.md`](./s1-wave2-prompts-log.md)
- **Post-Processing:** Python Pillow — `ImageOps.fit(img.convert("RGB"), (480, 600), method=Image.Resampling.LANCZOS, centering=(0.5, cy))`, saved as baseline JPEG (`quality=90, optimize=True, progressive=False`).

---

## Batch 1: 史前至夏商周 (Prehistoric, Xia, Shang & Zhou) — 4 Portraits

### 1. `public/images/figures/yu-the-great.jpg` — 大禹 / Yu the Great
- **Filename:** `yu-the-great.jpg`
- **Date (HKT):** `2026-12-29 18:42 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Legendary Xia dynasty flood-controller Yu the Great (40s to 50s), broad weathered sun-lined face, resolute steady eyes, short dark beard with river-wind roughness, wearing a simple archaic Xia cloth and hemp cap (NOT a Shang bronze headdress), dressed in undyed ochre-and-reed labouring cross-collar work robes, gripping the top of a plain wooden dredging staff completely bare of carvings or symbols, facing slightly right. Misty Yellow River waters and distant low earthen dykes behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 2. `public/images/figures/king-tang-shang.jpg` — 商湯 / Tang of Shang
- **Filename:** `king-tang-shang.jpg`
- **Date (HKT):** `2026-12-29 18:42 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.16)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Early Shang dynasty founder King Tang (40s), longer oval face, dignified calm determination, neat dark beard, wearing a tall archaic early-Shang ceremonial headdress simpler than King Wu Ding's later bronze-era crown, dressed in deep bronze-and-ink ceremonial cross-collar robes, facing slightly left. Soft dawn haze over an early Shang rammed-earth settlement behind him (NO Yinxu oracle bones, NO firelight ritual flames). Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 3. `public/images/figures/su-qin.jpg` — 蘇秦 / Su Qin
- **Filename:** `su-qin.jpg`
- **Date (HKT):** `2026-12-29 18:42 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Warring States persuader Su Qin (30s to 40s), lean intense face, sharp persuasive gaze, light neat dark beard, wearing a travel-worn dark scholar cap, dressed in slate-blue-and-ash layered travelling cross-collar robes, holding a completely blank unlettered bamboo alliance slip with no writing or marks, facing slightly right. Atmospheric misty eastern-states roadside haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 4. `public/images/figures/zhang-yi.jpg` — 張儀 / Zhang Yi
- **Filename:** `zhang-yi.jpg`
- **Date (HKT):** `2026-12-29 18:42 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Rival Warring States persuader Zhang Yi (40s), sharper angular cheekbones, cool calculating eyes, thinner dark moustache (no full beard), wearing a darker formal Qin-leaning official cap, dressed in charcoal-and-muted-crimson cross-collar official robes, holding a completely blank unlettered sealed-style tally with zero symbols or markings, facing slightly left. Cold Qin court-gate dusk haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

---

## Batch 2: 秦漢 (Qin & Han) — 7 Portraits

### 5. `public/images/figures/emperor-wen-han.jpg` — 漢文帝 / Emperor Wen of Han
- **Filename:** `emperor-wen-han.jpg`
- **Date (HKT):** `2026-12-29 18:43 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Western Han Emperor Wen (40s to 50s), mild gentle oval face, composed benevolent eyes, neat short dark beard with subtle grey strands, wearing a quieter restrained Western Han flat-topped mianguan imperial crown with modest jade bead strands (less ornate than Emperor Wu), dressed in muted black-and-ochre court robes, facing slightly right. Restrained serene Chang'an palace hall interior haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 6. `public/images/figures/emperor-jing-han.jpg` — 漢景帝 / Emperor Jing of Han
- **Filename:** `emperor-jing-han.jpg`
- **Date (HKT):** `2026-12-29 18:43 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Younger Western Han Emperor Jing (30s to 40s), narrower firmer angular face, harder set mouth, tenser vigilant gaze, shorter neat dark beard, wearing a Western Han flat-topped mianguan imperial crown, dressed in darker deep-crimson-and-black imperial court robes, facing slightly left. Shadowed austere Chang'an palace hall haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 7. `public/images/figures/wei-qing.jpg` — 衛青 / Wei Qing
- **Filename:** `wei-qing.jpg`
- **Date (HKT):** `2026-12-29 18:43 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Veteran Western Han northern commander Wei Qing (40s), broad square weathered face, steady battle-hardened eyes, short dark beard, wearing a Han iron field helmet, dressed in dark iron lamellar armour with a muted ochre frontier cloak draped over his shoulders, facing slightly right. Atmospheric Ordos northern grassland mist behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 8. `public/images/figures/huo-qubing.jpg` — 霍去病 / Huo Qubing
- **Filename:** `huo-qubing.jpg`
- **Date (HKT):** `2026-12-29 18:43 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Young Western Han cavalry commander Huo Qubing (late teens to early 20s), lean intense youthful face, clean-shaven, fierce sharp eyes, wearing a lighter bronze-and-leather cavalry helmet, dressed in dark teal-and-iron light riding armour with a streamlined swift silhouette, facing slightly left. Atmospheric Hexi Corridor pale desert sky and distant sand dunes haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 9. `public/images/figures/huo-guang.jpg` — 霍光 / Huo Guang
- **Filename:** `huo-guang.jpg`
- **Date (HKT):** `2026-12-29 18:43 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Western Han regent-minister Huo Guang (50s), heavy solemn lined face, firm composed authoritative gaze, neat grey-streaked beard, wearing a tall black Han official court cap, dressed in dark plum-and-ink official cross-collar court robes, holding a completely blank unlettered ivory-and-wood court tablet with zero markings, facing slightly right. Dim restrained Chang'an palace hall haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 10. `public/images/figures/zhang-jiao.jpg` — 張角 / Zhang Jue
- **Filename:** `zhang-jiao.jpg`
- **Date (HKT):** `2026-12-29 18:43 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Late Eastern Han religious rebel leader Zhang Jue (40s to 50s), intense gaunt hollow-cheeked face, fervent piercing eyes, longer slightly unkempt dark beard with grey strands, wearing a weathered muted-yellow cloth head-wrap tied around his head (NO official cap), dressed in coarse ochre-and-hemp humble robes (NO court tablet, NO armour), facing slightly left. Moody atmospheric rural shrine and rain-swept field dusk haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 11. `public/images/figures/sun-quan.jpg` — 孫權 / Sun Quan
- **Filename:** `sun-quan.jpg`
- **Date (HKT):** `2026-12-29 18:43 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Jiangdong ruler Sun Quan (30s, mature and confident, NOT elderly), broad square confident face, bright commanding steady gaze, neat dark trimmed beard, wearing an Eastern Wu noble dark silk cap with pale flowing ribbons, dressed in rich indigo-and-muted-crimson Wu court robes, facing slightly right. Atmospheric misty Yangtze River water haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

---

## Batch 3: 三國兩晉南北朝 (Three Kingdoms, Jin & Northern and Southern Dynasties) — 2 Portraits

### 12. `public/images/figures/cao-pi.jpg` — 魏文帝（曹丕） / Emperor Wen of Wei (Cao Pi)
- **Filename:** `cao-pi.jpg`
- **Date (HKT):** `2026-12-29 18:44 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Wei dynasty founder Emperor Wen of Wei, Cao Pi (30s), leaner scholarly-imperial oval face, poised cool discerning eyes, neat short dark beard, wearing a formal Wei imperial cap crown, dressed in dark charcoal-black and muted-gold court robes (quieter scholarly-court look, NO battlefield cloak, NO armour), facing slightly left. Subdued Luoyang palace hall haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 13. `public/images/figures/emperor-wu-jin.jpg` — 晉武帝（司馬炎） / Emperor Wu of Jin (Sima Yan)
- **Filename:** `emperor-wu-jin.jpg`
- **Date (HKT):** `2026-12-29 18:44 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Western Jin founder Emperor Wu of Jin, Sima Yan (30s to 40s), composed square-oval face, dignified assured gaze, neat full dark beard, wearing a formal Jin imperial cap crown, dressed in muted deep-crimson-and-gold court robes, facing slightly right. Calm warm Luoyang palace hall haze after unification behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

---

## Batch 4: 隋唐 (Sui & Tang) — 8 Portraits

### 14. `public/images/figures/yang-su.jpg` — 楊素 / Yang Su
- **Filename:** `yang-su.jpg`
- **Date (HKT):** `2026-12-29 18:45 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Veteran Sui dynasty commander Yang Su (50s), broad weathered commanding face, full grey-streaked dark beard, wearing a Sui iron field helmet, dressed in dark iron lamellar armour with a slate-blue river-campaign cloak over his shoulders, facing slightly right. Atmospheric upper Yangtze misty gorges and faint distant wooden warship silhouettes haze behind him (single foreground portrait). Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 15. `public/images/figures/yang-xuangan.jpg` — 楊玄感 / Yang Xuangan
- **Filename:** `yang-xuangan.jpg`
- **Date (HKT):** `2026-12-29 18:45 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Ambitious Sui aristocrat rebel Yang Xuangan (30s), narrower sharp angular face, restless ambitious eyes, short dark trimmed beard, wearing a Sui official-military lacquered dark cap (NOT a full field helmet), dressed in dark teal-and-bronze robes over light breast armour, facing slightly left. Atmospheric Liyang granary dusk haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 16. `public/images/figures/li-mi-wagang.jpg` — 李密 / Li Mi
- **Filename:** `li-mi-wagang.jpg`
- **Date (HKT):** `2026-12-29 18:45 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Late Sui Wagang rebel strategist-leader Li Mi (30s), lean calculating planning face, alert brows, light neat dark beard, wearing a practical dark cloth-and-leather rebel commander cap (NO Sui official splendour or ornate crown), dressed in ash-brown-and-ochre layered field robes, holding a completely blank unlettered wooden tally with zero markings, facing slightly right. Hazy Xingluo granary and misty famine-road dusk behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 17. `public/images/figures/li-jing.jpg` — 李靖 / Li Jing
- **Filename:** `li-jing.jpg`
- **Date (HKT):** `2026-12-29 18:45 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Veteran Tang dynasty general Li Jing (50s), long weathered noble face, calm sharp strategic eyes, neat grey beard, wearing a Tang iron helmet, dressed in bright-iron lamellar armour with a muted dark northern campaign cloak over his shoulders, facing slightly left. Pale northern steppe dawn haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 18. `public/images/figures/li-su.jpg` — 李愬 / Li Su
- **Filename:** `li-su.jpg`
- **Date (HKT):** `2026-12-29 18:46 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.16)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Mid-Tang dynasty commander Li Su (40s), narrower resolute face, steely determined gaze, short dark beard, wearing a snow-dusted Tang iron helmet, dressed in dark iron lamellar armour under a heavy white-grey winter cloak with light falling snow, facing slightly right. Cold Caizhou night snowstorm haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 19. `public/images/figures/yao-chong.jpg` — 姚崇 / Yao Chong
- **Filename:** `yao-chong.jpg`
- **Date (HKT):** `2026-12-29 18:46 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Early Kaiyuan Tang dynasty chancellor Yao Chong (60s), lined experienced administrative face, wise steady eyes, neat grey-white beard, wearing a Tang black futou winged official cap, dressed in muted crimson round-collar official Tang court robe, holding a completely blank unlettered ivory court tablet with zero markings, facing slightly left. Warm subdued Chang'an court hall haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 20. `public/images/figures/huang-chao.jpg` — 黃巢 / Huang Chao
- **Filename:** `huang-chao.jpg`
- **Date (HKT):** `2026-12-29 18:46 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Late Tang rebel leader Huang Chao (40s), hard sun-browned rugged face, grim fierce eyes, short rough dark beard, wearing a practical dark cloth rebel head-wrap (NO Tang official cap, NO military helmet), dressed in coarse dark rust-and-ash field robes (NO official Tang armour, classroom-safe, NO gore), facing slightly right. Moody smoky dusk haze over a famine road and distant city ramparts behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the headgear so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```

### 21. `public/images/figures/yijing.jpg` — 義淨 / Yijing
- **Filename:** `yijing.jpg`
- **Date (HKT):** `2026-12-29 18:46 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Tang sea-route Buddhist pilgrim monk Yijing (30s to 40s), completely shaved head, calm travel-worn gentle face, clean-shaven, wearing saffron-and-rust monastic kasaya robes with a muted dark sea-travel cloak over one shoulder, holding a small completely blank unlettered tied palm-leaf bundle with zero markings, facing slightly left. Soft Guangzhou harbour and maritime Srivijaya sea mist and harbour dawn light with faint distant sails behind him (NO desert pack, NO overland dust). Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, courtiers, or disciples). STRICTLY NO text, NO Chinese characters, NO calligraphy, NO seals, NO symbols or writing on robes, headgear, slips, tallies, tablets, or scrolls, NO English labels, NO watermarks, NO borders, NO panel frames.
```
