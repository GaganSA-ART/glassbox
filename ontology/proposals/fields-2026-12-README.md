# Five new fields: plans for review (December 2026)

**Status, 10 December 2026:** all five fields have been built from these plans as drafts, in five pull requests, with five-depth pages and figures. The wider maths ideas went in under the existing maths backbone (`math`), and 22 existing medical ideas moved into the new Health field. The plan files below are kept as the record of what was proposed.

These five files plan the fields glassbox does not cover yet. They are proposals only: nothing here is in the store, and no pages, figures or search entries have been made. Every line was drafted with AI assistance and then fact-checked by a second, separate AI pass; none of it has been reviewed by a teacher or subject expert.

| File | Field | Ideas | Links | To existing ideas | School bridges | AI: strong · some · none |
|---|---|---|---|---|---|---|
| `fields-2026-12-maths.json` | Wider mathematics | 46 | 168 | 86 | 30 | 10 · 21 · 15 |
| `fields-2026-12-engineering.json` | Engineering | 47 | 143 | 88 | 19 | 9 · 19 · 19 |
| `fields-2026-12-health.json` | Medicine and health | 48 | 134 | 98 | 12 | 10 · 22 · 16 |
| `fields-2026-12-arts.json` | The arts | 48 | 148 | 70 | 30 | 8 · 29 · 11 |
| `fields-2026-12-history.json` | History | 50 | 196 | 109 | 24 | 3 · 16 · 31 |
| **Total** | | **239** | **789** | | | |

## What each file holds

- `sources`: the curriculum documents and course pages read to decide what a strong school course and a first degree cover (QAA benchmark statements, GMC outcomes, Engineering Council AHEP, AQA and DfE specifications, university module pages).
- `coverage` and `gaps`: what the field teaches, and what was left out on purpose.
- `alreadyInGlassbox`: existing ideas that already cover part of the field. These were not proposed again; the new ideas link to them instead.
- `nodes`: each idea with id, title, other names, kind, one plain sentence and the question a learner would ask. Each has `turn: null` and the field's new `base`.
- `edges`: typed links using only the types in `vocab/link-types.json`, each with a reason. Idea-to-idea links join new ideas to each other and to ideas already in glassbox; school-bridge links run from existing school topics (`hi-`, `ar-`, `mu-`, `pe-`, `bi-`, `ma-` and others) to the new ideas.
- `review`: for every idea, whether it is school or degree level, and an honest rating of how it meets AI: **strong** (AI is built from it, borrowed it, or is used on it in a named way), **some** (a real but looser tie, with the looseness stated), or **none**.
- `aiSummary`: the ideas that meet AI most strongly, every idea rated none, and two sentences on how the field meets AI.

## Where each field meets AI, honestly

- **Maths** meets AI most: symmetry and equivariance (`groups`, `group-actions`), curved spaces (`manifolds`), differential equations (`ode-basics`, `stochastic-calculus` behind diffusion models), `numerical-error` behind low-precision training, `fixed-point-iteration`, `eulers-formula` behind rotary position codes, and `proof-assistants`. Most number theory, counting and classical geometry is rated none.
- **Engineering**: `impulse-response` (the same operation as convolution layers), `signal-filters`, `state-estimation` (Kalman filters), `feedback-control` (reinforcement learning is learned control), `embedded-systems`, `grid-balance`, `finite-element-analysis`, `reliability-redundancy`, `safety-and-ethics-cases`. Statics, structures, fluids and manufacturing are rated none.
- **Health**: the evidence ideas are where medical AI is judged: `sensitivity-specificity`, `clinical-risk-scores`, `prognosis`, `hospital-data-shift`, `overdiagnosis`, plus `ecg-heart-signal`, `sepsis`, `differential-diagnosis`, `medical-devices` and `health-records`. Most physiology and health-systems ideas are rated none.
- **Arts**: `photo-truth`, `art-movements-style`, `authorship-originality`, `copyright-creators`, `literary-translation`, `narrative-structure`, `melody-motif`, `synthesis`. Authorship and copyright are written as open debates. Colour, typography, scales and much of the craft are rated none.
- **History** meets AI least, and the file says so: 31 of 50 ideas are rated none. The real ties are the history of AI itself (`dartmouth-1956`, `ai-winters`), `digital-history`, and source criticism (`provenance`, `corroboration`, `archive-silences`, `bias-perspective`), whose habits match the questions now asked of training data and model answers.

