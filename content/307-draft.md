@@ event-streaming
say: An event stream is an ordered, replayable log of things that happened, such as every card payment, which many readers can consume at their own pace.
mixup: An event stream is not the same as a message queue. A queue hands each message to one worker and usually forgets it once handled; a stream keeps the log, so many different readers can read it, and any of them can go back and read it again.
real: Apache Kafka was created at LinkedIn around 2010 by Jay Kreps, Neha Narkhede and Jun Rao to move huge volumes of activity data, such as page views and searches, between systems, and was released as open source in 2011. It was built around a simple idea: an append-only log that is kept for a set time and read by many consumers. Kreps's 2013 essay "The Log" explains the thinking. Today Kafka and similar systems carry payments, clicks and sensor readings for banks, shops and factories.

## 1
Think of a river of numbered notes. Every time something happens at a shop, such as a sale, a refund or a stock delivery, someone writes it on a note, numbers it, and drops it into the river in order. The river never loses a note; it keeps them for days.

Many people stand along the bank. One person reads the notes to update the stock room. Another reads them to spot cheating. A third arrived late and wants to start from yesterday morning, so they walk back up the river and read forward again. Each person has their own place marker, and none of them slows the others down.

That river is an **event stream**: an ordered record of events that many readers can follow, each at their own speed, and replay when they need to.

?? What lets a late reader go back and read yesterday's events again?
- Events are sent by email.
- *The stream keeps the events in order for a period, so a reader can move its place marker backwards.
- Readers memorise everything.
- The notes are written twice.
>> A stream is a retained log, not a one-time delivery.

## 2
An **event** is a fact about something that happened: "card 4417 paid 25 dirhams at 14:02:07". An **event stream** (or log) is an ordered, append-only sequence of events. New events are added at the end; old ones are not changed.

**Key ideas.**

- **Producers** write events. **Consumers** read them.
- **Topics** are named streams, such as `payments` or `logins`.
- **Partitions** split a topic into parallel lanes so many machines can share the work. Order is kept within a partition, for example all events for one card go to the same partition.
- **Offsets** are position numbers. Each consumer remembers its own offset, which is its place in the log.
- **Retention**: events are kept for a set time (days, weeks) or forever, whether or not they have been read ([[retention]]).

**Stream versus queue.** A [[queues|queue]] distributes tasks: each message goes to one worker and is then gone. A stream records history: every consumer group sees every event, and can replay it.

**Why it matters.** One source of truth feeds many uses at once: fraud checks in seconds, a daily report, an AI model's training data, a search index that must stay fresh ([[sync-changes]]). If a consumer has a bug, you fix it and replay.

**What it is not.** It is not a database for lookups, though it can feed one, and it is not a promise of instant delivery everywhere.

**How to think about it.** A stream turns "the current state" into "the story of how we got here". The state at any time can be rebuilt from the story. This is why streams suit [[databases|data]] work that needs both live reaction and history. For AI, streams carry the live context that assistants and agents need, while the same log supplies training and evaluation data later.

?? What does a consumer's offset tell the system?
- The size of the event.
- *Which position in the log that consumer has read up to.
- The price of the event.
- How many producers exist.
>> Each consumer tracks its own place, so each can read at its own pace.

## 3
**A tiny stream, by hand.** Topic `payments`, one partition, five events:

| Offset | Event |
|---|---|
| 0 | card A pays 20 |
| 1 | card B pays 500 |
| 2 | card A pays 35 |
| 3 | card A pays 900 |
| 4 | card B pays 15 |

Two consumers read it independently.

- **Fraud checker**: reads offsets 0 to 4 as they arrive. At offset 3, card A suddenly pays 900 after small amounts, so it raises an alert. Its offset is now 4 (next to read).
- **Daily total**: reads once an hour. At 14:00 it has read offsets 0 to 2 and stored the total 555. Later it continues from offset 3.

Neither disturbs the other. Now a bug is found in the fraud checker. The team fixes it, moves its offset back to 0, and replays: the same five events are processed again with the new code. In a queue, the messages would be gone.

**Rebuilding state from the log.** Balance of card A after offset 3: $20 + 35 + 900 = 955$ spent. A table of "current spend per card" is just the stream added up, which means it can always be rebuilt if lost.

**Why partition by card?** If events for card A went to different partitions, their order could be mixed up, and the fraud checker might see the 900 before the 35. Choosing a **key** (the card number) sends all of one card's events to one partition, so order within a card is preserved.

?? Why are all events for one card sent to the same partition?
- To save disk.
- *Order is only guaranteed within a partition, and a card's events must stay in order.
- Because cards are secret.
- It makes events smaller.
>> Keying by card keeps one card's events in the order they happened.

## 4
```python
# Producer and consumer with the confluent-kafka library
from confluent_kafka import Producer, Consumer
p = Producer({"bootstrap.servers": "broker:9092", "acks": "all", "enable.idempotence": True})
p.produce("payments", key="card-A", value=b'{"amt": 900}')
p.flush()

c = Consumer({"bootstrap.servers": "broker:9092", "group.id": "fraud",
              "auto.offset.reset": "earliest", "enable.auto.commit": False})
c.subscribe(["payments"])
while True:
    msg = c.poll(1.0)
    if msg is None or msg.error():
        continue
    handle(msg.value())          # must tolerate seeing the same event twice
    c.commit(msg)                # record progress only after the work is done
```

**Typical settings.**

| Setting | Meaning |
|---|---|
| Partitions | Upper limit on parallel consumers in one group; hard to reduce later |
| Replication factor 3 | Each partition on three brokers, so one machine can fail |
| `acks=all` | A write counts only when all in-sync replicas have it |
| Retention | Days to weeks, or compacted to keep the latest event per key |
| Consumer group | Consumers that share the work of a topic |

**Delivery guarantees.** *At most once* may lose events, *at least once* may repeat them, and *exactly once* (available within some systems, using transactions) needs careful design. Most real systems use at-least-once and make consumers **idempotent**: processing the same event twice has the same effect as once, for instance by recording event ids already seen.

**Other tools.** Redpanda, Apache Pulsar, AWS Kinesis, Google Pub/Sub, Azure Event Hubs. For processing: Flink, Kafka Streams, Spark Structured Streaming.

**Failure modes.**

- **Consumer lag**: a consumer falls behind; watch lag as a key metric ([[monitoring]]).
- **Hot partitions**: one key gets most traffic.
- **Poison messages**: one bad event crashes a consumer forever; use a dead-letter topic.
- **Schema changes** break readers; use a schema registry and compatible changes ([[schema-migrations]], [[data-contracts]]).
- **Late and out-of-order events**: decide on event time versus arrival time and allow for lateness ([[events-time]]).
- **Personal data in logs**: retention conflicts with deletion rights ([[personal-data]]).

**Feeding models.** A stream is the usual path from live events to an online [[feature-store]], so a fraud model sees "spend in the last hour" in milliseconds.

?? Why must a consumer be idempotent under at-least-once delivery?
- Because events are always lost.
- *The same event may arrive twice, and handling it twice must not cause a double effect.
- To make it faster.
- Because idempotent means encrypted.
>> Repeats are possible, so processing must be safe to repeat.

## 5
**The log as foundation.** Kreps (2013) argued that a log of changes is the underlying structure beneath databases, replication and data pipelines, and that organisations can build their systems around it. This idea, sometimes called event sourcing or the "kappa" approach, treats the stream as the source of truth and everything else as a view. Kleppmann's book *Designing Data-Intensive Applications* (2017) is the standard account of the trade-offs.

**Streams and AI.** Large language model applications need fresh context: what a customer just did, what changed in a document, which price moved. Streams carry that to assistants and agents, update retrieval indexes as data changes ([[sync-changes]]) and keep embeddings current. Agents themselves can be triggered by events, a style sometimes called event-driven agents, where a payment, an email or an alert starts a task ([[agent-loop]], [[long-running]]).

**Real-time learning.** Online learning systems update models from streams as events arrive ([[online-learning]]), as in recommendation and fraud systems. Risks include feedback loops and learning from poisoned or manipulated events ([[feedback-loops]], [[poisoning]]).

**Cost and simplicity.** Running a streaming platform is operationally demanding, and many teams find a database with change notifications is enough. Cloud services and "diskless" designs that store the log in object storage aim to cut cost and effort, while keeping the same programming model.

**Exactly-once and time.** Correct handling of late data and the exactly-once guarantee across several systems remain delicate, and research on dataflow models, such as Akidau and colleagues (2015) on Google's dataflow model, set out the reasoning that many modern stream processors follow.

Open: how to give agents a safe, replayable memory of what happened, how to keep derived stores correct when logs are rewritten for privacy deletion, and how to stream enormous multimodal data cheaply.

?? What does Kreps's "The Log" argue?
- That logs should be deleted daily.
- *That an ordered log of changes is a basic structure behind databases and data pipelines, and systems can be built around it.
- That queues are always better.
- That streaming is only for video.
>> Treating the log as the source of truth lets many views be built and rebuilt from it.

@@ system-design
say: System design is the practice of turning a fuzzy need into components, data flows, rough numbers and trade-offs, written down before anyone builds.
mixup: System design is not drawing boxes and picking fashionable tools. It is deciding what must be true (how many users, how fast, how reliable), estimating the load, and choosing the simplest design that meets those numbers, while knowing what it gives up.
real: Twitter's home timeline is a well-known design puzzle. Raffi Krikorian described the approach in a 2012 talk, "Timelines at Scale". Rather than assemble each person's timeline by searching for all the people they follow whenever they open the app, Twitter did most of the work when a tweet was posted: it copied the tweet into the timelines of the author's followers. For accounts with huge numbers of followers, Twitter was moving to a different approach, merging their tweets in when a timeline is read, because copying one tweet millions of times is slow and costly.

## 1
Before building a house, an architect does not start laying bricks. First she asks questions: how many people will live here, how long should it last, what can you spend? Then she sketches rooms and where the pipes and wires go, estimates the materials, and notices that one design needs a huge beam that costs too much, so she changes it.

**System design** is that sketching stage for software. The builders ask what the product must do and for how many people, then work out the parts (screens, servers, databases, models), how information flows between them, and where it might fail or get expensive.

It happens on paper, when changes are cheap, and not in code, when they are costly.

?? Why design on paper before building?
- Paper is free.
- *Mistakes found on a sketch cost minutes to fix; found after building they can cost months.
- Builders dislike coding.
- Designs never change.
>> Changing a plan is cheap; changing a built system is not.

## 2
**System design** turns a vague need ("let customers check a payment for fraud") into a plan:

1. **Clarify requirements**: what it must do, and how well ([[requirements]]). Who uses it, how many, how fast, how reliable?
2. **Estimate load**: requests per second, data size, cost ([[back-of-envelope]]).
3. **Sketch the parts**: clients, an API, services, [[databases]], [[queues]], caches, a [[model-api|model behind an API]].
4. **Trace the flows**: what happens, step by step, for the main actions, and where data is stored.
5. **Find bottlenecks and failure points**: what breaks first, and what happens then?
6. **Record the trade-offs**: what you chose, what you rejected, and why ([[design-docs]]).

**Core trade-offs.** Speed against cost, consistency against availability, simplicity against flexibility, build against buy.

**Familiar building blocks.** Load balancers ([[load-balancing]]), caches ([[caching]]), databases and read copies ([[replication]]), queues and streams ([[queues]], [[event-streaming]]), object storage, and, for AI, model servers, vector stores and feature stores ([[model-servers]], [[vector-db]]).

**What it is not.** It is not a one-off drawing, or the choice of a trendy tool. A design is a set of reasons.

**How to think about it.** Start from numbers and shape the design to them. A system for 10 requests a second and one for 100,000 look nothing alike. And start simple: the best design is the plainest one that meets the requirement, because every part you add can fail. For AI products the main parts are known (data, a model, a serving layer, monitoring) but their sizes decide the design: whether to call a hosted model or run your own, whether to cache answers ([[semantic-cache]]), whether to batch work offline ([[batch-online]]).

?? Which question should come first in system design?
- Which database brand is best?
- *What must the system do, for how many people, and how well?
- What colour should the dashboard be?
- Which cloud logo is nicer?
>> Every other choice depends on the requirements and the expected load.

## 3
**A design by hand: card-payment fraud scoring.**

**Requirements.** 50 million payments a day; each must be scored within 100 ms; 99.9% available; scores kept 90 days.

**Load.** Per second on average: $50{,}000{,}000 / 86{,}400 \approx 580$. Peaks are often 5 times average: about 2,900 per second.

**Model capacity.** Suppose one model server handles 200 scores per second at the 100 ms target. For 2,900: $2{,}900 / 200 = 14.5$, so 15 servers, plus spare for failures: say 20.

**Storage.** Each score record is 1 KB. Per day: $50{,}000{,}000 \times 1\text{ KB} = 50$ GB. For 90 days: $50 \times 90 = 4{,}500$ GB, about 4.5 TB. That fits comfortably in a database or in object storage.

