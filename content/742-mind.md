@@ automaticity
say: Skills practised many times become automatic and need little attention, which frees the mind for other things but lets old habits fire in the wrong place.
mixup: Automatic does not mean mindless or unlearned. Automatic skills are learned, and they can still be wrong: a habit can run off in a setting where it no longer fits, and it can be hard to stop once it starts.
real: Shiffrin and Schneider (1977) had volunteers search for target letters among many display items. When the targets were always the same set of letters, people improved over many sessions until the search took about the same time however many items were shown. When the targets and non-targets kept swapping roles, search stayed slow and effortful. The pair used this contrast to separate automatic from controlled processing.

## 1
Think of the first time you tied your shoelaces. You watched your fingers, you muttered the steps, and you could not hold a conversation at the same time.

Now you tie them while talking about your day. Your fingers know what to do, and your attention is free.

That change is **automaticity**. With enough practice, a skill moves from "I must think about each step" to "it just happens". Walking, reading this sentence, riding a bike and driving a familiar road all work this way. It is why you can drive home, arrive, and remember almost nothing of the journey: the road part ran by itself while your mind was somewhere else.

The price is that the skill also runs when you did not ask it to. Ever walked into a room and forgotten why, or put the milk in the cupboard? That is a habit firing in the wrong place.

?? Why can you drive a familiar route and remember little of it?
- Because you were asleep.
- *The driving skill had become automatic, so it needed little attention and left little memory.
- Because the road was empty.
- Because memory does not work while you move.
>> Automatic skills run with very little attention, and what gets little attention is poorly remembered.

## 2
**Automaticity** means that a process runs quickly, with little effort, and without needing your attention or your decision to start it. Controlled processes are the opposite: slow, effortful, flexible, and limited by how much attention you have ([[attention-mind]], [[cognitive-control]]).

Researchers usually describe automatic processes by a cluster of features:

- **Fast**: it takes a fraction of a second.
- **Efficient**: it uses little attention, so you can do something else at once.
- **Ballistic**: once started, it tends to run to the end.
- **Unintentional**: a cue can trigger it without a decision.

Reading is the standard example. If you see the word "BREAD", you cannot easily choose not to read it.

**Why it matters.** Automaticity is how practice turns into expertise: the basics stop costing attention, so attention can go to strategy. Typists, musicians and surgeons all depend on it. It also explains **action slips**, such as driving to your old workplace on a day off, which happen when a strong habit meets a changed situation.

**How to think about it.** Treat attention as a small budget. Controlled processing spends a lot of it. Practice buys a cheaper route to the same result. This links to [[working-memory]], the small workspace that controlled processing fills up, and it feeds into [[procedural-memory]], the store of "how to" skills that automatic behaviour draws on.

?? Which of these is NOT a typical feature of an automatic process?
- It runs fast.
- It needs little attention.
- *It requires slow, deliberate effort at each step.
- It can be triggered by a cue.
>> Slow deliberate effort is the mark of a controlled process, not an automatic one.

## 3
**The practice curve.** How fast do skills improve? Newell and Rosenbloom (1981) found that across many tasks, the time to do a task falls as a power of the number of practice trials:

$$T = a \, N^{-b}$$

Suppose a task takes 12 seconds on the first trial ($a = 12$) and the exponent is $b = 0.4$.

| Trial N | Time T = 12 × N^(−0.4) |
|---|---|
| 1 | 12.0 s |
| 10 | 4.8 s |
| 100 | 1.9 s |
| 1000 | 0.76 s |

Each tenfold increase in practice cuts the time by about 60%. Early practice gives big gains; later practice gives small ones, but they keep coming.

**The Stroop effect.** In 1935 Stroop asked people to name the ink colour of printed words. When the word "RED" is printed in blue ink, you must say "blue", but reading "red" is so automatic that it interferes. Typical results, which vary by study: about 0.6 s per item when the ink matches the word, and about 0.8 s when it clashes. The extra 0.2 s is the cost of overriding an automatic response.

**Shiffrin and Schneider's two kinds of search.** With a fixed target set, search time stays flat as the display grows (automatic). With targets that keep changing, each extra item adds time (controlled). The slope of the line tells you which kind of process is at work.

?? Using $T = 12\,N^{-0.4}$, what happens to the time when practice goes up tenfold?
- It falls to a tenth.
- *It falls by about 60%, because $10^{-0.4} \approx 0.4$.
- It stays the same.
- It doubles.
>> Multiplying N by 10 multiplies T by $10^{-0.4}$, which is about 0.40.

## 4
**Under the hood (specialist).**

**Accounts of how it happens.** Three families compete:

- **Strength accounts**: practice strengthens links between a cue and a response until the route no longer needs control. This fits the Stroop model of Cohen, Dunbar and McClelland (1990), in which the reading pathway is simply stronger than the colour-naming pathway.
- **Instance theory** (Logan, 1988): each time you do a task, you store an "instance" in memory. Automaticity is a switch from computing the answer to retrieving a stored one, and the race between the two explains the power law.
- **Stage models**: Fitts and Posner described three phases: a cognitive stage of understanding, an associative stage of smoothing out errors, and an autonomous stage of running without attention.

**How it is measured.** Common tools are the dual-task cost (does doing a second task at once slow either one?), the slope of response time against load, and the Stroop and flanker interference scores. Moors and De Houwer (2006) argued that the classic features, such as "fast" and "unintentional", do not always go together, so automaticity is better treated as a matter of degree on each feature than as a single yes-or-no property.

**Habits in the brain.** Practised actions shift from circuits including the prefrontal cortex to the striatum, with the basal ganglia taking over cue-triggered routines (see [[habit-goal-control]]). In animals, a habit is shown when behaviour continues after the reward has been made worthless.

**Where AI meets it.** Reinforcement learning has borrowed the split directly. A **model-free** learner stores values for actions and reacts fast, like a habit ([[q-learning]]). A **model-based** learner simulates outcomes before choosing, like deliberate control ([[planning]]). Daw, Niv and Dayan (2005) proposed that the brain uses both and trusts whichever is more reliable in context. The analogy is loose: the human systems are not neatly two boxes, and the mapping to brain regions is debated.

?? In instance theory, what does becoming automatic mean?
- The brain stops storing memories.
- *Answers are retrieved from stored past instances instead of being computed each time.
- The task becomes conscious.
- The task is forgotten.
>> Logan proposed that practice builds a store of examples, and retrieval eventually beats computation.

## 5
**The frontier (researcher).**

**Is it one thing?** Moors and De Houwer (2006) pressed the point that automatic features come apart. A process can be unintentional yet need attention, or efficient yet stoppable. Some researchers now prefer to describe the specific conditions under which a process runs, not to label it automatic.

**Can automatic processes be controlled by goals?** Early views said no. Later work, including studies of "goal-dependent automaticity" (Bargh and others), showed that cues can trigger behaviour that serves an unconscious goal. Some of the best-known social "priming" studies of this kind, such as behaviour changing after reading words linked to old age, failed to replicate in later attempts. That part of the literature is contested, whereas the basic finding that practice speeds up and frees attention is well established.

**Habit versus goals in humans.** Wood and Neal (2007) argued that much daily behaviour is cued by context and repeated, not chosen each time. Critics note that "habit" is hard to separate from a strong goal that is simply well practised, and that laboratory tasks for dissociating them (such as tests with devalued rewards) give mixed results in people (de Wit and colleagues have studied this).

**With AI.** Deep reinforcement learning agents show both habit-like and plan-like behaviour, and researchers ask whether fast "amortised" decisions in networks resemble human automaticity. Distilling slow reasoning into a fast network looks like practice, but nobody has shown the mechanisms match.

Open: whether one mechanism or several makes things automatic, how to measure it directly, and how people decide when to hand a task back to deliberate control.

?? What did Moors and De Houwer (2006) argue about automatic features?
- That automatic processes are always unconscious.
- *That the features such as speed and lack of intention do not always occur together, so automaticity is a matter of degree.
- That automaticity does not exist.
- That only animals have automatic processes.
>> They showed that features once bundled together can separate, which challenges a single yes-or-no label.

@@ behaviour-change
say: A new habit sticks best with a clear cue, an easy action and a reward, and the time it takes varies a lot between people and tasks.
mixup: There is no magic 21 days. When researchers tracked real people forming a habit, the time to reach automatic behaviour ranged from a few weeks to most of a year, with a typical middle of about two months.
real: Lally and colleagues (2010) followed 96 volunteers for 12 weeks as each chose a small daily habit, such as drinking a glass of water at lunch or going for a run after dinner. Volunteers rated how automatic the act felt each day. The median time to reach a plateau of automaticity was 66 days, and the range across people and habits was from 18 to 254 days. Missing a single day did not noticeably harm the habit.

## 1
You tell yourself that this year you will run every morning. In week one you are full of energy. By week three the alarm rings, the bed is warm, and the run quietly disappears.

This is not weak character. It is how minds work. Doing something new takes thought and effort every single time. Doing something old takes almost none. A **habit** is the point where the new thing has become the old thing.

To get there, three things help. A **cue**: something that reminds you, like putting your trainers by the bed. An **easy action**: a ten-minute jog, not a one-hour session. And a **reward**: something that feels good straight away, like a favourite podcast only on run days.

Keep those three in place and repeat. After enough weeks, the run starts to feel like brushing your teeth. How many weeks depends on you and on the habit.

?? Which of these makes a new habit more likely to stick?
- A big, hard goal with no reminder.
- *A clear cue, an easy first action and a quick reward.
- Waiting until you feel motivated.
- Doing it exactly 21 times.
>> Cue, ease and reward are the repeated ingredients of habit formation, and there is no fixed 21-day rule.

## 2
**Behaviour change** is the study of how and why people start, stop or keep up actions such as exercising, saving, taking medicine or quitting smoking. A **habit** is a response triggered by a context cue because it has been repeated in that context, with little need for a decision ([[habit-goal-control]], [[automaticity]]).

Two short models are worth knowing.

- **Cue, routine, reward** (the "habit loop"): the cue starts the routine, the routine produces a reward, and repetition ties cue to routine.
- **Fogg's behaviour model**: behaviour happens when motivation, ability and a prompt come together at the same moment. If it fails, the fix is usually a bigger prompt or an easier action, rather than more willpower.

**How rewards work matters.** Rewards that arrive unpredictably can keep behaviour going longer than rewards that arrive every time, which is why slot machines and social feeds are sticky ([[reward-schedules]]). Health schemes need the opposite: a change that survives once the prizes stop.

**Why it matters.** Many costly problems, from heart disease to unpaid pension saving, depend more on repeated daily actions than on knowledge. Knowing what you should do is rarely the main obstacle.

**How to think about it.** Think of two systems competing: a goal system that says "I want to be fit", and a habit system that says "at 7 a.m. I hit snooze". Change works when you rearrange the context so the habit system helps the goal.

?? Why might making an action easier work better than boosting motivation?
- Motivation never matters.
- *Behaviour needs both motivation and ability, and motivation fluctuates while easy actions still get done.
- Easy actions are always more enjoyable.
- Ability cannot be changed.
>> When motivation dips, a small easy action can still clear the bar, so ease keeps the habit going.

## 3
**Habit strength over time.** Lally's team fitted a curve that rises quickly at first and then levels off. A simple version is:

$$A(t) = 100\,(1 - e^{-kt})$$

where $A$ is automaticity as a percentage of the person's own plateau and $t$ is days. Suppose someone reaches 95% of their plateau at $t = 66$ days. Then $e^{-66k} = 0.05$, so $66k = \ln 20 \approx 3.0$, giving $k \approx 0.045$.

| Day | Automaticity A |
|---|---|
| 7 | about 27% |
| 22 | about 63% |
| 44 | about 86% |
| 66 | 95% |

The lesson is that progress is fastest at the start and slows later, so the middle weeks can feel flat even though the habit is still strengthening. The numbers here are an illustration of the shape, not data from a particular person.

**An if-then plan.** Gollwitzer (1999) showed that "implementation intentions" help. Instead of "I will exercise more", write: "If it is 7 a.m. on a weekday, then I will put on my trainers and walk for ten minutes." This ties the action to a specific cue, so you do not need to decide in the moment.

**A tiny design exercise.** Goal: floss daily.

