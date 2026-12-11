@@ deliberate-practice
say: Deliberate practice is effort aimed at a specific weakness, just beyond what you can do now, with quick feedback; it improves skill far more than simply putting in hours, and 10,000 hours is not a rule.
mixup: The popular claim is that 10,000 hours of practice makes anyone an expert. The research says otherwise: 10,000 was an average in one small group of violinists, not a threshold, and the kind of practice matters more than the count.
real: Ericsson, Krampe and Tesch-Römer (1993) studied violin students at a Berlin music academy, split into groups by how good their teachers judged them. By about age 20 the best group reported roughly 10,000 hours of solo practice, the good group fewer, and the students training to be music teachers far fewer. Gladwell's 2008 book Outliers turned the average into a rule. Ericsson himself objected: the figure was a mean, some top performers had less, and many people who put in the hours did not become elite.

## 1
You want to get better at the piano. Two people each play for an hour. The first plays the pieces they already know, start to finish, enjoying them. The second finds the four bars they keep fumbling, slows them down, plays them again and again, listens for the exact note that goes wrong, asks a teacher what they are doing with their thumb, and then tries again.

After a year, the second player is much better. Both put in the same hours. Only one aimed those hours at a weak spot, just beyond what they could already do, with feedback to say what went wrong.

That kind of practice has a name: **deliberate practice**. It feels harder and less fun than playing for pleasure, which is part of why many people never do it.

?? Two people practise the same number of hours. What best explains why one improves more?
- They have more talent.
- *One aims at specific weak spots with feedback; the other repeats what is already easy.
- One practises in the morning.
- The harder practice is always shorter.
>> The quality and aim of practice, not only its length, drive improvement.

## 2
**Deliberate practice** is practice that has four features at once:

- **A specific goal**: not "get better at tennis" but "make my second serve land deep to the backhand side".
- **Just beyond your reach**: hard enough that you fail some of the time, not so hard that nothing works.
- **Full attention**: it is effortful and cannot be done on autopilot.
- **Fast, informative feedback**: from a coach, a score, a recording or an answer key, so you know what to change.

Ericsson (1993 onwards) added that experts also build **mental representations**: detailed inner pictures of what good looks like, which let them notice their own errors. This is where [[metacognition]] comes in: to aim at a weakness you have to judge accurately what you do not yet know.

**What it is not.** It is not just logging hours, and not the **ten thousand hour rule** ([[ten-thousand-hours]]), which is a popular misreading. It is also not a guarantee: later reviews found that practice explains a good share of differences in some fields and little in others, so talent, starting age, body, teaching and luck still count ([[expertise]]).

**How to think about it.** Deliberate practice is [[skill-acquisition]] with the dial turned to hard. The general picture, that skill grows with practice and feedback, is the starting point. Deliberate practice picks the parts of practice that are most informative. It uses [[spacing-testing]]: short sessions spread out, and testing yourself on what you cannot yet do, instead of rereading what you already know. It is a close cousin of the study methods that work ([[study-methods-that-work]]).

?? Which of these is NOT a feature of deliberate practice?
- A specific goal.
- Feedback.
- *Repeating what you already do well, for comfort.
- Working just beyond your current level.
>> Comfortable repetition feels good but gives the brain little new to correct.

## 3
**The 10,000 hours, by hand.** At three hours a day, every day, 10,000 hours takes 10,000 / 3 = 3,333 days, about 9.1 years. At four hours a day it is 6.8 years. So the number sounds large but is a decade-sized habit, not a lifetime.

**Why the number cannot be a threshold.** In Ericsson's violin study 10,000 was an average for the best group. An average means some students in that group had less. Chess shows the spread plainly. Gobet and Campitelli (2007) asked chess players how long they had practised before reaching master level and found it ranged from a few thousand hours to over twenty thousand. If hours were all that mattered, everyone would take about the same.

**How fast do gains come?** A well-known pattern, the power law of practice (Newell and Rosenbloom, 1981), says the time to do a task falls as practice builds up, like this:

$$T(n) = T_1 \cdot n^{-b}$$

Suppose the first attempt takes 100 seconds and $b = 0.4$.

| Attempt n | Time (seconds) |
|---|---|
| 1 | 100 |
| 10 | 39.8 |
| 100 | 15.8 |
| 1,000 | 6.3 |

The first ten tries cut the time by 60 seconds. The next ninety cut it by 24. The next nine hundred cut it by 9.5. Gains never stop, but each extra hour buys less. That is why experts cannot just add hours: they need practice that finds the few things still worth fixing.

?? Using $T(n) = 100 \cdot n^{-0.4}$, roughly how long does attempt 100 take?
- 40 seconds
- *About 16 seconds
- 1 second
- 100 seconds
>> $100 \times 100^{-0.4} = 100 / 6.3 \approx 15.8$ seconds.

## 4
**Under the hood (specialist).**

**The original claim.** Ericsson, Krampe and Tesch-Römer (1993) compared groups of violinists, pianists and others using diaries and retrospective estimates. The key result was a graded difference in accumulated solo practice across ability groups. The weaknesses are well known: small samples, hours estimated from memory, and groups formed by teachers' ratings, so the direction of cause is open (people who are doing well may practise more because it is rewarding).

**The meta-analyses.** Macnamara, Hambrick and Oswald (2014) pooled 88 studies. Deliberate practice, as measured, explained about 26% of variance in games such as chess, 21% in music, 18% in sport, 4% in education and under 1% in professional work. Ericsson and others replied that many included studies measured total practice, not deliberate practice in his strict sense, and that retrospective reports add noise. Macnamara and Maitra (2019) closely replicated the violin study with 39 students at American institutions, with the researchers blind to group, and found no clear difference in solo practice between the best and the good violinists. The argument over definitions and measurement continues.

**Where AI meets it.** Two ideas from machine learning loosely resemble practising weak spots. Active learning picks the examples a model is most unsure about and asks for labels on those ([[few-labels]]). Some training schemes weight the hardest examples more heavily. And a model's loss falls along a curve that also flattens with more training, much like the power law above ([[learning-curves]]). The analogy is loose: a network has no motive to stretch, no feeling of effort and no coach who can say why it failed. It does what the training procedure makes it do.

?? What did Macnamara, Hambrick and Oswald (2014) find?
- Practice explains nothing about performance.
- Practice explains all differences in performance.
- *Practice explained a sizeable share in games and music but much less in education and professions.
- Practice only matters for children.
>> The share explained varied from about a quarter in games to under 1% in professions.

## 5
**Open problems.**

- **What counts?** Ericsson's strict definition needs a teacher and designed tasks, so most real-life "practice" fails it. Critics say the definition rescues the theory by being hard to test.

**Landmark works.**

- Ericsson, Krampe and Tesch-Römer (1993) set out the theory and the Berlin violin study.
- Macnamara, Hambrick and Oswald (2014) gave the best-known meta-analysis and the main challenge to the strong claim.

**What is unknown.** How much of expert skill is practice, how much starting conditions, and how these interact. For learners the most useful practical question is also open: which kinds of feedback and task design reliably speed up learning outside music and sport, for school subjects and everyday skills ([[education-learning]]).

?? What was Ericsson's own objection to the "10,000 hour rule"?
- It was too low.
- *The 10,000 figure was an average for one group, not a threshold, and it ignored the kind of practice.
- It only applied to chess.
- It measured sleep, not practice.
>> A mean for the best violinists cannot work as a rule for anyone.

@@ habit-timeline
say: In one study of 96 volunteers, a new daily habit took about 66 days on average to feel automatic, ranging from 18 to a predicted 254 days; missing one day did little harm, and the popular 21 days has no habit study behind it.
mixup: The popular claim is that habits take 21 days. The number comes from a plastic surgeon's 1960 impression of how long patients took to adjust to a new face, not from a habit study. The one well-known experiment on the question found a median of 66 days, with huge differences between people and between behaviours.
real: Lally, van Jaarsveld, Potts and Wardle (2010) asked 96 volunteers at University College London to pick one new eating, drinking or exercise behaviour and do it every day in the same situation for 12 weeks, rating each day how automatic it felt. For the people whose data fitted the model, the median time to reach a plateau of automaticity was 66 days, with individuals ranging from 18 days to a predicted 254.

