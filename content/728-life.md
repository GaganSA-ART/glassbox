@@ rna-roles
say: RNA is a family of molecules: some carry the message from DNA, some read it and build proteins, and some act as tools in their own right.
mixup: RNA is not just a disposable copy of DNA. Messenger RNA is the best-known kind, but ribosomes are built around RNA, and other RNAs switch genes on and off, cut other RNAs and guide editing.
real: In 2023 Katalin Karikó and Drew Weissman were awarded the Nobel Prize in Physiology or Medicine for discoveries, first reported in 2005, about modified building blocks for messenger RNA. They found that swapping one of the four RNA letters for a slightly altered form stopped the immune system from attacking the injected RNA, which made the mRNA vaccines against COVID-19 workable.

## 1
Think of a busy kitchen. The cookbook lives in the office and never leaves. When the chef wants a dish, a clerk copies out one recipe on a slip of paper and carries it to the kitchen. Another worker brings the right ingredients. The kitchen counter itself is where the cooking happens. And a few staff do other jobs: some switch the ovens on and off, some tear up old recipe slips.

In a cell, **RNA** plays the slip, the ingredient carrier, parts of the counter and some of the staff. DNA is the cookbook that stays safe in the nucleus. RNA is the working copy, and much more besides.

So the answer to "is RNA only a messenger?" is no. The messenger is one job among several.

?? In the kitchen picture, what is the recipe slip carried from the office to the kitchen?
- DNA
- *Messenger RNA
- A protein
- The ribosome
>> Messenger RNA is the copy of one gene that travels from the DNA to the place where proteins are built.

## 2
**RNA** (ribonucleic acid) is a single-stranded chain of four letters: A, C, G and U. It differs from DNA in three ways: its sugar is ribose, it uses uracil (U) where DNA uses thymine (T), and it is usually one strand rather than a double helix. It is made by copying a stretch of DNA ([[transcription]]).

**The main jobs.**

- **Messenger RNA (mRNA)** carries the instructions for one protein from the DNA to the ribosome.
- **Transfer RNA (tRNA)** delivers amino acids one at a time, matching each three-letter codon to the right one ([[translation]]).
- **Ribosomal RNA (rRNA)** makes up most of the ribosome, the machine that joins amino acids into a chain. The step that forms the bonds is carried out by the RNA itself.
- **Small regulatory RNAs** such as microRNAs bind to messages and turn them down.
- **Ribozymes** are RNAs that speed up chemical reactions, as enzymes do.

**Why it matters.** RNA tests for viruses read viral RNA. RNA-based medicines deliver instructions or silence a faulty gene. Both rest on one fact: RNA is a flexible molecule that can store a message and also fold into shapes that act.

**How to think about it.** RNA sits between the code and the machinery. It needs the DNA code to exist ([[dna-structure]]) and it feeds the proteins that do most work in the cell ([[protein-roles]]). It is the one molecule that does both jobs, which is why many biologists think it came before DNA and proteins.

?? Which of these is NOT a job of RNA?
- Carrying the instructions for a protein
- Forming the working core of the ribosome
- *Storing the cell's permanent master copy of the genome in humans
- Turning down a message with a small regulatory RNA
>> In humans the permanent master copy is DNA; RNA does the working jobs, though some viruses do use RNA as their genome.

## 3
**Reading a message by hand.** Suppose a gene's coding strand reads ATG GCT AAA TGA. Transcription makes an RNA with the same sequence, but with U in place of T:

AUG GCU AAA UGA

The ribosome reads it three letters at a time, and each codon is matched by a tRNA that carries one amino acid.

| Codon | Meaning |
|---|---|
| AUG | Start, and methionine |
| GCU | Alanine |
| AAA | Lysine |
| UGA | Stop |

So this tiny message builds the chain Met-Ala-Lys and then stops. Every protein is made this way, only far longer: an average human protein is a few hundred amino acids, so its message is a few thousand letters.

**Why RNA can do more than carry.** Because it is single-stranded, an RNA chain can fold back on itself. Where G pairs with C and A pairs with U along the chain, you get little stems and loops. These folded shapes can bind other molecules or even catalyse reactions, which is how a tRNA gets its familiar clover-leaf shape and why ribozymes exist.

**Why RNA is short-lived.** An mRNA lasts minutes to hours in the cell. This is useful: the cell can change which proteins it makes quickly, simply by making or destroying messages. It is also why mRNA medicines have to be wrapped in tiny fat droplets and stored cold.

?? In the example, what does the codon GCU code for?
- Methionine
- Lysine
- A stop signal
- *Alanine
>> By the table, GCU is the second codon and calls for alanine.

## 4 
**Under the hood (specialist).** 

**Chemistry.** RNA's ribose carries a hydroxyl group on its 2' carbon that DNA's deoxyribose lacks. That extra group lets the chain fold into many shapes and also makes RNA far more prone to breaking, since the group can attack the backbone next to it. DNA is the better archive; RNA is the better tool.

**Catalytic RNA.** Thomas Cech's group (1982) found that an intron in the ciliate *Tetrahymena* cut itself out with no protein present, and Sidney Altman's group (1983) showed that the RNA part of the enzyme RNase P does the catalysis. The two shared the 1989 Nobel Prize in Chemistry. High-resolution structures of the ribosome (Ban and colleagues, 2000; Nissen and colleagues, 2000) showed that the site that joins amino acids contains no protein near the reaction, so the ribosome is a ribozyme. Ramakrishnan, Steitz and Yonath shared the 2009 Nobel Prize in Chemistry for the ribosome structure.

**The wider family.**

| RNA | Role |
|---|---|
| snRNA | Core of the spliceosome, which removes introns |
| miRNA, siRNA | Guide protein complexes to matching messages to block or cut them |
| Guide RNA | Directs Cas proteins to a DNA target in CRISPR editing |
| Riboswitch | A fold in an mRNA that binds a small molecule and changes gene expression |
| lncRNA | Long RNAs with many roles; many are still poorly understood |

RNA interference was shown in worms by Fire and Mello (1998) and earned the 2006 Nobel Prize in Physiology or Medicine.

**How RNA is measured.** RNA-seq turns RNA into DNA with reverse transcriptase, then sequences it ([[sequencing]]), so the number of reads for a gene estimates how active it was. Virus tests such as RT-PCR use the same first step.

**Where AI meets it.** Predicting how an RNA folds is a [[protein-folding]]-style problem, but a harder one: the shapes are flexible and there are far fewer solved structures to learn from. Deep-learning methods do well on base pairs and on some structures, but in community blind tests such as CASP the best RNA models were still not better than carefully guided human and physics-based methods. The analogy to proteins is loose: RNA folds are less rigid and the training data is smaller. Companies also use computer design to choose the letters of mRNA vaccines, since many different sequences code for the same protein but differ in stability and how well they are read; and the online game Eterna lets players design RNAs that fold into target shapes, giving researchers data to test.

?? What did the ribosome structures of 2000 show about where the amino acids are joined?
- A protein enzyme does it alone
- DNA does it
- *RNA is at the reaction site, so the ribosome acts as a ribozyme
- A lipid does it
>> There was no protein near the active site, which points to the rRNA as the catalyst.

## 5
**The RNA world.** Walter Gilbert (1986) named the idea that early life used RNA for both storing information and catalysis, before DNA and proteins took over. Evidence: RNA can do both, the ribosome's core is RNA, and many key cell molecules carry RNA-like parts. Open questions remain: how the first RNA chains formed from simple chemicals, and whether something simpler came first. Experiments such as Joyce and colleagues' self-copying RNA enzymes show that RNA evolving in a test tube is possible, but a ribozyme that copies itself accurately and fully has not been made.

**Most of the genome is transcribed.** The ENCODE project (2012) reported that a large share of the human genome is copied into RNA at some point. How much of this has a function is still argued: some of it is likely noise or a by-product, while some, like the lncRNA Xist that silences one X chromosome, is clearly important to the body. Sorting function from noise in thousands of RNAs is an open problem.

**Medicines.** After the success of mRNA vaccines, researchers are testing mRNA for cancer vaccines and for therapies that make a missing protein. siRNA drugs such as patisiran (approved 2018) use RNA interference to switch off a disease-causing gene. The open problem is delivery: getting RNA into the right tissues, beyond the liver, without causing unwanted immune reactions.

**RNA and AI.** Structure prediction for RNA is much less solved than for proteins; AlphaFold 3 (Abramson and colleagues, 2024) includes RNA among the molecules it models, but accuracy for RNA is lower than for proteins. A broader open question is whether models trained on huge collections of RNA sequences can predict function and not just folds, with early results that are promising and mixed.

Open: how RNA life began, how much of the transcribed genome matters, and how to design RNAs that fold and act as intended.

?? What is the main unsolved problem for RNA medicines beyond vaccines?
- Finding any use for RNA
- Making RNA out of protein
- *Delivering the RNA to the right tissues safely
- Reading RNA letters
>> Vaccines go into muscle, but treating other organs needs ways to carry fragile RNA to them.

@@ sampling-habitats
say: You cannot count every living thing, so you count small samples with quadrats or along transect lines and scale the result up to the whole area.
mixup: A sample is only useful if it is not chosen by hand. Placing quadrats where the plants look interesting gives a biased answer; random or evenly spaced placement is what lets you scale up.
real: Snapshot Serengeti, run by researchers at the University of Minnesota, began in 2010 with camera traps in Serengeti National Park in Tanzania; the network grew to 225 cameras across about 1,125 square kilometres, and volunteers on the internet were later asked to identify the animals in millions of photographs. The records gave counts of species such as wildebeest, zebra and lions across the park. In 2018 Norouzzadeh and colleagues showed that deep-learning models trained on the volunteers' labels could identify animals in the photos with accuracy above 90%.

## 1
Imagine you must tell the head teacher how many daisies grow on the playing field. Counting every one would take days. So you toss a hula hoop onto the grass, count the daisies inside it, and do it again in ten other places. The hoop covers a small part of the field, but the counts from all your throws give you a good idea of the average.

Then you do a sum: the field is much larger than the hoop, so you multiply up.

That is how scientists count living things in a habitat. They count a **sample**, a few small parts chosen fairly, and use it to estimate the whole.

?? Why do you throw the hoop in many places rather than count once in the best-looking spot?
- To use up more time
- *One spot might be unusually crowded or empty, and many spots show the typical amount
- Hoops only work once
- To avoid the sun
>> Samples from many places give a fairer picture of the whole field than one spot can.

## 2
**Sampling a habitat** means measuring a small, fairly chosen part and using it to estimate the whole.

**Two classic tools.**

- **Quadrat**: a square frame, often 1 metre by 1 metre, placed on the ground. You count the plants or slow-moving animals inside, or estimate the percentage of ground they cover.
- **Transect**: a line, usually a tape across the habitat. You record what lies along the line or at set points along it, which shows how the community changes with distance, for example from the shore up a beach.

**Why not count everything?** It is too slow, costs too much, and may harm the habitat by trampling. Sampling trades a little accuracy for a lot of time.

**What it is not.** A sample is not the whole habitat, and the answer is an estimate with some uncertainty. The more samples you take, and the more evenly they cover the area, the better the estimate ([[sampling-stats]]).

**How to think about it.** Ecologists first need to know the habitat and what lives there ([[habitats]]). Then the mathematics of sampling does the rest: choose the pieces fairly, count them honestly, and scale up with a margin of error. The same tools turn up in geography fieldwork.

?? Which tool would best show how plant types change from the sea wall up a sand dune?
- A single quadrat in the middle
- *A transect line with quadrats at set distances
- A whole-habitat count
- A hula hoop thrown once
>> A line crossing the gradient records change with distance, and quadrats at set points give the counts.

## 3
**A worked example.** A field is 50 m by 40 m, so its area is 2,000 m². You place ten 1 m² quadrats at random positions chosen from random coordinates (not by eye). The daisy counts are 3, 5, 2, 0, 4, 6, 3, 1, 4, 2.

1. **Mean per quadrat**: total 30, divided by 10 quadrats, is 3 daisies per m².
2. **Scale up**: 3 × 2,000 m² = **6,000 daisies**.
3. **How sure are we?** The deviations from 3 are 0, 2, −1, −3, 1, 3, 0, −2, 1, −1. Their squares add to 30. The variance is 30 ÷ 9 ≈ 3.33, so the standard deviation is about 1.83. The standard error is 1.83 ÷ √10 ≈ 0.58.
4. **Margin of error**: for ten samples a 95% interval is about the mean ± 2.26 × 0.58 ≈ ± 1.3. So between 1.7 and 4.3 daisies per m², which is **3,400 to 8,600 daisies** in the field ([[confidence-intervals]]).

