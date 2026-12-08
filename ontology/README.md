# The glassbox ontology

This folder is the source of truth for glassbox. Everything else (the website's data files, the open API, the answers to questions and the MCP server) is generated from it, so it can never disagree with them.

It is plain text on purpose. Every change is a line in a diff that a person can read, discuss and approve.

```
ontology/
  vocab/        controlled vocabularies: link types, turns, bases, kinds, subjects, stages, landmarks
  nodes/        ideas.jsonl (the AI genome), topics.jsonl (school topics), sources.jsonl
  edges/        genome.jsonl (idea to idea), school.jsonl (topic to idea), cross.jsonl (topic to topic)
  questions/    bank.jsonl: real questions the graph must answer correctly
  proposals/    suggestions waiting for a person; never published
  reviews/      accepted expert reviews, one small JSON file per GitHub issue
  schema/       JSON Schemas for every record
  reviewers.json  who may accept and certify, and in what role
```

One JSON object per line. The order of lines is meaningful: it is the reading order, and the tools keep it.

## The shape: an AI genome

Every AI system, from a fitted line to an agent, answers the same four questions about its science and four about its engineering. Domingos (2012) showed every learner is representation, evaluation and optimisation; add the data it learns from and you have the four science bases. Sculley and colleagues (2015) showed the model is a small box inside a large system; the four systems bases are that system.

```
 Science strand                       Systems strand
 D  Data            what it learns from   ⟷  P  Pipelines       how data is gathered, moved, kept
 R  Representation  the shape inside      ⟷  M  Serving/memory  where the model lives and answers
 O  Objective       what counts as good   ⟷  E  Evaluation/ops  how you know it still works
 L  Learning        how it improves       ⟷  C  Compute         the machines underneath
```

The ninth turn, *Machines that use quantum physics*, runs through the same eight bases: loading data into qubits, compiling circuits for a chip, qubits and entanglement, expectation values as the objective, hybrid algorithms that learn, the hardware and error correction underneath, quantum chips in the cloud, and honest benchmarks plus post-quantum cryptography.

Two backbones run alongside: maths beside the science and computing beside the systems. Their ideas have no turn of their own (`"turn": null`); each is placed in the turn where something first needs it.

Nine turns follow Bruner's spiral curriculum: each passes through all eight bases again, deeper, and each is a complete working system, a "junior version of the whole game" in Perkins's sense. Five depths inside every idea run from concrete to abstract (concreteness fading; Fyfe and colleagues, 2014) and from one fact to connected structure (SOLO; Biggs and Collis, 1982). Threshold concepts (Meyer and Land, 2003) are listed in `vocab/gates.json`.

## Records

An idea:

```json
{"id":"gradient-descent","type":"idea","title":"Gradient descent","kind":"method","sentence":"…","turn":"t1","base":"L"}
```

A school topic:

```json
{"id":"ch-periodic-table","type":"topic","subject":"ch","title":"The periodic table","years":[5,13],"sentence":"…","aka":["periodic table","elements"],
 "curricula":[{"source":"src-nc-england","code":"…"}]}
```

A link. It always says what kind it is, why it holds, who wrote or accepted it, and how far it is trusted. The reason is one sentence a pupil can follow, and the validator refuses a link without one:

```json
{"from":"ch-periodic-table","type":"same-idea","to":"tables","why":"A table with one row per element…","status":"draft","by":"seed"}
```

Ids never change once published: they are in URLs, in the API and in other people's tools.

## Kinds of link

| Link | Joins | Reads forward | Reads back |
|---|---|---|---|
| `needs` | idea → idea | builds on | opens the way to |
| `made-real-by` | idea → idea | is made real by | makes real |
| `part-of` | idea → idea | is part of | includes |
| `kind-of` | idea → idea | is a kind of | has a kind called |
| `uses` | idea → idea | uses | is used by |
| `confused-with` | idea ↔ idea | is often confused with | |
| `protects-against` | idea → idea | protects against | is guarded against by |
| `same-idea` | topic → idea or topic | is the same idea as | |
| `same-maths` | topic → idea or topic | uses the same maths as | |
| `works-like` | topic → idea or topic | works like | |
| `origin` | topic → idea | gave AI the idea for | grew out of |
| `built-from` | topic → idea | is built into | is built from |
| `ai-at-work` | topic → idea | has AI at work in | is AI at work in |
| `false-friend` | topic → idea or topic | only shares a name with | |

`mentions` links are worked out from the writing and never stored. `needs` must never loop; the validator refuses a change that makes it loop. A false friend is never used as a step in a route.

## How a link earns trust

| Status | Meaning | Required |
|---|---|---|
| `proposed` | Suggested, waiting in `proposals/`. Never published. | a reason |
| `draft` | Accepted by a reviewer and live, shown as a draft. | a reviewer in `reviewers.json` |
| `checked` | A named reviewer checked it against a source they cite, and the maintainer accepted the review in public. | `sources`, `checked_by` |
| `certified` | A teacher or subject expert whose credentials the maintainer has confirmed signed it off. | `sources`, `checked_by`, `certified_by` with role `teacher` or `expert` |

An idea's page earns trust the same way: an idea can carry `status`, `sources`, `checked_by` and `checked_at` (and `certified_by`, `certified_at`). With no status it is a draft.

**Expert review.** Every idea page, and every link an answer rests on, has a **Review this** button. It opens a GitHub issue form (`.github/ISSUE_TEMPLATE/review.yml`) already filled in. When the maintainer accepts a review, he records it in `reviews/` and runs `node tools/apply-review.mjs`, which marks the link or page checked and credits the reviewer in `reviewers.json` with the role `reviewer` and their credentials as they gave them. See `reviews/README.md`. The public explanation is at https://glassbox.page/checked.

Every link in the first edition was drafted with AI assistance and is marked `"by": "seed"`. None has been checked yet. The site, the API and every answer say so.

The November 2026 audit (`"by": "audit-2026-11"`, also AI-assisted and unchecked) connected ideas that led nowhere, removed prerequisites that only repeated another prerequisite on the same page, and added two current ideas: open-weight models and flow matching. It also wrote the reason on every idea-to-idea link (1,478 of them), which until then only school links had. Those reasons are drafts too. Two rules it followed are worth keeping:

- **A new prerequisite must be one you really need.** If a link would pull a niche idea into a main reading path (for example formal logic into *Run AI in production*), it becomes a typed link such as `uses` or `part-of` instead, which shows on the page but adds nothing to the path.
- **Some repeated prerequisites stay on purpose.** "Predicting the next word builds on Prediction" is implied by other links, but it is the step that explains the idea, and the answer engine uses it as a shortcut. Remove a repeated link only when the page already lists the idea it repeats.

## Working on it

```
npm install
npm run check                  validate the store, compile, validate the result, run the question bank
npm run discover -- syllabus.txt --subject bi --years 7-9 --source src-nc-england
npm run review -- list <name>
npm run review -- accept <name> 2,5 --by <your-id>
npm run mcp                    the MCP server, for an AI assistant
```

To check a link or page from an expert's review, see `reviews/README.md`. To check a link by hand, add the source to `nodes/sources.jsonl` if it is new, then change the link's line: `"status":"checked","sources":["src-…"],"checked_by":"<your-id>","checked_at":"2026-…"`. To certify, a teacher or expert adds `"certified_by"` and `"certified_at"` and sets `"status":"certified"`. The validator enforces the rules above.

Add a question to `questions/bank.jsonl` whenever you find one the graph answers badly. A change that breaks a right answer fails the build.

Content is CC BY-SA 4.0; code is MIT.