## 1
You start a new routine: a glass of water when you sit at your desk. On day one you have to remind yourself. By day ten you remember most days, but it still feels like a job. Weeks later, you notice you are halfway through the glass before you thought about it at all.

That slide from "I have to decide to do this" to "my hand just does it" is what people mean by **forming a habit**. It does not happen on a switch. It creeps in, quickly at first and then more slowly, until the action feels automatic.

You may have heard it takes 21 days. It sounds neat, but it is not what the research found. For different people and different actions, the answer ranged from a few weeks to most of a year. Simple actions in the same place and time settle fastest. Big, effortful ones take far longer.

?? How does a new habit usually grow?
- Nothing for a month, then it clicks.
- Instantly, on the first day.
- *Quickly at first, then more slowly, until the action feels automatic.
- It never really forms.
>> Automaticity rises fast early on and then levels off.

## 2
A **habit** is an action that has become automatic in a given situation: the situation triggers it with little thought. Researchers measure this with questions such as "I do it without thinking" or "I would find it hard not to do it" ([[automaticity]]).

**The timing study.** Lally and colleagues (2010) followed 96 volunteers for 12 weeks. Each day they logged whether they had done their chosen action and how automatic it felt. Three findings stood out:

- **The curve**: automaticity rose steeply early on and flattened out, in the same way that skill gains slow with practice ([[skill-acquisition]]).
- **The time**: the median was 66 days, but individuals ranged from 18 days to a predicted 254.
- **Missing a day**: one missed day did not noticeably damage the curve.

**How to think about it.** Habits are the efficient side of [[behaviour-change]]. At first an action is chosen by goal. With repetition in a stable setting it becomes triggered by context instead, which is the shift [[habit-goal-control]] describes. For learners, the study habit that matters most is not willpower: it is making the first action easy and the same time and place each day, so the action needs less deciding.

?? What did the 2010 study find about missing a single day?
- It reset the habit to zero.
- *It made little difference to the overall progress.
- It doubled the time needed.
- It was not measured.
>> A single missed opportunity did not noticeably harm the growth of automaticity.

## 3
**Reading a habit curve.** A simple model for automaticity is

$$A(t) = A_{\max}\bigl(1 - e^{-t/\tau}\bigr)$$

where $A_{\max}$ is the person's own plateau and $\tau$ is how quickly they get there. After $3\tau$ days you are at $1 - e^{-3} \approx 95\%$ of the plateau, which is a handy way to define "formed".

Take $\tau = 22$ days, so $3\tau = 66$. The table shows how far along you are:

| Day | Share of plateau reached |
|---|---|
| 7 | 27% |
| 14 | 47% |
| 21 | 61% |
| 44 | 86% |
| 66 | 95% |

On day 21, the point where the myth says you are done, this person is only 61% of the way. That is a vivid reason why "21 days" feels disappointing to people who believed it.

**The range.** A fast person with $\tau = 6$ reaches 95% by day 18, the quick end of the study. A slow one with $\tau \approx 85$ would need $3 \times 85 = 255$ days, about the slow end. The spread is more than tenfold.

?? With $\tau = 22$ days, about how far along is the habit at day 21?
- 95%
- 30%
- *About 61%
- 100%
>> $1 - e^{-21/22} \approx 0.61$.

## 4
**Under the hood (specialist).**

**Measurement.** Automaticity is usually measured with the Self-Report Habit Index (Verplanken and Orbell, 2003), or a short version of it. It captures a feeling of automaticity, not behaviour itself. Self-report can drift: people may feel more automatic simply because they have said the same answer for weeks. Habit formation is also hard to separate from motivation, since people who keep going tend to be motivated.

**Design limits of the 2010 study.** There was no control group, the participants chose their own behaviour, and only the people who completed enough data points could be modelled. That is why the headline median applies to a fitted subset. A median of 66 days and a range of 18 to 254 came with wide uncertainty, and 254 was an extrapolation beyond the 12 weeks observed.

**Other evidence.** Wood, Quinn and Kashy (2002) used daily diaries and found that a large share of everyday actions were repeated almost daily in the same setting, often while thinking about something else. Gardner, Lally and Wardle (2012) turned the findings into practical suggestions for health workers: choose a specific cue, repeat in the same context and expect the process to take a couple of months or more. Systematic reviews of later studies find averages in the region of two months with a spread from days to most of a year, so the broad message has held up even though the exact figure changes by study.

**Where AI meets it.** The split between habit and goal-directed choice echoes the split in reinforcement learning between model-free and model-based methods. A model-free learner such as [[q-learning]] builds up stored values for actions from repeated reward and then acts on them almost automatically; a model-based planner looks ahead ([[reinforcement]], [[habit-goal-control]]). Dolan and Dayan (2013) set out how the brain seems to use both. The match is loose: human habits form in messy, varied settings, are shaped by mood and social cues, and rarely have a clean reward signal.

?? Why does the 66-day median come with a wide caution?
- Because the study had thousands of people.
- *The group was small, had no control, chose its own behaviours, and the slowest estimate was extrapolated beyond the 12 weeks.
- Because the measure was a blood test.
- Because it was done on animals.
>> The number is a useful anchor, but a loose one.

## 5
**Open problems.**

- **Is there a real clock?** Habit formation may not follow one time-based curve at all. Counting repetitions, spacing, context stability and difficulty each seem to matter, and studies rarely vary them separately.
- **What does "automatic" mean?** Self-report feels cheap. Behavioural and brain measures of habit, such as slips of action when the goal changes, do not always agree with it.

**Landmark works.**

- Lally and colleagues (2010) gave the best-known time estimate.
- Wood, Quinn and Kashy (2002) showed how much daily action is habitual.
- Wood and Neal (2007) set out a context-based account of habit.

**What is unknown.** Whether any single number is meaningful, and how to design a school or workplace so that useful habits take root quickly for the people who find them hardest ([[education-learning]], [[behaviour-change]]).

?? What was the origin of the "21 days" figure?
- A large trial of habit formation in 1990.
- *A 1960 remark by a plastic surgeon, Maxwell Maltz, about how long patients took to get used to a changed face.
- A study of monks.
- An exam board.
>> It came from an observation about adjustment, not from a study of habits.

@@ sleep-debt
say: After 17 to 19 hours awake some tests of reaction and coordination fall to the level seen at about 0.05 percent blood alcohol, and in one small lab study weekend catch-up sleep did not undo the metabolic effects of short weekday sleep.
mixup: Many people think a long lie-in repays the week's lost sleep in full. Lab studies show partial recovery of some measures, not all, and one study found that weekend sleep did not reverse changes in the body's handling of sugar. The "debt" picture is a useful image but too tidy.
real: In 1997 Dawson and Reid, in the journal Nature, compared volunteers' performance on a task after long wakefulness with their performance after drinking alcohol, and found moderate fatigue could be as impairing as a legal limit of alcohol. Williamson and Feyer (2000) tested 39 people over 28 hours awake: after 17 to 19 hours, performance on some tests was as poor as at 0.05% blood alcohol or worse, and after longer it matched the highest dose tested, 0.10%.

## 1
Imagine your energy as a bank account. Each night, sleep pays money in. Each day awake spends it. Stay up late and wake early, and you spend more than you earn. After a few days the account is low, but you may not feel it clearly, because you have got used to running on little.

That picture is called **sleep debt**. It captures something real: lose sleep, and your attention, mood and memory pay for it. People who have slept six hours a night for two weeks do much worse on tests of attention, and yet say they feel only a bit tired.

The picture breaks down in one place. A bank account lets you pay back a debt exactly. Sleep seems to be less generous: a long weekend lie-in helps, but it may not put right everything the week took away.

?? Why can sleep debt be hard to notice in yourself?
- Because it only happens in children.
- *Because people get used to feeling a bit tired and rate themselves as better than their test scores show.
- Because sleep debt does nothing.
- Because it only shows up in dreams.
>> In studies, performance kept falling while self-rated sleepiness levelled off.

## 2
**Sleep debt** is the idea that missing sleep builds up a shortfall that is felt as lower alertness, slower thinking and worse mood, and which the body tries to make up with extra or deeper sleep later.

**Three well-known findings.**

