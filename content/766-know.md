@@ machine-minds
say: Whether a machine could think or feel is an open question: some philosophers say the right kind of computation would be enough, others say a mind needs more than computation.
mixup: Asking whether a machine behaves as if it has a mind is not the same as asking whether it has one. A system can pass every conversational test and still, on some views, have nothing going on inside.
real: In 1980 the philosopher John Searle published the Chinese Room argument. He imagined himself in a closed room, following an English rulebook for shuffling Chinese symbols so well that people outside took him for a Chinese speaker, though he understood nothing. His point was that running a program is not the same as understanding. Many philosophers replied, and the argument is still taught as the standard challenge to the idea that a computer program alone could have a mind.

## 1
Suppose you chat with someone online for a year. They are kind, funny, and they remember your birthday. Then you learn the "someone" is a program. Do you still think they care about you?

Most people feel pulled two ways. The words were warm, and they helped. But a program is a machine, and it is hard to picture a machine hurting when it says "that sounds painful".

That tension is the puzzle. We decide that other people have minds partly from how they act and partly from knowing they are made like us. A machine can copy the acting but is not made like us. So which of the two matters?

Philosophers call this the question of **machine minds**: could something built by people really think and feel, and not only seem to?

?? What makes the question of machine minds hard?
- Nobody has built a machine that can talk.
- *A machine can copy the behaviour of a thinker, and it is unclear whether behaviour is enough to show a mind.
- Machines are too slow to think.
- Philosophers have already agreed that machines cannot think.
>> The puzzle is that behaviour and inner life can come apart, so seeing the behaviour does not settle the inner question.

## 2
The question has two parts that are easy to run together.

- **Intelligence**: can a machine do things that take thought, such as solve problems, use language and plan? This is largely a matter of testing what it can do.
- **Experience**: is there anything it is like to be the machine? Does it feel pain, hold beliefs, mean what it says? This is about [[consciousness]] and [[mental-states]], and tests of behaviour cannot easily reach it.

The main positions:

- **Functionalism**: a mind is defined by what a system does, how its inner states relate to inputs, outputs and each other. If a machine has the right organisation, it has a mind, whatever it is made of ([[functionalism]]).
- **Biological views**: a mind needs the right kind of living matter, or a living body, and a computer simulating a brain is no more conscious than a simulated storm is wet.
- **Doubt about both**: we do not yet know what produces experience, so we cannot say which systems have it.

**How to think about it.** Your belief that other people have minds is itself an inference from outside ([[other-minds]]). Machine minds is the same problem with the usual shortcut, "they are built like me", removed. The famous behavioural test is the [[turing-test]]. What it can show, and what it cannot, is the heart of the argument.

?? Which statement fits functionalism?
- A mind can only exist in a biological brain.
- *A system with the right pattern of inner states and relations has a mind, whatever it is made of.
- Machines can never be intelligent.
- Behaviour tells us nothing about minds.
>> Functionalism defines mental states by their role in a system, not by the material that fills the role.

## 3
**The Chinese Room, laid out as an argument.**

1. A computer program is a set of rules for changing symbols according to their shape. It does not say what the symbols mean.
2. Understanding a language needs knowing what the symbols mean.
3. Searle, alone in the room with a rulebook, can follow the program perfectly and still not know what any symbol means.
4. So following the program is not enough for understanding.
5. So a computer, which only follows programs, does not understand by running one.

**The main replies.**

- **Systems reply**: Searle does not understand, but the whole system (Searle, rulebook, paper) does, just as one neuron does not understand English but a brain does. Searle answered: let him memorise the rulebook, so the whole system is inside him, and he still understands nothing.
- **Robot reply**: attach the program to a body with sensors, so symbols connect to the world. Searle said this adds more symbols, not meaning.
- **Brain simulator reply**: simulate every neuron of a Chinese speaker. Searle said a simulation of a brain is not a brain, just as a simulated fire does not burn.

**Where each side leans.** Premise 1 is the one most often challenged: functionalists say meaning comes from how symbols connect to the world and to each other, and a program can have those connections. Searle's side says a program alone never can. The argument shows a gap, but whether the gap is real is exactly what is disputed.

?? In the systems reply, who or what is said to understand Chinese?
- The rulebook alone.
- Searle alone.
- Nobody, because the room is empty.
- *The whole system: Searle together with the rulebook and the paper.
>> The reply says understanding can belong to the system as a whole even if one part of it, Searle, lacks it.

## 4
**Under the hood (specialist).**

**The hard problem.** Chalmers (1995) separated "easy" problems of explaining what a brain does (attention, reporting, learning) from the "hard" problem of why any of it is accompanied by experience. If that gap is real, no account of function alone answers whether a machine feels.

**Scientific theories of consciousness** make different predictions about machines.

| Theory | Rough claim | For machines |
|---|---|---|
| Global workspace (Baars, Dehaene) | Consciousness is information broadcast to many systems at once | Could be met by a suitably built machine |
| Higher-order theories | A state is conscious when the system represents itself as being in it | Possible in principle |
| Integrated information (Tononi) | Consciousness depends on how causally integrated the physical system is | Ordinary digital computers score very low, whatever program they run |
| Biological and enactive views | Life and a body with something at stake are required | Current machines do not qualify |

Integrated information theory is the one most often cited for denying machine consciousness, and it is also controversial; a number of researchers have criticised it as untestable.

**Methods.** Because we cannot measure experience directly, researchers look for indicator properties derived from the theories, then ask which a system has. Behaviour is weak evidence for a language model, because it was trained on human descriptions of inner life and may repeat them without having any.

**Where AI meets it.** The [[turing-test]] was proposed as a replacement for the question. Systems trained to continue human text ([[language-model|language models]]) can say they are in pain with no pain behind the words, so fluent self-report is poor evidence. Interpretability work ([[interpretability]]) opens the possibility of checking what a system represents internally, but no one yet knows which internal facts would matter. The analogy to the Chinese Room is loose: a language model is not a rulebook of symbol shapes, it is a trained network whose internal states are shaped by a vast amount of use of language.

?? Why is fluent self-report from a language model weak evidence of feeling?
- Because language models cannot produce sentences about feelings.
- *Because it was trained on human text, and can repeat human descriptions of inner life without having any.
- Because feelings can only be shown by pictures.
- Because it always answers in the third person.
>> The training explains the words without needing any feeling, so the words do not separate the two cases.

## 5
**Open problems in the field.** There is no agreed theory of why any physical system is conscious, so there is no agreed test for machines. Philosophers also disagree about whether the question has a definite answer or whether, for borderline systems, there may be no fact of the matter.

**Landmark works.**

- Turing (1950) proposed replacing "can machines think?" with an imitation game, and argued that the objections to machine thought were weaker than they looked.
- Searle (1980) argued that symbol manipulation cannot by itself produce understanding.
- Butlin, Long and colleagues (2023) reviewed the main scientific theories of consciousness and proposed a checklist of indicator properties, concluding that no current AI system was a strong candidate but that nothing obvious barred future ones.

**Where it meets AI.** Some labs now study "model welfare", asking if and when AI systems could have interests that matter morally. Critics reply that this risks mistaking fluent text for feeling, and that the harm of people over-trusting machines is more certain than any harm to machines. A related worry runs the other way: if we treat convincing systems as mere tools and we are wrong, the moral cost could be large. How to act under that uncertainty is itself an open problem.

**Still unknown.** Whether consciousness depends on what a system does or on what it is made of; whether we could ever tell; and what, if anything, we owe to systems that might be conscious.

?? What did Butlin, Long and colleagues (2023) conclude?
- That current AI systems are clearly conscious.
- That consciousness cannot be studied scientifically.
- *That no current AI system was a strong candidate for consciousness, though nothing obvious ruled out future ones.
- That only biological brains can be examined.
>> They used indicators drawn from scientific theories and found current systems lacking, without finding a barrier in principle.

@@ measurement-validity
say: A measurement is valid only if it captures the thing we mean to measure, not just something easy to count.
mixup: Validity is not the same as reliability. A bathroom scale that always reads two kilos too heavy is perfectly reliable and still wrong. A test can give the same score every time and still measure the wrong thing.
real: In 1955 Lee Cronbach and Paul Meehl published a paper on "construct validity" in psychological tests. Their problem was that traits such as anxiety or intelligence cannot be pointed at, so there is no perfect yardstick to check a test against. They argued that a test earns trust gradually, through a web of results: it should predict what the idea predicts, agree with similar tests, and not agree with unrelated ones. Most test design since has followed that approach.

## 1
Imagine you want to know how fit a class of children is, and you decide to measure it by timing a run around the school field. It is easy to do and gives you a clear number.

Now suppose the field is muddy for half the class, because they run on the wet side. Some children who are very fit get slow times. Some who are less fit but lucky with the track get fast ones. The numbers are exact, but they are not quite measuring fitness.

That is the problem of **validity**. Counting something is easy. Counting the thing you actually care about is hard. A valid measurement is one that really tells you about what you meant to find out.

?? A school ranks teachers by how many of their students pass a test. What might go wrong?
- Nothing, because pass rates are exact numbers.
- *The number may reflect who the students were, or teaching to the test, rather than how good the teaching is.
- Counting is never allowed in schools.
- Teachers will find the test too easy.
>> An easy-to-count number can differ from the thing we want to know.

## 2
**Validity** asks whether a measure captures the concept it is meant to. It is a different question from how precise the number is.

- **Reliability**: does the measure give the same result when nothing has changed? (See [[measurement-error]].)
- **Validity**: is it measuring the right thing?

A thermometer in the wrong room is reliable and invalid for the patient's temperature.

The kinds of validity people check:

- **Content validity**: does the test cover the whole of the idea, or only part of it?
- **Criterion validity**: does the score predict something real that it should, such as later job performance?
- **Construct validity**: does it behave as the underlying idea says it should? This matters most for things you cannot see, such as intelligence, wellbeing or reading ability.

**How to think about it.** Every measurement is a stand-in for an idea. The question is always "stand-in for what, and how close?". Good measurement is part of [[scientific-method]]: it is how theories touch the world. When people turn a measure into a target, it often stops being a good stand-in ([[goodharts-law]]).

Where you meet it: exam grades, happiness surveys, hospital league tables, and the scores of AI systems on [[benchmarks]].

?? Which is a failure of validity and not of reliability?
- A scale that gives a different weight each time for the same object.
- *A reading test that gives consistent scores but mostly measures vocabulary of one culture.
- A clock that is sometimes a minute off.
- A survey that gets different answers each time it is repeated.
>> Consistent results can still come from the wrong thing; that is a failure to measure the concept.

## 3
**A worked example: a maths test that is partly a reading test.**

A teacher sets 20 questions to measure "maths skill". Ten are plain calculations. Ten are long word problems with the maths hidden inside paragraphs.

| Student | Calculations (of 10) | Word problems (of 10) | Total (of 20) |
|---|---|---|---|
| Ana, learning English | 9 | 4 | 13 |
| Ben | 7 | 7 | 14 |

On the total, Ben ranks above Ana. But Ana is stronger at the calculations, and she lost marks on the word problems, where the barrier was reading English. The total is a mixture of maths and reading.

**How to check.** Split the score and see what it correlates with.

1. Give the same students a pure reading test.
2. If the word-problem scores track the reading scores closely, the questions are measuring reading as much as maths.
3. If the calculation scores track the reading scores weakly, those questions are closer to measuring maths alone.

This is the logic of construct validity: a measure should relate strongly to measures of the same idea, and weakly to measures of different ideas.

**Reading the numbers.** If, across a class, the correlation between word-problem scores and reading scores is 0.8, but between calculation scores and reading scores is 0.2, the word problems are carrying a large reading component. The teacher can rewrite them in simpler language or report the two scores separately.

