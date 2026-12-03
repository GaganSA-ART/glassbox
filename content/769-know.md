@@ risk-ethics
say: Putting risk on other people is a moral act in its own right, so it matters who is exposed, whether they agreed, who gains and who gets to decide.
mixup: Ethics of risk is not just risk assessment. Working out how likely a harm is, is a matter of fact; deciding whether it is fair to impose that chance on particular people is a matter of values, and the numbers alone do not settle it.
real: In the late 1950s and early 1960s the sedative thalidomide was sold in dozens of countries and caused thousands of babies to be born with serious limb defects. In the United States, the reviewer Frances Kelsey at the Food and Drug Administration held back approval because she thought the safety evidence was thin, and the drug never reached the market there. The episode led to stronger drug-testing rules in the United States in 1962, and it is a standard case for asking how much risk regulators may allow other people to carry.

## 1
You are thinking of throwing a street party and lighting a bonfire. If you burn your own hand, that is your business. If a spark lands on a neighbour's roof, it is different. The neighbour never agreed to that chance, and they get none of the fun.

Most risks in life work like this. A factory chimney, a new medicine, a self-driving car on your street: someone chose to start them, someone enjoys the benefit, and someone else may bear the danger. Often these are not the same people.

The **ethics of risk** asks the questions that come with that. How much danger may we put other people in? Does it matter whether they agreed? Does it matter who gains? And who gets to decide: the person who profits, a government, a vote, or the people who might be hurt?

?? In the bonfire story, why is the spark landing on the neighbour's roof a different matter from burning your own hand?
- Because sparks are more dangerous than flames.
- *Because the neighbour carries a chance of harm that they did not agree to and get nothing from.
- Because roofs are more valuable than hands.
- Because it is always wrong to light a fire.
>> The moral difference lies in who carries the risk and whether they consented, not only in how big the risk is.

## 2
The **ethics of risk** studies when it is morally acceptable to expose people to a chance of harm. Safety standards for cars, drugs and new technology are all decisions of this kind, made for people who may not have a say.

Risk is a chance of harm, not harm itself. That creates puzzles that ordinary ethics does not face:

- **Nobody has been hurt yet.** Can you wrong someone by exposing them to danger that never turns into damage? Many people think yes, because it treats their safety as something you may spend ([[rights]]).
- **The harm lands on a few, the benefit on many.** A small chance for each person adds up to certain harm somewhere in a large population.
- **Consent matters.** A climber who accepts a risk is in a different position from a family living near a chemical plant ([[consent]]).
- **We often do not know the odds**, which makes the decision harder still ([[risk-uncertainty]]).

**How to think about it.** Ask four questions of any risk: how likely and how bad; who benefits; who carries it and did they agree; and who decided. The first is science. The other three are ethics. Practical rules of thumb such as [[risk-frameworks]] try to turn those answers into procedures, and the choice of whether to release a powerful tool is one case ([[dual-use]]). The ethics of technology applies the same questions to new inventions ([[tech-ethics]]).

**What it is not.** It is not the claim that all risk is wrong. Driving, surgery and medicine all carry risk, and refusing to act has its own victims.

?? Which of these is a question about ethics rather than about facts?
- How often does this drug cause a serious side effect?
- How many cars use this road each day?
- *Is it fair to put this chance of harm on people who do not benefit and did not agree?
- How much does the new system weigh?
>> The first three can be measured; whether the exposure is fair is a matter of values.

## 3
**A small worked comparison.** Two policies each expose people to a risk of death.

| | Policy A | Policy B |
|---|---|---|
| People exposed | 10,000,000 | 50 |
| Chance of death for each | 1 in 100,000 | 1 in 10 |
| Expected deaths | 100 | 5 |
| Exposed people agreed? | No | Yes, volunteers paid well |

Expected deaths are the chance multiplied by the number exposed: $10{,}000{,}000 \times 0.00001 = 100$ for A, and $50 \times 0.1 = 5$ for B.

A simple "add up the expected harm" rule says B is far better. But many people feel B is the more worrying one, because each person faces a one in ten chance, while others feel A is worse because millions never agreed. The table shows that the numbers are not the whole argument. Three further things change the verdict:

1. **Consent.** If the volunteers understand the risk, the harm to them looks less like an imposition.
2. **Who gains.** If A's benefit goes to people who are not in the exposed group, that is a fairness problem ([[distributive-justice]]).
3. **Whether the harm is concentrated.** Ten million people each at one in 100,000 are a very different thing from fifty at one in ten, even if the totals are the same kind of quantity.

**A real rule of thumb.** Many safety regimes use a rough line: a risk to any one person of death in a year of about one in a million is treated as negligible, while risks far above that need justification. Such lines are agreements, not discoveries, and different countries draw them differently.

?? In the table, why is the "expected deaths" figure for Policy A 100?
- Because 100 people agreed to the risk.
- *Because 10,000,000 people each face a 1 in 100,000 chance, and 10,000,000 × 0.00001 = 100.
- Because Policy A is more dangerous than Policy B for each person.
- Because 100 is the legal limit.
>> Expected harm is the chance for each person multiplied by the number of people exposed.

## 4
**Under the hood (specialist)**

**The main accounts.** Philosophers who work on risk, such as Sven Ove Hansson in *The Ethics of Risk* (2013), start by showing why simple rules fail.

- **Expected value.** Add up probability times harm and compare it with the benefit. It is easy to apply, but it ignores who carries the risk, treats a small chance of a huge harm like a large chance of a small one, and cannot say what to do when odds are unknown.
- **Rights-based views.** Imposing a risk on someone without their consent can violate their rights, even if the harm never comes. The difficulty is that almost any activity imposes some risk, so a strict version of the rule would forbid driving.
- **Contractualism.** Scanlon-style views ask whether a principle could be justified to each person affected. For risk, a live debate is whether to judge fairness before outcomes are known (ex ante: does each person face an acceptable chance?) or after (ex post: did someone end up worse off?). Johann Frick's work on social risk argues these two angles give different answers.
- **Precaution.** The precautionary principle says to act against possible serious harm even when evidence is incomplete. Critics point out that every option has risks, so "be cautious" does not say which way caution points.
- **Hansson's conditions.** One practical set of tests for acceptable imposition asks whether the exposed people are also those who gain, whether there is reciprocity (everyone imposes similar risks on everyone), and whether they have had a fair chance to take part in the decision.

**How people actually judge risk.** Paul Slovic and colleagues showed from the 1970s that public judgement tracks "dread" (is it catastrophic, involuntary, uncontrollable?) and "unknown" (is it new, unseen, poorly understood?), not just expected deaths. Experts who dismiss such judgement as irrational miss the fact that voluntariness and fairness are real moral features.

**Where AI meets it.** The most direct links are to [[risk-frameworks]], where companies set thresholds for how dangerous a model may be before it is released, and to [[dual-use]], the case of capabilities that help many and could harm a few. Decisions about deploying a system that may be wrong a small percentage of the time are risk impositions on the people it is used on ([[fairness]], [[alignment]]). The fit is close for deployment decisions. It is looser for catastrophic or open-ended risks, where nobody has reliable odds and the "expected harm" language gives false precision.

?? Why does a pure expected-harm calculation struggle as an account of risk ethics?
- It always gives the wrong answer.
- It cannot be calculated for any real case.
- *It ignores who carries the risk, whether they agreed, and cases where the odds are unknown.
- It only works for medical risks.
>> The same expected total can be fair or unfair depending on consent and distribution, which the total hides.

## 5
**Open problems.**

**Ex ante or ex post.** Is a policy fair if everyone faced an acceptable chance, even though some people were in fact harmed? Or does the harm that did happen change the verdict? Frick (2015) argued that a contractualist view forces a choice, and each choice has costs.

**Aggregating tiny risks.** If a million people each face a one-in-a-million risk, are we obliged to treat the expected loss of one life like the certain loss of one life? Many say no, some say yes, and the answer matters for everything from food additives to road design.

**Who decides.** Technical risk assessments often hide value choices in their assumptions. Hansson argued that the people affected should have a say in those choices, not just in the final decision. Slovic's work shows the public and experts weigh risk differently, but it does not settle whose weighing should count.

**Unknown odds.** For many new technologies nobody can say how likely harm is. Different positions recommend acting cautiously, acting while watching closely, or accepting the risk for the benefit. None has won.

**Where it meets AI.** There is no accepted way to set a fair risk threshold for a model whose failures are hard to predict and whose victims may be people who never used it. Whether companies writing their own thresholds, governments, or affected communities should set them is an open question of legitimacy as much as safety.

?? What question does the ex ante and ex post debate ask?
- Whether risks should be measured in years or in lives.
- Whether experts or the public should assess risk.
- *Whether a risk is fair if each person faced an acceptable chance, or only if nobody in fact ended up worse off.
- Whether harm is worse than lost benefit.
>> One view judges the chance people faced before the outcome; the other judges what actually happened.

@@ scientific-realism
say: Scientific realists hold that our best theories are roughly true of the world, including parts we cannot see, while anti-realists say they are tools for predicting what we can observe.
mixup: Realism is not the claim that science is certain or never wrong. A realist can accept that theories are revised and still say that the successful ones get close to the truth about what exists.
real: Around 1908, the French physicist Jean Perrin measured the jittery motion of tiny particles in liquid and used it to estimate the number of molecules in a given amount of substance. His results agreed with estimates made by quite different methods, such as radiation and electrical measurements. The chemist Wilhelm Ostwald, who had doubted that atoms were real, wrote soon after that the evidence now justified treating them as real. Many realists use this agreement of independent methods as their best example.

## 1
A friend tells you about a creature in a dark cave. You cannot see it, but every night the food disappears, there are claw marks, and the dog will not go in. A hidden animal explains all of this very neatly. Is the animal really there, or is it just a convenient story that fits the clues?

Science faces this all the time. We cannot see electrons, atoms or dark matter. We see dials move, tracks in detectors, and light bending. We then build a theory about things behind the evidence.

**Scientific realism** says that when such a theory works very well, the things in it are probably really there. The opposing view says the theory is a very good tool for predicting what we will see, and that is all we are entitled to say.

?? What is the main question in the realism debate?
- Whether scientists are honest.
- *Whether the unseen things in successful theories really exist, or the theories are only good tools.
- Whether telescopes are accurate.
- Whether science can ever be used.
>> The argument is about how to read a theory's talk of things we cannot observe.

## 2
**Scientific realism** is the view that mature, successful scientific theories are approximately true about the world, including about things that cannot be observed directly, and that the unobservable things they talk about, such as atoms or fields, exist.

The main opposing family is **anti-realism**. Instrumentalists say theories are tools: instruments for organising and predicting observations, and neither true nor false of hidden things. Bas van Fraassen's "constructive empiricism" is more careful: take a theory at face value, but believe only that it is correct about what can be observed.

The debate shows up when we ask whether things we cannot see, such as atoms or dark matter, are discovered or merely modelled.

**The realist's best argument** is the "no miracles" argument: if a theory predicts new surprising results over and over and yet was not at least roughly right about the world, its success would be a miracle ([[scientific-explanation]]).

**The anti-realist's best arguments** are two. First, theories have been successful and then thrown out, so success is a poor guide to truth. Second, different theories can fit all the same evidence, so evidence cannot tell us which hidden story is correct ([[underdetermination]]).

**How to think about it.** Ask what each side thinks a good scientific explanation is. A realist wants an explanation to say how things really are. An anti-realist is satisfied if it organises what we see. Where they differ is in how far beyond observation we may go, and the line between "seen" and "unseen" is itself blurry.

?? What does a constructive empiricist believe about a successful theory?
- That it is true in every detail.
- That it is useless.
- *That it should be read literally, but we should only believe what it says about observable things.
- That it is true only for scientists.
>> Van Fraassen's view accepts the theory's content but limits belief to what can be observed.

## 3
**The two arguments laid out.**

*The no-miracles argument.*
1. Our best theory about atoms predicts many new results correctly, including some that were surprising when made.
2. If the theory were not roughly true, such success would be an extraordinary coincidence.
3. Coincidences on that scale are not a good explanation.
4. So the theory is probably roughly true.

