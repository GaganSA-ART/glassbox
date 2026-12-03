@@ cancer
say: Cancer begins when changes to a cell's genes let it divide out of control, and it can spread to other parts of the body.
mixup: Cancer is not one disease and it is not contagious. It is a family of hundreds of diseases, each driven by a different mix of gene changes, and a single "cancer gene" almost never does it alone.
real: In 2001 the drug imatinib was approved for chronic myeloid leukaemia. It was designed to block one faulty protein, made by a fused gene that comes from a swapped piece between chromosomes 9 and 22, the "Philadelphia chromosome" that Nowell and Hungerford first saw in 1960. It was one of the first cancer drugs built around a known genetic fault, and it turned an often-fatal leukaemia into a condition most patients could manage with daily tablets.

## 1
Picture a busy photocopier in an office. It makes a copy only when someone presses the button, and a safety switch stops it if the paper jams or the copies come out smudged.

Now imagine the button is stuck down and the safety switch is broken. The machine keeps churning out copies, and since each copy of a smudged page is smudged too, the pile fills with faulty pages. Worse, the copier starts sending copies to other offices.

That is cancer. Every cell in your body has instructions that say when to divide, when to wait, and when to destroy itself if something is wrong. Cancer starts when one cell picks up damage to those instructions, so it keeps dividing when it should not and ignores the stop signals. Its descendants crowd out healthy tissue, and some of them travel through the blood or lymph and start new growths elsewhere.

Most damaged cells never become cancer, because the body has many safeguards. It takes several things going wrong in the same cell line, which is why cancer becomes more common as people grow older.

?? What goes wrong in a cell that becomes cancerous?
- It stops being alive.
- *Damage to its genes lets it keep dividing and ignore the signals that should stop it.
- It catches an infection from a neighbouring cell.
- It grows too large to divide.
>> The cell's own control instructions are damaged, so growth no longer waits for permission.

## 2
**Cancer** is a group of diseases in which cells accumulate changes in their DNA ([[mutation|mutations]]) that let them multiply without the normal controls, invade nearby tissue and, in the worst cases, spread to distant organs.

**Two kinds of damaged gene** matter most.

- **Oncogenes** are normally "go" signals for [[cell-division|cell division]]. A change can leave them stuck on, like a jammed accelerator.
- **Tumour suppressors** are the brakes and the repair crew. They pause division, mend DNA, or order a damaged cell to die. Losing both copies of one removes a brake. The best known is *TP53*.

**Tumour, benign and malignant.** A lump of dividing cells is a tumour. A benign one stays put. A malignant one invades surrounding tissue and can seed **metastases**, new tumours elsewhere. Metastasis, not the first lump, is what causes most cancer deaths.

**Where the damage comes from.** Copying errors that happen by chance when cells copy their DNA ([[dna-replication]]), tobacco smoke, ultraviolet light, some infections such as the human papillomavirus, and inherited faults that start a person with one hit already in place ([[genetic-disease]]).

**What it is not.** It is not caused by a single event, it is not an infection you catch from another person, and it is not simply "too much growth": the cells have also lost the ability to die, to stay in place, and to be recognised by the immune system.

**How to think about it.** Cancer is evolution inside a body. A cell line with a lucky change grows faster, its descendants pick up further changes, and the fastest-growing, most evasive lines win ([[natural-selection]]). That one picture explains why tumours resist drugs, why they differ so much between patients, and why risk rises with [[ageing]]. It also links to [[health-disease]] and to [[screening]], which tries to find cancers before they spread.

?? Why is cancer risk higher in older people?
- Old cells have more DNA.
- *More time to collect several gene changes in the same cell line.
- Older people are exposed to infections more often.
- Cancer is passed on from older relatives.
>> Several independent hits are needed, and they accumulate with time.

## 3
**Why more than one hit?** Knudson (1971) studied a childhood eye cancer, retinoblastoma, and noticed that children who inherited a faulty copy of the *RB1* gene got several tumours, in both eyes, at young ages, while others got a single tumour later. His "two-hit" idea: a cell needs both copies of the suppressor gene knocked out.

A toy calculation (illustrative numbers, not real measurements). Suppose each copy of the gene is knocked out in a given retinal cell with probability $10^{-5}$ over childhood, and a child has $10^{7}$ retinal cells.

| Child | Hits needed in one cell | Chance per cell | Expected tumours |
|---|---|---|---|
| No inherited fault | 2 | $10^{-5} \times 10^{-5} = 10^{-10}$ | $10^{7} \times 10^{-10} = 0.001$ |
| One faulty copy inherited | 1 | $10^{-5}$ | $10^{7} \times 10^{-5} = 100$ |

Without the inherited fault, tumours are rare (about one child in a thousand in this toy), and mostly single. With it, the expected number is large, so tumours are very likely and often multiple. That matches what Knudson saw.

**Why risk climbs steeply with age.** If a cancer needs $k$ separate changes, each building up at a steady rate, the chance of having collected all of them grows roughly like age raised to the power $k-1$ (Armitage and Doll, 1954). With $k = 6$, doubling age from 30 to 60 multiplies the rate by about $2^{5} = 32$. Real data for many adult cancers do rise about that steeply, though the model is a simplification.

**A mutation need not be a point change.** Chromosomes can break and rejoin wrongly (the Philadelphia chromosome), genes can be copied many times, or switched off by chemical marks rather than by changing the letters ([[epigenetics]]).

?? In the toy table, why does a child with one inherited faulty copy get tumours so much more often?
- The faulty copy makes cells divide faster.
- *Only one more hit is needed in each cell, so the chance per cell is far higher.
- The other copy is also faulty.
- Retinal cells are special.
>> One extra hit with chance $10^{-5}$ is vastly likelier than two independent hits with chance $10^{-10}$.

## 4
**Under the hood (specialist).**

**Hallmarks.** Hanahan and Weinberg (2000, updated 2011 and 2022) listed capabilities that cancer cells acquire: self-sufficient growth signals, ignoring stop signals, resisting cell death, unlimited division (often by switching on telomerase), building blood supply, invading and spreading, and later evading the immune system and rewiring metabolism. It is a useful map, not a law.

**Drivers and passengers.** A typical solid tumour carries thousands of mutations, but only a handful, often two to eight, are "drivers" that give a growth advantage; the rest are "passengers" riding along. Telling them apart uses statistics (a gene mutated more often than chance predicts) and experiments.

**Mutational signatures.** Alexandrov and colleagues (2013) showed that different causes leave different patterns of letter changes in DNA, such as the signature of tobacco smoke or ultraviolet light, so the genome of a tumour keeps a record of what damaged it.

**Clonal evolution.** Nowell (1976) proposed that tumours evolve by mutation and selection. Sequencing different parts of one tumour shows branching family trees of cells, which is why a biopsy of one spot can miss a resistant part.

**Measuring benefit.** Screening has costs: **lead-time bias** (finding a cancer earlier adds survival time without extending life), and **overdiagnosis** (finding slow cancers that would never have caused harm). That is why trials count deaths, not just detections.

**Peto's paradox.** Big, long-lived animals do not get cancer much more often than mice, though they have far more cells. Explanations are debated; elephants carry about twenty copies of *TP53* (Sulak and colleagues, 2016), which may help.

**Where AI meets it.** The best-supported uses are in reading images and slides ([[medical-imaging]]): McKinney and colleagues (2020) reported that a deep network reading mammograms had fewer false positives and false negatives than the radiologists in their study sets, and Ardila and colleagues (2019) did similar work on lung scans. Deep networks also read pathology slides, and models help search for drugs ([[drug-discovery]]). The caution is real: a model trained at one hospital may fall when machines or patients differ, and finding more small cancers does not prove lives are saved. The analogy of "evolution inside a body" also meets evolutionary ideas in computing ([[evolutionary-games]]), but only loosely.

?? What is lead-time bias in cancer screening?
- Screening finds cancers that are not real.
- *Finding a cancer earlier makes survival look longer even if the time of death does not change.
- Screening causes cancer.
- Tests take a long time to give results.
>> Counting survival from an earlier diagnosis date can add time on paper without adding life.

## 5
**Open problems in the field.**

- **Metastasis.** Why does one cell in a million leave a tumour, survive in blood, and settle in a new organ, sometimes after years of dormancy? Much is still unknown.
- **Normal tissue is full of cancer mutations.** Martincorena and colleagues (2015) found that sun-exposed skin on the eyelid, which looks normal, was packed with small patches of cells carrying known cancer driver mutations. So mutations alone are not enough, and what lets a few patches turn into disease is an active question.
- **Early detection.** Blood tests that look for fragments of tumour DNA could find several cancers at once, but whether they reduce deaths is being tested in trials, and false alarms matter.
- **Resistance.** Tumours often adapt to targeted drugs and to immunotherapy.

**Where it meets AI.** In a trial in Sweden, Lång and colleagues (2023) found that using AI to support the reading of mammograms found at least as many cancers (about 6 per 1,000 women screened against about 5 per 1,000 with standard reading, a difference that was not statistically significant) while cutting the number of screen readings by radiologists by about 44 per cent. What is still open is whether such tools lower deaths over time, how they perform across populations, and how to stop them finding harmless lesions. Learning tumour biology from large genome and image collections is another hope, and AI for [[protein-folding]] helps with drug targets, but a cure through computation alone is not in sight.

Open: what turns a mutated cell into a cancer, how to stop spread, and how to prove that earlier finding saves lives.

?? What did Martincorena and colleagues (2015) find in normal eyelid skin?
- No gene changes at all.
- *Many small patches of cells carrying cancer driver mutations, even though the skin looked healthy.
- Only inherited mutations.
- That skin never becomes cancerous.
>> Driver mutations are common in healthy tissue, so cancer needs more than mutations alone.

@@ cell-division
say: Cells copy their DNA and split in two, which is how bodies grow and mend themselves.
mixup: Cell division is not just splitting in half. Splitting is the last step; the careful part is copying every chromosome first and then sharing the copies out so each daughter cell gets exactly one full set.
real: In 2001 Leland Hartwell, Tim Hunt and Paul Nurse shared the Nobel Prize in Physiology or Medicine for finding the controls of the cell cycle. Hartwell studied yeast mutants stuck at particular stages, Nurse found a key regulator in fission yeast, and Hunt found proteins in sea urchin eggs whose levels rise and fall with each division, which he called cyclins. The same machinery runs in human cells, and it is the part that goes wrong in cancer.

## 1
Imagine copying a recipe book before giving one to each of two cooks. If you simply tore the book in half, each cook would have half the recipes. So you photocopy every page first, check the copies, and only then hand a complete book to each cook.

A cell does this. Before it divides, it copies all its DNA, its book of instructions. Then it lines up the copies, pulls them apart so each end of the cell gets one complete set, and finally pinches in the middle to make two cells.

This happens constantly. A cut on your finger heals because cells near the edge divide to fill the gap. A baby grows because cells divide. Your gut lining is replaced every few days. The trick is that each new cell must be a full copy, with nothing missing and nothing doubled.

?? Why must a cell copy its DNA before it splits?
- So that the cell becomes larger.
- *So that each of the two new cells ends up with a complete set of instructions.
- So that it can get rid of old DNA.
- Because the pinch needs DNA to work.
>> Splitting without copying would leave each new cell with only half the instructions.

## 2
**Cell division** is the process by which one cell becomes two. In body cells it follows a repeating pattern, the **cell cycle**.

1. **Growth phase (G1).** The cell grows and does its normal job.
2. **Copying phase (S).** The cell copies all its DNA ([[dna-replication]]). Each [[chromosomes|chromosome]] now consists of two identical halves joined together.
3. **Preparation (G2).** The cell checks the copies and builds the machinery to share them.
4. **Mitosis (M).** The copies are pulled apart, one full set to each end, and the cell pinches in two (cytokinesis).

**Why it matters.** Growth, wound healing, replacing worn-out cells, and the start of every new organism ([[reproduction-development]]) all depend on division. When it is too slow, tissues fail; when it is out of control, you get [[cancer]]. Tumour drugs and radiation work mainly by harming cells that divide fast, which is also why they affect hair roots and the gut lining.

**What it is not.** It is not the same as meiosis, a special division that makes eggs and sperm with half the usual set ([[meiosis]]). Nor is it the same as growth alone: a cell can grow without dividing.

**How to think about it.** Division is a copy-check-share process with checkpoints, like a factory line with inspectors. The cell does not move on until the previous step is done properly. It needs the idea of a [[cells|cell]], and it feeds into [[stem-cells]], [[cloning]] and [[ageing]].

?? In which phase of the cell cycle is DNA copied?
- G1
- *S
- M
- Cytokinesis
>> S stands for synthesis, the phase in which the cell makes a second copy of its DNA.

## 3
**Counting chromosomes by hand.** A human body cell has 46 chromosomes. Follow one cell through the cycle:

| Stage | Chromosomes | DNA copies (chromatids) |
|---|---|---|
| Start of G1 | 46 | 46 |
| After S phase | 46 (each now double) | 92 |
| Mitosis, chromatids pulled apart | 92 single chromosomes briefly | 92 |
| Two new cells | 46 in each | 46 in each |

