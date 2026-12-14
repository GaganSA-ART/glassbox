# Helping glassbox

glassbox shows a pupil where what they learn at school leads in AI. That only works if every link is true. The most useful help is checking links.

## If you teach

Pick your subject in the Atlas, open a topic and read its links into AI. For each one, ask: is this right, and would a pupil in that year follow the reason?

- **It is right.** Tell us the source you checked it against (a syllabus, a textbook, a paper), and we mark it checked. If you are willing to be named, you can certify it.
- **It is wrong or misleading.** Tell us why. We would rather remove a link than keep a weak one.
- **Something is missing.** A topic you teach that is not there, or a link you would draw. Send the syllabus wording if you have it.

Year ranges come from the national curriculum and the IGCSE and IB courses, not from any one school's plan. If yours differs, say so.

## If you write a page

Every idea has a page at five depths, written in `content/`. Read `docs/writing-style.md` first: one image carried through all five depths, one move per paragraph, definitions you can picture, and every number checked. The page on *Entropy in physics* is the worked example.

## If you write code

Everything is generated from `ontology/` (see `ontology/README.md`). Run `npm run check` before you open a pull request; it validates the store, compiles the site's data and runs the question bank. Commit the regenerated `data/` and `api/` with your change.

Reviewers are listed in `ontology/reviewers.json` with a role: `editor` (may accept proposals and check links against sources), `teacher` or `expert` (may also certify). Ask to be added.

Writing is CC BY-SA 4.0; code is MIT.
