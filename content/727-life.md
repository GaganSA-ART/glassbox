@@ personalised-medicine
say: Because people differ in their genes, and tumours differ in theirs, a treatment can be chosen or dosed to fit the person instead of being the same for everyone.
mixup: Personalised medicine does not mean a drug made for one person. It usually means a test that sorts patients into groups, so each group gets the treatment most likely to work and least likely to harm.
real: Abacavir, an HIV drug, can cause a dangerous allergic reaction in some patients. In 2008 Mallal and colleagues published the PREDICT-1 trial in the New England Journal of Medicine: screening for a gene variant called HLA-B*57:01 before prescribing, and skipping the drug in carriers, removed the confirmed cases of the reaction. Screening before abacavir is now standard care.

## 1
Imagine a shoe shop that stocks only one size. Some customers walk out comfortable. Others get blisters, and a few cannot wear the shoes at all. Nobody is being careless. The shop simply assumes feet are all alike.

For a long time, medicine worked a little like that shop. A drug was tested on thousands of people, and if it helped enough of them, everyone with the condition got it. But people differ. Your liver may break a drug down quickly or slowly. A cancer may grow because of one particular fault in its DNA, and a drug that targets that fault will do nothing for a cancer that grows for a different reason.

**Personalised medicine**, also called precision medicine, is the habit of measuring those differences first, often with a test of a person's genes or their tumour's genes, and choosing the treatment to fit.

?? Why might the same drug help one person and not another?
- Because doctors choose at random.
- *Differences in genes, in how the body handles the drug, or in the disease itself, can change the effect.
- Because only expensive drugs work.
- Because drugs only work on the young.
>> People and tumours differ in ways that decide whether a drug reaches its target, is cleared too fast, or does harm.

## 2
**Personalised medicine** means using information about an individual, most often their DNA or the DNA of their tumour, to decide what to prescribe, at what dose, or whether to avoid a drug altogether.

It comes in three main forms.

- **Pharmacogenomics**: your inherited genes change how you absorb, break down or respond to a drug ([[drug-action]]). A common example is the liver enzyme that activates the heart drug clopidogrel; people who carry two non-working copies of its gene get less benefit.
- **Tumour profiling**: a cancer is read for the faults driving it, and treated accordingly. Breast cancers with extra copies of a gene called HER2 respond to trastuzumab; those without extra copies do not.
- **Risk prediction**: your genes help estimate your chance of a disease so that screening or prevention can start earlier ([[polygenic]]).

**Why it matters.** It can avoid harm, avoid wasted months on a drug that cannot work, and match new cancer drugs to the patients who will benefit. You meet it today in genetic tests that guide some cancer drugs and help doctors avoid medicines that a person's body handles badly.

**What it is not.** It is not a promise that your genome predicts your health. For most common conditions, genes are only part of the picture. Diet, age, other illnesses and the medicines you already take matter too.

**How to think about it.** Medicine has always sorted patients: children get smaller doses, kidney patients get adjusted ones. Personalised medicine adds a finer sorting key, the genome ([[genomics]]), and uses a simple rule: measure the thing that changes the drug's effect, then act on it.

?? What does a HER2 test on a breast cancer decide?
- Whether the patient has inherited the cancer.
- *Whether a drug aimed at HER2 is likely to work.
- The patient's age.
- Whether surgery is needed.
>> Only tumours with extra HER2 respond to trastuzumab, so the test picks the patients who will benefit.

## 3
**A worked example: is screening worth it?** Suppose a drug causes a serious reaction in people who carry a particular variant. The numbers below are illustrative round figures, not from a particular study. Take 1,000 patients.

- 6 in 100 carry the variant, so 60 carriers.
- Without screening, say half of carriers react: 30 serious reactions.
- With a test that finds all carriers, those 60 get a different drug. Reactions from the variant: 0.

Now think about what the test costs and what it misses.

| Quantity | Without test | With test |
|---|---|---|
| Patients on the drug | 1,000 | 940 |
| Serious reactions | 30 | 0 |
| Patients needing an alternative | 0 | 60 |
| Tests paid for | 0 | 1,000 |

The test is worth it when the harm is severe, the variant is common enough, and the test is cheap and fast. A test for a variant carried by 1 in a million, causing a mild rash, would not be.

**Reading a result.** Many drug-gene pairs are not yes or no. The liver enzyme CYP2C19 has working and non-working versions. Two working copies give a normal metaboliser. One working copy gives an intermediate one. Zero gives a poor metaboliser. A poor metaboliser may need a different drug, not a different dose. The result is a recommendation drawn from a guideline, not a diagnosis.

**Tumour testing in steps.**

1. Take a sample of the tumour (and often a blood sample for comparison).
2. Read the DNA of a chosen panel of cancer-related genes.
3. List the changes found only in the tumour.
4. Match each change to approved drugs, or to clinical trials open to patients with that change.

?? In the example, 60 of 1,000 patients carry the variant. How many serious reactions does screening prevent if half of carriers would have reacted?
- 6
- 15
- *30
- 60
>> Half of 60 carriers is 30 reactions, and screening moves all 60 carriers onto a different drug.

## 4
**Under the hood (specialist).**

**Pharmacogenomics.** Variants are named as star alleles, such as CYP2C19\*2 (no function) and \*17 (increased function). A person's pair of alleles is converted into a metaboliser phenotype using an activity score, and expert groups such as the Clinical Pharmacogenetics Implementation Consortium (CPIC) publish dosing guidelines for each drug-gene pair. Other well-known pairs include TPMT with thiopurine drugs, DPYD with fluorouracil, and HLA-B*57:01 with abacavir.

**Tumour sequencing.** Panels read from tens to hundreds of genes, and whole-exome or whole-genome sequencing reads far more. The key quantities are the variant allele fraction (what share of reads carry the change), read depth, and the tumour's purity. Companion diagnostics are tests approved together with a drug to say who should get it. Basket trials enrol patients by the fault in their tumour, whatever organ it started in.

**Measuring evidence.** Showing that a gene-guided strategy helps needs a trial of the strategy itself. Swen and colleagues (2023, The Lancet) tested testing a panel of 12 genes before prescribing, in several European countries, and reported about 30% lower odds of a clinically relevant adverse drug reaction in the tested group (21.5% against 28.6%).

**Limits.**

- Most drug responses depend on many genes and on non-genetic factors, so a single test explains only a part.
- Evidence is thin for many drug-gene pairs; few have trials of outcomes.
- Genomic databases have been dominated by people of European ancestry, so results are less well understood for others.

**Where AI meets it.** Machine learning is used to read tumour images and sequences, to predict which variants are harmful, and to model drug response from large datasets ([[medical-imaging]], [[prediction]]). The sharpest link is fairness: a model learns from the data it is given, and if the data under-represent some groups, its predictions will be worse for them ([[data-bias]], [[fairness]]). Popejoy and Fullerton (2016, Nature) documented how heavily genomic studies sampled people of European ancestry. The link is practical, not deep: the biology is chemistry, and AI is a tool for finding patterns in the measurements.

?? What did the 2023 Lancet trial by Swen and colleagues test?
- A single drug on healthy volunteers.
- *Testing a panel of genes before prescribing, to see whether it reduced adverse drug reactions.
- Whether DNA tests are accurate.
- A new cancer drug.
>> It tested the strategy of pre-emptive gene testing, and found fewer clinically relevant adverse reactions.

## 5
**What is being tested now.**

**Who benefits?** Martin and colleagues (2019, Nature Genetics) showed that polygenic risk scores built from European-ancestry data predict less accurately in people of African and other ancestries, and warned that clinical use could widen health gaps. Fixing that needs data from far more diverse groups, collected with consent and fair benefit-sharing, which is a social problem as much as a technical one.

**Does pre-emptive testing pay?** The 2023 Swen trial supports it for a set of drugs, but health systems still argue about cost, about who orders the tests, and about how to store the result so that it is available years later when a new prescription is written.

**Matching tumours to drugs.** Many patients whose tumour has a "targetable" fault do not respond, or respond and then relapse as the tumour changes. Active research asks how to combine drugs, how to track tumour DNA in blood over time, and how to treat tumours with no known targetable fault.

**Rare and one-patient cases.** Gene-based treatments made for a single child have been reported, which raises questions about regulation, cost and evidence when a trial of many patients is impossible.

Open: how much of drug response can be predicted from DNA at all, how to make the benefits reach everyone, and how to prove that a personalised strategy beats a standard one.

?? What did Martin and colleagues (2019) show about polygenic risk scores?
- They are equally accurate for everyone.
- *Scores built mostly from European-ancestry data predict less well in other ancestries.
- They can replace all other medical tests.
- They only work for cancer.
>> Training data that under-represent some groups gives worse predictions for those groups.

@@ photosynthesis
say: Plants, algae and some bacteria use light to turn carbon dioxide and water into sugar, releasing oxygen as a by-product.
mixup: Plants do not "eat" soil. Nearly all of a plant's dry mass is carbon taken from the air as carbon dioxide and turned into sugar by light; the soil supplies water and small amounts of minerals.
real: The Flemish physician Jan Baptist van Helmont described planting a young willow in a measured amount of dried soil and giving it only water, in a book published in 1648, after his death. After five years the tree weighed about 164 pounds more, while the soil had lost only a couple of ounces. He concluded that the tree was made of water. He was half right: we now know most of the mass came from carbon dioxide in the air.

## 1
Picture a tiny solar-powered kitchen inside every green leaf. Its ingredients are air and water. Its power comes from sunlight. Its products are sugar, which feeds the plant and, in the end, almost everything that eats it, and oxygen, which drifts out of the leaf into the air.

The green colour is the kitchen's solar panel. A pigment called chlorophyll catches light, mostly red and blue, and reflects green, which is why leaves look green.

Take away the light and the kitchen stops. That is why plants lean towards windows and why deep forest floors are bare.

This process is called **photosynthesis**: "putting together with light". It is how the energy of the Sun gets into living things, and it is also where the oxygen we breathe comes from.

?? What are the main ingredients of photosynthesis?
- Soil and sunlight.
- *Light, carbon dioxide and water.
- Oxygen and sugar.
- Minerals and heat.
>> Light supplies the energy, carbon dioxide supplies the carbon, and water supplies the hydrogen.

## 2
**Photosynthesis** is the set of reactions by which cells with chlorophyll use light energy to build sugar from carbon dioxide and water, releasing oxygen. In a short equation:

$$6\,\text{CO}_2 + 6\,\text{H}_2\text{O} + \text{light} \;\rightarrow\; \text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2$$

It happens in two linked stages inside the chloroplasts of plant cells ([[organelles]]).

- **Light reactions**: chlorophyll absorbs light ([[em-light]]); water is split, giving off oxygen; the energy is stored in two carriers, ATP and NADPH ([[atp]]).
- **Sugar-building reactions** (the Calvin cycle): ATP and NADPH drive the fixing of carbon dioxide into sugar. These steps do not use light directly, but they depend on the products of the light reactions.

**Why it matters.** Crops, forests and algae all run on photosynthesis. The food in your meal, the oil and coal in the ground, and the oxygen in the air are all linked to it. Engineers copy the idea when they design artificial leaves and solar fuels.

**What it is not.** Photosynthesis is not the same as breathing in plants. Plants photosynthesise in the light and respire all the time, in every living cell, burning sugar for energy ([[respiration]]). In daylight the first usually outruns the second, so a leaf gives out more oxygen than it takes in.

**How to think about it.** Photosynthesis and respiration are close to mirror images. One stores energy in sugar, the other releases it. Together they keep carbon moving between air and living things, which is why every food chain starts with it ([[food-webs]]).

?? Where does the oxygen released in photosynthesis come from?
- From the carbon dioxide.
- *From the splitting of water in the light reactions.
- From the soil.
- From the sugar.
>> Water is split by light energy; its oxygen is released and its hydrogen is used to build sugar.

## 3
**Counting atoms.** Check the equation balances, and see where the mass goes. Using atomic masses C = 12, H = 1, O = 16:

| Substance | Moles | Mass |
|---|---|---|
| CO₂ (44 g/mol) | 6 | 264 g |
| H₂O (18 g/mol) | 6 | 108 g |
| Total in | | 372 g |
| Glucose (180 g/mol) | 1 | 180 g |
| O₂ (32 g/mol) | 6 | 192 g |
| Total out | | 372 g |