*The pessimistic induction.*
1. Many past theories were successful in their day: the caloric theory of heat, the luminiferous ether, and the crystalline spheres of old astronomy.
2. We now think their central terms did not refer to anything real.
3. So our present successful theories are probably also wrong about what exists.

**A tiny underdetermination case.** You watch a point moving along a line for a minute and record its position every second. Two rival theories fit all 60 readings: "it moves at constant speed" and "it moves at constant speed but, between seconds, it makes a tiny sideways wobble too small to measure." Both predict all 60 readings. Every observation you could make with that equipment fits both, so the choice between them is not forced by evidence. Scientists choose the simpler one, but a realist has to explain why simplicity points to truth.

**A realist reply to the pessimistic induction.** Say that it is the parts of the old theories that did the predicting that survived. For instance, the equations of Fresnel's old wave theory of light turned up again, as a special case, in Maxwell's later theory. This "keep the working parts" move leads to structural realism (below).

?? In the pessimistic induction, what do the examples of caloric and the ether show?
- That science never makes progress.
- *That theories once thought successful were later judged wrong about what exists.
- That theories about heat are always correct.
- That experiments are unreliable.
>> They are offered as evidence that success has not guaranteed truth about hidden entities.

## 4
**Under the hood (specialist)**

**Main positions.**

- **Standard realism.** Putnam (1975) formulated the no-miracles argument: realism is the only view that does not make the success of science a miracle.
- **Anti-realism from history.** Larry Laudan's 1981 paper argued that the history of science is full of successful theories whose central terms do not refer, so success does not reliably indicate truth.
- **Constructive empiricism.** Van Fraassen (1980) says science aims at being empirically adequate, saving the observable phenomena, not at truth about the unobservable. Critics say the observable/unobservable line is vague, since we "observe" with microscopes.
- **Structural realism.** John Worrall (1989) proposed that what survives theory change is structure, shown in equations, not the nature of the things. Critics ask whether structure can be separated from the things that have it.
- **Entity realism.** Ian Hacking (1983) argued that we are justified in believing in electrons not because of a theory but because we use them: we can spray them to change other things. Realism about what we can manipulate, not about whole theories.
- **Unconceived alternatives.** P. Kyle Stanford (2006) argued that scientists have repeatedly failed to think of alternatives that later fitted the evidence as well, which is a sharper version of the underdetermination worry.

