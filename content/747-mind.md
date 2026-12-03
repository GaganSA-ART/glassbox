@@ mind-brain
say: Every thought, feeling and action depends on activity in the brain, yet knowing where something happens is not the same as knowing how or why, so psychology still has its own questions to answer.
mixup: A bright patch on a brain scan is not a thought caught on camera. It marks where blood flow rose a little, averaged over many trials, and the same area often lights up for many different mental jobs.
real: In 1848 a railway foreman called Phineas Gage survived an iron rod passing through the front of his skull in a blasting accident in Vermont. His doctor, John Harlow, reported that he could walk and talk but that his character had changed, which was among the first cases to suggest that planning and personality depend on frontal brain tissue. Later historians have argued that the stories of his change were exaggerated, and that he did recover some of his abilities.

## 1
Think of a radio. When the music changes, you can see that something inside the radio changed too. Break one part and the sound goes crackly. Break another and one station vanishes.

The brain is a bit like that, but a living version with about 86 billion nerve cells passing signals to one another. When you read a word, feel afraid or choose a sandwich, groups of those cells become busy. When a stroke damages one small area, a person might lose the ability to name animals, to recognise faces or to speak, while everything else stays fine.

So the brain is the machinery that makes a mind possible. But a radio's parts do not tell you what song is playing. Psychologists study the music as well as the parts. They ask what the mind is doing (remembering, judging, fearing) and then ask how the brain manages it. That two-way question is the study of **mind and brain**.

?? What does damage to one small brain area teach us?
- That the brain works as one lump with no parts.
- *That particular mental abilities depend on particular brain tissue, even when the rest of the mind keeps working.
- That the mind is not in the brain at all.
- That thoughts can be read directly from the damaged area.
>> Losing one skill while others survive shows that the skill relied on that tissue.

## 2
**Mind and brain** names the link between what we do and experience (thoughts, feelings, actions) and the activity of the nervous system. Almost all psychologists and neuroscientists accept that the brain causes mind: change the brain with a drug, an injury or a magnetic pulse and the mind changes, and nothing in the mind changes without something changing in the brain.

**Where you meet it.** Brain scans such as fMRI show which regions are busier during reading, fear or decisions. Surgeons use the same kind of map to avoid language areas during an operation. Doctors track recovery after a stroke by watching activity return.

**What it is not.** It is not the claim that psychology is just biology, and it is not mind-reading. Scans show averages over many trials and many people, and a region active during fear is usually active during other things too.

**How to think about it.** Picture explanation at several levels, the way you can describe a computer as electrons, as circuits or as a spreadsheet. A psychologist who says "attention was captured by the loud noise" is working at one level. A neuroscientist who says "the auditory cortex signalled the parietal cortex" is working at a lower one. Neither replaces the other, because the higher-level description picks out patterns that the lower one hides in detail. This idea needs [[brain-regions]], which tells you the parts, and [[what-is-psychology]], which tells you the questions. It feeds [[cognitive-neuroscience]], which studies the link directly, and [[sleep-dreams]], where brain states define the stages of sleep.

Philosophers still argue about how brain activity relates to experience. The main positions are dualism (mind and brain are different kinds of thing), identity theory (they are the same thing) and functionalism (a mind is defined by what it does, not what it is made of). This page does not settle that, and most working scientists get by without settling it.

?? Why does a region lighting up during fear not prove it is "the fear centre"?
- Because scans are always faked.
- *Because the same region usually also works during many other mental tasks.
- Because fear has nothing to do with the brain.
- Because only the right side of the brain matters.
>> Brain areas are reused across tasks, so activity in one tells you little about which task is going on.

## 3
**Reading a brain scan the right way: reverse inference.** A scan study finds that the amygdala is active when people feel fear. A newspaper then says "the amygdala is the fear centre". Here is why that jump needs care, worked with made-up but typical numbers.

Suppose, across many experiments:

- In tasks that do produce fear, the amygdala is active 80% of the time.
- In tasks that do not produce fear (surprise, novelty, strong faces, social uncertainty), it is active 30% of the time.
- Out of all tasks, 20% involve fear.

Out of 1,000 scanned trials: 200 involve fear, and the amygdala is active in 160 of them. Of the 800 other trials, it is active in 240. So when the amygdala is active (160 + 240 = 400 trials), only 160 of them involve fear.

$$P(\text{fear} \mid \text{amygdala active}) = \frac{160}{400} = 0.40$$

Seeing the amygdala light up raises the chance of fear from 20% to 40%. It is a clue, not a verdict. This is the problem of **reverse inference**, which Russell Poldrack described in 2006. The inference gets strong only when a region is active for one job and few others.

**Three kinds of evidence, three kinds of question.**

| Method | What it shows | What it cannot show |
|---|---|---|
| Scan (fMRI) | Where blood flow rises during a task | That the area is needed for the task |
| Lesion or injury | What is lost without the area | How the area normally works |
| Stimulation | What the area can trigger | Whether it is the only route |

When all three agree, the case is strong. Wilder Penfield's operations in the 1930s to 1950s, in which he touched the exposed cortex of awake patients, produced movements and memories on demand, which is why maps of the motor strip are still drawn from his work.

?? In the worked example, the amygdala is active in 400 trials and 160 involve fear. What does that tell you?
- Fear is certain whenever the amygdala is active.
- *Amygdala activity raises the chance of fear to 40%, but it is only a clue.
- The amygdala is never involved in fear.
- The numbers prove the amygdala has no other jobs.
>> Reverse inference works backwards from activity to mental state, and it is only as strong as the area is specific.

## 4
**Under the hood (specialist).**

**How fMRI works.** The scanner does not see neurons fire. It measures the BOLD signal, a change in the magnetic properties of blood as oxygen levels shift. Active neurons use oxygen; blood flow overshoots a few seconds later. So the signal is slow (peaking about 5 seconds after the event) and indirect. Typical voxels are 2 to 3 millimetres across and hold hundreds of thousands to millions of cells. A study compares conditions with a statistical model, usually a general linear model fitted voxel by voxel.

**Known limits.**

- **Multiple comparisons.** With tens of thousands of voxels, some pass a threshold by luck. In a famous 2009 demonstration, Bennett and colleagues put a dead salmon in a scanner, showed it photographs, and found "active" voxels until they corrected for the number of tests.
- **Circular analysis.** Vul and colleagues (2009) argued that many reported correlations between brain activity and personality were inflated, because researchers picked voxels using the same data they then tested.
- **Cluster inference.** Eklund, Nichols and Knutsson (2016) found that some widely used software gave false positive rates far above the nominal 5% in certain settings. The field has since changed its methods.
- **Reverse inference** (above), and small samples that give unstable results.

**Better methods.** Multivoxel pattern analysis trains a classifier to tell conditions from the pattern across voxels, rather than average activity, which can reveal information that average activation hides. Intracranial recordings, EEG and MEG trade spatial detail for timing.

**Where AI meets it.** The connection is real and runs in several directions.

- *Brain as inspiration.* Artificial neurons began as a sketch of nerve cells, and the layered design of [[cnn-architectures]] owes much to what Hubel and Wiesel found in the visual cortex. The analogy is loose: real neurons spike, run on chemistry and rewire themselves, and learning in the brain does not use [[backprop]] in any known simple form.
- *Networks as models of the brain.* Yamins and colleagues (2014) found that a convolutional network tuned only to recognise objects ended up with internal layers that predicted responses recorded in monkey visual cortex better than earlier models.
- *Models as decoders.* Tang and colleagues (2023) used a [[language-model]] together with fMRI to reconstruct the gist of stories people heard or imagined, working only for the person it was trained on, and only with their cooperation. This is meaning-level decoding, not literal mind-reading.
- *The same question, turned around.* Opening up a [[network]] to see what its parts do, in [[interpretability]], faces the same trap as brain scans: finding a unit that responds to something does not show it is the thing's "centre".

?? Why was the dead salmon experiment run?
- To show that fish have no brains.
- *To show that thousands of statistical tests will give false "activity" unless corrected.
- To test how salmon think.
- To prove fMRI cannot measure living brains.
>> Uncorrected tests across many voxels produce chance findings, even in a dead fish.

## 5
**Open problems in the field.**

- **How brain activity becomes experience.** The "hard problem" (Chalmers, 1995) asks why any physical process feels like something. Some researchers pursue neural correlates of consciousness; others doubt the question is framed well. Positions differ and no account has won.
- **Reproducibility.** Studies linking brain structure to behaviour in small samples often fail to hold up. Marek and colleagues (2022) analysed thousands of people and showed that typical brain-wide association effects are small, so samples in the thousands are needed. Whether many earlier findings survive is still being tested.
- **Free will and timing.** Libet's 1983 experiments, which seemed to show brain activity before people felt they chose to move, have been read in many ways. Later work suggests the early signal may reflect background fluctuation rather than a decision already made. This is debated.

**Where it meets AI.** Brain-score style tests compare networks with brain recordings, asking which model best predicts neural responses. Models trained on language or vision often do surprisingly well, yet architecture and training data can matter in ways that are hard to separate. A second question runs the other way: does a system that matches brain recordings share the brain's way of working, or merely a similar output? No one yet knows how to tell. Tang and colleagues (2023) also raised mental privacy: if decoders improve, who controls the data from a scan?

**Still unknown.** How patterns of activity across billions of cells give rise to a single thought, and what level of description (cells, circuits, networks, computations) is the right one for explaining a mind.

?? What did Marek and colleagues (2022) show about studies linking brain scans to behaviour?
- Such links are always large and easy to find.
- *Typical effects are small, so samples of thousands are needed for reliable results.
- Scans cannot be used for research.
- Samples of twenty people are enough.
>> Small samples overestimate small effects, so large datasets were needed to find out what is real.

@@ mnemonics-expertise
say: Memory champions and experts do not have bigger raw memories: they store material in organised, meaningful chunks and places that make a lot easier to hold, within their own field.
mixup: Expertise does not make memory better in general. A chess master recalls a real game position almost perfectly and a random arrangement of the same pieces barely better than a beginner does.
real: In 1980 Anders Ericsson, William Chase and Steve Faloon reported a student, called S.F., who started with a normal memory span of about seven digits. After roughly 230 hours of practice over about two years, he could recall around 80 digits read to him. He did it by turning digit runs into running times, since he was a keen runner, and then grouping those times into larger structures. When the researchers switched to letters, his span fell back to about normal.

## 1
Try to remember this string: 1 4 9 2 1 7 7 6 2 0 0 1. Twelve separate numbers is a lot.

Now notice what it is: 1492, 1776, 2001. Three dates, each already meaningful to you. You have not made your memory bigger. You have packed twelve items into three, using what you already know.

That is the secret of most memory feats. A chess master looks at a board for five seconds and sees a handful of familiar patterns, not 25 separate pieces. A doctor who knows thousands of medical terms can hold a long case history because each symptom hooks onto other facts. Memory competitors do something related: they turn a list into a walk through a familiar house, placing each item in a room.

So the trick is not room in the head. It is organisation: using meaning, patterns and places to make big things small. This idea is called **mnemonics and expert memory**.

?? Why can a chess master remember a real game position far better than a beginner can?
- Their memory holds more raw items.
- *They see familiar patterns of pieces, so many pieces count as a few chunks.
- They look at the board for longer.
- They write the position down first.
>> Knowledge turns many separate pieces into a few meaningful chunks.

## 2
**Mnemonics** are methods that make information easier to hold by tying it to something meaningful: a place, a picture, a rhyme, a story. **Expert memory** is the strong memory a person builds for material in their own field after years of practice.

The two share a mechanism. Ordinary memory has a small limit on what you can keep in mind at once ([[working-memory]], a few items at a time). Experts and mnemonists get round it by [[chunking-capacity|chunking]] material into larger units and by linking new items to knowledge already stored in [[long-term-memory]]. This works through deeper encoding ([[levels-processing]]): thinking about meaning leaves a stronger trace than repeating sounds.

**Where you meet it.** Memory contests, chess masters, doctors learning thousands of terms, actors learning scripts, and any student using acronyms or a "memory palace".

**What it is not.** It is not a bigger capacity that carries over to everything. A champion who can learn a shuffled pack of cards in under a minute has the same ordinary memory for names or shopping as anyone else, unless they apply a method there too. Their skill is trained and narrow.

**How to think about it.** Think of a library. A beginner's memory is a pile of books on the floor, where each new book has to be remembered separately. An expert has shelves, labels and a catalogue, so each new book slots into a place and can be found again. The shelves took years to build. The learning side of this is [[memory]]; the cue side is [[retrieval-cues]]; and the working-memory limit in the background is the reason organisation matters at all.

?? What do memory champions mainly rely on?
- A naturally huge raw memory.
- *A trained method that links items to places or pictures they already know.
- Special brain structure from birth.
- Never forgetting anything.
>> Studies find champions mostly use organised techniques, and trained novices can improve a lot.

## 3
**Two methods worked by hand.**

**Chunking.** Take the digits 3 1 4 1 5 9 2 6 5 3 5 8. Read as 12 separate digits, they overload working memory. Split them into three chunks of four (3141, 5926, 5358) and you hold three items. If you know they are the first digits of pi, they collapse into a single chunk, because now they mean something to you.

**The method of loci (memory palace).** Pick a route you know well with fixed stops, such as your front door, hall, kitchen, table, and bed. To remember a shopping list of milk, eggs, bread, apples and tea, place a vivid, odd image at each stop:

| Stop | Item | Image to picture |
|---|---|---|
| Front door | Milk | A waterfall of milk pouring over the doorstep |
| Hall | Eggs | Eggs hatching on the coat stand |
| Kitchen | Bread | A loaf wearing sunglasses on the hob |
| Table | Apples | Apples juggling themselves |
| Bed | Tea | A giant teabag as your pillow |

To recall, walk the route in your mind and read off the images. The route gives you order for free and the odd images give you strong cues. The loci method goes back to ancient Greek and Roman teachers of speech, who used it to remember long speeches.

