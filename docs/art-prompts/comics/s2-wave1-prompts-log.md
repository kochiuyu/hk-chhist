# S2 Wave 1 Comic Panels — Prompt Log (30/55 — Song & Yuan complete)

- **Specs:** 6 Song & Yuan specs completed (`#1 chenqiao-song-founding` through `#6 kublai-yuan-guoshoujing`, 30 panels) out of 11 Wave 1 specs under `docs/art-prompts/comics/` (`#7`–`#11` Ming, 25 panels remaining)
- **Branch:** `main` (direct push per user instruction)
- **Date (HKT):** `2026-12-30` (UTC+8)
- **Output Path:** `public/images/comics/<slug>/panel-01.jpg` … `panel-05.jpg` (`1152×864` px, 4:3 baseline RGB JPEG, quality `90`, `progressive=False`)
- **Generator / Model:** Antigravity `generate_image` (`AspectRatio: "4:3"`, image-conditioned with canonical portraits in `public/images/figures/<id>.jpg`)
- **Post-Processing:** Python Pillow — `ImageOps.fit(img.convert("RGB"), (1152, 864), method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))`, saved as baseline JPEG (`quality=90, optimize=True, progressive=False`).
- **Status:** In progress (`30/55` panels saved, verified, visually inspected on draft safe-zone QA sheets, and wired for `#1`–`#6` Song & Yuan; `#7`–`#11` Ming 25 panels pending image-generation quota reset).
- **Note on verbatim logs:** 25/30 completed panels (`#1`–`#5`, P1–P5) include exact verbatim prompts directly recorded from the generation calls. The 5 panels of `#6 kublai-yuan-guoshoujing` (P1–P5) were generated immediately before session context compaction and are recorded below with exact artifact filenames, HKT timestamps, model/settings, and canonical portrait references; their original prompt text was not retained on disk after compaction and is not paraphrased as verbatim.

---

## #1 `chenqiao-song-founding` — 後周整軍與趙匡胤陳橋建宋（954–963 年） (5/5)

### 1. `public/images/comics/chenqiao-song-founding/panel-01.jpg` — 高平整軍 / Reorganising the palace army
- **Filename:** `chenqiao-song-founding/panel-01.jpg`
- **Source Artifact:** `s2w1_chenqiao_01_1798600821806.jpg`
- **Date (HKT):** `2026-12-30 11:20 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zhou-shizong.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match the named figure exactly to the attached reference portrait: on the LEFT standing atop a raised timber inspection platform, Emperor Shizong of Later Zhou (Chai Rong, energetic martial ruler in his 30s, sharp intense eyes, firm jaw, short neatly trimmed black beard, Five Dynasties iron helmet with bronze rim, heavy dark-steel and crimson lamellar armour with shoulder cloak), gesturing calmly to direct drill. Staging: in the CENTRE and RIGHT below him, disciplined lined ranks of unnamed Later Zhou palace-army soldiers and officers with shields, spears, and varied ages/faces drilling across dusty Gaoping highland dusk terrain, with completely blank cloth banners. Leave the top 0–18% strip as open dusk sky and pale haze with zero named faces or tall spears crowding the top corners; keep Emperor Shizong's head in the middle band (y 22–72%) with quiet lower margins at bottom-left and bottom-right. Do not include Zhao Kuangyin. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All banners, flags, and tally slips stay completely blank of writing. Classroom-safe, zero blood and zero gore.
```

### 2. `public/images/comics/chenqiao-song-founding/panel-02.jpg` — 陳橋兵變 / Proclaimed at Chenqiao
- **Filename:** `chenqiao-song-founding/panel-02.jpg`
- **Source Artifact:** `s2w1_chenqiao_02_1798600832662.jpg`
- **Date (HKT):** `2026-12-30 11:20 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zhao-kuangyin.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match the named figure exactly to the attached reference portrait: in the CENTRE standing composed and dignified in early morning mist, Zhao Kuangyin (Song Taizu, 40s, broad resolute martial face, neat dark full beard, Song long-winged zhanjiao futou black cap, warm ochre-yellow dragon-free plain Song imperial round-collar robe draped neatly over his military shoulders). Staging: on the LEFT and RIGHT framing him, varied unnamed Song military officers kneeling or bowing respectfully holding completely blank cloth banners beside army camp tents, with Kaifeng's distant city wall silhouette under breaking dawn gold and cool grey mist. Do not include Emperor Shizong of Later Zhou. Leave the top 0–18% strip as open golden-grey dawn sky with zero named faces crowding the top corners; keep Zhao Kuangyin's head in the middle band (y 22–72%) with quiet lower margins at bottom-left and bottom-right. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All banners, plaques, and tents stay completely blank of writing or emblems. Classroom-safe, zero blood and zero gore.
```