?? In the example, why is Ben's higher total a poor sign that he is better at maths?
- Because 14 is a small number.
- *Because part of the total reflects reading ability, which hurt Ana on the word problems.
- Because the test had too many questions.
- Because Ben is not as reliable.
>> The total mixes two abilities, so a higher total does not tell you which one made the difference.

## 4
**Under the hood (specialist).**

**Reliability can be estimated.** Cronbach's alpha, for a test of $k$ items, is

$$\alpha = \frac{k}{k-1}\left(1 - \frac{\sum_i \sigma_i^2}{\sigma_X^2}\right)$$

where $\sigma_i^2$ is the variance of item $i$ and $\sigma_X^2$ the variance of the total score. High alpha means the items move together. It says nothing about whether what moves them is the right thing, which is why a high alpha is not evidence of validity.

**Validity is argued, not computed.** Methods include:

- **Multitrait-multimethod matrices** (Campbell and Fiske, 1959): measure several traits by several methods. Convergent validity means the same trait measured by different methods agrees; discriminant validity means different traits measured by the same method do not merely agree because of the method.
- **Factor analysis**: do the items group into the factors the theory expects?
- **Known-groups checks**: does the score differ between groups that should differ?
- **Item response theory**: models how likely a person of a given ability is to answer each item, and can reveal items that behave differently for different groups (differential item functioning).

**Modern framing.** Messick (1989) argued that validity is not a property of a test but of the interpretation of scores for a particular use, including the consequences of using it. A test valid for placing students may be invalid for ranking schools.

**Where AI meets it.** A [[benchmarks|benchmark]] is a test, and the same questions apply. If a model scores well on a reasoning benchmark, is it reasoning or has it seen similar questions in its training data? Contamination, shortcuts in the answer format, and sensitivity to wording all threaten validity. Research on benchmark design now borrows psychometric ideas, though the analogy is loose: models can be run millions of times and tuned directly to a test, which people usually cannot.

?? Why does a high Cronbach's alpha not show that a test is valid?
- Because alpha is calculated wrongly.
- *Because it shows items agree with each other, not that they measure the intended concept.
- Because alpha only works for maths tests.
- Because validity is the same as reliability.
>> Items can agree with one another because they share the wrong cause, such as reading difficulty.

## 5
**Open problems in the field.** There is long-running debate over whether constructs such as "intelligence" or "wellbeing" are real quantities that can be measured, or conventions that are useful but arbitrary. Philosophers of measurement also ask what makes something count as measuring a quantity at all when it has no natural unit.

**Landmark works.**

- Cronbach and Meehl (1955) set out construct validity as an accumulating web of evidence.
- Campbell and Fiske (1959) gave the multitrait-multimethod design for separating a trait from the method used to measure it.
- Borsboom, Mellenbergh and van Heerden (2004) argued for a plainer account: a test is valid if the attribute exists and variations in it cause variations in the scores. This is contested, because many psychological attributes have no clear causal story.

**Where it meets AI.** Evaluating language models raises validity questions that are hard to answer. A score on a test of "truthfulness" or "reasoning" may reflect the style of the questions, memorisation, or prompt wording. Some researchers argue that AI evaluation should adopt the habits of psychometrics, with explicit constructs and evidence for each use; others note that models are unlike people in ways that break the assumptions behind those tools.

**Still unknown.** How to build evaluations that remain valid once models are tuned against them, and how to give meaning to a single score for a general-purpose system.

?? What did Messick (1989) argue about validity?
- That validity can be computed from one formula.
- That validity does not matter for educational tests.
- *That validity belongs to the interpretation and use of scores, not to a test in itself.
- That reliability is the only thing that matters.
>> On this view, the same test can be valid for one use and invalid for another.

@@ mechanisms
say: Explaining a cause often means showing the steps by which it brings about its effect.
mixup: A mechanism is not just a cause or a correlation. Knowing that A goes with B, or even that A causes B, does not tell you the intermediate steps that link them, and it is the steps that let you predict when the link will fail.
real: In 1847 the Hungarian doctor Ignaz Semmelweis noticed that women giving birth in the Vienna clinic staffed by doctors and medical students died far more often of childbed fever than in the clinic staffed by midwives. He required doctors to wash their hands in chlorinated lime solution before examining patients, and deaths fell sharply. Many colleagues rejected the finding, partly because there was no accepted account of how washing could stop disease. Germ theory, developed over the following decades, later supplied the mechanism.

## 1
You flip a light switch and the light comes on. You could say "the switch causes the light". That is true, but it is not very satisfying if the light stays dark one day.

To fix it, you need to know the steps. The switch closes a gap in a wire. Current flows through the wire to the bulb. The bulb's filament heats and glows. If the light fails, you can check each step: is the bulb blown, is the wire loose, is the power off?

That chain of steps is a **mechanism**. It is the answer to "how does that happen?" rather than "does that happen?". Knowing a mechanism lets you predict, repair and sometimes improve the thing.

?? Why is a mechanism useful when something stops working?
- It makes the thing work faster.
- *It tells you the steps, so you can check which one failed.
- It proves that nothing can go wrong.
- It removes the need to test.
>> A list of steps gives you places to look when the effect fails.

## 2
A **mechanism** is a set of parts and the way they act on each other to produce a result. Explaining by mechanism means showing the parts, what each does, and how the doing is linked from start to end.

Compare three kinds of knowledge:

- **Correlation**: A and B tend to go together.
- **Causal claim**: changing A changes B ([[causation-meaning]]).
- **Mechanism**: how changing A leads, step by step, to the change in B.

Each gets stronger in that order. A trial can show a drug works, which is a causal claim. A mechanism says what it does inside the body.

**Why people want both.**

- A trial shows the effect on the average patient; a mechanism helps explain who will not respond, and why.
- A mechanism makes a surprising claim more believable. Homeopathy claims to work through steps that contradict established chemistry, so a few positive studies are treated with caution.
- But a mechanism alone can mislead. Plausible stories about how a treatment works have often been wrong when tested.

**How to think about it.** Mechanisms are the way [[scientific-explanation]] often works in biology and engineering: break the system into parts and say what each part contributes. They sit alongside [[scientific-method]] and statistics, not above them.

?? Which statement best distinguishes a mechanism from a causal claim?
- A mechanism is weaker than a correlation.
- *A causal claim says that A produces B; a mechanism shows the steps by which it does.
- They mean exactly the same.
- A mechanism is a guess that cannot be tested.
>> A causal claim states the link; a mechanism fills in what happens along it.

## 3
**Finding the weak link in a chain.** Take a made-up painkiller that must pass three steps to work. For each step, the chance it succeeds in a typical patient:

| Step | What happens | Chance it works |
|---|---|---|
| 1 | The tablet dissolves and the drug reaches the blood | 0.90 |
| 2 | The drug crosses into the nerve cells | 0.80 |
| 3 | The drug binds to its target and blocks the signal | 0.50 |

If the steps are independent, all three must succeed, so the chance of full effect is

$$0.90 \times 0.80 \times 0.50 = 0.36$$

so it works in about 36 out of 100 patients.

**What the mechanism lets you do.**

- **Predict a failure**: a patient with a stomach condition may not dissolve the tablet, which cuts step 1.
- **Target the improvement**: raising step 3 from 0.50 to 0.80 lifts the total to $0.90 \times 0.80 \times 0.80 = 0.576$. Improving step 1 from 0.90 to 1.00 only moves it to 0.40. The weakest step offers the biggest gain.
- **Ask a sharper test**: instead of "does it work", ask "does the drug reach the target?"

**A reminder.** Real steps are rarely independent, and the numbers here are invented to show the reasoning. The point is the method: write the chain, look at each link, and see where the effect leaks out.

?? In the example, why is improving step 3 the better investment?
- Because it is the last step.
- *Because it is the weakest link, so raising it increases the overall result the most.
- Because step 1 does not matter.
- Because the steps are added together.
>> The overall chance is a product, and raising the smallest factor changes the product most.

## 4
**Under the hood (specialist).**

**What counts as a mechanism?** The "new mechanist" philosophers of biology (Machamer, Darden and Craver, 2000) define a mechanism as entities and activities organised so that they produce regular changes from start to end. A good mechanistic explanation says what the parts are, what they do, and how they are organised in space and time.

**Standards for explanation.**

- **Decomposition and localisation**: split the system into parts and say where each activity happens.
- **Interventions**: Craver and others use the idea that a part is relevant if intervening on it changes the result, and the changes follow the proposed steps (compare [[causation-meaning]]).
- **Levels**: mechanisms nest. The mechanism of memory involves cells, which involve molecules. Explaining at the wrong level can hide the relevant steps.
- **Sketch versus complete**: most explanations are partial, with black boxes filled by a placeholder that later work replaces.

**In medicine.** Evidence-based medicine ranks randomised trials above mechanistic reasoning. Howick (2011) and others argued that mechanistic evidence still has a role: it supports or challenges trial results, and indicates when a trial result may not carry over to other patients. The standard warning is that treatments with sound mechanisms have failed in trials, and treatments with unknown mechanisms (aspirin was used for decades before its mechanism was found) have worked.

**In engineering.** Practitioners draw fault trees and failure-mode analyses, which are mechanism maps for a system: each branch is a path by which a failure can occur, and engineers estimate how likely each is.

**Where AI meets it.** The field of mechanistic [[interpretability]] borrows the word and the aim: to explain what a trained network does by finding the parts (circuits made of units and connections) and showing how they produce a behaviour. The connection is real but the mechanisms are different from biological ones; a network's parts were not designed to be separable, and one unit often does several jobs, so clean decompositions are hard to find. Whether a found circuit is the mechanism or one of many is tested by intervening on it, just as in biology.

?? Why do mechanists emphasise intervening on a part?
- Because interventions are cheaper than observation.
- *Because if changing a part changes the result in the predicted way, that is evidence the part is truly relevant.
- Because mechanisms cannot be observed.
- Because it makes the explanation shorter.
>> An intervention separates parts that make a difference from parts that merely appear alongside.

## 5
**Open problems in the field.** Philosophers still disagree on how far a mechanism is needed for a good explanation. Some hold that all scientific explanation is mechanistic; others point to physics, where laws and symmetries explain without an obvious chain of parts. There is also the question of how mechanisms at different levels, such as molecules and mental life, fit together.

**Landmark works.**

- Salmon (1984) argued that explaining an event means tracing the causal processes that lead to it, and not just fitting it under a general law.
- Machamer, Darden and Craver (2000) set out the modern account of mechanisms as organised entities and activities, now central in philosophy of biology.
- Howick's work on evidence and mechanisms in medicine (2011) examined when mechanistic reasoning should count as evidence about treatments.

**Where it meets AI.** Two questions are open. First, whether the large networks that do well on tasks have mechanisms that people can understand, or whether their behaviour spreads across many units in ways that resist a tidy story. Second, how much trust a mechanistic explanation of a model adds, compared with testing the model's behaviour: a reliable test result and a plausible mechanism can disagree, and which should win is not settled. Researchers also debate whether the language of mechanism suits systems that were trained and not designed.

**Still unknown.** How to say when a mechanistic explanation is good enough, and whether complex systems, from cells to neural networks, always admit one.

?? What was missing in the 1840s that made Semmelweis's finding hard to accept?
- Any data about deaths.
- *An accepted mechanism for how washing hands could prevent disease.
- Soap.
- Doctors with training.
>> Without germ theory, the result looked like an unexplained claim, and people resisted it.

@@ mental-causation
say: If a mind is not a physical thing, it is hard to see how a thought could make an arm move, and if it is physical, it is hard to say what the thought adds.
mixup: The puzzle is not about whether thoughts accompany actions, which nobody doubts. It is about whether the thought itself does any causing, or whether the brain activity does all the work and the thought is a side effect.
real: In 1643 Princess Elisabeth of Bohemia wrote to the philosopher René Descartes with a pointed question. He had said that the mind is a non-physical thing that is distinct from the body. She asked how such a thing could move a body, since moving things seemed to need contact and push. Descartes' replies did not satisfy her, and the question has followed dualism ever since.

