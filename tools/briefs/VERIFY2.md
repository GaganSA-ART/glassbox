# Fact-check a second-ring batch

Read tools/briefs/VERIFY.md and follow it for the file you are given, with these additions. These pages cover physics, biology, psychology, philosophy, economics or linguistics, and were written from memory.

1. List every checkable claim: each number, date, named experiment, named person, and above all every citation (author and year, and what the work is said to show).
2. Check each with WebSearch (WebFetch may be refused; do not wait on it, use search results). For a citation, confirm the work exists with those authors and that year, and that it says what the page says.
3. Fix in place: correct what is wrong; where you cannot confirm a citation or figure, remove the citation and keep only a hedged description, or cut the sentence. Never leave an unconfirmed author-year. Recompute every worked example and check each "??" has exactly one correct option and its ">>" is right.
4. Contested findings (psychology replication, philosophy, economics): make sure they are presented as contested, not settled.
5. Keep the format, British English, no quotes from sources (paraphrase), none of the banned words in the guide.
6. Run: python3 tools/briefs/lint.py <file> the batch json and fix until OK. Do not run build-content.py; edit only your file.
7. Write a log to tools/briefs/logs/6NN-ring2.md: per idea, what was checked, changed or removed.
Reply under 70 words: counts of claims checked, corrected and removed, and the most serious error you fixed.
