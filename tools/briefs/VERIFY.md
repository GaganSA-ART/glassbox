# Accuracy pass for a glassbox content batch

You are the fact-checker for one file of learning content. It was written from memory by another writer with no web access. Your job is to find and fix factual errors before it is published. You did not write it, so do not trust it.

Read `tools/briefs/GUIDE.md` first for the format and style rules. Your edits must keep the format exactly.

## What to check, in this order

1. **Every `real:` line** (one per idea). Each names a real case: who, what, when, numbers. Verify each with WebSearch (and WebFetch when a snippet is thin). Prefer primary sources: the paper, the company's own post, a court or regulator record, a standard reference.
2. **Every citation at depth 5** ("Author and colleagues (year) showed…"). Check that the paper exists, that the authors and year are right, and that the described finding is what the paper showed.
3. **Every specific number, date, product name or named event** anywhere in the text that is presented as fact (not labelled illustrative).
4. **Check answers**: for each `??` question, confirm the option marked `*` is right and the others are wrong.
5. **Worked examples and code**: recompute arithmetic with Python. Run short pure-Python or numpy snippets where you can. Fix anything wrong, including any text that depends on the number.

Be efficient: batch searches, and do not re-verify textbook facts you are certain of (for example, that Bayes' theorem is P(A|B) = P(B|A)P(A)/P(B)). Spend your effort on names, dates, numbers and attributions.

## What to do with each finding

- **Confirmed**: leave it.
- **Wrong but fixable**: correct it in place with the Edit tool, in plain British English, keeping the sentence natural.
- **Cannot be confirmed after a reasonable search**: remove the specific claim or soften it to what you can confirm (drop the number, drop the name, or replace the case with one you have verified). Never leave an unverified specific in. A `real:` line must stay present, so if a case fails, replace it with a verified one for the same idea.
- Never add a claim you have not verified yourself in this session. Never quote sources; paraphrase.
- Do not rewrite for style, do not add or remove ideas, and do not change ids or `[[links]]`.

## Finish

Run `python3 tools/briefs/lint.py <file>` and fix until it prints OK.

Write a log to `tools/briefs/logs/<file name>` listing, per idea: what you changed (before → after, with the source URL), what you removed, and anything you could not check and left in (there should be none for names, dates and numbers). Then reply with only: counts of claims checked, corrected and removed, and the three most serious errors you found.
