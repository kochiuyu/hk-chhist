# S3 Historical Figure Portraits — Prompt Log

- **Spec:** [`s3-portraits-spec.md`](./s3-portraits-spec.md) (Batches 1–3, 28 portraits)
- **Date (HKT):** `2026-12-30` (UTC+8)
- **Output Path:** `public/images/figures/<id>.jpg` (`480×600` px, 4:5 vertical baseline RGB JPEG, quality `90`)
- **Generator / Model:** Antigravity `generate_image` (`AspectRatio: "3:4"`, text-to-image, no reference images)
- **Style Reference:** Matched to the unified Hong Kong manhua (`港漫`) ink-wash style used across S1 ([`s1-prompts-log.md`](./s1-prompts-log.md) through [`s1-wave4-prompts-log.md`](./s1-wave4-prompts-log.md)) and S2 (`s2-prompts-log.md`), adapted for modern 20th-century textbook portraiture
- **Post-Processing:** Python Pillow — `ImageOps.fit(img.convert("RGB"), (480, 600), method=Image.Resampling.LANCZOS, centering=(0.5, cy))`, saved as baseline JPEG (`quality=90, optimize=True, progressive=False`).

---

## Batch 1: 辛亥革命、民初政局與新文化運動 (Xinhai, Early Republic & New Culture) — 7 Portraits