**The chess result, step by step.** In 1973 Chase and Simon showed players real positions from games and random shuffles of the same pieces, for about five seconds. Masters recalled far more pieces from real positions (far more than novices did), but with random positions, masters and novices did about equally poorly. If memory had simply been better, the masters would have beaten novices on both. The advantage came from knowing patterns, which random positions lack.

?? In the chess experiment, why did masters do no better than novices on random positions?
- Masters did not try on those positions.
- *Their advantage came from recognising familiar patterns, which random positions do not contain.
- The positions were too easy.
- Novices have a larger memory.
>> No familiar chunks exist in random arrangements, so the expert's advantage disappears.

## 4
**Under the hood (specialist).**

**Chunking and templates.** Miller (1956) described a limit of about "seven plus or minus two" items. Later work (Cowan, 2001) argues for about four chunks when rehearsal and grouping are controlled. Gobet and Simon (1996) proposed that master chess players store large retrieval structures called templates, with slots that can be filled, and that these are built up over years of exposure to positions, with estimates of tens of thousands of stored patterns. That estimate is debated, but the idea of a stored library of patterns has strong support.

**Long-term working memory.** Ericsson and Kintsch (1995) argued that experts do not enlarge short-term memory; they use stable retrieval structures in long-term memory that let them keep material accessible through cues, so interrupting an expert hurts less than it hurts a novice.

**Deliberate practice and its limits.** Ericsson, Krampe and Tesch-Römer (1993) argued that expert performance comes from long, structured practice with feedback. Macnamara, Hambrick and Oswald (2014) pooled studies and found that deliberate practice explained only a modest share of the differences between people, large in games and music, small in some professions. Practice matters, but it is not the whole story, and what else matters (starting age, training quality, ability) is disputed.

**What brains show.** Maguire and colleagues (2003) found no structural brain differences between top memory competitors and others; competitors used the spatial memory areas more while memorising. Dresler and colleagues (2017) trained novices for six weeks with the method of loci and found their recall of word lists roughly doubled, with changes in how brain networks worked together. London taxi drivers who learn the city's streets show larger posterior hippocampi (Maguire and colleagues, 2000), which suggests that experience can reshape brain regions.

**Where AI meets it.** The connection is partial and often an analogy.

- *Chunking as learned compression.* [[tokens]] are a chunking scheme: common strings become single units. The loose parallel is that both reduce load. But models do not use meaning to chunk; frequency does the work.
- *External memory.* People use notebooks and palaces; [[rag]] lets a [[language-model]] look things up instead of carrying everything in its weights. The limit on a model's [[context]] is a different kind of limit from human working memory, so be careful with the comparison.
- *Cognitive architectures.* The Soar architecture (Laird, Newell and Rosenbloom) included a "chunking" mechanism that turned solved sub-problems into stored rules, directly inspired by this research.

?? What did Chase and Simon's 1973 chess study suggest about expert memory?
- Masters have larger short-term memories for every kind of material.
- *Masters store many familiar patterns, so their advantage vanishes on random positions.
- Beginners remember more than masters.
- Masters never forget.
>> The expert edge is knowledge of patterns, not general capacity.

## 5
**Open problems in the field.**

- **How much is practice, and how much is the person?** The Macnamara meta-analysis (2014) pushed back on the strong form of the "10,000 hours" claim popularised from Ericsson's work. Ericsson and others replied that the studies mixed in activities that were not deliberate practice. The debate over how to measure quality of practice is not settled.
- **How does skill transfer?** Training on one memory task rarely improves others. Reviews of brain-training programmes (for example Simons and colleagues, 2016) found little good evidence that they improve everyday thinking. Whether any training broadens memory beyond the trained task is still open.
- **How do experts really retrieve?** Template theory and long-term working memory both explain much, but there is still no agreed account of how a master's chunks are stored and retrieved so quickly.

**Where it meets AI.** One idea is that large models may form something like chunked, reusable patterns inside their layers, and some interpretability work looks for such stored features ([[interpretability]]). Another is that systems with external memory raise a design question that human experts have already answered, which is that remembering well depends on organisation, not on how much you hold. Evidence that these parallels go deep is thin, and several are better treated as design hints than as findings.

**Still unknown.** Whether there are limits to expertise that practice cannot move, and how to teach organisation (not just facts) so that ordinary learners build their own shelves faster.

?? What did Dresler and colleagues (2017) find when they trained novices in the method of loci?
- Nothing changed.
- *Their recall of word lists roughly doubled in six weeks, with changes in brain networks.
- They became worse at everyday memory.
- They needed years to improve.
>> A trained method, not special talent, produced a large improvement in a short time.

@@ moral-development
say: Children begin by following rules and avoiding punishment, then grow towards weighing intentions, fairness and shared principles, though how this happens, and how far it is the same across cultures, is still argued over.
mixup: Kohlberg's stages are often taught as a fixed ladder every person climbs. They have been criticised as too narrow, built mostly from a small group of American boys and men, and too tied to one way of reasoning about justice.
real: Around 1930 the Swiss psychologist Jean Piaget told children short stories in pairs. In one, a boy called John accidentally breaks 15 cups when he opens a door. In the other, a boy called Henry breaks one cup while trying to steal jam. Younger children, around six, tended to say that John was naughtier because he broke more. Older children, around ten, tended to say Henry was worse because of what he meant to do. Piaget reported the studies in 1932.

## 1
A four-year-old drops a bowl of strawberries by accident. A different four-year-old throws a bowl on purpose. Ask a very young child who is naughtier and some will point to the one who made the bigger mess. Ask a ten-year-old and nearly all will say the one who did it on purpose, because they now look at what the person meant.

Children also learn rules in different ways. Younger children often treat a rule as a fixed law that exists because a grown-up said so. Older children see rules as agreements that people make and can change, such as swapping the rules of a playground game so it is fair for everybody.

**Moral development** is the study of how this changes as children grow: from "what gets me in trouble?" to "what is fair?" to "what kind of person do I want to be?" Even babies seem to notice some of it: in lab studies, they often prefer a puppet that helps over one that hinders.

?? Why might an older child think a boy who broke one cup while stealing jam is worse than a boy who accidentally broke fifteen?
- Older children do not care about cups.
- *They judge by what the person intended, not just the size of the damage.
- They think accidents are worse.
- They follow adults' rules more strictly.
>> Weighing intention is a mark of more developed moral thinking.

## 2
**Moral development** is how children's thinking and behaviour about right and wrong change with age.

Three classic ideas:

- **Piaget (1932)**: young children see rules as fixed and judge by results; older children see rules as agreed by people and judge by intentions. This grew from [[piaget-stages]], his account of how thinking develops.
- **Kohlberg (1950s to 1980s)**: asked people to reason about dilemmas and described stages in three levels. *Pre-conventional*: right is what avoids punishment or gets rewards. *Conventional*: right is what others expect and what the law says. *Post-conventional*: right follows principles such as justice and rights, even if a law disagrees.
- **Gilligan (1982)** and others: argued that Kohlberg's scheme favoured justice reasoning and overlooked care and relationships as another way people think morally.

Newer work asks what is there from the start. Infants and toddlers react to helping and harming, and 18-month-olds will often help an adult with a dropped object.

**What it is not.** It is not the same as behaviour. A child can reason well about fairness and still push in a queue. It also is not the same as the adult capacity of [[moral-judgement]], which it explains from the angle of growth.

**How to think about it.** Think of growth in two parts that interact: a core of early reactions (like preferring helpers) and a slow build of reasoning that needs other skills, including [[theory-of-mind]], the ability to see what others think and mean. You cannot weigh someone's intentions before you can imagine their mind.

?? Why does weighing intentions depend on theory of mind?
- Because intentions are always visible.
- *You need to understand what another person thinks and means before you can judge their intentions.
- Because adults tell children the intentions.
- It does not depend on it.
>> Judging by intent requires picturing another mind.

## 3
**Kohlberg's method worked through one dilemma.** The Heinz dilemma: a woman is dying of cancer. A druggist has a drug that might save her but charges ten times what it cost to make, far more than her husband Heinz can pay. Heinz cannot raise the money and considers stealing it. Should he?

Kohlberg cared less about the yes or no than the reason given:

| Answer | Reason | Level and stage |
|---|---|---|
| Yes | "If he lets her die he will be blamed." | Pre-conventional, avoiding blame |
| No | "He will go to prison." | Pre-conventional, avoiding punishment |
| Yes | "A good husband looks after his wife." | Conventional, living up to a role |
| No | "Stealing is against the law and laws must be kept." | Conventional, law and order |
| Yes | "Life matters more than property, and the law should be changed." | Post-conventional, principles |

Notice that yes and no can each appear at several levels. That is why the stage comes from the reasoning, not the verdict.

**Piaget's cups, as an argument.**

- Premise: a six-year-old says John (15 cups, accident) is naughtier.
- Premise: a ten-year-old says Henry (1 cup, stealing) is naughtier.
- Conclusion: the weight given to intention rises with age.

A caution: when researchers made the intention clearer, by showing the story as a short film or as simple pictures, many younger children, around five, did use intentions. That suggests Piaget's task partly measured how well they followed the story, so he may have underestimated the youngest children.

**A quick calculation on the infant claim.** In Hamlin, Wynn and Bloom (2007), babies watched a puppet climbing a hill, helped by one puppet and pushed back by another, and were then offered the two puppets to reach for. Suppose, as a made-up illustration, that 14 of 16 babies reached for the helper. If babies chose at random, the chance of 14 or more of 16 is $(120 + 16 + 1) / 65{,}536 \approx 0.002$, about 1 in 500. So a result like that is hard to put down to luck. Whether it shows moral judgement, or a liking for a certain kind of movement, is a separate question, and later labs have found the effect smaller and less consistent.

?? In the Heinz table, why can "yes" and "no" appear at several stages?
- Because Kohlberg did not record answers.
- *Because the stage depends on the reason given, not on the verdict.
- Because everyone is at the same stage.
- Because only one answer is correct.
>> The same decision can come from very different reasoning.

## 4
**Under the hood (specialist).**

**Kohlberg's method and its measurement.** Interviews are scored by trained raters, using manuals that sort reasoning into stages. Kohlberg claimed an invariant sequence, in which people do not skip stages, and a culture-free pattern. Longitudinal studies support order in some settings, but few adults reach stage 5 or 6, and people often reason at different stages in different situations. Rest (1979) designed the Defining Issues Test, a questionnaire that asks people to rank considerations, which is easier to score, and which offers a measure of "post-conventional" reasoning.

**Critiques.**

- *Gender and care.* Gilligan (1982) proposed a care orientation. Large reviews later found only small average differences between men and women in justice reasoning.
- *Culture.* Haidt, Koller and Dias (1993) gave stories about harmless but disgusting acts (such as eating a pet that had died) to people in Brazil and the United States. Lower-income groups were more likely to call them wrong, regardless of harm, which suggests that morality covers more than harm and fairness. Haidt and Graham went on to propose several moral foundations; this theory is itself debated.
- *Reason versus intuition.* Haidt (2001) argued that moral judgements mostly arrive as quick intuitions and that reasoning often follows to justify them. Others hold that reasoning plays a larger role than that.
- *Domains.* Turiel (1983) showed that even young children separate moral rules (do not hit) from conventions (wear a uniform): the first stay wrong even if no authority forbids them. This is hard to square with a single ladder.

**Infant studies.** The Hamlin puppet work has been replicated in some labs and not others. A combined analysis by Margoni and Surian (2018) found a preference for helpers on average, with room for doubt about how large it is and how best to explain it (it may reflect liking for helpful movement, not moral evaluation).

**Where AI meets it.** The links are specific but the analogies are loose.

- *Learning values from examples.* Moral development research on how children pick up norms from approval and disapproval is a distant relative of [[rlhf]], where people's preferences train a model. A model has no childhood, so "development" is a figure of speech.
- *Cultural spread.* The Moral Machine experiment (Awad and colleagues, 2018) collected about 40 million decisions from people in many countries on driving dilemmas, and found preferences that varied by region. This shows that "what people think is right" is not uniform, which matters for [[alignment]] and for [[fairness]].
- *Principles as training signals.* [[constitutional]] methods write principles down and train against them, a bit like the post-conventional idea of reasoning from principles. Delphi (Jiang and colleagues, 2021) trained a model on crowd-sourced judgements, and it often gave sensible answers but was easy to push into odd ones, a reminder that matching human verdicts is different from having moral understanding.

?? What did Haidt, Koller and Dias (1993) suggest about morality?
- That all cultures share exactly the same moral reasoning.
- *That people in some groups treat harmless but disgusting acts as wrong, so morality is wider than harm and fairness.
- That children have no morality.
- That morality is learned only at school.
>> Their results challenged a harm-and-justice-only view of morality.

## 5
**Open problems in the field.**

- **Is there an inborn core?** Hamlin and colleagues (2007) reported that babies prefer helpers. Others argue that the babies respond to simple features of the movements. Margoni and Surian (2018) pooled the studies and found a modest overall preference. The question of how much early moral sense is built in remains open.
- **Culture and development together.** Henrich, Heine and Norenzayan (2010) argued that psychology's samples are mostly from Western, educated, industrialised, rich and democratic societies, which are unusual. Kohlberg's scheme was built from such samples. Cross-cultural work on how norms about fairness develop shows that children in different societies split resources differently (Blake and colleagues, 2015), with fairness expectations appearing at different ages.
- **Reasoning and action.** Knowing what is right does not guarantee doing it. How judgement, emotion and self-control combine in children's real behaviour is only partly understood.

**Where it meets AI.** A live question is whether a model's stated reasons about right and wrong reflect how it decides, or are explanations made afterwards, which echoes the intuition-then-justification debate in people. Another is whose values to build in, given that surveys such as the Moral Machine show disagreement between and within countries. Researchers also ask how to test a model's moral behaviour with evaluations ([[evals]]) when the "right" answer is contested. Be wary of claims that a model is at a particular Kohlberg stage: the stage scheme was built for human reasoning, and there is no agreed way to apply it to machines.

