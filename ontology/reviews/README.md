# Accepted reviews

Each file here is one expert review that the maintainer has accepted. The review itself is a public GitHub issue, opened from a **Review this** button on the site (the form is `.github/ISSUE_TEMPLATE/review.yml`). This folder is the record that it was accepted, and what it changed.

## Accepting a review

1. Read the issue. Check the source the reviewer gives and, if you can, their public profile.
2. If they corrected a page, make the correction in `content/` first. If they corrected a link's reason, put the new reason in the review file as `"why"`.
3. Write the review file, named after the issue number, for example `ontology/reviews/42.json`:

```json
{
 "issue": 42,
 "target": "line/needs/function",
 "reviewer": {"id": "jane-smith", "name": "Dr Jane Smith", "credentials": "Lecturer in mathematics education, University of Leeds", "profile": "https://example.ac.uk/staff/jsmith"},
 "source": {"kind": "book", "title": "Deep Learning", "publisher": "MIT Press", "year": 2016, "url": "https://www.deeplearningbook.org"},
 "why": "Only for a link, and only if the reason was corrected.",
 "accepted": "2026-12-08"
}
```

- `target` is a link written `from/type/to`, or an idea id for its page.
- `source` is an existing id from `nodes/sources.jsonl` (such as `"src-nc-england"`), a new source as above, or a list of either. A new source is added for you.
- `profile` is optional. `why` is optional and only for links.

4. Run `node tools/apply-review.mjs`. It marks the link or page `"status": "checked"`, cites the source, sets `checked_by` and `checked_at`, and credits the reviewer in `reviewers.json` with the role `reviewer`. If any review has a problem, it changes nothing and says what is wrong. It is safe to run again.
5. Run `npm run check`, commit the review file with the changed store and the regenerated `data/` and `api/`, and say `Closes #42` in the pull request.

The validator fails if a review file here has not been applied, so an accepted review can never be forgotten.

## What it will not do

- It will not overwrite another reviewer's check, or change anything that is certified. A second expert certifies instead (see `ontology/README.md`).
- It will not make anyone a `teacher` or `expert`. Only the maintainer does that, by hand in `reviewers.json`, once he has confirmed their credentials. Certifying needs one of those roles.
- It keeps `by`, the record of who first drafted the link, and adds `checked_by` for the reviewer.
