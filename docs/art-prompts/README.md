# Artwork specs, prompts, and generated images

This folder is the GitHub record for historical figure portraits and comic-panel artwork. Store every artwork spec, the exact generation prompt, and the generated image here or at the canonical paths below.

## Division of labor

**Antigravity** generates canonical historical figure portraits and raw, text-free 4:3 comic panels. It pushes both the images and the exact prompts used to feature branches. It never pushes directly to `main`.

**HK-ChHist-Web** authors specs, inspects artwork, wires `figures.json` / `comics.json`, builds trilingual overlays (`zh-HK`, `zh-CN`, `en`), runs Playwright QA (`npm run check:nameplates`), and manages pull requests.

## Canonical file paths

| Kind | Path | Requirements |
| --- | --- | --- |
| Portraits | `public/images/figures/<id>.jpg` | `480×600` px, 4:5 vertical JPG, quality ~90, zero text, watermarks, or borders |
| Raw comic panels | `public/images/comics/<comic-id>/panel-01.jpg` … `panel-0N.jpg` | 4:3 horizontal JPG (for example `1200×900` or `1024×768`), zero text, speech bubbles, or borders |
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
| Portrait spec | [`portraits/s1-existing-14-portraits-spec.md`](./portraits/s1-existing-14-portraits-spec.md) | Refresh of the 14 earlier S1 portraits | `art/s1-refresh-14-portraits` | `public/images/figures/<id>.jpg` | Spec ready |
| Portrait prompt log | `portraits/s1-existing-14-prompts-log.md` | To be written by Antigravity on `art/s1-refresh-14-portraits` | `art/s1-refresh-14-portraits` | `docs/art-prompts/portraits/s1-existing-14-prompts-log.md` | Pending Antigravity |
| Portrait spec | [`portraits/s1-wave2-portraits-spec.md`](./portraits/s1-wave2-portraits-spec.md) | 30 Wave 2 S1 portraits: 20 existing portraitless figures plus 10 new S1 figures | `art/s1-wave2-portraits` | `public/images/figures/<id>.jpg` | Spec ready |
| Portrait prompt log | `portraits/s1-wave2-prompts-log.md` | To be written by Antigravity on `art/s1-wave2-portraits` | `art/s1-wave2-portraits` | `docs/art-prompts/portraits/s1-wave2-prompts-log.md` | Pending Antigravity |
| Comic spec | [`comics/jingke-assassination.md`](./comics/jingke-assassination.md) | 荊軻刺秦, 5 panels | `art/s1-refresh-5-comics` | `public/images/comics/<comic-id>/` | Spec ready |
| Comic spec | [`comics/qin-unification-standards.md`](./comics/qin-unification-standards.md) | 書同文、統一度量衡, 5 panels | `art/s1-refresh-5-comics` | `public/images/comics/<comic-id>/` | Spec ready |
| Comic spec | [`comics/lingqu-lingnan.md`](./comics/lingqu-lingnan.md) | 靈渠與嶺南, 5 panels | `art/s1-refresh-5-comics` | `public/images/comics/<comic-id>/` | Spec ready |
| Comic spec | [`comics/wuchao-night-raid.md`](./comics/wuchao-night-raid.md) | 官渡・烏巢, 5 panels | `art/s1-refresh-5-comics` | `public/images/comics/<comic-id>/` | Spec ready |
| Comic spec | [`comics/chibi-red-cliffs.md`](./comics/chibi-red-cliffs.md) | 赤壁火攻, 5 panels | `art/s1-refresh-5-comics` | `public/images/comics/<comic-id>/` | Spec ready |
| Comic prompt logs | `comics/<comic-id>-prompts-log.md` | To be written by Antigravity on `art/s1-refresh-5-comics` | `art/s1-refresh-5-comics` | `docs/art-prompts/comics/<comic-id>-prompts-log.md` | Pending Antigravity |

## Recommended regeneration order

1. Refresh the 14 earlier portraits first on branch `art/s1-refresh-14-portraits`, using [`portraits/s1-existing-14-portraits-spec.md`](./portraits/s1-existing-14-portraits-spec.md).
2. Then refresh the 5 comics’ raw panels on branch `art/s1-refresh-5-comics`, using the comic specs above and the canonical portraits in `public/images/figures/<id>.jpg` (the 36 from PR #12 plus the 14 refreshed portraits) as character references.
3. Generate the 30 Wave 2 S1 portraits on branch `art/s1-wave2-portraits`, using [`portraits/s1-wave2-portraits-spec.md`](./portraits/s1-wave2-portraits-spec.md). Save files to `public/images/figures/<id>.jpg` and log prompts in `docs/art-prompts/portraits/s1-wave2-prompts-log.md`.

Never push either refresh or the Wave 2 portraits directly to `main`.

## Prompt log format

Every generated image committed by Antigravity must have a matching entry in its `*-prompts-log.md`. Record:

- filename
- date (HKT)
- generator / model used
- reference portrait file(s) used, if any
- the exact verbatim prompt

## Branch naming

Use feature branches such as `art/s1-portraits` (or `art/s1-portraits-batch1`) and `art/comic-<comic-id>`. For this S1 refresh, use `art/s1-refresh-14-portraits` and `art/s1-refresh-5-comics`. For Wave 2 S1 portraits, use `art/s1-wave2-portraits`. Never push directly to `main`.

## Visual consistency and distinction

- Always reuse existing portraits in `public/images/figures/<id>.jpg` as visual references whenever a figure appears in a comic strip.
- Keep main characters unmistakably distinct in age, face shape, facial hair, headgear, and palette.
- Keep supporting characters visually distinct from main characters and from each other.
