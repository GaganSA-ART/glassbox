@@ batteries
say: A battery stores energy in chemicals that want to react, and makes the reaction push electrons round an outside circuit, which is the current you use.
mixup: A battery does not store electricity or charge like a tank of water. It stores chemical energy; the electrons in the wire were already in the metal, and the reaction just gives them a push. A "flat" battery has used up its reactants, not run out of electrons.
real: In March 1800 Alessandro Volta wrote to the Royal Society in London describing his "pile", a stack of discs of silver and zinc separated by cardboard soaked in salt water. It was the first source of steady electric current, and it showed that the twitching in Galvani's frog legs did not need living tissue. In 2019 the Nobel Prize in Chemistry went to Goodenough, Whittingham and Yoshino for the lithium-ion battery that now powers phones and cars.

## 1
Picture a ball at the top of a hill. It wants to roll down, and as it rolls it can turn a small wheel. Once it is at the bottom, it has nothing more to give.

A battery is a hill made of chemistry. Inside are two materials that would love to react with each other, but a wall between them stops that. The only way for the reaction to go ahead is for electrons to travel round the outside, through your phone or torch. While they travel, they do work for you.

When the reactants are used up, the ball is at the bottom of the hill. The battery is flat. In a rechargeable battery, you push the ball back up with electricity from a charger, and the chemistry runs in reverse.

The energy was hiding in the chemicals all along. We call the whole device a **battery**, and one unit of it a **cell**.

?? Where is the energy in a battery before you use it?
- In a tank of stored electrons.
- *In chemicals that are ready to react.
- In the metal case.
- In the wire.
>> The reactants hold the energy; the reaction pushes electrons round the circuit.

## 2
A **cell** has two electrodes dipped in or separated by an electrolyte, a material that lets charged atoms (ions) move but not electrons.

- At the **negative electrode** (the anode when discharging), a reaction gives electrons away. It is an oxidation ([[redox]]).
- Those electrons cannot cross the electrolyte, so they travel round the outside circuit as a current ([[charge-current]]).
- At the **positive electrode**, a second reaction takes the electrons in. That is a reduction.
- Inside the cell, ions move through the electrolyte to keep the charge balanced.

The energy comes from the difference in how strongly the two electrodes hold on to electrons. That difference is the cell's voltage, a measure of how hard it pushes each unit of charge ([[chemical-bonds]], [[potential-energy]]).

**Where you meet it.** Phones, laptops, torches, hearing aids and electric cars. **Primary** cells, such as an alkaline AA, are used once. **Secondary** cells, such as lithium-ion, can be recharged.

**What it is not.** A battery is not a capacitor, which stores charge directly and gives it back in a rush, and it is not a power source that makes energy from nothing ([[conservation-of-energy]]).

**How to think about it.** A cell is a controlled chemical reaction whose two halves are kept apart, so the only route is through your device. Reading a battery label then becomes easy: volts say how hard the push is, and amp-hours say how much charge the reactants can send round.

?? Why does a cell need an electrolyte between the electrodes?
- To make the electrons faster.
- *To let ions move and keep the charge balanced while electrons take the outside route.
- To store extra electrons.
- To stop the reaction forever.
>> Ions carry charge through the inside, so the circuit is complete and the electrons can flow outside.

## 3
**A zinc and copper cell by hand (the Daniell cell).**

- Zinc electrode: $\mathrm{Zn} \to \mathrm{Zn^{2+}} + 2e^-$. Zinc holds its electrons loosely, so it gives them up. Standard potential $-0.76$ V.
- Copper electrode: $\mathrm{Cu^{2+}} + 2e^- \to \mathrm{Cu}$. Copper ions take electrons readily. Standard potential $+0.34$ V.

The cell voltage is the difference: $0.34 - (-0.76) = 1.10$ V.

**How much zinc does it use?** Suppose the cell drives a steady 0.5 A for one hour.

1. Charge moved: $0.5 \times 3600 = 1800$ coulombs.
2. Moles of electrons: $1800 / 96{,}485 \approx 0.0187$ (96,485 C is the charge on one mole of electrons, the Faraday constant).
3. Each zinc atom gives 2 electrons, so zinc used is $0.0187/2 \approx 0.0093$ mol, which is $0.0093 \times 65.4 \approx 0.61$ g.
4. Energy delivered: charge times voltage, $1800 \times 1.10 \approx 1980$ J, about 0.55 watt-hours.

**Why it runs out.** Zinc is eaten away and copper ions in the solution are used up. The voltage also sags as the ion concentrations drift: the Nernst equation says the voltage falls by about 0.03 V for every tenfold change in the ratio of zinc ions to copper ions (at room temperature, for this two-electron reaction). When the push reaches zero, the cell has reached chemical balance, and nothing more flows.

?? In the example, why is about 0.61 g of zinc used in an hour at 0.5 A?
- Because the cell is 1.10 V.
- *1800 C is about 0.0187 mol of electrons, each zinc gives two, and a mole of zinc weighs 65.4 g.
- Because copper is heavier than zinc.
- Because current is measured in grams.
>> Mass used follows the charge moved: electrons counted in moles, then converted by 2 electrons per zinc.

## 4
**The machinery.** Voltage comes from the free energy of the cell reaction: $\Delta G = -nFE$, with $n$ electrons per reaction and $F$ the Faraday constant. For the Daniell cell, $-2 \times 96{,}485 \times 1.10 \approx -212$ kJ per mole of zinc. The Nernst equation gives how $E$ shifts with concentration:

$$E = E^\circ - \frac{RT}{nF}\ln Q$$

**Lithium-ion cells** do not eat their electrodes. Lithium ions slide in and out between layers of the electrode materials (intercalation). On discharge, lithium leaves the graphite anode, crosses the electrolyte, and enters the metal-oxide cathode. A typical cell sits near 3.6 to 3.7 V.

| Chemistry | Typical cell voltage | Notes |
|---|---|---|
| Alkaline (Zn / MnO2) | 1.5 V | Single use, cheap |
| Lead-acid | 2.1 V | Heavy, cheap, good for starting engines |
| Li-ion, NMC or NCA cathode | 3.6 to 3.7 V | High energy, used in cars and phones |
| Li-ion, iron phosphate (LFP) | 3.2 V | Longer life, no cobalt, a little less energy |

A common 21700 cell holds about 5 Ah at 3.6 V, so about 18 Wh in roughly 70 g, which is around 250 Wh/kg. Petrol holds about 12,000 Wh/kg of chemical energy, which is why battery cars are heavy.

**How cells fail.** A solid layer (the SEI) slowly grows on the anode and eats lithium. Fast charging can plate metallic lithium that can form spikes and cause short circuits. Cathodes crack with repeated expansion. Heat speeds all of these up, and a short circuit can start thermal runaway.

**Where AI meets it.** Machine learning is used on batteries in two real ways. First, to predict health: Severson and colleagues (2019) showed that features from the first 100 charge cycles of lithium iron phosphate cells could predict how many cycles each cell would last. Second, to search: Attia and colleagues (2020) used Bayesian optimisation to pick fast-charging schedules, cutting the number of experiments needed ([[bayes-opt]]). Searching for new electrode and electrolyte materials with learned models is a growing use of [[materials-discovery]] and [[ai-for-science]]. The link is practical, not deep: AI here is a tool for experiments, not an explanation of the chemistry.

?? What does the Nernst equation describe?
- How heavy a battery is.
- *How a cell's voltage changes as the concentrations of the reacting chemicals change.
- How fast a phone charges.
- The colour of the electrolyte.
>> It adds a correction term depending on the reaction quotient, which is why voltage sags as reactants are used.

## 5
**Where it came from.** Volta's pile (1800) was followed by the Daniell cell (1836), lead-acid (Planté, 1859) and the lithium-ion cell. Whittingham showed in the 1970s that lithium could slot into titanium disulphide; Goodenough found in 1980 that lithium cobalt oxide gave a much higher voltage; Yoshino built the first practical cell in 1985 using a carbon anode. Sony sold the first lithium-ion cell in 1991.

**Open problems in the field.**

- **Solid-state batteries** replace the liquid electrolyte with a solid, aiming for more energy and less fire risk. Getting lithium ions to move through a solid, and keeping the interfaces from cracking, is hard.
- **Cheaper elements.** Sodium-ion cells avoid lithium; lithium-sulphur promises high energy per kilogram but loses sulphur compounds into the electrolyte.
- **Ageing.** Why identical cells from the same factory die at very different times is still partly a mystery.
- **Recycling** at scale, and mining with less damage.

**In its meeting with AI.** Severson and colleagues (2019) showed lifetime could be predicted from early data, which could cut testing from months to days. Attia and colleagues (2020) closed the loop, letting an algorithm choose the next charging test. Both depend on carefully collected data, and a model trained on one cell design may not carry over to another. Whether learned models can find truly new battery materials, and not just rank known ones, is still being tested.

Open: a battery that is cheap, safe, light, long-lived and fast to charge all at once.

?? What did Attia and colleagues (2020) use machine learning for?
- Designing the case.
- *Choosing which fast-charging schedules to test next, so good ones were found with fewer experiments.
- Predicting the weather.
- Mining lithium.
>> They used Bayesian optimisation in a loop with real tests, saving time compared with trying every schedule.

@@ isotopes
say: Atoms of one element all have the same number of protons, but can have different numbers of neutrons, so some are heavier than others and behave differently inside the nucleus.
mixup: Isotopes of one element are chemically almost identical, so you cannot tell them apart by chemistry. It is the mass, and what the nucleus does, that differs. And "isotope" does not mean "radioactive": many isotopes are completely stable.
real: J. J. Thomson's positive-ray experiments had already hinted at two kinds of neon. Starting in 1919, Francis Aston at Cambridge built a mass spectrograph and showed clearly that neon is a mixture of two kinds of atom, with masses close to 20 and 22. Frederick Soddy had coined the word "isotope" in 1913 for chemically identical atoms with different masses. Aston won the 1922 Nobel Prize in Chemistry for identifying isotopes in many elements.

## 1
Picture the same person twice: once standing normally, once wearing a rucksack. It is clearly the same person, the same face and the same name. But one weighs more.

Atoms are like that. What makes an atom a certain element, carbon rather than oxygen, is the number of **protons** in its centre. Carbon always has six. But the nucleus also holds **neutrons**, which add weight and no charge. Most carbon atoms have six neutrons. A few have seven, and a very few have eight.

These versions are called **isotopes**. They are the same element, and they look almost the same to chemistry, but they weigh differently. That small difference turns out to be very useful for dating rocks and looking inside the body.

?? What makes two atoms isotopes of the same element?
- They have the same mass.
- *They have the same number of protons but different numbers of neutrons.
- They have the same number of neutrons.
- They are both radioactive.
>> Protons decide the element; neutrons only change the mass.

## 2
An **isotope** is a version of an element with a particular number of neutrons. Three numbers describe an atom ([[atoms-structure]]):

- **Atomic number** $Z$: protons. This sets the element.
- **Neutron number** $N$.
- **Mass number** $A = Z + N$: the total count of protons and neutrons.

We write carbon-12 or $^{12}\mathrm{C}$ (6 protons, 6 neutrons), carbon-13 and carbon-14 (6 protons, 8 neutrons).

**Why they behave the same in chemistry.** Chemistry is run by the electrons, and the number of electrons in a neutral atom equals the number of protons ([[electron-shells]]). Neutrons add no charge, so the chemistry barely changes. Heavier isotopes react a tiny bit more slowly, which is a useful signal in climate science.

**Why they differ in the nucleus.** Some mixes of protons and neutrons are stable and others are not. Too many or too few neutrons and the nucleus is unstable and will eventually decay ([[radioactivity]]). Which mixes are stable depends on the forces inside ([[nuclear-forces]]).

**Where you meet them.** Doctors use isotopes as tracers in scans. Geologists use them to date rocks and fossils ([[deep-time]]). Power stations use uranium-235, an isotope that splits easily. Heavy water contains hydrogen-2, called deuterium.

**What it is not.** Isotopes are not different elements and not ions. An ion has gained or lost electrons; an isotope has a different number of neutrons.

**How to think about it.** Protons are the identity card and neutrons are the weight. Chemistry reads the identity card, nuclear physics reads the weight and balance.

?? Why do isotopes of one element behave almost the same in chemical reactions?
- Because they have the same number of neutrons.
- *Because chemistry depends on the electrons, and the number of electrons is set by the protons.
- Because their nuclei are the same size.
- Because they are never radioactive.
>> Neutrons carry no charge, so they hardly affect how atoms bond.