- Cue: after brushing teeth (an existing habit, used as an anchor).
- Action: floss one tooth at first.
- Reward: a tick on the calendar.

?? Using $A = 100(1 - e^{-0.045t})$, roughly how automatic is the habit at day 22?
- About 10%
- About 30%
- *About 63%
- About 95%
>> At $t = 22$, $kt \approx 1$, and $1 - e^{-1} \approx 0.63$.

## 4
**Under the hood (specialist).**

**Mechanisms.** Repeating an action in a stable context shifts control from goal-directed circuits to cue-driven ones. Wood and Rünger (2016) review the evidence that context cues, not intentions, predict repeated behaviours once they are habitual. Measurement tools include the Self-Report Habit Index, observed behaviour logs, and wearables.

**Interventions and their evidence.** Common tools are reminders, commitment devices, default settings, small financial incentives and social comparison.

| Tool | How it works | Evidence in brief |
|---|---|---|
| Default enrolment | Uses inertia | Strong effects on pension saving |
| Reminders and prompts | Provide the cue | Modest effects on appointments and medicine use |
| Small rewards | Add immediate reward | Work while paid, fade afterwards in many studies |
| Implementation intentions | Link a cue to a plan | Small to medium effects on average |

**Size of effects in practice.** DellaVigna and Linos (2022) compared published academic nudge studies with the results of large government "nudge units" run as trials. Academic papers showed an average effect of about 8.7 percentage points, while the nudge-unit trials averaged about 1.4. Selective publication of the largest results is the leading explanation. In a large megastudy of gym attendance, Milkman and colleagues (2021) tested more than 50 programme arms at once on over 60,000 gym members and found that several raised attendance modestly, while forecasts by outside judges failed to pick out which would work best.

**Where AI meets it.** Apps now use machine learning to choose when to send a prompt. These systems are often framed as **bandit** or reinforcement learning problems: try a message, observe the response, and shift towards what works ([[reinforcement]]). The link to habit science is that the *human* is also a reward learner, so a badly tuned app can reward the app opening rather than the healthy action. The match between a machine's reward and the person's long-term good is one of the open design questions.

?? Why did nudge-unit trials show smaller average effects than published academic studies?
- Government staff run weaker experiments.
- *Selective publication in academic work likely inflated the effects, among other differences.
- Nudges only work in universities.
- People ignore nudges after one day.
>> DellaVigna and Linos pointed to publication selection as a major reason the published average was larger.

## 5
**The frontier (researcher).**

**Does a habit ever fully form?** Lally's result was about self-reported automaticity in a small sample of volunteers. Later work shows that complex behaviours, such as exercise, take longer than simple ones, such as drinking water, and that many people never reach a plateau. The idea of a typical "66 days" is a median from one study, not a rule.

**Do effects last?** Many interventions work while they run and fade when they stop. Rewards for gym visits, for instance, often raised attendance during the programme but not after. Studies that follow people for years are scarce. The field is split between those who stress changing context and environment and those who stress changing motivation and identity.

**The reliability question.** The gap between small real-world nudge effects and large published ones, together with replication problems in related areas, led to calls for larger preregistered trials, such as the megastudy approach of Milkman and colleagues (2021).

**With AI.** Personalised prompts delivered by apps (sometimes called just-in-time adaptive interventions) promise to send the right nudge at the right moment. Evidence for their long-term benefit is still thin. A further open question is ethical: how far should systems that learn what moves a person be allowed to steer behaviour, even towards health?

Open: what makes habits last over years, which people respond to which cues, and how to build helpful automation without exploiting reward learning.

?? What does the gap between academic nudge studies and nudge-unit trials suggest?
- Nudges never work.
- *Published effect sizes may overstate what is achieved at scale, so large trials matter.
- Governments should stop measuring.
- Only large effects are real.
>> The smaller averages from trials suggest published results were inflated by selection.

@@ bias-in-samples
say: Many studies use university students from rich countries, which limits how far their findings can be applied to everyone.
mixup: A large sample is not a representative one. Ten thousand students from one kind of country still leave out most of humanity, and size only makes the result more precise about that narrow group.
real: Henrich, Heine and Norenzayan (2010) reviewed behavioural science and reported that the great majority of participants in leading journals came from Western, educated, industrialised, rich and democratic societies, which they abbreviated to WEIRD, even though those societies hold a small share of the world's people. They showed that on several measures, such as visual illusions, fairness in economic games and styles of reasoning, WEIRD participants sat at the extreme of the range, not the middle.

## 1
Imagine you want to know what flavour of ice cream the world prefers. You stand outside one ice-cream shop in one city and ask everyone who walks in. You get a clear answer: pistachio, perhaps. But you have only asked people who like ice cream enough to walk into that shop, in that city.

A lot of research on how people think is done in a similar way. The people who volunteer for psychology experiments are mostly university students, often in the United States and Europe. They are easy to reach and cheap to test.

If people everywhere were the same, that would not matter. But they are not always the same. Some results that look like facts about "people" turn out to be facts about "people like these students". **Sampling bias** is the name for this problem: the group you studied is not a fair picture of the group you want to talk about.

?? Why might a result from university students not apply to everyone?
- Students are not people.
- *Students may differ from other groups in culture, age, education and wealth in ways that matter for the result.
- University experiments are always badly designed.
- Students are too intelligent to study.
>> If the studied group is unlike the wider group in relevant ways, the result may not carry over.

## 2
**Sampling bias** arises when the people studied differ from the population you want to describe in ways related to what you measure. A **sample** is the group you test; the **population** is the group you want to know about ([[surveys-sampling]]).

The best-known case in the psychology of mind is **WEIRD** samples: Western, Educated, Industrialised, Rich, Democratic. Henrich, Heine and Norenzayan (2010) argued that these groups are unusual, and that findings from them are too often treated as universal.

**Three kinds of problems.**

- **Convenience samples**: people are studied because they are easy to reach, such as students in a lecture hall.
- **Self-selection**: people who volunteer differ from those who do not.
- **Narrow range**: even random samples within one country cannot say how people in another culture behave.

**What it is not.** It is not an accusation that students' results are always wrong. Many basic findings, such as how the eye responds to light, seem to hold widely. The question is which results travel and which do not, and that has to be tested, not assumed.

**How to think about it.** Every study carries an invisible label: "tested on these people". When you read a headline that says "humans do X", ask who the humans were. This links to [[culture-psychology]], which asks how culture shapes the mind, and to fairness in tests ([[test-bias-fairness]]).

?? What does WEIRD stand for in this context?
- Wide, Empirical, Independent, Reliable, Dated.
- *Western, Educated, Industrialised, Rich, Democratic.
- Weak, Early, Isolated, Remote, Different.
- It is not an acronym.
>> Henrich and colleagues coined the label to describe the type of society most research participants come from.

## 3
**A hand calculation.** Suppose a trait, such as trust in strangers, is scored from 0 to 10. Two groups exist in the world:

| Group | Share of world population | Average trust score |
|---|---|---|
| A (the group studied) | 12% | 7 |
| B (everyone else) | 88% | 4 |

If 96% of the sample comes from group A and 4% from group B:

$$\text{Sample average} = 0.96 \times 7 + 0.04 \times 4 = 6.72 + 0.16 = 6.88$$

The true average across the world is:

$$\text{World average} = 0.12 \times 7 + 0.88 \times 4 = 0.84 + 3.52 = 4.36$$

The sample says 6.88; the truth is 4.36. Collecting ten times more people from group A makes the estimate of 6.88 more precise, but not closer to 4.36. The numbers are invented to show the arithmetic, though the shares 96% and about 12% echo the figures Henrich and colleagues reported.

**A real example: the ultimatum game.** One person proposes how to split a sum of money; the other accepts or rejects, and if they reject, both get nothing. In industrial societies, proposers typically offer close to half, and offers well below about a quarter are often rejected. Henrich and colleagues (2001) ran the game in 15 small-scale societies and found a wide range. For example, among the Machiguenga of Peru, average offers were around a quarter, and low offers were seldom rejected.

**Fix by weighting.** If you must use a skewed sample, you can reweight each group to its true share. Here that gives $0.12 \times 7 + 0.88 \times 4 = 4.36$, but only if you have enough people from group B to estimate their average.

?? In the example, why does collecting more students from group A not fix the estimate?
- More data always makes bias worse.
- *It makes the group-A estimate more precise, but the sample still leaves out group B, so the bias stays.
- Group A is always wrong.
- Because averages cannot be calculated.
>> Bias is about who is missing, not how many were tested.

## 4
**Under the hood (specialist).**

**Statistics.** The problem is a failure of external validity: the sample distribution differs from the target distribution. If the effect of a treatment varies across people, the average in the sample estimates the sample-weighted mean, not the population mean. Methods to adjust include post-stratification and inverse-probability weighting, as in survey statistics, and transportability methods, which formalise when an effect found in one population can be carried to another. These need measured traits that explain the difference, and there is often no way to know whether you have measured the right ones.

**Evidence from comparisons.**

- **Visual illusions**: Segall, Campbell and Herskovits (1966) found that susceptibility to the Müller-Lyer illusion differed between groups from different environments. Henrich and colleagues argued WEIRD adults were at the high end.
- **Economic games**: the 2001 cross-cultural ultimatum study showed that fairness norms varied with how markets and cooperation work in a society.
- **Cross-national replication**: large projects such as the Many Labs collaborations tested the same experiments in many places. Some effects replicated widely; others varied with location.

**Counter-points.** Some critics note that differences between societies can reflect differences in method or understanding of the task, not deep differences in the mind. Others note that within-society differences are often larger than the differences between averages. Studies also find that many basic effects, such as those for memory and attention, are shared across places.

**Where AI meets it.** The problem has an exact twin in machine learning. A model trained on data that does not match the people it serves will do worse on them ([[data-bias]], [[selection-bias]], [[generalisation]]). Atari and colleagues (2023, preprint) compared answers from a large language model with survey data from many countries and reported that the model's answers resembled those of people from WEIRD countries, with similarity falling as countries differed more from the United States. That fits the idea that web text overrepresents some groups, but it is one study and the exact cause is still debated.

?? What is the statistical name for the risk that a finding does not carry over to other groups?
- Internal consistency.
- *Limited external validity (generalisability).
- Overfitting the equation.
- Random error.
>> External validity is about whether results hold outside the studied sample.

## 5
**The frontier (researcher).**

**How WEIRD is the evidence now?** Arnett (2008) had earlier argued that leading American psychology journals drew about two-thirds of their participants from the United States, which holds only around 5% of the world's people. Later reviews found little change, though online recruitment and multi-country consortia are widening reach. Whether the situation has really improved is contested, because new online panels also draw heavily from richer, more connected groups.

**Which differences are real?** Henrich, Heine and Norenzayan (2010) listed several effects that differ across cultures. Subsequent replication work has been uneven. Some cross-cultural differences hold up, while others shrink once methods are matched. The Open Science Collaboration (2015) found that fewer than half of 100 well-known psychology results replicated, which shows that sample problems sit alongside other reliability problems.

**Remedies being tried.** Large collaborations that run the same study in dozens of countries, such as the Psychological Science Accelerator, aim to measure variation directly. Some journals now invite authors to state the limits of how far their findings should be generalised.

**With AI.** Researchers increasingly use language models to simulate participants. If the models themselves reflect a narrow sample of people, simulations could repeat the very bias they are meant to remove. Atari and colleagues (2023) is an early warning here, and work continues on how to measure representation.

Open: how to know in advance which results will travel, how to reach hard-to-reach groups fairly, and whether AI "participants" can ever stand in for people.

?? Why could using language models as stand-in participants repeat the WEIRD problem?
- Models cannot read.
- *The text they learned from overrepresents some groups, so their answers may mirror those groups.
- Models always give random answers.
- Models only know about statistics.
>> A model's answers reflect its training data, which may not represent all people equally.

@@ bilingualism
say: Knowing two languages is common worldwide, and bilinguals manage the two in the same mind, with both active at once.
mixup: A bilingual does not switch one language off and the other on. Both stay partly active, and the mind has to choose. Nor are bilinguals simply two monolinguals in one head: their languages influence each other.
real: Marian and Spivey (2003) tracked the eye movements of Russian-English bilinguals as they heard an instruction in one language, such as "Pick up the marker", while looking at a table with objects. Listeners glanced more often at an object whose name in the other language started with the same sounds, such as a stamp, which is "marka" in Russian, than at unrelated objects. The other language was active even though the task was entirely in one.

