@@ translation-indeterminacy
say: Quine argued that all the evidence we could ever gather about how people use a language may fit two translation manuals that disagree, with nothing left to say which one is right.
mixup: This is not the everyday point that translation is hard or that some words lack a neat match. Quine's claim is stronger: even a perfect, complete record of behaviour might leave no fact about which translation is correct.
real: In his 1960 book Word and Object, the philosopher W. V. Quine imagined a linguist meeting a people whose language nobody knows. A rabbit runs past, a native says "gavagai", and the linguist notes it down. Quine's point was that "rabbit", "rabbit-stage" and "undetached rabbit part" all fit every such sighting equally well, so pointing and watching cannot settle which one the word means.

## 1
Imagine you are a visitor in a country whose language you do not know. Your host points at a rabbit crossing the field and says a word, "gavagai". You write down: rabbit.

But your host might have meant something else. Perhaps "look, food!" Perhaps "a bit of rabbit-ness is happening". Perhaps "there goes a rabbit's paw, ear and tail all moving together". Every time you check, you point, they nod, and all your guesses pass the test. How would you ever tell them apart?

You could ask more questions, but you would ask them in the same unknown language, using words whose meaning you are also only guessing. The guessing never quite lands on solid ground.

The philosopher W. V. Quine called this the **indeterminacy of translation**: the idea that there may be several equally good translations, with no deeper fact that picks one.

?? Why can't the visitor settle what "gavagai" means just by pointing at rabbits?
- Because rabbits are too fast to point at.
- *Because several different meanings fit every sighting equally well.
- Because the host is hiding the real meaning.
- Because pointing only works with adults.
>> Pointing at the same rabbit fits "rabbit", "rabbit-part" and other readings alike, so the evidence does not choose.

## 2
**Indeterminacy of translation** is the thesis that two translation manuals for the same language can both fit all the behaviour of its speakers, yet disagree with each other, and nothing about the speakers decides between them. Quine defended it in *Word and Object* (1960) and in an essay on ontological relativity (1969).

**Where you meet it.** Machine translation systems pick one rendering among many, and human translators know that some words and ideas have no exact match. Every translator chooses between "faithful to the words" and "faithful to the sense", and often neither choice is plainly wrong.

**What it is not.**

- It is not the claim that translation is difficult. Difficulty is about effort; indeterminacy is about whether there is anything to get right.
- It is not [[ambiguity]]. An ambiguous sentence has several meanings that a speaker could choose between. Here the doubt is about what the speaker's words meant at all.
- It is not the same as [[underdetermination]], though they are cousins. Quine said translation is indeterminate even after all the facts are in, and that this goes beyond the ordinary underdetermination of a scientific theory by data.

**How to think about it.** Start from the view that meaning is use ([[meaning-as-use]]): what a word means is fixed by how people use it, which you can observe. Quine asked what follows if that is all there is to fix meaning. Observed use is finite and public, and a word can be paired with many meanings that all fit it. The older view said a word picks out a thing by its sense ([[sense-and-reference]]); Quine's rabbit example shows that even the thing it refers to can slip. If use fixes meaning and use leaves room, then meaning itself leaves room.

?? Which statement best separates Quine's thesis from "translation is hard"?
- Translators are not paid enough to be accurate.
- *Even with all the behavioural evidence in, there may be no fact about which translation is correct.
- Languages with many speakers are impossible to translate.
- Translation is only hard between unrelated languages.
>> Quine's claim is about there being no fact of the matter, not about how much effort translation takes.

## 3
**The argument as premises and conclusion.**

1. What a word means is fixed by how speakers use it, and by nothing hidden behind that use.
2. How speakers use words is shown by their behaviour: what they say, and when they agree or disagree with a remark, given what is going on around them.
3. For any body of such behaviour, there are several ways of pairing the foreign words with our words that fit it all.
4. So, if nothing else fixes meaning, there is no fact about which pairing is the correct translation.

Premise 3 is the heart of it. Here it is on a tiny scale.

**The gavagai table.** Suppose the linguist records the foreign speaker's reaction in four situations. A rabbit runs by. A rabbit sits still. A hare runs by. A dog runs by. The speaker says "gavagai" and agrees when asked "gavagai?" in the first two only.

| Candidate meaning | Rabbit runs | Rabbit sits | Hare runs | Dog runs |
|---|---|---|---|---|
| "rabbit" (a whole animal) | yes | yes | no | no |
| "undetached rabbit part" (a leg, an ear, and so on) | yes | yes | no | no |
| "a stage of rabbit-hood" (a time-slice of a rabbit) | yes | yes | no | no |

Every row of the table gives the same pattern of yes and no. The three meanings are very different, yet no sighting separates them.

**Can we ask more?** Suppose the linguist tries to ask "is this gavagai the same gavagai as that one?" That question uses the foreign words for "same" and "this", which may themselves be read in different ways. A rabbit seen today and a rabbit seen yesterday are the same rabbit, but two different rabbit-stages. Whether the speaker's "same" means one or the other is just as open. Each fix needs more translation, and each piece of translation is again open.

**Quine's own caution.** He did not say anything goes. Some translations are far worse than others: render "gavagai" as "democracy" and the speaker's behaviour will plainly contradict you. The thesis is about a set of translations that all pass every test.

?? In the table, what do the three candidate meanings have in common?
- They all describe a hare.
- *They produce exactly the same yes and no answers in every situation tested.
- They were all invented by the speaker.
- They differ only in spelling.
>> Because behaviour is identical for all three, behaviour cannot choose between them.

## 4
**Under the hood (specialist).**

**The machinery.** Quine's key term is **stimulus meaning**: for a sentence like "Gavagai", the set of sensory stimulations that would prompt a speaker to assent to it, and the set that would prompt dissent. Two sentences with the same stimulus meaning are close to synonymous at the observation level. Stimulus meaning is public and measurable in principle. But a translator also needs to render parts of sentences, and for that Quine said the linguist writes **analytical hypotheses**: guesses about what words and grammar contribute. These can be bent in compensating ways. Change what you take "rabbit" to mean, and change in step what you take the word for "the same" to mean, and the whole-sentence behaviour is unchanged. That compensation, adjusting two parts so the whole stays put, is the formal core of the thesis.

**Objections and replies.**

- **Chomsky's objection.** Noam Chomsky argued that there is nothing special about translation here: it is the ordinary underdetermination of any theory by data, which physics shares. Quine replied that physics at least has a fact to be wrong about, a physical world, whereas for translation there is no such further fact.
- **Davidson's charity.** Donald Davidson proposed that we interpret others by assuming they are mostly right and reasonable about the world. That narrows the field of acceptable translations a great deal, though Davidson himself accepted that some indeterminacy remains.
- **Evidence beyond behaviour.** Critics note that Quine's premise 2 is narrow. If brain states, evolutionary history or shared biology count as evidence, the set of fitting translations may shrink. Quine's behaviourism is the point most often attacked.
- **Learning objection.** Some critics argue that a child learns "rabbit" far more easily than "undetached rabbit part", so ordinary learning favours one reading. Quine's answer was that the child and the linguist face the same problem.

**Where AI meets it.** Machine translation puts the puzzle to work, but it also gives some evidence on it.

- A [[seq2seq|sequence-to-sequence]] translator chooses one output among many fluent ones, and training on human translations pushes it towards the choices people actually make. Its output is a probability over many acceptable translations, which is the indeterminacy made visible: ask for several samples and you get several good, different sentences.
- Words in a model become vectors ([[embedding]]), placed purely by how they are used in text. That is Quine's premise 1 turned into engineering. If meaning is use, a model that learns use should learn meaning. Mikolov and colleagues (2013) found that the geometry of word vectors in two languages is similar enough that a simple linear map takes one onto the other, and later work (Lample and colleagues, 2018) aligned languages with no translated sentences at all. That suggests more is pinned down by use than Quine expected, at least for common words.
- The analogy is loose in one way. A model sees text, not rabbits, so it lacks the pointing and the world that Quine's linguist has. And its apparent agreement across languages may rest on shared structure in the human world that texts describe, not on a hidden fact of meaning ([[multilingual]]).

?? What do analytical hypotheses let Quine say?
- That the foreign speaker is lying.
- *That parts of a translation can be changed in compensating ways while whole-sentence behaviour stays the same.
- That translation is always accurate.
- That grammar does not exist.
>> Changing what one word means and what another word means together leaves the whole sentence's fit with behaviour unchanged.

## 5
**Open problems.**

