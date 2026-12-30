GitHub branch and prompt-logging conventions: [`docs/art-prompts/README.md`](../README.md).

# Antigravity Portrait Generation Spec — S2 Portraits (38 portraits)

**Handoff for Antigravity**

- Commit portraits to branch `art/s2-portraits` (branched from latest `origin/main`). Never push to `main` and never merge.
- Save each file to `public/images/figures/<id>.jpg` using the exact filenames below.
- Log every verbatim prompt in `docs/art-prompts/portraits/s2-prompts-log.md`.
- Match the unified Hong Kong manhua (`港漫`) ink-wash style already used across all 123 S1 portraits on `main` ([`s1-portraits-spec.md`](./s1-portraits-spec.md), [`s1-existing-14-portraits-spec.md`](./s1-existing-14-portraits-spec.md), [`s1-wave2-portraits-spec.md`](./s1-wave2-portraits-spec.md), [`s1-wave3-portraits-spec.md`](./s1-wave3-portraits-spec.md), and [`s1-wave4-portraits-spec.md`](./s1-wave4-portraits-spec.md)).

## Technical contract

- **Size:** `480×600` px, 4:5 vertical portrait
- **Format:** RGB baseline JPEG, quality ~90 (`progressive=False`)
- **Path:** `public/images/figures/<id>.jpg`
- **Zero text, watermarks, or borders.** No Chinese characters, English labels, seals, numerals, emblems, or writing on maps, scrolls, books, banners, coins, tablets, ships, or globes.

## S2 Event-to-Figure table

| S2 topic / event | Figures in this spec | Visual job |
| --- | --- | --- |
| 五代十國至北宋統一 (`five-dynasties-song-unification`) | 趙匡胤（宋太祖）, 後周世宗, 李煜, 錢俶 | Song founder vs Later Zhou martial reformer vs Southern Tang poet-king vs Wuyue pragmatist king |
| 北宋變法、黨爭與兩宋抗爭 (`song-politics-economy`) | 王安石, 岳飛, 范仲淹, 司馬光, 文天祥 | Reformer vs frontier-minded scholar-official vs conservative historian vs Song general vs loyalist poet-minister |
| 蒙古興起與元朝統治 (`yuan-governance`) | 忽必烈（元世祖）, 鐵木真, 耶律楚材, 郭守敬 | Steppe conqueror vs Yuan emperor vs Khitan statesman vs astronomer-hydraulic engineer |
| 明初集權與靖難之役 (`ming-autocracy`) | 朱元璋（明太祖）, 張士誠, 徐達, 建文帝 | Ming founder vs wealthy Jiangnan rival vs chief general vs youthful deposed grandson |
| 明代張弛、邊防與西學 (`ming-rise-fall`) | 鄭和, 明成祖（永樂帝）, 利瑪竇, 于謙, 戚繼光, 張居正 | Eunuch admiral vs martial emperor vs Jesuit scholar vs Beijing defender vs coastal/wall general vs Grand Secretary reformer |
| 清初多民族帝國鞏固 (`qing-multiethnic`) | 康熙帝, 乾隆帝, 吳三桂, 施琅, 雍正帝 | Three distinct Qing emperors across ages + Ming-to-Qing warlord + maritime admiral |
| 晚清內憂外患 (`qing-external-internal`) | 林則徐, 洪秀全, 李鴻章, 陳化成, 曾國藩, 鄧世昌 | Opium commissioner vs unshaved Taiping leader vs diplomat-statesman vs Wusong defender vs Xiang Army organizer vs Beiyang captain |
| 晚清維新與實業建設 (`late-qing-reforms`) | 康有為, 張之洞, 詹天佑, 梁啟超 | Older reformer vs Hubei Viceroy vs railway engineer vs young reform journalist |

## Shared Art Style (Apply to Every Portrait)

