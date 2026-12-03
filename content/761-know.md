@@ a-priori-empirical
say: Some claims can be settled by thinking alone, while others can only be settled by looking at the world, and much of the history of philosophy is an argument about where the line falls.
mixup: A priori does not mean innate or obvious, and it does not mean "known before birth". It is about what could justify a claim: reasoning alone, or experience. You may need years of schooling to learn a proof, and the result is still known a priori.
real: In 1976 Kenneth Appel and Wolfgang Haken announced a proof of the four colour theorem, which says that any map can be coloured with four colours so that touching regions differ. Their proof relied on a computer checking nearly 2,000 special cases, more than any person could check by hand. Philosophers such as Thomas Tymoczko (1979) asked whether a result that rests on a machine's run counts as known by thought alone, or whether it now leans on experience of how the machine behaves.

## 1
You are in a windowless room and someone asks, "Is there a three-legged dog next door?" You cannot answer. You have to go and look.

Now they ask, "Is a bachelor unmarried?" You do not need to go anywhere. The answer is in the meaning of the words. Or: "If every dog in the street is brown, and Rex is a dog in the street, is Rex brown?" Again you can answer from your chair.

Some questions need a visit to the world. Others only need you to think. Philosophers call the first kind **empirical** and the second kind **a priori**. Arithmetic is the favourite example of the second kind, which is why you cannot find out that two plus two is four by looking around you. You can look at two apples and two apples, but what the looking shows is an example, not a reason why it must always be so.

?? Which of these could you settle from a chair with no outside information?
- How many people are in the next room.
- Whether it rained in Delhi last week.
- *Whether a number that is divisible by 6 is also divisible by 3.
- The boiling point of ethanol.
>> The divisibility claim follows from what the numbers mean; the others need observation.

## 2
**A priori** knowledge is knowledge whose justification does not depend on particular experience. **Empirical** (or **a posteriori**) knowledge does depend on it. The distinction is about the source of the justification, not about how you came to meet the claim. A child learns that 7 + 5 = 12 from a teacher, but the reason it is true does not come from watching the world.

Three related distinctions are easy to mix up:

- **A priori or a posteriori**: how a claim can be known.
- **Necessary or contingent**: whether it could have been false.
- **Analytic or synthetic**: whether it is true just in virtue of meaning ("all bachelors are unmarried") or says something more.

For a long time these were thought to line up: a priori, necessary and analytic on one side, empirical, contingent and synthetic on the other. Hume (1748) drew such a line, between "relations of ideas" and "matters of fact". Kant (1781) argued for something in between: claims that are synthetic and still known a priori, such as the truths of arithmetic and geometry. Later philosophers pulled the groupings apart further.

**How to think about it.** Ask "what could count against this?" For an a priori claim, no observation could, so you test it by proof or by thought experiment. For an empirical claim, observation can, so you test it by looking. It joins with [[what-is-knowledge]], since the split sorts the sources of knowledge, and with [[rationalism-empiricism]], where rationalists hold that thought can take us a long way and empiricists hold that experience is where knowledge begins.

It is not the same as "easy" versus "hard", or "certain" versus "doubtful". People have made errors in proofs, and observations can be very reliable.

?? A schoolchild is taught that the angles of a flat triangle add up to 180 degrees. Is this a priori or empirical?
- Empirical, because the child learned it from a teacher.
- *A priori, because the justification is a proof, whatever way the child first heard of it.
- Neither, because it is a matter of opinion.
- Empirical, because triangles are objects in the world.
>> The distinction concerns what justifies the claim, not how you happened to learn it.

## 3
**A worked case: is the geometry of space known by thought or by looking?**

For two thousand years, Euclid's geometry was the model of a priori knowledge. One of its results: the angles of any triangle add up to 180 degrees. You can prove it from the starting axioms without leaving your chair.

Now draw a triangle on a globe. Start at the North Pole, go straight down to the equator along one line of longitude, turn through a right angle and travel a quarter of the way round the equator, then turn through another right angle and go straight back up to the pole along a second line of longitude. The three corners are 90, 90 and 90 degrees.

| Corner | Angle |
|---|---|
| Pole | 90 degrees (the two meridians meet a quarter-turn apart) |
| First equator corner | 90 degrees |
| Second equator corner | 90 degrees |
| Sum | 270 degrees |

Nothing in the proof of 180 was wrong. It was a proof about a flat surface. The question "does the proof apply to space?" is now a question about which geometry describes the world, and that is empirical. General relativity (1915) says that space near massive bodies is curved, and measurements of starlight bending during the 1919 eclipse supported it.

**The lesson.** Maths proves what follows from axioms: a priori. Whether the axioms describe the world: empirical. Many arguments about the two kinds of knowledge are really arguments about where this joint sits.

?? On a globe, a triangle with three right angles has angles summing to 270 degrees. What does this show?
- Euclid's proof was wrong.
- *The proof holds for flat surfaces, and whether it applies to a given space has to be found by observation.
- Arithmetic is empirical.
- Triangles do not exist.
>> The result follows from the axioms a priori, but which geometry fits the world is an empirical matter.

## 4
**Under the hood (specialist).** The classical picture was attacked from several sides.

- **Quine (1951)**, "Two Dogmas of Empiricism": the analytic/synthetic line is not as sharp as it looks, and our beliefs face experience together, as a web, rather than one at a time. If so, even logic could in principle be revised in light of experience. He offered quantum theory as a case people had considered.
- **Kripke (1980)**, *Naming and Necessity*: necessity and apriority come apart. "Water is H2O" is necessary, if true at all, yet it was discovered by experiment. And some claims are known a priori yet might have been false: the standard example is "the standard metre bar is one metre long", fixed by a reference stick that could have had a different length.
- **Reliabilism and naturalism**: some philosophers say that what makes a method a source of knowledge is how reliable it is, and that even our a priori faculties are products of evolution which we can study empirically.
- **Hume's fork and Kant's synthetic a priori**: Kant's claim that arithmetic and geometry give us substantive knowledge without observation was challenged when non-Euclidean geometries were developed, as above.

**Method.** The tests used are conceptual analysis, thought experiments, formal proof and, for the other side, controlled observation. Disputes often turn on whether a thought experiment is itself a source of a priori justification or only a way of calling up what we already know from experience.

**Known limits.** Nobody has given a widely accepted account of what a priori justification is. Proofs can be wrong, and "seeming obvious" has misled mathematicians, as with the early belief that a continuous function must be differentiable except at isolated points.

**Where AI meets it.** Mathematics and logic are the places where a system can be checked by thought alone. Proof assistants such as Lean check proofs mechanically, which makes the a priori side something a computer can verify. A language model that proves a theorem and writes it in a proof assistant gives you a result whose correctness does not depend on trusting the model ([[reasoning]], [[validity-soundness]]). Where a model answers questions about the world, it is working on the empirical side, from patterns in text, and its answers need checking against evidence ([[evals]]). The analogy is loose: a model's training is itself an empirical process, so even its "a priori" skill is learned from data.

?? Kripke argued that "water is H2O" is...
- Contingent and a priori.
- Analytic and a priori.
- *Necessary, yet discovered by experiment.
- Neither true nor false.
>> This is a standard example of a necessary truth known a posteriori.

## 5
**Open problems in the field.** What explains a priori justification at all? Rationalists point to a kind of direct insight into abstract truths; naturalists doubt that any such faculty exists. Williamson (2007), in *The Philosophy of Philosophy*, argued that the line between a priori and a posteriori is less useful than it seems, since experience can play a role in almost all knowledge without being the evidence for it. Others, such as Bealer, defend intuition as a distinctive source. Experimental philosophers have tested intuitions across cultures and found some differences, though how large and stable they are is disputed, and some early results have not replicated well.

**Computers and proof.** Tymoczko (1979) argued that proofs which need a machine's run change what a proof is, since a mathematician cannot survey them. Defenders replied that trusting a program is much like trusting a colleague's calculation. Formal verification of the four colour theorem in a proof assistant (Gonthier, 2008) answered part of the worry by making the whole argument checkable by a small trusted program.

**Meeting AI.** Machine-found proofs raise a new case. In 2024 Google DeepMind reported that AlphaProof and AlphaGeometry 2 together solved four of the six problems at that year's International Mathematical Olympiad, with AlphaProof's proofs written in Lean. If a system finds a proof that no person has understood step by step, we still call the result known a priori, but the finding of it was done by a method no one can fully explain. Another question is whether a model trained only on text has any access to the empirical world, or whether everything it says is, in effect, a priori reasoning about text.

Open: whether a priori knowledge is a natural kind or a rough label, and what we should say about knowledge produced by processes we cannot inspect.

?? What did Quine's "Two Dogmas of Empiricism" (1951) question?
- Whether mathematics is useful.
- *Whether there is a sharp line between claims true by meaning and claims true by fact.
- Whether animals can think.
- Whether proofs can be checked.
>> He argued the analytic/synthetic line is blurred and that beliefs face experience as a connected web.

@@ act-rule
say: Act views judge each act by what it brings about, while rule views judge the rule whose general following would do most good, and then say to follow that rule.
mixup: Rule views are not the same as rigid rule-following for its own sake. A rule utilitarian still cares only about results, but asks which rules would give the best results if people adopted them, instead of calculating afresh each time.
real: On 30 October 1935 the Boeing Model 299, the prototype of the B-17 bomber, crashed on a test flight at Wright Field in Ohio, killing the pilot Major Ployer Hill. The cause was that a control lock had been left on. Pilots had flown for years on judgement and memory, but the new plane had too many steps to recall, so the test pilots wrote a short checklist for it. Checklists then spread through aviation, a standard case of a rule adopted because rule-following does better than deciding afresh every time.

## 1
You are a lifeguard. A swimmer is in trouble. You could stop and think about the best thing to do in this exact case, weighing the water, the swimmer's size and the current. Or you could follow the training: reach, throw, row, go, in that order.

Both could be right. On a calm day with plenty of time, thinking it through might find a slightly better move. But on a bad day, with panic and little time, the rule has been tested over many rescues and protects you from your own mistakes.

Moral thinkers have the same split. **Act views** say: look at this act, and do what has the best result. **Rule views** say: pick the rules that would give the best results if everyone followed them, then follow those. So the question is whether you should do the best act each time, or follow the best rules.

?? What is the main difference between an act view and a rule view?
- Act views care about results and rule views do not.
- *Act views judge each choice by its own result; rule views judge the rule that would do most good.
- Rule views allow lying, act views do not.
- Act views are older.
>> Both can care about results; the difference is whether you judge single acts or the rules behind them.

## 2
**Act utilitarianism** says: in each situation, do the act with the best overall consequences. **Rule utilitarianism** says: follow the set of rules whose general acceptance would produce the best consequences, and do not break them even when breaking one would do better in this case.

Why would anyone choose rules?

- **We make mistakes.** If you judge each case yourself, bias, haste and self-interest push you towards convenient answers.
- **Trust.** If everyone broke promises whenever it looked beneficial, promises would be worth nothing. A rule that is reliably kept has value that a single act cannot show.
- **Cost of thinking.** We cannot calculate every time.

The objections are mirror images. Against act views: they seem to permit terrible acts in rare cases, such as punishing an innocent person to calm a riot, and they are demanding to apply. Against rule views: if you know that breaking the rule would do better this once, why follow it? Critics call this "rule worship". Defenders reply that a rule with endless exceptions is not a rule, and that the best rule set may allow sensible exceptions.

**How to think about it.** Both views start from the aim of doing the most good, which is why they sit under [[utilitarianism]]. As the rules harden and begin to look like duties, the rule view moves towards [[deontology]], though a duty-based theorist would defend the rules for different reasons. It is not the same as "following orders" or as being legalistic.

?? A rule utilitarian is asked to keep a promise that will do slightly less good this one time. What do they say?
- Break it, since the result is slightly worse.
- *Usually keep it, since a general practice of keeping promises does more good.
- Ignore consequences altogether.
- Ask the person who made the promise to decide.
>> The rule is justified by the results of everyone following it, not by each single case.

## 3
**A tiny comparison.** Imagine a hospital deciding whether nurses should follow a fixed rule for double-checking medicine doses, or use their own judgement each time. Suppose, for illustration, that over 1,000 doses:

| Approach | Doses done correctly | Errors | Cost of checking |
|---|---|---|---|
| Judgement each time | 990 | 10 | none |
| Fixed double-check rule | 999 | 1 | 1,000 short checks |

If each error costs, say, 500 units of harm and each check costs 1 unit:

- Judgement: 10 × 500 = 5,000 units.
- Rule: 1 × 500 + 1,000 × 1 = 1,500 units.

