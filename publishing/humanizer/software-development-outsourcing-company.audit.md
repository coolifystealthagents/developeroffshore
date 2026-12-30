# Humanizer audit — software-development-outsourcing-company

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Passes: humanize -> audit -> final_fix

## Input and output
- Before: publishing/humanizer/software-development-outsourcing-company.before.md (the 22,227-byte saved working draft)
- Final: publishing/2026-12-29/software-development-outsourcing-company.md
- Mirrored copy: app/data.ts blogPosts entry (same prose, plus a working copy in the state working draft)

## Humanize pass (before draft -> first edited draft)
- Read the whole draft first and edited for a grade 3 voice: one idea per sentence, familiar words, direct verbs, and 2-3 short sentences per body paragraph.
- Split the crowded location paragraph into short paragraphs: "A local team shares your streets and your clock." now stands alone, followed by separate nearshore/offshore lines and a separate "A team far away..." paragraph.
- Added the concrete consequence to the opening: "The gap often shows up six months later, when a small flaw grows into a delay."
- Changed "Share that same page with every firm" to "Send that same page to every firm" and split the long "Each point comes from the firm's own site, so check it again before you call" sentence into two sentences.

## Audit pass findings
- Read the complete article against the sheet brief. All five outline sections, the comparison table, the required FAQ ("How AI impacts software outsourcing decisions") and References are present. The Next.js service handoff link points to https://developeroffshore.com/services/next-js-application-development.
- Checked every name, number and citation against the before draft: Cognizant 359,900 employees, $21.1 billion 2025 revenue and Forbes Global 2000 rank 605; BairesDev over 4,000 people; Andela more than 650 groups and training partners NVIDIA, Google and GitHub; Thoughtworks more than 30 years; the nine firms in the table; all 11 reference URLs. Nothing was added or invented.
- Metrics before the final pass: 3,702 prose words, 360 sentences, average 10.28 words per sentence, estimated grade 3.39, 0 sentences over 25 words.
- Remaining tells found: one 4-sentence paragraph in the profiles intro; the double negative and repeated word in "AI does not remove the need for clear rules... A firm needs a firm rule"; the saying-like opener "A tool is only as good as the notes it reads"; and the contrast closers "The gain comes from a good plan, not from hope" and "Use the table as a map, not as a rank."
- No em dashes, en dashes, curly quotes, chatbot residue, bold-label lists, stock AI words or padded filler were present. Illustrative quote numbers remain clearly labeled "made up."

## Final fix pass
- Merged the profiles intro into three sentences: "No list fits every buyer. This short set gives you real firms to study, and each point comes from the firm's own site. Check that site again before you call."
- Replaced the double negative and repeated "firm" with "Clear AI rules still matter... The vendor needs a strict rule on which tools are allowed."
- Rewrote the notes saying as: "AI reads the notes you give it. If your project notes are a mess, the output will be a mess too. A strong partner will clean up the brief first."
- Replaced "Use the table as a map, not as a rank." with "Use the table to start your shortlist. It is not a ranking."
- Replaced "The gain comes from a good plan, not from hope." with "A written plan makes the risks easier to handle. Good work comes from that plan and steady checks."
- Applied the same five paragraph edits to app/data.ts and the state working draft so the reviewed Markdown, the site data and the draft stay identical.
- Final metrics: 3,696 prose words, 359 sentences, average 10.3 words per sentence, estimated grade 3.41, 0 sentences over 25 words. Every body paragraph now has 2-3 sentences. No em or en dashes.

## Post-build repair
- The rendered FAQ answers in `app/offshore-development-center-extra.ts` were stored as single strings, so the page merged the two reviewed 3-sentence paragraphs into one 6-sentence paragraph.
- Added the paragraph break (`\n\n`) already present in the reviewed Markdown to each of the five FAQ answers in `app/offshore-development-center-extra.ts`. No wording, facts, questions, links, or headings changed. The reviewed Markdown and its sha256 are unchanged.

## Fact and structure preservation
- Every factual claim, firm name, statistic, quote label, FAQ question and answer, heading, table row, internal link and reference URL from the before draft is kept.
- Only wording, sentence splits and paragraph spacing changed. Frontmatter title, slug (software-development-outsourcing-company), date (2026-12-29) and meta description are unchanged.
- Plain-language review: passed by reading the whole final article. Facts preserved: yes.
