GitHub branch and prompt-logging conventions: [`docs/art-prompts/README.md`](../README.md).

# Antigravity Portrait Generation Spec — S3 Portraits (28 portraits)

**Handoff for Antigravity**

- Commit portraits to branch `art/s3-portraits` (branched from latest `origin/main`). Never push to `main` and never merge.
- Save each file to `public/images/figures/<id>.jpg` using the exact filenames below.
- Log every verbatim prompt in `docs/art-prompts/portraits/s3-prompts-log.md`.
- Match the unified Hong Kong manhua (`港漫`) ink-wash editorial illustration style already used across all 123 S1 portraits and specified in [`s2-portraits-spec.md`](./s2-portraits-spec.md), adapted cleanly to 20th-century attire so S1, S2, and S3 read cohesively together on `/figures/`.

## Technical contract

- **Size:** `480×600` px, 4:5 vertical portrait
- **Format:** RGB baseline JPEG, quality ~90 (`progressive=False`)
- **Path:** `public/images/figures/<id>.jpg`
- **Zero text, watermarks, or borders.** No Chinese characters, English letters, political slogans, party badges, red stars, national emblems, flags with symbols, medal inscriptions, or newspaper mastheads anywhere in the image.

## S3 Editorial Neutrality & Living-Figure Notes

- **Neutral, dignified textbook portraiture:** Depict every 20th-century political, military, intellectual, and civic figure calmly and respectfully in neutral editorial style — no caricature, no propaganda lighting, no heroic haloes, and no demonizing shadows.
- **Two-era Mao Zedong portraits:** `src/data/s3/figures.json` contains **two separate entries** for Mao Zedong covering two curriculum eras. Keep them visually distinct so students immediately tell the periods apart:
  - `mao-zedong.jpg` — Republican / Yan'an era (1930s–40s): leaner face, dark hair, simple faded cotton field tunic.
  - `mao-zedong-prc.jpg` — PRC era (1950s–60s): fuller older face, receding greying hair, formal slate-grey Zhongshan tunic.
- **Living / recent figures note:** `tung-chee-hwa.jpg` (born 1937) is the sole living figure in S3, alongside recent late-20th-century figures (`deng-xiaoping`, `margaret-thatcher`, `murray-maclehose`, `henry-fok`). Keep every depiction dignified, understated, and photo-respectful. Reviewers may confirm whether to generate or defer `tung-chee-hwa.jpg` when starting `art/s3-portraits`.

## S3 Event-to-Figure table

| S3 topic / event | Figures in this spec | Visual job |
| --- | --- | --- |
| 辛亥革命、民初政局與新文化運動 (`xinhai-early-republic`) | 孫中山, 袁世凱, 陳獨秀, 胡適, 宋教仁, 蔡鍔, 蔡元培 | Founding revolutionary vs Beiyang president vs 4 scholars/politicians + Yunnan general |
| 國共關係、北伐與西安事變 (`kmt-cpc-relations`) | 蔣介石, 毛澤東, 廖仲愷, 鄧中夏, 張學良 | Two national leaders + KMT left statesman + strike organizer + Northeastern young marshal |
| 抗日戰爭 (`anti-japanese-war`) | 李宗仁, 張自忠, 茅盾 | Two wartime commanders + rescued Hong Kong-linked writer |
| 國共內戰 (`civil-war`) | 劉伯承, 林彪, 傅作義 | Two PLA commanders (distinct glasses/build) + Beiping peace-negotiation general |
| 中華人民共和國成立至 1978 年 (`prc-to-1978`) | 毛澤東（建國後）, 周恩來, 劉少奇, 王進喜, 華國鋒 | PRC leadership across eras + Daqing oil driller |
| 改革開放與香港回歸 (`reform-opening`) | 鄧小平, 戴卓爾夫人（撒切爾）, 麥理浩, 霍英東, 董建華 | Chinese leader, UK PM, HK Governor, HK businessman, first HKSAR Chief Executive |

## Shared Art Style (Apply to Every Portrait)