The rule wins overall, even though in most single cases the nurse's judgement would have been right and the check was a waste. This is the shape of the rule argument: the best act in each case, as judged by the person at that moment, does worse in total than a good rule, because the person's judgement is not perfect.

**Where the argument turns.** Change the numbers: if the judgement error rate were 1 in 10,000, the rule would cost more than it saves. So the rule view is not a dogma. It is a claim, to be checked, that rules do better than case-by-case choice for that kind of decision. Act views win when decisions are rare, stakes are high and the decider is well informed. Rule views win when decisions are frequent, time is short and bias is likely.

?? In the table, what happens if the judgement error rate drops to 1 in 10,000 doses (0.1 errors per 1,000)?
- The rule is still much cheaper.
- *The rule costs more than the errors it prevents, so the argument for the rule weakens.
- Nothing changes.
- The nurse's cost rises.
>> Judgement would cost 0.1 × 500 = 50 units, far below the rule's 1,000 units of checking.

## 4
**Under the hood (specialist).** The act/rule split was developed in the 1950s and 1960s by writers such as J. J. C. Smart, who defended act utilitarianism, and Richard Brandt, who set out rule utilitarianism in *Ethical Theory* (1959). Brad Hooker's *Ideal Code, Real World* (2000) is the best-known recent defence of a rule view. Hooker's version asks which rules, if internalised by most people, would be best, and counts the costs of teaching them.

**Two-level views.** R. M. Hare (1981) proposed that we need two levels of thinking. In daily life we use simple rules, which are good enough and resist self-serving errors. At a critical level, such as designing the rules or facing a conflict between them, we think like an act utilitarian. Many people see this as a way to keep the strengths of both.

**Standard problems.**

- **Collapse.** Lyons (1965) argued that a rule utilitarian who allows rules to be amended for every case ends up giving the same verdicts as act utilitarianism, while one who does not is open to rule worship.
- **Compliance and partial compliance.** What is the best rule if only some people obey it?
- **Demandingness.** Act views can require great sacrifice; rule views can be tuned to ask less, which some see as an advantage and others as a dodge.
- **Measurement.** The calculations need estimates of benefits and costs. Decision analysis and cost-benefit methods are the working tools, along with sensitivity analysis to see which assumptions change the answer.

**Where AI meets it.** The split shows up in how systems are made to behave. Training a model from many case-by-case human judgements of answers ([[rlhf]], [[reward-models]]) is a little like act-by-act evaluation. Giving a model a written set of principles to follow, as in [[constitutional]] approaches, or fixed rules such as [[guardrails]], is closer to a rule view. Designers argue about which is better for the same reasons as above: rules are predictable and checkable but can fail in cases nobody foresaw; judgement adapts but is harder to audit. The match is loose, since a trained model's "judgement" is a learned statistical pattern, not deliberation.

?? What was Hare's two-level proposal?
- Use only act reasoning.
- *Use simple rules in daily life and act-style reasoning at a critical level, such as when designing rules or resolving conflicts.
- Use two different rule books.
- Judge acts by their motives.
>> It tries to keep the reliability of rules and the flexibility of case-by-case thinking.

## 5
**Open problems in the field.** Can a rule view avoid both collapse into the act view and rule worship, or are these two horns of a real dilemma? Hooker (2000) argues that a carefully built rule view does neither, by including a rule to prevent disaster and by counting teaching costs. Critics reply that these additions look designed to fit our intuitions. A second dispute concerns whether the whole contest is badly framed: Parfit, in *On What Matters* (2011), argued that the best versions of several rival theories converge, a view called the Triple Theory, though many readers are not persuaded.

**Experiments.** Psychologists have tested which view people use. Greene and colleagues (2001) found that, in personal dilemmas such as pushing a person to save others, brain regions linked to emotion were more active than in impersonal ones, and people who judged the harmful act acceptable took longer to decide. Later work argued that gut reactions behave like rules shaped by evolution and culture. How far brain scans can settle an ethical question is much debated, and some findings have not replicated cleanly.

**Meeting AI.** Anthropic's published constitution approach (Bai and colleagues, 2022) trained a model to critique and revise its own answers against written principles, a rule-like method that reduces the need for human labels. Questions follow: how should a model treat a case where following the written principle seems to give a worse result, and who decides when the principle should be revised? Self-driving cars bring the same issue in a sharper form: should a car be programmed with a fixed rule or an act-by-act calculation in unavoidable crash situations? The Moral Machine survey (Awad and colleagues, 2018) collected millions of choices from people in many countries and found clear cultural differences in what they preferred, which shows the difficulty of picking one rule for everyone.

Open: how to choose rules under uncertainty about outcomes, and how to design machine decision-makers that can combine firm rules with sensible exceptions.

?? What did Hare's two-level view suggest about everyday life?
- Everyone should calculate each case.
- *Simple rules are usually the best guide, with careful act-style thinking kept for rare critical moments.
- Rules should never be used.
- Only experts should follow rules.
>> It argues that rule-following is what good thinkers would recommend for ordinary situations.

@@ animal-ethics
say: Animal ethics asks what we owe to animals, and whether their suffering counts for as much as ours.
mixup: Saying that animal suffering matters is not the same as saying animals have the same rights as people. Even the strongest views usually ask for equal consideration of similar interests, not identical treatment.
real: In 2022 the United Kingdom passed the Animal Welfare (Sentience) Act, which requires government to consider the welfare of animals as sentient beings when making policy. It followed a review by the philosopher and scientist Jonathan Birch and colleagues, who looked at evidence for suffering in invertebrates. Their report led the government to extend the law's recognition of sentience beyond vertebrates to decapod crustaceans, such as crabs and lobsters, and to cephalopod molluscs, such as octopuses.

## 1
A boy sees a dog being kicked and feels that it is wrong. Ask him why and he may say, "It hurts him." He does not say that the dog can do sums or vote. He points at the pain.

Many people share that feeling. Others reply that a person matters in a way an animal does not: we can speak, plan, and make promises. And most of us eat meat or wear leather while caring about our pets, which suggests our views are not neat.

**Animal ethics** is the study of these questions. It asks whether a pig's suffering counts as much as a person's, what we may do to animals for food, science or fun, and why we draw the lines where we do.

?? Why do many philosophers focus on suffering when they ask what we owe to animals?
- Because animals cannot reason at all.
- *Because pain and distress seem to matter for any being that can feel them, whatever else it can or cannot do.
- Because suffering is always the same in all animals.
- Because law says so.
>> The argument is that the capacity to feel gives a being interests that others should take into account.

## 2
**Animal ethics** is the part of moral philosophy that asks what we owe animals and why. The main positions:

- **Equal consideration (Peter Singer, *Animal Liberation*, 1975).** The interests of any being that can suffer deserve the same weight as similar interests of others. A pig's pain counts as much as a person's similar pain. Singer is a utilitarian, so his argument is about weighing interests, not about rights. He used the term "speciesism" (coined by Richard Ryder in 1970) for favouring one's own species with no good reason.
- **Rights (Tom Regan, *The Case for Animal Rights*, 1983).** Animals that are "subjects of a life", with beliefs, desires and a sense of the future, have rights not to be used merely as means.
- **Indirect duties (Kant).** We should not be cruel to animals, but only because cruelty makes us worse towards people.
- **Contractualist and relational views.** Morality arises among beings who can make agreements, or from relationships; animals may still matter through our relations and duties to them.
- **Care and virtue views.** Cruelty is a vice and compassion a virtue.

**How to think about it.** Every position needs an answer to "what makes a being count?", which is the question of [[moral-status]], and a view on which beings can feel, which is [[sentience]]. It is not the same as animal welfare, which is the practical aim of reducing suffering within current uses, and it is not the same as animal rights activism, which is one way of acting on some of the positions.

?? Which view holds that animals matter only because cruelty to them makes us treat people worse?
- Equal consideration.
- Animal rights.
- *Kant's indirect duty view.
- Utilitarianism.
>> Kant held that we have duties regarding animals but not directly to them.

