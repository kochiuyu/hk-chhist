# S2 Wave 1 Comic Panels — Prompt Log (55/55 — complete)

- **Specs:** All 11 S2 Wave 1 specs completed (`#1 chenqiao-song-founding` through `#6 kublai-yuan-guoshoujing` Song & Yuan, and `#7 zhuyuanzhang-founding-ming` through `#11 zhangjuzheng-ricci-late-ming` Ming — 55 panels total) under `docs/art-prompts/comics/`
- **Branch:** `main` (direct push per user instruction)
- **Date (HKT):** `2026-12-30` (UTC+8)
- **Output Path:** `public/images/comics/<slug>/panel-01.jpg` … `panel-05.jpg` (`1152×864` px, 4:3 baseline RGB JPEG, quality `90`, `progressive=False`)
- **Generator / Model:** Antigravity `generate_image` (`AspectRatio: "4:3"`, image-conditioned with canonical portraits in `public/images/figures/<id>.jpg`)
- **Post-Processing:** Python Pillow — `ImageOps.fit(img.convert("RGB"), (1152, 864), method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))`, saved as baseline JPEG (`quality=90, optimize=True, progressive=False`).
- **Status:** Complete (`55/55` panels saved, visually QA-inspected, verified `1152×864` baseline RGB JPEG, and wired in `src/data/s2/comics.json` with toggleable trilingual dramatised dialogue).
- **Note on verbatim logs:** 50/55 panels (`#1`–`#5` and `#7`–`#11`, P1–P5) include exact verbatim prompts directly recorded from the generation calls. The 5 panels of `#6 kublai-yuan-guoshoujing` (P1–P5) were generated immediately before session context compaction and are recorded below with exact artifact filenames, HKT timestamps, model/settings, and canonical portrait references; their original prompt text was not retained on disk after compaction and is not paraphrased as verbatim.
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

## #7 `zhuyuanzhang-founding-ming` — 元末群雄與明朝建立：朱元璋、張士誠與徐達（1356–1382 年） (5/5)

### 1. `public/images/comics/zhuyuanzhang-founding-ming/panel-01.jpg` — 元末江南爭雄 / Rivals in Jiangnan
- **Filename:** `zhuyuanzhang-founding-ming/panel-01.jpg`
- **Source Artifact:** `s2w1_zhuyuanzhang_01_1798609190053.jpg`
- **Date (HKT):** `2026-12-30 13:39 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zhu-yuanzhang.jpg`, `public/images/figures/zhang-shicheng.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 borderless split-composition panel with a soft misty vertical atmospheric transition (no hard border or divider frame): bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match both named figures' faces accurately to the attached reference portraits while keeping them unmistakable from each other. LEFT side: Zhu Yuanzhang (stern heavy craggy naturalistic dignified face, prominent square jaw, austere grey-streaked dark beard, wearing an early plain ochre-and-rust late-Yuan rebel commander tunic and dark cloth commander cap — prior to becoming emperor) standing steadily atop Jiqing's stone city wall gazing across the river, with unnamed river boats and guards of varied ages/faces behind him. RIGHT side: Zhang Shicheng (rounder shrewd merchant-turned-lord face, short dark trimmed beard, rich dark late-Yuan brocade cap with jade clasp, muted plum-and-teal silk robe with light fur trim) overlooking wealthy Pingjiang canal docks with moored wooden cargo junks and unnamed dock guards. Rivals do not share one hall. Leave the top 0–18% strip as open pale-slate sky and mist with zero named faces or clutter in top corners; keep both heads in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All banners, flags, sails, and stone plaques stay completely blank of writing. Classroom-safe, zero blood and zero gore.
```

### 2. `public/images/comics/zhuyuanzhang-founding-ming/panel-02.jpg` — 徐達攻克平江 / Xu Da takes Pingjiang
- **Filename:** `zhuyuanzhang-founding-ming/panel-02.jpg`
- **Source Artifact:** `s2w1_zhuyuanzhang_02_1798609190688.jpg`
- **Date (HKT):** `2026-12-30 13:39 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/xu-da.jpg`, `public/images/figures/zhang-shicheng.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match both named figures accurately to the attached reference portraits. LEFT side: General Xu Da (composed broad dependable military face, neatly trimmed full dark beard, Ming bronze-rimmed iron helmet with crimson tassel, charcoal-iron-and-bronze brigandine armour over deep rust-red tunic) advancing firmly along a breached wet-stone canal-city embankment at Pingjiang, accompanied by unnamed Ming foot soldiers of varied ages/faces advancing past the gate through drifting smoke and dust. RIGHT side: Zhang Shicheng (rounder shrewd face, short dark trimmed beard, dark late-Yuan brocade cap with jade clasp, muted plum-and-teal silk robe with light fur trim) stepping back sombrely in a weary defeated posture before shadowed stone canal arches. Dramatic crisp wet-stone ink washes and drifting pale smoke. Leave the top 0–18% strip as open smoky overcast sky with zero named faces or clutter in top corners; keep both heads in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All banners, shields, and city gate plaques stay completely blank of writing. Classroom-safe: zero blood, zero gore, zero slaughter, zero burning bodies.
```

