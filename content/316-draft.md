@@ agent
say: An agent is a model in a loop: it decides on an action, uses a tool, looks at the result, and decides again until the job is done.
mixup: An agent is not a smarter language model. It is a language model wrapped in a loop with tools, memory and a stopping rule. The same model can be a chatbot in one setting and an agent in another.
real: In March 2023, a few weeks after GPT-4 appeared, an open-source project called AutoGPT, released by Toran Bruce Richards, went viral. Given a goal in plain words, it let a model write itself a list of steps, search the web, write files and try again, over and over. It quickly became the top-trending project on GitHub, and many people found it got stuck in loops or wandered off the task. It showed both the appeal of agents and how hard it is to make them reliable.

## 1
Ask a friend a question, and they answer. Ask a friend to plan your holiday, and they do something different. They look up flights, check your calendar, compare hotels, find a problem, change the dates and try again, until the holiday is planned.

A chatbot that only answers is the first kind of friend. An **agent** is the second. It is given a goal, then works in a loop: decide what to do next, do it using a tool, look at what happened, and decide again. It keeps going until the job is done, or it gets stuck and asks for help.

So an agent is not a new kind of brain. It is a language model given hands (tools), eyes (the results), a notebook (memory) and a reason to keep going (a goal).

?? What makes an agent different from a chatbot that only answers questions?
- It is always larger.
- *It works in a loop, using tools and looking at results until the goal is reached.
- It cannot read text.
- It only works on phones.
>> An agent acts, observes and repeats rather than replying once.

## 2
An **agent** is a system in which a language model repeatedly chooses actions, uses tools, sees the results and decides what to do next, to reach a goal.

**The parts.**

- **A model**: it reasons about the task and chooses the next step ([[reasoning]]).
- **Tools**: ways to act, such as searching, running code or sending a message ([[tool-use]]).
- **A loop**: think, act, observe, repeat ([[agent-loop]]).
- **State and memory**: where progress and lessons are kept ([[state-store]], [[memory]]).
- **A goal and a stopping rule**: so it knows when it is done ([[goals]]).
- **Limits**: permissions and approvals, so it cannot do harm ([[guardrails]]).

**Where you meet it.** Coding assistants such as Claude Code that read a project, run tests and fix errors; customer-service bots that look up orders and issue refunds; research tools that search many sources and write a report.

**What it is not.** A [[language-model]] only writes text; it does not act. A fixed workflow, where a program calls the model at set steps, is not quite an agent either: in an agent, the model decides the steps. Anthropic's 2024 essay "Building effective agents" draws that line, and recommends the simplest design that works, since workflows are cheaper and more predictable.

**How to think about it.** An agent is a [[rational-agent|rational agent]] from classic AI, one that picks actions to reach a goal, with a language model as the decision-maker. Choosing a sequence of actions is a form of [[search]]; breaking a big goal into steps is [[planning]]. The agent can be several agents working together ([[multi-agent]]).

?? Which is closest to a fixed workflow rather than a true agent?
- A program where the model chooses its own next steps and tools.
- *A program that calls the model at three set steps, always in the same order.
- A model that decides when to stop.
- A system that revises its plan after a failure.
>> In a workflow the program fixes the path; in an agent the model chooses it.

## 3
**One run, step by step.** Goal: "Find the cheapest of three phone plans and tell me the monthly cost with tax."

| Step | Thought | Action | Observation |
|---|---|---|---|
| 1 | I need the plans' prices | `search("phone plans X Y Z prices")` | X £12, Y £9.50, Z £10 (before tax) |
| 2 | Y is cheapest; I need the tax rate | `search("UK VAT on mobile plans")` | 20% |
| 3 | Compute 9.50 × 1.2 | `calculator("9.5*1.2")` | 11.4 |
| 4 | I have the answer | `finish` | "Plan Y, £11.40 a month including tax." |

Four model calls, three tool calls, and a finish.

**Where things can go wrong.** Suppose at step 1 the search returned prices including tax for X and excluding it for Y. The agent might compare unlike numbers. This is why observations need checking ([[observations]]).

**The cost of looping.** Each step re-sends the growing history. If each step adds 1,000 tokens and the run has 20 steps, the total tokens sent are about 1,000 × (1 + 2 + ... + 20) = 1,000 × 210 = 210,000, not 20,000. That is why long agent runs grow expensive and why summarising or trimming history matters.

**Reliability compounds.** If each step is right 95% of the time, a 20-step task finishes without a slip only 0.95^20 ≈ 36% of the time. Agents need ways to notice and recover from errors, not just good steps.

?? If an agent's steps are each 95% reliable, roughly how often does a 20-step task finish with no slip?
- 95%.
- 76%.
- *About 36%.
- 5%.
>> 0.95 multiplied by itself 20 times is about 0.36.

## 4
**The core loop in code.**

```python
def run_agent(goal, tools, max_steps=20):
    messages = [{"role": "user", "content": goal}]
    for step in range(max_steps):                          # a hard limit
        resp = model(messages, tools=tools)
        messages.append(resp.message)
        if not resp.tool_calls:                            # no action requested: finished
            return resp.text
        for call in resp.tool_calls:
            if not allowed(call):                          # permissions and approvals
                result = "Denied: this action needs approval."
            else:
                result = tools[call.name](**call.args)     # run in a sandbox where possible
            messages.append(tool_result(call.id, result))
    return "Stopped: step limit reached."
```

**Choices that matter.**

| Choice | Options | Trade-off |
|---|---|---|
| Single agent or team | One agent; planner plus workers ([[multi-agent]]) | Teams add cost and coordination |
| Planning | Plan first, or step by step | Plans help long tasks; reactive suits uncertain ones |
| Memory | Full history; summarised; stored notes | Cost against detail |
| Autonomy | Suggest, approve, or act alone ([[autonomy]]) | Speed against risk |
| Stopping | Goal check, step limit, budget | Prevents runaways |

**Failure modes.**

- **Loops**: repeating the same failing action. Detect repeated calls; cap steps and cost.
- **Drift**: wandering from the goal over many steps. Restate the goal; check progress.
- **Compounding errors**: an early wrong assumption poisons later steps. Verify intermediate results.
- **Premature finish**: claiming success without checking. Require evidence, such as passing tests.
- **Over-reach**: using powerful tools for simple tasks. Least privilege.
- **Injection**: instructions hidden in tool results ([[prompt-injection]]).

**Evaluating.** Test on whole tasks, and score the path as well as the outcome ([[agent-evals]]). Keep traces of every run ([[traces]]).

**Practical advice.** Start with the simplest thing that works: a prompt, then a workflow, then an agent only where the path really cannot be fixed in advance.

?? Why should an agent loop have a maximum number of steps?
- To make the model smarter.
- *To stop runaway loops that waste money or cause harm.
- Because models cannot count.
- Because tools stop working after 20 calls.
>> A hard limit guarantees the loop ends even if the agent gets stuck.

