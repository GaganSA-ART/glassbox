@@ human-evolution
say: Humans share ancestors with the other apes, and our species grew out of a long line of African relatives over millions of years, not out of any living ape.
mixup: Humans did not evolve from chimpanzees. Humans and chimpanzees are cousins that share a common ancestor, which lived roughly six to ten million years ago and was neither a chimp nor a human.
real: In 2010 Svante Pääbo's team published a draft of the Neanderthal genome, read from small samples of bone about 40,000 years old. Comparing it with living people showed that people whose families come from outside Africa carry roughly one to two per cent Neanderthal DNA, evidence that our ancestors met and had children with Neanderthals. Pääbo received the 2022 Nobel Prize in Physiology or Medicine for this work.

## 1
Think of a huge family tree, drawn on a wall. You and your cousins sit on one branch. Your cousins' cousins sit on the next branch along. Follow the lines back far enough and they all meet at a great-great-great-grandparent that nobody alive remembers.

Humans fit into that picture too, only the tree is much bigger. Chimpanzees, gorillas, orangutans and people are all apes, and we are branches of the same tree. Go back about six to ten million years and you reach an ape that was the ancestor of both chimpanzees and humans. Its children went separate ways. One line became chimpanzees and bonobos. The other, over a very long time, gave rise to a family of upright-walking apes, and one of those twigs is us.

No single ape "turned into" a human. Small changes added up over hundreds of thousands of generations, and many other kinds of early human lived and died along the way. We are the only twig still alive. **Human evolution** is the story of that branching, pieced together from bones and, now, from DNA.

?? Which description of our relationship with chimpanzees is right?
- Humans are descended from modern chimpanzees.
- Chimpanzees are descended from modern humans.
- *Humans and chimpanzees share a common ancestor that was neither one.
- Humans and chimpanzees are unrelated.
>> Both lines descend from an earlier ape; neither of us descends from the other.

## 2
**Human evolution** is the history of how the human lineage split from the other apes and changed over time. It has three main kinds of evidence:

- **Fossils**: bones, teeth and stone tools from early relatives, dated by the rock around them and by radioactive decay ([[fossils]]).
- **Living bodies**: we share a body plan with the apes, down to the same bones in our hands. Our chromosomes match too: apes have 24 pairs, and we have 23 because two ape chromosomes fused into our chromosome 2.
- **DNA**: the genomes of people and chimpanzees match in about 98.8 per cent of the positions that can be lined up. The differences are used to draw a tree ([[phylogeny]]) and to estimate when branches split.

**Where you meet it.** Museums, school textbooks, ancestry tests and news about new fossil finds. Researchers now read DNA from bones tens of thousands of years old, and from some far older.

**What it is not.** It is not a ladder with apes at the bottom and people at the top. It is a bush with many branches, several of which lived at the same time. And it does not mean a goal was being pursued: [[natural-selection]] favours whatever works in the place and time, with no aim.

**How to think about it.** Treat it as ordinary evolution applied to one family. The same ideas that explain finches and fish ([[speciation]], [[mutation]]) explain us. What makes our case special is how many kinds of evidence we can pile up, and how much we care about the answer.

?? Why do humans have 23 chromosome pairs while other apes have 24?
- Humans lost a chromosome through disease.
- *Two ape chromosomes fused into one in the human line, which is our chromosome 2.
- Apes gained a pair after our lines split.
- Chromosome counts are random and mean nothing.
>> The fusion left tell-tale DNA in the middle of chromosome 2 that matches the two separate ape chromosomes.

## 3
**Reading a family tree from a table.** Here is a tiny version of how scientists decide who is closest. Take four short stretches of DNA, written with the letters A, C, G, T, for four species. Only the positions where they differ are shown.

| Position | Human | Chimp | Gorilla | Orangutan |
|---|---|---|---|---|
| 1 | A | A | G | G |
| 2 | C | C | T | T |
| 3 | G | G | G | A |
| 4 | T | C | T | C |
| 5 | A | A | C | C |

Count the differences between each pair. Human and chimp differ at 1 position (position 4). Human and gorilla differ at 3 (positions 1, 2 and 5). Human and orangutan differ at all 5 positions. Fewest differences means closest relatives, so human and chimp are joined first, then gorilla, then orangutan.

**Dating a split with a molecular clock.** Mutations pile up at a roughly steady rate. Suppose two lineages differ at 1.2 per cent of positions. Each lineage has changed by half of that, 0.6 per cent. If one lineage gains about $5 \times 10^{-10}$ changes per position per year:

$$t = \frac{0.006}{5\times10^{-10}} = 1.2\times10^{7}\ \text{years}$$

That is about twelve million years, older than the six to eight million that fossils suggest. The gap is real and debated: the rate may have been faster or slower in our ancestors, and gene lineages can split well before the species do. A clock is only as good as its rate.

?? In the table, which pair differs at the fewest positions, and what does that suggest?
- Human and orangutan, so they are closest.
- Gorilla and orangutan, so they are closest.
- *Human and chimp, with 1 difference, so they are closest relatives.
- All pairs are equal, so nothing can be said.
>> Fewer differences means less time since a shared ancestor, so human and chimp are joined first.

## 4
**Under the hood (specialist).** A few pieces of machinery do most of the work.

**Dating.** Radiometric dating uses decay: potassium-argon and argon-argon for volcanic ash layers (useful from about a hundred thousand years to billions), uranium series for cave formations, and radiocarbon for organic remains younger than about 50,000 years. Fossils are usually dated by the ash or cave layers above and below them, not directly.

**Genomes.** Ancient DNA breaks into short pieces and picks up characteristic chemical damage at the ends of fragments, which helps researchers tell ancient DNA from modern contamination. Libraries are built, sequenced and compared with a reference human genome. Admixture is detected with statistics such as the D-statistic (the ABBA-BABA test): if humans from one region share more rare variants with Neanderthals than humans from another region do, there was gene flow.

**Models of population history.** Methods such as PSMC read the pattern of heterozygous sites in a single genome to infer how large the ancestral population was over time. Results show our ancestors went through periods of small population size.

| Question | Main method | Main limit |
|---|---|---|
| Who are our closest relatives? | DNA comparison, tree building ([[phylogeny]]) | Needs a good substitution model |
| When did lines split? | Molecular clock plus fossil calibration | Rate uncertainty |
| Did groups interbreed? | ABBA-BABA, admixture graphs | Ancient DNA survives poorly in hot places |
| What did a fossil animal do? | Anatomy, tooth wear, isotopes | Soft tissue is missing |

**Where AI meets it.** Machine learning is used on this field in a few specific ways. Scans of fossils, taken by CT, are cleaned up and separated from surrounding rock with [[segmentation]], so that skulls can be studied without breaking the rock. Statistical and machine-learning methods have been used to search genomes for traces of gene flow from "ghost" ancient groups that left no known fossils: Durvasula and Sankararaman (2020) used a reference-free method on West African genomes and found signs of mixing with an unknown archaic group. The link is one of tools, not of theory: the evolutionary question itself is unchanged.

?? What does the ABBA-BABA test look for?
- The age of a fossil in years.
- *An excess of shared rare variants that signals gene flow between groups.
- The number of chromosomes in a species.
- Damage to ancient DNA.
>> If one population shares more rare variants with Neanderthals than another does, mixing is the best explanation.

## 5
**Landmark findings.** Green and colleagues (2010) published the draft Neanderthal genome and showed that non-African people carry Neanderthal ancestry. Reich and colleagues (2010) found, from a finger bone in Denisova Cave in Siberia, a previously unknown group, the Denisovans, known first from DNA rather than from a skeleton; people in parts of Oceania carry notable Denisovan ancestry. Hublin and colleagues (2017) described fossils from Jebel Irhoud in Morocco with features already like ours, which a companion study (Richter and colleagues, 2017) dated to roughly 300,000 years ago. Berger and colleagues (2015) described *Homo naledi* from the Rising Star cave in South Africa, a small-brained relative that later work dated to a few hundred thousand years ago, a surprisingly recent date for such a primitive-looking species.

**What these changed.** Our origins were not a single event in one valley. African populations were linked by gene flow, and the picture is a web of groups that split, met and mixed, not a clean tree.

**Open questions.**

- Where in Africa did the earliest *Homo sapiens* come from, and was it a single place? Many researchers now favour a "multiregional Africa" model, but this is debated.
- How much did mixing with archaic groups help or harm us? Some inherited variants seem to have helped with immunity or altitude, others may have been harmful.
- The clock mismatch: why do mutation-rate estimates from living families and from fossils disagree about when apes split?
- Much of the fossil and DNA record is missing, especially from the tropics, where bone does not keep well, so the true shape of the family is still partly guesswork.

**For AI and this field.** Better tools to read very old, damaged DNA and proteins (some ancient teeth have yielded proteins older than any DNA) will test whether current machine-learning methods find real signals or patterns produced by sampling quirks. That question applies to any tool that fits a complex history to limited data ([[overfitting]]).

?? What was unusual about how the Denisovans were first found?
- They were found from a complete, well-preserved skeleton.
- *They were first identified from DNA in a small finger bone, before a full skeleton was known.
- They were found to have no link to living people.
- They were discovered through a living population.
>> A single finger bone and its DNA revealed a new group, and living people were later found to carry Denisovan ancestry.

@@ inflammation
say: Inflammation is the body's alarm response to injury or infection: blood vessels widen and defence cells rush in, which helps healing but harms the body if it never switches off.
mixup: Inflammation is not the same as infection. Infection means germs are in the body; inflammation is the body's reaction, and it can happen with no germs at all, as with a sprained ankle or a burn.
real: In 1882 the Russian zoologist Élie Metchnikoff pushed a tiny thorn into a transparent starfish larva and watched wandering cells gather around it overnight. He realised that the body has cells that rush to damage and swallow intruders, and he went on to share the 1908 Nobel Prize for work on immunity. His observation launched the study of how the body's first-line defence cells behave.

## 1
You stub your toe. Within minutes it is red, warm, puffy and sore. It feels as though something has gone wrong, but really something is going right.

Picture a town where a pipe bursts. The town's emergency crews get a call. The roads to the spot are widened to let more vehicles through, the street gets blocked off so no one wanders in, and workers pour in to clear the mess and mend the pipe. Traffic is heavy, the area is noisy and crowded, and everyone is on edge.

Your body does the same. Damaged cells send chemical alarm signals. Small blood vessels nearby open wide, so more blood flows in: that is the redness and warmth. The vessel walls become leaky, so fluid and defence cells seep into the tissue: that is the swelling. Nerve endings get sensitive, so you protect the spot: that is the pain.

When the job is done, the alarm should stop and the crews go home. If the alarm never switches off, the crowd of workers starts to damage the town. That is **inflammation**: a helpful emergency response that can turn harmful when it will not stop.

?? Why does an injured area become red and warm?
- The skin has been burned by chemicals from germs.
- *Blood vessels widen, so more blood flows to the spot.
- Muscles inside are making heat.
- The brain heats the area on purpose.
>> Wider vessels carry more blood, which looks red and feels warm.

## 2
**Inflammation** is the body's immediate, general response to damage or infection. It is part of the fast, non-specific defences of the [[innate-adaptive|innate immune system]].

The Roman writer Celsus listed four signs in the first century: redness, heat, swelling and pain. A fifth, loss of function, was added later.

**What happens.**

1. Damaged tissue or germs ([[pathogens]]) set off alarm molecules. Mast cells release histamine; injured cells release other signals such as prostaglandins.
2. Small blood vessels widen and become leaky.
3. Fluid and defence cells, first neutrophils then monocytes that become macrophages, move out of the blood into the tissue.
4. The cells clear germs and dead tissue, and call for repair.
5. When the threat is gone, the signals stop and healing finishes.

**Acute versus chronic.** Acute inflammation lasts hours to days and ends. Chronic inflammation lasts weeks to years and is tied to many long-term diseases, such as arthritis, asthma and the fatty build-up in arteries.

**What it is not.** It is not the same as infection (see above), and it is not always bad. Without it, wounds would not heal and infections would spread unchecked.

**How to think about it.** See it as a dial rather than a switch. Too little and germs win; too much, or for too long, and the body harms itself. Many medicines and many diseases are about turning that dial. It also links to ideas such as [[homeostasis]], because the body works to return to calm once the danger has passed.

?? Which is true of acute and chronic inflammation?
- Acute lasts years; chronic lasts hours.
- *Acute usually ends within days; chronic lasts weeks or longer and is linked to many long-term diseases.
- Both are always harmful.
- Neither involves defence cells.
>> Acute inflammation resolves; when it does not, it can become chronic and damage tissue.

## 3
**Why swelling happens, with numbers.** Fluid leaves a capillary because pressure pushes it out, and it is pulled back by proteins that hold water in the blood. In health these roughly balance. Inflammation changes two things: vessels widen, and their walls become leaky.

First, widening. The flow of a liquid through a tube rises very steeply with the tube's radius, in proportion to the radius to the fourth power (Poiseuille's law, for steady flow):

$$\text{flow} \propto r^{4}$$

If the vessel's radius grows by 20 per cent, the radius goes from 1 to 1.2:

$$1.2^{4} = 2.0736$$

So flow roughly doubles from a modest widening. That is why a small change makes the area so red and warm.

Second, leakiness. In health, imagine 10 units of fluid leave a capillary and 10 are pulled back. With a leaky wall, proteins escape into the tissue and the pull-back weakens. Say 14 units leave and only 8 return. The net 6 units collect in the tissue as swelling, and the extra fluid brings defence cells and clotting proteins with it.

**Following a sprained ankle.**

