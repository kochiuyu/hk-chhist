GitHub branch and prompt-logging conventions: [`docs/art-prompts/README.md`](../README.md).

# Antigravity Portrait Generation Spec — S1 Wave 5 Portraits (21 portraits)

**Handoff for Antigravity**

- Commit portraits to branch `art/s1-wave5-portraits` (branched from latest `origin/main`). Never push to `main` and never merge — unless the user explicitly enables direct pushes.
- Save each file to `public/images/figures/<id>.jpg` using the exact filenames below.
- Log every verbatim prompt in `docs/art-prompts/portraits/s1-wave5-prompts-log.md`.
- Match the unified Hong Kong manhua (`港漫`) ink-wash style already used across all 123 S1 portraits on `main` ([`s1-portraits-spec.md`](./s1-portraits-spec.md), [`s1-existing-14-portraits-spec.md`](./s1-existing-14-portraits-spec.md), [`s1-wave2-portraits-spec.md`](./s1-wave2-portraits-spec.md), [`s1-wave3-portraits-spec.md`](./s1-wave3-portraits-spec.md), and [`s1-wave4-portraits-spec.md`](./s1-wave4-portraits-spec.md)).

## Technical contract

- **Size:** `480×600` px, 4:5 vertical portrait
- **Format:** RGB baseline JPEG, quality ~90 (`progressive=False`)
- **Path:** `public/images/figures/<id>.jpg`
- **Zero text, watermarks, or borders.** No Chinese characters, English labels, seals, numerals, emblems, or writing on maps, scrolls, books, bamboo slips, banners, coins, tablets, or plaques.

## S1 Wave 5 Event-to-Figure table

| S1 Major Event / Strip | New figures in this spec | Visual job |
| --- | --- | --- |
| 國人暴動，共和行政 (`feudal-effects-841bc`) | 周厲王, 召穆公 | Rigid authoritarian Western Zhou king vs measured elder Zhou regent-minister |
| 趙武靈王推行胡服騎射 (`zhao-riding`) | 趙武靈王 | Reformist Warring States ruler wearing agile cavalry tunic and fur-trimmed collar |
| 焚書坑儒與沙丘之變 (`qin-measures-213bc`, `qin-measures-212bc`, `qin-fall-210bc`) | 趙高, 秦二世（胡亥） | Calculating clean-shaven Qin court eunuch vs sheltered insecure young second emperor |
| 推恩令與西域都護 (`han-founding-wu-127bc`, `western-regions-60bc`) | 主父偃, 鄭吉 | Sharp Western Han legal-policy strategist vs sun-weathered frontier protectorate general |
| 外戚宦官與黨錮之禍 (`consort-eunuch-159`, `consort-eunuch-166`) | 梁冀, 李膺 | Overbearing Eastern Han consort-clan general vs austere upright literati censor |
| 董卓入洛陽與曹操迎獻帝 (`three-kingdoms-189`, `three-kingdoms-196`) | 董卓, 漢獻帝 | Burly menacing frontier warlord vs vulnerable pale teenage Han emperor |
| 夷陵之戰 (`battle-yiling`) | 陸遜 | Calm incisive young Eastern Wu scholar-general |
| 高平陵之變 (`gaopingling`) | 司馬懿, 曹爽 | Watchful aged Wei grand tactician vs proud privileged young Wei regent |
| 劉淵建漢 (`northern-politics-304`) | 劉淵 | Learned Xiongnu-Han frontier prince-ruler bridging steppe and classical culture |
| 鳩摩羅什譯經 (`kumarajiva-changan`) | 鳩摩羅什 | Serene Central Asian Buddhist scholar-monk in saffron-and-rust draped *kasaya* |
| 劉裕代晉建宋 (`jin-nanbeichao-420`) | 劉裕（宋武帝） | Battle-hardened northern-expedition general who founded Liu Song |
| 江都兵變 (`jiangdu-mutiny`) | 宇文化及 | Grim ambitious late-Sui imperial guard commander |
| 兩稅法、永貞革新與甘露之變 (`late-tang-780`, `late-tang-805`, `late-tang-835`) | 楊炎, 王叔文, 唐文宗 | Practical mid-Tang fiscal chancellor vs earnest reformer vs anxious restrained late-Tang emperor |

*(Prehistoric `yangshao-era` and `liangzhu-era` use an ensemble archaeological strip without named figure IDs.)*

## Shared Art Style (Apply to Every Portrait)