The number of chromosomes stays 46 in each cell; what the copying phase adds is a second copy of each, and mitosis separates the two copies of every chromosome so that each daughter gets one.

**How the pulling works.** Protein fibres called microtubules form a spindle. They attach to a patch on each chromosome, the kinetochore, from opposite poles. A checkpoint holds the cell until every chromosome is attached from both sides, and only then is the glue between the two copies cut.

**Doubling arithmetic.** If one cell divides every 24 hours:

- After 5 days: $2^{5} = 32$ cells.
- After 30 divisions: $2^{30} \approx 10^{9}$, a billion cells.
- An adult human has about $3.7 \times 10^{13}$ cells ($\approx 2^{45}$), so about 45 rounds of doubling from one egg, though in reality many cells die and are replaced, so the true number of divisions in a life is far higher.

?? A cell with 46 chromosomes has just finished copying its DNA but has not yet divided. How many chromosomes and how many DNA copies (chromatids) does it have?
- 92 chromosomes and 92 chromatids
- *46 chromosomes and 92 chromatids
- 46 chromosomes and 46 chromatids
- 23 chromosomes and 46 chromatids
>> Copying doubles each chromosome into two joined copies, without changing the chromosome count.

## 4
**Under the hood (specialist).**

**The clock is a set of switches.** Cyclin-dependent kinases (CDKs) are enzymes that only work when partnered with a cyclin. Cyclin levels rise and fall through the cycle, so CDK activity does too. Each peak triggers the next phase. Checkpoints can stop the cycle: the G1 checkpoint (where p53 and the retinoblastoma protein act), a G2 checkpoint that checks for damage and incomplete copying, and the spindle assembly checkpoint during mitosis. Cancer commonly breaks them.

**Fidelity.** After proofreading by the copying enzyme and mismatch repair afterwards, errors in copying are roughly one in $10^{9}$ to $10^{10}$ letters per copy. A human cell has about $6.4 \times 10^{9}$ letters, so on the order of a few new changes per division. That is a small number, but over trillions of divisions it is how [[mutation|mutations]] arise.

**Limits.** Hayflick (1961) found that normal human cells in culture divide about fifty times before stopping. The ends of chromosomes, the telomeres, shorten with each division, and an enzyme, telomerase, rebuilds them in stem cells and in most cancers (Blackburn, Greider and Szostak shared the 2009 Nobel Prize for this).

**Other ways to divide.** Bacteria split by binary fission, with a ring of the protein FtsZ at the middle. Plant cells build a new wall across the cell (a cell plate) instead of pinching.

**How it is measured.** Flow cytometry counts DNA amount per cell to find the share in each phase; time-lapse microscopy follows single cells; a labelled building block of DNA shows which cells are copying.

**Where AI meets it.** Mostly as a tool for watching it. Time-lapse movies of dividing cells are huge, so networks are trained to find each cell's outline and follow it from frame to frame ([[segmentation]], [[cnn-architectures]]). The U-Net design (Ronneberger, Fischer and Brox, 2015) won a cell-tracking challenge that year, and general tools such as Cellpose (Stringer and colleagues, 2021) now outline cells in many kinds of images. The link is practical rather than conceptual: division is not modelled by AI ideas, but AI saves researchers from tracing cells by hand.

?? What stops a cell entering the next stage of mitosis before its chromosomes are properly attached?
- The shortening of telomeres.
- *The spindle assembly checkpoint.
- The cell membrane.
- Cell wall formation.
>> The checkpoint holds the cell until every chromosome is attached from both poles.

## 5
**Open problems in the field.**

- **Size and timing.** How does a cell "know" when it is big enough to divide? Work on yeast and bacteria suggests different rules, such as adding a fixed amount of size each cycle, and whether human cells follow a simple rule is still argued.
- **Errors that survive.** Cells with the wrong number of chromosomes (aneuploidy) are common in tumours, yet they are usually harmful to normal cells. Why tumours tolerate them is not fully settled.
- **Ageing.** How much of ageing is down to division limits and how much to damage in cells that no longer divide is debated ([[ageing]]).
- **Therapies.** Drugs that block division (taxanes, CDK4/6 inhibitors) work for some cancers but cells often find a way round them.

**Landmarks.** Walther Flemming described chromosomes pulling apart in the 1880s and named mitosis. Meselson and Stahl (1958) showed that DNA copying keeps one old strand in each new molecule ([[dna-replication]]). Single-cell studies have since shown how variable division really is, even between neighbouring cells.

**Where it meets AI.** Deep networks can now predict the stage of the cell cycle from a cell's picture alone, without a dye, and can flag abnormal mitoses in tumour slides, which pathologists count to grade cancers. The open question is whether such models, trained on images, can say anything about the causes of division timing rather than just recognising its look. That would need models tied to experiments, not only to pictures.

Open: how cells measure their own size, why wrong chromosome numbers are tolerated in tumours, and how division shapes ageing.

?? What did Meselson and Stahl (1958) show?
- DNA is made of two strands.
- *When DNA is copied, each new molecule keeps one old strand and gets one new strand.
- Cells divide every 24 hours.
- Chromosomes shorten with each division.
>> Their experiment with heavy and light nitrogen showed the copying is "semi-conservative".

@@ cell-membrane
say: A thin, oily skin around the cell controls what goes in and out.
mixup: The membrane is not a solid wall. It is a thin, flexible, fluid sheet whose parts drift around, and the proteins set into it, not the oily sheet itself, do most of the choosing about what gets through.
real: In 1925 Evert Gorter and François Grendel took the fatty substances out of red blood cells, spread them as a single layer on water, and measured the area. It came to about twice the surface area of the cells they started from, so they concluded that the cell's skin is two layers of fat molecules thick. Their measurements had errors that happened to cancel out, but the conclusion was right and became the basis of every later picture of the membrane.

## 1
Think of a soap bubble, or a drop of oil on water. Oil and water do not mix. If you could build a skin out of molecules that have a head that loves water and a tail that hates it, they would arrange themselves in a double sheet, with tails tucked inside, hidden from the water, and heads facing out on both sides.

That is what a **cell membrane** is. It is a sheet of fatty molecules, only two molecules thick, wrapped round the cell. Because the middle is oily, water-loving things such as salts and sugars cannot just slip through. Oily things and small gases can.

Set into this sheet are protein doors, pumps and sensors. They let in food, throw out waste, and receive messages from outside. So the cell keeps its insides different from the outside world, which is what being a separate living thing needs.

?? Why can't salts and sugars simply pass through the oily middle of the membrane?
- The membrane is made of metal.
- *They like water and dislike oil, so they cannot dissolve in the oily middle.
- They are too heavy.
- They are not allowed by the nucleus.
>> Water-loving particles are not comfortable in the oily core, so they need special protein routes.

## 2
The **cell membrane** (or plasma membrane) is a double layer of **phospholipid** molecules with proteins embedded in it. It forms the boundary of every [[cells|cell]].

**A phospholipid** has a water-loving head and two oily tails. In water, they assemble themselves into a double layer with tails facing inward. No one has to build it: it forms on its own, because tails sheltering from water is the lowest-energy arrangement.

**What it does.**

- **Separates** the inside of the cell from the outside, so cells can keep chemicals at different levels.
- **Selects.** Small oily molecules (oxygen, carbon dioxide) slip through. Ions and large molecules need protein channels or pumps ([[transport]], [[ion-channels]]).
- **Communicates.** Receptor proteins detect hormones and signals.
- **Anchors** the cell to its neighbours and its skeleton.

**Fluid mosaic.** Singer and Nicolson (1972) described it as a fluid sheet in which proteins float like icebergs in a sea, and parts can move sideways.

**Everyday meetings.** Soap, alcohol and many disinfectants work by dissolving or disturbing membranes, which is why they kill bacteria and enveloped viruses. Many medicines have to cross membranes or bind to proteins in them.

**How to think about it.** The membrane is a self-assembling filter with controllable gates. It rests on chemistry ([[biomolecules]]) and it makes [[transport]] and the electrical signals in nerves possible.

?? What happens to phospholipids in water?
- They dissolve completely.
- *They assemble themselves into a double layer with their oily tails inside.
- They sink to the bottom as a powder.
- They turn into proteins.
>> Tails shelter from water in the middle, heads face the water on both sides.

## 3
**Gorter and Grendel's reasoning, worked through.** They counted the cells in a known volume of blood, found the total surface area of those cells, extracted all the fat, and spread it on water until it formed a single layer one molecule thick, then measured that area.

- If the cell skin were a single layer, the fat film would cover about the same area as the cells.
- If it were a double layer, it would cover about twice as much.

They found about twice the area, so a double layer.

**How many molecules are in a membrane?** A round cell 10 micrometres across has a surface area of

$$4\pi r^2 = 4\pi (5\,\mu\text{m})^2 \approx 314\,\mu\text{m}^2 = 3.1 \times 10^{8}\,\text{nm}^2.$$

Each lipid head takes up roughly $0.65\ \text{nm}^2$, so one layer holds about $3.1 \times 10^{8} / 0.65 \approx 4.8 \times 10^{8}$ lipids, and the two layers about $10^{9}$, a billion molecules. The membrane itself is about 5 nanometres thick, roughly 2,000 times thinner than the cell is wide.

**Who gets through.** Overton noticed in the 1890s that the more a substance dissolves in oil compared with water, the faster it enters cells. A rough picture: the permeability $P$ is proportional to the partition coefficient $K$, which says how much more it likes oil than water, times how quickly it diffuses, divided by the thickness. Doubling $K$ doubles $P$. An ion with a $K$ a million times smaller than a small oily molecule crosses roughly a million times more slowly without help, which is why cells need channels.

?? If a cell's skin were a single layer rather than a double, what would Gorter and Grendel have measured?
- The film would have had about twice the area of the cells.
- *The film would have had about the same area as the cells.
- The film would have had no area.
- The film would have been three layers thick.
>> A single layer would cover roughly the cells' surface area; the doubled area pointed to two layers.

## 4
**Under the hood (specialist).**

**Composition.** Membranes hold several kinds of lipid: phospholipids, cholesterol (which stiffens animal membranes and tunes their fluidity) and glycolipids. Proteins make up around half the mass of many membranes. The two sides differ: some lipids sit mostly in the outer layer, others in the inner, and a few enzymes called flippases keep it that way. Lipids swap sides spontaneously only over hours or days, but move sideways a few micrometres in a second.

**Why it forms.** The hydrophobic effect: water molecules lose freedom when they pack around oily tails, so hiding the tails raises the entropy of the water. The sheet is held together by that, not by chemical bonds, so it can bend, fuse and bud off tiny bubbles (vesicles).

**Crossing the membrane.**

| Route | Energy needed | Example |
|---|---|---|
| Simple diffusion | None | Oxygen, carbon dioxide |
| Channel or carrier, downhill | None | Glucose carrier, water through aquaporins |
| Pump, uphill | ATP | Sodium-potassium pump |
| Vesicles | ATP | Bulk uptake, hormone release |

**Electrical voltage.** Pumps and channels keep ions at different levels on both sides, so a nerve cell has about $-70$ mV inside. The voltage a single ion would produce at balance is given by the Nernst equation, $E = \frac{RT}{zF}\ln\frac{C_\text{out}}{C_\text{in}}$ ([[ion-channels]]).

**Contested details.** "Lipid rafts", small ordered patches thought to organise proteins, are real in model membranes but argued over in living cells, where they may be tiny and short-lived.

**Where AI meets it.** In three practical ways. Drug designers use rules such as Lipinski's "rule of five" (1997) and trained models to guess whether a molecule will cross membranes, so it can work as a pill ([[drug-discovery]]). Predicting protein shapes ([[protein-folding]]) has covered many membrane proteins, though the predictions show the protein alone, without the membrane around it that shapes it. And computer simulations of every atom in a membrane use machine learning to speed up the force calculations. The AI ideas do not explain the membrane; they help us study it.

?? Which route across the membrane needs energy from ATP to move something uphill?
- Simple diffusion of oxygen.
- *A pump such as the sodium-potassium pump.
- Water moving through an aquaporin.
- A glucose carrier moving glucose downhill.
>> Moving a substance against its gradient takes energy; downhill routes do not.

## 5
**Open problems in the field.**

- **Crowded and active.** Real membranes are packed with proteins and are not at rest. How the mix of hundreds of lipid types is organised, and why cells make so many kinds, is still being worked out.
- **Rafts and domains.** Whether lipid rafts matter in living cells, at what size, and for how long, remains debated.
- **Membrane proteins.** They are a large share of drug targets but hard to study, because they need their lipid surroundings. Cryo-electron microscopy has transformed this in the last decade.
- **Origins.** How the first simple membranes formed from fatty acids on the early Earth, and how they began to hold genetic material, is an active question in the origin of life.

