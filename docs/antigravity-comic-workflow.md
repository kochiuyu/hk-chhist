# Antigravity end-to-end comic and portrait workflow

This is the authoritative handoff for Antigravity. One wave covers artwork, prompt logs, JSON wiring, verification, and a pull request against `main`.

Read this file first, then the wave specs under [`docs/art-prompts/`](./art-prompts/README.md). Specs remain the panel-by-panel and portrait-by-portrait briefs. This file is the operating procedure.

## 1. Branch and pull request

Never push to `main`. Never merge. GitHub Actions runs Playwright checks (`nameplates`, `bubbles`, `simulations`, and `diagrams`) on `pull_request` only.

1. Fetch the latest `origin/main`.
2. Create a feature branch from `origin/main`:
   - Combined wave (portraits and comics produced together): `art/<wave-slug>` (example: `art/s1-qin-han-gaps`). Still generate and verify required portraits before drawing comics that reference them.
   - Separate runs: `art/<wave>-portraits` first, then `art/<wave>-comics` (examples: `art/s1-wave4-portraits`, `art/s1-wave4-comics`).
3. Commit the wave’s images, prompt log, and JSON wiring on that branch.
4. Push the feature branch.
5. Open a pull request against `main`:

```bash
git fetch origin main
git checkout -b art/<wave-slug> origin/main
# … generate, wire, verify …
git push -u origin art/<wave-slug>
gh pr create --base main --title "<wave title>" --body "<summary of portraits, strips, and checks>"
```

Leave the pull request open for review. Do not merge it, and do not push follow-up commits to `main`.

## 2. Read the specs

| Kind | Where to read |
| --- | --- |
| Portrait specs | `docs/art-prompts/portraits/` |
| Comic specs | `docs/art-prompts/comics/` |
| Spec index, wave tables, and branch names | [`docs/art-prompts/README.md`](./art-prompts/README.md) |

Follow the exact figure IDs, strip IDs, filenames, costume cues, and overlay safe zones in those specs. Draw a comic only after every required portrait for that strip exists at `public/images/figures/<figure-id>.jpg`.

## 3. Generate Hong Kong manhua artwork

Generate traditional Hong Kong manhua (`港漫`) historical illustration: bold ink linework, hatching, ink-wash shading, muted historical palette. Artwork stays **text-free**. The site draws all titles, narration, speech, nameplates, and captions as trilingual HTML/SVG overlays.

Keep main characters unmistakably distinct in age, face, facial hair, headgear, and palette. Keep supporting characters distinct from the mains and from each other.

### Portraits

- Size: `480×600` px, 4:5
- Format: RGB baseline JPEG, quality ~90, `progressive=False`
- Path: `public/images/figures/<figure-id>.jpg`
- Solo head-and-shoulders or chest-up portrait, zero text, watermarks, seals, or borders
- Match the figure ID in `src/data/s1/figures.json` (or `s2` / `s3` when those tracks start)

### Comic panels

- Size: `1152×864` px, 4:3
- Format: RGB baseline JPEG, quality ~90, `progressive=False`
- Path for new strips: `public/images/comics/<strip-id>/panel-01.jpg` … `panel-0N.jpg`
- The five older S1 strips keep the flat filenames already stored in `src/data/s1/comics.json` and in their specs. Do not rename those files.
- Completely text-free: no speech bubbles, narration boxes, captions, sound-effect lettering, watermarks, or panel frames
- Maps, slips, banners, seals, coins, plaques, oracle bones, and signs stay blank of writing
- Reuse the canonical portraits in `public/images/figures/` as visual reference for every recurring historical figure
- Leave the overlay safe zones in the comic spec clear: top narration band, upper speech-bubble corners, and lower nameplate margins

## 4. Save verbatim prompts

Every generated image needs a matching entry in the wave’s `*-prompts-log.md`:

- Portrait waves: `docs/art-prompts/portraits/<wave>-prompts-log.md`
- Comic waves: `docs/art-prompts/comics/<wave>-prompts-log.md` (or `<strip-id>-prompts-log.md` for a single strip)

Record filename, date (HKT), generator / model, reference portrait file(s) if any, and the **exact verbatim prompt**. Do not paraphrase the prompt.

## 5. Wire JSON

Copy the schema of neighbouring entries. Add or complete the wave’s records. Do not semantically alter existing figures or strips (names, dates, significance, panel story, or overlay copy that is already on `main`).

| Track | Figures | Comics |
| --- | --- | --- |
| S1 (current) | `src/data/s1/figures.json` | `src/data/s1/comics.json` |
| S2 / S3 | `src/data/s2/figures.json`, `src/data/s3/figures.json` | `src/data/s2/comics.json`, `src/data/s3/comics.json` when those comic tracks start |

### Figures

When a portrait is added, set `portrait` on the matching figure:

```json
"portrait": {
  "file": "images/figures/<figure-id>.jpg",
  "width": 480,
  "height": 600,
  "alt": { "zh-HK": "…", "zh-CN": "…", "en": "…" }
}
```

Wave figures may already exist in `src/data/<grade>/figures.json` with `"portrait": null`. When so, populate only the `portrait` object in place without duplicating entries or reformatting unrelated records.

