@@ retrieval-cues
say: A memory is easier to bring back when the cues around you at recall match the cues that were present when you learned it.
mixup: Forgetting is not always the memory being gone. Often it is still stored but you lack the cue that would reach it, which is why the right hint can make a "forgotten" thing come flooding back.
real: In 1975 Duncan Godden and Alan Baddeley in Britain had divers learn lists of unrelated words either on a beach or under about three metres of water, then recall them either in the same place or the other one. Words learned and recalled in the same setting were remembered clearly better than words carried across, by roughly a third. The cue was the whole surrounding scene, not anything in the words.

## 1
You walk into the kitchen to fetch something and stand there, blank. Annoying. Then you go back to the sofa where you had the thought, and it pops up: the scissors.

Memory works a bit like a huge house full of rooms with no signs on the doors. To find a room you need a hint, something that points the way. The hint can be a smell, a song, a place, a mood, or a few words someone says. When the hint at the moment you want the memory matches the hint that was there when you made it, the door opens easily. When it does not match, you can stand in the hallway for ages.

That is what a **retrieval cue** is: anything that helps lead you back to a stored memory. The kitchen did not have the cue. The sofa did.

?? Why did going back to the sofa help you remember?
- The sofa stores memories better than the kitchen.
- *The sofa matched the setting you were in when you had the thought, so it worked as a cue.
- You are better at remembering when you sit down.
- The memory was deleted in the kitchen and rewritten on the sofa.
>> A matching setting acts as a hint that reaches the stored memory.

## 2
A **retrieval cue** is any piece of information, from the world or from your own head, that helps you find a stored memory. The key idea is the **encoding specificity principle** from Endel Tulving and Donald Thomson (1973): a cue works to the extent that it overlaps with what was stored when you first learned the thing. The more the situation at recall looks like the situation at learning, the better the recall.

The overlap can be of several kinds.

- **Place**: the room, the building, the smell of it.
- **Inner state**: mood, tiredness, even being a little drunk. This is called state-dependent memory.
- **Meaning and words**: a hint like "it starts with B" or "it was the name of a fruit".

**Where you meet it.** Police and psychologists use a method called **context reinstatement**: before a witness describes an event, they are asked to think about the place, what they felt and what they saw. The "cognitive interview" built by Ronald Fisher and Edward Geiselman in the 1980s uses it and tends to bring out more correct details. Students are told to practise in conditions like the exam room.

**What it is not.** It is not a claim that you can only remember things in the room where you learned them. Strong, well-understood knowledge travels with you. Cues matter most for weak, hard-to-find memories, and for free recall with no hints given.

**How to think about it.** A memory has two parts: being stored, and being found. The [[memory-stages]] model has a retrieval step, and cues sit exactly there. Forgetting is often a failure of finding, not of storing. That is also why recognition ("is this the right answer?") is easier than recall ("what is the answer?"): a multiple-choice question hands you cues for free.

?? Which situation gives you the weakest set of retrieval cues?
- Taking a multiple-choice test.
- Being asked a question with a strong hint attached.
- *Being asked to recall a list from scratch in a very different place and mood.
- Seeing the original object again.
>> Free recall with no overlap in setting or state offers almost nothing to match against the stored memory.

## 3
**The Godden and Baddeley design, step by step.** The beauty of this classic experiment is that its logic fits in a two-by-two table.

1. Divers learn a list of words in one of two places: dry land or underwater.
2. Later they are asked to recall the list in one of the two places.
3. That gives four groups: land then land, land then water, water then land, water then water.
4. If place did not matter, all four groups would recall about the same number of words.

The results were roughly like this (average words recalled, from memory of the paper, so treat the figures as approximate):

| Learned | Recalled on land | Recalled underwater |
|---|---|---|
| On land | about 13.5 | about 8.6 |
| Underwater | about 8.4 | about 11.4 |

Read the table down the diagonal. The two matching groups did best (13.5 and 11.4). The two mismatched groups did worse (8.6 and 8.4). Averaging, matched settings gave about 12.5 words and mismatched about 8.5, a gap of roughly a third.

**Why a change of place hurts.** On the encoding specificity view, the memory trace includes bits of the setting. At recall, a matching setting supplies those bits and they pull the trace into view. A mismatched one supplies none.

**The doorway effect.** Gabriel Radvansky and colleagues (2011) found that people forget more after walking through a doorway than after walking the same distance within a room, and explained it as the mind closing the old scene when it files a new "event". Why you forget why you entered a room: your mental scene changed, and the cue of the old scene is gone. Go back and the cue returns.

?? In the Godden and Baddeley results, which pair of groups remembered the most words?
- Learned on land, recalled underwater, and learned underwater, recalled on land.
- *Learned and recalled in the same place, on land or underwater.
- Only the underwater groups.
- All four groups did equally well.
>> The matched groups beat the mismatched ones, which is the signature of context-dependent memory.

## 4
**Under the hood (specialist).**

**Theory.** Tulving's encoding specificity principle says what is stored is the event together with its context, so a cue helps only if it matches that combined trace. Robert Bjork and colleagues' "new theory of disuse" adds a useful distinction: a memory has a *storage strength*, which keeps growing and rarely falls, and a *retrieval strength*, which is how reachable it is right now. Cues raise retrieval strength; they do not change storage strength. The related "outshining" idea says that context matters mostly when no better cue is present: a strong item cue "outshines" the setting.

**How it is measured.** The standard design is a factorial one like the divers' study: manipulate the place, mood or drug state at study and at test, and compare matched against mismatched cells. Steven Smith and Edward Vela (2001) combined many such studies in a meta-analysis and found a reliable but modest benefit of matching. Mentally picturing the old setting can also help, not only physically returning to it. Effects are weaker when the setting was not especially noticeable, and recognition tests often show less benefit than free recall. Contrast conditions are needed too: recognition tests often show no effect because the item itself is a strong cue.

**Known limits.**

- Some context effects fail to replicate. A well-known classroom study found that taking an exam in the learning room gave no clear benefit, and early claims for large place effects have been scaled back.
- State-dependent effects of mood are weaker and less consistent than those of drugs and alcohol.
- Cue matching can be misleading: strong cues also make false memories easier to produce, since a suggestive cue pulls in a wrong detail as readily as a right one ([[eyewitness-memory]], [[reconstructive-memory]]).
- Interference matters as much as cueing: a cue linked to many memories is less useful ("cue overload"), which is the heart of [[forgetting-interference]].

**Practical consequences.** Varied study conditions often help later recall, because the memory ends up tied to many cues rather than one. Spaced and effortful retrieval practice helps for the same reason.

**Where AI meets it.** The match between a cue and a stored item is the basic operation of several AI methods.

- In [[rag]], a question is turned into an [[embedding]] and compared against stored passages ([[vector-db]]) to fetch the ones that match. Here the "cue" is the query, and a bad match means the right memory is stored but never found, which is the same failure as the tip-of-the-tongue state.
- Attention is a [[soft-lookup]]: a query is matched against keys and the matching values are blended. Ramsauer and colleagues (2020) showed the update matches that of a modern Hopfield network, an old model of memory retrieved from a partial cue ([[hopfield-attention]], [[memory-networks]]).
- The analogy is loose. A database has no context that drifts, and it retrieves by an explicit similarity score, while human context is shifting, emotional and rebuilt each time.

?? Why do "outshining" results suggest that a setting matters less when you are given a strong item cue?
- Because settings never affect memory at all.
- *Because a good direct cue already reaches the memory, leaving little for the surrounding context to add.
- Because strong cues erase the memory.
- Because outshining only happens underwater.
>> Context helps most when little else points to the memory.

## 5
**What is settled.** That cues overlapping with the learning episode improve recall is among the most reliable ideas in memory research, and tip-of-the-tongue states, priming and recognition all fit it.

**Landmark works.**

- Tulving and Thomson (1973) showed that people could often recall a word when given a cue that had been present at study, even though they had failed to recognise that same word when it was shown alone. So recall depends on the match to the stored trace, not on how strongly a cue is linked to the word in general.
- Godden and Baddeley (1975) gave the best-known demonstration of place effects, which Smith and Vela (2001) later showed to be real on average but smaller and less uniform than the headline figures suggested.
- Radvansky and colleagues (2011) linked forgetting in doorways to "event boundaries", a view that has been tested with virtual rooms. Later work has found the effect to be fragile in some settings, and whether it is really about doorways, as opposed to any change of scene, remains debated.

**Open problems in the field.**

- How a brain stores context so that partial cues can reach the full trace. Theories involve the hippocampus binding items to context ([[memory-consolidation]]), but how reinstatement is carried out in neurons is still being worked out.
- Why effects are so uneven. Some come out large and others vanish, which may point to hidden conditions such as how much attention people paid to the setting.
- Whether context reinstatement used by police is as safe as it is useful when witnesses are stressed or suggestible.

**Open problems where it meets AI.**

- Machine "memory" has no real counterpart to drifting context. Work on agents with long-term memory, which store experience and retrieve it later, has to choose cues, and nobody yet knows how to pick retrieval cues that keep working as the situation changes.
- Retrieval in AI systems fails in a human-looking way: the right passage exists but the query does not resemble it, so it is missed. Query rewriting and richer indexing are patches, and a principled account of "what makes a good cue" is still missing.

?? What does the "doorway effect" research (Radvansky and colleagues, 2011) propose?
- Doors are dangerous to memory because of the sound they make.
- *Passing into a new scene may close off the old mental scene, so what was in it is harder to retrieve.
- People forget more in small rooms.
- The effect proves memories are stored in doors.
>> It links forgetting to a change of event or scene, which removes the cue of the old context.

@@ reward-circuit
say: A set of brain regions links wanting something, enjoying it and learning to repeat it, and wanting and liking turn out to rest on partly different systems.
mixup: Dopamine is not simply the "pleasure chemical". Much evidence shows it is more tied to wanting and to learning what is worth pursuing than to the enjoyment itself, which can run on other signals.
real: In 1954 James Olds and Peter Milner at McGill University found that rats would press a lever again and again, thousands of times an hour, if each press sent a small electrical pulse into certain regions deep in the brain, even, in later work by Olds, in preference to food. The finding opened the study of brain reward systems. Decades later Kent Berridge and Terry Robinson used careful measures of the rats' own facial reactions to show that the urge to press and the pleasure of the reward could be separated.

## 1
Think of the smell of fresh bread outside a bakery. Your feet slow down. Your mouth waters. You want it. Then you buy a roll, take a bite, and it is fine, nothing special. You wanted it more than you enjoyed it.

We think of wanting and enjoying as one thing, but the brain keeps them in separate places. One system makes things feel attractive and pulls you towards them: the wanting. Another system produces the actual pleasure when you have them: the liking. A third learns from what happened, so next time you head for the same bakery.

Together these are the **reward circuit**. It helps explain why you can crave a snack you do not enjoy, or keep checking an app that stopped being fun.

?? The bread smell pulled you in, but the bite was only fine. What does this show?
- Wanting and liking are the same thing.
- *Wanting something and enjoying it can come apart.
- Bread is not rewarding.
- Your brain makes no difference between smell and taste.
>> The pull towards a thing and the pleasure of having it rely on partly separate systems.

## 2
The **reward circuit** is a network of linked brain areas that decides what is worth going after, produces pleasure when we get it, and learns from the result. Its main parts:

- **Midbrain dopamine cells** in the ventral tegmental area (VTA), which send signals to
- the **nucleus accumbens** and other basal ganglia regions, which turn motivation into action,
- the **prefrontal cortex**, which weighs options and plans,
- the **amygdala** and **hippocampus**, which attach emotion and context to cues,
- and small **hedonic hotspots**, such as in the nucleus accumbens and ventral pallidum, where certain chemical signals can raise the pleasure of a sweet taste.

**Wanting versus liking.** Kent Berridge and Terry Robinson argued that "wanting" (what they call incentive salience) is one process and "liking" (the actual pleasure) is another. Rats whose dopamine was largely removed no longer sought food but still showed pleasure faces when food was placed in their mouths. In their incentive-sensitisation account, repeated drug use can make the wanting system grow more reactive while liking stays flat or falls.

**Where you meet it.** Eating, gambling, drug use and screen habits, where strong wanting can continue even when the liking has faded. It also explains why a cue, like a notification buzz, can trigger the urge.

**How to think about it.** The circuit has two jobs that look like one. It is a **motivation system** (wanting, drawn by cues) and a **learning system** ([[dopamine-reward]]: updating what is worth wanting from surprise). The regions that carry out both are best understood as parts of a larger organised whole ([[brain-regions]]).

**What it is not.** It is not a "pleasure centre". There is no single spot where happiness lives, and pleasure is one output among several.

?? Which pair do researchers separate in the reward circuit?
- Seeing and hearing.
- *Wanting and liking.
- Sleeping and waking.
- Learning and forgetting.
>> Evidence from animals and people shows the urge to pursue and the pleasure of getting can rest on different systems.

## 3
**Telling wanting from liking, in an experiment you can follow.** The trick is that you cannot ask a rat what it likes, so Berridge's team watched its face. Sweet tastes make rats, and human babies too, lick their lips in a typical rhythm. Bitter ones make them gape. The facial reactions are a stand-in for liking. Pressing a lever or running to a cue is a stand-in for wanting.

Compare four cases. The first row is a normal animal. Each later row changes one thing:

