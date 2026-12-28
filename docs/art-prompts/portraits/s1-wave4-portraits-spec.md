GitHub branch and prompt-logging conventions: [`docs/art-prompts/README.md`](../README.md).

# Antigravity Portrait Generation Spec — S1 Wave 4 (22 portraits)

**Handoff for Antigravity**

- Commit portraits to branch `art/s1-wave4-portraits`. Never push to `main`.
- Save each file to `public/images/figures/<id>.jpg` using the exact filenames below.
- Log every verbatim prompt in `docs/art-prompts/portraits/s1-wave4-prompts-log.md`.
- Match the unified Hong Kong manhua (`港漫`) ink-wash style already used for the 36 portraits in [`s1-portraits-spec.md`](./s1-portraits-spec.md), the 14 refresh portraits in [`s1-existing-14-portraits-spec.md`](./s1-existing-14-portraits-spec.md), the 30 Wave 2 portraits in [`s1-wave2-portraits-spec.md`](./s1-wave2-portraits-spec.md), and the 21 Wave 3 portraits in [`s1-wave3-portraits-spec.md`](./s1-wave3-portraits-spec.md).

## Technical contract

- **Size:** `480×600` px, 4:5 vertical portrait
- **Format:** RGB JPG, quality ~90
- **Path:** `public/images/figures/<id>.jpg`
- **Zero text, watermarks, or borders.** No Chinese characters, English labels, seals, or writing on maps, scrolls, bamboo slips, banners, coins, or tablets.

## Wave 4 S1 Event-to-Figure table

| S1 event / topic | Figures in this wave | Visual job |
| --- | --- | --- |
| 牧野之戰／商朝滅亡 | 商紂王 | Last Shang king; distinct from 武丁, 婦好, and 周武王 |
| 姜太公輔周／受封於齊 | 姜子牙（姜尚） | Elderly Zhou ally; distinct from 商紂王 and 周武王 |
| 城濮之戰／春秋五霸 | 晉文公（重耳） | Jin hegemon after Chengpu; distinct from 齊桓公 |
| 楚國北上爭霸 | 楚成王 | Southern rival king; distinct from 晉文公 |
| 完璧歸趙／澠池之會／將相和 | 藺相如 | Zhao civil minister; distinct from 廉頗 |
| 長平初戰／負荊請罪 | 廉頗 | Veteran Zhao general; distinct from 藺相如 and 趙括 |
| 長平之戰 | 白起 | Qin commander; distinct from 趙括 |
| 紙上談兵 | 趙括 | Younger Zhao commander; distinct from 廉頗 and 白起 |
| 背水一戰／垓下之戰 | 韓信 | Han field commander; distinct from 劉邦 and 項羽 |
| 獨尊儒術 | 董仲舒 | Western Han Confucian scholar; distinct from 司馬遷 and 漢武帝 |
| 《史記》 | 司馬遷 | Court historian; distinct from 董仲舒 |
| 王莽建新與改制 | 王莽 | Xin founder; distinct from 漢光武帝 |
| 光武中興 | 漢光武帝（劉秀） | Eastern Han restorer; distinct from 王莽 |
| 聞雞起舞／中流擊楫 | 祖逖 | Eastern Jin northern-expedition commander |
| 精算圓周率 | 祖沖之 | Southern mathematician-astronomer; distinct from 賈思勰 |
| 《齊民要術》 | 賈思勰 | Northern agronomist; distinct from 祖沖之 |
| 太原起兵／建立唐朝 | 唐高祖（李淵） | Tang founder; distinct from 唐太宗 |
| 房謀杜斷 | 房玄齡 | Zhenguan planner; distinct from 杜如晦 and 魏徵 |
| 房謀杜斷 | 杜如晦 | Zhenguan decision-maker; distinct from 房玄齡 |
| 六次東渡日本 | 鑑真 | Tang monk of the Japan crossing; distinct from 義淨 and 玄奘 |
| 盛唐氣象／詩仙 | 李白 | High Tang poet; distinct from 杜甫 |
| 安史詩史／詩聖 | 杜甫 | Poet of the rebellion years; distinct from 李白 |

## Shared Art Style (Apply to Every Portrait)

- **Style:** Traditional Hong Kong manhua (港漫) historical comic illustration — bold, crisp black ink brushwork linework with expressive hatching, dramatic ink-wash shading, and a muted, painterly historical colour palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade).
- **Framing:** Head-and-shoulders to chest-up three-quarter portrait, centred with headroom, facing slightly left or right.
- **Background:** Simple atmospheric painterly backdrop matching their setting (palace interior, misty mountains, battlefield haze, riverbank, academy hall, sea-route haze, Tang court, etc.) — uncluttered so the silhouette reads clearly at thumbnail size.
- **Strict Rules:**
  - **NO text, NO Chinese characters, NO English labels, NO watermarks, NO borders or frames.**
  - Maps, scrolls, bamboo slips, banners, coins, and tablets must stay blank of writing, seals, and symbols.
  - **Visual distinction:** Every character must have a clearly distinct face shape, age, facial hair, headgear, and robe/armour colour so no two figures in the same era look like the same person.
  - Keep each figure a **single solo portrait**. Extra soldiers, courtiers, or disciples in the background make thumbnail faces unreadable.
  - Do not copy existing S1 portraits. 武丁, 婦好, 周武王, 齊桓公, 劉邦, 項羽, 漢武帝, 唐太宗, 魏徵, 唐玄宗, 義淨, and 玄奘 already have canonical faces or earlier specs.

