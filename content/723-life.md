@@ diagnosis-tests
say: A diagnosis is a best explanation, reached by starting with what is common, adding clues from the story, the examination and tests, and updating the odds each time, because no single test is certain.
mixup: A positive test does not mean you have the disease. How much a positive result tells you depends on how common the disease is as well as on how good the test is.
real: In 1982 the physician and statistician David Eddy described what happened when doctors were asked a mammography question: a woman with no symptoms has a positive screening result, and the test is quite accurate, so how likely is it that she has breast cancer? Most of the doctors he asked gave an answer close to the test's accuracy, far too high, because they forgot how rare the cancer was in that group. Gerd Gigerenzer and Ulrich Hoffrage (1995) later showed that the same problem became much easier when it was stated in counts of people instead of percentages.

## 1
Think of a detective. A house has been broken into. The detective does not wait for a confession. She looks at the broken window, the muddy footprints and who was at home, and asks which story fits all the clues best. Some clues point one way, some another. She keeps a short list of suspects and crosses names off as new facts arrive.

A doctor does the same with a body. The patient tells the story: where it hurts, since when, what makes it better. The doctor looks, listens and feels. Then, if needed, comes a test: a blood sample, a swab, a scan. Each clue makes some explanations more likely and others less likely.

The usual rule is to start with what is common. A cough and a runny nose in winter is far more likely a cold than something rare. But the doctor also keeps a short list of the dangerous things that must not be missed, and checks those too. This careful weighing of clues is called **diagnosis**.

?? Why does a doctor start by thinking about common illnesses first?
- Because rare illnesses are not real.
- *Because a given set of clues is usually caused by something common, so that is the best first guess.
- Because tests are only made for common illnesses.
- Because common illnesses are always mild.
>> Common causes explain most cases, so they lead the list, while dangerous rare ones are still checked.

## 2
A **diagnosis** is the name of the most likely explanation for a patient's problem. Doctors reach it by gathering three kinds of evidence:

- **History**: the patient's own account, plus past illnesses, medicines and family.
- **Examination**: what the doctor can see, feel and hear, such as a pulse, a rash or a swollen gland.
- **Tests**: blood counts, swabs, urine tests, scans and others.

The doctor builds a **differential diagnosis**, a ranked list of possible causes, and uses each new clue to move items up or down. Tests are chosen to tell the top few apart, not to collect numbers for their own sake.

**What a test can and cannot tell you.** Two measures describe a test. **Sensitivity** is how often it is positive in people who have the disease. **Specificity** is how often it is negative in people who do not. No test has both at 100%. And neither measure tells you what a positive result means for you. That also depends on how common the condition is among people like you, which is its [[base-rates|base rate]].

