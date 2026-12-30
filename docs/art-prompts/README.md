# Artwork specs, prompts, and generated images

This folder is the GitHub record for historical figure portraits and comic-panel artwork. Store every artwork spec, the exact generation prompt, and the generated image here or at the canonical paths below.

## Division of labor

**Antigravity** follows the end-to-end procedure in [`docs/antigravity-comic-workflow.md`](../antigravity-comic-workflow.md): pull latest `main`, work on `art/<wave-slug>`, generate portraits and text-free comic panels, log verbatim prompts, wire `figures.json` / `comics.json`, run the verification commands, push the feature branch, and open a pull request against `main` with `gh pr create --base main`. It never pushes directly to `main` and never merges.

**HK-ChHist-Web** authors specs, reviews artwork and wiring, and inspects the pull request. GitHub Actions runs `npm run check:nameplates` on every pull request.

## Canonical file paths

| Kind | Path | Requirements |
| --- | --- | --- |
| Portraits | `public/images/figures/<id>.jpg` | `480×600` px, 4:5 vertical JPG, quality ~90, zero text, watermarks, or borders |
| Raw comic panels | `public/images/comics/<comic-id>/panel-01.jpg` … `panel-0N.jpg` | `1152×864` px, 4:3 RGB JPG, quality ~90; completely text-free: zero speech bubbles, narration boxes, captions, watermarks, or borders |
| Portrait specs | `docs/art-prompts/portraits/<level>-portraits-spec.md` | Visual and costume cues for that grade |
| Portrait prompt logs | `docs/art-prompts/portraits/<level>-prompts-log.md` | Exact prompts for that grade’s portraits |
| Comic specs | `docs/art-prompts/comics/<comic-id>.md` | Panel-by-panel visual brief |
| Comic prompt logs | `docs/art-prompts/comics/<comic-id>-prompts-log.md` | Exact prompts for that strip |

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
| Portrait spec | [`portraits/s2-portraits-spec.md`](./portraits/s2-portraits-spec.md) | 38 S2 portraits across Song, Yuan, Ming, and Qing | `art/s2-portraits` | `public/images/figures/<id>.jpg` | Spec ready |
| Portrait prompt log | `portraits/s2-prompts-log.md` | To be written by Antigravity on `art/s2-portraits` | `art/s2-portraits` | `docs/art-prompts/portraits/s2-prompts-log.md` | Pending Antigravity |
| Portrait spec | [`portraits/s3-portraits-spec.md`](./portraits/s3-portraits-spec.md) | 28 S3 portraits across Republican China, PRC, and Hong Kong handover | `art/s3-portraits` | `public/images/figures/<id>.jpg` | Spec ready |
| Portrait prompt log | `portraits/s3-prompts-log.md` | To be written by Antigravity on `art/s3-portraits` | `art/s3-portraits` | `docs/art-prompts/portraits/s3-prompts-log.md` | Pending Antigravity |
| Comic prompt logs | `comics/<comic-id>-prompts-log.md`, `comics/s1-wave1-prompts-log.md` … `s1-wave4-prompts-log.md` | Prompts for all 58 S1 comic strips (290 panels) | `art/s1-refresh-5-comics`, `art/s1-wave1-comics` … `art/s1-wave4-comics` | `docs/art-prompts/comics/` | Merged |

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

## Antigravity quick start — S1 Wave 1, Wave 2, Wave 3, and Wave 4 comics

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
Log prompts in the matching wave log, and name the slug in each log entry.
```

Replace `hongmen-banquet` with any slug from the four tables. The spec filename always matches `docs/art-prompts/comics/<slug>.md`.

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

Never push either refresh, the Wave 2, Wave 3 or Wave 4 portraits, the new comics, or the S2/S3 portraits directly to `main`.

## Prompt log format

Every generated image committed by Antigravity must have a matching entry in its `*-prompts-log.md`. Record:

- filename
- date (HKT)
- generator / model used
- reference portrait file(s) used, if any
- the exact verbatim prompt

## Branch naming

Use feature branches such as `art/s1-portraits` (or `art/s1-portraits-batch1`) and `art/comic-<comic-id>`. For this S1 refresh, use `art/s1-refresh-14-portraits` and `art/s1-refresh-5-comics`. For Wave 2 S1 portraits, use `art/s1-wave2-portraits`. For Wave 3 S1 portraits, use `art/s1-wave3-portraits`. For Wave 4 S1 portraits, use `art/s1-wave4-portraits`. For new S1 comics, use `art/s1-wave1-comics`, `art/s1-wave2-comics`, `art/s1-wave3-comics`, or `art/s1-wave4-comics`, or `art/comic-<slug>` for a single strip. For S2 and S3 portraits, use `art/s2-portraits` and `art/s3-portraits`. Never push directly to `main`.

## Visual consistency and distinction

- Always reuse existing portraits in `public/images/figures/<id>.jpg` as visual references whenever a figure appears in a comic strip.
- Keep main characters unmistakably distinct in age, face shape, facial hair, headgear, and palette.
- Keep supporting characters visually distinct from main characters and from each other.