## 1
Picture a switchboard with two phone lines, one for each language. You might think a bilingual person answers one line and the other stays silent.

It does not work that way. Both lines ring a little at once. When a Spanish-English speaker hears the English word "pan", the Spanish word "pan", which means bread, stirs faintly too, even though they are speaking English. The mind has to pick the right answer and quieten the other.

Mostly this happens without effort. A bilingual speaker talks to their grandmother in one language, and to a school friend in another, and rarely says the wrong word. But sometimes a word slips across, or a word from one language fits better and gets borrowed. That is normal.

So the story is not "two brains in one", but one brain that runs both languages and manages the traffic between them. The study of this is called **bilingualism**.

?? What happens in the mind of a bilingual when they speak only one language?
- The other language is completely switched off.
- *The other language stays partly active, and the mind picks the target language.
- They translate every word in their head.
- They forget the other language.
>> Experiments show that both languages are active even when only one is in use.

## 2
**Bilingualism** is the use of two or more languages in everyday life. It is common: a large share of the world's people use more than one language, and in many countries it is the normal condition of growing up ([[language-acquisition]], learning a second language).

**What the research shows.**

- **Both languages are active.** Listening to a word in one language activates words in the other (words in the mind).
- **Control is needed.** The mind must select the language in use and hold back the other, which uses the control system described in [[cognitive-control]].
- **Languages influence each other.** Words, sounds and grammar can carry over, in both directions.
- **Switching has a cost.** Changing language mid-sentence is slightly slower than staying in one.

**Types of bilingual.** Some learn two languages from birth (simultaneous). Others learn a second after the first (sequential). Skill in each language varies, and often depends on use: a person may do maths in one language and talk to family in another.

**What it is not.** It is not a sign of confusion, and it does not slow a child's overall language growth in the long run. Bilingual children may have smaller vocabularies in each language than monolingual peers, but their total across both is similar or larger.

**How to think about it.** Think of two dictionaries open on the same desk, with a gatekeeper deciding which to consult. This links to [[multilingual]] and [[translation]] in AI, which face a similar challenge in a different way.

?? A child knows 3,000 words in language A and 2,000 in language B, with 1,000 meaning the same thing. How many distinct concepts can they name?
- 2,000
- 3,000
- *4,000
- 5,000
>> 3,000 + 2,000 − 1,000 shared concepts counted twice gives 4,000.

## 3
**Watching two languages compete: a worked example.** A Dutch-English bilingual hears "room" in an English sentence. In Dutch, "room" means cream. Their lexicon holds two entries with the same form:

| Step | What happens |
|---|---|
| 1 | The sounds /ruːm/ activate English "room" and Dutch "room" (cream). |
| 2 | Each active entry sends activation to its meaning: a space in a house, or a dairy product. |
| 3 | Context ("the bedroom is a nice ...") boosts the English meaning. |
| 4 | The Dutch entry is inhibited and the English one wins. |

Dijkstra and van Heuven's BIA+ model (2002) describes this: all matching words from both languages are activated, and context and task decide which one wins. In word recognition experiments, Dutch-English bilinguals respond more slowly to such "same form, different meaning" words than to controls, which shows the competition.

**Switch costs.** Meuter and Allport (1999) asked bilinguals to name digits in one of their languages according to a cue. They found it took longer to switch into the stronger language than into the weaker one. The explanation: to use the weaker language, the stronger one had to be strongly suppressed, and that suppression carries over to the next trial.

**An illustration of the idea of an inhibition cost.** If a speaker named digits in 700 ms when staying in the same language, and in 850 ms after a switch, the switch cost is 150 ms. The figures here are illustrative.

?? Why is switching into the stronger language often harder in switching experiments?
- The stronger language is less practised.
- *The stronger language was suppressed to speak the weaker one, and that suppression takes time to lift.
- The weaker language is easier to hear.
- Bilinguals forget the stronger language.
>> Meuter and Allport explained the asymmetry through the earlier strong inhibition of the dominant language.

## 4
**Under the hood (specialist).**

**Models of control.** Green's inhibitory control model (1998) proposes that a supervisory attention system sets which language is in use and suppresses the other, with more suppression for the stronger language. Later work, such as the adaptive control hypothesis (Green and Abutalebi, 2013), says the demands differ by context: speaking one language at a time in separate settings involves different control from frequent mixing within a conversation.

**Methods.** Researchers use picture naming, lexical decision, eye tracking (as in Marian and Spivey), event-related potentials in EEG, and fMRI of language areas and control regions ([[brain-imaging]]). Language switching tasks are standard.

**The "bilingual advantage" debate.** Bialystok and colleagues reported that bilinguals did better on some control tasks such as the flanker task, and that bilingualism delayed the onset of dementia symptoms by around four years in one clinic sample (Bialystok, Craik and Freedman, 2007). Later studies often failed to find the advantage. Paap and Greenberg (2013) reported no advantage in several tasks with matched groups, and de Bruin, Treccani and Della Sala (2015) found that studies with positive results were more likely to be published. A large meta-analysis by Lehtonen and colleagues (2018) found little evidence for a general executive advantage. The dementia finding is also contested, as it can be confounded by culture and education.

**Where AI meets it.** Multilingual language models learn from many languages at once, and in models such as multilingual BERT, researchers found shared representations across languages that allow transfer from one to another (Pires, Schlinger and Garrette, 2019). This resembles the shared meanings in a bilingual lexicon ([[multilingual]], [[embedding]]). The analogy is loose: a network has no competition between lexicons in the way the BIA+ model has, and the words it sees may be split into pieces by a tokeniser ([[tokens]]) instead of whole words.

?? What did large meta-analyses conclude about a general executive-control advantage for bilinguals?
- It is large and proven.
- *Little evidence for a general advantage, partly because positive studies were published more often.
- Bilinguals perform worse on all tasks.
- Nobody has measured it.
>> Lehtonen and colleagues (2018) and others found weak or no general advantage once publication bias was considered.

## 5
**The frontier (researcher).**

**What is the effect of bilingualism on the mind?** The original claim of a bilingual advantage in control has not held up as a broad statement. Some researchers now argue that effects depend on how much and how a person uses their languages, such as frequent switching, and may be small and specific. Others say "bilingual" covers too many different experiences to compare to monolinguals as one group. Studies that treat bilingualism as a spectrum of use (as in Luk and Bialystok, 2013) try to address this.

**Brain structure.** Some studies report differences in grey and white matter linked to second-language experience, but results vary by age of learning and by how groups are matched.

**Dementia.** The claim of delayed symptoms is intriguing and remains debated. Studies that follow people over time and account for education and migration history give mixed results.

**With AI.** Machine translation and multilingual models serve billions of bilingual speakers, but models are strongest in high-resource languages. A live question is whether a model can represent languages in a shared space without letting the biggest ones dominate ([[bias-in-samples]] shows the same worry in research samples). Models also rarely handle **code-switching** well, the mixed-language speech many bilinguals use daily.

Open: how the two languages are held apart and joined in the brain, which parts of bilingual experience change control, and how to build language technology that follows how bilinguals really speak.

?? What is code-switching?
- Translating word for word.
- *Alternating between two languages within a conversation or sentence.
- Learning a code language.
- Forgetting one language.
>> Bilinguals often mix languages naturally, which is a normal skill rather than confusion.

@@ brain-imaging
say: Scans such as fMRI follow blood flow and recordings such as EEG follow electrical activity, showing where and when the brain is busy, though they give only an indirect picture of thought.
mixup: A bright patch on a brain scan is not a photograph of a thought, and it does not mean that one region "does" one thing. Scans show a statistical difference in a signal between two conditions, and the same region lights up in many different tasks.
real: In 2009, Bennett and colleagues put a dead Atlantic salmon in an fMRI scanner, showed it photographs of people in social situations and asked it, as a joke, what emotion they showed. With the standard analysis and no correction for running thousands of tests, a small cluster of "active" voxels appeared in the fish's brain. The poster was a warning that uncorrected scan analyses can find activity in noise. Later, Eklund, Nichols and Knutsson (2016) showed that some popular software for group analyses gave false-positive rates well above the intended 5%.

## 1
Imagine trying to work out what is happening inside a factory by standing outside. You cannot see the machines. But you can see that the lights come on in one wing when the night shift starts, and that the power meter jumps at lunchtime.

Brain scans work like that. **fMRI** (functional magnetic resonance imaging) measures changes in blood flow, because busy brain cells draw in more oxygen-rich blood. **EEG** (electroencephalography) uses small sensors on the scalp to pick up the faint electrical buzz of millions of cells working together.

So a scan can tell you that some part of the brain is busier when you look at faces than when you look at houses. It cannot read your thoughts like a book. The signal is an indirect clue, like the factory's power meter: it tells you where and when, not exactly what.

?? What does fMRI actually measure?
- The words a person is thinking.
- *Changes in blood flow linked to brain activity.
- The size of each neuron.
- Electricity from the scalp.
>> fMRI follows oxygen-rich blood flow, an indirect sign of neural activity; EEG is the method that records electrical activity.

## 2
**Brain imaging** covers methods that record the working brain without surgery. The main ones differ in what they measure and in how sharp they are about place and time.

| Method | Measures | Good at | Weak at |
|---|---|---|---|
| fMRI | Blood oxygen changes | Where (millimetres) | When (seconds) |
| EEG | Electrical fields at the scalp | When (milliseconds) | Where |
| MEG | Magnetic fields from neural currents | Both fairly, for surface activity | Cost, deep sources |
| PET | Radioactive tracers | Chemistry | Speed, radiation |

**What a scan can tell you.** Which areas are more active in one task than in another, and how the timing of activity unfolds. In hospitals, scans find damage, tumours and bleeding. In research, scans compare tasks, groups and development ([[brain-regions]], [[cognitive-neuroscience]]).

**What it cannot tell you.** Scans give correlations. A region being active during a task does not show that the region is needed for it, or that it does a single job. Real activity is also small compared with noise, so results need careful statistics ([[noise-signal]]).

**How to think about it.** A scan is a measurement with a particular lens, delayed by about five seconds for fMRI. Treat each picture as "this signal rose more in condition A than condition B", not as "this is the brain's seat of X". The coloured blobs on pictures are the output of statistics, not a direct photograph.

?? Which method is best at showing exactly when something happens in the brain?
- fMRI
- *EEG
- PET
- A standard X-ray
>> EEG records electrical activity in milliseconds, whereas fMRI is limited by the slow blood response.

## 3
**Why reading thoughts from a blob is hard: a Bayes calculation.** Poldrack (2006) described the problem of **reverse inference**: reasoning from "this region was active" back to "this mental process was happening".

Suppose researchers find that a region is active in 80% of tasks involving fear, but it is also active in 20% of other tasks. Suppose also that 3% of tasks in the world involve fear.

Out of 1,000 tasks:

| | Region active | Region not active | Total |
|---|---|---|---|
| Fear tasks | 24 (80% of 30) | 6 | 30 |
| Other tasks | 194 (20% of 970) | 776 | 970 |
| Total | 218 | 782 | 1,000 |

Given that the region is active, the chance the task involved fear is $24 / 218 \approx 0.11$.

So even a region that responds strongly to fear gives only an 11% chance of fear when it lights up, because it responds to many other things too. This calculation uses invented numbers to show the logic. The principle is that the answer depends on how selective the region is, and most regions are not very selective.

**The multiple-comparison problem.** A scan has tens of thousands of tiny volume units, called voxels. If each is tested at a 5% false-alarm level, about 5% of 50,000, or 2,500, will look active by chance. That is why corrections are needed, and why the dead salmon appeared to "think".

?? In the example, why is the chance of fear only about 11% when the region is active?
- Fear is not real.
- *The region also responds to many other tasks, and fear tasks are rare, so most activations come from other tasks.
- The scan was broken.
- The region only responds to fear 11% of the time.
>> Few of all the tasks involve fear, and many other tasks also activate the region, so most activations are not fear.

## 4
**Under the hood (specialist).**

