@@ zoonoses-one-health
say: Most new human infections began in animals, so the health of people, animals and their shared environment has to be watched together.
mixup: A zoonosis is not just "catching something from a pet". It is any infection that can pass between animals and people, by bites, food, insects, water or the air, and most of the time the animal source is a wild or farmed animal that never looks ill.
real: In 1997, in Hong Kong, 18 people were infected with the bird flu virus H5N1 and six died. It was the first time this virus was known to cause serious illness in people. The authorities culled the poultry across the territory, over a million birds, and no further human cases followed for several years. It showed that a virus circulating quietly in farmed birds could reach people.

## 1
Picture a bridge with a lock on it. On one side is a huge crowd of germs living happily in animals: bats, pigs, chickens, rodents, cattle. On the other side are people. Nearly all the time the lock holds. A bat virus meets a bat, a chicken virus meets a chicken, and nothing reaches us.

Now and then the lock slips. A farmer handles a sick animal. A market sells wild animals crowded in cages. A forest is cleared, and animals and people begin to share a smaller patch. A germ crosses the bridge, and for a short time it is loose in a new kind of host.

Most crossings go nowhere. The germ cannot spread from person to person and the story ends. A few cross and then spread, and those are the ones that make the news.

This is why doctors, vets and farmers now talk to each other. A sick flock, a sick herd and a sick person can all be the same story told in three places. Infections that pass between animals and people are called **zoonoses**, and the habit of studying human, animal and environmental health together is called **One Health**.

?? Why do vets, farmers and doctors work together on new infections?
- Because animals and people never get ill from the same thing.
- *Because many human infections come from animals, so signs in animals can warn of risk to people.
- Because vets are trained to treat people.
- Because farm animals cannot be given medicines.
>> A germ that crosses from an animal to a person can be seen first in the animals, so each group sees part of one picture.

## 2
A **zoonosis** (plural zoonoses) is an infection that passes between vertebrate animals and humans. The germ may be a [[viruses|virus]], a bacterium, a parasite or a fungus, so a zoonosis is not a type of germ; it is a route a [[pathogens|pathogen]] can take.

**How big is the problem?** Two well-known surveys give the scale. A 2001 survey of 1,415 species known to infect humans found that about 61% were zoonotic. A 2008 analysis of emerging infectious disease events from 1940 to 2004 found that about 60% were zoonoses, and that roughly seven in ten of those had a wild animal origin. New infections are, mostly, old infections of animals.

**Where you meet it.** Rabies, bird flu and food-borne infections all pass from animals to people, and farmers, vets and doctors work together to watch for them. Milk is pasteurised, abattoirs are inspected and dogs are vaccinated against rabies partly for this reason. All these are forms of [[public-health]].

**How to think about it.** Think of three linked reservoirs: wild animals, farmed animals and people, joined by the environment (land, water, food, trade). A germ's chance of crossing depends on how much contact there is and how well it fits the new host. [[health-disease]] reminds us that disease has many causes; One Health adds land use and animal keeping to the list. [[epidemic-models]] pick up the story once a germ spreads between people.

?? Which of these is a zoonosis?
- A cold passed from one child to another.
- *Rabies passed from an infected dog to a person by a bite.
- A broken leg from a fall off a horse.
- An allergy to cat hair.
>> Rabies is an infection carried by an animal and passed to a person, which is what zoonosis means.

## 3
**Will one spillover become an outbreak? A tiny model done by hand.**

Suppose a virus crosses from an animal into one person (the first case). Call $R$ the average number of further people each case infects, once the virus is in people. Three facts follow.

1. If $R < 1$, outbreaks fizzle. The expected total number of cases from one introduction (counting the first) is $1/(1-R)$. For $R = 0.6$ that is $1/0.4 = 2.5$ cases.
2. If $R > 1$, an outbreak can take off, but not always. By chance, early cases may infect nobody and the chain dies.
3. If each case infects a random (Poisson-distributed) number of others with mean $R$, the chance that the chain eventually dies out, $q$, solves $q = e^{R(q-1)}$.

Solving this by repeated substitution (start at $q = 0$ and apply the formula many times) gives:

| $R$ | Chance the chain dies out | Chance of a major outbreak |
|---|---|---|
| 0.6 | 100% | 0% |
| 1.2 | 68.6% | 31.4% |
| 1.5 | 41.7% | 58.3% |
| 2.0 | 20.3% | 79.7% |

So a virus with $R = 1.2$ that spills over once has about a one in three chance of starting a major outbreak, even though it is clearly "spreadable". Spillovers are rare, but they are repeated, and each is a new throw of the dice.

**Why the numbers are only a sketch.** Real infections are rarely Poisson: a few people infect many (superspreading) and most infect nobody, which makes major outbreaks less likely for a given average $R$, but bigger when they happen. Treat the table as a way to see why one introduction may fail and many introductions eventually succeed.

?? If a spillover virus has $R = 0.6$ in people, what is the expected total number of cases from one introduction, counting the first?
- 0.6
- 1.6
- *2.5
- 6
>> The expected total is $1/(1-R) = 1/0.4 = 2.5$.

## 4
**The spillover pathway.** Work on zoonotic spillover (for example Plowright and colleagues, 2017) describes a chain of barriers a pathogen must pass: it must be present in the reservoir host; there must be exposure (contact at the right place and time, through the right route); it must infect a human cell (receptors, immune evasion); and it must then spread between people. Each barrier has a probability, and the product can be tiny. Changes in land use, farming density, wildlife trade and climate alter these probabilities.

**Where AI meets it.** [[anomaly|Anomaly detection]] on syndromic and news data can flag unusual clusters, and a [[language-model|language model]] can read reports in many languages for early mentions of animal and human illness. Mollentze and colleagues (2021) showed that [[supervised|supervised learning]] on virus genome features could rank viruses by their chance of infecting people better than chance, though far from perfectly. [[epidemic-models]] simulate spread once cases appear. The link is loose: a model trained on known viruses may fail on a genuinely new family, and being able to infect is not the same as emerging.

?? Which of these is a limit of genome-based prediction of which viruses can infect humans?
- Genomes cannot be read by computers.
- *A virus unlike any in the training data may be misjudged, and being able to infect is not the same as emerging.
- All viruses can already infect humans.
- Models cannot be tested.
>> Prediction is only as good as its training examples, and infection ability is one barrier among several.

## 5
**What the field knows.** Zoonoses are common, a large share of new ones come from wildlife, and the chance of an outbreak rests on ecology as much as on the germ. Taylor, Latham and Woolhouse (2001) catalogued human pathogens and found most were shared with animals. Jones and colleagues (2008) analysed the rate of emergence over decades and linked it to human population density, wildlife diversity and reporting effort. Plowright and colleagues (2017) set out the stepwise barriers to spillover as a framework for study and control.

**Open problems.**

- **Prediction.** Can we forecast which animal viruses will cross, and where, early enough to act? Host-range models are trained on a tiny fraction of the viruses that exist.
- **Where to look.** Should money go to finding viruses in wildlife, or to prevention where people and animals meet (farms, markets, forest edges)? Experts disagree.
- **Biodiversity and risk.** The dilution effect idea says richer wildlife communities can lower disease risk for some pathogens (Keesing and colleagues, 2010). Later work shows it depends on the disease and setting, so it is contested.
- **Origins.** Tracing a pandemic's origin after the fact is hard: the origin of SARS-CoV-2 is still disputed, which shows why early sampling of animals and people matters.

?? What does the "dilution effect" debate concern?
- Whether vaccines work when diluted.
- *Whether richer wildlife communities lower the risk of disease passing to people, which seems to vary by disease and place.
- Whether rivers carry viruses to the sea.
- Whether bats are more dangerous than other animals.
>> It is a contested idea that biodiversity can reduce disease risk, with evidence that depends on the pathogen and setting.

@@ pharmacokinetics
say: Pharmacokinetics follows a drug through absorption, distribution, metabolism and clearance, and its half-life, the time for the amount in the body to halve, sets how often doses are needed.
mixup: Half-life is not the time a drug "lasts". After one half-life half the drug is still there, and after two a quarter. A drug with effects that outlast its presence, or one whose active breakdown product lingers, can behave differently from its half-life alone.
real: In 1937 the Swedish physiologist Torsten Teorell published a mathematical description of how a substance given to the body spreads between blood and tissues and is removed, using linked compartments with rates between them. It was among the first models of its kind and became the starting point for the field now called pharmacokinetics.

## 1
Think of a bath with the tap off and the plug slightly open. The water level falls, fast at first when the water is deep, slower as it gets shallow. The same shape appears when you pour a drink into a leaky bucket that you keep filling.

A medicine in your body is like water in that bath. It goes in (swallowed, injected), spreads around (blood, tissues), and then something takes it out: the liver changes it, the kidneys wash it out. The more there is, the faster it goes, so the amount falls by about the same fraction each hour.

That is why some medicines wear off in hours and others take days. A small, quickly cleared drug is a bath with a wide plug hole. A drug that sticks to proteins, hides in fat or is cleared slowly is a bath with a narrow one.

The study of this journey, what the body does to the drug, is called **pharmacokinetics**. The time it takes for half the drug to leave is the **half-life**, and it sets how often a drug has to be topped up to keep a steady level.

?? Why do some medicines last for days while others wear off in hours?
- Because stronger medicines are always longer lasting.
- *Because bodies remove different drugs at different speeds, through the liver, kidneys and other routes.
- Because the colour of the tablet matters.
- Because days-long medicines are simply bigger.
>> How fast a drug is cleared, and how widely it spreads, differ between drugs, so how long it stays differs too.

## 2
**Pharmacokinetics** (PK) describes how the amount of a drug in the body changes with time, in four steps often shortened to ADME.

- **Absorption**: getting into the blood. A tablet must dissolve, cross the gut wall, and pass the liver once before it reaches the rest of the body (the "first pass"). An injection into a vein skips this.
- **Distribution**: spreading from blood to tissues. Some drugs stay mostly in blood; others move into fat or muscle.
- **Metabolism**: chemical change, mainly in the liver, carried out by [[enzymes]].
- **Excretion**: removal of the drug or its products, mainly by the [[kidneys]] in urine, and also in bile and breath.

Metabolism and excretion together are called **clearance**: the volume of blood cleared of the drug per unit time.

**Half-life** is the time for the amount of drug in the body to fall by half. It depends on clearance and on how widely the drug is distributed: a drug that is cleared slowly, or that spreads into a large volume of tissue, has a longer half-life.

**Why it matters.** Dosing instructions, such as how often to take a tablet, are set by how fast a drug is absorbed and cleared. If the interval is far longer than the half-life the level swings from high to nothing; if it is far shorter, the drug piles up. Pharmacists check this for older people and those with poor kidney function, because slower clearance means a longer stay.

**What it is not.** [[dose-response]] asks how strong an effect a given concentration produces (what the drug does to the body). PK asks how much drug is there to act, and when. The two together, PK and effect, decide what a patient actually experiences.

**How to think about it.** Imagine a patient as a tank with a leak. For many drugs, the leak rate is proportional to the level, which gives the same-fraction-per-hour fall that the [[exp-log|exponential]] function describes, and which [[ode-basics|a simple differential equation]] captures in one line. Everything else in PK, loading amounts, accumulation, interactions, is a variation on that picture.

?? A drug has a half-life of 6 hours. After 12 hours, how much of the original amount remains in the body (assuming no more is given)?
- None.
- Half.
- *A quarter.
- An eighth.
>> Two half-lives have passed, so the amount has halved twice, to a quarter.

## 3
**One illustrative drug, followed by hand.** Zorvanol is a made-up drug, used here only to show the arithmetic. Take 100 mg given into a vein at time zero. Suppose its half-life is 6 hours and the volume it spreads into is 50 litres.

**Steps 1 and 2: amount and concentration.** Each 6 hours the amount halves: 100, 50, 25, 12.5 and 6.25 mg at 0, 6, 12, 18 and 24 hours. Concentration is amount divided by volume, so it starts at $100/50 = 2$ mg/L and is $12.5/50 = 0.25$ mg/L at 18 hours.

**Step 3: the rate constant and clearance.** The fraction removed per hour is $k = \ln 2 / t_{1/2} = 0.693/6 = 0.1155$ per hour. Clearance is $CL = k \times V = 0.1155 \times 50 = 5.78$ L/h. In words: about 5.8 litres of blood are completely cleared of Zorvanol every hour.

**Step 4: repeating the doses.** Now give 100 mg every 6 hours (one half-life). Just after each dose, the amount in the body is the new 100 plus what is left of earlier ones:

Amount just after doses 1 to 6: 100, 150, 175, 187.5, 193.75 and 196.9 mg.