## 1
You decide to pick up a cup. Your arm reaches out and your fingers close around it. It feels as if your decision caused the movement.

But what happened in between? In the brain, nerve cells fired, signals ran down the arm, and muscles tightened. Each step was a physical event with a physical cause. If you could watch every cell, you might never see anything that looks like "a decision" doing a job on its own.

So there is a puzzle. Either the decision is something non-physical, and then it is strange that it can move a physical arm. Or it is just brain activity, and then it is unclear what "deciding" adds to the cells already doing the work.

This is the problem of **mental causation**.

?? What is the puzzle of mental causation?
- Whether people ever make decisions.
- *How a thought can cause an action, if either the thought is non-physical or the physical story already seems complete.
- Why the brain uses so much energy.
- Whether arms are made of muscle.
>> The puzzle arises from two pulls: thoughts seem to cause actions, yet the physical processes seem to be enough.

## 2
**Mental causation** is the question of how [[mental-states]], such as beliefs, desires and intentions, can cause things, especially bodily movement.

It arises because we hold three views that are hard to keep together:

1. **Mental events cause physical events.** My wish for water makes me stand up.
2. **Mental events are not the same as physical events.** A thought feels nothing like a nerve signal.
3. **Physical events have complete physical causes.** Every movement of the arm can in principle be traced to earlier physical events.

If all three are true, then the arm's movement has two separate causes, a thought and a brain event, which looks like a strange coincidence. Philosophers usually drop one.

- Drop 1: thoughts do not cause anything. They are by-products (**epiphenomenalism**).
- Drop 2: thoughts are the same as brain events ([[physicalism]]).
- Drop 3: the physical world is not causally closed, which is the way [[dualism]] needs to go.

**Why it matters.** Law and medicine treat decisions as causes of actions ([[intention-action]]). Whether we have [[free-will]] depends partly on whether our decisions do any causing.

**How to think about it.** It is the classic objection to dualism and a lasting difficulty for physicalists. Anything that says what the mind is must also say what the mind does.

?? Which view says thoughts are by-products that cause nothing themselves?
- Dualism.
- *Epiphenomenalism.
- Physicalism.
- Behaviourism.
>> Epiphenomenalists keep the physical story complete by denying that mental events have causal effects.

## 3
**Kim's exclusion argument, laid out.** The philosopher Jaegwon Kim argued that the problem is worst for people who say the mind is physical in some looser way (neither identical to the brain nor separate from it).

Premises:

1. My thought M causes my arm to rise, A.
2. A also has a complete physical cause, the brain state P, which came from earlier physical events.
3. M is not identical to P.
4. A is not caused twice over by two independent sufficient causes in the ordinary case.

Conclusion: M is either the same as P, or it is not doing any causing.

Kim took the first route for some mental states and gave up on others. You can reply by denying a premise. Some say causes can overlap (premise 4 is too strong). Others say M is a higher-level description of P, so M is not a rival cause but the same cause described differently.

**A case from the lab.** In 1983 Benjamin Libet asked people to flex a wrist whenever they wished and to note, on a fast clock, the moment they decided. His team recorded a build-up of brain activity (the readiness potential) starting roughly half a second before the movement. People reported deciding at about 200 milliseconds before. Many took this to mean that the brain starts acting before the decision is felt.

Critics replied that the timing of reported decisions is unreliable, that the readiness potential may reflect general preparation rather than a particular decision, and that a later analysis suggested it may partly be a statistical artefact of how the signals were averaged. So the experiment does not show that decisions are idle, but it shows how hard it is to test the question.

?? What does Kim's exclusion argument press on?
- That minds do not exist.
- *That a mental cause seems to be either identical to its physical cause or to do no causal work.
- That the arm cannot move.
- That brains are too small.
>> If a physical cause already fully produces the movement, a separate mental cause looks redundant.

## 4
**Under the hood (specialist).**

**Causal closure and exclusion.** The argument rests on the closure of the physical domain (every physical event with a cause has a sufficient physical cause) and on exclusion (no event has two distinct sufficient causes, unless overdetermined). Physicalists who reject identity (most do, since the same mental state seems realisable in different physical ways) are then pushed to explain why mental causes are not excluded.

**Responses in the literature.**

| Response | Idea | Difficulty |
|---|---|---|
| Identity theory | The mental event is the physical event | Same mental state may arise in different brains (multiple realisability) |
| Functional reduction (Kim) | Mental properties are defined by causal roles that physical states fill | Leaves the felt quality of experience unexplained |
| Non-reductive physicalism | Mental properties are higher-level and real, and cause through physical realisers | Needs an account of what the higher level adds |
| Interventionist accounts (Woodward) | A cause is what you could change to change the effect; higher-level variables can qualify | Debated whether the mental variables are well defined |
| Epiphenomenalism | Mental states are caused but cause nothing | Hard to square with our knowledge of our own minds |
| Interactionist dualism | The mind affects the brain | Needs a gap in physical causation, which physics does not show |

**Empirical work.** The Libet paradigm has been revisited with other methods. Schurger, Sitt and Dehaene (2012) proposed that the readiness potential reflects random fluctuations in brain activity that tip over a threshold, which would explain it without any unconscious early decision. This remains debated.

**Where AI meets it.** The connection is limited. In an AI system that acts, an internal state such as a plan or a goal does appear to cause actions, since one can read it and change it and the behaviour changes. This is a case where the interventionist test is easy to run, which makes it a useful model of the philosophical idea. But the analogy is loose: it shows the logic of higher-level causes, not anything about experience.

?? What was the idea behind Schurger, Sitt and Dehaene's (2012) proposal?
- That people never move at all.
- *That the readiness potential could come from random fluctuations crossing a threshold, not from an early hidden decision.
- That Libet's clock was broken.
- That decisions take exactly 200 milliseconds.
>> It gives a different explanation for the early brain signal, which weakens the case that decisions are made unconsciously first.

## 5
**Open problems in the field.** No account has convinced most philosophers. The exclusion argument remains unanswered to the satisfaction of many, and there is also disagreement over whether closure of the physical is itself an established fact or an assumption.

**Landmark works.**

- Elisabeth's letters to Descartes (1643) set the problem for dualism.
- Davidson (1970) proposed "anomalous monism": each mental event is a physical event, but there are no strict laws linking mental and physical descriptions. Critics said this seems to make the mental properties idle.
- Kim (1998) gave the clearest statement of the exclusion argument and concluded that mental causation needs reduction.
- Schurger and colleagues (2012) reinterpreted the Libet experiments, which changed how many read the neuroscience of decision.

**Where it meets other fields.** Debate about free will and responsibility draws on these results, but the experiments test simple movements, not deliberate decisions such as taking a job. Whether the findings carry over is disputed.

**Where it meets AI.** As systems that plan and act become common, we describe them as having goals that cause their actions. Whether such talk is only a convenient level of description, or tracks a real causal structure, is the same question in a new setting. It can be tested for machines in ways it cannot for people, by editing internal states.

**Still unknown.** Whether mental properties have causal power beyond their physical realisers, and whether the question is well posed.

?? What did Davidson's anomalous monism claim?
- Mental events are non-physical.
- *Every mental event is a physical event, but no strict laws link mental and physical descriptions.
- Only physical events exist.
- Thoughts cannot be described.
>> It tried to keep both the physical story and the mental descriptions without strict laws between them.

@@ mental-states
say: Beliefs, desires and feelings are called mental states, and philosophers ask what they are and how they lead to action.
mixup: A mental state is not the same as its outward sign. Two people can act in the same way for different reasons, and one person can hold a belief and never show it.
real: In 1944 the psychologists Fritz Heider and Marianne Simmel showed people a short film of two triangles and a circle moving around a box. Almost everyone described it as a story: the big triangle was bullying the others, the circle was frightened, the small triangle was brave. There were no minds on the screen, only moving shapes, yet viewers readily read beliefs and desires into them. The study is a classic demonstration of how automatically people explain movement by mental states.

## 1
You see a friend standing at the bus stop, looking at the sky, holding a folded umbrella. Without thinking, you explain it: she thinks it might rain, and she wants to stay dry.

You never saw her thought. You only saw her standing there. Yet the explanation feels natural, and it lets you predict what she will do next: open the umbrella if the first drops fall.

The things you used, what she **believes** and what she **wants**, are called **mental states**. They are what we point to when we say why someone acted. We cannot see them, touch them or put them on a scale, and still we rely on them every day.

?? Which is a mental state in the story of the friend at the bus stop?
- The umbrella.
- *Her thought that it might rain.
- The bus stop.
- The colour of the sky.
>> A belief is something a person holds in mind, and it can explain what they do.

## 2
A **mental state** is a condition of a mind, such as believing, wanting, hoping, fearing, intending or feeling pain.

Two broad groups:

- **Attitudes**: states directed at something. You believe *that it is raining*; you want *an ice cream*; you fear *the dentist*. Philosophers call this directedness **intentionality**.
- **Sensations and feelings**: states with a felt quality, such as the sting of a cut or the taste of coffee ([[qualia]]).

**What the puzzle is.** Beliefs and desires work as explanations: "she took the umbrella because she believed it would rain and wanted to stay dry". But what are they? Candidate answers:

- **Inner states of a soul or mind** that is separate from the body ([[dualism]]).
- **States of the brain** ([[physicalism]]).
- **Patterns of behaviour**, which are not hidden things at all ([[behaviourism]]).
- **States defined by their role**: what they are caused by, and what they cause ([[functionalism]]).

Any answer meets the wider [[mind-body]] problem, and the question of how such states cause actions ([[mental-causation]]).

**How to think about it.** Mental states come in a package: you do not explain behaviour from a belief alone. A belief leads to action only together with a desire, and either can be changed by the other. Ordinary talk of minds, in conversation and in how we describe machines, uses this package.

?? Why is a belief alone not enough to explain an action?
- Beliefs are always false.
- *It leads to action only together with a desire, such as the wish to stay dry.
- Actions have no explanation.
- A belief is the same as an action.
>> Behaviour is explained by a belief and a desire working together.

## 3
**Same action, different states.** Three people carry an umbrella out of the house. Using the belief and desire package:

| Person | Belief | Desire | Action |
|---|---|---|---|
| A | It will rain | To stay dry | Takes umbrella |
| B | It will be sunny | To shade from the sun | Takes umbrella |
| C | It will rain | To look important | Takes umbrella |

All three act the same way. If you only watched the action, you could not tell them apart. But the package predicts what happens next:

- If it starts to rain, A opens it, B (who believes it is sunny) is surprised and may keep it closed, and C may open it only when others are watching.
- If a cloudy sky turns bright, A puts it away and B opens it.

**How you would check which is true.** You change one thing and watch. Tell each person the forecast says rain. A's behaviour does not change, since she already believed it. B's changes: he now believes in rain and no longer wants the umbrella as a sunshade. This is the logic of working out hidden states from behaviour under different conditions.

**A simple model.** Say the action with the highest expected value wins. Desire gives each result a value; belief gives its probability. For A: opening the umbrella in rain has value 10 and in no rain 0; with a belief of 0.8 chance of rain, the value of carrying is $0.8 \times 10 = 8$. Change the belief to 0.1, and it drops to 1. Same desire, changed belief, changed action.

?? Why can behaviour alone fail to tell us someone's mental states?
- People never act on beliefs.
- *Different combinations of belief and desire can produce the same action.
- Mental states cannot change.
- Everyone has the same beliefs.
>> The same action can come from many belief-desire pairs, so you need to see how behaviour changes when conditions change.

## 4
**Under the hood (specialist).**

**Folk psychology.** Everyday explanation by belief and desire is called folk psychology. Philosophers ask whether it is a rough theory that science may replace (the **eliminativists**, such as Paul and Patricia Churchland, who suspect beliefs and desires may not exist as the theory says) or a framework that is largely right (the **realists**, such as Jerry Fodor, who held that beliefs are real states with content).

