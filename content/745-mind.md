@@ forgetting-interference
say: We forget because traces fade, because similar memories get in each other's way, and because we cannot find the right cue, and some forgetting helps us.
mixup: Forgetting is not simply a memory wearing away with time. Time passing is not the cause by itself: what happens during the time (new learning, missing cues) does most of the work.
real: In 1885 Hermann Ebbinghaus published results from years of testing himself on lists of meaningless three-letter syllables. He measured how much effort it saved to relearn a list after a delay. Savings fell quickly at first and then slowly, a curve that has been reproduced many times, including by Murre and Dros in 2015, who repeated his procedure on one volunteer and found a very similar shape.

## 1
Think of your memory as a huge house full of rooms, with a few lamps. Some rooms were visited yesterday and are tidy. Others have not been opened for years.

Things go missing from this house in three ways. A room may crumble if nobody ever visits it. Two rooms may look so alike that you walk into the wrong one. Or the thing is still there, but you have lost the key that opens its door.

Psychologists call these decay, **interference** and cue failure. All three together are **forgetting**. It sounds like pure loss, but it is also tidying: a house that kept everything, with every lamp on, would be impossible to find your way around.

?? You can picture a friend's face but cannot recall their name until someone says "it begins with M". Which kind of forgetting fits best?
- The memory has crumbled away completely.
- *The memory is still there but you lacked the cue to reach it.
- The new name has pushed out the old one.
- You never saw the face.
>> A small hint brings it back, so the memory was stored and only the retrieval failed.

## 2
**Forgetting** is the loss of the ability to bring a memory to mind. There are three main accounts, and each is probably true some of the time.

- **Decay**: the trace of a memory fades if it is not used. Hard to prove, because you cannot easily stop people thinking or learning for a while.
- **Interference**: other material gets in the way. **Retroactive** interference is when new learning harms old ("I changed my password and now I cannot remember the old one"). **Proactive** interference is when old learning harms new ("I keep typing my old password").
- **Cue failure**: the memory is stored but you cannot reach it, because the cues that would find it are missing ([[retrieval-cues]]).

**Why it matters.** Revision, exam timetables, eyewitness evidence and the design of learning apps all depend on how we forget. Apps that schedule reviews use the shape of the forgetting curve ([[spacing-testing]]).

**How to think about it.** Memory has stages: taking in, storing and retrieving ([[memory-stages]]). Forgetting can happen at any stage, and the best question to ask is "where did it go wrong?" Most everyday forgetting in [[long-term-memory]] looks like retrieval failure plus interference, not like the trace disappearing. And forgetting is partly useful: dropping the old route to a car park lets you find the new one. See also [[forgetting]].

?? Which is an example of proactive interference?
- Learning a new phone number makes you forget the old one.
- *You keep giving your old address after moving house.
- You forget a dream on waking.
- You cannot recall a word until someone gives you the first letter.
>> Old learning is getting in the way of the new, which is the definition of proactive interference.

## 3
**Measuring forgetting by savings.** Ebbinghaus did not just ask whether he could recall a list. He measured how many repetitions he needed to learn it, and again after a delay.

Suppose a list took 20 repetitions to learn perfectly. After one day it takes 12 to relearn.

$$\text{savings} = \frac{20 - 12}{20} = 40\%$$

Even when he could recall nothing, relearning was faster than starting fresh, so some trace remained. This is why "forgotten" and "gone" are different.

**A curve you can compute.** A simple model says the chance of recall falls as $R = e^{-t/S}$, where $t$ is time and $S$ is the memory's strength (in days). With $S = 2$ days:

| Time $t$ | Recall $R$ |
|---|---|
| 1 day | $e^{-0.5} \approx 0.61$ |
| 2 days | $e^{-1} \approx 0.37$ |
| 4 days | $e^{-2} \approx 0.14$ |

Each review is thought to raise $S$, so the next fall is slower. Real data often fit a power law better than an exponential, but the lesson is the same: forgetting is fast early and slow later.

**A classic experiment on interference.** Jenkins and Dallenbach (1924) had two students learn lists of nonsense syllables, then either sleep or stay awake for 1 to 8 hours before recall. Recall was better after sleep. The simplest reading is that waking hours bring more interfering experience, though sleep also helps memories settle ([[memory-consolidation]]).

?? In the model $R = e^{-t/S}$ with $S = 2$ days, what is the recall after 2 days?
- 0.61
- *About 0.37
- 0.14
- 0
>> $e^{-2/2} = e^{-1} \approx 0.37$.

## 4
**Under the hood (specialist).** Three families of finding anchor the field.

**Cue dependence.** Tulving and Pearlstone (1966) had people learn word lists grouped by category. On free recall they remembered fewer words than when given the category names as cues, so many "forgotten" items were available but not accessible. Godden and Baddeley (1975) found that divers recalled word lists better in the place where they learned them (land or underwater) than in the other. Later work shows the context effect is real but modest, and it can be weak when the cue is not noticed.

**Interference as competition.** Cue-overload theory says a cue works less well the more items it points to. In the fan effect, learning more facts about one person slows retrieval of each fact. Anderson, Bjork and Bjork (1994) showed that retrieving some items from a category makes related unretrieved items harder later: **retrieval-induced forgetting**. The proposed mechanism is that the mind suppresses competitors, though some researchers explain it by interference alone.

**The shape of the curve.** Wixted and colleagues argued for power-law forgetting. Anderson and Schooler (1991) proposed that this fits the world: the chance that a piece of information is needed again falls with time in a similar way, so a memory system that tracks that need would forget on the same schedule. This is a rational account of why forgetting is not a flaw.

**Limits.** True decay is hard to isolate from interference. Time-based forgetting in short-term tasks is still argued over, and many findings in this area use word lists, which differ from real-life memories.

**Where AI meets it.** Neural networks have their own sort of interference: when a network is trained on a new task, the changes to weights can erase what it knew about an old one, which is called catastrophic forgetting (McCloskey and Cohen, 1989). The cause is not decay but overwriting, closer to retroactive interference. Remedies such as replaying old examples or protecting important weights echo ideas from memory research ([[regularisation]], [[learning-rate]]). Spaced-review software borrows the forgetting curve directly. The analogy is loose: a network has no cues or contexts in the human sense, and deliberately removing data from a model ([[unlearning]]) is a separate problem from human forgetting.

?? What did Tulving and Pearlstone (1966) show?
- Recall always fades with time.
- *Words not recalled freely could often be recalled when given category cues, so they were stored but inaccessible.
- Sleep improves recall.
- Divers forget on land.
>> Cues rescued items that free recall missed, which points to retrieval failure rather than lost traces.

## 5
**The frontier (researcher).** Several questions remain open.

**Is forgetting a failure or a feature?** Richards and Frankland (2017) argued that the brain's aim is to make good decisions, not to keep every record, so forgetting helps by clearing detail that would get in the way of generalising. Evidence includes work showing that forgetting is regulated by biological processes rather than being only passive loss. This is an influential view, not a settled one.

**Are lost memories really lost?** Studies in animals suggest that some memories blocked by drugs or injury can come back when the right cue is given, which supports the idea that many failures are failures of access. Whether any memories are permanently erased in healthy people is not resolved.

**Do old findings hold?** Ebbinghaus's curve has been confirmed, but the claim that a particular study technique such as spacing works for all material depends on the retention interval and content, and some effects (for example, context-dependent memory outside the lab) are smaller than first reported.

**AI and forgetting.** Continual-learning research tries to let models learn new things without overwriting old ones; none of the current methods fully matches what people do, who also forget but usually lose detail before gist. Another open question is whether giving models something like selective forgetting would help them generalise, as Richards and Frankland suggest brains do.

Open: what the right balance is between keeping and dropping information, and how to build it into both learners and learning software.

?? What did Richards and Frankland (2017) propose about forgetting?
- It is always a sign of damage.
- *It may be useful, helping the brain generalise and decide by clearing out detail.
- It happens only in sleep.
- It cannot be studied.
>> They suggested that forgetting serves good decisions rather than being only a failure.

@@ genes-behaviour
say: Genes shape behaviour through very many small effects that act together with the environment, rather than one gene for one trait.
mixup: "Heritable" does not mean "fixed", and it does not mean one gene decides a trait. Heritability is a statement about differences in one group at one time, and it can change when the environment changes.
real: In 2019 Richard Border and colleagues tested 18 genes that earlier studies had linked to depression, including the much-publicised serotonin transporter gene 5-HTTLPR, in large samples of many thousands of people. They found no support that any of these variants, alone or in interaction with stressful life events, was related to depression. Many earlier "gene for X" findings had come from studies that were too small.

## 1
Imagine a huge choir of ten thousand singers. Whether the sound is sweet or harsh does not depend on one singer. It depends on all of them, each adding a tiny bit, and on the hall they are singing in.

Genes and behaviour work like this. A trait such as shyness or musical talent is shaped by a very large number of small genetic differences, each nudging things slightly, together with upbringing, luck and the world around you.

So there is no single "shyness gene". There are many small nudges, and they push in different directions in different surroundings. That is what **behavioural genetics** finds.

?? Why is there probably no single "musical gene"?
- Music is not real.
- *Many genes each add a small effect, and the environment matters too.
- Genes have no effect on behaviour.
- Only one gene is used at a time.
>> Complex traits come from many small genetic influences acting with the environment.

## 2
**Behavioural genetics** asks how much differences between people in a trait, such as height, reading ability or anxiety, are linked to differences in their DNA ([[genetic-variation]]).

Key ideas:

- **Heritability** is the share of the differences in a trait, within one group at one time, that are linked to genetic differences. It is not the share of a person's trait that is "from genes".
- **Polygenic**: most behavioural traits involve thousands of tiny effects.
- **Gene and environment together**: genes act by switching on and off in response to the environment ([[gene-regulation]]), and people's genes can affect which environments they choose or are given.

**Where you meet it.** Twin studies and large DNA studies link thousands of small differences to traits. Early claims of single genes for complex behaviour mostly failed to repeat.

**What it is not.** Not destiny, not a way to read a person's future, and not evidence that traits cannot be changed. Eyesight is highly heritable, yet glasses fix it.

**How to think about it.** Ask "differences between whom, in what setting?" Heritability tells you about a population, not about any individual. This is the base for [[iq-heritability]] and for understanding why conditions such as autism and dyslexia run in families ([[neurodiversity]]).

?? Heritability of a trait is 0.5. What does that mean?
- Half of each person's trait comes from genes.
- *About half of the differences between people in that group are linked to genetic differences.
- The trait cannot be changed.
- Half of people have the gene.
>> Heritability describes variation across a group, not the makeup of one person.

## 3
**Twin studies by hand.** Identical (MZ) twins share nearly all their DNA. Non-identical (DZ) twins share on average half of the DNA that varies between people. If twins are raised together, then extra similarity of MZ pairs suggests genes.

Suppose a trait correlates 0.8 in MZ pairs and 0.5 in DZ pairs. Falconer's formula says:

$$h^2 = 2(r_{MZ} - r_{DZ}) = 2(0.8 - 0.5) = 0.6$$

The leftover similarity gives the shared-family part $c^2 = r_{MZ} - h^2 = 0.2$, and unique experiences plus error make up $e^2 = 1 - r_{MZ} = 0.2$. Total: $0.6 + 0.2 + 0.2 = 1$.

**A polygenic score by hand.** For one person, count how many copies (0, 1 or 2) they carry of each of three variants, and multiply by the effect found in a big study:

| Variant | Copies | Effect per copy | Contribution |
|---|---|---|---|
| A | 2 | +0.03 | 0.06 |
| B | 1 | -0.02 | -0.02 |
| C | 0 | +0.05 | 0 |

Score = $0.06 - 0.02 + 0 = 0.04$. Real scores add up hundreds of thousands of variants, each with an effect this small, and each person's score is only a modest predictor of the outcome.

**Why this helps.** It shows how a trait can be 60% heritable and still depend on many tiny effects, with no single gene doing much.

?? With $r_{MZ} = 0.7$ and $r_{DZ} = 0.4$, what does Falconer's formula give for heritability?
- 0.3
- *0.6
- 0.7
- 1.1
>> $2 \times (0.7 - 0.4) = 0.6$.

## 4
**Under the hood (specialist).** The methods fall into three groups.

