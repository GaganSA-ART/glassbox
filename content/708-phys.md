@@ metals-alloys
say: Metal atoms stack in layers held together by a shared sea of electrons, and adding a few foreign atoms makes those layers harder to slide, which is why steel beats pure iron.
mixup: An alloy is not a compound. The atoms of an alloy are mixed into the same metal lattice without forming a new fixed-ratio molecule, so the recipe can be varied smoothly.
real: In 1906 the German metallurgist Alfred Wilm found that an aluminium alloy with a little copper, magnesium and manganese, quenched and then left to rest for a few days, became much harder on its own. This "age hardening" gave duralumin, which was used for Zeppelin frames and then for aircraft, and it is the ancestor of the aluminium alloys in airliners today.

## 1
Picture a tray of oranges stacked neatly in layers, like a greengrocer's display. Push the top layer sideways and it slides over the one below quite easily. That is a pure metal: neat layers of identical atoms, which can slip past each other. It is why a pure gold ring bends and a pure iron nail is soft.

Now toss in a few grapefruits, a bit bigger than the oranges, at random. The layers can no longer glide so smoothly. The grapefruits get in the way, and the stack resists being pushed.

That is an **alloy**: a metal with a little of another substance mixed in, so that the layers snag. Steel is iron with a small amount of carbon. A few percent of the right ingredient can make the metal several times stronger.

?? Why does mixing a few larger atoms into a metal make it stronger?
- The new atoms are always harder than the old ones.
- *They disturb the neat layers, so the layers slide past each other less easily.
- They make the metal heavier, so it is harder to move.
- They glue the layers together with a new chemical.
>> Metal bends when its layers of atoms slip, and foreign atoms get in the way of that slipping.

## 2
A **metal** is a material in which the outer electrons of every atom are shared across the whole piece. The atoms are left as positive ions, packed in a regular pattern ([[crystals-lattices]]), and the loose electrons move between them like a sea. This is **metallic bonding**, one of the kinds of [[chemical-bonds]].

The sea explains the familiar traits of metals:

- **They conduct electricity and heat**, because the electrons are free to move.
- **They bend instead of shattering**, because layers of ions can slip while the sea keeps holding them together. A salt crystal, by contrast, cracks when layers slip, because like charges end up face to face.
- **They are shiny**, because free electrons reflect light.

An **alloy** is a mixture of a metal with other elements, usually other metals, sometimes carbon. Brass is copper with zinc. Bronze is copper with tin. Steel is iron with carbon, often with chromium, nickel or manganese too. Stainless steel has at least about 10.5% chromium, which forms a thin invisible layer of oxide that protects it from rust.

**How to think about it.** Strength is not decided only by the bonds between atoms. It is decided by how easily the layers can move, and that depends on the structure. This is the core of [[materials-science]]: change the arrangement, change the properties. The idea needs the atoms' loose outer electrons ([[electron-shells]]) and builds towards designing new materials on purpose ([[materials-discovery]]).

?? Why does a metal bend while a salt crystal cracks when you hit it?
- Metals have no bonds at all.
- *In a metal the sea of electrons keeps holding the layers together as they slip; in salt, slipping puts like charges together and the crystal breaks.
- Salt is always hotter than metal.
- Metals are made of smaller atoms.
>> Metallic bonding is not directional, so atoms can shuffle past each other without the bonding being lost.

## 3
**Why layers slip, and why alloys resist it.** Real crystals are never perfect. They contain line faults called **dislocations**: an extra half-row of atoms squeezed into the lattice. A metal does not deform by sliding a whole layer at once, which would need huge force. It deforms as dislocations move, shifting the layer one row at a time, like moving a rug by pushing a ripple along it.

Anything that blocks dislocations makes the metal stronger. There are three main ways.

| Method | What blocks the dislocation | Example |
|---|---|---|
| Solid solution | Foreign atoms of a different size distort the lattice | Zinc in copper (brass) |
| Small grains | Boundaries between crystals stop the ripple | Fine-grained steel |
| Work hardening | Hammering makes many dislocations that tangle each other | A bent paperclip gets stiffer |

**A size-mismatch calculation.** Take pure iron, with atoms about 0.248 nm apart. Carbon atoms are small (radius about 0.077 nm compared with about 0.124 nm for iron), so they sit in the gaps between iron atoms, which squeezes the lattice around each one. Pure iron yields at roughly 100 MPa or less. Adding about 0.2% carbon gives a mild steel that yields at around 250 MPa, and heat-treated high-carbon steels reach well over 1000 MPa. A small change in make-up, a very large change in strength.

**Grain size.** The Hall-Petch relationship says the yield strength rises as grains get smaller:

$$\sigma_y = \sigma_0 + \frac{k}{\sqrt{d}}$$

where $d$ is the grain diameter. Halve $d$ and you multiply the extra strength by $\sqrt{2} \approx 1.41$. If a metal with $\sigma_0 = 50$ MPa and $k = 0.5$ MPa·m$^{1/2}$ has grains of $d = 100\,\mu\text{m} = 10^{-4}$ m, then $k/\sqrt{d} = 0.5 / 0.01 = 50$ MPa, so $\sigma_y = 100$ MPa. At $d = 25\,\mu\text{m}$ the extra term is $0.5 / 0.005 = 100$ MPa, giving 150 MPa.

?? Using the Hall-Petch example above, what happens to the extra strength term when the grain diameter drops from 100 micrometres to 25 micrometres?
- It stays the same.
- It halves.
- *It doubles, from 50 MPa to 100 MPa.
- It rises by a factor of sixteen.
>> The term scales with one over the square root of the diameter, and a quarter of the diameter gives a square root of one half, so the term doubles.

## 4
**Under the hood (specialist).** Plastic deformation is carried by dislocations, and the theoretical strength of a perfect crystal is far above what metals really show. Taylor, Orowan and Polanyi proposed dislocations independently in 1934 to explain that gap. A rough ideal shear strength is $G/10$ to $G/30$, where $G$ is the shear modulus. For iron, with $G$ near 80 GPa, that suggests several GPa, but real iron yields at a hundred MPa or so.

The strengthening mechanisms add up roughly like this:

$$\sigma_y \approx \sigma_0 + \Delta\sigma_{ss} + \Delta\sigma_{gb} + \Delta\sigma_{d} + \Delta\sigma_{p}$$

for solid solution, grain boundary, dislocation density and precipitate terms. Precipitates are tiny particles of a second phase that dislocations must cut through or bend around (the Orowan mechanism), with stress rising as the particles get closer together. **Age hardening**, the mechanism behind Wilm's duralumin, works like this: heat the alloy so the extra copper dissolves, quench it fast to trap the copper in the lattice, then let it age so that nanometre-sized copper-rich clusters form. These clusters are the best obstacles.

Measurement methods include tensile tests (stress against strain), hardness tests by indentation, X-ray diffraction to find the phases present, and electron microscopy to see grains, precipitates and dislocations directly.

**Limits.** Hall-Petch breaks down at very small grain sizes (a few tens of nanometres), where the metal can start to get softer because grain boundaries themselves slide. Stronger often means less ductile, and a trade-off between strength and toughness runs through all metals design. Heat, radiation and corrosion also wear away the structures that give strength.

**Where AI meets it.** The number of possible alloy recipes is enormous: with 5 elements chosen from 60, and compositions varied in 5% steps, the space runs to billions of candidates before processing routes are even counted. That is why alloy design is a search problem for [[materials-discovery]]. Machine-learning models trained on measured properties can suggest which recipe to try next, and [[bayes-opt]] is used to pick experiments that teach the most. Neural networks trained on quantum-mechanical calculations ([[computational-chem]]) are also used to predict crystal stability. The connection is practical, but the analogy ends there: a model can rank recipes, yet strength still depends on processing, grain structure and defects that are hard to put in a database.

?? What does age hardening do inside an alloy such as duralumin?
- It melts the alloy so it can be cast.
- It removes all foreign atoms.
- *It lets tiny particles of a second phase form, and these block moving dislocations.
- It makes grains larger.
>> The aged alloy is filled with nanometre-sized clusters that dislocations struggle to pass, so it is much harder.

## 5
**Open problems in metals.** Classic alloys have one main element with small additions. In 2004 two groups, Yeh and colleagues in Taiwan and Cantor and colleagues in the UK, independently published alloys with several elements in near-equal proportions, now called **high-entropy alloys**. The idea was that the high mixing entropy might stabilise a single simple crystal instead of a messy set of phases. Some, such as the Cantor alloy of iron, chromium, manganese, cobalt and nickel, show unusual toughness at very low temperatures. Whether entropy is really the reason for their stability, and how often they beat conventional alloys on cost and performance, is still debated.

Other open questions are predicting how metals fail by fatigue and hydrogen embrittlement from the atoms upwards, designing alloys that recycle well (mixed scrap loses value because impurities cannot be removed), and making metals by 3D printing with reliable microstructure.

**Open problems where metals meet AI.** In 2023, Merchant and colleagues at Google DeepMind reported a graph neural network ([[gnn]]) approach that predicted around 2.2 million new crystal structures, of which about 380,000 were judged stable by calculation. Soon after, Szymanski and colleagues described an autonomous laboratory that tried to make dozens of those predicted compounds by robot. Critics, including Leeman and colleagues (2024), argued that several claimed new materials were not demonstrated to be new or correctly identified from the diffraction data. The disagreement shows the real gap: predicting that a crystal is stable on paper is not the same as making it, proving it and showing it is useful.

What remains unknown is how to predict, not just the ideal crystal, but the messy real material: its grains, defects and history. That is where strength actually lives.

?? What did the 2023 crystal-prediction work and the criticism that followed show?
- AI cannot predict anything about materials.
- All the predicted crystals were made and checked straight away.
- *Predicting that a material is stable on paper is a different job from making it and proving it is new and useful.
- High-entropy alloys were invented by AI.
>> Calculations can list candidates quickly, but synthesis and identification in the lab are slower and harder to judge.

@@ carbon-chemistry
say: Carbon atoms can make four bonds and bond strongly to each other, so they build chains, rings and branched frameworks of almost any size, which is why life is built from them.
mixup: Organic does not mean natural or healthy. In chemistry it simply means carbon-based, so plastic, petrol and aspirin are all organic compounds, whether made by a plant or a factory.
real: In 1828 the German chemist Friedrich Wöhler heated ammonium cyanate, a compound thought of as mineral, and obtained urea, which is found in urine. It was an early case of a substance from living things being made from non-living starting material, and it is often cited as a blow to the belief that organic compounds needed a special life force, though historians note that this belief faded only gradually.

## 1
Think of Lego bricks that each have exactly four studs, and every stud can grip another brick tightly. With those, you could build a straight line, a loop, a branching tree, even a cage. Few other bricks give you so much freedom.

**Carbon** is that brick. Each carbon atom has four places where it can grab on to another atom, and its grip on other carbon atoms is strong but not stuck forever. So carbon can make long chains of hundreds of atoms, rings of five or six, and elaborate branching shapes.

Life needs molecules that are big, stable, varied and able to change. Carbon's four-grip hand supplies all of that. That is why your sugars, fats, proteins and DNA are all built on a carbon skeleton, and why fuels, medicines and plastics are too.

?? Why can carbon build so many different molecules?
- It is the lightest element.
- *Each carbon atom forms four bonds and bonds strongly to other carbon atoms, so it can make chains, rings and branches.
- It is the most common element in the universe.
- It is the only element that forms bonds.
>> Four bonds per atom, and carbon-carbon bonds that are strong and stable, give almost unlimited ways to join atoms.

## 2
**Carbon chemistry** (organic chemistry) is the study of compounds built around carbon, almost always bonded to hydrogen and often to oxygen, nitrogen, sulfur or halogens. Carbon has four outer electrons, so it needs four more to fill its outer shell ([[electron-shells]]) and does so by sharing electrons in four covalent [[chemical-bonds]].

Three facts carry most of the subject:

- **Carbon-carbon bonds are strong and carbon can join to itself in single, double or triple bonds**, so chains, rings and branches are all possible.
- **The four bonds point in set directions**, so shape matters ([[molecular-shape]]). Four single bonds point to the corners of a tetrahedron. A double bond holds its atoms flat.
- **Small changes in structure change behaviour a lot.** Ethanol and dimethyl ether have the same atoms ($\text{C}_2\text{H}_6\text{O}$) arranged differently, one a liquid you can drink and the other a gas at room temperature.

Groups of atoms with a characteristic behaviour, called **functional groups**, let chemists predict what a molecule will do: an alcohol group $-\text{OH}$, a carboxylic acid $-\text{COOH}$, an amine $-\text{NH}_2$.

**How to think about it.** Organic chemistry is a construction kit with rules. Learn the bricks (carbon and its neighbours), the joints (bonds and their shapes) and the standard attachments (functional groups) and you can read nearly any molecule. It is the base for [[polymers]], and its rules are the daily business of [[drug-discovery]].

?? Ethanol and dimethyl ether both have the formula C2H6O. What does this show?
- They are the same substance.
- *The same atoms can be joined in different ways, and the arrangement changes the properties.
- Carbon cannot form stable bonds.
- Formulas are always enough to identify a molecule.
>> These two molecules are isomers: same atoms, different structure, different behaviour.

## 3
**Building the simplest hydrocarbons by hand.** A hydrocarbon has only carbon and hydrogen. Each carbon needs four bonds in total.

| Carbons | Name | Formula | Structure |
|---|---|---|---|
| 1 | methane | $\text{CH}_4$ | one carbon with four hydrogens |
| 2 | ethane | $\text{C}_2\text{H}_6$ | $\text{CH}_3-\text{CH}_3$ |
| 3 | propane | $\text{C}_3\text{H}_8$ | $\text{CH}_3-\text{CH}_2-\text{CH}_3$ |
| 4 | butane | $\text{C}_4\text{H}_{10}$ | $\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{CH}_3$ |

A pattern appears: for a chain with $n$ carbons and only single bonds, the number of hydrogens is $2n + 2$. Check with $n = 4$: $2 \times 4 + 2 = 10$. Yes.