**The fMRI signal.** The BOLD signal (blood oxygen level dependent) arises because active neurons increase local blood flow, which brings more oxygenated haemoglobin than is used. This changes magnetic properties slightly. The response to a brief burst of neural activity peaks after about 4 to 6 seconds, which is modelled by a **haemodynamic response function**. Analysis often uses a general linear model: the signal in each voxel is fitted as a weighted sum of task regressors convolved with this function, and the weights are tested ([[convolution]]).

**Pitfalls.**

- **Multiple comparisons**: controlled by methods such as false discovery rate or cluster-based thresholds. Eklund and colleagues (2016) found that some cluster methods did not hold their error rate for group studies because of wrong assumptions about spatial smoothness.
- **Circular analysis**: Vul and colleagues (2009) argued that many reports of very high correlations between brain activity and personality traits were inflated because the voxels were picked using the same data used to measure the correlation.
- **Small samples**: low statistical power gives noisy and exaggerated results; large open datasets are now used to check.
- **Head motion** and **physiological noise** from heartbeat and breathing can masquerade as signal.

**Multivariate decoding.** Instead of asking whether a region is more active on average, **multivoxel pattern analysis** trains a classifier to tell conditions apart from the pattern across many voxels. Haxby and colleagues (2001) showed that categories such as faces and houses could be told apart from distributed patterns. This is more sensitive but still shows information is present, not that the brain uses it.

**Where AI meets it.** Three real links. First, decoders are machine-learning models, so brain imaging is a data-heavy classification problem ([[overfitting]], [[generalisation]]). Second, Tang and colleagues (2023) used a language model to guess the words a person was hearing or imagining from fMRI, after many hours of scanning that person, and it recovered the gist of sentences but not exact words. It worked only for the person it was trained on and could be defeated by a person refusing to cooperate. Third, Schrimpf and colleagues (2021) found that language models that are better at predicting the next word also tend to predict human brain responses to sentences better. Imaging a neural network with probes ([[probing]], [[interpretability]]) is a loose analogy, since we can measure every unit in a network, which is not possible in a brain.

?? Why did Vul and colleagues call some brain-behaviour correlations inflated?
- The scanners were too hot.
- *Voxels were selected using the same data used to measure the correlation, which builds in a bias.
- The participants lied.
- The correlations were calculated in the wrong language.
>> Choosing the strongest voxels and then reporting their correlation overstates the true relationship.

## 5
**The frontier (researcher).**

**How reliable are brain-behaviour findings?** Marek and colleagues (2022) analysed several large imaging datasets with thousands of participants and found that associations between brain measures and traits such as cognition were much smaller than those in typical small studies, so thousands of people are needed to find them reliably. This does not apply to every kind of study; effects within a person across tasks are often stronger than between-person links. Even so, the paper pushed the field towards larger samples and open data.

**What is the right level of explanation?** Poldrack's reverse-inference point remains a live concern, with arguments about whether regions can be said to have functions at all, or whether function is spread across networks. Imaging individual people repeatedly (as in precision imaging) gives more reliable maps.

**Better measurement.** Faster fMRI sequences, ultra-high magnetic fields, and wearable EEG and optical devices are widening what can be recorded. Combining modalities, such as EEG with fMRI, remains hard.

**Reading minds, and privacy.** Decoders such as that of Tang and colleagues (2023) raise questions of mental privacy. For now they need long training on one person and the person's cooperation, but future systems might need less. Whether laws should protect neural data is under discussion in several places.

**With AI.** Neural networks serve as models of the brain's information processing. Whether a model matching brain data means it works as the brain does is contested, since many different models can fit the same data.

Open: how to connect a scan's coarse signal to what individual neurons compute, how to get reliable results at lower cost, and how to protect privacy as decoding improves.

?? What did Marek and colleagues (2022) find about brain-wide association studies?
- Associations are larger than people thought.
- *Typical associations were small, so thousands of participants are needed for reliable results.
- Scans cannot be used at all.
- All earlier studies were fabricated.
>> Large datasets showed small true effects, which means small studies often overstated them.

@@ bystander-effect
say: People may be less likely to help when others are present, but the effect depends on the setting, and in some real emergencies more onlookers means more help.
mixup: The bystander effect is not "crowds never help". It was found in particular experiments and shrinks or reverses when an emergency is clear, dangerous or when bystanders know each other. The famous story of 38 silent witnesses was also wrong in key details.
real: On 13 March 1964, Kitty Genovese was attacked and killed in Queens, New York. A newspaper report two weeks later said that 38 witnesses watched and did nothing. Later research (for example Manning, Levine and Collins, 2007) found that the account was exaggerated: the number of people who saw or properly understood what was happening was far smaller, some people did call for help, and the attack happened in more than one place. The story still prompted Darley and Latane to run their experiments, which showed that in some settings a larger group reduces help.

## 1
You are on a busy platform and a stranger collapses. A hundred people are around. Nobody moves. Each person glances at the others, sees nobody else moving, and thinks: "It can't be serious, or someone would be helping." Or: "Surely someone else has called an ambulance."

That is the **bystander effect**. When many people are present, each feels less personally responsible, and each looks to others to decide what the situation means. If everyone does this together, nobody acts.

Now change the scene. The person is shouting for help, bleeding, and clearly in danger. Several people rush in at once. The same crowd can produce a very different result.

So the crowd is not simply good or bad. What matters is how clear the emergency is, whether people feel able to help, and whether anybody takes the first step. One person who says, "You, in the blue coat, call an ambulance," can break the spell.

?? Why might each person in a crowd hold back from helping?
- Crowds contain only unkind people.
- *Each person may feel less responsible and may read the others' inaction as a sign it is not serious.
- Large groups cannot see emergencies.
- People forget how to help in groups.
>> Spread of responsibility and copying others' calm are the two common explanations.

## 2
The **bystander effect** is the finding that, in some situations, individuals are less likely to help when other people are present than when they are alone ([[group-dynamics]]).

Latane and Darley (1970) proposed that helping needs a chain of steps: notice the event, decide it is an emergency, decide you are responsible, decide how to help, and act. A crowd can break the chain at several points.

**Three common explanations.**

- **Diffusion of responsibility**: with others around, the felt duty to act is shared out and so feels smaller.
- **Pluralistic ignorance**: everyone looks calm, so each person assumes the others know it is not serious.
- **Evaluation apprehension**: fear of looking foolish if the alarm is false.

**What it is not.** It is not a fixed law of crowds, and it is not the same as callousness. The effect is strongest when the situation is ambiguous. It weakens when it is dangerous, clear, or when people know one another.

**Why it matters.** The idea is used in training for first aid, safety campaigns and security: telling people to point at one person and give clear instructions, because naming a specific person removes the diffusion ([[heuristics-biases]] covers other ways quick judgements go wrong).

**How to think about it.** Each person is asking, "Is this my job?" A crowd gives many easy reasons to say no. Good training teaches people to say yes.

?? Which instruction best counters diffusion of responsibility?
- "Someone should call an ambulance."
- *"You in the red jacket, call an ambulance now."
- "Wait to see what others do."
- "Everyone stay calm and watch."
>> Naming one person gives clear personal responsibility.

## 3
**The classic experiment, step by step.** Darley and Latane (1968) put student participants in separate rooms, talking over an intercom about personal problems. One "student" mentioned that he had seizures, and later seemed to have one and call for help. The participant could not see the others and did not know if others heard.

Results, for the share who reported the emergency before the "seizure" ended (approximate figures from the paper):

| Participant believed that... | Reported before it ended |
|---|---|
| Only they heard (two-person) | about 85% |
| One other person heard (three-person) | about 62% |
| Four other people heard (six-person) | about 31% |

More imagined listeners meant slower and less help.

**A tiny model of diffusion.** Suppose one person alone helps with probability 0.5.

If each person in a group helped independently with that same chance, the chance that at least one helps would be $1 - 0.5^n$:

| People n | At least one helps |
|---|---|
| 1 | 50% |
| 5 | 97% |

But if each person's chance shrinks in proportion to the number present (0.5 divided by $n$), then for $n = 5$ each has a 10% chance, and the chance that at least one helps is $1 - 0.9^5 \approx 41\%$. The crowd that should be safer is actually less likely to produce help than a single person. The numbers are made up to show the logic.

?? In the toy model, why does the group of five do worse than one person?
- Groups are always lazy.
- *Each person's chance of acting falls as the group grows, and that outweighs the extra people.
- The group cannot count.
- Because 0.5 is a small number.
>> If individual probability falls fast enough, more people give a lower chance that anyone helps.

## 4
**Under the hood (specialist).**

**Meta-analysis.** Fischer and colleagues (2011) combined 105 studies and found an overall bystander effect, but it was smaller or reversed in dangerous situations, when the perpetrator was present, when the cost of not helping was clear, and when bystanders could interact or were familiar to each other. They suggested that in clearly dangerous emergencies, extra bystanders make a person more aware of how risky it is for them, and may add help from the group.

**Real-world footage.** Philpot and colleagues (2020) studied security-camera recordings of 219 public conflicts in Amsterdam, Cape Town and Lancaster. In 91% of the cases at least one bystander intervened, and a greater number of bystanders was linked to a higher chance of intervention. This contrasts with classic laboratory results and suggests that real, visible emergencies work differently from ambiguous ones.

**Methods and limits.** Laboratory studies use staged emergencies with ethical limits and confederates. Field studies, such as helping with a dropped bag, are more realistic but cannot involve true danger. Camera analyses are observational and cannot randomise who is present. Findings may also differ by culture and by how helping is defined.

**The Genovese story.** The tale of 38 passive witnesses became a textbook case. Later reviews, including Manning, Levine and Collins (2007), found problems with that account, and several textbooks now correct it. Some researchers note that the false story is itself an interesting case of how a neat narrative spreads.

AI does not have a specific link to this idea that I can state honestly, other than the general point that group behaviour studies need careful, representative samples ([[bias-in-samples]]).

?? What did Philpot and colleagues (2020) find from CCTV footage of real conflicts?
- Bystanders almost never intervened.
- *Bystanders intervened in most cases, and more bystanders was linked to a higher chance of intervention.
- The bystander effect was larger than in the laboratory.
- The footage was too blurry to use.
>> The study found frequent intervention, challenging the idea that more witnesses always means less help.

## 5
**The frontier (researcher).**

**How general is the effect?** The strongest evidence for a bystander effect comes from laboratory studies and ambiguous situations. Real clear emergencies often show no effect or the reverse, as in Fischer and colleagues (2011) and Philpot and colleagues (2020). A reasonable present position is that the effect is real but conditional, and not a general law.

**Online helping.** Studies of online groups ask whether people respond less to a request for help when it is posted to many people. Results suggest similar patterns of responsibility spreading, but evidence is mixed and platform designs differ.

**What makes people step in?** Researchers study training, including bystander intervention programmes for harassment and violence, and ask whether short courses change real behaviour. Evidence of long-term benefit is encouraging for some programmes but incomplete.

**Method.** Because ethical limits make real emergencies hard to stage, researchers use virtual reality and carefully designed field tests. Whether virtual emergencies trigger the same reactions as real ones is still being tested.

**The social story.** Levine and others have argued that the lesson to take from the Genovese case is not apathy but ambiguity and group identity: when people feel they belong to one group, they are more likely to help each other.

Open: how to predict when a crowd will help or freeze, how culture alters the pattern, and how to train people to act.

?? What is the current best summary of the bystander effect?
- A universal law that crowds never help.
- *A real but conditional effect that depends on ambiguity, danger and how bystanders relate.
- A myth with no evidence at all.
- A feature only of online groups.
>> Laboratory evidence supports the effect, while meta-analysis and real footage show it varies with the situation.

@@ change-inattentional-blindness
say: People can miss large things they are not attending to, which shows how selective seeing is.
mixup: Missing the gorilla is not poor eyesight or a lack of care. The image reached the eye. Without attention to it, it did not reach awareness, and almost everyone is surprised at how much they miss. Nor does the word "attention" here mean attention in AI.
real: Simons and Chabris (1999) filmed two teams passing basketballs, one in white shirts and one in black, and asked viewers to count the passes made by the white team. Partway through, a person in a gorilla suit walked into the middle, beat their chest and walked off, taking about nine seconds. About half of the viewers did not see it. In a later study, Drew, Vo and Wolfe (2013) hid a small gorilla image in lung scans and found that most of the radiologists tested, around 83%, missed it, even though eye tracking showed many had looked straight at it.