## 3
**Working out an element's average mass.** Chlorine has two common isotopes:

| Isotope | Mass (u) | Share of natural chlorine |
|---|---|---|
| chlorine-35 | 34.969 | 75.77% |
| chlorine-37 | 36.966 | 24.23% |

The average mass is the mix weighted by how common each is:

$$0.7577 \times 34.969 + 0.2423 \times 36.966 \approx 26.50 + 8.96 = 35.45\ \mathrm{u}$$

That explains why the periodic table lists chlorine as 35.45 and not a whole number. No single chlorine atom weighs 35.45. It is an average over a bag of atoms.

**Counting particles.** How many protons, neutrons and electrons in a neutral atom of uranium-238 (uranium has $Z = 92$)? Protons 92, electrons 92, neutrons $238 - 92 = 146$.

**How we tell them apart: the mass spectrometer.** Turn atoms into ions, accelerate them to the same energy, then bend them with a magnetic field. For the same energy, heavier ions bend less. Aston's neon showed two spots on a detector, one for neon-20 (about 90% of neon) and one for neon-22 (about 10%).

**Why they are useful as tracers.** Technetium-99m, made in hospitals, gives off gamma rays and has a half-life of about 6 hours, so a scan can be done and the tracer is mostly gone by the next day. Carbon-14 is formed in the upper atmosphere and slowly decays, which gives a clock for once-living material.

?? In the chlorine example, why is the periodic table value 35.45 rather than a whole number?
- Because chlorine has fractional protons.
- *Because it is the average of two isotopes, 35 and 37, weighted by how common each is.
- Because neutrons weigh less than protons.
- Because of a measurement mistake.
>> No single atom weighs 35.45 u; it is an average over the natural mixture.

## 4
**The chart of nuclides.** Plot every known nucleus with neutrons on one axis and protons on the other. Stable nuclei form a thin band, the valley of stability. For light elements the band follows $N \approx Z$. For heavy ones, it curves towards more neutrons, because the protons repel each other and extra neutrons add the attractive force without more repulsion ([[nuclear-forces]]). About 250 isotopes are stable; over 3,000 nuclides have been made or seen.

**Magic numbers.** Nuclei with 2, 8, 20, 28, 50, 82 or 126 protons or neutrons are unusually stable, like filled electron shells. Lead-208 is "doubly magic" (82 protons, 126 neutrons).

**Isotope ratios as evidence.** Small differences in the ratio of heavy to light isotopes carry information.

- **Oxygen-18 to oxygen-16** in ice cores and shells reflects past temperature, because lighter water evaporates a little more easily.
- **Carbon-13 to carbon-12** separates plants that use different kinds of photosynthesis, and traces what animals ate.
- **Uranium-lead and other decay pairs** date rocks: the ratio of parent to daughter isotope is a clock ([[radioactivity]]).

**Practical points.** Isotope ratio mass spectrometers measure ratios to a precision of tens of parts per million. Enrichment of uranium from 0.7% uranium-235 to 3 to 5% for reactor fuel exploits the tiny mass difference using gas centrifuges. Medical isotopes are made in reactors or cyclotrons. Because isotope differences are tiny, contamination and calibration against standards dominate the error ([[measurement-error]]).

**Where AI meets it.** The link is loose. Learned models are used to help analyse mass spectra and to fit nuclear mass models, but the idea of isotopes itself is not about AI.

?? Why do heavy stable nuclei have more neutrons than protons?
- Neutrons are lighter than protons.
- *Extra neutrons add attraction without adding the electric repulsion between protons.
- Heavy nuclei have no protons.
- Neutrons have a negative charge.
>> The short-range attraction works between all nucleons, while only protons repel each other with a long reach.

## 5
**What is known.** About 3,300 nuclides have been observed. Erler and colleagues (2012) used several theoretical models of the nucleus to estimate that around 7,000 bound nuclei could exist with up to 120 protons. The boundaries of what can exist, called the drip lines, are known only for the lightest elements.

**Open problems in the field.**

- **Where the neutron drip line lies** for heavier elements, which also matters for how stars make heavy elements in violent events.
- **Halo nuclei.** Tanihata and colleagues (1985) found that lithium-11 is far larger than expected, because two neutrons orbit far outside a compact core.
- **Strange cases.** Oxygen-28, expected to be especially stable, was observed in 2023 by Kondo and colleagues, and found to be unbound: it fell apart almost at once. Magic numbers are not fixed everywhere; they shift in neutron-rich nuclei.
- **The island of stability.** Whether superheavy nuclei near certain proton and neutron numbers last long enough to be useful remains unsettled.

**Isotopes as tools.** Mass spectrometry of isotopes in ice, shells and stalagmites keeps extending climate records. Accelerator mass spectrometry counts rare atoms such as carbon-14 directly, needing far less material than counting decays.

Open: the full map of the nuclear landscape, and a theory that predicts it from the forces between nucleons.

?? What did Aston's 1919 experiment show about neon?
- That neon has no neutrons.
- *That neon is a mixture of atoms with masses near 20 and 22, so elements can have isotopes.
- That neon is radioactive.
- That neon is two different elements.
>> Two separate spots on the detector meant two different masses for the same element.

@@ atomic-models
say: Each model of the atom was replaced when an experiment gave a result it could not explain: plum pudding, then the nuclear atom, then Bohr's levels, then quantum mechanics.
mixup: Old models were not stupid or "wrong" in the sense of useless. Each explained the evidence of its day. Textbooks still use Bohr's model because it is simple and gives right answers for hydrogen, even though the real picture is quantum. Science replaces models when new data demands it.
real: In 1909 Hans Geiger and Ernest Marsden, working in Ernest Rutherford's laboratory in Manchester, fired alpha particles at thin gold foil. Nearly all went almost straight through, but about 1 in 8,000 bounced back at large angles. Rutherford later said it was as surprising as firing a large shell at tissue paper and seeing it come back. In 1911 he explained it with a tiny, dense, charged nucleus.

## 1
How would you find out what is inside a locked box without opening it? You could throw small balls at it and listen to how they bounce.

That is how scientists learned about the atom. No one can see one, so they fired tiny particles at atoms and watched where they went. If the atom were a soft, spread-out blob, the particles should sail through. But a few bounced straight back. Something small and hard was in the middle.

Each time a new experiment gave a surprise, the picture changed: a pudding with raisins, then a tiny sun with planets, then something stranger, where electrons are more like clouds of chance. Each picture is a **model**: a simplified story that predicts what you will see, kept until an experiment disagrees with it.

?? Why did the atom model change over time?
- Scientists got bored of old models.
- *New experiments gave results the old model could not explain.
- Atoms themselves changed.
- Models are chosen by vote.
>> A model stays until evidence contradicts it.

## 2
**Four stages, each forced by evidence** ([[atoms-structure]], [[models-in-physics]]):

1. **Plum pudding (Thomson, 1904).** After J. J. Thomson found the electron in 1897, he proposed a ball of positive charge with electrons dotted in it.
2. **Nuclear atom (Rutherford, 1911).** Alpha particles sometimes bounced back, so the positive charge and nearly all the mass sit in a tiny nucleus, with electrons around it.
3. **Bohr model (1913).** Rutherford's atom should not be stable, since orbiting charges give off light and spiral in. Bohr said electrons only occupy certain orbits with fixed energies. Light is given off when an electron jumps between them, which matched the exact colours in hydrogen's spectrum ([[atomic-energy-levels]]).
4. **Quantum model (1920s).** Schrödinger, Heisenberg and others replaced orbits with a wave function giving the odds of finding an electron in a region, called an orbital ([[quantum-wavefunction]]). Later experiments discovered the neutron (Chadwick, 1932).

**Where you meet it.** In every chemistry course. It is also a standard example of how a model gets replaced.

**What it is not.** The atom is not a tiny solar system. Electrons do not move in neat paths.

**How to think about it.** A model is a tool with a range where it works. Bohr's is excellent for hydrogen's colours and poor for helium. The quantum model works for all of these, but is harder to picture and to calculate.

?? What result led Rutherford to the nuclear model?
- Alpha particles were absorbed by gold.
- *A few alpha particles bounced back at large angles from thin gold foil.
- The electron was discovered.
- Atoms gave out light of many colours.
>> Only a small, dense, charged centre could turn a heavy fast particle round.

## 3
**Rutherford: how small is the nucleus?** An alpha particle of 5 MeV heads straight at a gold nucleus (79 protons) and stops when all its energy has become electric potential energy. The distance of closest approach $d$ satisfies

$$E = \frac{k\, q_1 q_2}{d} \quad\Rightarrow\quad d = \frac{1.44\ \mathrm{MeV\,fm} \times 2 \times 79}{5\ \mathrm{MeV}} \approx 45\ \mathrm{fm}$$

So the nucleus must be smaller than about 45 femtometres (1 fm is $10^{-15}$ m). The atom is about $10^5$ fm across, so the nucleus takes up around one part in ten billion of its volume at most. Gold nuclei turned out to have a radius of about 7 fm, even smaller.

**Bohr: predicting a colour.** For hydrogen, Bohr's levels are $E_n = -13.6\ \mathrm{eV} / n^2$. An electron dropping from level 3 to level 2 gives out the energy difference:

$$\Delta E = 13.6 \left(\frac14 - \frac19\right) \approx 1.89\ \mathrm{eV}$$

A photon's wavelength is $1240\ \mathrm{eV\,nm} / E$, so $\lambda = 1240 / 1.89 \approx 656$ nm: red. That matches the bright red line seen in hydrogen's light, the Balmer H-alpha line. The model predicted a number, and the number came out right.

**Where Bohr fails.** It gets hydrogen's levels right but not helium's, and it cannot say why some lines are brighter than others, or why only certain jumps are allowed.

?? What wavelength does Bohr's model predict for hydrogen's jump from level 3 to level 2?
- About 65.6 nm.
- *About 656 nm, red light.
- About 6,560 nm.
- No light is given out.
>> 13.6 × (1/4 − 1/9) ≈ 1.89 eV, and 1240 / 1.89 ≈ 656 nm.

## 4
**Why Bohr's model had to go.** Heisenberg's uncertainty principle rules out an electron having a definite position and momentum at once, so a path like an orbit makes no sense. The Schrödinger equation for hydrogen,

$$-\frac{\hbar^2}{2m}\nabla^2 \psi + V(r)\,\psi = E\psi, \qquad V(r) = -\frac{e^2}{4\pi\varepsilon_0 r}$$

gives the same energy levels as Bohr's, $-13.6/n^2$ eV, but also the shapes of the orbitals, three quantum numbers, and a fourth, spin ([[spin-quantum]]). With the exclusion principle, it explains the periodic table ([[exclusion]]).

**Further refinements.** Dirac's equation (1928) added relativity and predicted spin and antimatter. The Lamb shift (1947), a tiny difference between two levels that Dirac's theory said were equal, led to quantum electrodynamics. The atom is now described by the Standard Model, with the nucleus made of quarks ([[particles-standard]]).

**Solving real atoms is hard.** Only hydrogen-like atoms can be solved exactly. For others, chemists use approximations such as Hartree-Fock and density functional theory ([[quantum-chemistry]]).

**Where AI meets it.** Neural networks have become a new kind of model for atoms. FermiNet (Pfau and colleagues, 2020) uses a neural network as the trial wave function for atoms and small molecules and trains it to minimise the energy, with the antisymmetry that electrons need built in. It reached high accuracy on small systems, but the cost grows quickly with size. This is a tool for calculating, not a new picture of the atom.

?? Why can the quantum model not keep Bohr's idea of electrons on definite orbits?
- Electrons are too heavy.
- *The uncertainty principle means an electron cannot have both a definite position and momentum, so there are no paths, only odds.
- Orbits are too small to see.
- Electrons do not exist.
>> A definite orbit would need exact position and momentum together.

## 5
**The pattern in history.** Each step was forced by data: electrons (Thomson, 1897), scattering (Geiger and Marsden, 1909), spectral lines (Balmer, Rydberg, Bohr), electron diffraction (Davisson and Germer, 1927). Philosophers of science argue about what this shows. Some say models get closer to the truth; others say we only get models that work better, and what the atom "is" stays open.

**Open problems in the field.**

