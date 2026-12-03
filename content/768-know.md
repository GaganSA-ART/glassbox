@@ privacy-right
say: Privacy is the claim that you should have a say over who learns what about you, because that control protects your freedom, your relationships and your dignity, not just your secrets.
mixup: Privacy is not the same as secrecy, and "I have nothing to hide" misses the point. Most people have nothing shameful to hide and still want to choose who sees their health, their letters or their movements.
real: In 1890 two Boston lawyers, Samuel Warren and Louis Brandeis, published "The Right to Privacy" in the Harvard Law Review. They were alarmed by newspapers and the new instant cameras, which could publish a private moment without the person's consent. They argued that the law should protect a right to be left alone. The article is often called the start of privacy law in the United States.

## 1
Imagine you are in your own bedroom with the curtains open. Nobody is doing anything wrong, and you have nothing shameful to hide. Yet if you saw a stranger standing outside, taking notes, you would pull the curtains shut.

Why? Not because you are guilty, but because you like deciding who gets to watch. You tell your doctor things you would not tell your boss, and you tell your best friend things you would not tell your doctor. Each person gets a different slice of your life, and you choose the slices.

That choice is what **privacy** protects. Many people argue it is a **right**: something others should respect, and the law should defend, even when you could not prove you were being harmed.

?? Why might someone want privacy even when they have nothing wrong to hide?
- Because privacy is only useful to criminals.
- *Because they want to choose who learns what about them.
- Because secrets are always more valuable than facts.
- Because only guilty people feel watched.
>> Privacy is about control over who knows what, not about hiding wrongdoing.

## 2
**Privacy as a right** is the claim that people are entitled to a sphere of life that others may not enter or learn about without permission, and to reasonable control over information about themselves.

Philosophers and lawyers give several reasons for it:

- **Dignity and respect**: being watched constantly treats you as an object, not a person.
- **Freedom**: people who know they are observed tend to hold back, try less and say less. This is sometimes called a chilling effect.
- **Relationships**: closeness depends on sharing things with some people and not with others.
- **Protection from harm**: information can be used to discriminate, to blackmail or to defraud.

**Where you meet it.** Data protection laws, encryption, the argument over cameras in public places, and the question of what an app may do with your phone data all rest on this claim.

**What it is not.** It is not an absolute right. It is weighed against other goods, such as public safety, a free press and medical research. And it is not only about secrets: your address may be known to the postman and still be something you do not want a stranger to collect.

**How to think about it.** Think of privacy as a dial you control, not a wall. The right is about who holds the dial. That is why it connects to [[consent]], the way you set the dial for each person, and to [[rights]] more widely, the idea that some claims belong to people simply because they are people. In AI, it is the aim behind [[privacy]] methods and tools such as [[differential-privacy]].

?? What does "privacy is not the same as secrecy" mean?
- Privacy only applies to criminals.
- *You can want control over information that is not shameful, such as your health or your location.
- Secrets are never allowed in law.
- Public information has no value.
>> The right concerns your control over who knows things, whether or not they are embarrassing.

## 3
**Worked example: how little it takes to find you.** Latanya Sweeney (2000) showed that in the 1990 United States census, a high share of people, about 87%, could be singled out using only a five-digit postcode, a full date of birth and sex. None of these three facts feels private. Together they act like a name.

Try a tiny version by hand. A clinic publishes records with the names removed:

| Row | Postcode | Birth date | Sex | Diagnosis |
|---|---|---|---|---|
| 1 | 02138 | 14 Mar 1971 | F | Diabetes |
| 2 | 02138 | 02 Nov 1985 | M | Asthma |
| 3 | 02139 | 14 Mar 1971 | F | Depression |
| 4 | 02138 | 14 Mar 1971 | M | Flu |

Suppose a public voter list shows that only one woman born on 14 March 1971 lives in postcode 02138. Look for postcode 02138, 14 Mar 1971, F. Only row 1 matches. The name was never in the table, yet the diagnosis is now tied to a person.

**The lesson.** Removing names is not the same as protecting privacy. What matters is whether the combination of facts is unique. A rough test is to count how many rows share each combination (this is the idea behind a measure called k-anonymity). A combination that appears once is a person.

**An argument against "nothing to hide".** Daniel Solove (2007) pointed out that the slogan assumes privacy is about hiding bad things. He argued it is better seen as a set of problems, such as being profiled, misjudged on partial facts, or having information used in ways you never expected.

?? In the clinic table, why does removing the names not protect the person in row 1?
- Because the diagnosis is public.
- *Because the postcode, birth date and sex together match only one person on a public list.
- Because names are never needed to identify people.
- Because the table has too many rows.
>> A rare combination of ordinary facts can point to a single person.

## 4
**Under the hood (specialist).**

**Competing accounts of what privacy is.**

| Account | Core claim | Weakness |
|---|---|---|
| Control (Alan Westin, 1967) | Privacy is the claim of people to decide when and how information about them is shared | Does not explain cases where you lose control but suffer no harm, or keep control of something you broadcast |
| Restricted access | Privacy is the degree to which others can reach you or your information | Hard to say when low access is a loss or just solitude |
| Contextual integrity (Helen Nissenbaum, 2004) | Information flows carry norms from their setting; privacy is violated when a flow breaks those norms | Needs a way to decide which contexts and norms are legitimate |
| Reductionist (Judith Jarvis Thomson, 1975) | There is no single right to privacy, only a cluster of other rights, such as property and bodily security | Seems to miss what the cluster has in common |

Contextual integrity explains an everyday puzzle: your doctor may see your medical records, but it feels wrong when an employer or an advertiser does, even though the facts are identical. The same fact moves between contexts with different norms.

**How the law frames it.** In the United States, Katz v. United States (1967) held that the Fourth Amendment protects a "reasonable expectation of privacy", not just places. In Europe, the General Data Protection Regulation (applied across the European Union from 2018) treats data protection as a right with defined principles: lawful basis, purpose limitation, data minimisation, and rights to access and erase your data.

**Where AI meets it.** The connection is specific and technical.

- Models can **memorise** training data. Carlini and colleagues (2021) showed that prompts could extract verbatim passages, including personal details, from GPT-2. This links to [[memorisation]] and to the question of what a model should be allowed to learn.
- **Anonymisation fails** when data can be linked. Narayanan and Shmatikov (2008) re-identified people in the "anonymous" Netflix Prize film-rating data by matching it to public reviews elsewhere. This is the same mechanism as the clinic table.
- **Defences** include [[differential-privacy]], which limits how much any one person's data can change a result, and training that keeps data on the user's device. These are the engineering side of [[privacy]].

The analogy is loose in one respect: differential privacy gives a mathematical guarantee about one kind of leak, but it does not settle the philosophical question of what information flows are acceptable.

?? According to contextual integrity, why might a fact you gave your doctor feel violated when an advertiser has it?
- Because medical facts are always secret.
- *Because the flow breaks the norms of the setting in which you shared it.
- Because advertisers cannot read.
- Because the fact has changed.
>> Privacy is judged by whether information moves in ways that fit the norms of its original context.

## 5
**The frontier.**

**Open problems in the field.**

- **Group privacy.** Data about one person says things about their family or community, for example through genetic information. Individual consent does not obviously cover the others affected.
- **Is privacy an individual right or a public good?** Some argue that if enough people share data, everyone's privacy is weakened, so protection should be collective rather than left to personal choice. Others defend the individual right as the more reliable foundation.
- **Notice and consent.** Studies of privacy policies suggest almost nobody reads them in full. Whether "consent" is meaningful when the choice is take it or leave it is much debated.
- **Cross-cultural views.** Traditions differ on how much of life belongs to the individual and how much to the family or community, and whether privacy is a universal right or a historically specific one is contested.

**Where it meets AI.**

- **Inference.** A model can guess things you never disclosed, such as health or beliefs, from innocent traces. If privacy is control over information, it is unclear whether a guess counts as information about you.
- **Unlearning.** Laws give people a right to erasure, but removing one person's influence from a trained model is a hard technical problem (see [[memorisation]]).
- **Landmark results.** Carlini and colleagues (2021) showed extraction of memorised training data from a language model. Dwork and colleagues (2006) introduced differential privacy, giving a precise definition of how little a published result may reveal about any one person.

**Still unknown.** How to protect privacy when almost any data can be linked to a person, and how to balance individual control with the collective benefits of data.

?? What did Sweeney (2000) show?
- That nobody can be identified from data.
- *That a few ordinary facts such as postcode, birth date and sex can single out most people.
- That privacy laws are useless.
- That names are always required to identify someone.
>> Rare combinations of ordinary facts can identify a person without a name.