### 3. `public/images/comics/chenqiao-song-founding/panel-03.jpg` — 釋去宿將兵權 / Releasing veteran generals’ commands
- **Filename:** `chenqiao-song-founding/panel-03.jpg`
- **Source Artifact:** `s2w1_chenqiao_03_1798600824552.jpg`
- **Date (HKT):** `2026-12-30 11:20 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zhao-kuangyin.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match the named figure exactly to the attached reference portrait: on the LEFT seated calmly beside a low dark-lacquer banquet table inside a dignified Song palace hall, Zhao Kuangyin (Song Taizu, 40s, broad resolute martial face, neat dark full beard, Song long-winged zhanjiao futou cap, warm ochre-yellow dragon-free plain Song imperial round-collar robe over pale inner collar), holding a simple plain ceramic wine cup in a serene gesture. Staging: in the CENTRE and RIGHT across warm lantern-lit low banquet tables, three or four unnamed veteran generals in quieter dark slate, brown, and muted burgundy civil-court robes nodding solemnly with varied beards, ages, and faces, holding plain ceramic cups. Restrained, peaceful diplomatic atmosphere. Leave the top 0–18% strip as uncluttered shadowed timber ceiling beams and warm lantern haze with zero named faces in the top corners; keep Zhao Kuangyin's head in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All wall screens, scrolls, and cups stay completely blank of writing. Classroom-safe, zero blood and zero gore.
```

### 4. `public/images/comics/chenqiao-song-founding/panel-04.jpg` — 強幹弱枝與文官治地方 / Strong centre, civil local rule
- **Filename:** `chenqiao-song-founding/panel-04.jpg`
- **Source Artifact:** `s2w1_chenqiao_04_1798600823572.jpg`
- **Date (HKT):** `2026-12-30 11:20 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zhao-kuangyin.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match the named figure exactly to the attached reference portrait: on the LEFT standing beside a wide timber table spread with tied completely blank parchment scrolls, Zhao Kuangyin (Song Taizu, 40s, broad resolute face, neat dark full beard, Song long-winged zhanjiao futou cap, warm ochre-yellow dragon-free plain Song round-collar robe), gesturing steadily toward the courtyard archway. Staging: in the CENTRE and RIGHT, several unnamed civil officials in dark-slate and muted-jade Song robes and caps carrying blank tied ledgers and plain wooden seal boxes departing orderly through a stone palace archway toward distant hazy prefectural hills. Balanced ochre, warm parchment, and slate palette. Leave the top 0–18% strip as open pale sky and uncluttered shadowed eaves with zero named faces in the top corners; keep Zhao Kuangyin's head in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All scrolls, ledgers, maps, plaques, and decrees stay completely blank of writing. Classroom-safe, zero blood and zero gore.
```

### 5. `public/images/comics/chenqiao-song-founding/panel-05.jpg` — 汴京立基與北疆格局 / Kaifeng stabilised, north still divided
- **Filename:** `chenqiao-song-founding/panel-05.jpg`
- **Source Artifact:** `s2w1_chenqiao_05_1798600824297.jpg`
- **Date (HKT):** `2026-12-30 11:20 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zhao-kuangyin.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match the named figure exactly to the attached reference portrait: on the LEFT in three-quarter side-rear view looking northward from a high carved-stone Kaifeng palace terrace, Zhao Kuangyin (Song Taizu, 40s, broad resolute martial face clearly visible in profile, neat dark full beard, Song long-winged zhanjiao futou cap, warm ochre-yellow dragon-free plain Song round-collar robe), with unnamed palace attendants standing far back in quiet shade. Staging: in the CENTRE and RIGHT, sweeping curved tiled rooftops and misty avenues of Kaifeng fading northward toward distant cool blue-grey northern mountain haze. Reflective warm-to-cool atmospheric transition. Leave the top 0–18% strip as open pale-to-cool overcast sky with zero named faces in the top corners; keep Zhao Kuangyin's head in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All palace eaves, banners, and plaques stay completely blank of writing. Classroom-safe, zero blood and zero gore.
```

---

## #2 `southern-tang-wuyue-song` — 宋平江南：李煜亡南唐與錢俶納土歸宋（974–978 年） (5/5)

### 1. `public/images/comics/southern-tang-wuyue-song/panel-01.jpg` — 金陵詞主 / Poet-king in Jinling
- **Filename:** `southern-tang-wuyue-song/panel-01.jpg`
- **Source Artifact:** `s2w1_nantang_01_1798600874173.jpg`
- **Date (HKT):** `2026-12-30 11:21 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/li-yu.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match the named figure exactly to the attached reference portrait: on the LEFT standing beside a carved wooden riverside pavilion balustrade in Jinling, Li Yu (Southern Tang poet-king, 30s–40s, refined melancholic oval face, delicate arched brows, sparse slim moustache and short goatee, soft dark Five Dynasties scholar-king cap with NO winged futou, flowing pale plum-and-ivory silk robes), holding a completely blank unfolded paper scroll. Staging: in the CENTRE and RIGHT, wide misty Yangtze river waters under overcast southern clouds, with unnamed Jinling court retainers looking anxious far back in the pavilion shade. Melancholic plum, ivory, and misty slate palette. Leave the top 0–18% strip as open overcast sky and pale mist with zero named faces in the top corners; keep Li Yu's head in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO poem characters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Scroll stays completely blank. Classroom-safe, zero blood and zero gore.
```