**Theories of what they are.**

| Theory | What a belief is | Problem |
|---|---|---|
| Representationalism (Fodor) | A stored sentence-like state in a "language of thought" | Does not obviously fit how brains work |
| Functionalism | Whatever state plays the belief role | Hard to capture felt experience |
| Dispositionalism (Ryle, Schwitzgebel) | A tendency to act and speak in certain ways | Gives little to say about the inner cause |
| Interpretationism (Dennett, Davidson) | Beliefs are what a good interpreter attributes to a system | Is the attribution fact or convenience? |

**The intentional stance.** Dennett (1987) proposed three ways to predict a system: the physical stance (use its physics), the design stance (use what it was built for) and the intentional stance (treat it as having beliefs and desires and assume it is rational). The third works for chess programs and thermostats alike, so it does not by itself show that they have beliefs.

**Measuring them.** Psychologists test **theory of mind**: the ability to attribute false beliefs to others. In the classic false-belief task, a child sees a character put a toy in a box and leave; another character moves it. Asked where the first will look, children from about age four to five say the box, where she believes it is, and not where it really is. Younger children tend to say the true location.

**Where AI meets it.** People describe language models and agents as knowing, wanting or intending ([[language-model]]). This is the intentional stance, and it is useful for prediction. Whether the models have beliefs, in the sense of internal states with content that guide their outputs, is an empirical and philosophical question. Researchers test models with false-belief tasks and read internal states with [[interpretability]] tools. The analogy to people is loose: a model's "belief" can change with the wording of a prompt in ways a person's would not.

?? What does the intentional stance involve?
- Measuring a system's electrical activity.
- *Predicting a system by treating it as having beliefs and desires and acting rationally.
- Reading its source code.
- Ignoring what the system does.
>> It is a strategy of explanation, and it can be used on a system whether or not the system has real mental states.

## 5
**Open problems in the field.** There is no consensus on what beliefs are, or whether the folk picture of separate beliefs and desires carries over to what happens in the brain. Philosophers also disagree about how content gets into a mental state: how a pattern in matter comes to be about something.

**Landmark works.**

- Heider and Simmel (1944) showed how readily people attribute mental states to moving shapes.
- Premack and Woodruff (1978) asked whether a chimpanzee has a theory of mind, which began the modern study of mental-state attribution.
- Wimmer and Perner (1983) developed the false-belief task and used it to study when children come to grasp that other people can hold beliefs that are false.
- Dennett (1987) set out the intentional stance, and in later work defended the view that beliefs are real patterns in behaviour.

**Where it meets AI.** Tests of theory of mind in language models gave mixed results. Some studies reported that large models pass false-belief tasks at the level of young children; others found that small changes to the wording made them fail, suggesting the success rests on surface patterns. Whether the models represent other minds or only produce text that matches stories about them is debated. A second question is practical: people treat systems that talk as having minds and may trust them too much or feel misled when they learn otherwise.

**Still unknown.** Whether mental states are real structures in brains and machines or useful ways of describing patterns; and what would count as evidence for either.

?? What does the false-belief task test?
- Whether a child can count.
- *Whether a child understands that another person can hold a belief that is not true.
- Whether a child remembers a toy.
- Whether a child can lie.
>> Passing it means predicting someone's action from what they believe, not from what is really the case.

@@ metaphor
say: A metaphor describes one thing in terms of another and shapes how we think about it.
mixup: Metaphor is not just decoration added to plain speech. Many everyday expressions are metaphors that we no longer notice, and some researchers argue they guide how we reason, though how strongly is disputed.
real: In 1980 the linguist George Lakoff and the philosopher Mark Johnson published "Metaphors We Live By". Their examples were ordinary phrases such as "you're wasting my time" and "I've spent an hour on this", which treat time as money, and "he attacked my argument" and "I defended my position", which treat argument as war. They proposed that such talk reveals systematic metaphors in the way we think, not just in the way we write poems.

## 1
"Time is running out." "She has a heart of stone." "The team is on fire."

None of these is literally true. Time has no legs. A heart is not made of rock. The team is not burning. Yet you understood each of them straight away, and each tells you something that a plain sentence would not say as well.

A **metaphor** talks about one thing as if it were another. It borrows what you know about the second thing to help you see the first. "Stone" brings hardness, coldness and not feeling anything, and you carry those across to the person.

We use them all day without noticing, because many have become part of everyday speech.

?? What does "she has a heart of stone" do?
- It states a medical fact.
- *It describes a person by borrowing the qualities of stone, such as hardness and coldness.
- It means her heart is heavy.
- It is a mistake in grammar.
>> The metaphor carries qualities from one thing to another.

## 2
A **metaphor** describes one thing (the **target**) in terms of another (the **source**). It differs from a simile, which says "like" or "as": "her heart is like stone".

**How it works.** Some of what we know about the source is carried to the target. In "time is money", ideas about money (it can be spent, saved, wasted, invested) are carried to time. It is a selective borrowing: nobody thinks time can be put in a bank.

**Two views of what metaphor is.**

- **Decoration**: metaphor is a figure of speech that adds colour to ideas that could be said plainly.
- **Cognitive view** (Lakoff and Johnson): metaphors are patterns in thought. We understand abstract ideas, such as time, argument or love, partly by mapping them from physical experience (journey, war, warmth).

The truth is probably between them. Metaphors can shape how we reason, but the strength of that effect is debated, and plain statements remain possible.

**Why it matters.** Teachers explain atoms as solar systems and electricity as water in pipes. Ads sell products by tying them to feelings. Politicians frame issues ("a flood of immigrants", "tax relief"). Each frame highlights some features and hides others.

**How to think about it.** Understanding a metaphor needs two things: literal meaning ([[semantics]]), and knowledge of how concepts are organised so structure can be carried across ([[concepts-categories]]). A reader first notices the literal reading fails or is odd, and then looks for the nearest sensible mapping. That is why a metaphor is a test of language understanding, for people and for machines.

?? What is the difference between a metaphor and a simile?
- A simile is always false and a metaphor is always true.
- *A simile says one thing is like another; a metaphor describes it as the other thing.
- They are the same.
- Metaphors only appear in poems.
>> The simile keeps the comparison open with "like" or "as"; the metaphor puts the source in the place of the target.

## 3
**Mapping a metaphor by hand.** Take ARGUMENT IS WAR. List what carries over.

| Source: war | Target: argument | Example phrase |
|---|---|---|
| Opponent | The person disagreeing | "She is my opponent" |
| Attack | Criticising a claim | "He attacked my argument" |
| Defend a position | Support a claim | "I defended my point" |
| Win or lose | Persuade or fail | "You shot down my idea" |
| Retreat | Give way on a point | "I had to back down" |

Now see what the mapping hides. A war has a winner and a loser. Arguments can also be a shared search for the truth, where both people gain. The war frame does not give a place for "we both learned something".

**Try another frame.** Say ARGUMENT IS DANCE: partners, balance, steps that respond to each other. The same dispute now seems to be about cooperating and timing. The facts have not changed, but the way you picture it has.

**A classic experiment.** Thibodeau and Boroditsky (2011) gave people a report about rising crime in a city. Some read that crime was a "beast" preying on the town, others that it was a "virus" infecting it. Those who read "beast" tended to favour harsher policing; those who read "virus" favoured reform. Later attempts to repeat such effects have been mixed, so the finding should be seen as suggestive rather than settled.

?? In ARGUMENT IS WAR, what does the metaphor hide?
- That arguments have two sides.
- *That an argument can be a shared effort where both people gain.
- That people speak in arguments.
- That wars involve weapons.
>> A metaphor highlights some features and leaves others out, here the cooperative side of argument.

## 4
**Under the hood (specialist).**

**Conceptual metaphor theory.** Lakoff and Johnson proposed that metaphors are mappings between whole domains, written TARGET IS SOURCE. Many rest on bodily experience: MORE IS UP ("prices rose"), KNOWING IS SEEING ("I see what you mean"), AFFECTION IS WARMTH. Supporters point to the same mappings in many languages, and to gesture: people gesture the future as ahead or behind depending on their language's metaphor.

**Rival accounts.**

| Account | Claim |
|---|---|
| Conceptual metaphor | Metaphors are stored mappings in thought |
| Relevance theory (Sperber and Wilson) | Metaphor is ordinary inference, a loose use of a word to get at an idea |
| Categorisation view (Glucksberg) | "My lawyer is a shark" puts the lawyer in the category of things that are predatory |
| Career of metaphor (Bowdle and Gentner) | New metaphors are compared; with use they become categories |

**Evidence and its limits.** Priming studies show that metaphors can affect judgements. But replication has been uneven and effects are often small. Corpus work (such as the Pragglejaz method for finding metaphorical words) shows metaphor is frequent in real text, with a large share of words in news and academic writing used metaphorically.

**Where AI meets it.** Language models must handle metaphor. They learn from huge amounts of text in which metaphor is everywhere, and [[embedding|embeddings]] place words used metaphorically near their sources, so "warm" for friendliness sits near "warm" for temperature. Tests of figurative language show models do well on common metaphors and worse on novel ones or ones needing world knowledge. The match with the human account is loose: a model learns from patterns in text, not from bodily experience, which conceptual metaphor theory treats as the basis. Whether that matters is an open question. Metaphors also shape how people talk about AI itself ("learning", "thinking", "hallucination") and so how they trust it ([[hallucination]]).

?? What does Glucksberg's categorisation view say "My lawyer is a shark" does?
- Compares the lawyer to a fish in a list.
- *Places the lawyer in a category of aggressive, predatory things for which shark is a standard example.
- Says the lawyer lives in water.
- Replaces the lawyer with a shark.
>> The word names a category through a typical member, and the lawyer is put in that category.

## 5
**Open problems in the field.** How much metaphors shape thought, and how much they only reflect it, is unresolved. So is how new metaphors are understood, and whether the bodily basis proposed by conceptual metaphor theory is needed.

**Landmark works.**

- Lakoff and Johnson (1980) argued that metaphors organise everyday thought.
- Gibbs (1994) and others tested whether people understand metaphors quickly and automatically, finding that they often process figurative meaning without first rejecting the literal one.
- Thibodeau and Boroditsky (2011) reported effects of framing on policy views; later work has found the effect smaller and less consistent than first reported.
- Casasanto and Boroditsky (2008) found that people's judgements of duration were influenced by how far a line had travelled, but not the reverse, which was read as support for space-to-time mappings.

**Where it meets AI.** Researchers ask whether models understand metaphors or only reproduce typical uses. Benchmarks of figurative language are useful, but a model may succeed by having seen similar phrases. A second thread studies the metaphors used about AI. Calling a language model a "stochastic parrot" or a "brain" frames what people expect from it, and critics argue that anthropomorphic words lead the public to overestimate what systems understand.

**Still unknown.** Whether metaphors are the basis of abstract thought or a tool built on top of it, and whether a system without a body can grasp metaphors in the same way people do.

?? Why should the framing results about "beast" and "virus" be read with care?
- The experiment used no people.
- *Later attempts to repeat such effects have given mixed results.
- Metaphors cannot be studied.
- The study was about animals.
>> Many framing effects have proved smaller or less consistent when tested again.

@@ mind-body
say: This asks how mental life, such as thinking and feeling, relates to the physical brain.
mixup: Showing that mental activity goes along with brain activity does not answer the problem. The question is whether mind and brain are the same thing, whether one produces the other, or whether they are two things, and a brain scan fits more than one of these.
real: In September 1848 a railway foreman named Phineas Gage was packing explosive powder into a rock when it went off and drove an iron rod through the front of his head. He survived and could walk and talk, but people who knew him reported that his personality changed. The case became a famous example of the dependence of character on the brain, though later work shows that the accounts of his change were exaggerated and that he recovered much of his ability to work.

## 1
You are reading this sentence. Somewhere in your head, nerve cells are firing. But you do not experience nerve cells. You experience words, meaning and perhaps a thought about your lunch.