| Time | What is happening | What you notice |
|---|---|---|
| Minutes | Vessels widen, histamine and other signals released | Redness, heat, aching |
| Hours | Neutrophils pour in, fluid collects | Swelling, tenderness |
| Days | Macrophages clear debris, repair begins | Swelling falls, bruise colours change |
| Weeks | Scar tissue and new cells rebuild the ligament | Strength returns |

?? If a vessel's radius increases by 20 per cent, about how much does flow change, using flow proportional to r^4?
- About 20 per cent more.
- About 40 per cent more.
- *About double.
- About ten times more.
>> 1.2 to the fourth power is about 2.07, so the flow roughly doubles.

## 4
**Under the hood (specialist).** The same events are driven by molecules you can name and measure.

**Triggers.** Cells carry pattern receptors such as the Toll-like receptors, which recognise molecular patterns on germs (for example parts of bacterial walls) and also molecules released by damaged cells. Binding switches on the transcription factor NF-κB, which turns on genes for inflammatory signals.

**Signals.**

- **Histamine**: widens vessels and loosens their walls, within minutes.
- **Prostaglandins**: made from arachidonic acid by cyclooxygenase (COX) enzymes. They sensitise pain nerves and widen vessels.
- **Cytokines** such as TNF-α, IL-1β and IL-6: coordinate the response, raise body temperature and tell the liver to produce acute-phase proteins, including C-reactive protein (CRP).
- **Chemokines**: guide cells to the site.

**Recruitment.** Neutrophils roll along the vessel wall, stick, and squeeze between cells into the tissue, steps called rolling, adhesion and diapedesis.

**Medicines.**

| Medicine | Target | Effect |
|---|---|---|
| Ibuprofen, aspirin | COX enzymes (prostaglandins) | Less pain, heat and swelling |
| Steroids such as prednisolone | Broad: reduce inflammatory gene switching | Strong, wide effect, many side effects |
| Anti-TNF antibodies | TNF-α | Treat rheumatoid arthritis, Crohn's disease |
| Antihistamines | Histamine receptors | Ease allergic swelling and itch |

Vane's 1971 work showed that aspirin-like drugs block prostaglandin production.

**Measuring it.** Blood CRP and the erythrocyte sedimentation rate (ESR) rise with inflammation. A high-sensitivity CRP test is used in studies of heart-disease risk.

**Limits.** Stopping inflammation completely is not the aim. Drugs that suppress it raise the risk of infection, and the same cytokines that cause damage also help repair.

?? What does ibuprofen block to reduce inflammation?
- Histamine receptors.
- *COX enzymes, which make prostaglandins.
- White blood cell production.
- Blood clotting.
>> Anti-inflammatory painkillers such as ibuprofen block COX enzymes, lowering prostaglandin levels.

## 5
**Landmark findings.** Medzhitov (2008) argued, in a widely read review, that inflammation should be seen as one response of a broader system that restores the body to a working state after any stress, not just a reaction to germs. Ridker and colleagues (2017), in the CANTOS trial, gave people who had had heart attacks an antibody against IL-1β and found fewer further heart attacks and strokes, without changing cholesterol. It was strong evidence that inflammation itself, not just fat in the blood, helps drive heart disease. The result was not a cure-all: the drug raised the risk of fatal infections, so it was not adopted for general use.

**Open questions.**

- **Resolution.** Healing is not just the alarm going quiet; active "resolving" signals seem to be involved. How much that can be used as a treatment is still being tested.
- **Trained immunity.** Work by Netea and colleagues suggests innate immune cells may keep a form of memory after an earlier challenge, changing how strongly they react later. How long it lasts and whether it helps or harms is under study.
- **Low-grade inflammation.** Slow, smouldering inflammation linked to ageing, obesity and many diseases is hard to measure and hard to treat; it is unclear when it causes disease and when it follows from it.
- **Which patients benefit?** Anti-inflammatory drugs work for some people and not others with similar conditions. Finding out why is a large aim of personalised medicine.

**Beyond biology.** The balance between "act now" and "stop" is a common theme: any system with a fast alarm needs a way to switch it off, a point also made in control theory and in the idea of [[homeostasis]].

?? What was the notable finding of the CANTOS trial?
- Cholesterol drugs do not work.
- *Blocking an inflammatory signal, IL-1β, reduced heart attacks without lowering cholesterol.
- Inflammation has no link with heart disease.
- Ibuprofen cures heart disease.
>> It suggested inflammation itself contributes to heart disease, though the drug raised infection risk.

@@ ion-channels
say: Ion channels are tiny gated pores in the cell membrane that let charged particles through, and their opening and closing creates the electrical signals of nerves, muscles and the heart.
mixup: A cell's electricity is not carried by electrons flowing along a wire. It is carried by charged atoms (ions) moving through special pores, and the voltage comes from differences in ion concentrations on either side of the membrane.
real: In 1952 Alan Hodgkin and Andrew Huxley recorded electrical pulses from the giant nerve fibre of a squid, which is wide enough to push a fine wire inside. By holding the voltage steady and measuring the currents, they worked out how sodium and potassium flows rise and fall during a nerve pulse, and wrote equations that predicted the pulse's shape. They shared the 1963 Nobel Prize for it, years before anyone had seen an ion channel.

## 1
Picture a dam with a row of small gates. Behind the dam sits water, held at a higher level than the river below. Open a gate and water rushes through. Open it for a moment and a small surge passes; open many in turn and you get a wave running along the dam.

A cell is like that dam. Its outer skin, the membrane, is made of fat, which charged particles cannot cross. Inside the cell the mix of salts is quite different from the mix outside, a bit like the different water levels. The membrane has tiny gates built in. Each gate is a protein with a pore that opens and closes. When it opens, charged particles flow through and make a small electrical current.

Every thought you have, every heartbeat and every muscle twitch runs on gates like these opening and shutting in the right order. They are **ion channels**.

?? Why can a thin fatty membrane produce electricity?
- Because the fat itself carries a current.
- *Because gated pores let charged particles flow between inside and outside, which have different salt levels.
- Because wires run through it.
- Because the cell has a battery of metal.
>> The voltage comes from charged particles crossing the membrane through channels.

## 2
An **ion channel** is a protein that forms a pore through the [[cell-membrane]]. It is usually selective, letting through mainly one kind of ion (sodium, potassium, calcium or chloride), and gated, switching between open and closed in response to a trigger.

**Ions** are atoms or molecules with an electric charge. Their flow is an electric current ([[charge-current]]), so a cell can make signals without any metal.

**Why there is a voltage.** Pumps keep a lot of potassium inside the cell and a lot of sodium outside. At rest, potassium leaks out through open channels, leaving the inside slightly negative. A typical resting nerve cell sits at about −70 millivolts.

**Kinds of gate.**

- **Voltage-gated**: open when the voltage changes. These make the nerve pulse ([[action-potential]]).
- **Ligand-gated**: open when a molecule binds, such as a neurotransmitter at a synapse.
- **Mechanically gated**: open when stretched, in touch and hearing.

**Where you meet it.** Many drugs act on channels: local anaesthetics block sodium channels, some heart-rhythm drugs act on sodium, potassium or calcium channels, and animal venoms often jam them. Faulty channels cause diseases such as cystic fibrosis and some forms of epilepsy.

**How to think about it.** A channel is a switch that is also a filter. The signal of a [[neuron]] is just many such switches changing in sequence. The idea connects the chemistry of salts to the physics of current and to the whole of the nervous system.

?? What decides which ions a channel lets through?
- The size of the cell.
- *The shape and chemistry of the pore, which is selective for particular ions.
- The temperature of the room.
- The colour of the membrane.
>> A pore's structure picks out one kind of ion, so channels are tuned for sodium, potassium and so on.

## 3
**Working out a resting voltage by hand.** Each ion has an equilibrium voltage at which its tendency to flow down its concentration gradient is exactly balanced by the electric pull. It is given by the Nernst equation. At body temperature, for an ion with one positive charge:

$$E = 61.5\ \text{mV} \times \log_{10}\frac{[\text{outside}]}{[\text{inside}]}$$

Typical values for a mammalian nerve cell, in millimoles per litre:

| Ion | Outside | Inside |
|---|---|---|
| Potassium | 5 | 140 |
| Sodium | 145 | 12 |

**Potassium:** $\log_{10}(5/140) = \log_{10}(0.0357) = -1.45$, so $E_K = 61.5 \times (-1.45) \approx -89$ mV.

**Sodium:** $\log_{10}(145/12) = \log_{10}(12.08) = 1.082$, so $E_{Na} = 61.5 \times 1.082 \approx +67$ mV.

**What this tells you.** At rest, the membrane is mostly leaky to potassium, so the voltage sits close to $E_K$, a little less negative at −70 mV because a small sodium leak pulls it up. When voltage-gated sodium channels open, sodium rushes in and the voltage swings toward +67 mV. That swing is the rising part of a nerve pulse. Then the sodium channels close and potassium channels open, and the voltage swings back toward −89 mV.

**Follow one pulse.**

1. Rest: about −70 mV.
2. A stimulus nudges the voltage up to about −55 mV. Sodium channels begin to open.
3. Sodium floods in. More channels open. The voltage shoots up toward +40 mV.
4. Sodium channels shut themselves ("inactivate"). Potassium channels open. Potassium leaves.
5. The voltage falls, overshoots below rest, then recovers.

The whole event lasts about a millisecond.

?? Using the Nernst equation, why does the voltage rise when sodium channels open?
- Because sodium is negatively charged.
- *Because sodium's equilibrium voltage is positive (about +67 mV), so sodium entering pushes the voltage toward it.
- Because potassium stops moving.
- Because the pump switches off.
>> The membrane voltage moves toward the equilibrium voltage of whichever ion's channels are most open.

## 4
**Under the hood (specialist).** The mathematics, the structures and the measurement methods are all well developed.

**The Hodgkin and Huxley model.** The membrane acts like a capacitor in parallel with conductances for each ion:

$$C\frac{dV}{dt} = -\bar g_{Na}\, m^{3}h\,(V-E_{Na}) - \bar g_{K}\, n^{4}\,(V-E_{K}) - g_L (V-E_L) + I$$

Here $m$, $h$ and $n$ are gating variables between 0 and 1 that follow their own simple rate equations, and the exponents were chosen to fit the data. They were a fit, not a claim about structure, though later work found rough parallels in the real proteins. The model predicts pulse shape, speed and the refractory period.

**Selectivity.** Potassium channels pass potassium about ten thousand times more easily than sodium, although sodium is smaller. The 1998 structure of a bacterial potassium channel, solved by Roderick MacKinnon's group (Doyle and colleagues), showed the answer: a narrow filter lined with oxygen atoms that mimic the water shell around a potassium ion but are too far apart to fit sodium's smaller shell. Throughput is high: on the order of ten million ions per second through one open channel.

**Measuring single channels.** Neher and Sakmann developed the patch clamp in the late 1970s: a glass pipette seals onto a small patch of membrane and records the current of one channel as it flickers open and shut in steps of a few picoamps.

| Technique | What it shows |
|---|---|
| Voltage clamp | Total current through many channels, at a held voltage |
| Patch clamp | Single-channel opening and closing |
| X-ray, cryo-EM | Three-dimensional structure |
| Mutation studies | Which amino acids form the gate or filter |

**Drugs.** Lidocaine blocks voltage-gated sodium channels in pain nerves. Tetrodotoxin, from pufferfish, blocks them almost completely, which is why it paralyses. Ivacaftor helps some cystic fibrosis patients by improving the gating of the faulty chloride channel.

**Where AI meets it.** The link is real, but of several different kinds. Predicting a channel's three-dimensional shape from its sequence is a [[protein-folding]] problem, and the structure-prediction tools built for it are now used on channels. Screening large libraries of molecules for channel blockers uses machine learning ([[drug-discovery]]). The artificial neuron in [[perceptron|perceptrons]] was loosely inspired by nerve cells, but the analogy is loose: a unit in a standard artificial network sums numbers and applies a simple function, and does not model channels, ions or time in this way.

?? What did the 1998 structure of a potassium channel explain?
- Why nerves are made of fat.
- *How a narrow filter can pick potassium over the smaller sodium ion.
- How pumps use ATP.
- How neurotransmitters are made.
>> The filter's oxygen atoms fit potassium's water shell, not sodium's, giving large selectivity.

## 5
**Landmark findings.** Doyle and colleagues (1998) gave the first atomic view of a potassium channel. Jiang and colleagues (2003) solved the structure of a voltage-gated potassium channel and showed a paddle-like voltage sensor, which started a lively argument about how sensors move in a real membrane. Cox and colleagues (2006) found that people with changes in the gene for the sodium channel Nav1.7 felt no pain, turning that channel into a prime target for painkillers. Patch-clamp methods and cryo-electron microscopy have since produced structures of channels in several states.

**Open problems.**

- **Voltage sensing.** How exactly does a change of voltage move the sensor, and how is that coupled to the gate? Structures show snapshots, but the motion between them is still being worked out.
- **Drugs that really work.** Nav1.7 blockers looked promising from human genetics, but many failed to relieve pain in trials. Why is not settled.
- **Channelopathies.** Hundreds of disease-linked changes are known, but predicting from a gene change which ones matter and how is hard.
- **Complexity of real cells.** A neuron has dozens of channel types spread in different places, and their interplay is hard to model; the Hodgkin and Huxley model describes one axon, not a whole cell.

**In AI and this field.** Whether machine-learning tools can predict how a change in a channel's sequence alters its gating, not just its fold, is an open question, and one with large medical stakes.

