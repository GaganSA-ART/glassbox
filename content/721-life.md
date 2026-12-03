@@ action-potential
say: A nerve pulse is a brief wave of electrical change that is renewed at every point along the fibre, so it arrives as strong as it began, and it is sent in full or not at all.
mixup: A nerve impulse is not electricity flowing down a wire like current in a cable. It is a chain of local events in which ions cross the membrane, and each patch of fibre triggers the next one.
real: Alan Hodgkin and Andrew Huxley recorded nerve pulses from the giant axon of the squid in 1939 and 1952, with a thin electrode inside the fibre. In 1952 they published equations that predicted the shape and speed of the pulse, and they shared the 1963 Nobel Prize in Physiology or Medicine for it.

## 1
Picture a long row of dominoes. You tip the first one, it hits the second, and the wave runs down the line. The last domino falls with just as much force as the first, because each one stands there holding its own energy, ready to be released.

A nerve fibre works in a similar way. At rest, the fibre is like a spring that has been wound up: there is a small electrical difference across its skin, and it is ready to let go. When one patch is triggered, it briefly flips, and that flip nudges the patch next to it past its own trigger point. The wave moves on. Nothing weakens on the way, because every patch supplies its own energy.

And like a domino, the pulse is all or nothing. A nudge that is too gentle does not tip it, and nothing travels. A nudge that is big enough sets off the whole wave, and a bigger nudge does not make a bigger wave.

This travelling wave is called a **nerve impulse**, or an **action potential**.

?? Why does a nerve pulse not fade as it travels along the fibre?
- Because the fibre is a perfect electrical wire.
- *Because every patch of the fibre renews the pulse using its own stored energy.
- Because the brain keeps pushing it from behind.
- Because the pulse is very short.
>> Each patch of membrane triggers the next one, so the signal is rebuilt at every step rather than just carried.

## 2
An **action potential** is a brief, rapid rise and fall in the electrical voltage across a neuron's membrane, a few thousandths of a second long, that travels along the fibre (the axon).

**What is going on.** Every living cell keeps a voltage across its membrane. In a resting neuron the inside is about 70 thousandths of a volt (millivolts, mV) more negative than the outside. Special gates in the membrane, called [[ion-channels|ion channels]], can open to let charged atoms (ions) through. When a nerve cell is stimulated enough, sodium channels open, sodium ions rush in, and the inside swings positive. Moments later, the sodium channels close and potassium channels open, and the voltage falls back. That up and down is the pulse.

**All or nothing.** If the stimulus does not push the voltage past a threshold, nothing happens. If it does, the pulse has the same size every time. A stronger stimulus does not make a taller pulse. It makes pulses come more often ([[neural-coding-rates]]).

**Why it matters.** Pulses are how a [[living-neuron|neuron]] sends a message: from your skin to your spine, from your brain to your muscles, from one cell to the next across a [[synapse]]. Doctors read them as signals on an ECG or EEG ([[neuro-methods]]). Local anaesthetics, such as the one a dentist injects, work by blocking the sodium channels so the pulses cannot start.

**What it is not.** It is not a current flowing along a wire, and it is not the same as the weaker, graded voltage changes that happen in the cell body.

**How to think about it.** A nerve pulse is a self-renewing wave. The ion channels give it its shape, the neuron's long fibre gives it a path, and the synapse passes it on. An artificial [[neuron]] borrows the name but not the mechanism.

?? What happens if a stimulus is below the threshold?
- A smaller pulse is sent.
- *No pulse is sent at all.
- The pulse is sent slowly.
- The pulse is sent in the opposite direction.
>> The response is all or nothing: below threshold the channels do not open in the chain reaction that makes a pulse.

## 3
**Step by step.**

1. **Rest.** The inside is about −70 mV. Sodium ions are mostly outside, potassium ions mostly inside. A pump keeps it that way.
2. **Trigger.** A stimulus pushes the voltage up to the threshold, about −55 mV.
3. **Rise.** Sodium channels open. Sodium flows in. The voltage shoots up to about +30 mV, which also opens more sodium channels, a runaway loop.
4. **Fall.** After about a millisecond the sodium channels shut themselves. Potassium channels open and potassium flows out. The voltage drops.
5. **Undershoot and reset.** The voltage dips below rest for a moment, then returns.
6. **Travel.** The inflow of positive charge at one patch spreads a little way along the fibre and brings the next patch to threshold. The patch behind it is briefly unable to fire again (the **refractory period**), so the wave only goes forward.

**Worked example: where do −70 mV and +30 mV come from?** Each ion has an **equilibrium voltage**, the membrane voltage at which its inward and outward drift balance. It depends on the ratio of its concentrations outside and inside (the Nernst equation). At body temperature the constant is about 26.7 mV, so for an ion with charge +1:

$$E = 26.7\ \text{mV} \times \ln\frac{[\text{outside}]}{[\text{inside}]}$$

Typical mammal neuron values (in millimoles per litre): potassium 5 outside, 140 inside. Sodium 145 outside, 12 inside.

- Potassium: $26.7 \times \ln(5/140) = 26.7 \times (-3.33) \approx -89$ mV.
- Sodium: $26.7 \times \ln(145/12) = 26.7 \times 2.49 \approx +66$ mV.

At rest the membrane leaks mostly potassium, so the voltage sits near potassium's value, about −70 mV. During the pulse, sodium channels open and the voltage heads for sodium's value, but the channels close before it gets there, which is why the peak is about +30 mV rather than +66. The pulse is the voltage swinging between two ions' pulls.

**Speed.** In thin, bare fibres the wave runs at about 1 metre per second. Many fibres are wrapped in a fatty sheath called **myelin**, with small gaps. The pulse jumps from gap to gap, and speeds reach around 100 metres per second.

?? In the worked example, why is the peak voltage of the pulse about +30 mV and not the sodium value of +66 mV?
- Because sodium is not involved.
- *Because the sodium channels close, and potassium channels open, before the voltage reaches sodium's equilibrium value.
- Because the membrane breaks.
- Because the calculation was wrong.
>> The voltage is pulled towards sodium's value, but the channels shut and potassium takes over before it arrives.

## 4
**Under the hood (specialist).**

**The Hodgkin and Huxley model.** The membrane is treated as a capacitor in parallel with three conductances: sodium, potassium and a small leak. The voltage $V$ obeys

$$C\,\frac{dV}{dt} = -\bar g_{\text{Na}}\, m^3 h\,(V - E_{\text{Na}}) - \bar g_{\text{K}}\, n^4 (V - E_{\text{K}}) - g_L (V - E_L) + I$$

Here $m$, $h$ and $n$ are "gating variables" between 0 and 1, each following its own first-order equation that depends on voltage. $m$ is the fast sodium opener, $h$ the slower sodium closer, $n$ the potassium opener. Hodgkin and Huxley found these curves by **voltage clamp** experiments: hold the voltage fixed, measure the current, repeat at many voltages, and separate the ions by changing the surrounding fluid. Their exponents (3 and 4) were fitted to data; later work on single channels showed that each real channel has several voltage-sensing parts that must all move, which is the physical version of the exponent.

**Measuring it.** Today, **patch clamp** (Neher and Sakmann, Nobel 1991) records the current through a single channel as a series of on and off steps. Structures of channels from X-ray and cryo-electron microscopy show the voltage-sensing segments and the narrow pore. Doyle and colleagues (1998) solved the first potassium channel structure (from a bacterium, work from the MacKinnon lab) and showed how it admits potassium yet turns away the smaller sodium ions.

**Propagation.** Along a fibre, the cable equation adds a term for how current spreads. Speed grows with fibre width, and with myelination. In myelinated fibres, sodium channels are packed at the gaps (the nodes of Ranvier), and the pulse is regenerated only there.

**Known limits.** The model describes the squid axon. Mammal neurons have many more channel types, and pulses may start in the axon's first segment, with dendrites sometimes producing their own pulses. Simplified models (integrate-and-fire, FitzHugh–Nagumo) keep the all-or-nothing behaviour with far fewer equations.

**Where AI meets it.** The artificial [[neuron]] in a network is a weighted sum passed through a function, which is a loose cartoon of the idea that a cell adds its inputs and fires above a threshold. It sends smooth numbers, not pulses, and has no ion channels or timing. Pulse-based ("spiking") networks are closer to the biology, but most AI today does not use them. The connection to real neural signals in practice is on the measurement side: pulses recorded with electrodes are analysed with [[time-series]] methods and [[classification]].

?? What did Hodgkin and Huxley's voltage clamp experiments let them do?
- Photograph single channels.
- *Hold the voltage steady and measure how each ion's current changes with voltage over time.
- Remove all sodium from the body.
- Count neurons in the brain.
>> Fixing the voltage removes the feedback loop, so the current at each voltage can be measured directly.

## 5
**The frontier (researcher).**

**What is settled.** The ionic basis of the pulse and the model that describes it have stood for over seventy years, and channel structures now show how the gates move.

**Open questions in the field.**

- **Where and how pulses start.** Naundorf, Wolf and Volgushev (2006) reported that in cortical neurons the onset of the pulse is much steeper than the classic model predicts, which they explained by cooperation between neighbouring sodium channels. Other groups argued for different explanations, and the matter was debated.
- **Dendrites that compute.** Gidon and colleagues (2020) found calcium-based pulses in the dendrites of human cortical neurons whose response was not a simple rise with input, and suggested single cells could do operations like XOR that a single artificial neuron cannot. How general this is across the brain is not yet known.
- **Energy cost.** Pulses cost ATP ([[atp]]) to reset, and the brain's budget shapes how many pulses it can afford ([[brain-energy]]).

**Where AI meets the open questions.** If single biological neurons carry out richer computation than the textbook model, then calling one artificial unit "a neuron" understates the real thing, and brain-inspired designs may be missing a layer. This is a hypothesis, not a result. Spiking and hardware that mimics pulses are studied for low power use, but have not matched standard networks on most tasks.

**What is still unknown.** How much of what the brain does depends on the exact timing of single pulses, rather than on average rates, is still debated ([[neural-coding-rates]]). So is how far a cell's computation reaches beyond the all-or-nothing pulse.

?? Why do researchers still study how pulses start, despite a model from 1952?
- Because the 1952 model was found to be wrong everywhere.
- *Because mammal neurons have many channel types and structures, and some features of pulse onset do not match the classic squid model.
- Because pulses have never been measured.
- Because the neuron has no sodium channels.
>> The classic model fits the squid axon well, but cortical neurons show features that need extra explanation.

@@ adaptation
say: An adaptation is a trait that helps a living thing survive and reproduce where it lives, and it exists because earlier individuals with that trait left more offspring.
mixup: An adaptation is not something an animal develops during its life because it needs it. Individuals do not adapt on purpose; over many generations, the traits that help become more common in the group.
real: Peter and Rosemary Grant studied Darwin's finches on Daphne Major in the Galapagos for decades from 1973. In the severe drought of 1977, small soft seeds ran out and the birds with deeper beaks, able to crack large hard seeds, survived better, so the average beak of the next generation was measurably deeper.

## 1
Think of a cactus in the desert and a fern in a rainforest. The cactus has thick stems that store water, spines instead of broad leaves, and a waxy skin. The fern has thin, wide, soft fronds that catch scarce light under the trees and lose water freely, because water is never short.

Neither plant planned this. Long ago, each had ancestors that varied a little. In the desert, those with slightly thicker stems or fewer leaves lost less water and left more seeds. In the forest, the ones that caught more light did. Repeat that over very many generations and each plant ends up shaped for its home.

A trait that fits a living thing to its surroundings in this way is called an **adaptation**.

?? Why does a cactus store water in its stem?
- Because it decided to when the weather got dry.
- *Because ancestors with water-storing stems survived and left more offspring in dry places.
- Because water is heavy.
- Because all plants have thick stems.
>> Adaptations come from selection across generations, not from an individual choosing.

## 2
An **adaptation** is an inherited trait that gives its owner a better chance to survive and reproduce in its environment, compared with individuals that lack it. It is the result of [[natural-selection]]: variation exists, some versions help, and helpful versions become more common.

**Kinds of adaptation.**

- **Body structure**: a camel's wide feet, a bird's beak, a thick seal blubber layer.
- **Behaviour**: birds migrating, desert animals staying underground by day.
- **Chemistry and physiology**: antifreeze proteins in polar fish, venom, the ability of some people to digest milk as adults.

**Where you meet it.** Conservation biologists ask what traits a species needs in its habitat ([[habitats]]) and what happens when the habitat changes. Engineers copy adaptations: the nose of a Japanese high-speed train was reshaped using the beak of a kingfisher, which dives with little splash.

**What it is not.**

- It is not a change within one lifetime. A person who exercises grows stronger, but that is not inherited and is not called an adaptation in this sense.
- It is not perfect or "designed". Adaptations are compromises and are shaped by what variation was available.
- A trait is only an adaptation to a particular surrounding. A thick fur coat is helpful in the Arctic and a burden in the tropics.

**How to think about it.** An adaptation is a past success story written into the body. Ask: what problem does this trait solve, and what would an individual without it have lost? When unrelated species end up alike because they face similar problems, the effect is called [[convergent-evolution]]. The word is also used loosely in daily speech ("adapting to a new job"), which is a different meaning.

?? Which of these is an adaptation in the biological sense?
- A runner's stronger legs after months of training.
- *A thick, water-saving stem inherited by a desert plant from ancestors that survived dry spells.
- A person learning to like spicy food.
- A plant leaning towards a window.
>> Only inherited traits shaped by selection over generations count.

## 3
**How a helpful trait spreads: a worked example.** Suppose a population of beetles lives on dark soil. A bird eats them. Dark beetles are hidden a bit better, so 10 per cent more dark ones survive to breed than pale ones. Write the survival advantage as $s = 0.1$.