## 1
Hold your hand in front of you and look at your thumbnail. For a moment you notice little else. Then notice how many things in the room you were not seeing a second ago: a hum, a colour on the wall, your feet.

Your eyes take in a huge scene all the time. Your mind can only deal with part of it. Attention is like a torch in a dark room: you see what is lit, and the rest is there but unnoticed.

That is why a person can stare at a screen counting basketball passes and not notice a gorilla walking across it. And why a driver can look straight at a cyclist and not register them. The picture reached the eye, but it never made it into awareness.

This is called **inattentional blindness**: missing something clear and visible because your attention is elsewhere. A related effect, **change blindness**, is missing a big change in a scene when something briefly distracts you.

?? In the gorilla video, why do many people miss the gorilla?
- They have bad eyesight.
- *Their attention is on counting passes, so the gorilla never reaches awareness.
- The gorilla is hidden from the camera.
- The video is too fast.
>> The gorilla was in plain view, but unattended objects can go unnoticed.

## 2
**Inattentional blindness** is failing to notice an unexpected but fully visible object because attention is directed to something else. **Change blindness** is failing to notice a large change in a scene when the change happens during a distraction, such as a blink, a cut in a film, or a flicker.

Both show that **seeing is selective**: awareness is built from what attention picks out, not from everything that lands on the eye ([[attention-mind]], [[divided-attention]]).

Features worth knowing.

- It happens in ordinary life, not only in the lab.
- People are usually sure they would have noticed. This overconfidence is part of the finding.
- It depends on task difficulty, how similar the unexpected thing is to what you are watching, and how unexpected it is.

**Why it matters.** In driving, medicine, aviation and security, the "looked but did not see" error is a known source of accidents. It matters to eyewitness evidence too ([[eyewitness-memory]]): a person may sincerely say that something was not there.

**What it is not.** It is not memory loss: the person may never have seen the thing. It is not the same as being tired, though tiredness makes it worse.

**How to think about it.** Awareness is a very small window onto a very large scene. Practical lessons are to slow down in unfamiliar places, to look for what you do not expect, and to design signs and screens so that important things stand out and match what viewers are looking for.

?? Which is an example of change blindness?
- Not seeing a gorilla while counting passes.
- *Not noticing that a person you were talking to was swapped for someone else after a brief interruption.
- Forgetting a name.
- Not hearing a quiet sound.
>> Change blindness is missing a large change that occurs during a disruption, as in the door study.

## 3
**Three classic experiments laid out step by step.**

| Study | What people did | What happened |
|---|---|---|
| Neisser (1979) | Watched two overlaid films of hand-passing games and followed one | Most missed a woman with an umbrella walking through the other |
| Simons and Chabris (1999) | Counted passes by one team | About half missed the gorilla |
| Simons and Levin (1998) | A researcher asked a pedestrian for directions, workers carrying a door passed between them, and the researcher swapped with another | About half of pedestrians did not notice they were speaking to a different person |

**What changes the numbers?** In the gorilla study, when viewers counted passes by the team in white, fewer than half noticed a black gorilla. When viewers attended to the black team, noticing a black gorilla rose. Similarity to the attended items mattered: unexpected objects that look like what you are tracking are noticed more often.

**A short calculation.** If 200 people watch and 46% miss the gorilla, then $0.46 \times 200 = 92$ people missed it. In follow-up questions, many of them said they were sure they would have seen it, which shows the "blind to our blindness" effect.

**Try it.** Ask a friend to count the number of times a particular colour appears on a street while you do something odd nearby, such as wearing a bright hat. The result usually surprises them.

?? Why did noticing change when viewers attended to the black team instead of the white team?
- The gorilla changed colour.
- *Unexpected things are noticed more often when they are similar to what you are attending to.
- The black team passed faster.
- Viewers got bored.
>> Similarity between the unexpected object and the attended items increases the chance it is noticed.

## 4
**Under the hood (specialist).**

**Terminology.** Mack and Rock (1998) used the term inattentional blindness for failures to notice an unexpected stimulus during a demanding task. Change blindness was demonstrated with the flicker paradigm by Rensink, O'Regan and Clark (1997): an original and modified scene alternate with a blank frame between them, and people may take many seconds to find a plain change.

**Theories.**

- **Attention-as-gate**: only attended items reach awareness.
- **Inattentional amnesia** (Wolfe, 1999): items may be briefly seen but forgotten right away, so the failure may be a failure of memory instead of perception. The two are hard to separate.
- **Load theory** (Lavie, 1995): high perceptual load in the task uses up capacity, so unattended stimuli get less processing. Low load leaves spare capacity that "spills over".
- **Expectation and set**: observers who expect a certain kind of object notice that kind more.

**Measuring.** Experiments use a surprise trial, followed by questions, then a control trial where people are told to expect an event. Researchers also use eye tracking: Drew and colleagues found radiologists looking directly at the hidden gorilla, which suggests that gaze is not enough for awareness. Neural measures show that unseen stimuli can still produce some brain response in sensory areas.

**Where AI meets it.** The word "attention" invites a false link. Attention inside a transformer is a weighted average computed over all tokens, and it does not miss things in this way ([[attention]], and the note that glassbox marks them as false friends). The real links are practical. Computer-vision systems for driving and for medical scans are built to avoid the "looked but did not see" error of humans, and they also have their own blind spots, such as failing on rare objects in unusual conditions ([[generalisation]]). A good design question is how to pair a human and a machine so that the errors do not overlap.

?? What does the inattentional amnesia account claim?
- Unattended items are never processed at all.
- *Unattended items may be seen briefly but forgotten straight away.
- People forget the whole experiment.
- Attention does not exist.
>> Wolfe (1999) argued that the failure may be one of memory, not only perception.

## 5
**The frontier (researcher).**

**Seeing without noticing: how much gets in?** Studies of unseen stimuli show that unattended items may still prime later responses. Whether this means unattended items are consciously seen and forgotten, or processed without awareness at all, remains debated, and it connects to wider arguments about the nature of consciousness.

**Real-world cost.** Drew and colleagues (2013) found that 20 of 24 radiologists missed the gorilla image placed in a lung scan, though eye tracking showed that many of those who missed it had looked straight at it. Their expertise helped them find real nodules but not an unexpected object. This raises a practical question for medicine: how should checks be designed, for example by prompting different questions on a second pass?

**Driving.** Researchers study "looked but failed to see" crashes at junctions, and how motorbikes and bicycles can be missed. The degree to which these crashes come from inattentional blindness, as opposed to expectation and poor visibility, is argued over.

**Replication and scope.** The basic gorilla effect has been repeated many times, with differences in numbers depending on task and group. Some studies have found that conclusions about "individual differences", such as whether people who miss the gorilla differ in working memory, are weak. Claims that you can train people to be immune are not well supported.

**With AI.** Humans working with AI assistance may notice less in what the AI does not flag, which is a form of attention being captured. Studies of automation complacency in aviation and medicine suggest that this risk is real, though the evidence for specific AI tools is still developing.

Open: how to separate perception, awareness and memory, how to reduce missed events in high-stakes work, and how to design machine support that does not shrink human vigilance.

?? What did eye tracking show in the radiologist study of Drew and colleagues (2013)?
- Radiologists never looked near the gorilla.
- *Many radiologists looked directly at the gorilla yet did not report it.
- Eye tracking did not work on radiologists.
- All radiologists saw the gorilla.
>> Looking at something is not the same as being aware of it.

@@ chunking-capacity
say: Grouping items into meaningful units, such as a phone number in blocks, lets us hold more in working memory than a raw count would allow.
mixup: The magic number seven is not seven of anything you like. Miller (1956) said capacity is about seven chunks, and later work puts the true limit nearer four, but a chunk can be a single digit or a whole familiar phrase, so what counts depends on what you know.
real: Chase and Simon (1973) showed chess players a board position for a few seconds and asked them to rebuild it from memory. Masters were far better than beginners when the position came from a real game. When the pieces were placed at random, the masters had no such advantage. The best explanation was that masters had stored many familiar patterns of pieces, which they could take in as single chunks.

## 1
Try to remember this string for ten seconds: 1 9 1 4 1 9 4 5 2 0 0 1. Twelve digits. That is hard.

Now read it as three dates: 1914, 1945, 2001. Suddenly it is easy. You are not holding twelve things any more. You are holding three.

That is **chunking**. Your short-term memory has a small number of slots. You cannot make the slots bigger, but you can put more into each slot by gluing items into meaningful groups. A phone number such as 0300 123 4567 is easier than 03001234567 for the same reason.

Chess masters do it with whole patterns of pieces. A musician does it with phrases, and a reader does it with words instead of letters. Whatever you already know makes bigger chunks possible.

?? Why is 1914 1945 2001 easier to remember than 191419452001?
- The digits are different.
- *The digits are grouped into three meaningful units, so fewer things need holding.
- It is shorter.
- The brain prefers years.
>> Meaningful groups use fewer of the limited memory slots.

## 2
**Chunking** is grouping separate items into larger meaningful units, so that working memory holds fewer, richer pieces. It is the main reason memory span depends on knowledge.

Miller (1956) wrote a famous paper noting that people can hold about "seven, plus or minus two" items in immediate memory. His key point was that the limit counts **chunks**, not raw items. Later, Cowan (2001) argued that when rehearsal and grouping tricks are blocked, the true limit is closer to four chunks ([[working-memory]]).

**What it is.** A chunk is a unit that has a stable link to long-term memory, such as a word, a date or a familiar chess pattern. Building chunks needs knowledge, which is why experts have bigger ones ([[expertise]], [[mnemonics-expertise]], [[long-term-memory]]).

**What it is not.** It is not "memory capacity grows". The number of slots stays roughly fixed. It is also not the same as splitting a text into chunks for a search system. That use of "chunk" shares the name but differs in purpose ([[chunking]]).

**Why it matters.** Teachers break new material into small steps and link it to what students know. Designers split numbers, codes and menus into groups. Experts in any field, from radiologists to pilots, see patterns where beginners see parts.

**How to think about it.** Capacity is a number of slots; knowledge decides how much goes in each slot. If you want to remember more, do not strain: group, name and link.

?? What does a "chunk" refer to?
- A single letter.
- *A unit that holds together meaningfully, built from items you already know.
- Exactly seven items.
- A kind of rehearsal.
>> A chunk depends on your knowledge; it can be small or large.

## 3
**Recoding by hand: Miller's binary example.** Take a string of 12 binary digits:

1 0 1 0 0 0 1 0 0 1 1 1

Twelve items is too many to hold. Split into groups of three and read each as a number from 0 to 7 (octal):

| Group | 101 | 000 | 100 | 111 |
|---|---|---|---|---|
| Value | 5 | 0 | 4 | 7 |

Now you hold four chunks: 5, 0, 4, 7. Recoding needed knowledge (how to convert binary to octal), but with that knowledge twelve items became four.

**Phone numbers.** 07911123456 has 11 digits. Written 07911 123 456, it forms three groups. A person who also knows "07911" is a mobile prefix has fewer still.

**Chess.** Suppose a master recognises a castled king position with its pawns (about 6 pieces) as one chunk, a pawn chain (4 pieces) as another, and two knights in standard positions (2 pieces) as a third. They can hold 12 pieces in 3 chunks. A beginner sees 12 separate pieces, so can hold only about four of them. In a random position, no chunks match, so the master is back to about four pieces.

**Counting chunk size.** If you can keep about four chunks and each chunk holds on average three digits, you can hold 12 digits. With practice, if a chunk holds eight digits, you can hold 32.

?? A master recognises three patterns covering 12 pieces, and a beginner sees 12 separate pieces. If both hold about 4 units, how many pieces can each reproduce?
- Both about 4.
- *Master about 12, beginner about 4.
- Master about 4, beginner about 12.
- Both about 12.
>> The master's units are larger, so the same number of units covers more pieces.

## 4
**Under the hood (specialist).**

**Evidence.** Several classical strands support the chunking account.