**Counting bonds for a double bond.** Ethene is $\text{C}_2\text{H}_4$, written $\text{CH}_2=\text{CH}_2$. Each carbon has two bonds to hydrogen and a double bond (counting as two) to the other carbon: $2 + 2 = 4$. The molecule has two fewer hydrogens than ethane, and the double bond is a site where new atoms can join. This is how plastics are made from it ([[polymers]]).

**Branching.** Butane can be rearranged into 2-methylpropane, also $\text{C}_4\text{H}_{10}$: three carbons in a chain with a $\text{CH}_3$ branch on the middle one. Both satisfy four bonds per carbon. These are **isomers**. Pentane, $\text{C}_5\text{H}_{12}$, has three isomers, and the count grows quickly with size: decane, $\text{C}_{10}\text{H}_{22}$, has 75.

?? How many hydrogens does a single-bonded carbon chain with 6 carbons have, using 2n + 2?
- 12
- *14
- 16
- 8
>> 2 × 6 + 2 = 14, which is the formula of hexane, C6H14.

## 4
**Under the hood (specialist).** Carbon's behaviour comes from orbital **hybridisation**. In a simple model, the one $s$ and three $p$ orbitals of carbon mix into four equal $sp^3$ orbitals pointing to the corners of a tetrahedron, at about 109.5 degrees. Mixing one $s$ with two $p$ gives three flat $sp^2$ orbitals at 120 degrees plus one leftover $p$ orbital that overlaps sideways to form the second bond of a double bond (a $\pi$ bond). Mixing one $s$ with one $p$ gives straight $sp$ orbitals for triple bonds. Hybridisation is a convenient bookkeeping model and not a physical process; calculations in [[quantum-chemistry]] give the same shapes without invoking it.

Carbon's special position comes from bond energies (approximate, in kJ/mol): C-C about 350, C-H about 410, C-O about 360, C=C about 610. Silicon, the element below carbon, has Si-Si about 220, and Si-O about 450, so silicon chains are weaker than silicon-oxygen, and silicon prefers to form silica and silicates. That is part of why rock is silicon and life is carbon. Carbon's compounds are also **kinetically stable**: a fuel can sit in air for years because there is a large energy barrier ([[activation-energy]]) to its reaction with oxygen even though the reaction releases a lot of energy.

**Methods.** Chemists identify organic molecules by mass spectrometry (molecular mass), infrared spectroscopy (functional groups), and nuclear magnetic resonance (how atoms are connected) ([[analysis-chem]]). They build molecules by **synthesis**, in which each step needs a known reaction and a good yield, and they plan routes backwards from the target (**retrosynthesis**, a method set out by E. J. Corey in the 1960s).

**Limits.** The number of drug-sized organic molecules is estimated at around $10^{60}$, a huge unexplored space. Mixtures, stereochemistry (mirror-image forms that can act very differently in the body) and the cost of making each new compound limit what can be tested.

**Where AI meets it.** Molecules are graphs of atoms and bonds, so [[gnn|graph neural networks]] are a natural fit for predicting properties. Models that treat a molecule as a text string (the SMILES notation) borrow ideas from language models ([[transformer]], [[tokens]]). Both are used in [[drug-discovery]] to propose and screen candidates. A looser point: a SMILES string is like a sentence, but real chemistry has rules such as valence and ring strain that a text model only learns approximately, which is why some generated molecules cannot be made.

?? Why does life use carbon rather than silicon as its main building block?
- Silicon does not exist on Earth.
- *Carbon bonds strongly to itself and to hydrogen, oxygen and nitrogen, giving stable and varied chains, while silicon prefers to bond with oxygen and forms rock.
- Silicon is too heavy to move in water.
- Carbon has more electrons than silicon.
>> Carbon-carbon chains are strong and flexible; silicon-silicon chains are weaker and silicon-oxygen bonds win out.

## 5
**Open problems in the field.** Why is life based on carbon and the particular molecules it uses? Carbon is a leading candidate because of its bond strengths, but whether life elsewhere must be carbon-based is unknown. The route from simple molecules to the first self-copying systems is still unsolved. Miller and Urey in 1953 showed that amino acids form when sparks pass through a mixture of simple gases that models took to represent the early Earth. The mix of gases they used is now thought to be unlike the early atmosphere, but later work shows that similar building blocks can form in other settings. How they became organised into living cells remains the central open question of the origin of life.

In practice, other open problems are making complex molecules in fewer steps and with less waste, and controlling the exact 3D shape of products. A cheaper route to a medicine can mean cheaper access to it.

**Open problems where it meets AI.** Segler, Preuss and Waller (2018) combined a neural network with tree search to plan synthesis routes and reported that chemists could not reliably tell their proposed routes from published ones in a blind comparison. Since then, models that plan routes have become tools, but they still suggest steps that fail in the lab. Jumper and colleagues (2021) showed that AlphaFold could predict protein structures from sequences to near-experimental accuracy for many proteins ([[protein-folding]]), and Abramson and colleagues (2024) extended the approach to complexes with other molecules, including small organic ligands and nucleic acids. Whether such models truly capture the physics, or mostly pattern-match to known examples, is under active study, especially for new molecules unlike those in the training data.

Unknown: whether AI can propose truly new chemistry, such as reactions unlike any it was trained on, and how to learn from the large number of failed experiments that are rarely published.

?? What did Wöhler's 1828 synthesis of urea show?
- That urea is poisonous.
- *That a substance made by living things could be made from non-living starting material, weakening the idea of a special life force.
- That carbon forms five bonds.
- That all organic compounds are easy to make.
>> It was an early demonstration that organic compounds obey the same chemistry as everything else.

@@ polymers
say: A polymer is a very long molecule built by joining thousands of small repeating units, and the length and arrangement of the chains decide whether the material is a bottle, a rope or a rubber band.
mixup: Plastic is not one material. Polymers range from rigid to stretchy and from meltable to never-melting, depending on chain length, branching and links between chains. Also, many polymers are natural: cotton, wool, DNA and proteins.
real: In the 1920s Hermann Staudinger argued that rubber, starch and similar materials were truly long chains held by ordinary covalent bonds, which he called macromolecules, against a common view that they were clumps of small molecules. He won the Nobel Prize in Chemistry in 1953. In 1935 Wallace Carothers at DuPont made the first nylon, and nylon stockings went on sale in 1940.

## 1
Take a box of paper clips and hook them one to the next. A single clip is flimsy and small. A chain of a thousand is a rope: it can be coiled, tangled, pulled and knotted.

A **polymer** is exactly that, made of molecules. A small molecule, the **monomer**, joins to the next, and the next, until it forms a chain thousands of units long. Poly means many, mer means part.

The remarkable thing is how much depends on the chain. Short chains of the same unit are a thin wax. Very long chains are tough plastic. Chains lightly linked to each other give stretchy rubber. Chains lined up in the same direction give strong fibre, like fishing line.

The nylon in a rope, the polythene in a bag and the protein in your hair are cousins.

?? Why can the same small unit give a wax in one case and a tough plastic in another?
- The unit changes into a different atom.
- *The number of units in the chain and how the chains pack and link together change the properties.
- Wax is not made of molecules.
- Tough plastics have no chains.
>> Chain length and arrangement control how the chains tangle and stick, which sets strength and stiffness.

## 2
A **polymer** is a molecule made by joining many repeating units, called monomers, usually with strong covalent bonds ([[chemical-bonds]]). Most synthetic ones are chains of carbon atoms, which is why [[carbon-chemistry]] is the starting point.

There are two main ways to build a chain.

- **Addition polymerisation.** Monomers with a double bond open it up and join end to end. Ethene becomes polythene (polyethylene). Nothing is lost, and the whole monomer ends up in the chain.
- **Condensation polymerisation.** Two kinds of monomer join and release a small molecule, often water, at each link. Nylon and polyester are made this way, and so are proteins, where amino acids join with loss of water.

Three features set the properties:

- **Chain length.** Longer chains tangle more and make tougher materials.
- **Branching and packing.** Straight chains pack closely and make dense, stiff plastic. Branched chains pack loosely and make soft, flexible plastic.
- **Cross-links.** Bridges between chains stop them flowing. Lightly cross-linked is rubber; heavily cross-linked is a hard solid that will not melt, such as the resin in a circuit board.

Plastics that soften when heated are **thermoplastics**; those that set permanently are **thermosets**.

**How to think about it.** A polymer is a bowl of spaghetti. The strands are strong; the properties come from how they tangle, align and stick. The sticking between chains is [[intermolecular]] forces, much weaker than the bonds inside, and it decides when a plastic softens. Natural polymers include the proteins and DNA in living things ([[dna-structure]], [[protein-structure]]).

?? What is the difference between a thermoplastic and a thermoset?
- Thermoplastics are natural and thermosets are man-made.
- *A thermoplastic softens when heated and can be reshaped; a thermoset has cross-links and sets permanently.
- Thermosets are always stretchy.
- There is no difference.
>> Cross-links between chains in a thermoset stop the chains moving past each other, so it will not melt and reshape.

## 3
**Counting the chain.** Polythene is made from ethene, $\text{C}_2\text{H}_4$, which has a molar mass of $2 \times 12 + 4 \times 1 = 28$ g/mol. If a chain has a **degree of polymerisation** of 5,000 (5,000 units), its mass is about $5{,}000 \times 28 = 140{,}000$ g/mol. That is the sort of size of the polythene in carrier bags. A water molecule is 18 g/mol, so one polymer chain weighs as much as roughly 7,800 water molecules.

**Not all chains are the same length.** Real polymer samples are mixtures. Suppose a tiny sample has chains of three sizes:

| Chains | Mass of each chain (g/mol) |
|---|---|
| 2 | 10,000 |
| 3 | 20,000 |
| 5 | 30,000 |

The **number-average** molar mass counts each chain once: $\bar{M}_n = (2 \times 10{,}000 + 3 \times 20{,}000 + 5 \times 30{,}000)/10 = 230{,}000/10 = 23{,}000$ g/mol.

The **weight-average**, $\bar{M}_w = \sum N_i M_i^2 / \sum N_i M_i$, favours heavier chains: numerator $2 \times 10^8 + 3 \times 4 \times 10^8 + 5 \times 9 \times 10^8 = 2 \times 10^8 + 12 \times 10^8 + 45 \times 10^8 = 59 \times 10^8$. Denominator $= 230{,}000$. So $\bar{M}_w = 59 \times 10^8 / 230{,}000 \approx 25{,}650$ g/mol.

The ratio $\bar{M}_w / \bar{M}_n = 25{,}650/23{,}000 \approx 1.12$ is the **dispersity**. A value of 1 would mean all chains are identical; real plastics are usually well above 1, and values of 2 or more are common.

**Nylon-6,6 by condensation.** Hexanediamine reacts with adipic acid, and each link releases one molecule of water. To get long chains you need exactly equal numbers of the two kinds of group; a small excess of one stops chains growing, so the mixture must be balanced precisely.

?? In the sample table, why is the weight-average molar mass larger than the number-average?
- It uses a heavier balance.
- *It gives more weight to the heavier chains, which pull the average up.
- The table has an error.
- It counts each chain twice.
>> The weight-average multiplies each chain by its own mass again, so the larger chains count for more.

## 4
**Under the hood (specialist).** Mechanisms matter. In **free-radical chain growth**, an initiator makes a radical that attacks a monomer's double bond, adding one unit at a time in milliseconds. In **step growth** (condensation), any two reactive ends can meet, so chains grow slowly and long chains appear only at very high conversion. The Carothers equation gives the degree of polymerisation for step growth:

$$X_n = \frac{1}{1 - p}$$

where $p$ is the fraction of reactive groups that have reacted. At $p = 0.95$, $X_n = 20$. At $p = 0.99$, $X_n = 100$. At $p = 0.999$, $X_n = 1000$. Very high conversion is therefore needed, which is why purity matters.

**Chain shapes.** An ideal flexible chain wanders like a random walk: its typical size grows as $R \approx b\sqrt{N}$, where $b$ is the length of a segment and $N$ the number of segments. Real chains in a good solvent swell and scale closer to $N^{0.588}$ (the Flory exponent of 3/5 is a good approximation). Paul Flory, who won the Nobel Prize in Chemistry in 1974, developed much of this theory and the first thermodynamic description of polymer solutions (Flory-Huggins theory).

**Glass transition.** Amorphous polymers do not melt sharply. At the glass transition temperature $T_g$, they change from hard and glassy to soft and rubbery as chain segments begin to move. Polystyrene has $T_g$ near 100 °C, so it is rigid at room temperature, while natural rubber has $T_g$ well below zero, so it is stretchy. Semi-crystalline plastics such as polythene also have a true melting point for their ordered regions.

Measurement methods include gel permeation chromatography (sorting chains by size), differential scanning calorimetry (finding $T_g$ and melting), tensile testing and rheology.

**Limits.** Thermodynamic theories describe idealised chains. Entanglement and the slow dynamics of long chains (reptation, proposed by de Gennes in the 1970s) are well described only in simple cases. Recycling is hard because mixed plastics cannot be separated cleanly and each reprocessing shortens chains.

**Where AI meets it.** Proteins are polymers in which the monomers are twenty kinds of amino acid, so predicting how a chain folds ([[protein-folding]]) is a polymer problem, and it is where machine learning has had one of its biggest scientific successes. Designing synthetic polymers is harder: there are far fewer data, they are mixtures rather than single molecules, and properties depend on processing. Models for polymer properties therefore have to deal with uncertain labels. The match to AI is useful but loose: a protein has an exact sequence; a plastic has a distribution of lengths.

?? What does the Carothers equation tell you about step-growth polymerisation?
- Long chains form early, at low conversion.
- *Very high conversion of the reactive groups is needed to get long chains.
- The chain length is independent of conversion.
- Chains always have exactly 100 units.
>> With X_n = 1/(1 - p), chains only become long as p gets close to 1.