- **The size of the proton.** Pohl and colleagues (2010) measured it using muonic hydrogen, where a muon replaces the electron, and found a radius about 4% smaller than earlier values from ordinary hydrogen. This became known as the proton radius puzzle. Later measurements have mostly agreed with the smaller value, though the story is still being checked.
- **Precision tests.** Hydrogen's levels are measured so exactly that they test quantum electrodynamics at the level of parts per trillion, and any gap could point to new physics.
- **Inside the nucleus.** Which forces, and how nucleons arrange, is still being worked out ([[nuclear-forces]]).

**In its meeting with AI.** Neural wave functions such as FermiNet (2020) and PauliNet (Hermann and colleagues, 2020) showed that learned models can solve the many-electron problem for small molecules to high accuracy. Whether they will scale to large molecules and solids is open ([[quantum-chemistry]], [[ai-for-science]]).

Open: whether the quantum picture is the last word, and how to compute many-electron systems cheaply and exactly.

?? What did the proton radius puzzle (Pohl and colleagues, 2010) concern?
- Whether protons exist.
- *A measurement using muonic hydrogen that gave a smaller proton radius than earlier ordinary hydrogen results.
- Whether protons have charge.
- How many protons are in gold.
>> The mismatch suggested a mistake or new physics, and later work has mostly favoured the smaller value.

@@ radioactivity
say: Each unstable nucleus decays at a random moment, but a large group decays in a very regular way: the time for half of them to go, the half-life, is fixed for each kind.
mixup: Two half-lives do not mean everything is gone. After one half-life half remain, after two a quarter, after three an eighth. Half-life also does not say that an individual atom "ages": an old atom is just as likely to decay in the next second as a new one.
real: In 1949 Willard Libby and colleagues at the University of Chicago showed that carbon-14 dating works by testing it on samples of known age, including wood from ancient Egyptian tombs. The method uses the fact that living things take in carbon-14 from the air, and once they die, it decays with a half-life of about 5,730 years. Libby was awarded the 1960 Nobel Prize in Chemistry.

## 1
Imagine a huge crowd of people, each holding a coin. Every minute, everyone flips. Anyone who gets heads sits down for good. You cannot say who will sit down next. But you can say that about half the crowd will sit down in the first round, then half of those left, and so on.

Unstable atoms are like that. Each nucleus has some chance to break apart in the next moment, and nothing can tell you when. Yet with billions of them, the group decays in a smooth and predictable way. The time for half of them to go is called the **half-life**.

Different kinds of atom have very different half-lives: less than a second for some, billions of years for others. That is why some give off a lot of radiation briefly, while others give a little for a very long time.

?? If you cannot predict when one atom decays, how can you predict a big group?
- You cannot.
- *With a huge number of atoms, the random chances average out into a steady, predictable pattern.
- Atoms agree on a time.
- Bigger groups decay faster.
>> Chance is unpredictable for one, but regular for many, as with coin flips.

## 2
**Radioactive decay** is when an unstable nucleus changes into a different one by giving off radiation. It happens at random, and it is not changed by heat, pressure or chemistry ([[nuclear-forces]]).

**Half-life** is the time for half of a large sample of one isotope to decay ([[isotopes]]). It is the same for any starting amount and at any time.

Three common kinds of radiation:

- **Alpha**: a helium nucleus; stopped by paper.
- **Beta**: a fast electron (or positron); stopped by thin metal.
- **Gamma**: high-energy light; reduced by thick lead or concrete.

**Where you meet it.** Carbon dating, medical tracers, smoke alarms, and the planning of how long nuclear waste must be stored ([[deep-time]]). Natural radioactivity inside the Earth keeps it warm.

**What it is not.** It does not mean "dangerous" automatically. Bananas are very slightly radioactive. What matters is the dose, the type and the time.

**How to think about it.** Decay is a chance process with no memory ([[probability]]). Each atom, whatever its age, has the same chance per second. A fixed chance per unit time gives the same fraction lost in each equal time, which is exponential decay ([[exp-log]]). The half-life is just a convenient way to quote that fraction.

?? A sample has a half-life of 10 days. How much is left after 30 days?
- None.
- *One eighth.
- One half.
- One third.
>> Three half-lives: $(1/2)^3 = 1/8$.

## 3
**1,000 atoms, half-life of 10 minutes.**

| Time (min) | Half-lives | Atoms left (about) |
|---|---|---|
| 0 | 0 | 1000 |
| 10 | 1 | 500 |
| 20 | 2 | 250 |
| 30 | 3 | 125 |
| 40 | 4 | 62 |

In a real run, these numbers would wobble a little around the pattern, because each decay is random. With 10 atoms, it would wobble much more.

**The general formula.** Fraction left $= (1/2)^{t/T}$, where $T$ is the half-life.

**Carbon dating by hand.** A piece of wood has 20% of the carbon-14 that a living tree would have. $T = 5{,}730$ years.

$$0.20 = (1/2)^{t/5730} \;\Rightarrow\; \frac{t}{5730} = \frac{\ln(1/0.20)}{\ln 2} = \frac{1.609}{0.693} \approx 2.32$$

$$t \approx 2.32 \times 5730 \approx 13{,}300 \text{ years}$$

**Why one atom has no "age".** Say an atom has survived for 10 half-lives. Its chance of decaying in the next half-life is still one half. Survival does not make it more or less likely to go, which is what separates decay from, say, the ageing of an animal.

?? A sample has 20% of its original carbon-14. About how old is it?
- 5,730 years.
- *About 13,300 years.
- About 2,300 years.
- About 20,000 years.
>> Fraction 0.2 is about 2.32 half-lives, and 2.32 × 5,730 is about 13,300.

## 4
**The law.** If each nucleus has a decay chance $\lambda$ per second, then

$$\frac{dN}{dt} = -\lambda N \;\Rightarrow\; N(t) = N_0 e^{-\lambda t}, \qquad T_{1/2} = \frac{\ln 2}{\lambda}, \qquad \tau = \frac{1}{\lambda} = 1.44\,T_{1/2}$$

Here $\tau$ is the mean lifetime. **Activity** $A = \lambda N$ is decays per second, measured in becquerels (1 Bq is one decay per second).

```python
import numpy as np
rng = np.random.default_rng(0)
N, half_life = 1000, 10                    # in minutes
p = 1 - 0.5 ** (1 / half_life)             # chance an atom decays in one minute
left = [N]
for minute in range(40):
    N -= rng.binomial(N, p)                # each atom flips its own coin
    left.append(N)
print(left[::10])                          # close to 1000, 500, 250, 125, 62
```

**Counting noise.** Decays follow Poisson statistics ([[probability]]). If you count $N$ events, the uncertainty is about $\sqrt{N}$. With 100 counts you know the rate to about 10%; with 10,000, to about 1%. That is why old samples, with few decays, need long counting times, or counting atoms directly with accelerator mass spectrometry ([[measurement-error]]).

**Chains and balance.** A parent that decays into a radioactive daughter creates a chain, as in uranium-238 down to lead-206. If the parent is long-lived, the daughter reaches "secular equilibrium" where its activity equals the parent's.

**Calibrating carbon dates.** Atmospheric carbon-14 has varied over time, so raw ages are corrected using tree rings, corals and cave deposits. The IntCal20 curve (Reimer and colleagues, 2020) is the current standard. Living tissue gives about 14 decays per minute per gram of carbon.

**Choosing a clock.** Carbon-14 reaches back around 50,000 years. Uranium-lead (half-life of billions of years) dates rocks and the Earth ([[deep-time]]). Potassium-argon and others cover the middle.

?? Why is a dating sample with few decays a problem?
- The atoms are too heavy.
- *Counting few random events gives a large relative uncertainty, about $1/\sqrt{N}$.
- It has no half-life.
- Decay stops.
>> Random counts scatter by about the square root of their number.

## 5
**Open problems in the field.**

- **Rare decays.** The XENON collaboration (2019) reported seeing the double electron capture of xenon-124, with a half-life near $10^{22}$ years, around a trillion times the age of the universe, the slowest process ever measured directly.
- **Neutrinoless double beta decay**, if it exists, would show that neutrinos are their own antiparticles and that lepton number is not conserved. Experiments such as KamLAND-Zen have set limits only so far.
- **Proton decay**, predicted by some grand unified theories, has never been seen. Searches such as Super-Kamiokande give lower limits on the proton's lifetime above $10^{34}$ years for some modes.

**A contested claim.** Jenkins and Fischbach (2008) suggested decay rates might vary slightly with the seasons, perhaps because of the Sun. Careful follow-up experiments have not confirmed it, and most physicists believe decay rates are constant. It is a reminder that "constant" is itself something we check.

**In its meeting with other ideas.** Decay is the cleanest physical example of exponential change and of order arising from chance, the same mathematics as a bank balance with interest or a drug leaving the blood ([[exp-log]]).

Open: whether decay rates are ever affected by outside conditions, whether the proton decays, and what the nature of the neutrino is.

?? What did later experiments conclude about the claim of seasonal changes in decay rates?
- It was proven true.
- *It was not confirmed, and most physicists believe decay rates are constant.
- It was true only for carbon.
- It was never tested.
>> Careful follow-up work did not reproduce the effect.

@@ nuclear-forces
say: Inside a nucleus, a very strong force that reaches only a few femtometres beats the electric push between protons, and a weak force lets one kind of particle change into another.
mixup: The "weak" force is not weak in the sense of being feeble in a nucleus. It is weak because it acts very rarely and only over tiny distances, which is why beta decay takes so long. And the strong force is not the electric force made stronger; it is a different force that acts on quarks and gluons, not on electric charge.
real: In 1935 the Japanese physicist Hideki Yukawa proposed that the force between protons and neutrons is carried by a new particle, and from the short range of the force he estimated its mass at a couple of hundred times that of the electron. A particle of about the right mass, the pion, was found in cosmic-ray tracks in 1947 by Powell, Lattes and Occhialini. Yukawa won the 1949 Nobel Prize in Physics.

## 1
Take a bag of magnets that all push each other away. Squeeze them into a ball and they will fly apart. Yet a nucleus holds dozens of protons, all with the same electric charge, packed together in a space far smaller than a speck of dust.

So there must be something stronger gluing them. It is a force that does nothing at a distance, but when particles are almost touching, it grips so hard that it beats the electric push. Think of Velcro: no pull across a room, a firm hold when pressed together.

This is the **strong force**. A second force, the **weak force**, is quite different: it does not hold things together, but allows a particle to change type, as when a neutron turns into a proton. Both only work at tiny distances, no bigger than a nucleus.

?? What stops a nucleus full of positive charges from flying apart?
- Gravity.
- *A much stronger attraction that acts only at very short range.
- The electrons around it.
- Magnetism.
>> Within a few femtometres the strong force beats the electric repulsion.

## 2
There are four known forces ([[particles-standard]]). Two reach across space: gravity and electromagnetism. Two act only inside the nucleus.

- **Strong force.** Acts between quarks, which are inside protons and neutrons. The leftover pull between whole protons and neutrons is what we call the nuclear force. It is attractive at about 1 to 2 fm and turns strongly repulsive closer in, which keeps nuclei from collapsing. It also does not care whether a nucleon is a proton or a neutron.
- **Weak force.** Changes the type of a quark, for example turning a neutron into a proton, an electron and an antineutrino. That is beta decay ([[radioactivity]]).

**Why the nucleus holds together.** Protons push apart electrically ([[electric-fields]]), but each nucleon feels the strong pull of only its nearest neighbours. In big nuclei the electric push, which reaches across the whole nucleus, grows faster than the short-range pull, so very heavy nuclei are fragile. Neutrons add pull without adding push, so heavy nuclei have extra neutrons ([[isotopes]]).

**Where you meet it.** Nuclear power, the Sun's shining and radioactive decay all come from these two forces ([[fission-fusion]]).

**What it is not.** Neither is a separate "nuclear glue" apart from the four forces; both are part of the same theory of particles.

**How to think about it.** Range is the key. A force with a short reach only matters when particles are very close, and a nucleus is the one place where they are.

?? Why do large nuclei need extra neutrons?
- Neutrons are lighter.
- *Neutrons add attraction without adding electric repulsion.
- Neutrons are charged.
- Neutrons cancel gravity.
>> Neutrons feel the strong force but not the electric push, so they dilute the repulsion.

## 3
**How big is the electric push?** Two protons 1 fm apart have electric potential energy

$$U = \frac{1.44\ \mathrm{MeV\,fm}}{1\ \mathrm{fm}} = 1.44\ \mathrm{MeV}.$$

