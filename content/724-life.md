@@ food-webs
say: Every living thing is eaten, eats, or rots in a web of feeding links, so energy and matter flow through the web and pulling out one species can change many others.
mixup: A food web is not a tidy ladder with a top and a bottom. Most animals eat several things and are eaten by several, and removing a top predator does not always help its prey, because the effects spread sideways and downwards too.
real: In 1974 James Estes and John Palmisano compared islands in the Aleutian chain. Where sea otters had survived, there was dense kelp forest. Where otters had been hunted out for their fur, sea urchins had eaten most of the kelp and left bare rock. The otters ate the urchins, and the urchins ate the kelp, so a mammal at the top of the web decided what grew at the bottom.

## 1
Picture a school canteen. The kitchen makes the food from raw ingredients. Pupils eat it. At the end of the day, the leftovers go to the compost heap, where worms and fungi turn them back into soil that grows next year's vegetables.

Nature runs the same loop. **Producers**, mostly plants and algae, make their own food from sunlight. **Consumers** eat them, and other consumers eat those. **Decomposers**, such as fungi and bacteria, break down whatever dies and return the nutrients to the soil.

Draw arrows from each living thing to whatever eats it and you get a tangle of lines. That tangle is a **food web**. Cut one thread, for example by removing the animals that eat the grazers, and the whole net can sag.

?? What do decomposers do in a food web?
- They make food from sunlight.
- *They break down dead material and return nutrients for producers to use again.
- They only eat living predators.
- They sit at the top of every food chain.
>> Decomposers close the loop: dead matter becomes nutrients that producers can take up.

## 2
A **food chain** is one path of feeding: grass, then rabbit, then fox. A **food web** joins all the chains in a habitat ([[habitats]]) into one network, since most species eat and are eaten by several others.

The roles:

- **Producers** (first trophic level) capture light and build sugars ([[photosynthesis]]).
- **Primary consumers** eat producers: grazers, seed-eaters, many insects.
- **Secondary and higher consumers** eat other animals.
- **Decomposers and detritivores** feed on dead material and waste.

**Energy flows through; matter goes round.** Sunlight comes in once, and most of it is lost as heat at every step ([[energy-flow]]). The atoms of carbon, nitrogen and phosphorus are reused again and again ([[nutrient-cycles]], [[carbon-cycle]]).

**Why it matters today.** Fisheries and farms use food web knowledge to decide how much can be harvested without harming other species. Fishing out the large predators first, then moving on to smaller fish, reshapes the whole web.

**How to think about it.** Treat a food web as a set of dependencies. Ask of any species: what does it need, and what depends on it? That is why [[biodiversity]] matters, and why [[extinction]] of one species can ripple outwards.

?? Which statement about energy in a food web is correct?
- Energy is recycled, so none is ever lost.
- *Energy enters as sunlight and is lost as heat at each step, while matter is recycled.
- Decomposers create new energy.
- Top predators receive the most energy.
>> Energy flows one way and shrinks at each step; atoms go round again through decomposers.

## 3
**How much is left at each step?** Only a fraction of the energy in one level reaches the next. The animal uses most of it to move, keep warm and grow its parts that the next eater will not eat. A common rule of thumb says about 10 percent passes up, though real figures range from about 5 to 20 percent.

Start with 10,000 kJ of energy captured in the grass of a field:

| Level | Example | Energy passed up (10% rule) |
|---|---|---|
| Producer | grass | 10,000 kJ |
| Primary consumer | rabbit | 1,000 kJ |
| Secondary consumer | fox | 100 kJ |
| Tertiary consumer | eagle | 10 kJ |

By the fourth level, only a thousandth of the original energy remains. This is why food chains are short (rarely more than four or five steps) and why there are far fewer foxes than rabbits. It is also why eating plants directly feeds more people per hectare than eating the animals that ate them.

**Removing one link.** Take a small web: algae are eaten by snails and by tadpoles, and perch eat snails and tadpoles.

1. Remove the perch. Snails and tadpoles lose their predator and may boom.
2. Both then eat more algae, and the algae may be grazed down to almost nothing.
3. In the end, food runs short and the grazers crash.

A change at the top travelled two steps down. Ecologists call this a **trophic cascade**, and the otters and kelp are the textbook case.

**Reading the arrows.** Arrows point from the food to the eater, in the direction the energy goes. Beginners often draw them the other way.

?? Starting with 5,000 kJ in plants and using the 10% rule, how much energy is available to a secondary consumer?
- 5,000 kJ
- 500 kJ
- *50 kJ
- 5 kJ
>> Plants 5,000, primary consumers 500, secondary consumers 50.

## 4
**Under the hood (specialist)**

**Measuring a web.** Ecologists build a web from gut contents, stable isotopes (nitrogen-15 rises by roughly three to four parts per thousand per step up), direct observation and DNA in droppings. Then they describe it with numbers:

- **Species richness** $S$ and **links** $L$; **connectance** $C = L / S^2$.
- **Trophic level** of a species: one plus the average level of its food, weighted by how much of the diet each food makes up.
- **Trophic transfer efficiency**: energy at one level divided by energy at the level below (Lindeman, 1942, studying a lake, set the framework).

Trophic level is a small linear system. If a fish eats half herbivores (level 2) and half carnivores (level 3), its level is $1 + 0.5 \times 2 + 0.5 \times 3 = 3.5$. For a whole web:

```python
import numpy as np
# P[i, j] = share of species i's diet taken from species j (rows sum to 1; producers are all zeros)
# trophic level t satisfies  t = 1 + P t   =>   (I - P) t = 1
def trophic_levels(P):
    n = len(P)
    return np.linalg.solve(np.eye(n) - P, np.ones(n))
```

**Stability.** Robert May (1972) showed that in random webs, more species and more links make equilibrium less likely, which clashed with the intuition that variety stabilises. Real webs are not random: Allesina and Tang (2012) showed that the structure of the interaction (predator-prey pairs versus competitors) changes the answer. Strong links are few and weak links are many, and that pattern appears to help.

**Keystone species.** Robert Paine (1966) removed the starfish *Pisaster* from rocky shore plots on the Washington coast. Mussels took over, and the number of species fell. A keystone species has an effect far larger than its numbers suggest.

**Fisheries.** Models such as Ecopath with Ecosim describe each group's biomass, production and diet, so that quotas can account for predators and prey, not one species alone. Pauly and colleagues (1998) argued that fisheries have been "fishing down marine food webs": as large predatory fish run out, catches shift to smaller, lower-level species.

**Where AI meets it.** A web is a graph, so methods for graphs apply ([[graph-data]], [[knowledge-graphs]]). Many pairs of species have never been observed together, so researchers train models to predict which links probably exist, using body size, traits and ancestry; Strydom and colleagues (2021) set out a roadmap for this. Image and sound models help to gather the data, from camera traps to bird recordings. The analogy to a neural network is loose: a food web has no learning and no fixed layers, and its links are constantly rewired by the animals themselves.

?? Why did Paine's removal of the starfish *Pisaster* matter?
- It showed that starfish are the most numerous species.
- *It showed that a single species can hold the rest of the community together far out of proportion to its numbers.
- It proved that predators never matter.
- It measured the energy lost as heat.
>> After the starfish went, mussels crowded out other species, so diversity collapsed.

## 5
**Open problems in ecology.**

- **Which webs are stable, and why?** May's puzzle (1972) is still being refined. Allesina and Tang (2012) showed that the answer depends on the mix of interaction types. Whether real webs are stable because of their structure, or whether unstable ones simply disappeared, is hard to separate.
- **Simple rules for structure.** Williams and Martinez (2000) showed that a very simple "niche model", in which each species eats everything in a range along a single axis, reproduces many measured properties of real webs. How far such rules go, and what they miss, is argued over.
- **Whole-planet effects.** Estes and colleagues (2011) reviewed evidence that the loss of top predators and large grazers has reshaped ecosystems on land, in the sea and in fresh water. Predicting these cascades in advance, rather than after the fact, is hard.
- **Climate change.** Warming shifts when and where species live, so a predator and its prey can fall out of step. We lack good models of how many links will break.

**Open problems where it meets AI.**

- **Missing links.** Only a small share of possible interactions have ever been recorded. Prediction models are limited by biased data, since well-studied places and species dominate, and few datasets state which links were looked for and not found ([[selection-bias]]).
- **Dynamics, not snapshots.** Most webs are drawn as fixed diagrams, but real ones change with season and weather. Learning rules for how a web rewires remains an open aim.
- **Using forecasts.** Whether predictions will be trusted enough to set fishing limits or protect land depends on showing their uncertainty, not just a number.

Still unknown: how much of a web we need to see to predict what happens when one species is lost.

?? What did Estes and Palmisano (1974) find about sea otters?
- Otters eat kelp directly.
- *Where otters were present, urchins were kept down and kelp forests thrived; where otters were absent, urchins stripped the kelp.
- Otters had no effect on the islands.
- Urchins eat otters.
>> A predator at the top shaped what grew at the bottom, an example of a trophic cascade.

@@ forgetting
say: Memories fade or become hard to reach when they are not used or when similar memories get in the way, and some forgetting helps the mind work well.
mixup: Forgetting is not always a failure, and a forgotten memory is not always erased. Often it is still stored but cannot be reached, and a good cue can bring it back. A mind that forgot nothing would drown in detail.
real: In the 1880s the German psychologist Hermann Ebbinghaus taught himself lists of meaningless three-letter syllables and tested how much he remembered after gaps of minutes, hours and days. In his 1885 book he reported that most of what he had learned vanished quickly and the rest faded slowly. In 2015 Jaap Murre and Joeri Dros repeated the experiment on one volunteer and found a curve of the same general shape.

## 1
Think of a path across a field. Walk it every day and the grass dies and the path stays clear. Stop for a year and the grass creeps back. The path is still there under the green, but you can no longer find it easily.

Memories behave in a similar way. Each time you use one, you wear the path a little deeper. If you leave it, the path fades. And if a second path lies close by and looks like the first, you may take the wrong one.

That is **forgetting**. It is why you can still hum a song you heard a hundred times, yet cannot say where you left your keys. You set the keys down once, in a hurry, with a thousand other "put-downs" crowding around it. The song you went over again and again.

Some of it is useful. You do not need to recall where you parked last Tuesday. Letting that go keeps your mind quick for today.

?? Why can you remember a song from years ago but not where you left your keys?
- Songs are stored in a different part of the body.
- *The song was repeated many times, while the keys were put down once among many similar moments.
- Keys are too small to remember.
- Memory only keeps music.
>> Repetition strengthens a memory, and many similar events make one of them hard to pick out.

## 2
**Forgetting** is the loss of the ability to bring back something you once learned. Psychologists name several causes, and more than one can apply at once:

- **Decay**: memories weaken with time when they are not used ([[synaptic-plasticity]]).
- **Interference**: other memories get in the way ([[forgetting-interference]]). Old learning disturbs new (proactive), and new learning disturbs old (retroactive).
- **Cue failure**: the memory is stored but you lack the right hook to reach it, which is the "tip of the tongue" feeling ([[retrieval-cues]]).
- **Never stored well**: you were not paying attention in the first place ([[attention]]).
- **Active suppression and changed memory**: the mind can push memories away, and recall rebuilds a memory each time ([[reconstructive-memory]]).

**Where it sits.** Forgetting acts on [[long-term-memory]] and its stages ([[memory-stages]], [[memory-consolidation]]). Sleep helps to fix new memories.

**Why it matters today.** Students use spaced revision to fight forgetting, and doctors watch for unusual memory loss as a sign of illness ([[ageing-cognition]]).

**How to think about it.** Forgetting is a trade. A memory system that holds on to everything would be slow and cluttered, so the brain keeps what is used, what is meaningful and what is emotionally strong. Forgetting is not a bug in memory; it is part of the design.

?? A word is "on the tip of your tongue". Which cause of forgetting fits best?
- The memory has been permanently erased.
- *The memory is stored but you cannot reach it without the right cue.
- You never learned the word.
- Your attention was on something else a moment ago.
>> Many "lost" memories are still in storage; retrieval, not storage, is what fails.

## 3
**The forgetting curve.** Ebbinghaus measured savings: how much faster he could relearn a list than he first learned it. His figures are often quoted as about 58% saved after 20 minutes, 44% after an hour, 34% after a day, 25% after six days and 21% after a month. The drop is steep at first, then flattens.

A simple model says that the share remembered falls exponentially:

$$R = e^{-t/S}$$

where $t$ is the time since learning and $S$ is the **strength** of the memory, in the same units as time. Try $S = 2$ days:

| Time since learning | $R = e^{-t/2}$ |
|---|---|
| 1 day | $e^{-0.5} \approx 0.61$ |
| 2 days | $e^{-1} \approx 0.37$ |
| 6 days | $e^{-3} \approx 0.05$ |

**Why spacing helps.** Suppose each review doubles the strength. Learn on day 0 with $S = 2$ days. Review on day 1, when about 61% is left, and $S$ becomes 4. Four days later (day 5) you are down to $e^{-1} \approx 0.37$. Review then and $S$ becomes 8, so it now takes eight days to fall to 37% again. Each review buys a longer gap, and reviewing just as a memory is fading costs little. Cramming everything in one sitting gives little lasting gain.

(This simple exponential is a teaching model. Real curves often fit a power law better, and the numbers above are illustrative.)

**Interference by hand.** Learn a list of pairs: "cat - table", then later "cat - river". Asked for the word with "cat", you hesitate. Both answers compete. It is the *similarity* of the two memories, not the time, that causes the trouble.

?? In the model $R = e^{-t/S}$, what does making $S$ larger do?
- It makes forgetting faster.
- *It slows the fading, so more is remembered at the same time.
- It stops forgetting entirely.
- It has no effect.
>> A larger strength means a longer time scale for the decay.