It climbs towards 200 mg, never passing it. After five half-lives it is 96.9% of the way, which is why about five half-lives to steady state is a standard rule of thumb. Steady state is reached when the amount taken in each interval equals the amount removed in it.

?? In the worked example, why does the amount in the body level off at about 200 mg when 100 mg is given every half-life?
- The body stops absorbing the drug.
- *Each dose adds 100 mg while about 100 mg is cleared per interval at that level, so the amount stops rising.
- The tablets get weaker over time.
- Half-life gets longer with repeated doses.
>> At steady state the amount added per interval equals the amount removed per interval.

## 4
**First-order kinetics.** For most drugs at ordinary concentrations, the rate of removal is proportional to the amount present:

$$\frac{dA}{dt} = -kA \quad\Rightarrow\quad A(t) = A_0 e^{-kt}, \quad t_{1/2} = \frac{\ln 2}{k} = \frac{0.693\,V}{CL}.$$

This is the one-compartment model. **Volume of distribution** $V$ is the amount in the body divided by the concentration: an apparent volume, not a real one, which is large for drugs that go into tissues. Clearance $CL = kV$. Distribution is often slower, giving two phases on a log plot.

**Variation between people.** Clearance varies with age, size, kidney and liver function, genes for drug-metabolising enzymes, other drugs and illness. **Population PK**, begun by Sheiner and Beal with the NONMEM software, fits models to sparse data from many patients and estimates both typical values and how they vary.

**Where AI meets it.** PK is a mathematics of change over time, so [[ode-basics|ordinary differential equations]] and [[time-series]] methods apply directly. [[bayesian-ml|Bayesian]] methods can estimate one person's clearance from a few blood measurements and update as more arrive, the idea behind model-informed dosing research. Neural networks that learn differential equations (neural ODEs, Chen and colleagues, 2018) fit in principle. The link is loose where data are sparse: a flexible model fitted to a handful of points can give smooth but misleading curves, and classical models have parameters with meaning. See also [[personalised-medicine]].

?? Which statement about volume of distribution is correct?
- It is the measured volume of the stomach.
- *It is an apparent volume linking the amount of drug in the body to its concentration in blood.
- It is always equal to the volume of blood.
- It tells you how fast the kidneys work.
>> It is amount divided by concentration, a calculated quantity that can far exceed body volume for drugs that go into tissues.

## 5
**What is known.** The framework is mature: compartment and physiologically based models, population methods, and drug-level monitoring for a few drugs with narrow safety margins. Teorell (1937) gave the compartment idea.

**Open problems.**

- **Predicting before first use.** Can a new molecule's absorption and clearance in people be predicted from its structure and lab tests alone? Animal data scale imperfectly, and machine-learning models are limited by small, mixed datasets.
- **Special groups.** Children, pregnant women and very old people are poorly represented in trials, so models are only partly validated.
- **Tailoring doses.** Whether model-informed individual dosing improves outcomes, not just predicts levels, is still being tested.
- **Link to effect.** PK gives the level; how level relates to effect ([[dose-response]]) is often less well known.

**What is still unknown.** How well a model trained on large groups can predict one person's response, and how to prove that doing so makes people healthier.

?? What is the main open question about tailoring doses with prediction models?
- Whether half-life exists.
- *Whether using the models actually improves patient outcomes, not only the accuracy of predicted drug levels.
- Whether drugs reach the liver.
- Whether computers can solve exponential equations.
>> Better prediction of levels does not by itself show that patients do better, so outcome trials are needed.

@@ drug-interactions
say: One medicine can speed up, slow down or add to the effect of another, so people who take many medicines at once face a higher chance of harm.
mixup: An interaction is not always a danger, and a leaflet warning is not always a ban. Some pairs are fine with monitoring, some matter only at the wrong time or for the wrong person, and some are rare but severe. The aim is to know which is which.
real: Around 1989, Canadian researchers testing how alcohol affects a blood-pressure drug used grapefruit juice to hide the taste of the alcohol in the study. They found that the drug levels were far higher than expected, and traced the cause to the juice itself. They went on to show that compounds in grapefruit block an enzyme in the gut wall that normally breaks down many drugs.

## 1
Imagine a kitchen with one busy cook. Each order that arrives gets prepared, one after another. Now two customers order at the same time, and one of the dishes needs the same special pan. The cook is slowed down, and one of the dishes goes out late, burnt or cold. Nobody did anything wrong. The orders simply got in each other's way.

Medicines meet in your body the same way. Many of them are processed by the same few workers in the liver. If one medicine busies or blocks those workers, another waits in the blood longer, and its effect grows. If one medicine makes the workers faster, another disappears too quickly and may stop working.

There is a second kind of clash. Two medicines may both make you sleepy, or both lower your blood pressure. Each is fine alone. Together they add up.

That is why pharmacists ask about everything you take, including herbal remedies, and why leaflets mention grapefruit or alcohol. Medicines that change each other's effects have a **drug interaction**.

?? Why do pharmacists want to know about all the medicines you take, even ones from other doctors?
- To make you pay more.
- *Because one medicine can change how another works, so the combination matters.
- Because every medicine is dangerous with every other.
- Because taking more medicines always makes you healthier.
>> Medicines can change each other's levels or add to each other's effects, so safety depends on the whole list.

## 2
A **drug interaction** is a change in the effect of one drug caused by another drug, a food, a drink or a herbal product. There are two main kinds.

**Pharmacokinetic interactions** change how much drug reaches or stays in the body, by altering absorption, distribution, metabolism or removal (see [[pharmacokinetics]]). The commonest involve liver [[enzymes]]:

- **Inhibition**: one drug blocks an enzyme, so another drug that the enzyme handles builds up. The effect starts within days, as soon as the blocker is at work.
- **Induction**: one drug makes the body produce more of an enzyme, so another drug is cleared faster and its effect falls. This builds up over days to weeks.

**Pharmacodynamic interactions** change what the drugs do, without changing their levels. Two drugs with similar actions add together (two sedatives, two blood-pressure lowering drugs), and drugs with opposite actions can cancel out.

**Why it matters.** Interactions are a main way an otherwise safe medicine causes harm, a route to the [[side-effects]] that no single drug would cause alone. Risk climbs with the number of medicines, with age, and with illnesses of the kidneys or liver. Pharmacists and prescribing software check for drugs that affect each other, and leaflets warn about things like grapefruit or alcohol with some medicines.

**What it is not.** Not all combinations are bad: doctors prescribe pairs deliberately because one helps the other, as in many combination treatments for infections, blood pressure and cancer. An interaction is only a problem if the change matters and no one has allowed for it.

**How to think about it.** For each pair, ask two questions: does one change the level of the other (pharmacokinetic), and do they push the same body system the same way (pharmacodynamic)? Then ask how narrow the margin is. A change that doubles the level of a drug with a wide safety margin may not matter, while the same change for a drug with a narrow margin can. The idea builds directly on [[dose-response]] and on [[pharmacokinetics]].

?? Which is an example of a pharmacodynamic interaction?
- One drug stops the liver breaking down another.
- *Two drugs that each cause sleepiness are taken together and the sleepiness adds up.
- A tablet is absorbed more slowly with food.
- A drug is removed faster by the kidneys.
>> Pharmacodynamic interactions change effects at the body's targets, without changing drug levels.

## 3
**Two interactions by hand, using made-up drugs.** Zorvanol (illustrative) is cleared by a liver enzyme. Alone, a 100 mg dose gives a total exposure (AUC) of $100/CL$ with $CL = 5.78$ L/h, which is 17.3 mg·h/L, and a half-life of 6 hours (volume 50 L).

**Case A: inhibition.** Brevidine (illustrative) blocks the enzyme, halving the clearance of Zorvanol to 2.89 L/h.

- AUC becomes $100/2.89 = 34.6$ mg·h/L, double.
- Half-life becomes $0.693 \times 50 / 2.89 = 12$ hours, double.
- At steady state, the average level doubles as well, and it takes about five new half-lives, 60 hours rather than 30, to reach it.

**Case B: induction.** A different drug, Quillex (illustrative), makes the liver produce more of the enzyme and doubles clearance to 11.55 L/h.

- AUC halves to 8.65 mg·h/L.
- Half-life falls to 3 hours.
- The average level falls to half, and the drug may stop working. When Quillex is later stopped, the enzyme falls back over some weeks and the level climbs again, a hazard that is easy to miss because nothing new was started.

**Counting the pairs.** The number of possible pairs among $n$ medicines is $n(n-1)/2$.

Five medicines give 10 pairs, ten give 45 and twelve give 66. Higher-order effects among three or more are almost never studied, so the question "how many medicines is too many?" has no tidy answer, and reviews of a long medicine list are a recognised part of care.

?? In Case A, clearance of the first drug is halved. What happens to its half-life?
- It halves.
- It stays the same.
- *It doubles.
- It becomes four times longer.
>> Half-life is $0.693\,V/CL$; with the volume unchanged, halving the clearance doubles the half-life.

## 4
**Mechanisms in more detail.**

**Alert systems.** Prescribing software checks lists against a database of known pairs. The weakness is alert fatigue: if most warnings are low-value, clinicians learn to override them. A systematic review by van der Sijs and colleagues (2006) found that doctors overrode a large share of drug safety alerts, often most of them, which has pushed designers towards fewer, tiered alerts. Resources used include Beers-type lists of drugs best avoided in older people and screening tools such as STOPP/START.

**Where AI meets it.** Interactions form a network: drugs as nodes, interactions as links, which suits [[knowledge-graphs]]. Zitnik, Agrawal and Leskovec (2018) used a graph neural network on drug, protein and side-effect data to predict side effects of drug pairs, an example of [[classification]] on a graph. [[language-model|Language models]] can extract interaction statements from papers and labels, and tools that mine large health records or spontaneous reports look for unexpected signals, where [[anomaly|anomaly detection]] and care about [[selection-bias]] are needed. The links are loose in one respect: a predicted interaction is a hypothesis. Patients who take many medicines are also sicker, which confuses any simple comparison, and an alert from a model is not evidence of harm until a study confirms it.

?? Why can alert systems that flag every possible interaction backfire?
- Because computers cannot read drug names.
- *Because too many low-value alerts teach clinicians to ignore them, including the important ones.
- Because interactions never occur.
- Because alerts make drugs work faster.
>> Alert fatigue means real warnings can be overridden along with trivial ones.

## 5
**What is known.** The major mechanisms are well mapped, particularly those involving CYP enzymes and transport proteins, and regulators now expect interaction studies during drug development. The grapefruit effect, first noticed by accident by Bailey and colleagues and reported in the early 1990s, changed how food-drug interactions are tested.

**Open problems.**

- **Many drugs at once.** Almost all studies look at pairs, and the number of combinations is far too large to study one by one.
- **Real-world signals.** Large health records and spontaneous reports can suggest new interactions, but confounding (sicker people take more drugs), missing data and reporting bias make confirmation hard.
- **Prediction.** Models of drug pairs, such as Zitnik and colleagues (2018), rank candidate interactions, but most remain unconfirmed and performance falls for new drugs.
- **Importance.** Which interactions truly change patient outcomes, as opposed to drug levels? Many labelled warnings have little outcome evidence, which feeds alert fatigue.

**What is still unknown.** The true burden of harm from multi-drug combinations, and how best to turn long lists of possible interactions into a few warnings that are almost always worth heeding.

?? Why is confirming an interaction found in large health records difficult?
- Because records are always wrong.
- *Because people on many medicines are also sicker, so differences may be due to illness rather than the drugs.
- Because interactions cannot be studied in people.
- Because computers cannot count.
>> Confounding by illness and other biases can create or hide apparent interactions.

@@ antimicrobial-stewardship
say: Stewardship means giving antibiotics only when they will help, choosing the narrowest suitable drug and stopping on time, so that resistant germs spread less.
mixup: Stewardship does not mean withholding antibiotics from people who need them. A delay in treating a serious bacterial infection can be deadly, and good stewardship is as much about giving the right drug quickly to the right patient as about saying no to the wrong one.
real: In his Nobel lecture in 1945, Alexander Fleming warned that careless use of penicillin, in doses too small or for too short a time, could teach germs to resist it. Resistance to penicillin had in fact been noticed in a bacterial enzyme as early as 1940, before the drug was in wide use. Hospital stewardship programmes now exist partly to act on that warning.

## 1
Imagine a garden with a patch of weeds. You spray a weedkiller that kills nearly every weed, but a few happen to be tough. They survive, seed the whole patch, and next year the weeds are all tough ones. The spray has not made the weeds tougher. It has cleared away the rivals and left the tough ones room to grow.

Germs and antibiotics work like this. In any large crowd of bacteria a few are, by chance, a little resistant to a drug. Every time an antibiotic is used, the sensitive germs die and the resistant ones are left to multiply. The more a drug is used, and the more often it is used when it was not needed, the sooner the weeds that are left are the tough ones.

