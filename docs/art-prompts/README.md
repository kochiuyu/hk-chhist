# Artwork specs, prompts, and generated images

This folder is the GitHub record for historical figure portraits and comic-panel artwork. Store every artwork spec, the exact generation prompt, and the generated image here or at the canonical paths below.

## Division of labor

**Antigravity** follows the end-to-end procedure in [`docs/antigravity-comic-workflow.md`](../antigravity-comic-workflow.md): branch from latest `origin/main` using either one combined wave branch (`art/<wave-slug>`) when portraits and comics are produced together or separate branches (`art/<wave>-portraits`, then `art/<wave>-comics`) when run separately, generate portraits and text-free comic panels, log verbatim prompts, wire `figures.json` / `comics.json`, run the verification commands (including `npm run check:bubbles` and `npm run check:nameplates`), push the feature branch, and open a pull request against `main` with `gh pr create --base main`. It never pushes directly to `main` and never merges.

**HK-ChHist-Web** authors specs, reviews artwork and wiring, and inspects the pull request. GitHub Actions runs `npm run check:nameplates`, `npm run check:bubbles`, `npm run check:simulations`, and `npm run check:diagrams` on every pull request.

## Canonical file paths

| Kind | Path | Requirements |
| --- | --- | --- |
| Portraits | `public/images/figures/<id>.jpg` | `480×600` px, 4:5 vertical JPG, quality ~90, zero text, watermarks, or borders |
| Raw comic panels | `public/images/comics/<comic-id>/panel-01.jpg` … `panel-0N.jpg` | `1152×864` px, 4:3 RGB JPG, quality ~90; completely text-free: zero speech bubbles, narration boxes, captions, watermarks, or borders |
| Portrait specs | `docs/art-prompts/portraits/<wave>-portraits-spec.md` | Visual and costume cues for that grade or wave |
| Portrait prompt logs | `docs/art-prompts/portraits/<wave>-prompts-log.md` | Exact verbatim prompts for that wave’s portraits |
| Comic specs | `docs/art-prompts/comics/<comic-id>.md` | Panel-by-panel visual brief |
| Comic prompt logs | `docs/art-prompts/comics/<wave>-prompts-log.md` (or `<comic-id>-prompts-log.md` for a single strip) | Exact verbatim prompts for that wave or strip |

`<level>` is a grade slug such as `s1`. `<id>` matches the figure id in `figures.json`. `<comic-id>` matches the comic id in `comics.json`.

The five existing S1 comics keep their current panel filenames rather than the `panel-01.jpg` pattern. Use the exact paths in each comic spec and in `src/data/s1/comics.json`. All 25 existing panels are `1152×864` px, 4:3 JPG.

## Spec index

| Kind | File | Covers | Target branch | Output paths | Status |
| --- | --- | --- | --- | --- | --- |
| Portrait spec | [`portraits/s1-portraits-spec.md`](./portraits/s1-portraits-spec.md) | 36 S1 portraits merged in PR #12 | `art/s1-portraits` | `public/images/figures/<id>.jpg` | Merged |
| Portrait prompt log | [`portraits/s1-prompts-log.md`](./portraits/s1-prompts-log.md) | Verbatim prompts for those 36 portraits | `art/s1-portraits` | `docs/art-prompts/portraits/s1-prompts-log.md` | Merged |
| Portrait spec | [`portraits/s1-existing-14-portraits-spec.md`](./portraits/s1-existing-14-portraits-spec.md) | Refresh of the 14 earlier S1 portraits | `art/s1-refresh-14-portraits` | `public/images/figures/<id>.jpg` | Merged |
| Portrait prompt log | [`portraits/s1-existing-14-prompts-log.md`](./portraits/s1-existing-14-prompts-log.md) | Prompts for the 14 refreshed S1 portraits | `art/s1-refresh-14-portraits` | `docs/art-prompts/portraits/s1-existing-14-prompts-log.md` | Merged |
| Portrait spec | [`portraits/s1-wave2-portraits-spec.md`](./portraits/s1-wave2-portraits-spec.md) | 30 Wave 2 S1 portraits: 20 existing portraitless figures plus 10 new S1 figures | `art/s1-wave2-portraits` | `public/images/figures/<id>.jpg` | Merged |
| Portrait prompt log | [`portraits/s1-wave2-prompts-log.md`](./portraits/s1-wave2-prompts-log.md) | Prompts for the 30 Wave 2 S1 portraits | `art/s1-wave2-portraits` | `docs/art-prompts/portraits/s1-wave2-prompts-log.md` | Merged |
| Portrait spec | [`portraits/s1-wave3-portraits-spec.md`](./portraits/s1-wave3-portraits-spec.md) | 21 Wave 3 S1 portraits: 9 remaining portraitless figures plus 12 new S1 figures | `art/s1-wave3-portraits` | `public/images/figures/<id>.jpg` | Merged |
| Portrait prompt log | [`portraits/s1-wave3-prompts-log.md`](./portraits/s1-wave3-prompts-log.md) | Prompts for the 21 Wave 3 S1 portraits | `art/s1-wave3-portraits` | `docs/art-prompts/portraits/s1-wave3-prompts-log.md` | Merged |
| Portrait spec | [`portraits/s1-wave4-portraits-spec.md`](./portraits/s1-wave4-portraits-spec.md) | 22 Wave 4 S1 portraits for the new S1 figures | `art/s1-wave4-portraits` | `public/images/figures/<id>.jpg` | Merged |
| Portrait prompt log | [`portraits/s1-wave4-prompts-log.md`](./portraits/s1-wave4-prompts-log.md) | Prompts for the 22 Wave 4 S1 portraits | `art/s1-wave4-portraits` | `docs/art-prompts/portraits/s1-wave4-prompts-log.md` | Merged |
| Portrait spec | [`portraits/s2-portraits-spec.md`](./portraits/s2-portraits-spec.md) | 38 S2 portraits across Song, Yuan, Ming, and Qing | `art/s2-portraits` | `public/images/figures/<id>.jpg` | Merged |
| Portrait prompt log | [`portraits/s2-prompts-log.md`](./portraits/s2-prompts-log.md) | Prompts for the 38 S2 portraits | `art/s2-portraits` | `docs/art-prompts/portraits/s2-prompts-log.md` | Merged |
| Portrait spec | [`portraits/s3-portraits-spec.md`](./portraits/s3-portraits-spec.md) | 28 S3 portraits across Republican China, PRC, and Hong Kong handover | `art/s3-portraits` | `public/images/figures/<id>.jpg` | Merged |
| Portrait prompt log | [`portraits/s3-prompts-log.md`](./portraits/s3-prompts-log.md) | Prompts for the 28 S3 portraits | `art/s3-portraits` | `docs/art-prompts/portraits/s3-prompts-log.md` | Merged |
| Comic prompt logs | `comics/<comic-id>-prompts-log.md`, `comics/s1-wave1-prompts-log.md` … `s1-wave4-prompts-log.md` | Prompts for all 58 S1 comic strips (290 panels) | `art/s1-refresh-5-comics`, `art/s1-wave1-comics` … `art/s1-wave4-comics` | `docs/art-prompts/comics/` | Merged |
| S2 Wave 1 comic specs | 11 Song, Yuan & Ming comic specs below | 11 S2 strips (55 panels) covering Song–Yuan–Ming figures and topics | `art/s2-wave1-comics` | [`comics/s2-wave1-prompts-log.md`](./comics/s2-wave1-prompts-log.md) | Merged |
| S2 Wave 2 comic specs | 7 Qing comic specs below | 7 S2 strips (35 panels) covering Early/High/Late Qing figures and topics | `art/s2-wave2-comics` | `docs/art-prompts/comics/s2-wave2-prompts-log.md` | Spec ready |
| S3 comic specs | 13 Republican China, PRC & Handover comic specs below | 13 S3 strips (65 panels) covering all 28 S3 figures and 6 S3 topics | `art/s3-comics` | `docs/art-prompts/comics/s3-prompts-log.md` | Spec ready |
| Portrait spec | [`portraits/s1-wave5-portraits-spec.md`](./portraits/s1-wave5-portraits-spec.md) | 21 Wave 5 S1 portraits covering Major Events figures | `art/s1-wave5-portraits` | `public/images/figures/<id>.jpg` | Spec ready |
| Portrait spec | [`portraits/s2-wave3-portraits-spec.md`](./portraits/s2-wave3-portraits-spec.md) | 12 Wave 3 S2 portraits covering Major Events figures | `art/s2-wave3-portraits` | `public/images/figures/<id>.jpg` | Spec ready |
| Portrait spec | [`portraits/s3-wave2-portraits-spec.md`](./portraits/s3-wave2-portraits-spec.md) | 3 Wave 2 S3 portraits (`zhu-de`, `richard-nixon`, `henry-kissinger`) | `art/s3-wave2-portraits` | `public/images/figures/<id>.jpg` | Spec ready |
| S1 Wave 5 comic specs | 15 S1 Major Events comic specs below | 15 S1 strips (75 panels) covering remaining S1 Major Events | `art/s1-wave5-comics` | `docs/art-prompts/comics/s1-wave5-prompts-log.md` | Spec ready |
| S2 Wave 3 comic specs | 6 S2 Major Events comic specs below | 6 S2 strips (30 panels) covering remaining S2 Major Events | `art/s2-wave3-comics` | `docs/art-prompts/comics/s2-wave3-prompts-log.md` | Spec ready |
| S3 Wave 2 comic specs | 5 S3 Major Events comic specs below | 5 S3 strips (25 panels) covering remaining S3 Major Events | `art/s3-wave2-comics` | `docs/art-prompts/comics/s3-wave2-prompts-log.md` | Spec ready |
| Portrait spec | [`portraits/s1-qin-han-gaps-portraits-spec.md`](./portraits/s1-qin-han-gaps-portraits-spec.md) | 9 S1 Qin–Han gap portraits for remaining `/events/` comic rows | `art/s1-qin-han-gaps-portraits` | `public/images/figures/<id>.jpg` | Spec ready |
| S1 Qin–Han gap comic specs | 10 Qin–Han comic specs below | 10 S1 strips (50 panels) covering remaining Qin–Han `/events/` rows | `art/s1-qin-han-gaps-comics` | `docs/art-prompts/comics/s1-qin-han-gaps-prompts-log.md` | Spec ready |
| Handoff | [`s1-qin-han-gaps-handoff.md`](./s1-qin-han-gaps-handoff.md) | Portrait count, 10 spec paths, `relatedComics` notes, Antigravity checklist | `art/s1-qin-han-gaps-portraits` then `art/s1-qin-han-gaps-comics` | portraits then comics | Spec ready |
| Portrait spec | [`portraits/s1-western-regions-expansion-portraits-spec.md`](./portraits/s1-western-regions-expansion-portraits-spec.md) | 1 S1 portrait for `gan-ying` | `art/s1-western-regions-expansion-portraits` | `public/images/figures/gan-ying.jpg` | Spec ready |
| Comic spec | [`comics/zhangqian-second-mission-wusun.md`](./comics/zhangqian-second-mission-wusun.md) | 張騫再使烏孫與絲路開通 | `art/s1-western-regions-expansion-comics` | `public/images/comics/zhangqian-second-mission-wusun/panel-0N.jpg` | Spec ready |
| Comic spec | [`comics/banchao-ganying-western-regions.md`](./comics/banchao-ganying-western-regions.md) | 班超鎮西域與甘英出使大秦 | `art/s1-western-regions-expansion-comics` | `public/images/comics/banchao-ganying-western-regions/panel-0N.jpg` | Spec ready |
| Handoff | [`s1-zhangqian-banchao-handoff.md`](./s1-zhangqian-banchao-handoff.md) | Portrait count, 2 spec paths, `relatedComics` notes, Antigravity checklist | `art/s1-western-regions-expansion-portraits` then `art/s1-western-regions-expansion-comics` | portraits then comics | Spec ready |

