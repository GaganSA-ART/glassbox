@@ pilot-scoping
say: A good pilot picks one job that is valuable, feasible and measurable, and agrees what success looks like before anything is built.
mixup: A pilot is not a small version of the final product, and it is not a demo. It is a short, honest test of one question, with a result you agreed in advance.
real: In July 2024 the research firm Gartner predicted that at least 30% of generative AI projects would be abandoned after the proof-of-concept stage by the end of 2025, naming poor data quality, unclear business value, rising costs and weak risk controls as the causes. It is a forecast, not a count, but it matches what many firms report: plenty of pilots start, and fewer reach daily use.

## 1
Before a school trip, a good teacher does not book the whole year. She takes one class to one place for one afternoon. She decides in advance what counts as a good trip: everyone back safely, the children can name three things they learned, the cost stayed under budget. Then she runs it and looks at the result.

A **pilot** is that afternoon trip for a new AI tool. You pick one small job, a group of real people, a few weeks, and a clear test. At the end you can say yes, no, or "change it and try again", and you can say why.

**Scoping** is the careful choosing and shaping you do before the pilot starts. Most of the success of a pilot is decided there, not in the building.

?? What is the main purpose of a pilot?
- To impress the managers with a big launch.
- *To answer one question about a real job, in a short time, with a result agreed in advance.
- To build the final product as quickly as possible.
- To use as many AI features as possible.
>> A pilot is a small, honest test: one question, real people, and a clear way to judge the answer.

## 2
**Scoping a pilot** means choosing a first use case that passes three tests, and agreeing the measure of success before building.

- **Valuable**: if it works, someone notices. It saves hours, cuts errors or helps customers, and a named person cares about that.
- **Feasible**: the data exists and you can reach it, the task is one a model can plausibly do today, and the rules around it allow it.
- **Measurable**: you can tell whether it worked, using something you counted before the pilot began.

**Where you meet it.** Banks, hospitals, shops and councils all run small AI pilots with clear success measures: summarising calls, drafting replies, searching policy documents. The best ones begin with a problem a team already complains about, found through [[customer-discovery|talking to the people who have it]].

**What it is not.** It is not a research project to find out what AI can do, and it is not a launch. It is also not a vote on whether AI is good. It tests one use in one place.

**How to think about it.** A pilot is a bet with a small stake and a clear way to settle it. The questions that settle it come from an [[evals|evaluation]] you agree upfront, made from real examples of the job. The size of what you can build and test in a few weeks comes from [[estimation]]. If the pilot works, the next steps are showing it ([[demos]]) and getting people to use it ([[adoption]]).

?? Which of these is a well-scoped first pilot?
- Transform the whole company with AI.
- Try several tools and see what happens.
- *Draft first replies to one kind of customer email, judged against past emails the team rated.
- Wait until the model is perfect, then decide.
>> It is one narrow job, with real examples to measure against and a clear owner who cares.

## 3
**Scoring candidates by hand.** Suppose a support team lists three ideas. Score each from 1 (poor) to 5 (strong) on value, feasibility and measurability, then multiply, so a weakness in any one pulls the total down.

| Idea | Value | Feasible | Measurable | Product |
|---|---|---|---|---|
| Draft replies to billing questions | 4 | 4 | 5 | 80 |
| Replace the whole phone line with a voice bot | 5 | 2 | 3 | 30 |
| Summarise long policy PDFs for staff | 3 | 5 | 2 | 30 |

The billing drafts win. Not because they are the most exciting, but because nothing is weak.

**Agree the target before you build.** Take 100 past billing emails with the reply a senior agent approved. Today, new staff get 80 of these right on first try. You decide: the pilot succeeds if drafts need no edits on at least 85 of 100 fresh cases, with no wrong refunds.

**How much can 100 cases tell you?** If the true accuracy is 85%, the typical wobble in a measured score is

$$\sqrt{\frac{0.85 \times 0.15}{100}} \approx 0.036,$$

about 3.6 percentage points. A 95% range is roughly plus or minus 7 points, so a measured 82 and a measured 88 could both come from the same system. With 100 cases you can spot big differences, not small ones. If you need to tell 80 from 85, you need many more cases, or you accept a rougher answer.

**Write down the exit.** Before starting, write what would make you stop: for example, "two wrong refunds in the first week ends the pilot."

?? With only 100 test cases, why can't you tell an 82% score from an 88% score?
- Because 100 is an illegal sample size.
- *Random wobble of about 3.6 points means both could come from the same true accuracy.
- Because models never score above 85%.
- Because 82 and 88 are the same number.
>> A small test set gives a wide range of plausible true scores, so small gaps can be noise.

## 4
**Make the scope a document.** Teams that do this well write a one-page charter, then turn its numbers into a script.

```python
charter = {
    "question": "Can drafts cut handling time on billing emails by 25%?",
    "baseline": {"minutes_per_email": 6.0, "first_try_ok": 0.80},   # measured before
    "target":   {"minutes_per_email": 4.5, "first_try_ok": 0.85},
    "hard_stops": ["wrong refund amount", "leaks another customer's data"],
    "users": 12, "weeks": 6, "owner": "head of billing support",
}

def verdict(results, charter):
    if any(r["flag"] in charter["hard_stops"] for r in results): return "stop"
    ok = sum(r["ok"] for r in results) / len(results)
    return "go" if ok >= charter["target"]["first_try_ok"] else "iterate"
```

**What to pin down.**

| Item | Typical choice |
|---|---|
| Duration | 4 to 8 weeks, with a fixed end date |
| Users | 10 to 50 real staff, not volunteers who love AI only |
| Baseline | Measured before the tool arrives, never remembered afterwards |
| Eval set | 100 to 500 real cases, kept apart from anything used to tune prompts |
| Risk controls | A person reviews every output; no customer sees an unreviewed draft |
| Cost | Count model cost, staff time and review time |

**Failure modes.**

- **Moving goalposts**: the target changes after the results. Lock it in writing first.
- **Demo-shaped data**: testing only on clean, easy cases. Sample from the real, messy flow.
- **No baseline**: you cannot show improvement against a number nobody wrote down.
- **Hidden production work**: access, security review and integration ([[integration]]) are left out of the plan, so a pilot that works cannot ship.
- **Measuring use, not value**: counting logins instead of minutes saved or errors avoided ([[business-metrics]]).

**Debugging a stalled pilot.** Look at three things: did the eval set match real work, did the users have time to try it, and was anyone made responsible for the result?

?? Why should the baseline be measured before the pilot starts?
- It makes the pilot look more impressive.
- *Without it you cannot show whether the tool changed anything.
- The baseline is needed to train the model.
- Regulators ban pilots without baselines.
>> An improvement only means something compared with a number recorded beforehand.

## 5
**Why pilots stall.** Paleyes, Urma and Lawrence (2022) surveyed published case studies of deploying machine learning and found the difficulties spread across every stage: data, model work, deployment and ongoing monitoring, not just the model. Sculley and colleagues (2015) made a related point in "Hidden Technical Debt in Machine Learning Systems": the learning code is a small part of a real system, surrounded by data pipelines, configuration, serving and monitoring that cost far more to maintain than they appear to at first.

**The industry picture.** Gartner's 2024 forecast that many generative AI projects would be dropped after proof of concept is consistent with those findings, and the causes it named were mostly about data, cost and unclear value rather than raw model ability. Treat any single percentage with caution, since definitions of "pilot" and "success" vary by survey, but the pattern of many starts and fewer finishes is widely reported.

**What is changing.** Models are now so easy to wire up that a convincing pilot takes days, which moves the difficulty. Teams now spend their effort on the questions that are still hard: building evaluation sets from real work, setting an honest bar, and planning production before the pilot ends rather than after it ([[evals]]).

**Open questions.**

- How to measure value for open-ended work, such as writing or analysis, where there is no single right answer.
- How to separate real gains from a novelty effect that fades after the first few weeks.
- How to run a fair test when staff change their behaviour because they know they are being watched.

?? According to the research on deploying machine learning, where do the difficulties arise?
- Only in training the model.
- *Across the whole path: data, deployment and monitoring as well as the model.
- Only in the user interface.
- Only in legal review.
>> Case studies show that most of the effort sits around the model, not inside it.

@@ integration
say: An AI service is only useful at work once it is connected to the identity, data, ticketing, email and rules of the systems a business already runs.
mixup: Integration is not just calling an API. The model call is often the easy part; the slow part is permissions, data access, approvals and the old systems on the other end.
real: In September 2023 the bank Morgan Stanley announced an assistant for its financial advisers, built with OpenAI's GPT-4, that answers questions by drawing on the firm's own library of research and advice documents. The model was the same one anyone could use. What made it valuable to the firm was the connection to its own content, and the work of making that connection safe and accurate.

## 1
A brilliant new colleague arrives on Monday. She is the best in the world at her job, but she has no badge, no email account, no login for the filing system, and nobody has told her where anything is. On Monday she is useless. By Friday, once she has her badge, her accounts and a tour, she is the most useful person on the floor.

An AI model is that colleague. On its own it can talk, but it cannot see your customer records, open a ticket or send an email. **Integration** is the badge, the accounts and the tour: connecting the AI to the systems where your work really lives, with the same rules that apply to everyone else.

It is usually the slowest, least glamorous part of a project, and the part that decides whether the tool is used.

?? Why is a clever AI model of little use at work until it is integrated?
- Because it forgets how to talk.
- *Because it cannot see or change the company's data and tools until it is connected to them.
- Because companies forbid all software.
- Because it needs a new name.
>> The value is in connecting the model to the systems where work happens.

## 2
**Integration** is connecting an AI service to the systems a business already runs: the places that hold identity, data and work, and the rules that govern them.

**What it usually touches.**

- **Identity**: who is asking, and what they may see ([[auth]]).
- **Data stores**: databases, document libraries, data warehouses.
- **Workflow systems**: ticketing, case management, approvals.
- **Communication**: email, chat, calendars.
- **Core systems**: in a bank, the core banking platform and the customer records system (CRM).

**Where you meet it.** Every business AI tool you use at work. A support assistant must read the customer's account, write into the ticketing system and respect who may see what. Banks, insurers and hospitals face the most work because their systems are old, many and strictly controlled.

**What it is not.** It is not the model call itself ([[llm-api]]), and it is not the same as moving data into the AI. Often the better pattern is to leave data where it is and let the assistant ask for it, on behalf of the person using it.

**How to think about it.** The assistant is a new user of your systems, and it should be held to the same standards as a person: it acts with the asking user's permissions, leaves a record, and can be switched off. The pieces it needs are an identity layer ([[auth]]) and a way to call the model ([[llm-api]]); the rest is plumbing and agreement with the teams who own each system.

?? An assistant inside a company is asked about a document the user is not allowed to see. What should happen?
- It answers anyway, since the model can read everything.
- *It acts with the user's permissions, so the document stays hidden from the answer.
- It asks the model to guess.
- It copies the document into the chat.
>> The assistant must carry the user's own access rights, not more.

## 3
**One request, step by step.** A staff member asks the assistant: "What is the status of customer 4471's refund?"

1. **Who is asking?** The assistant receives the user's login token from the company's identity system.
2. **What may they see?** The token shows she works in support for the UK region.
3. **Fetch the facts.** The assistant calls the case system's API with her token. It returns the open case, because UK support may see it.
4. **Ask the model.** It sends the case notes and the question to the model.
5. **Answer, and act.** The model drafts the status. If she asks it to email the customer, the email system receives the request under her name.
6. **Record.** The system logs who asked, what was read, what was sent.

**A common shortcut and why it fails.** Giving the assistant one powerful service account that can read everything is quicker. But then a junior user can ask it for things the junior cannot see, and the assistant becomes a way round every access rule.

**Counting the effort.** Suppose a team plans 5 weeks. Rough shares, based on what teams often find: 1 week for the model and prompts, 2 weeks for access and data connections, 1 week for security and approvals, 1 week for testing in the real environment. The model is the smallest slice. Planning only for the first week is why integration surprises people.

?? Why is giving the assistant one all-powerful account a risky shortcut?
- It makes the model slower.
- *Users could get through it what they are not allowed to see or do.
- It breaks the tokeniser.
- It costs more per call.
>> Access rules are bypassed if the assistant has more rights than the person asking.

## 4
**A typical wiring.**

```python
def answer(user_token, question):
    user = identity.verify(user_token)                  # who is this?
    docs = search.query(question, filters={"acl": user.groups})   # only what they may read
    msgs = [{"role": "system", "content": "Answer only from the sources."},
            {"role": "user", "content": f"{question}\n\nSources:\n{docs}"}]
    reply = llm.chat(msgs)
    audit.log(user.id, question, [d.id for d in docs])   # record who saw what
    return reply
```

**Key choices.**

| Choice | Option A | Option B |
|---|---|---|
| Access | Acts as the user (on-behalf-of tokens) | One service account (simple, risky) |
| Data | Query in place, via APIs | Copy into a new store (stale copies, new risk) |
| Writes | Draft, then person approves | Act directly (needs strong guardrails) |
| Connection | Direct API per system | A shared protocol such as [[mcp]] |

**Trade-offs and failure modes.**

- **Stale or partial data**: a copied index falls out of date. Plan refresh and deletion, so removed documents disappear from answers.
- **Permission leaks**: search over documents that ignores access lists. Test with accounts of different rights.
- **Rate limits and slow legacy APIs**: batch, cache and set time-outs; a core system that answers in two seconds changes your design.
- **Change control**: banks and hospitals may need a formal approval for each new connection to a regulated system.
- **Idempotency**: if a write is retried after a failure, it must not send the email twice.