- **Awake for long enough.** After about 17 to 19 hours without sleep, reaction and coordination tests drop to the level seen at around 0.05% blood alcohol. In Scotland, the legal driving limit is 50 mg per 100 ml, which is 0.05%. Longer wakefulness gives worse results.
- **A little short, every night.** Van Dongen and colleagues (2003) found that six hours a night for two weeks slowly produced attention lapses like those of two nights without sleep, while people's own ratings of sleepiness hardly changed.
- **Catching up.** Recovery sleep helps, but a long weekend sleep does not seem to fix every measure. In a small lab study (Depner and colleagues, 2019), volunteers who slept little on weekdays and extra at the weekend still showed worse handling of sugar than people who slept normally.

**What it is not.** It is not a precise bank balance, and it is not medical advice: this page describes research, not what any person should do. People differ a lot in how much sleep they need and in how much a short night hurts them.

**How to think about it.** You need to understand what sleep does in the brain first ([[sleep-brain]]). Sleep debt then touches [[memory-consolidation]] (sleep helps new memories settle) and [[attention-mind]] (lapses). It is also tied to the body clock ([[circadian]]), because shifting your sleep time for the weekend is like a mild jet lag.

?? What did Van Dongen and colleagues (2003) find about people sleeping six hours a night for two weeks?
- Nothing changed.
- Their performance improved.
- *Attention lapses grew over the two weeks while self-rated sleepiness barely changed.
- They needed ten hours of sleep.
>> They were more impaired than they felt.

## 3
**Walking through the catch-up study.** Depner and colleagues (2019) studied 36 healthy young adults in a lab for about two weeks, with food and sleep controlled. There were three arms:

1. **Control**: up to nine hours of sleep a night.
2. **Restriction**: five hours a night, every night, for the whole period.
3. **Weekend recovery**: five hours on weekdays, then freedom to sleep in over the weekend, then five hours again.

The team measured how well the body responded to insulin, and snacking, among other things. In the weekend recovery arm, people did sleep a little more at the weekend, but insulin sensitivity fell by roughly a tenth to a quarter by the second run of short nights, in the whole body, liver and muscle. After-dinner snacking rose with short sleep, eased at the weekend and rose again afterwards. Both short-sleep groups put on weight.

**What it shows and does not.** It suggests a long weekend sleep does not repair every effect of a short week, at least for these measures, over this short time. It does not show what happens over months or years, or in older people, or in people who sleep long at the weekend because they are catching up from illness. It is small, controlled and unusual: nobody lives in a lab.

?? Why is the lab catch-up study limited?
- It had no measurements.
- *It was small, short and done in a lab, so it cannot tell us about years of real life.
- It used animals only.
- It proved weekend sleep is harmful.
>> It showed a pattern under controlled conditions, not a long-term answer.

## 4
**Under the hood (specialist).**

**Two processes.** The standard account is Borbély's two-process model (1982). Process S is sleep pressure, which builds while you are awake and falls during sleep. Process C is the circadian rhythm of alertness. Sleepiness comes from the two together. Sleep debt is a colloquial name for a raised S that has not yet been discharged; the term "debt" is a rough image of that.

**The alcohol comparison.** Dawson and Reid (1997) and Williamson and Feyer (2000) compared psychomotor performance after wakefulness with performance at set blood alcohol levels. The comparison is an equivalence on specific tasks, not a claim that being tired is the same as being drunk in every way, such as judgement and risk-taking. Individual sensitivity varies, and some people are strikingly more resilient.

**Learning and memory.** Jenkins and Dallenbach (1924) found less forgetting of nonsense syllables after a night's sleep than after the same hours awake. Later work links slow-wave and REM sleep to memory consolidation ([[memory-consolidation]], [[sleep-stages]]). Gillen-O'Neel and colleagues (2013) followed adolescents with daily diaries and found that cutting sleep to study was linked with worse understanding in class next day and more trouble with tests. That is correlation, but it points to the same place as the lab work: late-night cramming costs more than it seems.

?? What is Process S in the two-process model?
- The body clock.
- *Sleep pressure, which builds with time awake and falls during sleep.
- Sunlight.
- A hormone released at breakfast.
>> Together with the circadian rhythm, it explains when we feel sleepy.

## 5
**Open problems.**

- **Is "debt" the right idea?** Recovery looks partial and measure-dependent. Some theorists prefer a model where sleep need is regulated, not accumulated like money.
- **Learning.** How much sleep loss reduces school learning, and whether later school start times help, are active research questions ([[education-learning]]).

**Landmark works.**

- Dawson and Reid (1997) compared fatigue with alcohol on a performance task.
- Van Dongen and colleagues (2003) showed cumulative effects of mild sleep restriction and the gap between feeling and performance.
- Depner and colleagues (2019) tested weekend recovery in the lab.

**What is unknown.** Whether the body can ever fully repay chronic sleep loss, how long recovery takes, and how to measure everyday impairment in people who feel fine. Nothing here is advice about how long anyone should sleep; that depends on the person and is a matter for them and, where there are concerns, a doctor.

?? What does the "alcohol comparison" show?
- Being tired is the same as being drunk in every way.
- *After long wakefulness, some reaction and coordination test scores match those seen at a given blood alcohol level.
- Coffee cures drunkenness.
- Alcohol helps sleep.
>> It is an equivalence on particular tasks, not on everything.

@@ exercise-brain
say: In a one-year trial of 120 older adults, brisk walking raised hippocampus size by about 2 percent, but reviews of many trials find only small and uncertain gains in thinking and memory for healthy people.
mixup: Exercise is often sold as a brain booster that makes you smarter. The best trial found a real brain-volume change in older adults, but systematic reviews find small, uncertain effects on thinking and memory in healthy people, and big trials have not always found any.
real: Erickson and colleagues (2011, PNAS) randomly assigned 120 older adults to a year of brisk walking three times a week or to stretching and toning. The walking group's hippocampus grew by about 2%, while the stretching group's shrank slightly, as is usual with ageing. The 2% gain was described as roughly reversing one to two years of age-related loss, and the paper linked the gain to better spatial memory and to fitness. But a Cochrane review (Young and colleagues, 2015) found no clear benefit of aerobic exercise on thinking in healthy older people.

## 1
Think about how you feel after a brisk walk. Your head clears. You are calmer, perhaps more awake. It is natural to wonder: is exercise doing something lasting to your brain, or is it just a good mood and fresh air?

Both are true, in different amounts. A walk really can change how alert you feel for a while. Over months, studies in older adults have found that regular exercise slowed the shrinking of part of the brain, the hippocampus, which matters for memory. But the gains in memory and thinking are smaller than the headlines suggest, and not every trial finds them.

So the honest picture is warm but modest: exercise is good for the body and probably helps the brain a little, but it is not a switch that makes anyone sharp.

?? Which statement fits the evidence best?
- Exercise has no effect on the brain.
- Exercise makes everyone far smarter.
- *Exercise can change brain structure and mood, but gains in thinking and memory are modest and uncertain.
- Only young people benefit.
>> Real signs of brain change exist, but reviews find small effects on tests of thinking.

## 2
**Exercise and the brain** is the question of whether physical activity, especially aerobic exercise, changes how the brain is built and how well it works.

**What has been found.**

- **Brain structure.** In the one-year trial of 120 older adults (Erickson and colleagues, 2011), walking raised the hippocampus by about 2%, where the control group's shrank slightly.
- **Thinking tests.** Reviews of randomised trials give a smaller and less certain picture. Some find modest gains in attention and executive function, such as planning and switching tasks. Others, such as the Cochrane review by Young and colleagues (2015), find no clear benefit in cognitively healthy older adults.

**What it is not.** It is not proof that exercise prevents dementia, and it is not a replacement for medical care. This is a description of research, not advice.

**How to think about it.** The brain can change with experience ([[plasticity]]), including through activity of the body. The best evidence is in older adults ([[ageing-cognition]]). Because the average effect is small, you need to read effect sizes carefully ([[inference-significance]]). For learners the link runs through the hippocampus, which is central to forming new memories ([[learning-brain]]). Regular exercise appears on lists of habits that help study, though the effects on learning are modest ([[study-methods-that-work]]).

?? What does it mean that the average effect of exercise on thinking is small?
- Exercise is harmful.
- *The typical difference between exercisers and non-exercisers on thinking tests is slight, even if it is real.
- Nobody benefits at all.
- The trials were too large.
>> A small average effect can still be real, and it can hide bigger changes in some people.

## 3
**Walking through the 2011 trial, step by step.**