- **Style:** Traditional Hong Kong manhua (港漫) historical comic illustration — bold, crisp black ink brushwork linework with expressive hatching, dramatic ink-wash shading, and a muted, painterly historical colour palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade).
- **Framing:** Head-and-shoulders to chest-up three-quarter portrait, centred with clear headroom, facing slightly left or right.
- **Background:** Simple atmospheric painterly backdrop matching their era and setting (Kaifeng palace hall, northern frontier ridge, steppe wind, Yuan observatory, Ming imperial terrace, coastal sea mist, Humen haze, ironworks smoke, etc.) — uncluttered so the silhouette reads clearly at thumbnail size.
- **Strict Rules:**
  - **NO text, NO Chinese characters, NO English labels, NO watermarks, NO borders or frames.**
  - Maps, scrolls, books, globes, tablets, newspapers, and banners must stay completely blank of writing, seals, numerals, and modern emblems.
  - **Visual distinction:** Every character must have a clearly distinct face shape, age, facial hair, dynasty-accurate headgear/hairstyle, and robe/armour colour so no two figures in the same era look like the same person.
  - Keep each figure a **single solo portrait**. Avoid background crowds, soldiers, or courtiers that compete with the silhouette at thumbnail size.
  - Classroom-safe: no graphic blood or gore.

---

## Batch 1: 五代與宋 (Five Dynasties & Song) — 9 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 1 | `zhao-kuangyin.jpg` | 趙匡胤（宋太祖） / Zhao Kuangyin (Song Taizu) | Founding Northern Song emperor (40s), broad resolute martial face, neat dark full beard, iconic Song imperial long-winged *zhanjiao futou* (`展腳襆頭`) or understated imperial cap, warm ochre-yellow dragon-free plain Song imperial round-collar robe (*panlingpao*) over pale inner collar. Dawn haze outside a Kaifeng camp-palace. Distinct from 後周世宗 (steel battle armour) and 司馬光 / 王安石 (civil robes). |
| 2 | `zhou-shizong.jpg` | 後周世宗 / Emperor Shizong of Later Zhou | Energetic martial ruler Chai Rong (30s), sharp intense eyes, firm jaw, short neatly trimmed black beard, Five Dynasties iron helmet with bronze rim or dark imperial battle cap, heavy dark-steel and crimson lamellar armour with shoulder cloak. Gaoping highland dusk. Distinct from 趙匡胤 (broader, yellow civil-imperial robe) and 岳飛 (brighter Song *shanwenjia* scales). |
| 3 | `li-yu.jpg` | 李煜 / Li Yu | Southern Tang poet-king (30s–40s), refined melancholic oval face, delicate arched brows, sparse slim moustache and short goatee, soft dark silk Five Dynasties scholar-king cap (no winged Song *futou*), flowing pale plum-and-ivory silk robes, holding a blank unfolded paper scroll. Mist over Jinling river pavilion. Distinct from 錢俶 (pragmatic olive-jade) and 趙匡胤 (martial founder). |
| 4 | `qian-chu.jpg` | 錢俶 / Qian Chu | Pragmatic final king of Wuyue (40s–50s), composed slightly fuller face, neat trimmed salt-and-pepper beard, dignified Wuyue royal black gauze cap with short rounded fins, muted celadon-jade and bronze silk robes with a plain jade belt clasp. Misty Hangzhou West Lake horizon. Distinct from 李煜 (melancholic pale plum, slim) and 趙匡胤 (imperial yellow). |
| 5 | `wang-anshi.jpg` | 王安石 / Wang Anshi | Determined Northern Song reformer (40s–50s), lean gaunt intense face, slightly weathered skin, unkempt sparse dark beard, dark Song long-winged *zhanjiao futou* (`展腳襆頭`), austere slate-grey-and-charcoal official robe with plain belt, holding a tied bundle of blank policy slips. Cool overcast Kaifeng secretariat light. Distinct from 司馬光 (broader calmer historian) and 范仲淹 (frontier-worn teal-ochre). |
| 6 | `yue-fei.jpg` | 岳飛 / Yue Fei | Iconic Southern Song general (30s), heroic square-jawed determined face, deep noble brows, clean-shaven or very light neat moustache, Song crested iron-and-bronze helmet, bright-steel-and-teal Song mountain-pattern *shanwenjia* (`山文甲`) armour with deep crimson commander cloak, hand resting on hilt. Misty Yangtze-north ridge haze. Classroom-safe, zero text or tattoos visible. Distinct from 後周世宗 (Five Dynasties dark steel) and 文天祥 (civil robes). |
| 7 | `fan-zhongyan.jpg` | 范仲淹 / Fan Zhongyan | Frontier-seasoned Northern Song scholar-official (50s), weathered noble angular face, neat grey-streaked beard, Song long-winged *futou* cap, deep muted indigo-and-ochre official robe with wool-lined travel collar hinting at Yanzhou border duty, holding a plain unlabelled ivory tablet (*hu*). Crisp northern dawn rampart haze. Distinct from 王安石 (gaunter grey austerity) and 司馬光 (warmer indoor scholarly library). |
| 8 | `sima-guang.jpg` | 司馬光 / Sima Guang | Upright Northern Song historian & conservative chancellor (50s–60s), broader calm thoughtful face, longer neatly groomed grey-white beard, Song long-winged *futou* cap, warm muted burgundy-brown official robe with cream inner collar, holding a thick bound blank manuscript volume. Quiet Luoyang lamplit archive backdrop. Distinct from 王安石 (leaner gaunt slate-grey) and 范仲淹 (border-wind indigo-ochre). |
| 9 | `wen-tianxiang.jpg` | 文天祥 / Wen Tianxiang | Unyielding late Southern Song loyalist minister & poet (40s), slender resolute face with quiet sorrow and steel in the eyes, neat dark beard touched with early grey, slightly windblown Song dark scholar cap (soft *futou* or simple gauze cap), muted ink-blue and tattered ochre cloak over faded crimson court lining, sea mist of the Pearl River estuary behind. Classroom-safe, no chains or gore. Distinct from 岳飛 (helmeted *shanwenjia*) and 李煜 (delicate soft plum robes). |