---

## Batch 1: 史前至夏商周 (Prehistoric, Xia, Shang & Zhou) — 8 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 1 | `king-zhou-shang.jpg` | 商紂王 / King Zhou of Shang | Last Shang king (40s), heavy square face, short dark beard, tall late-Shang bronze-era headdress richer than 武丁’s, deep crimson-and-bronze ceremonial robe. Dark palace firelight, not oracle-pit daylight. Distinct from 姜子牙 (elderly Zhou ally) and from 周武王 (navy battle gear, dawn mist). Classroom-safe, no gore. |
| 2 | `jiang-ziya.jpg` | 姜子牙（姜尚） / Jiang Ziya (Jiang Shang) | Elderly Zhou ally (70s), long white beard, weathered narrow face, simple pale Zhou cap rather than a Shang bronze crown, muted ivory-and-slate travelling robe, holding a blank command baton. Wei-valley dusk. Distinct from 商紂王 (younger, crimson Shang crown) and from 周武王 (middle-aged, helmet and red cloak). |
| 3 | `duke-wen-jin.jpg` | 晉文公（重耳） / Duke Wen of Jin (Chong’er) | Spring & Autumn Jin hegemon (50s), long exile-hardened face, neat grey-streaked beard, Jin ducal cap, deep teal-and-bronze robes. Chengpu highland haze. Distinct from 齊桓公 (broader, burgundy-gold) and from 楚成王. |
| 4 | `king-cheng-chu.jpg` | 楚成王 / King Cheng of Chu | Southern Chu king (40s), broader sun-warmed face, shorter black beard, Chu royal cap with southern bronze fittings, vermilion-and-ink Chu robes. Yangzi-north campaign dusk. Distinct from 晉文公: younger, warmer palette, no Jin teal. |
| 5 | `lin-xiangru.jpg` | 藺相如 / Lin Xiangru | Zhao civil minister (40s), lean composed face, light neat beard, dark Zhao official cap, slate-blue court robes, holding a blank jade-like disc with no carving or writing. Qin-Zhao court tension. Distinct from 廉頗 (armoured general). |
| 6 | `lian-po.jpg` | 廉頗 / Lian Po | Veteran Zhao general (50s–60s), square weathered face, full grey beard, Zhao iron helmet, dark lamellar, ochre frontier cloak. Changping ridge haze. Distinct from 藺相如 (civil cap, no helmet) and from 趙括 (much younger). |
| 7 | `bai-qi.jpg` | 白起 / Bai Qi | Qin commander (40s–50s), hard angular face, short dark beard, Qin iron helmet, charcoal-and-black lamellar. Changping supply-road dusk. Distinct from 趙括 and from 商鞅 / 秦孝公 court dress. Classroom-safe, no gore. |
| 8 | `zhao-kuo.jpg` | 趙括 / Zhao Kuo | Younger Zhao commander (30s), smoother narrower face, light moustache, newer Zhao helmet, brighter teal-and-bronze armour, holding a blank bamboo slip with no writing. Distinct from 廉頗 (older, grey beard, heavier armour) and from 白起 (Qin black iron). |

---

## Batch 2: 秦漢 (Qin & Han) — 5 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 9 | `han-xin.jpg` | 韓信 / Han Xin | Han field commander (30s), lean intense face, light beard, Han officer helmet, dark teal-and-iron armour, river-campaign cloak. Jingxing or Gaixia dusk. Distinct from 劉邦 (cap and red robe) and from 項羽 (crimson headband, scarlet cape). |
| 10 | `dong-zhongshu.jpg` | 董仲舒 / Dong Zhongshu | Western Han Confucian scholar (50s), calm lined scholar’s face, neat grey beard, tall dark scholar cap, muted brown-and-cream robes, holding a blank bamboo classic. Chang’an academy hall. Distinct from 司馬遷 and from 漢武帝 (mianguan, imperial robes). |
| 11 | `sima-qian.jpg` | 司馬遷 / Sima Qian | Court historian (40s), narrower thoughtful face, short dark beard, simpler Han official cap, ink-blue-and-ash robes, holding a blank writing slip. Archive lamplight. Distinct from 董仲舒: younger, less grey, historian rather than academy teacher. |
| 12 | `wang-mang.jpg` | 王莽 / Wang Mang | Xin founder (50s), pale controlled face, thin neat beard, ornate late-Western-Han / Xin cap, dark purple-and-black reform-court robes. Chang’an hall, colder light. Distinct from 漢光武帝. |
| 13 | `emperor-guangwu-han.jpg` | 漢光武帝（劉秀） / Emperor Guangwu of Han (Liu Xiu) | Eastern Han restorer (30s–40s), firmer open face, short dark beard, Han imperial cap quieter than 漢武帝’s gold-embroidered look, muted crimson-and-black restoration robes. Luoyang dawn. Distinct from 王莽 (older, colder purple-black) and from 漢武帝. |