1. **Who.** 120 adults aged 55 to 80, not very active and with no dementia.
2. **Groups.** Chosen by chance: 60 did brisk walking, building up to about 40 minutes, three days a week; the others did stretching and toning, which was meant to be a social, low-intensity comparison.
3. **Measures.** Brain scans at the start, after 6 months and after a year; fitness; spatial memory; and blood levels of a growth protein called BDNF.
4. **Result.** Hippocampal volume rose by about 2% in the walkers and fell slightly in the others. The authors said the 2% gain corresponded to reversing one to two years of age-related loss.
5. **Link to memory.** The paper reported better spatial memory in the exercise arm and linked volume gains to memory and fitness, though the memory result was not the headline.

**What it shows.** In a randomised design, exercise caused a difference in a brain region in older adults.

**What it does not show.** That memory in daily life got better, that it lasts after the walking stops, that the effect applies to younger adults, or that other kinds of exercise do the same. The memory difference between groups was not the headline result, and the control was not a doing-nothing group, which makes the comparison fairer but may understate or overstate effects.

**Reading an effect size.** Suppose a review finds that exercisers beat controls by 0.25 standard deviations on a memory test ($d = 0.25$). The chance that a randomly chosen exerciser beats a randomly chosen control is $\Phi(d/\sqrt{2}) = \Phi(0.18) \approx 0.57$, or 57% instead of 50%. That is real but small: you could not tell the groups apart by looking at one person. At $d = 0.5$ the figure would be about 64%.

?? If $d = 0.25$, roughly what is the chance a random exerciser beats a random control?
- 25%
- *About 57%
- 90%
- 99%
>> $\Phi(0.25/\sqrt{2}) \approx 0.57$, only a little above a coin flip.

## 4
**Under the hood (specialist).**

**Evidence from trials.** Colcombe and Kramer (2003) pooled studies of fitness training in older adults and reported moderate benefits, largest for executive tasks. Later, tighter reviews gave less. The Cochrane review (Young and colleagues, 2015) found no convincing cognitive benefit in healthy older people from aerobic training. Northey and colleagues (2018) reviewed trials in adults over 50 and found some cognitive benefit across several kinds of exercise, with wide variation. The LIFE study (Sink and colleagues, 2015) randomised about 1,600 sedentary adults aged 70 to 89 to a physical activity programme or health education for 24 months and found no difference in global cognition.

**Why do reviews disagree?** Small trials, no blinding (participants know whether they exercise), different tests, different amounts and types of exercise, short follow-up and publication bias in the literature all push the numbers around. People who choose to exercise differ from those who do not, so observational studies overstate effects.

?? Why might observational studies overstate the benefit of exercise for the brain?
- Exercisers are never studied.
- *People who choose to exercise may differ in health, education and wealth, and early illness can reduce activity.
- Exercise has no measurable effect on anything.
- Brain scans cannot be done.
>> Without random assignment, other differences can masquerade as an exercise effect.

## 5
**Open problems.**

- **Dose and type.** How much, how hard and what kind of exercise matter, if any, is not settled. Trials rarely compare these directly.
- **Who benefits.** Effects may differ by age, fitness, genes and sleep. Few studies are large enough to see this.
- **Learning in school.** Whether activity breaks, sport or fitness improve school learning in children is studied but results are mixed ([[education-learning]]).

**Landmark works.**

- Erickson and colleagues (2011) ran the one-year randomised trial of walking.
- Young and colleagues (2015) wrote the Cochrane review of aerobic exercise in healthy older adults.
- Sink and colleagues (2015) reported the LIFE trial.

**What is unknown.** How much of the benefit is for the brain itself and how much comes through general health, and whether any gains are large enough for daily life. This is a summary of research, not advice about anyone's activity or health.

?? What did the large LIFE trial (2015) find about global cognition?
- Exercise doubled memory.
- *No clear difference between a physical activity programme and health education over two years.
- Exercise damaged cognition.
- It was not a trial.
>> A well-powered randomised trial did not show the cognitive gains that smaller studies suggested.

@@ compound-growth
say: With compound interest you earn interest on your earlier interest, so a balance grows as P times (1 plus r) to the power n, and the rule of 72 says money doubles in about 72 divided by the percentage rate, in years.
mixup: People expect steady saving to grow in a straight line, and they underestimate how large compounding gets over long times. The opposite error is also common: "get 1% better each day" borrows the sums of compound interest, but real skill does not compound at a fixed rate, because gains slow down as you improve.
real: Jacob Bernoulli noticed in 1683 that if a 100% yearly rate is added more and more often in a year, the balance does not grow without limit but approaches a fixed number, about 2.718 times the start, now called e. Studies of savers support the mismatch with intuition: Stango and Zinman (2009), using household survey data, found that people tend to treat exponential growth as if it were closer to linear, so they underestimate loan rates and future investment values, and that those who do so more tend to borrow more and save less.

## 1
Imagine a rumour. You tell two friends. Each of them tells two friends. The number of people who know does not go up by two each round; it doubles each time. After ten rounds, more than a thousand people know.

Money can grow the same way. Put £1,000 in an account that pays 5% a year. After one year you have £1,050. The next year, the 5% is paid on £1,050, not on the original £1,000, so you earn £52.50. The interest earns interest. That is **compound interest**.

At first it seems slow. After ten years your £1,000 is about £1,629, not much more than the £1,500 you would get from a flat £50 a year. But keep going: after thirty years it is about £4,322, and after forty it is about £7,040. The curve starts flat and then takes off, which is why starting early matters more than most people think.

?? In compound interest, what earns interest?
- Only the original amount.
- *The original amount plus all the interest added so far.
- Only the latest year's interest.
- Nothing; it is a fixed bonus.
>> Each year's interest is added to the balance, and next year's interest is paid on the bigger total.

## 2
**Compound interest** means interest is calculated on the balance including past interest. With a starting amount $P$, a yearly rate $r$ (as a decimal, so 5% is 0.05) and $n$ years:

$$A = P(1 + r)^n$$

**Simple interest**, by contrast, is paid only on the original amount: $A = P(1 + rn)$.

**The rule of 72.** To estimate how long money takes to double, divide 72 by the rate as a percentage. At 6%, it is about $72 / 6 = 12$ years. At 9% it is about 8 years. It is only a rule of thumb, but it works well for rates of about 4% to 12%.

**What it is not.** It is not a promise of any particular return. Real investment returns go up and down, fees and tax reduce growth, and inflation reduces what money buys.

**How to think about it.** Compounding is repeated multiplication, and repeated multiplication is exactly what exponents and logarithms describe ([[exp-log]]). Rates feed in from [[interest-rates]]. The key shape is slow start, huge finish. And a warning for learners: compounding is a good picture for money but a poor one for skill ([[skill-acquisition]]). Skills improve quickly at first and then more slowly, the reverse of money.

?? Using the rule of 72, about how long does money take to double at 8% a year?
- 4 years
- *About 9 years
- 18 years
- 72 years
>> $72 / 8 = 9$ years.

## 3
**Compound versus simple, by hand.** £1,000 at 5%:

| Years | Simple interest | Compound |
|---|---|---|
| 10 | £1,500 | £1,628.89 |
| 30 | £2,500 | £4,321.94 |
| 40 | £3,000 | £7,039.99 |

The gap is small early and huge late.

**The rule of 72, checked.** The exact doubling time solves $(1+r)^n = 2$, so $n = \ln 2 / \ln(1 + r)$. At 5%: $0.6931 / 0.04879 = 14.21$ years. The rule gives $72 / 5 = 14.4$. Close. At 2% the exact answer is 35.0 and the rule gives 36. At 10% it is 7.27 against 7.2. The rule works because $\ln 2 \approx 0.693$ and 72 divides neatly by 2, 3, 4, 6, 8, 9 and 12.

**Saving a little each year.** Paying £1,200 at the end of every year for 40 years at 5% gives

$$1200 \times \frac{1.05^{40} - 1}{0.05} \approx £144{,}960,$$

although you paid in only $1200 \times 40 = £48{,}000$.

**Starting early.** Anna pays £1,200 a year for just 10 years, then stops and leaves it to grow for another 30. Ben waits and pays £1,200 a year for 30 years. At the end of 40 years Anna has about £65,233 from £12,000 paid in. Ben has about £79,727 from £36,000 paid in. Anna put in a third as much and ended with 82% of Ben's pot.