**Landmarks.** Gorter and Grendel (1925) found the double layer; Singer and Nicolson (1972) the fluid mosaic; Peter Agre's discovery of aquaporin water channels was recognised with the Nobel Prize in Chemistry in 2003.

**Where it meets AI.** Three open questions: can learned models of molecules predict how a drug crosses real membranes, with their proteins and cholesterol, better than simple rules? Can neural networks stand in for the costly physics in simulations of membranes? And can structure predictors learn how proteins fold *in* a membrane, not just in water? All three are being worked on and none is settled.

Open: how living membranes are organised at small scale, and how to predict what crosses them.

?? What did Singer and Nicolson (1972) propose?
- That membranes are a solid shell.
- *That membranes are fluid sheets in which proteins float and move.
- That membranes have no proteins.
- That membranes are one molecule thick.
>> The "fluid mosaic" picture treats the membrane as a moving sea, not a fixed wall.

@@ cells
say: All living things are made of cells, and every cell comes from an earlier cell.
mixup: The cell is not a "building block" in the sense of a dead brick. It is a tiny working system: it takes in energy, keeps its insides in order, and copies itself. That is why the cell, not an atom or a molecule, is counted as the smallest unit of life.
real: In 1665 Robert Hooke published Micrographia, with drawings from his microscope, including a thin slice of cork. He saw rows of tiny empty boxes and called them "cells", after the small rooms in a monastery. What he saw were the walls of dead plant cells. In 1838 and 1839 Matthias Schleiden and Theodor Schwann said that plants and animals are made of cells, and in 1855 Rudolf Virchow put it that every cell comes from another cell.

## 1
Take a clock apart. A gear on its own does not tell the time. A spring on its own does not tell the time. Only when enough of the parts are together and working does the clock tell the time. The smallest piece that can still do it is the whole small clock.

Life is like that, and the smallest piece that is truly alive is the **cell**. A cell is a tiny bag, much too small to see, with everything needed inside: instructions, machinery to build things, and a way to use energy. Cut a cell in half and neither half lives for long.

Some living things are a single cell, such as bacteria. You are made of about thirty-seven trillion of them, each doing a job: carrying oxygen, sending signals, making skin. And every one of them came from an earlier cell, going back through your parents, and through all of life, to the first cells billions of years ago.

?? Why do we say the cell is the smallest unit that is truly alive?
- Because cells can be seen with the eye.
- *A cell has everything needed to live and copy itself, and its parts on their own do not.
- Because cells are made of one atom.
- Because cells do not change.
>> Take a cell apart and the pieces cannot do what the whole can.

## 2
**Cell theory** has three main parts:

1. All living things are made of one or more cells.
2. The cell is the basic unit of structure and function in living things.
3. All cells arise from existing cells.

**Two main kinds of cell** ([[prokaryote-eukaryote]]). Bacteria and archaea have simple cells with no separate nucleus. Animals, plants, fungi and many single-celled organisms have cells with a nucleus and inner compartments ([[organelles]]). Every cell has a boundary ([[cell-membrane]]), watery contents, DNA ([[chromosomes]]), and the ability to build proteins.

**Where you meet it.** Every medical blood count, a test for infection grown on a dish, a biopsy, and a vaccine's effect all rest on life being made of cells. [[microscopes]] reveal them, [[tissues-organs]] are cells working together, and [[cell-division]] is how new cells appear.

**What it is not.** Viruses are not cells; they have no cell machinery and can copy only inside a host cell ([[viruses]]). Not every cell is tiny: an ostrich egg is a single cell. And some cells depart from the neat picture: skeletal muscle fibres have many nuclei, and mature red blood cells in mammals have none.

**How to think about it.** Cell theory turns the huge variety of life into one pattern: a bounded, self-copying chemical system. It rests on the checklist of [[life-features]] and underlies [[health-disease]], since illness often begins with trouble inside or between cells.

?? Which of these is NOT a cell?
- A bacterium.
- A human nerve cell.
- *A virus particle.
- A yeast cell.
>> A virus has no cell machinery of its own and can only copy itself inside a host's cell.

## 3
**Why cells are small: a calculation.** Imagine a cell as a cube. Nutrients enter through the surface, but must feed the whole volume.

| Side length | Surface area | Volume | Area : volume |
|---|---|---|---|
| 1 micrometre | $6\ \mu\text{m}^2$ | $1\ \mu\text{m}^3$ | 6 |
| 10 micrometres | $600\ \mu\text{m}^2$ | $1{,}000\ \mu\text{m}^3$ | 0.6 |
| 100 micrometres | $60{,}000\ \mu\text{m}^2$ | $10^{6}\ \mu\text{m}^3$ | 0.06 |

A cube ten times wider has a hundred times more surface but a thousand times more volume. The bigger it grows, the less surface each bit of its contents has to feed it through.

**Diffusion is slow over distance.** The time for a molecule to wander a distance $L$ is about $t \approx L^2 / 2D$. For a small molecule in water, $D \approx 10^{-9}\ \text{m}^2/\text{s}$.

- Across a cell of 10 micrometres ($10^{-5}$ m): $t \approx 10^{-10} / (2 \times 10^{-9}) = 0.05$ seconds.
- Across 1 centimetre ($10^{-2}$ m): $t \approx 10^{-4} / (2 \times 10^{-9}) = 50{,}000$ seconds, about 14 hours.

So a cell can rely on diffusion to mix its contents, and a large body cannot. That is why big animals need blood circulation, and why cells stay small and divide rather than just growing.

Cells in your body range from about 5 micrometres to over a metre (a nerve cell running down the leg), but the long ones have special transport systems.

?? A cell grows 10 times wider but keeps the same shape. How does its surface area compared with its volume change?
- It increases 10 times.
- *Area grows 100 times and volume 1,000 times, so each bit of volume has 10 times less surface.
- It does not change.
- It increases 100 times.
>> Area scales with the square of size and volume with the cube.

## 4
**Under the hood (specialist).**

**Size and complexity.** A typical bacterium is 1 to 5 micrometres long; typical animal cells are 10 to 30 micrometres. Eukaryotic cells are around a thousand times larger in volume than bacteria, which is possible partly because of mitochondria, the inherited remains of an ancient bacterium that provide energy inside the cell.

**The minimal cell.** Hutchison and colleagues (2016) at the J. Craig Venter Institute built a bacterial cell, JCVI-syn3.0, with a designed genome of 473 genes, the smallest known to support independent life. About a third of those genes had no known function at the time, so even the simplest cell holds parts we do not fully understand.

**Whole-cell models.** Karr and colleagues (2012) built a computer model of a small bacterium, *Mycoplasma genitalium*, with its genes and the chemical reactions they drive, and predicted how fast it divides. It was a landmark, but only for a very simple cell.

**Measuring cells.** Flow cytometry counts and sorts cells by light signals; single-cell sequencing reads the active genes in each cell separately; super-resolution and electron microscopy show fine detail.

**Exceptions that test the rule.** Syncytia (fused cells with many nuclei), the shared cytoplasm in some fungi, and the question of whether viruses are alive show that the cell theory is a strong rule with fuzzy edges.

**Where AI meets it.** Single-cell sequencing yields measurements for millions of cells, which suits models trained with [[self-supervised]] learning: Geneformer (Theodoris and colleagues, 2023) was pretrained on tens of millions of cells and then adapted to tasks such as predicting the effect of switching off a gene ([[pretraining]], [[embedding]]). Image networks count and classify cells in blood smears and slides ([[medical-imaging]]). The analogy to language models, where cells are like sentences and genes like words, is helpful but loose: a cell is a physical system, not text.

?? What was notable about the cell JCVI-syn3.0?
- It was the largest cell ever made.
- *It had a designed genome of only 473 genes, yet could live and divide.
- It had no DNA.
- It was a virus.
>> It showed how few genes an independent cell can get by with, and how many we cannot yet explain.

## 5
**Open problems in the field.**

- **What is the smallest living thing?** The boundary between chemistry and life is hard to draw: viruses, giant viruses and minimal cells blur it.
- **Origin of cells.** How the first cells arose from chemistry is unsolved. Theories start with lipid bubbles holding self-copying molecules.
- **The virtual cell.** Can we predict what a cell will do from its genes? Karr and colleagues' bacterium (2012) was one step; Bunne and colleagues (2024) set out how AI and large cell datasets might build much broader "virtual cells", and what stands in the way, mainly data quality and the cost of experiments to test predictions.
- **Cell types.** Cell atlases have found far more kinds of human cell than the old textbooks listed, and whether "type" is a clean idea or a gradual spectrum is argued.

**Where it meets AI.** Is a model that predicts a cell's response to a drug actually learning biology, or only patterns in a particular lab's data? Evaluations so far suggest that simple baselines can match fancy models on some tasks, so claims need testing on new experiments. Honest caution is needed.

Open: whether a cell can be understood well enough to simulate, and what the simplest possible life looks like.

?? What did Rudolf Virchow's 1855 statement add to cell theory?
- That cells can be seen with a microscope.
- *That every cell comes from an earlier cell.
- That plants have cells.
- That cells are empty boxes.
>> It ruled out cells arising from non-living matter, which fits the later experiments against spontaneous generation.

@@ chromosomes
say: DNA is packed into chromosomes, and the full set of DNA in an organism is its genome.
mixup: The number of chromosomes says nothing about how complex an organism is. A dog has 78, a human 46 and a fruit fly 8; chromosomes are just the way the DNA is packaged, and more packages does not mean more genes or a cleverer animal.
real: In 1956 Joe Hin Tjio and Albert Levan reported that human cells have 46 chromosomes, not the 48 that had been believed for about thirty years. Using a better way to spread the chromosomes flat on a slide, they counted again and again and got 46. Three years later Jérôme Lejeune and colleagues found that children with Down syndrome have an extra copy of the small chromosome 21, the first time a medical condition was tied to a chromosome count.

## 1
Imagine you have to carry a thread two metres long inside a ball a few thousandths of a millimetre across. If you stuff it in, it will tangle. But if you wind it round spools, then coil the spools, then fold the coils into neat loops, it fits and you can still find the part you want.

Your cells do exactly this with DNA. Each cell holds about two metres of DNA, which would never fit in a loose tangle. So the DNA is wound round small protein spools, coiled, and folded into 46 separate bundles. Each bundle is a **chromosome**.

The complete set of DNA in a person, all 46 chromosomes' worth, is the **genome**. Before a cell divides, the chromosomes are copied and then packed down tight, into the X-shaped objects in textbook pictures, so that they can be carried safely to the two new cells.

?? Why is DNA wound and folded into chromosomes?
- So that it can float freely in the cell.
- *So that two metres of it can fit in a tiny nucleus and be shared out without tangling.
- To make it shorter in length.
- To remove the genes it does not need.
>> Packing keeps the DNA tidy and small enough to fit, and lets whole copies be moved.

## 2
A **chromosome** is one very long DNA molecule wrapped around proteins called **histones**. A **genome** is the complete set of DNA in an organism, including all its chromosomes and its genes.

**In humans.** Cells have 23 pairs of chromosomes: 22 pairs of ordinary ones (autosomes) and one pair of sex chromosomes (XX or XY). One of each pair comes from each parent. The genome has about 3.1 billion letters in a single set ([[dna-structure]]) and roughly twenty thousand genes that code for proteins.

**Why it matters.**

- A cell needs the right number of each chromosome. A missing or extra copy can cause disease: Down syndrome is three copies of chromosome 21, and Turner syndrome is a single X.
- Chromosomes are how DNA is shared out during [[cell-division]] and halved in [[meiosis]].
- Reading the whole genome is the job of [[genomics]].

**Where you meet it.** In genetic counselling, in prenatal tests that look for extra chromosomes, and in cancer diagnosis, where chromosome rearrangements are clues ([[cancer]]).

**What it is not.** A chromosome is not the same as a gene. A chromosome carries hundreds to thousands of genes, strung along it.

**How to think about it.** The chromosome is a library volume and the genome is the whole library; packaging is how the library is stored, and also how the cell controls which pages can be read ([[epigenetics]]). It builds on [[cells]] and [[dna-structure]].

?? A child has three copies of chromosome 21. Which statement fits best?
- The child has too many genes in one gene.
- *The child has an extra whole chromosome, which is the cause of Down syndrome.
- The child has a missing sex chromosome.
- The child has a normal chromosome count.
>> Down syndrome comes from a third copy of chromosome 21.

## 3
**How long is the DNA in one cell?** The haploid human genome has about $3.1 \times 10^{9}$ letters (base pairs). Each pair takes up about $0.34$ nm of the double helix:

$$3.1 \times 10^{9} \times 0.34\ \text{nm} \approx 1.05 \times 10^{9}\ \text{nm} \approx 1\ \text{m}.$$

A cell has two sets, so about 2 metres. A nucleus is about 6 micrometres across. So the DNA is roughly $2 / (6 \times 10^{-6}) \approx 3 \times 10^{5}$ times longer than the nucleus is wide.

**Packing in levels.**