### 1. `public/images/figures/sun-yat-sen.jpg` — 孫中山 / Sun Yat-sen
- **Filename:** `sun-yat-sen.jpg`
- **Date (HKT):** `2026-12-30 09:22 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). Founding Republican revolutionary statesman Sun Yat-sen (50s), composed oval face, high forehead, calm thoughtful eyes, neat trimmed dark moustache, short combed-back dark hair, dressed in a classic dark slate-charcoal Zhongshan suit with high buttoned collar and plain pockets (zero badges, zero pins), facing slightly right. Warm early-Republican colonnade light evoking Guangzhou and Hong Kong behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 2. `public/images/figures/yuan-shikai.jpg` — 袁世凱 / Yuan Shikai
- **Filename:** `yuan-shikai.jpg`
- **Date (HKT):** `2026-12-30 09:22 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). Heavy-set early Republican Beiyang leader and president Yuan Shikai (50s), thick rounded face, prominent jowls, sweeping thick white-flecked moustache, short cropped greying hair, dressed in a plain dark-grey and muted-gold high-collared Beiyang military dress coat with plain smooth epaulettes and simple brass buttons (zero medals, zero sashes, zero stars, zero emblems), facing slightly left. Cool overcast Beijing brick hall facade behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 3. `public/images/figures/chen-duxiu.jpg` — 陳獨秀 / Chen Duxiu
- **Filename:** `chen-duxiu.jpg`
- **Date (HKT):** `2026-12-30 09:22 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). Passionate New Culture Movement editor Chen Duxiu (late 30s to 40s), intense angular face, strong determined brows, thick neat dark moustache, swept-back dark hair, dressed in an understated dark charcoal-brown traditional changshan robe with a tweed Western waistcoat collar peeking out, holding a completely blank plain slim bound journal with zero cover title, zero lettering, zero graphics, facing slightly right. Soft warm lamplit Shanghai study interior haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 4. `public/images/figures/hu-shi.jpg` — 胡適 / Hu Shi
- **Filename:** `hu-shi.jpg`
- **Date (HKT):** `2026-12-30 09:22 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). Refined Republican scholar and vernacular writing advocate Hu Shi (30s), smooth completely clean-shaven scholarly face (no beard, no moustache), gentle bright eyes behind thin round gold-rimmed spectacles, neatly parted dark hair, dressed in a crisp tailored muted-brown Western three-piece suit, white collared shirt, and plain dark silk tie, facing slightly left. Bright airy university library shelves haze behind him (zero readable spines or signs). Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 5. `public/images/figures/song-jiaoren.jpg` — 宋教仁 / Song Jiaoren
- **Filename:** `song-jiaoren.jpg`
- **Date (HKT):** `2026-12-30 09:23 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). Young early Republican constitutional politician Song Jiaoren (early 30s), earnest slender oval face, thoughtful determined eyes, short neat dark moustache, neatly parted dark hair, dressed in a tailored dark navy Western lounge suit, crisp white collar, plain dark silk tie, and subdued ivory pocket square, holding a completely blank folded cream paper document with zero text or writing, facing slightly right. Misty early-1910s Shanghai railway station and warm streetlamp glow behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 6. `public/images/figures/cai-e.jpg` — 蔡鍔 / Cai E
- **Filename:** `cai-e.jpg`
- **Date (HKT):** `2026-12-30 09:23 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.14)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). Young National Protection Army general Cai E (early 30s), crisp gaunt resolute face, dark determined eyes, short trimmed dark moustache, wearing a completely plain olive-khaki early-Republican peaked military field cap with smooth plain band (ZERO stars, ZERO cockades, ZERO badges, ZERO emblems), dressed in a plain high-collared olive-khaki wool military tunic with a simple brown leather diagonal cross-strap (zero collar tabs, zero rank stars, zero medals), facing slightly left. Misty Yunnan mountain pass haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 7. `public/images/figures/cai-yuanpei.jpg` — 蔡元培 / Cai Yuanpei
- **Filename:** `cai-yuanpei.jpg`
- **Date (HKT):** `2026-12-30 09:23 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). Respected Peking University chancellor Cai Yuanpei (50s), dignified calm oval face, warm thoughtful eyes, neatly trimmed salt-and-pepper moustache, receding greying hair, subtle thin wire-rimmed round glasses, dressed in a classic dark navy-ink traditional changshan gown beneath a plain tailored short black jacket (magua) with cloth frog buttons, facing slightly right. Soft golden autumn courtyard eaves evoking an old Beijing campus behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

---

## Batch 2: 國共關係、抗日戰爭與內戰 (KMT–CPC Relations, Anti-Japanese War & Civil War) — 11 Portraits

### 8. `public/images/figures/chiang-kai-shek.jpg` — 蔣介石 / Chiang Kai-shek
- **Filename:** `chiang-kai-shek.jpg`
- **Date (HKT):** `2026-12-30 09:26 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). Nationalist leader Chiang Kai-shek (late 40s to 50s), lean firm cheekbones, closely cropped shaved-head hairline (bareheaded), neat short dark moustache, steady austere gaze, dressed in a plain muted olive-khaki high-collared Republican military officer wool tunic with a simple Sam Browne brown leather cross-strap belt (ZERO collar tabs, ZERO rank stars, ZERO badges, ZERO medals, ZERO emblems), facing slightly right. Soft misty Nanjing and Chongqing green hillside haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 9. `public/images/figures/mao-zedong.jpg` — 毛澤東 / Mao Zedong
- **Filename:** `mao-zedong.jpg`
- **Date (HKT):** `2026-12-30 09:26 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). Wartime Yan'an era Mao Zedong (1930s to early 1940s, around age 40 to 48): noticeably leaner youthful-middle-aged oval face, BAREHEADED with thick swept-back dark jet-black hair (NO grey hair, NO receding hairline, NO cap), completely clean-shaven, calm focused expression, dressed in a simple faded ash-blue-grey coarse cotton field tunic with plain cloth collar, open top button, and plain fabric pockets (ZERO stars, ZERO red stars, ZERO badges, ZERO collar tabs, ZERO pins), facing slightly left. Warm dry ochre terraced loess hills of Yan'an under a quiet dusk sky behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 10. `public/images/figures/liao-zhongkai.jpg` — 廖仲愷 / Liao Zhongkai
- **Filename:** `liao-zhongkai.jpg`
- **Date (HKT):** `2026-12-30 09:26 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). Supportive early-1920s KMT statesman Liao Zhongkai (late 40s), gentle determined slightly fuller face, prominent round dark tortoiseshell-rimmed spectacles, neat short dark moustache, parted dark hair, dressed in a plain tailored dark charcoal-brown wool Zhongshan tunic with high buttoned collar (zero badges, zero pins), facing slightly right. Quiet sunlit Guangzhou veranda colonnade haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 11. `public/images/figures/deng-zhongxia.jpg` — 鄧中夏 / Deng Zhongxia
- **Filename:** `deng-zhongxia.jpg`
- **Date (HKT):** `2026-12-30 09:26 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). Young 1920s labour-strike organizer Deng Zhongxia (30s), earnest lean face, completely clean-shaven (no beard, no moustache, no glasses), firm determined eyes, slightly tousled short dark hair, dressed in a practical dark slate-blue coarse cotton worker-style collared jacket over a pale open-collared shirt (zero badges, zero pins, distinct from formal silk robes or military tunics), facing slightly left. Misty 1920s Canton-Hong Kong harbour dawn with faint wooden piers behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 12. `public/images/figures/zhang-xueliang.jpg` — 張學良 / Zhang Xueliang
- **Filename:** `zhang-xueliang.jpg`
- **Date (HKT):** `2026-12-30 09:27 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). Young Marshal of the Northeastern Army Zhang Xueliang (early to mid-30s), handsome crisp oval face, completely clean-shaven (no beard, no moustache), alert conflicted resolute eyes, neatly slicked-back dark hair (bareheaded), dressed in a tailored slate-grey-green wool military overcoat with wide lapels over a high-collared tunic and a subtle dark wool scarf against the chilly wind (ZERO stars, ZERO rank tabs, ZERO badges, ZERO medals, ZERO emblems), facing slightly right. Cold misty Xi'an autumn dusk city walls and hills haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 13. `public/images/figures/li-zongren.jpg` — 李宗仁 / Li Zongren
- **Filename:** `li-zongren.jpg`
- **Date (HKT):** `2026-12-30 09:27 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). Fifth War Area commander Li Zongren at Taierzhuang (late 40s), broader square-round calm face, steady pragmatic eyes, completely clean-shaven (no beard, no moustache), short combed dark hair (bareheaded), dressed in a plain olive-brown wool wartime military field tunic with high collar and heavy cloth overcoat lapel (ZERO stars, ZERO collar tabs, ZERO badges, ZERO medals, ZERO emblems), facing slightly left. Dusty northern Chinese plain town dusk haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 14. `public/images/figures/zhang-zizhong.jpg` — 張自忠 / Zhang Zizhong
- **Filename:** `zhang-zizhong.jpg`
- **Date (HKT):** `2026-12-30 09:27 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). Unyielding frontline wartime commander Zhang Zizhong (late 40s to 50s), rugged broad heroic weathered face, strong dark thick brows, faint short neat dark moustache, short dark hair (bareheaded), dressed in a plain weathered khaki-grey field uniform with unadorned high collar and a dusty dark-brown wool cape-coat draped over his shoulders (ZERO stars, ZERO collar tabs, ZERO badges, ZERO emblems, ZERO blood, ZERO gore), facing slightly right. Misty Han River overcast dawn behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 15. `public/images/figures/mao-dun.jpg` — 茅盾 / Mao Dun
- **Filename:** `mao-dun.jpg`
- **Date (HKT):** `2026-12-30 09:27 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). Wartime writer Mao Dun in Hong Kong (late 40s to 50s), sensitive thin scholarly face, neat dark moustache, round dark tortoiseshell-rimmed spectacles, neatly combed dark hair, dressed in a modest dark olive-grey traditional changshan robe with a soft knitted dark wool scarf wrapped around his neck, holding a completely blank plain small pocket notebook with zero cover writing or title, facing slightly left. Rainy misty old Hong Kong stone hillside lane at dusk behind him (zero shop signs or lettering). Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 16. `public/images/figures/liu-bocheng.jpg` — 劉伯承 / Liu Bocheng
- **Filename:** `liu-bocheng.jpg`
- **Date (HKT):** `2026-12-30 09:29 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). Civil War field commander Liu Bocheng (50s), dignified firm weathered face, quiet thoughtful strategist gaze behind distinctive thin wire-rimmed round spectacles, completely clean-shaven, wearing a completely plain dark-grey visorless soft cloth field cap (ZERO red star, ZERO cap badge, ZERO emblem), dressed in a plain muted olive-drab quilted padded winter field jacket (ZERO collar tabs, ZERO rank stars, ZERO badges, ZERO medals), facing slightly right. Misty river-crossing mountain ridge dawn evoking the Dabie Mountains behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 17. `public/images/figures/lin-biao.jpg` — 林彪 / Lin Biao
- **Filename:** `lin-biao.jpg`
- **Date (HKT):** `2026-12-30 09:29 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). Civil War commander Lin Biao in the Liaoshen campaign (early 40s), noticeably narrower gaunt pale face, sharp serious eyes, completely clean-shaven (no beard, no moustache, no glasses), wearing a completely plain olive-grey fur-earflap winter field cap with flaps tied down/up neatly (ZERO red star, ZERO cap badge, ZERO emblem), dressed in a heavy unadorned faded khaki-grey padded winter greatcoat with pale fleece collar (ZERO rank tabs, ZERO stars, ZERO badges, ZERO medals), facing slightly left. Cold windswept snowy Manchurian dusk horizon haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 18. `public/images/figures/fu-zuoyi.jpg` — 傅作義 / Fu Zuoyi
- **Filename:** `fu-zuoyi.jpg`
- **Date (HKT):** `2026-12-30 09:29 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). Veteran northern garrison commander Fu Zuoyi negotiating Beiping's peaceful handover (50s), broad solid weary face, deep forehead creases, calm reflective eyes, completely clean-shaven (no beard, no moustache), short cropped greying dark hair (bareheaded), dressed in a plain muted brown-grey heavy wool military overcoat with wide fur-free turned-down collar over an unadorned high-collared tunic (ZERO stars, ZERO collar tabs, ZERO badges, ZERO medals, ZERO emblems), facing slightly right. Quiet snowy-mist grey stone walls of old Beiping behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