Mass is conserved. Of the 180 g of sugar, 72 g is carbon, all from the air. This is why a tree that grows a tonne of wood has taken roughly 1.8 tonnes of carbon dioxide from the air: wood is about half carbon by mass, and carbon is 12 of every 44 units of CO₂.

**How much light does it need?** A photon of red light at 680 nm carries energy $E = hc/\lambda$. In convenient units, $E \approx 1240/680 \approx 1.8$ electronvolts, or about 176 kJ per mole of photons. Making glucose stores about 2,870 kJ per mole. At least 8 photons are needed per CO₂ fixed (each electron passes through two light-driven steps, and four electrons are needed per CO₂), so 48 photons per glucose.

$$\frac{2870}{48 \times 176} \approx 0.34$$

So even a perfect leaf can store at most about a third of the red-light energy it absorbs. Real crops capture far less of the sunlight that falls on them over a whole season.

**A simple experiment.** Put a pond plant in water under a funnel, with a test tube on top. In bright light, bubbles of oxygen collect. Move the lamp twice as far away and the bubble rate drops sharply, because light reaching the leaf falls with the square of the distance.

?? In the table, how many grams of the glucose's 180 g come from carbon in the air?
- 6 g
- 108 g
- *72 g
- 180 g
>> Glucose has six carbon atoms at 12 g each, 72 g in total, and all of that carbon came from CO₂.

## 4
**Under the hood (specialist).**

**The light reactions.** Two photosystems in the thylakoid membranes work in series, the "Z-scheme": photosystem II splits water and passes electrons down a chain of carriers; photosystem I boosts them again to reduce NADP⁺ to NADPH. Electron flow pumps protons across the membrane, and ATP synthase turns the resulting gradient into ATP, the same chemiosmotic trick used in mitochondria ([[respiration]]).

**The Calvin cycle.** The enzyme Rubisco attaches CO₂ to a five-carbon sugar. It is slow, handling a few molecules per second, and it also accepts oxygen, wasting energy in a side route called photorespiration. Plants make up for it with lots of Rubisco, which is among the most abundant proteins on Earth.

**Three solutions to the oxygen problem.**

| Type | Idea | Examples |
|---|---|---|
| C3 | Rubisco works directly in the leaf | wheat, rice, most trees |
| C4 | Pump CO₂ into special cells so Rubisco sees a high concentration | maize, sugarcane |
| CAM | Open pores at night, store CO₂ as acid, use it by day | cacti, pineapple |

**How efficient is it?** Zhu, Long and Ort (2008, 2010) calculated theoretical maxima for converting total sunlight into stored energy of roughly 4.6% for C3 plants and 6% for C4 plants, after accounting for light that is not used by chlorophyll, losses in the reactions and photorespiration. Real crop fields, over a whole growing season, fall well short of those ceilings.

**How it is measured.** Gas exchange meters clamp onto a leaf and record CO₂ uptake; chlorophyll fluorescence shows how well photosystem II is coping; isotope labelling with carbon-13 traces carbon into sugar.

**Trade-offs.** Open pores let CO₂ in and water out. Plants constantly trade water loss against carbon gain.

?? Why does a C4 plant such as maize cope better in hot, dry conditions than a C3 plant?
- It does not need light.
- *It concentrates CO₂ around Rubisco, so it wastes less energy on photorespiration and can keep its pores more closed.
- It has no chlorophyll.
- It uses a different gas.
>> The CO₂ pump keeps Rubisco working on CO₂ instead of oxygen, saving both energy and water.

## 5
**What is being tried.**

**Fixing the slow steps.** Kromdijk and colleagues (2016, Science) speeded up how fast tobacco plants relax a protective response to bright light, and reported around 15% more biomass in field trials. Several crop-improvement projects now try to improve Rubisco, add C4-like pumps to rice, or shorten the photorespiration route, with mixed results outside the lab.

**Artificial leaves.** Reece and colleagues (2011, Science) described a small device that used light to split water into hydrogen and oxygen without wires. Systems that make fuels from CO₂ directly have been built, but few last long or work cheaply enough to compete.

**Quantum effects in light harvesting.** Engel and colleagues (2007, Nature) reported long-lived quantum coherence in a light-harvesting protein at low temperature. Whether such effects matter for efficiency in living plants at normal temperatures has been debated since, and later work has questioned parts of the original interpretation.

**Evolution.** Oxygen-releasing photosynthesis evolved in bacteria, and the oxygen they released changed the whole atmosphere. When it began, and how its two photosystems came to be joined, are still debated.

Open: whether crop yields can be raised by redesigning photosynthesis itself, how to build artificial systems that last, and how much quantum physics matters in living leaves.

?? What did Kromdijk and colleagues (2016) change in tobacco plants?
- They removed chlorophyll.
- *How quickly the plants recover from a protective response to bright light, which raised growth in field trials.
- Their roots.
- Their ability to fix nitrogen.
>> Plants lose time when switching back from photoprotection after shade; speeding the recovery gave more growth.

@@ plasticity-recovery
say: After injury, the brain can partly rewire, with healthy areas taking over some lost jobs, and it does this most readily when young or when it is given the right kind of repeated practice.
mixup: Plasticity does not mean the brain can fix anything or that damaged neurons grow back. Recovery is usually partial, and the brain can also rewire in unhelpful ways, so more change is not always better.
real: In the 2000s the EXCITE trial, led by Steven Wolf and reported in JAMA in 2006, tested constraint-induced movement therapy, a method developed by Edward Taub. In 222 stroke survivors, who started three to nine months after the stroke, the weaker arm was trained intensively for a couple of weeks while the stronger hand was restrained for most of the day. These patients gained more arm function than a comparison group, and much of the benefit lasted at least a year.

## 1
Think of a town after a bridge collapses. At first the traffic is stuck. Soon drivers find side roads they never used. If the new routes are used again and again, the council widens them and adds signs. The town works again, not as before, but well enough.

The brain does something like this after a stroke or injury. When part of it is damaged, its neighbours and the other side of the brain can start doing some of the lost job. Connections between cells get stronger when they are used and fade when they are not.

That is why therapists have patients practise the same movement or the same words again and again. The practice tells the brain which new roads to widen.

This ability to change is called **plasticity**, and using it to get better after injury is called **recovery**.

?? Why do stroke therapists have patients repeat the same practice many times?
- Repetition tires the damaged cells so they heal.
- *Repeated use strengthens the connections the brain is building to take over the lost job.
- It is only for measuring progress.
- To make the patient stronger in the muscles only.
>> Connections that are used often get stronger, so focused repetition guides the rewiring.

## 2
**Plasticity** is the nervous system's ability to change its connections with use. After injury it works in three ways.

- **Nearby takeover**: cells next to the damaged area change their roles and take on part of the lost function.
- **Other pathways**: undamaged circuits, sometimes in the other half of the brain, increase their contribution.
- **Strengthened connections**: synapses between cells that fire together get stronger ([[synaptic-plasticity]]).

**When it happens.** There is a burst of change in the first days and weeks, and most recovery usually happens in the first three months. Plasticity is greatest in the young, when the brain is still wiring itself ([[neural-development]]), but adults keep a good deal of it, especially with practice.

**Why it matters.** It is the reason people can learn to walk or talk again after a stroke. Therapists use repeated practice to help stroke patients, and some people use brain stimulation to support recovery.

**What it is not.** It is not the growth of new brain in place of the dead tissue. Mostly, the surviving cells are rewired, and function returns partially.

**How to think about it.** The brain is never finished. Every time you practise, you change it, whether you are a pianist or a patient. Recovery is learning, under harder conditions. This is why the quality, amount and timing of practice matter so much, and why the lost job can sometimes be done by a different part of the brain ([[living-neuron]]).

?? What is the main way the damaged brain recovers?
- Dead neurons grow back exactly as before.
- *Surviving circuits change their connections and take over part of the lost function.
- The skull remodels.
- Other organs take over the brain's work.
>> Most recovery comes from rewiring of surviving cells, not replacement of lost ones.

## 3
**A hand-worked picture of rewiring.** Imagine a muscle that used to be driven by pathway A, now destroyed. A backup pathway B reaches the same muscle through a weak connection of strength $w = 0.2$. A simple learning rule strengthens a connection each time the signal is sent and the movement succeeds:

$$w \leftarrow w + 0.2\,(1 - w)$$

| Practice repetition | Strength $w$ |
|---|---|
| 0 | 0.20 |
| 1 | 0.36 |
| 2 | 0.49 |
| 3 | 0.59 |
| 4 | 0.67 |
| 5 | 0.74 |
| 10 | 0.91 |

Each repetition adds less than the one before (0.16, 0.13, 0.10, ...). This is why early practice gives quick gains and then progress slows. If the patient stops using the weak arm, the connection fades instead, which is one reason therapists work hard against **learned non-use**: when moving the limb is hard, patients stop trying and the circuit loses ground.

**What the numbers say.** The rule is a toy, but it matches three real patterns: more practice means more change, early gains are faster, and unused connections weaken.

**How much practice?** Animal and human studies suggest hundreds of repetitions a session may be needed to produce lasting change, which is far more than ordinary therapy sessions typically give. This is a main reason intensity is debated and studied.

**Reading a recovery curve.** A patient scored 20 out of 66 on an arm scale in week 1, 35 at week 6 and 40 at week 12. The jump from week 1 to week 6 is 15 points, but from week 6 to week 12 is only 5, a levelling-off typical of natural recovery plus therapy.

?? In the table, why does each extra repetition add less strength than the one before?
- The patient is getting tired.
- *The rule adds a fixed share of the room left to improve, and less room is left each time.
- The rule has a mistake.
- The connection is breaking.
>> Each step adds 0.2 of the remaining gap (1 − w), and the gap keeps shrinking.

## 4
**Under the hood (specialist).**

**Stages.** After a stroke, nearby tissue goes through a time-limited window in which growth-promoting signals rise and cortex becomes more adaptable. Rehabilitation is thought to work best when it takes advantage of this window, but meaningful gains can still be made months and years later.

**Principles from animal work.** Kleim and Jones (2008) summarised ten principles that guide rehabilitation: use it or lose it, use it to improve it, specificity, repetition matters, intensity matters, time matters, salience matters, age matters, transference and interference. Training works best when it is specific to the task, repeated intensely, and meaningful to the patient.

**Mechanisms.** Long-term strengthening of synapses, growth of new dendritic spines, sprouting of surviving axons, and loosening of the molecular brakes that normally stabilise adult circuits. Not all change helps: maladaptive plasticity can lock in abnormal movement patterns, and the healthy hemisphere can suppress the damaged one.

**Tools.**

- **Constraint-induced movement therapy**: restrain the good limb, force use of the weak one.
- **Brain stimulation**: transcranial magnetic and direct-current stimulation aim to raise or lower activity in chosen regions; results in trials are mixed. Vagus nerve stimulation paired with arm exercises has shown benefit (Dawson and colleagues, 2021).
- **Imaging**: functional MRI and diffusion imaging track changes in activity and white-matter pathways.

**Where AI meets it.** Brain-computer interfaces decode intended movement or speech from neural recordings with machine learning ([[prediction]]). Moses and colleagues (2021, NEJM) used a decoder with a language model to turn the brain signals of a man paralysed by a brainstem stroke into text, from a vocabulary of 50 words. Artificial networks also forget old skills when trained on new ones ([[forgetting]]), a problem that brains handle better, and the update rule in the toy above is a cousin of the learning rules in networks ([[backprop]]). These links are loose: the brain does not use backpropagation as such.

?? What does "learned non-use" describe?
- A patient who has lost all feeling.
- *A patient who stops using a weakened limb because it is hard, so the circuit loses further ground.
- A drug side-effect.
- Forgetting how to read.
>> Avoiding a limb stops the practice that would strengthen its connections.

## 5
**How good is natural recovery?** Prabhakaran and colleagues (2008) reported that many stroke patients recovered about 70% of the possible improvement in the arm in the months after stroke, a pattern called proportional recovery. Hope and colleagues (2019) argued that the pattern is partly a statistical artefact of how the scores are built, and that some patients, especially those with severe damage, do not follow the rule. The dispute matters because predictions guide how therapy is planned.