**Methods used.** Realism is argued, not measured. Evidence comes from the history of science, studies of how independent methods converge (Perrin's several routes to the same number for molecules), and case studies of theories that survived radical change.

**Where AI meets it.** There are loose, specific bridges. A neural network predicts well without any human-readable theory; whether the "features" found by [[interpretability]] work are things the network really represents, or only a convenient description from our side, repeats the realism question about a new kind of object. Scientific programs such as AlphaFold predict protein shapes very well without giving an explanation we can read, which pushes the question of whether prediction alone counts as understanding ([[scientific-explanation]]). The analogy is loose: a model is not a theory of the world in the same sense, and nobody claims the network's weights are about electrons.

?? What is Hacking's argument for entity realism?
- Theories are always true.
- *We can reasonably believe in an entity we can use to bring about other effects, even if we doubt the theory about it.
- Entities cannot be known at all.
- Only philosophers can decide what is real.
>> If you can spray electrons to change something else, they are doing causal work, so they are real.

## 5
**Open problems.**

**Can success tell us anything?** The no-miracles argument has a circular look: it uses an inference to the best explanation to defend inference to the best explanation. Realists reply that all reasoning faces the same worry. The pessimistic induction in turn has been criticised for counting too many old theories as "successful" in a way that modern realists would not accept. Neither side has a knock-down case.

**How much of a theory is trusted.** Realists now mostly defend "selective" realism, believing the parts that did the work. Philosophers still disagree on how to pick those parts without looking back at what survived, which is hindsight.

**Unconceived alternatives.** Stanford (2006) argued that history gives us reason to think there are rival theories we have not yet imagined. Defenders respond that modern science is better at testing hypotheses than past science was, a claim hard to test.

**Where it meets AI.** As machine learning is used to make discoveries, the question of whether a prediction without a theory counts as knowledge becomes practical. Interpretability work (finding the concepts inside a network) raises the question whether those concepts are discovered or imposed. So far there is no agreed answer, and philosophers of science are only starting to treat model internals as the kind of thing realism could apply to.

?? What is Stanford's problem of unconceived alternatives?
- Theories have too many variables.
- *Scientists have often failed to imagine rival theories that later fitted the evidence as well, so our current best theory may also have unseen rivals.
- Alternatives are never published.
- Nobody wants to test them.
>> It sharpens the underdetermination worry using the history of science.

@@ self-narrative
say: On the narrative view, much of who you are is made by the story you tell about your life, which gives your past a shape and your future a direction.
mixup: A life story is not a diary or a list of facts. It is a selective, rebuilt account with a plot, and the same events can be told in more than one way.
real: In the 1980s the Australian therapist Michael White and the New Zealand therapist David Epston developed narrative therapy. They asked people to notice the story in which a problem had cast them, such as "I am a failure", and to find events that did not fit it and build a different account. It is now taught and practised widely, and it rests on the idea that the way people tell their lives affects how they live them.

## 1
Think of how you would introduce yourself at a family gathering after ten years away. You would not read out every day. You would pick moments: the move, the job you left, the time you got lost and found a friend. You would join them with reasons: "after that, I decided to...".

Nobody could check that account against every hour you lived. It is a story, with a beginning, turning points and a direction. And it matters. Two people with very similar lives can feel quite different about themselves because they tell the story differently: one as a string of lucky escapes, the other as a string of near misses.

The **narrative view of the self** says that this storytelling is not just a report on who you are. It is part of what makes you who you are.

?? What does the narrative view of the self say about the stories we tell of our lives?
- They are always true records.
- They are only for entertainment.
- *They help to make up a person's sense of who they are.
- They matter only to writers.
>> The view treats self-telling as part of identity, not just a description of it.

## 2
The **narrative view** holds that a person's identity is made, at least in part, by the story they tell, and live by, about their life. That story picks out events, links them as cause and effect, and gives them meaning.

Therapists, memoir writers and psychologists who study life stories all work with the idea that people make sense of themselves by the story they tell.

It is one answer to the old puzzle of what keeps you the same person over time ([[personal-identity]]). Rivals say it is your body, your brain, or a chain of overlapping memories. The narrative answer says it is a continuing story that you can own.

**Why memory matters here.** Life stories are built from memory, and memory is not a recording. We rebuild each memory when we recall it, so the story can shift ([[reconstructive-memory]]).

**What it is not.** It does not say you can be anyone you like by telling a nicer story. Other people, evidence and your own later actions push back. It also does not say you literally think of your life as a novel all the time.

**How to think about it.** The self here is more like an ongoing author-and-character than a fixed object. You are both the person things happen to and the person who narrates them, and the story changes as new events arrive.

?? Why does the idea of reconstructive memory put pressure on the narrative view?
- Because narratives are never written down.
- *Because the memories the story is built from are rebuilt each time, so the story can drift.
- Because memory is always perfect.
- Because stories are only about the future.
>> If the raw material is rebuilt on each recall, the account of who you are may not stay fixed.

## 3
**One set of events, two stories.** Take five facts about someone:

1. At 17 she failed her school exams.
2. At 19 she worked in a bakery.
3. At 21 she started evening classes.
4. At 25 she qualified as a nurse.
5. At 30 her father fell ill and she nursed him.

*Story A, the redemption plot.* "I failed, hit bottom, and then found my path. The baker's shift taught me that I could work hard, the classes proved I could learn, and nursing became my calling."

*Story B, the contamination plot.* "Everything that came after failing the exams was shaped by it. I took a lesser path and ended up doing nursing because the better doors had shut."

Both stories use the same five facts. They differ in how they link them, what they emphasise and what they say the facts mean. The psychologist Dan McAdams studies exactly this, calling these shapes "redemption" (bad turns into good) and "contamination" (good turns into bad). Studies, mostly correlational, find that people who tell more redemption-style stories about their lives tend to report higher well-being, though we cannot say from that alone which causes which.

**A memory check.** In a famous 1974 experiment, Elizabeth Loftus and John Palmer showed people a film of a car crash and asked how fast the cars were going when they "smashed" into each other, or "hit" each other. People given "smashed" gave higher speed estimates, about 41 miles per hour against about 34 for "hit", and were later more likely to say they had seen broken glass, which was not in the film. A single word changed the memory.

?? In the five-fact example, why can Story A and Story B both be told honestly?
- Because one of them must be a lie.
- Because the facts are unclear.
- *Because the facts leave room for different links and emphasis, and the story supplies the meaning.
- Because the person was two people.
>> The events are fixed; their meaning comes from how they are connected and weighed in the telling.

## 4
**Under the hood (specialist)**

**Philosophical versions.**

- **Narrative self-constitution.** Marya Schechtman (1996) argued that a person's identity consists in having an implicit self-narrative, that other people's picture of you fits with it, and that you can make sense of your own actions through it.
- **MacIntyre's view.** Alasdair MacIntyre in *After Virtue* (1981) held that actions are intelligible and lives have a point only within a story, since we are the characters of narratives we did not entirely write.
- **Dennett's "centre of narrative gravity".** Daniel Dennett (1992) said the self is like the centre of gravity of an object: a useful abstraction we get by telling stories about our own behaviour, not a thing hidden inside. This gives the story a weaker status: it is a construct, not a substance.
- **Strawson's reply.** Galen Strawson, in "Against Narrativity" (2004), argued that not everyone experiences their life as a story, and that a good life need not be a storied one. Some people live "episodically", with little sense of a story joining past and future.

**Psychological research.** McAdams's "life story interview" asks people for chapters, high points, low points and turning points, and codes them for themes such as agency, communion and redemption. His model proposes that adults form a narrative identity from late adolescence. The findings are real but mostly correlational. Tests with people prompted to retell their story in a new way are fewer, and some effects are small. As with much work in personality psychology, caution about over-reading is sensible.

**Link to therapy.** Narrative therapy asks people to "re-author" problem-saturated stories. Evidence for its effect is moderate and uneven, and, as with other talking therapies, studies differ in quality.

**Where AI meets it.** A link exists where software keeps a memory and shows it back. An assistant with a long-term [[memory]] of a user builds a running account of that person, and what it chooses to keep, summarise and drop shapes what it then says. The parallel to a human life story is loose: the system has no stake in the story, and the user's own account may differ. Still, it raises a practical question about who gets to edit a person's record.

?? What is Galen Strawson's objection to the narrative view?
- That stories are always false.
- That memory is perfect.
- *That not everyone experiences their life as a story, and a good life need not be a storied one.
- That therapists are unreliable.
>> He argues the narrative view is not true of everyone, which weakens it as a general account of selfhood.

## 5
**Open problems.**

**Is the story the self, or only a tool for it?** Schechtman says identity consists in narrative; Dennett treats the narrative self as a useful fiction; Strawson says many people lack the narrative sense altogether. The three do not agree on whether a self needs a story or merely tends to produce one.

**Truth and distortion.** If memory is rebuilt, a life story can drift, flatter or invent. Cases of false memories, studied by Elizabeth Loftus and others, show that people can come to hold detailed memories of events that did not happen. A narrative view has to say whether a self built on distorted material is still a real self, and how far "owning your story" can be separated from getting it right.

**Cause or correlation.** Links between redemptive stories and well-being are real in many studies. Whether telling the story causes the well-being, or well-being causes the story, is less clear. Trials of story-editing interventions are small and mixed.

**Culture.** The kinds of plot people tell vary by culture. Work in cultural psychology suggests some cultures value individual arcs of change more than others, so McAdams-style coding may fit some groups better than others.

**Where it meets AI.** Language models can generate life stories on request, and systems that keep records of what users have said blur the line between a person's story and a profile built for them. Whether a story told for you counts as yours is open.

?? What is the main difficulty in saying redemptive stories cause well-being?
- Redemptive stories are rare.
- *Studies mostly show a link, and it is unclear whether the story causes the well-being or the reverse.
- Well-being cannot be measured.
- Nobody tells stories.
>> Correlation alone does not tell us which direction, if either, the influence runs.

@@ ship-of-theseus
say: If every part of a thing is replaced one by one, we can ask whether it is still the same thing, and what would make it so.
mixup: The puzzle is not about wood or ships. It is about what we mean by "the same", and different answers fit different jobs: for a legal title, a repair and a person we might reasonably decide differently.
real: The Greek writer Plutarch, about 2,000 years ago, recorded that the Athenians kept the ship of Theseus for centuries by replacing its old timbers with new ones, so that philosophers argued over whether it was still the same ship. A living case is the Ise Grand Shrine in Japan, which is rebuilt on a neighbouring site every twenty years, a tradition kept up for well over a thousand years, with the 62nd rebuilding finished in 2013. Visitors and worshippers treat it as one shrine.

## 1
A boat sits in a harbour. Over the years a plank rots and is swapped for a new one. Then another. Then another. After thirty years, not one original plank is left. Is it the same boat?

Most people say yes at the start, when only one plank is new. Most would hesitate when none of the original is left. Somewhere in between, the answer seems to slip, and nobody can say where.

Now add a twist. Suppose someone collected every old plank and, after the last swap, put them together into a boat of their own. Now there are two boats. Which one is the original?

This puzzle is called the **ship of Theseus**. It asks what makes something the same thing through change.

?? What makes the ship of Theseus a puzzle?
- Nobody knows how to build ships.
- *Both "same boat" and "different boat" seem defensible once every part has been swapped.
- Planks cannot be replaced.
- Old ships always sink.
>> Gradual change leaves no clear point at which the thing stops being itself.

## 2
The **ship of Theseus** is a puzzle about identity over time: if every part of a thing is replaced one by one, we can ask whether it is still the same thing, and what would make it so.

It matters because we rely on things staying the same through change. A river, a company, a football club, a person: all of them swap their parts. It appears in law and engineering, for example when a rebuilt building or a software system with every line changed is still called the same one.

Two ideas of "same" are in play:

- **Numerical identity**: one and the same thing, not two. This is what the puzzle is about.
- **Qualitative identity**: exactly alike. Two new ships rolling off one production line are alike but not one ship.

**The main answers.**

- **It stays the same**, because what matters is the continuous history of repair, not the material.
- **It stops being the same** once the parts are gone, because a thing is its parts.
- **It depends**: "same ship" means different things for different purposes, such as ownership, safety or sentiment.

**How to think about it.** The puzzle is not really about ships. It asks what we are tracking when we track a thing: its stuff, its shape, its function, or its history. The same puzzle returns for people, whose cells and memories change ([[personal-identity]]), and in its sharpest form with copies ([[teletransport]]).

?? Which of these is an example of two things being qualitatively identical but not numerically identical?
- One ship in two different harbours.
- *Two ships built from the same plan that look exactly alike.
- A ship before and after a repaint.
- A ship and its name.
>> They are alike in every respect, but they are two, not one.

## 3
**The puzzle as an argument.** Philosophers lay it out so you can see which premise to reject.

1. Replacing one plank of a ship leaves it the same ship.
2. If replacing one plank leaves it the same, then replacing each plank in turn, one at a time, leaves it the same at each step.
3. So after all planks are replaced, it is still the same ship.
4. But the rebuilt ship shares no matter with the original. And if the old planks are reassembled, that reassembled ship is made of exactly the original matter.
5. A thing cannot be identical to two different things that are not identical to each other.

You are forced to give up something: that one-plank changes keep identity (leading to a thing being its matter), that a chain of small changes keeps identity (the chain, or "sorites", reasoning), or that identity must be one-to-one.

**The two-ship version, as a table.**

| Candidate | Same matter as the original? | Continuous history of repair? |
|---|---|---|
| Ship A, repaired in the harbour | No | Yes |
| Ship B, rebuilt from the old planks | Yes | No |

If you value continuous history, A wins. If you value matter, B wins. Thomas Hobbes pointed out this version in the 1600s. A third answer says neither is the original, or both can claim a share.

**A test you can use.** Ask what the identity claim is for. If you are deciding who owns a boat, continuity of care is the sensible test, and B's builder has little claim. If you are deciding whether the museum holds the real artefact, matter may be the better test. The puzzle looks different once the purpose is stated.

?? In the two-ship version, why do Ship A and Ship B both seem to have a claim to be the original?
- Because both are the same colour.
- *Because A has the continuous history and B has the original material.
- Because A and B are the same ship.
- Because neither has any planks.
>> Each satisfies one common test of sameness, but not the other.

## 4
**Under the hood (specialist)**

**Main theories of persistence.**

- **Endurantism.** A thing is wholly present at each moment of its existence. It survives change in parts because its identity is tied to something other than its parts, such as its form or its kind. Critics ask what that something is.
- **Perdurantism (four-dimensionalism).** A thing is a four-dimensional whole stretched through time, with a temporal part at each moment. Ted Sider (2001) and David Lewis defended this. On this view the ship is a "worm" through time, and the ship of Theseus puzzle becomes a question about which worm we are naming. Both A and B may exist and overlap early in their histories.
- **Sortal-relative identity.** David Wiggins (1980) argued that identity depends on the kind of thing it is: for a ship, a certain sort of continuity counts. Some, following Geach, go further and say identity itself is relative to a kind.
- **Mereological essentialism.** Roderick Chisholm held that a thing has its parts essentially, so any replacement produces a new thing, and our ordinary talk is loose.
- **Conventionalism.** There is no further fact. We decide which way to talk for practical reasons, and different communities may decide differently.

**Logic of identity.** The puzzle uses two properties of identity, transitivity and Leibniz's law (identical things share all properties). They are why the "two ships" version bites: if A and B were both identical to the original, they would be identical to each other, but they have different properties (for instance, different locations).

**Where AI meets it.** The idea fits software and machine learning more neatly than it first seems. A programme whose code is replaced file by file is a ship of Theseus; teams argue over whether a rewritten system is "the same system". A model whose weights are updated or fine-tuned step by step raises the same question: is it still the same model, and does it keep a name? The analogy is loose in one respect: unlike planks, files and weights can be copied exactly, which makes the "two ships" version the normal case, not a rare one ([[teletransport]]).

?? How does perdurantism answer the ship of Theseus puzzle?
- It says the ship is made only of its current parts.
- *It treats a ship as extended through time, so the puzzle becomes a question about which extended object we mean.
- It says ships do not exist.
- It says identity can be shared among many ships.
>> On this view the ship is a four-dimensional whole, and different "worms" may overlap and share early parts.

## 5
**Open problems.**

**Is there a fact of the matter?** Realists think there is a true answer, which we try to find, though we may not know it. Conventionalists say the question has no answer beyond practical choices. Vagueness complicates both: if there is no sharp point at which the ship changes, many philosophers worry that "same" becomes vague, and then identity, which looks all-or-nothing, seems to have blurry edges.

**Identity and what matters.** Derek Parfit (1984) argued that questions about identity can be empty, and that what we care about in survival is continuity and connection, not a further fact of identity. Applied to ships, this suggests the puzzle disappears once we describe the facts about parts and continuity. Others reply that identity matters in itself, especially for persons.

**Law and practice.** Courts and registries decide such cases all the time: whether a rebuilt monument is the original, whether a restored vehicle keeps its title, whether a company that has replaced all its staff and owners is the same company. They typically rely on purpose-specific tests, not a single theory.

**Where it meets AI.** There is no accepted rule for when a retrained or heavily modified model counts as the same model, though names and version numbers carry legal and practical weight. Philosophers have only begun to ask whether artefacts that can be exactly copied need a different account of identity from ships.

?? What did Parfit (1984) argue about questions of identity?
- They always have a clear answer.
- *In some cases they can be empty, and what matters is continuity and connection rather than a further fact of identity.
- They only apply to ships.
- They can be answered by counting parts.
>> He argued that once the facts about continuity are stated, there may be nothing left to ask.

@@ social-contract
say: Social contract theories explain and judge the state by asking what free people would agree to, or have agreed to, in order to live under shared rules.
mixup: The social contract is not a real document that people signed. It is a way of testing whether rules and rulers can be justified to the people who live under them, and most thinkers say the "agreement" is imagined or implied.
real: Thomas Hobbes published *Leviathan* in 1651, after the English civil wars, arguing that without a common power life would be a constant state of war of everyone against everyone, and that people would rationally agree to obey a sovereign. In 1776 the American Declaration of Independence stated that governments get their just powers from the consent of the governed, an idea strongly shaped by John Locke's *Two Treatises of Government* (1689). The same idea of agreement in the background of lawful rule has shaped modern constitutions.

## 1
Imagine a village with no rules. Each farmer would like to keep a stick by the door against thieves. But each farmer also knows that the neighbour's stick may be used on them. Everyone lives in fear and nobody sleeps well.

One evening they gather and say: "Let's all put the sticks down, and let's choose someone to settle disputes and punish theft." Each gives up some freedom, and each gets safety back.

Nobody signed anything, and no such meeting ever happened. But the story explains something: why we might accept rules and rulers, and what rules we would reject. This kind of story is a **social contract**. It asks whether a state could be justified to the people who live under it.

?? What is the point of the village story?
- To prove a real meeting happened.
- *To test whether shared rules and rulers could be justified as something people would agree to.
- To show that farmers need sticks.
- To explain how villages are named.
>> The story is a thought experiment about justification, not a history.

## 2
**Social contract theory** explains the state, and judges it, by an agreement among people to live under shared rules. The agreement may be real, implied or only imagined as a test. Constitutions and the idea that government rests on the consent of the people draw on this thinking.

**The questions it answers.**

- Why should I obey the law? Because you would have agreed, or have agreed, to a system that makes you and others safer and more free.
- What may a state do? Only what such an agreement could cover; a ruler who breaks the terms loses authority ([[legitimacy]]).
- What would fair rules look like? The ones everyone could accept if they stood to lose or gain equally.

**Why it needs a "before".** The theory usually starts from a "state of nature", life without government, and asks what people would gain from leaving it. One reading says people accept rules because acting alone leaves everyone worse off ([[prisoners-dilemma]]). The result is the set of [[institutions]] that make cooperation possible.

**What it is not.** It is not a claim about history, and it does not say that you personally signed anything. Critics ask whether an agreement nobody made can bind anyone, which is the problem behind much of the theory.

**How to think about it.** Think of a contract as a test of fairness. Instead of asking "who has power?", it asks "could these rules be justified to each person who must live under them?"

?? Why do social contract thinkers imagine a state of nature?
- Because they think it was a happy time.
- *To ask what people would gain by agreeing to rules and what they would give up.
- To describe a time before language.
- To avoid discussing laws.
>> The no-government baseline shows what the rules are for and what they must beat.

## 3
**A small bargain, laid out as a table.** Two farmers, each deciding whether to keep a weapon ("arm") or put it down ("disarm"). Payoffs are points of safety, higher is better, with the first number for Farmer 1.

| | Farmer 2 arms | Farmer 2 disarms |
|---|---|---|
| **Farmer 1 arms** | 2, 2 | 4, 0 |
| **Farmer 1 disarms** | 0, 4 | 3, 3 |

Reading the table: whatever the other does, arming gives you more (if they arm: 2 beats 0; if they disarm: 4 beats 3). So both arm, and both get 2. But both would prefer 3 and 3. This is the structure of a prisoner's dilemma.

**What the contract does.** A rule backed by a judge who punishes anyone who arms changes the payoffs. Say being caught costs 3 points. Then "arm" gives 2 − 3 = −1 if the other arms and 4 − 3 = 1 if the other disarms, while disarming still gives 0 or 3. Now disarming is best whatever the other does, and both end up at 3, 3.

**Hobbes's argument in short.** In the state of nature everyone fears everyone, so everyone arms. A sovereign with enough power to enforce the rules breaks the trap. The cost is that you give up freedom to the sovereign.

**What the table leaves out.** It assumes the judge cannot be bribed and does not abuse power. Locke's reply was that a sovereign can become a bigger danger than the neighbours, so the contract must limit rulers, and people keep a right to resist one who breaks it.

?? In the table, why do both farmers end up with 2, 2 when 3, 3 is better for both?
- Because they are foolish.
- *Because each does better by arming whatever the other does, so both arm.
- Because the judge forces them to arm.
- Because 3, 3 is not possible.
>> Arming is the better choice for each regardless of the other's, though both lose by choosing it.

## 4
**Under the hood (specialist)**

**The classic versions.**

- **Hobbes (1651).** A fearful state of nature leads people to hand power to an absolute sovereign. Security justifies obedience.
- **Locke (1689).** People have natural rights to life, liberty and property, and form government to protect them. Rulers who violate the terms may be resisted.
- **Rousseau (1762).** Legitimate law expresses the "general will" of citizens who rule themselves, so obeying it is a form of freedom.
- **Kant.** The contract is an idea of reason: a test of whether a law could have been agreed to by a whole people.
- **Rawls (1971).** In *A Theory of Justice*, parties in an "original position" choose principles of justice from behind a "veil of ignorance" that hides their own place in society, so that they choose fairly.
- **Gauthier (1986).** In *Morals by Agreement*, rules are what rational self-interested people would agree to for mutual advantage.
- **Scanlon (1998).** Contractualism in ethics: an act is wrong if it breaks principles no one could reasonably reject.

**Standard objections.**

- **Hume (1748)** in "Of the Original Contract": nobody consented historically, and simply living in a country or not leaving it is a poor sign of agreement, since most people cannot move.
- **Hypothetical consent.** Ronald Dworkin (1973) argued that a hypothetical contract is not a weaker form of real contract but no contract at all, so an imagined agreement cannot bind anyone by itself.
- **Exclusion.** Carole Pateman (*The Sexual Contract*, 1988) and Charles Mills (*The Racial Contract*, 1997) argued that real social contracts excluded women and non-white people from the "people" who agreed, so the theory's story hides the unfair parts of how states were made.

**Formal links.** Game theory formalises the state-of-nature argument as a coordination or prisoner's dilemma problem ([[prisoners-dilemma]]). Rawls's choice under the veil is a decision problem in which nobody knows their own position, and many people read it as favouring protecting the worst-off.

?? How does Rawls's veil of ignorance work as a test of fair rules?
- It asks the richest person to decide.
- *Choosers do not know their own place in society, so they cannot tailor the rules to their own advantage.
- It hides the rules from the public.
- It requires a unanimous vote of experts.
>> Not knowing where you would end up pushes you to choose rules you could live with in any position.

## 5
**Open problems.**

**Consent that nobody gave.** Real, explicit consent is rare. Tacit consent (staying in a country) is weak because leaving is costly. Hypothetical consent (what you would agree to) seems not to bind anyone. Some philosophers drop consent and justify the state by its fairness or its benefits, which leaves the contract only as a way of speaking.

**Who is in the "we"?** Pateman and Mills, as above, argued that the contract was designed for some people and exploited others. Later work asks how to include those outside the usual "we": future generations, foreigners, animals, people with severe disabilities (a challenge Martha Nussbaum pressed against Rawls's version in *Frontiers of Justice*, 2006).

**Legitimacy without agreement.** A state may be accepted because it works. Whether acceptance is enough, or whether people must have a real say, is argued between consent theories and those who base legitimacy on outcomes or on public reasons ([[legitimacy]]).

**Where it meets ideas of current interest.** The question of who agreed to the rules turns up wherever large groups are governed by systems they did not design, such as online platforms with terms of service that few read. Some writers call these "contracts" in a loose sense. Whether clicking "accept" is anything like consent in the contract tradition is argued, and most would say it is not.

?? What was the point of Pateman's and Mills's criticism?
- That contracts are too short.
- *That the real agreements behind states left out women and non-white people, so the theory's story hides injustice.
- That nobody reads contracts.
- That Rousseau was wrong about the general will.
>> They argued the "people" in the contract were not everyone, and the theory should be read with that in mind.

@@ speech-acts
say: Saying something can be doing something, as when a person promises, warns, names a ship or says "I do".
mixup: Not every sentence describes the world. Calling "I promise" a true or false report of a promise misses the point: saying it is how the promise is made, and the question is whether it works, not whether it is true.
real: The philosopher J. L. Austin gave the 1955 William James Lectures at Harvard on this idea, and they were published after his death as *How to Do Things with Words* (1962). He started from sentences such as "I name this ship the Queen Elizabeth" and "I bet you sixpence it will rain tomorrow", noticing that uttering them, in the right setting, performs the act instead of reporting it.

## 1
At a wedding, one person says "I do", and a few seconds later two people are married. Nothing was described. Nothing was reported. The words themselves changed things.

The same goes for a judge who says "guilty", a captain who says "I name this ship", or you saying "I promise I'll be there". Before the words, no promise existed; after them, one does, and you can be blamed for breaking it.

We usually think of speech as telling people things. But a lot of what we say is closer to pressing a button than describing a scene. Philosophers call this idea **speech acts**: saying is a kind of doing.

?? In which of these does saying the words do the thing?
- "It is raining."
- *"I promise to call you tomorrow."
- "The train is late."
- "Paris is in France."
>> A promise is made by saying it; the other three only describe.

## 2
**Speech act theory** says that in speaking we do things, such as promising, warning, ordering, thanking or declaring, and that the study of language must look at these acts and not only at what sentences mean.

It matters because language is for more than stating facts. Contracts and wedding vows work only because saying makes something so. Anyone building a chatbot or voice assistant meets the same fact: it must tell a request from a statement, and "Can you open the window?" is usually a request, not a question about ability.

**Austin's three layers.** One utterance can be several things at once:

- **Locutionary**: the words said, with their meaning. "There is a bull in that field."
- **Illocutionary**: what you do in saying them: warn, inform, threaten.
- **Perlocutionary**: what you cause by saying them: frighten, convince, annoy.

**Success, not truth.** A promise is not true or false. It can *misfire* (the person has no authority, as when a stranger "marries" a couple) or be *insincere* (you promise with no intention to keep it). Austin called these "infelicities".

**How to think about it.** This view grows from the idea that meaning lies in use ([[meaning-as-use]]) and is one central part of how language works between people ([[pragmatics]]). A sentence has a meaning, but what is *done* with it depends on who says it, to whom and where. Persuasive writing works largely through speech acts such as urging and warning (the sentences that only describe are covered under [[statements-claims]]).

?? What does Austin mean by "perlocutionary" effect?
- The words used in a sentence.
- The grammar of a sentence.
- *What is brought about in the listener by saying it, such as frightening or convincing them.
- A promise that was not kept.
>> It is the effect on the hearer, as distinct from the act performed in saying it.

## 3
**What must be true for a promise to work.** Take "I promise to pay you back on Friday." Searle's analysis (1969) lists the conditions. Each can fail.

| Condition | Meaning | Example of failure |
|---|---|---|
| Content | The promise is about a future act of the speaker | "I promise it rained yesterday" is not a promise |
| Preparatory | The hearer would want it and the speaker can do it | Promising to pay with no money, or promising something the hearer dislikes (a threat) |
| Sincerity | The speaker intends to do it | Promising while planning to cheat |
| Commitment | The speaker takes on an obligation | A joke or an actor on stage speaking the line |

When all four hold, the promise "succeeds". If the sincerity condition fails, the promise still exists but is a lie of intention. If the preparatory condition fails, it may misfire altogether.

**Sorting some sentences.**

| Sentence | What is it doing? |
|---|---|
| "The door is open." | Stating (can be true or false) |
| "Open the door." | Ordering |
| "I'll open the door." | Promising |
| "Sorry about the door." | Apologising |
| "I now declare this door open." | Declaring (changes status, if said by the right person) |

**One sentence, several acts.** "It's cold in here" can state a fact, request that someone close the window, or complain. The words stay the same; the act depends on the situation.

?? In Searle's analysis, which condition fails when someone promises something while secretly planning not to do it?
- Content.
- Preparatory.
- *Sincerity.
- Commitment.
>> A promise requires the speaker to intend to do the act, and here the intention is missing.

## 4
**Under the hood (specialist)**

**Classifications.** John Searle (1969) built on Austin and (1975) sorted illocutionary acts into five kinds:

- **Assertives**: commit the speaker to something being so (stating, claiming).
- **Directives**: try to get the hearer to do something (ordering, asking, advising).
- **Commissives**: commit the speaker to future action (promising, offering).
- **Expressives**: show a psychological state (thanking, apologising, congratulating).
- **Declarations**: change reality by being said (naming, appointing, pronouncing married), given the right institutional standing.

**Indirect speech acts.** "Can you pass the salt?" is, literally, a question about ability, but nearly everyone treats it as a request. Searle explained this by a chain of reasoning in which the hearer works out the speaker's likely aim. Others, following Paul Grice's work on implicature, treat such cases as ordinary conversational inference ([[pragmatics]]).

**Performatives and truth.** Austin started with a clean split between *performatives* (doing things) and *constatives* (stating things). He abandoned it, seeing that stating is also an act, and that performatives can be assessed by whether they fit the facts ("I warn you the ice is thin" is odd if it is not). The firm line was replaced with the three layers.

**Where AI meets it.** The link is concrete in dialogue systems. Research on "dialogue acts" labels each utterance with a type such as question, request, statement, greeting or confirmation, so that assistants can decide what to do next. [[instruction-tuning]] trains a [[language-model]] on requests paired with replies, which is training on directives and their responses, and a [[prompt]] is a directive. A model can also produce the *words* of a promise or an apology. Whether it performs the *act* is a live question: Searle's sincerity and commitment conditions need a speaker who can intend and be bound, and many philosophers doubt that a system's text meets them. The match to Austin's theory is therefore clear for classification and open for whether chatbots can act with words.

?? Why did Austin give up the clean split between performatives and constatives?
- Because he thought language had no use.
- *Because stating is itself an act, and performatives can also be judged against the facts.
- Because he lost interest in philosophy.
- Because all sentences are promises.
>> Both kinds turned out to involve doing and to be assessable in more than one way, so he moved to three layers of act.

## 5
**Open problems.**

**Words that do harm.** Rae Langton (1993) argued that some speech, such as pornography on her analysis, does not merely express a view but performs acts such as subordinating and silencing, which would mean it can harm like an action. Others dispute her analysis and the legal conclusions drawn from it. The debate shows speech act theory used in ethics and law, where the line between saying and doing decides what can be restricted.

**Who has the standing?** Declarations work only if the speaker has the right position, a point that connects to power. Authority can be refused or gained, and some writers argue that those without standing find their acts of refusal or protest "misfire" through no fault of their own.

**Context and force.** There is no agreed full theory of how a hearer recovers the speech act from the words and context. Competing accounts rely on rules, on inferring intentions, or on social conventions, and each has counterexamples.

**Where it meets AI.** Whether a chatbot's "I promise" creates any obligation, and on whom, is unsettled. Some argue obligations fall on the company that deploys it, others on nobody. Whether a model can make a genuine assertion, as opposed to producing text that looks like one, is also debated, and no view has gained general agreement. A practical point is clear, however: systems that act on language, such as agents that take requests and carry them out, need to separate asking, telling and promising to behave sensibly.

?? What did Langton (1993) argue about some kinds of speech?
- That all speech is harmless.
- *That some speech does not just express views but performs acts that can harm, such as silencing.
- That promises are always true.
- That speech acts cannot be studied.
>> She applied speech act theory to argue that certain speech counts as doing harm, a claim that is disputed.

@@ statements-claims
say: A claim is a sentence that says how things are, so it can be true or false, which a question or a command cannot be.
mixup: A claim is not the same as a fact or a belief. A claim can be false, and plenty of true-sounding sentences, such as opinions or "Close the door", are not factual claims at all.
real: Researchers at the University of Texas at Arlington built a system called ClaimBuster, which scores each sentence in a political debate by how worth checking it is, so that fact-checkers can see which sentences contain checkable claims. Its first step is a sorting one: separate sentences that say how things are from those that do not, such as opinions, questions and greetings.

## 1
Read three sentences out loud.

- "The shop closes at five."
- "What time does the shop close?"
- "Close the shop!"

You can ask of the first, "Is that true?" You cannot sensibly ask it of the other two. A question is answered, not proved false. A command is obeyed or ignored, not found wrong.

Only the first one **says how things are**. That kind of sentence is a **claim** (also called a statement). It puts a picture of the world in front of you and says: this is how it is. The picture can match the world or fail to.

This is why we can argue about claims, check them, and change our minds when they turn out false.

?? Which of these can be true or false?
- "Where is the station?"
- "Please sit down."
- *"The station is two streets away."
- "Wow!"
>> Only the sentence that says how things are can be right or wrong.

## 2
A **claim** (or statement, or assertion) is a sentence that says how things are, so it can be true or false. Questions, commands and exclamations are not claims, because they do not say how things are.

**Truth-apt** is the word philosophers use: a sentence is truth-apt if it can be true or false.

**Why it matters.** Fact-checkers, courts and search engines all start by pulling out the claims in a text and leaving the rest aside. Before you can ask whether an argument is any good, you have to see what is being claimed. In an argument, premises and conclusions are both claims ([[argument-structure]]); each condition in an "if... then" is a claim ([[necessary-sufficient]], [[conditionals]]); and the question "what is truth?" is about what claims have or lack ([[truth-theories]]).

**Look out for these.**

- **Claim versus fact.** "The Moon is made of cheese" is a claim; it is false, so it is not a fact.
- **Claim versus belief.** A claim is a sentence; a belief is a state of mind. Someone can claim what they do not believe.
- **Opinion.** "This soup is delicious" looks like a claim but may express taste. Whether such sentences are true or false in the same way is debated.
- **Hidden claims.** "Why did you take my pen?" is a question that assumes a claim: that you took it.

**How to think about it.** A good habit is to ask of any sentence: what would have to be so for this to be true? If you can say, it is a claim. If the sentence asks for, orders or expresses something, it is something else.

?? "Why did you take my pen?" is a question. In what way does it still contain a claim?
- It contains no claim at all.
- It claims the pen is expensive.
- *It assumes you took the pen, which could be true or false.
- It claims that questions are false.
>> Questions can carry presuppositions, which are claims, even when the question itself is neither true nor false.

## 3
**Sorting sentences.** Which are claims?

| Sentence | Claim? | Why |
|---|---|---|
| "Water boils at 100 degrees Celsius at sea level." | Yes | Says how things are; true |
| "Water boils at 50 degrees at sea level." | Yes | Says how things are; false |
| "Is water wet?" | No | A question |
| "Boil the water." | No | A command |
| "Hooray, the water is boiling!" | Partly | An exclamation that also says the water is boiling |
| "I promise to boil the water." | No | An act of promising ([[speech-acts]]) |
| "Boiling water is nasty." | Unclear | May express feeling, not a fact |

**Pulling the claims from a text.** Take: "The council says the bridge is safe. But is it? Crossing it feels dangerous. It was built in 1962."

1. "The council says the bridge is safe": a claim about what the council said.
2. "But is it?": a question, not a claim.
3. "Crossing it feels dangerous": a report of a feeling, checkable only as someone's experience.
4. "It was built in 1962": a claim you can check against records.

Notice that sentence 1 does not claim the bridge is safe; it claims the council said so. Mixing these up is a common way people end up believing something that nobody actually asserted.

**A check.** Try to put "It is true that..." in front of the sentence. If the result makes sense, it is a claim: "It is true that the bridge was built in 1962" works. "It is true that is it safe?" does not.

?? In the bridge example, which of these is the claim you could check against records?
- But is it?
- Crossing it feels dangerous.
- *It was built in 1962.
- The council is trustworthy.
>> A date of construction says how things are and can be checked; the others are a question or a feeling.

## 4
**Under the hood (specialist)**

**Sentence, proposition, statement.** Philosophers separate the *sentence* (a string of words), the *proposition* it expresses (what it says), and the *statement* (the use of it on an occasion). The sentences "It is raining" (English) and "Il pleut" (French) express one proposition. The sentence "I am hungry" expresses different propositions when different people say it, because it depends on context. David Kaplan (1989) developed a formal account of such context-dependent words ("I", "here", "now"). One reason to speak of propositions is to say what two sentences share, and what a true claim is true *of*.

**Which sentences are truth-apt?**

- **Descriptive** sentences, clearly.
- **Expressivists** say moral sentences, such as "stealing is wrong", express attitudes and are not truth-apt in the plain way. Others say they are claims like any other, and the dispute continues.
- **Presupposition failure.** P. F. Strawson (1950) argued that "The king of France is bald" is neither true nor false, as there is no king, while Bertrand Russell (1905) said it is simply false. This shows how hard it is to decide what counts as a truth value.
- **Vagueness.** "He is bald" with 5,000 hairs on his head: some theories say it is neither true nor false, others that there is a sharp but unknowable line.
- **Liar sentences.** "This sentence is false" cannot be consistently true or false, which shows the limits of naive truth.
- **Questions.** Some linguists treat questions in "inquisitive semantics" as raising issues, a way of giving them a meaning as formal as a claim's, though they still are not true or false.

**Where AI meets it.** Four links are specific.

1. **Claim detection** in language processing: systems that mark which sentences in news or debate are check-worthy, as ClaimBuster does, then retrieve evidence. The FEVER dataset (Thorne and colleagues, 2018) set up the task: given a claim, find evidence and label it supported, refuted or not enough information.
2. **Hallucination**: a model that writes a false claim confidently has produced a truth-apt sentence that is false ([[hallucination]]). Checking models means first isolating their claims ([[evals]]).
3. **Grounded answers**: retrieval-based systems attach evidence to individual claims ([[rag]]).
4. **Argument mining** extracts claims and premises from text.

The match is partial: a model can output the sentence, but whether it *asserts* it, in the way a person does, is a different and debated question.

?? According to Strawson (1950), what is the status of "The king of France is bald" today?
- Clearly true.
- *Neither true nor false, because the presupposition that there is a king fails.
- Clearly false, as Russell said.
- It is a question.
>> He denied it has a truth value; Russell disagreed and called it false.

## 5
**Open problems.**

**Where is the line?** There is no agreed test for which sentences are truth-apt. Moral claims, aesthetic claims, claims about the future, and vague claims each have defenders on both sides. Different answers change how we think about ethics, law and the status of opinions.

**Claims in practice.** Extracting claims from real text is hard. People hedge, quote, joke, imply and speak ironically. Whether "some say the vaccine is dangerous" claims anything, or merely reports others, depends on context. Fact-checking research (for instance the FEVER dataset, 2018) works well on clear, short claims, but many real-world claims are not clear and short.

**Claims by machines.** The question of whether a model can *claim* anything has no consensus. Some philosophers say assertion needs commitment and accountability, which a system lacks; others say what matters is the role the text plays for its readers. Work on [[hallucination]] treats the output as a claim that can be false, which is practical, but it leaves the philosophical question open.

**Truth and what claims are about.** Different theories of truth give different readings of what it is for a claim to be true ([[truth-theories]]). Whether the unit that is true or false is a sentence, a proposition, or something else has not been settled.

?? Why is extracting claims from real-world text hard?
- Because there are no claims in real text.
- *Because people hedge, quote, imply and joke, so it is not always clear what a sentence claims.
- Because claims are always false.
- Because fact-checkers disagree about grammar.
>> Context decides whether a sentence is asserted, reported, ironic or implied.

@@ statistical-evidence
say: Numbers from a sample support a claim only as far as the sample and the method allow, and a good method can say how far that is.
mixup: A bigger sample is not always a better one. A huge sample chosen badly can be worse than a small sample chosen fairly, because size cannot fix bias.
real: Before the 1936 US presidential election, the magazine Literary Digest mailed a straw poll to about ten million people and got roughly 2.4 million replies, which predicted a landslide for Alf Landon. Franklin Roosevelt won easily. The magazine's list came from telephone directories and car registrations, which in the Depression leaned towards richer voters, and those who replied were not typical either. George Gallup, with a much smaller sample chosen to represent the voters, called the winner correctly.

## 1
You stir a big pot of soup, take one spoonful, and taste it. From that spoon you judge the whole pot. This works because the soup is mixed, so the spoonful is like the rest.

Now imagine you scooped only from the top, where the herbs float. Your spoon would say "very herby", and you would be wrong about the pot. The spoon was big enough, but it was not a fair sample.

Surveys work the same way. Asking a thousand people can tell you about millions, but only if those thousand are chosen so that they look like everyone, and only if the people asking and reporting are honest about what they did. This is the heart of **statistics as evidence**: a sample is a spoonful, and how much it tells you depends on how it was taken.

?? Why would scooping only from the top of the soup mislead you?
- The spoon would be too small.
- *The spoonful would not be a fair sample, because the top is different from the rest of the pot.
- Soup cannot be tasted.
- You would taste too much.
>> Judging the whole from a part works only when the part represents the whole.

## 2
**Statistical evidence** is evidence about a large group, the *population*, drawn from a smaller group, the *sample*. It supports claims only as far as the sample and method allow.

News about polls, medical studies and opinion surveys depends on whether the sample was chosen fairly and the result was reported honestly.

Two questions to ask of any statistic:

1. **Was the sample fair?** The best way is random selection, where everyone has a known chance of being picked. If some people are more likely to be picked or to reply, the result is biased, and no amount of extra data cures that.
2. **How much could chance alone shift the result?** Even a fair sample gives a slightly different answer each time. The margin of error says how much. It shrinks as the sample grows, but slowly ([[sampling-distribution]]).

**What it is not.** A statistic is not proof. It is a measured amount of support, which can be strong or weak ([[evidence-confirmation]]). A result can also be true of a group without being true of every person in it.

**How to think about it.** Think of two separate risks: *bias* (the sample is aimed at the wrong target) and *noise* (the sample is aimed right but is small). More data cuts noise. Only better design cuts bias. Most headline mistakes confuse the two.

?? What can a larger sample fix?
- Bias from an unfair way of choosing the sample.
- Dishonest reporting.
- *Random noise, but not bias.
- Neither noise nor bias.
>> A bigger fair sample narrows chance variation; it cannot repair a sample aimed at the wrong people.

## 3
**A poll worked by hand.** Out of 1,000 people chosen at random, 520 say they support a plan. So the sample proportion is $\hat p = 0.52$.

How uncertain is that? The standard error is
$$\text{SE} = \sqrt{\frac{\hat p (1-\hat p)}{n}} = \sqrt{\frac{0.52 \times 0.48}{1000}} \approx 0.0158.$$

A 95% margin of error is about 1.96 standard errors: $1.96 \times 0.0158 \approx 0.031$, or about 3 percentage points.

So the interval is roughly 48.9% to 55.1%. That includes 50%. The poll does *not* show that a majority supports the plan; it is consistent with the plan being slightly ahead, tied, or slightly behind.

**What more data does.** Quadruple the sample to 4,000 and the margin of error halves, to about 1.5 points, because the standard error shrinks by $\sqrt{n}$. Halving the margin costs four times the sample, which is why big polls are expensive.

**Why bias beats size.** Suppose a sample of one million came from a list that leaves out the poorer half of the country, and that group differs by 10 points in their answer. Everyone in that sample may report accurately, yet the result will be off by about 5 points overall. It would be wrong however many people replied, and the interval would be very narrow around the wrong number.

**What to check in a news report.**

- How were people chosen, and how many replied?
- What is the margin of error?
- Was the question worded fairly?
- Is a small difference being presented as a real change?

?? A poll of 1,000 people gives 52% support with a margin of error of about 3 points. What is a fair reading?
- A majority definitely supports the plan.
- *Support could be anywhere from about 49% to 55%, so a tie is possible.
- Exactly 52% of the country supports it.
- The poll is useless.
>> The interval 48.9% to 55.1% includes 50%, so the poll alone cannot show a majority.

## 4
**Under the hood (specialist)**

**Methods.**

- **Sampling designs.** Simple random sampling, stratified sampling (sample within groups so that each is represented), cluster sampling (sample whole areas to save cost) and quota sampling (fill set numbers of types of people, which is not random and so has hidden bias). Surveys with clustering or unequal selection need a *design effect* that widens the interval.
- **Weighting and non-response.** Pollsters adjust for who answers using known population figures such as age, sex and education. Weighting corrects only for the variables you weight on.
- **Inference.** The sampling distribution of a statistic describes how it would vary across repeated samples ([[sampling-distribution]]). Confidence intervals and tests are statements about that distribution, not about the probability that a particular interval is right. Bayesian methods instead give a probability for the quantity, given a prior ([[bayes]]).
- **Multiple comparisons and researcher freedom.** If a study tests many outcomes and reports only those below a threshold, the false-positive rate is far above the nominal 5%. John Ioannidis (2005) argued that, under common conditions of small samples, flexible analysis and low prior plausibility, most published "significant" findings may be false. The Open Science Collaboration (2015) tried to repeat 100 psychology studies and found that about 36% of repeats reached significance, against 97% of the originals, though how to read that figure is itself debated.
- **Big data.** Xiao-Li Meng (2018) showed that when a large data set has even a small correlation between who is included and the answer, its effective size can be tiny: a huge biased data set may give a worse estimate than a small random one. This is the Literary Digest lesson in a formula.

**Where AI meets it.** The link is direct. Evaluations of models report accuracy on a sample of test questions, so the same rules apply: a score on a few hundred items has a margin of error, and a difference of two points between models may be noise ([[evals]], [[benchmarks]]). A training set is a sample of the world, and the people or topics it leaves out bias what a model learns. Reports that a model "passed" a test without a count of items, or on questions that leaked into training, ignore these points. The analogy is a good fit for evaluation and looser for deep networks themselves, where the "sampling" question is about the data, not about the model's equations.

?? What did Meng (2018) show about large data sets?
- Size always guarantees accuracy.
- *A very large data set with a small bias in who is included can give a worse estimate than a small random sample.
- Random samples are always worse than big ones.
- Margins of error are meaningless.
>> The effective sample size can collapse when inclusion is correlated with the answer.

## 5
**Open problems.**

**The replication problem.** Large efforts such as the Open Science Collaboration (2015) found that many published results in psychology did not repeat. Similar concerns arose in medicine and economics. Disagreement continues over how bad the problem is, and whether the cause is bad statistics, bad incentives, hidden differences between studies, or all of these.

**What a p-value means.** The American Statistical Association (Wasserstein and Lazar, 2016) issued a statement warning against reading a p-value as the probability that a hypothesis is true, or treating 0.05 as a sharp line. Some statisticians want to retire the threshold; others want to keep it with better practice. Gelman and Carlin (2014) added that "significant" findings from small studies tend to overstate the size of effects and sometimes get the sign wrong.

**Polling and non-response.** Response rates to telephone polls have fallen steeply, so weighting does more and more of the work, and post-election reviews of some recent polling misses have pointed to differences in who answers, more than to sampling noise.

**Bias in data.** How to measure and correct for the unfairness in who appears in a data set, without knowing the people who are missing, is unsolved in general.

**Where it meets AI.** There is no settled standard for how many test items or runs are enough to compare models, or how to deal with benchmarks that were seen in training. Reporting uncertainty on model scores is increasingly argued for but still rare.

?? According to Gelman and Carlin (2014), what is a risk of "significant" results from small studies?
- They are always right.
- *They tend to overstate the size of effects and may even get the direction wrong.
- They have no margin of error.
- They are not published.
>> A small noisy study that crosses the threshold usually does so by exaggerating the effect.

@@ supererogation
say: Some acts are good to do but not required, going beyond duty, and philosophers ask where duty stops and the extra begins.
mixup: Supererogatory does not mean "extra nice". It means good and permissible but not obligatory, so skipping it is not wrong. The puzzle is why a better act should ever be optional.
real: In 1958 the philosopher J. O. Urmson published "Saints and Heroes", arguing that the usual lists of duties, permitted acts and forbidden acts leave out a class of acts that are not required yet are admirable. His example was a soldier who throws himself on a grenade to save comrades. We praise it highly, but we do not say a soldier who failed to do it did wrong. The paper is a starting point for modern discussion of the topic.

## 1
A friend is moving house, and you promised to help for the morning. You turn up. That is what you owed.

Another friend, whom you barely know, is also moving. You spend your whole Saturday carrying boxes up four floors, and you bring lunch. Nobody asked, and nobody would have blamed you for staying at home.

We feel the two cases differently. Keeping a promise is *required*. The second is *above and beyond*: praised, maybe admired, but not demanded. Nobody says "you should be ashamed" to someone who did not do it.

Philosophers call acts like this **supererogatory**, from a Latin phrase meaning "to pay out beyond what is owed". The puzzle is where the line between duty and extra sits, and why the line exists at all.

?? What makes an act supererogatory?
- It is forbidden but done anyway.
- It is required and done well.
- *It is good, but not required, so skipping it is not wrong.
- It is bad but excusable.
>> The act is praiseworthy and goes beyond duty, yet leaving it undone is not a wrong.

## 2
**Supererogation** is the category of acts that are morally good, and permissible, but not obligatory, so they go beyond the call of duty. Charity, volunteering and acts of courage are praised but not demanded, and debates about giving to the poor turn on where duty ends.

Compare four ordinary categories of acts:

| Category | Is it required? | Is it allowed? | Example |
|---|---|---|---|
| Forbidden | No, it must be avoided | No | Stealing |
| Required | Yes | Yes | Keeping a promise |
| Neutral | No | Yes | Choosing tea over coffee |
| Supererogatory | No | Yes, and it is better | Giving a large share of your income to the poor |

**Why it matters.** If everything good were required, morality would be extremely demanding. The idea leaves room for ordinary lives, for choices about your own projects, and for praise of the unusually generous.

**The pressure on it.** Views that tell us to do the best act available seem to leave no room for the optional good. A view that maximises the total good ([[utilitarianism]]) says that if you can do more good, you must. A view based on rules and duties ([[deontology]]) sets the line of duty and leaves the rest as extra, so it fits supererogation more easily.

**How to think about it.** Ask two separate questions of any act: *is it good?* and *must I?* Most of morality treats them as one question. Supererogation says they can come apart.

?? Why do maximising views of ethics struggle with supererogation?
- They think generous acts are bad.
- *If you must do the best act available, there is no good act left that is merely optional.
- They only discuss duties to family.
- They deny that courage exists.
>> A rule to always do the most good turns every better option into a duty.

## 3
**Putting the puzzle as an argument.**

1. Some acts are better than the acts we are required to do (the soldier and the grenade, the heavy giver).
2. We are not required to do them.
3. But if an act is the best available, surely there is the strongest reason to do it.
4. So how can there be strong reason without obligation?

Each way out gives something up: deny 1 (nothing is above duty, so morality is very demanding), deny 2 (the best acts are all required), or deny 3 (reasons and obligations can come apart).

**Peter Singer's pond.** In 1972 Peter Singer argued: if you can prevent something very bad from happening without sacrificing anything of comparable moral importance, you ought to. If you see a child drowning in a shallow pond, you should wade in, even if your shoes are ruined. Singer then noted that spending money on luxuries when others die of preventable causes looks similar. He concluded that giving is a duty, not charity: on his view, much of what we call supererogatory is in fact required.

**A tiny worked contrast.** Suppose you earn 40,000 a year.

| Choice | Typical reaction |
|---|---|
| Give nothing to charity | Most people: acceptable |
| Give 1,000 | Generous, praised |
| Give 20,000 | Extraordinary, admired |

A view that treats giving 1,000 as optional praise and giving nothing as acceptable sees all three as permitted. Singer's view says the first row is a failure of duty. A third position holds that some giving is required and more is supererogatory, but cannot say where the dividing line falls. That is the practical form of the debate.

?? In Singer's pond example, what is he arguing about charity?
- That it is always supererogatory.
- *That if we can prevent great harm at small cost, giving is a duty, not an optional extra.
- That it is harmful.
- That ponds are dangerous.
>> He moves charitable giving from "above duty" into "required".

## 4
**Under the hood (specialist)**

**Positions.**

- **The classical account.** Urmson (1958) and David Heyd (*Supererogation*, 1982) defend the category: acts can be morally good, optional and rightly praised. The task is to explain why they are optional.
- **Agent-centred prerogatives.** Samuel Scheffler (1982) argued that morality grants each person a prerogative to give extra weight to their own projects and interests, so we need not always maximise the good. That produces room for optional extra giving.
- **Satisficing.** Some say morality asks only for "enough", not for the best. Critics note that if you could easily do more good at no cost, stopping at "enough" looks arbitrary.
- **Reasons and requirements.** Many hold that morality gives us reasons of different strengths, and that only strong enough reasons make an act a duty. Supererogation is where the reasons favour an act but not strongly enough to demand it.
- **Moral saints.** Susan Wolf (1982) argued that a life devoted wholly to doing good would be unattractive, leaving no room for other values such as humour, art or personal love. This is used both to support supererogation and to question whether the most saintly life is the best.
- **Denial.** Some utilitarians and others deny the category. They say apparent cases are either required (Singer) or only seem optional because of how demanding morality feels.

**Formal puzzle.** In deontic logic, "ought" and "permitted" are linked: if you ought to do the best, no better option is merely permitted. To make room for supererogation, logicians must add a second scale of "better and worse" separate from "required and allowed", which many find an ugly fix.

**The paradox of supererogation.** If doing A is better than doing B, and doing B is all that is required, why is it not wrong to choose the worse? One answer is that morality is not only about choosing the best, but also about respecting each person's claim on you, which has limits.

?? What was Scheffler's (1982) idea of an "agent-centred prerogative"?
- A duty to maximise the total good.
- *A permission to give extra weight to your own projects, so you need not always do the most good.
- A rule about taxes.
- A ban on personal projects.
>> It explains why optional extra giving is allowed without it being required.

## 5
**Open problems.**

**How demanding is morality?** This is the main live question. Effective altruism, a movement that urges giving to where it does the most good, takes a strongly demanding view without always calling the extra giving a duty. Critics point to Wolf's worry that such lives crowd out other human goods. Neither view is settled, and where each person draws the line is a mix of philosophy and temperament.

**Why optional?** There is still no agreed explanation of why the better act can be optional. The prerogative view, the reasons view and the "limits of claims on you" view all have objections, and some think the best response is to deny the category or to accept a mild version of it.

**Praise and blame.** If an act is not required, why is praise owed for it? Some say praise marks admiration for character, not the discharge of a duty. Others note that we may feel pressure to do the optional once it is widely praised, which erodes its optionality.

**Cases across cultures.** Different traditions draw the line between duty and extra differently, and what counts as duty to family, community or stranger varies. A philosopher's line may not match any.

?? What question does the "paradox of supererogation" raise?
- Why anyone does good.
- *Why a better act can be optional when choosing a worse one is not wrong.
- Why courage is rare.
- Why charity is taxed.
>> It asks how there can be a strongest reason to act without an obligation to do so.

@@ tech-ethics
say: Technology ethics asks who gains and who is harmed when new things are built and used, and who should be responsible for the answer.
mixup: Ethics of technology is not a list of things technology must not do, and it is not only about the machine. It covers the choices of the people who design, sell and use it, and the way benefits and harms are spread among groups.
real: The Therac-25 was a radiation therapy machine used in hospitals in the 1980s. Between 1985 and 1987 it gave massive overdoses to patients in six known accidents, and at least three people died. Investigations, including a well-known account by Nancy Leveson and Clark Turner (1993), pointed to software errors, the removal of hardware safety interlocks that earlier models had, weak testing, and slow responses to early reports. It became a standard case in engineering and computing ethics.

## 1
Imagine someone invents a very sharp, very cheap kitchen knife. Cooks love it. Then a few people use it to hurt others. The inventor says, "I only made a knife." The shopkeeper says, "I only sold it." The buyer says, "I only used it." Each has a point, and yet people were hurt.

New technology works like this. It helps some people a great deal, costs others, and raises questions the inventor may not have thought about. Who benefits? Who pays? Who asked for it? Who could have prevented the harm, and whose job was it?

**Technology ethics** is the study of those questions. It asks us to think about consequences *before* things are widely built and used, not only after.

?? Why does the knife story not settle who is responsible for the harm?
- Because knives are not technology.
- *Because the maker, seller and user each had a part, and each can say it was someone else's job.
- Because nobody was hurt.
- Because the knife was cheap.
>> Responsibility for a technology's effects is spread among many people, which is what the ethics of technology tries to sort out.

## 2
**Technology ethics** asks who gains and who is harmed when new technology is built and used. Companies and universities have ethics reviews and codes for areas such as AI, data and automation.

Typical questions:

- **Benefits and harms.** Who gains, and who carries the costs? Are they the same people? ([[distributive-justice]])
- **Risk.** New technology brings new risks that others must bear ([[risk-ethics]]).
- **Consent and privacy.** Did people agree to the use of their data or their exposure? ([[consent]], [[privacy]])
- **Power.** Does the technology make some people stronger and others easier to watch or control?
- **Misuse.** Can the same tool serve good and bad ends? ([[dual-use]])
- **Responsibility.** Who answers when it goes wrong: the engineer, the company, the buyer, the user, the regulator?

**What it is not.** It is not only compliance with the law, since law often lags behind technology, and it is not a brake on progress: many ethical questions are about how to build well.

**How to think about it.** Think of a technology as a decision made for many people by a few. Ethics asks whether that decision could be defended to those affected. Questions about what AI should be used for come from here ([[ai]]), and a school subject on ethics, law and technology teaches the same skills.

?? Which question belongs to technology ethics?
- How fast is this chip?
- *Who gains and who is harmed if this system is used on the public?
- What colour should the casing be?
- How many lines of code does it have?
>> The first, third and fourth are technical or design questions; the second is about gains, harms and fairness.

## 3
**A small case: a hiring filter.** A company buys a tool that ranks job applicants by scanning applications. Map who gains and who loses.

| Group | Possible gain | Possible harm |
|---|---|---|
| Company | Saves time, lower cost | Missing good candidates; legal risk |
| Recruiters | Less tedious work | May lose jobs, or be blamed for the tool's errors |
| Applicants it ranks well | Fair chance quickly | Little |
| Applicants it ranks poorly | None | Unfairly rejected without explanation |
| Vendor | Revenue | Reputation if it fails |
| Society | More efficient hiring | Hidden bias at scale, less accountability |

**Questions to ask in turn.**

1. **Who is affected but not at the table?** Rejected applicants never saw the system and cannot argue with it.
2. **What would we need to know?** Whether it works equally well for different groups ([[fairness]]), what data it learned from, and whether a human can override it.
3. **Can the harm be undone?** A wrongly rejected applicant rarely knows and cannot appeal.
4. **What would we do if it fails?** Is there a way to notice, report and fix?

**The stage matters.** Ethics checks are cheapest at the design stage. A tool built, sold and relied on is much harder to change. David Collingridge (1980) noted a trap: early on, when change is easy, we do not know the effects; later, when we do, change is hard and costly.

**A check.** Before building or buying, write down in one page who benefits, who might be harmed, who decides, and how a harmed person could complain.

?? In the hiring filter, why are the rejected applicants a central concern?
- They are the biggest group.
- *They bear the harm of the system but have no say and often no way to find out or appeal.
- They like the tool.
- They run the company.
>> The harm falls on people who are not part of the decision and cannot easily challenge it.

## 4
**Under the hood (specialist)**

**Approaches and tools.**

- **Value-sensitive design.** Batya Friedman and colleagues developed a method from the 1990s that asks designers to find the people affected, work out their values, and build those into the design from the start.
- **Do artifacts have politics?** Langdon Winner (1980) argued that technologies can embody forms of power. His famous example of low bridges on Long Island parkways, said to keep out poorer people who travelled by bus, was later challenged by Bernward Joerges (1999), who questioned the historical claim. The general point, that design can carry social effects, stands apart from that example.
- **Collingridge dilemma (1980).** Technologies are easy to change before their effects are known, and hard to change once they are. Responses include staged release, small trials and keeping options open.
- **Professional codes.** The ACM Code of Ethics (revised 2018) asks computing professionals to avoid harm, respect privacy, be fair, and take responsibility. Engineers' codes work similarly.
- **Responsible research and innovation.** Frameworks that call for anticipating effects, involving the public, reflecting on assumptions and responding to what is learned.
- **Review boards.** Ethics review of human research grew from the Belmont Report (1979) after abuses such as the Tuskegee syphilis study. The computing equivalents, such as ethics review for data and AI projects, are newer and less settled.
- **Impact assessments.** Structured reviews, such as privacy or algorithmic impact assessments, list affected groups and mitigation steps.

**Where AI meets it.** This is the main practical home of the field today. Ethics guidance for AI draws on these tools to treat [[fairness]], [[privacy]], [[alignment]], and the [[dual-use]] problem. The Therac-25 lesson carries over closely: when software controls something that can hurt people, removing independent safety checks and being slow to act on early reports are failures of process as much as of code. It is looser to say that AI ethics is "new"; many of its questions are older questions of technology ethics with higher stakes and faster spread.

?? What is the Collingridge dilemma?
- Technology is always harmful.
- *Effects are hard to know when change is easy, and change is hard once effects are known.
- Technologies cost more over time.
- Ethics reviews are always too slow.
>> It describes the timing problem of controlling new technology.

## 5
**Open problems.**

**Principles to practice.** Jobin, Ienca and Vayena (2019) surveyed 84 sets of AI ethics guidelines and found broad agreement on a few themes (transparency, justice and fairness, non-harm, responsibility, privacy) but wide differences in what they mean and how to apply them. Mittelstadt (2019) argued that principles alone cannot make AI ethical, unlike medicine, which has long-standing professional duties, enforcement and shared goals; he suggested that the field lacks those supports.

**Ethics washing.** Companies can adopt codes and boards for show. Whether in-house ethics teams can say no to profitable products, and whether outside oversight is needed, is argued. Evidence on what works is thin.

**Who decides?** Technologies cross borders but rules do not. Different countries weigh privacy, speech, safety and innovation differently. There is no agreed way to include those affected, especially people far from where the technology is built.

**Responsibility gaps.** When a system with many contributors and a learning component causes harm, it can be hard to say who is to blame. Some philosophers argue responsibility should be assigned by role in advance; others fear this lets individuals escape.

**Where it meets AI.** How to weigh benefits and harms of systems whose uses are broad and unpredictable, and how to make ethics review fast enough to keep pace with deployment, are unsolved. So is how much of the work belongs in law and how much in professional culture.

?? What did Mittelstadt (2019) argue about AI ethics principles?
- That they are enough on their own.
- *That principles alone cannot make AI ethical, since the field lacks the professional duties and enforcement that medicine has.
- That AI needs no ethics.
- That all principles are identical.
>> He compared AI with medicine to show what is missing beyond statements of principle.

@@ teletransport
say: Thought experiments about perfect copies ask whether a copy of you would be you, and what would count as surviving.
mixup: The puzzle is not whether the copy would feel like you. It would. The question is whether it would be you, the same person, or a new person with all your memories, and it matters whether that is a fact or a way of speaking.
real: In *Reasons and Persons* (1984), the philosopher Derek Parfit described a teletransporter that scans you, destroys your body on Earth and builds an exact copy on Mars from new matter. A real parallel to the question of splitting comes from patients whose two brain halves were separated by surgery to treat severe epilepsy. Roger Sperry, who studied them, won the Nobel Prize in 1981, and tests showed that each half could act on information the other did not have, which made some people ask whether one person had become two.

## 1
You step into a booth. A machine scans every atom of your body in an instant and destroys the body. At the other end, an exact copy is built, with your memories, your habits, your scar from the bicycle fall and your feeling of being you. The copy steps out, blinks, and says, "That was quick."

Did you travel? Or did you die, and someone very like you now exists with your name and your life?

Now change the story. The machine scans you but forgets to destroy the original. You are still standing in the booth when the copy walks out on the other side. Who is "you" now?

These are **copy thought experiments**. They are not about technology, but about what it would take for you to survive.

?? What question do the copy thought experiments ask?
- How fast a machine could build a body.
- *What it would take for you, and not just someone like you, to survive.
- Whether memory can be recorded.
- Whether travel is safe.
>> The copy has all your traits, so the puzzle is whether it is you or only like you.

## 2
**Teletransportation** thought experiments ask whether a perfect copy of you would be you, and what would count as surviving.

The thought experiments come up when people discuss uploading minds, backing up digital agents and copying digital personalities.

It is the same puzzle as the ship of Theseus ([[ship-of-theseus]]), pushed to its limit and applied to a person: if the parts are replaced, or recreated, is it still the same one?

The competing answers:

- **Continuity of body or brain.** You survive only if the same physical body or brain carries on. The copy, built from new matter, is not you.
- **Psychological continuity.** You survive if your memories, character and intentions continue, through any carrier. The copy is you, or close enough.
- **Soul or further fact.** You are something beyond body and mind, so no machine can tell whether you survived.
- **Reductionism** (Parfit). There is no further fact. What matters is that your mental life continues. Whether to call that "you" is a choice of words, and what you should care about is the continuity.

This is one part of the wider question of what makes a person the same person over time ([[personal-identity]]).

**How to think about it.** Ask two things apart: *is the copy the same person as me?* and *should I care about what happens to the copy as I care about myself?* Many philosophers think the second question is the one that matters.

?? Which view says you survive teletransportation if your memories and character continue?
- The body view.
- *Psychological continuity.
- The soul view.
- No view says this.
>> On this view survival is carried by continuing mental life, whatever it is made of.

## 3
**The argument in steps (Parfit's reasoning).**

1. The teletransporter scans you, destroys your body, and builds an exact copy.
2. The copy has your memories and character, and thinks it is you.
3. Most people would say that arrival is how you travel, if it works smoothly and the copy is exact.
4. Now suppose the machine fails to destroy the original. You are still there, perfectly healthy, and so is the copy.
5. The copy and the original have the same psychological claim to be you. They cannot both be identical to you, because they are two, and they would start living different lives at once.
6. So the machine that seemed to "send" you in step 3 may simply have made a copy and killed the original.

If you find yourself pulled in two directions, you have found the puzzle: with the original destroyed it seems like travel, and with the original alive it seems like death plus a new person.

**Fission, as a table.** Suppose your brain is split and each half put into a new body. Each person has your memories.

| Option | Description | Problem |
|---|---|---|
| You survive as A, not B | Why A rather than B? | Nothing makes A special |
| You survive as B, not A | Same | Same |
| You survive as both | One person in two places? | Seems impossible: they are two |
| You survive as neither | Yet each is a perfect continuation | Seems to mean losing two copies is worse than one |

Parfit's answer was that the right thing to say is that you do not survive *as* one of them, but that this need not be as bad as dying, because what you care about continues in both.

**A practical point.** The question is not only for the future. Each night's sleep, or a change in your brain over decades, has a faint version of the same issue.

?? In the fission case, why is it hard to say you survive as just one of the two people?
- Because they are different heights.
- *Because each has exactly the same claim, so there is nothing to favour one over the other.
- Because brains cannot be split.
- Because neither remembers you.
>> The symmetry means any choice between A and B would be arbitrary.

## 4
**Under the hood (specialist)**

**Positions and sources.**

- **Locke (1690).** Personal identity consists in consciousness reaching back through memory. Critics (Reid, Butler) said this is circular, since memory presupposes identity.
- **Bernard Williams (1970).** In "The Self and the Future", he argued that if you were told you would be tortured tomorrow after having your memories wiped and replaced, you would still be afraid, which suggests we do not take psychological continuity alone as enough.
- **David Lewis (1976).** Survival is a matter of psychological continuity and connectedness; in fission cases, there were two people all along, sharing an earlier stage.
- **Parfit (1984).** Reductionism: identity is not what matters. What matters is "Relation R", psychological connectedness and continuity with the right kind of cause. It can hold to varying degrees, and it can branch.
- **Nozick's closest continuer.** A later stage is you if it is the closest continuer of you. A tie, as in fission, means no one is you.
- **Animalism (Eric Olson).** You are a living animal, and persist as long as your biological life continues. The teletransporter copy is a new organism.
- **Constitution views** (Lynne Baker): you are constituted by a body but not identical to it.

**Method.** These are thought experiments, tested by whether our judgments about imagined cases hold. They are limited: intuitions may differ between people and cultures, and may be shaped by the way a story is told. Experimental philosophers have found that people's answers change with the wording, and with whether the case is described from the first-person view.

**Where AI meets it.** The match is concrete for software. A model's weights can be copied exactly, and many instances can run at once from one set, each with its own conversation and no shared memory. That makes a version of the fission case ordinary: there is no single "it" and the question is which parts matter ([[ship-of-theseus]]). Suggestions of uploading a mind ("whole brain emulation", as in the 2008 roadmap by Sandberg and Bostrom) bring the original thought experiment close to engineering. The analogy is loose in important ways: a language model has no continuous memory across conversations by default, no body, and no claim that it has experiences, so whether the person-based puzzles apply to it at all is disputed. Susan Schneider (2019) argues that uploading might not preserve the self, though that conclusion depends on contested views.

?? What is Parfit's "Relation R"?
- A kind of matter.
- *Psychological connectedness and continuity, which he thinks is what matters in survival.
- A soul.
- The relation between a machine and its user.
>> He argued we should care about this relation, not about whether a further fact of identity holds.

## 5
**Open problems.**

**Is there a further fact?** Parfit's reductionism says no; many people feel there must be a fact of the matter about whether *they* will wake up tomorrow. Neuroscience cannot decide this, because it describes brains, not first-person survival. The question remains philosophical.

**Which intuitions to trust.** The thought experiments depend on cases that are physically unrealisable, and our intuitions may not be reliable there. Some philosophers argue we should not trust judgments about situations far from ordinary life; others say that is exactly what thought experiments are for.

**Ethics of copies.** If copies of a mind could exist, questions follow: do copies have rights, who owns a copy, is deleting a copy killing? These are no longer purely abstract if digital minds or agents with persistent memories become common.

**Where it meets AI.** There is no agreed way to say whether an AI agent that is copied, paused, merged or rolled back to an earlier state keeps one identity. Philosophers working on digital minds (for instance Schneider, 2019) treat the question as open, and most would say present language models do not raise it in the full form, as it is not clear they have a point of view to preserve. If a time comes when it is, thought experiments from Locke to Parfit will be the vocabulary for the debate.

?? Why might intuitions about teletransportation be unreliable?
- Because the technology already exists.
- *Because the cases are far from ordinary experience, and answers can change with wording and viewpoint.
- Because philosophers do not use thought experiments.
- Because everyone agrees on them.
>> Judgments about imagined, physically unrealised situations may reflect the story's framing as much as the facts.

@@ testimony-trust
say: Most of what we know comes from what other people tell us, so knowing well depends on judging whom, and how far, to trust.
mixup: Believing others is not gullibility, and it is not a lesser kind of knowing. Nobody can check most of what they know, so the real question is not whether to trust, but how to tell good sources from bad.
real: In 2015 the two large experiments at the Large Hadron Collider, ATLAS and CMS, published a joint paper in Physical Review Letters that gave a more precise measurement of the Higgs boson's mass. It listed 5,154 authors, and the list of names took more pages than the findings. No single author could have checked all the equipment, software and data for themselves. The philosopher John Hardwig had argued in 1985, with smaller examples, that modern science runs on trust among experts.

## 1
How do you know that the Earth goes round the Sun? Have you measured it? Most of us have not. Someone told us, a teacher or a book, and we believed them.

How do you know your birthday? Your parents told you. How do you know what is in a country you have never visited, or what happened a hundred years ago, or what is inside a medicine bottle? Again, other people.

Most of what any of us knows has come through other people's words. We cannot check everything ourselves, and a life where we tried would be very short and very empty.

So an important question is: *when is it sensible to believe what someone tells me?* That is the question of **testimony and trust**.

?? Why can't we simply check everything ourselves instead of trusting others?
- Because other people are always right.
- *Because there is far too much to know, and a single person cannot verify more than a tiny part of it.
- Because checking is forbidden.
- Because knowledge cannot be checked.
>> Most knowledge has to be taken from others, so the skill is knowing whom to trust.

## 2
**Testimony** in philosophy means being told something by another person, in speech, writing or any other form. The study of it asks when believing what we are told can give us knowledge ([[what-is-knowledge]]).

Most of what anyone knows about history, geography and science comes from books, teachers and news, and trust in sources is now a daily concern.

**Two questions.**

1. **Do we need reasons?** Must I first check that a source is reliable, or can I believe by default unless I have a reason not to?
2. **What makes trust sensible?** Track record, the speaker's training, whether they have a motive to mislead, whether others agree, and whether what they say fits what you know ([[justification]]).

**Clues you can use.**

- **Competence.** Are they in a position to know?
- **Honesty.** Do they gain by misleading me?
- **Agreement.** Do independent sources say the same?
- **Fit.** Is the claim plausible given what else I know?
- **Checkability.** Can I check a part of it?

**What it is not.** It is not "trust anyone", and it is not "trust no one". Both are mistakes: the first is open to being fooled, the second leaves you knowing almost nothing.

**How to think about it.** Knowledge is a shared structure, like a bridge made of many people's work. You rely on experts and they rely on each other. The skill is not checking everything but picking well and noticing when something is off. Deferring to an expert is a special case ([[expertise-authority]]), disagreement among sources is evidence in itself ([[disagreement]]), and trust in published science is trust in a chain of sources ([[peer-review]]).

?? Which of these is a good reason to trust a source?
- It sounds confident.
- *It has a good track record and no motive to mislead, and others independently agree.
- It has many followers.
- It was the first thing I read.
>> Competence, honesty and independent agreement all bear on whether the source is likely to be right.

## 3
**How much should a source move you? A worked calculation.** Suppose a friend tells you, "The shop on Elm Street is closed today." You think a closure is unlikely: say a 10% chance beforehand. Your friend is a decent source: when a shop *is* closed they say so 90% of the time, and when it is open they wrongly say it is closed 10% of the time.

Use Bayes' rule ([[bayes]]).

- Chance the friend says "closed" and it *is* closed: $0.10 \times 0.90 = 0.09$.
- Chance the friend says "closed" and it is *open*: $0.90 \times 0.10 = 0.09$.

So the chance it is really closed, given the report, is $0.09 / (0.09 + 0.09) = 0.5$.

A 90% reliable source moves you from 10% to only 50%, because the claim was surprising to begin with. That is not a failure of the friend: it is how reasonable belief works. Surprising claims need stronger evidence.

**Add a second, independent source** (also 90% reliable) who says "closed".

- Odds before: $0.10 : 0.90 = 1 : 9$.
- Each report multiplies the odds by $0.90 / 0.10 = 9$. After two reports: $1 \times 9 \times 9 = 81$ against $9$, so $9 : 1$.
- Probability: $9 / 10 = 0.9$.

Two independent sources move you to 90%. If the second source was just repeating the first, the multiplication would be wrong, and you would stay near 50%.

**Lessons.** (1) Reliability is not the same as how likely the claim is to be true. (2) Independent agreement is powerful; copied agreement is not. (3) You can often make a quick check that costs little, which is worth doing for surprising or important claims.

?? In the example, why does a 90% reliable friend raise the probability of closure only to 50%?
- Because the friend is not trusted.
- *Because the closure was unlikely beforehand, so even a good report leaves it equally balanced with the chance of a mistaken report.
- Because friends are always wrong about shops.
- Because 90% is a low reliability.
>> The prior chance of 10% closed is offset by the 10% error rate on the much larger group of open shops.

## 4
**Under the hood (specialist)**

**The main positions.**

- **Reductionism.** David Hume held that testimony counts as evidence only because we have found, by our own experience, that it is usually reliable. On this view, trusting others reduces to ordinary evidence from perception, memory and reasoning. Critics point out that no single person has checked enough testimony to build that record.
- **Anti-reductionism.** Thomas Reid argued that we are built to believe what we are told, and that this is a basic source of knowledge, like perception, which we may use unless we have a reason to doubt. C. A. J. Coady (1992) defended a version of this. Critics worry that it makes gullibility respectable.
- **Mixed views.** Elizabeth Fricker (1994) argued that adults should monitor speakers for signs of unreliability, while children rely on a default trust.
- **Assurance views.** When someone tells you something, they take responsibility for its truth and invite you to rely on them. Believing them is a response to that invitation (Richard Moran, Paul Faulkner).
- **Lackey's dualism.** Jennifer Lackey (2008) argued that both the speaker and the hearer must contribute: the speaker must be a reliable source, and the hearer must have no strong reason to doubt.

**Epistemic dependence.** Hardwig (1985) pointed out that in much science, a researcher believes results that no one person could check, so the community's trust is a necessary part of the evidence. Alvin Goldman (2001) asked how a non-expert can tell which of two conflicting experts to believe, and listed indirect clues such as argument quality, agreement of other experts, interests and track record, with real limits on each.

**Epistemic injustice.** Miranda Fricker (2007) described cases where someone's word is given less credit than it should be because of who they are. This is a harm both to the speaker and to the shared pool of knowledge ([[epistemic-injustice]]).

**Where AI meets it.** Users now take answers from language models as they would from a teacher or a search engine. Whether a model's output counts as testimony is debated: the assurance view needs a speaker who takes responsibility, and a model may not be one. The practical lessons from the theory are clear anyway. A model that sometimes makes things up ([[hallucination]]) is a source with a poor record on rare facts; checking a claim against sources is one way to move from trust to knowledge ([[rag]]); and independent agreement matters, which is why asking the same model twice is weaker than checking two separate sources. The analogy to human testimony is loose where it comes to accountability.

?? What is the main objection to Hume's reductionism about testimony?
- That people never lie.
- *That no one has personally gathered enough evidence about testimony's reliability to support what they rely on.
- That experience is useless.
- That books do not count as testimony.
>> Most of what we believe on others' word could not be checked by us, so the reductionist account seems to demand too much.

## 5
**Open problems.**

**Default trust or earned trust?** Reductionists and anti-reductionists still disagree over whether we need positive reasons. Developmental research suggests young children trust adults readily but become selective by about age four or five, which has been used to support mixed views, though the studies and what they show are debated.

**Experts and the novice.** Goldman (2001) argued that a layperson can sometimes tell which expert is more credible, but the clues are weak, and where experts are numerous and independent, agreement is strong evidence. When expert communities are not independent, or are influenced by money or politics, ordinary people have little to go on. How to handle this is unsolved.

**Injustice and credibility.** Fricker (2007) described how prejudice reduces some people's credibility. How to correct for this without removing the sensible use of track records and expertise is still debated.

**Information overload.** On the web, anyone can publish and copies spread. The assumption that agreement among sources shows independence fails when sources repeat each other. Researchers on misinformation study how to help people judge sources and claims, with mixed evidence about which approaches work.

**Where it meets AI.** There is no agreed answer on whether generated text should be treated as testimony, tool output, or something new, and no agreed standard for when it is reasonable to rely on it without checking. Systems that cite sources help only if the citations are genuine and support the claim, and work on whether users check them is early.

?? What is the main point of Goldman's (2001) work on experts?
- That experts are never wrong.
- *That a novice has only indirect clues for choosing between experts, such as argument quality, agreement and track record, and these have limits.
- That novices should always decide for themselves.
- That experts should not be consulted.
>> It sets out how someone who cannot judge the content can still judge the source, and why that is hard.