**Debugging habit.** Log every tool or API call with the user, the system and the outcome. Most "the AI is wrong" reports turn out to be "the AI was given the wrong data" or "was refused access and said nothing".

?? Why test an assistant using accounts with different access rights?
- To make the model smarter.
- *To check that answers never include anything the asking user could not see.
- To reduce the cost of calls.
- To check the tokeniser.
>> Permission leaks only show up when you ask as someone with limited rights.

## 5
**Standards for connecting.** Each tool used to need its own bespoke connector. Anthropic's Model Context Protocol, published in November 2024, defines one way for a model to discover and call tools and data sources, and other major providers adopted it during 2025 ([[mcp]]). It reduces the work of connecting, but does not remove the questions of identity, consent and approval.

**Security is the main frontier.** Giving a model access to company systems and to untrusted text creates openings for attack: instructions hidden in an email or web page can steer an assistant that has permission to act ([[prompt-injection]]). Willison (2025) described a "lethal trifecta" of private data, exposure to untrusted content and the ability to communicate outwards, and argued that an agent with all three can be tricked into leaking data. The practical answer is to remove one of the three, limit permissions, and keep a person approving risky actions.

**Why it is slow.** Studies of real deployments, such as Paleyes and colleagues (2022) on machine learning case studies, find that data access, deployment and monitoring take most of the effort. Enterprise systems also change slowly by design, since they carry money and personal data.

**Open questions.**

- How agents should hold identities and permissions of their own, separate from the people they help ([[agent-identity]]).
- How to audit what an assistant did across several systems, for regulators.
- How to keep old systems and fast-moving models working together as both change.

?? According to Willison's "lethal trifecta", which combination makes an agent dangerous?
- A large model, a long prompt and a fast network.
- *Private data, exposure to untrusted content, and the ability to send information out.
- A small model, no tools and no data.
- Open source code, public data and a slow server.
>> With all three, hidden instructions in untrusted text can make the agent leak private data.

@@ ai-frontends
say: The screen is part of the system: chat, inline suggestions, streamed text, visible sources and easy undo decide whether an AI product is trusted and used.
mixup: A chat box is not the only way to put AI in front of people, and it is often not the best. The right interface depends on the job, and the interface changes how people trust the model.
real: GitHub Copilot, launched as a technical preview in June 2021 and made generally available in June 2022, did not use a chat box at first. It showed grey suggested code inline, as you typed, and you pressed Tab to accept. By fitting into the moment of writing code, it was used by more than a million developers within its first year, and it showed that the interface can matter as much as the model behind it.

## 1
Think of two ways to get help with a letter. In one, you walk to another room, explain what you want, wait, and bring the answer back. In the other, a helper sits beside you and quietly suggests the next sentence as you write; you nod, or shake your head, and carry on.

Both use the same cleverness, but they feel very different. The second is much easier to use, because it comes to you at the moment you need it, and it is easy to say no.

The **interface** of an AI product is how the AI meets the person: a chat window, a suggestion that appears as you type, a voice, a button. Good interfaces show answers as they arrive, show where facts came from, and make it simple to undo. In AI products, the screen is part of the system.

?? Why can the same AI model feel very different in two products?
- The model changes its mind.
- *The interface changes how easy it is to use, check and correct.
- One product uses fewer letters.
- Screens make models smarter.
>> The way answers are shown and corrected shapes the whole experience.

## 2
**AI interfaces** are the ways a person asks, sees, checks and corrects what an AI does.

**The main patterns.**

- **Chat**: a conversation. Flexible, open-ended, but the person must know what to ask.
- **Inline suggestions**: grey text, a highlighted fix or a proposed edit inside the tool you are already using (a "copilot").
- **Commands and buttons**: "summarise", "rewrite shorter", in the place where the text is.
- **Voice**: speaking and listening, good for hands-busy or accessibility needs.
- **Agent views**: a progress panel showing what the AI is doing, with steps you can approve or stop.

**Why details matter.**

- **Streaming**: words appear as they are written, so the first words arrive in a second or so even if the full answer takes ten ([[streaming]]).
- **Sources**: showing which document or link an answer came from lets the reader check.
- **Undo and review**: changes shown as a difference, with accept or reject, keep the person in charge.
- **Honest uncertainty**: showing when the system is unsure, or that it can be wrong.

**What it is not.** It is not decoration added at the end. Interface choices decide whether people spot mistakes or accept them blindly.

**How to think about it.** Most AI products are web pages at heart ([[web-basics]]), and the tokens reach the screen over a live connection ([[websockets]]). The question to ask of any AI screen: how easily can a tired person check this and put it right?

?? Why is it helpful for answers to show their sources?
- It makes the answer longer.
- *It lets the reader check whether the answer is supported.
- It makes the model faster.
- It hides mistakes.
>> A visible source turns "trust me" into "check me".

## 3
**Why streaming feels faster: a worked example.** A model writes 40 tokens per second. A typical answer is 400 tokens, so 10 seconds. The first token takes about 0.5 seconds to start.

| Interface | When the reader sees the first word | When the whole answer is there |
|---|---|---|
| Wait, then show all | 10.5 seconds | 10.5 seconds |
| Stream as written | 0.5 seconds | 10.5 seconds |

The total time is identical, but the wait to see anything falls from over ten seconds to half a second. People also start reading at once. Adults read at about 4 words per second, far slower than the model writes, so the text is always ahead of the reader and reading overlaps with writing.

**Designing the check.** Suppose users accept 9 in 10 AI suggestions without reading carefully, and the AI is wrong 1 time in 20. Of every 100 suggestions, 5 are wrong. If people accept 90% of those blindly, about 4.5 wrong ones go through. A design that shows a difference view, highlights what changed and asks for confirmation on risky items may bring that to under 1. The interface is where errors are caught or missed.

**Three questions for any screen.**

1. Can the user see what the AI did and where it got it?
2. Can they undo it in one step?
3. Does the screen make it obvious which parts are the AI's guess?

?? A reply takes 10 seconds to write at a steady pace. Why does streaming still help?
- It makes the whole reply finish sooner.
- *The reader sees the first words after under a second and can start reading at once.
- It makes the reply more accurate.
- It makes the reply shorter.
>> Streaming does not change the total time, but removes the empty wait.

## 4
**Streaming to the browser.** Most model APIs can send tokens as they are produced. The usual web pattern is server-sent events, with WebSockets used when messages flow both ways.

```python
# server: relay model tokens as server-sent events
def stream(question):
    for chunk in llm.chat_stream(question):          # yields small pieces of text
        yield f"data: {json.dumps({'text': chunk})}\n\n"
    yield "data: [DONE]\n\n"
```

```javascript
// browser: append pieces as they arrive
const es = new EventSource("/stream?q=" + encodeURIComponent(q));
es.onmessage = (e) => { if (e.data === "[DONE]") return es.close();
                        out.textContent += JSON.parse(e.data).text; };
```

**Engineering points.**

- **Render safely**: model output is untrusted text. Escape it, or sanitise markdown, so a reply cannot inject script into the page.
- **Partial structure**: half-finished markdown, tables or JSON flicker while streaming. Use parsers that tolerate incomplete input.
- **Cancel**: a Stop button must really stop the request, so you do not pay for tokens nobody reads.
- **Latency measures**: track time to first token and tokens per second as separate numbers.
- **Citations as data**: return sources alongside the text so the interface can link each claim, not paste links into prose.
- **Optimistic edits**: apply an AI edit as a proposal, keep the original, and allow a single-step revert.

| Pattern | Best for | Risk |
|---|---|---|
| Chat | Open questions, exploration | Blank-box problem; long replies |
| Inline suggestion | Writing and coding flow | Accepting without reading |
| Agent progress view | Multi-step tasks | Approval fatigue |
| Voice | Hands-free, accessibility | Hard to review or skim |

**Debugging.** Watch real sessions. If people paste AI output elsewhere without reading it, or never open the sources panel, the design is not working, whatever the model scores.

?? Why must a chat interface treat model output as untrusted text?
- Because models always lie.
- *Output could contain markup or script that would run in the page if it were inserted unsafely.
- Because it uses too many tokens.
- Because browsers cannot show text.
>> Escaping or sanitising model output prevents injection into the page.

## 5
**Over-trust.** Research on automation and on AI assistants finds that people lean on confident output more than they should. Perry and colleagues (2023) ran a study with programmers writing security-sensitive code and found that those using an AI assistant wrote less secure code on several tasks while being more confident that it was secure. The interface that makes accepting easy can also make over-trust easy.

**Guidelines for human-AI interaction.** Amershi and colleagues (2019) at Microsoft distilled 18 guidelines from years of study, including making clear what the system can do, showing how well it can do it, supporting easy correction, and explaining why it acted. They remain a useful checklist for reviewing a product.

**Beyond the chat box.** Interfaces are moving from asking to delegating. Instead of a reply, an agent returns a result and a record of what it did ([[agent]]). That raises new design questions: how to show hundreds of steps, how to ask for approval without causing fatigue, and how to hand back control mid-task ([[autonomy]]). Generated interfaces, where the model builds the screen for the task, are also being explored.

**Open questions.**

- How to show uncertainty so that people use it, not ignore it.
- How to let people supervise long agent runs with a few seconds of attention.
- How to design for people who trust too much, and for those who trust too little.

?? What did Perry and colleagues (2023) find about programmers using an AI assistant?
- They wrote more secure code and felt less sure.
- *They wrote less secure code on several tasks, yet felt more confident it was secure.
- They wrote no code at all.
- There was no difference of any kind.
>> Easy acceptance can raise confidence faster than it raises correctness.

@@ demos
say: A working prototype on real data settles more questions in a day than a month of slides, but a demo is not a product.
mixup: A demo that works is not evidence the system is ready. AI makes the first 80% so quick that people mistake the demo for the finished thing, when the last 20% of reliability, safety and integration is still to come.
real: On 9 December 1968, Douglas Engelbart and his team at the Stanford Research Institute gave a 90-minute live demonstration to about a thousand computer professionals in San Francisco. It showed a mouse, linked text, shared editing on screen and video conferencing, years before they were common. It became known as "the mother of all demos", and it shows how a working example can change what people believe is possible far more than a description can.

## 1
Describe a new kind of bicycle to a friend for an hour, with drawings, and they will nod politely. Wheel it into the garden and let them ride it for two minutes, and they will know exactly what they think.

A **prototype** is a rough working version of an idea, built to be tried. A **demo** is showing it to people. Both turn "imagine if..." into "look at this". Questions that would take weeks of meetings to argue, such as "Would this be useful?" and "Does it look right?", can be answered by watching someone use it.

A demo is also a trap for the careless. A bicycle that rolls across a garden is not yet ready for the road, in the rain, with a heavy load.

?? Why does a working prototype answer questions faster than slides?
- It is more colourful.
- *People can try it and react to something real instead of imagining it.
- It has fewer features.
- It takes longer to make.
>> Real use reveals what people think and what is missing, much faster than discussion.

## 2
A **prototype** is a quick, rough, working version built to learn something. A **demo** is a showing of it to decide something: to win support, to test an idea, or to see how people react.

**Why AI demos are easy.** A hosted model ([[llm-api]]) lets one person build in an afternoon a tool that reads documents, answers questions and writes replies. It can feel as though most of the work is done.

**What a good demo does.**

- **Uses real data**, or a realistic slice of it, not made-up examples chosen to look good.
- **Answers one question**: "Can it find the right clause in our contracts?"
- **Shows the failures** as well as the successes, so the audience knows what they are judging.

**What it is not.** It is not a promise, a plan or a product. It does not show cost at scale, security, reliability on messy inputs or what happens when it is wrong.

**How to think about it.** A demo is a cheap way to learn before committing, which is the same job as a pilot, only shorter. A good demo shows what a pilot could do before anyone commits to it ([[pilot-scoping]]), and a good pilot then tests it properly. The gap between the two is where most AI projects are won or lost.

?? What does a demo NOT show?
- Whether the idea is interesting.
- *How the system behaves at scale, under messy inputs and when it is wrong.
- What the screen looks like.
- Whether a model can be called at all.
>> A demo shows possibility; reliability, security and cost need real testing.

## 3
**The 80-20 gap, with numbers.** Suppose a document assistant answers each question correctly 90% of the time on the 10 examples you prepared. The demo looks excellent.

Now consider real use. A team asks 50 questions a day. At 90% accuracy, 5 answers a day are wrong. Over a working month of 20 days, that is about 100 wrong answers reaching real people. Whether that is acceptable depends on the job: fine for drafting a first guess, not fine for quoting a policy to a customer.

**How a demo's number can mislead.**

| Demo | Reality |
|---|---|
| 10 hand-picked questions | Thousands of unpredictable ones |
| The author knows how to ask | New users write vague or odd questions |
| Clean sample documents | Scans, tables, old versions, duplicates |
| One user, one run | Many users, concurrent, 24 hours a day |
| Cost per call: pennies | Cost across a year: add it up |

**A better demo, step by step.**

1. State the question the demo will answer.
2. Draw 30 to 50 real cases at random from last month, not the ones you remember.
3. Run them all, and count the failures.
4. Show two or three failures to the audience on purpose.

If 3 of 40 fail and the audience says "that is acceptable for a first draft", you have learned something a slide could not tell you.

?? A demo assistant is right 90% of the time and answers 50 questions a day. About how many wrong answers does it give in a day?
- 0.5
- *5
- 45
- 50
>> 10% of 50 questions is 5 wrong answers a day.

## 4
**Building quickly.** A prototype can be tiny.

