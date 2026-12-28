GitHub branch and prompt-logging conventions: [`docs/art-prompts/README.md`](../README.md).

# Antigravity Portrait Generation Spec — S1 Wave 3 (21 portraits)

**Handoff for Antigravity**

- Commit portraits to branch `art/s1-wave3-portraits`. Never push to `main`.
- Save each file to `public/images/figures/<id>.jpg` using the exact filenames below.
- Log every verbatim prompt in `docs/art-prompts/portraits/s1-wave3-prompts-log.md`.
- Match the unified Hong Kong manhua (`港漫`) ink-wash style already used for the 36 portraits in [`s1-portraits-spec.md`](./s1-portraits-spec.md), the 14 refresh portraits in [`s1-existing-14-portraits-spec.md`](./s1-existing-14-portraits-spec.md), and the 30 Wave 2 portraits in [`s1-wave2-portraits-spec.md`](./s1-wave2-portraits-spec.md).

## Technical contract

- **Size:** `480×600` px, 4:5 vertical portrait
- **Format:** RGB JPG, quality ~90
- **Path:** `public/images/figures/<id>.jpg`
- **Zero text, watermarks, or borders.** No Chinese characters, English labels, seals, or writing on maps, scrolls, bamboo slips, banners, coins, or tablets.

## Wave 3 S1 Event-to-Figure table

| S1 event / topic | Figures in this wave | Visual job |
| --- | --- | --- |
| 大禹治水與夏朝建立 | 大禹 | Legendary Xia founder of flood works; distinct from 商湯 |
| 商湯滅夏建商 | 商湯 | Shang founder of a dynastic overthrow; distinct from 大禹, 盤庚, and 武丁 |
| 合縱連橫 | 蘇秦、張儀 | Vertical-alliance persuader vs Qin horizontal-alliance persuader |
| 文景之治／休養生息 | 漢文帝、漢景帝 | Two successive Western Han emperors of recovery |
| 七國之亂 | 漢景帝 | Jing as the emperor of the 154 BCE revolt, not a second Wen |
| 北擊匈奴／河套 | 衛青 | Veteran Ordos commander; distinct from 霍去病 and 漢武帝 |
| 河西之戰／漠北封狼居胥 | 霍去病 | Younger Hexi and Mobei commander |
| 霍光輔政 | 霍光 | Western Han regent-minister after Emperor Wu |
| 太平道／黃巾起義 | 張角 | Late Eastern Han religious-rebel leader; distinct from 霍光 |
| 孫權定江東 | 孫權 | Jiangdong ruler who later became emperor of Wu |
| 曹丕代漢建魏／三國鼎立 | 曹丕 | Wei founder; distinct from 曹操 and 孫權 |
| 晉武帝滅吳統一 | 晉武帝（司馬炎） | Western Jin founder of the 280 unification |
| 隋滅陳 | 楊素 | Sui upper-Yangzi commander; distinct from 楊玄感 |
| 楊玄感反隋 | 楊玄感 | Supply official who rebelled at Liyang |
| 瓦崗軍起義 | 李密 | Wagang strategist-leader; distinct from both Yangs |
| 李靖滅東突厥 | 李靖 | Tang commander of the 630 steppe campaign |
| 李愬雪夜入蔡州 | 李愬 | Mid-Tang commander of the snow raid |
| 姚崇輔政與開元盛世 | 姚崇 | Early Kaiyuan chancellor; distinct from 唐玄宗 |
| 黃巢民變與唐朝瓦解 | 黃巢 | Late Tang rebel leader; distinct from 李愬 |
| 義淨海路求法 | 義淨 | Tang sea-route pilgrim; distinct from 玄奘 |

## Shared Art Style (Apply to Every Portrait)

- **Style:** Traditional Hong Kong manhua (港漫) historical comic illustration — bold, crisp black ink brushwork linework with expressive hatching, dramatic ink-wash shading, and a muted, painterly historical colour palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade).
- **Framing:** Head-and-shoulders to chest-up three-quarter portrait, centred with headroom, facing slightly left or right.
- **Background:** Simple atmospheric painterly backdrop matching their setting (palace interior, misty mountains, battlefield haze, riverbank, canal works, cave cliff, sea-route haze, etc.) — uncluttered so the silhouette reads clearly at thumbnail size.
- **Strict Rules:**
  - **NO text, NO Chinese characters, NO English labels, NO watermarks, NO borders or frames.**
  - Maps, scrolls, bamboo slips, banners, coins, and tablets must stay blank of writing, seals, and symbols.
  - **Visual distinction:** Every character must have a clearly distinct face shape, age, facial hair, headgear, and robe/armour colour so no two figures in the same era look like the same person.
  - Keep each figure a **single solo portrait**. Extra soldiers, courtiers, or disciples in the background make thumbnail faces unreadable.
  - Do not copy existing S1 portraits. 武丁, 盤庚, 漢武帝, 曹操, 周瑜, 隋煬帝, 唐太宗, 唐玄宗, and 玄奘 already have canonical faces or Wave 2 specs.