### 3. `public/images/comics/zhuyuanzhang-founding-ming/panel-03.jpg` — 建明與北伐大都 / Founding Ming and taking Dadu
- **Filename:** `zhuyuanzhang-founding-ming/panel-03.jpg`
- **Source Artifact:** `s2w1_zhuyuanzhang_03_1798609183499.jpg`
- **Date (HKT):** `2026-12-30 13:39 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zhu-yuanzhang.jpg`, `public/images/figures/xu-da.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 borderless split-vista panel blending golden imperial ochre on the left into dusty northern steel-slate mist on the right (no black border or hard frame line): bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match both named figures accurately to the attached reference portraits. LEFT side: Zhu Yuanzhang as Ming Taizu (stern heavy craggy naturalistic dignified face, prominent square jaw, austere grey-streaked full beard, black Ming yishanguan crown with upturned wings, deep golden-ochre dragon-free plain imperial robe with dark crimson piping) standing resolute atop Nanjing's sunlit palace marble terrace with distant unnamed guards behind him. RIGHT side: General Xu Da (composed broad dependable face, neatly trimmed full dark beard, Ming bronze-rimmed iron helmet with crimson tassel, charcoal-iron-and-bronze brigandine armour over deep rust-red tunic) riding on horseback with advancing columns of unnamed Ming cavalry toward the distant misty monumental stone walls of Yuan Dadu. Leave the top 0–18% strip as open golden-to-slate sky and mist with zero named faces or clutter in top corners; keep both heads in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All palace plaques, gate plaques, and banners stay completely blank of writing. Classroom-safe, zero blood and zero gore.
```

### 4. `public/images/comics/zhuyuanzhang-founding-ming/panel-04.jpg` — 廢丞相、六部直屬 / Abolishing the chancellorship
- **Filename:** `zhuyuanzhang-founding-ming/panel-04.jpg`
- **Source Artifact:** `s2w1_zhuyuanzhang_04_r1_1798609221945.jpg`
- **Date (HKT):** `2026-12-30 13:40 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zhu-yuanzhang.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match the named figure accurately to the attached reference portrait. CENTRE-LEFT: Ming Taizu Zhu Yuanzhang (50s–60s, stern heavy craggy naturalistic dignified face, prominent square jaw, austere grey-streaked full beard, black Ming yishanguan crown, deep golden-ochre dragon-free plain imperial robe with dark crimson piping) seated with intense weary focus behind a massive carved dark timber desk piled high with towering stacks of completely blank folded paper memorial booklets, illuminated by a traditional ancient Chinese Ming bronze pedestal candlestick holding a tall red beeswax candle with open flame (strictly no modern glass lamp chimney) against tall dark crimson wooden palace pillars. RIGHT: six unnamed Ming Six-Ministries officials in varied ages/faces wearing black wushamao gauze caps and muted crimson, bronze, or slate robes standing quietly and respectfully below the dais in cool hall shadows, holding blank ivory tablets. Leave the top 0–18% strip as shadowed open upper timber ceiling and warm wall haze with zero named faces in the top corners; keep Zhu Yuanzhang's head in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Every memorial booklet, scroll, and ivory tablet is completely blank with zero lines of writing. Classroom-safe.
```

### 5. `public/images/comics/zhuyuanzhang-founding-ming/panel-05.jpg` — 設錦衣衞與集權皇政 / Establishing the Jinyiwei
- **Filename:** `zhuyuanzhang-founding-ming/panel-05.jpg`
- **Source Artifact:** `s2w1_zhuyuanzhang_05_1798609181325.jpg`
- **Date (HKT):** `2026-12-30 13:39 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zhu-yuanzhang.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (moody Nanjing dusk crimson, charcoal ink wash, warm parchment, slate blue, golden ochre, bronze). Match the named figure accurately to the attached reference portrait. LEFT: Ming Taizu Zhu Yuanzhang (50s–60s, stern heavy craggy naturalistic dignified face, prominent square jaw, austere grey-streaked full beard, black Ming yishanguan crown, deep golden-ochre dragon-free plain imperial robe with dark crimson piping) standing calmly and austerely in front of towering vermilion palace hall doors bathed in twilight shadow. CENTRE and RIGHT: two unnamed Embroidered Uniform Guard (Jinyiwei) officers with distinct faces standing quietly vigilant along the dusk stone courtyard steps wearing dark-crimson plain Ming official coats with modest woven sash belts and black caps (strictly no text badges, no drawn weapons, no swords unsheathed, no chains, no arrest violence). Deep twilight sky overhead. Leave the top 0–18% strip as open dusk slate-crimson sky and quiet upper eaves with zero named faces in top corners; keep Zhu Yuanzhang's head in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All palace plaques and guard waist tallies remain completely blank. Classroom-safe, zero torture and zero violence.
```

---

## #8 `jianwen-yongle-jingnan` — 建文削藩、靖難之役與永樂遷都（1398–1421 年） (5/5)