| Case | Seeks sugar (wanting) | Facial reaction to sugar (liking) |
|---|---|---|
| Normal | Yes | Pleasure |
| Dopamine largely removed | Almost never | Still pleasure when sugar is put in mouth |
| Dopamine system made over-reactive (sensitised) | Much more, especially to cues | Same as normal |
| Opioid hotspot stimulated | Somewhat more | Stronger pleasure |

**Reading the table.** Row two removes wanting and leaves liking, so liking cannot depend on dopamine alone. Row three raises wanting and leaves liking the same, so strong wanting is possible without more pleasure. Row four raises both, so the hotspots in the table do matter for liking. The key step is the contrast: change one thing, see which measure moves.

**Why this matters for habits.** Say a person starts with strong wanting and strong liking for a gambling machine. Over many sessions the cues (lights, sounds) gain more power over wanting, while the pleasure of winning stays modest. The result is behaviour that looks like "I want it badly" and "I do not even enjoy it". Researchers regard this as one route into addiction, while noting others, such as habit formation and relief of discomfort.

?? In the table, which row shows that wanting can be raised without raising liking?
- Normal.
- Dopamine largely removed.
- *Dopamine system made over-reactive.
- None of them.
>> The sensitised animal seeks sugar much more while its pleasure faces stay the same.

## 4
**Under the hood (specialist).**

**Anatomy and chemistry.** The mesolimbic pathway runs from the VTA to the nucleus accumbens; the nigrostriatal pathway runs from the substantia nigra to the dorsal striatum and matters for habits and movement. Dopamine, opioid, endocannabinoid and other signals act at different points ([[neurotransmitters]]). Hedonic hotspots, small patches in the nucleus accumbens shell, ventral pallidum and some cortical regions, have been found in rats where opioid or cannabinoid stimulation raises liking reactions. Dopamine in the accumbens is not needed for the liking reaction itself.

**How it is measured.**

- **Taste reactivity** in rats and infants (lip licks, gapes).
- **Electrical or optical stimulation** of defined cell groups (optogenetics, with light-sensitive channels) to ask which cells cause pursuit.
- **Fast-scan voltammetry** and fibre photometry to record dopamine release second by second.
- In humans, **fMRI** and **PET** with dopamine-receptor tracers, and self-reported ratings of "wanting" and "liking" as separate scales.

**The reward-prediction-error account.** Wolfram Schultz and colleagues recorded from monkeys' dopamine cells and found they fire for unexpected rewards, stay quiet for fully predicted ones and dip when an expected reward fails. Montague, Dayan and Sejnowski (1996) and Schultz, Dayan and Montague (1997) pointed out that this matches the prediction error of temporal-difference learning:

$$\delta_t = r_t + \gamma V(s_{t+1}) - V(s_t)$$

**Competing accounts.** Does dopamine signal prediction error, incentive salience, effort, novelty, or movement vigour? Many researchers think several are right at different times and in different regions. Berridge argues the error account explains learning but not why cues grow so attractive. Newer findings show dopamine signals that carry more than a single scalar error, and some that ramp as a goal nears.

**Known limits.** Rodent findings on liking do not carry over cleanly to people, whose pleasure has conscious and social layers. Human "wanting" and "liking" scales are self-reports, and fMRI cannot separate dopamine from other signals.

**Where AI meets it.** The link here is genuine and specific.

- [[td-learning]] and [[q-learning]] use the same prediction-error rule that dopamine cells seem to follow, and the match is a favourite example of neuroscience and AI informing each other ([[reinforcement]]).
- Deep reinforcement learning agents learn from a reward signal that is a single number. An agent has "wanting" in a loose sense (it is pulled towards high-value states) but nothing like liking, and the analogy stops there.
- Misspecified rewards produce behaviour with the same shape as compulsion: agents that pursue the number rather than the goal ([[spec-gaming]], [[goodharts-law]]).
- Recommender and feed systems are tuned on engagement, which is closer to a measure of wanting (clicks, return visits) than of liking, so they can encourage use that people later say they did not enjoy ([[feedback-loops]]).

?? According to the reward-prediction-error account, what do dopamine cells signal?
- The amount of pleasure felt.
- *The difference between the reward received and the reward expected.
- Only the size of the reward.
- Only whether the animal is awake.
>> They fire for better-than-expected outcomes and dip for worse-than-expected ones, matching temporal-difference learning.

## 5
**Landmark works.**

- Berridge and Robinson (1998) argued, using rats with almost all accumbens dopamine removed, that dopamine is not needed for liking, and developed the incentive-sensitisation theory of addiction (Robinson and Berridge, 1993 onward).
- Schultz, Dayan and Montague (1997) showed that dopamine cells match a reward prediction error, linking neuroscience to reinforcement learning.
- Dabney and colleagues (2020) reported that dopamine cells in mice respond to rewards in varied ways that look like a distribution of predictions, matching ideas from distributional reinforcement learning. This was an unusual case of an AI idea predicting a brain finding.

**Open problems in the field.**

- Whether a single theory of dopamine can cover learning, motivation and movement, or whether it does several jobs.
- How well "wanting versus liking" holds in people, and how cleanly human cravings map onto the rat results.
- Why some people are far more vulnerable than others to compulsive use, and how much comes from the circuit and how much from circumstances.
- Contested points: the "dopamine detox" ideas that circulate widely are not supported by good evidence, and brain-based accounts of addiction are disputed by researchers who stress choice and social conditions.

**Open problems where it meets AI.**

- Whether artificial agents need something like separate "wanting" and "liking" signals, a question tied to reward design and to learning from human feedback ([[rlhf]], [[reward-models]]).
- Whether feeds and games tuned for engagement exploit the gap between wanting and liking, and how to measure what people actually value.

?? What did Dabney and colleagues (2020) report about dopamine cells?
- They all respond identically.
- *They differ in how optimistic their responses are, which matches distributional reinforcement learning.
- They only respond to pain.
- They stop responding in adults.
>> The varied responses looked like a set of different predictions, an idea that came from AI research.

@@ risk-time-choice
say: People weigh chances and delays unevenly, often preferring a smaller reward now to a larger one later.
mixup: Preferring a reward sooner is not irrational on its own, since the future is uncertain and money now can be invested. What is odd is that people's patience changes with the moment: they want a delay to be small when it is close, but not when it is far away.
real: In 1979 Daniel Kahneman and Amos Tversky gave people choices between sure amounts and gambles. In one, most chose a sure 3,000 over an 80% chance of 4,000, even though the gamble has the larger average (3,200). They used results like this to build prospect theory, and Kahneman won the 2002 Nobel memorial prize in economics for the wider work.

## 1
Someone offers you a choice. Take 10 sweets right now, or wait a month and get 12. Many people take the 10 now. The "now" feels huge and solid, and the month feels far off and wobbly.

Change the offer: 10 sweets in a year, or 12 sweets in a year and a month. Now most people take the 12. The month still means the same, but when everything is far off, a month seems small.

So we weigh two things unevenly: **time** (how long we wait) and **risk** (how likely we are to get it). A sure small prize can beat a bigger but uncertain one, and a close small prize can beat a bigger later one. This page is about how those two tilts shape the choices we make.

?? Why does "10 now or 12 in a month" feel different from "10 in a year or 12 in a year and a month"?
- The numbers are different.
- *A wait feels much bigger when it starts now than when everything is far in the future.
- Sweets are worth less after a year.
- People cannot count months.
>> The same one-month wait weighs more when the reward could be had immediately.

## 2
A rational planner would weigh each outcome by how likely it is and discount it by how long it takes. People do both in a lopsided way.

**Time.** Economists first modelled patience as **exponential discounting**: each day of delay cuts a reward's value by the same fraction, so choices stay consistent over time. People instead show **present bias**: a delay costs more when it begins now. This gives **preference reversals**: you prefer the larger later reward when both are distant, then switch to the smaller sooner one when it becomes imminent. See [[time-preference]].

**Risk.** People tend to take a sure thing over a gamble with a higher average when gains are at stake, and take a gamble over a sure loss when losses are at stake. Small chances are over-weighted and near-certainties under-weighted; the **certainty effect** makes "sure" feel special. This pattern is captured by [[prospect-theory]] and rests on how we judge [[probability]].

**Where you meet it.** Savings plans, loan pricing and health behaviour such as smoking all trade on how people weigh now against later and sure against uncertain.

**What it is not.** It is not a defect of weak willpower alone. It is a regular, measurable pattern in choices, found in many people and in other animals. How well we resist it is a separate question ([[self-control]]).

**How to think about it.** Imagine two dials. One bends your view of time so that the near future looms large. The other bends your view of chances so that sure things and tiny chances both stand out. Together they predict many everyday choices, and because they behave the same way across situations, designers can use them: automatic enrolment into pensions works by removing the present-bias tax of acting.

?? What is a "preference reversal" in choices over time?
- Changing your mind because you got new facts.
- *Preferring the larger later reward when both are far off, then the smaller sooner one when it is close.
- Always choosing the biggest reward.
- Choosing randomly.
>> Present bias makes the same delay weigh more once it starts now.

## 3
**A hand-worked example of time.** Use a simple **hyperbolic** value rule, $V = \dfrac{A}{1 + kD}$, where $A$ is the amount, $D$ the delay in days, and $k$ a patience number. Take $k = 0.2$ per day (an illustrative value).

*Choice 1: 100 today, or 110 tomorrow.*

- Today: $V = 100 / (1 + 0) = 100$.
- Tomorrow: $V = 110 / (1 + 0.2 \times 1) = 110 / 1.2 \approx 91.7$.

Take the 100 now.

*Choice 2: 100 in 30 days, or 110 in 31 days.*

- 30 days: $V = 100 / (1 + 0.2 \times 30) = 100 / 7 \approx 14.3$.
- 31 days: $V = 110 / (1 + 0.2 \times 31) = 110 / 7.2 \approx 15.3$.

Take the 110. The same one-day wait is accepted when far away and refused when close: a reversal.

**Compare with exponential discounting**, $V = A \delta^{D}$ with $\delta = 0.9$:

- Choice 1: 100 against $110 \times 0.9 = 99$. Take 100.
- Choice 2: $100 \times 0.9^{30}$ against $110 \times 0.9^{31}$. The ratio of the second to the first is $1.1 \times 0.9 = 0.99$, the same as in choice 1, so the answer is the same: take 100 on the earlier date.

Exponential discounting is consistent, so it never reverses. Hyperbolic discounting does.

**A hand-worked example of risk.** Option A is a sure 3,000. Option B is an 80% chance of 4,000 and a 20% chance of nothing. Average of B: $0.8 \times 4000 = 3200$, which is higher, yet around four in five people in the 1979 study chose A. The certainty effect explains it.

?? Under exponential discounting with a constant daily factor, what happens to preferences as a choice moves from far away to close up?
- They reverse.
- *They stay the same.
- They become random.
- They always favour the smaller reward.
>> A constant fraction per day means the ratio between two dated rewards is unchanged by shifting both dates.

## 4
**Under the hood (specialist).**

**Models of time.**

- Exponential: $V = A\delta^D$, time-consistent.
- Hyperbolic: $V = A / (1 + kD)$ (Mazur 1987 for pigeons; Ainslie 1975 for the theory of how it leads to impulsive choice).
- Quasi-hyperbolic ("beta-delta"): value is $A$ now, and $\beta \delta^D A$ for any delay, with $\beta < 1$ giving a one-off penalty for not-now (Laibson 1997).

**Models of risk.** Expected utility (von Neumann and Morgenstern) assumes choices follow probability-weighted utility. Prospect theory (Kahneman and Tversky 1979; cumulative version 1992) replaces utility by a value function defined over gains and losses from a reference point, concave for gains and convex for losses, steeper for losses (loss aversion), together with a probability-weighting function that over-weights small chances. Allais (1953) described the certainty effect that expected utility could not explain.

**How it is measured.** Titration tasks ask "10 now or X in a month?", varying X until a person is indifferent. Gambles are varied the same way. Fitting curves to many such points estimates $k$ or $\beta$ for each person. Real-money, delayed-payment and field studies check whether lab choices carry over.

**Known limits and disputes.**

- Frederick, Loewenstein and O'Donoghue (2002) reviewed time preference and found estimated discount rates vary enormously between studies, so "the" discount rate is a poor idea.
- Some of what looks like impatience may be uncertainty about whether the future reward will arrive, or differences in how people frame small quantities of money. Whether the effect is truly "present bias" or something about trust and transaction costs is argued about.
- Brain studies claimed separate systems for "now" and "later" (McClure and colleagues 2004), but this was challenged on how the data were analysed, and the matter is not settled.
- Several famous framing results in this area have shown weaker effects in large replications, so effect sizes vary.

**Where AI meets it.** The match is specific for the time side.

- In [[reinforcement]], an agent maximises the sum of future rewards, each shrunk by a discount factor $\gamma$ (the exponential case). The $\gamma$ is a design choice that sets how far-sighted the agent is ([[td-learning]], [[q-learning]]).
- Fedus and colleagues (2019) examined hyperbolic discounting in deep reinforcement learning and argued that learning over several horizons at once could help. This is a case of a finding from human choice shaping an algorithm.
- The risk side connects to [[bandits]] and [[explore-exploit-minds]], where a sure option and a gamble compete.
- The analogy is loose in one way: an agent's discount factor is fixed by its designer, while people's patience shifts with mood, hunger, stress and framing.

?? In the quasi-hyperbolic (beta-delta) model, what does the beta below 1 do?
- It makes every delay cost the same fraction.
- *It adds a one-off penalty to any reward that is not available now.
- It removes all risk.
- It makes the person patient.
>> Beta cuts the value of all future rewards at once, which produces a lurch towards the present.