The range is wide. To halve the margin you need roughly four times as many quadrats, because the error shrinks with the square root of the sample size.

**Percentage cover** is used when plants overlap too much to count, such as grass. You estimate the share of each quadrat covered by each species.

**Moving animals** need a different method, **mark and recapture**. You catch 50 beetles, mark them, release them, and later catch 40, of which 10 are marked. A quarter of the second catch is marked, so the marked 50 are about a quarter of all beetles: 50 × 40 ÷ 10 = **200 beetles**.

?? In the field example, why does halving the margin of error need about four times as many quadrats?
- Because quadrats get smaller
- *The error shrinks in proportion to the square root of the number of samples
- Because daisies move
- It does not; ten is always enough
>> Standard error is the standard deviation divided by √n, so quadrupling n halves it.

## 4
**Under the hood (specialist).**

**Design choices.**

| Design | How it works | Best for |
|---|---|---|
| Simple random | Random coordinates | Even, uniform habitats |
| Systematic | Evenly spaced along a line or grid | Gradients, easy fieldwork |
| Stratified | Divide into zones, sample each | Patchy habitats with distinct types |

Stratified sampling often gives a tighter estimate for the same effort, because variation between zones is removed from the error. Quadrat size and shape matter: too small and many counts are zero, too large and effort is wasted. Researchers often run a pilot and plot how the running mean settles as quadrats are added.

**Detection is not perfect.** You rarely see every animal that is present. Occupancy models (MacKenzie and colleagues, 2002) use repeat visits to estimate two things at once: whether a species uses a site and how likely you are to spot it when it does. Distance sampling records how far each animal was from the line, since far ones are missed more often, and fits a detection curve to correct for it. Lincoln-Petersen mark and recapture has a formula $N \approx MC/R$, where $M$ is the number marked, $C$ the second catch and $R$ the number of recaptured marks. It assumes a closed population, marks that last, and equal chances of capture, and breaks when animals become trap-shy.

**Beyond counting.** Biodiversity indices such as Simpson's index summarise the community found in the samples ([[biodiversity]]). Environmental DNA (eDNA) collects DNA shed into water or soil and sequences it to detect species without seeing them.

**Where AI meets it.** The slow step in modern surveys is no longer collecting data but labelling it. Camera traps produce millions of photographs, and image classifiers ([[cnn-architectures]]) can sort empty frames from animals and name species, as at Snapshot Serengeti. Sound recorders produce hours of audio, and models such as BirdNET (Kahl and colleagues, 2021) identify bird calls. Drones and satellites give imagery that models turn into tree counts. The statistics still matter, though: a classifier makes errors, and these errors must be carried into the estimate. Treating AI labels as perfect gives confident but biased counts, and models trained in one place often fail in another ([[generalisation]]).

?? Why do occupancy models use repeat visits?
- To collect more daisies
- *To separate a species being absent from a species being present but not detected
- To get cheaper equipment
- To remove the need for random sampling
>> A single empty visit is ambiguous; repeated visits let the model estimate the chance of missing an animal that is there.

## 5
**Detection and bias.** The central open problem is correcting for what is missed. Occupancy and distance models help, but they rest on assumptions that are often hard to check in the field. Citizen-science records, from sources such as iNaturalist, are rich but biased towards roads, towns and showy species, and combining them with scientific surveys in one model is an active research area ([[data-bias]]).

**Automation at scale.** Norouzzadeh and colleagues (2018) showed that deep learning could label Snapshot Serengeti images with above 90% accuracy, a big saving of volunteer effort. Since then, large models trained on many camera-trap datasets aim to work in new habitats without retraining. The open question is how errors in the labels spread into population estimates, and how to make a model say when it is unsure ([[uncertainty]]).

**Sound and DNA.** Passive acoustic monitoring and eDNA let a few devices watch large areas for months, but turning a signal into a count is difficult. Hearing a call tells you an animal is present, not how many there are. Researchers are developing methods to estimate abundance from such signals.

**Is sampling the right scale?** Satellite and drone data can now cover a whole forest, tempting people to skip field sampling. But the remote data still needs field samples to calibrate it. The balance between the two, and methods for combining them, is changing quickly.

Open: reliable abundance estimates from sound and DNA, handling AI labelling errors in statistics, and monitoring biodiversity at global scale with consistent methods.

?? Why do AI-labelled camera-trap photos still need statistical care?
- Because cameras cannot take pictures
- *The classifier makes mistakes, and those errors carry into the population estimate
- Because AI always overcounts
- Because photos are not data
>> Labelling errors, especially in new places, can bias counts unless they are measured and corrected.

@@ sequencing
say: Sequencing machines read the order of the four letters, A, C, G and T, along a piece of DNA.
mixup: Sequencing does not read a whole genome in one go. Machines read short or long fragments, and software stitches them together by matching the overlaps, rather like rebuilding a shredded book.
real: In 1977 Frederick Sanger and colleagues published the complete DNA sequence of the virus phiX174, a little under 5,400 letters long, the first complete DNA genome to be read. The method they used, which stops copying at a chosen letter, earned Sanger a share of the 1980 Nobel Prize in Chemistry, his second, and remained the main method for decades, including through most of the Human Genome Project.

## 1
Imagine a book so small that every letter is a few atoms wide. You cannot look at it, but you can make copies of it. Now suppose each copy is made to stop at a random place, and the last letter added is glowing a colour that tells you which letter it is: red for A, blue for T, and so on.

Line up all the copies by length, shortest first, and read the colours of their last letters in order. You have just read the book, one letter after another.

That is the idea behind **sequencing**: not seeing the letters, but making a ladder of pieces whose ends reveal them.

?? In the picture, how do you learn which letter is in position 7?
- By looking at it directly
- *Read the colour at the end of the copy that is exactly seven letters long
- By counting the red letters
- By weighing the book
>> The ladder of stopped copies puts each letter's marker at a position matching its place in the sequence.

## 2
**DNA sequencing** determines the order of the bases A, C, G and T in a piece of DNA. Because DNA is a letter code ([[dna-structure]]), knowing the order tells you which genes and which differences from other people are present.

**Two broad kinds.**

- **Short-read sequencing** reads hundreds of millions of fragments of about 100 to 300 letters, all at once. It is cheap and accurate.
- **Long-read sequencing** reads fragments of thousands to millions of letters, from a single molecule. It is better for repeats and large rearrangements, though each read has more errors.

**Why it matters.** Sequencing is used to diagnose rare diseases from a child's DNA, to track which virus variants are spreading, to find cancer mutations in a tumour, and to trace family history. It is the base of the field of [[genomics]].

**What it is not.** Sequencing tells you the letters. It does not tell you by itself what they do, which needs more evidence about genes and their regulation ([[gene-regulation]]).

**How to think about it.** Think of reading as a chemistry trick followed by a computing job. The chemistry produces many noisy pieces; the software works out the one sequence that explains them all. Cost has fallen by more than a million-fold since the first human genome, and each drop opens new uses.

?? Which statement about sequencing is correct?
- It reads a whole genome in one continuous pass
- *It reads many fragments, which software then assembles or aligns
- It shows what each gene does
- It only works on human DNA
>> The machines read fragments; computing rebuilds the full sequence from them.

## 3
**Sanger sequencing by hand.** To read a template, you copy it with a DNA polymerase, adding a few special terminator bases (labelled by colour) that stop the copy when they are added. Suppose the template reads, from one end, 3'-CTAATGT-5'. The new strand is built from the complementary letters: G, A, T, T, A, C, A.

Stopped copies, with the last letter marked:

| Length | Last letter |
|---|---|
| 1 | G |
| 2 | A |
| 3 | T |
| 4 | T |
| 5 | A |
| 6 | C |
| 7 | A |

Sort by length and read the last letters down the list: GATTACA. That is the new strand; the template is its complement. In a real machine the copies are separated by size in a thin tube and the colours are read by laser.

**Shotgun assembly.** Modern methods break the genome into millions of pieces, read each, and align or assemble them. Suppose three reads are ATTAGAC, AGACCTG and CCTGAAT. The first ends in AGAC, which the second starts with; the second ends in CCTG, which the third starts with. Overlapping them gives ATTAGACCTGAAT.

**Coverage.** Each read is random, so some letters are missed unless you read enough. Coverage is total letters read divided by genome length. A human genome has about 3.1 billion letters, so reading 30 times over means about 93 billion letters, or around 620 million reads of 150 letters each. With 30-fold coverage, almost every position is seen many times, and a real difference is told apart from a random error.

**Quality scores.** Each letter has a score $Q = -10 \log_{10} P$, where $P$ is the chance it is wrong. Q30 means a one in a thousand chance of error.

?? A genome has 3 billion letters and each read is 150 letters. About how many reads give 30-fold coverage?
- 3 million
- 60 million
- *About 600 million
- 6 trillion
>> 30 × 3 billion = 90 billion letters, and 90 billion ÷ 150 = 600 million reads.

## 4
**Under the hood (specialist).**

| Platform | How it reads | Typical read | Strength | Weakness |
|---|---|---|---|---|
| Illumina | Sequencing by synthesis: each cycle adds a reversible, colour-labelled base and a camera records it | 100 to 300 letters | Low cost, accuracy above 99.9% per base | Short reads cannot span repeats |
| PacBio HiFi | A polymerase copies one molecule in a tiny well, circular reads are averaged | 10,000 to 25,000 letters | Long and accurate | More costly |
| Oxford Nanopore | A strand is pulled through a protein pore and changes the electric current as each stretch passes | Thousands up to millions of letters | Very long reads, portable devices | Higher raw error rate |

**The pipeline.** Reads are mapped to a reference genome with tools such as BWA or minimap2, differences are called as variants, and the result is saved in file formats like FASTQ, BAM and VCF. Without a reference, assemblers join overlapping reads into longer pieces called contigs. Repeats are the main difficulty: a repeat longer than the read can be placed in many ways, so long reads help. In 2022 the Telomere-to-Telomere consortium (Nurk and colleagues) published the first gap-free human genome sequence (without a Y chromosome, which was completed later), including the repeat-rich regions that were left out of earlier versions.

**What can go wrong.** Errors from the chemistry, from the polymerase when DNA is amplified, from reads mapping to the wrong copy of a repeat, and from contamination. Practitioners check quality scores and coverage, compare against controls, and confirm important findings with a second method.

**Where AI meets it.** AI is now built into the pipeline. Nanopore machines turn a noisy electrical signal into letters with neural networks, a basecalling step that has improved accuracy greatly. DeepVariant (Poplin and colleagues, 2018) turns aligned reads into images and uses a convolutional network ([[cnn-architectures]]) to call variants, doing better than hand-written rules. And models trained on sequences, in the manner of a [[language-model]], learn which stretches of DNA are likely to matter. The links are practical, not mystical: a DNA sequence is a string of symbols, which suits tools built for sequences, but biology adds causes and context that a string does not show.

?? Why do long reads help with repeats?
- They are cheaper
- *A single read can span the whole repeat and anchor it to unique sequence on both sides
- They contain no errors
- They avoid assembly
>> A read longer than the repeat shows where in the genome that repeat sits.

## 5
**From a draft to a full genome.** The Human Genome Project announced a working draft in 2001, with a first complete version in 2003 that still had gaps. The T2T-CHM13 genome (Nurk and colleagues, 2022) filled these in using long reads, adding about 200 million letters. Rhie and colleagues (2023) completed the Y chromosome. A single reference also hides human variety, so projects now build "pangenomes" that hold many people's genomes (the Human Pangenome Reference Consortium, 2023) to cover people from different ancestries more fairly.

**Cost and clinical use.** Sequencing a human genome fell from billions of dollars to a few hundred, making whole-genome sequencing of sick newborns and cancer patients feasible. The hard part has shifted to interpretation: most variants found are of uncertain meaning, and databases are biased towards people of European ancestry, so findings are less reliable for others ([[data-bias]]).

**Reading other things.** Long-read methods can detect chemical marks on DNA directly. Single-cell sequencing reads one cell at a time. Proteins can also be sequenced by new methods, though not yet at this scale.

**AI and sequence models.** Models trained on genomes, such as the Nucleotide Transformer (Dalla-Torre and colleagues, first reported in 2023) and later long-context DNA models, try to predict the effect of a change in a letter. Their predictions help but are not yet reliable enough to replace laboratory tests, and how well they handle regions that regulate genes is under debate ([[generalisation]]).

Open: telling harmful variants from harmless ones, sequencing every cell type fairly across human ancestries, and reading very long, repetitive DNA cheaply and accurately.