---

## Batch 2: 元 (Mongol Empire & Yuan) — 4 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 10 | `kublai.jpg` | 忽必烈（元世祖） / Kublai Khan (Yuan Shizu) | Founding Yuan emperor (50s–60s), broad solid mature face, dignified hooded eyes, neat white-flecked moustache and pointed chin beard, white-and-sable-trimmed Mongol imperial cap (*mahala* with understated pearl/gold finial, no text), warm ivory-white and muted gold *jisün* (`質孫服`) silk court robe with sable collar. Calm Dadu palace-terrace light. Distinct from 鐵木真 (fiercer steppe war helmet, darker beard). |
| 11 | `temujin.jpg` | 鐵木真 / Temujin | Unifier of the Mongol tribes (40s–50s), wind-bronzed rugged angular face, intense piercing gaze, sweeping dark reddish-brown-to-black moustache and forked beard, conical Mongol iron-and-leather lamellar helmet with fur earflaps and braided hair visible below, heavy dark bronze-brown leather-and-iron steppe lamellar armour with wolf-fur shoulder mantle. Sweeping windy grassland horizon. Distinct from 忽必烈 (older, imperial white-sable court *jisün*). |
| 12 | `yelu-chucai.jpg` | 耶律楚材 / Yelü Chucai | Tall Khitan statesman serving the Mongol court (40s–50s), dignified long oval face, calm wise eyes, remarkably long flowing black-and-silver beard reaching the chest, tall dark silk Liao/Jin-derived statesman cap, deep slate-blue and bronze-brown belted long robe with plain leather satchel strap, holding a blank rolled tax register. Crisp steppe-meets-wall morning haze. Distinct from 郭守敬 (compact Han astronomer, shorter beard) and 忽必烈 (broad imperial white robe). |
| 13 | `guo-shoujing.jpg` | 郭守敬 / Guo Shoujing | Yuan astronomer & hydraulic engineer (50s–60s), observant weathered Han scholarly face, neat medium salt-and-pepper beard, practical dark Yuan scholar cloth cap, muted ochre-olive and slate official robes, holding a plain uninscribed bronze circular sighting ring (zero degree ticks or digits). Starlit Dadu stone observatory terrace with faint canal mist behind. Distinct from 耶律楚材 (taller Khitan beard, slate robe) and 祖沖之 in S1 (older Yuan cap and practical engineering palette). |

---