- **Style:** Traditional Hong Kong manhua (港漫) historical comic illustration — bold, crisp black ink brushwork linework with expressive hatching, dramatic ink-wash shading, and a muted painterly historical colour palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade).
- **Framing:** Head-and-shoulders to chest-up three-quarter portrait, centred with clear headroom, facing slightly left or right.
- **Background:** Simple atmospheric painterly backdrop matching each figure's era and setting — uncluttered so the silhouette reads clearly at thumbnail size.
- **Strict Rules:**
  - **NO text, NO Chinese characters, NO English labels, NO watermarks, NO borders or frames.**
  - Maps, scrolls, books, bamboo slips, sutras, tablets, and banners must stay completely blank of writing, seals, or numerals.
  - **Visual distinction:** Every character must have a clearly distinct face shape, age, facial hair, dynasty-accurate headgear/hairstyle, and robe/armour colour so no two figures in the same era look like the same person.
  - Keep each figure a **single solo portrait**. Avoid competing background crowds.
  - Classroom-safe: no graphic blood, gore, chains, torture, or execution cues.

---

## Batch 1: 周與戰國 (Zhou & Warring States) — 3 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 1 | `king-li-zhou.jpg` | 周厲王 / King Li of Zhou | Rigid haughty Western Zhou king (40s), heavy angular jaw, tense stern brows, trimmed dark beard, ceremonial bronze-clasped Zhou *mian*-style dark woven crown (no readable patterns), deep charcoal-black and muted crimson silk royal *shenyi* with broad bronze border. Dim Haojing timber palace colonnade. Distinct from `king-you-zhou` (softer indulgent face) and `king-wu-zhou` (heroic martial commander). |
| 2 | `duke-mu-shao.jpg` | 召穆公 / Duke Mu of Shao | Measured dignified Western Zhou elder minister (50s–60s), composed long weathered face, neat silver-streaked beard, Zhou dark lacquered leather *bian* cap with simple jade pin, muted ochre-parchment and slate-jade court robe holding a plain blank ivory tablet. Soft morning courtyard haze. Distinct from `duke-of-zhou` (earlier darker-bearded regent) and `king-li-zhou` (rigid crimson-charcoal king). |
| 3 | `king-wuling-zhao.jpg` | 趙武靈王 / King Wuling of Zhao | Bold reform-minded Warring States ruler (30s–40s), crisp dynamic oval-square face, sharp determined gaze, neat dark moustache and short pointed beard, agile steppe-influenced dark felt-and-leather fur-trimmed riding cap (distinct from bulky Zhou court crowns), fitted dark teal-and-bronze belted cavalry tunic (*hufu*) with leather bracers and muted crimson scarf, hint of plain wooden recurve bow strap across shoulder. Crisp northern frontier steppe dusk. Distinct from `lin-xiangru` / `lian-po` (later Zhao minister/old general). |

---

