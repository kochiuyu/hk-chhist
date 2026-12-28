GitHub branch and prompt-logging conventions: [`docs/art-prompts/README.md`](../README.md).

# Antigravity Portrait Generation Spec — S1 Wave 2 (30 portraits)

**Handoff for Antigravity**

- Commit portraits to branch `art/s1-wave2-portraits`. Never push to `main`.
- Save each file to `public/images/figures/<id>.jpg` using the exact filenames below.
- Log every verbatim prompt in `docs/art-prompts/portraits/s1-wave2-prompts-log.md`.
- Match the unified Hong Kong manhua (`港漫`) ink-wash style already used for the 36 portraits in [`s1-portraits-spec.md`](./s1-portraits-spec.md) and the 14 refresh portraits in [`s1-existing-14-portraits-spec.md`](./s1-existing-14-portraits-spec.md).

## Technical contract

- **Size:** `480×600` px, 4:5 vertical portrait
- **Format:** RGB JPG, quality ~90
- **Path:** `public/images/figures/<id>.jpg`
- **Zero text, watermarks, or borders.** No Chinese characters, English labels, seals, or writing on maps, scrolls, bamboo slips, banners, coins, or tablets.

## Wave 2 S1 Event-to-Figure table

| S1 event / topic | Figures in this wave | Visual job |
| --- | --- | --- |
| 盤庚遷殷 | 盤庚 | Shang king of a capital move; distinct from 武丁 |
| 烽火戲諸侯／犬戎破鎬京 | 周幽王 | Last Western Zhou king; succession crisis and Haojing’s fall |
| 平王東遷洛邑 | 周平王 | Eastern Zhou king of the move to Luoyi |
| 吳越爭霸 | 勾踐、吳王夫差 | Yue king after hardship vs proud Wu king |
| 百家爭鳴 | 孔子、孟子、墨子 | Teacher / travelling Confucian / austere Mohist |
| 都江堰 | 李冰 | Qin Shu governor and hydraulic engineer |
| 北擊匈奴／直道 | 蒙恬 | Qin northern commander |
| 大澤鄉起義 | 陳勝、吳廣 | Two conscript leaders, not one face |
| 昭君出塞與漢匈和親 | 漢元帝、王昭君 | Han emperor in court vs palace woman leaving Chang’an |
| 渾天儀／地動儀 | 張衡 | Eastern Han scholar-official and instrument maker |
| 東晉立國／王與馬共天下 | 王導、晉元帝 | Langya minister vs founding Jin emperor |
| 蘭亭雅集 | 王羲之 | Eastern Jin calligrapher-official |
| 辭彭澤令／田園詩 | 陶淵明 | Late Eastern Jin retired poet |
| 淝水之戰 | 苻堅、謝安 | Former Qin ruler vs Eastern Jin chief minister |
| 曇曜五窟 | 曇曜 | Northern Wei monk-official |
| 北魏統一北方 | 北魏太武帝 | Tuoba emperor who united the north |
| 開皇之治／隋滅陳 | 隋文帝、高熲、陳後主 | Founding Sui emperor / Sui minister / last Chen emperor |
| 武周與武周宰相 | 武則天、狄仁傑 | Female emperor vs older chancellor |
| 關中起兵 | 平陽公主 | Tang princess who led troops |
| 廣州海路與屯門 | 賈耽 | Tang chancellor-geographer |

## Shared Art Style (Apply to Every Portrait)

- **Style:** Traditional Hong Kong manhua (港漫) historical comic illustration — bold, crisp black ink brushwork linework with expressive hatching, dramatic ink-wash shading, and a muted, painterly historical colour palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade).
- **Framing:** Head-and-shoulders to chest-up three-quarter portrait, centred with headroom, facing slightly left or right.
- **Background:** Simple atmospheric painterly backdrop matching their setting (palace interior, misty mountains, battlefield haze, riverbank, canal works, cave cliff, sea-route haze, etc.) — uncluttered so the silhouette reads clearly at thumbnail size.
- **Strict Rules:**
  - **NO text, NO Chinese characters, NO English labels, NO watermarks, NO borders or frames.**
  - Maps, scrolls, bamboo slips, banners, coins, and tablets must stay blank of writing, seals, and symbols.
  - **Visual distinction:** Every character must have a clearly distinct face shape, age, facial hair, headgear, and robe/armour colour so no two figures in the same era look like the same person.
  - Keep each figure a **single solo portrait**. Extra soldiers, courtiers, or disciples in the background make thumbnail faces unreadable.
  - Do not copy existing S1 portraits. 武丁, 周武王, 周公, 周成王, 齊桓公, 管仲, 漢武帝, 北魏孝文帝, 馮太后, 隋煬帝, 唐太宗, 魏徵, and 文成公主 already have canonical faces.

