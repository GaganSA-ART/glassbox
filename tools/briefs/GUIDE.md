# Writing guide for glassbox idea pages

glassbox (glassbox.page) is a free, open learning site. It aims to find "lost kids" and connect them to AI, and to give real depth to a PhD graduate or an experienced engineer. Each idea page is read at five depths, chosen by the reader's path: curious, student, practitioner or researcher. Your job is to write the full five-depth page for each idea in your batch file.

Read `tools/briefs/example.md` before you start. It shows the exact format and the quality bar: concrete, specific, accurate and warm, with no padding. Match its length. Each idea should be about 900 to 1,400 words across the five depths, and depths 3 to 5 should be the longest.

## Format (exact; a parser reads it)

```
@@ idea-id
say: One sentence, the takeaway a reader should leave with.
mixup: The most common confusion, and the correction, in one or two sentences.
real: One true, specific, checkable real-world case: who, what, roughly when. No invented numbers.

## 1
body...

?? Check question
- wrong option
- *right option (exactly one option starts with *)
- wrong option
- wrong option
>> Why the right answer is right, in one sentence.

## 2
...same pattern through ## 5
```

- Every depth from 1 to 5 must be present. Each one ends with exactly one check: a `??` line, 3 or 4 options with exactly one starting with `*`, then a `>>` line.
- Leave a blank line between blocks. Do not use `##` headings inside a body; use **bold lead-ins** instead.
- Light markdown is allowed: paragraphs, `-` lists, `| tables |`, fenced ``` code ```, `$inline$` and `$$display$$` maths (KaTeX), **bold**, *italic*, `code`.
- Links to other ideas use `[[id]]` or `[[id|link text]]`. Use ONLY ids that exist in `ontology/nodes/ideas.jsonl`. Do not invent ids. Link generously but naturally, especially to the idea's `needs` and `used_by`.

## The five depths

1. **Picture it (anyone, age 12 and up).** An everyday analogy or scene that makes the idea click, with no jargon and no maths. End by naming the idea properly.
2. **Say it plainly (any adult).** An exact definition in everyday words. Say why it matters and where you meet it (use the `today` field). Say what it is not. Add a **How to think about it** paragraph: the one mental model an expert carries, and how this idea connects to the ideas it needs and the ones that use it. This is where the dots get joined.
3. **How it works (student).** The mechanism step by step, with a small worked example done by hand: real numbers, a tiny table or a short calculation the reader can follow with pen and paper.
4. **Under the hood (engineer).** Code (short Python, or pseudo-code where clearer), the maths where it matters, real tools and libraries, typical numbers and settings, trade-offs, failure modes and how practitioners debug them. Use a table where it helps compare options.
5. **The frontier (researcher).** Open problems, current debates and where things are heading (use the `ahead` field). Paraphrase two to four landmark or recent papers, naming authors and year, and say what each showed. Finish with what is still unknown.

## Accuracy rules (most important)

- Only cite a paper, person, product, date or number you are confident is real and correct. If unsure, describe the idea without the citation. A missing citation is fine; an invented one is a serious failure.
- Never quote sources. Paraphrase everything in your own words.
- Code must be correct and runnable in principle. Maths must be right; check your worked examples.
- If an idea is outside AI (maths, physics, history, computing basics), still write it properly, and show the bridge to AI at depths 2 and 5.

## Style rules

- Plain British English: colour, optimise, behaviour, organise.
- Short sentences. Warm and direct. Address the reader as "you" where natural.
- Use no em dashes (use commas, colons or full stops instead).
- Never use these words: crucial, essential, fundamental, leverage, underpin, delve, robust, seamless, pivotal, vital, cornerstone, unlock, game-changing, revolutionise, tapestry, realm, landscape (as a metaphor), "it's worth noting", "in today's world".
- No hype and no filler. Every sentence should teach something.

## Context you are given per idea

`id`, `title`, `kind`, `sentence` (the one-line definition already on the site; stay consistent with it), `turn` and `turn_title` (where it sits in the course), `today`, `ahead`, `needs` (prerequisites and why), `used_by` (ideas that build on it) and `other_links` (typed links: confused-with, uses, part-of and so on). Use these so each page connects to the map.

## Output

Write all the ideas in your batch, in the order given, to the single output file named in your task. Work in chunks: write the first few ideas with Write, then append the rest with Bash heredocs (`cat >> file <<'EOF'`), so no single call is huge. When finished, run:

`python3 tools/briefs/lint.py <your output file>`

Fix every problem it reports, then run it again, until it prints OK. Then reply with only: the file path, the number of ideas written, and any idea where you left out a citation or felt unsure of a fact.
