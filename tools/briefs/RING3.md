# Full-genome pages: ideas from other fields

Read tools/briefs/GUIDE.md and tools/briefs/example.md first; everything there applies (format, lengths, style, the lint), with these changes because your ideas come from physics, biology, psychology, philosophy, economics or linguistics, not from AI:

- Teach the idea in its OWN field first, properly, as a good teacher of that subject would. Do not turn the page into an AI page.
- Depth 3: a small worked example by hand from the field itself (a calculation, a classic experiment walked through step by step, a thought experiment laid out as premises and conclusion, a tiny market table).
- Depth 4 becomes "Under the hood (specialist)": the real machinery: the equations, experimental or analytic methods, how it is measured, known limits, competing accounts. Then a bold lead-in **Where AI meets it** giving the specific, honest connection (which AI ideas borrowed it, model it, are used on it, or sharpen the question), with [[id]] links to those AI ideas. Say plainly where an analogy is loose. Code only if it genuinely helps.
- Depth 5: open problems in the field AND in its meeting with AI. Paraphrase two to four landmark or recent works with author and year. Only cite works you are sure exist; if unsure, describe the finding without a citation.
- Contested matters (philosophy, ethics, politics, disputed psychology findings): present the main positions fairly as positions; note replication problems where they exist; never state a contested claim as settled.
- real: a true, checkable case from the field's history or practice.
- The batch file gives id, title, sentence, question, base and today for each idea. Links for each idea are in ontology/edges/ (grep -h the id in ring2-2026-12.jsonl and ring3-*.jsonl) (grep the id) - link to those ideas with [[id]].

Write to the output file you are given where NN is your batch number. Then run:
python3 tools/briefs/lint.py the output file you are given
and fix every problem it reports. Do not run build-content.py and do not edit any other file (other writers run in parallel).
Reply under 60 words: ideas written, lint result, and any fact you were unsure of.

Changes for the full genome: many of these ideas have NO real connection to AI. Include the **Where AI meets it** part only when the connection is real and specific; otherwise leave it out entirely and spend the space on the field. Lint command: python3 tools/briefs/lint.py <your output file> <your batch json>.