**Family designs.** Twin studies, adoption studies and extended-family designs estimate heritability. Their assumptions matter: the equal-environments assumption (that MZ twins are not treated more alike than DZ twins in ways that affect the trait) and random mating (people do not choose partners at random for many traits, which inflates DZ similarity and can bias estimates).

**Molecular designs.** Genome-wide association studies (GWAS) test millions of variants across thousands to millions of people. Each variant has a tiny effect, so huge samples and strict thresholds (about $5 \times 10^{-8}$) are needed. GWAS of educational attainment (Lee and colleagues, 2018, around 1.1 million people) built polygenic scores that explained roughly 11 to 13 per cent of the variance in the outcome in independent samples. SNP-based heritability from methods such as GCTA and LD score regression is usually lower than twin estimates, the "missing heritability" gap, which rare variants, interactions and design assumptions may partly explain.

**Interpretation limits.**

- **Turkheimer's three laws** (2000): all human traits are heritable; the effect of being raised in the same family is smaller than the effect of genes; a large part of variation is not explained by genes or family.
- **Gene-environment correlation**: genes can drive the environment a child gets, so effects cannot be neatly separated.
- **Population stratification** and "genetic nurture" can make a polygenic score look predictive for reasons that are not direct. Within-family comparisons (siblings) give smaller effects for traits such as educational attainment, showing that part of the population signal is indirect.
- **Candidate gene studies**: the failure of the depression findings is typical, caused by small samples, flexible analysis and publication bias.

**Where AI meets it.** Machine learning is used to find patterns in DNA, to predict what a variant does to a protein, and to build better polygenic scores. Large genomes are a data problem, and ideas about [[regularisation]] matter for scores with far more variants than people. The analogy to a neural network with many tiny weights is tempting but loose: genes do not "compute" the behaviour the way weights do, and development involves feedback with the world. Be careful too with the same warning that applies to AI predictions: a score that predicts on average is a poor guide to one person.

?? Why do GWAS require very large samples?
- Because DNA is hard to collect.
- *Each variant has a very tiny effect, so many people are needed to detect it and avoid false alarms.
- Because genes only work in groups of ten.
- Because the studies compare identical twins.
>> Small effects and millions of tests need big samples and strict thresholds.

## 5
**The frontier (researcher).**

**Direct and indirect effects.** Kong and colleagues (2018) found that the genes parents did not pass on to their children still predicted the children's educational attainment, evidence of "genetic nurture": parents' genes shape the home. Later within-family GWAS showed that polygenic scores for educational attainment lose a large part of their predictive power inside families. This changes how scores should be read, and it is still being worked out.

**Missing heritability and the omnigenic idea.** Boyle, Li and Pritchard (2017) proposed that for many traits nearly every gene active in a relevant tissue has some effect through the networks of the cell, so the signal is spread very widely. It is an influential hypothesis and not yet established.

**Replication.** The collapse of candidate gene findings (Border and colleagues, 2019, for depression) is among the best-known cases in psychology, and it pushed the field toward large consortia and pre-registered analysis.

**Prediction and ethics.** Polygenic scores are moving toward use in medicine and even in embryo selection, though their accuracy is limited and varies by ancestry because most data come from people of European descent. Whether and how to use them is argued over on scientific and ethical grounds, and reasonable people disagree.

**With AI.** Deep learning models can predict regulatory effects of DNA changes, but whether they improve prediction of behaviour is not yet clear, partly because behaviour sits far downstream of DNA.

Open: how genes, brain development and environment combine step by step, and how to separate genetic from family effects fairly.

?? What did the 2019 study by Border and colleagues find?
- Single genes strongly predict depression.
- *Earlier candidate genes for depression showed no support in large samples.
- Genes have no effect on any trait.
- Depression is entirely environmental.
>> Large samples did not repeat the earlier gene-for-depression findings, which came from small studies.

@@ giftedness-disability
say: Some people have unusually high or low ability in particular areas, and good support fits the person and the setting rather than a single label.
mixup: Being gifted does not mean being good at everything, and a learning difficulty does not mean low intelligence. A child can be far ahead in one subject and far behind in another, which is sometimes called being twice-exceptional.
real: In 1921 Lewis Terman at Stanford began following about 1,500 California schoolchildren with very high IQ scores, a study that ran for decades. The children did well on average in health and career. Yet two children who were tested but did not make the cut, William Shockley and Luis Alvarez, later won Nobel prizes in physics. The case shows how much one test score can miss.

## 1
Picture a runner who is brilliant at sprinting but trips on hurdles, and a swimmer who is slow on land. Nobody is "fast" or "slow" everywhere.

Children are like this in their learning. One child may race through puzzles and read like an adult yet find handwriting painfully hard. Another may need extra time for reading yet be a gifted storyteller or builder.

Schools notice the high marks and the low marks, but a single label such as "gifted" or "struggling" can hide the rest. Good help looks at the whole child and the classroom around them, and gives challenge where they are ahead and support where they need it.

?? A child reads far above their age but finds writing very hard. What is the best response?
- Treat them as simply gifted and expect no problems.
- Treat them as weak because writing is hard.
- *Look at both strengths and difficulties and support each.
- Do nothing until they are older.
>> The child needs challenge in one area and help in another, not one label.

## 2
**Giftedness** usually means ability well above typical in a domain, such as maths, language, music or art. A **learning difficulty** or disability means a pattern of unusual difficulty with some part of learning, such as reading (dyslexia), maths (dyscalculia) or attention, that is not explained by low overall ability or lack of teaching. Terms vary by country.

**How people are identified.** Ability and attainment tests ([[measuring-intelligence]]) are compared with age norms. Scores are spread in a bell curve around an average ([[normal-distribution-psych]]), and giftedness and many difficulties sit in the tails.

**Where you meet it.** Schools run assessments and support plans. Some children are both highly able and have a learning difficulty (**twice-exceptional**), and each can hide the other: the high ability helps cover the difficulty and the difficulty drags down the results, so teachers see an average child.

**What it is not.** Not a single scale from "slow" to "bright", and not a fixed label. Support also depends on setting: a child with dyslexia may struggle in a class with timed reading and flourish in one with spoken tasks.

**How to think about it.** Think of a profile rather than a point. Many abilities, uneven in height, and a classroom that can raise or lower the barriers. This connects to [[intelligence-g]] (what ability tests share) and [[neurodiversity]] (differences as variation, not just deficit).

?? Why can a child who is both highly able and dyslexic look "average" to teachers?
- Dyslexia improves ability.
- *The strength can mask the difficulty, and the difficulty can lower the marks.
- Teachers do not read reports.
- Average children are the most common.
>> The two cancel out in the overall picture, so neither is noticed.

## 3
**Reading a profile by hand.** IQ-style scores have an average of 100 and a spread (standard deviation) of 15. A score is turned into a z-score and then a percentile.

| Score | $z = (\text{score} - 100)/15$ | Approx. percentile |
|---|---|---|
| 130 | 2.0 | 98th |
| 115 | 1.0 | 84th |
| 100 | 0 | 50th |
| 85 | -1.0 | 16th |
| 70 | -2.0 | 2nd |

Now a child with these scores:

| Test | Score |
|---|---|
| Reasoning | 132 |
| Vocabulary | 128 |
| Working memory | 92 |
| Processing speed | 79 |
| Reading speed | 76 |

The reasoning score is about 2.1 standard deviations above average, but reading speed is about 1.6 below. The gap between reasoning and reading is $132 - 76 = 56$ points, far larger than usual between a child's scores. A single "overall" number, the average, of about 101, would look ordinary and hide the picture.

**Two ways to identify difficulty.** The older **discrepancy** approach asks if attainment is far below ability. The **response to intervention** approach gives extra teaching and sees if the child responds. Many systems now prefer a mix, because waiting for a big gap delays help.

**Support options.** For high ability: moving ahead a year or more (acceleration), or deeper material (enrichment). For difficulty: extra teaching, tools such as text-to-speech, extra time. For both: do each, and protect the child's confidence.

?? A child scores 130 on reasoning and 76 on reading speed. Why is the average of their scores a poor summary?
- Averages are always wrong.
- *It hides a large gap between a strength and a difficulty.
- Reading speed is not important.
- Reasoning is not measured.
>> A flat average erases the uneven profile that tells you what help is needed.

## 4
**Under the hood (specialist).** Identification relies on tests such as the Wechsler scales, with indices for verbal comprehension, reasoning, working memory and processing speed. Each score has measurement error (often about 3 to 5 points), so a cut-off such as 130 is blurry: a child scoring 128 is not meaningfully different from one scoring 131.

**Cut-offs and regression to the mean.** Children selected for extreme scores tend to score closer to average when retested ([[regression-to-mean]]). This catches out systems that assess once and decide for years.

**Competing accounts of giftedness.**

- A mainly ability-based view, as in Terman's work: high IQ identifies the gifted.
- Renzulli's three-ring model: above-average ability, creativity and task commitment together.
- Gagné's model: gifts are natural ability, which becomes talent through learning, motivation and chance.
- Subotnik, Olszewski-Kubilius and Worrell (2011) argued that giftedness is best seen as potential that is developed, and that psychological skills matter for achievement.

**Evidence on provision.** Reviews, including the Templeton "A Nation Deceived" report (Colangelo, Assouline and Gross, 2004), found that acceleration generally helps able students academically and does not harm their social development, yet schools use it rarely. Grouping effects and enrichment results are more mixed.

**Learning difficulties.** Dyslexia is usually described as a difficulty with accurate and fluent word reading linked to phonological processing, but the cause is argued over, and the line between dyslexia and poor reading is a matter of degree, not a sharp break. Evidence supports structured teaching of sound-letter links. Research does not support some popular treatments such as coloured overlays.

**Where AI meets it.** Adaptive learning software, screening tools and speech or text tools use AI to match tasks to the learner ([[learning]]). Real examples: text-to-speech, captions and spelling aids. The risk is bias: tests and models built mainly on one group can miss or misjudge others ([[test-bias-fairness]], [[fairness]]), and automated labels can harden into fixed expectations, which is the single-label problem again. Any AI screening tool should be treated as a prompt for a human to look more closely, not a diagnosis.

?? Why should a test cut-off such as IQ 130 not be treated as a sharp line?
- Because tests have no maths.
- *Scores have measurement error, so children near the line are not meaningfully different.
- Because only older children are tested.
- Because 130 is always wrong.
>> A few points of error means 128 and 131 cannot be reliably told apart.

## 5
**The frontier (researcher).**

**Twice-exceptionality.** It is widely discussed but poorly measured. There is no agreed definition or test, estimates of how many children are affected vary a lot, and masking can lead to under-identification. Better assessment of profiles rather than totals is a priority.

**What predicts later success?** Longitudinal studies such as the Study of Mathematically Precocious Youth (Lubinski and Benbow, from the 1970s) found that differences in early ability, even within the top 1 per cent, predicted later achievements such as patents and publications. Critics argue that opportunity and motivation matter as much, and that identification depends on who gets assessed. Both accounts have support.

**Fixed or developing?** Whether high ability is best seen as fixed or developed affects how schools allocate resources. Subotnik and colleagues (2011) support a developmental view. Claims that a "growth mindset" message can lift achievement have had mixed replication, with small effects on average, so it is not a substitute for appropriate teaching.

**Inclusion and equity.** Children from poorer families and some groups are less often identified as gifted, and more often identified with some difficulties. Fairer identification, such as universal screening, has been tried in places and increased the number of identified children from under-represented groups.

**With AI.** Tools that give instant, personal practice might help both ends, stretching a quick child and supporting a slow reader, but evidence of benefit at scale is thin and consistent evaluation is rare.

Open: how to identify uneven profiles early and fairly, and how to measure whether support does what it promises.

?? What did reviews of acceleration (such as "A Nation Deceived") generally find?
- It harms social development.
- *It generally helps able students academically without harming them socially, but is rarely used.
- It makes no difference.
- It only helps in music.
>> The evidence favoured acceleration, yet schools were slow to use it.