A surgeon could open your skull and find grey tissue, blood vessels and electricity. There is no thought to be seen, no taste of lunch, no feeling of being you. And yet when the brain is damaged, thoughts and feelings change. When the brain is switched off by anaesthetic, experience stops.

How can a lump of tissue produce thoughts and feelings? Or is that the wrong way to put it? This is the **mind-body problem**. It is one of the oldest puzzles in philosophy, and it is still open.

?? What does the mind-body problem ask?
- Whether people have brains.
- *How mental life relates to the physical body, especially the brain.
- Why we sleep.
- How big the brain is.
>> The puzzle is how thoughts and feelings fit with the physical stuff of the brain.

## 2
The **mind-body problem** asks what the relation is between the mental (thoughts, feelings, experiences) and the physical (brains, bodies, matter).

Facts that any answer must fit:

- **Mind depends on brain**: injury, drugs, sleep and disease change the mind.
- **Mind seems different from matter**: a pain feels like something; a pattern of neurons does not, as described from outside.
- **Mind and body seem to affect each other**: a wish moves an arm; a bruise hurts ([[mental-causation]]).

Main answers:

- **Dualism**: mind and body are two kinds of thing ([[dualism]]).
- **Physicalism**: the mind is physical, perhaps the same as brain activity ([[physicalism]]).
- **Functionalism**: a mind is whatever does the job of a mind, so it could be realised in different materials ([[functionalism]]).
- **Idealism**: only minds, and their ideas, are real.

**How to think about it.** The puzzle is sharpest for conscious experience ([[consciousness]], [[qualia]]). We can explain how the brain recognises a face or steers a hand; it is much harder to say why any of this is accompanied by a feeling. It also leads to the question of what [[mental-states]] are.

?? Which view says mind is whatever plays the right functional role, whatever it is made of?
- Idealism.
- *Functionalism.
- Dualism.
- Behaviourism.
>> Functionalists define a mind by what it does, so the same mind could in principle run on different hardware.

## 3
**Correlation is not an answer.** Brain scans show that when you look at a face, a region of the brain becomes active. Does this settle the problem?

Take the same scan and three readers:

| Reader | How they read the scan |
|---|---|
| Physicalist | The brain activity is the seeing; they are one thing described two ways |
| Dualist | The activity causes, or goes with, a separate seeing in the mind |
| Functionalist | The activity is a state that plays the role of seeing in a larger system |

All three accept the same data. The scan cannot decide, because each reading predicts the same correlation. That is why the problem is philosophical as well as scientific.

**Descartes' argument, laid out (a famous case for dualism).**

1. I can doubt that I have a body, but I cannot doubt that I am thinking.
2. So what I am (a thinking thing) has a property my body lacks (indubitability).
3. If two things differ in a property, they are not the same thing.
4. So I am not my body.

**Where it is attacked.** Premise 3 fails for what you know about: Lois Lane knows that Superman can fly but does not know that Clark Kent can, yet they are one man. Being doubted is a fact about the thinker, not about the thing. So the argument does not show that mind and body are different things, and it needs help.

**A thought experiment on the other side.** Replace one neuron in your brain with a silicon copy that does the same job. Then another. Many functionalists say your experience would continue unchanged, so what matters is organisation. Critics say the experience could fade without the behaviour changing.

?? Why can the same brain scan fit physicalism and dualism?
- The scan is blurry.
- *Both views predict that brain activity goes along with mental activity, so the scan does not separate them.
- Dualists do not use scans.
- Physicalists deny the scan is real.
>> The data is a correlation, and each theory has its own story about what the correlation means.

## 4
**Under the hood (specialist).**

**Concepts used to state the problem.**

- **Supervenience**: mental properties supervene on physical ones if no two beings can differ mentally without differing physically. It captures dependence without saying what the dependence is.
- **Multiple realisability**: Putnam (1967) argued that the same mental state, such as pain, could be realised in humans, octopuses or machines with different physical makeup, which weakens the simple identification of pain with a type of brain state.
- **Explanatory gap**: Levine (1983) argued that even if pain is a brain state, we cannot see why this state should feel as it does.
- **Hard problem**: Chalmers (1995) separated explaining brain functions (easy) from explaining why there is experience at all (hard).

**Famous arguments about the gap.**

| Argument | Claim | Reply |
|---|---|---|
| What it is like to be a bat (Nagel, 1974) | Facts about experience are available only from a point of view | Facts need not be exhausted by the objective view |
| Mary's room (Jackson, 1982) | A scientist who knows all physical facts about colour but has lived in black and white learns something new on seeing red | She gains an ability, not a fact; or she learns an old fact in a new way |
| Zombies (Chalmers) | A being physically like us but without experience is conceivable | Conceivable does not mean possible |

**Science.** Researchers look for neural correlates of consciousness by comparing what the brain does when a stimulus is consciously seen versus not (for example in binocular rivalry, where the two eyes see different images and awareness switches between them). Correlates are found, but a theory of why they give rise to experience is not.

**Where AI meets it.** Functionalism makes the problem relevant to machines: if mind is organisation, a machine with the right organisation could have one ([[machine-minds]]). Neural networks were inspired by brains, but the link is loose: artificial units are far simpler than neurons and are trained in ways brains are not known to use. The mind-body question is not answered by building such systems. What AI does do is supply working models of functions, such as recognising images or using language, which sharpen the question of what, if anything, remains to explain beyond function.

?? What did Putnam's multiple realisability argue?
- That pain does not exist.
- *That the same mental state could be realised in physically different systems.
- That brains cannot be studied.
- That all minds are alike.
>> If many different physical systems can have pain, pain is not simply one fixed kind of brain state.

## 5
**Open problems in the field.** There is no agreed account of why some physical systems have experience. The main rivals, physicalism, dualism and views that treat experience as basic, each face serious objections. A newer set of questions asks whether the problem is badly posed.

**Landmark works.**

- Descartes' correspondence with Elisabeth (1643) set the problem of how two kinds of thing could interact.
- Nagel (1974) argued that the subjective character of experience resists objective description.
- Chalmers (1995) named the hard problem and sparked a lasting debate; critics such as Dennett argue that it rests on an illusion about what needs explaining.
- The Cogitate Consortium's "adversarial collaboration" between rival theories (first results in 2023, peer-reviewed in Nature in 2025) tested predictions of global workspace theory and integrated information theory against each other. The results challenged parts of both theories and did not settle the dispute.

**Where it meets AI.** Whether artificial systems can be conscious is a test case: if functionalism is right, the answer may be yes; if experience depends on biology, no. Researchers also ask whether AI can serve as a tool, for example to model brain activity, but an accurate model of the brain's function does not by itself show what produces experience.

**Still unknown.** Whether consciousness can be explained in physical terms, whether it needs a new kind of explanation, and whether the question can be settled by evidence.

?? What did the adversarial collaboration testing two consciousness theories find?
- That one theory had been proved right.
- *That the results challenged parts of both theories tested, and the debate continued.
- That consciousness does not exist.
- That brains are not needed.
>> The tests were designed to separate the theories, but the outcome left the question open.

@@ models-idealisation
say: A scientific model leaves out detail on purpose so that something can be understood or predicted.
mixup: A model is not a weaker copy of reality that scientists hope to replace with the complete truth. Leaving things out is the point, and a model can be useful for one purpose and misleading for another.
real: In 1931 Harry Beck, an engineering draughtsman who had worked for the London Underground, drew a new map of the Tube, which was first published in 1933. He threw away accurate geography: lines ran only horizontally, vertically or at 45 degrees, and true distances were ignored, with the River Thames kept only as a simple guide. The railway's publicity department at first rejected it as too radical, but passengers found it far easier to use, and maps of metro systems around the world now follow its style. It is a model that is useful because it is wrong about distance.

## 1
Think of a map of the Underground. It does not show where the tunnels really bend or how far apart the stations are. A station that looks close on the map may be a long walk above ground.

Is the map bad? No. If you want to know how to get from A to B, you only need to know which stations connect and where to change. The extra detail would clutter the picture and make it harder to use.

A **model** in science is like this map. It is a simplified picture, built on purpose, that keeps what matters for a question and leaves out the rest. Scientists know it is not the whole truth. They use it because it helps them see.

?? Why is the Tube map useful although it gets distances wrong?
- It was drawn carelessly.
- *It keeps what travellers need, the connections, and drops detail that would only confuse.
- It shows all the streets.
- It is drawn to scale.
>> A model is useful by omission: it shows the part of the world that matters for the question asked.

## 2
A **model** is a simplified representation of a system, used to explain or predict. **Idealisation** is a deliberate departure from the truth in a model, for example by ignoring friction or treating a population as uniform.

**Kinds of simplification.**

- **Omission**: leaving out some factors (air resistance in a falling-stone model).
- **Abstraction**: describing only certain properties (planets as points with mass).
- **Distortion**: assuming something known to be false but convenient (a gas made of perfectly hard, tiny balls).

**Why use false models?**

- **Tractability**: the full system may be too complex to compute.
- **Understanding**: a simple model shows which factors drive the result.
- **Prediction**: a good simple model can be more accurate than a complicated one that is badly constrained.

**How to think about it.** Ask three questions of any model: *What does it leave out? What is it for? How would I know when it fails?* Models are a main route by which science explains the world ([[scientific-explanation]]), and they are built, tested and revised as part of the [[scientific-method]]. They appear in weather maps, traffic simulations and economics, and in machine learning, where a [[model]] is also a deliberate simplification of data.

**What it is not.** A model is not a lie. It claims to be right in certain respects, for certain purposes, to a certain degree.

?? Which is an idealisation?
- A photograph of a bridge.
- *Treating a stone as falling in empty space with no air resistance.
- Measuring the length of a table.
- Counting students in a class.
>> It is a known departure from reality made to keep the problem manageable.

## 3
**A worked idealisation: the ideal gas.** The model treats gas molecules as tiny points that do not attract each other. It gives

$$PV = nRT$$

with $R = 8.314\ \text{J mol}^{-1}\text{K}^{-1}$.

**Question.** What volume does 1 mole of gas occupy at 273.15 K (0 °C) and 101,325 Pa (standard atmospheric pressure)?

$$V = \frac{nRT}{P} = \frac{1 \times 8.314 \times 273.15}{101325} \approx 0.02241\ \text{m}^3 \approx 22.4\ \text{litres}$$

Real gases are close. Measured molar volumes of common gases at these conditions cluster around 22.4 litres, with easily liquefied gases such as ammonia lower, at about 22.1 litres.

**Where the idealisation fails.** Squeeze the gas to high pressure or cool it near its boiling point, and the molecules' size and attraction start to matter. Carbon dioxide at 50 atmospheres and room temperature departs by a large margin from the formula's prediction. So the model is good in a certain range and poor outside it.

**Make the model less false.** Van der Waals (1873) added two corrections, a volume the molecules take up and an attraction between them:

$$\left(P + \frac{a n^2}{V^2}\right)(V - nb) = nRT$$

It fits real gases better and even predicts condensation to liquid. The price is a model with more parts, and it is still an idealisation.

?? In which situation does the ideal gas model work worst?
- Air at room temperature and normal pressure.
- *A gas at very high pressure or close to turning into a liquid.
- A gas in a large, open room.
- Any gas at all.
>> At high pressure or low temperature, the molecules' size and attraction can no longer be ignored.

## 4
**Under the hood (specialist).**

**Types of model.** Philosophers of science distinguish physical models (scale models, wave tanks), mathematical models (equations), computational models (simulations), and conceptual ones (the Bohr atom).

**Kinds of idealisation (Weisberg, 2007).**

- **Galilean**: simplify to make the problem tractable, intending to add detail back later when computing power or knowledge allows.
- **Minimalist**: keep only the core causal factors that make a difference to the phenomenon, and say that is all that is needed to explain it.
- **Multiple-models**: build several models, each with different assumptions, and use them together, because no single model does everything.