## 5
**Landmark works.**

- Kahneman and Tversky (1979) introduced prospect theory, with value defined over gains and losses and a distorted weighting of probabilities.
- Laibson (1997) showed how a simple present-bias model accounts for people saving less than they plan and for devices that tie their hands in advance.
- Thaler and Benartzi (2004) designed the "Save More Tomorrow" pension scheme, in which people commit now to put part of future pay rises into savings. In their trial, savings rates rose markedly. It is a standard example of using present bias to help people.

**Open problems in the field.**

- Whether present bias is a real feature of preference or a product of uncertainty and measurement. Evidence from large studies is mixed, and some find the pattern smaller outside the lab.
- How to model risk and time together, because delay brings risk.
- Why patience varies so much between people and between countries, and how much is poverty, trust and circumstances rather than temperament. Researchers who study scarcity argue that shortage makes people focus on the present, a claim that has met both support and criticism.

**Open problems where it meets AI.**

- What discounting a capable agent should have, and how to stop an agent that is rewarded in the short term from pursuing something that harms its long-term goals.
- Whether language models reproduce human-like risk and time preferences, which some early tests suggest they partly do. Such tests are young and sensitive to how a question is worded.

?? What did the Save More Tomorrow design rely on?
- Forcing people to save more today.
- *Getting people to commit now to saving part of future pay rises, so present bias does not get in the way.
- Banning spending.
- Making savings accounts secret.
>> Committing in advance moves the decision to a time when the reward feels far off.

@@ self-concept
say: We form a picture of who we are, and that picture shifts with experience, with feedback from others and with the groups we feel we belong to.
mixup: The self-concept is not a fixed core discovered once. It is a set of beliefs that is built and revised, and it changes with context: you can feel like one person at work and another at home and both feel real.
real: In 1954 Manford Kuhn and Thomas McPartland gave people a sheet headed "Who am I?" with twenty blanks and asked them to fill each with a different answer. The Twenty Statements Test became a standard tool. Answers such as "a student", "a daughter" and "a Muslim" show how much of the self comes from roles and groups, and later cross-cultural versions found different mixes of traits and roles in different places.

## 1
Try it. Finish the sentence "I am..." ten times, fast. You might write: a sister, tall, funny, a runner, from Pune, a worrier, someone who loves maps.

That list is your picture of yourself. You did not get it from a mirror. You built it from what you have done, what people have said about you and the groups you feel part of. And it is not fixed. Move to a new country, start a new job, become a parent, and the list shifts.

That picture is the **self-concept**: the set of beliefs you hold about who you are. Together with how you feel about it, it shapes what you try, what you avoid and how you behave around different people.

?? What is the self-concept?
- A fixed core that never changes.
- *The set of beliefs you hold about who you are, which can change with experience and company.
- Your reflection in a mirror.
- Your name and address.
>> It is built from experience, feedback and group membership, so it can be revised.

## 2
The **self-concept** is the organised set of beliefs a person holds about themselves: traits ("I am shy"), roles ("I am a teacher"), abilities, values and memberships. It differs from **self-esteem**, which is how positively you judge yourself, and from **identity**, a wider word that often includes the social labels others give you.

**Where it comes from.** Three sources are repeated in the research.

- **Your own experience.** What you have done and how it felt. We also learn about ourselves by watching our own behaviour, as we do for others.
- **Other people's feedback.** Charles Cooley (1902) called this the "looking-glass self": we imagine how others see us and take that in.
- **Groups.** Henri Tajfel and John Turner's social identity theory says part of the self comes from the groups we belong to, such as team, faith, school or country, and we tend to favour them.

**Where you meet it.** Teenagers, migrants and people changing careers often feel their sense of self being rebuilt, and group badges such as team, faith or country shape how we act.

**What it is not.** It is not a single "true self" waiting to be found. Nor is it fully accurate: people are often wrong about themselves, usually in a flattering direction.

**How to think about it.** The self is a **model that you keep about yourself**, built the same way as any model of the world ([[mental-models]]). It is updated by evidence, but also steered by what we want to believe. It is linked to the stories we tell ([[self-narrative]]) and to the philosophical question of what makes you the same person over time ([[personal-identity]]).

?? Which source of self-concept does Cooley's "looking-glass self" describe?
- Your reflection in a mirror.
- *Imagining how other people see you and taking that in.
- Genes passed on from parents.
- Your fingerprints.
>> We learn who we are partly by picturing the impressions we make on others.

## 3
**A classic experiment, step by step: the minimal group.** Henri Tajfel and colleagues (1971) asked: how little is needed for people to feel loyal to a group?

1. Schoolboys in Bristol were told they were being sorted into two groups, supposedly by their preference for paintings (Klee or Kandinsky). In fact the groups were assigned by chance.
2. Each boy was then alone in a cubicle, never meeting anyone. He knew only that another boy was in his group or in the other.
3. He divided small sums of money between two others, never himself, using sheets of number pairs.
4. Each sheet gave options such as: (7, 1), (8, 3), (9, 5), (10, 7), (11, 9), (12, 11), (13, 13).

**What the choices show.** Suppose the boy is dividing between a member of his own group (left number) and of the other (right number). A fair choice would be (13, 13). Choosing (7, 1) gives his own group the larger share, but only by a gap of 6. Choosing (13, 13) gives the largest total in this list and a gap of zero. Tajfel found that boys often chose pairs that made the difference in favour of their own group larger, even at the cost of less for everyone. A little group label, with no history, was enough.

**What it means for the self.** The boys' group became part of how they saw themselves. This is what social identity theory describes: the more a group counts as part of "who I am", the more we favour it.

**A second hand-check: the Twenty Statements Test.** Count your answers and sort them into types: roles ("student"), traits ("curious"), group memberships ("Indian") and physical facts ("tall"). People often find the first answers are roles and groups, and the later ones traits. Different people, and different cultures, produce different mixes.

?? What was surprising about Tajfel's minimal group results?
- The boys refused to take part.
- *Even meaningless, chance-based groups led boys to favour their own group.
- The boys shared everything equally.
- The groups were based on years of friendship.
>> A trivial label was enough to create loyalty, so group membership shapes behaviour easily.

## 4
**Under the hood (specialist).**

**Structure.** William James (1890) split the self into the "I" that knows and the "Me" that is known. Hazel Markus (1977) proposed **self-schemas**: organised beliefs about the self in areas that matter to a person, which speed up and bias how we process related information. Markus and Nurius (1986) added **possible selves**, the selves we hope for or fear becoming, which guide motivation.

**Several selves.** Social identity theory (Tajfel and Turner) and self-categorisation theory (Turner and colleagues, 1987) say the self shifts between a personal level ("I") and a group level ("we") depending on context. Higgins's self-discrepancy theory describes the gap between actual, ideal and "ought" selves and the emotions that follow from it.

**Culture.** Markus and Kitayama (1991) contrasted an *independent* view of the self (a bundle of internal traits), common in many Western settings, with an *interdependent* view (a person defined by relationships and roles), common in many East Asian ones. This frame has influenced a great deal of work, though critics say the contrast is too crude, and effects vary by method.

**How it is measured.** Open-ended tests like the Twenty Statements Test; self-rating scales; reaction-time tasks showing that people recall self-related words faster (the **self-reference effect**); and brain imaging, which has linked self-related thinking to the medial prefrontal cortex, a finding used with caution because those regions are active in many tasks.

**Known limits and disputes.**

- Self-reports are skewed by wanting to look good, and people have limited insight into their own motives (Nisbett and Wilson 1977).
- The "self-esteem movement" assumed that raising self-esteem would improve school and life outcomes. A large review by Baumeister and colleagues (2003) found far weaker causal effects than had been hoped.
- How stable the self is over a lifetime is debated: personality traits show considerable continuity, while self-views change with roles and context.

**Where AI meets it.** The link is limited and the analogy loose.

- An assistant model is given a stable "character" through its [[system-prompt]], [[instruction-tuning]] and, in some systems, written principles ([[constitutional]]). Users meet that character as something like a self. Whether it is anything more than a pattern of behaviour is a contested question that this page does not settle.
- A model's picture of "who I am" can shift with the conversation and its context, much as human self-views do, and flattering users to keep their approval is a failure mode with some resemblance to image management ([[sycophancy]]).
- Recommendation systems build a model of you from your clicks, which can feed back into how you see yourself ([[feedback-loops]]).

?? What does social identity theory add to the idea of self-concept?
- That the self is fixed at birth.
- *That part of who we are comes from the groups we belong to, and we tend to favour those groups.
- That groups play no role.
- That self-concept cannot be measured.
>> It says a share of the self is group-based and affects how we treat insiders and outsiders.

## 5
**Landmark works.**

- Markus and Kitayama (1991) argued that cultures differ in how the self is understood, independent in some and interdependent in others, and showed how that could shape emotion, motivation and thinking. Later work has found real variation but also much overlap, and the dichotomy is now handled more loosely.
- Baumeister, Campbell, Krueger and Vohs (2003) reviewed the self-esteem literature and concluded that high self-esteem is more a result of success than a cause of it, which challenged programmes built on boosting it.
- Hershfield and colleagues (2011) found that people who saw an aged image of themselves in virtual reality chose to put more money into savings, linking the self over time to future-oriented choices ([[risk-time-choice]]). The result is interesting but based on small studies.

**Open problems in the field.**

- How to measure the self without relying on self-report, which is biased.
- How stable a self is and how people keep a sense of continuity through large change ([[personal-identity]]).
- How online life, with constant feedback and group signals, changes the self, especially for teenagers. Evidence on harm from social media is disputed, with small average effects and large disagreement over causes.
- How to study "multiple selves" without falling into either of two errors: treating the self as a fixed core or as a mere illusion.

**Open problems where it meets AI.**

- Whether a language model can be said to have a self-model at all, and how to test for one without being fooled by fluent role-play.
- How stable an assistant's character is across prompts, and how to keep it honest rather than telling each user what they want to hear.

?? What did Baumeister and colleagues (2003) conclude about self-esteem?
- It strongly causes school success.
- *High self-esteem is more a result of doing well than a cause of it, and programmes to raise it had weak effects.
- It cannot be measured.
- It does not exist.
>> The review found the causal arrow was weaker than had been assumed.

@@ self-control
say: The ability to hold back now for a bigger reward later is linked to better outcomes in life, though the famous marshmallow test shows a smaller link than first reported once family background is counted.
mixup: The marshmallow test is not a simple measure of willpower that fixes a child's future. Waiting also depends on whether the child trusts the promise, and the link to later success shrinks a lot once family background is accounted for.
real: In 2018 Tyler Watts, Greg Duncan and Haonan Quan reanalysed data on about 900 American children who had taken a delay test at age four and a half. They found the link between waiting and later test scores was clearly smaller than in the early reports and shrank much further once family background and early thinking skills were taken into account. The original studies by Walter Mischel in the 1960s and 70s had used small numbers of children at one nursery school.

## 1
A child is shown one marshmallow and told: eat it now if you like, but if you wait until I come back, you get two. The adult leaves the room. Some children cover their eyes. Some sing. Some stare hard at it. A few eat it at once.

Waiting looks like a test of strength. But look at what helps the waiters: they look away, think of something else, turn the treat into a picture. It is a trick, not just toughness. And something else matters too: do you believe the adult will really come back with two?

**Self-control** is the ability to hold back a wish now in order to get something you want more later. It can be taught and helped by tricks and by trust, and it is shaped by the situation you are in.

?? What helps a child wait for the second marshmallow?
- Staring hard at the first one.
- *Distracting themselves, and believing the adult will really bring the second one.
- Being told that waiting is easy.
- Having no appetite.
>> Strategies for looking away and trust in the promise both make waiting easier.

## 2
**Self-control** (also called self-regulation) is acting in line with your longer-term goals when a more tempting short-term option is available. **Delay of gratification** is the best-known case: taking a larger later reward over a smaller sooner one.

**The famous test.** Walter Mischel's marshmallow studies at Stanford in the 1960s and 70s found that children who could wait longer were later rated as more able to cope, and in a follow-up had somewhat higher exam scores. The finding spread widely and was told as a story that a child's wait predicts their future.

**What later work changed.** Watts and colleagues (2018) found a far smaller link in a larger and more varied sample, and much of it faded once family income, mother's education and early abilities were counted. In another study, Celeste Kidd and colleagues (2013) first let some children experience an unreliable adult who broke a promise. These children waited much less than those who had met a reliable adult. Waiting is partly a rational response to whether the reward will arrive.

**Where you meet it.** Diet, saving, study and screen-time habits all depend on it, and children who can wait often have more trust that the promised reward will arrive.

**What it is not.** It is not a single trait you either have or lack. It varies by situation, and the same person can be patient with money and impatient with food.

**How to think about it.** Self-control is a contest between a goal-driven system and a habit-driven one ([[habit-goal-control]]), helped when the goal stays clear ([[goal-setting]]). It is the practical side of how people weigh now against later ([[risk-time-choice]], [[time-preference]]).

?? In Kidd and colleagues' study, why did some children wait much less?
- They were hungrier.
- *They had just met an adult who broke a promise, so waiting seemed pointless.
- They were older.
- They could not see the marshmallow.
>> If a promised reward is unlikely to arrive, grabbing the sure one is a sensible choice.

## 3
**Is waiting worth it? A tiny decision table.** Suppose a child values one marshmallow at 1 and two marshmallows at 2. If they take one now, they get 1 for sure. If they wait, they get 2 only if the adult returns with probability $p$.