@@ group-dynamics
say: Groups can pool knowledge, but they can also fall into social loafing, where people try less, or poor shared decisions, where members hold back doubts.
mixup: Groups are not automatically wiser or lazier than individuals. Whether many heads beat one depends on whether people judge independently, share what they know, and feel free to disagree.
real: In 1907 the statistician Francis Galton collected 787 usable guesses from visitors at a country fair in Plymouth, who were guessing the weight of an ox after it was slaughtered and dressed. The middle guess was 1,207 pounds and the true weight was 1,198 pounds, within about 1 per cent. No single expert had needed to be right: the independent errors of the crowd had largely cancelled out.

## 1
Imagine a tug-of-war in which each person is told that their pull will be added to the team's total, and nobody can tell how hard anyone else is pulling. Some will ease off a little. Everyone assumes the others will make up for it.

Now imagine a group of friends choosing a restaurant. One quietly knows the first choice has a rat problem but says nothing because everyone seems keen. The group goes anyway.

Those are the two big ways groups go wrong: people try less when their effort is hidden in the crowd, and people keep their doubts to themselves. Groups can also be brilliant, when each person brings something different and speaks up. The study of this is **group dynamics**.

?? Why might someone pull less hard in a team tug-of-war?
- They are weaker in a team.
- *Their effort is hidden in the total, so they may ease off.
- Teams always pull less than one person.
- Rope is heavy.
>> This is social loafing: less individual effort when contributions are pooled and not identifiable.

## 2
**Group dynamics** is the study of how people think, decide and work together. Three ideas do most of the work.

- **Social loafing**: people put in less effort in a group task when their own contribution cannot be seen or measured.
- **Process loss**: a group almost never reaches the sum of its members' potential. Time goes on coordination, talking over each other and unequal turns (Steiner's idea).
- **Poor information sharing**: groups tend to discuss what everybody already knows and skip what only one member knows, and members hold back doubts because of pressure to agree ([[conformity]]).

**When groups do beat individuals.** When members judge independently and their errors differ, averaging cancels noise ([[wisdom-crowds]]). Groups also help when the task can be divided, and when members trust one another enough to speak up.

**Where you meet it.** Workplaces, juries and sports teams all depend on how well a group shares what its members know and shares the work.

**How to think about it.** Ask three questions: Can individual effort be seen? Does each person's unique knowledge get on the table? Do people judge before they hear others? These links explain related effects such as [[group-polarisation]] and the [[bystander-effect]].

?? What is "process loss"?
- Teams losing games.
- *A group performing below the sum of its members' abilities because of coordination and communication costs.
- A person leaving a group.
- Losing a document.
>> Working together has costs, so a group rarely matches the simple total of what its members could do.

## 3
**A hidden-profile problem by hand.** Four people must choose between candidates A and B. Each person receives some facts.

- **A**: 4 positive facts, known to all four people. No negatives.
- **B**: 8 positive facts, but each person knows only 2 of them (all different), plus 2 negative facts that all four know.

Before talking, each person's tally is:

| Candidate | What one person sees | Score |
|---|---|---|
| A | 4 positives | +4 |
| B | 2 positives, 2 negatives | 0 |

Everyone prefers A. Now pool everything:

| Candidate | Pooled facts | Score |
|---|---|---|
| A | 4 positives | +4 |
| B | 8 positives, 2 negatives | +6 |

B is the better choice, but only if the unshared facts are put on the table. Stasser and Titus (1985) found that groups in this setting usually chose A, because discussion is dominated by facts everyone already holds: shared facts are mentioned and repeated more, and unshared ones are left out.

**A social loafing experiment.** Latané, Williams and Harkins (1979) asked people to shout and clap as loudly as they could, alone and in groups, with sound-blocking headphones so that they could not hear others. Per-person output fell as group size rose, and it fell even when people only believed others were also shouting.

**Rules of thumb for better groups.** Make contributions visible. Collect individual judgements before discussion. Ask someone to argue the opposite side. Share the unique information first.

?? In the hidden-profile example, why does the group tend to choose A?
- Because A is truly better.
- *Because discussion centres on facts everyone already knows, and the unshared facts about B stay hidden.
- Because B has negative facts.
- Because one person decides.
>> Shared facts dominate talk, so the group never sees the full evidence.

## 4
**Under the hood (specialist).** Methods include lab tasks (rope pulling, brainstorming, hidden profiles), field studies of teams and juries, and meta-analysis.

**Social loafing.** Karau and Williams (1993) combined many studies and found loafing is reliable but smaller or absent when the task is meaningful, the group is cohesive, or individual output can be identified. The effect is weaker in some cultures and for women in some analyses, so it is not universal. Ringelmann's rope-pulling data (published 1913) are often cited but mix two causes: loafing and poor coordination.

**Brainstorming.** Groups brainstorming together typically produce fewer good ideas than the same number of people working alone and then pooling ideas (Mullen, Johnson and Salas, 1991), explained by production blocking (waiting for your turn), evaluation worry and loafing.

**Groupthink.** Janis (1972) used case studies such as the Bay of Pigs invasion to describe groupthink: cohesive groups seeking agreement over accuracy. It is influential but the evidence is thin and mostly retrospective, and tests of its predictions in the lab are mixed.

**Hidden profiles.** A meta-analysis by Lu, Yuan and McLeod (2012) found that groups with unshared information are far less likely to find the best option than groups where all information is shared. Remedies include telling members their roles as experts and having a leader who asks for unique information.

**Collective intelligence.** Woolley and colleagues (2010) reported a general "collective intelligence" factor for groups that predicted performance across tasks and was linked to members' social sensitivity and equal turn-taking, more than to the members' average or top IQ. Later work has tested how well it holds.

**Where AI meets it.** Averaging many models is a close cousin of the wisdom of crowds: independent errors cancel, which is why [[ensembles]] work, and why they fail when the members make the same mistakes. Systems that let several language-model "agents" debate or vote borrow the same intuition. The analogy is loose: copies of one model trained on the same data are far less independent than different people, so they can share a blind spot and agree on a wrong answer, a machine form of groupthink. Mixed human and AI teams add new questions about who speaks up and who defers.

?? Why do ensembles of near-identical models often add little?
- Because averaging never helps.
- *Their errors are highly correlated, so they do not cancel out.
- Because models cannot be combined.
- Because humans do not use them.
>> Independence is what lets errors cancel; copies share the same errors.

## 5
**The frontier (researcher).**

**Does a general group intelligence exist?** Woolley and colleagues (2010) said yes, with a factor for groups. Replications and reanalyses have found weaker or more varied results, and the factor may depend on the tasks chosen. It is an active debate.

**Diversity.** Page (2007) argued with models that diverse problem-solvers can beat a group of the best individuals when problems are hard. Empirical studies of team diversity give mixed results: diversity can bring more information and also more conflict, and the outcome depends on how the group is run.

**Remote and online groups.** Large-scale online collaboration shows both the pooling of knowledge and failures of loafing and herding. Experiments on how people influence one another (for example, Lorenz and colleagues, 2011, on how social information narrowed the diversity of estimates and made the crowd more confident but not more accurate) show that the independence needed for wisdom is easily lost.

**Human and AI groups.** Whether adding an AI helper improves group decisions, or makes people loaf and defer, is under study. Early results suggest that both can happen, depending on the task and on how reliable the AI is.

Open: what makes a group more than the sum of its members, and how to design settings that keep independent thinking.

?? What did Lorenz and colleagues (2011) suggest about social influence in estimation tasks?
- It always improves accuracy.
- *Sharing others' estimates narrowed the spread of guesses and increased confidence without making the crowd more accurate.
- It has no effect.
- It makes estimates random.
>> Influence removes the independence that lets errors cancel.

@@ group-polarisation
say: Groups that already lean one way often end up more extreme after talking among themselves, as members hear mostly arguments for the side they began on.
mixup: Group discussion does not simply average opinions toward the middle. When members start on the same side, the typical result is a shift further in that direction.
real: In 1969 Serge Moscovici and Marisa Zavalloni asked French students about their attitudes to General de Gaulle and to Americans, first alone and then after group discussion. Students who were positive about de Gaulle became more positive after talking, and those who were negative about Americans became more negative. The shift towards the side the group already leaned was one of the early demonstrations of group polarisation.

## 1
Imagine ten friends who all quite like a band. They spend an evening talking about it. One mentions the great live shows, another the lyrics, a third the story of how the band began. Nobody brings up the weak album.

By the end of the evening everyone likes the band even more than when they arrived. No one lied. They just heard a lot of good reasons and almost no bad ones.

That is **group polarisation**: a group that leans one way, after talking, usually leans further the same way.

?? Why did the friends end up liking the band more?
- They forgot the weak album.
- *They heard mostly reasons for the view they already held.
- Someone paid them.
- The band improved.
>> The conversation supplied one-sided arguments, which pushed everyone further.

## 2
**Group polarisation** is the finding that group discussion tends to strengthen the average view that members held before. If members lean cautious, they become more cautious; if they lean towards risk, more risky.

Two main explanations:

- **Persuasive arguments**: in a like-minded group, most of the arguments raised favour the shared side, and some are new to each member, so everyone moves.
- **Social comparison**: people want to be seen as holding the group's view, or a bit stronger, and so they shift towards what looks admired.

A third idea is **identity**: people take on the group's position more firmly when they feel part of the group.

**Where you meet it.** It is used to discuss juries, committees and online communities, where similar people meet and reinforce one another. It builds on how groups work ([[group-dynamics]]) and on our habit of favouring evidence that fits what we already think ([[confirmation-bias]]).

**What it is not.** It does not mean that all discussion makes people extreme. Groups with mixed views often move toward the middle, and being exposed to opposing arguments can change minds, though not always.

**How to think about it.** The make-up of the group matters. Who is in the room decides what arguments are heard.

?? When is group polarisation most likely?
- When members start with opposite views.
- *When members start with a similar leaning and talk mostly among themselves.
- When nobody speaks.
- When a stranger joins.
>> Similar starting views produce one-sided arguments that push the group further.

## 3
**The persuasive-arguments account by hand.** Suppose a topic has 8 arguments in favour and 4 against. Four people each know 3 of the pro arguments and 1 of the con arguments, picked from the pool. Their net view is $3 - 1 = +2$.

They talk. Each shares what they know. Say the pro arguments they hold overlap partly, so together the group knows 6 different pro arguments and 3 different con arguments.

| | Before (one person) | After (all shared) |
|---|---|---|
| Pro arguments known | 3 | 6 |
| Con arguments known | 1 | 3 |
| Net | +2 | +3 |

Each person moves from +2 to +3, so the group becomes more favourable. The ratio of pro to con actually fell, from 3 to 1 down to 2 to 1, but the person now knows more pro arguments in total, and may feel more confident. The shift is predicted if people respond to the weight of arguments on their side rather than the ratio.

**A classic experiment.** Myers and Bishop (1970) put high school students with high or low prejudice into groups of like-minded people to discuss racial issues. After discussion, the gap between the high and low groups grew: the high group became more prejudiced and the low group less. Control groups that discussed unrelated material gave a comparison.

**Risky shift.** Stoner (1961) first reported that groups chose riskier options than individuals did. Later work showed that the direction depends on how the group began: some questions lead to a shift towards caution.

?? In the worked example, what happens to a person's net view after sharing?
- It falls from +2 to 0.
- *It rises from +2 to +3, because they now know more arguments on their own side.
- It stays at +2.
- It becomes negative.
>> Sharing adds more pro arguments than con ones, so the net view moves further.

## 4
**Under the hood (specialist).** Studies compare a person's view before discussion with the view afterwards, in groups and in individual controls. Isenberg (1986) reviewed the evidence and found support for both the persuasive-arguments and social-comparison accounts, with each explaining part of the effect. They can be separated: giving people arguments without learning others' positions still shifts them (arguments), and learning others' positions without arguments also shifts them somewhat (comparison).

**Real-world tests.** Schkade, Sunstein and Hastie (2007) brought liberal groups from Boulder and conservative groups from Colorado Springs together to discuss issues such as climate policy and affirmative action. Like-minded groups became more extreme and more similar to each other in view, and the gap between the two kinds of group grew. Sunstein, Schkade and Ellman (2004) found that US appellate panels with three judges appointed by the same party voted in a more partisan way than panels with a mix, a polarisation-like pattern in real decisions.

**Limits and competing accounts.**