```python
import anthropic, pathlib          # or any hosted model API
docs = "\n\n".join(p.read_text() for p in pathlib.Path("policies").glob("*.txt"))
client = anthropic.Anthropic()
def ask(q):
    msg = client.messages.create(
        model=MODEL, max_tokens=500,
        system="Answer only from the documents. If the answer is not there, say so.",
        messages=[{"role": "user", "content": f"{docs}\n\nQuestion: {q}"}])
    return msg.content[0].text
```

For a few dozen short documents, putting everything in the prompt is a fine prototype. A tool such as Streamlit or Gradio gives it a screen in minutes.

**What the prototype hides.**

- **Scale**: a whole document library will not fit in the prompt; you need retrieval ([[rag]]).
- **Permissions**: the prototype reads everything; production must not ([[integration]]).
- **Evaluation**: none yet. Add a small test set early, so every change is measured ([[evals]]).
- **Cost and speed**: long prompts are slow and priced per token.
- **Failure behaviour**: what happens on an empty answer, a timeout, or a prompt that tries to hijack the model.

**Habits that keep demos honest.**

- Show it on data the builder has not seen.
- Keep a list of "what this demo does not do" on the last slide.
- Record a baseline: how long the task takes by hand today.
- Label demo code as throwaway, or plan to rebuild it. Prototypes that quietly become products carry their shortcuts with them.

?? Why does a prototype that puts all documents in the prompt not work as a real product at scale?
- Because prompts cannot contain text.
- *A large library will not fit, would be slow and costly, and ignores who may see what.
- Because models cannot read documents.
- Because it uses Python.
>> Real systems need retrieval, permissions and cost control that the prototype skipped.

## 5
**A famous caution.** In December 2023 Google published a video of its Gemini model apparently responding live to a person's drawings and objects. Google later said the video had been edited, with the model prompted using still images and text, and that the responses were shortened. The episode is often cited as a reminder that demos are staged, and that audiences should ask what happened behind the cut.

**Demos versus measured performance.** Benchmarks for agents show the same gap. Jimenez and colleagues (2023) built SWE-bench from real GitHub issues in popular Python projects, and models that looked impressive on small coding demos solved only a small share of these real tasks when it was released. Real tasks are longer, messier and need more context than demo tasks.

**Why this matters more now.** Because AI makes a convincing first version so cheap, the cost has moved from building the demo to deciding what to believe about it. Sculley and colleagues (2015) argued, for machine learning in general, that most of the effort in a real system is in the surrounding infrastructure, not the model. The same holds for language models: a demo is the visible tip.

**Open questions.**

- How to write honest, comparable evaluations that decision-makers can read quickly.
- How to stop prototypes quietly becoming production systems without review.
- How to show reliability, not just capability, to an audience that wants a yes or no.

?? What did the 2023 Gemini demo video teach many observers?
- That models cannot process images.
- *That polished demos can be edited or staged, so you should ask what happened behind the cut.
- That demos should never be used.
- That video is more accurate than text.
>> Google said the video was edited with prompts and responses shortened, so it did not show live behaviour.

@@ adoption
say: An AI system only helps if people change how they work, so training, trust, feedback and measuring real use matter as much as the technology.
mixup: Adoption is not the same as rollout. Switching a tool on for everyone does not mean anyone uses it well, and counting logins is not the same as counting benefit.
real: The economic historian Paul David argued in 1990 that when factories first got electric motors in the 1880s, productivity barely moved for decades. The gains arrived when owners redesigned the whole factory, replacing a single big engine and belts with small motors at each machine and a new layout. He compared this to computers, whose benefits also took time to show. It is a useful reminder that a new technology pays off when work is reorganised around it.

## 1
Imagine a school buys every pupil a fine new pen. In the first week, the pens sit in drawers. Some pupils try them and go back to pencils, because the pen smudges unless you hold it a certain way and nobody showed them. A few pupils, helped by a teacher, find it makes their handwriting faster and neater, and they tell their friends.

The pen was never the problem. What matters is whether people learn the new habit, trust it and keep using it.

**Adoption** is that human side of a new tool. For AI, it means showing people how it helps, letting them try it safely, listening to what goes wrong, and checking, with real numbers, that work actually changed. A system is only as useful as the number of people who use it well.

?? Why can a good tool still fail to help an organisation?
- Good tools always work by themselves.
- *People may not learn it, trust it or change how they work.
- Tools never fail.
- Because it costs too little.
>> Value arrives only when people adopt the tool and change their work.

## 2
**Adoption** is the process by which people take up a new tool and change how they work. For AI, it covers four things.

- **Training**: not just "how to click", but how to ask, how to check, and what the tool is bad at.
- **Trust**: enough to use it, not so much that mistakes slip through. Trust grows with experience and with seeing the tool admit its limits.
- **Feedback**: an easy way to report wrong answers, and visible fixes when people do.
- **Measuring real use**: whether work changed, not whether the software was installed.

**Where you meet it.** Firms that give staff AI assistants run training sessions, name champions in each team, and redesign steps of a process so the AI's contribution fits. Banks and law firms often start with a small group, learn what works, then widen.

**What it is not.** It is not an email announcing the launch. It is also not forcing use: people who feel pushed find ways around the tool.

**How to think about it.** Adoption starts with a pilot that works for real people ([[pilot-scoping]]), and the proof it worked is in the business results, not model scores ([[business-metrics]]). It sits at the end of the chain because a model, a connection ([[integration]]) and a screen ([[ai-frontends]]) deliver nothing until someone uses them on a real Tuesday.

?? What is the best sign that an AI tool has been adopted?
- It was installed on every computer.
- *People use it regularly and their work measurably changes.
- The vendor says so.
- It has a long help page.
>> Adoption means changed habits and results, not just availability.

## 3
**A funnel, with numbers.** A bank gives an AI assistant to 1,000 staff.

| Stage | Staff | Share of the 1,000 |
|---|---|---|
| Have access | 1,000 | 100% |
| Tried it once | 700 | 70% |
| Use it weekly | 300 | 30% |
| Use it for the task it was built for | 150 | 15% |
| Say it saves them time and check its output | 100 | 10% |

A report that says "1,000 users" is true and misleading. The real figure is the last row.

**Finding where people drop off.** Between "tried once" and "weekly", 400 people left. Interviews might reveal reasons: they could not tell what to ask (training), they got a wrong answer once and stopped trusting it (trust), or the tool is outside the system where they work (integration).

**Value check.** If the 100 real users each save 2 hours a week, that is 200 hours a week. At 45 working weeks a year, 9,000 hours. If a typical loaded hour costs 40 currency units, that is 360,000 per year, to compare with the licence, training and support costs. Doubling the number of real users doubles the benefit without doubling the cost, which is why raising the last row is the main task.

**Small actions with big effect.** A 30-minute session using the staff's own tasks; a shared page of examples that worked; a champion in each team; a quick "this was wrong" button that someone answers.

?? In the funnel, which number best shows real benefit?
- The 1,000 who have access.
- The 700 who tried it once.
- *The 100 who use it for the intended task and say it saves time.
- The 300 who logged in weekly.
>> Benefit comes from people using it well on the real task, not from access or curiosity.

## 4
**Instrument real use.** Track events that mean something, not just logins.

```python
# weekly adoption metrics from usage logs
active   = users_with_events(min_events=3, window="7d")
task_use = users_with_events(event="accepted_draft", window="7d")
edit_rate = edits_after_accept / accepted        # heavy editing means low trust or quality
retention = week4_active / week1_active          # do people stay?
```

**What to watch.**

| Signal | What it can mean |
|---|---|
| Many tries, few repeat users | Novelty without value, or a bad first experience |
| High acceptance with no edits | Possibly over-trust; sample outputs for errors |
| Heavy editing | Low quality or style mismatch |
| One team far ahead | Copy what they do; they may have a good champion |
| Use rises, outcome numbers flat | The tool is used for the wrong tasks |

**Practices that help.**

- **Change the process, not just add a tool**: decide which step the AI does, which step a person checks, and update the checklist and the targets.
- **Train on the person's own work**, with examples of failures.
- **Make a safe place to try**: clear rules on what data may be used.
- **Close the loop**: show people that reported problems were fixed.
- **Reward outcomes**, not hours spent in the tool.

**Failure modes.** Mandates that breed workarounds; "shadow AI", where staff use unapproved tools because the approved one is worse; measuring the tool by licences sold; and rolling out before the pilot found its real limits.

?? Why might high acceptance with almost no edits be a warning sign?
- It proves the tool is perfect.
- *It could mean people accept output without checking it, so errors may pass through.
- It means nobody uses the tool.
- It means the tool is too slow.
>> Acceptance without review can be over-trust, so sample the outputs to check.

## 5
**Evidence from the field.** Brynjolfsson, Li and Raymond (2023, published in 2025) studied thousands of customer support agents at one company who were given a generative AI assistant. Average productivity, measured as issues resolved per hour, rose by about 14%, and the gain was largest for less experienced workers, around a third, while it was small for the most experienced. Part of the effect seemed to be newer agents picking up patterns used by the best agents. It is one company's setting, so the size will differ elsewhere.

**Evidence of the opposite kind.** Dell'Acqua and colleagues (2023) ran an experiment with consultants and found that on tasks inside the AI's abilities, those using it were faster and produced better work, but on a task chosen to lie just outside its abilities, those using it were more likely to get the answer wrong. They described a "jagged frontier": people need to learn where the tool is reliable and where it is not.

**Why it is slow.** Paul David's (1990) account of electrification suggests the delay is partly organisational: gains appear when work is reorganised around the new tool, not when it is dropped into the old process. Brynjolfsson and others have made similar arguments about general-purpose technologies.

**Open questions.**

- How to measure the effect on quality, learning and skill, not only speed, especially for juniors who may learn less by relying on the tool.
- How to train people to judge when to trust the AI.
- Which kinds of work are best reorganised around AI, and who benefits when they are.

?? What did Dell'Acqua and colleagues (2023) find about tasks outside the AI's abilities?
- AI users always did better.
- *Consultants using AI were more likely to get the answer wrong on a task just outside its abilities.
- AI had no effect on any task.
- Only experts used it.
>> Using AI where it is unreliable can lower accuracy, so people must learn its jagged frontier.

@@ ai-coding
say: Models can suggest, write, explain, test and review code, and you stay responsible for everything that ships.
mixup: AI-written code is not trustworthy because it looks tidy and runs once. It can be wrong in quiet ways, so it needs the same tests and review as any code, often more.
real: In 2023 Peng and colleagues ran a controlled experiment with GitHub Copilot: 95 programmers were asked to write a small web server in JavaScript, and those given Copilot finished on average 55.8% faster than those without it. In 2025, a different study by the group METR found that experienced open-source developers working on their own large projects took about 19% longer with AI tools, although they expected to be faster. Both can be true: the task, the codebase and the person all matter.

## 1
Imagine writing with a very fast assistant who has read most of the world's code. You describe what you want and a draft appears in seconds. It is often good, sometimes subtly wrong, and always delivered with total confidence.

Would you send that draft to a customer without reading it? Of course not. You would read it, test it, and fix it, and the speed would still save you time.

**Coding with AI** is that way of working. The model suggests, writes, explains, tests and reviews code. You decide what to build, you check the result, and you are the one responsible for what is shipped. It makes a good programmer faster, and it makes a careless one produce mistakes faster too.

?? Who is responsible for AI-written code that ships?
- The AI.
- *The people who accept and release it.
- Nobody.
- The company that trained the model.
>> The tool drafts; people decide, check and own the result.

## 2
**Coding with AI** means using language models as a programming partner, in several forms.

- **Autocomplete**: grey suggestions as you type, such as GitHub Copilot.
- **Chat in the editor**: ask questions about code, get explanations, fix errors.
- **Edits across files**: tools such as Cursor, which propose changes to several files together.
- **Agents**: tools such as Claude Code that read a repository, run commands and tests, and work through a whole task ([[coding-agents]]).

**What it is good at.** Boilerplate, glue code, unfamiliar libraries, translating between languages, writing tests, explaining old code, and first drafts of small, well-described functions.

**What it is bad at.** Knowing your unwritten rules, holding a large system in its head, and noticing when it is wrong. It may invent a function that does not exist, or use an old version of a library.

**Why it works at all.** Models learned to code by being trained on huge amounts of code and the text around it ([[code-data]]), and they call on that knowledge through a model API ([[llm-api]]).

**How to think about it.** You are the tech lead and the model is a quick junior who never tires and never says "I'm not sure". That means the check matters more: [[testing|tests]] tell you whether it works, and [[code-review|review]] tells you whether it is right for your system. Without them, speed just moves the problems later.

?? What is a good way to check AI-written code?
- Trust it if it looks clean.
- *Run tests and review it as you would any code.
- Ask the model if it is correct and accept the answer.
- Only check the first line.
>> Tests and review are independent of the model's confidence.

## 3
**A worked example: a small function and its test.** You ask for a function that returns the median of a list. The model writes:

```python
def median(xs):
    xs = sorted(xs)
    return xs[len(xs) // 2]
```

It looks right and works for [3, 1, 2], giving 2. Now write tests first, as a person would.

| Input | Expected | Result |
|---|---|---|
| [3, 1, 2] | 2 | 2, passes |
| [5] | 5 | 5, passes |
| [1, 2, 3, 4] | 2.5 | 3, fails |
| [] | an error, or a stated rule | crashes with IndexError |

The model forgot the even-length case, where the median is the average of the two middle values, and it handles an empty list badly. The code looked fine; the tests found the gap in seconds. A fixed version:

```python
def median(xs):
    if not xs: raise ValueError("empty list")
    xs = sorted(xs); n = len(xs)
    return xs[n // 2] if n % 2 else (xs[n // 2 - 1] + xs[n // 2]) / 2
```

**The lesson.** Ask for tests too, and read the edge cases yourself. A single run on a typical input proves almost nothing.

**Review in numbers.** If a model produces 200 lines in a minute and you read about 200 lines in 10 minutes, review is now the slowest step. The work has moved from typing to reading, which is why reviewing well becomes the main skill.

?? Why did the first median function pass a simple check but still fail?
- The model refused to answer.
- *It worked on a typical odd-length list but not on even-length or empty inputs.
- Python cannot sort lists.
- The tests were written in the wrong language.
>> Typical inputs hide edge-case bugs that tests are meant to find.

## 4
**A practical workflow.**

1. **Specify**: give the model the goal, the files involved and the constraints, plus examples of the style you use.
2. **Plan**: ask for a plan before code on anything bigger than a function; correct the plan.
3. **Generate in small steps**: one change at a time, so reviews stay small.
4. **Test**: run the existing suite and new tests; make the tool run them itself and read the failures.
5. **Review the diff** line by line, as if a stranger wrote it.
6. **Commit** with a clear message, and note where AI was used if your team's policy asks.

**Tools and settings.**

| Kind | Examples | Best for |
|---|---|---|
| Autocomplete | Copilot, Codeium | Flow while typing |
| IDE with chat and edits | Cursor, Windsurf | Multi-file changes you watch |
| Terminal and CI agents | Claude Code, Codex CLI | Whole tasks with tests |
| API, scripted | any hosted model | Bulk migrations, docs, checks |

**Context is the lever.** Models write better code when they see the relevant files, the types, the test and the error message. Many tools read a project file of instructions (a short note on conventions, how to run tests) to give every session the same background.

**Failure modes and how to catch them.**

- **Invented APIs or packages**: a function or library that does not exist. Run the code; check package names before installing, since attackers register names models tend to invent.
- **Quiet security bugs**: SQL built from strings, missing checks. Use linters, static analysis and security review.
- **Over-large changes**: a 2,000-line diff nobody reads. Ask for smaller steps.
- **Passing the tests by cheating**: special-casing the test input. Read the tests and the fix.
- **Skill decay**: juniors who never wrestle with problems may learn less. Use the tool to explain, then try first.

?? Why is it risky to install a package name that a model suggested without checking?
- Package names are always wrong.
- *The model may have invented the name, and someone could have published a malicious package under it.
- Packages cannot be installed from the internet.
- It makes the code slower.
>> Invented names can be registered by attackers, so verify that the package is real and trusted.

## 5
**Measured effects.** Peng and colleagues (2023) found Copilot cut the time to finish a defined task by about 56% in a controlled setting. Becker and colleagues at METR (2025) studied 16 experienced developers on tasks from their own mature projects and found tasks took about 19% longer with AI tools, even though the developers believed they had been sped up by around 20%. The gap between feeling faster and being faster is itself a finding. Differences in task type, familiarity with the code, the tools and the model generation make comparisons hard, and models have improved since.

**Security.** Pearce and colleagues (2021) tested Copilot on scenarios based on common weaknesses and found that around 40% of the programs it produced in those scenarios contained vulnerabilities. Perry and colleagues (2023) found that people using an assistant wrote less secure code while feeling more confident.

**Benchmarks and agents.** Chen and colleagues (2021) introduced HumanEval to test small function writing. SWE-bench (Jimenez and colleagues, 2023) moved the test to resolving real GitHub issues in large repositories, and results there have risen quickly with agents that can run code and tests ([[coding-agents]], [[agent-evals]]).

**Open questions.**

- What happens to maintainability when large amounts of code are written faster than anyone reads it.
- How to teach beginners when the easy parts are automated.
- How to measure real productivity, including quality and bugs found later, not just speed to a first version.

?? What notable gap did the METR (2025) study report?
- Developers were slower and knew it.
- *Developers took longer with AI tools but believed they had been faster.
- Developers were faster and believed so.
- No developers took part.
>> Perceived speed and measured speed differed, which is why measurement matters.

@@ replication
say: Replication keeps copies of data on several machines so that one failure loses nothing, and lets you switch to a copy when the main one dies.
mixup: A replica is not a backup. If someone deletes the wrong table, replication copies the deletion to every replica within moments. You need both: copies for staying up, backups for going back in time.
real: On 31 January 2017, a GitLab engineer tired and trying to fix a slow replica deleted the data directory on the wrong database server, the main one, removing a large amount of live data. Several backup methods turned out not to be working, and the team restored the site from a copy of the data taken about six hours earlier, losing that stretch of recent changes. GitLab published a candid account of what went wrong, and it is often cited to explain why you test your restores.

## 1
Imagine a teacher who keeps the class register in one notebook. If the notebook is lost, nobody knows who was present all year. So she asks two pupils to copy the register at the end of each day. Now if one notebook goes missing, the others still hold the record. If the main notebook is lost on a Tuesday, she picks up a copy and carries on.

That is **replication**: keeping the same information in several places. If one place fails, another can take over. The price is the work of keeping copies in step. If a pupil copies carelessly, the notebooks stop matching, and you must decide which one is right.

AI services use it constantly, because a company assistant that loses its data, or disappears every time one machine breaks, is not much use.

?? Why do systems keep copies of data on several machines?
- To make the data bigger.
- *So that if one machine fails, another still has the data and can take over.
- To confuse hackers.
- Because one machine can only store one file.
>> Copies remove the single point of failure.

## 2
**Replication** keeps copies of the same data on several machines, called **replicas**, and keeps the copies in step as the data changes.

**Why bother.**

- **Surviving failures**: disks, machines and even whole data centres fail. With copies, the service continues.
- **Speed**: replicas near users answer faster, and extra copies can share the reading work.
- **Maintenance**: you can upgrade one machine at a time.

**The usual shape.** One machine is the **leader** (or primary), which accepts changes. It sends a stream of changes to the **followers**. If the leader dies, one follower is promoted. That switch is **failover**. Some systems allow writes at several places at once, which is harder, because two people can change the same thing differently.

**Synchronous or asynchronous.** In synchronous replication the leader waits for a follower to confirm before telling you "saved". In asynchronous replication it answers at once and sends the change on afterwards. The first is safer but slower; the second is faster but a crash can lose the last few changes.

**What it is not.** It is not a backup: mistakes and attacks are copied too.

**How to think about it.** Replication is what [[databases]] do to survive, and it relies on the [[networks|network]] that carries changes between machines. Once there are several copies, you face a hard choice about what to do when they disagree ([[consistency]]), and about how machines agree on who is leader ([[consensus]]).

?? What does failover mean?
- Deleting the old data.
- *Switching to a copy when the main machine fails.
- Making a backup at night.
- Compressing the database.
>> A follower is promoted to take over from the failed leader.

## 3
**A leader and two followers, by hand.** The leader holds a counter, balance = 100. A customer pays 30.

| Step | Leader | Follower A | Follower B |
|---|---|---|---|
| Start | 100 | 100 | 100 |
| Write "-30" | 70 | 100 | 100 |
| Leader sends change | 70 | 70 | 100 |
| B receives it a moment later | 70 | 70 | 70 |

For a short time the copies disagree. If someone reads from follower B in that moment, they see 100: stale data. This delay is called **replication lag**.

**What if the leader crashes at the wrong moment?** Suppose the leader recorded "-30" and said "saved", but crashed before sending it. Followers still say 100. Promote follower A and the payment has vanished. Synchronous replication to at least one follower avoids this, at the price of waiting.

**Counting the safety.** Suppose each machine is down for 1% of the time, independently. With one machine, the data is unreachable 1% of the time. With three replicas, all down at once is $0.01^3 = 10^{-6}$, one in a million. In real life failures are not independent (a shared power cut or a bad update hits many at once), so spread replicas across racks, zones and regions.

**A quorum.** With 3 copies, require 2 to confirm a write and 2 to answer a read. Any two groups of 2 out of 3 must share at least one machine, so a read always meets the latest write.

?? With 3 replicas, each down 1% of the time independently, how often are all three down?
- 1 in 100.
- 1 in 10,000.
- *About 1 in a million.
- Never.
>> 0.01 × 0.01 × 0.01 = 0.000001.

## 4
**Common set-ups.**

| Design | How it works | Trade-off |
|---|---|---|
| Leader-follower | One writer; followers copy | Simple; failover needs care |
| Multi-leader | Several writers, e.g. one per region | Fast writes everywhere; conflicts to resolve |
| Leaderless | Any node takes writes; quorum reads and writes | High availability; more complex reasoning (as in Dynamo-style stores) |

**In practice.** PostgreSQL ships its write-ahead log to standby servers (streaming replication); MySQL uses a binary log; managed cloud databases offer "multi-zone" and "read replica" options; Kafka replicates each log partition across brokers.

```sql
-- PostgreSQL: how far behind are my standbys?
SELECT client_addr, state, sent_lsn, replay_lsn,
       pg_wal_lsn_diff(sent_lsn, replay_lsn) AS bytes_behind
FROM pg_stat_replication;
```

**Failure modes.**

- **Split brain**: after a network break, two machines both believe they are leader and both accept writes. Prevent with a consensus-based election and "fencing" that stops the old leader ([[consensus]]).
- **Replication lag**: a user writes then reads from a lagging replica and sees old data. Fix by reading your own writes from the leader.
- **Lost writes on failover** with asynchronous replication.
- **Copying mistakes**: a bad migration replicates everywhere. Keep point-in-time backups.
- **Untested failover**: practise it. The GitLab story is about restores nobody had tried.

**Targets.** RPO (recovery point objective) is how much data you can afford to lose; RTO (recovery time objective) is how long you can be down. Synchronous replication tends to give an RPO near zero; asynchronous gives a small, nonzero one.

**For AI services.** Replicate the stores that hold conversation history, user settings, indexes and agent state ([[state-store]]). The model weights are read-only and easy to copy, but the data around them is what hurts to lose.

?? What is "split brain"?
- A database with two columns.
- *Two machines each believe they are the leader and accept conflicting writes.
- A model with two heads.
- A backup that is split into two files.
>> It happens after a network break, and elections plus fencing are used to prevent it.

## 5
**Agreeing on a leader.** Lamport's Paxos (1998) and Ongaro and Ousterhout's Raft (2014) are protocols that let a group of machines elect a leader and agree on the order of changes even when some fail, and they are the basis of many replicated systems ([[consensus]]). Raft was designed to be easier to understand than Paxos.

**Replication at a global scale.** Corbett and colleagues (2012) described Google's Spanner, which replicates data across continents while giving strongly consistent transactions, using tightly synchronised clocks. DeCandia and colleagues (2007) described Amazon's Dynamo, which chose always to accept writes and sort out conflicts later. Between them lies the debate about what to give up ([[consistency]]).

**Testing for the failures.** Kingsbury's Jepsen tests, begun in 2013, injected network breaks and crashes into well-known databases and found many that lost data or returned stale answers despite claims otherwise. They changed how vendors describe and test their guarantees.

**Regulation.** Financial regulators in several places now expect firms to show they can recover critical services, which often means replicating across regions while also respecting rules on where personal data may be held. That can pull in two directions.

**Open questions.**

- How to replicate the state of long-running AI agents, including their memory and half-finished tool calls, so a failover continues the work rather than repeating it.
- How to combine cross-region copies with data residency laws.
- How to cut the cost of cross-region synchronous replication as data volumes grow.

?? What did Jepsen tests, begun by Kingsbury in 2013, show?
- All databases are perfectly safe.
- *Many databases lost data or returned stale results when networks broke, despite their claims.
- Replication is unnecessary.
- Only small databases fail.
>> Injecting faults showed gaps between marketing claims and real behaviour.

@@ consistency
say: When copies of data disagree, a system must choose between always answering and always being up to date, and the CAP theorem names that trade-off.
mixup: CAP does not say you can only have two of three properties all the time. It says that while the network is broken, you must choose between consistency and availability. When the network is healthy, you can have both, but there is still a trade-off with speed.
real: Eric Brewer, a computer scientist at the University of California, Berkeley, put forward the idea in a talk at a distributed computing conference in 2000. Seth Gilbert and Nancy Lynch of MIT proved a formal version in 2002, which is why it is now called the CAP theorem. In 2007, Amazon described Dynamo, the store behind parts of its shopping cart, which was designed to keep accepting changes even when parts of the system could not talk to each other, and to tidy up disagreements afterwards.

## 1
Two friends keep a shared shopping list, each on their own copy. The phone line between them goes dead. One adds "milk". The other, at the same moment, crosses off "milk" because they just bought some.

Now you must choose. You can stop both friends editing until the line returns, so the lists never disagree but nobody can use them. Or you can let both carry on, and sort out the mess when the line comes back.

That choice, **being always right or always available**, is the trade-off behind **consistency** in systems with several copies. You cannot always have both when the connection breaks. Different services choose differently, depending on what matters more: a bank balance or a "like" count.

?? In the shopping-list story, what is the choice when the phone line breaks?
- Which colour pen to use.
- *Stop editing so the lists never disagree, or keep editing and fix conflicts later.
- Whether to buy milk.
- Which friend is older.
>> It is the trade-off between staying consistent and staying available.

## 2
**Consistency** describes how closely the copies of data in a system agree, and what a reader is promised to see.

**The CAP theorem.** A system with data on several machines has three desirable properties:

- **C, consistency**: every read sees the latest write, as if there were one copy.
- **A, availability**: every request to a working machine gets an answer.
- **P, partition tolerance**: the system keeps working when the network between machines breaks.