## 5
**Open problems in the field.** Plastic waste is the large practical issue: about 400 million tonnes of plastic are made each year, and only a small fraction is recycled. Mechanical recycling shortens chains and mixes additives. Chemical recycling that breaks polymers back into monomers is promising but expensive. Yoshida and colleagues (2016) reported a bacterium, *Ideonella sakaiensis*, with enzymes that break down PET, and enzymes have since been engineered to work faster, but scaling to industrial waste is difficult.

Another line of work is **vitrimers**. Leibler and colleagues (2011) showed cross-linked polymers whose links can swap partners on heating, so that the material behaves like a thermoset at use temperature but can flow and be reshaped like a thermoplastic when hot. Whether such materials can be made cheaply and last long enough for everyday products is open.

**Open problems where it meets AI.** Ramprasad and colleagues (2017) reviewed machine learning in materials informatics, with polymers as one worked example: models trained on known or calculated property data, using fingerprints of the chemical fragments in a polymer, can estimate the properties of new polymers and so cut the number of experiments needed. Progress is limited by data: polymer databases are small compared with those for small molecules, and measurements depend on how a sample was made. Models for proteins, which are polymers with precise sequences, are far ahead of models for plastics, which have broad length distributions and varied processing. How to represent a disordered mixture of chains for a learning model is unresolved.

Unknown: how to design a polymer from scratch with a target set of properties and also be sure it can be recycled or degraded at the end of its life.

?? What makes vitrimers unusual?
- They are made only from natural materials.
- *Their cross-links can swap partners on heating, so they hold shape like thermosets but can be reshaped like thermoplastics.
- They never contain chains.
- They dissolve in water.
>> Exchangeable links let the network rearrange when hot while staying cross-linked.

@@ moles
say: A mole is a fixed, enormous number of particles, about 6.022 × 10^23, chosen so that a mole of any substance weighs its relative mass in grams, which lets you count atoms by weighing them.
mixup: A mole is a number, like a dozen, not a mass or a volume. A mole of feathers and a mole of lead contain the same number of particles, but they do not weigh the same.
real: In 2019 the International System of Units was redefined so that the mole is fixed by an exact number: one mole contains exactly 6.02214076 × 10^23 elementary entities. Before that, the mole was defined through the mass of carbon-12, and the number had to be measured. Part of the measurements that led to the new value counted atoms in near-perfect spheres of silicon.

## 1
Suppose you want to know how many rice grains are in a sack, and counting them one by one would take years. You could weigh one grain, weigh the sack, and divide. Weighing stands in for counting.

Chemists have exactly this problem, but with atoms, which are far too small to see or count. So they use a trick. They pick a very large number of atoms and call it one **mole**, in the same way that twelve of something is a dozen. Then they choose the number so that a mole of any substance weighs a convenient amount in grams.

One mole of carbon weighs about 12 grams. One mole of water weighs about 18 grams. Put a pinch of salt on a scale and you can say how many particles are in it without seeing one.

?? What does a mole let a chemist do?
- See atoms with an ordinary microscope.
- *Count particles by weighing a sample.
- Make atoms lighter.
- Turn one element into another.
>> Because a mole is a fixed number of particles with a known mass, mass tells you how many particles there are.

## 2
A **mole** is the amount of substance that contains exactly $6.02214076 \times 10^{23}$ particles. The number is called the **Avogadro constant**, $N_A$, written 6.022 × 10²³ in everyday work. The particles can be atoms, molecules, ions or electrons, so you must say which: a mole of oxygen atoms is different from a mole of oxygen molecules (which are $\text{O}_2$).

The link to mass is the **molar mass**: the mass in grams of one mole. It has the same number as the relative atomic or molecular mass found from the periodic table ([[periodic-table]]):

- Carbon: 12 g/mol
- Water, $\text{H}_2\text{O}$: $2 \times 1 + 16 = 18$ g/mol
- Table salt, NaCl: $23 + 35.5 = 58.5$ g/mol

The central formula is

$$n = \frac{m}{M}$$

where $n$ is the amount in moles, $m$ the mass in grams and $M$ the molar mass.

**Why it matters.** Atoms react in whole-number ratios, but they are far too small to handle one at a time. The mole turns "two atoms of this per atom of that" into "two moles of this per mole of that", which you can weigh out. It is the bridge from the invisible world of [[atoms-structure]] to the lab bench, and the mass of each substance comes from the [[elements-compounds]] it is made of.

**How to think about it.** A mole is a counting unit, just like a dozen. The only unusual thing is its size, chosen so the numbers on the periodic table double as grams per mole. It sets up the next steps: the balanced [[chem-equations|equation]] and [[stoichiometry]].

?? Which has more molecules: 18 g of water or 44 g of carbon dioxide (molar masses 18 and 44 g/mol)?
- The carbon dioxide, because it is heavier.
- The water, because it is lighter.
- *Neither: each is exactly one mole, so they have the same number.
- It depends on the temperature.
>> 18/18 = 1 mol and 44/44 = 1 mol, so both contain 6.022 × 10^23 molecules.

## 3
**Three conversions, by hand.**

**1. Mass to moles.** How many moles are in 9 g of water? $n = 9 / 18 = 0.5$ mol.

**2. Moles to particles.** How many water molecules is that? $0.5 \times 6.022 \times 10^{23} = 3.011 \times 10^{23}$ molecules.

**3. Atoms inside.** Each water molecule has 3 atoms (two hydrogen, one oxygen), so there are $3 \times 3.011 \times 10^{23} \approx 9.03 \times 10^{23}$ atoms in that 9 g.

**A second example with a bigger molecule.** A 5.85 g spoonful of salt: $n = 5.85 / 58.5 = 0.100$ mol. That is $0.100 \times 6.022 \times 10^{23} = 6.02 \times 10^{22}$ formula units of NaCl, each made of one sodium ion and one chloride ion, so $1.2 \times 10^{23}$ ions in total.

**Going the other way.** How much does 0.25 mol of carbon dioxide ($\text{CO}_2$, 44 g/mol) weigh? $m = n \times M = 0.25 \times 44 = 11$ g.

**Solutions.** Concentration is often written in moles per litre (mol/L, called molarity). Dissolve 0.1 mol of salt in 2 litres of water-based solution and the concentration is $0.1 / 2 = 0.05$ mol/L.

| Question | Formula | Example |
|---|---|---|
| Moles from mass | $n = m/M$ | 9 g / 18 g/mol = 0.5 mol |
| Mass from moles | $m = nM$ | 0.25 mol × 44 = 11 g |
| Particles from moles | $N = nN_A$ | 0.5 × 6.022 × 10²³ |
| Concentration | $c = n/V$ | 0.1 mol / 2 L = 0.05 mol/L |

?? How many moles are in 36 g of water (18 g/mol)?
- 0.5
- 1
- *2
- 648
>> n = m/M = 36 / 18 = 2 mol.

## 4
**Under the hood (specialist).** The older definition set one mole as the number of atoms in 12 g of carbon-12, with the unit of atomic mass defined as one twelfth of a carbon-12 atom. The Avogadro constant then had to be measured. After 2019 the number is fixed exactly and the mass of a mole of carbon-12 is no longer exactly 12 g but equals it to within a few parts in a billion, because it is now an experimental value.

How was the number measured? One precise route counts atoms in a perfect crystal. For a single crystal of silicon, X-ray interferometry gives the spacing of atoms in the lattice ([[crystals-lattices]]), which fixes the volume of the unit cell (8 atoms per cubic cell). Then:

$$N_A = \frac{8\, M_{\text{Si}}\, V_{\text{sphere}}}{a^3\, m_{\text{sphere}}}$$

where $M_{\text{Si}}$ is the molar mass of the silicon (measured by mass spectrometry for the isotope mix), $a$ the cell edge, $V_{\text{sphere}}$ the volume and $m_{\text{sphere}}$ the mass of a kilogram-sized sphere polished to be almost perfectly round. Such spheres were made from silicon enriched in silicon-28 to cut the uncertainty from the isotope mix. The result fed into the 2019 redefinition, which fixed both $N_A$ and the Planck constant ([[units-si]]).

Historic routes: Loschmidt in 1865 estimated the size of molecules from gas theory, and Perrin in 1908 to 1909 got $N_A$ from how fast tiny particles in water jiggle (Brownian motion) and settle, which helped win the argument that atoms are real. The number is named for Avogadro, who proposed in 1811 that equal volumes of gases contain equal numbers of molecules, but he never knew its value.

**Practical points.** Moles are exact counting; mass-based work needs good balances and attention to purity, hydration (does the salt hold water?) and the isotope mix of the element. For gases at the same temperature and pressure, one mole occupies the same volume: about 24 litres at room temperature and ordinary pressure.

**Limits.** The molar mass of an element is a weighted average over isotopes, so the "same" element from different sources can differ slightly. Polymers and mixtures have no single molar mass ([[polymers]]).

?? Why can silicon spheres be used to measure the Avogadro constant?
- Silicon atoms are the lightest.
- *In a near-perfect crystal the number of atoms in a measured mass can be worked out from the lattice spacing and the volume.
- Silicon reacts with oxygen in a known ratio.
- Silicon has an atomic number of 6.
>> Counting unit cells in a measured sphere gives a count of atoms, which links number to mass.

## 5
**Open problems in the field.** The mole is a settled definition, and the open work is in measurement. One question is whether the realisation of the kilogram through the Planck constant and the realisation through counting atoms in silicon agree at the best attainable precision. Both routes are now used, and their agreement is a test of whether the constants and the theory fit together. A small disagreement could point to a flaw in a measurement.

A second discussion is educational and conceptual. Many students struggle because a mole mixes a count with a mass. Some metrologists have argued that the mole should be treated as just a number (like a dozen), with the unit becoming a name for a very large count. Under the 2019 rules, this is nearly what it is. Others point out that amount of substance is a separate base quantity in the SI, and that keeping the name matters for clarity. The debate concerns how to teach and define, not what is true.

Third, there is the problem of counting what is not simple: macromolecules, nanoparticles and isotopic mixtures all complicate "one mole of X". Measuring amounts of such objects with a traceable link to the SI is an active area of metrology.

**Where it meets AI.** This idea has no direct link to AI. The mole is a unit of counting, and the main place it shows up in machine learning for chemistry is as bookkeeping in the data: reaction records need correct amounts and units for a model to learn anything about yield or conditions. Errors in units and in amounts are a common source of noise in chemical databases.

Unknown: whether a future redefinition will treat "amount of substance" differently, and how to trace counting for non-simple materials.

?? What changed about the mole in 2019?
- Its value was changed from 6 × 10^23 to 10^24.
- It was dropped from the SI.
- *The Avogadro number was fixed as an exact value, instead of being measured from the mass of carbon-12.
- It became a unit of mass.
>> After 2019, one mole is defined as exactly 6.02214076 × 10^23 entities.

@@ chem-equations
say: A chemical equation records which substances go in and come out of a reaction, and it must balance, with the same number of each kind of atom on both sides, because atoms are rearranged and never created or destroyed.
mixup: Balancing changes the number in front of a formula (the coefficient), never the small numbers inside it. Changing a subscript changes which substance you are writing about.
real: In the 1770s and 1780s the French chemist Antoine Lavoisier weighed substances before and after they reacted in sealed vessels and found that the total mass did not change. He also showed that burning is a reaction with oxygen, not the release of a substance called phlogiston. His 1789 textbook set out mass conservation as a working rule for chemistry.

## 1
Think of a recipe card for building with Lego. You have a pile of bricks on the left, and a model on the right. Every brick in the model must come from the pile, and every brick in the pile must end up in the model. None disappears and none appears from nowhere. You only rearrange.

A chemical reaction is the same. Atoms are the bricks. When wood burns or iron rusts, the atoms are not destroyed. They are rearranged into new substances.

A **chemical equation** is a shorthand for the card. It lists what you start with, an arrow, and what you finish with. For the equation to be true, the number of bricks of each colour must match on both sides. Balancing an equation is just checking that nothing has gone missing.

?? Why must the atoms on each side of an equation match?
- Because equations look neater that way.
- *Atoms are rearranged in a reaction and are never created or destroyed.
- Because the arrow means equals.
- Because heavy atoms turn into light ones.
>> Conservation of atoms means each element appears in the same amount before and after.

## 2
A **chemical equation** shows the **reactants** (what you start with), an arrow, and the **products** (what forms). Each substance is written with its formula (the make-up of [[elements-compounds]]), and a number in front, the **coefficient**, tells how many of that unit take part.

Example, burning hydrogen:

$$2\,\text{H}_2 + \text{O}_2 \rightarrow 2\,\text{H}_2\text{O}$$

Count the atoms. Left: 4 H and 2 O. Right: 4 H and 2 O. It balances.

Two kinds of numbers, two different jobs:

- **Coefficients** (big numbers in front) say how many molecules. You may change them when balancing.
- **Subscripts** (small numbers in the formula) say how many atoms are in one molecule. You must not change them, because $\text{H}_2\text{O}$ is water and $\text{H}_2\text{O}_2$ is a different substance, hydrogen peroxide.

State symbols are often added: (s) solid, (l) liquid, (g) gas, (aq) dissolved in water.

**Why it matters.** Every reaction from baking soda in a cake to steel-making can be written as an equation. A balanced equation tells you the **ratios** in which substances react, which is the first step towards working out amounts ([[moles]], [[stoichiometry]]). Equations also sort reactions into families ([[reaction-types]]).

**How to think about it.** An equation is bookkeeping for atoms, like a ledger in which debits equal credits. That is conservation of mass in the form of a method.

?? In 2 H2O, what does the small 2 in H2 mean, and what does the big 2 mean?
- Both mean two molecules.
- *The small 2 says two hydrogen atoms per molecule, and the big 2 says two molecules.
- The small 2 can be changed when balancing.
- The big 2 says the molecule has two atoms of oxygen.
>> The subscript is part of the substance's identity, while the coefficient counts how many units react.