### 2. `public/images/comics/southern-tang-wuyue-song/panel-02.jpg` — 浮橋渡江 / Pontoon bridge across the Yangtze
- **Filename:** `southern-tang-wuyue-song/panel-02.jpg`
- **Source Artifact:** `s2w1_nantang_02_1798600879479.jpg`
- **Date (HKT):** `2026-12-30 11:21 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zhao-kuangyin.jpg`, `public/images/figures/qian-chu.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel, borderless split-mood historical scene: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match BOTH named figures exactly to their attached reference portraits: on the LEFT in warm ochre dawn tones, Zhao Kuangyin (Song Taizu, 40s, broad resolute martial face, neat dark full beard, Song long-winged zhanjiao futou black cap, warm ochre-yellow dragon-free plain Song round-collar robe) issuing marching orders from a northern bank; on the RIGHT in cool celadon-jade tones, Qian Chu (King of Wuyue, 40s–50s, composed fuller face, neat salt-and-pepper beard, Wuyue black gauze cap with short rounded fins, muted celadon-jade and bronze silk robes) dispatching Wuyue river boats. Make both kings unmistakably distinct in cap, robe colour, and facial hair. Staging: in the CENTRE between them, a long timber pontoon bridge crossing a wide misty Yangtze River with varied unnamed Song and Wuyue soldiers moving calmly across wooden boats and planks under blank cloth banners. Leave the top 0–18% strip as open misty sky with zero named faces in the top corners; keep both named heads in the middle band (y 22–72%) with quiet lower margins at bottom-left and bottom-right. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All banners and sails stay blank. Classroom-safe, zero blood and zero gore.
```

### 3. `public/images/comics/southern-tang-wuyue-song/panel-03.jpg` — 金陵城破 / Fall of Jinling
- **Filename:** `southern-tang-wuyue-song/panel-03.jpg`
- **Source Artifact:** `s2w1_nantang_03_1798600878293.jpg`
- **Date (HKT):** `2026-12-30 11:21 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/li-yu.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match the named figure exactly to the attached reference portrait: on the LEFT standing with dignified quiet sorrow beside the cabin doorway of a northern-bound wooden river barge, Li Yu (Southern Tang poet-king, 30s–40s, refined melancholic oval face, sparse slim moustache and short goatee, soft dark scholar-king cap, pale plum-and-ivory silk robes), looking back once toward his homeland. NO chains, NO ropes, NO shackles. Staging: unnamed Song escort guards holding plain halberds standing respectfully apart on the pier; in the CENTRE and RIGHT, misty stone city walls of Jinling receding behind drifting grey smoke under quiet muted dusk skies. Leave the top 0–18% strip as open dusk sky and pale smoke haze with zero named faces in the top corners; keep Li Yu's head in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Banners and plaques stay blank. Classroom-safe, zero blood, zero chains, zero gore.
```

### 4. `public/images/comics/southern-tang-wuyue-song/panel-04.jpg` — 杭州抉擇 / Choice at Hangzhou
- **Filename:** `southern-tang-wuyue-song/panel-04.jpg`
- **Source Artifact:** `s2w1_nantang_04_1798600878087.jpg`
- **Date (HKT):** `2026-12-30 11:21 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/qian-chu.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match the named figure exactly to the attached reference portrait: on the LEFT resting one hand thoughtfully on a carved-stone terrace railing overlooking Hangzhou, Qian Chu (final king of Wuyue, 40s–50s, composed fuller face, neat trimmed salt-and-pepper beard, Wuyue black gauze cap with short rounded fins, muted celadon-jade and bronze silk robes with plain jade belt clasp), with two unnamed Wuyue ministers in muted earth tones standing quietly behind him. Staging: in the CENTRE and RIGHT, serene misty West Lake waters, distant willow hills, a quiet pagoda silhouette, and peaceful Hangzhou tiled rooftops spared from war. Soft jade, mist, and parchment palette. Do not include Zhao Kuangyin. Leave the top 0–18% strip as open soft sky and pale lake mist with zero named faces in the top corners; keep Qian Chu's head in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All plaques and roofs stay blank. Classroom-safe, zero blood and zero gore.
```

