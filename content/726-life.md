@@ microscopes
say: A microscope makes a tiny thing big enough to see, and what you can see is limited by the wavelength of the light or beam you use, which is why electron beams show far more than visible light.
mixup: Magnification is not the same as seeing more. Past a point, enlarging the image just gives a bigger blur; what counts is resolution, the smallest gap between two points that you can still tell apart.
real: In 1665 Robert Hooke published Micrographia, with drawings made through a microscope. Looking at a thin slice of cork, he saw rows of tiny box-like spaces and called them "cells", after the small rooms of a monastery. He was seeing the empty walls of dead plant tissue, but the name stuck for every living cell. Within a few years Antonie van Leeuwenhoek, using single tiny glass lenses he ground himself, was reporting living creatures in pond water.

## 1
Hold a newspaper photo close to your eye. The picture is really a pattern of tiny dots, too small to notice from a normal distance. A magnifying glass makes the dots big enough to count.

A **microscope** does the same job with much more power. It collects light from something far too small to see, bends it with glass lenses, and spreads it out so that your eye, or a camera, gets a large, clear picture. Suddenly a drop of pond water is full of swimming life, and a slice of onion skin is a neat wall of bricks.

Some things are too small even for that. Most viruses are smaller than the shortest ripples of visible light. For those, scientists use beams of electrons instead of light, which can pick out details thousands of times finer.

?? What does a microscope let you do?
- Make living things grow faster.
- *Spread out light from a tiny object so that its details become big enough to see.
- Make the sample brighter by heating it.
- Remove germs from a sample.
>> Lenses bend the light so that a tiny object forms a much larger image.

## 2
A **microscope** forms an enlarged image of a small object, using lenses (for light) or magnetic coils (for electrons) to bend the rays ([[optics-lenses]]). Its power comes from two different things:

- **Magnification**: how many times bigger the image is.
- **Resolution**: the smallest distance between two points that still look like two points.

Resolution is the one that matters. If two neighbouring structures blur into one, no amount of magnification will separate them.

**Main kinds.**

- **Light microscope**: uses visible light. It can show living cells and bacteria, and it is cheap enough for every school.
- **Fluorescence microscope**: tags a chosen molecule with a dye that glows, so one structure lights up against a dark background.
- **Electron microscope**: uses a beam of electrons. Far finer detail, but the sample must sit in a vacuum, so it is usually dead and specially prepared.

Hospitals use these tools to spot germs in a sample and to read tissue slices for signs of disease. The thing being looked at is usually a [[cells|cell]] or something inside one.

**How to think about it.** Seeing is a question of waves. A wave cannot show detail much smaller than its own wavelength, the way a thick paintbrush cannot draw a thin line. To see smaller things, use shorter waves. Every step in the history of the microscope is a way to use shorter waves, to gather more light, or to make a faint signal stand out from background noise ([[noise-signal]]).

?? A virus is smaller than the wavelength of visible light. Which tool can show its shape?
- A stronger magnifying glass.
- A light microscope with more lenses.
- *An electron microscope, because electron beams have a much shorter wavelength.
- A fluorescence microscope with brighter light.
>> Shorter waves can resolve finer detail, and electrons act as waves far shorter than light, by a factor of thousands.

## 3
**Two numbers by hand.**

*Magnification* multiplies. An objective lens of 40× and an eyepiece of 10× give 40 × 10 = 400×.

*Resolution* follows Abbe's rule (1873) for the smallest distance $d$ that can be separated:

$$d \approx \frac{\lambda}{2\,\text{NA}}$$

Here $\lambda$ is the wavelength of the light and NA, the numerical aperture, says how wide a cone of light the lens collects. A good oil-immersion lens has NA about 1.4.

| Setup | $\lambda$ | NA | $d$ |
|---|---|---|---|
| Low-power dry lens | 550 nm (green) | 0.25 | 550 / 0.5 = 1,100 nm |
| Oil lens, green light | 550 nm | 1.4 | 550 / 2.8 ≈ 196 nm |
| Oil lens, blue light | 450 nm | 1.4 | 450 / 2.8 ≈ 161 nm |

So the best ordinary light microscope separates things about 0.2 micrometres apart. A bacterium (about 1 micrometre) is clear; a virus particle of 100 nanometres is not.

**How much magnification is useful?** The unaided eye separates points about 0.1 mm = 100 µm apart. To see two points 0.2 µm apart, the image must be enlarged by at least 100 / 0.2 = 500 times. Going to 5,000× brings no new detail: that is empty magnification.

**Why electrons help.** Electrons accelerated by 100,000 volts have a wavelength of about 0.0037 nm, far shorter than light. Lens flaws stop real instruments reaching that limit, but they still resolve around 0.1 nm, the size of an atom.

?? An oil lens with NA 1.4 is used with 700 nm red light. About what resolution limit does Abbe's rule give?
- 100 nm
- *250 nm
- 700 nm
- 1,400 nm
>> 700 / (2 × 1.4) = 250 nm; red light is worse than green or blue because its wavelength is longer.

## 4
**Under the hood (specialist).**

*Why there is a limit.* Light passing the object diffracts, and the lens collects only part of the diffracted light. To form a faithful image it must catch at least the first diffraction order. Fine spacing sends that order out at a steep angle, outside the lens's cone, so the detail is lost. This gives Abbe's formula. The point-spread function, the blur a single point makes, is the real object: the image is the true scene convolved with it ([[convolution]]).

*Ways round the limit.*

- **Confocal** microscopy rejects out-of-focus light with a pinhole, giving clean slices through thick samples.
- **Super-resolution**, recognised by the 2014 Nobel Prize in Chemistry (Betzig, Hell, Moerner): STED shrinks the glowing spot with a second beam; PALM and STORM switch single molecules on a few at a time, find each centre precisely, and build a picture from thousands of frames. Resolution reaches tens of nanometres.
- **Cryo-electron microscopy** freezes samples so fast that water forms glass, not ice crystals. Averaging many thousands of noisy particle images reveals protein shapes at near-atomic detail (2017 Nobel Prize: Dubochet, Frank, Henderson).
- **Cryo-electron tomography** images thin frozen cells from many angles to rebuild them in 3D.

*Limits.* Dye labels can disturb what they tag; light damages living cells (phototoxicity); electron beams damage samples, so doses must be low and images are very noisy; preparation can create artefacts that look like structure.

**Where AI meets it.** Microscopy produces huge image sets, and [[convolution|convolutional networks]] now do much of the reading. U-Net (Ronneberger, Fischer and Brox, 2015) was designed for [[segmentation]] of cells in microscope images and became a standard design. Cellpose (Stringer and colleagues, 2021) segments many cell types without retraining. Networks trained to remove noise (the CARE approach, Weigert and colleagues, 2018) let researchers image with less light, sparing living samples. In cryo-EM, software now picks particles and sorts them by shape using learned models. The connection to medicine is direct: pathology slides are read by similar networks ([[medical-imaging]]). One caution: a network trained to "clean up" an image can invent plausible detail, so results need checking against real controls.

?? Why do super-resolution methods such as PALM and STORM turn single molecules on a few at a time?
- To make the sample brighter overall.
- *So that each glowing spot is isolated and its centre can be located precisely, then thousands of such locations are combined.
- To avoid using a microscope lens.
- To heat the sample evenly.
>> The centre of one isolated blur can be found far more accurately than the blur's width, and many such centres build the image.

## 5
**The frontier (researcher).**

**Seeing living things in 3D.** Light-sheet microscopes (for example Keller and colleagues, 2008, on zebrafish embryos) illuminate one thin plane at a time, so whole embryos can be followed through their first day of development with little damage. Expansion microscopy (Chen, Tillberg and Boyden, 2015) takes the opposite approach: it swells the tissue itself in a gel, so ordinary microscopes see finer detail.

**Seeing inside intact cells.** Cryo-electron tomography of cells, with learned particle-finding, is beginning to map where each protein machine sits in its natural setting, not just in a purified tube. This turns microscopy from a picture of shapes into a map of molecules.

**Machine learning as a lens.** Christiansen and colleagues (2018) trained a network to predict fluorescent labels from unlabelled transmitted-light images, so that several structures could be "stained" without dyes. Whether such predictions can be trusted for unusual samples, such as diseased cells that look different from the training set, is an open question. Generative models raise a related worry: images that look sharp but contain invented detail.

**Open problems.** Imaging fast processes in live cells without harming them; labels small enough not to disturb their target; and agreed ways to measure when a learned reconstruction is faithful to the sample.

?? What problem do Christiansen and colleagues' 2018 label-prediction networks aim to solve?
- Making electron microscopes cheaper.
- *Showing labelled structures in cells without adding dyes that can disturb them.
- Replacing microscopes with cameras.
- Counting cells by hand.
>> A network can learn to predict where structures sit from an unlabelled image, though its guesses must be checked.

@@ molecular-clock
say: DNA changes build up over time at a roughly steady pace, so counting the differences between two species gives an estimate of how long ago they shared an ancestor.
mixup: The clock does not tick at one fixed rate for all life. Rates differ between species and genes, so a molecular clock must be calibrated against something independent, usually fossils, and it gives a range, not a single date.
real: In 2000 Bette Korber and colleagues used a molecular clock on many HIV-1 sequences collected over time. Their estimate placed the common ancestor of the main group of HIV-1 around 1931, with a range of roughly 1915 to 1941, which showed that the virus had been spreading unseen for decades before AIDS was recognised in 1981. Later work with older preserved samples and sequences pointed to the early 20th century in Kinshasa as the place and time it began to spread widely.

## 1
Picture two copies of the same long book, copied by hand, one copy sent to each of two scribes in distant towns. Every year, each scribe makes a few small slips: a letter wrong here, a word changed there. The slips are random, but they pile up at a fairly steady rate.

A hundred years later, you lay the two books side by side and count the differences. If there are 50, they have been drifting apart for a good while. If there are 5,000, much longer. Knowing roughly how many slips happen per year, you can work out how long ago the two books were copies of one original.

A **molecular clock** reads DNA this way. Living things copy their DNA, copying makes rare mistakes, and those changes pile up. Two species with many differences split long ago; two with few split recently.

?? In the scribes picture, what tells you how long ago the books were the same?
- The size of the books.
- *How many differences have built up, compared with how fast new slips appear each year.
- The colour of the ink.
- The names of the towns.
>> More differences mean more time, once you know the rate of slips.

## 2
A **molecular clock** estimates the time since two lineages split from the number of DNA (or protein) differences between them. It rests on three facts:

1. Copying DNA occasionally changes a letter: a [[mutation]].
2. Many of those changes are neutral, neither helping nor harming, and spread by chance (the neutral theory of Motoo Kimura, 1968). For neutral changes, the rate at which differences become fixed in a species is close to the mutation rate itself, regardless of population size.
3. So differences should accumulate at a rate roughly steady per year, like a slow ticking.

The idea came from Emile Zuckerkandl and Linus Pauling in the early 1960s, who noticed that haemoglobin proteins of different animals differed in proportion to the time since the animals' ancestors split.

**What it is used for.** Dating the branch points on a family tree of species ([[phylogeny]]), using [[genomics|genome]] data. It tells you when the spread of a virus began, when humans and chimpanzees separated, and when the main animal groups appeared.

**What it is not.** It is not a precise stopwatch. It needs a calibration, a branch whose age is known from other evidence, and it gives an age with a confidence range.

**How to think about it.** The clock converts a count into a date through a rate. Nearly all the difficulty lies in the rate: how steady is it, and how do you know its value? The calibration, usually a fossil with a known age, ties the count to real years.

?? What must you know, besides the number of DNA differences, to date a split?
- The colour of the species.
- *The rate at which differences accumulate, usually calibrated from a known date such as a dated fossil.
- The number of species alive today.
- How big the animals are.
>> Differences divided by the rate gives time, so the rate has to come from somewhere independent.

## 3
**Dating the human and chimpanzee split, by hand.**

Suppose we align the DNA of a human and a chimpanzee and find that 1.2% of the letters differ. Both lineages have been mutating since the split, so the differences come from two branches, each of length $T$ years:

$$d = 2 r T \quad\Rightarrow\quad T = \frac{d}{2r}$$

Take an illustrative rate $r = 1 \times 10^{-9}$ changes per letter per year, per lineage:

$$T = \frac{0.012}{2 \times 10^{-9}} = 6 \times 10^{6} \text{ years}$$

That is about 6 million years, close to the range from fossils and other studies, which is about 6 to 8 million.

**Calibrating from a fossil.** Say a fossil shows two groups split 30 million years ago, and their DNA differs by 6%. Then $r = d/(2T) = 0.06 / (2 \times 30 \times 10^6) = 1 \times 10^{-9}$ per year per lineage. Use that rate for another pair of species whose own differences you can count.