**Still unknown.** How a mind goes from early social reactions to principled judgement, how much of that path is the same everywhere, and whether any measure of "moral maturity" can be fair across cultures.

?? What did Henrich, Heine and Norenzayan (2010) point out?
- That psychology only studies children.
- *That most psychology samples come from unusual Western, educated, rich societies, so results may not be universal.
- That moral stages are inborn.
- That Kohlberg's results were all faked.
>> Findings from narrow samples may not describe people everywhere.

@@ multiple-intelligences
say: Some theories divide intelligence into several separate abilities, but test results show abilities overlap strongly, and researchers mostly describe one general factor with narrower skills beneath it.
mixup: "Multiple intelligences" and "learning styles" are two different ideas, and the second has almost no support. Gardner's theory is about kinds of ability; the claim that people learn better when taught in their preferred style (visual, auditory, hands-on) has failed most careful tests.
real: In 1904 the English psychologist Charles Spearman gathered school marks for a small group of pupils in subjects such as Classics, French, English, mathematics and music, along with a test of pitch discrimination. He noticed that children who did well in one subject tended to do well in the others, with every correlation positive. He proposed a single general ability, which he called g, behind them all. Howard Gardner argued in 1983, in his book Frames of Mind, that this picture was too narrow.

## 1
Think about three friends. One plays piano by ear, one can fold a map in her head and find any shortcut, and one is brilliant at calming an argument. It is natural to say each is clever in a different way.

Howard Gardner turned that feeling into a theory in 1983: people have several separate **intelligences**, such as musical, spatial, bodily, social and mathematical. The idea spread through schools, because it says every child has a strength.

Many psychologists agree about the kindness of that message but not about the science. When you test large groups of people on many different skills, the scores tend to travel together. People who are quick at one mental task are, on average, a bit quicker at others. Musicians are not worse at maths than everyone else, on average. So most researchers describe a general ability with many narrower skills below it, rather than eight or nine separate ones.

?? Why do many psychologists doubt that the "intelligences" are fully separate?
- Because nobody is good at music.
- *Because scores on different mental tests usually correlate positively, so abilities overlap.
- Because tests cannot measure anything.
- Because children have only one skill.
>> Positive correlations across tests point to something shared as well as the particular skills.

## 2
**Multiple intelligences** is Gardner's proposal that human ability consists of several relatively independent capacities. His original list (1983) had seven: linguistic, logical-mathematical, spatial, musical, bodily-kinaesthetic, interpersonal and intrapersonal. He later added a naturalist intelligence. He based the list on evidence such as brain damage that harms one ability and spares others, the existence of prodigies and people with unusual patterns of skill, and distinct developmental paths.

**Where you meet it.** In teacher training, in lesson planning ("include something for every intelligence"), and in popular talk about emotional intelligence.

**What it is not.** It is not the same as *learning styles*, the claim that a "visual learner" learns better from diagrams than from words. Gardner himself has said his theory does not imply that. Reviews of the learning-styles claim (Pashler and colleagues, 2008) found that the necessary evidence, that matching teaching to style improves results, was missing.

**How to think about it.** Mainstream research describes ability as a hierarchy: a general factor at the top ([[intelligence-g]]), a few broad abilities in the middle (such as reasoning, memory, speed), and many narrow skills at the bottom. The multiple-intelligences idea is a challenge to the top level, and it can be right about the bottom level (people really do differ in specific strengths) while being weaker on whether those strengths are independent. A related split that has more support is [[fluid-crystallised]], which separates solving new problems from using accumulated knowledge. The measuring side of all this is [[measuring-intelligence]].

?? What is the strongest criticism of the learning-styles idea?
- Teachers dislike it.
- *Studies have not shown that teaching to someone's preferred style improves their learning.
- It is too expensive.
- It only works for adults.
>> The key test, matching style to method and seeing better results, mostly failed.

## 3
**Why a general factor appears: a small example.** Suppose four tests (vocabulary, number series, shape rotation, and a music pitch task) given to a large group of people, and the correlation between every pair comes out near 0.5. Each pair shares $0.5^2 = 25\%$ of its variance, which is a lot for tests that look so different.

A one-factor model says: each score = (loading on g) + (a part special to that test). If every test loads $0.71$ on g, then two tests share $0.71 \times 0.71 \approx 0.5$ in correlation, matching the data. Each test then has $0.71^2 \approx 50\%$ of its variance accounted for by g and 50% by its own skill and error.

That does not make the specific parts unreal. Half of the variation in each test is not g. Gardner's theory asks you to look at that other half, and many specific abilities (spatial, musical) do show some independence. The dispute is mostly about how large the shared part is and what to call it.

**How you would test "learning styles" properly.** The design that matters is a crossing:

| | Taught visually | Taught verbally |
|---|---|---|
| Learners who say "visual" | Group A | Group B |
| Learners who say "verbal" | Group C | Group D |

The style claim predicts that A and D do best, and B and C worse. In the well-run studies Pashler and colleagues reviewed, that crossover pattern did not appear: the teaching method that worked best, such as pictures for a map and words for a poem, worked best for nearly everyone.

**Check with your own life.** If skills were fully independent, being good at maths would tell you nothing about reading. In the real world it tells you a little, and that "a little" is what the correlation 0.5 measures.

?? If two tests correlate at 0.5, what fraction of their variance do they share?
- 50%
- *25%
- 5%
- 100%
>> The shared variance is the correlation squared: 0.5 × 0.5 = 0.25.

## 4
**Under the hood (specialist).**

**Factor structure.** Spearman (1904) proposed one factor. Thurstone (1938) argued for several "primary mental abilities". Carroll (1993) re-analysed hundreds of datasets and proposed a three-stratum model: g at the top, about eight broad abilities in the middle, and many narrow ones below. It was merged with the Cattell-Horn theory into the CHC model, now the usual basis for modern intelligence batteries. Hierarchical and bifactor models fit the data better than a single factor and better than models with several uncorrelated factors.

**Tests of Gardner's list.** Visser, Ashton and Vernon (2006) tested measures of Gardner's intelligences and found most correlated positively with g, with the exceptions being bodily-kinaesthetic and, for some tasks, musical skill, which behaved more independently. Gardner's reply is that tests of the sort used reflect only part of each intelligence, and that his criteria are not mainly statistical. Critics (for example Waterhouse, 2006) say there is little empirical backing for the neural independence he claims.

**Why a general factor?** Two accounts compete. In process overlap theory (Kovács and Conway, 2016) every test draws on several processes, and tests overlap because they share some of those processes, so g is a statistical result of that overlap. In mutualism (van der Maas and colleagues, 2006) abilities start separate but support each other's growth, producing positive correlations. Neither requires one single mental "engine".

**Emotional intelligence.** Salovey and Mayer (1990) defined it as the ability to perceive and manage emotions, and Goleman (1995) popularised it. When measured as an ability, with test questions, it correlates modestly with general ability; when measured by questionnaires about oneself, it overlaps heavily with personality traits. Claims that it matters more than IQ for success outran the evidence.

**Where AI meets it.** The link is real but easy to overstate.

- *The same statistics on machines.* Researchers have run factor analysis on language models' scores across many [[benchmarks]] and found a positive manifold: models good at one benchmark tend to be good at others, with a general factor plus narrower ones. That mirrors the human picture, but the cause is plausibly different, since scale and training data raise many scores together.
- *What counts as "intelligence" in AI.* Chollet (2019) argued that skill on a task is not intelligence: what matters is how efficiently a system acquires new skills from little experience, and proposed the ARC puzzles as a test. This is a "general ability" claim of its own, and it has been contested.
- *Narrow skills, specialised models.* An AI system can be superhuman at one narrow skill and weak at another, a pattern some use to argue for multiple capacities and others use to say that breadth is the missing general part ([[generalisation]], [[evals]]).

?? What do Carroll's three strata represent?
- Three separate intelligences.
- *A general factor at the top, broad abilities in the middle, and narrow skills at the bottom.
- Three age groups.
- Three kinds of test.
>> It is a hierarchy that combines g with specific abilities.

## 5
**Open problems in the field.**

- **What is g?** A single brain property, a result of overlapping processes (Kovács and Conway, 2016), or growth that supports itself (van der Maas and colleagues, 2006)? All of them reproduce the positive manifold, so the data alone do not separate them.
- **Do narrow abilities matter?** The question is whether specific abilities such as spatial skill add predictive power once g is accounted for. Studies of young people in the United States (the Project Talent and the SMPY longitudinal work of Lubinski and Benbow) found that spatial ability predicts later success in technical fields beyond verbal and mathematical scores, a point that favours a role for specific abilities. How far this supports Gardner's claims is debated.
- **Learning styles stay popular.** Surveys of teachers in several countries find most believe in them, despite the evidence. Researchers study why a clear negative result has not spread, and how to correct it without dismissing teachers' real wish to meet each child's needs.

**Where it meets AI.** Recent work asks whether language-model abilities are better described by one factor or by several, and whether the structure changes as models grow. Evaluation results can be misleading when one benchmark's score rises because other abilities are being mixed in, which is the old problem of psychometrics: what a test measures is not always what its name says. Another open question is whether a system that improves quickly on many separate tasks has something like g, or only a large collection of skills.

**Still unknown.** Whether human ability has a single biological source, and what the right words are for the strengths that do not appear on tests.

?? What did Visser, Ashton and Vernon (2006) find when they tested Gardner's intelligences?
- None of them could be measured.
- *Most correlated positively with general ability, with a few acting more independently.
- All were completely separate.
- They matched learning styles exactly.
>> The evidence shows overlap more than the strong separation the theory predicts.

@@ multisensory
say: The brain combines sight, sound, touch and the other senses, giving more reliable estimates than any one sense alone, and sometimes producing illusions when the senses disagree.
mixup: The senses do not simply add up or take turns. When they disagree, the brain tends to trust the one that gives the more reliable information, which is why vision usually wins for location and hearing for timing.
real: In 1976 Harry McGurk and John MacDonald in Britain dubbed a sound onto a video of a face. The face mouthed "ga" while the soundtrack played "ba". Most adults reported hearing "da", a sound in between, even though the sound itself had not changed. Shut your eyes and you hear "ba". They found the effect by accident, when they asked a technician to dub a different sound onto a video, and it has been used ever since to show that seeing a speaker's lips changes what we hear.

## 1
In a cinema, the voices come from loudspeakers at the sides, yet you feel the actor on the screen is talking. A ventriloquist's puppet seems to speak while the performer's lips barely move. In both cases your brain has two clues, a sound and a moving mouth, and it decides they belong together. It places the voice where you can see the mouth.

This is useful. In a noisy room, watching a person's lips helps you follow what they say. When you walk through a market, the smell, sight and sound of a stall together tell you more than any one of them.

But the same habit can fool you. Play a recording of "ba" over a video of lips saying "ga" and you will hear "da". Your brain has merged the two, and what you hear is its best compromise. **Multisensory perception** is this merging of the senses.

?? Why does a film's voice seem to come from the actor's mouth?
- The speakers are inside the screen.
- *The brain combines sound and sight and assigns the voice to the moving mouth.
- Your ears are on the screen.
- The sound arrives faster than the picture.
>> When sound and sight match in timing, the brain binds them and trusts the more precise location, which is vision.

## 2
**Multisensory perception** is how the brain combines information from different senses into one experience of the world. It lets you judge an object's size by looking and touching, and a speaker's words by hearing and watching.

**Why it helps.** Each sense is noisy. Combining them gives a more accurate estimate than any single one could. Seeing a speaker's face in a noisy room is, according to a classic study (Sumby and Pollack, 1954), worth roughly the same as making the sound much clearer, an increase of the order of 15 decibels.

**Why it sometimes goes wrong.** If the combination is forced when the clues truly disagree, the result is an illusion:

- **Ventriloquism effect**: sound seems to come from the visible source.
- **McGurk effect**: lip movements change which speech sound you hear.
- **Rubber hand illusion**: stroking a hidden hand and a visible fake hand together makes the fake one feel like yours (Botvinick and Cohen, 1998).
- **Sound-induced flash illusion**: one flash with two beeps looks like two flashes (Shams and colleagues, 2000).

**What it is not.** It is not a sixth sense, and the senses are not separate boxes that only meet at the end. Even early sensory areas of the cortex receive input from other senses.

**How to think about it.** The expert picture is a weighing scale: each sense gives an estimate and a reliability, and the brain gives more weight to the reliable one. It builds on [[vision-basics]], the strongest input for place, and on [[hearing-speech-perception]], where the McGurk effect lives. A close relative in the machine world is [[multimodal]] AI, which learns from text, images and sound together.

?? According to the weighing-scale picture, what decides which sense wins when they disagree?
- Always vision.
- *The one whose information is more reliable in that situation.
- The one that arrives first.
- The one the person prefers.
>> The brain weights each sense by how trustworthy its signal is.

## 3
**Reliability weighting, worked by hand.** Suppose you try to locate a source. Vision says it is at 0 degrees and hearing says 8 degrees. Vision is precise (spread, or standard deviation, 1 degree). Hearing is vaguer (standard deviation 4 degrees).

The weights follow the inverse of each variance:

$$w_V = \frac{1/1^2}{1/1^2 + 1/4^2} = \frac{1}{1.0625} \approx 0.94, \qquad w_A = 0.06$$

Combined estimate: $0.94 \times 0 + 0.06 \times 8 \approx 0.47$ degrees. The sound is pulled almost entirely to the seen location, the ventriloquism effect.

The combined estimate is also more precise than either alone: its variance is $1 / (1/1 + 1/16) = 0.94$, a standard deviation of about 0.97 degrees, slightly better than vision alone at 1.

**When vision is blurred.** Make vision vaguer, say standard deviation 8 degrees, and keep hearing at 4. Now $w_V = (1/64)/((1/64) + (1/16)) = 0.2$ and $w_A = 0.8$. The estimate is $0.2 \times 0 + 0.8 \times 8 = 6.4$ degrees. Sound now wins. Alais and Burr (2004) found this pattern in people: a blurred light let a sound pull the perceived location towards itself.