### 5. `public/images/comics/southern-tang-wuyue-song/panel-05.jpg` — 納土歸宋 / Submitting Wuyue’s prefectures
- **Filename:** `southern-tang-wuyue-song/panel-05.jpg`
- **Source Artifact:** `s2w1_nantang_05_1798600870546.jpg`
- **Date (HKT):** `2026-12-30 11:21 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/qian-chu.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match the named figure exactly to the attached reference portrait: on the LEFT stepping forward calmly inside a quiet pale-stone hall, Qian Chu (40s–50s, composed fuller face, neat salt-and-pepper beard, Wuyue black gauze cap with short rounded fins, muted celadon-jade and bronze silk robes), presenting a neat tied bundle of completely blank parchment land-register scrolls with both hands. Staging: on the RIGHT, ONE unnamed Song court envoy in a plain burgundy-slate official robe and Song winged futou cap (younger/different face from Zhao Kuangyin — do NOT depict Zhao Kuangyin or any emperor in yellow!) bowing respectfully to receive the blank registers. Dignified peaceful closure. Leave the top 0–18% strip as uncluttered shadowed ceiling and open window haze with zero named faces in the top corners; keep Qian Chu's head in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Land registers, seals, and screens stay completely blank. Classroom-safe, zero blood and zero gore.
```

---

## #3 `song-qingli-xining-reforms` — 北宋變法與黨爭：范仲淹、王安石與司馬光（1040–1085 年） (5/5)

### 1. `public/images/comics/song-qingli-xining-reforms/panel-01.jpg` — 延州守邊與慶曆新政 / Yanzhou defence and Qingli reforms
- **Filename:** `song-qingli-xining-reforms/panel-01.jpg`
- **Source Artifact:** `s2w1_songreform_01_1798600927634.jpg`
- **Date (HKT):** `2026-12-30 11:22 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/fan-zhongyan.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match the named figure exactly to the attached reference portrait: on the LEFT standing on a windswept northern stone rampart overlooking Yanzhou hills, Fan Zhongyan (frontier-seasoned Northern Song scholar-official, 50s, weathered noble angular face, neat grey-streaked beard, Song long-winged futou cap, muted indigo-and-ochre official robe with wool-lined travel collar), holding a plain completely blank ivory court tablet (hu). Staging: in the CENTRE and RIGHT, crisp dawn battlements and unnamed border sentries transitioning softly in the midground into a quiet northern school courtyard with young students reading blank scrolls. Cool indigo-ochre frontier tones. Leave the top 0–18% strip as open dawn sky with zero named faces in the top corners; keep Fan Zhongyan's head in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Tablet, banners, and scrolls stay blank. Classroom-safe, zero blood and zero gore.
```

### 2. `public/images/comics/song-qingli-xining-reforms/panel-02.jpg` — 熙寧變法起步 / Launch of the New Policies
- **Filename:** `song-qingli-xining-reforms/panel-02.jpg`
- **Source Artifact:** `s2w1_songreform_02_1798600920313.jpg`
- **Date (HKT):** `2026-12-30 11:22 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/wang-anshi.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match the named figure exactly to the attached reference portrait: on the LEFT standing in cool overcast Kaifeng daylight examining tied completely blank policy-slip bundles, Wang Anshi (Northern Song reformer, 40s–50s, lean gaunt intense face, slightly weathered skin, unkempt sparse dark beard, dark Song long-winged zhanjiao futou cap, austere slate-grey-and-charcoal official robe with plain belt). Staging: in the CENTRE and RIGHT, village farmers in coarse hemp tunics receiving modest seed-loan strings of plain uninscribed bronze coins and grain sacks from unnamed county clerks at a timber table beside lush green-ochre spring rice fields. Austere slate-grey balanced with muted green-ochre fields. Leave the top 0–18% strip as open overcast sky with zero named faces in the top corners; keep Wang Anshi's head in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Slips, sacks, banners, and coins stay free of writing. Classroom-safe, zero blood and zero gore.
```

### 3. `public/images/comics/song-qingli-xining-reforms/panel-03.jpg` — 書信論新法 / Debate by letter
- **Filename:** `song-qingli-xining-reforms/panel-03.jpg`
- **Source Artifact:** `s2w1_songreform_03_1798600938582.jpg`
- **Date (HKT):** `2026-12-30 11:22 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/wang-anshi.jpg`, `public/images/figures/sima-guang.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel, borderless atmospheric split correspondence scene: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match BOTH named figures exactly to their attached reference portraits: on the LEFT standing firmly beside a cool overcast secretariat window holding a completely blank letter sheet, Wang Anshi (40s–50s, lean gaunt intense face, sparse dark beard, dark Song winged futou cap, austere slate-grey-and-charcoal official robe); on the RIGHT seated thoughtfully beside a warm flickering desk lamp brushing onto a completely blank sheet, Sima Guang (50s–60s, broader calmer face, longer neatly groomed grey-white beard, dark Song winged futou cap, warm muted burgundy-brown official robe with cream inner collar). Make both scholars unmistakably distinct in face shape, beard length, build, and robe colour. Subtle misty blend down the centre with zero border frame. Leave the top 0–18% strip as uncluttered ceiling shadow and soft window haze with zero named faces in the top corners; keep both named heads in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO calligraphy strokes on letters, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Classroom-safe.
```