**Examples of the multiple-models approach.** Climate scientists run many models whose differences reveal the uncertainty. Ecologists use Lotka-Volterra predator-prey equations, which are far simpler than any real ecosystem and yet reproduce its cycles in structure.

**Fit versus truth.** Box put it in a well-known line, which appears in full in Box and Draper (1987), and in its first half in his 1976 paper: all models are wrong, but some are useful. The statistician's task is to find the simplest model that is adequate, and to ask how wrong it is where it matters. A model can fit past data well and still fail on new cases ([[overfitting]]).

**Validation.** Common practice: compare the model's predictions with data it was not fitted to, test sensitivity to its assumptions, and check that the model reproduces known behaviour in extreme cases.

**Where AI meets it.** A machine-learning [[model]] is also a simplification, a function fitted to examples. The same questions apply: what does it leave out, and when does it fail? The connection is direct in one way: [[overfitting]] is the case of a model fitting its past data too closely. It is looser in another: scientific models are usually built to be understood, while a neural network is built to predict and may be hard to interpret ([[interpretability]]). Scientists also use machine learning as a way to build models, as with learned weather forecasting, which raises the question of whether a model that predicts well but is opaque explains anything.

?? What did Box mean by "all models are wrong, but some are useful"?
- That scientists should stop modelling.
- *That every model simplifies and departs from reality, so the test is whether it serves its purpose.
- That wrong models should be used the most.
- That useful models are always true.
>> Usefulness, not perfect truth, is the standard by which a model is judged.

## 5
**Open problems in the field.** Philosophers ask how a model that is false can explain anything. Some say the explanation lies in what the model gets right (its structure or its causal core); others that explanation can be loosely true. Another open question is how to judge when idealisations are harmless and when they distort results.

**Landmark works.**

- Cartwright (1983) argued that the laws of physics, applied to the real world, are often false as literal descriptions and are true only of idealised models.
- Weisberg (2007) classified three types of idealisation and the aims behind them.
- Potochnik (2017) argued that idealisation is central to scientific understanding: different models serve different purposes, so there is no single complete picture to aim for.

**Where it meets AI.** Learned models can outperform hand-built ones at prediction, for example in weather forecasting and protein structure, without offering the kind of understanding that classical models do. This raises the question of whether science needs models people can grasp, or only models that work. A second thread is that scientists now use simulations, which are themselves idealised, to train AI systems, so errors in the model can pass into what the AI learns.

**Still unknown.** How to measure how far a model's idealisations matter for a given aim, and what explanation means when the best predictive model is a black box.

?? What did Potochnik (2017) argue about idealisation?
- That it should be avoided.
- *That it is central to understanding, since different models serve different purposes and no single complete picture is the goal.
- That it is only used by beginners.
- That it makes science unreliable.
>> On this view, leaving things out is part of how scientists understand complex systems.

@@ moral-intuitions
say: We often feel strongly that an act is wrong before we have a reason, and we ask how far to trust that feeling.
mixup: An intuition is not the same as a sound judgement. Strong feelings have been evidence in ethics and have also backed prejudice, so the question is when to trust them, not whether to listen.
real: In 2001 the psychologist Jonathan Haidt published a paper arguing that moral judgement is usually driven by quick feeling, with reasons added afterwards. In his studies, people were given a story about two adult siblings who, once, had safe and private sex that both chose and neither regretted. Most people said at once that it was wrong, and when asked why, offered reasons (harm, risk of a child) that the story had ruled out, and some then said they simply could not explain it. Haidt called this moral dumbfounding.

## 1
Someone describes an act and you recoil. Before you can say why, you know it was wrong. If you are asked to explain, you may find your reasons run out. "It's just wrong."

Now think of a time that gut feeling was right: you sensed something was unfair, and later you worked out exactly why. And think of a time it was wrong: people in the past felt sure that some groups of people were lesser, and felt disgust at things that harmed nobody.

These sudden feelings about right and wrong are **moral intuitions**. They are where moral thinking often starts. The hard question is how far to trust them.

?? What is a moral intuition?
- A rule written in a law book.
- *A strong, quick sense that something is right or wrong, before any stated reason.
- A careful argument about ethics.
- A fact about history.
>> It is the immediate feeling or judgement that arrives before reasoning.

## 2
A **moral intuition** is an immediate, confident sense that an act is right or wrong, which arrives without a worked-out argument.

Two jobs they do.

- **In psychology**: they describe how people actually judge. Evidence suggests quick, emotional responses often come first, and reasoning often follows to justify them ([[moral-judgement]]).
- **In philosophy**: they work as evidence. A theory of ethics that says it is fine to punish an innocent person to please a crowd runs against strong intuition, and that counts against the theory.

**Why trust them?**

- They bundle experience and upbringing, and often get quick answers right.
- Without any starting points, no moral argument could begin.

**Why doubt them?**

- They can come from bias, self-interest, disgust, or the customs of one's time.
- They can disagree between people and between cultures.
- They can be shifted by wording and context.

**How to think about it.** Treat them as evidence to weigh, not as verdicts. Philosophers test principles against strong cases, and cases against principles, and adjust both until they fit together ([[reflective-equilibrium]]). The idea that a feeling can be strong and still mistaken is why [[right-wrong]] needs argument and not only feeling.

?? Why might a philosopher count an intuition as evidence but not final proof?
- Because intuitions are always wrong.
- *Because they carry weight but can be shaped by bias and custom, so they have to be weighed against other considerations.
- Because philosophers do not have feelings.
- Because intuitions cannot be explained.
>> Evidence can be strong and still be overturned when better reasons appear.

## 3
**The trolley cases, step by step.** Philippa Foot (1967) and Judith Jarvis Thomson (1976) built a pair of cases that are now standard.

| Case | What you do | Result |
|---|---|---|
| Switch | A runaway trolley will kill five people. You can pull a lever to divert it onto a side track where it will kill one | 1 dies instead of 5 |
| Footbridge | Same trolley. You can push a large stranger off a bridge in front of it, which will stop it | 1 dies instead of 5 |

By the numbers the cases are the same: one life for five. Yet in many surveys, a large majority say it is permissible to pull the lever, and most say it is wrong to push the stranger.

**Using it as a test.**

1. Strict counting of lives (a simple consequentialism) says both are right.
2. Many people's intuitions say the first is fine and the second is not.
3. So either the intuition tracks something real (for example, a difference between using a person as a means and merely causing a death as a side effect), or it is an unreliable response (for example, the pull of a hands-on, violent act).

**Reading the options.** If you decide intuition tracks something real, your theory must be able to state that difference. If you decide it is an error, you need to explain why the error arises. Psychologists such as Greene proposed that the footbridge case triggers a strong emotional response that the lever case does not. This is a hypothesis about where the intuition comes from; it does not settle whether the intuition is right.

?? What makes the trolley pair useful as a test of moral theories?
- It shows that pulling levers is dangerous.
- *The numbers are the same but intuitions differ, so a theory must explain the difference or explain it away.
- It proves that people are consistent.
- It shows that numbers do not matter in ethics.
>> Holding the outcome fixed isolates what else is driving the judgement.

## 4
**Under the hood (specialist).**

**Dual-process accounts.** Greene and colleagues (2001) scanned people's brains while they judged moral dilemmas. Personal, hands-on dilemmas like the footbridge case produced more activity in areas linked to emotion; impersonal ones more in areas linked to reasoning. Greene argued that quick emotional responses support rule-like (deontological) judgements and slower reasoning supports outcome-based ones. This interpretation is disputed: critics note that the dilemmas differ in many ways, that deontological judgement can also involve reasoning, and that brain activity does not show which process is right.

**Social intuitionism.** Haidt (2001) held that moral judgement is mostly intuitive, with reasoning serving to justify and persuade. Reasoning can still change minds, mainly through conversation with others. Critics say he underrates the role of reasoning, and some of the dumbfounding results depend on the details of the stories.

**Philosophical methods.**

- **Reflective equilibrium** (Rawls, 1971): adjust principles and judgements until they cohere. Wide reflective equilibrium also brings in background theories ([[reflective-equilibrium]]).
- **Intuitionism**: some philosophers (for example Ross, early 20th century) hold that some moral truths are known directly, as self-evident.
- **Debunking arguments**: if we can explain why we have an intuition by evolution or culture without needing it to be true, it loses weight (Street, 2006; Joyce, 2006). Replies note that this argument seems to threaten all moral views, including the debunker's own.

**Reliability worries.** Studies of the trolley problem found that judgements can shift with the order of cases and the wording, and that philosophers are not clearly more consistent than others. Cross-cultural work shows variation in responses, though the broad contrast between switch and footbridge appears in many places.

**Where AI meets it.** Training assistants from human feedback ([[rlhf]]) collects human judgements, including quick moral reactions, and uses them to shape behaviour. The intuitions of raters then become the training signal, with their biases and cultural patterns. The link to philosophy is real: designers face the question of whose intuitions to weigh and how, and [[alignment]] research draws on methods like reflective equilibrium. The match is loose, because a rating is not the same as a considered judgement.

?? What does a debunking argument claim?
- That intuitions are always true.
- *That if an intuition can be fully explained without its being true, it gives us less reason to trust it.
- That nobody has intuitions.
- That reasoning is never reliable.
>> The argument targets the link between having the intuition and the intuition being correct.

## 5
**Open problems in the field.** There is no agreement on how much weight intuitions deserve, or on a way to tell reliable from unreliable ones. Whether findings about the psychology of moral judgement have any force for what is actually right is itself contested.

**Landmark works.**

- Rawls (1971) used reflective equilibrium as a method for building a theory of justice.
- Haidt (2001) argued that moral judgements are mostly intuitive and rationalised afterwards.
- Greene and colleagues (2001) linked different kinds of moral judgement to different brain activity, beginning the neuroscience of moral dilemmas.
- Awad and colleagues (2018) ran the Moral Machine experiment, gathering millions of decisions from people in many countries about whom a self-driving car should spare, and found differences between regions of the world as well as shared preferences, such as sparing more lives and younger ones.

**Where it meets AI.** The Moral Machine showed that crowd intuitions vary by culture, which raises the question of whether a system's values should reflect a majority, a region or a considered view. Critics also point out that surveys of gut reactions to unlikely dilemmas are a poor guide to how real systems should be built. Another open question is whether models trained on human text have absorbed human moral intuitions, including biases, and how far they reproduce them.

**Still unknown.** Which intuitions, if any, carry real evidence about right and wrong, and whether any method can sort them without already assuming a moral view.

?? What did the Moral Machine experiment collect?
- Only the opinions of philosophers.
- *Millions of choices from people in many countries about how a self-driving car should act in unavoidable crashes.
- The behaviour of real self-driving cars.
- A list of traffic laws.
>> It gathered large-scale human responses, and showed both shared preferences and differences by region.

@@ moral-motivation
say: This asks what reason a person has to do what is right when it costs them.
mixup: Knowing what is right is not the same as having a reason to do it. The question is whether being moral is in your interest, or required by reason, or whether some people may have no reason at all.
real: In Plato's Republic (written around 375 BC), Glaucon tells the story of the Ring of Gyges. A shepherd finds a ring that makes him invisible. He uses it to seduce the queen, kill the king and take the throne. Glaucon asks whether anyone, given such a ring and sure never to be caught, would stay just. The rest of the book is Socrates' attempt to show that justice is good for the person who has it, whatever others know.

## 1
You find a wallet with a lot of money and an address inside. No one saw you pick it up. No one will ever know if you keep it. Returning it will cost you a trip across town and the money you could have had.

Why return it?

You might say: because it is right. But the question is sharper than that: why should *being right* matter to you, when it costs you and nobody will find out? Some people answer that it makes them feel good. Others that it is who they want to be. Others say that it is a rule, and reasons run out there.

This is the question of **moral motivation**: what reason does a person have to do what is right when it is costly?

