# 香港中學中國歷史 · Hong Kong Secondary Chinese History

A trilingual study site for Hong Kong secondary students (S1–S6 / 中一至中六). The junior lessons follow the 2019 revised curriculum. The [senior course](docs/hkdse-coverage.md) covers both compulsory parts and all six HKDSE elective units.

Live site: [https://kochiuyu.github.io/hk-chhist/](https://kochiuyu.github.io/hk-chhist/)

## Curriculum sources

- [《中國歷史科課程大綱（中一至中三）(2019)(中英雙語版)》](https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/references-and-resources/chinese-history/chinese_history_framework_bilingual_r.pdf)
- [《中國歷史科課程指引（中一至中三）》(2019)](https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/CHist_Curr_Guide_S1-3_Chi_final.pdf)

The junior course follows the nine official periods and the three strands 政治演變 / 文化特色 / 香港發展. Suggested allocation is 50 lessons a year and 150 lessons across S1–S3. Suggested lessons exclude the 延伸部分.

## Written source practice and senior course

[Source practice](https://kochiuyu.github.io/hk-chhist/studies/) pairs each junior lesson with one 12-mark written exercise. The three parts develop observation and inference, comparison, and evaluation. The sources are credited images, teaching maps and document excerpts from the lesson bank. The [40-mark practice paper](https://kochiuyu.github.io/hk-chhist/studies/paper/) combines the Sui and late Qing sets with two 8-mark comparisons. Use the blank copy for students and the marking copy for model answers and suggested allocations. Self-marking is manual. The browser saves written drafts. Self-assessment marks stay on the current page.

- `src/data/enquiries.json` links lesson IDs to their three sources. Each model answer has one sentence or passage per criterion. The allocations in `src/lib/studies.ts` are 1+2, 2+2 and 1+2+2. The cross-period questions in `synthesis.json` use four two-mark criteria each.
- The [40-mark paper bank](https://kochiuyu.github.io/hk-chhist/en/studies/exams/#papers) includes that paper and eight more cross-period questions. Each entry in `src/data/dse/papers.json` contains two sets of sources and a comparison. `PaperSet.astro` resolves the map and image references. `WrittenPart.astro` pairs each model paragraph with a two-mark row, one mark per element. `PaperList.astro` lists all nine papers on the course and exam pages.
- `src/data/senior.json` contains separate introductory units with a six-mark task, model argument and three criteria. S4 introduces Part A and S5 introduces Part B. S6 covers the six electives, of which students choose one. The school determines the teaching sequence.
- `src/data/dse/` holds 45 trilingual lessons with map exercises, paired images, source comparisons and full model essays. The 45 additional images in `public/history/senior/` have credits, source links and annotations in the corresponding lesson files. The [exam practice page](https://kochiuyu.github.io/hk-chhist/studies/exams/) groups 24 of the essays into a practice selection. See the [curriculum index and teaching notes](docs/hkdse-coverage.md) for each lesson and its sources.
- [Curriculum learning points](https://kochiuyu.github.io/hk-chhist/en/studies/s4/a3/#requirements) link to detailed readings, with return links from quick revision. `src/data/dse/requirements.json` maps the 81 learning points and 19 subpoints in §2.2.1 of the EDB guide to 45 lessons. B2 and B3 share the reform and revolution requirements. Page numbers refer to the PDF. The site supplies the English translations and Simplified Chinese transcriptions.
- The eight introductory overviews in `period-backgrounds.json` provide unassessed context for Paper 1. Each lesson also has a [four-mark follow-up](https://kochiuyu.github.io/hk-chhist/en/studies/s6/c8/#context) using the passage in `witnesses.json`. The first two marks reward evidence and inference, and the other two reward contextual knowledge and reasoning.
- [In-depth study](https://kochiuyu.github.io/hk-chhist/en/studies/s5/b2/#in-depth) and [Quick revision](https://kochiuyu.github.io/hk-chhist/en/studies/s5/b2/#notes) share the same lesson page. Each lesson code in `src/data/dse/chapters.json` supplies an opening case, three comparisons, a worked argument, an extra essay with a plan and three guided model paragraphs, and four points for marking the original essay. Each entry in `discussion` pairs a question with an independently expandable answer. The [source worksheet](https://kochiuyu.github.io/hk-chhist/en/studies/s5/b2/#chapter-texts) prints the extracts and blank writing space. Printing the whole chapter includes the models. `chapterFor` in `src/lib/dse.ts` resolves links to the timeline, figures, glossary, maps and document bank. The chapter can be printed separately. Students can review sources A–C alongside each response and download a plain-text draft with source links. The download uses the current three fields and leaves the models and other exercises out of the file.
- [Advanced data-based questions](https://kochiuyu.github.io/hk-chhist/en/studies/exams/#questions) cover all 45 lessons. `src/data/dse/dbq.json` selects the map, image and text and provides a neutral caption, a paraphrase, three prompts, seven model paragraphs and an alternative argument per lesson. The 4 + 4 + 8 scoring criteria in `DataQuestion.astro` correspond to the paragraphs in order.
- See the [EDB S4–S6 curriculum and assessment guide](https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/CHistCAGuide_updated_c_20180108_clean.pdf) and the [2027 HKEAA assessment framework](https://www.hkeaa.edu.hk/DocLibrary/HKDSE/Subject_Information/chist/2027hkdse-c-chist.pdf). Each practice paper takes its 40 marks and suggested 55 minutes from the compulsory question in Paper 1. All exercises and marking criteria are original, unofficial practice.

The senior [exam hub](https://kochiuyu.github.io/hk-chhist/en/studies/exams/) also lists six optional eight-mark exercises, 24 additional biographies and 12 paragraph revisions. Every lesson has an opening vocabulary question, a comparison table and a saved paragraph. The 15 new teaching maps use the same Natural Earth data as the atlas. The southern coastal map uses bounds 111°E to 120.7°E, 26°N to 19.5°N. For the evidence, print and self-assessment workflow see [the teaching notes](docs/hkdse-coverage.md#moving-from-evidence-to-an-essay).

## Study materials

- All 27 S1–S3 lessons follow the [junior adaptation of the A3 chapter format](docs/textbook-comparison.md#adapting-the-s4-a3-chapter-format-for-junior-readers). Open **Read** for the introduction, **Summary** for a comparison table and review, or **Quiz** to practise. **More** includes the section index, curriculum links, maps, key dates and activities.
- Each junior grade’s `readings.json` is keyed by topic ID. Keep the `leads` keys aligned with section IDs in `topics.json`. Each guided source and pair of maps belongs to one section. Pins use the zero-based point index in `maps.json` and the coordinates of the number on the map. Each chapter selects four to six events from `timeline.json`.
- The glossary entries across S1, S2 and S3 have short explanations, fuller definitions and examples. Each of the 462 terms also has a lazy-loaded narration clip of the term and short definition, served from the separate [hk-chhist-audio](https://kochiuyu.github.io/hk-chhist-audio/) host at `audio/glossary/<itemId>/<locale>.mp3`. The glossary `itemId` is the existing glossary id. Traditional Chinese pages use `zh-hk`, Simplified Chinese pages use `zh-cn`, and English pages use `en`. Each of the 462 terms has an original 3:2 illustration in `public/images/glossary/<id>.jpg`. Concrete events use a historical-scene style; institutional concepts use a visual-diagram style; regions, corridors and frontier maps use a historical-map style. Forty-four dedicated battles also have a companion scene or battle map (`<id>-scene.jpg` or `<id>-map.jpg`) and a Scene / Map toggle. The [Major Battles](https://kochiuyu.github.io/hk-chhist/battles/) page gathers those forty-four battles with a Natural Earth locator, filters, a two-battle comparison and the nine EDB war-history pack lessons. The glossary card shows a lazy-loaded thumbnail and a style badge; select the picture to open a lightbox with the term, definition and full image. Cards with a China locator in `src/data/glossary-map-locators.json` also show a compact Natural Earth minimap. Matching cards also link to a related interactive diagram or map simulation. Select a dotted term in any lesson to read an explanation in place. Escape returns to the term. Without JavaScript the links open the full entries directly.
- All 79 sections include a historical explanation and a case study. See the [comparison with Hong Kong textbook samples](docs/textbook-comparison.md) for the scope and examples. Each of the 79 S1–S3 lesson sections also has a lazy-loaded narration clip of that section, served from the separate [hk-chhist-audio](https://kochiuyu.github.io/hk-chhist-audio/) host at `audio/lessons/<sectionId>/<locale>.mp3`. The lesson `sectionId` is the existing section id in each grade’s `topics.json`. Traditional Chinese pages use `zh-hk`, Simplified Chinese pages use `zh-cn`, and English pages use `en`. The compact player sits after the new section introduction, with `preload="none"`. The recordings cover the existing lesson passages. The new readings are text only. S4–S6 senior chapters do not use these lesson clips. Source study links lead from the notes to the corresponding questions. Each section’s expandable chronology links to events in the full timeline. Keep the `explanation` and `caseStudy` titles and paragraphs in each grade’s `topics.json` in all three languages. Events are matched by `topicId` and `noteAnchor`.
- All 27 lessons include a map and photograph alongside the relevant passage. Match A and B on the map and 1 and 2 on the photograph to the notes. Open the photo to inspect details without markers, then use the question to check your interpretation.
- In all 72 lessons, open a map simulation or diagram just after the passage it explains. **Close activity** returns to the text. The contents links open the matching player directly. Shared senior activities start at the step relevant to the lesson. See [placing activities in lessons](docs/lesson-media.md) when adding materials or moving paragraphs.
- Lessons and the [comics directory](https://kochiuyu.github.io/hk-chhist/en/comics/) show compact collages. Choose a numbered panel to start reading in full screen. Use **Back** or Escape to return to the lesson or filtered results. **Read here** expands the whole story within the lesson. On small screens, the sliders button opens the reader options. Each of the 81 junior comics, 59 S1–S3 diagrams and 27 S1–S3 topic summaries has a lazy-loaded narration clip in the active language, served from the separate [hk-chhist-audio-2](https://kochiuyu.github.io/hk-chhist-audio-2/) host at `audio/narration/<section>/<itemId>/<locale>.mp3`. The player uses `preload="none"`, so the MP3 downloads only after **Play**. Comic and diagram players also carry per-panel or per-step cue timestamps in `src/data/tts-cues.json`. In the comic reader and diagram walkthrough, **Auto-advance** (on by default) follows those cues while narration plays; turning it off leaves panel and step changes under manual control. Moving to a panel or step while that clip is already playing seeks the audio to the matching cue.
- The build creates small WebP previews from the comic artwork. Each language uses the same preview files. Full panels, captions and dialogue remain available in the reader, the expanded lesson and the printed lesson.
- Comic strips live in each grade’s `comics.json`. A series names its `topicId`, lesson `section` and optional `timelineEventId`. Each panel stores the artwork path, trilingual narration, speech, nameplates and captions, plus separate `chinese` and `english` overlay positions as percentages of the image. A nameplate can set `figureId` so it links to that person’s card on the figure directory. Add a later S1–S3 micro-event by supplying data and files under `public/images/comics/`; the lesson page and timeline pick the series up automatically. Chinese speech bubbles stack horizontal glyphs in right-to-left columns, so fallback fonts still paint `一`, `，`, `、` and `。`. The overlay draws the six-dot omission mark as evenly spaced SVG dots, and swaps dashes for the vertical presentation form `︱`. Keep the original `……` and `——` in `comics.json`; the transcript under each panel and the bubble’s accessible name keep that source wording. The S1 Warring States lesson includes the five-panel 荊軻刺秦（公元前 227 年） series. The S1 Qin lesson includes the five-panel 秦始皇書同文、統一度量衡（公元前 221 年） series and the five-panel 開鑿靈渠、平定嶺南（前 214 年） series. The S1 Wei–Jin lesson includes the five-panel 官渡之戰：夜襲烏巢（公元 200 年） series and the five-panel 赤壁火攻（公元 208 年） series.
- Each chapter ends with a self-check in all three languages. All 72 lessons have 30 multiple-choice and 10 fill-in-the-blank questions each. The S4–S6 quizzes include two document readings, map and image interpretation, chronology, case matching and key people and terms alongside the written HKDSE practice. The 2,205 curriculum-linked questions in `src/data/practice/` use stable IDs and link back to the specific readings that explain the answers. For blanks, the first entry per language is the model answer. Students can use any listed variant in either Chinese script or English.
- The 675 original multiple-choice questions across S1 (325), S2 (200) and S3 (150) include 54 comparisons, 27 cause questions, 27 consequence questions, 13 additional S1 questions on testing historical claims, 162 map questions, 135 picture questions, 81 written source studies, 27 event sequences and 27 questions about historical connections. Each grade page links to dedicated sets for historical comparisons and for causes and consequences. Each grade’s chronology and causation set is also available from the timeline. Students choose the earliest-to-latest order of three numbered events and can check dated timeline entries after answering. Each lesson, period and revision set refers to the same question IDs. The mixed quiz is a selection from this bank.
- Choose **Browse** in either viewer to filter by form and historical period, or search in Traditional Chinese, Simplified Chinese or English. The directory fits a page of results to the screen. Use the arrows or page selector to move between pages. The information button opens a description and lesson links. Switching between simulations and diagrams keeps the filters. A senior unit can appear under several periods when its case studies span dynasties.
- In both interactive viewers, use the numbered menu to jump to a step. The page arrows turn longer explanations and exercises while the visual stays in place. **Read** gives the text the full viewer. **Show visual** brings the map or diagram back. **About** opens the legend or diagram notes.
- [Interactive diagrams](https://kochiuyu.github.io/hk-chhist/en/diagrams/#diagram-library) cover 72 lessons with 70 diagrams. Each of the 353 steps has a reading prompt, explanation and key point. Students can follow arrows between boxes, zoom in and try a multiple-choice and a short-answer question per diagram. Try the [Dujiangyan waterworks walkthrough](https://kochiuyu.github.io/hk-chhist/en/diagrams/?stage=2#diagram-dujiangyan-irrigation) or its [practice questions](https://kochiuyu.github.io/hk-chhist/en/diagrams/?stage=practice#diagram-dujiangyan-irrigation). See [the diagram schema](docs/diagrams-schema.md) for authoring and checks.
- [Interactive map simulations](https://kochiuyu.github.io/hk-chhist/en/simulations/#sim-library) cover all 72 S1–S6 lessons with 46 maps. Search for a place, topic or year. Each lesson also embeds its relevant maps. Zoom, pan, toggle layers or change the playback speed. **Copy step link** lets a class start at the same point.
- Try [the An Lushan Rebellion at step 2](https://kochiuyu.github.io/hk-chhist/en/simulations/an-lushan-rebellion/?step=2#sim-an-lushan-rebellion). Choose **Compare maps** and switch between A and B to see who controlled Chang’an and Hebei. Write an answer, then award up to two marks for map evidence and two for explanation. Copy any response you want to keep before leaving the page. See [how to author a comparison](docs/simulations-schema.md#map-comparison-challenges).
- The [timeline](https://kochiuyu.github.io/hk-chhist/timeline/) is an interactive SVG dynasty ruler for the same 505 entries across all 27 lessons (215 in S1, 151 in S2 and 139 in S3). Dynasty and parallel-regime bands come from `src/data/dynasty-ruler.json`. Event nodes are coloured by the timeline strands `political`, `cultural` and `hongkong`. Use the period picker, slider, +/− buttons or a two-finger pinch to zoom from the full span to one year. Drag sideways or use the arrow keys to pan. Numbered markers group nearby events within each strand. Select a number to zoom further or pick an event, including events that fall on the same day. A dot opens the event’s context, consequences and study links. Each of the 505 events has an original Hong Kong manhua-style historical illustration in `public/images/timeline/<event-id>.jpg`. The list and the selected-event panel show a lazy-loaded 3:2 thumbnail; select the picture to open a lightbox with the date, era, title and background. Each of the 505 events also has a lazy-loaded narration clip of the date, era, title, background and outcome, served from the separate [hk-chhist-audio](https://kochiuyu.github.io/hk-chhist-audio/) host at `audio/timeline/<eventId>/<locale>.mp3`. The timeline `eventId` is the existing timeline id. Traditional Chinese pages use `zh-hk`, Simplified Chinese pages use `zh-cn`, and English pages use `en`. The player uses `preload="none"`, so the MP3 downloads only after **Play**. The same compact player appears in the expanded event, the selected-event panel and the illustration lightbox. The chart follows the list filters. Zooming preserves the list and its links. Use numeric `year`, optional `month` and optional `day` to sort the events. The translated `yearLabel` preserves approximate dates and ranges. Period pages keep the expandable list. Core, supplementary and extension labels are editorial revision guidance. The EDB curriculum sets the scope of study without prescribing a fixed list of dates. The printable study table remains on [important events](https://kochiuyu.github.io/hk-chhist/events/).
- The [important events](https://kochiuyu.github.io/hk-chhist/events/) page groups those core timeline events by historical period, and adds agreed supplementary milestones, including S1 archaeological and institutional rows plus selected S2 institutional events. Each row shows the timeline date, the event title and compact badges for any matching comic, diagram or simulation. Extra events and visual links are listed in `src/data/important-events.json`.
- The site includes 206 figure profiles. Profiles link to events that mention the person. Each of the 206 figures has a lazy-loaded narration clip of the name, dates, role and significance, served from the separate [hk-chhist-audio](https://kochiuyu.github.io/hk-chhist-audio/) host at `audio/figures/<figureId>/<locale>.mp3`. The figures `figureId` is the existing figure id, including later profiles that reuse another person’s pronunciation `audioId`. Traditional Chinese pages use `zh-hk`, Simplified Chinese pages use `zh-cn`, and English pages use `en`. The compact player appears on the figure directory card and the profile page, with `preload="none"`. A figure may include an optional `portrait` with a file under `public/images/figures/`, pixel size and trilingual alt text. Comic nameplates that name a figure should point at that profile’s directory card. A timeline entry can set `mapId` to a specific map in the same lesson. The map then links back to the event.
- The timeline, figure directory and glossary support search across Traditional Chinese, Simplified Chinese and English. Hide dates, names or definitions to practise recall. The filter settings travel with a copied link.
- Traditional Chinese starts at `/hk-chhist/`, Simplified Chinese at `/hk-chhist/zh-cn/` and English at `/hk-chhist/en/`. S2 covers eight topics across three periods and S3 covers six topics across two periods. Both include notes, period maps and revision sets.

### Classroom use

From **Revision & Quizzes**, open a topic, period or whole-grade set. **Print blank quiz** omits responses and feedback. **Print answer key** includes the correct choices, explanations and completed sentences. Both buttons follow the current question type and missed-question filters. On lesson pages, **Print study notes** includes the curriculum outline and term definitions. On period pages the printed copy includes every map.

### Local results

The site uses browser local storage for preferences, progress and written drafts. The language preference is `hk-chhist-locale`. The last lesson shortcut uses `hk-chhist-last-lesson` and can be dismissed on the homepage or grade pages. The latest checked result per question is stored in `hk-chhist-quiz-progress`. A question counts once even if it appears in several sets or languages. **Clear choice** resets the form for one question. **Clear quiz results** on the revision page erases the saved results after confirmation.

Written practice automatically saves each non-blank answer in the current browser profile. Keys start with `hk-chhist-draft-v1:` and use the language-independent study path and textarea ID. Each record contains answer text and an edit time. Preserve field IDs when editing existing questions. Translation switches restore the same draft. The site sends no drafts to a server. A different browser, profile or device has its own storage.

Use [Written drafts](https://kochiuyu.github.io/hk-chhist/en/studies/#drafts) on the practice or revision page to reopen work in order of recent edits. **Manage drafts** beside any answer leads to the controls for clearing that page or every written draft. Both actions ask for confirmation. Deleting the text in one answer removes that answer from storage. Clearing drafts leaves quiz results, preferences and downloaded files alone.

To continue on another device without an account, choose **Export all drafts** on either draft list. Move the JSON file privately to the other device. Choose **Import drafts** in any language, review the answers and select **Import selected answers**. New answers are checked by default. Expand **Different** to compare the two versions and check the box only to replace the local copy. Identical answers are skipped.

The backup contains question IDs, written answers and edit times. Quiz results, self-assessments and preferences stay behind. The importer accepts up to 16 MB and validates question IDs against the current exercises. The lesson’s plain-text download is a separate reading copy. Anyone with the JSON file can read all the answers. Delete downloaded copies separately on shared devices.

On a shared computer, other users of the same browser profile can read saved drafts and quiz results. Clear all drafts before leaving. If JavaScript or storage is unavailable, copy answers before navigating away. If storage is unavailable, the current page can still mark answers. Without JavaScript, readers can use the notes, maps and manual answer disclosures.

## Content and attribution

The three grades’ `quizzes.json` files include three written source questions per lesson. The numbered links in the lesson guide follow the order of the passages in the quiz. Each grade’s source revision set includes all its written source questions. S1 also has four passages in `src/data/s1/local-sources.json`. Each citation links to the relevant [Chinese Wikisource](https://zh.wikisource.org/) text. Original passages retain their Chinese script in every language. Punctuation and spacing may be adjusted for reading. Translations, vocabulary notes, interpretations and quiz choices are study aids. Distinguish contemporary voices from later recollections and quotations preserved in compiled histories. The Hong Kong comparisons use the *Records of the Grand Historian* (vols. 6 and 113) and the *New Book of Tang* (vols. 43A and 43B).

In each grade’s `topics.json` file, a section’s `terms` object maps glossary IDs to the exact phrase to link in each language. Only the first occurrence in the section body is linked. Keep the source text and quiz choices separate. For a new entry in `glossary.json`, supply `term`, `short`, `definition` and `example` in all three languages and set `noteAnchor` to the main section teaching it. The glossary also links to other lessons using the term, including those in other grades. Keep IDs unique across grades.

### Pronunciation

Each figure and glossary entry has a `jyutping` reading with Cantonese tone numbers and a `pinyin` reading with Mandarin tone marks. Use spaces between syllables and ` / ` between alternative names. Search in both directories accepts either reading with or without tones. For example, try `gwan6 jyun6 zai3` or `junxianzhi` for 郡縣制.

Each glossary entry has two short MP3s on the separate [hk-chhist-audio-2](https://kochiuyu.github.io/hk-chhist-audio-2/) host, named `pronunciation/<id>-yue.mp3` and `pronunciation/<id>-cmn.mp3`. Glossary cards, lesson dialogs and lesson term lists use the same files. Readers download only the clips they select. With JavaScript disabled, each reading opens its MP3 directly. The printed pages keep the written readings.

Figure recordings live at `pronunciation/figures/` on the same host with the same file naming convention. The figure directory, profiles, lesson cards and period cards share these clips. Include both names for aliases and imperial titles, with a short pause between them. If two profiles cover the same person in different periods, set `audioId` on the second profile to the first profile’s ID and use the same readings. The date qualifier stays silent. Hiding names during recall practice also hides the readings and playback controls.

The initial readings were prepared with [ToJyutping](https://github.com/CanCLID/ToJyutping) and [pypinyin](https://github.com/mozillazg/python-pinyin), with contextual corrections informed by [Rime Cantonese](https://github.com/rime/rime-cantonese) and [CUHK’s Cantonese pronunciation database](https://humanum.arts.cuhk.edu.hk/Lexis/lexi-can/). The synthesised examples use [VITS Cantonese](https://huggingface.co/xiaomaiiwn/vits-cantonese) and [MeloTTS](https://github.com/myshell-ai/MeloTTS) via [sherpa-onnx model exports](https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models). Check character readings in context, especially historical titles and names, before replacing audio.

### Narration

Phase 1 Chirp 3: HD narration is served from the separate [hk-chhist-audio-2](https://kochiuyu.github.io/hk-chhist-audio-2/) host at `audio/narration/<section>/<itemId>/<locale>.mp3`, with `comics`, `diagrams` and `topics` as the sections and `zh-hk`, `zh-cn` or `en` as the locale file name. `src/data/audio-2-index.json` records that host. `src/data/tts-manifest.json` maps each clip to its path, byte size, duration, voice and hashes. `src/data/tts-cues.json` stores the matching comic-panel and diagram-step timestamps used for audio-synced auto-advance. Glossary, timeline, figures and S1–S3 lesson-section narration stay on [hk-chhist-audio](https://kochiuyu.github.io/hk-chhist-audio/) so this repository’s GitHub Pages `dist/` stays under the 1 GiB cap. `src/data/glossary-tts-index.json` records the published itemId and path for each of the 462 terms and three locales, matching [glossary-tts-manifest.json](https://kochiuyu.github.io/hk-chhist-audio/glossary-tts-manifest.json). `src/data/phase2-tts-index.json` records the published itemId and path for each of the 505 timeline events and 206 figures and three locales, matching [phase2-tts-manifest.json](https://kochiuyu.github.io/hk-chhist-audio/phase2-tts-manifest.json). `src/data/phase3-tts-index.json` records the published sectionId and path for each of the 79 S1–S3 lesson sections and three locales, matching [phase3-tts-manifest.json](https://kochiuyu.github.io/hk-chhist-audio/phase3-tts-manifest.json). `src/data/tts-pronunciation-overrides.json` records the Cantonese and Mandarin spoken-form overrides used when the clips were synthesised. Webpage glossary Jyutping follows the same Hong Kong historical readings, including `kit3 daan1` for 契丹 and `kui2 kai1` for 會稽.

### Tables and picture studies

Each lesson has a comparison or chronology in its grade’s `tables.json`. Its section ID controls where the table and explanation appear in the notes. Each lesson has five picture questions using four different images. Two photos in each lesson have a pair of numbered annotations in `image.notes`. They appear in the “Photos as evidence” section with links to their questions. The quiz shows unmarked photos and links back to the notes after answering. For each image, store the caption, credit, Wikimedia Commons URL and licence in `quizzes.json`. A second question about the same image references the first question by ID in `imageFrom` so both work independently in review and print. Local JPEG copies in `public/history/` let students open the images at full size and print worksheets without contacting Commons.

Each grade’s `visuals.json` supplies a separate map and photograph for the lesson body, one pair per `topicId`. Set `section` to place the pair after that section’s explanation. The first two map points correspond to notes A and B. Set photo marker coordinates as percentages of the uncropped image from the left and top. Include the original Commons file page, photographer or attribution, licence link, local image dimensions and a caption that distinguishes when the object was made from when it was photographed. Keep the notes, question and answer in all three languages. The markers are HTML overlays. The photographs in `public/history/lesson-*.jpg` are unmarked copies from Commons.

### Maps

The atlas and quiz share the overlays in each grade’s `maps.json`. They show approximate historical locations and routes. Modern coasts and selected rivers provide orientation. River courses and coastlines have shifted, and the diagrams do not reconstruct territorial boundaries. The present-day Tuen Mun marker identifies the general area. The exact site of the Tang garrison remains uncertain.

The atlas has five maps per lesson and 135 in total. Every map links to at least one timeline event. Two maps in each lesson also link to historical texts or background reading. Each lesson has six map questions, giving 162 in total. In `quizzes.json`, use `"map": true` for the original map keyed by the topic ID. For an additional map, use its unique `id` as the value of `map` and name its practice question `q-map-<id>`. The atlas uses `#map-<id>` for the corresponding figure.

The 69 local SVG backgrounds in `public/maps/` are regenerated by `scripts/build-public-maps.mjs` from [Natural Earth public-domain 1:10m data](https://www.naturalearthdata.com/about/terms-of-use/) (land, coastline, scale-ranked rivers, lakes and physical geography regions, v5.1.1 / v5.0.0). Two short mouth extensions (eastern Huai and lower Yangtze estuary) are schematic.

For a new place marker, linearly map longitude from west to east onto 0–400 and latitude from north to south onto 0–310. The label offsets `dx` and `dy` use the same units. Check all three languages for overlapping labels.

| Background | West (°E) | East (°E) | North (°N) | South (°N) |
| --- | ---: | ---: | ---: | ---: |
| yinxu | 114.29 | 114.36 | 36.153 | 36.105 |
| zhounorth | 106 | 119 | 41 | 32 |
| shu | 101.6 | 110 | 35.8 | 29 |
| tarim | 72 | 98 | 45 | 34 |
| gorges | 108 | 113.8 | 32.6 | 28.6 |
| tuoba | 98 | 125 | 44 | 33 |
| xunyang | 114 | 118 | 31 | 28.3 |
| xuzhou | 116 | 120.9 | 35 | 30.9 |
| middle | 106.4 | 121.6 | 35.52 | 28.12 |
| store | 107 | 115.8 | 36.6 | 32.1 |
| bian | 110.7 | 119.8 | 36 | 31.8 |
| huaixi | 112.6 | 115.7 | 34 | 31.4 |
| guanzhong | 107.6 | 109.5 | 34.75 | 33.65 |
| indian | 40 | 126 | 39 | -10 |
| northwest | 103 | 114 | 40.32 | 33 |
| jinnorth | 110 | 121 | 42.3 | 33.65 |
| seagrain | 113 | 126.5 | 41.35 | 30.32 |
| mingnorth | 114 | 120.6 | 41.8 | 38.6 |
| taizhou | 120.05 | 122.7 | 29.95 | 27.82 |
| threeprinces | 100 | 121.8 | 31.7 | 20.15 |
| plateau | 86 | 108 | 39 | 26.6 |
| zhangrail | 114.2 | 117.45 | 41.36 | 39.47 |
| ironworks | 111.4 | 117.8 | 31.55 | 26.3 |
| peking | 116.35 | 116.47 | 39.948 | 39.872 |
| canton | 113.18 | 113.5 | 23.154 | 23.05 |
| yellowsea | 118.3 | 127.65 | 41.76 | 35.89 |
| wusong | 118.1 | 122.32 | 32.81 | 30.95 |
| taierzhuang | 116.48 | 118.68 | 35.76 | 33.62 |
| jinzhou | 118.4 | 127.1 | 44.45 | 38.57 |
| pingjin | 114.15 | 118.95 | 41.18 | 38.43 |
| songliao | 121.9 | 129.55 | 48.59 | 44.5 |
| hainan | 107.85 | 112.55 | 21.78 | 17.75 |
| hebei | 110 | 119 | 41 | 33.5 |
| huai | 111 | 121.5 | 36.5 | 29.3 |
| passes | 110 | 121 | 43 | 36 |
| southsea | 94 | 124 | 29 | -10 |
| taiwan | 116 | 123 | 26.5 | 21 |
| dongbei | 116 | 133 | 48.8 | 36.5 |
| jiang | 113 | 123 | 34 | 27.5 |
| crossings | 117 | 120.4 | 33.4 | 30.7 |
| liao | 103 | 128 | 46 | 27 |
| hulao | 111 | 115 | 36 | 33 |
| nara | 108 | 144 | 43 | 20 |
| jingjin | 115.65 | 118.65 | 40.63 | 38.66 |
| central | 101 | 126 | 42.6 | 26.2 |
| empire | 96 | 130 | 43 | 19.5 |
| west | 61 | 121 | 52 | 17 |
| grottoes | 88 | 126 | 47 | 22 |
| canal | 105 | 125 | 42 | 29 |
| estuary | 112.45 | 114.55 | 23.43 | 21.94 |
| plains | 104 | 120 | 40 | 30 |
| states | 105 | 124 | 42 | 28 |
| lingnan | 106 | 117 | 30 | 20 |
| hexi | 92 | 110 | 43 | 33 |
| jiangnan | 116.8 | 122.7 | 33 | 28.65 |
| capital | 106 | 114 | 37 | 31 |
| hk | 113.88 | 114.45 | 22.59 | 22.15 |
| harbour | 114.03 | 114.31 | 22.44 | 22.2 |
| ocean | 64 | 128 | 36 | -13.6 |
| frontier | 78 | 126 | 50 | 17 |
| northeast | 111 | 126 | 45 | 34 |
| coast | 111 | 122 | 27 | 19 |
| dse-asia | 67 | 128 | 55 | 23 |
| dse-north | 105 | 138 | 51 | 28 |
| dse-east | 102 | 145 | 46 | 18 |
| dse-delta | 118.6 | 123.1 | 32.6 | 29.0 |
| dse-wei | 105.3 | 117.1 | 37.9 | 31.1 |
| dse-lu | 113.0 | 119.1 | 36.6 | 32.8 |
| dse-hubei | 113.65 | 115.65 | 30.95 | 29.8 |

## Local development

Use Node.js 22 or later.

```bash
npm ci
npm run dev
```

## Checks and build

```bash
npm run check
npm run build
npm run check:dist
npm run check:bubbles
npm run check:nameplates
npm run check:simulations
npm run check:diagrams
npm run check:directories
npm run check:comic-previews
npm run check:tts
npm run check:glossary-tts
npm run check:phase2-tts
npm run check:phase3-tts
```

`npm run check` validates curriculum and S1–S3 data, locale completeness, quiz integrity, comic-strip schema and artwork files, figure portrait paths, and TypeScript. `npm run check:dist` confirms the built locale routes and internal links under the `/hk-chhist` base path, including fragment targets. It also checks each document’s language, main heading, duplicate IDs and links between controls and their labels, that every comic series renders on its lesson page in all three locales with working image and nameplate links, and that figure portraits appear on the directory and profile pages. `npm run check:bubbles` uses Chromium to confirm comic speech bubbles and tails stay inside the stage and clear of narration, nameplates, sibling bubbles, and declared `faceZones` on desktop, mobile, and focus mode in all three locales. `npm run check:nameplates` uses Chromium to confirm comic nameplates stay inside their gold borders on desktop and mobile in all three locales. `npm run check:simulations` and `npm run check:diagrams` use Chromium against the built preview to check S1 simulation maps and institutional diagrams for clipping, overlap, and interaction issues on desktop and mobile in all three locales. GitHub Actions runs those Chromium checks on every pull request. Antigravity’s portrait and comic handoff is in [`docs/antigravity-comic-workflow.md`](docs/antigravity-comic-workflow.md).

`npm run check:comic-previews` checks the comic collages, full-screen panel links and return navigation in all three languages.

`npm run check:tts` confirms the 501 narration MP3s, the 420 comic and diagram cue lists in `src/data/tts-cues.json`, and that built pages embed each clip’s cues on its `NarrationPlayer`.

`npm run check:glossary-tts` confirms the 462 glossary terms × 3 locales map to the published external MP3 URLs and that glossary pages render lazy `NarrationPlayer` controls.

`npm run check:phase2-tts` confirms the 505 timeline events and 206 figures × 3 locales map to the published external MP3 URLs, that timeline, figures directory and profile pages render lazy `NarrationPlayer` controls, and that no timeline or figures MP3s were committed under `public/` or `dist/`.

`npm run check:phase3-tts` confirms the 79 S1–S3 lesson sections × 3 locales map to the published external MP3 URLs, that every section id matches the live Phase 3 manifest, that S1–S3 topic pages render lazy lesson `NarrationPlayer` controls, and that no lesson MP3s were committed under `public/` or `dist/`.

`npm run check:directories` tests the simulation and diagram directories in all three languages on desktop and small phone screens. It checks every page of results, combined filters and search, and returning from an activity. The period assignments for S4–S6 are in `src/lib/directory-periods.ts`.

After building, run `npm run check:browser` for the optional local Chromium checks. They start and stop an Astro preview on the loopback interface, exercise navigation, term lookups, map recall, filters, quiz retries, draft transfer across browser profiles and print modes, and check glossary links and manual answers with JavaScript disabled. The development dependency `playwright-core` uses an existing browser. Set `CHROMIUM_PATH` if Chromium or Chrome is installed outside the usual Linux paths.

```bash
CHROMIUM_PATH=/usr/bin/chromium npm run check:browser
```

The automated checks run locally. For changes to an excerpt, follow the citation to verify its wording, numbering and section against the linked edition. Check the context on both sides of the quotation before editing a translation.

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml` and publish `dist/` with GitHub Pages Actions. Pull requests run the same data, type, build, and dist checks, plus `npm run check:nameplates`, `npm run check:bubbles`, `npm run check:simulations`, and `npm run check:diagrams`.