### 4. `public/images/comics/song-qingli-xining-reforms/panel-04.jpg` — 洛陽編《資治通鑑》 / Compiling the Comprehensive Mirror
- **Filename:** `song-qingli-xining-reforms/panel-04.jpg`
- **Source Artifact:** `s2w1_songreform_04_1798600922125.jpg`
- **Date (HKT):** `2026-12-30 11:22 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/sima-guang.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match the named figure exactly to the attached reference portrait: in the CENTRE-LEFT seated calmly at a wide dark wooden archive desk inside a quiet Luoyang study, Sima Guang (Northern Song historian, 50s–60s, broader calm thoughtful face, longer groomed grey-white beard, Song long-winged futou cap, warm muted burgundy-brown official robe with cream inner collar), resting his hands on a thick bound completely blank manuscript volume among neat stacks of plain blank books and scrolls. Staging: on the RIGHT, two unnamed assistant scholars in plainer slate and brown caps arranging blank paper rolls and bamboo brush rests before warm lamplit bookshelves. Warm parchment, mahogany, and burgundy palette. Leave the top 0–18% strip as uncluttered shadowed timber ceiling and warm haze with zero named faces in the top corners; keep Sima Guang's head in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO book titles, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All books, covers, and scrolls stay blank. Classroom-safe.
```

### 5. `public/images/comics/song-qingli-xining-reforms/panel-05.jpg` — 新舊黨爭與政策轉向 / Factional rivalry and reversal
- **Filename:** `song-qingli-xining-reforms/panel-05.jpg`
- **Source Artifact:** `s2w1_songreform_05_1798600933299.jpg`
- **Date (HKT):** `2026-12-30 11:22 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/sima-guang.jpg`, `public/images/figures/wang-anshi.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel, borderless split-mood historical scene: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match BOTH named figures exactly to their attached reference portraits: on the LEFT standing solemnly inside a cool sunlit Kaifeng court hall before silent divided rows of unnamed officials in muted robes, Sima Guang (50s–60s, broader calmer face, longer grey-white beard, dark Song winged futou cap, warm muted burgundy-brown official robe); on the RIGHT standing quietly outside in muted dusk mist gazing over distant green-grey hills in retirement, aging Wang Anshi (lean gaunt face, sparse dark-grey beard, dark Song winged futou cap or soft dark scholar cap, austere slate-grey-and-charcoal robe). Subtle mist separates the two scenes with zero dividing line or frame. Contrasting burgundy and slate-grey tones. Leave the top 0–18% strip as open sky haze and shadowed hall eaves with zero named faces in the top corners; keep both named heads in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All scrolls and plaques stay blank. Classroom-safe.
```

---

## #4 `yuefei-wentianxiang-song` — 兩宋抗爭：岳飛北伐與文天祥過零丁洋（1127–1279 年） (5/5)

### 1. `public/images/comics/yuefei-wentianxiang-song/panel-01.jpg` — 靖康南渡與岳家軍 / Southward move and Yue’s army
- **Filename:** `yuefei-wentianxiang-song/panel-01.jpg`
- **Source Artifact:** `s2w1_yuefei_01_1798600989069.jpg`
- **Date (HKT):** `2026-12-30 11:23 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/yue-fei.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match the named figure exactly to the attached reference portrait: on the LEFT standing resolutely on a misty Yangtze riverside ridge, Yue Fei (Southern Song general, 30s, heroic square-jawed determined face, deep noble brows, clean-shaven or very light moustache, Song crested iron-and-bronze helmet, bright-steel-and-teal shanwenjia mountain-pattern armour with deep crimson commander cloak — STRICTLY NO tattoos, NO writing on cloak or armour). Staging: in the CENTRE and RIGHT, neat disciplined ranks of unnamed Southern Song infantry drilling steadily in formation with shields, spears, and completely blank cloth banners against misty northern hills. Steel, teal, and muted crimson palette. Leave the top 0–18% strip as open misty sky with zero named faces or tall spears crowding the top corners; keep Yue Fei's head in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters (STRICTLY NO 岳 character on any banner!), NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Classroom-safe, zero blood and zero gore.
```

### 2. `public/images/comics/yuefei-wentianxiang-song/panel-02.jpg` — 郾城迎擊金軍 / Battle of Yancheng
- **Filename:** `yuefei-wentianxiang-song/panel-02.jpg`
- **Source Artifact:** `s2w1_yuefei_02_1798600989788.jpg`
- **Date (HKT):** `2026-12-30 11:23 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/yue-fei.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match the named figure exactly to the attached reference portrait: on the LEFT with hand resting firmly on sword hilt commanding forward momentum amidst drifting battle dust, Yue Fei (30s, heroic square-jawed face, crested iron-and-bronze helmet, bright-steel-and-teal shanwenjia armour, crimson cloak, NO text or tattoos). Staging: beside him, disciplined unnamed Song infantry braced behind long shields and pikes holding firm; in the CENTRE and RIGHT across a flat northern plain kicked up in dramatic ochre dust, distant silhouettes of unnamed Jin cavalry charging and turning back beneath completely blank banners. Dynamic ink brushwork. Leave the top 0–18% strip as open dusty sky with zero named faces in the top corners; keep Yue Fei's head in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Classroom-safe: zero blood, zero graphic wounds, zero gore.
```