### Existing S1 comic regeneration specs (5 — merged on `main`)

These five strips keep their current wired filenames. Do not rename them to `panel-01.jpg`.

| Comic ID | Spec | Covers | Panels | Target branch |
| --- | --- | --- | --- | --- |
| `jingke-assassination` | [`comics/jingke-assassination.md`](./comics/jingke-assassination.md) | 荊軻刺秦 | 5 | `art/s1-refresh-5-comics` |
| `qin-unification-standards` | [`comics/qin-unification-standards.md`](./comics/qin-unification-standards.md) | 書同文、統一度量衡 | 5 | `art/s1-refresh-5-comics` |
| `lingqu-lingnan` | [`comics/lingqu-lingnan.md`](./comics/lingqu-lingnan.md) | 靈渠與嶺南 | 5 | `art/s1-refresh-5-comics` |
| `wuchao-night-raid` | [`comics/wuchao-night-raid.md`](./comics/wuchao-night-raid.md) | 官渡・烏巢 | 5 | `art/s1-refresh-5-comics` |
| `chibi-red-cliffs` | [`comics/chibi-red-cliffs.md`](./comics/chibi-red-cliffs.md) | 赤壁火攻 | 5 | `art/s1-refresh-5-comics` |

### S1 Wave 1 comic specs (15 — merged on `main`)

All 15 Wave 1 strips (75 panels) are merged and wired in `src/data/s1/comics.json`. Output path: `public/images/comics/<slug>/panel-01.jpg` … `panel-05.jpg`.

| # | Slug | Spec | Covers | Figures | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | `wuding-fuhao` | [`comics/wuding-fuhao.md`](./comics/wuding-fuhao.md) | 武丁與婦好出征（殷墟甲骨） | `wu-ding`, `fu-hao` | Merged |
| 2 | `zhou-feudal-rites` | [`comics/zhou-feudal-rites.md`](./comics/zhou-feudal-rites.md) | 武王克商與周公輔成王 | `king-wu-zhou`, `duke-of-zhou`, `king-cheng-zhou` | Merged |
| 3 | `guanzhong-kuaiqiu` | [`comics/guanzhong-kuaiqiu.md`](./comics/guanzhong-kuaiqiu.md) | 管仲相齊與葵丘會盟 | `duke-huan-qi`, `guan-zhong` | Merged |
| 4 | `shangyang-reform` | [`comics/shangyang-reform.md`](./comics/shangyang-reform.md) | 商鞅立木為信與變法 | `shang-yang`, `duke-xiao-qin` | Merged |
| 5 | `hongmen-banquet` | [`comics/hongmen-banquet.md`](./comics/hongmen-banquet.md) | 楚漢相爭：鴻門宴 | `liu-bang`, `xiang-yu`, `zhang-liang`, `fan-zeng`, `fan-kuai` | Merged |
| 6 | `zhangqian-western-regions` | [`comics/zhangqian-western-regions.md`](./comics/zhangqian-western-regions.md) | 張騫出使西域 | `emperor-wu`, `zhang-qian` | Merged |
| 7 | `cailun-papermaking` | [`comics/cailun-papermaking.md`](./comics/cailun-papermaking.md) | 蔡倫改進造紙術 | `cai-lun`, `emperor-he-han` | Merged |
| 8 | `banchao-western-regions` | [`comics/banchao-western-regions.md`](./comics/banchao-western-regions.md) | 班超投筆從戎、經營西域 | `ban-chao` | Merged |
| 9 | `three-visits-cottage` | [`comics/three-visits-cottage.md`](./comics/three-visits-cottage.md) | 三顧草廬 | `liu-bei`, `zhuge-liang`, `guan-yu`, `zhang-fei` | Merged |
| 10 | `xiaowen-luoyang` | [`comics/xiaowen-luoyang.md`](./comics/xiaowen-luoyang.md) | 北魏孝文帝遷都洛陽與漢化 | `emperor-xiaowen`, `feng-dowager` | Merged |
| 11 | `sui-grand-canal` | [`comics/sui-grand-canal.md`](./comics/sui-grand-canal.md) | 隋煬帝開鑿大運河與營建東都 | `emperor-yang-sui`, `yuwen-kai` | Merged |
| 12 | `zhenguan-remonstrance` | [`comics/zhenguan-remonstrance.md`](./comics/zhenguan-remonstrance.md) | 貞觀之治：唐太宗納諫魏徵 | `tang-taizong`, `wei-zheng` | Merged |
| 13 | `princess-wencheng-tibet` | [`comics/princess-wencheng-tibet.md`](./comics/princess-wencheng-tibet.md) | 文成公主入藏 | `tang-taizong`, `princess-wencheng`, `songtsen-gampo` | Merged |
| 14 | `an-lushan-rebellion` | [`comics/an-lushan-rebellion.md`](./comics/an-lushan-rebellion.md) | 安史之亂：漁陽鼙鼓與睢陽保衛戰 | `tang-xuanzong`, `an-lushan`, `guo-ziyi`, `zhang-xun` | Merged |
| 15 | `xuanzang-journey-west` | [`comics/xuanzang-journey-west.md`](./comics/xuanzang-journey-west.md) | 玄奘西行天竺取經 | `xuanzang` | Merged |