## 3
**An argument laid out as premises and conclusion** (a simplified version of Singer's case):

1. Pain is bad whether it is felt by a person or by another being, other things equal.
2. Pigs can feel pain, with evidence from their behaviour and their nervous systems.
3. We should give equal weight to equal interests.
4. So we should count a pig's pain as we would count a person's similar pain.
5. Raising pigs in conditions that cause great suffering for small benefits to us is therefore hard to justify.

**Testing it.** A critic can challenge premise 1 ("is the pain of a being without self-awareness as bad?"), premise 2 (how do we know?), or the step from 4 to 5 (benefits to us may be large). Notice what the conclusion does not say. It does not say a pig's life is worth the same as a person's: Singer argued that a being with plans for the future may lose more by dying. It also does not say we may never use animals, only that the reasons for doing so need to be weighed.

**A small weighing.** Suppose a farming method adds 100 units of suffering per animal to save 1 unit of cost per consumer, spread over 1,000 consumers: 1,000 units saved against 100 units caused for one animal. On a pure weighing, the method may pass. Raise the number of animals to 50, and the sum of suffering is 5,000, which exceeds the saving. The result depends on numbers that are hard to measure, which is one reason people disagree.

?? Which premise would a person deny if they said "pigs only seem to feel pain; they are just machines"?
- Premise 1.
- *Premise 2.
- Premise 3.
- None of them.
>> They deny that pigs have pain at all, which is a claim about animal minds.

## 4
**Under the hood (specialist).**

**Arguments from marginal cases.** If we say that humans matter because they can reason, what about human infants or people with severe cognitive disability? Either they also lack full status, or reasoning is not the real basis. Defenders of human priority reply that membership of a kind, relationships, or typical capacities matter (Cora Diamond and others), or that rationality as a species trait is enough.

**Methods.** Moral philosophers use thought experiments, the search for consistency in our judgements, and reflective equilibrium. Empirical work enters in two places: evidence about which animals can suffer ([[sentience]]), and measuring welfare, using behaviour (preference tests, stereotypies), physiology (stress hormones) and health.

**Applied frameworks.**

- The "Five Freedoms" (grew out of the 1965 Brambell report in the UK and were set out as a list by the Farm Animal Welfare Council in 1979) and the later "Five Domains" model list what animals need.
- The "3Rs" for research (Russell and Burch, 1959): replace, reduce, refine.
- Debates about wild animal suffering, whether we should intervene in nature, and the ethics of lab-grown meat.

**Known limits and rival accounts.** Utilitarian views face the worry that aggregated small harms might outweigh a large harm to a person. Rights views struggle with conflicts of rights and with animals that cannot claim them. Relational views can explain why we owe more to a pet than to a wild bird but may seem to make duties depend on proximity.

**Where AI meets it.** The same argument form is now used about machines. If what matters is the capacity to feel, then whether future AI systems could matter morally depends on whether they have anything like experience ([[moral-status]], [[sentience]]). Authors such as Long, Sebo and colleagues (2024), in a report on taking AI welfare seriously, argued that the possibility should be treated as a live one, borrowing from the way animal cases were handled. The match is loose: for animals we have shared biology as evidence, and for AI we do not, and AI systems are trained on human text that describes feelings, which can make their claims poor evidence.

?? What is the "argument from marginal cases"?
- An argument that animals are machines.
- *An argument that if reasoning is what gives humans moral status, then some humans who lack it would lose status too, so reasoning cannot be the whole basis.
- An argument about cheap meat.
- An argument for vegetarianism from nutrition.
>> It tests whether the features we use to exclude animals would also exclude some humans.

## 5
**Open problems in the field.** How should we weigh the interests of beings with very different minds, when we do not know how to compare experiences? How should we treat huge numbers of small animals such as insects and fish, if there is even a modest chance that they suffer? Birch (2024) in *The Edge of Sentience* argues for a precautionary approach: act on proportionate steps when there is a realistic possibility of sentience, without waiting for proof, and be open to debate about which steps are proportionate. Others worry that this stretches concern so thin that it becomes unusable.

**Evidence and law.** The 2012 Cambridge Declaration on Consciousness, signed by a group of neuroscientists, said that many non-human animals have the neural basis for conscious states. The 2024 New York Declaration on Animal Consciousness went further to say that there is a realistic possibility of consciousness in all vertebrates and many invertebrates, including insects. Such declarations are statements of expert opinion, not settled proof, and some researchers think they go beyond the evidence.

**Meeting AI.** Questions about how to treat possibly sentient machines are being asked in the shadow of animal ethics, with the same difficulty: we may have to decide under deep uncertainty, and we can err by giving too little concern or too much. Another overlap is the use of AI to monitor animal welfare, for example through cameras that detect signs of pain, and to analyse animal sounds.

Open: how to compare welfare across species, how to act under uncertainty about sentience, and whether the arguments from animals extend to artificial minds.

?? What approach does Birch (2024) recommend when there is a realistic possibility of sentience but no proof?
- Do nothing until there is proof.
- *Take proportionate precautionary steps without waiting for certainty.
- Treat all animals as having full human rights.
- Ban all experiments.
>> Waiting for proof may let serious suffering go on, while doing too much may be unworkable, so he argues for proportion.

@@ animal-minds
say: To tell which animals think and feel, we compare their behaviour, brains and bodies with our own and test each explanation against simpler ones.
mixup: An animal that behaves as if it understands may only have learned a simple trick, and an animal that fails a human-style test may still have a rich inner life. Neither a clever result nor a failed test settles the question.
real: In the early 1900s a horse called Clever Hans in Berlin seemed able to do arithmetic, tapping out answers with his hoof. In 1907 the psychologist Oskar Pfungst showed that Hans was reading tiny, unintended movements of the questioner's head and body. When the questioner did not know the answer, or Hans could not see him, Hans failed. The case became the standard warning to researchers to design experiments so that the experimenter cannot cue the animal.

## 1
You and a friend look at a crow dropping a nut on a road, then waiting for a car to crack it. Your friend says, "That crow is clever." You say, "It might just have learned that nuts crack on roads." How could you tell?

You cannot ask the crow. You can only watch what it does, test it with new problems, and look at its brain and body. If it solves a problem it has never seen, that is some evidence of more than a simple habit. If it flinches, learns to avoid a place where it was hurt, and gives up a treat to escape a shock, that is some evidence that it feels pain.

This is the study of **animal minds**: working out which animals think and feel, and how, from the outside. It is hard because, as the philosopher Thomas Nagel asked in 1974, we cannot know what it is like to be a bat, let alone a crow or an octopus.

?? Why can't we just ask an animal what it feels?
- Animals never feel anything.
- *Animals cannot tell us in words, so we have to infer from behaviour and biology.
- Animals refuse to answer.
- Their feelings are always the same.
>> Without language reports we rely on indirect evidence, which can be misread.

## 2
Research on animal minds asks two kinds of questions:

- **Cognition**: what can the animal know, remember, plan and work out? Examples: tool use in New Caledonian crows, counting in bees, recognising faces in sheep.
- **Sentience**: can the animal feel anything, such as pain, fear or pleasure? ([[sentience]])

**Ways of finding out.**

- **Behaviour**: learning, problem solving, trade-offs (does it pay a cost to avoid something nasty?), play, comfort-seeking.
- **Brains and bodies**: nociceptors (pain-sensing nerves), brain regions involved in processing, chemicals such as opioids that reduce pain.
- **Evolution**: related animals with similar structures are likely to have similar abilities, though not always.

**A guard against over-reading.** In 1894 the psychologist Conwy Lloyd Morgan proposed his canon: do not explain behaviour by a higher mental ability if a lower one will do. Critics note that this can bias us against animals, and some now ask for fair treatment of both the simple and the rich explanation.

**How to think about it.** It is a case of the old puzzle of [[other-minds]]: all we ever have of another mind is its behaviour and its body, and we make judgements by analogy. Its stakes are practical: whether animals can suffer decides law and farming rules. It is not the same as asking whether animals have human-like language or reason, and it is not the same as the question of [[consciousness]] in general.

?? What does Morgan's canon advise?
- Always assume animals are smart.
- *Do not explain behaviour by a higher mental ability if a simpler one can explain it.
- Never study animals.
- Always assume animals are machines.
>> It is a rule of caution against reading too much into behaviour, though it can be applied too strictly.

## 3
**A classic experiment, step by step: Clever Hans (Pfungst, 1904 to 1907).**

1. Hans answers questions from his owner, Wilhelm von Osten, and from the public, tapping a hoof the correct number of times. Many were convinced he understood.
2. A commission of experts found no trickery by the owner. Pfungst then tested Hans in controlled conditions.
3. He varied what the questioner knew and what Hans could see.

| Condition | Questioner knew the answer? | Hans could see questioner? | Result |
|---|---|---|---|
| Normal | Yes | Yes | Mostly correct |
| Questioner did not know answer | No | Yes | Failed |
| Questioner hidden by screen | Yes | No | Failed |

4. Pfungst concluded that Hans was watching small head movements: as he reached the right number, the questioner relaxed, probably without noticing, and Hans stopped.

**What it shows.** Hans did notice something, and did it cleverly, but it was not arithmetic. The experiment's design is the lesson: change one thing at a time and keep the person who knows the answer out of the loop. Modern studies use "blind" testers for this reason. Notice what the case does not show: it does not show that horses cannot think, only that this evidence did not show it.

?? In the Clever Hans test, what did Pfungst change to find out how Hans was getting the answers?
- The horse's food.
- *Whether the questioner knew the answer and whether Hans could see the questioner.
- The time of day.
- The horse's owner.
>> Hans failed when the cue was removed, which showed he was reading the questioner and not doing arithmetic.

## 4
**Under the hood (specialist).**

**Tests used.**

- **Mirror self-recognition** (Gallup, 1970): put a mark on the animal where it can only see it in a mirror, and see whether it touches the mark. Chimpanzees, some other apes, dolphins, elephants and magpies have passed; some fish have shown suggestive results, but whether the test measures self-awareness or something narrower is disputed, and many animals that fail may rely on smell or hearing.
- **Metacognition tests**: does an animal opt out of a hard question, suggesting it knows that it does not know?
- **Tool use and planning**: New Caledonian crows bend wire into hooks (Weir, Chappell and Kacelnik, 2002). Scrub jays seem to store food with regard to future needs (Raby and colleagues, 2007).
- **Motivational trade-off tests for pain**: hermit crabs given small electric shocks left their shells more readily, and the readiness depended on how good the new shell was (Elwood and Appel, 2009), which is what we would expect if the shock was felt as unpleasant and weighed against other things, rather than a simple reflex.

**Criteria for sentience.** Birch and colleagues have used lists of markers: nociceptors, brain regions that integrate information, pain-reducing chemicals, trade-offs, learning that avoids harm, and flexible responses. The more markers an animal shows, the stronger the case. Cephalopods such as octopuses have large nervous systems, about two thirds of their neurons in the arms, and show many markers.

**Limits.** Convergent evolution means that very different brains can do similar things; absence of a cortex does not prove absence of feeling (birds, which lack a layered cortex, show advanced cognition). Behavioural markers can be mimicked by simple mechanisms. Animals tested in labs may behave unnaturally. There is a bias to study animals that are like us.

**Where AI meets it.** The marker approach is now being applied to machines. Butlin and colleagues (2023) drew up indicator properties for consciousness from scientific theories and used them to assess AI systems, finding no current system a strong candidate. Birch has pointed to a "gaming problem": a language model trained on human text can produce exactly the behaviours we take as markers ([[language-model]], [[turing-test]]) without having the feelings behind them, so the markers that work for animals work less well for AI. In the other direction, machine learning is used to analyse recordings of whale and bird calls, and to track animal behaviour on camera. The analogy between animal and AI minds is loose, since animals share an evolutionary history with us and AI does not.

?? Why is the "gaming problem" a special difficulty for judging AI sentience?
- AI systems cannot talk.
- *A system trained on human text can reproduce the behaviours we use as markers without having what they signal in animals.
- AI systems have no software.
- Markers are the same in animals and AI.
>> Markers are evidence only when it is unlikely that something else would produce them; training on human descriptions of feelings weakens that link.

## 5
**Open problems in the field.** How much of the animal mind can be inferred from behaviour alone? Frans de Waal argued in *Are We Smart Enough to Know How Smart Animals Are?* (2016) that researchers have often underestimated animals by testing them on human-style tasks, and that tests should fit each species' own senses. Others, in the tradition of Morgan, warn against anthropomorphism. Whether insects feel anything is open; studies suggest bees may show pessimism-like biases after being shaken (Bateson and colleagues, 2011), though how to read these is debated.

**Public statements.** The 2012 Cambridge Declaration on Consciousness, by a group of neuroscientists, said that the neural substrates of consciousness are not unique to humans, and listed mammals, birds and octopuses. The 2024 New York Declaration on Animal Consciousness argued for a realistic possibility of consciousness in all vertebrates and many invertebrates. These are statements by researchers, not proven results.

**Meeting AI.** The tools from animal studies are being tried on AI, and the problem of what we should do under uncertainty is the same. Birch (2024) in *The Edge of Sentience* argues for judging cases by the evidence available and for proportionate caution, in animals and in AI. Interpretability research on language models ([[interpretability]]) may one day give a counterpart to brain scans, though what a model's internal states would show about experience is unclear.

Open: what a reliable test for experience would look like, how to compare experiences across very different bodies, and whether any behaviour can be strong evidence for AI.

?? Why does the study of animal minds usually look at brains and bodies as well as behaviour?
- Behaviour is always reliable.
- *Behaviour can be mimicked by simple mechanisms, so shared biology gives independent evidence.
- Animals have no behaviour.
- It is easier to test brains.
>> Evidence from several independent sources makes a conclusion stronger than behaviour alone.

@@ argument-structure
say: An argument offers some claims, the premises, as reasons to accept another claim, the conclusion, and learning to see that shape is the first step in judging any piece of reasoning.
mixup: An argument is not a quarrel, and it is not any strong opinion. Saying "this is obviously true" states a view; saying "this is true because of these reasons" is an argument. A claim only becomes a premise or a conclusion by the job it does in the reasoning.
real: In 1913 the American legal scholar John Henry Wigmore published a method for charting the evidence in a court case, in his book on judicial proof. Each piece of evidence got a numbered symbol, and arrows showed which pieces were meant to support which conclusions, so a lawyer could see the whole case on one page. It is one of the earliest argument maps, and the idea returns in modern argument mapping software used in teaching and in analysing legal and scientific reasoning.

## 1
Your friend says, "We should take the early train." That is an opinion. You ask, "Why?" She says, "The later one is always packed, and we need seats because you are carrying the cello." Now she has given reasons.

A reason offered in support of something is a **premise**. The thing it is meant to support is the **conclusion**. Together they make an **argument**: here, "The later train is packed; we need seats; so we should take the early train."

Seeing this shape helps you tell a real argument from someone just stating an opinion. You can ask: what is being claimed, what are the reasons, and do the reasons really support the claim? Usually the clue is a small word: "because", "since", "so", "therefore".

?? In "The shop must be closed, because the lights are off", which part is the conclusion?
- The lights are off.
- *The shop must be closed.
- Because.
- There is no conclusion.
>> The claim being supported is the conclusion; the lights are the reason offered for it.

## 2
An **argument**, in the logician's sense, is a set of claims in which some, the **premises**, are offered as reasons to accept another, the **conclusion**. A claim is something that can be true or false ([[statements-claims]]); questions, commands and exclamations are not claims, though they may carry them.

**Spotting the parts.**

- **Conclusion words**: so, therefore, hence, it follows that, thus.
- **Premise words**: because, since, given that, for, as shown by.
- **Hidden premises.** Many arguments leave a step unsaid: "She is a doctor, so she can prescribe this" assumes that doctors can prescribe it. Spelling it out can show whether you agree.
- **Chains.** One argument's conclusion can be another's premise.

**How to think about it.** The first job with any text is to ask what claim it wants you to accept and what it gives as reasons. Then you judge two separate things: whether the premises are true, and whether, if true, they give good support to the conclusion (see [[validity-soundness]]). The ideas that build on this include [[deduction-induction]], [[counterexamples]], [[informal-fallacies]] and [[paradoxes]].

It is not the same as an explanation. "The bridge fell because of rust" explains something we already accept, while an argument tries to establish something we may doubt, though the same sentence can do either job.

?? What is a hidden premise?
- A premise the author is ashamed of.
- *A claim the argument depends on but does not state.
- A conclusion with no premises.
- A mistake in spelling.
>> Many arguments leave out a step; spelling it out lets you judge it.

## 3
**Working an example by hand.** Take this paragraph.

"Our local library should stay open on Sundays. Many people work during the week, so Sunday is the only day they can visit. And the library is the only free place to study in town, since the cafe charges for seats."

Step 1: find the conclusion. "The library should stay open on Sundays."

Step 2: list the premises and label them.

| Label | Claim | Role |
|---|---|---|
| P1 | Many people work during the week. | Premise |
| P2 | So Sunday is the only day many people can visit. | Sub-conclusion (from P1) and premise |
| P3 | The library is the only free place to study in town. | Premise |
| P4 | The cafe charges for seats. | Premise (supports P3) |
| C | The library should stay open on Sundays. | Conclusion |

Step 3: draw the arrows: P1 supports P2; P4 supports P3; P2 and P3 together support C.

Step 4: look for hidden premises. The argument assumes that the library's benefits are worth the cost of opening, and that people would use it. These are not stated.

Step 5: judge. The premises look plausible, but P2 goes too far: "only day" is an overstatement, since many people could visit in the evenings. A better version says "a convenient day". Writing it out in this way turned a vague impression into specific points that you can accept or challenge.

?? In the example, why is P2 both a conclusion and a premise?
- It is a mistake.
- *It is supported by P1, and then helps support the final conclusion.
- Because it comes second.
- It has no job.
>> In a chain of reasoning, a claim can be the conclusion of one step and the premise of the next.

## 4
**Under the hood (specialist).**

**Standard form.** Write premises on numbered lines above a bar and the conclusion below. This forces each claim into a separate sentence and exposes gaps.

**Models of argument.**

- **Diagrams** (Beardsley, 1950, in *Practical Logic*): numbered claims with arrows for support. Arrows may join (premises that work together) or be separate (independent reasons).
- **Toulmin's model** (1958, *The Uses of Argument*): claim, grounds, warrant (the general rule that links grounds to claim), backing for the warrant, qualifier ("probably") and rebuttal. It suits everyday and legal reasoning better than strict logic does, since it allows arguments that support a conclusion without guaranteeing it.
- **Argumentation schemes** (Walton): templates such as argument from expert opinion, each with critical questions to test it.
- **Formal systems** (Dung, 1995): abstract frameworks in which arguments attack one another, and a set of arguments is acceptable if it defends itself against all attacks. Used in computer science and law.

**Two ways to fail.** The premises can be false, or they can fail to support the conclusion even if true. A good habit is to check both separately. "Charity" in reading means giving the strongest sensible version of an argument before you criticise it.

**Where AI meets it.** *Argument mining* uses machine learning to find claims, premises and the support or attack links in text, for example in debates, essays and legal rulings ([[language-model]]). Language models are also asked to write out reasoning step by step ([[chain-of-thought]]), and whether those steps are really the argument behind the answer is a question about structure and faithfulness. In AI safety, Irving, Christiano and Amodei (2018) proposed "debate": two models argue opposite sides, and a human judge decides, on the hope that a flawed argument is easier to expose than to hide. The fit is loose: a model's written steps may be a justification added after the fact rather than the reason it reached its answer.

?? In Toulmin's model, what is a warrant?
- The conclusion.
- *The general rule that connects the grounds to the claim.
- A legal order.
- A premise that is false.
>> A warrant says why the grounds count as support for the claim.

## 5
**Open problems in the field.** There is no single accepted theory of what makes an argument good in everyday settings. Deductive logic gives a clear test but fits only some arguments. Informal logic and argumentation theory (Walton, Hitchcock, Blair and others) ask what standards apply to arguments that give good but not conclusive support, and whether context and purpose change the standards. Another question is whether arguments are mainly tools for finding the truth or for persuading others. Mercier and Sperber (2011) proposed that human reasoning evolved mostly to produce and evaluate arguments in social exchange, which would explain why we are better at finding flaws in other people's reasoning than our own. That account is debated.

**Teaching.** Studies of argument mapping in courses have found gains in critical thinking scores for students who practise it (van Gelder and colleagues, 2004, reported a gain of about 0.8 standard deviations in one semester, above what is usual for ordinary courses, though without a control group), though the size of the effect and its transfer to other areas are still discussed.

**Meeting AI.** Models can now write fluent arguments for nearly any position. Studies of persuasion by language models have found that they can be as persuasive as people in some settings (for example, work by Salvi and colleagues in 2024 reported that a model with personal information could beat human debaters in online debates), which raises questions about telling good arguments from slick ones. Argument structure also matters for evaluation: a long answer from a model is much easier to check when each claim and its support are laid out.

Open: how to measure the quality of an informal argument automatically, and how to build systems whose stated reasoning is the reasoning they actually use.

?? What did Mercier and Sperber (2011) propose about human reasoning?
- That it evolved only for maths.
- *That it evolved mostly for producing and evaluating arguments in social settings, which explains why we spot others' flaws more than our own.
- That it is always correct.
- That it cannot be improved.
>> It is an account that reasoning is social, and it remains debated.

@@ autonomy-persons
say: To be autonomous is to govern yourself by reasons you can call your own.
mixup: Autonomy does not mean doing whatever you feel like, and it does not mean having no influences. Everyone is shaped by family and culture. The question is whether you can reflect on your reasons and act on them without being manipulated or forced.
real: In 1914, in the case of Schloendorff v. Society of New York Hospital, the judge Benjamin Cardozo wrote that every adult of sound mind has the right to decide what is done with their own body, and that a surgeon who operates without the patient's consent commits an assault. The patient, Mary Schloendorff, had agreed to an examination under anaesthetic but had told the doctors not to operate. A growth was removed anyway. The ruling is a landmark for the legal rule that medical treatment needs consent.

## 1
Two people go for a swim in cold water at dawn. One does it because she loves it. The other does it because a group chat will tease him if he does not, and he secretly hates it.

Both are in the water. But only one of them is acting on a reason she can call her own. The second is steered by pressure from others.

**Autonomy** is the idea that a person should steer their own life by reasons they accept as theirs. Not just "I was allowed", but "I decided, and I would still stand by it after thinking about it." That is why the question "when is a choice really your own?" is so hard. People are always influenced, and the difference between influence and control is where the debate lives.

?? What is the main difference between the two swimmers?
- One swims faster.
- *One acts on reasons she endorses, and the other acts because of outside pressure he does not endorse.
- One is allowed and the other is not.
- One knows how to swim.
>> Autonomy is about whether the reasons driving the choice are ones the person accepts as their own.

## 2
**Autonomy** means self-government: acting on values and reasons that are your own, not simply imposed by others or by compulsion. The word comes from Greek, "auto" (self) and "nomos" (law).

Two meanings need to be kept apart.

- **Personal autonomy**: a feature of a person's life and choices, where they are able to shape it by their own reflection.
- **Moral autonomy** (Kant, 1785): the ability of rational beings to give themselves the moral law, instead of just obeying outside authority. For Kant this is the basis of human dignity ([[kantian-ethics]]).

Conditions that are often listed for autonomous choice:

- **Competence**: the ability to understand and weigh reasons.
- **Information**: knowing what you are choosing.
- **Voluntariness**: no coercion or manipulation.
- **Authenticity**: the choice fits values you endorse on reflection.

**How to think about it.** Autonomy is a kind of freedom, so it connects to [[free-will]], and it builds on [[intention-action]]: acting for reasons. In ethics it is the ground of [[consent]], of the [[harm-principle]] (that people may run their own lives unless they harm others) and of the objection to [[paternalism]]. Today it is invoked when people debate medical consent, manipulative advertising or persuasive apps.

It is not the same as [[alignment]]: autonomy asks whether a person governs themselves, while alignment asks whether an AI system pursues human goals. It is also not the same as independence: someone who relies on a doctor's advice and chooses to follow it can still be autonomous.

?? Which of these most threatens a person's autonomy?
- Taking advice from a trusted friend.
- *Being manipulated into a choice by someone who hides what they are doing.
- Being influenced by the culture they grew up in.
- Making a mistake.
>> Hidden manipulation bypasses the person's own reasoning, unlike advice they can weigh.

## 3
**A thought experiment laid out step by step: Frankfurt's two addicts (1971).**

Harry Frankfurt argued that what marks a person is having desires about their own desires.

- **First-order desire**: I want a drink.
- **Second-order desire**: I want to be someone who does not want a drink.

Three people are addicted to a drug and all feel a strong craving.

| Person | Craving | Higher-order stance | Does the craving control them? |
|---|---|---|---|
| The unwilling addict | Yes | Hates it, wants to be free of it | Yes, against his own will |
| The willing addict | Yes | Endorses it, wants to go on | Yes, but in line with his own will |
| The wanton | Yes | Has no view about his desires | He just follows the strongest |

**Reasoning.** Frankfurt held that the unwilling addict is not acting freely: his own will is overridden. The willing addict acts on a desire he endorses, so in Frankfurt's sense he is acting freely even though he is addicted. The wanton lacks the reflection that makes someone a person in the full sense.

**Testing it.** Critics point out that a willing addict may endorse his craving because the craving has distorted his judgement. Does the higher-order endorsement count if it was produced by manipulation? This leads to the question of how a person's values were formed, not only whether they endorse them now.

?? In Frankfurt's account, what separates the willing from the unwilling addict?
- The strength of the craving.
- *Whether the person endorses the craving on reflection.
- The kind of drug.
- Whether they are caught.
>> The unwilling addict's will is overridden; the willing addict's actions match his own endorsement.

## 4
**Under the hood (specialist).**

**Competing accounts.**

- **Hierarchical (Frankfurt, 1971; Dworkin, 1988)**: autonomy is endorsing your motives on reflection.
- **Historical**: it also matters how your values came about; a value installed by brainwashing is not yours even if you endorse it.
- **Procedural and substantive**: procedural views count a choice as autonomous if it came from the right process of reflection. Substantive views add that some choices, such as choosing to be a slave, cannot be fully autonomous whatever the process.
- **Relational (Mackenzie and Stoljar, 2000)**: autonomy develops in relationships and depends on social conditions such as education, respect and options, so oppression can damage it from the outside.
- **Kantian**: autonomy is the capacity to act on principles that any rational being could accept.

**Practical forms.**

- **Informed consent** in medicine: capacity, disclosure, understanding, voluntariness, decision.
- **Adaptive preferences**: people may lower their wishes to fit poor options. Is the choice then autonomous?
- **Nudges** (Thaler and Sunstein, 2008): changing the default option steers behaviour without forbidding anything. Defenders say it respects choice; critics say it bypasses reasoning when it works by exploiting biases.

**Limits.** No test of authenticity is widely accepted, and evidence from psychology that choices are often shaped by things we do not notice leaves open how much autonomy people have in practice.

**Where AI meets it.** Systems that rank content and suggest what to do next can shape what people want, not just what they choose, so questions about autonomy arise whenever a product is tuned to maximise attention. Language models can also persuade: Costello, Pennycook and Rand (2024) found that short conversations with a model reduced belief in conspiracy theories, which shows persuasion by evidence can be effective, and also that the same ability could be used the other way. Whether such influence respects or bypasses a person's reasoning depends on whether it gives reasons they can weigh and whether it is open about what it is doing ([[sycophancy]] is a related risk, where a system tells people what they want to hear). The comparison to human manipulation is imperfect: an AI system can adapt to one person's weak points at a scale no human could.

?? What do historical accounts add to the hierarchical account of autonomy?
- That autonomy requires wealth.
- *That how a value came about matters, so a value installed by manipulation is not truly yours even if you endorse it.
- That feelings do not matter.
- That autonomy is only about law.
>> They deal with the case where the person's endorsement is itself a product of manipulation.

## 5
**Open problems in the field.** Does autonomy come in degrees, and how much is enough for consent? Is it good in itself or good for what it brings? Relational theorists argue that autonomy depends on a person's social setting, and so cannot be protected just by leaving people alone. Others fear this opens the door to overriding people's choices in the name of their "real" interests, which is the worry behind objections to paternalism. A further problem is the link to [[free-will]]: if all our choices have causes we did not choose, can anyone be autonomous? Compatibilists say yes, since what matters is acting from your own reasoning; others disagree.

**Evidence.** Studies in behavioural economics have shown that defaults and framing affect choices, such as the high rate of organ donor registration in countries where donation is the default (Johnson and Goldstein, 2003). Later work found that effects of defaults vary and sometimes fade, and that some published nudge effects are smaller than first reported.

**Meeting AI.** The new questions are about scale, personalisation and honesty. If an assistant knows your habits and weaknesses, when does help become steering? Proposals include requiring transparency about persuasive aims, giving people control over personalisation, and testing systems for manipulation. Some AI developers write principles into model guidelines that say a model should preserve the user's ability to reach their own conclusions, which treats autonomy as a design aim. How to measure autonomy in practice is unresolved.

Open: how to tell help from manipulation, how to protect autonomy when systems know people better than they know themselves, and how far a person's choices should count when their preferences were shaped by those systems.

?? What is the worry behind the objection that relational autonomy could justify overriding choices?
- That people are too independent.
- *That someone could claim a person's "real" interests differ from their stated choice, and use this to overrule them.
- That autonomy is only for adults.
- That laws are unfair.
>> It is a danger that appeals to hidden "real" interests are used to justify paternalism.

@@ behaviourism
say: Behaviourists hold that talk about the mind can be turned into talk about behaviour, since only behaviour can be observed.
mixup: There are two different behaviourisms. One is a method in psychology, which studies only observable behaviour. The other is a philosophical claim that mental words simply mean patterns of behaviour. A scientist can hold the first without the second.
real: In 1943 the psychologist B. F. Skinner's Project Pigeon received funding from the United States National Defense Research Committee, to train pigeons to guide a missile. A pigeon in the nose cone pecked at an image of the target, and its pecks steered the missile. The birds did well in tests, but the military did not take the project into use, and it was cancelled in 1944. It was an early demonstration of how far training by reward could shape what an animal does.

## 1
Suppose you want to know whether your dog is happy. You cannot see inside its head. What you can see is that it wags its tail, runs to the door, and leaps up when you pick up the lead. You say, "She is happy", and what you mean is, more or less, that she acts in those ways.

**Behaviourism** takes that idea seriously. It says that you cannot observe a thought or a feeling in another creature, only what it does, so a science of the mind should study behaviour, and talk about the mind should be turned into talk about behaviour.

The hard question is whether this leaves anything out. Is thinking nothing more than how you act, or can there be a feeling with no outward sign at all?

?? What would a behaviourist say it means for a dog to be happy?
- That it has a secret inner glow.
- *That it behaves in the ways we call happy, such as wagging its tail and running to the door.
- That it never needs food.
- That nobody can know.
>> A behaviourist replaces talk about inner states with talk about what the animal does and is disposed to do.

## 2
**Behaviourism** has three main forms.

- **Methodological behaviourism** (John B. Watson, 1913): psychology should be an objective science of observable behaviour. Inner states are off limits as data, whether or not they exist.
- **Radical behaviourism** (B. F. Skinner): thoughts and feelings may exist, but they are behaviour too, shaped by the animal's history of rewards and punishments, and they do not explain what we do.
- **Philosophical (logical) behaviourism** (Gilbert Ryle, *The Concept of Mind*, 1949; Carl Hempel): a claim about meaning. To say someone is in pain, or believes it will rain, is to say they behave, or are disposed to behave, in certain ways. Ryle mocked the idea of a mind as a "ghost in the machine".

**Why it caught on.** Early psychology relied on people looking inward and reporting what they saw, and different people reported different things. Behaviour can be counted and tested.

**How to think about it.** It is one answer to the [[mind-body]] problem that avoids a hidden inner world, and a view about what [[mental-states]] are. It is not the same as saying that people have no minds, and not the same as the claim that all behaviour is learned.

**Where you meet it.** In the training of animals and children by reward, in behaviour therapy, and in the idea that if a machine acts exactly like a person, we should say it thinks, which is the flavour of the Turing test ([[turing-test]]).

?? How does a philosophical behaviourist like Ryle treat the claim "Anna believes it will rain"?
- As a report of a private picture in Anna's head.
- *As a claim that Anna is disposed to act in certain ways, such as taking an umbrella.
- As nonsense.
- As a prediction of weather.
>> Mental words are analysed as patterns of actual and possible behaviour.

## 3
**A worked example from the laboratory: reinforcement in a Skinner box.**

A hungry rat is put in a box with a lever. When it presses, a food pellet drops. Skinner counted lever presses over time and plotted the totals as a cumulative record.

| Session | Rule | Presses in 10 minutes |
|---|---|---|
| 1 | No food for pressing | 3 |
| 2 | Food after every press (continuous reinforcement) | 40 |
| 3 | Food after every press, rat now trained | 55 |
| 4 | Food stopped (extinction) | 30, then falling to near 0 |

These numbers are illustrative, but the pattern is the classic one: behaviour that is followed by a reward becomes more frequent; when the reward stops, it fades over time.

**Schedules.** What matters is when the reward arrives. On a *fixed ratio* schedule (food every 10th press) animals press quickly, then pause after each reward. On a *variable ratio* schedule (food after an average of 10 presses, but unpredictable) they press at a high, steady rate and keep going long after the reward stops. Skinner argued that slot machines work on a variable ratio.

**What the behaviourist concludes.** All we need to explain the rat is the history of rewards. Notice what has been left out: nothing in the table says what the rat "wants", and a behaviourist would say that talk is unnecessary.

?? Which schedule keeps an animal pressing for longest after the rewards stop?
- Food after every press.
- *Variable ratio, where rewards come after an unpredictable number of presses.
- Fixed ratio.
- No food ever.
>> Unpredictable rewards produce persistent behaviour that resists extinction.

## 4
**Under the hood (specialist).**

**Methods.** Behaviourists use controlled experiments with single subjects, measure response rates, vary schedules of reinforcement, and look for lawful relations between stimuli, responses and consequences. Pavlov's classical conditioning (1900s) and Thorndike's "law of effect" (1898, from cats escaping puzzle boxes) are foundations.

**Objections.**

- **Chomsky (1959)** reviewed Skinner's *Verbal Behavior* and argued that language use is too creative to be explained as a history of rewards. Most linguists accepted the point.
- **Tolman (1948)** showed that rats seemed to form "cognitive maps": rats that had explored a maze without reward quickly took the shortest route once a reward was added, which suggests they had learned more than responses.
- **Philosophical objections.** Putnam (1963) imagined "super-spartans" who feel pain but never show it, and argued that mental states cannot just be behaviour. Another objection is that behaviour depends on a combination of mental states: you take the umbrella only if you believe it will rain *and* want to stay dry, so no belief translates into behaviour alone (Chisholm, Geach). The "perfect actor" and "pretending" cases make the same point.
- **Searle (1980)** argued with the Chinese Room that behaving as though you understand does not show understanding.

**What survived.** The experimental study of learning, behaviour therapy and applied behaviour analysis remain in use, though the claim that mental words can be eliminated mostly did not. Functionalism took over in philosophy: mental states are defined by their causal role, which includes links to other mental states.

**Where AI meets it.** The Turing test (1950) is behaviourist in spirit: if you cannot tell the machine from a person by conversation, call it intelligent ([[turing-test]]). Reinforcement learning grew from Thorndike's and Skinner's work on reward, through Sutton and Barto, and trains models to choose actions that earn reward ([[reinforcement]], [[rlhf]]). The match is partial: in a machine the reward is a number used to change its parameters, and there is no claim that behaviour is all there is. In the other direction, interpretability research ([[interpretability]]) is an anti-behaviourist project, since it looks inside systems because behaviour alone can mislead.

?? Why did Tolman's maze experiments trouble behaviourism?
- Rats refused to run.
- *Rats that explored without reward quickly used the shortest route once rewarded, suggesting they had learned a map and not just responses.
- Rats could not learn.
- The mazes were too easy.
>> The result suggested internal representations that stimulus-response accounts did not predict.

## 5
**Open problems in the field.** Philosophy has moved on from strict behaviourism, but its question remains: how much can behaviour tell us about the mind? Dispositional accounts of belief still have defenders (Schwitzgebel, for example, argues that to believe something is to have a pattern of dispositions, including to act and feel in certain ways). In psychology, the focus on observable measures is an inheritance from behaviourism, and debates continue over whether subjective reports can be trusted as data and how to combine them with behavioural and brain measures.

**Replication and revival.** Some behaviourist ideas have returned in new forms. Reinforcement learning models of the brain's dopamine system (Schultz, Dayan and Montague, 1997) found that dopamine neurons respond to reward prediction errors, linking old learning theory to neuroscience. Other claims have fared worse: many social priming effects have failed to replicate.

**Meeting AI.** The central question is whether acting like a mind is enough to have one. Skeptics say that language models produce the talk of understanding by statistical patterns, and that behaviour in a test, however good, does not settle what is inside. Defenders of a behavioural standard note that we have no other direct access to anyone's mind. Birch (2024) calls the problem of systems that were trained on human descriptions of inner life "the gaming problem": behaviour is weak evidence when the system was trained to copy it. The tools that might help look inside, such as probing and interpretability, are early-stage and their reading is contested.

Open: whether any pattern of behaviour could settle the question of machine understanding, and what extra evidence would count.

?? What is Putnam's "super-spartan" thought experiment meant to show?
- That pain is always visible.
- *That one can imagine feeling pain with no behaviour, so mental states cannot be just behaviour.
- That behaviourism is true.
- That people cannot be trained.
>> If the case is possible, pain is not identical to a pattern of behaviour.

@@ bioethics
say: Bioethics covers consent, life and death, and fair care in medicine and research.
mixup: Bioethics is not just a list of medical rules, and it is not the same as the law. A treatment can be legal and still be ethically contested, and an ethics board does not simply say yes or no: it weighs benefits, risks, consent and fairness.
real: From 1932 to 1972 the United States Public Health Service ran a study at Tuskegee, Alabama, which followed about 600 Black men, around 400 of them with syphilis, and did not tell them their diagnosis or offer them the penicillin that became the standard cure in the 1940s. It ended after a whistleblower went to the press in 1972. The scandal led to the National Research Act of 1974 and to the Belmont Report (1979), which set out three principles for research on people: respect for persons, beneficence and justice.

## 1
Imagine a hospital with one bed in intensive care and two patients who need it. Who should get it? Who decides? What if one of them would prefer not to be treated at all?

These are not questions that medical training can settle, because they are about values. They are the questions of **bioethics**: when may a doctor treat someone, when may a patient refuse, how should scarce care be shared, and what may researchers do to people and animals in the name of finding a cure?

Everyday life is full of them. A consent form before an operation, a committee that has to approve a medical trial, and debates over editing genes and over care at the end of life all come from bioethics.

?? Which of these is a typical bioethics question?
- How to bake bread.
- *How should a scarce treatment be shared fairly between patients?
- How fast does light travel?
- Which team will win the league?
>> It is a question of fair shares in medicine, one of the main topics of the field.

## 2
**Bioethics** is the study of moral questions raised by medicine, biology and health care. Its topics include:

- **Consent and autonomy**: patients' right to decide ([[consent]], [[autonomy-persons]]).
- **Beginning and end of life**: abortion, embryo research, withdrawing treatment, assisted dying.
- **Research ethics**: how to protect people who take part in trials.
- **Justice**: who gets scarce care ([[distributive-justice]]).
- **New technology**: gene editing, organ transplants, reproductive technology, data and privacy in health.

**The four principles.** Beauchamp and Childress, in *Principles of Biomedical Ethics* (first published 1979), proposed four principles to guide decisions:

1. **Respect for autonomy**: honour informed choices.
2. **Non-maleficence**: do not cause harm.
3. **Beneficence**: do good.
4. **Justice**: be fair in who benefits and who bears risks.

They are not ranked: when they conflict, you weigh them in the case.

**How to think about it.** Bioethics is applied ethics: it borrows from [[utilitarianism]], [[deontology]], [[virtue-ethics]] and [[care-ethics]], and tests them on real cases. It is not the same as medical etiquette, and it is not a single set of answers: reasonable people weigh the principles differently.

?? What do the four principles of Beauchamp and Childress include?
- Profit, speed, safety, fame.
- *Respect for autonomy, non-maleficence, beneficence, justice.
- Truth, beauty, goodness, unity.
- Law, order, duty, honour.
>> These are the four principles of the widely taught framework known as principlism.

## 3
**A tiny allocation problem, worked by hand.**

One kidney has become available and two patients are suitable. Suppose, for illustration:

| Patient | Expected extra years with the kidney | Quality of those years (0 to 1) | Quality-adjusted years |
|---|---|---|---|
| A | 20 | 0.8 | 16 |
| B | 10 | 0.9 | 9 |

A quality-adjusted life year (QALY) is the number of years times the quality weight. A pure benefit-maximising rule gives the kidney to A, who gains 16 against 9.

Now see how other views change the answer.

- **Waiting time.** If B has waited five years and A only one, fairness to those who queued might favour B.
- **Urgency.** If B will die within weeks, and A can survive on dialysis for years, many would give priority to B.
- **Equal chance.** A lottery treats each as an equal claimant.
- **Worry about the measure.** Using quality weights can mean that a person with a disability is valued less, which disability groups have objected to as unjust.

**What it shows.** The numbers can inform the choice, but which principle gets priority is a moral choice, not a calculation. Real transplant systems use scoring that combines waiting time, medical match and urgency, and the weights themselves are debated openly.

?? In the table, which patient does a pure QALY-maximising rule favour?
- B, since B has the higher quality weight.
- *A, since 20 × 0.8 = 16 exceeds 10 × 0.9 = 9.
- Neither.
- Both equally.
>> The rule picks the larger number of quality-adjusted years.

## 4
**Under the hood (specialist).**

**Institutions and instruments.**

- **Nuremberg Code (1947)**, after the trial of Nazi doctors: voluntary consent of the research subject is required.
- **Declaration of Helsinki (1964)**, by the World Medical Association, updated several times.
- **Belmont Report (1979)**: respect for persons, beneficence, justice.
- **Research ethics committees** (institutional review boards in the United States) review trials in advance.
- **Clinical equipoise** (Freedman, 1987): a trial is acceptable when there is real uncertainty among experts about which treatment is better.

**Concepts and tools.**

- **Capacity**: the ability to understand, appreciate, reason and express a choice. It is judged for a particular decision, and a person may have capacity for one and not another.
- **Doctrine of double effect**: an act with a good aim and a foreseen bad side effect can be allowed in some circumstances, a principle used in palliative care debates.
- **Best interests and advance directives** for people who cannot decide.
- **Triage and allocation**: scoring systems, lotteries, and the duty to avoid discrimination.

**Critiques.** Principlism has been accused of being a list of reminders without a method for settling conflicts (Clouser and Gert, 1990). Feminist, care-based and narrative approaches ask for attention to relationships and context. Global bioethics asks how research ethics should apply to trials in poorer countries.

**Where AI meets it.** Machine learning in health care raises bioethics questions in familiar forms. Consent: should patients be told when an AI system helps decide their care, or when their data trains a model ([[consent]])? Justice: in 2019 Obermeyer and colleagues showed that a widely used algorithm, which used past health spending as a stand-in for health need, gave lower risk scores to Black patients who were as sick as white patients, so fewer of them were flagged for extra help ([[fairness]]). Autonomy and trust: how to keep a clinician's judgement real when a system gives advice. The old frameworks apply, though some problems are new, such as who is accountable when a model errs.

?? What did the Obermeyer study (2019) find about a widely used health algorithm?
- It had no errors.
- *Using past spending as a proxy for need led it to under-identify Black patients who were as sick as others.
- It could only treat children.
- It refused to run on hospital data.
>> The choice of proxy built an unfair bias into the risk scores.

## 5
**Open problems in the field.** Gene editing is the sharpest case. In 2018 the Chinese scientist He Jiankui announced that he had produced twin girls whose embryos had been edited with CRISPR; he was widely condemned and later imprisoned in China. Debate continues over whether heritable editing could ever be acceptable, and how to govern it internationally. Other open questions: what is owed to people at the end of life (assisted dying laws differ widely), how to treat embryos and new "embryo models" made from stem cells, how to share scarce organs, vaccines and drugs fairly between countries, and how to protect patients' data.

**Methods and evidence.** Empirical bioethics combines surveys and interviews with philosophical argument. Critics ask how facts about what people think can bear on what is right.

**Meeting AI.** The field is turning to health AI: consent to AI-based care, accountability when a system makes a mistake, the effect of automation on the patient-doctor relationship, and fair performance across groups. Studies have found that models can match or outperform doctors on some tasks, while the evidence on real-world outcomes is thin. Another question is the use of chatbots for emotional support and advice: they can widen access, but raise questions about safety, honesty and dependence.

Open: how far principles can be applied the same way across cultures, who should set rules for fast-moving technology, and how to give weight to people not yet born.

?? What is clinical equipoise?
- Doctors being perfectly balanced.
- *Genuine uncertainty among experts about which treatment is better, which is what makes a trial acceptable.
- Equal pay for doctors.
- A rule that placebos are banned.
>> If one arm of a trial were known to be better, assigning patients to the other would be hard to justify.

@@ care-ethics
say: Care ethics holds that morality begins in relationships and in responsibility for those who depend on us, not only in neutral rules.
mixup: Care ethics is not just "being nice", and it is not a view only for women. It is a serious theory that says that attention to particular people and their needs is a central part of moral thinking, and it has been argued by thinkers of all genders. It also does not say that justice and rights do not matter.
real: In 1982 the psychologist Carol Gilligan published In a Different Voice, a response to the work of her colleague Lawrence Kohlberg, who ranked children's moral reasoning by how well they applied abstract principles. In his well-known story, a man called Heinz must decide whether to steal a drug he cannot afford to save his dying wife. Gilligan noticed that some of the children she interviewed answered by talking about the relationships involved and how to keep them from breaking, and argued that this kind of reasoning had been marked down as less developed when it was just different.

## 1
A mother gets a call: her child has a fever at school. She does not stop to work out what rule applies. She goes. Her sense of what to do comes from who is involved and what they need.

Now picture a judge who must be fair to a stranger. She sets aside what she feels about the people in front of her and applies the same rule to everyone.

Both are moral thinking. **Care ethics** argues that the first kind has been overlooked. Much of life is spent in relationships where someone depends on us: children, parents, patients, pupils. Care ethics says that this is where morality begins, and asks whether it is about neutral rules or about the people who depend on us.

?? What does care ethics say is a central place for moral life?
- Rules applied equally to strangers.
- *Relationships in which some people depend on others.
- Private feelings that nobody else can judge.
- Contracts between equals.
>> It puts dependence and responsibility, not just rules, at the centre of morality.

## 2
**Care ethics** is a family of views, developed from the 1980s, that treat caring relationships, attention to need and responsibility for dependants as central to morality.

Key figures and ideas:

- **Carol Gilligan** (1982) questioned a model of moral development that ranked reasoning from abstract principles above reasoning from relationships.
- **Nel Noddings** (*Caring*, 1984) built an ethics on the one-caring and the cared-for, where moral response starts from receiving the other person's need.
- **Virginia Held** and **Joan Tronto** widened care to a political idea. Tronto (1993) described four phases of care: attentiveness (noticing the need), responsibility (taking it on), competence (doing it well) and responsiveness (seeing how the other receives it).
- **Eva Kittay** (1999) argued that human dependency is a normal fact of life, and that theories which picture society as made of independent equals leave out those who care for children, the sick and the old.

**How to think about it.** It shares with [[virtue-ethics]] an interest in character and relationships over fixed rules, and it asks who is dependent and vulnerable, which ties to [[moral-status]]. In contrast with the rule-based [[kantian-ethics]] and with [[utilitarianism]], it starts from particular relationships, not from impartial reasoning.

**Where you meet it.** In nursing, teaching, social work and the design of care services, and in the argument that unpaid caring work should count in economics and law.

It is not the claim that rules are worthless, and it is not a claim that we should care only for those close to us. Most care ethicists say that care must be joined to justice.

?? What did Tronto add to care ethics?
- A ban on rules.
- *A set of phases of care and the claim that care is a political matter, not only a private one.
- A theory of money.
- A proof that people are selfish.
>> She listed attentiveness, responsibility, competence and responsiveness, and argued for caring as a public concern.

## 3
**The Heinz dilemma, worked two ways.**

Kohlberg's story: Heinz's wife is dying. A druggist has a drug that could save her but charges ten times what it cost to make, and Heinz cannot afford it. Should Heinz steal it?

Gilligan interviewed two eleven-year-olds, Jake and Amy, and compared their answers (as she reports them).

| | Jake | Amy |
|---|---|---|
| Framing | A conflict between the value of property and the value of life | A problem in a web of relationships |
| Reasoning | Life is worth more than money, so Heinz should steal; a judge would understand | Stealing may land Heinz in jail, and then his wife will be left without him; they should talk to the druggist or find another way |
| Moves towards | A rule to settle the clash | Keeping the relationships and finding a way for everyone's needs to be met |

**How Kohlberg's scale scored them.** On the standard scoring, Jake's reasoning sounded more developed because it used a general principle. Gilligan argued that Amy was not confused: she was seeing something Jake's frame left out, that the dilemma might be solved by keeping relationships going, and that the druggist was a person who could be spoken to.

**Testing it.** Later studies of Kohlberg's scoring (for example by Walker, 1984) found few differences between boys and girls, so the claim that care and justice reasoning divide by gender has not held up well. The ethical point stands apart from the claim about psychology: that care and attention to context are part of good moral thinking, whoever practices them.

?? What did Gilligan argue about Amy's answer?
- It showed she was confused.
- *It showed a different but legitimate way of reasoning that the standard scale had marked down.
- It proved girls are more moral.
- It proved Heinz should steal.
>> She argued that reasoning from relationships is a form of moral thinking, not a lower stage.

## 4
**Under the hood (specialist).**

**Main claims.**

- **Relational self.** People are formed in relationships and are not first of all isolated choosers.
- **Particularity.** Moral attention is directed at this person, with this history, rather than at anyone in general.
- **Responsiveness.** Moral action begins with perceiving need accurately, and care is judged partly by whether the cared-for is actually helped (Noddings said care is completed when the other receives it).
- **Practice and disposition.** Care is a practice with its own standards, as well as a feeling.

**Objections and replies.**

- **Parochialism.** If care focuses on those near us, does it neglect distant strangers? Replies: Held and Tronto extend care to institutions and global justice; Slote (2007) builds a theory on empathy that he applies widely.
- **Exploitation.** An ethic of care has historically been asked of women, and may reinforce unfair burdens. Many care ethicists therefore say that care must be joined to justice and that carers need support.
- **Paternalism.** Care can slide into controlling people for their own good. Defenders say that responsive care listens to the cared-for.
- **Lack of guidance.** Critics ask what care tells us to do when two people need us. Defenders reply that rule-based theories also underdetermine hard cases.
- **Relationship to justice.** Held (2006) argues that care is the wider value, with justice as a part. Others see two complementary perspectives (Gilligan's later work).

**Method.** Care ethics uses case studies, narrative, interviews and attention to lived experience, not mainly thought experiments about strangers.

**Where AI meets it.** The ethics of care is now applied to machines that give care. Care robots, such as the seal-shaped Paro used with people who have dementia, may comfort users, and Sharkey and Sharkey (2012) asked whether replacing human contact with machines risks deceiving or neglecting vulnerable people. Chatbot companions and AI tutors raise the same question: can a system that simulates attention provide care, given that it feels nothing for the person (a question that depends on [[sentience]] and [[consciousness]])? On the other side, a good assistant has to notice need and respond, which resembles Tronto's phases. A model that flatters users to keep them engaged ([[sycophancy]]) can feel caring but may fail the test that care helps the cared-for. The comparison is loose, since care ethics grew from relationships between beings who can be hurt.

?? Why do some care ethicists insist that care must be joined with justice?
- Because care is unimportant.
- *Because care alone can lead to unfair burdens on carers and to neglect of strangers.
- Because laws forbid care.
- Because justice is always kind.
>> Care without fair structures can be exploited and can leave out people we do not know.

## 5
**Open problems in the field.** Can care ethics give guidance for large-scale questions such as health systems, climate and global poverty, or is it best for close relationships? Tronto (2013) argued for a "caring democracy", in which care is shared as a public responsibility. Another question is how to judge care: by the carer's attitude, by outcomes, or by how the cared-for receives it. Psychological claims in the field are contested: the idea that women reason more in terms of care than men did not hold up well in later studies, and Gilligan's own interview samples were small, so the philosophical case has often been separated from the empirical one.

**Related evidence.** Studies of empathy have found that people feel more for identifiable individuals than for statistics, which care ethicists see as a feature of moral attention and critics see as a bias (Bloom, 2016, argued against relying on empathy for moral decisions).

**Meeting AI.** The shortage of carers in ageing societies has led to proposals for robots and chatbots as helpers, and with them a question: what is lost if care is automated, even if it works? Studies suggest that people can form attachments to chatbots, and some report feeling less lonely, while other work raises concerns about dependence. Whether the idea of care applies to a system without needs or feelings of its own is disputed. Another question is who is responsible for care that is delegated to a machine.

Open: how to join care and justice in one theory, how to judge care by those who receive it, and what care by or from AI would involve.

?? Why has the empirical side of Gilligan's work been separated from her philosophical argument?
- Because the philosophy was proven wrong.
- *Because later studies did not find clear gender differences in moral reasoning, while the ethical point about care can stand without them.
- Because she retracted it.
- Because no one read it.
>> The view that care is a central part of morality does not depend on a claim about differences between men and women.

@@ causal-graphs
say: Arrows between variables can show which things cause which, and so which ones to adjust for when estimating the effect of one thing on another.
mixup: Adjusting for more variables is not always better. Controlling for a variable that sits between cause and effect, or one that is caused by both of them, can hide a true effect or create a false one. The diagram tells you which variables to include and which to leave alone.
real: In 1986 Charig and colleagues published a comparison of two treatments for kidney stones in the British Medical Journal. Overall, the newer keyhole method looked better, with a success rate of 83 per cent against 78 per cent for open surgery. But when they split patients by stone size, open surgery did better for small stones and also for large ones. The reason was that doctors gave the harder cases, with large stones, to surgery. The data became a standard teaching example of Simpson's paradox.

## 1
A town finds that people who carry lighters get lung disease more often. Should we ban lighters?

Of course not. The lighter is not the cause. Both the lighter and the lung disease come from a third thing: smoking. Draw it as a picture: Smoking points an arrow to Lighter, and Smoking points an arrow to Lung disease. There is no arrow from Lighter to Lung disease.

A **causal diagram** is just such a drawing: things as dots and causes as arrows. It lets you see, before you touch the data, which comparisons are fair and which are misleading. It helps you answer a practical question: can a drawing of arrows help you decide what to control for? Yes, because the pattern of arrows says which variables you need to account for to see the true effect.

?? In the lighter example, why is banning lighters pointless?
- Lighters are cheap.
- *Smoking causes both carrying a lighter and the disease, so the link is not causal.
- Disease causes lighters.
- Lighters cure disease.
>> A common cause makes two things move together without either causing the other.

## 2
A **causal diagram** (a causal graph, or directed acyclic graph, DAG) has:

- **Nodes** for variables, such as Age, Treatment, Recovery.
- **Arrows** for direct causal influence: an arrow from X to Y means that changing X would change Y, if we set it by intervention ([[interventions]]).
- **No loops**: you cannot follow arrows round and come back to where you started.

The graph is a directed [[graphs|graph]], and the arrows mean more than correlation: they claim something about what would happen if we intervened. The most important patterns:

- **Chain**: X → M → Y. M carries the effect; adjusting for M blocks it.
- **Fork**: X ← Z → Y. Z is a common cause, a [[confounders|confounder]]. It makes X and Y move together; adjust for it.
- **Collider**: X → C ← Y. C is a common effect. X and Y are unrelated until you adjust for C, which can create a false link.

This was developed by Judea Pearl and others from the 1980s, and is part of the toolkit of epidemiologists, economists and social scientists.

**How to think about it.** Data alone cannot tell you the causal story: the same numbers fit different diagrams. The diagram brings in your knowledge of how the world works. Then rules of the graph say which variables to adjust for. It is not a statistical test, and it does not discover causes by itself.

?? Which of these should you usually adjust for when estimating the effect of X on Y?
- A common effect (collider) of X and Y.
- *A common cause of X and Y.
- A variable caused only by Y.
- Any variable at all.
>> Adjusting for a common cause removes the false link; adjusting for a collider creates one.

## 3
**Worked example: the kidney stone data (Charig and colleagues, 1986).**

| Stone size | Treatment A (open surgery) | Treatment B (keyhole) |
|---|---|---|
| Small | 81 out of 87 succeed (93%) | 234 out of 270 succeed (87%) |
| Large | 192 out of 263 succeed (73%) | 55 out of 80 succeed (69%) |
| All patients | 273 out of 350 (78%) | 289 out of 350 (83%) |

Looking only at the last row, B looks better. Looking at each size, A is better in both.

**Draw the diagram.** Size has an arrow to Treatment (doctors choose surgery for big stones), and an arrow to Success (big stones are harder). Treatment has an arrow to Success.

**Read it.** Size is a common cause of treatment and success: a confounder. To estimate the effect of treatment, we adjust for it, by comparing within each size and then averaging with the same weights for both treatments. Use all 700 patients' size mix: 357 small and 343 large.

- A: $0.931 \times 357 + 0.730 \times 343 \approx 332.4 + 250.4 = 582.8$, so about 83.3%.
- B: $0.867 \times 357 + 0.688 \times 343 \approx 309.4 + 235.8 = 545.2$, so about 77.9%.

**Conclusion.** After adjusting, A does better than B, the reverse of the crude comparison. The arrow from Size to Treatment explains why. Note the limit: this assumes that stone size is the only confounder, which the diagram states and the data cannot prove.

?? Why did the crude comparison favour treatment B?
- B is truly better.
- *Surgery was given more often to the harder cases with large stones, which lowered its overall rate.
- The data were invented.
- The sample was too small.
>> Stone size affected both which treatment was chosen and how likely success was.

## 4
**Under the hood (specialist).**

**Rules of the graph.**

- **d-separation**: two variables are independent given a set Z if every path between them is blocked by Z. A path is blocked by a chain or fork whose middle node is in Z, or by a collider that is not in Z (and has no descendant in Z).
- **Backdoor criterion**: to estimate the effect of X on Y, find a set Z that blocks every path from X to Y that starts with an arrow into X, and contains no descendant of X. Then
$$P(y \mid do(x)) = \sum_z P(y \mid x, z)\,P(z).$$
- **Front-door criterion**: when the confounder is not measured, a mediator that is shielded from it can still identify the effect.
- **Do-calculus** (Pearl, 1995): three rules that turn expressions with $do(\cdot)$ into ordinary probabilities when it is possible, and show when it is not.

**Structural causal models.** Each variable is a function of its parents and noise: $Y = f(X, Z, U)$. They also support counterfactuals ("what would have happened to this patient?").

```python
# Standardisation for the kidney stone data (backdoor adjustment over stone size)
rate = {"A": {"small": 81/87, "large": 192/263}, "B": {"small": 234/270, "large": 55/80}}
n = {"small": 357, "large": 343}
for t in rate:
    print(t, sum(rate[t][s] * n[s] for s in n) / sum(n.values()))   # A about 0.833, B about 0.779
```

**Practical points.** Tools: `dagitty` (R and web) for finding adjustment sets, `DoWhy` and `CausalML` in Python. Common mistakes: adjusting for a mediator (blocking the effect you want), adjusting for a collider ("M-bias", Berkson's bias), and leaving out an unmeasured confounder. Sensitivity analyses ask how strong a hidden confounder would need to be to change the result.

**Where AI meets it.** In fairness work, Kusner and colleagues (2017) defined "counterfactual fairness": a decision is fair if it would be the same had the person's protected attribute been different, with a causal model deciding what else would change ([[fairness]]). Machine learning that predicts well from correlations can fail when conditions change, and causal structure is one proposed remedy (Schölkopf and colleagues, 2021, on causal representation learning). Kıcıman and colleagues (2023) tested language models on causal tasks and found they did well on some benchmarks, which does not show they reason causally, since they may recall text. Graphs are also used for explaining a model's decisions and for decisions under intervention, as in [[reinforcement]]. The link is loose: a neural network's internal "causes" are not the arrows of a diagram unless we study them by intervention ([[interpretability]]).

?? In the backdoor criterion, what must the adjustment set avoid?
- Common causes of X and Y.
- *Descendants of X, such as mediators on the path from X to Y.
- Variables measured before X.
- Binary variables.
>> Adjusting for effects of X can block part of the very effect you are trying to estimate.

## 5
**Open problems in the field.** The diagram has to come from outside knowledge, and wrong diagrams give wrong answers. Can graphs be learned from data? Causal discovery methods (Spirtes, Glymour and Scheines; Shimizu and colleagues) find parts of a structure under strong assumptions, and often return a family of graphs, not one. Critics of the approach, including some economists, prefer designed experiments and "natural experiments" to graphs; Pearl's school replies that graphs and the potential-outcomes approach (Rubin) are equivalent in what they can express, and graphs make assumptions easier to see. Hernán and Robins's *Causal Inference: What If* (2020) is an open textbook that combines both.

**Controversies.** Some say the success of graphs rests on assumptions, such as no hidden confounders and the right arrow directions, that are rarely testable. Cases with feedback loops, such as the economy, do not fit acyclic graphs.

**Meeting AI.** Open questions include whether language models hold causal knowledge or only report correlations in text, how to train models to learn causal structure from mixed data and interventions, and whether causal methods make predictions more dependable under change, as hoped. Schölkopf and colleagues (2021) argue that machine learning needs to find high-level causal variables from raw data, and that this remains an open research programme. In practice, graphs are used to audit models and datasets for bias, and to plan experiments and policies.

Open: how to get reliable causal structure from observational data, how to represent systems with feedback and many scales, and what it would take for a model to reason causally.

?? Why are graphs not learned reliably from data alone?
- Computers cannot draw.
- *Many different graphs can fit the same data, so extra assumptions or interventions are needed.
- Data never contains numbers.
- Graphs have too few arrows.
>> Observational data can leave the direction and presence of arrows undetermined without further assumptions.

@@ causes-and-blame
say: Saying something caused a harm is different from saying someone is to blame for it, since blame also depends on what the person knew, could do and should have done.
mixup: Being a cause of a harm does not make you to blame, and not being the nearest cause does not clear you. A person who sold a faulty brake part may be blameworthy for a crash that the driver caused in a storm. Cause is a matter of how events connect; blame is a matter of fault.
real: In 1928 in Palsgraf v. Long Island Railroad Co., the New York Court of Appeals, in an opinion by Judge Cardozo, considered a case in which a railroad guard helped a passenger who was running to catch a train, and the man dropped a package that held fireworks. The explosion shook the platform and scales fell on Helen Palsgraf, who was standing far away. The court ruled for the railroad: harm to her was not a foreseeable result of the guard's act, so the railroad did not owe a duty to her. Law students still read it as the standard case on how far responsibility for a chain of causes should reach.

## 1
Two cars meet at a corner in heavy rain. One driver was looking at his phone. The road was slippery. The traffic light had been out for a day. Everyone agrees that all these things played a part in the crash. But who is responsible?

We use two different questions. The first is about **cause**: which events led to the crash? The rain did, the dead light did, the phone did. The second is about **blame**: who did something wrong that they could have avoided? The rain cannot be blamed. The council that left the light broken, and the driver on his phone, can.

Keeping these questions apart protects us from two mistakes: blaming a person for everything that they touched, and excusing a person because other causes were also at work.

?? In the crash, which can be a cause but cannot be blamed?
- The driver.
- *The rain.
- The council.
- Nobody.
>> Weather can cause a crash, but blame needs an agent who could have acted differently.

## 2
**Cause** is about how events or conditions bring about a result. **Blame** (moral or legal responsibility) is about whether someone is at fault for it. The first is needed for the second in most cases, but is not enough.

Blame usually asks about:

- **Causal contribution**: did the person's act make a difference? ([[causation-meaning]])
- **Knowledge and foresight**: did they know, or should they have known, that harm might follow?
- **Control**: could they have acted otherwise?
- **Fault**: did they act carelessly, recklessly or on purpose, or break a duty?
- **Excuses and justifications**: duress, accident, necessity.

This is the ground of [[moral-responsibility]]. It also links to [[responsibility-causes]], which asks how responsibility attaches to causes.

**Law's version.** Courts ask two questions separately: *causation* (would the harm have happened but for the act, and was it close enough to count as the "proximate cause"?), and *fault* (was the person negligent, reckless or intending harm?). Where several parties share responsibility, many systems split it into shares, called comparative fault.

**How to think about it.** Think of cause as the map of what happened and blame as a judgement laid over it. It is not the same as asking who is nearest to the harm, and it is not the same as punishment, which is a further decision about what to do about fault.

?? Which of these is needed for blame but is not part of cause?
- That the person's act made a difference.
- *That the person was at fault, such as careless or acting on purpose.
- That the harm happened.
- That someone saw it.
>> Causing harm is one condition; fault is a further, separate condition.

## 3
**A worked case: the but-for test and shares of fault.**

A driver, D, goes through a red light while texting. At the same moment, a storm has covered the road with water, and the car skids into a wall and injures a passenger.

**Step 1: the but-for test.** Would the injury have occurred but for D's act?

| Condition | Would injury still occur? | Cause under but-for? |
|---|---|---|
| D not texting, runs red anyway | Likely yes (skid) | No |
| D stops at red | No | Yes (running the red is a cause) |
| No storm | Probably no | Yes (storm is a cause) |

**Step 2: fault.** The storm is not an agent, so no blame attaches to it. D's running the red was careless, and D could have stopped. D is at fault.

**Step 3: shares.** A court might judge that wet roads made the crash worse, but that a careful driver would have slowed down. It might assign D most of the blame, perhaps with a share to a local authority that did not fix a known drain problem, if it had a duty to. The shares are a judgement, not a calculation.

**A hard case: overdetermination.** Two hunters fire negligently and a single pellet hits a man, and no one can tell whose. The but-for test says neither caused the harm, since the other's shot would have hit anyway. This is plainly unjust, so courts, as in *Summers v. Tice* (California, 1948), have held both liable. The simple test fails and has to be mended.

?? Why does the but-for test fail in the two-hunters case?
- Because hunters are never responsible.
- *Each hunter can say the harm would have happened anyway without their shot, so neither passes the test.
- Because there was no harm.
- Because it was dark.
>> When two sufficient causes act together, removing either one leaves the harm in place.

## 4
**Under the hood (specialist).**

**Accounts of causation.**

- **Counterfactual** (Lewis, 1973): A caused B if B would not have occurred had A not occurred, with refinements for cases of backup causes.
- **NESS test** (Wright, 1985): a condition is a cause if it was a necessary element of a set of conditions that together were sufficient for the result. It deals with overdetermination.
- **Structural models** (Halpern and Pearl, 2005): actual causation defined using a causal model and allowing changes to other variables. Chockler and Halpern (2004) added a measure of the *degree of responsibility*, such as 1 divided by one more than the number of changes needed to make a person's act decisive, and *blame*, which adds what the agent knew.
- **Hart and Honoré** (*Causation in the Law*, 1959): ordinary ideas of cause already include normative judgements, such as treating a free, deliberate act of another person as breaking the chain.

**Doctrines.**

- **Proximate cause** and foreseeability (Palsgraf).
- **Intervening acts**: a later free choice often cuts the chain of responsibility.
- **Omissions**: failure to act can be a cause where there was a duty to act.
- **Moral luck** (Williams, 1976; Nagel, 1979): two equally careless drivers, one of whom hits a child, are blamed very differently, though they differ only by luck. Is this fair? Many feel the pull both ways.

**Limits.** No theory of cause fits every case; judgements about "the" cause often reflect what we find abnormal or what we can control, which is why different observers pick different causes.

**Where AI meets it.** When a harm involves a person and an automated system, the two questions arise at once. The *responsibility gap* (Matthias, 2004): if a learning system acts in ways its makers could not predict, nobody may have both the control and the knowledge that blame normally requires. The "problem of many hands" (Thompson, 1980; later applied to computing by Nissenbaum, 1996) adds that harms come from many people's small contributions. Courts have started on cases. In *Moffatt v. Air Canada* (2024), a British Columbia tribunal held the airline responsible for wrong information its website chatbot gave about a refund, and rejected the argument that the chatbot was a separate entity. The structural-model definitions above are used in work on explaining which input or part of a system caused an output ([[interpretability]]), though the fit with legal blame is loose.

?? What does Chockler and Halpern's "degree of responsibility" measure?
- How angry people are.
- *How many changes to other factors are needed before a person's act becomes decisive for the outcome.
- How much the person was paid.
- The cost of the harm.
>> The fewer changes needed to make the act decisive, the higher the degree of responsibility.

## 5
**Open problems in the field.** Is blame always tied to what a person could control? The moral luck debate says that in practice it is not. Is responsibility shared among groups, such as companies, in a way that cannot be reduced to individuals' shares? Courts and philosophers disagree about how to treat omissions, remote causes and failure to prevent harm by others. Psychology adds that blame judgements are influenced by outcome: people blame more when the result is worse, even if the act was the same (outcome bias), and by whether the person's act was abnormal (Knobe's experiments, 2003, on the "side-effect effect", which have been much discussed, though their interpretation is contested).

**Meeting AI.** Policy is moving: the EU's revised Product Liability Directive (2024) extends strict liability for defective products to software, including AI, which means a claimant need not prove fault, only defect and harm. This puts weight on cause and sets blame aside, which is one answer to the difficulty of showing fault in a complex system. Others argue for human "responsible persons" for each system, or for insurance. Questions remain about shared responsibility between the developer, the deployer and the user, about harms from an AI agent that acts on its own, and about whether a system can ever be blamed or only the people behind it. Most writers say the latter.

Open: how to assign responsibility when many people and a system each contribute, and whether new rules should rely on cause, fault or both.

?? What is the effect of strict liability for defective products?
- It requires proof that the maker was careless.
- *A claimant needs to show a defect and harm, not the maker's fault.
- It abolishes courts.
- It applies only to people.
>> Strict liability shifts the focus from fault to defect and cause.

@@ circular-reasoning
say: An argument is circular when its conclusion is already assumed in its premises, so it gives no new reason to believe it.
mixup: A circular argument is not invalid. It is, in fact, valid: if the premise is true, the conclusion must be. Its fault is that no one who doubts the conclusion has a reason to accept the premise, so it cannot move anyone. Not every loop is a vice, either: some mutual support is how we check one thing against another.
real: In the second or third century CE the sceptic Sextus Empiricus described a set of five argument patterns, which Diogenes Laertius credits to Agrippa, that were meant to show that no claim can be firmly proved. One pattern says that if you try to justify a claim by giving reasons, and those reasons by further reasons, you must either go on for ever, stop at an unsupported assumption, or come round in a circle. The pattern has been discussed ever since as the Agrippan or Munchausen trilemma, and it is why philosophers take circularity seriously.

## 1
A boy says, "You can trust me." You ask, "Why?" He says, "Because I never lie." You ask, "How do I know you never lie?" He says, "Because you can trust me."

He has gone round in a circle. His last answer assumed the very thing you asked him to show. Nothing he said gave you a reason that you could check from outside.

That is **circular reasoning**: using the claim you want to prove as part of the proof. A proof of a claim by the claim itself proves nothing, because anyone who doubted it at the start doubts it at the end. The circle can be big enough to be hard to see, such as two friends who each vouch for the other.

?? Why does proving a claim with itself prove nothing?
- Because the claim is false.
- *Because anyone who doubted the claim would also doubt the premise that already contained it.
- Because the proof is too short.
- Because it is not in English.
>> A good argument gives a reason that does not already assume the conclusion.

## 2
An argument is **circular**, or **begs the question** (from the Latin *petitio principii*, found in Aristotle's *Prior Analytics*), when the conclusion is assumed in the premises, directly or through a chain of steps.

- **Direct**: "Paracetamol relieves pain because it is an analgesic." (An analgesic is just a pain reliever.)
- **Loop**: A is true because of B, B because of C, and C because of A.
- **Hidden**: a premise says the same thing in different words, or only a person who already accepts the conclusion would accept the premise.

**The odd feature.** A circular argument is *valid*, since if the premise is true the conclusion must be, and it may even be *sound* ([[validity-soundness]]). Yet it fails as a way of persuading or discovering: it gives no one a reason to believe the conclusion who did not already believe it. So it is a fault of argument, and one of the named [[informal-fallacies]].

**How to think about it.** Ask, "If I doubted the conclusion, would I still accept this premise?" If not, the premise is borrowing from the conclusion. This is a test of structure in [[argument-structure]] terms.

**Do not mix it up with.** Repeating a point for emphasis, or an explanation that uses a definition ("a triangle has three sides, since that is what a triangle is"), which is fine because no one is being persuaded. And the common media use of "begs the question" to mean "raises the question" is a different meaning.

**Where you meet it.** When a source is vouched for only by itself, or when an answer is justified by repeating the question in other words.

?? Which is circular?
- "It will rain, since the forecast says rain and the forecast is usually right."
- *"This newspaper is reliable because it says so on its own front page."
- "Water boils at a lower temperature on a mountain because the air pressure is lower."
- "Ice floats because it is less dense than water."
>> The newspaper's reliability is supported only by the newspaper's own claim.

## 3
**Spotting a loop by drawing it.** Take two claims:

"The manual is accurate, because Dr Lee says so. Dr Lee is trustworthy, because she wrote the manual, and the manual is accurate."

Step 1: list the claims and what each rests on.

| Claim | Supported by |
|---|---|
| The manual is accurate | Dr Lee says so |
| Dr Lee is trustworthy | She wrote the manual; the manual is accurate |

Step 2: draw arrows from supporters to what they support.

- Dr Lee's trustworthiness supports the manual's accuracy.
- The manual's accuracy supports Dr Lee's trustworthiness.

Step 3: you can follow the arrows round to where you began: a loop. Nothing outside the loop has been used.

Step 4: *break the circle* by adding independent support: an outside check of the manual's results, or of Dr Lee's record. Then the argument has something to stand on.

**A test for your own thinking.** Write down the reason you give for a belief, then ask what your reason relies on. If you end up at the belief itself, you have a loop.

**Not every circle is a flaw.** If the manual's accuracy is checked against measurements, and the measurements are checked against the manual, two independent checks that agree give more confidence than either alone. The difference is that each has some grounds of its own.

?? What breaks the loop in the manual example?
- Repeating the claim louder.
- *Adding independent evidence, such as outside tests of the manual's results.
- Asking Dr Lee again.
- Removing the title.
>> Independent support gives the argument a base that does not depend on its own conclusion.

## 4
**Under the hood (specialist).**

**Formal view.** In classical logic, any argument of the form "P, therefore P" is valid, and the conclusion follows trivially. So circularity is not a failure of validity but of what the argument can do: its probative or dialectical force. Proposed explanations:

- **Epistemic**: to be persuaded by an argument you need to be justified in believing the premises independently of the conclusion.
- **Dialectical**: in a debate, a premise that the other side has no reason to grant, because it already presupposes the disputed claim, cannot move the exchange forward (Walton on "begging the question").
- **Probabilistic**: if $P(\text{premise}) = P(\text{conclusion})$ because the premise includes the conclusion, then learning the premise adds nothing to your confidence.

**Respectable circles.**

- **Justifying deduction.** Any attempt to justify a rule such as *modus ponens* seems to use it. Haack (1976) discussed whether such a justification is viciously circular; Dummett (1973) distinguished a circle that is a problem from one that merely explains. 
- **Epistemic circularity** (Alston, 1986): arguing that sense perception is reliable using premises that come from sense perception. Is this a damning flaw or just inevitable?
- **Bootstrapping** (Vogel, 2000; Cohen, 2002, on the problem of "easy knowledge"): if a gauge could be checked by reading the gauge, it would vouch for itself, which seems absurd.
- **Coherence** and **reflective equilibrium** (Rawls, 1971): adjusting principles and judgements against each other until they fit, a circle that is defended as a method.
- **The hermeneutic circle**: to understand a whole text, you need its parts; to understand the parts, the whole.

**Debugging habit.** Draw the dependency graph of reasons. Cycles show up as loops. Then ask whether any link brings in independent evidence.

**Where AI meets it.** Loops appear in AI practice. A model used to judge its own answers ([[evals]]) can favour its own style, a self-grading circle. Training on text that earlier models wrote lets errors reinforce one another ([[hallucination]]); a benchmark whose answers leaked into the training data measures memory, not skill ([[benchmarks]]). Written reasoning from a model ([[chain-of-thought]]) may be a justification built to reach an answer already chosen: Turpin and colleagues (2023) found that models' written explanations often failed to mention the biasing hint that had actually shifted their answers. The parallel with the logician's circle is loose, since these are failures of independence of evidence more than errors in a stated argument.

?? Why is "P, therefore P" valid but useless as a persuader?
- Because P is false.
- *Valid means the conclusion follows if the premise is true, but it gives no independent reason to accept P.
- Because logic forbids it.
- Because it is too short.
>> Validity concerns the link between premises and conclusion; persuasion needs a premise you accept independently.

## 5
**Open problems in the field.** What separates vicious circles from harmless or even useful ones? Epistemologists disagree. Foundationalists say reasoning must rest on beliefs justified without argument; coherentists accept mutual support as the source of justification; infinitists (Klein) accept an endless chain of reasons. Each answers the Agrippan trilemma, and each has critics. For epistemic circularity, Alston held that we cannot avoid it for our basic sources and that it need not be fatal; others argue that it makes any claim to reliability empty, so we must find independent checks. The paradox of easy knowledge (Cohen, 2002) is still unresolved, with several proposed fixes.

**Evidence.** Psychologists have found that people often fail to see circularity in their own reasoning, and that explanations that merely restate the claim in different words can feel convincing (Rozenblit and Keil, 2002, on the "illusion of explanatory depth", which showed that people overrate how well they understand how things work).

**Meeting AI.** As systems evaluate, train and cite one another, circularity is a practical risk. Research on "LLM-as-judge" shows that models tend to prefer their own outputs and longer answers (Zheng and colleagues, 2023, found some such biases). Studies of training on a model's own output (Shumailov and colleagues, 2024) show that loops can narrow what the model can say. Work on faithfulness asks whether the stated reasoning is the cause of the answer or an after-the-fact story. One remedy is to bring in independent checks: retrieved sources, tools, formal verifiers and held-out tests, the machine version of breaking the loop.

Open: how to tell, in a given system, when mutual checking is real corroboration and when it is a closed circle.

?? What is the purpose of independent checks such as held-out tests in AI evaluation?
- To make models faster.
- *To break self-referential loops by giving evidence that does not depend on the model's own outputs.
- To remove all errors.
- To shorten answers.
>> Independent evidence is what separates real corroboration from a closed circle.