- **Style:** Traditional Hong Kong manhua (港漫) historical comic illustration adapted for modern 20th-century subjects — bold, crisp black ink brushwork linework with expressive hatching, controlled ink-wash shading, and a muted painterly historical palette (warm parchment, slate blue, olive-grey, ochre, charcoal, muted navy, deep burgundy).
- **Framing:** Head-and-shoulders to chest-up three-quarter portrait, centred with clear headroom, facing slightly left or right.
- **Background:** Simple atmospheric painterly backdrop matching the figure's setting (early Republican brick street, Peking University courtyard, misty Chongqing hills, Yan'an loess ridge, Daqing snowy oilfield, Victoria Harbour mist, Beijing hall, etc.) — uncluttered so thumbnail faces read clearly.
- **Strict Rules:**
  - **NO text, NO Chinese characters, NO English letters, NO political slogans, NO party emblems/badges/stars, NO medal writing, NO newspaper mastheads, NO watermarks, NO borders or frames.**
  - All uniforms, caps, lapels, books, journals, blueprints, and newspapers must stay **completely plain and free of insignia or text**.
  - **Visual distinction:** Vary age, face shape, spectacles style, facial hair, hairstyle, cap, and jacket colour/cut sharply so military commanders and grey-suited statesmen never blend together.
  - Keep each figure a **single solo portrait**. Classroom-safe, zero gore.

---

