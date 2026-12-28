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

## Prompt log format

Every generated image committed by Antigravity must have a matching entry in its `*-prompts-log.md`. Record:

- filename
- date (HKT)
- generator / model used
- reference portrait file(s) used, if any
- the exact verbatim prompt

## Branch naming

Use feature branches such as `art/s1-portraits` (or `art/s1-portraits-batch1`) and `art/comic-<comic-id>`. Never push directly to `main`.

## Visual consistency and distinction

- Always reuse existing portraits in `public/images/figures/<id>.jpg` as visual references whenever a figure appears in a comic strip.
- Keep main characters unmistakably distinct in age, face shape, facial hair, headgear, and palette.
- Keep supporting characters visually distinct from main characters and from each other.