**Can the window be reopened?** Experiments in animals suggest that the brakes on adult plasticity can be loosened, by drugs, by stimulation or by training. Whether this can be done safely in people, and whether it gives lasting gains, is not yet established.

**Speech and movement through implants.** Moses and colleagues (2021) were among the first to decode attempted speech in a person who could not speak. Later work increased the speed and vocabulary. These systems rely on both the person's brain adapting to the decoder and the decoder adapting to the brain.

**Dose and timing.** Trials of very early, very intense rehabilitation have sometimes found no benefit or harm, so how much and how soon remain open.

Open: how to predict who will recover, how to deliver the right dose of therapy, and how to push plasticity further in adults.

?? Why did Hope and colleagues (2019) criticise the proportional recovery rule?
- They showed it never happens.
- *They argued that part of the pattern comes from how the measurements are constructed, and that some patients do not follow it.
- They found it only works in children.
- They proved brain stimulation fails.
>> A pattern that can arise from the maths of the scores should be tested carefully before it guides decisions.

@@ polygenic
say: Height and many other traits are shaped by thousands of genes, each adding a small push, together with the environment, so no single gene decides the result.
mixup: A trait being highly heritable does not mean it is fixed by genes in any one person. Heritability describes how much of the differences within a group, in one setting, trace back to genetic differences, not how much of your own trait is "genetic".
real: In 2022 Yengo and colleagues, in the journal Nature, reported a genome-wide study of adult height in about 5.4 million people. They found 12,111 places in the genome where a single-letter difference is linked to height. Together these accounted for almost all of the part of height that common variants can explain, in people of European ancestry, and showed how many tiny effects add up to a trait that looks simple.

## 1
Imagine a huge mixing desk with thousands of faders. Each fader nudges the sound a tiny bit. Push one all the way up and you hardly hear a change. But set them all at once, and the music is completely different from the next person's desk.

Height works like that. Thousands of places in your DNA each add or take away a fraction of a centimetre. Then your childhood food, health and sleep nudge the total a bit more.

Because each parent hands on only a random half of their faders, children land somewhere between their parents and close to the average. Two tall parents will usually have tall children, but not always as tall as themselves.

A trait shaped by many small gene effects together is called a **polygenic** trait.

?? Why are tall parents not sure to have tall children?
- Height is not inherited at all.
- *Each parent passes on a random half of many small gene effects, and the environment adds more.
- Children copy their parents' height exactly.
- Only one gene controls height.
>> The shuffle of many small effects, plus surroundings, means the child can land anywhere in a range.

## 2
A **polygenic trait** is one influenced by many genes at once, each with a small effect, together with the environment. Height, weight, blood pressure, and risk of heart disease and type 2 diabetes work this way. So do many aspects of behaviour and mental health, although those are more contested.

**Two kinds of inheritance.** Some traits follow single-gene rules, where one gene gives a clear yes or no, as in cystic fibrosis ([[inheritance]], [[dominance]]). Polygenic traits come in a smooth range: most people near the middle, few at the extremes, forming a bell-shaped curve.

**Polygenic scores.** Researchers can add up the small effects of many known variants in one person's DNA to get a single number, a **polygenic score**. Some clinics and research programmes now use scores that add up many small gene effects to estimate the risk of conditions such as heart disease ([[genomics]]).

**Heritability.** The word describes how much of the variation between people in a group is linked to genetic differences ([[heritability]]). It does not tell you how much of one person's trait comes from genes, and it depends on the environment studied.

**What it is not.** A polygenic score is a probability, not a diagnosis. Two people with the same score can end up very differently.

**How to think about it.** Each person's DNA contains a pile of small differences, and the sum is like a weighted vote. The vote shifts odds without deciding the result ([[genetic-variation]]).

?? What is a polygenic score?
- A test for a single faulty gene.
- *A number that adds up the small effects of many gene variants to estimate a person's tendency.
- A guarantee of a disease.
- The number of genes a person has.
>> It is a weighted total over many variants, and it gives a risk estimate, not a certainty.

## 3
**Galton's rule worked by hand.** Francis Galton noticed in the 1880s that very tall parents have children who are tall but, on average, a little closer to the typical height. This is regression towards the mean. If the genetic share of height differences is about $h^2 = 0.8$:

$$\text{child's expected deviation} = h^2 \times (\text{mid-parent deviation})$$

Take illustrative numbers. Men average 175 cm, women 162 cm, and standard deviation is about 7 cm in each sex. A father of 190 cm is 15 cm above the male average; a mother of 175 cm is 13 cm above the female average. The mid-parent deviation is $(15+13)/2 = 14$ cm.

- Expected deviation for a son: $0.8 \times 14 = 11.2$ cm, so about 186 cm.
- Spread of sons around that: under a simple additive model with random mating, the standard deviation is $7\sqrt{1 - h^2/2} = 7\sqrt{0.6} \approx 5.4$ cm.

How likely is a son shorter than his 190 cm father? The gap is $190 - 186.2 = 3.8$ cm, which is $3.8/5.4 \approx 0.7$ standard deviations. About 76% of such sons are shorter than their father, and about a quarter are as tall or taller.

**Toy model with coins.** Suppose height depends on 20 genes, each with a tall version in half of the population, adding 1 cm per tall version, two copies per gene. A person's extra centimetres is like counting heads in 40 coin flips: average 20, with a standard deviation of $\sqrt{40 \times 0.25} \approx 3.2$. That is a bell curve built from nothing but small coin-flip effects.

?? In the worked example, why is the son's expected height (about 186 cm) below his father's 190 cm?
- The mother is shorter.
- *Only part of the difference from the average is passed on, so children regress towards the mean.
- Sons are always shorter.
- The calculation is wrong.
>> Multiplying the parents' deviation by 0.8 shrinks it, and the rest is shuffled or environmental.

## 4
**Under the hood (specialist).**

**From GWAS to scores.** A genome-wide association study tests each of millions of variants (SNPs) in thousands of people for a link to a trait, giving each an effect size $\beta_i$. A polygenic score for a person is

$$S = \sum_i \beta_i x_i$$

where $x_i$ is how many copies (0, 1 or 2) of the effect allele they carry.

```python
import numpy as np
def polygenic_score(genotypes, betas):
    # genotypes: (people, snps) counts 0/1/2; betas: (snps,)
    return genotypes @ betas
```

**Practical problems.**

- **Linkage disequilibrium**: nearby variants travel together, so their effects overlap. Methods such as clumping and thresholding, LDpred and PRS-CS adjust for this.
- **Population structure**: ancestry differences can create false links between a variant and a trait. Studies adjust for this using principal components or mixed models.
- **Portability**: scores built in one ancestry group predict less well in others, since the variants, their correlations and the environments differ (Martin and colleagues, 2019).
- **Missing heritability**: twin studies give higher heritability for many traits than common variants explain; rare variants and other causes fill part of the gap (Wainschtein and colleagues, 2022, used whole-genome data to recover much of it for height and body mass index).

**How good are the scores?** For coronary artery disease, Khera and colleagues (2018, Nature Genetics) reported that about 8% of people had a score giving at least triple the average risk, similar to the risk from rare single-gene mutations.

**Where AI meets it.** A polygenic score is a linear model, the simplest kind of [[regression]] fitted to data. Because there are far more variants than people, the risk of [[overfitting]] is large, and the methods used to shrink effects are the same ideas used in machine learning. Researchers also try non-linear models and deep networks to capture gene interactions, with gains that so far are small. The sharpest issue is shared with AI: training data that under-represent some groups give models that work worse for them ([[data-bias]], [[fairness]]).

?? Why do polygenic scores often predict worse in people whose ancestry differs from the study group?
- Genes work differently in different people.
- *Variant frequencies, their correlations with nearby variants, and environments differ, so effect estimates do not transfer well.
- The scores are random.
- They only work on men.
>> The scores are fitted on one population's patterns, which may not hold in another.

## 5
**What is settled and what is not.**

**How many variants?** Yengo and colleagues (2022) saturated common-variant effects on height, but the same approach on traits such as educational attainment or mental health gives weaker predictions, and the causes are harder to separate from social and environmental effects.

**Omnigenic idea.** Boyle, Li and Pritchard (2017, Cell) proposed that for many traits, nearly every gene active in a relevant cell type may affect the trait a little, through the web of interactions between genes, with a small group of "core" genes having bigger effects. It is a proposal that is debated, not settled.

**Use in clinics.** Scores can pick out people at higher risk who might benefit from earlier screening or statins, but studies of whether using them improves health outcomes are still limited. Selecting embryos on polygenic scores is also contested: Karavani and colleagues (2019, Cell) estimated that choosing among a handful of embryos would gain only a small amount, about a couple of centimetres of height or a couple of IQ points, with large uncertainty, and the ethics are argued separately.

**Cause or correlation.** Family-based studies suggest that some of what scores capture is the effect of parents' genes on the environment they create, and of ancestry, not a direct effect of the person's own genes.

Open: how to make scores work equally well across ancestries, how to separate genetic from environmental effects, and when scores really improve care.

?? What did Karavani and colleagues (2019) estimate about choosing embryos using polygenic scores?
- That it would have huge gains.
- *That the expected gain from choosing among a few embryos would be small, with great uncertainty.
- That scores are perfectly accurate.
- That embryos cannot be tested.
>> Embryos from the same parents differ less than random people do, and scores only partly predict traits.

@@ population-growth
say: Populations grow fast at first, then level off as food, space or disease push back, so growth in nature rises like an S rather than climbing for ever.
mixup: Slowing down is not the same as stopping. Many populations overshoot what their surroundings can support and then crash, rather than settling smoothly at a limit.
real: In 1944 the US Coast Guard put 29 reindeer on St Matthew Island in the Bering Sea, where there was plenty of lichen and no predators. By 1963 David Klein counted about 6,000. Two to three years later the herd had crashed to 42 animals, after a hard winter on food they had already eaten down. It is a classic case of a population growing far past what its island could supply.

## 1
Put a few yeast cells in a jar of sugary water. At first they double again and again. After a day, there are millions. Then the sugar runs short and waste builds up. Growth slows, stops, and the numbers fall.

Almost every living population follows the same shape. When there is lots of food and space, each new member adds to the number that can have young, so numbers speed up. As the crowd grows, there is less for each one, and growth slows. A graph of numbers over time looks like a stretched letter S.

Rabbits, bacteria, fish in a lake and people in a city all face this. Nothing can grow for ever on a finite supply.

The pattern of fast early growth and later levelling off is called **population growth with limits**.

?? Why do populations not grow forever?
- Because animals refuse to breed.
- *Food, space and other supplies are finite, so growth slows as the population gets large.
- Because time stops.
- Because they are always eaten.
>> Each member needs resources, and crowding makes them scarcer, so growth rate falls.

## 2
**Population growth** describes how the number of living things changes over time. Two simple models are used as starting points.

- **Exponential growth**: when resources are plentiful, a population grows by a fixed percentage each period. The bigger it is, the faster it grows, and numbers double again and again ([[exp-log]]).
- **Logistic growth**: as numbers approach the **carrying capacity**, the most a habitat can support ([[habitats]]), growth slows to nothing and the population levels off.

**Why it matters.** Wildlife managers, fisheries and public health planners use growth models to forecast numbers and set limits, such as how many fish can be caught without emptying the sea.

**What it is not.** The carrying capacity is not a fixed number written on nature. It changes with seasons, climate and technology, and for humans with farming and medicine.

**How to think about it.** There are two forces. Births push numbers up in proportion to how many are alive. Crowding pushes back in proportion to how close the population is to its limit. The first dominates when numbers are small, the second when they are large, and the S-shaped curve is the hand-over between them. The same curve shape appears in many places, from the spread of a disease through a susceptible group ([[epidemic-models]]) to adoption of a new tool.

?? What does carrying capacity mean?
- The number of babies born each year.
- *The largest population a habitat can support over time.
- The speed of population growth.
- The size of an animal.
>> It is set by the supply of food, space and other resources.

## 3
**Logistic growth by hand.** The yearly change is

$$\Delta P = r\,P\left(1 - \frac{P}{K}\right)$$

Take $P_0 = 100$, growth rate $r = 0.5$ per year, carrying capacity $K = 1000$.

| Year | Population $P$ | Change $\Delta P$ | Next year |
|---|---|---|---|
| 0 | 100 | $0.5 \times 100 \times 0.90 = 45$ | 145 |
| 1 | 145 | 62 | 207 |
| 2 | 207 | 82 | 289 |
| 3 | 289 | 103 | 392 |
| 4 | 392 | 119 | 511 |
| 5 | 511 | 125 | 636 |

The yearly gain rises while the population is below 500, then falls. Growth is fastest at $K/2$. For small $P$ the factor $(1 - P/K)$ is close to 1, so growth looks exponential. Near $K$ the factor goes to 0 and growth stops.

**Doubling time for exponential growth.** At 3% growth a year, doubling takes about $70/3 \approx 23$ years (the "rule of 70"). At 0.5 a year, a population with room to spare doubles in under 2 years.

**Harvest.** If you remove animals each year at the fastest-growth point, the population is replaced as fast as it is taken. Taking more than the yearly growth empties the stock.

?? In the table, at which population size is yearly growth fastest?
- Near zero.
- *Around half the carrying capacity, 500.
- At the carrying capacity.
- At 1000.
>> The product $P(1 - P/K)$ is largest at $P = K/2$.

## 4
**Under the hood (specialist).**

**The model.** The continuous logistic equation is $dP/dt = rP(1 - P/K)$, with solution

$$P(t) = \frac{K}{1 + \frac{K - P_0}{P_0}e^{-rt}}$$

an S-shaped curve. Verhulst proposed it in 1838. Raymond Pearl and Lowell Reed fitted it to the United States census in 1920.

**Discrete versions can behave wildly.** If generations do not overlap, the update $x_{t+1} = r\,x_t(1 - x_t)$ settles for small $r$, oscillates for larger $r$, and becomes chaotic beyond about $r \approx 3.57$ (May, 1976, Nature). A very simple rule can give very complicated numbers ([[chaos-sensitivity]]).

**Better models.**

- **Age structure**: Leslie matrices track the number in each age group, since births and deaths differ by age.
- **Allee effects**: at very low density, populations may do worse, from difficulty finding mates, so small populations can collapse.
- **Predators and prey**: Lotka-Volterra equations produce cycles, as in lynx and hare records.
- **Delays**: if crowding acts after a delay, populations overshoot, as with the St Matthew reindeer.

**Fisheries.** In the simple Schaefer model, maximum sustainable yield is $rK/4$, taken at $P = K/2$. In practice it is hard to know $K$, and fishing at the supposed maximum has been blamed for stock collapses such as Newfoundland cod in the early 1990s.

**Where AI meets it.** The logistic curve is the same function used inside many models to squash a number into the range 0 to 1 ([[logistic]], [[sigmoid]]). That shared shape is a mathematical coincidence of form, not a shared cause. Machine learning is used to forecast animal numbers from camera traps and satellite images, and agent-based simulations let each simulated animal follow rules.

?? At what population size does the Schaefer model give the maximum sustainable yield?
- At the full carrying capacity.
- *At about half the carrying capacity, where the growth is fastest.
- At very low numbers.
- At twice the carrying capacity.
>> Yearly growth, which is what can be harvested without shrinking the stock, peaks at $K/2$.

## 5
**Open questions.**

**Human numbers.** Projections differ. The United Nations (2024) projects world population to peak at about 10.3 billion in the 2080s, while Vollset and colleagues (2020, The Lancet) projected a peak near 9.7 billion around 2064, with a faster fall after, because they assume lower fertility. Small changes in fertility assumptions change the century's outcome.

**Warning signs before collapse.** Scheffer and colleagues (2009, Nature) reviewed signs that a system is near a tipping point, such as slower recovery from small disturbances and rising variability. Detecting them early in real populations is difficult.

**Chaos in the wild.** Whether natural populations are truly chaotic, or only look it because of noise and measurement error, has been argued since May's 1976 paper. Long laboratory experiments on beetles suggested that chaos can occur under controlled conditions.

**Carrying capacity of people.** Estimates of how many people the Earth can support range over an order of magnitude, because the answer depends on diet, technology and living standards, not just biology (Cohen, 1995, reviewed this).

Open: how to forecast populations that are changing their own limits, and how to see a crash coming.

?? What did May (1976) show with the simple equation $x_{t+1} = r\,x_t(1 - x_t)$?
- Populations always settle at a steady number.
- *A very simple rule can produce steady, cycling and chaotic behaviour depending on the growth rate.
- Populations cannot be modelled.
- Chaos never happens in biology.
>> Raising the growth parameter takes the model from stability through cycles to chaos.

@@ prokaryote-eukaryote
say: Bacteria and archaea are simple cells with no nucleus, while animals, plants and fungi have cells that keep their DNA in a nucleus and contain other membrane-bound parts.
mixup: "Simple" does not mean primitive or unsuccessful. Bacteria are the most numerous and varied life on Earth, and "prokaryote" is a description of cell layout, not one family tree: bacteria and archaea are as different from each other as either is from us.
real: In 1977 Carl Woese and George Fox compared the RNA of many organisms and found that a group of microbes then thought to be ordinary bacteria were as different from bacteria as bacteria are from animals. They were named archaea. Woese went on to propose that life has three domains, bacteria, archaea and eukaryotes, which overturned the older picture of two kinds of cell.

## 1
Compare a one-room cabin to a large house with many rooms, each with its own door. In the cabin, everything happens in the same open space. In the house, the kitchen, the library and the workshop each have walls, and things are carried between them.

Bacteria are like the cabin. Their DNA floats in the cell's interior with no wall around it. Animals, plants and fungi are like the house. Their DNA is kept in a nucleus with its own membrane, and the cell has other compartments, such as mitochondria, that do particular jobs.

Cells with no nucleus are **prokaryotes**. Cells with a nucleus are **eukaryotes**. You are made of the second kind, and so is the mushroom on your plate. The bacteria on your skin are the first.

?? What is the main visible difference between a prokaryote and a eukaryote?
- Only eukaryotes are alive.
- *Eukaryotes keep their DNA in a nucleus; prokaryotes do not.
- Prokaryotes are larger.
- Eukaryotes have no DNA.
>> The nucleus, a membrane-wrapped compartment for DNA, defines eukaryotic cells.

## 2
**Prokaryotes** (bacteria and archaea) are cells without a nucleus or other membrane-bound compartments. Typical features ([[cells]]):

- **Size**: usually 1 to 5 micrometres long.
- **DNA**: usually one circular chromosome in a region of the cell called the nucleoid, often with small extra rings called plasmids.
- **Ribosomes**: smaller than in eukaryotes.
- **Cell wall**: most have one, made of peptidoglycan in bacteria.

**Eukaryotes** (animals, plants, fungi, protists) have cells that are typically 10 to 100 micrometres across, with a nucleus, several linear chromosomes, and many compartments ([[organelles]]), including mitochondria.

**Why it matters.** Doctors rely on the gap between bacterial and human cells, because many antibiotics attack bacterial cells without harming ours. It also explains how germs differ from our own cells ([[pathogens]]) and why gut microbes behave as they do ([[microbiome]]).

**What it is not.** Viruses are neither: they are not cells at all.

**How to think about it.** Eukaryotes did not appear from nothing. The best-supported account is that an ancestor cell took in bacteria that became mitochondria, so a eukaryotic cell is partly a community. That is why mitochondria have their own small circular DNA and bacteria-like ribosomes.

?? Why can some antibiotics kill bacteria without harming human cells?
- Human cells are immune to chemicals.
- *They target parts that bacteria have and human cells lack or have in a different form, such as the cell wall or bacterial ribosomes.
- Antibiotics only work outside the body.
- Bacteria have no DNA.
>> Differences between the two cell types give drugs something to aim at.

## 3
**Why size matters: a worked example.** Treat cells as spheres. Surface area is $4\pi r^2$ and volume is $\frac{4}{3}\pi r^3$, so surface area divided by volume is $3/r$.

| Cell | Radius | Surface area / volume |
|---|---|---|
| Bacterium | 1 µm | 3 per µm |
| Typical animal cell | 10 µm | 0.3 per µm |

The eukaryote has 10 times the radius, so 1,000 times the volume, but only 100 times the surface. Each unit of its volume has one tenth of the membrane to take in food and let out waste. A big cell therefore needs internal compartments and internal membranes to do chemistry, which is part of why eukaryotic cells have so many.

**Genes and energy.** An *E. coli* bacterium has about 4.6 million DNA letters and roughly 4,300 genes. A human cell has about 3.1 billion letters in its haploid genome, around 20,000 protein-coding genes. Lane and Martin (2010, Nature) argued that mitochondria gave eukaryotes far more energy per gene, which let them afford larger genomes and more complex cells.

**Antibiotic targets.** Bacterial ribosomes are called 70S; eukaryotic ones are 80S ("S" is a measure of how fast a particle settles in a spinning tube). Drugs such as tetracyclines and macrolides bind bacterial 30S or 50S parts and leave the 80S ribosome largely alone.

?? If a cell's radius grows from 1 µm to 10 µm, how does its volume change?
- 10 times bigger.
- 100 times bigger.
- *1,000 times bigger.
- It stays the same.
>> Volume goes with the cube of the radius, and $10^3 = 1000$.

## 4
**Under the hood (specialist).**

**Three domains.** Ribosomal RNA gene trees put life into bacteria, archaea and eukaryotes. Archaea resemble bacteria in size and layout, but their machinery for reading DNA is closer to ours. "Prokaryote" is therefore a grade of organisation, not a natural group, and some biologists avoid it as a formal term.

**Origin of eukaryotes.** Margulis (1967, writing as Sagan) revived the idea that mitochondria and chloroplasts began as bacteria living inside other cells (endosymbiosis). Gene comparison supports it: mitochondria descend from alphaproteobacteria, and chloroplasts from cyanobacteria. The host belonged to or near the archaea. Spang and colleagues (2015) found Lokiarchaeota, archaea with genes once thought unique to eukaryotes, and Imachi and colleagues (2020, Nature) grew one such archaeon in the lab, a slow-growing organism with long protrusions that seemed to depend on partner microbes.

**Not so simple after all.** Some bacteria have internal compartments, such as magnetosomes, and members of the Planctomycetes group have inner membrane systems. Eukaryotes lost and gained many pathways, and genes move between bacteria by horizontal transfer, which is why antibiotic resistance spreads between species.

**Measurement.** Cell size and structure are seen with electron microscopy; relatedness is measured by aligning rRNA or protein sequences; cryo-electron tomography now shows cells in near-native state.

**Trade-offs.** Prokaryotes divide in as little as 20 minutes and adapt by swapping genes; eukaryotes build large, multicellular, specialised bodies.

?? What evidence supports the idea that mitochondria began as bacteria?
- They are the same size as nuclei.
- *They have their own circular DNA and bacteria-like ribosomes, and gene trees link them to a bacterial group.
- They have a cell wall.
- They live outside cells.
>> Their DNA, ribosomes and genes all point towards a bacterial ancestor.

## 5
**Open questions.**

**How did the first eukaryote arise?** The main accounts agree on an archaeon plus a bacterium, but not on the order of events. Did the nucleus or the mitochondria come first? Was the partnership driven by hydrogen exchange, by oxygen, or by something else? The newly cultured Asgard archaea (Imachi and colleagues, 2020) give new clues, but a living intermediate form has not been found.

**Energy and complexity.** Lane and Martin (2010) argued that mitochondria were the key to large genomes. Critics, such as Lynch and Marinov (2015), argued that the costs of building cells are not mainly limited by energy supply, and that population genetics and drift also shaped genome size. The dispute is unresolved.

**What counts as "simple"?** Giant bacteria visible to the naked eye, such as *Thiomargarita magnifica* described in 2022, challenge the idea that prokaryotes must be tiny.

**Why did it happen once?** Eukaryotes appear to come from a single event on Earth. Whether that was luck or a hard step is open, and bears on how common complex life might be elsewhere.

Open: the order and cause of the steps that made the first nucleated cell.

?? What did Woese and Fox (1977) show?
- That archaea are viruses.
- *That a group of microbes were as different from bacteria as bacteria are from eukaryotes, forming a third branch of life.
- That bacteria have nuclei.
- That mitochondria are bacteria.
>> Comparing ribosomal RNA revealed archaea as a separate domain of life.

@@ protein-roles
say: Proteins are chains of amino acids that fold into shapes, and those shapes let them build structures, speed up reactions, carry messages and cargo, produce movement and defend the body.
mixup: Proteins are not just "body-building food". Eating protein supplies the parts, but inside your cells proteins are the workers that do almost everything, from digesting your lunch to reading your DNA.
real: In the early 1950s Frederick Sanger worked out the exact order of the 51 amino acids in insulin, the first protein ever to be fully sequenced. It showed that a protein is a precise, repeatable sequence and not a vague mixture. He received the 1958 Nobel Prize in Chemistry for it, and insulin made by this understanding later became one of the first medicines made by genetic engineering.

## 1
Think of a huge workshop. There are walls and beams that hold the building up. There are tools that cut and join. There are delivery vans, messengers who carry notes between rooms, and guards at the doors.

In your body, almost all of these jobs are done by one kind of molecule: **proteins**. Collagen is the rope in your skin and tendons. Haemoglobin is the van that carries oxygen in your blood. Insulin is a message telling cells to take in sugar. Antibodies are guards that stick to germs. Enzymes in your saliva are the scissors that start breaking down starch.

How can one family of molecules do so many jobs? Because each protein is a chain of building blocks folded into its own shape, and shape decides function, like a key fitting a lock.

?? How can one kind of molecule be both a muscle fibre and a messenger?
- Proteins are made of different atoms.
- *Each protein folds into its own shape, and the shape decides what it can do.
- Proteins change job every hour.
- Muscle is not made of proteins.
>> Many different sequences give many different shapes, and each shape suits a different job.

## 2
A **protein** is a chain of amino acids, usually from about 50 to several thousand long, built from a set of 20 kinds. The order of the chain is coded in a gene, and the chain folds into a three-dimensional shape ([[protein-structure]]). The shape determines what the protein does.

Main jobs:

- **Structure**: collagen, keratin (hair, nails), the framework inside cells.
- **Catalysis**: enzymes speed up reactions by factors of millions.
- **Transport**: haemoglobin carries oxygen; channels and pumps move ions across membranes.
- **Signalling**: hormones such as insulin, and receptors that detect them ([[smell-taste|smell and taste]] use receptor proteins too).
- **Movement**: actin and myosin make muscles contract.
- **Defence**: antibodies recognise and mark invaders.
- **Storage and regulation**: some proteins store iron; others switch genes on and off.

**Why it matters.** Blood tests, hair, muscle and many medicines all depend on proteins and what they do. Most drugs work by binding to a protein and changing its activity ([[drug-action]]).

**What it is not.** A protein is not the same as the gene: the gene is the instruction, and the protein is the product. Nor is it the same as dietary protein, which is digested into amino acids before the body rebuilds its own.

**How to think about it.** Sequence leads to shape, shape leads to function. A change in one amino acid can break the chain of cause and effect, as in sickle-cell disease.

?? Which of these is a protein acting as a messenger?
- Collagen.
- Haemoglobin.
- *Insulin.
- Keratin.
>> Insulin is a hormone that carries the signal to take up sugar.

## 3
**One letter changes everything.** Haemoglobin's beta chain has 146 amino acids. In sickle-cell disease, a single change at position 6 swaps glutamic acid (which is water-loving) for valine (which is not). The altered molecules stick together when oxygen is low, bending red blood cells into sickles. One of 146 changes, and the protein's job and the person's health are altered (Ingram, 1956).

**Counting possible proteins.** With 20 amino acids and a chain of 100, the number of possible sequences is $20^{100} \approx 10^{130}$, far more than the atoms in the universe, so life uses a tiny fraction of the possible proteins.

**How an enzyme speeds up work.** Enzyme speed follows the Michaelis-Menten equation:

$$v = \frac{V_{\max}[S]}{K_m + [S]}$$

Take $V_{\max} = 100$ units and $K_m = 2$ mM.

| Substrate $[S]$ | Speed $v$ |
|---|---|
| 0.5 mM | $100 \times 0.5 / 2.5 = 20$ |
| 2 mM | $100 \times 2 / 4 = 50$ |
| 18 mM | $100 \times 18 / 20 = 90$ |

At low substrate, speed rises almost in proportion. At $[S] = K_m$, it is half of the maximum. At high substrate, the enzymes are all busy and speed levels off, like a queue at a shop with a fixed number of tills.

?? In the table, what happens to speed when there is a lot more substrate than the enzyme can handle?
- It keeps rising without limit.
- *It levels off near the maximum, because every enzyme molecule is already busy.
- It falls to zero.
- It becomes negative.
>> The speed approaches $V_{\max}$, set by how many enzyme molecules there are and how fast each works.

## 4
**Under the hood (specialist).**

**From sequence to function.** About 20,000 human genes code for proteins, but the number of different protein forms is much larger, because of alternative splicing and chemical modifications such as adding phosphate groups, sugars or fats after the chain is made. These changes switch proteins on and off, move them around the cell, or mark them for destruction.

**Binding and control.** A protein binds a partner with a dissociation constant $K_d$; smaller means tighter. Allostery means that binding at one site changes the shape and activity at another, as when oxygen binding to one haem in haemoglobin makes the next bind more easily. Some proteins have no fixed shape until they meet a partner (intrinsically disordered proteins), and these are common in signalling.

**How proteins are measured.**

- **X-ray crystallography and cryo-electron microscopy** give atomic structures.
- **Mass spectrometry** identifies and counts thousands of proteins in a sample (proteomics).
- **Enzyme assays** measure $V_{\max}$ and $K_m$.
- **Antibody-based tests** such as ELISA detect a particular protein in blood.

**Where AI meets it.** This is one of AI's clearest successes in biology. AlphaFold 2 (Jumper and colleagues, 2021) predicted structures of many proteins from their sequences with accuracy close to experiments, and AlphaFold 3 (Abramson and colleagues, 2024) extended this to complexes with other molecules ([[protein-folding]]). Protein language models, such as ESM (Rives and colleagues, 2021, and Lin and colleagues, 2023), treat amino-acid chains like text and learn patterns that help predict structure and the effect of mutations ([[language-model]], [[embedding]]). Design tools such as RFdiffusion (Watson and colleagues, 2023) create new proteins to order. The 2024 Nobel Prize in Chemistry went to Demis Hassabis and John Jumper, and to David Baker. The limit: predicting a shape is not the same as knowing a protein's job, how it moves, or how it behaves in a crowded cell.

?? What does a protein language model treat a protein as?
- A picture.
- *A sequence of symbols, like text, from which patterns are learned.
- A single number.
- A sound wave.
>> Amino-acid chains are sequences, so models built for text can learn from them.

## 5
**Open questions.**

**Shape is only part of it.** AlphaFold gives mostly static pictures. Proteins move, switch between forms, and work in groups. Predicting these changes, and the behaviour of disordered regions, is an active problem. Abramson and colleagues (2024) improved prediction of complexes, but accuracy on flexible and novel interactions varies.

**From sequence to function.** Researchers can predict many structures but still cannot reliably say what a new protein does, or how a small mutation changes it. Large experiments that measure the effect of thousands of mutations at once ("deep mutational scanning") provide training data for models.

**Designing new proteins.** Watson and colleagues (2023) showed that a diffusion model could design proteins that bind targets, build enzymes and make symmetric assemblies, many confirmed in the lab. How to design enzymes as fast as natural ones is still open.

**Folding in cells.** Levinthal pointed out in 1969 that a chain cannot find its fold by trying every shape, so folding must follow guided paths. Helper proteins called chaperones help in cells, and misfolding is linked to diseases such as Alzheimer's, though how much of the damage is caused by the misfolded proteins themselves is debated.

Open: predicting function and movement, designing enzymes, and understanding how thousands of proteins are organised in a living cell.

?? What was the 2024 Nobel Prize in Chemistry given for?
- Discovering insulin.
- *Computational protein design and protein structure prediction.
- Inventing the microscope.
- Sequencing the human genome.
>> Baker was recognised for protein design, and Hassabis and Jumper for AlphaFold.

@@ public-health
say: Clean water, sanitation, vaccines, good food and prevention often save more lives than treating people one by one, because they change the risks for a whole population.
mixup: Public health is not just a cheaper kind of medicine. It works on populations, not patients, so its biggest successes, such as a clean water supply, are often invisible: nobody notices the diseases that never happen.
real: In 1854 a cholera outbreak killed about 600 people in a few streets of Soho, London. The physician John Snow marked the deaths on a map and found them clustered around a water pump in Broad Street. He asked the local council to remove the pump handle. Snow also compared death rates by water company across London and showed that homes supplied from the Thames downstream of London's sewage had far more cholera, years before germs were accepted as the cause.

## 1
Imagine a village where children keep falling into a river. You could station a doctor at the bank to treat each one. Or you could build a fence. The fence is cheaper, it works while you are asleep, and nobody gets hurt.

**Public health** is about building the fence. Rather than treating one sick person at a time, it asks what is making many people sick and changes it: clean drinking water, sewers, safe food, vaccination, clean air, seatbelts, health education and screening.

This is why cities became much healthier once they built sewers. Germs from waste could no longer reach the drinking water, so diseases such as cholera and typhoid went away without anyone needing to be cured.

?? Why did cities become much healthier once they built sewers?
- Doctors learned new surgery.
- *Waste no longer mixed with drinking water, so water-borne diseases stopped spreading.
- People moved away.
- Sewers kill all germs in the body.
>> Preventing the spread cut disease for everyone at once.

## 2
**Public health** is the science and practice of preventing disease and promoting health in whole populations. Its tools include:

- **Sanitation and clean water**, and safe food.
- **Vaccination** and control of disease spread ([[pathogens]]).
- **Surveillance**: counting cases to spot outbreaks early.
- **Screening**: looking for disease before symptoms.
- **Health promotion and regulation**: tobacco rules, seatbelt laws, food standards, exercise and nutrition advice.

Health agencies track outbreaks, run screening and promote exercise and safer food, and data on whole populations guide their choices ([[epidemic-models]]).

**Why it matters.** Over the last two centuries, much of the gain in life expectancy has come from prevention: clean water, better food, vaccination and safer workplaces, more than from any single drug or operation.

**What it is not.** It is not the same as health care for individuals, and it is not only government: schools, employers and communities all take part.

**How to think about it.** Medicine asks, "why is this person ill?" Public health asks, "why is this group ill, and what could change for everybody?" The second question looks at causes upstream of the clinic: water, housing, income, air, habits. Because a small shift for everyone can prevent more cases than a big shift for a few, public health often looks small and works big.

?? What does public health ask that individual medicine usually does not?
- Which drug costs least.
- *Why a group of people is getting ill, and what change would help the whole population.
- How to perform surgery.
- Who the best doctor is.
>> It is concerned with population-level causes and prevention.

## 3
**Snow's table, worked by hand.** In 1854, Snow compared houses supplied by two water companies in the same streets. His figures for the first seven weeks of the epidemic:

| Water supplier | Houses | Deaths from cholera | Deaths per 10,000 houses |
|---|---|---|---|
| Southwark and Vauxhall (Thames, polluted) | 40,046 | 1,263 | 315 |
| Lambeth (moved intake upstream) | 26,107 | 98 | 37 |
| Rest of London | 256,423 | 1,422 | 55 |

Death rate for each: $1{,}263/40{,}046 \times 10{,}000 \approx 315$. The ratio between the two companies is $315/37 \approx 8.5$. Homes on the same streets, with the same neighbours and air, differed by a factor of more than eight depending on which company's pipe they were connected to. That pointed to water, not "bad air". (Snow's printed table gives 59 for the rest of London, but the division gives about 55.)