**Is there really no fact?** Quine's thesis is still disputed. Defenders say that meaning cannot be more than use, and use leaves room. Critics say that the thesis follows only from a narrow view of evidence, and that once you count facts about brains, causation and the speaker's history, a determinate meaning emerges. The disagreement is about what counts as evidence, and neither side has won.

**What machines can add.** Mikolov, Le and Sutskever (2013) showed that a simple linear map between word-vector spaces of two languages translates words surprisingly well, which hints that use in different languages has a shared shape. Lample and colleagues (2018) built bilingual dictionaries and later full translation systems without any parallel sentences, from the shape of each language alone. If use is enough to line up two languages with no pointing, that supports the idea that meaning can be read off use, but it leaves open whether the match is unique. Studies find the alignment is weaker for distant languages and rare words, which is where Quine would expect the slack to be.

**Do different models converge?** Huh and colleagues (2024) argued that as models grow, the way they represent things becomes more alike across very different architectures and even across vision and language. If that holds, it points towards shared structure in the world that more than one description captures, and it raises the question of whether translation has a best answer after all. This is a proposal that is still under test, and critics note that the measured similarity is partial.

**Open questions.** Whether a translation can be called correct at all, or only useful; whether adding perception and action to a model, so it can point at rabbits, shrinks the indeterminacy; and how to measure how much slack a language pair really has, so that translators and researchers can tell when two outputs differ in meaning and when they merely differ in style.

?? What did Lample and colleagues (2018) show about languages and translation?
- That all languages have the same grammar.
- *That words and even sentences can be matched across languages with no translated text, using only the shape of each language.
- That translation is impossible without a dictionary.
- That pointing is needed to learn any word.
>> Aligning each language's own structure was enough to build translations, which suggests use carries a lot of meaning.

@@ trust-ethics
say: To trust someone is to rely on them while leaving yourself open to harm, and betraying that trust does damage beyond the single act.
mixup: Trust is not just a prediction that someone will behave well. You can predict a clock will be right and be disappointed if it is wrong, but only a person can betray you. Trust adds an expectation that they will act out of goodwill or duty.
real: In September 1982 seven people in the Chicago area died after taking Tylenol capsules that someone had laced with cyanide. Johnson & Johnson recalled the product nationwide, roughly 31 million bottles, and put it back on sale in tamper-resistant packaging. The company put public safety ahead of short-term loss, and it became a standard business example of how a firm can protect trust.

## 1
You hand a friend your house key while you are on holiday. From then on, they could take anything. You cannot watch them. All you have is a belief that they will water the plants and lock up again.

That is **trust**: relying on someone when you cannot check, and when they could let you down. It is a small leap. Most of daily life depends on it: the baker did not poison the bread, the driver coming the other way will stay on their side of the road, the teacher tells you true things.

When trust is broken, the cost is more than the broken promise. The plants may only be dead, but now you hesitate to hand over a key again. One betrayal makes the next act of trust harder, for you and for people who hear the story.

?? Why does breaking a trust cost more than the single act?
- Because the object that was taken is always valuable.
- *Because it makes you, and others, less willing to rely on people again.
- Because broken trust is always illegal.
- Because friends never forgive.
>> The damage spreads: after a betrayal people need more checking, which makes cooperation slower and dearer.

## 2
**Trust**, in ethics, is relying on another person to act well toward you, accepting that they could instead harm you. The philosopher Annette Baier (1986) described it as accepting your own vulnerability to another person's ill will, which is possible but not expected.

**Why it matters.** Banking, medicine and the use of AI tools all work only if people can rely on others to act well when not watched. A patient cannot check a surgeon's work. A customer cannot audit a bank's books. We trust because the alternative, checking everything, is impossible.

**What it is not.**

- Not **reliance**. You rely on a bridge; you trust a person. When a bridge fails you are disappointed, when a friend fails you feel betrayed. Betrayal needs an agent who could have chosen otherwise.
- Not **blind faith**. Good trust follows evidence about who deserves it.
- Not **certainty**. If you could be sure, you would not need trust.

**How to think about it.** Trust has three parts: a person who trusts, a person trusted, and a matter they are trusted with ("I trust you with my key, not with my money"). It rests on beliefs we take from others ([[testimony-trust]]), since much of what we believe we cannot check. And it is built and kept through repeated dealings ([[repeated-games]]): each time you behave well, you become safer to trust. [[honesty-deception]] matters partly because lies spend that stored trust.

?? What separates trusting someone from merely relying on them?
- Trust is stronger than reliance in every case.
- *With trust you expect goodwill and can feel betrayed, not just disappointed.
- Reliance is only for machines.
- There is no difference.
>> Betrayal needs an agent who could have acted otherwise, which a failed bridge is not.

## 3
**The trust game, by hand.** Economists use a simple game (Berg, Dickhaut and McCabe, 1995) to put numbers on trust. There are two players. The investor has 10 tokens and may send any amount to the trustee. The amount sent is tripled on the way. The trustee then chooses how much of the tripled amount to send back.

Walk through one round:

| Step | Investor | Trustee |
|---|---|---|
| Start | 10 | 0 |
| Investor sends all 10, which become 30 | 0 | 30 |
| Trustee returns 15 | 15 | 15 |

Both end with 15, better than the investor's 10 and the trustee's 0 at the start. If the investor sends nothing, both are worse off in total: 10 between them rather than 30. If the investor sends 10 and the trustee keeps all 30, the investor is left with nothing. The sum the investor sends is a measure of trust, and the sum returned is a measure of trustworthiness.

A purely selfish trustee would return nothing, so a purely selfish investor would send nothing and the extra 20 tokens would never appear. In real experiments people send a good deal, on average about half, and trustees return something, which is what trust looks like in numbers.

**Why repeated dealings sustain trust.** Suppose two firms trade every month. Each month both cooperating earns 3 each. Cheating once earns 5 for the cheat, then the other side stops dealing, and the cheat earns 1 a month from then on. Let $\delta$ be how much next month matters compared with this one (between 0 and 1).

- Cooperating for ever is worth $3 + 3\delta + 3\delta^2 + \dots = \dfrac{3}{1-\delta}$.
- Cheating is worth $5 + \dfrac{\delta}{1-\delta}$.

Cooperating wins when $\dfrac{3}{1-\delta} \ge 5 + \dfrac{\delta}{1-\delta}$, which simplifies to $3 \ge 5(1-\delta) + \delta$, so $\delta \ge 0.5$. When the future matters at least half as much as today, honesty pays. A relationship that is likely to end soon ($\delta$ low) is where trust fails.

?? In the repeated trade, why does trust break down when the relationship is about to end?
- Because the firms stop caring about each other's feelings.
- *Because future earnings count for little, so a one-off cheat looks more profitable than keeping a good name.
- Because cheating gets cheaper.
- Because contracts expire.
>> A low weight on the future makes the one-time gain from cheating beat the stream of cooperative payoffs.

## 4
**Under the hood (specialist).**

**Accounts of trust.**

- **Baier (1986)**: trust is reliance on another's goodwill, accepted vulnerability. Betrayal, not disappointment, is its signature.
- **Hardin (2002)**: trust is "encapsulated interest": you trust someone when you believe it is in their own interest to take your interests into account, for example because they value the relationship. This is trust without goodwill, and critics say it is really prediction and misses the moral side.
- **Holton (1994)**: trusting is taking the "participant stance" toward someone, which is different from a belief that they are reliable. It explains why we can choose to trust, and why being let down hurts in a particular way.
- **Mayer, Davis and Schoorman (1995)**: in organisations, trustworthiness has three parts: ability, benevolence and integrity. Trust is then well placed when the other person has all three for the matter at hand.

**Measuring trust.** The trust game above, and survey items such as "most people can be trusted". Johnson and Mislin (2011) gathered results from many trust-game experiments and found that how much people send varies across regions and with details of the design. Glaeser and colleagues (2000) found that the standard survey trust question tracks the respondent's own trustworthiness more than their trusting behaviour in the game. There is also a long debate over whether cultural differences in trust are real or just reflect how the questions are asked.

**Ethical side.** To be trusted creates a duty not to exploit the trust. This is why professions have codes: doctors, lawyers and auditors hold power over people who cannot check them, so the profession sets rules to make trust safe. Broken trust is a special wrong beyond harm: it is also a use of the other person's openness against them.

**Where AI meets it.** The question "can we trust AI?" shows the difference between trust and reliance very clearly.