### 1. `public/images/comics/jianwen-yongle-jingnan/panel-01.jpg` — 皇太孫即位削藩 / Jianwen reduces the princes
- **Filename:** `jianwen-yongle-jingnan/panel-01.jpg`
- **Source Artifact:** `s2w1_jianwen_01_1798609217619.jpg`
- **Date (HKT):** `2026-12-30 13:40 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/jianwen.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (gentle morning gold, pale jade, warm parchment, slate blue, soft ink shadow). Match the named figure accurately to the attached reference portrait. LEFT: young Jianwen Emperor Zhu Yunwen (early 20s, smooth clean-shaven earnest youthful face, gentle anxious eyes, tall black Ming yishanguan crown, muted bright-gold and pale jade-trimmed court robe) seated earnestly at a carved palace table in soft morning Nanjing palace light. CENTRE and RIGHT: two unnamed elder Ming civil advisers with distinct faces, greying beards, black wushamao gauze caps, and slate/crimson robes leaning thoughtfully forward holding completely blank rolled silk edicts and pointing quietly across a completely blank wooden frontier table layout (zero writing, zero labels, zero map text). Leave the top 0–18% strip as open soft morning wall haze and quiet upper timber beams with zero named faces in the top corners; keep Jianwen's head in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Classroom-safe.
```

### 2. `public/images/comics/jianwen-yongle-jingnan/panel-02.jpg` — 燕王起兵靖難 / Prince of Yan rises
- **Filename:** `jianwen-yongle-jingnan/panel-02.jpg`
- **Source Artifact:** `s2w1_jianwen_02_1798609218391.jpg`
- **Date (HKT):** `2026-12-30 13:40 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/yongle.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (deep crimson, amber-gold, cold winter slate blue, pale parchment snow, bronze). Match the named figure accurately to the attached reference portrait. LEFT: Zhu Di, Prince of Yan (later Yongle Emperor, 50s, broad powerful imposing face, resolute gaze, thick glossy sculpted black beard, black Ming prince cap or iron-trimmed dark cap, dark amber-gold and deep crimson robe worn under a heavy northern sable-trimmed prince war cloak) standing resolutely atop a wintry northern stone rampart gesturing southward against snowy grey Beiping city walls. CENTRE and RIGHT: disciplined ranks of unnamed northern cavalry riders and infantry marching outward from the city gate through cold grey dust and drifting snow flurries, carrying completely blank cloth banners. Leave the top 0–18% strip as open cold wintry slate sky and snow haze with zero named faces or tall banners crowding the top corners; keep Zhu Di's head in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Classroom-safe: zero blood, zero gore.
```

### 3. `public/images/comics/jianwen-yongle-jingnan/panel-03.jpg` — 燕軍入金川門 / Entering Jinchuan Gate
- **Filename:** `jianwen-yongle-jingnan/panel-03.jpg`
- **Source Artifact:** `s2w1_jianwen_03_1798609220624.jpg`
- **Date (HKT):** `2026-12-30 13:40 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/yongle.jpg`, `public/images/figures/jianwen.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel blending dark crimson urgency on the left into pale ash mist on the right: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (dark crimson, amber-gold, ash grey, slate blue, pale jade, warm parchment). Match both named figures accurately to the attached reference portraits. LEFT: Zhu Di, Prince of Yan (50s, broad powerful imposing face, thick glossy sculpted black beard, sable-trimmed dark crimson-amber cloak over armour) advancing firmly on horseback or foot through the towering stone archway of Nanjing's Jinchuan Gate (stone gate plaque completely blank) flanked by unnamed soldiers securing the gate calmly without combat carnage. RIGHT: across a distant hazy palace courtyard veiled in drifting grey smoke and mist, the young clean-shaven Jianwen Emperor (early 20s, tall black yishanguan crown, pale jade and bright-gold robe) appears as a faint distant figure pausing and looking back respectfully before fading into the ash mist (keep his fate visually open and mysterious — strictly zero fire deaths, zero flames touching people, zero gore). Leave the top 0–18% strip as open smoky ash sky and pale mist with zero named faces in top corners; keep both heads in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Classroom-safe.
```

### 4. `public/images/comics/jianwen-yongle-jingnan/panel-04.jpg` — 內閣初成與疏浚運河 / Grand Secretariat and Huitong Canal
- **Filename:** `jianwen-yongle-jingnan/panel-04.jpg`
- **Source Artifact:** `s2w1_jianwen_04_1798609220160.jpg`
- **Date (HKT):** `2026-12-30 13:40 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/yongle.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 borderless narrative montage panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm imperial amber-gold, deep crimson, slate-blue canal water, ochre, warm parchment). Match the named figure accurately to the attached reference portrait. LEFT: the Yongle Emperor Zhu Di (50s, broad powerful imposing face, resolute gaze, thick glossy sculpted black beard, black Ming yishanguan crown, rich dark amber-gold and deep crimson court robe with wide sable trim) conferring calmly beside a timber table piled with completely blank rolled scrolls and folded document stacks, with two unnamed Ming Grand Secretaries (varied ages/faces, wushamao caps, dark crimson/slate robes) listening attentively. CENTRE and RIGHT: opening seamlessly through a wide palace gallery window into a misty slate-blue montage vista of the dredged Huitong Canal where unnamed boatmen steer wooden grain barges northward along neatly banked stone embankments under pale skies. Leave the top 0–18% strip as open soft hall haze and pale sky with zero named faces in top corners; keep Yongle's head in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All scrolls, barge sails, and canal signs stay completely blank of writing. Classroom-safe.
```