### 3. `public/images/comics/yuefei-wentianxiang-song/panel-03.jpg` — 紹興和議與忠將蒙冤 / Shaoxing peace and Yue’s recall
- **Filename:** `yuefei-wentianxiang-song/panel-03.jpg`
- **Source Artifact:** `s2w1_yuefei_03_r1_1798601091152.jpg`
- **Date (HKT):** `2026-12-30 11:24 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/yue-fei.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match the named figure exactly to the attached reference portrait: on the LEFT pausing solemnly inside a shadowed wooden camp pavilion, Yue Fei (30s, heroic square-jawed face with quiet grave sorrow, wearing his Song crested iron-and-bronze helmet, bright-steel-and-teal shanwenjia armour with crimson cloak, NO spare helmet anywhere in the room, NO chains, NO shackles), holding a completely blank rolled silk recall decree. Staging: the camp table behind him holds only a plain tea bowl and bronze candle stand (NO helmet on the table); on the RIGHT, ONE unnamed court messenger in dark slate robe holding a horse bridle standing somberly with bowed head beside a rain-swept courier road receding toward overcast mountains. Subdued cool charcoal, indigo, and fading crimson. Leave the top 0–18% strip as uncluttered overcast sky and tent shadow with zero named faces in the top corners; keep Yue Fei's head in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Decree stays completely blank. Classroom-safe: zero prison chains, zero execution, zero blood, zero gore.
```

### 4. `public/images/comics/yuefei-wentianxiang-song/panel-04.jpg` — 宋廷南逃經香港沿海 / Retreat past coastal Hong Kong
- **Filename:** `yuefei-wentianxiang-song/panel-04.jpg`
- **Source Artifact:** `s2w1_yuefei_04_1798601049100.jpg`
- **Date (HKT):** `2026-12-30 11:24 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/wen-tianxiang.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match the named figure exactly to the attached reference portrait: on the LEFT gazing out resolutely over rocky southern coastal cliffs, Wen Tianxiang (late Southern Song loyalist minister, 40s, slender resolute face with quiet sorrow and steel in eyes, neat dark beard touched with early grey, windblown Song dark scholar cap, muted ink-blue and worn ochre cloak over faded crimson lining). Do NOT include Yue Fei. Staging: behind him, varied unnamed weary Song retainers; in the CENTRE and RIGHT, scattered Song timber sailing ships and coastal fishing boats slipping through harbour mist past dramatic rocky islands evoking southern Guangdong and Hong Kong. Atmospheric ink-blue sea wash. Leave the top 0–18% strip as open overcast coastal sky with zero named faces in the top corners; keep Wen Tianxiang's head in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Sails and banners stay completely blank. Classroom-safe, zero chains, zero gore.
```

### 5. `public/images/comics/yuefei-wentianxiang-song/panel-05.jpg` — 過零丁洋 / Crossing Lingdingyang
- **Filename:** `yuefei-wentianxiang-song/panel-05.jpg`
- **Source Artifact:** `s2w1_yuefei_05_1798601050836.jpg`
- **Date (HKT):** `2026-12-30 11:24 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/wen-tianxiang.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match the named figure exactly to the attached reference portrait: on the LEFT standing upright and unyielding at the wooden rail of a ship's deck, wind tugging his cloak, Wen Tianxiang (40s, slender resolute face, neat dark beard touched with early grey, Song dark scholar cap, muted ink-blue and worn ochre cloak over faded crimson lining — STRICTLY NO chains, NO shackles, NO wounds, NO gore). Staging: far back behind him in soft mist, a solitary unnamed escort guard silhouette; in the CENTRE and RIGHT, vast choppy grey-jade Pearl River estuary waters (Lingdingyang) and distant misty islands dissolving into pale overcast horizon. Poignant restrained ink-wash finale. Leave the top 0–18% strip as open grey-jade sky mist with zero named faces in the top corners; keep Wen Tianxiang's head in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO poem lines in sky or water, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Classroom-safe.
```

---

## #5 `mongol-rise-yelu-chucai` — 鐵木真統一蒙古與耶律楚材理財（1206–1234 年） (5/5)