**The 1% a day myth.** $1.01^{365} \approx 37.8$, which sounds like an argument for tiny daily gains. But no skill grows by 1% of itself every day for a year. Practice curves slow down, and "1% better" has no clear meaning for most skills.

?? Anna pays £1,200 a year for 10 years and Ben for 30 years, both at 5%, and both are measured at year 40. Why does Anna end up with so much?
- Her payments were bigger.
- *Her money had 30 extra years to compound, which outweighs Ben's extra 20 years of payments.
- Interest is only paid on early deposits.
- The rule of 72 gives her a bonus.
>> Early money has the longest time to multiply.

## 4
**Under the hood (specialist).**

**Compounding frequency.** If a nominal rate $r$ is compounded $m$ times a year, the balance after one year is $(1 + r/m)^m$. As $m$ grows this approaches $e^{r}$: continuous compounding, $A = Pe^{rt}$. For 100% a year, $m = 1$ gives 2, $m = 12$ gives about 2.613, $m = 365$ gives about 2.7146, and the limit is $e \approx 2.71828$. Bernoulli found this limit in 1683. Quoted rates need care: the **annual percentage rate (APR)** is a nominal rate, and the **effective annual rate** includes the compounding.

**Present value is compounding run backwards.** Money received in $n$ years is worth $F/(1+r)^n$ today. At 5%, £1,000 in 20 years is worth $1000/2.653 \approx £377$ now. This is the basis of pensions and loan pricing, and of any "net present value" calculation.

**Returns are not constant.** For an investment with yearly returns that vary, the long-run growth rate is the geometric mean, not the arithmetic mean. A +50% year followed by a −50% year averages 0% but leaves you with $1.5 \times 0.5 = 0.75$, a 25% loss. Volatility drags down compounding.

**Learning and forgetting.** Memory loss over time is often modelled as exponential decay, $R = e^{-t/S}$, where $R$ is retention and $S$ is memory strength (Ebbinghaus, 1885). Each review raises $S$, which is the idea behind spacing ([[spacing-testing]], [[forgetting]]). Knowledge can also compound: those who know more learn new material faster, the effect called the Matthew effect in reading ([[matthew-effect]]). Even so, learning curves flatten, so the compound-interest picture applies to forgetting and early advantage far better than to steady skill gain.

**Where AI meets it.** Reinforcement learning multiplies each future reward by a discount factor $\gamma$ for every step ahead, which is repeated multiplication like interest run backwards: with $\gamma = 0.99$, a reward 100 steps away counts for $0.99^{100} \approx 0.37$ of its face value ([[reinforcement]], [[mdp]], [[td-learning]]). The rest of machine learning does not use compound growth directly, though training can show exponential-looking early drops in loss.

?? £1,000 will arrive in 20 years. At 5% a year, roughly what is it worth today?
- £1,000
- £950
- *About £377
- £2,653
>> Divide by $1.05^{20} \approx 2.653$.

## 5
**Open problems.**

- **Skill and compounding.** For learners, the question is when advantages compound (knowledge that makes learning easier) and when they level off ([[skill-acquisition]], [[transfer-of-learning]]).

**Landmark works.**

- Jacob Bernoulli (1683) found the constant $e$ by studying compound interest.
- Wagenaar and Sagaria (1975) showed that people underestimate exponential growth.
- Stango and Zinman (2009) tied the bias to household borrowing.

**What is unknown.** Whether better teaching of exponentials changes real saving, and how to teach compounding without leaving the false impression that everything improves by a fixed percent a day.

?? A +50% year followed by a −50% year leaves you with:
- The same amount.
- 25% more.
- *75% of what you started with.
- 0%.
>> $1.5 \times 0.5 = 0.75$, which is why the arithmetic average misleads.

@@ spotlight-effect
say: People overestimate how much others notice them: in a 2000 study, students made to wear an embarrassing T-shirt guessed that about twice as many people would notice it as actually did.
mixup: It feels as though everyone saw your slip, your spot or your stumbled words. Studies find that other people notice and remember much less than we think, because they are busy being the star of their own day. The reverse is not true either: some things are noticed, and a few observers really do judge.
real: Gilovich, Medvec and Savitsky (2000) asked Cornell students to put on a T-shirt showing a singer they thought was embarrassing, and then walk into a room of peers who were filling in a questionnaire. The wearers guessed that nearly half of the people in the room would notice the shirt. In fact, fewer than a quarter did. The same paper found the pattern with good and bad contributions in group discussions, and later studies found it with failures and mishaps.

## 1
Picture yourself walking into a room with a big spot on your chin. It feels as if there is a spotlight on it, and everyone is staring. You may even rehearse what to say if someone mentions it.

Now flip the picture. When you are the one in the room and a classmate walks in with a spot on their chin, how long do you think about it? Probably for a second, if at all. Then you are back to your own worries: what you will say, whether you left the oven on, what is for lunch.

That gap between how much you think others notice you and how much they really do is the **spotlight effect**. We are always at the centre of our own experience, so it feels as if we are at the centre of everyone else's too. Mostly we are not.

?? Why do we overestimate how much others notice us?
- Others are always watching.
- *We experience our own actions from the inside and forget that others are focused on themselves.
- People hate us.
- Rooms are too small.
>> Our own appearance and slips are vivid to us, but each observer is mostly thinking about their own concerns.

## 2
The **spotlight effect** is the tendency to overestimate how much other people notice and remember our appearance, actions and mistakes (Gilovich, Medvec and Savitsky, 2000).

**The classic finding.** Students wore a T-shirt they considered embarrassing, a Barry Manilow shirt, and were asked how many of the others in a room would notice. They guessed that about half would. In fact, fewer than a quarter did, about half as many as predicted.

- **Illusion of transparency.** We also think our inner states, such as nerves or disgust, leak out more than they do (Gilovich, Savitsky and Medvec, 1998).
- **Failures and mishaps.** Savitsky, Epley and Gilovich (2001) found that people overestimate how harshly others judge their blunders and how well others remember them.

**What it is not.** It is not that nobody notices anything, and not a rule that you can behave as you please. Others do notice big, unusual or relevant things, and a few people judge. It is a bias about size: we guess too high.

**Why it happens.** The explanation researchers give is anchoring and adjustment (Epley and colleagues, 2004): we start from our own view of the situation, where our flaw is huge, and then we adjust for the other person's view, but not enough. It is a mental shortcut ([[heuristics-biases]], [[anchoring-framing]]).

**How to think about it.** Understanding other people's minds is hard, and the spotlight effect is a standard error in [[social-cognition]]. It also rests on how limited everyone's [[attention-mind|attention]] is: each person is processing their own day. For learners, it matters because fear of looking foolish keeps many students from asking questions.

?? In the T-shirt study, roughly how did actual noticing compare with the wearers' guess?
- Equal.
- Actual was three times higher.
- *Actual was about half of the guess.
- Nobody noticed anything.
>> Wearers guessed nearly half would notice; fewer than a quarter did.

## 3
**Walking through the experiment.**

1. **Setting up.** Each student put on the shirt, then walked into a room where a small group of peers was filling in a questionnaire.
2. **The brief entry.** The wearer stayed a short time and then left.
3. **Two sets of numbers.** The wearer was asked how many people had noticed the shirt. Separately, the observers were asked afterwards whether they had noticed it.
4. **Result.** The wearers' guess averaged close to half, and the real share of observers who noticed was about 23%.

For a room of ten people, the wearer's guess is five and the true number is about two. The guess is about twice the truth.

**What it does not show.** Whether the effect is the same for a real, serious mistake in front of colleagues; whether it is as strong in cultures where appearance matters differently; or how much observers form lasting opinions. The sample was a university group and the study was small. The same paper used other tasks and found the same direction.

**Spotting it in daily life.** When you say "everyone saw that", ask how you would have reacted to the same slip by someone else. Ask a friend afterwards what they remember. Often the answer is "nothing", or only a detail you had not thought of.

?? In a room of ten, the T-shirt wearer guessed five would notice. About how many did?
- 10
- 7
- *About 2
- 0
>> The real rate was about 23%, so around two in ten.

## 4
**Under the hood (specialist).**

**Mechanism: anchoring and adjustment.** Epley, Keysar, Van Boven and Gilovich (2004) argued that taking another person's view starts from one's own and corrects too little. The idea is supported by evidence that making people think about the other's view first, or giving them time and incentive, reduces the gap. A competing account is that salience is the cause: our own features stand out because we have access to them, and we cannot imagine them not standing out.

