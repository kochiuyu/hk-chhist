# Placing activities in lessons

Use `src/data/s1/lesson-media.json`, `s2/lesson-media.json` or `s3/lesson-media.json` for junior topics and `src/data/dse/lesson-media.json` for senior lesson codes. Each lesson lists passages in reading order. All three languages share these placements.

For example, in the Qin lesson the paragraph on water transport leads to a diagram. The next paragraph on governing Lingnan leads to a comic.

```json
[
  { "section": "qin-measures", "after": "case-1", "diagrams": ["lingqu-flash-locks"] },
  { "section": "qin-measures", "after": "case-2", "comics": ["lingqu-lingnan"] }
]
```

- In S1–S3, set `section` to the section ID in `topics.json`. Count paragraphs from 1 within `body`, `explanation.paragraphs` or `caseStudy.paragraphs`. Use `body-1`, `explanation-1` or `case-1` for the first paragraph of each. The comic’s own `section` must agree.
- In S4–S6, omit `section`. Use `opening-1` for the first opening paragraph in `chapters.json`, `path-1` for the first turning point in `paths.json`, `cases` for the case table or `comparison` for the comparison exercise.
- Group items that explain the same passage in one entry. Use arrays of IDs under `simulations`, `diagrams` and/or `comics`. Include each item once in each of its linked lessons, including those in `alsoTopicIds`.
- An optional `cue` contains a short question or connection in `zh-HK`, `zh-CN` and `en`. For one simulation, `phase` selects its starting step. For one diagram, `stage` counts steps across all modes. Both start at 1. A shared link to a particular step or practice overrides the lesson default.

When reordering prose, review the passage assignments too. Run `npm run check` to catch missing items, duplicate placements, invalid positions, incomplete translations and out-of-range steps. After building, run `npm run check:dist` to verify the links.