**The prevention paradox.** Geoffrey Rose pointed out that a small risk spread over many people can cause more cases than a large risk in a few. Suppose 10,000 people have a low risk of 1% each, and 100 have a high risk of 20%.

- Low-risk group: $10{,}000 \times 0.01 = 100$ cases.
- High-risk group: $100 \times 0.20 = 20$ cases.

Targeting only the high-risk group can prevent at most 20 cases. A small shift in the habits of everyone, such as a 10% cut in risk across the big group, prevents about 10 cases and costs little per person. This is why salt rules and clean air laws matter.

?? In the prevention-paradox example, where do most of the cases occur?
- In the high-risk group.
- *In the large, low-risk group, because it is so much bigger.
- Equally in both.
- In neither.
>> 100 cases from the many low-risk people against 20 from the few high-risk ones.

## 4
**Under the hood (specialist).**

**Measures.** Incidence is new cases per population per period; prevalence is the share currently affected; relative risk compares two groups. For infectious disease, the basic reproduction number $R_0$ is the average number of people one case infects in a fully susceptible group. Herd immunity needs a share of the group of at least

$$1 - \frac{1}{R_0}$$

With $R_0 = 15$ for measles, that is about 93%.

**Designs.** Natural experiments, like Snow's, compare groups exposed by chance. Cohort studies follow people over time, such as the Framingham heart study. Randomised trials work for vaccines and for some community changes. For things like sanitation, evidence comes from data over time and place. Cutler and Miller (2005) studied US cities in the early twentieth century and estimated that clean water explained nearly half of the fall in total mortality and about three quarters of the fall in infant mortality.

