# Humanizer audit — offshore development center

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Passes: humanize -> audit -> final_fix

## Input and output
- Before: publishing/humanizer/offshore-development-center.before.md (sha256 b8e1eb2af80da7b71035249d52bb778f70cd17bf06ab5f3c6a498f3226acf24a)
- Final: publishing/2026-12-15/offshore-development-center.md (sha256 376881e76cd8556a6c7e6d64ca63c5659ec998d2caaf341595913af6b82db1a4)

## Humanize edits
- Replaced spoken-register filler ("another land", "save cash", "good parts", "cut the risk") with plain, familiar wording ("another country", "keep costs in check", "benefits", "lower the risk").
- Split dense merged paragraphs at idea boundaries so every body paragraph has 2-3 short sentences while keeping the original order of ideas.
- Kept each imperative instruction direct: start with one goal, check legal and data rules, set access limits, name one owner, and plan an exit.
- Kept the illustrative four-coder case explicitly labeled as a made-up case, not a cost or speed claim.

## Audit findings
- Read the whole article against the before draft and confirmed every factual claim, reference URL, the Next.js service link, the FAQ heading and all seven FAQ answers were preserved.
- Verified no invented statistics, prices, quotes, testimonials or personal experience were added.
- Ran humanizer_gate metrics on the final Markdown: average sentence length 11.12 words, no sentence over 25 words, estimated grade 3.0.
- Confirmed the five outline sections, required FAQ section and four unobtrusive references are present in order.

## Final fix
- Tightened the opening and a few long sentences, kept contractions natural, and re-ran the gate on the saved final file. All 16 Markdown headings were reviewed; none left unreviewed.