That is why a doctor may decline to give antibiotics for a cough or sore throat caused by a virus. Antibiotics do nothing against viruses. They would give the person a side effect and give the germs in the world another push towards resistance.

Careful use, to protect the drugs for the people who truly need them, is called **antimicrobial stewardship**.

?? Why might a doctor refuse an antibiotic for a cold?
- Because doctors do not like antibiotics.
- *Because colds are caused by viruses, which antibiotics do not kill, and the drug would add risk without benefit.
- Because antibiotics are only for children.
- Because the patient is too ill.
>> Antibiotics act on bacteria, not viruses, so for a viral infection they bring side effects and resistance with no gain.

## 2
**Stewardship** is a set of habits and programmes that aim to make antibiotic use as effective as possible and as safe as possible, for the patient in front of the doctor and for everyone who will need antibiotics later. The word covers other germ-killing drugs too, hence "antimicrobial".

**The reasoning.** [[antibiotic-resistance]] arises because use of antibiotics selects for resistant germs. Resistance is not a problem of one patient: resistant bacteria spread between people, in hospitals and in the community, and the genes that make them resistant can pass between bacterial species. Each unnecessary course adds pressure and exposes the person to harm: rashes, diarrhoea, and loss of protective gut bacteria, which can let *Clostridioides difficile* flourish.

- **Is it needed?** Is the illness likely to be bacterial? If so, can waiting and watching be safe?
- **Is it the right drug?** The narrowest drug that covers the likely germ, rather than a broad one that disturbs many other bacteria. This builds on [[antibiotics-antivirals]]: the drug must fit the germ.
- **Is it the right route and length?** Moving from a drip to tablets once better, and stopping when the course is long enough.
- **Is it still right?** Reviewing after test results arrive (often at 48 to 72 hours) and narrowing or stopping if the germ is known.

**Where you meet it.** Hospitals and GP surgeries try to prescribe antibiotics only when needed, to slow resistance, and patients hear advice about completing or avoiding unnecessary courses as directed by their prescriber. Farmers also face rules on antibiotics given to animals ([[zoonoses-one-health]]).

**What it is not.** It is not rationing. It is also not simple underuse: undertreatment of serious infection is a harm that stewardship aims to avoid.

**How to think about it.** Antibiotics are a shared resource, like a common field, that wears out with use. The skill is balancing the clear, immediate benefit to one patient against a small, spread-out cost to everyone. It sits where [[pathogens]], [[natural-selection]] and everyday prescribing meet.

?? What is the aim of choosing a "narrow-spectrum" antibiotic when one is suitable?
- To make the drug cheaper for the manufacturer.
- *To hit the likely germ while disturbing fewer other bacteria, which reduces side effects and resistance.
- To make the drug work faster.
- To avoid doing tests.
>> A narrower drug disturbs fewer harmless bacteria, so there is less harm and less selection for resistance.

## 3
**How selection works, with numbers.** Suppose an infection holds a billion bacteria ($10^9$), and by chance 1 in 10 million (a fraction $10^{-7}$) has a mutation that lets it survive a certain antibiotic.

- Resistant bacteria: $10^9 \times 10^{-7} = 100$.
- Sensitive bacteria: $999{,}999{,}900$.

Now the drug kills 99.9999% of the sensitive ones (all but 1 in a million). The survivors:

- Sensitive survivors: $999{,}999{,}900 \times 10^{-6} \approx 1{,}000$.
- Resistant survivors: 100 (unaffected).

Resistant bacteria were 0.00001% of the population before the drug. Afterwards they are $100/(100+1000) = 9.1\%$. The drug did not create them; it removed their competition. Bacteria can also *acquire* resistance genes from others on loops of DNA called plasmids.

**What unnecessary use costs (an illustrative case).** Imagine 1,000 adults with a cough. Say 900 have a viral illness and 100 a bacterial one (these numbers are for illustration; real shares vary by illness and setting). Suppose the drug causes a side effect such as diarrhoea or rash in 1 in 10 people.

Giving the drug only to those likely to be bacterial would keep almost all the benefit and cut most of the harm and selection pressure. The catch is the test: a quick test that cleanly separates viral from bacterial illness is exactly what is missing for many infections. This is the reasoning of [[sensitivity-specificity]] and [[base-rates]].

?? In the worked example, why does the resistant fraction rise after the antibiotic?
- Because the drug makes bacteria resistant.
- *Because the drug kills nearly all the sensitive bacteria, leaving the resistant ones as a larger share.
- Because resistant bacteria multiply faster during the drug.
- Because the drug turns into a germ.
>> The drug does not create the resistant bacteria; it removes their competition.

## 4
**Programme design.** Core stewardship tools, used in hospitals and the community:

Common tools are local guidelines, a pharmacist or infection doctor reviewing prescriptions and advising (audit and feedback), approval for restricted drugs, time-outs at 48 to 72 hours, and blood markers such as procalcitonin to help decide when to stop. Meeker and colleagues (2016) found that behavioural nudges, such as showing clinicians how their rates compare with peers, reduced inappropriate prescribing in primary care. A Cochrane review by Davey and colleagues (2017) found that hospital interventions raised compliance with policy and shortened courses without increasing deaths.

**Where AI meets it.** Models can estimate from a patient's records the chance that a germ will resist a given drug, and [[classification]] on genomes can predict resistance from sequence ([[genomics]]). In drug discovery, Stokes and colleagues (2020) trained a neural network on the effect of molecules on bacteria and found halicin, a compound with antibacterial action that was new in structure. The links have limits: a resistance model learns from past local data and can fail as germs change, so [[calibration]] and [[monitoring]] matter.

?? What is the purpose of a "48 to 72 hour time-out" in stewardship?
- To stop all antibiotics after two days.
- *To review the choice once test results are back and to narrow, switch or stop the drug if appropriate.
- To increase the dose.
- To send the patient home.
>> It is a planned moment to reassess whether the drug is still the right one, now that more is known.

## 5
**The size of the problem.** A major estimate (Murray and colleagues, 2022) put deaths directly caused by antibiotic-resistant bacterial infections at about 1.27 million in 2019, with about 4.95 million deaths associated with resistant infection, and highest burdens in low-income regions. The earlier projection of ten million deaths a year by 2050 that circulated after a 2016 UK review is much quoted and contested, because it rests on strong assumptions.

**Open problems.**

- **Diagnosis.** A quick, cheap test that tells bacterial from viral illness at the first visit would change practice, and none is accurate enough for the commonest presentations.
- **Duration.** For many infections the shortest effective course is not known.
- **Resistance after use stops.** Resistance often persists after use falls, because resistance genes can travel with other benefits to the bacteria.
- **Low-resource settings.** Where there is little testing, too little antibiotic (untreated sepsis) can be the larger danger.
- **New drugs.** Few new antibiotic classes have reached the market in recent decades, and the economics are poor because a good new drug is held in reserve.

**What is still unknown.** How far careful prescribing can actually slow or reverse resistance in the whole community, and what the best balance is between protecting future patients and treating the patient in front of the doctor today.

?? What is the main reason a fast test telling bacterial from viral infection would help stewardship?
- It would let doctors skip examining patients.
- *It would let antibiotics be given to those who can benefit and avoided for the rest.
- It would make antibiotics stronger.
- It would remove all resistance.
>> Much unnecessary prescribing happens because doctors cannot tell whether an illness is bacterial.

@@ anaesthesia-basics
say: Anaesthesia blocks pain either in one part of the body or by putting the whole person into a controlled, reversible sleep while an anaesthetist watches breathing, heart and blood pressure.
mixup: General anaesthesia is not just deep sleep. A sleeping person wakes to a loud noise or a pinch; under general anaesthesia the brain does not register pain or form memories, the muscles may be paralysed, and machines or the anaesthetist must often look after breathing.
real: On 16 October 1846, at Massachusetts General Hospital in Boston, the dentist William Morton gave ether to a patient while the surgeon John Collins Warren removed a neck tumour, and the patient was reported to feel no pain. The news crossed the Atlantic within weeks. Crawford Long in Georgia had used ether earlier, in 1842, without publishing it.

## 1
Think of the volume knob on a radio. You can turn the music down a little, or all the way off, and then turn it back up and hear the same song, none the worse.

An anaesthetic works like a careful hand on three knobs. One is **pain**: it can be switched off in one small area, as when a dentist numbs your gum, or across the whole body. Another is **awareness**: it can be turned down to drowsy, or right down to unconscious. A third is **movement**: some operations need the muscles completely still. Every knob is meant to come back to where it was, and the anaesthetist watches your breathing, heartbeat and blood pressure the whole time.

The craft of turning pain and awareness down and up again is called **anaesthesia**.

?? What is the anaesthetist doing during an operation?
- Waiting in case the patient wakes up.
- *Keeping the person pain-free and at the right depth of unconsciousness while watching breathing, heart and blood pressure.
- Helping the surgeon cut.
- Counting the instruments.
>> The anaesthetist's job is to hold the patient safely at the right level and to protect the body's basic functions throughout.

## 2
**Anaesthesia** is the deliberate, reversible loss of sensation, with or without loss of awareness, so that operations and painful procedures can be done. It comes in several forms.

- **Local**: a drug in one small area, as for a dental filling. The patient is awake.
- **Regional**: a drug near nerves to numb a region, such as a spinal or epidural injection for the lower body, or a nerve block for an arm.
- **Sedation**: drugs that make you relaxed or drowsy but able to respond.
- **General**: the person is unconscious, feels no pain and has no memory of the operation, with drugs given by drip or as a gas, often with a breathing tube or airway device.

**How the pain is stopped.** Pain starts with signals from nerve endings, carried along nerves to the spinal cord and brain ([[touch-pain]]). Local and regional drugs block the signal on its way. General anaesthetic drugs act on proteins in nerve cells, such as ion channels and receptors ([[drug-action]]), and switch off awareness in the brain.

**Where you meet it.** Anaesthetists give drugs that remove pain or awareness for operations, and watch breathing, heart rate and blood pressure throughout. They also see patients before the operation to assess risks and plan, and they look after pain relief afterwards. Their work supports [[surgery-basics]].

**How to think about it.** Imagine three goals: no pain, no awareness, and a still body. Different drugs pick off each goal, which is why general anaesthesia is usually a combination, and why monitoring matters: the drugs that remove awareness also weaken breathing and lower blood pressure, and the anaesthetist stands in for the body's own controls.

?? Why must breathing be watched closely under general anaesthesia?
- Because the patient may talk too much.
- *Because the drugs can weaken the body's drive to breathe, so breathing may need support.
- Because the operating room is cold.
- Because the patient may fall off the table.
>> General anaesthetics depress breathing, so the anaesthetist monitors it and often takes over.

## 3
**Two calculations an anaesthetist does in the head.**

**1. Blood pressure that matters: mean arterial pressure.** Blood pressure is usually quoted as systolic over diastolic, such as 120/80 mmHg. The organs are fed by the average pressure over the heartbeat, estimated as

$$\text{MAP} \approx \text{diastolic} + \tfrac{1}{3}(\text{systolic} - \text{diastolic}).$$

| Reading | Calculation | MAP |
|---|---|---|
| 120/80 | $80 + (40)/3$ | 93.3 mmHg |
| 100/60 | $60 + (40)/3$ | 73.3 mmHg |
| 90/50 | $50 + (40)/3$ | 63.3 mmHg |

Most anaesthetic drugs widen blood vessels and slow the heart, so pressure often falls after induction. Studies have linked sustained intraoperative MAP below roughly 55 to 65 mmHg to kidney and heart injury, and the best target for a given patient is debated.

**2. Combining drugs: the idea of potency.** The potency of an inhaled anaesthetic is measured by its **minimum alveolar concentration** (MAC): the concentration in the lungs at which half of patients do not move in response to a skin incision. Suppose a made-up inhaled agent, Volanex (illustrative), has a MAC of 2.0%. Then 1.0% is 0.5 MAC. Effects of inhaled agents add roughly in proportion, so a second agent at 0.5 MAC brings the total to about 1.0 MAC, and a margin above that is used for operations. Potency becomes a single number, and combining drugs lets each be given at a smaller amount.

?? A patient's reading is 100/60 mmHg. What is the mean arterial pressure using the formula above?
- 60.0 mmHg
- 80.0 mmHg
- *73.3 mmHg
- 100.0 mmHg
>> $60 + (100-60)/3 = 73.3$ mmHg.

## 4
**The three drug groups.** General anaesthesia usually combines agents for unconsciousness (intravenous drugs such as propofol, or inhaled volatile agents), for pain control (opioids, local anaesthetic, ketamine) and, when needed, for muscle relaxation (drugs that block signals at the nerve-muscle junction).