**How to think about it.** A diagnosis is a belief that gets revised, not a label that gets found. The expert habit is the one in [[bayes|Bayes' rule]]: start with how likely each cause was, then let each clue shift the odds. This sits on top of the idea of [[health-disease|health and disease]], since a doctor looks for signs that the body has departed from normal, and it leads on to [[medical-imaging]] and to how [[confusion-matrix|confusion matrices]] score any classifier, human or machine.

?? A test is 90% sensitive. What does that mean?
- That 90% of positive results are correct.
- *That 90% of people who have the disease test positive.
- That the disease is present in 90% of people.
- That the test is right 90% of the time for everyone.
>> Sensitivity is about the sick people only: of those who have the disease, how many does the test catch.

## 3
**Worked example: a screening test, by counting people.** Suppose a disease affects 1 person in 100. A test has sensitivity 90% and specificity 95%. You test 1,000 people and get a positive result. How worried should you be?

| Group | People | Test positive | Test negative |
|---|---|---|---|
| Have the disease | 10 | 9 (90%) | 1 |
| Do not have it | 990 | about 50 (5%) | about 940 |

Positives in total: $9 + 50 = 59$ (50 is 49.5 rounded). Of those, only 9 are truly sick.

$$\text{chance of disease given a positive test} = \frac{9}{59} \approx 15\%$$

So even with a good test, about 6 in 7 positives are false alarms, because there are so many more healthy people than sick ones. This number is the **positive predictive value**.

Now change one thing: the patient has symptoms that make the disease more likely, so for people like her the rate is 1 in 5. In 1,000 such people, 200 have it and 180 test positive; 800 do not and 40 test positive. Now 180 of 220 positives are real, about 82%.

**The lesson.** The same test and the same result mean different things in different people. That is why doctors do not order every test for everyone: a test is most useful when the doctor already suspects the disease.

**Common thinking traps.** Anchoring on the first idea, stopping once one explanation is found, and ignoring base rates are the usual ones. Doctors use checklists and "what else could this be?" questions to guard against them.

?? In the example, why are most positive results false alarms?
- The test is faulty.
- *Healthy people far outnumber sick people, so even a small false-positive rate produces many false alarms.
- Sick people are hard to test.
- Specificity does not matter for screening.
>> Five per cent of 990 healthy people is about 50 false positives, which swamps the 9 true ones.

## 4
**Under the hood (specialist).**

**The odds form of Bayes' rule.** Work with odds, not probabilities. A test result changes the odds by a fixed factor, the **likelihood ratio**:

$$\text{posterior odds} = \text{prior odds} \times LR, \qquad LR^{+} = \frac{\text{sensitivity}}{1 - \text{specificity}}, \quad LR^{-} = \frac{1-\text{sensitivity}}{\text{specificity}}$$

For the test above, $LR^{+} = 0.90 / 0.05 = 18$. Prior odds of 1 to 99 become $18/99 \approx 0.18$, which is a probability of $0.18/1.18 \approx 15\%$. Same answer, much faster, and tests can be chained: multiply by each likelihood ratio, provided the tests are independent given the disease (often they are not).

**Thresholds and curves.** Most tests measure a number, such as a troponin level, and the lab picks a cut-off. Lowering it catches more sick people but gives more false alarms. Plotting sensitivity against $1 - $ specificity for every cut-off gives the **ROC curve**; the area under it summarises how well the test separates the groups. The right cut-off depends on the costs: missing a heart attack is worse than an extra observation night.

**Study quality.** Test accuracy is measured against a "reference standard", such as biopsy or follow-up. Common biases include **spectrum bias** (testing only clear-cut cases makes a test look better than it is) and **verification bias** (only the test-positives get the reference check). Reporting guidance for accuracy studies is called STARD.

**Cognitive errors.** Studies of diagnostic mistakes find that many come from reasoning, not missing knowledge: premature closure, anchoring, and failing to revisit the diagnosis when the course of illness does not fit.

**Where AI meets it.** Almost everything above transfers directly to machine classifiers.

- A model that reads a scan or a record is a test: it has sensitivity, specificity and an ROC curve, and its positive predictive value collapses when the condition is rare, exactly as above ([[metrics]], [[precision-recall]], [[base-rates]]).
- A model moved to a hospital with a different patient mix can behave very differently, because the prior changes ([[calibration]], [[data-bias]]).
- Naive Bayes classifiers were among the first computer diagnostic aids, multiplying likelihood ratios under the independence assumption ([[naive-bayes]]).
- Deep networks now read images such as retinal photographs and mammograms ([[medical-imaging]]).

The analogy is loose in one respect: a human diagnostician also chooses what to ask next and can talk to the patient, while most deployed models only classify what they are shown.

?? A test has sensitivity 90% and specificity 95%. What is its positive likelihood ratio?
- 0.5
- 4.5
- *18
- 95
>> $LR^{+}$ is sensitivity divided by the false-positive rate: $0.90 / 0.05 = 18$.

## 5
**Open problems in diagnosis.**

- **How common is error?** Estimates of how often diagnoses are wrong or late are hard to make, because errors are often found only later and records are incomplete. Studies of outpatients in the United States have suggested that a few per cent of adults a year are affected, but the figures depend heavily on how an error is defined.
- **Overdiagnosis.** Sensitive screening finds real abnormalities that would never have caused harm in a lifetime, such as slow-growing cancers. Whether a given screening programme does more good than harm, and for whom, is still argued over for breast and prostate screening.
- **Combining clues.** Real patients have many weak clues that interact. Good methods for combining them, without assuming independence, remain unfinished.

**Where it meets AI.**

- McKinney and colleagues (2020) reported a model that read screening mammograms with fewer false positives and false negatives than the radiologists in their comparison. How well this carries over to different clinics, scanners and populations is still being studied.
- Obermeyer and colleagues (2019) examined a widely used health-risk algorithm and found that it favoured white patients over sicker Black patients, because it predicted future healthcare cost as a stand-in for need. The lesson for diagnosis is that the label a model is trained on may not be the thing you care about ([[fairness]], [[test-bias-fairness]]).
- Large language models can now produce differential lists from case descriptions in studies, but how they fit into real clinics, who is responsible for the result, and whether they make doctors better or lazier are open questions.

**Still unknown.** How to measure a diagnostic tool by patient outcomes, not just accuracy scores; how to keep human judgement sharp as tools grow; and how to share the benefits fairly.

?? What was the lesson of the risk algorithm studied by Obermeyer and colleagues (2019)?
- Algorithms cannot be used in medicine.
- *A model trained on a convenient stand-in for what you care about, such as cost instead of need, can be unfair.
- Healthcare cost never varies between people.
- Race is the only thing that matters in diagnosis.
>> Spending was lower for equally sick Black patients, so a model predicting spending underestimated their need.

@@ digestion
say: Digestion cuts food into small molecules with chewing, acid and enzymes, then the lining of the small intestine absorbs them into the blood and lymph to be used as fuel and building material.
mixup: Most digestion and absorption happen in the small intestine, not the stomach. The stomach mainly mixes, adds acid and starts on protein; the small intestine does the bulk of the work, and the large intestine mostly recovers water.
real: In 1822 a young fur-company worker named Alexis St. Martin was accidentally shot in the stomach at a trading post in what is now Michigan. The army surgeon William Beaumont treated him, and the wound healed with a small opening into the stomach. Over the next decade Beaumont used it to watch digestion directly, lowering food on a string and recording how long it took to break down. He published his findings in 1833, and they showed that digestion is chemical, not merely grinding.

## 1
A sandwich is far too big to be part of you. Your body is made of tiny parts, and only tiny pieces can pass into your blood. So the sandwich must be taken apart.

Picture a long, winding tube from your mouth to the other end. The sandwich travels down it like a parcel on a conveyor belt through a series of workshops. In the first, teeth tear it up and spit softens it. In the next, a bath of acid and a churning muscle turn it into a thick soup. Then in a long, narrow tube, juices pour in and cut the soup into pieces so small they are almost like dust.

The walls of that long tube are covered in millions of tiny folds, like a deep-pile carpet, and the small pieces slip through into the blood. The blood carries them to every part of your body, where they are burnt for energy or used to build and mend you. What is left over carries on to the end of the tube and leaves.

This whole process of taking food apart and moving the useful pieces into the body is called **digestion**.

?? Why must food be broken into tiny pieces before it can enter the blood?
- Because the blood is not allowed to carry food.
- *Because the gut wall only lets very small molecules through.
- Because teeth cannot be used otherwise.
- Because small pieces taste better.
>> Large molecules cannot cross the gut lining, so food must be cut into small building blocks first.

## 2
**Digestion** is the breakdown of food into molecules small enough to absorb. It has two parts:

- **Mechanical**: chewing, and the churning of the stomach and gut muscles, which make food into smaller, wetter lumps with more surface to work on.
- **Chemical**: [[enzymes]] that cut large molecules into small ones. The main building blocks of food are described in [[biomolecules]]: starches are cut into sugars, proteins into amino acids, fats into fatty acids and glycerol-based pieces.

**The route.** Mouth, gullet, stomach, small intestine, large intestine. The liver, gall bladder and pancreas are helpers: they make bile and digestive juices that join the food in the first part of the small intestine. Together this is a system of organs, as described in [[tissues-organs]].

**Absorption** is the next step: the pieces pass through the gut lining into the blood or lymph. It happens mostly in the small intestine, which is folded into ridges, finger-like villi and even finer microvilli to give a huge surface.

**What it is not.** Digestion is not the same as respiration: digestion happens outside your cells, in the gut, and releases no usable energy by itself. The energy comes later, when cells burn the absorbed sugars and fats ([[respiration]]).

**How to think about it.** Digestion is a disassembly line followed by a delivery service. Sugar from the sandwich reaches the blood to become [[blood-sugar]], and the part you cannot digest feeds the gut's own [[microbiome]].

?? Where does most absorption of nutrients take place?
- The mouth.
- The stomach.
- *The small intestine.
- The large intestine.
>> The small intestine has the largest absorbing surface, with villi and microvilli, and receives the digestive juices.

## 3
**Following a sandwich step by step.**

| Where | What happens | Main chemicals | What is made |
|---|---|---|---|
| Mouth | Chewing, saliva mixes in | Salivary amylase | Starch starts to become short sugar chains |
| Stomach | Churning; acid kills many microbes | Hydrochloric acid, pepsin | Protein cut into shorter chains |
| Small intestine, first part | Bile and pancreatic juice join | Bile, lipase, amylase, proteases | Fat droplets split; starch and protein cut further |
| Small intestine, lining | Last cuts, then absorption | Enzymes on the surface of the lining | Glucose, amino acids, fatty acids |
| Large intestine | Water taken back | None needed | Solid waste |

**Starch by hand.** Bread is mostly starch, a long chain of glucose units. Amylase cuts it into two-unit sugars called maltose, and an enzyme on the gut lining, maltase, cuts each maltose into two glucose molecules. So 100 glucose units in a chain end up as 100 separate glucose molecules ready to absorb.

**Fat needs help.** Butter does not mix with watery gut juices. **Bile**, made in the liver, acts like washing-up liquid: it breaks fat into tiny droplets, giving the fat-cutting enzyme lipase much more surface to work on.

**Acid.** Stomach acid has a pH of around 1.5 to 3.5, strong enough to damage the stomach's own cells, so the wall is protected by a layer of mucus. The enzyme pepsin works best at that acidity, but pancreatic juice is alkaline, so it neutralises the acid when the soup reaches the small intestine, allowing the next set of enzymes to work.

**Where each food group goes.** Sugars and amino acids pass into blood vessels that go straight to the liver. Most fats take a different route into the lymph vessels first. Fibre is not digested by us at all, but it moves the contents along and feeds gut microbes.

?? Why does the small intestine have folds, villi and microvilli?
- To churn food into a paste.
- To make acid.
- *To give a very large surface for absorption.
- To store food for later.
>> More surface means more contact with the food, so more molecules can be absorbed.

## 4
**Under the hood (specialist).**

**Control.** Digestion is run by the nervous system and by hormones. Seeing or smelling food starts saliva and acid production. Gastrin from the stomach raises acid output; secretin from the first part of the small intestine tells the pancreas to release bicarbonate; cholecystokinin (CCK) triggers bile and enzyme release when fat and protein arrive. Gut muscles move food by **peristalsis**, waves of contraction, organised by a network of neurons in the gut wall sometimes called the enteric nervous system.

**Absorption mechanisms.** Glucose and galactose enter the lining cells together with sodium through the transporter SGLT1, which is driven by the sodium gradient. Fructose enters through a different carrier, GLUT5, which is one reason too much of it can cause gut symptoms. Amino acids and small peptides use further transporters. Fatty acids go through the cell membrane, are reassembled into fat inside the cell and packaged into particles called chylomicrons that leave through lymph. Vitamin B12 needs a protein made in the stomach, intrinsic factor, so removing the stomach or damaging its lining can lead to B12 deficiency.

**How big is the surface?** Textbooks have long compared the small intestine's surface to a tennis court. More careful measurements of living tissue (Helander and Fändriks, 2014) suggested that the whole digestive tract has nearer 30 square metres, most of it in the small intestine, still far more than the skin.

**Things that go wrong.**

- **Lactose intolerance**: many adults make less lactase after childhood, so milk sugar reaches the large intestine and is fermented by microbes, causing gas and diarrhoea. Continued lactase production in adulthood is common in some populations and is a standard example of recent human evolution.
- **Coeliac disease**: an immune reaction to gluten flattens the villi and reduces absorption.
- **Food allergy**: an immune reaction to a food protein, different from intolerance, which is a digestion problem.

**Where AI meets it.** The connection is with the next layer up: predicting how a person responds to food. Zeevi and colleagues (2015) measured blood sugar after meals in about 800 people and found that different people respond very differently to the same food. They built a machine-learning model using the gut microbiome, blood tests and diet to predict each person's response, and it did better than counting carbohydrates or calories. This links digestion to [[blood-sugar]], the [[microbiome]], [[regression]] and [[generalisation]]. It is a prediction model for one outcome, not a model of digestion itself, and the study itself needed careful replication.

?? Why does fructose absorption differ from glucose absorption?
- Fructose cannot be absorbed at all.
- *It uses a different transporter, GLUT5, instead of the sodium-coupled SGLT1.
- Fructose is absorbed in the stomach.
- Fructose needs bile.
>> The gut lining has separate carriers for different sugars, each with different capacity.

## 5
**Open problems in digestion science.**

- **Individual differences.** People differ in their enzymes, gut microbes, gut movement and hormone signals. How much of the variation in how people respond to the same food comes from each is still being worked out. Berry and colleagues (2020) compared identical twins and unrelated people eating the same standardised meals and found that genes explained only a modest part of the variation in blood fat and sugar responses after meals.
- **Is all food equal?** Whether food processing itself, not just the nutrient content, changes how much we eat and absorb. Hall and colleagues (2019) ran a tightly controlled two-week trial in which adults living in a research ward ate either ultra-processed or unprocessed diets matched for what was offered. People on the ultra-processed diet ate about 500 more calories a day and gained weight. This is a small study and the cause is still debated: speed of eating, energy density and texture are all candidates.
- **The gut-brain link.** The gut has its own neurons and sends signals to the brain through nerves and hormones. How strongly gut microbes shape mood and behaviour in people, as opposed to in mice, is a field with many claims and fewer solid tests.
- **Dietary advice.** Much nutrition research relies on people reporting what they eat, which is notoriously unreliable, so many dietary effects remain contested.

**Where it meets AI.** Models that predict a person's glucose or weight response could support personalised diets, but they need large, carefully measured datasets, and food records are noisy. A model trained on one population's gut microbes may not hold in another. Whether personalised advice actually improves long-term health, not only short-term blood sugar, has not been settled.

**Still unknown.** How gut microbes and the host adapt to each other over a lifetime, and which of the many effects reported for diet are real and large enough to matter.

?? What did Beaumont's studies on Alexis St. Martin show in the 1820s and 1830s?
- That digestion is only the grinding of food.
- *That digestion in the stomach is chemical as well as mechanical, and he could watch it happen.
- That the stomach is not used for digestion.
- That food is digested in the mouth only.
>> The opening in St. Martin's stomach let Beaumont take samples of gastric juice and watch food dissolve over time.

@@ dna-replication
say: Before a cell divides, the two strands of its DNA separate and each is used as a template to build a new partner strand, so each daughter helix keeps one old strand and one new strand.
mixup: Replication does not make a brand new double helix from scratch, and it does not leave one copy old and one copy new. Each of the two new molecules is half old and half new, which is why it is called semi-conservative.
real: In 1958 Matthew Meselson and Franklin Stahl grew bacteria for many generations in a heavy form of nitrogen, then moved them to ordinary nitrogen and spun samples of their DNA in a very dense salt solution to separate heavy from light molecules. After one generation, all the DNA sat at an in-between weight. After two, half was in-between and half was light. That pattern fits only the idea that each new helix keeps one old strand, and it settled the question.

## 1
Imagine a zip that holds two ribbons together. Each ribbon has a pattern of coloured beads. You unzip it down the middle. Now you have two ribbons, each one half of the original.

You want two complete zips. For each loose ribbon you build a new partner, bead by bead. The rule is strict: wherever the old ribbon has a red bead, the partner gets a blue; wherever it has green, the partner gets yellow. Because the rule never changes, the new partner is always exactly the right match.

Finish both, and you have two zips that look identical. Each has one old ribbon and one brand-new ribbon.

A cell does exactly this with its DNA before it divides. The two strands separate, each one acts as a **template**, and a new strand is built against each. This is **DNA replication**.

?? After replication, what does each new DNA molecule contain?
- Two brand-new strands.
- Two old strands.
- *One old strand and one new strand.
- A single strand.
>> Each old strand is kept and paired with a newly made partner.

## 2
**DNA replication** is the copying of a cell's DNA, which happens once before every cell division ([[cell-division]]).

It works because of the structure of the molecule ([[dna-structure]]). DNA is a double helix made of two strands. Each strand is a chain of four kinds of unit, called bases: A, T, C and G. The strands are held together by pairing, A always with T, and C always with G. So if you know one strand, you can work out the other.

**The steps in outline.**

1. Enzymes unwind the helix and separate the strands at a point called an origin.
2. Another enzyme, **DNA polymerase**, reads each strand and adds matching bases one at a time to build a new partner.
3. Other enzymes join the pieces and check the work.

**Why it matters.** A body has trillions of cells made from one starting cell. Every time one divides, each new cell needs a full, accurate set of instructions. Mistakes in copying are one source of [[mutation|mutations]]. That means replication sets the balance between keeping genes stable and allowing the small changes that evolution works on.

**What it is not.** Replication copies DNA. It is not the reading of a gene to make protein, which is a different process called transcription and translation ([[gene-regulation]]). Replication is also not the same as cell division, but it must happen first.

**How to think about it.** The pairing rule means the molecule carries its own proofreading key: each strand is the answer sheet for the other. Chromosomes carry the DNA that is copied ([[chromosomes]]), and the process is run by [[enzymes]].

?? Why can one DNA strand be used to build its partner?
- The strands are identical.
- *The bases pair by a fixed rule: A with T and C with G.
- Because polymerase makes up the sequence.
- Because DNA has no sequence.
>> Each base has only one possible partner, so a strand fixes its partner's sequence.

## 3
**Meselson and Stahl by hand.** Three ways replication could work:

- **Conservative**: the old double helix stays whole and a completely new one is made.
- **Semi-conservative**: each new helix has one old strand and one new strand.
- **Dispersive**: each strand is a patchwork of old and new pieces.

Heavy-nitrogen DNA is labelled H (both strands heavy), ordinary DNA is L (both light), and a half-and-half molecule is HL. Start with all H, then switch to a light food supply. Predict what you should see after each division:

| Generation | Conservative | Semi-conservative | Dispersive |
|---|---|---|---|
| 0 | all HH | all HH | all HH |
| 1 | half HH, half LL | all HL | all in-between |
| 2 | quarter HH, three-quarters LL | half HL, half LL | all lighter in-between |

The experiment found all in-between after generation 1, which rules out conservative copying. After generation 2 it found two bands, in-between and light, which rules out dispersive copying. Only the semi-conservative model fits both results.

**A small copying example.** Take the strand 5'-ATGC-3'. The partner strand pairs base by base: A with T, T with A, G with C, C with G. It runs in the opposite direction, so written the same way it is 5'-GCAT-3'.

**Why direction matters.** DNA polymerase can add new bases only at one end of a growing strand, so it can build only in one direction (5' to 3'). On one template strand it can run smoothly after the unwinding fork. On the other, it has to work backwards in short pieces called **Okazaki fragments**, which a joining enzyme (ligase) stitches together afterwards.

**Scale.** The human genome has about 3 billion base pairs in a single copy. A cell copies it all during the S phase of its cycle, which lasts several hours, starting from many origins at once.

?? After two generations in Meselson and Stahl's experiment, what did they see?
- All heavy DNA.
- All in-between DNA.
- *Half in-between and half light DNA.
- Only light DNA.
>> Semi-conservative copying makes HL and LL molecules in equal numbers in generation 2.

## 4
**Under the hood (specialist).**

**The machinery.** In bacteria: a helicase unwinds the helix; single-strand binding proteins keep the strands apart; a primase makes a short RNA primer, because polymerase cannot start a chain from nothing; DNA polymerase III extends the primer; polymerase I removes primers and fills gaps; ligase seals the nicks. Human cells use broadly similar steps with different named polymerases (such as polymerases delta and epsilon), and a ring-shaped clamp keeps polymerase attached to the template so it can copy thousands of bases without falling off.

**Speed.** A bacterial fork moves at about 1,000 bases per second, and its single circular chromosome has one origin. A human fork moves much more slowly, around 50 bases per second, so human cells use tens of thousands of origins, firing in a controlled order during the S phase of the cell cycle. Origins are licensed once per cycle, which stops any region being copied twice.

**Accuracy.** Three layers keep the error rate extremely low.

| Layer | Approximate error rate after it |
|---|---|
| Base selection by polymerase | about 1 in 100,000 |
| Proofreading (3' to 5' exonuclease removes a wrong base) | about 1 in 10 million |
| Mismatch repair after copying | about 1 in 1 billion or lower |

With about 6 billion bases to copy in a human cell, a rate of one error per billion still allows a handful of new mutations per division. Defects in these systems cause disease: faulty mismatch repair, for example, is behind a hereditary form of colon cancer.

**The end problem.** Because polymerase needs a primer, the very tip of a linear chromosome cannot be fully copied. Telomeres (repeated sequences at the ends) absorb the shortening, and the enzyme telomerase can rebuild them in cells such as stem cells and many cancer cells.

**A technique born from it.** The polymerase chain reaction (PCR), developed by Kary Mullis in the 1980s, copies a chosen stretch of DNA in a test tube by repeating three steps: heat to separate the strands, cool to let short primers attach, then warm so a heat-tolerant polymerase builds new strands. Each cycle doubles the number of copies, so after $n$ cycles you have about $2^n$ times as many: 30 cycles give about a billion-fold increase.

**Where AI meets it.** There is no deep AI connection to the mechanism itself. The nearest link is conceptual: error-correcting systems in computing also use redundancy, here the matching strand, to catch and repair mistakes. That is an analogy, not a shared method.

?? Why can't polymerase start a new strand without a primer?
- It is too slow.
- *It can only extend an existing chain, so a short RNA primer has to be laid down first.
- Primers are made of protein.
- The helix is too tightly wound.
>> Polymerase adds to a free end; the primer supplies the first one.

## 5
**Open problems.**

- **Where do copying errors come from?** Mutation rates are known, but how much each layer of error control contributes in different tissues and ages is still being measured. Studies of somatic mutations show that normal cells in healthy people accumulate mutations over a lifetime, and the balance between copying errors and chemical damage between divisions is debated.
- **Replication stress.** Forks stall at damaged DNA, tightly wound regions or collisions with transcription. How cells restart or bypass stalled forks, and how that leads to rearrangements in cancer, are active research areas.
- **Timing and organisation.** Why different regions of the genome are copied in a fixed order, and how the 3D folding of chromosomes decides it, is still being worked out.
- **The origin question.** In humans, origins are not defined by a single simple sequence the way they are in bacteria or budding yeast. Which DNA features mark an origin is still unsettled, and different mapping methods give partly different answers.

**Landmark work.** Meselson and Stahl (1958) established semi-conservative replication. Reiji Okazaki and colleagues (1968) discovered the short fragments on the lagging strand. Arthur Kornberg isolated the first DNA polymerase in the 1950s and shared a Nobel Prize in 1959 for synthesising DNA in a test tube.

**Still unknown.** How the whole system of origin choice, fork repair and timing is coordinated across a genome, and how it changes with ageing and cancer. There is no strong AI-specific open question here, apart from the general use of models to analyse sequencing data from these experiments.

?? Which experiment showed that DNA replication is semi-conservative?
- Mendel's pea crosses.
- *Meselson and Stahl's heavy-nitrogen experiment of 1958.
- Mullis's PCR.
- Okazaki's fragments.
>> Their density-gradient bands matched only the half-old, half-new prediction.

@@ dominance
say: A dominant version of a gene shows in the trait when you have even one copy, while a recessive version shows only when both copies are the recessive kind, so a recessive trait can hide in carriers for generations.
mixup: Dominant does not mean better, stronger or more common. It only describes which version shows when the two copies differ. Some harmful conditions are dominant and some harmless traits are recessive.
real: Gregor Mendel, an Augustinian monk working in Brno in the 1850s and 1860s, crossed pea plants and counted the offspring. When he crossed tall plants with short ones, every child was tall. When he let those children breed, the short trait returned in the next generation: he counted 787 tall plants and 277 short ones, about 3 to 1. He published in 1866, but his work was largely ignored until 1900, when several botanists rediscovered it.

## 1
Imagine you have two paintbrushes for one picture, but the instructions from your mum and dad do not agree. Mum says "paint it red", Dad says "paint it white". What colour appears?

In some cases, one instruction always wins. Whenever the "red" instruction is present, you get red, even if the other one says white. The winning instruction is called **dominant**. The one that loses is **recessive**. White appears only when both instructions say white.

That explains something that puzzled people for centuries. Two parents with brown eyes can have a blue-eyed child, and a trait can skip a whole generation and then come back. The hidden instruction was there all along, quietly carried by someone who did not show it, until it met a matching copy from the other parent.

?? When can a recessive trait show up?
- When just one copy is present.
- *When both copies are the recessive version.
- Never, because the dominant version always wins.
- Only in grandparents.
>> A recessive version is masked by a dominant one, so it shows only when no dominant copy is present.

## 2
Each person has two copies of most genes, one from each parent. The different versions of a gene are called **alleles** ([[inheritance]]). Suppose a gene has two alleles, written $A$ and $a$. Everyone has one of three combinations:

- $AA$: two copies of the same allele,
- $Aa$: one of each,
- $aa$: two copies of the other.

If $A$ is **dominant** over $a$, then both $AA$ and $Aa$ show the $A$ trait and only $aa$ shows the $a$ trait. People with $Aa$ are **carriers** of $a$: they do not show it but can pass it on.

**Where you meet it.** Genetic counsellors use these patterns to tell families the chance that a child will inherit a condition ([[genetic-disease]]). The cystic fibrosis example is the standard one: it is recessive, so two healthy carrier parents can have an affected child.

**What it is not.**

- It is not about how common a trait is. A dominant trait can be rare, such as the extra-fingers condition polydactyly, while a recessive trait can be common.
- It is not about severity. Huntington's disease is dominant and serious; having type O blood is recessive and harmless.
- It does not hold for every gene. Many traits come from several genes together, and some alleles blend or share the effect.

**How to think about it.** Dominance describes how a pair of alleles combine, not a property of one allele alone. It is the rule that the [[punnett|Punnett square]] needs to turn parents' genes into children's odds, and it is the starting point for more complex patterns of [[genetic-variation|variation]].

?? A child has the dominant trait. Which genotypes are possible?
- Only $aa$.
- Only $AA$.
- *$AA$ or $Aa$.
- Only $Aa$.
>> One dominant allele is enough to show the trait, so both $AA$ and $Aa$ look the same.

## 3
**Two carrier parents.** Cystic fibrosis is recessive. Write $C$ for the working allele and $c$ for the faulty one. Both parents are carriers, $Cc$. Each parent passes on either $C$ or $c$, with equal chance. List all four combinations:

| | from Dad: $C$ | from Dad: $c$ |
|---|---|---|
| **from Mum: $C$** | $CC$ | $Cc$ |
| **from Mum: $c$** | $Cc$ | $cc$ |

- $CC$, unaffected, not a carrier: 1 in 4 (25%).
- $Cc$, unaffected carrier: 2 in 4 (50%).
- $cc$, affected: 1 in 4 (25%).

So each child of two carriers has a 25% chance of being affected, whatever happened to earlier children. The chance resets at every pregnancy, like a coin toss.

**Mendel's 3 to 1.** Cross two $Tt$ tall plants. The same table gives $TT$, $Tt$, $Tt$, $tt$, so three tall plants for every short one. Mendel's 787 to 277 is 2.84 to 1, very close to 3 to 1.

**Why a trait can skip a generation.** A grandparent with $cc$ and a partner with $CC$ have children who are all $Cc$: unaffected carriers. If one of those children has a child with another carrier, the trait can return. It was in the family all along.

**Other patterns.**

- **Incomplete dominance**: neither allele wins, so $Aa$ looks like a blend, such as red and white snapdragons giving pink.
- **Codominance**: both alleles show fully. In blood groups, someone with $A$ and $B$ alleles has type AB, with both markers on the cells.

?? Two carriers of a recessive condition have a child. What is the chance the child is affected?
- 0%
- 50%
- *25%
- 100%
>> Only one of the four equally likely combinations, $cc$, gives two faulty copies.

## 4
**Under the hood (specialist).**

**Why recessive?** Most recessive alleles are "loss of function": a faulty enzyme or protein. One working copy often makes enough product, a situation called **haplosufficiency**, so $Aa$ looks normal. When one copy is not enough, the same loss of function acts dominantly (**haploinsufficiency**). A dominant effect can also arise from a gain of function, as in Huntington's disease, where a repeated CAG stretch makes a toxic protein, or from a **dominant-negative** protein that interferes with the normal copy.

**From incidence to carrier rate: Hardy–Weinberg.** In a large, randomly mating population, if the allele frequencies are $p$ and $q = 1 - p$, the genotype frequencies are

$$p^2 \; (AA), \qquad 2pq \; (Aa), \qquad q^2 \; (aa).$$

Cystic fibrosis affects about 1 in 2,500 people of Northern European ancestry. So $q^2 = 1/2500$, giving $q = 0.02$. The carrier rate is $2pq \approx 2 \times 0.98 \times 0.02 \approx 0.039$, about 1 in 25. Most carriers never know. This is why the disease looks rare while the allele is not.

**Complications that real counselling has to handle.**

- **Penetrance**: the share of people with the genotype who show the trait at all. Some dominant conditions skip people who carry the allele.
- **Expressivity**: the same genotype can cause mild or severe effects.
- **Modifier genes and environment** change the outcome.
- **Sex-linked genes** on the X chromosome follow a different pattern, because males have only one X.
- **Dominance can depend on what you measure**: the sickle cell allele is recessive for anaemia but acts differently for malaria resistance, where carriers are protected.

**Where AI meets it.** The link is in predicting what variants do. Cheng and colleagues (2023) published AlphaMissense, a model, built on AlphaFold-style protein modelling, that scores single-letter changes in proteins as likely harmless or likely harmful, and applied it to millions of possible changes in human proteins. These scores help flag candidates for rare genetic disease ([[genetic-disease]], [[protein-folding]]). But the scores do not say whether an allele will act dominantly or recessively, and they must be checked against clinical evidence. Calculating a carrier's risk from a family tree is also a small [[bayes|Bayesian]] problem, with each healthy relative lowering the probability.

?? About what share of Northern Europeans carry a cystic fibrosis allele, given an incidence of 1 in 2,500?
- 1 in 2,500
- *About 1 in 25
- About 1 in 4
- About 1 in 500,000
>> $q = 0.02$, so the carrier rate $2pq$ is about 0.039.

## 5
**Open problems.**

- **Beyond one gene.** Most common traits and diseases, such as height or type 2 diabetes, come from many genes plus environment. How the simple dominant and recessive rules fit into that bigger picture, and how interacting alleles shape risk, is still being mapped. For many people, a "carrier" of a recessive condition may have mild effects that old categories miss.
- **Reduced penetrance.** Why some people with a disease-causing variant stay healthy is often unexplained. Protective variants elsewhere in the genome, environment, and chance may all play parts. Large biobanks now show that variants first found in sick families are sometimes much less severe in the general population.
- **Variant interpretation.** For a huge share of the variants found in genetic tests, doctors cannot say whether they are harmful, a gap called variants of uncertain significance. Closing it needs both lab experiments and models.
- **Did Mendel's data look too good?** R. A. Fisher (1936) argued that Mendel's counts were closer to the expected ratios than chance would usually allow. Historians and statisticians have debated why since: unconscious bias, how plants were sorted, or something else. The result of the debate does not affect Mendel's laws, which have been confirmed many times.

**Where it meets AI.** Models like AlphaMissense (Cheng and colleagues, 2023) and others predict which changes damage a protein. They are useful for ranking, but how well they perform in different populations and how to combine them with human evidence are open. Training data comes largely from people of European ancestry, so there are fairness questions ([[data-bias]]).

**Still unknown.** How to turn the complete genome into a trustworthy, individual risk estimate that includes dominance, interactions and environment.

?? Why is Fisher's 1936 comment on Mendel's data still discussed?
- It showed that Mendel's laws are false.
- *He argued that the counts were closer to the expected ratios than chance usually gives, and the reason is debated.
- It proved Mendel never did experiments.
- It showed that dominant alleles are always rare.
>> The argument concerns how the data were collected or reported, not whether the patterns of inheritance are real.

@@ dose-response
say: A drug's effect rises with its concentration at the target in a curve that levels off, and that concentration depends on how the body absorbs, spreads and clears the drug, so the right dose lies between too little to work and enough to harm.
mixup: Doubling the dose does not double the effect. Effects usually follow an S-shaped curve with a flat start and a flat top, and the gap between a helpful dose and a harmful one is narrow for some drugs and wide for others.
real: Warfarin, a blood thinner, is a standard case of a drug where the right dose differs a lot between people. Too little leaves a risk of clots; too much risks serious bleeding. Variants in two genes, one that affects how the liver clears the drug and one that affects the enzyme it targets, explain a large share of the difference, and from 2007 the US drug regulator added genetic information to the warfarin label. Even so, doctors still adjust the dose by regular blood tests.

## 1
Think of salt in soup. A pinch makes no difference you can taste. A spoonful makes it taste right. A cupful ruins it. And once the soup tastes salty enough, adding more does not make it noticeably "more right", only worse.

Medicines work the same way. Too little drug and nothing happens. Enough and it works. Too much and it starts to harm. The amount that is right depends on the person: a child needs less than a large adult, and someone whose body clears the drug slowly needs less than someone who clears it fast.

There is a second twist. A tablet does not go straight to where it is needed. It must be absorbed, carried around, and finally cleared away by the liver and kidneys. So the same pill can give a strong effect in one person and a weak one in another.

This link between how much you take and what it does is called **dose and response**, and it is why the number on the medicine box matters.

?? Why does the dose on a medicine matter so much?
- Because the colour of a pill decides what it does.
- *Because too little does nothing and too much can harm, and the right amount depends on the person.
- Because every person needs the same amount.
- Because larger doses always work faster and better.
>> Effect follows concentration, and the safe, useful range is limited.

## 2
**Dose** is the amount of a drug given. **Response** is the effect it produces. Two ideas connect them.

- **What the drug does to the body** (pharmacodynamics): at the site where it acts, the effect grows with concentration, then levels off when all the targets are in use ([[drug-action]]).
- **What the body does to the drug** (pharmacokinetics): four steps, often written ADME. **Absorption** into the blood, **distribution** around the body, **metabolism**, mostly by the liver, and **excretion**, mostly by the kidneys ([[kidneys]]).

**Therapeutic window.** Every drug has a concentration below which it does not work and above which side effects become unacceptable. For some drugs, such as many painkillers, this window is wide. For others, such as warfarin or lithium, it is narrow and doses are checked with blood tests.

**Why doses differ.** Age, weight, kidney and liver function, other medicines, genes, pregnancy and even food change how much drug reaches its target. A dose for a child is usually worked out by weight, and for someone with poor kidney function the dose is lowered or spaced out because the drug stays in the body longer.

**What it is not.** It is not "natural is safe". Any substance, including water and vitamins, has a dose at which it harms. A line often credited to Paracelsus in the 16th century says the dose makes the poison.

**How to think about it.** Dose is the input you control; concentration at the target is what matters; and the body sits between the two. This idea connects the chemistry of binding ([[drug-action]]) to ordinary practice, from [[health-disease|treating illness]] to the design of early drug trials, where first-time doses are started low and raised step by step.

?? Why might a person with poor kidney function need a lower dose of some drugs?
- Kidneys make the drug stronger.
- *The kidneys clear many drugs, so the drug stays in the body longer and builds up.
- Because they are always older.
- Because kidneys absorb the tablet.
>> Slower clearance means a higher concentration for longer from the same dose.

## 3
**Part 1: how much is left? Half-life.** Many drugs are cleared at a rate proportional to the amount present, so the amount halves in a fixed time, the **half-life**. Take 500 mg of a drug with a half-life of 6 hours.

| Time after the dose | Amount in the body |
|---|---|
| 0 h | 500 mg |
| 6 h | 250 mg |
| 12 h | 125 mg |
| 18 h | 62.5 mg |
| 24 h | 31.25 mg |

**Part 2: repeating the dose.** Give another 500 mg every 6 hours. Measure just after each dose, and just before the next.

| Dose number | Just after the dose | Just before the next one |
|---|---|---|
| 1 | 500 mg | 250 mg |
| 2 | 750 mg | 375 mg |
| 3 | 875 mg | 437.5 mg |
| 4 | 937.5 mg | 468.75 mg |
| Many | approaches 1,000 mg | approaches 500 mg |

The drug **accumulates** until what is cleared in one gap equals what is added, a level called the **steady state**. This takes about four to five half-lives. That is why some drugs take days to reach full effect, and why a doubled "loading" first dose is sometimes used.

**Part 3: the S-shaped curve.** Suppose the effect, as a fraction of the maximum, is $C / (C + 10)$ with $C$ in mg per litre. At $C = 1$ the effect is $1/11 = 9\%$. At $C = 10$, 50%. At $C = 100$, 91%. A hundredfold increase from $1$ to $100$ only moves the effect from 9% to 91%, and going from 10 to 100 adds just 41 points. Past a point, extra drug gives very little extra benefit but still adds side effects.

**Part 4: the safety gap.** Compare the dose that works for most people with the dose that harms. If these are close together, the drug has a **narrow therapeutic index**.

?? After 500 mg with a 6-hour half-life, how much remains after 12 hours?
- 250 mg
- *125 mg
- 62.5 mg
- 0 mg
>> Two half-lives pass, so the amount is halved twice: 500, then 250, then 125.

## 4
**Under the hood (specialist).**

**The Hill equation.** Effect as a function of concentration is often described by

$$E = E_{\max} \, \frac{C^{\,n}}{EC_{50}^{\,n} + C^{\,n}}$$

$E_{\max}$ is the top of the curve, $EC_{50}$ is the concentration giving half the maximum, and $n$ describes steepness. A larger $n$ makes a sharper switch. Plotting effect against the logarithm of dose gives the familiar S shape, so potency (how far left the curve sits) and efficacy (how high the top is) can be told apart. A weak partial agonist may be potent yet never reach the top.

**Pharmacokinetic models.** In the simplest, one-compartment model with first-order elimination:

$$C(t) = \frac{D}{V} e^{-kt}, \quad t_{1/2} = \frac{\ln 2}{k}, \quad CL = kV$$

$D$ is dose, $V$ the volume of distribution, $k$ the elimination rate and $CL$ clearance. Steady-state concentration under constant infusion is the rate in divided by $CL$, which explains why halving clearance (for example in kidney failure) doubles the steady-state level. Real drugs often need two or more compartments, and some, such as alcohol and phenytoin at higher doses, saturate their enzymes so elimination is no longer proportional to concentration, which makes doses behave in a sharply non-linear way.

**Sources of variation.** Genes for liver enzymes (such as the CYP family), interactions in which one drug blocks or speeds up the clearing of another, age, disease, and the body's own adaptation to repeated exposure (tolerance).

**How doses are chosen.** Early trials start at a low fraction of the dose that was safe in animals, then escalate while watching for side effects. Later trials compare a few doses to find the best balance. Therapeutic drug monitoring, with blood tests, is used where the window is narrow.

**Debates.** At very low doses some substances seem to have the opposite effect to high doses, a pattern called **hormesis**. Whether it is common and whether it matters for rules on radiation or chemicals is contested, as is the "linear no-threshold" assumption used in radiation protection, which treats any dose as carrying some risk.

**Where AI meets it.** Two real links.

- **Model-informed dosing.** Population pharmacokinetic models, fitted to many patients, are used to pick a starting dose and update it from a few blood levels, a Bayesian estimate of a person's own clearance ([[bayes]], [[regression]]).
- **Learning dosing policies.** Komorowski and colleagues (2018) trained a reinforcement learning system on records of intensive-care patients with sepsis to suggest fluid and drug doses, and found that patients whose real doses were close to its suggestions had better outcomes. This is learning from past records only, not a trial ([[rl-agents]], [[offline-rl]]).

The analogy is loose where it matters: a patient is not a simulator, and a model fitted to past records can confuse the doctors' choices with the drug's effect.

?? In the Hill equation, what does $EC_{50}$ mean?
- The dose that kills half the people.
- *The concentration that gives half the maximum effect.
- The maximum safe dose.
- The half-life in hours.
>> $EC_{50}$ is the concentration at which the effect is half of $E_{\max}$.

## 5
**Open problems.**

- **Personalised dosing.** Genes explain part of the variation but not all. Trials of genetic testing to guide warfarin dosing have given mixed results, with some showing benefit and others little, so when testing is worth doing is still debated.
- **Children, older people and pregnancy.** These groups are often left out of trials, so doses are extrapolated, and how best to do that is a live research area.
- **Combinations.** Many older patients take five or more medicines. Predicting how they interact, and finding the right dose for the combination, is mostly done by rules and experience, not by tested models.
- **Low-dose effects.** Whether very small exposures to radiation or chemicals carry a proportional risk, no risk, or a benefit is contested, partly because the effects are too small to measure directly.

**Where it meets AI.**

- Komorowski and colleagues (2018) showed that learning from records can propose treatment policies, but critics point out that unmeasured differences between patients can make such policies look better than they are, so prospective testing is needed.
- Machine learning models are also being used to predict how a molecule is absorbed or cleared before it is made, in the early stages of drug design. How well such predictions carry over to new kinds of molecule is a general problem of [[generalisation]].

**Still unknown.** How to build dosing tools that adapt to one patient over time, are shown to improve outcomes in real trials, and can explain themselves to the doctor.

?? What is a concern about learning dose recommendations from past hospital records?
- Records contain no doses.
- *Doctors' past choices and unmeasured patient differences can make a learned policy look better than it really is.
- Models cannot read numbers.
- Hospitals do not keep records.
>> Without a trial, the model may be learning who got which dose, not what the dose caused.

@@ dreaming
say: Vivid, story-like dreams are most common in REM sleep, when the brain is active but the body is held still, and scientists still disagree about what dreams are for and whether they have a function at all.
mixup: Dreams are not limited to REM sleep, and REM sleep does not always mean dreaming. People report dreams after being woken from other stages too, though these tend to be shorter and less vivid. Theories about what dreams are for are also still contested.
real: In 1953 Eugene Aserinsky and Nathaniel Kleitman at the University of Chicago reported that sleepers' eyes make bursts of fast, jerky movement at intervals through the night. When people were woken during those periods, they often described vivid dreams. This was the discovery of REM (rapid eye movement) sleep, and it turned the study of dreams from interpretation into measurement.

## 1
When you sleep, your brain does not switch off. Some nights it puts on a show. You are flying over your school, or taking an exam you forgot to study for, or talking to someone you have not seen in years. It all feels real until you wake up.

The odd part is how good the show is. Nobody wrote it, and yet the sleeping brain makes up places, people and whole plots, joining pieces from your life in strange ways.

During the most vivid dreams, the brain is as busy as when you are awake, but the body is kept almost still. The muscles that move your arms and legs are switched off, so you do not act out the dream.

Why we dream at all is still a puzzle. Scientists have several ideas, and none has won yet. The question is open, which makes it fun.

?? Why do most people not act out their dreams?
- They do not remember them.
- *During REM sleep, the brain switches off most of the body's voluntary muscles.
- They are awake during dreams.
- Dreams only happen in the daytime.
>> A brainstem mechanism holds the muscles still during REM sleep, a state called atonia.

## 2
**Dreaming** is experience during sleep: images, feelings and stories that seem real while they happen. It links to the stages of sleep ([[sleep-stages]]). Sleep runs in cycles of about 90 minutes, moving between lighter and deeper non-REM stages and **REM sleep**. In REM the brain is highly active, the eyes dart under the lids, breathing and heart rate become irregular, and the body is paralysed.

**Where it matters.** Sleep scientists study dreams to learn how sleep helps memory and mood ([[memory-consolidation]], [[sleep-brain]]). Dream reports are also used in some therapies, for example to treat repeated nightmares in people with post-traumatic stress.

**The main ideas about why we dream.**

- **Wish and meaning** (Freud, 1900): dreams express hidden wishes. Hard to test, and not accepted as an account of dreaming in modern science.
- **Brain noise made into story** (the activation-synthesis idea, Hobson and McCarley, 1977): random brainstem signals are woven into a story by the cortex.
- **Memory sorting**: dreams are a by-product of the brain replaying and organising the day's experience.
- **Rehearsal of threats**: dreams practise dealing with danger.
- **Emotional processing**: REM helps calm the emotional charge of memories.
- **No function**: dreams may simply be a side effect of a brain that is active during sleep.

**What it is not.** Dreaming is not a message that reliably predicts the future, and nobody has shown that dream symbols have fixed meanings.

**How to think about it.** Treat dreaming as an experience that sits on top of nightly brain processes whose purposes are partly known, such as storing memories ([[sleep-dreams]]). The experience and the process may serve different ends, or the experience may serve none.

?? Which statement about why we dream is best supported?
- Dreams have been proven to predict the future.
- Dreams are known to have one clear purpose.
- *Several theories exist and the function of dreams is still debated.
- Dreams only happen to people with a poor memory.
>> The evidence so far supports a link between sleep and memory but not a single settled purpose for dream content.

## 3
**A night of sleep by hand.** A typical adult sleeps about 8 hours, in cycles of about 90 minutes. REM periods are short early and long late. Here is a typical pattern.

| Cycle | Starts at | Deep (slow-wave) sleep | REM |
|---|---|---|---|
| 1 | 0:00 | about 40 min | about 10 min |
| 2 | 1:30 | about 30 min | about 15 min |
| 3 | 3:00 | about 20 min | about 25 min |
| 4 | 4:30 | little | about 35 min |
| 5 | 6:00 | little | about 45 min |

Adding the REM column gives about 130 minutes out of 480, or 27%. A commonly quoted figure is 20 to 25% for adults, so this is a sensible sketch. The key fact is that most REM comes in the **second half** of the night. Cut an 8-hour night short by two hours and you lose a larger share of REM than of deep sleep.

**How scientists find dreams.** The classic method is the **awakening study**: attach a sleeper to equipment that records brain waves and eye movements, wake them at set moments and ask "what was going through your mind?". Early studies found dream reports in most awakenings from REM and in a smaller share from non-REM sleep. Later work (Siclari and colleagues, 2017) showed that reports of dreaming, in either type of sleep, were linked to less slow-wave activity in a back region of the cortex, suggesting that the experience of dreaming is tied to local brain activity and not only to the sleep stage.

**A thought experiment.** If dreams help memory, what should happen when you are woken exactly when REM begins, night after night, compared with being woken during deep sleep for the same number of times? Studies of this kind, in the 1960s onwards, aimed to test this. The results are mixed, and many of them were hard to interpret because the waking itself is stressful.

?? In a typical 8-hour night, when does most REM sleep occur?
- Evenly through the night.
- Mostly in the first hour.
- *Mostly in the second half of the night.
- Only just before waking up.
>> REM periods lengthen with each cycle, so the later cycles hold most of it.

## 4
**Under the hood (specialist).**

**Measuring sleep.** Sleep is staged with **polysomnography**: EEG (brain waves) from the scalp, EOG (eye movement) and EMG (muscle tone). REM has fast, low-voltage EEG similar to waking, rapid eye movements and very low muscle tone. Non-REM has slower waves, including large slow waves and short bursts called spindles.

**Brain mechanisms.** In REM, neurons in the pons in the brainstem switch on, the cortex becomes active, and the brain's chemical state changes: acetylcholine is high and noradrenaline and serotonin are low. Parts of the brain used for emotion, such as the amygdala, are active, while the prefrontal regions that support planning and logical checks are less so. That fits the odd logic of dreams, though it does not prove it explains them.

**Memory and replay.** Wilson and McNaughton (1994) recorded neurons in the rat hippocampus and found that cells which fired together during a task tended to fire together again during later sleep, in what looks like replay. Disrupting such replay can affect learning in animals. How much dreams and replay are related in humans is an open question, because replay happens mostly in non-REM sleep, while the most vivid dreams happen in REM.

**Competing accounts.**

| Account | Claim | Main difficulty |
|---|---|---|
| Activation-synthesis | Dreams are the cortex's story about random signals | Dreams seem more structured than that; they are also found outside REM |
| Threat simulation (Revonsuo, 2000) | Dreams rehearse threats | Many dreams are not threatening |
| Memory consolidation | Dreams reflect the processing of memories | Dream content is not an accurate replay of memories |
| Overfitted brain (Hoel, 2021) | Dreams are noisy, unusual inputs that stop the brain over-fitting to daily routine | Hard to test directly |
| No function | By-product | Hard to prove a negative |

**Where AI meets it.** Hoel's idea is borrowed from machine learning: a network trained on a narrow set of data does well on it but poorly on new inputs, so training tricks that add noise or distortion help it [[generalisation|generalise]]. Related ideas are [[dropout]] and [[experience-replay]], where a learner reuses stored experience to learn more stably. Hinton, Dayan, Frey and Neal (1995) proposed a "wake-sleep" algorithm in which a network alternates between learning from data and learning from its own generated "fantasies". These are analogies and design ideas, not evidence that brains work this way, and the match is loose: artificial replay is a data-handling trick, and nobody knows that dream content has the role of noise.

?? How is the sleeping brain in REM different from deep non-REM sleep?
- It is completely silent.
- *It is highly active, with fast waves like waking, while the body is largely paralysed.
- It has only slow waves.
- It is exactly the same as waking, including muscle movement.
>> REM looks like waking in the EEG but with very low muscle tone.

## 5
**Open problems.**

- **What dreams are for.** None of the main theories is well enough tested to rule out the rest, and the possibility that dreams have no function remains open.
- **Measuring dreams.** The only direct evidence of a dream is a report after waking, which can be forgotten or reshaped. Recent studies try to decode dream content from brain activity. Horikawa and colleagues (2013) trained a model on brain scans taken while people viewed images, then showed it could predict broad categories of what people reported seeing in early sleep. That is a step towards reading dreams but a limited one, covering broad categories only.
- **REM and memory.** Several studies suggest sleep helps memory, yet results about REM in particular are mixed, and some effects have not replicated well. People who take medicines that strongly suppress REM often keep normal memory, which cuts against a simple story.
- **Lucid dreaming.** Studies, such as Konkoly and colleagues (2021), used sleepers who knew they were dreaming to answer simple questions with eye signals, showing two-way communication is possible with REM sleepers. It opens a way to run experiments inside dreams.

**Where it meets AI.** Whether dreaming resembles anything artificial systems do, such as replay or training on generated data, is an open and speculative question ([[experience-replay]], [[forgetting]]). Systems that learn continually risk forgetting old tasks, and replaying old examples helps. Some researchers suggest the brain's offline replay solves a related problem, but this is a hypothesis, not a result.

**Still unknown.** Why the brain stages its dreams as stories, whether any function depends on the experience itself, and how to test it without waking the sleeper.

?? What did Aserinsky and Kleitman's 1953 study discover?
- That dreams predict the future.
- *Periods of rapid eye movement during sleep that often go with vivid dreams.
- That sleep is a time of no brain activity.
- That all dreams are in colour.
>> They found REM sleep, which made dreams measurable for the first time.

@@ emotion
say: Brain circuits, including the amygdala, judge threat and reward within a fraction of a second and switch on the body's alarm before slower thinking catches up, and these circuits shape what we feel and what we remember.
mixup: The amygdala is not the brain's "fear centre" or the place where feelings live. It is one hub in a network that detects and responds to what matters. Whether feelings themselves come from these circuits is debated by scientists.
real: A woman known as S.M., who had a rare disease that destroyed her amygdala on both sides, was studied for decades. She showed almost no fear of snakes, spiders or a haunted house, and Feinstein and colleagues (2011) reported that she did not seem to feel fear in those situations. Yet in a later study (Feinstein and colleagues, 2013) she and two similar patients felt panic when breathing air with extra carbon dioxide, which suggests that fear caused by outside danger and the body's own alarm are different routes.

## 1
You are walking along a path and something long and dark moves in the grass. Before you have thought "snake", you have already jumped back. Your heart is pounding and your hands are cold. A second later you see that it was only a stick being blown by the wind.

That jump came first and thinking came later. Your brain has a fast alarm system that reacts to anything that might be dangerous. It is quick and rough, which means it is sometimes wrong, but it is better to jump at a stick than to ignore a snake.

At the heart of this quick system is a pair of almond-sized clusters called the **amygdala**, one on each side of the brain. They help judge what matters to you, such as danger or reward, and they tell the body to get ready. They also help decide what to remember: scary and exciting moments stick in memory far better than ordinary ones.

?? Why did you jump before you knew it was only a stick?
- Thinking is faster than reflexes.
- *A quick alarm circuit reacts to possible danger before slower thinking has finished.
- You were not paying attention.
- The stick controlled your body.
>> A fast, rough pathway through the amygdala starts the body's reaction, while the slower pathway checks details.

## 2
**Emotion** is a state in which the brain and body together evaluate and respond to something that matters. It involves bodily changes such as heart rate, behaviour such as freezing or smiling, and, in people, conscious feelings.

**The circuits.** Among the brain regions involved ([[brain-regions]], [[neural-circuits]]):

- the **amygdala**, which detects and tags important things, especially threats;
- the **hypothalamus**, which drives the body's reactions through the nervous system and hormones, such as adrenaline;
- the **prefrontal cortex**, which can damp or reshape the response;
- the **hippocampus**, which supplies the context: is this a safe place?

**Why you feel it first in your body.** The amygdala's signals reach the hypothalamus and brainstem within moments and speed up the heart, widen the airways and tense the muscles, which is why the thumping heart often arrives before you know what the danger is.

**Where you meet it.** Anxiety disorders and phobias involve fear circuits that react too strongly or fail to quiet down; therapies work by retraining them ([[emotion-regulation]]). Games, films and adverts are tuned to trigger emotion because emotional events are remembered and acted on.

**What it is not.** It is not a simple split between "emotion" and "reason". Feeling and thinking work together, and people with damage to emotional regions often make poor decisions.

**How to think about it.** Emotion is a fast evaluation system that steers attention, memory and action. It links the biology here to questions about what feelings are ([[emotion-theory]]) and how they show in faces and voices ([[emotion-expression]]).

?? What is the amygdala's role?
- It stores all memories.
- *It helps detect threats and rewards and starts the body's response, within a wider network.
- It is the only part of the brain involved in feeling.
- It controls only the sense of smell.
>> It is a hub for judging what matters, working with other regions.

## 3
**Two routes to the amygdala.** Joseph LeDoux's work on rats in the 1980s and 1990s described two paths for a sound.

| Route | Path | Speed | Quality |
|---|---|---|---|
| Low road | ear, thalamus, amygdala | very fast | rough, only basic features |
| High road | ear, thalamus, auditory cortex, amygdala | slower | detailed, can tell a snake from a stick |

The low road lets the body start reacting before the cortex finishes processing. The high road then confirms or cancels the alarm. This is a simple picture, and later work found that the details are more complicated, but the basic point stands: there is more than one route.

**Learning fear by hand: a conditioning experiment.** Play a tone, then give a mild shock to a rat. After a few pairings the tone alone makes the rat freeze. Each pairing teaches the animal a little more, and the gains get smaller as the lesson is learned. The Rescorla–Wagner rule (1972) describes it: the change in association strength is a fixed fraction, $\alpha\beta = 0.3$ here, of the gap between the maximum, $\lambda = 1$, and the current strength $V$.

$$\Delta V = 0.3\,(1 - V)$$

| Pairing | Strength before | Change | Strength after |
|---|---|---|---|
| 1 | 0 | 0.30 | 0.30 |
| 2 | 0.30 | 0.21 | 0.51 |
| 3 | 0.51 | 0.147 | 0.657 |
| 4 | 0.657 | 0.103 | 0.760 |

Learning is fast at first and levels off, because the shock is less and less of a surprise.

**Unlearning.** If you now play the tone with no shock, the freezing fades, but the original memory is not erased. It is overlaid by a new "safe" memory formed in the prefrontal cortex, which is why fears can return after a while. This is the basis of exposure therapy for phobias.

**Why emotions are remembered.** When the amygdala is active, stress hormones act on it and help the hippocampus store the event more strongly.

?? Why does learning in the conditioning table slow down with each pairing?
- The rat gets bored.
- *The change depends on the gap between the maximum and the current strength, which shrinks.
- The shocks get weaker.
- The tone becomes quieter.
>> Each step is 30% of what is left to learn, so steps get smaller.

## 4
**Under the hood (specialist).**

**Circuit detail.** In the amygdala, the basolateral part receives sensory input and learns associations, and the central nucleus drives outputs to the hypothalamus (hormones and the autonomic nervous system) and brainstem regions (freezing, heart rate). Two systems carry the bodily response: the fast sympathetic nervous system releasing adrenaline, and the slower hormonal stress axis (HPA axis) that ends in cortisol. The medial prefrontal cortex and the hippocampus modulate the response, and extinction learning depends on them.

**Methods.** Fear conditioning with freezing as the measure; lesion studies; fMRI in people; recording and optogenetics (controlling neurons with light) in animals. A caution: animal freezing and human feelings of fear are not the same thing.

**Competing accounts.**

- **Basic emotions** (Ekman and others): a small set of emotions with separate circuits and recognisable expressions.
- **Constructed emotion** (Lisa Feldman Barrett): emotions are built by the brain from bodily signals, past experience and concepts, with no dedicated circuit for each one.
- **Survival circuits** (LeDoux, later work): the amygdala circuits drive defensive behaviour; the conscious feeling of fear is a separate product of cortical systems. This view says the amygdala does not itself make us feel fear, which fits the case of S.M. only partly, since her panic in the carbon dioxide test shows the feeling can arise without it.

**Where AI meets it.** Three links, with different strengths.

- **Prediction error.** The Rescorla–Wagner rule is an ancestor of temporal-difference learning, the core of reinforcement learning, in which a system updates a value by the gap between what it expected and what happened ([[td-learning]], [[rl-agents]]). The dopamine signal in the brain has been compared with this error ([[dopamine-reward]], [[reward-circuit]]). This is a strong, mathematical match, though for reward more than for fear.
- **Reward design.** Agents in games and robots need something like emotion-like signals of what matters, a design question in [[deep-rl]].
- **Recognising emotion.** Systems that claim to read emotion from faces rest on the basic-emotions idea. Barrett and colleagues (2019) reviewed the evidence and concluded that facial movements do not reliably reveal a person's emotion across people and situations, so such systems should be treated with caution ([[emotion-expression]]).

?? Which AI idea descends from the Rescorla–Wagner rule?
- Tokenisation.
- *Temporal-difference learning, which updates values from prediction errors.
- Dropout.
- Image convolution.
>> Both update an expectation by the gap between what was expected and what happened.

## 5
**Open problems.**

- **Feelings versus circuits.** Do the circuits that detect threat also produce the feeling of fear, or is the feeling made elsewhere? LeDoux argues for separate systems; others, including those who work in the basic-emotions tradition, disagree. The question is hard because feelings can only be reported by people, not read from animals.
- **Are there basic emotions?** Whether emotions are natural kinds with their own circuits, or are constructed by each brain and culture, is contested. Cross-cultural studies of facial expressions have given support to both positions.
- **Treatment.** Exposure therapy works for many but not all. Drugs that affect memory reconsolidation have given mixed results. Why fear returns after therapy is still being worked out.
- **The amygdala is not one thing.** It has many sub-regions with different roles, and human imaging studies of "amygdala activation" often have small samples and low reliability, so strong claims need care.

**Where it meets AI.**

- Schultz, Dayan and Montague (1997) showed that the firing of dopamine neurons in monkeys matches the prediction error of temporal-difference learning, a landmark link between a brain signal and a machine-learning algorithm. Later work found the signals to be richer than a single error.
- Whether artificial systems could have anything like emotion is a philosophical question as much as a technical one. A system can be built with signals that steer attention and learning, but whether any such signal is felt is unresolved, and there is no accepted test.

**Still unknown.** What turns a defensive reaction into a feeling, how much of emotion is shared across species, and which therapies work best for whom.

?? Why are claims that AI can read emotions from faces treated with caution?
- Because faces cannot be photographed.
- *Because facial movements do not reliably show the same emotion across people and situations.
- Because emotions never show on faces.
- Because computers cannot see colour.
>> Barrett and colleagues (2019) found the link between expression and emotion too variable for confident inference.

@@ energy-flow
say: Energy enters an ecosystem as sunlight, is captured by plants, and passes along a food chain with most of it lost as heat at each step, so there is room for far fewer animals at the top than at the bottom.
mixup: Energy flows in one direction and leaves as heat, unlike nutrients, which cycle round again. The "10% rule" is a rough average, not a law: real transfer between levels ranges widely, from a few per cent to over 20%.
real: In the late 1930s and early 1940s, the American ecologist Raymond Lindeman studied Cedar Bog Lake in Minnesota and measured how much energy passed from the lake's plants to its plankton eaters and then to predators. He found that each step passed on only a modest fraction of the energy received. His paper, published in 1942 shortly after his death at age 27, introduced the idea of energy transfer between feeding levels, which became the basis of modern ecosystem science.

## 1
Imagine a field of grass, some zebras and a few lions. A zebra spends its day eating grass. But when it moves, keeps warm, breathes and grows, most of that grass energy is used up and ends as heat. Only a small part ends up as zebra body that could be eaten.

A lion eats a zebra and meets the same rule again. Most of the zebra's energy is used up by the lion's own running, breathing and warmth, and only a small part builds more lion.

At each step, much of the energy is lost. So the bottom of the food chain needs a great deal to support a small amount above it. A grassland that can feed thousands of zebras can only feed a few lions.

That is why there are far fewer lions than zebras, and far fewer zebras than blades of grass. The shape is like a pyramid, wide at the bottom and narrow at the top.

?? Why are there far fewer lions than zebras?
- Lions are afraid of zebras.
- *Only a small part of the energy at each step is passed to the next level.
- Zebras are bigger.
- Lions do not eat much.
>> Energy shrinks at each step up the chain, so the top can support only a few animals.

## 2
**Energy flow** is the movement of energy through an ecosystem, from the sun to plants and along feeding links ([[food-webs]]).

**The levels.** Ecologists call each step in a food chain a **trophic level**.

- **Producers**: plants, algae and some bacteria that capture sunlight.
- **Primary consumers**: plant eaters.
- **Secondary and higher consumers**: meat eaters.
- **Decomposers**: fungi and bacteria that feed on dead material and waste.

**Why energy is lost.** At each step, energy is lost in three main ways: part of the food is never eaten (roots, bones); part of what is eaten is not digested and leaves as waste; and a large part of what is absorbed is burnt in respiration to run the body, ending up as heat ([[respiration]]). Only what is left becomes new body mass that the next level can eat.

**Why it is a one-way flow.** Energy cannot be recycled. The heat given off by respiration cannot be used by the next animal. This follows from the law that energy is conserved, with every transformation leaving some as low-grade heat ([[conservation-of-energy]]). Without a constant supply of sunlight, ecosystems would run down. In contrast, atoms such as carbon and nitrogen are used again and again.

**Where you meet it.** It explains why eating plants feeds more people per field than eating animals that were fed on those plants, and why top predators are rare and sensitive to change.

**How to think about it.** Think of energy as a budget with high taxes. Each step takes a large share before passing the rest on.

?? Where does most of the energy lost at each trophic level go?
- Into the soil as minerals.
- *It is released as heat, largely from respiration.
- It goes back to the sun.
- It is stored forever in animals.
>> Cells burn food to run life processes, and the energy ends up as heat.

## 3
**The energy pyramid by hand.** Suppose a meadow's plants capture 10,000 units of energy per square metre per year. If each level passes on 10%:

| Level | Energy available (units) | Example |
|---|---|---|
| Producers | 10,000 | grass |
| Primary consumers | 1,000 | grasshoppers, zebras |
| Secondary consumers | 100 | frogs, small cats |
| Tertiary consumers | 10 | snakes, larger cats |
| Quaternary consumers | 1 | an eagle |

After four steps, only one ten-thousandth of the original is left. A fifth step would have 0.1, too little to support a population, which is why food chains are usually only three to five links long.

**The ecological efficiency.** It is defined as energy at one level divided by energy at the level below. Here $1000 / 10000 = 0.1$, or 10%.

**Farming comparison.** A field of crops makes 10,000 units. If people eat the crop directly, they have up to 10,000 units to use. If the crop is first fed to animals and people eat the animals, only about 1,000 units, a tenth, reach them. Eating lower on the chain feeds more people from the same land. In reality, the figure for different animals varies: roughly speaking, cattle and chickens turn only a small share of the feed energy into food for us, and more efficient animals do better.

**Why the 10% differs.** Warm-blooded animals such as mammals and birds burn much of their food to stay warm, so they convert a smaller share to growth than cold-blooded animals like insects, fish or snails. A lion's share is smaller than a spider's. Plant-eaters also digest plant material poorly, while meat is easier to digest.

?? In the example, how much energy reaches the tertiary consumers?
- 1,000 units.
- 100 units.
- *10 units.
- 1 unit.
>> Each level keeps 10% of the one below: 10,000, 1,000, 100, then 10.

## 4
**Under the hood (specialist).**

**Measuring.** Energy flow is measured as **production**, energy stored as new biomass per area per time (such as kJ per square metre per year). **Gross primary production** (GPP) is all the energy fixed by plants; **net primary production** (NPP) is GPP minus the plants' own respiration, and is what is available to consumers. Field and colleagues (1998) estimated global NPP at about 105 billion tonnes of carbon a year, roughly half on land and half in the oceans.

**Efficiencies.** Several ratios are used.

| Ratio | Meaning |
|---|---|
| Consumption efficiency | share of the level's production that is eaten by the next level |
| Assimilation efficiency | share of what is eaten that is absorbed |
| Net production efficiency | share of what is absorbed that goes into growth and young, not respiration |
| Trophic transfer (ecological) efficiency | the product of the three; production of one level over the previous |

Net production efficiency is a few per cent in birds and mammals and far higher in insects and many invertebrates. Transfer efficiency in real food webs runs from about 1% to over 20%, with averages roughly near 10% and often higher in the sea, where the producers are tiny and almost completely eaten.

**Pyramids can look odd.** An energy pyramid cannot be upside down, but a pyramid of **biomass** at one moment can be. In the open ocean, the phytoplankton are eaten almost as fast as they grow, so at any instant their mass is less than that of the animals that eat them. A pyramid of numbers can also be inverted, for example one tree feeding thousands of insects.

**Scale of human use.** Calculations from global food statistics suggest people take a large share of the planet's NPP for food, fibre and fuel, with estimates differing widely depending on method.

**Debate.** Hairston, Smith and Slobodkin (1960) argued that the world is green because predators keep plant-eaters in check, an idea known as top-down control. Others argue plants limit animals from the bottom up, and many ecosystems show a mix. Trophic cascades, in which changes at the top spread down, are well shown in lakes and some seas, and debated in many land systems.

**Where AI meets it.** There is no deep link to the idea itself. The honest connection is practical: ecosystem and fisheries models track energy and biomass through food webs and are increasingly fitted with machine learning tools using satellite images to estimate plant production ([[images]]). These models use the idea; they do not add to it.

?? Why can a biomass pyramid in the open ocean be upside down at one moment?
- Because energy flows backwards.
- *Phytoplankton grow and are eaten so fast that their standing mass is small, while their production is large.
- Because animals do not eat plankton.
- Because there is no sunlight at sea.
>> Biomass measures what is present now; production measures the rate, and fast-turnover producers can have little mass but high production.

## 5
**Open problems.**

- **Is there a typical efficiency?** Transfer efficiencies vary by system, with differences between land and sea, and between types of animal. Whether a general pattern exists, or the 10% rule is mostly a teaching convenience, is debated.
- **What limits the length of food chains?** Energy is one explanation. Others include the size of the habitat, disturbances, and the need for predators to be big enough to catch their prey. Data do not clearly favour one account.
- **Predators and prey.** Hatton and colleagues (2015) compared predator and prey mass across many land and sea ecosystems and found that predator biomass increases more slowly than prey biomass, following a power law of roughly three-quarters. This suggests that the pyramid is steeper than a simple energy tax would imply, with a regular pattern across very different places, and its causes are still being studied.
- **How much life is there?** Bar-On, Phillips and Milo (2018) estimated Earth's biomass by kind: plants hold the great majority of carbon, around 80% or more, while animals are a tiny fraction, which fits the energy picture.
- **Climate change.** Warming changes both how much plants produce and how fast animals burn energy. Whether food chains will be shortened, and how fisheries will respond, are active questions.

**Where it meets AI.** Computing power has an energy budget too, but that is a different subject. The relevant uses are tools: remote sensing and models that estimate production on a global scale, and acoustic or camera monitoring to count animals at the top of chains. Their results are only as good as the field measurements they are trained on.

**Still unknown.** How to forecast what happens to whole food webs when the base of the pyramid changes.

?? Which ecological idea says predators keep plant-eaters in check so the world stays green?
- The 10% rule.
- *The top-down view of Hairston, Smith and Slobodkin (1960).
- The net production efficiency.
- The pyramid of numbers.
>> They argued that predators limit herbivores, so plants are not eaten to bare ground.

@@ epigenetics
say: Chemical tags on DNA and on the proteins it is wrapped around can switch genes up or down without changing the letters, and some tags can be passed on when a cell divides.
mixup: Epigenetic marks are not changes to the DNA sequence, and they are not a way for experience to rewrite your genes. Most marks are reset in the earliest stages of life, and claims that human experiences pass to grandchildren this way are still contested.
real: In the winter of 1944 to 1945, a famine struck the western Netherlands, and pregnant women lived on very little food for months. Decades later, Heijmans and colleagues (2008) compared people who were in the womb during the famine with their own brothers and sisters born outside it. The famine group had slightly lower DNA methylation near a growth-related gene, IGF2, six decades later. It is one of the best-known human examples of early conditions leaving a chemical mark, though it shows a mark, not that the mark caused later health problems.

## 1
Think of a recipe book. Every cook in a huge kitchen has the same book, with every recipe in it. But a baker only uses the bread pages, and a pastry chef only uses the dessert pages. The book is the same. What differs is which pages are open and which are stuck shut with sticky notes.

Your cells are like that. Almost every cell in your body holds the same DNA, yet a skin cell, a brain cell and a muscle cell behave very differently. The difference is which genes are switched on. Small chemical tags on the DNA, like sticky notes and bookmarks, help hold pages open or shut.

These tags are called **epigenetic marks**. They sit on top of the DNA without changing the letters. Some can be copied when a cell divides, so a skin cell's daughters stay skin cells.

?? What do epigenetic marks change?
- The order of the letters in DNA.
- *How active a gene is, without changing the letters.
- Which proteins exist in a different species.
- The number of chromosomes.
>> They act like switches on top of the sequence, not edits to it.

## 2
**Epigenetics** is the study of changes in how active a gene is that do not involve changes in the DNA sequence and that can be kept when cells divide. The word means "above genes".

**Main kinds of mark.**

- **DNA methylation**: a small chemical group, methyl, attached to the letter C, usually where a C is followed by a G. Methylation near the start of a gene tends to turn it down.
- **Histone modifications**: DNA is wound around protein spools called histones, and chemical tags on them make the winding looser, so genes are easier to read, or tighter, so they are harder to read ([[chromosomes]]).
- **RNA molecules** that guide or block gene activity.

**Why it matters.** It is a major way a cell turns genes up or down ([[gene-regulation]]), which is how one set of DNA produces hundreds of cell types. Marks also go wrong in cancer and some rare diseases. A well-known case is X inactivation: in female mammals, one of the two X chromosomes in each cell is silenced by marks.

**Where you meet it.** Epigenetic marks help explain why identical twins, who share the same DNA, grow to differ in looks and health. They also change with age, so some tests use them to estimate **biological age**, which can differ from the number of birthdays.

**What it is not.** It is not a way to change your DNA by willpower, diet or thoughts, and it does not mean that you can "switch off" a disease by lifestyle in any simple way. Some lifestyle effects on marks are real, but their size and meaning are often unclear.

**How to think about it.** The DNA is the text, the marks are the formatting that says which parts to read in each cell. It sits between the genes and the environment, linking [[mutation]]-free changes to what a cell does.

?? Which of these is a main type of epigenetic mark?
- A change from A to G in the DNA.
- *Methylation of DNA at a C followed by G.
- The number of chromosomes.
- A new protein made by a gene.
>> Methylation adds a chemical group to the C without changing the sequence.

## 3
**Reading methylation by hand: bisulfite sequencing.** To see which Cs are methylated, scientists treat DNA with bisulfite, a chemical that turns an unmethylated C into U, which is later read as T. A methylated C is protected and stays C.

Reference sequence: 5'-A C G T T C G A C-3'. The Cs at positions 2 and 6 are each followed by a G (a CpG site); position 9 is not.

Ten copies of the DNA, from ten cells, are treated and read. At position 6, seven of the ten reads still show C and three show T.

| Position | Reference | Reads showing C | Reads showing T | Meaning |
|---|---|---|---|---|
| 2 (CpG) | C | 1 | 9 | about 10% methylated |
| 6 (CpG) | C | 7 | 3 | about 70% methylated |
| 9 (not CpG) | C | 0 | 10 | converted as expected, so the treatment worked |

The last row is a quality check: a C outside a CpG should nearly always be unmethylated in most human cells, so it should turn to T.

**How the mark is kept when a cell divides.** After DNA is copied ([[dna-replication]]), the new strand has no methyl tags, so the pair is "hemi-methylated": old strand marked, new strand not. A maintenance enzyme, DNMT1, spots hemi-methylated sites and adds the missing tag. In this way the pattern is copied, much as the sequence is.

**An animal example.** In a famous mouse study (Waterland and Jirtle, 2003), pregnant mice with a variant of the agouti gene gave birth to yellow, heavy pups if the gene was unmarked, and brown, leaner pups if it was heavily methylated. Adding methyl-donating nutrients to the mother's diet shifted the pups toward brown. The result shows marks responding to environment in the womb in one particular gene. It does not show that diets can generally rewrite human genes.

**A mark that can be undone.** Marks can be removed too, by enzymes of the TET family. Methylation is therefore a dial, not a permanent engraving.

?? In the bisulfite example, what does a read of C at a CpG site mean?
- The C was unmethylated.
- *The C was methylated and protected from conversion.
- The sequencing machine failed.
- The C was changed to A.
>> Bisulfite converts unmethylated C to T, so a surviving C means it was methylated.

## 4
**Under the hood (specialist).**

**Writers, readers, erasers.** DNMT3A and DNMT3B set new methylation patterns; DNMT1 maintains them. TET enzymes begin removal. Histone marks are added by enzymes such as acetyltransferases and methyltransferases, removed by deacetylases and demethylases, and recognised by reader proteins. Some marks are linked to a state: acetylation of histone H3 on lysine 27 is found at active regions; trimethylation at the same site is found at silenced regions.

**Measurement.** Whole-genome bisulfite sequencing reads methylation at single bases; cheaper microarrays measure about 450,000 to 850,000 chosen sites; ChIP-seq and related methods map histone marks; long-read sequencing can detect methylation directly. Results are usually reported as the fraction methylated at each site (a "beta value" between 0 and 1) and are averaged over a mix of cells, so tissue type matters greatly.

**Reprogramming.** Marks are largely erased in the germ cells and again after fertilisation, then rebuilt. A few regions, such as **imprinted genes**, where only the mother's or father's copy is active, keep their parental marks. This reset is why inheritance of acquired marks across generations is rare in mammals.

**Epigenetic clocks.** Horvath (2013) and Hannum and colleagues (2013) found that methylation at selected sites predicts age with an error of a few years. Horvath's multi-tissue clock fitted age against methylation at 353 sites using a penalised regression, elastic net. Later clocks are trained to predict health outcomes and mortality, not just age. Whether the clock measures a cause of ageing or only a by-product is unknown.

**Cautions.** Marks differ between cell types, so a blood sample may say little about the brain. Many marks follow the DNA sequence nearby, so a gene variant can act through methylation. Studies of the whole genome ("EWAS") find many associations that are confounded by age, smoking and the mix of blood cell types.

**Where AI meets it.** The connection is real but modest. Epigenetic clocks are regression models on high-dimensional data, with fewer examples than variables, so regularisation matters ([[regression]], [[regularisation]]). Deep models are also being trained to predict gene activity and methylation from DNA sequence and to build better clocks from many tissues. The caution is the usual one in [[generalisation]]: a clock that works in one population or lab may be off in another.

?? Why is methylation reported as an average over many cells?
- Each cell has only one C.
- *A sample holds a mix of cells, so a site is methylated in some and not in others.
- Methylation never differs between cells.
- Bisulfite makes all cells identical.
>> The beta value is the fraction of molecules in the sample that carry the mark.

## 5
**Open problems.**

- **Cause or consequence?** In many diseases, such as cancer, marks are altered, but whether a given change drives the disease or follows from it is often unclear. Targeted tools that edit a single mark at one place in living cells help test it.
- **Inheritance across generations.** In plants and worms, marks can sometimes pass to later generations. In mammals, the evidence is mixed. Some mouse studies, including work on the effects of fathers' diet or stress on offspring, report effects that may be carried by small RNAs in sperm. For humans, studies such as those on grandchildren of people exposed to famine are small and hard to separate from social and genetic influences. This field is contested and should be read with care.
- **What do clocks measure?** Epigenetic clocks predict age and risk, but whether lowering "epigenetic age" with a diet or drug really lengthens healthy life is untested.
- **Replication.** Many early epigenetic associations were not reproduced in larger samples, so effect sizes in human studies should be treated as provisional.

**Where it meets AI.**

- Machine learning has become a standard tool for building clocks and for predicting the effect of sequence variants on marks. Models that read long stretches of DNA and predict regulation are advancing quickly, and how accurately they predict the effect of a single change in a person is still limited.
- Whether a tag-based view of cell identity can be captured by learned representations of the whole cell state is an open question, related to modelling cells with large data ([[generalisation]]).

**Still unknown.** How much of the effect of the early environment on adult health runs through marks, how stable they are, and whether they can be changed safely to treat disease.

?? Why is inheritance of epigenetic marks across generations rare in mammals?
- Marks cannot be copied at all.
- *Most marks are erased in germ cells and early embryos, then rebuilt, apart from a few such as imprinted genes.
- Mammals have no epigenetic marks.
- The marks are all in the mitochondria.
>> The reset wipes most acquired marks before the next generation develops.

@@ extinction
say: A species goes extinct when its last member dies, and life on Earth has been reshaped by five mass extinctions in which large shares of species were lost in geologically short times, with many scientists arguing that a sixth is now under way.
mixup: Extinction is natural and has always happened, but that does not make today's losses normal. The question is the rate: current losses of species are far above the typical background rate, according to many estimates. Also, extinction is for good: once a species is gone, it cannot be brought back by simply protecting its habitat.
real: On 1 September 1914, a passenger pigeon named Martha died at the Cincinnati Zoo. She was the last known member of her species. Passenger pigeons had once been among the most abundant birds on Earth, with flocks said to darken the sky for hours, but hunting on a huge scale and the clearing of forests reduced them to a handful within a few decades. Her body was preserved and is now kept by the Smithsonian.

## 1
Imagine a book that exists in only one copy, and the last copy is burned. Even if everyone knows what it was called, you can never read it again. The words are gone for good.

A species is like that. Each kind of animal, plant or fungus carries a way of living that took millions of years to build, written in its genes. When the last member dies, the species is **extinct**, and that way of living is gone from the world.

This has happened throughout Earth's history. The dinosaurs, apart from the birds, died out, and so did mammoths and the giant ground sloths. Most species that ever lived are no longer alive. But occasionally something happens that wipes out a large share of life in a short time, and these events changed what lived on Earth afterwards.

?? What does it mean for a species to be extinct?
- Its numbers are low.
- *Its last member has died, so it can never return.
- It has changed into another species slowly.
- It no longer lives in the wild but survives in zoos.
>> Extinction is permanent: no living member remains to breed.

## 2
**Extinction** is the end of a species. A species is described as extinct when searches show that no individuals remain. Other related terms:

- **Extinct in the wild**: only living in captivity.
- **Endangered**: at high risk of extinction soon.
- **Background extinction**: the normal, steady loss of species, a few per million species per year.
- **Mass extinction**: a short period, in geological terms, when a large share of species worldwide disappears.

**Why species die out.** Mostly because the place they live in changes or disappears, or because of a new threat they cannot handle ([[habitats]]): habitat loss, hunting, invading species, disease, pollution and climate change. Small and isolated populations are also at risk from chance events.

**What we know about the past.** The record of life's history comes from **fossils** ([[fossils]]), which show the sudden drops in the variety of life. Geologists identify five big ones in the last 500 million years. The one that ended the age of dinosaurs, about 66 million years ago, was caused largely by an asteroid impact.

**Where you meet it.** Conservation groups track endangered species and rank them in a Red List. Many scientists warn that species are being lost faster than normal, mostly because of human activity.

**What it is not.** Extinction is not the same as a population falling. Many species recover when pressure is removed. Nor is it the same as evolution into a new form, where the lineage continues.

**How to think about it.** Extinction is the other side of [[natural-selection]]: variation helps a species cope with change, and when the change is too big or too fast, there is no variation that works. It also changes the web of life around it, as in [[food-webs]], where losing one species can affect many others.

?? Which is the main cause of extinction today according to most scientists?
- Meteorite impacts.
- *Loss and change of habitat, together with hunting, invaders and climate change.
- Species becoming bored of living.
- Natural ageing of species.
>> Human activity affects habitats and many other pressures on species.

## 3
**The species-area rule by hand.** Ecologists found that bigger areas hold more species. The pattern is described by

$$S = c A^{z}$$

where $S$ is the number of species, $A$ the area, and $z$ a number usually around 0.25. This gives a way to estimate what is lost when habitat shrinks. Suppose a forest of area $A$ holds 1,000 species and $z = 0.25$. If 90% of the forest is cleared, $A$ falls to one tenth:

$$\frac{S_{\text{new}}}{S_{\text{old}}} = (0.1)^{0.25} \approx 0.56$$

So the forest would eventually support about 560 species, a loss of about 440, or 44%, even though 10% of the forest is still standing. If 50% is cleared, $(0.5)^{0.25} \approx 0.84$, a loss of 16%. The loss is not proportional: the first half costs little and the last parts cost a lot. The rule is a rough guide, and the results depend greatly on the habitat and the species.

**Extinction debt.** Species do not vanish the moment their habitat shrinks. A population too small to survive may linger for decades. These "living dead" species are an extinction debt, which means that today's counts of species can understate the losses already committed.

**Counting extinctions.** Background rate is often given as about 0.1 to 1 extinctions per million species per year. For one million species, this is between 0.1 and 1 species a year. Many scientists estimate that the current rate is tens to hundreds of times higher, and likely to rise. Estimates vary, because we do not know how many species there are, and many go extinct before they are described.

**The Big Five.**

| Time (million years ago) | Event | Main idea about cause |
|---|---|---|
| about 445 | End-Ordovician | cooling, glaciation, falling sea level |
| about 372 | Late Devonian | oceans losing oxygen, climate change |
| about 252 | End-Permian, the largest | huge volcanic eruptions, ocean warming and acidification |
| about 201 | End-Triassic | volcanism, climate change |
| about 66 | End-Cretaceous | asteroid impact, together with volcanism |

?? Using the species-area rule with $z = 0.25$, what share of species is eventually lost if 90% of a habitat is cleared?
- 10%
- 90%
- *About 44%
- None, since 10% remains
>> The remaining 10% of area supports $(0.1)^{0.25} \approx 56\%$ of the species, so about 44% are lost.

## 4
**Under the hood (specialist).**

**How extinctions are measured.** Fossil data show the first and last appearance of each group in rock layers. Extinction intensity is estimated by the share of genera or species lost per interval, corrected for gaps in the record: the last fossil found is almost always earlier than the true extinction (the Signor–Lipps effect). For living species, the International Union for Conservation of Nature (IUCN) Red List assigns categories, from Least Concern to Critically Endangered, Extinct in the Wild and Extinct. Criteria include the size of the decline, the size of the range, the population size and, where models are available, the probability of extinction in a set time. For example, a decline of at least 80% over ten years or three generations can qualify a species as Critically Endangered, under certain conditions.

**The evidence for the end-Cretaceous impact.** Alvarez and colleagues (1980) found a thin layer of clay rich in iridium, rare at Earth's surface but common in asteroids, at the boundary between the Cretaceous and Tertiary rocks near Gubbio in Italy. A buried impact crater of the right age, Chicxulub in Mexico, was later identified. A 2010 review by Schulte and colleagues in *Science* concluded that the impact was the cause of the extinction, although volcanic activity in India at the time probably added stress; the relative roles of both are still discussed.

**Is the sixth mass extinction here?** Barnosky and colleagues (2011) compared the rates of loss among well-studied groups like mammals with past mass extinctions and concluded that, if all currently threatened species were lost, the Earth would reach the level of a mass extinction within centuries. Ceballos and colleagues (2015) estimated that vertebrates were disappearing at a rate up to about 100 times the background, even on conservative assumptions. Critics note uncertain baselines and that some extinction records, particularly for insects and plants, are too sparse to be confident.

**Causes and modelling.** Population viability analysis uses models of births, deaths and chance events to estimate how likely a small population is to survive. Small populations also lose genetic variation, which reduces their ability to adapt, and they are prone to chance collapse.

**Where AI meets it.** Conservation is a heavy user of image and sound classification. Norouzzadeh and colleagues (2018) trained deep networks on millions of camera-trap photographs from Africa and reached accuracy above 90% at identifying species and counting animals, with a large saving in human labelling time ([[cnn-architectures]], [[images]]). Acoustic recorders and satellite images are used in a similar way to track populations and habitat. The limits: models trained on common species struggle with rare ones, which are the ones that matter most for extinction, and the data come from limited places ([[data-bias]]).

?? Why is the last fossil of a species usually older than the true time it went extinct?
- Species never leave fossils.
- *Fossilisation is rare, so the last individuals are unlikely to be preserved (the Signor–Lipps effect).
- Fossils are always older than the species.
- Because extinct species are not real.
>> The fossil record is incomplete, so the observed last appearance is earlier than the real end.

## 5
**Open problems.**

- **How fast are we losing species?** Estimates differ by a large factor, because we do not know how many species exist (estimates run from a few million to nearly a hundred million, depending on how insects, microbes and others are counted) and because many extinctions are hard to confirm. Some analyses, using the species-area relationship, may overstate losses, while others suggest that many extinctions are not yet visible because of extinction debt.
- **Which causes dominate in which groups?** Habitat loss is the main driver for land species, while overfishing and warming matter greatly for marine ones. How these pressures combine, and whether they push systems over tipping points, is hard to predict.
- **Recovery and rewilding.** After past mass extinctions, it took millions of years for diversity to recover. Whether protected areas and restored habitats can prevent losses at the scale needed is under study.
- **De-extinction.** Using DNA from preserved specimens to try to recreate extinct species, or to make close substitutes, is technically possible in part but disputed on whether it helps conservation or distracts from it, and whether the result counts as the same species.

**Where it meets AI.**

- Models are used to predict where species live and how ranges shift with climate, but forecasts for rare species are uncertain, because there are few records.
- Automated monitoring may help detect declines earlier. The challenge is to cover places and groups that are poorly sampled, since most of the missing data are for small, remote and unglamorous species.

**Still unknown.** The true number of species, the true rate of loss, and how much of life's variety humans will choose to protect.

?? What did Alvarez and colleagues (1980) find at the end of the Cretaceous?
- A fossil of the last dinosaur.
- *A thin layer rich in iridium, suggesting an asteroid impact.
- Evidence that dinosaurs died of old age.
- A volcano in Italy.
>> The iridium spike is rare in Earth's crust but common in asteroids.

@@ eye
say: The cornea and lens bend light to focus a sharp, upside-down image on the retina, where light-sensitive cells turn it into nerve signals, and the brain builds the picture we see from them.
mixup: The eye does not take a photograph for the brain to look at. The retina already processes the image, and the brain assembles what you see from rapid eye movements and many guesses. Also, the cornea does most of the focusing, and the lens only fine-tunes it.
real: In 1942 Selig Hecht, Simon Shlaer and Maurice Pirenne at Columbia University measured how little light a person can see. In a dark room, with eyes adapted to the dark, volunteers were shown very faint flashes of light and said whether they saw them. The results implied that a few light particles, roughly five to fifteen, absorbed by the retina, are enough for a flash to be seen, which means that single rod cells can respond to one particle of light.

## 1
Think of a camera. Light comes in through a small round opening, passes through a lens that bends it, and lands on a sensor at the back, where it forms a small picture, upside down. A processor then turns that into something you can look at.

The eye is built the same way. The clear front window, the **cornea**, and a clear lens just behind it bend the light. An adjustable opening, the pupil, controls how much gets in. At the back, the light lands on a thin layer called the **retina**, packed with cells that react to light and send signals along the optic nerve to the brain.

What is strange is what the eye is made of: a wobbly ball of clear jelly and water, held in shape by pressure. Yet it makes a sharp picture, in good light and in dim light, near and far. To focus on something close, tiny muscles squeeze the lens into a rounder shape.

?? Where does the image form in the eye?
- On the cornea.
- On the pupil.
- *On the retina at the back of the eye.
- In the lens.
>> The cornea and lens bend light so that it comes to a focus on the light-sensitive retina.

## 2
**The eye** is the organ that turns light into nerve signals ([[tissues-organs]]).

**The parts.**

- **Cornea**: the clear front surface. It does about two-thirds of the bending of light.
- **Pupil and iris**: the hole and its ring of muscle. The iris widens the pupil in dim light and narrows it in bright light.
- **Lens**: a clear, flexible disc that adds extra, adjustable focusing power. Muscles around it change its shape.
- **Retina**: the layer at the back with **rods** (good in dim light, no colour) and **cones** (colour and detail in bright light). It also has nerve cells that begin processing the signal ([[retina]]).
- **Optic nerve**: the cable of nerve fibres to the brain.

**How focusing works.** Bending light is the job of lenses ([[optics-lenses]]). The curved surfaces of the cornea and lens bring light from a point on an object together at a point on the retina. To look from far to near, the lens becomes rounder and bends light more. This is called **accommodation**.

**Where you meet it.** Glasses, contact lenses and laser surgery fix focus problems: in short sight, the eye is a little too long or too strongly curved, so distant objects focus in front of the retina. In long sight, the opposite. Eye tests also catch diseases such as glaucoma early.

**What it is not.** The eye is not a perfect camera. The retina has a blind spot where the nerve leaves, and only a tiny centre, the fovea, sees sharply. We do not notice, because the brain fills in the gaps and the eye moves several times a second.

**How to think about it.** The eye is a lens system plus a sensor that already does some thinking. It links the physics of light to the biology of the nervous system, and feeds the whole topic of [[vision-basics|vision]].

?? Which part of the eye does most of the bending of light?
- The lens.
- The iris.
- *The cornea.
- The optic nerve.
>> The cornea's curved surface, with air on one side and watery fluid on the other, provides about two-thirds of the focusing power.

## 3
**Focusing by hand.** Optical power is measured in dioptres, $1/\text{focal length in metres}$. Typical values for a relaxed adult eye: cornea about 43 dioptres, lens about 17, together about 60.

We use the idea that power adds together light's "vergence". Light from a distant object arrives parallel, vergence 0. After the eye's power $P$, it must converge to a point on the retina. In the watery eye, the distance from lens to retina is about 22.3 mm = 0.0223 m, and the refractive index of the eye's fluid is about 1.336.

**Distant object.** Needed power $= 1.336 / 0.0223 \approx 59.9$ dioptres. This matches the relaxed eye's 60. Focus is sharp.

**Reading at 25 cm.** Light from a book 0.25 m away arrives diverging, with vergence $-1/0.25 = -4$ dioptres. To focus on the same retina, the eye now needs a power of about $59.9 + 4 = 63.9$ dioptres. The lens must add about 4 dioptres. The ring of muscle around the lens contracts, the lens becomes more rounded, and the focus shifts.

| Object distance | Vergence of arriving light | Power the eye needs |
|---|---|---|
| far away | 0 | about 60 dioptres |
| 1 m | $-1$ | about 61 |
| 25 cm | $-4$ | about 64 |
| 10 cm | $-10$ | about 70 |

A child can add 10 or more dioptres. With age the lens stiffens, so the extra shrinks to about 1 dioptre by the age of 50 to 60. This is why most people need reading glasses in middle age (**presbyopia**).

**Short sight by hand.** If an eye is 1 mm too long, the retina sits too far back: distant light focuses in front of it. A correcting lens of negative power spreads the light a little, so the focus lands on the retina. Glasses of $-2$ dioptres fix an eye whose far point is 0.5 m away.

**Why upside down?** A convex lens always inverts the image. The brain learns to interpret it, and does not need to turn it back.

?? Reading at 25 cm needs about how much extra focusing power compared with looking at a distant object?
- 0.25 dioptres
- 1 dioptre
- *4 dioptres
- 25 dioptres
>> Light from 0.25 m has vergence $-1/0.25 = -4$ dioptres, so the lens must add 4.

## 4
**Under the hood (specialist).**

**Optics.** The eye's optical quality is limited by aberrations, in which light from different parts of the pupil focuses at slightly different places, and by scattering. With a small pupil, diffraction limits sharpness; with a large pupil, aberrations dominate, so the best resolution is at medium brightness. The eye's resolution at the fovea is about one minute of arc, roughly the limit set by the spacing of cones. Astigmatism comes from a cornea that is not round, curving more in one direction than another.

**Phototransduction.** Rods and cones convert light into an electrical signal in a chain of steps.

1. A molecule of retinal, held in a protein (rhodopsin in rods), absorbs a photon and changes shape.
2. The activated protein switches on many copies of a second protein, transducin, giving amplification.
3. Transducin activates an enzyme that breaks down cGMP.
4. Falling cGMP closes ion channels, and the cell becomes more negative.
5. Less neurotransmitter is released.

Notably, the cell signals light by going quiet. A single photon can produce a measurable response in a rod (Baylor, Lamb and Yau, 1979, in toad rods). Hecht's count of about 5 to 15 absorbed photons for seeing fits with several rods each catching one photon within a short time.

**Retina circuitry.** There are roughly 120 million rods and 6 million cones, but only about 1 million fibres in the optic nerve, so there is heavy compression. Layers of cells compare each point with its neighbours (lateral inhibition), so edges and changes are signalled more strongly than uniform areas. Different ganglion cell types carry different features: brightness change, colour opponent signals, motion.

**Oddities.** The retina is "inverted": light has to pass through the nerve cell layers before reaching the photoreceptors. Glial cells in the retina act as light guides that carry light through it (Franze and colleagues, 2007). The blind spot is where the optic nerve passes through.

**Where AI meets it.** Two real connections.

- **Vision models borrowed from the visual system.** Hubel and Wiesel (1959 onwards) found cells in the visual cortex of cats that respond to edges of a particular orientation, and built a picture of simple cells feeding complex cells. This inspired Fukushima's neocognitron (1980) and then the convolutional networks of LeCun and others ([[convolution]], [[cnn-architectures]], [[images]]). The match is loose: a CNN has no lateral inhibition, eye movements or feedback in its basic form, and real vision involves far more feedback than feed-forward flow.
- **AI reading the eye.** Gulshan and colleagues (2016) trained a deep network on retinal photographs to detect diabetic eye disease, and it matched the performance of ophthalmologists in their test sets. See [[medical-imaging]].

?? Why does the eye need about 4 dioptres more power to read at 25 cm than to look far away?
- Because the pupil gets smaller.
- *Light from near objects arrives diverging, so more converging power is needed to focus on the same retina.
- Because the cornea gets thicker.
- Because the retina moves backwards.
>> The vergence of light from 25 cm is $-4$ dioptres, which the lens must compensate.

## 5
**Open problems.**

- **Myopia epidemic.** Short sight has become much more common in many countries, especially in East Asia, within a few decades. More time outdoors in childhood appears protective in trials, but why remains uncertain. Candidate reasons include bright light, how often children look at close things, and the way light colour and contrast are detected by the retina. Preventing it from progressing is a major aim.
- **Restoring sight.** Retinal diseases such as macular degeneration and retinitis pigmentosa destroy photoreceptors. Gene therapy has been approved for a rare inherited form (a treatment, voretigene, for one gene). Retinal implants and light-sensitive proteins added to surviving cells (optogenetics) have given some patients partial vision. These help only a little so far.
- **What the retina computes.** Dozens of types of ganglion cell have been described, but what they all signal and how the brain uses them is not fully known. Mapping the wiring of the retina by electron microscopy is helping.
- **Seeing without noticing.** How the brain turns the jerky, blurred, small high-resolution image into a stable, detailed experience is a central question in neuroscience and philosophy.

**Where it meets AI.**

- De Fauw and colleagues (2018) built a system to read three-dimensional scans of the retina (OCT) and recommend referral for a range of eye diseases, matching specialists in their tests. Real-world use depends on cameras, patient mix and how the results are used in clinics ([[medical-imaging]], [[data-bias]]).
- Artificial vision systems are still fooled by small changes that people do not notice, while human vision has its own illusions. Comparing them is a way to understand both. Whether the brain's visual system should be a template for machines remains debated.

**Still unknown.** How vision develops and why it fails, and how to restore it fully once photoreceptors are lost.

?? What does Hecht, Shlaer and Pirenne's 1942 experiment show?
- That rods cannot see in the dark.
- *That the retina can respond to a few particles of light, so rod cells can detect single photons.
- That the eye works like a mirror.
- That cones are more sensitive than rods.
>> Only a handful of absorbed photons are enough for people to report a flash.

@@ fermentation
say: Without oxygen, cells can still release a little energy from sugar by splitting it in glycolysis and then recycling a key carrier molecule, which leaves by-products such as alcohol or lactic acid.
mixup: Fermentation is not rotting, and it is not only about alcohol. It is an energy-releasing process in cells, often by microbes, that works without oxygen and gets only a small fraction of the energy that breathing with oxygen would. Muscles do it too, making lactate.
real: In 1897 the German chemist Eduard Buchner ground up yeast cells, squeezed out the juice, and mixed it with sugar to preserve it as people did with fruit. To his surprise the cell-free juice fermented the sugar, making alcohol and carbon dioxide. This showed that fermentation is driven by chemicals in cells, enzymes, not by a mysterious "life force" in living yeast, and it won him the Nobel Prize in Chemistry in 1907.

## 1
Imagine a bakery running two ovens. The big oven is very efficient, but it needs a special fuel that is not always there. The small one has a plain gas flame. It gives less heat but can work anywhere.

Cells have something like this. Using oxygen, they can get a huge amount of energy from a sugar molecule. But sometimes there is no oxygen: yeast in a lump of dough, bacteria deep in milk, or your own muscles when you sprint and your blood cannot bring oxygen fast enough. Then the cell uses its small backup oven. It splits the sugar part of the way and grabs a small amount of energy.

The backup oven leaves leftovers. In yeast, the leftovers are alcohol and a gas, carbon dioxide, which makes bread rise and beer fizzy. In milk bacteria, the leftover is lactic acid, which gives yoghurt its tang. In your muscles, it is lactic acid as well.

That backup way of getting energy without oxygen is **fermentation**.

?? What is the main benefit of fermentation to a cell?
- It makes lots of energy.
- *It lets the cell release some energy from sugar even with no oxygen.
- It makes oxygen.
- It removes sugar from the body.
>> Fermentation gives a small, quick amount of energy when oxygen is missing.

## 2
**Fermentation** is a way for cells to get energy from sugar without oxygen. It is related to **respiration**, which uses oxygen and releases far more energy ([[respiration]]).

**What happens in outline.**

1. **Glycolysis** splits a glucose molecule (6 carbon atoms) into two pyruvate molecules (3 carbons each). This makes a small net gain of 2 ATP, the cell's energy currency ([[atp]]), and loads 2 carrier molecules (NADH).
2. The cell has only a limited supply of the empty carrier, NAD⁺. If it runs out, glycolysis stops.
3. **Fermentation** is the step that refills it: pyruvate is turned into another substance and the carrier is released. Which substance depends on the organism.

**The two main kinds.**

- **Lactic acid fermentation**: pyruvate becomes lactic acid. Seen in muscle cells and in the bacteria that make yoghurt, cheese and sauerkraut.
- **Alcoholic fermentation**: pyruvate becomes ethanol and carbon dioxide. Seen in yeast, used for bread, beer, wine and biofuel.

**Where you meet it.** Foods and drinks, fuel ethanol, and tired muscles when you sprint. It is also important in the gut, where microbes ferment fibre ([[microbiome]]).

**What it is not.** It is not the same as decay, which is spoilage by many microbes. It is not "wasteful" in every case: for yeast in sugary juice, the speed matters more than the efficiency.

**How to think about it.** The point of fermentation is not the by-product but the recycling of the carrier so that glycolysis can go on. It is a part of [[metabolism]] and uses [[enzymes]] at every step. The trade-off is yield: about 2 ATP per glucose, against roughly 30 with oxygen.

?? What is the real purpose of the last step of fermentation for the cell?
- To make alcohol for drinks.
- *To regenerate the carrier molecule NAD⁺ so glycolysis can continue.
- To produce oxygen.
- To store sugar.
>> Without recycled NAD⁺, glycolysis would stall and the cell would stop making ATP.

## 3
**The yeast reaction by hand.** For alcoholic fermentation, the overall equation is

$$\text{C}_6\text{H}_{12}\text{O}_6 \;\longrightarrow\; 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2$$

Check the atoms: on the left, 6 C, 12 H, 6 O. On the right, ethanol has 2 C, 6 H and 1 O, so two of them have 4 C, 12 H, 2 O. Two CO₂ add 2 C and 4 O. Total: 6 C, 12 H, 6 O. Balanced.

**Masses.** Glucose is 180 g per mole, ethanol 46 g per mole, carbon dioxide 44 g per mole. So 180 g of sugar gives $2 \times 46 = 92$ g of ethanol and $2 \times 44 = 88$ g of CO₂, and $92 + 88 = 180$. In practice, yeast also uses some sugar for growth, so real yields are a little lower.

**Lactic acid.**

$$\text{C}_6\text{H}_{12}\text{O}_6 \;\longrightarrow\; 2\,\text{C}_3\text{H}_6\text{O}_3$$

Each glucose gives two lactic acid molecules, with no gas given off. That is why yoghurt does not bubble, while dough and beer do.

**Energy count.**

| Process | Net ATP per glucose | Comment |
|---|---|---|
| Fermentation | 2 | only glycolysis makes ATP |
| Respiration with oxygen | about 30 | most from the last stages in mitochondria |

So a cell that ferments needs about 15 times as much sugar to make the same ATP. Yeast in sugary juice has plenty of sugar, which makes this affordable.

**Muscle.** In a sprint, muscle cells use up oxygen faster than the blood can bring it. They make lactate from pyruvate and keep glycolysis running. Afterwards, the liver can turn lactate back into glucose, and the heart can use it as fuel. People often say lactic acid causes sore muscles the next day. That is a myth: the soreness comes mainly from tiny damage to muscle fibres, and lactate is cleared within an hour or so.

?? How many ATP does fermentation of one glucose give, compared with respiration?
- About 30 and 2.
- *About 2 and 30.
- 2 and 2.
- 36 and 38.
>> Fermentation only uses glycolysis (net 2 ATP), while respiration with oxygen gives roughly 30.

## 4
**Under the hood (specialist).**

**The chemistry of redox balance.** In glycolysis, the step that oxidises glyceraldehyde-3-phosphate reduces NAD⁺ to NADH. Respiration reoxidises NADH using oxygen. Without oxygen, fermentation does it instead, by passing the electrons from NADH to pyruvate or a product of it. In lactic fermentation, lactate dehydrogenase does this in one step. In alcoholic fermentation, pyruvate decarboxylase releases CO₂ to give acetaldehyde, and alcohol dehydrogenase then reduces that to ethanol. Net, the carrier is balanced and no electrons are left over. The energy yield stays at the level of glycolysis, 2 ATP.

**Other fermentations.** Bacteria make many different products: propionic acid (Swiss cheese), butyric acid, mixed acids, butanol and acetone. The acetone-butanol process, developed by Chaim Weizmann with *Clostridium* bacteria, was important for producing acetone in the First World War.

**Control.** The Pasteur effect is the observation that yeast ferments less when oxygen is present: oxygen makes respiration available, and the cell shifts to it. Yet some cells ferment even with plenty of oxygen. Brewer's yeast does so when sugar is high (the Crabtree effect), and many cancer cells take up glucose and make lactate even in oxygen, which Otto Warburg described in the 1920s. Why cells do this is debated: it may allow fast growth by supplying building blocks quickly, or reflect limits on how much machinery a cell can hold for respiration.

**Industry.** Large fermenters, running at controlled temperature, pH and oxygen, make ethanol, antibiotics, enzymes, acids such as citric acid, and increasingly proteins from engineered microbes ("precision fermentation"). Key numbers are **yield** (product per sugar), **titre** (concentration) and **productivity** (rate).

**Where AI meets it.** Real, though at the edges of the process.

- Metabolism of a microbe can be written as a network of reactions, and **flux balance analysis** finds the flow through them that maximises growth under constraints, a linear optimisation problem. Machine learning is added to predict enzyme properties, choose genes to change, and tune fermentation conditions from sensor data ([[regression]]).
- Protein models such as those used in [[protein-folding]] help design or improve enzymes for these pathways.

Limits: the cell's regulation is complex, and a model that fits one strain or vessel may not transfer to a larger tank ([[generalisation]]).

?? What does alcohol dehydrogenase do in yeast fermentation?
- It makes glucose.
- *It reduces acetaldehyde to ethanol, using NADH, which regenerates NAD⁺.
- It makes oxygen.
- It breaks down ethanol into CO₂.
>> The last step passes electrons from NADH to acetaldehyde, giving ethanol and freeing NAD⁺.

## 5
**Open problems.**

- **Why ferment in the presence of oxygen?** Warburg's observation in tumours, and the Crabtree effect in yeast, still lack a single accepted explanation. Competing ideas include fast ATP supply, supply of building blocks for growth, and limits on how much respiratory machinery fits in a cell. Probably several hold in different cells.
- **Lactate as fuel and signal.** Brooks and others have argued that lactate is a major circulating fuel, shuttled between tissues, and not only a waste product. How much of the body's energy flows this way, and in which tissues, is still being measured.
- **Origins.** Fermentation-like pathways are probably very ancient, since early Earth had little oxygen. How glycolysis arose, and whether simple versions can run without enzymes, are questions in the study of the origin of life.
- **Engineering.** Making yeast and bacteria turn plant waste, or even carbon dioxide, into fuels and chemicals at a competitive price is a huge, partly unsolved challenge. Microbes may stop making a product when it reaches high concentrations, as alcohol harms yeast.
- **Food.** Fermented foods are linked in some studies to health benefits through the gut microbes, but the evidence from controlled trials is still limited and results vary.

**Where it meets AI.**

- Genome-scale metabolic models now exist for many organisms, but predictions of rates still need measured data, and the models often miss regulation. Combining machine learning with such models is an active area, with no settled best method.
- AI-guided enzyme design could create new routes to useful products. How often designs work in the lab and scale up in industry is only beginning to be clear.

**Still unknown.** How the choice between respiration and fermentation is controlled in the cell and why it is so often made in a way that looks wasteful.

?? What did Buchner's 1897 experiment show?
- That yeast needs light.
- *That fermentation can be done by a cell-free extract, so it is driven by enzymes, not a life force.
- That fermentation needs oxygen.
- That lactic acid is made from ethanol.
>> Squeezed yeast juice with no living cells still fermented sugar, which showed it was chemistry.