---

## Batch 1: 史前至夏商周 (Prehistoric, Xia, Shang & Zhou) — 9 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 1 | `pan-geng.jpg` | 盤庚 / Pan Geng | Mature Shang king (40s–50s), long oval face, short dark beard with a few grey strands, tall archaic Shang headdress simpler than 武丁’s, muted ochre-and-ink ceremonial robe. River-mist and a distant walled settlement behind him. Distinct from 武丁 (square jaw, bronze firelight, oracle-bone mood): 盤庚 reads as a king persuading people to move, not a divining war-king. |
| 2 | `king-you-zhou.jpg` | 周幽王 / King You of Zhou | Late Western Zhou king (30s–40s), tense narrow eyes, thin impatient mouth, neat dark moustache, tall Zhou *mian* crown with hanging beads, deep crimson-and-black royal robes. Night palace haze and a distant unlit beacon hill. Proud, isolated, unsettled. Distinct from 周平王 and from 周成王 (young, earnest, warm palace light). |
| 3 | `king-ping-zhou.jpg` | 周平王 / King Ping of Zhou | Younger Eastern Zhou king (late 20s / early 30s), clean-shaven or very light moustache, weary but composed eyes, simpler travel-worn Zhou royal cap, muted jade-and-cream robes with a dusty travelling cloak. Luoyi river valley and pale dawn behind him. Distinct from 周幽王: no crimson night-palace grandeur, no tense glare, younger and more travel-worn. |
| 4 | `goujian.jpg` | 勾踐 / Goujian | Lean Yue king (30s–40s), weathered southern face, short dark beard, practical Yue bronze-and-leather cap rather than a Central Plains *mian*, dark teal-and-ochre Yue robes. River-and-reed haze of the lower Yangzi. Determined, restrained. Distinct from 吳王夫差. |
| 5 | `fuchai.jpg` | 吳王夫差 / King Fuchai of Wu | Proud Wu king (30s), broader handsome face, well-groomed dark beard, ornate Wu royal cap with pale ribbons, rich indigo-and-gold Wu brocade. Lake-and-palace dusk behind him. Confident, almost careless. Distinct from 勾踐: richer dress, fuller beard, no hardship-weathered look. |
| 6 | `confucius.jpg` | 孔子 / Confucius | Older Spring and Autumn teacher (60s), high forehead, long grey-white beard, simple dark scholar cap, muted brown-and-cream travelling robes, holding a blank bamboo slip bundle. Lu roadside or modest hall. Calm, grave. Distinct from 孟子 and 墨子. |
| 7 | `mencius.jpg` | 孟子 / Mencius | Warring States Confucian (50s), rounder earnest face, shorter grey-streaked beard, tall pale scholar cap, slate-blue travelling robes. Court-gate or roadside audience haze. Upright, persuasive. Distinct from 孔子 (older, longer white beard, darker robes) and 墨子. |
| 8 | `mozi.jpg` | 墨子 / Mozi | Austere Mohist founder (40s–50s), lean sun-browned face, short practical beard, plain cloth head-wrap rather than a scholar cap, coarse dark-brown and undyed hemp robes, a blank wooden measuring rod or simple tool at the chest. Workshop or city-wall dusk. Distinct from both Confucians: no silk scholar dress, no long flowing beard. |
| 9 | `li-bing.jpg` | 李冰 / Li Bing | Qin governor of Shu (40s–50s), practical weathered face, short dark beard, black Qin official cap, muted teal-grey field robes, holding a blank bamboo tally and a wooden surveying staff. Min River gorge and stone weir haze. Distinct from 史祿 (already specified as Lingqu engineer) and from court Legalists. |

---