?? Why did the Nav1.7 finding in people matter?
- It showed pain is only imagined.
- *People lacking the channel feel no pain, so blocking it looked like a way to treat pain.
- It proved all channels are alike.
- It showed the brain has no sodium channels.
>> Human genetics pointed to Nav1.7 as a pain-specific target, though drugs against it have been hard to develop.

@@ kidneys
say: The kidneys filter the blood, take back what the body needs and pass the rest as urine, which keeps water, salt and waste in balance.
mixup: The kidneys do not just collect waste that falls out of the blood. They filter a huge volume first and then take back about 99 per cent of it, and the choosing of what to return is where the control happens.
real: On 23 December 1954 in Boston, Joseph Murray's team transplanted a kidney from Ronald Herrick into his identical twin brother Richard, who was dying of kidney disease. Because the twins were genetically identical, the body did not reject the new organ, and Richard lived for years afterwards. It was the first successful organ transplant, and Murray shared the 1990 Nobel Prize for work on transplantation.

## 1
Imagine a huge sieve at the start of a recycling plant. Everything small flows through: water, salt, sugar, waste, all mixed together. A vast amount goes through every minute. Further down, workers pick out what you want to keep, such as the sugar, most of the water and the useful salts, and send it back. What is left over goes out as waste.

Your kidneys work exactly like that. You have two, each about the size of a fist. Blood flows into them, and tiny filters push a watery soup out of the blood. Then, along a long winding tube, the body takes back nearly all the water and the things it needs. Only a little is let go as urine.

How much water goes back depends on what you need. If you have been drinking a lot, more water leaves. If you are thirsty after a hot day, the kidneys hold on tightly and your urine turns dark and small in amount. That adjustment, hour by hour, is how the body keeps its water and salt at the right level.

?? What do the kidneys do first with the blood that reaches them?
- They add salt to it.
- *They filter a large volume out of it, then take back most of what the body needs.
- They store it.
- They warm it up.
>> Filtering comes first, and then reabsorption decides what stays in the body.

## 2
The **kidneys** are a pair of organs that filter the blood and make urine. Their main jobs are:

- removing waste such as urea and creatinine,
- controlling the amount of water and the level of salts such as sodium and potassium,
- helping to keep blood acidity steady,
- helping to control blood pressure, and making hormones such as erythropoietin, which signals the bone marrow to make red blood cells.

**Unit of work.** Each kidney holds about a million tiny filtering units called **nephrons**. In each one, blood is filtered in a small ball of capillaries (the glomerulus); the filtrate then passes along a tube where useful things are taken back (reabsorbed) and a few extra things are added (secreted). The result drains out as urine.

**Where you meet it.** Doctors check kidneys with blood tests (creatinine) and urine tests (protein). People whose kidneys fail use dialysis, a machine that filters the blood, or get a transplant. Kidneys clear many drugs, which is why dose depends on kidney function ([[dose-response]]).

**What they are not.** They are not just a drain. Control of what is kept is the point, and it keeps the body's inside steady whatever you eat or drink ([[homeostasis]]).

**How to think about it.** Think of kidneys as a feedback controller. Hormones, mostly antidiuretic hormone from the brain, tell the tubes how much water to return. The tubes work by moving substances across membranes ([[transport]]), supplied by a rich blood flow ([[breathing-circulation]]).

?? Why do doctors adjust some drug doses in people with poor kidney function?
- Because kidneys make the drugs.
- *Because kidneys clear many drugs, so they stay in the body longer when kidneys work less well.
- Because kidneys store drugs permanently.
- Because kidney disease changes the colour of tablets.
>> Reduced clearance means a dose lasts longer and can build up.

## 3
**How much goes in, how much goes out.** The kidneys filter at a rate of about 125 millilitres per minute (the glomerular filtration rate, GFR).

Per day: $125 \times 60 \times 24 = 180{,}000$ mL, which is 180 litres, more than four times the water in your whole body.

Urine is only about 1.5 litres per day. So:

$$\text{reabsorbed} = 180 - 1.5 = 178.5\ \text{litres}, \qquad \frac{178.5}{180} \approx 99.2\%$$

Almost everything is taken back. A small change in that percentage has a large effect: if reabsorption fell from 99.2 to 98.2 per cent, urine would rise from 1.5 to about 3.2 litres a day ($180 \times 0.018 = 3.24$).

**Following water on a hot day.**

| Step | What happens |
|---|---|
| 1 | You sweat and have not drunk. Blood becomes slightly more concentrated. |
| 2 | Sensors in the brain notice, and you feel thirsty. |
| 3 | The pituitary gland releases antidiuretic hormone (ADH). |
| 4 | ADH makes the collecting tubes more permeable to water. |
| 5 | More water returns to the blood, and urine becomes small and concentrated. |

After drinking a litre of water the loop runs the other way: less ADH, less water taken back, and a larger volume of pale urine within an hour or two.

**Creatinine as a test.** Muscle makes creatinine at a steady rate, and the kidneys remove it. If blood creatinine rises, filtration has fallen. Doctors turn the blood level, with age and sex, into an estimated GFR.

?? If the body filters 180 litres a day and passes 1.5 litres of urine, about what share is taken back?
- About 50 per cent.
- About 90 per cent.
- *About 99 per cent.
- About 10 per cent.
>> 178.5 out of 180 litres returns to the blood, which is roughly 99 per cent.

## 4
**Under the hood (specialist).** Filtration and reabsorption have measurable parts.

**Filtration.** The glomerular barrier has three layers: the capillary wall with pores, a basement membrane, and cells called podocytes with slits. It lets water and small molecules through and holds back blood cells and most proteins. Pressure pushes fluid out, and protein in the blood pulls it back (Starling forces). Damage lets protein leak into the urine, which is why protein in urine is a warning sign.

**Reabsorption along the nephron.**

| Segment | Main job |
|---|---|
| Proximal tubule | Takes back about two thirds of salt and water, and nearly all glucose and amino acids |
| Loop of Henle | Builds a salt gradient in the kidney's centre (countercurrent multiplier) |
| Distal tubule | Fine control of sodium, potassium and calcium, under hormones such as aldosterone |
| Collecting duct | Water return under ADH, through aquaporin-2 channels |

Water moves through aquaporin channels, discovered by Peter Agre (Nobel Prize 2003, shared). In the collecting duct, ADH sends aquaporin-2 channels to the membrane, so water follows the salt gradient out of the tube and back into the body. Humans can concentrate urine to about four times the concentration of blood, and some desert rodents do far better.

**Measuring function.** Estimated GFR equations use creatinine, age and sex. An earlier version of one widely used equation included a term for race, which was criticised for assuming a biological category and could delay care for Black patients; a 2021 revision removed it (Inker and colleagues, 2021).

**Failure and replacement.** Dialysis does a small part of the kidney's work (removing waste and fluid) for hours a few times a week, while a transplanted kidney does all of it.

**Where AI meets it.** Prediction models have been trained on hospital records to warn of acute kidney injury before it shows up in blood tests. Tomašev and colleagues (2019) used a deep model on health records from US veterans and predicted many cases up to 48 hours ahead, though with many false alarms and a population that was mostly men. The change to the eGFR equation is a clear example of how a formula built on one population can carry bias ([[data-bias]], [[test-bias-fairness]]).

?? Where does ADH act to change the amount of water in urine?
- In the glomerulus, by changing filtering pressure only.
- *In the collecting duct, by sending water channels (aquaporins) to the membrane.
- In the bladder.
- In the loop of Henle only, by stopping filtration.
>> ADH controls how many aquaporin-2 channels the collecting duct has, and so how much water is returned.

## 5
**Landmark findings.** Agre's discovery of aquaporins (1992 onward) explained how water crosses membranes faster than fat alone would allow. Tomašev and colleagues (2019) showed that a deep learning model could predict acute kidney injury in advance, a case study in early warning from patient records. Inker and colleagues (2021) proposed new estimating equations for kidney function without race, adopted in many US hospitals after a call to change the old practice. Takasato and colleagues (2015) grew kidney-like structures from stem cells in a dish, an early step toward models for study and, perhaps, repair.

**Open problems.**

- **Better filtration markers.** Creatinine depends on muscle mass and diet. Cystatin C is an alternative, but how best to combine markers is still studied.
- **Chronic kidney disease.** It affects a very large number of people, often unnoticed until late. Finding it early and slowing it are major aims; drugs from diabetes treatment, such as SGLT2 inhibitors, have shown protective effects, and why is still being worked out.
- **Replacement.** There are not enough donor organs. Possible answers include organs grown from stem cells and kidneys from genetically altered animals, but both are early.
- **Prediction and fairness.** AI warnings for kidney injury need testing in other hospitals and groups, and clinicians must decide what to do with an alert. A good score on historical data is not proof of better care.

?? Why was the race term in a common eGFR equation changed in 2021?
- It was proven that kidneys differ by race.
- *It treated race as a biological fact, which could delay care for Black patients, so a race-free equation was proposed.
- The term could not be calculated.
- Kidney function no longer matters.
>> The revision aimed at fairness; the equations are still being refined with other markers.

@@ language-areas
say: Language uses a network of brain areas, with some more involved in understanding speech and others in producing it.
mixup: Language is not stored in one "language centre". Broca's and Wernicke's areas are useful landmarks, but language uses a wider network, mostly in the left hemisphere, and damage to different parts causes different problems.
real: In 1861 the French doctor Paul Broca met a man called Leborgne who could understand speech but could say only one syllable, "tan". When Leborgne died days later, Broca examined his brain and found damage in the left frontal lobe. He presented it as evidence that a particular region controls the production of speech, a founding case in the study of how brain regions relate to abilities.

## 1
Have you ever had a word on the tip of your tongue? You know the thing, you can picture it, but the word will not come. Or heard a friend speak in a language you only half know, where you catch the gist but cannot reply?

Speaking an ordinary sentence takes many steps. You hear sounds, work out the words, pull up their meanings, plan what to say, choose words, line up the muscles of your mouth, and speak. Different parts of the brain take different steps, and they pass messages along, like a relay team.

When a stroke or injury damages one part of the team, the others carry on. Some people can understand everything but cannot form words. Others speak smoothly but make little sense. By seeing which step breaks, doctors learn which part does which job. This team is the brain's **language network**.

?? What does it show when a person can understand speech but cannot produce words?
- The brain has no language skills at all.
- *Understanding and speaking use partly different brain areas, so one can be damaged while the other survives.
- The person is pretending.
- The ears have stopped working.
>> Different steps of language depend on different regions, so damage can split them.

## 2
The **language network** is a set of connected brain areas, most often in the left hemisphere, that handle understanding and producing speech and writing.

**Two classic landmarks.**

- **Broca's area**, in the left frontal lobe, is linked to producing speech and building sentences.
- **Wernicke's area**, in the left temporal lobe, is linked to understanding speech and finding meanings.

A bundle of nerve fibres, the arcuate fasciculus, links them. Regions beyond these also matter, including areas for hearing, for word meaning and for planning movement ([[brain-regions]]).

**Aphasia** is loss or disturbance of language after brain damage, often a stroke. In many right-handed people, and some left-handed people, the left hemisphere is the main side for language.

**Where you meet it.** Doctors diagnose and treat aphasia, speech therapists help recovery, and surgeons map language areas before brain surgery so as to avoid damaging them.

**What it is not.** It is not a single organ, and it is not the same as thinking. People with severe aphasia can often still reason, solve puzzles and understand the world.

**How to think about it.** Think of a relay with branches rather than one switchboard. The picture links to how children learn language ([[language-acquisition]]) and to the study of speech, hearing and speaking ([[hearing-speech-perception]], [[speech-production]]).

?? What is aphasia?
- Loss of hearing.
- *A disturbance of language after brain damage, often from a stroke.
- Loss of memory for faces.
- A fear of speaking.
>> Aphasia is a language disorder from damage to the brain's language network.

## 3
**Reasoning from damage.** Neurologists use a small set of questions about a patient: is speech fluent, is understanding good, can the patient repeat what is said? The pattern helps to point to where the damage lies.

| Type | Speech | Understanding | Repeating |
|---|---|---|---|
| Broca's aphasia | Slow, effortful, few small words | Fairly good | Poor |
| Wernicke's aphasia | Fluent, but often empty or wrong words | Poor | Poor |
| Conduction aphasia | Fluent | Good | Poor |
| Global aphasia | Very little | Very poor | Very poor |

**A worked case.** A patient speaks easily, in long sentences with the right rhythm, but many words are wrong. Asked to "touch your nose" they look puzzled. They cannot repeat "the cat sat on the mat".

- Premise 1: speech is fluent, so frontal speech planning is likely intact.
- Premise 2: understanding is poor, so the meaning step is damaged.
- Premise 3: repetition is poor, which fits the same damage.
- Conclusion: this pattern is typical of Wernicke's aphasia, with damage to the left temporal region.

A second patient understands well and speaks fluently but cannot repeat what you just said. Understanding and fluency are fine, and only the link between hearing and speech is broken. That points to conduction aphasia, damage to the pathway between the two areas.

**Caution.** Real patients are messier than the table, because strokes damage more than one small region. The labels are a guide, not a map.

**Mapping before surgery.** A surgeon may touch the surface of a brain with small electrical pulses while the patient is awake and talking. If naming pictures stops, that spot is needed for language and is spared.

?? A patient understands well and speaks fluently but cannot repeat a phrase. Which type fits best in the table?
- Broca's aphasia.
- Wernicke's aphasia.
- *Conduction aphasia.
- Global aphasia.
>> Conduction aphasia leaves fluency and understanding but breaks repetition.

## 4
**Under the hood (specialist).** The classical story has been revised by imaging and by more careful lesion studies.

**Methods.**