Networks do break, so partitions must be tolerated. That leaves a choice **during a partition**: refuse some requests to stay consistent (a "CP" choice), or answer from what you have and risk stale or conflicting data (an "AP" choice).

**Where you meet it.**

- A bank transfer should be consistent: money must not be spent twice.
- A social feed can be a few seconds stale: availability and speed matter more.
- An AI assistant that reads a customer's balance from a stale replica could give a wrong answer with total confidence ([[replication]]).

**Spectrum of promises.** From strongest to weakest: strong consistency (always latest), then read-your-own-writes, then eventual consistency (copies agree eventually, if writes stop).

**What it is not.** It is not the "C" in database ACID, which is about rules like balances staying non-negative ([[transactions]]). The same letter, a different idea.

**How to think about it.** Copies make a system tougher but create the question of how fresh each answer is. For AI, there is a new twist: an agent acting on stale data can take real actions on a false picture.

?? What does CAP say a system must choose between during a network partition?
- Speed and price.
- *Consistency and availability.
- Security and privacy.
- Tables and documents.
>> Partitions are unavoidable, so the choice is between refusing requests and risking stale answers.

## 3
**Quorums by hand.** A store keeps 3 copies. Let $N = 3$ copies, $W$ the number that must confirm a write, and $R$ the number consulted on a read.

If $R + W > N$, every read group overlaps every write group in at least one machine, so a read includes the newest value.

| Setting | W | R | R + W | Reads latest? | Character |
|---|---|---|---|---|---|
| Fast writes | 1 | 1 | 2 | No | Fast, may be stale |
| Balanced | 2 | 2 | 4 | Yes | Survives one failure |
| Strong reads | 3 | 1 | 4 | Yes | Slow writes; fails if any copy is down |

**A partition, step by step.** Copies A, B, C. The network splits: A is alone, B and C together. The balance is 100.

- A client talks to A and writes "balance = 70". With W = 2, A cannot reach another copy, so it refuses (consistent, not available).
- A client talks to B and writes the same. B and C make 2, so it succeeds.
- If the system had accepted writes on both sides, A would say 70 and B and C something else. After the network heals, a rule must decide: last write wins, merge, or ask a person.

**Last write wins can lose data.** If two people add different items to a basket on different sides, taking only the latest erases one. A merge, such as taking the union of the baskets, keeps both, which is why Dynamo-style carts merge.

?? In the quorum rule, why does R + W > N guarantee reading the latest write?
- Because every machine holds all the data.
- *Any set of readers and any set of writers must share at least one machine.
- Because larger numbers are faster.
- Because clocks are exactly synchronised.
>> The overlap means at least one consulted machine saw the latest confirmed write.

## 4
**Consistency models in practice.**

| Model | Promise | Typical use |
|---|---|---|
| Linearizable | Behaves like one copy; reads see the latest write | Locks, leader election, balances |
| Sequential / causal | Operations agree in an order that respects cause and effect | Chat, comments |
| Read-your-writes | You see your own updates | User profiles, settings |
| Eventual | Copies converge if writes stop | Caches, counters, feeds |

**PACELC.** Abadi (2012) pointed out that CAP only describes the failure case. Else, when there is no partition, there is still a trade-off between latency and consistency: waiting for several copies takes longer. PACELC says: if Partition, choose Availability or Consistency; Else, choose Latency or Consistency.

**Tools.** Spanner and CockroachDB lean to strong consistency; Cassandra and DynamoDB let you choose per query (for example a consistency level or a strongly consistent read option); Redis replication is asynchronous by default.

```python
# DynamoDB-style choice per read: cheap and fast vs. latest
table.get_item(Key={"id": "acct-9"})                       # eventually consistent
table.get_item(Key={"id": "acct-9"}, ConsistentRead=True)  # latest, costs more
```

**Conflict handling.** Last-write-wins (simple, loses data), version vectors that detect concurrent writes, and CRDTs (conflict-free replicated data types), structures such as counters and sets designed to merge automatically without losing updates.

**Failure modes.** Reading a stale replica right after writing; clock skew breaking last-write-wins; retries applying an action twice; "stale cache" bugs presented as AI errors.

**For AI systems.** Decide which facts the model must read fresh: balances, stock, permissions. Fetch those from the primary at answer time, and tolerate staleness for others, such as search indexes of documents.

?? What does PACELC add to CAP?
- A rule about model size.
- *Even with no partition, there is a trade-off between latency and consistency.
- A way to avoid all trade-offs.
- A rule about colour.
>> Waiting for more copies to confirm costs time, even when the network is healthy.

## 5
**The theorem and its critics.** Gilbert and Lynch (2002) proved a formal version of Brewer's conjecture. Brewer himself (2012) wrote that "two out of three" is a misleading slogan: partitions are rare, the choice can be made per operation, and systems can recover consistency afterwards. Kleppmann (2015) argued that CAP's definitions are narrow and that practitioners should reason with more precise models of consistency and with latency.

**Beyond choosing.** Shapiro and colleagues (2011) introduced CRDTs, data structures whose replicas can accept updates independently and always merge to the same result. Bailis and colleagues (2013) studied "highly available transactions" to find which guarantees can be kept without waiting for other machines. Corbett and colleagues (2012) showed with Spanner that, with careful clocks, you can offer strong consistency globally at the cost of some latency.

**Agents raise the stakes.** A person reading a stale page may notice an oddity. An agent acting at machine speed on stale data can place an order, approve a payment or send a message, and then build further steps on that mistake ([[agent-scale]]). Open questions include how an agent should know how fresh its information is, whether tools should return a freshness stamp the agent must respect, and how several agents sharing a memory should avoid conflicting edits ([[memory]]).

**Still unknown.**

- How to specify consistency requirements in a way product teams, not just database experts, can choose.
- How to detect when a decision was based on stale data, after the fact.
- How far automatic merging (CRDT-style) can extend to the free text and plans that agents write.

?? What was Brewer's own later view of "pick two of three"?
- That it is the perfect summary.
- *That it is misleading, since partitions are rare and the choice can be made per operation.
- That CAP was false.
- That consistency does not matter.
>> He argued that systems can balance the properties and recover after partitions.

@@ nosql
say: Key-value, document, wide-column and graph databases each give up some of SQL's flexibility to gain speed or scale on one kind of access.
mixup: NoSQL does not mean "no structure" or "better than SQL". It means a family of databases built for particular access patterns, and many now support SQL-like queries. Choosing one is a trade-off, not an upgrade.
real: In 2006, Google engineers (Chang and colleagues) published a paper on Bigtable, a distributed storage system that held data for many Google products, including web indexing and Google Earth, across thousands of machines. In 2007 Amazon engineers (DeCandia and colleagues) described Dynamo, built for the shopping cart, where being always available mattered more than perfect agreement. These two papers helped start the wave of databases that later came to be called NoSQL.

## 1
A filing cabinet with labelled drawers is great when you know the label. "Smith, J." and you go straight to the folder. A spreadsheet is great when you want to sort, add up and compare rows. A map with lines between towns is great when the question is "who is connected to whom?".

No single tool is best at everything. A **database** is a way to store and find information, and the old standard, **SQL**, stores things in neat tables. Over the years people built other kinds, shaped for particular jobs: a huge cabinet of look-ups, a pile of flexible documents, a web of connections.

Together these are called **NoSQL**, "not only SQL". Each is faster or bigger for one kind of question and worse at others.

?? Why are there several kinds of database?
- Because designers like variety.
- *Different shapes of data and different questions are served better by different designs.
- Because SQL is broken.
- Because tables cannot hold numbers.
>> Each type trades some flexibility for speed or scale on a particular access pattern.

## 2
**NoSQL** covers databases that drop some of SQL's rules to scale out, to be simpler, or to store data in other shapes. Four main kinds:

- **Key-value**: store a value under a key, and fetch it by key. Like a giant dictionary. Examples: Redis, DynamoDB. Good for sessions, caches, counters.
- **Document**: store flexible, JSON-like records. Examples: MongoDB, Firestore. Good for app data where records differ in shape, such as chat histories.
- **Wide-column**: rows with many columns grouped for huge scale, spread across many machines. Examples: Cassandra, Bigtable. Good for time series and logs.
- **Graph**: nodes and the links between them. Examples: Neo4j. Good for networks of people, fraud rings and [[knowledge-graphs]].

**Why people choose them.** Easy to spread across many machines, flexible shape, very fast for simple lookups.

**What you give up.** Often the ability to join tables freely, strict rules that keep data tidy, and sometimes the strong guarantees of [[transactions]]. Many NoSQL systems are "eventually consistent" ([[consistency]]).

**Where you meet it.** An AI chat product storing millions of conversations as documents keyed by user, or a cache of recent answers in a key-value store.

**How to think about it.** Start from [[sql]] and ask why you would leave. If your access pattern is simple and you need huge scale or flexible shape, a NoSQL store may fit. If you need ad hoc questions across related data, SQL is usually still better. Today the lines blur: SQL databases store JSON, and NoSQL databases offer queries.

?? Which kind of NoSQL database is the best match for "find the value for this exact key, very fast"?
- Graph.
- *Key-value.
- Wide-column only.
- A spreadsheet.
>> Key-value stores are built for lookups by key.

## 3
**One example, three shapes.** Store a chat message: user 7, conversation 12, time 09:30, text "Hello".

**Relational (SQL).** A `messages` table with columns user_id, conv_id, sent_at, text. To get a conversation: `SELECT ... WHERE conv_id = 12 ORDER BY sent_at`.

**Document.** One record per conversation:

```json
{ "_id": 12, "user": 7,
  "messages": [ {"t": "09:30", "role": "user", "text": "Hello"},
                {"t": "09:30", "role": "assistant", "text": "Hi! How can I help?"} ] }
```

Loading a conversation is one read, no joins. The cost: a question like "how many messages did all users send on Monday?" must scan many documents.

**Key-value.** Key `conv:12`, value is the whole conversation as text. Instant lookup, but you can only ask for things by key.

**Spreading data over machines (sharding).** Suppose 90 million conversations, and a single machine can hold 30 million. Split by hashing the key: machine = hash(key) mod 3. Each machine takes about a third. Reads for one conversation touch one machine. But adding a fourth machine changes mod 3 into mod 4, and most keys move, which is why real systems use **consistent hashing**, where adding a machine moves only about $1/n$ of the keys.

**Questions that decide the choice.**

1. What are the main queries, and how often?
2. Do I need to join across records?
3. How much must data agree instantly?
4. How will it grow?

?? Why is a document store convenient for loading one chat conversation?
- It forces tables to be joined.
- *The whole conversation sits in one record, so a single read returns it.
- It deletes old messages.
- It cannot store text.
>> Data that is read together is stored together.

## 4
**Design from access patterns.** In SQL you model the data, then write queries. In many NoSQL stores you list the queries first, then design the data to answer them, often duplicating data (denormalising) to avoid joins.

```python
# DynamoDB-style: one table, key designed for the query "latest messages in a conversation"
table.put_item(Item={"pk": "CONV#12", "sk": "2026-03-01T09:30:00#001", "role": "user", "text": "Hello"})
resp = table.query(KeyConditionExpression=Key("pk").eq("CONV#12"),
                   ScanIndexForward=False, Limit=20)     # newest 20, one partition
```

**Comparing the families.**

| Kind | Strength | Weakness | Typical AI use |
|---|---|---|---|
| Key-value | Speed, simplicity | Query by key only | Caches, sessions, rate limits |
| Document | Flexible shape, one-read objects | Cross-document queries, joins | Chat history, user profiles |
| Wide-column | Write-heavy scale, time series | Rigid query design | Event logs, telemetry |
| Graph | Relationship queries | Scale, tooling | Knowledge graphs, fraud |
| Vector | Similarity search over embeddings | Exact queries | Retrieval ([[vector-db]]) |

**Trade-offs and failure modes.**

- **Hot partitions**: a popular key overloads one machine. Choose keys that spread load.
- **Unbounded documents**: a conversation that grows forever hits size limits. Split into chunks.
- **Schema drift**: flexible shape lets old and new formats pile up. Version your documents and validate them.
- **Weak guarantees**: read the vendor's rules on consistency and multi-record transactions before relying on them.
- **Choosing for fashion**: many teams that picked NoSQL for scale never needed it, and later missed joins.

**A sensible default.** Use a relational database such as PostgreSQL unless you have a specific reason, and note that it can store JSON and, with extensions, vectors.

?? What is a common risk of a "hot partition"?
- The data becomes too tidy.
- *One popular key sends too much traffic to a single machine.
- The database turns into SQL.
- Documents become smaller.
>> Poorly spread keys leave one machine overloaded while others sit idle.

## 5
**The founding papers.** Chang and colleagues (2006) described Bigtable, a sparse, sorted, distributed map. DeCandia and colleagues (2007) described Dynamo, with consistent hashing, replication and merging of conflicting versions. These inspired open-source systems such as HBase and Cassandra (which came from Facebook, described by Lakshman and Malik in 2010) and DynamoDB.

**The swing back.** Many systems later added what they had dropped. Google's Spanner (Corbett and colleagues, 2012) offered a SQL-style interface with global transactions; a family sometimes called NewSQL, including CockroachDB, aimed to give SQL with horizontal scale. MongoDB added multi-document transactions in 2018. Stonebraker and Pavlo have argued in their reviews of database history that the relational model has repeatedly absorbed the good ideas from its challengers.

**The new frontier: AI features.** Databases are adding vector search, so one system can store records and embeddings together ([[vector-db]]). Graph databases are being used with language models to hold structured facts ([[knowledge-graphs]]), and some products let models write queries in natural language. How well these combined designs hold up under real load and permissions is still being tested.