**The McGurk effect, step by step.**

| Source | What it says |
|---|---|
| Ears | "ba" (lips closed at the start) |
| Eyes | "ga" (mouth open at the back) |
| Brain's compromise | "da" (a sound that fits both rather well) |

People differ: some hear "da" almost every time, others rarely or never, so the effect is a tendency, not a law.

?? In the worked example, why does sound win when vision is blurred?
- Hearing is always better.
- *The weights follow reliability, so the less reliable sense (now vision) gets less weight.
- Blurring changes the sound.
- The brain ignores blurred pictures.
>> Weight is proportional to one over the variance, so a vaguer sense counts for less.

## 4
**Under the hood (specialist).**

**Maximum-likelihood integration.** Ernst and Banks (2002) tested whether people combine vision and touch the way a statistician would. Participants judged the height of a ridge using sight, touch, or both, with noise added to the visual image. The weights they gave each sense, and the improvement in precision from combining, matched the predictions of the inverse-variance rule above. The formula for the combined estimate is

$$\hat{s} = \frac{\sigma_A^2 \, s_V + \sigma_V^2 \, s_A}{\sigma_V^2 + \sigma_A^2}, \qquad \sigma^2_{VA} = \frac{\sigma_V^2 \sigma_A^2}{\sigma_V^2 + \sigma_A^2}.$$

**Causal inference.** The rule above assumes that the two clues come from one source. Körding and colleagues (2007) proposed that the brain also asks whether they do. If the sound and sight are close in space and time, it fuses them; if they are far apart, it treats them as two separate things. This explains why the ventriloquism effect fades when the gap becomes large. Magnotti and Beauchamp (2015) used the same idea for the McGurk effect.

**Where it happens in the brain.** Stein and Meredith (1993) found neurons in the cat superior colliculus that respond far more strongly to a combined sight and sound than to either alone, especially when they come from the same place and time. Later work found influences from other senses at early stages of cortex (Ghazanfar and Schroeder, 2006), so merging is not left until late.

**Limits and open arguments.**

- People differ widely in how often they report the McGurk effect, and how well that predicts real-life benefit from watching faces is unclear.
- The "optimal" model fits many tasks but not all, and real tasks may not require full Bayesian reasoning.
- The brain also recalibrates itself, shifting its sense of where a sound is after long exposure to mismatches.

**Where AI meets it.** Here the link is direct.

- *Joint models.* [[multimodal]] systems learn a shared [[embedding]] for text and images. [[clip]] (Radford and colleagues, 2021) trained on hundreds of millions of image and caption pairs, so a photo and its description land near each other, the machine counterpart of two senses agreeing about one object.
- *Lip reading for speech.* AV-HuBERT (Shi and colleagues, 2022) trained on audio and video of talking faces, and was more accurate in noise than audio-only models. That echoes Sumby and Pollack's finding for people.
- *Sensor fusion.* A self-driving car that combines camera and radar, weighting each by its uncertainty, uses the same maths as the inverse-variance rule. Engineers usually do it with a Kalman filter.

The analogy is looser than it looks: most multimodal networks learn their weights from data, and nothing guarantees they match reliability the way the brain's rule does.

?? What did Körding and colleagues (2007) add to the reliability-weighting picture?
- They showed the senses are never merged.
- *They proposed that the brain also infers whether the signals come from one source or two before fusing them.
- They proved vision always wins.
- They removed the need for weights.
>> Deciding whether cues belong together comes before deciding how to combine them.

## 5
**Open problems in the field.**

- **How are cues bound?** The brain must decide which sounds belong with which sights, in clutter. Causal inference models (Körding and colleagues, 2007) give a framework, but how neurons carry it out is not known. Whether early sensory areas do real merging, or only receive signals that modulate them, is debated (Ghazanfar and Schroeder, 2006).
- **Development.** Newborns may mix their senses more than adults, and some people with synaesthesia link them in fixed ways. How experience tunes the merging, including in people born deaf or blind, is under study. Sensory substitution, which feeds touch or sound patterns in place of sight (an idea from Bach-y-Rita in the 1960s), shows brains can learn new mappings, but how rich the resulting experience is remains contested.
- **How good is "optimal"?** Many studies show near-optimal weighting, but critics note that flexible models can fit almost any pattern, so the tests need care.

**Where it meets AI.** Whether large [[multimodal]] models truly bind sight and language, or lean on one over the other, is an active question. Studies of such models have found that they sometimes ignore the image and answer from text habits, so a combined system is not guaranteed to be using all its inputs. Another is resilience: people are fooled by cross-modal illusions only in odd cases, but models can be thrown by small changes in one input. The two kinds of error are not the same, and comparing them shows which parts of human integration are still unmatched.

**Still unknown.** How a brain, or a model, learns without supervision which signals belong together, and how it builds a single world from streams that arrive at different speeds.

?? What did Ernst and Banks (2002) show?
- That touch is more accurate than sight.
- *That people combine sight and touch in close to the statistically best way, weighting each by its reliability.
- That the senses never combine.
- That people ignore noise.
>> Their results matched the inverse-variance rule, including the gain in precision.

@@ neurodiversity
say: Neurodiversity is the view that conditions such as autism, ADHD and dyslexia are natural variations in how brains work, bringing real difficulties and real strengths, so the aim is often to adjust the world as well as to support the person.
mixup: Neurodiversity does not say that these conditions are never difficult or that nobody needs medical help. It says that difference is not the same as defect, and that much of the disadvantage comes from how places and tests are designed. Many people, including autistic people with high support needs and their families, disagree about how far the framing fits.
real: In the late 1990s the Australian sociologist Judy Singer, who has described herself as being on the autism spectrum, and the American journalist Harvey Blume began using the word "neurodiversity", Singer in a thesis and Blume in a 1998 article in The Atlantic. The word came out of online autistic communities, which argued that they should be treated as a minority group with its own ways of thinking, not just as patients.

## 1
Some people walk faster, some slower. Some are left-handed. Some find a noisy room exciting and others find it impossible to think. In everyday life we accept most of these differences without calling anyone broken.

**Neurodiversity** applies that thought to how brains work. Some children find reading letters hard but are very good at seeing the shape of a whole problem. Some find it hard to sit still or to switch tasks, but can throw themselves into something that interests them for hours. Some find small talk exhausting but notice details that others miss.

The idea is that these are natural differences, like variety in a forest. They bring challenges, because the world is built for one common way of thinking, and also strengths. So the question becomes both "how can we support this person?" and "what can we change so the room, the test or the job suits more kinds of mind?"

?? What does neurodiversity say about a difference such as dyslexia?
- It is a disease that must be cured.
- *It is a natural variation that brings both challenges and strengths, and the setting can often be adjusted.
- It does not exist.
- It only affects adults.
>> The view treats difference as part of normal human variety, without denying the difficulties.

## 2
**Neurodiversity** is the idea that differences in how brains work, including autism, ADHD, dyslexia, dyspraxia and others, are part of normal human variation. The word **neurodivergent** describes someone whose mind works in a way that differs from the typical, and **neurotypical** describes the common pattern.

**Two ways of seeing the same person.**

- **Medical model**: the condition is a disorder in the person, and the aim is to treat or reduce it.
- **Social model**: much of the disadvantage comes from the setting. A student with dyslexia is not disabled in a world with audio books and extra reading time; they are disabled by timed written tests.

Neurodiversity is closer to the social model, but most people use both: support for the person and changes to the setting.

**Where you meet it.** Schools offering extra time, quiet rooms, or other ways to show knowledge; employers adjusting interviews, tasks and workplaces; and online communities.

**What it is not.** It is not a claim that every difference comes with a special talent. Some people have high support needs, learning disabilities or severe distress, and reducing that suffering matters. It is also not a single scientific theory, but a movement and a way of framing.

**How to think about it.** The expert view is that traits vary along continua, like height, and that where a trait becomes a "condition" depends on how much it limits a person in their setting. The biological basis is real but spread out: differences link to how areas of the brain develop and connect ([[brain-regions]]) and to many small genetic influences, not single genes ([[genes-behaviour]]).

?? What does the social model of disability emphasise?
- That nobody is ever disabled.
- *That much of the disadvantage comes from how settings and tests are designed, not only from the person.
- That medical help is never useful.
- That all differences are strengths.
>> Changing the setting can remove barriers without changing the person.

## 3
**A worked example: why extra time can be fair.** A reading test has 3,000 words of passages followed by 40 questions, and a 60-minute limit. Two students have the same understanding of the content.

- Student A reads about 200 words a minute: 15 minutes of reading, 45 left for answering.
- Student B has dyslexia and reads about 100 words a minute: 30 minutes of reading, 30 left for answering.

With the same clock, B has two-thirds of A's time for the same questions. The test now measures reading speed as well as understanding. Giving B 50% extra time (90 minutes) brings B's answering time to 60 minutes, which is more than A's, so many schools would give a smaller extension, or use a reader or audio version, and compare results. The aim is to test understanding, not speed, when speed is not the point of the test.

**A prevalence check.** If about 1 child in 31 is identified as autistic in large health surveys (US figure for 8-year-olds in recent years), a class of 31 children would typically include one. In the year 2000 the number was about 1 in 150. Most researchers think the rise reflects wider awareness, better diagnosis and broader criteria, with real change in the underlying rate unproven.

**A fit table.** The same trait can help or hinder depending on the job:

| Trait | Task where it can hinder | Task where it can help |
|---|---|---|
| Intense focus on one topic | Switching between many requests | Checking code or data for errors |
| Difficulty with spoken instructions | Fast-paced verbal briefings | Clear written procedures |
| High energy, restlessness | Long, seated lectures | Fast-moving, varied work |

These are patterns for some people, not rules for all.

?? In the extra-time example, why might Student B need extra time?
- B understands less.
- *With a fixed clock the test would measure reading speed as well as understanding.
- B is not trying.
- The questions are harder for B.
>> Adjustments aim to remove an unrelated barrier so the test measures what it is meant to.

## 4
**Under the hood (specialist).**

**What is known about causes.** Autism and ADHD are highly heritable in twin and family studies. A large study of families in five countries (Bai and colleagues, 2019) estimated autism heritability at around 80%, and Faraone and Larsson (2019) put ADHD at about 74%, with many genes of small effect and rare larger ones. Dyslexia is also family-linked and is usually explained by difficulty processing the sounds within words (a phonological deficit), though other accounts exist. Brain studies find average differences between groups, but with large overlap and no test that can diagnose a person from a scan.

**Frameworks.** Walker and others developed the "neurodiversity paradigm". Pellicano and den Houting (2022) argued that autism research should move from searching for deficits to studying the interaction of person and setting. The **double empathy problem** (Milton, 2012) proposes that misunderstanding between autistic and non-autistic people runs both ways, and Crompton and colleagues (2020) found that information passed along a chain of autistic people was transmitted as well as along a chain of non-autistic people, while mixed chains lost more, which fits that view.

**Criticisms and limits.**

- *Support needs.* The Lancet Commission on autism (Lord and colleagues, 2022) introduced the term "profound autism" for people who need 24-hour care, and argued that the broader framing sometimes overlooks them.
- *Strengths claims.* Studies of talents in autism exist, but strengths vary a great deal and a claim of special advantage for each group is not supported. Austin and Pisano (2017) described companies hiring neurodivergent staff for particular tasks, but the evidence is mostly case reports.
- *Diagnosis and identity.* The boundary between trait and disorder is set by convention, and diagnosis depends on who has access to assessment, which differs by sex, income and country.

**Where AI meets it.** The connection is specific.

- *Assistive tools.* Text-to-speech, speech recognition and automatic captions ([[transcription]]) already help people with dyslexia or other reading and writing differences.
- *Atypical speech.* Standard speech recognition works worse for speech that differs from its training data. Google's Project Euphonia, begun in 2019, collected speech from people with conditions such as ALS and stroke to improve this. The cause is a dataset gap, a matter of [[data-bias]].
- *Fairness.* Whittaker and colleagues (2019) at the AI Now Institute described how systems for hiring, emotion recognition and screening can disadvantage disabled people when they are trained on a narrow idea of "typical". Tools that claim to read emotion from faces were mostly trained on neurotypical expressions, and the claims are questionable ([[fairness]]).

?? What does the double empathy problem suggest?
- Only autistic people misunderstand others.
- *Misunderstanding between autistic and non-autistic people runs in both directions.
- Autistic people cannot feel empathy.
- Empathy cannot be measured.
>> It reframes communication problems as a mismatch between two styles, not one person's fault.

## 5
**Open problems in the field.**

- **How wide is the category?** Autism covers people from those who live independently to those with profound needs. Whether one word and one framing can serve all of them is argued (Lord and colleagues, 2022; Pellicano and den Houting, 2022). Researchers are trying to split the population into subgroups using genes, development and behaviour, but there is no agreed breakdown.
- **What helps?** Evidence on school supports, therapies and workplace adjustments is uneven. Extra time on tests is common, yet studies show it helps many students and not only those with a diagnosis, so how to give it fairly is unsettled.
- **Measurement.** Tests and surveys were built and normed on the majority, which makes fair measurement of difference hard ([[test-bias-fairness]]).
- **Who decides?** The neurodiversity movement insists on "nothing about us without us", and research now more often includes autistic people in design. Whether this changes the findings, and not only the questions, is being studied.

**Where it meets AI.** Language models can already be used for summaries, organisation, and rephrasing text, and some neurodivergent users report real benefits. The evidence is mostly reports and small studies, so claims should be held loosely. The risks are of the kind described above: tools trained on a narrow notion of typical behaviour, screening systems that classify people with little transparency, and detection of "atypical" patterns in speech or writing used against the people concerned. Whether AI will reduce barriers or build in new ones depends on who is in the data and who takes part in the design.

**Still unknown.** How to describe human variety in a way that is true to the science and respectful of people who experience their differences as identity, as difficulty, or as both.