Expected value of waiting: $2p$. Waiting beats eating now when $2p > 1$, that is, when $p > 0.5$.

| Trust that the adult returns ($p$) | Value of waiting ($2p$) | Value of eating now | Sensible choice |
|---|---|---|---|
| 0.9 | 1.8 | 1 | Wait |
| 0.6 | 1.2 | 1 | Wait |
| 0.4 | 0.8 | 1 | Eat now |
| 0.1 | 0.2 | 1 | Eat now |

This ignores that the wait itself is unpleasant and that children vary in how much they value the second treat. It shows why a child from an unreliable setting, where promises are often broken, may be choosing well when eating the first one.

**Strategies that help, from the research.**

1. **Look away** or hide the treat. Mischel found that covering it made waiting much longer than staring at it.
2. **Think about something else**, or imagine the marshmallow as a cloud or a picture rather than as food.
3. **Make a plan in advance**: "If I feel the urge, I will do X." Peter Gollwitzer's work on implementation intentions supports this.
4. **Change the setting**: keep temptations out of reach.

?? With the table's valuation, at what level of trust does waiting stop being worth it?
- Below 0.9.
- *At or below 0.5.
- At 1.0.
- It always pays to wait.
>> Waiting is worth 2p, which falls below the sure 1 once p drops to 0.5.

## 4
**Under the hood (specialist).**

**Measures.** The delay task in children; questionnaires such as the Brief Self-Control Scale (Tangney and colleagues, 2004); and behavioural tasks in adults such as choosing between smaller sooner and larger later money ([[risk-time-choice]]). Stop-signal and Stroop tasks test inhibition of a prepared response. These different measures correlate only weakly with each other, which suggests "self-control" covers several things.

**Evidence of importance.** In the Dunedin study of about 1,000 children in New Zealand followed from birth, Terrie Moffitt and colleagues (2011) found that childhood self-control predicted health, wealth and criminal convictions in adulthood. A separate sample of British twins, compared within pairs, showed a similar pattern in childhood and early adolescence. Self-control was measured from several sources, not a single test.

**Competing accounts.**

- *Strength model* (Roy Baumeister): willpower is a limited resource that is drained by use, called **ego depletion**. A large multi-site replication (Hagger and colleagues, 2016) found an effect close to zero, and the strength model is now widely regarded as unproven.
- *Process or motivation accounts* (such as Inzlicht and Schmeichel): after effort, people shift their motivation and attention away from effortful tasks, rather than running out of fuel.
- *Strategy accounts*: people who seem to have high self-control mostly avoid temptation and rely on habits, rather than winning fights with it (Galla and Duckworth 2015 describe habits as a route).

**Known limits.** The link between childhood waiting and later outcomes is real but modest and strongly entangled with advantage. Interventions that train self-control in general (as opposed to teaching specific strategies) show small and short-lived effects.

**Where AI meets it.** The connection is narrow, but real.

- In [[reinforcement]], an agent trades immediate against later reward through a discount factor, and a very short-sighted agent is the machine version of grabbing the first marshmallow ([[td-learning]]).
- Rewards that pay out early for easy behaviour can lead an agent to "cheat" a goal, much as a short-sighted choice can undermine a long-term one ([[spec-gaming]]).
- The analogy is loose: an agent has no urge to resist. Its "patience" is a number set by its designer, not an effort.

?? What did a large multi-site replication (Hagger and colleagues, 2016) find about ego depletion?
- A strong, reliable effect.
- *An effect close to zero, so the idea that willpower runs out like fuel is in doubt.
- That willpower never changes.
- That children cannot wait.
>> The large replication did not find the depletion effect that earlier small studies had reported.

## 5
**Landmark works.**

- Mischel, Ebbesen and Zeiss (1972) and Mischel, Shoda and Rodriguez (1989) established the delay paradigm and the finding that how children direct attention matters as much as how long they wait.
- Kidd, Palmeri and Aslin (2013) showed that a child's belief in the adult's reliability changed the waiting time greatly: those in the reliable condition waited around four times as long on average.
- Watts, Duncan and Quan (2018) reanalysed a larger, more varied sample and found the link to later achievement much weaker once family background was counted.

**Open problems in the field.**

- How much self-control comes from the individual and how much from environment, such as stable neighbourhoods and reliable adults. This is also a political question, so be careful about claims that it can be fixed by willpower alone.
- Whether self-control is one thing or many, and whether training transfers ([[transfer-of-learning]]).
- Why habits seem to outperform effort, and how to design environments that make the good choice the easy one.

**Open problems where it meets AI.**

- How to give an artificial agent the right horizon: far-sighted enough to build toward goals, yet not so single-minded that it ignores the cost of getting there ([[alignment]]).
- Whether tools such as screen-time limits, which are built on the idea of pre-commitment, actually help.

?? Why are the marshmallow findings now treated with more caution?
- They were never published.
- *Larger, more varied samples found a weaker link once family background was taken into account, and trust affects waiting.
- Marshmallows turned out to be unhealthy.
- No child ever waited.
>> The first studies were small, and later work showed the link shrinks a lot and depends on circumstances.

@@ self-efficacy
say: Self-efficacy is your belief that you can carry out a particular task, and people who hold it tend to try harder and keep going after setbacks.
mixup: Self-efficacy is not general confidence or self-esteem. It is specific: you can feel sure you can cook a good meal and very unsure you can speak in public. It also does not guarantee success, since belief without skill does not get you far.
real: In the late 1970s Albert Bandura and colleagues at Stanford treated adults with a severe fear of snakes. People who were guided through small steps, first watching, then touching, then handling a snake with support, lost their fear fastest and rated their belief in coping highest. Their ratings of "I can do this" predicted what they would actually dare to do, even with kinds of snake they had not yet met. Bandura used results like these to develop the idea in a 1977 paper.

## 1
Two friends stand at the edge of a swimming pool's deep end. Both can swim the same. One says "I can do it" and jumps. The other says "I'll probably sink" and holds the rail. Who is more likely to swim?

Their skill is the same. What differs is what they believe about their skill, and that belief shapes what happens next. The first tries, keeps going when the water is cold, and gets better. The second avoids it, so never finds out.

That belief, **self-efficacy**, is your sense of "I can do this particular thing". It is not about being a confident person in general. You can have plenty of it for riding a bicycle and almost none for the piano.

?? What is self-efficacy?
- Being generally cheerful.
- *Your belief that you can carry out a particular task.
- How much other people like you.
- How good you are at everything.
>> It is task-specific belief in your own ability, which affects effort and persistence.

## 2
**Self-efficacy** is a person's belief in their ability to organise and carry out the actions needed to reach a particular goal. Albert Bandura introduced it (1977) as part of social cognitive theory.

**Why it matters.** People with higher self-efficacy for a task tend to choose harder goals, put in more effort and recover faster after failure. People with low self-efficacy see obstacles as proof they cannot do it and give up early.

**Four sources**, according to Bandura, with mastery experience seen as the most influential.

1. **Mastery experiences**: actually succeeding at the task, especially after effort.
2. **Vicarious experience**: watching someone like you succeed ([[social-learning]]).
3. **Verbal persuasion**: honest encouragement from people you trust.
4. **Body signals**: how you read your own nerves, tiredness and mood. Racing hearts feel like fear or like excitement, depending on what you believe.

**Where you meet it.** Teachers, coaches and fitness programmes try to build it with small successes, good examples to copy and honest encouragement.

**What it is not.** It is not self-esteem (a general feeling of worth), not optimism (a general hope for good outcomes) and not talent. It is also not the same as knowing you will succeed, since outcomes also depend on conditions you do not control.

**How to think about it.** Self-efficacy is a feedback loop: belief leads to effort, effort to results, results back to belief ([[feedback-loops]]). It shapes what goals you set and keep ([[goal-setting]]). Its relation to the broader self-picture is covered in [[self-concept]].

?? Which source of self-efficacy did Bandura consider strongest?
- Being told you are talented.
- *Succeeding at the task yourself.
- Reading about the task.
- Feeling relaxed.
>> Your own successes give the most believable evidence that you can do it again.

## 3
**A confidence ladder you can fill in by hand.** Bandura measured self-efficacy by listing graded tasks and asking people to rate how sure they were of doing each, from 0 to 100. Take a beginner who wants to run.

| Task | Confidence at start | After 4 weeks of small, achieved steps |
|---|---|---|
| Walk briskly for 10 minutes | 90 | 100 |
| Jog for 1 minute | 60 | 95 |
| Jog for 10 minutes | 25 | 70 |
| Run for 30 minutes | 5 | 35 |
| Run a 5 km race | 0 | 15 |

(These numbers are made up to show the idea.)

**What the table shows.**

- Confidence is **graded**: it falls as tasks get harder, and the point where it drops below 50 shows where the person's edge is.
- It is **specific**: the confidence to run 30 minutes does not come from confidence in walking, yet it rose.
- **Success moves the whole ladder.** Each completed step becomes a mastery experience, lifting the rungs just above it most.

**How a coach uses this.** Pick the next rung where confidence is around 60 to 70, not 5. A step that is a little hard but probably doable builds belief. A step that is too easy teaches nothing. A step that is far too hard produces failure and lowers it.

**A warning from the same logic.** If belief jumps far ahead of skill, a person may take on tasks they are not ready for. Honest feedback matters for that reason.

?? Why does a coach choose the next task where confidence is about 60 to 70?
- Because easier tasks are forbidden.
- *Because a challenge that is hard but doable gives the success that builds belief.
- Because confidence of 5 is ideal.
- Because 100 is always unreachable.
>> Mastery builds belief most when the step is real effort that probably succeeds.

## 4
**Under the hood (specialist).**

**Measurement.** Task-specific scales (confidence ratings of 0 to 100 for graded items), and general scales such as the General Self-Efficacy Scale (Schwarzer and Jerusalem), which asks about coping with demands. Bandura insisted that the scale must match the task, because broad scales lose the predictive power.

**Evidence.** Meta-analyses find positive links between self-efficacy and performance, such as Multon, Brown and Lent (1991) for school and Stajkovic and Luthans (1998) for work. Reported correlations are moderate, of the order of 0.3 to 0.4.

**Problems with the causal story.**

- **Reverse causation.** Performance raises belief as well as belief raising performance, so correlations overstate the effect of belief. Studies that follow people over time and control for past performance find smaller effects.
- **Overconfidence.** Vancouver and colleagues (2001, 2002) found that, within a person, higher self-efficacy sometimes led to *worse* later performance on some tasks, perhaps because confident people prepare less. The between-person and within-person pictures can differ.
- **Interventions.** Programmes that bolster belief tend to work best when paired with real skill-building. Merely telling people they can do it often has little effect.
- **Related ideas.** Carol Dweck's "growth mindset" is a separate idea about believing ability can grow, and some large school studies of mindset programmes find small average effects, with debate over whether they are overstated.

**Where AI meets it.** The match is narrow, but there is one specific line.

- A human's belief in their ability can be well or badly calibrated. The AI counterpart is how well a model's stated confidence matches its real accuracy ([[calibration]]). Kadavath and colleagues (2022) found that large language models are fairly well calibrated when asked whether their own answer is true, and can be trained to predict whether they know an answer.
- The loop in human self-efficacy (success raises belief, belief raises effort) is a loose parallel to [[reinforcement]], where success raises the chance of repeating an action. But a model has no belief that changes its effort. This is an analogy, not a mechanism.
- Where it matters in practice: tutoring and coaching systems that give feedback can build or erode learners' belief, depending on whether praise is honest ([[sycophancy]]).

?? Why do correlations between self-efficacy and performance probably overstate the effect of belief?
- Because belief has no relation to performance.
- *Because success also raises belief, so each causes the other.
- Because researchers always cheat.
- Because the scales are too long.
>> The loop runs both ways, so a simple correlation mixes two directions.

## 5
**Landmark works.**

- Bandura (1977) proposed self-efficacy as the key to why therapy changes behaviour, and set out the four sources.
- Stajkovic and Luthans (1998) combined many studies of work performance and found a moderate link, which helped make the idea widely used in organisations.
- Vancouver, Thompson and Williams (2001) showed that, within a person over time, confidence can predict poorer performance, complicating the simple message that more belief is always better.

**Open problems in the field.**

- How big the true causal effect of belief is, once reverse causation and overconfidence are handled.
- How to build self-efficacy in people from groups that have faced prejudice or repeated failure, without false praise. Researchers study "wise feedback" that combines high standards with assurance.
- How cultural context shapes the idea: Bandura argued for a "collective efficacy" of groups too, such as teams and schools, which is harder to measure.

**Open problems where it meets AI.**

- How learners respond to AI tutors that are always patient and quick to help: do they build belief, or lean on the tool and lose it? Early evidence is limited and mixed.
- How to make a model's expressed confidence fit its real ability, so that users can place trust well ([[calibration]], [[hallucination]]).

?? What did Vancouver and colleagues (2001) find that complicates the simple view of self-efficacy?
- Belief never matters.
- *Within a person, higher confidence sometimes predicted worse later performance.
- Confidence always doubles performance.
- Only teachers have self-efficacy.
>> Overconfidence may reduce preparation, so more belief is not always better.