- **Chess recall.** Chase and Simon (1973) found that masters placed pieces in bursts, with pauses between groups, and the groups matched meaningful configurations. Gobet and Simon (1996) extended this with **template theory**: large chunks grow into templates with slots for variable parts.
- **Digit span training.** Ericsson, Chase and Faloon (1980) trained a runner, called SF, over about 230 hours. His digit span grew from about seven to nearly 80. He did it by coding digits as running times, ages and dates he already knew, and arranging these chunks into a hierarchy. When tested on letters, his span returned to normal, which showed that the skill did not come from a bigger memory but from stored knowledge and strategies.
- **Pauses in free recall.** Times between recalled items cluster at chunk boundaries.

**How big is the limit?** Miller's seven was challenged by Cowan (2001), who argued for about four chunks when chunking and rehearsal are controlled. Others, such as Baddeley's work on phonological loop, tie capacity to how much can be spoken in about two seconds. Alternatives to the slot idea describe memory as a limited resource divided among items, with precision falling as load rises. The debate between slots and resources is unresolved.

**Computational models.** The CHREST model (Gobet and colleagues) simulates chunk learning and reproduces expert recall patterns.

**Where AI meets it.** The word "chunking" is used in AI for splitting documents ([[chunking]]), which is a separate idea. There is a loose parallel in [[tokens]], which group characters into units that the model treats as single items, much as familiar chunks reduce the number of items to handle. The parallel is partial: a token vocabulary is fixed by frequency, whereas human chunks are learned from meaning and experience.

?? What happened when SF, the trained digit-span runner, was tested on letters?
- His span stayed near 80.
- *His span returned to near normal, showing his skill relied on stored knowledge for digits, not a larger memory.
- He could not do the task.
- He recalled more letters than digits.
>> The skill was specific to coding digits as meaningful items, not a general increase in capacity.

## 5
**The frontier (researcher).**

**What is a chunk, exactly?** Chunk is hard to define without being circular, since a chunk is what you can hold as a unit and you can only tell by testing. Researchers use pause patterns, error patterns and transfer tests to identify chunks. Recent work models chunk learning as compression: finding repeated structure so that sequences can be stored with fewer parts. Some work by Mathy and Feldman (2012) argued that capacity limits are better measured as the compressed length of material than as counts of items.

**Slots or resources?** The slot idea (about four items) has been challenged by studies of visual working memory that fit a resource model, where precision drops gradually as items are added (Ma, Husain and Bays, 2014 review). Many researchers now think both pictures capture part of the truth. The debate continues.

**Expertise.** Whether expert skill depends mainly on a huge store of patterns (about 50,000 chunks, as Simon estimated) or also on deliberate search and planning is discussed. Chess evidence supports both. Whether practice time alone explains differences is also contested: a meta-analysis by Macnamara, Hambrick and Oswald (2014) found that deliberate practice explained about 12% of the differences in performance overall, more for games and music and far less for education and professions, so the popular "10,000 hours" claim overstates it.

**Teaching.** Cognitive load theory (Sweller) uses chunking to guide teaching: lessons should introduce new items in steps that fit into working memory and build schemas. Evidence is strong for novices, and weaker for how it applies to learners who already know a lot.

Open: how chunks form in the brain, how to measure them directly, and how to design learning so that chunks transfer to new problems.

?? What does the resource account of working memory propose instead of fixed slots?
- Memory has no limit.
- *A limited pool of resource is shared among items, so precision falls as more items are held.
- Each item needs exactly one neuron.
- Memory depends only on rehearsal.
>> Resource models say more items get less precision, instead of items being in or out of a few slots.

@@ close-relationships
say: Close relationships matter for health and happiness, and they are shaped by closeness, support, shared time and how couples handle conflict.
mixup: Lasting relationships are not ones without arguments. Researchers who watch couples find that how they argue and repair matters more than whether they argue, and that small everyday moments of attention count for a lot.
real: Holt-Lunstad, Smith and Layton (2010) combined 148 studies covering more than 300,000 people who were followed for an average of about seven and a half years. People with stronger social relationships had about a 50% greater chance of survival over the follow-up period than people with weaker ones. The authors compared the size of the effect to that of well-known risks such as smoking.

## 1
Think of a friend you could ring at two in the morning. What makes them that friend? Probably not a single grand gesture. More likely a thousand small moments: they remember what you told them, they turn up when it is hard, and when you disagree, you sort it out and stay friends.

Psychologists who study **close relationships** found that these small things add up. Closeness grows when two people share time, share news and support each other. Bonds last when each person feels understood and valued, and when disagreements get repaired, not left to fester.

And it matters beyond feeling good. People with strong ties tend to be healthier and to live longer than people who are isolated. A relationship is not a luxury; it is one of the main things that goes with a good life.

?? What do researchers find matters more for a lasting relationship than never arguing?
- Having identical interests.
- *How the two people handle conflict and repair afterwards.
- Spending every moment together.
- Avoiding talking about problems.
>> Couples argue; what predicts the outcome is how they argue and make up.

## 2
**Close relationships** are ongoing bonds in which people depend on one another and influence each other's lives, such as friendships, families and romantic partnerships.

**What research has found.**

- **Health and longevity**: stronger social ties are linked with better health and a longer life. This is a link, not proof of cause. Some evidence suggests it may be partly causal, but that is still debated.
- **Support**: feeling that someone will help when it counts is more important than the number of friends.
- **Responsiveness**: feeling that your partner understands, values and cares for you predicts satisfaction.
- **Conflict style**: in Gottman's observations of couples, contempt and stonewalling were bad signs, while gentle starts and repair attempts were good ones.
- **Early bonds**: patterns from childhood can shape later ties ([[attachment]]).
- **Trust and fairness**: relationships need giving and taking over time ([[cooperation-trust]]).

**What it is not.** It is not the same as romance: friendships and family ties matter just as much. It is also not a recipe: couples differ, and no single technique fits all.

**How to think about it.** A relationship is like a bank of small positive moments. Attention, thanks and shared laughter are deposits; neglect and contempt are withdrawals. Conflict does not drain the account as long as deposits are frequent and repairs are made.

?? Which is the best summary of the link between social ties and health?
- Having many friends is all that matters.
- *Stronger relationships are linked to better health and survival, though the link is not solely proof of cause.
- Relationships harm health.
- Only marriage improves health.
>> Meta-analysis shows a strong association, and its causes are still being studied.

## 3
**Counting small moments: a worked example.** Gottman's research watched couples discuss a disagreement and coded each remark as positive (a smile, a joke, interest, agreement) or negative (criticism, a sneer, defensiveness). He reported that couples who stayed together tended to have roughly five positive interactions for every negative one during conflict, while those heading for separation were closer to one for one. The five-to-one ratio is a rule of thumb from a limited sample, and has been debated, but it shows how couples are studied.

A short tally from a 15-minute discussion for two invented couples:

| | Positive | Negative | Ratio |
|---|---|---|---|
| Couple A | 40 | 8 | 5 : 1 |
| Couple B | 18 | 16 | about 1.1 : 1 |

Couple A argues about the same thing as Couple B, but they soften the start, show interest and repair, so the tally is very different.

**Investment model.** Rusbult (1980) proposed that commitment to a relationship depends on three things:

$$\text{Commitment} \uparrow \text{ with satisfaction}, \ \text{investments}; \ \downarrow \text{ with attractive alternatives}$$

Satisfaction is how rewarding the relationship is; investments are what you would lose if it ended (shared friends, time, memories); alternatives are what else is available. If Ana is moderately happy (5 out of 10), has invested a lot (8) and sees poor alternatives (2), her commitment is high. If Ben is moderately happy (5), has invested little (2), and sees good alternatives (8), his is low. The numbers are only illustration.

?? In the investment model, which change would lower commitment?
- More shared memories.
- *Seeing better alternatives to the relationship.
- Higher satisfaction.
- More time invested.
>> Commitment rises with satisfaction and investment and falls when attractive alternatives are available.

## 4
**Under the hood (specialist).**

**Methods.** Researchers use long-term studies that follow people for decades, such as the Harvard Study of Adult Development, which has followed participants since the 1930s and 1940s, with reports linking warm relationships in midlife to better health in old age (Waldinger and Schulz and others). They also use diary studies, observation of couples in the laboratory with video coding and physiological measures, and meta-analysis.

**Key theories.**

- **Attachment theory** (Bowlby, Ainsworth; Hazan and Shaver for adults): early patterns of closeness and security shape expectations in adult bonds.
- **Interdependence theory** (Kelley and Thibaut): partners' outcomes depend on each other, and people weigh costs and rewards.
- **Self-expansion model** (Aron and Aron): people seek to expand their sense of self through partners. Aron and colleagues (1997) used structured closeness tasks, such as taking turns answering increasingly personal questions, to make strangers feel closer in a short time.
- **Capitalisation** (Gable and colleagues, 2004): how a partner responds to good news matters. Active, enthusiastic responses predicted better relationships.

**Evidence quality.** Gottman's predictions of divorce from short observations have been influential, but claims of very high accuracy, such as about 90%, were questioned for being measured on the same data used to build the model (Heyman and Slep, 2001, raised such concerns). Many findings come from self-report, from Western couples, and from people who volunteer. Causality is hard: do good relationships improve health, or do healthy people have better relationships? Both seem to be true.

**Where AI meets it.** AI companions and chatbots designed for friendship raise a real question about whether text-based responsiveness can supply some of the benefits of ties, and whether it can crowd out human ones. Early research is limited and mixed. In terms of method, language models are also used to code transcripts of couples' conversations automatically, which could scale up observational research. A caution: models trained to please users can be overly agreeable ([[rlhf]]), which differs from a partner who is honest when it matters.

?? Why is it hard to show that relationships cause better health?
- Because health does not exist.
- *Healthy people may also find it easier to have good relationships, so the link may run in both directions.
- Because researchers do not study relationships.
- Because relationships are always harmful.
>> Correlation between social ties and health can reflect effects in both directions and other shared causes.

## 5
**The frontier (researcher).**

**Loneliness and health.** Holt-Lunstad and colleagues (2010, and later reviews) put isolation among the larger risks to survival. Critics note that studies differ in how they define and measure social ties, that the effect size depends on the measure, and that some of the link may come from existing illness. Whether treating loneliness improves health is less clear: trials of loneliness interventions show modest results.

**Do the classic relationship rules hold across cultures?** Most research comes from Western and often young samples ([[bias-in-samples]]). In many societies, relationships are arranged or embedded in families. Studies of arranged marriages suggest that satisfaction can grow over time, but comparisons with chosen marriages are complicated by selection.

**Predicting outcomes.** A large analysis by Joel and colleagues (2020), using data from 43 studies of over 11,000 couples, tried machine learning to predict relationship satisfaction. It found that measures of how the relationship itself was going, such as perceived partner commitment, predicted satisfaction fairly well, while the traits of each person, and the fit between two particular people, predicted it poorly. This suggests that who will thrive together is difficult to forecast in advance.

**With AI.** Social media and AI companions change how people form ties. Researchers ask whether technology widens or narrows the circle of support, and whether designing for engagement conflicts with designing for wellbeing.

Open: which parts of the link between ties and health are causal, how relationships work across cultures, and how digital companions change human bonds.

?? What did Joel and colleagues (2020) find when they tried to predict relationship quality with machine learning?
- It could predict relationship success almost perfectly.
- *Relationship experiences such as perceived commitment predicted well, but personal traits and partner-specific fit predicted poorly.
- Questionnaires are never useful.
- Couples do not differ.
>> Fit between two specific people was hard to predict from traits measured in advance.

@@ cognitive-control
say: Executive control lets us hold goals, ignore distractions and switch between tasks, with a cost each time.
mixup: Cognitive control is not a store of willpower that runs dry. The best-known claim of that kind, "ego depletion", has failed in large replications, and what is solid is that conflict and switching cost time and effort and cause errors.
real: In 1935, John Ridley Stroop asked people to name the ink colours of printed words. Naming colours was much slower when the ink spelled a clashing colour word (the word "green" in red ink) than when the colour was shown as plain patches. The slowdown has been replicated for nearly a century and is used today in research and in clinical tests of attention.

## 1
Read the word below, but say aloud the colour of the ink, not the word.

**RED** (printed in blue)

You probably paused. Part of you wanted to say "red" because reading is automatic. Another part had to hold the goal, "say the ink colour", and overrule the habit.