?? What did the Lancet Commission (Lord and colleagues, 2022) add to the discussion?
- That autism does not exist.
- *The term "profound autism", to draw attention to people who need constant care, which broad framings may overlook.
- That all autistic people live independently.
- That neurodiversity is a medical treatment.
>> It highlighted the needs of people with the highest support requirements.

@@ normal-distribution-psych
say: Many mental test scores fall in a bell shape around an average, so a person's result can be described by how many standard steps it sits above or below the middle.
mixup: The bell curve is not a law of nature that every human trait obeys. Many scores are shaped to fit it by test design, and some measures, such as income, reaction times or the number of papers a scientist writes, are lopsided or have long tails.
real: In the 1840s the Belgian scientist Adolphe Quetelet measured the chests of more than five thousand Scottish soldiers and found that the sizes clustered around an average, tailing off evenly on either side, in the same bell shape that astronomers used to describe the errors in their measurements. He proposed that features of people, like errors in measurements, scatter around a typical "average man". Francis Galton later applied the same shape to ability.

## 1
Imagine every adult in a big stadium lined up by height. Most are close to average. A few are very short and a few are very tall, and the further from the middle you go, the fewer people you find. Draw the numbers as a pile and you get a bell.

Many mental scores look similar. Give a thousand children a reading test and most land near the middle, some score very high and some very low. Because the shape is so regular, we can describe any result simply by how far it sits from the average, measured in steps of a standard size. A result two steps above the average is rarer than one step above; three steps is very rare.

That is why reports say things like "your child reads at the 84th percentile" or "an IQ of 130". They are using the position on the bell to say how common or unusual a score is.

?? What does it mean to say a score is "two steps above average" on a bell curve?
- It is the most common score.
- *It is unusual, higher than about 97 out of 100 people.
- It is below average.
- It is exactly 200.
>> The further from the middle, the fewer people there are, so large distances mean rare scores.

## 2
A **normal distribution** is a symmetric bell-shaped spread described by two numbers: the **mean** (the middle, see [[average]]) and the **standard deviation** (the typical distance from it). It is the [[gaussian]] shape applied to test scores.

**The rule of thumb.** About 68% of people fall within one standard deviation of the mean, about 95% within two, and about 99.7% within three.

**Standard scores.** Because raw scores depend on the test, results are converted to a common scale by saying how many standard deviations above or below the mean they are (the **z-score**), and then often to a friendlier scale:

| Scale | Mean | Standard deviation |
|---|---|---|
| z-score | 0 | 1 |
| IQ (Wechsler) | 100 | 15 |
| T-score | 50 | 10 |
| Scaled score on many subtests | 10 | 3 |

**Percentile** says what share of the comparison group scored lower.

**Why the bell appears.** When a trait is the sum of many small, mostly independent influences, such as many genes and many experiences, the total tends to a bell shape. That is the central limit theorem at work. Coins show it: the number of heads in four tosses is 0, 1, 2, 3 or 4 in 1, 4, 6, 4 and 1 ways out of 16, a rough bell already.

**What it is not.** It is not proof that people can be ranked by one number, and it does not say a trait is inborn. It only describes how scores are spread. This is the basis for [[measuring-intelligence]], and for describing the two ends of the spread in [[giftedness-disability]].

?? Why does a trait made of many small independent influences tend to look bell-shaped?
- Because nature prefers symmetry.
- *Adding many small effects together produces a bell shape, as the central limit theorem predicts.
- Because tests are always marked on a curve.
- Because averages cannot be skewed.
>> Sums of many small independent effects spread out in a bell around their mean.

## 3
**From raw score to percentile, by hand.** A reading test was given to a large norm group. Its raw scores had a mean of 36 and a standard deviation of 4. A child scores 42.

1. **z-score**: $(42 - 36) / 4 = 1.5$.
2. **IQ-style scale**: $100 + 15 \times 1.5 = 122.5$.
3. **T-score**: $50 + 10 \times 1.5 = 65$.
4. **Percentile**: the normal curve puts about 93.3% of people below $z = 1.5$, so the child is at about the 93rd percentile.

**A few landmarks to remember.**

| z | IQ-scale score | Share of people below |
|---|---|---|
| -2 | 70 | 2.3% |
| -1 | 85 | 15.9% |
| 0 | 100 | 50% |
| +1 | 115 | 84.1% |
| +2 | 130 | 97.7% |

So about 2.3% of people are expected above 130, or roughly 23 in 1,000.

**Measurement error.** Every score has a margin. The **standard error of measurement** is $SD\sqrt{1 - r}$, where $r$ is the test's reliability. For an IQ test with $r = 0.95$: $15 \times \sqrt{0.05} \approx 3.4$ points. A 95% range is about plus or minus 6.6 points. So a score of 100 on one day and 106 on another is not a real change.

**The quincunx.** Galton's board of pins dropped balls to the left or right at each pin. After many balls the heap at the bottom was bell-shaped, a physical demonstration of the central limit theorem.

?? A child's raw score has z = 1.5 on a test with mean 36 and standard deviation 4. What was the raw score?
- 36
- *42
- 46
- 40
>> Raw score = mean + z × SD = 36 + 1.5 × 4 = 42.

## 4
**Under the hood (specialist).**

**The density.** The normal distribution with mean $\mu$ and standard deviation $\sigma$ has density

$$f(x) = \frac{1}{\sigma \sqrt{2\pi}} \exp\!\left(-\frac{(x - \mu)^2}{2 \sigma^2}\right).$$

**Where the shape comes from, and where it is made.**

- *Natural*: sums of many small effects, by the central limit theorem. This is the usual argument for traits such as height and, with more argument, for ability.
- *Built by design*: test makers choose items and scoring so that scores spread out. Modern intelligence tests are normed on a representative sample, and raw scores are often mapped onto a normal scale by a transformation (a "normalising" or rank-based transformation), which forces the shape. The bell in many reported scores is partly a result of how the scale was built.

**How often is real data normal?** Micceri (1989), in a paper titled "The unicorn, the normal curve, and other improbable creatures", examined hundreds of real achievement and psychological datasets and found that most were visibly non-normal, with skew, heavy tails or lumps. Other measures follow other shapes:

- **Reaction times** are right-skewed, often modelled as a normal plus an exponential tail.
- **Income** and some performance measures are close to log-normal or have a power-law tail. O'Boyle and Aguinis (2012) argued that individual performance in several fields, such as research and sport, follows a skewed pattern in which a few people produce most of the output.
- **Test scores** have floors and ceilings, which cut the bell off.

**Norms drift.** Flynn (1984, 1987) showed that average scores rose by about three IQ points a decade across much of the twentieth century, so tests must be re-normed. In Norway, Bratsberg and Rogeberg (2018) found the rise reversed for cohorts born after the mid-1970s, a pattern seen within families, which points to environmental causes.

**Where AI meets it.** The link is both technical and about interpretation.

- *Standardisation in machine learning.* Rescaling a feature to mean 0 and standard deviation 1 is the z-score ([[feature-scaling]], [[normalisation]]), and Gaussian assumptions appear in [[gaussian-processes]] and in weight initialisation.
- *Norm groups matter for AI claims.* When OpenAI reported in 2023 that GPT-4 scored around the 90th percentile on a bar exam, Martínez (2024) argued that the figure depended on comparing with a group that included many test-takers who had previously failed, and that against first-time takers the result was much lower. A percentile is only as meaningful as the group it is measured against, the same point psychometricians make about human tests.
- *Benchmarks.* Model scores on [[benchmarks]] are often reported with no error bars, unlike a test that reports its standard error. Drawing on psychometric tools such as item-response models for [[evals]] is an active practice.

?? Why did Micceri call the normal curve a "unicorn"?
- Because it is a myth that no curve exists.
- *Because most real psychological and achievement datasets he examined were not actually normal.
- Because unicorns have bell-shaped horns.
- Because he proved all data are skewed.
>> He found skew, heavy tails and lumps were the norm in real score distributions.

## 5
**Open problems in the field.**

- **Is ability really bell-shaped?** If scores are made to fit by design, the shape tells us little about nature. Whether underlying ability has a normal, skewed or heavy-tailed form remains argued, especially at the extremes, where there is little data. Choices at the tails matter, because cut-offs such as 70 or 130 decide who receives services or programmes ([[giftedness-disability]]).
- **Drifting norms.** Flynn's rise and the later reversal found in Norway (Bratsberg and Rogeberg, 2018) show that the average moves, and the causes (health, schooling, test familiarity, environment) are not settled. A stable "normal" scale is a convenience, not a fact.
- **Group comparisons.** Comparing groups on a bell-shaped scale raises questions about fairness and test bias: whether the same score means the same thing in different groups ([[test-bias-fairness]]). Researchers treat this as a measurement problem to test, not a matter of assumption.
- **Heavy tails and outsized performance.** O'Boyle and Aguinis (2012) argued that for output measures a few people account for a large share, so treating performance as normal can mislead pay and promotion systems. This is disputed on how performance is defined and measured.

**Where it meets AI.** As AI systems are compared with people through tests, the choice of norm group and scale becomes part of the claim. Another question is how to give a model's results the uncertainty that a standard error gives to a person's score, since benchmark scores vary with prompts and sampling ([[uncertainty]]). And modern machine learning leans on the Gaussian for convenience; when real data have heavy tails, as many do, such assumptions can fail quietly.

**Still unknown.** How much of the bell shape reflects the world and how much reflects our measuring, and what a score should mean when the group it is compared against keeps changing.

?? What did Bratsberg and Rogeberg (2018) find in Norwegian data?
- IQ scores kept rising steadily.
- *The long rise in scores reversed for people born after the mid-1970s, including within families.
- IQ scores do not change.
- Scores were identical across countries.
>> The reversal within families points to environmental causes, not changes in who was born.

@@ obedience
say: In the 1960s Milgram found that most volunteers kept giving what they believed were painful shocks when an experimenter told them to, which showed how strongly a setting and an authority can shape behaviour, though later work has questioned how the studies were run and how to read them.
mixup: The studies do not show that people are mindless robots who obey any order. Obedience dropped sharply when the setting changed, and recent work argues many participants carried on because they believed in the scientific goal, not because they were simply told to.
real: In 1961 and 1962 the psychologist Stanley Milgram, at Yale University, recruited men from the local area for what was described as a study of learning and memory. Each was told to give an electric shock to another man, the "learner", whenever he gave a wrong answer, raising the voltage each time up to 450 volts. The shocks were not real and the learner was an actor. In the first version, 26 of 40 men (65%) went all the way to the top. Milgram published the main result in 1963.

## 1
Imagine you are in a laboratory. A calm person in a grey coat tells you to press a switch each time another person makes a mistake, and to turn the dial up a little every time. The other person starts to cry out. You look to the person in the coat. "Please continue," they say. "The experiment requires that you continue."

What would you do? Most people are sure they would stop. In Stanley Milgram's studies, most people did not.

The question the studies raise is not "are some people cruel?" but "what happens to ordinary people when someone in charge tells them to carry on, and they are in a setting where it seems reasonable?" The answer was that the situation was stronger than most people expected. And when the situation changed a little, the answer changed too. This is the study of **obedience to authority**.

?? What question do Milgram's studies mainly raise?
- Which people are cruel by nature.
- *How far a situation and an authority can push ordinary people to act against their own conscience.
- How electric shocks work.
- Whether memory improves with punishment.
>> The surprise was how many ordinary volunteers carried on, which pointed to the power of the situation.

## 2
**Obedience** is following a direct order from someone seen as having the right to give it. It is a kind of social influence, like [[conformity]], but where conformity is copying a group, obedience is following an authority.

**What Milgram did.** Volunteers were told they were teachers in an experiment on learning. They sat in front of a generator with 30 switches labelled from 15 volts up to 450. A "learner" in another room gave answers to word pairs, and each mistake meant a higher shock. The learner, an actor, protested, complained of a heart problem, and later went silent. If the teacher hesitated, the experimenter used up to four set prompts, such as "The experiment requires that you continue."

**Main results.** In the first set, every one of the 40 volunteers went to at least 300 volts, and 65% went to 450. Many showed distress, sweating or nervous laughter, yet carried on.

**What changed the result.** Obedience was lower when the learner was in the same room, when the experimenter gave orders by telephone, when the study moved to a run-down office building, and especially when two other "teachers" refused.

**What it is not.** It is not proof that people are evil, or an excuse for harm. And it is not a settled picture: critics have questioned how real the situation felt and how the results were read.

**How to think about it.** The study is used in discussions of wartime crimes and workplace wrongdoing, and ethics rules now stop experiments like this from being run in the same way.

?? What reduced obedience in Milgram's variations?
- Offering more money.
- *Moving the experimenter away, bringing the learner closer, or having others refuse.
- Making the dial smaller.
- Telling the teachers the shocks were real.
>> Changing the situation changed behaviour, which shows the effect was not a fixed trait.

## 3
**Reading the numbers.** In the first set, 26 of 40 obeyed fully. That is $26/40 = 65\%$. With 40 people, the result is only an estimate: the standard error is $\sqrt{0.65 \times 0.35 / 40} \approx 0.075$, so a 95% range is about $0.65 \pm 1.96 \times 0.075$, roughly 50% to 80%. So the finding is a majority, but not exactly 65%.

**The variations, by hand.** Each was a different group of about 40 people.

| Change | Obeyed to 450 V (about) |
|---|---|
| Learner in another room (baseline) | 65% |
| Learner in same room | 40% |
| Experimenter gives orders by telephone | 20% |
| Two other "teachers" refuse | 10% |

Reading across: authority helps most when it is close, and a single example of refusal is worth a great deal. Nobody changed the people. The setting changed.

**A newer way to test it ethically.** Burger (2009) ran a version that stopped at 150 volts, the point at which Milgram's learner first cried out, since most people who went past 150 in Milgram's study continued to the end. About 70% of Burger's volunteers were willing to continue past it, compared with 82.5% in Milgram's matching condition, which was not a significant difference.

