GitHub branch and prompt-logging conventions: [`docs/art-prompts/README.md`](../README.md).

# Antigravity Portrait Generation Spec — S2 Wave 3 Portraits (12 portraits)

**Handoff for Antigravity**

- Commit portraits to branch `art/s2-wave3-portraits` (branched from latest `origin/main`). Never push to `main` and never merge — unless the user explicitly enables direct pushes.
- Save each file to `public/images/figures/<id>.jpg` using the exact filenames below.
- Log every verbatim prompt in `docs/art-prompts/portraits/s2-wave3-prompts-log.md`.
- Match the unified Hong Kong manhua (`港漫`) ink-wash style already used across all 123 S1 portraits and 38 S2 portraits on `main` ([`s2-portraits-spec.md`](./s2-portraits-spec.md)).

## Technical contract

- **Size:** `480×600` px, 4:5 vertical portrait
- **Format:** RGB baseline JPEG, quality ~90 (`progressive=False`)
- **Path:** `public/images/figures/<id>.jpg`
- **Zero text, watermarks, or borders.** No Chinese characters, English labels, seals, numerals, emblems, or writing on maps, scrolls, books, banknotes, clay type blocks, treaties, banners, or plaques.

## S2 Wave 3 Event-to-Figure table

| S2 Major Event / Strip | New figures in this spec | Visual job |
| --- | --- | --- |
| 朱溫代唐與石敬瑭建後晉 (`later-liang-907`, `five-ten-936`) | 朱溫（後梁太祖）, 石敬瑭 | Ruthless Five Dynasties warlord-founder vs wary northern Shatuo frontier ruler |
| 交子、印刷與宋代科學 (`commerce-cities-1023`, `southern-trade-hk-1087`) | 畢昇, 沈括 | Practical Northern Song craftsman-inventor vs observant polymath scholar-official |
| 陝西民變、後金改清與明清易代 (`late-ming-1628`, `qing-name-1636`, `qing-1644`) | 李自成, 崇禎帝, 努爾哈赤, 皇太極 | Weathered rebel commander vs exhausted final Ming emperor vs Jurchen military founder vs imperial Qing state-builder |
| 第二次鴉片戰爭、八國聯軍與清末新政 (`opium-wars-hk-1856`, `beijing-1860`, `boxer-1900`, `new-policies-1908`) | 咸豐帝, 恭親王奕訢, 慈禧太后, 光緒帝 | Frail mid-century Qing emperor vs pragmatic diplomat-prince vs commanding elder empress dowager vs earnest young reform emperor |

## Shared Art Style (Apply to Every Portrait)

- **Style:** Traditional Hong Kong manhua (港漫) historical comic illustration — bold, crisp black ink brushwork linework with expressive hatching, dramatic ink-wash shading, and a muted painterly historical colour palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade).
- **Framing:** Head-and-shoulders to chest-up three-quarter portrait, centred with clear headroom, facing slightly left or right.
- **Background:** Simple atmospheric painterly backdrop matching each figure's era and setting — uncluttered so the silhouette reads clearly at thumbnail size.
- **Strict Rules:**
  - **NO text, NO Chinese characters, NO English labels, NO watermarks, NO borders or frames.**
  - Maps, scrolls, books, banknotes, clay type blocks, compasses, treaties, and banners must stay completely blank of writing, seals, numerals, or emblems.
  - **Visual distinction:** Every character must have a clearly distinct face shape, age, facial hair, dynasty-accurate headgear/hairstyle, and robe/armour colour so no two figures in the same era look like the same person.
  - Keep each figure a **single solo portrait**. Avoid competing background crowds.
  - Classroom-safe: no graphic blood, gore, chains, or suicide imagery.

---

## Batch 1: 五代與兩宋科技 (Five Dynasties & Song Innovation) — 4 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 1 | `zhu-wen.jpg` | 朱溫（後梁太祖） / Zhu Wen (Later Liang Taizu) | Hardened ruthless Five Dynasties warlord turned emperor (50s), broad grim face, fierce wary brow, coarse dark-grey moustache and square beard, dark Five Dynasties iron-trimmed battle crown/cap, heavy dark bronze-and-deep-crimson lamellar armour under muted dark-ochre cloak. Smoky late-Tang Luoyang/Bianzhou wall dusk. Distinct from `zhou-shizong` (younger cleaner 30s martial reformer) and `zhao-kuangyin` (composed yellow civil-imperial robe). |
| 2 | `shi-jingtang.jpg` | 石敬瑭 / Shi Jingtang | Wary pragmatic Shatuo frontier general & Later Jin founder (40s–50s), weathered northern oval-broad face, furrowed tense eyes, trimmed reddish-brown-to-dark moustache and neat beard, northern fur-trimmed dark iron-and-leather riding cap, muted slate-brown-and-bronze brigandine armour over thick travel wool collar. Dusty Taiyuan highland pass mist. Distinct from `zhu-wen` (heavier grim crimson warlord) and `temujin` (later Mongol conical wolf-fur helmet). |
| 3 | `bi-sheng.jpg` | 畢昇 / Bi Sheng | Practical Northern Song artisan-inventor (40s–50s), kind observant weathered face, modest short dark beard, plain tied dark Song cloth artisan headscarf (*jin*), rolled-sleeve muted ochre-linen and charcoal-slate workshop tunic with faint clay dust on cuffs, cradling a plain smooth uninscribed wooden tray holding blank clay cube blocks (zero characters carved). Warm lamplit small timber workshop. Distinct from every Song official in winged *futou* caps. |
| 4 | `shen-kuo.jpg` | 沈括 / Shen Kuo | Alert curious Northern Song polymath scholar-official (50s), thoughtful narrow-oval face, bright inquisitive eyes, neat grey-streaked trimmed beard, Song dark long-winged *zhanjiao futou* cap, muted jade-teal and slate-brown official robe, holding a plain uninscribed wooden-and-brass compass/slip tray (zero ticks, letters, or numbers). Misty Jiangnan hill-and-river terrace. Distinct from `wang-anshi` (gaunter austere charcoal) and `sima-guang` (fuller burgundy historian). |