---

## Batch 3: 三國兩晉南北朝 (Three Kingdoms, Jin & Northern and Southern Dynasties) — 3 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 14 | `zu-ti.jpg` | 祖逖 / Zu Ti | Eastern Jin commander (40s), weathered determined face, short dark beard, Jin field cap, ash-brown-and-iron travelling armour, river wind. Yangzi crossing haze. Distinct from 晉元帝 (court founder) and from 王導. |
| 15 | `zu-chongzhi.jpg` | 祖沖之 / Zu Chongzhi | Southern mathematician-astronomer (40s–50s), fine scholarly face, neat short beard, southern official cap, muted jade-and-ink robes, holding a blank circular instrument with no markings. Jiankang study light. Distinct from 賈思勰. |
| 16 | `jia-sixie.jpg` | 賈思勰 / Jia Sixie | Northern agronomist (40s–50s), broader outdoor face, short practical beard, simple northern official cap, ochre-and-hemp-brown robes, holding a blank farm tally. Northern fields after harvest. Distinct from 祖沖之 (southern scholar, indoor light) and from 北魏孝文帝. |

---

## Batch 4: 隋唐 (Sui & Tang) — 6 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 17 | `li-yuan.jpg` | 唐高祖（李淵） / Emperor Gaozu of Tang (Li Yuan) | Tang founder (50s), heavier mature face, full dark-grey beard, early Tang imperial cap, muted crimson-and-gold founding robes quieter than 唐太宗’s yellow. Chang’an after the Taiyuan rising. Distinct from 唐太宗 (younger, golden-yellow, stronger brow). |
| 18 | `fang-xuanling.jpg` | 房玄齡 / Fang Xuanling | Zhenguan chancellor (50s), long planning face, neat grey beard, Tang black *futou*, muted crimson official robe, holding an ivory court tablet. Chang’an hall. Distinct from 杜如晦 and from 魏徵 (firmer remonstrating look, crimson robe already specified). |
| 19 | `du-ruhui.jpg` | 杜如晦 / Du Ruhui | Younger Zhenguan chancellor (40s), shorter firmer face, short dark beard, Tang *futou*, darker teal-crimson official robe, holding a court tablet. Distinct from 房玄齡: younger, less grey, more decisive than planning. |
| 20 | `jianzhen.jpg` | 鑑真 / Jianzhen | Tang monk of the Japan crossing (50s–60s), shaved head, travel-worn calm face, saffron-and-rust *kasaya* with a sea-cloak. East China Sea haze. Distinct from 義淨 (younger sea pilgrim) and from 玄奘 (desert pack). |
| 21 | `li-bai.jpg` | 李白 / Li Bai | High Tang poet (40s), lively open face, light beard, soft scholar cap, pale wine-and-moonlight robes, no writing on any cup or scroll. Chang’an night or mountain travel. Distinct from 杜甫. |
| 22 | `du-fu.jpg` | 杜甫 / Du Fu | Poet of the rebellion years (40s–50s), thinner careworn face, greyer beard, worn scholar cap, ash-brown-and-ink robes. Chang’an wartime dusk. Distinct from 李白: older-looking, quieter palette, less festive. |

---

## Distinction checklist (same event)

- 姜子牙 ≠ 商紂王: elderly white-bearded Zhou ally / last Shang king in crimson bronze-era crown.
- 晉文公 ≠ 楚成王: exile-hardened Jin hegemon in teal / younger southern Chu king in vermilion.
- 藺相如 ≠ 廉頗: civil minister with blank disc / veteran general in helmet.
- 白起 ≠ 趙括: Qin black-iron commander / younger Zhao commander with a blank slip.
- 廉頗 ≠ 趙括: grey-bearded veteran / younger replacement commander.
- 董仲舒 ≠ 司馬遷: older academy scholar / younger court historian.
- 王莽 ≠ 漢光武帝: colder Xin founder / firmer Luoyang restorer.
- 祖沖之 ≠ 賈思勰: southern indoor astronomer / northern field agronomist.
- 唐高祖 ≠ 房玄齡 ≠ 杜如晦: founding emperor / older planning chancellor / younger deciding chancellor.
- 李白 ≠ 杜甫: lively High Tang poet / careworn rebellion-era poet.

Also keep 商紂王 distinct from 武丁 and 周武王, 晉文公 distinct from 齊桓公, 韓信 distinct from 劉邦 and 項羽, 董仲舒 and 司馬遷 distinct from 漢武帝, 漢光武帝 distinct from 漢武帝, 祖逖 distinct from 晉元帝, 賈思勰 distinct from 北魏孝文帝, 唐高祖 distinct from 唐太宗, 房玄齡 and 杜如晦 distinct from 魏徵, and 鑑真 distinct from 義淨 and 玄奘.

## Prompt-log reminder

For each generated file, record filename, date (HKT), generator/model, and the exact verbatim prompt in `docs/art-prompts/portraits/s1-wave4-prompts-log.md`.