**Surveillance.** Systems collect reports from clinics and laboratories, test wastewater for viruses, and watch for unusual clusters.

**Screening trade-offs.** A test that is 90% sensitive and 90% specific, used for a condition affecting 1 in 100, finds 9 of every 10 cases, but of every 108 positives, about 99 are false: so most positives are wrong. Screening must be judged on harms as well as benefits.

**Where AI meets it.** Machine learning helps spot outbreaks from news and travel data, forecast cases ([[epidemic-models]]), and read screening images ([[medical-imaging]]). A canary: Google Flu Trends, which estimated flu from searches, overestimated the peak in 2012 to 2013, as Lazer and colleagues (2014, Science) explained, because search habits changed and the model chased patterns that were not stable ([[bias-in-samples]]). The lesson is that predictions made without a clear link to causes can quietly fail.

?? Why can a screening test with 90% sensitivity and 90% specificity still give mostly false positives?
- Because the test is badly made.
- *When the condition is rare, the small share of healthy people wrongly flagged outnumbers the true cases found.
- Because positives are always wrong.
- Because it detects too few cases.
>> About 9 true positives against about 99 false ones among 1,000 people tested.

## 5
**Open questions.**

**Do upstream changes work?** Rose (1985) argued that shifting a whole population's risk is the main route to prevention, while Marmot and colleagues, from the Whitehall studies of British civil servants (first reported in 1978), showed a steady gradient of health with job grade, suggesting social position itself shapes health. How much of this is causal, and which policies change it, are active research questions.

**Social and commercial determinants.** The effects of income, housing, education and industries selling tobacco, alcohol or ultra-processed food on health are well studied, but how best to regulate them is argued on political as well as scientific grounds, and the evidence for specific measures varies.

**Data and prediction.** Lazer and colleagues (2014) showed how big-data tools can mislead. Combining real-time data (wastewater, mobile data) with careful causal thinking is an open aim, with privacy to be protected.

**New threats.** Antimicrobial resistance, climate change, ageing populations and the next pandemic strain systems built for older problems. Whether trust and funding can be sustained between crises is a question of politics as much as science.

Open: which population-level changes work best and fairest, and how to use data in time without losing privacy or trust.

?? What did Lazer and colleagues (2014) conclude about Google Flu Trends?
- It was perfectly accurate.
- *It overestimated flu because it relied on search patterns that shifted, without a stable link to actual illness.
- It was never used.
- It predicted every pandemic.
>> Predictions based on unstable correlations can drift without anyone noticing.

@@ punnett
say: A Punnett square lists every way two parents' gene versions can combine, so you can read off the chance of each result in their children.
mixup: A 1-in-4 chance does not mean exactly one in every four children. Each child is a fresh draw, so two carrier parents can have four unaffected children, or two affected ones, by chance.
real: In the 1860s Gregor Mendel counted the offspring of pea plants. In one cross, the second generation had 705 plants with purple flowers and 224 with white, a ratio of about 3.15 to 1. His paper (1866) explained such ratios with inherited "factors", now called genes. The square was invented later: Reginald Punnett, a Cambridge geneticist, drew it as a teaching device in the early 1900s.

## 1
Imagine each parent holds two coins. One coin is heads (a gene version for brown eyes) and one is tails (a version for blue). Each parent hands over one coin at random to each child. What could a child end up with? Heads and heads, heads and tails, tails and heads, or tails and tails.

Draw a small table with one parent's coins across the top and the other's down the side. Fill each box with the pair that results. Four boxes, four equally likely outcomes. Count the boxes and you can read off the odds.

That table is a **Punnett square**. It is a way of listing, fairly and completely, what a child could inherit, so you can say how likely each result is.

?? What does a Punnett square show?
- Which parent a child will look like.
- *All the possible gene combinations from two parents, each equally likely, so you can read off the chances.
- How many children a couple will have.
- The exact genes of a child.
>> Each box is one equally likely combination of the gametes.

## 2
A **Punnett square** is a grid for working out the chances of each combination of gene versions (alleles) in children, from the parents' genes.

**How to use it.**

1. Write each parent's two alleles, such as $A$ and $a$.
2. Put one parent's possible gametes (sex cells) along the top, the other's down the side. Each parent passes on one allele ([[meiosis]]).
3. Fill each box with the pair of alleles that meets.
4. Count: the share of boxes with a given pair is its chance.

**Dominance.** If the capital letter $A$ is dominant, both $AA$ and $Aa$ show the dominant trait, and only $aa$ shows the recessive one ([[dominance]]).

**Why it matters.** Breeders and genetic counsellors use the same chance-based reasoning to estimate what offspring may inherit. A couple who both carry one copy of a recessive condition such as cystic fibrosis can find out that each child has a 1 in 4 chance of being affected.

**What it is not.** It works for single genes with clear dominance ([[inheritance]]). It does not describe height or skin colour, which involve many genes ([[polygenic]]).

**How to think about it.** The square is just a tidy way of doing probability ([[probability]]). Each parent's contribution is an independent random draw, and the chance of a pair is the product of the chances of its parts.

?? Two carriers, $Aa \times Aa$, have a child. What is the chance the child is $aa$?
- 1 in 2
- 3 in 4
- *1 in 4
- 0
>> One box of the four, where both parents pass on $a$, gives $aa$.

## 3
**A single-gene cross.** $Aa \times Aa$:

| | A | a |
|---|---|---|
| **A** | AA | Aa |
| **a** | Aa | aa |

Genotypes: 1 $AA$ : 2 $Aa$ : 1 $aa$. If $A$ is dominant, appearance is 3 dominant : 1 recessive. That is Mendel's 3:1.

**Using the rule instead of the grid.** The chance of $aa$ is $\frac12 \times \frac12 = \frac14$. The chance of $Aa$ is $\frac12 \times \frac12 + \frac12 \times \frac12 = \frac12$, because it can happen in two ways.

**A realistic case.** About 1 in 25 people of European ancestry carry a cystic fibrosis variant. If one parent is a known carrier and the other has not been tested:

$$P(\text{affected child}) = \underbrace{\tfrac{1}{25}}_{\text{partner carries}} \times \underbrace{\tfrac14}_{\text{both pass it on}} = \tfrac{1}{100}$$

If the partner is tested and found not to carry the common variants, the chance falls but is not zero, since the test does not cover every rare variant.

**Two genes at once** ($AaBb \times AaBb$, genes on different chromosomes): 16 boxes. Counting phenotypes gives 9 with both dominant traits, 3 with the first only, 3 with the second only, and 1 with neither: **9 : 3 : 3 : 1**. The same answer comes from multiplying: each gene gives 3 : 1, so $\frac34 \times \frac34 = \frac{9}{16}$ for both dominant.

?? A child of two $Aa$ parents shows the dominant trait. What is the chance it carries one recessive copy ($Aa$)?
- 1 in 4
- 1 in 2
- *2 in 3
- 3 in 4
>> Among the three dominant-looking boxes ($AA$, $Aa$, $Aa$), two are $Aa$.

## 4
**Under the hood (specialist).**

**Testing a ratio.** Real data never match exactly. Mendel's 705 : 224 in 929 plants gives expected counts $696.75$ and $232.25$ for a 3:1 ratio. The chi-square statistic is

$$\chi^2 = \sum \frac{(O - E)^2}{E} = \frac{8.25^2}{696.75} + \frac{8.25^2}{232.25} \approx 0.098 + 0.293 = 0.39$$

With one degree of freedom, the p-value is about 0.53, so the data fit 3 : 1 comfortably.

```python
from itertools import product
def cross(p1, p2):
    kids = [''.join(sorted(a + b)) for a, b in product(p1, p2)]
    return {g: kids.count(g) / len(kids) for g in set(kids)}
print(cross("Aa", "Aa"))   # AA 0.25, Aa 0.5, aa 0.25
```

**When the simple square fails.**

- **Linked genes** on the same chromosome do not assort independently; crossing-over shuffles them by amounts that give map distances.
- **Sex-linked genes**, such as red-green colour blindness on the X chromosome, give different ratios in sons and daughters.
- **Incomplete dominance and co-dominance**: heterozygotes look intermediate or show both, as in blood group AB.
- **Penetrance and expressivity**: some people with a gene never show the trait, or show it mildly.
- **Population level**: Hardy-Weinberg gives genotype shares as $p^2 : 2pq : q^2$ for allele frequencies $p$ and $q$.

**Trade-offs.** The square is exact only when alleles are equally likely to be passed on, and when the parents' genotypes are known.

?? What does Hardy-Weinberg let you do that a single Punnett square does not?
- Predict a single child.
- *Work out the expected shares of genotypes across a whole population from allele frequencies.
- Draw 16 boxes.
- Remove chance.
>> It scales the same product rules up from one family to a population.

## 5
**Open questions.**

**Was Mendel's data too good?** Fisher (1936) analysed Mendel's counts and found them closer to the expected ratios than chance would usually allow, which suggested some unconscious bias or selective reporting by someone. Later studies (for example Franklin and colleagues, 2008) argued that the data can be explained without deliberate fraud, by Mendel's experimental design and stopping rules, and the discussion shows how careful statistics can test a scientific record.

**Beyond simple rules.** Many traits involve environment, many genes, and effects that do not follow Mendel. Cases of mosaicism, mitochondrial inheritance and epigenetic marks passed between generations add complexity ([[genetic-variation]]).

**Probabilities in practice.** Counselling often needs updating with Bayes' rule: each unaffected son of a woman who might carry an X-linked condition lowers her chance of being a carrier ([[bayes]]).

**Choosing embryos.** Selecting among embryos by polygenic scores raises issues of accuracy and ethics. Karavani and colleagues (2019) estimated modest expected gains for traits like height, since embryos from the same parents differ less than random people. Whether and how such selection should be used is a matter on which societies and ethicists disagree.

Open: how to extend simple chance-based reasoning to traits shaped by many genes and surroundings, and how to communicate small risks fairly.

?? What did Fisher (1936) notice about Mendel's pea data?
- It was wildly inconsistent.
- *It was closer to the expected ratios than chance would normally give.
- It was based on mice.
- It disproved dominance.
>> Real counts scatter around the expected ratio, and Mendel's scattered less than expected.

@@ reproduction-development
say: A fertilised egg divides again and again, and its cells take on different jobs, guided by chemical signals, until they form a body with organs and limbs in the right places.
mixup: An embryo is not a tiny adult that simply gets bigger. It starts as a ball of similar cells and builds its shape step by step, with each stage depending on signals from the stage before.
real: In 1924 Hilde Mangold, working in Hans Spemann's laboratory in Freiburg, took a small patch of tissue from one newt embryo and grafted it onto another. The host grew a second, partial body axis, with a second spinal cord and head-like parts. The patch, called the organiser, showed that some cells send signals that tell their neighbours what to become. Spemann received the 1935 Nobel Prize for this line of work; Mangold died in an accident in 1924, so she never saw its impact.