## 3
**Balancing by hand: burning propane.** Unbalanced: $\text{C}_3\text{H}_8 + \text{O}_2 \rightarrow \text{CO}_2 + \text{H}_2\text{O}$.

1. **Balance carbon first.** The left has 3 C. So put 3 in front of $\text{CO}_2$: 3 C on the right.
2. **Balance hydrogen next.** The left has 8 H. Each $\text{H}_2\text{O}$ has 2 H, so put 4 in front of $\text{H}_2\text{O}$: 8 H.
3. **Balance oxygen last.** The right now has $3 \times 2 + 4 \times 1 = 10$ O atoms. Each $\text{O}_2$ gives 2, so put 5 in front of $\text{O}_2$.

$$\text{C}_3\text{H}_8 + 5\,\text{O}_2 \rightarrow 3\,\text{CO}_2 + 4\,\text{H}_2\text{O}$$

**Check.**

| Atom | Left | Right |
|---|---|---|
| C | 3 | 3 |
| H | 8 | 8 |
| O | $5 \times 2 = 10$ | $3 \times 2 + 4 = 10$ |

**A trickier case: rusting.** $\text{Fe} + \text{O}_2 \rightarrow \text{Fe}_2\text{O}_3$. Iron is 2 on the right, so put 2 in front of $\text{Fe}_2\text{O}_3$ only if oxygen then works: right has 6 O, which needs 3 $\text{O}_2$ on the left, and 4 Fe. So: $4\,\text{Fe} + 3\,\text{O}_2 \rightarrow 2\,\text{Fe}_2\text{O}_3$. Left: 4 Fe, 6 O. Right: $2 \times 2 = 4$ Fe, $2 \times 3 = 6$ O. Balanced.

**Tip.** If an odd number of an atom appears on one side and an even on the other (here, oxygen), doubling everything often fixes it.

?? In 4 Fe + 3 O2 → 2 Fe2O3, how many oxygen atoms are on each side?
- 3 on each side
- *6 on each side
- 4 on the left and 6 on the right
- 12 on each side
>> 3 × 2 = 6 on the left, and 2 × 3 = 6 on the right.

## 4
**Under the hood (specialist).** Balancing is a linear algebra problem. Give each substance an unknown coefficient and write one equation per element. For propane with coefficients $a, b, c, d$ for $\text{C}_3\text{H}_8$, $\text{O}_2$, $\text{CO}_2$, $\text{H}_2\text{O}$:

- Carbon: $3a = c$
- Hydrogen: $8a = 2d$
- Oxygen: $2b = 2c + d$

Setting $a = 1$ gives $c = 3$, $d = 4$, $b = 5$. In matrix form, the coefficients are a vector in the **null space** of the matrix of atom counts, with reactants counted positive and products negative. The smallest whole-number vector is the answer.

```python
import sympy as sp
# columns: C3H8, O2, CO2, H2O ; rows: C, H, O (products negative)
rows = [
    [3, 0, -1,  0],
    [8, 0,  0, -2],
    [0, 2, -2, -1],
]
A = sp.Matrix(rows)
v = A.nullspace()[0]
v = v * sp.ilcm(*[x.q for x in v])      # clear fractions
print(list(v))                           # [1, 5, 3, 4]
```

If the null space has more than one dimension, the equation has several independent balancings, which usually means two reactions have been combined into one. If it has none, the formulas are wrong.

**Charge as well.** Ionic equations must balance charge too. $\text{Cu}^{2+} + \text{Zn} \rightarrow \text{Cu} + \text{Zn}^{2+}$ has +2 on each side. Redox equations are often balanced with half-equations for electrons ([[redox]]).

**Limits.** An equation records the start and end, not the path. Real reactions go through intermediate steps (the mechanism), so the equation says nothing about speed ([[reaction-rates]]), and it does not say whether the reaction will happen at all ([[equilibrium-chem]], [[activation-energy]]).

**Where AI meets it.** Predicting the products of a reaction can be treated as translation. Schwaller and colleagues (2019) trained a [[transformer]] to read reactants written as text strings and write the products, calling it the Molecular Transformer. The link is real, and the weakness is as well: a text model has no built-in rule that atoms must be conserved, so a prediction can come out unbalanced. Researchers address this by adding the constraint to the model or by checking the results against atom counts. Here the analogy to language is useful but loose, because a sentence can lose a word without being wrong in the way a reaction cannot lose an atom.

?? In the null-space method, what does a solution vector represent?
- The temperature of the reaction.
- *The coefficients that make every element's count the same on both sides.
- The speed of the reaction.
- The charge on each atom.
>> Each row says reactant atoms minus product atoms equals zero, and the solution gives numbers that satisfy every row.

## 5
**Open problems in the field.** Balanced equations are settled; the open work is in what equations leave out. Predicting a reaction's mechanism, the real sequence of steps with short-lived intermediates, is still hard, and many industrial reactions are not fully understood. Reaction networks in the atmosphere, in cells and in flames involve thousands of reactions at once, and balancing mass and charge across them while keeping the rates consistent is a large modelling task.

Another matter is bookkeeping: published reactions often leave out minor reagents, solvents or by-products, so the equation as printed does not balance. That makes automatic reading of the literature error-prone.

**Open problems where it meets AI.** Jin, Coley, Green and Jaakkola (2017) proposed a graph-based model that predicted the outcomes of organic reactions by ranking likely changes in bonds, a way of building in the idea that a reaction rearranges bonds between a fixed set of atoms. Schwaller and colleagues (2021) showed that the attention maps of a reaction model could be used to work out **atom mapping**, which is a record of which reactant atom becomes which product atom, without hand-labelled mappings. Atom mapping is a way of turning the idea of atom conservation into data that machine-learning models can use.

Still unknown: how to make models reliably obey conservation laws and also handle the messy reports in the literature, and how well such models predict reactions that nobody has run before.

?? Why can a text-based reaction model produce an unbalanced equation?
- Because chemistry has no conservation laws.
- *Nothing in the text model forces atoms to be conserved unless the constraint is added or checked.
- Because atoms are created in some reactions.
- Because the transformer cannot read numbers.
>> A language-style model learns patterns, so conservation of atoms has to be built in or tested afterwards.

@@ stoichiometry
say: A balanced equation gives the ratio in which substances react, so you can work out in moles how much of each substance you need, which one runs out first, and how much product you should get.
mixup: The ratio in an equation is a ratio of moles, not of grams. Two moles of one substance can weigh far more or less than one mole of another.
real: In the early 1900s Fritz Haber found a way to make ammonia from nitrogen and hydrogen, and in 1913 Carl Bosch's team at BASF started the first industrial plant at Oppau. The reaction $\text{N}_2 + 3\,\text{H}_2 \rightarrow 2\,\text{NH}_3$ fixes the ratio of gases that the plant must feed in. Ammonia from this process is the base of most nitrogen fertiliser today.

## 1
You are making sandwiches. Each needs 2 slices of bread and 1 slice of cheese. You have 10 slices of bread and 8 slices of cheese. How many sandwiches can you make? The bread allows 5, the cheese allows 8, so you can make 5. You will have 3 slices of cheese left over.

Chemistry works the same way. A balanced equation is the recipe: so many of this for so many of that. If you do not mix them in the right proportions, one ingredient runs out first and stops the reaction, and the rest is wasted.

**Stoichiometry** is the skill of working out the quantities from the recipe: how much to mix so nothing is left over, which one will run out first, and how much you will make.

?? You have 10 slices of bread and 8 of cheese, and each sandwich uses 2 bread and 1 cheese. What stops you making more than 5?
- The cheese runs out.
- *The bread runs out first.
- The sandwich maker is full.
- Nothing, you can make 8.
>> Ten slices of bread make 5 sandwiches, so bread is the limit.

## 2
**Stoichiometry** uses the coefficients of a balanced equation ([[chem-equations]]) as a ratio of amounts in [[moles]]. For

$$\text{N}_2 + 3\,\text{H}_2 \rightarrow 2\,\text{NH}_3$$

1 mole of nitrogen reacts with 3 moles of hydrogen to give 2 moles of ammonia. The recipe is in moles, not grams.

The standard method has three moves.

1. **Convert** the mass you know to moles: $n = m/M$.
2. **Use the ratio** from the equation to get moles of the substance you want.
3. **Convert back** to grams, or litres, or whatever you need.

Two ideas matter in practice.

- **Limiting reagent.** The reactant that runs out first. It sets how much product you can make. The other is in **excess**.
- **Percentage yield.** The amount you actually collect compared with the most you could make. Real reactions are rarely perfect, because of side reactions, losses in handling and reactions that stop part-way:

$$\text{percentage yield} = \frac{\text{actual yield}}{\text{theoretical yield}} \times 100$$

**How to think about it.** Moles are the language, the balanced equation is the grammar and the limiting reagent is the bottleneck. This is a recipe-scaling skill, used wherever you make something in bulk: medicines, fertiliser, batteries, bread. It builds on [[moles]] and [[chem-equations]], and leads to ideas about how complete a reaction can be ([[equilibrium-chem]]).

?? What does the limiting reagent decide?
- The colour of the product.
- *How much product can form, because it is the reactant that runs out first.
- The temperature of the reaction.
- Which reactant is more expensive.
>> Once the limiting reagent is used up, the reaction stops, whatever is left of the others.

## 3
**Worked example: making ammonia.** $\text{N}_2 + 3\,\text{H}_2 \rightarrow 2\,\text{NH}_3$. Molar masses: $\text{N}_2$ = 28, $\text{H}_2$ = 2, $\text{NH}_3$ = 17 g/mol.

**Question 1.** How much ammonia can 56 g of nitrogen make, with plenty of hydrogen?

1. Moles of nitrogen: $56 / 28 = 2$ mol.
2. Ratio 1 : 2, so ammonia $= 2 \times 2 = 4$ mol.
3. Mass: $4 \times 17 = 68$ g.

**Question 2. Which is limiting?** Now mix 56 g of $\text{N}_2$ (2 mol) with 6 g of $\text{H}_2$ ($6/2 = 3$ mol).

| | $\text{N}_2$ | $\text{H}_2$ |
|---|---|---|
| Moles available | 2 | 3 |
| Moles needed to use up the other one | 1 (to use all 3 mol of H₂) | 6 (to use both mol of N₂) |

Hydrogen is short: 2 mol of nitrogen would need 6 mol of hydrogen but only 3 are available. So **hydrogen is limiting**. Ammonia formed: $3 \times 2/3 = 2$ mol, which is $2 \times 17 = 34$ g. Nitrogen used: 1 mol (28 g), so 1 mol (28 g) of nitrogen is left over.

**Question 3. Percentage yield.** Suppose you collect 27.2 g of ammonia. The theoretical yield was 34 g. Percentage yield $= 27.2/34 \times 100 = 80\%$.

?? In the example with 2 mol of N2 and 3 mol of H2, why is hydrogen limiting?
- It weighs less.
- *Using up 3 mol of H2 needs only 1 mol of N2, so nitrogen would be left over, and hydrogen runs out first.
- Hydrogen is a gas.
- It has a bigger coefficient in every reaction.
>> The 1 : 3 ratio means 3 mol of hydrogen can only use 1 mol of nitrogen.

## 4
**Under the hood (specialist).** Industry cares about more than yield.

**Atom economy** (Trost, 1991) asks how much of the mass of the reactants ends up in the wanted product:

$$\text{atom economy} = \frac{M_{\text{desired product}}}{\sum M_{\text{reactants}}} \times 100\%$$

Addition reactions can reach 100%, because everything in goes out in the product. Reactions that produce by-products waste atoms by design, even at 100% yield. The **E-factor** (Sheldon, early 1990s) measures actual waste: kilograms of waste per kilogram of product. Oil refining has a very low E-factor, bulk chemicals around 1 to 5, and fine chemicals commonly 5 to 50 and pharmaceuticals 25 to over 100, because they take many steps with solvents and purifications.

**Why yield is below 100%.**

- **Equilibrium.** Many reactions run in both directions, so some reactant stays unreacted ([[equilibrium-chem]]). Haber-Bosch converts only around 15% of the feed per pass at working conditions (roughly 400 to 500 °C and 150 to 300 atmospheres), so the unreacted gas is separated and recycled, and the overall conversion is far higher.
- **Side reactions** form other products.
- **Losses** when separating and cleaning the product ([[separation]]).

**Real chemists use excess on purpose.** A cheap reactant in excess pushes an expensive one to complete. They also use limiting reagent calculations for every scale-up, with a safety margin.

**Practical details.** Gases at the same conditions react in volume ratios equal to mole ratios. Solutions are measured by volume and concentration, $n = cV$. Purity matters: 100 g of a 95% pure chemical holds 95 g of it. Hydrated salts carry water in their formula, which must be counted in the molar mass.

**Limits.** Stoichiometry assumes the reaction goes only the way the equation says. It cannot predict rates ([[reaction-rates]]) or whether a reaction goes in the first place.

**Where AI meets it.** Choosing amounts, temperature, solvent and catalyst to raise yield is an optimisation problem with expensive trials, which is what [[bayes-opt]] is for. The method picks the next experiment to try based on what earlier ones showed. The stoichiometry itself still comes from the balanced equation; the model searches the conditions around it. A loose point: such models treat the reaction as a black box, so they do not know why a condition works.

?? A reaction has an atom economy of 40% even though its yield is 100%. What does that mean?
- The experiment was done badly.
- *Most of the mass of the reactants ends up in by-products rather than in the wanted product.
- Only 40% of the reactant was used.
- The equation is unbalanced.
>> Atom economy is set by the equation itself, so a by-product-making reaction wastes atoms even if every molecule reacts.

## 5
**Open problems in the field.** Fertiliser made by the Haber-Bosch process feeds a large part of humanity and uses an estimated one to two per cent of the world's energy, with the hydrogen mostly made from natural gas, so it releases a lot of carbon dioxide. A main goal is to make ammonia with less energy, at lower pressure or from renewable electricity, using new catalysts ([[catalysts]]). Another goal is to design syntheses with high atom economy and little waste, which Trost (1991) argued should be a basic measure of a good reaction, next to yield.