- **Effect size and conditions.** Effects are usually moderate and depend on topic, group identity and the way people discuss. Strongly cohesive and identity-based groups polarise more.
- **Correction.** Groups with some well-informed dissent and a norm of accuracy can resist polarisation.
- **Online claims.** The popular belief that social media "echo chambers" drive polarisation is only partly supported. Bail and colleagues (2018) paid US Twitter users to follow accounts of the opposing party for a month, and found that Republicans became more conservative, not less, and Democrats changed little and not significantly. Measured exposure to opposing views online is often higher than people expect.

**Where AI meets it.** Recommendation systems that show people more of what they already engage with may create the conditions for polarisation, but how much they do is debated and depends on the platform ([[recommenders]], [[social-networks-media]]). The learning-from-feedback loop is a close analogy: a system trained on what people click can narrow what it offers. Researchers also ask whether chatbots that agree with users strengthen existing views. The link to group polarisation is loose, since a chatbot is not a group, but the mechanism of one-sided arguments is similar.

?? What did Bail and colleagues (2018) find when Twitter users followed accounts of the opposing party?
- Everyone became more moderate.
- *Republicans became more conservative, and Democrats changed little, so exposure alone did not reduce polarisation.
- Nobody changed.
- Democrats became more conservative.
>> Exposure to opposing views can backfire, so the echo-chamber story is not enough.

## 5
**The frontier (researcher).**

**Is it one effect?** Polarisation after discussion, belief polarisation from reading mixed evidence, and affective polarisation (dislike of the other side) are different phenomena that are often discussed together. Which share causes, and whether fixing one fixes the others, is unclear.

**Rational accounts.** Some argue that polarisation can follow from sensible updating when people trust sources that agree with them. Models of this kind show how rational agents with different background beliefs can diverge. It is debated how far these models match real people.

**Interventions.** Structured deliberation, such as deliberative polls run by James Fishkin, has sometimes led people to change and moderate views, partly by giving balanced information and trained moderators. Not every study finds the same, and results vary with design.

**Algorithms.** Large field experiments during the 2020 US election, published in 2023 with Meta's cooperation, changed what some Facebook and Instagram users saw (for example, reducing like-minded content) and found little change in their political attitudes over a few months. This suggests that feeds are not the whole story, though the experiments were short and the platform context was specific.

**With AI.** Whether AI mediators can help groups find common ground, and whether AI systems amplify or reduce polarisation, are open and being tested.

Open: how much polarisation is caused by discussion, by media and by identity, and which designs of groups and platforms reduce it.

?? What did the 2023 field experiments with Facebook and Instagram suggest?
- Changing feeds completely ended polarisation.
- *Changing what people saw, such as less like-minded content, produced little change in political attitudes over a few months.
- Feeds had no content.
- People left the platforms.
>> Feeds are not the only driver, though the studies were short and specific.

@@ habituation
say: Animals stop reacting to a harmless repeated signal and may react more strongly to a threatening one.
mixup: Habituation is not tiredness or damaged senses. The receptors still work: a new sound or a changed picture makes the response return at once.
real: In the 1960s and 1970s Eric Kandel and colleagues studied the sea slug Aplysia, which pulls its gill into its body when its siphon is touched. With repeated gentle touches the withdrawal shrank. They traced this to the sensory neuron releasing less chemical messenger at its synapse onto the motor neuron. Kandel shared the 2000 Nobel Prize in Physiology or Medicine for work on how memory is stored in neurons.

## 1
You move into a flat next to a railway line. The first night the trains are deafening. A week later you sleep through them. A month later you cannot remember when you last heard one.

Nothing wrong has happened to your ears. Your brain has learned that the sound is harmless and repeating, so it stops sounding the alarm. But if a tap drips at an odd time, or someone shouts your name, you notice immediately.

This is **habituation**: the simplest kind of learning, found even in animals with no brain to speak of. Its opposite partner, **sensitisation**, is when something threatening makes you react even more to everything for a while.

?? You stop noticing a ticking clock but notice at once when it stops. What does that show?
- Your ears are broken.
- *The brain stopped responding to the steady signal but still detects change.
- You were never hearing it.
- The clock was quiet.
>> The sense still works, and the response returns when the signal changes.

## 2
**Habituation** is a decline in response to a stimulus that is repeated, when the decline is not due to tiredness or sensory damage. **Sensitisation** is an increase in response, usually after a strong or unpleasant stimulus.

Why it exists: an animal that kept reacting to every wind rustle or heartbeat would never feed or sleep. Habituation saves attention for what is new or changing.

**Where you meet it.** Researchers test babies by showing the same picture until they lose interest, and so find what they can tell apart ([[infant-perception]]). It is also why you stop smelling your own house, why warning alarms lose force and why lazy checklists stop being read.

**How to tell it from other things.**

- **Not fatigue**: a new stimulus brings the response back at once. This return is called **dishabituation**.
- **Not sensory adaptation**: adaptation happens at the receptor (as when your eyes adjust to light), while habituation changes how the nervous system responds further in.
- **Specific**: you stop reacting to this sound, not to all sounds.

**How to think about it.** Habituation is learning at its smallest: a synapse changes how strongly it responds ([[synaptic-plasticity]]). It starts from the signals the senses send ([[senses-transduction]]) and is the base for ideas such as [[curiosity-intrinsic]]: a mind that ignores the known and attends to the new.

?? Which result shows that a baby has habituated and not just tired?
- Looking time falls to zero.
- *Looking time falls, then returns when a new picture appears.
- The baby sleeps.
- The baby cries.
>> Recovery of response to something new rules out simple tiredness.

## 3
**A habituation experiment by hand.** An infant is shown the same picture on each trial, and the experimenter records looking time.

| Trial | Looking time (s) |
|---|---|
| 1 | 12 |
| 2 | 10 |
| 3 | 8 |
| 4 | 5 |
| 5 | 4 |
| 6 | 3 |

The first three trials average $(12 + 10 + 8)/3 = 10$ s. A common rule is to say the infant has habituated when looking time over three trials in a row falls below half of that starting level, here below 5 s. Trials 4 to 6 average $(5 + 4 + 3)/3 = 4$ s, which meets the rule.

Now show a new picture. Suppose looking time jumps to 9 s. This recovery means the infant noticed the change, so they can tell the two pictures apart. If looking time stayed near 3 s, either they cannot tell them apart or they do not find the difference interesting.

**A classic example with sound.** Eimas and colleagues (1971) used a sucking measure. Infants of 1 and 4 months sucked a dummy to hear a syllable. As interest fell, sucking slowed. When the syllable changed from "ba" to "pa" (a difference in voice onset time), sucking sped up. Changes of the same physical size within one category did not renew sucking as much, which suggested that even young infants hear speech sounds in categories.

**In slugs.** Touching the Aplysia siphon repeatedly gives a smaller and smaller gill withdrawal. A strong shock to the tail afterwards restores and boosts it, which is sensitisation.

?? In the table, what shows that the baby noticed the new picture?
- Looking time stayed at 3 s.
- *Looking time rose back to 9 s.
- Looking time was 10 s on trial 2.
- The picture was bigger.
>> Recovery of looking after a change shows the change was detected.

## 4
**Under the hood (specialist).** Thompson and Spencer (1966) listed nine features of habituation, still widely used. They include: the response declines with repeats, recovers with rest, declines faster with weaker or more frequent stimuli, is specific to the stimulus, and can be reversed (dishabituated) by a strong different stimulus.

**Two processes.** Groves and Thompson (1970) proposed the dual-process theory: repeated stimulation produces habituation, and arousing events produce sensitisation, and the behaviour we see is the sum of the two.

**Mechanism.** In Aplysia, habituation reduces the number of vesicles releasing neurotransmitter at the sensory neuron's synapse, while sensitisation, driven by serotonin, increases release through second messenger signalling inside the cell. Long-term habituation involves structural change in synapses, which links it to memory ([[synaptic-plasticity]]).

**Comparator accounts.** Sokolov (1963) proposed that the brain builds a model of the repeated stimulus and compares each new input with it, and only a mismatch triggers a response. This predicts that a missing expected signal (the clock stopping) produces a response, which fits findings. Later accounts treat the response as driven by prediction error.

**Methods and limits.** In infants, habituation and preference measures use looking time, sucking rate or heart rate. Results vary by age and state, and a failure to dishabituate does not prove the infant cannot tell stimuli apart, so researchers use several methods. Looking time is also hard to interpret: sometimes babies look longer at the novel, sometimes at the familiar, depending on how well they have learnt it.

**Where AI meets it.** The idea of ignoring what is predictable and attending to what is surprising appears in AI as curiosity-driven exploration, where an agent is rewarded for visiting states its own model predicts badly ([[curiosity-intrinsic]], [[reinforcement]]). Burda and colleagues (2018) showed such agents can learn useful behaviour without outside reward in many games. They also showed a failure that habituation helps to explain: an agent can become stuck watching a "noisy TV", a source of random noise that is always unpredictable and so always rewarding. Animals avoid this because habituation to pure noise sets in. The match to biology is loose, since agents use explicit error signals and animals use synaptic change.

?? Why does a "noisy TV" trap a curious agent?
- It is too dull.
- *Pure randomness is always unpredictable, so an agent rewarded for surprise never gets bored.
- The agent cannot see it.
- It lowers the learning rate.
>> Surprise-based reward cannot tell useful novelty from meaningless noise.

## 5
**The frontier (researcher).**

**Predicting the unexpected.** Modern theories such as predictive coding treat habituation as one case of the brain explaining away predictable input and only passing on errors. Evidence from the cortex of reduced responses to repeated stimuli (repetition suppression) fits, but the cause is argued over: it may reflect fatigue of neurons, sharpened representations or prediction.

**Habituation as a research tool.** Infant looking studies underlie much of our knowledge of early cognition. Yet there are replication problems: many-lab studies have found that some well-known infant findings are smaller or less steady than first reported, and that testing in different labs changes what looking times mean. A multi-lab project, ManyBabies 1, found that infants on average preferred infant-directed speech, though effects varied by age and method. Interpreting looking time remains a core methodological challenge.

**Clinical links.** Differences in habituation have been reported in autism and in anxiety, and reduced habituation to repeated sensory input is a candidate marker. The findings are mixed and sample sizes in older studies were small, so these are leads, not tests.

**AI.** Making artificial systems ignore irrelevant repeated input without losing sensitivity to rare important events is still hard. Whether habituation-like mechanisms could help agents avoid noise traps is an open research question.

Open: how habituation works in large networks of neurons, how it relates to prediction, and how to measure it reliably in babies.

?? What is the main lesson of the ManyBabies project for infant studies?
- Babies cannot be tested.
- *Results from single labs can be less steady than they seem, so many-lab replication matters.
- Looking time is meaningless.
- All findings are false.
>> Large coordinated studies show which effects are steady and how methods change them.

@@ hearing-speech-perception
say: The ear turns sound waves into signals, and the brain picks out words from a stream with few clear gaps.
mixup: The gaps you seem to hear between spoken words are mostly not in the sound. In running speech the sound is often continuous, and your brain supplies the boundaries, which is why an unfamiliar language sounds like one rushed stream.
real: In 1976 Harry McGurk and John MacDonald showed adults a video of a person saying "ga" while the soundtrack played "ba". Most adults reported hearing "da", a sound that was in neither the picture nor the audio. Closing the eyes changed what they heard back to "ba". The effect shows that speech perception is built by the brain from sight and sound together.

## 1
Listen to a language you do not know. It sounds like one long stream of noise with no gaps. Then listen to your own language: it sounds like neat separate words.

But if you looked at a picture of the sound waves of your own language, you would find that the gaps are not where you hear them. People rarely pause between words. Your brain has learned where the boundaries probably are and draws them in for you.

First the ear turns the vibrations in the air into nerve signals. Then the brain does the hard part: finding the words in the stream. That whole job is **speech perception**.

?? Why does an unknown language sound like one continuous stream?
- The speakers talk faster.
- *You have not learned where the word boundaries are, and the sound itself has few gaps.
- Your ears work differently.
- It has no words.
>> Word boundaries are mostly supplied by the listener's knowledge, not by pauses in the sound.

## 2
**Hearing** starts when sound, a pressure wave in the air ([[waves-frequency]]), moves the eardrum and three small bones, which pass it to the fluid-filled cochlea in the inner ear. There, hair cells turn movement into nerve signals ([[senses-transduction]]). Different positions along the cochlea respond best to different pitches, so the ear splits sound into its frequencies, like a prism for sound.