## Batch 3: 明 (Ming) — 10 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 14 | `zhu-yuanzhang.jpg` | 朱元璋（明太祖） / Zhu Yuanzhang (Ming Taizu) | Founding Ming emperor (50s–60s), stern heavy craggy face, prominent square jaw and strong brow, austere grey-streaked full beard (naturalistic historical portrait, respectful and non-caricatured), black Ming *yishanguan* (`翼善冠`) imperial crown with upward rear tabs, deep golden-ochre Ming dragon-free plain imperial robe with dark crimson piping. Dramatic warm Nanjing palace dusk. Distinct from 明成祖 (broader martial black beard) and 建文帝 (youthful 20s). |
| 15 | `zhang-shicheng.jpg` | 張士誠 / Zhang Shicheng | Wealthy late-Yuan Jiangnan rebel ruler (40s), rounder shrewd merchant-turned-lord face, short dark trimmed beard, rich late-Yuan dark brocade cap with jade clasp (not a Ming imperial *yishanguan*), opulent muted plum-and-teal silk robe lined with light fur trim over hidden dark mail. Misty Pingjiang canal town haze. Distinct from 朱元璋 (austere golden imperial crag) and 徐達 (steel battlefield armour). |
| 16 | `xu-da.jpg` | 徐達 / Xu Da | Chief early-Ming general (40s–50s), composed broad dependable military face, steady dark eyes, neatly trimmed full dark beard, Ming bronze-rimmed iron helmet with crimson tassel, charcoal-iron-and-bronze brigandine armour over deep rust-red battle tunic. Northern campaign dust and distant city wall silhouette. Distinct from 戚繼光 (later coastal/wall officer, leaner moustache) and 張士誠 (civil-merchant silk). |
| 17 | `jianwen.jpg` | 建文帝 / Jianwen Emperor | Young Ming emperor Zhu Yunwen (early 20s), smooth clean-shaven earnest youthful face, gentle anxious eyes, tall black Ming *yishanguan* (`翼善冠`) imperial crown, muted bright-gold and pale jade-trimmed court robe. Soft warm Nanjing morning palace light. Unmistakably younger and gentler than 朱元璋 (craggy 50s–60s) and 明成祖 (broad martial 40s–50s). |
| 18 | `zheng-he.jpg` | 鄭和 / Zheng He | Ming navigator & grand eunuch-admiral (40s–50s), dignified calm commanding face, completely clean-shaven (historically accurate), sharp weathered eyes, ornate dark crimson-and-gold Ming tall eunuch/envoy court hat, richly tailored deep crimson-and-slate-jade ceremonial voyage robe with wide bronze-trimmed belt and cloak fluttering in sea breeze, holding a completely blank wooden-and-brass compass/scroll case. Misty harbour horizon. Distinct from 明成祖 (bearded imperial *yishanguan*) and 利瑪竇 (European Jesuit beard). |
| 19 | `yongle.jpg` | 明成祖（永樂帝） / Yongle Emperor (Ming Chengzu) | Ambitious Ming emperor Zhu Di (50s), broad powerful imposing face, resolute penetrating gaze, thick glossy sculpted black beard, black Ming *yishanguan* (`翼善冠`) crown, rich dark amber-gold and deep crimson imperial court robe with wide sable trim suggesting Beijing. Crisp golden dusk over northern palace eaves. Distinct from 朱元璋 (gaunter craggy greying jaw) and 建文帝 (youthful clean-shaven). |
| 20 | `matteo-ricci.jpg` | 利瑪竇 / Matteo Ricci | Italian Jesuit missionary-scholar in late Ming (40s–50s), unmistakably European features with slightly deeper-set eyes and prominent nose bridge, full curly-textured brown-and-silver beard and moustache, tall dark silk Ming literati *fangjin* (`方巾`) square cap, muted slate-indigo and plum Ming scholar *daopao* (`道袍`) wide-sleeved robe, holding a plain unlabelled wooden celestial/terrestrial globe (zero lines of text or letters). Warm quiet library daylight. Distinct from every Ming official and eunuch. |
| 21 | `yu-qian.jpg` | 于謙 / Yu Qian | Upright Ming Minister of War defending Beijing (50s), lean weathered resolute face, firm mouth, neat dark-grey beard, black Ming *wushamao* (`烏紗帽`) gauze official cap with horizontal wings, deep scarlet-vermilion Ming official robe with subtle dark cloak thrown over shoulders against northern wind. Overcast Beijing battlement dusk. Distinct from 張居正 (richer stern dark-burgundy Grand Secretary) and 戚繼光 (iron helmet). |
| 22 | `qi-jiguang.jpg` | 戚繼光 / Qi Jiguang | Celebrated Ming coastal & Great Wall general (40s–50s), crisp angular weathered face, alert commanding eyes, distinctive neat dark moustache and pointed beard, Ming peaked steel helmet with bronze rim, dark-blue-and-iron studded cloth brigandine (*bumianjia*) with ochre scarf and subtle crimson trim. Misty stone Great Wall watchtower and sea-wind horizon. Distinct from 徐達 (broader earlier-Ming dark armour) and 于謙 (civil *wushamao*). |
| 23 | `zhang-juzheng.jpg` | 張居正 / Zhang Juzheng | Commanding Ming Grand Secretary & reformer (50s), sharp handsome intense face, stern analytical brows, long finely groomed dark beard streaked with silver, formal black Ming *wushamao* (`烏紗帽`) cap, dignified deep crimson-burgundy Ming ministerial robe with jade belt ring, holding a plain tied blank fiscal ledger roll. Quiet shadowed Forbidden City secretariat light. Distinct from 于謙 (windblown weathered wartime defender) and 鄭和 (clean-shaven voyage admiral). |