In pharmaceuticals the practical problem is running many steps with high yield at each one: a ten-step route with 80% yield at each step gives only $0.8^{10} \approx 11\%$ overall.

**Open problems where it meets AI.** Shields and colleagues (2021) reported that Bayesian optimisation found good reaction conditions in fewer experiments, and with less bias, than human chemists in a head-to-head test, which shows AI sharpening the practice of stoichiometry rather than replacing it. Burger and colleagues (2020) built a mobile robot that ran experiments by itself over days, choosing each next experiment from the results of the last, and found a much more active catalyst mixture for making hydrogen from water with light. These automated labs are limited by the range of reactions they can run and by how well models transfer to new reaction types.

Unknown: whether we can predict yield reliably from structure alone, and how to make automated labs deal with solids, slow reactions and failures the way a skilled chemist does.

?? A route has 10 steps, each with 80% yield. What is the overall yield, roughly?
- 80%
- 50%
- *About 11%
- 8%
>> Yields multiply: 0.8 to the power 10 is about 0.107.

@@ analysis-chem
say: Chemists find out what a sample contains, and how much, by using tests, chromatography and spectra that make each substance show itself through colour, position, mass or the light it absorbs.
mixup: A test that gives a result is not always proof. Many tests respond to a whole family of substances, so careful chemists use two or more independent methods before they say what is in a sample.
real: In 1860 Robert Bunsen and Gustav Kirchhoff used a spectroscope to look at the light from heated minerals and mineral water. They saw bright lines that matched no known element, and concluded that they had found a new one, which they named caesium for its sky-blue lines. In 1861 they found rubidium the same way, from its red lines. It was the first time elements were discovered by their light.

## 1
Imagine a lock-up full of jars with no labels. You cannot taste them, because some may be poisonous. How would you tell what is inside?

You would look for clues that each substance gives away. Some change colour when you add a drop of a test liquid. Some burn with a particular coloured flame. Some travel up a strip of paper faster than others. And some leave a unique fingerprint in the light they give out or soak up.

**Chemical analysis** is the craft of reading those clues. Each method answers a different question: what is it, how much of it is there, and what else is mixed in. Together they check that the water you drink is clean, the medicine you take has the right dose and the food on your plate is what the label says.

?? Why do analysts often use more than one method on the same sample?
- Because each method is very slow.
- *Many tests respond to a family of substances, so independent methods together give a firm answer.
- Because instruments can only be used once.
- Because the sample gets bigger each time.
>> Two different clues pointing the same way are much stronger than one.

## 2
**Analytical chemistry** answers two questions: **qualitative** (what is in the sample?) and **quantitative** (how much?). The tools fall into groups.

- **Simple chemical tests.** Flame tests (sodium burns yellow, potassium lilac, copper blue-green), adding silver nitrate to see a white precipitate of chloride, limewater turning cloudy with carbon dioxide.
- **Separation by chromatography.** Parts of a mixture move at different speeds through a medium, so they spread out ([[separation]]). Each part can then be identified and measured.
- **Spectra.** Atoms and molecules absorb or give out light at set energies, a pattern unique to each, because their electrons only have certain allowed energy levels ([[atomic-energy-levels]], [[em-spectrum-bands]]). Mass spectrometry weighs the molecules or their fragments.
- **Titration.** Add a measured solution until a colour change shows the reaction is complete, then work out the amount ([[stoichiometry]], [[acids-bases]]).

These tools use the make-up of [[elements-compounds]] and the physics of how light interacts with atoms.

**How to think about it.** Every method turns an invisible property into a visible number: a position on a paper strip, a peak on a chart, a colour. A good analysis also states how sure it is, because every measurement has an error ([[measurement-error]]).

?? What is the difference between qualitative and quantitative analysis?
- Qualitative is more expensive.
- *Qualitative asks what is present; quantitative asks how much.
- Quantitative only uses colour changes.
- They are the same thing.
>> Identifying a substance and measuring its amount are different questions with different methods.

## 3
**Paper chromatography by hand.** A spot of black ink is placed near the bottom of a strip of paper, and the strip stands in a shallow layer of water or solvent. The solvent creeps up, carrying each dye in the ink at its own speed. Dyes that stick to the paper less move further.

Measure two distances from the starting line: the distance the solvent travelled (the solvent front), and the distance each spot travelled. The ratio is the **Rf value**:

$$R_f = \frac{\text{distance moved by the spot}}{\text{distance moved by the solvent front}}$$

Suppose the solvent front moved 8.0 cm and the spots moved 2.0 cm, 4.0 cm and 6.4 cm. Then $R_f$ is 0.25, 0.50 and 0.80. A dye in a known pen with $R_f = 0.50$ in the same solvent matches the middle spot, which is how a forensic worker links an ink sample to a pen.

**Measuring how much by colour.** Many solutions absorb light in proportion to their concentration. The Beer-Lambert law says

$$A = \varepsilon\, l\, c$$

where $A$ is absorbance, $\varepsilon$ the molar absorptivity (a property of the substance), $l$ the path length and $c$ the concentration. If $\varepsilon = 15{,}000$ L mol⁻¹ cm⁻¹, $l = 1$ cm and a sample reads $A = 0.60$:

$$c = \frac{A}{\varepsilon\, l} = \frac{0.60}{15{,}000 \times 1} = 4.0 \times 10^{-5}\ \text{mol/L}.$$

**Titration.** If 25.0 mL of sodium hydroxide of unknown strength needs 20.0 mL of 0.100 mol/L hydrochloric acid to neutralise it (1 : 1 reaction), the acid used is $0.0200 \times 0.100 = 0.00200$ mol, so the alkali held 0.00200 mol in 0.0250 L: $0.0800$ mol/L.

?? In the chromatography example, what is the Rf of a spot that moved 4.0 cm when the solvent front moved 8.0 cm?
- 2.0
- *0.50
- 0.25
- 32
>> Rf = 4.0 / 8.0 = 0.50.

## 4
**Under the hood (specialist).** The main instrument families, with what each one measures:

| Method | Measures | Typical use |
|---|---|---|
| Gas or liquid chromatography (GC, HPLC) | How long a compound takes to pass through a column | Separating mixtures |
| Mass spectrometry (MS) | Mass-to-charge ratio of ions and their fragments | Identifying molecules, finding traces |
| Infrared spectroscopy | Vibrations of bonds | Which functional groups are present |
| Nuclear magnetic resonance (NMR) | Magnetic environment of nuclei | How atoms are connected |
| Atomic emission or absorption, ICP | Light from or absorbed by free atoms | Metals at very low levels |
| UV-visible absorption | Light absorbed by electrons | Concentration of coloured substances |

Instruments are often chained: GC-MS and LC-MS first separate a mixture, then identify each part by mass.

**Calibration.** Quantitative results come from running standards of known concentration and fitting a line, then reading the sample from the line. Key figures: the **limit of detection** (the smallest amount the method can reliably see, often taken as the level where the signal is three times the noise), the **limit of quantification** (often ten times the noise), accuracy, precision and selectivity (does something else give the same signal?). Matrix effects matter: salt, fat or other components in the sample can raise or lower the signal.

**Isotope pattern and exact mass.** High-resolution mass spectrometers measure mass to a few parts per million, which narrows down possible formulas. Chlorine and bromine show distinct isotope patterns (chlorine as about 3 : 1 peaks two mass units apart) that flag their presence.

**Limits.** Unknown compounds with no reference spectrum are hard, mixtures overlap, and tiny amounts need clean sampling to avoid contamination.

**Where AI meets it.** An identification from a mass spectrum is a matching problem: from a pattern of fragments, work out the structure. Machine learning predicts a molecular "fingerprint" from the spectrum and searches databases with it. The method is used on spectra from chemistry in the lab (see [[drug-discovery]] for related molecule work) and works best for molecules similar to those in the training data. The link to AI is tool use, not a new theory, and the models are only as good as the reference spectra they were trained on.

?? Why are GC-MS and LC-MS powerful?
- They avoid the need for samples.
- *They first separate a mixture into parts, then identify each part by its mass.
- They only work for pure substances.
- They measure colour only.
>> Separation and identification are done in one chained run.

## 5
**Open problems in the field.** A large share of the molecules seen in real samples, such as human blood, soil, ocean water or food, have no match in any library. This is sometimes called the dark matter of metabolomics. Measuring that something is there is far easier than saying what it is. Other open challenges are measuring trace pollutants such as PFAS, "forever chemicals" that are present at very low levels in water, and making cheap field instruments good enough for diagnosis and water testing away from the lab.

There is also a problem of reproducibility: different labs, instruments and sample preparations give different results, and publishing methods in enough detail to reproduce them is not always done.

**Open problems where it meets AI.** Dührkop and colleagues (2015) introduced CSI:FingerID, which predicts a molecular fingerprint from fragmentation spectra and uses it to search structure databases, so that molecules without a library spectrum can still be identified. Dührkop and colleagues (2021) extended this with a method called CANOPUS that predicts the compound class of an unknown from its spectrum, which helps when the exact structure cannot be found. These approaches work best on molecules that resemble the training set, and the unknown territory remains large.

Unknown: whether a model can propose a correct new structure from spectra alone for molecules unlike any it has seen, and how to give honest confidence scores so analysts know when to trust a match.

?? What did Bunsen and Kirchhoff's work in 1860 show?
- That caesium can be seen by eye in daylight.
- *That heated elements give light with a unique pattern of lines, so a new element could be discovered by its light.
- That all elements give the same spectrum.
- That flames cannot be analysed.
>> The pattern of spectral lines is a fingerprint of each element.

@@ separation
say: Mixtures can be split apart by physical means that use a difference in some property of their parts, such as size, boiling point, solubility or how strongly they stick to a surface.
mixup: Separating a mixture is not a chemical reaction. The parts of a mixture are not joined together, so no new substances form. Separating a compound back into its elements, by contrast, needs a chemical reaction.
real: Between 1898 and 1902, Marie and Pierre Curie, with Marie leading the chemical work, processed tonnes of pitchblende waste ore, using repeated dissolving and crystallising to concentrate radium, which was a tiny part of it. By 1902 she had isolated about a tenth of a gram of radium chloride. The work was separation on an industrial scale, done in a shed with simple equipment.

## 1
You have a bowl of rice mixed with sand. How do you get them apart? Use a sieve with holes bigger than the sand but smaller than the rice, or wash the mix in water so the sand sinks. You use a difference between the two: size, or weight.

Every method of splitting a mixture works the same way. Find something that is different about the parts, and use it.

If salt is dissolved in seawater, a sieve is no use, because the salt is in tiny pieces mixed right through. But the water can be heated until it turns to steam, which leaves the salt behind. Cool the steam on a cold surface and fresh water drips off it. The difference used was the boiling point.

?? How can you get fresh water from the sea by heating?
- Filter the sea water through paper.
- *Boil the water, which leaves the salt behind, and cool the steam to collect it.
- Freeze the salt out of the water.
- Add more salt.
>> Water turns to steam at a much lower temperature than salt does, so steam leaves the salt behind.

## 2
A **mixture** is two or more substances that are together but not chemically joined, so each keeps its own properties ([[elements-compounds]]). Because they are not joined, they can be separated by **physical methods**: no new substances are made.

| Method | Uses a difference in | Example |
|---|---|---|
| Filtration | Particle size (insoluble solid from liquid) | Coffee grounds from coffee |
| Evaporation | Boiling point (dissolved solid from solvent) | Salt from salt water |
| Crystallisation | Solubility changing with temperature | Sugar crystals from syrup |
| Simple distillation | Boiling point (liquid from dissolved solid) | Fresh water from sea water |
| Fractional distillation | Boiling points of several liquids | Petrol, diesel from crude oil |
| Chromatography | How strongly each part sticks to a surface | Pigments in ink or leaves |
| Magnet | Magnetism | Iron from sand |
| Separating funnel | Liquids that do not mix | Oil from water |

The methods that use boiling and condensing rely on [[state-changes]]: liquid to gas to liquid. Boiling points differ because of the forces between molecules ([[intermolecular]]).

**How to think about it.** Ask, what is different about the parts? Then choose the method that uses it. Real separations often chain several: a water treatment works filters out solids, settles out particles, and treats what is left.

**Why it matters.** Almost every product, from drinking water to petrol to medicines, is separated from something messier. Separation is often the costliest part of a chemical process, and it is used in [[analysis-chem]] to prepare samples for testing.

?? Which method would you use to separate a mixture of two liquids with different boiling points, such as the parts of crude oil?
- Filtration
- *Fractional distillation
- Using a magnet
- Evaporation to dryness
>> Each liquid boils off at its own temperature and can be collected as a separate fraction.

## 3
**Splitting rock salt, sand and water by hand.** A mixture of sand, salt and water.

1. **Filter.** Pour it through filter paper. Sand stays on the paper (the residue). Salty water passes through (the filtrate).
2. **Evaporate** the filtrate gently. Water leaves as vapour, and salt crystals are left in the dish.
3. **To keep the water,** distil instead: boil the salty water in a flask, and run the steam through a cooled tube (a condenser). Pure water drips out.

**Distillation by numbers.** Ethanol boils at 78 °C and water at 100 °C. Warm a 50:50 mixture. The vapour that comes off first is richer in ethanol, because ethanol is more volatile. Suppose the vapour that comes off is 80% ethanol. Condense it and heat it again, and the next vapour is richer still, perhaps 90%. Each round of boiling and condensing is called one **theoretical plate**, and a tall column with many plates does this in one run.

**Chromatography as separation.** Leaf pigments dissolved in a solvent and run on paper give a green spot (chlorophyll) and yellow and orange spots (carotenoids) at different heights, so each can be cut out and collected.

**Choosing a method, by a table of properties.**