## Recommended order to build

1. **Wider mathematics first.** It sits right next to the 67 maths backbone ideas, has the most school bridges (30, all from existing `ma-` topics), and is joint top for strong AI ties. It also supplies what the next two fields need: differential equations, Euler's formula and complex numbers for control and signals; iteration and numerical error for simulation; rings and fields for error-correcting codes; exponential decay for how the body clears a drug.
2. **Engineering second.** It is the natural home of the signals and control ideas that AI borrowed (convolution, filtering, Kalman estimation, feedback), and it already rests on glassbox's physics, circuits and chip ideas. It is mostly degree level (33 of 47 ideas), so it pairs well with maths being in place. Once both exist, add the cross-links listed below.
3. **Medicine and health third.** About twenty existing ideas under `life` and `mind` (disease, immunity, trials, screening, imaging, medical ethics) already form a seed, so this file attaches to more existing ideas than any other (98 links). Its evidence ideas teach how to judge any prediction model, which helps every AI reader. It needs the most careful expert review before going live, because readers may act on health pages.
4. **The arts fourth.** The school `ar-` and `mu-` topics already exist with no field behind them (30 bridges planned). Its strongest ideas (style, authorship, copyright, translation, synthesis) are live questions for AI, but they are debates, and the pages will need care to present positions fairly.
5. **History last as a field, with one exception.** It has the weakest AI ties and the most contested material (empire, slavery, the Holocaust, the causes of wars), so it gains most from an expert historian's review before pages are written. The exception: `codebreaking-computers`, `dartmouth-1956` and `ai-winters` are the history of AI itself and could be built early, alongside maths.

## Links to add once two fields both exist

Each file links only to ideas already in glassbox or to its own new ideas, so that any one file can be accepted alone. These cross-field links are worth adding when both ends are live:

- `transfer-functions`, `frequency-response` use `eulers-formula` and `complex-analytic`; `pid-control` and `control-stability` use `ode-basics` and `phase-portraits`.
- `error-correcting-codes` needs `rings-fields` (Reed-Solomon codes compute in finite fields).
- `finite-element-analysis` uses `numerical-error`.
- `pharmacokinetics` uses `ode-basics` (first-order clearance gives exponential decay).
- `visual-pattern` uses `groups` (there are exactly 17 wallpaper symmetry groups).
- `zoonoses-one-health` and `trade-networks`: diseases travelled along trade routes.
- `art-and-power` and `fascism-dictatorship`: regimes that controlled and banned art.

## Before building any file

- **New bases.** The proposed bases `maths`, `eng`, `health`, `arts` and `hist` are not yet in `vocab/bases.json` or the `base` enum in `schema/idea.schema.json`; both need them, with colour and glyph. The name `maths` sits awkwardly beside the existing backbone `math`; the alternative is to put the wider maths ideas under `math` itself. That is a design choice for you.
- **Where existing medical ideas live.** The existing health ideas stay under `life` and `mind`. Moving them to the new `health` base would make the field look complete on the map, but changes existing pages.
- **Reviewer credit.** Edges carry `"by": "auto-2026-12"`. Add that id to `reviewers.json` (role seed, AI-assisted and unreviewed) when accepting.
- **The review notes** (`review`, `aiSummary`) are not part of an idea node and stay in the proposal; the idea schema does not allow them. Pages will also need `today` and `ahead` lines, which were not drafted.
- **Sources** were opened by the drafting pass; the fact-check pass could not reach most of them, so they are not double-checked. Two arts sources were updated to the current QAA editions (Music 2025, English 2023). The engineering file says plainly that the AHEP learning outcomes were not read in full.

## Checking

`node tools/discover/check-fields.mjs` checks every `fields-*.json` file: 30 to 50 ideas each; no id or title clash with an existing idea, school topic or another file; every link type real and not derived; every link end real; idea links join ideas and bridges start from real school topics; every new idea builds on something and links to an existing idea; no loops in "builds on" when added to the store's own; reasons present and free of em dashes and banned words; every idea rated, and the summary lists matching the ratings. All five files pass.
