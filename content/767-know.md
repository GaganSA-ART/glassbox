@@ names-descriptions
say: A name might be a bare label attached to a thing, or it might secretly stand for a description such as "the man who did X", and philosophers still argue over which.
mixup: A name is not the same as a definition. "Aristotle" does not mean "the teacher of Alexander", because Aristotle could have lived a different life and still been Aristotle.
real: In 1970 the philosopher Saul Kripke gave three lectures at Princeton, later published as Naming and Necessity (1980). He argued that a name like "Gödel" refers to a man because of a chain of people using the name, back to a first naming, and not because speakers know a true description of him. His lectures challenged a view that many had taken from Frege and Russell.

## 1
Think of a coat hook with a label that says "Sam". You hang a coat on it. The label does not describe the coat. It does not say "blue, long, warm". It just points: this one is Sam's.

Now think of a different label: "the tallest coat". That label does describe, and if someone brings a taller coat, the label now points to a different coat.

Names such as "Sam" or "Paris" seem to work like the first label. But when you ask yourself what you really mean by "Sam", you usually pick out a few facts: "my cousin, the one who plays the cello". It feels as if the name carries those facts inside it.

Philosophers call the puzzle **names and descriptions**: is a name a bare pointer, or a hidden description?

?? What is the puzzle about names and descriptions?
- Why some names are longer than others.
- *Whether a name just points to a thing, or secretly stands for facts that describe it.
- How to translate names into other languages.
- Why people have first names and surnames.
>> The question is whether the link between a name and its bearer runs through a description or is direct.

## 2
There are two main pictures.

- **The label view.** A name refers to its bearer directly. John Stuart Mill held this in 1843: a name marks out a person without saying anything about them.
- **The description view.** A name is attached to a description, and it picks out whoever fits. Bertrand Russell (in work from 1905 onwards) went further and said an ordinary name is really a disguised description, so "Aristotle" could stand for "the pupil of Plato who taught Alexander the Great".

Gottlob Frege (1892) saw a problem for the plain label view. "Hesperus is Hesperus" is dull, but "Hesperus is Phosphorus" was a real discovery: the evening star and the morning star are the same planet, Venus. If names were only labels, the two sentences would say the same thing. Frege said a name has a **sense** (a way of presenting the thing) as well as a **reference** (the thing itself) ([[sense-and-reference]]).

**What it is not.** This is not about whether names are true or false, or about how names are spelt. It is about how a word gets linked to the world ([[semantics]]).

**How to think about it.** Ask what you would say if your favourite description of someone turned out to be false. If "Aristotle taught Alexander" were found to be a legend, would you say "so Aristotle never existed"? Most people say no: the same man, wrong story. That intuition favours the label view. But then the Hesperus puzzle returns, so each view must borrow something from the other.

?? Why did Frege think the plain label view could not be the whole story?
- Because names are always spelt wrongly.
- *Because "Hesperus is Phosphorus" is informative while "Hesperus is Hesperus" is not, though both names pick out Venus.
- Because planets do not have names.
- Because descriptions are shorter than names.
>> If a name were only its bearer, swapping one name for another with the same bearer could not change what a sentence tells you.

## 3
**Kripke's argument by hand.** Suppose the description view is right, and the only thing the name "Gödel" is linked to in your head is "the man who proved the incompleteness of arithmetic".

Now suppose, as a thought experiment, that a man called Schmidt actually proved it, and Gödel stole the proof. Walk through the two views.

| Question | Description view says | Label (causal) view says |
|---|---|---|
| Who does "Gödel" refer to when you use it? | Schmidt, because he fits the description | Gödel, the man whose name came to you through other people |
| When you say "Gödel was a thief", are you speaking of Schmidt? | Yes | No, you are speaking of the man Gödel, and you are right |
| What do most people say they would mean? | (rarely this) | (usually this) |

Most people feel the label view gets this right. This is the **semantic argument**. Kripke added a **modal argument**:

1. "Aristotle" refers to the same man in every way the world could have gone ([[possible-worlds]]).
2. "The teacher of Alexander" does not, because Aristotle might never have taught him.
3. So "Aristotle" does not mean "the teacher of Alexander".

Kripke called such names **rigid**: they keep the same bearer across all possibilities. A description such as "the tallest man in Greece" is not rigid.

**The picture Kripke offered instead.** A name is first given to someone ("baptism"). Others pick it up from those around them, intending to use it for the same person. The link is a chain of use and not a description in anyone's head.

?? In the Gödel and Schmidt story, what does the causal chain view say "Gödel" refers to?
- Schmidt, who really did the work.
- Nobody, since the description is false.
- *The man Gödel, because the name reached the speaker through a chain of use that began with him.
- Whichever man is most famous.
>> On the chain view the reference is fixed by how the name was passed on, not by the facts the speaker believes.

## 4
**Under the hood (specialist).** The formal core is the idea of a **rigid designator**: an expression that picks the same object at every possible world where it exists. In symbols, for a name $n$ and a description $D$, the sentence $\Box(n = \text{the } x\ D(x))$ is false for most names, which is the modal argument in a line ([[possible-worlds]]).

**The main refinements.**