---

## Batch 4: 清初盛世 (Early & High Qing) — 5 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 24 | `kangxi.jpg` | 康熙帝 / Kangxi Emperor | Long-reigning Qing emperor (40s–50s), lean intelligent watchful face, slightly subtle pockmark texture avoided or very understated for clean textbook style, slim dark moustache and neat chin beard, Qing braided queue visible behind shaved forehead under a woven rattan summer court hat with red silk tassel and plain pearl finial, warm ochre-gold imperial *jifu* (`吉服`) with horse-hoof cuffs (`馬蹄袖`). Clear sunlit northern palace terrace. Distinct from 雍正帝 (sharper narrower indigo winter hat) and 乾隆帝 (older silver-bearded fuller face). |
| 25 | `qianlong.jpg` | 乾隆帝 / Qianlong Emperor | Late High Qing emperor (60s–70s), fuller refined composed face, dignified slight smile, trimmed silver-white moustache and neatly combed chin beard, Qing formal summer or fur-trimmed winter court hat with crimson tassel, sumptuous warm amber-gold and muted sapphire-blue imperial robe with horse-hoof cuffs (`馬蹄袖`). Soft glowing palace pavilion sunset. Distinct from 康熙帝 (younger leaner) and 雍正帝 (intense narrower dark-indigo). |
| 26 | `wu-sangui.jpg` | 吳三桂 / Wu Sangui | Ming-to-Qing transition frontier warlord (50s), hardened broad face, wary calculating eyes, thick grizzled dark beard, Qing-era metal-rimmed battle helmet with fur trim (no Ming *wushamao*), ornate dark bronze-and-crimson studded heavy brigandine armour with fur cape over frontier tunic. Windy Shanhai Pass / Yunnan misty mountain backdrop. Distinct from 施琅 (weathered maritime steel-blue) and 陳化成 (elderly white-bearded late-Qing defender). |
| 27 | `shi-lang.jpg` | 施琅 / Shi Lang | Qing Fujian naval admiral (50s–60s), sun-darkened weathered coastal face, resolute squint against salt wind, sturdy grey-flecked beard, Qing conical dark iron naval helmet with modest crimson fringe, dark slate-indigo-and-bronze coastal brigandine armour and weathered navy sea cloak. Turbulent Taiwan Strait dawn haze. Distinct from 吳三桂 (crimson-bronze mountain warlord) and 鄧世昌 (late-Qing Western-cut navy uniform). |
| 28 | `yongzheng.jpg` | 雍正帝 / Yongzheng Emperor | Meticulous diligent Qing emperor (40s–50s), noticeably narrower sharper face than Kangxi or Qianlong, intense focused brows, thin sculpted dark moustache and slim chin tuft, Qing winter sable-trimmed court hat with crimson fringe, deeper royal-indigo-and-muted-gold formal court robe with horse-hoof cuffs (`馬蹄袖`). Quiet cool lamplit imperial study backdrop. Distinct from 康熙帝 (warm ochre summer hat) and 乾隆帝 (older fuller silver-bearded). |

