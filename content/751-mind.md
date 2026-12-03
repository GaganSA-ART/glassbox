@@ variables-operationalising
say: To measure a vague idea such as stress, you first decide exactly what you will count, and then you can only claim what that count shows.
mixup: An operational definition is not the idea itself, only one way of pinning it down. A stress score is not stress; it is a number that is supposed to track stress, and a poor choice of number can make a study meaningless.
real: In 1983 Sheldon Cohen, Tom Kamarck and Robin Mermelstein published the Perceived Stress Scale, a short questionnaire asking how often in the past month people felt their lives were unpredictable, out of their control or overloaded. It turned "stress" into a score that thousands of later studies used, so results from different teams could be compared. It measures how stressed people feel their lives are, not their hormones or their heart rate, and that choice is part of the definition.

## 1
Suppose you and a friend argue about who is the "fittest" person in your class. You say it is whoever runs fastest. They say it is whoever can run longest. A third friend says it is whoever is rarely ill. You can argue for ever, because "fit" is not one thing yet.

Now you agree: fitness will mean how many laps of the playground someone runs in ten minutes. The argument becomes simple. You count laps, and the highest number wins.

You have not found the one true meaning of fitness. You have chosen a way to measure it, so that everyone counts the same thing. That choice is called an **operational definition**, and the thing being counted is a **variable**.

?? What does an operational definition do?
- It proves what an idea really is.
- *It says exactly what will be counted or done, so others can repeat it.
- It removes the need for any measuring.
- It makes an idea impossible to argue about.
>> It turns a vague idea into a specific procedure that anyone can follow and check.

## 2
A **variable** is anything that can take different values: height, mood, the number of hours slept. **Operationalising** a variable means stating the exact procedure that produces its value. "Stress" is a feeling; "the total on a ten-question stress questionnaire" is an operational definition of it.

**Why it matters.** Science needs claims that others can check. If one lab measures sleep by asking people, and another by wiring them to a sensor, they may disagree without either being wrong. Saying what was counted lets other teams repeat the work, or argue that the measure was poor ([[scientific-method]]).

**Why it is risky.** Every operational definition leaves something out. Counting laps ignores strength; a questionnaire depends on honest, well-understood answers. When a study says "stress raises blood pressure", always ask what stress meant in practice.

**What it is not.** It is not a dictionary definition, which explains a word. It is not the whole truth about an idea.

**How to think about it.** Picture a bridge between an idea you can talk about and a number you can write down. The strength of every later step, from [[experiments-design|experiments]] to [[surveys-sampling|surveys]], depends on that bridge. Experts always ask two questions: does the number track the idea (validity), and would we get the same number again (reliability)?

?? A study says "happier people live longer". What should you ask first?
- How many people live in the country?
- *How exactly was happiness measured?
- What colour was the questionnaire?
- Who paid for the paper?
>> The claim is only as good as the procedure that turned "happiness" into a number.

## 3
**Operationalising stress by hand.** A researcher wants to compare stress in students before and after exams. She picks a three-question scale, each answered from 0 (never) to 4 (very often), about the past week: "How often did you feel unable to control important things?", "How often did you feel things piling up?", "How often did you feel on edge?"

Four students answer:

| Student | Q1 | Q2 | Q3 | Total |
|---|---|---|---|---|
| A | 1 | 2 | 1 | 4 |
| B | 3 | 3 | 4 | 10 |
| C | 0 | 1 | 1 | 2 |
| D | 2 | 3 | 2 | 7 |

The total, from 0 to 12, is now the variable "stress score".

**Does the scale hang together? (reliability)** Questions that measure one idea should move together. Cronbach's alpha checks this:

$$\alpha = \frac{k}{k-1}\left(1 - \frac{\sum \text{item variances}}{\text{variance of totals}}\right)$$

Using sums of squared differences from each mean (the $n-1$ cancels): the items give 5, 2.75 and 6, which add to 13.75; the totals (mean 5.75) give 36.75. So $\alpha = \frac{3}{2}(1 - 13.75/36.75) = 1.5 \times 0.626 \approx 0.94$. Values above about 0.7 are usually taken as acceptable, so these questions agree well.

**Does it measure stress? (validity)** Agreement does not prove that. You would check that scores rise before exams, that they correlate with other stress measures such as a longer questionnaire, and that they do not simply track something else, such as general grumpiness ([[correlation]]).

?? In the table, why might the three questions agree so well and yet still be a poor measure of stress?
- Because alpha above 0.9 is always wrong.
- *Reliability shows the questions agree with each other, not that they measure stress; that needs separate checks of validity.
- Because only four students answered.
- Because the total cannot be calculated.
>> Consistency and correctness are different: a scale can measure the wrong thing very consistently.

## 4
**Under the hood (specialist).** Operationalism began with the physicist Percy Bridgman (1927), who argued that a concept is nothing more than the set of operations used to measure it. Philosophers rejected the strong version: if length simply is "what a ruler gives", you could not say a ruler is faulty. Psychology kept the habit and dropped the dogma. Cronbach and Meehl (1955) introduced **construct validity**: a construct such as anxiety is a theoretical idea, and you support a measure of it by showing it behaves as the theory predicts, a net of evidence rather than one test.

**The measurement model.** The usual assumption is that an observed score is a true score plus error, $X = T + E$. Reliability is the share of variance that is true score, $\sigma_T^2 / \sigma_X^2$. It is estimated in several ways:

| Kind | Question it answers | Typical estimate |
|---|---|---|
| Test-retest | Same person, same score next week? | correlation between two sittings |
| Internal consistency | Do the items agree? | Cronbach's alpha, McDonald's omega |
| Inter-rater | Do two observers agree? | Cohen's kappa |

**Validity kinds.** Content (do items cover the idea?), criterion (does it predict something that matters?), convergent and discriminant (does it match related measures and differ from unrelated ones?), and the umbrella, construct validity.

**Known limits.** Alpha rises just by adding items, and assumes every item counts equally; omega relaxes that. A measure can be reliable and invalid. Questionnaires suffer from social desirability and from people interpreting wording differently across cultures. Behavioural and physiological measures avoid some of this but have their own problems: heart rate changes with coffee as well as worry.

**Where AI meets it.** Every AI benchmark is an operational definition. "Reasoning" or "helpfulness" becomes a pass rate on a set of questions ([[benchmarks]], [[evals]]), and the same questions apply: does the score track the ability, and is it stable? Two things follow. First, when a score becomes a target, it stops tracking what it stood for ([[goodharts-law]]). Second, models can score well by routes the test designers did not intend, such as having seen the questions in training, which is a validity failure rather than a reliability one. The link is real but not exact: unlike a person, a model can be tested thousands of times in minutes, so reliability is cheap and validity is the hard part.

?? Why can a scale be reliable but not valid?
- Reliable scales are always valid.
- *Reliability only shows consistent results; it does not show that the right thing is being measured.
- Validity can be calculated with a ruler.
- Because validity needs more questions.
>> A bathroom scale that is always two kilos out is perfectly reliable and not accurate.

## 5
**The frontier (researcher).**

**History of a measure.** Hasok Chang's book *Inventing Temperature* (2004) tells how scientists had to decide what "temperature" meant before they could measure it, and could not check thermometers against temperature without already knowing what it was. Operationalising is not a modern problem of soft sciences; physics met it too, and solved it by gradual, circular-looking steps that settle into agreement.

