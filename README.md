# glassbox

A free, open map of artificial intelligence, for someone starting from nothing.

694 ideas, from *information* to *AI agents* and the systems that run them, each a node in one graph and each written at five depths:

| Depth | Name | For |
|---|---|---|
| 1 | Picture it | Anyone. No jargon; a story you could tell a twelve-year-old. |
| 2 | Say it plainly | Any adult. An exact definition in everyday words. |
| 3 | How it works | Students. The mechanism, with a worked example. |
| 4 | Under the hood | Engineers. Maths, code and trade-offs. |
| 5 | The frontier | Researchers. Landmark papers and open questions. |

## The shape: an AI genome

```
 science strand    D Data ──────── P Pipelines       systems strand
 (maths backbone)  R Representation ─ M Serving & memory  (computing backbone)
                   O Objective ──── E Evaluation & operations
                   L Learning ───── C Compute
```

- **Eight bases.** Every AI system, from a fitted line to an agent, answers four science questions
  (Domingos's representation, evaluation and optimisation, plus data) and four systems questions
  (Sculley and colleagues: the model is a small box inside a large system).
- **Rungs.** "Made real by" links join each science idea to the engineering that makes it real:
  attention ⟷ KV cache, pretraining ⟷ GPU clusters, retrieval ⟷ vector databases, the agent loop ⟷ durable workflows.
- **Two backbones.** Maths beside the science, computing beside the systems, pulled in just in time.
- **Nine turns.** A spiral curriculum (Bruner) where each turn is a whole working system (Perkins's "junior version
  of the whole game"): a model on a laptop, a route planner that reasons, a fraud detector in production, a photo tagger on GPUs, a language model
  served at scale, an assistant on your documents, an agent, a system made safe for release, and a small circuit trained on a real quantum computer.
- **Gateways (◆).** Threshold concepts (Meyer and Land) that change how the rest looks.
- **Five depths** inside every idea, from concrete to abstract (concreteness fading) and from one fact to connected
  structure (the SOLO taxonomy).

The ontology lives in `ontology/` as plain text; everything else is generated from it. See `ontology/README.md`.

## The engine under the glass

```
 GLASS     the site: Atlas · Ask · Your DNA · idea pages        any AI assistant, through MCP
             │                                                    │
 SERVE     static API  api/v1/graph.json, graph.jsonld (SKOS), nodes/<id>.json
           MCP server  mcp/server.mjs (local) · worker/ (hosted: /mcp, /api/ask)
             │
 ENGINE    js/engine.js: one library for browser and server. find · ask · connect · climb ·
           before · after. Every answer is built only from stored titles, definitions and
           link reasons, and lists the links it rests on with their trust status.
             │
 COMPILE   tools/ontology/compile.mjs → data/core.js, world.js, school.js, meta.js, api/v1/
             ▲  only what passes:
 CHECK     tools/ontology/validate.mjs (schemas, every reference, no loops in prerequisites,
           link types join the right kinds of thing, trust rules) · tools/ontology/eval.mjs
           (a bank of real questions must get the right answers) · CI on every change
             ▲
 STORE     ontology/: ideas, school topics, typed links, sources, questions. In git.
             ▲
 GROW      tools/discover (a syllabus in, proposals out) · tools/learn (anonymous, opt-in
           signals show where readers get stuck) · tools/discover/review.mjs (a person decides)
```

The rest of the site:

```
content/*.md      the writing, one block per idea, five depths each → tools/build-content.py → data/w*.js
data/trails.js    trails: one thread followed across turns in the order it was discovered
data/reading.js   chapter pointers into the reference shelf
js/graph.js       depth levels, the journey order, goal paths, the adaptive "find my place" check
js/app.js         the experience: start page, Ask, journey, turns, trails, idea pages, map, Your DNA, the open graph
js/atlas.js       the Atlas: school subjects by year around the helix; traces an answer's route
js/map3d.js       the 3D map (three.js)
js/toys.js        hands-on pieces
js/md.js          renderer for the writing format (KaTeX for maths)
```

**Commands.** `npm install`, then `npm run check` (validate, compile, validate the compiled graph, run the question bank), `npm run test:mcp`, `npm run build:site` (copies the site into `dist/`).

**Deploying.** `npm run build:site` writes `dist/`: the static site plus `dist/_worker.js`, the engine bundled for Cloudflare Pages' advanced mode. Upload `dist/` (or its zip) to the Pages project by drag and drop, and the same deployment serves the site, `/api/v1/*`, `/api/ask`, `/api/signal` and the hosted MCP server at `/mcp`. `dist/_routes.json` limits the worker to those four routes, so every page and static file is served straight from Cloudflare's edge without counting against the worker's request allowance. The repository has `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets, so the `deploy` job in `.github/workflows/glassbox.yml` publishes every change to `main` to glassbox.page after the checks pass. Drag and drop is no longer needed. Learning signals are stored only if a D1 database is bound to the project as `DB` (schema in `worker/schema.sql`); without it they are accepted and dropped. Signals are best effort: if the database refuses a write, the reader still gets the same quiet reply.

**Accounts.** Readers can sign in with Google or Apple to keep their progress on every device (`worker/src/accounts.mjs`). Progress always lives on the device first; signing in adds a copy that is merged across devices, so nothing done offline or on another device is lost. Only the provider's id for the person, a first name and the progress record are stored: no email address is requested or kept, the session token is stored only as a hash, and "Delete my account" removes everything. Learners whose school blocks Google and Apple can use a **save code** instead: a private 16-character code (80 random bits, no look-alike characters) made in one tap and typed on any other device. Only a hash of it is stored, so it cannot be recovered; losing it leaves progress on the device but stops it moving. Save codes need no setup. Google and Apple each switch on when their settings exist in the Pages project:
- Google: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` (an OAuth web client with redirect URI `https://glassbox.page/auth/google/callback`).
- Apple: `APPLE_CLIENT_ID` (a Services ID), `APPLE_TEAM_ID`, `APPLE_KEY_ID`, `APPLE_PRIVATE_KEY` (the .p8 key), with return URL `https://glassbox.page/auth/apple/callback`.
`npm run test:accounts` runs the whole sign-in, sync and delete flow against a real SQLite database. Model rewording for young readers is off unless an `ANTHROPIC_API_KEY` secret is set, and even then a rewording is only shown if it names nothing the graph did not and adds no numbers. `worker/wrangler.toml` deploys the same engine as a standalone Worker instead, if you prefer.

**Using it from an AI assistant.** Hosted: add `https://glassbox.page/mcp` as a remote MCP server. Local: `{"mcpServers": {"glassbox": {"command": "node", "args": ["/path/to/glassbox/mcp/server.mjs"]}}}`. Tools: `ask`, `find`, `get`, `connect`, `school_topics`.

**The journey order.** Ideas are read in stage order, but maths is never taught as a block. Each maths idea is pulled in at the moment the first idea that needs it arrives (a depth-first post-order over prerequisites, rooted at the non-maths ideas).

**Links.** Prerequisites ("builds on") form a directed acyclic graph; the build fails on a cycle. Other typed links: part of, a kind of, uses, often confused with, protects against. Every `[[id]]` in the writing also becomes a "mentions" link, so the map grows as the writing does.

**Your DNA.** The learner's own genome. An idea's clarity is the share of everything beneath it (all its prerequisites, transitively) that the learner understands. Understood ideas glow, ideas whose prerequisites are all understood pulse as within reach, and the rest brighten with clarity. Marking an idea understood shows its ripple: what came within reach, what grew clearer, and which frame of thought (base) it strengthens. A replay scrubs through the journey to show the helix lighting up.

**The Atlas and the world layer.** `data/world.js` maps what pupils learn at school to the genome. Version one follows the pathway at The British International School Abu Dhabi: the English National Curriculum (Years 1 to 9), Cambridge and Edexcel IGCSEs (Years 10 and 11) and the IB Diploma (Years 12 and 13). Fifteen subjects, grouped by the OECD fields of research, hold 169 topics, each with the years it is taught. Every topic has at least one bridge into the genome, and every bridge is one of seven honest kinds: same idea, same maths, works like, where it came from, built from, AI at work here, and false friend (same word, different meaning). Cross-subject links join topics directly (displacement in physics is a vector in maths). The Atlas draws each subject as a lane from Year 1 to Year 13 around the helix; touching a topic, a subject or a point on the helix lights its bridges, and the lens below explains them. Setting your school year lights what school has already given you. The world layer lives in `ontology/nodes/topics.jsonl` and `ontology/edges/school.jsonl`.

**Ask.** One box, on the home page and the Atlas: "Where does the periodic table fit?", "How is displacement connected to gradient descent?", "Is attention in psychology the same as attention in AI?", "What do I need before backprop?". The engine works out what is being asked and about what, answers only from the graph, lights the route on the Atlas, and says how far to trust each link. When the graph has no answer it says so. Two things with the same name are told apart (attention in Psychology, attention in AI), and the climb to AI people know (ChatGPT, YouTube recommendations, face unlock, agents) goes onto each landmark's spine by the shortest route, then up it.

**The open graph.** `#open` on the site shows how many links are drafts, checked or certified, how a link earns trust, and how to use the API and the MCP server. Readers can switch on anonymous learning signals there: which idea, and whether it was understood, got stuck on or asked about. Nothing else.

**The engineer's toolkit.** The systems strand was checked against SWEBOK v4's knowledge areas, DORA's delivery metrics and descriptions of the forward deployed engineer role. It now includes code hosting and merge requests (GitHub, GitLab), branching, code review, integration tests, linters and type checks, builds, releases, feature flags, schema migrations, event streams, system design and design documents, requirements and estimation, on-call and postmortems, delivery metrics, common web attacks and threat modelling, replication and consensus, coding with AI, customer discovery, scoping a pilot, prototypes, integration with existing systems, interfaces for AI products, adoption, CPUs, GPU sharing and chip design.

**Find my place.** Knowledge Space Theory: knowing an idea implies knowing what it rests on. Answers are scored with slip and guess rates, evidence spreads up and down the graph, and each next question is the one expected to remove the most uncertainty. In simulation it places learners within about one idea in 7–10 questions.

## Writing a new idea

1. Find the idea in `ontology/nodes/ideas.jsonl` (or add it, with its links in `ontology/edges/genome.jsonl`, and run `npm run check`).
2. Add a block to a file in `content/`:

   ```
   @@ idea-id
   say: The idea in one sentence.
   mixup: What people most often confuse it with.
   real: A documented case where this idea really mattered (the reality check).
   toy: descent              (optional, a key from js/toys.js)

   ## 1
   Picture it...

   ?? A check question
   - wrong
   - *right
   >> Why.

   ## 2 … ## 5
   ```
3. Run `python3 tools/build-content.py`. It checks every depth exists and every check has one right answer; the site checks every `[[reference]]` points at a real idea.

## Status

**The engine.** The ontology moved out of JavaScript into `ontology/`, with schemas, a validator, a compiler and a question bank; the compiled site data is identical to before. 692 ideas, 169 school topics, 1,737 typed links, all drafts until a teacher checks them.

Fifteen ideas along the climb from a single neuron to ChatGPT are now written at all five depths, with two new toys (one neuron deciding, and predicting the next word): the artificial neuron, deep networks, backpropagation, the training loop, embeddings, tokens, next-token prediction, language models, attention, the transformer, pretraining, fine-tuning, instruction tuning, learning from human preferences and hallucination. Each reality check was checked against its source.

**The November 2026 audit** added 126 prerequisite links that connect dead ends and the new ideas, 22 typed links, removed 109 prerequisites that repeated one already on the same page, and added open-weight models and flow matching. Ideas with nothing built on them fell from 297 to 190; the rest are mostly endpoints such as applications and frontier methods. Eight new questions in the bank guard the new links. Every idea-to-idea link now carries a one-sentence reason (1,478 in all), shown on idea pages, in previews, in the Dive and in answers; the validator refuses a link without one.

Turn 1 is complete: all 50 ideas are written at five depths, each with a check question per depth and a reality check. All 692 ideas are placed, linked and paired, and are being written turn by turn. The first trail, *From memory to attention*, follows one thread in 15 stops from the memory hierarchy to agent memory.

Reality checks are documented cases. Each states facts that can be checked against its named source; landmark papers are paraphrased, never quoted.

Writing: CC BY-SA 4.0. Code: MIT. three.js and KaTeX are MIT-licensed.

## The reference shelf

`data/reading.js` points every idea at the chapters that treat it in six standard books (chapter numbers only):
Deisenroth, Faisal and Ong, *Mathematics for Machine Learning* (free at mml-book.com); Prince, *Understanding Deep Learning*
(free at udlbook.github.io); Burkov, *The Hundred-Page Machine Learning Book*; Russell and Norvig, *Artificial Intelligence:
A Modern Approach*; Géron, *Hands-On Machine Learning*; Bruce and Bruce, *Practical Statistics for Data Scientists*.
Every section heading in them (571 sections) was matched to an idea in the genome, and gaps were filled until 99% matched; together they cover most of the science strand of
turns 1–3 and very little of the systems strand or of turns 5–7, which is where glassbox has to stand on its own.