## 1
A cake and a baby both start from something simple. But a cake needs a baker, and a baby does not. How can a single cell build a heart, eyes and hands in the right places?

It begins with a fertilised egg, one cell. That cell divides into two, then four, then eight, a little ball of cells that all look alike. Soon, they start to differ. Chemical signals spread from one end of the ball to the other, stronger in some places than others. A cell reads how strong the signal is where it is sitting, and uses it to decide: "I am near the head, so I will become part of the brain", or "I am here, so I will become a toe".

Over weeks and months the signals repeat at smaller and smaller scales, until the body has organs and limbs in the right places.

?? How can one cell become a whole person?
- A tiny person is hidden inside the egg.
- *The cell divides, and neighbouring cells use chemical signals to decide which jobs to take.
- Each new cell picks a job at random.
- The mother's body assembles the baby piece by piece.
>> Division gives many cells, and signals tell each one where it is and what to become.

## 2
**Reproduction** is how organisms make new ones. In people, a sperm cell joins an egg cell (fertilisation), each carrying half the genes, made by a special division ([[meiosis]]). The result is a single cell with a full set.

**Development** is the process by which this cell becomes a body.

1. **Cleavage**: rapid cell divisions form a hollow ball of cells ([[cell-division]]).
2. **Gastrulation**: the ball folds into three layers: outer (becomes skin and nerves), middle (muscle, bone, heart) and inner (gut and lungs).
3. **Organ formation**: layers fold and bud into organs; the nervous system begins as a groove that rolls into a tube ([[neural-development]]).
4. **Growth and maturing**: organs enlarge and start to work.

**Differentiation.** Cells all carry the same DNA but switch different genes on, so they take on different jobs ([[stem-cells]], [[gene-regulation]]).

**Why it matters.** Antenatal scans, fertility treatments and studies of birth defects all rest on how a body develops. Many birth defects arise because a stage was disturbed at the wrong time.

**What it is not.** It is not preformation: the shape is built, not unpacked.

**How to think about it.** Development is a program run by cells reading local information. Chemical gradients tell a cell where it is, genes tell it what to do with that, and the neighbours answer back. Order grows out of simple local rules.

?? Why do cells with the same DNA end up as different cell types?
- They lose the genes they do not need.
- *They switch different sets of genes on and off, guided by signals.
- They receive different DNA from the mother.
- Cells are all the same.
>> Differentiation is about which genes are active, not which genes are present.

## 3
**How many divisions to make a person?** An adult has about $3.7 \times 10^{13}$ cells (Bianconi and colleagues, 2013). If every cell divided in step, the number after $n$ rounds is $2^n$. Solving $2^n = 3.7 \times 10^{13}$ gives $n = \log_2(3.7 \times 10^{13}) \approx 45$.

| Rounds | Cells |
|---|---|
| 1 | 2 |
| 10 | 1,024 |
| 20 | about a million |
| 30 | about a billion |
| 45 | about 35 trillion |

So in principle 45 rounds are enough. In reality, divisions are not in step, many cells die, and cells keep being replaced through life.

**A signal that sets positions: the French flag.** Lewis Wolpert (1969) imagined a chemical source at one end of a row of cells, whose concentration falls with distance:

$$C(x) = C_0\,e^{-x/\lambda}$$

Take $C_0 = 1$, decay length $\lambda = 100\ \mu\text{m}$, and cell rules: above 0.5 become "blue", between 0.2 and 0.5 become "white", below 0.2 become "red".

- Blue/white boundary: $x = \lambda \ln(1/0.5) \approx 69\ \mu\text{m}$.
- White/red boundary: $x = \lambda \ln(1/0.2) \approx 161\ \mu\text{m}$.

So three zones appear from one gradient and two thresholds. Move the source's strength, and the borders shift.

?? In the French flag model, what sets where a boundary appears?
- A cell's age.
- *The distance at which the signal falls to a threshold concentration.
- A random choice.
- The size of the source only.
>> Cells compare the local concentration with a threshold, so boundaries sit where the signal crosses it.

## 4
**Under the hood (specialist).**

**Real gradients.** In the fruit fly, the protein Bicoid forms a gradient from the head end of the egg, and switches on different genes at different concentrations (Driever and Nüsslein-Volhard, 1988). In vertebrates, signals such as Sonic hedgehog, retinoic acid and the BMP and Wnt families pattern the spinal cord, the limbs and the head. Mangold and Spemann's organiser acts through such signals.

**Body plan genes.** Hox genes, discovered in fruit flies by Edward Lewis and others, are arranged along the chromosome in the same order as the body regions they influence, and are conserved from flies to humans. Mutations can turn one body part into another.

**Other mechanisms.** Reaction-diffusion systems, proposed by Alan Turing (1952), can make spots and stripes from interacting chemicals. Lateral inhibition through Notch signalling picks isolated cells from a group. A "clock and wavefront" mechanism cuts the back into repeating segments, the somites.

**How it is studied.** Genetic mutants in flies, zebrafish and mice; live imaging with fluorescent proteins; single-cell RNA sequencing to catalogue every cell type in an embryo; grafts like Mangold's; growing organoids from stem cells (Yamanaka's 2006 discovery that adult cells can be reprogrammed to stem cells made this widely possible).

**Where AI meets it.** Single-cell sequencing yields tables of thousands of genes for millions of cells, and machine learning is used to cluster them, reconstruct developmental paths and compress each cell into a short vector ([[embedding]], [[sparse-autoencoders]] is a distant relative of such compression). Turing's reaction-diffusion patterns are used as models and as art. Waddington's picture of a cell as a ball rolling into valleys is often compared to the surface a network is trained on, but the match is loose: a cell's fate is set by chemistry, not by gradient descent.

?? What is the role of Hox genes?
- They make the cell wall.
- *They help set which structures form along the head-to-tail axis, with mutations turning one part into another.
- They only matter in plants.
- They control height alone.
>> Hox genes act like labels that tell each region of the body what to become.

## 5
**Open questions.**

**Scale and precision.** Embryos produce reliable patterns despite noise in gene activity and differences in size. How gradients are read accurately and scale with embryo size is still researched (see Briscoe and Small, 2015, on morphogen rules).

**Embryo models.** Moris and colleagues (2020, Nature) grew gastruloids from stem cells that form an axis and some organs' precursors. Several groups in 2021 reported "blastoids" and other human embryo models from stem cells. These raise a debated ethical question: how closely such models resemble an embryo and what rules should govern them. The long-standing 14-day limit on growing human embryos in the lab was relaxed from a fixed rule to case-by-case review in the 2021 guidelines of the International Society for Stem Cell Research, and views differ about whether that is right.

**Early losses.** A large share of fertilised eggs do not lead to a birth, and many early embryos have chromosome errors. Why some are tolerated, and how to improve fertility treatment safely, are open.

**Linking genes to form.** We can list genes and cell types, but turning them into predictive models of shape, including how the heart loops or the brain folds, is an unsolved challenge, mixing biology, physics and computing.

Open: how a few signals produce exact form, how to model it, and how to treat human embryo research responsibly.

?? What did Mangold and Spemann's organiser experiment show?
- That embryos cannot be moved.
- *That a small group of cells can signal neighbours to form a second body axis.
- That all cells are identical.
- That fertilisation is unnecessary.
>> Grafting the organiser onto a host embryo induced a new body axis, revealing cell-to-cell signals.

@@ respiration
say: Cells break down sugar with oxygen, in steps, to release energy stored as ATP, giving off carbon dioxide and water.
mixup: Respiration is not breathing. Breathing is moving air in and out of the lungs; cell respiration is the chemistry in every cell, which breathing supplies with oxygen and cleans of carbon dioxide.
real: In 1782 to 1783 the chemists Antoine Lavoisier and Pierre-Simon Laplace placed a guinea pig in an ice calorimeter, a chamber packed with ice, and measured how much ice the animal's heat melted over ten hours. They compared it with the heat from burning charcoal that gave off the same amount of carbon dioxide, and found them close. It was strong evidence that respiration is a slow form of burning.

## 1
Light a candle and put a jar over it. The flame uses up something from the air, and goes out. A mouse in a closed jar runs into trouble in just the same way.

Your body also "burns" fuel, but gently, in tiny steps and without a flame. The fuel is sugar from your food. The thing from the air is oxygen. The heat and movement come from energy released as the sugar is broken down, and carbon dioxide and water are the left-overs.

This slow, stepwise burning happens inside every cell, mainly in tiny structures called mitochondria. The energy it releases is caught in a small chemical that cells use like batteries and spend wherever work is needed.

That is **cell respiration**. It is why we breathe in oxygen, and where it goes: into the last step of the chain that harvests energy from food.

?? Why do we breathe in oxygen and where does it go?
- It is stored in the lungs as a gas.
- *Cells use it to release energy from sugar, and it ends up in water.
- It turns into carbon dioxide directly.
- It is only needed for bones.
>> Oxygen is the final acceptor at the end of the energy-harvesting chain, and is turned into water.

## 2
**Cell respiration** is the set of reactions by which cells break down food molecules, mainly glucose, to make ATP, the cell's usable energy currency ([[atp]]). With oxygen present, the overall equation is

$$\text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2 \;\rightarrow\; 6\,\text{CO}_2 + 6\,\text{H}_2\text{O} + \text{energy}$$

It has three main stages.

1. **Glycolysis**: in the fluid of the cell, glucose is split into two smaller molecules (pyruvate), with a small gain of ATP. It does not need oxygen.
2. **Krebs cycle**: in the mitochondria ([[organelles]]), the fragments are broken down further, releasing CO₂ and loading carriers with electrons.
3. **Electron transport chain**: the carriers pass electrons along a series of proteins in the mitochondrial membrane to oxygen, forming water. The energy released pumps protons and drives most ATP production.

**Why it matters.** Athletes, doctors measuring oxygen use and gardeners composting all meet cell respiration in daily life. Oxygen is carried round the body by the lungs and blood just to supply it ([[breathing-circulation]]).

**What it is not.** It is not the reverse of photosynthesis in a literal sense, though the equations look like mirrors ([[photosynthesis]]).

**How to think about it.** A cell cannot burn sugar in one go, because the energy would be lost as heat. Respiration cuts the fall into many small steps, each catching a little energy in a form the cell can use. Without oxygen, cells fall back on a poorer deal ([[fermentation]]).

?? In which stage is most of the ATP made?
- Glycolysis.
- The Krebs cycle.
- *The electron transport chain.
- Digestion.
>> The chain's energy pumps protons, and the flow back through ATP synthase makes most of the ATP.

## 3
**The ATP balance sheet.** Per glucose molecule:

| Stage | ATP made directly | NADH | FADH₂ |
|---|---|---|---|
| Glycolysis | 2 | 2 | 0 |
| Pyruvate to acetyl-CoA | 0 | 2 | 0 |
| Krebs cycle | 2 | 6 | 2 |
| Total | 4 (net 2 in glycolysis) | 10 | 2 |

Each NADH feeds the chain and yields about 2.5 ATP; each FADH₂ about 1.5.

$$\text{ATP} \approx 4 + 10 \times 2.5 + 2 \times 1.5 = 32$$

Older textbooks say 36 to 38; the current estimate is about 30 to 32. Without oxygen, glycolysis alone gives only 2 ATP per glucose, which is why the oxygen-using route is some 16 times richer.

**How efficient?** Burning glucose releases about 2,870 kJ per mole. Under standard conditions, an ATP is worth about 30.5 kJ per mole:

$$\frac{32 \times 30.5}{2870} \approx 0.34$$

About a third. Under real cell conditions the energy of ATP is higher, 50 kJ per mole or more, so the real figure is higher. The rest leaves as heat, which keeps you warm.

**Measuring it.** Because respiration uses oxygen, you can measure it by how fast a sealed jar of germinating peas takes up oxygen, with the carbon dioxide absorbed by soda lime.

?? In the balance sheet, where does most of the ATP come from?
- Glycolysis.
- *The NADH and FADH₂ carriers feeding the electron transport chain.
- The Krebs cycle directly.
- Breathing.
>> About 28 of the 32 ATP come from the chain, fed by 10 NADH and 2 FADH₂.

## 4
**Under the hood (specialist).**

