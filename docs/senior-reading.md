# Reading the senior chapters

The [Education Bureau guide](https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/CHistCAGuide_updated_c_20180108_clean.pdf#page=19) sets the content and gives teachers room to choose a sequence. The year labels on this site describe one such sequence. In each lesson, **Turning points** gives three connected episodes and a question. Ask a student to explain what changed between two episodes, name the person or group able to act differently, then check the example answer. The page reference links to the learning focus in the guide. The guide is a curriculum reference, not the source of every detail in the narrative.

## Using the 45 chapters

Open **Read** for the introduction and chapter contents, **Summary** for the comparison and closing explanation, or **Quiz** for the 30 multiple-choice and ten fill-in-the-blank items. **More** leads to the maps, vocabulary, shorter revision notes, saved drafts and exam practice. On a phone, an English summary groups each case with its labelled comparisons. The print version keeps the columns side by side.

Start with the overview. In S4 and S5 it provides context outside the assessment range. In S6 it introduces the chosen elective case. Read the cited excerpts alongside the explanations. For a map pair, compare the dates before interpreting either marker. The outlines provide orientation. Use written or archaeological evidence to investigate borders and the reach of government. Follow a key date to the fuller chronology or to a passage on that event.

For example, [A3](https://kochiuyu.github.io/hk-chhist/en/studies/s4/a3/#reading-maps) compares routes from Xianyang and Chang’an. In [B8](https://kochiuyu.github.io/hk-chhist/en/studies/s5/b8/#reading-maps) students trace how the fall of Jinzhou narrowed the Nationalists’ options in the north. In [C10](https://kochiuyu.github.io/hk-chhist/en/studies/s6/c10/#textbook) they compare Ho Kai’s original proposal with the time limit adopted by the Legislative Council.

Use **Print this chapter** below the overview for the whole reading, summary and worked examples. The source worksheet control prints the three argument-building sources and writing space. The original draft fields and quiz identifiers are preserved.

## Maintaining the readings

The [45-chapter audit](senior-narrative-audit.md) records the starting point. Each file in `src/data/dse/readings/` combines new prose with references to existing curriculum passages. Each numbered point refers to its chapter’s rows in `requirements.json`. Preserve the order of those rows and parts, as links and quizzes use their positions. Change the reading sequence by rearranging sections in the chapter file. Each original passage belongs in the reading exactly once.

Source identifiers reuse the original wording, translations and exercise links. Provide a citation, URL and explanatory comment when adding a separate extract. Use a chronology identifier for a date in the existing timeline or a dated entry with a passage target for an event specific to a chapter. Run `npm run check` for completeness and ordering, then `npm run build` and `npm run check:dist` for the published targets.

## How much detail?

Hong Kong Educational Publishing's [public corrections to 新視野中國歷史, second edition](https://www.hkep.com/nss/CHIST2/index_2026.htm) include selected maps and passages from four core volumes and five electives. They show how dates, location and the wording of a claim can matter. These are samples. They cannot establish an average chapter length or prove parity with a complete textbook series.

For example, the [first core volume](https://www.hkep.com/nss/CHIST2/misc/SRCHIST_Core_bk1_corrigenda.pdf) identifies separate maps of the two Zhou settlements on textbook pages 11 and 14 and a comparison on page 15. In [A1](https://kochiuyu.github.io/hk-chhist/en/studies/s4/a1/#turning-points), students explain why a royal relative governed Wei while a Shang descendant continued ancestral rites in Song. Then they identify two things that a map showing only royal fiefs would conceal. In [A2](https://kochiuyu.github.io/hk-chhist/en/studies/s4/a2/#turning-points) they explain the fifty-year interval between military success and formal recognition.

The [HKEAA assessment framework](https://www.hkeaa.edu.hk/DocLibrary/HKDSE/Subject_Information/chist/2029hkdse-c-chist-1ps.pdf) asks students to explain relationships, evaluate evidence and form independent judgements. The model responses illustrate one possible line of argument. Students may defend a different conclusion with specific evidence. All exercises are original practice.

The [third core volume corrections](https://www.hkep.com/nss/CHIST2/misc/SRCHIST_Core_bk3_corrigenda.pdf) distinguish the start of Allied counterattacks in Burma from the outcome of the campaign (textbook p. 162). [B7](https://kochiuyu.github.io/hk-chhist/en/studies/s5/b7/#turning-points) separates the loss of a port, a railway link, parallel campaigns, construction and the arrival of a convoy. The [US Army account of the China–Burma–India theatre](https://www.ibiblio.org/hyperwar/USA/USA-CBI-Time/) offers a military perspective on the campaign.

The [fourth volume corrections](https://www.hkep.com/nss/CHIST2/misc/SRCHIST_Core_bk4_corrigenda.pdf) include industrial output series. In [B11](https://kochiuyu.github.io/hk-chhist/en/studies/s5/b11/#turning-points) compare the five output series in the chapter with the example of a garment order. Students distinguish the value shipped, the processing fee and the worker’s real earnings. For [B12](https://kochiuyu.github.io/hk-chhist/en/studies/s5/b12/#turning-points), check the constitutional example against [Article 154](https://www.basiclaw.gov.hk/en/basiclaw/chapter7.html).

## Elective enquiries

| Unit | A useful contrast | Evidence to look for |
|---|---|---|
| 1 | [C2](https://kochiuyu.github.io/hk-chhist/en/studies/s6/c2/#turning-points) recording a song and standardising it | Differences between transcriptions, singers and occasions |
| 2 | [C6](https://kochiuyu.github.io/hk-chhist/en/studies/s6/c6/#turning-points) kiln, workshop and export port | Excavated fragments, workshop accounts and shipping orders |
| 3 | [C10](https://kochiuyu.github.io/hk-chhist/en/studies/s6/c10/#turning-points) running an institution and influencing another government | Hospital records, reprints and citations in memorials |
| 4 | [C14](https://kochiuyu.github.io/hk-chhist/en/studies/s6/c14/#turning-points) background of graduates and likelihood of passing | Registers of successful candidates plus entry records |
| 5 | [C17](https://kochiuyu.github.io/hk-chhist/en/studies/s6/c17/#turning-points) foundation date and later rebuilding | Inscription, masonry, patronage and burial evidence |
| 6 | [C21](https://kochiuyu.github.io/hk-chhist/en/studies/s6/c21/#turning-points) household income and personal control | Work-point registers, time diaries and expenditure decisions |

The evidence column suggests what a student should seek. Some of these records may never have been kept or may not survive.

## Using the four-mark source exercises

Each [source evaluation](https://kochiuyu.github.io/hk-chhist/en/studies/s5/b12/#source-test) pairs a short excerpt with a reading clue and a paraphrase. The quoted text keeps the linked Wikisource edition's script and punctuation. The paraphrases are teaching aids. They should not be cited as original wording.

For the first two marks, connect an exact detail with an inference. For the other two, address the second question, often by identifying a limit and giving a specific check. Each marking row names two points separated by a slash. Self-assessment scores stay on the page. Written responses participate in the same backup and restore process as essays.

An ancient event described centuries later by a dynastic historian is evidence of a later reconstruction. A novel supplies a crafted voice. An edict sets out an intention. Check who was speaking, to whom, under what conditions and how far the text can answer the question. For constitutional and legal questions about a historical period, use the version in force at the stated date.

To maintain the exercises, review the cited text at each entry's URL in `src/data/dse/witnesses.json`, allowing for whitespace and excluding editorial footnotes. Check the source language, title, context and date. Recheck the reading clue, paraphrase, two-part question, two paragraphs and four scoring points together.

## Running an essay session

Open the [mock essays](https://kochiuyu.github.io/hk-chhist/en/studies/exams/#mock-planner). The two essays take 80 minutes together. For a full Paper 1 sitting, pair the six choices with the separate 40-mark [households question](https://kochiuyu.github.io/hk-chhist/en/studies/paper/households/). Allow 55 minutes for that question and return to the essays for one response from each part. Paper 2 students choose two questions within a single elective.

Students can pause the optional timer and continue writing after it expires. Reloading resets the clock. The draft library saves written answers locally when storage is available. The blank print view omits drafts, responses and scores. The teacher version shows a possible argument and marking prompts for each question.

A useful debrief is to compare the opening and closing judgements. Ask which example most changed the student's view, and why. Use the links following the essay to check the context and one additional source. Students can defend another conclusion if they explain how the evidence supports it.

The question order within each set in `src/data/dse/mock-essays.json` determines the draft field IDs. Append new sets under new routes and keep published questions in place.