**What the volunteers said.** Many later told Milgram they trusted the experimenter to know the learner was not in danger. If they believed that, their behaviour may say as much about trust in science as about obedience.

?? Why is a 95% range for the 65% result about 50% to 80%?
- The numbers are made up.
- *With only 40 people the estimate is uncertain, and the margin is about 15 percentage points either side.
- Milgram added a margin on purpose.
- Because 450 volts is too high.
>> Small samples give wide ranges, so 26 of 40 supports "a majority", not an exact percentage.

## 4
**Under the hood (specialist).**

**Design.** Milgram ran around 20 conditions (counts differ with how they are grouped) with roughly 780 people in all, mostly men. Four prods in a set order were meant to be used when a volunteer hesitated. The effect appeared in the baseline and many variations, though rates ranged from near zero to about 90%.

**Criticisms of method.**

- *Believability.* Orne and Holland (1968) argued that volunteers may have guessed that the shocks were not real. Milgram reported that most believed, but the question persists.
- *Procedure drift.* Perry (2012), working from Milgram's archive at Yale, described cases in which experimenters strayed from the script and pushed participants harder than the published description suggests. Reviews of the same material disagree on how far this changes the main finding.
- *Ethics.* Baumrind (1964) objected that volunteers were put under severe stress. Modern research ethics rules (consent, review boards, the right to withdraw) were shaped in part by cases like this.

**Rival explanations.**

- *Agentic state*: Milgram suggested that people hand responsibility to the authority.
- *Engaged followership*: Haslam, Reicher and colleagues (2014) studied how people responded to the four prods and found that the only prod that was a plain order ("You have no other choice, you must go on") was the one that failed. Appeals to the value of the science worked better. They argue people carry on because they identify with the project and believe it is worth it, not because they obey.
- *Doing wrong while believing it is right*: some people continue because they think they are contributing to knowledge, which links the study to debates on how harm happens in organisations (Browning's 1992 study of a German police battalion, "Ordinary Men", and Arendt's 1963 "banality of evil" are often cited).

**Replications.** Burger (2009) at Santa Clara showed a similar willingness up to 150 volts. Doliński and colleagues (2017) in Poland used a lowered-shock version with 80 people and reported that about 90% were willing to go to its highest level. None replicate the full 450-volt study.

**Where AI meets it.** The link is partly practical and partly an analogy.

- *Models and instructions.* A [[language-model]] is trained to follow instructions, yet text in a web page or email can pose as an instruction ([[prompt-injection]]). Deciding which authority to follow is a design problem. Wallace and colleagues (2024) at OpenAI proposed an "instruction hierarchy" in which messages from the developer outrank text found in documents.
- *Simulating the study.* Aher, Arriaga and Kalai (2023) asked language models to play the part of participants in classic studies, including the Milgram experiment, and reported that larger models produced results resembling the human findings. This shows the models have absorbed descriptions of such studies and learned to continue them. It does not show a model would "obey" in the human sense.
- *Eagerness to please.* Models trained on human approval can be too agreeable ([[sycophancy]], [[rlhf]]). The comparison with obedience is loose, since there is no fear or conscience involved.

?? What did Haslam, Reicher and colleagues (2014) conclude about the prods?
- Plain orders worked best.
- *The most direct order was the least effective; appeals to the value of the science worked better.
- Prods had no effect.
- Only money mattered.
>> It suggests that people continued because they believed in the cause, not simply because of an order.

## 5
**Open problems in the field.**

- **What was the study really measuring?** The "obedience" label has been challenged. Haslam and Reicher's engaged followership view (Haslam, Reicher and Birney, 2014) says that identification with a cause explains the behaviour. Others hold that authority still mattered. The data do not decide between them cleanly, and the archive work by Perry (2012) added doubts about how consistently the procedure was run.
- **Can it be replicated?** Burger (2009) and Doliński and colleagues (2017) showed willingness to continue in versions that stopped at or below the 150-volt level, which falls short of the full result. Modern ethics rules prevent exact repeats. Virtual reality versions (Slater and colleagues, 2006) found that people reacted to a simulated suffering person even knowing it was not real, which shows how strongly such situations affect people but does not test obedience at the same scale.
- **Does it generalise?** Milgram's volunteers were mainly men from one region in the United States in the early 1960s. How far the results hold across cultures and eras is not well known.

**Where it meets AI.** As people hand tasks to systems that act (booking, buying, writing code), two questions appear. One is when a model should refuse an instruction, and how to make it refuse the right ones. The other concerns people, who may defer too readily to an automated system, a pattern sometimes called automation bias. Studies of how people follow AI advice show deference in some settings and distrust in others, so the Milgram picture, that situations can drive people to follow, is a reminder to design systems so that a person can say no.

**Still unknown.** What exactly made people go on, whether the answer is the same in different cultures and decades, and how to study such pressure without causing the harm the experiments themselves risked.

?? Why can't Milgram's study be repeated exactly today?
- Nobody is interested.
- *Ethics rules on consent and harm stop experiments that cause such stress.
- Yale burned the equipment.
- The generator no longer exists.
>> Review boards and consent rules developed in part because of studies like this one.

@@ object-recognition
say: The brain recognises the same object from any angle, in any light and at any size, by building up from simple features to rich shapes, which is a hard problem that vision systems in machines only learned to solve recently.
mixup: Recognition is not matching a stored picture. A cup throws a different image onto your eye every time you move, so the brain must tell what stays the same. And machines that "see" do not always do it the way people do.
real: In 1958 and 1959 David Hubel and Torsten Wiesel were recording from single nerve cells in a cat's visual cortex, trying to find what made them fire. For hours nothing worked, until they slid a glass slide into the projector and the edge of the slide moved across the screen. A cell fired hard. They had found that cells in the visual cortex respond to lines of a particular direction. This and later work earned them the 1981 Nobel Prize and shaped both brain science and image-recognition networks.

## 1
Hold a mug in front of you. Turn it. The picture on your eye changes completely: a rectangle, then a rectangle with a curved handle, then a circle from above. You never doubt it is a mug.

Now think what a computer has to do. A photo is a grid of numbers. Move the mug a little, change the light, or put it further away, and nearly every number changes. Yet you tell it is the same mug in a fraction of a second, even when it is half hidden behind a book.

**Object recognition** is this skill. The brain does it with a chain of steps. First, simple cells notice edges and lines. Later cells put edges together into corners and curves. Further on, cells respond to whole shapes and finally to things such as faces or tools, whatever their position or size. At each step the cells ignore details that do not matter and keep what does.

?? Why is recognising a cup from any angle hard?
- Cups are rare.
- *The image on your eye changes completely when the angle, light or distance changes.
- Cups have no shape.
- The brain has only seen cups from one side.
>> The raw pixels change; the task is to find what stays the same.

## 2
**Object recognition** is working out what an object is, despite changes in viewpoint, lighting, size, position and partial hiding. The word for being able to ignore such changes is **invariance**.

**The path in the brain.** Signals leave the eye and reach the primary visual cortex (V1), where cells respond to small edges. They then climb through V2, V4 and into the inferior temporal cortex (IT), where cells respond to complex shapes, faces and objects, and where the same cell often fires for an object wherever it appears. This route is called the ventral stream, or the "what" pathway ([[visual-hierarchy]]). The starting point is the early processing described in [[vision-basics]].

**Speed.** Brain responses to a flashed picture already differed between animal and non-animal scenes about 150 thousandths of a second after it appeared (Thorpe, Fize and Marlot, 1996), too fast for much feedback, so one feed-forward sweep does a lot of the work.

**What it is not.** It is not copying a stored photo, nor knowing the name of the thing. A person with *visual agnosia* can see shapes and colours but cannot say what an object is until they touch it.

**Where you meet it.** Face recognition on phones, medical image checks and self-driving cars try to solve the same problem. People solve it effortlessly, which hides how hard it is. Machines solved it well only after 2012.

**How to think about it.** Think of a series of filters, each one keeping what is stable and throwing away what is not: first edges, then parts, then whole objects. That picture, which came from the brain, became the design of convolutional networks ([[cnn-architectures]], [[convolution]]).

?? What does "invariance" mean in object recognition?
- Never making errors.
- *Giving the same answer even though the image changes in angle, size, light or position.
- Seeing only in black and white.
- Remembering pictures exactly.
>> An invariant response stays the same when irrelevant details change.

## 3
**How tolerance to position can be built, by hand.** Take a tiny one-dimensional "image" of 8 pixels, where 1 means a bright edge and 0 means dark. A detector is looking for two bright pixels side by side, "1 1".

Image A: `0 1 1 0 0 0 0 0` (the pair at positions 2 and 3)
Image B: `0 0 0 0 0 1 1 0` (the same pair, moved right to positions 6 and 7)

Slide the detector along the image, giving at each position the sum of products:

| Position of detector | A: response | B: response |
|---|---|---|
| 1 to 2 | 0 + 1 = 1 | 0 |
| 2 to 3 | 1 + 1 = 2 | 0 |
| 3 to 4 | 1 + 0 = 1 | 0 |
| 4 to 5 | 0 | 0 |
| 5 to 6 | 0 | 0 + 1 = 1 |
| 6 to 7 | 0 | 1 + 1 = 2 |
| 7 to 8 | 0 | 1 + 0 = 1 |

A detector fixed at one position gives A a 2 and B a 0, so it cares where the pair is. Now take the **maximum** over all positions: A gives 2, B gives 2. The pair is detected wherever it sits. That "slide a detector, then take the best match" step is the idea Hubel and Wiesel found between simple and complex cells, and it is the same as convolution followed by max-pooling in a neural network.

Stack the idea: edges become corners, corners become parts (a handle, a rim), parts become a mug. Each stage gains a bit more tolerance to shifts and size, and a bit more specificity about what it represents.

**Two theories of what is stored.** *Structural description* (Marr, 1982; Biederman, 1987): objects are stored as arrangements of simple 3D parts, so one description works from any angle. *View-based* (Tarr and Bülthoff, 1998): the brain stores several views and compares the image with them, so recognition is quicker for familiar angles. Experiments with unusual views, such as a mug seen from directly above, support view-dependence, and a full account probably needs both.

?? In the worked example, what does taking the maximum over positions achieve?
- It removes noise.
- *It gives the same response wherever the pair appears, which makes the detector tolerant to position.
- It makes the image brighter.
- It counts the pixels.
>> Max over positions throws away "where" and keeps "whether".

## 4
**Under the hood (specialist).**

**What recordings show.** DiCarlo, Zoccolan and Rust (2012) framed recognition as "untangling": in early visual areas, images of different objects are tangled together in the pattern of cell responses, and by IT cortex the patterns for different objects can be separated by a simple linear readout, even when position, size and pose change. Quiroga and colleagues (2005) found single cells in the human medial temporal lobe that responded to specific people, such as a particular actress, whether shown as photo or name, which suggests invariant, concept-level responses. Kanwisher and colleagues (1997) found a region of the temporal lobe, the fusiform face area, that responds strongly to faces.

**Context and parts.** Recognition uses context (a blob on a desk is a mug, not a bin) and it works when only part is visible, which suggests feedback from higher areas to lower ones.

**Failure modes.** Prosopagnosia (trouble recognising faces) and visual agnosia show that parts of the pathway can fail separately. Sacks described such a patient in "The Man Who Mistook His Wife for a Hat" (1985).

**Where AI meets it.** Here the connection is deep and well studied.

- *Designs borrowed from the visual cortex.* Fukushima (1980) built the Neocognitron, with alternating feature detectors and pooling, from Hubel and Wiesel's findings. LeCun and colleagues (1989) trained a similar network with [[backprop]] to read handwritten digits. After AlexNet (Krizhevsky, Sutskever and Hinton, 2012) cut the top-5 error on ImageNet from about 26% to about 15%, convolutional networks, [[cnn-architectures]], became the standard.
- *Networks as models of the brain.* Yamins and colleagues (2014) found that networks optimised to recognise objects had upper layers that predicted IT cortex responses well, and lower layers that matched V4. Schrimpf and colleagues built Brain-Score to compare models with recordings in a standard way.
- *Where they differ.* Geirhos and colleagues (2019) showed that networks trained on ImageNet rely strongly on texture, while people rely on shape, and that training on texture-altered images changed this. Szegedy and colleagues (2014) found tiny, invisible changes to a picture can make a network misread it, which does not trouble people. Rajalingham and colleagues (2018) found networks matched people on which categories are easy, but disagreed on single images. Barbu and colleagues (2019) built ObjectNet, with objects in unusual poses and settings, and found that accuracy of top models dropped sharply.
- *Training for invariance.* Practitioners add invariance by [[augmentation]]: showing flipped, shifted, rescaled and recoloured copies. [[vit]] models drop the built-in sliding detectors and learn what they need from data.

?? What did Geirhos and colleagues (2019) find about ImageNet-trained networks?
- They recognise shape better than people.
- *They lean on texture more than people do, and changing the training data shifted this.
- They cannot recognise any objects.
- They match people exactly.
>> The network and human solutions to recognition differ in which cues they use.

## 5
**Open problems in the field.**

- **What is the code?** Whether IT cells carry objects as single cells, as populations, or as something richer is argued, and how invariance is built so quickly is open. Feedback (top-down) signals that help with clutter and hidden objects are not well understood.
- **How much is learned?** Infants recognise faces and objects early, but how much needs experience is debated. Vision researchers ask how a child can learn from far fewer examples than a network needs.
- **Models and the brain.** Deep networks predict visual cortex responses surprisingly well, yet there are models that predict equally well with quite different structure, so success at prediction does not settle which mechanism the brain uses.

**Where it meets AI.** Three questions stand out.

1. *Shape versus texture.* Geirhos and colleagues (2019) showed that bias is changeable by training. Whether networks can come to hold a dependable sense of shape, and what that takes, is open.
2. *Whole objects and parts.* People understand that a mug has a handle and a rim. Whether networks represent parts, and can reason about objects they have seen once, is under study with newer models trained on images and language together ([[multimodal]]).
3. *Failures that people avoid.* Adversarial images and odd poses expose gaps in network recognition. Understanding why people are protected from these, and whether copying the brain's feedback and efficient learning would help, is an active question.