### 1. `public/images/comics/mongol-rise-yelu-chucai/panel-01.jpg` — 草原推舉成吉思汗 / Acclaimed Chinggis Khan
- **Filename:** `mongol-rise-yelu-chucai/panel-01.jpg`
- **Source Artifact:** `s2w1_mongol_01_1798601120705.jpg`
- **Date (HKT):** `2026-12-30 11:25 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/temujin.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match the named figure exactly to the attached reference portrait: in the CENTRE-LEFT standing resolute before a wide grassland slope, Temujin (unifier of Mongol tribes, 40s–50s, wind-bronzed rugged angular face, intense piercing gaze, sweeping dark reddish-brown-to-black moustache and forked beard, conical Mongol iron-and-leather lamellar helmet with fur earflaps and braided hair visible below, heavy dark bronze-brown leather-and-iron steppe lamellar armour with wolf-fur shoulder mantle). Staging: around and to the RIGHT of him, sweeping ranks of unnamed steppe chieftains and mounted tribesmen gathered beneath dramatic overcast clouds around completely plain uninscribed yak-tail standards and felt yurts. Wind-bronzed ochre, dark leather, and slate sky. Leave the top 0–18% strip as open dramatic sky with zero named faces in the top corners; keep Temujin's head in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO symbols on standards or tents, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Classroom-safe, zero blood and zero gore.
```

### 2. `public/images/comics/mongol-rise-yelu-chucai/panel-02.jpg` — 揮師攻金中都 / Campaign toward Zhongdu
- **Filename:** `mongol-rise-yelu-chucai/panel-02.jpg`
- **Source Artifact:** `s2w1_mongol_02_1798601104387.jpg`
- **Date (HKT):** `2026-12-30 11:25 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/temujin.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match the named figure exactly to the attached reference portrait: on the LEFT mounted calmly on a sturdy steppe horse amidst swirling northern dust, Temujin (40s–50s, wind-bronzed rugged angular face, sweeping dark moustache and forked beard, conical Mongol iron-and-leather helmet with fur earflaps, dark bronze-brown steppe lamellar armour with wolf-fur mantle). Staging: unnamed Mongol cavalry moving along the dusty ridge beside him; in the CENTRE and RIGHT across northern plains, distant stone city walls and watchtowers of Jin Zhongdu rising beneath heavy dusk smoke plumes. Dramatic contrast of steppe riders and walled plains. Leave the top 0–18% strip as open dusty dusk sky with zero named faces in the top corners; keep Temujin's head in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Standards stay blank. Classroom-safe: zero sack violence, zero blood, zero gore.
```

### 3. `public/images/comics/mongol-rise-yelu-chucai/panel-03.jpg` — 契丹謀士進言 / The Khitan adviser’s counsel
- **Filename:** `mongol-rise-yelu-chucai/panel-03.jpg`
- **Source Artifact:** `s2w1_mongol_03_1798601111047.jpg`
- **Date (HKT):** `2026-12-30 11:25 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/yelu-chucai.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match the named figure exactly to the attached reference portrait: on the LEFT standing tall, dignified, and calm beside a bronze wooden-stand brazier inside a sunlit timber-and-felt Mongol pavilion, Yelü Chucai (Khitan statesman, 40s–50s, dignified long oval face, calm wise eyes, long flowing black-and-silver chest-length beard, tall dark silk Liao/Jin-derived statesman cap, deep slate-blue and bronze-brown belted long robe with plain leather satchel strap), gesturing thoughtfully while holding a completely blank rolled scroll. Staging: on the RIGHT, ONE unnamed Mongol court noble in warm ochre-and-fur steppe robe seated thoughtfully on felt carpets listening attentively (do NOT make him look like Temujin). Crisp slate-blue contrasting warm felt ochre. Leave the top 0–18% strip as uncluttered tent/ceiling shadow with zero named faces in the top corners; keep Yelü Chucai's head in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Scroll stays completely blank. Classroom-safe.
```

### 4. `public/images/comics/mongol-rise-yelu-chucai/panel-04.jpg` — 華北設官徵稅 / Regular taxation in North China
- **Filename:** `mongol-rise-yelu-chucai/panel-04.jpg`
- **Source Artifact:** `s2w1_mongol_04_1798601096407.jpg`
- **Date (HKT):** `2026-12-30 11:25 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/yelu-chucai.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match the named figure exactly to the attached reference portrait: on the LEFT standing calm and wise overseeing an outdoor wooden tax desk, Yelü Chucai (40s–50s, long oval face, long flowing black-and-silver chest-length beard, tall dark silk statesman cap, deep slate-blue and bronze-brown belted robe), holding a completely blank rolled tax register. Do NOT depict Temujin or any Mongol helmeted commander. Staging: in the CENTRE and RIGHT, unnamed Han clerks with plain blank wooden tallies and smiling-to-calm northern farmers carrying woven grain baskets amidst an orderly northern grain market and plowed fields under bright morning haze. Balanced ochre, sage, and slate palette. Leave the top 0–18% strip as open bright morning sky haze with zero named faces in the top corners; keep Yelü Chucai's head in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Registers, sacks, and tallies stay blank. Classroom-safe.
```

