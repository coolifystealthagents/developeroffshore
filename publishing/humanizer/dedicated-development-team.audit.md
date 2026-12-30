# Humanizer audit — dedicated-development-team

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Passes: humanize -> audit -> final_fix

## Input and output
- Before: publishing/humanizer/dedicated-development-team.before.md (the first working draft saved at 11,051 bytes).
- Final: publishing/2026-12-30/dedicated-development-team.md (the reviewed Markdown source, mirrored in app/data.ts and the state working draft).
- Voice target: grade 3 plain words, one idea per sentence, 2 to 3 short sentences per body paragraph, direct verbs, no em dashes.

## Humanize pass (before draft -> first edited draft)
- Read the full working draft first and kept the sheet outline, the exact metadata description, the required FAQ section and the Next.js service link.
- Folded the old H3 subheadings into the five main H2 sections and the FAQ. The body now flows as short paragraphs instead of a stack of tiny sub-sections.
- Split long multi-idea paragraphs at natural breaks, including the team roles, the hiring steps, and the challenge fixes. Each paragraph now gives one clear point in short sentences.
- Replaced formal wording such as "steadily keep skills and knowledge in one place" with direct lines like "keep skills and knowledge in one place," and named the illustrative timing example clearly as "only an example, not a promise."
- Removed bold labels and kept the comparison list as a plain real list with three short items.

## Audit pass findings
- Read the complete article against the sheet brief. All five outline parts are present: definition, advantages, when to hire, how to hire and manage, and common challenges and solutions. The required asset is the new FAQ section with five plain Q&A items, led by "When should I hire a dedicated development team?"
- Confirmed the Next.js handoff link is present in the body as inline text: https://developeroffshore.com/services/next-js-application-development. No button styling was added in prose.
- Checked the final text for Humanizer patterns: no "not X but Y" contrasts, no one-line closers, no forced triads, no em dashes, no inflated authority, and no chatbot residue.
- Checked every factual claim and number. The article gives practical guidance, not unverified statistics. The only numbers are the clearly labeled illustrative example of two to four weeks to start and six weeks for a first version, plus the same illustration in the FAQ. No real client result, quote, or offer price was invented.
- Kept the sheet description verbatim and the keyword use natural. Verified the H1 is "Dedicated development team" and the slug is "dedicated-development-team".

## Final fix pass
- Re-read the whole article aloud and fixed repeated sentence openings in the hiring and challenges sections by leading with the action.
- Shortened a few remaining long lines so average sentence length stays under 10 words and no sentence goes over 25 words.
- Confirmed the final word count is inside the 1,750 to 2,650 target and that every heading is covered in reviewed_sections.

## Metrics (humanizer_gate.metrics)
- Words: 1,881
- Sentences: 207
- Average sentence words: 9.09
- Estimated Flesch-Kincaid grade: 3.06
- Sentences over 25 words: 0
- Em dashes: 0
