# How glassbox pages are written

glassbox explains one idea at a time, at five depths, to readers from twelve to researchers. These are the habits that make a page a pleasure to read as well as correct. Accuracy comes first: none of this licenses a claim that is looser than the truth.

## The page has one thread
- **One image runs through all five depths.** Pick a single concrete thing (a pack of cards, a stirred egg, a ball rolling downhill) and come back to it at every depth. The reader should feel the idea deepen, not restart.
- **One move per paragraph.** Each paragraph does one job: shows, defines, contrasts, extends or warns. Its last sentence hands over to the next.
- **Callbacks, not new examples.** When a new point needs an example, try the thread's image first. Reach for a new one only when the old one would mislead.

## Sentences that stay with you
- **Define with a picture.** A definition should be exact and also something you can see. *Entropy is the number of ways a thing can be arranged without you noticing the difference* is both.
- **Name things, including the mistake.** Give a concept a short handle, and name the common misunderstanding too, so the reader can catch it in themselves.
- **Balance a key contrast in one sentence.** Two halves that mirror each other are remembered: *Energy decides what is allowed. Entropy decides which way things go.*
- **Show reach.** One sentence that runs from the everyday to the very large (a cooling drink, a scrambled egg, the direction of time) tells the reader why the idea is worth having.
- **Vary length.** Mostly short, plain sentences, with a longer one when an argument needs room.

## The house rules still hold
- Plain British English. No em dashes: use a colon, a full stop or *and*. No double quotes for emphasis: use italics.
- None of these words: crucial, essential, fundamental, leverage, underpin, delve, robust, seamless, pivotal, vital, cornerstone, unlock (except face unlock), game-changing, revolutionise.
- Paraphrase sources; never quote them. Name who found what, and when.
- Every number is checked by calculation or against a source. Where experts disagree, say so in a sentence.
- No hype, no rhetorical questions as filler, no closing summary that repeats the page.

## The depth contract
Each depth must take the reader further down than the one before. A depth that only restates the last one in harder words has failed, however correct it is.

1. **Picture it** (at least 150 words). The thread's image, the idea in one sentence a twelve-year-old could repeat, and one example of where it shows up in their life. No symbols.
2. **Say it plainly** (at least 250 words). The exact definition in everyday words, what it is made of, the named mistake and its correction, and why it mattered: what was hard before this idea existed. Links to the ideas it rests on.
3. **How it works** (at least 220 words of prose, plus the working). A worked example small enough to do by hand, with real numbers carried through every step in a table or a chain of sums, using the thread's image. End by saying what the sums revealed that the words alone did not.
4. **Under the hood** (at least 250 words of prose, plus maths or code). How it is really built or computed, at real-world scale, with at least two trade-offs and the reason each choice is made. Every design choice names the problem it fixes.
5. **The frontier** (at least 300 words, and never shorter than depth 2). At least three dated landmarks, each saying what it changed, not just who wrote it. At least one live disagreement, with both sides stated fairly. End with what is still open.

Every depth from 2 to 5 links onward to at least one other idea, and the thread comes back at least once in depths 3 to 5.

`python3 tools/audit-depth.py` (or `npm run audit:depth`) scores every page against the parts of this contract a script can check, and lists the thinnest pages first. It cannot judge whether a page keeps one thread or reads well; that is the reviewer's job.

The pages on *Attention*, *Transformer*, *Gradient descent*, *Embedding*, *Tokens* and *Next-token prediction* were rewritten to this contract and are worked examples alongside *Entropy in physics*.

The page on *Entropy in physics* (`content/602-ring2.md`) is the first worked example of this guide.