---

## Batch 3: 中華人民共和國成立、改革開放與香港回歸 (PRC, Reform & Opening, and Hong Kong Handover) — 10 Portraits

### 19. `public/images/figures/mao-zedong-prc.jpg` — 毛澤東（建國後） / Mao Zedong (after 1949)
- **Filename:** `mao-zedong-prc.jpg`
- **Date (HKT):** `2026-12-30 09:32 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). PRC-era statesman Mao Zedong (late 1950s to 1960s, around age 65 to 72): noticeably older, fuller, rounder mature face with deeper cheek creases than a 1930s portrait, receding combed-back greying dark hair, calm reflective expression, clean-shaven, dressed in a formal dark slate-grey tailored Zhongshan suit with high buttoned collar and crisp white inner collar edge (ZERO lapel pins, ZERO Mao badges, ZERO red stars, ZERO emblems), facing slightly right. Soft warm architectural courtyard mist and quiet stone balustrade behind him (zero red flags, zero portraits, zero slogans). Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 20. `public/images/figures/zhou-enlai.jpg` — 周恩來 / Zhou Enlai
- **Filename:** `zhou-enlai.jpg`
- **Date (HKT):** `2026-12-30 09:32 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). Premier of the PRC and diplomat Zhou Enlai (late 50s to 60s), lean handsome refined composed face, distinctive thick dark sweeping eyebrows, calm diplomatic eyes, completely clean-shaven, neat dark-grey-streaked swept-back hair, dressed in a tailored dark charcoal-navy Zhongshan suit with high buttoned collar and crisp white inner collar edge (ZERO lapel pins, ZERO badges, ZERO red stars), facing slightly left. Soft neutral misty diplomatic hall colonnade dusk light behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 21. `public/images/figures/liu-shaoqi.jpg` — 劉少奇 / Liu Shaoqi
- **Filename:** `liu-shaoqi.jpg`
- **Date (HKT):** `2026-12-30 09:32 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). Senior PRC statesman Liu Shaoqi (60s), dignified stern calm face, fuller high forehead with swept-back SILVER-WHITE hair, completely clean-shaven, composed serious gaze, dressed in an understated charcoal-brown-grey tailored Zhongshan suit with high buttoned collar (ZERO lapel pins, ZERO badges, ZERO red stars), facing slightly right. Quiet overcast traditional grey-brick courtyard wall light behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 22. `public/images/figures/wang-jinxi.jpg` — 王進喜 / Wang Jinxi
- **Filename:** `wang-jinxi.jpg`
- **Date (HKT):** `2026-12-30 09:32 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.18)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). Daqing oilfield drilling foreman Wang Jinxi (late 30s to 40s), rugged sun-and-wind-weathered sturdy working face, warm determined steady gaze, completely clean-shaven, wearing a plain dark padded cotton winter work cap with earflaps tied neatly up (ZERO red star, ZERO cap badge, ZERO painted lettering), dressed in a thick lightly grease-dusted slate-blue quilted cotton work jacket and coarse dark knitted scarf (ZERO badges, ZERO pins, ZERO patches), facing slightly left. Crisp snowy northern plain winter haze with faint distant steel oil derrick silhouettes behind him (zero slogans, zero painted signs, zero banners). Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 23. `public/images/figures/hua-guofeng.jpg` — 華國鋒 / Hua Guofeng
- **Filename:** `hua-guofeng.jpg`
- **Date (HKT):** `2026-12-30 09:32 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). PRC Premier Hua Guofeng during the 1976 political transition (50s), broad calm square-round face, gentle composed eyes, thick dark hair cropped high and flat above the forehead, completely clean-shaven, dressed in a plain muted mid-grey Zhongshan suit with high buttoned collar (ZERO lapel pins, ZERO badges, ZERO red stars), facing slightly right. Quiet muted overcast architectural hall interior backdrop behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 24. `public/images/figures/deng-xiaoping.jpg` — 鄧小平 / Deng Xiaoping
- **Filename:** `deng-xiaoping.jpg`
- **Date (HKT):** `2026-12-30 09:34 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). Senior Chinese statesman Deng Xiaoping (70s), compact resolute older face, warm shrewd intelligent eyes, fine natural age lines, short cropped salt-and-pepper hair, completely clean-shaven, dressed in a dignified dark charcoal-brown tailored Zhongshan suit with high buttoned collar and subtle white inner collar edge (ZERO lapel pins, ZERO badges, ZERO red stars), facing slightly left. Soft warm golden dawn haze with faint distant low skyline silhouette evoking Beijing and Shenzhen behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 25. `public/images/figures/margaret-thatcher.jpg` — 戴卓爾夫人（撒切爾） / Margaret Thatcher
- **Filename:** `margaret-thatcher.jpg`
- **Date (HKT):** `2026-12-30 09:34 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). British Prime Minister Margaret Thatcher visiting Beijing in 1982 (late 50s to early 60s), composed dignified European woman's face, structured softly curled blonde-grey hair, small pearl earrings and a single modest strand of white pearls, dressed in a crisp tailored royal-slate-blue wool suit jacket over a pale cream silk blouse tied with a soft bow (ZERO brooches, ZERO lapel pins, ZERO emblems), facing slightly right. Soft overcast diplomatic reception hall colonnade haze behind her. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 26. `public/images/figures/murray-maclehose.jpg` — 麥理浩 / Murray MacLehose
- **Filename:** `murray-maclehose.jpg`
- **Date (HKT):** `2026-12-30 09:35 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.20)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). Hong Kong Governor Murray MacLehose visiting Beijing in 1979 (60s), tall dignified Scottish European diplomat's face, fair complexion, calm observant eyes, neatly parted silver-grey hair, completely clean-shaven, dressed in a tailored muted charcoal-navy British single-breasted suit, crisp white collared shirt, and muted diagonally striped silk tie (ZERO lapel pins, ZERO badges, ZERO emblems), facing slightly left. Soft misty Victoria Harbour peaks and calm water haze behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 27. `public/images/figures/henry-fok.jpg` — 霍英東 / Henry Fok Ying-tung
- **Filename:** `henry-fok.jpg`
- **Date (HKT):** `2026-12-30 09:34 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified historical portrait (no caricature, no propaganda lighting, no heroic haloes). Hong Kong businessman Henry Fok Ying-tung (60s), warm approachable composed Cantonese man's face, leaner jaw, neat receding dark-grey hair, completely clean-shaven, dressed in an understated dark navy Western business suit, crisp white shirt, and muted deep burgundy subtly patterned silk tie (ZERO lapel pins, ZERO badges, ZERO emblems), facing slightly right. Subtle warm riverfront dusk evoking the Pearl River at Guangzhou behind him. Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```