That second part is **cognitive control**. It is the mental skill that lets you do what you mean, not what is easy. It keeps a goal in mind, stops you following every distraction, and lets you switch from one task to another.

Every use has a small cost. You are slower and more error-prone when you must override a strong habit or switch from one task to another. That is why answering a message in the middle of work feels like it takes longer than the message itself.

?? What is cognitive control doing when you name the ink colour of a clashing colour word?
- Reading faster.
- *Holding the goal and overriding the stronger habit of reading the word.
- Forgetting the word.
- Speaking louder.
>> It keeps the task goal active and holds back the automatic response.

## 2
**Cognitive control** (also called executive control or executive function) is the set of processes that let behaviour follow internal goals when automatic responses or distractions pull another way.

Miyake and colleagues (2000) found that three abilities are related but separable:

- **Inhibition**: stopping a dominant response or ignoring distractions.
- **Shifting**: switching between tasks or mental sets.
- **Updating**: keeping and changing the contents of working memory.

All three depend on the small workspace of [[working-memory]] and on directing [[attention-mind|attention]]. Control is needed most when a task is new, difficult, dangerous or involves an urge to do something else. Practised actions need less of it ([[automaticity]]).

**Where it shows.** Resisting a tempting snack, ignoring a noisy room while reading, switching between a call and a document, and controlling emotions ([[emotion-regulation]]). It develops through childhood and adolescence ([[executive-function-dev]]) and is tested in schools and clinics.

**What it is not.** It is not intelligence, though they overlap. It is also not an unlimited tank of willpower, and it is not always good: too much control can make behaviour rigid.

**How to think about it.** A conductor in front of an orchestra. Habits are the players, who will happily play their usual parts. Control does not play any instrument. It tells the right ones to play and others to wait, and effort goes up when the parts clash.

?? Which of these is a part of cognitive control according to Miyake and colleagues (2000)?
- Perfect pitch.
- *Inhibition, shifting and updating.
- Hearing, seeing and smelling.
- Reading, writing and arithmetic.
>> They identified three separable but related executive functions.

## 3
**Stroop interference by hand.** Typical average response times per item, as an illustration (values vary by study):

| Condition | Example | Time per item |
|---|---|---|
| Neutral | colour patch or XXXX in blue | 0.65 s |
| Congruent | the word "blue" in blue ink | 0.60 s |
| Incongruent | the word "red" in blue ink | 0.85 s |

The interference effect is incongruent minus neutral: $0.85 - 0.65 = 0.20$ s. For a 100-item list, that is about 20 seconds lost to resolving conflict. The facilitation effect is neutral minus congruent: $0.05$ s, which is smaller.

**Task-switching cost.** Suppose you alternate between judging whether a digit is odd or even, and whether it is high or low. When the task repeats, you take 700 ms. When it changes, you take 900 ms. The **switch cost** is 200 ms. Monsell (2003) reviewed why the cost persists even when you are given time to prepare: part of it is preparing the new task, and part is leftover interference from the old one.

**A think-aloud tool: the flanker task.** Eriksen and Eriksen (1974): press left or right depending on the centre arrow in a row.

- Congruent: ← ← ← ← ←
- Incongruent: → → ← → →

The neighbours cause conflict in the incongruent row, and responses are slower and less accurate.

**Counting cost.** If you do 50 task switches an hour at about 0.2 s each, the direct loss is only about 10 seconds. The bigger cost is errors and the time to get back into the original task.

?? Using the table, what is the Stroop interference effect (incongruent minus neutral)?
- 0.05 s
- *0.20 s
- 0.85 s
- 0.60 s
>> 0.85 − 0.65 = 0.20 seconds.

## 4
**Under the hood (specialist).**

**Theory of control.** Miller and Cohen (2001) proposed that the prefrontal cortex maintains goal representations that bias activity in other areas, so that task-relevant pathways win in competition with stronger habits. Botvinick and colleagues (2001) proposed **conflict monitoring**: the anterior cingulate cortex detects when responses compete and signals that more control is needed. Evidence includes brain imaging ([[brain-imaging]]) and the "conflict adaptation" effect, in which conflict on one trial reduces interference on the next.

**Models.** Cohen, Dunbar and McClelland (1990) built a small connectionist network of the Stroop task. It had a word-reading pathway that was stronger because of more practice, and a colour pathway that was weaker. A task-demand unit added extra input to the colour pathway. The model reproduced the pattern in the human data, including why word reading interferes with colour naming more than the reverse.

**Measurement.** Tasks include Stroop, flanker, Go/No-Go, stop-signal, task switching, the n-back and the Wisconsin Card Sort. Different tasks that supposedly measure the same ability often correlate weakly with each other, a problem known as the task impurity problem (the Miyake team used latent variables to deal with it).

**Does control run out?** Baumeister and colleagues (1998) reported that using self-control in one task impaired performance in a following one, termed ego depletion. A large multi-lab replication (Hagger and colleagues, 2016) found an effect close to zero. A few researchers still defend related ideas, such as effort being a choice based on cost and benefit (Kurzban and colleagues), but the strict "fuel tank" account is widely doubted.

**Where AI meets it.** Three links. The Stroop network above is an early example of a neural-network model of a psychology effect. The cost of switching has an analogue in multi-task networks, where learning one task can interfere with another ([[transfer]]). And [[planning]] in AI, which holds a goal and considers actions, is a loose engineering parallel to control, though a network does not have a limited attention budget in the human sense, so the comparison should not be pressed far.

?? What did the large multi-lab replication of ego depletion (Hagger and colleagues, 2016) find?
- A very large effect.
- *An effect close to zero.
- That control improves with fatigue.
- That the tasks could not be run.
>> The result cast serious doubt on the idea that self-control draws on a single depletable resource.

## 5
**The frontier (researcher).**

**Is control one thing?** Miyake and colleagues found shared and separate parts, but later work suggests that "inhibition" in particular may not be a clean ability, because individual differences in inhibition tasks often overlap with general speed and with the common factor among executive tasks. Friedman and Miyake (2017) revised the model to propose a shared "common executive function" factor plus specific parts for updating and shifting.

**What limits control?** Alternatives to the fuel-tank account describe control as costly in a different sense: the brain weighs the benefit against an effort cost and decides how much control to use (the "expected value of control" theory by Shenhav, Botvinick and Cohen, 2013). This links control to decision-making and motivation. It is influential and still being tested.

**Training.** Programmes that train working memory or control with computer games improve scores on the trained tasks, but evidence for broad transfer to everyday life or intelligence is weak (a meta-analysis by Melby-Lervag and Hulme, 2013, and others). Physical exercise and some school curricula have shown more promising effects, though the evidence is mixed.

**Control and everyday life.** Studies of task switching and phone use suggest costs of interruption, but the evidence on "heavy media multitaskers" being worse at control is inconsistent.

**With AI.** Can machines have something like control? Systems that plan, check their own work and switch tools show control-like behaviour, but whether it shares any mechanism with human control is unknown. Models of human control, such as the expected-value-of-control theory, have inspired ideas in AI about deciding how much computation a problem deserves.

Open: how many separable control abilities there are, what makes control costly, and whether training can ever transfer broadly.

?? What does the expected value of control theory say?
- Control is free.
- *The brain weighs the benefit of control against its effort cost and invests accordingly.
- Control is fixed at birth.
- Control only matters in children.
>> Shenhav and colleagues (2013) framed control as a choice shaped by costs and rewards.

@@ cognitive-dissonance
say: Holding two ideas that clash, or acting against a belief, feels uncomfortable, and people often ease the feeling by changing a belief or explaining the action away.
mixup: Dissonance does not mean people are simply stubborn or dishonest. The idea is that clashing thoughts create tension that people try to reduce, often without noticing, and the easiest way is often to change the thought that is easiest to change, not the behaviour.
real: In 1954 Leon Festinger and colleagues infiltrated a small group in the American Midwest that believed a flood would destroy the world on a set date and that aliens would rescue them. When the date passed with no flood, they observed that the believers, who had given up jobs and possessions, did not drop the belief. Several of them became more active in spreading it, claiming their faith had saved the world. Festinger, Riecken and Schachter described this in the book When Prophecy Fails (1956) and used it to develop the theory of cognitive dissonance.

## 1
You spend a lot on a gym membership, then stop going. You think: "I am sensible with money" and "I wasted a lot of money". Those two thoughts rub against each other. It feels uncomfortable.

How do you ease that? You could admit the mistake and cancel. But often people do something else: "I will start going next month", or "it was a good deal anyway", or "the gym is a safety net for when I need it". The thought changes to make the discomfort go away.

That uncomfortable rubbing is **cognitive dissonance**. When what we believe and what we do do not fit, we feel a pull to make them fit. Often the easiest way is to reshape a belief or to find an excuse.

This is why people may defend a choice even after it turns out badly. Admitting the choice was poor feels worse than finding reasons to defend it.

?? What does cognitive dissonance describe?
- The sound of two instruments clashing.
- *The discomfort of holding clashing beliefs or acting against a belief, and the urge to reduce it.
- Forgetting two things at once.
- A disease of the brain.
>> Festinger proposed that the tension motivates people to restore consistency.

## 2
**Cognitive dissonance** is the unpleasant tension that arises when a person holds ideas that clash, or acts in a way that conflicts with a belief or with their view of themselves. Leon Festinger proposed the theory in 1957. It says that people are motivated to reduce the tension.

**Ways people reduce dissonance.**

- Change the belief ("the test did not matter anyway").
- Change the behaviour (quit smoking).
- Add a new thought that makes the action seem fine ("I only smoke a little").
- Play down how important the clash is.

**Where you meet it.**

- After a hard choice, we rate the option we chose more highly and the rejected one lower.
- After spending effort or suffering to join a group, we may value the group more.
- When we do something that conflicts with our values with little pressure, we may come to believe that we meant it.

**What it is not.** It is not always conscious, and not every inconsistency causes dissonance: it needs the clash to matter to the person's view of themselves ([[attitudes]]). It is also not the same as confirmation bias, though both protect our existing beliefs: confirmation bias is about what we seek and notice, dissonance is about how we reduce tension afterwards ([[confirmation-bias]]).

**How to think about it.** Think of the mind as keeping a tidy story. When a fact threatens the story, the mind patches the story, and the cheapest patch usually wins, even if it is not the truest. Knowing this helps you catch yourself.

?? Which is a way to reduce dissonance?
- Ignoring all new information.
- *Changing a belief, changing the behaviour, or adding a justifying thought.
- Forgetting your name.
- Asking others to agree.
>> Festinger listed these routes to restoring consistency.

## 3
**The classic experiment, step by step.** Festinger and Carlsmith (1959):

1. Students did an hour of dull tasks, such as turning pegs.
2. The experimenter asked each to tell the next student, who was waiting, that the tasks were fun. Some were paid $1; others $20.
3. Later, all rated how enjoyable the tasks really were, from −5 to +5.

| Group | Average rating of the task |
|---|---|
| No lie (control) | about −0.45 |
| Paid $20 to lie | about −0.05 |
| Paid $1 to lie | about +1.35 |

**Reading the result.** Those paid $20 had a good reason for telling a small lie, so no tension arose. Those paid $1 had little reason, so the clash between "I said it was fun" and "it was dull" caused dissonance. The easiest way to ease it was to come to believe it was fairly enjoyable. Less reward led to more change of belief.

**The effort-justification version.** Aronson and Mills (1959): women who went through an embarrassing test to join a discussion group rated the dull discussion more positively than those who went through a mild one. The harder the entry, the more they valued the group.

**A formula.** Festinger suggested that the strength of dissonance depends on a ratio:

$$D = \frac{\text{importance} \times \text{number of dissonant elements}}{\text{importance} \times (\text{dissonant} + \text{consonant elements})}$$

If you have 2 dissonant thoughts and 3 consonant ones of equal weight, $D = 2/5 = 0.4$. Add 3 more consonant thoughts ("it was a good deal"), and $D = 2/8 = 0.25$, so the tension drops. The formula is a way of stating the idea and is not a measured quantity.