---

## Batch 5: 晚清內憂外患與改革 (Late Qing Crises & Reforms) — 10 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 29 | `lin-zexu.jpg` | 林則徐 / Lin Zexu | Upright Qing imperial commissioner at Humen (50s), firm dignified round-square face, stern principled eyes, long neat dark-grey moustache and goatee, Qing official summer conical hat with crimson silk tassel, dark navy-blue Qing ministerial robe with plain square silk rank panel (abstract geometric wave motif, zero readable characters) and muted jade beads. Coastal Humen dusk with faint drifting lime-pit smoke behind. Distinct from 曾國藩 (plainer skullcap, broader gaunt gravity) and 李鴻章 (tall lean white-bearded 70s). |
| 30 | `hong-xiuquan.jpg` | 洪秀全 / Hong Xiuquan | Taiping Heavenly Kingdom leader (30s–40s), earnest intense oval face, slightly hollow cheeks, long neat dark beard, **unshaved full head of long hair tied beneath a bold yellow-and-crimson Taiping silk headwrap (NO Qing shaved forehead and NO queue — historically critical)**, bright ochre-yellow and deep crimson patterned Taiping robe with wide sash. Smoky southern hillside haze. Classroom-safe, zero religious text or slogans. Distinct from every Qing official. |
| 31 | `li-hongzhang.jpg` | 李鴻章 / Li Hongzhang | Senior late-Qing statesman & diplomat (60s–70s), notably tall lean lined face, shrewd tired observant eyes, distinctive wispy long white moustache and drooping beard, Qing sable-trimmed winter official cap with plain peacock feather, muted ochre-yellow riding jacket (*huang magua*) over deep slate-blue silk robe. Muted diplomatic harbour dusk. Distinct from 林則徐 (younger darker navy summer hat) and 張之洞 (shorter leaner dark-bearded Viceroy). |
| 32 | `chen-huacheng.jpg` | 陳化成 / Chen Huacheng | Elderly Qing naval commander defending Wusong (60s), deeply weathered heroic face, bushy white brows, full white beard, Qing iron-and-cloth coastal battle helmet, worn charcoal-grey-and-muted-crimson studded brigandine armour against drifting cannon smoke. Dramatic overcast Yangtze-estuary fort haze. Classroom-safe, zero blood or gore. Distinct from 施琅 (younger salt-grey beard, Taiwan Strait) and 鄧世昌 (clean-cut Western naval uniform). |
| 33 | `zeng-guofan.jpg` | 曾國藩 / Zeng Guofan | Disciplined Hunan statesman & Xiang Army organizer (50s), broad square stern face, heavy thoughtful eyelids, thick salt-and-pepper moustache and medium beard, simple understated black silk Qing skullcap (*guapimao*, distinct from court hats), austere dark charcoal-indigo plain *changshan* and riding jacket. Quiet foggy riverside study/camp backdrop. Distinct from 林則徐 (navy summer court hat) and 李鴻章 (tall lean 70s yellow jacket). |
| 34 | `deng-shichang.jpg` | 鄧世昌 / Deng Shichang | Heroic Beiyang Fleet captain of *Zhiyuan* (40s), firm crisp handsome face, steady resolute gaze, neat dark moustache (clean-shaven chin), plain dark-navy Western-cut late-Qing naval officer visor cap and double-breasted high-collared brass-button tunic (**zero text, zero ship-name lettering, zero readable collar badges**). Cool slate-blue Yellow Sea mist behind. Distinct from every traditional Qing armoured commander. |
| 35 | `kang-youwei.jpg` | 康有為 / Kang Youwei | Senior 1898 reform leader (40s), scholarly rounded-oval face, intense visionary eyes behind thin round wire-rimmed spectacles, neat short dark moustache and beard, understated dark silk skullcap with queue tucked back, muted slate-and-brown traditional *changshan* robe and short *magua* vest, holding a blank folded memorial sheet. Cool Beijing courtyard dusk. Distinct from younger clean-shaven 梁啟超 (20s, newspaper) and 張之洞 (older Viceroy beard). |
| 36 | `zhang-zhidong.jpg` | 張之洞 / Zhang Zhidong | Reform-minded Viceroy of Huguang (60s), lean narrow sharp-featured face, alert scholarly gaze, long slender silver-streaked beard, formal dark Qing official winter cap, deep slate-blue silk robe with plain fur-trimmed dark riding jacket. Hazy distant brick chimneys and amber furnace glow of Hanyang ironworks behind. Distinct from 李鴻章 (taller whiter beard, yellow jacket) and 康有為 (spectacled younger reformer). |
| 37 | `zhan-tianyou.jpg` | 詹天佑 / Zhan Tianyou | Western-trained chief engineer of the Beijing–Zhangjiakou railway (40s–50s), practical calm tanned face, short neat dark hair (no Qing queue — modern engineer look matching his railway career years), tidy dark moustache, tailored charcoal-brown wool Western suit coat, waistcoat, white collar and dark tie, holding a rolled completely blank drafting sheet. Misty stone mountain railway viaduct backdrop. Distinct from every robed Qing official and reformer. |
| 38 | `liang-qichao.jpg` | 梁啟超 / Liang Qichao | Young reformist thinker & journalist (mid-20s), bright earnest slightly rounded youthful face, clean-shaven, short cropped dark hair or neat modest scholar hairstyle (distinctly younger than Kang Youwei), simple pale ochre-grey and slate-blue traditional *changshan* scholar robe, holding a folded completely blank broadsheet newspaper (zero masthead or text). Soft Shanghai / Tokyo study window light. Distinct from 康有為 (40s, bearded, spectacles) and 詹天佑 (older moustached Western suit). |