Wave 1 Antigravity branch: `art/s1-wave1-comics`. Prompt log: [`comics/s1-wave1-prompts-log.md`](./comics/s1-wave1-prompts-log.md).

### S1 Wave 2 comic specs (14 — merged on `main`)

All 14 Wave 2 strips (70 panels) are merged and wired in `src/data/s1/comics.json`.

| # | Slug | Spec | Covers | Figures |
| --- | --- | --- | --- | --- |
| 16 | `pangeng-yin` | [`comics/pangeng-yin.md`](./comics/pangeng-yin.md) | 盤庚遷殷 | `pan-geng` |
| 17 | `fenghuo-eastern-zhou` | [`comics/fenghuo-eastern-zhou.md`](./comics/fenghuo-eastern-zhou.md) | 烽火戲諸侯與平王東遷 | `king-you-zhou`, `king-ping-zhou` |
| 18 | `goujian-perseverance` | [`comics/goujian-perseverance.md`](./comics/goujian-perseverance.md) | 越王勾踐臥薪嘗膽 | `goujian`, `fuchai` |
| 19 | `hundred-schools` | [`comics/hundred-schools.md`](./comics/hundred-schools.md) | 孔子周遊列國與百家爭鳴 | `confucius`, `mencius`, `mozi` |
| 20 | `dujiangyan-libing` | [`comics/dujiangyan-libing.md`](./comics/dujiangyan-libing.md) | 李冰修築都江堰 | `li-bing` |
| 21 | `mengtian-great-wall` | [`comics/mengtian-great-wall.md`](./comics/mengtian-great-wall.md) | 蒙恬北擊匈奴與築長城 | `meng-tian`, `qin-shi-huang` |
| 22 | `dazexiang-uprising` | [`comics/dazexiang-uprising.md`](./comics/dazexiang-uprising.md) | 陳勝吳廣大澤鄉起義 | `chen-sheng`, `wu-guang` |
| 23 | `zhaojun-frontier` | [`comics/zhaojun-frontier.md`](./comics/zhaojun-frontier.md) | 昭君出塞與漢匈和親 | `wang-zhaojun`, `emperor-yuan-han` |
| 24 | `zhangheng-seismoscope` | [`comics/zhangheng-seismoscope.md`](./comics/zhangheng-seismoscope.md) | 張衡發明候風地動儀 | `zhang-heng` |
| 25 | `eastern-jin-feishui` | [`comics/eastern-jin-feishui.md`](./comics/eastern-jin-feishui.md) | 東晉立國與淝水之戰 | `wang-dao`, `emperor-yuan-jin`, `fu-jian`, `xie-an` |
| 26 | `weijin-culture-yungang` | [`comics/weijin-culture-yungang.md`](./comics/weijin-culture-yungang.md) | 蘭亭雅集、歸去來兮與雲岡石窟 | `wang-xizhi`, `tao-yuanming`, `tanyao`, `taiwu` |
| 27 | `sui-kaihuang-rule` | [`comics/sui-kaihuang-rule.md`](./comics/sui-kaihuang-rule.md) | 隋文帝統一與開皇之治 | `emperor-wen-sui`, `gao-jiong`, `chen-houzhu` |
| 28 | `wuzetian-direnjie` | [`comics/wuzetian-direnjie.md`](./comics/wuzetian-direnjie.md) | 武則天稱帝與狄仁傑輔政 | `wu-zetian`, `di-renjie` |
| 29 | `tang-pingyang-tuenmun` | [`comics/tang-pingyang-tuenmun.md`](./comics/tang-pingyang-tuenmun.md) | 平陽公主娘子軍與唐代屯門軍鎮 | `princess-pingyang`, `jia-dan` |

Wave 2 Antigravity branch: `art/s1-wave2-comics`. Prompt log: [`comics/s1-wave2-prompts-log.md`](./comics/s1-wave2-prompts-log.md).

### S1 Wave 3 comic specs (12 — merged on `main`)

All 12 Wave 3 strips (60 panels) are merged and wired in `src/data/s1/comics.json`.

| # | Slug | Spec | Covers | Figures |
| --- | --- | --- | --- | --- |
| 30 | `yu-shang-dynasties` | [`comics/yu-shang-dynasties.md`](./comics/yu-shang-dynasties.md) | 大禹治水與夏商興替 | `yu-the-great`, `king-tang-shang` |
| 31 | `hezong-lianheng` | [`comics/hezong-lianheng.md`](./comics/hezong-lianheng.md) | 合縱連橫：蘇秦與張儀 | `su-qin`, `zhang-yi` |
| 32 | `wenjing-reign` | [`comics/wenjing-reign.md`](./comics/wenjing-reign.md) | 文景之治與休養生息 | `emperor-wen-han`, `emperor-jing-han` |
| 33 | `weiqing-huoqubing` | [`comics/weiqing-huoqubing.md`](./comics/weiqing-huoqubing.md) | 衛青、霍去病北擊匈奴 | `wei-qing`, `huo-qubing`, `emperor-wu` |
| 34 | `huoguang-yellow-turbans` | [`comics/huoguang-yellow-turbans.md`](./comics/huoguang-yellow-turbans.md) | 霍光輔政至東漢黃巾起義 | `huo-guang`, `zhang-jiao` |
| 35 | `sunquan-three-kingdoms` | [`comics/sunquan-three-kingdoms.md`](./comics/sunquan-three-kingdoms.md) | 孫權定江東與三國鼎立 | `sun-quan`, `cao-pi`, `zhou-yu` |
| 36 | `western-jin-unification` | [`comics/western-jin-unification.md`](./comics/western-jin-unification.md) | 晉武帝統一與八王之亂 | `emperor-wu-jin` |
| 37 | `late-sui-rebellions` | [`comics/late-sui-rebellions.md`](./comics/late-sui-rebellions.md) | 楊玄感反隋與瓦崗軍起義 | `yang-su`, `yang-xuangan`, `li-mi-wagang` |
| 38 | `xuanwumen-lijing` | [`comics/xuanwumen-lijing.md`](./comics/xuanwumen-lijing.md) | 玄武門之變與李靖滅東突厥（天可汗） | `li-jing`, `tang-taizong` |
| 39 | `kaiyuan-prosperity` | [`comics/kaiyuan-prosperity.md`](./comics/kaiyuan-prosperity.md) | 姚崇輔政與開元盛世 | `yao-chong`, `tang-xuanzong` |
| 40 | `lisu-huangchao` | [`comics/lisu-huangchao.md`](./comics/lisu-huangchao.md) | 李愬雪夜入蔡州與黃巢民變 | `li-su`, `huang-chao` |
| 41 | `yijing-maritime-silk-road` | [`comics/yijing-maritime-silk-road.md`](./comics/yijing-maritime-silk-road.md) | 義淨海路求法與海上絲路 | `yijing` |

Wave 3 Antigravity branch: `art/s1-wave3-comics`. Prompt log: [`comics/s1-wave3-prompts-log.md`](./comics/s1-wave3-prompts-log.md). These 12 strips contain 60 panels.

### S1 Wave 4 comic specs (12 — merged on `main`)

All 12 Wave 4 strips (60 panels) are merged and wired in `src/data/s1/comics.json`.