| Method | What it gives | Limit |
|---|---|---|
| Lesion mapping (stroke patients) | Which damage causes which deficit | Strokes are large and follow blood vessels |
| fMRI | Which regions become active during a task | Slow, and shows activity, not proof of need |
| Electrical stimulation (surgery) | Direct test of whether a spot is needed | Only in patients having surgery |
| EEG, MEG | Timing in milliseconds | Poor at pinpointing location |
| Tractography | Fibre pathways between regions | Indirect estimates |

**Revised models.** Hickok and Poeppel (2007) proposed a "dual stream" account: a ventral route from sound to meaning, and a dorsal route that links sounds to movement for speech. Studies led by Fedorenko (Fedorenko and colleagues, 2011) found a network of regions in the left frontal and temporal lobes that respond to language and little else, and that is distinct from networks for maths or music. Tremblay and Dick (2016) argued the classic "Broca and Wernicke" picture is too simple, since the areas' roles are broader and the fibre pathways more varied.

**Measuring recovery.** After a stroke, language can improve over months, partly by nearby tissue and the other hemisphere taking over. Intensive speech therapy helps.

**Where AI meets it.** The connection is concrete. Language models ([[language-model]], built on [[transformer|transformers]] and trained by [[next-token|next-token prediction]]) turn out to predict brain responses to sentences surprisingly well. Schrimpf and colleagues (2021) found that models which are better at predicting the next word also tend to predict activity in the human language network better. Tang and colleagues (2023) used a language model to help decode the gist of what a person heard or imagined from fMRI scans, after hours of training on that person. These results show a statistical match, not that the model works as the brain does: a network trained on text sees no sound, no movement and no body.

?? What did Schrimpf and colleagues (2021) find?
- Language models and brains use identical circuits.
- *Models better at predicting the next word also tended to predict human language-network activity better.
- Brain activity cannot be measured during language.
- Broca's area has no role in language.
>> It was a correlation between model performance and brain-response prediction, not proof of identical mechanisms.

## 5
**Landmark findings.** Broca (1861) and Wernicke (1874) tied particular regions to speaking and understanding. Hickok and Poeppel (2007) offered the dual-stream model. Fedorenko and colleagues (2010) introduced a way to locate the language network in each individual, and Fedorenko and colleagues (2011) found that its regions respond to language and not to tasks such as arithmetic, working memory or music. Tang and colleagues (2023) decoded continuous language from fMRI using a language model, with consent and cooperation from the participant, and found that the decoder failed when the person did not cooperate, a point that matters for mental privacy.

**Contested matters.** Researchers disagree about how specific the language network is. Some argue it is dedicated to language, others that regions share work with general-purpose control and memory. Mahowald and colleagues (2024) argued that models can be good at the form of language yet weak at other thinking, and that people's language and thought rely on partly separate systems, which fits cases of aphasia with intact reasoning; how far this carries over to AI is debated.

**Open problems.**

- **How the brain builds meaning.** We know where activity occurs more than how words combine into ideas.
- **Recovery.** Why do some people recover from aphasia and others do not, and can stimulation of the brain help?
- **Development.** How does a child's brain turn mixed exposure to speech into a working grammar, with far less text than a language model needs?
- **Brain-computer interfaces.** Implants that turn brain signals into text or speech have been shown for people unable to speak, but they remain early and need careful ethics.

?? Why do many researchers say the classic Broca-Wernicke picture is too simple?
- Because no brain areas are linked to language.
- *Because language uses a wider network, and each area's role is broader than the old labels suggest.
- Because the right hemisphere handles all language.
- Because language is stored in the heart.
>> Newer imaging and lesion work shows larger networks and more varied pathways.

@@ learning-brain
say: Skills and knowledge improve with repeated practice that is spaced out and gets feedback, as connections between neurons gradually change.
mixup: Re-reading and cramming feel productive but work badly for lasting memory. Spacing out practice and testing yourself feel harder, and that extra effort is part of why they work.
real: In 1885 the German psychologist Hermann Ebbinghaus tested his own memory for lists of nonsense syllables, such as "DAX" and "BOK", counting how much he could recall after different delays. He found that forgetting is fast at first and then slows, and that relearning something a second time took less effort than the first. It was one of the first careful experiments on memory, and the "forgetting curve" is still taught today.

## 1
Think of walking across a field of long grass. The first time, you have to push through, and you leave only a faint trail. Come back the next day and walk the same way, and the trail is easier to see. Walk it every few days and soon it is a clear path. But if you walk it ten times in one hour and never return, the grass springs back within a week.

Learning works like this. Every time you practise, you wear a path in the brain, a little stronger. Practising a bit each day lets the path settle and deepen between visits. Cramming does it all in one go, and the path fades fast.

Two other things help. Trying to recall the answer, rather than just looking at it again, wears the path much more than re-reading. And feedback tells you when you have taken a wrong turn, so you fix it early instead of practising the mistake. That mix of small, spaced visits, effort and feedback is how skills improve, from times tables to the cello.

?? Why does practising a little each day beat cramming?
- Because the brain only works in the morning.
- *Because memory settles between sessions, and recalling after a gap strengthens it more.
- Because cramming is always impossible.
- Because the brain cannot learn at night.
>> Gaps let memories consolidate, and recalling after a delay does more work than re-reading straight away.

## 2
**Learning** is a lasting change in what you know or can do, caused by experience. In the brain it rests on changes in the strength of connections between neurons ([[synaptic-plasticity]]), and on keeping what is learned in lasting memory ([[long-term-memory]], [[memory]]).

Four findings from decades of research:

- **Spacing effect**: the same amount of study, spread over several days, leads to better recall later than the same study packed together.
- **Testing effect**: trying to recall something strengthens memory more than re-reading it.
- **Feedback**: knowing what you got wrong, and soon, speeds learning.
- **Interleaving and variety**: mixing different kinds of problem in a session helps you tell them apart.

These make learning feel harder, and often feel slower in the moment, but they lead to better results later.

**Where you meet it.** Teachers, musicians and athletes plan practice this way, and many learning apps are built around flash cards that return just as you are about to forget.

**What it is not.** It is not about "learning styles" such as being a visual or auditory learner: reviews of the evidence have found little support for matching teaching to such styles. And it is not about talent alone.

**How to think about it.** Learning is a loop: attempt, feedback, adjust, repeat, with sleep and time in between. The same shape appears in machine learning, where a model's settings are nudged over many rounds ([[gradient-descent]]).

?? What is the "testing effect"?
- Exams make you tired.
- *Trying to recall something strengthens memory more than simply re-reading it.
- Tests should be avoided.
- Only hard tests help.
>> Retrieval practice makes the memory trace stronger than passive review.

## 3
**A toy model of forgetting.** Suppose the chance of remembering something falls with time as

$$R = e^{-t/S}$$

where $t$ is days since you last reviewed it and $S$ is the "stability" of the memory in days. Bigger $S$ means slower forgetting. This is a toy, but it captures Ebbinghaus's curve: steep at first, then flatter.

Say a new fact starts with $S = 2$ days. After one day, $R = e^{-1/2} \approx 0.61$.

**Cramming.** You study it five times on one evening. In this toy, repeating it straight away does not raise $S$ much, so it stays near 2. A test 14 days later:

$$R = e^{-14/2} = e^{-7} \approx 0.001$$

Almost nothing.

**Spacing.** You review at days 1, 3 and 7, and say each successful recall doubles $S$.

| Day | Gap since last review $t$ | $S$ before | Chance of recall $e^{-t/S}$ | $S$ after |
|---|---|---|---|---|
| 1 | 1 | 2 | 0.61 | 4 |
| 3 | 2 | 4 | 0.61 | 8 |
| 7 | 4 | 8 | 0.61 | 16 |

A test on day 14 is $t = 7$ days after the last review with $S = 16$:

$$R = e^{-7/16} = e^{-0.4375} \approx 0.65$$

Same number of study sessions near the start, but about 65 per cent versus about 0.1 per cent in this toy. Each review comes when recall is still possible but not certain, which makes it count for more.

**Caution.** The doubling rule and the numbers are made up for clarity. Real memories vary a lot, and real experiments find large benefits but not these values.

?? In the toy, why does spacing win?
- Because it uses more study time overall.
- *Because each review comes before the memory fades, and each success makes it last longer.
- Because the formula changes.
- Because cramming forgets nothing.
>> Reviews that happen as recall gets harder lengthen the memory's stability, so the later test finds much more.

## 4
**Under the hood (specialist).** The evidence, the brain mechanisms and the tools are quite specific.

**Experimental evidence.** Cepeda and colleagues (2006) reviewed hundreds of spacing experiments and found a clear advantage for spaced study. A later study by the same group (Cepeda and colleagues, 2008) with over a thousand people found that the best gap between study sessions depends on how long you need to remember: for a test a week away, the best gap was around a day, and for a test a year away, it was a few weeks. As a rule of thumb the best gap is a modest fraction of the delay. Roediger and Karpicke (2006) showed that students who practised recall remembered more a week later than those who re-read, even though the re-readers felt more confident.

**Mechanisms.** Practice strengthens synapses by long-term potentiation, which needs new protein production and takes hours. Spaced sessions fit this slow process. Sleep helps: during deep sleep the hippocampus appears to replay recent activity to the cortex, which McClelland, McNaughton and O'Reilly (1995) proposed as the way new learning is added without overwriting old. Spacing effects have also been seen in simple animals and in studies of cells, and Smolen, Zhang and Byrne (2016) reviewed the molecular reasons.

**Tools.**

| Tool | Idea |
|---|---|
| Leitner box | Right answers move to boxes reviewed less often |
| SM-2 (SuperMemo, 1987) | Interval multiplied by an ease factor after each success |
| Anki, FSRS | Modern schedulers that fit a memory model to your review history |
| Half-life regression (Settles and Meeder, 2016) | Predict each learner's forgetting for each word in a language app |

**Debugging a study plan.** Check that you are testing, not just reading. Check that feedback is quick. Check difficulty: material that is always easy does not stretch you, and material that is far too hard gives no foothold.

**Where AI meets it.** Three real links. Modern schedulers are small machine-learning models that predict forgetting. Replaying stored experiences to a learning program ([[experience-replay]]) was inspired in part by the brain's replay during sleep, though the analogy is loose. And a network's weights changing a little with each example ([[gradient-descent]], [[backprop]]) parallels gradual synaptic change, but does not copy the brain's rules: backpropagation has no known direct counterpart in real neurons.

?? Why did students who re-read feel more confident but remember less after a week?
- Re-reading is a form of testing.
- *Re-reading feels fluent, but recalling from memory, which they did not practise, is what builds lasting memory.
- They did not read carefully.
- Confidence tracks memory perfectly.
>> Familiarity is easy to mistake for knowledge; retrieval practice builds the real thing.

## 5
**Landmark findings.** Ebbinghaus (1885) charted forgetting. Ericsson and colleagues (1993) studied violinists and argued that expert skill comes from long hours of focused, "deliberate" practice with feedback. Roediger and Karpicke (2006) confirmed the testing effect. Cepeda and colleagues (2008) mapped the best spacing gaps.

**Contested and unsettled.**

- **How much does practice explain?** The popular idea that anyone can reach expert level with ten thousand hours of practice is a simplification of Ericsson's work, and he disputed it. A meta-analysis by Macnamara, Hambrick and Oswald (2014) found that deliberate practice explained a large share of differences in performance in some areas, such as games and music, and very little in some professions. Researchers still disagree on how to interpret this.
- **Transfer.** Skills often stay tied to where they were learned. Whether "brain training" games make people better at other tasks is doubtful; large reviews have found little general transfer.
- **Desirable difficulty.** Making learning harder helps up to a point and then harms. Where that point lies depends on the learner's current skill.
- **Replication.** Spacing and the testing effect are among the better-replicated findings in psychology. Many classroom claims are less secure, so be cautious about claims that a technique works for everyone.

**Open questions.** What exactly sets the best interval in a real brain? How do emotion, motivation and sleep change it? Can an AI tutor choose tasks that fit one learner better than a fixed schedule? Early classroom studies of such tutors are mixed, and the evidence is still being gathered.

?? What did the Macnamara, Hambrick and Oswald (2014) analysis suggest?
- That practice never matters.
- *That practice explained a lot of performance differences in some fields and very little in others.
- That ten thousand hours guarantees expertise.
- That talent has no role at all.
>> The share explained by deliberate practice varied by field, which challenges simple "ten thousand hours" claims.

@@ life-features
say: Living things grow, use energy, respond to their surroundings, reproduce and change over generations, but no single feature, or simple list, settles every case.
mixup: Being alive is not the same as moving or growing. Fire grows and spreads, and a crystal grows in size, yet neither is alive. And a mule cannot reproduce, yet is alive. The features only make sense as a group.
real: In 1976 two NASA Viking landers on Mars each ran experiments to look for life in the soil. In one, nutrients containing radioactive carbon were added to a sample, and a gas containing that carbon was released, which is what living microbes would be expected to do. The result looked positive, but other tests found no organic molecules, and most scientists now think the soil's chemistry, not living things, made the gas. The episode showed how hard it is to agree on a test for life.

## 1
Look at a cat, a candle flame, a seed and a stone. Which are alive?

The cat is easy. The stone is easy too. The flame is harder. It grows, it eats (fuel), it gives off heat and it can spread. The seed is harder still. It just sits there, seems to do nothing, and yet it is alive.

So we need a better way of deciding than "does it move?" Biologists ask a set of questions. Does it take in energy and use it? Does it grow and change as it ages? Does it sense its surroundings and respond? Can it make more of its own kind? And do those offspring pass on their features, with small differences, over many generations?