?? In the Festinger and Carlsmith experiment, why did the $1 group come to rate the task as more enjoyable?
- They were paid more.
- *With little payment as a reason, they eased the clash by believing the task was somewhat enjoyable.
- They enjoyed telling lies.
- The task changed.
>> A small reward gave weak justification, so the belief changed to match the behaviour.

## 4
**Under the hood (specialist).**

**Paradigms.** Researchers use several set-ups.

- **Induced compliance** (as above): a person acts against their view for a small or large reward.
- **Free choice** (Brehm, 1956): after choosing between two similarly rated items, people rate the chosen item higher than before and the rejected lower, called "spreading of alternatives". Chen and Risen (2010) argued that the method has a statistical flaw, since choices partly reveal pre-existing preferences, and proposed corrections; later studies using improved designs still found effects.
- **Effort justification** (Aronson and Mills, 1959; Gerard and Mathewson, 1966).
- **Post-decision and belief disconfirmation** (Festinger and colleagues, 1956).

**Competing accounts.**

- **Self-perception theory** (Bem, 1967): people infer attitudes from their own behaviour, as an outside observer would. No tension is needed. Some data fit this better, especially when attitudes are weak.
- **Self-consistency / self-concept** (Aronson): dissonance arises mainly when behaviour threatens one's picture of being a good, competent person.
- **New look** (Cooper and Fazio, 1984): dissonance needs an aversive consequence for which you feel responsible.
- **Action-based model** (Harmon-Jones): the tension arises because conflicting action tendencies impede effective action.

**Evidence of tension.** Elliot and Devine (1994) found people reported discomfort that fell when the attitude change was possible, and neuroimaging work links the process to conflict-related brain regions ([[brain-imaging]]). Like many early findings, some individual studies were small and used college samples ([[bias-in-samples]]).

Whether there is a literal single drive for consistency or several processes is debated. AI has no well-established link to this idea that I can state honestly; the nearest topic is how people hold on to beliefs ([[confirmation-bias]]).

?? How does Bem's self-perception theory differ from dissonance theory?
- It says people never change attitudes.
- *It says people infer attitudes from their own behaviour, with no need for an uncomfortable tension.
- It says dissonance is always conscious.
- It rejects all experiments.
>> Bem argued the same results can be explained without any drive to reduce tension.

## 5
**The frontier (researcher).**

**Does the theory hold up?** Core findings, such as the effects of choice and effort on attitudes, have been repeated in many studies. However, specific effects have been challenged: the free-choice method (Chen and Risen, 2010), and whether "less payment leads to more attitude change" holds in all situations. A well-known theme is that boundary conditions matter, such as needing choice, responsibility and a relevant self-image. Because the field has had replication problems in several areas, individual claims should be held cautiously.

**Is there real tension?** Self-report and physiological studies suggest arousal in dissonance situations, but it is hard to tell whether this is the cause of attitude change or an accompaniment. Harmon-Jones and colleagues have argued that the left-frontal brain activity pattern linked to approach motivation can be shifted by dissonance, and that reducing it changes the attitude. This research is influential but not settled.

**Culture.** Heine and Lehman (1997) found that Japanese participants showed less dissonance reduction after a choice than Canadians. This suggests that what counts as a threat to the self differs between cultures, though the evidence is limited and debated.

**Real-world use.** Dissonance ideas are used in campaigns for health (asking people to publicly state a commitment) and in understanding why groups hold on to costly beliefs. Whether such interventions produce lasting change is less clear than the laboratory findings.

Open: whether dissonance is one mechanism or several, how it varies by culture and personality, and how it can be used responsibly.

?? Why should individual dissonance findings be treated with some caution?
- Because the theory was never tested.
- *Some methods have been challenged and the field has had replication problems, so boundary conditions matter.
- Because dissonance never happens.
- Because it only applies to animals.
>> The core idea has support, but specific effects depend on method and conditions.

@@ cognitive-maps
say: Animals seem to build inner maps of their surroundings and sometimes solve problems suddenly, which simple chains of rewards struggle to explain.
mixup: A cognitive map is not a picture in the head like a paper map. It is a flexible internal model of how places and things relate, which lets an animal find a new route or a shortcut it has never taken. Whether the brain stores anything like a literal map is debated.
real: Tolman and Honzik (1930) ran three groups of rats through a maze. One group always found food at the end. A second group never did. A third group found no food for ten days and then food from day 11. After a single rewarded run, the third group's errors fell almost at once to the level of the group rewarded from the start. The researchers argued that the rats had learned the layout during the unrewarded days and the food simply gave them a reason to use it.

## 1
Think about your own town. You know the way to school and the way to the shops. One day the usual road is closed. You do not freeze. You work out another route you have never taken, because in your head you have a rough layout of how places connect.

Tolman thought rats do the same. In the 1930s, most scientists believed learning was just a chain: do something, get a reward, do it again. Tolman showed rats that explored a maze with no food still learned its layout. When food appeared, they went straight to it.

He called what they had built a **cognitive map**: an inner model of the surroundings, not just a list of turns that paid off. With a map you can find new routes, shortcuts and detours.

And sometimes a solution seems to arrive suddenly, as a flash of **insight**, once the parts come together in your head.

?? What did the rats with no reward on early days show?
- They learned nothing until food appeared.
- *They had learned the maze layout, and showed it as soon as food gave them a reason.
- They forgot the maze overnight.
- They could read maps.
>> Learning was hidden until a reward made it visible; Tolman called this latent learning.

## 2
A **cognitive map** is an internal representation of spatial layout and relations that an animal can use flexibly, for example to plan a new route. Tolman (1948) argued that behaviour reflects such maps, not just stimulus-response chains.

**What the evidence suggests.**

- **Latent learning**: learning that is not visible until a reason to use it appears.
- **Shortcuts and detours**: animals take new, direct routes between known places.
- **Brain cells for place**: O'Keefe and Dostrovsky (1971) found cells in the rat hippocampus that fire when the animal is in a particular place. Later, Hafting and colleagues (2005) found grid cells in the entorhinal cortex, which fire in a regular pattern of spots as the animal moves. O'Keefe and the Mosers shared a Nobel Prize in 2014 for these discoveries.

**Why it matters.** Maps explain flexible behaviour. A habit repeats what worked before. A map lets you reason about what would happen if you tried something new ([[mental-models]]). It stores what you know about the world in memory ([[long-term-memory]]), and robots and AI agents also need maps and models for navigation ([[world-models]]).

**What it is not.** It is not necessarily a picture, and it is not only about space: the same brain areas seem to help with organising non-spatial knowledge, such as social or conceptual relations.

**How to think about it.** Habit says "turn left at the post box, because that was rewarded". A map says "the shop is north of the park; I am south of it; go north". The map costs more to build, but it is far more flexible.

?? Which behaviour best shows a cognitive map rather than a habit?
- Repeating the same learned route.
- *Taking a new shortcut between two places learned separately.
- Running faster after a reward.
- Turning left every time.
>> A shortcut needs knowledge of how places relate, not just a memorised sequence.

## 3
**Map versus habit, with a tiny maze.** An animal has explored three places: A (start), B and C. It learned that A to B is 3 metres east, and B to C is 4 metres north. Food is later placed at C.

**A habit-only animal** has just stored "from A, go east" because it was rewarded once. It goes to B and then north to C. The distance is 7 metres. If the route A to B is blocked, it fails.

**An animal with a map** knows the relative positions. It can work out the direct route from A to C:

$$\text{distance} = \sqrt{3^2 + 4^2} = 5 \text{ metres}$$

It can go diagonally, saving 2 metres, though it never walked that path. This is what Tolman, Ritchie and Kalish (1946) tested with a "sunburst" maze: after learning a winding path to food, rats whose path was blocked mostly chose a radial path pointing roughly toward the food's location, not the one next to the old route.

**Tolman and Honzik's table, simplified.**

| Group | Food | Average errors, early | After day 11 |
|---|---|---|---|
| Always rewarded | Every day | falling steadily | low |
| Never rewarded | Never | stays high | high |
| Late reward | From day 11 | stays high | drops to the "always" level in about a day |

The sudden drop shows that the knowledge was already there. The reward changed the performance, not the learning.

**Insight.** Köhler (1917) described a chimp, Sultan, who joined two short sticks to reach fruit after a period of inactivity. He interpreted this as insight: a sudden restructuring of the problem, as opposed to gradual trial and error. Later work has debated how much was gradual learning.

?? In the tiny maze, why can the mapped animal take a 5 metre path while the habit animal takes 7?
- It runs faster.
- *It knows how the places relate, so it can compute a direct route it never walked.
- It was rewarded more.
- It smells the food.
>> The map supports inference about untravelled paths.

## 4
**Under the hood (specialist).**

**Neural machinery.**

- **Place cells** (hippocampus): fire in specific locations and remap when the environment changes.
- **Grid cells** (entorhinal cortex): fire at the vertices of a hexagonal lattice and may supply a distance metric for path integration, the calculation of position from self-motion.
- **Head-direction cells** and **boundary cells**: signal facing direction and distance to walls.

Together these suggest a system that tracks "where am I" and can replay routes. During rest, place cell sequences replay past or possible routes, which may support planning (Pfeiffer and Foster, 2013 reported replay that predicted the animal's next path to a goal).

**Is it a map?** Critics point out that evidence for map-like coding is strongest in small laboratory arenas. Some researchers suggest that animals may use simpler strategies, such as vector-following or remembering views, and that maps may be incomplete or fragmentary. Behrens and colleagues (2018) reviewed the idea of a "cognitive map" widely, arguing that it should include relational structure for non-spatial knowledge, and that coding in these regions seems to generalise across tasks.

**Where AI meets it.** This is one of the most direct links between neuroscience and AI.

- In reinforcement learning, a **model-free** learner keeps values of actions, like a habit ([[q-learning]]). A **model-based** learner keeps a model of how actions change the state of the world and plans with it, like a cognitive map ([[planning]], [[world-models]]). Tolman's latent learning is a classic motivation for model-based methods.
- Banino and colleagues (2018) trained a recurrent network to track position while moving in virtual space. Grid-like units emerged in the network without being built in, and the network could take shortcuts when used in a navigation agent. The result suggests that a grid-like code is a natural solution to path integration, though the match to real brains is partial and was later debated.
- Whittington and colleagues (2020) proposed the Tolman-Eichenbaum machine, a model in which hippocampal and entorhinal cells separate structure from sensory detail, so that a learned map can be reused in new settings. It remains a hypothesis.

An important caution: a network that makes grid-like units has not shown that brains work the same way.

?? What did Banino and colleagues (2018) find when they trained a network to track position?
- It could not learn the task.
- *Grid-like units appeared without being built in, and helped with navigation.
- The network copied a paper map.
- Place cells were found in the training data.
>> Grid-like codes emerged from the training objective, suggesting they suit path integration.

## 5
**The frontier (researcher).**

**What is in the map?** Researchers disagree on whether the hippocampus stores a geometric map, a graph of places and transitions, a predictive map of expected future locations (the successor representation, as proposed by Stachenfeld, Botvinick and Gershman, 2017), or a general map of relations. These models explain different data: place fields shaped by walls and goals, for example, fit the predictive account.

**Beyond space.** Constantinescu, O'Reilly and Behrens (2016) reported grid-like signals in human brain scans while people navigated an abstract space of bird shapes defined by neck and leg length. This supports the idea that the same machinery organises concepts, but it is a single type of finding, and later work has debated the interpretation of such signals in imaging ([[brain-imaging]]).

**Insight.** Whether insight is a separate kind of thinking or a case of ordinary problem solving is still argued. People report a sudden "aha", and brain signals shift just before it, but experiments struggle to separate sudden restructuring from unconscious gradual progress.

**With AI.** Agents with learned world models, as in Dreamer-style systems, plan by imagining futures, in a sense that echoes Tolman. Whether large language models hold internal maps is under study. Some work found that models' internal states encode locations and times that are linearly readable (Gurnee and Tegmark, 2023), though it is debated whether this amounts to a map they use.

Open: what a cognitive map consists of, how brains build it so fast, and what AI systems need to form maps that support flexible planning.

?? What does the successor-representation idea propose the hippocampus stores?
- A photograph of each place.
- *A prediction of which places are likely to be visited next from each place.
- Only the shortest route.
- The names of places.
>> Stachenfeld and colleagues (2017) suggested that the map encodes expected future occupancy.