### 5. `public/images/comics/jianwen-yongle-jingnan/panel-05.jpg` — 營建北京與正式遷都 / Building and moving to Beijing
- **Filename:** `jianwen-yongle-jingnan/panel-05.jpg`
- **Source Artifact:** `s2w1_jianwen_05_1798609231265.jpg`
- **Date (HKT):** `2026-12-30 13:40 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/yongle.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (crisp golden dusk ochre, slate-blue northern sky, warm marble parchment, deep crimson, bronze). Match the named figure accurately to the attached reference portrait. LEFT: the Yongle Emperor Zhu Di (50s, broad powerful imposing face, resolute gaze, thick glossy sculpted black beard, black Ming yishanguan crown, rich dark amber-gold and deep crimson court robe with wide sable trim) standing with commanding poise atop a broad carved white marble palace terrace, looking out across the northern horizon. CENTRE and RIGHT: sweeping tiered golden-glazed palace roofs, vermilion halls, and expansive marble courtyards of the newly completed Ming palace city in Beijing glowing in golden dusk light, with tiny unnamed court attendants standing far back beneath the eaves. Every hall plaque is completely blank. Leave the top 0–18% strip as open crisp slate-blue and golden-dusk sky with zero named faces or tall roof clutter in top corners; keep Yongle's head in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Classroom-safe.
```

---

## #9 `zhenghe-maritime-voyages` — 鄭和七下西洋（1405–1433 年） (5/5)

### 1. `public/images/comics/zhenghe-maritime-voyages/panel-01.jpg` — 永樂命使出洋 / Yongle commissions the fleet
- **Filename:** `zhenghe-maritime-voyages/panel-01.jpg`
- **Source Artifact:** `s2w1_zhenghe_01_1798609279348.jpg`
- **Date (HKT):** `2026-12-30 13:41 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/yongle.jpg`, `public/images/figures/zheng-he.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm imperial amber-gold, deep crimson, muted jade, slate blue, warm parchment, bronze). Match both named figures accurately to the attached reference portraits with crisp facial contrast (bearded emperor vs clean-shaven admiral). LEFT side: the Yongle Emperor Zhu Di (50s, broad powerful imposing face, thick glossy sculpted black beard, black Ming yishanguan crown, rich dark amber-gold and deep crimson court robe with wide sable trim) standing above carved white marble palace court steps presenting a completely blank rolled yellow silk imperial scroll edict. RIGHT side: Admiral Zheng He (40s–50s, dignified calm commanding completely clean-shaven face, ornate dark crimson-and-gold tall Ming eunuch envoy court hat, deep crimson-and-slate-jade voyage robe with wide bronze-trimmed belt) bowing calmly with composed resolve, reaching to receive the blank scroll. Quiet unnamed Ming court attendants in varied faces stand behind at the flanks. Leave the top 0–18% strip as open pale-gold palace sky and quiet upper eaves with zero named faces in top corners; keep both heads in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. The silk scroll and palace plaques stay completely blank of writing. Classroom-safe.
```

### 2. `public/images/comics/zhenghe-maritime-voyages/panel-02.jpg` — 寶船啟航南洋 / Setting sail for Southeast Asia
- **Filename:** `zhenghe-maritime-voyages/panel-02.jpg`
- **Source Artifact:** `s2w1_zhenghe_02_1798609267997.jpg`
- **Date (HKT):** `2026-12-30 13:41 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zheng-he.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (sweeping slate-blue ocean, warm ochre timber, deep crimson cloak, muted jade, parchment sky). Match the named figure accurately to the attached reference portrait. LEFT side: Admiral Zheng He (40s–50s, dignified calm commanding completely clean-shaven face, ornate dark crimson-and-gold tall Ming eunuch envoy court hat, deep crimson-and-slate-jade voyage robe with wide bronze-trimmed belt, crimson outer cloak fluttering in sea breeze) standing steadily at the timber bow rail of a massive Ming treasure ship, looking forward across open sea spray. CENTRE and RIGHT: towering ribbed bamboo-battened canvas sails of multiple multi-masted wooden Ming treasure ships departing misty Yangtze estuary hills across wind-chopped slate-blue water, with unnamed Ming sailors of varied ages/faces hauling rigging across wooden decks. CRITICAL: every single sail, flag, hull, and pennant MUST be 100% solid plain cloth/wood with ZERO Chinese characters (absolutely NO 鄭, NO 明, NO emblems, NO lettering, NO seals). Leave the top 0–18% strip as open pale sea-breeze sky with zero named faces in top corners; keep Zheng He's head in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Classroom-safe.
```

