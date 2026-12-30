# Comic panel spec — `revive-china-cpc-nanjing-1894-1927`

興中會、二十一條、中共一大與南京國府（1894–1927 年） / Revive China Society, 21 Demands, CPC Founding, and Nanjing (1894–1927)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s3-wave2-portraits-spec.md`](../portraits/s3-wave2-portraits-spec.md).

## Prerequisite

All canonical S3 portraits below are **already merged on `main`** at `public/images/figures/<id>.jpg`. Reuse them as visual character references for every panel.

Required references for this strip:

- `public/images/figures/sun-yat-sen.jpg` — 孫中山 — Founding revolutionary & Republican leader, short cropped dark hair, neat dark moustache, high-collared slate-grey tunic (or plain dark suit in 1894).
- `public/images/figures/yuan-shikai.jpg` — 袁世凱 — Beiyang strongman & provisional president (50s), stocky face, thick silver-grey moustache, plain dark wool coat or tunic (zero medals/badges).
- `public/images/figures/chen-duxiu.jpg` — 陳獨秀 — Early-Republic scholar & New Culture editor (40s), broad brow, short dark hair, round wire spectacles, dark-grey *changshan*.
- `public/images/figures/chiang-kai-shek.jpg` — 蔣介石 — Nationalist leader (40s–50s), lean angular face, closely cropped head, neat dark moustache, plain muted olive-khaki tunic (zero badges/stars).

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `sun-yat-sen` | 孫中山 / Sun Yat-sen | `public/images/figures/sun-yat-sen.jpg` | 1894 年在檀香山創立興中會（1925 年去世） |
| `yuan-shikai` | 袁世凱 / Yuan Shikai | `public/images/figures/yuan-shikai.jpg` | 1915 年北洋政府面對日本「二十一條」（1916 年去世） |
| `chen-duxiu` | 陳獨秀 / Chen Duxiu | `public/images/figures/chen-duxiu.jpg` | 參與 1921 年上海中共一大建黨籌備 |
| `chiang-kai-shek` | 蔣介石 / Chiang Kai-shek | `public/images/figures/chiang-kai-shek.jpg` | 1927 年南京國民政府成立核心領袖 |

Every figure ID above exists in `src/data/s3/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/revive-china-cpc-nanjing-1894-1927/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/revive-china-cpc-nanjing-1894-1927/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/revive-china-cpc-nanjing-1894-1927/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/revive-china-cpc-nanjing-1894-1927/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/revive-china-cpc-nanjing-1894-1927/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/revive-china-cpc-nanjing-1894-1927/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `src/data/s3/comics.json` is wired later, store site-relative paths `images/comics/revive-china-cpc-nanjing-1894-1927/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1–S3 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, scrolls, books, banknotes, clay type blocks, treaties, globes, newspapers, ships, monuments, signs, and plaques stay **completely blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
- **S3 neutral textbook rule:** strictly **NO flags, NO five-pointed stars, NO party emblems, NO military rank badges, NO lapel pins, NO propaganda sunbeams or glowing haloes**.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, merchants, sailors, students) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
- Classroom-safe: **no graphic blood, gore, shootings, bombings, torture, suicides, or executions**. Battle or crisis scenes stay dignified, showing dust, smoke, shelter, maps, or calm resolve.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.

These S3 Wave 2 strips are not yet wired in `src/data/s3/comics.json`. The zone notes below are drafting guides for generation, not locked overlay coordinates.

## Historical grounding

Grounded in `xinhai-early-republic` / `revolution-hk`, `diplomacy-may4`, `kmt-cpc-relations` / `united-fronts`, timeline `revive-1894`, `demands-1915`, `united-fronts-1921`, `united-fronts-1927`, and S3 portrait specs. On 24 November 1894 Sun Yat-sen founded the Revive China Society in Honolulu (Hong Kong soon became a key base). On 18 January 1915 Japan presented the Twenty-One Demands to Yuan Shikai's Beiyang government (Yuan died 1916). In July 1921 the First National Congress of the CPC opened in Shanghai and moved to Jiaxing's South Lake. Following the Northern Expedition and KMT–CPC split (Sun died 1925), the Nationalist government was established in Nanjing on 18 April 1927 (later merging with Wuhan). **Strict lifespans & neutrality:** NO Yuan after 1916, NO Sun after 1925, ZERO flags/stars/party emblems/lapel pins.

## GitHub handoff

Generate this strip on wave branch `art/s3-wave2-comics`, or on per-comic branch `art/comic-revive-china-cpc-nanjing-1894-1927` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s3-wave2-prompts-log.md`.

---

## Panel 1 — 興中會創立 / Revive China Society founded