| Mixture | Parts | Difference used | Method |
|---|---|---|---|
| Iron filings and sulfur | Magnetic or not | Magnetism | Magnet |
| Oil and water | Do not mix, different density | Density | Separating funnel |
| Sugar in water | Dissolved solid | Boiling point | Evaporate or crystallise |

?? After filtering a mixture of sand and salt water, which is the residue?
- The salt water
- *The sand
- The salt
- The filter paper
>> The residue is what stays behind on the filter, and sand cannot pass through its holes.

## 4
**Under the hood (specialist).** Distillation can be described by **Raoult's law**: in an ideal liquid mixture, the partial pressure of each component is its mole fraction times the vapour pressure of the pure liquid, $p_A = x_A\, p_A^\ast$. The ratio of vapour pressures gives the **relative volatility** $\alpha = p_A^\ast / p_B^\ast$. The bigger $\alpha$ is, the easier the separation and the fewer plates needed. The minimum number of plates at total reflux (the Fenske equation) is

$$N_{\min} = \frac{\ln\left[\dfrac{x_{D}}{1-x_{D}} \cdot \dfrac{1-x_{B}}{x_{B}}\right]}{\ln \alpha}$$

with $x_D$ and $x_B$ the mole fractions of the lighter component in the top and bottom products. Mixtures that depart from ideal behaviour can form an **azeotrope**, a mixture that boils with the same composition in vapour as in liquid, so simple distillation cannot go further. Ethanol and water form one at about 95.6% ethanol by mass, which is why ordinary distillation cannot give pure ethanol and why special methods such as molecular sieves are needed.

**Seawater and the minimum energy.** Separating salt from water must be paid for. The osmotic pressure of seawater is around 27 atmospheres, and thermodynamics sets a minimum work of roughly 1 kWh per cubic metre of fresh water at a typical recovery. Modern reverse osmosis plants, which push water through a membrane at high pressure, use about 3 kWh per cubic metre, so they get fairly close to the limit. Distillation plants use more energy, mostly as heat.

**Other methods.** Membranes sort by size and charge. Centrifuges separate by density. Extraction uses a solvent in which one part dissolves better. Chromatography on a column uses the same idea as the paper strip at scale. Ion exchange swaps dissolved ions for others.

**Practical limits.** Purity needed sets the cost: each step from 99% to 99.99% purity can cost as much as everything before. Energy use, fouling of membranes, and waste streams are everyday concerns.

?? Why can ordinary distillation not give pure ethanol from an ethanol and water mixture?
- Ethanol does not boil.
- *They form an azeotrope at about 95.6% ethanol, which boils without changing composition.
- Water is lighter than ethanol.
- The thermometer is not accurate enough.
>> At the azeotrope the vapour has the same make-up as the liquid, so more boiling gives no further separation.

## 5
**Open problems in the field.** Sholl and Lively (2016) argued in *Nature* that separations account for a very large share, an estimated 10 to 15 per cent, of the world's energy use, and that better methods could cut that sharply. They picked seven separations as targets, including crude oil, extracting uranium from seawater, separating alkenes from alkanes and capturing carbon dioxide. Most use heat-driven distillation, which is energy-hungry, and the hope is to replace it with membranes and adsorbents that sort molecules by size and shape.

Elimelech and Phillip (2011) reviewed seawater desalination and noted that reverse osmosis plants already work close to the thermodynamic limit, so the remaining gains must come from cheaper pretreatment, membranes that foul less, better energy recovery and clean power, rather than from better physics. The harder cases are mixtures where the target is very dilute, such as removing PFAS from water or taking lithium out of brines, where the cost of handling the huge bulk of the rest is the problem.

Unknown: whether membranes and porous solids can be made to sort very similar molecules, such as isomers or neighbouring metals, as cheaply and reliably as distillation sorts liquids by boiling point.

?? What is the main point of Sholl and Lively's 2016 argument?
- Distillation is perfect and cannot be improved.
- *Separations use a large share of the world's energy, so better methods could save a great deal.
- Separations are chemical reactions.
- Seawater cannot be desalinated.
>> They estimated that separations make up 10 to 15 per cent of world energy use, which makes improvements valuable.

@@ reaction-types
say: Thousands of reactions fall into a few families, such as combustion, neutralisation, displacement, precipitation and redox, and knowing the pattern lets you predict what will happen.
mixup: The families overlap. A single reaction can be of several types at once: burning magnesium is combustion, a combination reaction and a redox reaction. The names describe different ways of looking at the change.
real: In the 1890s the German chemist Hans Goldschmidt developed the thermite reaction, in which aluminium powder takes oxygen from iron oxide and leaves molten iron. It is a displacement reaction that releases so much heat that it is still used to weld railway lines on site, a use that began around 1900.

## 1
At first, chemistry looks like a list with no end: rust, fire, fizzing, fireworks, baking, digestion. Yet if you watch long enough, you find that most reactions repeat a few moves, like a few steps in a dance.

One move is **burning**: something joins with oxygen and gives out heat. Another is **swapping partners**: a stronger metal pushes a weaker one out of its compound. A third is **cancelling out**: an acid and an alkali meet and both lose their sting. A fourth is **falling out of solution**: two clear liquids mix and a cloudy solid appears.

Once you can spot the move, you can predict what will happen without having seen that exact reaction before. That is what makes chemistry a science that can be learned rather than a catalogue to memorise.

?? Why is it useful to sort reactions into types?
- It lets you skip balancing equations.
- *If you recognise the pattern, you can predict the products of a reaction you have not seen before.
- It makes reactions faster.
- Every reaction belongs to only one type.
>> Patterns carry over from known cases to new ones.

## 2
The main families, each with a general pattern ([[chem-equations]]):

| Type | Pattern | Example |
|---|---|---|
| Combination (synthesis) | A + B → AB | $2\,\text{Mg} + \text{O}_2 \rightarrow 2\,\text{MgO}$ |
| Decomposition | AB → A + B | $\text{CaCO}_3 \rightarrow \text{CaO} + \text{CO}_2$ |
| Combustion | Fuel + O₂ → oxides + heat | $\text{CH}_4 + 2\,\text{O}_2 \rightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}$ |
| Displacement | A + BC → AC + B | $\text{Zn} + \text{CuSO}_4 \rightarrow \text{ZnSO}_4 + \text{Cu}$ |
| Neutralisation | Acid + base → salt + water | $\text{HCl} + \text{NaOH} \rightarrow \text{NaCl} + \text{H}_2\text{O}$ |
| Precipitation | Two solutions → insoluble solid | $\text{AgNO}_3 + \text{NaCl} \rightarrow \text{AgCl}\downarrow + \text{NaNO}_3$ |

**Redox** (reduction and oxidation) cuts across the table: any reaction in which electrons move from one substance to another ([[redox]]). Combustion, displacement of metals and rusting are all redox. Neutralisation and precipitation are not, because no electrons are transferred ([[acids-bases]]).

**How to think about it.** A type is a lens, not a box. The same reaction can be seen as a combination (what it makes), as combustion (what it needs) and as redox (what moves). Each lens helps you predict something different: what the products are, whether it gives out heat ([[exo-endo]]), or whether it will go at all.

**Why it matters.** Pattern recognition is how a chemist designs a route to a medicine or a material, and how a student writes an equation for something new.

?? Zn + CuSO4 → ZnSO4 + Cu is which type or types?
- Only neutralisation.
- *Displacement, and also redox, because electrons pass from zinc to copper.
- Only combustion.
- Precipitation.
>> Zinc pushes copper out of its compound, and in doing so zinc loses electrons and copper gains them.

## 3
**Predicting a displacement reaction by hand.** A more reactive metal pushes a less reactive one out of its compound. Use the reactivity series, highest to lowest: potassium, sodium, calcium, magnesium, aluminium, zinc, iron, lead, copper, silver, gold.

Will zinc displace copper from copper sulfate? Zinc is above copper, so yes:

$$\text{Zn} + \text{CuSO}_4 \rightarrow \text{ZnSO}_4 + \text{Cu}$$

Will copper displace zinc from zinc sulfate? Copper is below zinc, so no reaction.

**Spotting neutralisation.** Sulfuric acid with sodium hydroxide: the products are a salt (sodium sulfate) and water. Balance: $\text{H}_2\text{SO}_4 + 2\,\text{NaOH} \rightarrow \text{Na}_2\text{SO}_4 + 2\,\text{H}_2\text{O}$. Check: H: 2 + 2 = 4 on the left, 4 on the right. Na: 2 and 2. S: 1 and 1. O: 4 + 2 = 6 on the left, 4 + 2 = 6 on the right.

**Spotting precipitation.** Mix lead nitrate and potassium iodide solutions. Swap partners: lead iodide and potassium nitrate. Nearly all nitrates dissolve, but lead iodide does not, so it falls out as a bright yellow solid:

$$\text{Pb(NO}_3)_2 + 2\,\text{KI} \rightarrow \text{PbI}_2\downarrow + 2\,\text{KNO}_3$$

**Classifying redox.** In $2\,\text{Mg} + \text{O}_2 \rightarrow 2\,\text{MgO}$, each magnesium atom loses 2 electrons (it is oxidised) and each oxygen atom gains 2 (it is reduced). Count electrons: 2 Mg lose 4, one $\text{O}_2$ gains 4.

?? Will copper displace magnesium from magnesium sulfate?
- Yes, copper is more reactive.
- *No, copper is below magnesium in the reactivity series.
- Yes, but only when heated.
- It forms a precipitate.
>> A less reactive metal cannot push a more reactive one out of its compound.

## 4
**Under the hood (specialist).** The common types are different layers of description.

- **By what moves:** electrons (redox), protons (acid-base in the Brønsted-Lowry sense), or electron pairs (Lewis acid-base). These are three views of changes in bonding, and many reactions fit several.
- **By structure change in organic chemistry:** substitution (one group replaces another), addition (a double bond opens to take on atoms), elimination (a small molecule leaves, forming a double bond), and rearrangement. A further split is by **mechanism**, the step-by-step path, such as radical or ionic, one step or many.
- **By driving force:** reactions go when the total free energy falls ([[free-energy]]). Combustion is driven by heat released ([[exo-endo]]); precipitation by the stability of a solid; some reactions by an increase in disorder (entropy).

**Predicting precipitation.** Use solubility rules: all nitrates and most sodium and potassium salts dissolve; most chlorides dissolve except silver, lead(II) and mercury(I); most carbonates and hydroxides do not (except those of group 1).

**Predicting redox.** Standard electrode potentials rank how strongly substances take electrons. A reaction is favoured if the cell potential is positive: $E^\circ_{\text{cell}} = E^\circ_{\text{reduced}} - E^\circ_{\text{oxidised}}$. For zinc and copper, $E^\circ(\text{Cu}^{2+}/\text{Cu}) = +0.34$ V and $E^\circ(\text{Zn}^{2+}/\text{Zn}) = -0.76$ V, so the cell potential is $0.34 - (-0.76) = +1.10$ V, and zinc displaces copper.

**Limits.** Types say what is possible by pattern, not whether it will go at a useful speed ([[reaction-rates]], [[activation-energy]]), and some reactions fit no clean family, such as many in biology run by enzymes ([[enzymes]]).

**Where AI meets it.** Reaction types are the basis of how machines plan chemistry. Software for synthesis planning stores reaction **templates**, rules that say which patterns of atoms can change into which. Early planners had chemists write them by hand. Segler and Waller (2017) used neural networks to learn which templates to apply, and Segler, Preuss and Waller (2018) combined this with tree search ([[computational-chem]]). The match with the chemistry is close here, because the templates are the same patterns that chemists teach as types. The weakness is also that of the types: a template says a change is possible, not that it will work with a given molecule.

?? What is the cell potential for zinc displacing copper, using +0.34 V for copper and -0.76 V for zinc?
- -1.10 V
- 0.42 V
- *+1.10 V
- 0.34 V
>> E(cell) = 0.34 minus (-0.76) = +1.10 V, and a positive value means the reaction is favoured.

## 5
**Open problems in the field.** Classification is a tool for people and not a law of nature, and some discoveries break the patterns. One example is **roaming**: Townsend and colleagues (2004) showed that formaldehyde breaking up can happen when one hydrogen atom wanders away from the molecule, then returns to pull a hydrogen off another part and leave as hydrogen gas. This route fits neither the standard bond-breaking nor the standard rearrangement picture and has since been seen in other molecules. It is evidence that even simple reactions can have routes that textbooks did not expect.

Other open questions are how to predict reactions that happen at surfaces and in cells, where the rules differ, and how to describe the many reactions that go through short-lived intermediates that are hard to detect.

Sharpless and colleagues set out "click chemistry" around 2001 as a deliberate effort to find a few reliable, high-yielding reaction types that can be used like building blocks, which shows that the list of types is something chemists keep adding to.

**Open problems where it meets AI.** Segler, Preuss and Waller (2018) reported a system that planned synthesis routes by combining learned reaction rules with search, and their blind test with chemists found they could not reliably tell the machine's routes from published ones. Later systems learn without hand-written templates, treating reaction prediction as translation of molecule strings (Schwaller and colleagues, 2019). Both approaches struggle with rare reaction types, because they have few examples, and with condition details such as temperature and solvent, which are often missing from the data they learn from.

Unknown: whether a model can invent a new reaction type that no chemist has seen, instead of recombining known ones.

?? What was surprising about the "roaming" mechanism found by Townsend and colleagues in 2004?
- It showed formaldehyde does not exist.
- *A hydrogen atom wanders from the molecule and then returns to react with another part, a route outside the usual textbook pictures.
- It showed reactions never break bonds.
- It was found by a computer alone.
>> It revealed a pathway in a simple molecule that did not fit the standard picture of how bonds break.

@@ exo-endo
say: Reactions that release energy as heat are exothermic and those that take heat in are endothermic, because energy is needed to break bonds and given out when new bonds form.
mixup: Exothermic does not mean explosive or hot-looking, and endothermic does not mean impossible. The words only say which way heat flows between the reaction and its surroundings. Endothermic reactions, such as dissolving some salts, happen all the time.
real: In 1840 the Swiss-Russian chemist Germain Hess showed by measurement that the total heat given out in a reaction is the same whether it goes in one step or through several. This result, now called Hess's law, lets chemists work out the heat of reactions that cannot be measured directly. It was an early form of the conservation of energy, stated before that principle was widely accepted.