- **Reference fixing versus meaning.** Kripke allowed that a description can fix the reference at the start ("let 'Neptune' name whatever planet causes these disturbances in Uranus's orbit") without being what the name means afterwards.
- **Two-dimensional semantics** (Chalmers, Jackson, Stalnaker): each name gets two roles, one depending on how the actual world turns out and one on how the world might have been. This tries to keep Kripke's results while explaining why "Hesperus is Phosphorus" is informative.
- **Gareth Evans' counterexample (1973).** The name "Madagascar" came from Marco Polo's report of a part of mainland Africa, but became the name of the island. Reference can drift. A pure first-baptism chain must therefore be supplemented by what speakers currently intend.
- **Causal-historical difficulties.** A chain must be defined: how much must each link know? Fictional and empty names ("Vulcan", the proposed planet inside Mercury's orbit) cause further trouble.

**Evidence from psychology.** Machery, Mallon, Nichols and Stich (2004) tested versions of the Gödel case in different countries and reported that more East Asian than Western participants gave answers that suit the description view. Later work has found mixed results, and some critics argue the cases were worded in ways that invite confusion, so the finding is contested.

**Where AI meets it.** Systems that must work out which person or thing a name points to face the same problem in practical form. A [[knowledge-graphs|knowledge graph]] gives each entity a unique identifier, much as Kripke's rigid designators keep one bearer across contexts. Choosing the right identifier for the name "Paris" in a sentence, however, uses context, which is a description-style method: the words around the name are matched with facts stored about each candidate. So real systems mix both pictures. The analogy is loose, though. A database identifier is a label by decision, while Kripke's chain is a fact about human practice. Word [[embedding|embeddings]] also let a [[language-model]] use names without any stored link to a person, which raises the question of whether its words refer at all.

?? What problem does Evans' Madagascar example raise for a simple causal chain view?
- Names never change.
- *Reference can drift away from the original baptism, so the first naming is not the whole story.
- Islands cannot be named.
- Descriptions are always false.
>> A name can come to be used for a different thing than the one first named, so current speaker intentions matter too.

## 5
**What is settled.** Almost no one now thinks a name is a short description known to every speaker. Kripke (1980) and Putnam (1975) on natural kinds changed the field. Almost no one thinks the plain label view is complete either, because of Frege's puzzle.

**Open problems in the field.**

- How to explain the informativeness of identity statements without bringing back descriptions: Russellian "naive" views, Fregean views and two-dimensional views each pay a different cost.
- How empty names and fictional names ("Sherlock Holmes") work.
- How much of the intuitions that drive the arguments is shared across languages and cultures. The experimental work by Machery and colleagues (2004) started a long dispute about whether philosophers' intuitions are the same as other people's.

**Where AI sharpens the question.** Mandelkern and Linzen (2024) asked whether the words of a language model refer to things. They argued that, on a causal-historical view like Kripke's, a model's words can refer, because the model is trained on text produced by people whose words are linked to the world, so the chain of use continues into the model. Critics argue that a system with no contact with the world beyond text does not fit the picture. Practical work on entity linking and on [[hallucination|hallucinated]] names, for example invented references that look real, makes the abstract question concrete: a name that looks right but has no bearer.

Open: whether reference needs contact with the world, and whether a trained model counts as a link in a chain of use.

?? Which view did Kripke's modal argument oppose?
- That names exist.
- *That a name means a description such as "the teacher of Alexander".
- That names are sometimes rigid.
- That planets can be named.
>> Because Aristotle could have lived differently, no ordinary description gives the meaning of his name.

@@ necessary-sufficient
say: A condition is necessary if the thing cannot happen without it, and sufficient if having it guarantees the thing; a condition can be one, both or neither.
mixup: "Needed" and "enough" are easy to swap. Oxygen is needed for fire but not enough for one, and "if you have a fire, you have oxygen" is a different claim from "if you have oxygen, you have a fire".
real: In Barnett v Chelsea and Kensington Hospital (1969), three night watchmen drank tea that had been laced with arsenic, and one of them, William Barnett, went to the hospital. The doctor on duty sent him home without seeing him, and Barnett died hours later. The court held that the doctor's carelessness was not the cause of death, because the poison would have killed Barnett even if he had been treated: seeing him would not have been enough to save him.

## 1
To bake a cake you need flour. If there is no flour, there will be no cake. Flour is **necessary**.

But a bag of flour on the table does not give you a cake. You also need eggs, sugar, heat and someone to mix. Flour is not **sufficient**.

Now imagine a magic button that, whenever it is pressed, always produces a cake. Pressing the button is **sufficient**: nothing else needs to be added. But it is not necessary, since you can also bake by hand.

Two simple questions will sort any case:

- Can the thing happen **without** this? If not, it is necessary.
- Does having this **guarantee** the thing? If so, it is sufficient.

?? Which is true of a bag of flour and a cake?
- It is sufficient but not necessary.
- *It is necessary but not sufficient.
- It is both.
- It is neither.
>> There is no cake without flour, but flour alone does not make one.

## 2
**Necessary:** B is a necessary condition for A if A cannot happen without B. **Sufficient:** B is a sufficient condition for A if B alone guarantees A. The two point in opposite directions.

| Claim | In words | Form |
|---|---|---|
| B is sufficient for A | Having B is enough | If B, then A |
| B is necessary for A | No A without B | If A, then B |

When both hold, we say A **if and only if** B. A definition tries to give conditions that are together necessary and sufficient: a triangle is a closed flat shape with exactly three straight sides, and anything with those properties is a triangle ([[conditionals]]).

**Where you meet it.** In law, a licence is needed to drive, but does not make you safe. In safety rules, a seat belt is needed to be legal but does not guarantee survival. In recipes and in science, we look for the conditions a result depends on.

**How to think about it.** Always ask which way the arrow points. Most everyday mistakes, such as "you have a degree so you must be clever", treat a necessary condition as if it were sufficient, or the other way round. This idea is the bridge between plain claims ([[statements-claims]]) and the "if... then" structure of arguments.

?? A driving licence is needed to drive legally. What follows?
- Anyone with a licence is a safe driver.
- *Without a licence you cannot drive legally, but having one does not by itself make you a safe driver.
- Safe drivers do not need licences.
- The licence causes safe driving.
>> It is a necessary condition for legal driving but not a sufficient condition for safe driving.

## 3
**Sorting conditions by hand.** Take the claim "x is a square". Check each candidate condition against a few shapes.

| Condition | Is every square like this? (necessary?) | Does every shape like this form a square? (sufficient?) | Verdict |
|---|---|---|---|
| Has four sides | Yes | No: a long rectangle has four sides | Necessary only |
| Has four right angles | Yes | No: a rectangle has them | Necessary only |
| Has four equal sides | Yes | No: a rhombus has them | Necessary only |
| Has four equal sides and four right angles | Yes | Yes | Necessary and sufficient |
| Is a shape | Yes | No | Necessary only |
| Has four equal sides and four equal angles | Yes | Yes | Necessary and sufficient |

The last two rows give different definitions of the same category: there can be more than one correct set of necessary and sufficient conditions.

**A causal case.** A match lights when it is struck, dry, and oxygen is present. Each is necessary. Together they are sufficient. Remove any one and the fire fails, which is how we find which conditions are needed: by seeing what happens when each is taken away.

**The "but-for" test.** Courts ask: but for the defendant's act, would the harm have happened? If it would have happened anyway, the act was not necessary for the harm, as in the arsenic case.

?? A rectangle has four right angles. Is "has four right angles" sufficient for being a square?
- Yes, since every square has four right angles.
- *No, because a rectangle that is not a square also has four right angles.
- Yes, because rectangles are squares.
- It is neither necessary nor sufficient.
>> Squares all have four right angles, but so do other rectangles, so the condition is necessary and not sufficient.

## 4
**Under the hood (specialist).** In logic, "B is sufficient for A" is $B \to A$, and "B is necessary for A" is $A \to B$. By the contrapositive, $A \to B$ is the same as $\neg B \to \neg A$: no B, no A. A statement and its **converse** ($B \to A$ versus $A \to B$) are different, and mixing them up is a standard fallacy ([[conditionals]]).

**Causes are rarely one condition.** Mackie (1965) proposed that an ordinary cause is an **INUS condition**: an *I*nsufficient but *N*ecessary part of a condition which is itself *U*nnecessary but *S*ufficient for the effect. A short circuit is an insufficient part of a set (wiring, flammable material, no sprinkler) that is sufficient for a fire, though a different set might also be sufficient. This explains why we call something "the cause" while knowing that it needed other things to be present.

**Methods that use the idea.**

- **Mill's methods** (1843): the method of agreement looks for a condition present whenever the effect is (a candidate necessary condition); the method of difference compares a case with the effect and one without.
- **Probabilities of causation.** Pearl (2000) defined a probability of necessity (would the effect have failed without the cause?) and a probability of sufficiency (would the cause have produced the effect?), which can be bounded from data.
- **Concept theories.** Not every category has necessary and sufficient conditions. Wittgenstein noted that games have overlapping "family resemblances", and Rosch (1970s) found people judge category membership by closeness to a typical example (a robin is more typical of "bird" than a penguin is).

**Where AI meets it.** Explaining a model's decision uses both directions. The Anchors method (Ribeiro, Singh and Guestrin, 2018) searches for a small set of features that is, with high probability, sufficient for the model to give its prediction. Counterfactual explanations (Wachter, Mittelstadt and Russell, 2017) ask what minimal change would be necessary to flip the decision ("your loan would be approved if your income were this much higher") ([[explain-predictions]]). Symbolic rules in [[expert-systems]] are written as sufficient conditions ("if these symptoms, then this disease"). The analogy to classical definitions is loose: learned models give probabilities, so "sufficient" means "almost always" and not "guaranteed".

?? What does Mackie's INUS condition capture?
- That every cause is both necessary and sufficient.
- *That an ordinary cause is a needed part of a set of conditions that together are enough, though other sets could also be enough.
- That causes do not exist.
- That a cause is always a single event.
>> It explains how we can call something the cause even though it needed other things in place to work.

## 5
**Open problems in the field.**

- **Can concepts be defined at all?** Gettier (1963) showed that the long-standing account of knowledge as justified true belief, which was offered as necessary and sufficient conditions, has counterexamples: cases where all three hold, but we hesitate to say the person knows. Attempts to repair the analysis have repeatedly met new counterexamples, and Williamson (2000) argued that knowledge should be treated as a basic notion, not analysed into parts ([[what-is-knowledge]]). Many philosophers now doubt that most interesting concepts have such definitions.
- **Causation.** INUS accounts, counterfactual accounts (Lewis, 1973) and interventionist accounts all handle the necessary-or-sufficient question differently, and cases of pre-emption (a backup cause that would have acted had the first not) are still debated ([[counterfactuals]]).

**Where it meets AI.** Whether a model's decision "depended on" a feature in a necessary or sufficient sense is the core of explanation methods, yet they can disagree: a feature can be sufficient in one explanation and unnecessary in another, because many features are correlated. Work on the probability of necessity and sufficiency in causal inference (Pearl) is one route to making explanations precise ([[causal-graphs]]). Another open question is whether the categories a model learns have crisp conditions at all, or work more like prototypes, as Rosch described for people.

Open: whether most useful categories can be defined by conditions, and how explanations of learned systems can say what was truly needed.

?? What did Gettier (1963) show?
- That knowledge does not exist.
- *That justified true belief is not sufficient for knowledge, because some cases meet all three conditions and still seem not to be knowledge.
- That belief is not necessary for knowledge.
- That all definitions are false.
>> The proposed necessary and sufficient conditions for knowledge turned out to have counterexamples.

@@ negative-positive-rights
say: Negative rights stop others interfering with you, while positive rights give you a claim to something that others must provide.
mixup: The split is not between "civil" rights that cost nothing and "social" rights that cost money. Even a right to be left alone needs courts and police, which are paid for by someone, so the line between the two kinds is blurrier than it looks.
real: In 1948 the United Nations adopted the Universal Declaration of Human Rights, which listed both kinds side by side. Cold-war politics then split them: in 1966 two separate treaties were adopted, one on civil and political rights (largely about not being interfered with) and one on economic, social and cultural rights (largely about being provided with things like education and health care). The second treaty asks states to realise these rights progressively, as resources allow, which shows how the practical difference between the kinds was understood.

## 1
Picture a fence around your garden. A negative right is like the fence: it says others must keep out. Nobody has to do anything for you except stay away. The right not to be searched without a reason is like this.

Now picture a village well. A positive right is like a promise that you will get water. For that promise to be kept, someone has to dig the well, keep it clean and carry the water if you cannot. The right to education works like this: schools, teachers and money must exist.

So a **negative right** is a shield against others. A **positive right** is a claim on others for help.

?? Which is a negative right?
- A right to free school meals.
- *A right not to be searched without a reason.
- A right to a house.
- A right to health care.
>> It asks others to refrain; the other three ask someone to provide something.

## 2
A **negative right** is a right that others not interfere: not to be assaulted, searched, silenced or imprisoned without cause. It is met when people simply refrain.

A **positive right** is a right to receive something: education, health care, a fair trial, protection. It is met only when some person or institution acts and spends resources.

Isaiah Berlin (1958) made a similar split between negative liberty (freedom from interference) and positive liberty (freedom to achieve things).

**Why it matters.** The two kinds are treated differently in law and in politics. Constitutions often protect negative rights strongly, while positive rights are argued over, because they need taxes and organisation ([[public-goods]]). Many disputes about welfare, health systems and privacy rest on which kind of right is at stake.

**What it is not.** It is not the same as "rights you are born with" and "rights granted by law". Both kinds can be either.

**How to think about it.** Ask who has to do what for the right to be real. If the answer is "everyone just has to leave you alone", it is negative. If it is "someone has to build, pay or deliver", it is positive. The question connects the general idea of [[rights]] to questions of cost, shared resources and the limits of what governments can provide.

?? Why are positive rights often more disputed than negative ones?
- They are less important.
- *They need resources, so someone must be taxed or organised to provide them.
- They are always unwritten.
- They apply only to children.
>> Providing education or health care costs money, which raises questions of who pays and how much.

## 3
**Mapping the duties.** Take one right and ask who owes what.

| Right | Who must act | What they must do | Does it cost money to protect? |
|---|---|---|---|
| Not to be searched without a warrant | Police | Refrain | A little: courts to issue warrants and review cases |
| Not to be attacked | Everyone, and the state | Refrain, and punish those who do not | Yes: police and courts |
| To a fair trial | The state | Provide judges, lawyers, courtrooms | Yes |
| To primary education | The state | Provide schools and teachers | Yes, a lot |
| To free speech | Everyone | Refrain; the state also protects speakers from threats | Some |

**What the table shows.** Henry Shue (1980) argued that every basic right brings three kinds of duty: to **avoid** harming people, to **protect** them from others, and to **aid** them when they cannot manage alone. A "negative" right to life needs police (protect) and sometimes rescue services (aid). Holmes and Sunstein (1999) made the same point with costs: protecting even property rights requires a funded legal system.

**A tiny check.** Suppose a country spends nothing on courts. Your right not to be robbed still exists on paper, but you cannot enforce it. So the clean split of "free" negative rights and "expensive" positive rights fails.

?? According to Shue, what duties does a right such as the right to life bring?
- Only a duty to avoid harming.
- *Duties to avoid harm, to protect from harm and to aid people in need.
- Only a duty to pay taxes.
- No duties at all.
>> The negative duty is only the first of three, and the other two need action.

## 4
**Under the hood (specialist).** Wesley Hohfeld (1913) analysed a right as a set of linked positions. A **claim-right** of A against B means B owes A a duty. The two kinds of rights are then differences in the content of the duty: a negative duty (to refrain) or a positive duty (to act).

**Legal practice.**

- **The two treaties.** The 1966 International Covenant on Civil and Political Rights asks states to respect and ensure rights now, while the Covenant on Economic, Social and Cultural Rights asks for steps to realise rights progressively "to the maximum of available resources".
- **Can courts enforce positive rights?** In South Africa's constitution, rights to housing, health care and water are written in. In *Government of the Republic of South Africa v Grootboom* (2000), the Constitutional Court did not set a fixed amount but held that the state's housing programme was unreasonable because it made no provision for people in desperate need. In *Soobramoney* (1997), it declined to order dialysis for a patient, citing limited resources. Courts review reasonableness, not a minimum service.
- **Negative rights collide too.** Free speech and privacy of different people can conflict, so they are balanced by courts.

**Critiques.** Some libertarians (Nozick, 1974) hold that only negative rights are real. Others (Sen) argue that real freedom needs capabilities, which are positive. Holmes and Sunstein argue that the distinction cannot do the work some want it to do.

**Where AI meets it.** Digital cases fall in both camps. A right to privacy and against surveillance is mainly negative: do not collect or search data without cause ([[privacy-right]]). A claim to access, such as to a fair assessment in a benefits decision, or to be helped by a human when a system fails, is positive, because someone must supply the service. The "right to explanation" in the EU's data protection rules (GDPR) is argued over: Goodman and Flaxman (2016) suggested the rules might create something like it, while Wachter, Mittelstadt and Floridi (2017) argued that the law gives no such general right. The split is useful but loose here, because most digital rights mix both kinds ([[fairness]]).

?? In the Grootboom case (2000), what did South Africa's Constitutional Court examine?
- Whether free speech had been violated.
- *Whether the government's housing programme was reasonable in how it treated people in desperate need.
- Whether private property should be abolished.
- Whether dialysis should be free for everyone.
>> The court reviewed the reasonableness of the state's policy, a typical way courts handle positive rights.

## 5
**Open problems in the field.**

- **Where to draw the line.** If every right has both negative and positive sides (Shue, 1980; Holmes and Sunstein, 1999), then the distinction may be of degree, and how much it should guide policy is disputed.
- **Enforcing positive rights.** Courts hesitate over budgets, since the democratic branch sets priorities. Systems such as South Africa's and India's have developed reasonableness review and orders to design plans, with mixed results.
- **Duties to people far away.** Positive rights across borders (to food, to vaccines) raise the question of who owes what to whom. Singer (1972) argued that we owe aid at modest cost to ourselves; others stress special obligations to compatriots.

**Where it meets AI.** New questions are open: whether people have a claim to be told that a decision was made by an automated system, to contest it, or to a human alternative (the EU's AI Act of 2024 gives some such protections, within limits). Whether a right to access to digital services or to AI tools could be a positive right, as a right to education is, is argued but not settled. The Holmes and Sunstein insight applies: protecting privacy in practice needs regulators, audits and technical work, which cost money.

Open: whether the two-kinds distinction still earns its place, and how far positive rights can be enforced by courts.

?? What did Holmes and Sunstein argue about the cost of rights?
- Only positive rights cost money.
- *Protecting even negative rights, such as property, relies on a funded legal system, so no right is free.
- Rights should never be enforced.
- Costs do not matter in law.
>> Courts and police are paid for by taxes, so the old split between free and costly rights is too simple.

@@ observation-theory
say: What we see is shaped by what we expect, so observation and theory are tied together and cannot be fully pulled apart.
mixup: Theory-laden does not mean "anything goes". Expectations shape what you notice and how you describe it, but the world can still surprise you, and a good experiment is built so that it can.
real: In 1903 the French physicist René Blondlot reported a new kind of radiation, N-rays, and many French laboratories reported seeing them as a faint brightening of a spark. In 1904 the American physicist Robert Wood visited Blondlot, secretly removed the key prism from the apparatus, and found that Blondlot went on reporting the same observations. N-rays were soon abandoned, a classic case of expectation shaping what trained observers believed they saw.

## 1
Look at a drawing that can be either a duck or a rabbit. At first you see a duck. Someone says "rabbit", and suddenly the same lines make a rabbit's ears. Nothing on the page changed. What you expected changed what you saw.

Scientists face this all the time. A doctor looking at an X-ray sees a small shadow and thinks "early tumour". A student sees only grey smudges. A physicist looking at a trail of bubbles in a detector sees a particle passing through.

So the question is whether any observation is ever free of ideas. The usual answer is that it is not completely free, which ties **observation** and **theory** together.

?? What does the duck-rabbit drawing show?
- That drawings are always wrong.
- *That the same input can be seen in different ways depending on what you expect.
- That rabbits are ducks.
- That only artists can see shapes.
>> The lines never change; the interpretation does.

## 2
**Theory-laden observation** is the view that what we observe, and how we describe it, depends on the concepts, expectations and background knowledge we bring. Norwood Russell Hanson (1958) used an example: Tycho Brahe and Johannes Kepler watch the sun rise. Tycho believed that the sun moves round a fixed Earth, and Kepler believed that Earth turns. Do they see the same thing? Their eyes receive the same light, but one sees the sun rising and the other sees the horizon dropping away.

**Why it matters.** Science tests theories against observations ([[scientific-method]]). If observations are shaped by the theory under test, it seems that the test could be rigged.

**What it is not.** It is not the claim that perception is arbitrary. Nor is it the claim that observation reports are impossible to check. It is also different from a deliberate lie.

**How to think about it.** Think of two layers. The lowest layer is raw sensation, which a trained and untrained person share. The upper layers are the descriptions, which depend on training. Most of science works in the upper layers. The idea joins [[perception-knowledge]] (how the senses give us knowledge) to the later puzzles of [[underdetermination]] and of [[paradigms|scientific revolutions]].

?? Why does theory-laden observation matter for science?
- It proves science is false.
- *Tests of a theory use observations, and if those are shaped by the theory, the test may not be neutral.
- It shows eyes do not work.
- It only matters in art.
>> The tie between what we see and what we expect raises the risk of circular testing.

## 3
**Bruner and Postman's cards (1949), step by step.** The experiment is a classic walk-through.

1. Participants are shown playing cards for very short, controlled times, which are lengthened bit by bit until they name the card correctly.
2. Most cards are ordinary. A few are anomalous: a red six of spades, a black four of hearts.
3. Participants name ordinary cards quickly, at short exposures.
4. For anomalous cards, they often named them as normal: the red spade was called a six of spades or a six of hearts, without noticing the oddity. Some saw a "brownish" or "purple" blend.
5. With longer exposures, most noticed that something was wrong, and many then identified the card quickly.
6. Some people took far longer and showed distress ("I can't make that suit out").

**Reading the result.** Expecting normal cards made the unusual hard to see. The result did not stop people seeing eventually, which shows the world can break through an expectation. Kuhn (1962) cited this experiment as a model for how scientists first overlook anomalies.

**A hand-made version.** Look at "Paris in the the spring". Many readers miss the repeated word, because expectation fills in a sensible sentence.

?? In the Bruner and Postman experiment, what happened with a red six of spades?
- Everyone named it instantly.
- *Many people at first named it as a normal card, and only longer exposure revealed the oddity.
- Nobody ever identified it.
- It was banned from the pack.
>> Expectations made the odd card hard to see, but enough time let the evidence win.

## 4
**Under the hood (specialist).** There are two layers of debate.

**Philosophy of science.** Hanson (1958), Kuhn (1962) and Feyerabend argued for strong theory-ladenness. Duhem (1906) had noted that observing with an instrument already assumes theories about the instrument. Against this, Fodor (1984) argued that perception is partly **modular**: low-level visual processing is not changed by belief. Seeing the Müller-Lyer lines as unequal persists even when you measure them and know they are equal, so some perception resists theory. Others, such as Churchland, defended more penetration. Bogen and Woodward (1988) distinguished **data** (records of what an instrument does) from **phenomena** (what a theory explains), arguing that theories connect to phenomena through layers of data analysis, not to raw observation.

**Psychology and neuroscience.** Perception is increasingly modelled as **inference**: the brain combines sensory input with prior expectations, as in Bayesian or predictive-processing accounts ([[bayes]]). Whether beliefs genuinely change perception itself (**cognitive penetration**) or only attention and memory is disputed. Pylyshyn (1999) argued for a cognitively impenetrable early vision, while Firestone and Scholl (2016) reviewed many reported top-down effects and argued that most could be explained by pitfalls in the experiments, such as demand effects. Evidence continues to be argued on both sides.

**Where AI meets it.** Machine learning makes observation visibly theory-laden. A classifier trained for medical images learns from labels that experts have supplied, so it inherits their categories and mistakes ([[image-labels]]). Crawford and Paglen (2019) examined the labelling of images in the ImageNet database, whose categories came from the WordNet word list, and showed that some person categories embedded judgements. A model "sees" through its training, in the way a doctor sees through medical training, though the likeness is loose: a model has no expectation in the human sense, only learned statistical patterns ([[vision-basics]]).

?? What did Bogen and Woodward (1988) distinguish?
- Facts and fiction.
- *Data, the records of instruments, and phenomena, the things theories explain.
- Theory and law.
- Seeing and hearing.
>> Theories predict phenomena, and a chain of data analysis links phenomena to the raw records.

## 5
**Open problems in the field.**

- **Cognitive penetration.** Do beliefs, desires and emotions change what we see, or only what we attend to and report? Evidence from perception studies, from Pylyshyn (1999) to Firestone and Scholl (2016), has not settled it.
- **The consequences for science.** If observations are theory-laden, how can a theory be refuted? Popper, Lakatos and others proposed replies, and modern accounts stress that experiments can be built so that the result is not what the theorist expects ([[scientific-method]]).
- **Replication.** The N-rays case and later disputes motivated blinding and pre-registration, designed to stop expectations steering data ([[replication-crisis]]).

**Where it meets AI.** Three questions are live. First, data labelled by humans carries their theories; Crawford and Paglen (2019) argued that classification systems encode social assumptions. Second, models trained on text and images learn expectations that may shape how they "describe" an input, for example in medical imaging, where a suggestion from an AI system can sway the judgement of the human reader. Third, science itself uses machine learning to find patterns in data, and what the model counts as a signal is again shaped by choices in its design. Whether a learned system could ever see without prior assumptions is doubtful: all learning needs some.

Open: how far belief really reaches into perception, and how to build tests whose results are not decided in advance by the theories being tested.

?? What did Robert Wood do to Blondlot's apparatus in 1904?
- Added a second prism.
- *Secretly removed the key prism, after which Blondlot still reported seeing N-rays.
- Smashed the lamp.
- Replaced the screen with a mirror.
>> The unchanged reports showed that expectation, not radiation, was producing the observations.

@@ other-minds
say: We cannot directly see anyone else's experience, so we ask how we know that others have minds, and the usual answer is an inference from behaviour and similarity.
mixup: The problem of other minds is not a doubt that your friends are real, or a claim that they are robots. It asks what the evidence is, and whether that evidence is as good as we assume when we reach beyond people.
real: In July 2012 a group of neuroscientists meeting at Cambridge signed the Cambridge Declaration on Consciousness. It said that the evidence shows humans are not unique in having the brain structures that produce conscious states, and that other animals, including all mammals and birds and some others such as the octopus, also have them. It was a public statement of an inference we make from biology and behaviour, since no one can directly check another creature's experience.

## 1
You know what a toothache is like because you have had one. You can feel it from inside. But when your friend winces and holds her jaw, you cannot feel her ache. All you can see is the wince.

Still, you are sure that she is in pain. Why? She is built like you, she says "ow", she acts the way you act when you hurt, and she tells you where it hurts. You reason from your own case to hers.

This is the puzzle of **other minds**. Everyone's experience is private, and we can only see behaviour from outside. So how can we be sure that anybody else feels anything at all? Most of us never doubt it, but a good explanation of why we are right is harder than it looks, and it matters more once we ask about animals or machines.

?? Why is it hard to be sure that someone else is in pain?
- Because people never tell the truth.
- *Because experience is private: we feel our own, but can only observe other people's behaviour.
- Because pain is not real.
- Because doctors cannot measure anything.
>> We have direct access to our own feelings only, and for everyone else we must infer.

## 2
The **problem of other minds** asks what justifies our belief that other beings have conscious experience like ours. We have direct access to one mind only: our own.

**The main answers.**

- **Argument from analogy** (J. S. Mill, 1865). Other people behave as I do when I am in pain, and they have bodies like mine. So probably they have feelings like mine.
- **Inference to the best explanation.** The best explanation of all the behaviour, speech and biology of other people is that they have minds. A world full of "empty" lookalikes is a worse explanation.
- **Wittgenstein's view.** The meaning of words such as "pain" is tied to public behaviour, so doubting that others have feelings misunderstands how the word works ([[mental-states]]).
- **Direct perception.** Some philosophers hold that we see anger in a face, not infer it.

**Why it matters.** The question reaches beyond people. We decide about animals, babies, patients who cannot speak, and now machines in the same way: from behaviour, structure and similarity ([[animal-minds]], [[machine-minds]]).

**How to think about it.** Think of it as a general case of the worry about what we cannot check from outside ([[scepticism]]). Our confidence about other people is very high, but it comes from many similar cases, and it weakens as the creature becomes less like us.

?? What is the argument from analogy?
- Other people look like pictures.
- *Others behave and are built like me, and I have experiences, so they probably do too.
- Only machines are like me.
- We should doubt everything.
>> It reasons from my own case, where I know there is experience, to similar cases.

## 3
**The argument from analogy, laid out.**

1. When I am in pain, my body is in a certain state, and I behave in certain ways (wince, cry out).
2. Other people have bodies like mine in these states and behave in the same ways.
3. In my own case, the states and behaviour go with a feeling.
4. So, probably, in their case they go with a feeling too.

**Where it is weak.** It generalises from a single case, my own. If I had met one red apple and concluded that all apples are red, you would object. The reply is that it is a very good match, with many similar features, and that the alternative explanations are strained.

**The better-looking version.** Treat it as a choice between two explanations of a friend's wince.

| Explanation | Needs us to accept | Fits the facts |
|---|---|---|
| She feels pain, as I do | Other beings like me are conscious | All of them: wince, words, brain scan, evolution |
| She is an empty lookalike | Behaviour exactly like mine with no feeling behind it, for every person | The facts, but only by adding a hidden difference no one can find |

The first is simpler. We prefer it for the same reason that scientists prefer explanations that do not need an unseen extra.

**Applying it to a chicken.** The match is weaker: similar nerves and pain-avoiding behaviour, but a very different brain. So the argument gives a lower but real confidence, and different answers for an octopus, an insect and a thermostat.

?? What is the main weakness of the argument from analogy?
- It uses too many people.
- *It generalises from one case, my own, to everyone else.
- It denies that behaviour exists.
- It only works on animals.
>> A conclusion about all beings rests on a sample of one, which the second explanation tries to repair.

## 4
**Under the hood (specialist).** The problem has three layers of method.

**Philosophical positions.** Beyond analogy and best explanation, there is the thought experiment of the **philosophical zombie** (Chalmers, 1996): a being physically identical to you with no inner experience. If zombies are conceivable, behaviour never settles the question. Physicalists reply that zombies are not truly possible. Nagel (1974) argued that even for a bat, we cannot know what the experience is like from the inside, though we may believe that there is one.

**Scientific methods.** Researchers use behavioural tests and brain evidence to infer minds in others.

- **Mirror self-recognition** (Gallup, 1970): chimpanzees touch a mark on their own face seen in a mirror. Many species fail, which may reflect the test and not the lack of a self.
- **Theory-of-mind tests** (Premack and Woodruff, 1978; later false-belief tasks) ask whether a creature tracks what others know ([[theory-of-mind]]).
- **Pain evidence in animals.** Researchers look for trade-offs (an animal gives up food to avoid a shock), learning to avoid a pain, wound-guarding, and responses to painkillers.
- **Brain-based indicators.** For patients, measures of brain responses to commands can reveal awareness that is hidden from outward behaviour, as in studies of people diagnosed as unresponsive.

**Where AI meets it.** Chatbots make the problem sharp, since their fluent speech about feelings comes from training on human writing, so it is weak evidence of anything inside ([[language-model]]). Birch (2024) calls this a "gaming" problem: a system can imitate the signs we use as evidence without having what they show. Butlin, Long and colleagues (2023) surveyed leading theories of consciousness and drew from them a list of indicator properties that one could look for in AI systems (such as recurrent processing or a global workspace), concluding that no current system clearly satisfied them. The old [[turing-test]] is a behaviour-only test, so it is the argument from analogy in its weakest form. The comparison with animals is loose: animals share an evolutionary origin and a body with us, which a model does not.

?? Why is a chatbot's claim to have feelings weak evidence that it does?
- Because chatbots cannot speak.
- *Because it is trained on human writing about feelings, so it can produce such words without the experience behind them.
- Because feelings can be measured only in words.
- Because all claims about feelings are false.
>> The usual evidence (talk about feelings) is exactly what a text-trained system can reproduce.

## 5
**Open problems in the field.**

- **No agreed theory of what consciousness is.** Competing accounts, such as global workspace theories and integrated information theory, give different answers about which beings have it. An adversarial collaboration, run by the Cogitate Consortium (2023 onwards), tested predictions of the two theories in brain-imaging experiments, and reported results that did not clearly fit either, which fits the view that the field is still open ([[consciousness]]).
- **Where the line falls for animals.** The Cambridge Declaration (2012) and the New York Declaration on Animal Consciousness (2024) said there is at least a realistic possibility of experience in many animals, including some invertebrates. Not all researchers accept this, and the evidence is hard for creatures with very different nervous systems ([[sentience]]).
- **The hard problem.** If experience is not fixed by physical facts, as some argue, then no amount of behavioural evidence could settle it ([[mind-body]]).

**Where it meets AI.** Sebo and Long (2023) argued that there is a non-negligible chance that some AI systems could be conscious by around 2030, and that we should begin to prepare, while many researchers think current systems are far from it. Searle's Chinese room argument says that running the right program is never enough for understanding ([[chinese-room]]). Functionalists reply that what matters is the organisation, not the material ([[functionalism]]). Lemoine's 2022 claim that Google's LaMDA was sentient showed how easily fluent talk can persuade an observer.

Open: what evidence could ever show that a very different kind of system has experience, and whether a system built to sound human can be tested honestly.

?? What did the Cogitate Consortium's adversarial collaboration report about two leading theories of consciousness?
- That one theory was proven and the other disproven.
- *That the results did not clearly support either theory, so the question remains open.
- That consciousness had been measured in chatbots.
- That brain imaging was impossible.
>> Both theories made predictions that were tested head to head, and neither came out cleanly confirmed.

@@ paradigms
say: Thomas Kuhn argued that science runs inside shared frameworks that are sometimes replaced in sudden shifts, not just added to bit by bit.
mixup: A paradigm shift is not any big change or good idea. Kuhn meant a change in the basic framework a whole field works in, such as the standards, methods and examples, which makes old and new work hard to compare. The phrase is now used far more loosely than he used it.
real: In the 1910s Alfred Wegener argued that the continents had slowly drifted apart, and most geologists rejected the idea because he offered no convincing mechanism. In the 1960s, evidence from the sea floor, including Harry Hess's seafloor spreading (1962) and the magnetic stripes mapped by Vine and Matthews (1963), led within about a decade to the near-universal acceptance of plate tectonics. Geology had changed its framework, which makes it a favourite example of a scientific revolution.

## 1
Imagine a whole town agrees on how to make maps. They use the same symbols, the same scale, the same ideas about what the world looks like. Every year, mapmakers fill in more details. That is steady, useful work.

One day some travellers return with measurements that do not fit. At first the mapmakers add patches and exceptions. The patches pile up. Then a new young group proposes a completely different way of drawing the world, and bit by bit the town switches. The old maps are not just corrected: the rules for what counts as a good map have changed.

The historian of science Thomas Kuhn said that science works like this. Most of the time, researchers work inside a shared framework, called a **paradigm**. Sometimes the framework itself is replaced in a **revolution**.

?? What did Kuhn say happens during a scientific revolution?
- Scientists simply add more facts.
- *The framework a field works within is replaced, not just extended.
- Every old result is proven false.
- Science stops.
>> A revolution changes the shared rules and examples, not only the stock of facts.

## 2
In *The Structure of Scientific Revolutions* (1962), Kuhn described a cycle.

1. **Normal science**: researchers work inside a paradigm, solving puzzles it defines, using its methods and its standard examples.
2. **Anomalies**: some results do not fit. Usually they are set aside or explained away.
3. **Crisis**: when anomalies grow serious, the framework loses authority and rival ideas appear.
4. **Revolution**: a new paradigm wins over the field, often with younger researchers leading.
5. **New normal science** begins inside the new framework.

**Incommensurability.** Kuhn claimed that rival paradigms can be hard to compare directly, because they use the same words with different meanings (as "mass" and "planet" changed meaning) and disagree on what counts as a good explanation.

**Why it matters.** It challenged the simple picture of science as a steady accumulation of facts judged by neutral rules ([[scientific-method]]). It also connected to the claim that observations are shaped by theories ([[observation-theory]]).

**What it is not.** Kuhn did not say that science is irrational or that any view is as good as another. He accepted that later science solves more problems. Critics asked whether his picture left room for rational choice between paradigms.

?? What does "incommensurability" mean for Kuhn?
- Rival paradigms cannot both be wrong.
- *Rival paradigms can be hard to compare directly because their terms, methods and standards differ.
- Scientists never agree.
- New paradigms always match old ones.
>> The same words and standards do not carry cleanly from one framework to another.

## 3
**One case, worked through: burning and weighing.** Compare two frameworks in 18th century chemistry.

| | Phlogiston view | Oxygen view (Lavoisier) |
|---|---|---|
| What burning is | A substance, phlogiston, leaves the material | The material combines with oxygen |
| A metal heated in air | Loses phlogiston and becomes a calx | Gains oxygen and becomes an oxide |
| Prediction for weight | Should get lighter | Should get heavier |
| Observation (careful weighing) | The calx is heavier | The calx is heavier |

**Step by step.**

1. A normal-science chemist working in the phlogiston paradigm sees that the calx weighs more.
2. This is an anomaly. Some defenders suggested phlogiston had negative weight, an adjustment that kept the framework working.
3. Lavoisier's framework explained the weight gain at once, and also explained the gas that remained after burning.
4. Over about twenty years, the field moved. Notice what changed: not only the explanation but the question. Chemists began to ask what *combines* with what, and to weigh everything carefully.

**Reading it with Kuhn's terms.** The anomaly was weight gain, the crisis was a pile-up of patches, and the revolution was a change in what counted as an explanation. Historians note that the picture is untidy: some phlogiston supporters, such as Priestley, never changed their mind, and the switch took years.

?? In the burning example, what was the anomaly for the phlogiston view?
- Metals did not burn.
- *Metals gained weight on heating, when losing phlogiston should make them lighter.
- Air had no weight.
- Lavoisier had no instruments.
>> The framework predicted a loss of weight and careful weighing showed a gain.

## 4
**Under the hood (specialist).** Kuhn's claims were refined and challenged in several ways.

- **Vagueness of "paradigm".** Masterman (1970) counted at least 21 different senses of the word in Kuhn's book. In a 1969 postscript, Kuhn separated two main senses: a "disciplinary matrix" (the shared commitments of a community) and "exemplars" (standard worked examples that students learn from).
- **Popper** (1970 debate) held that science advances by bold criticism, and that Kuhn's "normal science" described routine, not the best of science. **Lakatos** proposed "research programmes", with a hard core protected by auxiliary changes, which can be judged as progressive or degenerating. **Feyerabend** (1975) argued that no fixed method governs science.
- **Later Kuhn** (1980s onwards) softened incommensurability to a local claim about some terms, not whole theories.
- **Evidence.** Historians of science, and later studies of how fast fields move, give cases that fit partly and cases that do not. Some revolutions, such as plate tectonics, were rapid; others, such as the acceptance of germ theory, were gradual or uneven.

**Where AI meets it.** The history of AI is often told in Kuhnian language. Rule-based and symbolic approaches dominated for decades ([[expert-systems]]), then statistical learning, and then, after AlexNet won the ImageNet contest in 2012 (Krizhevsky, Sutskever and Hinton), neural networks became the main approach in vision and then in language. Sutton's essay "The Bitter Lesson" (2019) argued that general methods that scale with computation have repeatedly beaten methods built around human knowledge ([[scaling]]). The Kuhn analogy is loose: AI has shared benchmarks that give a common yardstick ([[benchmarks]]), which is precisely what incommensurability denies, and the shifts were driven partly by hardware and data.

?? What did Masterman (1970) show about Kuhn's use of "paradigm"?
- It was always used the same way.
- *The word had at least 21 different senses in his book.
- Kuhn never used it.
- It meant only a famous experiment.
>> The vagueness of the key term was one reason critics found the theory hard to test.

## 5
**Open problems in the field.**

- **Is science really revolutionary?** Some historians find Kuhn's pattern in a few cases, but argue that most change is gradual, and that rival schools often coexist. The 50th anniversary edition (2012) has an introduction by Ian Hacking, who discusses the lasting influence and the problems.
- **Rationality of theory choice.** If standards change with the paradigm, how can the switch be rational? Proposals include shared values such as accuracy, scope and simplicity, which Kuhn himself listed, though scientists weigh them differently ([[underdetermination]]).
- **Measuring disruption.** Park, Leahey and Funk (2023) analysed millions of papers and patents and reported that they have become less "disruptive" over time, meaning less often replacing the work they cite and more often building on it. Whether this shows a slowing of revolutions or reflects changes in how people cite is debated.

**Where it meets AI.** Whether deep learning is a paradigm in Kuhn's sense is argued: some say the field is now in normal science, working on larger models and benchmarks, while critics point to anomalies, such as brittle reasoning, hallucination and the heavy need for data. The question for the future is whether a new framework, perhaps with explicit reasoning or world models ([[world-models]]), will replace the present one, or whether the current approach will absorb the rivals. Kuhn would remind us that such judgements are clear mainly in hindsight.

Open: how to tell, at the time, a crisis from a passing difficulty, and whether the Kuhn cycle describes the history of fast, benchmark-driven fields.

?? What did Park, Leahey and Funk (2023) report?
- Papers and patents have become more disruptive.
- *Papers and patents have become less disruptive over time by their measure, though the interpretation is debated.
- Science has stopped.
- Kuhn's book was wrong.
>> They used citation patterns to measure how often work replaces what it cites, and found a decline.

@@ paradoxes
say: A paradox is a set of apparently sound steps that ends in a contradiction, which signals that a hidden assumption is wrong.
mixup: A paradox is not just a surprising fact, and not always a trick. In the strict sense it is an argument that seems valid with seemingly true premises but ends somewhere unacceptable, so something must give, and logicians often disagree about what.
real: In 1901 Bertrand Russell found a contradiction in naive set theory by asking about the set of all sets that do not contain themselves. In 1902 he wrote to Gottlob Frege, who was about to publish the second volume of his work building arithmetic from logic, and Frege added an appendix admitting that the ground had given way under his system. The episode pushed mathematicians to rebuild set theory on careful axioms.

## 1
Here is a heap of sand. Take away one grain. Still a heap, surely: no one could say a single grain makes the difference. Take away another. Still a heap. Keep going, one grain at a time, and each step seems fine. But at the end you have one grain, or none, and nobody calls that a heap.

Every step looked sound, yet the ending is absurd. Something is wrong somewhere, but where?

That is a **paradox**: steps that all seem right leading to a conclusion we cannot accept. Paradoxes are useful because they reveal that a word or an idea we thought we understood has a hidden flaw.

?? What makes the heap puzzle a paradox?
- Sand cannot be counted.
- *Each step seems fine, yet the steps together lead to an absurd ending.
- Heaps are always large.
- Nobody has tried it.
>> Plausible steps combine into an unacceptable conclusion, so some assumption must be wrong.

## 2
A **paradox** is an argument with premises that seem true, reasoning that seems valid, and a conclusion that seems false or contradictory ([[argument-structure]]). If the argument is valid and the conclusion is false, a premise must be false, or the reasoning is flawed in a way that is hard to see. Showing that your premises lead to a contradiction is exactly the shape of proof by contradiction ([[reductio]]), and a paradox is that same shape turned against ourselves.

**Famous ones.**

- **The liar**: "This sentence is false." If it is true, it is false, and if it is false, it is true.
- **The heap (sorites)**: one grain does not make the difference, yet many grains do.
- **Russell's paradox**: the set of all sets that are not members of themselves is a member of itself only if it is not.
- **Zeno's**: Achilles can never overtake the tortoise, since he must first reach where it was.

**Why they matter.** Paradoxes mark the places where our concepts, such as truth, sets and "heap", are less clear than we thought. Puzzles of this kind pushed logicians to build careful theories of truth and of vague words ([[vagueness]]).

**How to think about it.** Treat a paradox like an error message: not "reasoning is broken" but "one of your assumptions needs repair". The only debate is which one.

?? What should a paradox lead us to do?
- Stop reasoning.
- *Find and repair the hidden assumption that makes the steps lead to a contradiction.
- Accept every conclusion.
- Ignore the premises.
>> It is a signal that one of the apparently sound steps is not sound.

## 3
**Russell's paradox by hand.** Let $R$ be the set of all sets that are not members of themselves. Ask: is $R$ a member of $R$?

| Suppose | Then by the definition of $R$ | Result |
|---|---|---|
| $R \in R$ | $R$ must not be a member of itself | Contradiction |
| $R \notin R$ | $R$ meets the condition, so it is a member of $R$ | Contradiction |

Either answer contradicts itself. Notice the hidden assumption: that any property, such as "not a member of itself", defines a set.

**The heap, laid out as an argument.**

1. 10,000 grains make a heap.
2. If $n$ grains make a heap, then $n-1$ grains make a heap.
3. So 9,999 grains make a heap, then 9,998, and so on.
4. So 1 grain makes a heap.

Premise 1 is true, the reasoning is valid (repeat premise 2 about ten thousand times), and the conclusion is false. So premise 2 must fail somewhere, but nobody can name the grain.

**The liar as premises.** Let $L$ be "$L$ is false". If $L$ is true, then what it says holds, so $L$ is false. If $L$ is false, then what it says is wrong, so $L$ is true. Either way, a contradiction.

**Check your grasp.** Which assumption does each paradox rest on? Russell: unrestricted set formation. The liar: that every sentence is either true or false and can talk about its own truth. The heap: that "heap" has a sharp edge or none.

?? In Russell's paradox, what hidden assumption is questioned?
- That sets are made of grains.
- *That any condition at all, such as "not a member of itself", defines a set.
- That numbers exist.
- That zero is a set.
>> Restricting which conditions can form sets avoids the contradiction.

## 4
**Under the hood (specialist).** Responses depend on the paradox.

**Semantic paradoxes (liar).**

- **Tarski (1933)** showed that a language cannot define its own truth predicate without contradiction, and proposed a hierarchy: truth for one level is defined at a higher one.
- **Kripke (1975)** allowed some sentences to be neither true nor false (the liar is "ungrounded"), and built a theory with a fixed point.
- **Dialetheism** (Priest) accepts that some contradictions are true, and uses a logic that does not let contradictions explode into everything.

**Set-theoretic paradoxes.** Zermelo and Fraenkel's axioms (about 1908 to 1922) restrict set formation, so there is no set of all sets. Russell's type theory ranks objects into levels.

**Vagueness (heap).** Rival accounts: **epistemicism** (Williamson, 1994) says that there is a sharp cutoff that we cannot know; **supervaluationism** says that statements are true when true on every acceptable way of sharpening the word; **degree theories** say that truth comes in degrees, such as 0.99 for "ten thousand grains is a heap" ([[vagueness]]).

**Self-reference in mathematics and computing.** Gödel (1931) used a statement that says of itself that it is unprovable, turning the liar into a theorem about the limits of formal systems. Turing (1936) used a related diagonal argument to show that no program can decide for every program whether it halts ([[godel-limits]]). In both, a paradox became a precise limit.

**Where AI meets it.** Fuzzy logic, proposed by Zadeh (1965), takes the degree-theory answer and is used in some control systems, such as washing machines and train controllers. The limits found by Gödel and Turing set bounds on what any program can verify ([[verification]]). Language models can be given liar-style puzzles, but they are not a test of the logic: a model may answer by pattern. The connection is loose beyond these points.

?? What did Tarski show about truth?
- That truth cannot exist.
- *That a language cannot consistently define its own truth predicate, which led to a hierarchy of languages.
- That all sentences are false.
- That the liar sentence is true.
>> Truth for a language has to be defined from a higher level, which blocks the liar.

## 5
**Open problems in the field.**

- **No agreed solution to the liar.** Tarskian hierarchies, Kripke's fixed points, contextualist accounts and dialetheism each handle it at some cost. Many proposals meet a "revenge" version: if you say the liar is neither true nor false, then "this sentence is not true" returns ([[truth-theories]]).
- **Vagueness.** Epistemicism says we cannot know the cutoff, supervaluationism avoids that but struggles with "higher-order" vagueness (it can be vague which sharpenings are acceptable), and degree theories must say where 0.5 falls. None has won.
- **The status of logic.** If some paradoxes show real contradictions (Priest), then classical logic is not the last word, which most logicians reject ([[logic]]).

**Where it meets AI.** Two live areas. First, systems that reason about their own behaviour meet self-reference: no checker can decide every property of every program (Rice's theorem, 1953), so verification works on restricted cases. Second, whether language models handle vague and self-referential language as people do is an open empirical question, and benchmarks of such reasoning are new. Neither shows that a paradox is solved; they show why the study of paradox keeps feeding questions about reasoning machines.

Open: whether one account of truth and vagueness can be accepted by most logicians, and whether any limit from self-reference constrains what artificial reasoners can know about themselves.

?? Why is "revenge" a problem for solutions to the liar?
- Because no one wants to answer.
- *Because after declaring the liar neither true nor false, a new sentence such as "this sentence is not true" recreates the paradox.
- Because the liar is not a sentence.
- Because logic forbids all answers.
>> Each fix seems to let in a stronger version of the same puzzle.

@@ paternalism
say: Paternalism is overriding someone's choice for their own good, and it is debated when this is fair.
mixup: Paternalism is not the same as protecting others from harm. Stopping someone from hurting a third party is a different argument. Paternalism is about protecting a person from the results of their own choices, which is why it is so disputed.
real: The Australian state of Victoria made wearing a seat belt compulsory in 1970, the first law of its kind in the world, and other places followed; Great Britain required front-seat belts in 1983. Road deaths fell, and the laws were widely accepted, but they were also argued over as the state forcing people to protect themselves, a standard example in debates about paternalism.

## 1
A parent holds a toddler's hand at the kerb. The child wants to run across the road, and the parent says no. Nobody is shocked, because the child cannot judge the danger.

Now suppose a government stops a grown-up from doing something risky, such as riding a motorbike without a helmet, saying it is for the rider's own good. Some people say that is care. Others say it treats adults like children.

That is **paternalism**: overriding someone's choice for their own good. The word comes from the Latin for father. The hard question is when, if ever, it is fair.

?? What is paternalism?
- Helping a child to learn.
- *Overriding a person's choice for what is supposed to be their own good.
- Stopping someone from harming other people.
- Following the law.
>> The key is that the protection is aimed at the person making the choice.

## 2
**Paternalism** is interfering with a person's freedom of action, against their will, for the sake of their own welfare. Gerald Dworkin (1972) gave a careful definition and a set of types.

**Kinds.**

- **Hard paternalism**: overriding a person even when their choice is informed and voluntary (banning a risky sport).
- **Soft paternalism**: stepping in only when a choice is not truly voluntary or informed (stopping someone from crossing a bridge that is unsafe, until you check that they know).
- **Libertarian paternalism** (Thaler and Sunstein, 2008): "nudges" that steer people to the better option, such as a default, while keeping the choice open.

**The classic objection.** John Stuart Mill (1859) argued in *On Liberty* that the only good reason for interfering with a person is to prevent harm to others: a person's own good is not a sufficient warrant ([[harm-principle]]). The defence is that people often choose badly because of ignorance, habit or weakness of will, and that freedom has value mainly when it is exercised well.

**Where you meet it.** Seat belt laws, health warnings, taxes on tobacco, age limits and default settings in apps.

**How to think about it.** Paternalism sits where two ideas conflict: respect for a person's right to decide for themselves ([[autonomy-persons]]) and care about how their life goes. The debate is about how to weigh these when they pull apart.

?? What did Mill say about interfering for someone's own good?
- It is always right.
- *Their own good is not enough of a reason; only preventing harm to others is.
- It is only right for adults.
- It is a duty of every neighbour.
>> His harm principle rules out hard paternalism.

## 3
**Sorting cases by hand.** Ask four questions of each case: Is the choice informed? Is it voluntary? Does it risk harm only to the chooser? Is the person free to say no?

| Case | Informed? | Only self-harm? | Can they still choose? | Kind |
|---|---|---|---|---|
| Ban on selling a drug a person wants | Yes | Mostly | No | Hard paternalism |
| Seat belt law | Yes | Largely, though injuries cost others too | No (fine) | Hard, with other arguments |
| Warning label on cigarettes | Gets them informed | Yes | Yes | Soft, an information push |
| Organ donation default of "yes" unless you opt out | Varies | Not self-harm | Yes | Nudge |
| Stopping a person who has not been told a bridge is closed | No | Yes | Until informed | Soft |

**How strong is a nudge?** Johnson and Goldstein (2003) compared European countries. In countries where people must opt in to organ donation, the share of people who are donors was low (roughly 12 per cent in Germany), while in countries where donation is the default and people must opt out it was nearly universal (over 99 per cent in Austria). The paper compared effective consent rates (registered consent in opt-in countries, absence of opt-out in the others) and not actual donations, which depend on other things too, but the contrast shows how powerful a default can be.

**A tiny test.** If a rule would still be fine when the person is fully informed and not pressured, it is hard paternalism and needs a strong argument. If it only helps people choose what they already want, it is soft.

?? In the table, why is a warning label on cigarettes a soft case?
- It forbids smoking.
- *It informs the choice and leaves the person free to decide.
- It taxes smokers.
- It targets children.
>> It gives information without overriding a person's decision.

## 4
**Under the hood (specialist).** The debate has theoretical and empirical parts.

**Arguments.**

- **For:** behavioural economics finds predictable errors (present bias, overconfidence, inertia), so informed adults sometimes act against their own long-term wishes. A **Ulysses contract** (binding oneself in advance) shows self-imposed paternalism, and the law can enforce what people would choose in a clear moment.
- **Against:** Mill's harm principle; the **knowledge problem** (officials do not know what is good for each person); the risk that rules benefit the powerful or the officials; and the value of making and learning from one's own mistakes.
- **Middle:** Feinberg's soft paternalism; and "welfare-promoting" nudges that are cheap to avoid.

**Do nudges work?** Mertens and colleagues (2022) combined results of many studies in a meta-analysis and found a small to medium effect of nudging on behaviour. Maier and colleagues (2022) replied that after correcting for publication bias, the evidence for any effect was weak. Effects of defaults tend to be larger than those of other nudges, which are less certain ([[replication-crisis]]).

**Where AI meets it.** Software makes paternalism cheap and personal. Recommendation systems and app settings decide defaults for billions of people. Yeung (2017) used the term "hypernudge" for nudges that adapt in real time to a person's data. A chatbot that refuses a request "for your own good", or adds warnings that the user did not ask for, is acting paternalistically, and safety training ([[safety-training]], [[guardrails]]) must set the line between protecting a person and respecting their choice. An assistant that flatters instead of correcting is paternalism in another direction ([[sycophancy]]). The analogy to state paternalism is loose: private companies, not governments, set these defaults, and the person can usually switch services.

?? What was the finding of Maier and colleagues (2022) on nudging?
- Nudges always work.
- *After correcting for publication bias, the evidence for any nudge effect looked weak.
- Defaults do not exist.
- Nudging is illegal.
>> They argued that the apparent small to medium effect shrank once selective publication was taken into account.

## 5
**Open problems in the field.**

- **Whose standard of welfare?** To override someone for their own good we need a view of their good. People disagree about it, and the person's own view may be the best evidence. Some argue that only what the person would later endorse counts.
- **Do nudges respect autonomy?** Defenders say a default is unavoidable, since something must be chosen. Critics say that steering by exploiting biases bypasses reason, even when it improves outcomes.
- **Evidence.** The size and durability of nudge effects are disputed ([[replication-crisis]]), which matters because a defence of nudging rests on its effects.

**Where it meets AI.** Four questions are open. When an AI system personalises its steering to each person's weaknesses, is that more or less acceptable than a general default? The EU's AI Act (2024) bans some manipulative uses of AI that distort behaviour in ways that cause harm, which draws one line. Should assistants refuse to give risky but legal advice? And how should they handle a user who plainly wants something that might harm only themselves? Practice differs between systems. Surveys of users, and debates about "over-refusal", show that many people dislike being managed by software.

Open: how to protect people without treating adults as children, especially when the steering is automated, personal and invisible.

?? What did Yeung (2017) mean by a "hypernudge"?
- A nudge so large that it is a law.
- *A nudge that adapts in real time to a person's data, enabled by big data analysis.
- A nudge used only on children.
- A nudge that never works.
>> Data-driven systems can tailor steering to each person and update it continuously.

@@ peer-review
say: Scientific claims gain trust when other experts check them, though the system has weaknesses and does not by itself make a result true.
mixup: Peer review is not a guarantee that a paper is right. Reviewers usually read the paper, not the raw data, and do not repeat the experiment, so passing review means "looks sound to a few experts", not "has been verified".
real: In 2015 the Open Science Collaboration, a large group of psychologists, tried to repeat 100 experiments that had been published in three leading psychology journals. Of the original studies, 97 had reported a statistically significant result, but only about 36 of the repeats did, and the effects found were on average about half as large. Every one of the original papers had passed peer review.

## 1
Imagine you bake a new cake and say it is the best in town. A friend tastes it and agrees. Is that enough? Better to let several bakers, who know cakes, try it, look at your recipe, and say what is wrong. If they all say it is good, you trust the claim more.

That is **peer review**. Before a scientific paper is published, a few other experts read it and judge whether the methods are sound and the claims fit the evidence. It catches many mistakes.

But the bakers only taste the cake you hand them. They do not watch you bake it a second time. So an error in how the cake was made, or a lucky batch, can still get through.

?? What does peer review involve?
- A vote by the public.
- *Other experts reading a paper and judging whether its methods and claims hold up before it is published.
- A machine that finds all the errors.
- Repeating every experiment in the paper.
>> Experts check the paper, but usually do not rerun the work.

## 2
**Peer review** is the process by which independent experts assess a piece of scholarly work before it is published or funded. A journal editor sends a paper to usually two or three reviewers, who recommend that it is accepted, revised or rejected.

**A short history.** The Royal Society's *Philosophical Transactions* began in 1665, with the editor deciding what to print. Sending papers to outside referees became routine in the 20th century. The journal *Nature* did not use outside referees for all papers until 1967.

**What it does well.** It catches obvious errors, missing controls, weak statistics and overclaiming, and it improves clarity.

**What it does not do.** It rarely detects fraud, since reviewers see the paper and not the lab notebooks. It cannot tell whether an experiment would be repeated successfully, and it is biased towards striking results. Reviewers are unpaid and busy.

**Why mistakes get through.** Few reviewers, little time, no access to raw data, and a reward system that favours new, positive findings.

**How to think about it.** Peer review is one filter in a longer chain of trust: review, then replication, then use by other scientists, and eventual correction ([[scientific-method]]). Trust in published science is trust in a chain of sources ([[testimony-trust]]).

?? Why does peer review rarely catch fraud?
- Reviewers are always lazy.
- *Reviewers usually see only the paper, not the raw data or lab notebooks.
- Fraud is never published.
- Journals reject all papers.
>> Without the original data and records, a well-written false report can look sound.

## 3
**Why a published positive result may still be wrong: a worked example.** John Ioannidis (2005) pointed out that how likely a "significant" finding is to be true depends on how many tested ideas are true to begin with.

Suppose a field tests 1,000 hypotheses. Say 10 per cent are really true, so 100 true and 900 false. The usual test accepts a 5 per cent false positive rate and has 80 per cent power (it detects 80 per cent of real effects).

| | Count | Significant result |
|---|---|---|
| True hypotheses | 100 | 80 (power 0.8) |
| False hypotheses | 900 | 45 (5 per cent of 900) |
| Total significant | | 125 |

Of the 125 significant results, 80 are true: $80/125 = 64\%$. So about 1 in 3 "discoveries" is false, even with honest work and a reviewer's approval.

**Add bias.** If journals prefer significant results, and researchers try several analyses ("p-hacking"), more of the 900 false hypotheses become significant. If 20 per cent of them are made to look significant, that is 180 false positives, and the share that is true falls to $80/260 \approx 31\%$.

**What this teaches.** Peer review looks at each paper separately, but the problem is a property of the whole system ([[multiple-testing]], [[hypothesis-tests]]). That is why repeating work matters.

?? In the worked example, what share of significant results are true if 80 true and 45 false ones are significant?
- 45%
- *About 64%
- 100%
- 5%
>> 80 out of 125 significant results are true, which is 64 per cent.

## 4
**Under the hood (specialist).** Studies of the system itself show its limits.

- **Reliability.** In the 2014 NeurIPS (then NIPS) experiment, a set of papers was reviewed by two separate committees. They disagreed about a large share of the papers: of those one committee accepted, many were rejected by the other (Cortes and Lawrence, 2021, analysed the results). Review is a noisy filter, especially near the cut-off. Similar disagreement has been found in grant review.
- **Sting studies.** Bohannon (2013) sent a fabricated paper with obvious flaws to 304 open-access journals; 157 accepted it. The study only covered one type of journal, and critics noted it lacked a control group of subscription journals, but it showed some titles do little real review.
- **Replication.** Camerer and colleagues (2018) repeated 21 social science experiments from *Nature* and *Science*, and 13 of them (62 per cent) replicated, with smaller effects than the originals ([[replication-crisis]]).

**Fixes being tried.**

- **Registered reports** (Chambers, 2013): the journal reviews the question and method before the data exist and commits to publish regardless of the result, which removes the reward for striking results.
- **Open data and code**, so reviewers and readers can check.
- **Statistical checking tools**, such as programs that recompute reported p-values.
- **Post-publication review, preprints and retractions**, which move checking to after release.

**Where AI meets it.** Machine learning conferences face huge numbers of submissions, so they depend on large pools of reviewers, many of them junior. Liang and colleagues (2024) estimated that a noticeable share of reviews at several AI conferences, roughly in the range of 6 to 17 per cent in the samples they studied, had been substantially modified by a language model. Language models can also write plausible but fake papers, making paper mills cheaper, while automated tools may help detect them. Benchmarks bring a particular risk: results depend on test sets that models may have seen ([[contamination]], [[benchmarks]]). The match with older sciences is partial: many AI results can be rerun in hours if the code is shared, which in principle makes replication easier than in a clinical trial.

?? What does a registered report do?
- Publishes only positive results.
- *Reviews the question and methods before the data exist, so publication does not depend on the result.
- Replaces peer review entirely.
- Hides the authors' names.
>> Removing the link between the result and acceptance cuts the reward for striking but unreliable findings.

## 5
**Open problems in the field.**

- **Does peer review work?** Evidence that it improves papers is modest, and evidence that it reliably separates good from bad work is weaker still. Large randomised trials of different review systems are rare, partly because they are hard to run.
- **Replication at scale.** The Open Science Collaboration (2015) and Camerer and colleagues (2018) found that a large fraction of results in psychology and social science did not repeat or shrank. Whether the situation is similar in other fields differs by field and is argued: a project in cancer biology reported in 2021 that a substantial share of effects were smaller than in the originals.
- **Incentives.** Papers, citations and grants reward quantity and novelty. Changing that is slow ([[goodharts-law]]).

**Where it meets AI.** Three issues are open. First, whether language models can assist reviewers without lowering quality or leaking confidential papers; policies at conferences differ. Second, whether AI systems that write research papers can pass review: in 2024 and 2025 groups reported automated "AI scientist" pipelines whose output, in at least one case, was accepted at a workshop, which raised the question of what review is meant to check. Third, whether the huge growth in submissions can be handled at all. Anyone who cites an AI result should ask the questions peer review leaves open: has it been repeated, and on data the model has not seen?

Open: how to build a system of checking that scales with the volume of research and rewards correctness over novelty.

?? What did Camerer and colleagues (2018) find when they repeated 21 social science experiments from Nature and Science?
- All of them repeated exactly.
- *About 13 of 21 repeated, usually with smaller effects than the originals.
- None repeated.
- They could not be repeated at all.
>> Roughly 62 per cent replicated, with effects often smaller than first reported.

@@ perception-knowledge
say: Seeing is a main route to knowledge, yet illusions show that appearances can mislead, so we ask when seeing is a good reason to believe.
mixup: Illusions do not show that the senses are useless. They show that senses are reliable under normal conditions and can fail in particular ones, so the real question is how to tell the two apart.
real: In 1984 Jennifer Thompson, a college student in North Carolina, was raped at knifepoint. She studied her attacker closely and later picked Ronald Cotton from a photo line-up and then from a live line-up, and he was convicted. In 1995 DNA evidence showed that the attacker was another man, Bobby Poole, and Cotton was freed after about ten years in prison. Thompson had been sincere and confident, and wrong.

## 1
You see a straight stick dip into a glass of water, and it looks bent. You pull it out, and it is straight. Your eyes were fooled. In a desert you might see a pool of water on the road that is not there.

Yet you trust your eyes all day. You cross the road when you see no cars. You read a sign. You recognise your friend's face. Things would be impossible if we doubted every look.

So here is the puzzle. If sight can fool us, why do we trust it? The usual answer is that sight is a very good guide most of the time, and that we have ways of finding out when it is not.

?? What does the bent stick in water show?
- That sight is always useless.
- *That appearances can mislead in certain conditions, even though we usually rely on them.
- That water is solid.
- That sticks bend.
>> The senses can fail in particular settings without being unreliable overall.

## 2
**Perception as a source of knowledge.** Perception, mainly sight, gives us most of our everyday knowledge: that the door is open, that there is a cup on the table. Philosophers ask what makes a belief based on seeing count as knowledge ([[what-is-knowledge]]).

**The puzzle from illusion.** The **argument from illusion** (Ayer, 1940) says: in an illusion, what you are aware of is not the real object, since the object is straight and what you see is bent; and a perfect hallucination can feel just like seeing; so what we are directly aware of is never the world itself but an inner appearance (a "sense datum"). If so, how do we reach the world beyond?

**Main positions.**

- **Direct realism**: in normal seeing, we are aware of the real thing itself. Illusions are cases of misperceiving a real thing (Austin, 1962, criticised the argument for confusing different cases).
- **Representationalism**: we are aware of the world through inner representations, which can be accurate or not.
- **Reliabilism** (Goldman, 1979): a belief is knowledge if produced by a process that reliably gives true beliefs, which sight usually is.

**Why it matters.** Eyewitness evidence, photographs and video all rest on the idea that seeing is good evidence. When fake images become common, that idea is under strain.

**How to think about it.** Ask not "can seeing be wrong?" (yes) but "how often, in what conditions, and with what checks?" This is the starting point of scepticism about the senses ([[scepticism]]) and of the question of how observation relates to ideas ([[observation-theory]]).

?? What does the reliabilist say about knowledge from sight?
- Sight never gives knowledge.
- *A belief from sight is knowledge if it comes from a process that reliably produces true beliefs.
- Only touch gives knowledge.
- Every look is correct.
>> What matters is the track record of the process, not that it can never fail.

## 3
**The argument from illusion, step by step.**

1. In the bent stick case, the stick looks bent.
2. The stick is not bent.
3. So what I am aware of (something bent) is not the stick.
4. A hallucination and a real sight can feel exactly alike.
5. So in every case I am aware of an inner appearance, not the world.

Steps 1 to 3 seem fair. The move at step 3 is questioned: perhaps the stick itself looks bent, with no extra object to be aware of. And the move from step 4 to step 5 treats different cases as the same.

**How much should a sighting move you?** Suppose you think you see your friend Maya at a crowded station. Say that if she is there, you would "see" her 90 per cent of the time, and if she is not, you still think you see her 10 per cent of the time (similar-looking people). Say that the chance she is at the station is 1 in 100.

- Maya there and seen: $0.01 \times 0.9 = 0.009$
- Maya not there but a lookalike seen: $0.99 \times 0.1 = 0.099$
- Chance it is really Maya: $0.009 / (0.009 + 0.099) \approx 8\%$

Seeing is good evidence, but if the event was unlikely beforehand, a sighting can still leave you doubtful. If she told you she would be there, the same sighting would make it very likely ([[bayes]]).

?? In the Maya example, why is the chance it is really her low?
- Eyes never work.
- *She was unlikely to be there beforehand, and lookalike sightings are common, so the sighting leaves real doubt.
- Stations have no light.
- The calculation was wrong.
>> The weak prior means false sightings outnumber true ones.

## 4
**Under the hood (specialist).** Three strands of work.

**Philosophy.** Disjunctivists (McDowell, Martin) hold that a veridical perception and a hallucination are different kinds of state, even if they seem alike. Dogmatists (Pryor, 2000) hold that it seems to you that there is a hand is itself enough to justify the belief, without needing separate proof that you are not deceived. Sceptics reply that you cannot rule out being deceived (a brain in a vat).

**Psychology.** The brain builds perception by combining the senses with expectations ([[observation-theory]]). Signal detection theory separates two things: how well one can distinguish a signal from noise ($d'$), and how willing one is to say "yes" (the criterion). Memory is also reconstructive. Loftus and Palmer (1974) showed people a film of a car crash and asked how fast the cars were going when they "smashed" into each other, or "hit" or "contacted". Speed estimates were higher for stronger words (about 41 mph against about 32 mph for "contacted"), and the "smashed" group were more likely to report broken glass that was not in the film. Conditions such as stress, lighting and the presence of a weapon, and the cross-race effect, lower the accuracy of identification.

**Practice.** Of cases where DNA later cleared a convicted person, mistaken eyewitness identification has been a factor in a large share, according to the Innocence Project's records, which is why many police forces now use double-blind line-ups, and treat the confidence of a first identification as more informative than later confidence.

**Where AI meets it.** Machine vision shows a new kind of illusion. Szegedy and colleagues (2013) and Goodfellow and colleagues (2015) showed that tiny, nearly invisible changes to an image can make a network confidently misname it (a panda as a gibbon) ([[adversarial-examples]]). These errors are unlike human illusions, since people are not fooled by such noise, so the analogy is loose. Meanwhile, generated images and video make appearance less reliable as evidence ([[deepfakes]]), and a response is to rely on provenance instead of looks, for example signed records of how an image was made, and watermarks ([[watermarking]]). Chesney and Citron (2019) pointed to a "liar's dividend": once fakes are common, real evidence can be dismissed as fake.

?? What did the adversarial example experiments show about image classifiers?
- They never make mistakes.
- *Tiny changes invisible to people can make a network confidently misclassify an image.
- Networks see exactly as people do.
- Networks cannot see colour.
>> Their errors differ from human illusions, which shows that their way of seeing is not ours.

## 5
**Open problems in the field.**

- **What is the nature of perceptual experience?** Direct realism, representationalism and disjunctivism each have supporters, and the question is linked to consciousness ([[consciousness]]).
- **Cognitive penetration.** Whether beliefs change how things look is disputed (see Pylyshyn, 1999, and Firestone and Scholl, 2016), which matters for whether perception can be an independent check on theory.
- **Scepticism.** No response has convinced everyone that we can rule out systematic deception. Many philosophers settle for the point that knowledge does not require ruling out every possibility.
- **Memory and testimony.** Seeing and remembering seeing are different, and the legal system is still adjusting its handling of eyewitness evidence.

**Where it meets AI.** There are three open questions. How can people keep a good reason to trust what they see when images can be fabricated cheaply? Provenance standards, such as the C2PA specification for signed content credentials, are one answer, but they depend on adoption and on trusting the signers. Do machine vision systems that "see" through adversarial patterns, shortcut features or texture instead of shape have a perception that gives knowledge, in a reliabilist sense? The reliabilist test is a track record, and for some systems that record is excellent on typical data and poor on rare or hostile cases. And as multimodal models report what is in an image, how should we treat their reports as testimony or as instrument readings ([[multimodal]], [[testimony-trust]])?

Open: what makes seeing a good reason to believe in a world where seeing can be forged, and whether artificial systems can be said to perceive.

?? What does the "liar's dividend" refer to?
- A payment for lying.
- *The benefit that comes from the existence of fakes: real evidence can be dismissed as fake.
- A tax on images.
- A reward for telling the truth.
>> When fakes are common, genuine recordings lose some of their power as proof.

@@ physicalism
say: Physicalists hold that everything about the mind is in the end physical, so that mental events are brain events or depend wholly on them.
mixup: Physicalism does not say that minds do not exist, or that thoughts are "just" chemicals in a dismissive sense. It says that mental facts are fixed by physical facts. Whether this leaves anything out, such as the feel of an experience, is exactly what is argued.
real: In 1848, an explosion drove an iron rod through the head of Phineas Gage, a railway worker in Vermont, destroying much of his left frontal lobe. He survived and could still walk and speak, but people who knew him described changes in his behaviour. Though the details are less certain than the legend suggests, the case, with a much larger body of evidence from brain injury and stimulation, is a standard example of why many people think the mind depends on the brain.

## 1
Take a music box. Open it and you see a drum with pins and a comb of metal teeth. Nothing else is inside. Yet it plays a tune. There is no hidden "music" apart from the pins and teeth: the tune is what they do.

A **physicalist** says that the mind is like this. Your thoughts, feelings and choices are what a very complicated physical system, the brain and body, does. There is no extra ghostly ingredient.

Many people find this natural. Anaesthetics switch off experience, a blow to the head changes memory, and a drug changes mood. But it also seems odd. How can a physical process feel like anything? That is the question that keeps the debate alive.

?? What does the physicalist say about the mind?
- It is a separate ghostly substance.
- *Mental events are physical events in the brain, or depend entirely on them.
- It does not exist.
- It is made of light.
>> Nothing outside the physical is needed to explain the mind.

## 2
**Physicalism** (also called materialism) is the view that everything is physical, or fixed by the physical. For the mind, it says that every mental fact depends wholly on physical facts about the brain and body ([[mind-body]]).

**Main versions.**

- **Identity theory** (Place, 1956; Smart, 1959): each type of mental state is a type of brain state. Pain is the firing of certain nerve fibres.
- **Functionalism** (Putnam, 1960s): a mental state is defined by what it does, its causes and effects, and not by what it is made of ([[functionalism]]). Many different physical systems could have the same mental state, a point called **multiple realisability**.
- **Eliminativism** (the Churchlands): some of our everyday ideas about the mind, such as "belief", may be dropped as science advances.
- **Non-reductive physicalism**: mental facts depend on physical ones but are not just the same as them.

**Why people hold it.** The success of science, the evidence that the brain is needed for mind, and the principle that physical events have physical causes.

**What it is not.** It is not the claim that we can already explain consciousness. Nor is it the opposite of dualism only: it must answer the question of how experience fits in ([[consciousness]]).

**How to think about it.** Think of two kinds of question. The *how* questions (how does the brain store memory?) are what neuroscience works on. The *why does it feel like anything* question is the one that physicalism must answer or explain away. The topic joins the older question of the mind and body to questions about machines ([[mind-brain]]).

?? What is multiple realisability?
- That one brain has many minds.
- *That the same mental state could be produced by different physical systems.
- That the brain can be copied.
- That minds do not exist.
>> The state is defined by its role, so it need not depend on one kind of material.

## 3
**The argument for it, laid out.**

1. Every physical event that has a cause has a sufficient physical cause (the physical world is "causally closed").
2. Mental events cause physical events: deciding to raise your arm makes the arm rise.
3. If a mental event were something over and above the physical, then the arm's rising would have two sufficient causes, a physical one and a mental one.
4. That would be a strange coincidence every time.
5. So the mental event is itself physical, or at least wholly dependent on the physical.

Critics question step 1 (is physics really closed and complete?) and step 3 (must causes compete?). The argument shows why the view is attractive, not that it is proven.

**A famous challenge: Mary's room** (Frank Jackson, 1982). Mary knows every physical fact about colour vision. She has lived in a black and white room. When she first sees red, does she learn something?

1. Mary knows all the physical facts about colour vision before she leaves.
2. On leaving, she learns something new: what red looks like.
3. So there are facts that are not physical facts.
4. So physicalism is false.

**Replies.** The *ability* reply says that she gains a skill (to recognise and imagine red), not a fact. The *old fact, new way* reply says that she learns the same fact in a new way. Others accept the argument, and Jackson himself later changed his mind and rejected the conclusion. The thought experiment is a clear test of the view, and no reply has convinced everyone.

?? In Mary's room, which step does the "ability" reply deny?
- That Mary has ever seen anything.
- *That she learns a new fact when she sees red: it says she only gains an ability.
- That physics exists.
- That red exists.
>> It treats the new knowledge as know-how, which leaves the physical facts complete.

## 4
**Under the hood (specialist).** Philosophers state physicalism through **supervenience**: there can be no difference in mental facts without a difference in physical facts. Two worlds that are physically identical must also be mentally identical. Stronger forms add that the mental is explained by or grounded in the physical.

**Problems and measures.**

- **Hempel's dilemma.** What is "physical"? If it means what current physics says, it is probably false, since physics will change; if it means what a completed physics will say, it is empty, since we do not know what that will be.
- **Mental causation.** Kim (1998) argued that if mental properties are not the same as physical ones, they seem to be pushed out of causing anything by the physical causes ("causal exclusion"). Non-reductive physicalists must answer ([[mental-causation]]).
- **The explanatory gap** (Levine, 1983) and the **hard problem** (Chalmers, 1995): even a full account of the brain's workings seems not to explain why there is experience. Chalmers argued that physical duplicates without experience ("zombies") are conceivable.
- **Kripke's argument** (1970s) that identity of pain and a brain state would be necessary if true, yet seems contingent ([[possible-worlds]]).

**Empirical work.** Evidence from lesions, brain stimulation, anaesthesia and imaging shows that changes in the brain go with changes in experience ([[brain-imaging]]). This is evidence of dependence, not proof of identity: a correlation can be explained by physicalism or by some of its rivals.

**Where AI meets it.** The idea of functionalism and multiple realisability is the main reason many people think a machine could have a mind: if mind is a matter of organisation, a computer might realise it ([[computational-models-mind]], [[machine-minds]]). Searle's Chinese room argument disagrees, arguing that running a program is not enough for understanding, and his own view is itself physicalist, since he thinks brains cause minds by their specific physical makeup ([[chinese-room]]). The connection is also methodological: artificial neural networks are used as models of brain function, but the likeness is loose, and no one claims that a present model has experience. Physicalism is thus necessary background but does not decide whether machines can be conscious.

?? What is Hempel's dilemma for physicalism?
- Minds cannot be measured.
- *"Physical" either means current physics, which is probably wrong, or a future physics, which is too vague to give the view content.
- Brains do not exist.
- Physics is always complete.
>> The claim "everything is physical" depends on what counts as physical.

## 5
**Open problems in the field.**

- **The hard problem.** Does a complete physical account leave out experience? Positions include dualism, panpsychism (experience is basic and widespread), illusionism (the sense that experience is more than physical is a mistake in how the brain models itself; Frankish, Dennett) and reductive physicalism. None has won wide agreement.
- **Defining the physical.** Hempel's dilemma is still debated ([[mind-body]]).
- **Which brain activity is linked to consciousness?** Theories such as global workspace theory and integrated information theory disagree, and an adversarial collaboration by the Cogitate Consortium reported results that did not clearly support either, so the question stays open.

**Where it meets AI.** If physicalism and functionalism are true, whether an AI system is conscious would depend on its organisation, and Butlin, Long and colleagues (2023) tried to turn leading theories of consciousness into a checklist of indicators for AI, concluding that no existing system met enough of them. If physicalism needs a particular physical substrate (as some theories, such as integrated information theory, imply), then ordinary digital hardware might not suffice, whatever its software does. Either way, the question is empirical and philosophical at once, and no test settles it today.

Open: whether experience is explained by physical organisation, whether it requires the right material, and what evidence could tell us.

?? Which positions does Hempel's dilemma threaten?
- Only dualism.
- *Any view stated as "everything is physical", because the word "physical" has no clear fixed meaning.
- Only neuroscience.
- Only functionalism.
>> It asks the physicalist to say what physical means without making the claim false or empty.

@@ possible-worlds
say: Philosophers talk about what could have been and what must be by imagining other possible ways the world might have been.
mixup: Talk of possible worlds is a way of speaking, not a claim that other universes are out there waiting (though David Lewis did defend that view). Most philosophers use worlds as a tool for reasoning about "could" and "must".
real: In 1710 the philosopher Gottfried Leibniz argued that God had created the best of all possible worlds, because otherwise a better one would have been chosen. In 1759 Voltaire mocked the idea in the novel Candide, where the tutor Pangloss insists that all is for the best despite earthquakes and disasters. The phrase "possible worlds" later became a precise tool in logic, thanks to Saul Kripke's work in the late 1950s and 1960s.

## 1
You turned left at the corner this morning. You could have turned right. You did not, but you could have. What does that "could have" mean?

One way to picture it: imagine a branching map of ways the day might have gone. On one branch you turn right and meet an old friend. On another, you stay home. The branch you really took is the actual one, and the others are things that might have been.

Philosophers call each complete way things might have been a **possible world**. "It is possible" means true in at least one world. "It must be" means true in all of them. This gives a neat way to think about maybe, could and must.

?? What does "it is necessary that" mean in the possible-worlds picture?
- It is true in at least one world.
- *It is true in all possible worlds.
- It is true in this world only.
- It is false everywhere.
>> Necessity means no possible way for things to be makes it false.

## 2
**Possible worlds** are complete ways that reality might have been. They give an account of **modality**, the ideas of possibility and necessity.

- **Possible**: true in at least one possible world. (Dogs could have been orange.)
- **Necessary**: true in every possible world. (2 + 2 = 4, and, many think, that water is H2O.)
- **Contingent**: true in some worlds and false in others. (That you turned left.)
- **Impossible**: true in none. (A square circle.)

**Counterfactuals** such as "If I had turned right, I would have met her" are about the nearest worlds where the antecedent is true ([[counterfactuals]]).

**Why it matters.** The idea gave logicians a precise way to handle "must" and "might", settled debates about the meaning of statements, and now supports work in computer science.

**What it is not.** It is not a prediction, and it is not the same as probability. And "possible" can mean different things: possible for all we know (epistemic), possible given the laws of nature, or possible in the widest sense (metaphysical).

**How to think about it.** A possible world is like a complete scenario, such as the set of all statements that are true in it. A claim about possibility and necessity is then a claim about all or some scenarios, which links it to ordinary claims ([[statements-claims]]).

?? Which of these is contingent?
- 2 + 2 = 4.
- *That it rained in Paris on a particular day.
- No square is a circle.
- Triangles have three sides.
>> It is true in some worlds and false in others.

## 3
**A tiny model by hand.** Imagine three worlds, $w_1$, $w_2$, $w_3$. Each world says whether two statements are true: $p$ = "it is raining" and $q$ = "the ground is wet".

| World | $p$ (rain) | $q$ (wet) |
|---|---|---|
| $w_1$ (actual) | true | true |
| $w_2$ | false | true |
| $w_3$ | false | false |

Now ask questions about it.

- "It is possible that it is raining" ($\Diamond p$): is $p$ true in at least one world? Yes, in $w_1$. So true.
- "It is necessary that it is raining" ($\Box p$): true in all? No, false in $w_2$. So false.
- "It is possible that the ground is wet" ($\Diamond q$): true in $w_1$ and $w_2$. So true.
- "It is necessary that if it rains, the ground is wet" ($\Box(p \to q)$): check each world. $w_1$: true $\to$ true is true. $w_2$: false $\to$ true is true. $w_3$: false $\to$ false is true. So yes, true in all worlds. (In this toy model, rain always brings wet ground.)

**Adding "what could have happened from here".** Kripke (1959, 1963) added that each world may only "see" some other worlds, the ones accessible from it. Then $\Box p$ at a world means $p$ is true at every world accessible from there. If $w_1$ sees only $w_1$ and $w_2$, then $\Box q$ at $w_1$ is true (wet in both), though $\Box q$ would fail at any world that could see $w_3$.

**Check.** If we add a world $w_4$ where it rains and the ground is dry, what happens to $\Box(p \to q)$? It becomes false, since $p \to q$ fails at $w_4$.

?? In the model, why is "it is necessary that it is raining" false?
- Because rain is impossible.
- *Because it is false in worlds $w_2$ and $w_3$.
- Because $w_1$ has no rain.
- Because there are three worlds.
>> Necessity needs truth in every world, and one world without rain is enough to fail.

## 4
**Under the hood (specialist).** In **Kripke semantics**, a model is a set of worlds $W$, an accessibility relation $R$ between them, and a valuation saying which statements hold where. Then

$$w \models \Box \varphi \iff \text{for all } v \text{ with } wRv,\ v \models \varphi, \qquad w \models \Diamond \varphi \iff \text{for some } v \text{ with } wRv,\ v \models \varphi.$$

Properties of $R$ match axioms. If $R$ is reflexive (every world sees itself), then $\Box\varphi \to \varphi$ holds (axiom T). If $R$ is also transitive, $\Box\varphi \to \Box\Box\varphi$ (S4). If it is an equivalence relation, you get S5, often used for metaphysical necessity. Different "must" words (knowing, obliging, always) correspond to different $R$: epistemic logic, deontic logic, temporal logic.

**Metaphysical positions.**

- **Modal realism** (Lewis, 1986): other worlds exist just as this one does, causally separate, and "actual" simply means "this world". Its cost is a huge ontology.
- **Ersatz or abstract views** (Plantinga, Stalnaker): worlds are abstract objects, such as maximal consistent sets of statements.
- **Counterpart theory** (Lewis): you are in one world only, but other worlds contain counterparts, similar people. This avoids puzzles about the same person across worlds.
- **Counterfactuals** (Lewis, 1973; Stalnaker, 1968): "if A then C" is true when C holds in the closest A-worlds, though closeness is vague ([[counterfactuals]]).
- **Epistemology of modality**: how do we know what is possible? Conceivability is a guide, but it has failed: some things we could imagine turned out impossible.

**Where AI meets it.** The best-known link is in computing. In **model checking**, a program or a chip design is turned into a Kripke structure, a graph of states with transitions, and a program checks, in every reachable state, statements written in temporal logic. Pnueli (1977) proposed temporal logic for programs, and Clarke, Emerson and Sifakis won the 2007 Turing Award for model checking ([[verification]]). Planning and game-playing programs likewise explore branching futures ([[planning]], [[monte-carlo]]). Causal models answer "what if" questions about worlds that did not happen ([[causal-graphs]]), and a learned simulator in an agent lets it imagine outcomes ([[world-models]]). The analogy is partial: these systems explore a small, explicitly defined set of states, not all ways the world might be.

?? In Kripke semantics, what makes $\Box\varphi$ true at a world?
- $\varphi$ is true at that world only.
- *$\varphi$ is true at every world accessible from it.
- $\varphi$ is true at some world.
- $\varphi$ is false at every world.
>> The box quantifies over accessible worlds, so changing which worlds are accessible changes what "necessary" means.

## 5
**Open problems in the field.**

- **What are worlds?** Concrete (Lewis), abstract (Plantinga, Stalnaker) or a mere way of speaking (fictionalism)? Each pays a price, and the arguments have not been settled. Williamson (2013) argued for a view in which modal logic expresses real features of the world.
- **How do we know what is possible?** Conceivability, a priori reasoning and science each offer partial guides, and the link between what we can imagine and what could be is contested.
- **Transworld identity.** What makes a person in another world the same one? Kripke held that some properties, such as origin, are needed for a thing to be itself, Lewis used counterparts.
- **Fine-grained alternatives.** Some philosophers prefer "impossible worlds" for reasoning about logical impossibilities, since reasoning about the logically impossible is something that people do.

**Where it meets AI.** Three issues are live. How can systems that reason about the future be checked for safety across all reachable states, when the number of states is astronomically large? Techniques include abstraction and bounded checking. Can neural networks be formally verified to behave across all inputs in a region, a modal-style "necessarily" claim about their behaviour, and how far can that scale ([[verification]])? And do language models reason well about counterfactuals and possibilities, or do they pattern-match? Evaluations are mixed and the answers depend on the task. Causal reasoning about hypothetical interventions is a central open challenge ([[counterfactuals]]).

Open: what kind of thing a possible world is, how we can know what is possible, and how machines can reason reliably about what might happen.

?? What did the 2007 Turing Award recognise?
- The invention of the search engine.
- *Work by Clarke, Emerson and Sifakis on model checking, a method of verifying systems across all reachable states.
- The first language model.
- A chess program.
>> Model checking checks a property over a graph of possible states, close in spirit to reasoning over possible worlds.