| Level | What it is |
|---|---|
| Double helix | DNA, 2 nm wide |
| Nucleosome | About 147 letters of DNA wound around 8 histone proteins, like thread on a spool |
| Chain of nucleosomes | "Beads on a string", about 11 nm wide |
| Folded loops | The string is looped and folded in the nucleus |
| Mitotic chromosome | The tightly packed X shape seen in cell division |

**Compaction in cell division.** Chromosome 1 has about $2.5 \times 10^{8}$ letters, which is $2.5 \times 10^{8} \times 0.34\ \text{nm} \approx 85$ mm of DNA. When it is packed for division, it is about 10 micrometres long. So $85{,}000\ \mu\text{m} / 10\ \mu\text{m} \approx 8{,}500$: roughly eight-thousand-fold shorter.

**Reading a karyotype.** Cells are stopped in division, stained to show banding patterns, and the chromosomes are laid out by size. Counting 47 with three copies of the 21st pair is how trisomy is spotted.

?? About how many times shorter does chromosome 1 become when packed for cell division?
- About 8 times
- About 85 times
- *About 8,500 times
- About 3 million times
>> 85 mm of DNA in a chromosome about 10 micrometres long gives roughly 8,500-fold compaction.

## 4
**Under the hood (specialist).**

**Structure.** Each chromosome has a centromere, where the spindle attaches, and telomeres at its ends, protective caps ([[cell-division]]). Histones carry chemical marks (methyl, acetyl) that loosen or tighten the packing, so genes in open regions (euchromatin) can be read and those in tight regions (heterochromatin) mostly cannot ([[epigenetics]], [[gene-regulation]]).

**Number varies freely.** Potatoes have 48 chromosomes, dogs 78, fruit flies 8; the Indian muntjac deer has only 6 in females. Plants are often polyploid, with extra whole sets.

**The genome's full text.** The first human genome drafts appeared in 2001 and the project was declared complete in 2003, but some regions, such as the repeats around centromeres, stayed unread. Nurk and colleagues (2022) finally reported a complete gapless sequence of a human genome (the T2T-CHM13 sequence), adding about 8 per cent that was missing.

**The three-dimensional genome.** Lieberman-Aiden and colleagues (2009) developed Hi-C, a method that records which stretches of DNA touch each other in the nucleus. It showed that each chromosome occupies its own territory and is organised in domains. Later work (Rao and colleagues, 2014) found loops, and models of "loop extrusion" by the ring-shaped proteins cohesin and condensin (Fudenberg and colleagues, 2016) can explain many of them. How far this shapes gene activity is still debated.

**Where AI meets it.** The genome is a very long text of four letters, so [[transformer|transformer]]-style networks have been trained to read it. Enformer (Avsec and colleagues, 2021) predicts gene activity from DNA sequence up to about 200,000 letters long, and Akita (Fudenberg, Kelley and Pollard, 2020) predicts Hi-C contact maps from sequence alone. Networks also help sort chromosome images into karyotypes. The link to language is partly real, since both use sequences and [[tokens]] of a sort, and partly loose: DNA has no grammar written by anyone, it is the product of evolution, and many things that decide gene activity are not in the sequence at all.

?? What does the Hi-C method record?
- The number of chromosomes in a cell.
- *Which regions of DNA are physically close to each other in the nucleus.
- The order of letters in DNA.
- Which proteins are in the cell.
>> It joins DNA pieces that touch, then reads them, to map the genome's three-dimensional folding.

## 5
**Open problems in the field.**

- **How does folding control genes?** Loops and domains clearly exist, but experiments that remove them sometimes change gene activity only a little. Whether the shape is a cause or a side effect is argued.
- **Aneuploidy.** Cells with the wrong chromosome count are common in tumours and in early embryos. Why many embryos are mosaics, and how often that matters, is under study.
- **Pangenomes.** One reference genome is a poor description of humanity. Projects are building collections of many genomes to capture variation ([[genomics]]).
- **Centromeres.** Their DNA repeats change fast, yet they must work the same way. How is still unknown.

**Landmarks.** Nurk and colleagues (2022) completed the human sequence. Lieberman-Aiden and colleagues (2009) opened the study of genome folding.

**Where it meets AI.** Can a model trained only on DNA letters learn the rules that decide where genes switch on? Enformer showed substantial success, but later tests (Sasse and colleagues, 2023, among others) found that such models can miss the direction of an effect when a single letter is changed, and explain little of the differences in gene activity between people. So they are good at predicting from sequence what is typical, and less trustworthy for predicting the effect of a single change in one person, which is what medicine needs. Whether bigger models trained on many species can close the gap is open.

Open: whether the three-dimensional shape of chromosomes drives gene control, and whether sequence models can predict the effect of single changes in a genome.

?? Who first reported a complete, gap-free human genome sequence in 2022?
- Tjio and Levan
- Lieberman-Aiden and colleagues
- *Nurk and colleagues
- Meselson and Stahl
>> The Telomere-to-Telomere consortium, led by Nurk and colleagues, filled the remaining gaps.

@@ circadian
say: A daily rhythm, set by a clock in the brain and tuned by light, tells the body when to feel awake, sleepy or hungry.
mixup: The body clock is not just a response to daylight or to your habits. It keeps running on its own in the dark with a period close to, but not exactly, 24 hours, and light is what resets it each day. That is why a flight across time zones leaves it out of step.
real: In 2017 the Nobel Prize in Physiology or Medicine went to Jeffrey Hall, Michael Rosbash and Michael Young for discovering how the body clock works at the level of single cells. Building on a 1971 discovery by Ronald Konopka and Seymour Benzer of fruit flies whose daily rhythm was changed by a mutation in a gene they named period, the three showed that the gene's protein builds up and then switches its own gene off, in a cycle of about a day.

## 1
Think of a drummer who keeps a steady beat even when the music stops. Each morning someone gives the drummer a nod, a small correction to keep in time with the band.

You have a drummer like that in your head. A tiny cluster of nerve cells in the brain keeps a beat of roughly one day, and each of your organs has its own smaller drummer. The beat tells your body when to get sleepy, when to be hungry, when your temperature should drop and when your stomach should work.

The nod is **light**. Morning light on your eyes sets the clock to the right time each day. When you fly across several time zones, the sun moves but your drummer does not, so for a few days your body expects bedtime at lunchtime. That odd, groggy feeling is jet lag. The beat is called the **circadian rhythm**, from the Latin for "about a day".

?? What corrects the body clock each day?
- Food alone.
- *Light, especially morning light.
- The sound of an alarm.
- Exercise alone.
>> Light reaching the eyes is the main signal that resets the clock to the real day.

## 2
The **circadian clock** is an internal timekeeper that produces rhythms of about 24 hours in sleep, hormones, body temperature, digestion and alertness.

**The parts.**

- **A master clock** in a small region of the hypothalamus called the suprachiasmatic nucleus ([[brain-regions]]), about ten thousand cells or more, sitting above the point where the optic nerves cross.
- **Clocks in nearly every organ**, such as the liver, which the master clock coordinates.
- **Light input.** Special cells in the retina detect blue-ish daylight and tell the master clock the time.
- **Melatonin**, a hormone released by the pineal gland at night, spreads the "it is dark" signal around the body.

**What it is not.** It is not simply "tiredness" from being awake a long time. Sleep pressure and the clock are two separate systems that work together ([[sleep-stages]]). Nor is it the same in everyone: some people are naturally early risers, others late ones.

