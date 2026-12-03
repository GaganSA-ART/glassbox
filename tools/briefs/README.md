# Briefs for writing, checking and drawing ideas

These are the instructions used to write, fact-check and illustrate every idea in glassbox. Scheduled runs and helpers follow them.

- `GUIDE.md` and `example.md`: the page format, lengths and style for an idea (five depths, mix-up, real case, check questions).
- `RING3.md`: changes for ideas that come from fields other than AI.
- `VERIFY.md`, `VERIFY2.md`, `VERIFY3.md`: the fact-check pass every page gets before it goes live.
- `FIGURES.md`: how each idea's animated figure is drawn and checked. Replace `{TODO}` with a JSON list of idea ids and `{N}` with a new batch number.
- `lint.py`: `python3 tools/briefs/lint.py <content file> [batch json]` checks a content file's format and links.

Every page written from these is an AI-assisted draft until an expert has reviewed it.