## Batch 2: 秦漢 (Qin & Han) — 6 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 10 | `meng-tian.jpg` | 蒙恬 / Meng Tian | Veteran Qin northern commander (40s), square weathered face, short dark beard, bronze Qin helmet, dark iron lamellar armour, ochre frontier cloak. Great Wall ridge and cold northern sky. Distinct from 任囂 (older, Lingnan) and 樊噲 (Chu, rougher). |
| 11 | `chen-sheng.jpg` | 陳勝 / Chen Sheng | Conscript leader (late 20s / early 30s), lean intense face, short stubble, rain-damp dark hair under a coarse cloth wrap, patched brown-and-ash labourer’s tunic with a simple leather belt. Muddy Dazexiang rain and reed marsh. Resolute, urgent. Distinct from 吳廣. |
| 12 | `wu-guang.jpg` | 吳廣 / Wu Guang | Fellow conscript commander (30s), broader square face, thicker brows, heavier stubble, darker rain cloak over a rust-brown tunic, wooden staff or blank tally in hand. Same rain-marsh setting, different silhouette. Distinct from 陳勝: heavier build, fuller beard shadow, less of a lone speaker’s intensity. |
| 13 | `emperor-yuan-han.jpg` | 漢元帝 / Emperor Yuan of Han | Western Han emperor (40s), milder oval face, neat short beard, Han *mianguan* with jade tassels, black-and-vermilion court robes quieter than 漢武帝’s. Chang’an hall interior. Reserved, scholarly. Distinct from 漢武帝 (sharper, more commanding) and from 王昭君. |
| 14 | `wang-zhaojun.jpg` | 王昭君 / Wang Zhaojun | Young Han palace woman (late teens / early 20s), serene oval face, high Han chignon with simple gold pins, layered pale-rose and indigo Han *shenyi* with a travelling fur-trim cloak. Northern road and pale steppe sky. Distinct from 漢元帝 and from 文成公主 (Tang floral hair, turquoise-coral dress). |
| 15 | `zhang-heng.jpg` | 張衡 / Zhang Heng | Eastern Han scholar-official (50s), thoughtful lined face, neat grey-streaked beard, black gauze *jinxian guan*, muted plum-and-grey official robes, holding a small blank bronze armillary ring or instrument part. Observatory dusk. Distinct from 蔡倫 (paper, gentler face). |

---

## Batch 3: 三國兩晉南北朝 (Three Kingdoms, Jin & Northern and Southern Dynasties) — 8 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 16 | `wang-dao.jpg` | 王導 / Wang Dao | Eastern Jin chief minister (40s–50s), refined long face, neat dark beard, tall Jin official cap, pale celadon-and-ink silk robes, holding a blank court tablet. Jiankang hall and river haze. Distinct from 晉元帝. |
| 17 | `emperor-yuan-jin.jpg` | 晉元帝（司馬睿） / Emperor Yuan of Jin (Sima Rui) | Founding Eastern Jin emperor (40s), narrower anxious-noble face, light moustache, Jin imperial cap, dark crimson-and-gold court robes. Jiankang palace. Weary, dependent on great families. Distinct from 王導: imperial dress, no minister’s tablet, more guarded expression. |
| 18 | `wang-xizhi.jpg` | 王羲之 / Wang Xizhi | Eastern Jin calligrapher-official (40s–50s), elegant lean face, light neat beard, *lun-jin* scholar cap, pale ink-blue silk robes, holding a blank brush. Orchid-pavilion garden haze. Distinct from 陶淵明 and from 王導 (court minister, official cap). |
| 19 | `tao-yuanming.jpg` | 陶淵明 / Tao Yuanming | Late Eastern Jin retired poet (50s), weathered gentle face, sparse grey beard, simple cloth head-wrap, undyed hemp-and-ochre rural robes, a blank wine cup or chrysanthemum sprig. Thatched-roof and field haze. Distinct from 王羲之: no silk scholar elegance, no brush, rustic silhouette. |
| 20 | `fu-jian.jpg` | 苻堅 / Fu Jian | Former Qin ruler (40s), strong northern face, full dark beard, Di/Former Qin royal cap with fur-trim rather than a Jin *lun-jin*, deep ochre-and-iron royal armour-robe. Northern camp haze. Ambitious, heavy. Distinct from 謝安. |
| 21 | `xie-an.jpg` | 謝安 / Xie An | Eastern Jin chief minister (50s–60s), calm oval face, neat grey beard, pale Jin scholar-official cap, white-and-celadon court robes, holding a blank chess-like game piece or court tablet. Jiankang hall, not a battlefield. Distinct from 苻堅: no armour, no fur-trim, older and quieter. Do not show him as a field general. |
| 22 | `tanyao.jpg` | 曇曜 / Tanyao | Northern Wei monk-official (50s), shaved head, calm heavy-lidded eyes, saffron-and-rust *kasaya* over grey under-robe. Yungang cliff and cave-mouth dusk. Distinct from 玄奘 (travel pack, desert) and from 北魏太武帝. |
| 23 | `taiwu.jpg` | 北魏太武帝 / Emperor Taiwu of Northern Wei | Tuoba emperor (30s–40s), strong steppe-northern face, short dark beard, Northern Wei imperial cap with fur or gold ornaments, dark iron-and-crimson royal armour-robe. Pingcheng plateau haze. Distinct from 曇曜 and from 北魏孝文帝 (younger, Han-style reform dress). |