Start with 10 per cent dark (frequency $p = 0.1$) and 90 per cent pale. In the next generation, each dark beetle counts as $1.1$ and each pale one as $1$ (for simplicity, a one-gene trait passed on exactly):

$$p' = \frac{p(1+s)}{p(1+s) + (1-p)} = \frac{0.11}{0.11 + 0.90} = \frac{0.11}{1.01} \approx 0.109$$

| Generation | Share of dark beetles |
|---|---|
| 0 | 10.0% |
| 1 | 10.9% |
| 10 | about 22% |
| 30 | about 66% |
| 50 | about 93% |

A tiny edge of 10 per cent is slow at first, then quick in the middle, then slow again as the last pale beetles are rare. That S-shaped curve is a signature of selection. The beetle numbers are illustrative; the arithmetic is the standard one-locus selection model.

**Why adaptations look so well fitted.** Each generation keeps what worked and discards what did not, and small gains build up. There is no foresight and no goal.

**Adaptation has costs.** A trait that helps one way may hurt another. Long showy tails help peacocks win mates and make them easier for predators to catch. What spreads is whatever leaves the most offspring overall.

?? In the worked example, why does the dark beetle's share rise slowly at the start?
- Because the advantage is smaller in early generations.
- *Because the trait is rare, so the change in its share per generation is small even though the advantage is steady.
- Because the dark beetles are weaker at first.
- Because pale beetles are stronger.
>> The change per generation depends on both the advantage and how common the trait already is.

## 4
**Under the hood (specialist).**

**Measuring selection.** Biologists measure **fitness**, the average number of offspring that survive to breed, of individuals carrying different versions of a trait. The **selection differential** is the difference between the average trait of those that breed and that of the whole group. The **breeder's equation** links it to change over one generation:

$$R = h^2 S$$

where $S$ is the selection differential, $h^2$ the **heritability** (the share of variation in the trait that is passed on by genes) and $R$ the response. The Grants' finches fit it: during the 1977 drought, survivors had deeper beaks on average (the selection differential), beak depth is highly heritable, and the next generation was deeper by an amount the equation predicts.

**Testing "is this an adaptation?"** It is easy to tell a plausible story about any trait, and harder to prove it. Evidence includes: experiments that change the trait and measure survival (for example moving or removing a feature), comparisons across unrelated species facing the same problem, and genetic signs that selection acted on the gene (a gene region that has lost variation, or has changed faster than chance would allow).

**Limits and rival explanations.**

- **Drift.** In small groups, chance alone can make traits common ([[genetic-drift]]).
- **Constraints.** Traits are linked. Selection on one can drag along another.
- **By-products.** Gould and Lewontin (1979) argued that biologists too often explain every feature as a separate adaptation, when some are side effects of other features. They called such features spandrels, after the triangular spaces left between arches in buildings.
- **Mismatch.** Traits that suited past surroundings may not suit new ones.

**Where AI meets it.** Biological adaptation inspired **evolutionary algorithms**, which keep a population of candidate designs, score them, let the better ones produce variations and repeat. They are used for design problems, and the loop is the same as selection acting on variation. The analogy is loose, since engineers choose the score and the variation, while nature has neither. A trained network also fits its task, but gradient descent ([[gradient-descent]]) is guided by a computed direction, not by blind variation and survival.

?? In the breeder's equation $R = h^2 S$, what does heritability $h^2$ tell you?
- How big the animal is.
- *What share of the variation in the trait is passed on to offspring, so how much of the selection shows up in the next generation.
- How many offspring each animal has.
- How old the species is.
>> A trait that is not inherited cannot respond to selection, however strongly selection acts.

## 5
**The frontier (researcher).**

**Open problems in the field.**

- **Seeing selection in the genome.** Adaptation is often polygenic: hundreds of small-effect variants shift together, which is hard to detect against chance. Methods that scan genomes for selection are still argued over, and the best known ones can be fooled by population history.
- **Rapid adaptation.** The Grants' decades of data (summarised for a wide audience in Peter and Rosemary Grant's later books and papers) show selection swinging back and forth with the weather, which means evolution can be fast enough to watch. How much of the response to climate change will be evolutionary, rather than moving or dying out, is a major open question for conservation ([[biodiversity]]).
- **Adaptive versus not.** Whether most genetic differences that we see between species are shaped by selection or are mostly neutral (the neutral theory of Kimura, 1968) remains debated in detail.

**Where AI meets the open questions.** Machine learning is used to scan genomes for signs of selection and to predict which traits help in which environments, though predictions depend heavily on the data. Another link goes the other way: ideas about adaptation are used to ask whether learning systems that adjust to new tasks resemble evolutionary processes. This is a loose parallel and is not settled.

**What is still unknown.** How often new traits appear by many small steps versus a few large ones, and how predictable adaptation is when the same conditions are repeated. Experiments with bacteria that are kept for tens of thousands of generations, such as the long-running experiment started by Richard Lenski in 1988, show both repeatable and surprising outcomes.

?? What did Gould and Lewontin (1979) criticise?
- The idea that evolution happens at all.
- *The habit of explaining every feature as its own adaptation, when some are by-products of other features.
- The use of heritability.
- The study of finches.
>> They argued that a plausible adaptive story is not proof, and that some traits are side effects.

@@ ageing
say: Over the years, cells collect damage and repair it less well, tissues wear down, and the risk of many diseases rises together.
mixup: Ageing is not a single disease with a single cause, and it is not simply the body "wearing out like a machine". Bodies repair themselves constantly, and ageing is what happens when that repair stops keeping up.
real: In 1961 Leonard Hayflick and Paul Moorhead reported that normal human cells grown in a dish stop dividing after roughly 50 divisions. This contradicted the earlier belief that cells could divide forever, and the limit became known as the Hayflick limit.

## 1
Think of an old house. Every year the rain, wind and sun cause small harm: a loose tile, a crack in the paint. A caretaker fixes most of it. When the house is new and the caretaker is quick, it looks perfect. But the caretaker never fixes every single thing, and over decades the small unfixed things add up. Eventually a window sticks, a pipe leaks, the roof sags.

Your body is like that house, and every cell has a caretaker, a set of repair systems. They are excellent but not perfect. As the years go by, unrepaired damage builds up, repair slows, and the cells that are left work less well. No single thing breaks. Many things get a little worse at once.

That slow worsening, and the way it raises the chance of illness, is called **ageing**.

?? Why do bodies age even though they repair themselves?
- Because repair stops completely at birth.
- *Because repair is good but not perfect, so some damage builds up over time.
- Because cells are always the same age.
- Because the heart wears out first.
>> Small amounts of unrepaired damage add up across decades.

## 2
**Ageing** is the gradual loss of function that happens in most living things over time, caused by the build-up of damage and the declining ability to repair it, and it raises the risk of disease and death.

**What happens.** In a human body, with age:

- **DNA** collects errors and damage ([[mutation]]).
- **Cells divide** less reliably, and some stop for good ([[cell-division]]).
- **Proteins** misfold or clump, and the cell's recycling slows.
- **Energy** production by mitochondria becomes less efficient.
- **Tissues** such as muscle, bone and skin lose stem cells and the ability to renew.
- **The immune system** responds more weakly to new germs, while low-level inflammation rises.

**Why it matters.** Age is the largest single risk factor for heart disease, many cancers, dementia and type 2 diabetes. A large share of modern medicine is about keeping people healthy for longer, the "healthspan", not only adding years. Diet, exercise, sleep and not smoking all change how fast the body declines.

**What it is not.** Ageing is not the same as being old: it begins long before. It is also not the same as a specific disease, though it makes diseases more likely.

**How to think about it.** Ageing is a balance between damage and repair that slowly tips. Younger bodies rebuild fast, so the balance is held. Later it is not. This links to how cells divide and copy DNA, and to the repair chemistry of the body ([[metabolism]], [[homeostasis]]).

?? Which statement about ageing is best?
- It is one disease with one cure.
- *It is a gradual build-up of damage and decline in repair that raises the risk of many diseases.
- It only affects the skin.
- It starts suddenly at 60.
>> Ageing is many slow changes that together raise disease risk.

## 3
**Why do we age at all? Three explanations from evolution.** Natural selection acts strongly on traits that matter before and during the years of having children, and weakly later ([[natural-selection]]).

- **Mutation accumulation** (Medawar, 1952): a harmful gene that acts only late in life is rarely removed by selection, so such genes build up.
- **Antagonistic pleiotropy** (Williams, 1957): a gene that helps when young but harms when old can be favoured, because the early benefit counts more.
- **Disposable soma** (Kirkwood, 1977): energy is limited. Spending it on repair costs energy that could go into growing or breeding, so evolution settles on "good enough" repair.

**Worked example: how risk climbs.** In adults, the yearly chance of dying roughly doubles every 8 years or so. This pattern is called the **Gompertz law**. With an illustrative starting risk of 1 in 1,000 at age 30:

| Age | Doublings from 30 | Yearly risk |
|---|---|---|
| 30 | 0 | 1 in 1,000 (0.1%) |
| 38 | 1 | 2 in 1,000 |
| 46 | 2 | 4 in 1,000 |
| 54 | 3 | 8 in 1,000 |
| 62 | 4 | 16 in 1,000 |
| 70 | 5 | 32 in 1,000 (3.2%) |
| 78 | 6 | 64 in 1,000 |

The starting number is a round figure for the arithmetic, and real values differ by country and era, but the repeated doubling is the point: a steady exponential climb. A flat curve would mean a body that did not age.

**Reading the pattern.** If ageing were one failure, risk would jump at one age. A steady rise fits many slow processes together.

?? In the table, how many times larger is the yearly risk at 70 than at 30?
- 5 times
- 10 times
- *32 times
- 100 times
>> Five doublings in a row is 2 × 2 × 2 × 2 × 2 = 32.

## 4
**Under the hood (specialist).**

**Hallmarks.** López-Otín and colleagues (2013) listed nine "hallmarks of ageing" and updated the list to twelve in 2023. They include genome damage, shortening **telomeres** (the protective caps on chromosome ends), changes to the chemical marks on DNA that control genes ([[epigenetics]]), loss of protein quality control, altered nutrient sensing, damaged mitochondria, **senescent cells** (cells that stop dividing but stay and release harmful signals), stem cell exhaustion and altered communication between cells. They are a framework for organising evidence, not a proven chain of cause.

**Telomeres and the Hayflick limit.** Each division shortens the telomeres, because the copying machinery cannot copy the very end of a chromosome. When they become too short, the cell stops. Elizabeth Blackburn, Carol Greider and Jack Szostak shared the 2009 Nobel Prize for work on telomeres and the enzyme telomerase that rebuilds them. Most normal body cells have little telomerase; many cancers switch it on.

**How ageing is measured.** Years since birth is a poor measure of the body's state. **Epigenetic clocks** estimate biological age from chemical tags on DNA. Horvath (2013) built one from 353 sites using a penalised linear model. Others predict the risk of death better than age alone. They show association with health, but whether they measure the cause of ageing or only a signal of it is debated.

**Interventions that extend life in animals.**

- **Calorie restriction** lengthens life in many species. In primates, two long studies had conflicting results.
- **Rapamycin**, a drug that dampens a growth-signalling pathway (mTOR), extended lifespan in mice even when started late in life (Harrison and colleagues, 2009).
- **Removing senescent cells** improved health in mice in several studies. Human trials are early.

**Limits.** Results in mice, flies and worms often fail to carry over to people. Lifespan is also not healthspan.

**Where AI meets it.** Epigenetic clocks are statistical models, usually [[regression]] with penalties, trained on thousands of blood or tissue samples. Machine learning is also used to screen compounds for effects on senescent cells ([[drug-discovery]]) and to find patterns in large health records. The connection is real but modest: it is an analysis tool, and the biology still has to be confirmed in experiments.

?? What does a telomere do?
- It makes proteins.
- *It caps the end of a chromosome, and shortens with each division.
- It digests food.
- It carries oxygen.
>> Cells cannot copy the very end of a chromosome, so the cap shortens at each division until the cell stops.

## 5
**The frontier (researcher).**

**Is ageing programmed or accidental?** The main evolutionary views above say it is not an aim of evolution but a by-product of weak selection late in life. Others have argued for programmed ageing, but the evidence is mixed and most biologists favour the by-product account.

**Why do species differ so much?** Naked mole-rats live for decades, far beyond rodents of similar size, and show very little rise in death risk with age, according to work by Ruby and colleagues (2018). Some whales and the Greenland shark are very long-lived. Studying such animals may show what repair systems matter, but the reasons are still unclear.