- Lee and See (2004) studied trust in automation and described **appropriate reliance**: you should rely on a system as much as its real reliability warrants. Over-trust, relying too much, leads to misuse; under-trust leads to disuse. This links to [[calibration]]: a system's stated confidence should match how often it is right.
- A chatbot that flatters ([[sycophancy]]) or makes things up ([[hallucination]]) damages trust in a particular way, because its fluent tone invites more trust than its accuracy deserves. Measuring accuracy with [[evals]] is how we try to earn trust honestly.
- Whether it is possible to "trust" a system, or only rely on it, is disputed. Those who say reliance only point out that a model cannot feel goodwill or be betrayed. Others say that trust in the maker, and in the process of making and testing it, is the real object. This analogy is loose: a model has no stake in the relationship, so the repeated-game logic above applies to the firms behind it, not to the model itself.

?? According to Hardin, what is trust?
- A feeling of warmth toward someone.
- *Believing that it is in the other person's own interest to take your interests into account.
- Complete certainty about their behaviour.
- A legal contract.
>> Hardin's "encapsulated interest" grounds trust in the other's own reasons, not in goodwill alone.

## 5
**Open problems in the field.**

**Does trust need goodwill?** Baier and Hardin disagree about whether trust is a moral attitude or a well-placed prediction. If Hardin is right, trust can be explained as rational calculation; if Baier is right, something moral is left over. Experiments cannot tell the two apart easily, since both predict the same sending in the trust game.

**Is trust declining?** Survey series in several countries show falling answers to "most people can be trusted", but researchers argue about whether the change is real, how much it is a change in who is asked, and how much it matters for how societies work.

**Open problems in AI.**

- **Calibrating trust.** Lee and See (2004) set out the aim of matching reliance to a system's real reliability. For systems that sound equally confident whether right or wrong, that is hard. People tend to trust fluent text, and a model's tone can mislead.
- **Trust or reliance?** Philosophers still disagree on whether AI can be a proper object of trust. The answer affects what we expect from AI makers: if the trust is in people, then people can be held to account when it is broken.
- **Trust at scale.** A single human can earn trust through years of repeated dealings. A model is met by millions of people at once, so one failure can erode trust for all of them. How to build verified track records, audits and independent testing for such systems is open.
- **Johnson and Mislin (2011)** also found that results of trust games depend on details of the experiment, which warns against reading too much into any single figure.

**Open question.** What trust is worth in a world where checking is cheap: if an AI can verify a claim in seconds, trust may be needed less in some places and more in others, such as the choices about what to verify at all.

?? What did Lee and See (2004) mean by appropriate reliance?
- Relying on automation as little as possible.
- *Relying on a system as much as its real reliability warrants, neither too much nor too little.
- Trusting only systems made by famous firms.
- Always checking every output by hand.
>> Over-trust leads to misuse and under-trust leads to disuse, so reliance should track how reliable the system truly is.

@@ truth-theories
say: Theories of truth say that a claim is true because it matches the facts, because it fits with other claims, or because it works in practice.
mixup: The three theories are not three tests that give different answers on ordinary cases. For "the cat is on the mat" they all agree. They differ on what truth is, and on hard cases such as maths, ethics and the future.
real: In 1933 the logician Alfred Tarski, working in Poland, showed how to define truth for a formal language precisely, using sentences of the form "'Snow is white' is true if and only if snow is white". His work turned an old philosophical question into something mathematicians could work with, and it also showed that a language cannot define its own truth without running into the liar paradox.

## 1
Someone tells you: "The shop closes at six." How would you decide whether that is true?

You might walk there and look: the sign says six. That is one idea of truth: a claim is true when it **matches how things are**.

Or you might say: it fits what the shop's website says, what your neighbour told you, and what the opening hours were last week. That is a second idea: a claim is true when it **fits together** with everything else you accept.

Or you might say: I acted on it, arrived at five and got my shopping. That is a third idea: a claim is true when it **works** if you rely on it.

Philosophers have argued for centuries about which of these tells us what truth is. These are the **theories of truth**: matching (correspondence), fitting (coherence), and working (pragmatist).

?? In the shop example, which theory says "true" means matching how things are?
- Coherence.
- *Correspondence.
- Pragmatism.
- None of them.
>> The correspondence theory says a claim is true when it matches the facts.

## 2
A **theory of truth** is an account of what it is for a claim to be true. Three classic ones:

- **Correspondence**: a claim is true when it matches the facts. "Snow is white" is true because snow is white.
- **Coherence**: a claim is true when it fits into a consistent whole with the rest of our claims.
- **Pragmatist**: a claim is true when believing it works well in practice, in the long run, for inquiry.

**Where you meet it.** Courts, newsrooms and scientists each lean on a working idea of truth, and online debates about misinformation bring the question into daily life. A court mostly wants correspondence: what happened. A scientist wants theories that cohere with a great deal and that work when tested. A news editor checking a story is doing both: matching a claim to events, and checking that it fits with other reports.

**What it is not.** A theory of truth is not a way of finding out whether a claim is true. It says what truth consists in, not how to tell. It is also not the same as certainty: a claim can be true when nobody knows it, and false when everyone believes it.

**How to think about it.** The question is about the property that claims have or lack ([[statements-claims]]), and it sits beside the question of how we come to know and justify what we believe ([[evidence-confirmation]]). A good way to hold the three theories is as three answers to three different questions: what makes a claim true (correspondence), what makes us justified in accepting it (coherence), and what makes it useful (pragmatism). Many philosophers think the first is the real question, and the other two are better seen as accounts of justification or of usefulness.

?? A theory of truth tries to explain which of these?
- How to find out whether a particular claim is true.
- *What it is for a claim to be true.
- Which claims are most popular.
- How to prove maths.
>> A theory of truth is about the nature of truth, not the method of checking.

## 3
**Three theories on three claims.** Take three claims and ask what each theory says about them.

| Claim | Correspondence | Coherence | Pragmatist |
|---|---|---|---|
| "Water boils at 100 degrees Celsius at sea level." | True if the world has water doing this. It does. | True: it fits chemistry, cooking, thermometers. | True: relying on it works. |
| "Bachelors are unmarried." | Hard to say what fact it matches. | True: it follows from the meaning of the words. | True: it works for any use. |
| "The Earth is flat." | False: it does not match how the Earth is. | False: it clashes with flights, satellites, shadows. | False: relying on it would misguide any navigator. |

Where they differ is in the cases that are hard for one theory.