Nuclear binding is about 8 MeV per nucleon, so the strong attraction clearly wins at that range. At 2 fm, $U$ halves to 0.72 MeV.

**Gravity is hopeless.** For two protons, gravity is about $10^{-36}$ times the electric force. It cannot hold a nucleus together.

**Adding it up for uranium-238.** The electric repulsion energy of the whole nucleus is about $0.71\,Z^2/A^{1/3}$ MeV $= 0.71 \times 92^2 / 238^{1/3} \approx 970$ MeV. The total binding energy is about $7.6 \times 238 \approx 1{,}800$ MeV. So the electric repulsion takes a large share of the strong attraction: about 970 MeV is paid to it, against a net binding of about 1,800 MeV. A little more charge and the nucleus is ready to split ([[fission-fusion]]).

**Yukawa's range estimate.** A force carried by a particle of mass $m$ reaches about $\hbar c / (mc^2)$. For the pion, $mc^2 \approx 140$ MeV, so range $\approx 197\ \mathrm{MeV\,fm} / 140\ \mathrm{MeV} \approx 1.4$ fm. That matches the observed reach.

**The weak force's range.** The W boson has $mc^2 \approx 80{,}400$ MeV, so range $\approx 197/80{,}400 \approx 0.0025$ fm, several hundred times smaller than a proton. That is why weak events are so rare, and why beta decay can take minutes to billions of years.

?? Why is the weak force's range so much shorter than the nuclear force's?
- Because it is carried by massless particles.
- *Because its carriers, the W and Z, are very heavy, and a heavier carrier means a shorter range.
- Because it only acts on electrons.
- Because it is switched off in nuclei.
>> Range is about $\hbar c / mc^2$, so an 80 GeV carrier reaches about 0.0025 fm.

## 4
**Quantum chromodynamics (QCD)** is the theory of the strong force. Quarks carry a "colour" charge of three kinds, and the carriers are gluons, which themselves carry colour and so attract each other. This leads to two odd features.

- **Confinement.** The force between quarks does not weaken with distance, so pulling one out of a proton makes a new quark-antiquark pair instead. Single quarks are never seen.
- **Asymptotic freedom** (Gross, Wilczek and Politzer, 1973). At very short distances, quarks act almost freely.

Most of a proton's mass, about 99%, is not the quarks' own mass but the energy of the gluon field and the quarks' motion. The nuclear force between nucleons is a leftover of this colour force, like van der Waals forces between neutral atoms.

**The weak force** is part of the electroweak theory (Glashow, Weinberg and Salam). It violates parity: Wu and colleagues (1957) found that beta decay of cobalt-60 prefers one direction, so nature distinguishes left from right. A neutron decays in about 880 seconds.

**Calculating.** The equations of QCD cannot be solved by hand at nuclear energies. Lattice QCD puts quarks and gluons on a grid in space and time and uses [[monte-carlo]] sampling. Nuclear physicists also use effective theories built on pions and nucleons.

**Where AI meets it.** Generative models are being used to speed up lattice QCD. Albergo, Kanwar and Shanahan (2019) trained a normalising flow to propose configurations of a simple field theory on a lattice, and Metropolis-style checks keep the answers exact. It has been shown for small toy theories; scaling to full QCD is still being worked on ([[sampling]]). The tie is real but narrow: AI is a faster sampler here, not a new account of the force.

?? Why can a single quark not be pulled out of a proton?
- Quarks are too small to pull.
- *The force does not weaken with distance, so the energy produces new quark pairs before the quark escapes.
- Protons contain no quarks.
- The weak force holds them in.
>> This is confinement: only colour-neutral combinations are seen.

## 5
**Open problems in the field.**

- **Confinement and the mass gap.** Proving mathematically that quantum Yang-Mills theory, the mathematics behind QCD, exists and has a mass gap is one of the Clay Mathematics Institute's Millennium Prize problems, and it is closely tied to confinement.
- **The neutron lifetime puzzle.** Experiments that count neutrons decaying in a beam give about 888 seconds, while "bottle" experiments that trap ultracold neutrons give about 878 seconds. The gap is larger than the stated errors, and whether it is a measurement problem or new physics is not settled.
- **Nuclear forces from first principles.** Chiral effective theories (Weinberg, 1990, and later work) describe nucleon forces well, but computing heavy nuclei from them is difficult.
- **The proton's spin.** Experiments in the 1980s found that quark spins carry only a part of it, and how gluons and orbital motion supply the rest is still being measured.

**In its meeting with AI.** Lattice QCD is among the largest users of supercomputers, and flow-based sampling (Albergo, Kanwar and Shanahan, 2019) aims to cut the cost. Success so far is limited to small systems, and efficiency gains for realistic four-dimensional QCD remain to be shown.

Open: why the neutron lifetime measurements disagree, and how the properties of nuclei come out of QCD.

?? What is the neutron lifetime puzzle?
- Neutrons never decay.
- *Beam and bottle experiments give lifetimes that differ by about 10 seconds, more than the errors allow.
- Neutrons live for exactly one second.
- Protons decay faster than neutrons.
>> The two methods measure slightly different things, and the discrepancy is not explained.

@@ fission-fusion
say: Splitting very heavy nuclei or joining very light ones makes tighter-bound nuclei, and the extra binding energy comes out as heat and radiation.
mixup: Fission and fusion are not two names for one process. Fission splits big nuclei such as uranium; fusion joins small ones such as hydrogen. Both end up near iron on the binding-energy curve, which is why neither releases energy from iron itself. And the energy does not come from nowhere: a little mass is turned into energy.
real: In December 1938 Otto Hahn and Fritz Strassmann in Berlin found barium after bombarding uranium with neutrons, which they could not explain. Their former colleague Lise Meitner, in exile in Sweden, worked out with her nephew Otto Frisch in the weeks that followed that the uranium nucleus had split in two, releasing about 200 million electron-volts. Frisch borrowed the word "fission" from biology. Hahn alone was awarded the 1944 Nobel Prize in Chemistry.

## 1
Imagine rolling a ball down a valley. Where it ends up depends on the shape. For atoms, the valley has iron at the bottom. Atoms that are lighter or heavier than iron are higher up the sides.

A very heavy atom, like uranium, can roll downhill by splitting into two middle-sized pieces. Two very light atoms, like hydrogen, can roll downhill by joining into a bigger one. Either way, the pieces end up more tightly bound, and the difference is released as heat and light.

Splitting is **fission**, used in nuclear power stations. Joining is **fusion**, which is how the Sun and the stars shine. Fusion energy per kilogram is even larger than fission.

?? Why can both splitting big atoms and joining small ones release energy?
- Because energy is created from nothing.
- *Because either way, the products are more tightly bound than the starting nuclei.
- Because heat causes both.
- Because neutrons are used up.
>> Both moves go towards iron, the most tightly bound region.

## 2
**Binding energy** is the energy needed to pull a nucleus apart into its protons and neutrons. A nucleus with more binding energy per nucleon is more stable ([[nuclear-forces]]).

Plot binding energy per nucleon against the number of nucleons and you get a curve that rises steeply for light nuclei, peaks near iron-56 and nickel-62 (about 8.8 MeV), then falls slowly for heavier ones (uranium-235: about 7.6 MeV).

- **Fission**: a heavy nucleus splits into two medium ones, each more tightly bound per nucleon. Neutrons are released, which can split further nuclei and make a chain reaction.
- **Fusion**: light nuclei join. The two repel each other electrically, so they must be moving very fast, which means very high temperature.

**Where does the energy come from?** The products weigh slightly less than the starting nuclei. The missing mass $\Delta m$ is released as energy, $E = \Delta m\, c^2$ ([[conservation-of-energy]]).

**Where you meet it.** Fission powers nuclear stations. Fusion powers the Sun and other stars ([[stellar-life]], [[stars-galaxies]]).

**What it is not.** A nuclear power station is not a bomb: reactors use a slow, controlled chain reaction with fuel that is only a few percent uranium-235.

**How to think about it.** Think of the curve as a hill with a valley. Anything on the slopes can slide towards the valley, and the drop in height is the energy you get.

?? Why does iron release no energy by fission or fusion?
- It is not radioactive.
- *It sits at the peak of binding energy per nucleon, so moving either way makes the nuclei less tightly bound.
- It has too many neutrons.
- It is too light.
>> Iron-56 and nickel-62 are the most tightly bound, the bottom of the energy valley.

## 3
**Fusion of deuterium and tritium.**

$$^2\mathrm{H} + {}^3\mathrm{H} \to {}^4\mathrm{He} + n$$

Masses in atomic mass units (u):

- Before: $2.014102 + 3.016049 = 5.030151$.
- After: $4.002603 + 1.008665 = 5.011268$.
- Missing mass: $0.018883$ u.

One u is worth 931.5 MeV, so the energy released is $0.018883 \times 931.5 \approx 17.6$ MeV per fusion.

**Fission of uranium-235.** Each nucleon in uranium is bound at about 7.6 MeV, and in the two medium fragments at about 8.5 MeV. The gain is about 0.9 MeV for each of 236 nucleons: roughly 200 MeV per fission.

**How big is that?** Burning a carbon atom in a fire gives about 4 eV. So one fission gives about 50 million times as much energy.

For a kilogram of uranium-235, with about $2.6 \times 10^{24}$ atoms, at $200 \text{ MeV} = 3.2 \times 10^{-11}$ J each:

$$2.6 \times 10^{24} \times 3.2 \times 10^{-11} \approx 8 \times 10^{13}\ \mathrm{J}.$$

Coal gives about $3 \times 10^{7}$ J per kilogram, so a kilogram of fully fissioned uranium-235 equals roughly 2.7 million kilograms of coal.

?? In the D-T reaction, where does the 17.6 MeV come from?
- From the added neutron's charge.
- *From the small mass lost: the products weigh 0.0189 u less, and each u is 931.5 MeV.
- From the heat of the reaction chamber.
- From the electrons.
>> $E = \Delta m\, c^2$ gives $0.018883 \times 931.5 \approx 17.6$ MeV.

## 4
**Fission in a reactor.** Each fission of uranium-235 releases 2 to 3 neutrons. The chain reaction depends on the multiplication factor $k$, the average number of neutrons from one fission that cause another.

- $k < 1$: dies out. $k = 1$: steady, as in a reactor. $k > 1$: grows.
- Controlling it relies on delayed neutrons, emitted seconds after fission by some fragments, which make the reactor slow enough to steer with control rods.
- A moderator (water, graphite) slows neutrons, because slow neutrons are much more likely to split uranium-235.

**Fusion needs fast, hot, dense, long.** Nuclei must overcome their electric repulsion. In the Sun's core at about 15 million K, protons are far below the repulsion energy, and fuse by quantum tunnelling ([[tunnelling]]). On Earth, with much lower density, the plasma must be about 100 to 150 million K. The Lawson criterion says the product of density, temperature and confinement time must pass a threshold, roughly $3 \times 10^{21}\ \mathrm{keV\,s\,m^{-3}}$ for deuterium-tritium.

| Approach | Idea | Example |
|---|---|---|
| Magnetic confinement | Hold hot plasma with magnetic fields | ITER (under construction), JET, tokamaks |
| Inertial confinement | Crush a pellet with lasers | National Ignition Facility |

Real problems: tritium is scarce and must be bred from lithium; neutrons damage walls; and plasma is hard to keep stable.

**Where AI meets it.** Degrave and colleagues (2022) trained a reinforcement-learning controller in simulation and ran it on the TCV tokamak in Lausanne, where it shaped and held the plasma using the magnetic coils ([[reinforcement]]). It controlled several plasma shapes, including some that are hard to do by hand. This is control, not a new physics explanation, and it was a research test on one machine.

?? Why do fusion reactors on Earth need hotter plasma than the Sun's core?
- The Sun is cooler.
- *The density is far lower on Earth, so higher temperature is needed to get enough fusions.
- Fusion needs no heat.
- Magnets heat the plasma less.
>> The Sun makes up for its modest temperature with enormous density and size.

## 5
**What is established.** Fission has powered reactors since Chicago Pile-1 in 1942. The National Ignition Facility reported in December 2022 that, for the first time, a fusion experiment gave out more energy than the laser energy that reached the target: about 3.15 MJ from 2.05 MJ. The lasers themselves took far more from the grid, so this was a scientific milestone, not a power plant. In 2023 the JET tokamak in the UK ran a final campaign with a record of about 69 MJ of fusion energy over a few seconds.