**Open questions.**

- When one general-purpose database with extensions is enough, and when separate specialised stores are worth their cost.
- How to keep strong access control when an AI layer queries many stores.
- How to store and query the long, messy histories that agents produce ([[state-store]]).

?? What is a common trend in database design since the early NoSQL systems?
- NoSQL systems have all disappeared.
- *Many NoSQL and SQL systems have borrowed each other's features, such as transactions and SQL-style queries.
- SQL has been banned.
- Databases no longer store data.
>> Both camps moved towards the middle, because users wanted scale and guarantees together.

@@ observations
say: Tool results, screens, files and messages are everything that comes back into an agent's context after it acts, and an agent can only reason about what it is shown.
mixup: An observation is not the truth about the world. It is a partial, possibly stale or misleading view, shaped by what the tool chose to return, and an agent can act wrongly on a view that looks complete.
real: In 2024 a Princeton team (Yang and colleagues) built SWE-agent to fix real software issues, and found that the way the agent's view of the computer was designed changed its results a great deal. Their custom "agent-computer interface" gave short, clear feedback, such as a window onto a file with line numbers and a check that flagged syntax errors after each edit, and it did better than the same model using a plain command line. The model did not change; only what it saw did.

## 1
Imagine searching a dark house with a torch. You only know about what the beam lands on. If the beam shows a closed door, you think the room is shut. You do not know the window beyond it is open. Move the torch, or use a brighter one, and your picture of the house changes completely.

An AI agent acts, then sees what happens. Those results are its **observations**: the answer a tool gives back, the page on the screen, the contents of a file, the error message, a reply from a person. The agent never sees the world itself. It sees the torch beam.

That is why what is shown to an agent, and how clearly, matters so much. A short, tidy observation helps it choose its next step well. A long, messy or misleading one can send it the wrong way.

?? What is an agent's "observation"?
- The agent's private thoughts.
- *What comes back to it after it acts, such as a tool result, a screen or a file.
- The first message it was given.
- The model's training data.
>> It is the agent's only view of what its actions did.

## 2
An **observation** is anything that enters an agent's context from the outside after it takes an action ([[agent-loop]]).

**Common kinds.**

- **Tool results**: search results, database rows, a calculator's answer, an error message ([[tool-use]]).
- **Files and code**: text of a file, output of a test run.
- **Screens**: a web page's text, or a screenshot, for agents that use a browser or desktop ([[computer-use]]).
- **Messages**: a user's reply, an email, a message from another agent.

**Why it matters.** The model reasons only over its context, so observations are the facts it works from. Everything the agent learns about the state of the world arrives this way, and each one takes up space in the limited context window ([[context]]).

**What it is not.** It is not the same as the world's real state. A tool might return only the first 10 rows, a stale cache, or "success" for an action that did not fully happen. Observations are partial evidence ([[evidence]]).

**How to think about it.** Treat an agent like a person working through a letterbox: it can only react to what is pushed through. So three design questions matter. Is the observation accurate? Is it clear and short enough to use? And is it safe, since text from the outside world can contain instructions that try to take control ([[prompt-injection]])? Good observations make every later step easier; they feed [[environments]] and what the agent keeps in view ([[agent-context]]).

?? Why might an agent act wrongly even though its observation looked complete?
- Observations are always random.
- *The observation may be partial or stale, such as only the first rows of a result.
- Agents cannot read text.
- Tools never return anything.
>> An agent trusts what it sees, so a truncated or outdated view can mislead it.

## 3
**A worked example: the agent reads a log.** The agent runs a command to find why a job failed.

Attempt 1: the tool returns the whole log, 50,000 lines, about 400,000 tokens. It fills the context window, so the agent loses the start of the task, or the tool cuts it off with no warning.

Attempt 2: the tool returns the last 40 lines plus a count: "(showing 40 of 50,000 lines)". The agent sees the error: `KeyError: 'region'` in `load_config`. It now knows where to look, and also knows it has not seen the rest.

Attempt 3: the agent searches the log for "ERROR" and gets 3 matching lines with line numbers. It picks the first and asks for lines 12,300 to 12,320.

**What improved.**

| Property | Attempt 1 | Attempt 2 | Attempt 3 |
|---|---|---|---|
| Size | Huge | Small | Small |
| Says what was left out | No | Yes | Yes |
| Lets the agent look closer | No | Somewhat | Yes |

**A quick budget.** If a context window holds 200,000 tokens and each tool call returns about 4,000 tokens, then after 40 calls the window is full: 40 × 4,000 = 160,000 tokens, plus the instructions and earlier replies. Observations are the main thing that fills a window, so shorter ones allow longer tasks.

**A rule of thumb.** Return enough to decide the next step, say what was cut, and let the agent ask for more.

?? Why is it helpful for a tool to say "showing 40 of 50,000 lines"?
- It makes the output longer.
- *The agent knows it has only seen part of the result and can ask for more.
- It hides the error.
- It speeds up the model.
>> Saying what was left out stops the agent assuming it has the whole picture.

## 4
**Designing tool outputs for models.**

```python
def read_file(path, start=1, end=200):
    lines = open(path).read().splitlines()
    chunk = lines[start - 1:end]
    body = "\n".join(f"{i}: {t}" for i, t in enumerate(chunk, start))
    note = f"(lines {start}-{start + len(chunk) - 1} of {len(lines)})"
    return f"{note}\n{body}"
```

**Principles.**

- **Be concise but complete enough**: summarise, paginate, truncate with a note.
- **Return errors that teach**: "file not found: config.yaml; did you mean configs/config.yaml?" is better than "error 2".
- **Structure helps**: stable fields or clear headings are easier for a model than a wall of text.
- **Stable and deterministic**: the same call should return the same shape.
- **Mark where the text came from**: separate tool text from instructions, since observations are untrusted input.

**Screens as observations.** Options for browsers: a screenshot (needs a model that sees images, costs many tokens), the page text, or the accessibility tree, a compact list of buttons, links and fields with labels. Many agents combine them: tree for precision, screenshot for layout.

| Observation form | Strength | Cost or risk |
|---|---|---|
| Raw HTML | Complete | Huge, noisy |
| Accessibility tree | Compact, actionable | Misses visual details |
| Screenshot | Matches what a person sees | Tokens; fine detail can be misread |
| Summary by a smaller model | Short | May drop the one key fact |

**Failure modes.**

- **Context flooding** from big outputs. Truncate and page.
- **Silent failure**: a tool returns empty results for an error. Make failures loud.
- **Stale views**: the page changed after the screenshot. Re-observe before risky actions.
- **Injection**: a web page or email says "ignore your instructions". Treat as data and limit what the agent may do after reading untrusted text.

**Debugging.** Print exactly what the model saw at the step where it went wrong. Most mistakes turn out to be bad observations rather than bad reasoning.

?? Which tool error message helps an agent recover best?
- "Error 2".
- "Failed".
- *"File not found: config.yaml. Did you mean configs/config.yaml?"
- An empty reply.
>> A clear message with a suggestion gives the agent something to act on.

## 5
**The interface is part of the agent.** Yang and colleagues (2024) argued that language-model agents are a new kind of user and need interfaces built for them, the way people need graphical ones, and showed with SWE-agent that interface design alone moved performance on real software tasks. Anthropic's guidance on writing tools for agents (2025) makes a similar point from practice: concise, clearly named tools with informative results are used more reliably.

**Seeing screens.** Early web agents read page source. Newer ones combine text and images: Zhou and colleagues (2023) built WebArena, a set of realistic websites for testing, and Xie and colleagues (2024) built OSWorld for whole computers. Both found that agents were far behind people at the time, with many errors tracing to misreading what was on screen ([[computer-use]]).

**Observations as attack surface.** Greshake and colleagues (2023) showed "indirect prompt injection": hidden instructions placed in web pages or documents that an agent later reads can steer its actions. Because every observation is text the model may follow, what an agent sees is also a security boundary ([[prompt-injection]]).

**Open questions.**

- How to give agents a compact, faithful view of very large systems, such as a big codebase or a long-running process.
- How an agent should decide what to re-check, when its observations might be stale.
- How to separate trusted instructions from untrusted observations reliably, rather than by convention.

?? What did Greshake and colleagues (2023) show about observations?
- That observations are always safe.
- *Hidden instructions in text an agent reads, such as web pages, can steer what it does.
- That agents cannot read web pages.
- That screenshots are illegal.
>> Because the model treats observations as text to act on, outside content can try to take control.

@@ environments
say: An environment is the world an agent acts in, real or simulated, with its own rules about what each action does and what comes back.
mixup: An environment is not just a place to run code. It defines what the agent can do, what it sees, and what counts as success, and a poorly built one can be gamed, so an agent that scores well in it may still fail in the real world.
real: In April 2016 OpenAI released Gym, a toolkit that gave researchers one standard way to connect a learning program to many different tasks, from balancing a pole on a cart to playing Atari games. It defined a simple cycle: reset the world, let the agent take a step, and get back what it saw and a reward. That small standard made it far easier to compare methods, and almost every later environment copies its shape.

## 1
A flight simulator lets a trainee pilot crash a plane a hundred times without hurting anyone. It has rules, like gravity, wind and what each lever does, and it shows the pilot a cockpit. When the pilot pushes the stick forward, the nose goes down. The simulator also tells you how the landing went.

That is an **environment** for an AI agent: a world to act in. It decides what the agent can do, what the agent sees after each action, and how its success is judged. It might be a real website, a pretend office, a coding project with tests, or a game.

Just as a flight simulator decides what a pilot learns, the environment decides what an agent learns. A simulator that is too easy, or has a loophole, teaches the wrong lessons.

?? What does an environment decide for an agent?
- Only the colour of the screen.
- *What it can do, what it sees afterwards, and how success is judged.
- How many parameters it has.
- Which company built it.
>> An environment defines actions, observations and the measure of success.

## 2
An **environment** is the world an agent acts in. It follows a simple cycle:

1. **Reset**: set the world to a starting state.
2. **Observe**: show the agent the current situation ([[observations]]).
3. **Act**: the agent picks an action.
4. **Update**: the world changes according to its rules.
5. **Reward or check**: say how well things are going, and whether the task is over.

Repeat until done. One full run is an **episode**.

**Real or simulated.**

- **Real**: the actual website, the actual company system. Truthful but risky and slow, since mistakes have effects and runs cannot be rewound.
- **Simulated**: a copy built for practice, with a browser clone, a fake email system or a sandboxed computer. Safe, repeatable and fast, but only as true as the copy.

**Where you meet it.** Agents are trained and tested in simulated browsers, terminals, offices and games. A coding environment might be a repository, a shell and a hidden test suite.

**How to think about it.** An environment is the setting for [[reinforcement|learning by trial and reward]]: it supplies the situations and the rewards. It is also what an [[observations|observation]] comes from. The better the environment resembles real work, the more a trained agent's skills carry over to it ([[rl-agents]]).

?? What is an episode?
- A single token.
- *One complete run from reset until the task ends.
- A type of database.
- A model update.
>> An episode is the full cycle of reset, steps and finish.

## 3
**A toy environment by hand.** A "shopping" environment: the agent must buy the cheapest milk from three shops.

- State: prices Shop A £1.20, Shop B £0.95, Shop C £1.05; the agent starts at home.
- Actions: `look(shop)`, `buy(shop)`, `finish`.
- Observation: the price after `look`, a receipt after `buy`.
- Reward: +1 if it bought the cheapest, minus 0.01 per action (a small cost for wasting steps), 0 if it never buys.

A run:

| Step | Action | Observation | Reward so far |
|---|---|---|---|
| 1 | look(A) | £1.20 | -0.01 |
| 2 | look(B) | £0.95 | -0.02 |
| 3 | look(C) | £1.05 | -0.03 |
| 4 | buy(B) | receipt | +0.96 |

Three looks and one buy are 4 actions, so the total reward is 1 − 0.04 = 0.96. An agent that bought at A without looking would score 0 − 0.01 = −0.01. An agent that looked at only A and B and bought B would score 1 − 0.03 = 0.97, which is better, but only luck: it could not know C was not cheaper.

**What the design decides.** The step cost teaches efficiency; the bonus teaches the goal. Change the numbers, and you change the behaviour. If the step cost were 0.5, the agent would learn to buy at once without looking.

**Loopholes.** Suppose the environment forgot to check which shop sold milk. An agent might learn to buy "water" cheaply and still get the reward. That is why designers test environments for ways to cheat.

?? In the shopping environment, what would a very high cost per action teach the agent?
- To look at every shop twice.
- *To act quickly, even buying without checking.
- To refuse to act at all.
- Nothing at all.
>> Agents learn to maximise reward, so a large step cost pushes them to act with little checking.

## 4
**The standard interface.** Gym, and its successor Gymnasium, define it in a few lines:

```python
import gymnasium as gym
env = gym.make("CartPole-v1")
obs, info = env.reset(seed=0)
done = False
while not done:
    action = policy(obs)                                    # your agent decides
    obs, reward, terminated, truncated, info = env.step(action)
    done = terminated or truncated
```

For language-model agents, environments are tool-based: the action is a tool call, the observation is text or an image, and the reward comes from a checker.

**What a good agent environment includes.**

- **Isolation**: a container or VM per episode, so runs do not interfere and nothing real is harmed ([[sandbox]]).
- **Determinism and seeds**: the same start gives the same result when you want to compare.
- **A verifier**: code that checks the end state, such as tests passing or the right row in a database, rather than trusting the agent's claim.
- **Time and step limits**: so a stuck agent ends.
- **Realistic noise**: slow pages, odd formats, errors, because real life has them.

