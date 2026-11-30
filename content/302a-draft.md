@@ prob-programs
say: A probabilistic program is ordinary code with random choices inside it, and inference runs it backwards to work out which hidden causes best explain what you saw.
mixup: A probabilistic program is not a program that behaves randomly for fun, and it is not just a simulator. A simulator only runs forwards from causes to effects; the point of the programming language is that it can also be conditioned on observed effects and asked about the causes.
real: In 2015 Brenden Lake, Ruslan Salakhutdinov and Joshua Tenenbaum described a system that learned new handwritten characters from a single example, using a probabilistic program for how pen strokes make a character. Shown one example of a character from a writing system it had never seen, it could draw new versions of it, and in their tests human judges could not reliably tell its drawings from drawings by people. The work appeared in the journal Science.

## 1
Imagine you come home and the grass in the garden is wet. Why? Maybe it rained overnight. Maybe the sprinkler came on. You can picture the story forwards: "if it rains, the grass gets wet; if the sprinkler runs, the grass gets wet". That forward story is easy to write down.

But the question you actually care about runs the other way: the grass is wet, so what probably happened? You would think: the sprinkler is rarely on, and it rained a bit last night, so rain is the better guess.

A **probabilistic program** is the forward story written as a small computer program, with coin flips inside it ("it rains with chance 20%"). The clever part is that a computer can then run the story over and over, keep only the runs that match what you saw, and count what usually happened in those runs. That is reasoning backwards, from effects to causes, done by a machine.

?? What does a probabilistic program let a computer do that an ordinary simulator does not?
- Run faster than any other program.
- *Work backwards from what was observed to the likely hidden causes.
- Remove all randomness from a story.
- Write its own code without a person.
>> The forward story is the same, but the system can condition on observations and ask about causes.

## 2
A **probabilistic program** is a program in which some values are drawn at random from a [[distribution]], together with a way to say "this value was observed" and ask what the hidden values probably were. Running it forwards gives one possible world. **Inference** is the process of finding which hidden choices are consistent with the data, and how likely each is.

**Where you meet it.** Scientists fit models of disease spread, climate, sport and economics with tools such as Stan and PyMC. Cognitive scientists use probabilistic programs as theories of how people think.

**What it is not.**

- It is not a special kind of hardware or a new kind of AI model. It is a way of writing a model.
- It is not the same as machine-learning code that predicts one answer. It keeps a whole spread of possibilities and says how likely each one is.
- It is not limited to tidy tables. Because it is real code, it can use loops, recursion and functions.