---

## Batch 1: 史前至夏商周 (Prehistoric, Xia, Shang & Zhou) — 4 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 1 | `yu-the-great.jpg` | 大禹 / Yu the Great | Legendary Xia flood-controller (40s–50s), broad weathered face, short dark beard with river-wind roughness, simple archaic Xia-style cap rather than a Shang bronze headdress, undyed ochre-and-reed work robe with a wooden dredging staff or blank tally. Yellow River mist and distant earthworks. Distinct from 商湯: labouring founder, not a bronze-ritual conqueror. |
| 2 | `king-tang-shang.jpg` | 商湯 / Tang of Shang | Early Shang founder (40s), longer oval face, neat dark beard, tall archaic Shang headdress simpler than 武丁’s later bronze-era crown, deep bronze-and-ink ceremonial robe. Dawn over a Shang settlement, not Yinxu oracle fire. Distinct from 大禹 (work robe, river staff) and from 盤庚 / 武丁. |
| 3 | `su-qin.jpg` | 蘇秦 / Su Qin | Warring States persuader (30s–40s), lean intense face, light neat beard, travel-worn dark scholar cap, slate-blue-and-ash travelling robes, holding a blank bamboo alliance slip. Eastern-states roadside haze. Distinct from 張儀. |
| 4 | `zhang-yi.jpg` | 張儀 / Zhang Yi | Rival persuader (40s), sharper cheekbones, thinner moustache, darker Qin-leaning official cap, charcoal-and-muted-crimson robes, holding a blank sealed-looking but unlettered tally. Qin court-gate dusk. Distinct from 蘇秦: colder palette, more official than a travelling eastern envoy, no shared face. |

---

## Batch 2: 秦漢 (Qin & Han) — 7 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 5 | `emperor-wen-han.jpg` | 漢文帝 / Emperor Wen of Han | Western Han emperor (40s–50s), mild oval face, neat short beard, quieter Han *mianguan* than 漢武帝, muted black-and-ochre court robes. Chang’an hall, restrained. Distinct from 漢景帝 and from 漢武帝 (sharper, gold-embroidered, more commanding). |
| 6 | `emperor-jing-han.jpg` | 漢景帝 / Emperor Jing of Han | Younger successor (30s–40s), narrower firmer face, shorter beard, slightly darker crimson-black court robes, same Han imperial crown family but a tenser gaze. Distinct from 漢文帝: younger, harder mouth, less gentle recovery mood. Do not reuse Wen’s face. |
| 7 | `wei-qing.jpg` | 衛青 / Wei Qing | Veteran Han northern commander (40s), square weathered face, short dark beard, Han iron helmet, dark lamellar armour, ochre frontier cloak. Ordos grassland haze. Distinct from 霍去病 (younger, lighter armour) and from 漢武帝 (imperial crown, no field helmet). |
| 8 | `huo-qubing.jpg` | 霍去病 / Huo Qubing | Young Han cavalry commander (late teens / early 20s), clean-shaven or very light moustache, lean intense face, lighter bronze-and-leather helmet, dark teal-and-iron riding armour. Hexi corridor and pale desert sky. Distinct from 衛青: much younger, no heavy veteran beard, faster silhouette. |
| 9 | `huo-guang.jpg` | 霍光 / Huo Guang | Western Han regent-minister (50s), heavy lined face, neat grey-streaked beard, black Han official cap, dark plum-and-ink court robes, holding a blank court tablet. Chang’an hall after Emperor Wu. Distinct from 張角 and from 漢武帝. |
| 10 | `zhang-jiao.jpg` | 張角 / Zhang Jue | Late Eastern Han religious leader (40s–50s), intense gaunt face, longer unkempt beard, yellow cloth head-wrap rather than an official cap, coarse ochre-and-hemp robes. Rural shrine or rain-field dusk. Distinct from 霍光: no court tablet, no official cap, popular rather than ministerial. |
| 11 | `sun-quan.jpg` | 孫權 / Sun Quan | Jiangdong ruler (30s at Red Cliffs; keep a mature but not elderly face), broad confident face, neat dark beard, Wu noble cap with pale ribbons, indigo-and-crimson Wu robes. Yangzi river haze. Distinct from 周瑜 (younger, white-crimson cloak, cleaner-shaven) and from 曹丕. |

---