**File:** `public/images/comics/revive-china-cpc-nanjing-1894-1927/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1894 年 11 月，孫中山在檀香山創立興中會，提出革新救國主張；香港其後亦成為革命黨人的重要活動基地之一。
**Story beat (zh-CN):** 公元 1894 年 11 月，孙中山在檀香山创立兴中会，提出革新救国主张；香港其后亦成为革命党人的重要活动基地之一。
**Story beat (en):** In November 1894 Sun Yat-sen founded the Revive China Society in Honolulu; Hong Kong soon became one of the movement’s key bases.

**Characters and references**

- 孫中山 — `sun-yat-sen.jpg` — younger 1894 look in plain dark Western wool suit (zero lapel pins).
- Supporting: unnamed overseas Chinese supporters seated calmly around wooden table.

**Dialogue / overlay cue:** Narration only. Documents, banners, and wall completely blank; zero emblems.

**Scene and staging (left / centre / right)**

- **Left:** Sun Yat-sen speaking calmly beside a plain wooden desk.
- **Centre / right:** sunlit window hinting at coastal harbour palms.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 2 — 日本提出「二十一條」 / Twenty-One Demands, 1915

**File:** `public/images/comics/revive-china-cpc-nanjing-1894-1927/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1915 年 1 月，日本向袁世凱主政的北洋政府提出「二十一條」。外交受挫激起全國強烈不滿，國人視之為國恥。
**Story beat (zh-CN):** 公元 1915 年 1 月，日本向袁世凯主政的北洋政府提出“二十一条”。外交受挫激起全国强烈不满，国人视之为国耻。
**Story beat (en):** In January 1915 Japan presented the Twenty-One Demands to Yuan Shikai’s Beiyang government, provoking nationwide anger over diplomatic humiliation.

**Characters and references**

- 袁世凱 — `yuan-shikai.jpg` — stocky grey-moustached ruler in plain dark coat (zero medals/badges).
- Supporting: unnamed 1915 diplomats across a shadowed table holding blank folded demand sheets.

**Dialogue / overlay cue:** Narration only. Documents completely blank; zero flags or insignia.

**Scene and staging (left / centre / right)**

- **Left:** Yuan Shikai reading blank paper sheets tensely in Beijing office.
- **Right:** austere dark-suited diplomats waiting opposite beneath overcast sky.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 3 — 中共一大在上海與嘉興 / CPC founding congress, 1921

**File:** `public/images/comics/revive-china-cpc-nanjing-1894-1927/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1921 年 7 月，中國共產黨第一次全國代表大會在上海開幕，其後轉往浙江嘉興南湖續會，建立政黨組織並重視工人運動。
**Story beat (zh-CN):** 公元 1921 年 7 月，中国共产党第一次全国代表大会在上海开幕，其后转往浙江嘉兴南湖续会，建立政党组织并重视工人运动。
**Story beat (en):** In July 1921 the First National Congress of the Chinese Communist Party opened in Shanghai and moved to Jiaxing, organizing party work with a focus on labour.

**Characters and references**

- 陳獨秀 — `chen-duxiu.jpg` — round wire spectacles, dark-grey *changshan* (context portrait representing early party organizers — NO Yuan Shikai!).
- Supporting: unnamed varied early-1920s delegates in plain suits and *changshan* around a quiet wooden boat cabin table.

**Dialogue / overlay cue:** Narration only. Note: depict Chen Duxiu calmly in Shanghai reading room or side-split with blank boat on misty Jiaxing lake. Zero party emblems/flags/text.

**Scene and staging (left / centre / right)**

- **Left:** Chen Duxiu beside plain blank pamphlets inside a brick Shanghai study.
- **Right:** wooden pleasure boat resting quietly on misty South Lake.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 4 — 北伐與局勢轉折 / Northern Expedition turning point

**File:** `public/images/comics/revive-china-cpc-nanjing-1894-1927/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 孫中山逝世（1925 年）後，國民革命軍北伐推進，但國共合作出現裂痕，武漢與南京一度各自形成政權中心。
**Story beat (zh-CN):** 孙中山逝世（1925 年）后，国民革命军北伐推进，但国共合作出现裂痕，武汉与南京一度各自形成政权中心。
**Story beat (en):** After Sun Yat-sen’s death in 1925, the Northern Expedition advanced even as KMT–CPC ties fractured, briefly splitting rival centres between Wuhan and Nanjing.

**Characters and references**

- Supporting: unnamed marching columns and anxious newspaper readers along a misty Yangtze quay (NO Sun Yat-sen — died 1925).

**Dialogue / overlay cue:** Narration only. Banners and newspapers completely blank; zero emblems/stars/violence.

**Scene and staging (left / centre / right)**

- **Left / centre:** broad river steamships and distant city skyline divided by grey haze.
- **Right:** citizens in 1920s attire reading blank sheets silently.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.

---

## Panel 5 — 南京國民政府成立 / Nanjing Nationalist government, 1927

**File:** `public/images/comics/revive-china-cpc-nanjing-1894-1927/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 公元 1927 年 4 月，南京國民政府成立。其後寧漢合流，全國政治中心轉移至南京，進入南京十年時期。
**Story beat (zh-CN):** 公元 1927 年 4 月，南京国民政府成立。其后宁汉合流，全国政治中心转移至南京，进入南京十年时期。
**Story beat (en):** In April 1927 the Nationalist government was established in Nanjing. Following the merger with Wuhan, Nanjing became China’s main political centre.

**Characters and references**

- 蔣介石 — `chiang-kai-shek.jpg` — lean cropped hair, plain olive-khaki tunic (zero badges/stars/medals).
- Supporting: unnamed civil administrators entering plain stone-columned hall.

**Dialogue / overlay cue:** Narration only. Zero flags, emblems, badges, or text on hall facade.

**Scene and staging (left / centre / right)**

- **Left:** Chiang Kai-shek standing composed before neoclassical stone steps.
- **Centre / right:** crisp overcast Nanjing avenues framed by sycamore trees.

**Overlay safe zones**

- Narration: top strip.
- Upper corners clear.
- Nameplates lower-left and/or lower-right.
