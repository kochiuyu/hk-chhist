# Comic panel spec — `wuzetian-direnjie`

武則天稱帝與狄仁傑輔政（690–705 年） / Wu Zetian Takes the Throne; Di Renjie Serves as Chancellor (690–705 CE)

GitHub conventions: [`docs/art-prompts/README.md`](../README.md). Portrait cues: [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md).

## Prerequisite

Use the canonical portraits in `public/images/figures/<id>.jpg` as visual character references. Wave 2 portraits are specified in [`s1-wave2-portraits-spec.md`](../portraits/s1-wave2-portraits-spec.md) and must be generated on `art/s1-wave2-portraits` before this comic is drawn. If a Wave 1 portrait is also required, reuse the file already on `main`. Do not invent a second face for any named figure.

Required references for this strip:

- `public/images/figures/wu-zetian.jpg` — female emperor in her 60s, strong lined face, high imperial chignon, yellow-crimson robes. Distinct from Feng Dowager.
- `public/images/figures/di-renjie.jpg` — Tang chancellor, long white beard, black futou, crimson robe, ivory tablet. Distinct from Wei Zheng.

## Character reference portrait table

| Figure ID | Name | Portrait path | Role in this strip |
| --- | --- | --- | --- |
| `wu-zetian` | 武則天 / Wu Zetian | `public/images/figures/wu-zetian.jpg` | 690年稱帝，改國號為周 |
| `di-renjie` | 狄仁傑 / Di Renjie | `public/images/figures/di-renjie.jpg` | 武則天時期宰相，勸選皇嗣 |

Every figure ID above exists in `src/data/s1/figures.json`. Do not invent extra named IDs. Unnamed extras stay unnamed.

## Exact output paths and pixel dimensions

New strip. Use the `panel-01.jpg` pattern under `public/images/comics/wuzetian-direnjie/`. Do **not** copy the older flat filenames used by the five existing S1 comics.

| Panel | Repo path | Size |
| --- | --- | --- |
| 1 | `public/images/comics/wuzetian-direnjie/panel-01.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 2 | `public/images/comics/wuzetian-direnjie/panel-02.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 3 | `public/images/comics/wuzetian-direnjie/panel-03.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 4 | `public/images/comics/wuzetian-direnjie/panel-04.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |
| 5 | `public/images/comics/wuzetian-direnjie/panel-05.jpg` | 1152×864 px, 4:3 RGB JPG, quality ~90 |

When `comics.json` is wired later, store site-relative paths `images/comics/wuzetian-direnjie/panel-0N.jpg` with `"width": 1152, "height": 864`.

## Shared art style

Traditional Hong Kong manhua (港漫) historical comic illustration: bold, crisp black ink brushwork, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Same unified look as the S1 portraits already on `main`.

## Strict rules

- **NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO sound-effect lettering, NO watermarks, NO borders or panel frames.**
- All text and bubbles are rendered later by the website’s trilingual HTML/SVG overlay (`zh-HK`, `zh-CN`, `en`).
- Maps, slips, banners, seals, coins, plaques, oracle bones, paper sheets, and palace signs stay **blank of writing**. Drawn landscapes, vessels, and figures are fine; labels are not.
- Keep the image completely text-free: zero speech bubbles, zero narration boxes, zero captions, zero watermarks, zero borders.
- **Visual distinction:** Main characters must match their canonical portraits and look unmistakably distinct from each other. Every supporting extra (soldiers, courtiers, farmers, monks, sailors) must look clearly different from the mains and vary from one another in age, face, beard, and dress.
- Classroom-safe: no graphic gore. Battle damage may show torn cloth, smoke, and a wounded stance.

## Overlay safe zones (shared contract)

The website will place trilingual overlays on the raw 4:3 panel. Leave breathing room so HTML/SVG never covers a face.

- **Top strip (about y 0–16%):** narration box. Keep this band as open sky, pale haze, tent shadow, or empty wall. No named faces in the top corners.
- **Upper-left and upper-right (about y 8–28%):** speech-bubble zones. Leave clear sky or wall beside the speaker so a bubble tail can reach the head without covering eyes.
- **Lower edge (about y 78–100%):** character nameplates at the left and/or right margins, plus a bottom caption strip. Keep a quiet left/right margin beside each named figure. Do not put a named face flush against the extreme lower edge.
- Place named heads in the **middle band** (about y 22–72%), left or right of centre according to the staging notes.

These comics are not yet wired in `src/data/s1/comics.json`. The zone notes below are drafting guides for Antigravity, not locked overlay coordinates.

## Historical grounding

Grounded in `tang-founding-prosperity` / `wu-kaiyuan` and both profiles. Wu became empress in 655, took the imperial title in 690, and named her dynasty Zhou. She was the only woman to rule China as emperor. She valued examinations and also used harsh officials against opponents. Di Renjie was demoted in 692, later returned as chancellor, and urged her to choose a son as heir; Li Xian was recalled in 698. The Shenlong coup restored Tang in 705. Li Xian has no figure ID.