**Open problems in the field.**

- **Net electricity from fusion**, which needs much higher gain and a way to run steadily or repeatedly.
- **Materials** that survive neutron bombardment for years.
- **Tritium breeding** in the walls to keep the fuel supply going.
- **Fission:** waste, cost, and building new reactors on time. Small modular designs are being tried.

**In its meeting with AI.** Degrave and colleagues (2022) showed reinforcement learning could control a real tokamak plasma. Further work is applying learned models to predict plasma instabilities before they happen. These are promising but have been shown on a few machines, and a power plant needs far more reliability.

Open: whether fusion can be made cheap and continuous enough to matter for energy supply, and on what timescale.

?? What did the 2022 National Ignition Facility result show?
- A working fusion power plant.
- *A fusion experiment released more energy than the laser energy delivered to the fuel, though far less than the lasers drew from the grid.
- That fusion is impossible.
- That the Sun is fission-powered.
>> About 3.15 MJ came out from 2.05 MJ in, a scientific milestone but not net power.

@@ particles-standard
say: All the matter and forces we know are described by a short list of particles, six quarks, six leptons, the force carriers and the Higgs, in one theory that has passed every test so far.
mixup: The Standard Model is not a "theory of everything". It leaves out gravity, dark matter, dark energy and the masses of neutrinos, and it cannot explain why the numbers in it have the values they do. It is the best tested theory we have, and we know it is incomplete.
real: On 4 July 2012 the ATLAS and CMS experiments at CERN's Large Hadron Collider announced the discovery of a new particle with a mass of about 125 GeV, roughly 133 times that of a proton, with the properties expected of the Higgs boson. Its existence had been predicted in 1964, almost half a century earlier, by Englert and Brout, Higgs, and others. Englert and Higgs shared the 2013 Nobel Prize in Physics.

## 1
Everything around you, from a cup of tea to a star, is built from a small box of parts. The atoms are made of protons, neutrons and electrons. The protons and neutrons are themselves made of even smaller pieces called quarks.

Physicists have found that the ingredient list is surprisingly short: a few kinds of particles that make up matter, a few that carry the forces between them, and one more, the Higgs, that gives the others their mass. That list and the rules for how they interact together make up the **Standard Model**.

It is like a recipe book for the whole universe, with a few pages still missing.

?? What is the Standard Model?
- A model of the Solar System.
- *A theory listing the known particles and forces, and the rules for how they interact.
- A very small machine.
- A list of all chemicals.
>> It is the working theory of particle physics.

## 2
**Matter particles** (all with spin 1/2) come in three "generations", each heavier than the last:

| | Generation 1 | Generation 2 | Generation 3 |
|---|---|---|---|
| Quarks | up, down | charm, strange | top, bottom |
| Leptons | electron, electron neutrino | muon, muon neutrino | tau, tau neutrino |

Ordinary matter needs only the first column. Protons are two up quarks and a down (uud); neutrons are udd ([[atoms-structure]]).

**Force carriers** (spin 1):

- **Photon**: electromagnetism.
- **Gluons**: the strong force ([[nuclear-forces]]).
- **W and Z bosons**: the weak force.

The **Higgs boson** is a ripple in the field that gives mass to the W, Z and to the quarks and charged leptons. Gravity is not included.

Every matter particle has an antiparticle ([[antimatter]]).

**Where you meet it.** In the Higgs discovery, and in every particle experiment ([[accelerators]]).

**What it is not.** Particles are not tiny balls. They are excitations of quantum fields, and "particle" is a way of describing how a field gives up energy in lumps.

**How to think about it.** Think of three questions: what is it made of (quarks and leptons), what moves it (force carriers), and why does it have mass (the Higgs). A good theory is one list that answers all three, and keeps being right.

?? Which particles make up a proton?
- Two down quarks and an up quark.
- *Two up quarks and a down quark.
- Three electrons.
- Three photons.
>> A proton is uud: charge +2/3 + 2/3 − 1/3 = +1.

## 3
**Accounting for a neutron decay.** A free neutron decays: $n \to p + e^- + \bar\nu_e$. Check the books.

| Quantity | Before ($n$) | After ($p + e^- + \bar\nu_e$) |
|---|---|---|
| Electric charge | 0 | $+1 - 1 + 0 = 0$ |
| Baryon number | 1 | $1 + 0 + 0 = 1$ |
| Lepton number | 0 | $0 + 1 - 1 = 0$ |

All balance, so the decay is allowed. Compare an impossible one: $p \to e^+ + \gamma$ would break baryon number (1 before, 0 after), so it is not allowed in the Standard Model.

**At the quark level.** The weak force turns a down quark into an up quark: $d \to u + W^-$, then $W^- \to e^- + \bar\nu_e$. So udd becomes uud: charge $0 \to +1$, balanced by the electron's $-1$.

**Counting forces.** The strong force has 8 kinds of gluon (three colours of charge give 8 combinations), the electroweak sector gives photon, $W^+$, $W^-$ and $Z$. Add the Higgs, 6 quarks and 6 leptons (plus the antiparticles), and the list is complete.

?? Why is $p \to e^+ + \gamma$ forbidden in the Standard Model?
- It breaks charge conservation.
- *It breaks baryon number: there is one baryon before and none after.
- The photon is too light.
- The positron is unstable.
>> The Standard Model conserves baryon number, so a lone proton cannot vanish.

## 4
**Machinery.** The Standard Model is a quantum field theory with the symmetry group $SU(3) \times SU(2) \times U(1)$ ([[symmetry-conservation]]). $SU(3)$ gives the strong force; $SU(2) \times U(1)$ gives the electroweak force. Demanding that the equations stay the same under local changes of these symmetries forces the force carriers to exist. The Higgs field breaks the electroweak symmetry, giving the W and Z mass while keeping the photon massless.

**Free numbers.** The theory does not predict its own constants: masses of the quarks and leptons, mixing angles, and the strengths of the forces must be measured. With neutrino masses included, there are about 26 free parameters.

**How well does it work?** The electron's magnetic moment is predicted and measured to about 10 significant figures, among the most exact agreements in science. Over 40 years, nearly every measurement at colliders has matched. The notable exception to watch is the muon's magnetic moment: a Fermilab experiment improved the measurement, and early comparisons with theory showed a gap, but recent theory calculations using lattice methods have narrowed it, so this is less clear than it once seemed.

**How it is tested.** Colliders produce particles in rare events. Discovery needs five standard deviations, about a 1 in 3.5 million chance of a fluke.

**Where AI meets it.** Detectors record particles as tracks and showers, which look like graphs and point clouds. ParticleNet (Qu and Gouskos, 2020) treats a jet of particles as a point cloud and classifies what produced it better than earlier methods. Graph networks ([[gnn]]) find tracks. Anomaly detection ([[anomaly]]) looks for unexpected events without a specific theory. The link is a tool: the Standard Model itself is a physical theory, not learned.

?? Why does the Standard Model have free parameters?
- Physicists did not finish the maths.
- *The theory has constants, such as particle masses, that it does not predict and that must be measured.
- Because the Higgs is not found.
- Because gravity is included.
>> It describes the structure, but not why the constants have the values they do.

## 5
**What is known.** The theory describes all known particles and three of the four forces, and no collider result has overturned it.

**Open problems in the field.**

- **Dark matter**, about five times the mass of ordinary matter, is not in the Standard Model.
- **Neutrino masses.** Oscillation experiments show neutrinos have mass, which the original model did not include. Why they are so light is unknown.
- **Matter and antimatter.** The theory cannot explain why the universe has so much more matter ([[antimatter]]).
- **The hierarchy problem.** Why the Higgs is so much lighter than the highest natural scale.
- **Gravity** does not fit in.

**Recent surprises.** The CDF experiment at Fermilab (2022) reported a W boson mass noticeably above the Standard Model prediction. Later measurements by ATLAS, CMS and LHCb agreed with the prediction, and the question of why CDF differed remains under study. It is a good example of how a result must be repeated by others before it is believed.

**In its meeting with AI.** Machine learning is now built into trigger systems and analyses at the LHC. Open questions are how to trust learned classifiers when searching for new physics, and whether anomaly detection can find something that humans would not think to look for ([[accelerators]], [[anomaly]]).

Open: what lies beyond the Standard Model, and where the first crack will appear.

?? What happened with the 2022 CDF measurement of the W boson mass?
- It was confirmed by every experiment.
- *It was higher than the Standard Model predicted, but later measurements at the LHC agreed with the prediction.
- It proved the Standard Model wrong.
- The W boson was found not to exist.
>> A surprising result needs independent confirmation, and here it did not come.

@@ antimatter
say: Every particle has an antiparticle with the same mass and opposite charge, and when the two meet they annihilate into energy.
mixup: Antimatter is not a science-fiction curiosity and it is not "negative" matter. It has positive mass, falls under gravity as far as we can tell, and is made in small amounts every day: in lightning, in bananas (through potassium-40) and in hospital scanners.
real: In August 1932 Carl Anderson, at Caltech, photographed a cosmic-ray track in a cloud chamber that curved the same way as a positive particle but had the mass of an electron. It was the positron, the antiparticle that Paul Dirac's equation had predicted a few years before. Anderson shared the 1936 Nobel Prize in Physics.

## 1
Picture a mirror that does not just reverse left and right, but also flips the electric charge. In that mirror, an electron looks like a particle with the same weight but a positive charge. That reflection is the **positron**, the antimatter twin of the electron.

Every kind of particle has such a twin. Matter and antimatter are made the same way, but with opposite charges. If a particle meets its twin, both disappear in a flash of light.

That sounds like fiction, but hospitals do it every day. A **PET scan** uses atoms that give off positrons. The positrons meet electrons in the body and flash out light, and detectors use the light to map where the tracer went.

?? What happens when a particle meets its antiparticle?
- They bounce off each other.
- *They annihilate and their mass turns into energy, often as light.
- They join into a heavier particle.
- Nothing.
>> The pair disappears into other forms of energy.

## 2
An **antiparticle** has the same mass and spin as its particle but opposite charge-like properties. The positron is the electron's; the antiproton is the proton's. Some particles, such as the photon, are their own antiparticles.

**Annihilation.** When an electron meets a positron, their mass becomes energy ([[conservation-of-energy]]). Usually two gamma-ray photons are made.

**Dirac's prediction.** Dirac tried to combine quantum mechanics with relativity for the electron (1928). His equation had solutions with negative energy, which he came to reinterpret as a particle with a positive charge, after first thinking they might be protons. The positron was found in 1932.

**Where it is.** Antimatter exists in cosmic rays, in some radioactive decays and in particle accelerators ([[accelerators]]). The universe is made almost entirely of matter, which is a mystery.

**Where you meet it.** PET scans, in which positrons from a tracer meet electrons and give off light that shows the body's chemistry.

**What it is not.** It is not dark matter, and not a power source: making it costs far more energy than annihilating it returns.

**How to think about it.** In the [[particles-standard|Standard Model]], each particle comes with its partner as a package, and the pair is the simplest way to turn mass wholly into energy and back.

?? Why can't antimatter be used as an energy source?
- It is too heavy.
- *It does not exist naturally in large amounts, and making it takes far more energy than it gives back.
- It gives no energy.
- It is always poisonous.
>> It is a store, not a source.

## 3
**Energy from one electron and one positron.** Each has rest energy $mc^2 = 0.511$ MeV. When they annihilate at rest, the total, 1.022 MeV, goes into two gamma photons, each of 0.511 MeV, flying in opposite directions. Why two? Momentum must also balance: a single photon would carry momentum away, but the pair at rest has none. Two photons going opposite ways cancel.

That is how PET works: a detector ring catches the two 511 keV photons that arrive at the same time on opposite sides, which tells you the decay lies on the line between them.

**A tracer decays.** Fluorine-18 (in the sugar tracer FDG) has a half-life of about 110 minutes ([[radioactivity]]). After 6 hours (360 minutes), the fraction left is $(1/2)^{360/110} \approx (1/2)^{3.27} \approx 0.10$. So about 90% has gone, and the patient's dose is short-lived.

**Scale of the energy.** One gram of antimatter meeting one gram of matter converts 2 g of mass:

$$E = mc^2 = 0.002 \times (3 \times 10^8)^2 = 1.8 \times 10^{14}\ \mathrm{J},$$

about 43 kilotons of TNT. But all the antimatter ever made in laboratories adds up to a few nanograms, so this stays a thought experiment.