## 1
Click a hand warmer and it gets hot in your pocket. Crack an instant ice pack and it gets cold, with no fridge in sight. Both are chemical reactions. The difference is which way the heat flows.

In the hand warmer, the reaction gives heat out to its surroundings, which is you. In the ice pack, it takes heat in from its surroundings, which is also you, so your hand feels cold.

Think of a bank account. Some reactions pay energy out to the world around them, like a withdrawal that warms the surroundings. Others take energy in, like a deposit that cools them. **Exothermic** means "heat goes out". **Endothermic** means "heat goes in".

?? Why does an instant ice pack feel cold?
- It makes cold in the reaction.
- *The reaction takes in heat from its surroundings, including your hand.
- Cold is a substance made inside it.
- It breaks the law of energy conservation.
>> An endothermic reaction absorbs energy as heat, so the surroundings cool.

## 2
Every reaction breaks some bonds and makes others ([[chemical-bonds]]).

- **Breaking** a bond needs energy. You must pull the atoms apart.
- **Making** a bond releases energy. The atoms settle into a more stable arrangement.

If more energy is released making the new bonds than was needed to break the old ones, the extra goes out as heat: **exothermic**. If it takes more energy to break the old bonds than is released by making the new ones, heat is taken in: **endothermic**.

The heat change at constant pressure is the **enthalpy change**, $\Delta H$, in kilojoules per mole of reaction:

- Exothermic: $\Delta H < 0$ (negative). Examples: burning fuel ([[fuels-combustion]]), neutralisation, rusting, respiration.
- Endothermic: $\Delta H > 0$ (positive). Examples: photosynthesis (light supplies the energy), thermal decomposition of limestone, dissolving ammonium nitrate in water.

The energy does not vanish or appear from nowhere: the heat given out equals the drop in stored chemical energy, as [[conservation-of-energy]] requires. The "stored" energy sits in the bonds, which is a kind of potential energy ([[potential-energy]]).

**How to think about it.** Think of a ball rolling downhill (exothermic: the products are lower in energy than the reactants, and the difference leaves as heat) or being pushed uphill (endothermic: the products are higher and something must supply the energy). Whether it also goes at a useful speed is a different question ([[activation-energy]]).

?? A reaction has ΔH = -90 kJ/mol. What does this tell you?
- It absorbs 90 kJ of heat per mole.
- *It releases 90 kJ of heat per mole, so it is exothermic.
- It is impossible.
- It happens very fast.
>> A negative enthalpy change means energy is released to the surroundings.

## 3
**Estimating with bond energies: burning methane.** $\text{CH}_4 + 2\,\text{O}_2 \rightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}$.

Typical average bond energies in kJ/mol: C-H 413, O=O 498, C=O (in $\text{CO}_2$) 805, O-H 464.

**Bonds broken (energy in).** One methane has 4 C-H bonds: $4 \times 413 = 1652$. Two $\text{O}_2$ have 2 O=O bonds: $2 \times 498 = 996$. Total in: $2648$ kJ.

**Bonds made (energy out).** One $\text{CO}_2$ has 2 C=O: $2 \times 805 = 1610$. Two $\text{H}_2\text{O}$ have 4 O-H: $4 \times 464 = 1856$. Total out: $3466$ kJ.

$$\Delta H \approx 2648 - 3466 = -818\ \text{kJ/mol}$$

Negative, so exothermic. The measured value is about $-802$ kJ/mol, close to our estimate because bond energies are averages.

**Measuring it: calorimetry.** Mix 50 mL of 1.0 mol/L hydrochloric acid with 50 mL of 1.0 mol/L sodium hydroxide, with both starting at 20.0 °C. The temperature rises to 26.5 °C. Treat the 100 g of solution as water, with a specific heat capacity of 4.18 J g⁻¹ °C⁻¹.

$$q = mc\Delta T = 100 \times 4.18 \times 6.5 \approx 2717\ \text{J}$$

The amount reacted is $0.050\ \text{L} \times 1.0 = 0.050$ mol. So

$$\Delta H = -\frac{2717}{0.050} \approx -54{,}300\ \text{J/mol} \approx -54\ \text{kJ/mol}.$$

The accepted value is about $-57$ kJ/mol, and the shortfall comes from heat lost to the cup and air.

**Hess's law.** If you cannot measure a reaction directly, add up reactions you can. Carbon burning to $\text{CO}_2$ is $-394$ kJ/mol. Carbon monoxide burning to $\text{CO}_2$ is $-283$ kJ/mol. Then carbon to carbon monoxide: $-394 - (-283) = -111$ kJ/mol.

?? In the neutralisation calorimetry example, what is q if 100 g of solution rises by 6.5 °C (c = 4.18 J/g/°C)?
- About 27 J
- *About 2717 J
- About 650 J
- About 418 J
>> q = 100 × 4.18 × 6.5 = 2717 J.

## 4
**Under the hood (specialist).** At constant pressure the heat exchanged equals the enthalpy change, $\Delta H = \Delta U + P\Delta V$, where $\Delta U$ is the change in internal energy. Enthalpies are tabulated as **standard enthalpies of formation**, $\Delta H_f^\circ$, the heat to make one mole of a compound from its elements in their standard states. Any reaction's enthalpy follows from Hess's law:

$$\Delta H^\circ_{\text{reaction}} = \sum \Delta H_f^\circ(\text{products}) - \sum \Delta H_f^\circ(\text{reactants})$$

For methane burning: $\Delta H_f^\circ$ of $\text{CH}_4$ is $-75$, $\text{CO}_2$ is $-394$, liquid $\text{H}_2\text{O}$ is $-286$ (kJ/mol), elements are zero. So $\Delta H = [-394 + 2(-286)] - [-75] = -966 + 75 = -891$ kJ/mol for liquid water, or about $-802$ if the water stays as a gas. The difference is the heat of vaporisation of the water ($2 \times 44 \approx 88$ kJ).

**Why bond-energy estimates are rough.** A bond energy is an average over many molecules. The real C-H energy depends on its surroundings. Formation enthalpies from measurements are more accurate.

**Heat alone does not decide whether a reaction goes.** The deciding quantity is the Gibbs free energy:

$$\Delta G = \Delta H - T\Delta S$$

A reaction is spontaneous if $\Delta G < 0$ ([[free-energy]]). An endothermic reaction can still go if it raises entropy enough ([[entropy-physics]]). Dissolving ammonium nitrate in water has $\Delta H$ of about $+26$ kJ/mol, but it spreads ions through a liquid and raises disorder, so it goes and the temperature falls. Berthelot and Thomsen in the 19th century proposed that only exothermic reactions go by themselves, and the endothermic cases above showed that this rule fails.

**Measuring.** Calorimeters, from Lavoisier and Laplace's ice calorimeter in the 1780s to modern bomb calorimeters (which burn a sample at constant volume in oxygen) and isothermal titration calorimeters. Enthalpy of combustion of food is measured the same way.

**Limits.** The sign of $\Delta H$ says nothing of speed, so strongly exothermic reactions, such as diamond turning into graphite or a fuel in air at room temperature, can be extremely slow ([[activation-energy]]). Calorimetry loses heat to its surroundings, and the number depends on the state of the substances, which must be specified (gas, liquid, solid).

There is no specific link to AI beyond the general use of computer calculations of energies ([[computational-chem]]), so this page leaves out a separate AI section.

?? Why can an endothermic reaction still happen on its own?
- It cannot.
- *If it increases disorder enough, the free energy ΔG = ΔH - TΔS can still be negative.
- Because heat is created from nothing.
- Because endothermic reactions are always fast.
>> The entropy term can outweigh a positive ΔH, especially at higher temperature.

## 5
**Open problems in the field.** Predicting $\Delta H$ for molecules is a mature part of chemistry, but doing it to **chemical accuracy**, about 1 kcal/mol (4.2 kJ/mol), for large molecules, solutions and surfaces is still demanding. Methods based on quantum mechanics get there for small molecules at high cost, and approximations for bigger systems carry larger errors ([[quantum-chemistry]]). Heats of reaction in solution and at interfaces depend on the surrounding solvent, which is hard to model.

The history is itself instructive. The Thomsen-Berthelot principle, that the heat given out decides which way reactions go, was widely held and wrong. The right answer needed the idea of free energy, developed by Gibbs and van 't Hoff, and entropy. It is a reminder that the energy of a change and its direction are separate things.

Some practical questions are open too. Storing heat in reversible endothermic reactions, which would let solar energy be kept in chemical form and released later, has been demonstrated at small scale but not made cheap and durable. Researchers also look for materials that absorb heat in a controlled way for cooling without gases that harm the climate.

Unknown: how to calculate heats of reaction reliably in complex, disordered environments such as the inside of a cell, and how to store large amounts of heat in chemical form at low cost.

?? What was wrong with the Thomsen-Berthelot principle?
- It said all reactions are endothermic.
- *It said only exothermic reactions go by themselves, but entropy lets some endothermic reactions go.
- It denied that heat is energy.
- It was never tested.
>> Free energy, which includes entropy, decides the direction, not heat alone.

@@ activation-energy
say: Reactions need a push over an energy hump, the activation energy, before they run, which is why paper does not burst into flame by itself and why a match must be struck.
mixup: Activation energy is not the energy a reaction gives out or takes in overall. A reaction can release a lot of energy and still have a high hump to climb first, and a catalyst lowers the hump without changing the overall energy change.
real: In 1889 the Swedish chemist Svante Arrhenius studied how the speed of the acid-driven breakdown of cane sugar (inversion) changes with temperature, and proposed that only molecules with enough energy can react. His equation, now named after him, is still how the effect of temperature on reaction speed is written in school and in industry.

## 1
Picture a boulder sitting in a small dip on a hillside, with a valley far below. It would be better off in the valley, but it does not roll there by itself. To get out of the dip, it needs a push up and over the lip first. Only then does it roll down, giving out energy as it goes.

Chemistry has these hills. Paper and oxygen would give out a lot of heat if they became carbon dioxide and water, yet a sheet of paper sits quietly on your desk for years. The molecules are stuck in a dip, and they need a push over a hump.

A flame, a spark or a hot wire gives that push. Once a few molecules burn, the heat they release pushes their neighbours over, and the reaction carries itself on. The size of the hump is the **activation energy**.

?? Why does paper not burst into flame by itself, although burning releases energy?
- Paper has no energy in it.
- *The molecules must first be given enough energy to get over an energy hump, and at room temperature almost none can.
- Oxygen is not present in air.
- Burning is not possible without water.
>> The reaction is energetically downhill overall, but a barrier lies in the way.

## 2
The **activation energy**, $E_a$, is the minimum energy that colliding molecules need for them to react. To react, bonds in the reactants must stretch, bend and partly break before new bonds form. That intermediate arrangement is higher in energy than both the start and the end, and is called the **transition state**.

On a diagram of energy against progress of the reaction:

- The reactants sit at one level.
- The curve rises to a peak, the transition state. The height from reactants to the peak is $E_a$.
- It falls to the products. The difference between the reactants and the products is the overall energy change, $\Delta H$ ([[exo-endo]]).

So two separate things are drawn on the diagram: how high the hump is (speed) and how far apart the start and end are (heat). A fuel has a large drop and a large hump.

A **catalyst** gives a different route with a lower hump ([[catalysts]]). It does not change the start or end levels, so it does not change $\Delta H$.

**Why it matters.** Without barriers, every fuel would burn immediately and you could not keep petrol in a tank, nor food, nor your own body, which is made of molecules that "want" to react with oxygen. Barriers make the world stable enough to live in, and heating or a catalyst lets us choose when something happens. It is the idea behind [[reaction-rates]], and the hump is a hill on an [[energy-landscapes|energy landscape]].

?? What does a catalyst do to the activation energy?
- Raises it so the reaction is safer.
- *Lowers it by offering a different route, without changing the energy of the start or end.
- Makes the reaction give out more heat.
- Removes the products.
>> A lower hump means more molecules can get over it, so the reaction is faster.

## 3
**How temperature changes the number that get over the hump.** Molecules in a gas or liquid have a spread of energies. At higher temperature, more have enough energy. The Arrhenius equation gives the rate constant:

$$k = A\, e^{-E_a/(RT)}$$

where $A$ is a constant that depends on how often molecules collide in the right way, $R = 8.314$ J mol⁻¹ K⁻¹ and $T$ is temperature in kelvin.

**Worked example.** Take $E_a = 50$ kJ/mol $= 50{,}000$ J/mol. How much faster is the reaction at 35 °C (308 K) than at 25 °C (298 K)? The ratio is

$$\frac{k_{308}}{k_{298}} = \exp\left[\frac{E_a}{R}\left(\frac{1}{298} - \frac{1}{308}\right)\right]$$

1. $1/298 = 0.0033557$ and $1/308 = 0.0032468$. Difference: $0.0001089$.
2. $E_a / R = 50{,}000 / 8.314 = 6014$.
3. Product: $6014 \times 0.0001089 = 0.655$.
4. $e^{0.655} \approx 1.93$.

So a 10 °C rise makes this reaction almost twice as fast. This is the source of the rough rule that many reactions double in speed per 10 °C, and why food spoils faster on a warm day.

**Effect of a catalyst.** Lower $E_a$ from 50 to 40 kJ/mol at 298 K. The factor is $\exp[10{,}000 / (8.314 \times 298)] = \exp(4.04) \approx 57$. Taking 10 kJ/mol off the hump makes the reaction about 57 times faster.

| Change | Effect on rate constant |
|---|---|
| +10 °C (from 298 K, with $E_a$ = 50 kJ/mol) | about 1.9 times faster |
| $E_a$ lowered by 10 kJ/mol at 298 K | about 57 times faster |