**Local anaesthetics** block voltage-gated sodium channels on the nerve membrane ([[cell-membrane]]), stopping action potentials from travelling along the nerve. Small, fast pain fibres tend to be blocked before large touch and movement fibres, which is why a numbed area may still feel pressure.

**How general anaesthetics work is partly unknown.** The old Meyer-Overton correlation shows potency tracks how well a drug dissolves in oil, hinting at action in membranes. Later work found specific targets, especially GABA-A receptors and, for some drugs, NMDA receptors. At brain level, loss of consciousness seems to involve disrupted communication in thalamus and cortex ([[brain-regions]], [[neural-circuits]]), but a full account is missing.

**Monitoring as the safety system.** Standard monitoring includes ECG, blood pressure, pulse oximetry (oxygen in the blood), capnography (carbon dioxide in exhaled breath, which also confirms a breathing tube is in the windpipe), temperature and the concentration of anaesthetic gas. Such standards, notably the Harvard minimum monitoring standards of 1985, are credited with much of the fall in anaesthetic deaths: Beecher and Todd (1954), in a study of about 600,000 anaesthetics, reported anaesthesia-attributed deaths at roughly 1 in 1,500 to 1 in 2,700, depending on how deaths were counted, while recent estimates in high-income countries are far lower, in the order of one in tens of thousands.

**Depth monitors.** The bispectral index (BIS) turns the electroencephalogram into a number from 0 to 100, with values around 40 to 60 the usual target. The BAG-RECALL trial (Avidan and colleagues, 2011) found BIS-guided care did not clearly beat monitoring of anaesthetic gas concentration at reducing awareness. Accidental awareness is rare: the UK's fifth National Audit Project (2014) estimated roughly 1 in 19,600 anaesthetics.

**Where AI meets it.** Anaesthesia is a control problem with streams of data: [[monitoring]] of signals, [[time-series]] of pressure and heart rate, and [[rl-agents|reinforcement-learning]] or classical feedback control of drug infusion. Models using arterial waveforms have been developed to predict low blood pressure minutes ahead. The fit is loose: a depth index is an imperfect stand-in for consciousness, so a controller tuned to it inherits its errors, and any automation is expected to keep a clinician in charge.

?? What does capnography measure?
- Blood pressure in the arteries.
- *Carbon dioxide in the breath, which also helps confirm that breathing is happening and that a tube is placed correctly.
- The depth of sleep.
- The temperature of the room.
>> Capnography reads exhaled carbon dioxide, a quick sign of breathing and correct airway placement.

## 5
**What is known.** Anaesthesia is among the safest areas of medicine, owing to monitoring, training, checklists and safer drugs. After the ether demonstration of 1846 came chloroform (James Young Simpson, 1847) and John Snow's careful study of dosing and safety in the 1840s and 1850s. Eger and colleagues introduced MAC in the 1960s.

**Open problems.**

- **What consciousness is under drugs.** Explaining how drugs switch awareness off is a test case for theories of consciousness; there is no agreed account.
- **Depth monitoring.** There is no reliable measure of whether a paralysed patient is aware, and evidence that depth indices improve outcomes is mixed (Avidan and colleagues, 2011).
- **Brain effects.** Postoperative delirium occurs in some older patients. How much is due to the anaesthetic, the surgery or illness is still being studied.
- **Automation.** Closed-loop control of drug dose can keep patients closer to targets, but whether this improves outcomes is not established.

**What is still unknown.** The mechanism of general anaesthesia in full, and whether more precise control of depth or blood pressure changes anything that matters to patients.

?? Why is the effect of a depth-of-anaesthesia index on patient awareness still debated?
- Because the index cannot be measured.
- *Because trials have not clearly shown that guiding care by it reduces awareness beyond other monitoring, and it is an imperfect stand-in for consciousness.
- Because awareness is common.
- Because anaesthetics do not affect the brain.
>> Indices are indirect measures, and large trials have not shown a clear benefit over monitoring of gas concentration.

@@ surgery-basics
say: Surgery treats disease or injury by operating on the body, and each operation weighs the benefit against risks such as bleeding, infection and the effects of anaesthesia.
mixup: A successful operation is not simply one where the surgeon did everything right. Even flawless technique carries risks of bleeding, infection and complications, so the question is always whether the likely benefit for this person is greater than those risks, compared with waiting or other treatments.
real: In 2009 Haynes and colleagues reported a study in eight hospitals in eight cities around the world, led by the World Health Organization, on a surgical safety checklist. After the checklist was introduced, major complications fell from 11.0% to 7.0% of patients, and deaths in the first 30 days from 1.5% to 0.8%. The checklist is a short list of checks, such as confirming the patient's identity and the site of the operation, done by the team before and after the procedure.

## 1
Imagine a leak in the roof. You can ignore it and risk the damp spreading, or send someone up a ladder to fix it. The fix is not free: the ladder can slip, the tiles can crack, and the weather may turn. A sensible owner asks how bad the leak really is, how risky the climb is, and whether a small patch from inside will do.

An operation is a similar choice with much more at stake. A surgeon enters the body to remove, repair or replace something, which can cure a disease or restore a joint. It also makes a wound and carries a chance of bleeding, infection or other trouble.

So surgeons do not ask "can I operate?" but "should I, on this person, now?" The answer comes from weighing how much good the operation is likely to do against how much harm it might do, and comparing that with the alternatives, which may include waiting or taking medicines instead.

That is the heart of **surgery**: a physical treatment, chosen only when its likely benefit beats its risk.

?? When is an operation worth doing?
- Whenever a problem can be found.
- *When the expected benefit to this person outweighs the risks, compared with other options including waiting.
- Only in emergencies.
- When the surgeon is very experienced.
>> Surgery always carries risks, so it is justified by a favourable balance for that patient.

## 2
**Surgery** is treatment by manual or instrument-based operation on the body. Operations differ in their aim:

- **Curative**: remove the problem (an inflamed appendix, an early tumour).
- **Repair or reconstruct**: mend a bone, replace a joint, close a hernia.
- **Relieve**: ease symptoms without curing.
- **Diagnose**: take a sample (biopsy) or look inside.

**The usual risks.** Every operation brings a set of general risks plus those specific to the procedure.

- **Bleeding**, **infection**, **clots** in leg veins that can travel to the lungs, **damage to nearby structures**, **effects of anaesthesia** ([[anaesthesia-basics]]), and **failure** to fix the problem. Most operations also make a wound that must heal ([[wound-healing]]).

**Where you meet it.** Before any operation, patients are told its benefits and risks, and surgeons weigh these against waiting or other treatments. A person's agreement, called informed consent, rests on understanding those risks in plain language. Scans show surgeons what is wrong before and during an operation ([[medical-imaging]]).

**What it is not.** It is not always the strongest treatment. Many conditions do as well or better without surgery, and some operations have been tested and found no better than a pretend one.

**How to think about it.** A surgeon's decision is an expected-value estimate with personal weights. Two patients with the same disease may be advised differently because their operative risks differ, because they value things differently (speed of recovery, keeping a joint), or because the likely benefit differs. This is [[diagnosis-tests]] thinking carried into treatment, and it relies on [[base-rates]].

?? Why might two patients with the same disease be advised differently about an operation?
- Because the surgeon prefers certain patients.
- *Because their risks from the operation, expected benefit and values can differ.
- Because the disease is different in each.
- Because operations never work.
>> The balance of benefit and risk depends on the person, not just the disease.

## 3
**Weighing an operation by hand (illustrative numbers).** Take a made-up condition, Condition Q. Without treatment, 20% of people die of it within five years. An operation exists with these features: 3% of patients die from the operation itself, and among those who survive it, 5% still die of the disease within five years. About 5% suffer a serious complication, but recover.

Consider 1,000 patients like patient A, an otherwise healthy person.

- Operation: $1000 \times 3\% = 30$ die from the operation. Of the 970 who survive, $5\% \times 970 = 48.5$ die of the disease. Total deaths: 78.5, or 7.85%.
- No operation: $20\% \times 1000 = 200$ deaths.
- Absolute reduction in deaths: $200 - 78.5 = 121.5$ per 1,000, which is 12.15 percentage points.
- Number needed to treat: $1/0.1215 \approx 8.2$, meaning about eight people operated on for every extra life saved at five years.

Now consider patient B, frail from other illnesses, for whom the risk of dying from the operation is 15% rather than 3%.

- Operation: $150$ die from the operation; of 850 survivors, $5\% \times 850 = 42.5$ die of the disease. Total: 192.5, or 19.25%.
- No operation: still 200.
- Reduction: 7.5 per 1,000, 0.75 percentage points. Number needed to treat: $1/0.0075 \approx 133$.