**Still unknown.** Exactly how the brain finds what stays the same in a changing image, and whether a machine that matches people on benchmarks does it in the same way.

?? What did Yamins and colleagues (2014) find?
- Networks cannot be compared with brains.
- *Networks optimised for object recognition had layers that predicted responses in monkey visual cortex well.
- Brains use backpropagation.
- Monkeys cannot see objects.
>> Performance on the task turned out to be a good guide to brain-like internal representations.

@@ observation-case-studies
say: Watching people in real settings or studying one case in depth gives rich detail and can overturn a theory, but it cannot show cause on its own, so it works best alongside larger and controlled studies.
mixup: A single case cannot prove a general rule, but it can disprove one. One patient who loses new memories yet keeps old skills is enough to show that memory is not a single system, even though you could not say how common such patients are.
real: In 1953 a surgeon removed parts of the inner temporal lobes on both sides of the brain of a 27-year-old man, known for decades only as H.M., to treat severe epilepsy. The seizures eased, but he could no longer form new lasting memories of events. He could hold a conversation and remember his childhood, yet forgot new people within minutes. Brenda Milner and others studied him for over fifty years. He is the most studied patient in the history of the science of memory. His name, Henry Molaison, was released after his death in 2008.

## 1
Suppose you want to know how reading really works in a young child. You could test two thousand children on a worksheet. Or you could sit quietly at the back of a classroom, week after week, and watch one child learning to read: where she hesitates, what she points at, what she says to herself.

The first gives you numbers about many. The second gives you a rich picture of one. Neither is better in every way.

**Observation** means watching behaviour as it happens, in natural or lab settings. A **case study** means studying one person, family or group in great depth. Both can show things nobody expected. A famous patient with brain damage can reveal how memory or speech is organised. But they have limits. You cannot be sure what caused what, and the one person you watched may not be typical.

?? What can a single detailed case give that a big survey cannot?
- Proof of cause for everyone.
- *Rich detail and sometimes a surprise that challenges a theory.
- A guaranteed average.
- Less bias than any other method.
>> Depth reveals things that averages hide.

## 2
**Naturalistic observation** records behaviour in everyday settings without interfering, such as children at play or people in a waiting room. **Structured observation** places people in a set situation and records what they do, as in the Strange Situation procedure used to study infant attachment. **Case studies** collect many kinds of information (tests, interviews, records, brain scans) about one individual or small group.

**Strengths.**

- Rich, real-world detail.
- A source of new ideas to test.
- For rare conditions, sometimes the only evidence.
- A single clear case can falsify a general claim.

**Weaknesses.**

- *No control*, so cause is unclear: other things were happening too.
- *Few cases*, so it is hard to say the result applies to others.
- *Observer bias*: watchers see what they expect.
- *Reactivity*: people act differently when they know they are watched.

**How to think about it.** Think of methods as a ladder of questions. Observation and cases ask "what is going on?" and "could it be this?". Surveys and correlations ask "how common?" and "what goes with what?". Experiments ask "does this cause that?". Good research moves between them. The logic that ties them together is [[scientific-method]]: a claim is useful when it can be tested and could turn out wrong.

Famous cases of brain injury taught doctors much about memory and speech. Researchers still watch children play to learn how they develop.

?? Why can a case study not show cause on its own?
- It is always wrong.
- *Many other things were also happening, and nothing was controlled.
- It uses too few words.
- The patient lies.
>> Without comparison and control, other explanations remain open.

## 3
**A case as an argument.** Take H.M., laid out step by step.

- *Theory being tested*: long-term memory is one system, so a person who cannot form new memories should also fail at learning new skills.
- *Observation 1*: after the 1953 operation, H.M. could not form new memories of events. He did not recall meeting the same doctor an hour earlier.
- *Observation 2*: in a mirror-drawing task (Milner, 1962), he traced a star while seeing his hand only in a mirror. Over three days his errors fell, as for anyone learning, yet each day he said he had never done it before.
- *Conclusion*: learning a skill and remembering an event can come apart, so memory has at least two systems.

One person was enough to knock out the one-system theory. But notice what the case cannot say: how common this pattern is, or which part of the removed tissue was responsible. His epilepsy, and the operation's extent, add other possible explanations. It took many other patients and animal studies to narrow it down.

**Checking an observer's reliability by hand.** Two researchers watch the same 100 ten-second intervals of children playing, marking each as "aggressive" or "not".

| | B: aggressive | B: not |
|---|---|---|
| A: aggressive | 20 | 10 |
| A: not | 5 | 65 |

They agree on $20 + 65 = 85$ of 100, so observed agreement is 0.85. But some agreement happens by chance. A says "aggressive" 30% of the time and B 25%, so chance agreement is $0.30 \times 0.25 + 0.70 \times 0.75 = 0.60$. Cohen's kappa is

$$\kappa = \frac{0.85 - 0.60}{1 - 0.60} = 0.625,$$

moderate to good agreement. A raw 85% hides how much of that was luck.

?? In the kappa example, why is chance agreement subtracted?
- To make the number smaller.
- *Because observers who mostly say "not" would agree often even without real agreement.
- Because it is a law.
- To remove the rare cases.
>> Kappa measures agreement beyond what luck would give.

## 4
**Under the hood (specialist).**

**Designs.**

