@@ cognitive-neuroscience
say: Cognitive neuroscience asks which parts and patterns of the brain carry out which mental jobs, by combining scans, brain damage, recordings and models with carefully designed tasks.
mixup: A bright patch on a brain scan does not mean "this region does X, and only X". Scans show where blood flow changed during a task, and one region usually takes part in many tasks.
real: In 1953 the surgeon William Scoville removed parts of the temporal lobes of a patient known as H.M. (Henry Molaison) to treat severe epilepsy. Afterwards he could no longer form new everyday memories, yet he could still learn new motor skills such as mirror drawing. Scoville and Brenda Milner reported the case in 1957, and it showed that making new memories and learning skills depend on different brain systems.

## 1
Imagine you are handed a radio you have never seen and asked to find out how it works. You could do several things. You could listen to the sounds and note which stations play. You could pull out one part at a time and see what goes wrong. You could hold a sensitive meter near it to see which parts get warm when it plays a song, or measure tiny electrical flickers from outside the case.

Studying the mind through the brain is the same detective work. Each method gives a different clue. Watching someone do a task shows what the mind can do. Studying people with injuries shows what breaks when one part is gone. Scanners show which areas get busier. Put the clues together and a picture of the machinery begins to form.

This field is called **cognitive neuroscience**. Its trick is to join two kinds of knowledge that began apart: careful experiments on thinking, and measurements of the brain.

?? Why do scientists combine several methods rather than relying on one?
- Because each method is too expensive to use alone.
- *Each method gives a different kind of clue, and agreement between them is more convincing than any single one.
- Because brain scans never work without help.
- Because thinking cannot be tested in a laboratory.
>> Scans, injuries and behaviour each show something different, so a claim supported by several is stronger.

## 2
**Cognitive neuroscience** is the study of how mental processes such as memory, attention, language and decision-making are carried out by the brain. It starts from a simple assumption, often called the link between [[mind-brain|mind and brain]]: mental events depend on brain events.

**Where you meet it.** Reading research, treatments for memory loss and attention problems, and the memory and thinking tests that hospitals use to spot conditions such as dementia all come from this field.

**What it is not.** It is not the same as neuroscience alone, which can study a single nerve cell without asking about thinking. It is not the same as psychology alone either, which can study behaviour without asking where in the brain it happens. And it is not mind-reading: a scan cannot tell you what you are thinking in detail.

**How to think about it.** An expert keeps two questions side by side: *what job is being done* (a mental process, studied with tasks) and *what is doing it* (brain tissue, studied with [[brain-imaging|scans]] and [[lesion-studies|damage studies]]). Strong claims need both. The field builds on ideas such as [[memory]], [[working-memory]] and [[attention-mind|attention]], and it supplies the evidence for them.

?? Which pair of questions does cognitive neuroscience keep side by side?
- Who is the participant, and how old are they?
- *What mental job is being done, and which brain parts carry it out?
- How much does the scan cost, and how long does it take?
- What does the person feel, and what do they say?
>> The field links a mental process, studied with tasks, to its brain basis, studied with scans, damage and recordings.

## 3
**Two classic ways to reason from the brain to the mind, worked by hand.**

**1. Subtraction in a scan.** Suppose you want the brain activity for *reading words*. Reading words involves seeing, so you compare two conditions:

| Condition | What the person does |
|---|---|
| A (task) | Looks at real words and reads them silently |
| B (control) | Looks at meaningless strings of shapes of similar size |

Subtract the activity in B from A. What is left is activity linked to the extra step in A: recognising words. The logic only works if the control differs from the task in *one* respect. If the task also used colour and the control did not, you could not tell colour from reading.

**2. Double dissociation from brain damage.** Take two patients.

- Patient P has damage in region X. She understands speech but cannot speak fluently.
- Patient Q has damage in region Y. He speaks fluently, but what he says is often meaningless, and he struggles to understand speech.

Premises: P fails task 1 but passes task 2; Q fails task 2 but passes task 1. Conclusion: the two tasks rely on at least partly separate brain systems. If only P existed, you could say task 1 is just harder. Two patients with opposite patterns rule that out. This pattern is the pairing of Broca's and Wernicke's aphasias, first described in the nineteenth century.

?? Why is a double dissociation stronger evidence than a single patient who fails one task?
- Because two patients are always better than one.
- *Opposite patterns in two patients rule out the explanation that one task is simply harder.
- Because it proves exactly which cells are responsible.
- Because it removes the need for control tasks.
>> A mirror-image pattern shows the two tasks can fail independently, so difficulty alone cannot explain it.

## 4
**The tools and what they measure.**

| Method | What it records | Time detail | Space detail | Note |
|---|---|---|---|---|
| EEG | Voltage on the scalp from many neurons firing together | Milliseconds | Poor, centimetres | Cheap, quiet; Hans Berger recorded the first human EEG in 1924 |
| MEG | Tiny magnetic fields from the same activity | Milliseconds | Better than EEG | Needs a shielded room |
| fMRI | Blood oxygen changes (the BOLD signal) that follow neural activity | Seconds, because blood responds slowly, peaking about 4 to 6 seconds after a stimulus | Millimetres | Indirect: it measures blood, not firing |
| TMS | A magnetic pulse that briefly disturbs a spot of cortex | Milliseconds | Centimetres | Lets you test cause, not just correlation |
| Lesion studies | Behaviour after damage | n/a | Depends on the injury | Shows what a region is *needed* for |
| Single-cell recording | Spikes from one neuron, usually in animals or during surgery | Milliseconds | One cell | The most direct signal |

**Statistics matter more than they seem.** A scan has tens of thousands of tiny volume units (voxels). Test each for a task effect and some will light up by chance. Bennett and colleagues (2009) showed this with a dead salmon: without correcting for the many tests, the scan "found" brain activity in the fish. Corrections for multiple comparisons are now standard.

**Reverse inference.** It is tempting to argue: "area Z lit up, and Z is known for fear, so the person felt fear." Poldrack (2006) pointed out that this is weak unless Z responds *only* to fear, which is rarely true. The sounder direction is forward: manipulate a task, then see which regions change.

**Decoding and encoding.** Instead of asking which region is busy, analysts train a classifier to predict what a person was looking at from the pattern across many voxels (multivariate pattern analysis), or build an encoding model that predicts the signal from features of the stimulus.

**Where AI meets it.** The link runs both ways. Deep networks trained to recognise objects ([[network]]) turned out to predict responses in the monkey's high-level visual cortex better than earlier models, a result associated with Yamins, DiCarlo and colleagues (2014). Decoding work uses [[language-model|language models]] to turn brain signals into words: Tang and colleagues (2023) reconstructed the gist of stories that people heard or imagined from fMRI, after training on hours of that same person's data. The analogy is loose in one respect: matching activity patterns shows that a network *resembles* the brain on a task, not that it works the same way inside.

?? Why can fMRI not follow very fast changes in thinking?
- It only works on sleeping people.
- It measures magnetic fields too weak to time.
- *It follows blood flow, which responds over seconds, rather than the neurons themselves.
- It cannot take a picture of the brain surface.
>> The BOLD signal is a slow blood response, so timing detail is limited to seconds.

## 5
**Open problems in the field.**

- **Causes, not correlations.** Scans mostly show which areas are active. Methods such as TMS and lesion studies show what is needed, but each has limits, and the best answers need several of them.
- **Reliability of scans.** Eklund, Nichols and Knutsson (2016) tested common fMRI statistical methods on resting data and found some of them produced far more false positives than expected. This led to better methods and a wider push for sharing data and code. Small studies correlating brain measures with traits can also be unstable: Marek and colleagues (2022) showed that "brain-wide association" findings often need thousands of people to replicate.
- **Individual differences.** Group averages hide the fact that brains differ in their layout.
- **Many regions, one thought.** Complex tasks recruit networks, and how these networks coordinate is still being worked out.

**Open problems where it meets AI.**

- Brain-like network models can predict neural data, but several quite different models fit about equally well, so fit alone cannot say which is right.
- Decoding systems raise questions of mental privacy. Tang and colleagues (2023) found their decoder worked only when the person cooperated, but the technology will improve.
- Whether lessons from [[computational-models-mind|computational models]] about *how* a computation is done will turn out to describe the brain, or only describe what the brain achieves.

What is still unknown: how the brain turns patterns of cell firing into the experience and flexibility of thought.

?? What did the dead salmon study warn about?
- That fish brains resemble human brains.
- *That without correcting for many comparisons, a scan can show "activity" that is just chance.
- That fMRI cannot be used on animals.
- That dead tissue still thinks.
>> Testing thousands of voxels without correction produces false positives, even in a fish that could not be thinking.

@@ computational-models-mind
say: A computational model turns a theory of the mind into a working procedure, so that you can run it, compare its output with how people really behave, and see whether the theory is any good.
mixup: A program that behaves like a person does not show that the mind works like that program. Many different mechanisms can produce the same behaviour, so a good fit is only a first step.
real: In 1972 Robert Rescorla and Allan Wagner proposed a short equation for how animals learn that one signal predicts another. Kamin (1969) had found "blocking": if an animal already knows a tone predicts a shock, then adding a light alongside the tone teaches it almost nothing about the light. The Rescorla-Wagner equation explained this from one simple rule, and it also made further predictions that could be tested in other experiments.

## 1
Suppose you think a thermostat works by comparing the room temperature with a number you set, and switching the heater on when the room is colder. How could you check your idea? One way is to build a tiny machine that follows exactly that rule and see whether it behaves like the real thermostat. If your machine keeps the room warm in the same way, your idea is plausible. If it behaves differently, your idea is wrong or incomplete.

Scientists who study thinking do the same with the mind. They cannot open the mind and look, so they write down a theory as exact steps a computer can follow: how a person reads a word, chooses between two prizes or learns a new rule. Then they run it. If the program makes the same choices, and the same *mistakes*, as people do, the theory gains support.

That is a **computational model of mind**. It is a theory so precise that it can be run.

?? What is the main benefit of writing a theory of thinking as a working program?
- It makes the theory true.
- It makes the experiment unnecessary.
- *It forces the theory to be exact, so it can make clear predictions that real behaviour can confirm or contradict.
- It proves the mind is a computer.
>> A vague theory can explain anything; a running model must commit to specific predictions.

## 2
A **computational model** of a mental task is a set of steps (a procedure, see [[algorithm]]) that takes the same input a person gets and produces the same kind of output, for example a choice, a reaction time, or an error.

Models come in several families:

- **Rule-based or symbolic**: explicit if-then rules about facts and goals.
- **Probabilistic**: the mind is treated as weighing evidence, using ideas from [[bayes|Bayes' rule]].
- **Neural-network**: many simple connected units that adjust their links with experience, as in the [[perceptron]] and later networks.

**Why it matters.** Models of memory, attention and learning let researchers make exact predictions, such as how fast forgetting will happen, and the ones that fail show where theories need to change.

**What it is not.** A model is not the mind, any more than a weather simulation is the weather. It also is not the same as an AI product: an AI system is built to do a job well, while a model of mind is built to do it *the way people do*, mistakes included.

**How to think about it.** David Marr (1982) separated three levels: what problem is being solved, which steps solve it, and how brain tissue carries out those steps. A model usually speaks at one or two levels, and confusing the levels causes most arguments. Models test theories about the [[mental-models|representations]] people hold.

?? How does a model of the mind differ from an AI system built to do the same task?
- It is always smaller.
- *A model is built to match human behaviour, including the mistakes, while an AI system is built to perform well.
- A model does not use a computer.
- They are the same thing.
>> The goal of a model of mind is explanation of how people do it, not the best possible score.

## 3
**A model worked by hand: the Rescorla-Wagner rule.** It describes how strongly an animal comes to expect an outcome (such as food) after a signal (such as a bell). Let $V$ be the strength of that expectation and $\lambda$ the strength of the outcome that actually follows (1 when food appears). After each trial:

$$\Delta V = c\,(\lambda - V)$$

where $c$ is a learning rate, here 0.3. The change is proportional to the *surprise*, $\lambda - V$.

| Trial | $V$ before | Surprise $\lambda - V$ | Change $0.3 \times$ surprise | $V$ after |
|---|---|---|---|---|
| 1 | 0 | 1.00 | 0.30 | 0.30 |
| 2 | 0.30 | 0.70 | 0.21 | 0.51 |
| 3 | 0.51 | 0.49 | 0.147 | 0.657 |
| 4 | 0.657 | 0.343 | 0.103 | 0.760 |

The curve rises fast and then levels off, which matches the typical shape of learning curves in animals.

**Blocking, from the rule.** After many trials, a bell alone has $V_{\text{bell}} \approx 1$. Now present bell and light together with food. The prediction is the *sum* of both strengths, so the surprise is $1 - (1 + 0) = 0$ and the light learns nothing. Without the earlier training, the surprise would be large and the light would learn. The model matches what Kamin found in 1969, and it came from a single equation.

?? On trial 2, the model's surprise is 0.70. Why is this smaller than on trial 1?
- The food became smaller.
- The learning rate went down.
- *The expectation $V$ has grown to 0.30, so less of the outcome is unexpected.
- Animals forget between trials.
>> Surprise is $\lambda - V$, and $V$ rose from 0 to 0.30 after the first trial.

## 4
**What makes a model good, and how to judge it.**

- **Fit.** Compare the model's output to human data, for example the proportion of right answers or the distribution of reaction times. Fit alone is weak, because a flexible model can fit anything.
- **Parameters.** The learning rate $c$ is fitted to the data. More free parameters mean more flexibility, so use measures that penalise complexity (such as AIC or BIC) or **cross-validation**, which tests the model on data it was not fitted to.
- **Model recovery.** Generate fake data from model A, fit it with models A and B, and check that A wins. If the methods cannot recover the truth on fake data, they cannot be trusted on real data.
- **Parameter identifiability.** Check that different parameter settings produce different behaviour, otherwise the fitted values mean little.
- **Falsifiable predictions.** The best models make a prediction that rivals do not, such as blocking.

```python
# Fit a learning rate c by least squares (toy example)
import numpy as np
from scipy.optimize import minimize_scalar

data = np.array([0.30, 0.50, 0.68, 0.74])      # observed response strength by trial

def predict(c, n=4):
    v, out = 0.0, []
    for _ in range(n):
        v += c * (1 - v)
        out.append(v)
    return np.array(out)

best = minimize_scalar(lambda c: ((predict(c) - data) ** 2).sum(), bounds=(0, 1), method="bounded")
print(best.x)  # fitted learning rate
```

**Main families of cognitive architecture.** ACT-R (John Anderson and colleagues) and Soar (Newell and colleagues) are programs of symbolic rules plus memory systems. Bayesian models (for example Tenenbaum, Griffiths and colleagues) treat judgments as probabilistic inference. Connectionist models (Rumelhart, McClelland and the PDP group, 1986) learn from examples with networks.

**Known limits.** Roberts and Pashler (2000) warned that goodness of fit is not enough, because a model's flexibility is often not checked. Jones and Love (2011) criticised some Bayesian work for showing that a behaviour is *consistent* with optimal inference without testing the mechanism.

**Where AI meets it.** Many AI ideas began as models of mind. The [[perceptron]] was introduced as a model of how a neuron-like unit could learn to classify. The Rescorla-Wagner rule is mathematically the same as the delta rule used in early neural networks (Widrow and Hoff, 1960) and a close relative of the learning step in [[backprop|backpropagation]]. Prediction-error learning of this kind was linked to the brain chemical dopamine by Schultz, Dayan and Montague (1997), and the same maths drives [[reinforcement|reinforcement learning]] ([[dopamine-reward]]). The loose part: an AI system can borrow the maths without being a faithful model of any human process.

?? Why is cross-validation used when fitting a cognitive model?
- To make the model fit the data better.
- To reduce the number of participants.
- *To check that the model predicts new data, not only the data it was fitted to.
- To remove the learning rate.
>> A model that only fits old data may just be flexible; testing on fresh data shows whether it captures something real.

## 5
**Open problems in the field.**

- **Many models, same behaviour.** Different mechanisms often make the same predictions, so progress needs experiments designed to tell them apart.
- **Scope.** Most models cover one task. A theory of the whole mind (Newell called for "unified theories of cognition" in 1990) is still out of reach.
- **Levels.** Knowing a model fits behaviour does not tell you how neurons do it, and mapping Marr's levels onto each other remains hard.

**Where it meets AI.**

- Lake, Ullman, Tenenbaum and Gershman (2017) argued that people learn from far less data than neural networks, build causal models, and learn to learn, and that AI should aim for the same. This is still debated: others argue that scaling networks could close the gap.
- Binz and Schulz (2023) tested a large language model on classic psychology experiments on decisions and reasoning. It matched people in some tasks and differed sharply in others. More recently, Binz and colleagues (2025) described a language model fine-tuned on data from many psychology experiments, called Centaur, that predicted human choices in new settings better than several earlier cognitive models. Whether it *explains* anything, or only predicts, is the open question: a model that predicts well can still be a black box.
- Whether [[language-model|language models]] should be treated as models of the mind at all, or only as tools that produce humanlike output.

What is still unknown: whether prediction and explanation can be had together, and how to tell which mechanism lies behind two models that behave alike.

?? What was Kamin's blocking effect, and why did it help the Rescorla-Wagner model?
- Animals refused to learn anything after one shock; the model ignored it.
- *A signal that adds no surprise teaches nothing; the model's surprise term predicted it from one equation.
- Animals learn faster with more signals; the model had no equation for it.
- Animals forget quickly; the model needed no changes.
>> If an earlier cue already predicts the outcome, no surprise is left to learn from, which is just what the equation says.

@@ conversation
say: In conversation, people start speaking about a fifth of a second after the other stops, which is possible only because they predict when and what the other will say while they prepare their own turn.
mixup: Turn-taking is not waiting for silence. The typical gap is shorter than the time needed to plan a sentence, so listeners must already be preparing their reply before the speaker has finished.
real: Stivers and colleagues (2009) compared question-and-answer pairs in everyday conversation in ten languages from around the world, from Japanese to Danish. In every language the most common response came within about a fifth of a second of the question ending. The average gap differed between languages (shortest in Japanese, longest in Danish), but only by a fraction of a second, so the pattern looks universal.

## 1
Think of a game of catch. You do not wait until the ball lands in your friend's hands before you reach out. You watch where it is going, guess when it will arrive, and start moving early so that you are ready at the right instant.

A conversation works the same way. When your friend asks, "What are you doing at the weekend?", you do not wait for the final word and then start to think. By the time they reach "weekend", you already know it is a question about plans and have started to build your answer. You also know roughly when they will stop, so you are ready to speak straight away.

This is why a gap of silence longer than about half a second in a conversation feels awkward: it means one person has stopped predicting. The skill of swapping turns smoothly is called **turn-taking**.

?? Why do people start talking so quickly after the other person finishes?
- Because they have not been listening.
- *Because they predict the end of the turn and prepare their reply while the other is still talking.
- Because silence is physically uncomfortable.
- Because they speak from memory.
>> The planning of a reply starts before the other person finishes, so the answer is ready at the right instant.

## 2
**Conversation** is talk in which speakers take turns. The study of its rules grew out of the work of Harvey Sacks, Emanuel Schegloff and Gail Jefferson (1974), who described a simple system: a speaker can say as much as they want within a turn, but at certain points (where a sentence, a clause or a question could be complete) another speaker may take over.

Key ideas:

- **Gaps and overlaps are small.** The usual gap between turns is about 200 milliseconds (a fifth of a second), and overlaps, where both speak, are brief.
- **Adjacency pairs.** Some turns call for a response: a question for an answer, a greeting for a greeting, an offer for an acceptance or refusal.
- **Repair.** When something goes wrong, people fix it: "Sorry, what?", "Do you mean the red one?". Repair is so common that it is a normal part of talk, not a failure.
- **Meaning in context.** What is *implied* often matters more than what is said ([[pragmatics]]). "Can you pass the salt?" is a request, not a question about ability.

**Where you meet it.** Voice assistants and chatbots often feel awkward because of their gaps and interruptions, while conversation analysts study how people repair misunderstandings.

**How to think about it.** Turn-taking is a joint prediction. It needs [[language-comprehension|understanding speech as it arrives]], and [[theory-of-mind|a model of what the other person knows and wants]]. It also underlies manners: how a refusal is softened is part of politeness and tone.

?? What is an adjacency pair?
- Two people who sit next to each other.
- Two words that always appear together in a sentence.
- *A turn that calls for a particular kind of reply, such as a question and an answer.
- A pause followed by an interruption.
>> Some turns expect a matching next turn, and noticing when it is missing is how people spot trouble.

## 3
**The timing puzzle, worked by hand.**

Facts from experiments on speech planning: naming a single picture takes a speaker around 600 milliseconds from seeing it to starting to speak (the figure varies with the word, and a full sentence takes longer). Measured gaps between turns average around 200 milliseconds.

If a speaker waited for the end of the other person's turn before starting to plan, the gap would be at least 600 ms, three times what is observed. So the planning must start earlier:

$$\text{planning must start at least } 600 - 200 = 400 \text{ ms before the other person finishes.}$$

For a longer reply, it starts earlier still, which means the listener works out the *gist* of the question long before its final word.

**What the listener uses to predict the ending.**

| Clue | Example |
|---|---|
| Grammar | "Do you want tea or ..." is almost finished after "or" plus one word |
| Meaning | A question about the weekend needs a plan as an answer |
| Sound | Pitch falls and the last syllable stretches near the end of a statement |
| Eyes and gesture | Gaze often moves to the next speaker near the end |

A rough test is to remove each clue. In experiments, people predict ends of turns well from the words alone, and less well from sound alone.

?? A listener needs about 600 ms to plan a reply and the gap is about 200 ms. When must planning start?
- After the speaker finishes.
- About 200 ms after the speaker finishes.
- *About 400 ms or more before the speaker finishes.
- Exactly at the end of the first word.
>> Planning takes 600 ms but the answer arrives 200 ms after the other stops, so it must begin at least 400 ms early.

## 4
**How this is measured.** Researchers label recordings of natural talk and measure the time between the end of one turn and the start of the next. Stivers and colleagues (2009) used question-answer pairs because the end of a question and the start of an answer are easy to mark. In speech production studies, picture-naming and similar tasks give planning times (see Indefrey and Levelt's 2004 review of word production).

**Competing accounts.**

- **Prediction and early planning** (Levinson and Torreira, 2015; Levinson, 2016): listeners predict the end and plan early, as in the worked example.
- **Oscillator accounts**: brain rhythms synchronise between speakers so that turns line up. This is a minority view and harder to test.
- **Reaction-based accounts**: people react to cues such as a falling pitch and start. These struggle to explain gaps shorter than the reaction time to a cue.

**Where conversation breaks.** Gaps longer than about 500 ms to 1 second are noticed as hesitation or disagreement. Delays on a poor phone line show how much of social trust depends on timing. Repair has an order: first the speaker tries to fix their own trouble, and others usually prompt with a short "huh?". Dingemanse and colleagues (2013) found a word like "huh?" with a similar sound and function in many unrelated languages, which suggests it is shaped by the needs of conversation.

**Where AI meets it.** Most voice assistants treat the end of a turn as a stretch of silence, usually a few hundred milliseconds, and then reply. Because human turns often contain pauses, this makes them either cut people off or react slowly. Research on turn-taking in dialogue systems (see Skantze's 2021 review) tries to predict the ends of turns from words, pitch and timing, which is much like what people do. Newer speech models that listen and speak at once, so that they can be interrupted or add "mm-hm", move closer to human timing. A [[language-model]] that works only on text lacks the sound cues, so for speech it needs a model of sound ([[speech]]). The comparison is loose: the human system is built on shared goals and a [[theory-of-mind]], while the machine predicts patterns in signals.

?? Why does waiting for silence work badly as a way to decide that a speaker has finished?
- People never pause while speaking.
- *People pause inside turns, and the real gap between turns is shorter than the time needed to detect a pause.
- Silence cannot be recorded.
- It works well, so it is the standard method in all systems.
>> Pauses occur inside turns, and responding after detecting silence is slower than the human gap of about 200 ms.

## 5
**Open problems in the field.**

- **How prediction works in the brain.** It is still debated how much listeners predict the *words* and how much only the *timing* of the end (Garrod and Pickering, 2015, and Levinson, 2016, offer related but different views).
- **Universality and variation.** Stivers and colleagues (2009) found a shared pattern, but cultures differ in how much overlap and silence feel polite, and the languages studied were a small sample of those spoken.
- **Multimodal talk.** Gaze, gesture and sign languages carry turn-taking cues. Signers also take turns with similarly short gaps, so the system is not specific to sound.

**Where it meets AI.**

- Making voice systems that handle interruptions, backchannels ("uh-huh") and silences as humans do. Systems that listen and speak at the same time have been reported (for example Kyutai's Moshi in 2024), but dependable natural timing in long, messy conversations is not solved.
- Whether a [[language-model|language model]] that was trained only on text has a useful sense of timing, or of what the other person knows ([[theory-of-mind]]).
- Evaluating conversation: a benchmark with a single right answer misses the repair, timing and shared understanding that make talk work.

What is still unknown: how much of human turn-taking is language-specific machinery, and how much comes from general abilities to predict and cooperate.

?? What does a short "huh?" found in many languages suggest?
- That all languages come from one ancestor.
- *That the sounds of repair words are shaped by the pressures of quick, real-time conversation.
- That people only ever say "huh?" when they are angry.
- That repair is rare.
>> Dingemanse and colleagues found similar short repair words across unrelated languages, consistent with shared conversational needs.

@@ cooperation-trust
say: People cooperate far more than a purely selfish calculation predicts, mainly when they expect others to cooperate too and can punish those who take without giving.
mixup: Cooperation is not simply kindness, and it is not always irrational. Much of it is conditional: people give when they expect others to give, and they stop when they see free-riding go unpunished.
real: Herrmann, Thöni and Gächter (2008) ran the same public goods game with punishment in sixteen cities around the world and published the results in Science. In some cities, such as Boston and Copenhagen, punishment was aimed mostly at people who gave little. In others, such as Muscat and Athens, people also punished those who gave a lot, which pushed cooperation down. Weak norms of civic cooperation and a weak rule of law in a country predicted more of this antisocial punishment.

## 1
Picture a group of friends sharing a flat. Washing the dishes takes effort. If everyone does a bit, the kitchen is clean and everyone is better off. But each person can think: "If I skip it tonight, someone else will do it." If everyone thinks that, the dishes pile up.

Yet in real flats, people usually do wash up. They do it because they trust the others will, because they would feel bad otherwise, and because someone who never helps gets a frosty look. When trust breaks, things change quickly: once one person is seen cheating, the rest often stop helping too.

**Cooperation** is people working together for a shared gain, even when each could do better alone by not helping. **Trust** is the expectation that the other person will do their part.

?? Why do flatmates usually still wash the dishes, even when skipping looks easy?
- Because they are forced by law.
- *They expect others to do their part, care about their reputation and feel uneasy about free-riding.
- Because dishes are hard to dirty.
- Because nobody ever thinks about skipping.
>> Trust, reputation and the feeling that cheating is wrong keep many people cooperating when a selfish choice would pay.

## 2
**Cooperation** means paying a cost so that a group gains. The puzzle is in how a purely self-interested person would act: they would take the benefit and give nothing, which is the logic of the [[prisoners-dilemma|prisoner's dilemma]]. If all followed that logic, nobody would cooperate. Yet people do, in experiments and in real life.

Three groups of explanations:

- **Repetition and reputation.** If you will meet again, or others can hear how you acted, giving now pays later ([[repeated-games]]).
- **Conditional cooperation and punishment.** Many people give if others give, and are willing to pay a small cost to punish those who do not.
- **Evolution and culture.** Tendencies to cooperate may have spread because groups that cooperated did better, and norms are passed on by learning ([[cooperation-evolution]], [[social-learning]]).

**Where you meet it.** Trade, shared resources such as fisheries and online marketplaces rely on trust. Experiments with money games show how much societies differ.

**How to think about it.** Treat cooperation as a *belief about others* as much as a trait of one person. The same person may give when they expect others to give and keep everything when they do not. This is why institutions such as contracts, ratings and reputations matter: they change what people expect, which is what holds cooperation up. Close bonds work in the same way over time ([[close-relationships]]).

?? Which expectation best predicts whether someone gives in a group game?
- Their height.
- Whether the game has a time limit.
- *What they think other group members will give.
- The colour of the instructions.
>> Many people are conditional cooperators: they match what they expect from others.

## 3
**A public goods game, worked by hand.** Four players each get 10 tokens. Each may put any number into a shared pot. The pot is doubled and split equally among all four, whether or not they contributed.

**Everyone gives all 10.** Pot = 40, doubled to 80, each gets $80/4 = 20$. Everyone ends with 20.

**One player keeps 10, the others give 10.** Pot = 30, doubled to 60, each gets 15. The free-rider has $10 + 15 = 25$. The three givers have 15 each, less than the 20 they would have had if all had given.

**Why a selfish player keeps everything.** Each token put in returns only $2/4 = 0.5$ tokens to the giver. Giving loses half a token for the giver, whatever the others do. If all think this way, nobody gives, and each ends with 10: half of what they could have had.

**Adding punishment.** Now allow players to pay 1 token to make a free-rider lose 3 tokens (the ratio used by Fehr and Gächter, 2000). If the free-rider above loses 3 tokens for each token spent on punishing, three punishers would take 9 tokens from them, leaving 16. Costly for the punishers (1 each), but it makes free-riding unprofitable for the next round if the offender expects it.

| Setting | Typical result across experiments |
|---|---|
| No punishment, repeated | Giving starts at around half, then declines round by round |
| Punishment allowed | Giving rises or stays high |

**Think it through.** In the one-shot version, the Nash prediction is zero ([[nash-equilibrium]]), which is what [[game-theory]] says about purely selfish players. The behaviour people actually show departs from it.

?? In the game above, why does a selfish player give nothing?
- Because the pot is never doubled.
- *Each token given returns only 0.5 tokens to the giver, so keeping it always pays more.
- Because splitting is unfair.
- Because giving is banned.
>> The pot is doubled and split four ways, so each given token comes back as half a token.

## 4
**Methods.** Behavioural economists use small, real-money games:

- **Public goods game**: as above.
- **Ultimatum game**: one player proposes a split of money; the other can accept or reject, and if they reject, both get nothing. Pure selfishness predicts that any positive offer is accepted. In practice offers of less than about a fifth are often rejected.
- **Trust game** (Berg, Dickhaut and McCabe, 1995): the sender may send money, it is tripled, and the receiver may send some back.
- **Dictator game**: one player decides a split with no response possible, which separates generosity from strategy.

**Players are of types.** Fischbacher, Gächter and Fehr (2001) found, in a public goods experiment, that many people (roughly half) were conditional cooperators, a minority were free-riders, and a smaller group gave irrespective of others.

**Mechanisms that sustain cooperation.**

| Mechanism | How it works | Evidence |
|---|---|---|
| Direct reciprocity | I help you because you helped me, and we meet again | Axelrod's computer tournaments (1984): the simple rule "tit for tat" did very well |
| Indirect reciprocity | I help you because others see that I help | Nowak and Sigmund (1998) models, and experiments on reputation |
| Costly punishment | Pay to sanction free-riders | Fehr and Gächter (2000, 2002) |
| Institutions | Rules, monitoring, ratings | Ostrom's field studies of shared resources |

**Differences between societies.** Henrich and colleagues (2001) played the ultimatum game in fifteen small-scale societies and found a wide range of offers, linked to how much the society relied on trade and cooperation in daily life. Herrmann and colleagues (2008) found that punishment of high givers ("antisocial punishment") was common in some cities and rare in others.

**Where AI meets it.** Researchers train groups of learning agents ([[reinforcement|reinforcement learning]]) in games where cooperation pays only if others join in. Leibo and colleagues (2017) designed "sequential social dilemmas" to study how agents learn to cooperate or defect, and found that results depend on the environment, such as how scarce resources are. A system like Meta's Cicero, which played the negotiation game Diplomacy at a strong human level in 2022, had to model other players' trust and plans, not just compute moves. Online marketplaces use ratings, a human-built tool for reputation. The comparison is loose: learning agents cooperate because their reward arrangement makes it pay, not because they feel obligations.

?? In the ultimatum game, why is a rejection of a low offer puzzling for selfish players?
- Because the proposer never offers money.
- *Rejecting leaves the rejecter with nothing, which is worse than accepting any positive offer.
- Because the game is played in secret.
- Because the offer is always fair.
>> A purely selfish responder would accept any amount above zero, but many people refuse unfair splits.

## 5
**Open problems in the field.**

- **Why people punish.** The idea of "strong reciprocity" (Bowles and Gintis, among others) says people have evolved a taste for punishing free-riders at a cost to themselves. Critics argue that in the lab people may be responding to the odd setting, and in real life punishment is more often gossip and exclusion than costly fines. Both are live positions.
- **Do lab games predict life?** Some studies link game behaviour to cooperation in the field, for example in herding and fishing communities, but the link is modest and depends on the setting.
- **Variation.** Cultural differences are large, but how much they come from institutions, history or beliefs is disputed ([[culture-psychology]]).
- **Replication and generality.** Most experiments use students in rich countries, so the "typical" result may not describe people generally.

**Where it meets AI.**

- Teaching learning agents to cooperate with humans, not only with copies of themselves, remains hard. An agent that cooperates well with itself can do badly with a person.
- Trust in AI systems: people may trust them too much or too little, and how trust forms in human-machine pairs is still an active question.
- Multi-agent systems that negotiate for people raise questions about whose interests they serve and whether they can be exploited.

What is still unknown: which parts of human cooperation are built-in tendencies, which come from culture, and how the two interact.

?? What did Herrmann, Thöni and Gächter (2008) find in sixteen cities?
- People everywhere punished only free-riders.
- *In some cities people also punished generous givers, which lowered cooperation, and this tracked local norms.
- Cooperation was identical everywhere.
- Punishment was never used.
>> Antisocial punishment varied by society and was linked to weaker civic norms and rule of law.

@@ creativity
say: Creativity is producing something both new and useful, and it seems to come from a rich store of knowledge combined with a flexible, sometimes lucky, search among possibilities.
mixup: Creativity is not a rare gift of a few artists or a flash from nowhere. Research finds it is a measurable mix of knowledge, effort and ways of searching, and it varies in degree across ordinary people.
real: In 1950, J. P. Guilford used his address as president of the American Psychological Association to point out how little psychology had studied creativity, and urged his colleagues to measure it. He later developed tests of divergent thinking, such as listing as many uses as possible for a brick, which became the basis for much of the research that followed.

## 1
Give someone a paper clip and ask: "How many different things could you use this for?" Most people say "hold paper together", "a bookmark", "pick a lock". Some go further: "a tiny hook", "a spring for a toy", "a tool to press a phone's SIM tray".

Creative thinking looks like that second kind of answer: moving away from the first, obvious use to something unexpected that still works. It needs two things. One is **knowledge**, since you can only combine what you know. The other is **searching widely**, which means being willing to try ideas that seem odd at first.

A new idea that is no use is just nonsense. A useful idea that is not new is just routine. **Creativity** needs both: new and useful.

?? Which description fits a creative idea?
- It is new but does not work at all.
- It is useful but copied exactly from elsewhere.
- *It is new and also useful or fitting for its purpose.
- It was thought of in a flash of inspiration.
>> Creativity is defined as the pairing of novelty with usefulness or value.

## 2
**Creativity** is the ability to produce work that is both **novel** (new for its setting) and **appropriate** (useful, fitting or valuable).

Researchers look at four angles, sometimes called the four Ps: the **person** (traits and knowledge), the **process** (how ideas are generated), the **product** (what is made) and the **place** (the setting and its rewards).

A well-known old description is Graham Wallas's (1926): **preparation**, **incubation** (stepping away), **illumination** (the idea arrives) and **verification** (checking it works). It is a helpful picture, though experiments on incubation give mixed results.

Margaret Boden (1990) separated three kinds:

- **Combinational**: unusual combinations of familiar ideas.
- **Exploratory**: exploring the possibilities inside a style, for instance writing new music in a known form.
- **Transformational**: changing the rules of the space itself, as when a new art movement appears.

**Where you meet it.** Companies run brainstorming and design sessions, and AI image and text tools now produce work that people judge to be creative.

**How to think about it.** An expert sees creativity as *search*. You hold a store of material in [[long-term-memory]] and move through it by [[analogy]], carrying a structure from one area to another. Breadth of knowledge supplies more to combine; flexibility lets you leave the usual path.

?? According to Boden, what is transformational creativity?
- Combining two familiar ideas.
- Writing within an established style.
- *Changing the rules of the space of possibilities so that new kinds of ideas can exist.
- Copying a famous work.
>> Transformational creativity changes the framework itself, unlike combinational or exploratory creativity.

## 3
**Measuring creativity by hand: two classic tests.**

**1. The Remote Associates Test (Mednick, 1962).** You see three words and must find a fourth that connects all three.

*cottage, swiss, cake* → **cheese** (cottage cheese, Swiss cheese, cheesecake).

Walk through it: try the first word and list neighbours (cottage cheese, cottage pie, cottage garden). Test each against the second word (Swiss cheese works; Swiss pie does not). Then confirm with the third (cheesecake). It tests *convergent* creativity: a single right answer reached by a flexible search.

**2. The Alternative Uses Task (Guilford).** "List as many uses for a brick as you can." Scoring uses:

| Score | Meaning | Example |
|---|---|---|
| Fluency | Number of ideas | 8 ideas = 8 |
| Flexibility | Number of different *categories* | build, weigh down, grind, weapon → 4 |
| Originality | How rare an answer is across a group | If only 1 in 100 people say "a doorstop for a robot", it scores high |
| Elaboration | Detail | "Heat it, wrap it, use it as a bed warmer" |

Suppose person A lists: *wall, wall, wall, house, path* (fluency 5, flexibility 1). Person B lists: *doorstop, paperweight, bookend, pestle, a weight for pressing cheese* (fluency 5, flexibility more than 3). B is more flexible even at the same fluency.

**Consensual assessment.** Teresa Amabile (1982) had expert judges rate creative products independently. High agreement among judges showed that people share a sense of creativity even without a formal definition.

?? Two people list five brick uses each. One uses are all "build a wall", "build a house", and so on; the other's span different kinds. Which score separates them?
- Fluency.
- *Flexibility.
- Elaboration.
- Neither; both are equal.
>> Flexibility counts different categories of use, so it separates narrow lists from wide ones.

## 4
**What shapes creative output.**

- **Knowledge.** Experts generate more and better ideas, but extreme expertise can lock people into one way of seeing (the "functional fixedness" shown in Duncker's 1945 candle problem, where people fail to see a box of tacks as a platform).
- **Constraints.** Moderate limits often help; blank pages are harder than a clear challenge.
- **Motivation.** Intrinsic interest tends to support creative work. Amabile's studies suggested that expected rewards and tight evaluation can lower it, but the effect depends on the task and has been debated.
- **Incubation.** Sio and Ormerod (2009) combined many studies and found a small benefit of taking a break, strongest when the person has worked hard on the problem first and the break is spent on an easy task.
- **Group brainstorming.** Studies since Taylor, Berry and Block (1958) found that people working alone and pooling their ideas often produce more than a group talking together, partly because people wait their turn and hold back.

**Neural findings.** Brain imaging suggests that creative idea generation involves networks for spontaneous thought and for control working together. Results vary across studies and tasks, so confident claims are risky.

**Where AI meets it.** AI generators work in a loose way like Boden's exploratory creativity: they explore a space learned from training data. Sampling more randomly, for example with a higher temperature ([[sampling]]), makes their output more varied but less reliable. Researchers have put them through the same tests:

- Koivisto and Grassini (2023) compared several chatbots with people on the Alternative Uses Task and found that, on average, the chatbots scored higher, though the best human answers were still better.
- Doshi and Hauser (2024) found that stories written with AI ideas were rated more creative by individual writers, but the stories became more alike across writers. So the group as a whole produced a narrower range.

Each idea in that kind of study comes from a [[generative]] system or a [[language-model]], and the analogy is imperfect: models recombine patterns in training data, while human creativity also draws on goals, experience and a sense of what matters.

?? Why might AI-assisted writing increase individual creativity scores but reduce variety across a group?
- Because AI refuses to write stories.
- *If many people draw on the same tool, their ideas converge even if each person's work improves.
- Because writers copy each other directly.
- Because AI cannot write more than one story.
>> A shared source nudges everyone towards similar ideas, narrowing the spread across the group.

## 5
**Open problems in the field.**

- **Measurement.** Tests such as the brick task capture part of creativity, but their scores correlate only modestly with real-world creative achievement. Judging products depends on who judges and when.
- **Where ideas come from.** Insight ("aha") experiences are real in reports, but whether they come from a special process or ordinary thinking is debated.
- **Big-C versus little-c.** It is unclear how far everyday creativity, such as a clever recipe, relates to the rare creativity of historic breakthroughs.

**Where it meets AI.**

- Si, Yang and Hashimoto (2024) ran a large study in which more than a hundred expert researchers wrote research ideas and also judged ideas from a language model and from people. The model's ideas were rated as more novel but slightly less feasible. A caveat is that the model's ideas were less varied when you asked for many of them.
- Whether novelty from a model is real, or comes from recombining what it saw, depends on what we count as creative. Boden argued that such systems may do exploratory and combinational creativity but that truly transformational change is harder to show.
- Evaluating creativity: a person can say why an idea matters; judging that for a machine's output still relies on humans.

What is still unknown: whether creativity is one ability or many, and what a system would need to change its own goals and not only to explore its learned space.

?? In Si, Yang and Hashimoto's study, how were the language model's ideas rated compared with expert researchers' ideas?
- Less novel and less feasible.
- More novel and more feasible.
- *More novel but slightly less feasible.
- Identical in both.
>> Reviewers rated model ideas as more novel, while feasibility was judged somewhat lower.

@@ critical-period-language
say: Children usually learn languages more easily than adults, but studies disagree about whether there is a sharp closing date or just a gradual decline.
mixup: A "critical period" does not mean adults cannot learn a language. It means that for some parts, especially accent and grammar, ease declines with age, and scientists argue about whether the decline is sudden or gradual and how much of it is due to age itself.
real: Johnson and Newport (1989) tested Chinese and Korean speakers who had moved to the United States at different ages. Those who arrived before about age 7 judged English grammar as well as native speakers did. Those who arrived later did progressively worse, and the group who arrived in adolescence or adulthood varied widely. Later work, such as Hartshorne, Tenenbaum and Pinker (2018), with hundreds of thousands of online participants, suggested that the decline starts later and is less sudden than earlier claims.

## 1
Think of soft clay and hard clay. A young child's mind is like fresh clay: easy to shape, so a sound pattern or a grammar can be pressed in with little effort. An adult's mind is more like clay that has dried: it can still be shaped, but it takes more work, and some details such as a perfect accent are harder to change.

Many parents notice this. A child who moves to a new country often speaks the new language with the local accent within a year or two. A parent in the same family often keeps an accent for life, even after decades.

Scientists use the term **critical period** or **sensitive period** for a stretch of life when learning of a certain kind is easiest.

?? What does the clay comparison suggest about learning a language?
- Adults cannot learn it at all.
- Children learn without any input.
- *Learning is easiest early and gets harder with age, though it never becomes impossible.
- Only accents change with age.
>> The idea is a decline in ease, not a sudden shut-off of the ability.

## 2
A **critical period** is a stretch of development during which the brain needs a certain kind of experience to build a skill, and after which the skill is hard or impossible to build. A **sensitive period** is the softer version: a time when learning is easiest, but still possible later. For language, most researchers now prefer the softer term.

The idea was advanced by Eric Lenneberg (1967), who proposed that language is learned best between early childhood and puberty. It draws on cases such as **Genie**, a girl found in 1970 at the age of 13 after being kept isolated and almost without speech. She learned many words but, despite years of help, never mastered ordinary grammar (Curtiss, 1977). Her case is tragic and hard to read, because abuse, malnutrition and other harms were also involved.

**Where it matters.** Schools decide when to begin foreign languages, and support for deaf children turns on early access to a language, spoken or signed.

**How to think about it.** There are two questions: *how much does age matter?* (a measurement question) and *why does it matter?* (an explanation question). One answer is that the brain is more changeable early in life ([[synaptic-plasticity]]). Another is that children learn differently, because they get more input and have less competing knowledge. The topic connects to [[language-acquisition]], the study of how children learn their first language.

?? What is the difference between a critical period and a sensitive period?
- None; they mean the same.
- A critical period is when learning is impossible.
- *A critical period suggests learning is hard or impossible afterwards; a sensitive period only says learning is easiest then.
- A sensitive period applies only to vision.
>> "Sensitive" is the weaker claim and fits the language evidence better.

## 3
**What should the data look like? A thought experiment.**

Imagine we test grammar skill in adults who arrived in a new country at different ages, and plot score against age of arrival. Two theories predict different shapes. The numbers below are invented to show the shapes; they are not real data.

| Age of arrival | Sharp critical period: predicted score | Gradual decline: predicted score |
|---|---|---|
| 3 | 100 | 100 |
| 7 | 100 | 96 |
| 11 | 100 | 92 |
| 15 | 80 | 88 |
| 20 | 80 | 84 |
| 30 | 80 | 76 |

A sharp theory predicts a flat line, a sudden drop, then a flat line again at a lower level. A gradual theory predicts a smooth slope all the way. Real data are noisy, so to choose between them researchers fit both shapes and ask which fits better.

**Premises and conclusion.**

1. If a critical period closes at age $a$, scores of those who started before $a$ should be equal and high.
2. Scores in the data fall steadily even among people who started before $a$.
3. So the data do not support a sharp closing at that age.

Johnson and Newport's 1989 results were read as sharp, with a drop at around age 7 and wide variation after puberty. Later large studies, such as that of Hartshorne and colleagues (2018), found that the ability to learn grammar stays high until the late teens and then declines slowly, though reaching a fully native level seemed to need an early start.

?? Why do researchers fit both shapes to real data rather than just looking at the graph?
- Because graphs cannot be drawn.
- *Real data are noisy, so a comparison of fit is needed to tell a sharp drop from a gradual slope.
- Because only one shape is possible.
- To make the results look more exact.
>> A formal comparison reduces the chance of seeing a pattern that is only noise.

## 4
**Evidence from different areas.**

- **Sound perception.** Werker and Tees (1984) found that babies of about six months can tell apart sounds from languages they never heard, but by about ten to twelve months they are tuned towards the sounds of their own language and lose some of the rest.
- **Grammar.** Johnson and Newport (1989) and Hartshorne, Tenenbaum and Pinker (2018). The 2018 study used an online grammar quiz taken by around 670,000 people and found that the ability to learn grammar stayed high until about age 17 or 18, much later than previous claims, before declining.
- **Sign language.** Deaf children who learn a sign language late, after early childhood, often reach lower levels of grammar than those who started at birth (Mayberry and colleagues). In Nicaragua, a new sign language emerged in schools for deaf children in the 1980s, and each younger cohort of children made it more regular (Senghas and colleagues).
- **Animals.** In kittens, covering one eye early in life leads to lasting poor vision in that eye (Hubel and Wiesel, 1960s), a model critical period. Songbirds also have a sensitive window to learn song.

**Confounds.** Age of arrival is tangled with other things: how much input people get, whether they go to school in the new language, how much their first language interferes, how motivated they are, and in some studies, years of residence. Hakuta, Bialystok and Wiley (2003), using census data on millions of immigrants, found a steady decline with no clear sharp point.

**Competing explanations.**

| Account | Idea |
|---|---|
| Maturation | The brain changes (pruning, myelination, lower plasticity) reduce learning |
| "Less is more" (Newport, 1990) | Limited memory in children helps them break language into parts |
| Input and use | Adults hear less, are in fewer immersive situations, and know another language already |
| Entrenchment | A well-learned first language pulls the brain towards its habits |

**Where AI meets it.** The question has drawn in language models, but the connection is looser than a model of the same thing. Researchers have asked whether a network trained on a first language and then on a second shows an age-like decline (an analogy to weights that have settled). Work on "loss of plasticity" in deep learning (Dohare and colleagues, 2024) shows that networks that train for a long time can lose the ability to learn new things, which is an echo of the idea. Efforts to train a [[language-model]] on a child-sized amount of speech, such as the BabyLM challenge (Warstadt and colleagues, 2023), ask whether children's learning needs special machinery or mainly needs the right data. In training, a falling [[learning-rate]] produces something like settling, but the likeness is loose: networks have no biology of pruning or hormones.

?? Which problem makes it hard to say that age *alone* explains differences in language learning?
- All adults have identical input.
- *Age of arrival is tied up with input, schooling, motivation and first-language effects.
- Adults refuse to take tests.
- Languages cannot be compared.
>> Many factors change together with age, so separating age itself from them is difficult.

## 5
**Open problems in the field.**

- **Sharp or gradual?** The 2018 large-sample result suggests that grammar learning stays strong into the late teens, but does not show whether the later decline is a biological end of a window or a social change, such as leaving full-time education.
- **Different parts, different timings.** Sound, vocabulary, grammar and meaning may each have their own windows. Vocabulary seems to keep growing through life, accent seems to close earlier, and grammar is in between.
- **First versus second language.** The strongest evidence for a closed window comes from first language with no input in childhood, as in rare cases of deprivation that are ethically impossible to test.
- **Brain mechanism.** Plasticity of connections ([[synaptic-plasticity]]) decreases with age in animals, but a direct link to language is unproven in humans.

**Where it meets AI.**

- Whether language models trained on human-scale data, with a childlike curriculum, learn grammar in a similar order to children. Early results suggest some match and some mismatch.
- Whether giving a model a fixed schedule of learning, such as early lessons on simple speech, produces a sensitive period, or only changes training efficiency. Results so far are mixed.
- Whether deep networks that keep learning for years can avoid losing plasticity (Dohare and colleagues, 2024), which would tell us something about what an adult learner would need.

What is still unknown: whether a closing window is built into the brain's biology or is mostly a product of experience, and how both combine.

?? What did Hartshorne, Tenenbaum and Pinker (2018) conclude about grammar learning?
- That it ends at age 3.
- *That ability stays high until about 17 or 18 before declining, later than older claims.
- That adults learn faster than children.
- That age does not matter at all.
>> Their large online sample showed a later and more gradual decline than earlier small studies had suggested.

@@ culture-psychology
say: Many famous results about how people think come from a narrow slice of humanity, so researchers now test which findings hold across cultures and which depend on where and how people grew up.
mixup: Cultural psychology does not say that people in different places are different kinds of beings, or that every cultural stereotype is true. It asks which mental habits vary, how much, and why, and treats each claim as something to measure.
real: Henrich, Heine and Norenzayan (2010) pointed out that most behavioural science studied people from Western, educated, industrialised, rich and democratic societies (WEIRD), often university students, who are a small and unusual part of humanity. They cited the Müller-Lyer illusion, in which two lines of equal length look different because of arrowheads at their ends. American undergraduates were strongly fooled, while San foragers of the Kalahari were hardly fooled at all.

## 1
Suppose you wanted to know how tall people are, and you measured only the players on a basketball team. Your answer would be accurate for the team and wildly wrong for everyone else. No one doubts this.

Now suppose most of what we know about human thinking came from first-year students at universities in a handful of rich countries. Those students are one kind of person, raised in one kind of world. Some of what they do may be true of everyone, such as how memory fades. Other parts may be true only of people who grew up like them, such as how much they think of themselves as separate individuals.

**Culture and the mind** is the study of which is which. It asks: which mental habits are shared across humanity, and which are shaped by the place and time where someone grows up?

?? Why is a sample of university students from rich countries a problem for claims about all humans?
- Because students are never honest.
- *They are an unusual slice of humanity, so results may not hold elsewhere.
- Because rich people think faster.
- Because universities do not allow experiments.
>> A narrow sample can give a result that is true for that group and false, or different in size, for others.

## 2
**Culture** is the set of shared beliefs, values, habits and tools that people pass on to one another. **Cultural psychology** studies how these shape thinking, feeling and behaviour, and how thinking in turn shapes culture.

The term **WEIRD** (Henrich, Heine and Norenzayan, 2010) describes the samples used in much of psychology: Western, Educated, Industrialised, Rich, Democratic.

Areas where differences have been reported:

- **Visual perception**: susceptibility to certain illusions.
- **Reasoning style**: some studies find more attention to context and relationships in East Asian samples, and more attention to central objects in American ones.
- **Self and others**: some cultures stress independence, others stress belonging to groups.
- **Cooperation and fairness** in games with money ([[cooperation-trust]]).
- **Colour, number and direction words**, which differ between languages.

**Where you meet it.** Researchers now repeat studies in many countries, and designers of products and exams take care not to treat one culture as the norm.

**How to think about it.** There are three possible answers for any finding: it is the same everywhere, it differs only in size, or it flips. Habits of thought are passed on through [[social-learning]], so they vary with what people learn from those around them. The warning inside this topic is [[bias-in-samples|sampling bias]]: you can only generalise as far as the people you sampled.

**What it is not.** Cultures are not boxes. People within a culture differ a lot, often more than the average difference between cultures.

?? What does the term WEIRD describe?
- A kind of unusual experiment.
- *The type of society that provided most of the participants in psychology studies.
- A mental illness.
- A fault in a scanner.
>> It stands for Western, Educated, Industrialised, Rich and Democratic samples.

## 3
**The Müller-Lyer illusion, worked step by step.** Two lines have equal length. One has arrowheads pointing outward at both ends, the other has them pointing inward. Most people see the first as longer.

**How researchers measure the effect.** Give the person a pair where the lengths can be changed. Ask them to adjust until the two look the same. The adjustment needed is the **point of subjective equality**.

Take two imaginary participants:

| Participant | Fixed line | Adjusted line when it looks equal | Difference |
|---|---|---|---|
| Student in a city | 100 mm | 80 mm | 20 mm, a 20% illusion |
| Forager in an open landscape | 100 mm | 98 mm | 2 mm, about 2% |

(Figures are round and for illustration. Henrich and colleagues' summary reported an illusion size near 20% for American undergraduates and close to zero in San foragers, with intermediate sizes in other groups.)

**Reasoning from the data.**

1. If the illusion were a fixed feature of every human eye and brain, all groups should show about the same size.
2. They do not; sizes differ a lot between groups.
3. One explanation is that people raised among right-angled buildings learn to read such lines as corners, which makes the illusion stronger; this is the "carpentered world" idea of Segall, Campbell and Herskovits (1966).
4. That explanation could be wrong: other differences, such as age, schooling or eye health, also differ. The data show a difference, not its cause.

?? What does a large difference in illusion size between groups show by itself?
- That one group has damaged eyes.
- That the illusion is a hoax.
- *That the effect is not the same for all humans, though the cause still needs separate evidence.
- That everyone is fooled equally.
>> Group differences show variation; explaining it needs further tests.

## 4
**Methods.**

- **Cross-cultural comparison**: the same task in several societies. Needs care that the task means the same thing (translation, familiar materials, same instructions).
- **Priming and sampling within a culture**: showing how bicultural people shift their answers depending on which culture is made salient.
- **Large replications**: Klein and colleagues (2018, the Many Labs 2 project) ran 28 findings across 125 samples in 36 countries and territories. Many findings replicated, and the variation across sites was usually smaller than one might expect, with little sign that effects differed much between more and less WEIRD samples. But most samples were still students and urban, so the project is not a full test.
- **Survey scales**: for example Hofstede's dimensions (from the 1970s, such as individualism versus collectivism). These are widely used but also criticised, since country averages hide variation and the categories are broad. A meta-analysis by Oyserman, Coon and Kemmelmeier (2002) found that differences between US and East Asian samples on individualism were smaller and less consistent than the stereotype.

**Measurement problems.**

- **Equivalence**: does a rating scale such as "agree strongly" mean the same in every culture?
- **Response style**: some groups prefer extreme answers, others middle ones.
- **Replication**: some famous cultural contrasts, such as Masuda and Nisbett's 2001 studies of how Japanese and American participants describe pictures of fish scenes, have had mixed success in repeating, with some effects smaller than first reported.

**Explaining differences.** Possible sources include farming and trade history, religion, language, institutions, and how children are raised. These are tangled, so causal claims are hard.

**Where AI meets it.** A [[language-model]] learns from text, and online text is dominated by a few languages and by people from particular countries. Atari and colleagues (2023) compared a chatbot's answers on a large world survey of values with data from many countries and found they matched WEIRD populations best: the further a country was from the United States, the less the model resembled its people. So the question "whose view is it?" applies to models just as to psychology samples. It matters for [[fairness]]: a model tested on one group may be less reliable for another. The analogy is partial: a model is not a person from a culture, but a mixture of the text it saw.

?? Why can one not treat a country's average score as describing every person in that country?
- Averages are never useful.
- *Differences between people inside a country are often larger than the difference between countries.
- Countries have no real culture.
- Surveys cannot be translated.
>> A mean hides the large spread within each group.

## 5
**Open problems in the field.**

- **How much is culture?** It is still debated how far differences in thinking come from culture itself and how far from schooling, income or environment, which come bundled with it.
- **Replication.** Some well-known contrasts shrink under larger tests, and others hold. Researchers need broad, pre-planned studies, not one-off comparisons.
- **Sampling the world.** Even recent work has mostly drawn on online and student samples. Reaching remote, non-literate or non-online populations is costly.
- **Cultural change.** Cultures move quickly; a result from one decade may not describe the next. Measures of individualism have shifted in many countries over recent generations.
- **Whether to think in categories at all.** Some scholars say "East" and "West" are crude, and that variation is better described along many continuous dimensions.

**Where it meets AI.**

- Atari and colleagues (2023) suggest language models reflect WEIRD psychology, which affects how they would advise, write or judge across the world. Whether this can be fixed by better data, by asking the model to adopt a perspective, or only by building on local data is still open.
- AI tools used for exams or hiring may bake in one culture's norms about what a "good" answer looks like.
- Models could be used to simulate survey respondents. Early studies show reasonable averages but poor spread and failure on minority views, so this is no substitute for asking people.

What is still unknown: which parts of human psychology are truly universal, which are learned, and how fast cultural habits of thought shift.

?? What is a main concern about using language models to stand in for survey respondents?
- They respond too slowly.
- *They tend to reflect some populations more than others and may miss the real spread of views.
- They always disagree with people.
- They cannot read questions.
>> Models are shaped by the text they saw, which over-represents some groups.

@@ depth-motion
say: The brain works out distance and movement from clues in the flat images on the two eyes, such as which object overlaps another, how big things look, and how the two eyes' views differ.
mixup: Depth is not seen directly. The image on the back of each eye is flat, and a person with one eye can still judge distance, because most depth cues work with a single eye. Two eyes add one strong cue, called disparity, at short range.
real: In 1960 the psychologist Bela Julesz made pairs of images that were made of random dots, with no objects, edges or shapes visible in either. When the two images were viewed one to each eye, a square appeared to float in front of the background. It proved that the brain finds depth by comparing the two eyes' views point by point, and does not need to recognise shapes first.

## 1
Close one eye and hold out a finger. Now try to touch the tip of a pencil held by a friend. At first it is surprisingly hard. Open both eyes and it becomes easy.

Yet with one eye closed you can still tell that a tree is behind a fence, and that a car getting smaller is moving away. Your brain uses many clues: if one thing covers part of another, the covered one is farther away. Faraway things look smaller and hazier. Lines such as railway tracks seem to meet in the distance.

With two eyes, there is an extra clue. Each eye sees the world from a slightly different place, so close objects shift more between the two views than far ones. The brain measures that shift and turns it into distance. The picture on each eye is flat, but your brain reconstructs a three-dimensional world.

?? Why is it harder to touch a pencil tip with one eye closed?
- Because the eye cannot focus.
- *You lose the extra distance clue from the difference between the two eyes' views, which is strongest at short range.
- Because one eye cannot see shapes.
- Because the pencil changes colour.
>> Disparity between the eyes is a precise cue at arm's length, so removing one eye makes close judgements less exact.

## 2
**Depth perception** is the ability to judge how far away things are and how they are arranged in space. **Motion perception** is the ability to see how things move.

**Cues for depth.**

| Type | Cue | What it tells you |
|---|---|---|
| One eye (pictorial) | **Overlap** (occlusion) | The covering object is nearer |
| | **Relative size** | A smaller copy of a familiar thing is farther |
| | **Linear perspective** | Parallel lines converge in the distance |
| | **Texture gradient** | Texture gets finer with distance |
| | **Shading and shadow** | Shapes look rounded or raised |
| | **Haze** | Distant things look paler and bluer |
| One eye (movement) | **Motion parallax** | When you move, near things sweep past faster than far ones |
| Two eyes | **Binocular disparity** | Near things differ more between the two views |
| | **Convergence** | The eyes turn inward more for near objects |

**Where you meet it.** 3D films, virtual reality headsets and painters all use these cues, and drivers rely on them to judge speed and distance.

**How to think about it.** The brain solves an "inverse problem": from a flat image, many 3D scenes are possible, so it combines the cues and uses what it expects of the world. This starts in [[vision-basics]], and it supports [[perceptual-constancy]], because a person at distance looks smaller on the retina but we see them as the same size.

?? Which depth cue works even with one eye closed?
- Binocular disparity.
- Convergence of the eyes.
- *Overlap, where one object covers part of another.
- None of them.
>> Overlap and the other pictorial cues are present in a single flat image.

## 3
**How much shift is there? A worked calculation.**

For an object at distance $D$ and a second one a bit farther at $D + \Delta$, the difference in the angle between the two eyes' views (the **disparity**) is, for small $\Delta$, approximately

$$\eta \approx \frac{I\,\Delta}{D^{2}}$$

where $I$ is the distance between the eyes, about 6.3 cm (0.063 m). The result is in radians; one radian is about 206,000 arcseconds.

**At arm's length.** $D = 1$ m and $\Delta = 0.1$ m:

$$\eta \approx \frac{0.063 \times 0.1}{1^2} = 0.0063 \text{ rad} \approx 1300 \text{ arcseconds}$$

**At 10 metres,** same 10 cm gap:

$$\eta \approx \frac{0.063 \times 0.1}{10^2} = 0.000063 \text{ rad} \approx 13 \text{ arcseconds}$$

Disparity falls with the *square* of distance. A person with good stereo vision can detect about 20 arcseconds of disparity, so the smallest step in depth they can notice is

$$\Delta = \frac{\eta D^2}{I} = \frac{9.7\times10^{-5} \times D^2}{0.063}$$

| Distance $D$ | Smallest noticeable depth step |
|---|---|
| 1 m | about 1.5 mm |
| 10 m | about 15 cm |
| 100 m | about 15 m |

Disparity is excellent for threading a needle and almost useless for judging a distant mountain. At long range the brain relies on other cues.

**Motion parallax by the same logic.** Walk sideways at 1.5 m/s. A tree 10 m away sweeps across your view at about $1.5/10 = 0.15$ rad per second (roughly 8.6 degrees a second). A mountain 1000 m away sweeps at $0.0015$ rad per second, about a hundred times slower. The difference tells you which is near.

?? Using the table, why does a person judge the depth of a faraway mountain mostly from other cues?
- Because mountains do not have shadows.
- *Binocular disparity shrinks with the square of distance, so at long range it is too small to detect.
- Because the eyes cannot focus on mountains.
- Because depth cues stop working outdoors.
>> The smallest detectable depth step grows with $D^2$, so a 100 m object needs about a 15 m gap to be noticed.

## 4
**How it is studied.**

- **Stereograms.** Wheatstone (1838) invented the stereoscope to show that two flat drawings, one for each eye, create depth. Julesz (1960) used random-dot stereograms, with no objects visible in either picture, to show that matching dots between eyes can be done without shape recognition. This defines the **correspondence problem**: out of many dots in one eye, which dot in the other eye belongs with it?
- **Neurons.** Barlow, Blakemore and Pettigrew (1967) found cells in a cat's visual cortex that responded to specific disparities. Later work found "disparity-tuned" cells in monkeys and humans, in several visual areas.
- **Cue combination.** When two cues disagree, the brain weights each by its reliability. Landy and colleagues (1995) described the idea of weighted cue combination, and Ernst and Banks (2002) showed that people combined sight and touch roughly as a statistically optimal weighted average: the more reliable cue counted for more. For two cues with variances $\sigma_1^2$ and $\sigma_2^2$, the best combined estimate weights each by $1/\sigma^2$ ([[bayes]]).
- **Motion.** The brain detects movement with neurons tuned to direction in a visual area called V1 and then in an area called MT (also known as V5), where cell responses track the motion of whole objects. Damage to this area can cause **akinetopsia**, where a patient sees the world as a series of still frames (a rare case, described by Zihl and colleagues in the 1980s).

**Typical failure cases.** Illusions such as the Ames room, where a distorted room makes people seem to change size, show the brain assuming a normal room. Stereo-blindness occurs in a few percent of people. Children with a lazy eye need early treatment: if the two eyes are not used together early, stereo vision may not develop fully.

**Where AI meets it.** Computer vision uses the same geometry. With two cameras a distance $B$ apart (the baseline) and focal length $f$ in pixels, a point that shifts $d$ pixels between the images lies at

$$Z = \frac{f\,B}{d}$$

For example $f = 800$ pixels, $B = 0.12$ m, $d = 16$ pixels gives $Z = 800 \times 0.12 / 16 = 6$ m. Self-driving systems and robots use stereo cameras and the same correspondence problem; Marr and Poggio (1976) proposed an early computational model of it. Modern [[network|neural networks]] go further and estimate depth from a single image, learning the pictorial cues (size, overlap, perspective) from data (for example Eigen and colleagues, 2014). Networks that recover 3D scenes from many photos, such as NeRF (Mildenhall and colleagues, 2020), build on the same geometry. The comparison is loose in one respect: networks learn statistics of images, whereas the brain also uses movement of the body and the feel of touch to calibrate its sense of depth.

?? How does the brain decide between two depth cues that disagree?
- It always trusts the cue that arrives first.
- It always trusts disparity.
- *It tends to weight each cue by how reliable it is.
- It ignores both cues.
>> Experiments support a weighted average in which more reliable cues count for more.

## 5
**Open problems in the field.**

- **The correspondence problem in the brain.** How cells with simple disparity tuning solve the matching of dots in real scenes with occlusion and repeating textures is not completely resolved.
- **Cue integration.** Weighted combination fits many experiments, but how the brain learns the reliabilities, and when it fails (for instance with conflicting cues), is still studied.
- **Development.** How babies' stereo vision develops, and how far early experience shapes it, links to critical periods ([[critical-period-language]] shows the same logic for language).
- **Motion and prediction.** The brain predicts where moving things will be. How it does so in busy scenes, with eye movement, is open.

**Where it meets AI.**

- Vision networks are good at depth in familiar scenes but can fail with odd lighting or objects. Whether they learn real 3D structure or shortcuts is debated.
- In VR, the cues for depth can disagree. The screen is a fixed distance from the eye, but disparity says the object is nearer or farther. This **vergence-accommodation conflict** causes eye strain, and fixing it needs new displays rather than better software.
- Comparing brains and networks: some networks trained on images show internal responses that resemble visual cortex, but depth and motion in natural movement are harder to test.

What is still unknown: exactly how brains build a stable 3D scene from changing, noisy signals, and how best to give machines the same skill.

?? What problem does the "correspondence problem" refer to?
- Deciding which eye is dominant.
- *Working out which point in one eye's image matches which point in the other's.
- Matching colours to words.
- Judging time between frames.
>> Disparity can be measured only after the brain pairs each feature in one image with its partner in the other.

@@ descriptive-stats-psych
say: Averages, spreads and graphs squeeze a group's scores into a few numbers and a picture, and a good summary shows both the middle and how much people differ.
mixup: An average is not what a typical person scores, and it says nothing about how much people differed. Two groups can share the same average and look completely different.
real: In 1973 the statistician Francis Anscombe published four small sets of paired numbers that have exactly the same average, the same spread, the same correlation and the same best-fit line. Yet when plotted, one is a neat cloud, one is a curve, one is a perfect line spoiled by a single point, and one is a column with a single outlier. He used them to argue that you should always graph your data, not rely on summary numbers alone.

## 1
Suppose a class of five students take a test, and their scores are 12, 13, 14, 15 and 60 out of 100. Add them and divide by five, and you get 22.8. Yet no student scored near 22.8. Four did much worse and one did far better. The number is true, but it hides the story.

A summary is like a map. A map shows the shape of a country with no trees or houses, and that is both its value and its limit. You get a quick overview, but you lose the detail.

**Descriptive statistics** are the summaries we use to describe a group of scores: the middle, how spread out the scores are, and a picture. A careful reader always asks: what has this summary left out?

?? In the class of five scores, why is 22.8 a poor description of a typical student?
- Because it is wrong arithmetic.
- *One very high score pulls the average up, so the number is far from most students.
- Because averages cannot include 60.
- Because the sum is too large.
>> An extreme score can drag the mean away from where most people are.

## 2
**Descriptive statistics** summarise what was found in a group, without going beyond that group. (Statistics that try to say something about a wider population are **inferential**; see [[inference-significance]].)

Three families:

- **Centre**: the [[average|mean]] (add and divide), the **median** (the middle score when sorted), and the **mode** (the most common).
- **Spread**: the **range** (largest minus smallest) and the **standard deviation**, the typical distance of scores from the mean.
- **Shape and pictures**: a **histogram** (bars counting how many scores fall in each interval), a **box plot** and a **scatter plot** (one dot per person for two measures).

**Why it matters.** Every study report opens with averages and graphs, and good ones show the spread so that you can see how much people differed. A difference of five points between two groups means little if people within each group differ by thirty.

**What it is not.** It is not proof that a result is real or caused by anything; that is the job of inference and good design. It is not a summary that is automatically fair: the same data can be described in a way that misleads.

**How to think about it.** Always ask for two numbers, a centre and a spread, and look at a graph. The picture comes first, because the numbers cannot tell you whether the data are lumpy, skewed or contain odd cases. The standard shape many measures follow is described in [[normal-distribution-psych]].

?? Which statistic tells you how much people differed from one another?
- The mean.
- The mode.
- *The standard deviation.
- The median.
>> The standard deviation is the typical distance of scores from the mean, so it measures spread.

## 3
**A full calculation by hand.** Scores: 12, 13, 14, 15, 60.

**Mean.** $(12 + 13 + 14 + 15 + 60) / 5 = 114 / 5 = 22.8$.

**Median.** Sorted already; the middle (third) score is **14**. It is much nearer the typical student.

**Standard deviation.**

| Score | Score minus mean | Squared |
|---|---|---|
| 12 | −10.8 | 116.64 |
| 13 | −9.8 | 96.04 |
| 14 | −8.8 | 77.44 |
| 15 | −7.8 | 60.84 |
| 60 | 37.2 | 1383.84 |
| Sum | 0 | 1734.80 |

For a *sample* (the usual case), divide by $n - 1 = 4$: variance $= 433.7$, and the standard deviation is $\sqrt{433.7} \approx 20.8$. (If the five were the whole population, divide by 5, giving variance 347.0 and standard deviation about 18.6.)

**Same mean, different story.** Group A scores 50, 50, 50, 50. Group B scores 0, 0, 100, 100. Both have mean 50. Group A has standard deviation 0. Group B has standard deviation about 57.7 (sample). Reporting only "mean 50" would hide the difference entirely.

**Comparing groups by size of effect.** If group 1 has mean 70 and group 2 mean 65, with a typical spread of 10 in both, the difference is $(70-65)/10 = 0.5$ standard deviations. This ratio (Cohen's $d$) expresses a gap relative to how much people differ.

?? In the five-score example, which is the better description of the "typical" score and why?
- The mean of 22.8, because it uses all the scores.
- *The median of 14, because it is not pulled up by the one extreme score.
- The range of 48.
- The standard deviation of 20.8.
>> The median ignores how far the extreme score is, so it stays near most of the group.

## 4
**Choosing summaries.**

| Data | Better centre | Better spread | Why |
|---|---|---|---|
| Roughly symmetric, no outliers | Mean | Standard deviation | Uses all information |
| Skewed (income, reaction times) | Median | Interquartile range (middle half of scores) | Resistant to extremes |
| Categories (yes/no) | Percentage or mode | n/a | No order or distance |
| Heavy outliers | Median, or a trimmed mean | Median absolute deviation | Extremes do not dominate |

**Practical tools.**

```python
import numpy as np
x = np.array([12, 13, 14, 15, 60])
print(x.mean(), np.median(x), x.std(ddof=1))   # 22.8  14.0  20.82
```

`ddof=1` gives the sample standard deviation. Plot with a histogram or, for small groups, show every point (a dot plot or a violin or "raincloud" plot) so no one can hide behind a bar.

**Pitfalls.**

- **Bars with error bars hide shape.** Two very different distributions can give the same bar.
- **Truncated axes** exaggerate small differences.
- **Averaging across subgroups.** A pattern in the whole group can reverse in each subgroup (Simpson's paradox).
- **Anscombe's quartet** (1973) and the **Datasaurus Dozen** (Matejka and Fitzmaurice, 2017) show how identical summaries can come from very different data.
- **The average person.** Individuals rarely match the average on many traits at once: Gilbert Daniels measured 4,063 US Air Force pilots in 1952 on ten body dimensions and found that none was close to average on all ten, which is why cockpits were redesigned to be adjustable.

**Where AI meets it.** The same trap appears in machine learning, where one overall accuracy number can hide big differences between groups. Buolamwini and Gebru (2018), in the "Gender Shades" study, tested commercial systems that guess gender from faces. Overall accuracy looked high, but the error rate was around 35% for darker-skinned women in the worst case, compared with under 1% for lighter-skinned men. The lesson is the same as in psychology: report the spread and break results down by group ([[fairness]]). The averaging of a [[loss]] over a dataset is the same operation as taking a mean, and carries the same blind spots. The analogy is close here because it is the same arithmetic.

?? Why can a model with 95% overall accuracy still be unfair to a group?
- Because 95% is too low.
- *The overall average can hide much worse performance in a smaller subgroup.
- Because accuracy cannot be measured.
- Because unfairness only affects training.
>> A mean combines all cases, so a small group's poor results barely change it.

## 5
**Open problems in the field.**

- **Honest reporting.** Researchers still often show only means and error bars. Journals increasingly ask for raw data plots, effect sizes with their uncertainty, and sharing of data.
- **Effect sizes and meaning.** A small average difference can be large for some people, and a large one can come from a few. Whether an effect "matters" depends on practical context, not on a statistic.
- **Averages of people versus individuals.** Group averages need not describe any one person. Fisher and colleagues (2018) argued that many psychological processes in individuals differ from patterns found across groups, which suggests studying individuals over time. This is debated, and requires many measurements per person.
- **Unusual distributions.** Many real traits are skewed, or have two peaks, and the "bell curve" assumption can be wrong.

**Where it meets AI.**

- Evaluating models on a single benchmark average hides differences between types of question, languages or groups. Better practice is to report results per slice, with uncertainty.
- Summarising an AI system's behaviour: a model may do well on average and fail sharply in rare, important cases, so tail behaviour matters.
- Using models to analyse data raises the risk of confident, polished summaries that skip checks such as plotting the data.

What is still unknown: how best to teach people to read summaries critically, and what a standard of honest description should be for complex, high-dimensional data.

?? What did Anscombe's quartet demonstrate?
- That graphs are less accurate than numbers.
- *That very different datasets can share the same summary numbers, so you should always plot data.
- That correlation proves causation.
- That averages are always wrong.
>> The four sets have the same means, spreads, correlation and fitted line, but look nothing alike.

@@ divided-attention
say: Two demanding tasks done at the same moment usually both get worse, because some stage of thinking can handle only one job at a time, and what feels like multitasking is mostly quick switching.
mixup: Being able to walk and talk is not multitasking in this sense, because walking is automatic. Doing two tasks that both need conscious thought, such as holding a phone call and judging traffic, is where costs appear, and hands-free phones do not remove them.
real: Strayer and Johnston (2001) had people use a driving simulator while chatting on a phone. Drivers who were talking missed more simulated red lights and were slower to react to them than when they were not talking. It made no difference whether the phone was held or hands-free, which pointed to the mental load of the conversation and not the use of a hand. Strayer, Drews and Crouch (2006) later found that drivers on a phone were as impaired in the simulator as drivers at the US legal alcohol limit (0.08 per cent), though in different ways.

## 1
Try this. Pat your head with one hand and rub your stomach with the other. Hard at first, then manageable. Now try to count backwards from 100 in sevens while also telling a friend about your last holiday. You will slow down, stop one thing, or make mistakes.

The brain is not like a computer with many processors working together at full speed. Some parts of thinking, mainly deciding what to do next, seem able to deal with only one demanding task at a time. When two tasks both need it, one waits. The waiting is brief, but it adds up, and it happens without our noticing.

We often feel that we are doing two things at once. Usually we are flicking quickly between them and losing a little each time. The study of this is called **divided attention**.

?? Why is it hard to count backwards in sevens while telling a story?
- Because stories use numbers.
- *Both tasks need the same limited mental resource for deciding, so they interfere.
- Because counting is physically tiring.
- Because telling a story is automatic.
>> Two tasks that both demand careful thought compete for the same limited capacity.

## 2
**Divided attention** is the ability, and the limit, of handling more than one task or stream of information at once. It is closely related to **selective attention**, which is about choosing what to focus on ([[attention-mind]]).

Main ideas:

- **Limited capacity.** Kahneman (1973) described attention as a limited pool of effort. The more a task needs, the less is left for another.
- **Central bottleneck.** Pashler (1994) and others argued that some stage, the choice of a response, can process only one task at a time. Other stages, such as seeing and moving, can overlap.
- **Practice and automatic tasks.** Well-practised tasks need little attention. An experienced driver can steer while talking about easy things, but not when something unexpected happens.
- **Switching costs.** Changing from one task to another takes extra time and causes more errors, because the mind must reload the rules for the new task (Rogers and Monsell, 1995).
- **Similar tasks clash more.** Two tasks that use the same kind of thinking, such as two speech tasks, interfere more than a speech and a hand task (Wickens, 1984).

**Where you meet it.** Studies of phone use while driving show slower reactions and more missed hazards, and the same costs show up when people switch between messages and work.

**How to think about it.** Think of a single narrow doorway for decisions, with many wide corridors leading to it. Two tasks can see and move at once, but their decisions queue. This is closely tied to [[working-memory]], the small workspace that holds the details of each task, which also has a size limit.

?? Why does a hands-free phone not remove the danger of talking while driving?
- Because hands-free phones are faulty.
- *The main cost comes from the conversation's mental load, not from holding the phone.
- Because drivers cannot hear well.
- Because driving needs both hands.
>> Simulator studies found similar impairment with held and hands-free phones.

## 3
**A bottleneck, worked by hand.** Model each task as three stages: see (100 ms), decide (150 ms), act (100 ms). The decide stage can serve only one task at a time. Task 1 starts at time 0. Task 2 begins after a gap called the **stimulus onset asynchrony (SOA)**.

Task 1 occupies see 0 to 100, decide 100 to 250, act 250 to 350. Task 2 must wait for the decide stage to be free at 250.

| SOA (ms) | Task 2 sees until | Task 2 decides | Task 2 acts until | Task 2 reaction time | Slowing vs 350 alone |
|---|---|---|---|---|---|
| 0 | 100 | 250 to 400 | 500 | 500 | 150 |
| 50 | 150 | 250 to 400 | 500 | 450 | 100 |
| 100 | 200 | 250 to 400 | 500 | 400 | 50 |
| 150 | 250 | 250 to 400 | 500 | 350 | 0 |
| 300 | 400 | 400 to 550 | 650 | 350 | 0 |

(Reaction time = finish time minus the time Task 2 appeared.)

**What the pattern shows.** Task 2 slows most when it begins close to Task 1, and the delay shrinks by one millisecond for each millisecond of SOA, until the two no longer overlap at the decide stage. In real experiments this is called the **psychological refractory period effect**, and the downward slope close to $-1$ is its signature.

**Switching cost by hand.** Suppose you answer 10 messages while working. Each switch costs 20 seconds of refocus. That is $10 \times 20 = 200$ seconds, over three minutes, lost before counting the messages themselves.

?? In the table, why does Task 2 not slow down when the SOA is 150 ms?
- Because Task 2 is easier.
- *Task 1 has released the decide stage by the time Task 2 is ready for it.
- Because the reaction times are measured wrongly.
- Because people ignore Task 2.
>> Task 2 is ready at 250 ms, exactly when Task 1 finishes deciding, so there is no wait.

## 4
**Methods.** Dual-task experiments compare each task alone with both together and measure the **dual-task cost**. Researchers record reaction time, accuracy, and in driving simulators, braking time and lane drift. Brain imaging shows that regions in the frontal and parietal lobes are active in both tasks and work harder under dual-task load.

**Competing views.**

| View | Claim | Problem |
|---|---|---|
| Single bottleneck (Pashler) | One central stage serves one task at a time | Some people, after training, show little interference |
| Capacity sharing (Kahneman; Tombu and Jolicoeur) | Resources are divided between tasks | Hard to tell from a bottleneck with queueing |
| Multiple resources (Wickens) | Different modalities use separate pools | Many exceptions; hard to test |
| Strategic control (Meyer and Kieras) | Costs are partly a choice of how to schedule tasks | Needs a model for each task |

**Individual differences.** Watson and Strayer (2010) reported a small group, about 2.5% of their sample, whom they called "supertaskers", who showed almost no decline when driving and doing a memory task together. This is a striking result but was a small sample and needs more replication. Another claim, by Ophir, Nass and Wagner (2009), was that heavy media multitaskers do worse at filtering out distractions, but later studies gave mixed results, so the finding is contested.

**Practical points.**

- Interruptions are costly even when brief, because resuming means rebuilding what you were thinking.
- Automatic skills free capacity: a well-practised task needs little.
- Sound and sight tasks can overlap better than two speech tasks.

**Where AI meets it.** There is a *false friend*. The word **attention** in a [[transformer]] means a way to weight and combine information ([[attention]]), and it has no bottleneck: it can compare all tokens at once. The human limit is a property of a brain with few resources for control. A loose analogy does hold in one place: a model's [[context]] is finite, and Liu and colleagues (2023) found that models use information in the middle of a long input less well than information at the start or end, a pattern called "lost in the middle". That is a limit of training and design, not of a decision queue. AI also matters on the other side: driver-monitoring and in-car assistants are designed with these human limits in mind, because voice interaction while driving still carries a cost.

?? What is the main difference between human divided attention and attention in a transformer?
- Human attention is faster.
- *Human attention has a central limit that makes decisions queue; transformer attention is a weighting calculation with no such queue.
- Transformers cannot attend to words.
- There is no difference.
>> Same word, different idea: one is a limited mental resource, the other a weighted average.

## 5
**Open problems in the field.**

- **Is there really a bottleneck?** With much practice, some people almost eliminate the delay (Schumacher and colleagues, 2001, reported near-perfect time-sharing after training), which suggests that the bottleneck is flexible or partly a matter of strategy.
- **Why some people multitask better.** Whether "supertaskers" are real and stable is unresolved.
- **Media multitasking and habit.** Whether heavy use of devices changes attention, or whether people with weaker attention choose to multitask more, is not settled.
- **Real-world costs.** Lab tasks are short and simple. Costs in work, driving and study depend on stakes, skill and setting.

**Where it meets AI.**

- Designing interfaces for AI assistants that do not add to mental load, and deciding when an assistant should interrupt. Early evidence from studies of notifications suggests interruption timing matters more than the amount.
- Whether human limits are a drawback or an advantage. The queue in human decision-making may help keep one coherent line of action, which AI systems running many tasks at once must handle in another way.
- Agents that run many tasks at once change what people must supervise. Humans overseeing several automated processes meet the same limit, which research on vigilance and automation (Parasuraman and Riley, 1997, on use and misuse of automation) has long highlighted.

What is still unknown: what exactly the limit is made of in the brain, how much it can be trained, and how best to design work and technology that respect it.

?? What did Strayer and Johnston (2001) find about hands-free and handheld phones?
- Hands-free was far safer.
- *They gave similar impairment, pointing to the mental load of talking rather than the hand.
- Only handheld phones caused errors.
- Neither affected driving.
>> The conversation, not the grip, was the main source of the cost.

@@ drives-needs
say: Hunger, thirst and other needs push us to act until they are met, and psychologists ask how these body-driven pushes combine with learned goals and with wants that go beyond survival.
mixup: Maslow's famous pyramid, in which each level of need must be met before the next appears, is popular but has little firm support as a strict order. People pursue several needs at once, and the evidence does not show a fixed ladder.
real: In 1944 and 1945, Ancel Keys and colleagues at the University of Minnesota studied 36 volunteer men, mostly conscientious objectors to war service, who ate roughly half their normal food for about six months. The men became absorbed in food, talked and dreamed about it, collected recipes, and lost interest in other things, such as sex and socialising. The study, planned to help starving people after the war, showed how a strong bodily need can take over a person's thoughts and drives.

## 1
Think about the last time you were really thirsty. Chances are you thought of little else. Every shop window was a drink. Nothing else seemed worth doing until you had water. Once you drank, the pull disappeared as if a switch had turned off.

That pull is a **drive**: a push from inside that makes you act until a need is met. Hunger, thirst, tiredness and the wish to keep warm are drives that come from the body. They work like a thermostat. When your body strays from the right level of water, energy or temperature, a feeling grows until you do something about it.

People also want things the body does not need: friends, respect, mastery, fun. Psychologists ask how these fit in. Are they just disguised bodily needs, or a separate kind of drive?

?? What does a drive do?
- It tells you what is true.
- *It pushes you to act until a need is met, then fades.
- It makes you tired.
- It is a rule from your school.
>> A drive is a push from a need, and it eases once the need is satisfied.

## 2
A **drive** is an internal state that energises behaviour until a need is met. A **need** is something an organism requires for health or survival, such as water, or, in some theories, something that supports well-being, such as belonging.

Key theories:

- **Homeostasis** (Walter Cannon, 1932): the body keeps conditions such as temperature and blood sugar near set points, and drives are signals that something has strayed ([[homeostasis]]).
- **Drive reduction** (Clark Hull, 1943): behaviour is driven by needs and is reinforced when the need is reduced.
- **Incentives and wanting**: things in the world pull us too, such as the smell of food. Berridge and Robinson distinguished *wanting* (a pull, linked to dopamine) from *liking* (the pleasure), which can come apart ([[dopamine-reward]]).
- **Intrinsic motivation**: people and animals do things for their own sake, such as exploring or solving puzzles. Harlow, Harlow and Meyer (1950) showed that monkeys worked at mechanical puzzles with no food reward.
- **Maslow's hierarchy** (1943): a ladder from physical needs up through safety, belonging and esteem to self-fulfilment.
- **Self-determination theory** (Deci and Ryan): a need for autonomy, competence and relatedness.

**Why it matters.** Advertising, workplace design and game design try to engage needs. Maslow's ladder is popular, but the order has little firm support.

**How to think about it.** Drives exist because bodily needs mattered for survival ([[natural-selection]]): creatures that sought food, water and safety left more offspring. The more flexible human wants sit on top, using learning and culture.

?? Which theory says drives are signals that the body has strayed from a set point?
- Maslow's hierarchy.
- *Homeostasis, as described by Cannon.
- Self-determination theory.
- Incentive theory.
>> Cannon described the body as keeping conditions steady, with drives signalling departures.

## 3
**A drive as a thermostat, worked by hand.** Imagine your body energy store has a set point of 100 units. It drops by 10 each hour. The drive equals the shortfall, $D = 100 - \text{level}$. Suppose you eat when $D$ reaches 30, and eating adds 30 units.

| Hour | Level | Drive $D$ | Action |
|---|---|---|---|
| 0 | 100 | 0 | nothing |
| 1 | 90 | 10 | nothing |
| 2 | 80 | 20 | nothing |
| 3 | 70 | 30 | eat (+30) |
| 3 (after) | 100 | 0 | drive off |
| 4 | 90 | 10 | nothing |

The drive is a signal proportional to the error, and the action cancels the error. This is a **negative feedback loop**.

**Hull's idea in numbers.** Hull proposed that the tendency to act (excitatory potential, $E$) equals habit strength ($H$) times drive ($D$):

$$E = H \times D$$

If a rat has learned the way to a food box well ($H = 0.8$) and is hungry ($D = 30$), then $E = 24$. If it has just eaten ($D = 0$), then $E = 0$, and it is predicted not to run at all.

**Where this prediction fails.** Fed monkeys and rats still explore and solve puzzles. A theory with only bodily drives cannot say why, so psychologists added curiosity and competence as separate motives.

?? In the table, why does the drive go back to 0 after eating?
- Because the clock restarts.
- *Eating returns the level to the set point, so the shortfall is zero.
- Because the body forgets hunger.
- Because drives only work in the morning.
>> The drive equals the gap from the set point, and eating closes the gap.

## 4
**How drives are studied.**

- **Deprivation experiments** in animals: vary hours without food and measure how hard an animal works for it.
- **Brain mechanisms**: the hypothalamus plays a central part in hunger, thirst and temperature. Hormones such as leptin and ghrelin signal long-term energy stores and short-term hunger.
- **Human studies**: the Minnesota starvation experiment (1944 to 1945) is a rare controlled study of long semi-starvation. It cannot be repeated for ethical reasons.
- **Large surveys**: Tay and Diener (2011), using Gallup data from 123 countries, found that people everywhere reported better well-being when basic, safety, social and other needs were met, but the needs were not met in a strict order, and one could feel social support while still short of money.

**Testing Maslow.** Wahba and Bridwell (1976) reviewed studies and found little support for a strict five-level order or for the idea that satisfying one level makes the next more important. The ladder is a useful reminder that needs differ in kind, not an established order.

**Wanting versus liking.** In rats, dopamine-blocking drugs reduce effort to get food but not the facial signs of enjoyment, which suggests that wanting and liking are different systems in the brain (Berridge and Robinson, discussed in many reviews). Interpretations are debated.

**Where AI meets it.** The ideas of drive and reward are central to [[reinforcement|reinforcement learning]], where an agent acts to get reward ([[reward-circuit]]). Some researchers explicitly build in a bodily need. Keramati and Gutkin (2014) proposed "homeostatic reinforcement learning", in which an agent's reward is the reduction of the gap between its internal state and a set point, which reproduces the thermostat above and explains why an agent should stop seeking food when full. Others build in curiosity as a separate drive: Oudeyer and Kaplan (2007) described agents rewarded for learning progress, and Pathak and colleagues (2017) rewarded agents for being surprised by what happens next, which helps in games with few external rewards ([[deep-rl]]). The comparison is loose: a program's "drive" is a number in its reward function, not a feeling.

?? What does the wanting versus liking distinction suggest?
- That people only want what they like.
- *The pull towards something and the pleasure from it can depend on different brain systems.
- That pleasure is a myth.
- That hunger has no brain basis.
>> Experiments in which wanting is reduced while enjoyment stays show the two can be separated.

## 5
**Open problems in the field.**

- **A good map of human motives.** There is no agreed list of basic needs. Lists by Maslow, Deci and Ryan, and others differ, and the line between a need and a strong want is unclear.
- **How drives combine.** When hunger, tiredness and a social goal compete, how the brain chooses is still being worked out.
- **Culture.** Whether needs for belonging or autonomy are universal or shaped by culture is debated ([[culture-psychology]]).
- **Intrinsic motivation.** Whether rewards can undermine interest in a task, as some studies reported, depends on the setting, and results have varied.

**Where it meets AI.**

- Choosing reward functions for AI systems that capture what people actually need, rather than a simple score. A badly chosen reward can lead an agent to pursue the score in unintended ways, which resembles an addictive pull ([[reward-models]]).
- Whether agents need something like drives, such as energy or safety, to act sensibly in the real world. Homeostatic agents are one proposal, but they have mostly been tested in simple simulations.
- Systems built to capture attention, such as feeds and games, tap into drives for novelty and social reward. Whether and how to design them to serve long-term well-being is both a research and an ethical question.

What is still unknown: how many distinct drives there are, how they are weighed against each other, and whether goals in machines could ever work like needs in a living body.

?? What did Tay and Diener (2011) report about needs across countries?
- Needs follow Maslow's order in every country.
- *Needs mattered everywhere for well-being, but they were not met in a strict order.
- Only wealthy countries have needs.
- Needs are unrelated to well-being.
>> Their global data supported universal needs but not the rigid ladder.

@@ education-learning
say: Research shows that spaced practice, testing yourself, clear feedback and building on what you already know help learning last, while popular ideas such as fixed learning styles have little support.
mixup: Re-reading and highlighting feel like effective study because the text becomes familiar, but familiarity is not the same as being able to recall or use it. Trying to remember, even when it is hard and you make mistakes, usually teaches more.
real: Roediger and Karpicke (2006) had students read a short passage and then either study it again or take a test on it. Five minutes later, re-reading gave better recall. A week later the picture reversed: students who had been tested remembered about 60 percent of the passage, against about 40 percent for students who had re-read it several times. The students who re-read had predicted they would do better.

## 1
Imagine learning a poem. One way is to read it again and again until it feels familiar. Another is to read it once, close the book and try to say it, peek at the parts you forgot, and try again the next day.

The first feels easier and more comfortable. The second feels harder, with gaps and mistakes. Yet a week later, the second learner usually remembers more.

This is a surprising lesson from research on learning: **what feels like good learning and what works are not always the same**. Effort spent *pulling things out* of memory strengthens memory more than effort spent putting the same information in again. Spreading practice over days beats cramming it into one evening. And what you already know matters, since new facts stick when they connect to old ones.

?? Why can re-reading feel effective yet work poorly?
- Because the text changes each time.
- *The text becomes familiar, which feels like knowing, but familiarity is not the same as being able to recall.
- Because re-reading is physically tiring.
- Because books are unreliable.
>> Recognition is easier than recall, so familiarity can give a false sense of mastery.

## 2
**Educational and cognitive psychology** study how people learn in school and what makes teaching work. Some of the best-supported findings:

- **Spaced practice**: the same total study time spread over several sessions gives better long-term memory than one block ([[spacing-testing]]).
- **Retrieval practice** (the **testing effect**): trying to recall information, with quizzes or flashcards, strengthens memory more than re-reading.
- **Feedback**: knowing what you got right and wrong, quickly and clearly, directs effort to the gaps.
- **Prior knowledge**: what you know already shapes what you can take in. Teaching that links new ideas to old ones works better.
- **Worked examples and gradual fading**: for beginners, studying a worked solution before trying problems alone reduces overload ([[working-memory]]).
- **Interleaving**: mixing different types of problems in one session helps people learn to choose the right method.

**Popular ideas with little support.** The belief that people learn best when taught in their preferred "style", such as visual, auditory or kinaesthetic, has been reviewed and has not held up (Pashler and colleagues, 2008).

**Where you meet it.** Teachers and apps use spaced practice, quizzing and clear feedback, and learning platforms use these results to plan what comes next.

**How to think about it.** The aim of teaching is **transfer**: being able to use what was learned in a new setting ([[transfer-of-learning]]). Methods that feel hard in the moment, which Robert Bjork called "desirable difficulties", often improve later performance.

?? Which of these has little research support?
- Spacing out practice.
- Testing yourself.
- *Teaching each student only in their preferred learning style.
- Giving clear feedback.
>> Reviews found no good evidence that matching teaching to a preferred style improves learning.

## 3
**Forgetting and spacing, worked by hand with a toy model.** Hermann Ebbinghaus (1885) measured how fast he forgot lists of nonsense syllables and found that memory drops quickly at first and then more slowly. A simple formula that captures this shape is

$$R = e^{-t/S}$$

where $R$ is the chance of recalling, $t$ is time since the last review, and $S$ is the "stability" of the memory: larger $S$ means slower forgetting.

**Assume** (illustratively) that each successful recall multiplies $S$ by 2.5, and that you review whenever $R$ falls to 0.7. Solve $0.7 = e^{-t/S}$ for $t$:

$$t = -S \ln 0.7 \approx 0.357\,S$$

Starting with $S = 1$ day:

| Review | Stability $S$ before | Wait until next review ($0.357 S$) | Days since first learning |
|---|---|---|---|
| 1 | 1 | 0.36 days | 0.36 |
| 2 | 2.5 | 0.89 days | 1.25 |
| 3 | 6.25 | 2.2 days | 3.5 |
| 4 | 15.6 | 5.6 days | 9.1 |
| 5 | 39 | 13.9 days | 23.0 |

Five short reviews, with gaps that grow, keep recall near 70% for about three weeks. Compare reviewing only once: after the first review, $S = 2.5$, and 23 days later $R = e^{-22.6/2.5}$, which is almost zero.

**Why this matters.** The best time to review is just as you are beginning to forget: the effort to recall is what raises $S$ most. The numbers are only a toy, but the pattern of growing gaps matches the design of many flashcard systems. Cepeda and colleagues (2006), pooling hundreds of experiments, found that the best gap grows with how long you want to remember.

?? In the toy model, why does the gap between reviews grow?
- Because the learner gets lazier.
- *Each successful recall makes the memory more stable, so it takes longer to fall to the same level.
- Because forgetting stops after the third review.
- Because the formula is wrong.
>> Stability $S$ rises after each recall, so the time to fall to 0.7 grows in proportion.

## 4
**What the evidence shows.** Dunlosky and colleagues (2013) reviewed ten common study techniques. They rated practice testing and spaced practice as having high usefulness, and rated highlighting, re-reading and summarising as low (for most learners). Roediger and Karpicke (2006) showed the testing effect in the experiment above. Bjork and others describe such methods as **desirable difficulties**: they slow initial performance but improve retention and transfer.

**Cognitive load.** Sweller's work on **cognitive load** argues that working memory is small, so instruction should reduce unnecessary load: worked examples for novices, clear diagrams, and not splitting attention between separate sources. Techniques that help beginners can lose their value, or even hurt, for experts (the **expertise reversal effect**).

**Direct versus discovery learning.** Kirschner, Sweller and Clark (2006) argued that minimal-guidance teaching is less effective for novices than guided instruction. Critics replied that well-designed problem-based learning includes guidance. A fair summary is that novices usually need structure, while more open tasks suit those with more knowledge.

**Practical use.**

| Method | How |
|---|---|
| Spacing | Schedule reviews days apart, not hours |
| Retrieval | Close the book and write what you remember first, then check |
| Interleaving | Mix problem types in practice sets |
| Feedback | Check answers soon and understand each error |
| Elaboration | Explain why something is true, in your own words |

**Where AI meets it.** Learning platforms turn these findings into algorithms.

- **Spacing models.** Settles and Meeder (2016) built "half-life regression" for the language app Duolingo, a model that predicts how long each word will be remembered for each learner and schedules a review accordingly, the same idea as the toy model above with $S$ learned from data.
- **Knowledge tracing.** Corbett and Anderson (in the mid-1990s) used a probabilistic model to estimate whether a student has mastered each skill. Piech and colleagues (2015) used a neural network for the same job ("deep knowledge tracing"), though later analyses found that simpler models did about as well when set up carefully.
- **Tutoring.** Bloom (1984) reported that students taught one to one performed about two standard deviations above classroom students, the "two sigma problem", and a main hope for AI tutors is to approach that scale ([[language-model]]). The figure came from specific small studies and later work finds smaller gains.

The comparison is close for scheduling, which is the same maths, and looser for tutoring, where a model has no direct knowledge of what a student understands.

?? What is the idea behind half-life regression for flashcards?
- Cards are deleted after one use.
- *It predicts how long a learner will remember each item, so reviews can be timed as memory fades.
- It makes all words the same difficulty.
- It replaces memory with the app.
>> It estimates each item's memory half-life for each learner and schedules review accordingly.

## 5
**Open problems in the field.**

- **From lab to classroom.** Spacing and testing effects are well established in labs, but evidence from long-term classroom trials is thinner, and how to fit them into the timetable is a practical challenge.
- **Transfer.** Getting what is learned in one context to work in another remains hard, and the evidence for broad "learning to think" training is weak.
- **Differences between learners.** Prior knowledge, motivation and background change what works. Findings from one group may not carry over to another ([[culture-psychology]]).
- **Contested claims.** Some popular findings, such as the benefits of a "growth mindset" intervention, show small and variable effects in large trials, and the size is debated. Meta-analyses that give a single ranking of teaching methods are also criticised because the studies behind them differ so much.

**Where it meets AI.**

- Kestin and colleagues (2025) ran a randomised trial in a university physics course in which students learned a topic from a carefully designed AI tutor or from an active-learning class. The tutor group learned more in less time, a promising but single-course result.
- Bastani and colleagues (2025) ran a large field experiment with high-school maths students. Students given unrestricted access to a chatbot did better on practice problems, but worse on a later test without it, whereas a version designed to give hints rather than answers largely avoided the harm. Easy answers can replace the effortful retrieval that builds memory.
- Whether tutors that adapt to each student's gaps will beat group teaching at scale, and how to design them so they ask students to think, not just give answers.

What is still unknown: how well lab findings hold over years of real schooling, and how to use AI to add helpful difficulty, not remove it.

?? What did the high-school study by Bastani and colleagues (2025) suggest about unrestricted chatbot access?
- It always improves later exam scores.
- *It can help practice scores but harm later performance without the tool, unless it is designed to guide rather than answer.
- It has no effect on learning.
- It makes teachers unnecessary.
>> Giving answers removes the effortful retrieval that builds memory, whereas hints preserved it.