## Batch 2: 秦末與漢 (Late Qin & Han) — 6 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 4 | `zhao-gao.jpg` | 趙高 / Zhao Gao | Calculating late-Qin court eunuch & chancellor (40s–50s), narrow sharp pale face, hooded watchful eyes, **completely clean-shaven** (historically accurate), tall austere black Qin legal-official *jinxiangguan*-style pleated cap, dark slate-plum and black court robe with narrow bronze sash, hands folded silently inside sleeves. Shadowed Xianyang corridor lamp glow. Distinct from `li-si` (bearded broad statesman) and `qin-er-shi` (weak anxious youth). |
| 5 | `qin-er-shi.jpg` | 秦二世（胡亥） / Qin Er Shi (Huhai) | Sheltered insecure second Qin emperor (early 20s), slightly soft oval clean-shaven youthful face, restless uneasy eyes, black Qin imperial ribboned flat-ridge crown (simpler than First Emperor's heavy beaded *mianguan*), muted dark-crimson and dull ochre imperial robe over inner charcoal tunic. Cool drafty palace dusk. Unmistakably weaker and younger than `qin-shi-huang` (imposing bearded ruler) and distinct from `zhao-gao` (sharp calculating middle-aged eunuch). |
| 6 | `zhufu-yan.jpg` | 主父偃 / Zhufu Yan | Incisive Western Han political strategist (40s–50s), lean keen-featured face, alert shrewd eyes, neat medium dark beard with subtle grey, Han dark cloth *jinxiangguan* scholar cap, muted bronze-olive and indigo long court robe, holding a tied bundle of completely blank bamboo slips. Soft Chang'an study daylight. Distinct from `dong-zhongshu` (calm Confucian scholar in cream-slate) and `emperor-wu` (imperial dark crimson/gold). |
| 7 | `zheng-ji.jpg` | 鄭吉 / Zheng Ji | Seasoned Western Han frontier general & first Protector-General of the Western Regions (40s–50s), wind-bronzed rugged face, steady loyal eyes, trimmed dark salt-and-pepper beard, practical Han dark iron-and-leather frontier officer cap/helmet with bronze crest, dusty ochre-brown-and-iron lamellar armour with heavy travel cloak. Arid Tarim Basin oasis wall and hazy mountains behind. Distinct from `ban-chao` (later Eastern Han scholar-diplomat) and `zhang-qian` (earlier envoy robes). |
| 8 | `liang-ji.jpg` | 梁冀 / Liang Ji | Overbearing Eastern Han consort-clan General-in-Chief (40s), heavy arrogant face, sharp downward brows, dense sculpted black moustache and short beard, tall ornate black-and-bronze Han noble official cap, opulent dark crimson-burgundy and antique-gold silk court robe over partial lacquer-iron shoulder guard. Dim Luoyang grand hall shadow. Distinct from `huo-guang` (austere clean-minded Western Han regent) and `li-ying` (lean frugal censor). |
| 9 | `li-ying.jpg` | 李膺 / Li Ying | Upright unbending Eastern Han literati official (50s), spare resolute face, calm piercing eyes, neat long silver-flecked beard, understated tall dark Han literati *guan* cap, austere bleached-parchment and muted slate-blue scholar robe holding a plain blank memorial tablet. Overcast grey Luoyang academy haze. Distinct from `liang-ji` (heavy arrogant crimson-gold) and `cai-lun` (clean-shaven eunuch artisan). |

---

## Batch 3: 三國與魏晉南北朝 (Three Kingdoms & Southern/Northern Dynasties) — 8 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 10 | `dong-zhuo.jpg` | 董卓 / Dong Zhuo | Burly intimidating late-Han Liangzhou frontier warlord (50s), broad heavy ruddy face, thick stern brows, coarse full grizzled black-and-grey beard, heavy Han bronze-rimmed iron war cap/helmet with fur border, bulky charcoal-iron-and-rust-brown lamellar armour draped with thick dark wolf-pelt mantle. Smoky Luoyang rampart dusk. Unmistakably rougher and bulkier than `cao-cao` (leaner sharp strategist) and `yuan-shao` (aristocratic golden-bronze). |
| 11 | `emperor-xian-han.jpg` | 漢獻帝 / Emperor Xian of Han | Vulnerable gentle late-Han boy/teenage emperor (mid-to-late teens), delicate pale oval face, completely clean-shaven, thoughtful sorrowful eyes, understated dark Han imperial jade-pinned cap/crown (smaller than adult *mianguan*), faded muted gold-and-pale-crimson oversized court robe. Soft dim overcast hall light. Unmistakably younger and quieter than `cao-cao` and `liu-bei`. |
| 12 | `lu-xun.jpg` | 陸遜 / Lu Xun | Composed incisive Eastern Wu scholar-commander (30s–40s), refined angular handsome face, calm analytical gaze, light neat dark moustache and brief chin tuft, practical Wu dark bronze-trimmed leather military-scholar cap (not tall court crown), muted jade-teal and charcoal-iron light lamellar breastplate over deep green-blue silk campaign robe. Misty Yangtze forest camp dusk. Distinct from `zhou-yu` (more radiant ornate red-white earlier Wu marshal) and `zhuge-liang` (white crane cloak, feather fan). |
| 13 | `sima-yi.jpg` | 司馬懿 / Sima Yi | Deeply watchful aged Cao Wei grand strategist (60s–70s), lean sculpted hawkish face with calm inscrutable eyes, thin neat silver-grey moustache and long swept white-streaked beard, dignified black Wei-style flat-topped *wuguan* / scholar-general cap, austere deep obsidian-slate and muted bronze layered silk robe with dark fur collar. Cool frosty Luoyang winter twilight. Distinct from `cao-cao` (darker 50s sharper ambition) and `cao-shuang` (rounder complacent youth). |
| 14 | `cao-shuang.jpg` | 曹爽 / Cao Shuang | Privileged overconfident young Cao Wei regent (30s), fuller smooth jaw, proud relaxed brows, very neat short dark moustache and trimmed goatee, ornate black-and-gold Wei court cap, rich muted plum-amber silk court robe with decorative bronze belt clasp. Warm gilded Luoyang terrace haze. Distinct from `sima-yi` (older gaunt hawkish silver-bearded tactician) and `cao-pi` (darker regal imperial posture). |
| 15 | `liu-yuan.jpg` | 劉淵 / Liu Yuan | Learned commanding Xiongnu-Han frontier prince-ruler (50s), dignified broad high-cheeked face, resolute scholarly-warrior eyes, full dark-grey trimmed beard and sweeping moustache, practical northern steppe-Han fur-trimmed bronze-ringed dark silk cap, deep crimson-brown and dark slate belted wool-and-silk robe with subtle leather armour shoulder plates. Crisp Shanxi mountain-pass dusk. Distinct from `emperor-xiaowen` (younger clean-cut Xianbei emperor) and `fu-jian` (later Former Qin ruler). |
| 16 | `kumarajiva.jpg` | 鳩摩羅什 / Kumarajiva | Serene revered Central Asian (Kuchean) Buddhist translator-monk (50s–60s), distinctive slightly deeper-set gentle eyes and prominent sculpted nose bridge, completely shaven head and smooth clean-shaven face, draped muted saffron-ochre and faded brick-rust monastic *kasaya* robe over pale linen inner tunic, holding a completely blank tied palm-leaf-style scroll bundle. Warm sunlit Chang'an timber monastery courtyard. Distinct from `xuanzang` (East Asian Tang monk traveling with staff) and `tanyao` (carving-grotto Northern Wei monk). |
| 17 | `liu-yu.jpg` | 劉裕（宋武帝） / Liu Yu (Emperor Wu of Liu Song) | Battle-hardened tall general turned founding Liu Song emperor (50s), rugged square-jawed weathered face, decisive quiet power, medium salt-and-pepper beard, practical dark iron-and-bronze Southern Dynasties commander cap/helmet, worn charcoal-steel-and-slate lamellar armour under muted ochre-gold plain commander cloak. Misty Jiankang riverbank dawn. Distinct from `emperor-yuan-jin` (gentle slender civil aristocrat) and `wang-dao` (elder prime minister robes). |

---

## Batch 4: 隋末與中晚唐 (Late Sui & Mid-to-Late Tang) — 4 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 18 | `yuwen-huaji.jpg` | 宇文化及 / Yuwen Huaji | Grim ambitious late-Sui imperial guard commander (40s–50s), hard angular jaw, cold calculating eyes, neat dark coarse moustache and short pointed beard, Sui dark iron-and-leather peaked guard helmet, dark gunmetal-grey-and-muted-rust brigandine armour with heavy cloak. Torchlit misty Jiangdu canal night haze. Distinct from `emperor-yang-sui` (lavish imperial robes) and `yang-xuangan` (younger hot-headed Sui noble). |
| 19 | `yang-yan.jpg` | 楊炎 / Yang Yan | Practical sharp-minded mid-Tang fiscal chancellor (50s), lean composed oval face, steady analytical gaze, groomed medium dark-grey beard, formal Tang dark gauze winged *futou* cap, dignified deep teal-slate and muted crimson round-collar Tang official robe holding a completely blank tied account roll. Soft overcast Chang'an treasury corridor. Distinct from `yao-chong` (earlier High Tang elder) and `wang-shuwen` (tense reformer). |
| 20 | `wang-shuwen.jpg` | 王叔文 / Wang Shuwen | Earnest urgent early-9th-century Tang reformer (40s–50s), thinner intense face, furrowed determined brows, tidy short dark beard, Tang soft dark *futou* cap with short curved tabs, muted ochre-brown and faded indigo official round-collar robe. Rain-muted Chang'an courtyard mist. Distinct from `yang-yan` (calmer fiscal chancellor) and `tang-wenzong` (anxious imperial yellow-plum). |
| 21 | `tang-wenzong.jpg` | 唐文宗 / Emperor Wenzong of Tang | Anxious restrained late-Tang emperor (late 20s–30s), refined slender melancholic face, weary thoughtful eyes, slim trimmed dark moustache and light goatee, Tang dark imperial *futou* with upturned wings, muted dull ochre-gold and deep plum-slate plain Tang imperial round-collar robe. Quiet shadowed Chang'an inner garden dusk. Unmistakably younger and more restrained than `tang-taizong` (vigorous founder) and `tang-xuanzong` (High Tang splendour). |