?? Why does annihilation at rest produce two photons, not one?
- Photons are always made in pairs.
- *Momentum must balance, and two photons flying in opposite directions can add to zero.
- One photon is too weak.
- The positron has two charges.
>> A single photon would leave momentum unbalanced.

## 4
**CPT and the equality of twins.** The CPT theorem says that any sensible relativistic quantum theory is unchanged if you swap particles for antiparticles (C), mirror space (P) and reverse time (T) together. It implies matter and antimatter have exactly the same mass and lifetime. Experiments test this: ALPHA at CERN trapped antihydrogen and compared its light absorption (the 1S-2S transition) with hydrogen's, finding agreement at a few parts in a trillion (2018). In 2023, ALPHA-g showed that antihydrogen released in a trap falls downward, as ordinary matter does.

**The imbalance.** The universe has about one baryon for every billion or so photons, and almost no antibaryons. Sakharov (1967) listed three needed conditions: processes that change baryon number, violation of C and CP, and a departure from equilibrium. CP violation was found in kaon decays by Cronin and Fitch (1964). The Standard Model's CP violation is too small by many orders of magnitude to explain the asymmetry ([[particles-standard]]).

**Making and holding antimatter.** Accelerators smash protons into targets and collect antiprotons, slow them in decelerators and trap them in magnetic fields in vacuum. All the antimatter CERN has made adds up to only nanograms.

**In medicine.** Cyclotrons make fluorine-18 and other positron emitters. PET is combined with CT or MRI. Antiprotons have been tested for cancer treatment.

**Where AI meets it.** Only loosely: deep-learning methods are used to improve PET image reconstruction, and to classify events in antimatter experiments, but the physics is not AI-specific.

?? What does the CPT theorem imply about matter and antimatter?
- They have different masses.
- *They have exactly the same mass and lifetime.
- They cannot exist together.
- They obey different laws of gravity.
>> A theory symmetric under C, P and T combined must treat particles and antiparticles alike in these respects.

## 5
**What is known.** Antimatter behaves as a mirror of matter in every test so far. Yet the visible universe contains almost no antimatter.

**Open problems in the field.**

- **The baryon asymmetry.** Where did the antimatter go? Candidates include extra CP violation in neutrinos (a mechanism called leptogenesis), and new physics near the electroweak scale.
- **Neutrinos.** T2K in Japan reported hints in 2020 that neutrinos and antineutrinos oscillate differently, which would be CP violation in leptons. Experiments such as DUNE and Hyper-Kamiokande aim to measure this precisely.
- **Charm quarks.** LHCb at CERN (2019) first saw CP violation in the decay of charm mesons, adding to the kaon and beauty cases, but at a level the Standard Model may accommodate.
- **Gravity and antimatter.** ALPHA-g (2023) found antihydrogen falls down. Precision measurements of how strongly are the next step.
- **Primordial antimatter.** Experiments such as AMS-02 on the International Space Station search cosmic rays for antihelium. A confirmed detection would be a surprise.

Open: why the universe is made of matter, and whether tiny differences between matter and antimatter exist.

?? What did ALPHA-g (2023) show?
- Antihydrogen floats upward.
- *Antihydrogen released in a trap falls downwards, as ordinary matter does.
- Antimatter has no mass.
- Antihydrogen annihilates instantly.
>> It was the first direct test of how antimatter responds to gravity, and it fell.

@@ accelerators
say: Accelerators speed particles to enormous energy and smash them together, and detectors record the debris, because higher energy probes smaller distances and can make heavier new particles.
mixup: A particle accelerator does not "look" at particles with light, and it is not mainly a weapon-making machine. It makes collisions, and the physics is in the pattern of what comes out. Most accelerators in the world are not giant colliders: they are small machines in hospitals and factories.
real: The Large Hadron Collider at CERN, near Geneva, sits in a ring 27 kilometres round. It first circulated beams on 10 September 2008, and nine days later a faulty electrical connection between two magnets caused a helium leak and damage that took over a year to repair. Collisions resumed in late 2009. In 2012 its ATLAS and CMS detectors announced the discovery of the Higgs boson.

## 1
How do you look at something far smaller than light can show? Ordinary light has waves about half a thousandth of a millimetre long, and it cannot show detail smaller than that. An atom is thousands of times smaller, and a proton is a hundred thousand times smaller again.

So physicists do something different, like an engineer who smashes two cars together to find out how they are built. They speed up tiny particles to nearly the speed of light and crash them into each other or into a target. The faster they go, the finer the detail the crash can reveal, and the heavier the new particles it can create.

The machines that speed particles up are **accelerators**. The huge cameras that photograph the aftermath are **detectors**.

?? Why do physicists accelerate particles to such high energy?
- To make them hot.
- *Faster particles probe smaller distances and can make heavier particles.
- To make them visible to the eye.
- To make them lighter.
>> Higher energy means shorter wavelength and more energy to turn into new mass.

## 2
**Accelerating.** Electric fields push charged particles; magnets steer them ([[electric-fields]]). A particle that falls through a voltage of one million volts gains one million electron-volts (1 MeV).

- **Linear accelerators** push in a straight line.
- **Circular accelerators** (cyclotrons, synchrotrons) bend the beam in a loop with magnets, so a small electric kick can be repeated many times.
- **Colliders** fire two beams head-on, so nearly all the energy goes into the collision.

**Detecting.** Layers, like an onion. Inside, a tracker follows the paths of charged particles in a magnetic field. Their curve gives their momentum. Then calorimeters absorb particles and measure their energy. Outermost are chambers that catch muons, which pass through everything else.

**Why energy matters.** A particle with momentum $p$ has wavelength $\lambda = h/p$, so higher momentum sees finer detail. And $E = mc^2$ means energy can turn into new particles, if there is enough ([[particles-standard]]).

**Where you meet it.** In the LHC. Also in hospitals, where linear accelerators make X-rays or electron beams for cancer treatment, in making medical tracers, and in studying materials with light from synchrotrons.

**What it is not.** It does not create matter from nothing; the energy of motion becomes the mass of new particles.

**How to think about it.** A collider is a very expensive microscope and a particle factory in one. It makes new particles rarely, so you need a very intense beam and a way to find a few interesting events in an ocean of ordinary ones.

?? Why do detectors have a magnetic field in the tracker?
- To slow the particles.
- *Charged particles curve in it, and the amount of curve tells you their momentum.
- To heat the particles.
- To protect the electronics.
>> Bending radius is proportional to momentum.

## 3
**How small a detail can the LHC see?** A proton beam of 7 TeV (the design energy) has a wavelength

$$\lambda = \frac{hc}{pc} = \frac{1.24\ \mathrm{GeV\,fm}}{7000\ \mathrm{GeV}} \approx 1.8 \times 10^{-4}\ \mathrm{fm} = 1.8 \times 10^{-19}\ \mathrm{m}.$$

Green light is about $5 \times 10^{-7}$ m, so the beam resolves detail roughly three trillion times finer. A proton is about 1 fm across, so the beam sees details thousands of times smaller than it (in fact, the collisions are between quarks and gluons inside).

**How strong a magnet?** The bending radius is $r = p / (0.3\,B)$ with $p$ in GeV/c, $B$ in tesla, and $r$ in metres. For $p = 7000$ and $B = 8.33$ T:

$$r = \frac{7000}{0.3 \times 8.33} \approx 2{,}800\ \mathrm{m}.$$

A ring with 2.8 km bending radius has a bending circumference of about 17.6 km. The ring is 27 km because of straight sections, with accelerating cavities and detectors. The LHC needs 8.3 tesla magnets, cooled by liquid helium to 1.9 K, because ordinary magnets could not reach this strength.

**How often does something interesting happen?** If a process has cross-section $\sigma$ and the collider's luminosity is $L$, the rate is $R = L\sigma$. A Higgs boson is made in about one proton collision in a billion. With roughly a billion collisions per second, that gives about one Higgs every couple of seconds, and it is hard to spot among the rest.

?? Why does a higher beam energy let the LHC see smaller detail?
- It makes the beam brighter.
- *Higher momentum means a shorter wavelength, $\lambda = h/p$.
- It makes protons smaller.
- It slows the beam.
>> A shorter wavelength can resolve finer structure.

## 4
**Design choices.**

| Choice | Why |
|---|---|
| Protons in the LHC | Heavy particles lose little energy as they bend, so high energy is possible in a ring |
| Electrons in linear colliders | Light particles radiate away energy rapidly in a circle, so rings need huge radius or straight lines |
| Superconducting magnets | Strong fields in a compact ring |
| Collisions of beams, not a beam on a fixed target | Far more energy goes into new particles |

Synchrotron radiation loss per turn scales as $E^4 / (m^4 R)$, so a circular electron machine becomes impractical at high energy, and a proton ring is limited by magnet strength.

**Luminosity and data.** The LHC design luminosity is $10^{34}\ \mathrm{cm^{-2}\,s^{-1}}$, with bunches crossing every 25 nanoseconds. Each crossing produces dozens of overlapping collisions ("pileup"). Detectors cannot store everything, so a **trigger** keeps only about one event in many thousands: first fast custom electronics, then software. Even the filtered data amounts to many petabytes per year.

**Finding a signal.** The Higgs showed up as a small bump in the mass of two photons on a smooth background. Particle physicists demand five standard deviations (about a 1 in 3.5 million chance of a fluke) before claiming a discovery, partly because they look in so many places ([[probability]]).

**Where AI meets it.** Machine learning is used throughout. Neural networks run in the trigger on programmable chips; Duarte and colleagues (2018) showed small networks could run in microseconds on such chips. Jets from quarks and gluons are classified with graph networks ([[gnn]]). Anomaly detection ([[anomaly]]) searches for events that look unusual without assuming a particular new particle. The limit is trust: a classifier trained on simulation can be fooled if the simulation is slightly wrong.

?? Why are electrons not used in circular colliders at very high energy?
- They have no charge.
- *Light particles lose energy rapidly as synchrotron radiation when bent, growing like $E^4/m^4$.
- They are too heavy.
- They cannot be steered.
>> Energy loss per turn grows with the fourth power of energy and falls with the fourth power of mass.

## 5
**What is known.** The LHC found the Higgs boson (2012) and has measured many of its properties. It found no clear sign of new particles at the energies it has reached, in places where many theorists had expected them.

**Open problems in the field.**

- **What next.** Proposals include a much larger ring, around 91 km, the Future Circular Collider, studied by CERN; a muon collider, which could combine high energy with a small size but needs muons that decay in microseconds; and plasma-wakefield accelerators, which could support much stronger accelerating fields than conventional cavities (the AWAKE experiment at CERN has accelerated electrons with a proton-driven plasma wave, at about 200 MV/m).
- **Cost and benefit.** A new collider would cost many billions, and the case for it is argued, since the energy where new physics appears is unknown.
- **Beyond collisions.** Precision measurements at lower energy, and experiments on neutrinos and dark matter, may find cracks in the Standard Model before a bigger collider.

**In its meeting with AI.** The ATLAS and CMS teams routinely use neural networks for triggering and analysis, and the High-Luminosity LHC upgrade (planned for around 2030) will give about ten times as much data. Simulation-based inference, where a model is trained on simulated collisions to estimate parameters, is growing. The open worries are whether learned methods hide biases, and whether unsupervised searches can find new physics that experts would not have thought to look for.

Open: whether new particles lie within reach, and how to build the next machine at an affordable cost.

?? Why does a collider use a trigger?
- To start the beam.
- *It cannot store every collision, so fast systems keep only the few events that look interesting.
- To stop the magnets.
- To measure the beam's energy.
>> Data from every crossing would be far too much to record.

@@ quantum-measurement
say: Measuring a quantum system gives one definite result, chosen at random, with odds given by the wave function, and afterwards the system is left in the state you found.
mixup: Measurement in quantum physics does not need a person or a conscious mind. Any interaction that records which result happened can count. And the randomness is not just ignorance of hidden details: the standard theory says that the result is not fixed beforehand, though some interpretations disagree.
real: In 1922 Otto Stern and Walther Gerlach in Frankfurt sent a beam of silver atoms through a magnetic field that varied in strength. A classical magnet should have spread the beam into a smear, but the atoms landed in only two separate spots on the detector plate. It showed that this property of the atoms (later understood as spin) could only take two values when measured.

## 1
Roll a die and it lands on one number. Before it lands, it is not clear which. A quantum thing is odder: until you look, it seems to be in a mix of several possibilities at once, but when you look, you always see just one.