### 5. `public/images/comics/mongol-rise-yelu-chucai/panel-05.jpg` — 蒙宋滅金與草原新局 / Fall of Jin and new order
- **Filename:** `mongol-rise-yelu-chucai/panel-05.jpg`
- **Source Artifact:** `s2w1_mongol_05_1798601108007.jpg`
- **Date (HKT):** `2026-12-30 11:25 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/yelu-chucai.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match the named figure exactly to the attached reference portrait: on the LEFT standing in thoughtful profile on a northern stone city terrace, Yelü Chucai (40s–50s, long oval face, long flowing black-and-silver chest-length beard, tall dark silk statesman cap, deep slate-blue and bronze-brown belted robe). Do NOT depict Temujin. Staging: in the CENTRE and RIGHT below him, a wide sweeping northern river valley showing orderly farm plots, wooden market carts, unnamed villagers repairing irrigation channels, and distant grassland hills meeting settled plains. Clear hopeful slate-and-ochre dawn. Leave the top 0–18% strip as open pale dawn sky with zero named faces in the top corners; keep Yelü Chucai's head in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Banners and carts stay blank. Classroom-safe.
```

---

## #6 `kublai-yuan-guoshoujing` — 忽必烈建元、行省管治與郭守敬修曆治水（1271–1293 年） (5/5)

### 1. `public/images/comics/kublai-yuan-guoshoujing/panel-01.jpg` — 定國號為元 / Founding the Yuan dynasty
- **Filename:** `kublai-yuan-guoshoujing/panel-01.jpg`
- **Source Artifact:** `s2w1_kublai_01_1798601187179.jpg`
- **Date (HKT):** `2026-12-30 11:26 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/kublai.jpg`
- **Verbatim Prompt:** *(Preceded context compaction; original prompt string not retained on disk. Panel generated in the unified HK manhua `港漫` ink-wash 4:3 text-free style per `docs/art-prompts/comics/kublai-yuan-guoshoujing.md` Panel 1.)*

### 2. `public/images/comics/kublai-yuan-guoshoujing/panel-02.jpg` — 行省與驛站管治 / Branch secretariats and relay posts
- **Filename:** `kublai-yuan-guoshoujing/panel-02.jpg`
- **Source Artifact:** `s2w1_kublai_02_1798601188672.jpg`
- **Date (HKT):** `2026-12-30 11:26 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/kublai.jpg`
- **Verbatim Prompt:** *(Preceded context compaction; original prompt string not retained on disk. Panel generated in the unified HK manhua `港漫` ink-wash 4:3 text-free style per `docs/art-prompts/comics/kublai-yuan-guoshoujing.md` Panel 2.)*

### 3. `public/images/comics/kublai-yuan-guoshoujing/panel-03.jpg` — 多地觀測天象 / Multi-site sky observation
- **Filename:** `kublai-yuan-guoshoujing/panel-03.jpg`
- **Source Artifact:** `s2w1_kublai_03_1798601191220.jpg`
- **Date (HKT):** `2026-12-30 11:26 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/guo-shoujing.jpg`
- **Verbatim Prompt:** *(Preceded context compaction; original prompt string not retained on disk. Panel generated in the unified HK manhua `港漫` ink-wash 4:3 text-free style per `docs/art-prompts/comics/kublai-yuan-guoshoujing.md` Panel 3.)*

### 4. `public/images/comics/kublai-yuan-guoshoujing/panel-04.jpg` — 頒行《授時曆》 / Promulgating the Shoushi calendar
- **Filename:** `kublai-yuan-guoshoujing/panel-04.jpg`
- **Source Artifact:** `s2w1_kublai_04_1798601191463.jpg`
- **Date (HKT):** `2026-12-30 11:26 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/guo-shoujing.jpg`, `public/images/figures/kublai.jpg`
- **Verbatim Prompt:** *(Preceded context compaction; original prompt string not retained on disk. Panel generated in the unified HK manhua `港漫` ink-wash 4:3 text-free style per `docs/art-prompts/comics/kublai-yuan-guoshoujing.md` Panel 4.)*

### 5. `public/images/comics/kublai-yuan-guoshoujing/panel-05.jpg` — 通惠河通航運糧 / Opening the Tonghui Canal
- **Filename:** `kublai-yuan-guoshoujing/panel-05.jpg`
- **Source Artifact:** `s2w1_kublai_05_1798601193178.jpg`
- **Date (HKT):** `2026-12-30 11:26 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/guo-shoujing.jpg`
- **Verbatim Prompt:** *(Preceded context compaction; original prompt string not retained on disk. Panel generated in the unified HK manhua `港漫` ink-wash 4:3 text-free style per `docs/art-prompts/comics/kublai-yuan-guoshoujing.md` Panel 5.)*

---