**Questionable measurement.** Flake and Fried (2020) argued that psychology often fails to report how a measure was built, validated or changed between studies, which they called questionable measurement practices, and that this undermines results even when the statistics are correct. Researchers can also quietly pick whichever scoring of a questionnaire gives a result they like, a form of flexibility that adds to the replication problems of the field.

**Measurement of AI.** Jacobs and Wallach (2021) argued that fairness, and many other properties of computer systems, are constructs that cannot be observed directly, and that the lessons of measurement theory should guide how they are defined and tested. Raji and colleagues (2021) criticised the habit of treating a single benchmark as a measure of general ability.

Open: how to agree on defined, validated measures for ideas such as understanding, wellbeing or "alignment", and how to detect when a measure has drifted from what it was meant to capture.

?? What did Flake and Fried (2020) argue about psychology?
- That surveys should never be used.
- *That poor reporting and validation of measures weakens results even when the statistics are fine.
- That all psychological constructs are real objects.
- That questionnaires are always reliable.
>> If you do not know how a variable was built and checked, you cannot judge what a result means.

@@ vision-basics
say: Light is focused on the retina, turned into signals, and processed in stages in the brain to give a seen world.
mixup: The eye is not a camera that sends a finished picture to the brain. It sends a patchy, upside-down, constantly shaking signal, and the brain builds the smooth, stable world you feel you simply see.
real: In the late 1950s David Hubel and Torsten Wiesel were recording from single nerve cells in a cat's visual cortex and could not make one cell respond to their spots of light. Then, while they changed a glass slide in the projector, the cell fired as the slide's edge moved across the screen. It liked moving lines at a particular angle. Their work on how the cortex builds up the visual scene won them a Nobel Prize in 1981, shared with Roger Sperry.

## 1
Think of a cinema. A bulb sends light through a film onto a screen, and a lens keeps the picture sharp. Your eye has a lens and a screen too: the lens focuses light on the back of the eye, the **retina**, which is covered with tiny light-sensitive cells.

But a cinema screen is where the story ends, while your retina is where it starts. The cells turn light into tiny electrical signals. The signals travel along the optic nerve to the brain, which sorts out edges, colours, movement and shapes, step by step, until you recognise a friend's face.

You never feel any of this work. It seems you just look and see. That ease is what makes vision so hard to explain.

?? What does the retina do?
- It focuses light into a sharp picture.
- *It turns light into nerve signals that go to the brain.
- It stores the images you have seen.
- It decides what you are looking at.
>> The lens focuses; the retina's cells convert light into signals; the brain does the rest.

## 2
**Vision** is a chain of steps from light to experience.

1. **Optics.** The cornea and lens bend light so that an image forms on the retina ([[optics-lenses]]). The image is upside-down and the eye adjusts focus by changing the lens shape.
2. **Transduction.** Light-sensitive cells, about 120 million rods (dim light, no colour) and about 6 million cones (bright light, colour), convert light into electrical signals ([[senses-transduction]], [[colour-vision]]).
3. **Retina to brain.** Other retinal cells combine the signals, and about a million fibres per eye carry the result along the optic nerve, via a relay in the thalamus, to the visual cortex at the back of the head.
4. **Cortex.** Early areas pick out edges, orientation and movement; later areas deal with shape, objects and faces ([[object-recognition]], [[depth-motion]]).

**Why it matters.** Glasses, eye surgery and cameras all fix or imitate one step of this chain, and eye tests check each step. When something goes wrong, the step tells you the cause: a misshapen lens blurs, damaged cones change colour vision, damage in the cortex can leave the eyes working and sight lost.

**What it is not.** It is not a recording. Only a tiny central patch, the fovea, is sharp; the rest of what you "see" is rough, and your eyes jump several times a second to fill the gaps.

**How to think about it.** Vision is inference, not copying. The brain takes a poor, ambiguous image and builds the most likely world, using rules and past experience ([[top-down-bottom-up]], [[perceptual-constancy]]).

?? Why can damage to the visual cortex leave someone blind even though their eyes work?
- Because the lens would be missing.
- *Because seeing needs the brain to process the signals, not just the eye to collect light.
- Because the retina is in the cortex.
- Because light cannot reach the eye.
>> The eye is the front of a long processing chain, and a break later on stops sight.

## 3
**Two small calculations from the eye itself.**

**Correcting short sight.** Lens power is measured in dioptres, $P = 1/f$ with the focal length $f$ in metres. A short-sighted person sees clearly only up to a far point of 0.5 m. To see distant objects, a lens must make light from far away look as if it comes from 0.5 m, so it needs focal length $-0.5$ m:

$$P = \frac{1}{-0.5} = -2 \text{ dioptres.}$$

A negative power means a diverging lens, as in glasses for short sight. A far point of 0.25 m would need $-4$ D.

**How big is the image on the retina?** The eye's optical centre is about 17 mm in front of the retina. A friend 1.7 m tall standing 10 m away spans a ratio of $1.7/10 = 0.17$, so the image is about $17 \text{ mm} \times 0.17 \approx 2.9$ mm tall, and upside-down. At 20 m it halves to about 1.4 mm, yet your friend still looks the same size. That is **size constancy**: the brain does not report the raw image ([[perceptual-constancy]]).

**Find your blind spot.** Close your left eye and stare at a cross on the left of a page, with a dot about 15 cm to its right. Move the page nearer and further, and at some distance the dot vanishes. Where the optic nerve leaves the eye there are no receptors. You never notice the hole, because the brain fills it in from its surroundings.

?? What does a negative lens power mean?
- The lens is broken.
- *The lens spreads light out, as needed for short sight.
- The lens makes things bigger.
- The lens works only in the dark.
>> A diverging lens has a negative focal length and so a negative power.

## 4
**Under the hood (specialist).**

**The retina is already a computer.** Photoreceptors respond to light with a graded drop in voltage, not spikes. Bipolar and horizontal cells compare each point with its surroundings, so ganglion cells (the only retinal cells that send spikes down the optic nerve) report local contrast: "on-centre" cells fire when light falls in the middle of their small patch and not around it, "off-centre" cells the opposite. A million fibres cannot carry 126 million receptor signals, so the retina compresses, sending differences rather than raw brightness.

**Cortical filters.** Hubel and Wiesel found that cells in primary visual cortex (V1) respond to bars at a preferred orientation. Simple cells can be modelled as linear filters, often fitted by Gabor functions, a sinusoid inside a Gaussian window:

$$g(x,y) = \exp\!\left(-\frac{x'^2 + \gamma^2 y'^2}{2\sigma^2}\right)\cos\!\left(2\pi \frac{x'}{\lambda} + \psi\right)$$

where $x'$ and $y'$ are the coordinates rotated to the preferred angle. Complex cells combine several, which gives some tolerance to small shifts.

**Two streams.** Ungerleider and Mishkin (1982) proposed a "what" pathway towards the temporal lobe and a "where" pathway towards the parietal lobe; Milner and Goodale (1992) recast the second as "how", for guiding action. Evidence comes from patients, such as one who could not name the orientation of a slot but could post a card through it.

**Methods.** Single-cell recording, functional imaging, electrical stimulation, lesion cases, and psychophysics, which measures thresholds from what people report.

**Limits.** The two-stream view is a simplification, since the streams interact. Feedback connections from higher to lower areas outnumber the forward ones, which a simple chain does not capture.

**Where AI meets it.** This is one of the clearest borrowings. Fukushima's neocognitron (1980) was designed after Hubel and Wiesel's layers of simple and complex cells, and it led to [[convolution]]-based networks ([[cnn-architectures]]), whose first-layer filters often come out looking like Gabor-style edge detectors. Yamins and DiCarlo and colleagues (2014) found that networks trained purely to recognise objects predicted the responses of neurons high in the monkey visual stream better than earlier models did. The analogy is loose in several ways: standard networks see a whole image at uniform resolution, lack a fovea and eye movements, are mostly feedforward, and are fooled by tiny changes that do not trouble people. Vision transformers ([[vit]]) drop convolution altogether and still work, so the match to biology is partial.

?? Why does the retina send contrast signals rather than raw brightness?
- Because rods cannot detect brightness.
- *About a million optic nerve fibres cannot carry over a hundred million receptor signals, so it compresses by reporting differences.
- Because the brain cannot add light.
- Because contrast is easier to focus.
>> Reporting where light changes keeps the useful information and discards the redundant.

## 5
**The frontier (researcher).**

**Smooth but not complete.** Simons and Levin (1998) had an experimenter ask a pedestrian for directions; during the conversation two people carrying a door passed between them and the experimenter was swapped for a different person. Many people did not notice. Such change blindness suggests we hold far less detail of a scene than our feeling of a continuous picture implies, and it is debated how much is stored and how much is simply available by looking again.

**Perception as prediction.** Rao and Ballard (1999) proposed predictive coding: higher areas send predictions down, and lower areas send up only the error. It explains some known responses and fits the many feedback connections, but how the brain actually computes this is unsettled, and critics note that the framework is flexible enough to fit nearly any finding.

**Humans and networks.** Szegedy and colleagues (2014) showed that tiny, deliberately chosen changes to an image can make a network misclassify it. Elsayed and colleagues (2018) found that some such images also bias human judgements when viewed briefly, so the gap between biological and artificial vision is real but may be narrower than first thought.

Open: how the brain turns signals into stable, conscious perception, why artificial vision is brittle in ways human vision is not, and whether building models of vision teaches us more about the brain than it copies from it.

?? What does change blindness suggest?
- People cannot see at all.
- *We store less of a scene than our feeling of a complete picture suggests.
- The eye cannot detect movement.
- The retina records every detail.
>> People often miss large changes, showing that the sense of seeing everything is partly constructed.

@@ visual-search
say: Finding a target among distractors is quick when it differs in one clear feature and slow when it does not.
mixup: Visual search is not slow because you have poor eyesight or are not trying. Some searches need no effort at all because the target "pops out", while others need you to check items one by one, even though the pictures are equally clear.
real: In 2013 Trafton Drew, Melissa Vo and Jeremy Wolfe asked 24 radiologists to look for lung nodules in CT scans. On one scan they had placed the picture of a gorilla, far larger than a typical nodule. Most of the radiologists, 20 of 24, did not report seeing it, although eye-tracking showed that more than half of those who missed it had looked straight at it. Skilled experts can miss the obvious when they are searching for something else.

## 1
Look at a page full of black dots with one red dot among them. You find the red one at once, without hunting. It seems to jump off the page at you.

Now look at a page of printed text and try to find every letter "q". That is slow. You move your eyes from word to word, and you can miss one even when you stare straight at it.

Same eyes, same lighting, very different speed. The red dot differs from all the others in one obvious way, colour. The "q" looks very like its neighbours, and you have to check each letter. This everyday hunt for a target among distractors is called **visual search**.

?? Why does one red dot among black dots jump out?
- Because red is a brighter colour in every eye.
- *Because it differs from everything else in one clear feature, so no item-by-item checking is needed.
- Because you looked at it first by luck.
- Because black dots are hard to see.
>> A single distinct feature draws attention automatically, however many distractors there are.

## 2
**Visual search** is looking for a target among other items. Researchers time how long people take to say whether the target is present, and see how the time changes as distractors are added.

Two patterns come out.

- **Feature search.** The target differs from the distractors in one simple feature, such as colour, orientation, size or motion. Search time hardly changes however many distractors there are. This is **pop-out**.
- **Conjunction search.** The target is defined by a combination, such as a red vertical bar among red horizontal and green vertical bars. Each added item adds time.

**Why it matters.** Airport baggage screening, radiology, scanning a menu and designing warning signs all depend on how fast people find what they need. Design makes a key thing pop out; careless design hides it in a crowd.

**What it is not.** It is not a test of eyesight. It is about how attention picks among things you can already see ([[attention-mind]]).

**How to think about it.** Early vision, in parallel across the whole scene, pulls out simple features such as colour and orientation ([[vision-basics]]). Attention then decides what to examine. If one feature marks the target, early vision can point at it straight away. If not, attention has to inspect candidates, much like picking items one at a time from a table.

?? A road sign designer wants drivers to find a warning at a glance. What helps most?
- Make it the same as the signs around it.
- *Make it differ from everything near it in one clear feature, such as colour.
- Make it smaller.
- Surround it with many other signs.
>> A single distinguishing feature allows pop-out, so finding it does not depend on how crowded the scene is.

## 3
**A search experiment, step by step.** On each trial you see a screen of shapes and press "present" or "absent". The experimenter changes the number of items (set size) and records the average time. Here are illustrative numbers shaped like real results:

| Set size | Feature search (ms) | Conjunction, target present (ms) | Conjunction, target absent (ms) |
|---|---|---|---|
| 4 | 450 | 500 | 560 |
| 8 | 452 | 580 | 720 |
| 16 | 455 | 740 | 1040 |

**Reading the slopes.** The slope is the extra time per extra item.

- Feature: $(455 - 450)/12 \approx 0.4$ ms per item. Essentially flat.
- Conjunction present: $(740 - 500)/12 = 20$ ms per item.
- Conjunction absent: $(1040 - 560)/12 = 40$ ms per item.

**Why absent is double.** If you check items one at a time and stop on finding the target, then on average you look through about half the items when it is there, but must check all of them to be sure it is not. Half versus all gives slopes in a ratio of about 1 to 2, as the table shows.

**Rare targets.** Add one more thing: when targets are rare, people miss more of them. Wolfe, Horowitz and Kenner (2005) found that simulated baggage screening gave many more misses when targets appeared in only a small share of trials than when half of them did, partly because people quit searching sooner when they rarely find anything.

?? In the table, why is the slope for "target absent" about twice the slope for "target present"?
- Because absent trials are harder to see.
- *When the target is present you find it after checking about half the items on average; to say "absent" you must check them all.
- Because people guess on absent trials.
- Because the screens are bigger.
>> Stopping at the target on average halves the search, while confirming absence cannot stop early.

## 4
**Under the hood (specialist).**

**Feature integration theory.** Treisman and Gelade (1980) proposed that features such as colour and orientation are registered in separate maps, in parallel and without attention. Binding them into one object ("red and vertical") needs focused attention, applied to one location at a time. That predicts flat slopes for single features, steep ones for conjunctions, and, as they showed, errors in which features from different objects are wrongly combined ("illusory conjunctions") when attention is overloaded.

**Competing accounts.** The tidy split into "parallel" and "serial" has not survived. Some conjunction searches are fast, and slopes vary smoothly rather than in two groups. Duncan and Humphreys (1989) stressed that difficulty depends on how similar the target is to the distractors and how similar distractors are to each other: easy when distractors are all alike and different from the target, hard when they vary or resemble it. Wolfe's **Guided Search** model (Wolfe, Cave and Franzel, 1989, with many later versions) says that early features create an "activity map" which guides attention towards likely targets, so conjunction search is cut down rather than blind. Slopes reflect the quality of that guidance.

**Measurement.** Search is measured by reaction time and accuracy against set size. Eye tracking shows where fixations land; around three fixations a second means a search with 40 ms per item may involve moving the eyes only every few items. Researchers also fit slopes and compare them across conditions, and use "dual-target" and "foraging" tasks for more natural searching.

**Known limits.** Tasks with simple shapes on blank screens are far from scenes in the world, where context and knowledge about where things usually are speed search up a great deal.

**Where AI meets it.** The match is a name and a few shared ideas, not a deep identity. The word "attention" in a transformer ([[attention]]) is a weighted mixing of vectors and has no relation to spotlight-like human attention; take care with that false friend. Closer links exist: saliency models of vision, such as Itti, Koch and Niebur (1998), predicted what draws the eye using feature maps, and image-based "saliency maps" in AI explanation ([[saliency]]) borrow the idea of highlighting what matters, though they answer a different question, which pixels drive a network's decision. Machine detectors are now used to help human searchers in baggage screening and medical scans, and the findings above show why that is attractive: people miss rare targets, and a machine can prompt a second look.

?? What was the main claim of Treisman and Gelade's feature integration theory (1980)?
- That all search is serial.
- *That simple features are registered in parallel but combining them into objects needs focused attention.
- That attention does not matter in search.
- That distractors are never processed.
>> It predicted flat slopes for single features and steep slopes when a target is defined by a combination.

## 5
**The frontier (researcher).**

**Beyond the lab.** Drew, Vo and Wolfe (2013), the gorilla study, showed that expert search is shaped by what you are looking for, a phenomenon called inattentional blindness. In real screening, the "target" can be any of many things, and how much prevalence, workload and fatigue matter is still being studied.

**The prevalence problem.** Wolfe and colleagues showed that miss rates rise sharply when targets are rare, which is exactly the situation in airport and medical screening, where most bags and scans are clear. Remedies tried include inserting fake targets to raise how often people see one, though the right approach for professionals is debated.

**Search in real scenes.** Work on scene search suggests that people use the quick gist of a scene, and knowledge of where things usually are, to guide search before they inspect details. How this guidance fits the older feature-based models is unresolved.

**Humans and machines.** Whether AI second readers improve human search depends on the human: automation bias can lead people to trust a missing prompt too much. Studies in radiology report mixed results, helping some readers and not others.

Open: a model that handles both simple displays and real scenes, how expertise changes search, and how to build a human-machine team that does not let each side's blind spots overlap.

?? What did Drew, Vo and Wolfe (2013) find when they put a gorilla into a CT scan?
- Every radiologist saw it at once.
- *Most radiologists did not report it, even when their eyes had looked at it.
- Radiologists could not read scans.
- The gorilla made nodules easier to find.
>> People searching for one thing can miss a large, unexpected object even while looking at it.

@@ vygotsky-scaffolding
say: Children learn through support from others that is gradually withdrawn as they become able, so they can do tasks just beyond what they could manage alone.
mixup: Scaffolding is not just helping, and not giving the answer. It is help that is matched to what the learner needs now and then taken away, so the learner ends up able to do the task alone.
real: In 1976 David Wood, Jerome Bruner and Gail Ross watched adults help young children, aged three to five, build a wooden pyramid from interlocking blocks. They found that good tutors did things such as getting the child interested, keeping the child on the task, pointing out important features, and showing a solution, and that the tutors offered more help when a child struggled and less when the child succeeded. The authors called this support "scaffolding".

## 1
When a new house goes up, builders put scaffolding around it. The scaffolding is not part of the house. It holds workers up while the walls are built, and when the walls can stand alone, it is taken down.

Learning can work like that. A child learning to ride a bike has a parent's hand on the saddle. Then the hand holds a little less, then lets go for a moment, then lets go for good. The child never feels the exact moment help ended, only that they can ride.

The Russian psychologist Lev Vygotsky argued that this is how children learn many things: with other people helping at the edge of what they can do, and stepping back as they grow able. The help is called **scaffolding**.

?? What makes good scaffolding?
- Doing the task for the child.
- *Support that fits what the child needs now and is gradually removed.
- Leaving the child alone until they succeed.
- Always giving the same amount of help.
>> The aim is a learner who no longer needs the support.

## 2
Lev Vygotsky (1896 to 1934) studied how thinking develops through relationships. His central idea is the **zone of proximal development**: the gap between what a child can do alone and what they can do with help. Tasks inside that zone are the ones where teaching works best. Too easy teaches nothing; too hard, even with help, teaches nothing either.

**Scaffolding** is the support given inside that zone. The word came later, from Wood, Bruner and Ross (1976), but it fits Vygotsky's idea well. Good scaffolding:

- **Fits the learner**: more help when they struggle, less when they succeed.
- **Fades**: it is taken away as skill grows.
- **Hands over the task**: the learner ends up responsible.

**Why it matters.** Teachers use hints, questions, modelling and group work. Tutoring software tries to give hints that fade as a learner improves.

**What it is not.** It is not lecturing, and not doing the work for the child. It is also not the same as Piaget's picture of a child learning mainly by exploring alone; Vygotsky put other people and language at the centre ([[social-learning]], [[language-acquisition]]).

**How to think about it.** Think of learning as something done between people first and inside the head later. A child first hears "Check the corners" from a parent, then says it aloud to themselves, then thinks it silently. The scaffold becomes part of the mind.

?? Which is NOT an example of scaffolding?
- A teacher gives a first sentence for an essay, then fewer hints each time.
- A parent shows how to tie a shoe, then watches while the child tries.
- *A teacher completes the whole worksheet for a child to copy.
- A tutor asks a question that leads the child towards the next step.
>> Doing the whole task for the learner gives no path to doing it alone.

## 3
**Scaffolding a child through a jigsaw, step by step.** A six-year-old is trying a 24-piece puzzle for the first time. An adult tutor adjusts help after each attempt.

| Attempt | What the child does | Tutor's help | Support level |
|---|---|---|---|
| 1 | Cannot start | Sorts edge pieces out, shows how a corner fits | High |
| 2 | Builds the frame with a hint | Asks "Which piece has the blue sky?" | Medium |
| 3 | Fills in the sky alone, stuck on the house | Points to the colour of the door | Low |
| 4 | Finishes with no help, then does a new puzzle | Watches and praises | None |

**What to notice.** The tutor *simplified* the task first (sorting edges), then asked *questions* instead of giving moves, then stopped. The next task, a 48-piece puzzle, starts with less support than the first did, because the zone has moved.

**The rule, written simply.** After a success, offer less help next time. After a failure, offer more. Wood and colleagues called this contingent support, since it depends on the child's last move. Help that stays at the same level whatever the child does is not scaffolding: it is either too much, which leaves the child dependent, or too little, which leaves them stuck.

**A test of your own teaching.** Ask: if I vanished tomorrow, could the learner carry on? If yes, the scaffolding worked.

?? In the jigsaw example, why does the tutor give less help on the second puzzle?
- Because the second puzzle is easier.
- *Because the child's zone of development has moved, so the same child needs less support.
- Because the tutor is tired.
- Because puzzles never need help.
>> Learning shifts what a child can do alone, so the right level of support falls.

## 4
**Under the hood (specialist).**

**Vygotsky's account.** His work was written in the 1920s and early 1930s, and reached English readers in *Mind in Society* (1978), an edited collection. The zone of proximal development was a practical idea about testing: measuring a child with help, as well as alone, gives a better picture of how they will develop. He held that higher mental functions appear first between people and are then internalised, with language the main tool.

**Wood, Bruner and Ross (1976).** They listed six functions of a tutor: recruiting interest, reducing the number of steps in the task, keeping the child pursuing the goal, marking critical features, controlling frustration, and demonstrating. Tutors varied support with the child's success.

**How it is measured.** Researchers code tutor and child behaviour from recordings, then compare conditions. Dynamic assessment tests the child, helps, then retests, and treats the improvement as a measure of learning potential.

**Evidence.** Reviews find benefits for support that adapts and fades, though definitions of scaffolding differ widely, which makes comparison hard. Bloom (1984) reported that one-to-one tutoring raised average pupils about two standard deviations above classroom teaching, a result called the "2 sigma problem"; later reviews found smaller effects. VanLehn (2011) reviewed studies and found that human tutors and step-based tutoring software both improved results by about three quarters of a standard deviation over no tutoring.

**Limits and critics.** The term has drifted to mean almost any help. The zone itself is hard to measure, and some critics say it is too vague to test. Cultural differences matter: in some communities, children learn mostly by watching and joining in, not by being taught directly ([[culture-psychology]]).

**Where AI meets it.** Intelligent tutoring systems were built on this idea: they model what the student knows and give hints that fade as the student improves. Large language models make the opposite mistake easy, because they will happily give the finished answer. Bastani and colleagues (2024) ran a field study in a Turkish high school: students given an unrestricted chatbot did better on practice problems, and then did worse on a later exam without it, while a version designed to give hints rather than solutions largely avoided that harm. The lesson matches Vygotsky: help that does not fade can replace learning rather than build it. The link to AI training is loose: "curriculum" ideas for models borrow the notion of easy-to-hard ordering, not Vygotsky's social theory ([[education-learning]], [[instruction-tuning]]).

?? Why is a chatbot that gives the finished answer a poor scaffold?
- Because chatbots cannot write.
- *Because help that never fades can replace learning instead of building it.
- Because answers are always wrong.
- Because scaffolding needs a human face.
>> The aim of scaffolding is that the support can be removed, which an answer-giver does not allow.

## 5
**The frontier (researcher).**

**What counts as scaffolding.** Wood, Bruner and Ross described a specific one-to-one pattern. Later work applied the word to whole classrooms, software and peer groups. Whether those are the same thing, and which features matter most, remains open. Reviews of scaffolding research repeatedly note that "fading" is the feature least often measured.

**Does one-to-one tutoring really do so much?** Bloom's (1984) two-standard-deviation claim shaped decades of work, but VanLehn (2011) found human tutoring effects closer to 0.8, and a good tutoring system came close to that. The research suggests that the fine detail of tutoring, such as how much students must do themselves, matters as much as who the tutor is.

**Culture and the zone.** Rogoff and colleagues have argued that guided participation looks different across communities. Much of the evidence on scaffolding comes from Western, school-based settings, and how far its claims travel is not settled ([[culture-psychology]]).

**AI tutors.** Bastani and colleagues (2024) showed that how an AI system is designed decides whether it supports or undermines learning. Open questions include how to build systems that judge what a learner really needs, how to keep them from being talked into giving the answer, and how to test learning that lasts months, not minutes.

Open: how to measure the zone of proximal development reliably, which parts of scaffolding transfer between cultures, and how to build artificial tutors that know when to step back.

?? In Bastani and colleagues' study (2024), what happened to students who used an unrestricted chatbot for practice?
- They did better on the later exam without it.
- *They did better on practice, then worse on a later exam without the chatbot.
- Nothing changed.
- They stopped attending school.
>> Easy answers during practice did not build the skill, whereas a hint-giving design largely avoided the loss.

@@ wellbeing
say: Researchers study how well people feel their lives are going, usually by asking them, and find it depends on relationships, health, meaningful activity and income as well as how they judge their own life.
mixup: Wellbeing is not the same as feeling cheerful at a given moment. Asking "how do you feel right now?" and "how satisfied are you with your life?" are different questions, and they can give different answers, even for the same person on the same day.
real: In 2010 Daniel Kahneman and Angus Deaton analysed about 450,000 responses to a US survey and reported that day-to-day emotional wellbeing stopped rising at an income of about 75,000 dollars a year, while people's rating of their lives overall kept rising with income. In 2021 Matthew Killingsworth, using reports collected from people at random moments, found happiness kept rising with income. In 2023 Killingsworth, Kahneman and Barbara Mellers published a joint paper: for most people happiness rose with income throughout, but for the least happy fifth it levelled off. The disagreement was resolved partly by looking at different kinds of people.

## 1
How is your life going? You can answer in two quite different ways.

One is a feeling: "Right now I'm cheerful" or "I'm tired and a bit sad". That changes through the day, with the weather, a good song or a bad email.

The other is a judgement from further back: "Overall, I'm happy with how things are." That depends more on your friends, your health, whether your days feel worthwhile and whether money worries are pressing.

Scientists who study **wellbeing** care about both. Because the thing they want to know lives inside people's heads, they mostly do the simplest thing: they ask, using careful questions and many people.

?? What are the two different ways to ask how well someone's life is going?
- Whether they are rich or poor.
- *How they feel at the moment, and how they judge their life as a whole.
- Whether they are young or old.
- Whether they exercise or not.
>> Moment-to-moment feeling and overall life judgement are separate and can differ.

## 2
**Wellbeing**, in research, is how well people feel their lives are going. Three parts are often separated.

- **Life evaluation**: stepping back and rating your life. "On a ladder from 0 to 10, where is your life?" The Cantril ladder (1965) is a famous example.
- **Experienced wellbeing**: the mix of good and bad feelings across days ([[emotion-expression]]).
- **Meaning and purpose**: whether life feels worthwhile, often called eudaimonic wellbeing, after Aristotle's word for flourishing.

**What it depends on.** Across many studies, the strongest links are with relationships, health, secure work and a sense of purpose. Income matters, most where people are poor, and how much it matters beyond that is debated. Life events such as illness or losing a partner can lower it, though many people adapt.

**Why it matters.** Governments and companies now publish wellbeing surveys alongside money figures. The UK's Office for National Statistics began measuring national wellbeing in 2010; the World Happiness Report ranks countries using the ladder; Bhutan has long talked about Gross National Happiness. Results guide choices on health, work and housing.

**What it is not.** It is not a medical diagnosis or the absence of illness, and it is not a pleasure counter.

**How to think about it.** Wellbeing is a **construct**, an idea that has to be turned into a measure ([[variables-operationalising]]). The method used, mostly asking samples of people ([[surveys-sampling]]), shapes the answer.

?? Why do researchers separate "life evaluation" from "experienced wellbeing"?
- They are always identical.
- *Income and life events can affect them differently, so they must be measured separately.
- Only one of them is real.
- Because the ladder cannot measure feelings.
>> Rating your life and feeling good today are different things and respond to different causes.

## 3
**Two measures by hand.**

**1. The Satisfaction With Life Scale** (Diener and colleagues, 1985) has five statements, such as "In most ways my life is close to my ideal", each rated from 1 (strongly disagree) to 7 (strongly agree). Add the answers.

| Statement | Anna | Ben |
|---|---|---|
| Life is close to my ideal | 6 | 3 |
| Conditions of my life are excellent | 5 | 3 |
| I am satisfied with my life | 6 | 4 |
| I have got the important things I want | 6 | 4 |
| I would change almost nothing | 5 | 2 |
| **Total** | **28** | **16** |

Totals run from 5 to 35, with 20 as the neutral midpoint. Anna scores 28, satisfied; Ben scores 16, slightly dissatisfied.

**2. Why an average can hide things.** Two towns each have ten people rate their lives on the 0 to 10 ladder.

- Town A: 5, 5, 5, 5, 5, 5, 5, 5, 5, 5. Mean $= 50/10 = 5$.
- Town B: 8, 8, 8, 8, 8, 2, 2, 2, 2, 2. Mean $= (40 + 10)/10 = 5$.

Same average, very different towns: in B, half the people are doing badly. That is why researchers report the spread and the share below a threshold, not only the mean ([[descriptive-stats-psych]]).

**Who answers matters.** If only people with internet answered, the sample would miss those with the least.

?? Why do researchers look at more than the average wellbeing score?
- Averages cannot be calculated.
- *Different spreads of scores can give the same mean, hiding people who are doing badly.
- The mean is always misleading.
- Only the highest score counts.
>> Towns A and B both average 5, yet in B half the people are struggling.

## 4
**Under the hood (specialist).**

**Traditions.** The **hedonic** view (Kahneman, Diener and Schwarz, 1999) treats wellbeing as the balance of pleasure and pain and satisfaction. The **eudaimonic** view, drawing on Aristotle, stresses growth, purpose and living in line with one's values; Ryff's six dimensions and Ryan and Deci's self-determination theory (autonomy, competence, relatedness) are examples. Seligman's PERMA model lists positive emotion, engagement, relationships, meaning and accomplishment ([[positive-psychology]]).

**Methods.**

| Method | What it captures | Weakness |
|---|---|---|
| Single question (ladder) | Overall evaluation | Sensitive to mood and context |
| Multi-item scale (SWLS) | More stable evaluation | Still self-report |
| Experience sampling | Feelings at random moments | Burden on participants |
| Day reconstruction | A recalled day, episode by episode | Memory bias |
| Objective indicators | Health, income, social ties | Not the person's own view |

Experience sampling prompts people at random moments, so it avoids the memory distortion of looking back. The **peak-end rule** (Kahneman and colleagues) shows how remembered feelings differ from lived ones: judgements of an episode are shaped heavily by its most intense point and its ending.

**Known issues.** Life-evaluation answers can shift with a question's wording, order and the day's weather or mood (a famous 1983 study by Schwarz and Clore reported this; its size is debated). Cultures differ in what they count as a good life, and in how people use rating scales ([[culture-psychology]]). Whether a rating of 7 means the same for different people is assumed rather than shown. **Adaptation**: Brickman and colleagues (1978) reported that lottery winners were no happier than others and accident victims not far less happy, an idea called the hedonic treadmill; later work, such as Lucas (2007) on disability and unemployment, found adaptation is incomplete and varies by event, and the small original study is not a firm basis.

**Where AI meets it.** The link is partly about measurement and partly about harm. Researchers have estimated regional wellbeing from the language of millions of social media posts (Schwartz and colleagues, 2013), using text models ([[language-model]]) in place of surveys. These estimates track surveys only roughly, and posts come from a skewed sample of people. The second link is the oldest one: an app that optimises engagement uses time spent as a stand-in for benefit, which is [[goodharts-law]] in action, and a stand-in for wellbeing can come apart from wellbeing. Kramer, Guillory and Hancock (2014) altered the emotional content of the news feeds of about 690,000 Facebook users and found small shifts in the emotion of what they posted; the study drew sharp criticism over consent. Naming a goal such as "user wellbeing" for an AI system ([[alignment]], [[reward-models]]) runs straight into the measurement problem above. The analogy is loose: a reward score is not a person's wellbeing.

?? What does the peak-end rule say?
- Memories are accurate averages of every moment.
- *Judgements of an experience are heavily shaped by its most intense moment and its ending.
- The start of an experience matters most.
- People forget everything but the middle.
>> Remembered wellbeing can differ from lived wellbeing because memory does not average.

## 5
**The frontier (researcher).**

**Income and happiness.** Easterlin (1974) argued that within a country richer people are happier but countries do not grow happier as they grow richer. Stevenson and Wolfers (2013) used larger datasets and found no clear plateau. The 2023 joint paper by Killingsworth, Kahneman and Mellers narrowed the gap: most people's happiness rises with income, with a levelling off for the unhappiest. Whether the effect is caused by money, or by other things that go with it, is still argued ([[correlation]]).

**Can you measure it across cultures?** Rating scales are used differently across languages and cultures, and "happiness" does not translate neatly. Work on measurement invariance asks whether a scale means the same thing in different groups; often it only partly does.

**Does a country's policy move it?** Evaluations of policies using wellbeing as an outcome are growing, for example in health and in employment, but effect sizes are small and hard to separate from background change.

**With AI.** Whether AI companions, chat assistants and recommendation systems raise or lower wellbeing is an open empirical question, with early evidence mixed and often from short studies. Whether a language model can estimate a person's or a population's wellbeing fairly, without inventing a convincing answer, is untested at scale.

Open: what wellbeing is for a person, as opposed to a population average; how to measure it without distorting it; and how to use those measures to guide systems that affect millions.

?? What did the 2023 joint paper by Killingsworth, Kahneman and Mellers conclude?
- Money has no link to happiness.
- *For most people happiness keeps rising with income; for the least happy group it levelled off.
- Happiness falls above 75,000 dollars.
- Both earlier studies were invented.
>> It found the two earlier results could both be true, for different kinds of people.

@@ what-is-psychology
say: Psychology is the scientific study of mind and behaviour, from how we see to how we get on with each other.
mixup: Psychology is not common sense with a lab coat, and it is not only therapy. It tests ideas about thinking and behaviour against evidence, and plenty of its results are surprising or turn out to be wrong when repeated.
real: In the 1880s Hermann Ebbinghaus taught himself lists of meaningless three-letter syllables and tested how many he could still recall after minutes, hours and days. Using nonsense meant earlier knowledge could not help. He found that forgetting is fast at first and then slows, and published it in 1885. It was one of the first times memory was studied by controlled experiment, and the forgetting curve is still taught.

## 1
You cannot open someone's head and see a memory, a fear or a decision. So how can anyone study them?

Think of how a doctor works out what's wrong inside you without cutting you open. She asks questions, measures your pulse, tests your reflexes, and from these clues builds a picture of what you can't see.

**Psychology** does something similar for the mind. It watches what people do and say, measures how quickly and accurately they respond, asks careful questions, and sometimes looks at brain activity. From these clues it builds and tests ideas about how we perceive, remember, feel, learn and live alongside each other.

It covers a huge range: how a baby learns to talk, why we forget, why crowds behave differently from individuals, why some people feel worried all the time.

?? How can psychology study something that cannot be seen directly?
- It cannot, so it is guesswork.
- *It infers the mind from what people do, say and measure, and tests ideas against that evidence.
- By reading minds.
- Only by scanning brains.
>> Mind is studied through behaviour and measurements that are open to everyone to check.

## 2
**Psychology** is the scientific study of mind and behaviour. "Scientific" means that claims are tested with evidence others can check, not settled by argument ([[scientific-method]]).

**Main areas.**

- **Perception and attention**: how we see and hear, and what we notice ([[vision-basics]], [[attention-mind]]).
- **Memory and learning**: how we store and use experience ([[long-term-memory]]).
- **Language and development**: how children grow ([[language-acquisition]]).
- **Social psychology**: how others shape us.
- **Clinical psychology**: understanding and treating distress.
- **Individual differences**: how and why people vary.

**Where you meet it.** Psychology shapes how schools teach, how apps are built to hold attention, how workplaces plan teams and how clinics treat worry and low mood.

**What it is not.** It is not psychiatry, which is a branch of medicine and can prescribe drugs. It is not just self-help. It is not the study of the brain alone, which is neuroscience, though the two overlap a great deal ([[mind-brain]]).

**How to think about it.** Psychologists explain things at several levels at once: biological (brain and body), psychological (thoughts and feelings) and social (people and culture). A full explanation of, say, anxiety uses all three. Because people are the subject, ethics matters too ([[ethics-research]]), and there are rival ways of seeing what the subject is ([[history-schools]]).

?? Which of these is a difference between psychology and psychiatry?
- Psychology studies only animals.
- *Psychiatry is a branch of medicine whose doctors can prescribe drugs; psychology is a wider science of mind and behaviour.
- They are the same job.
- Psychiatry has no connection to the brain.
>> Psychiatrists are medical doctors; psychologists study and treat mind and behaviour, usually without prescribing.

## 3
**Measuring a mental step by hand: Donders' method (1868).** Franciscus Donders reasoned that if one mental task contains all the steps of a simpler one plus one more, the extra time is the cost of that step.

Imagine three tasks, with illustrative average times:

| Task | What you do | Average time |
|---|---|---|
| A: simple | Press a key when a light appears | 220 ms |
| B: go / no-go | Press only if the light is red; ignore green | 280 ms |
| C: choice | Press the left key for red, the right key for green | 340 ms |

**Subtract.**

- B minus A $= 280 - 220 = 60$ ms: the time to tell red from green.
- C minus B $= 340 - 280 = 60$ ms: the time to choose between two responses.

**Premises and conclusion.** (1) Each task includes the stages of the one before. (2) Stages run one after another, without overlapping. (3) Adding a stage does not change the others. So the differences give each stage's duration.

**The catch.** Premises 2 and 3 are the weak points: mental stages may overlap, and the tasks may change more than one thing. That is why modern work treats the method as an idea to be tested and not as a stopwatch on the mind. The logic of inferring a hidden process from a visible measurement, with careful comparisons, is still how much of psychology works.

?? In the Donders example, what does the subtraction C minus B estimate?
- The time to see the light.
- *The time taken to choose between two responses.
- The time to press a key.
- The total reaction time.
>> Task C has the extra step of choosing a response, so the added time reflects that step.

## 4
**Under the hood (specialist).**

**A short history.** Wilhelm Wundt opened a laboratory in Leipzig in 1879, usually counted as psychology's founding, though others had worked earlier. William James published *The Principles of Psychology* in 1890. **Behaviourism** (Watson, 1913; later Skinner) argued that a science must study observable behaviour, not inner states, and made learning by reward and punishment central (Thorndike's law of effect). The **cognitive revolution** of the 1950s brought mental processes back, helped by George Miller's 1956 paper on the limits of short-term memory and Chomsky's 1959 review of Skinner on language ([[history-schools]]). **Cognitive neuroscience** and, more recently, big-data and computational approaches followed ([[cognitive-neuroscience]]).

**Methods.**

| Method | Strength | Limit |
|---|---|---|
| Experiment | Can show cause | May be artificial |
| Correlational study | Real-world, large samples | Cannot show cause ([[correlation]]) |
| Survey | Reaches many people | Self-report bias ([[surveys-sampling]]) |
| Case study | Rich detail on rare cases | Hard to generalise |
| Brain imaging | Links activity to tasks | Indirect, and easy to over-read |

Research designs rest on operational definitions ([[variables-operationalising]]) and on statistics to separate real effects from chance.

**Known limits.** The Open Science Collaboration (2015) tried to repeat 100 published psychology studies: 97 of the originals had statistically significant results, but only about 36 of the repeats did, and effects were on average about half the size. This reshaped practice: pre-registered plans, larger samples and shared data. Henrich, Heine and Norenzayan (2010) pointed out that most participants come from Western, educated, industrialised, rich, democratic societies, so claims about "people" may be narrower than they sound ([[culture-psychology]]).

**Where AI meets it.** Artificial intelligence grew from the same 1950s cognitive revolution and borrowed its subject: reinforcement learning descends from Thorndike's law of effect and animal learning theory ([[reinforcement]]). Now the flow also runs the other way: researchers apply psychology's experiments to language models, as Binz and Schulz (2023) did with GPT-3 on classic decision and reasoning tasks, and use psychology's measurement habits to question benchmark scores ([[evals]], [[language-model]]). Reports of "theory of mind" in models ([[theory-of-mind]]) have been contested: Ullman (2023) found they fail after trivial changes to the tasks. The analogy is loose: a model passing a test made for people does not show it solves the problem the way a person does.

?? What did the Open Science Collaboration (2015) find?
- All 100 studies repeated perfectly.
- *Far fewer repeats gave significant results than the originals did, and effects were smaller on average.
- Psychology is not a science.
- Only clinical studies were affected.
>> About 36 of the repeats were significant against 97 of the originals.

## 5
**The frontier (researcher).**

**The replication crisis and its response.** After 2015, psychology adopted pre-registration, registered reports and large multi-lab replications. Which findings hold is being sorted out case by case. Some famous effects, such as certain forms of priming, have fared badly; others replicate well. How to design studies that both are rigorous and capture real life is unresolved.

**WEIRD samples.** Henrich and colleagues (2010) argued that conclusions about human nature drawn from a narrow set of societies may not apply widely. Since then researchers have set up networks of labs across many countries, but the large majority of participants still come from a few places.

**Mind and brain.** Whether psychological explanations can be replaced by neuroscience, or stand as a level of their own, is a standing philosophical debate ([[mind-brain]]). Imaging results alone have limits: Eklund, Nichols and Knutsson (2016) showed that common statistical methods for brain scans gave too many false positives, which affected some earlier findings.

**With AI.** "Machine psychology" treats language models as subjects of experiments. Strengths: thousands of trials in minutes, and you can alter the model's inputs. Weaknesses: results change with wording, and models may have seen the tasks in training.

Open: whether psychology can have laws as stable as physics, what to make of models that pass tests built for people, and how to test claims about a mind that you cannot see.

?? What did Henrich, Heine and Norenzayan (2010) argue?
- That all humans are identical.
- *That most research participants come from a narrow set of societies, so findings may not apply to everyone.
- That psychology should stop using experiments.
- That only brain imaging is reliable.
>> A sample from a few rich Western societies cannot support claims about all people without checking.

@@ word-recognition
say: Skilled readers recognise words almost at once, using sound, spelling and meaning together.
mixup: Skilled reading is not sounding out every word, and it is not memorising every word as a picture either. Readers use both routes, and which one carries more weight depends on the word: rare and new words lean on sounding out, common ones are recognised almost whole.
real: In 2003 Philip Seymour, Mikko Aro and Jane Erskine compared children learning to read in 13 European languages. In languages with regular spelling, such as Finnish and Italian, children learned the basics of decoding within about a year. English-speaking children took much longer. English maps letters to sounds in an irregular way, so the time it takes to learn is a result of the spelling system and not of the children.

## 1
Try to read this word: "elephant". You did not say "e, l, e, ..." in your head. You knew it at once, its sound, its meaning and the grey animal with big ears, in less than a quarter of a second.

Now try a made-up word: "blint". You can read it too, but more slowly. You probably sounded it out: "bl, i, nt".

So you have two ways to read. A shortcut for words you have seen many times, which goes straight from the letters to the meaning. And a slower route that turns letters into sounds, handy for new or rare words. Skilled readers use both so smoothly that they feel like one skill. Learning to read is mostly about building the first route using the second.

?? How can you read a word faster than you could sound it out?
- You guess from the first letter.
- *Common words have been seen so often that the letters lead straight to the sound and meaning, with no sounding out.
- You do not really read, you hear.
- You memorise a picture of the page.
>> Repeated reading builds a quick link from print to sound and meaning.

## 2
**Word recognition** is how a reader identifies a written word, finding its sound, its meaning and its spelling, usually in a fraction of a second. Skilled adults read around 250 words a minute in silence, and cannot stop themselves reading a word they see.

**Three kinds of knowledge work together.**

- **Spelling (orthography)**: the letters and their order ([[writing-systems]]).
- **Sound (phonology)**: the speech sounds the word stands for ([[phonemes]]).
- **Meaning**: what the word refers to, held in a large store of known words ([[long-term-memory]]).

**Two routes.** One route turns letters into sounds by rules: "mint" is easy, a new word such as "glint" can be read. Another goes straight from the whole word to its stored meaning, and is needed for words like "yacht" where rules fail.

**Why it matters.** Phonics teaching, tests for dyslexia and reading apps all build on studies of how readers link print to sound and meaning. If word recognition is slow and effortful, a child has little attention left for understanding the sentence.

**What it is not.** It is not understanding a text. A child can decode "The ocean was iridescent" fluently and not know what it means. The "simple view of reading" (Gough and Tunmer, 1986) says comprehension needs both decoding and understanding of language.

**How to think about it.** Reading hijacks the brain's speech and object recognition systems. The printed word is a recent invention, so skill comes from training ([[language-acquisition]]).

?? Why might a child read "The ocean was iridescent" aloud smoothly and still not understand it?
- Because reading aloud is a mistake.
- *Decoding words and understanding language are separate skills.
- Because iridescent is a long word.
- Because the child is not paying attention.
>> Word recognition is necessary but not sufficient for comprehension.

## 3
**Evidence you can work out: the lexical decision task.** On each trial, a string of letters appears and you press "word" or "not a word" as fast as you can (Meyer and Schvaneveldt, 1971). Illustrative average times:

| Item | Example | Average time |
|---|---|---|
| Common word | "water" | 520 ms |
| Rare word | "wharf" | 600 ms |
| Made-up word | "wotar" | 680 ms |

**What this shows.** Common words are recognised faster than rare ones: the **frequency effect**, $600 - 520 = 80$ ms. Rejecting a made-up word is slowest of all, as if you had to search and fail.

**Priming.** With illustrative numbers, show "doctor" just before the target "nurse", and the average time for "nurse" is 540 ms; show "bread" first and it is 600 ms. The 60 ms gain shows that meaning spreads between related words in the store.

**The simple view, with numbers.** Gough and Tunmer's idea is $R = D \times C$: reading comprehension equals decoding times language comprehension, each scored from 0 to 1.

| Child | Decoding D | Language C | $R = D \times C$ |
|---|---|---|---|
| Sam | 0.9 | 0.5 | 0.45 |
| Priya | 0.5 | 0.9 | 0.45 |
| Lee | 0.9 | 0.9 | 0.81 |

Sam and Priya both read poorly, for opposite reasons, and need different help: Sam, vocabulary and spoken language; Priya, phonics. A product, not a sum, shows that nothing makes up for a zero.

?? In the table, why do Sam and Priya need different help although both have R = 0.45?
- Because they are different ages.
- *Sam's weakness is language understanding and Priya's is decoding.
- Because Lee is better.
- Because the formula is wrong.
>> The same score can come from different weak links, and the fix depends on which.

## 4
**Under the hood (specialist).**

**Word superiority.** Reicher (1969) showed that a letter is easier to identify inside a word than alone or in a random string. That is hard to explain if reading went letter by letter. McClelland and Rumelhart (1981) built an **interactive activation** model: letter features excite letters, letters excite words, and words send activation back down to support their letters.

**Two big accounts of reading aloud.**

- **Dual route** (Coltheart and colleagues, 2001): a lexical route looks up whole words; a sub-lexical route applies letter-to-sound rules. Support comes from patients: people with surface dyslexia read regular words and made-up words well, but regularise irregular words ("pint" to rhyme with "mint"), while people with phonological dyslexia read known words but fail with made-up ones.
- **Triangle or connectionist** (Seidenberg and McClelland, 1989; Plaut and colleagues, 1996): a single network learns the links between spelling, sound and meaning from examples, with no separate rule route. Regular and irregular words differ in degree, not kind, and the model reproduces frequency and regularity effects.

Both fit much of the data, and the debate continues.

**Eye movements.** Readers move their eyes in jumps of roughly 7 to 9 letters, with fixations of about a quarter of a second, and skip many short common words. In English, the useful window extends a few letters to the left and about 14 or 15 to the right of fixation (Rayner, 1998), which is why reading is quick.

**Teaching.** Reviews of the research (Rayner and colleagues, 2001; the US National Reading Panel, 2000) concluded that systematic phonics instruction helps children learn to read, particularly in English, with its irregular spelling. How best to combine it with the teaching of meaning and vocabulary is still debated.

**Where AI meets it.** The connectionist model of reading was one of the first neural network models of a human skill, and was a landmark in showing that a network could learn the "rules and exceptions" of spelling without being told them ([[network]]). A second link is tokenisation: a text model cuts rare words into pieces and keeps common words whole ([[tokeniser]]), a little like a reader's fast route for common words and slower route for the rest, though no one claims the model works as a reader does. A third is prediction: how long a reader spends on a word tracks how surprising it is, and a language model's probabilities give a measure of surprisal that predicts reading times (Smith and Levy, 2013), using [[next-token]] probabilities and [[perplexity]]. Oh and Schuler (2023) found that, beyond a point, bigger language models predict human reading times worse, which suggests that they may be using far more information than a person.

?? What does the word superiority effect show?
- Words are harder to read than letters.
- *A letter is easier to identify inside a word than alone, so reading is not strictly letter by letter.
- People cannot read nonsense.
- Short words are always faster.
>> Knowledge of the whole word feeds back to help identify its letters.

## 5
**The frontier (researcher).**

**One route or two?** Dual route and connectionist models both explain much of the data and make different predictions about patients and about languages. Perry, Ziegler and Zorzi (2007) built a hybrid, the connectionist dual process model, which tries to combine them. No account yet explains reading across all writing systems, including those that write sounds, syllables or meanings ([[writing-systems]]).

**What goes wrong in dyslexia.** The most widely supported view is that difficulties in processing speech sounds (phonological processing) are central to many cases, but other factors, such as visual attention and processing speed, are argued for in some people. Dyslexia is not a single cause, and how to tell the subtypes apart in children, early, is not settled.

**Reading and the brain.** Dehaene (2009) argued that reading recycles a region of the left visual cortex that is useful for recognising shapes, giving a "visual word form area". The region's exact role is debated. Literacy changes the brain: adults who learn to read show shifts in how they process speech.

**Language models as reading models.** Do the surprisal measures from language models explain reading because humans predict upcoming words in a similar way, or because both share statistics of language? Oh and Schuler's finding that bigger models fit worse shows that the match is not simply "more language-like, better".

Open: a model of reading that works across languages and writing systems, how best to detect and help children at risk early, and what language models can and cannot tell us about how people read.

?? What did Oh and Schuler (2023) find about large language models and reading times?
- Larger models always predict reading times better.
- *Past a certain size, larger models predicted human reading times less well.
- Language models cannot predict anything about reading.
- Reading times are unrelated to word predictability.
>> A model that predicts text better is not necessarily a better model of a human reader.