- *Naturalistic and participant observation* in anthropology and sociology, including field notes and thematic coding.
- *Systematic coding schemes* with defined categories, time sampling, and measures of agreement between raters (Cohen's kappa).
- *Single-case experimental designs*: a person is observed under a baseline (A), then an intervention (B), then withdrawal (A) and so on, so each person serves as their own control. These support cause for that person, within limits.
- *Case series* combine several cases and are often used for rare conditions.

**Neuropsychology and the logic of dissociation.** If damage to area X impairs task 1 but not task 2, and damage to area Y does the reverse, you have a *double dissociation*, which is strong evidence that the tasks rely on different processes. Broca's 1861 patient, nicknamed "Tan" (Leborgne), who could understand but barely speak, and Wernicke's later patients with fluent but meaningless speech, are the classic pair. Limits: damage is rarely neat, brains reorganise after injury, and a lesion shows what a region is needed for, not everything it normally does.

**Well-known examples and cautions.**

- *H.M.* was studied in thousands of hours of testing. Annese and colleagues (2014) cut his preserved brain into slices and found that the main lesion broadly fitted the surgeon's reports, with some hippocampal tissue surviving, and that there was extra damage elsewhere, including in the white matter and a small lesion in the left orbitofrontal cortex.
- *Rosenhan (1973)*, "On being sane in insane places", sent people to hospitals saying they heard voices, and was widely cited. Later work, including Cahalan (2019), questioned details of how the study was run and reported.
- *Freud's* case histories shaped psychotherapy, though many claims cannot be checked and their evidential value is disputed.
- *Flyvbjerg (2006)* argued that case studies are often wrongly dismissed: they can test theories by choosing critical cases, and generalise by explaining, not only by counting.

**Where AI meets it.** The match is real and recent.

- *Lesion thinking applied to networks.* Morcos and colleagues (2018) switched off single units or whole directions in a network and found that networks that generalise better tend to depend less on single units, an experiment in the spirit of a lesion study.
- *Detailed case work on models.* [[interpretability]] often studies a single behaviour inside one model. Olsson and colleagues (2022) examined a small circuit of attention heads, "induction heads", that copy patterns. Li and colleagues (2023) studied one network trained on the board game Othello and found an internal picture of the board that they could read and alter. These are rich case studies, with the same limit: it is hard to say how far they apply to other models.
- *Failure cases.* Looking closely at where a model goes wrong is observation, and it complements aggregate [[evals]].

?? What is a double dissociation?
- Two patients with the same damage.
- *One patient impaired on task 1 but not 2, another the reverse, which suggests the tasks use different processes.
- Two doctors disagreeing.
- Damage to both halves of the brain.
>> Opposite patterns of loss from different damage support separate underlying processes.

## 5
**Open problems in the field.**

- **How to generalise from few cases.** Flyvbjerg (2006) argues that careful choice of cases supports general claims; others say that without sampling rules, bias is unavoidable. The debate over what counts as evidence from a single case is still live in medicine, education and social science.
- **Rich data about one life.** Roy and colleagues recorded most of the waking hours of one child's first years in the family home in the Human Speechome Project, tens of thousands of hours of audio and video, to trace how a child's words grow from the language around them ("Predicting the birth of a spoken word", Roy and colleagues, 2015). It is a case study at a new scale, and it asks the old question of how far one child's story can speak for others.
- **Reproducibility of observation.** Studies like Rosenhan's, where records are partial, show that observational work needs open data and clear procedures. Preregistration is harder to apply to open-ended observation, and how best to do it is being worked out.
- **Brain lesions revisited.** Modern work maps symptoms across many patients to networks, not single areas, which is a bridge between case studies and large-sample methods.

**Where it meets AI.** The case-study question is acute in interpretability: explaining one circuit in one model is detailed, but is it typical? Whether findings about small models, or about one behaviour, carry over to large systems is open. A second question is how to combine detailed cases with large evaluations, the same blend that psychology needs.

**Still unknown.** How to turn a vivid single story into knowledge that others can rely on, without losing what made it informative.

?? What did Annese and colleagues (2014) do with H.M.'s brain?
- Wrote his biography.
- *Sliced the preserved brain and made a detailed 3D map of the damage.
- Gave him new memories.
- Compared it with a computer model.
>> The study confirmed much of the surgeon's report and showed the extent of damage more precisely.

@@ overconfidence-hindsight
say: People tend to be surer than their accuracy deserves, and after the fact they feel they knew it all along, so recording predictions in advance is the best way to see how well we really judge.
mixup: Overconfidence is not just thinking you are better than others. A common form is being too sure of your own answers: when people say they are 90% sure, they are often right only about 70% to 75% of the time, or less. And hindsight is not dishonesty; people truly misremember what they thought.
real: In 1972, before US President Richard Nixon's visits to China and the Soviet Union, the psychologists Baruch Fischhoff and Ruth Beyth asked students to give the chances of 15 possible events for each visit, such as meeting Chairman Mao or the visit being a success. After the trips, they asked the students to recall their earlier estimates. People remembered giving higher probabilities to what had actually happened, and lower ones to what had not. They published this in 1975.

## 1
Think back to a football match, or an election, where the outcome surprised you. A week later, it feels as if it was always going to happen. "I knew it." But did you say so beforehand? Usually not, and if you had written down your guess, you might be surprised how unsure you were.

That feeling is **hindsight bias**: once you know what happened, the past looks more predictable than it was.

A sister habit is **overconfidence**: feeling surer than your record justifies. Ask a hundred people for a number they are 90% sure the answer lies within, such as the length of the Nile, and many will be wrong far more than 10% of the time.

Both come from the same place: we do not see our own uncertainty clearly. A diary of predictions, written before the event, is a simple cure.

?? Why is writing down a prediction before the event useful?
- It makes the prediction come true.
- *It lets you compare what you said with what happened, without hindsight changing your memory.
- It makes you more confident.
- It stops events happening.
>> A record fixed in advance cannot be rewritten by hindsight.

## 2
**Overconfidence** has several forms (Moore and Healy, 2008):

- *Overestimation*: thinking you did better than you did.
- *Overplacement*: thinking you are better than others.
- *Overprecision*: being too sure that your estimate is right, so ranges are too narrow.

**Hindsight bias** also has parts (Roese and Vohs, 2012): you misremember your earlier view, you see the outcome as inevitable, and you think others should have seen it coming.

**Why it matters.** Doctors, investors, forecasters and managers decide under uncertainty. If confidence runs ahead of accuracy, people take bigger risks, ignore warnings and fail to learn: hindsight makes the lesson look obvious, so nothing seems to need explaining.

**What it is not.** It is not stupidity. It happens to experts, and confidence does not always indicate accuracy. Nor is it true that everyone is overconfident at everything: for easy tasks people can be under-confident, and for hard ones overconfident (the hard-easy effect).

**How to think about it.** Overconfidence is a gap between what we know and what we think we know ([[metacognition]]). It is one of the best known [[heuristics-biases]], helped by [[confirmation-bias]]. Hindsight is helped by the way memory rebuilds the past from what we know now ([[reconstructive-memory]]). The cure used in practice is to record forecasts, score them and compare ([[judgement-forecasting]]).

?? What is the "hard-easy effect"?
- Hard tasks feel pleasant.
- *People tend to be overconfident on hard questions and under-confident on easy ones.
- Experts are never wrong.
- Easy tasks cause bias.
>> Confidence responds less to difficulty than accuracy does.

## 3
**Calibration, by hand.** A forecaster makes 10 predictions, each at "90% sure".

| Prediction | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Right? | yes | yes | no | yes | no | yes | yes | no | yes | no |

Six were right. If she were well calibrated, about nine of ten would be right. Her actual hit rate is 60%, so there is a 30-point gap. That is overconfidence: confidence 90%, accuracy 60%. With only ten, luck matters, so real studies use hundreds of answers.

**Scoring forecasts: the Brier score.** For each event, take the squared difference between the forecast probability and the outcome (1 if it happened, 0 if not), and average. Lower is better.

Suppose a forecaster gives 90% chance to five events and the outcomes are yes, yes, no, yes, yes:

$$\frac{(0.9-1)^2 + (0.9-1)^2 + (0.9-0)^2 + (0.9-1)^2 + (0.9-1)^2}{5} = \frac{0.01 + 0.01 + 0.81 + 0.01 + 0.01}{5} = 0.17.$$

Someone who always said 50% would score $0.25$. So 0.17 beats that, but notice how the single miss at 90% cost 0.81, most of the total. Being confidently wrong is punished hard, which is the point.

**A hindsight check.** Before a match, write: "Team A wins: 40%." If A wins, hindsight says, "I always thought A would win." Your note says 40%. Seeing the difference between the note and the memory is how people learn how much hindsight changes memory.

?? In the Brier example, what contributed most to the score of 0.17?
- The four correct 90% forecasts.
- *The one confident miss, which contributed 0.81 of the 0.85 total.
- The average.
- The 50% baseline.
>> Squaring makes a confident error cost far more than a correct forecast saves.

## 4
**Under the hood (specialist).**

**Measuring overconfidence.**

- *Calibration curves* plot stated confidence against the proportion correct (Lichtenstein, Fischhoff and Phillips, 1982). A perfectly calibrated person lies on the diagonal. Overconfident people fall below it.
- *Interval estimates.* Ask for a range containing the true value with 90% confidence. Results from many studies (Alpert and Raiffa, 1969; Soll and Klayman, 2004) show that such ranges often contain the truth only around half of the time. Soll and Klayman found that asking for the low and high ends separately made people less overconfident.
- *Brier score* and its split into calibration and resolution (can you tell likely from unlikely events?).

**Measuring hindsight.** The memory design (Fischhoff and Beyth, 1975) compares what people said before with what they recall after. The hypothetical design asks people to say what they would have predicted. Reviews find the effect reliable but small to moderate in size.

**Expert judgement.** Tetlock (2005) tracked about 280 experts and tens of thousands of political forecasts over about twenty years, and found that many did barely better than simple rules, with the most confident and best known often doing worst. Later, the Good Judgment Project (Mellers and colleagues, 2014) found that a group of "superforecasters" could be much better, using habits such as breaking questions down, updating in small steps, and keeping score.

**Replication cautions.** The "Dunning-Kruger effect", the claim that the least skilled are most overconfident, is popular, but part of the pattern can be produced by statistical effects (regression to the mean and the better-than-average effect), and its interpretation is debated.

**Where AI meets it.** Here the link is specific and measurable.

- *Neural networks are often over-confident.* Guo and colleagues (2017) showed that modern deep networks gave probabilities that were too high compared with how often they were right, and that simple rescaling ("temperature scaling") fixed much of it ([[calibration]]).
- *Language models.* Kadavath and colleagues (2022) found that large models were fairly well calibrated when asked to judge their own multiple-choice answers, and could be trained to predict whether they would be right. OpenAI's GPT-4 report (2023) showed that the pretrained model was better calibrated than the model after reinforcement learning from human feedback ([[rlhf]]), which suggests that training to please can raise confidence.
- *Guessing is rewarded.* Kalai and colleagues (2025) argued that common tests give no credit for "I don't know", so training teaches confident guessing, a root of [[hallucination]].
- *Hindsight in AI testing.* A model trained on text written after an event can appear to "forecast" it. Evaluating forecasting needs questions about events that happen after the training date ([[evals]]), and models trained on such data face a form of the same bias.

?? What did Guo and colleagues (2017) find about modern neural networks?
- They are always well calibrated.
- *Their stated confidence often ran higher than their accuracy, but simple rescaling fixed much of it.
- They cannot give probabilities.
- They are under-confident.
>> Deep networks were over-confident, and temperature scaling was a cheap repair.

## 5
**Open problems in the field.**

- **Why does it happen?** Accounts include biased sampling of memory (we recall evidence for our answer), noise in judgement that is mistaken for knowledge, and motivation. Moore and Healy (2008) proposed that people know their own performance poorly but the performance of others even worse, which explains why overconfidence changes with task difficulty. These accounts disagree, and some predict that overprecision is hard to remove.
- **Can it be reduced?** Asking people to give reasons they might be wrong helps a little. Training with feedback helped forecasters in the Good Judgment Project (Mellers and colleagues, 2014). Whether such gains last, and generalise outside forecasting, is less clear.
- **How strong is the effect in the wild?** Many lab results use general-knowledge quizzes. Real experts, with feedback, may be better calibrated in some fields, such as weather forecasting, where forecasters get frequent feedback.
- **Hindsight in public life.** After disasters, inquiries risk judging decisions by outcomes, a tendency known as outcome bias. How to review decisions fairly is an active question in medicine and aviation.

**Where it meets AI.** Calibration is a measurable target for models: can a system's stated probability match how often it is right ([[calibration]], [[uncertainty]])? Open questions include whether models can know what they do not know, how to keep calibration through post-training, and how to build tests that give credit for honest abstention. Another is forecasting itself: Halawi and colleagues (2024) tested language models on forecasting questions with unknown outcomes and found them still behind the best human forecasters, though closer than before. Be careful with headline claims, because contamination with later knowledge can inflate scores.

**Still unknown.** Whether people can learn to hold their confidence in line with their accuracy as a lasting habit, and whether machines can do so better than we do.

?? Why is a forecast question about a future event a better test of a language model than a past one?
- Future questions are easier.
- *The model cannot have seen the answer in its training data, so hindsight and contamination are avoided.
- The model prefers the future.
- Past events are secret.
>> It tests prediction, not recall of outcomes that were already in the training text.

@@ perceptual-constancy
say: The brain keeps an object's size, shape, brightness and colour looking steady, though the image on the eye keeps changing, by correcting for distance, angle and lighting.
mixup: Constancy is not the brain failing to notice change. It is the brain working out what stays the same in the world and discarding what comes from the viewing conditions. Illusions such as the viral dress happen when the clues to the lighting are unclear and people's guesses differ.
real: In 1941 Alfred Holway and Edwin Boring at Harvard sat observers at the corner of two long corridors. At the end of one corridor, a test disc was placed at distances from 10 to 120 feet, and observers adjusted a comparison disc nearby to look the same size. With clear views and plenty of cues to distance, observers matched the true size of the disc. When the cues were stripped away step by step, ending with a tube that shut out everything but the disc, matches moved towards the size of the retinal image, so far-off discs looked smaller. The result showed that size constancy depends on distance information.

## 1
Walk away from a friend. The picture of them on your eye shrinks to half, then a quarter. But you do not see a shrinking friend. You see the same person getting further away.

Open a door slowly. On your eye it goes from a rectangle to a thin slanted shape, yet you see an ordinary door swinging.

A white shirt in dim evening light reflects far less light than a grey shirt in the sun, but you still call it white and the other grey.

Your brain is quietly correcting for how far away something is, from what angle, and in what light, so the world looks steady. This is **perceptual constancy**. It is why you can recognise things at all. If every change of distance or light made an object look different, you could not tell your friend from a stranger.

?? Why does your friend not seem to shrink as they walk away?
- Your eyes zoom out.
- *The brain uses distance cues to correct for the shrinking image.
- Your friend grows as they leave.
- Perception is an exact copy of the eye's image.
>> Perceived size takes distance into account, so the size seems steady.

## 2
**Perceptual constancy** is the tendency to see objects as having stable properties despite changes in the information reaching the eye. The main kinds:

- **Size constancy**: an object looks the same size at different distances.
- **Shape constancy**: a door looks rectangular whatever the angle.
- **Lightness constancy**: a white object looks white in dim or bright light.
- **Colour constancy**: a banana looks yellow in daylight and under a lamp.
- **Position constancy**: the world looks steady when your eyes move.

**How it works, roughly.** The brain does not use the raw image alone. It combines the image with other clues, such as distance cues ([[depth-motion]]), the lighting of the whole scene, and what it knows about objects. It starts from the raw signals described in [[vision-basics]].

**Where you meet it.** Photographers and screen designers meet it when a camera shows a different colour from what the eye saw: the camera has no brain correcting for the lamp. The viral photograph of a dress in 2015 split viewers, some seeing blue and black, others white and gold.

**What it is not.** It is not an error or a lack of attention. It usually makes perception more accurate about the world, not less.

**How to think about it.** Imagine a detective. The image is a clue to two things mixed together, the object and the viewing conditions. The brain tries to separate them. It estimates the conditions (how far, what light) and subtracts them. When the evidence about the conditions is weak, as with the dress photograph, different brains settle on different answers.

?? Why can a camera show a colour different from what you saw?
- Cameras are broken.
- *A camera records the light as it is, while your brain corrects for the lighting colour.
- Colours do not exist.
- Cameras see only black and white.
>> The brain subtracts the colour of the light; a simple camera does not unless it is set to.

## 3
**Size constancy, by hand.** A person 1.8 metres tall stands 5 metres away, then 10 metres away. The angle they take up in your view is

$$\theta = 2 \arctan\!\left(\frac{1.8/2}{d}\right).$$

At 5 m: $\theta = 2 \arctan(0.18) \approx 20.4°$. At 10 m: $\theta = 2 \arctan(0.09) \approx 10.3°$. The image on your eye halves.

Emmert's law (1881) says perceived size is roughly the image size multiplied by the perceived distance:

- At 5 m: $20.4 \times 5 \approx 102$.
- At 10 m: $10.3 \times 10 \approx 103$.

The two products match, so the person looks the same size. The brain has used distance to cancel the change. If you remove the distance cues (as Holway and Boring did), the brain loses the correction, and the far person looks smaller.

**Lightness constancy, by hand.** Light reaching the eye equals the surface's reflectance (the share of light it bounces back) times the light falling on it. In made-up units:

| Object | Reflectance | Light falling on it | Light reaching the eye |
|---|---|---|---|
| White paper in shade | 0.90 | 100 | 90 |
| Coal in bright sun | 0.05 | 2,000 | 100 |

The coal sends more light to the eye than the paper, yet the paper looks white and the coal looks black. The brain compares each surface with its neighbours under the same light: paper in shade is much brighter than its shaded surroundings, and coal in sun is much darker than its sunlit surroundings. Ratios survive changes in lighting, even when the raw amounts do not. Edwin Land and John McCann (1971) showed this with patchwork displays, and called their model **retinex**.

?? Why does coal in bright sun still look black although more light reaches the eye from it than from white paper in shade?
- Coal glows.
- *The brain judges each surface relative to its surroundings under the same light, not by the raw amount of light.
- Black cannot be bright.
- The paper reflects nothing.
>> Ratios between neighbouring surfaces stay the same when the lighting changes.

## 4
**Under the hood (specialist).**

**The inverse problem.** The image is a product: lightness is reflectance times illumination, and size is real size over distance. A single image cannot separate the factors, so the brain needs assumptions or extra information. This is what makes constancy a problem of inference (Helmholtz called it unconscious inference).

**Evidence about how it works.**

- *Size.* Perceived size follows distance cues, as in Holway and Boring (1941). Newborn babies show some size constancy (Slater, Mattock and Brown, 1990). Murray, Boyaci and Kersten (2006) found that the area of activity in V1 changed with perceived size even when the retinal image did not, so correction happens early.
- *Lightness.* Land and McCann's retinex relied on ratios of light across edges. Adelson's checker-shadow illusion (1995) shows its limits: two squares with identical light look very different because the brain decides one is in shadow, and corrects.
- *Colour.* Brain areas such as V4 and nearby regions support colour constancy; people with damage there can lose it (cerebral achromatopsia is the loss of colour experience itself). Constancy is good but not perfect, and gets worse with unusual lighting.
- *The dress.* Lafer-Sousa, Hermann and Conway (2015) found that about 57% of those they surveyed saw blue and black and about 30% white and gold, and argued that people assume different lighting: bluish daylight or warm artificial light. Differences in assumptions about the light, not in the eyes, seem to explain it. Claims that the pattern relates to when people wake up have not been firmly established.

**Where AI meets it.** The connection is practical and also an analogy.

- *Cameras.* Automatic white balance does a machine version of colour constancy. A simple method, the grey-world assumption (Buchsbaum, 1980), assumes the average colour of a scene is grey and rescales to fit. Retinex ideas were developed for image enhancement. These methods fail on scenes dominated by one colour, as a person would be fooled by a room painted all green.
- *Learning invariance.* Networks gain tolerance to lighting, size and position from the design of [[cnn-architectures]], and from [[augmentation]] such as brightness and colour changes. But Azulay and Weiss (2019) showed that image classifiers can change their answers after tiny shifts, so their invariance is weaker than it looks, unlike human constancy.
- *Normalisation.* Carandini and Heeger (2012) argued that dividing a cell's response by the activity of its neighbours is a general brain computation that helps cancel overall lighting. [[normalisation]] layers in networks divide activations in a similar way. The analogy is loose: the uses and details differ.

?? What did Murray, Boyaci and Kersten (2006) find?
- V1 ignores size.
- *Activity in V1 followed perceived size, not only the size of the retinal image.
- Size constancy does not exist.
- Only the retina mattered.
>> Correction for distance shows up early in visual cortex.

## 5
**Open problems in the field.**

- **How does the brain estimate the light?** Models suggest using cues such as the brightest surface, the average colour, shadows and known object colours. Which cues matter, and how they are combined, is still debated. Gilchrist's anchoring theory and Bayesian models (Brainard and colleagues) give different pictures of the process.
- **Individual differences.** The dress showed that healthy people can differ strongly in what they perceive from the same image. Whether the cause lies in experience, in expectations of lighting, or in biology is not settled.
- **Where is the correction made?** Murray, Boyaci and Kersten (2006) found effects in V1, but others point to later areas as well as feedback from them. How early and late stages share the work is open.
- **Constancy in development.** Newborns show some constancy (Slater and colleagues, 1990), yet it improves for years. What is built in and what is learned is debated.

**Where it meets AI.** Systems that must work in all light and from all angles, such as robots and cars, need something like constancy. A question is whether models can learn an invariance that is as broad as people's without losing detail they need, and how to test for it beyond lab images. Another is whether the weakness shown by Azulay and Weiss (2019) comes from the design of the networks, from training, or from the data. Using human colour constancy as a benchmark for image processing remains an open research aim.

**Still unknown.** How the brain so reliably untangles surfaces from light, and why, on rare occasions, such as the dress, different brains reach different answers from the same image.

?? What did Lafer-Sousa, Hermann and Conway (2015) suggest explains the dress?
- Different cameras.
- *People assume different lighting conditions and correct for them differently.
- The dress changes colour.
- Everyone sees the same colour.
>> The photo gives weak cues about the light, so brains settle on different guesses.