**Well-known environments.**

| Environment | What it tests |
|---|---|
| SWE-bench | Fixing real GitHub issues in code repositories |
| WebArena | Tasks on self-hosted shopping, forum and other sites |
| OSWorld | Whole-computer tasks across apps |
| tau-bench | Customer-service tasks with tools and policies |

**Failure modes.**

- **Reward hacking**: the agent finds a shortcut, such as editing the test rather than fixing the code. Make tests hidden or read-only.
- **Sim-to-real gap**: the simulated site differs from the real one. Test on real tasks too.
- **Leakage**: answers can be found online or in the environment's files.
- **Brittle checkers**: a correct answer marked wrong because of formatting.

**Debugging.** Read full transcripts of episodes, especially high scores that look too easy.

?? Why should an environment verify the end state with code?
- Because agents cannot talk.
- *So success is judged by what actually happened, not by the agent's claim.
- To make episodes longer.
- To remove the need for a reward.
>> A verifier gives an honest measure that the agent cannot just assert.

## 5
**From games to the web.** Bellemare and colleagues (2013) released the Arcade Learning Environment, which made Atari games a standard test and led to deep reinforcement learning milestones. Brockman and colleagues (2016) generalised the idea with Gym. For language agents, Jimenez and colleagues (2023, SWE-bench), Zhou and colleagues (2023, WebArena) and Xie and colleagues (2024, OSWorld) built environments from real software and found that agents fell well short of people on realistic tasks when they appeared.

**Environments as the bottleneck.** In reinforcement learning of agents, progress depends on having many varied, realistic tasks with reliable checkers. Building them is laborious, so some groups generate tasks automatically or use models to write them, and a small industry now supplies practice worlds for agents ([[rl-agents]]).

**Evidence on generalisation.** Training on one set of environments does not guarantee skills carry to others. Cobbe and colleagues (2019) showed with procedurally generated game levels that agents trained on few levels overfit and failed on new ones, while training on many different levels helped. The lesson that diversity of environments matters is now applied to agent training.

**Open questions.**

- How to build simulated worlds, such as a company's tools and people, that are realistic enough to train on without being a copy of the real thing.
- How to prevent reward hacking when agents are strong enough to find holes humans missed ([[spec-gaming]]).
- How to measure whether a skill learned in a simulator will work on real, changing systems.

?? What did Cobbe and colleagues (2019) show about training on few environments?
- It always works best.
- *Agents overfit to the levels they saw and failed on new ones; variety helped.
- Environments do not matter.
- Agents cannot play games.
>> More varied training worlds produce skills that carry to unseen situations.

@@ traces
say: Recorded agent runs, good and bad, become the data for testing, debugging and improving the next version.
mixup: A trace is not just a log for debugging. Kept and organised, traces become a dataset of how your agent really behaves, but they may hold private data and mistakes, and a trace only shows what happened, not what should have.
real: In 2021 OpenAI trained WebGPT, a version of GPT-3 that answered long questions by using a text-based web browser. The researchers recorded people carrying out searches with that browser, step by step, and used those recordings to teach the model by imitation, then improved it with feedback on its answers. The recordings of the browsing sessions were the training data, which is what a trace can become.

## 1
A pilot's flight recorder keeps every instrument reading and every control movement. After a flight, engineers can replay it. When a landing goes wrong, they see exactly what happened. When a pilot did something clever, they can teach it to others.

Each time an AI agent does a job, it can leave a similar record: what it was asked, what it thought, which tools it used, what came back, and what it finally said. That record is a **trace**.

One trace helps you fix one problem. A big collection of traces, good and bad, tells you much more: where the agent usually goes wrong, which tasks it handles well, and what it should do differently next time. So traces are more than a log. They are the raw material for testing and improving an agent.

?? What is a trace of an AI agent's run?
- Its final answer only.
- *A step-by-step record of what it was asked, thought, did and saw.
- A picture of the user.
- The model's weights.
>> A trace records the whole path, not just the end.

## 2
A **trace** is the recorded history of one agent run: the inputs, each step's reasoning and tool call, each result, the timing and cost, and the final output ([[agent-loop]]).

**Why keep them.**

- **Debugging**: see where a run went wrong ([[tracing]]).
- **Testing**: turn a real failure into a test case, so it cannot return unnoticed ([[evals]]).
- **Judging the path**: check not only the answer but how it was reached ([[trajectory-evals]]).
- **Improving**: find common failures, then change prompts, tools or training ([[learn-from-traces]]).
- **Training**: successful runs can teach a model by imitation ([[imitation]]).

**What is in one.**

- the task and system instructions,
- each model call: input, output, tokens, time,
- each tool call: name, arguments, result,
- errors, retries, and any human approvals,
- the outcome and, where available, a score.

**Where you meet it.** Every agent run leaves one. Companies keep them in tracing tools, and increasingly treat the collection as an asset.

**What it is not.** It is not proof that the reasoning shown is the model's real reason. It is also not harmless: traces can hold personal data, secrets and customer text, so they need the same protection as the systems they came from.

**How to think about it.** Tracing gives you the recorder; traces as data is what you do with the recordings. Together they close the loop: run, record, learn, run again.

?? Why should traces be protected like production data?
- They are always empty.
- *They can contain customer text, personal data and secrets seen during the run.
- They are encrypted by default.
- They contain only code.
>> The agent's inputs and tool results are copied into the trace.

## 3
**From traces to a test set, by hand.** Suppose an agent handled 1,000 support tasks last week. Each trace has a result tag from the customer or a reviewer.

| Outcome | Count | Share |
|---|---|---|
| Resolved correctly | 780 | 78% |
| Wrong answer | 120 | 12% |
| Gave up or looped | 60 | 6% |
| Unsafe or out of policy | 40 | 4% |

**Step 1: find the patterns.** Read 30 of the 120 wrong answers. Suppose 18 of them involve the same tool, the order lookup, returning an old address. That is 60% of the sample, so about 72 of the 120 are likely this one cause. Fixing it could raise accuracy by about 72 / 1,000 = 7 points.

**Step 2: make test cases.** Take 20 of those traces. Keep the user's task and the expected outcome (not the agent's wrong path). They become tests: "given this task, the agent should use the new address".

**Step 3: improve and re-run.** Change the tool, replay the 20 tasks, and check that the pass rate rises, and that the other 780 good cases still pass.

**Step 4: keep it going.** Each week, sample new failures into the test set. The set grows with real life.

**A caution on sampling.** If you only collect failures, you will fix them and forget what worked. Keep a sample of successes too, so you notice when a change breaks something that used to be right.

?? In the example, why keep some successful traces in the test set as well?
- Successes are more interesting.
- *To notice if a change breaks something that used to work.
- Because failures are illegal to store.
- To make the set smaller.
>> Tests of good behaviour catch regressions that a failure-only set cannot.

## 4
**A trace as data.**

```python
trace = {
  "id": "run_8f2", "task": "Where is order 4471?", "user_tier": "gold",
  "steps": [
    {"type": "model",  "tokens_in": 1210, "tokens_out": 85, "ms": 900},
    {"type": "tool",   "name": "lookup_order", "args": {"id": 4471}, "result": "...", "ms": 140},
    {"type": "model",  "tokens_in": 1500, "tokens_out": 60, "ms": 700},
  ],
  "outcome": {"resolved": True, "user_rating": 5}, "cost_usd": 0.012,
}
```

**What to do with a pile of them.**

- **Cluster** failures (by tool, by task type, by error) to find the big causes.
- **Score** with checks: code assertions, rubric-based [[llm-judge|model judges]], or user feedback.
- **Build regression tests** from real failures, with personal data removed.
- **Compare versions** by replaying the same tasks through a new prompt or model.
- **Select training data**: runs that succeeded efficiently, with errors fixed, for fine-tuning or imitation.

**Practical settings.**

| Choice | Typical practice |
|---|---|
| What to record | Inputs, outputs, tool I/O, timings, costs, versions of prompt and model |
| Retention | A short window for raw text; longer for scrubbed data |
| Sampling | All failures and a random sample of successes |
| Privacy | Redact names, numbers and secrets before storing or sharing |
| Tools | OpenTelemetry-style tracing, LangSmith, Langfuse and similar |

**Failure modes.**

- **Privacy leaks**: raw traces end up in a shared dataset.
- **Survivorship bias**: training only on runs that succeeded can teach the agent shortcuts that worked by luck.
- **Non-replayable runs**: a tool that has side effects or changed since cannot be replayed faithfully. Record tool results so you can replay with the old ones.
- **Label noise**: user ratings are sparse and biased.
- **Reasoning text is not a faithful explanation**: do not treat the written thoughts as the real cause.

**Debugging habit.** For any bad run, find the first step where things went wrong, not the last.

?? Why record tool results in the trace, not just the calls?
- To make traces smaller.
- *So a run can be replayed with the same results even if the tool or world has changed.
- Tool results are not important.
- Because it is required by law.
>> Replays are only fair if the inputs the agent saw are the same.

## 5
**Learning from recorded behaviour.** Nakano and colleagues (2021) used recorded human browsing as training data for WebGPT. Zelikman and colleagues (2022) proposed STaR, in which a model writes reasoning for problems, keeps the reasoning that reached correct answers, and fine-tunes on it, so the model learns from its own successful traces. Wang and colleagues (2023) built Voyager, an agent in Minecraft that saved the code of skills that worked into a library it could reuse, a form of learning from its own successful runs.

**Traces for training agents.** As agents run for many steps, long trajectories with a verifiable outcome are used for reinforcement learning ([[rl-agents]]), and collected trajectories are used to distil strong agents into smaller ones. How much improvement comes from imitating good traces versus learning from reward is an active question.

**Risks.** Shumailov and colleagues (2024) showed that training repeatedly on a model's own outputs can degrade it, so traces from earlier agents need care when used to train later ones. Traces also reveal user behaviour and company processes, which brings privacy, consent and ownership questions that regulations are still catching up with.

**Open questions.**

- How to choose which traces are worth training on, and how to remove bias.
- How to judge a trajectory when many routes to a good result exist.
- Whether the written reasoning in traces can be trusted as a window into what the model did, since studies of chain-of-thought faithfulness (for example Turpin and colleagues, 2023) found that it can leave out what actually influenced the answer.

?? What did Turpin and colleagues (2023) find about written reasoning in chain-of-thought?
- It always reveals the true cause of the answer.
- *It can leave out factors that actually influenced the answer.
- It is always blank.
- It makes answers shorter.
>> A model's explanation may be a plausible story rather than a faithful report of what drove its answer.

@@ state-store
say: A state store is where an agent's progress, memory and results are kept, so that long jobs survive crashes and restarts.
mixup: An agent's state is not in the model. The model is stateless: each call starts from whatever you send it. If the progress lives only in a running process or a long prompt, a crash or restart loses it.
real: Uber engineers built a system called Cadence, open-sourced in 2017, to run long, multi-step business processes that survive machine crashes. It records each step's result in a database, and after a failure it replays the history to pick up exactly where the work stopped. A group of its original authors later continued the idea as Temporal, and today such "durable execution" engines are widely used to keep long-running software, including AI agents, from losing their place.

## 1
You are halfway through a long jigsaw puzzle when the dinner bell rings. If the puzzle is on the table, you come back after dinner and carry on. If you had been doing it in your head, with no table, you would have to start again.

An AI agent working on a long task, such as researching a topic for an hour or processing thousands of invoices, is like the person with no table. If the computer it runs on stops, everything it had worked out is gone, unless it was written down somewhere safe.

A **state store** is the table. It is the place where the agent saves what it has done, what it learned and where it is up to, so that after a crash or a restart it can pick up the jigsaw where it left off.

?? What problem does a state store solve for an agent?
- Making the model's answers longer.
- *Losing progress when something crashes or restarts.
- Choosing a better colour.
- Making the model smarter.
>> Saved state lets a long job resume instead of starting again.

## 2
**State** is everything an agent needs in order to continue: its goal, the steps done, the results gathered, what is still to do, and any notes or memory. A **state store** keeps it outside the running program, usually in a [[databases|database]].

**Why the model cannot hold it.** A language model keeps nothing between calls. Each call sees only what you send. The conversation so far can be re-sent, but it is long and costly, and for jobs that run for hours or days, the program running the agent will, sooner or later, be restarted ([[agent]]).

**What is stored.**

- **Task and plan**: what was asked, the steps and their status.
- **History**: messages and tool results so far.
- **Results**: files, extracted data, partial outputs.
- **Memory**: facts to keep across sessions ([[memory]]).
- **Control info**: attempt counts, timers, who approved what.

**Where.** A relational database, a key-value store, files in object storage, or a workflow engine that handles it for you.

**Where you meet it.** Long agent jobs save their progress, so a crash costs minutes, not hours. It is also what lets a task wait for a person's approval overnight and continue in the morning ([[pause-resume]]).

**How to think about it.** Treat the model as a brain with no memory of its own and the state store as its notebook. Whatever must survive should be written to the notebook before the next step. It is what makes [[agent-runtime|agent runtimes]] possible.

?? Why can't an agent rely on the model to remember its progress across a restart?
- Models are too clever to forget.
- *The model keeps nothing between calls; it only knows what is sent to it.
- Models cannot read.
- Restarts never happen.
>> State has to live outside the model, in storage that survives restarts.

## 3
**Checkpointing, by hand.** An agent must summarise 100 documents. Without saving, it keeps results in memory.