| # | Slug | Spec | Covers | Figures |
| --- | --- | --- | --- | --- |
| 42 | `muye-jiangziya` | [`comics/muye-jiangziya.md`](./comics/muye-jiangziya.md) | 牧野之戰與姜太公輔周 | `jiang-ziya`, `king-zhou-shang`, `king-wu-zhou` |
| 43 | `chengpu-duke-wen` | [`comics/chengpu-duke-wen.md`](./comics/chengpu-duke-wen.md) | 城濮之戰：晉文公退避三舍 | `duke-wen-jin`, `king-cheng-chu` |
| 44 | `linxiangru-lianpo` | [`comics/linxiangru-lianpo.md`](./comics/linxiangru-lianpo.md) | 藺相如完璧歸趙與負荊請罪 | `lin-xiangru`, `lian-po` |
| 45 | `changping-battle` | [`comics/changping-battle.md`](./comics/changping-battle.md) | 長平之戰與紙上談兵 | `bai-qi`, `zhao-kuo`, `lian-po` |
| 46 | `hanxin-gaixia` | [`comics/hanxin-gaixia.md`](./comics/hanxin-gaixia.md) | 韓信背水一戰與垓下之戰 | `han-xin`, `liu-bang`, `xiang-yu` |
| 47 | `dongzhongshu-simaqian` | [`comics/dongzhongshu-simaqian.md`](./comics/dongzhongshu-simaqian.md) | 董仲舒獨尊儒術與司馬遷著《史記》 | `dong-zhongshu`, `sima-qian`, `emperor-wu` |
| 48 | `wangmang-guangwu` | [`comics/wangmang-guangwu.md`](./comics/wangmang-guangwu.md) | 王莽改制與光武中興 | `wang-mang`, `emperor-guangwu-han` |
| 49 | `zuti-northern-expedition` | [`comics/zuti-northern-expedition.md`](./comics/zuti-northern-expedition.md) | 祖逖聞雞起舞與中流擊楫 | `zu-ti` |
| 50 | `zuchongzhi-jiasixie` | [`comics/zuchongzhi-jiasixie.md`](./comics/zuchongzhi-jiasixie.md) | 祖沖之圓周率與賈思勰《齊民要術》 | `zu-chongzhi`, `jia-sixie` |
| 51 | `liyuan-fangdu` | [`comics/liyuan-fangdu.md`](./comics/liyuan-fangdu.md) | 唐高祖建唐與房謀杜斷 | `li-yuan`, `fang-xuanling`, `du-ruhui`, `tang-taizong` |
| 52 | `jianzhen-eastward` | [`comics/jianzhen-eastward.md`](./comics/jianzhen-eastward.md) | 鑑真六次東渡日本 | `jianzhen` |
| 53 | `libai-dufu-tang-poetry` | [`comics/libai-dufu-tang-poetry.md`](./comics/libai-dufu-tang-poetry.md) | 李白與杜甫：盛唐氣象與安史詩史 | `li-bai`, `du-fu` |

Wave 4 Antigravity branch: `art/s1-wave4-comics`. Prompt log: [`comics/s1-wave4-prompts-log.md`](./comics/s1-wave4-prompts-log.md). These 12 strips contain 60 panels.

### S2 Wave 1 comic specs (11 — all 11 merged on `main`)

All 38 S2 canonical portraits are already merged on `main`. Output path: `public/images/comics/<slug>/panel-01.jpg` … `panel-05.jpg`.

| # | Slug | Spec | Covers | Figures | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | `chenqiao-song-founding` | [`comics/chenqiao-song-founding.md`](./comics/chenqiao-song-founding.md) | 後周整軍與趙匡胤陳橋建宋 | `zhou-shizong`, `zhao-kuangyin` | Merged |
| 2 | `southern-tang-wuyue-song` | [`comics/southern-tang-wuyue-song.md`](./comics/southern-tang-wuyue-song.md) | 宋平江南：李煜亡南唐與錢俶納土歸宋 | `li-yu`, `qian-chu`, `zhao-kuangyin` | Merged |
| 3 | `song-qingli-xining-reforms` | [`comics/song-qingli-xining-reforms.md`](./comics/song-qingli-xining-reforms.md) | 北宋變法與黨爭：范仲淹、王安石與司馬光 | `fan-zhongyan`, `wang-anshi`, `sima-guang` | Merged |
| 4 | `yuefei-wentianxiang-song` | [`comics/yuefei-wentianxiang-song.md`](./comics/yuefei-wentianxiang-song.md) | 兩宋抗爭：岳飛北伐與文天祥過零丁洋 | `yue-fei`, `wen-tianxiang` | Merged |
| 5 | `mongol-rise-yelu-chucai` | [`comics/mongol-rise-yelu-chucai.md`](./comics/mongol-rise-yelu-chucai.md) | 鐵木真統一蒙古與耶律楚材理財 | `temujin`, `yelu-chucai` | Merged |
| 6 | `kublai-yuan-guoshoujing` | [`comics/kublai-yuan-guoshoujing.md`](./comics/kublai-yuan-guoshoujing.md) | 忽必烈建元、行省管治與郭守敬修曆治水 | `kublai`, `guo-shoujing` | Merged |
| 7 | `zhuyuanzhang-founding-ming` | [`comics/zhuyuanzhang-founding-ming.md`](./comics/zhuyuanzhang-founding-ming.md) | 元末群雄與明朝建立：朱元璋、張士誠與徐達 | `zhu-yuanzhang`, `zhang-shicheng`, `xu-da` | Merged |
| 8 | `jianwen-yongle-jingnan` | [`comics/jianwen-yongle-jingnan.md`](./comics/jianwen-yongle-jingnan.md) | 建文削藩、靖難之役與永樂遷都 | `jianwen`, `yongle` | Merged |
| 9 | `zhenghe-maritime-voyages` | [`comics/zhenghe-maritime-voyages.md`](./comics/zhenghe-maritime-voyages.md) | 鄭和七下西洋 | `yongle`, `zheng-he` | Merged |
| 10 | `yuqian-qijiguang-defence` | [`comics/yuqian-qijiguang-defence.md`](./comics/yuqian-qijiguang-defence.md) | 明代邊防：于謙保衛北京與戚繼光抗倭守長城 | `yu-qian`, `qi-jiguang` | Merged |
| 11 | `zhangjuzheng-ricci-late-ming` | [`comics/zhangjuzheng-ricci-late-ming.md`](./comics/zhangjuzheng-ricci-late-ming.md) | 萬曆改革與西學東漸：張居正一條鞭法與利瑪竇來華 | `zhang-juzheng`, `matteo-ricci` | Merged |

S2 Wave 1 branch: `main` (originally `art/s2-wave1-comics`). Prompt log (55/55 complete): [`comics/s2-wave1-prompts-log.md`](./comics/s2-wave1-prompts-log.md). These 11 strips contain 55 panels.

### S2 Wave 2 comic specs (7 — ready to generate)

All 38 S2 canonical portraits are already merged on `main`. Output path: `public/images/comics/<slug>/panel-01.jpg` … `panel-05.jpg`.

| # | Slug | Spec | Covers | Figures |
| --- | --- | --- | --- | --- |
| 12 | `kangxi-sanfan-taiwan` | [`comics/kangxi-sanfan-taiwan.md`](./comics/kangxi-sanfan-taiwan.md) | 康熙平定三藩、收復台灣與遷界展界 | `kangxi`, `wu-sangui`, `shi-lang` |
| 13 | `yongzheng-qianlong-frontier` | [`comics/yongzheng-qianlong-frontier.md`](./comics/yongzheng-qianlong-frontier.md) | 康雍乾盛世與邊疆治理 | `kangxi`, `yongzheng`, `qianlong` |
| 14 | `opium-war-linzexu-chenhuacheng` | [`comics/opium-war-linzexu-chenhuacheng.md`](./comics/opium-war-linzexu-chenhuacheng.md) | 虎門銷煙與第一次鴉片戰爭：林則徐與陳化成 | `lin-zexu`, `chen-huacheng` |
| 15 | `taiping-hongxiuquan-zengguofan` | [`comics/taiping-hongxiuquan-zengguofan.md`](./comics/taiping-hongxiuquan-zengguofan.md) | 太平天國與湘軍崛起：洪秀全與曾國藩 | `hong-xiuquan`, `zeng-guofan` |
| 16 | `jiawu-dengshichang-lihongzhang` | [`comics/jiawu-dengshichang-lihongzhang.md`](./comics/jiawu-dengshichang-lihongzhang.md) | 甲午戰爭與《馬關條約》：鄧世昌與李鴻章 | `li-hongzhang`, `deng-shichang` |
| 17 | `self-strengthening-zhangzhidong-zhantianyou` | [`comics/self-strengthening-zhangzhidong-zhantianyou.md`](./comics/self-strengthening-zhangzhidong-zhantianyou.md) | 洋務實業與京張鐵路：李鴻章、張之洞與詹天佑 | `li-hongzhang`, `zhang-zhidong`, `zhan-tianyou` |
| 18 | `wuxu-reform-kangyouwei-liangqichao` | [`comics/wuxu-reform-kangyouwei-liangqichao.md`](./comics/wuxu-reform-kangyouwei-liangqichao.md) | 戊戌維新與報刊啟蒙：康有為與梁啟超 | `kang-youwei`, `liang-qichao` |