The cat answers yes to all. The flame says yes to some, but it cannot pass anything on, and it has no parts that keep it organised. The seed does all of them, but slowly, and it waits. That is the picture of what makes something **alive**: not one trait but a group.

?? Why is a candle flame not counted as alive, even though it grows and uses fuel?
- Because it is too hot.
- *Because it does not pass on features to offspring or keep itself organised the way a living cell does.
- Because it has no colour.
- Because flames are too small.
>> Fire has a few traits of life but lacks inheritance and a self-maintaining body.

## 2
Biologists commonly list these features of living things:

- **Organisation**: made of one or more cells ([[cells]]).
- **Metabolism**: takes in energy and materials and transforms them ([[metabolism]]).
- **Growth and development**.
- **Response**: senses and reacts to the environment.
- **Homeostasis**: keeps its inside steady ([[homeostasis]]).
- **Reproduction**: makes more of its own kind.
- **Heredity and evolution**: passes on features, with variation, so populations change over generations ([[natural-selection]]).

Schools often use a memory aid such as MRS GREN for these.

**Why it matters.** The list lets biologists sort the world, but its edges are blurry. It is also used in space science, where the question is how to recognise life that may not look like ours. Habitats, for instance, are the places living things occupy ([[habitats]]), so you must first know what counts.

**What it is not.** It is not a strict law. A mule cannot have offspring but is alive: reproduction is a feature of the species, not each individual. A seed or a spore may show almost no activity for years. And viruses are disputed: they carry genes and evolve, but they cannot use energy or reproduce without a host cell, so many biologists call them non-living, some call them borderline, and others point out that giant viruses blur the line.

**How to think about it.** Life may be best seen as a process or a system rather than a thing: a self-maintaining chemical system that can evolve. NASA's working description of life in this spirit is "a self-sustaining chemical system capable of Darwinian evolution". This links life to the cell, the smallest unit that meets the checklist.

?? Why is a mule still considered alive although it cannot reproduce?
- Because mules are not real animals.
- *Because reproduction describes the species and its lineage, not a requirement for every individual.
- Because the list of features is wrong.
- Because it eats grass.
>> Individuals can be sterile or dormant and still be alive; the features describe living things as a group.

## 3
**Testing candidates against the checklist by hand.** Mark each feature with yes, no or partly.

| Feature | Cat | Candle flame | Crystal in salt water | Seed | Virus |
|---|---|---|---|---|---|
| Cells | yes | no | no | yes | no |
| Uses energy (metabolism) | yes | partly (burns fuel) | no | yes, slowly | no (needs host) |
| Grows | yes | partly (spreads) | partly (adds layers) | yes (when it sprouts) | no (assembled) |
| Responds | yes | partly (flickers) | no | yes (light, water) | partly |
| Keeps inside steady | yes | no | no | yes | no |
| Reproduces | yes | partly (spreads) | partly (seeds more) | yes | only in a host |
| Heredity | yes | no | no | yes | yes |

**Reading the table.**

- The cat and seed tick everything. They are alive.
- The flame and crystal tick a few "partly" boxes, but fail on cells, homeostasis and heredity. A crystal grows by adding identical layers, which is a very different thing from growth of a body.
- The virus has heredity and evolves, but it fails on metabolism and works only inside cells. It is the clearest borderline case, which is why textbooks disagree.

**What this shows.** No single row decides. The test is a bundle, and heredity with evolution may count most. A crystal copies its pattern, but a change in one crystal does not get passed on and tested against others the way a change in a living lineage does.

**A thought experiment.** Suppose astronauts find something on a distant moon that grows, takes in chemicals and splits in two. Is it alive? Premise: it grows and divides. Premise: so does a flame front, in a loose way. Conclusion: more tests are needed, such as whether the copies carry changes that pass on and compete. This is why Viking's gas result was not enough.

?? Which rows of the table most clearly separate a flame from a living cell?
- Growth and colour.
- *Cells, keeping the inside steady, and heredity.
- Only movement.
- Only temperature.
>> A flame has no cells, no inner balance and no heredity, even though it uses fuel and spreads.

## 4
**Under the hood (specialist).** Definitions of life come in several families, and each has trouble.

| Approach | Idea | Trouble |
|---|---|---|
| Checklist (physiological) | Meet several listed features | Edge cases such as viruses, mules, seeds |
| Metabolic | Self-maintaining chemistry that takes in energy | Flames and some chemical oscillators nearly qualify |
| Darwinian (NASA) | Self-sustaining chemistry capable of evolution | A single organism is not "evolving"; mules |
| Thermodynamic (Schrödinger, 1944) | Life keeps itself ordered by exporting disorder (entropy) to its surroundings | Many non-living things, such as a fridge or a hurricane, also do this |
| Autopoiesis (Maturana and Varela) | A system that continually makes the parts that make it | Hard to apply to simple chemical systems |

**Experiments that probe the boundary.**

- **Miller and Urey (1952)** passed sparks through a mix of simple gases and water and obtained amino acids. It showed that some building blocks of life form easily, not that life does.
- **Minimal cells.** Gibson and colleagues (2010) at the J. Craig Venter Institute built a bacterial genome in the lab and put it into a cell, producing a cell controlled by a synthetic genome. A later minimal version, JCVI-syn3.0 (Hutchison and colleagues, 2016), runs on 473 genes, and the function of a notable number of those genes was unknown.
- **Viking labelled-release (1976)**, described above.

**Detecting life elsewhere.** Instead of one test, astrobiologists look for several signs together: complex organic molecules, patterns such as an unusual excess of one handedness of molecule, and gases out of balance with the surroundings. Any claim needs ruling out of non-living chemistry.

**Where AI meets it.** The connection is one of analogy and tools, and care is needed. Artificial life research builds programs that copy, mutate and compete, such as Tom Ray's Tierra (1991), and cellular automata such as Conway's Game of Life, where simple rules create patterns that move and copy themselves. These show how life-like behaviour can emerge from rules, but they do not show that software is alive, because they lack metabolism in a physical sense. Machine learning is also used to scan chemical data for signs of life in samples from other worlds. The question of whether an AI system could ever count as alive is usually answered no under the checklist, since it has no body that maintains itself, though this rests on the definition chosen.

?? Why was the Miller-Urey experiment of 1952 important, and what did it not show?
- It created a living cell in a flask.
- *It showed that some building blocks of life, amino acids, form easily from simple gases, but not that life itself forms that way.
- It proved that life came from outer space.
- It disproved evolution.
>> It made the chemistry of building blocks plausible without explaining how a living, evolving system began.

## 5
**Landmark works.** Schrödinger's *What Is Life?* (1944) asked how living things resist disorder and suggested that heredity is carried by a kind of "aperiodic crystal", a guess that inspired the search for DNA. Cleland and Chyba (2002) argued that scientists cannot yet give a good definition of life, in the way that "water" was defined only after the chemistry was understood, and so should focus on understanding processes instead. Gibson and colleagues (2010) and Hutchison and colleagues (2016) built and trimmed cells with designed genomes, which put numbers on how small a working genome can be.

**Open problems.**

- **Origin of life.** How did non-living chemistry become the first self-copying, evolving systems? Leading ideas include an early world of RNA, metabolism-first models in hot vents, and mixtures of both. None has been demonstrated start to finish.
- **A general theory.** A definition that works for life anywhere, not only on Earth, needs a theory of life in general. We have a single example, which is a statistical problem: it is hard to generalise from one case.
- **Borderline entities.** Giant viruses, which carry genes for parts of protein making, have revived the argument about whether viruses are alive, and some researchers suggest they deserve a place of their own on the tree of life. Views differ.
- **Artificial and synthetic life.** As labs build cells from parts and software evolves, where to draw the line may become a practical question for law and ethics.

**Where AI sharpens the question.** Open-ended evolution, a system that keeps producing new kinds of thing forever without running out, has not yet been achieved in software. Whether it can be is one of the questions the artificial life community treats as central, and it bears directly on what we think life requires.

?? What did Cleland and Chyba (2002) argue?
- That Mars has life.
- *That we cannot give a good definition of life without a theory, so we should study processes instead.
- That viruses are cells.
- That life needs oxygen.
>> They compared defining life now with defining water before chemistry explained it.

@@ medical-ethics
say: Patients must be told the benefits and risks of a treatment and choose freely, and their health information must be kept private.
mixup: Consent is not a signature on a form. It is a conversation in which the patient understands the choice and decides freely, and the form is only the record. Privacy also does not mean data can never be shared; it means sharing follows rules the patient can know about.
real: From 1932 to 1972 the US Public Health Service ran a study in Tuskegee, Alabama, following about 400 Black men with syphilis, and left them untreated without telling them the truth, even after penicillin became a standard cure in the 1940s. When a journalist exposed it in 1972, public outrage led to a national law on research ethics in 1974 and to the Belmont Report in 1979, which set out core principles for research on people.

## 1
Imagine your doctor says, "Roll up your sleeve, I'm giving you an injection," and gives no name, no reason and no choice. Even if the injection is good for you, it would feel wrong. It is your arm, and your life.

Now imagine instead: "You have an infection. This medicine usually clears it in a week. It can cause a rash in one patient in twenty. Without it, the infection may spread. Or we can wait two days and see. What would you like to do?" You ask a question, think, and decide.

That second doctor respects you as a person. And your doctor also keeps what you said, what the tests showed and what you chose to themselves, unless you agree to share it or the law demands it.

These two habits are the heart of **medical ethics**: tell the truth about benefits and risks and let the patient choose, and protect the patient's private information. They matter because doctors know much more than patients, and that gap in knowledge and power could be misused.

?? Why must patients be told the risks as well as the benefits?
- To frighten them into accepting.
- *So they can make a free and informed choice about their own body.
- So the doctor avoids all responsibility.
- Because risks are always large.
>> A choice made without the facts is not truly the patient's own.

## 2
**Medical ethics** is the set of values and rules about right and wrong in health care and medical research.

**Informed consent** means the patient agrees to a treatment after being given the information needed, with a free choice. It has several parts: the patient must have **capacity** (can understand and weigh the information), receive the **information** (what the treatment is, benefits, risks and alternatives, including doing nothing), and decide **voluntarily**, without pressure.

**Confidentiality and privacy** mean health information is shared only with those who need it for care, with the patient's agreement, or where the law requires it ([[privacy]], [[privacy-right]]).

**Four principles** often used to reason about cases (Beauchamp and Childress, from 1979):

- **Autonomy**: respect the patient's right to decide ([[consent]], [[rights]]).
- **Beneficence**: act to benefit the patient.
- **Non-maleficence**: avoid harm.
- **Justice**: be fair in who gets care and who bears risks.

**Where you meet it.** Hospitals ask for consent before operations and trials, and data rules govern how records may be shared.

**What it is not.** It is not only about avoiding lawsuits, and it does not mean doctors must do whatever a patient demands: a doctor need not give a treatment that is of no benefit.

**How to think about it.** Ethics begins with health and harm ([[health-disease]]), then adds rights. The principles often pull in different directions: benefit may point one way and autonomy another, and good ethics is the careful weighing, not a formula.

?? What are the main parts of valid informed consent?
- A signature, a witness and a date.
- *Capacity, adequate information, and a voluntary decision.
- Payment, referral and a second opinion.
- Agreement of the patient's family.
>> Consent is valid only if the person can understand, has the facts and chooses freely.

## 3
**Weighing a case with the four principles.** A 78-year-old woman with a broken hip is told she needs surgery. She refuses a blood transfusion, because of her religious beliefs, though the operation carries a risk of heavy bleeding. Her family urges the doctors to override her.

Step 1: Does she have capacity? Doctors use four questions: can she understand the information, appreciate how it applies to her, reason about the options, and express a choice? Suppose she does all four.

Step 2: Is the choice voluntary and informed? She has been told the risk of heavy bleeding and that refusal may raise the risk of death. She has held this belief for decades. Yes.

Step 3: Weigh the principles.

| Principle | What it says here |
|---|---|
| Autonomy | Her refusal must be respected |
| Beneficence | Surgery would help her walk, but only if safe |
| Non-maleficence | Forcing a transfusion would be a harm, an assault on her body |
| Justice | The same standard should apply to any patient |

Conclusion by argument:

- Premise 1: an adult with capacity may refuse treatment, even if refusal risks death.
- Premise 2: she has capacity and has been informed.
- Conclusion: her refusal is binding, and the team should offer the best alternatives, such as surgery with techniques that save blood.

**If she had no capacity**, for example if she were confused by an infection, the team would look for any earlier written wishes, speak to those who know her, and act in her best interests. Capacity also depends on the decision and the time: it can come and go.

**Privacy by hand.** Her daughter phones the ward for news. The ward asks what the patient has agreed, and shares only that.

?? In the worked case, why does the team respect her refusal?
- Because her family agrees.
- *Because an adult with capacity who is informed may refuse treatment, even if that risks death.
- Because blood is always unsafe.
- Because refusing is the same as choosing death.
>> Autonomy is decisive when capacity, information and voluntariness are all present.

## 4
**Under the hood (specialist).** The framework rests on history, law and several competing theories.

**Key documents.**

| Document | Year | What it set |
|---|---|---|
| Nuremberg Code | 1947 | Voluntary consent is absolutely required in research; response to Nazi experiments |
| Declaration of Helsinki | 1964 (revised often) | Ethical principles for medical research, from the World Medical Association |
| Belmont Report | 1979 | Respect for persons, beneficence, justice in research |

**Legal standards of disclosure.** Courts differ on how much a doctor must say. In the UK, *Montgomery v Lanarkshire Health Board* (2015) held that doctors must disclose risks a reasonable patient would consider significant, and not just those which doctors thought mattered. In the US, many states use either a "reasonable patient" or a "reasonable physician" standard. Schloendorff v Society of New York Hospital (1914) is cited for the basic point that an adult has a right to decide what is done to their body.