**Illusion of transparency.** In Gilovich, Savitsky and Medvec (1998), people tasting a bad drink while trying to hide their reaction thought their disgust showed more than observers could see. Savitsky and Gilovich (2003) found that telling public speakers about the illusion improved ratings of their talks and their own comfort, an early suggestion that knowing the bias can help.

**Boundaries.** People do sometimes underestimate: very public or socially important failures and prejudice can be noticed. Cultural and developmental differences have been studied less than the effect in American students. The original paper itself ran several studies and found the same direction each time, but most of the evidence comes from university students and a handful of small samples, so the specific numbers should be held loosely ([[replication-crisis]]).

**Pluralistic ignorance.** A close relative that matters for classrooms: in lectures, students who did not understand often stayed silent, assuming that the others understood, and each privately believed they alone were confused while behaving the same as others. Miller and McFarland (1987) described this pattern, in which everybody follows a norm that nobody privately holds. Compare also [[bystander-effect]].

?? What does the "anchoring and adjustment" explanation say?
- We have no idea what others think.
- *We start from our own view and do not correct enough for other people's.
- Others always notice more than we think.
- It only happens in groups.
>> The own-view anchor stays too strong after adjustment.

## 5
**Open problems.**

- **Size and generality.** How large is the spotlight effect outside student samples, across cultures and for serious mistakes?
- **Learning.** Fear of looking foolish reduces help-seeking and class questions. Whether knowing about the spotlight effect makes students ask more has little direct evidence ([[education-learning]], [[metacognition]]).

**Landmark works.**

- Gilovich, Medvec and Savitsky (2000) reported the T-shirt and discussion studies.
- Gilovich, Savitsky and Medvec (1998) described the illusion of transparency.
- Epley, Keysar, Van Boven and Gilovich (2004) offered the anchoring account.

**What is unknown.** Whether the bias is mainly about attention, memory or fear, and how to teach people to recalibrate in the moments when it hurts most. A hedge belongs here: it does not follow that nobody judges, only that fewer people do, and less, than we fear.

?? Why might students stay silent when they do not understand a lesson?
- They always understand.
- *Each assumes the others understand, and each fears looking foolish, so nobody speaks.
- The teacher forbids questions.
- Silence helps memory.
>> This is pluralistic ignorance, helped along by the spotlight effect.

@@ hedonic-adaptation
say: After good or bad events, people tend to drift back towards their usual level of happiness, but this is partial and uneven: people adapt quickly to some changes and much less to others, such as long-term unemployment or illness.
mixup: The "hedonic treadmill" says we always return to the same happiness level, so nothing lasting changes. Large panel studies find that adaptation is real but incomplete and uneven, and that some events, such as long unemployment, leave lasting effects.
real: Brickman, Coates and Janoff-Bulman (1978) interviewed 22 people who had won large lottery prizes, 22 people matched as controls, and 29 people left paralysed by accidents. The winners were not significantly happier than the controls and took less pleasure in everyday things, while the accident victims were less happy than the controls but not as low as people expected, and they rated their pasts as happier.

## 1
Think of the first week with a new phone. It is thrilling: the bright screen, the speed, the camera. Six months later, you barely notice it. It is just your phone, and you are annoyed when the battery runs low.

The same goes for a bad change. After a move to a smaller flat, or a new commute, the first weeks feel grim. Then, for the most part, it becomes the normal background of life, and your mood returns to something near where it was.

This drifting back is called **hedonic adaptation**. We are built to notice change and ignore sameness. It helps us cope with bad news. It also means new things stop feeling new, and the thrill of a gain does not last as long as we expect.

But it is not complete. Some things people seem to get used to much less: a long period without work, or a serious illness or disability. Adapting is common. Adapting fully, to everything, is a myth.

?? What does hedonic adaptation mean?
- People are always happy.
- *Feelings about a change fade over time as it becomes the normal background, though not always completely.
- Money buys no happiness.
- Bad events never matter.
>> We notice change more than constants, so reactions fade, but unevenly.

## 2
**Hedonic adaptation** is the tendency for the emotional impact of events and changes to fade as we get used to them, so that happiness drifts back towards its earlier level.

**Origins.** Brickman and Campbell (1971) described a "hedonic treadmill": we strive and gain, but get used to what we gain and have to run to stay in place. The best-known test was the lottery winners and accident victims study (Brickman, Coates and Janoff-Bulman, 1978).

**The newer picture.** Large studies that follow the same people for years, such as German household panels, show:

- **Quick adaptation** to many changes, for example the boost of marriage fades on average within a couple of years (Lucas and colleagues, 2003).
- **Slow or partial adaptation** to others, such as long-term unemployment, which kept life satisfaction lower for years (Lucas and colleagues, 2004), and many serious disabilities.
- **Money.** In randomised Swedish lotteries, large winners reported lasting gains in life satisfaction (Lindqvist, Östling and Cesarini, 2020), so the 1978 result is not a rule.
- **Big differences between people.** Averages hide some who recover quickly and others who do not.

Diener, Lucas and Scollon (2006) summarised this as the need to move beyond a fixed "set point". Our baseline is partly stable but can shift.

**How to think about it.** Adaptation is a slow, wide version of [[habituation]], where we stop reacting to what stays the same. To understand a "return to baseline", you need to know how [[wellbeing]] is measured. Because people judge outcomes against a reference point that moves, it connects with [[prospect-theory]]. For learners, the first rush of a new tool or app fades, and a feeling of progress can too.

?? Which event did long-term panel studies find people did NOT fully adapt to?
- Marriage.
- A change in weather.
- *Long-term unemployment.
- A new phone.
>> Life satisfaction stayed lower for years after job loss in German panel data.

## 3
**Walking through the lottery study.**

1. **Groups.** 22 big lottery winners (prizes from about $50,000 to $1,000,000 in the 1970s), 22 neighbours as controls, 29 people who had become paralysed in accidents.
2. **Measures.** Interviews: how happy are you now, how happy were you before, how happy will you be in two years, and how much pleasure do you take in small things such as chatting with a friend or reading a magazine.
3. **Result.** The winners did not rate themselves as significantly happier than controls, and rated everyday pleasures lower. The accident group rated themselves lower than controls, but their ratings were still above the middle of the scale.
4. **What it suggests.** Big good events add less and big bad events subtract less than people expect, and a new high standard can make ordinary things feel flat.

**A toy adaptation model.** Suppose an event lifts your happiness by 2 points on a 10-point scale, and 80% of that lift fades with a time constant of one year. The lift at time $t$ is

$$\Delta(t) = 2\bigl[0.2 + 0.8\,e^{-t}\bigr]$$

| Years after | Lift (points) |
|---|---|
| 0 | 2.00 |
| 0.5 | 1.37 |
| 1 | 0.99 |
| 2 | 0.62 |
| 5 | 0.41 |

The numbers are invented to show the shape. The lift drops quickly, then levels at 0.4 and never reaches zero. Changing 0.8 to 1.0 gives the pure treadmill, and changing it to 0.3 gives mostly lasting change. Real data would tell you which fits which event.

?? In the toy model, what does the 0.2 inside the bracket represent?
- The share of the lift that fades.
- *The share of the lift that does not fade.
- The rate of fading.
- The time in years.
>> The lift settles at $2 \times 0.2 = 0.4$ points.

## 4
**Under the hood (specialist).**

**Measurement.** Wellbeing is usually measured by self-report, such as life satisfaction on a 0 to 10 scale, plus items on positive and negative feelings. Adaptation may be hidden or exaggerated if people re-use the scale differently over time (response shift): someone who has been through a serious illness may rate "a good day" differently.