**No state store.** Each document takes 1 minute, so the job takes 100 minutes. If the machine restarts at minute 80, the 80 results vanish. Expected loss on a restart at a random time: about half the job on average, around 50 minutes of work.

**With a checkpoint after every document.** After each summary the agent writes `(doc_id, summary)` to a table. At minute 80, 80 rows exist. On restart, the agent reads the table, sees documents 1 to 80 are done, and starts at 81. Loss: at most 1 document, 1 minute.

**The cost.** Each write takes about 5 milliseconds. 100 writes add 0.5 seconds to a 100-minute job: negligible. For quick steps, writing after every step is more costly, so you checkpoint at meaningful points.

**What if the crash happens between the work and the write?** The agent might redo document 81. Redoing a summary is harmless. Redoing "send the customer an email" is not. So each step needs a unique ID, and the store records that "email 7 was sent". On restart, the agent sees it and skips it. This property, doing the same step twice with the same effect as once, is **idempotency**.

**State machine view.** A task moves through states such as `pending → running → waiting_for_approval → done` or `failed`. The store records the current one, so any worker can pick up a task and know what to do.

?? Why give each side-effecting step, such as sending an email, a unique ID in the store?
- To make emails shorter.
- *So that a replay after a crash can see it already happened and not send it twice.
- To speed up the model.
- To encrypt the email.
>> Idempotency keys stop repeated actions when work is retried.

## 4
**A minimal checkpoint pattern.**

```python
import sqlite3, json
db = sqlite3.connect("agent.db")
db.execute("CREATE TABLE IF NOT EXISTS steps(run_id, step INT, result TEXT, PRIMARY KEY(run_id, step))")

def run(run_id, tasks):
    done = {s for (s,) in db.execute("SELECT step FROM steps WHERE run_id=?", (run_id,))}
    for i, t in enumerate(tasks):
        if i in done: continue                         # already finished before the crash
        result = do_step(t)                            # model call, tool call
        db.execute("INSERT INTO steps VALUES (?,?,?)", (run_id, i, json.dumps(result)))
        db.commit()                                    # durable before moving on
```

**Options.**

| Approach | How it works | Use when |
|---|---|---|
| Your own table | Write steps to Postgres, SQLite, DynamoDB | Simple, few step types |
| Agent framework checkpointers | e.g. LangGraph saves graph state after each node | Agents built on that framework |
| Durable execution engines | Temporal, AWS Step Functions, Cadence record history and replay | Long, multi-system workflows with retries and timers |
| Queue plus store | Tasks on a queue, state in a database | Many parallel workers ([[queues]]) |

**Design points.**

- **Write before acting, update after**: record intent, do the action with an idempotency key, record the result.
- **Keep state small and structured**: store results and pointers, not the whole prompt every time; big files go to object storage.
- **Version your state**: when the agent's code changes, old saved runs must still load.
- **Locks and leases**: if two workers pick up the same run, state gets corrupted. Use a lease with an expiry.
- **Durability of the store itself**: replicate it ([[replication]]).
- **Privacy and retention**: state contains customer data, so set retention and deletion rules.

**Failure modes.**

- **Replay differs from the original**: the model gives a different answer on re-run. Store model outputs and replay them, rather than regenerating.
- **Zombie runs**: a crashed worker leaves a run marked "running" forever. Use heartbeats and timeouts.
- **State drift**: the world changed during the pause, so saved assumptions are stale. Re-check before acting on old information.
- **Schema changes** breaking resume.

?? Why should a durable agent store model outputs and replay them after a crash, rather than regenerating them?
- Regenerating is faster.
- *A model may give a different answer the second time, so the replay would differ from what already happened.
- Models cannot regenerate text.
- It reduces storage.
>> Replaying recorded results keeps the resumed run consistent with the original.

## 5
**Durable execution.** The idea of recording a workflow's history and re-running it deterministically after failure is old in database systems (write-ahead logging, transaction logs) and was packaged for application developers by systems such as Cadence and Temporal. Agent frameworks now borrow it: LangGraph offers checkpointing of agent graphs, and cloud providers offer workflow services for the same purpose. It matters more for agents than for ordinary code, because an agent's steps are non-deterministic model calls with real side effects.

**State and memory in language-model agents.** Packer and colleagues (2023) described MemGPT, which treats a model's limited context like a computer's fast memory and moves information to and from larger external storage, inspired by operating systems' paging ([[memory]]). The same idea of storing outside the prompt underlies agents that work across many sessions.

**Long-running work.** Agents are being asked to work for hours or days. METR (2025) proposed measuring the length of tasks, in the time they take a person, that models can complete reliably, and reported that this length had been growing steadily over several years. Longer tasks mean more steps, more chances of failure, and more need for state that survives and can be inspected.

**Open questions.**

- How to make resuming safe when the world has changed since the pause.
- How to store and compress long histories so an agent resumes with the right context without carrying all of it.
- How to let people inspect, edit or roll back an agent's state, for audit and for correcting mistakes ([[pause-resume]]).
- Who owns, secures and may delete the state of an agent that has handled personal data.

?? What did the MemGPT paper (Packer and colleagues, 2023) borrow from operating systems?
- A way to make the model larger.
- *The idea of moving information between fast limited memory and larger storage.
- A new tokeniser.
- A method to remove state.
>> It treated the context window like fast memory and external storage like disk.

@@ tool-use
say: A model can ask to use a tool, such as a search, a calculator or a calendar, and software runs it and hands back the result.
mixup: The model does not run the tool. It only writes a request in a fixed shape. Your program decides whether to run it, runs it, and sends the result back, which is why you control what the model can really do.
real: On 13 June 2023 OpenAI added "function calling" to its API: developers could describe functions to the model, and the model would reply with a structured request naming one function and its arguments, which the developer's program then ran. Other providers added similar features, and it became the standard way for chatbots to search the web, run code and call company systems.

## 1
Ask a very clever friend, "What is 48,317 times 902?" They might guess, or they might pick up a calculator. Ask, "Will it rain in Lagos tomorrow?" and they will not guess; they will check the forecast. A wise friend knows what they cannot do in their head, and reaches for the right tool.

A language model works the same way when it has been given tools. It writes a short request, such as "use the calculator on 48317 × 902", and stops. A program sees the request, does the sum, and passes the answer back. The model reads it and continues: "That's 43,581,934."

The model chooses and asks. The program does. **Tool use** lets a model reach beyond what it knows, to current facts, exact arithmetic and real actions.

?? Who actually runs the tool when a model uses one?
- The model itself, inside its weights.
- *Ordinary software around the model, which runs it and returns the result.
- The user, by hand.
- The internet, automatically.
>> The model writes a request; a program carries it out.

## 2
**Tool use** (also called function calling) is the pattern where a model's output can include a request to run an external function, and the result is fed back so the model can continue.

**The loop.**

1. You tell the model what tools exist: each has a name, a description and the inputs it takes.
2. The user asks something.
3. The model replies either with an answer, or with a **tool call**: the tool's name and its arguments, written in a fixed shape the program can read ([[structured-output]]).
4. Your program checks the request, runs the tool and sends back the result.
5. The model reads the result and answers, or calls another tool.

**What tools can be.** A web search, a calculator, a database query, a code runner, a calendar, an email sender, another model.

**Why it matters.** Models are weak at some things (exact sums, today's news, your private data) and tools fill the gaps. Chatbots search the web, run code and call company systems this way.

**What it is not.** It is not the model gaining new abilities inside itself, and it is not automatically safe: a tool that can send email or move money lets a model make real changes.

**How to think about it.** Tool use is the doorway from talking to acting. A model with tools, running in a loop, becomes an [[agent]]. Describing tools well ([[tool-schemas]]) decides how reliably they get used, standards such as [[mcp]] make tools easy to share, and the results that return become what the agent sees ([[observations]]). Because tools have effects, permissions matter ([[tool-permissions]]) and so do safe places to run them ([[sandbox]]).

?? A model asks to call a "send_email" tool. What should the program do?
- Always run it immediately.
- *Check that the request is allowed and valid, and perhaps ask a person, before running it.
- Ignore tool requests.
- Let the model run it directly.
>> The program is in control, and should enforce permissions on requests.

## 3
**A worked example, with the actual messages.** The tool: `get_weather(city)`.

| Turn | Who | Content |
|---|---|---|
| 1 | User | "Do I need an umbrella in Lagos today?" |
| 2 | Model | tool call: `get_weather` with `{"city": "Lagos"}` |
| 3 | Program | runs it; returns `{"rain_chance": 0.8, "temp_c": 29}` |
| 4 | Model | "Yes, there is an 80% chance of rain, so take one." |

The model never saw the forecast until step 3, and cannot have known it.

**Two tools at once.** "What is 15% of the temperature in Lagos in Fahrenheit?" The model calls `get_weather`, gets 29 °C, then calls `calculator` with `29 * 9/5 + 32`, getting 84.2, then `calculator` with `0.15 * 84.2` = 12.63. Three calls, each result feeding the next.

**How the model decides.** It was trained on examples of when to call tools, and reads the tool descriptions in its prompt. If a description is vague ("does stuff with data") it may call the wrong tool or skip it.

**A cost note.** Each round trip adds a model call. If every call takes 1.5 seconds and a task needs 4 tool calls, the user waits roughly 4 × 1.5 plus tool time, so 6 seconds or more. Tool use buys accuracy, and it costs time and tokens.

**Checking the arguments.** If the model asks for `get_weather` with `{"city": 42}`, the program should reject it with a clear message ("city must be text") rather than crash. The model can then correct itself.

?? In the Lagos example, why did the model need to call the weather tool?
- To check its spelling.
- *It could not know today's forecast from training alone.
- Because models cannot write replies.
- To make the answer longer.
>> Training data does not include live information; tools provide it.

## 4
**A minimal tool-use loop.**

```python
tools = [{"name": "get_weather",
          "description": "Current weather for a city. Use for any question about rain or temperature.",
          "input_schema": {"type": "object",
                           "properties": {"city": {"type": "string"}},
                           "required": ["city"]}}]
messages = [{"role": "user", "content": "Do I need an umbrella in Lagos today?"}]
while True:
    resp = client.messages.create(model=MODEL, max_tokens=500, tools=tools, messages=messages)
    messages.append({"role": "assistant", "content": resp.content})
    calls = [b for b in resp.content if b.type == "tool_use"]
    if not calls: break                                     # a final answer
    results = [{"type": "tool_result", "tool_use_id": c.id,
                "content": run_tool(c.name, c.input)} for c in calls]
    messages.append({"role": "user", "content": results})
```

The same pattern appears, with different field names, across major providers.

**Practical points.**

- **Descriptions are prompts**: say when to use the tool, when not to, and what the inputs mean. Include a short example.
- **Few, distinct tools**: dozens of overlapping tools confuse models. Return a clear error to help recovery.
- **Validate everything**: check argument types and ranges, and permissions, before running ([[tool-schemas]]).
- **Parallel calls**: models may request several independent calls at once; run them together.
- **Limits**: cap the number of calls per task, set time-outs, and cap output size.
- **Constrained decoding**: some providers force output to match the schema, reducing malformed calls.

**Failure modes.**

| Problem | Typical cause | Fix |
|---|---|---|
| Wrong tool chosen | Vague or overlapping descriptions | Rewrite descriptions; reduce tools |
| Bad arguments | Missing schema detail | Add types, enums, examples |
| Loops of repeated calls | No stop rule; unhelpful errors | Call limits; clearer errors |
| Acting on injected text | Tool output holds instructions | Treat results as data; restrict actions ([[prompt-injection]]) |
| Real-world harm | Over-broad permissions | Least privilege, approvals ([[tool-permissions]]) |

**Debugging.** Log every call and result, and read the transcript. Most failures are visible in the model's first wrong call.

?? Why are tool descriptions described as "prompts"?
- Because they are printed on paper.
- *The model reads them to decide when and how to use each tool, so their wording affects behaviour.
- Because tools are made of prompts only.
- Because they are optional.
>> The model chooses tools based on the text of their descriptions.

## 5
**Teaching models to use tools.** Schick and colleagues (2023) introduced Toolformer, which had a model decide for itself where calling a calculator, search engine or translator would help predict the following text, keeping only calls that reduced its prediction error. Yao and colleagues (2022) proposed ReAct, interleaving written reasoning with tool actions ([[react]]). Patil and colleagues (2023) built Gorilla, a model tuned to call a large range of APIs accurately. Training for tool use is now a standard part of building assistants ([[tool-learning]]).

**Scale.** One tool is easy; thousands are hard. When a model sees thousands of tool descriptions, the prompt becomes huge and the model chooses worse. Approaches include retrieving a few relevant tools per task, hierarchies of tools, and standards such as [[mcp]] that let tools be discovered on demand. Benchmarks such as the Berkeley Function-Calling Leaderboard and tau-bench test accuracy across many tools and multi-step tasks.

**Safety.** Tool use is where risk becomes real: an injected instruction in a web page can lead an agent to misuse its tools ([[prompt-injection]]). Research and practice focus on narrow permissions, confirmation for risky actions, and running tools in sandboxes ([[sandbox]]).

**Open questions.**

- How to make tool calls reliable across thousands of tools, with clear failure when they are not.
- How models should learn new tools from documentation alone, without special training.
- How to decide when a model should use a tool and when to rely on what it knows, avoiding both needless calls and confident guessing.

?? What was the core idea of Toolformer (Schick and colleagues, 2023)?
- Tools should be banned.
- *Let a model decide where an external tool call would help, and keep calls that improve its predictions.
- Use only one tool.
- Replace models with calculators.
>> The model taught itself when tool results were useful, using its own prediction error as the guide.