### 3. `public/images/comics/zhenghe-maritime-voyages/panel-03.jpg` — 朝貢與互市並行 / Diplomacy and trade aboard
- **Filename:** `zhenghe-maritime-voyages/panel-03.jpg`
- **Source Artifact:** `s2w1_zhenghe_03_1798609275832.jpg`
- **Date (HKT):** `2026-12-30 13:41 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zheng-he.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm sunlight ochre, muted jade and blue-and-white porcelain, deep crimson, warm parchment, bronze, slate blue). Match the named figure accurately to the attached reference portrait. LEFT side: Admiral Zheng He (40s–50s, dignified calm commanding completely clean-shaven face, ornate dark crimson-and-gold tall Ming eunuch envoy court hat, deep crimson-and-slate-jade voyage robe with wide bronze-trimmed belt) extending a gracious welcoming gesture beside Ming attendants displaying folded bolts of unlabelled silk cloth, plain blue-and-white porcelain vases/jars (floral/wave motifs only, no writing), and unlabelled wooden spice chests. RIGHT side: dignified unnamed foreign envoys and merchants from Southeast and South Asia with distinct varied ages/faces wearing rich draped ochre/indigo/emerald textiles and turbans examining the wares warmly beneath sunlit palm-shaded carved stone port arches, with moored treasure ships in the harbour behind. Leave the top 0–18% strip as open warm coastal sky and upper palm fronds haze with zero named faces in top corners; keep Zheng He's head in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Zero labels on crates, jars, or port signs. Classroom-safe.
```

### 4. `public/images/comics/zhenghe-maritime-voyages/panel-04.jpg` — 遠航印度洋至東非 / Across the Indian Ocean
- **Filename:** `zhenghe-maritime-voyages/panel-04.jpg`
- **Source Artifact:** `s2w1_zhenghe_04_1798609276353.jpg`
- **Date (HKT):** `2026-12-30 13:41 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zheng-he.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (dramatic deep indigo twilight ocean, warm brass glow, parchment starlight, ochre timber, deep crimson, slate blue). Match the named figure accurately to the attached reference portrait. LEFT side: Admiral Zheng He (40s–50s, dignified calm commanding completely clean-shaven face, ornate dark crimson-and-gold tall Ming eunuch envoy court hat, deep crimson-and-slate-jade voyage robe with wide bronze-trimmed belt) standing on the ship's upper quarterdeck holding a plain polished wooden-and-brass compass box with a simple needle (CRITICAL: compass ring and dial MUST be completely smooth plain brass/wood with ZERO Chinese characters, ZERO letters, ZERO degree numerals, ZERO engraved markings), with unnamed navigators and lookouts of varied ages scanning the horizon beneath twilight stars. CENTRE and RIGHT: silhouettes of multi-masted Ming treasure ships with completely blank ribbed sails riding a vast deep-indigo Indian Ocean swell against distant arid sandstone coastal cliffs evoking Arabia and East Africa. Leave the top 0–18% strip as open twilight indigo starry sky with zero named faces in top corners; keep Zheng He's head in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Classroom-safe.
```

### 5. `public/images/comics/zhenghe-maritime-voyages/panel-05.jpg` — 第七次遠航與明廷轉向 / Seventh voyage and policy shift
- **Filename:** `zhenghe-maritime-voyages/panel-05.jpg`
- **Source Artifact:** `s2w1_zhenghe_05_1798609277734.jpg`
- **Date (HKT):** `2026-12-30 13:41 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zheng-he.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (reflective late-afternoon dusk golden-slate horizon, muted crimson, weathered ochre timber, slate blue mist, warm parchment). Match the named figure accurately to the attached reference portrait (ONLY Zheng He — strictly DO NOT depict the Yongle Emperor, who died years earlier). LEFT side: Admiral Zheng He (slightly older weathered 50s–60s composure, dignified calm completely clean-shaven face, ornate dark crimson-and-gold tall Ming eunuch envoy court hat, deep crimson-and-slate-jade voyage robe with wide bronze-trimmed belt) standing quietly and reflectively on a weathered wooden harbour pier watching the fleet return home at dusk. CENTRE and RIGHT: anchored multi-masted wooden treasure ships folding their completely blank ribbed sails into harbour mist as unnamed dockhands moor heavy hemp ropes along the stone quay; vast golden-slate sea horizon settling into quiet evening light. All harbour markers, pennants, and sails remain 100% blank. Leave the top 0–18% strip as open golden-slate dusk sky with zero named faces in top corners; keep Zheng He's head in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Classroom-safe.
```

---

## #10 `yuqian-qijiguang-defence` — 明代邊防：于謙保衛北京與戚繼光抗倭守長城（1449–1569 年） (5/5)