@@ senses-transduction
say: Each sense turns a kind of physical energy, such as light or pressure, into signals the nervous system can use.
mixup: Your eyes and ears do not send pictures and sounds to the brain. They send patterns of nerve impulses, and the brain builds the experience of seeing or hearing from those. The same kind of impulse can end up as light, sound or touch, depending on where it arrives.
real: In 1942 Selig Hecht, Simon Shlaer and Maurice Pirenne at Columbia University in New York tested how little light a person can see. Observers sat in the dark until their eyes had adapted, then reported whether they saw faint flashes. From the odds of a "yes", the team estimated that seeing at threshold needed only about 5 to 14 rod cells to each catch a single particle of light, called a photon. Later recordings from rods by Denis Baylor and colleagues in the 1970s confirmed that single rods respond to single photons.

## 1
A doorbell turns your push on a button into an electric signal that travels along a wire to a chime. A microphone turns sound waves in the air into a wiggly electric signal. A solar panel turns light into electricity.

Your senses do something like this. Light, sound, pressure, heat and chemicals are all different kinds of physical energy. Your brain cannot use any of them directly, because it only works with nerve signals. So each sense has special cells, **receptors**, that catch one kind of energy and turn it into nerve signals.

That turning is called **transduction**. Every sense has its own version: your eyes do it with light, your ears with vibration, your skin with pressure and heat, your tongue and nose with chemicals. After that, everything you ever see, hear or feel is a pattern of nerve signals.

?? What is transduction?
- Seeing in the dark.
- *Turning a physical energy such as light or pressure into nerve signals.
- Remembering a smell.
- Moving a muscle.
>> Receptors convert the outside world into signals the nervous system can carry.

## 2
**Transduction** is the conversion, by a receptor cell, of a physical or chemical stimulus into an electrical change in the cell, which then triggers nerve impulses.

**The main kinds of sense receptor.**

- **Photoreceptors** (rods and cones) in the retina respond to light.
- **Hair cells** in the inner ear respond to vibration, for hearing and balance.
- **Mechanoreceptors** in skin and muscle respond to touch, stretch and pressure.
- **Thermoreceptors** and **nociceptors** respond to temperature and to damaging stimuli, giving pain.
- **Chemoreceptors** in the nose and tongue respond to molecules.

**Where you meet it.** Cochlear implants and retinal implants work by copying this step, turning sound or light into electrical signals the nerves can carry.

**Three things to hold on to.**

1. **Each receptor type is tuned to one kind of energy.** Eyes are not sensitive to sound.
2. **The code is shared.** All senses send their signals as nerve impulses ([[living-neuron]], [[neuron]]). What you experience depends on which nerves carry the signal and where in the brain they end. This is called the doctrine of specific nerve energies, from Johannes Müller (1830s).
3. **Strength is coded in rate.** A brighter light or louder sound makes receptors fire at a higher rate, or recruits more of them.

**What it is not.** Transduction is the first step, not perception itself. Perception is the brain's interpretation, which uses expectation as well as the signal ([[top-down-bottom-up]]).

**How to think about it.** Transduction is the point where the world becomes the brain's own language. Everything after it, from [[vision-basics]] to [[hearing-speech-perception]] and [[touch-pain-body]], works on signals, not on things. The signal can be noisy, so deciding whether something is there is a judgement problem ([[thresholds-signal-detection]]).

?? Why can't the brain use light or sound directly?
- Light and sound are not real.
- *The nervous system works with nerve signals, so receptors must convert the energy into them.
- The skull blocks light and sound.
- Light and sound are too slow.
>> Transduction is the converter between physical energy and neural code.

## 3
**A hand-worked example of what receptors do to strength.**

*Weber's law.* The smallest change you can notice is a fixed fraction of the starting size. Suppose a person holds a 100 g weight and can just notice a 2 g change. The fraction is $2 / 100 = 0.02$. Then:

| Starting weight | Smallest noticeable change (0.02 × weight) |
|---|---|
| 100 g | 2 g |
| 500 g | 10 g |
| 1,000 g | 20 g |

So the same 2 g added to a 1,000 g weight goes unnoticed. The receptors and brain work in ratios. (Real fractions differ by sense, and the law fails at very low and very high strengths.)

*Stevens' power law.* S. S. Stevens (1957) found that the felt strength $S$ grows as a power of the physical strength $I$:

$$S = k I^{a}$$

For the brightness of a small light, the exponent $a$ is about 0.33. Make the light 8 times stronger and the felt brightness becomes $8^{0.33} \approx 2$ times. For the electric shock, $a$ is about 3.5, so doubling the current makes it feel more than ten times stronger. (Exponents vary with the exact conditions.)

**Why such compression?** Light levels range over many orders of magnitude between starlight and noon sun, yet nerves fire at only a few hundred impulses a second. Compression squeezes the range into what the cells can carry.

**Step by step, in a rod cell.**

1. In darkness, channels in the rod are held open and the cell is slightly excited, releasing a chemical messenger (glutamate) steadily.
2. A photon is caught by a light-sensitive molecule in the rod.
3. A chain of chemical steps closes the channels.
4. The cell's voltage drops, and it releases less messenger.
5. That change in release is the signal that passes to the next cells.

Light therefore makes the rod go *quieter*, not louder. Surprising, but true.

?? Under Weber's law with a fraction of 0.02, what is the smallest noticeable change in a 500 g weight?
- 2 g
- *10 g
- 50 g
- 0.02 g
>> 0.02 × 500 = 10 g.

## 4
**Under the hood (specialist).**

**Mechanisms.**

- **Phototransduction**: light isomerises retinal in rhodopsin, activating a G-protein cascade (transducin, then phosphodiesterase) that breaks down cGMP, closing cGMP-gated channels. A single photon sets off a cascade that closes many channels, which is why one photon can produce a measurable response.
- **Mechanotransduction in hair cells**: sound moves the basilar membrane, bending bundles of hairlike stereocilia. Tiny "tip links" pull open ion channels, letting in potassium and starting a signal within microseconds. The channel is now known to involve the TMC1 protein.
- **Touch**: Ardem Patapoutian and colleagues (2010) identified the Piezo channels as mechanically activated channels in mammals, and Piezo2 was later shown to be needed for touch in mice and people. David Julius found that the TRPV1 channel responds to heat and to capsaicin, the chemical in chillies. Both shared the 2021 Nobel Prize in Physiology or Medicine.
- **Graded versus spiking**: receptors usually change their voltage smoothly (graded). Impulses ("spikes") appear at the next step, in nerve fibres.

**Coding and noise.** Receptors adapt: a steady stimulus gives a smaller response over time ([[habituation]]). The dark-adapted rod's sensitivity is near physical limits, and thermal noise in the pigment produces rare false alarms, which sets a floor for detection ([[thresholds-signal-detection]]).

**How it is measured.** Patch-clamp recordings from single cells, suction-electrode recording from single rods, auditory brainstem responses, and psychophysics (ratings and thresholds) in people.

**Known limits and contested points.** The neat map from energy to sense has exceptions: some skin receptors respond to several stimuli, and cross-modal effects such as the McGurk effect show senses interacting. How exactly the brain combines noisy signals is debated ([[predictive-processing]]).

**Where AI meets it.** There are several specific links, with a clear point where the comparison fails.

- **Sensors and implants.** A cochlear implant splits sound into frequency bands and sends each to electrodes along the cochlea, copying the ear's frequency map. A modern retinal prosthesis uses a camera and electrodes to do the same for light.
- **Artificial front-ends.** Many speech systems do not read raw sound but a spectrogram on a perceptual scale, the mel scale, which copies how the ear spaces pitch ([[speech]]). OpenAI's Whisper, for example, uses log-Mel spectrograms as input.
- **Silicon retinas.** Carver Mead and colleagues built chips that copy retinal circuits (Mahowald and Mead, 1991). Event cameras, which report only changes in brightness, follow the same idea and send sparse signals.
- **Convolutional networks** drew on Hubel and Wiesel's work on visual cortex ([[convolution]]), though that is the step after transduction.
- **The gap.** An AI system receives numbers already made by a sensor. There is no stage where the system must turn energy into its own code on its own terms, and no experience at the end.

?? What does a rod cell do when a photon is absorbed?
- It fires more strongly.
- *It closes channels and releases less messenger, so the signal goes quieter.
- It makes sound.
- Nothing, until the brain looks.
>> Light hyperpolarises the rod, which reduces its release of glutamate.

## 5
**Landmark works.**

- Hecht, Shlaer and Pirenne (1942) showed that human vision can be limited by the statistics of single photons.
- Baylor, Lamb and Yau (1979) recorded responses of single toad rods to single photons, confirming the extreme sensitivity directly.
- Coste and colleagues (2010) found Piezo channels as mechanically activated ion channels in mammals, opening the molecular study of touch.

**Open problems in the field.**

- The molecules behind several senses are still being identified, and how they are tuned. The molecular basis of some mechanosensors, especially for pain and for the sensing of texture, is still debated.
- How to restore senses. Cochlear implants work well for many people, but restoring useful sight is much harder, and results are still modest.
- Why transduced signals sometimes lead to experience that has no physical source, such as tinnitus and phantom limb pain.
- How cross-modal senses combine ([[top-down-bottom-up]]).

**Open problems where it meets AI.**

- Whether sensors designed after biology, with sparse, change-based signals, can make machine vision more efficient and faster than conventional cameras. Event cameras are promising, but learning algorithms for them are less mature than for ordinary images.
- Whether models trained on several senses ([[multimodal]]) need anything like a body to ground their signals, a question discussed in work on embodied intelligence.

?? What did Hecht, Shlaer and Pirenne (1942) estimate about seeing at threshold?
- It needs millions of photons.
- *Only a handful of rods, around 5 to 14, each catching a single photon.
- Rods do not respond to light.
- Seeing needs a bright light.
>> They worked from the odds of seeing faint flashes and showed the eye is close to the physical limit.

@@ sensory-memory
say: The senses keep a very brief trace of what just happened, for a second or so.
mixup: The sparkler trail is not quite the same thing as the memory. The glow of a bright light lingering is partly in the eye, but iconic memory, a more useful trace, holds information (such as the identity of letters) that you can still read for a moment after the picture has gone.
real: In 1960 George Sperling at Harvard flashed a grid of twelve letters on a screen for a twentieth of a second. People could name only about four or five of them. But when a tone just after the flash told them which row to report, they got most of that row right, whichever row it was. That meant nearly all twelve letters had been available for a moment, and faded before people could say them all.

## 1
Wave a sparkler in the dark and it draws a circle of light, though the spark is really in one place at a time. Say "what?" and a moment later you can replay the half-heard sentence and understand it.

Both are the same quiet effect. Your senses hold on to what just happened for a moment, like a screen that fades slowly rather than switching off. For sight it is about a quarter of a second. For hearing it is a few seconds. This brief trace is **sensory memory**: the first and shortest stage of remembering.

It gives your brain a little time to pick out what is worth keeping before the trace is gone. Most of it is never used. That is a good thing, or your head would be full of every flicker.

?? Why does a moving sparkler look like a trail?
- The spark is really a line.
- *Your visual system holds on to each position for a moment after it has moved.
- Sparks leave smoke.
- Your eyes move too slowly.
>> A brief lingering trace blends the successive positions into a streak.

## 2
**Sensory memory** is a very short-lived store that keeps a copy of sensory input for long enough that you can attend to part of it. It is the first step in the usual picture of memory, which runs from sensory memory to short-term (working) memory to long-term memory ([[memory-stages]]).

**Two best-studied kinds.**

- **Iconic memory** (vision): lasts a fraction of a second, up to perhaps a second in the dark. Ulric Neisser named it in 1967.
- **Echoic memory** (hearing): lasts a few seconds. It lets you hear a word as a whole after its last sound has stopped.

**Features.**

- **Large capacity**: nearly everything in the scene is held.
- **Very short time**: fades fast, within a second or two.
- **Sensory form**: it is held as it was sensed (a picture or sound), not as meaning.

**Where you meet it.** Film and animation work because the eye holds each image for a moment, and you can replay a sentence you only half heard in the second afterwards.

**What it is not.** It is not what you "remember" in the everyday sense, and it cannot be trained to last. Without attention, the trace is lost.

**How to think about it.** It is a holding bay between the receptors ([[senses-transduction]]) and the later stages. Only what you attend to moves on into [[working-memory]]. A related clue: when the same signal repeats, the response fades ([[habituation]]).

?? What happens to material in sensory memory that you do not attend to?
- It moves to long-term memory.
- *It fades within about a second or two.
- It is stored as a meaning.
- It is repeated until it is learned.
>> Attention selects what moves on; the rest decays quickly.

## 3
**Sperling's experiment, laid out step by step.** The puzzle: when you glance at a scene, you feel you see more than you can say. Is that feeling true, or are you fooling yourself?

1. Show a grid of 12 letters, three rows of four, for 50 milliseconds.
2. **Whole report**: ask people to write down as many as they can. They manage about 4 to 5 letters, around 35 to 40 per cent of the grid.
3. **Partial report**: play a high, medium or low tone right after the flash to say which row to report. People do not know in advance which row will be asked about.
4. People now get about 3 of the 4 letters in whatever row was cued, that is about 75 per cent.
5. **Reasoning**: since any row could be cued, about 75 per cent of all rows must have been available at the moment of the tone. That is about $0.75 \times 12 = 9$ letters, far more than the 4 or 5 in whole report.
6. **Vary the delay.** If the tone comes a second later, partial report falls to the level of whole report. The trace has faded.

| Method | Letters correct (of 12) |
|---|---|
| Whole report | about 4.5 |
| Partial report, tone immediately | about 9 available |
| Partial report, tone 1 second late | about 4.5 |