**Research ethics bodies.** Trials need approval from an ethics committee or institutional review board before they start, which checks that risks are reasonable, consent is proper and vulnerable people are protected.

**Health data.** Rules such as the US HIPAA and the European GDPR treat health data as specially sensitive. Common techniques: removing names ("de-identification"), though re-identification is often possible when data are combined; limiting who can see records; and logging access.

**Competing theories.** Principlism (the four principles) is common in practice. Critics say it gives no ranking when principles conflict. Alternatives include care ethics, which stresses relationships, and approaches based on duties or on consequences.

**Where AI meets it.** The link is direct and practical. Training a medical model needs patient data, so [[privacy]] and consent matter: techniques such as [[differential-privacy]] and [[federated|federated learning]] are used to learn from records without moving or exposing them, though neither removes all risk. Fairness is a second link: Obermeyer and colleagues (2019) found that a widely used US hospital algorithm gave Black patients lower risk scores than equally sick white patients, because it used past health spending as a stand-in for need, and unequal access had made spending lower ([[data-bias]]). A third is disclosure: whether patients must be told that AI helped in their care is argued, and practice varies.

?? What went wrong in the algorithm studied by Obermeyer and colleagues (2019)?
- It was too slow.
- *It used past spending as a stand-in for health need, and unequal access to care made Black patients' spending lower.
- It leaked patient names.
- It refused to give any scores.
>> A proxy that looked neutral carried a pattern of unequal access into the scores.

## 5
**Landmark works.** Beauchamp and Childress's *Principles of Biomedical Ethics* (first edition 1979) set out the four-principle approach. Obermeyer and colleagues (2019) gave a widely cited example of bias in a health algorithm. Kaye and colleagues (2015) proposed "dynamic consent", where patients use an online interface to give and change permissions for each use of their data over time, as an alternative to a single one-off form. The story of Henrietta Lacks, whose cancer cells were taken in 1951 without her knowledge and grown into the HeLa line used worldwide, remains central to debates about the use of tissue and data.

**Contested questions.** These are matters on which thoughtful people disagree, and the positions are best seen as positions.

- **Assisted dying.** Some hold that autonomy supports allowing it under strict safeguards; others stress risks to vulnerable people or a duty to preserve life. Laws differ across countries.
- **Organ donation.** In "opt-out" systems, people are donors unless they register otherwise. Supporters point to higher donation rates in some countries; critics worry about weaker consent. The evidence on the effect of the rule alone is debated.
- **Research data.** Should data collected for care be reusable for research without new consent if it is anonymised? Some argue the public good justifies it; others say re-identification risk and respect for persons require asking.

**Open problems with AI.**

- **Consent at scale.** Patients can hardly understand every future use of data in training a model, so "consent" may be nominal.
- **Accountability.** Who is responsible when a clinician follows, or ignores, an AI recommendation that proves wrong?
- **Fairness measures.** Different tests of fairness cannot all be met at once in many settings, so choices are ethical as well as technical ([[test-bias-fairness]]).

?? What is "dynamic consent"?
- Consent given once and never changed.
- *An approach where patients can give and change permissions for uses of their data over time.
- Consent given by a doctor on the patient's behalf.
- Consent that applies only to surgery.
>> It treats consent as an ongoing relationship, usually managed through an online interface.

@@ medical-imaging
say: X-rays, ultrasound, CT and MRI show the inside of the body in different ways, using radiation, sound or magnetism.
mixup: An MRI scan is not an X-ray in a bigger machine, and it uses no ionising radiation. Each method uses a different physical effect and shows different things: X-rays show dense bone well, ultrasound shows moving soft tissue, and MRI shows soft tissue in great detail.
real: On 22 December 1895 the German physicist Wilhelm Röntgen made an X-ray picture of his wife Anna Bertha's hand, in which her bones and her wedding ring showed as shadows. He had found the rays only weeks earlier, while working with a glass tube in a darkened lab, and called them X-rays because he did not know what they were. Doctors began using them within months, and he received the first Nobel Prize in Physics in 1901.

## 1
Shine a torch through your hand in a dark room. A red glow shows through, and your fingers cast a dim shadow. Light passes through the soft part and is blocked a bit more by the bones. A doctor's X-ray is the same idea, only with a kind of light too energetic for eyes to see, which passes through soft flesh easily and is stopped more by bone.

Now shout in a canyon and listen for the echo. The longer the echo takes, the farther away the wall. Ultrasound does that with sounds too high to hear, sent into the body, bouncing back from the edges of organs. A computer turns the echoes into a picture, even of a baby moving in the womb.

Two more methods: CT takes X-ray shadows from many angles and combines them into slices. MRI uses a strong magnet and radio waves to make the tiny magnets inside the body's atoms sing out, and a computer turns their signals into a picture. Each way sees the body differently, so a doctor chooses the one that fits the question.

?? Why can a doctor see a broken bone without cutting?
- The skin is transparent.
- *Rays or waves pass through the body and are blocked or reflected differently by different tissues.
- The doctor guesses from symptoms.
- A camera is placed inside.
>> Different tissues absorb or reflect X-rays and sound differently, which makes an image.

## 2
**Medical imaging** is a set of methods for making pictures of the inside of the body without surgery.

| Method | What it uses | Good for | Notes |
|---|---|---|---|
| X-ray | Ionising radiation ([[em-light]]) | Bones, chest, teeth | Fast, cheap, flat picture |
| CT (computed tomography) | Many X-ray views, combined by computer | Bleeds, tumours, lungs, injuries | Detailed slices; larger radiation dose |
| Ultrasound | High-pitched sound ([[waves-frequency]]) | Pregnancy, heart, gall bladder | No radiation, live pictures |
| MRI | Strong magnet and radio waves | Brain, joints, soft tissue | No ionising radiation; slow and loud |

**Where you meet it.** Scans help find fractures, tumours and heart disease. Software that flags suspicious areas is being added to radiology.

**What it is not.** A scan is not a photograph of the truth. It is a map of one physical property, such as how much X-ray is absorbed or how fast atoms relax, turned into grey levels by a computer, and it can contain artefacts and be misread.

**How to think about it.** Each method asks a different question of the tissue, and all work by sending something in and measuring what comes out. Computing then turns those measurements into pictures, a type of inverse problem, working backwards from the signals to the structure that caused them. Computer methods for pixel labelling ([[segmentation]]) now outline organs and tumours in the scans.

?? Which method uses no ionising radiation and is used to look at a baby in the womb?
- X-ray.
- CT.
- *Ultrasound.
- A chest X-ray with contrast.
>> Ultrasound uses sound waves, which are not ionising, and gives live pictures.

## 3
**X-ray shadows by hand.** As X-rays pass through tissue, a fraction is absorbed in each centimetre. The beam falls as

$$I = I_0\, e^{-\mu x}$$

where $\mu$ is the tissue's attenuation (per cm) and $x$ is the thickness. Using illustrative values: soft tissue $\mu = 0.2$ per cm, bone $\mu = 0.5$ per cm (real numbers depend on the beam's energy).

- Path through 10 cm of soft tissue: $I/I_0 = e^{-2} = 0.135$.
- Path through 8 cm soft tissue and 2 cm bone: $e^{-(1.6 + 1.0)} = e^{-2.6} = 0.074$.

The bony path lets through about half as much (0.074 against 0.135, a ratio of 1.8). The detector sees a darker area behind the bone: that is how a bone shows up on film.

**Ultrasound by hand.** Sound travels at about 1,540 metres per second in soft tissue. An echo comes back from an organ edge 130 microseconds after the pulse. The pulse went there and back, so:

$$\text{depth} = \frac{1540 \times 130\times10^{-6}}{2} \approx 0.100\ \text{m} = 10\ \text{cm}$$

**MRI by hand.** Hydrogen nuclei in a magnetic field of strength $B$ spin at the Larmor frequency, which for hydrogen is about 42.58 MHz per tesla. In a 1.5 tesla scanner: $42.58 \times 1.5 \approx 64$ MHz; in 3 tesla, about 128 MHz. These are radio frequencies. Adding a magnetic field that changes in strength across the body gives each place its own frequency, which is how the signal is mapped to position.

**CT.** Each X-ray path gives one number, the sum of $\mu x$ along it. With a few hundred angles and many detector readings, a computer solves for $\mu$ at every point in a slice. Values are reported on the Hounsfield scale: water 0, air about −1000, dense bone about +1000 or more.

?? An ultrasound echo returns after 130 microseconds. Why is the depth about 10 cm and not 20 cm?
- Sound is slower in the body.
- *The pulse travels to the organ and back, so the depth is half of the total distance.
- The machine adds an offset.
- Echoes travel at light speed.
>> The total path is there and back, so distance = speed × time ÷ 2.

## 4
**Under the hood (specialist).**

**Dose.** A chest X-ray gives roughly 0.1 millisievert; a CT scan of the abdomen, around 8 to 10 millisieverts; everyone receives about 2 to 3 millisieverts a year from natural background in many places. Doctors weigh the small added cancer risk of a scan against what it can find, aiming to use no more than needed.

**Image formation.**

- **CT reconstruction** solves an inverse problem. Filtered back-projection has long been standard; iterative methods let doctors lower the dose by modelling noise better. The mathematics goes back to Radon (1917), and the first clinical CT was built by Hounsfield, with theory by Cormack (Nobel Prize 1979).
- **MRI** records signals in "k-space", which is the Fourier transform of the image ([[fourier]]). Scan time depends on how much of k-space is measured. Contrast depends on the relaxation times T1 and T2 of tissues. Lauterbur and Mansfield shared the 2003 Nobel Prize for MRI.
- **Ultrasound** forms images by sending pulses and timing echoes. Doppler shifts measure blood flow. Resolution is limited by wavelength, so higher frequency gives finer detail but less depth.

**Safety and practice.** MRI uses very strong magnets, so metal objects and some implants are dangerous. Ultrasound has no known harm at diagnostic levels, although the exposure is kept low.

**Where AI meets it.** This is one of the most developed links.

- **Reading images.** Convolutional networks ([[cnn-architectures]], [[convolution]]) have been trained to find disease: Rajpurkar and colleagues (2017) reported a chest X-ray model comparable with radiologists on pneumonia detection in their test, and McKinney and colleagues (2020) reported a breast-screening system that matched or exceeded readers in some tests.
- **Outlining organs.** The U-Net design of Ronneberger and colleagues (2015) is widely used for [[segmentation]].
- **Faster scans.** Compressed sensing (Lustig and colleagues, 2007) and learned reconstruction, as in the fastMRI project (Zbontar and colleagues, 2018), let MRI skip much of k-space and still rebuild a picture.

The caveat is real: performance in one hospital often falls in another, and models can learn shortcuts ([[overfitting]], [[data-bias]]).

?? Why can MRI scan time be shortened by measuring less of k-space?
- Because k-space is a chemical.
- *Because k-space holds the image in Fourier form, and clever reconstruction can fill in missing data with some loss of certainty.
- Because k-space is not needed at all.
- Because MRI uses X-rays for the rest.
>> Reconstruction methods, including learned ones, can estimate the image from partial measurements.

## 5
**Landmark works.** Röntgen (1895) found X-rays. Hounsfield's first clinical CT scanner (early 1970s) and Lauterbur's and Mansfield's MRI work each led to Nobel Prizes. Ronneberger and colleagues (2015) introduced U-Net for biomedical images. DeGrave and colleagues (2021) showed that some chest X-ray models for COVID-19 relied on shortcuts, such as markers or image features tied to the hospital, rather than lung signs; once tested on data from new sources, performance dropped.

**Open problems in imaging.**

- **Lower dose and faster scans** with no loss of clinical information: needs careful trials, not only image-quality scores.
- **Quantitative imaging.** Making scanners from different companies give comparable numbers, so that a tumour measurement means the same everywhere.
- **New contrast.** Ways to see function and chemistry, such as molecular imaging with radioactive tracers, and photoacoustic methods that mix light and sound.
- **Portable and low-field MRI.** Cheaper machines could reach places that lack scanners, but images are noisier.

**Open problems in AI and imaging.**

- **Generalisation.** A model trained on scans from one machine, hospital or population may fail on another. How best to test this before use is still debated.
- **Does it help patients?** A tool that matches a radiologist on a test set does not prove better outcomes. Trials measuring what happens to patients are fewer than the number of published models.
- **Over-diagnosis.** Finding more small abnormalities can lead to extra tests and worry without benefit. A tool that is too sensitive could make this worse.
- **Trust and accountability.** How should a doctor weigh a machine's flag against their own reading, and who is responsible for errors?

?? What did DeGrave and colleagues (2021) show about some COVID-19 chest X-ray models?
- They were always better than radiologists.
- *They relied on shortcuts unrelated to the lungs and did worse on data from new sources.
- They could not read X-rays at all.
- They had been tested on every hospital.
>> Models can pick up spurious cues in the training data, which hides how they will perform in practice.

@@ meiosis
say: Meiosis halves the number of chromosomes and shuffles genes to make eggs and sperm, so that every child is a new combination.
mixup: Meiosis is not the same as ordinary cell division (mitosis). Mitosis makes two identical cells with the full set of chromosomes; meiosis makes four different cells with half the set, and it is the shuffling that makes siblings differ.
real: In 1959 the French doctor Jérôme Lejeune and colleagues (Gautier and Turpin) counted the chromosomes in cells from children with Down syndrome and found 47 instead of 46: an extra copy of the small chromosome 21. It was the first time a medical condition was traced to a change in chromosome number, and it showed that such changes often come from errors made when eggs or sperm are formed.