Keep `id`, `periodId`, `topicIds`, names, readings, dates, role, significance, question, answer, and `noteAnchor` aligned with the existing figure schema. New figures need the full profile in all three languages.

### Comics

Place each new strip in the matching [lesson passage](lesson-media.md) in `src/data/<grade>/lesson-media.json`. Keep the section in both files consistent so that the reader links back to the same topic.

Each strip stores `id`, `grade`, `periodId`, `topicId`, `section`, optional `timelineEventId`, trilingual `title` and `lead`, and `panels`. Each panel stores:

- `image`: site-relative path such as `images/comics/<strip-id>/panel-01.jpg`
- `width`: `1152`, `height`: `864`
- trilingual `alt`, `narration`, `caption.title`, `caption.text`
- `nameplates` with optional `figureId`, trilingual `name` and `role`
- optional `bubbles` with `speaker` and trilingual `text`
- `faceZones`: array of `{ x, y, w, h, label? }` percentage boxes on the uncropped `4:3` artwork around foreground faces. Required on every panel with `bubbles` (enforced by `npm run check` and checked by `npm run check:bubbles`); recommended on named non-bubble panels; omit placeholder `faceZones` on unnamed 0-bubble panels. Spec files may ship placeholder `faceZones`—always replace them with coordinates measured from the finished generated art.
- `layout.chinese` and `layout.english` with narration, nameplate, and bubble positions as percentages of the image

A nameplate `figureId` must match a figure whose `zh-HK` name equals the nameplate `zh-HK` name. Comic figures need portraits.

In `src/data/important-events.json`, only add `relatedComics` mappings for new strip IDs once those strips exist in `src/data/<grade>/comics.json` (`npm run check` rejects unknown comic IDs).

### Language and facts

- Write natural Hong Kong Traditional Chinese (`zh-HK`), Simplified Chinese (`zh-CN`), and English (`en`) for every localized field.
- Use verified EDB curriculum facts only. Never invent historical dates, events, or fake primary-source quotations.
- Speech bubbles are an optional student-toggleable layer (`data-layer-bubbles`) carrying concise dramatised dialogue inferred from historical context (the site displays `comicDialogueNote` explaining that speech is inferred/dramatised, and specs note this in `lead`). Preserve curated overlay copy from comic specs verbatim; omit `bubbles` (and `layout.*.bubbles`) when a strip has no speech bubbles.
- Keep source punctuation in `comics.json`. The overlay renders vertical Chinese speech from that source text.

### Vertical Chinese speech

- Use the standard six-dot ellipsis `……` (two U+2026 characters). The overlay draws it as six vertical dots.
- Never start a vertical column with punctuation (`，`, `、`, `。`). Place the break so each column begins with a character.

### Speech bubbles and face clearance

- Every panel with `bubbles` must declare artwork-measured `faceZones` so bubble bodies and tails stay inside the stage and clear of narration, nameplates, sibling bubbles, and foreground faces on desktop (`1280×900`), mobile (`390×844`), and focus mode.
- Keep English speech bubbles wide enough (`.bubble-en` uses `border-radius: 999px` horizontal pills) that text stays clear of the rounded pill ends; verify visually and with `npm run check:bubbles`.

### Nameplates

- English roles stay short: two or three words at most (`Shang king`, `Yan heir`, `Envoy of Yan`).
- Stagger positions in both `layout.chinese` and `layout.english` so each label stays centred inside its gold border and never overlaps a sibling nameplate.
- Chinese nameplates render vertically; English nameplates render horizontally. Give English plates a lower `y` when the same corner is crowded.
- Keep nameplate count and order identical across `nameplates`, `layout.chinese.nameplates`, and `layout.english.nameplates`.

## 6. Verify before opening the pull request

From the repository root, with Node.js 22 or later:

```bash
npm ci
npm run check
npm run build
npm run check:dist
npm run check:bubbles
npm run check:nameplates
```

`npm run check` validates curriculum data, locale completeness, comic schema (including `faceZones` on bubble panels), and artwork paths. `npm run check:dist` checks the built locale routes. `npm run check:bubbles` uses Playwright/Chromium (and supports `--filter <comic-id>` for fast per-strip iteration) to confirm speech bubbles and tails stay inside the stage and clear of narration, nameplates, sibling bubbles, and declared `faceZones` across `zh-HK`, `zh-CN`, and `en` on desktop (`1280×900`), mobile (`390×844`), and focus mode. `npm run check:nameplates` uses Playwright/Chromium to confirm every comic nameplate stays inside its gold border and clear of sibling plates, on desktop (`1280×900`) and mobile (`390×844`), for `zh-HK`, `zh-CN`, and `en`; run it standalone after `npm run build` (~5–6 min across all 6 locale/device pairs).

If Chromium is missing locally, install it and set `CHROMIUM_PATH` when the binary is outside `/usr/bin/chromium` or `/usr/bin/google-chrome`. Skip the local Chromium checks only when Playwright cannot run; GitHub Actions still runs `npm run check:nameplates`, `npm run check:bubbles`, `npm run check:simulations`, and `npm run check:diagrams` on every pull request, including Antigravity pull requests.

Fix every failure on the feature branch before `gh pr create --base main`.

## 7. After the pull request is open

Stay on the feature branch. Push review fixes to the same branch. Do not merge. Do not push to `main`.