S2 Wave 2 branch: `art/s2-wave2-comics`. Planned prompt log: `docs/art-prompts/comics/s2-wave2-prompts-log.md`. These 7 strips contain 35 panels. Together, S2 Waves 1–2 cover all 38 S2 figures and all 8 S2 topics (18 strips, 90 panels).

### S3 comic specs (13 — ready to generate)

All 28 S3 canonical portraits are already merged on `main`. Output path: `public/images/comics/<slug>/panel-01.jpg` … `panel-05.jpg`. Keep `mao-zedong.jpg` (1930s–40s Yan'an) and `mao-zedong-prc.jpg` (1950s–60s PRC) strictly separated by era, and follow neutral textbook zero-emblem rules.

| # | Slug | Spec | Covers | Figures |
| --- | --- | --- | --- | --- |
| 1 | `xinhai-revolution-hk-wuchang` | [`comics/xinhai-revolution-hk-wuchang.md`](./comics/xinhai-revolution-hk-wuchang.md) | 香港革命網絡與辛亥革命：孫中山與中華民國成立 | `sun-yat-sen`, `yuan-shikai` |
| 2 | `early-republic-songjiaoren-caie` | [`comics/early-republic-songjiaoren-caie.md`](./comics/early-republic-songjiaoren-caie.md) | 民初政局與護國運動：宋教仁、袁世凱與蔡鍔 | `song-jiaoren`, `yuan-shikai`, `cai-e` |
| 3 | `new-culture-may4-peking` | [`comics/new-culture-may4-peking.md`](./comics/new-culture-may4-peking.md) | 新文化運動與五四風潮：陳獨秀、胡適與蔡元培 | `chen-duxiu`, `hu-shi`, `cai-yuanpei` |
| 4 | `first-united-front-shenggang` | [`comics/first-united-front-shenggang.md`](./comics/first-united-front-shenggang.md) | 第一次國共合作與省港大罷工：孫中山、廖仲愷與鄧中夏 | `sun-yat-sen`, `liao-zhongkai`, `deng-zhongxia` |
| 5 | `long-march-xian-incident` | [`comics/long-march-xian-incident.md`](./comics/long-march-xian-incident.md) | 國共分裂、長征與西安事變：蔣介石、毛澤東與張學良 | `chiang-kai-shek`, `mao-zedong`, `zhang-xueliang` |
| 6 | `anti-japanese-taierzhuang-yicheng` | [`comics/anti-japanese-taierzhuang-yicheng.md`](./comics/anti-japanese-taierzhuang-yicheng.md) | 全面抗戰正面戰場：李宗仁台兒莊大捷與張自忠宜城殉國 | `chiang-kai-shek`, `li-zongren`, `zhang-zizhong` |
| 7 | `hk-occupation-writers-rescue` | [`comics/hk-occupation-writers-rescue.md`](./comics/hk-occupation-writers-rescue.md) | 日佔香港與秘密大營救：茅盾撤離與港九抗日 | `mao-dun` |
| 8 | `chongqing-talks-dabie-advance` | [`comics/chongqing-talks-dabie-advance.md`](./comics/chongqing-talks-dabie-advance.md) | 重慶談判至挺進大別山：蔣介石、毛澤東與劉伯承 | `chiang-kai-shek`, `mao-zedong`, `liu-bocheng` |
| 9 | `three-campaigns-beiping-peace` | [`comics/three-campaigns-beiping-peace.md`](./comics/three-campaigns-beiping-peace.md) | 三大戰役與北平和平協議：林彪與傅作義 | `lin-biao`, `fu-zuoyi` |
| 10 | `prc-founding-daqing-diplomacy` | [`comics/prc-founding-daqing-diplomacy.md`](./comics/prc-founding-daqing-diplomacy.md) | 新中國建立、大慶開發與外交突破：毛澤東、王進喜與周恩來 | `mao-zedong-prc`, `wang-jinxi`, `zhou-enlai` |
| 11 | `cultural-revolution-transition-1976` | [`comics/cultural-revolution-transition-1976.md`](./comics/cultural-revolution-transition-1976.md) | 經濟調整、文化大革命與 1976 年轉折：劉少奇、毛澤東與華國鋒 | `liu-shaoqi`, `mao-zedong-prc`, `hua-guofeng` |
| 12 | `reform-opening-hk-prd` | [`comics/reform-opening-hk-prd.md`](./comics/reform-opening-hk-prd.md) | 改革開放起步與港商北上：鄧小平、麥理浩與霍英東 | `deng-xiaoping`, `murray-maclehose`, `henry-fok` |
| 13 | `hk-handover-basic-law` | [`comics/hk-handover-basic-law.md`](./comics/hk-handover-basic-law.md) | 中英談判、《基本法》與香港回歸：鄧小平、戴卓爾夫人與董建華 | `deng-xiaoping`, `margaret-thatcher`, `tung-chee-hwa` |

S3 branch: `art/s3-comics`. Planned prompt log: `docs/art-prompts/comics/s3-prompts-log.md`. These 13 strips contain 65 panels, covering all 28 S3 figures and all 6 S3 topics.

### S1 Wave 5 comic specs (15 — ready after S1 Wave 5 portraits)

Prerequisite: 21 new S1 portraits from [`portraits/s1-wave5-portraits-spec.md`](./portraits/s1-wave5-portraits-spec.md) (`art/s1-wave5-portraits`). Together with S1 Waves 1–4 and `relatedComics`, these 15 strips (75 panels) complete 100% of S1 Major Events (93/93). Output path: `public/images/comics/<slug>/panel-01.jpg` … `panel-05.jpg`.

| # | Slug | Spec | Covers | Figures |
| --- | --- | --- | --- | --- |
| 54 | `yangshao-liangzhu-origins` | [`comics/yangshao-liangzhu-origins.md`](./comics/yangshao-liangzhu-origins.md) | 仰韶彩陶與良渚玉琮：中華文明多元起源 | *(ensemble, no named IDs)* |
| 55 | `gonghe-regency-841bc` | [`comics/gonghe-regency-841bc.md`](./comics/gonghe-regency-841bc.md) | 國人暴動與共和行政 | `king-li-zhou`, `duke-mu-shao` |
| 56 | `three-jin-wuling-archery` | [`comics/three-jin-wuling-archery.md`](./comics/three-jin-wuling-archery.md) | 三家分晉與趙武靈王胡服騎射 | `king-wuling-zhao` |
| 57 | `qin-books-shaqiu-crisis` | [`comics/qin-books-shaqiu-crisis.md`](./comics/qin-books-shaqiu-crisis.md) | 焚書坑儒爭議與沙丘之變 | `qin-shi-huang`, `li-si`, `zhao-gao`, `qin-er-shi` |
| 58 | `julu-battle-qin-fall` | [`comics/julu-battle-qin-fall.md`](./comics/julu-battle-qin-fall.md) | 巨鹿之戰與秦朝滅亡 | `xiang-yu`, `liu-bang`, `qin-er-shi` |
| 59 | `han-wu-governance-nanyue-west` | [`comics/han-wu-governance-nanyue-west.md`](./comics/han-wu-governance-nanyue-west.md) | 察舉、推恩令、平南越與西域都護 | `emperor-wu`, `zhufu-yan`, `zheng-ji` |
| 60 | `eastern-han-consort-partisans` | [`comics/eastern-han-consort-partisans.md`](./comics/eastern-han-consort-partisans.md) | 東漢外戚專權與第一次黨錮之禍 | `liang-ji`, `li-ying` |
| 61 | `dongzhuo-caocao-xudu` | [`comics/dongzhuo-caocao-xudu.md`](./comics/dongzhuo-caocao-xudu.md) | 董卓入洛陽與曹操迎獻帝至許 | `dong-zhuo`, `emperor-xian-han`, `cao-cao` |
| 62 | `yiling-luxun-fire` | [`comics/yiling-luxun-fire.md`](./comics/yiling-luxun-fire.md) | 夷陵之戰：陸遜火攻蜀營 | `lu-xun`, `liu-bei`, `sun-quan` |
| 63 | `gaopingling-sima-yi` | [`comics/gaopingling-sima-yi.md`](./comics/gaopingling-sima-yi.md) | 高平陵之變與司馬氏掌權 | `sima-yi`, `cao-shuang` |
| 64 | `liuyuan-western-jin-jiangnan` | [`comics/liuyuan-western-jin-jiangnan.md`](./comics/liuyuan-western-jin-jiangnan.md) | 劉淵建漢、西晉滅亡與江南僑州郡縣 | `liu-yuan`, `emperor-yuan-jin`, `wang-dao` |
| 65 | `kumarajiva-changan-translation` | [`comics/kumarajiva-changan-translation.md`](./comics/kumarajiva-changan-translation.md) | 鳩摩羅什長安譯經與文化交融 | `kumarajiva` |
| 66 | `liuyu-northern-southern-dynasties` | [`comics/liuyu-northern-southern-dynasties.md`](./comics/liuyu-northern-southern-dynasties.md) | 劉裕建宋、北魏統一北方與北周滅齊 | `liu-yu`, `taiwu` |
| 67 | `sui-goguryeo-jiangdu-mutiny` | [`comics/sui-goguryeo-jiangdu-mutiny.md`](./comics/sui-goguryeo-jiangdu-mutiny.md) | 隋征高句麗受挫與江都兵變 | `emperor-yang-sui`, `yuwen-huaji` |
| 68 | `late-tang-taxes-factions` | [`comics/late-tang-taxes-factions.md`](./comics/late-tang-taxes-factions.md) | 兩稅法、永貞革新、牛李黨爭與甘露之變 | `yang-yan`, `wang-shuwen`, `tang-wenzong` |

S1 Wave 5 branch: `art/s1-wave5-comics`. Planned prompt log: `docs/art-prompts/comics/s1-wave5-prompts-log.md`. These 15 strips contain 75 panels.

### S2 Wave 3 comic specs (6 — ready after S2 Wave 3 portraits)

Prerequisite: 12 new S2 portraits from [`portraits/s2-wave3-portraits-spec.md`](./portraits/s2-wave3-portraits-spec.md) (`art/s2-wave3-portraits`). Together with S2 Waves 1–2 and `relatedComics`, these 6 strips (30 panels) complete 100% of S2 Major Events (70/70). Output path: `public/images/comics/<slug>/panel-01.jpg` … `panel-05.jpg`.

| # | Slug | Spec | Covers | Figures |
| --- | --- | --- | --- | --- |
| 19 | `five-dynasties-zhuwen-shijingtang` | [`comics/five-dynasties-zhuwen-shijingtang.md`](./comics/five-dynasties-zhuwen-shijingtang.md) | 朱溫代唐與石敬瑭建後晉 | `zhu-wen`, `shi-jingtang` |
| 20 | `song-jiaozi-quanzhou-hk-salt` | [`comics/song-jiaozi-quanzhou-hk-salt.md`](./comics/song-jiaozi-quanzhou-hk-salt.md) | 交子、泉州港與香港鹽珠：宋代商貿與科技 | `bi-sheng`, `shen-kuo` |
| 21 | `yuan-exams-red-turbans` | [`comics/yuan-exams-red-turbans.md`](./comics/yuan-exams-red-turbans.md) | 元朝科舉重開與紅巾軍起義 | `zhu-yuanzhang` |
| 22 | `late-ming-hongtaiji-qing-1644` | [`comics/late-ming-hongtaiji-qing-1644.md`](./comics/late-ming-hongtaiji-qing-1644.md) | 明清易代：陝西民變、皇太極建清與清軍入關 | `li-zicheng`, `chongzhen`, `nurhaci`, `hong-taiji`, `wu-sangui` |
| 23 | `guangzhou-second-opium-kowloon` | [`comics/guangzhou-second-opium-kowloon.md`](./comics/guangzhou-second-opium-kowloon.md) | 丁稅定額、廣州一口通商與第二次鴉片戰爭 | `kangxi`, `qianlong`, `emperor-xianfeng`, `prince-gong` |
| 24 | `boxer-new-policies-1911` | [`comics/boxer-new-policies-1911.md`](./comics/boxer-new-policies-1911.md) | 八國聯軍、清末新政與武昌起義 | `empress-dowager-cixi`, `emperor-guangxu`, `li-hongzhang` |

S2 Wave 3 branch: `art/s2-wave3-comics`. Planned prompt log: `docs/art-prompts/comics/s2-wave3-prompts-log.md`. These 6 strips contain 30 panels.

### S3 Wave 2 comic specs (5 — ready after S3 Wave 2 portraits)

Prerequisite: 3 new S3 portraits from [`portraits/s3-wave2-portraits-spec.md`](./portraits/s3-wave2-portraits-spec.md) (`art/s3-wave2-portraits`). Together with S3 Wave 1 (13 strips), these 5 strips (25 panels) complete 100% of S3 Major Events (74/74). Strictly neutral textbook zero-emblem/zero-star/zero-pin/zero-gore rules apply. Output path: `public/images/comics/<slug>/panel-01.jpg` … `panel-05.jpg`.

| # | Slug | Spec | Covers | Figures |
| --- | --- | --- | --- | --- |
| 14 | `revive-china-cpc-nanjing-1894-1927` | [`comics/revive-china-cpc-nanjing-1894-1927.md`](./comics/revive-china-cpc-nanjing-1894-1927.md) | 興中會、二十一條、中共一大與南京國府 | `sun-yat-sen`, `yuan-shikai`, `chen-duxiu`, `chiang-kai-shek` |
| 15 | `nanjing-1937-memory-testimony` | [`comics/nanjing-1937-memory-testimony.md`](./comics/nanjing-1937-memory-testimony.md) | 南京陷落、庇護與歷史記憶 | `chiang-kai-shek` |
| 16 | `early-prc-constitution-korea-1949-1956` | [`comics/early-prc-constitution-korea-1949-1956.md`](./comics/early-prc-constitution-korea-1949-1956.md) | 建國綱領、韓戰、首部憲法與三大改造 | `mao-zedong-prc`, `zhou-enlai`, `zhu-de`, `liu-shaoqi` |
| 17 | `great-leap-sino-soviet-hk-1949-1967` | [`comics/great-leap-sino-soviet-hk-1949-1967.md`](./comics/great-leap-sino-soviet-hk-1949-1967.md) | 移民來港、大躍進、蘇聯撤專家與六七反思 | `liu-shaoqi`, `zhou-enlai` |
| 18 | `us-china-coastal-wto-cepa-1979-2003` | [`comics/us-china-coastal-wto-cepa-1979-2003.md`](./comics/us-china-coastal-wto-cepa-1979-2003.md) | 中美建交、沿海開放、入世與 CEPA | `richard-nixon`, `henry-kissinger`, `deng-xiaoping`, `tung-chee-hwa` |

S3 Wave 2 branch: `art/s3-wave2-comics`. Planned prompt log: `docs/art-prompts/comics/s3-wave2-prompts-log.md`. These 5 strips contain 25 panels. Together, all 115 comic specs cover 237/237 Important Events across S1–S3.

### S1 Qin–Han gap comic specs (10 — ready after 9 gap portraits)

Prerequisite: 9 new S1 portraits from [`portraits/s1-qin-han-gaps-portraits-spec.md`](./portraits/s1-qin-han-gaps-portraits-spec.md) (`art/s1-qin-han-gaps-portraits`). Master handoff: [`s1-qin-han-gaps-handoff.md`](./s1-qin-han-gaps-handoff.md). `qin-measures-214bc` already maps to the existing `lingqu-lingnan` strip. After `fenshu-kengru` is wired, add `"qin-measures-212bc": "fenshu-kengru"` to `relatedComics`. Output path: `public/images/comics/<slug>/panel-01.jpg` … `panel-05.jpg`.

| # | Slug | Spec | Covers | Figures |
| --- | --- | --- | --- | --- |
| 1 | `fenshu-kengru` | [`comics/fenshu-kengru.md`](./comics/fenshu-kengru.md) | 焚書坑儒 (`qin-measures-213bc`, also `qin-measures-212bc`) | `qin-shi-huang`, `li-si` |
| 2 | `shaqiu-plot-huhai` | [`comics/shaqiu-plot-huhai.md`](./comics/shaqiu-plot-huhai.md) | 沙丘之變與胡亥繼位 (`qin-fall-210bc`) | `qin-shi-huang`, `zhao-gao`, `li-si`, `qin-er-shi` |
| 3 | `julu-battle-xiangyu` | [`comics/julu-battle-xiangyu.md`](./comics/julu-battle-xiangyu.md) | 巨鹿之戰：破釜沉舟 (`qin-fall-207bc`) | `xiang-yu` |
| 4 | `qin-fall-xianyang` | [`comics/qin-fall-xianyang.md`](./comics/qin-fall-xianyang.md) | 劉邦入咸陽與秦朝滅亡 (`qin-fall-207`) | `liu-bang`, `ziying` |
| 5 | `han-chaju-xiaolian` | [`comics/han-chaju-xiaolian.md`](./comics/han-chaju-xiaolian.md) | 漢武帝推行察舉孝廉 (`han-founding-wu-134bc`) | `emperor-wu` |
| 6 | `han-tui-en-ling` | [`comics/han-tui-en-ling.md`](./comics/han-tui-en-ling.md) | 主父偃獻策與推恩令 (`han-founding-wu-127bc`) | `emperor-wu`, `zhufu-yan` |
| 7 | `han-nanyue-panyu` | [`comics/han-nanyue-panyu.md`](./comics/han-nanyue-panyu.md) | 漢平南越與番禺歸漢 (`nanyue-annexed`) | `emperor-wu` |
| 8 | `western-regions-protectorate` | [`comics/western-regions-protectorate.md`](./comics/western-regions-protectorate.md) | 鄭吉與西域都護府設立 (`western-regions-60bc`) | `emperor-xuan-han`, `zheng-ji` |
| 9 | `han-huandi-liangji` | [`comics/han-huandi-liangji.md`](./comics/han-huandi-liangji.md) | 漢桓帝聯宦官誅梁冀 (`consort-eunuch-159`) | `emperor-huan-han`, `liang-ji` |
| 10 | `eastern-han-danggu` | [`comics/eastern-han-danggu.md`](./comics/eastern-han-danggu.md) | 東漢黨錮之禍 (`consort-eunuch-166`) | `li-ying`, `emperor-huan-han` |

S1 Qin–Han gaps branch: `art/s1-qin-han-gaps-comics`. Planned prompt log: `docs/art-prompts/comics/s1-qin-han-gaps-prompts-log.md`. These 10 strips contain 50 panels.

## Antigravity quick start — S1 Waves 1–4, S2 Waves 1–2, and S3 comics

Copy one of the blocks below. Follow [`docs/antigravity-comic-workflow.md`](../antigravity-comic-workflow.md) for branch, JSON wiring, verification, and pull-request rules. Never push to `main`. Never merge.

**Whole Wave 1 (portraits already on `main`):**

```text
Branch: art/s1-wave1-comics
Read: docs/art-prompts/README.md and every file in the Wave 1 table above
For each slug: generate public/images/comics/<slug>/panel-01.jpg … panel-05.jpg
Size: 1152×864 RGB JPG, quality ~90, completely text-free
References: public/images/figures/<id>.jpg listed in that slug’s spec
Log every verbatim prompt in docs/art-prompts/comics/s1-wave1-prompts-log.md
```

**Whole Wave 2 (after Wave 2 portraits are merged):**

```text
Branch: art/s1-wave2-comics
Prerequisite: public/images/figures/<id>.jpg from art/s1-wave2-portraits
Read: docs/art-prompts/README.md and every file in the Wave 2 table above
For each slug: generate public/images/comics/<slug>/panel-01.jpg … panel-05.jpg
Size: 1152×864 RGB JPG, quality ~90, completely text-free
References: public/images/figures/<id>.jpg listed in that slug’s spec
Log every verbatim prompt in docs/art-prompts/comics/s1-wave2-prompts-log.md
```

**Whole Wave 3 (after Wave 3 portraits are merged):**

```text
Branch: art/s1-wave3-comics
Prerequisite: public/images/figures/<id>.jpg from art/s1-wave3-portraits
Read: docs/art-prompts/README.md and every file in the Wave 3 table above
For each slug: generate public/images/comics/<slug>/panel-01.jpg … panel-05.jpg
Size: 1152×864 RGB JPG, quality ~90, completely text-free
References: public/images/figures/<id>.jpg listed in that slug’s spec
Log every verbatim prompt in docs/art-prompts/comics/s1-wave3-prompts-log.md
```

**Whole Wave 4 (after Wave 4 portraits are merged):**

```text
Branch: art/s1-wave4-comics
Prerequisite: public/images/figures/<id>.jpg from art/s1-wave4-portraits
Read: docs/art-prompts/README.md and every file in the Wave 4 table above
For each slug: generate public/images/comics/<slug>/panel-01.jpg … panel-05.jpg
Size: 1152×864 RGB JPG, quality ~90, completely text-free
References: public/images/figures/<id>.jpg listed in that slug’s spec
Log every verbatim prompt in docs/art-prompts/comics/s1-wave4-prompts-log.md
```

**Whole S2 Wave 1 (Song, Yuan & Ming — all 38 S2 portraits already on `main`):**

```text
Branch: art/s2-wave1-comics
Read: docs/art-prompts/README.md and every file in the S2 Wave 1 table above
For each slug: generate public/images/comics/<slug>/panel-01.jpg … panel-05.jpg
Size: 1152×864 RGB JPG, quality ~90, completely text-free
References: public/images/figures/<id>.jpg listed in that slug’s spec
Log every verbatim prompt in docs/art-prompts/comics/s2-wave1-prompts-log.md
```

**Whole S2 Wave 2 (Qing — all 38 S2 portraits already on `main`):**

```text
Branch: art/s2-wave2-comics
Read: docs/art-prompts/README.md and every file in the S2 Wave 2 table above
For each slug: generate public/images/comics/<slug>/panel-01.jpg … panel-05.jpg
Size: 1152×864 RGB JPG, quality ~90, completely text-free
References: public/images/figures/<id>.jpg listed in that slug’s spec
Log every verbatim prompt in docs/art-prompts/comics/s2-wave2-prompts-log.md
```

**Whole S3 (Republican China, PRC & Handover — all 28 S3 portraits already on `main`):**

```text
Branch: art/s3-comics
Read: docs/art-prompts/README.md and every file in the S3 table above
For each slug: generate public/images/comics/<slug>/panel-01.jpg … panel-05.jpg
Size: 1152×864 RGB JPG, quality ~90, completely text-free and emblem/star/pin-free
References: public/images/figures/<id>.jpg listed in that slug’s spec (keep mao-zedong.jpg vs mao-zedong-prc.jpg separated by era)
Log every verbatim prompt in docs/art-prompts/comics/s3-prompts-log.md
```

**Whole S1 Wave 5 (Major Events — after S1 Wave 5 portraits):**

```text
Branch: art/s1-wave5-comics
Prerequisite: 21 portraits from docs/art-prompts/portraits/s1-wave5-portraits-spec.md (art/s1-wave5-portraits)
Read: docs/art-prompts/README.md and every file in the S1 Wave 5 table above
For each slug: generate public/images/comics/<slug>/panel-01.jpg … panel-05.jpg
Size: 1152×864 RGB JPG, quality ~90, completely text-free
References: public/images/figures/<id>.jpg listed in that slug’s spec
Log every verbatim prompt in docs/art-prompts/comics/s1-wave5-prompts-log.md
```

**Whole S2 Wave 3 (Major Events — after S2 Wave 3 portraits):**

```text
Branch: art/s2-wave3-comics
Prerequisite: 12 portraits from docs/art-prompts/portraits/s2-wave3-portraits-spec.md (art/s2-wave3-portraits)
Read: docs/art-prompts/README.md and every file in the S2 Wave 3 table above
For each slug: generate public/images/comics/<slug>/panel-01.jpg … panel-05.jpg
Size: 1152×864 RGB JPG, quality ~90, completely text-free
References: public/images/figures/<id>.jpg listed in that slug’s spec
Log every verbatim prompt in docs/art-prompts/comics/s2-wave3-prompts-log.md
```

**Whole S3 Wave 2 (Major Events — after S3 Wave 2 portraits):**

```text
Branch: art/s3-wave2-comics
Prerequisite: 3 portraits from docs/art-prompts/portraits/s3-wave2-portraits-spec.md (art/s3-wave2-portraits)
Read: docs/art-prompts/README.md and every file in the S3 Wave 2 table above
For each slug: generate public/images/comics/<slug>/panel-01.jpg … panel-05.jpg
Size: 1152×864 RGB JPG, quality ~90, completely text-free and emblem/star/pin-free
References: public/images/figures/<id>.jpg listed in that slug’s spec
Log every verbatim prompt in docs/art-prompts/comics/s3-wave2-prompts-log.md
```

**One comic by slug:**

```text
Example slug: hongmen-banquet
Branch: art/comic-hongmen-banquet
Spec: docs/art-prompts/comics/hongmen-banquet.md
Output: public/images/comics/hongmen-banquet/panel-01.jpg … panel-05.jpg
If the slug is in the Wave 1 table, portraits are already on main.
If the slug is in the Wave 2 table, wait until those portrait files exist.
If the slug is in the Wave 3 table, wait until those portrait files exist.
If the slug is in the Wave 4 table, wait until those portrait files exist.
For S2 Waves 1–2 and S3 Wave 1 slugs, all canonical portraits are already on main.
For S1 Wave 5, S2 Wave 3, and S3 Wave 2 slugs, wait until their wave portraits exist.
For S1 Qin–Han gap slugs, wait until the 9 portraits in `s1-qin-han-gaps-portraits-spec.md` exist.
Log prompts in the matching wave log, and name the slug in each log entry.
```

Replace `hongmen-banquet` with any slug from the tables above. The spec filename always matches `docs/art-prompts/comics/<slug>.md`.

## Recommended regeneration order

1. Refresh the 14 earlier portraits first on branch `art/s1-refresh-14-portraits`, using [`portraits/s1-existing-14-portraits-spec.md`](./portraits/s1-existing-14-portraits-spec.md).
2. Then refresh the 5 comics’ raw panels on branch `art/s1-refresh-5-comics`, using the comic specs above and the canonical portraits in `public/images/figures/<id>.jpg` (the 36 from PR #12 plus the 14 refreshed portraits) as character references.
3. Generate the 30 Wave 2 S1 portraits on branch `art/s1-wave2-portraits`, using [`portraits/s1-wave2-portraits-spec.md`](./portraits/s1-wave2-portraits-spec.md). Save files to `public/images/figures/<id>.jpg` and log prompts in `docs/art-prompts/portraits/s1-wave2-prompts-log.md`.
4. Generate the 15 Wave 1 S1 comics on `art/s1-wave1-comics` (or `art/comic-<slug>`). These can start immediately.
5. After Wave 2 portraits are merged, generate the 14 Wave 2 S1 comics on `art/s1-wave2-comics` (or `art/comic-<slug>`).
6. Generate the 21 Wave 3 S1 portraits on branch `art/s1-wave3-portraits`, using [`portraits/s1-wave3-portraits-spec.md`](./portraits/s1-wave3-portraits-spec.md). Save files to `public/images/figures/<id>.jpg` and log prompts in `docs/art-prompts/portraits/s1-wave3-prompts-log.md`.
7. After Wave 3 portraits are merged, generate the 12 Wave 3 S1 comics on `art/s1-wave3-comics` (or `art/comic-<slug>`).
8. Generate the 22 Wave 4 S1 portraits on branch `art/s1-wave4-portraits`, using [`portraits/s1-wave4-portraits-spec.md`](./portraits/s1-wave4-portraits-spec.md). Save files to `public/images/figures/<id>.jpg` and log prompts in `docs/art-prompts/portraits/s1-wave4-prompts-log.md`.
9. After Wave 4 portraits are merged, generate the 12 Wave 4 S1 comics on `art/s1-wave4-comics` (or `art/comic-<slug>`).
10. Generate the 38 S2 portraits on branch `art/s2-portraits`, using [`portraits/s2-portraits-spec.md`](./portraits/s2-portraits-spec.md). Save files to `public/images/figures/<id>.jpg` and log prompts in `docs/art-prompts/portraits/s2-prompts-log.md`.
11. Generate the 28 S3 portraits on branch `art/s3-portraits`, using [`portraits/s3-portraits-spec.md`](./portraits/s3-portraits-spec.md). Save files to `public/images/figures/<id>.jpg` and log prompts in `docs/art-prompts/portraits/s3-prompts-log.md`.
12. Generate the 11 S2 Wave 1 comics (Song, Yuan & Ming) on `art/s2-wave1-comics` (or `art/comic-<slug>`). All 38 S2 portraits are already on `main`.
13. Generate the 7 S2 Wave 2 comics (Qing) on `art/s2-wave2-comics` (or `art/comic-<slug>`).
14. Generate the 13 S3 comics (Republican China, PRC & Handover) on `art/s3-comics` (or `art/comic-<slug>`). All 28 S3 portraits are already on `main`.
15. Generate the 21 S1 Wave 5 portraits on `art/s1-wave5-portraits`, using [`portraits/s1-wave5-portraits-spec.md`](./portraits/s1-wave5-portraits-spec.md). Log prompts in `docs/art-prompts/portraits/s1-wave5-prompts-log.md`.
16. After S1 Wave 5 portraits exist, generate the 15 S1 Wave 5 comics on `art/s1-wave5-comics` (completing 93/93 S1 Major Events).
17. Generate the 12 S2 Wave 3 portraits on `art/s2-wave3-portraits`, using [`portraits/s2-wave3-portraits-spec.md`](./portraits/s2-wave3-portraits-spec.md). Log prompts in `docs/art-prompts/portraits/s2-wave3-prompts-log.md`.
18. After S2 Wave 3 portraits exist, generate the 6 S2 Wave 3 comics on `art/s2-wave3-comics` (completing 70/70 S2 Major Events).
19. Generate the 3 S3 Wave 2 portraits on `art/s3-wave2-portraits`, using [`portraits/s3-wave2-portraits-spec.md`](./portraits/s3-wave2-portraits-spec.md). Log prompts in `docs/art-prompts/portraits/s3-wave2-prompts-log.md`.
20. After S3 Wave 2 portraits exist, generate the 5 S3 Wave 2 comics on `art/s3-wave2-comics` (completing 74/74 S3 Major Events).
21. Generate the 9 S1 Qin–Han gap portraits on `art/s1-qin-han-gaps-portraits`, using [`portraits/s1-qin-han-gaps-portraits-spec.md`](./portraits/s1-qin-han-gaps-portraits-spec.md). Log prompts in `docs/art-prompts/portraits/s1-qin-han-gaps-portraits-prompts-log.md`.
22. After those portraits exist, generate the 10 S1 Qin–Han gap comics on `art/s1-qin-han-gaps-comics`, following [`s1-qin-han-gaps-handoff.md`](./s1-qin-han-gaps-handoff.md). After wiring `fenshu-kengru`, add `"qin-measures-212bc": "fenshu-kengru"` to `relatedComics`.
23. Generate the `gan-ying` portrait on `art/s1-western-regions-expansion-portraits`, using [`portraits/s1-western-regions-expansion-portraits-spec.md`](./portraits/s1-western-regions-expansion-portraits-spec.md). Then generate the two Western Regions expansion comics, following [`s1-zhangqian-banchao-handoff.md`](./s1-zhangqian-banchao-handoff.md).

Never push any portrait or comic wave directly to `main`, and never merge PRs yourself.

## Prompt log format

Every generated image committed by Antigravity must have a matching entry in its `*-prompts-log.md`. Record:

- filename
- date (HKT)
- generator / model used
- reference portrait file(s) used, if any
- the exact verbatim prompt

## Branch naming

Waves that include both missing portraits and comics may use either a single combined feature branch `art/<wave-slug>` (example: `art/s1-qin-han-gaps`, generating and wiring the portraits before drawing comics that reference them) or separate branches (`art/<wave>-portraits` then `art/<wave>-comics`).

Examples: `art/s1-portraits` (or `art/s1-portraits-batch1`), `art/comic-<comic-id>`, `art/s1-refresh-14-portraits`, `art/s1-refresh-5-comics`, `art/s1-wave2-portraits` … `art/s1-wave5-portraits`, `art/s1-wave1-comics` … `art/s1-wave5-comics`, `art/s1-qin-han-gaps` (or `art/s1-qin-han-gaps-portraits` and `art/s1-qin-han-gaps-comics`), `art/s2-portraits`, `art/s2-wave3-portraits`, `art/s3-portraits`, `art/s3-wave2-portraits`, `art/s2-wave1-comics` … `art/s2-wave3-comics`, `art/s3-comics`, and `art/s3-wave2-comics`. Always branch from latest `origin/main`. Never push directly to `main`, and never merge PRs yourself.

## Visual consistency and distinction

- Always reuse existing portraits in `public/images/figures/<id>.jpg` as visual references whenever a figure appears in a comic strip.
- Keep main characters unmistakably distinct in age, face shape, facial hair, headgear, and palette.
- Keep supporting characters visually distinct from main characters and from each other.