## Batch 3: 三國兩晉南北朝 (Three Kingdoms, Jin & Northern and Southern Dynasties) — 2 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 12 | `cao-pi.jpg` | 魏文帝（曹丕） / Emperor Wen of Wei (Cao Pi) | Wei founder (30s), leaner scholarly-imperial face, neat short beard, Wei imperial cap, dark black-and-gold court robes quieter than a battlefield cloak. Luoyang hall. Distinct from 曹操 (older, piercing eyes, chancellor-armour look) and from 孫權 (broader Jiangdong face, indigo Wu dress). |
| 13 | `emperor-wu-jin.jpg` | 晉武帝（司馬炎） / Emperor Wu of Jin (Sima Yan) | Western Jin founder (30s–40s), composed square-oval face, neat dark beard, Jin imperial cap, muted crimson-and-gold court robes. Luoyang palace after unification. Distinct from 晉元帝 (anxious Eastern Jin founder) and from 曹丕 (Wei black-gold, leaner). |

---

## Batch 4: 隋唐 (Sui & Tang) — 8 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 14 | `yang-su.jpg` | 楊素 / Yang Su | Veteran Sui commander (50s), broad weathered face, full grey-streaked beard, Sui iron helmet, dark lamellar armour, river-campaign cloak. Upper Yangzi warships haze. Distinct from 楊玄感 and from 隋文帝. |
| 15 | `yang-xuangan.jpg` | 楊玄感 / Yang Xuangan | Yang Su’s son (30s), narrower ambitious face, short dark beard, Sui official-military cap rather than a field helmet, dark teal-and-bronze robes over light armour. Liyang granary dusk. Distinct from 楊素: younger, less grey, more official than a veteran admiral. |
| 16 | `li-mi-wagang.jpg` | 李密 / Li Mi | Wagang leader (30s), lean planning face, light beard, practical rebel commander cap, ash-brown-and-ochre field robes, blank tally. Xingluo granary and hungry-road haze. Distinct from both Yangs: no Sui official splendour, more of a grain-camp strategist. |
| 17 | `li-jing.jpg` | 李靖 / Li Jing | Tang commander (50s), long weathered face, neat grey beard, Tang iron helmet, bright-iron lamellar, northern campaign cloak. Steppe dawn. Distinct from 李愬 (younger, snow-raid look) and from 唐太宗. |
| 18 | `li-su.jpg` | 李愬 / Li Su | Mid-Tang commander (40s), narrower resolute face, short dark beard, snow-dusted Tang helmet, dark iron armour under a white-grey winter cloak. Caizhou night snow. Distinct from 李靖 (older, steppe daylight) and from 黃巢. |
| 19 | `yao-chong.jpg` | 姚崇 / Yao Chong | Early Kaiyuan chancellor (60s), lined administrative face, neat grey-white beard, Tang black *futou*, muted crimson official round-collar robe, holding an ivory court tablet. Chang’an hall. Distinct from 唐玄宗 (imperial yellow, older weary emperor) and from 魏徵 / 狄仁傑. |
| 20 | `huang-chao.jpg` | 黃巢 / Huang Chao | Late Tang rebel leader (40s), hard sun-browned face, short rough beard, practical rebel head-wrap rather than a Tang official cap, dark rust-and-ash field robes. Chang’an smoke or famine-road dusk. Distinct from 李愬: no Tang general’s helmet, no snow-raid cloak. Classroom-safe, no gore. |
| 21 | `yijing.jpg` | 義淨 / Yijing | Tang sea-route monk (30s–40s), shaved head, calm travel-worn face, saffron-and-rust *kasaya* with a sea-cloak, small blank palm-leaf bundle. Guangzhou harbour or Srivijaya haze. Distinct from 玄奘 (desert pack, overland dust, no harbour light). |

---

## Distinction checklist (same event)

- 大禹 ≠ 商湯: river-work Xia founder / bronze-ritual Shang founder.
- 蘇秦 ≠ 張儀: eastern travelling persuader / colder Qin-leaning persuader.
- 漢文帝 ≠ 漢景帝: milder older recovery emperor / younger firmer削藩 emperor.
- 衛青 ≠ 霍去病: veteran Ordos commander / young Hexi cavalry commander.
- 霍光 ≠ 張角: court regent with tablet / yellow-turban religious leader.
- 孫權 ≠ 曹丕: indigo Wu river ruler / black-gold Wei court emperor.
- 楊素 ≠ 楊玄感 ≠ 李密: grey veteran admiral / younger Sui supply rebel / Wagang grain-camp leader.
- 李愬 ≠ 黃巢: snow-raid Tang general / late Tang rebel without official armour.
- 義淨 ≠ 玄奘: harbour-and-sea pilgrim / desert overland pilgrim.
- 姚崇 ≠ 唐玄宗: *futou* chancellor with tablet / imperial yellow emperor.

Also keep 商湯 distinct from 盤庚 and 武丁, 漢文帝 / 漢景帝 distinct from 漢武帝, 曹丕 distinct from 曹操, 晉武帝 distinct from 晉元帝, 楊素 distinct from 隋文帝, 李靖 distinct from 唐太宗, and 李密 distinct from 李淵-era Tang founders already on `main`.

## Prompt-log reminder

For each generated file, record filename, date (HKT), generator/model, and the exact verbatim prompt in `docs/art-prompts/portraits/s1-wave3-prompts-log.md`.