---

## Batch 2: 明清易代 (Late Ming & Early Qing Transition) — 4 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 5 | `li-zicheng.jpg` | 李自成 / Li Zicheng | Weathered hardened late-Ming peasant rebel commander (30s–40s), lean tanned resolute face, firm set mouth, stubbled dark moustache and brief chin beard, simple wrapped ochre-indigo felt northern riding hat/headcloth, worn dark leather-and-iron studded mail vest over dusty rust-brown padded coat. Arid Loess-plateau dust haze. Distinct from `chongzhen` (pale imperial silk) and `wu-sangui` (ornate Qing-frontier brigandine). |
| 6 | `chongzhen.jpg` | 崇禎帝 / Chongzhen Emperor | Exhausted earnest final Ming emperor Zhu Youjian (30s), noticeably pale lean tense face, dark circles beneath anxious eyes, thin neat dark moustache and brief chin beard, formal black Ming *yishanguan* imperial crown, sombre muted amber-ochre and dark slate-black plain imperial robe (dragon-free). Quiet cold twilight Beijing marble courtyard. Classroom-safe, dignified, zero suicide cues. Distinct from `zhu-yuanzhang` (craggy elder founder) and `yongle` (imposing thick-bearded monarch). |
| 7 | `nurhaci.jpg` | 努爾哈赤 / Nurhaci | Vigorous Jurchen military founder (50s–60s), strong square-broad weathered face, calm fierce determination, sculpted grey-flecked moustache and pointed beard, classic early-Manchu conical bronze-rimmed iron helmet with fur ear-trim and red horsehair tassel, heavy dark-steel-and-amber-ochre studded *brigandine* armour with sable shoulder cape. Wintry Liaodong snowy ridge haze. Distinct from `hong-taiji` (more imperial court silk/cap) and `temujin` (Mongol braids and wolf-fur mantle). |
| 8 | `hong-taiji.jpg` | 皇太極 / Hong Taiji | Astute stately Qing state-builder (40s–50s), fuller dignified oval-square face, composed strategic gaze, neat dark moustache and slim chin tuft, early-Qing imperial winter sable-trimmed domed court hat with modest pearl finial and crimson fringe, deep muted sapphire-blue and ochre-gold belted Manchu silk court robe with horse-hoof cuffs. Crisp Shengjing (Shenyang) palace dawn. Distinct from `nurhaci` (rugged steel helmet/armour) and `kangxi` (leaner later summer rattan hat). |

---

## Batch 3: 晚清危局與新政 (Second Opium War, Boxer Crisis & Late Qing) — 4 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 9 | `emperor-xianfeng.jpg` | 咸豐帝 / Xianfeng Emperor | Frail stressed mid-19th-century Qing emperor (late 20s), slender slightly gaunt pale face, tired anxious eyes, sparse thin dark moustache, Qing winter sable-trimmed imperial hat with crimson fringe, muted ochre-gold and deep plum-slate plain Qing court robe with horse-hoof cuffs. Overcast autumn Jehol/Beijing palace mist. Distinct from `emperor-guangxu` (even younger clean-shaven 20s reform emperor) and `kangxi` (vigorous seasoned 40s–50s). |
| 10 | `prince-gong.jpg` | 恭親王奕訢 / Prince Gong (Yixin) | Pragmatic composed Qing imperial prince & chief diplomat (30s–40s), sharp intelligent angular face, calm steady gaze, thin neat dark moustache (clean-shaven cheeks), formal dark-blue-buttoned Qing winter official hat with sable rim and crimson fringe, understated deep navy-indigo and muted bronze silk court robe with plain jacket. Quiet overcast Beijing Zongli Yamen courtyard. Distinct from `li-hongzhang` (elder white-bearded diplomat) and `emperor-xianfeng` (frail ochre-gold imperial robe). |
| 11 | `empress-dowager-cixi.jpg` | 慈禧太后 / Empress Dowager Cixi | Commanding elder late-Qing ruler (60s), poised firm mature oval face, composed watchful eyes, hair styled neatly in traditional Manchu *liangbatou* (two-handled flat headdress) adorned with muted jade-and-pearl hairpins (subtle, zero text), deep muted plum-burgundy and antique-gold embroidered Manchu court robe with dark satin collar and wide sleeves. Shadowed warm lantern-lit Forbidden City hall. Unmistakably distinct from every Qing official and emperor. |
| 12 | `emperor-guangxu.jpg` | 光緒帝 / Guangxu Emperor | Earnest sensitive young late-Qing emperor (mid-20s), slender refined youthful oval face, **completely clean-shaven**, hopeful yet weighed-down eyes, Qing imperial woven summer conical court hat with crimson tassel, muted bright ochre-yellow and slate-blue plain imperial court robe with horse-hoof cuffs. Soft overcast Beijing courtyard daylight. Unmistakably younger and cleaner-cut than `emperor-xianfeng` (weary thin moustache) and `kangxi` (mature 40s–50s bearded ruler). |