?? What is moral motivation about?
- Which laws are best.
- *What reason a person has to do right when doing right costs them.
- How to find lost wallets.
- Whether wallets belong to people.
>> The puzzle is about the link between knowing what is right and having a reason to do it.

## 2
**Moral motivation** concerns why moral considerations move us to act. It has two questions that sound alike.

- **A psychological question**: what actually motivates people to be moral? (Sympathy, guilt, fear of punishment, wanting a good reputation, love of principle.)
- **A rational question**: is there a reason to be moral that applies to everyone, even those who do not care? Philosophers call this the question of whether morality gives **reasons that do not depend on what you happen to want**.

**Main answers.**

- **It pays** (long-run self-interest): being honest and fair builds trust and a good life. Plato and many later thinkers argued that a just person is happier.
- **Reason requires it** (Kant): a rational agent cannot consistently will actions that treat others as mere tools, so moral demands are demands of reason.
- **Sentiment moves us** (Hume): reason alone cannot move us to act; sympathy and feeling do, so the answer is in human nature.
- **It does not always pay**: some people, the "amoralist", may have no reason at all, and morality works only because most people care or are made to.

**Where you meet it.** Companies and laws use rewards, penalties and reputation to give people reasons to act well ([[incentives]]), because goodwill alone does not always hold. They treat the question as practical: if goodness does not pay by itself, make it pay.

**How to think about it.** It is the follow-up to the question of what is right ([[right-wrong]]). Knowing the answer to the first does not automatically answer the second.

?? Which is a rational question about moral motivation, not a psychological one?
- Do people feel guilty after lying?
- *Is there a reason to be moral that applies even to someone who does not care about it?
- Do people give more when watched?
- Does fear of prison reduce crime?
>> The rational question asks about reasons that hold whatever the person feels or wants.

## 3
**Glaucon's challenge as an argument.**

1. People are just only because they fear punishment or lose reputation.
2. With the ring, there would be no punishment and no reputation loss.
3. So with the ring, no one would have a reason to be just.
4. So justice is a cost we accept for protection, not something good in itself.

Socrates rejects premise 1 and argues that justice is a healthy order in the soul, which is good for its owner whatever others know. Critics ask whether this really shows that the just person is better off in every case.

**A tiny payoff table.** Suppose cheating gains you 10. If you are caught, you lose 30. The chance of being caught is $p$.

| Chance of being caught | Expected gain from cheating |
|---|---|
| $p = 0$ (the ring) | $10$ |
| $p = 0.2$ | $10 - 0.2 \times 30 = 4$ |
| $p = 0.4$ | $10 - 0.4 \times 30 = -2$ |

Cheating stops paying once $p$ passes $1/3$, since $10 = 30p$ gives $p = 1/3$.

**What this shows.** Incentives can make honesty pay in the long run, for people who care only about gain. It also shows the limit: when $p$ is near zero, as it is for the ring, a purely selfish person has no reason to hold back. If you think people should be honest in that case too, you need another source of motivation, such as conscience or commitment.

?? In the table, when does cheating stop paying?
- When the chance of being caught passes 1 in 10.
- *When the chance of being caught passes one in three.
- Never.
- When the gain is 30.
>> Expected gain is $10 - 30p$, and it falls below zero when $p$ exceeds $1/3$.

## 4
**Under the hood (specialist).**

**Internalism and externalism.** *Motivational internalism* says that if someone really judges an act right, they are to some degree motivated to do it. *Externalism* says a person can judge it right and feel nothing. The "amoralist" or the clinically unmoved person is the test case: can someone sincerely judge, with no motivation? Evidence from patients with damage to the ventromedial prefrontal cortex is sometimes cited, since they can state moral rules and still act badly, but how to interpret this is disputed.

**Reasons internalism.** Williams (1981) argued that a reason for someone to act must connect to something in their existing motives. If so, an amoralist who truly lacks any relevant motive has no reason to be moral. Critics reply that reasons can hold whatever you want, as with a duty (Kant, Korsgaard, Parfit).

**Game-theoretic accounts.** [[game-theory]] shows how cooperation can pay when games are repeated. In an iterated prisoner's dilemma, strategies like tit-for-tat (Axelrod, 1984) did well because others could retaliate or reward. Reputation, enforcement and signalling make cooperation stable even among selfish agents. This is an explanation of why *moral behaviour exists*, which is not the same as a *reason to be moral*, since it works only where there is a chance of being observed.

**Psychological evidence.** Experiments in which people can cheat unobserved show that most cheat a little, not a lot, and are more honest when reminded of a moral standard (Mazar, Amir and Ariely, 2008). Some of the follow-up studies on moral reminders did not replicate, so the exact effect is uncertain.

**Where it meets AI.** This section is brief because the link is loose. Designing incentives for people has a counterpart in designing training signals for AI agents: a system that does well on a measure may not care about the purpose behind it ([[goodharts-law]]). But there is no clear sense in which a model "has a reason" to act well, so the philosophical question does not transfer straightforwardly.

?? What is the difference between internalism and externalism about moral motivation?
- Internalists think morality is internal to the body.
- *Internalists say sincerely judging something right brings some motivation to do it; externalists say the judgement and motivation can come apart.
- They disagree about whether morality exists.
- They disagree about whether to obey laws.
>> The dispute is about whether the link between judgement and motivation is built into the judgement.

## 5
**Open problems in the field.** There is no agreed answer to whether morality gives everyone reasons, whatever they care about. Another is whether the best explanations of moral behaviour (evolution, reputation, upbringing) leave any room for reasons that are more than useful habits.

**Landmark works.**

- Plato's Republic (about 375 BC) posed the challenge and argued that justice is good for the just person.
- Hume (1739-40) argued that reason alone cannot move us, and that moral motivation comes from sentiment.
- Williams (1981) argued that reasons for action depend on the person's existing motivations, which makes it hard to show that everyone has reason to be moral.
- Axelrod (1984) showed through tournaments that cooperative strategies can succeed among self-interested players, which made game theory a major part of the debate.

**Where it meets other fields.** Economists and lawyers rely on incentives where goodwill is not enough. Behavioural research suggests that incentives can also backfire: in a well-known study of Israeli day-care centres, Gneezy and Rustichini (2000) found that introducing a fine for late pick-ups increased lateness, plausibly because the fine turned a moral obligation into a price. The effect has been influential, though it comes from one setting.

**Where it meets AI.** As AI agents act on behalf of people, designers ask how to make systems that act well without needing someone watching, which is the ring problem in a new form: can good behaviour hold when no one is checking? That question is largely about engineering and testing, and not about whether machines have moral reasons.

**Still unknown.** Whether there are reasons to be moral that bind everyone, and if not, how far a society can rely on motivation that is only contingent.

?? What did the day-care study by Gneezy and Rustichini (2000) find?
- Fines reduced lateness to zero.
- *Introducing a fine for late pick-ups increased lateness, probably because it turned an obligation into a price.
- Parents were never late.
- The fine had no effect either way.
>> The fine seemed to replace a sense of duty with a fee, so more parents paid and were late.

@@ moral-realism
say: Realists say there are moral facts that hold whatever anyone thinks.
mixup: Realism is not the claim that we know the moral facts, or that morality is simple. It is the claim that moral statements can be true or false independently of what people believe, and a realist can be unsure about almost every particular case.
real: In 1977 the philosopher John Mackie published "Ethics: Inventing Right and Wrong", which opens with the line that there are no objective values. He gave two arguments: that people disagree about morality in ways that fit differing ways of life better than differing perceptions of fact, and that objective moral facts would be "queer", unlike anything else in the world, since they would have to be both real features of things and automatically motivating. Realists have been answering him ever since.

## 1
Think of the statement "Cruelty for fun is wrong." Now compare two other statements: "Water boils at 100 degrees at sea level" and "Chocolate is the best flavour."

The water claim is true whatever you or anyone thinks about it. The chocolate claim depends on taste. Which kind is the cruelty claim?

If you think it is like the water claim, you hold that wrongness is a fact about the world, so that even if everyone came to approve of cruelty, they would be mistaken. If you think it is like the chocolate claim, then it depends on how people feel.

**Moral realism** is the view that it is like the water claim.

?? Which statement fits moral realism?
- Right and wrong depend on what each person feels.
- *Some moral claims are true whatever anyone thinks about them.
- Morality is only about laws.
- Nobody can ever discuss morality.
>> Realists treat moral claims as capable of being true or false independently of opinion.

## 2
**Moral realism** is the view that there are moral facts, and that they do not depend on anyone's beliefs, feelings or conventions.

Two parts:

- **Cognitivism**: moral statements say something that can be true or false, they are not just expressions of feeling.
- **Independence**: some moral statements are true, and their truth does not depend on what anyone thinks.

**Why people find it attractive.**

- It fits how we speak: we argue as if there were answers, and say that slavery was wrong even when it was accepted.
- It makes sense of moral progress: it seems more than change ([[right-wrong]]).
- It makes moral disagreement a disagreement about something.

**Why people doubt it.**

- Moral facts do not appear in physics or biology. Where would they fit?
- If they exist, how do we know them?
- People disagree deeply.
- Even if moral facts exist, why would they give anyone a reason to act ([[moral-motivation]])?

**Other positions.**

- **Error theory** (Mackie): moral statements claim objectivity but nothing makes them true.
- **Expressivism**: moral statements express attitudes, not facts.
- **Constructivism**: moral truths are what comes out of a proper procedure of reasoning.
- **Relativism**: truth is relative to a culture or person ([[moral-relativism]]).

**How to think about it.** Realism makes a claim about the status of moral statements, which is a different thing from the question of which acts are right. Realists must also say how moral facts relate to ordinary facts about the world ([[is-ought]]).

?? Which view says moral statements try to state facts but none are true?
- Realism.
- Expressivism.
- *Error theory.
- Constructivism.
>> Mackie's error theory agrees that moral talk aims at objective truth and holds that the aim is never met.

## 3
**Mackie's argument from queerness, laid out.**

1. If there were objective moral facts, they would be unlike anything else in the universe: properties that are both part of how the world is and that give anyone who knows them a reason to act.
2. We would need a special way of knowing them, unlike seeing or reasoning.
3. It is more likely that moral beliefs come from upbringing and attitude than that such strange things exist.
4. So there are probably no objective moral facts.

**Replies a realist can give.**

- *Reply to 1*: other things that bind reasons are accepted without being queer. Facts about what you ought to believe given your evidence seem to give reasons too, and nobody says they are mysterious.
- *Reply to 2*: moral knowledge may work like mathematical knowledge, through reasoning and reflection on cases, not a sense organ.
- *Reply to 3*: that moral beliefs have a cause in upbringing does not show they are false. Our beliefs about arithmetic also come from upbringing.

**A test case.** Consider the claim "Slavery was wrong even when almost everyone approved of it." A realist reads this as true. A relativist reads "wrong" as meaning "against the standards of our culture", and the claim becomes that slavery was wrong by our standards and not by theirs. Many people feel that this loses something, and the realist counts that as evidence. The opponent replies that the feeling is just our own culture's standard speaking.

?? How might a realist answer the point that moral beliefs come from upbringing?
- By denying that anyone has an upbringing.
- *By saying that a belief having a cause does not make it false, just as our arithmetic beliefs also come from upbringing.
- By saying that morality is only a feeling.
- By agreeing that no moral claim is true.
>> How a belief was caused is a separate matter from whether it is true.

## 4
**Under the hood (specialist).**

**Varieties of realism.**

| Position | Claim | Main difficulty |
|---|---|---|
| Non-naturalist realism (Moore, Parfit, Enoch) | Moral facts are real and not reducible to natural facts | How do we know them, and how do they connect to the natural world? |
| Naturalist realism (Cornell realists such as Boyd, Brink) | Moral properties are natural properties, such as those that promote human flourishing | Open-question worries: can "good" be defined that way? |
| Heavy vs. minimal realism | Whether moral facts are a deep feature of reality or only claims that are properly assertible | Hard to say where the line falls |