### 1. `public/images/comics/yuqian-qijiguang-defence/panel-01.jpg` — 土木堡之變與堅守之議 / Tumu Crisis and call to hold Beijing
- **Filename:** `yuqian-qijiguang-defence/panel-01.jpg`
- **Source Artifact:** `s2w1_yuqian_01_1798609322039.jpg`
- **Date (HKT):** `2026-12-30 13:42 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/yu-qian.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (tense slate-grey hall shadow, resolute deep scarlet-vermilion, dark charcoal cloak, warm parchment, bronze). Match the named figure accurately to the attached reference portrait. LEFT side: Ming Minister of War Yu Qian (50s, lean weathered resolute face, neat dark-grey beard, black Ming wushamao gauze cap with horizontal wings, deep scarlet-vermilion Ming official robe worn under a dark wind cloak) standing rock-steady and calm, gesturing firmly downward toward the stone floor to insist on holding Beijing. CENTRE and RIGHT: agitated unnamed Ming courtiers of varied ages/faces in slate, bronze, and muted-crimson robes and wushamao caps leaning anxiously around carved wooden tables holding completely blank rolled memorial scrolls. Leave the top 0–18% strip as open overcast shadowed upper hall beams and pale wall haze with zero named faces in top corners; keep Yu Qian's head in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. All scrolls and plaques remain 100% blank. Classroom-safe.
```

### 2. `public/images/comics/yuqian-qijiguang-defence/panel-02.jpg` — 北京保衞戰部署 / Defending Beijing’s gates
- **Filename:** `yuqian-qijiguang-defence/panel-02.jpg`
- **Source Artifact:** `s2w1_yuqian_02_1798609340692.jpg`
- **Date (HKT):** `2026-12-30 13:42 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/yu-qian.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (dramatic overcast battlement dusk, slate grey, deep scarlet-vermilion, charcoal cloak, warm ochre grain sacks, parchment). Match the named figure accurately to the attached reference portrait. LEFT side: Ming Minister of War Yu Qian (50s, lean weathered resolute face, neat dark-grey beard, black Ming wushamao gauze cap with horizontal wings, deep scarlet-vermilion Ming official robe with windblown dark cloak) standing atop towering grey-brick Beijing city battlements directing defence with composed resolve. CENTRE and RIGHT: orderly disciplined rows of unnamed Ming defenders armed with plain spears standing outside a massive closed stone Beijing city gate (gate plaque completely blank), alongside wooden supply carts loaded with grain sacks amid northern wind and light dust. Completely blank banners. Leave the top 0–18% strip as open overcast dusk sky with zero named faces in top corners; keep Yu Qian's head in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Classroom-safe: zero blood, zero gore.
```

### 3. `public/images/comics/yuqian-qijiguang-defence/panel-03.jpg` — 戚繼光浙江抗倭 / Qi Jiguang defends the coast
- **Filename:** `yuqian-qijiguang-defence/panel-03.jpg`
- **Source Artifact:** `s2w1_yuqian_03_1798609327910.jpg`
- **Date (HKT):** `2026-12-30 13:42 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/qi-jiguang.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (slate-blue sea mist, muted ochre scarf and rice dykes, dark iron-blue brigandine, subtle crimson trim, warm parchment). Match the named figure accurately to the attached reference portrait (ONLY Qi Jiguang — strictly DO NOT depict Yu Qian, who lived a century earlier). LEFT side: Ming general Qi Jiguang (40s–50s, crisp angular weathered face, neat dark moustache and pointed beard, Ming peaked steel helmet with bronze rim, dark-blue-and-iron studded cloth brigandine with ochre scarf and subtle crimson trim) standing along a raised coastal dyke directing cooperative squad drills. CENTRE and RIGHT: a compact disciplined squad of unnamed Ming soldiers of varied ages/faces wearing cloth caps and padded blue/ochre coats drilling together with leafy bamboo-branch poles, round wooden shields, and long halberds along misty Zhejiang coastal rice-field dykes, with faint distant coastal raider ship silhouettes on the foggy horizon. Blank cloth pennants. Leave the top 0–18% strip as open misty coastal sky with zero named faces in top corners; keep Qi Jiguang's head in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Classroom-safe: training/skirmish stance, zero blood, zero gore.
```

### 4. `public/images/comics/yuqian-qijiguang-defence/panel-04.jpg` — 整修薊鎮長城與敵臺 / Strengthening the Jizhen Great Wall
- **Filename:** `yuqian-qijiguang-defence/panel-04.jpg`
- **Source Artifact:** `s2w1_yuqian_04_1798609320870.jpg`
- **Date (HKT):** `2026-12-30 13:42 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/qi-jiguang.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (cool northern mountain mist, slate brick grey, warm ochre scarf, dark blue-iron armour, bronze, muted jade ridge pines). Match the named figure accurately to the attached reference portrait (ONLY Qi Jiguang). LEFT side: Ming general Qi Jiguang (40s–50s, crisp angular weathered face, neat dark moustache and pointed beard, Ming peaked steel helmet with bronze rim, dark-blue-and-iron studded cloth brigandine with ochre scarf and subtle crimson trim) pointing thoughtfully along the battlements of a newly reinforced hollow brick Great Wall watchtower. CENTRE and RIGHT: unnamed Ming masons, labourers, and wall sentries lifting carved stone bricks and lime buckets onto the watchtower rampart while the serpentine brick Jizhen Great Wall winds dramatically across steep mist-wrapped northern mountain ridges. All stone bricks and watchtower walls are completely bare with ZERO inscriptions or plaques. Leave the top 0–18% strip as open pale mountain mist and sky with zero named faces in top corners; keep Qi Jiguang's head in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Classroom-safe.
```