**Speech perception** is what the brain does with those signals:

- It finds the **phonemes**, the small sound units that a language uses to tell words apart ([[phonemes]]), such as the difference between "bat" and "pat".
- It groups them into words in a stream with few gaps, using knowledge of the language: which words exist, what is likely, and what the speaker's mouth is doing.
- It copes with huge variation: voices, accents, speed and noise.

**Where you meet it.** Hearing aids, captions and voice assistants all deal with the problem of picking words from a stream of sound, especially in noise.

**What it is not.** It is not a simple look-up of sounds. The same phoneme sounds different in different words, and the same sound can be different words in different contexts.

**How to think about it.** Perception is a guess made from sound plus knowledge. This links to [[multisensory]] findings, where sight changes what we hear, and to learning of sound patterns in babies ([[statistical-learning]]).

?? Which is closest to how hearing works?
- The ear stores recordings of words.
- *The ear splits sound into frequencies, and the brain uses knowledge to turn them into phonemes and words.
- Words are read straight off the eardrum.
- Only the brain hears; the ear does nothing.
>> The ear does the first analysis, and the brain builds words using what it knows.

## 3
**Two numbers show how a sound is analysed.** Vowels differ by their resonances, called formants. In adult male speakers, rough average values (Peterson and Barney, 1952) are:

| Vowel | First formant (Hz) | Second formant (Hz) |
|---|---|---|
| "ee" as in see | about 270 | about 2,290 |
| "ah" as in father | about 730 | about 1,090 |
| "oo" as in too | about 300 | about 870 |

The ear's frequency analysis picks out where these peaks lie, and the brain matches the pattern to a vowel. A child or a woman has higher values, yet the brain still hears "ee", so it compares peaks relative to the speaker's voice.

**Finding word boundaries by statistics.** Saffran, Aslin and Newport (1996) played 8-month-old infants a stream of made-up words with no pauses. The words were "tupiro", "golabu", "bidaku" and "padoti", in random order.

Inside a word, the next syllable is certain: after "tu" always comes "pi". The chance of the next syllable given this one (transitional probability) is 1.0. Across a boundary, say after "ro", any of the other three words can start, so the chance of one particular syllable is $1/3 \approx 0.33$.

| Pair | Position | Transitional probability |
|---|---|---|
| tu to pi | inside a word | 1.0 |
| ro to go | between words | about 0.33 |

Babies listened differently to the "words" than to syllable strings that crossed boundaries, so they had picked up the boundaries from the dips in probability alone, after just two minutes.

**Hearing what is missing.** In phonemic restoration (Warren, 1970), a cough replaced a speech sound in a sentence, and listeners often reported hearing the full word and could not say where the cough was.

?? In the babies' experiment, what was the transitional probability between the last syllable of one word and the first of the next?
- 1.0
- *About 0.33
- 0
- 3
>> Any of three other words could follow, so a particular next syllable had chance 1 in 3.

## 4
**Under the hood (specialist).** Three levels of machinery.

**The ear.** The basilar membrane in the cochlea is stiff at one end and floppy at the other, so each place resonates at a particular frequency (the Nobel Prize for this work went to Georg von Békésy in 1961). Outer hair cells also amplify the vibration. The map of frequency to place is roughly logarithmic, which is why perceived pitch follows ratios and why audio engineers use scales such as the mel scale. The auditory nerve fibres fire in step with the sound at low frequencies, and the pattern of firing as well as the place carries information. Damaged hair cells are the usual cause of age-related hearing loss, and hearing aids amplify sounds while cochlear implants stimulate the nerve directly with electrodes.

**From sound to phonemes.** Speech is made by overlapping mouth movements, so each sound changes with its neighbours (**coarticulation**). This is the **lack of invariance** problem: no single acoustic pattern always marks a phoneme. Listeners also show **categorical perception**: a smooth change in voice onset time from "ba" to "pa" is heard as an abrupt switch at a boundary.

**Competing theories.**

- **Motor theory** (Liberman): we perceive speech by recognising the movements of the speaker's mouth. Evidence is mixed.
- **Auditory and statistical accounts**: listeners learn patterns in the sound directly.
- **TRACE and Cohort models**: the word is selected as sound arrives by competition among candidate words, so "capt" activates both "captain" and "captive" until more sound arrives.

**Noise and the cocktail party.** Cherry (1953) asked how we follow one voice among many. Cues include location, pitch and rhythm, and lip-reading helps. Limits: people with hearing loss find this much harder, since the cues are weaker.

**Where AI meets it.** Speech recognition has to solve the same problem. Early systems used hand-made features based on the ear, such as mel-scale filters and spectrograms, and probability models of phonemes. Modern systems learn directly from audio with [[transformer]] networks, for example wav2vec 2.0 (Baevski and colleagues, 2020) learns from unlabelled speech, and Whisper (Radford and colleagues, 2022) was trained on about 680,000 hours of labelled audio from the web. Like listeners, they use context to choose between sounds that are alike ([[language-model]]). The comparison is loose: the networks are not built like the auditory system and do not have a body producing speech, and they can be fooled by noise and accents in ways unlike people.

?? What is the "lack of invariance" problem?
- Hearing aids are not all the same.
- *No single acoustic pattern always corresponds to one phoneme, because sounds change with their neighbours.
- Words never repeat.
- All voices are alike.
>> The same phoneme sounds different in different contexts, so recognising it needs more than a fixed template.

## 5
**The frontier (researcher).**

**How the brain decodes speech.** Mesgarani and colleagues (2014) recorded from electrodes on the surface of the human brain and found that the superior temporal gyrus responds to groups of phonetic features, such as where in the mouth a sound is made, rather than to single sounds. Later work shows that listeners' brain activity tracks the rhythm of the attended speaker more than that of competing speech. How this builds meaning is still being mapped.

**Learning to hear.** Infants begin by hearing all contrasts and become tuned to their own language within the first year (Werker and Tees, 1984), as in [[infant-perception]]. Whether the tuning can be partly reversed in adults, and how best to teach new sound contrasts, is a practical open question.

**Prediction.** Many researchers argue that perception relies on predictions that are checked against the signal, so context can change what is heard (as in phonemic restoration). The debate is about when the context acts: early on the sound, or late when choosing between candidates.

**Machines and people.** Speech recognition now reaches near human accuracy on clean, standard audio but falls well short on noisy audio, strong accents and children's speech. Studies of whether network representations resemble those in the human cortex find some match, but it is far from complete. Models trained on much less speech than a child hears, or on a child's recordings alone, are an active line of work.

**Hearing technology.** Hearing aids use machine learning to reduce noise and pick out a speaker. Combining brain signals to tell the device which voice the wearer attends to is under research.

Open: how the brain turns sound into words so quickly, and how to match that reliability in machines and in devices for people with hearing loss.

?? What did Mesgarani and colleagues (2014) find in the human brain?
- Neurons respond to single words only.
- *Parts of the temporal lobe respond to groups of phonetic features such as place of articulation.
- The ear stores phonemes.
- Speech is processed only in the eyes.
>> The brain's representation is organised by features of how sounds are made.

@@ history-schools
say: Over its history the field has moved from looking inward, to studying only behaviour, to studying the mind as an information processor.
mixup: Behaviourists did not deny that people have feelings and thoughts. Many argued that science could only study what could be observed and measured, so they set the inner life aside until better methods existed.
real: In 1913 John B. Watson gave a lecture at Columbia University, published as "Psychology as the Behaviorist Views It", declaring that psychology should be a purely objective science of behaviour with no use for consciousness. The paper is often called the behaviourist manifesto. It helped steer American psychology away from introspection for roughly four decades.

## 1
Suppose you want to understand a clock. One person says: open it and look at the gears, then describe what you see. Another says: you cannot be sure what is inside, so just record what the hands do when you wind it or move it. A third says: treat it as a machine that takes in a signal, processes it and gives out time, and work out the steps.

Psychology has been through all three. At first people tried to look inward at their own thoughts. Then many decided that was unreliable and studied only behaviour. Later they returned to the mind, but as a system that handles information.

These are the **schools of psychology**, and each left tools we still use.

?? Why did some psychologists refuse to study the mind directly?
- They thought people had no minds.
- *They thought inner experience could not be checked by others, so only behaviour counted as scientific data.
- They had no laboratories.
- They were not interested in people.
>> The concern was about method: observations anyone could repeat.

## 2
**Psychology** became a separate science in the late 1800s. The main schools, in order:

- **Structuralism and introspection** (1870s onward): Wilhelm Wundt opened a psychology laboratory in Leipzig in 1879. Trained observers reported on their own sensations and thoughts.
- **Functionalism and psychoanalysis** (late 1800s to 1900s): William James asked what the mind is for. Sigmund Freud argued that hidden desires shape behaviour. Psychoanalysis is influential in culture but hard to test.
- **Behaviourism** (1910s to 1950s): Watson, then B. F. Skinner, studied observable behaviour and how it is shaped by rewards and punishments ([[behaviourism]]).
- **The cognitive revolution** (1950s to 1960s): the mind treated as an information processor, with memory, attention and language studied by careful experiments.
- **Later strands**: humanistic psychology, evolutionary and cultural views, and cognitive neuroscience, which links mind and brain ([[cognitive-neuroscience]]).

**Where you meet it.** Each school left tools in use today: behaviour therapy from behaviourism, and cognitive therapy and memory models from the information-processing view.

**What it is not.** Not a neat line of one school replacing another. Each school's ideas survive in parts, and many psychologists mix them.

**How to think about it.** The schools are rival answers to what [[what-is-psychology|psychology]] should study and how. Their long argument is really about method: when can we trust a claim about the mind?

?? Which school treated the mind as an information processor?
- Behaviourism
- Structuralism
- *The cognitive approach
- Psychoanalysis
>> The cognitive revolution of the 1950s and 1960s modelled the mind as taking in, storing and using information.

## 3
**One task, three schools.** Take the task "remember a phone number for a minute".

| School | What it asks | What it records |
|---|---|---|
| Introspection | What did you experience while holding it? | The observer's report ("I heard it again in my head") |
| Behaviourism | What do you do, and what changes it? | Whether the digits are right, and how many repeats, time or rewards change that |
| Information processing | What steps does the mind go through? | Stages: attention, a short-term store, rehearsal, retrieval ([[working-memory]]) |

**What each could and could not do.** Introspection gives rich detail, but two observers in different labs often reported different things, and they could not settle it. Behaviourism gave clear, repeatable results, and techniques such as exposure therapy, but could not easily explain language or planning. The information-processing view brought back inner events as testable models.

**A worked cognitive result.** Miller (1956) pointed out that people can hold about seven items (plus or minus two) in immediate memory, but can hold more by grouping them into chunks. The string 1 9 4 5 1 9 8 9 is eight digits. Grouped as "1945" and "1989", it is two chunks, easy to hold.

**Why introspection failed.** Nisbett and Wilson (1977) reviewed studies showing that people often cannot report accurately why they did something. They gave confident causes that were wrong, and observers guessed the same causes, which suggests people use common theories, not direct access.

?? How many chunks is "1945 1989" if you group the digits as years?
- 8
- 4
- *2
- 1
>> Each year is one meaningful unit, so the eight digits become two chunks.

## 4
**Under the hood (specialist).** The shifts were driven by method and by argument.

**Behaviourist programme.** Pavlov's classical conditioning (about 1900s) and Thorndike's law of effect led to Skinner's operant conditioning, using schedules of reinforcement. Learning curves and strict control were its strengths. Tolman (1948) showed that rats learned a "cognitive map" of a maze, evidence that pure stimulus and response was not enough ([[cognitive-maps]]).

**The turn.** Several things came together in the 1950s: wartime work on attention and human performance, Shannon's information theory, early computers, and Chomsky's 1959 review of Skinner's *Verbal Behavior*, which argued that the way children use language could not be explained by reinforcement alone. Many historians treat the review as a turning point, though others point out that the shift was already underway, and that the story of a clean "revolution" is itself debated. Neisser's *Cognitive Psychology* (1967) named the field.

