# Artwork specs, prompts, and generated images

This folder is the GitHub handoff between **Antigravity** (image generation) and **HK-ChHist-Web** (site data, overlays, QA, and pull requests). Store every artwork spec, the exact generation prompt, and the generated image in this repository.

## Division of labor

**Antigravity** generates:

- Canonical historical figure portraits
- Raw, text-free 4:3 comic panels

Antigravity then pushes both the images and the exact prompts used to a feature branch. Never push artwork or prompt logs directly to `main`.

**HK-ChHist-Web**:

- Authors the specs
- Inspects the artwork
- Wires `figures.json` and `comics.json`
- Builds trilingual overlays (`zh-HK`, `zh-CN`, `en`)
- Runs Playwright QA with `npm run check:nameplates`
- Manages pull requests into `main`

## Canonical file paths

| Kind | Path | Requirements |
| --- | --- | --- |
| Portraits | `public/images/figures/<id>.jpg` | `480×600` px, 4:5 vertical JPG, quality ~90, zero text, watermarks, or borders |
| Raw comic panels | `public/images/comics/<comic-id>/panel-01.jpg` … `panel-0N.jpg` | 4:3 horizontal JPG (for example `1200×900` or `1024×768`), zero text, speech bubbles, or borders |
| Portrait specs | `docs/art-prompts/portraits/<level>-portraits-spec.md` | Generation brief for that grade or batch set |
| Portrait prompt logs | `docs/art-prompts/portraits/<level>-prompts-log.md` | One matching entry per committed portrait |
| Comic specs | `docs/art-prompts/comics/<comic-id>.md` | Generation brief for that strip |
| Comic prompt logs | `docs/art-prompts/comics/<comic-id>-prompts-log.md` | One matching entry per committed panel |

`<id>` is the figure ID used in `figures.json`. `<comic-id>` is the comic series ID used in `comics.json`. `<level>` is the grade key, such as `s1`.

## Prompt log format

Every generated image committed by Antigravity must have a matching entry in its `*-prompts-log.md`. Each entry records:

- Filename
- Date (HKT)
- Generator / model used
- Reference portrait file(s) used, if any
- The exact verbatim prompt

Example:

```markdown
## `wu-ding.jpg`

- Filename: `public/images/figures/wu-ding.jpg`
- Date (HKT): 2026-12-28 19:40 HKT
- Generator / model: Antigravity / <model name>
- Reference portraits: none
- Prompt:

> <exact verbatim prompt>
```

## Branch naming

Use feature branches such as:

- `art/s1-portraits` or `art/s1-portraits-batch1`
- `art/comic-<comic-id>`

Never push directly to `main`. Open a pull request so HK-ChHist-Web can inspect the files, wire the JSON, and merge after checks pass.

## Visual consistency and distinction

- Whenever a figure appears in a comic strip, reuse the existing portrait at `public/images/figures/<id>.jpg` as a visual reference.
- Keep main characters unmistakably distinct in age, face shape, facial hair, headgear, and palette.
- Keep supporting characters visually distinct from the main characters and from each other.