**Where AI meets it.** In reinforcement learning, the prediction error $\delta = r + \gamma V(s') - V(s)$ is large when a reward is a surprise and shrinks as the value estimate catches up: with a learning rate of 0.3 and a reward of 10, the error goes 10, 7.0, 4.9, 3.4, 2.4 and so on towards zero ([[td-learning]], [[reinforcement]]). Dopamine neurons in monkeys fire for unexpected rewards and fall silent once the reward is fully predicted (Schultz, Dayan and Montague, 1997; [[dopamine-reward]]). This resembles adaptation, but it is loose: that signal is a learning mechanism and is not a measure of happiness or liking, and people's long-run adaptation depends on reappraisal, comparison and circumstances that this simple model does not capture.

?? Why can adaptation be hard to measure with rating scales?
- People never answer.
- *People may re-use the scale differently over time, so the same number can mean different feelings.
- Scales have no numbers.
- Scales measure only money.
>> This response shift can make adaptation look larger or smaller than it is.

## 5
**Open problems.**

- **Is there a set point?** Debate continues over how much of happiness is a stable personal baseline and how much it can shift. The strongest evidence now favours a partly stable but movable baseline.
- **Learning and motivation.** Do the satisfaction and novelty of learning something fade as skill grows, and does that explain falling motivation? Plausible, but there is little direct evidence ([[education-learning]], [[self-determination-theory]]).

**Landmark works.**

- Brickman, Coates and Janoff-Bulman (1978) did the lottery and accident study.
- Diener, Lucas and Scollon (2006) revised the set point theory.
- Lindqvist, Östling and Cesarini (2020) studied the long-run effects of Swedish lottery wealth.

**What is unknown.** How much of adaptation is changing feelings and how much is changing the scale people use to describe them, and how to tell apart "I got used to it" from "I stopped caring about the change".

?? What did the Swedish lottery study (Lindqvist and colleagues, 2020) suggest?
- Winners were always unhappy.
- *Large winners reported lasting gains in life satisfaction, which weakens the strict treadmill view.
- Nobody won.
- Money affects only the young.
>> Lottery prizes are random, so the study gives good evidence of a lasting effect.

@@ regret
say: Regret is the sting of thinking things could have gone better; in studies people regret actions more in the short run but inactions more over a lifetime, and large surveys sort regrets into a few kinds.
mixup: "You regret what you did not do more than what you did" is often stated as a rule. The finding is real in some studies but not universal: it depends on time, on the kind of regret and on how it is measured. In the short run, actions that go wrong usually sting more.
real: Gilovich and Medvec (1995) asked people about their biggest regrets and found that, over the whole of life, they named inactions more often, while for regrets from the past week actions and inactions were named about equally, with actions tending to sting more. A later museum replication with about 2,600 visitors found the shift over time again but a much weaker lifetime lean towards inaction. Roese and Summerville (2005) reviewed studies and found that people most often regret education, career and romance. Daniel Pink ran an online World Regret Survey that gathered regrets from many thousands of people in over 100 countries, and sorted the replies into four groups: foundation (lack of careful early choices), boldness (chances not taken), moral (doing wrong) and connection (broken relationships).

## 1
You are at a crossroads. Two paths. You pick the left. Later, you hear the right one led to a beautiful beach. A sinking feeling arrives: if only I had gone right. That feeling is **regret**.

Regret needs a picture in your head of how things could have gone differently. Without that comparison, there is only disappointment. With it, you can blame yourself.

Regret feels bad, and yet it does a job. It points to what you care about, and it makes you think harder next time. Students who regret not revising may plan better for the next exam. Regret that goes on for years with no lesson, though, is just pain.

?? What does regret need in order to arise?
- Just a bad outcome.
- *A comparison with how things might have gone differently.
- A group of people.
- A doctor.
>> Regret depends on imagining a better alternative that was within your reach.

## 2
**Regret** is a negative feeling that comes from the thought that a different choice, or a different action by you, could have given a better result. It is a **counterfactual** emotion: it rests on "what if" thinking ([[counterfactuals]]).

**Three well-known findings.**

- **Action and inaction.** Gilovich and Medvec (1994, 1995) found that in the short run people feel worse about actions that went wrong, but over the long run they report more regrets of inaction, such as not studying, not travelling or not saying something. One explanation is that people find ways to soften the sting of actions, while "what might have been" stays open. The pattern is contested: a large later replication confirmed the change over time but found the long-run lean towards inaction much weaker.
- **Near misses.** Kahneman and Tversky (1982) described two travellers who both arrived late and missed their flights, one because his flight left on time and one because his was delayed and left just five minutes before he arrived. Almost everyone said the second would be more upset, because it was easier to imagine catching it.
- **Olympic medals.** Medvec, Madey and Gilovich (1995) rated the faces of athletes at the 1992 Olympics and found that bronze medallists looked happier than silver medallists. The silver medallist compares upward with gold, and the bronze medallist compares downward with no medal.

**What it is not.** It is not the same as guilt or disappointment, and this page does not advise anyone about a decision.

**How to think about it.** Regret is the emotion that connects thinking and choosing. Managing it draws on [[emotion-regulation]], and expecting regret shapes risky choices ([[risk-time-choice]]). Education is among the most-reported regrets, so regret and learning are linked: regrets of not studying, quitting or asking can shape later choices. The word is also used in machine learning ([[bandits]]), where regret is a number, not a feeling.

?? Which result did Gilovich and Medvec report?
- People regret nothing.
- People regret inactions more in the short run and actions more over a lifetime.
- *People feel actions more in the short run and inactions more over a lifetime.
- Regret is the same at all times.
>> The time frame flips the pattern.

## 3
**Counterfactual thinking, step by step.** Kahneman and Tversky's travellers, Mr Crane and Mr Tees, both reach the airport 30 minutes late for flights that left at the same time. Crane's flight left on time. Tees's flight was delayed and left 5 minutes ago. Both missed it, but nearly everyone said Tees was more upset. The outcome is the same; the thing that differs is how easy it is to imagine the alternative.

**A decision table for regret.** Suppose you can carry an umbrella or leave it. Payoffs (higher is better):

| | Rain | Dry |
|---|---|---|
| Carry | 8 | 5 |
| Leave | 0 | 10 |

The **regret** of a choice in a situation is the best payoff available in that situation minus yours:

| | Rain | Dry | Worst regret |
|---|---|---|---|
| Carry | 0 | 5 | 5 |
| Leave | 8 | 0 | 8 |

A person who wants to avoid the worst regret (Savage's minimax regret rule) carries the umbrella: worst case 5, against 8. A person who maximises expected payoff with a 30% chance of rain gets $0.3 \times 8 + 0.7 \times 5 = 5.9$ for carrying and $0.7 \times 10 = 7.0$ for leaving, so would leave it. The rules disagree, and that is the point: avoiding regret and maximising average gain are different aims.

?? In the umbrella table, which choice has the smaller worst-case regret?
- Leave.
- *Carry.
- They are equal.
- Neither.
>> Carrying has a worst regret of 5; leaving has 8.

## 4
**Under the hood (specialist).**

**Theory.** Norm theory (Kahneman and Miller, 1986) holds that events feel worse when an alternative is easy to simulate, and that actions are easier to undo in imagination because they depart from a default. Regret theory in economics (Loomes and Sugden, 1982) put anticipated regret into models of choice: people compare what they get with what they might have got. The functional theory (Epstude and Roese, 2008) says counterfactuals help us learn by showing what to do differently.

**Action and inaction.** Gilovich and Medvec (1995) explained the time pattern by the way we deal with each. After actions, we can repair, excuse or learn, so the sting fades. Inactions leave an open question of what might have happened, and the missed chance grows in the imagination. The finding is not universal, and a museum-visitor replication with about 2,600 people found a much weaker lifetime lean towards inaction than the original. Feldman and Albarracín (2017) showed that it depends on social norms about whether acting is expected.

**Where AI meets it.** In bandit problems and online learning, **regret** is the total reward lost compared with the best fixed option in hindsight: $R_T = T\mu^{*} - \sum_t r_t$ ([[bandits]]). A two-arm example: arm A pays 0.6 on average, arm B 0.4. A learner that alternates for 100 rounds earns 50 at 0.6 and 50 at 0.4, 50 in all, against 60 for always choosing A, so its regret is 10. Good algorithms, such as upper-confidence-bound methods, keep regret growing only slowly (logarithmically) with time. In game-playing, **counterfactual regret minimisation** (Zinkevich and colleagues, 2007) lets a program improve by tracking how much better each action would have done, and was behind poker programs such as Libratus and Pluribus, built by Brown and Sandholm. The names overlap loosely with the human feeling: both involve comparing what happened with what could have happened, but the algorithm's regret is a calculation with no feeling, and no sense of "I should have known".

?? In a bandit problem, what does "regret" mean?
- A feeling of sadness.
- *The reward lost compared with always choosing the best option.
- The number of rounds played.
- The size of the dataset.
>> It is a number summing the shortfall against the best option in hindsight.

## 5
**Open problems.**

- **Regret and learning.** People often regret education and study choices; whether anticipating regret helps students persist, or just causes distress, is not well tested ([[education-learning]], [[metacognition]]).

**Landmark works.**

- Gilovich and Medvec (1995) wrote "The experience of regret: what, when and why" in Psychological Review.
- Zinkevich and colleagues (2007) introduced counterfactual regret minimisation.

**What is unknown.** How regrets change as lives unfold, and how much comes from the choices and how much from the stories we later tell about them. Pink's survey is a self-selected online sample, so it shows kinds of regret, not their frequency. Nothing here is a guide to what to do about a particular regret.

?? Why is Pink's World Regret Survey a poor guide to how common each regret is?
- It had no replies.
- *Respondents chose to take part, so it shows kinds of regret people report, not their frequency in everyone.
- It was done with animals.
- It only asked about money.
>> A self-selected online sample cannot give reliable rates.

@@ harvard-adult-study
say: Started in 1938 with 268 Harvard students and later joined by 456 men from inner-city Boston, this long study found that satisfaction in close relationships at 50 predicted health at 80 better than cholesterol did.
mixup: Headlines say that the study proved that relationships make you healthy and happy. It is an observational study of a small, mostly white and male sample, so it shows strong links, not proof of cause. Still, many other studies point the same way, so the finding is not just a fluke.
real: The Grant Study began in 1938 with 268 Harvard sophomores, and the Glueck Study began in the early 1940s with Boston boys, chosen from poor neighbourhoods, many in troubled families. The two were later combined, giving 724 men, and followed with interviews, medical checks and questionnaires through adult life, later joined by their wives and children. By 2015 the study's director, Robert Waldinger, reported that about 60 of the original men were still alive.

## 1
Imagine choosing a group of teenagers in 1938 and promising to check on them every few years for the rest of their lives. You ask about work, marriage, drinking, worries and health. You examine them. Years later, you do the same, and again, until they are old.

That is the **Harvard Study of Adult Development**, one of the longest studies of adult life ever carried out. It began with 268 Harvard students and was joined by 456 boys from poor parts of Boston. Over the decades the researchers watched who stayed healthy and who did not, who was happy and who was not.

What did they find? The thing that best predicted a healthy, happy old age was not wealth, fame or even cholesterol. It was close, warm relationships, with family, friends and community.

?? What did the Harvard study follow?
- Rats in a maze.
- *The same group of men through their lives, with repeated interviews and checks.
- A single exam.
- Students for one term.
>> It is a long-running study that checked on the same people repeatedly.

## 2
The **Harvard Study of Adult Development** is made of two long projects that ran separately and were later joined:

- The **Grant Study**, begun in 1938 by Harvard researchers, with 268 male undergraduates, chosen as healthy and doing well.
- The **Glueck Study**, begun in the early 1940s by Sheldon and Eleanor Glueck to study delinquency, which Harvard later followed up. Its 456 men grew up in the poorer parts of inner-city Boston.

Together they had 724 men. Directors included Arlie Bock, George Vaillant (who led it from the 1970s to 2004) and Robert Waldinger. Later the researchers added wives and over a thousand of the men's children.

**Main finding.** Vaillant and Waldinger reported that how satisfied men were in their close relationships at about age 50 predicted their health at 80 better than their cholesterol did. People who were more connected also seemed to stay mentally sharper for longer, a result the directors described but which is still early.

**How to think about it.** This is the standard case of a **cohort study**: watching the same people over a long time and seeing what goes with what ([[observation-case-studies]]). The strengths are the length, the repeated measures and the details of lives. The weaknesses are who was studied ([[bias-in-samples]]) and the question of cause ([[correlation-cause]]). The main theme is [[close-relationships]] and how they relate to [[wellbeing]].

?? What kind of study is the Harvard study?
- A randomised experiment.
- *A long-running observational study following the same people.
- A survey taken in one afternoon.
- A study of animals.
>> Nobody was assigned conditions; researchers watched what happened.

## 3
**Counting the study.** The two samples add up as $268 + 456 = 724$ men. Waldinger said that by 2015 about 60 of them were still living, mostly in their nineties. That shows how patient this kind of research has to be: many of the first researchers died before the participants did.

**Reading "predicted better than cholesterol".** Suppose a (hypothetical, for illustration) group of 100 men had warm relationships at 50, and 100 did not. At 80, 70 of the first group were in good health, against 40 of the second.

| | Good health at 80 | Not |
|---|---|---|
| Warm relationships at 50 | 70 | 30 |
| Not warm | 40 | 60 |

- **Risk difference**: $70\% - 40\% = 30$ percentage points.
- **Relative ratio**: $70 / 40 = 1.75$, so those with warm relationships were 1.75 times as likely to be in good health.

Now ask what else could produce this table. Healthy men at 50 may find it easier to keep friendships (reverse cause). Men with money, education and low stress may have both better relationships and better health (a third factor). Men who stayed in the study to 80 may be unusual (the ones who died or dropped out are missing). The table says "go together"; it does not say why.

**What it does not show.** Whether relationships cause health, in whom, and how. For that you need other designs.

?? In the toy table, what is the risk difference?
- 70 percentage points.
- *30 percentage points.
- 1.75 percentage points.
- 40 percentage points.
>> $70\% - 40\% = 30$ points.

## 4
**Under the hood (specialist).**

**Design.** A prospective cohort study: participants are measured at baseline and then repeatedly, so exposures are recorded before outcomes. The Grant sample was selected from several Harvard classes and screened for good health and adjustment; the Glueck sample was a comparison group of non-delinquent boys from one city, though only the 456 who stayed in the follow-up were combined. Methods changed over the decades: early waves included physical measurements and a belief in body types, which later researchers dropped, and later waves added brain scans, blood tests and questionnaires. Because the aims and methods shifted, the data are rich but not tidy.

**Selection and generalisation.** The samples were white, male and from two particular places and times. Waldinger's team added around 1,300 children and the men's wives, which widens the sample, but the original claims come from the men. Survivors and people who stay in an 80-year study are a selected group, which can bias results ([[bias-in-samples]]).

**The cholesterol claim.** It comes from the directors' talks and books, so treat it as a summary, not a tested effect size from one table.

**Confounding and reverse cause.** Health, income, personality (for example, being low in neuroticism) and early family life all relate to relationships and to health. Vaillant argued that a warm childhood and mature ways of coping matter. Sampson and Laub (1993) reanalysed the Glueck data and found that stable work and marriage were linked to men stopping crime, which fits the idea that relationships and ties change lives, though again it is observational.

**Convergent evidence.** Holt-Lunstad, Smith and Layton (2010) pooled 148 studies with about 308,000 people and found stronger social relationships went with about a 50% higher chance of survival over the follow-up. That is also observational, but with many different samples, it reduces the worry that Harvard's finding is a quirk. Studies of loneliness, and of social support after heart attacks, point the same way.

?? Why does a long cohort study still struggle to show that relationships cause health?
- Because the participants were too young.
- *Because people were not randomly assigned relationships, so other differences such as wealth, personality and early health could explain the link.
- Because it measured nothing.
- Because it was too short.
>> Prospective data fix the order in time, but not the confounding.

## 5
**Open problems.**

- **Cause.** Do relationships protect health, or do healthy, resilient people form better ties, or both? Randomised tests of loneliness interventions have given mixed results.
- **Learning.** This is not a study of how people learn. Its link to learning is indirect: social ties, belonging and later-life mental activity ([[education-learning]]).

**Landmark works.**

- Vaillant (2002), *Aging Well*, set out predictors of healthy ageing.
- Waldinger and Schulz (2023), *The Good Life*, gave the directors' account for general readers.
- Holt-Lunstad, Smith and Layton (2010) pooled many studies on social ties and survival.

**What is unknown.** Whether relationship quality can be raised on purpose and whether that changes health. The study gives a strong lead, not a recipe, and nothing here is medical advice.

?? Which description of the Harvard study's relationship finding is most accurate?
- It proved relationships cause health.
- *It found a strong link between relationship satisfaction at 50 and health at 80, which fits many other studies but cannot by itself prove cause.
- It found relationships do not matter.
- It was a randomised trial.
>> Observational data show the link; other designs and other studies are needed for cause.