Imagine a coin that spins in the air in a blur of heads and tails. The moment you catch it, you see one face, and it stays that way if you look again. You cannot say beforehand which face. You can only say the chance of each, and the chances come from the shape of the blur.

That is **measurement** in quantum physics: one definite answer, picked by chance, with odds set in advance by the **wave function** ([[quantum-wavefunction]]). Repeat the experiment on many identical systems and the odds appear as proportions.

?? What does a measurement of a quantum system give?
- Always the average of all possibilities.
- *One definite result, with odds set by the wave function.
- Nothing at all.
- A blur of all possibilities.
>> A single measurement picks one outcome; only many repeats reveal the odds.

## 2
**The rules, in four steps.**

1. A quantum system is described by a **wave function** or state, a list of amplitudes, one per possible outcome ([[quantum-wavefunction]]).
2. The chance of an outcome is the amplitude squared in size: the **Born rule**.
3. A single measurement gives one outcome, at random ([[probability]]).
4. Right after, the state is the one that matches the result you found, so measuring again at once gives the same answer. This is often called "collapse".

**Where you meet it.** Quantum sensors, atomic clocks and quantum computers all depend on predicting the odds of what a measurement will show ([[qubit]], [[measurement-q]]).

**What it is not.**

- It is not the same as disturbing something by bumping it. The randomness is part of the theory, even with a perfectly gentle probe.
- It does not mean "consciousness creates reality".

**Why it matters.** Most of physics before 1900 predicted exactly what would happen. Quantum theory predicts only odds for single events, but those odds are matched by experiment to many decimal places.

**How to think about it.** The wave function evolves smoothly and exactly between measurements, and gives odds at measurement. How to think of the jump from "many possible" to "one actual" is the measurement problem, and physicists still argue about it ([[quantum-superposition-phys]]).

?? After measuring a quantum system and getting a result, what do you get if you measure the same thing again straight away?
- A new random result.
- *The same result as before.
- The opposite result.
- No result.
>> The state left behind matches the outcome, so repeating gives the same answer.

## 3
**A two-outcome system (a qubit).** Suppose the state is $0.6\,|0\rangle + 0.8\,|1\rangle$. The amplitudes are 0.6 and 0.8.

- Chance of 0: $0.6^2 = 0.36$.
- Chance of 1: $0.8^2 = 0.64$.
- Total: $0.36 + 0.64 = 1$, so the state is properly normalised.

Measure 1,000 such systems and expect about 360 zeros and 640 ones, with a scatter of roughly 15 either way.

**Choosing what to measure matters.** Now measure the same state in a different "direction", asking whether it is $|+\rangle = (|0\rangle + |1\rangle)/\sqrt{2}$ or $|-\rangle = (|0\rangle - |1\rangle)/\sqrt{2}$.

- Amplitude on $|+\rangle$: $(0.6 + 0.8)/\sqrt{2} \approx 0.99$, chance $\approx 0.98$.
- Amplitude on $|-\rangle$: $(0.6 - 0.8)/\sqrt{2} \approx -0.14$, chance $\approx 0.02$.

The same state gives near-certain "plus" in one measurement, and a 36/64 split in the other. And measuring in one basis disturbs what you would find in the other.

**Stern–Gerlach in three steps.** Pass silver atoms through a vertical filter and keep the "up" ones. Send them through a horizontal filter: half go left, half right. Now send the "left" ones through a vertical filter again: they split 50/50 again, though we had selected "up" before. The horizontal measurement erased the earlier vertical result.

?? A state has amplitudes 0.6 and 0.8. What are the chances of the two outcomes?
- 0.6 and 0.8.
- *0.36 and 0.64.
- 0.5 and 0.5.
- 0.8 and 0.2.
>> The Born rule squares the amplitudes.

## 4
**Formal version.** An observable is a Hermitian operator $\hat A$ with eigenvalues $a_i$ and eigenstates $|a_i\rangle$. In state $|\psi\rangle$, the probability of result $a_i$ is $|\langle a_i|\psi\rangle|^2$, and the state afterwards is $|a_i\rangle$. The average result is $\langle \psi|\hat A|\psi\rangle$. Two observables that do not commute cannot both be sharp: the uncertainty relation $\Delta x\,\Delta p \ge \hbar/2$ is an example.

```python
import numpy as np
rng = np.random.default_rng(1)
psi = np.array([0.6, 0.8])                  # amplitudes for |0> and |1>
probs = np.abs(psi) ** 2                    # Born rule
shots = rng.choice([0, 1], size=1000, p=probs)
print(np.bincount(shots) / 1000)            # close to [0.36, 0.64]
```

**Decoherence.** A system that interacts with its surroundings quickly becomes entangled with them, and its superpositions stop showing up as interference. Zurek and others developed this account. It explains why large objects look classical, but it does not by itself explain why one result occurs.

**Interpretations of the same mathematics.**

| View | One-line version |
|---|---|
| Copenhagen | Wave function gives odds; measurement is a basic step; no deeper story |
| Many worlds (Everett, 1957) | No collapse; all outcomes occur in branches |
| Bohmian mechanics | Particles have exact positions guided by the wave function |
| Objective collapse (for example GRW, 1986) | Collapse is a real physical process, with small deviations to test |
| QBism | The wave function is an agent's degrees of belief |

They agree on all current experimental results. No experiment has yet separated them.

**Experiments.** Loophole-free Bell tests (Hensen and colleagues, 2015, and others) ruled out local hidden-variable explanations of the randomness. Sinha and colleagues (2010) tested the Born rule with three slits, finding no deviation.

**Where AI meets it.** Reading out a qubit is a measurement with random results, so quantum programs are run many times to estimate odds ([[measurement-q]], [[qubit]]). Neural networks have also been used to reconstruct a quantum state from measurement data: Torlai and colleagues (2018) used a neural-network representation to do quantum state tomography with fewer measurements than direct methods for certain states. The tie is a practical tool; it does not settle what a measurement is.

?? What does decoherence explain?
- Why quantum theory is wrong.
- *Why superpositions of large objects stop showing interference once they interact with surroundings, though not why only one result occurs.
- Why measurements give the same result each time.
- Why photons have no mass.
>> It explains the appearance of classical behaviour but is argued to leave the single-outcome question open.

## 5
**Open problems in the field.**

- **The measurement problem.** How and whether the smooth evolution turns into one definite result. The interpretations above give different answers, and none has won agreement. This is a matter of real disagreement among physicists and philosophers, not a settled question.
- **Where does the Born rule come from?** It is usually assumed. Deutsch (1999) and Wallace argued it can be derived inside many-worlds; others dispute whether those arguments avoid assuming it already.
- **Observers observing observers.** Frauchiger and Renner (2018) proposed a thought experiment in which several observers, each using quantum theory, reach contradictory predictions unless some assumption is dropped. Proietti and colleagues (2019) tested an extended Wigner's-friend scenario with six photons standing in for the observers and violated a Bell-type inequality, and the result is read in different ways by different interpretations.
- **Testing collapse.** Experiments with ever larger objects, such as molecules and tiny mechanical resonators, look for any limit on superposition that would signal collapse as a real process. None has been found yet.

**In its meeting with AI.** Quantum computing makes measurement a practical tool: the output of a quantum algorithm is a random sample, so algorithm design is about shaping the odds ([[qubit]]). Machine learning for state tomography and error mitigation is an active area, but it relies on assumptions about the state, and the scaling to large systems is open.

Open: whether collapse is real, or an appearance; and whether any experiment can tell the interpretations apart.

?? What do the many-worlds and objective-collapse views disagree about?
- Whether the Born rule gives the odds.
- *Whether collapse is just an appearance with all outcomes occurring, or a real physical process.
- Whether electrons exist.
- Whether measurement is possible.
>> They give the same predictions so far but tell different stories about what happens.

@@ tunnelling
say: A quantum particle has a small chance of appearing on the far side of a barrier that it does not have enough energy to climb, because its wave function does not stop sharply at the barrier.
mixup: The particle does not dig through the wall or borrow energy and give it back later. Its wave function simply leaks into the barrier and shrinks steeply, leaving a small chance of finding the particle on the other side. And it is only noticeable for very small, light things over very short gaps; you will never tunnel through a door.
real: In 1928 George Gamow in Göttingen used tunnelling to explain alpha decay: an alpha particle inside a uranium nucleus does not have enough energy to climb over the barrier that holds it, yet it escapes with a probability that explained why half-lives range from microseconds to billions of years. In 1981 Gerd Binnig and Heinrich Rohrer at IBM Zurich built the scanning tunnelling microscope, which won the 1986 Nobel Prize in Physics.

## 1
Throw a ball at a high wall and it bounces back. It is never found on the other side. That is how it works for everyday things.

For tiny particles, things are blurrier. A particle is not a tiny hard ball but a wave of chance, and that wave does not stop dead at a wall. It fades, rather than ending. If the wall is thin enough, some of the wave is still there on the far side. So there is a small chance that when you look, the particle is found past the wall, as if it had gone through.

This is **quantum tunnelling**. The thinner the barrier, the more likely it is. It is rare for one particle, but with trillions of particles trying, it happens all the time: it is how the Sun shines.

?? Why can a particle get through a wall it cannot climb?
- It digs through.
- *Its wave of chance does not end sharply at the wall, so some of it reaches the other side.
- It borrows a lot of energy.
- Walls do not exist for small things.
>> The wave function leaks into the barrier and gives a small chance of being found beyond.

## 2
**Setting.** A particle moving towards a region where its potential energy is higher than its total energy. Classically that region is forbidden ([[potential-energy]]). In quantum mechanics, the wave function inside the barrier does not vanish, but dies away exponentially ([[quantum-wavefunction]]). If the barrier is thin enough, some of the wave comes out the other side.

**Three things set the odds.**

- **Width** of the barrier: thinner is easier.
- **Height** above the particle's energy: lower is easier.
- **Mass** of the particle: lighter is easier. Electrons tunnel readily; whole objects do not.

**Where you meet it.**

- **The Sun.** Protons in the core are not fast enough to overcome their electric repulsion, but they tunnel close enough to fuse ([[fission-fusion]], [[stellar-life]]).
- **Radioactive decay.** Alpha decay is tunnelling out of a nucleus ([[radioactivity]]).
- **Flash memory.** Electrons tunnel through a thin insulating layer to store charge.
- **The scanning tunnelling microscope**, which sees single atoms.

**What it is not.** It is not faster-than-light travel, and not a way of "cheating" conservation of energy: the particle's energy is the same before and after ([[conservation-of-energy]]).

**How to think about it.** Probability leaks. The wave function falls off exponentially inside the barrier, so each extra bit of width cuts the chance by a fixed factor, and a small change in width changes the odds enormously.

?? What happens to the tunnelling chance if the barrier is made a little wider?
- It stays the same.
- *It falls by a large factor, because it decays exponentially with width.
- It goes up.
- It becomes zero immediately.
>> The wave dies away exponentially inside the barrier.

## 3
**The estimate.** For a rectangular barrier of width $L$ and height $V$ above the particle's energy $E$, the chance of getting through is roughly

$$T \approx e^{-2\kappa L}, \qquad \kappa = \frac{\sqrt{2m(V - E)}}{\hbar}.$$

**An electron in a microscope.** Let $V - E = 4$ eV, the typical work needed to pull an electron out of a metal. Then $\kappa \approx 1.02 \times 10^{10}\ \mathrm{m^{-1}}$ (about 1 per ångström).

- Gap of 0.5 nm: $2\kappa L = 2 \times 1.02 \times 5 \approx 10.2$, so $T \approx e^{-10.2} \approx 4 \times 10^{-5}$.
- Widen the gap by one ångström (0.1 nm): the exponent grows by about 2.05, so $T$ falls by a factor of $e^{2.05} \approx 7.8$.

That sensitivity is the secret of the scanning tunnelling microscope. A sharp metal tip is held above a surface, a small voltage drives a current through the gap, and moving the tip by a tenth of a nanometre changes the current about eightfold. That is enough to map single atoms.

**A baseball.** Replace the electron with a 0.15 kg ball and a 1 cm wall: $\kappa$ becomes enormous, and the chance is smaller than anything with a meaning, far below $10^{-1000}$. This is why you never see it in daily life.

**The Sun.** A proton in the Sun's core, at 15 million K, has thermal energy of about 1 keV, but the barrier against another proton is about 1 MeV. The classical chance of getting over is essentially zero; tunnelling makes a small chance, and the Sun has so many protons that enough fuse to supply its light.