## 4
**Under the hood (specialist)**

**Shape of the curve.** An exponential fits a single memory trace, but averaged over many items with different strengths the result looks like a power law, $R \approx a(1 + t)^{-b}$. Wixted and Ebbesen (1991) found that power functions fitted a range of retention data well. Anderson and Schooler (1991) argued that this shape matches how often things in the world come up again after a gap, so a memory system that fades at that rate is tuned to what it will probably need.

**How forgetting is measured.**

- **Free recall**: write down everything you remember.
- **Cued recall**: given a hint, such as the first letter.
- **Recognition**: pick the old item from new ones; usually far better than recall, which shows that much "forgotten" material is still stored.
- **Savings**: how much faster you relearn; Ebbinghaus's method, and sensitive to traces you cannot consciously recall.

**Sleep and interference.** Jenkins and Dallenbach (1924) had two students learn lists and then either sleep or stay awake. Recall after sleep was better, which they put down to less interference, though later work has stressed that sleep also helps consolidation ([[sleep-brain]]).

**Retrieval-induced forgetting.** Anderson, Bjork and Bjork (1994) showed that practising some items from a category (for example, *fruit - orange*) makes related unpractised items (*fruit - banana*) harder to recall. In "think/no-think" experiments (Anderson and Green, 2001), people who tried not to think about a word recalled it worse later. The size and reach of such suppression effects are debated, and results are less consistent than the first reports.

**Practical tools.**

- **Testing effect**: Roediger and Karpicke (2006) found that students who tested themselves on a passage remembered more a week later than students who reread it, even though rereading felt easier.
- **Spacing**: Cepeda and colleagues (2006) reviewed over 300 experiments and found that spreading study over time beats massing it, with the best gap depending on how long you need to remember.
- **Schedulers** such as the SM-2 algorithm used by many flashcard apps multiply the gap after every correct recall and reset it after a failure.

**Where AI meets it.** Neural networks have their own, different problem: **catastrophic forgetting**. McCloskey and Cohen (1989) showed that a network trained on new facts could lose old ones almost completely, because the same weights serve both ([[fine-tuning]], [[overfitting]]). It is not decay with time, since nothing fades while the weights sit still, but overwriting.

Remedies borrow from the brain:

- **Replay**: mix stored or generated old examples into new training ([[experience-replay]]), echoing the idea that the hippocampus replays recent events to the cortex (McClelland, McNaughton and O'Reilly, 1995).
- **Protecting important weights**: elastic weight consolidation (Kirkpatrick and colleagues, 2017) slows learning in weights that mattered for earlier tasks, loosely like stable synapses.
- **Regularisation** that keeps new weights close to old ones ([[regularisation]], [[weight-decay]]).

The analogy is loose. People rarely lose a whole skill the moment they learn another, and human forgetting is mostly about access to a memory, while network forgetting is about destroyed values. Also see [[memorisation]], where the worry is the opposite one: a model holding on to too much.

?? What is catastrophic forgetting in a neural network?
- The network's weights slowly decay while it is idle.
- *Training on new data overwrites the weights that stored earlier learning, so old abilities are lost.
- The network refuses to learn new things.
- A GPU running out of memory.
>> Shared weights are changed by the new task, which can erase the pattern an earlier task relied on.

## 5
**Open problems in the science of forgetting.**

- **Is it loss or lost access?** Ryan and colleagues (2015), working with mice, found that memories apparently wiped by a drug given after learning could be brought back by stimulating the cells that had stored them with light. That supports the view that many amnesias are failures of retrieval. Whether this holds for all kinds of forgetting, and for people, is not settled.
- **Forgetting as a goal.** Richards and Frankland (2017) argued that the brain forgets in order to make decisions in a changing world, as it lets old details go so that general rules can stand out. Other work describes active biological pathways for forgetting in the fly and the mouse (Davis and Zhong, 2017). How the brain chooses what to drop is largely unknown.
- **Replication.** Some well-known results, such as the strength of suppression in think/no-think tasks, have not always come out the same in repeated studies. Murre and Dros (2015) repeated Ebbinghaus's study and found a similar curve, with an extra bump at about a day, which they linked to sleep.
- **Illness.** Telling normal fading from early signs of dementia, years before symptoms appear, is a major open medical problem ([[ageing-cognition]]).

**Open problems where it meets AI.**

- **Continual learning.** No standard method lets a large model take in new knowledge for years without forgetting old skills or needing a full retrain.
- **Deliberate forgetting.** Laws on privacy raise the demand that a model should "unlearn" a person's data. Making a trained model forget exactly one thing, and proving it has, is hard.
- **Memory by design.** Whether models should store knowledge in their weights or look it up in an outside memory ([[rag]]) is still a live design question.

Still unknown: why some memories survive for a lifetime and others go within hours, and whether one theory can cover the brain and the machine.

?? What did Roediger and Karpicke (2006) find about learning from a passage?
- Rereading beats self-testing for lasting memory.
- *Self-testing led to better memory a week later than rereading, even though rereading felt easier.
- Testing has no effect on memory.
- Only the first reading matters.
>> Trying to retrieve strengthens the memory, so practice at recall beats simply seeing the text again.

@@ fossils
say: Fossils in layered rock record how life has changed over a very long time.
mixup: Fossils are not usually whole animals turned to stone, and the record is not complete. Most living things never fossilise, so the fossils we have are a lucky, uneven sample, and they show only that some life existed, not all that did.
real: In 2004 a team including Neil Shubin, Ted Daeschler and Farish Jenkins, after earlier summers of searching on Ellesmere Island in Arctic Canada, found Tiktaalik in rocks about 375 million years old, the age when fish were starting to give rise to animals with limbs. It was a fish with a flat head, a neck and bones in its fins like an early arm. The team had chosen those rock layers using the ages of known fossils, and the find matched what the idea of evolution predicted.

## 1
Imagine a huge cake with many layers. Each layer was baked in a different year, and the oldest is at the bottom. Now suppose each layer holds a few raisins, and different layers have different raisins.

Rock does this with life. Mud, sand and shells settle in layers, with the oldest at the bottom. Sometimes a dead animal or plant, or its footprint, is buried and slowly turned into stone. That is a **fossil**.

Dig down through the layers and you find different living things in each one. Near the top are creatures like those alive today. Lower down they look stranger, and further down, some layers hold only tiny creatures with no bones at all. The stack of layers is a diary, and the fossils are its words. Reading it tells us how life changed over **deep time**: millions and billions of years, far longer than any human story.

?? Why are the oldest fossils usually found in the deepest rock layers?
- Old animals dig deeper.
- *New layers settle on top of older ones, so lower layers are older, unless the rock has been disturbed.
- Heat makes fossils sink.
- Fossils are only made at the bottom of the sea.
>> Layers of sediment build up over time, with the newest on top.

## 2
A **fossil** is any preserved sign of ancient life: bones, shells, leaves, footprints, burrows, even droppings. Most are not the original material. Minerals seep into hard parts and replace them, or fill the gaps, and the shape is kept in stone.

**Reading the rocks.**

- **Layers**: in undisturbed rock, deeper means older (the law of superposition).
- **Index fossils**: some quick-changing species, such as certain ammonites, lived in many places for a short time. Finding one dates the rock around it.
- **Dating**: the age in years comes from radioactive atoms in the rock ([[radioactivity]]).

**What the record shows.** Simple life came first, and more complex forms came later. Large groups appear, thrive and vanish ([[extinction]]). Fossils link major groups, with creatures in between the fish and the land animals, or between dinosaurs and birds, and they fill in the story of our own ancestors ([[human-evolution]], [[natural-selection]]).

**Why it matters today.** Fossil fuels, museum skeletons and rock dating all depend on reading the fossil record. Coal and oil come mainly from ancient plants and tiny sea life buried long ago ([[carbon-cycle]]). Oil companies use microfossils to match layers underground.

**How to think about it.** The record is a set of dated snapshots taken by chance. It is the main direct evidence for the history of life on Earth, and it can be checked against DNA ([[molecular-clock]], [[phylogeny]]).

?? Which of these is a fossil?
- A modern shell on the beach.
- *A set of dinosaur footprints preserved in rock.
- A jar of preserved insects in a school lab.
- Any rock with a pretty colour.
>> Fossils are preserved signs of ancient life, which can include tracks as well as bodies.

## 3
**Dating a layer with half-lives.** A radioactive form of an element changes into another at a steady rate. The time for half of any amount to change is its **half-life**.

Carbon-14 has a half-life of about 5,730 years, so it suits organic material up to roughly 50,000 years old. Suppose a bone has 25% of the carbon-14 of a living animal:

| Half-lives passed | Share of carbon-14 left |
|---|---|
| 0 | 100% |
| 1 | 50% |
| 2 | 25% |

Two half-lives is $2 \times 5{,}730 = 11{,}460$ years. A bone with 12.5% left (three half-lives) is about 17,200 years old.

**Dinosaur-age fossils are far too old for carbon-14.** For them, geologists use other clocks, such as the decay of uranium into lead, which has a half-life of billions of years. They do not date the fossil itself. They find volcanic ash layers above and below it and date those.

Example: a fossil lies between an ash layer dated to 150 million years and another dated to 148 million. The fossil is between 148 and 150 million years old. Layers above and below squeeze the answer.

**Why the record is patchy.** To become a fossil, a body must usually be buried quickly, away from scavengers and air, and have hard parts. Soft animals such as jellyfish and worms rarely leave a trace. Land animals fossilise less often than sea animals. The fossils we find also depend on which rocks were exposed and where people looked.

?? A bone has 12.5% of the carbon-14 of a living animal. About how old is it?
- About 5,700 years
- About 11,500 years
- *About 17,200 years
- About 50,000 years
>> 12.5% is three halvings, and 3 × 5,730 is about 17,200 years.

## 4
**Under the hood (specialist)**

**The decay law.** If $N$ atoms remain after time $t$, then $N = N_0 e^{-\lambda t}$, where $\lambda = \ln 2 / t_{1/2}$. For a parent isotope that decays to a daughter, with $D$ daughter atoms and $N$ parent atoms now:

$$t = \frac{1}{\lambda}\ln\left(1 + \frac{D}{N}\right)$$

Uranium-238 has a half-life of about 4.47 billion years and decays to lead-206; uranium-235 (about 0.70 billion years) decays to lead-207. Having two clocks in one crystal is useful: zircon crystals take in uranium but almost no lead when they form, and the two ages should agree (they plot on a "concordia" curve), which gives a check on the date. Argon-argon dating of volcanic minerals is also widely used.

**What can go wrong.**

- **Closed system assumption**: if atoms leak in or out after formation, the age is wrong. Zircon is tough, which is why it is favoured.
- **Wrong target**: the date applies to the crystal, so the fossil's age is bracketed from ash layers above and below.
- **Carbon-14**: concentration in the air has varied over time, so raw ages are calibrated against tree rings and other records.

**Biases in the record.** *Taphonomy* is the study of what happens between death and discovery. The Signor-Lipps effect says that because the last fossil of a species is rarely the last individual, a species' extinction looks gradual even if it was sudden. Counts of past diversity depend on how much rock of each age survives and has been sampled. Alroy and colleagues (2008) used a large database of marine fossils to correct for uneven sampling.

**Reading the record in new ways.** CT scans show the inside of fossils without breaking them. Chemical clues in teeth and shells indicate diet and temperature. DNA has been recovered from remains more than a million years old, and proteins from tooth enamel have been read from fossils millions of years old, though neither has been recovered from dinosaurs.

**Where AI meets it.** The connection is practical, not deep. Image models are used to sort microfossils, such as the tiny shells that oil companies and climate scientists count, and to find and measure bones in scans, a job that once took people months. Language models and databases help to pull measurements out of old papers. Fossil sampling bias is a close cousin of [[selection-bias]] in training data: the examples you have are not a fair sample of what exists. The analogy has limits, since we cannot go and collect more of what time destroyed.

?? Why do geologists date volcanic ash layers rather than the fossil itself?
- Ash layers are easier to see.
- *The fossil's minerals usually cannot be dated directly, but crystals in ash formed at a known time, so the ash above and below brackets the fossil's age.
- Fossils contain no atoms.
- Ash is older than all fossils.
>> Volcanic crystals start their radioactive clocks when they form, and the fossil lies between two dated layers.

## 5
**Open problems in palaeontology.**

- **How much is missing?** Alroy and colleagues (2008) tried to correct marine diversity for uneven sampling, and the shape of the ups and downs changes when you do. How much of the apparent pattern in past diversity is real, and how much comes from the rock we happen to have, is still argued over.
- **Soft tissue and molecules.** Schweitzer and colleagues (2005) reported flexible, soft-looking tissue inside a *Tyrannosaurus* thigh bone about 68 million years old. Some researchers have read that as original material and others as the work of microbes. The debate shows how hard it is to be sure what survives so long.
- **Early life.** The oldest fossils, microbes and layered mounds built by them, are billions of years old, and whether particular shapes in the oldest rocks are living things at all has been disputed.
- **The first animals.** Why complex animals seem to appear in the rock record around 540 million years ago, and what came before, is still being worked out.

**Open problems where it meets AI.**

- **Training on rare things.** A model that sorts fossils needs examples, and the rarest species have few. Labelled collections are held in museums that are only partly digitised.
- **Trust.** A model's identification of a new species is a claim about the past that experts must check; the aim is to speed up, not replace, their judgement.

Still unknown: how much of the history of life is missing for good, and which of the gaps can be filled by finding the right rock.

?? What does the Signor-Lipps effect say?
- Extinct species never leave fossils.
- *Because the last individual of a species is rarely fossilised, a sudden extinction can look gradual in the record.
- Fossils always show the first species to appear.
- Layers of rock cannot be dated.
>> The record gives only the last fossil found, which is earlier than the true last member of the species.

@@ gene-editing
say: Tools such as CRISPR can cut DNA at a chosen place so that a gene can be changed.
mixup: Gene editing is not copy and paste with perfect aim. The cut is easy to place, but what the cell does next, and whether other places are cut by mistake, is harder to control. It is also not the same as moving a gene between species, which is genetic modification.
real: In December 2023 the US Food and Drug Administration approved Casgevy, a treatment for sickle cell disease made by editing a patient's own blood stem cells with CRISPR, after the UK's regulator had approved it the month before. It was the first approved medicine based on CRISPR. Doctors take stem cells from the patient, edit them in the lab to switch on fetal haemoglobin, and give them back.

## 1
Imagine a huge library with three billion letters. You have found one typo that makes a book on blood faulty. To fix it you need to find the exact page, cut at exactly the right spot, and let the correction be made.

A word processor does this with Find and Replace. **Gene editing** is a way of doing something like that inside living cells. A **guide**, a short piece of code, is made to match the letters at the place you want to change. It leads a molecular pair of scissors, an enzyme, to that spot. The scissors cut, and the cell's own repair crew then mends the break, often changing the text in the process.

The best-known set of tools is called **CRISPR**. It was borrowed from bacteria, who use it as a defence against viruses.

?? What does the guide do in CRISPR gene editing?
- It cuts the DNA itself.
- *It matches the target letters and leads the cutting enzyme to the right place.
- It repairs the cut.
- It copies the whole genome.
>> The guide RNA finds the place; the enzyme does the cutting.

## 2
**Gene editing** means making a precise change at a chosen place in an organism's DNA ([[dna-structure]]). The leading method is **CRISPR-Cas9**:

1. **Design a guide**: a short RNA of about 20 letters that matches the target.
2. **Deliver** guide and the Cas9 enzyme ([[enzymes]]) into the cell.
3. **Find and cut**: the guide pairs with the matching DNA, and Cas9 cuts both strands there.
4. **Repair**: the cell mends the break in one of two ways, and the way decides the result (see depth 3).

**Origin.** Bacteria keep short bits of virus DNA as a memory and use them to cut a returning virus. Jinek, Chylinski, Fonfara, Hauer, Doudna and Charpentier (2012) showed that this system could be reprogrammed with a made-up guide to cut any chosen DNA. Doudna and Charpentier shared the 2020 Nobel Prize in Chemistry for it.

**Why it matters today.** CRISPR is used in labs worldwide to switch genes off and study them, and it has been approved in at least one treatment for an inherited blood disorder. Researchers are also working on crops, animals and cancer therapies.

**Not the same as.** Gene editing changes DNA that is already there ([[mutation]], [[gene-regulation]]). **Genetic modification** usually adds a gene from elsewhere ([[genetic-modification]]). Treating a patient's own body cells is called **somatic** editing; changes to eggs, sperm or embryos would be inherited, and are the subject of strong ethical debate.

?? What is the difference between somatic and germline editing?
- Somatic editing uses CRISPR, germline editing does not.
- *Somatic editing changes the patient's own body cells, while germline editing changes cells that pass changes on to children.
- Somatic editing is illegal everywhere.
- There is no difference.
>> Edits in body cells stay with the patient; edits in eggs, sperm or embryos can be inherited.

## 3
**How specific is a 20-letter guide?** DNA has four letters, so a particular 20-letter sequence has a chance of $(1/4)^{20}$ of turning up at any given spot, about 1 in $1.1 \times 10^{12}$. The human genome has about $3.1 \times 10^9$ letters, or around $6 \times 10^9$ positions counting both strands. So the expected number of random matches is

$$\frac{6 \times 10^{9}}{1.1 \times 10^{12}} \approx 0.005$$

A well-chosen guide should have one exact home. In practice, the cell tolerates a few mismatches, so near-matches elsewhere can also be cut: these are **off-target** edits.

**A tiny target.** Cas9 from the bacterium *Streptococcus pyogenes* also needs a short marker next to the target, "NGG" (any letter then two Gs), called the PAM. Take this strand:

`...TTGACCATGCAGGTCCATTACGGAT...`

Look for NGG: "CGG" appears near the end (`TACGG`). The 20 letters just before it make the guide's target, and Cas9 cuts about three letters before the PAM. A guide can only be designed where an NGG sits beside the target, which limits where you can edit.

**What happens after the cut.**

| Repair route | What it does | Typical use |
|---|---|---|
| End-joining (NHEJ) | Sticks the ends together, often adding or losing a few letters | Switch a gene off |
| Homology-directed repair (HDR) | Uses a supplied template as a pattern | Write in a chosen change |

End-joining is quick and common, so it is the usual way to knock a gene out. Writing in a precise change needs a template and works less often, particularly in cells that do not divide.

**Casgevy in outline.** Sickle cell disease comes from one letter change in the haemoglobin gene ([[genetic-disease]]). Casgevy does not fix that letter. It cuts a switch (a gene regulator called *BCL11A*'s enhancer) that turns off fetal haemoglobin after birth, so the patient's cells make the fetal type again, which does not sickle.

?? A guide's 20-letter target has an expected 0.005 random matches in the genome. What does that tell you?
- The guide will never cut anywhere.
- *A 20-letter match is very unlikely to turn up by chance, so a good guide can have one home in the genome.
- The genome only has 20 letters.
- Every guide cuts at thousands of places.
>> Twenty letters give about a trillion possible sequences, far more than the genome's length.

## 4
**Under the hood (specialist)**

**Beyond cutting.** Cutting both strands is a blunt tool, so newer editors avoid it:

- **Base editors** (Komor and colleagues, 2016) fuse a crippled Cas9 to an enzyme that changes one letter into another, such as C to T, without a double-strand break.
- **Prime editors** (Anzalone and colleagues, 2019) use a nicked strand and a template carried on the guide to write small insertions, deletions and all single-letter changes.
- **Epigenome editors** switch genes on or off without changing the sequence ([[epigenetics]]).

**Specificity and safety.**

- **Off-target cuts** are found by methods that look for breaks across the genome, such as GUIDE-seq, and reduced by high-fidelity versions of Cas9.
- **Large unintended changes**, including lost chunks of chromosome, have been reported after cuts, so careful checks are needed.
- **Delivery** is often the main obstacle. For blood cells, edit outside the body and return them. For liver, fat-wrapped particles can carry the editor. Viral vectors (AAV) can carry small editors but give long exposure.
- **Immune reactions**: many people have already met Cas9's source bacteria and carry antibodies.

**Choosing a guide.** Tools score candidate guides by predicted activity and predicted off-target risk.

**Where AI meets it.** The links are real and practical.

- **Predicting guide performance.** Models trained on data from thousands of guides, such as Doench and colleagues' Rule Set 2 (2016), predict which guides cut well. Deep learning models extend this to predict which repair outcomes follow a cut.
- **Designing new editors.** [[protein-folding|Protein structure prediction]] and protein [[language-model|language models]] are used to search the huge space of Cas-like enzymes. A group at the company Profluent trained a model on a vast set of CRISPR-related sequences and generated a new, working editor that is not found in nature; it was reported in 2024 and 2025.
- **Reading the results.** Models help to find what an edit did to the cells.

Loose analogy: editing text is not the same as editing a genome. A genome is not a string of independent instructions, and the effect of changing one letter depends on the whole cell, so "undo" and "find all" have no exact match here.

?? Why were base editors developed?
- To cut both DNA strands more quickly.
- *To change a single letter without making a double-strand break.
- To copy whole chromosomes.
- To avoid using guides.
>> They chemically convert one base into another at the target, avoiding the blunt break.

## 5
**Open problems in gene editing.**

- **Delivery.** Getting editors into the right cells, in the body, safely and in enough number, is the main limit for most diseases beyond blood.
- **Long-term safety.** Patients treated so far are followed for years. Whether rare off-target or large-scale changes cause problems decades later is unknown.
- **Germline editing.** In 2018 He Jiankui announced the birth of twin girls whose embryos he had edited; he was later jailed in China. Most scientific bodies called the work unsafe and premature. Positions on whether heritable editing should ever be permitted range from a firm ban to cautious openness under strict rules; this is a question of values as well as of evidence.
- **Cost and fairness.** A one-off treatment such as Casgevy has a price of the order of two million dollars in the United States, while sickle cell disease is most common in places with little access to such care.
- **Ecology.** Editing wild populations, for example with gene drives that spread through a species, raises questions about unintended effects on ecosystems.

**Open problems where it meets AI.**

- **Predicting outcomes.** Models predict some repair results well for common cell types, but do worse in other cells, with other editors, or inside a living animal.
- **Design that generalises.** Generated editors must still be tested in the lab, and whether models can design safe, efficient editors for a given disease remains to be shown.
- **Dual use.** Tools that make biology easier to design can help bad actors as well as researchers, which is why safeguards for biological design models are being discussed.

Still unknown: how far editing can be made safe, cheap and widely available, and what society should allow.

?? What did the Jinek and colleagues paper (2012) show?
- That bacteria can be grown on a computer.
- *That the bacterial CRISPR-Cas9 system could be reprogrammed with a made-up guide to cut any chosen DNA.
- That human embryos could be edited.
- That genes cannot be changed.
>> Programmable cutting turned a bacterial defence into a general tool for editing DNA.

@@ genetic-disease
say: Some illnesses come from a change in one gene, others from many small effects.
mixup: "Genetic" does not mean "present at birth" or "certain to happen". Some inherited conditions show up late, some changes only raise the chance of illness, and many illnesses that run in families come from many genes plus surroundings. Also, a change in a gene is not always inherited: it can arise fresh in the child.
real: In 1949 Linus Pauling and colleagues showed that the haemoglobin of people with sickle cell anaemia behaves differently in an electric field from normal haemoglobin. They called it a "molecular disease", the first time an illness was traced to a change in a single molecule. In 1956 Vernon Ingram showed that sickle cell haemoglobin differs from normal in one small part of the protein, and in 1957 he traced this to a single amino acid, a valine where there should be a glutamic acid, which comes from one changed letter in the DNA.

## 1
Imagine a recipe book for building a person, copied out by hand a very long time ago. Most copies of a recipe have tiny harmless slips: "teaspoon" for "tablespoon" in a cake that does not mind. Now and then, a slip lands in a recipe where it matters, such as "a pinch of salt" changed to "a cup". The dish is ruined.

DNA works like that. A gene is a recipe for one protein. If a single letter is changed in a key place, the protein may not fold, or may do the wrong job, and the body part that depends on it goes wrong. When the changed recipe is passed from parent to child, we call the illness an **inherited disorder**.

Not every illness comes from one slip. Some come from lots of small differences adding up, together with how you live.

?? Why can one changed letter in DNA cause a serious illness?
- Because every letter is used in every part of the body.
- *Because it can alter a protein that the body needs, so that it no longer does its job.
- Because DNA letters are always inherited from the grandparents.
- It cannot; only whole chromosomes matter.
>> A gene is the instructions for a protein, and a change in the right place can stop that protein working.

## 2
An **inherited disorder** is an illness caused, wholly or partly, by a change in DNA that can be passed down. There are three broad kinds:

- **Single-gene (Mendelian)**: one gene is changed, and the pattern of who gets ill follows the rules of [[inheritance]]. Examples are cystic fibrosis, sickle cell disease and Huntington's disease.
- **Chromosome disorders**: a whole chromosome or large piece is extra or missing, as in Down syndrome (an extra copy of chromosome 21) ([[chromosomes]]).
- **Complex (polygenic) conditions**: many genes each add a small push, together with surroundings, as in type 2 diabetes and heart disease ([[polygenic]], [[heritability]]).

**How it passes on.**

- **Recessive**: both copies of the gene must be changed. Two healthy **carriers** can have an affected child.
- **Dominant**: one changed copy is enough.
- **X-linked**: the gene is on the X chromosome, so males are more often affected.

A change is called a **mutation**, or a variant, and may be inherited or may arise new ([[mutation]]).

**Why it matters today.** Newborn screening and carrier tests look for inherited disorders so that families and doctors can act early. In phenylketonuria (PKU), a baby who lacks an enzyme can be kept well by a special diet if the condition is found in the first days of life.

**How to think about it.** Genes load the dice but do not roll them. For single-gene disorders the dice are heavily loaded. For most common illnesses ([[health-disease]], [[genes-behaviour]]) each gene makes a small difference.

?? Two healthy people are both carriers of a recessive condition. What is the chance a child is affected?
- 0%
- *25%
- 50%
- 100%
>> Each parent passes on the changed copy half the time, and both must do so: one half times one half is one quarter.

## 3
**Counting the chances.** Each carrier has one normal copy (N) and one changed copy (c). A child receives one copy from each parent.

| | Father passes N | Father passes c |
|---|---|---|
| **Mother passes N** | NN, unaffected | Nc, carrier |
| **Mother passes c** | cN, carrier | cc, **affected** |

So: 1 in 4 unaffected non-carriers, 2 in 4 carriers, 1 in 4 affected. This applies to every child separately, like flipping a coin each time.

**From carrier rate to illness rate.** Cystic fibrosis is caused by changes in a gene called *CFTR*. In people of northern European descent, about 1 in 25 are carriers. For a couple chosen at random:

$$P(\text{both carriers}) = \frac{1}{25} \times \frac{1}{25} = \frac{1}{625}$$

$$P(\text{affected child}) = \frac{1}{625} \times \frac{1}{4} = \frac{1}{2500}$$

That agrees well with the observed rate of roughly 1 in 2,500 to 3,500 births in that group. Most carriers never know, because they are healthy.

**Sickle cell, in letters.** In the haemoglobin gene, the sixth codon reads GAG, which means glutamic acid. One letter change makes it GTG, which means valine ([[genetic-code]]). That one swap makes the haemoglobin stick together when oxygen is low, bending red blood cells into sickles. Carriers have some sickle haemoglobin but also normal, and are protected against severe malaria, which helps explain why the change is common where malaria is.

**Dominant condition.** Huntington's disease needs just one changed copy. A person with it has a 50% chance of passing it to each child.

?? In the cystic fibrosis example, if carriers were 1 in 50 instead of 1 in 25, what would the chance of an affected child be for a random couple?
- 1 in 2,500
- 1 in 5,000
- *1 in 10,000
- 1 in 25,000
>> Both carriers is 1/50 × 1/50 = 1/2,500, and a quarter of those children are affected: 1/10,000.

## 4
**Under the hood (specialist)**

**Types of change.**

- **Missense**: one amino acid is swapped (sickle cell).
- **Nonsense or frameshift**: the protein is cut short.
- **Deletion**: in the common cystic fibrosis change, three letters are missing, so one amino acid (phenylalanine at position 508, "F508del") is lost, and the protein is misfolded.
- **Repeat expansion**: Huntington's disease is caused by a stretch of CAG repeats in the *HTT* gene. About 36 or more repeats cause disease, and the longer the repeat, the earlier it tends to start.
- **Regulatory**: changes outside genes that affect when and how much a gene is used ([[gene-regulation]]).

**Why the same change can look different in different people.**

- **Penetrance**: the share of people with a change who show the illness. It is incomplete for many conditions.
- **Expressivity**: how severe it is in those who have it.
- **Modifier genes and environment**: for example, other genes alter the course of cystic fibrosis lung disease.
- **Dominant-negative and haploinsufficiency**: a faulty protein can poison the normal one, or half the normal amount may not be enough.

**Finding the gene.** Tsui, Collins, Riordan and colleagues located the cystic fibrosis gene in 1989 by tracing markers through affected families, a method called linkage analysis, and then narrowing down. Today, sequencing a patient's exome or genome ([[sequencing]], [[genomics]]) is often the first step, and clinical labs grade each variant as pathogenic, likely pathogenic, of uncertain significance, likely benign or benign, following guidelines from the American College of Medical Genetics and the Association for Molecular Pathology (Richards and colleagues, 2015).

**Where AI meets it.** The most active meeting point is judging variants. Most people's genomes include changes that no one has seen before, and each must be sorted. Models trained on the evolutionary record and on protein structure, such as AlphaMissense (Cheng and colleagues, 2023), score how likely each single amino-acid change is to be harmful, and were applied to the whole set of such possible changes in human proteins ([[protein-folding]], [[protein-structure]], [[transformer]]). Other systems, such as DeepGestalt (Gurovich and colleagues, 2019), read photographs of faces to suggest rare genetic syndromes. These scores are evidence to be weighed with family and lab results, not diagnoses. The caution is that models learn from the data they are given, and the data are biased towards well-studied groups.

?? What is "penetrance"?
- How severe an illness is in those who have it.
- *The share of people with a given gene change who actually show the illness.
- The number of repeats in a gene.
- The rate at which a mutation arises.
>> Some people carry a disease-causing change and never become ill; penetrance measures how often it shows.

## 5
**Open problems in the field.**

- **Variants of uncertain significance.** Many variants found in tests cannot yet be called harmful or harmless, which leaves patients and doctors in doubt. Large-scale experiments that test thousands of variants at once in cells are being used to settle them.
- **Missing diversity.** Popejoy and Fullerton (2016) pointed out that most genetic studies draw on people of European ancestry, so tests work less well, and give more uncertain results, for others.
- **Treating the cause.** Gene therapy has begun to work: Zolgensma, approved in the United States in 2019, delivers a working copy of the *SMN1* gene to infants with spinal muscular atrophy. Gene editing is entering clinics for blood disorders ([[gene-editing]]). For most inherited disorders, treatment is still managing symptoms.
- **Complex traits.** The many small effects behind common illness are hard to turn into reliable personal risk estimates, and scores are weaker for people unlike those in the original studies.
- **Ethics of screening.** Newborn and carrier testing, and testing embryos before pregnancy, raise questions about consent, privacy, what to test for and the lives of people with disabilities. Views differ widely, and disability-rights groups and clinicians often hold differing positions.

**Open problems where it meets AI.**

- **Ground truth.** Variant-effect models are scored against databases that are themselves incomplete and sometimes wrong.
- **Explaining the score.** A clinician needs to know why a variant is predicted harmful, not only that it is.
- **Fair performance** across ancestries, since training data differ.

Still unknown: how to read, for any one person, what their DNA means for their health.

?? What did Popejoy and Fullerton (2016) point out about genetic studies?
- That they are all too expensive.
- *Most of the people studied have European ancestry, which makes results less reliable for others.
- That genes never affect disease.
- That studies are only done in animals.
>> Narrow samples leave gaps in what tests and models can tell people from other groups.

@@ genetic-modification
say: Moving or changing genes in crops and animals can give them new traits.
mixup: Genetic modification is not the same as breeding, and it is not the same as gene editing. Breeding mixes whole genomes of the same or close species; modification adds or changes particular genes, sometimes from a different species. A GM organism is not automatically unsafe or safe: each is judged on the trait and the evidence.
real: In 1978 scientists at Genentech and the City of Hope made human insulin by putting synthetic human insulin genes into the bacterium *E. coli*, which then made the hormone. In 1982 the US regulator approved the resulting product, Humulin, the first medicine made by recombinant DNA technology. Before that, insulin came from the pancreases of cattle and pigs.

## 1
Imagine a tiny factory that only knows how to make one thing. You hand it a new instruction card from a different factory and slot it in. Soon it is making something it never could before.

Genes are instruction cards, and every living thing reads the same alphabet. So a gene for a useful protein can be cut out of one organism and placed in another, which reads it and makes the protein. A bacterium given the human gene for insulin makes human insulin. A plant given a gene from a soil bacterium makes its own insect poison, harmless to people, so it needs fewer sprays.

An organism whose DNA has been altered this way is called **genetically modified** (GM).

?? Why can a gene from one species work in another?
- Because all species have the same genes.
- *Because nearly all living things read DNA with the same genetic code.
- Because the gene changes into a new gene on arrival.
- It cannot; GM never works.
>> The code that turns DNA letters into amino acids is shared, so a transferred gene can be read.

## 2
**Genetic modification** means changing an organism's DNA by adding, removing or altering genes with laboratory methods, instead of through breeding. A gene that is added from another species is called a **transgene**, and the result is a **transgenic** organism.

**The usual steps.**

1. **Find the gene** for the wanted trait.
2. **Cut and join**: enzymes cut DNA at chosen sites and join pieces ([[enzymes]], [[dna-structure]]).
3. **Deliver** the DNA to cells, using a bacterium, a virus, a tiny gold particle shot into the cell, or an electric pulse.
4. **Select** the cells that took it up, then grow them into whole organisms or cultures.
5. **Test** that it works and is safe.

**Why it works.** All life shares one genetic code ([[genetic-code]]), so a gene still means the same thing in a new home, though signals that control the gene may need adjusting ([[gene-regulation]]).

**Where you meet it.** GM crops, insulin made by bacteria and glowing lab animals all come from moving genes between species. Other examples are enzymes for cheese and laundry made by microbes, virus-resistant papaya and Bt cotton, and vitamin A enriched "golden rice".

**Not the same as** [[gene-editing]], which makes changes within an organism's own DNA, often without adding anything foreign. Nor is it the same as selective breeding, which has changed crops and animals for thousands of years but works with the genes a species already has.

?? What is a transgene?
- A gene that has been switched off.
- *A gene that has been transferred into an organism from another species.
- A gene found only on the X chromosome.
- A gene that mutated by itself.
>> The prefix means across: the gene crossed from one species into another.

## 3
**A worked example: making a recombinant plasmid.** A plasmid is a small ring of bacterial DNA that bacteria are happy to copy. Restriction enzymes cut DNA at short, specific sequences. The enzyme *EcoRI* recognises GAATTC and cuts between G and A on each strand:

```
5' ...G | AATTC... 3'
3' ...CTTAA | G... 5'
```

Each cut leaves a short single-stranded overhang, AATT, called a "sticky end". Any two pieces cut by the same enzyme have matching ends, so they stick together, and the enzyme **ligase** seals them.

1. Cut the human gene's DNA and a plasmid with *EcoRI*.
2. Mix them. The gene's sticky ends pair with the plasmid's.
3. Add ligase to make one closed ring.
4. Put the plasmid into *E. coli*, which copies it as it divides.

**How often will EcoRI cut?** A particular six-letter sequence has a chance of $(1/4)^6 = 1/4096$ at any position. In a DNA piece of 5,000 letters, expect about $5000/4096 \approx 1.2$ sites. So a plasmid of that size is cut about once, which opens the ring neatly. That is why such enzymes are useful.

**Finding the cells that worked.** The plasmid also carries a gene for resistance to an antibiotic. Spread the bacteria on a plate containing the antibiotic: only those that took up a plasmid grow. Each colony is a clone, and can be grown in huge tanks to make the protein.

**For plants.** The soil bacterium *Agrobacterium tumefaciens* naturally moves a stretch of its DNA into plant cells. Scientists replace the harmful part of that stretch with the gene they want.

?? About how many EcoRI sites would you expect in 8,192 random DNA letters?
- 1
- *About 2
- 8
- 64
>> The chance per position is 1/4096, and 8,192 / 4,096 = 2.

## 4
**Under the hood (specialist)**

**Why a transgene may not work.**

- **Regulation**: the gene needs a promoter that is active in the target tissue, such as a plant virus promoter for a crop.
- **Codon use**: different species prefer different codons for the same amino acid, so genes are often rewritten to match the host's preferences without changing the protein.
- **Folding and processing**: bacteria cannot add the sugars or cut the precursor proteins the way human cells do, which is why some medicines are made in yeast or mammalian cells.
- **Position**: where the DNA lands in the genome changes how strongly it is used.

**Tools.** Besides restriction cloning, researchers use Gibson assembly and Golden Gate assembly to join several pieces in one step; blue-white screening (a colour test for whether the insert interrupted a marker gene); selection markers; reporter genes such as green fluorescent protein from jellyfish, first expressed in a worm by Chalfie and colleagues in 1994.

**Famous cases.**

- *Bt crops*: genes from the soil bacterium *Bacillus thuringiensis* for proteins toxic to certain insect larvae, sold in the United States from 1996.
- *Golden rice*: Ye and colleagues (2000) added genes so that rice grains make beta-carotene, a source of vitamin A.
- *Herbicide-tolerant* soy and maize.
- *AquAdvantage salmon* with a growth hormone gene, approved in the United States in 2015.

**Safety and rules.** A 2016 report by the US National Academies of Sciences reviewed the evidence and concluded that the GM crops on the market were no more risky for health than conventional ones. It also found mixed environmental effects: Bt crops cut insecticide use in some places, while herbicide-tolerant crops were followed by herbicide-resistant weeds. Rules differ: the European Union regulates by process and labels GM food, while the United States regulates mainly by product.

**Where AI meets it.** The link is real but not central. Predicting whether a designed gene will work in a new host is a sequence problem, and models of codon use and of protein function guide the design ([[language-model]], [[protein-folding]]). Protein models can propose enzyme variants with changed properties, and researchers then build and test the best ones in the lab. Machine learning is also used to pick gene targets for crops. But nothing in the model replaces the experiment: a designed gene still has to be built, put into cells and tested. The analogy of an "instruction card" is useful for beginners but loose, since a cell is not a computer and the same gene behaves differently in different hosts.

?? Why are genes sometimes rewritten before being put into a new host?
- To make the gene longer.
- *The host prefers different codons for the same amino acid, so matching them helps the gene to be used well.
- To change the protein it makes.
- Because DNA wears out.
>> The code has several words for the same amino acid, and each species favours some of them.

## 5
**Open problems in genetic modification.**

- **Public trust and governance.** Scientific bodies have reviewed the safety evidence many times, yet public worry is high in some countries. The positions are not all about safety. Some concerns are about ownership of seeds and patents, about the spread of a few crop varieties, about labelling and a person's right to choose, and about whether the technology addresses causes of hunger. Supporters point to reduced insecticide use, higher yields and lifesaving medicines. These are questions of values and economics as well as of science.
- **Gene drives.** A gene drive is a set of genes that spreads through a wild population faster than normal inheritance. Teams working on malaria mosquitoes have shown that drives can suppress lab populations. Whether and how to release one, who decides, and how to reverse it, are open.
- **Recoded and synthetic life.** Gibson and colleagues (2010) built a bacterial genome from chemical pieces and put it in a cell. Fredens and colleagues (2019) made *E. coli* with a synthetic genome rewritten to use 61 of the 64 codons. Later work (Robertson and colleagues, 2021) found that a further-recoded strain resisted viruses that rely on the standard code. Whether whole organisms can be designed from scratch is an open research aim.
- **Containment.** Preventing engineered genes from spreading to wild relatives is a continuing worry.

**Open problems where it meets AI.**

- **Predicting a transgene's behaviour** in a new organism from sequence alone is only partly solved.
- **Design with safeguards.** As design tools get stronger, how to check that designs are safe, and prevent misuse, is under discussion.

The field has a history of self-restraint: in 1975, scientists met at Asilomar in California to agree on safety rules for recombinant DNA before much of the work had been done.

Still unknown: how well we can predict the full effect of a new gene on an organism, and on the ecosystem around it.

?? What did the 2016 US National Academies report conclude about GM crops on the market?
- They were proved harmful to health.
- *They were not shown to be more risky to health than conventionally bred crops, with mixed findings for the environment.
- They had no effect on farming.
- They only affect animals.
>> The report looked at long-term data and found no added health risk, but noted varied environmental outcomes.

@@ genomics
say: Comparing whole genomes shows which genes are shared between species and which are unique.
mixup: Sharing genes is not the same as being nearly the same animal. People share most of their gene families with a banana, because all cells need the same basic machinery, and differ from chimpanzees by only about 1 to 2 percent in aligned DNA letters. The headline percentages depend on what is counted.
real: The first draft of the human genome was published in 2001 and the sequence was declared essentially complete in 2003. Around 2002 the mouse genome was published and the comparison showed that about 99 percent of mouse genes have a counterpart in the human genome. Nearly twenty years later, in 2022, the Telomere-to-Telomere consortium reported the first truly gap-free human sequence, adding about 200 million letters that earlier versions had missed.

## 1
Take two cookbooks written by different chefs in different countries. Lay them side by side. Many pages will share ingredients and steps: how to boil rice, how to make dough. Others will be unique to one chef or one country.

A **genome** is the whole instruction book of a living thing, written in DNA. **Genomics** is the study of whole genomes, and a big part of it is laying them side by side. A human, a mouse and a banana all need to build cells, copy DNA and release energy from food, so their books share many pages. The human and the mouse also share how to build a body with a backbone, a heart and a brain, so they share much more.

By laying genomes next to each other, we can see which pages are old and shared, and which are new and special.

?? Why do a human and a banana share many genes?
- A banana is a type of mammal.
- *All cells need the same basic machinery, so genes for it have been kept since a distant common ancestor.
- Humans got their genes from bananas.
- They do not share any genes.
>> Genes for the basic jobs of a cell are so useful that evolution has preserved them across all living things.

## 2
A **genome** is all the DNA of an organism ([[chromosomes]]). **Genomics** reads whole genomes ([[sequencing]]) and compares them.

**What comparison shows.**

- **Shared genes** are probably old: a gene found in people, mice and bananas was likely in their common ancestor over a billion years ago.
- **Unique genes** point to what is special about a group: genes for hair and milk in mammals, for flowers in plants.
- **Differences in letters** act as a clock for how long ago two species split ([[molecular-clock]]) and as a family tree ([[phylogeny]]).
- **Conserved stretches**, kept unchanged through long periods, probably matter, even outside genes.

**Some sizes.** The human genome has around 3.1 billion letters and roughly 20,000 genes that code for proteins. The mouse has about 2.7 billion letters. The banana has about 520 million letters and around 36,000 genes. Genome size is not a score for complexity: many plants and amphibians have far more DNA than people.

**Why it matters today.** Comparing genomes helps find genes behind diseases, since a gene that is the same in people and mice can be studied in mice ([[genetic-disease]]), and to follow how germs and species are related ([[viruses]], [[personalised-medicine]]). Public health labs sequence the genomes of viruses to track outbreaks.

**How to think about it.** Evolution copies, edits and reuses. Genomics reads the copy history from the present-day books.

?? What do conserved DNA stretches suggest?
- That they are broken genes.
- *That they probably do something useful, since natural selection has kept them unchanged.
- That they were made recently.
- That they are the same size in all species.
>> Changes in important stretches tend to be harmful and removed, so they stay the same over millions of years.

## 3
**Percent identity by hand.** Align short pieces of the same gene from three species and count the letters that match.

| Position | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Human | A | T | G | G | C | C | T | T | A | G | G | C |
| Mouse | A | T | G | G | C | A | T | T | A | G | G | C |
| Banana | A | T | G | A | C | C | T | T | C | G | G | A |

- Human against mouse: one mismatch (position 6), so 11 of 12 match: $11/12 \approx 92\%$.
- Human against banana: mismatches at positions 4, 9 and 12, so 9 of 12 match: $9/12 = 75\%$.

The mouse is closer to us, as expected. (These strings are made up to show the method; real genes are thousands of letters long.)

**Proteins are more conserved than DNA letters.** Several different codons can spell the same amino acid, so some changes do not alter the protein ([[genetic-code]]). A famous example is histone H4, a protein that packs DNA. Between a pea and a cow, it differs at only two of its 102 amino acids, after more than a billion years of separate evolution. It works so closely with DNA that almost any change is harmful.

**Interpreting "we share 98.8% of our DNA with chimps".** That figure counts single-letter differences in the parts that can be lined up. Counting insertions, deletions and duplicated regions, the difference is larger, perhaps 4 to 5 percent in total. And a few small differences, especially in the way genes are switched on, can have large effects ([[gene-regulation]]).

**"Half of our genes are shared with bananas"** is a popular line that is loose. A substantial share of human genes have a recognisable relative in plants, most for basic cell jobs, but what counts as "shared" depends on how similar a match must be.

?? In the table, how similar is the human piece to the banana piece?
- 92%
- 83%
- *75%
- 25%
>> Nine of twelve letters match, which is 75%.

## 4
**Under the hood (specialist)**

**Reading and assembling.** Short-read machines (such as Illumina) produce billions of 100 to 300-letter reads that are cheap and accurate; long-read methods (PacBio, Oxford Nanopore) read tens of thousands of letters at once and can span the repeats that break short reads. Assembly stitches reads into long sequences. Repeats are why the first human "complete" genome took until 2022.

**Genes as relatives.** Two copies of a gene in different species that come from one ancestral gene at the time the species split are **orthologs**. Copies that arose within one genome by duplication are **paralogs**. Orthologs usually keep the same job; paralogs may take on new ones. To find orthologs, researchers use **reciprocal best hits**: gene A in human matches gene B in mouse best, and gene B matches gene A best. Alignment tools such as BLAST score matches and give an **E-value**, the number of matches that good you would expect by chance in a search of that size. The smaller, the more convincing.

**Gene order.** Even when letters have changed, genes often stay in the same order along chromosomes between related species. This is called **synteny**, and it helps in sorting out orthologs and rearrangements.

**Quick comparison with k-mers.** Instead of alignment, one can break each sequence into short words of length $k$ and compare the sets:

```python
def kmers(seq, k=4):
    return {seq[i:i+k] for i in range(len(seq) - k + 1)}

def jaccard(a, b, k=4):
    A, B = kmers(a, k), kmers(b, k)
    return len(A & B) / len(A | B)

print(jaccard("ATGGCCTTAGGC", "ATGGCATTAGGC"))   # human vs mouse piece from the table
```

Tools such as Mash use this idea, with random sampling, to compare thousands of genomes quickly.

**What genomes cannot tell directly.** A gene's job, when and where it is switched on, and the effect of a variant. For these, researchers add maps of gene activity, protein structures and experiments. The ENCODE project (2012) reported biochemical activity for much of the genome, and critics (Graur and colleagues, 2013) argued that activity is not the same as useful function.

**Where AI meets it.** Genomes look like text, a very long string over a four-letter alphabet, so language-model ideas have been tried on them ([[language-model]], [[transformer]], [[tokens]]). DNABERT (Ji and colleagues, 2021) and the Nucleotide Transformer (Dalla-Torre and colleagues) were trained to predict missing stretches of DNA. Enformer (Avsec and colleagues, 2021) predicts gene activity from sequence over very long distances. Evo (Nguyen and colleagues, 2024) was trained on millions of microbial and viral genomes and can score and generate sequences. The analogy is loose: DNA has no spaces or sentences, important signals can lie a hundred thousand letters from the gene they control, and "the next letter" is not the main thing biologists want to know. Comparing genomes also fed AI in the other direction: the protein-structure models behind [[protein-folding]] learn from alignments of related proteins across species.

?? What are orthologs?
- Genes made by copying within one genome.
- *Genes in different species that descend from one gene in their last common ancestor.
- Genes that are always identical.
- Genes found only in bananas.
>> Orthologs are separated by speciation, so they usually keep the same function.

## 5
**Open problems in genomics.**

- **What does non-coding DNA do?** Only about 1 to 2 percent of the human genome codes for proteins. How much of the rest has a useful function is argued: ENCODE (2012) and its critics, such as Graur and colleagues (2013), hold different views on what counts as function.
- **Genomes of many species.** The Zoonomia project (2023) compared the genomes of 240 mammals and used the differences to mark which stretches of the human genome are conserved, and so likely to matter, helping to flag variants behind disease. The Earth BioGenome Project aims to sequence all known eukaryotic species, a goal that will take years.
- **One genome is not enough.** People differ, and a single reference leaves out variation. In 2023 the Human Pangenome Reference Consortium (Liao and colleagues) published a first reference built from 47 people of diverse ancestry, and showed that it captured variation that the old single reference had missed.
- **From sequence to meaning.** Predicting what a changed letter does to a cell is still hard.

**Open problems where it meets AI.**

- **Long-range effects.** Models that can use hundreds of thousands of letters of context, and still be right about which distant switch controls a gene, are an active aim.
- **Evaluation.** It is hard to know whether a DNA language model has learned biology or just local patterns, and results depend on the tests chosen.
- **Fairness.** Most genomes used for training come from a small set of populations ([[data-bias]]).

Still unknown: how much of each genome is doing something we have not yet found, and how to predict traits from sequence alone.

?? What was new about the 2023 human pangenome reference?
- It was built from a single person.
- *It was built from many people of diverse ancestry, so it captures variation a single reference misses.
- It contained only mouse DNA.
- It replaced the need for sequencing.
>> One reference genome hides differences between people; a pangenome includes them.

@@ glia
say: Glial cells feed, insulate and clean up around neurons, and they also shape how signals pass, so the brain is more than its neurons.
mixup: Glia are not just glue or "filler", and there are not ten of them for every neuron, a figure repeated for decades. Counts suggest roughly one glial or other non-neuronal cell per neuron in the human brain, and many glia take an active part in signalling and in wiring.
real: In 2009 Frederico Azevedo, Suzana Herculano-Houzel and colleagues counted the cells in four human brains by dissolving the tissue and counting the nuclei in the resulting soup. They found about 86 billion neurons and about the same number of other cells, so the ratio is close to one to one. This overturned the figure of ten glia for every neuron found in many textbooks, which had no clear source.

## 1
A theatre show has actors on stage, and the audience watches them. But the show only happens because of the people you cannot see: the ones who build the set, run the lights, clean up after, bring in food and keep the actors safe.

In the brain, the **neurons** are the actors, sending messages as tiny electrical pulses. The **glial cells** (glia) are everyone else. Some wrap wires in an insulating coat so that messages travel fast. Some feed neurons and wash away their waste. Some are on patrol like a clean-up and security team, eating dead cells and germs. And some help decide which connections stay strong.

So when we think about thinking, we should not forget the crew.

?? What does the insulating layer around a neuron's wire do?
- It stores memories.
- *It lets electrical signals travel much faster along the wire.
- It makes the neuron grow.
- It cleans the brain.
>> Insulation (myelin) speeds up signals by forcing them to jump along the wire.

## 2
**Glia** are the non-neuron cells of the nervous system. There are several types, and each has a different job ([[living-neuron]], [[tissues-organs]]):

| Type | Where | Main jobs |
|---|---|---|
| **Astrocytes** | Brain and spinal cord | Feed neurons, tidy up chemicals around synapses, help control blood flow, shape connections |
| **Oligodendrocytes** | Brain and spinal cord | Wrap axons in **myelin**, the insulating sheath |
| **Schwann cells** | Nerves outside the brain | Make myelin there, and help nerves repair |
| **Microglia** | Everywhere in the brain | Immune cells that remove debris, germs and unneeded synapses |

**What they add.** Neurons cannot work without them: neurons need steady chemical surroundings and fuel, fast wiring and a clean-up service. And glia are not only support: they take up and release chemicals at synapses ([[synapse]], [[neurotransmitters]]) and take part in learning ([[synaptic-plasticity]]).

**Why it matters today.** Damage to the insulating myelin layer causes diseases such as multiple sclerosis, in which the body's own immune system attacks myelin and signals slow or fail. Glia are studied in injury and ageing, and in diseases such as Alzheimer's, where microglia respond to damage.

**How to think about it.** The brain is a community of cells, not a network of neurons alone. Models of the brain that include only neurons leave out half the cells ([[neuron]], [[brain-energy]]).

?? Which glial cell is the brain's resident immune cell?
- Astrocyte
- Oligodendrocyte
- *Microglia
- Schwann cell
>> Microglia patrol the brain, clear debris and respond to damage or infection.

## 3
**Why insulation matters: a calculation.** A signal in an unmyelinated axon travels at about 1 metre per second. In a thick myelinated axon, it can reach up to about 100 metres per second.

Time for a signal to travel 1 metre (about the distance from the spinal cord to a toe in a tall person):

| Axon | Speed | Time for 1 m |
|---|---|---|
| Unmyelinated | 1 m/s | 1 s |
| Myelinated | 100 m/s | 0.01 s |

A one-second delay between stubbing a toe and feeling it would make quick movement impossible. Myelin makes the difference a hundredfold.

**How the speed-up works.** Myelin covers the axon in sections, with small gaps between them called **nodes of Ranvier**. The electrical pulse is regenerated only at the gaps and jumps from one node to the next. This is called **saltatory conduction**, from the Latin for "to leap". Bigger wire and more insulation both mean faster signals.

**What goes wrong.** In multiple sclerosis, the immune system damages myelin in patches. The jumping fails, signals slow or stop, and symptoms such as weakness, vision problems and numbness follow, depending on which nerves are hit.

**Counting the cells.** If the brain has 86 billion neurons and about 85 billion other cells, the share of neurons is $86 / (86 + 85) \approx 50\%$. The old claim of 10 glia per neuron would have made neurons only about 9% of cells.

?? If a myelinated axon carries signals at 50 m/s, how long does a signal take to travel 2 metres?
- 0.4 s
- *0.04 s
- 4 s
- 0.004 s
>> Time is distance over speed: 2 m divided by 50 m/s is 0.04 seconds.

## 4
**Under the hood (specialist)**

**Myelin design.** The ratio of an axon's width to the width of the axon plus its myelin, the **g-ratio**, is around 0.6 to 0.7 in much of the nervous system, which theory (Rushton, 1951) predicts as near-optimal for speed. Oligodendrocytes can each wrap segments of many axons; Schwann cells wrap just one segment of a single axon.

**Astrocytes** do several jobs:

- **Clearing glutamate** from the synapse with transporters on their surface, preventing overactivity that damages neurons.
- **Buffering potassium**, which builds up outside neurons when they fire.
- **Feeding neurons**: the astrocyte-neuron lactate shuttle idea (Pellerin and Magistretti, 1994) proposes that astrocytes take up glucose and pass lactate to active neurons. It remains debated how large the effect is.
- **The tripartite synapse** (Araque and colleagues, 1999): the synapse as three parts, the two neurons and the astrocyte that wraps it. Astrocytes respond to neurotransmitters with calcium signals.

Whether astrocytes themselves release transmitters that change how neurons fire, called gliotransmission, is controversial; some studies report clear effects and others do not reproduce them.

**Microglia** prune connections in development. Schafer and colleagues (2012) found that microglia engulf synapses that are marked for removal, in a process that depends on activity and on immune proteins. Genes linked to risk of Alzheimer's disease are active in microglia, such as *TREM2*.

**Myelin and learning.** McKenzie and colleagues (2014) showed that new myelin-making cells are needed for mice to learn a motor task. Gibson and colleagues (2014) showed that neurons' activity increases the production of myelin-forming cells. So myelin is adjusted by experience.

**Where AI meets it.** The connection to AI is speculative, but it exists. Standard artificial neural networks have only "neurons", and the brain has about as many glia. Kozachkov, Kastanenka and Krotov (2023) proposed that networks of neurons and astrocytes could carry out the same computation as attention in a transformer, using the slow calcium signals of astrocytes ([[attention]], [[transformer]], [[hopfield-attention]]). It is a theoretical model, not a finding that the brain does this. Another loose parallel is cost: the brain's support systems consume a large share of its energy ([[brain-energy]]), as do the chips and cooling around an AI model. We cannot say that glia-like parts would improve artificial networks.

?? What does the "g-ratio" describe?
- The number of glial cells per neuron.
- *The ratio of an axon's width to the width of the axon plus its myelin.
- The speed of a signal.
- The amount of glucose a neuron uses.
>> Myelin thickness relative to the axon is tuned to give fast conduction.

## 5
**Open problems in glial biology.**

- **What do astrocytes compute?** Whether gliotransmission exists at normal levels, and whether astrocyte calcium waves carry information or only reflect activity, is argued, and results depend on the tools and preparations used.
- **Adaptive myelination.** McKenzie and colleagues (2014) and Gibson and colleagues (2014) tied myelin growth to learning in mice. How myelin changes tune the timing of signals in circuits, and whether this matters for people learning skills, is under study.
- **Disease.** In multiple sclerosis, treatments reduce the immune attack but repairing myelin is still hard. In Alzheimer's disease, whether microglia mostly protect the brain or contribute to harm probably depends on the stage.
- **Clean-up.** Iliff and colleagues (2012) described a "glymphatic" system in which fluid flows along vessels, helped by astrocytes, to clear waste during sleep ([[sleep-brain]]). The size and even the direction of this flow remain debated.

**Open problems where it meets AI.**

- **Is anything missing from our models?** Whether adding glia-like slow, local control to artificial networks would help them learn, or only add complexity, is untested at scale.
- **Brain-inspired claims** need careful testing: showing that a network can do a computation is not evidence that the brain does it.
- **Data.** Large brain maps, called connectomes, mostly trace neurons, and glia are only now being added.

Still unknown: how much of how we think depends on cells that do not themselves fire, and whether a full account of the brain can ignore them.

?? What did Azevedo and colleagues (2009) find about the glia-to-neuron ratio in the human brain?
- About ten glia for each neuron.
- *Roughly one non-neuronal cell for each neuron.
- No glia at all.
- Many more neurons than glia.
>> They counted nuclei in whole human brains and found about 86 billion neurons and about the same number of other cells.

@@ habitats
say: A population is one species in one place, and a habitat is where it lives.
mixup: A habitat is not just a place on a map. It is the set of conditions a species needs there: food, water, shelter, the right temperature and the right neighbours. A site can look green and still be useless to a species if one of those is missing.
real: China's fourth national giant panda survey, reported in 2015, counted 1,864 wild giant pandas, up from 1,596 in the survey of 2003, after years of protecting and reconnecting the bamboo forests where they live. In 2016 the International Union for Conservation of Nature moved the species from Endangered to Vulnerable. Habitat protection did most of the work, and the IUCN warned that climate change could shrink their habitat again.

## 1
Think of a street with a bakery, a school, a park and a bus stop. A family can live there happily because everything it needs is close by. Move the same family to a street with no shops and no bus, and life gets hard, even if the houses look the same.

A **habitat** is the street where a species lives: the place with the food, water, shelter and conditions it needs. A **population** is all the members of one species who live there, such as every red squirrel in one forest.

Different species need different streets. A polar bear needs sea ice. A cactus needs dry soil and lots of light. An otter needs clean running water with fish in it. If the street is changed, say by cutting the forest or draining the pond, the people who lived there must move, or they do not survive.

?? What decides where a species can live?
- Only its colour.
- *Whether the place has the food, shelter, climate and other conditions it needs.
- Only how many predators there are.
- The country's borders.
>> A species survives where its needs are met and its limits are not exceeded.

## 2
A **habitat** is the type of place, with its physical and living features, where a species lives: a pond, a coral reef, a pine forest ([[life-features]]). A **population** is all the members of one species living in one area at the same time. Several populations of different species living together in a habitat make a **community**; the community plus its surroundings is an **ecosystem**.

**What shapes where a species lives.**

- **Climate and physical conditions**: temperature, water, light, salt, soil.
- **Resources**: food, nesting places, mates.
- **Other species**: predators, competitors, and partners such as pollinators ([[competition-symbiosis]], [[food-webs]]).
- **History and barriers**: mountains, seas and roads can stop species reaching places that would suit them.

**The size of a population** changes as individuals are born, die, arrive and leave, and is held in check by what the habitat can supply ([[population-growth]]).

**Why it matters today.** Conservation planners map habitats to decide where to protect land and to track changes in wildlife. Loss and breaking up of habitat is the leading cause of species decline ([[extinction]], [[biodiversity]]).

**How to think about it.** Ask two questions about any species: what does it need, and where are those things found together? A habitat is the answer to the second question. Change the answer, and the population changes ([[succession]], [[climate-life]]).

?? Which is the best description of a population?
- All the animals in a forest.
- *All the individuals of one species living in one area.
- Every living thing in a pond.
- The whole of a species across the planet.
>> A population is one species in one place, so "all the frogs in this pond" is a population.

## 3
**Counting a population: mark and recapture.** You cannot count every animal, but you can estimate. Catch some, mark them harmlessly, release them, and later catch a second sample.

Suppose you catch and mark $M = 50$ beetles in a woodland. A week later, you catch $C = 40$ beetles and find $R = 8$ of them marked. The marked share of the second sample estimates the marked share of the whole population:

$$\frac{R}{C} = \frac{M}{N} \quad\Rightarrow\quad N = \frac{M \times C}{R} = \frac{50 \times 40}{8} = 250$$

About 250 beetles. If the woodland is 5 hectares, that is about 50 per hectare. This (the Lincoln-Petersen method) assumes the marked animals mix back in, none die or move away, and marking does not change how easy they are to catch.

**Scoring a habitat.** Rate each need from 0 (absent) to 1 (perfect). Compare two sites for a ground-nesting bird:

| Site | Food | Water | Cover | Average | Geometric mean |
|---|---|---|---|---|---|
| A | 1.0 | 1.0 | 0.1 | 0.70 | $(1.0 \times 1.0 \times 0.1)^{1/3} \approx 0.46$ |
| B | 0.6 | 0.6 | 0.6 | 0.60 | 0.60 |

Averaging says A is better. But the bird needs *all three*, and A has almost no cover, so it cannot nest. The geometric mean punishes a missing need and prefers B. Real habitat scores are built to reflect this rule of the **limiting factor**.

**Area and species.** Bigger areas hold more species. A common rule is $S = cA^{z}$, with $z$ often about 0.25 on islands. Cut a habitat patch to half its area: $0.5^{0.25} \approx 0.84$, so about 16% of species are expected to be lost in the long run. Cut it to a tenth: $0.1^{0.25} \approx 0.56$, so 44% are lost.

?? Using $N = M \times C / R$, you mark 30, then catch 60 and find 6 marked. What is the estimate?
- 18
- 36
- *300
- 360
>> 30 × 60 / 6 = 300.

## 4
**Under the hood (specialist)**

**Niche.** Hutchinson (1957) defined a species' niche as a region in a many-dimensional space of conditions and resources in which it can survive and reproduce. The **potential niche** is what it could use with no enemies; the **realised niche** is what is left once competitors and predators take their part. Gause (1934) grew two species of *Paramecium* in test tubes: each did well alone, but when put together, one drove the other out, which led to the idea of competitive exclusion.

**Populations in space.** Levins (1969) described a **metapopulation**: many small patches, each occasionally emptied by local extinction and refilled by colonists. If $p$ is the share of patches occupied, $c$ the colonisation rate and $e$ the extinction rate:

$$\frac{dp}{dt} = c\,p\,(1 - p) - e\,p, \qquad p^{*} = 1 - \frac{e}{c}$$

With $c = 0.5$ and $e = 0.2$, $p^{*} = 0.6$: 60% of patches stay occupied. If habitat loss cuts $c$ to 0.2, then $p^{*} = 0$ and the species vanishes from the network even though many patches remain. MacArthur and Wilson (1967) built their theory of island biogeography on similar ideas.

**Mapping habitats.** Species distribution models relate known sightings to climate and land cover to predict where else a species could live. A minimal version:

```python
from sklearn.linear_model import LogisticRegression
# X: each row is a site, columns like [mean_temp, rainfall, forest_cover]; y: 1 if the species was seen
model = LogisticRegression().fit(X_sites, y_present)
suitability = model.predict_proba(X_grid)[:, 1]   # chance of presence for each map cell
```

MaxEnt (Phillips and colleagues, 2006) became the standard for records of presence only. Remote sensing from satellites supplies the land cover.

**Pitfalls.** Sighting records come mostly from roads and cities, so models partly learn where people look. A species can occur in a place because it is a "sink" fed by a better area nearby, not because the place suits it.

**Where AI meets it.** The links are practical.

- **Counting and identifying.** Norouzzadeh and colleagues (2018) trained deep networks on millions of camera-trap pictures from the Serengeti and identified species with accuracy above 90 percent, which saved a great deal of volunteer labelling ([[cnn-architectures]], [[convolution]]). Sound models do the same for bird and whale recordings.
- **Mapping.** Machine learning on satellite images maps forests, wetlands and changes over time ([[segmentation]]). Models such as random forests are common in distribution modelling.
- **Limit.** Machine-learning models find patterns in the data they are given; where records are biased ([[selection-bias]]) the map is biased. Predicting where a species could live under a future climate also means going beyond the conditions in the data, which these models do poorly.

?? In the metapopulation model, what happens if habitat loss pushes the colonisation rate below the extinction rate?
- The species always thrives.
- *Occupancy falls to zero: the species dies out of the whole network, even if some patches remain.
- Extinction becomes impossible.
- Nothing changes.
>> When $c < e$, the formula $1 - e/c$ is negative, so the stable state is zero occupied patches.

## 5
**Open problems in the study of habitats.**

- **Species on the move.** Pecl and colleagues (2017) reviewed evidence that species across land and sea are shifting their ranges as the climate warms, creating new communities. Which species can keep pace, and what happens when they arrive among others, is hard to predict ([[climate-life]]).
- **Fragmentation.** Breaking habitat into pieces reduces populations and cuts connections. How much corridors help, and for which species, varies from study to study.
- **Limits of mapping.** Elith and Leathwick (2009) reviewed the field of distribution modelling and stressed its uncertainties: sampling bias, how well a model transfers to new places and times, and whether a species is in balance with climate or is still spreading.
- **Judging success.** Some conservation efforts, such as the panda recovery, show habitat protection working. Others do not. Deciding where to spend limited money involves values as well as ecology, for example whether to protect rare species or the richest areas.

**Open problems where it meets AI.**

- **Data gaps.** Many regions and groups, such as insects and soil life, have few records, so models are least reliable where life is richest.
- **Forecasting.** Combining models of climate, species' needs and their ability to move is an active research aim.
- **Trust.** For maps to guide decisions about land, they need honest estimates of how uncertain they are, not just a single colour.

Still unknown: how well we can predict where a species can live in a world that is changing faster than its past.

?? What did Gause (1934) show with his *Paramecium* experiments?
- That all species need the same habitat.
- *Two species competing for the same resources in one habitat can lead to one driving the other out.
- That habitats never change.
- That populations do not grow.
>> When two species used the same resources, one won out, an idea known as competitive exclusion.

@@ health-disease
say: Disease can come from germs, genes, lifestyle, injury or a mix, and telling the causes apart helps decide how to prevent or treat it.
mixup: Disease is not simply "germs", and having a risk factor is not the same as being certain to get ill. Most people who smoke do not develop lung cancer, and many people carry germs without symptoms. Causes usually work together, and some illnesses have no single known cause.
real: In 1854 a cholera outbreak struck Soho in London. John Snow, a doctor, mapped the deaths and traced many of them to a water pump in Broad Street. He also compared houses supplied by two water companies. Roughly 315 deaths per 10,000 houses occurred where the Southwark and Vauxhall company supplied water drawn from the sewage-polluted Thames, against about 37 per 10,000 where the Lambeth company supplied cleaner water from further upriver. This pointed to water as the cause, before germs were known to cause cholera.

## 1
A house can be damaged in many ways. A storm might blow off tiles. Termites might eat the beams. A builder might have laid the foundations badly. Years of neglect might let damp creep in. Each cause needs a different repair: new tiles, pest control, a new foundation or a dry-out. If you only guess the cause, the repair may do nothing.

A body is similar. **Disease** means the body is not working as it should, and it may come from germs that invade, from a fault in the genes, from habits such as diet and smoking, from injury, or from some mix of these.

That is also why two people in the same house can have different outcomes. One may have had a different exposure, a different set of genes, a different immune history or just been luckier. Telling the causes apart is the first step to deciding how to prevent or treat the illness.

?? Why does one person fall ill while another in the same house stays well?
- It is always random.
- *Illness depends on a mix of exposure, genes, habits, immune history and chance, which differ between people.
- Only germs matter, so the well person was never exposed.
- The healthy person is never in danger.
>> Causes combine, and each person brings a different mix to the same situation.

## 2
**Disease** is a departure from normal working of the body or mind that causes harm or distress, though where to draw the line is argued ([[homeostasis]], [[cells]]). Doctors sort illnesses by cause:

- **Infectious**: caused by germs such as bacteria, viruses, fungi and parasites, and sometimes passed on from person to person ([[viruses]], [[epidemic-models]]).
- **Inherited**: caused by changes in genes ([[genetic-disease]]).
- **Lifestyle and environment**: linked to smoking, diet, exercise, pollution and workplace hazards.
- **Injury and poisoning**: damage from outside.
- **Degenerative and ageing-related**: wear over time ([[ageing]]).
- **Autoimmune**: the immune system attacks the body ([[allergy-autoimmunity]]).
- **Cancers**: cells that grow out of control ([[cancer]]).

Most real illnesses mix causes: heart disease involves genes, diet, exercise and age.

**Words to know.** **Infectious** (passed on from one person to another) and **non-communicable** (not passed on) are the two big groups used by health services. A **risk factor** raises the chance of illness; it is not a cause that always works.

**Why it matters today.** Health services sort illnesses into infectious and non-infectious ones, and studies of risk factors such as smoking guide advice. Prevention (clean water, vaccines, stopping smoking) usually saves more lives than treatment alone.

**How to think about it.** Think of **causes as a set of conditions that together tip a person into illness**. Remove one and the illness may not happen, even if the others remain ([[diagnosis-tests]], [[screening]]).

?? Which of these is an example of a non-infectious disease?
- Cholera
- Influenza
- *Type 2 diabetes
- Measles
>> Type 2 diabetes arises from a mix of genes, weight and lifestyle and is not passed from person to person like a germ.

## 3
**Working out a cause by comparing groups.** Snow compared the death rates in houses with different water supplies.

| Water company | Houses | Deaths | Deaths per 10,000 houses |
|---|---|---|---|
| Southwark and Vauxhall | 40,046 | 1,263 | about 315 |
| Lambeth | 26,107 | 98 | about 37 |

The ratio is $315 / 37 \approx 8.5$: houses on the first supply had about eight times the death rate. The two groups were otherwise mixed together in the same streets, which made it hard to blame anything else. (This is what makes the comparison strong.)

**Relative risk.** Suppose, with invented numbers, that in a study of 1,000 smokers 20 develop lung cancer, against 2 in 1,000 non-smokers.

$$\text{Relative risk} = \frac{20/1000}{2/1000} = 10$$

Smokers have ten times the risk. The extra risk is 18 per 1,000, which is the number of cases that would be prevented per 1,000 smokers if the cause is the smoking.

**Not everyone exposed gets ill.** Here 98% of the smokers in the example did not develop lung cancer. A risk factor raises odds; it does not decide the outcome. That is why one person gets ill in a house where another stays well.

**Several causes at once.** Imagine an illness that appears only when three things are all present: a susceptible gene, a lack of immunity and exposure to a germ. Remove any one (a vaccine for immunity, clean water for exposure) and the illness is prevented in that person.

?? In the invented smoking example, what is the relative risk if 30 per 1,000 smokers and 3 per 1,000 non-smokers developed the cancer?
- 3
- 9
- *10
- 27
>> 30 / 3 = 10, as the ratio of the two rates.

## 4
**Under the hood (specialist)**

**Proving a germ causes a disease.** Robert Koch's postulates (developed in the 1880s) said that a microbe should be found in every case, be grown in pure culture, cause the disease when put into a healthy host, and be recovered again. They fitted tuberculosis and anthrax but fail for healthy carriers (many people carry the cholera or polio agent without illness), for viruses that cannot be grown in a dish at the time, and for diseases with several causes.

**Causes that are not germs.** Doll and Hill (1950) compared lung cancer patients with other hospital patients and found smoking more common among the cancer cases. Their 1954 study followed British doctors over time and found much higher death rates from lung cancer among smokers. Because the early evidence was observational, critics asked whether something else, such as a gene that both makes people smoke and raises cancer risk, could explain the link (hidden common causes, [[correlation]]). Bradford Hill (1965) listed considerations for judging whether a link is causal: strength, consistency, specificity, timing, a dose-response pattern, plausibility, coherence, experimental evidence and analogy. They guide judgement; none is a test that settles the matter.

**A model of many causes.** Rothman's "causal pies" picture a sufficient cause as a pie made of component causes. Illness occurs when a whole pie is complete. Different pies can lead to the same illness, and a component that appears in all of them is a "necessary cause".

**Defining disease.** Two views compete. The biostatistical account (Boorse, 1977) says a disease is a state that lowers a part's function below what is typical for the species. Normative accounts say that disease also depends on values, as when a condition is judged harmful in a given society. Conditions such as homosexuality, once listed as illnesses, show how judgements change. Both accounts are still defended.

**Where AI meets it.** AI is used on diagnosis, risk and discovery, and the pitfalls are about cause. Models that predict illness learn correlations, which can mislead:

- Caruana and colleagues (2015) described a model trained on hospital records to predict who would die from pneumonia. It had learned that patients with asthma were *less* likely to die. In fact, such patients were sent straight to intensive care, and the care lowered their risk. A model like that, used to decide who needs care, could have sent them home.
- Obermeyer and colleagues (2019) found that a widely used algorithm used past healthcare spending as a stand-in for health need. Because less was spent on Black patients with the same level of illness, it underrated their needs.

These are cases of using a proxy and confusing correlation with cause ([[data-bias]], [[fairness]], [[base-rates]]). Well-built models are checked in trials ([[clinical-trial]]).

?? Why did the pneumonia model learn that asthma patients were less likely to die?
- Asthma protects against pneumonia.
- *Asthma patients were given intensive care, which lowered their risk, and the model read that pattern as lower risk.
- The data were randomly shuffled.
- Asthma patients were never admitted.
>> The treatment effect was hidden in the records, so the model confused the care with the patient's condition.

## 5
**Open problems in medicine and public health.**

- **What counts as disease?** Where to set the line, for example for high blood pressure, high cholesterol or mild forms of conditions, affects who is treated. Setting the threshold lower brings treatment to more people, and also risks overdiagnosis, in which people are treated for conditions that would never have harmed them.
- **Cause and effect with observational data.** Experiments are not always possible. Methods such as Mendelian randomisation use genes as natural experiments to test whether a risk factor causes an illness, but they rest on assumptions that are hard to check.
- **Complex and chronic illness.** For conditions such as long COVID and many autoimmune and mental disorders, causes are poorly understood. The biopsychosocial approach (Engel, 1977) treats illness as shaped by body, mind and society together, and is widely used, though its practical use is argued.
- **Unequal health.** Illness rates differ strongly with income, place and ancestry, and separating biology from social conditions remains difficult.

**Open problems where it meets AI.**

- **Causal reasoning.** Models trained on records can predict but cannot by themselves tell what would happen if a treatment were changed.
- **Fair proxies.** Obermeyer and colleagues' finding led to the redesign of algorithms, but checking every health model for hidden bias remains hard.
- **Evidence standards.** How strong should the proof be before an AI tool influences care? Regulators and researchers disagree on how much testing in real clinics is enough.

Still unknown: how to join the many causes of common illness into advice that is right for one person.

?? What was the main lesson of Obermeyer and colleagues' 2019 study?
- Algorithms are always fairer than people.
- *An algorithm that used spending as a stand-in for health need underestimated the needs of Black patients.
- Health data cannot be used.
- Cost is a perfect measure of illness.
>> A proxy that reflects unequal access to care built the same inequality into the model.

@@ heritability
say: Heritability measures how much of the difference between people in a trait is linked to genes in a given group.
mixup: "60 percent heritable" does not mean 60 percent of your trait comes from your genes and 40 percent from your surroundings. It describes how much of the *differences* among people in one population, in one setting, are linked to genetic differences. It says nothing about any one person, and it changes when the setting changes.
real: In 2015 Tinca Polderman and colleagues combined the results of almost every twin study published over fifty years, covering more than 17,000 traits and about 14 million pairs of twins. Across all traits, genetic differences accounted for about half of the variation (49%) on average, and surroundings accounted for the rest. For many traits both mattered, and for around two thirds of traits the pattern fitted a simple additive model of gene effects.

## 1
Take a classroom of children and measure how tall they are. They are not all the same height. Why? Part of the reason is differences in their genes, part is differences in how they have been fed and cared for.

**Heritability** asks one narrow question: of all the *differences* in height across this group, how much goes along with differences in genes?

Notice what it does not ask. It does not say how much of *your* height came from genes. Imagine a cake. Heritability is not "how much of the cake is flour". It is "if the cakes in this bakery differ, how much of the difference is due to the recipes, and how much to the ovens?" If every baker used the same recipe but the ovens varied wildly, the differences would be about the ovens, even though flour is in every cake.

?? If everyone in a group had identical genes, what would the heritability of a trait in that group be?
- 100%
- 50%
- *0%
- It cannot be said.
>> With no genetic differences, none of the differences between people can be linked to genes.

## 2
**Heritability** ($h^2$) is the share of the variation in a trait among individuals in a population that is statistically linked to genetic differences. It lies between 0 and 1, often quoted as a percentage ([[polygenic]], [[genes-behaviour]]).

$$h^2 = \frac{V_G}{V_P}$$

Here $V_P$ is the total variation in the trait in the group, and $V_G$ is the part linked to genes.

**How it is estimated.** Researchers compare people who share different amounts of DNA. **Identical twins** share almost all their DNA; **non-identical twins** share about half, like other brothers and sisters. If identical twins are much more alike than non-identical twins, genes matter. Adoption studies and family data add to this.

**What it is not.**

- It is **not about an individual**: a 60% figure does not mean 60% of you.
- It is **not fixed**: it applies to one population at one time in one setting, and changes when the range of genes or surroundings changes.
- It is **not a measure of how changeable** a trait is: height is highly heritable and yet average height has risen sharply with better nutrition.
- It is **not about a single gene**: for most traits, thousands of genes each add a tiny effect.
- Even a trait with high heritability may respond strongly to a change in surroundings.

**Why it matters today.** Twin and family studies use heritability to compare the effect of genes and surroundings, though the figure is often misread. Animal and plant breeders use it to predict how fast a herd or crop will improve.

**How to think about it.** Heritability is like a measure of how much of the traffic jam on this road comes from differences between drivers rather than road works. It describes this road today.

?? A trait has high heritability in one study. What can you conclude?
- It cannot be changed by the environment.
- *Differences in that trait among people in that group are strongly linked to genetic differences, with no claim about changeability.
- Every person gets it from their parents.
- A single gene causes it.
>> Heritability describes variation in one population and does not mean that the trait is fixed.

## 3
**Falconer's twin method.** Compare the correlation between pairs ([[correlation]]). Suppose for a trait, identical twins correlate at $r_{MZ} = 0.80$ and non-identical twins at $r_{DZ} = 0.50$.

- Identical twins share all their genes, and non-identical about half, so the extra similarity of identical twins reflects the extra half of genes: $r_{MZ} - r_{DZ} = 0.30$, and doubling gives the full genetic share.
- $h^2 = 2(r_{MZ} - r_{DZ}) = 2 \times 0.30 = 0.60$
- Shared family surroundings: $c^2 = r_{MZ} - h^2 = 0.80 - 0.60 = 0.20$
- Everything else, including measurement error and unshared experiences: $e^2 = 1 - r_{MZ} = 0.20$

Check: $0.60 + 0.20 + 0.20 = 1$. So the trait is "60 percent heritable", meaning 60% of the variation in this population is linked to genetic variation.

**Why it is not about you: the fingers example.** Nearly everyone has ten fingers, and genes build them. But people who have fewer than ten almost always lost them in accidents. So the heritability of finger number in a population is close to zero, though genes are wholly responsible for making fingers.

**Why it changes with the setting: the seed example.** Lewontin's famous thought experiment: take two handfuls of mixed seed. Plant one in rich soil and one in poor soil. Within each handful, differences in height are due to genes. Between handfuls, the large gap is due to soil. Heritability within each handful is high, yet the difference between handfuls has nothing to do with genes.

**Use in breeding.** The breeder's equation is $R = h^2 S$. If the parents selected for breeding are 10 kg heavier than the herd average ($S = 10$) and $h^2 = 0.4$, the next generation is expected to gain $R = 4$ kg.

?? With $r_{MZ} = 0.70$ and $r_{DZ} = 0.40$, what does Falconer's formula give for $h^2$?
- 0.30
- 0.40
- *0.60
- 0.70
>> $h^2 = 2 \times (0.70 - 0.40) = 0.60$.

## 4
**Under the hood (specialist)**

**Components of variance.** Variance in a trait splits as $V_P = V_G + V_E + 2\,\text{Cov}(G,E)$, and $V_G$ itself divides into additive effects ($V_A$), dominance ($V_D$) and interaction between genes ($V_I$). **Narrow-sense heritability** is $h^2 = V_A / V_P$, the part passed on reliably from parent to child, and the one used in the breeder's equation. **Broad-sense heritability** is $H^2 = V_G / V_P$.

**Methods.**

- **Twin models (ACE)** use structural equation modelling to split variance into additive genes (A), shared environment (C) and unique environment (E). They assume that identical and non-identical twins share their surroundings to the same degree (the "equal environments" assumption), which critics question.
- **Family-based** and **adoption** designs.
- **Genome-based** methods (GREML; Yang and colleagues, 2010) estimate how much variation is captured by common DNA variants measured across the genome in people who are not related.

**Missing heritability.** For human height, twin studies give an estimate near 80 percent, but Yang and colleagues (2010) found that common variants on gene chips accounted for about 45 percent, and the specific variants found by the first genome-wide studies explained far less (Manolio and colleagues, 2009 described this gap). Proposed reasons include rare variants not captured by chips, interactions among genes, and overestimates in twin studies. Later work with more complete genetic data has closed much of the gap for height, but for many other traits it remains.

**Gene-environment effects.** Genes can affect the surroundings people choose or are given (a taller child may be picked for the team), and parents' genes shape the home that their children grow up in. Kong and colleagues (2018) found that parents' genetic variants that they did *not* pass on still affected their children's educational attainment through the environment they created. Within-family designs, which compare siblings, reduce such confounding (hidden common causes), and for some traits the estimates shrink.

**Where AI meets it.** The most direct link is **polygenic prediction**: statistical and machine-learning models that sum the small effects of many variants to predict a trait or a risk of illness ([[polygenic]], [[personalised-medicine]], [[regression]]). Heritability sets a ceiling: a score from DNA alone cannot explain more of the variation than the genes account for, and in practice captures less. A loose analogy: asking "how much of the variation in outcomes is linked to this input?" is the same sort of question as asking how important a feature is in a model ([[explain-predictions]]), and it has the same limits. The answer depends on the dataset; it describes a population, not a cause for one person.

?? Why does heritability set a limit on polygenic prediction?
- Because genes are never involved in traits.
- *Because a score built from DNA alone cannot explain more of the variation in a trait than the genetic differences account for.
- Because polygenic scores use only one gene.
- Because heritability is always 100%.
>> If only half the variation is linked to genes, DNA-based prediction can at best capture about that half.

## 5
**Open problems in the field.**

- **Missing heritability.** Why do estimates from twins, from DNA chips and from the specific variants discovered differ for many traits? Visscher, Hill and Wray (2008) set out how heritability is estimated and what each method assumes. Rare variants, interactions among genes and biased assumptions in twin studies all play a part, and their shares are still argued over.
- **Indirect genetic effects.** Kong and colleagues (2018) showed that genes in parents can influence children through the home environment. Separating "direct" effects from these and from population differences in ancestry and class is a live problem, and estimates for traits like educational attainment fall in within-family designs.
- **Context.** Turkheimer and colleagues (2003) reported that the heritability of children's IQ scores was lower in poor families than in well-off ones, which suggests that surroundings limit what genes can show. Later studies have been mixed, with some finding the pattern and others not. This is typical of research on behavioural traits, where results are often hard to repeat and debates run high.
- **What the number means.** Some researchers hold that heritability estimates for human behaviour are informative about causes, while others think they are too dependent on context to guide policy. Both agree that the number is often misread as a measure of destiny.

**Open problems where it meets AI.**

- **Fair prediction.** Polygenic scores built on mostly European ancestry data predict less well for other groups ([[data-bias]]), so using them in clinics could widen gaps in care.
- **Causes versus correlations.** A model can predict a trait from DNA without telling us what the genes do; separating causal variants from those that only travel together remains hard.

Still unknown: how far we can predict a person's traits from DNA, and how much of the variation lies beyond reach.

?? What did Kong and colleagues (2018) find about parents' genes that were not passed on to their children?
- They had no influence.
- *They still affected the children's education, apparently through the environment parents created.
- They changed the children's DNA.
- They only affected height.
>> This "genetic nurture" shows genes and surroundings are entangled, so simple splits can mislead.

@@ hormones
say: Hormones are chemicals released by glands into the blood, and each one tells certain cells in distant organs to change what they are doing.
mixup: Hormones are not just "sex hormones" or mood chemicals. They control growth, sugar levels, salt and water, heartbeat and stress. And a hormone does not act on every cell: only cells with the matching receptor respond, which is why one chemical can make different organs do different things.
real: In January 1922, a 14-year-old boy named Leonard Thompson, dying of diabetes in Toronto General Hospital, was given an injection of an extract of pancreas prepared by Frederick Banting and Charles Best. The first extract was impure and caused a reaction. A purer one, made with James Collip, was injected soon after. His blood sugar fell and he improved. The hormone was insulin, and this began insulin treatment for diabetes, which until then had been a death sentence. Banting and John Macleod shared the 1923 Nobel Prize.

## 1
Imagine a town where the post office sends out thousands of letters at once, each addressed to a specific type of shop. The shops that match the address open the letter and change what they are doing. The others ignore it.

The body does this with **hormones**. A gland, a small organ such as the thyroid or pancreas, releases a tiny amount of a chemical into the blood. The blood carries it everywhere, but only cells with the right "mailbox", called a receptor, take notice. Those cells then change what they are doing: the liver stores sugar, the heart beats faster, the bones grow.

A tiny amount is enough because the message is a trigger. Once a cell has been told, it does the work.

?? How can a tiny amount of chemical in the blood change how your whole body behaves?
- It supplies large amounts of energy.
- *Only cells with the matching receptor respond, and each responding cell amplifies the signal into a big change.
- It replaces the nerves.
- It dissolves in the cells.
>> The hormone is a signal, not fuel: receptors pick it up and the cell's own machinery does the work.

## 2
A **hormone** is a chemical messenger made by a gland or specialised cells, released into the blood, and carried to **target cells** that have the matching **receptor** ([[breathing-circulation]]). The system of glands is the **endocrine system**.

**Main glands and examples.**

- **Pituitary** (at the base of the brain): growth hormone, and "master" signals that tell other glands what to do.
- **Thyroid**: thyroxine sets how fast cells use energy.
- **Pancreas**: insulin and glucagon control blood sugar ([[blood-sugar]]).
- **Adrenal glands**: adrenaline for sudden alarm, cortisol for longer stress ([[stress-coping]]).
- **Ovaries and testes**: oestrogen, progesterone and testosterone, which guide puberty and reproduction.

**Compared with nerves.** Nerves send fast, precise signals along wires ([[living-neuron]]). Hormones are slower and wider: they take seconds to hours and affect many organs, and their effects can last for hours or days.

**Why it matters today.** Doctors measure hormones to diagnose conditions of growth, the thyroid and puberty, and treat shortages with medicines such as insulin or thyroid tablets.

**How to think about it.** Most hormones work in **feedback loops** that keep the body steady ([[homeostasis]], [[feedback-loops]]). When blood sugar rises, insulin is released and brings it down; once it falls, the insulin signal fades. The gland is both sender and thermostat.

?? What makes a cell respond to a particular hormone?
- It is the nearest cell to the gland.
- *It has a receptor that matches that hormone.
- It is a nerve cell.
- It contains the most blood.
>> Receptors act like locks, so only cells with the right one respond.

## 3
**A feedback loop in numbers.** The thyroid is controlled by the pituitary: the brain's hypothalamus releases TRH, which makes the pituitary release TSH, which makes the thyroid release thyroxine (T4). T4 in the blood then tells the pituitary to make less TSH. It works like a thermostat.

| Situation | T4 level | TSH level | What happens next |
|---|---|---|---|
| Normal | normal | normal | steady |
| Thyroid underactive | low | **high** (pituitary pushes) | thyroid is stimulated; if it cannot respond, T4 stays low |
| Thyroid overactive | high | **low** (pituitary backs off) | thyroid gets less stimulation |

So a doctor who finds high TSH and low T4 knows the problem is in the thyroid, not the pituitary. Treatment with thyroid tablets raises T4, and the pituitary lowers TSH in response.

**How a small signal gets big (illustrative numbers).** Suppose one hormone molecule on a receptor switches on 100 enzyme molecules inside the cell, and each enzyme makes 100 molecules of a messenger. The result is $1 \times 100 \times 100 = 10{,}000$ messengers from one hormone molecule. Add a third step that multiplies by 100 again and you reach a million. This is how a hormone present at a billionth of a mole per litre can change a cell.

**Fast and slow messengers.** Adrenaline acts in minutes and is cleared from the blood in a few minutes, so the alarm switches off when the danger passes. Thyroxine is carried bound to proteins and lasts about a week in the blood, so thyroid tablets are taken once a day.

?? A patient has high TSH and low T4. Where is the problem most likely to be?
- The pituitary is underactive.
- *The thyroid is underactive, so the pituitary is pushing it harder.
- The adrenal gland.
- The pancreas.
>> Low thyroid output removes the feedback that normally holds TSH down, so TSH rises.

## 4
**Under the hood (specialist)**

**Two ways to receive a message.**

- **Peptide and amine hormones** (insulin, adrenaline) cannot cross cell membranes. They bind receptors on the surface, often linked to G proteins, which set off **second messengers** inside the cell, such as cyclic AMP. A cascade of enzyme steps amplifies the signal within seconds ([[cell-membrane]], [[protein-roles]]).
- **Steroid and thyroid hormones** (cortisol, oestrogen, thyroxine) pass through the membrane and bind receptors inside the cell. The complex acts on DNA to change which genes are used, so effects take hours but last ([[gene-regulation]]).

**Binding.** Fraction of receptors occupied for hormone concentration $[H]$ and dissociation constant $K_d$:

$$\theta = \frac{[H]}{[H] + K_d}$$

If $K_d = 1$ nM, then at 1 nM, half the receptors are occupied; at 9 nM, 90%. The response often saturates well before every receptor is used, and cells can alter their number of receptors, so the same hormone level can give different responses at different times ("down-regulation", as in insulin resistance).

**Timing.** Plasma half-lives differ widely: adrenaline a couple of minutes, insulin several minutes, cortisol about an hour or two, and thyroxine around a week. Some hormones are released in pulses. Knobil and colleagues (around 1980) found in monkeys that GnRH, which controls reproductive hormones, had to be delivered in pulses; a constant infusion switched the system off. Cortisol follows a daily rhythm, highest in the morning.

**Measurement.** Yalow and Berson developed the radioimmunoassay in the late 1950s, allowing tiny amounts of insulin to be measured; Yalow received the Nobel Prize in 1977. Modern labs use immunoassays and mass spectrometry.

**Where AI meets it.** A good example is the **artificial pancreas**. A sensor reads glucose every five minutes, and a program decides how much insulin the pump should give. This is a feedback loop built by engineers ([[feedback-loops]], [[blood-sugar]]). Hybrid closed-loop systems have been sold since about 2016 (the Medtronic 670G in the United States), and volunteers built their own open-source versions. Most of these run on classical control methods, such as model-predictive control, rather than on deep learning. Machine learning is used on top of this to forecast glucose from past readings, meals and exercise, and reinforcement learning ([[reinforcement]]) has been explored in simulation. The loose analogy is that the body's own loop is controlled by many hormones at once; the device controls one, with delay (insulin takes time to work), noise and the risk that a wrong dose is dangerous. That is why such systems are cautious and have limits built in.

?? Why do steroid hormones such as cortisol take hours to act, while adrenaline acts in seconds?
- Adrenaline is a steroid.
- *Steroids enter the cell and change which genes are used, while adrenaline triggers a quick cascade from a surface receptor.
- Cortisol is made more slowly.
- Steroids cannot reach cells.
>> Changing gene use takes time to make new proteins, but second messengers act within seconds.

## 5
**Open problems in endocrinology.**

- **Hormone treatment and evidence.** In 2002 the US Women's Health Initiative trial of combined oestrogen and progestin was stopped early because of raised risks of breast cancer and cardiovascular problems. Later analyses suggested that the balance of benefit and risk depends on age and timing, and advice has been revised since. It shows how evidence on hormone therapy has shifted with better data.
- **Gut hormones and weight.** Drugs that copy the gut hormone GLP-1 reduce appetite. In a trial of semaglutide, Wilding and colleagues (2021) found that adults with obesity lost on average about 15 percent of their body weight over 68 weeks, against about 2 percent on placebo. Questions remain about long-term use, what happens when treatment stops, cost and access.
- **Chemicals that mimic hormones.** Some industrial chemicals can bind hormone receptors in cells and lab animals. How much this harms people at everyday exposures is debated, and evidence varies by chemical.
- **Hormones and behaviour.** Claims that a single hormone, such as testosterone or oxytocin, explains complex behaviour have often not held up when tests were repeated, and the real picture is of many influences acting together.

**Open problems where it meets AI.**

- **Personalised dosing.** People differ widely in how they respond to insulin, and in the same person from day to day. Models that adapt to this safely are still being developed.
- **Safety and testing.** Methods that learn by trial and error cannot be tried freely on patients, so they must be proved in simulation and then in careful trials.
- **Hormone measurement.** Machine learning on blood tests and wearable sensors may allow earlier detection of conditions, though evidence of benefit in real clinics is limited.

Still unknown: how the whole network of hormones adjusts together, and how best to restore it when it fails.

?? What did the 1922 Toronto treatment of Leonard Thompson demonstrate?
- That insulin is a nerve signal.
- *That an extract containing the hormone insulin could keep a person with severe diabetes alive.
- That diabetes comes from germs.
- That the pancreas has no role in sugar control.
>> Replacing the missing hormone turned a fatal illness into a treatable one.