?? What did the T2T consortium's 2022 genome add to the earlier human reference?
- A new species
- *The repeat-rich regions that earlier versions left out, using long reads
- Only the Y chromosome
- A shorter genome
>> Long reads could span the repeats that short reads had left as gaps.

@@ sex-linkage
say: Genes on the X and Y chromosomes are passed on in patterns that differ between sons and daughters.
mixup: X-linked conditions are not "male genes". The gene sits on the X, which both sexes have, but males have only one copy, so a single faulty allele shows up in them, while females usually have a second copy that covers for it.
real: Queen Victoria carried the allele for haemophilia B, probably from a new mutation, and passed it to some of her children. Her son Leopold had the disease and died in 1884 after a fall, and through carrier daughters it reached the royal families of Spain, Germany and Russia. Alexei, the heir to the Russian throne, had haemophilia, and his illness shaped the court of his parents, Tsar Nicholas II and Alexandra, a granddaughter of Victoria.

## 1
Imagine a family recipe that is written on a single card in a special tin. Daughters get two tins, one from each parent. Sons get only one tin from their mother, and a tiny, nearly empty one from their father.

If the card in a tin has a smudge, a daughter has a spare card in her second tin that still reads well, so she cooks the dish without trouble. A son has no spare. The smudged card is the only one he has, so the problem shows.

That is why some conditions, such as red-green colour blindness, are far more common in boys. The gene sits on the **X chromosome**, and boys have just one.

?? Why is a boy more likely than a girl to show a faulty gene on the X chromosome?
- Because boys are weaker
- *Because he has only one X, so no second copy covers for it
- Because girls do not have the gene
- Because the father always passes it on
>> A girl has two Xs, and the working copy usually hides the faulty one.

## 2
**Sex chromosomes.** Most people have 23 pairs of chromosomes. One pair decides sex: females have two X chromosomes (XX), males have one X and one much smaller Y (XY). A gene on one of these chromosomes shows **sex linkage**.

**How it passes on.**

- A mother passes one of her two Xs to each child.
- A father passes his X to every daughter and his Y to every son.
- So a son always gets his X from his mother, and a father cannot pass an X-linked allele to his son.

**X-linked recessive conditions** include red-green colour blindness, haemophilia and Duchenne muscular dystrophy. A woman with one faulty allele is usually a **carrier**: healthy herself, but with a one in two chance of passing it to each child.

**What it is not.** Sex linkage is not the same as being sex-limited, like breast development, where both sexes carry the genes but they act only in one. And most genes on the X have nothing to do with sex at all.

**How to think about it.** It is ordinary inheritance ([[inheritance]]) with one twist in how the chromosomes are shared out in meiosis ([[meiosis]]): the two sexes have different numbers of copies, so the same allele can have a different effect.

?? A father with red-green colour blindness (X-linked) and a mother with two normal alleles have children. Could their son be colour blind through his father's allele?
- Yes, always
- *No, because the son gets his father's Y, not his X
- Yes, half of them
- Only if he has a sister
>> Sons receive the Y from their father, so an X-linked allele cannot pass from father to son.

## 3
**A Punnett square by hand.** Write the normal allele as X^B and the colour-blindness allele as X^b. A carrier mother (X^B X^b) and a father with normal vision (X^B Y) have children.

| | X^B (father) | Y (father) |
|---|---|---|
| **X^B** (mother) | X^B X^B daughter, normal | X^B Y son, normal |
| **X^b** (mother) | X^B X^b daughter, carrier | X^b Y son, colour blind |

Reading the table: half the daughters are carriers and none is colour blind; half the sons are colour blind. Across all children, a quarter are affected, and every one of them is a boy.

**Why it is more common in males, in numbers.** In some northern European populations about 8% of males are red-green colour blind. For a recessive X-linked allele, males show it whenever they have it, so the allele frequency $q$ is about 0.08. A female needs two copies, so her chance is $q^2 = 0.08 \times 0.08 = 0.0064$, around 0.6%. The ratio is roughly 12 to 1. This matches what is seen: about 1 woman in 200 is colour blind in these groups.

**Pedigrees.** A family tree helps spot the pattern: affected males, passed through unaffected carrier women, with no father-to-son transmission.

?? Using the figures above, why are about 0.6% of women colour blind when 8% of men are?
- Women see better
- *A woman needs two copies of the allele, so her chance is 0.08 squared
- Women have no X chromosomes
- The calculation is not possible
>> For a recessive allele with frequency 0.08, a woman needs it on both Xs: 0.08 × 0.08 ≈ 0.0064.

## 4
**Under the hood (specialist).**

**Discovery.** Thomas Hunt Morgan (1910) found a white-eyed male fly among red-eyed *Drosophila*. Crosses showed the trait followed the X chromosome, giving the first evidence that a particular gene sits on a particular chromosome.

**Dosage compensation.** Females have two Xs, males one, yet gene products from the X are made at similar levels. In mammals, one X in each female cell is largely silenced early in development (Lyon, 1961). The choice is random in each cell, and then fixed in the cell's descendants. The silencing starts from the non-coding RNA Xist coating the chromosome ([[rna-roles]]). This is why a female carrier is a **mosaic**: some cells use the normal X, others the faulty one. Calico cats show it on their coats. A carrier of haemophilia may have lower clotting factor levels and mild symptoms, depending on how her cells happened to choose.

**Not everything on the X is silenced.** Some genes escape inactivation, and a small region at the tip, the pseudoautosomal region, pairs between X and Y like an ordinary chromosome and so is inherited as one.

**The Y.** The human Y is small and carries few genes. The key one, SRY, starts the development of testes. Because most of the Y does not swap pieces with the X, it has lost genes over millions of years. Other animals differ: birds have ZW females and ZZ males, so sex linkage there works the other way round.

**Population genetics.** For X-linked alleles in a randomly mating population, male frequency of the condition equals $q$ and female frequency equals $q^2$, so rarer conditions show an even greater gap.

**Diagnosis.** Genetic testing looks for the faulty allele directly, and for conditions like Duchenne, large deletions in the *DMD* gene are common, so tests check for missing exons as well as single-letter changes.

?? Why is a female carrier of an X-linked condition sometimes mildly affected?
- Her father gave her a Y
- *X-inactivation is random, so in some tissues many cells may use the faulty X
- She has no second X
- Her cells copy the Y
>> Random silencing makes carriers mosaics, and a skewed mix can leave some symptoms.

## 5
**The complete Y.** Rhie and colleagues (2023) assembled the full sequence of a human Y chromosome, including the long repeats that were missing. It shows how much of the Y is repetitive and how fast it changes between men, opening studies that were not possible before.

**Escape from inactivation.** Tukiainen and colleagues (2017), using gene activity data from many tissues, found that a sizeable minority of X genes escape silencing to some degree, and that this differs between tissues and people. These escapees may help explain why males and females differ in some diseases, such as autoimmune conditions, which are more common in women. How much the second X contributes, compared with hormones, is under study.

**Medicine and sex.** For years many trials and animal studies left females out, so doses and side effects were less well understood in women ([[clinical-trial]]). Research funders now expect sex to be considered in design. Whether sex differences in disease come from chromosomes, hormones or environment is often unresolved, and the answer differs by condition.

**Treatment.** Gene therapies for haemophilia and Duchenne have been approved or tested, and the question of how to treat female carriers fairly, given their mosaic pattern, is still being worked out.

Open: how X-escape genes shape health, how the Y evolves, and how to study sex differences without assuming that the two sexes are simply "XX" and "XY" copies of each other, since variations such as XXY, XO and others occur.

?? What did Tukiainen and colleagues (2017) find about the X chromosome?
- All genes on the X are always silenced in females
- *A sizeable minority of X genes escape silencing, to varying degrees across tissues
- The X contains no genes
- The Y silences the X
>> Inactivation is incomplete, which may contribute to sex differences in health.

@@ sexual-selection
say: Traits can spread because they help win a mate or beat a rival, even when they cost the animal some chance of surviving.
mixup: Sexual selection is not a separate force from natural selection. It is a special case: what counts is total offspring, so a trait that shortens life but wins many mates can still be favoured.
real: In the early 1980s Malte Andersson studied long-tailed widowbirds on the plains of Kenya, where males have tails about half a metre long. He cut the tails of some males short, lengthened the tails of others by gluing on the cut feathers, and left a third group alone. Males with lengthened tails attracted more nesting females than males with shortened tails, showing that females preferred the long tail. He published the result in 1982.

## 1
Picture a school talent show where the audience votes. A boy builds a huge, glittering costume. It is hard to walk in, and it would be no use if he had to run for a bus. But the audience loves it, so he wins, and next year more students build big costumes.

In nature, the audience is a possible mate, or a rival who has to be beaten. A peacock's tail is heavy and bright, and makes him easier for a fox to catch. In many birds, females favour showier males, and those males leave more chicks. (In peafowl the evidence is mixed: some studies found that peahens favour more eyespots, and others found no such preference.)

This is **sexual selection**: traits spread because they help in the contest for mates, even when they cost safety.

?? Why can a costly feature, such as a heavy tail, still spread through a population?
- Because it helps the animal escape
- *Because the benefit in winning mates can outweigh the cost in survival
- Because costly features are always inherited
- Because nature prefers the heaviest animals
>> What counts is leaving offspring, and a mate-winning trait can raise that despite a shorter life.

## 2
**Sexual selection** is a form of selection ([[natural-selection]]) where the differences in success come from competition for mates. Darwin described it in 1871.

**Two main routes.**

- **Competition between rivals**: usually males fight, and traits that help, such as antlers, large size or weapons, spread.
- **Mate choice**: one sex, most often females, prefers some mates, and traits they prefer, such as bright colours, songs or displays, spread.

**Why usually males compete.** In many species females invest more in each offspring, through eggs, pregnancy or care, so they are the choosier sex, and males compete for them. This is a tendency and not a rule: in seahorses and some birds, the males carry or care for the young and females compete.

**What it explains.** Studies of mate choice help explain bright colours and songs in birds and many other animals, and differences between the sexes of the same species.

**What it is not.** It is not "survival of the prettiest", because there is a limit: when the survival cost outweighs the extra mates, the trait stops growing. And it does not mean the chosen traits are good for the species.

**How to think about it.** The unit that counts is offspring, from lifetime survival times mating success. Traits are tested twice: by predators and weather, and by rivals and mates.

?? In which situation would sexual selection act more strongly on females than males?
- Never
- *In a species where males provide most of the care for the young and females compete for them
- When males are larger
- Only in birds
>> The sex that invests less in offspring competes more, which in some species is the female.

## 3
**A simple tradeoff, by hand.** Let lifetime offspring equal the chance of surviving to breed, times the number of mates, times offspring per mate. Suppose each mating produces 2 offspring, and tail length changes survival and mating success like this:

| Tail | Chance of surviving to breed | Mates (average) | Offspring |
|---|---|---|---|
| Short | 0.80 | 1.0 | 0.80 × 1.0 × 2 = 1.6 |
| Medium | 0.70 | 2.0 | 0.70 × 2.0 × 2 = 2.8 |
| Long | 0.50 | 3.0 | 0.50 × 3.0 × 2 = 3.0 |
| Extra long | 0.20 | 3.5 | 0.20 × 3.5 × 2 = 1.4 |

Long tails win. Extra-long tails go too far: survival falls faster than mates rise. So selection favours tails to a point and then balances the two forces. This is why exaggerated traits are large but not infinite.

**A classic test.** Andersson's experiment changed only the tail length and kept all else the same, then counted nests. When the cause is isolated, the result separates female preference from other differences between males.

**Bateman's idea.** In 1948 Angus Bateman reported that male fruit flies varied more in offspring number than females did, which he used to explain why males compete. His work has been criticised because of methodology, and replications gave mixed results, although the general pattern of more variation in the sex with less parental investment holds in many species.

?? In the table, why does the extra-long tail do worse than the long tail?
- Because it has fewer mates
- *Survival falls faster than mating success rises, so total offspring drop
- Because females dislike long tails
- Because the calculation ignores survival
>> 0.20 × 3.5 × 2 = 1.4, below the 3.0 for the long tail.

## 4
**Under the hood (specialist).**

**Why would females prefer a tail?** Several accounts, which can all be true at once:

- **Direct benefits**: the male offers food, a good territory or care.
- **Good genes** (Zahavi's handicap idea, 1975): a costly trait is an honest signal, because only a healthy male can bear it. Offspring inherit the health.
- **Fisherian runaway** (Fisher, 1930; formalised by Lande, 1981): the preference and the trait are inherited together, so once females prefer a trait, sons with it do well, and daughters with the preference have those sons. The two can run away together until survival costs stop them.
- **Sensory bias**: a trait spreads because it exploits a pre-existing quirk of the senses, as in work on túngara frogs (Ryan and colleagues).

Telling these apart is hard because they predict similar patterns. Experiments manipulate the trait, measure offspring survival, and test whether the preference is genetic.

**Measuring selection.** The **Bateman gradient** is the slope of the line relating the number of offspring to the number of mates. The **opportunity for selection** is the variance in reproductive success divided by its squared mean, $I = \sigma^2 / \bar{w}^2$, and in many species is larger in males.

**Beyond male and female choice.** Sperm competition, sexual conflict (where traits that help one sex harm the other) and same-sex competition among females all fall under the field. Critics, such as Joan Roughgarden, argue that the model of choosy females and competitive males is too narrow and that same-sex behaviour and cooperation have been overlooked.

**Where AI meets it.** The links are by analogy, and loose. Sexual selection is a feedback loop where a signal is rewarded because it is rewarded, much as a model optimised against a learned score may drift to extremes that score well but are not actually good ([[goodharts-law]], [[reinforcement]]). Evolutionary algorithms in computing also use selection on a fitness score, and some add a pressure to keep variety. But a computer's fitness function is set by designers, whereas in nature the preference itself evolves, which is the interesting part.

?? What does Fisher's runaway process say?
- Females pick the most nutritious male
- *A preference and the preferred trait are inherited together and can reinforce each other
- Males choose the strongest females
- Traits only spread when they help survival
>> Sons with the trait are favoured, and daughters carry the preference, so both increase until costs stop them.

## 5
**The lek paradox.** If females always choose the best males, genetic variation in quality should wear away, yet choice persists. Kirkpatrick and Ryan (1991) reviewed this puzzle; a common resolution is that new mutations constantly add variation, and that condition depends on many genes. It is not settled how much good-genes benefit females actually gain.

**Replication and measurement.** Many studies of mate choice are small and subject to the usual problems of publication bias. Meta-analyses of good-genes effects find real but modest benefits, and the sizes differ between species. Bateman's original design has been repeated with different findings, which shows why single-study claims about sex roles need caution.

**Sexual selection and speciation.** Mate preferences can split populations when they diverge, and some studies of cichlid fishes in African lakes link colour preferences to the rapid formation of new species ([[speciation]]).

**Humans.** Claims about human mate preferences are contested, mixed with culture, and the evidence comes mostly from small samples of students in rich countries. Researchers differ on how much to read from animal results.

Open: how much preferences themselves evolve and why, whether good-genes benefits are large enough to matter, and how sexual selection compares with natural selection in shaping a species.

?? Why is the lek paradox a puzzle?
- Males never differ
- *Strong female choice should use up the variation that makes choosing worthwhile, yet choice persists
- Females never choose
- Leks only exist in humans
>> If choosing always picks the best, differences should vanish, so something must keep adding variation.

@@ side-effects
say: A drug acts on more than one target, so every benefit comes with possible harms, which is why safety is tested as carefully as effect and tracked after approval.
mixup: A side effect is not always a sign that a drug is badly made, and "natural" does not mean safe. Almost every active substance does more than one thing; the question is whether the benefit outweighs the harm for the person taking it.
real: Thalidomide was sold in the late 1950s as a sedative and as a remedy for morning sickness. It caused thousands of babies in dozens of countries to be born with serious limb and other defects. In the United States, the FDA reviewer Frances Kelsey held back approval over concerns about the data, and the country was largely spared. The disaster led to the 1962 Kefauver-Harris Amendment, which required proof that drugs work as well as are safe, and to new systems for tracking drug reactions in many countries.

## 1
Imagine a master key cut to open one door. It opens that door well. But on a busy day you find it also fits a cupboard, a bike lock and your neighbour's shed. Some of that is harmless. Some is not what you wanted.

A medicine is like that key. It is made to fit one lock in the body, such as a protein that causes pain or raises blood pressure. But the body has many thousands of proteins, and a drug can fit some of the wrong ones too, a little.

Those extra fits are **side effects**. Because they can be small, rare or slow to appear, we need careful tests before a drug is sold, and watching afterwards.

?? Why can a medicine that fixes one problem cause another?
- Because doctors choose the wrong drug on purpose
- *It can also act on other targets in the body besides the one it was made for
- Because medicines are always poisons
- Because the body rejects all drugs
>> A drug's molecule can fit several targets, so effects spread beyond the intended one.

## 2
A **side effect** (or adverse effect) is any unwanted effect of a drug at normal doses. Doctors weigh it against the benefit.

**Why they happen.**

- **Other targets**: the drug binds similar proteins elsewhere ([[drug-action]]).
- **Right target, wrong place**: the target is also in other organs. An anti-inflammatory drug that blocks an enzyme in a swollen joint blocks it in the stomach lining too.
- **Interactions**: two drugs affect the same enzyme or each other's removal.
- **Individual differences**: age, kidney and liver function, and genes change how a person handles a drug.

**How safety is measured.**

1. Laboratory and animal tests flag likely harms.
2. Human trials start with a few people and grow ([[clinical-trial]]). Every unwanted event is recorded.
3. After approval, regulators collect reports from doctors, pharmacists and patients, because rare problems only appear when millions use the drug. This is called pharmacovigilance.

**What it is not.** A side effect on a leaflet is not a prediction that you will get it. Leaflets list anything seen, and the number who really have it can be small. And no side effects in a trial does not mean no risk.

**How to think about it.** Every drug is a trade. The right question is "how big is the benefit, how big and likely is the harm, and for whom?", not "is it safe?".

?? Why do regulators keep collecting reports after a drug is on sale?
- To sell more of it
- *Rare problems only show up when very large numbers of people take it
- Because trials are never done
- To change the name
>> Trials involve thousands of people; some harms occur in only one in tens of thousands.

## 3
**Weighing benefit and harm by hand.** Suppose a drug is tested in 1,000 people on it and 1,000 on a dummy pill for one year.

| | Drug | Dummy |
|---|---|---|
| Strokes | 30 (3.0%) | 40 (4.0%) |
| Serious bleeding | 15 (1.5%) | 5 (0.5%) |

- **Benefit**: stroke risk falls by 1 percentage point. The **number needed to treat** is 1 ÷ 0.01 = 100: treat 100 people for a year to prevent one stroke.
- **Harm**: serious bleeding rises by 1 percentage point. The **number needed to harm** is also 100.

So for every stroke prevented, there is about one extra serious bleed. Whether that is a good trade depends on how bad each event is, and who the patient is: a person with very high stroke risk may gain much more than 1 point.

**The problem of rare effects.** If a side effect did not occur in any of n trial patients, the true rate could still be as high as about 3 in n (the "rule of three"). With 3,000 patients and no cases, the rate could still be up to 1 in 1,000. A harm that affects 1 in 10,000 people may not show up before approval at all, but will affect 100 people among a million users.

**Dose and timing.** Many effects grow with dose, so labels give a range. Some appear within hours, others after years, so long-term follow-up matters.

?? In a trial of 3,000 people, no one has a certain side effect. About what rate can still not be ruled out?
- Zero
- *Up to about 1 in 1,000
- Up to 1 in 10
- Exactly 1 in 3,000 only
>> The rule of three says the upper 95% bound is about 3 divided by the number of patients: 3 ÷ 3,000.

## 4
**Under the hood (specialist).**

**Mechanisms of harm.**

- **Off-target binding**: measured by screening a compound against panels of receptors, enzymes and channels. A drug's selectivity is the ratio of the dose needed to hit the unwanted target to the dose that hits the intended one.
- **hERG channel block**: blocking a potassium channel in the heart can lengthen the heartbeat's QT interval and cause dangerous rhythms. Several drugs, including terfenadine and cisapride, were withdrawn for this, and new compounds are screened for it routinely.
- **Metabolism and interactions**: liver enzymes of the cytochrome P450 family clear many drugs. A second drug that blocks one of them can raise the first to toxic levels.
- **Idiosyncratic reactions**: rare and unpredictable, often immune. Some have genetic markers: carriers of HLA-B*57:01 can react severely to the HIV drug abacavir, so patients are tested first.

**Trial phases.** Phase I tests tolerance in small groups, phase II tests effect and dose, phase III compares with standard care in hundreds to thousands, and phase IV follows use after approval.

**Pharmacovigilance.** Systems such as the UK Yellow Card scheme (started after thalidomide) and the US FAERS collect spontaneous reports. These cannot give rates, because only a fraction of events is reported and nobody knows how many people took the drug. Instead, analysts look for **disproportionality**: whether a drug-event pair appears more often than expected given all the other reports, using measures such as the reporting odds ratio, or Bayesian methods like those developed at the WHO centre in Uppsala (Bate and colleagues, 1998). A signal is a hypothesis, not proof; it then needs checking in patient records or studies. Vioxx (rofecoxib) was withdrawn in 2004 after a trial showed more heart attacks and strokes than a comparison.

**Where AI meets it.** Machine learning predicts off-target binding and toxicity from a molecule's structure, to drop risky candidates early. Tatonetti and colleagues (2012) mined reports to find effects of drug pairs, that neither drug showed alone. Language models ([[language-model]]) read doctors' notes and patient posts to find reports. The limits are real: reports are biased, text mentions are not diagnoses, and a statistical link in reports is not [[causality]].

?? Why can spontaneous reports not give the true rate of a side effect?
- They are always false
- *Only some events are reported, and the number of people taking the drug is unknown
- They list only mild effects
- They are counted twice
>> A rate needs both the events and the number exposed; reports supply neither fully.

## 5
**Proving cause.** Telling a drug effect from the illness, or from other drugs, is difficult. Using large electronic health records and methods from causal inference, researchers try to copy a trial from routine data ([[causal-graphs]]), but unmeasured differences between people who get a drug and those who do not can still mislead.

**Personalising safety.** Pharmacogenomics uses a person's genes to predict reactions, as with abacavir. Most gene-drug links are small or uncertain, and data is mostly from people of European ancestry, so predictions are less reliable for others ([[data-bias]]).

**Balancing speed and safety.** Accelerated approvals let drugs reach patients earlier on weaker evidence, with the promise of follow-up. Whether the follow-up is always completed, and what happens when it shows harm, has been criticised. Vaccines during COVID-19 showed active monitoring at scale, which found rare events such as clotting with some vaccines, within weeks.

**AI and safety.** Models can screen for risk early, but few predictions have been tested in the clinic. A particular worry is that models trained on past reports repeat their gaps. The best use today is to prioritise which signals humans check.

Open: forecasting rare harms before launch, separating drug effects from disease in real-world data, and making safety information understandable to the people taking the medicine.

?? What is a "signal" in pharmacovigilance?
- A proof that a drug causes harm
- *A pattern in reports suggesting a possible drug-effect link that needs checking
- A warning light on a pill bottle
- A kind of side effect
>> Signals generate hypotheses; separate studies are needed to confirm or reject them.

@@ sleep-stages
say: Sleep runs in cycles of light, deep and dreaming stages, and during it the brain restores itself and sorts out what happened during the day.
mixup: Sleep is not the brain switching off. Some stages are quiet, but in dreaming sleep the brain is nearly as active as when awake, and the cycles repeat several times a night rather than going from light to deep once.
real: In 1953 Eugene Aserinsky, a graduate student working with Nathaniel Kleitman at the University of Chicago, noticed that sleeping people's eyes moved rapidly beneath their lids at times, and that their brain waves looked almost like those of someone awake. When they woke people during these periods, most reported vivid dreams. The finding identified rapid eye movement (REM) sleep, and showed sleep was an active, structured state.

## 1
Imagine a night at a big theatre after the show is over. First the audience leaves and the lights dim a little. Then the cleaners come in and the building goes very quiet and still. Then, for a while, the stage crew run through a rehearsal with the lights up, even though nobody is watching. And then it begins again: lights dim, quiet, rehearsal.

Sleep goes round in a similar loop, about every hour and a half. There is a light stage, a deep and slow stage, and a dreaming stage when the brain is busy again. Through the night the loop repeats four or five times.

In each round the brain does different jobs: calming down, repairing, and sorting the day's memories.

?? About how often does the sleep loop repeat in a night?
- Once
- *Four or five times
- Fifty times
- Every five minutes
>> Each cycle lasts roughly 90 minutes, so a night of about 7 to 8 hours has four or five.

## 2
**Sleep** is a regular, reversible state in which you respond little to the world and your brain and body do restoring work. Scientists score it in 30-second slices using brain waves (EEG), eye movements and muscle tone.

**The stages.**

- **N1 (very light)**: you drift off; easy to wake. A few minutes.
- **N2 (light)**: most of the night. Heart rate and temperature fall. Brief bursts of activity called sleep spindles appear.
- **N3 (deep, or slow-wave)**: large, slow brain waves. Hardest to wake from. Most common early in the night.
- **REM (dreaming)**: the brain is active, eyes dart, and most muscles are temporarily paralysed so you do not act out dreams. Longer periods come late in the night ([[dreaming]]).

**What it does.** Deep sleep supports bodily repair and the clearing of the day's tiredness. Both deep sleep and REM appear to help the brain sort memories, keeping some and fading others ([[memory]]). Poor sleep is linked to lower attention, learning and health.

**What it is not.** Sleep is not simply rest: the brain is as busy as awake in REM. And "needing less sleep" is rare; most adults need seven to nine hours.

**How to think about it.** Two clocks set the pattern. Your body clock ([[circadian]]) says when sleep should happen. Tiredness building through the day decides how deep it is. Different brain regions lead in different stages ([[brain-regions]]).

?? In which stage do your muscles go temporarily limp so you do not act out your dreams?
- N1
- N3
- *REM
- N2
>> REM sleep switches off most voluntary muscle movement while the brain is highly active.

## 3
**A night in numbers.** Take a night of 7.5 hours, or 450 minutes. Typical shares of an adult's sleep are about 5% N1, 50% N2, 20% N3 and 25% REM.

| Stage | Share | Minutes |
|---|---|---|
| N1 | 5% | about 22 |
| N2 | 50% | 225 |
| N3 | 20% | 90 |
| REM | 25% | about 112 |

These add up to 450. Five cycles of about 90 minutes also give 450.

**How the cycles change.** Early cycles have much N3 and short REM, perhaps 5 to 10 minutes. Later cycles have little or no N3 and long REM, 30 to 60 minutes. So if you cut your sleep short by waking early, you lose mostly REM; if you go to bed very late, you lose mostly the early deep sleep.

**The brain waves, by frequency.**

| State | Wave | Rate |
|---|---|---|
| Awake, eyes closed | Alpha | about 8 to 13 per second |
| Light sleep | Theta | about 4 to 8 per second |
| Deep sleep | Delta | 0.5 to 4 per second, large |
| REM | Mixed, low and fast | looks like waking |

**How a sleep clinic reads a night.** Electrodes on the scalp, eyes and chin record all night. A technician or program scores each 30-second slice, and the result is plotted as a **hypnogram**, a step chart of stages across the night. In sleep apnoea, breathing stops repeatedly; the clinic counts the pauses per hour. Fewer than 5 is normal, 5 to 15 is mild, 15 to 30 moderate and above 30 severe.

?? If you wake 90 minutes earlier than normal after a 7.5-hour night, which stage do you lose most of?
- N1
- N3
- *REM
- None
>> REM periods are longest in the last cycles of the night.

## 4
**Under the hood (specialist).**

**Two processes.** Alexander Borbély's model (1982) says sleep timing depends on **Process S**, sleep pressure that rises with time awake and falls in sleep, and **Process C**, the circadian rhythm from the body clock. Chemically, S is linked to adenosine building up in the brain, which is why caffeine, which blocks adenosine receptors, keeps you alert.

**What makes the stages.** Sleep-wake switching involves circuits in the brainstem, hypothalamus and thalamus. During N2, the thalamus makes spindles (about 11 to 16 per second); during N3, the cortex makes slow oscillations, with cells in large groups switching between active and silent. In REM, acetylcholine is high, and serotonin and noradrenaline are low.

**Sleep and memory.** The "active systems consolidation" account (Born and colleagues) says that in deep sleep the hippocampus replays recent experience while slow oscillations, spindles and fast hippocampal ripples line up, gradually moving memories to the cortex. A rival account, the synaptic homeostasis hypothesis (Tononi and Cirelli), says sleep mainly scales back the connections strengthened while awake, saving energy and making room for new learning. They are not exclusive, and both have support. Studies often show that sleeping after learning improves recall, but effect sizes differ and some are small.

**Clearing waste.** Xie and colleagues (2013) reported in mice that fluid flow clearing waste from the brain increases in sleep (the "glymphatic" system). Its size and relevance in humans are still debated.

**Where AI meets it.** There are three real links. First, deep-learning models now score sleep from EEG, with accuracy close to that of human experts, who themselves disagree on about one slice in five; this makes large studies cheaper. Second, the idea of replay: the hippocampus replaying experience is the model for **experience replay** in [[reinforcement]] learning ([[experience-replay]]), and complementary learning systems theory (McClelland, McNaughton and O'Reilly, 1995) explained why fast and slow learners should be separate. Third, Tadros and colleagues (2022) showed that an artificial network with a sleep-like phase of spontaneous activity suffered less catastrophic [[forgetting]] when learning new tasks. The mapping is an analogy: networks have no real REM or adenosine, and the brain's replay is far less understood.

?? What does the synaptic homeostasis hypothesis say sleep does?
- Builds new connections everywhere
- *Scales back the connections strengthened while awake, restoring balance
- Switches off all learning
- Deletes all memories
>> It says that waking learning raises connection strength overall, and sleep brings it back down.

## 5
**Why do we sleep?** No single answer is accepted. Proposals include memory, waste clearing, energy saving and keeping brain cells healthy; probably several apply. Sleep exists in animals as different as fruit flies, whales that sleep half a brain at a time, and birds. That suggests an ancient function, but not which.

**Is the memory story solid?** The links between sleep spindles, slow waves and memory are replicated in many labs, but much is correlational. Methods that nudge the slow waves with sound at the right moment (Ngo and colleagues, 2013) improved recall in some studies, with modest and variable effects. The size of the benefit for everyday learning is contested.

**REM and dreams.** What REM is for remains unclear. Dreams occur in other stages too, and the link between REM and emotion processing, popular in the literature, has mixed evidence. How the brain makes the experience of a dream is an open question ([[dreaming]]).

**Modern sleep.** Many people sleep less than they say they need; large studies link short and long sleep with poorer health, but cause and effect are hard to separate, because illness also changes sleep. School start times, shift work and screens are all active research areas with practical policy attached.

**AI and sleep.** Wearables estimate sleep stages from movement and heart rate, with less accuracy than an EEG, especially for distinguishing light from deep sleep. Closed-loop devices that play sound at the right phase of the slow wave are being tested. And sleep-inspired ideas for AI, such as replay, remain mostly small-scale; whether they help large models learn continually is open.

Open: why sleep exists, what REM does, how much sleep helps memory in daily life, and how to measure it at home reliably.

?? What do studies of boosting slow waves with sound show about memory?
- A huge guaranteed improvement
- *Some improvement in recall in some studies, with modest and variable effects
- No brain effect at all
- That sleep is not needed
>> The method is promising but results are small and differ between experiments.

@@ smell-taste
say: Receptors in the nose and tongue detect molecules, and the brain combines the signals into the flavour of food.
mixup: What you call taste is mostly smell. The tongue detects only a handful of basic tastes; the many flavours of food come from smell, carried from the back of the mouth up into the nose.
real: Richard Axel and Linda Buck, working at Columbia University, reported in 1991 that rats have about a thousand different genes for odour receptors, one of the largest gene families known. That showed how a nose can tell a huge number of smells apart. They shared the 2004 Nobel Prize in Physiology or Medicine for it.

## 1
Hold your nose and eat a jelly bean. You taste sweet, and maybe sour, but not "cherry" or "lime". Let go of your nose, and the flavour suddenly appears.

That is because your tongue is a simple instrument, with only a few notes: sweet, sour, salty, bitter and savoury. Your nose is a huge instrument, able to tell apart a vast number of smells. When you chew, smell molecules rise from the back of your mouth into your nose, and the brain blends everything into one feeling: **flavour**.

So when a cold blocks your nose, food seems dull. The tongue still works; the nose is out.

?? Why does food taste dull when your nose is blocked?
- The tongue stops working
- *Most of flavour comes from smell, and the smells cannot reach the nose's receptors
- Food loses its flavour when you are ill
- Your teeth are in the way
>> The tongue gives basic tastes only; the rich flavours come from smell.

## 2
**Taste** (gustation) and **smell** (olfaction) are the body's chemical senses. In both, molecules bind to **receptor** proteins on sensory cells ([[protein-roles]]), which then send signals along nerves ([[living-neuron]]) to the brain.

**Taste.** About 2,000 to 8,000 taste buds, mostly on the tongue, detect five basic tastes:

- **Sweet** (sugars), **umami** (savoury, from amino acids such as glutamate), **bitter** (many plant toxins), **salty** and **sour** (acids).
- Bitter and sweet are detected by protein receptors; salt and sour are mostly sensed by channels that let ions in.

**Smell.** A patch of cells high in the nose has receptors for airborne molecules. Humans have around 400 working types of odour receptor. Each smell activates a different **pattern** of receptors, and the brain reads the pattern.

**Flavour** is the combined picture: taste, smell from the back of the mouth, plus texture, temperature and even the burn of chilli, which is felt on pain nerves.

**Where you meet it.** Losing smell or taste can be a sign of illness, as in COVID-19, and food makers rely on these senses in testing new products.

**What it is not.** There is no "tongue map" with sweet at the tip and bitter at the sides. All areas can sense all tastes.

**How to think about it.** The senses use a code in which many different receptors respond a little to many molecules, and the identity is in the pattern.

?? What does the brain use to identify a smell?
- A single receptor for each smell
- *The pattern of which receptor types are activated
- The loudness of the smell
- Only the shape of the nose
>> Each odour activates its own combination of receptors, so a few hundred types can signal a vast range of smells.

## 3
**A tiny version of the code, by hand.** Suppose a nose had just three receptor types, A, B and C, and three smell molecules activate them like this:

| Molecule | A | B | C |
|---|---|---|---|
| Lemon-like | on | on | off |
| Mint-like | off | on | on |
| Vanilla-like | on | off | on |

No receptor identifies a molecule alone: A is on for both lemon and vanilla. But the pattern does. With three receptors, each either on or off, there are 7 possible non-empty patterns, so up to 7 smells could be told apart, not 3.

**Scaling up.** With 400 receptor types, suppose each smell switches on just 3 of them. The number of different sets is 400 × 399 × 398 ÷ 6 = 10,586,800, more than ten million. Real smells activate more receptors and to different degrees, which allows many more patterns.

**Why a blocked nose dulls food.** In a mouthful, perhaps a handful of tastes reach the tongue, but dozens of smell molecules reach the nose. Take away the nose, and the signal that distinguishes strawberry from tomato is lost.

**Adaptation.** If you stay in a room with a smell, it fades. The nose adjusts, so you notice change rather than constant background.

?? Why can three receptors tell apart more than three smells?
- Each receptor makes new molecules
- *Each smell activates a different combination, and combinations outnumber single receptors
- The brain guesses randomly
- Smells are made of three molecules
>> With 3 on/off receptors there are 7 non-empty patterns, so patterns carry more information than any one receptor.

## 4
**Under the hood (specialist).**

**Taste receptors.** Sweet is detected by a pair of proteins, T1R2 and T1R3; umami by T1R1 and T1R3. Humans have about 25 bitter receptors (T2Rs), each responding to many bitter compounds, which fits the need to detect a wide variety of toxins with few receptors. Sour sensing involves the proton channel OTOP1, and salt sensing at low concentrations involves the epithelial sodium channel. Taste signals go through the brainstem and thalamus to the cortex.

**Olfactory receptors.** These are G-protein-coupled receptors: when an odorant binds, a G protein raises cyclic AMP, which opens ion channels and makes the cell fire. Each olfactory neuron expresses one receptor gene, chosen from the family and then locked. Neurons with the same receptor send their axons to the same few spots, called glomeruli, in the olfactory bulb, so the bulb has a map of receptor activity. From there, signals reach the olfactory cortex and the limbic system, which is why smells evoke memories and emotions so powerfully.

**Two routes.** *Orthonasal* smelling is sniffing in through the nose; *retronasal* smelling carries odours from the mouth to the nose during chewing and swallowing. The retronasal route is the one that builds flavour.

**How many smells can we tell apart?** Bushdid and colleagues (2014) concluded that people can tell apart more than a trillion mixtures, a claim that was challenged: Gerkin and Castro (2015) argued that the method of extrapolation was flawed and that the number could be far lower. The question is open, which shows how hard it is to measure a sense with no simple axes like pitch or colour.

**Theories.** The shape-and-pattern model is standard. A rival "vibration" theory, argued by Luca Turin, says receptors sense a molecule's vibrations; most researchers are unconvinced, though the debate persists.

**Where AI meets it.** Smell has a hard problem that AI is well suited to: there is no simple rule linking a molecule's structure to its smell. In the DREAM Olfaction Challenge (Keller and colleagues, 2017), models predicted how people rated odours from molecular features. Lee and colleagues (2023) trained a graph neural network on molecules ([[graph-data]]) to build a "principal odour map", and its predictions of odour descriptions matched the average of a trained human panel better than a typical single panelist. This is real but narrow: it predicts words that people use for isolated molecules, not the full experience of smell, and it does not explain how receptors produce it.

?? Why does each olfactory neuron's single receptor type matter for the brain's map?
- It makes the neuron larger
- *Neurons with the same receptor converge on shared spots in the bulb, forming a map of receptor activity
- It makes smells taste sweeter
- It removes the need for a brain
>> Because axons from same-receptor neurons meet in glomeruli, the bulb sees a clean pattern per smell.

## 5
**Counting smells.** The disagreement over the trillion-smell claim (Bushdid and colleagues, 2014; Gerkin and Castro, 2015) shows that we lack an agreed way to measure smell. Better ways to describe smells and to link them to receptors would settle it.

**Predicting smell from structure.** The principal odour map of Lee and colleagues (2023) is the best recent attempt. Open questions are how well it works for mixtures, where molecules interact, and for different people, since people have different receptor variants and may smell the same molecule differently. A famous example is coriander, which tastes soapy to some people with a variant of a receptor gene, and the link between a single gene and the experience is weaker than headlines suggest ([[genetic-variation]]).

**Losing the senses.** Many people lost smell during COVID-19. Studies of the cause point to damage to supporting cells in the nose rather than the receptor neurons themselves, and most recover, but some do not. Treatments such as "smell training" help some people; the evidence is limited.

**Machines that smell.** Electronic noses, using sensor arrays and pattern recognition, work in narrow tasks such as spotting spoiled food, but are far behind the nose in range. Combining better sensors with models like the principal odour map is an open engineering challenge.

**Taste and food design.** Reducing salt and sugar without losing flavour is a public health goal. Results from receptor biology, such as bitter blockers and umami boosters, are being used, with mixed success.

Open: how many smells we can discriminate, how the brain decodes receptor patterns, and how to digitise smell as we have for sight and sound.

?? What did Lee and colleagues (2023) build?
- An electronic nose with no software
- *A graph neural network that maps molecules to odour descriptions, matching a trained panel's average well
- A cure for losing smell
- A way to see smells
>> The model predicts how people describe a molecule's smell from its structure.

@@ speciation
say: When groups of one species stay apart and drift in different directions, they may eventually become unable to interbreed, and then they are separate species.
mixup: There is no single moment when one species becomes two, and "species" is not a clean category in nature. Separation happens gradually, and different definitions of species give different answers for the same animals.
real: In the Hudson Valley of New York, the fruit fly Rhagoletis pomonella laid its eggs on hawthorn berries until, in the mid-1800s, some began using introduced apples instead. Today the apple and hawthorn races differ in when they mature and in which fruit they prefer, and they mostly mate on their own fruit, so little gene flow passes between them. Many biologists, following Guy Bush's work from the 1960s, see them as a lineage caught in the act of splitting.

## 1
Imagine a family's recipe for soup that is cooked in two villages after a river flood cuts the road between them. For a while, the soup is the same. But over the years, one village adds more salt, the other uses a different herb. Neither group knows what the other is doing. After a hundred years, the road is rebuilt and each village tastes the other's soup. They are no longer the same dish, and a cook from one cannot easily swap into the other's kitchen.

Species form in a similar way. A group of animals gets split by a mountain, a sea or a river, and the two halves live apart. Each changes in its own direction. If they meet again and can no longer breed together, they have become two **species**.

?? What usually starts the splitting of one species into two?
- A change of name
- *Groups being kept apart so they change separately
- All animals mating at once
- A sudden single mutation in every individual
>> Isolation lets each group accumulate its own changes without mixing.

## 2
**Speciation** is the process by which one species splits into two or more. The most widely used definition of a species is the **biological species concept** of Ernst Mayr (1942): a group of populations that can interbreed and produce fertile offspring, and are reproductively isolated from other such groups.

**Ways it happens.**

- **Allopatric**: a physical barrier splits the population, such as a rising mountain range or an island. This is the most common route.
- **Sympatric**: new species form in the same place, as when groups adopt different food or breeding times, or when plants double their chromosomes.
- **Parapatric**: neighbouring populations along a gradient, with a narrow contact zone.

**What drives the divergence.** Different conditions favour different traits ([[natural-selection]]), and chance changes in small groups push them apart too ([[genetic-drift]]), as do new mutations ([[mutation]]).

**How isolation works.** Before mating: different timing, habitats, songs or scents. After mating: hybrids that do not survive, or that are infertile, like a mule.

**Why it matters.** Conservation needs to know whether two populations are separate species or not, since it affects which one to protect. Pest control does the same for crop pests that look alike but behave differently.

**What it is not.** It is not an individual changing into a new kind; it is populations changing over generations. And it is not always slow: plants can form a new species in one generation.

**How to think about it.** The question "when does one become two?" has no sharp answer because the process is continuous. Biologists draw a line where gene flow becomes too small to hold the groups together.

?? Why is a mule infertile, and what does it show about species?
- Because horses and donkeys are the same species
- *Hybrids between two species may survive but be sterile, one barrier that keeps species separate
- Because mules are too large
- Because donkeys are not mammals
>> Infertile hybrids are a post-mating isolating barrier between horse and donkey.

## 3
**A thought experiment: how two genes make a barrier.** This is the Dobzhansky-Muller model, worked as steps. Start with one population in which every individual has genes *a* and *b* (genotype aabb). Both versions work fine together.

1. The population splits into two, isolated from each other.
2. In population 1, a mutation changes *a* to *A*. It works well with *b*, so it spreads: AAbb.
3. In population 2, a mutation changes *b* to *B*. It works well with *a*, so it spreads: aaBB.
4. Later the groups meet and interbreed. Their hybrids carry *A* and *B* together, for the first time ever.
5. *A* and *B* have never been tested together by selection. If they interfere, the hybrids are weak or sterile (AaBb).

Neither population ever had an unfit individual. The barrier appeared as a by-product of divergence. With each pair of changes adding a possible clash, the number of potential clashes grows faster than the number of differences, which is why reproductive isolation often builds up faster over time.

**A classic experiment.** Diane Dodd (1989) split fruit flies (*Drosophila pseudoobscura*) into lines raised on starch or on maltose food for several generations. Afterwards, when flies from both lines could pick partners, starch-reared flies mated more often with starch-reared partners, and maltose with maltose. Diet had led to partial isolation, in a lab.

**Counting.** If you compared 200 pairings and 70% were between flies from the same line, then 140 were same-line and 60 mixed; with no preference, you would expect 100 and 100.

?? In the two-gene model, why are the hybrids unfit although each parent population was fine?
- Because the hybrids are very young
- *Alleles that arose separately were never tested together, and may clash
- Because mutations are always harmful
- Because both populations were identical
>> Selection tested A with b and a with B, but never A with B.

## 4
**Under the hood (specialist).**

**Species concepts.** The biological concept fails for fossils, for asexual organisms, and for groups that interbreed in some places. Alternatives include the phylogenetic concept (a species is the smallest group sharing an ancestry) and the ecological concept (a species is a group using a distinct niche). Different concepts can give different counts for the same animals, so the number of species in a group partly reflects the definition used.

**Measuring isolation.** Coyne and Orr (1989) compared many pairs of closely related *Drosophila* and found that mating isolation between them increases with genetic distance, and arises faster between species that live in the same area, consistent with selection against hybridising (reinforcement). Orr (1995) and Orr and Turelli (2001) showed with models that incompatibilities should "snowball", growing faster than linearly with time since the split.

**Gene flow and selection.** Whether groups separate in the same place depends on a contest between migration, which blends them, and selection, which pulls them apart. Genome studies find "islands" of divergence, regions where groups differ strongly while the rest of the genome stays similar because gene flow continues. Divergence with gene flow is widespread.

**Hybrids.** Hybrid zones, where two forms meet, show a narrow band where mixed individuals are less fit. Hybridisation is not always a dead end: it can pass useful genes between species (introgression), and occasionally creates a new species. In plants, doubling of chromosome number (polyploidy) can make a new species in a single generation, as with the cord-grass *Spartina anglica*, which arose in England in the 19th century from a hybrid.

**Ring species.** In classic cases, such as *Ensatina* salamanders in California, neighbouring populations around a valley interbreed but the two ends, where the ring closes, do not. How well these fit the textbook story is debated.

**Where AI meets it.** There are three real links. Species identification by images and sound, as in the iNaturalist app, depends on models that also help find cryptic species that look alike. Supervised machine learning has been used to infer population histories, such as splits and migration, from genome data (Schrider and Kern, 2018). And in computing, the NEAT algorithm (Stanley and Miikkulainen, 2002) borrows speciation directly: it groups similar neural networks into species so that a new design competes mainly with its own kind and is protected while it improves ([[reinforcement]]). The analogy is partial, since the "species" in NEAT is defined by a distance measure, not by who can breed.

?? Which finding supports the idea that reproductive isolation can build up in a "snowball"?
- Species never differ in genes
- *Models and data suggesting incompatibilities grow faster than in proportion to time since the split
- Hybrids are always fit
- Mating preferences never change
>> Each new difference can clash with all earlier ones, so potential clashes increase faster than the differences.

## 5
**Speciation in real time.** Lamichhaney and colleagues (2018) reported that on the Galápagos island of Daphne Major, a male Darwin's finch from another island arrived in the early 1980s and bred with a local species. His descendants, "Big Bird" lineage, kept breeding among themselves and, within about two generations, became reproductively separate from the resident species, on the basis of song and body and beak size. It is one of the most direct records of the early steps of a new lineage, though one lineage over a few decades does not show it will persist.

**How common is gene flow?** Genomes have shown that hybridisation between species is more common than once thought, including in our own lineage with Neanderthals and Denisovans. This challenges the picture of species as sealed units, and raises the question of how to define and protect them ([[human-evolution]]).

**Speciation genes.** Researchers have found a few genes that cause hybrid sterility or inviability, but we cannot yet predict from DNA alone whether two groups will be compatible. The molecular details of how divergence creates incompatibility are known for only a handful of cases.

**Sexual selection and ecology.** Does speciation start more often from changes in mate preference (as in cichlid fish of the African lakes, where colour preferences differ) or from adaptation to different habitats? Both occur, and their relative importance is argued ([[sexual-selection]]).

**Conservation.** Counting species depends on the definition: splitting a species into two raises the count and may raise protection for each, while merging may do the opposite. Genetic tools are used, but the line between a species and a distinct population remains a judgement.

Open: how often speciation proceeds with gene flow, which genes make the barriers, how fast new species form and how to define species in a world of gene exchange.

?? What did Lamichhaney and colleagues (2018) report about Daphne Major?
- Finches there never interbreed
- *A new lineage of finches became reproductively separate within about two generations after a hybrid pairing
- All finch species merged
- Finches there stopped singing
>> It is a rare observation of the early stages of speciation in a natural population.

@@ spinal-reflex
say: The spinal cord can produce a quick reaction, such as pulling a hand from a hot pan, before the brain has registered the pain.
mixup: A reflex is not the brain being slow or absent. The brain is told at the same time and takes over afterwards; the spinal cord simply runs a short, fast loop first, and the brain can also tune it.
real: Charles Sherrington, an English physiologist, spent decades from the 1890s studying reflexes in animals whose spinal cords had been cut off from the brain. He showed that the cord coordinates movement on its own, for example that when one leg bends the other straightens. His book The Integrative Action of the Nervous System (1906) set the ground for modern neuroscience, and he shared the 1932 Nobel Prize in Physiology or Medicine with Edgar Adrian.

## 1
Your hand touches a hot pan. Before you have even thought "ouch", your hand is already away. How?

Think of a factory floor with a fire alarm. If the alarm had to go to the head office, wait for a decision and then return, the building could burn. So the floor manager has a standing rule: if the alarm rings, shut the machine at once, and tell head office afterwards.

Your spinal cord is the floor manager. The pain signal runs up the nerve to the spinal cord, which sends the "pull away" order straight to the arm muscles. The signal also continues to the brain, which then feels the pain and works out what happened. That quick loop is a **reflex**.

?? Why do you pull your hand away before you feel the heat?
- The brain is not involved at all
- *The spinal cord sends the move command directly, before the signal reaches conscious awareness in the brain
- You do not have pain nerves
- Your hand decides on its own
>> The reflex loop is short, so the muscles act before the brain has made the feeling.

## 2
A **reflex** is a fast, automatic response to a stimulus, produced by a short nerve circuit. The path is called a **reflex arc**:

1. A **receptor** in skin or muscle detects the stimulus.
2. A **sensory neuron** carries the signal into the spinal cord.
3. Within the cord, often one or more **interneurons** pass it on ([[neural-circuits]]).
4. A **motor neuron** carries the command out to a muscle.
5. The **muscle** (the effector) contracts.

**Two main types.**

- **Stretch reflex**, such as the knee jerk: a tap on the tendon stretches the thigh muscle, and a sensory neuron tells the cord, which tells the same muscle to contract. Only one connection in the cord is needed.
- **Withdrawal reflex**, such as pulling away from heat: involves interneurons, and also makes the opposite limb take weight.

**Where you meet it.** Doctors tap reflexes to check whether nerves and the spinal cord are working, and some robots copy reflex-style control.

**What it is not.** A reflex is not a habit or a skill. It is inbuilt and needs no learning, though the brain can adjust its strength.

**How to think about it.** Reflexes are the simplest form of movement control ([[movement-control]]): fast, local and automatic, with the brain overseeing instead of micromanaging.

?? In the knee-jerk reflex, what stimulates the sensory receptors?
- A pain signal
- *A tap that stretches the thigh muscle
- A decision from the brain
- Cold air
>> The tap on the tendon briefly stretches the muscle, which its stretch sensors detect.

## 3
**Why it is faster, by hand.** Nerve signals travel at different speeds depending on the fibre: large, insulated fibres carry signals at about 70 to 120 metres per second; thin pain fibres carry sharp pain at about 5 to 30 m/s, and slow, dull pain on thin unmyelinated fibres at about 0.5 to 2 m/s.

Take a sharp pain from a fingertip, about 0.7 metres of nerve from the spinal cord at the neck, travelling at 15 m/s:

- To the cord: 0.7 ÷ 15 ≈ 47 ms (milliseconds).
- Across two connections in the cord: about 1 ms each, so roughly 2 to 3 ms.
- Out to the arm muscle along a fast motor nerve of about 0.4 m at 60 m/s: ≈ 7 ms.
- Muscle starts moving a few tens of ms later.

Total before movement begins: roughly 60 to 100 ms.

For the brain to feel and decide: up the cord and brain, perhaps another 1 m of nerve at 15 m/s is about 70 ms, plus processing, plus a trip back down. Conscious reaction takes at least 200 ms, and a simple reaction to a light about 200 to 250 ms. So the reflex is roughly two to three times faster, which is enough to save the skin.

**Reciprocal inhibition.** When a flexor muscle contracts in a reflex, an interneuron tells the opposing extensor muscle to relax, so they do not fight each other. This is why a limb moves smoothly.

**Testing reflexes.** Doctors grade them from 0 (absent) through 2 (normal) to 4 (very brisk, with repeated jerks), and note differences between sides.

?? In the worked example, why is the reflex faster than a conscious reaction?
- The nerves are faster for reflexes
- *The path is shorter and has few connections, so there is no trip to the brain and back
- The muscle is stronger
- Reflexes skip the muscle
>> Skipping the brain removes the longest nerve distances and the processing time.

## 4
**Under the hood (specialist).**

**The stretch reflex.** Muscle spindles inside the muscle sense length and how fast it changes. Their Ia afferent fibres connect directly (monosynaptically) to the motor neurons of the same muscle, and through an inhibitory interneuron to the opposing muscle. A related sensor, the Golgi tendon organ, senses force and protects against overload through inhibition. Doctors can test the electrical version, the H-reflex (named for Paul Hoffmann), to study the circuit.

**Brain control of the reflex.** Reflex strength is not fixed. Signals coming down from the brain raise or lower it, and also through the gamma motor neurons that tune the spindle's sensitivity. After a spinal injury, the loss of these controls often makes reflexes brisker (spasticity).

**Beyond simple reflexes.** The cord also holds circuits called **central pattern generators** that make rhythmic movement, such as walking. Thomas Graham Brown (1911) showed in cats that the cord could produce stepping rhythms without sensory input, and later work on cats and other animals (Grillner and colleagues) developed the idea. In humans their role is more debated, and probably more dependent on the brain, but spinal circuits clearly shape gait.

**Repair.** In people with spinal injuries, electrical stimulation of the cord below the injury has helped some regain movement. Wagner and colleagues (2018) reported people with severe spinal injury walking with support after stimulation at targeted spots plus training. Lorach and colleagues (2023) went further, linking a brain implant to a spinal stimulator so a man with paralysis could control stepping by intention.

**Where AI meets it.** There are two real links. First, in robotics, layered control inspired by reflexes (Brooks's subsumption approach, 1986) puts fast, simple rules at the bottom and slower planning above, so a robot can recoil or balance without waiting to "think" ([[robotics]]). Learned walking controllers for legged robots also often split a fast low-level loop from slower decisions. Second, the brain-spine interface of Lorach and colleagues uses machine learning decoders to turn recorded brain activity into the right pattern of stimulation. The link is a design principle, not a copy: spinal circuits are far more intricate than the simple rules in most robots.

?? What did the brain-spine interface of 2023 do?
- Removed the need for the spinal cord
- *Decoded brain signals and used them to trigger spinal stimulation so a paralysed man could step
- Cured the injury completely
- Replaced reflexes with a computer chip in the leg
>> The implant read the intention to move and sent it past the injury as stimulation to the spinal cord.

## 5
**What reflexes teach us.** Sherrington's idea that the cord integrates signals, not merely relays them, is borne out. Interneurons in the cord now are known to fall into many types that sort sensory input and shape output. Mapping all the cord's cell types and connections, as has been done for the brain with new genetic methods, is a current goal.

**Touch, itch and pain.** Many reflexes are triggered by touch and pain, and researchers are discovering that the cord itself modifies pain signals before they go up (the gate control idea of Melzack and Wall, 1965, now refined). Chronic pain may involve the cord changing its settings, which could offer new places to target treatment.

**Recovering movement.** Stimulation of the cord has restored some movement in several patients, but outcomes vary, studies are small, and long-term benefits at home are unproven. Understanding which circuits are being woken up, and how to make a general method rather than a tailored one, is under study.

**Robots and learned reflexes.** Whether the quick local loops in animals should be built in or learned by AI systems is open. In robots, learned controllers can recover from slips and pushes fast, but they fail in unusual circumstances. Combining the safety of a hard-wired reflex with the flexibility of learning remains a design problem.

Open: the full wiring of spinal circuits, how the brain tunes them, how to repair them after injury, and how to give machines the same mix of fast local control and wise supervision.

?? What did Melzack and Wall's gate control idea (1965) propose?
- Pain travels only to muscles
- *Circuits in the spinal cord can adjust pain signals before they reach the brain
- Reflexes cannot be changed
- Pain is only imagined
>> It suggested the cord acts as a gate, not just a pipe, for pain signals.

@@ stem-cells
say: Stem cells can both renew themselves and turn into many kinds of cell, and specialised cells then carry out one job well.
mixup: Identical genes do not mean identical cells. Nerve, muscle and skin cells all hold the same DNA; they differ because each switches on a different set of genes, and for the most part this choice is held steady as the cell divides.
real: In 2006 Shinya Yamanaka and Kazutoshi Takahashi at Kyoto University reported that adding just four genes to ordinary mouse skin cells could turn them back into cells that behaved like embryonic stem cells. A year later Yamanaka's group did the same for human cells. He shared the 2012 Nobel Prize in Physiology or Medicine with John Gurdon, who in 1962 had shown, by putting a frog gut cell's nucleus into an egg, that specialised cells keep a full set of genes.

## 1
Imagine a lump of clay. At first it can become anything: a bowl, a bird, a brick. As you shape it, it becomes one thing, and it gets harder to change. A potter who keeps some soft clay in a damp cloth can keep making new things later.

Your body works like this. At the start, the cells in a tiny embryo are like soft clay: each can become nearly any kind of cell. As the embryo grows, cells commit and become nerve cells, muscle cells, skin cells and so on. Each one is shaped for one job, like a nerve cell that carries signals along a long thin fibre.

Some soft clay is kept for later. These are **stem cells**, which stay ready to make new cells when the body needs them, in the skin, the gut and the bone marrow.

?? What makes a stem cell different from a nerve cell?
- It has different DNA
- *It can divide and turn into other kinds of cell, while the nerve cell is already specialised
- It is older
- It has no nucleus
>> A stem cell stays flexible and can renew itself; a specialised cell has committed to one job.

## 2
A **stem cell** has two powers: it can **self-renew**, making more stem cells by dividing ([[cell-division]]), and it can **differentiate**, becoming a more specialised cell.

**Degrees of flexibility.**

- **Totipotent**: can make a whole organism, including the support tissues such as the placenta. The fertilised egg and its first few cells.
- **Pluripotent**: can make every cell type of the body. Embryonic stem cells.
- **Multipotent**: can make several related types. Blood stem cells make all blood cell types but not nerve cells.
- **Unipotent**: make one type, as stem cells in the skin do for some cells.

**Why specialised cells differ.** Every cell has the same DNA. A cell's type depends on which genes are switched on ([[gene-regulation]]). A muscle cell makes muscle proteins; a skin cell makes keratin. Once a cell has specialised, it usually stays that way.

**Where you meet it.** Stem cell treatments already help rebuild blood, through bone-marrow transplants, and skin, and laboratories grow tissue samples from stem cells to test drugs. Tissues and organs depend on this supply ([[tissues-organs]]).

**What it is not.** A stem cell is not a miracle cure. Most clinical uses are established for blood and skin; many claims of other cures by clinics are unproven, and some are dangerous.

**How to think about it.** Specialisation is a one-way slide down a landscape, from many possible futures towards one, kept in place by gene switches rather than by changes to the DNA.

?? Why can a muscle cell and a skin cell from the same person have the same DNA but look different?
- They have different DNA
- *They switch on different sets of genes
- One is older
- Cells of the same person are always identical
>> Cell type comes from which genes are active, not from the DNA itself.

## 3
**A worked example: how many red blood cells does the body make?** A healthy adult has about 5 litres of blood. Each microlitre holds about 5 million red blood cells.

- Total: 5,000,000 microlitres × 5 million = 2.5 × 10¹³ cells, or 25 trillion.
- Red blood cells live about 120 days, which is 120 × 24 × 3,600 ≈ 1.04 × 10⁷ seconds.
- To keep the number steady, the body must replace them at 2.5 × 10¹³ ÷ 1.04 × 10⁷ ≈ 2.4 million new cells every second.

That is the work of the stem cells in the bone marrow, which divide and specialise throughout life.

**How a few stem cells make so many.** Stem cells do not make all those cells directly. A stem cell divides into one stem cell (to keep the supply) and one **progenitor**, a partly committed cell. The progenitor divides several times before it settles. If a progenitor divides 10 times, it gives 2¹⁰ = 1,024 cells. So one stem cell division a day for 10 days gives about 10 progenitors and roughly 10,000 new cells. A few stem cells go a long way.

**Switching the future.** Yamanaka's team found that four proteins (Oct4, Sox2, Klf4 and c-Myc) switch on enough of the embryo's gene pattern to reverse a skin cell's commitment. Cells made this way are called **induced pluripotent stem cells (iPS cells)**.

**Making a skin cell.** In a dish, scientists add signals in steps: first push the cells to an early layer, then to a type, much as a recipe goes step by step.

?? If one progenitor cell divides 10 times, with every cell dividing each time, how many cells result?
- 10
- 100
- *1,024
- 1 million
>> Each division doubles the number: 2 to the power of 10 is 1,024.

## 4
**Under the hood (specialist).**

**Waddington's landscape.** Conrad Waddington (1957) pictured development as a ball rolling down a hillside of branching valleys; the valley a cell ends up in is its type. Modern work gives this a mechanism: gene networks with feedback ([[gene-regulation]]) have stable states, so cell types are like stable patterns of gene activity, and master transcription factors push cells into one valley. Pioneer factors can open tightly packed chromatin so other proteins can reach it.

**Keeping the state.** As cells divide, chemical marks on DNA and on histone proteins, and positive feedback loops of transcription factors, copy the pattern of active genes to daughter cells ([[epigenetics]]). Reprogramming has to overcome these barriers, which is why it is slow and inefficient: often only a small fraction of cells convert.

**Methods.**

| Method | What it shows |
|---|---|
| Lineage tracing | A genetic mark is put in a stem cell so all its descendants can be followed |
| Single-cell RNA sequencing | Measures gene activity in thousands of individual cells, ordering them along a "pseudotime" from stem to specialised |
| Transplantation | Tests whether a cell can rebuild a tissue in an animal |
| Organoids | Stem cells grown in 3D into small organ-like structures |

For the roundworm *C. elegans*, Sulston and colleagues mapped the entire lineage: every one of its 959 body cells (in adults) comes from a fixed pattern of divisions. Mammals have no fixed pattern; stem cell fates are more flexible and decided partly by the neighbourhood.

**Limits and risks.** iPS cells can acquire changes in their DNA during culture and may form tumours called teratomas if undifferentiated cells remain in a graft. Stem cell therapies must be purified and checked. A well-known success, reported in 2017, is the treatment of a boy with a skin-blistering disease, in which skin stem cells from his own body were corrected with a gene and grown into skin to cover most of his body (Hirsch and colleagues).

**Where AI meets it.** Single-cell experiments yield huge tables of gene activity, and models are used to analyse them. Schiebinger and colleagues (2019) used a method called optimal transport to trace how cells move from one state to another during reprogramming. Foundation-style models trained on millions of single cells, such as Geneformer (Theodoris and colleagues, 2023), learn patterns of gene activity that can be adapted ([[fine-tuning]]) to predict how a cell responds to a gene change. There is a loose analogy: a general model that is fine-tuned for a task is like a flexible cell that specialises. Biology differs, though: cells actually change their own state, and the models just describe it.

?? Why is reprogramming a specialised cell into an iPS cell inefficient?
- The DNA is missing
- *Chemical marks and feedback loops hold the cell's current gene pattern in place and resist change
- Four genes are too many
- The cells are too small
>> The cell's state is self-maintaining, so only a small share convert.

## 5
**The mechanics of cell identity.** Early views held that specialisation was one-way. Gurdon's frog experiments (1962) and Yamanaka's reprogramming (2006) showed otherwise. Since then, "direct reprogramming" has turned one specialised cell type into another without passing through a stem cell state, such as skin cells into nerve-like cells. Whether such converted cells match real ones closely enough for treatment is still being tested.

**Therapies in practice.** Bone-marrow transplants have been used since the 1950s and 1960s. Stem cell-based treatments for eye, heart and nerve diseases, including treatments for Parkinson's disease using stem cell-derived neurons, are in trials. Results are early. The questions are safety, whether new cells connect properly, and how to avoid the immune system rejecting them.

**Cancer stem cells.** The idea that some tumours are driven by a small group of stem-like cells is supported for some blood and brain cancers, but argued for others, where most tumour cells may be able to regrow it.

**Ageing.** Stem cells may become less active or damaged with age, contributing to ageing of tissues. Whether renewing them can slow ageing is unproven, and the risk of cancer is a concern.

**Ethics and regulation.** Embryonic stem cells raise ethical questions, and views differ between countries and between people; iPS cells avoid using embryos. Unregulated clinics selling stem cell treatments are a safety problem.

**AI and cell fate.** The hope is models that can predict which combination of signals turns one cell type into another, cutting trial and error. Current models describe known data well but are less reliable on cell types or conditions they have not seen ([[generalisation]]).

Open: how to make fully functional, safe tissues from stem cells, how to read cell identity from data, and how to keep stem cells healthy as people age.

?? What did Gurdon's 1962 frog experiment show?
- Frogs have no stem cells
- *A specialised cell's nucleus still contains all the genes needed to make a whole animal
- Cells lose their DNA as they specialise
- Skin cells are immortal
>> A nucleus from a gut cell, placed in an egg, could direct development, so no genes were lost.

@@ succession
say: A bare or damaged area is colonised in stages, first by hardy pioneer species and later by more complex communities, until a fairly stable one forms.
mixup: Succession is not a fixed ladder with a perfect final "climax" that every place always reaches. The stages differ from place to place, chance and disturbance matter, and the end point can itself keep changing.
real: In November 1963 an undersea volcano off Iceland built a new island, Surtsey, from bare lava. Scientists have monitored it ever since. The first flowering plant was found on the shore in 1965, seabirds started nesting in the 1970s, and as gulls settled in the 1980s their droppings enriched the soil and let grassland spread across part of the island. It is one of the best-recorded cases of life colonising new land from nothing.

## 1
Think of an empty plot of land after builders leave. In the first weeks, a few tough weeds appear, the kind that can grow in poor ground. When they die and rot, they make the soil richer. Then taller plants arrive: grasses, then bushes. Birds visit and drop seeds. After many years, young trees grow and shade out the weeds. Eventually you have a wood.

Each group of plants changes the place in a way that helps the next group. The weeds make soil; the bushes make shade.

That slow change from bare ground to a wood is called **succession**. It is how bare rock or a burnt forest turns back into a living place.

?? Why do the first plants on bare ground tend to be tough, simple ones?
- They are the tallest
- *Only plants that can cope with poor, harsh ground can start there, and they improve it for others
- They are planted by people
- They need rich soil
>> Pioneer species tolerate poor conditions and slowly build soil.

## 2
**Ecological succession** is the gradual replacement of one community by another in the same place ([[habitats]]).

**Two kinds.**

- **Primary succession**: starts on ground with no soil, such as new volcanic rock, bare rock left by a retreating glacier, or sand dunes. It is slow, taking centuries.
- **Secondary succession**: follows damage to an existing community, as after a fire, a storm or farming, when soil and seeds are still there. It is faster, often decades.

**The usual stages.**

1. **Pioneers**: lichens, mosses and hardy weeds. They break up rock and add dead material to the soil.
2. **Early colonisers**: grasses and small flowering plants.
3. **Shrubs and young trees**: fast-growing species that need lots of light.
4. **Mature community**: slower-growing, shade-tolerant trees and a more complex web of animals and fungi. This is called a **climax community**, though it may keep changing.

**Why it happens.** Each community changes the place: soil, light, moisture. Species that did well earlier lose out in competition, and later ones take over ([[competition-symbiosis]]).

**Where you meet it.** Land managers use succession to plan the recovery of mines, burnt woodland and abandoned fields, and to decide when to intervene and when to leave nature alone. A mown lawn is held back at an early stage; if you stop mowing, succession restarts.

**What it is not.** It is not evolution, which is change in a species over generations; succession is change in which species live somewhere.

**How to think about it.** Think of each stage as a different community in the same patch. Each is both a result of the previous one and a cause of the next.

?? Which is the best example of secondary succession?
- Plants growing on new volcanic rock
- *A field recovering after a forest fire
- A pond freezing
- A lawn being mown
>> Secondary succession starts where soil and seeds remain after damage.

## 3
**A succession model, by hand.** In 1975 Henry Horn showed that forest succession can be modelled as a chain of probabilities, in which each step a patch either stays in its state or changes to another. Here is a simplified model with three states, grass, shrub and forest.

Each decade:

- Grass stays grass with probability 0.5 and becomes shrub with probability 0.5.
- Shrub stays shrub with 0.5 and becomes forest with 0.5.
- Forest stays forest with probability 1.

Begin with a field that is all grass: (grass, shrub, forest) = (1, 0, 0).

| Decade | Grass | Shrub | Forest |
|---|---|---|---|
| 0 | 1.00 | 0.00 | 0.00 |
| 1 | 0.50 | 0.50 | 0.00 |
| 2 | 0.25 | 0.50 | 0.25 |
| 3 | 0.125 | 0.375 | 0.50 |

Each row comes from the one before: new grass = 0.5 × old grass; new shrub = 0.5 × old grass + 0.5 × old shrub; new forest = 0.5 × old shrub + 1 × old forest. After three decades half of the land is forest. In this model, forest keeps growing until it is the only state ([[markov]]).

**Making it real.** Add a chance that fire or storms send forest back to grass, say 0.05 per decade. Then the mix settles to a steady pattern with some patches in every state, which is closer to what you see: the landscape is a patchwork of stages.

**A real sequence.** In Glacier Bay, Alaska, after the ice retreated, scientists found a sequence over about two centuries: mosses and low plants, then dryas and willow, then alder (which adds nitrogen to the soil), then spruce forest. The stages differ in detail from place to place.

?? In the model, why does the forest share keep rising?
- Because forest changes into shrub
- *Because forest never leaves its state, and other states feed into it
- Because the model is random
- Because grass is permanent
>> Forest has a stay probability of 1, so all other states drain into it over time.

## 4
**Under the hood (specialist).**

**Two old views.** Frederic Clements (1916) saw a community as a kind of organism, moving through predictable stages to a single climax set by climate. Henry Gleason (1926) argued that communities are chance collections of species with similar needs. The modern view is closer to Gleason's: patterns exist, but with lots of local variation and history.

**Mechanisms.** Connell and Slatyer (1977) proposed three ways early species affect later ones:

- **Facilitation**: early species make the place better for later ones (nitrogen-fixing alder enriches soil).
- **Tolerance**: later species do not need the early ones and simply grow slowly and take over.
- **Inhibition**: early species block later ones until they die or are damaged.

All three occur, in different places and at different times. Traits shift along the way: early species tend to produce many small seeds that travel far and grow fast ("r-selected"); later ones produce fewer, larger seeds and compete for light.

**Disturbance.** Connell (1978) proposed the **intermediate disturbance hypothesis**: diversity is highest where disturbance is neither too frequent nor too rare, as rare disturbance lets a few strong competitors dominate, and frequent disturbance allows only pioneers. It has been widely taught but is also criticised: later reviews found that support varies and that the pattern appears in fewer studies than expected.

**Measuring.** Ecologists often use a **chronosequence**: sites of different ages, such as glacier moraines left by different retreats, stand in for time. This assumes all sites started alike and followed the same path, which is not always true, so permanent plots followed for decades are more reliable. Quadrats and transects record what is present ([[sampling-habitats]]).

**Alternative states.** Sometimes a community does not return to its former state, as when grazing keeps shrubland from becoming forest, or when an invasive species blocks recovery. These alternative stable states complicate the idea of a single end point.

**Where AI meets it.** Satellite images of recovering land are labelled by models that estimate canopy height and forest cover (for example, Tolan and colleagues, 2024, produced a global map of tree height), which lets researchers track regrowth across whole regions instead of single plots. The Markov models used by Horn and others are early examples of "predict the next state from this state", the same shape as many sequence models, but much simpler. The link is in method rather than substance: ecological systems have memory and feedback that simple models miss.

?? What does "facilitation" mean in Connell and Slatyer's scheme?
- Early species block later ones
- *Early species improve conditions so later species can establish
- Later species ignore early ones
- Species swap places randomly
>> Alder fixing nitrogen into poor soil is a standard example.

## 5
**Is there a climax?** Few ecologists now think in terms of one fixed end point. Climate, fire, grazing and chance keep communities changing, and long records show that even mature forests shift in composition with climate and storms. The question has practical weight: what should a restored habitat aim for, when the target moves?

**Recovery after major disturbance.** Mount St Helens, after its 1980 eruption, showed that survivors such as buried roots, seeds and animals in hollows (biological legacies) sped recovery in places, and that chance arrivals mattered. Studies there and after other events suggest that early arrival order can shape the final community, so-called priority effects, though their strength varies.

**Restoration and climate.** Restoration by planting versus letting forests regrow naturally gives different results for carbon, diversity and cost. Chazdon and others have reviewed evidence that natural regeneration can be effective and cheap where seed sources are close. Warming adds uncertainty: species that would have arrived next may no longer suit the climate, and "novel ecosystems" appear with new mixes of species.

**Tipping points.** Some systems may flip from one state to another, such as forest to savannah or coral to algae, and may not return when the pressure is removed. How to spot a flip in advance is an active research question.

**AI and monitoring.** Satellite and drone data analysed with AI can now follow succession across a large landscape, at fine scale, and warn of areas not recovering. The challenge is turning images into reliable ecological information: counting species is much harder than counting trees, and models must be checked against fieldwork in each new region ([[generalisation]]).

Open: how predictable succession is, what restoration should aim for as climate shifts, and how to detect tipping points before they are crossed.

?? What is the main problem with using a chronosequence to study succession?
- It requires too many trees
- *It assumes that sites of different ages all started alike and followed the same path, which may not be true
- It can only be used on islands
- It measures only soil
>> Using space for time is convenient, but differences between sites can be mistaken for change through time.