**Where you meet it.** Jet lag; shift work, which pushes people to be awake at the wrong clock time and is linked to higher risks of illness (the World Health Organization's cancer agency classes night shift work as probably carcinogenic); teenagers' late bedtimes; and medicine, where timing a dose to the day cycle can change how well it works.

**How to think about it.** It is a feedback loop keeping a steady rhythm, a cousin of [[homeostasis]] but for time rather than a level. It builds on the [[brain-regions]] that host it and affects [[sleep-stages]] and [[health-disease]].

?? Why do you feel odd after flying across several time zones?
- Your body forgets how to sleep.
- *Your internal clock is still on home time while the local day has shifted.
- Air in the plane changes your DNA.
- The clock in your brain stops.
>> The clock takes days to reset to the new light schedule.

## 3
**The clock is not exactly 24 hours.** In careful studies with people kept in dim light without time cues, Czeisler and colleagues (1999) found an average natural period of about 24.2 hours. Suppose a person's period is 24.2 hours:

| Days without cues | Clock drift |
|---|---|
| 1 | 0.2 h |
| 10 | 2 h |
| 30 | 6 h |

Without light each day, the sleep time would slide later and later. In 1962 the French cave explorer Michel Siffre lived underground for two months without clocks, and his sleep and waking drifted away from the surface day, as it would for this person.

**Light fixes the drift.** Light before the lowest point of body temperature (evening and early night) pushes the clock later; light after it (early morning) pushes it earlier. That is the phase response, and it also explains why the clock finds it easier to be delayed than advanced when the period is longer than 24 hours.

**Jet lag by rule of thumb.** The body clock adjusts by roughly 1 hour per day after flying east and 1.5 hours per day after flying west (an approximation, and people vary). New York to London is 5 hours east, so about 5 days to settle. London to New York, 5 hours west, about 3 to 4 days. Getting morning light in the new place helps most after flying east.

?? A person's natural period is 24.2 hours and they live in constant dim light. Roughly how far will their clock have drifted after 20 days?
- 0.2 hours
- 2 hours
- *4 hours
- 20 hours
>> 0.2 hours per day for 20 days is 4 hours.

## 4
**Under the hood (specialist).**

**The molecular loop.** In each cell, proteins called CLOCK and BMAL1 switch on the genes *Period* (*Per*) and *Cryptochrome* (*Cry*). The PER and CRY proteins build up in the cytoplasm, move into the nucleus and block CLOCK and BMAL1, so their own genes switch off. Then they are broken down, and the cycle restarts. A delay at each step, helped by enzymes such as casein kinase 1 that mark PER for destruction, stretches the loop to about a day. Mutations in these enzymes or in *Per2* change the period: a hamster mutation (Ralph and Menaker, 1988) made it about 20 hours, and a human *PER2* change was linked to a family with very early sleep times (Toh and colleagues, 2001).

**Light input.** Retinal ganglion cells containing melanopsin, most sensitive to blue light around 480 nm, signal to the master clock, independent of the rods and cones that give you sight (Berson and colleagues, 2002).

**Synchronising many cells.** Single clock cells are noisy; the master clock keeps thousands in step by signalling to one another. A standard mathematical model for such coupling is the Kuramoto model:

$$\frac{d\theta_i}{dt} = \omega_i + \frac{K}{N}\sum_{j} \sin(\theta_j - \theta_i)$$

Each oscillator $i$ has its own natural speed $\omega_i$ and is pulled towards the others with strength $K$. Above a critical coupling, the group locks into a common rhythm.

**Measurement.** Researchers use wheel-running in rodents, body temperature, melatonin in saliva (dim-light melatonin onset), and light-emitting reporter genes in tissue samples.

**Where AI meets it.** The match is practical. Wearables record heart rate, movement and temperature around the clock, and models trained on [[time-series]] like these can estimate a person's circadian phase without a lab test, which would help plan light, sleep and medicine timing. A related approach orders unlabelled tissue samples around the clock from gene activity alone. The Kuramoto idea also appears in oscillator-based network models, but that is a loose analogy; a neural network does not have a body clock.

?? What does the PER and CRY protein pair do in the molecular clock?
- They detect light.
- *They build up and switch off the genes that made them, which then restarts the cycle.
- They send melatonin to the brain.
- They copy DNA.
>> The delayed negative feedback is what makes a loop of about a day.

## 5
**Open problems in the field.**

- **Timing medicine.** Giving drugs at the best time of day sounds sensible, and some trials show benefit, but results are mixed and often depend on the drug. Trials of taking blood pressure tablets at night, for example, have given conflicting results.
- **Social jet lag.** Roenneberg and colleagues have argued that the gap between work-day and free-day sleep, found in many people, is harmful, but the size of the health effect is still debated.
- **Light at night.** How much evening screens and artificial light matter for sleep is argued; effects seem real but smaller than often claimed.
- **School start times.** Later starts for teenagers appear to help sleep, yet the evidence on grades and health is mixed.

**Landmarks.** Konopka and Benzer (1971) found the first clock gene; Hall, Rosbash and Young worked out the loop in the 1980s and 1990s.

**Where it meets AI.** Can models learn a person's own phase and rhythm from a smartwatch well enough to advise on light and sleep? Studies so far suggest group-level accuracy that does not always hold for the individual, especially when people's lives are irregular, so the tools are best treated as estimates. And how drug timing should be personalised is still open.

Open: how the clock is best used in medicine, and how well rhythms can be read from everyday data.

?? What did Czeisler and colleagues (1999) find about human body clocks?
- The natural period is exactly 24 hours.
- *The natural period averages a little over 24 hours, about 24.2.
- People have no natural period.
- The period is about 12 hours.
>> Without daily light cues the clock drifts, so light must reset it.

@@ climate-life
say: A warming climate changes where species can live, when seasons begin and how they interact, so some thrive, some move and some are lost.
mixup: Species do not simply "adapt" or "move north" together. Each species responds at its own pace, so partners that used to meet can fall out of step, and species that cannot move or evolve fast enough, such as many on mountaintops, islands and reefs, have nowhere to go.
real: In a 2003 study in the journal Nature, Camille Parmesan and Gary Yohe combined data on more than 1,700 species. They found that on average species ranges had moved towards the poles by about 6 kilometres per decade, and spring events such as egg-laying and flowering had come about 2 days earlier per decade, in the directions expected from warming. Later work (Chen and colleagues, 2011) found movements faster still.

## 1
Imagine a family of penguins, a field of wildflowers or a coral reef. Each is comfortable only in a narrow range of temperature, like you in a room that is not too hot or too cold. If the room warms up slowly, you might open a window, move to a shady corner, or leave.

Plants and animals do the same. When the climate warms, some species shift towards cooler ground: further from the equator or higher up a mountain. Some wake up earlier in spring or breed sooner. Some cannot do either, such as a plant that lives on a mountaintop with no higher ground to climb, or a coral stuck to its reef.

And no species lives alone. A bird needs insects at the right moment to feed its chicks. If the insects move to the earlier spring and the birds do not, they miss each other. Warming reshuffles the whole living web, with winners and losers.

?? What can happen to a plant that lives on a mountaintop when the climate warms?
- It always moves higher.
- *It may have nowhere cooler to go and be lost.
- It grows faster and nothing else changes.
- It turns into a different plant at once.
>> At the top there is no higher, cooler ground to move to.

## 2
**Climate change and living things** is the study of how warming and related changes (sea level, rainfall, ocean chemistry, extreme events) alter where species live, when their yearly events happen, and how they interact.

**Four kinds of response.**

- **Move.** Ranges shift towards the poles and uphill ([[habitats]]).
- **Shift timing.** Flowering, migration and breeding come earlier. This is called phenology.
- **Adapt.** Populations evolve, but only if they have enough variation and time ([[adaptation]], [[natural-selection]]).
- **Decline or die out.** When none of the above is fast enough.

**Why it matters.** Food webs, crop pollination, fisheries and the carbon stored by forests all depend on species and their timing ([[biodiversity]], [[nutrient-cycles]]).

**Where you meet it.** Coral bleaching on reefs, earlier springs, tree lines creeping uphill, new species of insect and disease arriving in places that used to be too cold, and reserves planned for where species will be, not just where they are.

**What it is not.** It is not only about heat. Dry spells, floods, acid oceans and fire all change with the climate, and habitat loss and hunting act at the same time.

**How to think about it.** Each species has a comfort zone, and warming moves the zone faster than many species can follow. What matters is the match between the speed of change and the speed of response. It builds on [[habitats]] and [[nutrient-cycles]], and on the physics in [[climate-change]].

?? What does phenology mean?
- The study of rock layers.
- *The timing of yearly events in nature, such as flowering and migration.
- The shape of leaves.
- The spread of diseases.
>> Phenology tracks when seasonal events happen, which shifts as the climate warms.

## 3
**How fast must a species move?** Suppose a region warms by 0.3 °C per decade.

- **Up a mountain.** Air cools by about 6.5 °C per kilometre of height. To stay at the same temperature a species must move up $0.3 / 6.5 \approx 0.046$ km, about **46 metres per decade**.
- **Across flat land.** If temperature falls by about 0.6 °C for every 100 km moved towards the pole on average (an illustrative figure, as it varies by region), the species must move $0.3 / 0.6 \times 100 = 50$ km per decade, about 5 km per year. A slow-moving plant whose seeds travel metres a year cannot keep up. A bird can.

**Coral bleaching arithmetic.** The US agency NOAA tracks "degree heating weeks": every week in which the sea is 1 °C above the usual summer maximum adds 1. Here are three summers:

| Summer | Weeks at +1 °C | Degree heating weeks | Likely effect |
|---|---|---|---|
| A | 2 | 2 | Little or no bleaching |
| B | 4 | 4 | Significant bleaching likely, especially in sensitive species |
| C | 8 | 8 | Widespread bleaching and heat-related death possible |

Corals are close to their upper limit, so a small rise sustained for weeks matters.

**Timing mismatch.** Both and colleagues (2006) studied pied flycatchers in the Netherlands, which migrate from Africa and time their chicks to feed on a short peak of caterpillars. Spring warming moved the caterpillar peak earlier, but the birds' arrival moved little. In areas where the peak had moved earliest, flycatcher numbers fell by far more than elsewhere, as much as about 90 per cent over twenty years.

?? A region warms by 0.3 °C per decade and air cools 6.5 °C per kilometre of height. About how far uphill must a species move per decade to stay at the same temperature?
- 4.6 m
- *About 46 m
- About 460 m
- About 4.6 km
>> 0.3 divided by 6.5 is about 0.046 km, which is 46 metres.

## 4
**Under the hood (specialist).**

**Thermal limits.** Each species has a thermal performance curve: rising with temperature to an optimum, then falling sharply to a limit. Deutsch and colleagues (2008) found that tropical insects live close to their optimum, so a few degrees of warming could cut their fitness more than for temperate insects, which have more room.

**Climate velocity.** The speed a location's temperature moves across the map ($\text{velocity} = \text{rate of warming} / \text{spatial gradient}$) is highest on flat land and lowest in mountains. Chen and colleagues (2011) found species moving poleward at around 17 km per decade and uphill at around 11 m per decade, faster than earlier estimates.

**Models.** Species distribution models relate where a species has been recorded to climate maps, and project where the same conditions will be. Methods include MaxEnt and random forests. They assume the species' present range shows its limits, which is often wrong: species may be held back by competitors, or might survive in places they have not reached.

**Extinction risk.** Estimates differ widely. Thomas and colleagues (2004) projected that 15 to 37 per cent of species in the regions studied could be committed to extinction by 2050 under various scenarios, a figure criticised on method. Urban (2015) combined many studies and found risk rising with warming, from a few per cent at low warming to far higher at high warming. Uncertainty is large, and habitat loss usually does more harm today.

**Where AI meets it.** In the data and the models, not in the biology. Trained image and sound models identify species in camera-trap photographs (MegaDetector), recordings (BirdNET) and satellite images, supplying the large records of who is where that distribution models need ([[vision]], [[images]]). Machine learning also fits the distribution models themselves, and speeds [[weather-climate-models]] that give the future climate. The honest limit is that these are correlation machines trained on the past; they can mislead when asked about a climate no species has yet met.

?? Why can species distribution models mislead when projecting to a warmer climate?
- They use too many species.
- *They assume today's observed range shows the species' limits, which competitors, barriers or dispersal may hide.
- They ignore temperature.
- They are always too hopeful.
>> A model fitted to current records cannot see limits that are not visible in the current range.

## 5
**Open problems in the field.**

- **How fast can species evolve?** Rapid evolution has been seen in short-lived species, but for long-lived ones with small populations, such as large mammals or trees, the pace needed is probably too fast. Where the limit lies is unclear.
- **Interactions.** Predicting which partnerships break is hard, because networks of food, pollination and disease are complex.
- **Tipping points.** Whether forests such as the Amazon, or reefs, cross thresholds after which recovery is not possible is argued.
- **Refuges.** Where could species survive? Cool microhabitats, deep water and mountains may help more than large-scale maps suggest.

**Landmarks.** Parmesan and Yohe (2003) showed a global signal of change in species. Both and colleagues (2006) showed how mismatched timing harms a species. Chen and colleagues (2011) showed movement faster than earlier estimates.

**Where it meets AI.** Can large models trained on satellite images, sounds and records track whole ecosystems continuously, and spot early signs of collapse? Automatic tools already supply records at a scale people cannot match, but the data are uneven: rich countries and charismatic species are well covered, and much of the tropics and many insects are not. Using AI to plan reserves for a shifting climate is promising, but the planning is only as good as the biology put in.

Open: which interactions fail first, how quickly evolution can help, and whether models can see tipping points before they happen.

?? What did Both and colleagues (2006) find in pied flycatchers?
- The birds adapted perfectly.
- *Where the caterpillar food peak had moved earliest, flycatcher numbers fell most, because the birds' timing did not shift enough.
- Flycatchers moved to Africa permanently.
- Caterpillars disappeared everywhere.
>> The birds and their food are out of step, which harmed the species.

@@ cloning
say: A clone is an organism or cell with the same DNA as another.
mixup: A clone is not a perfect copy of the whole individual. It shares the DNA but not the life: the egg's mitochondria, the womb, chance events in development and the environment all differ, so a cloned animal can look and behave differently from its original.
real: Dolly the sheep, born on 5 July 1996 at the Roslin Institute near Edinburgh and announced in February 1997, was the first mammal cloned from an adult cell. Ian Wilmut, Keith Campbell and colleagues took the nucleus of a cell from the udder of an adult ewe, put it into an egg whose own nucleus had been removed, and gave the egg a small electric pulse. In the published work, 277 such eggs led to a single live lamb. Dolly was put down in 2003 because of a lung disease.

## 1
You can make a new rose bush by snipping a stem from an old one and planting it. The new bush has exactly the same genes as the old, because it grew from a piece of it. That is **cloning**, and gardeners have done it for thousands of years.

Animals can be cloned too, though it is harder. Scientists take an egg, empty out its own DNA, and put in the DNA from a cell of the animal they want to copy. A small spark wakes the egg up, and it begins to develop as if it were a newly fertilised egg, but its instructions are those of the adult it came from.

The baby is not a photocopy of the adult in every way. Identical twins are natural clones: they share all their DNA but are different people with different fingerprints, habits and lives. A clone is the same recipe, not the same cake.

?? How is a cloned animal made?
- By mixing two animals' DNA.
- *By putting the DNA from a body cell into an egg whose own DNA has been removed.
- By growing it in a dish from nothing.
- By splitting an adult in half.
>> The egg supplies the machinery and the donor cell supplies the instructions.

## 2
A **clone** is an organism, cell or piece of DNA that is genetically identical to another.

**Three meanings.**

1. **Natural clones.** Bacteria dividing; plants growing from cuttings or runners; identical twins, which form when an early embryo splits in two.
2. **Gene or cell cloning.** In the lab, many copies of a piece of DNA or a type of cell for study ([[genetic-modification]]).
3. **Animal cloning by nuclear transfer.** The method behind Dolly. It is called somatic cell nuclear transfer.

**Why it works.** Nearly every cell in a body carries the full set of genes, but each type switches on only some ([[gene-regulation]]). The egg can reset a specialised nucleus, switching its genes back to an early-embryo pattern. That was a surprise: it showed that specialisation is not a one-way trip in the DNA itself.

**Uses.** Copying valuable farm animals, producing animals for research, conserving endangered species, and stem cells for research ([[stem-cells]]).

**What it is not.** It is not a way to copy a person's mind or memories. It is not common: most attempts fail. And a clone's offspring are not clones, since they are made in the usual way.

**How to think about it.** Cloning repeats [[cell-division]] from a single starting cell to make a whole organism, and works because gene control can be reset. It is closely related to [[stem-cells]] and to questions about [[ageing]].

?? Why can a nucleus from an adult body cell give rise to a whole animal?
- The adult cell is secretly an embryo.
- *Specialised cells still contain all the genes, and the egg can reset which genes are switched on.
- The egg replaces all the DNA.
- Cloning only works on plants.
>> Specialisation is mostly about gene switches, not about lost genes.

## 3
**The odds, by hand.** From the Dolly work (Wilmut and colleagues, 1997): 277 eggs received a donor nucleus; about 29 developed far enough to be placed into 13 sheep; one lamb was born.

$$\frac{1}{277} \approx 0.36\%$$

A success rate of about one in 277 is far below natural reproduction. Later work improved the odds for some species, but even today efficiency is typically a few per cent or less, and many cloned young are born unhealthy.

**Same DNA, different animal.** Take a cat whose coat is calico, with patches of orange and black. The genes for orange and black are on the X chromosome. A female cat has two X chromosomes, one with the orange version and one with the black. In each early embryo cell, one X chromosome is switched off at random and stays off in all that cell's descendants.

- Early cells: about half switch off the orange X, half the black X.
- Descendants form patches of black fur (orange X off) and orange fur (black X off).

When researchers cloned a calico cat, CC, in 2001, her coat pattern was different from her donor's, because the random switching happened again, differently. The genes were the same; the patches were not.

**Other differences.** Mitochondria, which have a little DNA of their own, come from the egg donor, not the nucleus donor. The womb environment and later life also differ.

?? Why did the cloned cat CC have a different calico pattern from her donor?
- Her genes were different.
- *Which X chromosome is switched off in each cell is chosen at random, and it happened differently in her embryo.
- The cloning machine added new colours.
- Calico cats cannot be cloned.
>> The same genes can give different patterns when random gene silencing is repeated.

## 4
**Under the hood (specialist).**

**The reset.** A transferred nucleus carries chemical marks on its DNA and histones that fix it as, say, a mammary cell. Factors in the egg's cytoplasm must erase them. Often this is incomplete, which is why most clones fail and why some survivors have problems. Matoba and colleagues (2014) found that a persistent histone mark, H3K9me3, blocks reprogramming in many mouse embryos, and that removing it raised the success rate.

**Imprinting and size.** A few genes are only used from one parent's copy. Errors in these marks are linked to "large offspring syndrome" in cattle and sheep, with oversized calves and lambs.

**Compared with other routes.**

| Method | Starting point | What you get |
|---|---|---|
| Nuclear transfer | Adult cell nucleus into an emptied egg | A whole animal or embryonic stem cells |
| Embryo splitting | An early embryo split | Identical twins, as in nature |
| Induced pluripotent cells | An adult cell, plus four reprogramming factors (Yamanaka, 2006) | Stem cells, not an animal |

Gurdon (1962) took nuclei from frog gut cells and made tadpoles, first showing specialised nuclei can be reset. Yamanaka showed in 2006 that switching on just four genes could do it without an egg. They shared the 2012 Nobel Prize.

**Primates and others.** In 2018 Liu and colleagues cloned two macaque monkeys, Zhong Zhong and Hua Hua, from fetal cells. In 2020 a black-footed ferret, Elizabeth Ann, was cloned from cells frozen in 1988, to add genetic variety to a tiny endangered population.

**Health and ageing.** Dolly developed arthritis, and her telomeres were reported shorter than expected (Shiels and colleagues, 1999), which raised the idea that clones age early. Later, a study of 13 aged cloned sheep, including some from the same cell line as Dolly, found them healthy for their age (Sinclair and colleagues, 2016). The question is not fully settled.

?? What did Gurdon's 1962 frog experiments show?
- That frogs can be cloned from tadpoles.
- *That a nucleus from a specialised gut cell could still direct the development of a whole tadpole.
- That cloning always makes healthy animals.
- That DNA is lost as cells specialise.
>> Specialised cells keep the full set of genes, so their nuclei can be reset.

## 5
**Open problems in the field.**

- **Why is reprogramming so inefficient?** Epigenetic barriers such as H3K9me3 (Matoba and colleagues, 2014) explain part, not all.
- **Safety and welfare.** Many cloned embryos fail and some young suffer abnormalities, which is an animal-welfare concern as well as a scientific one.
- **Ageing.** Later studies point to normal ageing in cloned sheep, but the early reports of shortened telomeres show how complex the picture is, and results in other species are thin.
- **Primates.** Cloning monkeys is possible but remains very inefficient, with a handful of survivors per many attempts.

**Contested ethics.** Positions differ. Many scientific bodies and governments oppose cloning to make a human baby, citing safety and the dignity and individuality of the child. Some argue cloning to make embryonic stem cells for treatment is justified by the medical benefit; others object because the embryo is destroyed and hold that it has moral standing. Others hold that identical twins show a clone is just a person with a particular origin. These are disagreements about values as much as science. A cautionary episode: claims published in 2004 and 2005 by the Korean scientist Hwang Woo-suk of cloned human stem cells were later found to be fabricated.

**Landmarks.** Gurdon (1962), Wilmut and colleagues (1997), Yamanaka (2006), Liu and colleagues (2018).

Open: how to make reprogramming efficient and safe, how cloning might help save species, and where societies should draw the line.

?? Which statement about identical twins and clones is most accurate?
- Identical twins are not genetically identical.
- *Identical twins are natural clones: they share the same DNA but differ in many other ways.
- Clones are always identical in behaviour.
- Twins are made by nuclear transfer.
>> Same DNA does not mean same person, whether the clones are natural or made in a lab.

@@ colour-depth
say: The brain compares signals from three kinds of cone cell to build colour, and compares the views from two eyes to judge how far away things are.
mixup: Colour is not a property that light simply carries into the eye. Light has wavelengths; "red" and "yellow" are what the brain makes from three cone signals, which is why a screen using only three coloured lights can show nearly every colour you see. And two eyes are only one of many depth cues: people with one eye still judge distance well.
real: In 1838 the English physicist Charles Wheatstone described the stereoscope, a device that shows each eye its own slightly different drawing. Looking through it, the two flat pictures merge into one scene with solid depth. It was the first clear proof that the difference between the two eyes' views is enough, by itself, to give the feeling of depth. In 1960 Béla Julesz made the point sharper with random-dot patterns that look like noise to either eye alone and reveal a floating shape only when both are seen together.

## 1
Hold up one finger at arm's length. Close your left eye, then your right, and back again. The finger seems to jump sideways against the wall behind it. Each eye sees the world from a slightly different place, so the two pictures differ. The closer an object is, the bigger the jump. Your brain reads those jumps as distance, and the world feels solid.

Colour works by comparison too. At the back of each eye are three kinds of cone cells, one best at picking up long wavelengths of light, one medium and one short. None of them "sees" a colour. Each one just reports how strongly it was hit. The brain compares the three reports, as you might guess a mixed drink from three taste tests, and decides: orange, or violet, or grey.

So colour and depth are both built by the brain from simple, flat signals by comparing them.

?? Why does your finger seem to jump when you close one eye and then the other?
- Your eyes move by themselves.
- *Each eye sees the scene from a slightly different position, and nearer things differ more.
- One eye is always weaker.
- The finger actually moves.
>> That difference between the two views is the clue the brain uses to judge depth.

## 2
**Colour vision.** The retina has three kinds of **cone** cell, loosely called red-sensitive, green-sensitive and blue-sensitive, or more accurately long, medium and short ([[retina]]). Each responds to a range of wavelengths of light ([[em-light]]). A colour is the pattern across the three. Because only three numbers survive, many different mixes of light give the same pattern, so a screen can fake yellow with red and green light.

**Depth.** The brain uses many cues:

- **Binocular disparity**: the small differences between the two eyes' views, strongest for things within a few metres.
- **Motion parallax**: when you move your head, near things slide past faster than far things ([[depth-motion]]).
- **Picture cues**: nearer things are bigger, overlap what is behind them, have sharper detail and meet at converging lines.

**Where you meet it.** Colour blindness tests (about 1 in 12 men of northern European descent have a form of red-green deficiency), 3D films, virtual reality headsets, and the way a camera phone fakes background blur.

**What it is not.** Colour is not a thing "out there" in light: the same surface can look different colours under different lights, and the brain compensates. And depth is not stored in either eye alone.

**How to think about it.** The eye gives flat signals and the brain infers the missing information by comparison: across cones for colour, across eyes for depth. It builds on the [[retina]] and on the physics of light, and joins the study of [[colour-vision]].

?? Why can a screen with only red, green and blue lights show yellow?
- Yellow light is secretly made of red and green atoms.
- *Red and green light together can excite the cones in the same pattern as yellow light does.
- The screen has a yellow light as well.
- Our eyes contain a yellow filter.
>> Only the pattern across three cone types reaches the brain, so different light mixes can look identical.

## 3
**Colour by hand.** Suppose the three cones respond to a pure yellow light (580 nm) with strengths (long, medium, short) = (0.85, 0.75, 0). Illustrative numbers. Can red and green lights together produce the same three responses?

Assume a red light (650 nm) gives (0.30, 0.02, 0) per unit, and a green light (540 nm) gives (0.60, 0.90, 0). Mix $a$ units of red and $b$ of green:

- Long cone: $0.30a + 0.60b = 0.85$
- Medium cone: $0.02a + 0.90b = 0.75$

From the second, $b \approx 0.833 - 0.022a$. In the first, $0.30a + 0.5 - 0.013a = 0.85$, so $a \approx 1.22$ and $b \approx 0.81$. Both are positive, so such a mix exists: this is **metamerism**, and the reason a three-colour screen works.

**Depth by hand.** Eyes are about 6.3 cm apart. An object at distance $Z$ metres makes the two lines of sight cross at an angle of about $0.063 / Z$ radians.

| Distance | Angle (radians) | Angle (arcseconds) |
|---|---|---|
| 10 m | 0.0063 | about 1,300 |
| 11 m | 0.0057 | about 1,180 |

The difference between an object at 10 m and one at 11 m is about 118 arcseconds (a small fraction of one degree), which a person with good stereo vision can detect: the best can detect differences of around ten arcseconds or less. At 100 m versus 110 m the difference is only about 12 arcseconds, near the limit, which is why two eyes help little for distant things.

?? Roughly how does the angle between the lines of sight change as an object moves from 1 m to 10 m away?
- It increases tenfold.
- *It decreases to about one tenth.
- It stays the same.
- It becomes zero.
>> The angle is roughly the eye spacing divided by the distance, so ten times further gives one tenth the angle.

## 4
**Under the hood (specialist).**

**Cones.** The three types peak near 420 nm (short), 530 nm (medium) and 560 nm (long), with a lot of overlap. The signals are recombined in the eye and brain into opponent channels (light-dark, red-green and blue-yellow), the idea Hering put forward in 1878 and Hurvich and Jameson (1957) tested. The standard maths of colour matching (the CIE system, 1931) is a linear map from light's spectrum to three numbers. Having more receptor types does not guarantee better colour: the mantis shrimp has twelve to sixteen kinds, but behaves as though it distinguishes colours poorly (Thoen and colleagues, 2014).

**Stereo.** Cells in the visual cortex respond to a particular offset between the two eyes' images (Barlow, Blakemore and Pettigrew, 1967). The brain must first solve the **correspondence problem**: which spot in the left image matches which spot in the right image. Julesz's random-dot stereograms showed this is done without recognising any object first.

**Camera version.** For two cameras with focal length $f$ (in pixels) and separation $B$, a point with offset $d$ pixels between the images is at distance

$$Z = \frac{f\,B}{d}.$$

Depth error grows with the square of distance, so wide baselines help far things and narrow ones help near things.

**Limits.** Depth cues can conflict, as in 3D films, where both eyes focus on the screen while the images say something is nearer; this mismatch is blamed for some viewer discomfort. About 5 to 10 per cent of people have little or no stereo vision, often from a childhood eye misalignment, and manage with other cues.

**Where AI meets it.** Computer vision borrowed from these systems and now rivals them in places. The first layer of image networks trained on photographs ends up with edge detectors and colour-opponent blobs, much like early visual cortex ([[cnn-architectures]], [[vision]]); Krizhevsky and colleagues (2012) showed this. Robots and cars compute depth from two cameras with the formula above, or with networks that learn to match images. Networks that estimate depth from a single picture, such as MiDaS (Ranftl and colleagues), use the same picture cues people use. The similarity is partly an accident of both facing the same world, and networks do not have retinas, eyes that move, or a body.

?? A stereo camera pair has focal length 700 pixels, a baseline of 0.1 m and sees a disparity of 14 pixels. How far away is the point?
- 0.2 m
- 1 m
- *5 m
- 98 m
>> $Z = fB/d = 700 \times 0.1 / 14 = 5$ m.

## 5
**Open problems in the field.**

- **Colour constancy.** How does the brain keep a banana yellow under very different lights? The 2015 "dress" photograph showed how differently people resolve an ambiguous case: Lafer-Sousa, Hermann and Conway (2015) found some people saw it as blue and black, others white and gold, probably because they assumed different lighting.
- **Plasticity in adulthood.** Sue Barry, who grew up without stereo vision, reported gaining it in her forties after vision therapy ([[synaptic-plasticity]]). Single cases are not proof, but they have prompted trials in adults with long-standing depth problems.
- **Extra colours.** Some women carry a fourth cone variant, and a few may see more colours than the rest of us (Jordan and colleagues, 2010 found one possible case), but this remains uncertain and rare.
- **How depth cues combine.** The brain weighs cues by how reliable they are, something close to a statistical estimate, but how this is wired is unclear.

**Where it meets AI.** Do networks that learn depth from a single image understand it, or do they find shortcuts? Studies of vision networks (Geirhos and colleagues, 2019) found that image-trained networks lean on texture more than shape, unlike people, which hints that they may also take shortcuts about distance. Robots that must act in the world, not just label pictures, are a better test. And whether very large models trained on video begin to build 3D structure unaided is under study.

Open: how the brain combines colour and depth into one world, and how far machines can match it without a body.

?? What did Julesz's random-dot stereograms show?
- That colour is stored in the left eye.
- *That depth can be seen from the difference between two eyes' views alone, with no recognisable objects.
- That one eye is enough for depth.
- That depth needs motion.
>> Each picture alone looked like noise, yet together they revealed a shape, so disparity itself is enough.

@@ competition-symbiosis
say: Species compete for resources, and some also live together in ways that help one or both.
mixup: "Symbiosis" does not always mean a happy partnership. In biology it means living closely together, and that includes mutual help, one-sided benefit and parasitism. Competition and cooperation also run together: partners compete over the shares, and rivals can end up helping each other.
real: In the early 1930s the Russian biologist Georgy Gause grew two species of the single-celled Paramecium in test tubes with a fixed daily food supply. Alone, each did well. Together, Paramecium aurelia drove P. caudatum to extinction, even though neither attacked the other: it simply did better on the shared food. Gause's 1934 book made this the "competitive exclusion principle", the idea that two species competing for exactly the same resource cannot live together for long. When he paired P. caudatum with P. bursaria, which feeds mainly on yeast rather than the bacteria that caudatum eats, they coexisted.

## 1
Two ice-cream sellers set up on the same beach. If they sell the same flavours to the same customers, they fight over each sale, and one may leave. If one sells ice cream and the other sells hot drinks, they are not rivals. If one sells ice cream and the other sells umbrellas, they might even bring each other customers.

Living things are like that. Plants compete for light, water and soil. Animals compete for food and space. But nature also has teams. A bee drinks nectar from a flower and carries its pollen to the next one: both gain. Tiny fungi on a tree's roots bring it water and minerals, and take sugar in return. The bacteria in your gut help digest your food, and you give them a home.

Who gets what depends on the situation: two species can be rivals in one place and partners in another.

?? Why do a bee and a flower both benefit from each other?
- Neither of them benefits.
- *The bee gets nectar and the flower gets its pollen carried to other flowers.
- The flower eats the bee.
- The bee grows the flower.
>> Each gives something the other needs, which is why such partnerships last.

## 2
**Competition** is when two species use the same limited resource (food, light, space, nest sites), so each one reduces what the other can get. **Symbiosis** means species living closely together. It has types, depending on who gains or loses:

| Type | Effect on A | Effect on B | Example |
|---|---|---|---|
| Mutualism | Gains | Gains | Bees and flowers; coral and the algae in it |
| Commensalism | Gains | No effect | Barnacles on a whale |
| Parasitism | Gains | Harmed | Tapeworm in a gut |
| Competition | Harmed | Harmed | Two plants shading each other |

**The competitive exclusion principle.** If two species rely on exactly the same limited resource in the same way, one will win. Species coexist when they differ: eating different foods, living in different places, or being active at different times (different **niches**).

**Where you meet it.** Crops and their pollinators, root fungi that help most land plants ([[habitats]]), the gut community that affects your health ([[microbiome]]), and invasive species that out-compete natives.

**What it is not.** It is not a simple "war" or "friendship". A partner can drift between helping and harming as conditions change.

**How to think about it.** Every species has a niche, and the interactions between niches shape who is found where ([[habitats]]). This web is what changes during [[succession]] and under [[climate-life]]. In evolution, long partnerships lead to [[coevolution]], and the same questions of rivalry and trust appear in [[game-theory]].

?? Two plant species in a field both need the same scarce nutrient in the same way, and nothing else differs. What does the competitive exclusion principle predict?
- They will coexist forever.
- *One will eventually crowd out the other.
- Both will become extinct at once.
- They will become partners.
>> With identical needs, any small edge lets one species win.

## 3
**A model by hand.** The Lotka-Volterra competition equations say that species 1 grows like this:

$$\frac{dN_1}{dt} = r_1 N_1\left(1 - \frac{N_1 + \alpha_{12} N_2}{K_1}\right)$$

Here $N$ is the population, $K_1$ is how many of species 1 the habitat holds alone, and $\alpha_{12}$ says how much one individual of species 2 hurts species 1, compared with one of its own kind. Species 2 has the matching equation with $K_2$ and $\alpha_{21}$.

**Who can start from small numbers?** Species 1 can invade a habitat where species 2 is already at its limit $K_2$ if its growth is positive when $N_1$ is nearly zero. That requires $K_1 > \alpha_{12} K_2$. Similarly species 2 can invade if $K_2 > \alpha_{21} K_1$.

**Case A.** $K_1 = 100$, $K_2 = 80$, $\alpha_{12} = 0.5$, $\alpha_{21} = 0.6$.

- Species 1 invades if $100 > 0.5 \times 80 = 40$. Yes.
- Species 2 invades if $80 > 0.6 \times 100 = 60$. Yes.

Each can recover when rare, so they **coexist**. Each harms the other less than itself.

**Case B.** Now $\alpha_{21} = 1.0$, so species 1 is as harmful to species 2 as species 2 is to itself.

- Species 1 invades: still yes.
- Species 2 invades if $80 > 1.0 \times 100$. No.

Species 1 wins and species 2 disappears. Coexistence needs each species to limit itself more than it limits the other, which is why niche differences matter.

?? In Case B, why does species 2 fail?
- Species 1 eats it.
- *Species 1 hurts it as much as itself does, and species 1's higher limit lets it win.
- Species 2 has a higher growth rate.
- The equation has no solution.
>> $K_2 = 80$ is below $\alpha_{21} K_1 = 100$, so species 2 cannot increase from rare.

## 4
**Under the hood (specialist).**

**Coexistence theory.** Chesson's framework (2000) splits what holds species together into **stabilising** effects, which make each species hamper itself more than others (niche differences), and **equalising** effects, which narrow gaps in overall fitness. Coexistence needs stabilising differences bigger than the fitness gap. Tilman's $R^*$ rule (1982) says that for a single limiting resource the species that can draw it down to the lowest level wins.

**The paradox of the plankton.** Hutchinson (1961) asked why many species of plankton coexist on only a few resources. Answers include a fluctuating environment, predators that keep the top species in check, and many resources.

**Mutualism is harder to model.** Add positive terms to the equations and populations can grow without limit (May, 1981 showed this), so models include saturation: benefits level off. Real partnerships carry costs and cheaters. In some, such as mycorrhizae, plants send more sugar to the fungal partners that supply more minerals, which keeps partners honest (Kiers and colleagues, 2011).

**Context.** The stress-gradient idea (Bertness and Callaway, 1994) predicts that help between species is more common in harsh conditions, such as shrubs sheltering seedlings in deserts, and competition more common in kind ones. It has support but also exceptions.

**Deep partnerships.** Margulis (1967) argued that mitochondria and chloroplasts began as free-living bacteria that moved into other cells, a view now widely accepted.

**Where AI meets it.** The question of when agents who share a world compete or cooperate is central to multi-agent AI ([[multi-agent]], [[game-theory]], [[cooperation-evolution]]). Axelrod's tournaments (1984) showed that simple "tit-for-tat" strategies do well in repeated dilemmas ([[repeated-games]]). Leibo and colleagues (2017) trained learning agents to gather apples in a shared space and found they cooperated when apples were plentiful and began tagging each other when apples were scarce. The analogy is useful but loose: agents optimise a reward we set, while species do not have goals, and nothing in a learning algorithm plays the role of births and deaths.

?? What does the Lotka-Volterra coexistence condition say about species that coexist?
- Each harms the other more than itself.
- *Each limits itself more than it limits the other.
- They must use the same resources.
- Only one can have a population above zero.
>> Stable coexistence needs stronger competition within a species than between species.

## 5
**Open problems in the field.**

- **Many-species coexistence.** Real communities have hundreds of species, but pairwise models struggle. Grilli and colleagues (2017) showed that adding interactions among three or more species can stabilise large communities in models; how important they are in nature is unclear.
- **Predicting communities.** Friedman, Higgins and Gore (2017) found that in a set of laboratory bacteria, the outcome for trios could be predicted fairly well from how each pair did. Whether that holds in a gut, a field or an ocean is unknown.
- **Cooperation and cheating.** How partnerships stay stable when cheating pays is a research problem in biology and in economics ([[cooperation-evolution]]).
- **Climate.** Warming can turn partners into mismatched pairs ([[climate-life]]).

**Where it meets AI.** As more autonomous agents act in the same markets and networks, will they form something like an ecology? Foerster and colleagues (2018) showed that agents which take account of how their opponents learn can reach cooperation in some games where plain learners fail. Designing groups of agents that are cooperative without being easily exploited is open, as is whether biological ideas such as niches help to keep a group of AI systems diverse and able to withstand shared failure.

Open: what lets rich communities stay together, and how to build systems of agents that cooperate safely.

?? What did Gause's 1934 experiments with Paramecium help establish?
- That Paramecium cannot be grown in test tubes.
- *That two species competing for exactly the same limited resource cannot coexist for long.
- That all species cooperate.
- That food does not matter.
>> One species did better on the shared food and the other died out, the basis of competitive exclusion.

@@ convergent-evolution
say: Unrelated species can evolve alike features when they face similar problems.
mixup: Similar-looking features are not always inherited from a shared ancestor. A dolphin's flipper and a shark's fin look alike but are built quite differently, because they evolved separately for swimming. Likeness from common ancestry is called homology; likeness from separate evolution is convergence.
real: In 2010 two research groups reported that prestin, a gene needed for hearing high-pitched sounds, had changed in the same way in echolocating bats and in dolphins. Bats and dolphins are distant relatives, and each had independently evolved the skill of finding prey by echoes. Many of the amino-acid changes in the prestin protein were at the same sites in both groups, a case of convergence visible in the molecule itself.

## 1
Look at a shark, then a dolphin. Both are sleek, torpedo-shaped, with a tall fin on the back and a powerful tail. You might think they are close relatives. They are not: a shark is a fish whose family split from ours more than 400 million years ago, and a dolphin is a mammal that breathes air, has warm blood and feeds its young on milk. Its ancestors walked on land about 50 million years ago.

So why do they look alike? Because water is a hard place to move through, and a smooth, tapered body is the best shape for cutting through it. Evolution, working on different ancestors, arrived at the same answer.

This is **convergent evolution**. It happens often: wings in bats, birds and insects, camera-like eyes in humans and octopuses, and spiny, water-saving shapes in desert plants on different continents. Different starting points, similar problems, similar solutions.

?? Why do sharks and dolphins have such similar body shapes?
- They are close relatives.
- *Both evolved to move fast through water, and a streamlined body works best.
- Dolphins used to be sharks.
- One copied the other.
>> The same problem, moving through water, favoured similar shapes in unrelated animals.

## 2
**Convergent evolution** is the independent evolution of similar traits in separate lineages, usually because they live in similar ways and face similar pressures ([[adaptation]], [[natural-selection]]).

**Telling convergence from inheritance.**

- **Homology**: a likeness inherited from a shared ancestor. Your arm, a bat's wing and a whale's flipper share the same set of bones because they come from one ancestor's limb.
- **Analogy (convergence)**: a likeness that evolved separately. A bat's wing and an insect's wing both fly, but they are built differently and their ancestors had no wings.

You can only tell which you are looking at by knowing the family tree ([[phylogeny]]), and by looking at the structure: how the parts are built, how they develop and what fossils show.

**Why it happens.** The physics of the world allows only so many good solutions to a problem such as swimming, flying or seeing, and natural selection favours whichever works.

**Where you meet it.** In biology classes, in natural-history museums, and in engineering: designers copy solutions evolution found more than once.

**What it is not.** It is not the same as "similar because related". And it does not show that life is destined to come out the same way; some features, like eyes, have evolved many times, while others happened once.

**How to think about it.** Convergence is a natural experiment, repeated by nature, that shows which features are tied to a way of life. It builds on [[adaptation]] and needs the family tree of [[phylogeny]]. It connects to [[coevolution]] and to [[human-evolution]].

?? A bat's wing and an insect's wing both allow flight. What kind of likeness is this?
- Homology, because they are both wings.
- *Convergence, because the two evolved separately in lineages whose ancestors lacked wings.
- Neither, since insects cannot be compared with bats.
- Inheritance from a flying common ancestor.
>> The last common ancestor of bats and insects did not fly, so flight evolved twice.

## 3
**Why you need the family tree: a worked example.** Take four species with the family tree ((A, B), (C, D)): A and B are closest relatives, C and D are closest relatives. A trait is present in A and C but absent in B and D.

How many changes does it take to explain this? Count the simplest ("most parsimonious") stories:

| Story | Changes needed |
|---|---|
| The trait evolved separately in A and in C | 2 gains |
| The trait was present in the common ancestor of all four, then lost in B and in D | 2 losses |

Both stories take two steps, so counting alone cannot tell whether the trait is convergent or ancestral. You need more evidence:

- **Structure.** Compare how the trait is built. A shark's fin is held up by rods of cartilage, with no bones like a limb. A dolphin's flipper contains the same bones as a human arm: upper arm, forearm and finger bones, in a paddle shape. A dolphin's ancestors were four-legged land mammals, so the flipper has been reshaped from a limb, while the shark's fin was not.
- **Movement.** A shark's tail is vertical and sweeps side to side; a dolphin's flukes are horizontal and beat up and down, as in a running mammal's spine.
- **Fossils.** Whale fossils show legs shrinking over time, and ancestors that walked.

With this, the story "inherited from the same ancestor" is ruled out and "evolved twice" is supported.

?? In the table, why can't counting the number of changes alone decide between the two stories?
- The tree is wrong.
- *Both stories need the same number of changes, two.
- Neither story is possible.
- The trait cannot be counted.
>> A tie means more evidence, such as structure and fossils, is needed.

## 4
**Under the hood (specialist).**

**Convergence and parallelism.** Some biologists reserve "convergence" for similar traits that arise by different routes from different starting points, and "parallel evolution" for similar changes from similar starting points, often with the same genes. The boundary is blurry, and many authors use the terms loosely (Losos, 2011; Stern, 2013).

**Repeated experiments in nature.** On the islands of the Greater Antilles, anole lizards have evolved the same set of body types, such as twig-dwellers with short legs and grass-dwellers with long tails, separately on each island (Losos and colleagues, 1998). That suggests evolution can be repeatable when the same habitats are available.

**But also contingency.** Gould argued that replaying the "tape of life" would give very different results; Conway Morris argued that convergence shows outcomes are limited. In Lenski's long-term experiment with *E. coli*, twelve populations started identical, and only one evolved the ability to use citrate, after about 30,000 generations, and it depended on an earlier chance change (Blount and colleagues, 2008). Both repeatability and chance are real.

**Molecular convergence.** Parts of the genome, such as the prestin gene in bats and dolphins, show matching changes. Parker and colleagues (2013) reported convergence across hundreds of genes in echolocating mammals, but Thomas and Hahn (2015) and Zou and Zhang (2015) argued that the signal was not larger than expected from chance once the statistics were done more carefully. This is a live argument about how to find real convergence in genomes.

**Methods.** Comparative biologists map traits onto trees, fit models of trait evolution with a pull towards an "optimum" (Ornstein-Uhlenbeck models) and test whether unrelated groups moved to the same optimum.

**Where AI meets it.** An analogy, with some hard evidence. Neural networks trained separately on the same data often learn similar internal features: Li and colleagues (2015) found many matching units across independently trained networks, and Kornblith and colleagues (2019) built a measure to compare their internal representations. Huh and colleagues (2024) argued that as models grow, even image and text models drift towards a shared way of representing the world ([[representation]], [[embedding]]). First-layer filters in vision networks resemble those in the brain ([[cnn-architectures]]). The analogy is loose: networks trained on the same data share an "environment" and a training rule, so similarity is less surprising than for separate lineages, and the "platonic" claim is debated.

?? What did Lenski's long-term experiment suggest about evolution?
- That evolution is fully predictable.
- *That repeated runs from the same start can differ, because chance events matter.
- That E. coli cannot evolve.
- That convergence never happens.
>> Only one of twelve populations evolved citrate use, so contingency is real.

## 5
**Open problems in the field.**

- **How predictable is evolution?** The anoles suggest high repeatability; the citrate story suggests chance. The balance between them across life is unknown.
- **Genes versus form.** Does the same shape come from the same genes? Sometimes yes (a few genes behind pigment changes in many animals), sometimes no. Why some genes are used again and again is under study.
- **Finding convergence in genomes.** After the debate over Parker and colleagues (2013), better statistics are needed to tell real molecular convergence from chance.
- **Constraints.** Which forms are possible at all, given development and physics, shapes how often evolution repeats itself.

**Landmarks.** Losos and colleagues (1998) on island lizards; Blount and colleagues (2008) on contingency; Stern (2013) on the genetic causes of convergence.

**Where it meets AI.** Do models trained differently converge on similar internal "concepts", so that one could be used to understand another? Huh and colleagues (2024) argue partially yes; critics point out that agreement is measured with imperfect tools, and that models share data and design choices. If true, it would help interpretability and the transfer of knowledge between models ([[interpretability]]); if not, each model may need its own study. It also sharpens a question biology faces: is a likeness a deep necessity of the problem or just a shared habit?

Open: how often evolution repeats, and whether independently built minds, natural or artificial, converge on the same picture of the world.

?? Why did Thomas and Hahn (2015) challenge the finding of widespread molecular convergence in echolocating mammals?
- They found no echolocation in dolphins.
- *They argued the amount of convergence was not greater than expected by chance once the statistics were done more carefully.
- They showed dolphins and bats are close relatives.
- They found that prestin does nothing.
>> Comparing unrelated groups will find some matching changes by chance, so a good null model is needed.

@@ critical-periods
say: Some abilities, such as sight and the sounds of a first language, are learned most easily in certain early periods of life.
mixup: A critical period is not a hard deadline after which learning is impossible. Many windows are better called sensitive periods: learning is easiest early, and later it is slower, less complete or needs more effort. You can learn a language at 40, though few people lose their accent entirely.
real: In the early 1960s David Hubel and Torsten Wiesel sewed shut one eyelid of young kittens for a few days or weeks and then measured the activity of nerve cells in the visual cortex. If the closure came in a certain window in the first months of life, the cortex was taken over by the open eye, and the closed eye was left almost blind, even though it was physically healthy. The same closure in an adult cat did little. They shared the 1981 Nobel Prize in Physiology or Medicine, partly for this work, and it explains why children with a squint or cataract are treated early.

## 1
Think of wet cement. For a short time after it is poured, you can press your hand into it and leave a print. Wait a day, and it is hard. You can still carve it, but it takes a chisel and a lot more work.

The young brain is like the wet cement. In the first years of life, the brain is deciding what to keep and what to throw away. Connections that get used grow stronger, and ones that get no signals fade away. During these windows, the sights and sounds a child meets leave a deep mark.

If a child's eye is blocked by a cloudy lens during the window, the brain may never learn to use that eye properly, even if the lens is fixed later. And a baby surrounded by a language learns its sounds more easily than an adult trying to match them. These windows of easy learning are **critical** (or **sensitive**) **periods**.

?? Why is it important to treat a child's squint or cataract early?
- Because adults never have these problems.
- *Because the brain learns to see during an early window, and an eye that is unused then may not develop well.
- Because the eye grows faster in children.
- Because glasses only work early.
>> The brain's circuits for vision are tuned early, so a blocked eye can lose out to the other.

## 2
A **critical period** is a stretch of development when the brain is unusually ready to be shaped by experience, and needs that experience to develop normally. A **sensitive period** is a softer version: learning is easier then, but possible later.

**Examples.**

- **Vision.** The two eyes must both be used and aligned in early childhood for the brain to combine them ([[colour-depth]]).
- **Language.** Babies can tell apart sounds from any language, and by about their first birthday they are tuned to the sounds of the languages around them ([[language-acquisition]], [[critical-period-language]]).
- **Birdsong.** Young songbirds learn their song from adults in an early window (Marler, 1970).
- **Imprinting.** Newly hatched goslings follow the first moving thing they see, as Konrad Lorenz showed.

**Why windows open and close.** The developing brain first grows too many connections, then prunes them according to use ([[neural-development]]). Chemical changes later make the brain's wiring more stable, and so harder to change ([[synaptic-plasticity]]).

**Where you meet it.** Early treatment for eye problems, hearing screening of newborns, cochlear implants given early to deaf children, and language teaching in primary schools.

**What it is not.** It is not "too late for everything after age seven". Adults learn languages, skills and music, just not always in the same way or as automatically.

**How to think about it.** Learning has a schedule: the brain is most flexible when the world has the most to teach it, and then locks in what it has learned. It rests on [[neural-development]] and [[synaptic-plasticity]], and links to [[learning-brain]].

?? What is the difference between a critical period and a sensitive period?
- None at all; they are the same.
- *A critical period is a strict window needed for normal development; a sensitive period is a softer one where learning is just easier.
- A critical period is for vision and a sensitive period for hearing.
- A sensitive period lasts for life.
>> Few windows are truly all-or-nothing, so "sensitive" is often the more accurate word.

## 3
**A toy of the competition.** In the visual cortex, a cell receives input from the left eye (weight $w_L$) and the right eye (weight $w_R$). A simple rule, in the spirit of Hebb's "cells that fire together wire together", strengthens an input in proportion to how active it is when the cell responds. The weights are then rescaled so that they add to 1, because the cell has only so many resources. This is a cartoon, not a model of real cortex.

Start: $w_L = w_R = 0.5$. The right eye is covered, so $x_R = 0$, and the left eye is active, $x_L = 1$. Learning step $\eta = 0.1$.

**Step 1.** The response is $r = w_L x_L + w_R x_R = 0.5$. Then $\Delta w_L = \eta x_L r = 0.05$ and $\Delta w_R = 0$. New weights: 0.55 and 0.50, which add to 1.05. Rescale: $w_L = 0.524$, $w_R = 0.476$.

**Step 2.** $r = 0.524$, so $\Delta w_L = 0.0524$. New: 0.576 and 0.476, sum 1.052. Rescale: $w_L = 0.548$, $w_R = 0.452$.

Each step the open eye gains and the covered eye loses, even though nothing damaged the covered eye. Left alone, $w_R$ would head towards 0. That is the competition Hubel and Wiesel saw.

**Why timing matters.** In the real cortex the same loss in an adult is slow or absent because the brakes on plasticity are in place. In the kitten, the closure had its large effect only in a window of a few weeks in the first months of life. In people, eye problems matter most in early childhood, up to about the age of seven or eight, and the traditional advice was to start treating a lazy eye ("amblyopia") before then.

?? In the toy, why does the covered eye's weight fall even though nothing harms it?
- The covered eye is damaged.
- *Only the active input is strengthened, and rescaling then takes weight away from the silent one.
- The right eye is turned off by the brain deliberately.
- The weights always fall.
>> The weights compete for a fixed total, so the unused input loses out.

## 4
**Under the hood (specialist).**

**What opens the window.** Hensch (2005) described how the critical period for eye dominance opens when a type of inhibitory cell (parvalbumin-containing cells releasing the transmitter GABA) matures. Knock out GABA production in mice and the window does not open until the inhibition is supplied; change it and the window can be shifted earlier or later.

**What closes it.** Structures called perineuronal nets wrap around cells as the brain matures and stabilise connections. Pizzorusso and colleagues (2002) showed that breaking them down with an enzyme in adult rats allowed the visual cortex to shift again after eye closure. Myelin-related signals through the Nogo receptor are another brake (McGee and colleagues, 2005). Maya Vetencourt and colleagues (2008) found that the antidepressant fluoxetine restored plasticity in adult rats with lazy-eye-like vision loss.

**Measuring windows.** In animals, one eye is covered for a few days at different ages and the cortex is measured. In people, evidence comes from natural experiments: children born with cataracts treated at different ages, deaf children given cochlear implants at different ages (earlier implants give better language outcomes), and immigrants who arrived at different ages.

**The language evidence is debated.** Johnson and Newport (1989) tested Chinese and Korean speakers who had arrived in the US at different ages on English grammar, and found scores fell with age of arrival. Hartshorne, Tenenbaum and Pinker (2018) analysed an online grammar quiz taken by about 670,000 people and concluded that the ability to learn grammar stays high until about 17 or 18 and then declines slowly, a later and gentler pattern than a sharp early cut-off. Others point out that years of schooling, input and motivation change with age, so the "biological window" is mixed up with life circumstances.

**Where AI meets it.** Surprisingly directly. Achille, Rovere and Soatto (2019) found that deep networks have critical learning periods: if the pictures are blurred only during the first stretch of training, the network never fully recovers, even when later given clear images for far longer. Late in training, the same deficit does no lasting harm. Dohare and colleagues (2024) showed that networks trained over long sequences of tasks gradually lose the ability to learn new things. Order of training also matters in [[pretraining]] and [[fine-tuning]], and in curricula. The analogy is loose: a network has no growth programme and no inhibitory brakes, so the cause is how early training settles the weights, not biology.

?? In Hensch's account, what helps open the critical period for eye dominance in mice?
- Cutting the optic nerve.
- *The maturation of inhibitory cells that release GABA.
- Exposure to light alone, with no change in cells.
- The growth of the eyeball.
>> The window opens when the brain's inhibition matures; changing it shifts the timing.

## 5
**Open problems in the field.**

- **Can adult plasticity be reopened safely?** Experiments in rodents (breaking down perineuronal nets, drugs, brain activity training) work, but results in people have been modest, and a more plastic adult brain might also be less stable.
- **How firm is the window for language?** Studies in children given cochlear implants support early input; the evidence for a sharp critical period in second-language learning is contested, with some arguing for a gradual decline.
- **Late recovery.** Studies of older children in India treated for cataracts (Project Prakash) found that some visual abilities improved even after the age once thought to be too late, though not all. The limits are still being mapped.
- **Deprivation cases.** Reports about children raised in extreme neglect, such as "Genie" in the 1970s, cannot separate the effect of timing from trauma, so they are weak evidence.

**Where it meets AI.** Is there a lesson for training models? Achille and colleagues (2019) found early training can be decisive, which suggests care with the first data a model sees ([[pretraining]], [[transfer]]). Work on "plasticity loss" (Dohare and colleagues, 2024) suggests that continually trained networks may need ways to refresh themselves, and the brain's way of switching plasticity up and down might inspire designs. Whether anything like a biological critical period would help artificial learners, or just add limits, is open.

Open: what exactly closes the windows in people, whether they can be reopened safely, and whether artificial learners need windows of their own.

?? What did Achille, Rovere and Soatto (2019) find about deep networks?
- Networks learn equally well whatever the order of data.
- *Blurred images during only the early part of training could cause lasting deficits, as in a critical period.
- Networks cannot be trained on blurred images.
- Networks forget everything after training.
>> Early training sets the weights in ways later clean data could not fully undo.