---

## Batch 4: 隋唐 (Sui & Tang) — 7 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 24 | `emperor-wen-sui.jpg` | 隋文帝 / Emperor Wen of Sui | Founding Sui emperor (50s), broad sober face, neat grey-streaked beard, Sui imperial cap, muted ochre-and-dark-blue court robes. Daxing hall. Austere, administrative. Distinct from 隋煬帝 (flamboyant gold-purple) and from 高熲 / 陳後主. |
| 25 | `gao-jiong.jpg` | 高熲 / Gao Jiong | Sui founding minister (50s), lean planning face, short grey beard, black Sui *futou*, slate-and-olive official robes, holding a blank architectural plan. Capital-works haze. Distinct from 隋文帝 (imperial cap) and 宇文愷 (architect with rolled blueprint; 高熲 is a chancellor-planner, darker official dress). |
| 26 | `chen-houzhu.jpg` | 陳後主 / Last emperor of Chen | Last Chen emperor (30s), softer handsome face, light moustache, ornate southern imperial cap, pale silk robes with too-rich trim. Jiankang palace dusk. Uneasy, decorative. Distinct from 隋文帝: younger, softer, southern silk, no founding-emperor austerity. |
| 27 | `wu-zetian.jpg` | 武則天（武后） / Wu Zetian (Empress Wu) | Female emperor (60s), strong lined face, high imperial chignon with gold ornaments, imperial yellow-and-crimson robes. Luoyang hall. Commanding. Distinct from 馮太后 (Northern Wei phoenix crown) and from 狄仁傑. |
| 28 | `di-renjie.jpg` | 狄仁傑 / Di Renjie | Tang chancellor (60s–70s), long lined face, long white beard, Tang black *futou*, crimson official round-collar robe, holding an ivory court tablet. Distinct from 魏徵 (sterner remonstrance frown, shorter grey beard) and from 武則天. |
| 29 | `princess-pingyang.jpg` | 平陽公主 / Princess Pingyang | Tang princess-commander (20s–30s), resolute face, practical high knot with a simple gold pin, light lamellar armour over a crimson Tang riding robe. Guanzhong hills. Distinct from 文成公主 (diplomatic silk dress, floral ornaments, no armour). |
| 30 | `jia-dan.jpg` | 賈耽 / Jia Dan | Tang chancellor-geographer (60s–70s), scholarly lined face, white beard, Tang *futou*, muted indigo official robes, holding a blank rolled map. Pearl River estuary haze. Distinct from 狄仁傑 (crimson chancellor robe, court tablet, no map). |

---

## Distinction checklist (same event)

- 周幽王 ≠ 周平王: tense crimson night-palace king / younger travel-worn king of the eastern move.
- 勾踐 ≠ 吳王夫差: weathered teal Yue king / proud indigo-gold Wu king.
- 孔子 ≠ 孟子 ≠ 墨子: old white-bearded teacher / persuasive blue-robed traveller / austere hemp-clad Mohist.
- 陳勝 ≠ 吳廣: lean rain-soaked speaker / heavier stubble-faced fellow commander.
- 漢元帝 ≠ 王昭君: *mianguan* emperor in Chang’an / young palace woman on the northern road.
- 王導 ≠ 晉元帝: celadon minister with tablet / crimson founding emperor.
- 苻堅 ≠ 謝安: fur-trim northern royal armour / quiet white-robed Jin minister.
- 王羲之 ≠ 陶淵明: silk calligrapher with brush / rustic retired poet.
- 曇曜 ≠ 北魏太武帝: shaved-head *kasaya* monk / Tuoba emperor in armour-robe.
- 隋文帝 ≠ 高熲 ≠ 陳後主: austere founding emperor / *futou* minister with a plan / younger southern silk emperor.
- 武則天 ≠ 狄仁傑: imperial female ruler / white-bearded Tang chancellor.

Also keep 盤庚 distinct from 武丁, 李冰 distinct from 史祿, 蒙恬 distinct from other Qin generals, 張衡 distinct from 蔡倫, 平陽公主 distinct from 文成公主, and 賈耽 distinct from 狄仁傑.

## Prompt-log reminder

For each generated file, record filename, date (HKT), generator/model, and the exact verbatim prompt in `docs/art-prompts/portraits/s1-wave2-prompts-log.md`.