?? Using the example, what is roughly the effect of a 10 °C rise on a reaction with Ea = 50 kJ/mol near 25 °C?
- No effect.
- *It becomes almost twice as fast.
- It becomes 57 times faster.
- It becomes half as fast.
>> The Arrhenius ratio works out to about 1.93.

## 4
**Under the hood (specialist).** Taking logs of the Arrhenius equation gives a straight line:

$$\ln k = \ln A - \frac{E_a}{R}\cdot\frac{1}{T}$$

Measure $k$ at several temperatures and plot $\ln k$ against $1/T$ (an Arrhenius plot). The slope is $-E_a/R$. This is the standard way to find an activation energy.

```python
import numpy as np
T = np.array([298, 308, 318, 328])           # kelvin
k = np.array([1.0e-4, 1.9e-4, 3.4e-4, 6.0e-4])  # made-up rate constants, 1/s
slope, intercept = np.polyfit(1 / T, np.log(k), 1)
Ea = -slope * 8.314                          # J/mol
print(Ea / 1000, "kJ/mol")
```

**Transition-state theory** (Eyring, and Evans and Polanyi, 1935) gives a more careful view: the rate is the rate of crossing the top of the barrier, $k = \frac{k_B T}{h}\,e^{-\Delta G^\ddagger/(RT)}$, where $\Delta G^\ddagger$ is the free energy of activation, $k_B$ is Boltzmann's constant and $h$ is Planck's constant. This brings in entropy as well as energy, so a reaction that needs molecules to line up in a precise way pays an entropy cost.

**Trends.** The Hammond postulate says that the transition state looks most like whichever side, reactants or products, is closer to it in energy. The Evans-Polanyi relation says that, within a family of similar reactions, more exothermic reactions tend to have lower barriers.

**Marcus theory** (Rudolph Marcus, Nobel Prize in Chemistry 1992) describes barriers for electron transfer using how much the surroundings must rearrange.

**Methods to find barriers.** Experiments use Arrhenius plots and ultrafast lasers, as in Ahmed Zewail's femtochemistry (Nobel Prize in Chemistry 1999), which watched bonds break on timescales of $10^{-13}$ s. In calculations, one searches for the saddle point on the energy surface between reactants and products ([[energy-landscapes]], [[quantum-chemistry]]).

**Limits.** The Arrhenius form fits a narrow range of temperature well, and some reactions show curved plots. Light atoms, especially hydrogen, can tunnel through barriers instead of going over them, so rates at low temperature can be much higher than the equation predicts.

**Where AI meets it.** Finding a transition state is expensive, because each energy comes from a quantum calculation. Machine-learned potentials, trained on such calculations, give energies far faster ([[computational-chem]]), and models have been trained to predict barrier heights directly from the reactant and product structures. This is a real use of AI on the idea: the model learns the energy landscape instead of solving the quantum equations at each step. The loose part is that a model is only trustworthy near the molecules it has seen, and barriers are exactly where reactions pass through unusual geometries that training sets rarely cover.

?? On an Arrhenius plot of ln k against 1/T, what does the slope give?
- The temperature.
- *Minus the activation energy divided by the gas constant.
- The overall heat of reaction.
- The number of collisions.
>> The linear form of the equation has slope -Ea/R.

## 5
**Open problems in the field.** Tunnelling is one. Do hydrogen-transfer steps in enzymes use quantum tunnelling to speed up, and how much do protein motions help? The role of tunnelling is established for some reactions, but how much of an enzyme's speed-up comes from dynamics, as opposed to the shape of the electric field around the active site, is argued over by groups that agree on the data and differ on interpretation ([[enzymes]]).

Another is the failure of the transition state picture for some reactions. Townsend and colleagues (2004) found that formaldehyde can break up through a "roaming" route in which a fragment wanders away and returns, which does not cross a single clean barrier top. Reactions in solution, where the solvent moves along with the reacting molecules, also need ideas beyond the simple hump.

**Open problems where it meets AI.** Smith, Isayev and Roitberg (2017) trained a neural network, ANI-1, to give energies of organic molecules at close to the accuracy of the quantum method it learned from, but orders of magnitude faster, which made searching for barriers affordable for more systems. Grambow, Pattanaik and Green (2020) trained models to predict activation energies from the structures of reactants and products and showed that data sets of calculated barriers could support such models. The limits are the training data: barriers are scarce, error in the quantum method passes into the model, and a model can fail quietly on reactions unlike those it learned from.

Unknown: how to build models that find genuinely new reaction pathways and barriers with a trustworthy estimate of their uncertainty, and how to describe reactions in solution and at surfaces as well as in the gas phase.

?? What did Smith, Isayev and Roitberg's ANI-1 network offer?
- A way to avoid chemistry entirely.
- *Near-quantum accuracy for organic molecule energies at a tiny fraction of the cost.
- A measurement of activation energy by experiment.
- A proof that barriers do not exist.
>> It learned from quantum calculations and could then predict energies much faster.

@@ reaction-rates
say: How fast a reaction goes depends on how often reacting particles meet with enough energy, so heat, concentration, surface area and catalysts all change the speed.
mixup: A reaction that is strongly favoured is not necessarily fast. Speed (kinetics) and whether the reaction can go at all (thermodynamics) are separate questions. Diamond turning into graphite is favoured, and it never happens in your lifetime.
real: On 2 May 1878 the Washburn A flour mill in Minneapolis exploded when flour dust in the air ignited, killing eighteen people and destroying the building and others nearby. Flour burns slowly as a heap, but dispersed as fine dust its surface area is vast, so it burns fast enough to explode. The disaster led to better dust control and milling methods.

## 1
Think of a school corridor at break time. If the corridor is empty, few students bump into each other. If it is packed, there are bumps everywhere. If everyone is running, the bumps are harder. Reactions need particles to bump into each other, and the more often and the harder they do, the faster things happen.

So there are four ways to speed a reaction up:

- **Warm it.** Particles move faster, hit more often and harder.
- **Crowd it.** More particles in the same space mean more bumps.
- **Break it up.** A lump has only its outside facing the others, whereas powder shows far more surface.
- **Add a helper.** A catalyst gives the particles an easier route.

That is why food keeps longer in a fridge, why you chew food to digest it faster and why flour dust can explode while a bag of flour does not.

?? Why does crushing a solid into powder speed up a reaction?
- It makes the solid hotter.
- *More of its surface is exposed, so more particles can meet the other reactant at once.
- It changes the atoms into different atoms.
- It lowers the activation energy by magic.
>> Rate depends on collisions at the surface, and powder has a vastly larger surface than a lump.

## 2
The **rate of reaction** is how quickly reactants are used up or products appear, usually measured as the change in concentration per second. Reactions go when particles collide with at least the activation energy and in a suitable orientation ([[activation-energy]]). This is **collision theory**. Anything that raises the number of effective collisions raises the rate.

| Factor | Why it raises the rate |
|---|---|
| Higher temperature | Faster particles: more collisions, and a bigger share have enough energy (the main effect) ([[kinetic-theory]], [[heat-and-temperature]]) |
| Higher concentration or pressure | Particles are closer, so collisions are more frequent |
| Bigger surface area | More particles exposed to the other reactant |
| Catalyst | Alternative route with lower activation energy ([[catalysts]]) |
| Light (some reactions) | Photons supply the energy |

Rates can be followed by timing a colour change, measuring gas given off, or recording how mass or pH changes.

**Why it matters.** Rate decides whether a reaction is useful: a medicine must be made in hours not decades, food must not spoil in a day, and an engine must burn fuel in a few thousandths of a second. It also explains why a reaction stops being "favoured" in practice if it is too slow, and why a reaction that can run both ways settles into a balance ([[equilibrium-chem]]).

**How to think about it.** The energy diagram says where the reaction is heading ([[exo-endo]]) and how high the hump is. The rate says how quickly the traffic crosses it. For the maths of this, see [[kinetics-maths]].

?? Which change does NOT increase the rate of a reaction?
- Raising the temperature
- Increasing the concentration
- *Cooling the mixture
- Grinding a solid to powder
>> Lower temperature means fewer and gentler collisions, so the reaction slows.

## 3
**Reading a rate from data by hand.** Hydrogen peroxide breaks down and gives off oxygen. Gas collected, in cm³, is measured every 10 s: 0, 20, 36, 48, 56, 60.

| Time (s) | Gas (cm³) | Gain in last 10 s |
|---|---|---|
| 0 | 0 | |
| 10 | 20 | 20 |
| 20 | 36 | 16 |
| 30 | 48 | 12 |
| 40 | 56 | 8 |
| 50 | 60 | 4 |

The rate falls over time because reactant is used up. The initial rate is $20/10 = 2.0$ cm³/s. The final rate is $4/10 = 0.4$ cm³/s.

**A rate law.** For $\text{A} + \text{B} \rightarrow$ products, suppose experiments show

$$\text{rate} = k[\text{A}][\text{B}]$$

Double $[\text{A}]$ and $[\text{B}]$ both: rate becomes $2 \times 2 = 4$ times larger. Double only $[\text{A}]$: rate doubles.

**Half-life for a first-order reaction.** If the rate is $k[\text{A}]$, the time for half to react is constant: $t_{1/2} = 0.693 / k$. Suppose $k = 0.0693$ min⁻¹. Then $t_{1/2} = 10$ min. After 30 min, three half-lives have passed: $(1/2)^3 = 1/8 = 12.5\%$ remains.

| Time | 0 | 10 min | 20 min | 30 min |
|---|---|---|---|---|
| Fraction left | 1 | 0.5 | 0.25 | 0.125 |

?? A first-order reaction has a half-life of 10 minutes. What fraction remains after 30 minutes?
- 1/2
- 1/3
- *1/8
- 1/30
>> Three half-lives pass, so the amount is halved three times: 1/2 × 1/2 × 1/2.

## 4
**Under the hood (specialist).** The **rate law** is found by experiment and cannot be read from the balanced equation, except for single-step (elementary) reactions:

$$\text{rate} = k\,[\text{A}]^m[\text{B}]^n$$

The exponents $m$ and $n$ are the **orders**. Their sum is the overall order. Find them by the **method of initial rates**: vary one concentration at a time and see how the initial rate responds.

| Order | Rate law | Integrated form | Straight-line plot | Half-life |
|---|---|---|---|---|
| Zero | $-d[A]/dt = k$ | $[A] = [A]_0 - kt$ | $[A]$ vs $t$ | $[A]_0/2k$ |
| First | $-d[A]/dt = k[A]$ | $[A] = [A]_0 e^{-kt}$ | $\ln[A]$ vs $t$ | $0.693/k$ |
| Second | $-d[A]/dt = k[A]^2$ | $1/[A] = 1/[A]_0 + kt$ | $1/[A]$ vs $t$ | $1/(k[A]_0)$ |

Which plot is straight tells you the order.

```python
import numpy as np
t = np.array([0, 10, 20, 30, 40])            # minutes
A = np.array([1.00, 0.50, 0.25, 0.125, 0.0625])   # concentration
slope = np.polyfit(t, np.log(A), 1)[0]
print("first-order k =", -slope, "per minute")   # about 0.0693
```

**Mechanisms.** Most reactions go through several steps. The slowest, the **rate-determining step**, controls the overall rate, and the rate law reflects it. A proposed mechanism must agree with the observed rate law, which is how mechanisms are tested. Reactions on surfaces and with enzymes saturate: when all sites are busy, adding more reactant stops raising the rate. Enzyme behaviour follows the Michaelis-Menten form, $v = V_{\max}[S]/(K_M + [S])$ ([[enzymes]]).

**Temperature.** Rate constants follow the Arrhenius equation, so a rough rule is a doubling for each 10 °C near room temperature, but with large activation energies the factor is bigger.

**Failure modes.** Mixing is often rate-limiting in the lab and in industry, so a "slow reaction" may be a slow stirrer. Heat released by fast exothermic reactions can speed the reaction further, which can lead to runaway, a safety concern in chemical plants. Side reactions and impurities that poison a catalyst also change the measured rate.

?? In a reaction with rate = k[A][B], what happens to the rate if [A] is tripled and [B] is unchanged?
- It stays the same.
- *It triples.
- It rises ninefold.
- It falls to one third.
>> The rate is proportional to [A], so tripling [A] triples the rate.

## 5
**Open problems in the field.** One is following reactions on the timescale on which they happen. Zewail's femtochemistry, which won the Nobel Prize in Chemistry in 1999, used extremely short laser pulses to watch molecules as bonds broke and formed on timescales of a few hundred femtoseconds. Today, X-ray free-electron lasers extend this to watching the motion of atoms in more complex molecules, but the pictures are still hard to interpret for large systems.

Another is mechanism in complicated networks. A model of the burning of a real fuel can include thousands of reactions and hundreds of species, and an atmospheric model can be just as large. The rate constants for most of these have never been measured, and are estimated by rules or calculation, so simulations can disagree. In crowded places such as the inside of a living cell, rate laws derived for dilute solutions may fail, because molecules are few in number, packed together and sometimes held in compartments without a membrane.

A third is the link between theory and data: transition-state theory gives good results for many reactions but needs corrections for tunnelling, recrossing of the barrier and solvent effects, and the size of those corrections is hard to pin down.

Historically, Guldberg and Waage (1864) proposed that the rate of a reaction depends on the concentrations of the reactants (the law of mass action), which laid the ground for the rate laws used today, and which also led to the idea that reactions come to a balance where forward and backward rates are equal ([[equilibrium-chem]]).

Unknown: how to predict rate constants for new reactions from structure alone with chemical reliability, and how to describe kinetics in crowded, non-ideal environments.

This idea has no specific link to AI beyond the general use of simulation, so no separate AI section is given.

?? What happens to the rate laws of dilute solutions inside a crowded living cell?
- They apply exactly.
- *They may fail, because molecules are few and packed together, so dilute-solution assumptions do not hold.
- Cells have no reactions.
- The rate becomes infinite.
>> Crowding and small numbers of molecules break the assumptions behind simple rate laws.