**Why the answer is a range.** The result depends strongly on the rate. If a different rate of $0.5 \times 10^{-9}$ is used, the same data give 12 million years, twice as old. This is the real argument in the field: rates measured directly in families (dozens of new mutations in each child's genome) are about half those calibrated by fossils, so dates differ by a factor of about two for deep splits (Scally and Durbin, 2012).

**Saturation.** Over very long times, the same letter can change twice, or change back, so counting differences undercounts changes. Corrections for this are built into the methods.

?? If two lineages differ by 3% and the rate is 1 × 10⁻⁹ per lineage per year, how long ago did they split?
- 3 million years
- *15 million years
- 30 million years
- 60 million years
>> T = d / 2r = 0.03 / (2 × 10⁻⁹) = 15 million years.

## 4
**Under the hood (specialist).**

*Strict versus relaxed clocks.* A strict clock assumes one rate everywhere. Real data often reject this: small, fast-breeding animals tend to mutate faster per year, partly because they have more generations per year. Relaxed clock models let each branch have its own rate, drawn from a distribution (Drummond and colleagues, 2006, implemented in the BEAST software). The tree, the dates and the rates are estimated together by Bayesian methods, with fossil calibrations given as prior distributions: a fossil gives a minimum age for a group but rarely a maximum ([[bayes]], [[monte-carlo]]).

*Tip dating.* For fast-evolving viruses, samples are collected at known dates. The tips of the tree then carry their own ages, and the rate can be measured straight from the data: plot the distance of each sample from the root against its sampling date, and the slope is the rate. For SARS-CoV-2 this is roughly one change per thousand letters per year, fast enough to date outbreaks within weeks.

*Sources of error.* Rate variation across lineages and genes; selection, which speeds up or slows down change at non-neutral sites; saturation at deep times; poor fossil dates; and gene transfer between species (common in bacteria), which breaks the idea of a single tree.

**Where AI meets it.** The link is mostly through methods, not through neural networks. Bayesian sampling over trees ([[inference]]) is the same toolbox used for probabilistic machine learning, and the clock's central problem, estimating a hidden quantity from noisy counts, is a classic inference task. More directly, protein-structure predictors such as AlphaFold use alignments of related proteins from many species, because pairs of positions that change together across evolution hint at which parts touch in 3D ([[protein-folding]]). That evolutionary signal is the same record the clock reads, used for a different purpose. Learned models of protein sequences, trained on the diversity of life, also rely on it. The analogy has limits: these systems do not date anything; they borrow evolution's record of what changes and what must stay fixed.

?? Why can tip dating measure a virus's mutation rate directly from the data?
- Viruses never mutate.
- *Samples come with known collection dates, so differences from the root can be plotted against time and the slope gives the rate.
- Fossils of viruses are common.
- The rate is the same for every virus.
>> With samples from different dates, the number of changes per year can be read off without any fossils.

## 5
**The frontier (researcher).**

**The two-clock problem.** Estimates of the human mutation rate from sequencing parents and children (about 1.2 × 10⁻⁸ per letter per generation) are lower than the rate implied by fossil calibration, so divergence dates for apes and humans move by millions of years depending on which is used. Reconciling them needs better knowledge of how mutation rates change with parent age, generation time and species history.

**Deep time.** Dating the origin of animals and the deep branches of life is still contested. Dos Reis and colleagues (2015) showed that even with large amounts of data, the uncertainty in dates of ancient splits stays wide because the fossil constraints themselves are loose; more DNA does not shrink it below that limit.

**Pathogen dating.** Korber and colleagues (2000) placed the common ancestor of the main group of HIV-1 around 1931, with a range of about 1915 to 1941. Worobey and colleagues (2008), adding an old preserved sample from 1960 alongside one from 1959, put the origin of the main group around 1908, with a wide range. Such work shows how clocks, historical samples and records combine.

**Open problems.** Models that explain why clock rates change across species; handling gene exchange between lineages; extracting dates from ancient DNA; and better ways to turn fossils into honest priors. Whether machine-learning methods can estimate dates faster or more accurately than Bayesian trees, particularly for vast pathogen data sets, is under active study.

?? Why does adding more DNA data not make the dates of very ancient splits precise, according to dos Reis and colleagues (2015)?
- DNA cannot be read from old samples.
- *Fossil calibrations are loose, so a limit on precision remains whatever the amount of DNA.
- Mutations stopped long ago.
- All species have identical DNA.
>> The precision of the dates is capped by the uncertainty of the fossil evidence used to calibrate them.

@@ movement-control
say: The brain plans a movement, sends commands down the spinal cord, and keeps correcting the action using feedback from the body, which is how you can grasp a cup without crushing or dropping it.
mixup: Movement is not a single command played out like a recording. Delays in the nerves are long enough that the brain must predict the result of a command and then correct it as feedback arrives.
real: In 1971, at 19, Ian Waterman lost his sense of touch and of body position from the neck down after an illness that began like gastric flu, though his muscles still worked. He could not feel where his limbs were, and doctors thought he would never walk. Over years he learned to move again by watching his body and planning each action with full concentration, a case described by the neurologist Jonathan Cole. His story shows that smooth movement depends on a steady flow of feedback, not just on commands.

## 1
Try this: close your eyes, hold out a hand, and touch your nose with one finger. You can do it, even though you cannot see your hand. You know where your finger is, and you steer it.

Now think of picking up a cup. Your brain picks the cup out with your eyes, plans the reach, and sends commands to your muscles. As your hand moves, your skin, joints and muscles report back: how far, how fast, how tight is the grip? If the cup is heavier than expected, you grip harder at once. If it begins to slip, you squeeze before you have time to think.

So movement is a loop. The brain plans and sends commands, the body reports back, and the brain adjusts, again and again, many times each second. That is **movement control**.

?? Why can you pick up a cup without crushing it?
- Your muscles know the cup's weight in advance.
- *Feedback from your skin and muscles keeps adjusting the grip while you move.
- You grip as hard as possible and hope.
- The spinal cord does it alone without the brain.
>> Sensing and adjusting happen constantly, so your grip is tuned to the object.

## 2
**Movement control** is how the nervous system turns an intention into a muscle action and keeps it accurate.

**The chain of command.**

- **Planning**: areas at the front of the brain and the parts that handle touch and space, working together with the wider [[brain-regions]], decide what to do and how.
- **Motor cortex**: sends commands to the muscles. Different parts of it map to different parts of the body, with large areas for the hands and face.
- **Brainstem and spinal cord**: relay the commands and run built-in routines such as walking rhythms ([[brainstem-cerebellum]], [[spinal-reflex]]).
- **Cerebellum and basal ganglia**: tune timing and smoothness, and help select and learn actions.
- **Feedback**: sensors in muscles, tendons, joints and skin report position, stretch and force back to the spinal cord and brain.

All of this runs through [[neural-circuits]]: chains of neurons from cortex to muscle fibre.

**Why it matters.** After a stroke, damage to part of this chain leads to weakness or clumsiness, and rehabilitation tries to retrain the remaining circuits ([[plasticity-recovery]]). Artificial limbs and robots face the same task: act, sense, correct ([[robotics]]).

**How to think about it.** Control engineers call this a feedback system ([[feedback-loops]]). But feedback alone is too slow: the signals take tens of milliseconds to travel to the brain and back. So the brain also keeps an internal model that predicts what a command will do, and uses feedback to correct the prediction.

?? Why is feedback alone not enough for fast movements?
- Muscles never send signals.
- *Nerve signals take time to travel, so the brain also predicts the results of its commands.
- Feedback is only used when asleep.
- The spinal cord blocks feedback.
>> The delay means the brain must act on predictions and use feedback to correct them.

## 3
**How tight must the grip be?** Hold a cup of mass 0.3 kg between thumb and finger. Friction stops it slipping when the friction force at the two contact points at least equals the weight.

$$2 \mu F \ge m g \quad\Rightarrow\quad F \ge \frac{m g}{2\mu}$$

With friction coefficient $\mu = 0.6$ (dry skin on a ceramic cup, illustrative):

$$F \ge \frac{0.3 \times 9.8}{2 \times 0.6} \approx 2.5 \text{ N}$$

Now a wet cup with $\mu = 0.3$: $F \ge 4.9$ N. The slippier the cup, the harder you must squeeze, and you do this automatically.

**What people actually do.** Johansson and Westling (1984) had people lift an object whose surface was changed between smooth silk and rough sandpaper. Within a few lifts, grip force adjusted to the surface, always staying a safety margin above the minimum needed. When the object began to slip, grip force rose within about 70 milliseconds, faster than a conscious reaction.

**Speed of the loops.**

| Loop | Delay |
|---|---|
| Spinal stretch reflex | about 30 ms |
| Longer reflex through the brain | about 50 to 100 ms |
| Voluntary reaction to something seen | about 200 ms or more |

A thrown ball covers a lot of distance in 200 ms, which is why catching depends on prediction.

?? Using F = mg / (2μ), what happens to the minimum grip force if the cup gets twice as slippery (μ halves)?
- It halves.
- It stays the same.
- *It doubles.
- It becomes zero.
>> Force is inversely proportional to the friction coefficient, so halving μ doubles the force needed.

## 4
**Under the hood (specialist).**

*Optimal feedback control.* Todorov and Jordan (2002) proposed that the brain does not plan a single fixed path. It picks a control law that turns the current state estimate into commands, and it corrects only the errors that matter for the goal. This explains why people vary a lot in unimportant details of a movement but are precise in what matters for the task.

*Forward models and state estimation.* The brain keeps a forward model: given the command it just sent, what will the arm do and feel? Comparing the prediction with actual feedback gives an estimate of the arm's state that is better than either alone. This is the structure of a Kalman filter ([[kalman]]), and experiments suggest the brain combines prediction and sensation roughly in that statistically sensible way (Wolpert, Ghahramani and Jordan, 1995). A related idea explains why you cannot tickle yourself: the predicted touch of your own movement is subtracted from the felt touch.

*Population coding.* No single motor neuron says "move left". Georgopoulos and colleagues (1986) showed that each neuron in monkey motor cortex fires most for one direction, but broadly, and the movement direction can be read from a weighted sum over many neurons, the population vector.

*Motor learning.* The cerebellum adapts to prisms or force fields by adjusting forward models; the basal ganglia help to learn which actions pay off, through dopamine signals ([[dopamine-reward]]).

**Where AI meets it.** Brain-computer interfaces decode intended movement from electrodes in motor cortex and drive a cursor or a robotic arm. Hochberg and colleagues (2012) showed that two people paralysed by stroke could reach and grasp with a robotic arm controlled by neurons in this way. Early decoders were Kalman filters; newer ones use neural networks that cope better with drifting signals. In robotics, reinforcement learning ([[mdp]], [[td-learning]]) now trains legged robots and robot hands, and "act, predict, correct" is the same loop. The analogy is loose in one respect: today's learned robot controllers need vast practice in simulation, while a child learns to grasp from far less.

?? In the Kalman-filter view of movement, what is combined?
- Two copies of the same command.
- *A prediction of the body's state from the command, and the sensory feedback that actually arrives.
- Information from the left and right ears.
- Muscle fibres and tendons.
>> Weighing prediction against feedback by how reliable each is gives a better estimate than either alone.

## 5
**The frontier (researcher).**

**Is there a plan, or a flow?** Churchland, Shenoy and colleagues (2012) found that during reaching, the activity of motor cortex neurons as a group follows rotating patterns, like a dynamical system running from a prepared starting state, not a simple readout of arm direction. This view treats the cortex as a machine that generates movement, which challenges the older view of cells coding for single movement features.

**Restoring movement.** Willett and colleagues (2021) decoded imagined handwriting from the motor cortex of a man with paralysis, turning attempted letters into text at about 90 characters per minute. Others have reconstructed attempted speech. Bridging brain and spinal cord with implants, as in work by Courtine and colleagues, has restored walking to some people with spinal injury. All depend on the idea that motor intentions remain readable even after the body cannot act.

**Open problems.** How the cerebellum, basal ganglia and cortex divide the work; how motor skill is stored for decades; why decoders drift as electrodes and tissue change and how to avoid re-training every day; how to give artificial limbs a real sense of touch (stimulating sensory cortex has produced useful but imperfect feeling); and whether learned robot controllers can approach the flexibility of human hands. The question of how much of movement is plan and how much is feedback is still being worked out.

?? What did Churchland, Shenoy and colleagues (2012) report about motor cortex activity during reaching?
- Each neuron simply fires for one fixed direction and nothing else.
- *The population's activity follows rotating patterns, like a dynamical system, not just a direct readout of movement direction.
- Motor cortex is silent during reaching.
- Activity is the same for every movement.
>> Their finding suggested the cortex generates movement through population dynamics.

@@ neural-circuits
say: Small groups of neurons wired together form circuits, and a few connections are enough to turn a sensor signal into a useful action, such as a muscle movement.
mixup: A circuit is not a single "thinking cell" and not a computer wire. What it does comes from the pattern of excitatory and inhibitory connections, not from any one neuron, and the same circuit can behave differently depending on chemicals that tune it.
real: In 1986 John White, Sydney Brenner and colleagues published the complete wiring diagram of the nematode worm Caenorhabditis elegans, made by slicing a worm into thousands of ultra-thin sections and following every neuron through electron microscope pictures. The hermaphrodite has 302 neurons and several thousand connections. It was the first full connectome of an animal, and it is still used to ask how a fixed wiring diagram produces a worm's behaviour.

## 1
Touch a hot pan and your hand jumps back before you have time to think "ouch". A very short chain of nerve cells is responsible. One cell senses the heat. It passes the signal to a cell in your spinal cord. That cell passes it to a cell that tells your arm muscle to contract. Three cells, one useful job.

Add a small twist: while the arm muscle is told to contract, another cell tells the opposite muscle to relax. Without that second connection, the two muscles would fight each other.

A **neural circuit** is a group of connected neurons like this, doing a job together. Large brains are made of enormous numbers of such circuits, linked in layers. The simple ones, in a worm or a fly, can be mapped cell by cell.

?? What is a neural circuit?
- A single very large neuron.
- *A group of connected neurons that together do a particular job.
- A cable carrying electricity to the brain.
- A part of a muscle.
>> Circuits are small teams of neurons whose connections give them a function.

## 2
A **neural circuit** is a set of [[neuron|neurons]] connected by [[synapse|synapses]], so that signals entering at one end are transformed on the way to the other. Each neuron receives many inputs, adds them up, and fires or stays quiet ([[living-neuron]], [[action-potential]]).

The two kinds of connection matter most:

- **Excitatory**: pushes the next cell towards firing.
- **Inhibitory**: pushes it away from firing.

**Common circuit patterns.**

- **Feedforward chain**: A to B to C, as in the pan reflex.
- **Feedback loop**: C also feeds back to A, to hold a signal or to keep it in check.
- **Lateral inhibition**: neighbouring cells suppress each other, so the strongest wins. This sharpens edges in the eye.
- **Rhythm generators**: small circuits that fire in cycles, driving breathing, walking or swimming without needing a signal for each step.

**Where you meet it.** A reflex is a circuit of three or four cells ([[spinal-reflex]]). Balance and breathing run on loops in the lower brain ([[brainstem-cerebellum]]). Movement, emotion and perception all arise from many circuits linked together ([[movement-control]], [[brain-regions]]).

**How to think about it.** Think of circuits as the "functions" of the nervous system: small, reusable units whose behaviour is set by the wiring. The brain's complexity comes from connecting vast numbers of them, and from changing the strength of connections with experience ([[plasticity]]).

?? What does lateral inhibition do?
- It makes all neurons fire the same amount.
- *Neighbouring cells suppress each other, so the strongest signal stands out and edges look sharper.
- It slows down every signal.
- It copies a signal to the muscles.
>> Competition between neighbours increases contrast.

## 3
**A circuit as a tiny logic machine (McCulloch and Pitts, 1943).** Let each neuron add its excitatory inputs, subtract inhibitory ones, and fire (output 1) if the total reaches its threshold.

*AND gate*: two excitatory inputs, each worth 1, threshold 2.

| Input A | Input B | Sum | Fires? |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 1 | 2 | 1 |

The cell fires only when both inputs are active, like a detector that needs two clues.

*NOT*: a cell that fires on its own (a constant input of 1) with one inhibitory input worth -1, threshold 1. When the inhibitory input is 0, the sum is 1 and the cell fires; when the input is 1, the sum is 0 and it stays quiet.

**A withdrawal circuit.** A heat sensor (S) excites an interneuron (I), which excites flexor motor cell (F) and also excites an inhibitory cell (X) that quiets the extensor motor cell (E). Result: flexor contracts and extensor relaxes. No brain involvement, because the circuit is wholly in the spinal cord, which is why the response takes about a tenth of a second.

**Why such simple gates matter.** McCulloch and Pitts showed that networks of such threshold units can compute any logical function. Real neurons are far more complicated, but the lesson holds: wiring gives computation.

?? A cell fires when its input sum reaches 2. Two excitatory inputs each worth 1 are active, and one inhibitory input worth -1 is also active. Does it fire?
- Yes, the sum is 2.
- *No, the sum is 1, below the threshold.
- Yes, the sum is 3.
- It depends only on the inhibitory input.
>> 1 + 1 - 1 = 1, which is under the threshold of 2.

## 4
**Under the hood (specialist).**

*Connectomes.* Electron microscopy of whole brains now maps every cell. The fruit-fly adult brain was wired out in this way by the FlyWire project (Dorkenwald and colleagues, 2024), with about 140,000 neurons and tens of millions of synapses. Such maps show which circuits exist but not their strengths, chemistry or dynamics. The worm connectome has been known since 1986, yet its behaviour is still not fully predicted from it.

*Same wiring, many behaviours.* In the crab stomatogastric ganglion, about 30 neurons drive the rhythmic grinding of food. Eve Marder and colleagues showed that neuromodulators, chemicals that reach the whole circuit, can reconfigure its rhythm without changing the wiring. They also showed (Prinz, Bucher and Marder, 2004) that very different combinations of cell and synapse properties produce nearly identical rhythms. This is called degeneracy: many solutions to one job.

*Models.* A neuron can be modelled from a single leaky integrator up to compartment models with thousands of parts. A common simple form is the leaky integrate-and-fire neuron:

$$\tau \frac{dV}{dt} = -(V - V_{\text{rest}}) + R\,I(t)$$

with a spike and reset when $V$ crosses a threshold.

**Where AI meets it.** The McCulloch-Pitts unit is the ancestor of the artificial neuron, and the [[perceptron]] and [[network|neural networks]] are built from units that add weighted inputs and apply a threshold or smooth curve ([[activation]]). Lateral inhibition has direct echoes in normalisation layers and attention-style competition. But the analogy is loose in important ways: artificial networks usually have no spikes, no sign-restricted connections, no neuromodulators, and are trained by [[backprop|backpropagation]], which has no known exact counterpart in real circuits. The relationship works better as inspiration than as a model. The other direction is more concrete: neuroscientists now use artificial networks as hypotheses for how a circuit, such as in vision, might perform a task, and compare the units to recorded cells.

?? What did Marder's group's work on crab circuits show about wiring?
- Wiring alone fixes behaviour exactly.
- *The same wiring can produce different rhythms under neuromodulators, and different parameters can produce the same rhythm.
- Circuits never change.
- Rhythm needs a brain.
>> A circuit diagram is not enough to predict behaviour, because chemistry and cell properties shape it too.

## 5
**The frontier (researcher).**

**From map to meaning.** Having a full connectome has not yet given a full explanation. Randi and colleagues (2023) recorded activity across the worm's nervous system and found that signals spread through it in ways that the anatomical wiring only partly predicts, pointing to the role of chemical signalling beyond synapses. The connectome is a starting point, not an answer.

**Bigger maps.** The adult fly connectome (2024) and a cubic millimetre of mouse visual cortex (the MICrONS project, 2025) now exist, each with vast numbers of synapses. Ways to combine wiring with activity from the same animal are being developed.

**Circuits and computation.** Researchers ask what computation a circuit performs: for example, how a ring of cells in the fly brain holds the fly's heading direction (Seelig and Jayaraman, 2015; Kim and colleagues, 2017), a structure close to the ring attractor networks that theorists had proposed. Such cases connect wiring to function more tightly than almost any in larger brains.

**Open problems.** How much of a circuit's behaviour is set by wiring and how much by chemistry; how circuits keep working for decades while their parts are replaced; how learning changes them; whether artificial networks that match animal behaviour use similar circuits; and how circuit ideas scale up to the human brain, which has about 86 billion neurons, far beyond mapping with current methods.

?? What did the fly head-direction studies show about circuits?
- Fly brains have no circuits.
- *A ring of neurons holds the animal's heading, close to a theoretical ring-attractor network.
- Flies navigate by chance.
- Circuits only work when asleep.
>> Here the wiring and the computation were matched in a real brain.

@@ neural-coding-rates
say: A neuron can carry information in how often it fires, in the exact timing of its pulses, or in both, and which one matters most depends on the brain area and the task.
mixup: Spikes are not like a computer's ones and zeros carrying a fixed code. The same neuron can be read in different ways, and the brain does not necessarily use the code that is easiest for an experimenter to measure.
real: In 1926 Edgar Adrian and Yngve Zotterman recorded from a single nerve fibre attached to a frog's muscle, while hanging weights on the muscle. Heavier weights made the fibre fire more often, though each pulse stayed the same size. This was the first clear evidence that the nervous system signals strength by the rate of pulses, not by their size. Adrian won the Nobel Prize in 1932, partly for such work.

## 1
Imagine a lighthouse that can only flash. It cannot get brighter or dimmer. How can it tell ships how big a storm is? Easy: flash more often in a big storm, less often in a small one.

A nerve cell is like that. Each pulse, called a spike, has the same size every time. Press lightly on your skin and the touch cell fires a few spikes per second. Press hard and it fires many more. Count the spikes and you know how hard the press was. This is a **rate code**.

But there is another way to use a flashing lamp. A lighthouse could send Morse code: the exact gaps between flashes carry the message. If neurons do this, the **timing** of each spike matters, not just the count.

The brain seems to use both, in different places.

?? How does a neuron signal that a touch is stronger?
- Each spike becomes taller.
- *It fires more spikes per second.
- It changes colour.
- It fires once and stays on.
>> Spike size stays fixed, so strength is carried by how often the spikes come.

## 2
A neuron's output is a sequence of spikes: brief, equal-sized electrical pulses ([[action-potential]]). A **neural code** is the rule that links that sequence to the information it carries ([[information]]).

**Main kinds of code.**

- **Rate code**: the information is the number of spikes in a time window, such as 20 spikes per second.
- **Temporal code**: the information is in precise spike times, such as the delay after a stimulus, or the gaps between spikes.
- **Population code**: the information is spread over many neurons, each giving a rough answer, and the group together gives a sharp one.

**Where each shows up.**

- Touch and muscle stretch sensors: mostly rate.
- The ear: cells lock their spikes to the phase of a sound wave, which is a timing code, and in birds and mammals the brain compares arrival times between the two ears, differences of mere microseconds, to find where a sound comes from.
- The eye: the first spike's delay after a flash can carry information about the stimulus.
- Motor cortex: groups of neurons together signal movement direction ([[movement-control]]).

**Why it matters.** Brain-computer interfaces read these codes to turn thought into action, and knowing which code to read decides how well they work.

**How to think about it.** A rate needs time to measure, because you must count spikes in a window. A fast response needs timing, or many neurons counted at once. So the code used depends on how fast the animal needs to react and how much noise there is ([[noise-signal]]). Noise matters because real neurons are not perfectly regular.

?? Why can a population code be faster than a rate code from a single neuron?
- Because spikes in a population are taller.
- *Counting spikes from many neurons at once gives a good estimate in a short time.
- Because one neuron cannot fire.
- Because populations ignore noise.
>> Many neurons give many spikes in the same short window, so there is enough to count.

## 3
**Reading a rate code by hand.** Adrian and Zotterman's kind of result, with illustrative numbers:

| Weight on muscle | Spikes per second |
|---|---|
| 0.5 g | 8 |
| 1 g | 14 |
| 2 g | 25 |
| 4 g | 41 |

Heavier weight gives faster firing, so a listener who counts spikes can tell the weight.

**How well can a rate be read?** Spike counts are noisy. Count spikes in a window of 0.5 seconds from a neuron firing at 20 per second: the average count is 10, and the count varies from trial to trial about as a Poisson process, whose spread (standard deviation) is the square root of the mean, $\sqrt{10} \approx 3.2$.

Now a stimulus that raises the rate to 24 per second gives an average count of 12. The two counts, 10 and 12, differ by 2, which is less than the spread of 3.2, so one trial from a single neuron cannot reliably tell them apart.

Two ways to do better:

- **Count longer.** In 2 seconds the means are 40 and 48, spread about 6.3 to 6.9: a gap of 8 is now over one spread. But the animal cannot wait that long.
- **Use many neurons.** Average 100 neurons with independent noise, and the spread of the average shrinks by a factor of $\sqrt{100} = 10$. In real brains, noise is partly shared between neurons, so the gain is smaller.

**A timing code by hand.** A sound reaches the left ear 0.0004 s (400 microseconds) before the right ear. Cells that respond only when spikes from both ears arrive together can be "tuned" to that delay, and a row of such cells, each tuned to a different delay, reports where the sound came from (the Jeffress model, 1948, supported in barn owls by Carr and Konishi in 1990).

?? A neuron averages 16 spikes in a window. By the Poisson rule, about how large is the trial-to-trial spread?
- 16
- 8
- *4
- 2
>> The spread is the square root of the mean: √16 = 4.

## 4
**Under the hood (specialist).**

*Measuring variability.* The Fano factor, variance of count divided by mean count, is near 1 for Poisson-like firing, and is often found to be between 1 and 1.5 in cortex. Spike trains are therefore noisy relative to a perfectly regular clock.

*Measuring information.* Applying information theory to spikes: compare the entropy of spike patterns across all stimuli with the entropy for repeated identical stimuli, and the difference is information. In the fly's motion-sensitive H1 neuron, Strong and colleagues (1998) found that using spike timing at a resolution of a few milliseconds carried substantially more information than counting spikes in a window, evidence that timing can matter.

*Decoding.* Given the spike counts of many neurons, a decoder estimates the stimulus. Common choices: population vector, maximum likelihood, and Bayesian decoders ([[bayes]], [[inference]]). Georgopoulos and colleagues (1986) used weighted sums of motor neurons to predict a monkey's reaching direction.

*Debate.* A rate code is hard to distinguish from a timing code, because any code with exact timing can be partly read as a rate. Experiments therefore ask whether shifting spike times by a few milliseconds, without changing the count, harms behaviour or the information measured.

**Where AI meets it.** The output value of a standard artificial neuron ([[activation]]) is best compared to a firing rate: it is a single number, and the whole network works with rates, not spikes. This is a simplification the field chose, not a finding. Spiking neural networks keep spikes and timing, and neuromorphic chips such as IBM's TrueNorth (2014) and Intel's Loihi were built to run them, using little power because they compute only when spikes occur. They are harder to train, because a spike is all-or-nothing and has no smooth gradient for [[backprop]], so researchers use approximations called surrogate gradients. Brain-computer interfaces, too, decode neuron firing into intended movement with filters and neural networks ([[kalman]]). The honest summary: AI has largely used rates, and whether timing gives a real efficiency advantage at scale is still being tested.

?? Why are spiking networks harder to train than standard networks?
- They have too few neurons.
- *A spike is all-or-nothing, so the usual smooth gradient for backpropagation is missing and must be approximated.
- They cannot hold numbers.
- They need no data.
>> The step from silent to firing is not smooth, which breaks plain gradient calculation.

## 5
**The frontier (researcher).**

**Timing at scale.** Shadlen and Newsome (1998) argued that the noisy, irregular firing of cortical neurons makes a precise timing code unlikely there and that a rate code across many neurons is more plausible. Others, from fly to primate, have found timing to carry extra information in specific areas, and Gollisch and Meister (2008) showed that in the retina the delay of the first spikes carries information about image contrast that rates would miss. The two views are best seen as different regions using different strategies, and the right choice is still contested.

**Population geometry.** Recent work asks less about single-neuron codes and more about the shape of population activity: what low-dimensional patterns neurons trace together as an animal does a task, and what a downstream area can read from them. Codes are then described by geometry, not by which spike feature matters.

**Reading brains.** Willett and colleagues (2021) decoded attempted handwriting from motor cortex, and Metzger and colleagues (2023) decoded attempted speech from cortical surface recordings, both at useful speeds. These are practical successes for rate-like and population codes, with machine learning doing the decoding.

**Open problems.** What codes are used in deeper cortex, where activity is hard to link to a stimulus; whether spike timing carries useful information that rate-based artificial networks lack; how noise is exploited and not just tolerated; and how to build energy-efficient chips that use timing as brains seem to.

?? What did Gollisch and Meister (2008) report about the retina?
- Retinal cells never fire.
- *The delay of the first spikes after a flash carries information about the image that firing rates miss.
- Only rate codes exist in the eye.
- Light has no effect on spike times.
>> In the retina, early spike timing can be a fast and informative code.

@@ neural-development
say: The developing brain makes far more neurons and connections than it keeps, and electrical activity and experience help decide which connections are strengthened and which fade away.
mixup: Genes do not contain a wiring diagram for the brain, and the brain is not "blank" at birth either. Genes lay down the rough plan and the rules, and activity and experience refine the details.
real: In the 1960s David Hubel and Torsten Wiesel closed one eye of newborn kittens and found that, after a few weeks, nearly all the cells in the visual cortex responded only to the open eye, and the closed eye stayed functionally blind even though the eye itself was healthy. The same closure in an adult cat did little. The finding showed that experience shapes the wiring during a sensitive period, and it changed how doctors treat childhood eye problems such as a lazy eye. They shared the 1981 Nobel Prize.

## 1
Think of a gardener who plants a thousand seeds in a plot that can only hold a hundred plants. Everything sprouts. Then the gardener weeds: plants that get sun and water thrive, and the rest are pulled out.

The young brain grows like that. Before birth, it makes many more nerve cells than it will keep, and in the first years of life it builds many more connections than an adult has. Then the weeding begins. Connections that are used, because the cells at both ends are active together, are made stronger. Those that are rarely used fade away.

This is why early experience matters. A baby who sees patterns, hears speech and moves freely is giving the brain the activity it needs to keep the right connections. The brain wires itself, using both a plan from the genes and a lot of practice.

?? Why does the young brain build more connections than it keeps?
- Because of a mistake in the plan.
- *Overproduction followed by pruning lets experience choose the connections that are useful.
- Because it needs extra weight.
- Because adults need fewer neurons.
>> Starting with too many and keeping the active ones lets the brain tune itself to its world.

## 2
**Neural development** is the process by which the nervous system forms and wires itself. It happens in broad stages:

1. **Birth of neurons**: dividing precursor cells, a kind of [[stem-cells|stem cell]], produce neurons, mostly before birth.
2. **Migration**: new neurons travel to their final place.
3. **Growth of connections**: each neuron sends out an axon that follows chemical signals to find its target region.
4. **Synapse formation**: contacts form in great numbers ([[synapse]]).
5. **Pruning and refinement**: about half the neurons die, and many synapses are removed, depending on activity.
6. **Myelination**: fatty insulation wraps axons, speeding signals, continuing into the twenties.

These steps build the [[neural-circuits]] of the brain.

**Why it matters.** Many childhood conditions, such as some forms of autism and epilepsy, are linked to differences in how circuits form. Sensitive periods, such as those for vision and language, are windows when experience has an especially strong effect ([[critical-periods]]). Later, a damaged brain can rewire to some degree by reusing similar mechanisms ([[plasticity-recovery]], [[plasticity]]).

**What it is not.** It is not a fixed blueprint run like a program. Genes provide chemical signposts and rules for connection, and then activity carries out the fine-tuning. Nor does it end at birth: wiring changes through childhood and adolescence.

**How to think about it.** Development works by "overproduce, then select", much like evolution works on a population, but inside one brain. Spontaneous waves of activity before any sense is working already begin the tuning.

?? What decides which synapses are kept in a developing brain?
- Their colour.
- *Mostly whether the connected cells are active together, so that useful ones are strengthened.
- A strict plan in the genes alone.
- Random chance only.
>> Activity and experience select connections within a plan set up by genes.

## 3
**Cells compete for survival.** From the 1930s to the 1950s, Viktor Hamburger and Rita Levi-Montalcini studied chick embryos. If they removed a limb bud, many more motor neurons died; if they added an extra limb, fewer died. The target releases a limited supply of survival chemicals, so neurons that connect to the target and receive them survive, and the rest die. The first such chemical to be identified was nerve growth factor, found by Levi-Montalcini and Stanley Cohen, which acts on sensory and sympathetic neurons. About half the neurons made are lost in this way.

**A Hebbian rule by hand.** "Cells that fire together wire together" (Hebb 1949; the catchphrase is Carla Shatz's, 1992). A cell receives two inputs with weights $w_1 = 0.6$ and $w_2 = 0.4$. The cell fires whenever input 1 is active. Rule: each time an input and the cell are active together, add 0.2 to its weight; then rescale so the weights add to 1 (a limited supply of "synaptic resource").

Four trials of (input 1, input 2): (1,0), (1,1), (1,0), (0,1).

- Input 1 is active with the cell on trials 1, 2, 3: $+0.6$ gives 1.2.
- Input 2 is active with the cell only on trial 2: $+0.2$ gives 0.6.
- Rescale: $w_1 = 1.2/1.8 = 0.67$, $w_2 = 0.6/1.8 = 0.33$.

A second round of the same four trials gives $w_1 = 1.27$ and $w_2 = 0.53$, rescaled to 0.70 and 0.30. Input 1 wins more and more, because it predicts the cell's firing better. This is how competition can sharpen connections.

**Counting synapses.** Huttenlocher's counts of human cortex (1979 onwards) showed synapse density rising rapidly in infancy, peaking in early childhood, and then falling over many years into adolescence. The exact peak differs by area.

?? In the Hebbian example, why does input 2 lose out?
- It is weaker to begin with, and that cannot change.
- *It is active with the cell less often, so it gains less and, after rescaling, loses share.
- It is never active.
- The cell ignores inputs.
>> Inputs that predict the cell's firing gain more, and the shared total limit makes the others fall.

## 4
**Under the hood (specialist).**

*Guidance.* Growing axons end in a "growth cone" that senses chemical cues: attractants and repellents such as netrins, slits, semaphorins and ephrins. Ephrin gradients across the retina and its target help map neighbouring points in the eye to neighbouring points in the brain (Sperry's chemoaffinity idea, which grew out of his frog experiments of the 1940s and was stated in 1963, and which later work confirmed in outline).

*Activity-dependent refinement.* Before the eye can see, waves of spontaneous activity sweep across the retina. Cells that fire together at the same moment tend to be neighbours, so the waves teach the brain the layout (Shatz and colleagues; Wong, 1999). Blocking the waves in animals blurs the maps.

*Mechanisms of strengthening and loss.* Synapses are strengthened by long-term potentiation and weakened by depression, depending on the timing of spikes at both ends ([[synaptic-plasticity]]). Glial cells called microglia help remove weak synapses (Schafer and colleagues, 2012). Inhibitory circuits maturing in a region can end a sensitive period.

*The genomic bottleneck.* The human genome has about 3 billion letters, while the brain has on the order of $10^{14}$ synapses, so the genome cannot list every connection. Zador (2019) argued that it must instead encode compact rules for wiring.

**Where AI meets it.** Three loose connections. First, artificial networks also start over-sized and are then pruned: magnitude pruning removes small weights, and the lottery-ticket idea of Frankle and Carbin (2019) found that small sub-networks inside a large one can train as well as the whole. The analogy is loose: pruning in AI is done after training for efficiency, not as a means of learning. Second, Achille, Rovere and Soatto (2019) found that deep networks show "critical learning periods": if deprived of good data early in training, they never fully recover, which resembles the kitten result at a high level. Third, Zador's bottleneck argument is cited in discussions about whether brains are born with strong built-in structure and whether AI should do the same. Dropout ([[dropout]]) randomly removes units during training but has no developmental meaning.

?? What was the main point of Zador's (2019) "genomic bottleneck" argument?
- The genome stores every synapse's strength.
- *The genome is far too small to list every connection, so it must encode compact wiring rules.
- Brains have no genes.
- Learning is impossible.
>> About 3 billion letters cannot specify around 100 trillion synapses one by one.

## 5
**The frontier (researcher).**

**Is a sensitive period fixed?** The classic picture says wiring closes for good after a window. Recent work shows it can sometimes be reopened: removing certain molecular "brakes" on the extracellular matrix, or lowering inhibition, restored plasticity in adult animals in some experiments. Whether such treatments can safely help human conditions, such as amblyopia (lazy eye), is under study.

**Early adversity.** The Bucharest Early Intervention Project (Nelson, Fox, Zeanah and colleagues) followed children raised in institutions in Romania, some moved to foster families. Those moved earlier, particularly before about two years of age, had better outcomes in many measures, though not all differences disappeared. The findings are studied for what they say about sensitive periods, but ethics and other factors limit conclusions about exact windows.

**Origins of disorders.** Genetic studies link autism and schizophrenia risk genes to the formation and pruning of synapses. Sekar and colleagues (2016) connected schizophrenia risk with variants in a gene (C4) involved in the immune tagging of synapses for removal. Whether this is a main cause or one of many contributing factors is still debated.

**Brain organoids.** Grown from stem cells, small clumps of developing cortex let researchers watch early stages of wiring in human cells, with limits because they lack real inputs and are not full brains.

**Open problems.** How rules in the genome give rise to such precise wiring; how activity and chemistry combine; whether the lessons of development can improve learning machines, which currently do not grow.

?? What did Sekar and colleagues (2016) link to schizophrenia risk?
- A shortage of sleep.
- *Variation in a gene (C4) involved in tagging synapses for removal by the immune system's cells.
- The size of the skull.
- A single wiring map.
>> Their work tied excess synapse pruning to genetic risk, though the picture is not complete.

@@ neuro-methods
say: Scientists record brain activity with electrodes, with EEG on the scalp and with scans such as fMRI, and each method trades fine detail in space or time for being safer and easier.
mixup: A bright patch on a brain scan does not mean "this area does the task" and it is not a photograph of thinking. fMRI shows a slow blood-flow signal that follows neural activity, and what the colours mean depends heavily on the statistics used.
real: In 1924 the German psychiatrist Hans Berger recorded electrical activity from a human head for the first time, using a patient who had a gap in the skull, and later wires on the scalp of intact heads. He waited until 1929 to publish, because he doubted himself. He saw a regular wave of about ten beats a second when a person relaxed with eyes closed, which vanished when they opened their eyes or did mental arithmetic. Colleagues at first doubted the signal was from the brain, until Adrian and Matthews confirmed it in 1934.

## 1
Suppose you want to know what happens inside a football stadium, but you cannot go in. You could stand outside with a microphone. You would hear the crowd roar when a goal is scored, but not who scored. You could count the cars arriving, which tells you the stadium is busy, but only after some minutes. You could climb onto the roof and drop a tiny microphone beside one seat, and hear one fan clearly, but only that fan.

Brain scientists face the same problem, and have the same three kinds of tool.

- **Electrodes** placed in or on the brain listen to a few nerve cells very closely.
- **EEG** uses sensors on the scalp to hear the combined roar of millions of cells, very quickly, but without knowing exactly where it came from.
- **fMRI** uses a big magnet to watch where blood flow rises, which shows busy areas in some detail, but several seconds late.

No tool gives everything at once, so researchers choose by the question.

?? Why do scientists use more than one method to study the brain?
- Each method gives the same answer.
- *Each shows different things: fine detail, fast timing or safe use on people, but never all three.
- Scans are always wrong.
- Only one method works on humans.
>> Every method trades precision in space against precision in time and ease of use.

## 2
**Recording the brain** means measuring activity from neurons directly or indirectly. The main families:

- **Single and multi-electrode recordings**: thin wires or silicon probes placed in tissue, which pick up the spikes of individual cells ([[action-potential]]). Highly detailed; used in animals and, in special cases, in patients having brain surgery.
- **EEG** (electroencephalography): electrodes on the scalp pick up the summed electrical activity of many neurons. Safe, cheap and very quick, with millisecond timing, but blurry in space: signals are smeared by the skull and it is hard to tell where they start.
- **MEG**: sensors detect the tiny magnetic fields produced by the same activity.
- **fMRI** (functional magnetic resonance imaging): detects changes in blood oxygen, which follow neural activity with a delay. Good detail in space (a few millimetres) but slow in time (seconds).
- **PET**: tracks a radioactive tracer in the blood.
- **TMS**: not a recording but a stimulation, a magnetic pulse that briefly disturbs an area, to test whether it is needed for a task.

**Where you meet them.** Doctors use EEG to study epilepsy and sleep, and fMRI to plan surgery so that language areas are spared. Researchers use scans to see which areas are busy during a task ([[brain-imaging]]).

**How to think about it.** Brain signals are faint and mixed with other signals, such as muscle twitches and heartbeat, so every method is a fight against noise ([[noise-signal]]). The key choice is the trade-off: close-up recordings are rich but invasive, while non-invasive ones are safe but blurred.

?? Which method is best for following very fast changes, in milliseconds, in a healthy volunteer?
- fMRI
- *EEG
- PET
- A brain biopsy
>> EEG measures electrical activity directly, with millisecond timing, and needs only sensors on the scalp.

## 3
**Averaging out the noise (EEG).** When a person sees a flash, the brain's response may be only 5 microvolts, hidden in background brain activity of about 20 microvolts. One trial is useless. But the response happens at the same moment after each flash, while the background is random. Average many trials time-locked to the flash. Signal stays at 5; random noise falls by $\sqrt{N}$.

| Trials averaged, N | Noise left | Signal-to-noise ratio |
|---|---|---|
| 1 | 20 µV | 5 / 20 = 0.25 |
| 4 | 10 µV | 0.5 |
| 25 | 4 µV | 1.25 |
| 100 | 2 µV | 2.5 |

To double clarity you need four times as many trials. The averaged result is called an event-related potential.

**The slow blood signal (fMRI).** After a brief burst of neural activity, blood flow rises, peaking about 5 seconds later and returning to normal after 15 to 20 seconds. This delayed bump is the haemodynamic response. Two events 2 seconds apart produce overlapping bumps that must be separated by statistics. fMRI therefore sees "where" better than "when".

**A scan is not one measurement.** A scan has tens of thousands of tiny cubes (voxels), each tested for a link to the task. Test 50,000 voxels at the usual 5% error level and, by chance alone, about $0.05 \times 50{,}000 = 2{,}500$ appear active. This is why corrections for many comparisons are required. In 2009 a team (Bennett and colleagues) showed the point in a joking way: they scanned a dead salmon shown pictures and found "active" voxels, until the correction was applied.

?? If one trial has a signal-to-noise ratio of 0.25, how many trials must be averaged to reach 1.0?
- 4
- 8
- *16
- 100
>> Ratio grows with the square root of N, so a fourfold gain needs 4² = 16 trials.

## 4
**Under the hood (specialist).**

*What EEG sees.* Mostly the synchronised postsynaptic currents of tens of thousands of aligned pyramidal cells in the cortex. Rhythms are named by frequency: delta (about 1 to 4 Hz, deep sleep), theta (4 to 8), alpha (8 to 12, relaxed with eyes closed), beta (13 to 30) and gamma (above 30). Finding the source from scalp readings is the inverse problem, which has no single solution (Helmholtz, 1853), so extra assumptions are required.

*What fMRI sees.* Active neurons use oxygen, and blood supply overshoots, so the blood becomes richer in oxygenated haemoglobin, which has different magnetic properties from deoxygenated blood. The BOLD signal (Ogawa and colleagues, 1990) tracks this. It follows local field activity more than single spikes, and its link to neural firing is indirect and can vary between areas and people.

*Invasive tools.* Neuropixels probes (Jun and colleagues, 2017) record hundreds of neurons at once. Surface grids on the brain (ECoG) give better signals than EEG and are used in patients with epilepsy. Calcium imaging and optical methods in animals show activity in thousands of cells in a living brain.

*Pitfalls.* Circular analysis (choosing voxels by their link to the result, then reporting that link) inflates findings (Vul and colleagues; Kriegeskorte and colleagues, 2009). Eklund, Nichols and Knutsson (2016) found that common software for cluster-wise inference could give far more false positives than its stated 5% in some settings. Marek and colleagues (2022) showed that linking brain scans to behaviour across people needs samples in the thousands to be reproducible.

**Where AI meets it.** Machine learning is now routine in decoding. Tang and colleagues (2023) trained a model on hours of fMRI from a person listening to stories, and produced rough text of the gist of what they heard or imagined. Takagi and Nishimoto (2023) used a [[diffusion]] image model to reconstruct pictures that people viewed from their fMRI. AI also cleans EEG of eye-blink and muscle artefacts, and helps detect seizures. The connection is real but limited: such decoders must be trained on each person, and rely on the model's own priors, so output partly reflects the generative model and not only the brain. Statistical thinking about signal and noise ([[bayes]], [[inference]]) is common ground between the fields.

?? Why is it hard to work out exactly where in the brain an EEG signal began?
- EEG electrodes are too heavy.
- *Many different arrangements of sources can produce the same scalp pattern, so the inverse problem has no unique answer.
- The skull amplifies the signal.
- The brain makes no electrical signals.
>> Different internal sources can give identical readings at the scalp, so extra assumptions are needed.

## 5
**The frontier (researcher).**

**Reproducibility.** Marek and colleagues (2022) analysed thousands of scans and found that typical effects linking brain structure or function to behaviour were small, so the small studies that dominated the field were often underpowered. Large shared datasets, pre-registration and open analysis code are becoming standard, and many older findings are being re-tested.

**Reading minds, with limits.** Tang and colleagues (2023) reported that their language decoder worked only on a person who had cooperated in training it, and could be defeated by thinking of something else. This matters for privacy debates about "neural data", now covered by new laws in some places.

**Better sensors.** Wearable MEG using optically pumped magnetometers lets people move while scanned. Ultra-high-field fMRI reaches the scale of cortical layers. Functional ultrasound can image blood flow in small animals and some patients through a skull window.

**Combining methods.** Merging EEG's timing with fMRI's detail is a long-standing aim, but the link between the two signals is imperfect, and models must be built for each.

**Open problems.** What the BOLD signal reveals about neural computation; how to separate causes from correlations in recordings, which is why stimulation and lesion studies are still needed; and whether signals from the surface can ever substitute for recordings of single cells.

?? What did Tang and colleagues (2023) find about their fMRI language decoder?
- It worked on anyone without training.
- *It needed training on the person's own data and could be thwarted if the person thought of something else.
- It read exact words every time.
- It only worked in sleep.
>> The decoder captured gist, not exact words, and depended on cooperation, which bears on privacy.

@@ neurotransmitters
say: Neurotransmitters such as glutamate and GABA are chemical messengers that excite or calm the next cell, and each works by fitting its own receptors, like keys fitting locks.
mixup: A neurotransmitter is not "good" or "bad" in itself, and it does not have one fixed meaning. What a chemical does depends on the receptor it fits, so the same chemical can excite one cell and calm another.
real: In 1921 Otto Loewi, a pharmacologist in Graz, did a famous experiment on two frog hearts. He stimulated the nerve that slows one heart, took the fluid around it, and poured that fluid onto a second heart. The second heart slowed too, so something chemical had been released by the nerve. He called it Vagusstoff, and it turned out to be acetylcholine. For this and related work he shared the 1936 Nobel Prize with Henry Dale. Loewi later said the idea had come in a dream, which he wrote down and then had to dream again.

## 1
Two houses stand with a narrow gap between them. A person in one house wants to send a message to the person in the other. They cannot pass a wire across the gap, so they throw a note across. The note lands, and the person next door reacts.

Nerve cells meet at tiny gaps, called synapses. The first cell cannot send its electrical pulse across. Instead, it releases small packets of chemicals into the gap. These are **neurotransmitters**. They float across in a thousandth of a second and fit into special pockets, called receptors, on the next cell.

Different chemicals send different messages. One kind, glutamate, tells the next cell "fire!". Another, GABA, tells it "stay quiet". The message comes from the chemical and from the lock it fits.

?? How does one nerve cell pass a signal to the next across a gap?
- The pulse jumps across as a spark.
- *It releases chemical messengers that fit receptors on the next cell.
- The two cells merge.
- It sends the signal through the blood.
>> The electrical signal is turned into a chemical one at the gap, then back into an electrical one.

## 2
A **neurotransmitter** is a chemical released by one neuron at a [[synapse]] that changes the activity of the next cell by binding to receptors ([[living-neuron]]).

**The sequence.**

1. A spike arrives at the end of the sending neuron ([[action-potential]]).
2. Calcium enters, and packets (vesicles) of transmitter fuse with the membrane and release it into the gap.
3. The transmitter binds to receptors on the receiving cell.
4. Receptors open channels (or start chemical chains inside the cell), changing the cell's voltage.
5. The transmitter is cleared: it is broken down, or taken back into the sending cell or nearby cells.

**Main ones.**

- **Glutamate**: the main excitatory transmitter in the brain.
- **GABA**: the main inhibitory transmitter in the brain.
- **Acetylcholine**: signals from nerves to muscle, and helps attention and memory.
- **Dopamine**: involved in movement and in reward and motivation ([[dopamine-reward]]).
- **Serotonin** and **noradrenaline**: regulate mood, arousal and alertness.

**Why it matters.** Many medicines work here. Drugs for anxiety, depression and Parkinson's disease change transmitter levels or the receptors they act on ([[drug-action]]). Different drugs of abuse also act on these systems.

**How to think about it.** Think of two layers: the *messenger* (the chemical) and the *meaning*, set by the receptor on the receiving cell. Excitation and inhibition are the two basic outcomes, and the balance between them shapes how stable a [[neural-circuits|circuit]] is. Too little inhibition, for instance, can lead to seizures. Hormones are related chemical signals, but travel through the blood to distant targets ([[hormones-behaviour]]).

?? Why can the same chemical excite one cell and calm another?
- The chemical changes colour.
- *The effect depends on the receptor type on the receiving cell.
- Cells choose randomly.
- Only the sender decides.
>> The receptor sets what happens when the chemical binds.

## 3
**Voltage arithmetic at a synapse.** A resting neuron sits at about -70 millivolts. It fires when its voltage reaches a threshold of about -55 mV, so it must gain 15 mV.

Each excitatory input (glutamate opening channels that let positive ions in) adds a small bump, an excitatory postsynaptic potential. Each inhibitory input (GABA opening channels that hold the voltage near rest or lower) subtracts. Using illustrative sizes (real single inputs are often smaller, and many are needed):

| Inputs arriving together | Change | Voltage | Fires? |
|---|---|---|---|
| 5 excitatory at +3 mV | +15 | -55 | Just reaches threshold |
| 6 excitatory at +3 mV | +18 | -52 | Yes |
| 6 excitatory and 2 inhibitory at -2 mV | +18 - 4 = +14 | -56 | No |

Inhibition has tipped the cell from firing to silence. Inhibition also works by "shunting": opening channels that make the cell leaky, so excitatory current is wasted.

**Why a voltage at all? A glance at the ions.** Potassium is richer inside cells (about 140 mM) than outside (about 5 mM). The voltage at which potassium would be in balance is given by the Nernst equation:

$$E_K = 61.5 \,\log_{10}\frac{[K]_{out}}{[K]_{in}} = 61.5 \times \log_{10}\frac{5}{140} \approx -89 \text{ mV}$$

(at body temperature, in millivolts). This is why opening potassium channels pulls a cell towards -89 mV, further from firing.

**Classic experiment, step by step (Loewi, 1921).** (1) Stimulate the vagus nerve of heart A: it slows. (2) Collect the fluid bathing heart A. (3) Apply it to heart B: it slows too, though its nerve was never stimulated. Conclusion: a substance carried the message.

?? A cell needs +15 mV to fire. Five excitatory inputs of +3 mV arrive, with one inhibitory input of -2 mV. Does it fire?
- Yes, it gains 15 mV.
- *No, the net change is +13 mV, short of 15.
- Yes, it gains 17 mV.
- It cannot be told.
>> 5 × 3 - 2 = 13 mV, below the 15 mV needed.

## 4
**Under the hood (specialist).**

*Two receptor families.* Ionotropic receptors are channels that open directly when the transmitter binds: fast, within milliseconds. Examples: AMPA and NMDA receptors for glutamate, GABA-A for GABA, and nicotinic receptors for acetylcholine. Metabotropic receptors act through G-proteins and chemical chains inside the cell: slower and longer-lasting, they tune cells over seconds. Dopamine and serotonin mostly act this way.

*Special features.* The NMDA receptor opens only when glutamate is bound and the cell is already depolarised, because magnesium blocks it at rest. It therefore detects coincidence of input and activity, a basis of learning ([[synaptic-plasticity]]).

*Clearance sets the timing.* Acetylcholinesterase breaks down acetylcholine within a millisecond; reuptake transporters clear serotonin and dopamine. Blocking them is how many drugs work: SSRIs block the serotonin transporter; cocaine blocks the dopamine transporter; nerve agents block acetylcholinesterase.

*Drugs by receptor.* Benzodiazepines make GABA-A receptors respond more strongly to GABA. L-DOPA, a precursor of dopamine, helps Parkinson's disease, in which dopamine cells die (work by Carlsson, Hornykiewicz and others in the 1950s and 1960s).

*Contested claims.* The idea that depression is caused by a simple lack of serotonin is disputed. An umbrella review (Moncrieff and colleagues, 2022) found no consistent evidence for it, while others argue that antidepressants do work and the explanation is more complex. What can be said safely is that these drugs change transmitter systems; why that helps is still being studied.

**Where AI meets it.** The connection is narrow but real. Schultz, Dayan and Montague (1997) showed that dopamine neurons in monkeys signal reward prediction error, the difference between expected and received reward, which matches the error signal in temporal-difference learning ([[td-learning]], [[dopamine-reward]]). This tied a chemical to an algorithm used in reinforcement learning. The match is not perfect: dopamine does more than signal one number. Beyond this, the link is loose; standard artificial networks do not model chemistry, and "excitatory and inhibitory" correspond only roughly to positive and negative weights.

?? Why does the NMDA receptor act as a "coincidence detector"?
- It never opens.
- *It opens only when glutamate is present and the cell is already depolarised, which clears a magnesium block.
- It responds only to GABA.
- It is found only in muscle.
>> Both a chemical signal and cell activity are needed, which suits it to strengthening connections that fire together.

## 5
**The frontier (researcher).**

**Many transmitters, one neuron.** Dale's old rule that a neuron makes only one transmitter has been revised: many neurons release more than one, such as a fast transmitter with a peptide, and the mix may change with activity. How this co-release shapes circuits is being worked out.

**Dopamine is not one number.** Dabney and colleagues (2020) found evidence that different dopamine cells carry different predictions of reward, as in "distributional" reinforcement learning, in which the whole spread of possible rewards is represented. This links an AI idea back to a neuroscience finding, and the interpretation is still being tested.

**New ways to see transmitters.** Engineered fluorescent sensors, such as those for glutamate, dopamine and serotonin, now let researchers watch release in living animals in real time. Optogenetics lets them switch chosen cell types on or off with light.

**Psychiatric treatment.** Ketamine, which blocks the NMDA receptor, can quickly relieve depression in some people, which has led to a revision of earlier ideas. Psychedelic compounds acting on a serotonin receptor are being trialled. The mechanisms remain debated, as does how much a "chemical imbalance" explains.

**Open problems.** How transmitters reshape circuits over minutes to years; how to target a drug to one cell type; why many brain drugs take weeks to work; and how to turn molecular knowledge into predictions about behaviour.

?? What did Dabney and colleagues (2020) report about dopamine cells?
- They all signal the same single number.
- *Different dopamine cells appear to carry different predictions of reward, consistent with distributional reinforcement learning.
- They are not involved in reward.
- They fire only during sleep.
>> The finding suggests that the brain represents a spread of possible outcomes, not just their average.

@@ nutrient-cycles
say: The same atoms of carbon and nitrogen are used again and again as they pass between living things, air, water and soil.
mixup: Trees do not build their bodies out of soil. A tree's dry mass is mostly carbon taken from the carbon dioxide in the air, plus hydrogen and oxygen from water; the soil supplies only a small part, such as nitrogen and minerals.
real: In an experiment described in a book published in 1648, after his death, the Flemish physician Jan Baptist van Helmont planted a willow shoot of 5 pounds in 200 pounds of dried soil and gave it only rainwater. After five years the tree weighed about 169 pounds, while the soil had lost only about 2 ounces. He concluded that the tree was made of water. He was half right: water supplies hydrogen and oxygen, but, as later work in the 1700s showed, most of the tree's dry mass is carbon from carbon dioxide in the air.

## 1
Imagine a village where nothing is ever thrown away. The baker uses flour to make bread. People eat it. The leftovers go to the compost. The compost feeds the fields, and the fields grow wheat for the flour. The same material goes round and round.

Nature works like this with atoms. There is only a fixed amount of carbon on Earth, so it must be reused. A plant takes carbon dioxide from the air and builds sugar and wood from it. A rabbit eats the plant, and uses the carbon for its body. The rabbit breathes out carbon dioxide, or dies and is broken down by tiny decomposers, and the carbon goes back to the air and soil. The same atoms that were in a dinosaur's bones may now be in a leaf.

Nitrogen goes round too. Plants need it to build proteins, but they cannot use the nitrogen gas that makes up most of the air. Tiny microbes in soil and roots turn it into forms plants can use. Together, the carbon and nitrogen cycles show how living things share a fixed supply of atoms.

?? Where does a tree get most of its carbon?
- From the soil.
- *From carbon dioxide in the air.
- From rainwater.
- From sunlight itself.
>> The tree builds sugars from carbon dioxide taken in through its leaves.

## 2
A **nutrient cycle** (or biogeochemical cycle) traces how an element moves between living things and the non-living world: air, water, rocks and soil.

**The carbon cycle ([[carbon-cycle]]).**

- Plants and algae take in CO₂ by photosynthesis ([[photosynthesis]]) and build organic carbon.
- Animals get carbon by eating ([[food-webs]]).
- All living things release CO₂ by respiration ([[respiration]]).
- Decomposers return the carbon of dead matter to the air and soil.
- Oceans absorb and release CO₂, and some carbon is buried for millions of years as coal, oil, gas and limestone.
- Burning fossil fuels returns that buried carbon to the air within a short time.

**The nitrogen cycle.**

- **Fixation**: some bacteria turn nitrogen gas (78% of air) into ammonia; so does lightning, and so does the factory Haber-Bosch process used to make fertiliser.
- **Nitrification**: other bacteria turn ammonia into nitrate, which plants absorb.
- **Assimilation and feeding**: plants build proteins, and animals eat them.
- **Ammonification**: decomposers turn dead matter back into ammonia.
- **Denitrification**: some bacteria return nitrogen gas to the air.

**Why it matters.** Climate science tracks the carbon cycle because extra CO₂ warms the planet ([[climate-change]], [[climate-life]]). Fertiliser use has changed the nitrogen cycle across farmland and rivers.

**How to think about it.** Think of each cycle as stores (air, ocean, plants, soil, rocks) joined by flows, with a different speed for each. Some flows take hours (breathing); others take millions of years (rock). Problems begin when humans move material from a slow store into a fast one faster than the cycle can absorb it.

?? Why can't most plants use the nitrogen in the air directly?
- There is no nitrogen in air.
- *Nitrogen gas is very stable, and plants need bacteria or other processes to turn it into usable forms like ammonia or nitrate.
- Plants do not need nitrogen.
- Plants breathe only oxygen.
>> Breaking the strong bond in nitrogen gas needs special bacteria, lightning or industry.

## 3
**Where does the wood come from? A mass calculation.** Photosynthesis in simple form:

$$6\,\text{CO}_2 + 6\,\text{H}_2\text{O} \rightarrow \text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2$$

Atomic masses: C 12, O 16. CO₂ weighs 44 per molecule; 6 of them weigh 264. Glucose, C₆H₁₂O₆, weighs 180. So 180 g of sugar needs 264 g of CO₂.

Now a tree. Dry wood is about 50% carbon by mass. A tree with 1,000 kg of dry wood holds about 500 kg of carbon. Each kilogram of carbon came from $44/12 = 3.67$ kg of CO₂, so:

$$500 \times 3.67 \approx 1{,}830 \text{ kg of CO}_2$$

Nearly two tonnes of CO₂ were pulled from the air to make one tonne of dry wood. That is why Van Helmont's soil barely changed.

**Stores and speeds (a box model).** Use rounded figures. The atmosphere holds about 890 billion tonnes of carbon, and plants take up about 120 billion tonnes each year through photosynthesis (and release about the same through respiration and decay). The average carbon atom stays in the air for:

$$\frac{890}{120} \approx 7 \text{ years}$$

Humans add about 10 billion tonnes of carbon a year by burning fossil fuels. That is under 10% of the plant flow, but because the natural flows are nearly balanced, the small extra adds up: about half of what we emit stays in the air, and the rest goes into oceans and land.

**Evidence that the extra carbon is ours.** Charles Keeling began measuring CO₂ on Mauna Loa in 1958 at about 315 parts per million; it has risen to above 420 in recent years.

?? Using 44/12 as the ratio of CO₂ mass to carbon mass, how much CO₂ was taken from the air to make 100 kg of carbon in a tree?
- 100 kg
- *About 367 kg
- 44 kg
- 1,200 kg
>> 100 × 44/12 ≈ 367 kg of CO₂.

## 4
**Under the hood (specialist).**

*Measuring the cycles.* Flux towers measure the exchange of CO₂ between a patch of forest or field and the air by tracking how air movement and CO₂ concentration vary together (eddy covariance). Isotopes help: plants prefer light carbon-12, so the carbon in fossil fuels, which comes from old plants, lacks carbon-14 and has less carbon-13; the falling ratio in the air shows that the new CO₂ is from fossil sources. Global Carbon Budget reports each year balance emissions against the amounts staying in the air (about 45% of emissions), the ocean (about 25%) and land (about 30%), with the land and ocean shares known less precisely.

*Nitrogen.* Fixing nitrogen from the air by Haber-Bosch (Haber, 1909; scaled up by Bosch, 1913) feeds roughly half of the people alive today, by Vaclav Smil's estimate. But much of the fertiliser washes into rivers and seas, where it fuels algal blooms and oxygen-poor "dead zones", as in the Gulf of Mexico. Nitrous oxide, a by-product of soil microbes using fertiliser, is a greenhouse gas with about 270 times the warming per molecule of CO₂ over a century. Human activity now adds more reactive nitrogen to land than all natural processes. Rockström and colleagues (2009) and Steffen and colleagues (2015) listed nitrogen flows as one of the planetary boundaries already exceeded.

*Coupling.* The cycles interact: plants need nitrogen to make use of extra CO₂, so shortage of nitrogen may limit how much carbon the land can absorb.

**Where AI meets it.** The link is modest and mostly about measurement and prediction. Flux towers cover only some places, so machine learning is used to map their measurements across the whole land surface using satellite and weather data (the FLUXCOM project, Jung and colleagues, 2020). Learned models also speed up parts of climate and weather simulation ([[weather-climate-models]]). Care is needed: such maps are strongest where towers exist, and weaker in places, like the tropics, with few measurements. Beyond this, the cycles are chemistry and ecology, and AI is a tool for studying them, not a model of them.

?? Why do nitrogen fertilisers from farms cause "dead zones" in coastal seas?
- They poison fish directly.
- *Extra nitrogen feeds algal blooms, whose decay uses up the oxygen in the water.
- They warm the water.
- They add salt.
>> Excess nutrients cause blooms; when the algae die, decomposers use up the oxygen.

## 5
**The frontier (researcher).**

**The land sink.** About a quarter to a third of CO₂ emissions is absorbed by land plants, but how long this will last is uncertain. Heat, drought, fire and shortage of nutrients may weaken it, and forests in some regions, such as parts of the Amazon, have shown signs of weakening. Models of the future disagree widely on this point.

**Soil carbon.** Soil holds more carbon than the air and plants together, but how stable it is has been rethought. Lehmann and Kleber (2015) argued that soil carbon is not made of special long-lived molecules, but is a continuum of material that persists when microbes cannot reach it, such as when bound to minerals. This changes how farming practices that "store carbon" are judged, and the claim remains debated.

**Thawing permafrost.** Frozen northern soils hold huge amounts of carbon. As they warm, microbes release CO₂ and methane. How much and how fast is a major uncertainty in climate projections.

**Nitrogen.** Making fertiliser consumes much energy, and a large share of what farmers apply is lost. Ideas include crops that fix their own nitrogen, better timing of fertiliser, and electric methods of making ammonia. Reducing losses without lowering yields is a hard problem, especially for poorer farmers who currently use too little fertiliser.

**Open problems.** The land and ocean sinks in a warmer world; how carbon and nitrogen limits interact; how to measure the cycles continuously from space; and how far machine-learning maps can be trusted when conditions go beyond the past data.

?? What did Lehmann and Kleber (2015) argue about soil carbon?
- It is made of special unbreakable molecules.
- *It is better seen as a continuum of material that lasts when microbes cannot reach it, not as special long-lived molecules.
- Soil holds no carbon.
- It always rises with fertiliser.
>> Protection from microbes, for instance by binding to minerals, may matter more than the kind of molecule.

@@ organelles
say: Inside a cell, small structures called organelles, such as the nucleus and the mitochondria, each do a particular job, and together they keep the cell running.
mixup: A cell is not really a tidy factory with fixed rooms and a manager. Many parts float and move, most work happens by molecules bumping into each other, and some "organelles" have no membrane at all.
real: In 1967 the biologist Lynn Sagan (later Lynn Margulis) published a paper arguing that mitochondria and chloroplasts began as free-living bacteria that were taken inside other cells and stayed. Most biologists doubted it. The idea gained strong support when it was found that mitochondria have their own small circular DNA and ribosomes like those of bacteria, and that they divide on their own. It is now the standard account, called endosymbiosis, though earlier thinkers such as Konstantin Mereschkowsky had suggested versions of it.

## 1
A large factory has a power station, a control office with the plans, a post room, a recycling bin, and delivery trucks. Each part has a job, and the factory works only because they cooperate.

A living cell is organised in a similar way, though no one is in charge. Inside it are tiny structures called **organelles**, "little organs".

- The **nucleus** keeps the cell's DNA, the instruction book.
- **Mitochondria** are the power stations. They turn food into the energy the cell spends.
- **Ribosomes** read instructions and build proteins.
- The **endoplasmic reticulum** and **Golgi** are like a workshop and a packing and posting room for proteins.
- **Lysosomes** break down waste and worn-out parts.
- In plants, **chloroplasts** catch sunlight and make sugar.

No workers walk around: molecules find their jobs by shape and chemistry. But the picture shows why cells, though far smaller than a grain of sand, can do so much.

?? Which organelle is often called the power station of the cell?
- The nucleus.
- *The mitochondrion.
- The ribosome.
- The lysosome.
>> Mitochondria turn food molecules into usable energy.

## 2
**Organelles** are specialised structures inside a [[cells|cell]] that each carry out a particular function. Cells with a nucleus (eukaryotes) have many membrane-bound ones; bacteria have few and mostly lack them ([[prokaryote-eukaryote]]).

| Organelle | Job |
|---|---|
| Nucleus | Stores DNA, copies it, and makes the first copy of instructions (RNA) |
| Ribosome | Builds proteins from instructions ([[translation]]) |
| Rough endoplasmic reticulum | Makes proteins for export or membranes; studded with ribosomes |
| Smooth ER | Makes fats; detoxifies |
| Golgi | Sorts, modifies and ships proteins |
| Mitochondrion | Makes most of the cell's ATP, its energy currency ([[respiration]]) |
| Chloroplast (plants, algae) | Captures light to make sugar ([[photosynthesis]]) |
| Lysosome | Digests waste and worn-out parts |
| Cell membrane | Controls what enters and leaves |

**Why it matters.** When one organelle fails, disease can follow. Faulty mitochondria cause a group of inherited muscle and nerve conditions; faulty lysosomes cause storage diseases in which waste builds up. Scientists track organelles to understand such conditions.

**How to think about it.** Organelles divide up the cell's chemistry by enclosing it. A membrane lets one compartment keep a different chemical mixture from its neighbour, so reactions that would clash can run side by side. Many of the cell's key reactions depend on a gradient, a difference in concentration or charge across a membrane, which only an enclosed space can hold. Organelles are linked by traffic: small bubbles (vesicles) carry cargo between them, and proteins are made for particular destinations.

?? Why does enclosing chemistry in a membrane help a cell?
- It makes the cell heavier.
- *Different compartments can hold different chemical conditions, so clashing reactions can run side by side and gradients can be held.
- It stops all reactions.
- It makes DNA longer.
>> Compartments let the cell keep different conditions in different places.

## 3
**Following a protein through the cell (a classic experiment).** In the 1960s George Palade's group, with Jamieson, tracked how a cell makes a protein for export. They gave pancreas cells a very short pulse of radioactive amino acids (the building blocks of proteins), then washed it out and followed where the radioactivity went. This is a pulse-chase experiment.

Pattern of results (times illustrative):

| Time after pulse | Where the labelled protein is |
|---|---|
| 3 minutes | In the rough ER, where it was made |
| 10 to 20 minutes | In the Golgi |
| 40 minutes to 2 hours | In packaging granules near the cell's edge |
| Later | Released outside the cell |

Conclusion: ribosome and ER, then Golgi, then vesicle, then the outside. Nobody saw it move in a single frame; the order was deduced from the sequence of times at which the label appeared.

**Sizes.** A typical animal cell is about 20 µm across. A nucleus of 10 µm across takes up a volume fraction of $(10/20)^3 = 1/8$, about 12%. A mitochondrion is about 1 µm long, so a liver cell holds roughly a thousand or more of them.

**Mitochondrial energy, in one line.** Burning one glucose molecule completely yields about 30 ATP, and nearly all of that, about 26 to 28, is made in the mitochondrion; only 2 come from the earlier steps in the cytoplasm.

**Mitochondrial DNA.** Humans carry a small circular genome of 16,569 letters with 37 genes, passed down from the mother. The rest of the roughly 1,000 to 1,500 mitochondrial proteins are encoded in the nucleus, and imported.

?? In the pulse-chase experiment, why does label appear first in the rough ER and later in the Golgi?
- Because radioactivity moves on its own.
- *Because proteins are made in the rough ER and then travel to the Golgi on their way out of the cell.
- Because the Golgi makes amino acids.
- Because the experiment was run backwards.
>> The order in which label appears shows the order of the route.

## 4
**Under the hood (specialist).**

*Making energy.* The inner mitochondrial membrane holds a chain of protein complexes that pass electrons along and pump protons across the membrane, building up a voltage of about 150 to 180 mV. Protons flow back through ATP synthase, a rotating motor, and the flow powers ATP formation (Mitchell's chemiosmotic theory, 1961; the structure and mechanism of the synthase by Boyer and Walker, 1997 Nobel Prize). Folding of the inner membrane into cristae packs in more surface.

*Sorting proteins.* Proteins carry short signal sequences, like postcodes, that direct them to the ER, mitochondria or nucleus (Blobel and colleagues, 1970s onward; 1999 Nobel Prize). Misdelivery is a cause of disease.

*Not all compartments have walls.* Brangwynne, Hyman and colleagues (2009) showed that P granules in worm embryos behave like liquid droplets that form and dissolve. Such condensates, including the nucleolus, concentrate molecules without a membrane. How many cellular structures work this way, and how it is regulated, is a lively field.

*Methods.* Fluorescent tags show where a protein sits; cell fractionation by spinning (de Duve) separates organelles; mass spectrometry maps which proteins are in which compartment; cryo-electron tomography shows organelles in 3D at molecular detail ([[microscopes]]).

*Quality control.* Damaged mitochondria are tagged and removed by mitophagy; failures of this are linked to Parkinson's disease (the genes PINK1 and Parkin).

**Where AI meets it.** The link is through images and proteins. OpenOrganelle (Heinrich and colleagues, 2021) used neural networks to outline organelles in whole cells imaged by electron microscopy, a job that would take people years by hand ([[segmentation]], [[convolution]]). Large collections of cell images, such as the Human Protein Atlas, have been used to train models that predict where a protein sits in the cell. Predicted structures of proteins ([[protein-folding]]) now cover most known proteins, which helps researchers guess what they do. The "cell as factory" picture is also reflected in AI ideas of modular systems, but this is an analogy for teaching, not a scientific link.

?? What did Brangwynne, Hyman and colleagues (2009) show about P granules?
- They are made of DNA only.
- *They behave like liquid droplets that form and dissolve, showing that structures can work without a membrane.
- They are plant organelles.
- They never change.
>> This was an early demonstration of membraneless condensates.

## 5
**The frontier (researcher).**

**Mapping the whole cell.** Cho and colleagues (2022, OpenCell) tagged over a thousand human proteins with fluorescent labels and mapped where each lives, with the interacting partners of each. The aim is a complete atlas of where every protein is and what it touches, which would let researchers read a cell the way they read a genome.

**Contact between organelles.** Organelles often touch rather than just exchange vesicles. At contact sites, they pass fats and calcium directly. The size of this traffic and its role in disease are still being worked out.

**Mitochondria as mixed populations.** A cell holds many copies of mitochondrial DNA, and a mutation may be present in only a fraction of them. Disease appears when the fraction passes a threshold, often cited near 60% to 90% depending on the mutation. In 2015 the UK legalised mitochondrial donation to prevent inherited mitochondrial disease, and a first group of children born by this method was reported in 2025.

**Origin.** Which kind of archaeon and which bacterium joined to form the first eukaryote is debated. The discovery of Asgard archaea (Spang and colleagues, 2015; Zaremba-Niedzwiedzka and colleagues, 2017) gave strong clues about the host.

**Open problems.** Understanding how much cell structure is set by phase separation and how much by fixed machinery; building models of a whole cell (a minimal bacterium has been simulated, a human cell has not); and linking what an organelle does to what it looks like, which learned image models are starting to do.

?? Why are Asgard archaea important to the story of organelles?
- They have no DNA.
- *Their genes suggest they are close relatives of the host cell that took in the ancestor of mitochondria.
- They are the first plants.
- They make chloroplasts.
>> They carry many genes once thought unique to cells with nuclei, hinting at the host's ancestry.

@@ origin-of-life
say: Life began from non-living chemistry on the early Earth, and exactly how is still an open scientific question with several leading ideas.
mixup: Origin of life is not the same as evolution. Evolution by natural selection explains how life changes once copying and variation exist; the origin question is how chemistry first reached that point, and it is far less settled.
real: In 1952 Stanley Miller, a graduate student working with Harold Urey at the University of Chicago, sealed water and the gases methane, ammonia and hydrogen in glass flasks and passed electric sparks through them for a week, imitating lightning. The water turned brown and, when analysed, contained amino acids, the building blocks of proteins. He published in 1953. In 2008, scientists reanalysed stored samples from his later work, including a version with a volcano-like steam jet, using modern instruments, and found over 20 amino acids. The experiment showed that such molecules form easily, though the early atmosphere may not have been the one he used.

## 1
Imagine a warm pond on a young Earth, four billion years ago. There are no plants, no animals, not even a single cell. Only water, rock, gases, lightning and sunshine.

In this soup, simple chemicals bump together and combine into slightly bigger ones. Some of the bigger ones can help build still more of themselves. At some point, one of them makes copies of itself, imperfectly. Copies that happen to copy faster become more common. Now there is a kind of competition, and the chemistry has begun to change over time: it has started to evolve.

Somewhere along that road, a simple package of chemicals, with a skin, a way to copy instructions, and a way to use energy, counts as alive. No one knows exactly which path nature took, or whether it took more than one. Scientists try to find out by doing experiments in the lab and studying the oldest rocks.

?? What is the main puzzle of the origin of life?
- Why animals have legs.
- *How non-living chemistry first became able to copy itself and evolve.
- Why the Sun shines.
- How cells divide today.
>> The step from chemistry to copying and selection is the mystery.

## 2
**The origin of life** is the question of how living systems first arose from non-living matter, some time after the Earth formed about 4.5 billion years ago. The oldest widely accepted traces of life are about 3.5 billion years old, and some disputed finds go back further. The common ancestor of all life today lived perhaps around 4 billion years ago, though this estimate is uncertain.

**What any account must explain.**

- How simple molecules formed from the raw materials of the early Earth ([[biomolecules]]).
- How they gathered into compartments.
- How a system arose that could store information and copy it.
- How a source of energy drove the whole thing ([[energy-flow]]).

**Leading ideas.**

- **Warm pond or shoreline pools** with sunlight and cycles of wetting and drying.
- **Deep-sea hydrothermal vents**, where mineral-rich water meets seawater and creates natural chemical gradients.
- **RNA world**: RNA can both carry information and act as an enzyme, so it may have come before DNA and proteins ([[genetic-code]]).
- **Metabolism first**: networks of chemical reactions that sustain themselves came before genes.
- **Delivery from space**: meteorites carry amino acids, so some ingredients may have arrived from outside.

Most theories place the first chemistry in water ([[water-life]]).

**What it is not.** Not a solved problem and not a claim that life is improbable or impossible. The ideas are testable in labs, and the same chemistry guides the search for life on Mars or ocean moons.

**How to think about it.** The question breaks into steps that can each be tested, from making building blocks to copying to compartments. The hardest part is joining the steps into a continuous path under realistic conditions.

?? Which statement best describes the state of knowledge on how life began?
- It is fully solved.
- *Several plausible routes have been tested in parts, but no one has yet shown the whole path.
- It is impossible to study.
- It has been disproved.
>> Many pieces have lab support, but the complete route remains unknown.

## 3
**Natural selection of molecules, by hand (Spiegelman, 1967).** Sol Spiegelman put an RNA from a virus into a test tube with the enzyme that copies it and the building blocks. After a while, he moved a drop to a fresh tube, and repeated this many times. After 74 transfers, the RNA had shrunk from about 4,500 letters to about 218, a shorter RNA that copied much faster (nicknamed Spiegelman's monster). Nobody designed this: copying mistakes produced shorter versions, and shorter ones copy faster.

Let us see why this wins. Suppose short copies double each round and long ones only copy once per round, starting from equal numbers (1 each):

| Round | Short | Long | Share of short |
|---|---|---|---|
| 0 | 1 | 1 | 50% |
| 1 | 2 | 1 | 67% |
| 2 | 4 | 1 | 80% |
| 3 | 8 | 1 | 89% |
| 5 | 32 | 1 | 97% |

A small advantage grows quickly. Selection works on molecules, with no cell required.

**The copying limit (Eigen).** If the error rate per letter is $\varepsilon$, a copy of length $L$ is perfect with probability $(1-\varepsilon)^L$. For $\varepsilon = 0.01$ and $L = 100$: $0.99^{100} \approx 0.37$. For $L = 1{,}000$: $0.99^{1000} \approx 0.00004$. So with 1% errors, only short sequences can be passed on faithfully, around $1/\varepsilon = 100$ letters. Longer genomes need better copying, but better copying needs longer genes for enzymes. This is Eigen's paradox.

**Miller's yield.** In Miller's flask the sparks broke the gases into pieces that recombined into amino acids such as glycine and alanine, found by paper chromatography, a simple method of sorting molecules by how fast they travel.

?? With a 1% error rate per letter, about what share of copies of a 100-letter sequence are perfect?
- 1%
- *About 37%
- About 99%
- 100%
>> 0.99¹⁰⁰ ≈ 0.37.

## 4
**Under the hood (specialist).**

*Building blocks.* Miller-type experiments work best with a reducing atmosphere (rich in hydrogen), but the early air was probably less so, which weakened the case. Other routes: volcanic lightning, hydrogen-rich vent fluids, and impacts. Powner, Gerland and Sutherland (2009) found a route to RNA building blocks that avoids making sugar and base separately, by building them together from simple molecules; Patel and colleagues (2015) showed that hydrogen cyanide, hydrogen sulphide and ultraviolet light could produce precursors of RNA, proteins and fats from one set of starting materials.

*Replication.* The ribozyme discoveries of Cech and Altman (1980s) showed RNA can catalyse reactions, supporting the RNA world (term from Gilbert, 1986). Laboratory-evolved ribozymes can copy short RNA strands, but none can yet copy something as long as itself.

*Compartments.* Fatty acids spontaneously form vesicles, and Szostak's group showed that such protocells can grow and divide with simple forces, and that RNA copying can proceed inside them.

*Vents and gradients.* Alkaline vents, such as the Lost City field found in 2000, create a natural proton gradient across thin mineral walls, like the one cells use today (Russell, Lane and colleagues). Lab experiments making complex organic molecules this way have so far produced small amounts.

*Dating.* Zircon crystals from Australia up to 4.4 billion years old show that liquid water and crust existed early. Claims of life in rocks 3.7 billion years old or more (such as carbon in 4.1-billion-year-old zircons, Bell and colleagues, 2015) are debated, since non-living processes can make similar signs.

**Where AI meets it.** The connection is mostly as a tool. Machine learning helps search large spaces of possible reactions. In one study, Cleaves and colleagues (2023) trained a classifier on mass-spectrometry data from samples of known origin to tell living-derived material from non-living, with about 90% accuracy, an approach aimed at ancient rocks and samples from other planets. Simulation is a second link: Agüera y Arcas and colleagues (2024) showed that self-copying programs can emerge from random code in a simple computer "soup", a loose analogy to chemistry, not evidence about how real life began. The analogy is loose because real chemistry has energy, space and noise rules that simulations simplify.

?? Why does the error rate limit how long a self-copying molecule can be?
- Longer molecules are heavier.
- *With more letters, a copy is more likely to contain an error, so only short sequences are passed on faithfully without good copying machinery.
- Errors do not matter.
- Water breaks long molecules.
>> The chance of a perfect copy falls exponentially with length.

## 5
**The frontier (researcher).**

**Joining the steps.** Individual steps have lab support, but each uses different conditions, and the path through them would need a place where all the conditions arise in turn, or a chemistry simpler than any now known. Whether there was one route or several is open. Competing views are held seriously by researchers, and the field avoids false certainty.

**Metabolism and RNA together.** Many researchers now favour a mixed picture in which small molecules, simple fats, RNA and peptides all develop together, as in Sutherland's one-pot chemistry, not a pure RNA-first story.

**Dating the first life.** Moody and colleagues (2024) used a molecular clock ([[molecular-clock]]) on gene families to place the last universal common ancestor, LUCA, near 4.2 billion years ago, with a wide margin, and suggested it was already a fairly complex organism. Others dispute the method and the date.

**Other worlds.** Samples returned from the asteroids Ryugu (2020) and Bennu (2023) contained amino acids and the building blocks of RNA, supporting delivery from space as a contribution. Whether any other world holds life is the aim of missions to Mars and to the moons Europa and Enceladus.

**What counts as life?** Without a second example, it is hard to say what is general. Cronin and colleagues have proposed assembly theory as a measure of how complex molecules must be to be made only by living processes; critics dispute its claims.

**Open problems.** A continuous path from chemistry to cells; how information storage arose; how stable compartments formed; and what signs would prove life elsewhere.

?? Why is dating the earliest life so contested?
- Because the Earth has no rocks.
- *Old rocks are rare and altered, and non-living processes can make features that look like signs of life.
- Because life began yesterday.
- Because dating is impossible.
>> The signs of ancient life can be mimicked by chemistry, so claims need strong evidence.

@@ pathogens
say: Bacteria, viruses, fungi and parasites can invade the body, multiply and cause illness, and they spread in different ways that can be interrupted.
mixup: Most microbes are harmless, and many are helpful. Only a small share cause disease, and whether a microbe is dangerous depends on the microbe, the host's defences and the situation, not on its group alone.
real: In 1854, during a cholera outbreak in Soho, London, the physician John Snow mapped the homes of the dead and found that cases clustered around the water pump in Broad Street. At the time most people blamed bad air. Snow persuaded local officials to remove the pump handle on 8 September. The outbreak was already declining, so the removal may not have been what stopped it, but his map and later study of two water companies became a founding example of tracing an infection to its source, and the work helped to establish that cholera spreads through water.

## 1
Your body is covered in and filled with trillions of tiny living things. Nearly all of them do you no harm. Many help: gut bacteria help digest food and crowd out harmful ones.

A few kinds, however, can cause illness. Like uninvited guests, they get in, take what they need to multiply, and make a mess. These are **pathogens**, or germs.

They come in several types.

- **Bacteria**: single-celled living things. Some cause throat infections or food poisoning.
- **Viruses**: far smaller, and not really alive on their own. They hijack your cells to make copies. They cause colds, flu and measles.
- **Fungi**: cause infections such as athlete's foot.
- **Parasites**: from tiny single cells that cause malaria to worms in the gut.

They spread in different ways: in the air when we cough, in dirty water or food, by touch, or through the bites of insects. Break the route and you stop the spread, which is why washing hands works.

?? Why does washing your hands help stop illness?
- It makes your skin thicker.
- *It removes germs from your hands before they reach your mouth, nose or eyes or other people.
- It kills all the germs in the body.
- It cures colds.
>> Many infections spread by hands, and cutting that route cuts the spread.

## 2
A **pathogen** is a microbe that can cause disease in a host. To do so it must enter the body, survive its defences, multiply, and (to keep spreading) pass to someone else.

| Group | What they are | Examples |
|---|---|---|
| Bacteria | Single cells with no nucleus ([[prokaryote-eukaryote]]) | Tuberculosis, cholera, strep throat |
| Viruses | Genetic material in a protein coat; need a host cell ([[viruses]]) | Flu, measles, HIV |
| Fungi | Cells with nuclei, like yeast and moulds | Ringworm, thrush |
| Parasites | Single-celled or multicellular animals living in a host | Malaria, tapeworms |

**Routes of spread.** Breathing in droplets; touching contaminated surfaces; eating or drinking contaminated food and water; bites from carriers such as mosquitoes; contact with blood or body fluids; and from mother to baby.

**Why some are dangerous and others not.** Dangerous ones carry tools to harm: toxins, ways to stick to cells, ways to hide from the immune system. Most microbes lack these tools, or are kept in check by the body and by neighbours in the gut and skin. A normally harmless microbe may cause illness when defences are weak, which is called opportunistic infection.

**Where you meet it.** Hand washing, clean water and masks cut the spread of germs, and laboratories identify them to guide treatment ([[public-health]], [[antibiotics-antivirals]]). Infection is a main trigger of inflammation ([[inflammation]]).

**How to think about it.** Think of infection as a race between how fast the germ multiplies and spreads and how fast the body and public health respond. Prevention is about stretching the germ's path until it runs out of new hosts.

?? Which statement about microbes is correct?
- All bacteria cause disease.
- *Most microbes are harmless or helpful, and only some cause disease.
- Viruses are bacteria.
- Fungi never cause illness.
>> Disease-causing microbes are a small minority of the microbes we meet.

## 3
**How fast does it spread? The basic reproduction number.** $R_0$ is the average number of people one infected person infects in a fully susceptible population.

- If $R_0 < 1$, each case produces fewer than one new case, and the outbreak dies out.
- If $R_0 > 1$, it grows.

Illustrative growth with $R_0 = 3$, starting from 1 case, counting generations: 1, 3, 9, 27, 81, 243. With $R_0 = 0.8$: 1, 0.8, 0.64, 0.51, 0.41: it fades.

**What protection is needed? The herd immunity threshold.** If a share $p$ of people are immune, each case meets fewer susceptible people, so the effective number is $R_0 (1-p)$. Spread stops when this is below 1:

$$p > 1 - \frac{1}{R_0}$$

| Disease | Typical $R_0$ (rough) | Immune share needed |
|---|---|---|
| Seasonal flu | about 1.3 | about 23% |
| A virus with $R_0 = 3$ | 3 | 67% |
| Measles | 12 to 18 | 92% to 94% |

This is why measles returns when vaccination falls even a little below about 95%.

**Breaking the chain with hygiene.** Ignaz Semmelweis in Vienna, 1847, noticed that women giving birth in the ward served by doctors who came from autopsies died far more often than in the midwives' ward. He ordered handwashing with chlorinated lime. Deaths in his ward fell from about 18% of mothers in April 1847 to about 2% by June. He did not know about germs, but the pattern showed that something was carried on hands.

?? If a disease has R₀ = 4, about what share of people must be immune to stop sustained spread?
- 25%
- 50%
- *75%
- 100%
>> 1 − 1/4 = 0.75.

## 4
**Under the hood (specialist).**

*What makes a pathogen.* Virulence factors include toxins (cholera toxin), adhesins that bind cells, capsules that hide from immune cells, and secretion systems that inject proteins into host cells. Viruses vary in how they enter: they bind specific receptors, and this partly decides which species and tissues they infect. Many pathogens, like Salmonella, have such factors on groups of genes that can be passed between bacteria.

*Koch's postulates* (1884, Loeffler and Koch) set criteria for proving that a microbe causes a disease: found in all cases, grown in pure culture, causes the disease in a healthy host, and recovered again. They need modifying for viruses, for carriers who are healthy, and for microbes that cannot be grown.

*Quantities that matter.* Incubation period (time to symptoms), serial interval (time between a case and the cases they infect), infectious dose, and the dispersion of spread: Lloyd-Smith and colleagues (2005) showed that for many infections a minority, roughly a fifth, of cases cause most, about four fifths, of transmissions, which makes superspreading events important for control.

*Detection.* Culture; PCR to find genetic material; antigen tests; and sequencing to identify and track strains ([[genomics]], [[molecular-clock]]).

*Resistance.* Bacteria exposed to drugs evolve resistance by mutation and by swapping genes. Murray and colleagues (2022) estimated that antibiotic-resistant bacterial infections directly caused about 1.27 million deaths in 2019 and were linked to nearly 5 million.

**Where AI meets it.** Three real links. Outbreak modelling uses equations like those above, now combined with data from many sources ([[epidemic-models]]). The company BlueDot flagged a cluster of unusual pneumonia cases in Wuhan on 30 December 2019, using news and travel data, among the first warnings. In drug discovery, a network trained on molecules found halicin (Stokes and colleagues, 2020), a compound that killed many resistant bacteria in lab and mouse tests, and abaucin (Liu and colleagues, 2023), active against the hospital germ Acinetobacter baumannii ([[drug-discovery]]). The caution: such predictions need careful lab testing, and an early warning is not a diagnosis.

?? What did Lloyd-Smith and colleagues (2005) find about the spread of infections?
- Every case infects exactly the same number of people.
- *A minority of cases cause most transmissions, so superspreading events matter.
- Infections never spread.
- Only children spread disease.
>> Spread is uneven: a few cases cause most of the new ones.

## 5
**The frontier (researcher).**

**Resistance.** The Murray and colleagues (2022) estimate shows a large and rising burden, most in low-income regions. New antibiotic classes are rare, and discovery is made harder by economics: a new drug that is used sparingly earns little. Ideas include phage therapy (using viruses that attack bacteria), better diagnostics so that drugs are used only when needed, and AI-guided screening.

**Does evolution make germs milder?** A popular view said pathogens evolve to be gentle. The history of myxomatosis in Australian rabbits, introduced in 1950, shows something more subtle: the most lethal strains declined, but the best-spreading ones were of intermediate severity. Theory of the trade-off between virulence and transmission has had both support and criticism (Alizon and colleagues, 2009), and no simple rule predicts how a new pathogen will evolve.

**Spillover.** Many new diseases cross from animals, as with influenza, Ebola, and coronaviruses. Predicting which viruses and which places carry the greatest risk, and detecting jumps early, is a goal of wastewater and genomic surveillance. How COVID-19 began is still debated, with the evidence for natural spillover and for a lab accident argued by different groups; no public evidence has settled it.

**Defences.** Rapid vaccine platforms, such as mRNA vaccines, were deployed in under a year for COVID-19. Aims now include broad vaccines that protect against a whole family of viruses.

**Open problems.** Forecasting which pathogens will emerge; keeping antimicrobials working; closing gaps in access to vaccines and clean water; and balancing the sharing of data for early warning with privacy.

?? What did the story of myxomatosis in Australian rabbits suggest about the evolution of virulence?
- Pathogens always become harmless.
- *The most deadly strains declined but not the mildest; strains of middle severity spread best, so there is no simple rule.
- Virulence cannot change.
- Rabbits never evolved.
>> Spread depends on both how long a host lives and how infectious it is, so evolution finds a balance.