The *same* operation saves a life for about every eight patients like A but about every 133 like B, and B also bears the serious complications and recovery. (A fuller analysis would count B's other illnesses and quality of life.)

?? In the worked example, why is the operation much less attractive for patient B?
- Because patient B has a different disease.
- *Because the operation itself is far riskier for B, so the reduction in deaths is much smaller.
- Because the disease is milder for B.
- Because the operation is cheaper for B.
>> A 15% operative risk cancels most of the benefit that a 3% risk leaves intact.

## 4
**Stages of care.** Modern surgical care is a pathway, not a single moment: assessment and decision, preparation (risk assessment, anaesthesia planning, correcting what can be corrected), operation, recovery and rehabilitation, and follow-up. Teams measure outcomes at each step.

**Estimating risk.** Tools include the ASA grade, the Revised Cardiac Risk Index (Lee and colleagues, 1999) and calculators built from large registries. They combine age, illnesses, kind of operation and urgency and give group averages ([[clinical-risk-scores]]).

- **Infection**: aseptic technique and antiseptics (Lister, 1860s, building on Semmelweis in the 1840s), and carefully timed preventive antibiotics ([[antimicrobial-stewardship]]).
- **Checklists** such as the WHO list (Haynes and colleagues, 2009).
- **Volume and skill**: for many complex operations, hospitals and surgeons doing more of them have better results, though how much is skill or team is debated.

**Minimally invasive surgery.** In keyhole (laparoscopic) surgery, instruments and a camera pass through small cuts. Early gallbladder removals were done by Erich Mühe in 1985 and Philippe Mouret in 1987. Smaller wounds usually mean less pain and shorter stays; trade-offs include a longer learning curve.

**Testing operations fairly.** Surgery is hard to test: surgeons cannot be blinded, skill varies, and a placebo operation raises ethical questions. A famous sham-surgery trial (Moseley and colleagues, 2002) found that arthroscopic surgery for knee osteoarthritis gave no more pain relief than a pretend operation, which changed practice. Such results are why a good [[clinical-trial]] design matters.

**Where AI meets it.** Computer [[vision]] finds structures on scans and, experimentally, in keyhole video ([[detection]]); [[supervised|supervised models]] predict complications from records; and [[robotics]] is explored for automating steps. Shademan and colleagues (2016) reported a robot that sewed together two ends of pig bowel largely by itself under supervision. The links are loose: patients differ, data about rare events are scarce, and clinicians need to know why a tool advises something.

?? Why are surgical trials harder to run than drug trials?
- Because operations are never tested.
- *Because surgeons cannot easily be blinded, skill varies, and a pretend operation raises ethical issues.
- Because surgery has no side effects.
- Because patients never agree to be included.
>> Blinding, skill differences and sham procedures make fair comparison of operations difficult.

## 5
**What is known.** Operations are most clearly justified where the disease is dangerous and surgery greatly changes its course (a bleeding artery, a blocked bowel, many early cancers). Haynes and colleagues (2009) showed falls in complications and deaths after a checklist, though a study without a comparison group can overstate effects.

**Open problems.**

- **Which operations help.** Many procedures have never been compared with non-surgical care or with a sham. The knee arthroscopy trial of Moseley and colleagues (2002) was a warning.
- **Fitness and frailty.** Better ways to judge an older person's resilience, so operations help those who gain, are being studied.
- **New technology.** Robot-assisted systems (cleared in the United States for general laparoscopic surgery in 2000) and better imaging are being tested for whether they improve outcomes. A randomised trial in rectal cancer (Jayne and colleagues, 2017, ROLARR) found no significant difference between robotic and laparoscopic surgery in conversion to open surgery.
- **Access.** Billions of people lack safe surgery, limited by trained staff, anaesthesia and equipment.

**What is still unknown.** For many operations, who exactly benefits, and whether the new technologies improve what matters to patients beyond smaller cuts.

?? What did the 2002 sham-surgery trial of arthroscopic surgery for knee osteoarthritis (Moseley and colleagues) find?
- Surgery gave much more pain relief than a pretend operation.
- *Surgery gave no more pain relief than a pretend operation.
- The pretend operation caused more harm.
- Patients refused to take part.
>> Pain relief was similar, which showed that the benefit people felt was not due to the operation itself.

@@ clinical-history
say: The conversation in which a doctor asks what is wrong, how it started and what else is going on is often the single most useful step towards a diagnosis.
mixup: Taking a history is not filling in a form or reading out a checklist. The best histories follow what the patient says, and use open questions first and closed ones later, because the patient often holds the answer without knowing it matters.
real: Hampton and colleagues (1975) followed 80 patients who were new to a medical outpatient clinic in Britain. After the doctor had taken the history alone, the doctor's leading diagnosis matched the final one in 66 of the 80 patients, about 82%. Examination and tests added to the rest, but far less than most people expect.

## 1
Imagine a detective arriving at a scene. Before touching a thing, the detective talks to the witnesses: who saw what, when, in what order, what was different today. Most cases are half solved by the end of that conversation. Fingerprints and lab tests come later, and they are used to check the story, not to invent it.

A doctor at the start of a visit is that detective. The witness is you. The doctor asks what is wrong, when it began, whether it comes and goes, what makes it better or worse, what else you have noticed, what medicines you take, and what illnesses run in your family. Each answer rules some causes in and others out.

This is why a doctor may ask many questions before touching you. A pain that begins suddenly points one way, and a pain that creeps over months points another. The same chest ache could come from the heart, the lungs, the gullet or a pulled muscle, and the story is what tells them apart.

The conversation has a name: **taking a history**. It is the first step in how doctors reach a diagnosis.

?? Why do doctors ask many questions before they examine you?
- To waste time before the tests.
- *Because the story of what happened often points to the likely cause and tells them what to look for.
- Because they cannot see you.
- Because examination is not allowed first.
>> The history narrows the possible causes and guides the rest of the visit.

## 2
**A clinical history** is the structured account of a patient's problem, built from the patient's own words and from the doctor's questions. The usual parts are:

- **Presenting complaint**: the problem in the patient's own words.
- **History of the presenting complaint**: when and how it began, how it has changed, what makes it better or worse.
- **Past medical and surgical history**, and **family history**, which can point to inherited causes.
- **Drug history and allergies**: medicines of every kind, including herbal ones. This links to [[drug-interactions]] and [[side-effects]].
- **Social history**: work, home, smoking, alcohol, travel. A cough in a farmer, a miner or a recent traveller has different likely causes.
- **Systems review**: a quick run through other body systems.

For pain, a memory aid asks about site, onset, character, radiation (spreading), associated features, time course, what makes it worse or better, and severity.

**Why it matters.** Doctors and nurses begin most visits by asking what happened, and often the history alone points to the likely cause. It decides which examination to do ([[physical-examination]]) and which tests are worth doing ([[diagnosis-tests]]), and it supplies the list of possibilities used in [[differential-diagnosis]]. It also builds trust and shows what matters to the person.

**What it is not.** It is not a questionnaire to fill in mechanically, and it is not a substitute for examination or tests. Some conditions cannot be told from the history alone, and some patients cannot give one (a young child, a person who is unconscious or confused), in which case relatives, carers and records fill the gap.

**How to think about it.** Every answer is a clue that raises or lowers the chance of each possible cause. A doctor carries a set of "illness scripts", the typical story of each condition, and checks the patient's story against them. This ties directly to [[health-disease]]: knowing the many causes of disease tells a doctor what to ask about.

?? Which part of the history asks about medicines and allergies?
- The family history.
- The social history.
- *The drug history.
- The systems review.
>> The drug history lists medicines and allergies, which matters for diagnosis and for safe treatment.

## 3
**How answers move the odds (illustrative numbers).** Each answer in a history changes how likely a diagnosis is. The strength of a clue can be written as a **likelihood ratio** (LR): how many times more common that answer is in people with the condition than in people without it. An LR above 1 raises the chance; below 1 lowers it. The conversion uses odds: odds = probability / (1 − probability), post-test odds = pre-test odds × LR.

Take a middle-aged adult attending with chest pain. Suppose that, from what is known about such patients in this clinic, the chance of a heart cause is 10%. The odds are $0.10/0.90 = 0.111$. The likelihood ratios below are made up for teaching; real values come from studies.

| Answer | LR (illustrative) | Odds after | Probability after |
|---|---|---|---|
| Start | | 0.111 | 10.0% |
| Pain comes on with effort and eases with rest | 5 | 0.556 | 35.7% |
| Pain spreads to the arm | 3 | 1.667 | 62.5% |
| Pain can be reproduced by pressing the chest wall | 0.3 | 0.500 | 33.3% |

Three questions moved the chance from 10% to 62.5% and then back to 33%, without any test. This multiplication assumes the clues are independent of one another given the diagnosis, which is only roughly true; in practice, related clues overlap, and multiplying them overstates the evidence. It also shows why the order of questions matters less than the pattern they build.

**Open then closed.** "Is the pain sharp?" invites a yes or no and fits the doctor's idea. "Tell me about the pain" lets the patient describe it. Beckman and Frankel (1984) found that doctors often interrupted the patient's opening statement within about 18 seconds. Letting the patient finish usually takes under two minutes.

?? A clue has a likelihood ratio of 0.3. What does it do to the chance of the diagnosis?
- Raises it a lot.
- Leaves it unchanged.
- *Lowers it.
- Makes it certain.
>> An LR below 1 means the clue is less common in people with the condition, so it lowers the odds.

## 4
**Models of how doctors use the history.**

- **Hypothetico-deductive**: early on the doctor forms a few hypotheses, then asks questions that test them (Elstein and colleagues, 1978).
- **Pattern recognition**: experienced doctors match the story to a stored script, quickly and often correctly, but can be misled by atypical presentations.

**Structures that help.** The Calgary-Cambridge guide (Kurtz and Silverman, 1996) sets out communication steps: opening, gathering information, building the relationship, explaining and planning, closing. Checklists such as those for chest pain, headache or a fall prompt questions that signal danger ("red flags", such as a sudden severe headache or weight loss without trying).

**Where AI meets it.** Speech recognition and a [[language-model|language model]] can write up a consultation (ambient scribes; [[speech]], [[nlp-tasks]]); the risks include invented or omitted details ([[hallucination]]) and handling of recorded conversation ([[privacy]], [[personal-data]]). Tu and colleagues (2024) described a research system, AMIE, tuned for diagnostic conversation, and compared it with doctors in text consultations with actors playing patients. The link is loose: that setting is a simulation, and a model that sounds empathetic does not necessarily elicit the facts that change a decision.

?? What is a known risk of AI-written consultation notes?
- They can never be edited.
- *They may add or leave out details, so a clinician has to check them.
- They make recordings impossible.
- They remove the need for a history.
>> Language models can produce fluent text that contains errors, so review matters.

## 5
**What the field knows.** The history is the most informative single step in many settings. Hampton and colleagues (1975) found it led to the final diagnosis in 66 of 80 patients; later studies in other places found a lower but still large share, and the numbers depend on the clinic and the illness. Good communication improves how complete the history is, and how well the patient follows the plan.

**Open problems.**

- **How much history is enough?** For common problems a short targeted history may do; how to tell in advance is not settled.
- **Bias.** Listening time and how symptoms are interpreted can differ with a patient's sex, race, language or age.
- **AI conversation.** Tu and colleagues (2024) showed promise in simulated consultations. Missing is evidence on real patients, across languages, and on whether such tools help doctors or add errors.
- **Privacy.** Recording and processing consultations raises questions on consent and use of the data for training ([[privacy]]).

**What is still unknown.** How much of the human conversation can be shared with a machine without losing what makes the history work: attention, trust and the chance to hear what the patient did not know to say.

?? What did Hampton and colleagues (1975) find about the history?
- It was almost never useful.
- *The history alone led to the final diagnosis in most patients, 66 of 80.
- Tests were always needed to reach a diagnosis.
- The examination found the cause in nearly every patient.
>> In their outpatient study, the history alone pointed to the eventual diagnosis in about 82%.

@@ physical-examination
say: Symptoms are what a patient feels and signs are what a doctor finds by looking, touching, listening and measuring, and the two together point towards a cause.
mixup: A symptom is not a mild sign and a sign is not a serious symptom. The difference is who notices: a symptom is reported by the patient, such as feeling breathless, while a sign is observed by someone else, such as a fast breathing rate. Some things are both, but they are different pieces of evidence.
real: In 1816 the French physician René Laennec, at the Necker Hospital in Paris, rolled a sheet of paper into a tube to listen to a young woman's chest, out of modesty about placing his ear on her. He found he could hear the heart and lungs more clearly. He went on to make a wooden tube, named it the stethoscope, and described many chest sounds and their link to disease in a book published in 1819.

## 1
Picture a mechanic hearing your story about a car: "it shudders when I brake". The mechanic nods, then lifts the bonnet, looks at the tyres, listens to the engine, and taps the brake disc. What you described is one piece of the puzzle. What the mechanic finds with eyes, hands and ears is another.

A doctor's examination is the same. The story you tell, such as tiredness, pain or breathlessness, is made of **symptoms**: things you feel. When the doctor looks at your skin, feels your belly, listens to your chest or takes your pulse, what is found are **signs**: things someone else can observe.

Often the two match: you feel breathless, and the doctor sees fast breathing. Sometimes they disagree, and that is a clue too. A person may feel well with a sign of high blood pressure, or feel dreadful with a normal examination.

Together, symptoms and signs point towards a cause, and the tests that follow are chosen to confirm or exclude it.

?? Which of these is a sign rather than a symptom?
- A feeling of nausea.
- A headache.
- *A rash that the doctor sees on the skin.
- Feeling tired.
>> A sign is something observed or measured by someone else, such as a visible rash.

## 2
**Symptoms** are what a patient experiences and reports: pain, tiredness, nausea, dizziness. **Signs** are what the clinician finds on examination: swelling, a lump, a rash, a fast pulse, an abnormal sound in the chest, reduced reflexes. A group of symptoms and signs that go together is a **syndrome**.

The classic examination uses four techniques in a set order.

- **Inspection**: looking (colour, shape, movement, breathing).
- **Palpation**: touching (warmth, lumps, tenderness, the pulse).
- **Percussion**: tapping and listening to the note (dull over fluid, hollow over air). Leopold Auenbrugger described this in 1761.
- **Auscultation**: listening with a stethoscope to the heart, lungs and bowel.

To these are added measurements: pulse, blood pressure, breathing rate, temperature and oxygen level, the simplest numbers the body gives.

**Why it matters.** Looking, feeling and listening are part of most clinic visits, and signs such as swelling or a heart murmur add to what the patient reports. A sign can be objective evidence for something the patient cannot feel (high blood pressure often has no symptoms), can reveal severity, and can show danger. It also reassures: many patients with worrying symptoms have a normal examination.

**What it is not.** It is not a fixed routine done the same way for everybody. The history decides what to look for ([[clinical-history]]), so a person with a cough gets a thorough chest examination and a different problem gets a different one. Nor is it infallible: signs can be missed, misread or vary between examiners.

**How to think about it.** Think of each sign as a clue with a strength. Some signs are highly specific, such as a particular rash for a particular infection. Others are common in many conditions and add little. This is the same logic as any test: how often the sign is present in people with the disease, and how often in people without ([[sensitivity-specificity]]). The examination is therefore part of [[diagnosis-tests]] in the broad sense, and it feeds the ranking of possibilities in [[differential-diagnosis]].

?? A patient says they feel feverish and the thermometer reads 39.2 degrees Celsius. Which is the symptom and which the sign?
- Both are symptoms.
- Both are signs.
- The feeling is a sign and the reading is a symptom.
- *The feeling of fever is a symptom and the measured temperature is a sign.
>> What the patient feels is a symptom, and what is measured by someone else is a sign.

## 3
**Do two examiners agree? Cohen's kappa by hand.** Two doctors examine the same 100 patients and each decides whether a particular sign is present.

| | Doctor B: present | Doctor B: absent | Total |
|---|---|---|---|
| Doctor A: present | 40 | 10 | 50 |
| Doctor A: absent | 10 | 40 | 50 |
| Total | 50 | 50 | 100 |

- **Observed agreement**: they agree on $40 + 40 = 80$ patients, so $p_o = 0.80$.
- **Agreement expected by chance**: if each said "present" half the time at random, they would agree by chance on $0.5 \times 0.5 + 0.5 \times 0.5 = 0.50$, so $p_e = 0.50$.
- **Kappa**: $\kappa = (p_o - p_e)/(1 - p_e) = (0.80 - 0.50)/(0.50) = 0.60$.

Kappa measures agreement beyond chance: 1 is perfect, 0 is no better than chance. An 80% raw agreement looks impressive, but half of it could be luck. Many classical signs have kappas of roughly 0.3 to 0.7 across studies, so two careful doctors do not always find the same thing.

**How strong is a sign? A worked example with made-up figures.** Suppose abdominal tenderness at one spot is found in 80 of 100 people with a particular problem and in 30 of 100 people without it.

- Sensitivity $= 80/100 = 0.80$.
- Specificity $= 70/100 = 0.70$ (70 of 100 without the problem lack the sign).
- Positive likelihood ratio $= 0.80/0.30 = 2.67$.
- Negative likelihood ratio $= 0.20/0.70 = 0.29$.

So finding the sign roughly multiplies the odds by 2.7, and its absence cuts the odds to under a third. That is useful, but not decisive: if the chance beforehand was 10% (odds 0.111), a positive sign gives odds 0.296, or 22.9%. Signs shift probabilities; they rarely end the discussion on their own.

?? Two examiners agree on 80% of patients, and agreement expected by chance is 50%. What is kappa?
- 0.80
- 0.30
- *0.60
- 0.50
>> Kappa is (0.80 − 0.50)/(1 − 0.50) = 0.60.

## 4
**Reliability and accuracy.** Both matter. A sign can be reproducible without being accurate (two doctors agree and are both wrong). The Rational Clinical Examination series (JAMA, from 1992) and McGee's textbook *Evidence-Based Physical Diagnosis* collect likelihood ratios for signs, showing that some well-loved signs add little. Known pitfalls are observer variation, context bias (knowing the history colours what you think you find), technique, and patient factors such as age and body size.

**Technology moves to the bedside.** Pocket ultrasound lets clinicians look at the heart, lungs and belly during the examination. Smartphones and watches can record a heart rhythm. Do these change decisions, and how much training do they need? Trained hands do well; learners vary.

**Where AI meets it.** Sensors give signals and images, which is where [[classification]] and [[detection]] work. Watches use models to flag an irregular heart rhythm: the Apple Heart Study (Perez and colleagues, 2019) enrolled hundreds of thousands of people, and among notified people who went on to wear a monitoring patch, about a third showed atrial fibrillation. Algorithms on digital stethoscope recordings, [[medical-imaging|ultrasound]] and skin photographs are being tested. The link is loose: much of a clinician's examination is a quick overall impression ("looks unwell") from many cues at once, and a model trained on one signal does not capture that. Devices trained on one group may also perform worse on another ([[fairness]]).

?? Why is high raw agreement between examiners not enough to show that a sign is reliable?
- Because agreement can never be measured.
- *Because some agreement happens by chance, and kappa corrects for it.
- Because examiners should disagree.
- Because signs cannot be seen.
>> Chance alone produces agreement, so reliability is judged beyond chance.

## 5
**What is known.** Examination remains a core clinical skill (percussion in 1761, the stethoscope in 1816). Evidence gathered since the 1990s shows which signs shift probabilities most and which are unreliable. Many classical signs are weaker than teaching suggests, while a few simple findings, such as pulse, breathing rate or a quick look at the patient, link strongly to outcome.

**Open problems.**

- **Value of the traditional examination.** In a world of scans, how much does the hands-on examination add? Trials of its added value are few.
- **Point-of-care devices.** Handheld scanners and sensors may produce harmless findings that lead to unnecessary tests ([[overdiagnosis]]); how they change decisions is still being studied.
- **Fairness.** Signs look different on different skin tones, and pulse oximeters have been found in several studies to read less accurately on darker skin. Correcting this is an open task.
- **AI.** Models can match clinicians in narrow tasks such as spotting heart rhythm problems. Whether human-plus-tool care improves outcomes in routine practice is still being tested.

**What is still unknown.** How to combine the clinician's overall impression with measured data, and how to keep bedside skills useful when more of the work moves to machines.

?? What problem has been reported with some pulse oximeters?
- They cannot measure pulse.
- *Several studies found they can read less accurately on darker skin.
- They only work in children.
- They cannot be used at home.
>> Measurements that depend on light passing through skin can be affected by skin tone, which raises a fairness problem.

@@ differential-diagnosis
say: A doctor lists the several conditions that could explain the findings, ranks them by how likely and how dangerous they are, and uses tests to rule them in or out.
mixup: The most likely cause is not always the one to act on first. A rare condition that would be deadly if missed has to be considered, and often excluded, even when it is not the top guess, so the list is ranked by likelihood and by danger.
real: A study of cases in US adult outpatients by Singh and colleagues (2014) estimated that about 1 in 20 (roughly 5%) of adults seen in outpatient care in the United States each year experiences a diagnostic error, many of which could be harmful. Work on such errors, for instance by Graber and colleagues (2005), found that faulty reasoning, such as settling on one answer too early, contributed in most of the cases reviewed.

## 1
Imagine a lock that will not open and a ring of keys. A sensible person does not try one key and give up, and does not try every key in a random order. They look at the lock, guess which keys are likely to fit, try those first, and keep one eye on the keys that are unlikely but would be a disaster to miss, such as the key to a room where someone is trapped.

A doctor facing symptoms does the same. Many illnesses look alike at first, so the doctor writes a list of conditions that could explain the story, puts the likely ones near the top, and makes sure the dangerous ones are not forgotten.

That list-and-narrow approach is called **differential diagnosis**.

?? Why does a doctor keep a rare but dangerous condition on the list?
- Because rare conditions are usually the answer.
- *Because missing a dangerous condition can cause serious harm, so it needs to be excluded even if unlikely.
- Because lists should be long.
- Because it makes tests unnecessary.
>> The cost of missing a dangerous cause can be so high that it deserves attention beyond its probability.

## 2
A **differential diagnosis** is the list of conditions that could explain a patient's problem, ranked and then narrowed. The word "differential" refers to telling like from like, differentiating. The process is:

1. **Gather the clues**: the history ([[clinical-history]]) and examination ([[physical-examination]]).
2. **Generate possibilities** from knowledge of conditions that produce those findings.
3. **Rank them** by how *likely* each is and how *dangerous* it would be to miss.
4. **Test** the list with questions, examination and investigations ([[diagnosis-tests]]).
5. **Revise** after every new finding, and stop when one explanation is clearly ahead or the dangerous ones are excluded.

**How likely a condition is before testing** depends on how common it is in this kind of patient: the [[base-rates]]. The saying "when you hear hoofbeats, think of horses, not zebras" captures it, and Hickam's dictum reminds that a patient may have more than one condition at once.

**Where you meet it.** Clinicians list what could explain the symptoms, then use history and tests to narrow the list, and decision-support tools can suggest options to consider. In an emergency the list is built quickly and the dangerous causes are tested for first ([[triage]] borrows this logic in a minute or two).

**What it is not.** It is not a vote among equally good answers, and it is not fixed: "no diagnosis yet" is an honest outcome.

**How to think about it.** Think of the list as a set of probabilities that always sums to one, and every new clue redistributes them. The quality of a diagnostician lies in knowing which clue will move the probabilities most, and in deciding when the leading explanation is certain enough to act on. This is the practical form of Bayesian reasoning (see [[bayes]]).

?? What two things rank the conditions on a differential list?
- Cost and speed.
- *How likely each is and how dangerous it would be to miss.
- How rare each is and how new.
- The age of the doctor and the age of the patient.
>> Likelihood decides what is probably true, and danger decides what must not be missed.

## 3
**Updating a list by hand (illustrative numbers).** A young adult has sudden sharp chest pain on one side and some breathlessness. Suppose that, for people like this who present to a clinic, doctors would put the starting chances roughly like this (made-up for teaching):

Starting chances for people like this (made up): chest wall strain 50%, anxiety with fast breathing 20%, chest infection with pleurisy 15%, collapsed lung (pneumothorax) 5%, blood clot in the lung (pulmonary embolism) 5%, other 5%.

Now the examiner finds **reduced breath sounds on one side**. Suppose the chance of that finding in each condition is: chest wall strain 2%, anxiety 1%, chest infection 30%, collapsed lung 80%, blood clot 5%, other 5%.

Multiply each prior by its likelihood, add them up, and divide (Bayes' rule):

| Cause | Prior × chance of finding | New probability |
|---|---|---|
| Chest wall strain | $0.50 \times 0.02 = 0.0100$ | 9.8% |
| Anxiety | $0.20 \times 0.01 = 0.0020$ | 2.0% |
| Chest infection | $0.15 \times 0.30 = 0.0450$ | 44.1% |
| Collapsed lung | $0.05 \times 0.80 = 0.0400$ | 39.2% |
| Blood clot | $0.05 \times 0.05 = 0.0025$ | 2.5% |
| Other | $0.05 \times 0.05 = 0.0025$ | 2.5% |
| **Total** | $0.1020$ | 100% |

One finding moved the collapsed lung from 5% to 39% and the commonest cause, chest wall strain, from 50% to under 10%. A chest X-ray or ultrasound is now the sensible way to separate the two leaders. The blood clot, though low at 2.5%, is dangerous, so it may still need ruling out by other means: danger matters as well as probability.

?? In the table, why did the probability of chest wall strain fall after the new finding?
- Because chest wall strain became less common in the world.
- *Because reduced breath sounds are rare in chest wall strain, so the finding favours other causes.
- Because the doctor stopped considering it.
- Because the finding was incorrect.
>> A finding that is much less common in one condition than in others lowers that condition's share of the probability.

## 4
**Reasoning modes.** Doctors use more than one:

- **Pattern recognition**: instant matching to a familiar illness, fast and mostly right for common problems.
- **Rule-based**: validated clinical decision rules that combine findings into a risk.
- **Bayesian**: explicit pre-test and post-test probabilities with likelihood ratios, which most clinicians do only roughly.

**Choosing the test.** A test helps most when the probability is in the middle zone: at 2% or 98% a result rarely changes what you do. See [[value-of-information]] and [[decision-networks]].

**Errors in reasoning.** Graber and colleagues (2005) reviewed 100 cases of diagnostic error and found cognitive factors contributed in about three quarters. Well-described traps are anchoring on the first idea, premature closure, availability (overweighting what is memorable), confirmation, and diagnosis momentum (a label passed from clinician to clinician becomes fact). Countermeasures include asking "what else could this be?", asking "what is the worst thing it could be?", second opinions, and watching how the patient evolves.

**Where AI meets it.** The differential is a classic AI problem. The medical [[expert-systems]] INTERNIST-1 (Miller, Pople and Myers, 1982) and DXplain held thousands of disease-finding links and ranked diagnoses; later work used [[bayes-nets|Bayesian networks]]. Kanjee, Crowe and Rodman (2023) found that GPT-4 included the final diagnosis in its list in about 64% (45 of 70) of difficult published cases. Goh and colleagues (2024) ran a randomised trial in which doctors given a language model did not make significantly better diagnostic decisions than doctors with usual resources, although the model alone scored higher. The analogy is loose: puzzle cases are not messy real patients, models can state wrong answers with confidence ([[hallucination]], [[calibration]]), and a list of plausible ideas does not say which question to ask next.

?? According to the trial of Goh and colleagues (2024), what happened when doctors were given a language model to help with diagnosis?
- Their accuracy improved greatly.
- Their accuracy fell sharply.
- *Their accuracy was not significantly better than with usual resources, even though the model alone scored higher.
- The doctors refused to use it.
>> How clinicians use a tool can limit the benefit, even when the tool alone performs well on the task.

## 5
**What is known.** Good diagnosis blends knowledge, probability and attention to danger. Singh and colleagues (2014) estimated that about one in twenty US outpatient adults experiences a diagnostic error each year, and Graber and colleagues (2005) tied many errors to thinking, not missing knowledge.

**Open problems.**

- **Teaching reasoning.** Teaching about biases has shown mixed effects on real performance.
- **Measuring diagnostic quality.** Error is hard to count because many diagnoses are never confirmed.
- **Decision support.** Language models are fluent and widely available, but evidence of better patient outcomes is thin (Goh and colleagues, 2024).
- **Calibration.** A useful assistant should say how sure it is and be right about that; language models are often over-confident ([[calibration]]).
- **Fairness.** Differences in how symptoms are heard and recorded can lead to different lists for different patients ([[fairness]]).

**What is still unknown.** How best to combine human judgement and machine suggestions, and what mix of speed and care gives the fewest harmful misses.

?? Why is "time is a test" a useful idea in differential diagnosis?
- Because waiting always cures the patient.
- *Because watching how the illness changes over hours or days can separate conditions that looked alike at first.
- Because tests are never needed.
- Because it removes the need for a list.
>> The course of an illness is itself information, so reassessing later can sharpen or change the list.

@@ triage
say: Triage sorts patients by how urgent their need is, so that the sickest are seen first and the whole waiting room is treated safely.
mixup: Triage is not first come, first served, and it is not a judgement of who deserves care. It is a quick estimate of who will be harmed most by waiting, and most patients sorted as less urgent still get seen, just later.
real: The word comes from the French verb trier, to sort. The French army surgeon Dominique-Jean Larrey, who served in Napoleon's armies, is credited with organising the rapid removal and treatment of wounded soldiers by the seriousness of their wounds rather than rank, using light horse-drawn ambulances he called flying ambulances, in the 1790s.

## 1
Imagine a waiting room with five people. One has a sore throat. One has a twisted ankle. One has a small cut. One is having trouble breathing and has a grey face. The fifth has just arrived with a deep wound that is bleeding fast.

If the nurse called them in the order they came through the door, the person bleeding might wait behind someone with a sore throat. That would be fair in a bakery queue, and terrible in an emergency. So the nurse makes a quick check of each person, and sends the one who will be hurt most by waiting to the front.

This is called **triage**. It does not mean the others are ignored. Each person is placed in a group by how urgent their need is, and each group has a target time to be seen. Someone who arrived later may well be seen first, and a good system watches those who wait to see that they do not get worse.

?? Why is someone who arrived later sometimes seen before you in an emergency department?
- Because they paid more.
- *Because they were judged to need care sooner, since waiting would harm them more.
- Because the queue is random.
- Because the staff prefer them.
>> Triage orders care by urgency of need, not by arrival time.

## 2
**Triage** is the process of quickly sorting patients by the urgency of their need, so that scarce staff, time and equipment go first to those who will benefit most from immediate attention. It is used in emergency departments, by ambulance crews at the roadside, by telephone helplines, and in disasters.

**Typical steps.** A trained nurse or paramedic takes a very short history ([[clinical-history]]), a few quick measurements (pulse, breathing rate, blood pressure, oxygen level, temperature, how alert the patient is), and assigns a category. Most systems have five levels, for example:

| Level | Meaning | Typical target time |
|---|---|---|
| 1 | Immediate, life-threatening | at once |
| 2 | Very urgent | about 10 minutes |
| 3 | Urgent | about an hour |
| 4 | Standard | a couple of hours |
| 5 | Non-urgent | longer, or redirected |

The Manchester Triage System (introduced in the UK in 1994) and the Emergency Severity Index (used in many US hospitals) are widely used five-level schemes. In mass-casualty events, a simpler scheme sorts people into immediate, delayed, minor and expectant groups.

**What it is not.** It is not a diagnosis. The nurse is not deciding what is wrong but how fast it needs attention. It is also not final: patients are re-checked, and anyone who worsens is moved up.

**How to think about it.** Triage asks "who is likely to get worse, and how fast, if they wait?" Triage ranks patients by how fast they are likely to get worse, which is a quick, short-term [[prognosis]]. It borrows the logic of [[differential-diagnosis]], weighing how likely and how dangerous a problem is, but does it in a minute, using the simplest clues in [[diagnosis-tests]].

?? What does triage decide?
- Which illness a patient has.
- *How urgently a patient needs care.
- Which patients deserve care.
- Which doctor will treat them.
>> Triage assigns urgency, not a diagnosis and not worth.

## 3
**A queue by hand.** Five patients arrive one after another, A to E. Each needs a different amount of a clinician's time. Patient C is critically ill; E is urgent; A, B and D are minor. (Times are made up.)

| Patient | Urgency | Time with clinician (min) |
|---|---|---|
| A | minor | 10 |
| B | minor | 20 |
| C | critical | 30 |
| D | minor | 10 |
| E | urgent | 20 |

**First come, first served** (A, B, C, D, E) with one clinician. Each waits for those before:

- A waits 0, B waits 10, C waits 30, D waits 60, E waits 70.
- Average wait: $(0 + 10 + 30 + 60 + 70)/5 = 34$ minutes.
- The critical patient C waits 30 minutes, and the urgent patient E waits 70.

**Triage order** (C, E, A, B, D: by urgency, then by arrival within each level):

- C waits 0, E waits 30, A waits 50, B waits 60, D waits 80.
- Average wait: $(0 + 30 + 50 + 60 + 80)/5 = 44$ minutes.

Triage made the *average* wait longer, from 34 to 44 minutes, because the order no longer packs short jobs first. But it cut the critical patient's wait from 30 minutes to none, which is the point: triage accepts a worse average for a much better outcome for the worst off.

**How good is a sorting tool? A count.** Suppose a new tool is tried on 1,000 patients, of whom 100 truly needed urgent care. It flags 120 patients as urgent, of whom 90 truly were.

| | Truly urgent | Not urgent | Total |
|---|---|---|---|
| Flagged urgent | 90 | 30 | 120 |
| Not flagged | 10 | 870 | 880 |

- Sensitivity $= 90/100 = 90\%$: it catches nine in ten of the urgent patients.
- Specificity $= 870/900 = 96.7\%$.
- Positive predictive value $= 90/120 = 75\%$.
- Negative predictive value $= 870/880 = 98.9\%$.

Ten urgent patients were missed (under-triage), and thirty were sent forward unnecessarily (over-triage). Systems usually accept more over-triage than under-triage, because missing a sick patient costs more.

?? In the queue example, what did triage do to the critical patient's wait and to the average wait?
- Raised both.
- Lowered both.
- *Cut the critical patient's wait from 30 minutes to none, while the average wait rose from 34 to 44 minutes.
- Left both unchanged.
>> Triage trades a longer average wait for much faster care for the sickest.

## 4
**Triage tools.**

Tools in use include the Manchester Triage System (flowcharts by presenting problem), the Emergency Severity Index (is a life-saving action needed, and how many resources), START for mass casualties, early warning scores such as NEWS2 (seven routine bedside measurements summed to flag likely deterioration) and scripted telephone triage.

**Known problems.**

- **Crowding and hidden risk**: when departments are full, even correct triage cannot get people seen on time, and some serious conditions look mild at first, so reassessment matters.
- **Variation**: triagers differ, and some studies report patterns by age, sex or ethnic group in the urgency assigned for the same complaint. The evidence is mixed.
- **Disaster ethics**: in extreme shortages, such as ventilator allocation in a pandemic, whom to prioritise is contested and ethical as well as medical.

**Where AI meets it.** Triage is a prediction problem on a few inputs: [[supervised|supervised models]] trained on hospital records to predict admission or intensive care have outperformed standard nurse triage on retrospective data (Raita and colleagues, 2019). An external study of a widely used sepsis prediction model (Wong and colleagues, 2021) found that it missed many cases and raised many false alarms, far worse than its developer reported. The loose point of the link: a score that works where it was built may not elsewhere, so local [[calibration]] matters, and a model trained on past decisions can repeat past differences ([[fairness]]).

?? What did the external check of a widely used sepsis prediction model (Wong and colleagues, 2021) show?
- It worked better than its developer reported.
- *It performed much worse than reported, missing many cases and raising many false alarms.
- It was never used in hospitals.
- It could not read numbers.
>> A prediction tool can fail when moved to settings different from where it was developed, so local testing matters.

## 5
**What is known.** Sorting by urgency is standard from the roadside to the emergency department. Five-level systems predict admission and death in the expected direction, though agreement between triagers is only moderate and under-triage remains a cause of harm.

**Open problems.**

- **Better risk tools.** Retrospective results look good (Raita and colleagues, 2019), but whether such tools change outcomes in practice is rarely tested.
- **Safe use of automated tools.** Wong and colleagues (2021) showed how a tool can fail outside its development setting; local validation and ongoing [[monitoring]] are active areas.
- **Fairness.** Studies report differences in assigned urgency by sex, race and age in some settings; whether they reflect bias or true need is debated.

**What is still unknown.** The best balance between over- and under-triage, and how to keep fast sorting fair, accurate and safe when hospitals are at their busiest.

?? Why do triage systems usually accept more over-triage than under-triage?
- Because over-triage is cheaper.
- *Because missing a seriously ill patient is usually more harmful than seeing someone sooner than needed.
- Because under-triage never happens.
- Because nurses are told to ignore danger.
>> The harm of missing a seriously ill patient generally outweighs the cost of extra urgency.

@@ prognosis
say: Prognosis is the expected course of an illness: how likely it is to get better, stay the same or worsen, and over what time.
mixup: A prognosis is not a prediction of what will happen to you in particular. It describes what happens on average to people like you, so "median survival of eight months" does not mean you will live eight months, and half of such patients live longer.
real: In 1982 the biologist Stephen Jay Gould was diagnosed with abdominal mesothelioma, for which the reported median survival was eight months. He reasoned from the shape of the survival curve, which has a long right tail, that he might be in it, wrote about it in "The Median Isn't the Message" (1985), and lived about twenty more years, dying in 2002 of a different cancer.

## 1
Imagine asking a weather forecaster what to expect. "Seventy per cent chance of rain" does not tell you whether it will rain on you. It tells you that on days like this one, it rains on about seven in ten. You decide whether to take an umbrella from that.

A doctor's outlook works the same way. It comes from what happened to many earlier patients with the same illness, age, stage and treatment. "About half of people with this are alive five years later" is a statement about groups of people like you. It helps you plan, but leaves room for you: a few do much better than average, a few worse.

This forecast of how an illness is likely to go is called its **prognosis**.

?? "Half of people with this illness live more than five years." What does this say about one patient?
- That the patient will die at five years.
- That the patient will live exactly five years.
- *That the patient's own time cannot be known, but half of similar patients live longer.
- That the doctor made a mistake.
>> A prognosis describes a group, so one person may fall well above or below the middle.

## 2
**Prognosis** (from the Greek for "foreknowledge") is the expected course and outcome of a condition: will it clear up, stay as it is, relapse, cause disability, or shorten life, and over what time. It is usually expressed in one of these ways:

- **A probability**: "about 9 in 10 people recover within a fortnight".
- **A survival figure**: "five-year survival is 60%", meaning that 60 in 100 are alive five years after diagnosis.
- **A typical time**: "median survival", the time by which half have died.

**Why it matters.** Doctors use outlook estimates to plan treatment and to talk with patients and families. A good prognosis may support watchful waiting; a poor one may shift care towards comfort ([[palliative-care]]). [[triage]] uses a quick short-term form of it, and [[clinical-risk-scores]] turn it into a number.

**What it is not.** Prognosis is not diagnosis and not treatment. It differs from a **predictive factor**, which says who will benefit from a particular treatment.

**How to think about it.** Think of prognosis as a curve: for a group of similar people, what share are still well, or alive, at each point in time? A single number such as median survival squashes the curve and loses the tail. An honest prognosis includes how uncertain it is ([[uncertainty]]).

?? Which of these is a prognostic statement?
- "You have a bacterial chest infection."
- "This tablet will lower your blood pressure."
- *"Most people with this kind of sprain are walking normally within about a month."
- "The scan shows a shadow in the lung."
>> Prognosis concerns the likely future course, not the present diagnosis or the treatment.

## 3
**Building a survival curve by hand: Kaplan-Meier.** Ten patients are followed after diagnosis, in months. A death is marked D. Some patients are still alive when we last heard from them, or have moved away: their time is **censored** (marked C), meaning we know only that they survived at least that long. (The numbers are made up.)

| Patient | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Months | 2 | 3 | 4 | 5 | 6 | 8 | 9 | 11 | 12 | 14 |
| Outcome | D | C | D | D | C | D | D | C | D | C |

At each death time, the chance of surviving *that moment* is (number at risk − 1)/(number at risk). Multiply these as you go. Patients who are censored leave the "at risk" group but do not count as deaths.

| Month | At risk just before | Deaths | Survival so far |
|---|---|---|---|
| 2 | 10 | 1 | 9/10 = 0.900 |
| 4 | 8 | 1 | 0.900 × 7/8 = 0.7875 |
| 5 | 7 | 1 | 0.7875 × 6/7 = 0.675 |
| 8 | 5 | 1 | 0.675 × 4/5 = 0.540 |
| 9 | 4 | 1 | 0.540 × 3/4 = 0.405 |
| 12 | 2 | 1 | 0.405 × 1/2 = 0.2025 |

The curve stays flat at the censored months 3, 6, 11 and 14, because no one died then. Each censored patient leaves the at-risk group: month 4 has 8 at risk, not 9.

- **Median survival**: the first time the curve drops to 0.5 or below. It is 0.540 at month 8 and 0.405 at month 9, so the median is **9 months**.
- **Survival at 5 months**: 0.675, so about 67.5% of patients like these are alive at 5 months.
- **Conditional survival**: given that someone has already survived 2 months, the chance of surviving to month 5 is $0.675/0.900 = 0.75$. Prognosis improves as time passes for those who do well.

?? In the table, why does the survival figure not change at month 3?
- Because everyone survived.
- *Because the only event that month was a censored patient, not a death.
- Because the table is wrong.
- Because deaths are only counted at month 2.
>> Censored patients leave the at-risk group but do not lower the survival estimate.

## 4
**Prognostic factors and models.** A prognostic model combines several factors to estimate an individual's risk. The usual statistical frame for time-to-event data is the **Cox proportional hazards model** (Cox, 1972):

$$h(t \mid x) = h_0(t)\,\exp(\beta_1 x_1 + \dots + \beta_p x_p),$$

where $h(t)$ is the hazard, the instantaneous event rate among those still event-free, $h_0(t)$ is a baseline hazard of unspecified shape, and each $\exp(\beta_i)$ is a hazard ratio. The model assumes proportional hazards, which should be checked. For an outcome at a fixed time, logistic regression is used ([[logistic]], [[regression]]).

**Judging a model.** *Discrimination* asks whether it ranks those who will have the outcome above those who will not (C-statistic, the area under the ROC curve; 0.5 is chance). *Calibration* asks whether predicted risks match observed frequencies: of 100 people given 20%, do about 20 have the event? A model can discriminate well and be badly calibrated, which matters when an actual number is quoted to a patient ([[calibration]]).

**Common problems.**

- **Overfitting** with too few events for the number of factors ([[cross-validation]]).
- **Lead-time bias**: earlier diagnosis makes survival look longer without changing the date of death.
- **Self-fulfilling prognosis**: a gloomy forecast leads to less treatment, which produces the poor outcome predicted.

**Clinicians' own estimates.** Christakis and Lamont (2000) asked doctors referring patients to hospice care to estimate survival and then followed the patients: the doctors overestimated survival by a factor of about five on average.

**Where AI meets it.** Prognosis is a [[supervised|supervised]] prediction task on [[time-series]] of records. Rajkomar and colleagues (2018) trained deep networks on whole hospital records to predict outcomes such as death in hospital, and reported better discrimination than traditional scores; neural networks have also been extended to survival analysis (DeepSurv, Katzman and colleagues, 2018). The links are loose: high discrimination does not show a model helps patients, models predict what happens *with* usual care, and a model may be miscalibrated at another hospital ([[fairness]], [[uncertainty]]).

?? What is the difference between discrimination and calibration of a prognostic model?
- They are the same thing.
- *Discrimination is ranking who is at higher risk; calibration is whether the stated risks match the observed frequencies.
- Discrimination is about drugs and calibration about surgery.
- Calibration is about time and discrimination about age.
>> A model can rank people well and still quote risks that are too high or too low.

## 5
**What is known.** Survival analysis (Kaplan and Meier, 1958; Cox, 1972) describes outcomes over time with incomplete follow-up. The PROGRESS series (Hemingway and colleagues, 2013) set out prognosis research as a field: describing outcomes, finding prognostic factors, building models, and finding who responds to treatment.

**Open problems.**

- **Honest communication.** Doctors tend to over-estimate (Christakis and Lamont, 2000). Ways to present ranges and tails, not just a median, are still being tested.
- **Prediction versus treatment.** A model built from usual care may be wrong when care changes; separating prognosis from treatment effect needs causal methods ([[causal-graphs]]).

**What is still unknown.** How to give each person an honest, understandable picture of a future that is genuinely uncertain, and how to learn from groups without turning the group's average into one person's fate.

?? Why did Gould look beyond the median survival figure for his illness?
- Because the median was calculated wrongly.
- *Because the median gives the middle of the group but hides the long right tail where some patients live much longer.
- Because he did not understand statistics.
- Because the figure was too optimistic.
>> The median does not show the spread of survival, and his own features suggested he might be in the long tail.

@@ sensitivity-specificity
say: Sensitivity is the share of people with a condition whom a test catches, and specificity is the share of healthy people whom it correctly clears.
mixup: A test that is "95% accurate" does not mean that 95% of positive results are right. How trustworthy a positive result is depends on how common the illness is as well as on the test, and for a rare illness most positives can be false alarms.
real: In 1982 the American physician David Eddy reported asking doctors a question about breast screening: for women in a group where 1% have cancer, a mammogram detects 79% of cancers and gives a false alarm in 9.6% of healthy women; what is the chance that a woman with a positive result has cancer? The correct answer is under 8%, but most of the doctors he asked gave answers around 70 to 80%, confusing the test's sensitivity with the meaning of a positive result.

## 1
Imagine a metal detector at the beach. A very sensitive one beeps at nearly every buried coin, but also at bottle tops and rusty nails. A less sensitive one beeps mostly for real treasure but sometimes sleeps through a coin.

Now suppose only one patch in a thousand holds a coin. Even if the detector beeps by mistake on just one empty patch in twenty, there are so many empty patches that most beeps will come from junk. Dig when it beeps, but do not be surprised by a bottle top.

Medical tests behave in this way. A test has two qualities: how often it catches people who do have the condition (**sensitivity**), and how often it correctly stays quiet for people who do not (**specificity**). What a positive result means for you also depends on a third thing: how common the condition was to start with.

?? On a beach where real coins are very rare, why are most beeps from a good detector still false alarms?
- Because the detector is broken.
- *Because there are so many empty patches that even a small false alarm rate produces more false beeps than real finds.
- Because coins do not make metal sounds.
- Because most beeps are real.
>> When the thing sought is rare, even a small false-alarm rate applied to many healthy cases outnumbers the true detections.

## 2
Two rates describe a test, found by comparing it with the best available way of knowing the truth (the reference standard).

- **Sensitivity** = of people who truly have the condition, the share the test labels positive. It is the true-positive rate. A highly sensitive test misses few cases.
- **Specificity** = of people who truly do not have the condition, the share the test labels negative. It is one minus the false-positive rate. A highly specific test gives few false alarms.

Everything fits in a two-by-two table:

| | Has condition | Does not |
|---|---|---|
| Test positive | true positive (TP) | false positive (FP) |
| Test negative | false negative (FN) | true negative (TN) |

Sensitivity = TP / (TP + FN). Specificity = TN / (TN + FP).

**Two questions people really want answered** are different, and they use the *rows* of the table, not the columns:

- **Positive predictive value (PPV)**: of those who test positive, how many truly have the condition? TP / (TP + FP).
- **Negative predictive value (NPV)**: of those who test negative, how many truly do not? TN / (TN + FN).

Sensitivity and specificity describe the test. PPV and NPV describe what a result means for a patient, and they depend on how common the condition is in those tested ([[base-rates]]). These are the standard ways to describe a test ([[diagnosis-tests]]) and quantify the false-alarm problem in [[screening]].

**What it is not.** Neither rate alone is enough: a test that says "positive" for everyone has perfect sensitivity and no specificity.

**How to think about it.** A sensitive test that comes back negative helps *rule out* (it rarely misses); a specific test that comes back positive helps *rule in*. The memory aids SnNout and SpPin say this, roughly and not exactly.

?? A test misses 5 of every 100 people who have a condition. What is its sensitivity?
- 5%
- *95%
- 100%
- It cannot be calculated.
>> It catches 95 of 100, so sensitivity is 95%.

## 3
**The 95% test that is mostly wrong, by hand.** Take 10,000 people. The condition affects 1% of them. The test has sensitivity 95% and specificity 95%.

1. **People with the condition**: $10{,}000 \times 1\% = 100$. The test catches $100 \times 0.95 = 95$ (true positives) and misses 5 (false negatives).
2. **People without it**: $9{,}900$. The test clears $9{,}900 \times 0.95 = 9{,}405$ (true negatives) and wrongly flags $9{,}900 \times 0.05 = 495$ (false positives).

| | Has condition | Does not | Total |
|---|---|---|---|
| Test positive | 95 | 495 | 590 |
| Test negative | 5 | 9,405 | 9,410 |
| Total | 100 | 9,900 | 10,000 |

- **Overall accuracy** $= (95 + 9{,}405)/10{,}000 = 95\%$, which is why people say "95% accurate".
- **PPV** $= 95/590 = 16.1\%$: of 590 positives, only about one in six is real.
- **NPV** $= 9{,}405/9{,}410 = 99.95\%$.

The PPV of a positive result from this same test, by how common the condition is:

| How common | 0.1% | 1% | 5% | 20% | 50% |
|---|---|---|---|---|---|
| PPV | 1.9% | 16.1% | 50.0% | 82.6% | 95.0% |

**The same thing with odds.** The **likelihood ratio** for a positive result is sensitivity / (1 − specificity) $= 0.95/0.05 = 19$. At 1% prevalence the prior odds are $0.01/0.99 = 0.0101$, and $0.0101 \times 19 = 0.192$, a probability of 16.1%, the same answer. Retesting the positives with an independent test of the same quality multiplies the odds by 19 again: $0.192 \times 19 = 3.65$, or 78.5%. Raising specificity to 99% instead cuts false positives from 495 to 99 and lifts the PPV to $95/194 = 49.0\%$.

?? In the example, 590 people test positive. How many of them have the condition?
- 590
- 495
- *95
- 5
>> There are 95 true positives and 495 false positives among the 590 positive results.

## 4
**Definitions and relations.** With prevalence $\pi$, sensitivity $Se$ and specificity $Sp$:

$$\text{PPV} = \frac{Se\,\pi}{Se\,\pi + (1-Sp)(1-\pi)}, \qquad \text{NPV} = \frac{Sp\,(1-\pi)}{Sp\,(1-\pi) + (1-Se)\,\pi}.$$

Likelihood ratios: $LR^{+} = Se/(1-Sp)$ and $LR^{-} = (1-Se)/Sp$. Post-test odds equal pre-test odds times the LR. Sensitivity and specificity are meant to be properties of the test, though in practice they shift with the *mix* of patients (spectrum bias).

**Thresholds.** For numeric tests, one of sensitivity and specificity rises as the other falls with the cut-off. The **ROC curve** plots sensitivity against 1 − specificity across all cut-offs. Suppose (made up) a marker is normally distributed with mean 60 and standard deviation 10 in people with the condition, and mean 45 and standard deviation 10 in people without it. At cut-offs 45, 50, 55 and 60, sensitivity is 0.93, 0.84, 0.69 and 0.50, and specificity is 0.50, 0.69, 0.84 and 0.93; Youden's $J = Se + Sp - 1$ is highest (0.53) at cut-offs 50 and 55.

The area under the ROC curve (AUC) is the chance that a randomly chosen person with the condition has a higher value than one without; here it is $\Phi(15/(10\sqrt{2})) = 0.856$. The best cut-off depends on the cost of a miss against the cost of a false alarm.

**Biases in accuracy studies.** *Spectrum bias*: testing on obvious cases and healthy volunteers flatters a test. *Verification bias*: only some patients get the reference test. Reporting follows STARD (2003, updated 2015).

**Where AI meets it.** This is the evaluation language of [[classification]]. **Recall** is sensitivity, **precision** is PPV, and ROC-AUC is the same quantity. The "accuracy paradox" is the beach example: on rare classes a model can score 99% accuracy by always predicting "no". Choosing a decision threshold is the cut-off problem, and equal sensitivity and specificity across groups is one fairness criterion ([[fairness-definitions]], [[test-bias-fairness]]). The analogy is loose in practice: model evaluations often use convenient datasets, not a defined clinical population.

?? Which change raises PPV most when a condition is rare?
- Raising sensitivity from 95% to 99%.
- *Raising specificity so there are fewer false positives.
- Testing more healthy people.
- Using a lower cut-off.
>> With a rare condition, false positives come from the large healthy group, so fewer false alarms matter most for PPV.

## 5
**What is known.** The terms are usually credited to Yerushalmy (1947), and Hanley and McNeil (1982) set out how to interpret areas under the ROC curve. Eddy (1982) showed that doctors often confuse sensitivity with PPV, and Gigerenzer and colleagues (2007) reviewed evidence that natural frequencies, such as counts out of 10,000 people, help doctors and patients reason correctly far more than percentages.

**Open problems.**

- **Weighing misses against false alarms.** There is no single right balance; it depends on how bad the missed illness is, how bad a false alarm's follow-up is, and how treatment changes outcome. Net benefit (Vickers and Elkin, 2006) offers a way to state the trade-off.
- **Beyond false alarms.** A positive can be right about an abnormality that would never have caused harm ([[overdiagnosis]]).
- **AI studies.** A review of deep-learning studies of medical imaging (Liu and colleagues, 2019) found very few compared a model with clinicians on the same data with sound methods; in those, performance was similar to health professionals.

**What is still unknown.** How to choose, openly and fairly, the balance between missed cases and false alarms for a whole population, and how to report accuracy so that doctors and patients read it correctly.

?? According to Gigerenzer and colleagues (2007), what helps people reason correctly about test results?
- Giving percentages only.
- *Presenting natural frequencies, such as counts out of 10,000 people.
- Giving the p-value.
- Hiding the false-positive rate.
>> Counts of people are easier to combine correctly than conditional percentages.