**Can ageing be slowed in people?** Several approaches are in trials: drugs related to rapamycin, drugs that remove senescent cells, and attempts to reset the chemical tags of cells. Reprogramming experiments in mice (building on Yamanaka's 2006 discovery that four factors can turn ordinary cells back into stem cells) have shown some rejuvenation but also cancer risk. Human benefit is unproven. Because natural lifespan trials take decades, researchers want reliable early markers, which is where clocks are meant to help.

**Where AI meets the open questions.** One hope is to use models of large biological datasets to predict who will age faster and which treatments could help. The hard parts are not computing power but data: clocks trained on one population may not work on another, and showing that a clock can be moved by a treatment is not the same as showing health improves.

**What is still unknown.** Whether there is a small number of master causes, or many independent ones. Whether the maximum human lifespan has a hard limit. And whether slowing one hallmark slows the rest.

?? Why do researchers want better early markers of biological age?
- Because people do not want to know their age.
- *Because testing whether a treatment slows ageing in humans by waiting for deaths would take decades.
- Because the markers cure disease.
- Because clocks always match the real cause.
>> A reliable, measurable marker would let trials run in years, though it must be shown to track real health.

@@ allergy-autoimmunity
say: Sometimes the immune system reacts strongly to something harmless, such as pollen, or to the body's own cells, and either can cause real illness.
mixup: An allergy is not a weak immune system; it is an overactive response to the wrong target. Autoimmunity is also not an infection: nothing foreign is attacking, the body's defences are.
real: In 1902 Charles Richet and Paul Portier tried to protect dogs against a sea anemone toxin by giving a small dose first. A second small dose made some dogs collapse and die within minutes. Richet named the effect anaphylaxis and won the 1913 Nobel Prize in Physiology or Medicine.

## 1
Imagine a security guard at a building who is trained to stop burglars. Most of the time the guard is excellent. But sometimes the guard makes two kinds of mistake.

In the first, the guard hears a harmless sound, a leaf blowing against a door, and sounds the full alarm. Everyone is disturbed, though there was never any danger. In the second, the guard fails to recognise one of the building's own staff and attacks them.

Your immune system, the body's guard, makes both mistakes at times. When it sounds the alarm over something harmless, such as pollen, peanuts or cat fur, that is an **allergy**. When it turns on the body's own cells, that is **autoimmunity**. In both, the damage comes from the response itself.

?? What is the difference between an allergy and autoimmunity?
- An allergy is caused by germs.
- *An allergy is a strong reaction to a harmless outside thing; autoimmunity is an attack on the body's own cells.
- They are the same thing.
- Autoimmunity only affects the skin.
>> Allergy targets a harmless outsider; autoimmunity targets the self.

## 2
An **allergy** is an immune reaction to a normally harmless substance (an allergen), such as pollen, dust mites, food or venom. **Autoimmunity** is an immune reaction against the body's own tissues, which becomes **autoimmune disease** when it causes illness.

**How an allergy works.** On first contact, some people's bodies make a type of antibody called IgE against the allergen ([[antibodies]]). The IgE attaches to **mast cells** in tissues. On later contact, the allergen binds the IgE, the mast cells burst and release **histamine** and other chemicals. These cause sneezing, itching, swelling, hives, and in the worst case **anaphylaxis**, a sudden drop in blood pressure and swelling of the airways that is a medical emergency.

**How autoimmunity works.** The immune system's cells and antibodies, which are meant to ignore the body's own molecules, recognise one of them as a target. In type 1 diabetes, immune cells destroy the insulin-making cells of the pancreas. In rheumatoid arthritis, the joint linings are attacked. In coeliac disease, gluten sets off damage to the gut.

**Why it matters.** Allergies affect a large share of people in many countries and are rising in some. Autoimmune diseases are lifelong for many people. Treatments include antihistamines, inhalers, adrenaline pens, insulin, and drugs that dampen the immune system.

**How to think about it.** The immune system has two parts: a fast general one and a slower, learning one ([[innate-adaptive]]). Both allergy and autoimmunity are the learning part going wrong in its choice of target. This also links to how the body keeps itself balanced ([[homeostasis]]).

?? What do mast cells release during an allergic reaction?
- Insulin.
- *Histamine and other chemicals that cause itching and swelling.
- Red blood cells.
- Antibiotics.
>> Allergen bound to IgE on mast cells triggers release of histamine.

## 3
**Why does the immune system usually ignore the body? A thought experiment.** Your immune system builds its recognisers (T cell and B cell receptors) by shuffling genes at random. Random shuffling will sometimes produce a receptor that fits the body's own proteins. If nothing stopped them, those cells would attack.

**Step 1: central tolerance.** Young T cells are tested in an organ called the thymus. Those that bind the body's own molecules strongly are made to die (**negative selection**). Those that cannot recognise anything are also removed.

**Step 2: peripheral tolerance.** Some self-reactive cells escape. Others are held in check by **regulatory T cells**, which damp down responses. Sakaguchi found these in the 1990s, and in 2025 the Nobel Prize in Physiology or Medicine went to Brunkow, Ramsdell and Sakaguchi for work on peripheral tolerance.

**When it fails.** A gap in either step, plus a trigger such as an infection, can let self-reactive cells act. Some germs carry molecules that look like body proteins, so a response against the germ also hits the body (**molecular mimicry**). Genes, hormones and surroundings all play a part.

**Worked example: a skin prick test.** A drop of allergen is placed on the forearm and the skin is pricked. A harmless saline drop and a histamine drop serve as controls.

| Spot | Wheal after 15 minutes | Meaning |
|---|---|---|
| Saline (negative control) | 0 mm | Skin does not react by itself |
| Histamine (positive control) | 6 mm | Test is working |
| Birch pollen | 1 mm | No sensitisation |
| Cat dander | 7 mm | Sensitised to cats |

A wheal about 3 mm larger than the saline control is the usual cut-off for a positive. Sensitised does not always mean symptoms, so doctors read the test with the person's history.

?? In the skin prick test, why is the saline drop included?
- To cure the allergy.
- *To show what the skin does without any allergen, so real reactions can be told from irritation.
- To make the test faster.
- To add histamine.
>> A control with no allergen sets the baseline.

## 4
**Under the hood (specialist).**

**Hypersensitivity types.** Gell and Coombs (1963) grouped immune-damage reactions into four types, still used as a teaching frame: type I (IgE and mast cells, allergy), type II (antibodies against cells or tissue), type III (immune complexes that deposit in tissue), and type IV (T cell mediated, delayed, such as contact rashes). Many diseases mix types.

**Allergic sensitisation.** Allergens tend to be proteins that are stable and can cross the skin or gut lining. A helper T cell subset (Th2) pushes B cells to class-switch to IgE through signals such as IL-4 and IL-13. Biologic drugs now block IgE (omalizumab) or these signals (dupilumab) for severe asthma and eczema.

**Autoimmune disease: risk factors.** Variants in the HLA genes, which present fragments of proteins to T cells, are the strongest genetic risk for many autoimmune diseases. Environment matters: smoking raises the risk of rheumatoid arthritis, and in multiple sclerosis infection with Epstein-Barr virus has been linked to risk in large studies of military personnel (Bjornevik and colleagues, 2022), though it does not explain every case.

**Diagnosis.** Allergy: skin prick tests, blood tests for specific IgE, and food challenges under medical supervision. Autoimmunity: autoantibodies in blood (such as antinuclear antibodies in lupus), organ function, and imaging.

**Prevention evidence.** In the LEAP trial (Du Toit and colleagues, 2015), babies at high risk of peanut allergy who began eating peanut in infancy had far fewer allergies by age 5 (in the group with a negative skin test, about 14 per cent when avoiding peanut and about 2 per cent when eating it). This changed advice, which had been to avoid peanut early.

**Limits.** Studies are mostly observational, and the "hygiene hypothesis", that too little early microbial exposure raises allergy, has many versions and is not fully proven.

**Where AI meets it.** Computer scientists borrowed the thymus idea: the **negative selection algorithm** (Forrest and colleagues, 1994) creates random detectors and throws away any that match normal data, so what is left flags anything abnormal ([[anomaly]]). It is an analogy with a working method behind it, though real immunity is far richer. Machine learning is also used to predict which protein pieces T cells will recognise, which can help with vaccine and drug design ([[drug-discovery]]).

?? What was the main finding of the LEAP trial?
- Peanut allergy cannot be prevented.
- *Early eating of peanut in high-risk babies greatly lowered later peanut allergy.
- Antihistamines cure peanut allergy.
- Allergies only affect adults.
>> The trial showed early introduction reduced allergy rather than causing it.

## 5
**The frontier (researcher).**

**Open problems in the field.**

- **Why the rise?** Allergy and several autoimmune diseases have become more common in many countries over decades. Explanations include changes in diet, microbes ([[microbiome]]), vitamin D, pollution and hygiene, but no single account explains all of it. Evidence for any one is partial.
- **Triggers.** For most autoimmune diseases the trigger is unknown. The Epstein-Barr finding for multiple sclerosis is among the strongest links found in decades, and the mechanism, possibly molecular mimicry with a protein in the brain, is under study.
- **Restoring tolerance.** Current drugs suppress the whole immune system. The aim is to retrain it to ignore one target. Oral immunotherapy for food allergy and cell therapies that expand regulatory T cells are in trials. CAR T cell therapies first made for cancer have also been tried on severe lupus: Mackensen and colleagues (2022) reported remission in five patients. It is too early to say how lasting this is.

**Where AI meets the open questions.** Models that predict how proteins fold and bind ([[protein-structure]]) may help find which protein regions drive allergy and autoimmunity. The honest limit is that a prediction of binding does not tell you whether the immune system will act on it, which depends on the whole person.

**What is still unknown.** Why a given person develops one disease and not another with the same risk genes, and how to switch off a harmful response without leaving the person open to infection.

?? Why is restoring tolerance a goal rather than just suppressing the immune system?
- Suppression is always more effective.
- *Suppression weakens defences against infection and cancer, while retraining aims to stop only the harmful response.
- Tolerance is easier to measure.
- The immune system has no memory.
>> Targeted retraining could end the disease without the side effects of broad suppression.

@@ antibiotic-resistance
say: Germs that survive a drug pass on their survival, so every use of an antibiotic selects for the resistant ones, and overuse breeds resistant strains.
mixup: Your body does not become resistant to antibiotics. The bacteria do, and resistant bacteria can then infect anyone, including people who have never taken the drug.
real: Alexander Fleming warned in his 1945 Nobel Prize lecture that careless use of penicillin could teach germs to resist it. Methicillin was introduced in 1959 to deal with penicillin-resistant Staphylococcus aureus, and by 1961 doctors in Britain had found staphylococci resistant to methicillin too, the first of the strains now called MRSA.

## 1
Imagine a field of weeds, and you spray it with weedkiller. Nearly every weed dies. But by luck, a few weeds happen to have a slight difference that lets them survive the spray. Those few are left alone, with no competition, and they make seeds. Next year the whole field is made of their children, and the same spray no longer works.

Bacteria behave like those weeds, only much faster. A single bacterium can divide every twenty minutes. In a huge crowd of them, one may carry a chance change that protects it from a drug. An antibiotic kills the others and leaves that one to multiply.

Nobody teaches the bacteria. The drug simply removes everyone except the survivors. The survivors' trait is called **resistance**.

?? Why do bacteria become resistant to antibiotics?
- Because each bacterium learns to cope with the drug.
- *Because the drug kills the sensitive bacteria and leaves the rare resistant ones to multiply.
- Because the human body passes resistance to them.
- Because antibiotics change the weather.
>> It is selection: the drug does the sorting, and survivors pass on their trait.

## 2
**Antibiotic resistance** is the ability of bacteria to survive a drug that would normally stop them. It arises by [[natural-selection]] acting on random changes ([[mutation]]) in a bacterium's DNA, or on genes picked up from other bacteria.

**Ways bacteria resist.**

- **Destroy the drug.** Penicillin-type drugs are broken down by enzymes called beta-lactamases ([[enzymes]]).
- **Change the target.** A small change in the protein the drug attacks, so the drug no longer fits.
- **Pump it out.** Pumps in the cell wall push the drug back out.
- **Keep it out.** Narrower entrances for the drug.

**How it spreads.** Resistance genes pass from parent to daughter cells, and also sideways. Bacteria can swap small rings of DNA, called **plasmids**, even between different species. One resistant strain can therefore hand its protection to others.

**Why it matters.** A Lancet study of 2019 data (Murray and colleagues, 2022) estimated that antibiotic-resistant bacterial infections were directly responsible for about 1.27 million deaths in that year and were linked to nearly 5 million. Hospitals track resistant infections, because routine operations, cancer treatment and care of newborns rely on antibiotics that work.

**What it is not.** It is not a change in the person, and it is not a sign that a drug is "used up" in any one body. It is also not caused only by taking too many pills: farm use, poor hygiene and unfinished or unnecessary courses all give bacteria more chances.

**How to think about it.** Resistance is evolution happening on a timescale we can watch. Each use of a drug is a test that spares the tough ones. To slow it down, use drugs only when they are needed ([[antibiotics-antivirals]]).

?? How can resistance spread between different species of bacteria?
- Only by mutation.
- *By swapping genes, for example on plasmids.
- By breathing.
- It cannot spread between species.
>> Bacteria can pass resistance genes sideways, not only to offspring.

## 3
**Does the drug cause the mutation, or only find it? The Luria-Delbruck experiment (1943).** This is one of the clearest experiments in biology. There were two possible stories. Either bacteria become resistant in response to meeting a virus (here, a virus that infects bacteria), or resistance mutations arise at random before any contact, and the virus only reveals them.

**The reasoning.** Grow many separate small cultures from a few cells, then expose each to the virus and count survivors.

- If resistance is a response to exposure, every culture should give about the same small number of survivors, because each cell has the same small chance.
- If mutations arise at random during growth, then a mutation that happens early gives many resistant offspring, and one that happens late gives few. Most cultures would have none, and a few would have a huge number (a "jackpot"). The counts would vary wildly.

**What they found.** The counts varied wildly. Mutations arise before selection. Lederberg's replica plating (1952) confirmed it: colonies pressed onto a velvet pad and copied onto a drug plate showed resistant colonies in the same places on the original plate, which had never touched the drug.

**A numerical example.** Suppose a mutation giving resistance occurs with probability about one in a hundred million ($10^{-8}$) per cell per division. A culture of one billion cells ($10^9$) will, by simple arithmetic, hold about

$$10^9 \times 10^{-8} = 10$$

resistant cells before any drug is used. Add the drug and only those ten are left. In a few hours at doubling every 20 minutes, ten cells become several thousand.

| Time after drug | Resistant cells (from 10, doubling every 20 min) |
|---|---|
| 0 min | 10 |
| 60 min | 80 |
| 120 min | 640 |
| 240 min | 40,960 |

?? In the Luria-Delbruck experiment, why did the number of survivors vary so much between cultures?
- Because the virus was different each time.
- *Because mutations arose at random times during growth, and an early one gave many resistant descendants.
- Because the bacteria chose to resist.
- Because of counting mistakes.
>> Random timing of mutations gives rare jackpot cultures, which the "response to exposure" idea cannot explain.

## 4
**Under the hood (specialist).**

**Genetics.** Resistance mutations are often point changes in the target gene: for example fluoroquinolones target DNA gyrase, and changes in a short region of its gene reduce binding. Others come as whole genes carried on plasmids or transposons. Three routes move genes between cells: **conjugation** (direct contact through a bridge), **transformation** (taking up DNA from the surroundings) and **transduction** (carried by viruses).

**Cost and persistence.** Resistance often costs the bacterium something, such as slower growth. When the drug is removed, resistant bacteria may lose out to sensitive ones. But **compensatory mutations** can repair the cost, and resistance genes may sit next to other genes that are useful, so they can persist without the drug.

**Measuring it.** In the lab, the **minimum inhibitory concentration (MIC)** is the lowest concentration of a drug that stops visible growth. It is found by a dilution series: tubes with 0, 1, 2, 4, 8 and 16 micrograms per millilitre are each inoculated. If growth is seen at 0, 1 and 2 and none from 4, the MIC is 4. Labs compare MIC with a clinical breakpoint to label a strain sensitive, intermediate or resistant. Whole-genome sequencing can now find known resistance genes directly.

**Evolution in the lab.** In "mutant selection window" ideas, resistant mutants are most likely to be selected at drug levels that are too low to kill them but high enough to kill sensitive cells. This is one reason doctors aim for adequate doses. Combining drugs with different targets makes it far less likely that one cell has both resistances.

**Limits of the story.** Not all survival is resistance. **Tolerance** and **persistence** let a few cells survive a drug temporarily without any heritable change, which can lead to repeat infections.

**Where AI meets it.** Machine learning is used in three real ways. First, predicting resistance from genome sequences ([[classification]]). Second, finding new drugs: Stokes and colleagues (2020) trained a neural network on molecules tested against bacteria and found halicin, a compound that killed resistant bacteria in lab tests and in mice. Wong and colleagues (2023) used a model whose reasoning could be inspected to find a new structural class of antibiotics active against MRSA in mice ([[drug-discovery]]). Third, tracking spread in hospital data ([[time-series]]). The limit is that a molecule that works in a dish still needs years of safety testing.

?? What is the minimum inhibitory concentration (MIC)?
- The highest dose a patient can take.
- *The lowest drug concentration that stops visible growth of a bacterium in the lab.
- The number of bacteria in a body.
- The speed at which bacteria divide.
>> It is read from a dilution series as the lowest tube with no growth.

## 5
**The frontier (researcher).**

**Open problems in the field.**

- **A thin pipeline of new drugs.** Few new classes of antibiotic have reached the clinic since the 1980s. Ling and colleagues (2015) found teixobactin, from soil bacteria grown in a device that lets them grow in their natural setting, and showed that resistance was hard to produce in lab tests, but it has not become a drug. Developing antibiotics is not very profitable, because they are used briefly and kept in reserve, so new payment models are being tried.
- **Can resistance be reversed?** Stopping a drug does not always bring back sensitive strains, because of compensatory changes and linked genes. How best to cycle or combine drugs is debated, and results from mathematical models and hospital trials do not always agree.
- **Whole-system view.** Resistance flows between people, farms, wastewater and soil. The "One Health" approach treats these as a connected system, but we cannot yet say how much each source contributes.

**Where AI meets the open questions.** Collins's group (Stokes and colleagues, 2020) and later work such as Liu and colleagues (2023), who identified abaucin against the hospital pathogen *Acinetobacter baumannii* using a model trained on screening data, show that models can propose new candidates faster than manual screening. Open questions are whether the candidates will survive human trials, and whether bacteria will resist them as quickly as the old drugs. A model cannot yet predict resistance evolution well, since it depends on chance, plasmid traffic and use patterns.

**What is still unknown.** Whether a drug can be designed that bacteria truly cannot resist, or whether the aim must be to keep ahead through constant renewal and careful use ([[antibiotics-antivirals]]).

?? Why are new antibiotics hard to bring to market even when a candidate is found?
- Because bacteria cannot be grown.
- *Because they are used for short courses and held in reserve, so sales are low compared with the cost of trials.
- Because there are no more bacteria to kill.
- Because the law bans them.
>> The economics of antibiotics discourage investment, even when the science works.

@@ antibiotics-antivirals
say: Antibiotics act on bacteria and antivirals act on viruses, and each works only on the kind of germ it was made for.
mixup: Antibiotics do not work on viruses, so they do nothing for a cold or flu. Taking them anyway gives no benefit and can encourage resistance and harm helpful gut bacteria.
real: Gertrude Elion and her colleagues at the Wellcome laboratories developed aciclovir in the 1970s, one of the first widely used drugs to attack a virus (herpes) by exploiting a difference between how the virus and our own cells work. Elion shared the 1988 Nobel Prize in Physiology or Medicine for this approach to drug design.

## 1
Imagine two different kinds of intruders in a house. One is a burglar who brings tools, builds a workshop in your garage and runs it independently. The other is a forger who sneaks in, takes over your own photocopier and uses it to print copies of himself.

Bacteria are like the burglar: complete living cells with their own machinery, so a drug can sabotage a piece of the machinery they have and you do not. Viruses are like the forger. They have almost no machinery of their own and use yours, so there is no workshop to wreck.

An **antibiotic** targets bacterial machinery. An **antiviral** has to find the few parts that a virus brings with it or builds in your cells, which is harder. Use the wrong tool and nothing happens.

?? Why will an antibiotic do nothing for a cold?
- Because a cold is too mild.
- *Because colds are caused by viruses, which lack the bacterial parts that antibiotics attack.
- Because antibiotics only work at night.
- Because colds are caused by allergies.
>> Antibiotics hit structures that bacteria have and viruses do not.

## 2
**Antibiotics** are drugs that kill bacteria or stop them growing. **Antivirals** are drugs that stop a virus from entering cells, copying itself or leaving. Both are chosen to harm the germ and spare the patient, an aim called **selective toxicity**.

**What each target looks like.**

- **Bacteria** ([[pathogens]]) are single living cells. Antibiotics attack things bacteria have that human cells lack: their cell wall (penicillin), their ribosomes, which differ in structure from ours (tetracyclines, macrolides), or their way of copying DNA.
- **Viruses** are tiny packets of genes in a protein coat. They cannot make more of themselves without a host cell. Antivirals therefore aim at viral enzymes ([[enzymes]]), such as the neuraminidase of flu virus (oseltamivir), a viral polymerase that copies the virus genes (aciclovir for herpes), or a protease that cuts viral proteins to size.

**Why it matters.** Doctors need to know which germ they are fighting. Bacterial infections such as strep throat or urinary infections can respond to the right antibiotic. Most sore throats, colds, flu and COVID are viral, and antibiotics do not help. Using antibiotics when they are not needed breeds resistance ([[antibiotic-resistance]]).

**What it is not.** Neither group is a cure-all. Vaccines prevent many viral illnesses better than drugs treat them, and many viruses, such as the common cold, have no specific drug at all.

**How to think about it.** Think of "lock and key". A drug is a key that fits one lock, which is a particular enzyme or structure of the germ. Different germs have different locks. That also explains why drugs can be so specific, and why a small change in the lock lets the germ escape.

?? Which germ would an antibiotic be used against?
- Influenza virus.
- *Streptococcus bacteria causing strep throat.
- Common cold virus.
- Measles virus.
>> Strep throat is bacterial, so it can respond to the right antibiotic.

## 3
**Worked example 1: why penicillin spares us.** A bacterium sits inside a wall of cross-linked chains of sugar and protein, called peptidoglycan, which stops it bursting from the water pressure inside. Human cells have no such wall. Penicillin blocks the enzyme that links the chains. A growing bacterium keeps taking in water, its weakened wall gives, and it bursts. Our cells, with no wall to repair, are unaffected, though some people are allergic to penicillin itself ([[allergy-autoimmunity]]).

| Target | In bacteria | In human cells | Drug example |
|---|---|---|---|
| Cell wall | Present | Absent | Penicillin |
| Ribosome (protein factory) | 70S type | 80S type | Tetracycline |
| DNA gyrase | Present | A different enzyme | Ciprofloxacin |

**Worked example 2: how a lab finds the right dose for a bacterium.** Grow the bacteria in tubes with doubling amounts of the drug (the MIC test).

| Drug (micrograms per mL) | 0 | 1 | 2 | 4 | 8 | 16 |
|---|---|---|---|---|---|---|
| Growth? | yes | yes | yes | no | no | no |

The lowest dose with no growth is 4, so the MIC is 4 micrograms per mL. If the drug in the patient's blood can safely reach well above 4, the drug is likely to work.

**Worked example 3: a virus.** Flu viruses that have made new copies inside a cell must be released. The neuraminidase enzyme on the virus surface cuts the link that holds new viruses to the cell. Oseltamivir blocks it, so new viruses stay stuck. It works best when started early, within about two days of symptoms, before most copies have been made.

?? In the first worked example, why does penicillin not harm human cells?
- Because human cells are protected by antibodies.
- *Because human cells have no cell wall for it to attack.
- Because penicillin is too weak.
- Because human cells are too large.
>> The drug blocks wall-building, a process only bacteria have.

## 4
**Under the hood (specialist).**

**Antibiotic classes and modes.** Beta-lactams (penicillins, cephalosporins) block wall cross-linking. Glycopeptides (vancomycin) bind wall precursors. Aminoglycosides and tetracyclines disrupt the bacterial ribosome. Fluoroquinolones block DNA gyrase and topoisomerase. Rifamycins block the bacterial RNA polymerase. Some drugs kill (bactericidal) and some halt growth (bacteriostatic), and the difference matters mainly in severe infection or weak immunity.

**Pharmacology.** What matters is not only the MIC but how drug levels in the body compare with it over time. Some drugs work best when the level stays above the MIC for as long as possible (beta-lactams, time-dependent). Others work best with a high peak (aminoglycosides, concentration-dependent). This decides how often a dose is given.

**Antivirals and why they are harder.** A virus uses host machinery, so there are few safe targets. Successful ones include nucleoside analogues, which look like DNA or RNA building blocks and halt copying when built in (aciclovir, which only becomes active after a herpes enzyme has changed it, so it is concentrated in infected cells; remdesivir), protease inhibitors (used in HIV and hepatitis C, and nirmatrelvir for COVID-19) and entry or release blockers. Hepatitis C is now curable with direct-acting antivirals, with cure rates above 90 per cent. HIV needs combinations of drugs for life to keep resistance down.

**Broad versus narrow spectrum.** A broad-spectrum antibiotic hits many bacteria, which is useful before the cause is known but harms the gut microbes ([[microbiome]]). A narrow one is chosen once the germ is identified, which is better for stewardship.

**Resistance and diagnosis.** Quick tests that tell bacterial from viral infection (for example a blood marker such as procalcitonin, which is raised in many bacterial infections) can help avoid unneeded drugs, but are not perfect.

**Where AI meets it.** The real contact points are in finding and choosing drugs. Models trained on screening data have proposed new antibiotic candidates ([[drug-discovery]]), and structure prediction helps study targets ([[protein-structure]]). Another is reading the sequence of a virus or bacterium to predict which drugs will work. The limit is data: models are only as good as the screens and clinical records they learn from.

?? Why can aciclovir spare uninfected cells?
- It cannot enter normal cells.
- *It is activated mainly by a herpes virus enzyme, so it works mostly in infected cells.
- It is only used on the skin.
- It makes the virus stronger.
>> The first step of activation needs a viral enzyme, which concentrates the drug where the virus is.

## 5
**The frontier (researcher).**

**Open problems in the field.**

- **Few drugs for most viruses.** Most viruses, including those that cause colds, have no specific antiviral. A drug aimed at a protein shared across a virus family, or at a host factor the virus needs, could be broader, but host targets risk side effects. Whether true broad-spectrum antivirals can be made safe is open.
- **New antibiotic classes** are scarce and resistance is rising ([[antibiotic-resistance]]).
- **Phage therapy.** Viruses that infect bacteria can kill resistant bacteria. A small number of patients have been treated on compassionate grounds. Larger controlled trials are limited, so how well it works in general is not established.
- **Using drugs less.** Trials continue on how short a course can safely be. Several trials have found shorter courses as good as longer ones for some infections, which challenges the habit of "always finish the course", though advice differs between illnesses.

**Where AI meets the open questions.** Stokes and colleagues (2020) used a neural network to find halicin, and Wong and colleagues (2023) added methods that explain which parts of a molecule drive the effect. For antivirals, models are used to search for compounds that fit viral proteins. In each case the model proposes and the lab decides. Proposals have been confirmed in animals but few have reached patients so far.

**What is still unknown.** Whether we can build a standing stock of broad antivirals for the next pandemic, and how to keep the old antibiotics working long enough for new ones to arrive.

?? What is one open problem for antiviral drugs?
- Viruses are too large to study.
- *Most viruses have no specific drug, and aiming at host factors risks side effects.
- Antivirals work against bacteria too.
- Viruses are not alive, so nothing can be studied.
>> A drug aimed at the host can be broad but may harm the patient, so safe broad antivirals remain hard.

@@ atp
say: Cells store and carry energy in a small molecule called ATP, which gives up a packet of energy when one of its three phosphate groups is split off.
mixup: ATP is not a fuel stored in bulk like fat or sugar. A body holds only a few tens of grams of it at any time, and it is made and used again and again, so it works like money in a till rather than gold in a vault.
real: In 1997 Hiroyuki Noji, Masasuke Yoshida, Kazuhiko Kinosita and colleagues attached a tiny fluorescent filament to a single ATP synthase fragment and watched it under a microscope. As it split ATP, the filament turned, the first direct sight of a single molecular motor rotating. The same year, Paul Boyer and John Walker shared half of the Nobel Prize in Chemistry for working out how ATP synthase makes ATP.

## 1
Think about how a country pays for things. Gold is heavy and hard to move. A wallet full of small notes is easy to spend. In a bank, big stores of value are turned into small notes that any shop will take.

A cell does the same with energy. The food you eat is like gold bars: rich, but awkward to spend. The cell turns it into millions of small "notes" of energy, which are molecules called **ATP**. Any job inside the cell, such as making a muscle fibre slide, pumping a salt across a membrane or building a protein, accepts the same note.

Each ATP is spent by snapping off one piece of its tail. It then becomes a flat, "empty" version, which goes back to be topped up. A single ATP molecule is spent and refilled thousands of times a day.

?? Why do cells use ATP rather than spending sugar directly?
- Because sugar is poisonous.
- *Because ATP is a small, standard packet of energy that many different jobs can use.
- Because ATP is heavier.
- Because cells cannot store anything.
>> Turning varied food into one standard currency lets every cell process use the same supply.

## 2
**ATP** (adenosine triphosphate) is a small molecule made of an adenine base, a sugar (ribose) and a chain of three phosphate groups. When the cell splits off the end phosphate, ATP becomes **ADP** (adenosine diphosphate) plus a free phosphate, and energy is released for work. To recharge, the cell joins a phosphate back on, using energy from food ([[respiration]]) or from light ([[photosynthesis]]).

**Where you meet it.** Every cell uses ATP: muscle contraction, nerve signalling ([[action-potential]]), copying DNA, building proteins, moving things around inside the cell. Fitness and metabolic tests, such as measuring oxygen use, are indirect checks on how well cells make it.

**How much.** At any moment, a person holds only about 50 grams of ATP, but the body makes and uses an amount close to its own body weight in a day. So each molecule is recycled over a thousand times a day.

**What it is not.**

- It is not a long-term store. Fat and glycogen are the stores.
- It does not give energy "from the bond" in a magical way. The energy comes from the whole reaction, a balance between the products and the starting molecule.
- It is not made only in animals. Plants, fungi and bacteria all use it.

**How to think about it.** ATP is the link between processes that release energy (breaking down food) and processes that need it (building, moving, signalling). It is the middleman that keeps the books ([[metabolism]], [[conservation-of-energy]]). It is built from the same kinds of parts as other biomolecules ([[biomolecules]]).

?? What does a cell do to recharge ADP into ATP?
- Removes a phosphate.
- *Adds a phosphate using energy from food or light.
- Adds a sugar.
- Cools it down.
>> Joining phosphate to ADP stores energy that was released by breaking down food or captured from light.

## 3
**The cycle.** ATP + water → ADP + phosphate + energy. Under standard lab conditions this releases about 30.5 kilojoules per mole of ATP. Inside a cell, where concentrations are kept far from equilibrium, it releases more, about 50 kilojoules per mole.

**Why does splitting ATP give energy?** It is not the bond itself. The three phosphates carry negative charge and repel each other, so ATP is like a compressed spring. After splitting, the products have more freedom to spread out, and they interact better with water. The reaction is "downhill". The cell couples it to an "uphill" job so the pair as a whole runs.

**Worked example: how much of a glucose's energy ends up as ATP?** Burning one mole of glucose in oxygen releases about 2,800 kilojoules. Cells make about 30 ATP from it ([[respiration]]).

- Energy captured as ATP (standard value): $30 \times 30.5 \approx 915$ kJ.
- Share: $915 / 2800 \approx 33\%$.
- If we use the cell's real value of about 50 kJ per mole, it is $30 \times 50 = 1500$ kJ, about 54 per cent.

The rest is released as heat, which is why your body stays warm. Either way, a cell captures a larger share than a petrol car engine does, which captures roughly a quarter or less of the fuel's energy as motion.

**Worked example: how much ATP do you use?** An adult at rest uses roughly 6 to 8 megajoules per day, which is about 7,000 kilojoules, of food energy. If about 40 per cent ends up as ATP at 50 kJ per mole, that is about

$$\frac{0.4 \times 7000}{50} \approx 56 \text{ mol per day}$$

At 507 grams per mole, 56 mol is about 28 kg. Other estimates, with different assumptions, give 50 kg or more. The rough message is that the body recycles tens of kilograms of ATP a day, of the order of its own weight.

?? In the glucose example, what happens to the energy that is not captured as ATP?
- It disappears.
- *It is released as heat.
- It is stored as DNA.
- It becomes oxygen.
>> No energy is lost, only changed: what is not captured in ATP is given off as heat.

## 4
**Under the hood (specialist).**

**How ATP is made.** There are three routes: **substrate-level phosphorylation** (a reaction passes a phosphate directly to ADP, as in glycolysis and one step of the Krebs cycle), **oxidative phosphorylation** in mitochondria, and **photophosphorylation** in chloroplasts. Oxidative phosphorylation produces nearly all the ATP in a human.

**Chemiosmosis.** Peter Mitchell proposed in 1961 (Nobel 1978) that the electron transport chain pumps protons across the inner mitochondrial membrane, building up a proton gradient. The energy of the gradient is the **proton-motive force**, which has an electrical part and a chemical part. Protons flow back through **ATP synthase**, a rotary motor: the flow turns a ring and a central shaft, and each turn changes the shape of three catalytic sites, one after another, so that they bind ADP, form ATP and release it (Boyer's binding-change model, supported by Walker's structure and Noji's 1997 observation). One full turn makes three ATP. A single synthase runs at on the order of 100 ATP per second.

**Energy accounting.** Free energy of ATP hydrolysis in cells is $\Delta G = \Delta G^{0'} + RT \ln \frac{[\text{ADP}][\text{P}_i]}{[\text{ATP}]}$. A cell keeps the ratio of ATP to ADP high, so $\Delta G$ is more negative than the standard value, near −50 to −57 kJ per mole.

**Buffers and speed.** Muscle holds creatine phosphate, which passes a phosphate to ADP in a fraction of a second, so ATP level stays steady in a sprint. In the first seconds of intense work, muscle ATP would run out in a few seconds without this buffer.

**Measurement.** ATP is measured by the light it makes when it is used by the firefly enzyme luciferase, and by fluorescent sensors in living cells. Oxygen consumption (as in a Seahorse assay) estimates how fast mitochondria make ATP.

**Limits.** The "30 ATP per glucose" figure is an estimate, because the number of protons needed per ATP is not a whole number, and some leak. Textbook values range from about 26 to 32.

**Where AI meets it.** The honest connection is about energy cost. A human brain runs on about 20 watts, mostly paid for by ATP ([[brain-energy]]), while a large AI data centre uses megawatts. Researchers compare them to ask how much of the brain's efficiency comes from how it computes, but the comparison is loose, since the two do different things. ATP has no direct role in how AI models work.

?? Why does muscle hold creatine phosphate?
- To store fat.
- *To quickly pass a phosphate to ADP, keeping ATP steady during short bursts of effort.
- To carry oxygen.
- To make bones.
>> It acts as a fast buffer, refilling ATP while slower pathways speed up.

## 5
**The frontier (researcher).**

**Open problems in the field.**

- **Energy allocation.** Cells budget ATP across thousands of jobs. How they decide, and how this changes in disease and ageing ([[ageing]]), is still being worked out. Sensors that report ATP in single living cells now show that levels vary from place to place inside a cell, not only from cell to cell.
- **A role beyond energy.** Patel and colleagues (2017) reported that ATP at the high concentrations found in cells can keep proteins dissolved, acting as a "hydrotrope", which suggests it has a second job unrelated to supplying energy. Whether this is a major function in living cells is still under study.
- **Structure of the factory.** Cryo-electron microscopy has shown how ATP synthases arrange in rows along folds of the mitochondrial membrane, which may help shape the folds. How this arrangement affects the efficiency is not settled.
- **Origins.** Why life settled on ATP, rather than other molecules, is a question for research on the origin of life ([[origin-of-life]]). Some argue that simpler molecules, such as pyrophosphate or thioesters, came first.

**Where AI meets the open questions.** Structure prediction and microscopy analysis ([[protein-structure]]) are used to build models of the ATP synthase and the large complexes that feed it. Models of cell metabolism, built from reaction networks, estimate how a cell shares ATP among tasks. These help generate hypotheses, which then need experiments.

**What is still unknown.** The exact cost in ATP of building and running a cell, and how closely evolution has pushed cells to the physical limits of efficiency.

?? What did Patel and colleagues (2017) suggest about ATP?
- That it cannot store energy.
- *That at the high levels found in cells it can help keep proteins dissolved, a role beyond supplying energy.
- That it is made only in plants.
- That it is a kind of DNA.
>> They proposed ATP acts as a hydrotrope in addition to being the energy carrier.

@@ biodiversity
say: Biodiversity is the variety of life, from genes to species to whole ecosystems, and a richer mix usually helps an ecosystem recover from shocks.
mixup: Biodiversity is not just a count of species or a list of rare animals. It includes variety within species and across habitats, and one species can matter more than many others, depending on what it does.
real: After the severe Minnesota drought of 1987 to 1988, David Tilman and John Downing studied grassland plots at Cedar Creek that had been planted with different numbers of species. They reported in 1994 that the plots with more species lost less of their plant growth and recovered better than species-poor plots, an influential piece of evidence that variety helps an ecosystem withstand shocks.

## 1
Picture two fields next to each other in a dry summer. One is planted with a single kind of wheat. The other is a meadow with dozens of grasses, flowers and clovers.

Then a drought and a fungus arrive. The wheat field depends on one kind of plant, so if the fungus or the dry spell suits that plant badly, the whole field suffers at once. In the meadow, some plants struggle, but others cope well with dry weather, others resist the fungus, and they grow into the gaps. The meadow as a whole keeps going.

It is like a team with many kinds of players, compared with a team of eleven goalkeepers. The variety of living things in a place is its **biodiversity**.

?? Why can a meadow cope with a dry summer better than a field of one crop?
- Because meadow plants need no water.
- *Because different plants cope differently, so some fill in when others struggle.
- Because meadows are bigger.
- Because wheat is not a plant.
>> Variety spreads the risk: not every species fails to the same shock.

## 2
**Biodiversity** is the variety of life at every level: **genes** within a species, **species** within a place, and **ecosystems** across a region.

**Three levels.**

- **Genetic**: differences between individuals, such as the many varieties of rice. It gives a species material to adapt ([[genetic-variation]], [[adaptation]]).
- **Species**: how many kinds, and how evenly the individuals are spread among them.
- **Ecosystem**: the range of habitats, such as reef, forest, wetland and grassland ([[habitats]]).

**Why it matters.** Living things provide food, clean water, pollination, flood control, medicines and soil. The more varied the ecosystem, the more kinds of job are done, and the more likely it is that some species can take over when conditions change. Losing one species can ripple through a [[food-webs|food web]].

**Where you meet it.** Conservation groups count species and map habitat loss to decide where to protect land. Farmers weigh the efficiency of growing one crop against the risk of losing all of it to one pest or weather event. In 2019, a global assessment by the intergovernmental science panel IPBES reported that around a million species were at risk of extinction, many within decades unless action changed.

**What it is not.** More species is not always better in a particular place: an invader that adds one species may push out many. And rarity is not the same as importance.

**How to think about it.** Biodiversity is insurance. A diverse system carries many different "bets", so some pay off whatever happens. This is why people talk about **resilience**, the ability to absorb a shock and recover.

?? Which is an example of genetic diversity?
- The number of forests in a country.
- *Many different varieties of the same crop, each with different traits.
- The number of birds in a flock.
- The size of a lake.
>> Genetic diversity is variation within a species.

## 3
**Counting variety: a worked example.** Ecologists measure not only how many species there are (**richness**) but how evenly individuals are spread (**evenness**). One common score is the **Shannon index**:

$$H = -\sum_i p_i \ln p_i$$

where $p_i$ is the share of individuals that belong to species $i$.

Two plots each have 100 plants of 4 species.

| | Species A | Species B | Species C | Species D |
|---|---|---|---|---|
| Plot 1 | 25 | 25 | 25 | 25 |
| Plot 2 | 97 | 1 | 1 | 1 |

**Plot 1.** Each $p = 0.25$, so $H = -4 \times 0.25 \ln 0.25 = \ln 4 \approx 1.39$. That is the highest possible score for 4 species.

**Plot 2.** $p = 0.97$ for A: $0.97 \ln 0.97 \approx -0.0296$. For each of the three others, $p = 0.01$: $0.01 \ln 0.01 \approx -0.0461$, which times 3 is $-0.138$. So $H = 0.0296 + 0.138 \approx 0.17$.

Both plots have the same richness, 4. But plot 2 is nearly one species, and its score reflects that. The index tells you which would be less affected if its main species failed.

**Why this matters for stability.** In plot 2, if species A is hit by disease, 97 per cent of the plants go. In plot 1, losing A takes a quarter.

**Real cases.** In the 1840s, Ireland relied heavily on a single potato variety, the "Lumper", which had little genetic variety, and the potato blight caused famine. In the 1950s, the main export banana, Gros Michel, was largely wiped out by a soil fungus (Panama disease), and the Cavendish variety replaced it. Today a new strain of the fungus threatens Cavendish.

?? Plot 2 has four species like Plot 1. Why is its Shannon index so much lower?
- It has fewer plants.
- *Almost all the individuals belong to one species, so the plot is very uneven.
- It has no species.
- It was measured wrongly.
>> The index rewards evenness as well as richness.

## 4
**Under the hood (specialist).**

**Measures.** Besides richness and Shannon's $H$, the **Simpson index** $D = \sum p_i^2$ is the chance that two randomly chosen individuals belong to the same species, so lower means more diverse. **Hill numbers** unify these into "effective number of species", $^qD$, with the order $q$ setting how much to weight rare species. For plot 1 above the effective number is 4, and for plot 2 (at $q=1$, $e^H$) it is about 1.2. Diversity is also counted at different scales: alpha (within a site), beta (turnover between sites) and gamma (across a region).

**The stability debate.** Robert May (1972) showed with mathematical models that large random networks of interacting species tend to be less stable as they grow bigger, which seemed to go against the idea that diversity brings stability. Later work separated meanings of stability and noted that real food webs are not random. Tilman's experiments showed that more species can stabilise the *total* growth of a community even when individual species fluctuate more. The mechanism is the **portfolio effect** (like diversified investment) and **insurance**: different species respond differently to the same change. A synthesis of experiments (Hooper and colleagues, 2012) concluded that losing species reduces plant growth and the breakdown of dead material, with effects that at higher levels of loss are comparable in size to those of drivers such as warming and nutrient pollution, though the strength varies.

**Measuring it in the field.** Quadrats and transects for plants, nets, camera traps, acoustic recorders and **environmental DNA** (DNA shed into water or soil, matched against reference libraries). Each method misses something, and richness estimates depend on sampling effort, so ecologists use **rarefaction curves** to compare sites fairly.

**Trends.** The WWF's Living Planet Index has reported average declines in monitored vertebrate populations of about 70 per cent since 1970 (69 per cent in the 2022 report, 73 per cent in 2024, the difference mostly reflecting changes in the data), but the method has been criticised, because a few severe declines can dominate the average (Leung and colleagues, 2020). The direction is not disputed, but the exact size is.

**Where AI meets it.** Machine learning now does much of the counting: image classifiers that identify species in camera-trap photos (Norouzzadeh and colleagues, 2018, reported accuracy above 90 per cent on a large African savanna set), BirdNET, a model that identifies birds from their sound (Kahl and colleagues, 2021), and models on satellite images that map habitat change ([[classification]]). The limits are rare species with few training examples ([[imbalance]]) and places unlike the training data.

?? What does the Simpson index measure?
- The size of the biggest animal.
- *The chance that two randomly chosen individuals belong to the same species.
- The number of habitats.
- The total weight of plants.
>> A lower value means a more diverse community.

## 5
**The frontier (researcher).**

**Open problems in the field.**

- **How much diversity is needed?** Early experiments suggested that a small number of species give most of the function, but studies that look at many functions, many years and changing conditions find that more species are needed (Isbell and colleagues, 2011, found that more species were needed to maintain several ecosystem functions at once than one function). Whether results from plots scale up to landscapes and to the world is still being argued.
- **Tipping points.** Some ecosystems, such as coral reefs or the Amazon, may change abruptly after enough loss. How to detect a coming shift early is an active topic.
- **Measuring loss.** Extinction is hard to count, since many species are not yet described, and changes in local numbers can differ from global ones. A global analysis of long-term local records found that local richness on average has not declined in a simple way, even though composition changes (Dornelas and colleagues, 2014), which is part of an ongoing discussion on how to read the trends.
- **Value and policy.** Targets, such as protecting a share of land and sea, are set politically. Science informs where protection helps most, but the choice of goals is not purely scientific.

**Where AI meets the open questions.** Sound and image classifiers allow monitoring at a scale that was impossible by hand, and models can combine many data types to estimate species ranges. Questions remain on bias, since data are richer where people live, and on whether a model's counts are accurate enough to detect small trends. Used well, AI widens the measuring, but it does not settle why diversity matters or what to do about its loss.

**What is still unknown.** The shape of the link between diversity and resilience in real landscapes, and how close to a threshold ecosystems are.

?? Why is the exact size of the Living Planet Index decline debated?
- Because nobody thinks populations are changing.
- *Because a few very large declines can dominate the average, so the method can overstate or understate the general trend.
- Because all data are from one country.
- Because it counts plants only.
>> The direction of change is widely accepted, but the average is sensitive to extreme cases.

@@ biomolecules
say: Living things are built mainly from four families of large molecules: carbohydrates, fats, proteins and nucleic acids.
mixup: These are not special "living" chemicals that obey different rules. They are ordinary carbon-based molecules, made of the same atoms and held by the same bonds as anything else, just arranged in very large and precise ways.
real: In 1828 the German chemist Friedrich Wohler made urea, a compound found in urine, by heating inorganic ammonium cyanate in his lab. It showed that a molecule of living things could be made from non-living chemicals, and it began to undermine the old belief that life chemistry needed a special life force.

## 1
Look at a house of bricks, and a Lego model, and a necklace of beads. In each, a handful of simple pieces joined in long chains or neat patterns make something much larger and more interesting.

A living body is built in the same way. A few simple pieces are joined by the million into four big families of molecules. **Carbohydrates**, such as sugar and starch, are quick fuel and building material. **Fats**, also called lipids, store energy and form the skin of every cell. **Proteins** do almost all the jobs: they build, move, carry and speed up reactions. **Nucleic acids**, such as DNA, hold the instructions.

Almost everything you eat is one of these four, and so is almost everything you are made of. These are the **biomolecules**.

?? Which of these is NOT one of the four main families of biomolecules?
- Proteins
- Fats
- *Metals
- Carbohydrates
>> The four families are carbohydrates, fats (lipids), proteins and nucleic acids.

## 2
**Biomolecules** are the molecules made by living things, built mostly from the atoms carbon, hydrogen, oxygen and nitrogen, with some phosphorus and sulfur. Carbon is the key: it forms four bonds, so it can build long chains, rings and branches ([[chemical-bonds]]).

**The four families, with what they do.**

| Family | Building block | Main jobs | Examples |
|---|---|---|---|
| Carbohydrates | sugars | quick energy, structure | glucose, starch, cellulose |
| Fats (lipids) | fatty acids and glycerol | long-term energy, cell membranes | cooking oil, butter, cholesterol |
| Proteins | amino acids (20 kinds) | enzymes, structure, transport, signals | haemoglobin, collagen, insulin |
| Nucleic acids | nucleotides (4 kinds in DNA) | store and pass on instructions | DNA, RNA |

**Polymers.** Proteins, starch and DNA are long chains of repeating units joined together, called **polymers**. Fats are an exception: they are not true chains but smaller groupings.

**Why it matters.** Food labels list fats, carbohydrates and proteins because they are the three main sources of energy and building material in a diet. [[digestion]] breaks each family into its building blocks, and the body rebuilds them into its own molecules. Each family also appears in the parts of a cell: membranes are made mostly of fats and proteins ([[cell-membrane]]), and the energy carrier [[atp]] is a small nucleotide.

**What it is not.** Water, salts and vitamins are also needed, but they are not one of the four families. Water is the most plentiful molecule in a body.

**How to think about it.** Structure decides job. A protein folds into a particular shape, and the shape decides what it does ([[protein-folding]]). A DNA sequence of four letters spells out the order of amino acids ([[genetic-code]]). Small differences in the pieces or the folding give very different results.

?? Why can carbon build such a huge variety of molecules?
- Because it is very heavy.
- *Because it forms four bonds, so it can make long chains, rings and branches.
- Because it dissolves in water.
- Because it is magnetic.
>> Carbon's four bonds let it link to itself and to other atoms in many arrangements.

## 3
**Joining and splitting: condensation and hydrolysis.** Living things build polymers by **condensation**: two building blocks join and a water molecule is released. They break them by **hydrolysis**: water is added, and the link splits ([[enzymes]] speed both).

**Worked example: making a tiny protein.** Take two amino acids, glycine and alanine.

- Glycine, $\text{C}_2\text{H}_5\text{NO}_2$, mass about 75.07.
- Alanine, $\text{C}_3\text{H}_7\text{NO}_2$, mass about 89.09.

Join them: the acid end of one meets the amine end of the other, losing one water (18.02).

$$75.07 + 89.09 - 18.02 = 146.14$$

The result is a **dipeptide**, with a new link called a peptide bond. Add 98 more and you have a small protein of 100 amino acids. Because there are 20 kinds of amino acid, the number of possible orders of a chain of 100 is $20^{100}$, more than the number of atoms in the observable universe. Evolution has tried only a tiny fraction.

**Worked example: reading a food label.** A snack bar lists 20 g of fat, 30 g of carbohydrate and 10 g of protein. The usual energy values are about 9 kilocalories per gram of fat, and about 4 per gram of carbohydrate or protein:

- Fat: $20 \times 9 = 180$
- Carbohydrate: $30 \times 4 = 120$
- Protein: $10 \times 4 = 40$

Total about 340 kilocalories. Fat is the densest store, about twice as much per gram, which is why bodies keep long-term reserves as fat.

?? In the snack bar, which family gives the most energy?
- Protein.
- *Fat, which gives 180 of the 340 kilocalories.
- Carbohydrate.
- They give the same.
>> Fat has about 9 kilocalories per gram, over twice that of carbohydrate or protein.

## 4
**Under the hood (specialist).**

**Structure at four levels (proteins).** The **primary** structure is the amino acid sequence. The **secondary** structure is local folding: alpha helices and beta sheets held by hydrogen bonds. The **tertiary** structure is the whole 3D fold of one chain, held by side-chain interactions, with oily parts buried inside. The **quaternary** structure is the arrangement of several chains, as in haemoglobin's four. Anfinsen's experiments on ribonuclease (published in the early 1960s, Nobel 1972) showed that a protein unfolded in the lab can refold by itself, so the sequence holds the information for the shape.

**Carbohydrates.** Glucose can form chains in two ways that matter. Starch and glycogen use alpha links, which our enzymes can split. Cellulose uses beta links, which we cannot split, so it passes through as fibre. A small change in the link changes the job.

**Lipids.** A triglyceride is three fatty acids on a glycerol. Saturated fatty acids have no double bonds and pack tightly, so are solid at room temperature (butter); unsaturated ones have kinks and stay liquid (oils). **Phospholipids** have a water-loving head and two oily tails, so in water they spontaneously form a double layer, the basis of the cell membrane.

**Nucleic acids.** DNA is a double helix of two chains, with the bases A pairing with T and C with G. RNA is usually single stranded, has ribose and uses U instead of T. RNA can both carry information and, in some cases, act as an enzyme, which suggests it may have come first ([[origin-of-life]]).

**How we study them.** Mass spectrometry weighs fragments; X-ray crystallography, NMR and cryo-electron microscopy give structures; sequencing reads DNA and protein order. The Protein Data Bank holds more than two hundred thousand structures.

**Limits of the "four families" picture.** It leaves out vitamins, minerals, many small signal molecules, and the fact that molecules are often combined (glycoproteins, lipoproteins).

**Where AI meets it.** This is one of the strongest real links between AI and biology. A protein sequence is a string of 20 letters, and the question of how it folds was a fifty-year challenge. DeepMind's AlphaFold 2 (Jumper and colleagues, 2021) predicted structures for most test proteins with accuracy close to experiments, and a database of predictions for hundreds of millions of proteins followed ([[protein-structure]]). The analogy to language is real in method, since models treat sequences as text, but a protein is physical, so predictions still need checking.

?? What did Anfinsen's refolding experiments suggest?
- That proteins have no shape.
- *That the amino acid sequence contains the information that decides the folded shape.
- That fats fold proteins.
- That DNA is made of sugar only.
>> A protein unfolded in the lab can refold by itself, so the sequence specifies the shape.

## 5
**The frontier (researcher).**

**Open problems in the field.**

- **Where did the first biomolecules come from?** Miller's 1953 experiment, in which sparks in a flask of simple gases produced amino acids, started the field. Later work argues that early Earth chemistry may have produced RNA building blocks by other routes. Patel and colleagues (2015) showed that a network of reactions starting from hydrogen cyanide, hydrogen sulphide and ultraviolet light could make precursors of nucleotides, amino acids and lipids together. Whether this is how it happened is not known ([[origin-of-life]]).
- **Folding is not the whole story.** Many proteins, or parts of them, have no fixed shape and still work (intrinsically disordered proteins). Cells also separate molecules into droplet-like regions without membranes. How such regions work is a young field.
- **Beyond structure.** Knowing a shape does not tell you how it moves, how it binds partners, or how a mutation changes it. AlphaFold 3 (Abramson and colleagues, 2024) extended prediction to complexes of proteins with DNA, RNA and small molecules. Baker's group has used models to design new proteins that did not exist in nature. Demis Hassabis, John Jumper and David Baker shared the 2024 Nobel Prize in Chemistry for this work.

**Where AI meets the open questions.** Models can now propose a protein for a function and predict how it will fold. Honest limits: they do best where they have much similar data, perform worse on disordered regions and new folds, and say little about how proteins behave over time in a living cell. They also do not explain why life uses these molecules in the first place.

**What is still unknown.** The route from simple chemistry to the first self-copying molecules, and how much of cell function depends on structure that we cannot yet predict.

?? What did Wohler's 1828 synthesis of urea show?
- That urea is a protein.
- *That a molecule found in living things could be made from non-living chemicals.
- That DNA is a double helix.
- That fats can be digested.
>> It weakened the belief in a special life force needed for life chemistry.

@@ blood-sugar
say: After a meal, insulin tells cells to take up sugar from the blood, and between meals glucagon releases stored sugar, which keeps blood sugar within narrow limits.
mixup: Blood sugar is not just the sugar you eat. The body makes it from starch and from stores in the liver, and it is regulated by two hormones working against each other. Diabetes is a failure of that control, not simply eating too much sugar.
real: On 11 January 1922 in Toronto, 14-year-old Leonard Thompson, who was dying of type 1 diabetes, received the first injection of an extract from animal pancreas prepared by Frederick Banting and Charles Best. The first extract was impure and caused little improvement and a reaction, and a purer one prepared by James Collip, given about two weeks later, brought his blood sugar down. Banting and Macleod received the 1923 Nobel Prize for the discovery of insulin.

## 1
Think of a thermostat in a house. If the room gets too hot, the heating turns down. If it gets too cold, the heating turns up. The temperature stays close to the target, without anyone touching a dial.

Your body does the same with sugar in your blood. After a sweet snack, sugar floods in. A gland, the pancreas, releases a signal called **insulin** that tells muscle, fat and liver to take the sugar out of the blood and store it. Hours later, when you have not eaten, the sugar level falls. The pancreas then releases a second signal, **glucagon**, which tells the liver to release stored sugar.

The two signals push in opposite directions, and the level stays within narrow limits. That is **blood sugar control**.

?? What does insulin do after a meal?
- It raises blood sugar.
- *It tells cells to take up sugar from the blood, lowering blood sugar.
- It digests food.
- It makes you hungry.
>> Insulin moves sugar out of the blood into cells and stores.

## 2
**Blood glucose** is the sugar carried in the blood, the main fuel for the brain and a major one for muscles. In a healthy person it stays between about 4 and 8 millimoles per litre, roughly 70 to 140 milligrams per decilitre, in a day. Fasting, it sits at about 4 to 6 mmol/L.

**The two hormones** ([[hormones]]).

- **Insulin**, made by beta cells in the pancreas, lowers blood sugar. Cells take up glucose, the liver and muscles store it as glycogen, and fat tissue stores fat.
- **Glucagon**, made by alpha cells, raises blood sugar. The liver breaks down glycogen into glucose, and makes new glucose from other molecules.

**A loop with negative feedback.** A high level triggers insulin, which lowers the level, which stops insulin. A low level triggers glucagon, which raises the level. This is the textbook example of **negative feedback** in [[homeostasis]].

**Why it matters.** Too much sugar in the blood over years damages blood vessels, nerves, kidneys and eyes. Too little makes you confused and faint within minutes, because the brain depends on a steady supply. In **diabetes**, the control fails. In type 1, the immune system destroys the insulin-making cells ([[allergy-autoimmunity]]), so insulin must be given. In type 2, cells respond poorly to insulin, and the pancreas eventually cannot make enough.

**Where you meet it.** People with diabetes check their sugar with finger-prick meters or wearable sensors, and use insulin or other drugs. The sugar comes from digested carbohydrate ([[digestion]]).

**What it is not.** It is not the same as how sweet food tastes, and a low-sugar diet is not the same as good control.

?? What is the role of glucagon?
- It lowers blood sugar after a meal.
- *It raises blood sugar between meals by releasing stored sugar from the liver.
- It makes insulin.
- It carries oxygen.
>> Glucagon works against insulin to stop sugar from falling too low.

## 3
**How little sugar is really in your blood.** An adult has about 5 litres of blood. Take a level of 5 mmol/L. The molar mass of glucose is 180 g per mole.

$$5 \text{ L} \times 5 \text{ mmol/L} = 25 \text{ mmol} = 0.025 \text{ mol} \times 180 \text{ g/mol} = 4.5 \text{ g}$$

So about 4.5 grams, roughly a teaspoon, is in the blood. A can of fizzy drink holds about 35 grams of sugar. If that went straight into the blood without being cleared, it would raise the level to many times normal. (Glucose also spreads into other body fluid, so the rise would be smaller than this simple sum, but still far above safe.) It is the speed of insulin and the liver that keeps the level down.

**A meal, step by step.**

1. You eat starch. Digestion turns it into glucose, which enters the blood.
2. Blood sugar rises, from perhaps 5 to 7 mmol/L.
3. Beta cells sense the rise and release insulin.
4. Insulin makes cells put glucose carriers (GLUT4 in muscle and fat) on their surface, so glucose enters. The liver stores some as glycogen.
5. Blood sugar falls back to about 5 within two hours or so. Insulin falls too.
6. Many hours later, in a fast, the level drifts down, glucagon rises, and the liver releases glucose.

**A table of the tests.**

| Test | Normal | Diabetes |
|---|---|---|
| Fasting glucose | below 5.6 mmol/L (100 mg/dL) | 7.0 mmol/L (126 mg/dL) or above |
| 2 hours after 75 g glucose drink | below 7.8 mmol/L (140 mg/dL) | 11.1 mmol/L (200 mg/dL) or above |
| HbA1c (average over about 3 months) | below 5.7% | 6.5% or above |

?? Why is only about 4.5 grams of glucose in a person's blood at one time?
- Because the body does not need sugar.
- *Because insulin and the liver remove it quickly, keeping the level near 5 mmol/L in about 5 litres of blood.
- Because blood cannot carry sugar.
- Because the brain does not use sugar.
>> A small amount at a steady level is enough to supply cells, and control keeps it from rising.

## 4
**Under the hood (specialist).**

**Sensing.** Beta cells take up glucose through a transporter (GLUT2 in rodents) and burn it, which raises the ATP to ADP ratio ([[atp]]). That closes ATP-sensitive potassium channels, depolarises the cell and opens calcium channels, and calcium triggers release of insulin granules ([[ion-channels]]). This is the target of sulfonylurea drugs, which close the same channel. There are two phases of release: a quick burst and a longer sustained one.

**Insulin action.** Insulin binds a receptor on the cell surface, setting off a chain of signals that moves GLUT4 carriers to the membrane in muscle and fat. In the liver it switches off glucose production. Other hormones (adrenaline, cortisol, growth hormone) raise glucose and are part of why stress and illness upset control. Gut hormones, such as GLP-1, boost insulin after eating. Drugs that mimic GLP-1 (semaglutide) lower blood sugar and body weight.

**Insulin resistance.** In type 2 diabetes, tissues respond less, so beta cells make more, until they fail. Weight loss, exercise and some drugs (metformin, which reduces liver glucose output) improve it.

**Measuring it.** Finger-prick meters use an enzyme (glucose oxidase) on a strip. **Continuous glucose monitors** use a thin sensor under the skin that measures glucose in the fluid between cells every few minutes. This fluid reading lags the blood by several minutes, and sensors have errors that matter near low values.

**Control engineering.** The "artificial pancreas" joins a continuous sensor, an insulin pump and a control algorithm that adjusts doses, usually by predicting glucose for the next hour (model predictive control). Commercial systems are in use for type 1 diabetes, but people still announce meals.

**Evidence.** The Diabetes Control and Complications Trial (1993) showed that tight control in type 1 diabetes cut eye, kidney and nerve damage substantially. Tighter is not always better: it raises the risk of dangerous lows.

**Where AI meets it.** The control loop is a real [[feedback-loops|feedback loop]], and glucose forecasts are a [[time-series]] problem. Zeevi and colleagues (2015) measured glucose responses to meals in about 800 people and found that different people responded very differently to the same food. A model that used gut microbes, blood tests and habits predicted responses better than counting carbohydrates ([[microbiome]]). This has not yet been shown to improve long-term health, and later studies of personalised diets give mixed results.

?? Why do sensors in the skin lag behind finger-prick blood readings?
- They are broken.
- *They measure sugar in the fluid between cells, which follows blood sugar after a delay.
- They measure insulin instead.
- They only work at night.
>> Glucose takes a few minutes to move from blood into the tissue fluid.

## 5
**The frontier (researcher).**

**Open problems in the field.**

- **A real cure for type 1.** Replacing the lost cells with stem-cell-derived beta cells has reached early human trials, and the hard parts are protecting the new cells from the immune system without lifelong drugs, and making enough of them. Another path delays the disease: the drug teplizumab, which targets immune T cells, delayed the onset of type 1 diabetes in at-risk people by about two years in a trial (Herold and colleagues, 2019).
- **Why does type 2 progress?** The order of events, insulin resistance first or beta cell failure first, and the role of fat in the liver and pancreas, are still argued. Some people go into remission after large weight loss (the DiRECT trial, Lean and colleagues, 2018), but many regain.
- **Closing the loop.** Fully automatic insulin delivery, including meals, needs faster insulin, better sensors or the ability to deliver glucagon safely.
- **What is a healthy level?** Responses vary between people and over the day. Whether the usual cut-offs suit everybody, or whether short spikes in people without diabetes matter for health, is an area of active study with limited evidence.

**Where AI meets the open questions.** Learning-based controllers can adapt to one person's patterns, and trials of closed-loop systems are growing. Reinforcement learning ([[reinforcement]]) has been explored for dosing, though mainly in simulation, since errors in real patients are dangerous. A caution from Zeevi-type work is that personalised predictions have mostly been tested over short periods and small studies.

**What is still unknown.** Whether the immune attack in type 1 can be stopped for good, and how to keep control good over decades without the burden of constant management.

?? What did Zeevi and colleagues (2015) find?
- Everyone responds identically to the same food.
- *People differ greatly in their glucose response to the same foods, and a model using personal data predicted it better than counting carbohydrate.
- Sugar has no effect on blood glucose.
- Insulin is made in the liver.
>> Their results suggested that personalised advice may beat one-size-fits-all rules, though long-term benefit is unproven.

@@ brainstem-cerebellum
say: The brainstem keeps basic things such as breathing, heartbeat and waking going, and the cerebellum fine-tunes movement and balance.
mixup: The cerebellum is not just a movement machine and the brainstem is not just a cable. The cerebellum holds most of the brain's neurons and learns to predict the results of movements, and the brainstem is full of its own circuits that run breathing and alertness.
real: Jean-Dominique Bauby, a French magazine editor, had a stroke in the brainstem in 1995 that left his mind intact but his body almost completely paralysed, a condition called locked-in syndrome. He wrote a whole book, The Diving Bell and the Butterfly (1997), by blinking his left eyelid to choose letters, one by one, which shows how much of thought sits above the brainstem and how much of the body's movement passes through it.

## 1
Picture a big ship. The captain on the bridge decides where to go. But below decks, in the engine room, engineers keep the engine turning, the pumps running and the lights on, day and night, without being told. And a pilot's steady hand on the wheel adjusts for waves, so the ship stays smooth and on course.

Your brain has the same arrangement. The thinking, planning part is the captain. The **brainstem**, at the base of the brain where it meets the spinal cord, is the engine room: it keeps you breathing, keeps your heart going and keeps you awake. And the **cerebellum**, the wrinkled lump at the back, is the steady hand: it smooths and fine-tunes every movement and keeps you balanced.

You do not think about either, but you could not live or move without them.

?? Which part of the brain keeps breathing and heartbeat going?
- The cerebellum.
- *The brainstem.
- The skull.
- The eyes.
>> The brainstem runs the basic life functions without conscious effort.

## 2
The **brainstem** is the stalk that joins the brain to the spinal cord. It has three parts, from bottom to top: the **medulla**, the **pons** and the **midbrain**.

- It contains circuits that set the rhythm of breathing and control heart rate and blood pressure.
- It handles reflexes such as coughing, swallowing, blinking and pupil response to light.
- Almost every message between the body and the brain passes through it.
- Networks within it help keep you awake and alert.

The **cerebellum** ("little brain") sits behind the brainstem and is packed with neurons, more than all the rest of the brain together. It does not start movements. It compares what you meant to do with what is happening, and corrects, so that actions are smooth, accurate and well timed. It also helps with balance and learning skills such as riding a bike.

**Why it matters.** In emergency care, doctors test brainstem reflexes (pupils, blinking when the eye is touched, gagging) to judge how badly the brain is hurt, and loss of all of them is part of the legal tests for brain-stem death. Cerebellar damage, from stroke, injury, alcohol or disease, leads to clumsy, shaky, drunk-like movement.

**What they are not.** They are not the part that thinks or decides. But they matter just as much, because damage there is often more dangerous than damage to the thinking areas.

**How to think about it.** These parts form fast, automatic loops ([[neural-circuits]]), unlike the slower, flexible cortex. They are two of the main regions of the brain with their own jobs ([[brain-regions]]), and they do the work that frees your attention for everything else. The signals themselves are nerve pulses ([[action-potential]]).

?? What happens when the cerebellum is damaged?
- The person stops breathing.
- *Movement becomes clumsy and shaky, with poor balance.
- The person cannot think.
- The person cannot see.
>> The cerebellum fine-tunes movement, so damage makes movement uncoordinated.

## 3
**Why you cannot just hold your breath. A worked example of a brainstem loop.** Breathing is an automatic feedback loop.

1. Cells make carbon dioxide as a waste product ([[respiration]]).
2. CO2 dissolves in blood and makes it slightly more acid.
3. Sensors in the medulla and in blood vessels detect the rise in CO2 or the fall in pH.
4. The medulla's breathing centres speed up the muscles of the diaphragm and ribs.
5. You breathe out more CO2, the level falls, and breathing eases off.

If you hold your breath, the CO2 builds up and the urge to breathe grows until the brainstem wins. The urge comes mainly from rising CO2, not from falling oxygen. (This is also why a long breath-hold after rapid deep breathing is dangerous: rapid breathing lowers CO2 and delays the urge, while oxygen can fall too far before you feel it.)

**Why the cerebellum is needed: a delay example.** Nerve signals and the body take time. From eye to brain to muscle, a correction based on what you see takes about 100 milliseconds or more.

| Movement | Duration | Can vision correct it in time? |
|---|---|---|
| Slow reach for a cup | 1,000 ms | Yes, many times |
| Fast reach to catch a ball | 300 ms | Only 1 or 2 corrections |
| A fast piano note | 50 ms | No |

For the fast movements, the brain cannot wait for feedback. The cerebellum builds an internal **forward model**: it predicts what the result of a motor command will be and corrects before the error arrives. When you learn a new skill, the cerebellum improves that prediction.

**Seeing it in the clinic.** In the finger-to-nose test, a person touches their nose and then the doctor's finger, back and forth. With cerebellar damage, the finger overshoots and wobbles as it nears the target (an intention tremor).

?? Why is the cerebellum useful for fast movements?
- It makes muscles bigger.
- *It predicts the results of movement commands, so errors can be corrected before slow feedback arrives.
- It sends the signal to move.
- It stores memories of faces.
>> Feedback is too slow for fast actions, so a predictive model is needed.

## 4
**Under the hood (specialist).**

**Brainstem anatomy and function.** The medulla houses the respiratory and cardiovascular centres and reflexes such as vomiting and swallowing. The pons relays between cortex and cerebellum and helps with breathing rhythm. The midbrain handles eye movement and visual and auditory reflexes. The **reticular formation** runs through all three, with groups of neurons that release chemicals such as noradrenaline, serotonin and dopamine to the whole brain. Moruzzi and Magoun (1949) showed that stimulating it wakes a sleeping animal. Most of the cranial nerves, ten of the twelve pairs, arise from it. Breathing rhythm arises in a cluster of neurons in the medulla, the preBotzinger complex, identified by Smith and colleagues in 1991, and the neurons there make the rhythm in a slice of tissue removed from the animal.

**Brainstem death.** Tests include absent pupil, corneal, gag and cough reflexes, no response to cold water in the ear, and **apnoea** (no breathing effort when CO2 is allowed to rise). The details of criteria differ between countries, and the concept is accepted in law in many but is debated in ethics ([[medical-ethics]]).

**Cerebellar circuit.** The cerebellum has about 69 billion of the brain's roughly 86 billion neurons (Azevedo and colleagues, 2009), though it is only about a tenth of its volume. The input route: **mossy fibres** feed **granule cells**, tiny and numerous. Granule cells send **parallel fibres** to enormous **Purkinje cells**, whose long dendrites receive up to many thousands of inputs. Purkinje cells are the only output of the cerebellar cortex, and they inhibit deep nuclei. A second input, the **climbing fibre**, from the inferior olive, wraps around one Purkinje cell and signals errors.

**Theories of learning.** Marr (1969) and Albus (1971) proposed that the climbing fibre acts as a teacher: when a movement has an error, it weakens the parallel fibre synapses that were active. Ito and colleagues found long-term depression at those synapses, which fits. Forward-model ideas (Wolpert, Miall and Kawato) extended the account.

**Beyond movement.** Imaging and patient studies link the cerebellum to attention, language and emotion, and to conditions such as autism. How far these roles reach is still debated.

**Where AI meets it.** The Marr-Albus design is an early example of a brain-inspired learning machine: a huge layer of granule cells expands the input into a sparse code, and a Purkinje cell learns a weighted readout, much like a [[perceptron]] on top of a large random expansion. Albus (1975) turned this into a robot controller, the CMAC ([[robotics]]). The match is loose: real cerebellar learning has several cell types and plasticity rules, and AI models are far simpler.

?? In the Marr and Albus theory, what does the climbing fibre do?
- It carries oxygen.
- *It signals errors that adjust the strength of connections onto the Purkinje cell.
- It starts the movement.
- It stores long-term memories of words.
>> The climbing fibre acts as a teaching signal.

## 5
**The frontier (researcher).**

**Open problems in the field.**

- **How is breathing rhythm made?** The preBotzinger complex generates the inspiratory rhythm, but whether the rhythm comes from pacemaker cells, from network interactions, or both, is still discussed. Other groups of neurons shape different phases of breathing, and how they all combine with sighs, speech and emotion is unclear.
- **What does the cerebellum compute?** Beyond error correction in movement, it connects to the association areas of the cortex. Schmahmann's work proposed a "cognitive affective syndrome" after cerebellar damage. Researchers are testing whether the cerebellum applies the same kind of prediction to thought as it does to movement, but this remains a hypothesis ([[predictive-processing]]).
- **Consciousness and the brainstem.** Large damage to the cortex can leave a person awake; brainstem damage in the right place ends consciousness. This has led to debate about whether basic arousal systems are part of the machinery of experience or only an on-switch for it. Theories differ, and this is not settled.

**Where AI meets the open questions.** Models of the cerebellum feed into control and learning theory ([[prediction]]). Recent work has used the cerebellum's design, with its huge expansion layer and sparse code, as inspiration for network layers and as a test for ideas about learning, though evidence that real brains learn that way is limited. For brainstem death and coma, AI is being tried on brain scans and EEG to predict recovery, but the results are early and cannot replace clinical judgement.

**What is still unknown.** The full list of what the cerebellum contributes beyond movement, and how rhythm, arousal and awareness arise from the brainstem's circuits.

?? Why is it debated what the cerebellum does beyond movement?
- Because it has no neurons.
- *Because imaging and patient evidence link it to attention, language and emotion, but the exact roles and mechanisms are not settled.
- Because it is not connected to the rest of the brain.
- Because all scientists agree it only handles movement.
>> The evidence for wider roles is suggestive but still under study.

@@ breathing-circulation
say: The lungs bring oxygen into the blood, and the heart pumps blood around the body, carrying oxygen and food to every cell and carrying waste away.
mixup: You do not breathe in oxygen and breathe out carbon dioxide only. Air you breathe out still holds about 16 per cent oxygen, and the real work is done in the blood, which carries gases to and from cells that are far from the air.
real: In 1628 William Harvey argued that blood must circulate. He estimated how much blood the heart pushes out with each beat and showed the total in an hour far exceeded what the body could make from food, so the same blood must return. In 1661 Marcello Malpighi used a microscope on a frog's lung and saw the tiny vessels, capillaries, that join arteries to veins, which Harvey's theory had required but he could not see.

## 1
Think of a city's delivery system. A big warehouse takes in goods. A network of roads and trucks then carries those goods to every house, and on the way back brings away the rubbish.

Your body is a city of trillions of cells. Each cell needs oxygen to release energy from food, and it makes waste, carbon dioxide. The **lungs** are the warehouse door: air comes in, and oxygen passes into the blood. The **blood** is the fleet of trucks, and the **blood vessels** are the roads. The **heart** is the pump that keeps the trucks moving. At every cell, oxygen is dropped off and carbon dioxide is picked up and brought back to the lungs to leave.

That is how a breath of air becomes oxygen in a toe.

?? What carries oxygen from the lungs to the toe?
- The skin.
- *The blood, pumped by the heart.
- The bones.
- The stomach.
>> Blood is the carrier and the heart is the pump.

## 2
**Breathing** (ventilation) moves air in and out of the lungs. **Circulation** moves blood around the body. Together they deliver oxygen and take away carbon dioxide ([[respiration]]).

**The route of a breath.** Air goes down the windpipe, into branching tubes, to millions of tiny air sacs called **alveoli**. Each alveolus is wrapped in a net of tiny blood vessels. The walls are so thin that oxygen passes into the blood and carbon dioxide passes out by **diffusion** ([[transport]]).

**The route of the blood.** The heart is two pumps side by side. The right side sends blood to the lungs to pick up oxygen. The left side sends the oxygen-rich blood to the whole body. Blood leaves the heart in **arteries**, passes through tiny **capillaries** where it swaps gases and nutrients with the tissues, and comes back in **veins**.

**What carries the oxygen.** Red blood cells hold **haemoglobin**, a protein with iron that binds oxygen. Very little oxygen simply dissolves in blood, so without haemoglobin the blood would carry far too little.

**Why it matters.** Lungs, heart and vessels are organs working together as one system ([[tissues-organs]]). Heart rate monitors, asthma inhalers and blood-oxygen clips all measure or help this delivery system. Hormones travel in the blood to their targets ([[hormones]]), and the kidneys filter it ([[kidneys]]).

**What it is not.** Breathing is not the same as respiration in cells. Breathing moves air. Cell respiration is the chemical process that uses the oxygen.

?? Where does oxygen pass from air into blood?
- In the windpipe.
- *In the alveoli, across very thin walls into nearby capillaries.
- In the nose.
- In the heart.
>> Alveoli are thin and surrounded by capillaries, so gases can diffuse across.

## 3
**How much oxygen does the blood carry? A worked example.** Typical values for an adult at rest:

- Haemoglobin: 150 g per litre of blood.
- Each gram of haemoglobin can bind about 1.34 mL of oxygen when full.
- Blood leaving the lungs is about 98 per cent full (saturated).
- The heart pumps about 5 litres of blood per minute (cardiac output).

**Oxygen in each litre of blood.**

$$150 \times 1.34 \times 0.98 \approx 197 \text{ mL}$$

(plus a few mL dissolved in water, which we ignore.) So about 200 mL of oxygen per litre.

**Delivery per minute.**

$$5 \text{ L/min} \times 200 \text{ mL/L} = 1000 \text{ mL/min}$$

**Use at rest.** The body uses about 250 mL of oxygen per minute at rest. So only a quarter is taken from the blood. Blood returning to the heart is still about 75 per cent saturated, a large reserve.

| | Rest | Hard exercise |
|---|---|---|
| Cardiac output | 5 L/min | 20 L/min or more in fit people |
| Delivery | 1000 mL/min | 4000 mL/min |
| Oxygen used | 250 mL/min | 3000 mL/min or more |

During hard exercise, the heart pumps four times as much and muscles take more of the oxygen from each litre. That is why your heart rate and breathing both rise.

**Following one blood cell.** Right side of the heart, then lungs (collects oxygen), left side, aorta, a muscle capillary (gives up oxygen, takes CO2), veins, right side again. A full round trip takes about a minute at rest.

?? If the heart pumps 5 L/min and each litre carries 200 mL of oxygen, how much oxygen is delivered per minute?
- 40 mL
- 200 mL
- *1,000 mL
- 5,000 mL
>> 5 times 200 equals 1,000 mL per minute.

## 4
**Under the hood (specialist).**

**Gas exchange.** Oxygen moves by diffusion down a pressure difference: alveolar air has an oxygen partial pressure of about 100 mmHg, and blood arriving from the body has about 40 mmHg. Equilibrium is reached within about a third of the time the blood spends in the capillary, which leaves a margin. The barrier is about half a micrometre thick. A human lung is estimated to have several hundred million alveoli; estimates of the total surface area vary, often quoted around 70 square metres or more, and the common "tennis court" comparison is an overstatement.

**The oxygen dissociation curve.** Haemoglobin binds oxygen cooperatively, so the curve is S-shaped. At the lungs, where oxygen pressure is high, haemoglobin is nearly full. In tissues, where pressure is low, it gives oxygen up readily. Higher CO2, acid, temperature and a compound called 2,3-BPG move the curve to the right, so haemoglobin releases more oxygen where muscles are working (the Bohr effect, 1904).

**Carbon dioxide transport.** Most CO2 travels as bicarbonate, made in red cells by the enzyme carbonic anhydrase ([[enzymes]]), some bound to haemoglobin, and some dissolved.

**The Fick principle.** Oxygen use equals cardiac output times the difference between oxygen content in arterial and venous blood. With our numbers: $250 = Q \times (200 - 150)$ mL/L, giving $Q = 5$ L/min. This was used to measure cardiac output.

**Matching air to blood.** If part of the lung is poorly ventilated, blood vessels there narrow and send the blood to better-ventilated areas (hypoxic pulmonary vasoconstriction). Mismatch of ventilation and blood flow is a major cause of low oxygen in lung disease.

**Measuring it.** A **pulse oximeter** shines red and infrared light through a fingertip. Oxygenated and deoxygenated haemoglobin absorb the two colours differently, and the pulsing of arterial blood lets the device isolate the arterial signal (invented by Takuo Aoyagi in the 1970s). Normal readings are 95 to 100 per cent. An ECG records the heart's electrical activity, and a spirometer measures how much air you can blow out.

**Limits.** Oximeters can read too high in people with darker skin, as shown by Sjoding and colleagues (2020), who compared oximeter and blood measurements in hospital patients and found hidden low oxygen more often in Black patients. Regulators and manufacturers have been asked to improve calibration.

**Where AI meets it.** Real, specific links: deep neural networks read ECG recordings to detect arrhythmias. Hannun and colleagues (2019) trained one on over 90,000 recordings from tens of thousands of patients and reported cardiologist-level accuracy at classifying 12 rhythm types ([[classification]], [[time-series]]). Wearable devices apply similar models to heart signals. The oximeter bias story is also a lesson in how measurement bias flows into any model built on top ([[fairness]]).

?? Why does the Bohr effect help working muscle?
- It cools the blood.
- *Extra CO2 and acid make haemoglobin release more oxygen where it is needed most.
- It makes blood thicker.
- It stops the heart.
>> The S-shaped curve shifts right in active tissue, so oxygen is released more readily.

## 5
**The frontier (researcher).**

**Open problems in the field.**

- **How does the body sense oxygen?** Gregg Semenza, William Kaelin and Peter Ratcliffe shared the 2019 Nobel Prize in Physiology or Medicine for showing how cells detect oxygen levels and respond through a protein complex called HIF. How these responses are tuned in different tissues, and how to use them against anaemia, cancer and stroke, is under study.
- **Lung repair.** Lungs repair poorly after severe damage, and chronic lung diseases are leading causes of death. Whether the lung has stem cells that can be encouraged to rebuild is under investigation.
- **Heart disease.** The adult human heart regenerates very little after a heart attack. Studies in zebrafish and newborn mice show that hearts can regrow under some conditions, but turning that into therapy for people has not been achieved.
- **Fair measurement.** Making oximeters and other sensors accurate for all skin tones is a current engineering and regulatory question.

**Where AI meets the open questions.** Models can find disease in heart and lung images and signals, and predict risk from wearables, but they depend heavily on who was in the training data. Bias in measurement leads to bias in models. Another line of work builds computer models of blood flow in the heart and arteries (digital twins), which could one day guide surgery, but still need validation in patients. These tools support doctors; they do not replace testing in people.

**What is still unknown.** How to make hearts and lungs repair themselves, and how much of heart and lung disease could be predicted years in advance from everyday wearable signals.

?? Why was the oximeter finding of Sjoding and colleagues (2020) important?
- It showed oximeters are always accurate.
- *It showed oximeters could overestimate oxygen in patients with darker skin, which can hide dangerously low oxygen.
- It showed lungs have no alveoli.
- It showed that oxygen is not needed.
>> It highlighted a measurement bias with real consequences for patients and for any model built on the data.