**Chemiosmosis.** Peter Mitchell proposed in 1961 that the electron transport chain pumps protons across the inner mitochondrial membrane, creating a gradient, and that ATP synthase uses the flow of protons back as a turbine. The membrane potential is about 150 to 200 millivolts across a membrane only a few nanometres thick. ATP synthase turns like a rotary motor, which Noji and colleagues (1997) watched directly under the microscope. Mitchell received the 1978 Nobel Prize in Chemistry.

**Control.** Cells match ATP production to demand through the ratio of ADP to ATP, so resting cells burn slowly and working muscle fast. Some tissues deliberately waste the gradient as heat using uncoupling proteins, as in brown fat. Poisons act at specific steps: cyanide blocks the last enzyme of the chain, which is why it is so quick.

**Whole-body numbers.**

- Resting oxygen use is about 3.5 ml per kg per minute, defined as 1 MET.
- Elite endurance athletes reach above 80 ml per kg per minute (VO₂ max).
- A person turns over roughly their own body weight in ATP each day, recycling a small stock.
- The brain, about 2% of body weight, uses around a fifth of resting energy.
- Respiratory quotient, CO₂ made over O₂ used, is about 1.0 for carbohydrate and about 0.7 for fat.

**Methods.** Respirometry measures oxygen and CO₂ in breath; high-resolution respirometers and extracellular flux analysers measure oxygen use in cells; cryo-electron microscopy has resolved the large protein complexes of the chain in atomic detail.

**Failure modes.** Mitochondrial diseases, from mutations in mitochondrial or nuclear genes, hit tissues with high energy demand: muscle, brain, heart.

?? Why do fats give a lower respiratory quotient than carbohydrates?
- Fat contains no carbon.
- *Fat is richer in hydrogen and poorer in oxygen, so more oxygen is needed per CO₂ produced.
- Fat cannot be burned.
- Fat is burned without oxygen.
>> Burning fat uses about 1.4 oxygen molecules per CO₂ released, compared with 1 for sugar.

## 5
**Open questions.**

**Why do cancer cells ferment?** Otto Warburg observed in the 1920s that many tumours take up lots of glucose and make lactate even when oxygen is present. Why they do so, whether it supports fast growth by supplying building blocks, or reflects damaged mitochondria, has been argued ever since, and the answer seems to differ between tumours.

**How is the chain organised?** The large protein complexes of the chain can assemble into "supercomplexes". Whether this speeds electron flow, reduces damaging by-products or only stabilises structure remains debated. Cryo-electron microscopy has revealed their architecture but not yet settled their purpose.

**Efficiency and slippage.** Some protons leak back across the membrane without making ATP, wasting energy. How much of the leak is regulated, and what it does to ageing and body weight, are unclear.

**Mitochondria and ageing.** Damage to mitochondrial DNA builds up with age, but whether it drives ageing or is a result of it is unresolved. Treating mitochondrial disease is also hard: therapies exist for a few conditions only.

**Origin.** Respiration with oxygen is thought to have spread after oxygen rose in the atmosphere. Mitochondria descend from bacteria, and when in the history of complex cells they joined is a key open question in evolution.

Open: the purpose of supercomplexes, the meaning of the Warburg effect, and the role of mitochondrial damage in ageing.

?? What did Mitchell propose in 1961?
- That oxygen is not needed.
- *That a proton gradient across a membrane powers ATP production.
- That sugar is burned in one step.
- That mitochondria have no membrane.
>> Mitchell's chemiosmotic idea explained how the electron transport chain links to ATP synthase.

@@ retina
say: The retina is the light-sensing layer at the back of the eye, with rods for dim light and cones for colour, and its cells already begin sorting the picture before any signal reaches the brain.
mixup: The eye is not a camera that sends a finished photograph to the brain. The retina already filters and compares light, boosting edges and changes, and sends the brain a heavily processed summary.
real: In 1942 Selig Hecht, Simon Shlaer and Maurice Pirenne at Columbia University tested how little light a person can see. People sat in total darkness for about half an hour, then were shown brief faint flashes. The flashes needed only about 50 to 150 photons at the eye, and after losses on the way, perhaps five to fourteen photons were absorbed by rods. Human vision is close to the physical limit of light detection.

## 1
Walk from a bright street into a dark cinema. At first you see nothing. After a few minutes shapes appear, but without colour. Step back into the sun and colours return.

At the back of each eye is a thin layer of light-sensitive cells called the **retina**. It holds two main kinds. **Rods** are very sensitive and work in dim light, but give only shades of grey. **Cones** need more light, and come in three types that respond best to red, green or blue light, which lets you see colour.

When the light drops, the cones stop working and the rods take over, which is why a dim room looks grey. In the middle of your gaze, where you read and see detail, cones are packed tightly. Out at the sides there are more rods, which is why you notice movement and faint things there.

The retina is also more than a screen. Layers of cells in front of the rods and cones begin to compare neighbouring points of light, before anything is sent along the optic nerve.

?? Why can you see in a dim room but lose colour when the light drops?
- Colour is not real.
- *Cones need more light and give colour, while rods work in dim light and see only shades of grey.
- Rods detect colour best.
- The lens turns grey.
>> In dim light only the rods respond, and they cannot tell colours apart.

## 2
The **retina** is the layer of tissue lining the back of the eye ([[eye]]). Light passes through the cornea and lens, is focused on the retina, and is turned into electrical signals.

**Cells of the retina.**

- **Photoreceptors**: about 120 million rods and 6 million cones in each eye.
- **Bipolar cells and horizontal cells**: pass and compare signals from nearby receptors.
- **Amacrine cells**: shape the signal further, including sensing motion.
- **Ganglion cells**: about a million in each eye; their fibres form the optic nerve to the brain.

These are all neurons or close relatives ([[living-neuron]]), and the retina is an outgrowth of the brain.

**Three cone types** respond best near red (about 564 nm), green (about 534 nm) and blue (about 420 nm) light; rods peak near 498 nm. The brain compares the three cone signals to work out colour ([[colour-vision]]). Rods contain one pigment, so they cannot compare, and give no colour.

**Why it matters.** Scans of the retina help doctors spot eye disease and signs of conditions elsewhere in the body, such as diabetes and high blood pressure, because the retina lets doctors see blood vessels and nerve tissue directly.

**What it is not.** It is not the whole of seeing. Much of what you perceive is built later by the brain.

**How to think about it.** Think of the retina as a first-stage image processor. It adapts to a huge range of brightness, squeezes 126 million receptors into a million output fibres, and chooses to report contrast and change.

?? Why do rods give no colour?
- They are too small.
- *They contain a single pigment, so there is nothing to compare between types.
- They are blind.
- They face the wrong way.
>> Colour needs comparing signals from receptors tuned to different wavelengths.

## 3
**Edges from comparison.** Many retinal ganglion cells have a "centre-surround" receptive field: light in the centre excites them, light in the ring around inhibits them (Kuffler, 1953). Take a row of brightness values and a cell that adds the centre and subtracts half of each neighbour:

weights: $(-0.5,\ +1,\ -0.5)$.

Brightness across a row: 1 1 1 1 0 0 0 0 (a bright half beside a dark half).

| Position | Neighbours and centre | Output |
|---|---|---|
| inside the bright part | $-0.5(1) + 1(1) - 0.5(1)$ | 0 |
| last bright pixel | $-0.5(1) + 1(1) - 0.5(0)$ | +0.5 |
| first dark pixel | $-0.5(1) + 1(0) - 0.5(0)$ | −0.5 |
| inside the dark part | $0$ | 0 |

The even areas give zero, and only the edge produces output, a positive value just on the bright side and a negative one just on the dark side. The cell reports where things change, not how bright everything is. This also explains why a grey square looks lighter against a dark background.

**Rods and cones in numbers.** 120 million rods and 6 million cones is a 20 to 1 ratio. Yet the central fovea has only cones and no rods, so a faint star can vanish when you look straight at it and appear when you look slightly to one side.

**Light and dark adaptation.** Cones adapt in a few minutes; rods take about 20 to 30 minutes in the dark to reach full sensitivity, the time you needed in the cinema.

?? In the worked example, what does the cell report?
- The average brightness.
- *Where brightness changes, an edge, rather than the even areas.
- The colour.
- Nothing.
>> Even areas cancel to zero, and only the border gives a signal.

## 4
**Under the hood (specialist).**

**Phototransduction.** A rod's pigment rhodopsin contains a molecule, 11-cis-retinal, that flips to all-trans when it absorbs a photon. This activates a G-protein (transducin) and then an enzyme that breaks down cGMP. With less cGMP, ion channels close and the cell hyperpolarises: a rod is switched off by light, and releases less transmitter. One photon can activate hundreds of transducin molecules, giving huge amplification, so a single photon produces a measurable electrical signal. Cones use similar machinery with faster recovery.

**Circuits.** Bipolar cells come in ON and OFF types, which respond to light increments and decrements. More than twenty types of ganglion cell send different features to the brain, such as edges, motion direction or colour contrast. Some ganglion cells contain melanopsin and signal overall brightness to set the body clock (Berson, Dunn and Takao, 2002, Science).

**Design quirks.** The retina is "inverted": light passes through layers of cells before reaching the receptors, and the optic nerve leaves through a gap that creates the blind spot. Optical coherence tomography (OCT) gives cross-sections of the retina at micrometre resolution.

**Where AI meets it.** The idea behind convolutional networks came partly from the visual system. Hubel and Wiesel (1962) found cells in the cat's visual cortex that respond to oriented edges in a small patch, and Fukushima's Neocognitron (1980) was an early network built on that picture, leading to modern [[convolution]] networks ([[cnn-architectures]], [[receptive-field]], [[vision-basics]]). The centre-surround cell above is an edge detector like those learned in a network's first layer. Researchers have also fitted convolutional networks to recordings from retinal ganglion cells, and found they predict responses to natural scenes better than older models (McIntosh and colleagues, 2016). The match is loose: real retinas adapt over time, use many cell types and feedback, and are not trained by backpropagation. In the clinic, Gulshan and colleagues (2016, JAMA) trained a deep network to spot diabetic eye disease from retinal photographs, and in 2018 the US regulator authorised IDx-DR, the first AI system cleared to give a screening result without a doctor reading the image ([[medical-imaging]]).

?? What makes a single photon detectable by a rod?
- The photon passes through unchanged.
- *Each photon-activated pigment triggers a cascade that amplifies the signal hundreds of times.
- Rods store light.
- Rods fire without any light.
>> The G-protein cascade gives huge amplification from one flipped pigment molecule.

## 5
**Open questions.**

**What does each ganglion cell type do?** More than twenty types are catalogued, with many still poorly understood. Single-cell sequencing has produced catalogues of retinal cell types, and linking each to a visual job and to a pathway in the brain is unfinished.

**Restoring sight.** Several approaches have reached patients. Voretigene (Luxturna) was approved in the United States in 2017 as a gene therapy for inherited blindness caused by faults in the RPE65 gene. Retinal implants such as Argus II gave users crude light perception, though the maker ended support, which raised questions about long-term care for implanted devices. Sahel and colleagues (2021, Nature Medicine) reported partial recovery of visual function in a blind patient using optogenetics, in which light-sensitive proteins are added to surviving cells, together with goggles that translate the scene into the light the cells can read.

**Regeneration.** Fish repair a damaged retina using support cells called Müller glia. Human retinas do not. Coaxing human cells to do the same is a long-term goal.

**Common diseases.** Why the macula degenerates with age, how to slow myopia (short-sightedness) in children, and why some retinas lose rods first and cones later are still active areas.

**Retina as a window.** Poplin and colleagues (2018, Nature Biomedical Engineering) showed that deep networks could estimate cardiovascular risk factors from retinal photographs. How far such predictions are reliable across populations and cameras remains to be tested ([[data-bias]]).

Open: how the retina's circuits code the world efficiently, how to repair or replace them, and how far retinal scans can reveal the health of the whole body.

?? What did Hubel and Wiesel (1962) find in the cat's visual cortex?
- Cells that respond only to colour.
- *Cells that respond to oriented edges in a small patch, inspiring later image-recognition networks.
- Cells that never fire.
- Cells that detect sound.
>> Their edge-detecting cells helped inspire layered networks that detect simple features first.