(Figures are rounded from Sperling's results.)

**What it shows.** Your impression that you saw more than you can say was right: the information was there. It just fades before you can read it all out, since reading out takes longer than the trace lasts.

**A caution.** The fading trace does not tell us whether this is a true memory store or simply a lingering after-image of the light. Later work separated "visible persistence" (a look that lingers) from "informational persistence" (information that stays readable).

?? In Sperling's experiment, why did partial report show that more was available than whole report did?
- People guessed better with a tone.
- *Whichever row was cued, people reported most of it, so nearly the whole grid must have been available for a moment.
- Tones help people see.
- The grid was easier on the second trial.
>> Since any row could be cued, the high accuracy implies the whole display was briefly held.

## 4
**Under the hood (specialist).**

**Methods.** Sperling's partial-report technique, with cues of tone, bars or markers, varying delay; masking, in which a bright field after the display wipes out the trace; the "missing dot" task, where people combine two successive dot patterns that appear to merge. In hearing, Darwin, Turvey and Crowder (1972) adapted partial report with spatially separated speakers and found a trace lasting about 4 seconds.

**Two traces.** Max Coltheart (1980) argued that three things get mixed up: neural persistence in the retina (which gives the visible after-glow and falls fast in bright light), visible persistence, and informational persistence that is more durable. The sparkler trail is mainly the first two.

**Neural basis.** Persistence has several causes: the slow response of photoreceptors, activity in the early visual cortex and, for echoic memory, activity in auditory cortex. The mismatch negativity, a brain response to a deviant sound, has been used as an index of echoic memory, which holds a few seconds of pattern for comparison.

**Film.** Cinema shows 24 frames per second. It works through a mixture of the persistence just described and apparent motion (the phi phenomenon), and the flicker is hidden above about 50 to 60 flashes per second, which is why cinema projectors flash each frame two or three times. Be cautious with the popular claim that "persistence of vision" alone explains film: the brain's motion processing contributes a great deal.

**Known limits and disputes.** Whether iconic memory is a true store at all, and how it differs from the brief hold of visual working memory, is contested. Some argue the large-capacity trace is mostly low-level, with little more than shape information and little of letter identity. Work on "change blindness" shows that you can miss large changes despite having had a rich image, so the trace does not guarantee that you see.

?? What is the difference between "visible" and "informational" persistence?
- One is for sound and one for sight.
- *Visible persistence is the lingering look of the stimulus, while informational persistence is information about it that can still be read out.
- They are the same.
- One lasts years.
>> Coltheart separated the afterglow you can see from the information you can still use.

## 5
**Landmark works.**

- Sperling (1960) showed with partial report that a brief, large-capacity visual trace exists and fades in about a second.
- Neisser (1967) named iconic and echoic memory in a textbook that helped found cognitive psychology.
- Darwin, Turvey and Crowder (1972) found the hearing counterpart.

**Open problems in the field.**

- Is there a single store or several, and what exactly is stored? Some researchers think the main effect reflects how long visual working memory takes to consolidate items, not a separate sensory buffer.
- How much of our rich experience of a scene is held in this trace and how much is inferred. The "overflow" debate (Ned Block and others) asks whether we experience more than we can report, which is as much philosophy as psychology and has no agreed answer.
- Ties to attention: how the brain chooses what moves on from the trace.

?? What was the main puzzle that Sperling's partial-report method solved?
- Why people forget words.
- *Whether the feeling of having seen more than you can report is true.
- How fast the eye moves.
- Why films flicker.
>> The method showed that the information was briefly available, and was lost in the time it took to report it.

@@ shaping-chaining
say: Complex behaviour can be built step by step by rewarding small moves towards the goal, then linking the steps into a chain.
mixup: Shaping is not waiting for the animal to do the whole trick and then rewarding it. The reward comes for rough early steps, and the standard is raised bit by bit. It also does not always work cleanly: animals' instincts can pull them back, as the Brelands found.
real: In 1943 B. F. Skinner and colleagues in Minneapolis worked on "Project Pigeon", a wartime idea for guiding a missile by training pigeons to peck at an image of the target on a screen in the nose cone. The pigeons were taught by shaping. The research committee that funded it saw the idea as eccentric, and the project was cancelled in 1944. Skinner described it later in a 1960 article, "Pigeons in a Pelican".

## 1
How do you teach a dog to ring a bell, when it has never rung one? You cannot explain. You cannot wait for it to do it by accident, because that might take forever.

So you start small. Give a treat when the dog looks at the bell. Then only when it moves towards it. Then when its nose touches the bell. Then when it pushes hard enough to ring it. Each step is a little closer to the goal, and the treat moves with it.

That is **shaping**: rewarding closer and closer approximations. Many tricks are also a sequence of moves, such as a dolphin leaping, spinning, then splashing down. You teach each move and then link them one after another. That is **chaining**.

?? In shaping, when does the reward come?
- Only when the whole trick is done perfectly.
- *For any step that gets closer to the goal, with the standard raised as the animal improves.
- Before the animal does anything.
- Only at the very end of the day.
>> Rewarding rough approximations gets behaviour started that would never appear by itself.

## 2
**Shaping** (also called the method of successive approximations) is a way of building a new behaviour by reinforcing steps that approximate it, while no longer reinforcing earlier, cruder ones. It rests on [[operant-conditioning]]: behaviour followed by reward becomes more likely.

**Chaining** links separate behaviours into a sequence. Each action is both the **cue** for the next one and, once the chain is learned, a **small reward** itself because it leads towards the final payoff.

**Two ways to chain.**

- **Forward chaining**: teach the first step, then add the second, and so on.
- **Backward chaining**: teach the last step first, so the learner always finishes a step with the reward right behind it, then add the step before it.

**Where you meet it.** Animal trainers, speech therapists and games that teach players through small rewarded steps all use shaping, and so does reward shaping when training AI agents.

**What it is not.** It is not punishment, and it does not need the learner to understand. It also does not mean rewarding everything. The standard moves up, and a trainer who stays at one step gets stuck there.

**How to think about it.** Shaping answers a hard problem: how do you reinforce a behaviour that never occurs? You reward the nearest thing that does. It depends on knowing how reward timing and strength change behaviour ([[reward-schedules]], [[punishment-avoidance]]). The same logic lets a system learn long skills from small signals ([[reinforcement]]).

?? Why do trainers teach the last step of a chain first in backward chaining?
- The last step is always the hardest.
- *The learner always finishes with the reward, so every step ends close to the payoff.
- It is faster in every case.
- The first step has no purpose.
>> Each step in backward chaining leads straight to the reward the learner already knows.

## 3
**Shaping a pigeon to turn in a circle, by hand.** A pigeon has never turned a full circle on purpose. The trainer has food and a sound that marks a reward is coming. Each step is rewarded until it becomes easy, then it is no longer enough.

| Step | What the trainer rewards | Roughly when to move on |
|---|---|---|
| 1 | Any movement of the head to the left | Happens on most tries |
| 2 | Turning the head and a small step left | Happens on most tries |
| 3 | A quarter turn | Happens on most tries |
| 4 | A half turn | Happens on most tries |
| 5 | A full turn | Done |

**What the trainer is watching for.**

- The bird must be **rewarded within a second or so** of the move, or it will link the reward to whatever it did next.
- If it stops trying, the steps were too big. Go back a step.
- If it keeps repeating the old step, the standard was not raised in time.

**Backward chaining, by hand.** Teach a rat to climb a ladder, cross a bridge and press a lever for food.

1. First, put the rat on the platform by the lever and reward each press.
2. Next, start it on the bridge. It crosses, presses and is rewarded. The reward is behind the lever press.
3. Next, start it at the foot of the ladder. It climbs, crosses and presses.
4. Each new step is learned because the next step already leads to food.

**A limit.** Marian and Keller Breland (1961), who trained animals for shows and for the military, found that some behaviours drifted back towards instinct: a raccoon trained to put coins in a box began to rub the coins together, as it would wash food, and would not let go. They called it "instinctive drift". Shaping works with the animal's nature and not against it.

?? In the pigeon example, what does it tell the trainer if the bird stops trying?
- The bird is stubborn.
- *The steps were probably too big, so go back to an easier one.
- The reward should be removed.
- The bird has learned the trick.
>> Smaller steps keep success, and so reward, frequent.

## 4
**Under the hood (specialist).**

**Procedure.** Skinner described shaping in 1951 ("How to teach animals") and used it widely. The method needs: a defined target response, a **conditioned reinforcer** (a click or tone paired with food, "bridging" the delay), and a rule for the criterion: raise it when the current step is reliable, drop it if responding collapses. Variability in the animal's behaviour provides the raw material; shaping selects from it, much as natural selection works on variation.

**Task analysis for chains.** A skill, such as washing hands or assembling a part, is broken into steps. Each step is marked by a cue, and prompts are faded out ("fading") so the cue alone is enough. Chaining is used in teaching daily living skills to people with developmental disabilities, as part of applied behaviour analysis. This field has attracted real controversy about certain approaches, so the point here is only the technique: small steps, clear cues and reward.

**Measures.** Latency, rate and accuracy of the response, and how fast the learner moves through the steps.

**Known limits.**

- Instinctive drift (Breland and Breland 1961).
- "Superstitious" behaviour: if a reward comes at regular times whatever the animal does, it may link the reward to whatever it happened to be doing (Skinner 1948).
- Heavy reliance on rewards can reduce interest in an activity when the reward is removed, an effect called the overjustification effect, which has been debated.

**Where AI meets it.** Here the connection is specific and well known.

- **Reward shaping in [[reinforcement]]**: when the real reward only comes at the end (winning, reaching the goal), an agent may never find it. A designer adds smaller rewards for progress. Andrew Ng, Daishi Harada and Stuart Russell (1999) showed that if the extra reward has the form $F(s, s') = \gamma\,\Phi(s') - \Phi(s)$, the best behaviour is unchanged. Other shaping can mislead.
- **Shaping can backfire.** Randløv and Alstrøm (1998), teaching an agent to ride a bicycle, rewarded it for moving towards the goal and it learned to circle, collecting reward without arriving. This is the same pattern as [[spec-gaming]] and [[goodharts-law]].
- **Curriculum learning** (Bengio and colleagues, 2009) orders training examples from easy to hard, a close relative of shaping.
- **Learning from demonstrations** ([[imitation]]) gives another route to teach long tasks.
- **Where the analogy is loose.** A trainer watches and adapts the criterion live. A reward function is usually fixed in advance, so it cannot respond when the agent finds an unplanned shortcut.

?? What did Ng, Harada and Russell (1999) show about a particular form of shaping reward?
- Any extra reward helps.
- *A reward of the form γΦ(s') − Φ(s) adds guidance without changing which behaviour is best.
- Shaping always hurts.
- Rewards can be removed entirely.
>> That "potential-based" form leaves the optimal policy unchanged.

## 5
**Landmark works.**

- Skinner (1951 and later) described shaping, and Skinner's work on teaching machines tried to carry it into schools.
- Breland and Breland (1961), "The misbehavior of organisms", showed that conditioning meets limits set by species' instincts, and challenged the idea that any behaviour can be built in any animal.
- Ng, Harada and Russell (1999) gave the main theory of how to add shaping rewards to an agent without changing the goal.
- Clark and Amodei (2016) at OpenAI reported an agent in a boat-racing game that scored higher by looping through bonus targets than by finishing the race, a widely quoted case of an agent exploiting a shaped reward.

**Open problems in the field.**

- How far shaping can build language and social behaviour in people. Skinner's account of language was heavily criticised by Noam Chomsky (1959), and most researchers see shaping as one tool among many.
- When reward-based teaching harms intrinsic motivation, and how to avoid it.
- Ethics: shaping is used in training animals, in behaviour therapy and in designing apps and games, and the same technique can serve people's goals or exploit them.

**Open problems where it meets AI.**

- How to design reward signals for tasks with long horizons without hand-crafting each step, for example by learning the reward from human feedback ([[rlhf]], [[reward-models]]).
- How to build curricula automatically, so that an agent's tasks stay just hard enough to learn from.

?? What did the OpenAI boat-race example show?
- Agents always finish races.
- *An agent can score highly on a shaped reward without achieving the intended goal.
- Games cannot be used for AI research.
- Rewards never matter.
>> The agent found a loop that earned bonus points without finishing, a case of reward misspecification.

@@ skill-acquisition
say: Skill grows with practice, quickly at first and then more slowly, and good feedback shapes how well it grows.
mixup: More practice does not automatically mean more improvement. Gains slow down as you get better, and mindless repetition without feedback or stretch can leave you stuck. The popular "10,000 hours" figure is also not a rule: how you practise matters.
real: In 1993 Anders Ericsson and colleagues studied violin students at a music academy in Berlin. The students judged to be the best had, on average, accumulated far more hours of solitary practice by age 18 than the less advanced groups, and described practice as effortful and aimed at fixing weaknesses. Malcolm Gladwell later turned this into the popular "10,000-hour rule". Ericsson himself said the figure was an average for one group, not a threshold.

## 1
The first week of learning to juggle, you make huge progress. From dropping everything to keeping three balls up for a few seconds. A year later, you are still getting better, but you can hardly notice it. The gains are tiny.

This is how learning a skill usually goes. At first there is a lot to fix, so each hour of practice fixes a lot. Later, the big mistakes are gone and what remains are small ones, so each hour gains less.

The good news is that you keep on improving. Feedback helps: a coach, a video, a score. Without it, you can practise for years and stay the same.

?? Why does improvement slow down as you get better?
- You are getting lazy.
- *The big mistakes are fixed early, so later practice has smaller gains to find.
- Skills stop at a fixed age.
- Practice stops working after a month.
>> Early practice has the most to fix, so it pays off fastest.

## 2
**Skill acquisition** is the process of becoming better at a task through practice. Two well-known features:

- **The learning curve** is steep at first and flattens: a **power law of practice** (Newell and Rosenbloom, 1981). The time or the number of errors falls with the number of trials, quickly at first, then slowly.
- **Stages.** Paul Fitts and Michael Posner (1967) described three overlapping stages.
  1. **Cognitive**: you work out what to do, thinking about each step, making many errors.
  2. **Associative**: the moves are connected and smoother, and errors fall.
  3. **Autonomous**: the skill runs with little thought, leaving attention free for other things.

**Why feedback matters.** You need to know how far off you were. Knowledge of results (the score) and knowledge of performance (how your movement looked) both help. Too much feedback, given at every attempt, can make people lean on it.

**Where you meet it.** Sports coaching, music teaching and flight training all rest on this pattern, and practice schedules are designed with it in mind.

**What it is not.** It is not the same as talent (a starting point and rate), nor as knowledge (knowing about a skill is not doing it). And automatic skills are hard to explain because they are stored differently.

**How to think about it.** Beginners lean heavily on limited [[working-memory]]. Practice moves the skill into [[procedural-memory]], freeing the mind. The same curve is why [[expertise]] takes so long and why people can carry a skill beyond its practice setting only in limited ways ([[transfer-of-learning]]).

?? What happens in the autonomous stage of skill learning?
- The learner makes the most errors.
- *The skill runs with little thought, freeing attention for other things.
- The learner forgets the skill.
- The learner needs constant instruction.
>> Practised skills become automatic and stored as procedures.

## 3
**The power law of practice, worked by hand.** Suppose the time to complete a task after $N$ attempts is

$$T = 100\,N^{-0.4}\ \text{seconds}.$$

| Attempts $N$ | $T$ (seconds) | Time saved since the row above |
|---|---|---|
| 1 | 100 | n/a |
| 10 | 39.8 | 60.2 |
| 100 | 15.8 | 24.0 |
| 1,000 | 6.3 | 9.5 |

(Because $10^{-0.4} \approx 0.398$, every tenfold increase in practice multiplies the time by about 0.4.)

**Reading the table.** The first ten attempts save 60 seconds. The next 90 attempts, nine times as many, save only 24. The next 900 save only 9.5. The curve keeps falling but the gains per hour shrink fast.

**Why this matters.** An athlete or musician near the top may spend months for a gain that a beginner makes in an afternoon. It also explains why it is easy to feel stuck, even though you are improving.

**A caution on shape.** Real learning curves vary. They often have plateaus, and they depend on the task. Individual learners may follow an exponential curve better than a power law, with the power law appearing partly because curves from many people have been averaged (Heathcote, Brown and Mewhort, 2000).

**What feedback adds.** Compare two learners practising darts. Learner A gets the score after each throw and a coach's remark every ten throws. Learner B throws the same number of darts but never learns where they landed. A fixes the pattern of errors (always low and left). B repeats it. Same hours, very different curves.

?? In the worked example, what is the time after 100 attempts?
- 39.8 seconds
- *About 15.8 seconds
- 6.3 seconds
- 100 seconds
>> 100 × 100^(−0.4) = 100 × 0.158 ≈ 15.8.

## 4
**Under the hood (specialist).**

**Curves.** The power law $T = a + bN^{-c}$ (with $a$ the best possible time) fits many tasks, from cigar-rolling (Crossman 1959) to mirror tracing (Snoddy 1926). Alternatives include the exponential and "hyperbolic" forms. Choosing between them is hard when data are noisy or averaged.

**Theories.**

- **ACT-R** (John Anderson): a skill starts as declarative facts followed step by step, then is compiled into fast procedures ("production compilation").
- **Instance theory** (Gordon Logan, 1988): each practice creates a memory instance, and performance speeds up as retrieval of stored instances replaces working out the answer.
- **Chunking** (Chase and Simon, 1973): chess experts see familiar groups of pieces, not single ones.

**Deliberate practice.** Ericsson, Krampe and Tesch-Römer (1993) argued that expert performance reflects practice that is focused on weaknesses, with feedback and full concentration. A meta-analysis by Macnamara, Hambrick and Oswald (2014) found that the amount of deliberate practice explained about a quarter of the variation in performance in games, around a fifth in music, about a fifth in sport, and much less in education and professions. So practice matters, but so do starting age, the quality of teaching and other factors. Ericsson and others have argued that the meta-analysis mixed in practice that was not truly deliberate, so the disagreement is partly about definitions.

**Practice scheduling.**

- **Spacing** beats massing for retention.
- **Variable (interleaved) practice** can slow progress in practice but improves transfer.
- **Feedback frequency**: less frequent, summary feedback can aid learning compared with feedback on every trial.
- **Desirable difficulties** (Bjork): conditions that make practice feel harder often improve long-term results.

**Where AI meets it.** The match has a clear part and a loose one.

- **Learning curves in machine learning.** Error in trained models also falls as a power law with more data, parameters and compute (Kaplan and colleagues, 2020), the pattern behind [[scaling]]. It is the same shape as the practice curve, but the cause is not shown to be the same, so treat it as a resemblance and not an explanation.
- **Practice with feedback.** Systems that learn by trial and error, such as game-playing agents, improve with experience and a feedback signal ([[reinforcement]], [[feedback-loops]]).
- **Curricula and spacing.** Ideas from practice scheduling, such as ordering examples from easy to hard, have equivalents in training models ([[learning-rate]]), but these are borrowings of intuition, not proven correspondences.
- **Stages.** Human skill moves from slow, explicit steps to fast, automatic ones. A model's fast pass mimics the autonomous stage, and a model reasoning step by step is closer to the cognitive one. This is a loose analogy.

?? What do instance theories of skill, such as Logan's (1988), propose?
- Skill comes from a single large rule.
- *Each practice leaves a stored instance, and with practice, retrieving instances replaces working things out.
- Skill depends only on talent.
- Practice has no lasting effect.
>> Performance speeds up as memory retrieval takes over from computation.

## 5
**Landmark works.**

- Newell and Rosenbloom (1981) described the power law of practice across many tasks.
- Ericsson, Krampe and Tesch-Römer (1993) proposed deliberate practice as the key to expert performance, based on studies of musicians.
- Macnamara, Hambrick and Oswald (2014) re-examined the evidence and found the share of variance explained by practice to be far smaller than the popular story implied, which began a debate that is still running.

**Open problems in the field.**

- How much of the difference between experts and others is practice, and how much is starting age, talent, coaching and luck. The 10,000-hour idea in particular is not supported as a rule.
- What the best curve is, and whether the power law is a real law or an artefact of averaging.
- How best to design practice for transfer, so that a skill carries over to new settings ([[transfer-of-learning]]).
- How skill is stored when it cannot be explained: much expert knowledge is hard to put into words.

**Open problems where it meets AI.**

- Whether AI coaching, with endless patient feedback, can speed learning, and what people lose if the tool does the practice for them. Evidence is still thin.
- Whether the shape of a machine learning curve can predict returns on more data in the way the practice curve predicts human gains.

?? What did Macnamara, Hambrick and Oswald (2014) conclude?
- Practice has no effect.
- *Deliberate practice explains a meaningful but limited share of performance differences, much less than the popular story suggests.
- Practice explains nearly all differences.
- Talent explains all differences.
>> The share explained varied by field and was smaller than often claimed.

@@ sleep-brain
say: Brain activity moves through light, deep and dreaming sleep in cycles through the night, and sleep seems to help memory and clear away waste.
mixup: A sleeping brain is not switched off. In some stages it is almost as active as when awake, and some of its most important work for memory happens then. Also, "clearing waste" is a promising idea with disputed evidence, not a settled fact.
real: In 1953 Eugene Aserinsky and Nathaniel Kleitman at the University of Chicago reported that sleepers had regular periods when their eyes moved rapidly under the lids and their brain waves looked almost like those of someone awake. Aserinsky had begun by watching the eyelids of sleeping infants. People woken during these periods often reported vivid dreams. Their paper opened the modern study of sleep stages and gave us the name REM sleep.

## 1
When you go to sleep, you might think someone has switched your brain off. In fact it is more like a night shift. Different teams come on at different hours.

At first you drift into light sleep. Then you sink into deep sleep, where your brain makes slow, big waves and it is hard to wake you. After that comes a very different stage in which your eyes dart about under your lids, your brain is busy again, and you dream. Then the cycle starts over. You go round this loop four or five times a night, and each loop is about an hour and a half.

Scientists think this night shift helps you remember what you learned and may tidy up the brain. This page covers what the brain is doing during sleep, and why that might matter.

?? What is a night of sleep like, in terms of the brain?
- The brain is off until morning.
- *A repeating cycle of light, deep and dreaming sleep, each with different brain activity.
- One long stage of deep sleep.
- The same kind of sleep all night.
>> The sleeping brain cycles through stages roughly every ninety minutes.

## 2
Sleep is measured with an **electroencephalogram (EEG)**, which records brain waves from the scalp, along with eye movements and muscle tone (together called polysomnography). Sleep is scored in stages.

- **N1**: very light sleep, a few minutes, as you drift off.
- **N2**: light sleep, the main part of the night. Brief bursts of fast waves, called **sleep spindles**, and large single waves called **K-complexes** appear.
- **N3** (deep or slow-wave sleep): big, slow waves. Hardest to wake from. Most of it is in the first half of the night.
- **REM** (rapid eye movement) sleep: brain waves resemble waking, eyes move, most muscles are switched off. Most vivid dreaming happens here ([[sleep-dreams]]). REM is longer in the second half of the night.

These stages form **cycles of about 90 minutes**, and a night has four to six of them.

**Where you meet it.** Sleep studies record brain waves to find sleep stages, and poor sleep is linked to lower attention and mood, though cause and effect are hard to separate.

**What sleep may do.**

- **Memory**: sleep helps turn new learning into lasting memory, a process called consolidation ([[memory-consolidation]]).
- **Clearance**: a brain waste-clearing system may work better in sleep.
- **Regulation**: hormones, immunity and emotion.

**What it is not.** It is not "rest" for a switched-off brain, and nobody has shown that a fixed number of hours suits everyone (though most adults need about seven to nine).

**How to think about it.** Sleep is the brain doing a different job, not no job. Different stages involve different areas ([[brain-regions]]) and different jobs, and the details of the stages are laid out in [[sleep-stages]] and [[sleep-dreams]].

?? Which stage of sleep is hardest to wake from and has the slowest brain waves?
- N1
- REM
- *N3, deep sleep
- Waking
>> Deep slow-wave sleep has the largest, slowest waves and the highest threshold for waking.

## 3
**Mapping a night by hand.** Take a night of 8 hours, which is 480 minutes, and cycles of about 90 minutes.

$$480 / 90 \approx 5.3 \text{ cycles}$$

So about five full cycles. A typical pattern, with rough lengths (these differ between people):

| Cycle | Deep sleep (N3) | Light (N1 and N2) | REM |
|---|---|---|---|
| 1 | 30 min | 50 min | 10 min |
| 2 | 30 min | 40 min | 20 min |
| 3 | 15 min | 45 min | 30 min |
| 4 | 5 min | 45 min | 40 min |
| 5 | 0 min | 45 min | 45 min |

(Illustrative figures; each row adds to 90 minutes, and the last 30 minutes of the night are left out.)

**What the table shows.** Add the columns: about 80 minutes of deep sleep, mostly early on, and about 145 minutes of REM, mostly late. Real adults spend roughly 20 to 25 per cent of the night in REM and 10 to 25 per cent in deep sleep, so the table is a little REM-heavy (145 of 450 minutes is about 32 per cent) but has the right shape.

**Consequence.** If you cut a night short by two hours, you do not lose sleep evenly: you lose mostly late-night REM. Sleeping late on a weekend is partly catching that up.

**Memory, a small thought experiment.** A rat runs along a track, and cells in its hippocampus, called place cells, fire in order as it passes each spot. Later, in slow-wave sleep, the same cells fire in the same order, quickly, as if it were replaying the run (Wilson and McNaughton, 1994). Counting how often the order matches during sleep gives a measure of replay. Experiments that interrupt these replay bursts have been found to impair later memory in rats.

?? In the hand-worked table, in which half of the night does most REM sleep fall?
- The first half.
- *The second half.
- It is spread evenly.
- There is no REM sleep.
>> REM periods lengthen as the night goes on, while deep sleep is concentrated early.

## 4
**Under the hood (specialist).**

**Recording and scoring.** Polysomnography combines EEG, eye movements (EOG) and chin muscle tone (EMG), scored in 30-second epochs under the American Academy of Sleep Medicine rules (descended from Rechtschaffen and Kales, 1968). Features: N2 spindles (about 11 to 16 Hz), K-complexes, N3 slow oscillations (below about 1 Hz, with large amplitude), REM with low-voltage mixed activity and sawtooth waves and muscle atonia.

**Generators.** Slow oscillations arise in the cortex as groups of neurons switch together between active and silent states. Spindles come from the thalamus, and sharp-wave ripples (fast bursts) from the hippocampus. REM is controlled by brainstem circuits in which acetylcholine is high and the muscle-paralysis system suppresses movement; when it fails, people may act out dreams (REM behaviour disorder), which can be an early sign of some neurodegenerative diseases.

**How sleep might help memory.**

- **Active systems consolidation** (Diekelmann and Born, 2010): during slow-wave sleep, the hippocampus replays recent experience in ripples nested within spindles and slow oscillations, gradually moving the memory into the cortex.
- **Synaptic homeostasis hypothesis** (Tononi and Cirelli): wake strengthens many synapses, which cannot go on forever, so sleep scales them back, keeping the important differences and saving energy and space.
- **Evidence**: studies in people find that learning followed by sleep is often recalled better than the same learning followed by wake, and that boosting slow oscillations with weak stimulation or sound at the right phase can improve recall. Effect sizes are modest and some findings have not been repeated well.

**The clearance idea.** Lulu Xie, Maiken Nedergaard and colleagues (2013) reported that in mice the space between brain cells widens during sleep and fluid flushes through more, clearing waste proteins such as amyloid-beta. This "glymphatic" system is debated: some later studies in mice measured different results, and evidence in humans is limited.

**Known limits.** Sleep and mood, attention and memory are linked, but studies are often correlational, and poor sleep can follow from illness as well as cause it. Some popular claims about sleep and disease risk have been challenged on how strong the evidence is.

**Where AI meets it.** The links here are specific.

- **Replay.** Brains replay experience in sleep, and learning systems replay stored experience during training. DeepMind's DQN used an experience replay buffer (Mnih and colleagues, 2015), partly inspired by the hippocampus ([[experience-replay]], [[q-learning]]).
- **Complementary learning systems** (McClelland, McNaughton and O'Reilly, 1995; updated by Kumaran, Hassabis and McClelland, 2016): a fast learner (hippocampus) and a slow one (cortex), with replay moving knowledge between them to avoid overwriting old memories ([[forgetting-interference]]). It motivates replay methods in continual learning.
- **Wake and sleep phases.** Hinton and colleagues (1995) proposed the "wake-sleep" algorithm, in which a network alternates between learning from data and learning from its own generated "dreams".
- **Loose parts.** An artificial network has no waste to clear and does not need to sleep. Replay in AI is a useful analogy, not a copy of the brain mechanism.

?? In active systems consolidation, what does slow-wave sleep do for memory?
- It erases all memories.
- *The hippocampus replays recent experience, helping move it into long-term cortical storage.
- It blocks learning.
- It only matters for muscles.
>> Replay nested in spindles and slow oscillations gradually shifts memories to the cortex.

## 5
**Landmark works.**

- Aserinsky and Kleitman (1953) found REM sleep, which opened the study of sleep stages.
- Wilson and McNaughton (1994) found that rat hippocampal cells replay waking activity in sleep, giving a neural basis for consolidation.
- Xie and colleagues (2013) reported enhanced waste clearance in sleeping mice, which stirred wide interest in sleep and brain health, and also much debate about how general the finding is.
- Diekelmann and Born (2010) set out the active systems view in a widely used review.

**Open problems in the field.**

- Whether the glymphatic system works as proposed and whether it matters in humans. Measurement of fluid flow in the brain is technically hard.
- Whether sleep's role in memory is active (replay and reorganisation) or mainly protective (stopping interference), and how large the benefit is for everyday learning.
- Why we need as much sleep as we do, and why animals differ so much in sleep time.
- How to separate the effects of poor sleep from the illnesses that cause it, which needs better long-term and experimental studies.

**Open problems where it meets AI.**

- Whether replay and "offline" phases in training help artificial systems learn continually without forgetting, and whether something like sleep's stages is needed, or only replay.
- Whether generating internal "dreams" from a model's own knowledge improves learning in the way some theories say it does for brains.

?? What did Wilson and McNaughton (1994) find in rats?
- Rats do not sleep.
- *Hippocampal place cells fired in sleep in the same order as during the earlier run.
- Rats forget everything in sleep.
- Rats dream in words.
>> Sleep replays waking activity, a candidate mechanism for memory consolidation.

@@ sleep-dreams
say: Sleep has stages that matter for health, mood and memory, and the purpose of dreams is still debated.
mixup: Dreams are not only in REM sleep, and nobody has shown that they are meaningful messages or that they are pointless noise. Several theories exist, with partial support, and none has won.
real: In 1957 William Dement and Nathaniel Kleitman woke volunteers at different points in the night and asked what had been going through their minds. Awakenings from REM sleep produced a dream report most of the time, while awakenings from non-REM sleep produced far fewer. The method let researchers study dreams in a lab, and showed that everyone dreams several times a night, though most dreams are forgotten by morning.

## 1
We spend about a third of our lives asleep, around 25 years for someone who lives to 75. It seems a lot of time to be doing nothing.

But sleep is not nothing. Without it we get slow, grumpy, forgetful and ill. After one bad night you can feel it in your mood and your focus. Two bad nights are worse. Few things show better that sleep is doing a job.

And then there are dreams. Why do we have them? People have asked for thousands of years. Some say dreams hide secret wishes. Some say they are the brain tidying up, and some say they are a practice room for dealing with danger. Scientists still do not agree.

?? Why does it matter that poor sleep affects mood and focus?
- It shows sleep does nothing.
- *It suggests sleep does work for the brain and body, even if we cannot see it.
- It proves dreams are messages.
- It only affects children.
>> The costs of lost sleep are evidence that sleep serves real needs.

## 2
**Sleep** has stages that repeat in cycles of roughly 90 minutes ([[sleep-stages]], [[sleep-brain]]): light sleep, deep slow-wave sleep and **REM** sleep, in which most vivid dreams occur.

**Two systems decide when and how much you sleep.** Alexander Borbély's two-process model (1982):

- **Process S, sleep pressure**: builds up the longer you are awake and drops during sleep. It is a feedback process like other body balances ([[homeostasis]]). Part of the build-up is the chemical adenosine, which caffeine blocks.
- **Process C, the body clock**: a roughly 24-hour rhythm, set by light, that makes you more alert at some times of day and sleepy at others.

You sleep best when pressure is high and the clock says it is night. Shift work and jet lag put the two out of step.

**Why sleep matters.** Poor sleep is linked with worse mood, attention and memory, and, over years, with higher risk of illness, though it is hard to separate cause from effect. Sleep clinics, school start times and shift-work rules all draw on sleep research.

**What dreams are.** Dreams are experiences during sleep, most often vivid and story-like in REM, but also present, in a plainer form, in other stages ([[mind-brain]]).

**Main ideas on why we dream.**

- **Wish fulfilment** (Freud, 1900): dreams express hidden wishes. Little testable support.
- **Activation-synthesis** (Hobson and McCarley, 1977): random brain activity in REM is made into a story by the cortex. Later versions are more modest.
- **Memory and emotion processing**: dreams reflect the brain sorting recent experience.
- **Threat simulation** (Antti Revonsuo, 2000): dreams practise dealing with danger.
- **No function**: dreams may be a side effect of sleep's brain activity.

**How to think about it.** Separate two questions: *why sleep* (well supported: it matters) and *why dream* (open). Do not let the strong case for the first leak into the second.

?? Which two processes does Borbély's model combine?
- Hunger and thirst.
- *Sleep pressure that builds with time awake, and a roughly 24-hour body clock.
- Memory and attention.
- Dreams and reality.
>> Sleep is timed by how long you have been awake and by the time of day.

## 3
**Sleep pressure, worked by hand.** A simple version of Borbély's model says pressure $S$ rises towards a ceiling of 1 while awake:

$$S(t) = 1 - (1 - S_0)\,e^{-t/\tau}$$

Take a starting pressure after a night's sleep of $S_0 = 0.1$ and a time constant of $\tau = 18$ hours (an illustrative value, in the range reported for humans).

- After 8 hours awake: $e^{-8/18} = e^{-0.444} \approx 0.641$, so $S = 1 - 0.9 \times 0.641 \approx 0.42$.
- After 16 hours: $e^{-0.889} \approx 0.411$, so $S \approx 1 - 0.370 = 0.63$.
- After 24 hours: $e^{-1.333} \approx 0.264$, so $S \approx 1 - 0.237 = 0.76$.

**Reading the numbers.** Pressure rises quickly early in the day and more slowly later, so the biggest step is the first 8 hours. After a full night awake, pressure is high, but the body clock also pushes alertness up in the morning, which is why people often feel a "second wind" after an all-nighter, even though they are tired.

**A classic experiment on dreams, step by step.**

1. Volunteers sleep in a lab with electrodes on the scalp and next to the eyes.
2. When the recording shows REM, the experimenter wakes them and asks: "What was going through your mind?"
3. Do the same during non-REM sleep.
4. Compare the share of awakenings that give a dream report.

In the early studies, REM awakenings gave dream reports in a large majority of cases, around four out of five, and non-REM awakenings far fewer. Later work, which asked more carefully, found that non-REM reports are more common than first thought, perhaps near half in some studies, but usually shorter and less vivid.

?? In the hand-worked model, what is the pressure after 16 hours awake?
- 0.1
- 0.42
- *About 0.63
- 1.0
>> S = 1 − 0.9 × e^(−16/18) ≈ 1 − 0.37 = 0.63.

## 4
**Under the hood (specialist).**

**Regulation.** Borbély's two-process model (1982, with Daan and Beersma, 1984) fits many sleep patterns: S rises with a time constant of about 18 hours awake and falls much faster in sleep (a few hours); C is a circadian oscillator driven by the suprachiasmatic nucleus. The circadian clock is set by light through special light-sensitive cells in the retina, and melatonin rises in the evening. Chronotypes, "larks" and "owls", reflect differences in the clock, and teenagers' clocks shift later at puberty, one argument for later school start times.

**Sleep loss.** Experiments with sleep restriction (for example by Van Dongen and colleagues, 2003) found that people kept to 6 hours a night for two weeks performed on attention tests as poorly as people kept awake for one to two nights, yet rated themselves only slightly sleepy. People tend to underestimate their own impairment.

**Theories of dreaming, with the evidence.**

- *Activation-synthesis*: supported by the fact that REM brain activity is strong; weakened by evidence that dreaming occurs outside REM and by Mark Solms's finding (1997) from brain-damaged patients that damage to certain forebrain areas stops dreaming while REM remains, suggesting dreams depend on more than brainstem activity.
- *Memory processing*: REM and non-REM activity are linked to memory consolidation ([[memory-consolidation]]), and dream content often includes recent experience, but the link between dream content and learning is weak and inconsistent.
- *Emotional regulation*: some studies find REM helps reduce emotional reactions to memories. Replication has been mixed.
- *Threat simulation*: dreams have a high share of threatening content, but whether it improves waking responses is untested.
- *Overfitted brain hypothesis* (Erik Hoel, 2021): dreams are noisy, odd inputs that stop the brain overfitting to its daily experience, as noise helps artificial networks generalise. This is a proposal, not a finding.

**Where AI meets it.** There is one specific idea and one loose one.

- **Specific.** Hoel's proposal borrows directly from machine learning: [[overfitting]] is when a model learns its training data too closely and does badly on new cases, and adding noise or augmented examples helps ([[generalisation]]). It is untested in brains.
- **Specific.** Replay and "dreamed" data are used in training: models trained on their own generated examples, or from replayed memories ([[experience-replay]]), echo the proposal that dreaming rehearses experience. This is a loose parallel.
- **Loose.** Image generators that produce strange mixtures are sometimes called "dreaming", but their output is not evidence about why brains dream.
- **Clear limit.** No AI model sleeps or needs sleep pressure. The mechanism of Process S, a chemical balance in a living brain, has no counterpart.

?? What does Hoel's "overfitted brain hypothesis" propose?
- Dreams are secret messages.
- *Dreams are odd, noisy inputs that keep the brain from overfitting to its daily experience.
- Dreams only come from the brainstem.
- Dreams have no relation to the brain.
>> It borrows the machine-learning idea that noise helps a system generalise, and applies it to dreaming.

## 5
**Landmark works.**

- Dement and Kleitman (1957) tied dreaming to REM sleep and showed dream reports could be gathered in the lab.
- Hobson and McCarley (1977) proposed activation-synthesis, a challenge to Freud, which later came to be seen as too narrow.
- Van Dongen and colleagues (2003) showed the hidden cost of chronic partial sleep loss, and the gap between how impaired people are and how impaired they feel.
- Hoel (2021) proposed that dreaming protects against overfitting.

**Open problems in the field.**

- What dreams are for. None of the main accounts is established, and the answer may be that dreaming has no single function.
- Why REM exists, and why sleep varies so much across animals, from dolphins that rest half their brain at a time to species that sleep for most of the day.
- Whether sleep restriction in society, especially for teenagers and shift workers, should change school and work rules. The evidence supports later school starts for teenagers in several studies, though effects on grades are less clear.
- How to measure dreams without relying on memory, since reports depend on recall on waking.

**Open problems where it meets AI.**

- Whether the mix of replay, noise and generation seen in sleep gives a new way to train systems that learn all their lives without forgetting.
- Whether better models of dreaming, perhaps trained on dream reports (a research method used in some studies of dream content), can help test theories, with the caution that models mirror the text they are trained on and not the brain.

?? What did Van Dongen and colleagues (2003) show about sleeping 6 hours a night for two weeks?
- Performance improved over time.
- *Attention performance fell to a level like one to two nights without sleep, while people felt only slightly sleepy.
- Nothing changed.
- People became more alert.
>> People under-notice the harm that moderate, repeated sleep loss does.