## GitHub handoff

Generate this strip on wave branch `art/s1-wave2-comics`, or on per-comic branch `art/comic-wuzetian-direnjie` if run individually. Log every verbatim prompt in `docs/art-prompts/comics/s1-wave2-prompts-log.md`. Never push to `main`.

---

## Panel 1 — 稱帝改周 / Taking the imperial title

**File:** `public/images/comics/wuzetian-direnjie/panel-01.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 武則天先以皇后、太后身分掌權。690年稱帝，改國號為周。
**Story beat (zh-CN):** 武则天先以皇后、太后身分掌权。690年称帝，改国号为周。
**Story beat (en):** Wu Zetian first held power as empress and empress dowager. In 690 she takes the imperial title and names the dynasty Zhou.

**Characters and references**

- 武則天 — `wu-zetian.jpg`.
- Supporting: Luoyang courtiers, varied faces.

**Dialogue / overlay cue:** Narration only. No written dynastic plaques.

**Scene and staging (left / centre / right)**

- **Centre:** Wu Zetian on the Luoyang throne.
- Open hall walls for overlays.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left.

---

## Panel 2 — 科舉取士 / Examinations

**File:** `public/images/comics/wuzetian-direnjie/panel-02.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 武則天重視科舉，讓更多士人經考試入仕，提拔舊貴族以外的人才。
**Story beat (zh-CN):** 武则天重视科举，让更多士人经考试入仕，提拔旧贵族以外的人才。
**Story beat (en):** Wu Zetian stresses examinations so more scholars can enter office, including men outside the old great families.

**Characters and references**

- 武則天 — `wu-zetian.jpg` — observing or receiving successful candidates.
- Supporting: examination candidates with blank papers, varied faces.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Wu Zetian.
- **Right:** candidates.
- Examination hall.

**Overlay safe zones**

- Narration: top-right.
- Upper-left clear.
- Nameplate lower-left.

---

## Panel 3 — 狄仁傑被貶再相 / Demotion and return

**File:** `public/images/comics/wuzetian-direnjie/panel-03.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 狄仁傑曾因誣告被貶，692年一度為彭澤令，後來再度拜相。
**Story beat (zh-CN):** 狄仁杰曾因诬告被贬，692年一度为彭泽令，后来再度拜相。
**Story beat (en):** Di Renjie was demoted after false accusations, including a spell as Pengze magistrate in 692, and later became chancellor again.

**Characters and references**

- 狄仁傑 — `di-renjie.jpg` — first in simpler local dress, then restored crimson; keep the same face and white beard.
- Prefer the return to court as the main beat.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left / centre:** Di Renjie returning to Luoyang court.
- **Right:** blank recall document.
- Keep his face clear.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left for 狄仁傑.

---

## Panel 4 — 勸定皇嗣 / Advice on the heir

**File:** `public/images/comics/wuzetian-direnjie/panel-04.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 狄仁傑在皇位繼承問題上勸武則天選擇兒子。698年李顯從房陵回朝，再立為太子。李顯沒有獨立人物條目。
**Story beat (zh-CN):** 狄仁杰在皇位继承问题上劝武则天选择儿子。698年李显从房陵回朝，再立为太子。李显没有独立人物条目。
**Story beat (en):** Di Renjie urges Wu Zetian to choose a son as heir. In 698 Li Xian returns from Fangling and is again named crown prince. Li Xian has no figure ID.

**Characters and references**

- 武則天 — `wu-zetian.jpg`.
- 狄仁傑 — `di-renjie.jpg`.
- If Li Xian appears, keep him an unnamed extra distinct from Di Renjie.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Left:** Di Renjie remonstrating.
- **Right:** Wu Zetian listening.
- Luoyang hall.

**Overlay safe zones**

- Narration: top-centre.
- Upper corners clear.
- Nameplates lower-left for 狄仁傑 and lower-right for 武則天.

---

## Panel 5 — 神龍復唐 / Tang restored

**File:** `public/images/comics/wuzetian-direnjie/panel-05.jpg` — 1152×864, 4:3 RGB JPG.

**Story beat (zh-HK):** 705年神龍政變後，唐中宗復位，唐朝國號恢復。
**Story beat (zh-CN):** 705年神龙政变后，唐中宗复位，唐朝国号恢复。
**Story beat (en):** After the Shenlong coup in 705, Emperor Zhongzong is restored and the Tang name returns.

**Characters and references**

- 武則天 — `wu-zetian.jpg` — older, same face, leaving the centre of power; classroom-safe, no violence close-up.
- Supporting: Tang officials restoring court order.

**Dialogue / overlay cue:** Narration only.

**Scene and staging (left / centre / right)**

- **Centre:** Luoyang court changing guard.
- **Left:** Wu Zetian, still recognisable.
- No written coup slogans.

**Overlay safe zones**

- Narration: top-left.
- Upper-right clear.
- Nameplate lower-left for 武則天.