**Methods of the cognitive era.** Reaction-time experiments (for example Sternberg's memory-scanning task), error analysis, and later brain imaging. Models are tested by making predictions about measurable things.

**Limits and critiques.** The information-processing metaphor can leave out emotion, the body and the social world, which is what embodied, cultural and humanistic approaches add ([[embodied-cognition]]). And replication problems have affected modern cognitive and social psychology as well ([[replication-crisis]]).

**Where AI meets it.** Closer than for most ideas. Artificial intelligence and cognitive psychology were born together: Newell and Simon's Logic Theorist (1956) was a program meant to model human reasoning, and the cognitive view of the mind as symbols and procedures shaped early AI. Learning from reward and punishment in reinforcement learning descends from behaviourist ideas of conditioning ([[reinforcement]]). The connectionist movement (Rumelhart, McClelland and colleagues, 1986) modelled cognition with networks of simple units, a bridge to today's neural networks. The correspondences are real but inexact: a trained network is a tool for prediction, and whether it is also a model of the human mind is debated.

?? What did Chomsky's 1959 review of Skinner argue?
- That animals cannot learn.
- *That language use could not be explained by reinforcement alone.
- That introspection was best.
- That psychology should drop experiments.
>> It was widely read as a blow to behaviourist accounts of language.

## 5
**The frontier (researcher).**

**Is the history right?** Textbook accounts present neat stages with heroes. Historians such as Leahey have argued that the "behaviourist era" and "cognitive revolution" stories are simplified: many behaviourists studied inner states, and many cognitive ideas existed before the 1950s. The story has itself been shaped by later needs.

**Rival frameworks today.** Cognitive neuroscience, predictive-processing theories, embodied and enactive views, and computational models based on probability (the "Bayesian brain") compete as accounts of the mind. They disagree about what counts as an explanation and what the right level is (neurons, algorithms or behaviour).

**Back to behaviour.** Large data on real behaviour, from phones and online experiments, has revived a more behaviour-first approach, while self-report remains a main tool in many fields. Methods that combine the two are sought.

**Minds and models.** Whether deep neural networks are models of cognition is an active question. Researchers compare network behaviour and internal activity with people's, and use psychology tests on language models (for example, tests of reasoning or of social inference), which raises worries about whether the tests mean the same for machines. Some argue that this is the next stage of the field, others that comparisons of this kind are premature.

**Replication.** The post-2010 replication problems, such as the Open Science Collaboration (2015) finding that only about 36 per cent of 100 replicated studies reached significance, led to preregistration and open data, and are changing which findings the field trusts.

Open: whether one framework can join brain, behaviour and mind, and what AI systems can teach us about the human mind.

?? What did the Open Science Collaboration (2015) report?
- All studies replicated.
- *Only about 36 per cent of 100 replicated studies reached statistical significance.
- No studies were tested.
- Only behaviourist studies failed.
>> It prompted wide reform in methods across psychology.

@@ hormones-behaviour
say: Hormones are chemical signals carried in the blood, and ones such as cortisol and oxytocin affect stress, bonding and mood alongside many other influences.
mixup: There is no "love hormone" or "stress hormone" that does one thing. Each hormone acts in many places, its effects depend on the situation and on the person, and early claims that oxytocin simply boosts trust have been much weakened.
real: In 2005 Michael Kosfeld and colleagues in Zurich gave healthy men either oxytocin or a placebo as a nasal spray before a money game that tested trust. Among those playing the investor role, about 45 per cent of the oxytocin group chose the maximum trusting transfer, against about 21 per cent with placebo. The paper in Nature was widely reported as finding a "trust hormone", but later studies and reviews found the effect to be much less reliable than the headlines suggested.

## 1
Your body has two messengers. Nerves are like phone calls: fast, direct, short. Hormones are like letters dropped into the postal system: slower, sent to everyone through the blood, but only some cells have the right mailbox to read them.

When you are frightened, a hormone called cortisol rises over minutes and prepares you to keep going. When a mother holds her baby, another, oxytocin, rises. These chemicals can nudge how you feel and act.

But each letter is read by many parts of the body, and what it does depends on the situation. No single hormone makes you loving or fearful.

?? Why is a hormone slower than a nerve signal?
- It is weaker.
- *It travels through the blood to cells that carry the right receptors, rather than along a direct wire.
- It only works at night.
- It is made by the brain only.
>> Blood delivery is wide and slow, while nerve signals run along fixed pathways in milliseconds.

## 2
**Hormones** are chemicals made by glands and released into the blood. Target cells with the matching receptor respond. Hormones affect growth, metabolism, reproduction, stress and mood.

Two examples:

- **Cortisol**: released from the adrenal glands after a chain of signals from the brain, the **HPA axis** (hypothalamus, pituitary, adrenal). It raises blood sugar, shifts attention and energy to deal with a challenge, and follows a daily rhythm that peaks soon after waking.
- **Oxytocin**: made in the hypothalamus, it triggers birth contractions and milk release, and also acts in the brain, where it is linked to bonding and social attention.

**Hormones and neurotransmitters.** Both are chemical signals ([[neurotransmitters]]), and some, like oxytocin and noradrenaline, act as both. The difference is mainly in how far and how fast the signal goes.

**Where you meet it.** Cortisol is tracked in studies of stress, and oxytocin is given in some trials, though its reputation as a love hormone has been challenged by mixed results.

**What it is not.** Not a switch. Hormones shift probabilities and moods alongside learning, setting and other chemicals. "Testosterone makes people aggressive" or "oxytocin makes people trust" are too simple.

**How to think about it.** Most hormones are part of feedback loops that hold the body near a set point ([[homeostasis]]). Behaviour changes hormones as much as hormones change behaviour: stress raises cortisol, and winning or social contact change levels too.

?? Which statement about hormones is most accurate?
- Each hormone has a single behavioural effect.
- *Hormones influence behaviour with effects that depend on context, and behaviour also changes hormones.
- Hormones act only on the brain.
- Hormones are the same as nerves.
>> The relationship runs in both directions and varies with the situation.

## 3
**A feedback loop by hand.** Cortisol is controlled by negative feedback: when levels rise, the brain reduces the signal that causes release. Make a toy model. Let the level be $L$ and the set point 10. Each hour, the level moves halfway back to the set point, plus any stress boost $s$:

$$L_{\text{next}} = L + 0.5\,(10 - L) + s$$

Start at $L = 10$ and a stressful event adds $s = 8$ in hour 1, then nothing:

| Hour | Calculation | Level |
|---|---|---|
| 0 | start | 10 |
| 1 | $10 + 0.5(0) + 8$ | 18 |
| 2 | $18 + 0.5(-8)$ | 14 |
| 3 | $14 + 0.5(-4)$ | 12 |
| 4 | $12 + 0.5(-2)$ | 11 |

The level jumps, then returns. If feedback were weak (say 0.1 instead of 0.5), it would stay high far longer, a crude picture of how a poorly working stress system could keep cortisol up.

**How to test whether a hormone changes behaviour.** Give a hormone or a placebo at random, in a double-blind design, then measure behaviour. This is what Kosfeld and colleagues did: men playing the investor role were randomly given oxytocin or placebo and played a trust game. About 45 per cent on oxytocin chose the maximum transfer, against about 21 per cent on placebo. Random assignment shows the hormone is the cause of the difference, within that setting.

**How to measure stress.** Cortisol in saliva is simple to collect. The Trier Social Stress Test (Kirschbaum and colleagues, 1993), a mock job interview and mental arithmetic in front of judges, reliably raises it, so researchers use it to study stress.

?? In the toy model, why does the level fall back after the stress?
- The stress lasts longer.
- *Negative feedback moves the level back towards the set point each hour.
- The model ignores the set point.
- The level is constant.
>> Each step closes half of the gap to the set point.

## 4
**Under the hood (specialist).** Hormones can be measured in blood, saliva, urine and hair, and each sample type measures something different: blood gives a snapshot, hair gives months of average cortisol.

**Oxytocin evidence.** After Kosfeld and colleagues (2005), many studies reported effects on trust, empathy and in-group favouring. Reviews cast doubt: Nave, Camerer and McCullough (2015) concluded that the evidence for effects of intranasal oxytocin on trust in economic games was weak, with small effects and low statistical power in many studies. Walum, Waldman and Young (2016) criticised the field for small samples, flexible analysis and doubtful measurement. It is also unclear how much nasal oxytocin reaches the brain, and blood measurements of oxytocin may not reflect brain levels. Effects seem to depend on the person and the context: for example, oxytocin has been found to increase favouring of the in-group in some experiments.

**Cortisol and stress.** Selye (1936) described a general stress response. Modern work distinguishes acute stress, which can help performance and some kinds of memory, from chronic stress, which is linked to poorer health, though the direction of cause is not always clear. Cortisol is a poor stand-in for "feeling stressed": correlations between self-reported stress and cortisol are modest. Individual differences matter: a flat daily pattern or a large response to small stress are both associated with problems, in some studies.

**Other examples.** Testosterone has been linked to status and competition more than to plain aggression; many studies are small, and effects of giving the hormone differ by context. Hormones in puberty, pregnancy and the menstrual cycle bring real changes, but claims of large mood effects from the menstrual cycle in the general population have been hard to confirm, and studies vary in quality.

**Limits.** Measures vary, results are often from small, mostly male or student samples, and animal findings may not carry over to people. The same hormone can have opposite effects in different people.

?? Why did later reviews doubt the "trust hormone" label for oxytocin?
- Oxytocin has no effect on anything.
- *Studies were often small, effects varied with context, and it is unclear how much nasal oxytocin reaches the brain.
- Trust cannot be measured.
- Everyone had the same result.
>> Weak evidence and context-dependence undermined the simple story.

## 5
**The frontier (researcher).**

**Oxytocin.** Whether it has dependable social effects at all is still argued. Large preregistered studies, and ones using brain imaging, may help. Some work shows that oxytocin affects attention to social cues more than it affects "trust" in general, and this account is one of several in play. Researchers also study its role in autism treatment trials, where results so far have been mixed, and no firm benefit has been established.

**Stress and health.** The cortisol story is being refined to ask not just about levels but about rhythm, responsiveness and recovery. Studies of long-term stress and early adversity seek to learn how these shape the HPA axis, and whether changes are reversible. Cause and effect remain hard to separate from the many influences on health.

**Better measurement.** Wearables for continuous sensing and ways to measure hormones from sweat or hair may allow studies in daily life. Their accuracy against lab tests is still being checked.

**Replication.** Hormone-behaviour research has been part of the wider reform of psychology: preregistration, bigger samples and sharing of data. Some older findings, for example on power poses raising testosterone and risk-taking (Carney, Cuddy and Yap, 2010), failed to replicate in larger studies, and one of the original authors has publicly said she no longer believes the effects are real.

**Ethics.** Using hormones to change behaviour raises questions about consent and about overstating what a nasal spray can do, in both research and the supplement trade.

Open: which behavioural effects of hormones are dependable, in which people and settings, and how to measure them without invasive tests.

?? What happened to the finding that "power poses" change testosterone?
- It was confirmed in every lab.
- *Larger replications did not find the hormone effect, and one original author said she no longer believed the effects were real.
- It was never studied.
- It was shown to cure stress.
>> It is a well-known example of a hormone-behaviour claim that did not hold up.

@@ inductive-causal-reasoning
say: We draw general conclusions from cases and judge what caused what, often relying on timing, mechanism and what we would expect to happen otherwise.
mixup: Seeing two things happen together is not the same as judging that one caused the other. People use more than co-occurrence: order in time, a plausible mechanism, and what would have happened without the cause.
real: In 1854 a cholera outbreak struck Soho in London. The physician John Snow mapped the deaths and found them clustered around a water pump in Broad Street. He had also compared households supplied by two water companies, one drawing from a more polluted part of the Thames and one from a cleaner part, and found far more deaths in homes served by the first. After the pump handle was removed the outbreak was already declining, so the removal alone is not proof, but his comparisons are a landmark of causal reasoning from evidence.

## 1
Your plant droops. You water it, and a day later it is perking up. Did the water do it? You think: it drooped, then I watered, then it recovered, in that order. You also know plants need water. And you imagine the other case: had I not watered it, it would probably still droop.

Without noticing, you used three clues: **timing**, **mechanism** and **what would have happened otherwise**. That is how people judge cause.

You also did something else: from a few cases you drew a general rule, "droopy plants like water". This is **induction**: going from some cases to a conclusion about all. It can be wrong, which is why we check it.

?? Which clue shows that "you watered, then it recovered" is stronger evidence than "it recovered, then you watered"?
- The colour of the plant.
- *The cause must come before the effect.
- The amount of water.
- The size of the pot.
>> Timing order is a basic test: a cause cannot follow its effect.

## 2
**Inductive reasoning** draws general conclusions from specific cases, with a risk of being wrong: every swan I have seen is white, so swans are white. **Causal reasoning** judges what made something happen.

People tend to use cues such as:

- **Timing**: causes come first, and effects usually follow soon after.
- **Covariation**: the effect is more common when the cause is present than when it is absent.
- **Mechanism**: is there a believable way the cause could produce the effect?
- **Counterfactuals**: would the effect have happened without the cause?
- **Intervention**: if I do this myself and the effect follows, that is strong evidence.

**Where you meet it.** Medical advice, courtroom decisions and everyday blame all depend on causal judgements. AI work on cause and effect borrows from this research.

**What it is not.** Not just correlation ([[correlation]], [[correlation-cause]]). Two things can move together because a third thing drives both, or by chance. And an effect can have many causes, so asking "the" cause may be a mistake.

**How to think about it.** Judging cause is ordinary reasoning plus a model of how the world works. It rests on what we mean by "cause" ([[causation-meaning]], [[probabilistic-causation]]), and it can be written as diagrams with arrows ([[causal-graphs]]). People are good at it in familiar settings and often bad at it with statistics, where they may be swayed by vivid cases ([[heuristics-biases]]).

?? Ice cream sales and drownings rise together in summer. What is the best conclusion?
- Ice cream causes drowning.
- *Hot weather may be a third factor behind both, so co-occurrence alone does not show cause.
- Drowning causes ice cream sales.
- The data must be wrong.
>> A common cause can produce a link between things that do not affect each other.

## 3
**Measuring covariation by hand.** A gardener tries a fertiliser on 20 plants and leaves 20 plants without. The results:

| | Flowered | Did not flower |
|---|---|---|
| Fertiliser (20 plants) | 16 | 4 |
| No fertiliser (20 plants) | 8 | 12 |

The simple measure is $\Delta P = P(\text{effect} \mid \text{cause}) - P(\text{effect} \mid \text{no cause})$:

$$\Delta P = \frac{16}{20} - \frac{8}{20} = 0.8 - 0.4 = 0.4$$

So the fertiliser is linked to a 40-percentage-point rise in flowering. People tend to judge cause using this contrast, though many look only at the top-left cell (16 flowered with fertiliser) and ignore the others.

**But is it cause?** Suppose the gardener put fertiliser on the plants in the sunny bed. Sun might be the real cause. Randomly choosing which plants get fertiliser breaks that link, since sun is then equally likely in both groups. This is the logic of an experiment, and it is the strongest way to establish cause.

**A natural experiment.** Snow compared homes served by the Southwark and Vauxhall company and by the Lambeth company, which had moved its intake upstream. The households were mixed street by street, so the main difference was the water, which is close to a random split.

**Bradford Hill's checklist (1965)** for judging cause from observation includes strength of link, consistency across studies, the cause coming first, a dose-response pattern and a plausible mechanism.

?? In the fertiliser table, what is $\Delta P$ if 16 of 20 fertilised and 16 of 20 unfertilised plants flowered?
- 0.4
- 0.8
- *0
- 1
>> Both groups flowered at the same rate, so the contrast is $0.8 - 0.8 = 0$ and there is no evidence of a cause.

## 4
**Under the hood (specialist).** Several accounts model how people infer cause.

**Covariation and power.** Kelley's covariation model (1967) says people attribute a behaviour to the person, the situation or the target by looking at consistency, distinctiveness and consensus. Cheng's power PC theory (1997) adds that people reason about the causal power of a cause, accounting for other causes in the background: roughly, $\Delta P / (1 - P(\text{effect} \mid \text{no cause}))$ for a generative cause.

**Mechanism and force.** Michotte (1946) showed that when one moving shape touches another, which then moves, observers see it as "launching", an impression of causation that arises in perception. Others (for example Wolff's force dynamics) argue that people think about causes as forces that push or block.

**Interventions and counterfactuals.** Gopnik and colleagues, building on Pearl's work, showed that even young children can use interventions and patterns of dependence. In the "blicket detector" study (Gopnik and Sobel, 2000), young children decided which blocks made a machine light up and could do so from patterns such as "A and B together lights it; A alone lights it; B alone does not". Lewis (1973) formalised counterfactual accounts: A caused B if B would not have happened had A not.

**Formal methods.** Pearl (2000) gave a calculus in which the effect of doing something ($P(Y \mid do(X))$) differs from the effect of observing it ($P(Y \mid X)$), and it can be worked out from a causal graph in many cases ([[causal-graphs]]).

**Biases.** People often see cause in coincidence, favour cases that agree with their view ([[confirmation-bias]]), overuse one salient factor and give too little weight to the base rate. In induction, small samples, unrepresentative samples and generalising from one's own group are the main sources of error ([[bias-in-samples]]).

**Where AI meets it.** Two real links. First, Pearl's framework of graphs and interventions became a basis for causal machine learning, used to ask what would happen if a policy changed, not just what is correlated. Second, researchers ask whether language models can reason about cause. Kıcıman and colleagues (2023) reported that large language models did well on several causal tasks, such as naming the likely cause-and-effect direction between variables from their descriptions, but their answers were also unreliable in ways that depended on wording. A model trained on text sees cause described in language, not interventions, so it may pick up how people talk about cause and not how the world works. The analogy to human causal learning is loose, since people learn by acting.

?? What is the difference between $P(Y \mid X)$ and $P(Y \mid do(X))$?
- None.
- *The first is about seeing X; the second is about setting X by intervention, which can break the influence of other causes.
- The second is always smaller.
- The first requires an experiment.
>> Setting X from outside removes hidden causes of X, so it tests cause directly.

## 5
**The frontier (researcher).**

**Human cause as probability or as mechanism?** Accounts disagree on whether people reason mainly from patterns of covariation, from mechanisms or forces, or from simulating counterfactual cases. Evidence from experiments supports different views in different tasks, and combined accounts (for example Gerstenberg and colleagues' work on counterfactual simulation, 2021, where judgements of whether an event caused another depend on how close it was to making a difference) are a current direction.

**Children and causation.** Gopnik's work suggests young children act like scientists who test causal ideas. Some replications and alternative explanations (for example, that simpler associative learning might explain results) are discussed, and the strength of the claim is argued over.

**Causality in machine learning.** Schölkopf and colleagues (2021) argued that machine learning needs causal representations, since models that only fit correlations break when conditions shift, and set out a programme for learning them. Whether large models trained on text and images will acquire such representations without being designed for it is open. Tests of causal reasoning in language models are numerous but contested, partly because models can pass a test through memorised patterns.

**Responsibility.** Everyday blame mixes causal judgement with moral judgement: the same causal chain is judged differently depending on intention, and on norms ([[causes-and-blame]], [[responsibility-causes]]). Building systems that give causal explanations people accept is an unsolved design task.

Open: how people learn and represent cause, and whether machines can do the same without acting in the world.

?? What was Schölkopf and colleagues' (2021) argument about machine learning?
- Causality is irrelevant.
- *Models that only fit correlations break when conditions change, so machine learning needs causal representations.
- Language models already solve causality.
- Experiments are impossible.
>> Causal structure is what stays steady when the setting shifts.

@@ infant-perception
say: Babies see, hear and prefer faces and voices from very early on, and sharpen these abilities fast in the first months.
mixup: Babies are not born seeing a blur and knowing nothing. Newborns see poorly but do see, and prefer face-like patterns and familiar voices; what grows quickly is how sharply they see and how they tune to their own world.
real: In the 1960s Robert Fantz at Western Reserve University showed infants pairs of pictures and watched where they looked. They looked longer at patterned images, such as a face-like pattern, than at plain ones. The method of preferential looking turned out to give a window into the minds of infants who cannot speak, and it remains in use, including in eye tests for babies today.

## 1
How do you find out what a baby sees when the baby cannot tell you? You cannot ask. But babies do one thing very reliably: they look longer at things that interest them.

So you show a baby two pictures side by side and watch where the eyes go. If they always look at one, they must see a difference between them. If they look at both the same, either they cannot tell them apart or they find them equally dull.

With this simple trick, scientists have learned that newborns can see shapes, prefer faces and recognise their mother's voice, and that all of this grows fast in the first months.

?? What does it show if a baby looks much longer at one picture than at another?
- The baby likes that picture's colour.
- *The baby can tell the two pictures apart.
- The baby is hungry.
- The other picture is too bright.
>> A reliable preference shows the baby detects a difference.

## 2
**Infant perception** is how very young babies take in the world through sight, hearing and the other senses. The main findings:

- **Vision**: newborns see blurry images, with sharpness (acuity) roughly 20 times worse than an adult's. They see high-contrast edges best and look longer at face-like patterns. Colour vision and the ability to follow moving things and judge depth improve over the first months.
- **Hearing**: babies hear before birth. Newborns prefer their mother's voice and the language they heard in the womb.
- **Tuning**: in the first year, babies become expert in the sounds, faces and patterns of their own surroundings, and less sensitive to differences that do not matter in it ([[statistical-learning]]).

**Where you meet it.** Researchers measure how long babies look at things, and eye tests for infants rely on the same method.

**What it is not.** Babies are not blank slates, and they are not miniature adults. They begin with some preferences, and experience then shapes and prunes the system.

**How to think about it.** Perception is built from the senses ([[senses-transduction]]), from what the baby brings at birth ([[prenatal-infancy]]) and from learning. Because babies cannot talk, every claim depends on method, so ask first how the researchers measured it.

?? Why is "how was it measured?" the key question in infant research?
- Babies cannot be measured.
- *Babies cannot report, so findings depend on indirect measures such as looking time.
- Babies change too fast.
- All measures are identical.
>> Each claim rests on a behavioural proxy, which limits what can be concluded.

## 3
**Measuring acuity by hand.** In preferential-looking tests (Teller, 1979), a card with black and white stripes is shown next to a plain grey card of the same average brightness. An observer who cannot see which side has the stripes watches the baby's eyes and guesses. Thinner stripes are harder to see. Hypothetical results for one infant, with 10 trials at each stripe width (cpd means cycles per degree, so higher is finer):

| Stripe width (cpd) | Trials where baby looked at stripes |
|---|---|
| 0.5 | 9 of 10 |
| 1 | 8 of 10 |
| 2 | 7 of 10 |
| 3 | 5 of 10 |
| 4 | 5 of 10 |

At 3 cpd the baby is at chance (5 of 10), so the stripes are no longer visible. The limit is about 2 to 3 cpd.

To convert to the familiar eye chart: 20/20 vision corresponds to 30 cpd, so the Snellen denominator is $600/\text{cpd}$. At 3 cpd that is $600/3 = 200$, so 20/200. This matches the rough figures for young infants: newborns about 20/400, improving through the first year toward adult levels.

**Habituation as a second method.** Show the same picture again and again until the baby's looking time drops, then show a new one. If looking recovers, the baby saw a difference ([[habituation]]).

**A voice test.** DeCasper and Fifer (1980) had newborns, a few days old, suck on a dummy to hear either their mother's voice or another woman's. The babies adjusted their sucking pattern to get their mother's voice more often, which suggests learning from before birth.

?? At what stripe width in the table does the baby reach chance performance?
- 0.5 cpd
- 1 cpd
- 2 cpd
- *3 cpd
>> Five of ten looks to the stripes is what guessing would give.

## 4
**Under the hood (specialist).**

**Methods.** Preferential looking, habituation and dishabituation, high-amplitude sucking, heart-rate change, violation-of-expectation (looking longer at an impossible event), electrical recordings (EEG and event-related potentials) and, increasingly, eye tracking and near-infrared imaging. Each has limits. Looking times are noisy, depend on the baby's state, and can mean either "novel" or "familiar" preference depending on the stage of learning.

**Vision.** Acuity grows because the retina and visual cortex mature: the fovea's cones become more densely packed, and neural connections are refined. Contrast sensitivity and colour improve. Stereo depth appears around 3 to 5 months. Johnson and Morton (1991) proposed two processes for faces: an early mechanism that orients to face-like patterns (sometimes called CONSPEC) and a later learning one that tunes to faces experienced. The strength of the early face preference is debated; some researchers explain it by a general preference for patterns with more elements in the upper part, not for faces as such.

**Hearing and speech.** Eimas and colleagues (1971) found that 1- to 4-month-olds can tell "ba" from "pa". Werker and Tees (1984) found that English-learning babies at 6 to 8 months could distinguish contrasts from Hindi and a Salish language, but by 10 to 12 months could not, while babies hearing those languages kept the skill: **perceptual narrowing**. Pascalis and colleagues (2002, 2005) showed the same for faces: 6-month-olds distinguished monkey faces and 9-month-olds did not, unless they had been shown monkey faces during the three months in between.

**Physical expectation.** Baillargeon and colleagues (1985) reported that 5-month-olds looked longer at an event in which a screen seemed to pass through a hidden box, taken to show early knowledge of objects. Critics suggest that simple perceptual preferences could explain some of the results, so interpretation is debated.

**Where AI meets it.** There are two links. Machine vision and speech models must also tune to the data they meet, and narrowing has a counterpart in models that do well on the languages and faces they were trained on and poorly on others ([[data-bias]]). Second, researchers use infants as a benchmark: Vong and colleagues (2024) trained a neural network on about 61 hours of video and speech recorded from a head-mounted camera on one child between 6 and 25 months of age, and found that it learned some word-to-object links, so a modest amount of a child's own experience can support early word learning. The comparison is loose: the network learned from one child's recordings, but not through acting and exploring, and it is far from a model of a baby.

?? What is "perceptual narrowing"?
- Babies seeing less as they grow older.
- *Babies becoming less able to tell apart contrasts that their own world does not use, such as sounds or faces of other species.
- Narrower vision.
- Learning only one word.
>> Tuning to what matters comes at a cost for what does not.

## 5
**The frontier (researcher).**

**How much is built in?** Evidence from newborns supports early preferences for faces, voices and biological motion, but the amount that is innate is debated. Cassia, Turati and Simion (2004) argued that a general preference for "top-heavy" patterns can explain face preference at birth. Others find evidence of face-specific tuning. Work with newborn babies, whose experience is limited, is hard to do and to interpret, with small samples.

**Replication and measurement.** Infant studies often use small samples. Multi-lab projects (ManyBabies) have shown that some effects are real but vary with age and method. This pushes the field towards larger studies and clear reporting. Looking-time interpretation remains a main issue: longer looking can mean preference, interest in novelty or difficulty.

**Learning to see.** Evidence from children treated for early cataracts (for example Maurer and colleagues) shows that the visual system needs early input to develop some skills, such as fine face discrimination, even after sight is restored. Sensitive periods and how far they can be reopened are active questions.

**Infants and AI.** Learning from a child's-eye view is a growing topic. Studies using head-mounted cameras (for example the SAYCam project, Sullivan and colleagues, 2021) give realistic data. Whether machines can learn as quickly as an infant, from as little, remains open: models still need far more data than any child gets.

**Practical.** Screening of vision and hearing in newborns finds problems early, when treatment works best. Better, cheaper tests that need no behavioural response (such as using eye tracking or brain recordings) are being developed.

Open: what babies know at birth, how experience shapes it, and how to read their behaviour correctly.

?? Why do multi-lab projects such as ManyBabies matter?
- They make babies learn faster.
- *They test infant findings in many labs with larger samples, showing which effects are steady.
- They replace babies with computers.
- They remove the need for methods.
>> Pooling labs gives more data and shows how much results vary.

@@ inference-significance
say: A significant result says a finding is unlikely to be chance, and effect size says how big it is, which can be small even when the result is significant.
mixup: "Significant" in statistics does not mean "important" or "large". It means the result would be surprising if there were no real effect. With enough people, a tiny and useless difference can be highly significant.
real: In the 1980s the US Physicians' Health Study gave 22,071 male doctors either aspirin or a placebo. It found aspirin lowered the risk of a first heart attack, with about 104 heart attacks in the aspirin group against 189 in the placebo group (about 0.9 per cent against 1.7 per cent). The result was highly significant and the trial was stopped early. The psychologist Robert Rosenthal later pointed out that, expressed as a correlation, the effect was tiny (about 0.03), yet clearly worth having, which is why you need both significance and effect size to judge it.

## 1
Suppose you flip a coin 10 times and get 7 heads. Suspicious? Probably not. Now flip it 10,000 times and get 5,200 heads. That is only 52 per cent, barely different from half. But with so many flips, a result that far from 50 per cent would almost never happen by luck, so you would say the coin is not fair.

So there are two separate questions. First: is the difference real, or could chance explain it? Second: how big is it?

The coin with 5,200 heads is almost certainly biased, but only by a hair, and you would hardly care in a game. Being sure it exists and caring about its size are different things.

?? A huge study finds a "highly significant" difference of 0.1 per cent. What does that tell you?
- The difference is large and important.
- *The difference is probably real, but it may be too small to matter.
- The study is wrong.
- Nothing at all.
>> With many data points, even tiny effects can be shown to be real.

## 2
A **significance test** asks: if there were really no effect, how often would we see a result at least this extreme by chance? That chance is the **p-value**. A small p-value (often below 0.05) is called **statistically significant**.

**Effect size** says how big the difference is. A common measure, Cohen's $d$, is the difference between two group averages divided by how much people vary within the groups.

**Why both matter.**

- Significance depends on the sample size. Large samples make small effects significant.
- Effect size does not depend on sample size, and tells you whether the finding matters in practice.

**Where you meet it.** News about a new finding often says only that it is significant, while readers need to know the size of the effect and how many people were studied.

**What it is not.** A p-value of 0.03 is not a 97 per cent chance that the finding is true, and it is not the chance that the result is a fluke. It is the chance of data this extreme *if* there were no effect.

**How to think about it.** The test answers "is there anything there?" and the effect size answers "how much?". The first comes from a [[hypothesis-tests|hypothesis test]], the second from simple description of groups and their spread ([[descriptive-stats-psych]]). Mixing them up lies behind much of the [[replication-crisis]].

?? Which statement about a p-value of 0.03 is correct?
- There is a 97 per cent chance the finding is true.
- *If there were no real effect, data this extreme would turn up about 3 per cent of the time.
- The effect is large.
- The result is proven.
>> The p-value is about the data given no effect, not about the chance the claim is true.

## 3
**Two studies, one lesson.** Suppose test scores have a standard deviation of 15 points.

**Study A: huge sample, tiny effect.** 5,000 people in each group; the groups differ by 1 point.

- Standard error of the difference: $15\sqrt{2/5000} = 15 \times 0.02 = 0.3$.
- $z = 1/0.3 \approx 3.3$, so $p \approx 0.001$.
- Effect size: $d = 1/15 \approx 0.07$.

**Study B: tiny sample, big effect.** 20 people in each group; the groups differ by 12 points.

- Standard error: $15\sqrt{2/20} = 15 \times 0.316 \approx 4.74$.
- $z = 12/4.74 \approx 2.5$, so $p \approx 0.01$.
- Effect size: $d = 12/15 = 0.8$.

| | Sample per group | Difference | $p$ | $d$ |
|---|---|---|---|---|
| A | 5,000 | 1 point | about 0.001 | 0.07 |
| B | 20 | 12 points | about 0.01 | 0.8 |

Both are "significant", but A is a trivial effect measured precisely and B is a large effect measured crudely. B's number is also uncertain: with only 20 per group, the true effect could well be much smaller.

**Rules of thumb for $d$** (Cohen, 1988, offered as rough guides only): 0.2 small, 0.5 medium, 0.8 large. What counts as large depends on the field and the cost.

**A confidence interval helps.** It shows a range of plausible effect sizes. Study B would give an interval from about 3 to 21 points: very wide, so the result is not precise.

?? In the worked example, which study has the larger effect size?
- A, because its p-value is smaller.
- *B, because 12 points on a spread of 15 gives $d = 0.8$.
- They are equal.
- Neither has one.
>> Effect size compares the difference with the spread, not with the sample size.

## 4
**Under the hood (specialist).** The two traditions are often blended. Fisher (1925) proposed p-values as a measure of evidence against a null hypothesis. Neyman and Pearson (1933) framed testing as a decision rule with fixed error rates, which are the rate of false positives ($\alpha$) and false negatives ($\beta$), and defined **power** as $1 - \beta$. Modern practice mixes the two in ways neither author intended.

**Power and sample size.** To detect an effect of $d = 0.5$ with 80 per cent power at $\alpha = 0.05$ in a two-group comparison, you need about 64 people per group. For $d = 0.2$, about 394 per group. Low power has two costs: real effects are missed, and the significant results that do appear tend to overestimate the effect (the winner's curse; Type M error, in Gelman and Carlin's 2014 terms).

**Common errors.**

- **Treating non-significant as "no effect".** Absence of evidence is not evidence of absence; check the interval.
- **p-hacking**: trying many analyses until one is below 0.05. With 20 independent tests at 0.05, the chance of at least one false positive is $1 - 0.95^{20} \approx 0.64$.
- **Multiple comparisons**: correct with methods such as Bonferroni or false discovery rate.
- **Effect size vs importance**: a small effect can matter in a population (a small shift in blood pressure across millions) and a large one may not.

**Alternatives and reforms.** Report effect sizes and confidence intervals, preregister analyses, use registered reports, and consider Bayesian methods that give the probability of hypotheses and estimates directly, and equivalence tests. The American Statistical Association (Wasserstein and Lazar, 2016) published a statement warning against reading p-values as the probability that a hypothesis is true, and against basing conclusions only on whether p crosses a threshold.

**Where AI meets it.** The same issue is found in comparing models. If model A scores 82.4 per cent and model B 82.1 per cent on a benchmark, is the difference real? Miller (2024) argued that evaluations of language models should report error bars and use paired comparisons, because question-sampling noise often makes small gaps meaningless ([[evals]], [[benchmarks]]). Results from one random seed in training can also mislead. The statistics are the same as for people; the sampling units are questions, not participants, and questions are often not independent, which makes the usual formulas too optimistic.

?? With 20 independent tests at the 0.05 level and no real effects, about how likely is at least one "significant" result?
- 5 per cent
- 20 per cent
- *About 64 per cent
- 100 per cent
>> $1 - 0.95^{20} \approx 0.64$.

## 5
**The frontier (researcher).**

**The replication crisis.** The Open Science Collaboration (2015) repeated 100 psychology studies and found that about 36 per cent of replications reached significance, against 97 per cent of the originals, and the effects were on average about half the original size. Ioannidis (2005) had argued, with a model, that most published findings could be false when power is low, many hypotheses are tested and bias is present. Reasons include small samples and flexible analysis ([[replication-crisis]], [[replication]]).

**What to do about p-values?** Positions differ. Benjamin and colleagues (2018) proposed that the default threshold for claiming a new discovery should be lowered from 0.05 to 0.005. Lakens and colleagues (2018) replied that researchers should justify their own threshold instead. Others, such as Amrhein, Greenland and McShane (2019), called for retiring the label "significant" and for describing the full range of estimates. These are positions, not settled answers.

**Frequentist versus Bayesian.** Each gives a different meaning to probability and answers different questions. Bayes factors and credible intervals offer direct statements about hypotheses but need prior assumptions, which is a main source of disagreement.

**Effect sizes in context.** Interpretation remains hard: Cohen's labels are criticised for being arbitrary, and effect sizes in published work are inflated by selection. Methods that adjust for this, and meta-analyses that correct for bias, are developing.

**AI evaluation.** Whether the gains reported for models are real, and whether benchmark comparisons are statistically sound, is a growing concern. The field is borrowing tools from psychology and medicine: power analysis, error bars, preregistration of tests and pooled comparisons.

Open: how to report evidence so that readers see both whether an effect exists and whether it matters.

?? What did Benjamin and colleagues (2018) propose?
- Abolishing statistics.
- *Lowering the default threshold for claiming a new discovery from 0.05 to 0.005.
- Raising it to 0.5.
- Using only effect sizes.
>> It is one of several competing proposals for reform, and it was contested.