## 1
Take two decks of cards, one from each parent. Each deck has 46 cards, in 23 matched pairs. To make a child, each parent must give only half: 23 cards, one from each pair. Which one? That is chosen by a shuffle.

Before dealing, the two cards in each pair swap some of their parts, like tearing two cards across and taping the halves back together crosswise. Then the pairs are split and sorted into piles at random. The result is an egg or a sperm with a single set of 23 chromosomes, and a mix that no other egg or sperm from that person has.

When an egg and a sperm meet, the 23 and 23 add up to 46 again, and a new person starts. Because each parent shuffled before dealing, brothers and sisters get different hands from the same two decks. That shuffling-and-halving is **meiosis**.

?? Why are two siblings not identical (unless they are identical twins)?
- Each parent deals the same hand every time.
- *Each egg and sperm carries a different shuffled half of the parent's chromosomes.
- The parents change their genes by choice.
- Only one parent's genes count.
>> Meiosis shuffles and halves the genes, so each sex cell is different.

## 2
**Meiosis** is a special kind of [[cell-division]] that produces sex cells (gametes: eggs and sperm) with half the usual number of [[chromosomes]]. Humans have 46 chromosomes in 23 pairs; a gamete has 23.

**Why half?** At fertilisation, two gametes join. If each had 46, the baby would have 92, and the number would double every generation. Halving keeps it steady.

**Two divisions in a row.**

1. **Meiosis I** separates the paired (homologous) chromosomes. Before it, the copies of each pair line up and swap segments (crossing over).
2. **Meiosis II** separates the two copies of each chromosome, as in ordinary division.

One starting cell becomes four cells, each with half the chromosomes and each a little different.

**Two sources of shuffling.**

- **Independent assortment**: each pair splits independently, so which parent's copy ends up in a gamete is random for each of the 23 pairs.
- **Crossing over**: the paired chromosomes swap segments, creating new combinations of genes on a single chromosome.

**Where you meet it.** Fertility doctors and genetic tests look at errors in meiosis, since these can cause conditions such as Down syndrome.

**What it is not.** It is not mitosis, which is how skin heals and a body grows. And it does not create new genes: it re-mixes existing ones. New variants come from [[mutation]].

**How to think about it.** Meiosis is the reason sexual reproduction makes variation, the raw material for [[natural-selection]], and it explains the patterns of inheritance Mendel saw, including how sex chromosomes are shared out (sex-linkage) and why siblings differ ([[genetic-variation]]).

?? What are the two main ways meiosis creates variety?
- Mutation and mitosis.
- *Independent assortment of chromosomes and crossing over between paired chromosomes.
- Doubling the chromosomes and discarding half.
- Copying and pasting genes.
>> Random sorting of pairs and swapping of segments produce new combinations.

## 3
**Counting the possible gametes.** A person has 23 pairs. For each pair, a gamete gets either the copy inherited from the mother or the one from the father: 2 choices.

For 2 pairs: $2 \times 2 = 4$ combinations. For 3 pairs: 8. For 23 pairs:

$$2^{23} = 8{,}388{,}608$$

So one person can make over 8 million different gametes from independent assortment alone, before crossing over.

**Two siblings.** The chance that two children get exactly the same set of chromosome copies from both parents (ignoring crossing over) is:

$$\left(\frac{1}{2^{23}}\right)^{2} = \frac{1}{2^{46}} \approx 1.4 \times 10^{-14}$$

That is about one in seventy trillion. Crossing over, which happens at roughly a few dozen points in each meiosis, makes the real chance far smaller. Identical twins are the exception, because they come from one fertilised egg that splits.

**Following one pair through meiosis, in steps.**

| Stage | What happens |
|---|---|
| Start | Cell has 46 chromosomes, each already copied into two joined strands |
| Prophase I | Matching chromosomes pair up and swap segments |
| Meiosis I | Pairs pulled apart: 2 cells with 23 chromosomes (each still of two strands) |
| Meiosis II | Strands pulled apart: 4 cells with 23 single-strand chromosomes |

**What goes wrong.** If a pair fails to separate (non-disjunction), one gamete gets 24 chromosomes and another 22. If the 24 joins a normal gamete, the baby has 47, such as three copies of chromosome 21, which is Down syndrome. The chance rises with the mother's age: roughly 1 in 1,500 at age 20, about 1 in 350 at 35 and about 1 in 90 at 40 (approximate figures that differ between sources).

?? About how many different gametes can one person make from independent assortment alone?
- 23.
- 46.
- About 1,000.
- *About 8.4 million.
>> Each of 23 pairs has 2 choices, so 2 to the power 23 is about 8.4 million.

## 4
**Under the hood (specialist).**

**Mechanics.** In prophase I the matched chromosomes are held together by a protein scaffold, the synaptonemal complex. Programmed double-strand breaks are made deliberately by the enzyme Spo11 and repaired using the partner chromosome, which gives crossovers. Each chromosome pair needs at least one crossover to be pulled apart properly in the first division. Humans average roughly 25 to 45 crossovers per meiosis, with more in eggs than in sperm on average.

**Hotspots.** In humans and mice, crossovers occur preferentially at certain sites, guided by the protein PRDM9, which binds to particular DNA motifs and marks them for breaks (found in 2010 by three research groups, among them Baudat and colleagues).

**Differences between the sexes.**

| Feature | Sperm | Eggs |
|---|---|---|
| Timing | Made continuously from puberty | Meiosis starts before birth, then pauses for decades |
| Products per meiosis | 4 sperm | 1 egg plus smaller cells discarded |
| Error rate | Low | Higher, rises with age (Hassold and Hunt, 2001) |

**Tools and tests.**

- **Karyotype**: staining and counting chromosomes under a microscope.
- **Prenatal screening**: tests of fetal DNA in the mother's blood look for extra copies of chromosomes.
- **Preimplantation genetic testing**: cells from embryos made by IVF are tested for the number of chromosomes; its benefit for people in general is debated.

**Where AI meets it.** The connection is small and mostly by analogy. Genetic algorithms, a search method devised by John Holland in the 1960s and 1970s, copy the idea of mixing two parents' parameters ("crossover") and small random changes ("mutation") to look for good solutions. The analogy is loose: real meiosis aims at no goal. Machine-learning tools are also used to read embryo images and genetic data, but how much they add to older methods is still being examined.

?? What is the role of crossing over in meiosis?
- It copies chromosomes.
- *It swaps segments between paired chromosomes, producing new combinations and helping them separate properly.
- It destroys damaged cells.
- It makes the cell larger.
>> Crossovers shuffle genes and physically hold pairs together until they are pulled apart.

## 5
**Landmark findings.** Sutton (1902) and Boveri proposed that chromosomes carry Mendel's factors. Creighton and McClintock (1931) showed in maize that swapping of chromosome parts goes with the swapping of traits. Lejeune and colleagues (1959) linked Down syndrome to an extra chromosome 21. Hassold and Hunt (2001) reviewed how common errors are in human eggs and how they relate to age. Halldórsson and colleagues (2019) used data from Icelandic families to produce a detailed map of where crossovers occur and how they vary between people.

**Open problems.**

- **Why are human eggs so error-prone?** A large share of human eggs and early embryos have the wrong number of chromosomes, far more than in many other animals. Suggested reasons include the long pause in egg development and weakening of the cohesion that holds chromosomes together with age, but the full explanation is not agreed.
- **Meiotic drive.** Some genes cheat, being passed on to more than half the gametes. How common this is, and how much it shapes genomes, is debated.
- **Why sex at all?** The long-standing puzzle of why sexual reproduction, with its costs, is so common. Leading ideas stress that shuffling helps against parasites and removes harmful changes, but the importance of each idea varies between species.
- **Lab-made gametes.** Methods to turn stem cells into eggs and sperm are advancing in mice, and could one day matter for fertility treatment. They also raise ethical questions.

**For AI.** How well algorithms using crossover actually outperform simpler search methods depends on the problem; there is no general rule, and this is a well-known theme in optimisation research.

?? Why are errors in meiosis more common in older mothers?
- Eggs are made fresh each month.
- *Eggs start meiosis before birth and pause for decades, and the mechanisms holding chromosomes together weaken with age.
- Older mothers have more chromosomes.
- Sperm cause the errors.
>> The long pause allows the cohesion between chromosomes to weaken, so separation more often fails.

@@ metabolism
say: Metabolism is the whole web of chemical reactions that keeps a cell alive, taking in food, making energy and building the parts of the cell.
mixup: Metabolism is not just burning calories or being "fast" or "slow". It is thousands of linked reactions, and a person's metabolic rate depends mostly on body size and muscle, with smaller differences between people than often claimed.
real: In 1937 the German-born biochemist Hans Krebs, working in Sheffield with minced pigeon breast muscle, showed that a series of reactions forms a loop, in which a compound is rebuilt each time round while the food is oxidised for energy. The loop, now called the Krebs or citric acid cycle, is central to how cells release energy from food. Krebs shared the 1953 Nobel Prize for it.

## 1
Picture a huge city's road network, with thousands of roads. Goods come in at the ports (food). Trucks carry them along routes to factories that turn them into things the city needs, and power stations burn some to make energy. Each road has traffic lights and signs. When one factory gets busy, the lights change and fewer trucks go to the lower-priority places.

A living cell is like this city, but much smaller. Thousands of chemical reactions run side by side. Some break down food to release energy. Others use that energy to build new parts, such as proteins, fats and DNA. Each reaction is helped by a specialised protein, an enzyme, which acts like a worker at a machine.

All this runs without chaos because the reactions are linked in chains and loops, and the cell adjusts them: when it has too much of something, it slows the reaction that makes more. The whole busy network of reactions is **metabolism**.

?? Why does a cell not become chaotic with thousands of reactions at once?
- All reactions happen at the same speed.
- *Enzymes and feedback control each reaction, and reactions are arranged in linked pathways.
- Reactions only occur one at a time.
- The nucleus switches them all off.
>> Each step has its own enzyme, and products often slow their own production.

## 2
**Metabolism** is all the chemical reactions in a living cell or organism. It has two sides:

- **Catabolism**: breaking down molecules, such as sugar, to release energy.
- **Anabolism**: building molecules, such as proteins, using energy.

The two are joined by an energy currency, the molecule ATP ([[atp]]), made in catabolic reactions and spent in anabolic ones. Each reaction is sped up by an enzyme ([[enzymes]]), and the reactions form **pathways** (for example glycolysis, which splits glucose) that connect into a network.

**Where you meet it.** Diabetes, weight and many drugs involve changes in metabolism, and doctors measure metabolites in the blood, such as glucose and cholesterol, to follow it. Your liver breaks down many drugs through metabolic reactions ([[dose-response]]).

**What it is not.** It is not a single dial. "Slow metabolism" as an explanation for weight gain is mostly a myth: a person's resting energy use is largely set by body size and lean mass.

**How to think about it.** A cell is a chemical factory that is never switched off, and the same small set of molecules, such as ATP, is reused everywhere. The network is organised by enzyme control and feedback, a form of [[homeostasis]]. It builds on [[cells]] and connects with [[digestion]], which brings in the raw materials.

?? What is the difference between catabolism and anabolism?
- Catabolism builds; anabolism breaks down.
- *Catabolism breaks molecules down to release energy; anabolism builds molecules using energy.
- Both release energy only.
- Both are types of digestion.
>> Breakdown and build-up are linked by ATP.

## 3
**One enzyme, by hand.** Enzyme speed depends on how much raw material (substrate) there is. The Michaelis-Menten equation gives it:

$$v = \frac{V_{\max}\,[S]}{K_m + [S]}$$

where $V_{\max}$ is the top speed, $[S]$ is the substrate concentration, and $K_m$ is the concentration at which the speed is half the top.

Take $V_{\max} = 100$ units per minute and $K_m = 2$ mM.

| $[S]$ (mM) | Working | Speed $v$ |
|---|---|---|
| 0.5 | $100 \times 0.5 / 2.5$ | 20 |
| 2 | $100 \times 2 / 4$ | 50 |
| 10 | $100 \times 10 / 12$ | 83.3 |
| 100 | $100 \times 100 / 102$ | 98.0 |

Speed rises quickly at first, then levels off, because every enzyme is busy. That limit means cells can control flow by changing enzyme amounts or activity.

**A pathway with feedback.** Imagine a chain: A → B → C → D, each step with its own enzyme. If D builds up, it binds to the first enzyme and slows it (feedback inhibition). Fewer A molecules enter, so D falls and the first enzyme speeds up again. The cell holds D steady without any manager. Glycolysis works similarly: ATP slows phosphofructokinase, an early step, when energy is plentiful.

**Counting energy from glucose.** Breaking one glucose molecule fully gives about 30 to 32 ATP in most cells. Glycolysis alone nets only 2 ATP. So fully using oxygen gives roughly 15 times as much energy as stopping at glycolysis ($30 / 2 = 15$).

**Body size.** Kleiber's law says that an animal's energy use at rest grows roughly as mass to the power 0.75. Compare a 25 g mouse with a 70 kg person, a mass ratio of 2,800. The total energy ratio is $2800^{0.75} \approx 385$. Per gram, the mouse uses $2800/385 \approx 7$ times as much as the human.

?? In the table, why does speed level off at high substrate concentration?
- The enzyme is destroyed.
- *Nearly all enzyme molecules are already busy, so extra substrate cannot speed things up.
- The cell stops making substrate.
- The temperature drops.
>> The reaction approaches its maximum speed when every enzyme is working at capacity.

## 4
**Under the hood (specialist).**