### 5. `public/images/comics/yuqian-qijiguang-defence/panel-05.jpg` — 京師與邊牆的雙重重擔 / Twin burdens of Ming defence
- **Filename:** `yuqian-qijiguang-defence/panel-05.jpg`
- **Source Artifact:** `s2w1_yuqian_05_1798609329335.jpg`
- **Date (HKT):** `2026-12-30 13:42 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/yu-qian.jpg`, `public/images/figures/qi-jiguang.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 borderless split-era retrospective panel blending dusk crimson mist on the left seamlessly into cool blue-grey mountain haze on the right (no black divider line or frame — they lived a century apart and are NOT meeting in one place): bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (crimson-lit dusk, slate blue, ochre, charcoal iron, warm parchment, bronze). Match both named figures accurately to the attached reference portraits with unmistakable visual distinction (civil wushamao vs iron steel helmet). LEFT side: Minister of War Yu Qian (50s, lean weathered resolute face, neat dark-grey beard, black Ming wushamao gauze cap with horizontal wings, deep scarlet-vermilion robe and dark wind cloak) standing solemnly against towering dusk crimson-lit Beijing battlements. RIGHT side: General Qi Jiguang (40s–50s, crisp angular weathered face, neat dark moustache and pointed beard, Ming peaked steel helmet with bronze rim, dark-blue-and-iron studded cloth brigandine with ochre scarf) standing watch against the sweeping blue-grey serpentine brick Great Wall wrapped in northern mountain mist. Leave the top 0–18% strip as open dusk-to-mist sky with zero named faces in top corners; keep both heads in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Classroom-safe.
```

---

## #11 `zhangjuzheng-ricci-late-ming` — 萬曆改革與西學東漸：張居正一條鞭法與利瑪竇來華（1580–1607 年） (5/5)

### 1. `public/images/comics/zhangjuzheng-ricci-late-ming/panel-01.jpg` — 清丈田地整頓吏治 / Land survey and accountability
- **Filename:** `zhangjuzheng-ricci-late-ming/panel-01.jpg`
- **Source Artifact:** `s2w1_zhangricci_01_1798609387507.jpg`
- **Date (HKT):** `2026-12-30 13:43 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zhang-juzheng.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 borderless interior-to-vista panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (deep crimson-burgundy dusk interior contrasting sunny muted ochre-green farmland, warm parchment, slate blue, bronze). Match the named figure accurately to the attached reference portrait. LEFT side: Senior Grand Secretary Zhang Juzheng (50s, commanding sharp intense face, stern analytical brows, long finely groomed dark beard streaked with silver, formal black Ming wushamao cap, deep crimson-burgundy ministerial robe with jade belt ring) reviewing bundled completely blank paper fiscal ledger rolls inside a shadowed wooden secretariat gallery. CENTRE and RIGHT: opening through a broad window vista onto sunny terraced rural rice fields where unnamed Ming land surveyors of varied ages/faces measure plots using plain wooden measuring rods and taut hemp ropes (zero text, zero written markers). Leave the top 0–18% strip as open shadowed ceiling haze and bright pale sky with zero named faces in top corners; keep Zhang Juzheng's head in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Every ledger, scroll, and book stays 100% blank. Classroom-safe.
```

### 2. `public/images/comics/zhangjuzheng-ricci-late-ming/panel-02.jpg` — 一條鞭法推向全國 / Single Whip tax reform
- **Filename:** `zhangjuzheng-ricci-late-ming/panel-02.jpg`
- **Source Artifact:** `s2w1_zhangricci_02_1798609389677.jpg`
- **Date (HKT):** `2026-12-30 13:43 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zhang-juzheng.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, bronze, deep crimson-burgundy, slate grey, ochre). Match the named figure accurately to the attached reference portrait. LEFT side: Senior Grand Secretary Zhang Juzheng (50s, commanding sharp intense face, stern analytical brows, long finely groomed dark beard streaked with silver, formal black Ming wushamao cap, deep crimson-burgundy ministerial robe with jade belt ring) standing composedly inspecting completely blank treasury balance sheets held in his hands. CENTRE and RIGHT: a clean timber Ming treasury counter with traditional hanging brass balance scales and neat trays of completely smooth plain boat-shaped silver ingots (CRITICAL: silver ingots, brass scale bars, weights, and ledgers MUST be 100% smooth and blank with ZERO stamps, ZERO Chinese characters, ZERO numerals, ZERO inscriptions), while unnamed Ming clerks weigh ingots calmly and ordinary taxpayers wait in an orderly line behind. Leave the top 0–18% strip as open pale shadowed hall wall and upper timber haze with zero named faces in top corners; keep Zhang Juzheng's head in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Classroom-safe.
```