**Flow.** Payment arrives at the API; the API fetches features (customer's recent spend) from a fast store; calls the model; returns approve or review within 100 ms; writes the result to a log stream for storage and later analysis.

**Bottleneck.** The feature lookup must fit inside 100 ms along with the model: if the lookup takes 30 ms and the model 40 ms, 30 ms remain for the network.

**Failure.** If the model is down, fall back to simple rules ([[fallbacks]]) rather than blocking payments.

| Choice | Option A | Option B | Our pick |
|---|---|---|---|
| Scoring | Synchronous call | Queue and score later | A: payment waits for the answer |
| Storage | Relational | Object storage plus table | Both: recent in database, older in object storage |

?? With peak load of about 2,900 requests a second and 200 per server, roughly how many servers are needed before adding spares?
- 3
- *15
- 150
- 2,900
>> 2,900 divided by 200 is 14.5, so at least 15.

## 4
**A reusable checklist.**

| Area | Questions |
|---|---|
| Requirements | Functional needs; latency, throughput, availability targets ([[slos]]); budget; data rules ([[residency]]) |
| Data | What is stored, how big, how long, how read and written, who may see it |
| API | Calls, formats, versioning ([[apis]], [[rest-grpc]]) |
| Scale | Peak load, growth in a year, hot spots |
| Reliability | What if a part fails, a region fails, a dependency is slow ([[disaster-recovery]], [[fallbacks]]) |
| Consistency | What must be exactly right, and what can be a little stale ([[consistency]]) |
| Security | Who can do what; where secrets live; abuse ([[web-security]]) |
| Operations | Deploys, monitoring, alerting, on-call ([[monitoring]], [[on-call]]) |
| Cost | Per request, per month, and how it grows ([[unit-economics]]) |
| Evolution | How you will change it later ([[schema-migrations]]) |

```python
# Back-of-envelope as code: change the assumptions, see the design change
daily, peak_factor, per_server = 50_000_000, 5, 200
avg_rps = daily / 86_400
peak_rps = avg_rps * peak_factor
servers = -(-peak_rps // per_server)          # ceiling
print(round(avg_rps), round(peak_rps), servers)   # ~579, ~2894, 15
```

**For AI systems add.**

- **Model choice and serving**: hosted API or own servers; batching; GPU sizing ([[gpu-sizing]], [[serving-engines]]).
- **Latency budget**: time for retrieval, model and post-processing ([[latency]]).
- **Quality loop**: evaluation sets, monitoring and feedback ([[evals]], [[online-evals]]).
- **Context and data flow**: what the model sees, and what it must never see ([[context-engineering]], [[prompt-injection]]).
- **Cost control**: caches, smaller models for easy cases ([[model-routing]]).

**Failure modes.** Designing for a million users on day one; ignoring the cost of the data path; one shared database that every service writes to; no plan for overload ([[rate-limits]]); hidden single points of failure; designs that no one can operate.

**Interviews and reviews.** In design interviews and design reviews the same moves appear: clarify, estimate, draw, go deep on the riskiest part, and name trade-offs aloud.

?? Why does the code example use the ceiling function when computing servers?
- To make the number look nicer.
- *You cannot run a fraction of a server, so you round up to cover the load.
- Because Python requires it.
- To reduce cost.
>> 14.5 servers needed means 15 must be provisioned.

## 5
**How the field teaches design.** Kleppmann's *Designing Data-Intensive Applications* (2017) is the standard text on the trade-offs behind databases, streams and consistency. Google's site reliability engineering book (Beyer and colleagues, 2016) covers designing for operation. Case studies from large companies, such as the Twitter timeline design (Krikorian, 2012), show how real numbers lead to hybrid designs.

**What is new for AI.** Systems now contain a component whose behaviour is probabilistic, costly and slow compared with ordinary code. Designs must handle outputs that may be wrong, calls that may take seconds and cost real money, and inputs that may carry instructions ([[hallucination-checks]], [[guardrails]]). Patterns have emerged: retrieval before generation ([[rag]]), routing between models, caching, human review for risky actions, and evaluation built in from the start.

**Agents as a design problem.** An agent decides its own steps, so the flow is not fixed in advance. Designers must bound it: the tools it may call, the budget of steps and money, what it can change, how it is observed and stopped ([[agent-runtime]], [[agent-scale]], [[autonomy]]). Anthropic's essay "Building effective agents" (2024) advises starting with the simplest workable pattern, such as a fixed workflow, and adding autonomy only when needed ([[workflows]]). This is a new branch of system design with few settled rules.

**AI helps design too.** Models can draft designs, check them against checklists, and estimate load, with engineers deciding ([[design-docs]]). The risk is a design that reads well but rests on invented numbers.

Open: how to design for components whose quality cannot be fully specified, how to estimate cost and latency when behaviour varies, and how to design agent systems that remain understandable and safe as they grow.

?? What advice does Anthropic's "Building effective agents" (2024) give?
- Always give agents full autonomy.
- *Start with the simplest workable pattern and add autonomy only when it is needed.
- Avoid using tools.
- Never use workflows.
>> Simple, bounded designs are easier to understand, test and trust.

@@ design-docs
say: A design document is a short written proposal that sets out the problem, the options, the choice and the reasons, and is reviewed by peers before code is written.
mixup: A design doc is not a specification of every detail, and it is not paperwork to satisfy a process. It is a tool for thinking and for getting other people's judgement while changing course is still cheap, so a good one is short and mostly about trade-offs.
real: Python's PEPs (Python Enhancement Proposals) are an open example. PEP 1, written in 2000, set out how anyone can propose a change to the language: write a document describing the idea, the motivation and the alternatives, discuss it in public, and have it accepted or rejected with reasons recorded. Major language changes since then, such as the introduction of type hints, went through PEPs, and the archive is a readable record of why Python is the way it is.

## 1
If you want to rearrange the furniture in your home, you could just start dragging the sofa about. But if you are moving the whole kitchen, you sit down first: draw a plan, write what you want, list two or three ways to do it, and show it to your family. Someone says, "the fridge will block the door." You fix the plan in a minute, not after the fridge is in place.

A **design document** is that plan for a software project. It is a few pages that say: here is the problem, here are the options, here is what we picked and why. Teammates read it and send comments before anything is built.

?? What is the main benefit of showing a plan to others first?
- It makes the plan longer.
- *People can spot problems while changing the plan is still cheap.
- It removes the need to build.
- It guarantees success.
>> Early feedback is the cheapest feedback.

## 2
A **design document** (design doc, RFC, proposal) is a short written argument for how to build something. It usually contains:

- **Context and goals**: the problem and why it matters; what success looks like.
- **Non-goals**: what this work will not do, which stops scope creep.
- **The proposal**: the design in enough detail to judge ([[system-design]]).
- **Alternatives considered**: other ways and why they lost.
- **Trade-offs and risks**: what this design costs, what could go wrong, how you would tell.
- **Plan**: milestones, rollout, testing, who does what ([[estimation]]).
- **Open questions**.

**Why write.** Writing forces clear thought: a vague idea feels fine in your head and falls apart on the page. A document lets many people review at their own time, including people in other time zones. It leaves a record for those who join later and ask "why is it like this?".

**What it is not.** It is not a contract, and not a full specification. It does not need to be long. Many teams aim for two to six pages.

**How to think about it.** The point is the *decision*, with its reasons, so it can be reviewed and later revisited. A good design doc starts from the [[requirements]], uses the tools of [[system-design]] (estimates, flows, trade-offs), and is reviewed by peers, much as code is reviewed on a merge request ([[code-review]]). For AI projects a design doc also states what "good enough" means for model behaviour and how it will be measured ([[evals]]), what data is used and why it is allowed, and what happens when the model is wrong.

?? Which section stops a project from growing without limit?
- Context.
- *Non-goals.
- Alternatives.
- Open questions.
>> Naming what you will not do keeps the scope honest.

## 3
**A one-page design doc, by example.**

**Title**: Add an explanation to each fraud alert.

**Context.** Analysts spend about 4 minutes on each flagged payment, partly working out why it was flagged. About 1,200 payments are flagged each day. That is $1{,}200 \times 4 = 4{,}800$ minutes, or 80 hours, a day.

**Goal.** Cut review time per alert by a quarter, to 3 minutes, which saves $1{,}200 \times 1 = 1{,}200$ minutes, or 20 hours a day. **Non-goal**: changing the fraud model itself.

**Options.**

| Option | Pros | Cons |
|---|---|---|
| A: Show the top 3 model features that raised the score | Cheap, fast, faithful to the model | Technical wording |
| B: Ask a language model to write a plain-English summary | Readable | Adds cost and delay; could misstate the reason |
| C: Option A plus a template that turns features into a sentence | Readable and faithful | A little more work |

**Decision.** Option C. It stays faithful to the model ([[explain-predictions]]) and adds no model call. Revisit B if analysts still struggle.

**Risks.** Explanations might mislead if features are correlated. Mitigation: measure analyst agreement on a sample.

**Success measure.** Median review time under 3 minutes after four weeks, with no fall in correct decisions.

Arithmetic check: 80 hours a day before. After, $1{,}200 \times 3 = 3{,}600$ minutes $= 60$ hours. The difference is 20 hours a day, matching the goal.

?? In the example, how many analyst hours a day does the goal of 3 minutes per alert save?
- 4 hours
- 10 hours
- *20 hours
- 80 hours
>> 1,200 alerts times 1 saved minute is 1,200 minutes, which is 20 hours.

## 4
**Template and habits.**

```text
Title, author, reviewers, status (draft / in review / approved), date
1. Context and problem
2. Goals and non-goals
3. Proposal (with a diagram)
4. Alternatives considered
5. Trade-offs, risks, security and privacy
6. Rollout, testing and monitoring plan
7. Cost and effort estimate
8. Open questions
```

**Practices that work.**

- **Write for the reader**: lead with the problem and the decision; put detail below.
- **One diagram** of components and data flow is worth a page of text ([[system-design]]).
- **Real numbers**: load, latency, cost, storage ([[back-of-envelope]]).
- **Be honest about alternatives**; if all options but yours are weak, you may not have explored enough.
- **Name reviewers**, set a deadline for comments, and decide who has the final say.
- **Comment in the document**, then record decisions in the document itself.
- **Update or archive** when plans change. Mark status clearly; a stale doc misleads.
- **Keep them findable**: a shared folder or the code repository, searchable ([[code-hosting]]).

**Variants.** Architecture decision records (ADRs): very short notes, one per decision, kept in the repository next to the code, recording context, decision and consequences. RFCs, used by projects such as Rust, make the proposal public. Amazon-style narrative memos replace slides with a few pages of prose read in silence at the start of a meeting.

**For AI work add.**

- **Data**: sources, rights, quality, privacy ([[data-governance]]).
- **Evaluation**: test sets and the bar for launch ([[golden-sets]], [[evals]]).
- **Failure behaviour**: what happens when the model is wrong or unavailable ([[fallbacks]], [[guardrails]]).
- **Cost and latency per request** ([[unit-economics]]).
- **Human oversight and risk** ([[human-in-loop]], [[model-risk]]).

**Failure modes.** A doc written after the decision, to justify it; a doc so long nobody reads it; review that is only a rubber stamp; arguments over wording, not substance; a design that is never revisited when facts change; and docs that describe a system that no longer exists.

?? What is an architecture decision record (ADR)?
- A long contract with customers.
- *A very short note in the repository recording one decision, its context and its consequences.
- A diagram of servers.
- A list of bugs.
>> ADRs keep the reasons for decisions next to the code that follows from them.

## 5
**Evidence and practice.** Descriptions of design docs at Google (Ubl, 2020) and of Python's PEPs and Rust's RFCs show how large engineering communities settle contested decisions in writing. Brooks (1975, *The Mythical Man-Month*) argued that conceptual integrity, one coherent idea, is the most important quality of a system, and writing a design down is a main way of keeping it.

**AI drafting.** Models now draft design documents, summarise comment threads, and check a draft against a list of questions. This helps with the blank page and with consistency, and it is changing who writes: product managers can produce plausible technical drafts. The danger is a document that is fluent but untested, with estimates and claims that were never checked. Engineers decide, and reviewers should look for numbers that have no source ([[hallucination]], [[ai-coding]]).

**Designs that agents read.** Agents work better with written context: a design doc, a constraints file or a project guide gives a coding agent the reasoning that is otherwise in people's heads ([[context-engineering]], [[coding-agents]]). Some teams now write a short specification first, and have an agent build from it, which makes the spec the main artefact and moves review upstream. Whether this works at scale, and how to keep the spec and the code in step, is under active experiment.

**Designing for model behaviour.** Writing down intended behaviour for a model, as in published model specifications and constitutions, is a form of design document for a system that is trained rather than coded ([[constitutional]], [[requirements]]). It is hard to say precisely what a model should do in every case, and harder to check.

Open: how to review designs for systems whose behaviour is learned, how to keep written designs and fast-moving agent-built code consistent, and how to capture reasons, not only decisions, in a way future agents and people can use.

?? What is a danger of using a model to draft a design document?
- Models cannot write.
- *The draft may read well while containing numbers or claims that were never checked.
- Documents become too short.
- Reviewers become unnecessary.
>> Fluent text can hide unsupported claims, so engineers must verify what it says.

@@ monolith-microservices
say: A system can be one deployable program or many small services talking over the network, and the choice trades simplicity against independent scaling and independent teams.
mixup: Microservices are not automatically more modern or better. They move complexity from inside a program to the network between programs, and for a small team a well-organised single program is often faster to build, test and run.
real: In March 2023 the Prime Video team at Amazon published an engineering blog post explaining that they had moved the video-quality monitoring tool for their streams from a distributed design, built from separate serverless parts, back to a single program. They reported that this cut the infrastructure cost of that service by about 90 per cent and removed scaling limits that they had hit. The post was widely discussed, since it showed a large company choosing the simpler design for one particular job.

## 1
A small family restaurant has one kitchen and a few cooks who all do everything: chop, cook, plate, wash up. It is simple. Everyone can see everything. If the pasta runs out, someone just nips next door.

A giant hotel is different. It has a separate bakery, a separate grill, a separate pastry team, each with its own manager, and runners carrying orders between them. If the pastry team gets busy, the hotel can add more pastry chefs without touching the grill. But runners can get lost, and orders can pile up between kitchens.

Software has the same two shapes. A **monolith** is one program that does everything. **Microservices** are many small programs, each doing one job, that talk to each other over a network.

?? What is the main thing you gain by splitting a hotel kitchen into teams?
- Fewer people.
- *Each team can grow, change and be managed on its own.
- No runners are needed.
- Food gets cooked faster always.
>> Independence is the benefit; the cost is the extra coordination between teams.

## 2
A **monolith** is one program, deployed as one unit. All the features share one codebase and usually one database. A **microservices** design splits the system into many small services, each owning one job and its own data, communicating through [[apis|APIs]] or [[queues|queues]].

**What a monolith gives you.**

- One thing to build, test, deploy and debug.
- Calls between parts are ordinary function calls: fast and reliable.
- Changes across parts can be made together in one step.

**What microservices give you.**

- **Independent scaling**: give more machines to the busy part only.
- **Independent teams and releases**: each team deploys its own service on its own schedule.
- **Isolation**: one failing part need not take down the rest.
- **Different tools** for different jobs, for instance a GPU model service in its own environment.

**What they cost.** Every call crosses a network that can be slow or fail. Data is spread out, so consistency is harder. You need much more tooling for deployment, monitoring and tracing ([[tracing]]). Debugging a request that passes through ten services is hard ([[debugging]]).

**How to think about it.** The rule that most experienced people repeat: start with a well-organised monolith and split when a real need appears. Split along the lines where parts truly differ: in scaling, in how often they change, in who owns them. AI gives a very natural first split. A model needs GPUs, special libraries and its own release rhythm, so it is often the first service pulled out, a [[model-api|model behind its own API]]. Services that talk through [[queues]] let a slow part, such as a model, work at its own pace without stalling the rest.

?? Why is a model server often the first service to be split out of a monolith?
- Models are small.
- *It needs different hardware and libraries, scales differently, and is released on its own schedule.
- Monoliths cannot call models.
- Models do not need APIs.
>> Its needs differ from the rest of the application, which is the usual reason to split.

## 3
**The cost of a network call, by hand.** In a monolith, one request calls five internal functions. Each takes about 0.01 ms. Total overhead from calls is negligible.

Split into five services: each hop adds a network round trip of, say, 1 ms in the same data centre, plus time to convert data to and from JSON.

If a request passes through 5 services in a chain, that is about 5 ms of network time, before any real work. Not terrible. But there is also **reliability**. If each service is up 99.9% of the time, a chain of 5 that all must work is up about

$$0.999^{5} \approx 0.995$$

or 99.5%, which is 0.5% downtime instead of 0.1%. In a month of 43,200 minutes: 216 minutes down instead of 43. The more services in a chain, the worse it gets, which is why designs avoid long chains, add timeouts and fallbacks, and use queues ([[fallbacks]]).

**Where splitting pays.** Suppose the model part needs 8 GPU machines at peak but the rest of the application needs 2 CPU machines. In a monolith, every copy of the application carries the GPU needs, so to handle a rise in website traffic you would need to add more GPU machines too, even though only the web part is busy. Split, you scale 8 GPU machines and 2 CPU machines separately.

| | Monolith | Split model service |
|---|---|---|
| Machines for 2x web traffic | 2 x (GPU + CPU) | 4 CPU, 8 GPU unchanged |
| Deploy the model alone | No | Yes |
| Extra network hop | None | One |

?? Five services in a chain are each available 99.9% of the time. About how available is the whole chain?
- 99.9%
- *About 99.5%
- 95%
- 100%
>> Availabilities multiply: 0.999 to the power of 5 is about 0.995.

## 4
**Ways to organise a monolith well.** A **modular monolith** has clear internal modules with strict boundaries (each owns its tables and exposes a small interface), so splitting later is easy. Many teams stay with this successfully.

**If you split.**

- **Draw boundaries around business capabilities** (payments, scoring, notifications), not technical layers.
- **Each service owns its data**; others ask through its API, never reading its tables.
- **Prefer asynchronous links** (queues, streams) where the caller need not wait ([[event-streaming]]).
- **Set timeouts, retries with backoff and circuit breakers** on every call, and make requests idempotent.
- **Version your APIs** and keep old versions working during changes ([[apis]], [[release-versioning]]).
- **Observe everything**: request ids carried through every hop, shared logs and traces ([[tracing]], [[monitoring]]).
- **Automate deployment** per service ([[ci-cd]], [[kubernetes]], [[docker]]).
- **A gateway** gives outside callers one entrance ([[gateway]]).

```python
# A call to another service needs a timeout, retry and fallback
import httpx, tenacity
@tenacity.retry(stop=tenacity.stop_after_attempt(2), wait=tenacity.wait_exponential(0.1))
def score(tx):
    r = httpx.post(MODEL_URL, json=tx, timeout=0.2)   # never wait forever
    r.raise_for_status()
    return r.json()["score"]
try:
    s = score(tx)
except Exception:
    s = rules_score(tx)         # simple fallback when the model service is unavailable
```

**Failure modes.**

- **The distributed monolith**: many services that must all be deployed together, giving all the pain and none of the benefit.
- **Too many tiny services** for the number of engineers.
- **Shared database** that couples services secretly.
- **Cascading failure**: one slow service makes callers pile up and fall over.
- **Chatty services** making dozens of calls per request.
- **Version mismatches** between services.

**A common sizing rule.** A service should be small enough for one team to understand and large enough to justify its overhead. Conway's law says that systems come to mirror the communication structure of the organisation that builds them; split services to match teams you actually have.

?? What is a "distributed monolith"?
- A monolith running on one machine.
- *Many services so tightly coupled that they must be changed and deployed together, with the costs of both designs.
- A very large database.
- A kind of cache.
>> It has the network complexity of microservices without their independence.

## 5
**Swings of fashion.** In the 2010s many companies moved to microservices, Netflix being the best-known example, moving to the cloud and to many services after a major database failure in 2008, and describing the benefits widely. More recently, some teams have reported moving parts back: the Prime Video case (2023) and others have prompted a more balanced view in which the right design depends on the size of the team, the pattern of load and the cost of operating many services. Fowler and Lewis's 2014 article on microservices set out the characteristics; Fowler's later advice "monolith first" argues for starting simple.

**Serverless and functions.** Cloud functions push splitting further, each piece running on demand ([[serverless]], [[scale-to-zero]]). They simplify some operations and cost more in others, and the Prime Video team's experience showed how per-call costs can add up at high volume.

**Agents and tools.** AI agents call tools, and a tool is in effect a small service with a schema. The Model Context Protocol (introduced by Anthropic in late 2024) and similar standards define how agents discover and call such services ([[mcp]], [[tool-schemas]], [[mcp-servers]]). This pushes systems towards many small, callable capabilities, with the old problems of microservices returning: versioning, permissions, timeouts and tracing, now with a caller whose behaviour is not fully predictable ([[tool-permissions]], [[agent-tracing]]). Agents may also coordinate with other agents as services ([[a2a]], [[multi-agent]]).

**Research questions.** How to place model components (a big model, small specialists, a router) as services to balance latency, cost and quality ([[model-routing]]); how to observe and debug distributed systems that include non-deterministic parts; and whether tools that help agents navigate large systems will make the split less important.

Open: whether agent-friendly architectures favour many small tools or a few rich ones, and how to apply decades of lessons about distributed systems to the case where some of the services are language models.

?? What do the Prime Video team's 2023 findings show?
- Microservices always cost less.
- *A large company can find the simpler single-program design better for a particular job.
- Monoliths cannot scale at all.
- Serverless is always cheaper.
>> The right architecture depends on the workload, not on fashion.

@@ requirements
say: Requirements are a written statement of what a system must do, and how well, in words that everyone who needs it agrees with.
mixup: Requirements are not a wish list, and they are not only features. The costly failures usually come from the unstated ones: how fast, how reliable, how safe, with what data. "Do what I mean" is not a requirement.
real: On 4 June 1996 the first flight of Europe's Ariane 5 rocket ended with its destruction about 39 seconds after the main engine was started. Its guidance software had been reused from Ariane 4, and it assumed a range of sideways speeds that held for the older rocket but not for the faster new one. A number overflowed when converted to a smaller format, the guidance computers shut down, and the rocket broke up. An investigation board found that the assumption had never been written down as a requirement for the new vehicle, so it was never checked.

## 1
Suppose you ask a friend to bake you a birthday cake. They bring a lovely chocolate cake. You are allergic to nuts, and it has nuts. You wanted it by 3 p.m. and it arrives at 6. You expected eight slices, and it feeds two.

They did exactly what you said: "bake a cake". The trouble is what you did not say. Which flavour? For how many? By when? With what left out?

**Requirements** are the answers to those questions, written down before the baking starts, so that you and your friend agree on what "done" looks like. They stop two people from picturing two different cakes.

?? Why did the friend bake the wrong cake?
- They were lazy.
- *Important needs, such as allergies, time and size, were never said or written down.
- Cakes cannot be ordered.
- Friends cannot bake.
>> Missing requirements cause mismatches even when everyone works hard.

## 2
**Requirements** state what a system must do and how well. There are two kinds:

- **Functional**: what it does. "A customer can upload a photo of a cheque and see the amount read from it."
- **Non-functional** (quality): how well. Speed, availability, accuracy, security, privacy, cost, accessibility, and how much it must scale.

Good requirements are:

- **Clear**: one reading only.
- **Testable**: you can tell if it has been met.
- **Agreed**: the people who need it, build it and pay for it have all seen it.
- **Linked to a purpose**: a business number the system must move ([[business-metrics]]).
- **Prioritised**: what is a must, what is nice to have. A common scheme is MoSCoW: must, should, could, won't (this time).

**Where they come from.** Talking to the people who will use the system ([[customer-discovery]]), looking at what they do today, rules and laws that apply, and constraints such as budget.

**What it is not.** It is not a design. "Use a vector database" is a design choice; "return the five most relevant policy paragraphs within 2 seconds" is a requirement. It is also not frozen: requirements change as you learn, but changes are made on purpose and recorded.

**How to think about it.** Requirements are the first link in a chain: they feed [[estimation]] (you cannot estimate unfinished ideas), [[system-design]] (the design must meet them), [[testing]] (tests check them) and acceptance (the customer says yes). For AI systems, ordinary requirements are not enough: you also need to say how accurate it must be, on what kinds of input, how errors are treated, what it must never do, and how you will measure all of that ([[evals]], [[golden-sets]]).

?? Which is a testable requirement?
- The assistant should be good.
- *Answers must cite a source document, and 95% of test questions must be answered correctly.
- Make it fast.
- Users should like it.
>> It says what to measure and what number counts as success.

## 3
**Turning a vague wish into a requirement.** A bank says: "We want an AI assistant for staff to find policy answers."

| Vague | Sharper | Testable form |
|---|---|---|
| "Find answers" | Staff ask a question in plain language | Answer shown with the source paragraph |
| "Good answers" | Mostly correct, and never made up | At least 95% correct on 200 test questions; 0 invented citations in the test |
| "Fast" | Quick enough to use during a call | 95% of answers in under 5 seconds |
| "Safe" | Staff see only policies they may see | Access follows each user's permissions; tested with 10 restricted documents |
| "Cheap" | Affordable per question | Under 2 US cents per answer on average |
| "Always on" | Available during working hours | 99.5% during 07:00 to 19:00 on weekdays |

**Checking the numbers.** 95% availability sounds good, but over a 12-hour working day $12 \times 60 = 720$ minutes, 5% down is 36 minutes lost per day. 99.5% is 3.6 minutes. The requirement must pick a number that matches the need.

**Why "95% correct" needs care.** On 200 questions, 95% means 190 correct. With so few questions, the true rate could be quite different: roughly, the uncertainty is about $\pm 1.96\sqrt{0.95 \times 0.05/200} \approx \pm 3$ percentage points, so the real figure is plausibly between 92% and 98%. A requirement should say how it will be measured, on which questions, and by whom ([[confidence-intervals]]).

**Non-goals** matter too: "This version will not answer questions about HR."

?? On 200 test questions, a score of 95% means how many correct?
- 95
- *190
- 195
- 200
>> 95% of 200 is 190.

## 4
**Ways to write them.**

| Style | Example | Good for |
|---|---|---|
| Plain statements with "must" | "The API must return within 300 ms for 99% of calls" | Quality targets |
| User stories | "As an analyst, I want a reason for each alert, so that I can review faster" | Features, with the purpose included |
| Acceptance criteria (Given / When / Then) | "Given a flagged payment, when I open it, then the top three reasons are shown" | Direct conversion into tests |
| Service level objectives | "99.9% of requests succeed each month" | Reliability ([[slos]]) |
| Use cases and scenarios | Step-by-step stories, including failures | Workflow and edge cases |

```gherkin
Feature: Fraud alert explanation
  Scenario: Analyst opens a flagged payment
    Given a payment was flagged with score 0.93
    When the analyst opens the alert
    Then the top 3 contributing factors are shown
    And the page loads in under 2 seconds
```

**For AI requirements, also cover.**

- **Behaviour**: what it should do on each kind of input; what it should refuse; how it behaves when unsure ([[guardrails]], [[calibration]]).
- **Quality metrics** and the test set that defines them ([[evals]], [[precision-recall]]).
- **Cost of errors**: a missed fraud and a false alarm cost different amounts ([[cost-sensitive]]).
- **Data**: what is allowed, from where, how long kept ([[data-governance]], [[privacy]]).
- **Fairness and law** ([[fairness]], [[ai-law]]).
- **Human role**: who reviews, who can override ([[human-in-loop]]).
- **Monitoring and change**: how drift is spotted and what triggers retraining ([[drift]], [[retraining]]).

**Failure modes.** Requirements that are really solutions; contradictory needs ("instant" and "cheap" and "perfect") with no priority; ambiguity ("user-friendly"); gold-plating; requirements gathered once and never revised; hidden stakeholders (risk, legal, support) who appear at the end; and success measures chosen after the result is known.

**Habits.** Write the "what would make us stop" condition too; review requirements with the people who will test them; and keep a short trace from each requirement to its test.

?? Why is "user-friendly" a weak requirement?
- Because users do not exist.
- *It has no agreed meaning and cannot be tested.
- Because it is too precise.
- Because it is a design choice.
>> Good requirements are specific enough that two people would agree whether they are met.

## 5
**Requirements engineering** is a field with a long history. Studies of failed projects repeatedly find unclear or changing requirements among the main causes, and the Ariane 5 report (1996) remains a classic case of an unstated assumption. Brooks's essay "No Silver Bullet" (1986) argued that deciding what to build is the hardest part of software, and tools can only help with the rest.

**The new difficulty with AI.** For a model, the requirement is often a behaviour that cannot be listed exhaustively. "Be helpful, honest and harmless" is a goal, not a test. Teams respond in several ways. They write detailed behaviour specifications and rubrics ([[rubrics]]); they build large evaluation suites that stand in for the requirement ([[evals]], [[benchmarks]]); and they use models as judges to apply those rubrics at scale ([[llm-judge]]). Model developers have published long statements of intended behaviour for their models, for example OpenAI's Model Spec (2024) and Anthropic's published constitution for Claude, which are in effect requirements documents for a trained system.

**Specification gaming and drift.** A system optimised against a written requirement can meet its letter and miss its point ([[spec-gaming]]), and requirements written for one data distribution may not hold when the world changes ([[drift]]). Agents add more: a goal given in words must be turned into steps, and unstated constraints, such as "do not delete files", must be inferred ([[goals]], [[autonomy]]).

**Prompts as requirements.** Writing a good prompt or system prompt is partly requirements work: say who the audience is, what to do and not to do, what format to give ([[system-prompt]], [[prompt-templates]]). Some teams now write the requirements first, as tests, and let a model or agent generate the solution, so the requirement becomes the main artefact ([[ai-coding]]).

Open: how to write requirements for behaviour that is statistical and context-dependent, how to check that an evaluation really captures a requirement, and how to keep specifications honest when the thing being specified can learn to satisfy them superficially.

?? What does the Ariane 5 failure show about requirements?
- Rockets cannot use software.
- *An assumption that was never written down for the new vehicle was never checked, with disastrous result.
- Testing is pointless.
- Requirements are only for small projects.
>> Unstated assumptions inherited from earlier systems are a leading source of failure.

@@ estimation
say: Estimating work means breaking it into pieces small enough to judge, giving ranges instead of promises, and replanning as you learn.
mixup: An estimate is not a promise or a deadline. It is a range of likely outcomes, made with incomplete information. Treating a single optimistic number as a commitment is the usual way projects get into trouble.
real: The Sydney Opera House, designed by Jørn Utzon, was first estimated in the 1950s at about 7 million Australian dollars, with a building programme of about four years. It opened in 1973, and the final cost was about 102 million dollars. It is a standard example of the "planning fallacy", the habit, described by Kahneman and Tversky in 1979, of basing plans on best-case scenarios and ignoring how similar projects have gone before.

## 1
If a friend asks how long it takes to walk to the station, you might say "about 15 minutes". But if the road is closed or it rains, it may take 25. You would not promise "exactly 15 minutes" unless you had walked it many times.

Now imagine someone asks how long it takes to build a new app. Nobody has built *this* app before, so the honest answer is a range: "somewhere between three and six weeks, and I'll know better after the first week."

**Estimating** is the skill of giving that kind of honest answer. You break the big job into small parts you can picture, guess each, add them up with some room for surprises, and keep checking as you go.

?? Why is a range more honest than a single number?
- It sounds more clever.
- *It shows that the future is uncertain and that the work may go faster or slower than hoped.
- It is easier to calculate.
- It avoids all arguments.
>> A range carries the uncertainty that a single number hides.

## 2
**Estimation** predicts the effort, time or cost of work that has not been done yet. The ideas that make it work:

- **Break it down**: small tasks are much easier to judge than big ones. Judge a day of work, not a quarter.
- **Use ranges**: best case, likely, worst case. A three-point estimate uses all three.
- **Use history**: how long did similar work take before? Past projects beat optimism.
- **Include the unglamorous parts**: testing, review, deployment, data cleaning, meetings, documentation.
- **Add buffer for the unknown**, and be explicit about what is assumed.
- **Re-estimate** as you learn. Early estimates are widest; later ones narrow. This is sometimes called the cone of uncertainty.

**Estimates and commitments differ.** An estimate says what is likely. A commitment is a decision to deliver something by a date, usually by choosing which work to do. Teams commit by adjusting scope, not by pretending the estimate was smaller.

**What it is not.** It is not a prediction you can be blamed for missing, and not a guess dressed as precision. It starts from clear [[requirements]]; if nobody agrees what "done" looks like, the estimate is meaningless.

**How to think about it.** Estimating is mostly about **finding what you do not know**. The break-down exposes hidden tasks. The ranges expose risk. AI work needs extra care, because its biggest unknown is not building the thing but whether the data and the model will be good enough. A sensible way to deal with this is to estimate a short experiment first, and then plan the rest from what it shows ([[pilot-scoping]]). Rough numbers on cost and load come from [[back-of-envelope]] methods.

?? What is the best response to a big, uncertain job?
- Give one confident date.
- *Break it into smaller pieces, give ranges, and update as you learn.
- Refuse to estimate.
- Double the number of meetings.
>> Small pieces and honest ranges reveal what you do not yet know.

## 3
**A three-point estimate, by hand.** Five tasks for a feature that scores payments. For each, best case (B), most likely (M) and worst case (W), in days.

| Task | B | M | W | Expected $(B + 4M + W)/6$ |
|---|---|---|---|---|
| Prepare data | 2 | 4 | 10 | $(2 + 16 + 10)/6 = 4.67$ |
| Train and evaluate model | 3 | 5 | 12 | $(3 + 20 + 12)/6 = 5.83$ |
| Build API | 2 | 3 | 6 | $(2 + 12 + 6)/6 = 3.33$ |
| Tests and review | 1 | 2 | 4 | $(1 + 8 + 4)/6 = 2.17$ |
| Deploy and monitor | 1 | 2 | 5 | $(1 + 8 + 5)/6 = 2.33$ |

**Total expected**: $4.67 + 5.83 + 3.33 + 2.17 + 2.33 = 18.33$ days.

**How uncertain?** A rough standard deviation for each task is $(W - B)/6$: 1.33, 1.5, 0.67, 0.5, 0.67. Variances (squares): 1.78, 2.25, 0.44, 0.25, 0.44, sum 5.16. The total standard deviation is $\sqrt{5.16} \approx 2.27$ days.

So a fair statement: "about 18 days, and likely between 14 and 23" (roughly plus or minus two standard deviations). Notice the sum of the worst cases is $10 + 12 + 6 + 4 + 5 = 37$ days; it is unlikely that everything goes wrong at once, but individual tasks do run long, and data preparation is the largest risk.

**Caution.** These formulas assume tasks are independent and the guesses are good. In real projects, delays are often linked (the same unclear requirement hurts several tasks), and people tend to underestimate. Check the total against how long similar projects took.

?? What is the expected time for the "Prepare data" task with B = 2, M = 4, W = 10?
- 4.00 days
- *About 4.67 days
- 5.33 days
- 10 days
>> (2 + 4 × 4 + 10) / 6 = 28 / 6 ≈ 4.67.

## 4
**Methods in use.**

| Method | How it works | Good for |
|---|---|---|
| Three-point (PERT) | Best, likely, worst for each task | Tasks you can name |
| Story points and velocity | Compare relative size; track how many points the team finishes per cycle | Ongoing teams |
| Reference class | Use outcomes of similar past projects | Big, novel work; fights optimism |
| T-shirt sizes | S, M, L, XL for early rough sizing | Roadmaps |
| Timeboxing | Fix the time, vary the scope | Research and spikes |
| Monte Carlo | Simulate many runs from the ranges ([[monte-carlo]]) | Seeing the spread of outcomes |

```python
import random, statistics as st
tasks = [(2,4,10), (3,5,12), (2,3,6), (1,2,4), (1,2,5)]      # best, likely, worst
def one_run():
    return sum(random.triangular(b, w, m) for b, m, w in tasks)
runs = sorted(one_run() for _ in range(10_000))
print("median", st.median(runs), "80th percentile", runs[8000], "95th", runs[9500])
```

The 80th percentile is a useful planning number: "four times out of five we finish by here".

**Habits.**

- **Estimate as a team** (planning poker): differences between people reveal assumptions.
- **Track actual against estimate** and learn your own bias; most people are optimistic.
- **Separate effort from elapsed time**: ten days of work is not two calendar weeks once reviews, waiting and other work are counted.
- **Include risk items** explicitly: data access, approvals, security review, compute availability.
- **Spikes**: a short, time-boxed experiment to answer one unknown before estimating the rest.
- **Slice vertically**: ship a thin end-to-end version early, and learn from it ([[integration-tests]]).

**Why software estimates run late.** Brooks's law (1975): adding people to a late project makes it later, because new people need training and communication grows. Hofstadter's law: it always takes longer than you expect, even when you take into account Hofstadter's law.

**ML-specific.** Estimate data work generously: access, quality and labelling often dominate ([[data-quality]], [[annotation]]). Model improvement is not linear: the first 80% of quality may be quick and the last few points slow, and sometimes a target cannot be reached at all. Plan decision points ("if accuracy is below X after two weeks, stop or change approach") rather than a fixed schedule.

?? Why use the 80th percentile of a simulation for planning?
- It is the smallest possible number.
- *It gives a date the work is likely to meet in four cases out of five, which is safer than an average.
- It always equals the average.
- It removes all risk.
>> A percentile expresses how confident you are, instead of a single hopeful figure.

## 5
**Why we get it wrong.** Kahneman and Tversky (1979) described the planning fallacy, and Buehler, Griffin and Ross (1994) found that people predicted their own task completion too optimistically even when they knew that similar tasks had run late. Flyvbjerg's work on large projects found that cost overruns are common across fields and recommends "reference class forecasting", comparing a project with the outcomes of similar projects, as a remedy. Jørgensen reviewed software estimation studies and found no clear evidence that formal models beat expert judgement, used carefully.

**AI changes software estimation.** Coding assistants and agents make some tasks much faster and leave others unchanged, so old rules of thumb are breaking. Estimates from before the tools are poor guides, and teams are re-measuring. Evidence is mixed: Peng and colleagues (2023) found in a controlled experiment that developers with GitHub Copilot completed a small programming task much faster than those without, while the METR study (2025) found experienced developers working in large, familiar repositories took longer with AI tools, though they believed they were faster. Both can be true: results depend on the task, the developer and the codebase. The sensible response is to measure your own cycle times ([[dora]], [[ai-coding]]).

**Estimating AI work.** Research projects have fat tails: some succeed in a week and some never. Approaches such as short experiments with stop rules, staged funding and an early baseline are standard ([[pilot-scoping]], [[baseline]]). Cost estimates for model-based features must also include usage costs that scale with traffic, which depend on prompt length, retries and the model chosen ([[cost]], [[unit-economics]]). Agents themselves are poor at estimating how long they will need, and often over- or under-commit.

**Estimating the estimator.** Researchers are studying whether models can estimate effort from task descriptions, and early results suggest they can match naive baselines but not experienced teams that know the codebase.

Open: how to estimate work where the tools are changing monthly, how to forecast the reliability of an AI feature before building it, and how to help planners hold uncertainty without turning it into a single date.

?? What did the METR study (2025) find about experienced developers using AI tools in familiar large repositories?
- They finished tasks much faster and knew it.
- *They took longer than without the tools, although they believed they were faster.
- They could not finish any tasks.
- Nothing could be measured.
>> Feelings of speed can differ from measured speed, which is why teams should measure their own work.

@@ images
say: A photo is a grid of numbers, three per pixel, and networks for images are built around that grid.
mixup: Computers do not see a picture of a cat. They receive a grid of brightness numbers, and "cat" is a pattern the network must learn to find in those numbers. A small change in the numbers that no person would notice can still change a model's answer.
real: The MNIST dataset of handwritten digits, assembled in the 1990s by Yann LeCun and colleagues from two collections of handwritten digits made by the US National Institute of Standards and Technology (one written by Census Bureau staff, one by high-school students), holds 70,000 small pictures, each 28 by 28 pixels in shades of grey: 60,000 for training and 10,000 for testing. Because each picture is only 784 numbers, it became the standard first test for image-learning methods, and is still used to teach beginners.

## 1
Take a sheet of graph paper and colour some of the squares in black and leave the rest white. From across the room it looks like a shape. A digital photo is exactly this, with many more squares, and shades instead of just black and white.

Each little square is a **pixel**. In a grey picture every pixel has one number: 0 for black, 255 for white, and values in between for greys. In a colour picture each pixel has three numbers, telling how much red, green and blue light to mix.

So when a computer opens a photo, it does not see a face or a dog. It sees a big table of numbers. Teaching a machine to recognise things in pictures means teaching it to find patterns in that table.

?? What does a computer actually receive when it opens a photo?
- A description in words.
- *A grid of numbers giving the brightness or colour of each pixel.
- A tiny copy of the scene.
- A list of objects.
>> Everything the model knows about the picture comes from those numbers.

## 2
An **image** is a grid of **pixels**. Each pixel holds numbers called **channels**:

- **Greyscale**: one channel, brightness from 0 (black) to 255 (white).
- **Colour (RGB)**: three channels, red, green and blue, each from 0 to 255.

So a colour photo of height $H$ and width $W$ is a block of numbers of shape $H \times W \times 3$, which is a [[tensors|tensor]]. Flatten it and you get one long [[vector]] of $H \times W \times 3$ numbers.

**Why this matters.** A 12-megapixel phone photo is about 12 million pixels, or 36 million numbers. Even a small 224 by 224 image used in many models has $224 \times 224 \times 3 = 150{,}528$ numbers. Medical scans, satellite photos and video frames reach AI in the same form.

**Why networks for images are special.** Two facts about pictures shape everything:

- **Nearby pixels are related.** Edges, textures and shapes are formed by neighbouring pixels, so the layout matters.
- **The same thing can appear anywhere.** A cat in the top corner is still a cat. A good image network should find it wherever it is.

Treating a photo as one long unordered vector throws away both facts. Networks built for images, such as [[convolution|convolutional networks]], scan small windows across the grid and reuse the same detector everywhere ([[vision]]). Newer models cut the picture into patches and treat them like words ([[vit]]).

**What it is not.** The numbers are not a description of what is in the picture. "Cat" has to be learned from many examples with [[labels]] ([[image-labels]]), or from the pictures themselves.

**How to think about it.** An image is the simplest example of a structured input: a tensor where position carries meaning. The same ideas apply to sound (a one-dimensional grid) and video (a stack of images over time). Text, tables and images differ in structure, not in kind: all are numbers that a network can learn from.

?? How many numbers are in a 224 by 224 colour image?
- 224
- 50,176
- *150,528
- 12 million
>> 224 × 224 × 3 = 150,528.

## 3
**A tiny image, by hand.** A 3 by 3 greyscale picture of a diagonal line:

$$\begin{pmatrix} 255 & 0 & 0 \\ 0 & 255 & 0 \\ 0 & 0 & 255 \end{pmatrix}$$

(Here 255 is white.) That is 9 numbers. Flattened row by row: 255, 0, 0, 0, 255, 0, 0, 0, 255. Models usually **scale** the numbers to between 0 and 1 by dividing by 255: 1, 0, 0, 0, 1, 0, 0, 0, 1.

**A colour pixel.** (255, 0, 0) is pure red; (0, 0, 0) is black; (255, 255, 255) is white; (255, 255, 0) is yellow (red and green light together).

**Storage.** One byte (values 0 to 255) per channel. A 1,000 by 1,000 colour image: $1{,}000 \times 1{,}000 \times 3 = 3{,}000{,}000$ bytes, about 3 MB uncompressed. JPEG compresses it to perhaps a few hundred kilobytes by discarding detail that people barely notice.

**A first detector.** Slide a small window across the grid and compute a number. To find vertical edges in a row of pixels, subtract each pixel's left neighbour:

Row: 10, 10, 10, 200, 200, 200. Differences: 0, 0, 190, 0, 0. The big value marks the edge between the dark and light regions. A convolution does this, with weights that the network learns.

**Counting parameters.** If we connected a $224 \times 224 \times 3$ image straight to just 1,000 neurons, we would need $150{,}528 \times 1{,}000 \approx 150$ million weights for one layer. A small shared window, say $3 \times 3 \times 3 = 27$ weights per detector, reused across the picture, is vastly cheaper. This saving is why networks for images use convolution.

?? In the pixel (255, 255, 0), which colour is shown?
- Blue
- *Yellow
- White
- Black
>> Red and green light mixed at full strength make yellow, with no blue.

## 4
```python
from PIL import Image
import numpy as np
img = Image.open("photo.jpg")                # a PIL image
a = np.asarray(img)                           # shape (H, W, 3), dtype uint8
print(a.shape, a.dtype, a.min(), a.max())
x = a.astype("float32") / 255.0               # scale to 0..1

# What most vision models expect: normalised, channels first
mean = np.array([0.485, 0.456, 0.406]); std = np.array([0.229, 0.224, 0.225])
x = (x - mean) / std                          # per-channel (these are the ImageNet values)
x = x.transpose(2, 0, 1)[None]                # shape (1, 3, H, W) for PyTorch
```

**Practical points.**

| Topic | Detail |
|---|---|
| Shape order | PyTorch uses channels first (N, C, H, W); TensorFlow often channels last (N, H, W, C). Mixing them silently gives nonsense |
| Resizing | Models expect a fixed size (224, 384, 512); resize or crop, and keep the aspect ratio in mind |
| Normalisation | Subtract the mean and divide by the standard deviation the model was trained with |
| Colour order | OpenCV loads BGR, others RGB; mixed up, colours are swapped |
| Bit depth | 8-bit standard; medical and satellite images are often 12 or 16-bit, or have many more channels |
| Formats | JPEG (lossy, small), PNG (lossless), DICOM for medical images, GeoTIFF for geographic data ([[data-formats]]) |
| Memory | A batch of 64 images at 224 x 224 x 3 in 32-bit floats is $64 \times 150{,}528 \times 4 \approx 38.5$ MB |

**Typical sizes.** MNIST 28 x 28 grey; CIFAR-10 32 x 32 colour; ImageNet usually trained at 224 x 224 from photos of several hundred pixels across; modern vision-language models take larger, variable-sized images cut into patches.

**Failure modes.**

- **Wrong preprocessing at serving time**: the model was trained with one normalisation and sees another ([[train-serve-skew]]).
- **JPEG artefacts** and different compression between training and use.
- **Resolution mismatch**: small objects vanish when an image is shrunk.
- **Orientation metadata** ignored, so phone photos arrive sideways.
- **Shortcut learning**: a model recognises a hospital's scanner mark rather than the disease, or grass rather than a cow ([[leakage]], [[data-bias]]).
- **Adversarial examples**: tiny, targeted changes to pixels that flip a prediction ([[adversarial-examples]]).

**Habit.** Always look at a sample of your images after preprocessing, as the model will see them, before training anything ([[eda]]).

?? Why can mixing up channels-first and channels-last layouts be dangerous?
- It always crashes loudly.
- *The shapes may still fit, so the model silently reads the wrong numbers and gives nonsense.
- It makes pictures bigger.
- It only affects colours.
>> A shape mix-up that does not raise an error produces wrong results that are hard to notice.

## 5
**From hand-made to learned features.** Early computer vision used hand-designed detectors for edges and corners. LeCun and colleagues (1998) trained convolutional networks on digit images. Krizhevsky, Sutskever and Hinton (2012) won the ImageNet challenge by a wide margin with a large convolutional network trained on GPUs (AlexNet), and the field moved to learned features ([[cnn-architectures]]). Dosovitskiy and colleagues (2020) showed that a transformer reading 16 by 16 patches could match or beat convolutional networks at scale ([[vit]]).

**Images with language.** Radford and colleagues (2021) trained CLIP on hundreds of millions of image and text pairs from the internet, learning a shared space for pictures and words, so a model could classify images using just text descriptions of the classes ([[clip]], [[multimodal]]). Image and text are now read together by one model, and a picture is just another kind of input. Video adds time ([[world-models]]).

**Generating images.** Diffusion models make images by starting from noise and removing it step by step ([[diffusion]], [[text-to-image]]).

**Fragility and fairness.** Szegedy and colleagues (2014) showed that tiny, deliberate changes to pixels can fool networks; Geirhos and colleagues (2019) found that standard ImageNet networks lean on texture more than shape, unlike people. Buolamwini and Gebru (2018) found that commercial face-analysis systems were far less accurate for darker-skinned women than lighter-skinned men, tracing the gap partly to unbalanced training data ([[fairness]]).

**Beyond the grid.** Not all images are neat grids. Point clouds from laser scanners, medical volumes (3D scans), satellite images with many spectral bands and graphs of pixels are all handled with variations on the same ideas ([[gnn]]).

Open: how to give models sturdy, human-like understanding of scenes, rather than pattern matching on textures and backgrounds, how to make vision models fair across skin tones, places and cameras, and how to learn from video of the physical world.

?? What did Geirhos and colleagues (2019) find about standard image networks?
- They ignore texture entirely.
- *They rely on texture more than shape, unlike people.
- They cannot read pixels.
- They only work on greyscale.
>> Networks can take shortcuts that differ from how people recognise objects.

@@ augmentation
say: Augmentation makes extra training examples by flipping, cropping, recolouring or otherwise altering the ones you already have, without changing what they mean.
mixup: Augmentation is not adding new information about the world. It teaches the model which changes should not matter. A change that does alter the meaning, such as flipping a letter "b" into a "d", is not augmentation but a mislabelled example.
real: In the 2012 paper that introduced AlexNet, Krizhevsky, Sutskever and Hinton trained their network on random 224 by 224 crops taken from 256 by 256 photos, along with mirror images, and also altered the colour of the pictures slightly. They described this as enlarging the training set by a factor of 2,048, and noted that without it the network overfitted badly. The network won the 2012 ImageNet competition by a large margin.

## 1
Show a child one photo of a dog and ask "what is this?" Next day, show the same photo upside down, or in a corner, or with a sunset colour. A child who has really learned "dog" is not fooled: it is still a dog.

A computer is not so sensible. If it has seen only one photo, it may learn that dog means "this exact arrangement of pixels", and fail on any other.

**Augmentation** is the cure. For each photo, we make many versions: flipped left to right, a bit zoomed, slightly brighter, cropped differently. Each version keeps its label, "dog". The model sees the same dog in many forms and learns what stays the same: the dog.

?? What does augmentation teach a model?
- That pictures are always flipped.
- *Which changes should not matter, so the label stays the same when they are applied.
- To memorise each photo.
- To ignore the label.
>> The altered copies keep their label, so the model learns to look past the changes.

## 2
**Augmentation** creates new training examples by applying label-preserving changes to existing ones. For images, common changes:

- **Flip** left to right.
- **Crop** a random piece and resize.
- **Rotate** or tilt by a few degrees.
- **Colour changes**: brightness, contrast, saturation, hue.
- **Noise or blur**.
- **Erase** a patch (cutout), or paste a patch from another image.

Each time the model sees an image during training, a fresh random version is made, so it rarely sees the exact same picture twice.

**Why it works.** A model with many parameters can memorise a small dataset ([[overfitting]]). Varied copies make memorising any single picture harder and make the model rely on features that survive the changes. It acts as a form of [[regularisation]] and makes up for having few [[images|images]] ([[few-labels]]).

**The rule: keep the label true.** Flipping a photo of a cat is still a cat. Flipping a "6" may not be a "6" (a flipped "6" looks like a mirror image, and rotated upside down it becomes a "9"). Flipping a chest X-ray could swap the left and right sides of the body, which matters. Good augmentation uses knowledge about the problem.

**What it is not.** It is not gathering more real data, and it does not fix biased data: if all your photos are taken in daylight, flipping them will not teach the model about night.

**How to think about it.** Augmentation writes your assumptions into the training data: "these changes should not matter." This idea reaches beyond supervised learning: in [[contrastive|contrastive learning]] the model is taught that two augmented views of the same image belong together, and generated [[synthetic-data|synthetic data]] is a more powerful relative.

?? Why is flipping a picture of the digit "6" a risky augmentation?
- Flipping makes pictures smaller.
- *The result may no longer mean the same thing, so the label could be wrong.
- Digits cannot be flipped on computers.
- It removes colour.
>> Augmentation is safe only when it keeps the true label.

## 3
**Counting the copies, by hand.** A 256 by 256 photo. A 224 by 224 window can start at any of $256 - 224 + 1 = 33$ positions across and 33 down:

$$33 \times 33 = 1{,}089 \text{ different crops.}$$

Each can be mirrored, so $1{,}089 \times 2 = 2{,}178$ versions from one photo. (The AlexNet authors quote a factor of 2,048, from a slightly different counting of the positions.) Add small random colour changes and the number of possible versions is effectively unlimited. The versions are not independent, since they are all similar, so the benefit is smaller than the count suggests, but it is real.

**A simple recipe.** For each training step, for each image:

1. With probability 0.5, mirror it.
2. Choose a random crop covering 80% to 100% of the area, and resize to 224.
3. Change brightness by a random factor between 0.8 and 1.2.

**The effect on a small dataset.** Imagine 1,000 photos and a network that memorises them: training accuracy 100%, test accuracy 70%. With augmentation, training accuracy may only reach 90% (it is a harder, more varied task), but test accuracy rises to, say, 80%. The gap between training and test, the sign of overfitting, shrinks from 30 points to 10. (These figures are illustrative.)

**At test time.** Usually no augmentation: you evaluate on the clean, centred image. Some systems average predictions over a few versions (test-time augmentation) for a small gain.

?? In the illustration, what happens to training accuracy when augmentation is added?
- It rises to 100%.
- *It falls a little, because the task is harder, while test accuracy improves.
- It stays exactly the same.
- It becomes zero.
>> Augmented training is harder to fit, but generalises better.

## 4
```python
import torch
import torchvision.transforms.v2 as T
train_tf = T.Compose([
    T.RandomResizedCrop(224, scale=(0.8, 1.0)),
    T.RandomHorizontalFlip(0.5),
    T.ColorJitter(brightness=0.2, contrast=0.2, saturation=0.2),
    T.ToImage(), T.ToDtype(torch.float32, scale=True),
    T.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]),
])
val_tf = T.Compose([T.Resize(256), T.CenterCrop(224), T.ToImage(),
                    T.ToDtype(torch.float32, scale=True),
                    T.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])])
```

**Stronger recipes.**

| Method | Idea |
|---|---|
| Cutout (DeVries and Taylor, 2017) | Black out a random square patch |
| Mixup (Zhang and colleagues, 2018) | Blend two images and their labels, for example 0.7 cat plus 0.3 dog |
| CutMix (Yun and colleagues, 2019) | Paste a patch from one image into another, mix labels by area |
| AutoAugment (Cubuk and colleagues, 2019) | Search for the best sequence of changes for a dataset |
| RandAugment (Cubuk and colleagues, 2020) | Pick a few random operations at one shared strength: far cheaper to tune |
| SpecAugment (Park and colleagues, 2019) | Mask bands of time and frequency in speech spectrograms |

**For text and other data.** Back-translation (translate to another language and back), synonym swaps, masking words; for tables, adding noise or using techniques such as SMOTE for rare classes ([[imbalance]]); for audio, speed changes, noise and reverberation.

**Practical advice.**

- **Augment training data only**, never validation or test sets ([[validation-set]], [[leakage]]).
- **Do it on the fly**, on CPU workers, so the GPU is kept fed ([[dataloaders]]).
- **Look at samples** of augmented images to check labels remain true.
- **Tune strength**: too weak does nothing, too strong destroys signal. Strong augmentation can need longer training.
- **Match the world**: use changes that really occur (lighting, camera angle, noise), and leave out ones that never do.
- **Keep medical, geographical and text-in-image cases under expert review**.

**Failure modes.** Label-changing transforms; augmenting before splitting data so copies of one example land in both training and test; distribution shift between augmented training and clean test; and shortcuts that remain, such as a watermark that appears only on one class.

?? Why should you never augment the test set when measuring accuracy?
- Test sets cannot be copied.
- *The test should show performance on realistic, untouched examples, and altered copies could mislead or leak.
- Augmentation is illegal.
- It makes the test set smaller.
>> A test measures how the model will do on the real data it will meet.

## 5
**Why it works, and how far.** Chen and colleagues (2020) found in SimCLR that the choice of augmentations, especially random cropping combined with colour distortion, mattered enormously for self-supervised learning of visual features, because the augmentations define what the model learns to ignore ([[contrastive]], [[self-supervised]]). Zhang and colleagues (2018, mixup) showed that training on blended examples improved generalisation and resilience to corrupted labels. Cubuk and colleagues (2019) automated the search for augmentation policies, and later work found that simple random policies do nearly as well.

**Augmentation and invariance.** A deeper approach is to build the symmetry into the model: convolutional networks are naturally unaffected by translation ([[convolution]]), and group-equivariant networks (Cohen and Welling, 2016) extend this to rotations and reflections. Augmentation gets the same effect approximately, by example, which is cheaper to apply but not guaranteed.

**Beyond hand-made changes.** The largest form of augmentation is now synthetic data from generative models ([[synthetic-data]], [[generative]], [[diffusion]]). Generated images and text can fill gaps in rare cases and in privacy-sensitive fields. The risks are real: Shumailov and colleagues (2024) showed that models trained repeatedly on their own output lose the rare parts of the data, and synthetic data may copy the biases and mistakes of the model that made it ([[data-bias]]). Teams therefore mix synthetic with real data, filter it, and check results on real test sets.

**Language models.** Models are used to rewrite, paraphrase and expand training sets, to generate instructions and answers, and to produce reasoning traces that are then filtered ([[instruction-data]], [[ft-data]]). In robotics and driving, simulators generate varied scenes ([[robotics]]).

**Limits.** Augmentation helps most when data is scarce and the nuisance changes are known. For very large datasets, gains shrink; some large-scale training uses only light augmentation. And it cannot supply knowledge that the data lacks.

Open: how to choose or learn the right augmentations automatically for a new domain, how much synthetic data can replace real data before quality suffers, and how to build in symmetries without losing flexibility.

?? What did Chen and colleagues (2020) find in SimCLR about augmentation?
- It had little effect.
- *The choice of augmentations, especially crop plus colour distortion, strongly shaped what features the model learned.
- Only flips mattered.
- Augmentation could be replaced by labels.
>> In self-supervised learning, augmentations define what the model must treat as the same thing.

@@ self-supervised
say: Self-supervised learning hides part of an input and trains a model to predict it, so the data supplies its own answers and no human labels are needed.
mixup: Self-supervised does not mean unsupervised or unguided. There are labels and a loss, but they are made automatically from the data itself, such as a hidden word in a sentence. The aim is usually not the prediction itself but the useful representation learned along the way.
real: BERT (Devlin and colleagues, Google, 2018) was trained by hiding about 15 per cent of the words in text from books and Wikipedia and asking the model to guess them from the words around them. No person labelled anything. The model that resulted, after being adapted with small labelled sets, set new best results on a broad collection of language-understanding tests, and its approach became a standard way to build language models.

## 1
Do you remember fill-in-the-blank puzzles? "The cat sat on the ___." You can check your own answer by looking at the original sentence. Nobody has to mark your work.

Now imagine a teacher who takes millions of sentences from books, covers one word in each, and asks the student to guess. Because the teacher knows the original, the answer key comes free. No human has to write it.

**Self-supervised learning** is this game for machines. We hide a piece of the data, such as a word, a patch of a picture or a moment of a song, and ask the model to predict it from the rest. To get good at it, the model has to learn how language, pictures or sound fit together.

?? Who writes the answer key in self-supervised learning?
- A team of human labellers.
- *The data itself: the hidden part is the answer.
- The model, at random.
- Nobody, because there is no answer.
>> Covering up part of real data gives a free, exact answer to check against.

## 2
In **self-supervised learning**, a model is trained on a **pretext task** made from the data itself:

- **Predict the next piece**: the next word in a sentence ([[next-token]]).
- **Fill in the blank**: hide words and predict them ([[masked-lm]]).
- **Fill in the missing patch** of a photo, or a missing stretch of audio.
- **Match views**: decide that two crops of the same photo belong together, and a crop of a different photo does not ([[contrastive]]).

The labels are created automatically, so any amount of raw data can be used. That matters because labelling is slow and costly ([[labels]], [[annotation]]), while unlabelled text, images, audio and video are abundant.

**Why it works.** To predict well, the model must learn structure: grammar and facts for text, edges and objects for images. The useful by-product is a good [[representation]] that can be reused for many tasks, often after a short [[fine-tuning|fine-tuning]] with few labels ([[few-labels]], [[transfer]]).

**Where it sits.** Supervised learning needs a human label for every example. [[unsupervised|Unsupervised learning]] looks for structure without any target, such as clusters. Self-supervised learning is a middle way: it uses prediction targets, but makes them itself. Large language models are self-supervised: [[pretraining]] is exactly this.

**What it is not.** It is not magic knowledge from nothing. The model learns what the data and the task reward, and the biases in the data come along too.

**How to think about it.** The pretext task is a means. Choose a task so hard that solving it requires the understanding you want, and easy enough to learn. Yann LeCun's well-known image: if intelligence were a cake, self-supervised learning would be the cake, supervised learning the icing and reinforcement learning the cherry, since most of what is learned is learned from the raw structure of the world.

?? Why is self-supervised learning useful when labels are expensive?
- It needs no data.
- *The training targets come from the data itself, so huge amounts of unlabelled data can be used.
- It makes labels cheaper to print.
- It only works on small sets.
>> Automatic targets remove the labelling bottleneck.

## 3
**Building masked examples, by hand.** Take the sentence "The bank approved the loan". Following BERT, choose about 15% of tokens to predict. Suppose we pick "approved".

Of the chosen tokens, BERT replaced 80% with a `[MASK]` symbol, 10% with a random word and left 10% unchanged. (The odd mix stops the model relying on the mask symbol, which never appears when the model is used later.)

| Input shown to the model | Target |
|---|---|
| The bank `[MASK]` the loan | approved |

The model outputs a probability for every word in its vocabulary. If it gives "approved" 0.30 and "rejected" 0.25, the loss is $-\ln 0.30 \approx 1.20$. Training pushes that probability up. From context ("bank", "loan"), good guesses are "approved", "denied", "rejected", "refused". The model learns that these words appear in such places.

**Counting free labels.** A book of 100,000 words gives, at 15% masking, about 15,000 prediction targets, without anyone doing any work. A web-scale text of a trillion tokens gives 150 billion targets in one pass.

**Images.** In masked autoencoders (He and colleagues, 2022) the picture is cut into 16 by 16 patches and 75% are hidden. A 224 by 224 image has $14 \times 14 = 196$ patches; hiding 75% leaves 49 visible. The model must paint in the other 147 from the 49. Such heavy masking forces it to learn what objects look like, since neighbouring pixels alone cannot fill big gaps.

**Contrastive version.** Two crops of the same dog should have similar vectors; a crop of a car should be far away. The score compares cosine similarity ([[similarity]]) between pairs.

?? A 224 by 224 image is cut into 16 by 16 patches. How many patches are there?
- 16
- 49
- *196
- 224
>> 224 / 16 = 14 patches along each side, and 14 × 14 = 196.

## 4
```python
# Masked language modelling loss (simplified)
import torch, torch.nn.functional as F
def mlm_batch(ids, mask_id, vocab, p=0.15):
    labels = ids.clone()
    chosen = torch.rand(ids.shape) < p
    labels[~chosen] = -100                       # ignore unchosen positions in the loss
    r = torch.rand(ids.shape)
    ids = ids.clone()
    ids[chosen & (r < 0.8)] = mask_id            # 80%: [MASK]
    rand = torch.randint(0, vocab, ids.shape)
    swap = chosen & (r >= 0.8) & (r < 0.9)       # 10%: random token
    ids[swap] = rand[swap]                       # remaining 10%: unchanged
    return ids, labels
# logits = model(ids); loss = F.cross_entropy(logits.view(-1, vocab), labels.view(-1), ignore_index=-100)
```

**Families of methods.**

| Family | Example | Idea |
|---|---|---|
| Predict next | GPT | Autoregressive prediction ([[next-token]]) |
| Predict masked | BERT, MAE | Fill in hidden parts |
| Contrast | SimCLR, MoCo, CLIP | Pull matching pairs together, push others apart |
| Self-distillation | DINO, BYOL | A student matches a slowly moving teacher, no negatives needed |
| Predict in latent space | JEPA family | Predict a representation of the hidden part, not its pixels |
| Audio | wav2vec 2.0 | Mask speech segments and pick the right one from alternatives |

**Practical points.**

- **Scale**: data, model size and training time all matter; these methods tend to need a lot of each.
- **Evaluate with probes**: freeze the model, train a simple classifier on its features using a small labelled set ([[probing]]), or fine-tune on a downstream task.
- **Augmentations and masks** define what is learned; test choices ([[augmentation]]).
- **Collapse**: in non-contrastive methods the model may output the same vector for everything; tricks (centering, stop-gradient, variance terms) prevent it.
- **Data quality** still matters: duplicates, toxic or private text and benchmark leaks ([[dedup]], [[contamination]]).

**Failure modes.** A pretext task that can be solved with a shortcut (colour histograms, JPEG artefacts), giving features that do not help real tasks; representations that carry social biases from the data; and memorisation of rare training items ([[memorisation]]).

?? Why does BERT sometimes leave a chosen token unchanged or swap it for a random one?
- By accident.
- *So the model cannot rely on seeing the mask symbol, which does not appear when the model is used later.
- To make the loss smaller.
- To hide the labels.
>> Mixed corruption makes the model attend to every token, not only the masked ones.

## 5
**Language.** Self-supervision beat supervised pretraining in language first. Word vectors (Mikolov and colleagues, 2013) learned meaning from which words appear near which. GPT (2018) and BERT (2018) used the transformer for next-word and masked-word prediction, and the GPT line scaled this into today's chat models ([[language-model]], [[pretraining]]).

**Vision.** Progress was slower. SimCLR (Chen and colleagues, 2020), MoCo (He and colleagues, 2020) and DINO (Caron and colleagues, 2021) learned strong features from unlabelled images, and masked autoencoders (He and colleagues, 2022) brought the masking idea to vision. DINOv2 (Oquab and colleagues, 2023) produced general-purpose features that work on many tasks with little or no tuning. CLIP (Radford and colleagues, 2021) used naturally paired image and caption text as free supervision ([[clip]], [[multimodal]]).

**Prediction in a learned space.** LeCun (2022) argued for architectures that predict in an abstract representation space rather than pixel by pixel, since much of the detail in video is unpredictable and irrelevant. Joint-embedding predictive architectures, such as I-JEPA (Assran and colleagues, 2023) and V-JEPA (Bardes and colleagues, 2024), follow this idea for images and video ([[world-models]]).

**Physical world.** Large video and robot datasets could give models an understanding of objects, motion and cause. Whether self-supervised video models learn intuitive physics reliably is under test ([[robotics]]).

**Limits and questions.** Self-supervised features can still carry bias and spurious cues. There is debate on whether predicting the next token is enough for reasoning and planning, and how far the approach goes when public text runs short ([[synthetic-data]], [[scaling]]). Another line asks which pretext tasks give representations that transfer best, and why.

Open: the right pretext task for video, action and the physical world; how to evaluate representations without depending on narrow benchmarks; and how to learn as much from as little data as a child does.

?? What does the JEPA idea propose instead of predicting every pixel of the missing part?
- Predicting only the colour.
- *Predicting an abstract representation of the missing part, ignoring unpredictable detail.
- Predicting the filename.
- Predicting nothing.
>> Predicting in a learned space avoids spending effort on details that cannot be known or do not matter.

@@ dataloaders
say: Data loaders read, decode and batch training examples in parallel, so the expensive chips never wait for data.
mixup: A fast GPU does not guarantee fast training. Often the chip sits idle waiting for the next batch because the data pipeline is slower than the model. Training speed is set by the slowest stage, and it is often the input pipeline.
real: In 2018 NVIDIA released DALI, the Data Loading Library, to move parts of the image-loading pipeline, such as decoding JPEG files and resizing, from the CPU onto the GPU. The reason was that on machines with many GPUs the processors could not prepare images fast enough to keep the GPUs fed. The episode is a standard illustration that moving data can limit training speed as much as the arithmetic does.

## 1
Think of a chef in a restaurant kitchen who can cook a dish in one minute. If a helper brings ingredients every three minutes, the chef cooks for one minute and waits for two. The costly, fast chef is idle most of the time.

A better kitchen has several helpers who wash, chop and weigh ingredients ahead of time, and lay the next dish's ingredients on the counter before the chef finishes the last one. The chef never waits.

A **data loader** is that team of helpers for a training run. It reads examples from storage, prepares them (decodes photos, fixes sizes), groups them into **batches**, and has the next batch ready before the chip has finished the current one.

?? What problem does a data loader prevent?
- The chip running too fast.
- *The expensive chip sitting idle waiting for its next batch.
- Too many ingredients.
- Colours being wrong.
>> The loader prepares batches ahead so computing never has to wait.

## 2
A **data loader** feeds examples to a model during training. Its work has stages:

1. **Read** the raw data from files or the network ([[files]]).
2. **Decode** it: turn compressed JPEG bytes into pixel arrays, or text into tokens.
3. **Transform** it: resize, crop, [[augmentation|augment]], normalise.
4. **Shuffle**: randomise the order each pass (**epoch**), so the model does not learn the order.
5. **Batch**: stack many examples into one block of numbers.
6. **Transfer** the batch to the GPU.

To keep up, these stages run **in parallel** with each other and with the GPU's work ([[parallelism]]). While the GPU trains on batch 5, several worker processes are already preparing batches 6, 7 and 8, held in a buffer. This is called **prefetching**.

**Why it matters.** GPUs are expensive. If a chip that costs tens of thousands of dollars waits for data half the time, half your money is wasted and your experiments take twice as long. As models and chips get faster, the input pipeline becomes the bottleneck more often.

**What it is not.** It is not the model and not the dataset. It sits between them: a dataset says "example number $i$ is this", and a data loader decides how to fetch many of them quickly and in what order.

**How to think about it.** Training is a pipeline, like a factory line. Its speed is the speed of the slowest stage. The data loader is the part of the line that turns storage into ready-to-use batches. Everything else about training speed (bigger chips, [[mixed-precision]], [[data-parallel|many GPUs]]) is wasted if the line starves. At large scale the same issue appears as reading from storage faster than one machine can ([[sharding]]) and packing text efficiently ([[packing]]).

?? What is prefetching?
- Deleting old batches.
- *Preparing upcoming batches in the background while the GPU works on the current one.
- Training twice.
- Skipping the shuffle.
>> Overlapping preparation with computation hides the cost of loading.

## 3
**Do the sums: how many workers?** Training an image classifier. The GPU processes a batch of 256 images in 50 ms. That needs

$$256 / 0.050 = 5{,}120 \text{ images per second.}$$

One CPU core takes about 4 ms to decode, crop and flip one image, so one core makes $1000/4 = 250$ images per second.

Cores needed: $5{,}120 / 250 \approx 20.5$, so **21 workers** just to keep up. With only 4 workers: $4 \times 250 = 1{,}000$ images per second, so the GPU is busy only $1{,}000 / 5{,}120 \approx 20\%$ of the time. A job planned for 10 hours would take about 50.

**Where could we save?**

- Cheaper formats: smaller images, or pre-resized copies, cutting decode time from 4 ms to 2 ms halves the cores needed.
- Decoding on the GPU (as in DALI).
- Caching decoded images in memory when they fit.

**Timeline of prefetching.**

| Time (ms) | GPU | Workers |
|---|---|---|
| 0 to 50 | Train batch 1 | Prepare batches 2, 3, 4 |
| 50 to 100 | Train batch 2 (ready) | Prepare batches 5, 6 |
| 100 to 150 | Train batch 3 (ready) | Prepare batch 7 and so on |

As long as the workers produce at least 5,120 images a second, the GPU never waits.

**Checking.** If GPU utilisation shows 40% and the data loader's queue is empty, the loader is the bottleneck. If the queue is always full, it is not.

?? A GPU needs 5,120 images a second and one CPU core makes 250 a second. About how many cores are needed?
- 5
- 10
- *21
- 5,120
>> 5,120 divided by 250 is about 20.5, so 21 workers.

## 4
```python
import torch
from PIL import Image
from torch.utils.data import DataLoader, Dataset

class Photos(Dataset):
    def __init__(self, paths, labels, tf): self.paths, self.labels, self.tf = paths, labels, tf
    def __len__(self): return len(self.paths)
    def __getitem__(self, i):
        img = Image.open(self.paths[i]).convert("RGB")      # read + decode
        return self.tf(img), self.labels[i]                  # transform

loader = DataLoader(Photos(paths, labels, train_tf),
                    batch_size=256, shuffle=True,
                    num_workers=16, pin_memory=True,
                    prefetch_factor=4, persistent_workers=True, drop_last=True)
for x, y in loader:
    x, y = x.cuda(non_blocking=True), y.cuda(non_blocking=True)
    ...
```

**What the settings do.**

| Setting | Effect |
|---|---|
| `num_workers` | Number of parallel worker processes; start near the number of free CPU cores |
| `pin_memory` | Uses page-locked memory so copies to the GPU are faster and can overlap computing |
| `prefetch_factor` | Batches each worker prepares in advance |
| `persistent_workers` | Keeps workers alive between epochs, avoiding start-up costs |
| `non_blocking` copies | Lets the copy overlap with compute |

**Finding the bottleneck.** Use the profiler ([[profiling]]). Look at GPU utilisation (`nvidia-smi`), the time spent waiting for the next batch, and CPU use. Typical causes of a stall: too few workers; slow storage or a network file system with many small files; heavy augmentation on CPU; expensive decoding; too small a batch buffer.

**Typical fixes.**

- **Bundle small files** into large shards that are read sequentially ([[sharding]], [[data-formats]]).
- **Use a binary, columnar or memory-mapped format** (Parquet, Arrow, WebDataset tar files, memory-mapped token arrays).
- **Move work to the GPU**: DALI, or GPU-based augmentation.
- **Cache** decoded or pre-processed data on fast local disk.
- **Use faster decoders** or lower-resolution images where acceptable.
- **Keep randomness reproducible**: seed workers separately, otherwise they may all apply the same "random" crop ([[reproducible]], [[determinism]]).

**Failure modes.** Workers using too much memory (each holds copies of big lists in memory); a deadlock from badly closed workers; a data loader that quietly yields the same order every epoch; reading the whole dataset into memory on every node; and a bad file that crashes a long run at hour 40 (handle errors, log paths).

**For language models.** Text is tokenised ahead of time, stored as arrays of integers, and cut into fixed-length blocks, often packed so no space is wasted ([[tokeniser]], [[packing]]). The loader must resume exactly where it stopped after a crash ([[checkpoints]]).

?? Why do workers each need their own random seed?
- Seeds make code run faster.
- *Otherwise several workers might apply the same "random" augmentations in the same order.
- Seeds hide errors.
- Workers cannot use random numbers.
>> Different seeds give different random changes per worker, which is the whole point of augmentation.

## 5
**Measured stalls.** Mohan and colleagues (2021) analysed many deep-learning training jobs and found that data stalls, time spent waiting on fetching and preprocessing, were a significant part of training time, even on strong hardware, and proposed caching and coordination methods to reduce them. As accelerators have become faster, the share of time in the data pipeline has risen unless the pipeline is redesigned.

**New data, bigger problems.** Training on trillions of tokens or on long video requires streaming from object storage across many machines. Libraries such as WebDataset, MosaicML's Streaming, Hugging Face Datasets and tf.data support sharded, resumable, deterministic streaming ([[sharding]]). Challenges include shuffling data that does not fit in memory (shard-level plus buffer shuffling is only approximately random), resuming exactly after a failure on a different number of machines, and mixing sources in fixed proportions ([[data-mix]]).

**Co-design.** Hardware and software are changing: chips with built-in JPEG decoders, GPUs reading directly from storage, and compilers that fuse pipeline stages ([[gpu]], [[compilers]]). Researchers study whether better data selection can reduce what must be loaded at all: choosing the most useful examples makes each batch worth more ([[data-filtering]]).

**Multimodal and agents.** Video, audio and documents with images need heavy decoding; loading is now a large part of the cost of building multimodal models ([[multimodal]], [[doc-parsing]]). Reinforcement learning with environments or agents adds a different loader problem: generating experience, such as running thousands of simulated episodes or code executions, fast enough to keep the learner busy ([[rl-agents]], [[sim-tests]]).

**Scientific questions.** Order and mixing of data affect what models learn, and loaders determine them. Studies on curriculum, data ordering and "annealing" on high-quality data at the end of training show real effects, but there is little theory.

Open: loading data fast enough for ever larger multimodal training, doing shuffling that is both cheap and statistically sound at huge scale, and deciding which examples are worth loading at all.

?? What did Mohan and colleagues (2021) find about training jobs?
- Data loading never matters.
- *Time spent waiting on fetching and preprocessing data was a significant share of training time.
- GPUs are always the bottleneck.
- Caching makes training slower.
>> Input pipelines can be a major hidden cost, so measuring stalls matters.

@@ sharding
say: Sharding splits a huge dataset into many files, called shards, so that hundreds of machines can read different parts at the same time.
mixup: Sharding is not just chopping data into pieces. Shards need to be the right size, mixed well and readable in order, or you get slow storage, unbalanced machines and training data that is not properly shuffled.
real: LAION-5B, released in 2022 by the LAION group (Schuhmann and colleagues), is a public collection of about 5.85 billion pairs of web image links and captions, used to train open image-and-text models. The list itself is distributed as many files of metadata, and users download the pictures with tools such as img2dataset, which packs them into numbered tar files in the WebDataset layout so that training jobs can stream them in parallel.

## 1
Imagine a library that holds one enormous scroll with every book ever written glued end to end. A thousand readers want to read at the same time. They would queue for the single scroll, and only one could read it at once.

Now cut the scroll into a thousand chapters, each in its own folder. Every reader takes a different folder and everyone reads at once.

**Sharding** does this for training data. A dataset of billions of examples is cut into many files, called **shards**. Each machine is given its own shards to read, so nobody waits, and the whole dataset is read many times faster.

?? Why is one huge file hard for many machines to read?
- Large files cannot be opened.
- *Every machine would compete for the same file and wait in line, instead of reading different parts at once.
- Large files are always corrupted.
- Machines cannot read files.
>> Splitting the data lets many readers work in parallel without queuing.

## 2
A **shard** is one piece of a dataset, stored as its own file. **Sharding** means splitting a dataset into many shards so that many workers can read them in parallel.

**What good shards look like.**

- **Sized sensibly**: roughly 100 MB to a few GB each. Too small, and the system drowns in the cost of opening millions of files; too big, and it is hard to balance work or to shuffle.
- **Sequential inside**: examples are stored one after another, so reading is a fast stream rather than many random lookups.
- **Self-contained**: each shard can be read alone, and has an index or a known format ([[data-formats]]).
- **Numbered**: so workers can be assigned shards by a simple rule, such as shard $i$ goes to worker $i \bmod N$.

**How training uses them.** With $N$ workers, each takes a different subset of shards. Each worker's [[dataloaders|data loader]] streams its shards, shuffles within a buffer, and builds batches. Together the workers see each example once per pass, in a randomised order ([[data-parallel]]).

**Why it matters.** At scale, storage speed and file count become real limits. Reading ten million tiny image files from a network drive can be slower than the training itself. A thousand big shards read in sequence are much faster and kinder to storage.

**What it is not.** It is not the same as database sharding, where rows are split across servers by key, though the logic is related: spread data so that work can be spread.

**How to think about it.** Sharding turns "read this dataset" into many independent, equal jobs. It rests on [[files|file storage]] that supports fast reads, and on [[parallelism]]. For AI, it links the data pipeline to distributed training: no matter how many GPUs you have, the data must arrive at the pace they need ([[sharding|shards]] feed [[dataloaders]], which feed GPUs).

?? Why are shards of 100 MB to a few GB preferred to millions of tiny files?
- Tiny files are illegal.
- *Opening and tracking huge numbers of small files is slow, and big sequential reads are fast.
- Large shards never fail.
- Tiny files cannot hold images.
>> Per-file overhead dominates with small files; sequential reading of larger ones is efficient.

## 3
**Planning shards, by hand.** A dataset of 1,280,000 images, averaging 110 KB each.

**Total size**: $1{,}280{,}000 \times 110\text{ KB} \approx 140{,}800{,}000\text{ KB} \approx 141$ GB.

**Shard size target**: 1 GB each. Number of shards: about $141$. To make assignment easy with 8 workers, use 144 shards (a multiple of 8), each about 0.98 GB and about 8,900 images.

**Assignment**: worker $w$ (0 to 7) reads shards $w, w+8, w+16, \ldots$: that is $144/8 = 18$ shards each. Each worker handles about 160,000 images per pass.

**Shuffling in two layers.**

1. Shuffle the **order of shards** each epoch, so workers see different shards first each time.
2. Keep a **buffer** of, say, 10,000 examples in memory; pick randomly from it as new ones stream in.

Is this as good as a full shuffle? Not quite: two examples that sit in the same shard stay near each other in time. To reduce the effect, shuffle examples **before** writing them into shards, once, so each shard is already a random mix.

**Why pre-shuffle matters.** Suppose the data was collected by category, so shard 1 is all cats and shard 2 all dogs. A worker reading shard 1 sees 8,900 cats in a row; the model's updates swing towards "everything is a cat". Writing shards from a shuffled list avoids this.

**Reading speed.** At 1 GB per shard and storage delivering 200 MB per second per reader, one shard takes 5 seconds, and 8 readers in parallel take the whole dataset in $144 \times 5 / 8 = 90$ seconds of read time per pass.

?? With 144 shards and 8 workers, how many shards does each worker read?
- 8
- *18
- 144
- 1,152
>> 144 divided by 8 equals 18.

## 4
```python
# Writing shards with WebDataset
import webdataset as wds
with wds.ShardWriter("data/train-%06d.tar", maxsize=1e9, maxcount=10_000) as sink:
    for i, (img_bytes, label) in enumerate(shuffled_examples):
        sink.write({"__key__": f"{i:09d}", "jpg": img_bytes, "cls": label})

# Reading them: shards split across workers and nodes, then shuffled in a buffer
ds = (wds.WebDataset("data/train-{000000..000143}.tar",
                     nodesplitter=wds.split_by_node, shardshuffle=True)
      .shuffle(10_000).decode("pil").to_tuple("jpg", "cls").map_tuple(tf, int))
loader = wds.WebLoader(ds, batch_size=256, num_workers=8)
```

**Common formats and tools.**

| Format or tool | Use |
|---|---|
| WebDataset (tar shards) | Images, audio, mixed samples; easy streaming |
| Parquet and Arrow | Columnar tables, text, features ([[data-formats]]) |
| TFRecord | TensorFlow pipelines |
| MosaicML Streaming (MDS), Energon | Deterministic, resumable streaming across nodes |
| Hugging Face Datasets | Arrow-backed, memory-mapped, can stream from the Hub |
| Memory-mapped token arrays | Language model training; fast random access to tokens |
| Object storage (S3, GCS, Azure Blob) | Where shards live; high throughput, high latency per request |

**Design choices.**

- **Shard count should exceed the number of readers** by a good margin (at least several per worker), or some workers sit idle.
- **Make shard counts divisible** by the number of workers, or handle remainders explicitly.
- **Record metadata** (shard list, checksums, counts, source, version) alongside ([[metadata]], [[data-versioning]]).
- **Resume exactly**: store position in each shard, so after a crash training can continue without repeating or skipping data ([[checkpoints]]).
- **Parallel reads from object storage**: use many concurrent requests; fetch ahead.
- **Local caching**: copy shards to local SSD once and reuse.

**Failure modes.** Shards of very different size, so some workers finish early; leftover data that does not fill a final batch, creating different counts per worker and a hang in synchronised training; poor shuffling that leaves the data order tied to its source; corrupted shards that kill a run late; and a changed shard list that breaks reproducibility ([[reproducible]]).

**Duplicates and leakage.** Remember to deduplicate and split train and test before sharding, not after ([[dedup]], [[leakage]]).

?? Why should the number of shards be well above the number of readers?
- To use more disk.
- *So work can be spread evenly; with too few shards some readers have nothing to do.
- Because shards are free.
- It makes images smaller.
>> More shards than workers allows an even, flexible split.

## 5
**Scale.** Datasets such as The Pile (Gao and colleagues, 2020), at 825 GiB of English text from many sources, and LAION-5B (Schuhmann and colleagues, 2022) show how public data is shared as many files and metadata. Large language model training uses trillions of tokens, kept as sharded arrays of token ids and streamed by thousands of accelerators at once ([[data-mix]], [[web-text]]).

**Streaming formats.** Libraries such as WebDataset (Breuel), Mosaic's Streaming and similar tools have made it possible to train directly from object storage without copying the entire dataset to every machine. They tackle elasticity: when the number of GPUs changes mid-run, the shard assignment must change without repeating or dropping examples, and shuffling must stay statistically sound.

**Mixed and evolving data.** Multimodal data mixes text, images, audio and video, each with different sizes and costs. Shards must hold interleaved or linked samples, and formats are still evolving to store them with fast random access and efficient compression ([[multimodal]], [[doc-parsing]]). Data is also filtered, deduplicated and re-weighted during a run, so shards need to be rebuilt or indexed rather than fixed for ever ([[data-filtering]]).

**Shuffling and learning.** Approximate shuffling can alter training. Studies of data order in language models find that ordering effects exist, though they are usually smaller than the effect of what data is included; researchers disagree on how careful shuffling must be at huge scale. Reproducing an exact data order across restarts and machine counts is a real engineering feature ([[determinism]]).

**Governance.** Sharded datasets are also where one tracks provenance, licences and removal requests. Deleting a person's data from billions of items spread over thousands of shards, and recording that it was done, is hard ([[data-governance]], [[unlearning]], [[copyright]]).

Open: formats that serve text, images and video from one store with fast random and streaming access; deterministic, elastic loading at the scale of tens of thousands of chips; and practical ways to remove or update data in published, sharded corpora.

?? What practical problem does elastic streaming solve?
- It makes images prettier.
- *It lets the number of GPUs change during a run without repeating or dropping examples.
- It removes the need for storage.
- It stops shuffling.
>> Assignments of shards to workers must be re-planned while keeping each example seen exactly once per pass.

@@ activation
say: The activation function is the bend a neuron applies to its total before passing it on, and without it, stacking layers would add nothing.
mixup: A network with no activation functions, however deep, is just one big straight-line (linear) function. The nonlinear bend between layers is what lets depth do anything. Also, the activation is applied to each neuron's total, and it is not the same as the activations (the values) that flow through a network.
real: In the 2012 paper that introduced AlexNet, Krizhevsky, Sutskever and Hinton used the rectified linear unit, ReLU, in place of the older tanh function. They reported that a four-layer convolutional network with ReLUs reached 25 per cent training error on the CIFAR-10 image set about six times faster than the same network with tanh. ReLU became the default activation for deep networks for most of the following decade.

## 1
Picture a light dimmer that only works in a straight line: turn it twice as far and you get twice as much light. Connect ten of these in a row and you still just have a bigger dimmer. A chain of straight-line things is still a straight line.

Now picture a switch that does something different: below a certain level it stays off, above it, it lets the signal through. That is a **bend**. Put bends between the parts of a chain and the chain can make curves, corners and complicated shapes.

In a neural network, each neuron adds up its inputs and then bends the total with a small fixed rule. That rule is the **activation function**. It is the reason a network can learn more than straight lines.

?? What would a network with no bends between its layers amount to?
- A very powerful network.
- *Just one straight-line calculation, however many layers it had.
- A network that cannot start.
- A network with no inputs.
>> Without the bend, layers collapse into one linear step.

## 2
A neuron computes a weighted total of its inputs, $z = w \cdot x + b$ ([[neuron]]), and then applies an **activation function** $f$ to get its output $a = f(z)$.

**Common choices.**

- **Sigmoid** $\sigma(z) = 1/(1 + e^{-z})$: squashes any number into 0 to 1; useful for probabilities at the output ([[sigmoid]]).
- **Tanh**: like sigmoid but from $-1$ to $1$.
- **ReLU** (rectified linear unit) $f(z) = \max(0, z)$: zero for negative inputs, the same value for positive ones. Simple and fast.
- **GELU, SiLU (Swish)**: smooth relatives of ReLU, used in many modern transformers.
- **Softmax**: turns a list of scores into probabilities that add to 1, used at the output for choosing between classes ([[softmax]]).

**Why it matters.** Stack two straight-line layers and you get one straight-line layer: $W_2(W_1 x) = (W_2 W_1)x$. Put a bend between them and the combination can do things no single line can. With enough neurons, one hidden layer of bends can approximate almost any smooth function ([[universal-approx]]).

**What it is not.** It is not learned in the usual sense: the shape is chosen by the designer, and the learning happens in the weights ([[parameters]]). And it is not the same word as the "activations" that flow through the network, the numbers each layer outputs, which are also stored in memory during training ([[activation-memory]]).

**How to think about it.** Each layer does a straight-line step (a [[matrix]] multiplication), then a bend. Depth gives many such bends in sequence, so simple pieces compose into complex shapes ([[layer]], [[network]]). The choice of bend also affects whether learning signals flow back through the network ([[backprop]], [[vanishing]]). ReLU's gradient is exactly 1 for positive inputs, which keeps signals alive over many layers.

?? What does ReLU do to a negative input?
- Doubles it.
- *Turns it into zero.
- Makes it positive.
- Leaves it unchanged.
>> ReLU is max(0, z), so negative totals become 0.

## 3
**Why the bend matters, with numbers.** Two layers, one input, no activation:

- Layer 1: $h = 2x$.
- Layer 2: $y = 3h$.

Then $y = 6x$, one straight line. With a ReLU in the middle and a bias:

- Layer 1: $h = \text{ReLU}(x - 1)$.
- Layer 2: $y = 3h$.

| $x$ | $x - 1$ | $h = \text{ReLU}$ | $y = 3h$ |
|---|---|---|---|
| 0 | $-1$ | 0 | 0 |
| 1 | 0 | 0 | 0 |
| 2 | 1 | 1 | 3 |
| 3 | 2 | 2 | 6 |

The output is flat until $x = 1$, then rises steadily: a bend, which no single straight line can produce.

**XOR: a classic need for a bend.** Points: (0,0) and (1,1) are class 0; (0,1) and (1,0) are class 1. No single straight line separates them. One working solution uses two ReLU neurons: $h_1 = \text{ReLU}(x_1 + x_2)$ and $h_2 = \text{ReLU}(x_1 + x_2 - 1)$, with output $y = h_1 - 2h_2$:

| $(x_1, x_2)$ | $h_1$ | $h_2$ | $y = h_1 - 2h_2$ |
|---|---|---|---|
| (0,0) | 0 | 0 | 0 |
| (0,1) | 1 | 0 | 1 |
| (1,0) | 1 | 0 | 1 |
| (1,1) | 2 | 1 | 0 |

Correct on all four. Minsky and Papert (1969) pointed out that a single-layer perceptron cannot do XOR; a hidden layer with a bend can.

**The gradient (slope) matters.**

- Sigmoid's slope is at most 0.25. Through ten layers, signals shrink by up to $0.25^{10} \approx 10^{-6}$: the **vanishing gradient** problem.
- ReLU's slope is 1 where it is active, 0 where it is off, so signals do not shrink along active paths.

?? In the XOR example, what is the output for input (1,1)?
- 2
- 1
- *0
- $-1$
>> h1 = 2, h2 = 1, so y = 2 − 2×1 = 0.

## 4
```python
import torch, torch.nn as nn, torch.nn.functional as F
x = torch.linspace(-3, 3, 7)
print(F.relu(x))            # tensor([0., 0., 0., 0., 1., 2., 3.])
print(torch.sigmoid(x))     # between 0 and 1
print(F.gelu(x))            # smooth, small dip below zero
mlp = nn.Sequential(nn.Linear(784, 128), nn.ReLU(), nn.Linear(128, 10))
```

**Choosing an activation.**

| Function | Range | Notes |
|---|---|---|
| Sigmoid | 0 to 1 | Output for yes/no probabilities; poor in deep hidden layers (saturates, slope under 0.25) |
| Tanh | -1 to 1 | Zero-centred; still saturates; used in recurrent units ([[lstm]]) |
| ReLU | 0 to infinity | Fast, default for many vision models; can "die" (stuck at zero) |
| Leaky ReLU | -inf to inf | Small slope for negatives; avoids dying |
| GELU | about -0.17 to inf | Smooth; used in BERT and GPT-2 |
| SiLU/Swish | about -0.28 to inf | $z\,\sigma(z)$; common in modern convolutional networks and language models |
| SwiGLU | n/a | A gated form: one projection controls another; used in many recent language models ([[ffn]]) |
| Softmax | 0 to 1, sums to 1 | Output layer for classes; also inside attention |

**Practical habits.**

- Use the **default for the architecture** (ReLU for plain convolutional nets, GELU or SwiGLU in transformers) unless you have a reason.
- Match **initialisation** to the activation, such as He initialisation for ReLU ([[initialisation]]).
- Use the right **output activation and loss**: sigmoid with binary cross-entropy, softmax with cross-entropy ([[cross-entropy]], [[loss]]). Many libraries expect raw scores ("logits") and apply the activation inside the loss for numerical stability.
- Watch for **dead neurons**: if a layer's outputs are almost all zero, check learning rate and initialisation ([[debugging-nets]]).
- Combine with [[normalisation]] and [[residual|residual connections]], which make deep stacks train.

**Failure modes.** Saturation (sigmoid or tanh stuck at flat ends so learning stops), dying ReLU (a large negative bias, or a too-large learning rate, leaves a neuron always zero), exploding values in unnormalised deep stacks, and applying softmax twice by mistake.

**Memory.** The values coming out of each activation function must be stored for the backward pass, and this takes much of training memory ([[activation-memory]], [[grad-checkpointing]]).

?? Why do many libraries ask for raw scores rather than applying softmax before the loss?
- Softmax is illegal.
- *The loss function applies the activation internally in a numerically stable way.
- Raw scores are more accurate to read.
- It saves no memory.
>> Combining softmax and the loss avoids overflow and rounding problems.

## 5
**History.** The sigmoid was the standard in early networks, linked to the idea of a neuron firing or not. Glorot and Bengio (2010) analysed how the choice and initialisation affect training of deep networks. Nair and Hinton (2010) and Glorot, Bordes and Bengio (2011) showed that ReLUs work well, and Krizhevsky and colleagues (2012) made them the norm in deep image models.

**Smooth and gated variants.** Hendrycks and Gimpel (2016) proposed GELU, which weights an input by how likely it is to be larger than other inputs under a Gaussian. Ramachandran, Zoph and Le (2017) used automated search to discover Swish (SiLU), $z\,\sigma(z)$. Shazeer (2020) tested gated variants of the feed-forward layer in transformers and found that gated forms such as SwiGLU gave better results at the same cost; they have since appeared in many large language models ([[ffn]], [[transformer]]). Results often differ by small amounts, and explanations are often after the fact.

**Theory.** Cybenko (1989) and Hornik and colleagues (1989) showed that networks with one hidden layer and a suitable bend can approximate any continuous function on a bounded region, given enough neurons ([[universal-approx]]). Montufar and colleagues (2014) showed that deep ReLU networks can carve the input into exponentially more linear pieces than shallow ones of similar size, one reason depth helps. Why particular activations train better in practice, however, is still only partly understood.

**Beyond fixed bends.** Kolmogorov-Arnold networks (Liu and colleagues, 2024) put learnable curves on the connections instead of fixed bends on the neurons, and the idea has attracted both interest and criticism. Mixture-of-experts layers act as a bend of another kind, sending each token down a different path ([[moe]]). Efficiency matters too: activation functions must run fast on hardware, and compilers fuse them with neighbouring operations ([[compilers]], [[kernels]]).

**Scientific questions.** Different activations change what features networks use, how sparse the internal patterns are, and how easily they can be interpreted ([[interpretability]], [[superposition]]).

Open: whether any activation is truly better at scale or just better tuned, how activation choice interacts with optimiser and normalisation, and whether learnable or adaptive nonlinearity gives real gains.

?? What did Shazeer (2020) report about gated feed-forward layers in transformers?
- They made models smaller and worse.
- *Gated variants such as SwiGLU performed better than the standard form at similar cost.
- They only worked for images.
- They removed the need for training.
>> A gated bend gave better quality, and was widely adopted.

@@ layer
say: A layer is many neurons working side by side on the same input; mathematically it is one matrix multiplication followed by one bend.
mixup: A layer is not a single neuron and not the whole network. Also, adding layers is not always better: depth helps only if the network can still be trained, which needed tricks like residual connections and normalisation to achieve.
real: In the 2015 ImageNet competition, a team from Microsoft Research led by Kaiming He entered ResNet, a network of 152 layers, about eight times deeper than the 19-layer VGG networks that were among the best entries in 2014. An ensemble of such networks reached 3.57 per cent top-5 error, better than the level reported for human annotators in an earlier study. The key was the residual connection, a shortcut that lets each layer learn a small correction, which made very deep networks trainable.

## 1
Imagine a row of judges at a talent show. Each judge watches the same performance, but looks for something different: one for rhythm, one for voice, one for stage presence. Each gives a score. Together, their scores make a short report about the performance.

A **layer** in a neural network is a row of such judges, called neurons. They all look at the same input, each with its own point of view, and each gives one number. The list of those numbers is the layer's output, and it becomes the input to the next row of judges.

Stack several layers and each row builds on the last: the early ones notice simple things, and later ones put the simple things together into richer ideas.

?? In the talent show, what does the whole row of judges produce?
- A single winner.
- *A list of scores, one from each judge, which becomes the next row's input.
- The performance itself.
- Nothing.
>> A layer turns an input into a list of numbers, one per neuron.

## 2
A **layer** is a group of neurons that all receive the same inputs. Each neuron has its own weights and bias, computes a weighted total, and bends it with an activation ([[neuron]], [[activation]]). In one formula:

$$a = f(Wx + b)$$

Here $x$ is the input [[vector]], $W$ is a [[matrix]] whose rows are the weights of each neuron, $b$ holds the biases, and $f$ is the activation applied to every entry. A layer with 3 inputs and 2 neurons has a $2 \times 3$ matrix and 2 biases: 8 numbers to learn.

**Why view it as a matrix.** Doing a whole layer at once is a single matrix multiplication, which computers, especially GPUs, are very good at ([[gpu]]). A batch of inputs becomes a matrix too, so many examples are handled in one go.

**Kinds of layer.**

- **Dense (fully connected)**: every neuron sees every input.
- **Convolutional**: each neuron sees a small patch and the same weights are reused across the picture ([[convolution]]).
- **Attention**: tokens mix information with each other ([[attention]]).
- **Normalisation, pooling, embedding** layers do specialised jobs ([[normalisation]], [[pooling]], [[embedding]]).

**Names.** The first layer that receives data is the **input**, the last gives the answer (the **output**), and those in between are **hidden**. A network with several hidden layers is **deep**, hence "deep learning" ([[network]]).

**What it is not.** It is not the same as a neuron, nor a guarantee of meaning: what each layer "does" is learned, not designed.

**How to think about it.** Each layer re-describes its input in a new way. The first re-description may be crude, the next less so. By the end the data has been turned into a form in which the task is easy: this is the [[representation]] idea. The number of layers (depth) and neurons per layer (width) are design choices ([[hyperparameters]]). Modern models stack dozens to hundreds of layers, and researchers study what different layers hold.

?? A layer has 3 inputs and 2 neurons. How many weights does its matrix hold?
- 2
- 3
- *6
- 8
>> The matrix is 2 by 3, so it has 6 weights (plus 2 biases).

## 3
**One layer by hand.** Input $x = (1, 2, 3)$. Two neurons:

- Neuron 1: weights $(0.5, -1, 0.5)$, bias $0.1$.
- Neuron 2: weights $(1, 0, -1)$, bias $0$.

$$W = \begin{pmatrix} 0.5 & -1 & 0.5 \\ 1 & 0 & -1 \end{pmatrix}, \quad b = \begin{pmatrix} 0.1 \\ 0 \end{pmatrix}$$

**Totals**: $z_1 = 0.5 \times 1 + (-1)\times 2 + 0.5 \times 3 + 0.1 = 0.5 - 2 + 1.5 + 0.1 = 0.1$. $z_2 = 1 - 3 = -2$.

**With ReLU**: $a = (\max(0, 0.1), \max(0, -2)) = (0.1, 0)$.

**Counting parameters.** A layer from $n_{in}$ inputs to $n_{out}$ neurons has

$$n_{in} \times n_{out} + n_{out}$$

numbers. For a picture of $28 \times 28 = 784$ pixels into 128 neurons: $784 \times 128 + 128 = 100{,}480$. Then 128 into 10 classes: $128 \times 10 + 10 = 1{,}290$. The whole small network holds $100{,}480 + 1{,}290 = 101{,}770$ parameters.

**Batch.** For 32 images at once, $X$ is $32 \times 784$ and the layer computes $XW^{\top}$, giving $32 \times 128$ outputs in a single multiplication.

**Why more than one layer?** One layer can only carve the input space with straight cuts followed by one bend. Stacking lets the second layer combine the first layer's features, so the network builds up features such as edges, then corners, then shapes.

?? How many parameters does a dense layer from 784 inputs to 128 neurons have?
- 784
- 100,352
- *100,480
- 1,290
>> 784 × 128 weights plus 128 biases is 100,352 + 128 = 100,480.

## 4
```python
import torch, torch.nn as nn
layer = nn.Linear(784, 128)
print(layer.weight.shape, layer.bias.shape)        # (128, 784) and (128,)
x = torch.randn(32, 784)                           # a batch of 32 flattened images
a = torch.relu(layer(x))                           # shape (32, 128)

net = nn.Sequential(nn.Linear(784, 128), nn.ReLU(),
                    nn.Linear(128, 64), nn.ReLU(),
                    nn.Linear(64, 10))
print(sum(p.numel() for p in net.parameters()))    # 109,386
```

(Check: $100{,}480 + (128 \times 64 + 64 = 8{,}256) + (64 \times 10 + 10 = 650) = 109{,}386$.)

**Choosing depth and width.**

| Choice | Effect |
|---|---|
| More neurons per layer (width) | More capacity per step; parameters grow with width squared |
| More layers (depth) | More steps of composition; harder to train without residuals and normalisation |
| Residual connection | $x + f(x)$: each layer adds a correction, so signals and gradients pass through easily ([[residual]]) |
| Normalisation | Keeps values in a good range between layers ([[normalisation]]) |
| Bottleneck | A narrow layer forces a compact summary ([[autoencoders]]) |

**Typical numbers.** A small image classifier: a handful to a few dozen layers. A large language model: dozens of layers, commonly 32 to 100 or so, each with thousands of numbers per token. GPT-3 (Brown and colleagues, 2020) had 96 layers.

**Practical points.**

- **Print shapes** at every layer when you build a network; most bugs are shape mistakes ([[debugging-nets]]).
- **Freeze** early layers to reuse a pretrained network and train only the later ones ([[transfer]], [[fine-tuning]]).
- **Memory** grows with depth: each layer's output must be kept for the backward pass ([[activation-memory]], [[grad-checkpointing]]).
- **Splitting a model** across GPUs often means assigning groups of layers to different devices ([[pipeline-parallel]], [[model-parallel]]).
- **Initialise** weights with care so signals stay sensible through many layers ([[initialisation]]).

**Failure modes.** Vanishing or exploding signals in deep stacks without residuals ([[vanishing]]), layers that do nothing (dead neurons), and widths that are too small to hold the needed information.

?? Why do residual connections help very deep networks?
- They add more neurons.
- *Each layer only has to learn a small correction, and signals and gradients can flow past it.
- They remove the bends.
- They shrink the data.
>> The shortcut $x + f(x)$ keeps training signals healthy over many layers.

## 5
**Depth.** Early networks had one or two hidden layers. Krizhevsky and colleagues (2012) used 8 layers; Simonyan and Zisserman (2014) went to 16 and 19; He and colleagues (2015) made 152 layers trainable with residual connections. Theory suggests depth helps: Montufar and colleagues (2014) showed that deep networks can represent exponentially more complex piecewise-linear functions than shallow networks of similar size, and Telgarsky (2016) gave functions that deep networks represent compactly but shallow ones cannot.

**What layers hold.** Zeiler and Fergus (2014) visualised convolutional layers and found a progression from edges and colours to textures, parts and objects. In transformers, Geva and colleagues (2021) argued that feed-forward layers act like key-value memories storing patterns, and Meng and colleagues (2022) located factual associations in middle-layer feed-forward blocks and edited them ([[interpretability]], [[ffn]]). The "logit lens" idea reads predictions out of intermediate layers to see how an answer forms as it moves up through the layers.

**Are all layers needed?** Gromov and colleagues (2024) found that in several large language models many of the deeper layers could be removed, with fine-tuning to repair the damage, with only small losses on question-answering tests, suggesting that depth is used unevenly. Work on pruning and distillation uses this ([[distillation]], [[compression]]).

**Alternatives to a fixed stack.** Mixture-of-experts layers send each token to a few specialists ([[moe]]); recurrent-depth and looped models reuse the same layers several times; state-space layers replace attention ([[ssm]]); and neural architecture search tries to find layer designs automatically.

**Layers and brains.** The word echoes layers of cells in the cortex, but artificial layers are far simpler. They are best understood as stages of re-description, not as copies of brain regions.

Open: what different layers contribute and how to use depth efficiently, why very deep stacks train so well with residuals and normalisation, and whether reading or editing individual layers can make models safer and more transparent.

?? What did Gromov and colleagues (2024) find about deep layers in large language models?
- Every layer matters exactly as much as every other.
- *Many of the deeper layers could be removed with only small losses on question-answering tests, once the model was lightly repaired.
- Layers cannot be removed.
- Models have only one layer.
>> Depth appears to be used unevenly, which suggests ways to compress models.

@@ representation
say: The hidden layers of a network invent their own features, new descriptions of the input that make the task easy.
mixup: A representation is not a copy of the input, and nobody told the network what to look for. It is a description the network invented because it helped with the task. That is why the same model can reuse it for other tasks, and also why it can pick up shortcuts and biases.
real: In 2013 Tomas Mikolov and colleagues at Google reported that word vectors learned from large amounts of plain text captured relations between words as directions in space. Taking the vector for "king", subtracting "man" and adding "woman" gave a point whose nearest word was "queen". No one had told the model about gender or royalty; the pattern emerged from which words appear near which.

## 1
Imagine you want to sort a pile of coins into two groups by how much each is worth, but a friend has only described them to you by colour and shape: "round and silver", "round and gold", "seven-sided and silver". It is hard to see the pattern. Then someone gives you a better description: the **number printed on each coin**. Now sorting is trivial.

A good description makes the problem easy. A neural network does not receive better descriptions: it makes them. Early layers describe the raw numbers in simple terms, such as where there are bright and dark edges in a picture. Later layers describe those in terms of parts, such as an eye or a wheel, and the last layers in terms of the answer.

Each of these re-descriptions is a **representation**. Learning is mostly the work of finding good ones.

?? What makes a representation good?
- It is as long as the input.
- *It describes the input in a way that makes the task easy.
- It uses large numbers.
- It is written by a person.
>> The best description makes the answer easy to read off.

## 2
A **representation** is how information is described inside a model: a list of numbers (a [[vector]]) that stands for an input at some stage. Every [[layer]] of a [[network]] produces one. The values of the hidden layers are the network's own invented features.

**Why it matters.** Before deep learning, people designed features by hand: edges for images, word counts for text ([[feature-eng]]). Deep networks **learn** the features, directly from data, and this is the main reason they work so well on messy inputs such as pictures, speech and language.

**Properties of good representations.**

- **Similar things are close**: two photos of cats have nearby vectors; a cat and a car are far apart ([[similarity]], [[embedding]]).
- **Useful directions**: moving in a certain direction in the space changes a meaningful property, such as tense or gender.
- **Reusable**: features learned for one task help with others, which is why [[transfer|transfer learning]] works.
- **Compact**: they keep what matters and drop what does not, as in [[autoencoders]] and [[dim-reduction]].
- **Disentangled** (ideally): different factors, such as shape and colour, sit in different directions.

**What it is not.** It is not hand-written by anyone, nor is it guaranteed to match human concepts. Researchers have to look to find out what a model has actually learned ([[interpretability]], [[probing]]).

**How to think about it.** Learning is deciding what to notice. A network is a stack of translators, each turning the previous description into one more suited to the task. Almost every idea ahead rests on this: [[self-supervised|self-supervised learning]] learns representations without labels, embeddings are representations you can store and compare, and [[generative|generative models]] use them to create new things.

?? What do we mean when we say two photos of cats have nearby representations?
- The photos are saved next to each other on disk.
- *Their vectors inside the model are close together.
- They have the same file name.
- They were taken the same day.
>> Closeness in the representation space reflects similarity in what the model has learned.

## 3
**A representation that makes a task possible, by hand.** Two classes of points on a flat page. Class A: (1, 0), (−1, 0), (0, 1), (0, −1). Class B: (3, 0), (−3, 0), (0, 3), (0, −3).

Class A lies on a small ring, class B on a larger ring around it. **No straight line separates them**: any line through the middle cuts both rings.

Now re-describe each point by one new number, its distance from the centre, $r = \sqrt{x^2 + y^2}$:

| Point | Class | $r$ |
|---|---|---|
| (1, 0) | A | 1 |
| (0, −1) | A | 1 |
| (3, 0) | B | 3 |
| (0, 3) | B | 3 |

In the new description, a simple threshold, "$r < 2$ means A", separates the classes perfectly. The change of description turned an impossible problem into an easy one.

A network does this automatically. Its hidden layers learn new numbers, like $r$, that make the final step simple. In a hidden layer with a few ReLU neurons, each neuron's output is a different bent combination of $x$ and $y$; the output layer then draws its straight line in that new space.

**Word vectors.** In a space where "king", "man", "woman" and "queen" have vectors, the difference $\text{king} - \text{man}$ captures something like "royalty". Adding "woman" gives a point near "queen". With toy 2D numbers: man (1, 1), woman (1, 3), king (4, 1), queen (4, 3): $\text{king} - \text{man} + \text{woman} = (4 - 1 + 1,\ 1 - 1 + 3) = (4, 3) = \text{queen}$. Real vectors have hundreds of dimensions and the relations are only approximate.

?? In the ring example, what single new number makes the classes easy to separate?
- The x coordinate.
- *The distance from the centre.
- The y coordinate.
- The colour.
>> Class A has distance 1 and class B has distance 3, so a threshold between them separates the classes.

## 4
```python
# Look at a representation: take the activations of a hidden layer
import torch, torch.nn as nn
feats = {}
def hook(name):
    def f(module, inp, out): feats[name] = out.detach()
    return f
model.layer3.register_forward_hook(hook("layer3"))       # e.g. a ResNet block
_ = model(images)                                        # run a batch
h = feats["layer3"].flatten(1)                           # (batch, features)

# Probe: how much does this layer know about the label?
from sklearn.linear_model import LogisticRegression
clf = LogisticRegression(max_iter=1000).fit(h_train, y_train)
print("probe accuracy:", clf.score(h_test, y_test))
```

**Ways to study representations.**

| Method | What it tells you |
|---|---|
| Linear probes | Whether a property can be read off by a simple classifier ([[probing]]) |
| Nearest neighbours | What the model considers similar |
| Projection (PCA, t-SNE, UMAP) | A picture of clusters ([[pca]], [[dim-reduction]]) |
| Feature visualisation | What input makes a unit fire most ([[saliency]]) |
| Similarity measures such as CKA | How alike two layers or two models are |
| Sparse autoencoders | Break a layer into more interpretable features ([[sparse-autoencoders]]) |
| Steering | Add a direction to change behaviour ([[steering]]) |

**Practical uses.**

- **Embeddings for search and retrieval**: store vectors and find nearest ones ([[embedding-models]], [[vector-search]]).
- **Transfer**: take a pretrained model's features and train a small head on your data ([[transfer]], [[fine-tuning]]).
- **Clustering and anomaly detection** in feature space ([[clustering]], [[anomaly]]).
- **Multimodal alignment**: place images and text in one space ([[clip]], [[multimodal]]).
- **Debugging**: if a probe cannot find a property in a layer, the model likely does not use it there.

**Typical numbers.** A word embedding: 300 to a few thousand dimensions. A text embedding model: 384 to 3,072. A transformer's hidden state: 768 in small models to over 12,000 in the largest.

**Failure modes.** Representations that encode **shortcuts** (background, watermark, scanner type) instead of the real concept ([[data-bias]], [[leakage]]); **bias** carried from data, such as stereotyped word associations; **collapse**, where all inputs map to nearly the same vector; **drift** when the world changes and the representation no longer fits ([[drift]]); and **mismatch**, comparing vectors made by different models, which have unrelated coordinates. A probe that finds information shows it is present, not that the model uses it.

?? Why should you avoid comparing vectors from two different embedding models directly?
- Vectors are always secret.
- *Each model has its own coordinate system, so the numbers in one do not line up with the other.
- Larger vectors are always better.
- The models use different languages.
>> Meaning lives in relationships within one model's space, not in the raw coordinates.

## 5
**What layers learn.** Zeiler and Fergus (2014) showed that in image networks, early layers respond to edges and colours, middle layers to textures and parts, and later ones to whole objects. Bengio, Courville and Vincent (2013) reviewed representation learning as the central question of the field, listing desirable properties such as disentangling the factors of variation.

**Language.** Mikolov and colleagues (2013) found that simple word-vector arithmetic captures relations. Transformer models learn contextual representations, where a word's vector depends on the sentence ([[transformer]], [[masked-lm]]). Probing studies found that syntax, and later facts and even a model of the game board in Othello-GPT (Li and colleagues, 2023), can be read from internal states ([[probing]]). Park and colleagues (2023) formalised the "linear representation hypothesis": that many concepts, such as the move from male to female or from English to French, correspond to directions in a model's internal space, though not in every case.

**Many features, few dimensions.** Elhage and colleagues at Anthropic (2022) described superposition: networks pack many more features than they have dimensions by letting them overlap, which makes individual neurons hard to interpret. Sparse autoencoders (Bricken and colleagues, 2023; Cunningham and colleagues, 2023) try to untangle them into cleaner features ([[sparse-autoencoders]], [[superposition]]).

**Do models converge?** Huh and colleagues (2024) proposed the "Platonic representation hypothesis": as models grow and train on more data and tasks, the ways they measure similarity between inputs, across vision and language models, grow closer to each other, perhaps because they all approximate the same underlying world. Evidence is suggestive, not settled, and critics point out that measures of alignment depend on choices and data.

**Representation and safety.** If we can read what a model represents, such as whether it is deceiving, we might monitor or steer it ([[deception]], [[steering]], [[oversight]]). But a representation that is present is not proof the model acts on it.

Open: whether there is a natural set of features that all good learners find, how to read and edit representations reliably, and how to learn ones that carry cause and effect rather than surface patterns ([[causality]]).

?? What does the "Platonic representation hypothesis" (Huh and colleagues, 2024) propose?
- All models store identical numbers.
- *As models grow more capable, their ways of measuring similarity between inputs tend to become more alike, across different kinds of model.
- Representations are decided by people.
- Language models cannot learn vision.
>> The claim is about shared structure in representations, and it remains under debate.