## Batch 1: 辛亥革命、民初政局與新文化運動 (Xinhai, Early Republic & New Culture) — 7 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 1 | `sun-yat-sen.jpg` | 孫中山 / Sun Yat-sen | Founding revolutionary statesman (50s), composed oval face, high forehead, neat trimmed dark moustache, short combed-back dark hair, classic dark slate-charcoal Zhongshan suit (high buttoned collar, plain pockets, zero badges). Warm early-Republican colonnade light evoking Guangzhou / Hong Kong. Distinct from 袁世凱 (heavier Beiyang brass uniform) and 宋教仁 (younger suit-and-tie). |
| 2 | `yuan-shikai.jpg` | 袁世凱 / Yuan Shikai | Heavy-set Beiyang leader & president (50s), thick rounded face, prominent jowls, sweeping thick white-flecked moustache, short cropped greying hair, plain dark-grey-and-muted-gold high-collared Beiyang military dress coat with plain epaulettes (**zero readable medals or emblems**). Cool overcast Beijing brick hall backdrop. Distinct from 蔡鍔 (slimmer younger khaki uniform) and 孫中山 (leaner dark Zhongshan suit). |
| 3 | `chen-duxiu.jpg` | 陳獨秀 / Chen Duxiu | Passionate New Culture editor (30s–40s), intense angular face, strong determined brows, thick neat dark moustache, swept-back dark hair, understated dark charcoal-brown *changshan* with tweed Western waistcoat collar peeking out, holding a blank slim journal cover (**zero title or text**). Soft lamplit Shanghai study backdrop. Distinct from 胡適 (clean-shaven, round glasses, neat Western suit) and 蔡元培 (older scholar beard, soft cap/coat). |
| 4 | `hu-shi.jpg` | 胡適 / Hu Shi | Refined Republican scholar & vernacular advocate (30s), smooth clean-shaven scholarly face, gentle bright eyes behind thin round gold-rimmed spectacles, neatly parted dark hair, crisp tailored muted-brown Western three-piece suit, white collar, and dark silk tie. Bright airy university library haze. Distinct from 陳獨秀 (moustached, *changshan*, intense) and 蔡元培 (older grey-streaked). |
| 5 | `song-jiaoren.jpg` | 宋教仁 / Song Jiaoren | Young constitutional politician (early 30s), earnest slender oval face, short neat dark moustache, neatly parted dark hair, dark navy Western morning/lounge suit, crisp collar and plain dark tie with subdued pocket square, holding a blank folded document. Misty Shanghai station/street lamp glow. Distinct from 孫中山 (older 50s Zhongshan suit) and 胡適 (clean-shaven, round spectacles). |
| 6 | `cai-e.jpg` | 蔡鍔 / Cai E | Young National Protection Army general (early 30s), crisp gaunt resolute face, dark determined eyes, short trimmed moustache, plain olive-khaki early-Republican military field cap (zero stars/badges) and high-collared khaki wool tunic with simple leather cross-strap. Misty Yunnan mountain pass haze. Distinct from 袁世凱 (heavier older Beiyang general) and 張學良 (later 1920s–30s Manchurian uniform). |
| 7 | `cai-yuanpei.jpg` | 蔡元培 / Cai Yuanpei | Respected Peking University chancellor (50s), dignified calm oval face, warm thoughtful eyes, neatly trimmed salt-and-pepper moustache, receding greying hair, modest round wire-rimmed glasses optional or subtle thin frames (distinct from Hu Shi's youthful crisp look), classic dark navy-ink traditional *changshan* under a plain tailored short black jacket (*magua*). Soft golden autumn courtyard eaves evoking Beijing campus. Distinct from 胡適 (30s Western suit) and 陳獨秀 (intense dark-moustached). |

---

## Batch 2: 國共關係、抗日戰爭與內戰 (KMT–CPC Relations, Anti-Japanese War & Civil War) — 11 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 8 | `chiang-kai-shek.jpg` | 蔣介石 / Chiang Kai-shek | Nationalist leader (40s–50s), lean firm cheekbones, closely cropped shaved-head hairline, neat short dark moustache, steady austere gaze, plain muted olive-khaki high-collared Republican military officer tunic with simple Sam Browne leather belt (**zero badges, zero rank emblems, zero medals**). Soft misty Nanjing / Chongqing hillside haze. Distinct from 李宗仁 (rounder face, softer brows) and 袁世凱 (heavy-set Beiyang). |
| 9 | `mao-zedong.jpg` | 毛澤東 / Mao Zedong | **Wartime / Yan'an era (1930s–40s):** noticeably leaner youthful-middle-aged face than the PRC entry, swept-back thick dark hair (no receding white hair), clean-shaven, focused calm expression, simple faded ash-blue-grey coarse cotton field tunic with plain cloth collar and open top button (**zero stars, zero caps/insignia**). Warm dry ochre loess hills of Yan'an at dusk. Distinct from `mao-zedong-prc.jpg` (older, fuller face, formal grey Zhongshan suit). |
| 10 | `liao-zhongkai.jpg` | 廖仲愷 / Liao Zhongkai | Supportive KMT statesman (40s), gentle determined slightly fuller face, prominent round dark-rimmed spectacles, neat short dark moustache, parted dark hair, dark charcoal-brown plain Zhongshan tunic (subtle tailored wool). Quiet sunlit Guangzhou veranda haze. Distinct from 孫中山 (older, unspectacled) and 鄧中夏 (much younger, clean-shaven worker-organizer coat). |
| 11 | `deng-zhongxia.jpg` | 鄧中夏 / Deng Zhongxia | Young labour-strike organizer (30s), earnest lean face, clean-shaven, firm determined eyes, slightly tousled dark hair, practical dark slate-blue coarse cotton worker-style collared jacket over pale open shirt (distinct from formal silk robes or military tunics). Misty Canton–Hong Kong harbour dawn. Distinct from 廖仲愷 (older, spectacles, moustache) and 茅盾 (older writer in glasses). |
| 12 | `zhang-xueliang.jpg` | 張學良 / Zhang Xueliang | Young Marshal of the Northeastern Army (30s), handsome crisp oval face, clean-shaven, alert conflicted resolute eyes, neatly slicked dark hair, tailored slate-grey-green wool military overcoat over high-collared tunic (**zero insignia or stars**), subtle wool scarf against chilly Shaanxi wind. Cold misty Xi'an autumn dusk. Distinct from 蔡鍔 (moustached, Yunnan khaki) and 蔣介石 (lean shaved head, moustache). |
| 13 | `li-zongren.jpg` | 李宗仁 / Li Zongren | Fifth War Area commander at Taierzhuang (40s), broader square-round calm face, steady pragmatic eyes, clean-shaven (distinct from Chiang and Zhang Zizhong), plain olive-brown wool wartime field tunic with high collar and heavy cloth overcoat lapel (**zero emblems or badges**). Dusty northern plain town dusk. Distinct from 蔣介石 (leaner, moustached, cropped hair) and 張自忠 (stronger brows, slight dark stubble/jaw, grittier battlefront look). |
| 14 | `zhang-zizhong.jpg` | 張自忠 / Zhang Zizhong | Unyielding frontline wartime commander (40s–50s), rugged broad heroic face, strong dark brows, faint short dark moustache, plain weathered khaki-grey field uniform with unadorned high collar and dusty dark-brown wool cape/coat (**zero emblems or gore**). Misty Han River overcast dawn. Distinct from 李宗仁 (clean-shaven smoother face) and 傅作義 (older 50s northern peacemaker). |
| 15 | `mao-dun.jpg` | 茅盾 / Mao Dun | Writer rescued from wartime Hong Kong (40s–50s), sensitive thin scholarly face, neat dark moustache, round tortoiseshell-rimmed spectacles, neatly combed dark hair, modest dark olive-grey traditional *changshan* with knitted wool scarf, holding a plain blank notebook. Rainy misty Hong Kong hillside lane at dusk. Distinct from 廖仲愷 (stockier Zhongshan tunic) and 胡適 (younger 30s Western suit). |
| 16 | `liu-bocheng.jpg` | 劉伯承 / Liu Bocheng | PLA commander entering the Dabie Mountains (50s), dignified firm weathered face, **distinctive thin wire-rimmed round spectacles**, clean-shaven, quiet thoughtful strategist look, plain muted olive-drab quilted field jacket and dark-grey visorless plain cloth cap (**zero red stars or insignia**). Misty river-crossing mountain ridge dawn. Distinct from 林彪 (younger 40s, narrower austere unspectacled face) and 傅作義 (heavier northern overcoat). |
| 17 | `lin-biao.jpg` | 林彪 / Lin Biao | Commander of the Northeast Field Army in Liaoshen (early 40s), noticeably narrower gaunt pale face, sharp serious eyes, high forehead under a plain olive-grey fur-earflap winter field cap (**zero stars or badges**), heavy unadorned faded khaki-grey padded winter greatcoat with fleece collar. Cold windswept Manchurian dusk haze. Distinct from 劉伯承 (older, spectacles, softer round jaw) and 傅作義 (broader 50s, clean-cut heavy wool collar). |
| 18 | `fu-zuoyi.jpg` | 傅作義 / Fu Zuoyi | Veteran northern garrison commander negotiating Beiping's peaceful handover (50s), broad solid weary face, deep forehead creases, clean-shaven, cropped greying hair, plain muted brown-grey heavy wool military overcoat with dark fur-free turned-down collar over unadorned tunic (**zero insignia**). Quiet snowy-mist grey walls of old Beiping behind. Distinct from 張自忠 (moustached Han River front) and 林彪 (gaunter 40s earflap cap). |

---

## Batch 3: 中華人民共和國成立、改革開放與香港回歸 (PRC, Reform & Opening, and Hong Kong Handover) — 10 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 19 | `mao-zedong-prc.jpg` | 毛澤東（建國後） / Mao Zedong (after 1949) | **PRC era (1950s–60s):** fuller older mature face than `mao-zedong.jpg`, receding combed-back greying dark hair, clean-shaven, calm reflective expression, formal dark slate-grey tailored Zhongshan suit with high buttoned collar and crisp white inner collar edge (**zero badges, zero pins**). Soft warm architectural courtyard mist. Distinct from `mao-zedong.jpg` (leaner 1930s–40s Yan'an cotton tunic) and 周恩來 (thinner brows, sharper composed face). |
| 20 | `zhou-enlai.jpg` | 周恩來 / Zhou Enlai | Premier of the PRC & diplomat (50s–60s), lean handsome refined face, distinctive thick dark sweeping eyebrows, clean-shaven, neat dark-grey-streaked swept hair, dark charcoal-navy tailored Zhongshan suit with subtle crisp collar and composed poised bearing (**zero pins**). Soft neutral international-hall dusk light. Distinct from 劉少奇 (fuller jaw, greyer receding hair) and 毛澤東（建國後） (broader face). |
| 21 | `liu-shaoqi.jpg` | 劉少奇 / Liu Shaoqi | Former President of the PRC (60s), dignified stern calm face, noticeably fuller forehead with swept-back **silver-white hair**, clean-shaven, understated charcoal-brown-grey tailored Zhongshan suit (**zero badges**). Quiet overcast courtyard wall light. Distinct from 周恩來 (thick dark brows, leaner) and 華國鋒 (younger, darker thick hair). |
| 22 | `wang-jinxi.jpg` | 王進喜 / Wang Jinxi | Daqing oilfield drilling foreman (30s–40s), rugged sun-and-wind-weathered sturdy working face, warm determined gaze, clean-shaven, dark padded winter work cap with earflaps tied up, thick grease-dusted slate-blue quilted cotton work jacket and knitted scarf. Crisp snowy northern plain haze with faint distant silhouette of steel oil derricks (**zero slogans, zero painted signs**). Unmistakably distinct from every statesman and general. |
| 23 | `hua-guofeng.jpg` | 華國鋒 / Hua Guofeng | Premier during the 1976 political transition (50s), broad calm square-round face, thick dark hair cropped high on the forehead, clean-shaven, muted mid-grey plain Zhongshan suit (**zero badges**). Quiet muted overcast hall lighting. Distinct from 劉少奇 (silver-white hair, leaner lines) and 鄧小平 (much shorter compact build, older 70s). |
| 24 | `deng-xiaoping.jpg` | 鄧小平 / Deng Xiaoping | Architect of Reform & Opening (70s), compact resolute older face, warm shrewd intelligent eyes, fine age lines, short cropped salt-and-pepper hair, clean-shaven, dignified dark charcoal-brown or muted grey tailored Zhongshan suit (**zero badges or pins**). Soft golden dawn haze evoking Beijing / Shenzhen skyline silhouette. Distinct from every earlier PRC leader. |
| 25 | `margaret-thatcher.jpg` | 戴卓爾夫人（撒切爾） / Margaret Thatcher | British Prime Minister visiting China in 1982 (50s–60s), composed dignified European woman's face, structured softly curled blonde-grey hair, pearl earrings and single modest strand of pearls, crisp tailored royal-slate-blue wool skirt-suit jacket with pale silk blouse bow (**zero brooches resembling party emblems or text**). Soft overcast diplomatic reception backdrop. Distinct from every other S3 figure. |
| 26 | `murray-maclehose.jpg` | 麥理浩 / Murray MacLehose | Hong Kong Governor visiting Beijing in 1979 (60s), tall dignified Scottish diplomat's face, fair complexion, calm observant eyes, neatly parted silver-grey hair, clean-shaven, tailored muted charcoal-navy British single-breasted suit, crisp white shirt and muted striped silk tie (no text or insignia). Soft misty Victoria Harbour / diplomatic garden haze. Distinct from 霍英東 and 董建華 (Chinese civic/businessmen). |
| 27 | `henry-fok.jpg` | 霍英東 / Henry Fok Ying-tung | Hong Kong businessman supporting Guangzhou's White Swan Hotel (60s), warm approachable composed Cantonese face, neat receding dark-grey hair, clean-shaven, understated dark navy Western business suit with white shirt and muted burgundy-patterned tie. Subtle riverfront dusk evoking the Pearl River at Guangzhou. Distinct from 董建華 (slightly fuller oval face, silver hair) and 麥理浩 (European diplomat). |
| 28 | `tung-chee-hwa.jpg` | 董建華 / Tung Chee-hwa | First Chief Executive of HKSAR (late 50s–60s; *living figure — dignified textbook portrayal*), calm polite fuller oval face, gentle composed smile, neat short greying-silver hair, clean-shaven, understated dark slate-navy Western suit, white shirt and muted silk tie (**zero lapel pins, zero emblems**). Soft serene Hong Kong harbour twilight mist. Distinct from 霍英東 (leaner jaw, darker receding hair) and 麥理浩 (European features). |

---

## Distinction checklist (same era & topic)

- **Early Republic & New Culture:** 孫中山 (50s dark Zhongshan suit, neat moustache) ≠ 袁世凱 (heavy-set Beiyang dress coat) ≠ 宋教仁 (30s navy Western suit, moustache); 陳獨秀 (moustached *changshan*, intense) ≠ 胡適 (30s clean-shaven, round gold spectacles, Western suit) ≠ 蔡元培 (50s silver-flecked, *changshan* + black *magua*); 蔡鍔 (30s khaki Yunnan field tunic).
- **KMT–CPC Relations:** 蔣介石 (lean cropped head, moustache, olive-khaki) ≠ 毛澤東 (1930s–40s Yan'an cotton tunic, dark hair) ≠ 廖仲愷 (40s round dark spectacles, Zhongshan suit) ≠ 鄧中夏 (30s worker cotton jacket) ≠ 張學良 (30s slate-green wool overcoat, clean-shaven).
- **Anti-Japanese War & Civil War:** 李宗仁 (clean-shaven, pragmatic olive-brown) ≠ 張自忠 (broad heroic brows, faint moustache) ≠ 茅盾 (writer, tortoiseshell spectacles, *changshan*); 劉伯承 (50s wire spectacles, visorless cap) ≠ 林彪 (40s gaunt, fur-earflap winter cap) ≠ 傅作義 (50s broad weary heavy wool overcoat).
- **Two Mao eras:** `mao-zedong.jpg` (1930s–40s, leaner, dark hair, faded cotton tunic) ≠ `mao-zedong-prc.jpg` (1950s–60s, fuller older face, receding greying hair, formal slate-grey Zhongshan suit).
- **PRC 1949–1978:** 周恩來 (thick dark sweeping brows, refined charcoal-navy) ≠ 劉少奇 (silver-white swept hair, stern) ≠ 華國鋒 (broad calm dark-haired 50s) ≠ 王進喜 (winter oilfield work cap & jacket).
- **Reform & Handover:** 鄧小平 (compact 70s Zhongshan suit) ≠ 戴卓爾夫人 (blonde-grey tailored blue suit & pearls) ≠ 麥理浩 (tall European diplomat, silver hair) ≠ 霍英東 (leaner receding-hair HK businessman) ≠ 董建華 (fuller oval silver-haired HK Chief Executive).

## Prompt-log reminder

For each generated file, record filename, date (HKT), generator/model, and the exact verbatim prompt in `docs/art-prompts/portraits/s3-prompts-log.md`.