**Key arguments.**

- **Open question argument** (Moore, 1903): for any natural definition of "good", it is still an open question whether things meeting it are good, so "good" cannot be defined that way.
- **Moral twin earth** (Horgan and Timmons): used against naturalist realism, to suggest moral words do not simply name natural properties.
- **Companions in guilt**: if moral facts are suspect for being non-natural, so are facts about logic, mathematics and reasons for belief, which we accept (Cuneo).
- **Evolutionary debunking** (Street, 2006): evolution shaped our moral sense for survival, not truth. If moral facts are independent of our attitudes, then the match between our beliefs and the facts would be a coincidence. Realists reply that survival and truth might go together, or that the argument proves too much.

**Survey data.** In a 2020 survey of professional philosophers (PhilPapers), a majority accepted or leaned toward moral realism, with a sizeable minority favouring anti-realism. Surveys show what people think, and not what is true.

**Where AI meets it.** The connection is mostly about the target of [[alignment]]. Aligning a system with human values raises the question: whose values, or values that are really good? A realist would say there is something to be right about, and a system could be wrong; an anti-realist says there is only what people want or endorse. The match is loose, since practical alignment work mostly proceeds without settling this. It does matter for the question of whether a very capable system could discover moral truths a human would reject.

?? What was Moore's open question argument meant to show?
- That morality is only opinion.
- *That "good" cannot be defined as any natural property, since it is always sensible to ask whether that natural property is good.
- That questions about morality are not allowed.
- That good things are always natural.
>> Moore argued that the question stays open for any proposed definition, so the definition misses what "good" means.

## 5
**Open problems in the field.** How could there be facts that are neither natural nor merely invented? How might we come to know them? And how can facts, if there are any, bear on what we do? These questions have no consensus answers, and the field is split. Many philosophers also ask whether the realism debate has a real answer or only different ways of speaking.

**Landmark works.**

- Moore (1903) argued that goodness is a simple property that cannot be defined by natural ones.
- Mackie (1977) set out the strongest modern challenge in his error theory.
- Street (2006) argued that evolutionary accounts of our moral beliefs are a problem for realism.
- Parfit (2011) defended a form of non-naturalist realism in "On What Matters", arguing that the main moral theories converge on the same basic principles.

**Contested ground.** Realists reply that evolution explains why we have moral beliefs at all but not whether any are right, just as it explains why we reason without showing logic to be an illusion. Anti-realists answer that moral facts, unlike logic, do no work in explaining anything. Neither side has won.

**Where it meets AI.** Whether AI systems should be built to defer to human values, to reason toward moral truth, or to follow rules is a live question in safety discussions, and it quietly assumes a position on realism. Experiments show that language models give different moral answers depending on prompts, which some read as evidence that they track no moral facts. Whether the same is true of people is, for an anti-realist, a matter of course, and for a realist, a problem to be explained.

**Still unknown.** Whether moral facts exist, how any could be known, and whether the debate can be settled by argument at all.

?? What did Parfit (2011) argue in "On What Matters"?
- That all moral theories are false.
- *That there are non-natural moral truths, and that the main moral theories converge on the same basic principles.
- That ethics is only taste.
- That moral facts are physical facts.
>> He defended a non-naturalist realism and argued that rival theories climb the same mountain.

@@ moral-relativism
say: Relativists say that what is right depends on a culture or a person, while critics say this makes criticism of any practice impossible.
mixup: Noticing that cultures disagree about right and wrong (a fact) does not by itself show that nothing is right or wrong across cultures (a claim about morality). Also, relativism is not the same as tolerance, because a relativist has no more reason to tolerate than to persecute.
real: In his Histories, written in the fifth century BC, Herodotus tells of King Darius of Persia calling in some Greeks, who burned their dead, and some Callatians, an Indian people who ate theirs. He asked each what price would make them adopt the other's custom. Both were horrified and said no price would do. Herodotus drew the conclusion that custom is king of all, and the story is often cited as an early statement of how deeply moral feeling follows what we are used to.

## 1
Visit another country and you will meet customs that surprise you. Some ways of greeting, eating, dressing or marrying differ from yours. Some are harmless differences. Others raise a harder question: when two cultures disagree about something serious, is one of them right?

One answer is that each culture has its own idea of right and wrong, and there is no neutral place to stand and judge between them. What is right *here* is right here, and what is right *there* is right there.

That is **moral relativism**. It sounds humble and fair. Its critics say it goes too far: if it is true, then nobody could say that a society that tortures children is doing anything wrong.

?? What does moral relativism claim?
- That all customs are the same.
- *That what is right depends on a culture or a person, with no standard that applies to everyone.
- That morality is a matter of law.
- That people agree about everything.
>> Relativism ties moral truth to a standpoint, such as a culture, and denies a single universal standard.

## 2
**Moral relativism** is the view that the truth of moral judgements is relative to a culture, group or person, and not absolute.

It helps to separate three claims that are often mixed.

- **Descriptive relativism**: cultures do in fact differ in their moral beliefs. This is an observation, and mostly accepted, though how deep the differences go is debated.
- **Meta-ethical relativism**: there is no single true morality, only moralities relative to a standpoint. This is the philosophical claim.
- **Normative relativism**: because of that, we ought to tolerate other cultures' practices. This is a moral claim and not a consequence of the others.

**Arguments for.**

- Disagreement: cultures differ, and no neutral way exists to settle it.
- Modesty: judging others risks arrogance and the history of imperial judgement is poor.
- Explanation: moral beliefs seem to follow upbringing.

**Arguments against.**

- It seems to make moral criticism of other societies, and moral reform in our own, meaningless ([[right-wrong]]).
- Cultures are not sealed units: they disagree internally and change.
- Disagreement does not show there is no truth: people disagree about science too.

**How to think about it.** The move from "cultures differ" to "no standard applies" is a step from a fact about what people believe to a claim about what is right, and that step is itself in question ([[is-ought]]). Where you meet it: in debates about universal human rights and about respect for other customs. Compare the opposing view in [[moral-realism]].

?? Which claim is a description, not a moral claim?
- We ought to respect every culture's customs.
- *Different cultures hold different moral beliefs.
- Cruelty is always wrong.
- Everyone should be tolerant.
>> Descriptive relativism reports what people believe and does not say what is right.

## 3
**The tolerance problem, laid out.** Many people are drawn to relativism out of respect for others. It is worth testing whether relativism supports that respect.

1. Relativism: an act is right if it is approved by the standards of the society where it occurs.
2. Society A holds that tolerating other cultures is right.
3. Society B holds that conquering and converting other cultures is right.
4. By premise 1, tolerance is right in A and conquest is right in B.
5. So the relativist has no standard by which to say that A is better than B, nor to say that B should tolerate.

So relativism does not support tolerance. At most, it says tolerance is right *for societies that approve of it*. If you think everyone should tolerate others, you are using a universal standard, which relativism denies.

**A second puzzle: reform.** In a society that approved of slavery, someone argued it was wrong. By the relativist's own rule, in that society they were mistaken, since slavery was approved there. Yet we tend to call such people moral pioneers. The relativist can respond that the reformer appealed to values already held within the society (such as human dignity) and showed that slavery clashed with them. That keeps criticism inside a culture, though it loses criticism across cultures.

**A middle path.** Some argue for a thin universal core (do not kill the innocent, keep basic promises) and allow variation in the rest. This is sometimes called *moderate pluralism*.

?? Why does relativism fail to support the claim that everyone should be tolerant?
- Because tolerance is always wrong.
- *Because it holds that each society's standards decide what is right, so a society that rejects tolerance is not mistaken by its own standards.
- Because relativists never meet other cultures.
- Because tolerance was invented recently.
>> To say everyone should tolerate is to use a standard that applies to all, and relativism denies there is one.

## 4
**Under the hood (specialist).**

**Versions of relativism.**

| Version | The standard is | Problem |
|---|---|---|
| Subjectivism | Each person's attitudes | Seems to make disagreement between people impossible |
| Cultural (conventionalism) | The society's code | Unclear who counts as the society; reformers are always wrong |
| Agreement relativism (Harman, 1975) | A shared agreement among a group | Needs an account of group boundaries |
| Assessor relativism | The standards of whoever is judging | Has to explain how people disagree |

**Harman's idea.** Harman (1975) argued that moral judgements make sense only relative to an implicit agreement or convention. A judgement that someone *ought* to do something presupposes shared motivations, so with no shared motivations the claim has nothing to be true of.

**Wong and pluralism.** Wong (2006) defended a pluralistic form: there are several ways of living morally that meet shared human needs, and the standards that count as "morally acceptable" are constrained by what human life needs, while allowing real variety.

**Empirical questions.**

- **How much do cultures differ?** Anthropologists such as Benedict (1934) emphasised variety. Others argue common themes run beneath: nearly all societies prohibit gratuitous killing within the group, value reciprocity and care for children. Curry and colleagues (2019) analysed ethnographic records of 60 societies and found that cooperation-related behaviours, such as helping family and returning favours, were consistently regarded as good.
- **Do ordinary people hold relativist views?** Studies by Goodwin and Darley (2008) found that people are more relativist about some moral issues than others: they rated ethical claims as nearly as objective as factual ones, and more objective than matters of convention or taste, with large differences between particular claims.

**Related disputes.** Human rights documents claim universal reach, and the American Anthropological Association's 1947 statement to the United Nations drafting group expressed concern that a declaration could impose one culture's values. The 1948 Universal Declaration was adopted regardless, and the debate on how far rights can be universal continues.

**Where AI meets it.** The link is concrete in one place: a system used worldwide must decide whose norms to follow when they disagree, and what counts as fair ([[fairness]]). A system tuned to one country's norms can clash with another's. Developers choose between a single set of values, regional settings, and user-adjustable ones. This is a practical question about deployment that echoes relativism, but it does not settle the philosophical one: choosing local settings for convenience is not the same as holding that no standard is better than another.

?? What did Curry and colleagues (2019) find in their study of 60 societies?
- That all societies have identical moral codes.
- *That behaviours linked to cooperation, such as helping family and returning favours, were consistently viewed as good.
- That no society has any morality.
- That cooperation was seen as bad.
>> It suggests a shared core of moral values across cultures, in tension with strong relativism.

## 5
**Open problems in the field.** Whether there is a universal moral core, and what it contains. How to decide between respecting a culture and criticising a practice within it. And whether the relativist can offer criticism that has any force beyond the speaker's own group.

**Landmark works.**

- Herodotus' story of Darius (fifth century BC) is an early statement of the force of custom.
- Benedict's "Patterns of Culture" (1934) argued that cultures are distinctive wholes that shape what counts as normal.
- Harman (1975) gave a philosophical defence of a form of relativism based on moral agreements.
- Curry, Mullins and Whitehouse (2019) provided cross-cultural evidence for a set of shared moral values linked to cooperation.

**Contested ground.** Defenders of relativism say that critics assume what they need to prove, namely that there is one standard above all cultures. Critics say that relativists cannot account for moral learning and progress. Both sides agree that careful understanding of another culture should come before judgement of it.

**Where it meets AI.** Evaluations of language models find that their answers on moral questions tend to match the views of some countries, mostly Western and English-speaking, more than others, which reflects their training data. Researchers debate whether models should be steered toward a pluralistic stance, a common core, or the views of the person using them. Each choice carries an assumption about whether there is a single correct moral view, which is the point where the relativism debate becomes a design decision.

**Still unknown.** Whether the shared elements across cultures reflect universal moral truths or common human needs, and whether anything follows for what is right.

?? What was the concern in the American Anthropological Association's 1947 statement?
- That human rights are always wrong.
- *That a universal declaration of rights might impose one culture's values on others.
- That anthropology should stop studying cultures.
- That the United Nations was too small.
>> The statement reflected the relativist worry about claiming universal standards from one cultural standpoint.