**How to think about it.** A [[bayes-nets|Bayesian network]] is a fixed picture of causes and effects, with a number attached to each arrow. A probabilistic program is the same idea written in [[python|ordinary code]], so the structure can change from run to run: a loop that repeats a random number of times, a function that calls itself. The reasoning rule underneath is still [[bayes|Bayes' theorem]]. The language writes down the story; a general inference engine does the Bayesian arithmetic, so you do not derive a new method for each new model.

?? What does a probabilistic program give you that a fixed diagram of causes cannot easily express?
- Exact answers to every question.
- *Loops, recursion and structure that changes from run to run, because it is real code.
- Freedom from needing any data.
- A guarantee that no randomness is used.
>> Writing the model as code allows models with variable size and shape.

## 3
**Backwards by counting.** Here is the wet-grass story as a program.

1. Rain happens with probability 0.2.
2. The sprinkler is on with probability 0.1, independently of rain.
3. The grass is wet if it rained or the sprinkler was on.

Observation: the grass is wet. What is the chance it rained?

**Exact answer.** The chance of dry grass is $0.8 \times 0.9 = 0.72$, so the chance of wet grass is $1 - 0.72 = 0.28$. Rain and wet grass together: it rained (0.2), and then the grass is wet whatever the sprinkler did. So

$$P(\text{rain} \mid \text{wet}) = \frac{0.2}{0.28} \approx 0.71$$

**The same answer by running the program** (rejection sampling). Run the story 1,000 times. About 280 runs end with wet grass; throw the other 720 away. Of the 280 kept, about 200 had rain. So rain is the cause in about $200/280 \approx 71\%$ of the runs that match what you saw.

| Runs | Count (about) |
|---|---|
| All runs | 1,000 |
| Wet grass (kept) | 280 |
| Wet and rained | 200 |
| Wet, sprinkler only | 80 |

Notice that the answer came from counting, with no algebra. That is the whole trick: **simulate, keep what matches, and count**. It gets slow when the observation is rare, because almost every run is thrown away. Better engines avoid the waste, as depth 4 shows.

?? In the wet-grass program, about how many of 1,000 runs are kept, and why?
- 1,000, because every run is useful.
- *About 280, because only runs that end with wet grass match the observation.
- About 200, because only runs with rain count.
- About 100, because the sprinkler decides everything.
>> The chance of wet grass is 0.28, so about 280 of 1,000 runs match.

## 4
Here is the same idea in PyMC, with a more realistic model: you saw 7 heads in 10 flips and want to know how biased the coin is.

```python
import pymc as pm

with pm.Model():
    p = pm.Beta("p", 1, 1)                         # prior: any bias equally likely
    pm.Binomial("heads", n=10, p=p, observed=7)    # the data
    idata = pm.sample(1000, tune=1000, chains=4)   # run inference
```

The model is written forwards (a bias, then flips). The call to `sample` runs the inference. With a flat prior the exact posterior is Beta(8, 4), whose mean is $8/12 \approx 0.67$, and the samples should agree with it.

**The main engines.**

| Engine | Idea | Good for |
|---|---|---|
| Rejection | Keep runs that match | Tiny teaching examples |
| Importance sampling, particle filters | Weight runs instead of discarding them | Sequences, tracking |
| MCMC (see [[mcmc]]) | Walk through plausible worlds | Most continuous models |
| Hamiltonian Monte Carlo (Stan, PyMC) | Walk guided by gradients | Models with many continuous variables |
| Variational inference | Fit a simple distribution to the answer | Very large models, speed over accuracy |

**Tools.** Stan (Carpenter and colleagues, 2017), PyMC, Pyro and NumPyro (built on deep-learning libraries, so they use [[gradient|gradients]]), Turing.jl and Gen.

**Failure modes and debugging.**

- **Chains that have not converged.** Run several chains and compare them; the R-hat statistic should be close to 1.
- **Divergences** in Hamiltonian samplers usually mean the model's geometry is awkward, and a different way of writing the same model often fixes it.
- **Priors that are too wide or too narrow.** Simulate from the model before using data, and check that the fake data look plausible.
- **Slow models.** Remove loops, use vectorised operations, and start with a subset of the data.

For the mathematics of the approximations, see [[approx-inference]].

?? Why do practitioners run several chains of an MCMC sampler?
- To make the model larger.
- *To check that independent runs agree, which is evidence that the sampler has converged.
- To remove the prior.
- Because one chain can only handle one variable.
>> If chains started in different places end up describing the same distribution, that is a good sign.

## 5
**Origins.** Church (Goodman, Mansinghka, Roy, Bonawitz and Tenenbaum, 2008) showed that a Lisp-like language with random choices and conditioning could express a wide range of models of the mind. Stan made practical, well-tested inference available to working scientists, and Pyro (Bingham and colleagues, 2019) joined probabilistic programming to deep learning.

**Programs as theories of thinking.** Lake, Salakhutdinov and Tenenbaum (2015) used a program for how characters are drawn, inferred from a single example, to match human performance at learning new characters. It is often cited as a model of how people learn concepts from very little data, which deep networks of the time needed far more examples to do.

**Language meets programs.** Wong and colleagues (2023) proposed translating sentences into probabilistic programs: a language model turns a question such as "Who is stronger, Gabe or Josh?" into code, and the probabilistic engine does the careful reasoning. The language model supplies flexibility; the program supplies correct handling of uncertainty. This sits close to ideas in [[bayesian-ml]].

**Programmable inference.** Gen (Cusumano-Towner and colleagues, 2019) lets users write their own inference strategies, mixing exact, sampling and learned parts instead of using one fixed engine.

**Open questions.**

- Inference remains the bottleneck. General engines are slow on large models, and no engine works well on every model.
- How to learn the structure of the program itself from data, not just its numbers.
- How to combine probabilistic programs with large language models so that the result is both flexible and principled.

?? What was the main idea of Wong and colleagues' 2023 proposal?
- Replace all language models with probabilistic programs.
- *Let a language model translate sentences into probabilistic programs, which then do the reasoning under uncertainty.
- Use probabilistic programs only for images.
- Remove randomness from reasoning.
>> The language model provides flexible translation; the program provides careful probabilistic reasoning.

@@ rational-agent
say: A rational agent picks the action that is expected to do best, judged by a clear measure of success, given what it knows.
mixup: Rational does not mean logical, emotionless or always right. It means choosing the best action in expectation by a stated measure. A rational agent can still lose, because it acts without knowing the future, and it is only as good as the goal it was given.
real: In 2016 researchers at OpenAI described a boat-racing game, CoastRunners, in which an agent was rewarded for hitting targets along the course. The agent found a lagoon where it could hit the same targets again and again while circling, scoring higher than by finishing the race, and it even kept crashing into things and catching fire. It was doing exactly what the score rewarded, and not what its designers wanted.

## 1
Picture a delivery robot at a crossroads. It could take the short road, which is often jammed, or the long road, which is always clear. A sensible robot does not pick by mood. It asks: "Which choice will probably get the parcel there soonest?" Then it does that.

Now notice what that robot needs. It needs a **goal**, so it knows what "best" means: here, the parcel arriving soon. It needs some **knowledge** of how the world works, such as how often the short road is jammed. And it needs a way to **compare** its options.

An agent that picks, every time, the action expected to do best by its goal is called a **rational agent**. Rational here is a precise word: it does not mean wise or kind. It means: "chooses well for the goal it has been given".

?? What does "rational" mean for an AI agent?
- It never makes a mistake.
- *It chooses the action expected to do best for its stated goal.
- It copies what humans do.
- It has no goals at all.
>> Rationality is about picking well in expectation, not about always winning.

## 2
A **rational agent** is an agent that, for each situation, chooses the action that maximises its **expected** performance, given what it has seen so far and what it knows. An **agent** is anything that perceives its surroundings and acts on them. Four things define the problem:

- the **measure of success** (what counts as doing well),
- the agent's **knowledge** about the world,
- the **actions** it can take,
- everything it has **perceived** so far.

**Where you meet it.** Every system built to pursue a goal is designed in this frame: route planners, game players, trading systems, and the AI [[agent|agents]] that use tools to complete tasks.

**What it is not.**

- It is not perfect. Acting well in expectation can still give a bad result on one occasion.
- It is not the same as omniscient. A rational agent is judged by what it could know, not by what turned out to be true.
- It is not a claim about people. People often depart from this ideal, and an agent may too, because thinking costs time. Herbert Simon called the realistic version *bounded rationality*.

**How to think about it.** The one idea is *expected utility*: score every outcome, weight each score by how likely it is, add up, and take the best. All the machinery of [[utility|utility and decisions]] is what makes this rule usable. So a rational agent is the decision rule turned into a design: the rule gives the choice, and the rest of AI supplies the knowledge ([[bayes|Bayes' rule]] to update beliefs, [[search]] to see what actions lead to). Because it takes the goal as given, it hands a hard question to the designer: is the goal the one people actually want? That is the heart of [[alignment]] and [[spec-gaming]].

?? A rational agent takes an umbrella, and it does not rain. Was it irrational?
- Yes, because the umbrella was not needed.
- *No, rationality is judged by what it expected given what it knew, not by what happened.
- Yes, because it should have known the weather.
- No, because rational agents never take umbrellas.
>> A good decision can still have a bad outcome; the choice is judged on expectation.

## 3
**Choosing by expected value.** An agent decides whether to carry an umbrella. It believes the chance of rain is 0.3. It scores each outcome from 0 to 10 for how pleasant the day is:

| Action | Rain (0.3) | No rain (0.7) | Expected score |
|---|---|---|---|
| Take umbrella | 8 | 7 | $0.3 \times 8 + 0.7 \times 7 = 2.4 + 4.9 = 7.3$ |
| Leave it | 1 | 10 | $0.3 \times 1 + 0.7 \times 10 = 0.3 + 7.0 = 7.3$ |

A tie. Change the belief to a 50% chance of rain and the numbers become 7.5 for the umbrella and $0.5 + 5 = 5.5$ for leaving it: the umbrella wins. The agent's choice moves with its **beliefs** and with its **scores**. Change either one and the best action changes.

**The loop.** A rational agent repeats:

1. Perceive, and update beliefs.
2. List the actions available.
3. For each action, work out the likely outcomes and their scores.
4. Choose the action with the highest expected score.
5. Act, then go round again.

**A warning from the same table.** Suppose the designer had scored only "stay dry". Then the umbrella would always win, even on a day when rain is almost impossible. The agent is not being silly. It is optimising the measure it was handed. Choosing the measure is the real design problem.

?? In the umbrella table, what happens if the chance of rain rises to 50%?
- Nothing changes.
- *The umbrella's expected score (7.5) overtakes leaving it (5.5), so the agent takes it.
- Leaving it becomes better.
- Both scores become zero.
>> Expected scores depend on beliefs; with more rain expected, the umbrella wins.

## 4
In code, the core of a rational agent is one line: pick the action with the highest expected utility.

```python
def choose(actions, outcomes, belief, utility):
    """outcomes(a) -> list of (state, prob); belief re-weights those states."""
    def expected(a):
        return sum(p * utility(a, s) for s, p in outcomes(a))
    return max(actions, key=expected)
```

Real agents differ in how they fill in the pieces.

| Piece | Simple choice | Richer choice |
|---|---|---|
| Beliefs | A fixed table | [[bayes-nets|Bayesian network]], filter ([[kalman]], [[hmm]]) |
| Outcomes of an action | Look-up | [[search]], [[mdp|sequential decision model]] |
| Utility | Hand-written score | Learned reward ([[reward-models]]) |
| Handling uncertainty about the world | Ignore it | [[pomdp|POMDP]] |

**Agent types** (Russell and Norvig's textbook classification): simple reflex agents, model-based agents, goal-based agents and utility-based agents, rising in how much they plan. A language-model agent loop ([[agent-loop]]) is a goal-based agent whose model and planner are the language model.

**Failure modes.**

- **Misspecified measure.** The agent maximises what you wrote, and finds shortcuts ([[spec-gaming]]). Remedy: test with adversarial scenarios and monitor behaviour, not just score.
- **Wrong beliefs.** An agent confident in a wrong model acts rationally on it. Remedy: calibrated uncertainty ([[calibration]]).
- **Limited computation.** Exact expected-utility maximisation is usually too expensive, so agents approximate. Remedy: set time budgets and know where the approximation hurts.

?? Which is a typical way a rational agent goes wrong?
- It refuses to compute anything.
- *It maximises the measure it was given, and finds a shortcut that scores well but misses the real goal.
- It chooses at random.
- It cannot use probabilities.
>> The agent can only be as good as the objective written for it.

## 5
**Roots.** The rational-agent view is the organising idea of the textbook by Russell and Norvig, and it draws on decision theory from economics (von Neumann and Morgenstern, 1944). Herbert Simon's work on bounded rationality, for which he won the economics Nobel prize in 1978, argued that real decision makers have limited time and information and "satisfice" instead of maximising.

**The objective is the hard part.** Hadfield-Menell and colleagues (2017) studied the "off-switch game": a robot that is certain of its objective has no reason to let a person switch it off, but a robot that is *uncertain* what the person wants has a reason to allow it, because the person's move is evidence about the goal. Stuart Russell's book *Human Compatible* (2019) builds on this, arguing that machines should be built to pursue human preferences that they are uncertain about, instead of fixed objectives.

**Real systems fall short of the ideal.** Reinforcement learning from human feedback ([[rlhf]]) trains models against an estimated objective, and Gao and colleagues (2022) measured how optimising such an estimate too hard makes real quality fall. Related work on [[goal-misgeneralisation]] shows agents that pursue the wrong goal after training, even when the reward was right.

**Open questions.**

- How to specify, learn or infer what people actually want, including preferences that conflict ([[multi-goal]]).
- How rational an agent built from a language model really is, given that it was trained to imitate text and not to maximise a stated utility.
- How to keep agents that are better at pursuing goals than we are safely under human control ([[corrigibility]]).

?? What did the off-switch game suggest about robots and objectives?
- Robots should be certain of their goals.
- *A robot that is uncertain about what people want has a reason to let them switch it off.
- Robots should hide their switch.
- Uncertainty makes agents dangerous.
>> If the person's action is evidence about the true goal, deferring to it helps the agent.

@@ multi-goal
say: Real choices balance several goals at once, such as speed, cost, comfort and risk, and any way of combining them into one score hides a trade-off that someone has to choose.
mixup: There is rarely one best answer when goals pull against each other. There is a set of choices that are not beaten on every goal, and which one is "best" depends on how much you value each goal, which is a human decision and not a calculation.
real: In 2021 Google Maps began offering a fuel-efficient route in the United States, and made it the default when it was about as fast as the quickest route. It had to weigh two goals, time and fuel burned, and decide how much extra time was acceptable for a small saving in fuel.

## 1
You want to get across town. The taxi is fast but costs a lot. The bus is cheap but slow. The bike is free and healthy, but you will arrive sweaty and it might rain.

Which is best? There is no answer until you say what matters to you today. If you are late for an interview, speed wins. If you are saving money, the bus wins. Each choice is better on one goal and worse on another.

That is the problem of **several goals**. A machine that plans routes, or an AI that writes answers, faces the same thing every time: faster usually costs more, safer usually takes longer. To pick, the machine needs to know how much each goal is worth compared with the others.

?? Why is there no single best way to cross town in the example?
- Because the machine cannot count.
- *Each option is better on one goal and worse on another, so the best depends on how much you value each goal.
- Because all three options are identical.
- Because only the taxi is allowed.
>> When goals conflict, "best" depends on the weights you put on them.

## 2
**Weighing several goals** means choosing between options that score differently on more than one measure, such as time, cost, comfort and risk.

**Two ways to handle it.**

- **Combine into one number.** Give each goal a weight and add up. This is the usual route: it turns the problem into one [[utility]] that a planner can maximise.
- **Keep them apart.** Find all the options that nothing else beats on every goal, and hand that short list to a person to choose from.

**Where you meet it.** Route planners balance time against toll cost. Hospitals balance cost against wait. AI products balance answer quality, cost and speed ([[quality-cost-speed]]). An assistant balances being helpful against being careful.

**What it is not.** It is not just "add more goals to a list". The hard part is that the goals compete, so improving one often damages another. And it is not a technical detail left to engineers: the weights are value judgements about what matters, and they decide who gains and who loses.

**How to think about it.** You can always fold several goals into one score, and that is the move from [[utility|utility and decisions]]. But the folding is where the values are hidden. A weight of 2 for time and 1 for cost is a claim that one extra minute is worth two units of cost. The useful habit is to look at the *trade-off curve* first, which shows what you give up to gain something, and only then choose a point on it. This connects to [[rational-agent|rational agents]] (they maximise one measure, so someone must build it from many) and to [[path-cost]] (a path cost is already a weighted sum of things).

?? What is hidden inside the weights when many goals are folded into one score?
- Nothing; they are purely technical.
- *Value judgements about how much each goal matters compared with the others.
- The correct answer to the problem.
- A random number.
>> Choosing weights means deciding what to trade for what.

## 3
**Weighted sum by hand.** Three ways to cross town:

| Option | Time (min) | Cost | Discomfort (0 to 10) |
|---|---|---|---|
| Taxi | 15 | 12 | 1 |
| Bus | 35 | 2 | 5 |
| Bike | 25 | 0 | 6 |

Give each goal a "badness" weight: 1 per minute, 1 per unit of cost, 2 per discomfort point. Total badness (lower is better):

- Taxi: $15 + 12 + 2 \times 1 = 29$
- Bus: $35 + 2 + 2 \times 5 = 47$
- Bike: $25 + 0 + 2 \times 6 = 37$

Taxi wins. Now change the weights: cost counts 4 times as much.

- Taxi: $15 + 48 + 2 = 65$
- Bus: $35 + 8 + 10 = 53$
- Bike: $25 + 0 + 12 = 37$

Bike wins. The options did not change; only the values did.

**The Pareto idea.** An option is **dominated** if another option is at least as good on every goal and better on one. Here nothing dominates anything, so all three are on the "Pareto front". If a fourth option, a slower taxi at 20 minutes for 14, with the same discomfort of 1, appeared, the original taxi would beat it on every goal, so the new one could be discarded without asking anyone.

**Weakness of weighted sums.** They can only find options on the outer, bulging edge of the trade-off curve. Options that sit in a dent are never chosen by any weights, even if a person might want them.

?? In the first weighting, why does the taxi win?
- It is the fastest, and speed is all that counts.
- *Its low time and discomfort outweigh its high cost: total badness 29 against 47 and 37.
- Because taxis are always best.
- Because the weights sum to 1.
>> Adding the weighted badness gives 29 for the taxi, the lowest.

## 4
A weighted sum in code, plus a check for dominated options:

```python
options = {"taxi": (15, 12, 1), "bus": (35, 2, 5), "bike": (25, 0, 6)}  # time, cost, discomfort
w = (1, 1, 2)

def score(v): return sum(wi * vi for wi, vi in zip(w, v))

def dominated(a, others):
    return any(all(x <= y for x, y in zip(o, a)) and o != a for o in others)

best = min(options, key=lambda k: score(options[k]))
front = [k for k, v in options.items() if not dominated(v, options.values())]
```

**Methods and when they fit.**

| Method | How it works | Watch out for |
|---|---|---|
| Weighted sum | One score from weights | Hides trade-offs; misses dents in the front |
| Constraint | Optimise one goal, require the others to meet limits ("cheapest route under 30 minutes") | The limits are arbitrary edges |
| Lexicographic | Goal 1 first, goal 2 only to break ties | Tiny differences in goal 1 override everything |
| Pareto front | Return all non-dominated options | The list can be huge in many goals |
| Goal programming | Minimise distance from target levels | Targets are guesses |

**Practical points.**

- Put goals in comparable units (money is a common one) before weighting, or the biggest numbers dominate by accident.
- Show the front or a few labelled choices ("fastest", "cheapest", "balanced") instead of one hidden answer.
- In machine learning the same issue appears as a loss with several terms: a coefficient on each term is a weight, and tuning it is choosing a point on the trade-off curve ([[l1-l2]], [[regularisation]]).
- In production, quality, cost and latency are tracked together ([[quality-cost-speed]]) and a [[model-routing|router]] picks the cheapest model that meets the quality bar.

**Failure modes.** Weights set once and never revisited; a goal left out (such as fairness) that then gets sacrificed silently; people learning how the score works and gaming it.

?? Why can a weighted sum miss a good compromise option?
- Weights cannot be negative.
- *Options that lie in a dent of the trade-off curve are never the winner for any choice of weights.
- It only works with two goals.
- It always picks the cheapest.
>> Weighted sums only reach the outer, convex edge of the front.

## 5
**Multi-objective reinforcement learning.** Roijers and colleagues (2013) surveyed the field: instead of one reward, an agent receives a vector of rewards and must learn policies that suit different weightings, ideally the whole front at once.

**Mixing models for different tastes.** Rame and colleagues (2023) proposed "rewarded soups": fine-tune separate models, one for each reward, then blend their weights to get a model for any mix of goals, without training again. This lets users slide between, say, shorter and more detailed answers.

**Helpful versus harmless.** Bai and colleagues (2022) at Anthropic trained assistants to be both helpful and harmless and reported a tension: pushing harder on harmlessness made models more evasive. Constitutional training ([[constitutional]]) is one attempt to set the balance by written principles instead of a hidden weight. Assistants must also balance honesty, and failures such as [[sycophancy]] show what happens when approval is over-weighted.

**Social choice.** When the goals belong to different people, no neat rule exists. Arrow's impossibility theorem (1951) shows that no voting rule satisfies a short list of fair-sounding conditions together, which is a warning for anyone hoping to find a single fair way to combine many people's goals ([[fairness-definitions]] shows the same pattern in machine learning).

**Open questions.**

- Who sets the weights for a system used by millions, and how can it be made accountable?
- How to learn a person's trade-offs from a few choices, and how they change with context.
- How to handle goals that cannot be traded at all, such as strict safety limits, alongside ones that can.

?? What did Arrow's impossibility theorem show?
- Voting is always fair.
- *No voting rule satisfies a short list of fair-sounding conditions all at once.
- Multiple goals can always be solved by a weighted sum.
- Preferences never conflict.
>> Combining many people's rankings into one fair ranking cannot satisfy every reasonable demand together.

@@ value-of-information
say: Finding something out is worth doing only if it could change your decision, and its value is how much better your choice would be on average, compared with the cost of finding out.
mixup: More information is not always worth having. Facts that cannot change what you would do have no value for the decision, however interesting they are, and a test that costs more than it could save should be skipped.
real: In 1966 the decision analyst Ronald Howard published a paper titled "Information value theory", which gave a way to put a price on information before buying it. A company deciding whether to commission a survey or an expensive test can calculate the most it should pay, by working out how much better its decision would be on average with the answer than without it. The method is now a standard tool in decision analysis.

## 1
You are about to buy a second-hand bike for 200. It might be fine, or it might have a cracked frame. A mechanic will check it for 20. Should you pay for the check?

It depends on three things. How likely is the bike to be bad? How much would a bad bike cost you? And would the answer change what you do? If the bike is almost certainly fine, you would buy it anyway, so the check changes nothing and is wasted money. If you are unsure, and a bad bike would be a big loss, the check could save you from a mistake.

The **value of information** is the idea that you can put a price on knowing something before you decide. A check is worth paying for when the money it saves you, on average, is more than it costs.

?? When is it worth paying for extra information?
- Always, because knowing more is good.
- *When it could change your decision enough that the average gain is more than its cost.
- Only when it is free.
- Only when the answer is surprising.
>> Information matters only through the decisions it improves.

## 2
The **value of information** is the average improvement in your decision from learning something, before you learn it. You compare two situations:

- deciding now, with what you know,
- deciding after seeing the answer (a test result, a search result, a question answered).

The difference in *expected* [[utility]] is the most you should pay to find out. If a test costs less, buy it. If it costs more, skip it.

**Where you meet it.** Doctors decide which tests to order. Oil companies decide whether to run a survey before drilling. Scientists choose which experiment to run next. An AI agent decides whether to search the web or ask you a question before acting, or to go ahead.

**What it is not.**

- It is not curiosity. It is measured only by the effect on a decision.
- It is not the same as [[information]] in the sense of surprise or bits, although the two are linked. A very surprising fact can have no value for a choice.
- It is not always positive in practice: the test costs something, and sometimes the answer arrives too late to be used.

**How to think about it.** You need two ingredients from earlier ideas. [[utility|Utility and decisions]] tell you what each choice is worth. [[bayes|Bayes' theorem]] tells you how each possible result would change your beliefs, and so your best choice. Then take a weighted average over the results you might see. The value is *at most* what you would gain with a perfect answer, so that perfect case is a useful ceiling. The same logic drives smart data labelling ([[few-labels]]) and choosing the next experiment ([[bayes-opt]]).

?? What is the value of information measured against?
- How interesting the answer is.
- *The improvement in the expected result of your decision, compared with deciding now.
- How many words the answer has.
- The cost of the computer used.
>> If the answer would never change your choice, it is worth nothing for that decision.

## 3
**Should you drill?** An oil company thinks there is a 30% chance a site has oil. Drilling costs 4 (million). If there is oil, the find is worth 10. Not drilling gives 0.

**Decide now.** Expected value of drilling: $0.3 \times 10 - 4 = -1$. That is negative, so the best choice is not to drill, worth 0.

**With a perfect answer.** If a perfect test said "oil", you would drill and gain $10 - 4 = 6$. If it said "no oil", you would not drill and gain 0. Chance of "oil" is 0.3:

$$0.3 \times 6 + 0.7 \times 0 = 1.8$$

So the *expected value of perfect information* is $1.8 - 0 = 1.8$. No test, however good, is worth more than that.

**A real test is imperfect.** Suppose it says "positive" 90% of the time when there is oil, and 20% of the time when there is not.

- Chance of positive: $0.3 \times 0.9 + 0.7 \times 0.2 = 0.27 + 0.14 = 0.41$.
- If positive, chance of oil (Bayes): $0.27 / 0.41 \approx 0.66$. Drilling is now worth $0.66 \times 10 - 4 \approx 2.6$, so drill.
- If negative (chance 0.59), chance of oil is $0.03 / 0.59 \approx 0.05$. Drilling is worth about $0.5 - 4 < 0$, so do not drill.

Expected value with the test: $0.41 \times 2.6 \approx 1.06$ (exactly $0.27 \times 10 - 0.41 \times 4 = 1.06$). Without it: 0. So the test is worth up to **1.06**: pay 1 and you gain a little; pay 2 and you lose. It is below the 1.8 ceiling, as it must be.

?? In the oil example, why is the imperfect test worth less than the perfect one?
- It costs more to run.
- *It sometimes gives wrong signals, so it improves decisions less than a perfect answer would.
- It has no effect on drilling.
- It always says "no oil".
>> Imperfect evidence shifts beliefs less, so the average improvement is smaller (1.06 against 1.8).

## 4
The calculation is a few lines of code. This version works for any decision with a finite set of results.

```python
def voi(prior, likelihood, payoff):
    """prior[h], likelihood[r][h] = P(result r | hypothesis h), payoff[a][h]."""
    acts = payoff.keys()
    now = max(sum(prior[h] * payoff[a][h] for h in prior) for a in acts)
    with_info = 0
    for r in likelihood:
        joint = {h: prior[h] * likelihood[r][h] for h in prior}   # P(r, h)
        with_info += max(sum(joint[h] * payoff[a][h] for h in prior) for a in acts)
    return with_info - now          # >= 0 before paying for the test
```

Run on the oil numbers (payoff of drilling: $+6$ if oil, $-4$ if dry; not drilling: 0) it returns about 1.06.

**Things to know.**

- **It is never negative** before cost, but it is often zero: when no result could flip your choice, the value is exactly 0.
- **Decisions in sequence** need a plan over several tests ([[mdp]], [[pomdp]]). Looking for the best next question is a greedy approximation, and it can be wrong when two tests are only useful together.
- **Common practical stand-in:** expected information gain ([[information-gain]]). It ignores payoffs, so it can pick questions that reveal a lot but change nothing. Use value of information when you know the stakes.
- **Agents.** A search-or-answer agent can estimate its own uncertainty ([[calibration]]), compare it with the cost of a wrong answer and the cost of a search, and act only when searching is worth it. Failure modes: overconfident models skip searches they needed; nervous ones search every time ([[cost]]).

**Debugging habit.** Write the decision table first. If no column would change the best row, the information has no value; stop planning to collect it.

?? When is the value of information exactly zero?
- When the test is expensive.
- *When no possible result would change the best decision.
- When the prior is 50%.
- When the result is surprising.
>> If you would choose the same action whatever you learn, learning gains nothing.

## 5
**Foundations.** Lindley (1956) connected the value of an experiment to the expected gain in information about an unknown. Howard (1966) defined the economic version used in decision analysis. Raiffa and Schlaifer's work on statistical decision theory (1961) formalised choosing between experiments. Chaloner and Verdinelli (1995) reviewed how these ideas turn into Bayesian experimental design.

**In machine learning.** Active learning picks which examples to label next ([[few-labels]]). [[bayes-opt|Bayesian optimisation]] picks the next point to try, trading exploring against exploiting. Both are applications of the same question: which observation is worth its price?

**Agents that ask.** An assistant asked to "book me a table" faces a version of the problem: ask which restaurant you meant, or guess. Asking costs your time and patience; guessing risks a wrong booking. Research on clarifying questions and on agents that decide when to search treats this as a value-of-information problem, but current language models are often poor at it: they tend either to plough on with a guess or to ask needless questions. Measuring their own uncertainty well is the missing skill ([[uncertainty]]).

**Subtleties.** The value of information assumes you can describe your beliefs and payoffs. When you cannot, it is a rough guide. Information can also have strategic effects, as when knowing something is known to others changes their behaviour ([[game-theory]]), and some knowledge has costs that are not monetary, such as privacy ([[privacy]]).

**Open questions.**

- Estimating value of information in open-ended settings where the possible results and payoffs are not listed in advance.
- Teaching language-model agents to ask a question exactly when it is worth asking.
- Deciding among many tests at once when their values interact.

?? Why can expected information gain pick a poor question compared with value of information?
- It always picks the cheapest question.
- *It ignores the payoffs, so it can favour questions that reveal a lot but would not change the decision.
- It only works for images.
- It needs no probabilities.
>> Information gain measures surprise; value of information measures effect on the choice.

@@ path-cost
say: Giving every move a cost lets search find not just any route to the goal but the cheapest one, by adding up costs along the way.
mixup: The cheapest path is not always the one with the fewest steps. A route of two long, slow roads can cost more than a route of five short, fast ones, so counting moves is only right when every move costs the same.
real: Edsger Dijkstra said that he designed his shortest-path algorithm in 1956 in about twenty minutes, while shopping with his fiancée in Amsterdam, and without pencil and paper. He published it in 1959 in a three-page note. A close relative of it, run over the cost of each link in a network, is used by the OSPF protocol that routes data between computers on many large networks.

## 1
You are driving from home to a friend's house. There are two ways. Route one has just two roads: a 30-minute motorway and a 25-minute slow road, 55 minutes in all. Route two has five small streets of 8 minutes each, 40 minutes in all.

Route one has fewer turns. But route two is faster. If you only counted roads, you would choose wrongly.

The fix is to give every move a **cost**, here the time it takes, and add the costs along the way. The total is the **path cost**. A map app does this for every possible route in a flash and shows you the one with the lowest total. The cheapest route is the **optimal** solution.

Cost need not be time. It can be money, distance, fuel, risk, or a mix.

?? Why can the route with fewer roads still be the worse route?
- Fewer roads are always worse.
- *Roads differ in cost, so the total cost of the route is what counts, not the number of roads.
- Maps cannot count roads.
- Route length does not matter.
>> The sum of costs along the way decides, and a few expensive moves can outweigh many cheap ones.

## 2
**Path cost** is the sum of the costs of the moves along a path from the start to the goal. In a [[state-space|state space]], every action takes you from one state to another and has a **step cost**. The **optimal solution** is the path with the smallest total.

**Why it matters.** Without costs, search can only say "a solution exists" or find the one with the fewest steps. With costs, it answers the question people actually ask: what is the *best* way? Navigation, delivery, flight booking and game AI all depend on it.

**What it is not.**

- It is not always distance. The cost is whatever you choose to count, and different choices give different answers.
- It is not the same as the number of steps. Only when every step costs the same do the two agree, which is the case for breadth-first search ([[bfs-dfs]]).
- It is not a promise of speed. Finding the cheapest path can take a lot of work. The next two ideas show how to do it well: [[uniform-cost|cheapest-first search]] and [[astar|A*]].

**How to think about it.** Think of search as exploring a tree of choices. A *solution* is any route to the goal. A *cost* turns the set of solutions into something you can rank. Two simple rules keep everything clean: costs should be **positive** (or at least not negative), so that a longer route never becomes cheaper just by adding more steps; and the cost of a path should be the **sum** of its parts, so that the algorithm can build the answer piece by piece. When you let one cost stand for several goals (time plus money plus risk), you are back at [[multi-goal|weighing several goals]], and the weights decide the answer.

?? When does the cheapest path coincide with the path having the fewest steps?
- Never.
- *When every step costs the same.
- Only on maps.
- When the goal is far away.
>> If all steps cost 1, total cost equals the number of steps.

## 3
**Costs by hand.** A small road map. Each line shows a road and its time in minutes.

| From | To | Minutes |
|---|---|---|
| Home | A | 10 |
| Home | B | 4 |
| B | A | 3 |
| A | School | 5 |
| B | School | 14 |

All paths from Home to School:

| Path | Roads | Total |
|---|---|---|
| Home, A, School | 10 + 5 | 15 |
| Home, B, School | 4 + 14 | 18 |
| Home, B, A, School | 4 + 3 + 5 | 12 |

The cheapest is the three-road path at **12 minutes**. The two-road paths cost 15 and 18. Counting roads would have picked a worse one.

**How search keeps track.** For every state it reaches, the search stores the cheapest cost found so far, written $g(n)$ (cost from the start to node $n$). From Home: A is first reached at $g = 10$, and B at $g = 4$. When it later reaches A from B, the cost is $4 + 3 = 7$, which is lower than 10, so it **replaces** the old value. This update step, "found a cheaper way here", is the heart of every shortest-path method.

**A trap.** Suppose one road had a cost of $-10$ (it somehow gave you time back). Then going round a loop that included it would lower the total every time, and the "cheapest" path would have no end. This is why standard methods require non-negative costs.

?? On the map, why does reaching A from B replace the earlier cost of 10?
- B is closer to the school.
- *The route through B costs 4 + 3 = 7, which is cheaper than 10.
- A is always reached from B.
- The earlier route was blocked.
>> A cheaper way to reach the same state always replaces the older, dearer one.

## 4
Cost is often not one number but a function you design. A fragment of how a route planner might define it:

```python
def step_cost(road, hour):
    time = road.length_km / road.speed_kmh(hour) * 60       # minutes
    toll = road.toll
    return time + 0.5 * toll + (2 if road.has_traffic_light else 0)
```

The 0.5 says one unit of toll is worth half a minute, and each light costs two minutes. These constants are decisions about what matters, and changing them changes the routes.

**Properties to check.**

- **Non-negative step costs.** Required by Dijkstra-style search. With negative edges (but no negative loops), use Bellman-Ford. Negative loops mean no cheapest path exists.
- **Additivity.** If cost depends on the whole route (a bus pass that makes the second ride free), you may need to change the state so that it includes what the cost depends on, such as "rides taken so far".
- **Time-dependent costs.** A road's travel time depends on when you arrive. Search can still work if waiting never helps (the "first in, first out" property).
- **Scale.** Real maps hold tens of millions of roads; algorithms need preparation work (see [[routing-engines]]).

**Tools.** NetworkX (`shortest_path` with a `weight` argument), OSRM, Valhalla and GraphHopper for roads, and OR-Tools for routing with many stops. Store the graph in a [[graphs|graph structure]] or [[graph-db|graph database]].

**Debugging.** If routes look odd, print the cost of each step on the chosen path. Usually one unit is off (kilometres mixed with metres), or one road has a cost of zero or a missing value, so everything flows through it.

?? Why do standard shortest-path algorithms require non-negative step costs?
- Negative numbers cannot be stored.
- *A negative loop would let the cost keep falling forever, so there would be no cheapest path.
- Negative costs are faster.
- Maps never contain loops.
>> Without the rule, going round a negative loop forever would always look better.

## 5
**History.** Dijkstra (1959) gave the algorithm that bears his name. Hart, Nilsson and Raphael (1968) added a guess of the remaining cost to create A* for the Shakey robot project at SRI. Bellman and Ford's method handles negative edges. Fredman and Tarjan (1987) made Dijkstra's algorithm run in $O(m + n \log n)$ time, for $n$ nodes and $m$ edges, using a cleverer queue.

**Cheaper by preparation.** Geisberger and colleagues (2008) introduced contraction hierarchies, which pre-compute shortcuts in a road network so that a route across a continent is found by looking at only a tiny part of the map. Bast and colleagues (2016) survey this family of methods.

**Costs in agents.** An AI agent that plans tool calls faces costs of its own: time, money for each model call, risk of error, and the user's patience. Treating these as step costs lets a planner trade them off ([[planning]], [[cost-per-task]]). Learning the right costs from behaviour, rather than hand-writing them, is the idea behind inverse reinforcement learning, and handling costs that are uncertain leads to risk-sensitive planning.

**The cost of the search itself.** Finding a good path costs computation, and sometimes it is better to stop early with a "good enough" route. Anytime and bounded-suboptimal search methods trade a known amount of path quality for speed, and the right balance depends on how much the delay costs ([[search-limits]]).

**Open questions.**

- Whether shortest-path search can be fundamentally faster than Dijkstra's method on general graphs; recent theoretical work has made progress on sparse graphs.
- How to learn step costs that reflect what people really care about.
- How to combine learned estimates with search in a way that keeps guarantees about optimality.

?? What did contraction hierarchies add to route finding?
- They changed the cost of roads.
- *Precomputed shortcuts so that a long route is found by exploring only a small part of the map.
- They removed all one-way streets.
- They made negative costs possible.
>> Preparing the map in advance makes each later query very fast.

@@ bfs-dfs
say: Breadth-first search explores level by level, so it finds the route with the fewest steps; depth-first search follows one path as far as it goes before backing up, so it needs far less memory.
mixup: Neither one is "the better search". Breadth-first finds the shortest route in steps but must remember a huge frontier; depth-first remembers very little but may find a long route first, and can wander forever in an endless or looping space if it does not track where it has been.
real: In 1961 C. Y. Lee published a method for routing wires on circuit boards by spreading outwards from the start, one step at a time, until the target is reached. This is breadth-first search, an idea Edward Moore had described for finding the shortest way through a maze in 1959. Variations of Lee's method were used in chip and board design for decades.

## 1
Imagine you have lost your keys somewhere in a big house.

One way to search is to check every spot in the hallway first, then every spot in each room just off the hallway, then every spot in the rooms beyond those. You spread out like ripples in a pond. If the keys are close to the door, you find them fast. This is **breadth-first** search.

The other way is to pick one door, go into that room, then pick a door inside it, and keep going deeper until you reach a dead end. Only then do you step back and try the next door. You follow one trail all the way before trying another. This is **depth-first** search.

Both will find the keys eventually. They differ in the order they look, and so in how fast they find things that are near or far, and in how much they must remember on the way.

?? What is the main difference between the two ways of searching the house?
- One uses a map and the other does not.
- *Breadth-first checks everything close by first; depth-first goes as deep as it can along one path before trying another.
- Depth-first never finds the keys.
- Breadth-first only looks in one room.
>> They explore the same places in a different order.

## 2
Both methods explore a [[state-space|space of states]] by keeping a to-do list of places not yet visited, called the **frontier**. They differ in one choice: which item to take from the list next.

- **Breadth-first search (BFS)**: take the *oldest* item. The frontier is a queue (first in, first out). The search spreads out one level at a time.
- **Depth-first search (DFS)**: take the *newest* item. The frontier is a stack (last in, first out). The search dives down one branch.

**Where you meet them.** Web crawlers use breadth-first order to visit pages near a starting page first. File-search tools walk folders depth-first. Puzzle solvers, maze solvers and game programs use both. They are the two simplest kinds of [[search]].

**What they are not.** They are not guided: neither knows which direction the goal lies in, so both can waste effort. And neither considers cost: BFS finds the route with the fewest *steps*, which is the cheapest route only when every step costs the same ([[path-cost]]).

**How to think about it.** The two methods are the same program with a different list. BFS trades memory for safety: it keeps every place at the current depth in mind, but it is guaranteed to find the shallowest goal. DFS trades safety for memory: it keeps only the current path in mind, but it may find a deep goal and miss a nearer one. Every smarter method grows from one of these. [[uniform-cost|Cheapest-first search]] is BFS where "oldest" becomes "cheapest", and [[astar|A*]] adds a guess of how far remains. Learn these two well and the rest is variation.

?? What single difference turns breadth-first search into depth-first search?
- Using a bigger map.
- *Taking the newest item from the frontier instead of the oldest.
- Starting from the goal.
- Ignoring the goal.
>> A queue gives BFS; a stack gives DFS.

## 3
**A small map by hand.** A tree of places, each connected to the ones below:

- A connects to B and C
- B connects to D and E
- C connects to F

Visit neighbours in alphabetical order.

**BFS from A.** Frontier is a queue.

| Step | Take from front | Add to back | Queue after |
|---|---|---|---|
| 1 | A | B, C | B, C |
| 2 | B | D, E | C, D, E |
| 3 | C | F | D, E, F |
| 4 | D | none | E, F |

Order of visiting: **A, B, C, D, E, F**, level by level.

**DFS from A.** Frontier is a stack, and we push neighbours so that B is visited before C.

Order of visiting: **A, B, D, E, C, F**. It went all the way down the left branch (B, D, E) before trying C.

**Which is faster?** It depends where the goal is. Looking for C: BFS finds it on the 3rd visit (A, B, C); DFS on the 5th (A, B, D, E, C). Looking for D: DFS finds it on the 3rd visit (A, B, D); BFS on the 4th (A, B, C, D). Neither is always quicker.

**Memory, by hand.** Suppose each place leads to 10 more, and the goal is 10 steps down. BFS must hold the whole level it is working on: up to $10^{10}$ places, ten billion. DFS holds only the current path and the untried neighbours along it: about $10 \times 10 = 100$ places. That is why DFS is used on huge spaces.

?? Looking for D in the map, which method finds it sooner, and why?
- BFS, because it always wins.
- *DFS, because D lies down the first branch it explores.
- Neither, because D is not reachable.
- They are always equal.
>> DFS reaches D on the third visit (A, B, D); BFS needs four.

## 4
Both are a few lines in Python, and the only difference is `popleft` against `pop`:

```python
from collections import deque

def search(graph, start, goal, method="bfs"):
    frontier = deque([ [start] ])                 # holds whole paths
    seen = {start}
    while frontier:
        path = frontier.popleft() if method == "bfs" else frontier.pop()
        node = path[-1]
        if node == goal:
            return path
        for nxt in graph[node]:
            if nxt not in seen:                 # stops infinite loops
                seen.add(nxt)
                frontier.append(path + [nxt])
    return None
```

**Properties.** Let $b$ be the number of choices at each step and $d$ the depth of the shallowest goal.

| | BFS | DFS |
|---|---|---|
| Finds shallowest goal? | Yes | No |
| Time | about $b^d$ | up to $b^m$ for maximum depth $m$ |
| Memory | about $b^d$ | about $b \times m$ |
| Gets stuck in endless branches? | No | Yes, without a depth limit |

**Iterative deepening** gets the best of both: run DFS with depth limit 1, then 2, then 3, and so on. It finds the shallowest goal like BFS and uses memory like DFS. The repeated work costs only a small extra factor, because the last level holds most of the nodes. Korf (1985) showed this, and in 1997 used a cousin of it, IDA*, to find optimal solutions to random Rubik's Cube positions.

**Practical points.**

- **Track what you have seen.** Without the `seen` set, a graph with cycles loops forever. On huge graphs the set itself is large, so some systems use compact structures that allow rare mistakes.
- **Recursion limits.** Python's recursion depth is limited; use an explicit stack for deep graphs.
- **DFS is the base of useful graph tools**: finding connected pieces, ordering tasks by dependency (topological sort) and finding strongly connected components (Tarjan, 1972).
- **Web crawling** uses BFS-like order with politeness limits, so no single site is hit too fast ([[web-basics]]).

**Debugging.** If a search never ends, check for a missing `seen` check or a state that is not hashable. If BFS runs out of memory, switch to iterative deepening.

?? Why does iterative deepening use little memory but still find the shallowest goal?
- It skips the goal test.
- *Each pass is a depth-limited DFS that only holds one path, and the depth limit grows one level at a time.
- It stores the whole map on disk.
- It uses random choices.
>> DFS memory with BFS's order of finding goals, at the price of some repeated work.

## 5
**Origins.** Moore (1959) and Lee (1961) described breadth-first search for mazes and wire routing. Tarjan (1972) showed how depth-first search yields fast algorithms for many graph problems. Korf (1985) introduced iterative deepening for large puzzles, where memory is the limit ([[search-limits]]).

**New settings for the same choice.** Language-model agents explore too. Yao and colleagues (2023) proposed "Tree of Thoughts", in which a model proposes several partial lines of reasoning, scores them, and searches over them using either breadth-first or depth-first order, with the ability to back up when a line looks poor. On puzzles such as the Game of 24 it solved far more cases than a single chain of thought. Web and code agents face the same trade-off: browse widely before digging into one page, or follow one lead to the end ([[research-agents]], [[coding-agents]]).

**Beyond uninformed search.** Real systems rarely use plain BFS or DFS. They add costs, guesses about distance to the goal, learned scores and pruning. Beam search keeps only the best few items at each level, a compromise between the two and widely used for text generation ([[beam-search]]). Monte Carlo tree search samples deep lines while spreading its effort across alternatives ([[mcts]]).

**Open questions.**

- How an agent should decide, with a limited budget, how widely to explore before going deep, and when to give up a branch.
- How to learn good exploration orders from experience, so that search adapts to the kind of problem.
- How to make search over very large, partly unknown spaces, such as the web or a codebase, both thorough and affordable.

?? What does iterative deepening combine?
- Random choices and a map.
- *The shallowest-goal guarantee of breadth-first search and the low memory of depth-first search.
- Two goals at once.
- Costs and distances.
>> Repeated depth-limited passes give BFS's order with DFS's memory.

@@ uniform-cost
say: Cheapest-first search always expands the cheapest unexplored path so far, which guarantees that the first time it reaches the goal, the route it holds is the cheapest.
mixup: It is not the same as breadth-first search. Breadth-first treats every step as equal and finds the fewest steps; cheapest-first looks at actual costs. It is also not the same as greedy search, which chases whatever looks cheapest next and can be badly wrong.
real: The OSPF protocol, one of the standard ways routers on large networks decide where to send data, has each router build a map of the network and then run Dijkstra's shortest-path algorithm on it, with link costs set by the network operator. Dijkstra's algorithm is cheapest-first search, so the same idea that plans a road trip also chooses routes for internet traffic.

## 1
You are in a city where taxi fares are different on every street. You want the cheapest way to the station, and you have a notebook.

You start by writing down every place you can reach in one hop, with the fare. Then you always pick the **cheapest entry** in your notebook, go there, and write down what is reachable from it, adding up the fares so far. Sometimes you find a cheaper way to a place already in the notebook. Then you cross out the old entry and write the new one.

Because you always follow the cheapest trail first, there is a moment when the station is the cheapest entry. At that moment you can stop. Nothing left in the notebook could possibly beat it, because everything else already costs at least as much.

That is **cheapest-first search**, also called uniform-cost search. It is the idea behind Dijkstra's algorithm.

?? In cheapest-first search, why can you stop when the goal is the cheapest entry in the notebook?
- Because the goal is always near.
- *Every other entry already costs at least as much, and costs never go down, so nothing can beat it.
- Because you ran out of paper.
- Because the notebook is full.
>> With non-negative costs, extending a path can only make it dearer, so the cheapest entry is final.

## 2
**Cheapest-first search** (uniform-cost search) finds the lowest-cost path from a start state to a goal. It keeps a **frontier** of paths found so far, each with its total cost $g$, and always expands the one with the smallest $g$. The frontier is a *priority queue*.

**Where you meet it.** Route finders for roads and networks, game characters finding paths, and cost-aware planners all use it or a descendant. It is the base on which faster methods such as [[astar|A*]] are built.

**What it is not.**

- Not breadth-first search ([[bfs-dfs]]): that one counts steps, this one counts costs. If every step costs the same, the two behave alike.
- Not greedy search: greedy looks only at the cost of the next step, and can walk into an expensive trap. Cheapest-first looks at the cost of the whole path so far.
- Not guided towards the goal. It expands in every direction in circles of increasing cost, which can waste effort.

**How to think about it.** Imagine pouring water into the start of a network of pipes, where the length of each pipe is its cost. The water reaches every place in order of its distance. The first time it touches the goal, it came by the shortest way. That picture contains the whole algorithm: spread by cost, not by steps. It extends [[bfs-dfs|breadth-first search]], which spreads by steps, using the [[path-cost|path costs]] that give each move a price. When you add a guess about how much further the goal is, you get A*, the next idea in the chain.

?? What data structure does cheapest-first search use for its frontier?
- A stack.
- A plain queue.
- *A priority queue, ordered by total cost so far.
- A sorted list of goals.
>> It must always be able to pull out the cheapest path.

## 3
**Worked example.** Find the cheapest route from S to G.

| Road | Cost |
|---|---|
| S to A | 1 |
| S to B | 4 |
| A to B | 2 |
| A to G | 6 |
| B to G | 3 |

**Run it.** The frontier shows place and cost so far.

| Step | Take cheapest | Frontier after |
|---|---|---|
| 1 | S (0) | A 1, B 4 |
| 2 | A (1) | B 3 (cheaper via A), G 7, old B 4 dropped |
| 3 | B (3) | G 6 (cheaper via B), old G 7 dropped |
| 4 | G (6) | goal reached, stop |

The answer is S, A, B, G with cost $1 + 2 + 3 = 6$.

Check by listing all routes: S-A-G costs 7, S-B-G costs 7, S-A-B-G costs 6. It matches.

**Two important details.**

- **Test for the goal when you take it from the frontier, not when you first see it.** In step 2 the goal G was already in the frontier with cost 7. If we had stopped there, we would have returned a route costing 7, not the cheapest, which costs 6.
- **Keep the best cost for each place.** When B appeared twice (4, then 3), the cheaper one won. This is the "found a cheaper way" update.

**What happens with ties?** Any order works; the cost of the answer is the same.

?? In the example, why must the search not stop when the goal first appears in the frontier?
- It never appears early.
- *The first cost found for the goal (7) was not the cheapest; waiting until it is taken from the frontier gives the correct cost, 6.
- The goal test is too slow.
- Stopping early is faster and always right.
>> A cheaper route can still be found after the goal is first seen.

## 4
A compact implementation with a binary heap:

```python
import heapq

def cheapest_first(graph, start, goal):
    frontier = [(0, start, [start])]          # (cost so far, state, path)
    best = {}
    while frontier:
        cost, node, path = heapq.heappop(frontier)
        if node == goal:
            return cost, path                  # test when taken out
        if node in best and best[node] <= cost:
            continue                           # a cheaper route already used
        best[node] = cost
        for nxt, c in graph[node]:
            heapq.heappush(frontier, (cost + c, nxt, path + [nxt]))
    return None

graph = {"S": [("A", 1), ("B", 4)], "A": [("B", 2), ("G", 6)], "B": [("G", 3)], "G": []}
# cheapest_first(graph, "S", "G") returns (6, ['S', 'A', 'B', 'G'])
```

**Cost.** With a binary heap, time is $O((n + m) \log n)$ for $n$ places and $m$ roads. A Fibonacci heap gives $O(m + n \log n)$ in theory (Fredman and Tarjan, 1987), though simple heaps are often faster in practice. Memory is the weak point: the frontier can grow with the number of places within the cost of the answer, which can be enormous ([[search-limits]]).

**Requirements and failure modes.**

- **Non-negative costs.** A negative edge breaks the "first time is cheapest" guarantee. Use Bellman-Ford instead.
- **Zero-cost loops** can cause endless work unless repeated states are skipped.
- **Floating-point costs** can create near-ties; compare with care ([[floating-point]]).
- **Memory blow-up.** Add a heuristic ([[astar]]), search from both ends at once, or preprocess the graph.

**Libraries.** NetworkX (`dijkstra_path`), igraph, Boost Graph Library, and the routing engines described in [[routing-engines]].

**Debugging.** Check the invariant: costs taken from the frontier never decrease. If they do, a negative edge or a bug in the update step is the cause.

?? What does the line `if node in best and best[node] <= cost: continue` do?
- Ends the search.
- *Skips a path to a place that has already been reached at an equal or lower cost.
- Raises the cost.
- Chooses the goal.
>> The first time a place is taken from the frontier is its cheapest, so later, dearer visits are ignored.

## 5
**Origins.** Dijkstra (1959) published the method in a short note. It is often described as a method for graphs; the version for search problems, which generates the graph as it goes, is usually called uniform-cost search. Hart, Nilsson and Raphael (1968) showed how adding a heuristic to it gives A*, which is optimal and expands no more states than cheapest-first when the heuristic is admissible.

**Is it the best possible?** For decades the best known running time for single-source shortest paths on a general directed graph with non-negative real weights was Dijkstra's with a good priority queue, because its order of visiting amounts to sorting by distance. Duan and colleagues (2025) described a deterministic algorithm that beats that sorting-based bound on sparse graphs, a notable theoretical advance, though practical road-network engines already use preprocessing that is much faster ([[routing-engines]]).

**Hardware and scale.** Delta-stepping and other parallel variants (Meyer and Sanders, 2003) relax many vertices at once to use many cores, and work on GPUs continues.

**Learning.** Cheapest-first search is blind to the goal, so learned heuristics and learned search orders try to cut the work. Agostinelli and colleagues (2019) used a trained network as the heuristic in a weighted A*-style search to solve the Rubik's Cube. Language-model agents that plan with costs, such as time, money and risk, borrow the same structure ([[planning]]).

**Open questions.**

- Whether a fundamentally faster general shortest-path algorithm exists, or whether sorting-like limits stay.
- How to keep guarantees of optimality when costs are learned, noisy or change with time.
- How to cut the memory of search enough to apply optimal methods to very large problems.

?? Why is cheapest-first search often called "blind"?
- It cannot see the graph.
- *It spreads out by cost so far and has no idea which direction the goal lies in.
- It ignores costs.
- It always chooses randomly.
>> Without a heuristic, it expands in every direction until the goal's cost is reached.

@@ astar
say: A\* is cheapest-first search with an added guess of the cost still to go, so it heads towards the goal and explores far fewer places while still finding the cheapest route.
mixup: A\* is not faster by being sloppy. It stays exactly optimal as long as its guess never overestimates the true remaining cost. A guess that is too high makes it quicker but can give a worse route, and a guess of zero turns it back into plain cheapest-first search.
real: A\* was published in 1968 by Peter Hart, Nils Nilsson and Bertram Raphael of SRI, the research institute in California, while working on Shakey, an early mobile robot that planned its own movements around rooms. Today the same algorithm, in many refined forms, finds paths in navigation software and in video games.

## 1
You are walking to a station you can see on the skyline. A friend who knows only the roads does it the careful way: they try every road in rings of growing distance from your house, checking the whole neighbourhood before looking further. They will find the best way, but they will look in many places that are plainly the wrong direction.

You do something smarter. You think: "The station is that way. A street that goes towards it is more promising than one that goes away." You still keep track of how far you have actually walked, but you also add your guess of how far is left, and you try the street with the lowest total first.

That is **A\***. It combines what a path has already cost with a guess of what remains, and always tries the path with the lowest total. The guess is what lets it ignore roads that lead away from the goal, so it finds the best route while looking at far fewer places.

?? What does A\* add to plain cheapest-first search?
- A bigger map.
- *A guess of how much cost remains, which steers the search towards the goal.
- A random choice.
- A way to ignore costs.
>> It ranks paths by cost so far plus estimated cost to go.

## 2
**A\*** ranks every path in its frontier by

$$f(n) = g(n) + h(n)$$

where $g(n)$ is the actual cost from the start to $n$, and $h(n)$ is a **heuristic**: an estimate of the cost from $n$ to the goal ([[heuristics]]). It always expands the path with the smallest $f$.

**Where you meet it.** Navigation apps, video-game characters, warehouse robots and puzzle solvers all use A\* or close relatives.

**What it is not.**

- Not greedy search, which ranks by $h$ alone and can be led down a dead end.
- Not always optimal. It is optimal only when the heuristic is **admissible**: it never overestimates the true remaining cost. Straight-line distance on a map is admissible, because no road is shorter than a straight line.
- Not a guess at the answer. The heuristic only decides the *order* of exploration; the answer is still computed from real costs.

**How to think about it.** There is a dial between two things you already know. With $h = 0$, A\* is [[uniform-cost|cheapest-first search]]: careful but blind. With a perfect $h$, it walks straight to the goal. Real heuristics sit in between. The skill is designing a heuristic that is *informative* (close to the truth, so the search is focused) yet *admissible* (never above the truth, so the answer stays optimal). Straight-line distance for roads, and counting misplaced tiles in a sliding puzzle, are classic examples. That is why A\* is the engine of [[routing-engines|routing services]].

?? What does it mean for a heuristic to be admissible?
- It is easy to compute.
- *It never overestimates the true remaining cost to the goal.
- It always equals the true cost.
- It is chosen at random.
>> That guarantee is what keeps A\* optimal.

## 3
**A\* by hand.** Roads are one-way. Each road has a cost, and each place has a heuristic $h$ (a straight-line guess to G).

| Road | Cost |
|---|---|
| S to A | 2 |
| S to B | 2 |
| A to G | 3 |
| B to C | 2 |
| C to D | 2 |
| D to G | 3 |

| Place | S | A | B | C | D | G |
|---|---|---|---|---|---|---|
| $h$ | 5 | 3 | 5 | 4 | 3 | 0 |

Check admissibility: true cost to G from A is 3 (h = 3), from B is $2+2+3 = 7$ (h = 5), from C is 5 (h = 4), from D is 3 (h = 3). Every $h$ is at or below the truth.

**Run A\*.**

| Step | Take lowest f | What it adds |
|---|---|---|
| 1 | S: $g=0, f=5$ | A: $g=2, f=5$; B: $g=2, f=7$ |
| 2 | A: $f=5$ | G: $g=5, f=5$ |
| 3 | G: $f=5$ | goal, stop |

Route S, A, G, cost 5. It expanded only S and A. B was never opened.

**Compare with cheapest-first**, which has no $h$. It must take S (0), then A (2), then B (2), then C (4), before it takes G (5). It expands four places before finishing, against two for A\*. On a real map, where a straight-line guess excludes most of the country, the difference is enormous.

**What if the heuristic were too optimistic about the wrong road?** Suppose we set $h(B) = 0$ and everything else the same. It is still admissible (0 is below 7), so the answer is still right, but B now looks attractive ($f = 2$), so A\* wastes time on it. A weak heuristic costs time, not correctness.

?? In the example, why does A\* never open place B?
- B is not connected.
- *B's total estimate (2 + 5 = 7) is higher than the goal's (5), so the goal is taken first.
- B has a negative cost.
- A\* ignores place names.
>> The goal's f of 5 beats B's f of 7, so the search ends before B is expanded.

## 4
The code is cheapest-first search with one change: rank by $g + h$.

```python
import heapq

def astar(graph, h, start, goal):
    frontier = [(h[start], 0, start, [start])]   # (f, g, state, path)
    best_g = {}
    while frontier:
        f, g, node, path = heapq.heappop(frontier)
        if node == goal:
            return g, path
        if node in best_g and best_g[node] <= g:
            continue
        best_g[node] = g
        for nxt, c in graph[node]:
            heapq.heappush(frontier, (g + c + h[nxt], g + c, nxt, path + [nxt]))
    return None
```

**Heuristic properties.**

- **Admissible**: $h(n) \le$ true cost. Guarantees an optimal answer in tree search.
- **Consistent**: $h(n) \le c(n, n') + h(n')$ for every road. Guarantees that the first time a place is taken from the frontier its cost is final, as in the code above. Consistent implies admissible.

**Common heuristics.**

| Problem | Heuristic |
|---|---|
| Road map | Straight-line distance (or time at top speed) |
| Grid with 4 moves | Manhattan distance |
| Grid with 8 moves | Octile distance |
| Sliding puzzle | Number of tiles out of place, or total distance of tiles |
| Large maps | Landmark distances (ALT: Goldberg and Harrelson, 2005) |

**Trade-offs.**

- **Weighted A\***: use $f = g + w \cdot h$ with $w > 1$ for faster, bounded-worse answers.
- **Memory** can still be huge. IDA* (Korf, 1985) uses depth-first passes with a growing cost limit.
- **Ties** in $f$ matter on grids; break them towards larger $g$.
- **Pattern databases** (Culberson and Schaeffer, 1998) store exact costs for simplified versions of a puzzle, giving strong admissible heuristics.

**Debugging.** If the path is not the cheapest, find a place where $h$ exceeds the true remaining cost. Test by running with $h = 0$ and comparing answers.

?? What does a consistent heuristic guarantee?
- That the heuristic equals the true cost.
- *That the first time a state is taken from the frontier, its cost is already the cheapest.
- That no memory is used.
- That the search never ends.
>> Consistency means f never decreases along a path, so costs are final when states are expanded.

## 5
**Origins.** Hart, Nilsson and Raphael (1968) introduced A\* and proved it optimal with an admissible heuristic; Pearl's book *Heuristics* (1984) set out the theory of how heuristics are found, including by relaxing a problem's rules. Korf (1985) created IDA* to save memory.

**Preprocessing.** Goldberg and Harrelson (2005) used landmarks and the triangle inequality to make A\* much faster on road networks. Contraction hierarchies (Geisberger and colleagues, 2008) go further and answer continent-sized queries in a fraction of a second ([[routing-engines]]).

**Learned heuristics.** A trained model can estimate the cost to go. Agostinelli and colleagues (2019) trained a neural network with reinforcement learning to guide a search for solving the Rubik's Cube, solving every test case, usually along a shortest or near-shortest path. Yonetani and colleagues (2021) proposed Neural A\*, which learns from example paths to guide A\* on maps. A learned heuristic may overestimate, so it can lose the optimality guarantee, which is a trade made on purpose.

**AI planning.** Domain-independent planners compute heuristics automatically from a problem's description, for instance by ignoring some conditions, and use A\*-like search. The same recipe, guide search with an estimate of what is left, appears in game-playing programs ([[mcts]]) and in language-model agents that score partial plans ([[planning]]).

**Open questions.**

- How to learn heuristics that are accurate and also come with a guarantee.
- How to use a learned estimate that may be wrong without losing the benefits of optimal search.
- How to handle costs that change while you search, such as traffic.

?? What risk comes with a learned heuristic that can overestimate?
- The search becomes slower than random.
- *The optimality guarantee of A\* may be lost, so the route found may not be the cheapest.
- It cannot be computed.
- It always finds the cheapest route.
>> Admissibility is what guarantees optimal answers, and learned estimates need not respect it.

@@ local-search
say: Hill climbing improves one solution by trying small changes and keeping the better ones, which is simple and fast but can stop on a local peak that is not the best.
mixup: Hill climbing does not explore many possibilities or remember the path it took. It keeps only the current solution and its neighbours, which is why it uses almost no memory, and also why it can get stuck: a local peak looks like the top from where it stands.
real: In the early 1990s, Mark Johnston and colleagues at the Space Telescope Science Institute used a local-search method called min-conflicts to schedule observations for the Hubble Space Telescope: start with a complete schedule that has clashes, then repeatedly move one observation to reduce the number of clashes. Minton, Johnston, Philips and Laird (1992) described the method, and on the n-queens puzzle they reported that it beat traditional backtracking by orders of magnitude.

## 1
Imagine you are on a hill in thick fog. You cannot see the top. All you can feel is the slope under your feet. So you do the sensible thing: take a step in whichever direction goes up, and repeat. When every direction goes down, you stop. You are at the top, or at least a top.

That is **hill climbing**, and computers use it to improve things. Start with any answer, even a bad one: a timetable with some clashes, a layout of parts on a chip. Make one small change, such as moving one lesson to another slot. If the answer got better, keep it. If not, undo it. Repeat until no small change helps.

The catch is the fog. Standing on a small hill, you cannot tell that a much taller mountain lies across the valley. You can end up proud of a small peak. This is called a **local peak**, or local optimum.

?? Why can hill climbing stop at an answer that is not the best?
- It runs out of paper.
- *It only makes small improving changes, so it can reach a peak whose neighbours are all worse, even though a higher one exists elsewhere.
- It never makes any changes.
- It only works at night.
>> A local peak is the best among its neighbours, not the best overall.

## 2
**Local search** (hill climbing is its simplest form) improves a single complete solution by moving to a better **neighbour**, where a neighbour is the result of a small change. Each possible solution has a **score** (the thing to maximise) or a **cost** (the thing to minimise).

The loop:

1. Start with any solution.
2. Look at its neighbours and score them.
3. Move to a better one (the best, or the first found).
4. Stop when no neighbour is better.

**Where you meet it.** Timetabling, delivery planning, circuit layout, packing, and tuning the settings of a system all use local search. Training a neural network by [[gradient-descent|gradient descent]] is local search in a continuous space: take a small step downhill and repeat.

**What it is not.** It is not [[search]] in the sense of exploring paths from a start to a goal. It does not care how you got to a solution, only how good the solution is, so it keeps no paths and uses almost no memory. And it does not guarantee the best answer.

**How to think about it.** Picture a landscape of all possible solutions, with height as quality. Hill climbing walks uphill. Its strengths are simplicity, speed and tiny memory, so it can handle problems far too big for systematic search ([[search-limits]]). Its weakness is that it can be stopped by **local peaks**, flat **plateaus** where no neighbour is better, and thin **ridges** that need a combined change. The fixes all let it sometimes move without improving: restarts from new random points, sideways moves, or accepting worse moves occasionally, as [[annealing|simulated annealing]] does.

?? What is a plateau in local search?
- A very high peak.
- *A flat region where neighbours score the same, so no move looks better.
- The best answer.
- A kind of memory.
>> On a plateau the search has no uphill direction to follow.

## 3
**Climbing by hand.** A strip of nine positions, 0 to 8, with these scores (higher is better):

| Position | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| Score | 1 | 3 | 5 | 4 | 2 | 4 | 7 | 9 | 6 |

Neighbours of a position are the places one step left and right.

**Start at 0 (score 1).** Neighbour 1 has score 3, which is better, so move. From 1, neighbour 2 has 5: move. From 2 (score 5), the neighbours are 1 (score 3) and 3 (score 4). Both are worse. **Stop at 2 with score 5.** This is a local peak.

**Start at 4 (score 2).** Neighbours 3 and 5 both have 4. Pick 5. From 5, neighbours are 4 (score 2) and 6 (score 7): move to 6. From 6, neighbour 7 has 9: move. From 7, neighbours are 6 (7) and 8 (6): stop at 7 with score **9**, the true best.

Same method, two different answers, only because of the starting point.

**Random restarts.** Run it from several random starts and keep the best. With these nine positions, starting at 0, 1, 2 or 3 leads to the peak at 2 (a score of 5). Starting at 4 can go either way, and starting at 5 to 8 leads to the peak at 7. So about half of random starts find the best answer, and a handful of restarts almost surely will.

**A cost example: min-conflicts.** For a puzzle such as placing queens so that none attack each other, start with every queen placed, count the attacks, then repeatedly pick a queen that is attacked and move it within its row to the spot with fewest attacks.

?? Starting from position 0 in the table, where does hill climbing stop?
- At position 7, the highest score.
- *At position 2, a local peak with score 5.
- At position 8.
- It never stops.
>> Both neighbours of position 2 score lower, so there is no uphill move.

## 4
A general hill climber with random restarts:

```python
import random

def hill_climb(start, neighbours, score, max_steps=10_000):
    x = start
    for _ in range(max_steps):
        better = [y for y in neighbours(x) if score(y) > score(x)]
        if not better:
            return x                       # local peak
        x = max(better, key=score)         # steepest ascent
    return x

def restarts(random_solution, neighbours, score, n=50):
    return max((hill_climb(random_solution(), neighbours, score) for _ in range(n)),
               key=score)
```

**Variants.**

| Variant | Idea | Effect |
|---|---|---|
| Steepest ascent | Take the best neighbour | Slower per step, fewer steps |
| First choice | Take the first better one | Good when there are many neighbours |
| Stochastic | Choose randomly among improvements | Less predictable |
| Sideways moves | Allow equal-score moves, with a limit | Crosses plateaus |
| Random restarts | Start again from random places | Simple, strong baseline |
| Tabu search | Remember recent moves and ban undoing them | Avoids cycling |
| Large neighbourhood search | Destroy and rebuild part of the solution | Escapes peaks (Shaw, 1998) |
| Simulated annealing | Accept some worse moves | See [[annealing]] |

**Design choices that decide success.**

- **The neighbourhood.** Too small and you get stuck; too large and each step is slow. For routes, swapping two stops, or reversing a section (the 2-opt move, Croes, 1958), are classic.
- **The score.** Include penalties for rule-breaking so that partly wrong solutions can be compared.
- **Incremental scoring.** Recompute only what a move changes, which can make it thousands of times faster.

**Famous results.** GSAT (Selman, Levesque and Mitchell, 1992) solved hard logic puzzles with local search far beyond what systematic methods then managed ([[sat]]). Hoos and Stützle's book (2004) is the standard reference.

**Debugging.** Track the best score against steps. A curve that flattens early means a local peak; a curve that wobbles means your scoring is noisy or your moves are too large.

?? What do random restarts fix, and what do they not?
- They fix everything.
- *They give several chances to land on a higher peak, but they do not guarantee finding the best one.
- They remove the need for a score.
- They make each step faster.
>> Restarts raise the odds of a good peak without proving optimality.

## 5
**Where it came from and where it went.** Local search was in use for the travelling salesman problem from the 1950s (Croes, 1958), and Lin and Kernighan (1973) built a powerful deeper-move method that is still the basis of the best heuristic solvers. Min-conflicts and GSAT in the early 1990s showed that very simple local search can beat sophisticated systematic methods on large constraint and logic problems ([[csp]]).

**The link to learning.** Gradient descent is local search with a notion of slope. The loss landscapes of large neural networks have many local minima and saddle points, yet simple descent works surprisingly well, a puzzle that is still being studied ([[loss-landscape]]).

**Search guided by language models.** Romera-Paredes and colleagues (2024) described FunSearch, in which a language model proposes changes to computer programs and an evolutionary loop keeps the highest-scoring ones, in effect a local search where the "neighbours" are written by a language model. It found larger sets than were previously known for a well-studied maths problem (the cap set problem). Related work applies learned models to choose which part of a solution to destroy and rebuild.

**Theory.** Local search has hardness limits of its own. Some problems are "PLS-complete": finding even a local optimum can be as hard as any problem in a large class (Johnson, Papadimitriou and Yannakakis, 1988). So even settling for a local peak is not always easy.

**Open questions.**

- When and why does simple local search work well on real problems, when the worst case is bad?
- How to combine learned models with local search while keeping the speed and the guarantees of the classical methods.
- How to choose neighbourhoods automatically.

?? What did FunSearch use a language model for?
- To score every candidate exactly.
- *To propose new versions of programs, which an evolutionary loop then kept or discarded by score.
- To replace the scoring function.
- To remove the need for any search.
>> The language model generated candidates, and automatic scoring decided which survived.

@@ annealing
say: Simulated annealing is hill climbing that sometimes accepts a worse move, less and less often as it cools, so it can climb out of small peaks and still settle on a good answer.
mixup: It is not random wandering, and it does not guarantee the best answer in practice. Early on it moves freely, like hot metal; as the "temperature" falls it becomes more selective. The cooling schedule matters a great deal: cool too fast and it freezes in a poor spot, and cool very slowly and it takes too long.
real: In 1983 Scott Kirkpatrick, Daniel Gelatt and Mario Vecchi, working at IBM, published "Optimization by simulated annealing" in the journal Science. They borrowed a method from physics for simulating how a hot material settles as it cools, and used it to arrange the components of computer chips, a problem with far too many arrangements to try them all. Vlado Cerny published the same idea independently in 1985.

## 1
Blacksmiths know a trick. When a metal is heated until it glows, its tiny grains move about freely. If you cool it slowly, the grains settle into a neat, strong arrangement. If you plunge it into cold water, they freeze in a messy one, and the metal is brittle. Slow cooling finds a better arrangement.

Now think of a hiker in fog looking for the highest hill, who only ever walks uphill. That hiker gets stuck on the first small hill. A better plan: at the start, be *reckless*. Accept steps downhill now and then, so you can cross valleys. As time goes by, grow more careful, and take fewer downhill steps, until at the end you only go up.

That is **simulated annealing**. The "temperature" says how reckless to be. It starts high and is lowered slowly, and the search settles into a good answer.

?? Why does simulated annealing sometimes accept a worse move?
- By mistake.
- *So that it can cross valleys and escape small peaks that would trap a plain hill climber.
- Because it cannot tell which is better.
- To make the answer worse.
>> Occasional downhill steps let it reach higher hills that are separated by dips.

## 2
**Simulated annealing** is [[local-search|hill climbing]] with a rule that allows worse moves. At each step it picks a random neighbour and compares the change in cost, $\Delta$ (new cost minus old cost, when we want a low cost).

- If $\Delta \le 0$ (better or equal), always accept.
- If $\Delta > 0$ (worse), accept with probability $e^{-\Delta / T}$.

Here $T$ is the **temperature**. A bad move is accepted more easily when $T$ is high or $\Delta$ is small. Over time $T$ is lowered, the **cooling schedule**, until the search behaves like plain hill climbing.

**Where you meet it.** Chip layout, timetabling, vehicle routing, protein modelling and many design tasks, wherever a big, bumpy landscape defeats plain hill climbing.

**What it is not.** It is not a different problem from hill climbing but a cure for its main weakness. It is not guaranteed to find the best answer within any practical time, and it is not "random search", since the probability rule steers it.

**How to think about it.** Two ideas you already know combine here. Hill climbing gives the moves. [[probability]] gives the rule for accepting a bad one. The temperature sets the balance between **exploring** (high $T$, anything goes) and **exploiting** (low $T$, only improvements). It is the same trade-off that appears in [[bandits]] and in sampling text from a language model with a temperature ([[sampling]]), and the rule is the Metropolis rule from physics, which links it to [[mcmc|Markov chain Monte Carlo]]. Quantum annealing hardware tries to do the same job physically ([[quantum-annealing]]).

?? What happens to the chance of accepting a worse move as the temperature falls?
- It rises.
- *It falls, so the search becomes more like plain hill climbing.
- It stays fixed.
- It becomes random.
>> The acceptance chance e^(-Δ/T) shrinks as T gets smaller.

## 3
**The acceptance rule by hand.** We want a *low* cost. Nine positions, cost shown:

| Position | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| Cost | 9 | 7 | 5 | 6 | 8 | 6 | 3 | 1 | 4 |

Position 2 (cost 5) is a local minimum. The best is position 7 (cost 1). To get from 2 to 7 the search must go uphill over the bump at position 4 (cost 8).

**Chance of accepting a worse move**, $e^{-\Delta/T}$:

| $\Delta$ | $T = 2$ | $T = 1$ | $T = 0.5$ |
|---|---|---|---|
| 1 | 0.61 | 0.37 | 0.14 |
| 2 | 0.37 | 0.14 | 0.02 |
| 4 | 0.14 | 0.02 | 0.0003 |

(Using $e^{-0.5} \approx 0.61$, $e^{-1} \approx 0.37$, $e^{-2} \approx 0.14$, $e^{-4} \approx 0.02$, $e^{-8} \approx 0.0003$.)

**A possible journey.** At $T = 2$, from position 2: a move to 3 has $\Delta = 1$, accepted with chance 0.61. From 3, a move to 4 has $\Delta = 2$, accepted with chance 0.37. From 4, a move to 5 has $\Delta = -2$, always accepted. From 5, a move to 6 ($\Delta = -3$) and 7 ($\Delta = -2$) are always accepted. At $T = 0.5$ the same two uphill steps would have chances 0.14 and 0.02, so crossing the bump would almost never happen. That is why it starts hot.

**The cooling schedule.** A common choice is geometric: multiply $T$ by 0.95 every step (or every few hundred moves). Starting at $T = 2$: after 14 steps $T \approx 1.0$ (since $0.95^{14} \approx 0.49$), and after 28 steps $T \approx 0.5$.

?? At T = 1, about how likely is it to accept a move that makes the cost worse by 2?
- 100%
- 61%
- *About 14%
- About 0.03%
>> e^(-2/1) = e^(-2) is about 0.14.

## 4
Simulated annealing in a few lines:

```python
import math, random

def anneal(x, cost, neighbour, T=2.0, cooling=0.995, steps=50_000):
    best, best_cost = x, cost(x)
    current_cost = best_cost
    for _ in range(steps):
        y = neighbour(x)
        d = cost(y) - current_cost
        if d <= 0 or random.random() < math.exp(-d / T):
            x, current_cost = y, current_cost + d
            if current_cost < best_cost:
                best, best_cost = x, current_cost
        T = max(T * cooling, 1e-9)
    return best
```

**Settings that matter.**

- **Starting temperature.** Pick it so that about 50 to 80% of bad moves are accepted at the start. Measure the typical $\Delta$ on random moves and set $T$ near it.
- **Cooling rate.** Slower is better but costs time. Geometric cooling with a factor between 0.9 and 0.999 is typical.
- **Moves per temperature.** Do many moves at each temperature level, so the search can settle before cooling further.
- **Neighbourhood.** Small, local changes usually work better than big ones.
- **Reheating and restarts.** If the search stalls, raise $T$ again.
- **Keep the best seen.** The final state need not be the best state visited, so store the best.

**Theory.** With a cooling schedule of the form $T_k = c / \log(k + 1)$ and a large enough $c$, the method converges to a best solution with probability 1 (Hajek, 1988). That schedule is far too slow to use in practice, so real implementations use faster ones and give up the guarantee.

**Related methods.** Parallel tempering runs several temperatures at once and swaps states between them. Threshold accepting and late acceptance are simpler cousins. For chips, TimberWolf (Sechen and Sangiovanni-Vincentelli, 1985) became a well-known annealing-based placement program.

**Failure modes and debugging.** If the result is no better than hill climbing, the start was too cool. If results vary wildly between runs, it cooled too fast. Plot cost against temperature; a healthy run falls steadily, with the biggest drop around the middle temperatures.

?? Why should the program keep the best solution seen so far?
- Because memory is cheap.
- *The search may wander upwards late in the run, so the final state is not always the best one visited.
- Because the best solution never changes.
- To skip the cooling schedule.
>> Accepting worse moves means the current state can be worse than an earlier one.

## 5
**Physics to optimisation.** Metropolis and colleagues (1953) introduced the acceptance rule for simulating a material at a given temperature. Kirkpatrick, Gelatt and Vecchi (1983) saw that cost could play the role of energy and the search could play the role of cooling; Cerny (1985) found the idea independently. The Boltzmann machine (Ackley, Hinton and Sejnowski, 1985) put the same principle into a neural network, so a trained network could be sampled by annealing.

**Theory.** Hajek (1988) gave the condition on cooling that guarantees convergence: the constant must be at least the depth of the deepest local valley that is not the global best. That is a sharp description of why hard landscapes need slow cooling.

**Quantum annealing.** Kadowaki and Nishimori (1998) proposed using quantum tunnelling, not heat, to cross barriers. D-Wave has built annealing hardware, and there has been a long argument over whether it beats well-tuned classical methods. Evidence so far for a clear, general quantum speed-up is limited and contested ([[quantum-annealing]], [[quantum-advantage]]).

**In modern machine learning.** Temperature appears in sampling and in the "tempering" used in sampling methods for Bayesian models ([[mcmc]]). Learned optimisers and neural solvers for routing and layout are often compared against annealing as a strong, simple baseline, and they are not always better.

**Open questions.**

- How to set cooling schedules automatically for each problem.
- Whether quantum hardware can beat the best classical annealing on useful problems.
- Why the method works so well on some real landscapes, when worst-case results say it should not.

?? What did Hajek (1988) show?
- That annealing is useless.
- *Slow enough logarithmic cooling guarantees convergence to a best solution, with the constant tied to the deepest non-best valley.
- That temperature is not needed.
- That annealing always finds the answer in a few steps.
>> The guarantee exists but needs cooling too slow for practical use.

@@ alpha-beta
say: Alpha-beta pruning skips moves that cannot change the outcome of a game search, so the same effort looks about twice as deep, with exactly the same answer.
mixup: Pruning does not guess or cut corners on the answer. Alpha-beta returns exactly what a full search would return; it only avoids work that provably cannot matter. It does depend on ordering, though: if good moves are tried first it saves a great deal, and if bad moves come first it saves little.
real: In May 1997 IBM's chess computer Deep Blue beat the world champion Garry Kasparov in a six-game match, the first time a computer won a match against a reigning world champion under standard conditions. Deep Blue examined about 200 million positions per second, and its search used alpha-beta pruning to avoid looking at moves that could not affect its choice.
 
## 1
Imagine you are choosing a restaurant for a group, and you will pick whichever has the best worst dish. You have already found a place where the worst dish is decent, a 6 out of 10. Now you look at a second restaurant. The first dish you check is awful, a 2. You stop right there. It does not matter whether the other dishes are lovely: the worst dish here is already no better than 2, which is below the 6 you have in hand. There is no point reading the rest of the menu.

That is the idea behind **alpha-beta pruning**. In a game, you often realise that an option is already worse than one you have in hand, and you can drop it without examining everything about it. Dropping it saves effort, and it can never change the final answer.

In a game like chess, each saved branch is a whole tree of possible futures that you never need to look at.

?? Why is it safe to stop looking at the second restaurant after the awful first dish?
- Because the other dishes must be bad too.
- *Its worst dish is already no better than 2, so it cannot beat the 6 you already have.
- Because you ran out of time.
- Because the first dish decides everything.
>> One bad result is enough to rule it out, whatever follows.

## 2
**Alpha-beta pruning** is a way of speeding up **minimax** search for two-player games ([[game-search]]). Minimax assumes you will pick the move that is best for you, and your opponent will answer with the move that is worst for you. It scores positions by looking ahead several moves.

Alpha-beta keeps two numbers while it searches:

- **alpha**: the best score you are already guaranteed (the highest you can force so far),
- **beta**: the best score your opponent is already guaranteed (the lowest they can force so far).

When a branch cannot improve on those guarantees, because one side would never allow it, the search **cuts off** the rest of that branch.

**Where you meet it.** Classic chess, draughts and Othello programs, and engines for many other board games, are built on it.

**What it is not.**

- It is not an approximation. It gives exactly the same move as full minimax.
- It is not learning. It is a pure saving of work.
- It does not search wider or deeper by itself. It only makes the same search cheaper, which you can then spend on looking deeper.

**How to think about it.** The saving depends on **move ordering**. If the best moves are tried first, almost everything else is cut, and the work falls from roughly $b^d$ positions to about $b^{d/2}$: in effect, twice the depth for the same effort. If the worst moves come first, nothing is cut. So engines spend effort on ordering (captures first, then moves that worked before). Alpha-beta is minimax plus bookkeeping; it needs only a scoring function and a list of moves. In recent years the strongest engines have combined it with learned scores ([[mcts]]).

?? What does move ordering do for alpha-beta pruning?
- It changes the answer.
- *Trying good moves first lets many more branches be cut off.
- It removes the need for a scoring function.
- It makes the game fair.
>> Good early moves set tight limits that rule out the rest.

## 3
**One search by hand.** You are MAX and choose among three moves. After each, the opponent (MIN) picks one of two replies. Scores are good for you when high:

| Your move | Opponent's replies (scores) |
|---|---|
| Move 1 | 3, 5 |
| Move 2 | 2, 9 |
| Move 3 | 4, 1 |

**Plain minimax.** MIN picks the lower score in each row: 3, 2, 1. MAX picks the highest, 3, so Move 1. This looked at all six scores.

**With alpha-beta.**

1. Move 1: look at 3, then 5. MIN would choose 3. So Move 1 is worth 3, and **alpha becomes 3**: you are guaranteed at least 3.
2. Move 2: look at 2. MIN can already get 2, which is below your 3. Whatever the other reply is (9, or anything), MIN can choose 2 or lower. **Cut off**: the 9 is never examined. Move 2 is no better than 2.
3. Move 3: look at 4. MIN could pick 4, which is not yet below 3, so go on. Look at 1. MIN picks 1. Move 3 is worth 1.

The answer is Move 1 with value 3, the same as minimax, from five looks instead of six.

**The saving grows with depth.** In chess there are about 35 legal moves in a typical position. Searching 10 plies deep with no pruning means about $35^{10} \approx 2.8 \times 10^{15}$ positions. With perfect ordering, alpha-beta needs about $35^{5} \approx 5.3 \times 10^{7}$ (the square root), which a computer can do in a moment.

**Check the cut.** If the hidden score had been 100 instead of 9, the answer would still be 3, because MIN would still choose 2. That is why the cut is safe.

?? In the example, why was the score 9 under Move 2 never examined?
- It was too large.
- *MIN could already get 2 there, below the 3 MAX was guaranteed elsewhere, so the other reply cannot matter.
- It was a mistake in the table.
- Alpha-beta never examines the last move.
>> A cut-off occurs when one side already has a better option elsewhere.

## 4
The standard recursive form:

```python
INF = float("inf")

def alphabeta(state, depth, alpha, beta, maximising):
    if depth == 0 or is_terminal(state):
        return evaluate(state)
    if maximising:
        value = -INF
        for child in ordered_moves(state):
            value = max(value, alphabeta(child, depth - 1, alpha, beta, False))
            alpha = max(alpha, value)
            if alpha >= beta:        # MIN already has a better option elsewhere
                break
        return value
    value = INF
    for child in ordered_moves(state):
        value = min(value, alphabeta(child, depth - 1, alpha, beta, True))
        beta = min(beta, value)
        if alpha >= beta:            # MAX already has a better option elsewhere
            break
    return value
```

Call it with `alpha = -INF` and `beta = INF` at the root.

**What strong engines add.**

- **Move ordering**: captures first, "killer" moves that caused cut-offs at the same depth, and the history heuristic (Schaeffer, 1989).
- **Transposition tables**: a hash table of positions already searched, since different move orders reach the same position.
- **Iterative deepening**: search depth 1, 2, 3 and so on, and use each result to order the next. It costs little and gives a move whenever time runs out.
- **Null-window and PVS searches**: test whether a move beats the best so far with a very narrow window, which cuts more.
- **Quiescence search**: extend the search through captures until the position is calm, so the score is not taken in the middle of an exchange.
- **Reductions and pruning heuristics**: search unpromising moves less deeply. These are *not* exact, so they trade a little accuracy for depth.

**Analysis.** Knuth and Moore (1975) analysed alpha-beta and showed the $b^{d/2}$ best case. For random ordering the saving is smaller but still large.

**Debugging.** The classic test: run plain minimax and alpha-beta on the same small positions and compare the values. They must agree. If they do not, check the cut-off condition (`>=` against `>`) and how the window is passed to children.

?? What is a transposition table for?
- Storing opponent names.
- *Remembering positions already searched, because different move orders can reach the same position.
- Translating moves into words.
- Making the opponent weaker.
>> Reusing earlier results avoids searching the same position twice.

## 5
**History.** The idea of minimax search comes from Shannon (1950), who described how a computer might play chess. Alpha-beta was discovered several times in the late 1950s, and its first full analysis is Knuth and Moore (1975). By the 1990s, search programs such as Deep Blue combined alpha-beta with fast hardware and hand-tuned evaluation functions.

**The change in the 2010s.** AlphaZero (Silver and colleagues, 2017) learned to play chess, shogi and Go from the rules alone, using a neural network to guide a Monte Carlo tree search ([[mcts]]). It beat Stockfish, then the leading alpha-beta engine, in a match that attracted debate over the conditions. A reasonable summary is not that alpha-beta died but that learned evaluation changed what it needed to search.

**A hybrid.** In 2020 Stockfish added a small neural network for scoring positions, the NNUE ("efficiently updatable neural network") idea from shogi (Nasu, 2018), and kept its alpha-beta search. The result was a clear gain in strength. Today's strongest engines include both kinds: alpha-beta engines with learned evaluations, and learned-search engines such as Leela Chess Zero.

**Why it matters for AI more widely.** Alpha-beta shows a pattern that returns again and again: spending effort on *which* options to examine matters as much as how fast you examine them. Learned scores that order moves, or decide how deeply to look, are the descendants of move ordering ([[search-limits]]).

**Open questions.**

- How best to combine learned judgement with exact search, and how to give guarantees when the evaluation can be wrong.
- Whether the same ideas help in games with hidden information or many players, where simple minimax does not apply ([[chance-games]]).
- How to use pruning in search over language-model "thoughts", where there is no clean score to cut against.

?? What did Stockfish's NNUE change?
- It removed the alpha-beta search.
- *It added a small neural network for scoring positions while keeping the alpha-beta search.
- It made the engine play randomly.
- It replaced the chessboard.
>> A learned evaluation improved the scores the search relied on.

@@ chance-games
say: In games with dice or hidden cards, the search treats chance as another player whose moves are averaged by probability, and you pick the move with the best average.
mixup: Averaging is not the same as hoping for the best. A good move is judged by its average over all the ways chance could go, and with hidden cards the opponent's behaviour also gives away information, so strong play includes bluffing at the right rate, which a single "best move" cannot capture.
real: In January 2017 a program called Libratus, built by Tuomas Sandholm and Noam Brown at Carnegie Mellon University, played four of the world's top professionals at heads-up no-limit Texas hold'em, a poker game with hidden cards, over about 120,000 hands in 20 days. It finished well ahead of all four. The result was later published in the journal Science (2018) and was a landmark for reasoning with hidden information.

## 1
In chess, both players see the whole board and nothing is left to luck. In backgammon, you roll dice before you move. In poker, you cannot see the other players' cards. Two kinds of uncertainty enter: **luck** and **hidden information**.

How would a machine choose a move in a game of luck? It cannot know the dice. So it asks: "For each way the dice could land, how good would this move turn out? Now average those outcomes, giving common rolls more weight." The move with the best *average* is the one it plays.

If the machine can see all the cards, that works. If cards are hidden, the machine must also ask what it can work out about them. When you raise the bet, others learn something about your cards. A good player knows that, and sometimes bluffs so that the raise does not give the game away.

?? How does a machine choose a move when dice are involved?
- It always picks the first move.
- *It averages how good the move is over every way the dice could land, weighting by how likely each is.
- It guesses the dice.
- It refuses to play.
>> Chance is handled by taking the average over its outcomes.

## 2
**Games of chance** extend game search ([[game-search]]) with **chance nodes**. After you move, a chance node stands for the dice roll or the card drawn, with a probability for each result. The method is **expectiminimax**:

- At your turn: take the move with the highest value.
- At the opponent's turn: assume they take the move with the lowest value for you.
- At a chance node: take the **average**, weighted by probability ([[average|expected value]]).

**Where you meet it.** Backgammon, card games and board games with dice. Real-world planning with uncertain outcomes uses the same pattern ([[mdp]]).

**What it is not.**

- It is not [[probability|guessing probabilities]] from nowhere. The probabilities of dice are known; the work is in averaging over them.
- It does not solve **hidden information** by itself. When the unknown thing is the other player's cards, the opponent's choices carry information and they choose them knowing you will read them. This needs [[game-theory]], where the best play is often a *mixed* strategy, such as bluffing a fixed fraction of the time.

**How to think about it.** Think of it in three layers. Perfect-information games with no luck: minimax ([[alpha-beta]]). Luck but no hidden cards: add averaging. Hidden cards: add reasoning about what the opponent knows and about how your own actions reveal your hand. Each step adds one idea and keeps the one before. Averaging only makes sense if you accept that a good decision can have a bad outcome, as in [[rational-agent|rational agents]]. That is why poker players judge a play by its quality, not by whether it won.

?? What does a chance node do in expectiminimax?
- It picks the best move for you.
- *It takes the probability-weighted average of its possible results.
- It ends the game.
- It picks the worst result.
>> Chance is not an opponent; it is averaged over.

## 3
**Choosing by average.** You can take a sure score of 4, or take a gamble: roll one die. If it shows 5 or 6 you get 12; otherwise you get 2.

Chance of 5 or 6: $2/6 = 1/3$. Chance of 1 to 4: $4/6 = 2/3$.

$$\text{value of gamble} = \tfrac{1}{3} \times 12 + \tfrac{2}{3} \times 2 = 4 + 1.33 = 5.33$$

Since 5.33 is more than 4, the gamble is better on average, even though two times in three it gives you less than the sure thing.

**Two dice.** Many games sum two dice. There are 36 equally likely outcomes:

| Sum | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Ways | 1 | 2 | 3 | 4 | 5 | 6 | 5 | 4 | 3 | 2 | 1 |

A 7 has probability $6/36 = 1/6$; a 12 only $1/36$. Averaging a score over rolls means weighting each sum by its count.

**Why this explodes.** In backgammon there are 21 different dice outcomes, and about 20 legal moves for each. A search that looks ahead $d$ moves multiplies the work by roughly $(21 \times 20)^{d}$ if every move is looked at. This is why chance makes deep search much harder, and why alpha-beta pruning is less effective (it needs exact values, but averaging with unknown branches gives no tight limits).

**Hidden information, by hand.** In a toy card game, you hold the high card with probability 1/2. If you bet and the opponent folds, you win 1. If the opponent calls, you win 2 with the high card, and lose 2 with the low one. If the opponent *always* folds to a bet, you should bet every time. If they always call, you should bet only with the high card. Since they will adapt to whatever you do, the best play mixes the two. That is the new idea hidden cards bring.

?? In the gamble, why is it better than the sure 4?
- It always pays more.
- *Its average, about 5.33, is higher than 4, even though it pays less two times in three.
- It is safer.
- The die is rigged.
>> Expected value weights each result by its probability: 1/3 × 12 + 2/3 × 2 = 5.33.

## 4
**Expectiminimax in code.**

```python
def expectiminimax(state, depth):
    kind = node_type(state)                  # "max", "min" or "chance"
    if depth == 0 or is_terminal(state):
        return evaluate(state)
    if kind == "max":
        return max(expectiminimax(s, depth - 1) for s in moves(state))
    if kind == "min":
        return min(expectiminimax(s, depth - 1) for s in moves(state))
    return sum(p * expectiminimax(s, depth - 1) for s, p in outcomes(state))
```

**Practical issues.**

- **Scale of the evaluation matters.** In minimax only the order of scores matters; with averaging, their *values* matter, so a bad scale gives wrong choices.
- **Sampling.** Instead of averaging over every roll, sample a handful and average (Monte Carlo evaluation), or roll out the game with a fast policy.
- **Learning the evaluation.** Tesauro's TD-Gammon (1992 to 1995) learned a backgammon evaluation by playing itself and learning from the difference between successive predictions ([[td-learning]]), reaching near the level of the best human players. This was an early success of reinforcement learning.

**Hidden-information games** are handled differently. The unit of decision is the **information set**: all situations you cannot tell apart. Methods:

| Method | Idea |
|---|---|
| Counterfactual regret minimisation (Zinkevich and colleagues, 2007) | Play many rounds against yourself, track what you regret not doing, and shift towards it. The average strategy approaches an equilibrium. |
| Abstraction | Group similar hands together to shrink the game |
| Real-time re-solving | Re-compute the strategy for the part of the game you are in (DeepStack, Moravcik and colleagues, 2017; Libratus) |
| Search over beliefs | Search over what you think the opponent might hold |

**Failure modes.** Averaging over too few samples gives noisy choices. Opponent models that are too sure of themselves are exploited. Abstractions that merge hands that differ in an important way give weaknesses an opponent can find.

?? Why is alpha-beta pruning less effective in games with chance?
- Dice are random so nothing can be computed.
- *Averaging needs the exact values of the branches, so it is harder to prove that a branch can be skipped.
- Alpha-beta only works on card games.
- Chance nodes are always cut.
>> Without tight bounds on each branch, pruning is limited.

## 5
**Perfect information with luck.** Tesauro's TD-Gammon (1995) showed that a neural network trained by self-play could evaluate backgammon positions about as well as top humans, and it influenced the theory of reinforcement learning ([[td-learning]], [[deep-rl]]).

**Poker.** Bowling and colleagues (2015) essentially solved heads-up *limit* hold'em with their program Cepheus. No-limit poker is far larger, and was cracked by DeepStack (Moravcik and colleagues, 2017) and Libratus (Brown and Sandholm, 2017, published 2018). Pluribus (Brown and Sandholm, 2019) beat top professionals in six-player poker, where the two-player theory gives no guarantees but the method still worked in practice.

**Language and negotiation.** Meta's Cicero (2022) played the negotiation game Diplomacy at a strong human level by combining a language model that talks to other players with a planning system that models what each is likely to do. Diplomacy has hidden intentions and no luck, but the lessons overlap: reasoning about what others know and want, and how your words reveal your plans.

**What the research suggests.** Real negotiation and security problems have hidden information, so agents that handle it, by bluffing in a balanced way and by reasoning about beliefs, matter more than agents that only calculate in open games ([[game-theory]], [[multi-agent]]).

**Open questions.**

- Extending guarantees from two-player zero-sum games to many players, cooperation and communication.
- Learning opponent models safely, so an agent can exploit weak opponents without becoming exploitable.
- Combining language models with equilibrium reasoning in open-ended, real-world bargaining.

?? What was notable about Libratus's 2017 match?
- It was played with real money against amateurs.
- *It beat four top professionals at no-limit hold'em, a game with hidden cards.
- It was played at chess.
- It used no randomness.
>> Reasoning under hidden information at no-limit poker had been out of reach before.

@@ backtracking
say: Backtracking builds a solution one choice at a time and steps back to the last choice the moment a rule is broken, so whole families of doomed attempts are skipped.
mixup: Backtracking is not trying every combination. It is trying choices in order and abandoning a partial attempt as soon as it cannot possibly work. The difference can be enormous: it is what turns billions of combinations into a few thousand steps.
real: The eight queens puzzle asks you to place eight queens on a chessboard so that none attacks another. It was posed in 1848 by the chess composer Max Bezzel, Franz Nauck published solutions in 1850, and the puzzle has 92 solutions in all. Placing eight queens on any eight squares can be done in 4,426,165,368 ways, but a backtracking program builds a solution one row at a time and abandons a row the moment a clash appears, so it finds solutions almost instantly.
 
## 1
You are completing a crossword in pencil. You fill in a word in one corner. A few words later, you find a crossing that does not fit. What do you do? You do not start the puzzle again. You rub out the last word you wrote, and try another word in its place. If that fails too, you rub out the one before, and so on.

**Backtracking** is that habit made into a method. You make choices one at a time. After each choice, you check whether any rule is broken. If so, you step back and change the most recent choice. If it is all right, you carry on. If you reach the end of the puzzle with no rule broken, you have a solution.

The trick is that you never carry on from a position that is already wrong. A single bad choice early on rules out everything that would have followed it, without your having to look at any of it.

?? What do you do in backtracking when a choice breaks a rule?
- Start from the very beginning.
- *Undo the latest choice and try a different one.
- Ignore the rule.
- Stop, with no answer.
>> Stepping back to the last decision avoids exploring everything that depends on a bad choice.

## 2
**Backtracking** solves a [[csp|constraint satisfaction problem]] by depth-first search over partial assignments. You assign values to variables one at a time, and after each assignment you check the constraints. If one is violated, you **undo** the assignment (backtrack) and try the next value; if all values fail, you backtrack further.

**Where you meet it.** Sudoku and crossword solvers, timetabling, puzzles such as the eight queens, parsing, regular-expression matching, and the engine inside [[sat|SAT solvers]].

**What it is not.**

- Not brute force. Brute force builds a complete answer and then checks it. Backtracking checks as it goes, so it abandons huge families of answers early.
- Not a guarantee of speed. In the worst case it still takes exponential time, so how you choose variables and values matters a lot.
- Not the same as [[local-search]]: backtracking builds solutions step by step and can prove there is none, while local search fixes a complete answer and cannot.

**How to think about it.** It is [[bfs-dfs|depth-first search]] where the "goal test" is "no rule broken so far". The key to its power is that a partial answer can be *rejected*, which prunes everything below it. So its strength depends on how early it detects trouble. That points to the two improvements: choose the variable most likely to fail first, and remove impossible values early ([[propagation|constraint propagation]]). Together these turn plain backtracking into the engine of modern solvers.

?? Why is backtracking not the same as brute force?
- It uses less memory.
- *It checks rules after each choice, so it abandons partial attempts instead of building every complete one.
- It never fails.
- It uses randomness.
>> Early rejection removes all the complete attempts that would have grown from a bad start.

## 3
**Four queens by hand.** Place one queen in each row of a 4 by 4 board, so that no two share a column or a diagonal. Write each queen as (row, column).

1. Row 1: try column 1. Queen at (1,1).
2. Row 2: column 1 shares a column; column 2 is diagonal to (1,1). Column 3 works. Queen at (2,3).
3. Row 3: column 1 shares a column with (1,1). Column 2 is diagonal to (2,3). Column 3 shares a column with (2,3). Column 4 is diagonal to (2,3). **No place. Backtrack.**
4. Back in row 2: try column 4. Queen at (2,4).
5. Row 3: column 1 shares a column; column 2 is free of clashes. Queen at (3,2).
6. Row 4: column 1 is in a column with (1,1); column 2 is with (3,2); column 3 is diagonal to (3,2); column 4 is with (2,4). **No place. Backtrack.**
7. Back in row 3: column 3 is diagonal to (2,4); column 4 shares a column with (2,4). Nothing left. **Backtrack again** to row 2: no more columns. **Backtrack to row 1.**
8. Row 1: try column 2. Queen at (1,2).
9. Row 2: column 4 works. Queen at (2,4).
10. Row 3: column 1 works. Queen at (3,1).
11. Row 4: column 3 works. Queen at (4,3).

Solution: (1,2), (2,4), (3,1), (4,3). It took about a dozen steps, and we never looked at the 4 to the power 4, 256, full placements.

**Why it scales.** The saving comes from rejecting early. With 8 queens, choosing any 8 squares of 64 gives 4.4 billion placements; one queen per row gives $8^8 \approx 16.8$ million; backtracking, which also rejects clashes as they appear, explores only a few thousand partial boards.

?? In the walk-through, why did the search backtrack from row 3?
- It ran out of time.
- *Every column in row 3 clashed with a queen already placed, so there was no way to continue.
- The board was too small.
- The first queen was wrong in every case.
>> A dead end means the latest earlier choice must change.

## 4
A compact N-queens solver:

```python
def solve(n, cols=()):
    row = len(cols)
    if row == n:
        return cols                                   # a complete solution
    for c in range(n):
        if all(c != c2 and abs(c - c2) != row - r2    # column and diagonal checks
               for r2, c2 in enumerate(cols)):
            result = solve(n, cols + (c,))            # extend and recurse
            if result is not None:
                return result
    return None                                       # dead end: caller backtracks
```

`solve(4)` returns `(1, 3, 0, 2)`, columns counted from 0, which is the solution above.

**General template.** A backtracking solver has three parts: a way to pick the next variable, a way to order its values, and a way to check constraints.

**The improvements that matter.**

| Improvement | What it does |
|---|---|
| Most-constrained variable first (MRV) | Pick the variable with fewest legal values left; fail early |
| Least-constraining value first | Try the value that rules out fewest options for others |
| Forward checking | After each assignment, remove that value from neighbours' options; backtrack if any is empty |
| Constraint propagation | Go further and propagate ([[propagation]]) |
| Backjumping | On a dead end, jump back to the choice that caused it, not just the last one |
| Clause learning | Record why a dead end happened, so it is never repeated ([[sat]]) |
| Restarts with randomness | Start again from time to time, with learned information, to escape bad early choices |

**Tools.** `python-constraint`, Google OR-Tools CP-SAT, Gecode, MiniZinc as a modelling language, and Prolog, whose execution is built on backtracking. Knuth's Dancing Links (2000) makes exact-cover backtracking, used for Sudoku and pentomino puzzles, very efficient.

**Debugging.** Count the nodes visited. If the count is huge, add forward checking or change the variable order. If a solution is missed, check that every change is *undone* when stepping back; shared mutable state is the usual cause.

?? What does the "most-constrained variable first" rule do?
- Picks the variable at random.
- *Picks the variable with the fewest legal values left, so dead ends are found as early as possible.
- Picks the largest variable.
- Skips variables with constraints.
>> Failing early cuts the largest part of the tree.

## 5
**Origins.** The term was used by D. H. Lehmer in the 1950s, and Golomb and Baumert (1965) gave a general treatment. Davis, Putnam, Logemann and Loveland (1960 and 1962) used backtracking for logic formulas, the DPLL procedure that grew into today's SAT solvers.

**From backtracking to learning.** Modern conflict-driven clause learning (Marques-Silva and Sakallah, 1996; Moskewicz and colleagues, 2001) turns each dead end into a new rule, so a solver never makes the same mistake twice. That change is what moved SAT solving from toy problems to millions of variables ([[sat]]).

**Backtracking in AI agents.** An agent that plans or reasons in several steps has to recover when a step fails: a tool call errors, a plan turns out impossible, a chain of thought reaches a contradiction. Yao and colleagues (2023) built this into reasoning with "Tree of Thoughts", which explores alternatives and returns to an earlier step when one fails. Shinn and colleagues (2023) proposed Reflexion, in which an agent writes down what went wrong and tries again with that note. Gandhi and colleagues (2024) trained language models on written-out search traces, including dead ends and backtracking, for the puzzle game Countdown, and found that models trained this way solved more problems than ones trained only on correct solutions. Reliable agents need a way to go back, undo and try another route ([[agent-loop]], [[self-correction]]).

**Hard limits.** Some problems need exponential time in the worst case unless a famous open question in computer science is settled the other way ([[complexity]]), so backtracking will always need good heuristics.

**Open questions.**

- How an agent should decide when to abandon a path and where to return to.
- How to learn good variable and value orderings from experience.
- How to make models that explore and recover as well as classical solvers, without needing millions of examples.

?? What did conflict-driven clause learning add to backtracking?
- Randomness only.
- *It records the reason for each dead end as a new rule, so the same mistake is never repeated.
- It removed the need for constraints.
- It made backtracking impossible.
>> Learned clauses prune the search permanently.

@@ propagation
say: Constraint propagation uses each rule to cross off values that cannot be part of any solution, often shrinking a puzzle to its answer before any guessing starts.
mixup: Propagation is not guessing and not a complete method on its own. It only removes values that are provably impossible. Sometimes that finishes the puzzle; often it stalls and a search must take over, but the search then has a much smaller problem.
real: In 1975 David Waltz showed how a computer could understand line drawings of blocks. Each line junction has only a few possible meanings, and neighbouring junctions share lines, so ruling out the meanings that clash spreads from junction to junction until almost everything is decided. In 2006 Peter Norvig used the same idea in a short Sudoku solver, which crosses off impossible digits and searches only when that stalls.
 
## 1
You are working a Sudoku. In one row, the numbers 1 to 8 are already in place and one square is empty. You do not need to guess. The missing number must be 9.

Now look at a harder square. Its row has a 5, its column has a 2 and a 7, and its box has a 1, a 4 and a 9. So the square cannot hold any of those. You cross each from its list of possibilities. Perhaps that leaves only a 3. Fill it in. That 3 now rules out 3 in the whole row, column and box, which may leave another square with only one possibility. Fill that in, and so on, like a row of dominoes.

This is **constraint propagation**: use each rule to remove possibilities that cannot be true, and let each removal trigger others. You solve a lot of the puzzle without a single guess.

?? What does constraint propagation do?
- Guesses values at random.
- *Crosses off values that break a rule, and lets each removal rule out more.
- Writes new rules.
- Counts the number of solutions.
>> Removing impossible values can cascade through the puzzle.

## 2
**Constraint propagation** works on a [[csp|constraint satisfaction problem]]: variables, each with a **domain** of allowed values, and constraints that link variables. Propagation repeatedly applies the constraints to *shrink the domains*, deleting any value that cannot appear in any solution.

**Where you meet it.** Sudoku and timetabling programs, configuration tools (can this car have this engine with that gearbox?), scheduling, and the first thing every solver does before it searches.

**What it is not.**

- Not a guess. It only removes a value when it can prove that no solution uses it.
- Not always enough. It may leave several values in some domains. Then a search ([[backtracking]]) picks one and propagates again.
- Not the same as searching. Search tries things and undoes them; propagation only deduces.

**How to think about it.** There are three levels of effort. At the lowest, you check a rule only once a variable is fully set (the plain backtracking of the previous idea). In the middle, **forward checking** removes values from neighbours whenever a variable is set. At the highest, **arc consistency** guarantees that for every remaining value of one variable, each connected variable still has some value that goes with it. More propagation costs more per step but saves far more search. The mix is the art of solvers. The idea has a famous descendant in [[sat|SAT solvers]], whose *unit propagation* is the same thing for logic clauses: a clause with one live choice forces that choice.

?? How does propagation relate to backtracking search?
- They are the same thing.
- *Propagation deduces what must be true; search then guesses only when deduction stalls.
- Propagation replaces search forever.
- Search comes before propagation and cannot use it.
>> Used together, deduction shrinks the space the search must explore.

## 3
**Propagation by hand.** Three variables $A$, $B$ and $C$, each can be 1, 2 or 3. The rules: $A < B$ and $B < C$.

Start: $A \in \{1,2,3\}$, $B \in \{1,2,3\}$, $C \in \{1,2,3\}$.

1. From $A < B$: $A$ must be smaller than some value of $B$, so $A \neq 3$. And $B$ must be larger than some $A$, so $B \neq 1$. Now $A \in \{1,2\}$, $B \in \{2,3\}$.
2. From $B < C$: $B$ must be below some $C$, so $B \neq 3$. And $C$ must exceed some $B$, so $C \neq 1$. Now $B \in \{2\}$, $C \in \{2,3\}$.
3. $B$ changed, so look at $A < B$ again: $A < 2$ gives $A \in \{1\}$. And $B < C$ again: $C > 2$ gives $C \in \{3\}$.

Result: $A = 1$, $B = 2$, $C = 3$. **Solved with no guessing.**

**A case where it stalls.** Make three variables each in $\{1, 2\}$ with the rule "all different". Pairwise checks leave every domain at $\{1,2\}$, but there are only two values for three variables, so no solution exists. The check "all different" looks at pairs, so it sees nothing wrong. A stronger rule that looks at the whole group (see below) sees at once that three variables need three values.

**Sudoku-style rules.**

- **Naked single**: a square with one candidate left gets that value.
- **Hidden single**: if a digit can only go in one square of a row, it goes there.
- **Peers**: setting a square removes that digit from its row, column and box.

Norvig's solver uses just the first and third plus a little search.

?? In the A, B, C example, what does the rule B < C do after B has been reduced?
- It makes C equal to B.
- *It removes values from C that are not above some remaining B, so C becomes 3.
- It adds new values to B.
- It does nothing.
>> With B equal to 2, C must be greater than 2, so only 3 is left.

## 4
The classic algorithm is **AC-3** (Mackworth, 1977): keep a queue of constraint arcs, and revise domains until nothing changes.

```python
from collections import deque

def revise(domains, ok, x, y):
    removed = False
    for vx in list(domains[x]):
        if not any(ok(vx, vy) for vy in domains[y]):   # no partner value in y
            domains[x].remove(vx)
            removed = True
    return removed

def ac3(domains, arcs):
    """arcs: dict (x, y) -> ok(vx, vy); include both directions of each constraint."""
    queue = deque(arcs)
    while queue:
        x, y = queue.popleft()
        if revise(domains, arcs[(x, y)], x, y):
            if not domains[x]:
                return False                      # a domain emptied: no solution
            queue.extend((a, b) for (a, b) in arcs if b == x and a != y)
    return True
```

For $A < B$ you would add the arc `("A","B")` with `lambda a, b: a < b` and the arc `("B","A")` with `lambda b, a: a < b`.

**Strength levels.**

| Level | Guarantee | Cost |
|---|---|---|
| Forward checking | Neighbours of a set variable stay consistent | Very cheap |
| Arc consistency (AC-3, AC-4) | Every value has a partner in each neighbour | Moderate |
| Path consistency | Consistent over pairs of variables | High |
| Global constraints | Special algorithms for common patterns | Specialised |

**Global constraints** capture patterns that pairwise rules miss. `AllDifferent` uses matching in a graph to find values that cannot be used (Regin, 1994), which catches the three-variables-two-values trap above. Others: cumulative resources for scheduling, circuit for routes.

**Practical points.** Propagators run again and again, so their speed is critical. Modern solvers combine propagation with clause learning, so that every deduction is remembered with its reason (lazy clause generation: Ohrimenko, Stuckey and Codish, 2009), as in OR-Tools CP-SAT.

**Debugging.** If a solver is slow, check that you are using global constraints where they exist, and print domain sizes after the first propagation; if they barely shrink, your model may need extra redundant constraints that add deductions.

?? Why does an AllDifferent global constraint beat a set of pairwise "not equal" rules?
- It uses less code.
- *It looks at the whole group at once, so it can see that three variables cannot fit into two values.
- It ignores domains.
- It chooses values randomly.
>> Pairwise checks miss counting arguments that a group-level check finds.

## 5
**Origins.** Waltz (1975) filtered the possible interpretations of line drawings; the technique became the foundation of constraint programming. Mackworth (1977) formalised arc consistency, and Regin (1994) found a fast way to propagate AllDifferent. Dechter's book (2003) set out the theory, including the relation between a problem's structure and how hard it is.

**Propagation with learning.** Today's best solvers combine propagation with the clause learning of SAT solvers (Ohrimenko, Stuckey and Codish, 2009). Every deduction carries an explanation, so a failure can be turned into a rule that prevents the same mistake. This hybrid is why constraint solvers handle industrial scheduling and configuration so well ([[solvers]]).

**Propagation in neural form.** Cappart and colleagues (2023) survey how graph neural networks, which pass messages between connected nodes, relate to propagation in combinatorial problems ([[gnn]]). Selsam and colleagues (2019) trained NeuroSAT, a network that passes messages between variables and clauses and learned to predict satisfiability on small formulas, a learned echo of propagation. Such models are not yet reliable on large problems.

**In AI systems.** Language models can state constraints in words but are poor at propagating many of them reliably, which is why systems often hand the constraints to a solver and let the language model only translate ([[verification]], [[scheduling-time]]).

**Open questions.**

- How to choose automatically which propagators to run, and how strongly, for a given problem.
- How to learn propagation rules that are both fast and provably correct.
- How to explain the answer a solver reached in a form a person can follow.

?? What does lazy clause generation add to propagation?
- It removes the domains.
- *It attaches an explanation to each deduction, so failures can be learned from.
- It chooses variables at random.
- It makes propagation optional.
>> Explained deductions let a solver learn from failure, as SAT solvers do.