?? Widening the gap in an STM from 0.5 nm to 0.6 nm changes the current by about what factor?
- It rises by 8.
- *It falls by about 8.
- It stays the same.
- It doubles.
>> The exponent grows by $2\kappa \times 0.1\ \mathrm{nm} \approx 2$, so the current falls by $e^{2.05} \approx 8$.

## 4
**WKB approximation.** For a barrier whose height varies with position, the chance is

$$T \approx \exp\!\left(-2 \int_{x_1}^{x_2} \sqrt{\frac{2m\,(V(x) - E)}{\hbar^2}}\,dx\right).$$

Gamow used this for alpha decay: the Coulomb barrier outside the nucleus makes the integral depend steeply on the alpha's energy, so a small change in energy changes the half-life by many orders of magnitude. This is the Geiger–Nuttall law.

**Examples and where they matter.**

| Device or effect | Role of tunnelling |
|---|---|
| Flash memory | Fowler–Nordheim tunnelling writes and erases charge through a thin oxide; leakage limits how small transistors can go |
| Tunnel diode (Esaki) | Current by tunnelling gives a region of negative resistance |
| Josephson junction | Pairs of electrons tunnel through an insulator; the basis of superconducting qubits |
| STM | Current falls roughly eight- to tenfold per ångström |
| Nuclear fusion | Gamow peak: the best compromise between hot enough and tunnelling probability |

**Limits of the simple picture.** The formula treats the barrier as fixed and ignores many-body effects, and the "time spent inside the barrier" is subtle, because a particle is never found there in the usual sense.

**Tunnelling in biology.** Hydrogen transfer in some enzymes appears to include tunnelling, supported by unusual temperature and isotope effects. How much it matters for biology overall is argued.

**Where AI meets it.** Tunnelling appears in quantum annealing, where a system may tunnel between low points in an energy landscape instead of climbing over hills ([[quantum-annealing]], [[energy-landscapes]]). Whether this gives real speed gains is debated: Denchev and colleagues (2016) found tunnelling-based speed-ups on specially built problems, while later work found that good classical algorithms could match those. The tie to standard machine learning is an analogy at most: ordinary optimisation uses randomness to get over hills, not tunnelling.

?? Why does a small change in an alpha particle's energy change the half-life so much?
- Heavier alpha particles are slower.
- *The tunnelling chance depends exponentially on the barrier, so small changes in the integral give huge changes in the odds.
- The nucleus gets bigger.
- Half-lives are random.
>> The exponent in the WKB formula is large, so it is very sensitive.

## 5
**What is established.** The chance of tunnelling is well described by the wave equation, and matches experiments from nuclei to electronics.

**Open problems in the field.**

- **How long does tunnelling take?** Different definitions give different answers, some of which look faster than light, though no signal travels that way. Ramos and colleagues (2020) measured the time that rubidium atoms spent in a barrier using the atoms' spin precession as a clock, and reported about 0.6 milliseconds. Interpretations vary, and the meaning of "time inside the barrier" is still argued.
- **Strong-field ionisation.** In "attoclock" experiments with laser pulses (Eckle and colleagues, 2008), whether electrons leave the atom with a measurable delay is disputed.
- **Biology.** How far tunnelling of protons and electrons matters in enzymes and DNA mutations is unresolved.
- **Shrinking electronics.** As transistors approach a few nanometres, unwanted tunnelling causes leakage, a practical limit to miniaturisation.

**In its meeting with AI.** Tunnelling shows up in the hardware side: flash memory stores model weights and data, and tunnelling leakage is part of the limit on chips. Quantum annealers use tunnelling in the hope of faster optimisation, but evidence of a general advantage over the best classical methods is unproven.

Open: how to describe time in tunnelling, and whether tunnelling gives computational advantage.

?? What was measured by Ramos and colleagues (2020)?
- The speed of light.
- *How long atoms spend inside a barrier while tunnelling, using spin as a clock.
- The number of electrons in a metal.
- The height of a nuclear barrier.
>> It was a direct experimental look at the long-argued question of tunnelling time.

@@ exclusion
say: No two electrons can be in the same quantum state, so electrons in an atom must fill levels one by one, which gives atoms their shells and matter its size and solidity.
mixup: You do not fall through the floor mainly because "atoms are touching". Atoms are mostly empty space. It is because the electrons of your shoe and the floor repel each other electrically, and because the exclusion principle forbids them from piling into the same states, so squeezing atoms together costs a great deal of energy.
real: Wolfgang Pauli proposed the exclusion principle in 1925 to explain why electrons in atoms do not all crowd into the lowest level, and why the periodic table has the pattern it does. He received the 1945 Nobel Prize in Physics. In 1967 Freeman Dyson and Andrew Lenard proved mathematically that without the exclusion principle, ordinary matter would collapse and a handful of material would release enormous energy as it shrank.

## 1
Think of a cinema with seats where only one person may sit in each seat. People arriving first take the seats at the front, and later arrivals must move back, row by row. Nobody can squeeze into an occupied seat.

Electrons behave this way. Each "seat" is a quantum state, a particular energy level, shape and spin. The **Pauli exclusion principle** says that no two electrons can have exactly the same state. So electrons in an atom fill the lowest levels first, then the next, building shells outwards.

This is why atoms have size. Without the rule, all electrons would sink into the lowest level and atoms would be tiny and nearly alike. It is also why you do not fall through the floor: the electrons in the floor have taken all the low seats, and your shoes' electrons cannot join them.

?? Why do atoms have shells of electrons?
- Because electrons repel each other only.
- *Because no two electrons can share a state, so they fill higher levels once lower ones are full.
- Because the nucleus is hollow.
- Because shells are built by chemistry.
>> The exclusion principle makes electrons stack up in layers.

## 2
**The rule.** Electrons are **fermions**, particles with half-integer spin ([[spin-quantum]]). Two identical fermions cannot be in the same quantum state. Each state is fixed by quantum numbers: the energy level $n$, the shape $l$, the orientation $m$ and spin up or down. So an orbital can hold at most two electrons, with opposite spins.

**What follows.**

- **Shells:** electrons fill levels in order, which gives the periodic table's pattern ([[atomic-energy-levels]], [[electron-shells]]).
- **Chemistry:** atoms with a full outer shell, such as neon, hardly react; atoms with one electron outside a full shell, such as sodium, give it away easily ([[quantum-chemistry]]).
- **Size and solidity of matter:** squeezing atoms together forces electrons into higher states, which costs energy, so matter resists compression.
- **Metals and insulators:** electrons in a solid fill states one at a time, which decides whether it conducts ([[quantum-materials]]).

**Where you meet it.** The principle explains the order of the periodic table and what holds up white dwarf and neutron stars ([[stellar-life]]).

**What it is not.** It is not a force. No push acts on the electrons; the effect comes from the counting rules of quantum states.

**How to think about it.** Because electrons are identical, swapping two of them can change nothing you could measure, and for fermions that forces the combined wave function to flip sign. If two were in the same state, swapping them would change nothing and flip the sign at once, so the wave function must be zero. That is the exclusion principle in one line.

?? Why can an orbital hold at most two electrons?
- Orbitals are small.
- *Two electrons can share an orbital only if their spins are opposite, and no third state is available.
- Electrons attract each other.
- Because of gravity.
>> Spin has only two values, up and down.

## 3
**Counting how many electrons each shell holds.** For shell number $n$, the shape quantum number $l$ runs from 0 to $n-1$, and each $l$ gives $2l + 1$ orbitals, each holding 2 electrons.

| Shell $n$ | Orbitals ($\sum (2l+1)$) | Electron capacity |
|---|---|---|
| 1 | 1 | 2 |
| 2 | $1 + 3 = 4$ | 8 |
| 3 | $1 + 3 + 5 = 9$ | 18 |
| 4 | $1 + 3 + 5 + 7 = 16$ | 32 |

The capacity is $2n^2$.

**Building atoms by hand.**

- Helium (2 electrons): $1s^2$, shell 1 full. Very unreactive.
- Neon (10): $1s^2\,2s^2\,2p^6$, shell 2 full. Unreactive.
- Sodium (11): $1s^2\,2s^2\,2p^6\,3s^1$. The eleventh electron must start a new shell, far from the nucleus and loosely held. Sodium gives it up easily, which makes it very reactive.
- Chlorine (17): $\ldots 3s^2\,3p^5$. One space short of a full shell, so it grabs an electron.

Sodium and chlorine therefore make salt, because one atom gives an electron and the other takes it ([[chemical-bonds]]).

?? How many electrons can the third shell ($n = 3$) hold?
- 8
- *18
- 9
- 32
>> The capacity is $2n^2 = 18$.

## 4
**Machinery.** For $N$ electrons the wave function must be antisymmetric: swapping two electrons' coordinates changes its sign. The simplest way to build one is a **Slater determinant**, a determinant of single-electron orbitals. Two identical rows (two electrons in the same orbital with the same spin) make the determinant zero. The connection between spin and this symmetry is the **spin-statistics theorem**, which follows from relativistic quantum field theory.

**Fermi gas.** Even at zero temperature, electrons in a metal fill states up to the Fermi energy. For free electrons of density $n$,

$$E_F = \frac{\hbar^2}{2m}\,(3\pi^2 n)^{2/3}.$$

For copper, with $n \approx 8.5 \times 10^{28}\ \mathrm{m^{-3}}$, $E_F \approx 7$ eV, which is about 80,000 K in temperature units. That is why electrons in metals hardly absorb heat at room temperature: only those within about $k_BT$ of the top can change state.

**Degeneracy pressure and stars.** Squeezed electrons are forced into higher states, giving a pressure that does not depend on temperature. It holds up white dwarfs. Chandrasekhar (1930) showed there is a maximum mass, about 1.4 times the Sun's, above which electron pressure fails and the star collapses further. Neutron stars are held up by the same effect for neutrons, together with the strong force, up to about two to three solar masses.

**Matter stability.** Dyson and Lenard (1967) proved that the exclusion principle is what keeps the energy per particle bounded, so matter is stable and the volume grows in proportion to the number of particles. Lieb and Thirring later gave a simpler proof.

**Where AI meets it.** Methods that compute electrons must build in antisymmetry. FermiNet (Pfau and colleagues, 2020) does it with determinants whose entries are produced by a neural network, so the exclusion principle is guaranteed in the model, not learned ([[quantum-chemistry]]). The analogy to other networks is loose: symmetries built into the architecture are a general technique in machine learning, but the exclusion principle is a feature of nature, not of the network.

?? Why do electrons in a metal hardly absorb heat at room temperature?
- They are too heavy.
- *Only electrons within about $k_BT$ of the Fermi energy can move to empty states, as the rest are blocked by exclusion.
- Metals have no electrons.
- Electrons are cold.
>> Most electrons have no empty states nearby to move into.

## 5
**What is established.** The principle is built into quantum field theory, and matches every test: atoms, solids, white dwarfs and neutron stars.

**Open problems in the field.**

- **Why spin-statistics?** The theorem can be proved in relativistic quantum field theory, but physicists still look for a simpler, more intuitive reason.
- **Testing for tiny violations.** The VIP experiments at the Gran Sasso laboratory looked for atomic transitions that exclusion forbids, such as an electron dropping into an already full level in copper. They set strict limits and have found nothing.
- **Cold atoms.** DeMarco and Jin (1999) cooled potassium-40 atoms to form the first degenerate Fermi gas, in which atoms fill states in the same way as electrons in a metal. Margalit and colleagues (2021) saw suppressed light scattering from a cold lithium gas, consistent with "Pauli blocking", where a photon cannot scatter into an occupied state.
- **Matter in neutron stars.** What happens at the extreme densities in neutron stars, where exclusion competes with the strong force, is unresolved. The most massive stars measured give constraints.

**In its meeting with AI.** Neural-network wave functions (FermiNet, PauliNet in 2020) show that learned functions can respect exclusion and reach high accuracy for small molecules. Open questions include scaling to solids and large molecules, and whether the same ideas can handle the sign problem in quantum Monte Carlo ([[monte-carlo]]).

Open: why nature has fermions at all, and what limits matter at the densest extremes.

?? What did Dyson and Lenard prove in 1967?
- That electrons do not exist.
- *That without the exclusion principle, ordinary matter would not be stable.
- That stars cannot form.
- That spin has three values.
>> Exclusion keeps the energy per particle in check, so matter does not collapse.