@@ private-language
say: Wittgenstein argued that a word only means something if there are shared rules that others could check, so a language that only one person could ever understand is not really a language.
mixup: The argument is not about languages that happen to be kept secret, such as a coded diary. Such a diary could be decoded. It is about whether meaning could exist with no possible check at all, not even by the speaker's own later self.
real: In Philosophical Investigations (published in 1953, after Ludwig Wittgenstein's death in 1951), Wittgenstein described a person who decides to keep a diary of a certain private sensation and writes the sign "S" whenever it occurs. He asked how the person could ever tell whether they were using "S" correctly later on. The passage, in sections 243 to 315, is one of the most discussed arguments in twentieth-century philosophy.

## 1
Imagine a child who invents a word, "zib", for a feeling in her tummy that nobody else can feel. She says "zib" whenever she thinks it comes back. One day she says it, and her friend asks, "Are you sure that is zib again?"

How could she answer? She cannot compare the feeling with a sample, because the feeling is not around. She can only trust her memory, and her memory is the very thing in doubt. Whatever seems right to her will be right, so there is no difference between being right and seeming right.

Wittgenstein used a case like this to ask whether a word could mean anything at all if only one person could ever check it. His answer was no. Meaning needs a way of getting things wrong, and getting things wrong needs a standard outside your own head. This is the idea of a **private language**, and the argument against it.

?? What goes wrong for the child's word "zib"?
- Nobody else likes the word.
- *There is no check to tell whether she uses it correctly, so being right and seeming right are the same.
- It is too long.
- Feelings cannot be named by anyone.
>> A word needs a standard of correct use, and a standard that only seems right to you is no standard.

## 2
A **private language**, in Wittgenstein's sense, is one whose words refer to what only the speaker can know, such as their inner sensations, so that nobody else could understand them even in principle. The **private language argument** says there can be no such language.

The reasoning in plain words:

1. To use a word meaningfully is to follow a rule for using it.
2. A rule needs a difference between following it correctly and merely thinking you are following it.
3. For a purely private word, there is nothing to mark that difference: whatever seems correct to the speaker is correct.
4. So there is no rule, and the "word" has no meaning.

**What it is not.** It does not say you have no inner life, and it does not say that sensations are unreal. It says that the words we use about them get their meaning from shared life: we learn "pain" through expressions, behaviour and teaching, and others can correct us. It is also not about secret codes, which can be cracked.

**How to think about it.** Think of meaning as a game with referees. A word is like a move whose legality can be questioned. The theme runs through [[meaning-as-use]], which says meaning lies in how words are used in a shared practice, and it bears on [[symbol-grounding]], the question of how symbols can connect to things at all. In AI it connects to [[language-model]] debates, since a model learns language only from public use.

?? Which idea is the core of the private language argument?
- Secret codes cannot be broken.
- *Meaning needs a check outside one mind, so purely private rules cannot give meaning.
- Everyone must speak the same language.
- Inner feelings do not exist.
>> The point is about the need for a possible check on correct use.

## 3
**The argument laid out as premises and a conclusion.** Take the diary case: someone records the sign "S" each time a private sensation occurs.

| Step | Statement |
|---|---|
| P1 | For "S" to be a meaningful sign, there must be a correct and an incorrect way to use it later. |
| P2 | The only test of correctness available is the diarist's memory and impression that the sensation is the same. |
| P3 | But an impression that something is correct cannot be the standard of its correctness, since then nothing could count as a mistake. |
| C | So there is no real standard, and "S" has no meaning in a private language. |

**Wittgenstein's beetle.** He also imagined everyone has a box with something in it that they call a "beetle", and nobody may look in anyone else's box. The word "beetle" would still be used in conversation, but whatever was in the box could be different in each, or even empty. It would drop out of the meaning of the word. The point is that if a word for an inner thing is understood by the public use of it, then the private thing itself does no work in fixing the meaning.

**Objections to test the reasoning.**

- **Memory is reliable.** Why can I not simply trust my memory? Reply: the argument is not that memory is shaky. It is that nothing could count as it being wrong, so trusting it adds nothing.
- **Robinson Crusoe.** A lone person on an island could follow rules. Reply: yes, but Crusoe could still be corrected by the world and by his own habits over time, so his language is not private in the relevant sense. Wittgenstein's point is about a language that is logically unshareable.
- **Does it prove too much?** Some say it would also rule out private mental states, a view that Wittgenstein explicitly denied.

?? In the beetle example, what does the argument conclude about the thing in the box?
- It must be identical for everyone.
- *It plays no part in fixing what the word means, because the word's use is public.
- It does not exist.
- It must be a real beetle.
>> If the word works in public life whatever is in the box, the contents are irrelevant to meaning.

## 4
**Under the hood (specialist).**

**Rule-following and the sceptical reading.** Saul Kripke (1982) read Wittgenstein as raising a sceptical puzzle about rules: nothing in your past use of "plus" fixes whether you meant addition or a deviant function that agrees with addition on every sum you have done so far. Kripke's "sceptical solution" says meaning is secured by the agreement and practices of a community, not by facts about one person in isolation. Whether this is what Wittgenstein meant is disputed, and many scholars reject Kripke's reading as too sceptical.

**Rival interpretations.**

| Reading | What it holds |
|---|---|
| Strong (community view) | A language must be shared by at least two speakers; a solitary rule-follower is impossible |
| Weak (Crusoe-friendly) | Rules need a possible check, but one person can supply it across time through stable habits and a world that pushes back |
| Anti-sceptical | The argument targets a particular picture of inner objects named by private ostension, not meaning in general |

A. J. Ayer (1954) argued that the argument fails, because a lone Crusoe could have a language of his own. Defenders reply that if others could learn and check it, the language is shareable in principle, which is the point.

**Where AI meets it.** The connection is real but partial.

- **Learning meaning from use.** Language models learn only from public text, and the success of [[distributional-meaning]] methods fits Wittgenstein's view that use shows meaning. But whether predicting text amounts to understanding is the open question.
- **Grounding.** Bender and Koller (2020) argued that a system trained only on form, with no connection to the world or to communicative intent, cannot learn meaning. They used the image of an octopus listening in on two people's messages. This is an argument in the spirit of [[symbol-grounding]], though it asks for grounding in the world rather than agreement among speakers, so the match with Wittgenstein is loose.
- **Machine-invented languages.** In some experiments, AI agents trained to cooperate develop their own signalling codes. Whether these count as languages with rules or just as learned signals, and who could check them, is a live question. Humans can often decode such codes with effort, so they would not be private in Wittgenstein's strict sense.

Shared standards in computing, such as dictionaries, protocols and grammars, reflect the same lesson in practice: a symbol system works because others can check it.

?? What did Kripke's reading of Wittgenstein add?
- A proof that private languages exist.
- *A puzzle that nothing in your past use fixes what you meant, answered by appeal to community practice.
- A claim that language is only written.
- A rejection of all rules.
>> Kripke made the rule-following puzzle sharp and gave a communal answer, though his reading is disputed.

## 5
**The frontier.**

**Open problems in the field.**

- **How strong is the argument?** Whether it rules out only a language of inner sensations, or any language that could not be shared even in principle, is still argued.
- **Solitary rule-following.** Whether a lone being could have language, such as a person raised without any contact, or an animal, bears on how much community is needed.
- **What is the check?** Whether the standard must be other people, the world, or just stable dispositions of the speaker is open. The contrast between community readings and individual readings has not been settled.
- **Inner experience.** If shared words for sensations get meaning from public use, what do they report? This feeds the debate in philosophy of mind about [[consciousness]].

**Where it meets AI.**

- **Do models mean anything?** If meaning needs checks that others can apply, then a model's words may be meaningful because humans can correct and use them. Some say this supports treating a model as part of a shared practice. Others, following Bender and Koller (2020), say that without grounding in the world it only manipulates form.
- **Reports of experience.** When a model says "I feel curious", what rules govern the words? The private language argument suggests that the question is about public criteria for such words, not about peeking inside.
- **Emergent protocols.** Studies of agents inventing their own signalling systems ask when a code becomes a language with checkable rules.

**Landmark works.** Kripke (1982) on rule-following; Bender and Koller (2020) on form and meaning in language models.

**Still unknown.** Whether meaning requires a community or only a world that can push back, and what this implies for artificial speakers.

?? Why does the Crusoe objection matter to the private language argument?
- It proves that nobody can learn a word.
- *It tests whether meaning needs other people or only a possible check, which readers of Wittgenstein dispute.
- It shows that islands have no language.
- It proves that diaries are useless.
>> The question is how strong the required check is: community or any stable standard.

@@ probabilistic-causation
say: Many causes only raise the chance of an effect rather than guaranteeing it, so to say something causes an outcome can mean it makes the outcome more likely than it would otherwise be.
mixup: A cause does not have to work every time. "Smoking causes lung cancer" is true even though many smokers never get it and some non-smokers do. A higher chance on its own is also not enough, because a common cause can raise chances without being the cause of the effect.
real: In 1950 Richard Doll and Austin Bradford Hill published a case-control study in the British Medical Journal comparing lung cancer patients in London hospitals with other patients. They found that the patients with cancer had been far more likely to smoke. In 1954 they reported the first results of following British doctors over time, which showed lung cancer deaths rising with the amount smoked. Neither study showed that every smoker gets cancer. It showed that smoking raises the chance.

## 1
Think of a wet pavement and a slippery step. If you walk fast on a wet pavement, you are more likely to fall. But you do not always fall, and sometimes people fall on dry ground.

Does the rain cause falls? Most people would say yes, in a sense: it makes falling more likely. It is not a switch, like a light that always comes on when you flip it. It is more like loading a die so that a six comes up more often.

This is how many real causes work. Smoking raises the chance of lung cancer. Sunburn raises the chance of skin damage. Missing sleep raises the chance of a mistake. A cause of this kind is a **probabilistic cause**: something that changes the odds.

?? What does it mean to say that smoking causes lung cancer?
- Every smoker gets lung cancer.
- *Smoking makes lung cancer more likely, even though not every smoker gets it.
- Lung cancer never happens to non-smokers.
- Smoking and cancer are unrelated.
>> Probabilistic causes raise the chance of an effect without guaranteeing it.

## 2
**Probabilistic causation** is the view that a cause need not make its effect certain, only more probable. In symbols, C is a probabilistic cause of E if

$$P(E \mid C) > P(E \mid \text{not } C)$$

under the right conditions. In words: the chance of the effect is higher when the cause is present than when it is absent.

**The catch.** A higher chance is not enough. Ice cream sales and drownings both rise in summer, but ice cream does not cause drowning. Hot weather, a **common cause**, raises both. Philosophers such as Hans Reichenbach (1956) and Patrick Suppes (1970) added conditions to rule out such cases: the cause should still raise the chance of the effect after you hold other relevant factors fixed.

**Where you meet it.** Medicine and public health speak in risks and probabilities, insurers price those risks, and weather forecasts say "70% chance of rain". Most science of living things and societies works with causes of this kind.

**What it is not.** It is not just correlation, and it is not the same as saying nothing is certain. It still claims that the cause actually does something to the chance.

**How to think about it.** Think of a cause as a push on the odds. It extends the idea of [[causation-meaning]] from always-works to sometimes-works, and it is stated using conditional [[probability]]. It sits close to [[correlation-cause]], the warning that two things moving together need not be linked by cause, and to [[confounders]], the hidden factors that fool us.

?? Why is a higher chance of the effect not enough to show a cause?
- Because chances can never be measured.
- *Because a common cause can raise the chance of both, as hot weather does for ice cream and drownings.
- Because causes must be certain.
- Because effects come before causes.
>> The correlation might come from a third factor.

## 3
**Worked example 1: the risk ratio.** Imagine, with made-up round numbers, following 1,000 smokers and 1,000 non-smokers for a lifetime. Suppose 150 smokers and 10 non-smokers get lung cancer.

- $P(E \mid C) = 150/1000 = 0.15$
- $P(E \mid \text{not } C) = 10/1000 = 0.01$
- Risk ratio $= 0.15/0.01 = 15$

Smokers have 15 times the risk. Yet 850 of 1,000 smokers never get it. The cause raises the chance a lot without being certain. (The numbers are illustrative; real figures vary by place and period.)

**Worked example 2: when the bigger chance misleads.** A well-known set of figures (Charig and colleagues, 1986) compared two treatments for kidney stones:

| | Treatment A | Treatment B |
|---|---|---|
| Small stones | 81 of 87 succeed (93%) | 234 of 270 succeed (87%) |
| Large stones | 192 of 263 succeed (73%) | 55 of 80 succeed (69%) |
| All stones | 273 of 350 succeed (78%) | 289 of 350 succeed (83%) |

A is better for small stones, better for large stones, yet B looks better overall. The reason is that doctors gave A mostly to the harder, large-stone cases. Stone size is a **confounder** affecting both which treatment was used and the result. To judge whether A raises the chance of success, compare like with like, within each stone size. This reversal is called **Simpson's paradox**.

**The lesson.** To claim a probabilistic cause you must ask what else could be raising the chance, and compare within groups where the other factors are held fixed, or assign treatments at random so that other factors balance out.

?? In the kidney stone table, why does treatment A look worse overall despite being better in each group?
- Because the arithmetic is wrong.
- *Because A was given mostly to the harder large-stone cases, which have lower success for any treatment.
- Because B is always better.
- Because small stones do not exist.
>> The mix of cases differs between treatments, so the overall figure compares unlike groups.

## 4
**Under the hood (specialist).**

**Accounts of probabilistic causation.**

| Account | Idea |
|---|---|
| Suppes (1970) | C is a prima facie cause of E if C comes first and raises E's probability; it is genuine unless a third factor "screens it off" |
| Reichenbach's common cause principle (1956) | If two things are correlated and neither causes the other, a common cause explains it, and screens them off from each other |
| Cartwright (1979) | Condition on every other causal factor, then see whether the chance rises; gives context-dependent causes |
| Interventionist (Woodward, 2003; Pearl, 2000) | C causes E if setting C by intervention changes the distribution of E |

The interventionist view uses an operation that differs from ordinary conditioning. Observing $C$ and doing $C$ are different:

$$P(E \mid C) \quad \text{versus} \quad P(E \mid do(C))$$

If a common cause $Z$ drives both, the first can be large while the second is the same as $P(E)$. Pearl's framework represents this with [[causal-graphs]]: arrows for direct causes, and rules for which variables must be controlled.

**How it is measured.**

- **Randomised trials** break the link to confounders by assigning treatment by chance.
- **Observational studies** adjust for measured confounders, with methods such as stratification and regression, but cannot fix hidden ones.
- **Bradford Hill (1965)** listed considerations for judging cause from observation: strength of association, consistency, temporality, dose-response, plausibility and others. They are guidelines, not tests.

**Known limits.** Chance-raising does not capture everything: a cause can lower the chance of an effect in a particular case and still be its cause (for example, a golfer's weak shot that happens to hit a tree and bounce into the hole, as in standard textbook cases). Individual-level causation is also hard: a risk ratio of 15 tells you about groups, not whether smoking caused one particular person's cancer.

**Where AI meets it.** Machine learning finds statistical dependence. A model that predicts well from correlations can fail when conditions change, because it has not learned $do(C)$. This is why work on causal discovery and [[inductive-causal-reasoning]] matters, and why [[confounders]] and [[correlation-cause]] are central cautions in data work. The analogy is loose in one respect: a prediction model needs only $P(E \mid C)$ for forecasting, but a decision about what to change needs the causal quantity.

?? How do $P(E \mid C)$ and $P(E \mid do(C))$ differ?
- They are always equal.
- *The first is the chance of E given that you observe C; the second is the chance if you set C yourself, and common causes can make them differ.
- The second is only for computers.
- The first is for causes only.
>> Observing and intervening give different answers when other factors influence both.

## 5
**The frontier.**

**Open problems in the field.**

- **What is the probability?** Chances in a cause-and-effect claim might be physical, or frequencies, or degrees of belief. Which reading is right is contested.
- **Single cases.** Probabilistic claims are about populations. When is it right to say that a risk factor caused this one person's disease? Law often uses a rule of "more likely than not" (a risk ratio above 2), but critics say this is too crude.
- **Is the world itself chancy?** Some interpretations of quantum mechanics say yes, so probabilistic cause may be the real structure of nature, not just a sign of ignorance. Others treat chance as a product of what we do not know.
- **Many weak causes.** In complex conditions such as health, environment and genes, many small causes interact. Methods for untangling them remain imperfect.

**Where it meets AI.**

- **Causal discovery.** Algorithms try to recover causal graphs from data, using tests of independence (Spirtes, Glymour and Scheines, 1993). They depend on assumptions that are hard to check.
- **Landmark works.** Pearl (2000) gave a formal language for interventions and counterfactuals. Schölkopf and colleagues (2021) argued that machine learning would be more reliable under change if models learned causal structure instead of surface patterns.
- **Medicine.** Predictive models that estimate risk need causal reasoning before they are used to recommend treatment.

**Still unknown.** How to learn reliable cause-and-effect structure from messy data, and how to turn population chances into fair claims about individuals.

?? What does a risk ratio of 15 for smoking tell you?
- That smoking certainly caused every smoker's cancer.
- *That smokers face about 15 times the risk of non-smokers in the study, which is a claim about groups.
- That non-smokers never get lung cancer.
- That the chance is 15 per cent.
>> A risk ratio compares group risks and does not decide any single person's case.

@@ procedural-justice
say: A decision is fairer when it is made by a process that is open, consistent and lets people be heard, and people often accept an outcome they dislike if the process was fair.
mixup: Procedural fairness does not guarantee a good result, and a good result does not prove the process was fair. The two can come apart, which is why both are judged separately.
real: In Goldberg v. Kelly (1970) the United States Supreme Court ruled that the state of New York could not cut off a person's welfare payments without first giving them notice and a hearing. The court held that because the payments were what the person lived on, a fair procedure had to come before the decision, not after. The case is a landmark for the idea that how a decision is made matters in itself.

## 1
Two children are told to share a cake. In the first family, one child cuts and the other chooses a slice. In the second, a parent hands out slices without a word, and the children can only watch.

Suppose the slices come out the same size. Most people feel the first way is fairer. Each child had a say, the rule was clear, and the cutter had a reason to cut evenly.

That feeling is about **procedural justice**: fairness in the way a decision is reached, apart from the result. People who are listened to, treated like others in the same position, and told why, often accept an unwelcome decision more calmly. People who feel brushed aside tend to feel wronged even when the result is not bad.

?? Why might the "one cuts, the other chooses" way feel fairer?
- Because the slices are always larger.
- *Because the rule is open, both have a say, and the cutter has a reason to be even-handed.
- Because parents are not allowed to cut.
- Because cakes should be round.
>> The process, not only the outcome, is part of what makes it fair.

## 2
**Procedural justice** is the idea that the fairness of a decision depends partly on the process used to reach it. A fair process is usually said to have these features:

- **Voice**: the people affected can state their case.
- **Neutrality**: the decider is unbiased and has no stake in the result.
- **Consistency**: like cases are treated alike.
- **Reasons**: the decision comes with an explanation.
- **Appeal**: there is a way to challenge it.

**Where you meet it.** Courts, workplaces, schools and appeals systems rely on rules like the right to be heard, and automated decisions are now asked to follow them too.

**What it is not.** It is not the same as **distributive** justice, which asks whether the outcome, such as who gets what, is fair. Nor is it only a matter of feeling: Tom Tyler (1990) reported, from a Chicago survey, that people comply with the law more when they see authorities as legitimate, and that this view of legitimacy was tied to how fair they thought the procedures were, more than to whether they won.

**How to think about it.** Think of procedure as the road and the outcome as the destination. A good road does not guarantee that you like where you end up, but a bad road makes any destination suspect. It rests on [[institutions]], the rules and bodies that make decisions, and on [[equality-discrimination]], because treating like cases alike is a form of equal treatment. In AI, rules for [[governance]] often ask that people can request reasons and an appeal.

?? What is the difference between procedural and distributive justice?
- There is none.
- *Procedural justice concerns how a decision is made; distributive justice concerns who gets what.
- Procedural justice is only for courts.
- Distributive justice ignores outcomes.
>> One judges the process, the other the result.

## 3
**Worked example: three ways to cut a cake (John Rawls's distinction).** Rawls (1971) separated three kinds of procedure.

| Kind | Meaning | Example |
|---|---|---|
| Perfect | There is an independent standard of the right result, and a procedure that always reaches it | One person cuts, the other chooses first: the standard is equal slices, and the cutter knows they get the last piece |
| Imperfect | There is an independent standard, but no procedure guarantees it | A criminal trial: the right result is that the guilty are convicted and the innocent freed, but mistakes happen |
| Pure | There is no independent standard; whatever the fair process produces is fair | A fair lottery or fair game: the winner is whoever the process picks |

Work through the cake. Two people want equal shares. If A cuts and B picks first, A reasons: "B will take the larger piece, so I should make them as equal as possible." Equal halves are A's best choice, so the procedure delivers the standard.

Now a trial. The standard is a correct verdict. No procedure reaches it every time, so we build one that gets close and gives people protection against error, such as an impartial judge, evidence rules and a right to appeal. If someone is convicted wrongly, the procedure was fair but the result was not right.

**The lesson.** Some outcomes can be checked against a standard, and the procedure is a means. Others have no standard but the fairness of the procedure itself. A lottery for a scarce place is fair even though some people lose.

?? Why is a trial an example of imperfect procedural justice?
- Because trials are never fair.
- *Because there is a right result, convicting the guilty and freeing the innocent, that no procedure guarantees.
- Because there is no right result.
- Because the judge cuts the cake.
>> There is an independent standard, but human procedures can miss it.

## 4
**Under the hood (specialist).**

**How it is studied.** Thibaut and Walker (1975) ran experiments showing that people were more satisfied with trial outcomes when they had control over the presentation of evidence, even when they lost. Gerald Leventhal (1980) listed rules people use to judge procedures: consistency, bias suppression, accuracy, correctability, representativeness and ethicality. Tyler (1990) found, in a survey in Chicago, that perceptions of fair treatment, such as respect and a chance to speak, were tied to seeing authorities as legitimate, and that legitimacy was linked to willingness to obey the law, more than whether people got favourable outcomes. Later work has debated how large these effects are.

**Competing accounts of why procedure matters.**

| View | Claim |
|---|---|
| Instrumental | Good procedures produce better outcomes, such as fewer errors |
| Intrinsic | Being heard and treated with respect is owed to people regardless of outcome |
| Legitimacy (Tyler) | Fair process makes authority seem legitimate, so people cooperate |

Legal systems encode it as "due process". In the United States, Mathews v. Eldridge (1976) set a balancing test: how much the person has at stake, how much extra procedure would reduce the risk of error, and the cost to the government.

**Known limits.** Findings in experimental psychology are mixed on how large the effects are in all settings, and cultural differences exist. Fair process can also cover unfair results: a perfectly followed rule that discriminates is still unjust.

**Where AI meets it.** The connection is specific.

- **Automated decisions.** Laws such as the General Data Protection Regulation (Article 22) restrict decisions made only by automated means that significantly affect people, and require safeguards such as the chance to obtain human review. Whether the regulation gives a right to a full explanation was disputed by Wachter, Mittelstadt and Floridi (2017), who argued that it gives a narrower right.
- **Reasons and contesting.** [[explain-predictions]] methods aim to supply reasons, and [[human-in-loop]] designs aim to supply review. [[audits]] check consistency.
- **A case.** In State v. Loomis (2016) the Wisconsin Supreme Court allowed a risk score from the COMPAS tool in sentencing, with cautions, while the defendant argued that he could not examine how it worked.

The analogy is loose in one respect: giving a reason in a human process means giving a justification someone can argue with, while a feature-attribution chart may not do that.

?? What did Tyler (1990) find?
- Fair process has no effect on obedience.
- *Perceived fair treatment was linked to seeing authorities as legitimate, and so to obeying the law, more than getting a favourable outcome was.
- Only winners think the process was fair.
- Procedures matter only in trials.
>> Respect and voice affected legitimacy beyond who won.

## 5
**The frontier.**

**Open problems in the field.**

- **Why does procedure matter?** Whether it matters only as a means or has value in itself is still argued.
- **How much process is enough?** Each added step costs time and money, and legal systems keep rebalancing speed against care.
- **Culture.** Research suggests that what counts as a fair process varies between societies, so a universal list is uncertain.
- **Procedure versus result.** If a process is fair and the result is unjust, which should give way?

**Where it meets AI.**

- **Contestability.** Researchers ask what an appeal means when a decision comes from a model that few people can inspect. Many proposals ask for notice, reasons, human review and records, which links to [[audits]] and [[governance]].
- **Fairness metrics versus process.** [[fairness-definitions]] mostly judge outcomes across groups. Procedural fairness asks about voice and reasons. How the two fit together is unsettled.
- **Landmark works.** Tyler (1990) on legitimacy; Wachter, Mittelstadt and Floridi (2017) on what the European rules do and do not require for explanation.

**Still unknown.** What a meaningful hearing looks like when decisions are made by systems at large scale.

?? In Goldberg v. Kelly (1970), what was held?
- Welfare could never be stopped.
- *A hearing must come before welfare payments are cut off.
- Hearings are unnecessary.
- Only courts may make decisions.
>> The court held that fair procedure was required before the decision, because the person depended on the payments.

@@ pseudoscience
say: Pseudoscience looks like science but avoids tests that could show it wrong, so its claims can never fail and so never really earn support.
mixup: Pseudoscience is not the same as a wrong theory. Good science is often wrong and gets corrected. Pseudoscience is a way of working that protects its claims from failure, and there is no single sharp line that separates it from science.
real: In 2005, in the case Kitzmiller v. Dover Area School District, a United States federal judge, John E. Jones III, ruled that teaching "intelligent design" in a Pennsylvania school district's biology classes was an attempt to bring religion into science. After a six-week trial with scientists and philosophers as witnesses, he found that intelligent design was not science, because it relied on supernatural causes that could not be tested.

## 1
Suppose a friend tells you a bracelet keeps you healthy. You ask how you could know. They say: "If you get ill, you would have been much worse without it. If you stay well, it is working."

Notice the trap. Whatever happens, the friend says the bracelet works. Nothing you could see would count against it. A claim that cannot lose cannot really win either, because it was never put at risk.

Real science sticks its neck out. A scientist says, "If I am right, you will see this. If you do not, I am wrong." **Pseudoscience** looks like science, with white coats, long words and charts, but it avoids that risk.

?? What is the problem with "if you get ill, it would have been worse; if you stay well, it works"?
- It sounds too simple.
- *No outcome could ever count against the claim, so it cannot be tested.
- It is about health.
- It uses a bracelet.
>> A claim that is compatible with every result cannot be shown wrong.

## 2
**Pseudoscience** is a set of claims or practices presented as scientific but that do not follow the methods that make science reliable. The most famous test comes from Karl Popper (1959): a theory is scientific if it makes risky predictions that could, in principle, be shown false. This is called **falsifiability**.

Warning signs people use:

- Claims that cannot be tested, or are changed after every failure to avoid being wrong.
- Reliance on personal stories instead of controlled comparisons.
- No openness to criticism, and attacks on critics instead.
- Impressive vocabulary with no precise meaning.
- Little progress over time, with the same ideas repeated.

**Where you meet it.** Health fads and miracle product claims often borrow the look of science, so spotting them is a useful everyday skill.

**What it is not.** It is not honest error. A scientist who proposes a theory that turns out false is doing science. It is also not a verdict on every belief outside science: some subjects, such as ethics, are not scientific and make no such pretence.

**How to think about it.** Ask: what would count against this? This links to [[falsification]], the test of being refutable, and to [[scientific-method]], the way of making claims answer to evidence. Spotting it also uses [[evidence-confirmation]], the question of what counts as support, and [[confirmation-bias]], our habit of noticing only what fits.

?? According to Popper, what makes a theory scientific?
- It is popular.
- *It makes risky predictions that could in principle be shown false.
- It uses mathematics.
- It is old.
>> A scientific theory forbids some outcomes, so observations can count against it.

## 3
**Worked example: two predictions compared.**

| | Horoscope | General relativity (1919 test) |
|---|---|---|
| Statement | "A change is coming, and you may find unexpected news." | Starlight bending near the Sun should shift apparent star positions by about 1.75 arcseconds |
| Could it be wrong? | Almost any event can be read as "change" or "news" | Yes: if the shift were zero, or 0.87 as Newtonian gravity gave, it would fail |
| Result | Fits whatever happens | The 1919 eclipse expeditions measured values near 1.6 and 2.0 arcseconds, much closer to Einstein's figure |

Popper noticed the contrast. Einstein's theory said, in effect, "if the shift is not about this size, I am wrong". The horoscope forbids nothing.

**A checklist to try on a claim.**

1. State what the claim predicts in a way that could be seen.
2. Ask what result would make the claimer say "I was wrong".
3. If no such result exists, or the answer keeps changing, treat it as untested.
4. Ask whether there was a fair test, with a control group and no knowledge of who got what (blinding).

**Apply it.** A product says it "detoxifies" the body. Step 1: what is measured? Nothing named. Step 2: what result would count against it? None offered. So it fails the first two steps, however many testimonials it has.

**Subtlety.** Real science also protects theories at times: scientists may blame a faulty instrument before dropping a good theory. The difference is whether the protecting is open, checked and eventually gives way to evidence.

?? Why does the horoscope fail the test while the 1919 prediction passes?
- Because astronomers are cleverer.
- *Because the horoscope forbids no outcome, while the relativity prediction could clearly have failed.
- Because horoscopes are older.
- Because the eclipse was rare.
>> Risk of failure is what gives a prediction its weight.

## 4
**Under the hood (specialist).**

**The demarcation problem.** Philosophers have tried to define the line between science and pseudoscience.

| Account | Criterion | Problem |
|---|---|---|
| Popper (1959) | Falsifiability | Many good theories cannot be refuted alone, since a test depends on extra assumptions (Duhem and Quine); astrology made some falsifiable claims and failed them |
| Lakatos (1970) | Research programmes: progressive ones predict new facts; degenerating ones only patch | Judging "progressive" takes time and judgement |
| Kuhn (1962) | Mature science works within a paradigm solving puzzles | Does not clearly exclude pseudoscience |
| Laudan (1983) | The demarcation problem is a dead end; judge claims by evidence, not labels | Gives up on a clear boundary |
| Multi-criteria (e.g. Pigliucci and Boudry, 2013) | Use many features, none strictly necessary | Fuzzy by design |

Most current writers treat science and pseudoscience as a spectrum with clusters of features, not a single test.

**How evidence is checked.** Randomised, double-blind trials; pre-registration of hypotheses; replication; peer review; statistical power and false-positive control ([[hypothesis-tests]]). The replication crisis in some fields (psychology, for example) shows that even mainstream science can drift toward weak practice, which is a reason to apply the same questions to all claims.

**Where AI meets it.** The connection is practical.

- **Claims about what AI can do.** Some claims, such as inferring criminality or sexuality from a face photograph, have been criticised for rebuilding old pseudoscientific ideas like phrenology with new tools, since the apparent success may come from confounds in the data (see [[data-bias]]).
- **Testing discipline.** A model evaluated on data it trained on looks brilliant and tells you nothing; held-out tests are the machine-learning form of a risky prediction ([[overfitting]], [[testing]]).
- **Language models and science-sounding text.** Models can produce fluent, confident, science-styled text with invented references, which makes the look of science cheap ([[hallucination]]).

The analogy is loose in places: an unfalsifiable claim is a problem of the claim's logic, whereas a leaky benchmark is a problem of the test.

?? What did Laudan (1983) argue about the demarcation problem?
- That a single criterion works perfectly.
- *That the search for a sharp line is a dead end, and claims should be judged on their evidence.
- That all science is pseudoscience.
- That Popper was wrong about the eclipse.
>> Laudan said the labels are less useful than looking at the evidence.

## 5
**The frontier.**

**Open problems in the field.**

- **Is there a line?** Whether any set of features separates science from pseudoscience, or whether the difference is one of degree, is unsettled.
- **Why does it persist?** Pseudoscience offers certainty, a story and a community. How to counter it without simply telling people they are wrong is an active research area in science communication.
- **Borderline cases.** Fields such as parts of nutrition and economics are accused by some of drifting toward pseudoscience. What counts as such is contested, and charges of pseudoscience are sometimes used as weapons.
- **Weak practice inside science.** Practices such as selective reporting can make real science look like pseudoscience.

**Where it meets AI.**

- **Benchmarks as tests.** If a benchmark leaks into training data, a model can seem to succeed without the ability being tested. This raises the question of whether claims of progress are falsifiable.
- **Claims about machine minds.** Statements such as "this model understands" or "is conscious" are often hard to test, which invites the same demarcation questions.
- **Landmark works.** Popper (1959) on falsifiability; Lakatos (1970) on research programmes; Pigliucci and Boudry (2013), a collection of essays on the philosophy of pseudoscience.

**Still unknown.** How to make claims about complex AI systems risky enough to count as science.

?? What happened in Kitzmiller v. Dover (2005)?
- A court banned all biology teaching.
- *A federal judge ruled that intelligent design was not science and could not be taught in that district's biology classes as science.
- A jury found evolution false.
- The case was about astrology.
>> The judge found it relied on untestable supernatural causes and had religious aims.

@@ punishment
say: People disagree about what punishment is for: to make wrongdoers pay what they deserve, to put off others, to protect society, or to repair the harm, and each aim leads to different practices.
mixup: Punishment is not the same as revenge, and deterrence is not the same as deserving. Whether a penalty is justified depends on which purpose you hold, and the purposes can conflict.
real: In 1764 Cesare Beccaria, a young Italian thinker, published On Crimes and Punishments. He argued against torture and the death penalty, and said that the certainty and speed of a penalty deter more than its cruelty. The book was widely read across Europe and influenced reforms of criminal law in the following decades.

## 1
A child breaks a window with a ball. What should happen?

One parent says: "Make them pay for it, they did wrong." Another says: "Do something so that nobody, including this child, does it again." A third says: "Let them help fix the window and say sorry to the neighbour."

All three want to respond, but each has a different aim in mind. The first looks backwards at what was done. The second looks forward at what will happen. The third looks at the harm and how to mend it.

**Punishment** is the deliberate imposing of a cost on someone for a wrong they did. The big question, which thinkers have argued over for centuries, is what that cost is for.

?? What is the difference between the three parents' views?
- They disagree about who broke the window.
- *They each hold a different purpose for punishment: desert, deterrence and repair.
- They all agree on what to do.
- Only one of them wants a response.
>> The three answers reflect three different aims.

## 2
There are four main answers to what punishment is for:

- **Retribution**: wrongdoers deserve to suffer in proportion to their wrong. The justification looks back at the act. Immanuel Kant is the classic voice.
- **Deterrence**: a penalty gives people a reason not to offend, either the offender again (specific) or others (general). The justification looks forward. Jeremy Bentham and Beccaria argued this way.
- **Incapacitation and rehabilitation**: keep dangerous people from harming others, or change them so they stop.
- **Restoration**: repair the harm, involving the victim, the offender and the community.

**Where you meet it.** Prisons, fines and restorative justice schemes each reflect a different answer, and most real systems mix several.

**What it is not.** It is not mere harm or revenge. Punishment is imposed by an authority, for a breach of a rule, and is generally supposed to be justified and limited, for example by proportion and fair [[procedural-justice]].

**How to think about it.** Ask whether a penalty looks backwards (did they deserve it?), forwards (will it reduce crime?) or at the harm (what mends it?). It assumes [[moral-responsibility]], since punishing someone presumes they could be held to account, and deterrence works through [[incentives]]. In AI, it comes up when tools predict who will reoffend.

?? Which justification for punishment looks forward to future effects?
- Retribution.
- *Deterrence.
- Desert.
- Revenge.
>> Deterrence aims at lowering future offending, while retribution looks back at the wrong.

## 3
**Worked example: when does deterrence work?** The economist Gary Becker (1968) modelled a person choosing whether to offend by weighing the gain against the expected penalty.

Suppose a theft yields a gain of 1,000. The expected cost is the chance of being caught times the penalty.

| Scenario | Chance of being caught | Penalty | Expected cost | Deterred? |
|---|---|---|---|---|
| A | 10% | 5,000 | $0.10 \times 5000 = 500$ | No, 500 is below 1,000 |
| B | 25% | 5,000 | $0.25 \times 5000 = 1250$ | Yes |
| C | 10% | 12,000 | $0.10 \times 12000 = 1200$ | Yes, but only on paper |

Scenarios B and C have similar expected costs (1,250 and 1,200). But the empirical research suggests that people respond far more to the **certainty** of being caught than to the **severity** of the penalty, partly because many offenders do not think about severe penalties, or do not expect to be caught at all (Nagin, 2013, review of the evidence). So B is likely to work better than C in practice.

**Test the other views on the same case.**

- **Retribution** asks: is 5,000 or 12,000 proportionate to the theft of 1,000? The answer does not depend on the chance of being caught.
- **Restoration** asks: has the loss been repaid and the relationship mended?

**The lesson.** The same penalty can be justified under one view and not under another. A penalty that deters well but is disproportionate (a lifetime in prison for a minor theft) is attractive under deterrence and unjust under retribution.

?? Why might more police and a higher chance of being caught deter more than harsher penalties?
- Because penalties never matter.
- *Because offenders respond more to the certainty of being caught than to the size of the penalty.
- Because police are cheaper.
- Because severity is always ignored by law.
>> Research suggests certainty has a stronger deterrent effect than severity.

## 4
**Under the hood (specialist).**

**Philosophical positions, as positions.**

| Position | Core claim | Objection |
|---|---|---|
| Retributivism (Kant, Hegel; modern: Moore, Duff) | Punishment is deserved and justified by the wrong itself | Why should suffering be good in itself? Hard to fix how much is deserved |
| Consequentialism (Beccaria, Bentham) | Punish only if it reduces more harm than it causes | Could justify punishing innocents or excessive penalties if they deter |
| Hybrid (H. L. A. Hart, 1968) | Aims of the system differ from rules of who may be punished: general aim is good consequences, but only the guilty, in proportion | Needs a way to weigh the parts |
| Restorative (Zehr, 1990) | Crime harms people and relations; the response should repair | Hard to apply to serious violence; some victims do not want contact |
| Expressive (Feinberg, 1965) | Punishment communicates public condemnation | Could be done without a hard penalty |

**What is known empirically.** Reviews find the certainty of apprehension is a stronger deterrent than severity (Nagin, 2013). Long prison terms often show limited extra deterrent effect. Evidence on restorative conferencing (for example, studies by Sherman and Strang) suggests improved victim satisfaction and in some trials lower reoffending, though effects vary by offence and design.

**Where AI meets it.** The link is specific and heavily studied: predicting reoffending.

- **Risk assessment tools.** Tools such as COMPAS give a score of the chance a person will reoffend, used in bail, sentencing and parole. This serves a forward-looking aim, deterrence and incapacitation. A retributivist would object that the penalty should depend on what was done, not on what a model forecasts.
- **Fairness disputes.** Angwin and colleagues (2016, ProPublica) reported that the tool wrongly flagged Black defendants as high-risk more often than white defendants. The company replied that scores were equally accurate across groups. Kleinberg and colleagues (2016) and Chouldechova (2017) showed that when base rates differ, several fairness conditions cannot all be met at once. See [[fairness-definitions]] and [[test-bias-fairness]].

The analogy is loose here: a risk score is about prediction, while the justification of punishment is a moral question. A well-calibrated model cannot say what an offender deserves.

?? Why would a pure retributivist object to using a risk score to set a sentence?
- Because scores are always wrong.
- *Because the sentence should reflect what the person did and deserves, not a forecast of what they might do.
- Because retributivists dislike computers.
- Because risk scores are too cheap.
>> Retribution looks backwards at the wrong, whereas the score looks forward.

## 5
**The frontier.**

**Open problems in the field.**

- **Justification.** Whether punishment can be justified at all without relying on desert, and whether desert is a defensible idea, is argued. Abolitionists argue that prison does more harm than good.
- **Free will and responsibility.** If people are not free in the way desert assumes, some say retribution loses its basis and only forward-looking aims remain. Others deny that the argument works. See [[moral-responsibility]].
- **Evidence.** Experiments in criminal justice are hard to run, so results on what works are often uncertain.
- **Restorative justice at scale.** Whether it can handle serious crimes and be used widely is open.

**Where it meets AI.**

- **Algorithms in justice.** Debate continues about whether any predictive tool should influence liberty, and what accuracy and fairness would be required. Studies, including Dressel and Farid (2018), found that the commonly used tool was no more accurate than predictions from untrained people recruited online, which raised questions about what the tools add.
- **Landmark works.** Becker (1968) on the economic model; Nagin (2013) on deterrence research; Angwin and colleagues (2016) and Chouldechova (2017) on the fairness disputes.
- **Automated enforcement.** Cameras and automatic fines raise the certainty of detection, which fits deterrence, but may remove human discretion and explanation.

**Still unknown.** What aim should govern punishment, and whether predictive tools can serve it without adding injustice.

?? Which finding does deterrence research most support?
- Severity matters more than certainty.
- *Certainty of being caught is a stronger deterrent than the size of the penalty.
- Punishment has no effect on behaviour.
- Cameras make crime rise.
>> Reviews such as Nagin's (2013) point to certainty as the stronger lever.

@@ qualia
say: Qualia are the felt qualities of experience, such as how red looks or how pain hurts, and some philosophers argue that no physical description could capture them.
mixup: Qualia are not the same as behaviour or brain activity, and the argument for them is not a proof that they exist. It is a puzzle: whether what an experience feels like can be fully explained by physical facts. Philosophers disagree about the answer.
real: In 2009 a team including Katherine Mancuso, Jay Neitz and Maureen Neitz reported in the journal Nature that they had given adult male squirrel monkeys, which lack red-green colour vision, a human gene for a red-sensitive pigment. After some months, the monkeys began to pass tests that required telling red from green. The study showed that new colour discrimination could be added, but what the monkeys now experienced could not be read off from their behaviour alone.

## 1
Think of the smell of coffee in the morning, the sharp bite of a lemon, or the blue of the sky. You can describe these to someone, but you cannot hand them the experience itself.

Now imagine a person who has been blind from birth. You can teach them all about light: wavelengths, eyes, brains. They could pass an exam on colour. But would knowing all that tell them what blue looks like?

Many people feel something is left over. The facts are all there, and yet the feel is missing. That leftover is what philosophers call **qualia** (one is a *quale*): the felt, first-person quality of an experience, the "what it is like" of seeing, tasting or hurting.

?? What do philosophers mean by qualia?
- The scientific measurements of a colour.
- *The felt, first-person qualities of experiences, such as how red looks.
- The words used to describe colours.
- The parts of the eye.
>> Qualia are the "what it is like" side of experience.

## 2
**Qualia** are the subjective qualities of conscious experience: the redness of red, the pang of pain, the taste of salt. The puzzle they raise is whether a complete physical description of the brain would also tell you what these experiences are like.

The traditional features given to qualia are that they are:

- **Ineffable**: hard or impossible to fully put into words.
- **Intrinsic**: what they are like does not depend on their relations to other things.
- **Private**: only the one who has them knows them directly.
- **Directly known**: you cannot be wrong that you are having them.

Not all philosophers accept this description, and some deny qualia exist in this form.

**Where you meet it.** The question comes up in debates about whether animals or machines have experience, and in thought experiments such as the colour scientist Mary.

**What it is not.** It is not just about perception: pains, moods and tastes count too. And it is not the claim that science is wrong, only that something may be missing from a purely physical account.

**How to think about it.** Think of qualia as the "inside" of an experience, where the usual scientific picture describes the "outside". It is one proposed feature of [[mental-states]] and a main part of the puzzle of [[consciousness]]. It also connects to [[sentience]], the capacity to feel.

?? Which of these is a traditional feature claimed for qualia?
- That they can be measured by a scale.
- *That they are hard to put fully into words.
- That everyone has the same ones.
- That they are made of atoms of colour.
>> Ineffability is one of the features usually attributed to them.

## 3
**Worked example: Mary the colour scientist.** Frank Jackson (1982) asked us to imagine Mary. She knows every physical fact about colour vision, but has spent her life in a black-and-white room and has never seen colour. One day she leaves the room and sees a ripe tomato.

The argument, as premises and conclusion:

| Step | Statement |
|---|---|
| P1 | Before leaving, Mary knows all the physical facts about colour vision. |
| P2 | When she sees red for the first time, she learns something new: what it is like to see red. |
| C1 | So there are facts about experience that are not physical facts. |
| C2 | So a purely physical account is incomplete. |

**Test each step.** Philosophers have attacked different premises:

- **Against P2: the ability reply.** David Lewis (1988) and Laurence Nemirow argued that Mary gains abilities, such as to imagine or recognise red, not new facts. Learning how to ride a bicycle is not learning a new fact.
- **Against P2: old fact, new mode.** Some say she knows the same fact in a new way, through a new way of thinking about it.
- **Against P1.** Daniel Dennett (1991) argued that we cannot truly imagine knowing *all* physical facts, and that if we did, Mary would not be surprised.
- **Accepting the conclusion.** Others accept it and say that qualia are real and not physical, a view that raises the question of how they connect to the brain.

**The lesson.** The argument is valid if the premises hold. The disagreement is over whether Mary really learns a new fact. Jackson himself later changed his mind and rejected the conclusion (2003).

?? Which reply says that Mary gains an ability, not a new fact?
- The Dennett reply.
- *The ability hypothesis of Lewis and Nemirow.
- The Jackson original argument.
- The colour-blind monkey reply.
>> The ability reply denies that Mary learns a new fact, since she gains know-how.

## 4
**Under the hood (specialist).**

**Main positions on qualia.**

| Position | Claim |
|---|---|
| Dualism and property dualism | Experience has non-physical properties; Chalmers (1995, 1996) argues the "hard problem" of why physical processing gives rise to experience cannot be solved by structure and function alone |
| Physicalism: type identity or reductive | Experience is identical to brain states; the explanatory gap is a gap in our concepts (the phenomenal concept strategy, Loar 1990) |
| Representationalism (Tye, Dretske) | What it is like is fixed by what an experience represents, so there are no extra intrinsic qualities |
| Illusionism (Dennett 1988, Frankish 2016) | Qualia as classically described do not exist; we are wrong about our own experience, and the task is to explain why it seems that way |

**Other arguments.**

- **Nagel (1974)**, "What is it like to be a bat?": a bat's sonar experience is a point of view that a human cannot fully grasp from outside, even with all the physics.
- **Inverted spectrum (Locke; modern versions).** Could your red be my green, with no difference in behaviour? If it is conceivable, behaviour does not fix qualia.
- **Zombies (Chalmers 1996).** A being physically identical to you but with no experience is, on this view, conceivable and so physicalism is false. Critics deny that conceivability proves possibility.

**How could it be investigated?** Neuroscientists look for neural correlates of consciousness, comparing what changes in the brain when an experience is reported with when it is not. This gives correlations but, as critics note, does not by itself settle whether the correlates explain the feel.

**Where AI meets it.** The link is real but speculative.

- **Machine consciousness.** Butlin, Long and colleagues (2023) assessed AI systems against indicators drawn from scientific theories of consciousness and concluded that no current system was a strong candidate, but that there was no obvious barrier to building one that met the indicators. That is a contested position.
- **Reports are not evidence.** A language model can say "I see red" because it learned from human text. The analogy to the zombie case is loose, but the lesson is that talk about experience does not settle whether experience is present. See [[chinese-room]].
- **Moral stakes.** If a system had qualia, it might have [[moral-status]]. Whether it does is open.

?? Why is a language model saying "I feel pain" weak evidence that it feels pain?
- Because models cannot speak.
- *Because it learned to produce such words from human text, so the words alone do not show experience.
- Because pain is only physical.
- Because all reports are false.
>> The behaviour is explained by training on human language, so it does not decide the question.

## 5
**The frontier.**

**Open problems in the field.**

- **Is there a hard problem?** Chalmers (1995) argues there is a gap between explaining functions and explaining experience. Illusionists such as Dennett and Frankish say the gap is a product of a mistaken picture.
- **Measuring experience.** Without a way to measure what it is like, comparing the experiences of different beings is hard. Some theories try, such as integrated information theory, which is contested and some researchers have criticised as unfalsifiable.
- **Animals and infants.** Evidence for experience in animals relies on behaviour and brain similarity. The New York Declaration on Animal Consciousness (2024) states that there is strong scientific support for consciousness in mammals and birds and a realistic possibility in many other animals, though not all researchers endorse it.
- **Replication of the thought experiments.** Some studies on intuitions about cases like Mary suggest that people differ in what they find compelling and that answers can shift with wording. If so, that weakens the use of such cases as evidence, though the findings are themselves debated.

**Where it meets AI.**

- **Tests for machine experience.** Proposals look for indicators drawn from theories of consciousness (Butlin and colleagues, 2023), but each theory is itself disputed.
- **Landmark works.** Nagel (1974) on the bat; Jackson (1982) on Mary; Chalmers (1995) on the hard problem.
- **Ethics under uncertainty.** If we cannot know whether a system has qualia, how should we treat it? See [[moral-status]].

**Still unknown.** Whether qualia are real, what they would be, and whether any machine could have them.

?? What did Frank Jackson's Mary argument try to show?
- That colour does not exist.
- *That knowing all the physical facts may still leave out what an experience is like.
- That scientists never learn anything new.
- That black and white are the only real colours.
>> It aims to show that physical facts may not capture experience, though many reject the premises.

@@ reductio
say: To show a claim is false, assume it is true and show that something impossible follows, so the claim cannot be true.
mixup: Proof by contradiction does not prove something by guessing. The contradiction must follow from the assumption by valid steps, so that the only thing left to blame is the assumption. If a step is faulty, you have proved nothing.
real: Aristotle, in the Prior Analytics (fourth century BCE), mentions the proof that the diagonal of a square cannot be measured exactly in units of its side. It works by supposing that it can, and then showing that the same number would have to be both odd and even. The ancient Greek mathematicians used such arguments to establish results that no amount of measuring could confirm.

## 1
A friend says, "I can run a marathon in under a minute." You do not need a stopwatch. You can say: "Suppose that is true. A marathon is over 42 kilometres. In one minute you would have to travel faster than 2,500 kilometres an hour, faster than a jet. People cannot do that. So it is not true."

You did not test your friend. You took their claim, pretended it was true, and followed it until it ran into something that cannot be. Since a true claim cannot lead to an impossibility, the claim must be false.

That move is called **reductio ad absurdum**, "reduction to absurdity", or **proof by contradiction**. You assume the opposite of what you want, and show that it leads to trouble.

?? What is the first step in a proof by contradiction?
- State the answer you want and defend it.
- *Assume the claim is true (or false, if you want to prove it true) and follow its consequences.
- Measure it.
- Ask an expert.
>> You temporarily accept an assumption and show that it leads to something impossible.

## 2
A **reductio** (or proof by contradiction) is an argument form: to refute a claim $P$, assume $P$, derive a contradiction, and conclude that $P$ is false. Written in symbols: if $P$ leads to both $Q$ and not-$Q$, then not-$P$.

The pattern in everyday steps:

1. Suppose the claim is true.
2. Reason carefully from it, together with things already known.
3. Arrive at something impossible, such as a number that is both odd and even.
4. Since the reasoning was valid, the supposition must be the fault. The claim is false.

**Where you meet it.** Mathematicians use it for results such as the square root of two being irrational, and debaters use it to show a view leads somewhere absurd.

**What it is not.** It does not show a claim is false just because it sounds odd. The absurdity must be a real contradiction, or something everyone accepts as unacceptable. It is also not circular: you borrow the claim only for the sake of argument.

**How to think about it.** A reductio is a trap you build out of the other person's own claim. It works because of [[validity-soundness]]: a valid argument from a true premise cannot lead to a falsehood, so if you reach one, the premise was false. The reasoning has the shape of an if-then, so it relies on [[conditionals]]. It is a close cousin of [[paradoxes]], which also expose contradictions in plausible premises, and it is one of the standard methods in school mathematics. In AI, it is the basis of [[theorem-proving]] by refutation.

?? Why does reaching a contradiction show the starting assumption is false?
- Because contradictions are interesting.
- *Because valid steps from a true assumption cannot lead to something impossible.
- Because the contradiction was chosen in advance.
- Because assumptions are always false.
>> If the reasoning is valid, the error must lie in the assumption.

## 3
**Worked example: the square root of 2 is not a fraction.** We want to prove $\sqrt{2}$ is irrational, meaning it cannot be written as $a/b$ with whole numbers.

**Step 1: assume the opposite.** Suppose $\sqrt{2} = a/b$ where $a$ and $b$ are whole numbers with no common factor (we can always reduce a fraction to this form).

**Step 2: square both sides.** $2 = a^2/b^2$, so $a^2 = 2b^2$.

**Step 3: $a^2$ is even.** It equals 2 times a whole number. If $a^2$ is even then $a$ is even (an odd number squared is odd). So $a = 2k$ for some whole number $k$.

**Step 4: substitute.** $(2k)^2 = 2b^2$, so $4k^2 = 2b^2$, so $b^2 = 2k^2$.

**Step 5: $b^2$ is even, so $b$ is even.** The same reasoning as in step 3.

**Step 6: the contradiction.** Both $a$ and $b$ are even, so both share the factor 2. But we chose them to have no common factor. That is impossible.

**Step 7: conclude.** The only thing we assumed was that $\sqrt{2} = a/b$. So that assumption is false.

**A second small example.** Claim: there is a largest prime. Suppose the primes are $p_1, \dots, p_n$ and form $N = p_1 \times \dots \times p_n + 1$. Dividing $N$ by any listed prime leaves remainder 1, so none divides it. So either $N$ is a new prime or has a prime factor not on the list. Either way the list was incomplete.

**A caution.** Each step must be valid. A reductio built on a hidden error proves nothing.

?? In the proof that $\sqrt{2}$ is irrational, what is the contradiction?
- That 2 is not a number.
- *That $a$ and $b$ would both be even although they were chosen to have no common factor.
- That squares are always odd.
- That $b$ is zero.
>> Both would be divisible by 2, which contradicts the choice of a reduced fraction.

## 4
**Under the hood (specialist).**

**The logic.** Two related rules are often confused.

| Rule | Form | Accepted by |
|---|---|---|
| Negation introduction | Assume $P$, derive a contradiction, conclude $\neg P$ | Classical and intuitionistic logic |
| Classical reductio (indirect proof) | Assume $\neg P$, derive a contradiction, conclude $P$ | Classical logic only |

The second step needs double negation elimination ($\neg\neg P \to P$). Intuitionists, following L. E. J. Brouwer, reject it for statements about infinite things: showing that "there is no way for something not to exist" does not give you the thing. They accept a proof that something is *not* so by contradiction but not a proof that something *is* so, unless it can be constructed. Constructive mathematicians therefore often prefer direct proofs that give an example or a method.

**In a proof assistant.** In Lean, the tactic `by_contra` assumes the negation of the goal, and `exfalso` switches to proving a contradiction. Classical axioms are used behind the scenes.

**Reductio in philosophy.** The form is used to expose consequences of a view. An important distinction is between a *reductio* that derives a formal contradiction and one that derives something absurd or unacceptable, which is a matter of judgement. Opponents often reply by accepting the consequence ("biting the bullet").

**Known limits.**

- **Paraconsistent logics** (Priest, and others) allow some contradictions without everything following, so reasoning from a contradiction does not automatically collapse. Dialetheists even hold that some contradictions are true. This is a minority position, but it challenges the assumption that a contradiction is always the end.
- **Non-constructive existence.** A reductio may show something exists without finding it.

**Where AI meets it.** The link is concrete.

- **Resolution and refutation.** In automated reasoning, the standard way to prove a goal is to add its negation to the known facts and search for a contradiction. J. A. Robinson's resolution method (1965) works this way, and SAT and SMT solvers use the same idea: a statement is proved by showing its negation unsatisfiable ([[theorem-proving]]).
- **Language models.** Models can write reductio proofs but can also produce steps that look valid and are not, so formal checkers are used to verify them ([[reasoning]]).

The analogy is exact for solvers and looser for language models, which imitate the style of a proof without checking validity.

?? Why do some constructive mathematicians distrust proofs of existence by contradiction?
- Because they dislike numbers.
- *Because proving that "no thing fails to exist" does not hand you the thing, and it relies on double negation elimination.
- Because contradictions are always true.
- Because the proofs are too long.
>> Intuitionist logic rejects the step from not-not-P to P.

## 5
**The frontier.**

**Open problems in the field.**

- **Which logic is right?** Whether classical logic, with its indirect proofs, is the correct logic, or whether constructive or paraconsistent logics are better for some purposes, is argued.
- **Are contradictions always fatal?** The classical principle that anything follows from a contradiction (explosion) is rejected by paraconsistent logicians. Whether any real contradictions exist is contested.
- **Proof and understanding.** Proofs by contradiction can verify a result without explaining why it holds. Some mathematicians value direct proofs for this reason.
- **Reductio in ethics.** When is the absurd consequence a good objection and when is it just a surprising result that should be accepted?

**Where it meets AI.**

- **Machine-checked proofs.** Interactive theorem provers such as Lean and Coq check each step of a proof, and AI systems are now being trained to produce such proofs. This links reductio to [[theorem-proving]].
- **Detecting flawed reasoning.** Work on checking the steps of a model's reasoning (see [[reasoning]]) asks whether chains of thought derive their conclusions validly.
- **Landmark works.** Robinson (1965) on resolution; Priest (2006) on paraconsistent logic and true contradictions in *In Contradiction*.

**Still unknown.** How far proofs found by machines will be both checkable and understandable by people.

?? What does resolution theorem proving do with the goal it wants to prove?
- Ignores it.
- *Adds its negation to the known facts and searches for a contradiction.
- Replaces it with a probability.
- Proves it by sampling.
>> Refutation proof is reductio carried out mechanically.

@@ regularity-theory
say: Hume's view is that a cause is just the kind of event that is regularly followed by its effect, because we never observe any hidden force linking them, only one thing after another.
mixup: The regularity view does not say that causes do not matter or that everything is coincidence. It says that what we can observe, and so what we can mean by "cause", is a repeated pattern. Critics note that not every regular sequence is causal, such as day and night.
real: During the London cholera epidemic of 1853 to 1854 the physician John Snow compared households supplied with water by two different companies in the same streets. Those supplied by the company that drew from the sewage-polluted stretch of the Thames had far more deaths. He had no microscope evidence of the germ, only a consistent pattern across many cases, which he used to argue that cholera spread through water. His case is a standard example of finding a cause by regularities.

## 1
You flick a light switch. The light comes on. You do it again, and again, and each time the light comes on after the flick.

Now ask: have you ever seen the switch *making* the light come on? You see the flick, and then you see the light. You never see a little arrow of "making" going between them. Each time, you see one thing and then another.

The Scottish philosopher David Hume (1711 to 1776) noticed this, and drew a bold conclusion. All we ever observe is that things of one kind are regularly followed by things of another kind. So, he argued, when we say "A causes B", we mean no more than that A-type events are always followed by B-type events, and that we have come to expect it. That is the **regularity theory** of causation.

?? What does Hume say we actually observe when one thing causes another?
- A hidden force that pulls the effect out.
- *One kind of event regularly followed by another.
- The effect before the cause.
- Nothing at all.
>> We see sequence and repetition, but never the "making" itself.

## 2
The **regularity theory** says that a cause is an event of a kind that is regularly followed by events of another kind, with the cause coming first and nearby in space and time. Hume (1739, 1748) listed the ingredients: **contiguity** (the two are close), **priority** (the cause comes first) and **constant conjunction** (the pattern repeats without exception).

Why Hume thought so:

- We cannot see or feel a power passing between billiard balls, only one ball moving and then another.
- When we expect the second ball to move, that expectation comes from habit after many repeats, not from some insight into the necessity.
- So the "necessary connection" we feel is in the mind, not in the world.

**Where you meet it.** The view lies behind data-driven science, where patterns across many cases are taken as the sign of a cause.

**What it is not.** It is not the claim that anything that follows anything is a cause. It also does not deny that we can predict. It just denies that we have access to a hidden bond.

**How to think about it.** Think of a cause as a pattern seen in a long film, not a force seen in a single frame. It is one answer to the question of what [[causation-meaning]] is. Its limits show up in [[correlation-cause]] (patterns without causes) and [[probabilistic-causation]], which loosens "always" to "makes more likely". In machine learning, patterns are what is learned.

?? What are the three ingredients Hume gave for a cause?
- Size, speed and mass.
- *Contiguity, priority and constant conjunction.
- Belief, desire and action.
- Force, mass and acceleration.
>> The cause is near and earlier, and the same pattern keeps repeating.

## 3
**Worked example: finding a cause by the pattern (Mill's methods).** John Stuart Mill (1843) turned the regularity idea into practical rules. Suppose five people ate at a party and some fell ill. We list what each ate:

| Person | Salad | Chicken | Cake | Fell ill? |
|---|---|---|---|---|
| A | yes | yes | no | yes |
| B | yes | no | yes | no |
| C | no | yes | yes | yes |
| D | yes | no | no | no |
| E | no | yes | no | yes |

**Method of agreement.** Look at the people who fell ill (A, C, E). What do they all share? Only chicken (A yes, C yes, E yes). Salad and cake vary.

**Method of difference.** Compare cases that are alike except for one thing. B and D did not eat chicken and stayed well, while A, C and E ate chicken and were ill. The one difference lines up with the outcome.

**Conclusion.** Chicken is the likely cause. Notice what we used: a regular link between eating chicken and illness. We never saw the germs.

**Why the answer is not certain.** The pattern might be a coincidence in so few cases, or a hidden factor, such as the chicken's sauce, might be responsible. This is why more cases, controls and tests matter.

**Counterexamples to the theory itself.**

- **Day and night.** Day is always followed by night, but day does not cause night.
- **Common cause.** A falling barometer is followed by a storm, but the pressure drop, not the barometer, causes the storm.
- **One-off causes.** A single event can cause another without ever repeating.

?? In the party table, why does chicken stand out as the likely cause?
- Because it is the tastiest.
- *Because every ill person ate chicken and nobody who skipped it was ill.
- Because salad is healthy.
- Because there were five people.
>> The pattern of illness follows chicken in every case.

## 4
**Under the hood (specialist).**

**Developments and rivals.**

| Account | Idea |
|---|---|
| Hume (1739, 1748) | Constant conjunction, with the felt necessity coming from habit |
| Mill (1843) | Methods of agreement and difference for finding causes from patterns |
| Mackie (1965) | A cause is an INUS condition: an Insufficient but Necessary part of an Unnecessary but Sufficient set of conditions. A short circuit is an INUS condition for a fire. |
| Lewis (1973) | Counterfactual: C causes E if, had C not happened, E would not have happened |
| Interventionist (Woodward, Pearl) | C causes E if intervening on C changes E |
| Realist (e.g. Armstrong, Cartwright) | There are real causal powers or laws that regularities express |

**Replies and objections.**

- **Kant (1781)** replied to Hume that causal order is a condition of any experience, not something we learn from it.
- **Russell (1913)** argued that the law of causation is a relic and that physics uses equations of change, not "causes".
- **Accidental regularities.** "All the coins in my pocket are silver" is a regularity but not a law. Telling laws from accidents needs more than regularity, such as support for counterfactuals.
- **Hume's two definitions.** Hume himself gave both a regularity definition and a counterfactual-like one ("if the first object had not been, the second never had existed"), and scholars debate how they fit.

**Interpretation.** Whether Hume was denying that real necessary connections exist, or only denying that we can know them, is disputed (the "new Hume" debate).

**Where AI meets it.** The link is direct.

- **Learning patterns.** Standard machine learning discovers regularities in data. That is the regularity picture of knowledge, and it explains both its power in prediction and its weakness. Models can pick up *shortcuts*, such as background features that correlate with a label in training, and fail when the pattern breaks (Geirhos and colleagues, 2020).
- **Beyond regularity.** Pearl (2018) describes a ladder: seeing (patterns), doing (interventions) and imagining (counterfactuals), and argues that systems stuck on the first rung cannot answer causal questions. See [[causal-graphs]] and [[correlation-cause]].

The analogy is loose in that Hume was asking about the meaning of "cause" and where our idea of it comes from, while machine learning is concerned with prediction.

?? What does Mackie's INUS idea add to the regularity view?
- That causes are always sufficient.
- *That a cause is often just one necessary part of a larger set of conditions that together bring about the effect.
- That regularities are not needed.
- That effects come first.
>> A short circuit is not enough alone for a fire, but it can be a needed part of one sufficient set.

## 5
**The frontier.**

**Open problems in the field.**

- **Is there more to causation than patterns?** Realists say there are real powers; Humeans say the world is just a pattern of facts. This argument goes on.
- **Humean supervenience.** David Lewis defended the thesis that everything about the world, including its laws, comes down to the pattern of local facts. Whether laws are only summaries of regularities (the "best system" view) is contested.
- **Physics.** The basic laws of physics are mostly time-symmetric, so how causal direction emerges is debated.
- **Causation in complex systems.** Causes in biology, economics and the social sciences are rarely exceptionless, which pushes toward probabilistic and interventionist accounts.

**Where it meets AI.**

- **Causal machine learning.** Researchers try to give systems the ability to answer interventional questions. Schölkopf and colleagues (2021) argue that learning causal structure can improve reliability under change. Whether this can be done from observation alone is limited by the fact that the same patterns can arise from different causal structures.
- **Shortcut learning.** Geirhos and colleagues (2020) surveyed how networks rely on spurious regularities, an example of the weakness of pure pattern learning.
- **Language models and cause.** Whether models trained only on text learn causal relations or only the regular ways people write about them is open.

**Still unknown.** Whether the pattern is all there is, and how machines might tell a genuine cause from a mere regularity.

?? What problem does the "day and night" example raise for the regularity theory?
- Day and night are not regular.
- *A regular sequence can exist without one event causing the other.
- Hume never mentioned it.
- Night does not exist.
>> Regularity alone does not separate causes from mere regular succession.

@@ reliable-processes
say: Reliabilism says a belief counts as knowledge if it was produced by a method that usually gets things right, whether or not the person can explain why the method works.
mixup: Reliabilism does not say that any true belief is knowledge, or that reliability means being right every time. The belief must come from a process with a good track record, so a lucky guess that happens to be true does not count.
real: Chicken sexers are workers who sort day-old chicks into male and female, a skill developed in Japan in the 1920s and 1930s. Experts can sort very quickly with high accuracy, yet many cannot say what cues they use, and they learn by being corrected after each guess. The case is often cited in philosophy as an example of knowledge that comes from a reliable process rather than from reasons the person can state.

## 1
You look at a thermometer and it says 21 degrees. You believe the room is 21 degrees. Do you know it?

Most of us would say yes, provided the thermometer works. Notice that you do not need to know how a thermometer works inside. You only need it to be a good one that matches the real temperature nearly every time.

Now think of a dog trained to sniff out a disease, or a doctor who can spot a problem on a scan at a glance without being able to say how. We trust such people and animals because of their record, not because they can give us a proof.

**Reliabilism** is the idea that knowing is like this: you know when your belief came from a process that usually gets things right.

?? Why do we trust a good thermometer?
- Because we can explain every part of it.
- *Because it matches the real temperature nearly every time.
- Because it is expensive.
- Because it never breaks.
>> Its track record, not our understanding of it, makes it trustworthy.

## 2
**Reliabilism** is a theory of what makes a belief justified or an instance of knowledge. The version from Alvin Goldman (1979) says a belief is justified if it is produced by a **reliable process**: one that tends to produce true beliefs. Seeing clearly in daylight, remembering, and sound reasoning are examples. Wishful thinking and guessing are unreliable.

Two features set it apart from older views:

- **Externalism**: what matters is a fact about how the belief was produced, which the person may not be aware of. You do not need to be able to defend it.
- **Track record**: reliability is a matter of how often the process gets things right across cases.

**Where you meet it.** The idea fits how we treat thermometers, trained dogs and expert radiologists, whose judgements we trust because of their track record. It also explains why young children and animals can know things without being able to justify them.

**What it is not.** It is not the claim that truth alone is enough, and it is not perfection. A reliable process can sometimes err. Nor is it the same as being able to give reasons, which is the view called internalism.

**How to think about it.** Think of a belief as a product with a factory behind it. Reliabilism asks how good the factory is, not whether the buyer can describe it. It is a rival answer to the question of [[justification]], and was offered in part to handle lucky true beliefs such as those in [[gettier-cases]]. It is the philosophical cousin of testing a system by its error rate, as in [[testing]] and [[calibration]].

?? What does reliabilism say makes a belief justified?
- That the person can prove it.
- *That it was produced by a process that tends to give true beliefs.
- That it is popular.
- That it feels certain.
>> Justification comes from the reliability of the source, not from the believer's explanation.

## 3
**Worked example: three sources of belief.** Suppose we record how often each source is right.

| Source | Times used | Times right | Reliability |
|---|---|---|---|
| Good thermometer | 100 | 99 | 99% |
| Coin-flip guess about tomorrow's weather | 100 | 50 | 50% |
| Experienced radiologist on one kind of scan | 100 | 92 | 92% |

Reliabilism says beliefs from the first and third sources are justified, and those from the second are not, even if a single guess happens to be right. The line between "reliable enough" and not is a matter of degree.

**Test a lucky case.** Suppose a person guesses the number on a die and says "four". It is four. The belief is true, but the process (guessing) is right about one time in six. So no knowledge.

**The clairvoyant case (Laurence BonJour, 1980).** Norman has a reliable power of clairvoyance, but no evidence that he has it. One day he comes to believe that the President is in New York, and he is right. Reliabilism says his belief is justified. Many people feel it is not, because Norman has no reason to trust it. This is a standard objection.

**Another objection: the generality problem.** What is "the process"? "Looking at things" is reliable, but "looking at things in fog at distance" is not. Which description counts? Without an answer, a given belief can be assigned many different reliabilities.

**The lesson.** Reliabilism makes a strong claim that knowledge is about track record, and its main difficulties are what to count as the process and whether having no reason can really give knowledge.

?? What is the generality problem?
- That reliable processes are too general to be useful.
- *That a belief can be described as coming from many different processes with different reliabilities, and the theory does not say which counts.
- That generals are unreliable.
- That all beliefs are equally reliable.
>> The reliability depends on how narrowly or broadly the process is described.

## 4
**Under the hood (specialist).**

**Main versions and rivals.**

| View | Claim | Main issue |
|---|---|---|
| Process reliabilism (Goldman, 1979) | Justified belief is produced by a reliable process | Generality problem; the clairvoyant and "new evil demon" objections |
| Causal and tracking views (Armstrong 1973; Nozick 1981) | Knowing is having a belief that tracks the truth: if it were false you would not believe it | Counterexamples with closure of knowledge |
| Virtue reliabilism (Sosa 1980s onwards; Greco) | Knowledge is true belief from a stable intellectual ability of the person | Defining the abilities |
| Internalism (Descartes onwards; BonJour; Feldman and Conee) | Justification depends on what is accessible to the believer, such as evidence and reasons | Seems to rule out simple creatures and children |
| Ramsey (1929) | Early statement: knowledge is a true belief obtained by a reliable process | Brief sketch only |

**New evil demon problem (Cohen 1984; Lehrer and Cohen 1983).** Imagine someone whose experiences are exactly like yours, but is deceived by a demon so that most beliefs are false. Intuitively their beliefs are as justified as yours, yet the process is unreliable. Reliabilists reply in various ways, such as distinguishing reliability in the actual world from a normal world, or separating justification from the success of the process.

**Measures.** Reliability is a matter of the long-run frequency of truth, within a range of conditions. This is like measuring error rates and calibration of an instrument.

**Where AI meets it.** The link is natural but loose.

- **Judging a system by its record.** We trust a medical AI because of validated performance on held-out data, which is reliabilist in spirit ([[testing]], [[calibration]]). The generality problem appears as the question of what the "process" is: the performance on one hospital's scans may not transfer to another's ([[generalisation]]).
- **Explanation.** A model can be reliable without an explanation, which is why the question of whether people should trust a black box without [[interpretability]] is a reliabilist question: does a track record suffice?
- **Language models.** Are their outputs knowledge when produced by a process that is right most of the time? That depends on the domain and on whether errors are detectable ([[hallucination]]).

The analogy is loose because a model's reliability changes with input type, and is hard to estimate for new cases.

?? What does the new evil demon problem threaten in reliabilism?
- It shows that demons exist.
- *It suggests that a person with systematically deceived experience seems just as justified as us, even though their process is unreliable.
- It shows that thermometers fail.
- It proves that internalism is false.
>> Intuitions about justification seem to track more than the actual reliability of the process.

## 5
**The frontier.**

**Open problems in the field.**

- **The generality problem** has no agreed solution. Some propose using the narrowest relevant type; others say it is a problem for every theory of justification.
- **Reliability and luck.** Can a belief from a reliable process still be lucky in a way that blocks knowledge? Safety and sensitivity conditions have been proposed, and debated.
- **Social and instrumental reliability.** Much of what we know comes from testimony and tools. How to apply reliability to trust in experts and institutions is an active topic.
- **Experimental philosophy.** Studies suggest that ordinary people's judgements about knowledge are not uniform across cultures or cases, though some of these results have been questioned in replication attempts.

**Where it meets AI.**

- **Epistemology of AI.** Philosophers ask whether we can justifiably believe what a system tells us, and how much to rely on it when its internal workings are opaque. Some argue that a strong track record is enough for rational reliance, while others say understanding is needed for responsible use.
- **Landmark works.** Goldman (1979) on justified belief as produced by reliable processes; BonJour (1980) on the clairvoyant objection; Sosa (2007) on virtue epistemology.
- **Calibration.** A reliable system should also know when it is unreliable. Research on uncertainty estimates and calibrated confidence ([[calibration]]) is the engineering counterpart.

**Still unknown.** What counts as the process for a given belief, and when a track record is a sufficient basis for trust in a system nobody can explain.

?? What does BonJour's clairvoyant case aim to show?
- That clairvoyance is real.
- *That a reliable process can produce a belief that seems unjustified when the person has no reason to trust it.
- That memory is unreliable.
- That chicken sexers are wrong.
>> It targets the claim that reliability alone is enough for justification.

@@ responsibility-causes
say: People are usually held responsible for what they knew or should have known, so blame depends on knowledge as well as on causing harm.
mixup: Not knowing is not always an excuse. If you could and should have found out, such as by checking the brakes before driving, ignorance does not clear you. But harm you truly could not have foreseen is usually treated differently from harm you chose.
real: In Vaughan v Menlove (England, 1837) a man stacked hay near his neighbour's land. He had been warned that it might catch fire, but he did nothing, and the stack burned and destroyed the neighbour's cottages. He argued that he had acted honestly and to the best of his own judgement. The court held that the test was what a reasonable, prudent person would have done, not how clever he was. This "reasonable person" standard is still used in negligence law.

## 1
A man leaves a bucket of water on the stairs at his workplace. Someone slips on it and breaks a wrist. Is he to blame?

It depends on what he knew. If he put it there to trip someone, he is very much to blame. If he left it and forgot, we might say he was careless. If somebody else put it there while he was away and he never knew, we would not blame him at all.

In each case, the water, the slip and the broken wrist are the same. What changes is what the man knew, or should have known. That is the link between **responsibility and knowledge**: we do not only look at what you caused, but at what you were aware of and what a careful person would have noticed.

?? In the bucket story, what changes how much blame the man deserves?
- How big the bucket is.
- *What he knew, or should have known, about the risk.
- The colour of the floor.
- Nothing changes.
>> Blame depends on knowledge, not only on the harm that happened.

## 2
**Responsibility** is the status of being properly open to praise or blame for an act or outcome. A standard idea, going back at least to Aristotle's *Nicomachean Ethics*, is that people are responsible for what they do voluntarily and with knowledge of what they are doing. Ignorance can excuse, but only some kinds.

Common distinctions:

- **Knew**: you were aware of the risk, or the harm was certain.
- **Should have known**: a careful person would have noticed. This is negligence.
- **Could not have known**: no reasonable inquiry would have revealed the risk. This usually excuses.
- **Chose not to look**: deliberately avoiding finding out. Courts often treat "wilful blindness" as equal to knowledge.

**Where you meet it.** Law and professional codes hold people to what a careful person would have known, which matters for those who build and use AI tools.

**What it is not.** It is not strict liability, where you are responsible whether or not you knew. And it is not only about guilt in a court: ordinary blame and trust follow the same pattern.

**How to think about it.** Think of knowledge as the bridge between causing and blaming. It sharpens the idea of [[moral-responsibility]] by adding what a person knew, and it fills in the link a fair account of [[causes-and-blame]] needs. In AI, it frames questions for builders, whose duty depends on what they could foresee, as in [[dual-use]].

?? What is "wilful blindness"?
- Being blind from birth.
- *Deliberately avoiding finding out, which courts often treat like knowing.
- Not caring about the law.
- Being unable to see.
>> Choosing not to look does not usually remove responsibility.

## 3
**Worked example: four drivers.** Each driver hits a pedestrian because the brakes failed. Compare what we say.

| Driver | What they knew | Usual verdict |
|---|---|---|
| A | Knew the brakes were failing and drove anyway | Serious blame: acted with knowledge |
| B | Had a warning light for weeks and ignored it | Blame for negligence: should have known |
| C | Avoided looking at a warning letter from the garage, to avoid bad news | Blame, close to A: wilful blindness |
| D | Brakes were serviced last week; a hidden fault appeared with no signs | Little or no blame: could not have known |

**Premises and conclusion, for driver B.**

1. A careful driver who sees a warning light has the duty to check the brakes.
2. B saw the warning and did not check.
3. B's failure to check was the reason the harm was not prevented.
4. So B is responsible for the harm, even though B did not intend it.

**The reasonable person test.** The standard used in law is not what this driver in fact understood, but what a reasonable person in the same position would have done. It sets one standard for everyone, so a driver cannot escape blame by being unusually careless or unaware.

**Complications.**

- **Duty to find out.** How much effort to find out is reasonable depends on the stakes. A pilot is expected to check far more than a casual passenger.
- **Moral luck.** Thomas Nagel (1976) pointed out that two equally careless drivers, one of whom happens to hit a child and one who does not, are judged very differently, though the difference was luck. This challenges the idea that blame depends only on what the person controlled.

?? Why is driver C treated almost like driver A?
- Because C was richer.
- *Because C deliberately avoided finding out, which is treated as equal to knowing.
- Because C had a warning light.
- Because C did not drive.
>> Wilful blindness is not accepted as an excuse.

## 4
**Under the hood (specialist).**

**Law.** Criminal law often requires a guilty mind (*mens rea*), with levels such as intention, knowledge, recklessness (aware of a risk and taking it) and negligence (unaware of a risk that a reasonable person would have noticed). Civil law of negligence asks whether the defendant owed a duty of care, breached it by falling below the standard of a reasonable person, and caused harm that was foreseeable. In Donoghue v Stevenson (1932), the House of Lords held that a manufacturer owes a duty of care to the consumer of its product, grounded in foresight of harm.

**Philosophy: ignorance as an excuse.**

| Position | Claim |
|---|---|
| Aristotle | Ignorance of particular facts makes an act involuntary and so excusable; ignorance caused by your own carelessness does not |
| Culpable ignorance (Holly Smith, 1983; Zimmerman, 1997) | You are blameworthy for an act done in ignorance only if you are blameworthy for the ignorance itself, which traces back to some earlier choice |
| Quality of will (e.g. Arpaly) | Blame depends on the moral attitudes the act reflects, such as indifference, not only on what was known |
| Moral luck sceptics and defenders (Williams, Nagel, 1976) | Whether we may blame people for outcomes that depend on luck is disputed |

**Tracing.** A common idea is that responsibility for acting in ignorance traces to an earlier point where the person could have prevented the ignorance. Critics say this can run out: where does the first culpable choice lie?

**Where AI meets it.** The link is specific and growing.

- **Foreseeability for builders.** What developers should have anticipated about a system's failures and misuse sets their duty of care. Red-team testing and published evaluations make some risks known, which can raise what counts as "should have known" ([[audits]], [[dual-use]]).
- **Organisations answering for tools.** In Moffatt v Air Canada (2024), a Canadian tribunal held the airline responsible for wrong information about bereavement fares that its website chatbot gave to a customer, rejecting the argument that the chatbot was a separate entity. The tribunal treated the airline as responsible for all the information on its website.
- **Users.** A person who relies on a model's output may be expected to check it, depending on the stakes. See [[liability]].

The analogy is loose: a model has no knowledge in the sense the law means, so liability falls on the people and organisations around it.

?? According to the "culpable ignorance" view, when are you blameworthy for an act done in ignorance?
- Always.
- *Only if you are also blameworthy for being ignorant, such as by failing to check when you should have.
- Never.
- Only when the act was legal.
>> Blame is traced back to an earlier choice that left you without the knowledge.

## 5
**The frontier.**

**Open problems in the field.**

- **Is ignorance ever an excuse in itself?** Some philosophers say blame always needs a culpable earlier act, and others say attitudes such as indifference are blameworthy even without any such act. This remains debated.
- **Moral luck.** Whether outcomes beyond control should affect blame. Many people judge by results, while many philosophers say they should not.
- **Collective responsibility.** When harm comes from many people each knowing a little, who knew? Corporations and states raise this problem, and so do large technical systems.
- **What counts as accessible knowledge?** When information is available but expensive to find, it is unclear how far the duty to inquire extends.

**Where it meets AI.**

- **The responsibility gap.** Andreas Matthias (2004) argued that learning machines can act in ways their makers could neither control nor predict, leaving a gap where nobody seems responsible. Others reply that existing ideas such as negligence and product liability can cover it.
- **Knowing about risks.** As evaluations reveal more about model behaviour, the set of things that a developer "should have known" grows. How that shifts duties is unsettled in law.
- **Landmark works.** Nagel (1976) on moral luck; Smith (1983) on culpable ignorance; Matthias (2004) on the responsibility gap.

**Still unknown.** How to assign blame fairly for harms from systems whose behaviour nobody could fully predict.

?? What is Nagel's point about moral luck?
- That nobody is ever to blame.
- *That people are often judged by outcomes that depend on chance, even when their conduct was the same.
- That luck should be taxed.
- That knowledge is irrelevant.
>> It challenges the idea that blame depends only on what a person controlled.

@@ right-wrong
say: Ethics asks what makes an act right or wrong and how we should live, and thinkers give different answers: look to results, to duties, to character, or to what people could agree on.
mixup: Ethics is not the same as the law, religion or feelings of disgust, though it overlaps with each. Something can be legal and wrong, or illegal and right. And "who gets to say" is itself one of the questions ethics asks, not something it assumes.
real: In 1979 the United States published the Belmont Report, which set out principles for research on human subjects: respect for persons, beneficence and justice. It was written in response to scandals such as the Tuskegee study, in which, from 1932 to 1972, the US Public Health Service observed hundreds of Black men with syphilis without telling them the diagnosis and without giving them treatment once penicillin became available. The report is a standard example of ethics being turned into rules for practice.

## 1
You find a wallet with money and an ID card. Nobody is watching. What should you do?

Some people say: hand it in, because that is what the owner would want, and a world where wallets get returned is better. Some say: it is simply your duty, whatever happens. Some say: a good person would return it, and that is the kind of person you want to be.

All three reach the same act by different roads. **Ethics** is the study of those roads. It asks what makes an act right or wrong, what a good life looks like, and how to decide when the answer is not obvious. It does not give a single rule you can look up, but it gives ways to think that you can test against your own judgement.

?? What does ethics ask?
- Only what the law says.
- *What makes acts right or wrong and how we should live.
- Which religion is correct.
- What most people feel.
>> Ethics is the study of right and wrong and how to live well.

## 2
**Ethics** (or moral philosophy) is the study of what is right and wrong, good and bad, and how we ought to live. It is often divided into three levels:

- **Applied ethics**: specific issues such as medicine, war, animals, privacy and technology.
- **Normative ethics**: general theories about what makes acts right, such as the four below.
- **Metaethics**: what ethical claims mean, and whether they can be true. Is "cruelty is wrong" a fact, like "water is wet", or an expression of attitude?

The four main families of normative theory:

- **Consequentialism**: an act is right if it produces the best results. Utilitarianism, from Jeremy Bentham and John Stuart Mill, counts well-being.
- **Deontology**: some acts are required or forbidden by duties or rights, whatever the results. Immanuel Kant argued that we must never treat people merely as a means.
- **Virtue ethics**: ask what a person of good character would do (Aristotle). See [[virtue-ethics]].
- **Contractualism**: acts are wrong if they break rules that no one could reasonably reject (T. M. Scanlon, 1998).

**Where you meet it.** Hospitals, schools, companies and AI teams all write codes of ethics to guide choices that rules alone cannot settle.

**What it is not.** It is not just opinion or law, and it is not a set of fixed answers. It is a way of giving and testing reasons.

**How to think about it.** Think of each theory as a lens that brings some features into focus: results, duties, character, fair rules. This links to [[kantian-ethics]], [[virtue-ethics]] and [[care-ethics]]. Ethics also has to be careful in moving from facts to oughts ([[is-ought]]). In AI, it is the topic of [[tech-ethics]] and [[alignment]].

?? What is metaethics?
- Ethics about metals.
- *The study of what moral claims mean and whether they can be true.
- A rule for businesses.
- The ethics of a single act.
>> Metaethics asks about the nature of ethical statements, not which acts are right.

## 3
**Worked example: the trolley problem through three lenses.** Philippa Foot (1967) and Judith Jarvis Thomson (1976) discussed cases like this one. A runaway trolley will kill five people on the track. You can pull a lever to divert it to a side track, where it will kill one person.

| Lens | Question | Verdict on pulling the lever |
|---|---|---|
| Consequentialist | Which action leads to fewer deaths? | Pull: one death is better than five |
| Deontological | Is it permitted to cause a death as a means or a side-effect? Does the act treat anyone merely as a tool? | Often permitted, since the death is a side-effect of saving five, though some say it is still killing |
| Virtue | What would a wise, compassionate person do, and with what feeling? | Probably pull, with regret; the answer depends on the person and situation |

Now change the case (Thomson's "footbridge", 1985). You can save the five only by pushing a large stranger off a bridge in front of the trolley.

- **Consequentialist:** the numbers are the same, so the answer is the same.
- **Deontologist:** pushing uses the person as a means, which seems worse.
- **Observation:** most people say pull the lever but do not push the man, though the numbers are the same.

**What the exercise shows.** Our intuitions are not just about numbers, and theories must either explain the difference or explain it away. Some respond that intuitions here are unreliable, while others take them as evidence about morality.

**The lesson.** Different lenses give different answers on hard cases. Part of ethical skill is knowing which considerations are in play and giving reasons for the balance you choose.

?? Why is the footbridge case a problem for a simple counting-lives view?
- Because bridges are dangerous.
- *Most people judge pushing worse than pulling the lever even though the number of lives saved is the same.
- Because nobody is on the track.
- Because it has no solution.
>> The difference in intuitions suggests that more than outcomes matters, or that the intuitions are misleading.

## 4
**Under the hood (specialist).**

**Normative theories in more detail.**

| Theory | Source | Core claim | Standard objection |
|---|---|---|---|
| Utilitarianism | Bentham (1789), Mill (1861) | Maximise overall well-being | Can allow sacrificing individuals; hard to measure and compare well-being |
| Kantian ethics | Kant (1785) | Act only on principles you could will as universal law; treat persons as ends in themselves | Rigid when duties conflict |
| Virtue ethics | Aristotle; Anscombe (1958); Foot; Hursthouse | Right acts express virtues such as courage and justice | Guidance can seem vague |
| Contractualism | Scanlon (1998); Rawls (1971) | Right acts follow principles that no one could reasonably reject | Who counts? What of those unable to bargain, such as animals? |
| Care ethics | Gilligan (1982); Noddings | Moral life centres on attentiveness and responsibility in relationships | Can seem partial; see [[care-ethics]] |

**Metaethics.** Realists hold that there are objective moral facts ([[moral-realism]]). Relativists hold that moral truth depends on culture or person ([[moral-relativism]]). Expressivists hold that moral statements express attitudes, not facts. These positions are all defended seriously, and none is settled.

**Method.** Many philosophers seek *reflective equilibrium* (Rawls): adjust principles and judgements about cases against each other until they fit. Experimental work shows that judgements about cases such as the trolley differ across people and vary with framing ([[moral-intuitions]]). This raises questions about relying on intuitions.

**Where AI meets it.** The connection is practical and also contested.

- **Aligning systems with values.** [[alignment]] asks how to make systems act as people want. This requires choosing which values and whose. Constitutional AI (Bai and colleagues, 2022) trains a model to critique and revise its answers using a written list of principles, which turns a set of ethical statements into a training signal.
- **The Moral Machine.** Awad and colleagues (2018) collected tens of millions of decisions from people across many countries about who a self-driving car should spare, and found systematic differences between regions. The study shows what people prefer, not what is right, and critics note that crash dilemmas are rare in practice.
- **Ethics in practice.** Codes such as the Belmont Report have counterparts in AI ([[tech-ethics]], [[risk-ethics]]).

The analogy is loose in one respect: a written principle in a prompt guides a model's text, but that is not the same as the model holding a moral view.

?? What is reflective equilibrium?
- Balancing a scale.
- *Adjusting principles and judgements about cases against each other until they fit together.
- Following your first instinct.
- Voting on morality.
>> It is a method of moving between general principles and particular judgements.

## 5
**The frontier.**

**Open problems in the field.**

- **Which theory, if any?** Surveys of professional philosophers (PhilPapers, 2020) show that consequentialism, deontology and virtue ethics each have many supporters and no majority, and that the leading views overlap in practice.
- **Metaethical questions.** Whether moral facts exist, and how we could know them, is unresolved. Debunking arguments claim that our moral beliefs came from evolution and culture, not truth-tracking ([[evolution-morality]]).
- **Moral uncertainty.** How should we act when unsure which theory is right? Proposals include weighing theories by how likely they seem ([[moral-uncertainty]]).
- **Moral circle.** Who counts: animals, future generations, artificial minds ([[moral-status]]).

**Where it meets AI.**

- **Whose values?** Systems used worldwide meet different moral traditions. Aligning to a single set may exclude others, and no neutral set exists. Work on pluralistic alignment tries to handle this.
- **Machine moral reasoning.** Whether a model can do ethics, or only imitate the way people write about it, is open ([[reasoning]]).
- **Landmark works.** Rawls (1971) on justice and reflective equilibrium; Scanlon (1998) on contractualism; Awad and colleagues (2018) on the Moral Machine experiment; Bai and colleagues (2022) on Constitutional AI.

**Still unknown.** Whether there is a single correct account of right and wrong, and how to build systems that act well under disagreement about it.

?? What did the Belmont Report (1979) do?
- Banned all research.
- *Set out principles for research on people: respect for persons, beneficence and justice.
- Defined utilitarianism.
- Described the trolley problem.
>> It turned ethical thinking into practical principles after abuses such as the Tuskegee study.