### 3. `public/images/comics/zhangjuzheng-ricci-late-ming/panel-03.jpg` — 利瑪竇抵澳習儒學 / Matteo Ricci arrives in Macao
- **Filename:** `zhangjuzheng-ricci-late-ming/panel-03.jpg`
- **Source Artifact:** `s2w1_zhangricci_03_1798609399941.jpg`
- **Date (HKT):** `2026-12-30 13:43 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/matteo-ricci.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (soft coastal ochre, slate-indigo, muted plum, warm parchment, bronze, sea mist). Match the named figure accurately to the attached reference portrait. LEFT side: Italian Jesuit scholar Matteo Ricci (40s–50s, unmistakably European features, curly brown-and-silver beard and moustache, tall dark silk Ming literati fangjin square cap, muted slate-indigo and plum Ming daopao wide-sleeved robe) stepping quietly beside sunlit coastal arched stone cloisters evoking early Macao, cradling a completely smooth unlabelled wooden sphere globe (CRITICAL: zero map text, zero latitude labels, zero numbers, zero lines of writing on globe). CENTRE and RIGHT: misty coastal bay of Macao with distant wooden Ming junks (blank ribbed sails), tiled hillside roofs blending Chinese and southern port stone walls, and unnamed harbour porters of varied ages carrying cargo calmly. Leave the top 0–18% strip as open soft coastal morning sky with zero named faces in top corners; keep Matteo Ricci's head in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Classroom-safe.
```

### 4. `public/images/comics/zhangjuzheng-ricci-late-ming/panel-04.jpg` — 居留北京與合譯《幾何原本》 / Beijing and Euclid’s Elements
- **Filename:** `zhangjuzheng-ricci-late-ming/panel-04.jpg`
- **Source Artifact:** `s2w1_zhangricci_04_1798609390325.jpg`
- **Date (HKT):** `2026-12-30 13:43 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/matteo-ricci.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (quiet sunlit warm parchment, slate-indigo, muted plum, teal-grey, ochre timber, bronze). Match the named figure accurately to the attached reference portrait. LEFT side: Italian Jesuit scholar Matteo Ricci (40s–50s, unmistakably European features, curly brown-and-silver beard and moustache, tall dark silk Ming literati fangjin square cap, muted slate-indigo and plum Ming daopao wide-sleeved robe) seated at a broad carved library desk beside a plain unlabelled wooden globe, using a brass-and-wood geometric divider compass over a flat parchment sheet that shows ONLY two very faint abstract unlabelled triangle and circle line sketches (CRITICAL: STRICTLY ZERO letters like A/B/C, ZERO Chinese characters, ZERO numerals, ZERO writing anywhere). RIGHT side: ONE unnamed Ming scholar (middle-aged Chinese gentleman in muted teal-grey daopao robe and dark scholar cap, clearly distinct from Matteo Ricci) leaning thoughtfully forward across the desk beside porcelain brush rests, inkstone, and blank closed thread-bound paper volumes. Soft lattice-window sunlight illuminates the quiet Beijing library interior. Leave the top 0–18% strip as open quiet sunlit wall and upper wooden shelves with zero named faces in top corners; keep both heads in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Classroom-safe.
```

### 5. `public/images/comics/zhangjuzheng-ricci-late-ming/panel-05.jpg` — 晚明財政危機與交流餘韻 / Late-Ming strain and scholarly legacy
- **Filename:** `zhangjuzheng-ricci-late-ming/panel-05.jpg`
- **Source Artifact:** `s2w1_zhangricci_05_1798609387368.jpg`
- **Date (HKT):** `2026-12-30 13:43 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/zhang-juzheng.jpg`, `public/images/figures/matteo-ricci.jpg`
- **Verbatim Prompt:**

```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 borderless split-era retrospective panel blending moody burgundy-and-slate dusk clouds on the left seamlessly into quiet indigo starlit sky on the right (no black divider line or frame — Zhang died in 1582, the year Ricci reached Macao, so they are NOT meeting): bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (deep crimson-burgundy, slate-indigo, muted plum, ochre, bronze, parchment starlight). Match both named figures accurately to the attached reference portraits with unmistakable visual contrast in face, beard, hat, and robe. LEFT side: Senior Grand Secretary Zhang Juzheng (50s, sharp intense Chinese features, long silver-streaked dark beard, formal black Ming wushamao winged cap, deep crimson-burgundy ministerial robe) silhouetted sternly against dusk clouds looming over distant northern frontier walls. RIGHT side: Italian Jesuit scholar Matteo Ricci (40s–50s, European features, curly brown-silver beard, tall dark Ming fangjin square cap, slate-indigo and plum daopao robe) standing calmly holding a completely smooth blank wooden globe beside curved starlit Beijing library eaves. Leave the top 0–18% strip as open dusk-to-starlit sky with zero named faces in top corners; keep both heads in the middle band (y 22–72%) with quiet lower-left and lower-right margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO numerals, NO speech bubbles, NO narration boxes, NO captions, NO sound effects, NO watermarks, NO borders, NO panel frames. Classroom-safe.
```

---