---

## Distinction checklist (same era & topic)

- **Five Dynasties & Song founders:** 趙匡胤 (yellow *zhanjiao futou* founder) ≠ 後周世宗 (steel lamellar battle helmet) ≠ 李煜 (soft plum poet-king) ≠ 錢俶 (celadon-jade Wuyue king).
- **Northern & Southern Song:** 王安石 (lean gaunt reformer, slate-grey) ≠ 司馬光 (broader silver-bearded historian, burgundy-brown) ≠ 范仲淹 (frontier-worn indigo-ochre) ≠ 岳飛 (crested helmet, bright *shanwenjia*) ≠ 文天祥 (windblown ink-blue loyalist).
- **Mongol & Yuan:** 鐵木真 (rugged helmeted steppe lamellar) ≠ 忽必烈 (imperial white-and-sable *jisün*) ≠ 耶律楚材 (tall long-bearded Khitan) ≠ 郭守敬 (Han astronomer holding plain sighting ring).
- **Ming:** 朱元璋 (craggy older grey-bearded *yishanguan*) ≠ 建文帝 (youthful clean-shaven 20s *yishanguan*) ≠ 明成祖 (broad martial black-bearded *yishanguan*); 徐達 (early-Ming iron-bronze) ≠ 戚繼光 (peaked helmet, blue-iron brigandine); 于謙 (windblown crimson *wushamao*) ≠ 張居正 (stern burgundy Grand Secretary); 鄭和 (clean-shaven crimson-jade admiral) ≠ 利瑪竇 (European bearded Jesuit with blank globe).
- **Early & High Qing:** 康熙帝 (lean warm ochre summer hat) ≠ 雍正帝 (narrow intense indigo winter hat) ≠ 乾隆帝 (older fuller silver-bearded gold); 吳三桂 (crimson-bronze mountain warlord) ≠ 施琅 (coastal iron navy admiral).
- **Late Qing:** 洪秀全 (unshaved long hair, yellow-crimson headwrap — NO queue) ≠ every Qing official; 林則徐 (navy summer hat, Humen haze) ≠ 曾國藩 (austere square skullcap) ≠ 李鴻章 (tall white-bearded yellow jacket) ≠ 張之洞 (narrow silver-bearded, ironworks haze); 陳化成 (elderly white-bearded brigandine) ≠ 鄧世昌 (dark-navy Western naval uniform); 康有為 (40s, bearded, spectacles) ≠ 梁啟超 (20s, clean-shaven) ≠ 詹天佑 (moustached Western railway-engineer suit).

## Prompt-log reminder

For each generated file, record filename, date (HKT), generator/model, and the exact verbatim prompt in `docs/art-prompts/portraits/s2-prompts-log.md`.