**Thermodynamics.** A reaction proceeds if its Gibbs energy change is negative, $\Delta G = \Delta G^{\circ\prime} + RT\ln Q < 0$. Cells couple unfavourable reactions to ATP breakdown, which releases a large amount of free energy. Reaction directions in a pathway are set by the concentrations of products and reactants as well as the enzyme.

**Control.** Which step controls a pathway's speed? Kacser and Burns (1973) and others developed metabolic control analysis, which assigns each enzyme a "flux control coefficient", and found that control is usually shared among several steps, not held by a single "rate-limiting" enzyme. Regulation takes many forms: feedback inhibition, covalent changes such as phosphorylation, and changes in how many enzyme molecules are made.

**Modelling the whole network.**

- **Stoichiometric models**: a table of which reactions consume and make which molecules. Assuming steady state, $S\,\mathbf{v} = 0$, where $S$ is the stoichiometric matrix and $\mathbf{v}$ the vector of reaction rates.
- **Flux balance analysis (FBA)**: choose the rates $\mathbf{v}$ that maximise a goal, such as growth, subject to $S\mathbf{v}=0$ and limits on each rate. It is a linear programming problem (Orth, Thiele and Palsson, 2010). Genome-scale models of bacteria, yeast and human cells have thousands of reactions.

```python
# Tiny flux balance example with SciPy: maximise product flux v3
# Network: uptake v1 makes A; v2 turns A into B; v3 exports B.
from scipy.optimize import linprog
S = [
    [1, -1, 0],    # A: made by v1, used by v2
    [0, 1, -1],    # B: made by v2, used by v3
]
res = linprog(c=[0, 0, -1], A_eq=S, b_eq=[0, 0],
              bounds=[(0, 10), (0, 10), (0, 10)])
print(res.x)       # all fluxes reach 10, limited by the uptake bound
```

**Measurement.** Mass spectrometry and NMR measure hundreds of metabolites at once ("metabolomics"). Isotope tracing, feeding cells glucose with heavy carbon atoms, shows which routes the carbon follows.

**Where AI meets it.** There are specific, real uses. Machine learning has been used to predict enzyme turnover rates from sequence and substrate (Li and colleagues, 2022), which fills gaps in models that need kinetic constants. Structure-prediction tools help study enzymes ([[protein-folding]]). In 2009 King and colleagues built the "robot scientist" Adam, which chose and ran experiments on yeast to find genes for missing metabolic enzymes, an early case of automated discovery. The links are of tools and data; the mathematics of FBA is optimisation, not learning.

?? In flux balance analysis, what does the equation S v = 0 express?
- That all reactions are stopped.
- *That, at steady state, each internal molecule is made at the same rate as it is used.
- That energy is always conserved.
- That enzymes never change.
>> Steady state means no net build-up or loss of any internal metabolite.

## 5
**Landmark works.** Krebs and Johnson (1937) described the citric acid cycle. Orth, Thiele and Palsson (2010) explained flux balance analysis, which made whole-cell predictions practical. West, Brown and Enquist (1997) proposed that the three-quarter-power law (Kleiber's law) arises from how branching networks, such as blood vessels, fill the body. Vander Heiden, Cantley and Thompson (2009) offered an explanation for why many cancer cells ferment glucose even with oxygen, the Warburg effect: it may help them make building blocks for growth, not only energy.

**Contested and open.**

- **Scaling.** The reasons for Kleiber's law are debated. Some argue the exponent is not exactly 0.75 and that the network explanation is too simple. Evidence differs between groups of animals.
- **Origins.** Did metabolism come before genes? Keller, Turchyn and Ralser (2014) showed that some glycolysis-like and pentose phosphate reactions can run without enzymes, using metals in conditions like the ancient ocean. This supports "metabolism-first" ideas, but it does not show how a working network formed, and other views hold that self-copying molecules came first.
- **Beyond enzymes.** Many enzymes also make side products or act on several substances, so the "textbook map" is incomplete. Cells also repair or recycle damaged metabolites. The size of this hidden activity is unclear.
- **Prediction.** Models of whole cells fit growth well but do not predict the amounts of each enzyme or fine control without extra data.

**Where AI is meeting the open problems.** Combining mechanistic models with learned parts is an active area, and so is designing new enzymes for new reactions. Whether learned predictions of kinetic values are accurate enough to improve whole-cell models, rather than just fill gaps, is still being tested.

?? What did Keller, Turchyn and Ralser (2014) show?
- That enzymes do not exist.
- *That some glycolysis-like reactions can happen without enzymes under conditions like the ancient ocean, supporting metabolism-first ideas.
- That Kleiber's law is wrong.
- That cancer cells do not use glucose.
>> It showed a plausible chemical path for early metabolism, though not proof of how life began.

@@ microbiome
say: Trillions of bacteria and other microbes live in and on the body, especially the gut, where many help to digest food and train the immune system.
mixup: You are not outnumbered ten to one by your microbes, as is often claimed. Careful recounting suggests roughly as many bacterial cells as human cells, about 38 trillion against 30 trillion. Also, microbes are not all germs: most are harmless or helpful.
real: In 2013 a Dutch team led by Els van Nood tested a treatment for severe, repeated Clostridioides difficile gut infection, in which doctors put a healthy donor's stool, processed and given through a tube, into the patient's gut. In their trial, 13 of 16 patients (81 per cent) were cured after one infusion, and 15 of 16 after a second infusion in those who needed one, against 4 of 13 (31 per cent) given the antibiotic vancomycin alone, and the trial was stopped early because the difference was so large. It is now an accepted treatment for repeated infection.

## 1
Imagine your body is a country, and the gut is a huge, busy city inside it. This city is home to trillions of tiny residents: bacteria and other microbes. Most live peacefully. Some are workers: they break down tough plant fibres you cannot digest yourself and turn them into useful fuel and vitamins. Some are teachers: they show the young immune system what is harmless and what is a threat. Some are guards: they take up space and food so that troublemakers cannot move in.

You are born almost without them, and pick them up from your mother, food, family and surroundings. By your early years you have a stable community, different from anyone else's.

This community is your **microbiome**. When it is balanced, you hardly notice it. When it is upset, for example after strong antibiotics, a harmful microbe may take over and cause illness.

?? What is one job of gut microbes?
- They make your bones.
- *They help digest food that your body cannot break down alone.
- They think for you.
- They are only germs.
>> Many gut bacteria ferment plant fibre into compounds the body can use.

## 2
The **microbiome** is the community of microbes, mostly bacteria but also viruses, fungi and others, living in and on the body, together with their genes. The gut holds the most.

**Numbers.** Sender, Fuchs and Milo (2016) estimated about 38 trillion bacterial cells in a typical adult against about 30 trillion human cells, so roughly equal. They weigh around 0.2 kg in total. The microbes carry far more genes than the human genome: the MetaHIT project (Qin and colleagues, 2010) catalogued about 3.3 million genes in the gut microbes of a European group.

**What they do.**

- **Digestion**: ferment fibre to short-chain fatty acids that feed gut cells ([[digestion]]).
- **Immune training**: help the immune system learn to tolerate harmless things ([[innate-adaptive]]).
- **Protection**: crowd out disease-causing species ([[pathogens]]).
- **Making vitamins**, such as vitamin K and some B vitamins.

**Where you meet it.** Gut microbes are studied in digestion, allergy and mood. Doctors can sometimes treat a severe gut infection by moving healthy microbes from a donor. Antibiotics, diet, age and place of birth all shape it.

**What it is not.** It is not a single organ, and it is not a cure-all: many claims about probiotics or "gut health" products go beyond the evidence. Most gut bacteria are very different from the germs that cause infections.

**How to think about it.** Think of an ecosystem, like a rainforest, not a collection of separate pets: diversity, competition and balance matter. The bacteria are mostly simple cells ([[prokaryote-eukaryote]]), and the microbiome is another case of the body keeping an inner balance, though here the balance is partly in the hands of other species.

?? About how do the numbers of bacterial and human cells in the body compare, according to Sender and colleagues (2016)?
- Bacteria outnumber human cells ten to one.
- *They are roughly equal, about 38 trillion against 30 trillion.
- Human cells outnumber bacteria a thousand to one.
- There are no bacteria on the body.
>> The old ten-to-one figure was a rough guess; careful recounting gave about one to one.

## 3
**Measuring diversity by hand.** Doctors and researchers often ask how varied a gut community is. A simple measure is the Shannon index:

$$H = -\sum_i p_i \ln p_i$$

where $p_i$ is the share of species $i$.

**Sample A** has 4 species in equal shares of 25 per cent:

$$H = -4 \times 0.25 \ln 0.25 = \ln 4 \approx 1.39$$

**Sample B** has 4 species, but one dominates: 90, 5, 3 and 2 per cent.

| Share $p$ | $\ln p$ | $-p \ln p$ |
|---|---|---|
| 0.90 | −0.105 | 0.095 |
| 0.05 | −3.00 | 0.150 |
| 0.03 | −3.51 | 0.105 |
| 0.02 | −3.91 | 0.078 |

Sum: $H \approx 0.43$.

Both samples have 4 species, but A is far more even, with an index about three times higher. A community dominated by one species is less diverse. After a course of strong antibiotics, or in a person with a severe *C. difficile* infection, diversity tends to be low.

**Reading a community from DNA.** One common method sequences the gene for 16S ribosomal RNA, which differs between bacteria. Each read is matched to a species or group, and the counts give the shares used above. A more complete method, shotgun sequencing, reads all the DNA, and so can show genes, not just names.

**Why a transplant can work.** The *C. difficile* germ grows when competitors are wiped out. Adding a full, diverse donor community brings back the competitors, which push the germ out.

?? Why does sample B have a lower Shannon index than sample A?
- It has fewer species.
- *One species dominates, so the community is less even.
- It has more bacteria in total.
- The calculation ignores shares.
>> The index rises with both the number of species and how evenly they are shared.

## 4
**Under the hood (specialist).**

**Measuring.**

| Method | What it gives | Limit |
|---|---|---|
| 16S rRNA sequencing | Which bacteria are present, in relative shares | Genus-level resolution; no function |
| Shotgun metagenomics | All genes, so functions | More costly; most reads are of unknown genes |
| Metabolomics | Small molecules made by microbes | Hard to say who made what |
| Culturing | Live strains for experiments | Many microbes do not grow in a dish |

**Data traps.** Microbiome data are **compositional**: counts are shares that add up to one, so a rise in one species forces others down in the numbers even when they did not change. Many tools assume otherwise. Studies also need controls for diet, medicines, age and sampling method, as these swamp many effects.

**Evidence strength.** Turnbaugh and colleagues (2006) found that mice given microbes from obese mice gained more fat than mice given microbes from lean mice, suggesting the microbiome can influence weight in mice. Results in humans are weaker and less consistent.

**Use in medicine.** Faecal microbiota transplantation is established for repeated *C. difficile*. Probiotics, living organisms taken as supplements, have mixed and strain-specific evidence. Antibiotics can disturb the microbiome for weeks to years.

**Where AI meets it.** Machine learning is used to find patterns in microbiome data, with real limits. Zeevi and colleagues (2015) built a model, using gut microbe data and meal, blood and lifestyle information, that predicted people's blood sugar response to meals better than counting carbohydrates or calories alone, in a study of about 800 people in Israel. The usual risks for machine learning apply with force here: there are thousands of features and few people, so models easily fit noise ([[overfitting]]), and results often fail to carry to a new population.

?? Why is microbiome data called "compositional"?
- Because it comes from composers.
- *Because it is made of relative shares that add up to one, so changes in one species affect the others in the numbers.
- Because it always includes viruses.
- Because it is measured in dollars.
>> Relative abundance data are constrained to sum to one, which can create false links.

## 5
**Landmark works.** Sender, Fuchs and Milo (2016) corrected the ten-to-one myth. Qin and colleagues (2010) catalogued the gene content of the human gut microbiome in the MetaHIT project, and the Human Microbiome Project Consortium (2012, in *Nature*) mapped healthy people's microbes across body sites. Van Nood and colleagues (2013) showed the effect of a transplant on repeated *C. difficile* infection. Zeevi and colleagues (2015) used the microbiome in personalised nutrition.

**Contested questions.**

- **Cause or effect?** Many diseases, including obesity, bowel disease and depression, have been linked to differences in the microbiome. But illness itself, diet and medicines change the microbiome, so the direction of cause is often unclear. Walter, Armet, Finlay and Shanahan (2020) warned that studies in mice, in which human microbes are transferred into animals, are often over-interpreted as showing cause in people.
- **The gut and the brain.** Many claims link the microbiome to mood and behaviour. Evidence in animals is substantial, but evidence in people is mostly correlation, and consumer products have run ahead of it.
- **What counts as a "healthy" microbiome?** Healthy people differ greatly. There is no agreed target, and a high diversity does not always mean better health.

**Open problems.**

- **Function, not names.** Tens of thousands of microbial genes have unknown roles.
- **Strains.** Two members of the same species can differ in harmful or helpful genes, which broad surveys miss.
- **Engineering.** Designed mixtures of microbes, and ways to add or remove a single species, are being tested for treating disease. How well they take hold in a crowded gut is uncertain.
- **AI and microbiome.** Whether learned models can give advice that truly beats simple rules, and holds up across different countries and diets, is still unresolved.

?? Why should we be cautious about studies that link the microbiome to a disease?
- Because microbes are not real.
- *Because illness, diet and medicines also change the microbiome, so the link may not mean the microbes cause the disease.
- Because the microbiome never changes.
- Because the studies are always faked.
>> Correlation is not cause, and animal transfer experiments do not automatically carry over to people.