### 28. `public/images/figures/tung-chee-hwa.jpg` — 董建華 / Tung Chee-hwa
- **Filename:** `tung-chee-hwa.jpg`
- **Date (HKT):** `2026-12-30 09:34 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "3:4"`) → Pillow `480×600` baseline RGB JPG (`quality=90`, `centering=(0.5, 0.22)`)
- **Reference Portrait(s):** None
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century textbook portraiture: bold, crisp black ink brushwork linework, expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy). Neutral, calm, dignified textbook portrait (no caricature, no propaganda lighting, no heroic haloes). First Chief Executive of the Hong Kong SAR Tung Chee-hwa (late 50s to early 60s), calm polite fuller oval face, gentle composed slight smile, neat short greying-silver hair combed back, completely clean-shaven, dressed in an understated dark slate-navy Western business suit, crisp white shirt, and muted blue-grey silk tie (ZERO lapel pins, ZERO flag pins, ZERO badges, ZERO emblems), facing slightly left. Soft serene Hong Kong Victoria Harbour twilight mist behind him (no skylines with text or neon signs). Head-and-shoulders to chest-up three-quarter portrait, centred with generous clear headroom above the head or cap (at least 15 percent open atmospheric backdrop above the crown so nothing approaches the top edge) so the silhouette reads cleanly at thumbnail size. Uncluttered simple atmospheric painterly background, single solo figure only (no extra soldiers, crowds, or bystanders). STRICTLY NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems, NO red stars, NO KMT emblems, NO national flags or symbols, NO rank badges, NO lapel pins, NO medals with writing, NO newspaper mastheads, NO watermarks, NO borders, NO panel frames.
```
