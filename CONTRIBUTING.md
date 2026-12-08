# Helping glassbox

glassbox shows a pupil where what they learn at school leads in AI. That only works if every link is true. The most useful help is checking links.

## If you teach

Pick your subject in the Atlas, open a topic and read its links into AI. For each one, ask: is this right, and would a pupil in that year follow the reason?

- **It is right.** Press **Review this** and tell us the source you checked it against (a syllabus, a textbook, a paper), and we mark it checked with your name. Once the maintainer has confirmed your credentials, you can also certify links.
- **It is wrong or misleading.** Tell us why. We would rather remove a link than keep a weak one.
- **Something is missing.** A topic you teach that is not there, or a link you would draw. Send the syllabus wording if you have it.

Year ranges come from the national curriculum and the IGCSE and IB courses, not from any one school's plan. If yours differs, say so.

## If you write code

Everything is generated from `ontology/` (see `ontology/README.md`). Run `npm run check` before you open a pull request; it validates the store, compiles the site's data and runs the question bank. Commit the regenerated `data/` and `api/` with your change.

## If you know a subject

Press **Review this** on any idea's page, or beside any link under an answer. It opens a short GitHub form, already filled in. Tell us whether it is right, what it should say if not, the source you checked it against, and your name and credentials. When a review is accepted, the link or page is marked checked and you are credited by name. How it works: [How glassbox is checked](https://glassbox.page/checked).

Reviewers are listed in `ontology/reviewers.json` with a role: `reviewer` (checked something through a public review; credentials as they stated them), `editor` (may accept proposals and check links against sources), `teacher` or `expert` (credentials confirmed by the maintainer; may also certify).

Writing is CC BY-SA 4.0; code is MIT.