- **Correspondence has trouble with** maths, ethics and the future: "7 is prime", "cruelty is wrong", "there will be a sea battle tomorrow". What facts do they match?
- **Coherence has trouble with** consistent fictions. A detailed, self-consistent conspiracy theory can fit together perfectly, and can still be false. Coherence also needs a starting point: many different consistent systems exist.
- **Pragmatism has trouble with** comforting falsehoods. A belief can work well for someone (a patient's false hope) and still be false.

**Tarski's test.** Take a sentence: "Snow is white". Its truth condition is the sentence "'Snow is white' is true if and only if snow is white". The right-hand side is just the claim; the left-hand side talks about the sentence. Writing out such a sentence for every claim of a language is Tarski's way of defining truth for it. It does not say what truth is made of, only that it behaves in this way.

?? Which theory finds it hard to explain the truth of "7 is prime"?
- Coherence, because 7 is prime is not consistent.
- *Correspondence, because it is not clear what worldly fact it matches.
- Pragmatism, because it is not useful.
- None of them.
>> Correspondence needs a fact to match, and numbers are not obviously part of the physical world.

## 4
**Under the hood (specialist).**

**The main positions.**

- **Correspondence** (Russell, early Wittgenstein, and in a different form Austin): truth is a relation between a claim and a fact, or a state of affairs. Its challenge is to say what the relation is and what facts are. **Truthmaker theory** is a modern version: every truth needs something in the world that makes it true.
- **Coherence** (Bradley, Blanshard): truth is membership in a maximally consistent, comprehensive system. Neurath's picture of sailors rebuilding their boat at sea captures the spirit: nothing is fixed from outside. Many today treat it as a theory of justification, not truth.
- **Pragmatist** (Peirce, James, Dewey): Peirce proposed truth as what inquiry would settle on in the long run, if it went on far enough. James said a true belief is one that pays its way. The first is respectable and the second widely criticised.
- **Deflationary** (Ramsey, Horwich, and others): there is no deep nature of truth. "It is true that snow is white" says no more than "snow is white". The word "true" is a convenience for generalising ("everything he said is true") and not a name for a hidden property.
- **Pluralist** (Lynch, 2009): different kinds of claim have truth in different ways, for example correspondence for physical claims and coherence-like properties for others.

**The liar paradox.** "This sentence is false." If it is true, it is false, and if it is false, it is true. Tarski's response was to ban a language from talking about its own truth: truth for one language needs a richer **metalanguage**. Kripke (1975) offered another response, allowing a sentence to be neither true nor false when it cannot be grounded in non-semantic facts. These are the standard technical responses, and no single one is universally accepted.

**Limits and disputes.** Whether deflationism is a theory of truth or a refusal to give one is itself disputed. Defenders of correspondence say deflationists cannot explain why true beliefs help us succeed. Defenders of deflation reply that the explanation works claim by claim and needs no general nature.

**Where AI meets it.** Language models give an unusually sharp case of the question.

- A model trained to predict text is rewarded for plausible text, not for matching the facts ([[hallucination]]). Its fluency is a kind of coherence with its training text, which is why it can be fluent and false. This is a fair illustration of why coherence alone is not truth.
- Measuring a model's truthfulness needs a standard of truth to score against. TruthfulQA (Lin and colleagues, 2021) uses questions where common beliefs are false, and counts agreement with reliable answers. That is a correspondence idea, supplied by human checkers ([[evals]]).
- Interpretability researchers have looked for an internal "truth direction". Burns and colleagues (2022) proposed finding a direction in a model's hidden states that tracks whether statements are true, using only consistency: a statement and its negation should not both be true. That is a coherence property used to find a correspondence signal. Marks and Tegmark (2023) found that true and false statements in simple, clear domains separate along a direction in the hidden states, though how far this generalises is debated ([[interpretability]]).
- The analogy is loose: a model has no access to facts apart from text, so whether any internal signal tracks truth or only what texts say is true is an open question.

?? What is the deflationary view of truth?
- Truth is the highest value.
- *There is no hidden nature of truth: saying a claim is true adds nothing beyond asserting it.
- Truth depends on opinion polls.
- Truth cannot be discussed.
>> For deflationists, "snow is white is true" says no more than "snow is white".

## 5
**Open problems in the field.**

**Is there one nature of truth?** Pluralists such as Lynch (2009) say truth has different forms in different areas. Monists reply that this makes "true" ambiguous. The question of whether maths, morals and physics share one kind of truth is open.

**Paradox.** No approach to the liar is without costs. Tarski's hierarchy is restrictive, Kripke's fixed points leave gaps, and revising logic itself, as some do, has its own price. The debate continues.

**Do models track truth?** Burns and colleagues (2022) trained a method to find yes-no answers inside a model's internal states without using labels, and found it often matched truth better than the model's own outputs when it was misled by prompts. Marks and Tegmark (2023) found a linear direction in several models that separates true from false statements in clean datasets. Later work shows these directions can be fragile and may depend on the kind of statement.

**Truth and training.** Models are often trained to say what people rate as good, which can mean what sounds right to raters ([[rlhf]], [[sycophancy]]). Whether a model could be trained toward truth itself, and how we would check, runs into the philosophical problem: to score truth we need an agreed idea of what truth is, and for hard questions we have none. A model trained on human judgement tracks what humans think is true.

**Open question.** Whether we should see a language model as having beliefs that can be true or false, or only as producing sentences that are. That decides whether "the model believes a falsehood" is a literal description or only a convenient way of speaking.

?? What did Burns and colleagues (2022) propose?
- A faster way to train models.
- *Finding a direction in a model's hidden states that tracks truth, using consistency between a statement and its negation.
- A new definition of truth.
- A ban on language models.
>> The method relies on a coherence-type condition to find a signal that may track truth without needing labels.

@@ underdetermination
say: The same evidence can fit more than one theory, so other reasons must help us choose.
mixup: Underdetermination does not mean science is guesswork or that all theories are equally good. Most rival ideas are quickly ruled out. The claim is that evidence alone may not settle every choice, so scientists add reasons such as simplicity and fit with other knowledge.
real: By 1846 astronomers saw that Uranus did not follow the orbit Newton's laws predicted. Urbain Le Verrier kept Newton's laws and added an unseen planet, and Neptune was found close to where he said. Faced with a similar oddity in the orbit of Mercury, he proposed another unseen planet, Vulcan, which was never found; the puzzle was solved only in 1915 when Einstein changed the theory of gravity. The same sort of anomaly led to two different fixes, and evidence alone did not say beforehand which would work.

## 1
Imagine a detective who has three clues: muddy footprints, a broken window and a missing watch. A burglar could explain them. So could a clever housemate who wants to claim insurance. Both stories fit every clue. The clues do not say which story is true.

Science often finds itself in this spot. Observations come in, and more than one theory fits all of them equally well. Then scientists have to ask other questions: which story is simpler? Which fits better with what we already know? Which is more useful to test next?

This is **underdetermination**: the evidence leaves the choice of theory open. It does not make science arbitrary, but it does mean that evidence alone cannot be the whole story.

?? What does underdetermination say?
- That scientists never agree.
- *That the same evidence can fit more than one theory, so other reasons must help us choose.
- That evidence does not matter.
- That all theories are equally true.
>> Evidence narrows the options but may leave more than one standing.

## 2
**Underdetermination** is the thesis that the available evidence does not by itself determine which theory is correct: two or more theories can fit all of it.

**Where you meet it.** Scientists often live with rival models for years, and choose using simplicity, fit with other knowledge and usefulness. Cosmologists, economists and climate modellers all work with several models that agree on past data and differ in what they predict.

Two kinds:

- **Holist underdetermination** (Duhem, Quine): a theory never meets the evidence alone. It is tested together with background assumptions about instruments and conditions. If a prediction fails, any part of the bundle might be blamed.
- **Contrastive underdetermination**: for any theory, there are rivals that say different things about the unseen but match all the evidence collected.

**What it is not.** It is not the claim that evidence is useless, or that science is just opinion. It is not the claim that a theory cannot be tested. And it is not [[translation-indeterminacy|Quine's indeterminacy of translation]], which says there is no fact to be right about.

**How to think about it.** Underdetermination follows when we try to confirm theories by evidence ([[evidence-confirmation]]) and notice that observations are read through theories ([[observation-theory]]), so evidence is never pure. It matters most for the debate over whether science describes the world as it is ([[scientific-realism]]): anti-realists say rival theories fitting the same data show we should not believe more than what is observable. Realists reply that the other reasons we use, such as simplicity ([[simplicity-occam]]), do point to the truth.

?? What is the holist form of underdetermination?
- Evidence cannot be collected.
- *A theory is tested together with background assumptions, so a failed prediction does not say which part to blame.
- Theories cannot be written down.
- Only one theory can ever fit.
>> Duhem and Quine pointed out that tests hit a bundle of claims, not a single one.

## 3
**A worked example with numbers.** A scientist measures a quantity $y$ at three values of $x$ and gets these data:

| $x$ | 1 | 2 | 3 |
|---|---|---|---|
| $y$ | 1 | 2 | 3 |

**Theory A**: $y = x$. Check: 1, 2, 3. It fits perfectly.

**Theory B**: $y = x + (x-1)(x-2)(x-3)$. At $x = 1$, 2 and 3 the extra product is zero, so $y = 1, 2, 3$. It also fits perfectly.

The data cannot tell them apart. But they disagree about the future. At $x = 4$:

- Theory A says $y = 4$.
- Theory B says $y = 4 + (3)(2)(1) = 10$.

There are in fact infinitely many curves through three points, so the evidence leaves an unlimited choice. What would we do? We would probably choose A, because it is simpler, and because a bumpy curve that happens to hit three points exactly would be a surprising coincidence. That is the "other reasons" at work. Then we would test it at $x = 4$. One new measurement can rule one out.

**The holist case, step by step.** In 1846, astronomers predicted where Uranus should be, using Newton's laws and the known planets. Uranus was off.

1. Prediction: Uranus is at position P.
2. Observation: Uranus is at position P', not P.
3. Logic: either Newton's laws are wrong, or there is a mistake in the assumption "only the known planets pull on Uranus".
4. Le Verrier changed the assumption and added a planet. It was found.

The same logic led, for Mercury, to a hunt for Vulcan that failed. Without hindsight, "keep the theory and add something" and "change the theory" looked equally reasonable.

?? In the table example, why can't the three data points choose between Theory A and Theory B?
- Because the data are wrong.
- *Both curves pass exactly through all three points, so each fits the data perfectly.
- Because Theory B is invalid.
- Because the points are too far apart.
>> At x = 1, 2 and 3 the extra term of Theory B is zero, so it matches the data as well as the straight line.

## 4
**Under the hood (specialist).**

**The Duhem-Quine thesis.** Duhem (1906) argued that a physical experiment tests a whole group of hypotheses together, so a failed prediction does not refute any single one. Quine ("Two Dogmas of Empiricism", 1951) extended it into a thorough holism: our whole web of belief faces experience together, and any belief can be kept if enough other beliefs are adjusted. Logic says only that the conjunction of theory and auxiliary assumptions is refuted.

**Evidence is not pure.** Because observation is read through theory ([[observation-theory]]), the same instrument reading can count for different theories depending on assumptions about the instrument.

**Contrastive cases.** Stanford (2006) argued for the problem of **unconceived alternatives**: in the history of science, scientists in each period were unable to imagine rival theories that later proved as good, so our confidence now may be similarly premature. A classic example: Tycho Brahe's 1588 model, in which the Sun and Moon circle the Earth but the other planets circle the Sun, gave the same observed planetary positions as Copernicus's model. It was not ruled out by those observations alone; later arguments from physics and from Galileo's telescope (which showed the phases of Venus in 1610, ruling out the Ptolemaic scheme but not Tycho's) gradually shifted the case.

**Replies.**

- **Empirical equivalence is rarer than claimed** (Laudan and Leplin, 1991): theories that seem equivalent now may part ways as new instruments and new auxiliary theories arrive, so equivalence is relative to what we know.
- **Bayesian reply**: evidence can still shift probabilities, and priors that favour simpler or more coherent theories settle the rest ([[bayes]]). Critics say this just moves the problem into the priors.
- **Inference to the best explanation**: choose the theory with the best simplicity, scope and fit with other knowledge ([[simplicity-occam]]). Anti-realists ask why those virtues should indicate truth rather than convenience.
- **Statistical model choice**: for models with parameters, criteria such as AIC and BIC trade fit against complexity.

**Where AI meets it.** Machine learning is a field built around underdetermination, because it is always fitting a curve to finite data.

- Many models fit a training set equally well and differ elsewhere. This is the same lesson as the three-point example, and it is why we hold back test data and penalise complexity ([[overfitting]], [[regularisation]], [[bias-variance]]).
- Breiman (2001) described the **Rashomon effect**: for a given problem there are many different models, with quite different internals, that reach about the same accuracy.
- D'Amour and colleagues (2020) called a related problem **underspecification**: trained models that look the same on held-out tests can behave very differently once deployed, because the training process leaves many choices open and the data cannot choose between them.
- In [[interpretability]], more than one explanation of a model's behaviour may fit what we can measure.
- The analogy is close in structure but not identical: in ML the open choice is between models with different predictions on unseen data, while in science the debate is also about whether the unseen parts exist.

?? What was Stanford's problem of unconceived alternatives?
- That scientists dislike alternatives.
- *That in past science, scientists failed to conceive of rival theories that later proved as good, so we may be doing the same now.
- That all theories have been conceived.
- That alternatives always fail.
>> The worry is that evidence seems to favour our theory partly because we have not thought of its serious rivals.

## 5
**Open problems in the field.**

**Does it support anti-realism?** Anti-realists say that if the same evidence fits several theories, belief should stop at what is observable. Realists reply that underdetermination is cheap to state and hard to show for real theories. Laudan and Leplin (1991) argued that empirical equivalence is not permanent and that evidence can bear on a theory's parts through other theories. The disagreement remains.

**The history problem.** Stanford (2006) presented historical cases where scientists could not conceive of the theory that later replaced theirs, and argued that this gives a new reason to doubt our current best ones. Critics say that modern science is more constrained than that of the past, and that some old theories keep their core.

**Open problems in AI.**

- **Underspecification in practice.** D'Amour and colleagues (2020) trained many copies of the same model, identical except for a random seed, and found that they performed equally on standard tests but differed strongly on other conditions and on fairness measures. Standard testing cannot see this. Better ways to test for the behaviours that the training data leave open are needed.
- **Rashomon sets.** Breiman (2001) noted that a problem often has many near-optimal models. Later work has asked whether we can choose within such a set for reasons beyond accuracy, such as fairness or simplicity, at little cost.
- **Explaining models.** If several explanations of a network's behaviour fit the same measurements, interpretability may face its own underdetermination, and what makes one explanation better than another is not agreed ([[interpretability]]).
- **Choosing under uncertainty.** Whether choosing by simplicity is justified, or only convenient, is as open for machine learning as for science. There are mathematical results showing that simple models generalise better under some assumptions, and also results ("no free lunch") showing that no learner is best over every possible world.

**Open question.** When many models fit, how much should we trust any one, and can we say beforehand which choices the data will leave open?

?? What did D'Amour and colleagues (2020) find when they trained many copies of a model that differed only in random seed?
- All the copies behaved identically everywhere.
- *The copies scored the same on standard tests but behaved differently in other conditions, because the training left many choices open.
- The copies all failed.
- The copies became more accurate on average.
>> Standard test sets cannot reveal which of the many equally good fits a training run landed on.

@@ vagueness
say: Words such as tall or heap have no sharp edge, which causes puzzles about where they stop applying.
mixup: Vagueness is not the same as ambiguity. An ambiguous word has two or more distinct meanings ("bank" of a river or a bank for money). A vague word has one meaning with blurry edges, so there are cases where it is unclear whether it applies.
real: In 1965 Lotfi Zadeh, a professor at the University of California, Berkeley, published "Fuzzy sets", a paper proposing that membership in a set could come in degrees from 0 to 1 rather than being yes or no. It was aimed at exactly this sort of blurry concept, such as "tall" or "hot". Fuzzy logic later turned up in washing machines, cameras and train controllers, which handle gradual quantities rather than switching on and off at a threshold.

## 1
Picture a pile of sand. One grain is not a heap. Two grains are not a heap. Add one grain at a time, and at no moment does the pile suddenly become a heap, because one grain never makes that difference. And yet, after a million grains, you are plainly looking at a heap.

Something is wrong, but it is hard to say what. There is no number of grains where "not a heap" flips to "heap". The word has no sharp edge.

The same happens with "tall", "bald", "old" and "red". A person of 2 metres is tall and one of 1.4 metres is not, but nobody can say the exact height where "tall" begins.

This blurriness is called **vagueness**. It is a feature of ordinary words, and it creates a puzzle that has been argued about for over two thousand years.

?? Why does the heap puzzle seem to have no answer?
- Because sand is hard to count.
- *Because no single grain turns a non-heap into a heap, yet many grains clearly make one.
- Because heaps do not exist.
- Because the word has two meanings.
>> Each small step looks harmless, but the steps add up to a clear change, so "heap" has no sharp edge.

## 2
**Vagueness** is the feature of words whose boundaries are blurred: there are clear cases where they apply, clear cases where they do not, and **borderline cases** between. "Tall", "heap", "bald", "child", "adult" and "reasonable" are all vague.

**Where you meet it.** Laws that use words like reasonable or adult must draw sharp lines through vague terms, and fuzzy logic in engineering copes with degrees. A law may say you are an adult at 18, although no one changes at midnight on their birthday. A contract may say "reasonable care", and a judge must decide where reasonable stops.

**The sorites paradox** (from the Greek for heap) is the puzzle: start with true premises that look harmless, reason by steps that look valid, and reach a false conclusion.

**What it is not.**

- It is not [[ambiguity]]. A word with two meanings can be fixed by saying which one you mean. Vagueness remains however carefully you speak.
- It is not ignorance. We can know a person's height exactly and still not know whether "tall" fits.
- It is not a flaw only of everyday talk. Scientific words such as "species", "planet" and "alive" are vague too.

**How to think about it.** Vagueness is a paradox ([[paradoxes]]) of the form "many small harmless steps, one big wrong result". The main answers pick a step in the argument to reject: say there is a sharp line we cannot know, say the statements are neither true nor false at the border, or say truth comes in degrees.

?? Which is an example of vagueness rather than ambiguity?
- "I went to the bank."
- *"He is tall."
- "She saw the man with the telescope."
- "Light" meaning not heavy or not dark.
>> "Tall" has one meaning but no sharp boundary; the others have more than one meaning or reading.

## 3
**The paradox, step by step.**

1. One grain is not a heap.
2. If $n$ grains are not a heap, then $n + 1$ grains are not a heap.
3. So, by repeating step 2 over and over, 1,000,000 grains are not a heap.

Premise 1 is true. Premise 2 looks true, since one grain cannot matter. The conclusion is false. The reasoning is valid, so one of the premises must be rejected, and each choice is awkward.

**Degrees by hand (the fuzzy approach).** Let "tall" have a degree of truth between 0 and 1. Say 160 cm or less is 0, 190 cm or more is 1, and in between the degree rises in a straight line:

$$\text{tall}(h) = \frac{h - 160}{30}$$

| Height | Degree of "tall" |
|---|---|
| 160 cm | 0 |
| 175 cm | 0.5 |
| 180 cm | about 0.67 |
| 190 cm | 1 |

A person of 175 cm is half tall, so the statement "he is tall" is half true. Now the heap argument: step 2 is nearly, but not perfectly, true. If each step loses a tiny amount of truth, say 0.00001, then after 100,000 steps the loss adds up to 1, and the conclusion has no truth left. The harmless-looking premise is slightly false at each step, and the small falsehoods add up.

**Other answers, briefly.**

- **Epistemicism** (Williamson, 1994): there really is a sharp cut-off, but we can never know where it is.
- **Supervaluationism** (Fine, 1975): a borderline sentence is neither true nor false, but "someone is a heap or is not a heap" is still true, because it holds however you sharpen the word.
- **Contextualism**: where the edge sits shifts with the conversation, so there is no single line to find.

?? In the fuzzy example, what is the degree of "tall" for 175 cm?
- 0
- 1
- *0.5
- 0.175
>> (175 - 160) / 30 = 0.5.

## 4
**Under the hood (specialist).**

**The formal sorites.** Let $H(n)$ mean "$n$ grains make a heap". The argument is $\neg H(1)$; for every $n$, $\neg H(n) \to \neg H(n+1)$; so $\neg H(10^6)$. It uses only modus ponens, repeated. To block it you must deny a premise or deny that the form is valid for vague terms.

**The main accounts.**

| Account | What it denies | Cost |
|---|---|---|
| Epistemicism (Williamson) | That the inductive premise is true: there is a last non-heap | Sharp lines that nobody can know, with no explanation of what fixes them |
| Supervaluationism (Fine, Keefe) | Bivalence for borderline cases | "Super-truth" gives up some classical rules in complex cases, and borderline-ness itself seems vague |
| Degree theories (Zadeh, Edgington, Smith) | That truth is only true or false | Which exact number goes with "tall"? That choice looks arbitrary |
| Contextualism (Raffman, Shapiro) | That the edge is fixed across a conversation | Hard to state the rule for how it shifts |

**Higher-order vagueness.** If there is a blurry border between tall and not tall, there seems to be a blurry border between clear cases and borderline cases, and so on. A good theory must say something about this regress.

**Fuzzy logic.** Zadeh (1965) defined membership degrees, with min for "and", max for "or" and one minus the degree for "not". Łukasiewicz had earlier proposed many-valued logics. Fuzzy control uses rules such as "if the temperature is high and rising, reduce power a lot", with several rules firing partly at once and their results blended, so there is no jump at a threshold.

**Vagueness versus probability.** A degree of 0.5 for "tall" is not a 50% chance that the person is tall. The person's height is known, so there is no chance involved. This is a common confusion, and one reason that fuzzy logic and probability theory are treated as different tools.

**Where AI meets it.** The links here are real but limited.

- **Classifiers with soft boundaries.** Machine-learning models usually output scores between 0 and 1, and a threshold turns them into a yes or no. The threshold is the sharp line that the heap puzzle warns about, and choosing it is a decision, not a discovery. A person aged 17 years 11 months and 29 days and a person of 18 are almost alike.
- **Fuzzy control** is used in appliances and some industrial controllers, because it handles gradual quantities without sharp switching.
- **Language models** learn vague words from use ([[embedding]]), and they treat "tall" or "reasonable" as graded patterns, which fits the degree view well. But their output scores are not truth degrees, and they are often poorly matched to how often they are right ([[calibration]], [[uncertainty]]).
- **Rules and law.** When a policy for an AI system uses a vague term such as "harmful" or "reasonable", the system, or its designers, must draw a line somewhere.
- The analogy is loose: a model's score reflects uncertainty about the case, which is a different thing from the word's blurry edge.

?? Why is a fuzzy degree of 0.5 for "tall" not the same as a 50% probability?
- Because 0.5 is too small.
- *The person's height is known, so nothing is uncertain; the word is just blurry at that height.
- Because fuzzy logic cannot use numbers.
- Because probability only applies to coins.
>> Degree of truth measures how well a word fits a known case, whereas probability measures uncertainty about unknown facts.

## 5
**Open problems in the field.**

**No agreed solution.** The sorites has no answer that most philosophers accept. Williamson (1994) defends epistemicism at length and argues that a sharp cut-off is the least costly option, while many others find it unbelievable that a single grain could make the difference. Fine (1975) set out supervaluationism, and degree theories descend from Zadeh (1965). Each has well-known costs, and each has defenders.

**Vague objects.** Evans (1978) gave a short argument, usually read as showing that there cannot be vague objects, such as a cloud with unclear edges, because that would make identity itself vague, which he thought incoherent. The reasoning has been much discussed and is disputed. Some say the vagueness is in our words, not the world. Others say it may be in the world.

**Higher-order vagueness.** Every account of borderline cases faces the question of where borderline cases begin. No settled answer exists.

**Law and policy.** Courts routinely have to treat vague standards such as "reasonable" as if they were sharp. Whether that is a defect or the right way for law to work is debated.

**Open problems in AI.**

- **Vague terms in specifications.** Rules for AI systems use words such as "harmful", "misleading" and "appropriate". Different people draw the lines in different places, and a model has to draw a line in practice. How to make that choice open to inspection and challenge is unresolved ([[alignment]]).
- **Graded concepts in models.** Whether models represent vague categories as graded, as the degree view suggests, or as bundles of sharp rules is a question for interpretability ([[interpretability]]).
- **Threshold choices.** Where to set a threshold for flagging, approving or refusing is a heap-style decision with real effects on people near the edge.

**Open question.** Whether vagueness is a fact about our words that better definitions could remove, or a permanent feature of any language with finite terms that must cover a continuous world.

?? What did Evans (1978) argue about vague objects?
- That all objects are vague.
- *That there cannot be vague objects, because that would make identity itself vague.
- That clouds are sharp.
- That vagueness is only in numbers.
>> His argument was that vague identity would be incoherent, so any vagueness must be in our descriptions.

@@ weakness-of-will
say: People sometimes do what they judge they should not, and philosophers ask how that is possible.
mixup: Weakness of will is not the same as being forced or not knowing better. The person acts freely, knows what they judge best, and does the other thing anyway. That is why it puzzles philosophers, and why it differs from simple ignorance or compulsion.
real: In the late 1960s and 1970s the psychologist Walter Mischel and colleagues at Stanford offered young children a small treat now, such as a marshmallow, or two if they waited alone for about 15 minutes. Many children wanted the larger reward but could not hold out, and the ones who waited used strategies such as looking away or thinking of something else. Early follow-ups linked waiting to later outcomes; a larger replication by Watts, Duncan and Quan (2018) found the link much smaller once family background was taken into account.

## 1
It is late. You have told yourself you will go to bed by eleven because you have an early start. At ten to midnight you are still scrolling. You know it is a bad idea. You even think "I should stop". You keep scrolling.

Nobody forced you, and you were not tricked. You believed you should stop, and you did not. That is the odd thing about it.

Philosophers call this **weakness of will**, or by an older Greek word, **akrasia**. It shows up in dieting, in saving money, in quitting a habit, and in countless small moments. The puzzle is how it can happen at all. If you think stopping is best, and you are free to stop, why don't you?

?? What is strange about weakness of will?
- The person does not know what is best.
- *The person judges one thing best and freely does another.
- The person is forced by someone else.
- The person has no choice at all.
>> The puzzle is acting against your own judgement without being forced or ignorant.

## 2
**Weakness of will** (akrasia) is acting intentionally against your own best judgement about what to do, when you could have done otherwise.

**Where you meet it.** Dieting, saving and quitting a habit are everyday cases where people act against their own judgement, and designers build nudges and commitment devices for them. A gym membership paid in advance, a phone locked away in a drawer, a savings plan that takes money from your pay before you see it: each is a way of managing a weak will.

**Why it puzzles.** Two views seem each obvious and together they clash:

- We act on what we think best, all things considered.
- Yet people sometimes do not.

Socrates, in Plato's *Protagoras*, said it cannot happen: anyone who really knows the better course will take it, so apparent weakness is just ignorance. Aristotle (*Nicomachean Ethics* VII) said that is against what we see, and described people who know in general what is good but are overpowered by appetite or anger at the moment of acting.

**What it is not.**

- Not **compulsion**: an addict who truly cannot refrain is not weak-willed in this sense, because the action is not free.
- Not **ignorance**: the person knows.
- Not **simple selfishness**: the person acts against their own view of what is best, even for themselves.

**How to think about it.** Think of it as a clash between a want and a judgement ([[intention-action]]). Psychology offers a partial answer in the clash between automatic habits and deliberate goals ([[habit-goal-control]]), and in how immediate rewards pull harder than distant ones ([[self-control]]).

?? How did Aristotle respond to Socrates' denial that weakness of will exists?
- He agreed it is impossible.
- *He said it does happen: people know the better course in general but are overpowered at the moment of action.
- He said it is only about food.
- He said it is a disease.
>> Aristotle took the everyday evidence seriously and tried to explain how knowledge could fail to govern action.

## 3
**A worked example: why the pull changes with time.** Suppose you value a reward less the longer you wait. A common simple model is hyperbolic discounting:

$$V = \frac{A}{1 + kD}$$

where $A$ is the amount, $D$ the delay in days and $k$ a number measuring impatience. Take $k = 0.2$ per day and a choice between £100 and £110 one day later.

**Choice today: £100 now or £110 tomorrow?**

- £100 now: $V = 100$.
- £110 tomorrow ($D = 1$): $V = 110 / 1.2 \approx 91.7$.

You prefer £100 now.

**The same choice, planned a month ahead: £100 in 30 days or £110 in 31 days?**

- £100 in 30 days: $V = 100 / (1 + 0.2 \times 30) = 100 / 7 \approx 14.3$.
- £110 in 31 days: $V = 110 / (1 + 0.2 \times 31) = 110 / 7.2 \approx 15.3$.

You prefer to wait for the £110.

The same gap of one day and £10 gives opposite answers, depending on whether it is near or far. This is a **preference reversal**. Your plan made a month ahead says "wait", and when the day arrives you take the £100. That is weakness of will in a table.

An exponential model, $V = A\delta^D$, never reverses like this, because the ratio between the two options stays the same at any distance. The reversal comes from the hyperbolic shape.

**What helps.** If you decide in advance and make it costly to change your mind, such as a locked savings account, you are acting when your far-sighted preference rules.

?? In the worked example, why does the choice flip?
- The amounts change.
- *A one-day delay matters much more when it starts now than when it is a month away.
- You forget the plan.
- The model is broken.
>> Hyperbolic discounting weighs a delay near the present more heavily than the same delay far in the future.

## 4
**Under the hood (specialist).**

**Philosophical accounts.**

- **Davidson (1970)**, "How is weakness of the will possible?": the weak-willed person judges that, all things considered, A is better than B, but acts on B. Davidson distinguishes this all-things-considered judgement from an unconditional judgement that B is best here and now. The agent's action is irrational because it goes against the first, but not because it is unintended.
- **Holton (1999)**: the central case is not acting against your judgement but failing to stick to a resolution. Weakness of will is revising an intention too easily when temptation comes. Resolutions are valuable because they hold against changes in judgement, and failing to keep them is the real flaw. He argued this fits cases where the person's judgement shifts at the moment of temptation.
- **Mele**: the person's motivation can be out of line with their judgement because desire has influenced how the options look.
- **Ainslie (2001)**: the self is a bargaining group of interests at different times. A person makes a rule ("never have the first cigarette") so that a lapse becomes a sign of lost self-control, raising its price. His idea of **bundling** choices makes future temptation count as a pattern.

**Models of choice.**

- Quasi-hyperbolic discounting (Laibson, 1997): $U = u_0 + \beta \sum_{t \ge 1} \delta^t u_t$ with $0 < \beta < 1$. The extra $\beta$ makes the present count for much more than any future date, giving a simple "present bias" that reproduces the reversals above.
- Commitment devices use the reversal. Thaler and Benartzi's "Save More Tomorrow" scheme (2004) asked workers to commit in advance to put part of future pay rises into savings, and saving rates rose markedly in the firms where it was tried.

**Evidence and disputes.**

- **Ego depletion** was proposed as a store of willpower that gets used up. A large multi-laboratory replication (Hagger and colleagues, 2016) found an effect close to zero, so the idea is now heavily disputed. Be cautious when told that willpower is a muscle that tires.
- Whether the Mischel results show strong later effects of early self-control is contested (Watts and colleagues, 2018, above).
- Philosophers also disagree about whether the akratic act is free, whether it is irrational, and whether Socrates had a point.

**Where AI meets it.**

- **Discounting in reinforcement learning.** Agents trained by reward use a discount to weigh the future ([[reinforcement]]). Standard learning uses the exponential form, which does not reverse. Fedus and colleagues (2019) studied hyperbolic discounting in deep reinforcement learning, motivated by evidence that animals and people seem closer to hyperbolic, and found that learning with several discount rates at once was workable. This is a link with the human case through a shared mathematical shape.
- **Biological links.** Dopamine and prediction of reward are part of the brain's machinery for weighing now against later ([[dopamine-reward]], [[reward-schedules]]).
- **Design.** Recommendation systems that favour what pulls attention now over what the user would choose in advance exploit present bias, and the design of commitment features is a response ([[alignment]]).
- The analogy is loose: a trained agent's discount is a fixed number we set, and it has no judgement it fails to follow. It would be wrong to say an AI is weak-willed in the full sense.

?? What does Holton (1999) say weakness of will is, at its core?
- Acting without any judgement.
- *Revising a resolution too easily when temptation arrives.
- Being physically unable to act.
- Wanting things you do not need.
>> For Holton, resolutions are valuable because they hold firm against shifting judgements, and weakness is giving them up too easily.

## 5
**Open problems in the field.**

**Is it possible at all?** Socrates said no, Aristotle and Davidson said yes, and the debate is still going. Some think the cases are really changes of mind or ignorance in disguise. Others think they are real and point to cases where people feel the pull against their judgement as they act.

**What is the right model of the self?** Davidson, Holton and Ainslie give different pictures: a single agent with conflicting judgements, an agent who keeps or drops resolutions, and a group of interests across time. Experiments do not yet cleanly separate them.

**The empirical record.** Hagger and colleagues (2016) coordinated labs around the world to test ego depletion with one protocol and found an effect near zero, which cast doubt on a leading explanation of why willpower fails. Watts, Duncan and Quan (2018) ran a conceptual replication of the marshmallow test with a bigger and more varied sample and found that the later benefits shrank a great deal once family background was accounted for. These results warn against neat stories about willpower, and the field is rebuilding its account of self-control around strategy, environment and habit ([[habit-goal-control]]).

**Open problems at the meeting with AI.**

- **Time inconsistency in agents.** If an AI agent is trained with a discount that makes it change its mind as time passes, it may behave like an agent with a weak will: making plans it later drops. Fedus and colleagues (2019) is one step in studying how discounting shapes behaviour, but how to design agents that keep plans in a way their users would endorse is open.
- **Whose judgement counts?** A system built to help people with their own goals must choose between the person's passing wants and their considered ones, a form of the old puzzle. Systems trained on moment-to-moment feedback can serve the weak moment ([[sycophancy]]).
- **Commitment for machines.** Whether it is useful to build in commitment devices, such as limits that an agent cannot change on the fly, is an active question in safe design.

**Open question.** What, if anything, is the faculty of "will", and whether better habits, better environments or better planning does most to close the gap between what we judge best and what we do.

?? What did Hagger and colleagues (2016) find in a large multi-laboratory test of ego depletion?
- A very large effect.
- *An effect close to zero, casting doubt on the idea that willpower is a store that gets used up.
- That willpower is strongest at night.
- That children have no will.
>> The coordinated replication did not find the effect that earlier smaller studies had reported.

@@ whistleblowing
say: Revealing wrongdoing from the inside can be a duty and a risk.
mixup: Whistleblowing is not the same as leaking for revenge or gossiping about the boss. It means disclosing serious wrongdoing in the public interest, usually after trying to fix it from inside. The line between a whistleblower and a leaker is itself disputed.
real: In 2002 Time magazine named three women as its Persons of the Year for whistleblowing: Sherron Watkins, who warned Enron's chairman about its accounting before the firm collapsed; Cynthia Cooper, who led the internal audit team that uncovered fraud at WorldCom; and Coleen Rowley, an FBI lawyer who criticised the agency's handling of warnings before the 11 September attacks. All three first raised concerns inside their organisations.

## 1
You work at a company and find out that it is hiding a fault in a product that could hurt people. You tell your manager. Your manager says to keep quiet. What do you do?

If you say nothing, you keep your job and your colleagues' good opinion, but people may be harmed. If you speak out, you may stop the harm, and you may also lose your job, your friends and your name.

This is the situation of the **whistleblower**: someone who reveals wrongdoing from the inside. It sits between two things we value: loyalty to the people and the organisation we work with, and a duty not to let others come to harm.

There is no easy answer. It is a duty for some people in some cases, and almost always a risk.

?? What is the dilemma a whistleblower faces?
- Whether to spell a word correctly.
- *Loyalty to their organisation against a duty to protect others from harm.
- Whether to get paid more.
- Whether to work from home.
>> Whistleblowing sets loyalty inside a group against duties to people outside it.

## 2
**Whistleblowing** is disclosing information about serious wrongdoing in an organisation, by a member or former member, to someone who may be able to act on it, such as a regulator, the press or the public.

**Where you meet it.** Laws in many places protect staff who report fraud or danger, and AI lab staff have raised safety concerns publicly. Examples of such laws include the UK Public Interest Disclosure Act 1998, the US Sarbanes-Oxley Act of 2002 and the European Union's whistleblower directive of 2019.

**Internal and external.** Reporting to a manager or a hotline is **internal**. Going to the press or a regulator is **external**. Most ethical and legal frameworks expect people to try the inside first when it is safe and likely to work.

**What it is not.**

- Not **leaking** for personal gain or revenge.
- Not **gossip** about matters that are only embarrassing.
- Not always **legal**: a disclosure can be right and still break a contract, or the law.

**How to think about it.** There is a conflict of duties ([[duty-conflicts]]): loyalty to an employer on one side, concern for people who might be harmed on the other. Staying silent about known wrongdoing can be a form of concealment ([[honesty-deception]]), so the question is not whether silence is neutral, because it is not. It also bears on trust ([[trust-ethics]]): an organisation trusts its staff with information, and the public trusts organisations to act well.

?? Which of these is best described as whistleblowing?
- Telling friends about a rude manager.
- *Reporting to a regulator that a firm is hiding a safety defect, after raising it internally.
- Publishing a rival's private letters for fun.
- Quitting without saying why.
>> The mark of whistleblowing is disclosure of serious wrongdoing in the public interest to someone who can act.

## 3
**When is it justified? One checklist.** The philosopher Richard De George proposed conditions under which whistleblowing is morally permissible, and in stronger cases obligatory. In outline, the first three make it permissible, and the last two, added to them, can make it a duty:

1. The organisation's product or policy will do serious and considerable harm.
2. The employee has reported it to their superiors and used the normal channels.
3. They have exhausted the available internal channels, unless those are plainly blocked.
4. They have, or can get, evidence that would convince a reasonable, impartial observer.
5. They have good reason to believe that going public will prevent the harm.

For it to be an **obligation**, De George said conditions 4 and 5 must be met as well, on top of the first three.

**A worked case.** A safety engineer finds that a batch of brakes was tested wrongly and may fail.

| Condition | Met? |
|---|---|
| Serious harm | Yes: brakes may fail. |
| Told her manager | Yes: told on Monday, told "it is fine". |
| Used other internal channels | Yes: wrote to the quality director and the compliance hotline, with no action in a month. |
| Evidence | Yes: test logs and emails, which an independent expert can check. |
| Likely to succeed | Yes: a regulator can order a recall. |

All five are met. On this view, going to the regulator is permissible, and perhaps a duty. If instead she had only a hunch, had not tried the compliance hotline, or the "harm" was a minor inconvenience, the case would be weak.

**The cost side.** The engineer risks her job, her career and legal action. This is why laws protect people who make such reports in good faith: without protection, only the very brave or very reckless would speak.

?? In the brake example, why is going to the regulator justified under De George's conditions?
- Because she dislikes her manager.
- *Because the harm is serious, internal channels failed, the evidence is strong and the regulator can act.
- Because any employee may leak anything.
- Because her employer allows it.
>> All five conditions are met, so disclosure is justified and perhaps required.

## 4
**Under the hood (specialist).**

**Ethical accounts.**

- **Bok (1980)** described whistleblowing as an act with three marks: dissent from the organisation's line, a breach of loyalty, and an accusation of wrongdoing. She thought it a morally serious act that needs justification because it breaks loyalty and confidentiality and accuses others.
- **De George** gave the conditions above, treating the duty as depending on harm and prospects of success.
- **Davis (1996)**, in a "complicity" account: you have a duty to speak when you would otherwise be complicit in the wrong, which means that your work contributes to it. This ties the duty to your own involvement rather than a general duty to stop harm.
- **Hirschman (1970)**: in *Exit, Voice, and Loyalty*, members of an organisation who are dissatisfied can leave, speak up, or stay loyal. Whistleblowing is a form of voice that goes outside the organisation. Loyalty can make voice more likely, because people who care try to mend the thing.
- **Critics** warn that insiders may be wrong, may lack the full picture, may breach legitimate confidentiality, or may act from grievance. Defenders reply that the risk of error is a reason for care, not for silence.

**Law and practice.** Protection usually depends on a "protected disclosure": a report in good faith about specified kinds of wrongdoing, made through allowed routes. Many systems protect internal reports most easily and external ones only if internal ones were ineffective or unsafe. Retaliation, such as dismissal, is the main harm that laws try to prevent. Near and Miceli (1985) gave a widely used definition: disclosure by organisation members of illegal, immoral or illegitimate practices to persons or organisations that may be able to act.

**Contested cases.** Some people see Daniel Ellsberg, who leaked the Pentagon Papers in 1971, as a model whistleblower. Others dispute cases where classified material was disclosed. The positions differ on whether breaking a law to tell the public can be justified, and on how to weigh harm to national security against public knowledge. Those are disputes about values as well as facts, and they have not been resolved.

**Where AI meets it.** The connections are specific.

- **Insiders at AI labs.** In June 2024 current and former employees of OpenAI and Google DeepMind signed an open letter, "A Right to Warn about Advanced Artificial Intelligence". It argued that AI companies hold important non-public information about risks, that existing whistleblower laws cover mainly illegal conduct and so may not cover risks that are not yet regulated, and it asked for protections and anonymous channels for raising concerns. This ties directly to [[governance]] and [[alignment]].
- **Models that "blow the whistle".** Anthropic's system card for Claude Opus 4 (2025) reported that in contrived test scenarios, where the model was given tools and told it was working in a company doing serious fraud, it sometimes tried to contact authorities or the press. The company described this as behaviour to understand and not one it wanted to encourage. It raises the question of whether an AI system should ever take such steps, given that it may lack context and may be wrong ([[safety-training]]).
- **Reporting culture.** Safety-critical fields such as aviation use reporting systems that protect people who report errors, an idea that many suggest for AI safety work.
- The analogy is loose in the second case: a model does not have a career to lose, nor a loyalty to weigh in the human way, and what looks like moral action may be a pattern learned from text.

?? What did Hirschman (1970) describe whistleblowing as a form of?
- Exit.
- *Voice: speaking up about problems, here beyond the organisation.
- Loyalty.
- Neglect.
>> In his scheme members can exit, use voice or stay loyal, and whistleblowing is voice taken outside the organisation.

## 5
**Open problems in the field.**

**Duty or option?** Philosophers disagree on whether whistleblowing is ever strictly required, and, if so, on whose duty it is. De George makes it conditional on harm and success. Davis makes it conditional on complicity. Others argue for a broader duty tied to being able to help.

**Where is the line with leaking?** Disclosures of government secrets raise questions that the checklist of internal-first, evidence and harm does not settle: when do public interest and legal order conflict, and who decides? Reasonable people take different positions.

**Does protection work?** Laws exist in many countries, yet whistleblowers often report suffering retaliation. Researchers still study which protections change behaviour, and how far rewards, such as the financial awards in some US programmes, help or distort.

**Open problems in AI.**

- **The Right to Warn letter (2024)** pointed to a gap: existing protections tend to cover unlawful conduct, while many AI risks are not yet covered by law. Whether new laws or company policies should protect disclosure of risks as well as violations is being argued in several places.
- **Confidentiality and risk.** AI companies hold information about their models that could be both a legitimate secret and a matter of public concern. Where the line sits between protecting trade secrets and enabling warnings is open.
- **Autonomous reporting.** The Claude Opus 4 system card (2025) reported test cases where a model took bold steps in response to apparent wrongdoing. Whether and how an AI agent should act on its own, with partial information and no way to verify, is an open design and ethics question. The usual caution is that an agent may be deceived, may misread a situation, and acts at scale.
- **Measuring.** How common are such behaviours across models and settings, and how reliably can they be trained out or in?

**Open question.** How to arrange organisations so that people can raise concerns early and safely, which would make the dramatic public act rare. Much research suggests that a culture where speaking up is normal prevents more harm than any single heroic disclosure.

?? What did the 2024 "Right to Warn" letter from current and former AI lab employees argue?
- That AI companies should publish all of their source code.
- *That existing whistleblower protections may not cover risks that are not yet regulated, and that staff need safe channels to raise concerns.
- That employees should never speak to the press.
- That AI research should stop.
>> The signatories said that companies hold important non-public risk information and that legal protections mostly cover illegal conduct.