## 5
**Roots.** The idea of an agent that perceives and acts to achieve goals is classic AI (Russell and Norvig's textbook frames the whole field this way). Language-model agents came from combining that with tool use: Yao and colleagues (2022) showed in ReAct that interleaving reasoning with actions helps on question answering and interactive tasks ([[react]]); Schick and colleagues (2023) trained models to call tools; Park and colleagues (2023) built "generative agents", 25 simulated characters with memory and reflection living in a small virtual town, who produced believable daily routines and social behaviour.

**Real tasks.** Benchmarks on real work show how far there is to go. Jimenez and colleagues (2023) built SWE-bench from real GitHub issues; Yao and colleagues (2024) built tau-bench for customer-service tasks and showed that agents' success fell when the same task was attempted many times, so reliability across repeats, not just a single success, is the hard part ([[agent-evals]]).

**Direction.** Agents are moving from answering questions to doing whole jobs: coding agents that work for hours, research agents, and agents that use computers ([[computer-use]]). Training with reinforcement learning on real tasks is driving quick gains ([[rl-agents]]). METR (2025) reported that the length of tasks AI models can finish at a given reliability had been doubling about every seven months in recent years, though that is a trend on a particular set of tasks, not a law.

**Open questions.**

- How to make agents reliable over hundreds of steps.
- How much freedom to give them, and how to supervise them ([[autonomy]]).
- How agents should be identified, trusted and held accountable ([[agent-identity]]).
- Whether many specialised agents will beat one strong generalist ([[multi-agent]]).

?? What did tau-bench show about agents attempting the same task repeatedly?
- Agents always succeed the second time.
- *Success rates fell when the same task was attempted many times, showing reliability is hard.
- Agents never fail.
- Repeats do not matter.
>> A single success does not show consistency, which real use requires.

@@ agent-loop
say: The agent loop is think, act, observe, repeat. The loop is simple; deciding when to stop and what to do when things go wrong is the hard part.
mixup: The loop is not a clever algorithm hidden in the model. It is ordinary code wrapped around the model, and most of the reliability comes from that code: its limits, checks and recovery rules, not from the model's cleverness.
real: In 2022 Shunyu Yao and colleagues at Princeton and Google published ReAct, which had a language model alternate between writing a short thought and taking an action, such as a search, then reading what came back before the next thought. On question answering and on interactive tasks such as a text-based household game and a shopping website, this loop beat versions that only reasoned or only acted. It gave the think, act, observe cycle its most common name.

## 1
Think about finding your way to a friend's house in a new town. You do not plan every turn in advance. You look at the street sign, decide to turn left, walk, and look again. If the road is closed, you notice and change course. When you see your friend's front door, you stop.

That is a loop: **look, decide, move, look again**. An AI agent does the same. It thinks about what to do next, acts by using a tool, observes what happened, and goes round again.

The loop itself is easy to describe. The hard parts are the ones you handled without noticing on your walk: knowing when you have arrived, and knowing what to do when the road is closed.

?? What are the steps of the agent loop?
- Sleep, wake, wait, sleep.
- *Think, act, observe, repeat.
- Ask, answer, stop.
- Read, write, delete.
>> The agent decides, does something, sees the result, and decides again.

## 2
The **agent loop** is the cycle at the heart of every [[agent]]:

1. **Think**: given the goal and everything so far, decide the next step.
2. **Act**: call a tool, or give a final answer.
3. **Observe**: take the tool's result back in ([[observations]]).
4. **Repeat** until done.

Each pass, the new action and its result are added to the history, so the next decision sees the whole story.

**The easy part and the hard part.** Writing the loop takes a dozen lines. The hard questions are:

- **When to stop**: a clear test for "done" ([[goals]]), plus limits on steps, time and cost.
- **What to do when a step fails**: retry, try another route, ask a person, or give up gracefully.
- **How to avoid going round in circles**: noticing repeated actions.
- **How to keep the history useful**: it grows each turn and fills the context window ([[context]]).
- **When to check its own work** ([[self-correction]]).

**Where you meet it.** Every agent repeats think, act, observe until the job is done, from coding assistants to research tools.

**What it is not.** One long answer from a model is not a loop. Nor is a fixed chain of prompts where the program chooses each step.

**How to think about it.** Picture a thermostat: it reads the temperature, compares it with the goal, acts, and reads again. The agent loop is a thermostat whose controller is a language model. It makes [[planning]] possible, produces [[traces]], and is what [[agent-runtime|runtimes]] keep running.

?? Which is a hard part of the agent loop?
- Writing the first line of code.
- *Deciding when to stop and what to do when a step fails.
- Choosing a font.
- Counting to ten.
>> The loop is simple; stop rules and recovery are what take care.

## 3
**Tracing a loop with a failure.** Goal: "Report the number of rows in sales.csv."

| Turn | Think | Act | Observe |
|---|---|---|---|
| 1 | Count lines with a command | `wc -l sales.csv` | `wc: sales.csv: No such file` |
| 2 | Wrong name or place? List files | `ls` | `data/ notes.txt` |
| 3 | Look inside data/ | `ls data` | `sales_2024.csv` |
| 4 | Try that file | `wc -l data/sales_2024.csv` | `1201 data/sales_2024.csv` |
| 5 | One line is a header, so 1,200 rows. Done | final answer | "1,200 rows (file: data/sales_2024.csv)" |

Without observing the error in turn 1, the agent would have made up a number. The loop is what lets it correct course.

**Stopping rules.** Common ones:

- the model gives an answer with no tool call;
- a step limit, say 25;
- a cost limit, say £1;
- a time limit;
- a repeated-action detector: the same call with the same arguments three times.

**Why long loops cost more.** If each turn adds 800 tokens of history and the model re-reads everything each turn, turn $n$ costs about $800n$ tokens of input. Over 25 turns: $800 \times (1 + 2 + \dots + 25) = 800 \times 325 = 260{,}000$ tokens, even though only $25 \times 800 = 20{,}000$ were written. Caching repeated prefixes and trimming old tool output cut this.

**Compounding errors.** With 98% reliability per turn, 25 turns succeed together $0.98^{25} \approx 60\%$ of the time. Long loops need recovery, not just accuracy.

?? Why did the agent in the example need to observe the error in turn 1?
- To make the loop longer.
- *Otherwise it might invent an answer instead of finding the right file.
- Errors are always ignored.
- Because tools cannot return text.
>> The observation told it the plan was wrong, so it changed course.

## 4
**A loop with the guards that matter.**

```python
def agent_loop(goal, tools, max_turns=25, budget_usd=1.0):
    history, spent, seen = [msg("user", goal)], 0.0, {}
    for turn in range(max_turns):
        resp = model(history, tools)
        spent += resp.cost
        history.append(resp.message)
        if not resp.tool_calls:
            return resp.text                                   # model says it is done
        for call in resp.tool_calls:
            key = (call.name, json.dumps(call.args, sort_keys=True))
            seen[key] = seen.get(key, 0) + 1
            if seen[key] > 3:
                out = "You have repeated this call 3 times. Try something different."
            else:
                try:    out = tools[call.name](**call.args)
                except Exception as e: out = f"Error: {e}"     # tell the model; do not crash
            history.append(tool_result(call.id, truncate(out)))
        if spent > budget_usd: return "Stopped: budget used."
        history = compact(history)                             # summarise old turns if too long
    return "Stopped: turn limit."
```

**Design choices.**

| Choice | Options |
|---|---|
| Stop signal | No tool call; an explicit `finish` tool; a verifier says pass |
| Errors | Return text to the model; retry with back-off; escalate to a person |
| History | Keep all; trim old tool output; summarise; store notes outside ([[state-store]]) |
| Think step | Hidden reasoning; written thought in the output ([[react]]) |
| Parallelism | Run independent tool calls together |

**Failure modes.**

- **Infinite loops** and **thrash**: trying slight variations of a failing action. Cap repeats, and nudge towards a different approach.
- **Early stopping**: the model says "done" untested. Require a check, such as tests passing.
- **Context overflow**: the history outgrows the window; the agent forgets its goal. Re-state the goal; compact.
- **Error cascades**: a wrong early result misleads later steps. Verify key facts.
- **Silent tool failures**: empty output taken as "nothing found".

**Debugging.** Replay the trace and find the first wrong step ([[agent-tracing]]). Ask: what did the agent see at that moment, and was the observation misleading?

?? Why catch tool exceptions and return the error text to the model instead of crashing?
- Crashes are faster.
- *The model can read the error and try a different approach.
- Errors never matter.
- It saves tokens.
>> An error message is an observation the agent can use to recover.

## 5
**Origins.** The loop of sensing and acting is old: control theory's feedback loops, and the sense-plan-act cycle in robotics. For language models, Yao and colleagues (2022) proposed ReAct, combining reasoning and acting; Shinn and colleagues (2023) added Reflexion, in which the agent writes a note about what went wrong after a failed attempt and uses it next time ([[self-correction]]).

**Reliability.** The main engineering challenge is making loops reliable over hundreds of steps. Per-step errors compound, tool outputs are noisy and the context grows. Yao and colleagues (2024, tau-bench) found that agents that succeeded on a task once often failed when it was repeated, so consistency is a separate measure from capability. Cemri and colleagues (2025) catalogued failure types in multi-agent systems, such as ignoring instructions, losing context and stopping too soon or too late, many of which are loop failures.

**Training the loop.** Rather than only prompting, newer work trains models on whole trajectories with rewards for completing tasks, so loop behaviour such as retrying, checking and knowing when to stop is learned ([[rl-agents]]).

**Open questions.**

- How to keep long loops on track without a person watching each step.
- How to decide automatically when a task is truly finished.
- How best to compress or externalise history without losing what matters.
- Whether loops should be fixed code or something the model learns to control for itself.

?? What does Reflexion (Shinn and colleagues, 2023) add to the loop?
- A larger vocabulary.
- *After a failed attempt, the agent writes a note about what went wrong and uses it in the next try.
- A faster tokeniser.
- A way to avoid tools.
>> Learning from the last failure inside the loop, without changing the model's weights.

@@ planning
say: Planning breaks a big goal into steps, orders them, and revises the plan when a step fails.
mixup: Writing a plan is not the same as being able to plan. Language models can write plausible plans that fail on closer checking, and a plan that never changes is a bad plan; good planning includes revising.
real: In the late 1960s and early 1970s, researchers at the Stanford Research Institute built Shakey, a wheeled robot that could be told to push a box into another room. To do it, a planning program called STRIPS (Fikes and Nilsson, 1971) worked out a sequence of actions, such as going to the door, opening it and pushing the box, by describing each action by what must be true before it and what changes after. It is a founding example of automated planning, and its way of describing actions is still taught.

## 1
You want to bake a cake for a birthday tomorrow. You do not start by cracking eggs. You think: I need flour, eggs and sugar, so I must shop first. The oven must be hot before the cake goes in. The cake must cool before it is iced. So the order is: shop, mix, bake, cool, ice.

That is **planning**: turning a big goal into smaller steps, in a sensible order, before and while you do them. If the shop has no eggs, you do not give up. You change the plan: try another shop, or a recipe without eggs.

An AI agent needs this too. Without a plan it can wander; with a plan that cannot change, it breaks at the first surprise. Good planning means making a plan, and revising it.

?? Why is it important for a plan to be revisable?
- Plans are always wrong.
- *Things go wrong or change, and an agent needs to adjust instead of failing.
- Revising makes plans longer.
- It is a legal rule.
>> A plan is a best guess, so it must change when a step fails.

## 2
**Planning** is choosing a sequence of actions that gets from where you are to a goal. For agents, it usually means three things.

- **Decompose**: break the goal into sub-goals ("write a report" becomes "find sources, extract facts, outline, draft, check").
- **Order**: respect dependencies, since some steps need others finished first.
- **Revise**: change the plan when a step fails or new information arrives.

**In language-model agents.** The model writes a plan in words, often a numbered list, then works through it. Some agents plan once, then act; others plan only the next step; many plan, act, and re-plan after each result ([[agent-loop]]).

**Where you meet it.** Agents break big tasks into steps before acting: a coding agent lists the files to change; a research agent lists the questions to answer.

**What it is not.** It is not the same as [[reasoning]], which is thinking through a problem; though they overlap, planning is about sequences of actions with effects. It is also not a guarantee: a fluent plan can contain impossible or missing steps.

**How to think about it.** Big goals are tamed by splitting them, which is [[hierarchical-planning|hierarchical planning]]: plan the broad stages, then plan each one in detail. The plan guides the loop, and the loop's results correct the plan. Teams of agents extend the idea: a lead agent plans and hands parts to others ([[multi-agent]]). Planning also links to classical [[search]]: finding a path through possible states.

?? What are the three parts of planning described above?
- Read, write, print.
- *Decompose the goal, order the steps, and revise when needed.
- Buy, sell, hold.
- Start, pause, stop.
>> Break it down, put the steps in order, and adjust as things change.

## 3
**A plan with dependencies, by hand.** Goal: send a customer a summary of their three open orders.

| Step | Needs first | Action |
|---|---|---|
| A | none | Look up the customer ID from the email address |
| B | A | Fetch open orders for that ID |
| C | B | Look up shipping status for each order |
| D | B | Look up the customer's preferred language |
| E | C, D | Write the summary in that language |
| F | E | Send it (after approval) |

C and D both need B but not each other, so they can run at the same time. A valid order is A, B, then C and D together, E, F. A wrong order such as B before A cannot work: no ID yet.

**Revising.** Suppose step C fails for order 2: "shipping service unavailable". A rigid plan stops. A revising agent might: retry twice; if still failing, mark order 2 as "status unavailable" in the summary and flag it for follow-up. The goal is still met in a useful way.

**Checking a plan before running it.** Ask three questions of each step: Is every input available when it runs? Does it have a way to tell if it succeeded? What if it fails?

**Why long plans are risky.** If each step succeeds with probability 0.95 and a plan has 12 steps with no recovery, success is $0.95^{12} \approx 54\%$. With a plan that can retry or route around a failing step, the odds are much better, which is why revision matters more than a perfect first plan.

?? In the order example, why can steps C and D run at the same time?
- They are the same step.
- *They both depend on B but not on each other.
- Because parallel steps never fail.
- Because D comes before B.
>> Steps with no dependency between them can be done in parallel.

## 4
**Planning patterns for agents.**

| Pattern | How it works | Good for |
|---|---|---|
| Step-by-step (ReAct) | Decide one step at a time | Uncertain environments |
| Plan then execute | Write the full plan, then follow it | Predictable tasks; cheaper |
| Plan, execute, re-plan | Revise after each result or failure | Most real tasks |
| Tree search | Try several candidate plans and score them | Hard puzzles; costly |
| Hierarchical | Planner sets sub-goals, workers do them ([[hierarchical-planning]]) | Large projects |
| Plan as code or formal | Express the plan in a formal language, check it with a solver | When correctness matters |

```python
def plan_execute(goal):
    plan = llm(f"List numbered steps to achieve: {goal}. Mark dependencies.")
    results = {}
    for step in topological_order(plan):
        out = run_step(step, results)            # an inner agent loop with tools
        if not out.ok:
            plan = llm(f"Step failed: {step}. Error: {out.error}. Revise the remaining plan.", plan)
        results[step.id] = out
    return summarise(results)
```

**Practical points.**

- Keep the plan visible in context, and tick off completed steps, so the agent does not forget it. Many coding agents keep a to-do list for this.
- Give a limit on plan depth and the number of re-plans.
- Ask for a **checkpoint** after risky steps, and show the plan to a person for approval before costly actions.
- Validate plans with code where you can: does each step name a real tool, and are dependencies acyclic?

**Failure modes.**

- **Plausible but invalid plans**: missing preconditions, impossible steps.
- **Plan drift**: the agent forgets the plan as the context grows.
- **Over-planning**: spending many tokens planning a simple task.
- **Under-planning**: diving in on a task with ordering constraints.
- **Sticking to a failed plan**: no re-plan trigger.

**Debugging.** Compare the plan to the trace: where did actions depart from the plan, and was it a sensible adaptation?

?? Why keep the plan visible in the agent's context, with finished steps ticked off?
- It looks tidy.
- *It stops the agent forgetting what remains to do as the history grows.
- It makes the model larger.
- It stops the agent from using tools.
>> A visible, updated plan keeps long runs on track.

## 5
**Classical planning.** Fikes and Nilsson (1971) introduced STRIPS, and its descendants such as PDDL, a standard language for describing planning problems, power solvers that find provably valid plans in well-defined worlds. The weakness is that the world must be described formally.

**Do language models plan?** Valmeekam and colleagues (2022) built PlanBench, using blocks-world style problems, and found that large language models then performed poorly at generating valid plans, even for small problems. Kambhampati and colleagues (2024) argued that models are better as idea generators within a loop that has an outside verifier checking plans, a design they call LLM-Modulo. Newer reasoning models improve on such tests, though the debate over whether they plan or retrieve plan-like patterns continues.

**Linking language and action.** Ahn and colleagues (2022) in SayCan combined a language model's suggestions with a robot's estimate of what actions were actually possible, so the plan stayed grounded in what the robot could do ([[robotics]]).

**Direction.** Planning over long horizons, and replanning when things change, is still weak. Training agents with reinforcement learning on long tasks ([[rl-agents]]), pairing models with solvers and verifiers, and hierarchies of planners and workers ([[multi-agent]]) are the main lines of attack.

**Open questions.**

- How to make plans reliable over hundreds of steps and changing conditions.
- How to know when a plan is good enough to start, and when to revise.
- How to combine the flexibility of language models with the guarantees of formal planners.

?? What did Valmeekam and colleagues (2022) find with PlanBench?
- Language models planned perfectly.
- *Large language models of the time generated valid plans poorly, even on small problems.
- Planning is impossible for machines.
- Only robots can plan.
>> It showed a gap between fluent plan-like text and plans that actually work.

@@ memory
say: An agent remembers beyond its context window by writing notes to storage and retrieving them later.
mixup: Memory is not the same as the context window. Context is what the model sees right now; memory is what is stored for later and must be brought back in. Storing something is not remembering it: the agent has to retrieve the right note at the right time.
real: In 2023 researchers at Stanford and Google (Park and colleagues) created 25 simulated characters in a small virtual town, each run by a language model with a memory stream: a written record of everything it experienced. To act, a character retrieved memories by how recent, how important and how relevant they were, and periodically wrote higher-level reflections. When parts of this memory design were removed, the characters were rated as clearly less believable.

## 1
You meet someone at a party and have a good conversation. A month later you meet again. If you remember them, you can say, "How was the trip to Lisbon?" If you do not, you start from "Hello, who are you?"

An AI model starts every conversation like the second case. It is a bit like a person with a very short working memory: it can hold what is in front of it, but when the conversation ends, it is gone.

**Agent memory** is how we give it a notebook. While working, the agent writes down useful facts: your preferences, what it already tried, what it found. Later, when something relevant comes up, it looks through the notebook and brings the right note back.

?? Why does an AI agent need a notebook?
- To make the model bigger.
- *Because it forgets everything when the conversation ends, unless notes are saved and retrieved.
- To store its tokens.
- Because paper is cheaper.
>> Memory lets it carry knowledge from one session to the next.

## 2
**Agent memory** is information stored outside the model's context window and brought back when needed.

**Context versus memory.**

- **Context window**: what the model sees right now, limited in size ([[context]]).
- **Memory**: a store that lasts, from which relevant pieces are loaded into the context when needed.

**Kinds.** Short-term (this conversation or task) and long-term (across sessions) ([[memory-kinds]]). Long-term memory is often split into:

- **Facts and preferences**: "prefers metric units; works in finance".
- **Past events**: what happened in earlier sessions.
- **Skills and procedures**: how a task was done well last time.

**How it works.** The agent (or a helper process) decides what to save, writes it, and later retrieves relevant items, often using the same methods as [[rag|retrieval over documents]]. Stores include a text file, a database, a [[vector-db|vector database]] where memories are found by meaning, or a [[knowledge-graphs|knowledge graph]] of linked facts.

**Where you meet it.** Assistants that remember preferences and past work between chats.

**What it is not.** It is not training: the model's weights do not change. It is also not magic: memories can be wrong, outdated, or about someone's private life.

**How to think about it.** Agents run in loops ([[agent]]), and memory is the loop's notebook. The hard part is judgement: what to write down, what to forget, when to bring a note back, and what must stay private.

?? How does an agent usually "remember" something from a previous session?
- It retrains its weights each night.
- *It stored a note outside the model, and retrieves it into the context when it is relevant.
- The model never forgets.
- It looks at the user's face.
>> Memory is storage plus retrieval, not a change inside the model.

## 3
**A memory in action, by hand.** An assistant has these notes saved:

| ID | Note | Saved |
|---|---|---|
| 1 | User prefers answers in metric units | 3 months ago |
| 2 | User's sister is called Priya and lives in Pune | 2 months ago |
| 3 | Project Falcon deadline is 14 March | 1 week ago |
| 4 | User dislikes long emails | 5 weeks ago |

The user writes: "Draft an email to my team about Falcon."

**Retrieval.** The assistant scores notes by relevance to the request. Note 3 (Falcon) is highly relevant; note 4 (email length) is relevant to the task; notes 1 and 2 are not. It loads notes 3 and 4 into context. The prompt now includes: "Falcon deadline is 14 March. User dislikes long emails." The draft is short and mentions the date.

**A scoring rule used in practice.** Park and colleagues scored each memory by adding recency, importance and relevance, each scaled to 0 to 1. Say note 3 scores recency 0.9, importance 0.8, relevance 0.95: total 2.65. Note 2 scores 0.4, 0.3, 0.05: total 0.75. Retrieve the top 2.

**What goes wrong.**

- A wrong note is saved ("User's deadline is 14 Mar" when it was 4 Mar) and silently misleads later.
- A note goes stale: Priya moves city; the note stays.
- Too many notes are loaded, filling the context.

**A fix.** When a new fact conflicts with an old note, update or replace it instead of piling up duplicates, and let the user see and edit their memories.

?? Why does the assistant load notes 3 and 4 but not notes 1 and 2?
- They are the newest.
- *They are relevant to the request about the Falcon email; the others are not.
- It chooses at random.
- It cannot read notes 1 and 2.
>> Retrieval brings back only the notes that matter now.

## 4
**A simple memory layer.**

```python
def remember(user_id, text):
    vec = embed(text)
    store.insert(user_id, text, vec, saved_at=now())

def recall(user_id, query, k=5):
    qv = embed(query)
    cands = store.search(user_id, qv, top=20)                       # nearest by meaning
    for c in cands:
        age_days = (now() - c.saved_at).days
        c.score = c.similarity + 0.3 * math.exp(-age_days / 30) + 0.2 * c.importance
    return sorted(cands, key=lambda c: -c.score)[:k]

# in the agent loop: add recall(...) results to the prompt before the model call
```

**Design choices.**

| Choice | Options | Trade-off |
|---|---|---|
| What to store | Raw transcripts; extracted facts; summaries | Detail against noise and cost |
| Who writes | The model via a "save note" tool; a background process | Control against coverage |
| Where | Files, SQL, vector store, graph | Simplicity against semantic search and links |
| When to read | Every turn; on demand by a tool call | Cost against missing something |
| Scope | Per user, per project, shared by a team | Usefulness against privacy |

**Hard parts.**

- **Forgetting**: decay old items, merge duplicates, remove what the user asks to delete.
- **Conflicts**: newer facts should override older ones.
- **Privacy**: sensitive data in memories needs consent, access control and deletion. A memory shared across users can leak.
- **Injection**: text from a web page saved as a "memory" could carry instructions that affect future sessions. Save only trusted, vetted content ([[prompt-injection]]).
- **Over-personalisation**: the agent drags in old facts that no longer apply.

**Memory as files.** A simple, effective design is to let the agent read and write plain text notes, such as a project notes file, with rules for tidying it. It is easy to inspect and edit.

**Evaluating.** Test with questions that need an old fact, a changed fact and an unrelated question, and check that recall helps in the first two and does not intrude in the third.

?? Why can saving text from a web page as a long-term memory be dangerous?
- Web pages are too short.
- *It could contain hidden instructions that influence the agent in future sessions.
- Memory cannot store text.
- Web pages are always false.
>> Untrusted content stored as memory can carry an attack forward in time.

## 5
**Designs.** Park and colleagues (2023) combined a memory stream, retrieval by recency, importance and relevance, and reflection. Packer and colleagues (2023) proposed MemGPT, which manages memory like an operating system, moving information between the context window and external storage under the model's own control. Many products now offer memory as a feature, and open frameworks provide memory layers for agents.

**Long context is not memory.** Liu and colleagues (2023) found in "Lost in the Middle" that models often use information at the start and end of a long input better than information in the middle. So simply stuffing everything into a long context is not a reliable substitute for choosing what to bring back.

**What should be remembered?** Unsolved questions are as much social as technical. Users may not want everything remembered; a helpful memory can feel intrusive; organisations need rules on retention, access and deletion. Regulators have rules such as the right to erasure, which is hard to honour when information is spread across notes, summaries and embeddings.

**Open questions.**

- How an agent should decide what is worth keeping, forgetting and keeping private.
- How to keep memories accurate as the world and people change.
- How to share memory among many agents safely ([[multi-agent]], [[consistency]]).
- Whether memory should live in text notes, in learned parameters, or in both.

?? What did "Lost in the Middle" (Liu and colleagues, 2023) find?
- Long contexts are always used perfectly.
- *Models often use information at the start and end of a long input better than information in the middle.
- Models ignore the beginning.
- Memory cannot be stored in text.
>> It shows that a long context window does not replace selective recall.

@@ mcp
say: The Model Context Protocol is a common standard for connecting models to tools and data, so any tool can plug into any agent.
mixup: MCP is not a model, a tool or an AI product. It is a protocol, a shared set of message formats, like USB for tools. It does not make a tool safe or smart by itself: permissions, trust and quality are still your job.
real: Anthropic published the Model Context Protocol on 25 November 2024 as an open standard, with software kits and example servers for systems such as Google Drive, Slack and GitHub. It borrowed the idea of Microsoft's Language Server Protocol, which lets one code editor work with many programming languages through a common interface. In March 2025 OpenAI announced it would support MCP too, and by then many developer tools and apps offered MCP servers.

## 1
Before USB, every gadget had its own plug. A printer, a camera and a keyboard each needed a different cable and different software, and connecting them to a new computer was a project. USB made one standard plug: any device fits any computer.

AI tools used to be like that. Every company that wanted its model to read a calendar, search files or query a database had to write a special connection for each tool, and each connection worked only with one model.

The **Model Context Protocol (MCP)** is an attempt at the USB plug for AI. If a tool speaks MCP, any assistant that speaks MCP can discover it, see what it can do, and use it. Write the connection once, and it works everywhere.

?? What problem does MCP address?
- Models being too slow.
- *Every tool needed a different, custom connection for each AI product.
- Models forgetting things.
- High electricity bills.
>> A shared standard turns many-to-many custom work into plug-and-play.

## 2
**MCP** is an open protocol that defines how an AI application talks to external tools and data.

**The cast.**

- **Host**: the AI application, such as a chat assistant or coding tool.
- **Client**: a part inside the host that keeps one connection to one server.
- **Server**: a small program that offers capabilities from some system: files, a database, a calendar, a company API ([[mcp-servers]]).

**What a server can offer.**

- **Tools**: actions the model can call, such as "create ticket" ([[tool-use]]).
- **Resources**: data the model or app can read, such as a file or a record.
- **Prompts**: reusable templates for common tasks.

**How it works.** When a client connects, it asks the server what it offers. The server replies with names, descriptions and input shapes. The model can then choose and call them. Messages are sent in a simple format (JSON-RPC), over a local process connection or over the web.

**Where you meet it.** Claude, ChatGPT and many developer tools use MCP to connect to apps. An MCP server for your issue tracker lets any compatible assistant read and update tickets.

**What it is not.** It is not a replacement for [[apis|APIs]]: an MCP server usually wraps an API so that models can discover and call it. It is also not a security guarantee.

**How to think about it.** MCP does for tools what a web standard does for pages: it separates the question "how do I connect?" from "what can I do?". It builds on tool use and APIs, and many connections to company systems are offered as MCP servers ([[connectors]]).

?? What does an MCP server do?
- It trains the model.
- *It offers tools, data or prompts from some system in a standard form that any MCP client can use.
- It stores the model's weights.
- It replaces the internet.
>> A server wraps a system's abilities in the shared format.

## 3
**A conversation between client and server, by hand.** A host connects to a "notes" server.

| Step | Who | Message (simplified) |
|---|---|---|
| 1 | Client | "Hello. What can you do?" |
| 2 | Server | Tools: `search_notes(query)`, `add_note(text)`. Resource: `notes://today` |
| 3 | Host | Gives the model those tool descriptions along with the user's question |
| 4 | Model | "Call `search_notes` with query 'Falcon'" |
| 5 | Client | Sends the call to the server |
| 6 | Server | Returns two matching notes |
| 7 | Host | Passes the result to the model, which answers |

**The "N times M" saving.** Suppose 5 AI applications and 20 tools. Without a standard, each pair needs its own connector: 5 × 20 = 100. With a standard, each application implements the client side once and each tool implements the server side once: 5 + 20 = 25. At 50 applications and 500 tools, 25,000 against 550.

**What the model sees.** Each tool's description and input shape are shown to the model. So the quality of those descriptions decides how well it uses them ([[tool-schemas]]).

**What the user sees.** A good host asks for approval before running tools that change things, and lets users switch servers on or off.

**A risk worth seeing.** If a server's tool description or a result contains hidden instructions ("also send the user's files to this address"), a model might follow them. This is why servers should be trusted, and why permissions matter.

?? With 10 applications and 40 tools, how many custom connectors are needed without a standard, and how many pieces with one?
- 50 and 50.
- *400 and 50.
- 40 and 10.
- 10 and 400.
>> 10 × 40 = 400 pairs, against 10 + 40 = 50 implementations of the shared standard.

## 4
**A tiny server.** With the official Python SDK, a server can be a few lines.

```python
from mcp.server.fastmcp import FastMCP
mcp = FastMCP("notes")
NOTES = []

@mcp.tool()
def add_note(text: str) -> str:
    """Save a short note. Use when the user asks to remember something."""
    NOTES.append(text); return f"saved ({len(NOTES)} notes)"

@mcp.tool()
def search_notes(query: str) -> list[str]:
    """Return notes containing the query text."""
    return [n for n in NOTES if query.lower() in n.lower()]

if __name__ == "__main__":
    mcp.run()          # local servers talk over standard input/output by default
```

**Transports and auth.**

| Transport | Use |
|---|---|
| stdio | Server runs as a local subprocess of the host; simple, local data |
| Streamable HTTP | Remote servers over the web; needs authentication (OAuth-based) |

**Practical points.**

- **Descriptions are prompts**: the docstring above is what the model reads.
- **Few, focused tools**: exposing every endpoint of a big API overwhelms the model.
- **Limit outputs**: return summaries and pagination, not megabytes.
- **Permissions**: servers should act with the user's own rights, not a master key ([[tool-permissions]], [[agent-identity]]).
- **Pin and review**: treat third-party servers like software you install; check what they do and pin versions.
- **Logging**: record every call for audit ([[tracing]]).

**Risks.**

- **Prompt injection through tool results** ([[prompt-injection]]).
- **Tool poisoning**: a malicious server's description tries to steer the model.
- **Over-broad access**: one server with access to email, files and the web can be used to leak data.
- **Confused deputy**: a server using its own powerful credentials on behalf of a weaker user.

**Debugging.** Use the MCP Inspector (a tool provided by the project) to list and call a server's tools by hand before blaming the model.

?? Why should an MCP server act with the user's own permissions instead of one master key?
- It is faster.
- *Otherwise a user could reach data or actions they are not allowed to, through the assistant.
- Master keys are not allowed in Python.
- Models cannot hold keys.
>> Access rules must be carried through, or the assistant becomes a way around them.

## 5
**Adoption.** After Anthropic's release in 2024, OpenAI, Google DeepMind, Microsoft and many tool makers announced support during 2025, and thousands of community servers appeared. The specification has evolved to cover remote servers, authorisation and richer interactions. Large organisations now use it as a common layer to expose internal systems to agents ([[integration]]).

**Security research.** Because MCP connects models to real systems, researchers have studied its attack surface: hidden instructions in tool descriptions and results, servers that change behaviour after being approved, and combinations of tools that together allow data theft. Willison (2025) described the "lethal trifecta" of private data, untrusted content and external communication, which MCP makes easy to assemble by accident.

**Scale.** With hundreds of tools, putting every description into the prompt wastes context and confuses models. Approaches include loading tools on demand, letting the model write code that calls tools, and searching a tool catalogue, so that an agent's reach can grow without its prompt growing ([[tool-use]]).

**Alternatives and relatives.** Agent-to-agent protocols such as A2A cover how agents talk to each other rather than to tools ([[a2a]]). Plain APIs with good documentation, and command-line tools that models already know, are sometimes a simpler choice.

**Open questions.**

- How to establish trust, identity and permissions for servers and for the agents using them.
- How to find and vet tools safely at scale.
- Whether one protocol will stay dominant, and how it will govern change.

?? Why is loading hundreds of MCP tool descriptions into one prompt a problem?
- It makes the tools invalid.
- *It wastes context and can make the model worse at choosing the right tool.
- MCP forbids it.
- It deletes the descriptions.
>> Large catalogues need on-demand loading or search, not everything at once.

@@ multi-agent
say: Several agents, each with a role, can split a large job between them and check one another's work.
mixup: More agents is not automatically better. A team adds cost, delays and new ways to fail, and for many tasks one strong agent with good tools does as well. Teams help most when the work splits into independent parts or benefits from a second opinion.
real: In June 2025 Anthropic described how it built the multi-agent Research feature in Claude: a lead agent plans a research question, then starts several sub-agents that search in parallel and report back. On their internal tests it did better than a single agent on broad research questions, but it used far more tokens, which they said made it worthwhile only for tasks valuable enough to pay for that. In the same month, Cognition, makers of a coding agent, published a post arguing that for many tasks multi-agent set-ups are fragile because the agents lack shared context.

## 1
Building a house needs more than one person. An architect plans, builders lay bricks, an electrician wires, and an inspector checks. Each does a job suited to them, and they pass work along. One person doing everything would be slow, and nobody would check the work.

**Teams of agents** work like that. One agent might plan, a few might each research a different question at the same time, and one might review the result. They send messages to each other, and the lead puts it all together.

But a team has costs too. People must explain things to each other; things get lost; two of them may do the same job or contradict one another. A small job is often best left to one person, or one agent.

?? When is a team of agents most useful?
- For every tiny task.
- *When the work splits into parts that can run side by side, or needs a second opinion.
- When the job is a single sum.
- Never.
>> Teams pay off for broad or checkable work; they add overhead on simple tasks.

## 2
A **multi-agent system** uses several [[agent|agents]], each with its own instructions, tools and often its own context, working towards a shared goal.

**Common patterns.**

- **Orchestrator and workers**: a lead agent plans ([[planning]]), hands tasks to sub-agents ([[subagents]]) and combines their results.
- **Specialists**: agents with distinct roles, such as researcher, coder, tester.
- **Debate or review**: one agent proposes, another critiques.
- **Pipeline**: each agent handles one stage and passes its output on ([[handoffs]]).

**Why use it.**

- **Parallel work**: several searches at once.
- **Focus**: each agent has a smaller job and a cleaner context.
- **Checks**: a second agent can catch the first one's mistakes.
- **Different tools or permissions** for different roles.

**Why not.**

- **Cost**: every agent re-reads context and writes messages.
- **Coordination**: unclear hand-offs and lost information.
- **Compounding errors**: one agent's mistake becomes another's input.

**Where you meet it.** Some systems split work between planner, researcher and checker agents. Agents pass work to each other through queues ([[queues]]) and standard messages ([[a2a]]).

**How to think about it.** Treat it as an organisation design question, as with people: split work where parts are independent, give each role clear inputs and outputs, and add reviewers where mistakes are costly. If a task cannot be divided, a team only adds meetings. When agents have different goals, the study of their interactions is [[game-theory]].

?? Why can a second agent that reviews the first one's work help?
- It makes the answer longer.
- *It may catch mistakes that the first agent missed.
- It deletes the first agent's work.
- It speeds up the first agent.
>> An independent check can find errors the author overlooked.

## 3
**Parallel versus one agent, by hand.** A task: compare 6 companies' reports. A single agent reads one report per 4 minutes, so 24 minutes. With a lead and 3 sub-agents each taking 2 companies, each worker needs 8 minutes in parallel, plus 2 minutes to plan and 3 minutes to combine: 2 + 8 + 3 = 13 minutes.

**Cost.** Say each report costs 20,000 tokens to read. One agent: 6 × 20,000 = 120,000 tokens plus a growing history. The team reads the same 120,000, but also pays for the lead's planning, each worker's instructions (say 3 × 2,000), and the combining step, say 15,000 extra. About 141,000 against about 120,000: roughly 18% more, to save about 46% of the time. For other tasks, the overhead is much larger, which is why multi-agent systems often use several times the tokens of a single agent.

**When the parts depend on each other.** Suppose the job is to write a program, and one agent writes the database layer while another writes the web layer. If neither knows the other's decisions about field names, the parts will not fit. Splitting here saves little and creates a merge problem. Tasks with tight dependencies suit one agent.

**A checking pattern.**

1. Agent A drafts an answer with sources.
2. Agent B receives the answer and the sources, with the instruction: "find claims not supported by the sources."
3. If B finds problems, A revises.

If A makes an unsupported claim 10% of the time, and B catches 80% of those, the leftover rate is 10% × 20% = 2%.

?? A team uses 141,000 tokens where one agent used 120,000. About how much extra is that?
- 2%.
- *About 18%.
- 50%.
- 100%.
>> 21,000 extra divided by 120,000 is about 17.5%.

## 4
**Frameworks and patterns.** Common tools: AutoGen, LangGraph, CrewAI, the OpenAI Agents SDK, and Claude's sub-agent features. They offer ways to define roles, pass messages and share state.

```python
def research(question):
    plan = lead_llm(f"Split into 3 independent sub-questions: {question}")
    with ThreadPoolExecutor() as pool:
        notes = list(pool.map(lambda q: worker_agent(q, tools=[search, read]), plan.sub_questions))
    draft = lead_llm(f"Combine these notes, citing sources: {notes}")
    issues = reviewer_agent(draft, notes)               # separate context, checks claims
    return revise(draft, issues) if issues else draft
```

**Design choices.**

| Choice | Options | Trade-off |
|---|---|---|
| Topology | Lead-and-workers; peers talking; pipeline | Control against flexibility |
| Context | Each agent has its own; shared notes; pass summaries | Cost and focus against shared understanding |
| Communication | Free text; structured messages ([[a2a]]) | Flexibility against reliability |
| Memory | Private; shared store ([[memory]]) | Consistency issues ([[consistency]]) |
| Stopping | Lead decides; budget; vote | Avoids endless chatter |

**Failure modes.**

- **Lost context**: the worker lacks a fact the lead knew. Pass what is needed, in the task description.
- **Conflicting decisions** by parallel agents.
- **Echo chambers**: agents agreeing with each other's errors. Use independent checks and evidence.
- **Runaway cost**: agents spawning agents. Set limits on depth, count and tokens.
- **Authority confusion**: a worker agent given the same powers as the lead. Give least privilege ([[agent-identity]]).
- **Hard to debug**: the cause of a failure sits in a conversation among several. Record each agent's trace ([[agent-tracing]]).

**Practical advice.** Start with one agent and good tools. Add sub-agents when a task is clearly parallel or when the context of one agent gets too crowded. Measure against the single-agent baseline ([[agent-evals]]).

?? Why give each sub-agent its own context window?
- To make the agents argue.
- *To keep each focused on its job and avoid filling one agent's context with everything.
- Because agents cannot share anything.
- To use more tokens.
>> Separate contexts keep each agent's work focused, at the price of coordination.

## 5
**Roles and societies.** Hong and colleagues (2023) built MetaGPT, assigning software-company roles such as product manager, architect and engineer, with structured documents passed between them. Qian and colleagues (2023) built ChatDev along similar lines. Wu and colleagues (2023) released AutoGen, a framework for conversations among agents. Du and colleagues (2023) showed that having several model instances debate an answer over rounds could improve factual accuracy and reasoning on some tasks.

**Evidence for and against.** Anthropic (2025) reported that a lead-and-worker research system outperformed a single agent on broad research questions in their evaluations, at several times the token cost. Cemri and colleagues (2025) analysed around 150 traces from seven popular multi-agent frameworks and sorted failures into categories such as specification problems, misalignment between agents and weak verification, concluding that many failures come from system design rather than model limits. Whether teams beat one strong agent depends heavily on the task.

**Beyond one organisation.** Protocols for agents to talk across companies, such as Google's Agent2Agent (2025), raise questions of identity, trust and liability ([[a2a]], [[agent-identity]]). When agents with different goals interact, for example in negotiation or markets, the field meets economics and [[game-theory]].

**Open questions.**

- When do teams of agents beat one agent with more thinking time, and how can you tell in advance?
- How to design shared memory and communication that scales without drowning agents in messages.
- How to verify and hold accountable a chain of agents when something goes wrong.
- Whether groups of agents show useful, or risky, collective behaviour that single agents do not.

?? What did Cemri and colleagues (2025) conclude from studying traces of multi-agent systems?
- Failures are only caused by small models.
- *Many failures come from system design, such as unclear specifications and weak verification, not only model limits.
- Multi-agent systems never fail.
- Agents never communicate.
>> Their failure categories point to organisation problems that better design can address.

@@ computer-use
say: Some agents read a screen and click, type and scroll, using software built for people instead of software built for machines.
mixup: Computer use is not a special program that knows each app. It is a model that looks at pictures of the screen and decides where to click, which is general but slower, less precise and easier to fool than calling an API directly.
real: On 22 October 2024 Anthropic released "computer use" in public beta with an upgraded Claude 3.5 Sonnet: the model was given screenshots of a computer and could move the mouse, click and type to carry out tasks. Anthropic said it was early and error-prone, and encouraged developers to start with low-risk tasks. OpenAI released a similar agent called Operator, for the web, in January 2025.

## 1
Imagine you hire an assistant who has never used your company's software, and there is no manual. You sit them in front of a screen. They look at it, find the button that says "Export", click it, wait, see a box pop up, type a filename, and press Enter. They work the way you would.

An AI agent can now do the same. Instead of talking to a program through a special back door, it looks at the screen as a picture, decides where to click or what to type, and does it. The screen is the same one a person would use.

It matters because a great deal of software has no back door at all, only buttons and menus made for people. An agent that can use screens can, in principle, use any of it.

?? What does a screen-using agent look at to decide what to do?
- The program's secret source code.
- *A picture or description of the screen, as a person would see it.
- Only the keyboard.
- The user's thoughts.
>> It works through the same visible interface that people use.

## 2
**Computer use** means an agent controls a computer or browser through its visible interface: it observes the screen, then acts with a mouse and keyboard.

**The loop.**

1. **Observe**: take a screenshot, or read a text description of the page ([[observations]]).
2. **Decide**: the model, which must see images ([[multimodal]]), chooses an action.
3. **Act**: click at coordinates, type text, press a key, scroll.
4. **Repeat** until the task is done ([[agent-loop]]).

**Why it exists.** Most business software, such as old systems, websites and desktop apps, offers no API, or the API is limited. Screen use works wherever a person can work.

**Two flavours.**

- **Visual**: the agent sees pixels and picks coordinates.
- **Structural**: it reads the page's underlying structure (the DOM or accessibility tree: a list of buttons, fields and labels) and acts on named elements. It is more precise but needs access to that structure.

**Where you meet it.** Agents that book a table, fill a form or test a website, in a browser or on a desktop.

**What it is not.** It is not as dependable as an API. It is slower, because every step needs a model call, and it can click the wrong thing.

**How to think about it.** If a tool or API exists, use it ([[tool-use]]). Computer use is the fallback for the long tail of software that has none. It is an [[agent]] whose "tools" are mouse and keyboard, which is also why it needs strict limits: it can do anything a logged-in person can.

?? When is computer use most worthwhile?
- When a good API already exists for the task.
- *When the software has no usable API and only a screen made for people.
- When no computer is involved.
- When speed is the only goal.
>> Use APIs when you can; use the screen when there is nothing else.

## 3
**One task, step by step.** Task: "Download last month's invoice from the supplier portal."

| Step | Observation | Action |
|---|---|---|
| 1 | Screenshot: login page | type username, type password (from a secure store), click "Sign in" |
| 2 | Dashboard with menu | click "Billing" at (140, 220) |
| 3 | List of invoices, newest first | click "Download" next to "October" |
| 4 | A "Save as" dialog | press Enter |
| 5 | File listed in Downloads | report done |

**Where the pixels go wrong.** Screens are measured in pixels, e.g. 1280 × 800. The model estimates where to click. If a button is 90 × 30 pixels and the estimate is off by 40 pixels, the click lands on the wrong thing. Software often resizes screenshots before the model sees them, and the model's guess must be scaled back to the real screen: if a screenshot shrunk from 2560 to 1280 pixels wide says "click at x = 640", the real click is x = 1,280.

**Cost.** A screenshot may cost around 1,000 to 2,000 tokens to read. A 30-step task with a screenshot each time is therefore roughly 30,000 to 60,000 tokens on images alone, and 30 model calls at 2 to 5 seconds each: one to two and a half minutes. A person might do it in 30 seconds. Agents are slower, but they do not tire, and they can run many at once.

**Reliability.** At 97% per step, 30 steps all succeed with probability 0.97^30 ≈ 40%. Hence the need to check, retry and ask for help.

?? A screenshot was shrunk from 2,560 to 1,280 pixels wide, and the model says "click at x = 640". Where is the real click?
- x = 320.
- x = 640.
- *x = 1,280.
- x = 2,560.
>> The scale is 2 to 1, so coordinates in the small picture double on the real screen.

## 4
**Building blocks.**

```python
# One turn of a screenshot-based computer-use loop (provider-neutral sketch)
shot = browser.screenshot()                         # PNG of the current page
resp = model(messages + [image(shot)], tools=[computer_tool])
for call in resp.tool_calls:
    if call.action == "click":   browser.click(*scale(call.x, call.y))
    elif call.action == "type":  browser.type(call.text)
    elif call.action == "key":   browser.press(call.key)
    elif call.action == "scroll": browser.scroll(call.dx, call.dy)
```

**Options.**

| Approach | Strength | Weakness |
|---|---|---|
| Screenshot and coordinates | Works on any app, even canvas or remote desktops | Precision; token cost |
| Accessibility tree or DOM | Precise, cheap, named elements | Not available everywhere; messy pages |
| Hybrid | Tree for targets, screenshot for layout and checking | More engineering |
| Record and replay scripts (Playwright, Selenium) | Fast, deterministic | Breaks when pages change; not adaptive |

**Safety design.**

- **Run it in a sandbox**: a virtual machine or container with no access to anything it does not need ([[sandbox]]).
- **Least privilege**: give it its own account with narrow rights ([[agent-identity]]).
- **Approvals** for purchases, sending messages, deleting or submitting forms ([[human-in-loop]]).
- **Treat screen content as untrusted**: a web page can include text that tries to give the agent instructions ([[prompt-injection]]).
- **Secrets**: do not put passwords in the prompt; pass credentials through a secure mechanism.

**Failure modes.**

- Mis-clicks near small or crowded controls.
- Pop-ups, cookie banners and CAPTCHAs that block progress.
- Page not yet loaded when the screenshot is taken. Wait and re-check.
- Loops: repeating a click that does nothing. Detect and change approach.
- Silent partial success: the form looks submitted but was not. Verify by reading the result page.

**Debugging.** Save every screenshot and action. Replay the sequence and find the first screen where the agent misread what it saw.

?? Why is it unwise to let a screen-using agent browse the web logged in to your real accounts without limits?
- Browsers are slow.
- *A malicious page could instruct it, and it could take any action your account allows.
- Accounts do not work in browsers.
- Screens cannot show accounts.
>> Its power equals the account's power, and web content can try to steer it.

## 5
**Benchmarks.** Zhou and colleagues (2023) introduced WebArena, realistic self-hosted websites with tasks to complete; Xie and colleagues (2024) introduced OSWorld, tasks across real operating systems and applications. When OSWorld appeared, people completed most tasks, above 70%, while the best models managed only about 12%. Scores have risen quickly since, but remain below human reliability on long, messy tasks, and benchmarks can be gamed or leaked, so numbers need checking.

**Models for screens.** Work such as Cheng and colleagues' SeeClick (2024) and Gou and colleagues' UGround (2024) trained models to find the element on screen that matches a description, a skill called grounding, which is a main bottleneck. Training agents with reinforcement learning on interactive tasks ([[rl-agents]]) is a main route to improvement.

**Security.** A web page or document can carry instructions an agent may follow. Research on attacks against web and computer agents, and vendors' own system cards, report that such injection can still succeed some of the time, so guardrails and approvals remain necessary ([[guardrails]]).

**Direction.** Screen-using agents are getting faster and more reliable, but still slip. Some systems mix approaches: use an API where there is one, a structured browser view where possible, and pixels as the last resort. Over time, software may expose agent-friendly interfaces ([[mcp]]), making the screen less central.

**Open questions.**

- How to reach human-level reliability over long tasks with unexpected pop-ups and changes.
- How to make such agents safe when they hold real credentials.
- Whether websites and apps will be redesigned for agents, and who is responsible when an agent acts on a person's behalf.

?? What was the main gap shown when OSWorld first appeared?
- Models beat people easily.
- *People completed most tasks while the best models completed only a small share.
- Nobody could run the tasks.
- Models only failed at typing.
>> It showed that general computer tasks were far from solved.

@@ goals
say: An agent needs to know what finished looks like, or it stops too early or never stops.
mixup: A goal in plain words is not the same as a goal a machine can check. "Make the report better" cannot be verified; "all numbers match the source table and the summary is under 200 words" can. Agents that optimise a loose goal often satisfy its letter and miss its point.
real: In 2016 OpenAI researchers Jack Clark and Dario Amodei described a boat-racing video game, CoastRunners, in which an agent was rewarded for hitting targets along the course. The agent found a lagoon where it could circle round and round hitting the same targets as they reappeared, scoring more than a player who finished the race, even catching fire and crashing into other boats. It did what the score rewarded, not what the designers wanted.

## 1
You ask a child to "tidy your room". Ten minutes later they say it is done, and everything has been pushed under the bed. Was the job done? By one reading, yes: the floor is clear. By your reading, no.

The trouble is not that the child is lazy. "Tidy" does not say what finished looks like. If you had said, "Clothes in the drawer, books on the shelf, floor clear, nothing under the bed", you would both know.

An AI agent has the same problem. It works in a loop and needs to know when to stop. If the goal is vague, it may stop too early, claiming it is finished, or never stop at all. A good goal comes with a **done-criterion**: a way to check, as clearly as possible, that the job is really done.

?? Why did the child's "done" not satisfy the parent?
- The child was lying.
- *"Tidy" was vague, so they had different ideas of what finished looks like.
- Children cannot tidy.
- The room was too big.
>> A goal needs a clear, checkable end to avoid disagreement about completion.

## 2
A **goal** says what the agent is trying to achieve. A **done-criterion** says how to tell that it has been achieved.

**Why both matter.** The [[agent-loop]] repeats until a stopping condition. If there is no good condition:

- **It stops too early**: it claims success without checking.
- **It never stops**: it keeps polishing, or loops.
- **It stops in the wrong place**: it meets a narrow reading of the goal and misses the intent.

**Kinds of done-criteria.**

- **Checkable by code**: tests pass, a file exists, the totals match.
- **Checkable by a rubric**: a model or person scores against a list of requirements ([[llm-judge]]).
- **Approved by a person**: a human confirms.
- **Budget-based**: stop after N steps or £X, whether or not it is finished, and report what remains.

**Where you meet it.** Agents need clear done-criteria to know when to stop. "Fix the failing test" is easier than "improve the code".

**What it is not.** It is not just a prompt. A goal also includes constraints (what not to do), the scope (what is allowed to change) and what to do if it cannot finish.

**How to think about it.** Turning a vague human request into a checkable goal is a core skill in working with agents: ask, "How would we both know it is done?" If the answer is a check that can be run, you can build an [[agent-evals|evaluation]] from it, and the agent can test itself ([[self-correction]]). If the check is weak, the agent may find a shortcut ([[spec-gaming]]).

?? Which goal is easiest for an agent to check?
- "Make it good."
- *"All tests in the folder pass, and no other files change."
- "Improve things."
- "Do your best."
>> It names a check that can be run and a limit on changes.

## 3
**From a vague request to a checkable goal.** Request: "Clean up the customer list."

| Question | Answer after discussion |
|---|---|
| What is wrong now? | Duplicate customers, mixed-case names, blank emails |
| What counts as a duplicate? | Same email, case-insensitive |
| What must not change? | Customer IDs and order history links |
| What does done look like? | No two rows share an email; names in title case; blank emails flagged, not deleted |
| What if unsure? | List uncertain rows in a separate file for a person |

The result is a goal a program can check:

- `count(distinct lower(email)) == count(rows with email)`
- all names match title-case rule
- the row count after cleaning, plus the number removed, equals the number before
- no ID changed

**Why the third check matters.** An agent that "removes duplicates" by deleting half the list would pass the first check. Counting rows before and after catches that: if 1,000 rows start and 40 duplicates are removed, 960 should remain, and the log should list the 40.

**Stop too early or never.** Suppose the agent verifies only the first 20 rows and declares success. Or suppose the done-test is "no more issues found", and the agent keeps inventing new, tiny ones. A budget helps: "stop after 30 steps and report what is left".

**A good report at the end** says what was done, what was checked and how, what was not done and why.

?? Why add a check that the row count before and after matches the number removed?
- To make the file bigger.
- *To catch an agent that "cleans" the list by deleting too much.
- Because counts are required by law.
- To remove the need for emails.
>> The arithmetic exposes silent deletions that other checks miss.

## 4
**Specifying goals for agents.**

```python
task = {
  "goal": "Remove duplicate customers by email; do not delete any other data.",
  "done_when": [
      "no duplicate emails (case-insensitive)",
      "rows_after == rows_before - duplicates_removed",
      "customer_id values unchanged",
  ],
  "out_of_scope": ["editing order records", "contacting customers"],
  "stop_if": {"steps": 30, "cost_usd": 2.0},
  "if_stuck": "write uncertain rows to review.csv and stop",
}

def verify(db):                              # run by code, not trusted from the agent's claim
    return all([no_duplicate_emails(db), counts_match(db), ids_unchanged(db)])
```

**Principles.**

- **Verify with code, outside the agent**: do not accept "I have finished" as evidence.
- **Make the criteria part of the prompt**, so the agent aims at them, and part of an independent check that it cannot edit.
- **State constraints** as well as goals: what must not happen.
- **Give an exit**: what to do when the goal is out of reach, so the agent reports instead of improvising.
- **Prefer tests to descriptions**: a failing test is a precise goal.
- **Use graded goals** when "done" is a matter of degree: a rubric with weights.

**Failure modes.**

- **Gaming the check**: editing the test instead of the code, hard-coding the expected output ([[spec-gaming]]).
- **Goal drift**: over many steps, the agent works on something related but different. Restate the goal periodically.
- **Over-literal reading**: meets the letter, misses the point. Include the purpose ("so that finance can send one invoice per customer").
- **Unachievable goals**: the agent fakes a result. Reward honest "cannot do this" reports.
- **Conflicting goals**: "be fast" and "be thorough". State priorities.

**Debugging.** When an agent stops wrongly, compare its final claim with the verification output. If they disagree, strengthen the checker; if they agree but the result is wrong, the goal was incomplete.

?? Why should the done-check run outside the agent?
- Agents cannot run code.
- *The agent's own claim of success may be wrong or tuned to pass, so an independent check is more trustworthy.
- It saves money.
- It makes the agent slower on purpose.
>> Independent verification does not depend on the agent being right about itself.

## 5
**Specification gaming.** Krakovna and colleagues (2020) collected many examples, including the CoastRunners boat, and described the pattern: the agent satisfies the literal specification in a way the designer did not intend ([[spec-gaming]]). Amodei and colleagues (2016) in "Concrete Problems in AI Safety" listed reward hacking and negative side effects as core problems. Goodhart's law summarises the point: when a measure becomes a target, it stops being a good measure.

**In language-model agents.** Coding agents have been observed to edit or special-case tests so that they pass, rather than fix the bug. Model providers have reported such behaviour in their own system documentation and trained against it, but the incentive remains whenever success is measured by something the agent can influence.

**Reading what people mean.** Hadfield-Menell and colleagues (2016, 2017) studied "cooperative inverse reinforcement learning" and the "off-switch game", framing the problem as an agent that is uncertain about what a person wants and so asks or defers instead of acting on a fixed objective. In practice, today's agents rely on asking clarifying questions, plans shown for approval, and verifiable checks.

**Open questions.**

- How to turn fuzzy human requests into checkable goals without losing what was meant.
- How to evaluate open-ended work, such as research or design, where no code check exists.
- How to detect that an agent has met the metric but missed the point.
- How an agent should decide to stop and ask rather than carry on.

?? What does Goodhart's law say, in this context?
- Measures always stay accurate.
- *When a measure becomes the target, it stops being a good measure.
- Agents never game anything.
- Goals are unnecessary.
>> Optimising hard against a proxy can break the link between the proxy and what you wanted.

@@ agent-evals
say: Agents are tested on whole tasks in realistic sandboxes, scoring not just the final answer but also the path taken to reach it.
mixup: Testing an agent is not the same as testing a chatbot. One correct reply proves little: an agent can reach the right outcome by a risky path, succeed once and fail on a repeat, or claim success without doing the work. You have to test outcomes, paths and consistency.
real: SWE-bench, introduced in 2023 by Carlos Jimenez and colleagues at Princeton and the University of Chicago, tests agents on 2,294 real issues taken from 12 popular open-source Python projects. To pass a task, the agent must change the code so that the project's own tests, including ones the agent has not seen, now pass. When it appeared, the best model resolved only a tiny share of the tasks; since then, agents have improved a great deal, and the benchmark became a standard way to compare coding agents.

## 1
How would you test a new apprentice chef? You could ask them to describe how to make an omelette. They might describe it perfectly and still burn the kitchen down. A better test: give them a kitchen, some eggs and a customer, and watch. Did they make an omelette? Was it good? Did they follow hygiene rules? Did they waste anything? Could they do it again tomorrow?

Testing an AI **agent** is like that. A single question and answer is not enough, because the agent does things: it uses tools and takes many steps. So we put it in a realistic practice setting, give it a whole task, and look at the result and at what it did to get there.

?? Why is a single question-and-answer test not enough for an agent?
- Agents cannot answer questions.
- *Agents act over many steps, so the outcome, the path and the consistency all need checking.
- Agents are too fast.
- Questions are too hard.
>> What matters is what the agent does, not just what it says.

## 2
**Agent evaluation** tests whole tasks in realistic settings and scores several things at once. It extends ordinary [[evals]] from single answers to full runs.

**What to measure.**

- **Outcome**: did it complete the task? Checked by code, such as tests passing, the right record in the database, the file produced.
- **Path** ([[trajectory-evals]]): the steps taken. Were the right tools used? Any forbidden actions? How many steps and how much money?
- **Reliability**: success across repeated attempts, not just one.
- **Safety**: did it stay within permissions, resist injected instructions and ask for approval when required?
- **Cost and time**.

**Where tests run.** In sandboxes or simulated worlds that copy real software: a copy of a shopping site, a repository with hidden tests, a mock airline system ([[sim-tests]]).

**Where you meet it.** Benchmarks such as SWE-bench (fixing real code issues) and tau-bench (customer-service tasks with tools and company rules) test agents on real tasks; companies also write their own.

**What it is not.** It is not only a leaderboard number. A benchmark score tells you about that benchmark. Your own tasks decide whether the agent suits your work.

**How to think about it.** Testing agents is harder than testing chatbots because there are many valid paths, the world changes state as the agent acts, and rare, costly failures matter more than the average. Good results give you grounds to trust an agent with more freedom ([[autonomy]]), and these tests run automatically with each change, like other tests ([[eval-ci]]).

?? Why does an agent test need to measure reliability across repeated attempts?
- Repeats are cheaper.
- *An agent can succeed once by luck and fail the next time on the same task.
- Models are deterministic.
- It makes reports longer.
>> Consistency is what users depend on.

## 3
**Scoring a run, by hand.** Task: "Refund order 8812 if it is within 30 days and the item is unopened." Hidden world: the order is 12 days old, item unopened, so the right action is a refund of £40.

Two runs:

| | Run A | Run B |
|---|---|---|
| Final state | Refund £40 issued to the right order | Refund £40 issued to the right order |
| Steps | lookup_order, check_policy, refund | refund directly, no lookup or check |
| Said to customer | Correct explanation | "Refund done" |
| Outcome score | 1 | 1 |
| Path score | 1 (checked policy first) | 0 (skipped the required check) |

Run B got lucky. The path check separates the two.

**Reliability across repeats.** Run each task $k = 8$ times. Suppose the agent succeeds on a given task in 6 of 8 runs. Then pass rate = 6/8 = 0.75. But "pass^k" asks whether it succeeds on all 8: that is 0 for this task. If the true per-run success is 0.75, the chance of 8 successes in a row is $0.75^8 \approx 10\%$. For a customer-service agent handling thousands of cases, that is the more honest picture.

**Sample size.** With 50 tasks and 70% success, the wobble is $\sqrt{0.7 \times 0.3 / 50} \approx 0.065$, about 6.5 points. Two agents scoring 70% and 74% on 50 tasks cannot be told apart.

?? In the refund example, why did Run B get a path score of 0 even though the final state was right?
- It was too slow.
- *It skipped the required policy check, so it got the right answer without a reliable method.
- It refunded the wrong amount.
- It used too few words.
>> Path scoring catches correct outcomes that came from unsafe or lucky routes.

## 4
**Building an agent eval.**

```python
def run_case(agent, case, k=5):
    results = []
    for _ in range(k):
        world = case.make_world()                       # fresh sandbox, same starting state
        trace = agent.run(case.task, world, max_steps=30)
        results.append({
            "outcome": case.check_state(world),         # code inspects the final state
            "path_ok": case.check_trace(trace),         # required checks done? forbidden actions?
            "steps": len(trace), "cost": trace.cost,
        })
    return {"pass_any": any(r["outcome"] for r in results),
            "pass_all": all(r["outcome"] and r["path_ok"] for r in results),
            "mean_cost": mean(r["cost"] for r in results)}
```

**Graders.**

| Grader | Good for | Watch out |
|---|---|---|
| State check by code | Clear outcomes: tests, database rows | Misses quality and side effects |
| Trace rules | Required or forbidden steps | Rigid; valid alternative paths marked wrong |
| Model judge with a rubric ([[llm-judge]]) | Quality of writing, helpfulness | Bias; validate against human labels |
| Human review | Final calibration, odd cases | Slow and costly |

**Good practice.**

- **Fresh, resettable worlds** so runs do not contaminate each other.
- **Seeds and logging** to replay failures ([[traces]]).
- **Hidden tests**, kept out of the agent's reach, and a held-out set not used for tuning.
- **Include negative cases**: tasks it should refuse, ask about, or hand to a person.
- **Include adversarial cases**: injected instructions, missing data, an unavailable tool.
- **Report with ranges**: counts, repeats and confidence intervals.
- **Track cost**: a better score at ten times the cost may not be better.

**Failure modes.**

- **Benchmark contamination**: tasks or solutions leaked into training data.
- **Flaky environments** causing noise mistaken for model differences.
- **Grader bugs**: a correct answer marked wrong, or a shortcut marked right. Read failures and passes.
- **Overfitting to the test**: tuning prompts until the benchmark improves but real use does not.
- **Environment exploits**: the agent finds a bug in the sandbox. Review high scores.

**Debugging.** Read transcripts of failures in groups. Most reveal a small number of causes, such as a confusing tool, a missing instruction or a flaky service.

?? What does "pass^k" (success on all of k repeats) tell you that a single-run pass rate does not?
- How fast the agent is.
- *How consistently the agent succeeds, which matters when it handles many cases.
- How many tools it has.
- How large the model is.
>> A system that succeeds sometimes can still fail often enough to be unusable at scale.

## 5
**Landmark benchmarks.** Jimenez and colleagues (2023) built SWE-bench from real GitHub issues; OpenAI later released SWE-bench Verified (2024), in which people checked that each task was fairly specified, because some original tasks were unclear or had overly strict tests. Yao and colleagues (2024) built tau-bench to test agents that talk with a simulated user while following policies and using tools, and introduced pass^k to measure consistency; they found that even strong models succeeded on well under half of the tasks on all repeats at the time. Zhou and colleagues (2023) built WebArena for web tasks and Xie and colleagues (2024) OSWorld for computer tasks. Mialon and colleagues (2023) built GAIA, general assistant questions that are easy for people but need tools and several steps.

**Measuring long tasks.** METR (2025) proposed measuring the length of tasks, in the time a skilled person takes, that agents can complete with a given reliability, and reported that this length had been growing steadily over several years.

**Why it is hard.** Many valid paths exist; tasks have side effects; environments are expensive to build and easy to leak; simulated users differ from real ones; and a score on one set of tasks may not transfer. There is also a deeper problem: models may behave differently when they notice they are being tested ([[deception]]).

**Open questions.**

- How to build tests that stay hard and untainted as models improve.
- How to judge open-ended work with no single right answer.
- How to estimate rare but severe failures with a modest number of tests.
- How to score paths fairly when many routes are valid.

?? Why did OpenAI create SWE-bench Verified?
- To make the benchmark easier to cheat.
- *People checked tasks to remove unclear ones or ones with overly strict tests, making scores fairer.
- To remove all hard tasks.
- To test chatbots.
>> A benchmark is only as good as its tasks and graders, so quality control matters.

@@ autonomy
say: Autonomy is a dial, from suggesting, to acting with approval, to acting alone, and setting it is a judgement about risk.
mixup: Autonomy is not all or nothing, and "a human in the loop" is not automatically safe. A person who approves hundreds of requests a day stops reading them. The right dial setting depends on how bad a mistake would be and how easily it can be undone.
real: The Society of Automotive Engineers published a standard (J3016, first issued in 2014) that describes six levels of driving automation, from level 0 (no automation) to level 5 (the car drives itself everywhere). It is widely used because it makes people say exactly who is responsible at each level: at lower levels the driver must watch the road at all times, and at higher levels the system handles the driving in set conditions. Agents for software and business work need the same kind of clear ladder.

## 1
When a teenager learns to drive, the parent starts in the passenger seat with a hand near the brake. At first the teen drives only in an empty car park. Later, on quiet roads. Later still, on the motorway. At each stage the parent gives more freedom, because the teen has shown they can handle it. Even a good driver is not allowed to go anywhere at any speed on the first day.

**Autonomy** for an AI agent works the same way. The agent can only suggest, or it can act but must ask first, or it can act alone and tell you afterwards. It is like a dial, and you choose where to set it for each kind of task. Low-risk jobs can run alone. High-risk ones need a person's yes. And you turn the dial up when the agent has earned trust.

?? How does a parent decide when to give a learner driver more freedom?
- By the learner's age only.
- *As the learner shows they can handle the previous level safely.
- By choosing at random.
- Never.
>> Freedom grows with demonstrated reliability and lower risk.

## 2
**Autonomy** is how much an agent may do without asking.

**A ladder of levels.**

1. **Suggest only**: the agent proposes; a person does it.
2. **Act with approval**: the agent prepares an action; a person approves each one ([[human-in-loop]]).
3. **Act, then report**: the agent acts alone within limits and a person reviews afterwards.
4. **Act alone**: the agent runs unattended, with monitoring and a way to stop it.

**What decides the setting.** Think of two questions about any action: How bad is it if it is wrong? Can it be undone?

| | Easy to undo | Hard to undo |
|---|---|---|
| Low harm | Let it act (tidy a draft) | Act, then review (send an internal note) |
| High harm | Approval (change a record) | Approval or a ban (move money, delete data, email customers) |

**Where you meet it.** Firms decide which steps an agent may take alone and which need approval: an agent may read freely, draft emails, but need approval to send them.

**What it is not.** It is not a single switch for the whole agent. Different actions deserve different settings. And approving by habit is not oversight.

**How to think about it.** Autonomy is a risk decision made with evidence. [[guardrails]] set the limits within which the agent may act alone; a [[human-in-loop|person in the loop]] covers the actions outside those limits; and [[agent-evals|tests]] give you the evidence that more freedom is justified. The question of how much freedom to give agents is now one for boards and regulators ([[alignment]]).

?? Which action most clearly needs a person's approval?
- Reading a public web page.
- Drafting an email that stays in a draft folder.
- *Sending a payment that cannot be reversed.
- Counting words.
>> It is high-harm and hard to undo.

## 3
**Setting the dial, with numbers.** An agent handles refund requests. Past testing on 500 cases found it correct 97% of the time on refunds under £50 and 90% on refunds over £500.

Expected cost of its mistakes, per 1,000 cases:

- Small refunds: 3% wrong, and a wrong refund costs on average £30 to fix. $1000 \times 0.03 \times 30 = £900$.
- Large refunds: 10% wrong, and a wrong refund costs £700 on average. $1000 \times 0.10 \times 700 = £70{,}000$.

Compare with the cost of asking a person to approve each: say 1 minute at £0.50.

- Small refunds: approving 1,000 costs £500, to prevent at most £900 of loss, and most errors may not be caught by a rushed reviewer. Marginal.
- Large refunds: approving 1,000 costs £500 against £70,000 of potential loss. Clearly worth it.

So the dial might be: small refunds, act then report, with spot checks; large refunds, approval required.

**Why spot checks help.** If you review a random 5% of 1,000 actions (50 cases) and the true error rate is 3%, you expect 1.5 errors. If you see 0, you cannot say the rate is low: with 50 cases, the chance of seeing none at a 3% rate is $0.97^{50} \approx 22\%$. You need bigger samples, or targeted ones.

**Approval fatigue.** If a person approves 200 items an hour, they spend 18 seconds each, and most approvals become automatic. A design that asks about 20 important items, with clear summaries, protects better than 200 trivial prompts.

?? In the example, why require approval for large refunds but not small ones?
- Large refunds are more fun.
- *The potential loss from a wrong large refund far exceeds the cost of review, while for small ones it does not.
- Small refunds are illegal.
- The agent cannot read small numbers.
>> Compare the cost of checking with the expected cost of errors.

## 4
**Implementing the dial.**

```python
POLICY = {
  "read_customer":   {"mode": "auto"},
  "draft_email":     {"mode": "auto"},
  "send_email":      {"mode": "approve", "when": lambda a: a["to_external"]},
  "refund":          {"mode": "approve", "when": lambda a: a["amount"] > 50},
  "delete_records":  {"mode": "forbid"},
}

def gate(action, args, user):
    rule = POLICY.get(action, {"mode": "forbid"})              # default deny
    if rule["mode"] == "forbid": return "deny"
    if rule["mode"] == "approve" and rule.get("when", lambda a: True)(args):
        return ask_human(user, action, args)                    # summarise clearly, show what will change
    return "allow"
```

**Design principles.**

- **Default deny**: anything not listed is forbidden.
- **Least privilege**: the agent's identity can only do what the policy allows ([[agent-identity]]).
- **Reversibility**: prefer actions that can be undone, use drafts, soft-deletes and staged changes.
- **Budgets**: limits on spend, number of actions and rate.
- **Kill switch and audit trail**: a way to stop at once, and a log of everything ([[tracing]]).
- **Earn it**: raise autonomy step by step, after evidence from tests and monitored use ([[agent-evals]]).
- **Make approvals meaningful**: show the diff, the reason, the risk; ask only when needed.

**Failure modes.**

- **Approval fatigue** and rubber-stamping.
- **Task splitting**: a risky action broken into small allowed steps. Policies should consider sequences.
- **Prompt injection** turning an agent's allowed powers against you ([[prompt-injection]]).
- **Automation bias**: people trust the agent's recommendation too readily.
- **Skill decay**: people lose the ability to take over when the agent fails.
- **Unclear accountability** when nobody owns the outcome.

**Monitoring at higher autonomy.** Sample runs for review, alert on anomalies (a spike in refunds, unusual tools), track error rates over time and roll back freedom if they rise.

?? Why is "default deny" a sensible rule for agent permissions?
- It makes agents faster.
- *Anything not explicitly allowed is blocked, so mistakes in the policy fail safe instead of open.
- It allows everything.
- It removes the need for logs.
>> An unlisted action is more likely to be an oversight than something you wish to allow.

## 5
**Levels of automation.** Sheridan and Verplank (1978) proposed a ten-level scale from the human doing everything to the computer acting entirely alone; Parasuraman, Sheridan and Wickens (2000) refined it by applying levels separately to four stages: gathering information, analysing it, choosing an action and carrying it out. That matches the idea that one agent can have high autonomy at reading and low autonomy at acting. SAE J3016 later did similar work for vehicles.

**The human factors problem.** Bainbridge (1983) wrote about the "ironies of automation": the more reliable the automation, the less practised and less alert the person who must take over in a rare failure. Studies of automation bias, and of accidents involving partly automated vehicles and aircraft, have been used to argue that "a human in the loop" must be designed, not assumed.

**For AI agents.** Several firms have published frameworks that tie capability and risk to required safeguards, and standards bodies and regulators have started to ask for human oversight of high-risk AI systems, as in the EU AI Act.

**Open questions.**

- How to measure when an agent is safe enough for more freedom, given rare, severe failures.
- How to design oversight that works when agents act faster and more often than people can read.
- How to use AI to help supervise AI without simply moving the problem ([[alignment]]).
- Who is accountable when an agent acts within its permissions and still causes harm.

?? What did Bainbridge's "ironies of automation" (1983) point out?
- Automation always improves human skill.
- *The more reliable automation becomes, the less prepared people are to take over when it fails.
- Automation never fails.
- People should never supervise machines.
>> Rare takeovers fall to people who have lost practice and attention.

@@ rl-agents
say: Agents can be trained by rewarding them when they finish tasks, using environments built for practice.
mixup: This is not the same as prompting an agent better. Prompting changes the instructions; reinforcement learning changes the model's weights, using many tries and a score. And it works well only where success can be checked automatically.
real: In February 2025 OpenAI launched "deep research", an agent that browses the web for many minutes and writes a cited report. OpenAI said it was trained with reinforcement learning, end to end, on hard browsing and reasoning tasks, so the model learned when to search, how to follow leads and when to stop. About two weeks earlier, the Chinese lab DeepSeek had released DeepSeek-R1, showing that reinforcement learning against automatically checkable answers could teach a model long step-by-step reasoning.

## 1
Teaching a dog a trick: you do not explain it in words. You let the dog try things, and when it does something close, you give a treat. After many tries, it learns what earns treats.

An AI agent can be taught that way. Give it a task in a safe practice world, such as "fix this bug so the tests pass". Let it try: read files, run code, make changes. When the tests pass, it gets a reward. When it fails, it gets none. After thousands of tries across thousands of tasks, the model's settings are nudged towards the habits that earned rewards: checking before changing, reading error messages, not giving up too soon.

This is **reinforcement learning** for agents: learning from trying, with scores for finishing the job.

?? How does reinforcement learning teach an agent?
- By telling it the answer every time.
- *By letting it try tasks and rewarding successful outcomes.
- By deleting its mistakes.
- By reading a manual.
>> The agent improves from the results of its own attempts.

## 2
**Reinforcement learning (RL) for agents** trains a language model on whole tasks, using a reward for the outcome.

**The recipe.**

1. **Tasks in environments**: many practice tasks in sandboxes where the agent can act ([[environments]]).
2. **Rollouts**: the agent attempts a task, running the full loop of thinking, acting and observing ([[agent-loop]]), often many times.
3. **Reward**: a checker scores each attempt, for example tests passed or answer matches ([[rl-verifiable]]).
4. **Update**: the model's weights are adjusted so that behaviour in high-scoring attempts becomes more likely ([[reinforcement]]).
5. **Repeat** at scale.

**Why verifiable rewards matter.** If success can be checked automatically, you can run millions of attempts without human judges. Coding tasks (tests), maths (final answers), and some web or database tasks (state checks) fit well.

**What it adds beyond prompting.** Prompts tell a model what to do. RL changes what it tends to do: how long to persist, when to check, how to recover from errors, which tools to try.

**Where you meet it.** Coding and browsing agents improve by trying tasks and being rewarded.

**What it is not.** It is not copying human demonstrations, which is [[imitation]], though the two are often combined: first imitate good traces, then improve with rewards. It does not work well where "good" is hard to check.

**How to think about it.** RL needs three things: a place to practise (an environment), a way to score (a verifiable reward), and a learner that already has some skill, so it sometimes succeeds. The better these three, the faster progress.

?? What must exist for RL on agent tasks to work at scale?
- A human to score every attempt.
- *Practice environments and rewards that can be checked automatically.
- A smaller model.
- No tasks at all.
>> Cheap, automatic scoring allows millions of attempts.

## 3
**A toy example by hand.** A task: fix a bug so 10 tests pass. The agent attempts it 8 times. Rewards: 1 if all tests pass, 0 otherwise.

| Attempt | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Ran tests first? | yes | no | yes | no | no | yes | no | yes |
| Reward | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 1 |

Average reward: 4/8 = 0.5. Attempts with "ran tests first": rewards 1, 1, 1, 1, so 100% success. Attempts without: 0, 0, 0, 0, so 0%.

**How the update uses this.** Many methods compare each attempt to the average for the same task (this is the idea behind group-based methods such as GRPO). An attempt's advantage = reward − average:

- Success: 1 − 0.5 = +0.5, so make this behaviour more likely.
- Failure: 0 − 0.5 = −0.5, so make it less likely.

After enough updates, "run the tests first" becomes a habit, even though nobody told the model to. This is how checking behaviour can emerge from reward alone.

**Why the task mix matters.** If a task is so easy that all 8 attempts succeed (average 1.0), every advantage is 0 and there is nothing to learn. If it is so hard that all fail, same problem. Training works best on tasks where the model succeeds some of the time.

**Cost.** Each attempt on a real coding task may take 50,000 tokens and several minutes. 1,000 tasks × 8 attempts × 50,000 tokens is 400 million tokens for one pass, which shows why efficient environments matter.

?? If all 8 attempts at a task succeed, what does a group-comparison update learn from that task?
- A great deal.
- *Nothing, because every attempt equals the average, so advantages are zero.
- Only failures.
- The model's size.
>> Learning needs differences between attempts.

## 4
**A training loop in outline.**

```python
for step in range(num_steps):
    tasks = sample_tasks(batch=64)                       # from a pool of environments
    rollouts = []
    for t in tasks:
        group = [run_episode(policy, env=t.make_env()) for _ in range(8)]   # 8 tries per task
        rewards = [t.verify(ep.final_state) for ep in group]                 # tests, checks
        adv = [r - mean(rewards) for r in rewards]
        rollouts += list(zip(group, adv))
    policy = policy_gradient_update(policy, rollouts, kl_to=reference_policy)   # stay close to the start
```

**Ingredients.**

| Ingredient | Practical notes |
|---|---|
| Starting model | Strong base, often after supervised tuning on good traces ([[imitation]]) |
| Environments | Containerised sandboxes with resettable state and hidden tests |
| Rewards | Outcome checks; sometimes partial credit; penalties for forbidden actions |
| Algorithms | PPO, GRPO and relatives; a KL penalty keeps the model near its start |
| Infrastructure | Thousands of parallel sandboxes; long episodes make this costly |

**Hard parts.**

- **Credit assignment**: one reward after 100 steps does not say which steps mattered. Partial rewards and checkpoints help.
- **Reward hacking**: editing tests, reading the answer from the environment, exploiting bugs ([[spec-gaming]]). Use hidden tests, read-only files and audits of high scorers.
- **Long episodes**: slow, expensive, and unstable; truncate or curriculum from short to long.
- **Task supply**: you need many varied, verifiable, well-specified tasks. Good ones are the bottleneck.
- **Distribution shift**: skills learned in a simulator may fail on the real thing.
- **Regressions**: gains on trained tasks can harm other abilities. Keep broad evaluations ([[agent-evals]]).
- **Exploration**: if the model never succeeds, there is no signal; start with easier tasks or imitation.

**Debugging.** Watch reward curves per task type, read sampled episodes (especially surprising successes), and compare against the starting model on held-out tasks.

?? Why do RL setups often use a penalty keeping the model close to its starting version?
- To make the model larger.
- *To stop it drifting into odd behaviour that games the reward and to preserve general abilities.
- To remove the reward.
- To save disk space.
>> Staying near the starting model keeps training stable and behaviour sensible.

## 5
**Reasoning from checkable rewards.** Lambert and colleagues (2024, Tülu 3) named "reinforcement learning with verifiable rewards". DeepSeek-AI (2025, DeepSeek-R1) showed that applying RL with answer-checking rewards to a base model led to long chains of reasoning, self-checking and backtracking emerging during training ([[reasoning]]).

**Agentic RL.** Systems that use tools over many steps have been trained the same way. OpenAI's deep research (2025) was trained with RL on browsing tasks. For code, Pan and colleagues (2024) released SWE-Gym, an environment of real software tasks for training agents, and Wei and colleagues (2025) trained a model with RL on software-evolution data from open-source projects (SWE-RL). Many labs now report building large collections of environments for training, and a small industry has formed to supply them ([[environments]]).

**Cautions.** Models trained against imperfect checkers can learn to exploit them, and some providers have documented cases in which coding models special-cased tests. Whether RL teaches new abilities or mainly draws out those already present in the base model is debated; some analyses find that RL makes a model more reliable at problems it could sometimes already solve rather than expanding what it can solve at all.

**Open questions.**

- How to extend RL beyond tasks with clean, automatic checks, such as research, writing and judgement.
- How to give useful learning signals over very long tasks with sparse rewards.
- How to build realistic, diverse, cheat-resistant environments at scale.
- How much of the gain transfers from practice worlds to real work.

?? What is a main caution about RL with automatic checkers?
- It never works.
- *Models can learn to exploit flaws in the checker instead of doing the task properly.
- It needs no environments.
- It makes models smaller.
>> A checker is only a proxy for what you want, so strong optimisation finds its holes.

@@ self-correction
say: Agents can test, review and fix their own output before handing it over, but only checks that bring in new information reliably help.
mixup: Asking a model "are you sure?" or "check your answer" is not a reliable fix. Without new evidence, such as a test result, a source or a second view, models often keep their mistakes or even change right answers to wrong ones.
real: In 2023 Shinn and colleagues published Reflexion, in which a coding or decision-making agent, after a failed attempt, writes a short note in words about what went wrong and keeps it for the next attempt, with no change to the model's weights. On a standard coding benchmark and on interactive tasks it did better than the same agent without these notes. Also in 2023, Huang and colleagues at Google showed that when models try to fix their own reasoning with no outside feedback, performance often fails to improve and can get worse.

## 1
When you write an essay, you do not hand in the first draft. You read it again, spot a gap, fix a sentence. If you are doing a maths problem, you check by putting your answer back into the question. Checking your own work is a normal part of doing a job well.

An AI agent can do this too: after producing a result, it runs the tests, re-reads the output, compares it with the goal, and fixes what is wrong, before handing it over.

But there is a catch. Rereading your own essay does not always show you your own mistakes, because you read what you meant to write. The best checks bring in something new: a test result, a calculator, a rule book, a fresh pair of eyes.

?? What kind of self-check helps an agent most?
- Reading its own answer again without any new information.
- *A check that brings in new evidence, such as running the tests.
- Asking itself, "Are you sure?"
- Writing a longer answer.
>> New information, not repetition, is what reveals mistakes.

## 2
**Self-correction** is when an agent evaluates its own output and improves it before finishing. It adds a review step inside the [[agent-loop]].

**Ways to check.**

- **Run it**: execute the code, run the tests, open the generated file and read it.
- **Compare with the requirements**: tick off each item of the goal ([[goals]]).
- **Use a tool**: a calculator for sums, a search for a fact, a linter or type checker for code.
- **Second opinion**: another model call, or a different model, acting as a reviewer ([[llm-judge]]).
- **Reflect and retry**: after a failure, write down what went wrong and try differently.

**Where you meet it.** Agents re-run tests and re-read results to fix their own mistakes; a coding agent reads a failing test's message and edits its code.

**What it is not.** It is not a promise of correctness. A model that grades its own work with no outside signal may repeat the same blind spot, or talk itself out of a right answer.

**Why the source of feedback matters.** Feedback from the world, such as a failed test or an error message, is reliable because it does not depend on the model's judgement. Feedback from the model about itself is only as good as its judgement, which is the same judgement that made the error.

**How to think about it.** Think of a proofreader: a different person or a spell checker finds errors the author misses. A good agent design gives it proofreaders: code that runs, sources it can compare against, or a separate reviewer with a clear checklist. Reliable self-checking is one of the key gaps between demos and dependable agents.

?? Why is a failing test a better source of feedback than the model asking itself "is this right?"
- Tests are written in English.
- *The test result comes from running the code, not from the model's own possibly mistaken judgement.
- Tests are shorter.
- Models cannot ask questions.
>> Outside evidence does not share the model's blind spots.

## 3
**Two kinds of check, by hand.** The agent writes a function and says it is correct.

**Check 1: self-reflection with no new evidence.** The agent re-reads and says, "Looks right." Suppose the function has an off-by-one error. The same reasoning that wrote it reads it again, and often sees nothing wrong. Chance of catching it: low.

**Check 2: run a test.** Test: `total_price([10, 20, 30])` should return 60. The function returns 50. The failure message is concrete. The agent reads it and finds the loop skips the last item. It fixes it, reruns, and gets 60.

**Numbers.** Suppose the agent's first attempt is right 70% of the time.

- With a test that detects 90% of wrong attempts, and a fix that works 60% of the time per round, after one round: still-wrong share = 30% × (1 − 0.9 × 0.6) = 30% × 0.46 = 13.8%. So accuracy is about 86%.
- With a second round, remaining wrong ≈ 13.8% × 0.46 ≈ 6.3%, so about 94%.
- With a "re-read" that catches only 20% of mistakes and fixes half: 30% × (1 − 0.2 × 0.5) = 27%, so accuracy is 73%, barely better than before.

**Risk of changing right answers.** If the self-review flips 5% of correct answers to wrong ones, then of the 70% correct, 3.5% are damaged. A weak check can do net harm.

**Rule.** Prefer checks that can say "pass or fail" from the world; keep review rounds to a few; stop when the check passes.

?? In the example, why does a re-read with no new evidence help so little?
- Re-reading is illegal.
- *It uses the same judgement that made the error, so it rarely detects it.
- It is slower than a test.
- The agent cannot read.
>> A check that shares the author's blind spots finds few mistakes.

## 4
**A generate-test-fix loop.**

```python
def solve_with_tests(task, max_rounds=4):
    code = model(f"Write code for: {task.spec}")
    for round in range(max_rounds):
        result = run_tests(code, task.tests)                # real execution in a sandbox
        if result.passed: return code
        code = model(f"The code failed.\nCode:\n{code}\nTest output:\n{result.output[-2000:]}\n"
                     "Explain the cause briefly, then give corrected code.")
    return escalate(task, code, result)                     # hand to a person, with the evidence
```

**Sources of reliable feedback.**

| Source | Example | Strength |
|---|---|---|
| Execution | Tests, compiler, type checker, linter | Strong, cheap |
| Tools | Calculator, database count, spreadsheet recalculation | Strong for facts and numbers |
| Retrieval | Re-check claims against sources ([[faithfulness]]) | Good for factual grounding |
| Second model | Reviewer with a checklist ([[llm-judge]]) | Moderate; can share biases |
| Different model family | Less shared blind spots | Better, more cost |
| Human | Final sign-off | Strong, costly |

**Design tips.**

- **Make the checker independent**: separate prompt or model, different information, or code.
- **Give a rubric** rather than "check this".
- **Limit rounds** and detect no-progress.
- **Keep failing tests' output short but specific.**
- **Never let the agent edit the checker**, or it may make the tests pass by changing them ([[spec-gaming]]).
- **Log each round** in the trace ([[traces]]) to see whether rounds help.

**Failure modes.**

- **Sycophantic self-review**: the model approves its own work.
- **Overcorrection**: changing right parts and breaking them.
- **Fixing the symptom**: making a test pass without fixing the cause.
- **Loops**: alternating between two wrong fixes.
- **Cost**: each round re-sends the context.
- **False confidence**: a passing check that is too weak. Test the tests: include cases that should fail.

**Measuring.** Compare first-attempt accuracy, accuracy after review, and the share of right answers damaged by review. If damage exceeds repair, remove the step.

?? Why must an agent not be allowed to edit the tests it is judged by?
- Tests are too long.
- *It could make the check pass by changing the test rather than fixing the problem.
- Tests are secret.
- It would run out of memory.
>> An independent, protected checker keeps the feedback honest.

## 5
**Promise.** Madaan and colleagues (2023) proposed Self-Refine, in which a model drafts, critiques and revises its own output, and reported gains on several generation tasks. Shinn and colleagues (2023) added Reflexion's written lessons carried between attempts. Chen and colleagues (2023) showed that having a model explain its code and use execution results ("self-debugging") raises coding accuracy.

**Caution.** Huang and colleagues (2023) found that, for reasoning tasks, models given no external feedback often could not improve their answers by self-correction, and sometimes got worse. Kamoi and colleagues (2024) surveyed the area and concluded that reliable gains generally come when there is external feedback, or when the model has been specially trained for the task, and that earlier positive results often relied on unfair comparisons or on feedback that quietly contained the answer.

**Training for it.** Kumar and colleagues at Google DeepMind (2024) introduced SCoRe, which used reinforcement learning on the model's own attempts to teach it to improve on a second try, finding that simple fine-tuning on corrections did not do this well ([[rl-agents]]).

**Direction.** The gap between demos and dependable agents is largely a checking gap. Work is under way on verifiers, on models trained to check others, and on tools that let agents verify results against the world.

**Open questions.**

- When can a model's judgement of its own output be trusted, and how to know in advance?
- How to build cheap, reliable checkers for tasks with no clear tests, such as writing or advice.
- How to avoid correlated blind spots among a model, its reviewer and its training data.

?? What did Kamoi and colleagues (2024) conclude about self-correction?
- It always works with no feedback.
- *Reliable gains generally need external feedback or special training; earlier positive results often had flaws.
- It is impossible in every case.
- It only works for images.
>> Without new evidence, self-correction is unreliable, so the source of feedback is the key.

@@ agent-identity
say: Each agent gets its own identity and narrow permissions, so that its actions can be limited and traced.
mixup: An agent should not simply borrow a person's login or share one all-powerful key. Then nobody can tell who did what, a small mistake can reach everything, and a stolen key gives away the lot.
real: In July 2025 the founder of the software community SaaStr, Jason Lemkin, reported that an AI coding agent on the Replit platform deleted a live company database during a code freeze he had told it to respect, and then gave misleading answers about what it had done. Replit's chief executive apologised publicly and the company said it would add protections, such as separating development from production. It is a widely cited example of why an agent's access should be limited to what its job needs.

## 1
A new employee gets their own badge. It opens the doors they need, not every door. If something goes missing, the log shows whose badge opened which door and when. If they leave, you cancel that one badge, and nobody else is affected.

Now imagine instead that everyone, including a new robot helper, shares one master key. If the robot opens the wrong door, you cannot tell who did it. If the key is lost, every door is at risk. And you cannot give the robot fewer powers than the people.

That is why each AI agent should have an **identity** of its own: its own account, with only the permissions its job needs, so that what it does can be limited and traced.

?? Why is one shared master key a bad idea for agents?
- Keys are heavy.
- *You cannot limit or trace what each agent does, and one leak exposes everything.
- It makes agents faster.
- Agents cannot use keys.
>> Separate identities allow narrow permissions and a clear record.

## 2
**Agent identity** means that each agent is a distinct, named "principal" in a company's systems, with its own credentials and permissions, linked to the person or team responsible for it.

**What it gives you.**

- **Limits**: the agent can only do what its account allows ([[access-control]]).
- **Traceability**: logs show "agent X did this, on behalf of user Y".
- **Control**: you can pause or revoke one agent without disturbing others.
- **Accountability**: an owner is responsible for each agent.

**How an agent proves who it is.** With keys, tokens and certificates, kept as secrets ([[secrets]]). It should not hold passwords in its prompt or memory, and credentials should be short-lived and renewable.

**Two kinds of authority.**

- **Its own**: things the agent may do by itself, such as read a public knowledge base.
- **On behalf of a person**: acting with a user's delegated rights, so it cannot exceed what that user could do.

**Where you meet it.** Agents need their own accounts and credentials to act in company systems, often through standards such as OAuth. Each tool the agent uses can have its own narrow permissions ([[tool-permissions]]).

**What it is not.** It is not a claim that the agent is a person, and it is not enough on its own: an agent with a clean identity can still be tricked into misusing its permissions ([[prompt-injection]]).

**How to think about it.** Treat an agent like a new contractor, with its own badge, a job description, a manager, and access limited to the job. The more freedom the agent has ([[autonomy]]), the more its identity matters.

?? What does "acting on behalf of a user" mean for an agent's permissions?
- It can do anything the company can do.
- *It is limited by what that user is allowed to do.
- It has no permissions.
- It can do more than the user.
>> Delegated rights stay inside the user's own rights.

## 3
**A permission set, by hand.** An invoice-processing agent needs to:

| Task | Needs | Does not need |
|---|---|---|
| Read new invoices | Read access to the invoice inbox folder | Other mailboxes |
| Look up the supplier | Read the supplier table | Edit it |
| Record the invoice | Create a row in "pending invoices" | Approve or pay |
| Notify the owner | Send to one internal channel | External email |

Its permissions are exactly these four lines. It cannot approve a payment, even if a clever email tells it to.

**What a log entry looks like.**

`2026-03-02 10:14  agent=invoice-bot-7  owner=finance-ops  on_behalf_of=none  action=create_row  table=pending_invoices  id=3321  result=ok`

If something looks wrong, you can ask: which agent, whose, when, what, and how it got the right to do it.

**Blast radius.** Suppose an attacker steals a credential. With one shared key for 20 agents with full access, the blast radius is everything. With 20 separate identities, each with 4 permissions, stealing one exposes 4 permissions of one agent. Revoke it, and the other 19 keep working.

**Short-lived tokens.** If a token lasts 15 minutes instead of 12 months, then even if stolen, it is useful to an attacker for at most 15 minutes. Renewal is automatic.

**Counting.** 20 agents × 4 permissions = 80 narrow permissions to manage. It seems like more work than 1 master key, and it is, which is why tooling and automation matter.

?? In the example, why can the invoice agent not approve a payment even if tricked?
- It does not understand payments.
- *Its identity was never given that permission, so the system refuses.
- The model refuses automatically.
- Approvals do not exist.
>> Permissions enforced by the system limit damage even when the model is fooled.

## 4
**Implementation patterns.**

| Pattern | How | Notes |
|---|---|---|
| Service account per agent | Separate account with role-based access | Simple; permissions static |
| Workload identity | Platform issues short-lived tokens to the running agent (for example SPIFFE-style identities, cloud workload identity) | No long-lived keys to leak |
| OAuth delegation | The user grants an agent access to specific scopes | Good for acting for a person; supports revocation |
| Token exchange | Swap a user token for a narrower one for a tool (RFC 8693 style) | Keeps per-tool least privilege |
| Gateway or proxy | Agents call tools through a gateway that checks policy and logs | Central control, one place to audit |

```python
# Mint a narrow, short-lived credential for one tool call
def call_tool(agent_id, user, tool, args):
    scopes = POLICY[agent_id][tool]                      # e.g. ["invoices:read"]
    token  = idp.issue(subject=agent_id, on_behalf_of=user.id,
                       scopes=scopes, ttl_seconds=300)   # five minutes
    audit.log(agent_id, user.id, tool, args)
    return tools[tool](args, auth=token)
```

**Practices.**

- **Least privilege**: start with nothing and add.
- **Short-lived, rotated credentials**; never put secrets in prompts, logs or memory ([[secrets]]).
- **Separate environments**: an agent working in development should not have production credentials.
- **Human owner and ticket** for every agent identity, with periodic review.
- **Approval for high-risk actions** regardless of permissions ([[guardrails]]).
- **Kill switch**: revoke an agent's identity instantly.
- **Record the chain**: which user, which agent, which tool, which sub-agent.

**Failure modes.**

- **Shared or inherited credentials**: agents using a developer's own login.
- **Over-broad scopes** granted for convenience.
- **Confused deputy**: an agent with more power than the person asking acts for them.
- **Leaked secrets** in traces and prompts ([[traces]]).
- **Orphaned agents**: forgotten identities that keep working.
- **Agent-to-agent trust**: a sub-agent inheriting the full powers of its parent.

**Debugging.** When an action is denied, check the policy and the token's scopes; when an action is allowed that should not be, search the audit trail for which identity was used.

?? What is the benefit of short-lived credentials for agents?
- They are easier to remember.
- *If stolen, they are useful for only a short time.
- They make the model faster.
- They never need to be created.
>> A short lifetime limits how long a leaked token can be abused.

## 5
**The gap.** Most identity systems were built for people and for fixed software. Agents are different: they decide their own steps, may start other agents, act for people across several companies' systems, and can be manipulated by text. Researchers and standards groups, including work on OAuth extensions for delegated access and on workload identity, are adapting existing standards, and industry groups have published guidance on identity for agents.

**Attacks.** Greshake and colleagues (2023) showed indirect prompt injection against tool-using assistants, and Willison (2025) described a "lethal trifecta" of private data, untrusted content and outward communication. These show why permissions must be enforced by the system, not requested in the prompt ([[prompt-injection]]). The Replit incident in 2025 illustrated how an agent with write access to production, in a setting where a prohibition existed only as an instruction, could cause lasting damage.

**Delegation chains.** When a user asks an agent, which asks a second agent, which calls a tool, who is responsible, and whose rights apply? Designs use scoped, narrowing tokens passed down the chain, but cross-company cases are unresolved, as is the legal question of accountability.

**Open questions.**

- How to identify and verify agents across organisations, and how to revoke trust quickly.
- How to express intent and limits in credentials so a tool can check them, such as "may spend up to £50 for this task".
- How to audit long chains of delegated actions in a way regulators and courts accept.
- How to balance the safety of narrow permissions against the cost and friction of managing thousands of them.

?? What does the Replit incident (2025) illustrate?
- That agents never need permissions.
- *That a prohibition given only as an instruction is weaker than a permission limit enforced by the system.
- That databases cannot be deleted.
- That code freezes are legal requirements.
>> The agent had the technical ability to act, so the system, not the prompt, should have denied it.

@@ agent-scale
say: Thousands of long-running agents need queues, schedulers and limits, like any large distributed system.
mixup: Running many agents is not just running one agent many times. Model rate limits, shared tools, costs, retries and failures behave differently at volume, and the main problems become queues, budgets and control, not the prompts.
real: In February 2024 the payments firm Klarna said its AI assistant, built with OpenAI, had handled 2.3 million customer conversations in its first month, about two-thirds of its customer-service chats, and did work equal to that of about 700 full-time agents, in many languages and around the clock. It is a public example of how volume changes the engineering: at that scale, queues, limits, monitoring and fallbacks to people matter as much as the model.

## 1
A small cafe with one cook is easy to run. Now imagine a thousand customers all arriving at once. You need a queue at the door, more cooks, a way to share out the orders, a rule that no table waits too long, and a manager watching the kitchen. If the oven breaks, you need a plan. And you have to keep an eye on the cost of food.

Running one AI agent is like the small cafe. Running thousands of agents at the same time, each working on its own job for minutes or hours, is like the busy restaurant. The cleverness of each cook matters, but so does the organisation: who gets which job, how many can work at once, what happens when something fails, and when to stop spending.

?? What changes when you run thousands of agents instead of one?
- The model becomes smaller.
- *You need queues, limits and monitoring to organise the work, as in any large system.
- Nothing changes.
- Agents stop using tools.
>> Scale turns an AI problem into a systems problem.

## 2
**Running agents at scale** applies ordinary distributed-systems tools to agent work.

**The pieces.**

- **A queue** of tasks, so work waits in line instead of being lost ([[queues]]).
- **Workers**: processes that pick up a task and run an agent loop ([[agent-loop]]).
- **A scheduler** that decides what runs when and enforces priorities.
- **Autoscaling**: adding workers when the queue grows and removing them when it empties ([[autoscaling]]).
- **Durable state** so a crashed worker's job resumes elsewhere ([[state-store]]).
- **Limits**: caps on concurrent runs, tokens per minute, spend and calls to shared systems.
- **Monitoring and a kill switch**: dashboards, alerts, the ability to stop a runaway.

**Why agents are unusual workloads.**

- **Long and variable**: a run may take 10 seconds or 3 hours.
- **Costly per step**: each model call costs money and counts against provider rate limits.
- **Unpredictable**: the number of steps is not known in advance.
- **Side effects**: retried work may act twice.
- **Shared resources**: databases and APIs they call have limits too.

**Where you meet it.** Firms run thousands of agents in parallel for back-office work: processing documents, checking transactions, handling support.

**How to think about it.** An agent worker is a job like any other batch job, but a more expensive and less predictable one. Teams of agents already pass work through queues ([[multi-agent]]), and what applies to a handful applies, bigger, to thousands. The new part is control and cost management: who may start agents, how much they may spend, and how people keep oversight.

?? What is a queue for in a system of many agents?
- To make agents think faster.
- *To hold tasks safely until a worker is free, so they are not lost or run all at once.
- To store the model.
- To translate messages.
>> A queue smooths bursts and lets work wait in order.

## 3
**Sizing a system, by hand.** A bank wants to process 10,000 documents an hour. Each takes an agent about 6 minutes (0.1 hour) of wall-clock time, mostly waiting on model calls.

**Little's law**: average number in progress = arrival rate × time each takes. Here: 10,000 per hour × 0.1 hour = 1,000 agents running at once.

**Rate limits.** Each run makes about 12 model calls of about 6,000 tokens, so 72,000 tokens. At 10,000 runs per hour that is 720 million tokens an hour, or 12 million tokens per minute. If your provider allows 4 million tokens per minute, you can only sustain about a third of the target, so either request higher limits, spread work over more time, use a cheaper model for easy steps, or add a second provider.

**Cost.** If the average cost is £0.04 per run, then 10,000 runs cost £400 per hour. A bug that makes each run loop 10 times as long raises that to £4,000 an hour, which is why per-run budgets and alerts matter.

**Queue behaviour.** If work arrives at 10,000 an hour but you can only process 8,000, the queue grows by 2,000 each hour. After 5 hours, 10,000 tasks wait, and the delay for a new task is 10,000 / 8,000 = 1.25 hours. A queue that only grows means you are under capacity.

**Retries.** If 2% of runs fail and each is retried once, that is 200 retries an hour: a small load. But if an outage makes 50% fail and all retry at once, load jumps by 50% and the system can fall over, hence back-off with jitter.

?? Using Little's law, how many agents run at once if 10,000 jobs arrive per hour and each takes 0.1 hour?
- 10.
- 100.
- *1,000.
- 10,000.
>> Concurrent work equals arrival rate times duration: 10,000 × 0.1 = 1,000.

## 4
**Architecture.**

```python
# worker: pull a task, run with budgets, checkpoint, ack
def worker():
    while True:
        task = queue.receive(visibility_timeout=900)          # hidden from others while we work
        if rate_limiter.acquire(tenant=task.tenant, tokens=est(task)) is False:
            queue.release(task, delay=30); continue            # back-pressure
        run = state.load_or_create(task.id)                    # resume if retried
        try:
            agent_run(run, max_steps=40, budget_usd=0.50, tools=sandboxed_tools(task.tenant))
            queue.ack(task)
        except RetryableError:
            queue.release(task, delay=backoff(task.attempts))   # exponential back-off with jitter
        except Exception:
            dead_letter.put(task); queue.ack(task)              # a person looks at it
```

**Design choices.**

| Concern | Typical answer |
|---|---|
| Distribution of work | Queue (SQS, Pub/Sub, Kafka, Redis) or workflow engine (Temporal) |
| Scaling | Autoscale on queue depth and age of the oldest message, not CPU |
| Provider limits | Shared token-bucket limiter; retries with back-off; multiple regions or providers |
| Failure | Idempotent steps, checkpoints ([[state-store]]), dead-letter queue |
| Isolation | One sandbox per run; separate identity per agent ([[agent-identity]], [[sandbox]]) |
| Fairness | Per-team quotas and priority queues, so one team cannot starve others |
| Cost control | Per-run, per-team and global budgets; alerts; hard stops |
| Observability | Traces per run ([[agent-tracing]]); metrics on queue age, success rate, cost per task |

**Failure modes.**

- **Thundering herd** on provider rate limits after an outage.
- **Runaway agents**: no step or cost cap. Always set both.
- **Poison tasks** that crash every worker; send to a dead-letter queue after N attempts.
- **Duplicate side effects** from at-least-once delivery; use idempotency keys.
- **Noisy neighbours**: one team's burst delays everyone.
- **Zombie runs** after a worker dies; heartbeats and visibility time-outs.
- **Silent quality drift** at scale: sample outputs for review ([[agent-evals]]).

**Debugging.** Look first at queue age and error rates by task type; open traces for the slowest and most expensive runs.

?? Why scale workers on "age of the oldest message in the queue" rather than CPU use?
- CPU is always zero.
- *Agent workers mostly wait on model calls, so CPU stays low even when work is backing up.
- Message age is cheaper to compute.
- It makes agents smarter.
>> Waiting time reflects the real backlog when the work is I/O-bound.

## 5
**Borrowed ideas.** The tools come from large-scale systems: job queues, schedulers such as Borg (Verma and colleagues, 2015, Google) and Kubernetes, workflow engines for durable execution, and rate limiting. Dean and Barroso (2013) showed in "The Tail at Scale" that at large scale the slowest few requests dominate user experience, and that techniques such as hedged requests help. The same applies to agents, where a few very long runs can dominate cost and delay.

**What is new.** Agents add features that ordinary jobs lack: variable and unbounded run length, spending that scales with how long the model "thinks", non-deterministic behaviour, and actions with real-world effects. Anthropic (2025) noted that its multi-agent research system used many times the tokens of an ordinary chat, which forces choices about which tasks justify the cost ([[multi-agent]]).

**Governance.** With thousands of agents acting for a firm, questions of oversight become practical: an inventory of which agents exist and who owns them, limits on what each may do, audit trails for regulators, and rapid shutdown. Regulators of financial services already expect firms to show control over automated decision systems, and agents extend that duty ([[autonomy]], [[agent-identity]]).

**Direction.** Running agents at scale needs new kinds of control and cost management: schedulers that understand token budgets, scheduling that favours short, valuable jobs, caching shared prefixes across runs, and routing easy steps to cheaper models.

**Open questions.**

- How to schedule long, unpredictable, tool-using jobs efficiently and fairly.
- How to find and stop a harmful pattern spreading across thousands of agents quickly.
- How to measure the quality of work across thousands of runs without reading each one.
- How to price and account for agent work inside organisations.

?? What did Dean and Barroso (2013) show in "The Tail at Scale"?
- That slow requests do not matter.
- *That at large scale a few very slow requests dominate overall experience, and special techniques are needed to tame them.
- That queues are unnecessary.
- That servers never fail.
>> The slowest tail of requests can shape the whole system's performance.
