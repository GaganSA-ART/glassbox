@@ synapse
say: A synapse is a junction where one neuron releases chemical messengers that cross a gap of a few tens of nanometres and nudge the next cell towards or away from firing.
mixup: A synapse is not a wire joining two neurons. The cells do not touch at most synapses; the signal changes from electrical to chemical and back again, and each synapse can be strengthened or weakened.
real: In 1921 Otto Loewi stimulated the vagus nerve of one frog heart, which slowed it, then moved the fluid bathing that heart to a second heart, which also slowed. A substance had carried the message across, not an electrical current. He called it Vagusstoff; it turned out to be acetylcholine. Loewi shared the 1936 Nobel Prize in Physiology or Medicine with Henry Dale for this work on chemical transmission.

## 1
Think of two people on opposite banks of a narrow stream. One cannot reach across, so she drops a handful of small floating notes into the water. They drift over, and the person on the far bank picks some up. If enough notes arrive, he shouts to the next person down the line. If a few arrive, he stays quiet.

A nerve cell does something very like that. When an electrical pulse reaches the end of a nerve fibre, it cannot jump the tiny gap to the next cell. Instead, the end of the fibre releases chemical messengers into the gap. They drift across and attach to the next cell. Some messengers push the next cell towards sending its own pulse. Others push it away from doing so.

That junction, with the sender, the gap and the receiver, is a **synapse**. Your brain has an enormous number of them, and each one can be turned up or down. That turning is a large part of how you learn.

?? Why does a nerve cell release chemicals at the end of its fibre?
- *Because the electrical pulse cannot cross the gap to the next cell by itself at most synapses.
- Because chemicals travel faster than electricity.
- Because nerve cells run out of electricity.
- Because the next cell is always touching the first one.
>> At a chemical synapse the signal has to be handed over as a chemical, which the next cell turns back into an electrical change.

## 2
A **synapse** is the contact point where one neuron passes a signal to another cell: usually another neuron, but also a muscle fibre or a gland cell. The cell sending the signal is **presynaptic**. The cell receiving it is **postsynaptic**. Between them is the **synaptic cleft**, about 20 to 40 nanometres wide, which is thousands of times thinner than a hair.

The sequence at a typical chemical synapse is:

1. An [[action-potential|impulse]] arrives at the end of the sending fibre.
2. Calcium floods in, which makes small bubbles (vesicles) full of messenger molecules fuse with the cell surface and empty into the cleft.
3. The molecules ([[neurotransmitters]]) drift across and fit into receptor proteins on the receiving cell.
4. The receptors open channels. At an **excitatory** synapse, positive charge enters and the receiving cell moves closer to firing. At an **inhibitory** synapse, the change moves it further away.
5. The messenger is cleared away, by being broken down or taken back up, so the signal ends.

**Why it matters.** Many drugs for depression, pain and epilepsy work by changing steps 3 to 5. Learning and memory depend on changes in how strongly synapses respond ([[synaptic-plasticity]]).

**What it is not.** It is not a plain wire, and it is not always chemical. A minority of synapses are electrical: tiny pores called gap junctions link the cells directly, which makes them very fast.

**How to think about it.** A neuron ([[living-neuron]]) is a small decision unit: it adds up all the pushes and pulls from thousands of synapses and fires only if the total is big enough. Synapses are where the adding up is set. Wire many together and you have [[neural-circuits]]. The strength of each connection is the part that can change, which is why synapses sit at the centre of the science of [[learning]].

?? What is the difference between an excitatory and an inhibitory synapse?
- Excitatory synapses are electrical and inhibitory ones are chemical.
- *Excitatory synapses push the receiving cell towards firing; inhibitory ones push it away from firing.
- Excitatory synapses are only in muscles.
- Inhibitory synapses switch the receiving cell off permanently.
>> Each synapse has a sign: it either raises or lowers the chance that the next cell fires.

## 3
**Adding up the pushes: a worked example.** A typical neuron rests at about −70 millivolts (mV) and fires when its membrane potential reaches about −55 mV. It needs a net rise of 15 mV.

Suppose each excitatory input raises the potential by 1 mV and each inhibitory input lowers it by 1 mV, and that the effects arrive close enough in time to add up (this is called summation).

| Moment | Excitatory inputs | Inhibitory inputs | Net change | Potential | Fires? |
|---|---|---|---|---|---|
| A | 12 | 0 | +12 mV | −58 mV | No |
| B | 18 | 0 | +18 mV | −52 mV | Yes |
| C | 18 | 6 | +12 mV | −58 mV | No |

At moment A, the cell falls three millivolts short. At B, it crosses the threshold. At C, six inhibitory inputs cancel six of the excitatory ones and the cell stays quiet. Real cells receive thousands of inputs, those near the cell body count for more, and inputs fade as they spread, but the principle is the same: **a neuron weighs and adds, then decides.**

**What controls the strength of one input.** Bernard Katz and colleagues found in the 1950s that transmitter is released in small fixed packets, called quanta, each from one vesicle. A synapse can change its strength by releasing more packets, by having more receptors on the receiving side, or by receptors that respond more strongly.

**Where drugs act.** A medicine that blocks the "clean-up" step lets the messenger stay in the cleft longer, which makes the signal longer and stronger. Several common antidepressants (the SSRIs) work in this way for serotonin. Others, such as benzodiazepines, make receptors for the inhibitory messenger GABA respond more strongly, which calms activity.

?? In the table, why does the cell not fire at moment C even though 18 excitatory inputs arrived?
- The excitatory inputs were too weak.
- *Six inhibitory inputs cancelled six of them, so the net rise was only 12 mV, short of the 15 mV needed.
- The cell had already fired.
- The inhibitory inputs were electrical.
>> The cell fires only when the total of all pushes and pulls reaches threshold.

## 4
**Under the hood (specialist).**

**The release machinery.** An impulse opens voltage-gated calcium channels in the presynaptic terminal. Calcium binds a sensor protein (synaptotagmin), and a set of proteins known as SNAREs pulls the vesicle membrane into the cell membrane so that the contents spill out. Release is fast: about half a millisecond passes between the impulse arriving and the postsynaptic response. Rothman, Schekman and Südhof shared the 2013 Nobel Prize for working out how vesicles are moved and released.

**Postsynaptic receptors.** Two broad families:

- **Ionotropic** receptors are channels that open when the messenger binds. They are fast (milliseconds). Examples are AMPA and NMDA receptors for glutamate, and GABA-A receptors.
- **Metabotropic** receptors work through a chain of chemical steps inside the cell. They are slower and longer lasting, and can change how a cell behaves for seconds or minutes.

The NMDA receptor is a "coincidence detector": it opens only when glutamate is bound and the receiving cell is already depolarised, which removes a magnesium plug. That makes it central to strengthening synapses.

**Plasticity.** Hebb (1949) proposed that connections strengthen when one cell repeatedly helps to fire another. Bliss and Lømo (1973) found long-term potentiation (LTP) in the rabbit hippocampus: a brief burst of activity left the synapse stronger for hours. The opposite, long-term depression, also exists. Timing matters: in spike-timing-dependent plasticity, an input that arrives just before the receiving cell fires is strengthened, and one just after is weakened.

**Why synapses are noisy.** Release is probabilistic: a given vesicle may or may not fuse after an impulse, often with a chance well below one. So a single synapse is an unreliable, adjustable component; reliability comes from large numbers.

**How we study them.** Patch-clamp recording measures tiny currents through single cells (Neher and Sakmann, Nobel Prize 1991). Electron microscopy shows the structure of single synapses. Imaging with fluorescent calcium sensors shows activity across many cells.

**Where AI meets it.** The "weights" of an artificial [[network]] are loosely modelled on synaptic strengths: a positive weight is like an excitatory synapse, a negative weight like an inhibitory one, and the sum-then-threshold step echoes the table above. The first learning machine, the [[perceptron]], was inspired by this picture, and Hebb's idea of strengthening connections that fire together remains a classic learning rule. The analogy is loose, though. Real synapses are stochastic, change on many timescales, use dozens of different messengers and rarely carry a single number. The standard way artificial networks learn, backpropagation, needs exact error signals sent backwards along the same connections, which no one has found a direct match for in the brain. Lillicrap and colleagues (2016) showed that random feedback connections can still support learning, one of several proposals for how the brain might approximate it.

?? Why is the NMDA receptor called a "coincidence detector"?
- It only works at night.
- *It opens only when messenger is bound and the receiving cell is already excited, which links two events in time.
- It detects two neurotransmitters at once.
- It only exists at electrical synapses.
>> Requiring both conditions lets it signal that the sender and receiver were active together, which is the trigger for strengthening.

## 5
**The frontier.**

**Mapping every synapse.** Connectomics aims to record every neuron and synapse in a brain. The adult fruit fly brain, with roughly 140,000 neurons and tens of millions of synapses, was mapped as a full wiring diagram in 2024 by the FlyWire consortium (Dorkenwald and colleagues). A cubic millimetre of mouse cortex, with hundreds of millions of synapses, was reconstructed by the MICrONS project, reported in 2025. A human brain has been estimated at around a hundred trillion synapses or more, so a human map is far off.

**Does the wiring explain the brain?** The roundworm *C. elegans* has had its 302 neurons mapped since the 1980s (White and colleagues, 1986), yet we still cannot fully predict its behaviour from the map. Wiring does not show the strength, sign, timing or chemical modulation of each connection. How much we need to know beyond the map is debated.

**How does learning really work at a synapse?** LTP is well documented, but how long-lasting memories survive when the proteins in a synapse are replaced over days and weeks is still open. Whether memories are stored mainly in synaptic strengths, as most researchers believe, or partly elsewhere is argued, though the synaptic account has by far the most evidence.

**Brain disorders.** Changes in synapse number and function are linked to autism, schizophrenia and Alzheimer's disease. In many cases it is unclear whether the synapse change causes the illness or follows from it.

Open: how the brain assigns credit to the right synapses without backpropagation, how many kinds of synapse there are, and how much of a mind can be read from a wiring diagram.

?? What did the 2024 FlyWire map of the fruit fly brain show?
- Which genes control memory.
- *A complete wiring diagram of about 140,000 neurons and the synapses between them.
- That fruit flies have no synapses.
- A model of a human brain.
>> It was the first full synapse-level wiring diagram of an adult brain of this size, a step towards larger maps.

@@ temperature-control
say: Sensors in the skin and brain detect temperature, and the body sweats, shivers or changes blood flow near the skin to hold the core close to a steady value.
mixup: Your body does not stay at 37 degrees by being well insulated. It holds that temperature by actively sensing and correcting, and the target itself can be moved, as it is in a fever.
real: In 1997 David Julius and colleagues at the University of California, San Francisco, cloned the receptor that makes chilli peppers feel hot, which they called TRPV1. They found that the same protein is switched on by painful heat above about 43 degrees Celsius. It was the first temperature sensor to be identified at the molecular level. Julius shared the 2021 Nobel Prize in Physiology or Medicine with Ardem Patapoutian for this line of work on temperature and touch.

## 1
A house with a thermostat has three parts. There is a sensor that feels the temperature. There is a setting, perhaps 21 degrees. And there are things the house can do about it: turn on the heating or open a window.

Your body works the same way, and it is better at it than most houses. Sensors in your skin and deep in your brain feel how warm you are. A control centre deep in the brain compares what they report with a target of about 37 degrees Celsius. If you are too warm, it makes you sweat and sends more blood to the skin, so heat escapes. If you are too cold, it makes you shiver and shrinks the blood vessels near the skin, so heat stays in.

That is why you stay close to 37 degrees on a freezing morning and in a hot desert. It is a loop that senses, compares and corrects, and it is called **temperature regulation**.

?? What happens in your body when you get too hot?
- You stop making any heat at all.
- *You sweat and more blood flows near the skin, so heat escapes.
- Your target temperature rises.
- Your blood vessels shrink to keep heat in.
>> Sweating and widening of the skin's blood vessels are the body's ways of losing heat.

## 2
**Temperature regulation** keeps the body's core, meaning the brain and the organs of the chest and abdomen, within roughly a degree of 37 degrees Celsius. The skin and limbs are allowed to be much warmer or colder, which is why your fingers can be cold while your core is fine.

The loop has the same parts as any control system:

- **Sensors.** Nerve endings in the skin and cells in the hypothalamus and spinal cord respond to warmth and cold.
- **Control centre.** A region of the hypothalamus at the base of the brain compares the signals with a target.
- **Actions.** To lose heat: sweating, and widening of blood vessels in the skin. To gain or keep heat: shivering, narrowing of skin blood vessels, curling up, and, in some people, burning stored brown fat. Behaviour matters most of all: you put on a jumper or move into the shade.

**Why it matters.** Fever is the target being raised on purpose, which doctors use to judge illness. Heat stroke and hypothermia are what happens when the loop is overwhelmed. Guidance for sport, work and school in heat and cold rests on knowing where the loop's limits are.

**What it is not.** It is not about keeping the skin at a fixed temperature, and it is not perfect: age, illness, drugs and alcohol all weaken it.

**How to think about it.** Temperature control is the clearest everyday example of [[homeostasis]], where a body holds an inner variable steady by negative feedback. To see why sweating and shivering work, you need the physics of [[heat-and-temperature]]: heat is energy moving, and temperature says which way it flows.

?? Why can your fingers be cold while your body temperature is normal?
- Fingers do not have temperature sensors.
- *The loop protects the core, and the skin and limbs are allowed to vary a great deal.
- Cold fingers mean you have a fever.
- The brain only controls the temperature of the hands.
>> The body keeps the core steady, partly by reducing blood flow to the skin, so the surface can be much cooler.

## 3
**How fast does your body warm up? A worked example.** An adult at rest makes about 100 watts of heat. Suppose a person has a mass of 70 kg, and that body tissue needs about 3.5 kilojoules to warm 1 kg by 1 degree Celsius (3.5 kJ per kg per degree).

- Heat needed to raise the whole body by 1 degree: $70 \times 3.5 = 245$ kJ.
- At 100 W, which is 0.1 kJ each second: $245 / 0.1 = 2{,}450$ seconds, about 41 minutes.

So if heat could not escape at all, the core would warm by a degree every 41 minutes at rest. During hard exercise, heat production can reach roughly ten times as much, and the body would warm by a degree in a few minutes. Without a way to lose heat, you would be in trouble quickly.

**How sweating copes.** Evaporating 1 gram of sweat takes about 2.4 kJ of heat from the skin. Suppose a runner makes 600 W of heat and loses all of it by sweat evaporating.

- 600 W is 0.6 kJ each second.
- Sweat needed: $0.6 / 2.4 = 0.25$ g per second, so about 900 g per hour.

That is nearly a litre an hour, which is why athletes in the heat must drink. It also shows why humid air is dangerous: sweat that cannot evaporate cools no one, so it just drips off.

**Fever.** In a fever, chemical signals released during infection raise the target, partly through a molecule called prostaglandin E2. The body now feels cold at 37 degrees, so you shiver until you reach the new target, say 39. Aspirin and ibuprofen lower the target by blocking the production of prostaglandins, and paracetamol is thought to act in a similar way in the brain.

?? A runner makes 600 W of heat. About how much sweat must evaporate each hour to lose it all, using 2.4 kJ per gram?
- About 90 g
- *About 900 g
- About 9 kg
- About 9 g
>> 0.6 kJ per second divided by 2.4 kJ per gram is 0.25 g per second, which is 900 g per hour.

## 4
**Under the hood (specialist).**

**The sensors.** Temperature-sensitive ion channels of the TRP family act as molecular thermometers. TRPV1 opens above about 43 degrees and also binds capsaicin, which is why chilli feels hot. TRPM8 opens in the cool range and binds menthol, which is why mint feels cool. Other channels cover other bands. Deep temperature is sensed in the hypothalamus, spinal cord and abdomen, so the system uses both surface and core readings.

**The controller.** Neurons in the preoptic area of the hypothalamus integrate warm and cold signals and drive effectors. The standard engineering picture, from control theory, has a set point, an error signal and corrective actions that switch on at different thresholds. In humans, sweating begins when core temperature rises a little above a threshold, and shivering when it falls a little below another, with a "dead zone" between where neither acts. Skin blood-flow changes occupy the margins on either side. That arrangement saves energy by not fighting small changes.

**Models.** The bioheat equation (Pennes, 1948) describes heat flow in tissue with the cooling effect of blood: heat conducts through tissue, is carried away by blood flow, and is added by metabolism. Whole-body models split the body into a core, a shell and the skin, and are used to set heat-stress limits for workers and soldiers.

**Brown fat.** Newborns and some adults have brown adipose tissue that burns fuel to make heat directly, using a protein called UCP1. In 2009, several groups using PET scans (including Virtanen and colleagues, and Cypess and colleagues) showed that many healthy adults have active brown fat when exposed to cold.

**Is there a set point?** The set-point picture is the standard teaching model, but some physiologists argue that body temperature emerges from several loops that interact, without any single reference value stored in the brain. For fever, the evidence for a raised target is strong; the wider debate is about how literal the thermostat metaphor should be.

**Where AI meets it.** The link is control, not intelligence. The feedback loop here is the same idea that engineers use in thermostats and that the field of cybernetics grew from ([[feedback-loops]]). In practice, learned controllers now manage some heating and cooling systems: DeepMind reported in 2016 that a machine-learning system advising on cooling at Google data centres cut the energy used for cooling by up to 40 per cent. Reinforcement learning ([[reinforcement]]) is the usual way to build such controllers: act, observe, adjust. The analogy to the body is loose: the body's controller was shaped by evolution, runs without a model of the building, and never needs retraining.

?? What does the "dead zone" between the sweating and shivering thresholds do?
- It stops the body from sensing temperature.
- *It saves energy by letting small changes in core temperature pass without any response.
- It makes fever possible.
- It causes heat stroke.
>> The body only acts when temperature drifts beyond a band, so it does not waste effort correcting trivial changes.

## 5
**The frontier.**

**Heat limits.** How hot and humid can it be before a healthy person can no longer keep a steady core temperature? A much-cited theoretical limit was a wet-bulb temperature of 35 degrees Celsius (Sherwood and Huber, 2010). Laboratory tests on young, healthy volunteers (Vecellio and colleagues, 2022) found that people started to lose control at wet-bulb temperatures well below this, and older people are expected to fare worse. As the climate warms, working out these limits for different people is urgent public-health research.

**Brown fat and metabolism.** Whether activating brown fat can help treat obesity and diabetes in people is still being tested, and how much of an adult's energy use it accounts for is debated.

**Controlled cooling and deep rest.** Therapeutic hypothermia is used after cardiac arrest and in newborns who were short of oxygen at birth, but the best targets and timing are debated, and several large trials have found smaller benefits than hoped. Some animals enter torpor, a controlled drop in temperature and metabolism; whether a safe form could ever be induced in people, for long space journeys or emergency care, is still speculation.

**Who sets the target?** How the immune system, the clock in the brain, hormones and food intake all adjust the target to fit the time of day, season or illness is still being mapped, neuron by neuron, with the molecular tools made possible by the discovery of the temperature sensors.

Open: how to predict who is at risk in heat waves, whether the set-point model is the best description, and whether controlled changes in body temperature can become standard medicine.

?? What did the brown-fat scans in 2009 show?
- Brown fat exists only in babies.
- *Many healthy adults have brown fat that becomes active in the cold.
- Brown fat cools the body.
- Brown fat is the same as muscle.
>> It overturned the view that brown fat disappears after infancy.

@@ thalamus-hubs
say: The thalamus sends most sensory signals on to the cortex and also controls what gets through, acting like a busy switching station.
mixup: The thalamus is not a passive relay that just forwards messages. Most of the connections arriving at a thalamic relay cell come from the cortex and other brain areas, not from the senses, so the thalamus is more like an editor than a post box.
real: In 2007 Nicholas Schiff and colleagues reported a man who had been in a minimally conscious state for six years after a severe head injury. They implanted electrodes in his central thalamus and switched them on. His behaviour improved when the stimulation was on: he showed more purposeful, goal-directed responses, had better control of his limbs and was able to eat by mouth. The case, published in Nature, suggested that the thalamus helps to control how awake and responsive the cortex is.

## 1
Picture a big airport with a control tower. Planes arrive from many places, and the tower decides which ones land first, which wait, and which are sent on. If the tower is damaged, many things go wrong even though the runways are fine.

In the middle of your brain sits a pair of egg-shaped structures called the **thalamus**. Nearly every signal from your senses, apart from smell, stops there on its way to the thinking surface of the brain, the cortex. From the thalamus, signals are sent up to the right part of the cortex: sights to the visual areas, sounds to the hearing areas, touch to the body-sense areas.

But the thalamus is not just a post office. It can turn signals up or down, depending on what you are doing. When you are asleep, it lets very little through. When you are focused on a task, it lets in what matters. That makes it a switching station.

?? What does the thalamus do with signals from the senses?
- It stores them as memories.
- *It passes most of them on to the cortex and also controls how much gets through.
- It blocks all of them.
- It turns them into movements.
>> The thalamus is a relay and a gate between the senses and the cortex.

## 2
The **thalamus** is a pair of structures, one in each half of the brain, each about the size of a walnut. It is made of many clusters of nerve cells called nuclei, each tied to a particular job:

- the **lateral geniculate nucleus** receives signals from the eyes and sends them to the visual cortex,
- the **medial geniculate nucleus** does the same for sounds,
- the **ventral posterior nuclei** handle touch, pain and temperature from the body and face,
- other nuclei link to movement areas, to memory and emotion circuits, and to the front of the brain.

Smell is the main exception: it reaches the cortex without passing through the thalamus first.

**Why it matters.** Damage to the thalamus, for example from a stroke, can cause a loss of feeling, altered attention, disturbed sleep or, in severe cases, a loss of awareness. Surgeons place electrodes in the thalamus to treat severe tremor, and researchers are testing stimulation of other nuclei for epilepsy and disorders of consciousness.

**What it is not.** It is not where thinking happens, and it is not a one-way street. Many more connections run from the cortex down to the thalamus than from the thalamus up.

**How to think about it.** The thalamus is a **hub**: a place where many routes meet, so that a small number of cells can influence a great many others. It sits between the senses and the layers of the [[cortex-layers|cortex]], and between different cortical areas too. Understanding it means understanding how [[brain-regions]] cooperate rather than work alone.

?? Which sense mostly reaches the cortex without passing through the thalamus?
- Sight
- Hearing
- *Smell
- Touch
>> Smell is the main exception to the rule that senses are relayed through the thalamus.

## 3
**Why have a middle station? A thought experiment.** Imagine two designs for a brain.

- **Design A.** Every sense is wired straight to the cortex.
- **Design B.** Every sense goes through a gate, controlled by the cortex and by arousal systems, before it reaches the cortex.

Here is the argument for B, laid out as premises and a conclusion.

1. There are far more signals arriving from the senses than the cortex can deal with at once.
2. What matters changes from moment to moment: a quiet noise matters when you are listening for it, but not when you are reading.
3. The cortex knows what matters, because it is the part that holds your goals and expectations.
4. So an efficient brain should let the cortex adjust what is let through, close to the source.
5. A gate between the senses and the cortex does that. Therefore a middle station has a clear job.

**A toy gate, worked by hand.** Say a thalamic relay cell passes a signal on only if its total input reaches 6.

| Situation | Sensory input | Cortical feedback | Total | Passed on? |
|---|---|---|---|---|
| Not paying attention | 5 | 0 | 5 | No |
| Paying attention | 5 | +2 | 7 | Yes |
| Strong input, ignored | 7 | −2 | 5 | No |

The same sensory input can be passed or stopped, depending on feedback. That is a simplification, but it shows how a hub can change what reaches awareness. Real relay cells receive only a small share of their inputs from the senses (for example, from the eye, roughly 5 to 10 per cent of the synapses on a relay cell in the visual thalamus). Most inputs come from the cortex and from brain regions that control arousal.

**Sleep.** During deep sleep, thalamic cells fire in slow, rhythmic bursts, including bursts that give rise to the "sleep spindles" seen on a brain recording. These bursts make the thalamus a poor relay, which is part of why you do not notice a quiet noise while asleep.

?? In the toy gate, why is a strong sensory input of 7 stopped?
- Strong inputs are always blocked.
- *Cortical feedback of −2 brings the total down to 5, below the threshold of 6.
- The threshold is 8.
- The gate is broken.
>> 7 plus −2 is 5, which does not reach the threshold, so the cortex has effectively turned that input down.

## 4
**Under the hood (specialist).**

**Two kinds of relay.** Sherman and Guillery distinguished **first-order** nuclei, which relay signals that come from the senses (such as the lateral geniculate nucleus) from **higher-order** nuclei (such as the pulvinar), which receive their main drive from layer 5 of one cortical area and pass it on to another. On this view, a large part of the thalamus carries messages between cortical areas, so cortex talks to cortex via the thalamus as well as directly.

**Two firing modes.** Thalamic cells fire in two modes. In **tonic** mode, depolarised cells respond in proportion to their input, passing information faithfully. In **burst** mode, when cells are hyperpolarised, a calcium channel (a T-type channel) first has to recover, and then fires a short high-frequency burst. Bursts are good at signalling that something has changed, but they carry the input less faithfully, and they dominate in deep sleep.

**The reticular nucleus.** A thin shell of inhibitory cells, the thalamic reticular nucleus, wraps around the thalamus. It receives copies of signals going to the cortex and inhibits relay cells. Francis Crick (1984) proposed that it acts like a searchlight, lighting up one channel while dimming others. Experiments support a role in attention and in generating sleep spindles, though the full picture is still being worked out.

**Loops.** Thalamus and cortex form loops: cortex projects back to the thalamus, which projects to the cortex. Such loops can sustain rhythmic activity, a candidate mechanism for oscillations seen in waking and sleep. Disrupted thalamocortical rhythms are linked to absence epilepsy, which shows up as brief losses of awareness with a characteristic 3 per second spike-and-wave pattern.

**Where AI meets it.** Two ideas from AI sound similar, and the comparison is useful if kept loose.

- **Gating by relevance.** [[attention]] in a transformer lets a model weigh which inputs matter now, and routing in a [[moe|mixture-of-experts]] model sends each item to a few specialist sub-networks. Both resemble a hub that decides what passes, but both are mathematical operations on vectors, with no sleep or arousal states.
- **A shared workspace.** Global workspace theories of consciousness (Baars; Dehaene and colleagues) say that a limited-capacity broadcast area makes information available to many processes, and some AI researchers have built architectures along these lines. The thalamus is often proposed as part of the biological version, but this is a theory, not a settled finding.

?? According to Sherman and Guillery, what do higher-order thalamic nuclei do?
- They relay signals straight from the eyes.
- *They pass messages from one area of the cortex to another, driven by layer 5 of the first area.
- They store memories.
- They only appear in sleep.
>> This view makes the thalamus part of how different cortical areas communicate, not just the first stop for the senses.

## 5
**The frontier.**

**Attention and the thalamus.** Schmitt and colleagues (2017) used mice trained on a task with competing cues. They found that a thalamic nucleus in the mediodorsal group helped sustain the activity patterns in the prefrontal cortex that hold a rule in mind, suggesting that the thalamus amplifies cortical connections rather than just relaying signals. The idea that the thalamus supports cognition, not only sensation, has gained ground since.

**Consciousness.** Schiff and colleagues (2007) showed that stimulating the central thalamus could improve responsiveness in one patient with a severe injury. Several theories of consciousness give the thalamus and its loops with the cortex a major role. The general idea that the thalamus helps to keep the cortex responsive is widely accepted. How much of consciousness depends on it, and whether it is more important than the cortex itself, is argued among the competing theories (global workspace, integrated information, recurrent processing and others).

**Disease.** Fatal familial insomnia, a rare inherited prion disease, damages the thalamus and destroys sleep. Thalamic stroke can produce strange changes in perception and personality. Why damage to a small structure has such a wide effect, and how much recovery is possible, is still being investigated.

**Technology.** Deep brain stimulation of thalamic nuclei is already used for tremor, and trials target epilepsy and disorders of consciousness. Choosing the right nucleus and pattern for each patient remains partly trial and error.

Open: how many separate functions a single "thalamus" really has, how its loops with the cortex give rise to awareness, and whether AI systems might ever need an equivalent of a gate that switches between modes such as sleep and attention.

?? What did Schmitt and colleagues (2017) suggest about a thalamic nucleus in mice?
- It only relays vision.
- *It amplifies connections in the prefrontal cortex that hold a rule in mind, helping sustain attention.
- It stores long-term memories.
- It is not needed for any task.
>> This supports the idea that the thalamus actively supports cognition, rather than just passing signals on.

@@ tissues-organs
say: Cells of one type form tissues, tissues form organs, and organs work together in systems.
mixup: An organ is not a bag of identical cells. Even a small organ such as the heart is made of several tissues (muscle, connective, nerve, and the lining of vessels), and it works only because they are arranged and linked in the right way.
real: In 2009 Toshiro Sato and Hans Clevers, working in the Netherlands, took single stem cells from the lining of a mouse gut, marked by a protein called Lgr5, and grew them in a gel with a few growth signals. The cells organised themselves into small gut-like structures with pockets, finger-like folds and the right mix of cell types. These "organoids" showed that, given the right signals, cells can build tissue structure on their own, and they are now used to study disease.

## 1
Think about a city. Individual people are the cells. People who do the same kind of job together, such as all the bakers on one street, form a group. Different groups come together in a building, a hospital for example, made of doctors, nurses, cleaners and engineers, each doing a different job that the building needs. And buildings link up in networks: hospitals, roads and power stations make a health system.

Your body is built in the same way. Cells of one type that work together form a **tissue**: muscle, skin lining, fat. Several tissues join into an **organ**: the heart, the lung, the stomach. Several organs cooperate in a **system**: the heart and blood vessels form the circulatory system, and the mouth, stomach and intestines form the digestive system.

Millions of cells can act as one heart because they are locked together, signal to each other and share a plan.

?? What is the right order, from smallest to largest?
- Organ, tissue, cell, system
- *Cell, tissue, organ, system
- Tissue, cell, system, organ
- System, organ, tissue, cell
>> Cells make tissues, tissues make organs, and organs work together in systems.

## 2
A **tissue** is a group of similar cells, with the material between them, that does a shared job. Almost all animal tissues belong to four kinds:

- **Epithelial**: sheets that cover surfaces and line spaces, such as skin and the lining of the gut.
- **Connective**: tissues that support and join, such as bone, fat, blood and tendon.
- **Muscle**: cells that contract.
- **Nervous**: cells that send signals ([[living-neuron]], [[glia]]).

An **organ** combines several tissues into a structure with a clear function. The stomach has epithelium that makes acid and mucus, muscle that churns, connective tissue that holds it together and nerves that control it. A **system** is a group of organs that together carry out a larger task: breathing, digestion, circulation, defence.

**Why it matters.** Doctors think of illness at these levels. A faulty cell can cause a cancer. A tissue can scar, as in liver cirrhosis. An organ can fail, as with kidneys. A whole system can misfire, as in an autoimmune condition. Scans and tests are chosen to match the level: a blood test, a biopsy under the microscope, an ultrasound of an organ, or a whole-body scan.

**What it is not.** It is not a strict ladder where each step is made only of the one below. Organs also contain blood vessels, nerves and immune cells that belong to other systems.

**How to think about it.** Every level has properties that the level below does not: no single [[cells|cell]] can pump blood, but a heart can. Specialised cells arise from [[stem-cells]] as an embryo grows. Later pages build on this: the [[digestion|gut]], [[breathing-circulation|lungs and circulation]] and the [[eye]] are all organs made of several tissues, and the skin, as you will see in [[touch-pain]], carries sensors as well.

?? Why is the heart more than one tissue?
- It is not; it is a single tissue.
- *It combines muscle, connective tissue, nerve tissue and the lining of vessels, arranged to work together.
- It is made of bone.
- It contains only one type of cell.
>> An organ is a team of tissues, each contributing a different function.

## 3
**How cells act as one: the heart.** Heart muscle cells are linked end to end by thick junctions called intercalated discs. These contain two kinds of connection:

- strong anchoring links, so the cells do not pull apart when they contract,
- tiny pores called gap junctions that let electrical signals pass directly from cell to cell.

A small patch of cells in the upper right chamber, the sinoatrial node, fires on its own about once a second. Its signal spreads through the gap junctions, and the cells contract almost together, so the chamber squeezes as one.

**Surface area by hand: the lung.** The lung's job is to exchange gases, and it needs a vast, thin surface. Each air sac (alveolus) is a tiny ball about 0.2 millimetres across, so its radius is 0.1 mm, or $10^{-4}$ m.

- Area of one sac: $4\pi r^2 = 4 \times 3.14 \times (10^{-4})^2 \approx 1.3 \times 10^{-7}$ m².
- A pair of adult lungs has roughly 480 million sacs (a commonly quoted estimate; figures from 300 to 500 million appear).
- Total: $1.3 \times 10^{-7} \times 4.8 \times 10^8 \approx 60$ m².

That is about the floor area of a large room, folded up inside your chest. No single cell could do this; it takes many thin cells arranged in a particular shape, with a network of blood vessels wrapped around them.

**The rule:** the structure of a tissue or organ suits its job. Thin and large where exchange is needed, strong and elastic where stretch is needed, tightly sealed where leaks must be stopped.

?? Why do gap junctions matter in heart muscle?
- They store blood.
- *They let electrical signals pass directly between cells, so many cells contract together.
- They make the heart bigger.
- They stop the heart from beating.
>> Gap junctions link the cells electrically, so the heart beats as a unit.

## 4
**Under the hood (specialist).**

**What holds tissues together.** Cells in a tissue are linked by several kinds of junction: **tight junctions** seal sheets so fluids cannot leak between cells, **adherens junctions** and **desmosomes** anchor cells mechanically, and **gap junctions** connect their interiors. Between cells lies the **extracellular matrix**, a mesh of proteins such as collagen and elastin and sugar-rich molecules. It is not just filler: it gives strength, guides cell movement and carries signals. Stiffness of the matrix can itself steer what stem cells become (Engler and colleagues, 2006).

**How organs get their shape and size.** In the embryo, signalling molecules called morphogens, together with gene regulation ([[gene-regulation]]), tell cells where they are and what to become. Organ size is limited by pathways such as the Hippo pathway, which senses crowding and tension and controls cell division through the protein YAP. Disrupting it gives oversized organs and tumours in animals.

**Self-organisation.** The Sato and Clevers organoids show that cells can sort and shape themselves into a structure given a stem cell and the right signals. Organoids now exist for gut, kidney, liver, brain and other tissues. Their limits are real: they lack blood vessels and immune cells, are immature, and vary from batch to batch.

**Tissue engineering and replacement.** Options include growing tissue on a scaffold, stripping an organ of its cells to leave its matrix scaffold for reseeding, and 3D printing. Some simple tissues, such as skin grafts and cartilage, are in routine clinical use. Whole complex organs such as the kidney remain out of reach.

**Cell atlases.** The Human Cell Atlas (Regev and colleagues, 2017) aims to map every cell type in the body by sequencing the genes active in each cell. A tissue is increasingly understood as a map of many cell types and states, in specific places.

**Where AI meets it.** Pathologists have long diagnosed illness by looking at stained tissue under a microscope, and deep learning is now used to read those images, to find cancer cells, grade tumours and predict outcomes from slides. Large models trained on millions of slide patches act as general-purpose "foundation models" for pathology. Single-cell and spatial gene-activity data are analysed with machine learning to sort cells into types. The link is practical, not conceptual: AI is a tool for seeing tissue, and it does not explain how tissues form. The hierarchy itself (parts that make bigger parts, with new behaviour at each level) is a useful way to think about layered artificial [[network|networks]], but the comparison is only a loose analogy.

?? What do tight junctions do in a sheet of cells?
- They let electrical signals pass.
- *They seal gaps between cells so fluids cannot leak through between them.
- They carry blood.
- They make cells divide.
>> Sealing the gaps lets an epithelium control exactly what passes through it, by going through the cells.

## 5
**The frontier.**

**Growing replacement organs.** Organoids are small and immature. The goals are to add blood vessels, nerves and immune cells, and to scale up to tissue pieces that can be transplanted. Some groups have implanted lab-grown tissues in animals; routine use in people for solid organs is far off.

**What decides organ size?** Hippo and related pathways are part of the answer, but how an organ "knows" when it has reached the right size, and why a liver can regrow after surgery to almost the same size, are still being worked out.

**Bioelectric signals.** Michael Levin's group and others argue that patterns of voltage across groups of cells help to guide how tissues are shaped, and have shown shape changes in frogs and flatworms by altering them. The role of electrical patterns is under study; how general they are, and how they combine with chemical signals, is not agreed.

**Mapping tissues in space.** Methods that read the genes active in each cell while keeping its place in the tissue are producing the first detailed maps of how cell types are arranged in organs. The unanswered question is how those arrangements arise and how they fail in disease.

**AI and tissue.** AI is being trained on pathology slides, scans and gene-activity maps together. The main questions are whether the models work across hospitals, stains and populations, and whether they reveal biology or just correlations.

Open: what rules turn cells into reliably shaped organs, and how far they can be rebuilt in the lab.

?? What did Sato and Clevers (2009) show with gut organoids?
- That organs cannot be grown outside the body.
- *That single stem cells given the right signals can organise into gut-like tissue with several cell types.
- That stem cells only turn into skin.
- That gap junctions cause cancer.
>> Cells can build tissue structure on their own, which is why organoids are useful for research.

@@ touch-pain
say: Sensors in the skin and body detect touch, heat and damage and send signals to maps of the body in the brain, and the brain decides how much it hurts.
mixup: Pain is not a direct reading of tissue damage. The same injury can hurt a lot or little depending on mood, attention and expectation, and pain can exist with no injury at all. That does not make it imaginary; the pain is real.
real: In 2006 James Cox and colleagues in Cambridge studied three families in northern Pakistan whose members felt no pain at all. One was a boy who performed street shows, walking on hot coals and pushing knives through his arms, and who died after jumping off a roof at around the age of 14. The families carried faulty copies of the gene SCN9A, which makes a sodium channel (Nav1.7) in pain-sensing nerves. The finding made that channel a target for new painkillers.

## 1
Put your hand on a warm cup of tea. A tiny sensor in your skin notices the warmth and sends a message up your arm to the brain. Pick up the cup too fast and it is too hot: another kind of sensor, one that warns of damage, sends a different, urgent message.

The brain has a map of your body, a strip of cells in which the hand has its own patch and the lips have a bigger patch than the back. The message arrives at the right patch, so you know where it is. And then the brain decides how much it should hurt.

That last step surprises people. If you are worried, the same signal can feel worse. If you are in the middle of a game, you might not feel a bruise until later. Pain is not a camera picture of damage. It is the brain's best judgement about whether you are in danger, and what to do about it.

?? Why can the same injury hurt more when you are worried?
- Because worry makes the injury bigger.
- *Because the brain adjusts how much it hurts based on context and attention, not just the signal from the body.
- Because the nerves are broken.
- Because worry is a kind of touch.
>> Pain is shaped by the brain's judgement as well as by the incoming signal.

## 2
**Touch and pain** are two parts of the body's sense of itself, sometimes called the somatosensory system.

**Touch.** Several kinds of sensor sit in and under the skin. Some respond to light brushing, some to steady pressure, some to vibration and some to stretch. The fingertips and lips have many sensors close together, which is why they can feel fine detail.

**Pain.** Special nerve endings called **nociceptors** respond to things that could harm tissue: strong pressure, extreme heat or cold, harmful chemicals. They send signals along two main kinds of fibre. Fast, thinly insulated fibres give a sharp, quick first pain. Slow, uninsulated ones give the dull, burning second pain.

**The route.** Signals travel to the spinal cord, then up to the [[thalamus-hubs|thalamus]], and on to the cortex, where body maps tell you where on your body it happened. Other regions add the emotional side: how unpleasant it is and what to do about it ([[brain-regions]]).

**Why it matters.** Pain relief ranges from simple medicines to nerve blocks, and chronic pain, which lasts beyond healing, affects a large share of adults. Artificial limbs are being given touch feedback so users can feel what they hold.

**What it is not.** Pain is not the same as damage: some injuries cause none and some pain arises without injury. People who cannot feel pain are not lucky, because they often injure themselves badly.

**How to think about it.** The skin is an organ with several tissues and sensors ([[tissues-organs]]). Its signals travel along [[living-neuron|sensory neurons]] as [[action-potential|impulses]]. The brain then works as an interpreter, combining those impulses with what it expects, remembers and feels.

?? What is a nociceptor?
- A kind of muscle.
- *A nerve ending that responds to things that could damage tissue.
- A part of the brain that makes memories.
- A sensor for light touch only.
>> Nociceptors are the sensors that start pain signals.

## 3
**Why you feel pain twice: a worked example.** You stub your toe. The signal has about 1.5 metres to travel from your toe to your brain. Suppose the fast fibres carry it at 20 metres per second and the slow fibres at 1 metre per second.

| Fibre | Speed | Time to travel 1.5 m | What you feel |
|---|---|---|---|
| Fast (A-delta) | 20 m/s | $1.5 / 20 = 0.075$ s | A sharp, quick jab |
| Slow (C) | 1 m/s | $1.5 / 1 = 1.5$ s | A dull, throbbing ache |

So the sharp pain arrives after about 75 milliseconds, and the slower ache about a second and a half after the injury. That is the "double pain" you notice when you hit a toe or a funny bone. The jab says "move now". The ache says "protect it".

**Why rubbing helps: the gate.** In 1965 Ronald Melzack and Patrick Wall proposed the gate control theory. Cells in the spinal cord act as a gate: signals from light-touch fibres can partly close the gate to pain signals. Rubbing a bumped elbow sends touch signals that help to dampen the pain. The theory's details have been revised, but the idea that touch can reduce pain, and that the brain can send signals down to turn it up or down, has held up and led to treatments such as nerve stimulation.

**Why attention matters.** The brain can send signals down to the spinal cord to dampen pain, using the body's own opioid chemicals (endorphins). Distraction, stress, hope and fear all change how much those signals are damped. In 1946 Henry Beecher reported that wounded soldiers asked for far less pain medicine than civilians with comparable surgical wounds, which he linked to the meaning of the wound: a soldier who is injured might be going home, but surgery for a civilian is a misfortune.

?? Why do you feel a quick sharp pain and then a dull ache after stubbing a toe?
- You have two toes.
- *Fast fibres carry the first signal and slow fibres carry the second, so they arrive at different times.
- The brain takes a second to wake up.
- The sharp pain is imagined.
>> Two kinds of fibre with different speeds carry the signals, so they arrive one after the other.

## 4
**Under the hood (specialist).**

**Touch sensors.** Different mechanoreceptors tune to different features: Meissner endings to light, low-frequency flutter, Merkel cells to steady pressure and edges, Pacinian endings to high-frequency vibration, Ruffini endings to skin stretch. In 2010 Bertrand Coste and colleagues (Ardem Patapoutian's laboratory) found Piezo proteins, ion channels that open when the membrane is stretched; Piezo2 is the main sensor for gentle touch and for knowing where your limbs are. Rare people who lack functional Piezo2 have severe problems with touch and with sensing the position of their body (Chesler and colleagues, 2016).

**Pain sensors.** Nociceptors carry channels such as TRPV1 (heat), TRPA1 (irritant chemicals) and others, and the sodium channel Nav1.7. Cox and colleagues (2006) showed that loss of Nav1.7 abolishes pain, while gain-of-function mutations cause extreme pain disorders. That made Nav1.7 an attractive drug target, though it has been difficult to turn into an effective medicine.

**The brain's side.** Touch reaches the primary somatosensory cortex, in a strip called the "homunculus" mapped by Wilder Penfield in the 1930s and 1940s. Pain activates a widespread set of areas. Wager and colleagues (2013) used brain scans and machine learning to build a pattern of activity that predicted how much heat pain people felt, but did not respond to many other unpleasant states; it is an example of how pain can be read from the brain, though the pattern is not a perfect "pain detector".

**Modulation.** A brainstem region, the periaqueductal grey, drives pathways that suppress pain signals at the spinal cord. Levine, Gordon and Fields (1978) found that the drug naloxone, which blocks opioid receptors, reduced the pain relief that people got from a placebo. That implied that expectation of relief triggers the body's own opioids.

**Competing accounts.** Some researchers see pain as the output of a "neuromatrix" of brain networks (Melzack), others as a prediction the brain makes about the body's state, updated by signals ("predictive processing"). The two overlap, and both agree that the experience is built by the brain.

**Where AI meets it.** The link is mainly in engineering. Robots and prosthetics need touch: the GelSight sensor (Johnson and Adelson, 2009) uses a camera behind a soft gel to capture fine detail of contact, and machine learning turns such images into estimates of force and slip. In people, Flesher and colleagues (2016, 2021) used electrodes in the somatosensory cortex of a paralysed man to create touch sensations from a robotic hand. Whether an AI system could ever feel pain is a different question, and there is no evidence that current systems do. A loss function that penalises errors is a training signal, not an experience. Researchers who study how to detect sentience in animals and machines treat that question as open and use it to sharpen what we mean by pain.

?? What did Cox and colleagues (2006) discover about people who feel no pain?
- They have no nerves.
- *They carry faulty copies of the SCN9A gene, which makes a sodium channel in pain-sensing nerves.
- They have extra touch sensors.
- They were only pretending.
>> It showed that one channel is needed for pain signalling, which made it a drug target.

## 5
**The frontier.**

**Better painkillers.** Opioids relieve pain but cause addiction and deaths from overdose. Drugs that target specific channels, such as Nav1.7, have so far disappointed in trials. In 2025 the US Food and Drug Administration approved suzetrigine, a drug that blocks Nav1.8, a different channel in pain-sensing nerves, for acute pain, a step towards non-opioid options.

**Chronic pain.** Pain that lasts after tissue has healed is a major cause of disability. Why the nervous system keeps producing pain when there is no damage (sometimes called nociplastic pain) is not understood. Treatments that combine movement, education and psychological methods help some people, and explain why the brain matters for treatment.

**Placebo and expectation.** Placebo effects on pain are real, but a lot of the older research was small. Larger studies suggest that the effect is smaller than often claimed in some settings and larger in others, and the mechanism is being studied with brain imaging. Beecher's 1946 observation has also been questioned by later work, and is better treated as a prompt for research than as a finding.

**Giving back touch.** Flesher and colleagues (2021) showed that stimulating the cortex could give a person with paralysis useful touch feedback from a robotic arm, which sped up simple tasks. Making the feeling natural, and stable over years, is the open engineering problem.

**Can pain be measured objectively?** Brain-scan patterns, such as Wager's, are an advance, but doctors still rely on what the person says. Whether a reliable objective measure is possible, especially for people who cannot speak, is unresolved.

Open: why pain becomes chronic, how to relieve it without addiction, and how to write the brain's code for touch.

?? What did Melzack and Wall's gate control theory (1965) propose?
- Pain is caused by gates in the skin.
- *Spinal cord circuits can be influenced by touch signals and by signals from the brain, so pain can be turned down as well as up.
- Pain comes from the heart.
- Rubbing a bruise makes it worse.
>> It showed that pain is regulated, not simply transmitted, which led to nerve-stimulation treatments.

@@ transcription
say: A gene is first copied into a messenger molecule called RNA.
mixup: Transcription is not translation. Transcription copies DNA into RNA, in the same chemical language of four letters. Translation is the next step, where the RNA message is read to build a protein.
real: In 1961 Sydney Brenner, François Jacob and Matthew Meselson infected bacteria with a virus and showed that the cell did not build new ribosomes to make the virus's proteins. Instead, the existing ribosomes used a short-lived RNA copy of the virus's genes. This confirmed the "messenger RNA" idea, proposed that year by Jacob and Jacques Monod: genes are first copied into a temporary message, and the message is read.

## 1
Imagine a priceless cookbook that lives in a locked library and can never leave. You want to cook one recipe in the kitchen. You do not take the book into the steamy kitchen, where it could be ruined. You copy that one recipe onto a sheet of paper and take the sheet.

A cell does the same with its genes. The DNA, with all the instructions for building and running you, is stored safely and kept in one place. When the cell needs a certain protein, it makes a working copy of the gene for it, a messenger molecule called **RNA**. The messenger carries the instruction to where proteins are built, and it is later broken down.

That copying step is **transcription**. It means that one gene can be copied many times, that the original stays safe, and that the cell can make more or fewer copies to turn the gene up or down.

?? Why does a cell make an RNA copy of a gene rather than use the DNA directly?
- DNA is too small.
- *The DNA stays safe in one place, many copies can be made, and the amount of copying can be adjusted.
- RNA is made of different letters, so it works better.
- DNA cannot be read.
>> A working copy protects the original and lets the cell control how much of a protein it makes.

## 2
**Transcription** is the process of making an RNA copy of one stretch of DNA. It is done by an enzyme called **RNA polymerase**, which has three jobs: find the start of a gene, unzip the two strands of DNA a little, and build an RNA chain along one of the strands, adding one letter at a time.

DNA uses the letters A, C, G and T ([[dna-structure]]). RNA uses A, C, G and **U** (uracil, in place of T). The polymerase pairs each DNA letter with its partner: A with U, T with A, C with G, G with C. The chain it makes is the messenger RNA.

**The three stages:**

1. **Start.** The polymerase, helped by proteins, lands at a short DNA signal called a promoter, which says "a gene begins here".
2. **Growth.** It moves along, unwinding DNA ahead of it and winding it back behind, making RNA as it goes.
3. **Stop.** At a stop signal it lets go, and the RNA is released.

**Why it matters.** Some modern vaccines and drugs work by giving cells RNA instructions, which is exactly the kind of message transcription makes. Which genes are transcribed also decides what kind of cell you have: a nerve cell and a liver cell have the same DNA but copy different genes ([[gene-regulation]]).

**What it is not.** It is not copying the whole DNA, which happens before a cell divides. Only one gene or a few are transcribed at a time, and many times over.

**How to think about it.** Transcription is the first step in the flow from gene to protein: DNA to RNA to protein. The next step, [[translation]], reads the RNA using the [[genetic-code]]. And messenger RNA is only one of several kinds of RNA, each with its own job ([[rna-roles]]).

?? Which letter does RNA use in place of T?
- G
- *U
- C
- X
>> RNA has uracil (U) where DNA has thymine (T).

## 3
**Transcribing a short gene by hand.** The polymerase reads one DNA strand, the **template**, and builds the RNA to pair with it. The new chain is built in one direction (labelled 5′ to 3′), so it runs the opposite way to the template.

Template strand, read from its 3′ end:

3′ – T A C G G A T C – 5′

Pair each letter: T gives A, A gives U, C gives G, G gives C, G gives C, A gives U, T gives A, C gives G.

Messenger RNA:

5′ – A U G C C U A G – 3′

Notice that the RNA matches the other DNA strand (the "coding" strand, 5′ – ATGCCTAG – 3′) except that T is replaced by U. In this example, AUG is also the usual "start" signal for building a protein.

**How long does it take? A real-size example.** RNA polymerase adds roughly 40 letters per second in human cells (estimates vary from about 20 to 70). The dystrophin gene, which is mutated in Duchenne muscular dystrophy, is about 2.2 million letters long.

$$\frac{2{,}200{,}000}{40} = 55{,}000 \text{ s} \approx 15 \text{ hours}$$

So a single copy of this gene takes well over half a day to make, even though the gene's final protein is encoded in only about 11,000 letters of RNA once the rest has been removed.

**Balance of making and breaking.** If a cell makes 2 copies of an RNA a minute, and each copy has a half-life of 10 minutes, the number settles where making equals breaking. The decay rate is $\ln 2 / 10 \approx 0.069$ per minute, so at steady state:

$$N = \frac{2}{0.069} \approx 29 \text{ molecules}$$

Double the production rate, and the level doubles.

?? What RNA is made from the template 3′ – T A C – 5′?
- 5′ – U A C – 3′
- *5′ – A U G – 3′
- 5′ – T A C – 3′
- 5′ – A T G – 3′
>> T pairs with A, A with U and C with G, and the new strand runs in the opposite direction.

## 4
**Under the hood (specialist).**

**Bacteria.** One polymerase does everything. A helper (a sigma factor) guides it to promoters, which have conserved stretches near 10 and 35 letters before the start. Many genes are grouped in an operon that is transcribed as one message, the idea behind Jacob and Monod's model of gene control in the lac operon.

**Animals, plants and fungi.** Transcription of protein-coding genes uses RNA polymerase II. It needs a crowd of general factors to start, and is controlled by proteins that bind to enhancers, which can be tens of thousands of letters away, and loop to touch the promoter. A complex called Mediator passes their signals to the polymerase. Roger Kornberg won the 2006 Nobel Prize in Chemistry for the structure of this machinery.

**Processing.** In animal cells, the first RNA is edited before use: a protective cap is added to one end, a tail of A's to the other, and non-coding stretches (introns) are cut out, with coding stretches (exons) joined. Choosing which exons to keep gives several different proteins from one gene.

**Bursts, not a steady flow.** Golding and colleagues (2005) watched single messenger RNA molecules being made in living bacteria and found that they are produced in bursts, separated by quiet periods. This makes cells with identical genes differ in how much product they have, which is called gene-expression noise.

**Measuring transcription.** RNA sequencing counts the RNA molecules in a sample and tells you which genes are active. Single-cell versions do this one cell at a time.

**Where AI meets it.** Deciding which genes are on, from the DNA letters alone, is a prediction problem with a very long input. Models such as Enformer (Avsec and colleagues, 2021) use [[attention]] over about 200,000 letters of DNA to predict gene activity across many cell types, which lets them take distant enhancers into account. They help to guess the effect of a mutation in a stretch that does not code for protein. Transcription also gave the field of vaccines a new tool: messenger RNA made in a laboratory and delivered to cells ([[vaccines-programmes]]). The analogy to [[language-model|language models]] is loose: DNA looks like text, but its "grammar" is shaped by chemistry, three-dimensional folding and the state of the cell, and the models learn correlations from data, not physical mechanisms.

?? What is a gene's enhancer?
- The stop signal for transcription.
- *A stretch of DNA that can be far from the gene and boosts its transcription when proteins bind to it.
- A kind of RNA.
- The part of the gene that becomes protein.
>> Enhancers are control elements that loop to touch the promoter and adjust how often the gene is copied.

## 5
**The frontier.**

**How much of the genome is functional?** The ENCODE project (2012) reported biochemical activity, including transcription, across most of the human genome and suggested a large functional fraction. Graur and colleagues (2013) argued that this confused activity with function, and that much of it is noise. The debate shows how hard it is to say what counts as a gene, and it remains active.

**Reading the regulatory code.** We know the genetic code for protein, but the code that tells cells when and where to copy a gene, written in enhancers and promoters, is far less understood. Models trained on huge amounts of data, such as Enformer and its successors, can predict gene activity from sequence better than before, but they often struggle to predict the effect of a single change in an individual's DNA, and to capture long-range effects reliably.

**Bursts and noise.** Why genes fire in bursts, and whether cells use this on purpose, is not fully known. Evidence is growing that the three-dimensional shape of DNA and small droplet-like clusters of proteins at gene control sites play a role, but how much is debated.

**Medicine.** RNA vaccines and drugs that target RNA have moved quickly into the clinic. Designing the best sequence for stability and for making protein, and getting RNA to the right cells, are active areas where machine learning is being applied.

**What counts as a gene?** Large amounts of RNA are made that never become protein. Whether many of these RNAs have functions of their own is one of the open questions in molecular biology.

Open: how enhancers find the right promoter, how to predict the effect of a change in a non-coding region, and how much transcription is useful and how much is noise.

?? What did Golding and colleagues (2005) observe in bacteria?
- RNA is made in a perfectly steady stream.
- *Single RNA molecules were made in bursts separated by quiet periods.
- Bacteria do not make RNA.
- RNA was made only at night.
>> Seeing single messages appear in living cells revealed that gene output is bursty, adding noise between identical cells.

@@ translation
say: Ribosomes read the RNA message and join amino acids in order to build a protein.
mixup: Here "translation" means turning an RNA message into a protein, not turning one human language into another. The word was chosen because the cell moves from one chemical alphabet (four RNA letters) to another (twenty amino acids).
real: In 1961 Marshall Nirenberg and Heinrich Matthaei at the US National Institutes of Health added an artificial RNA made only of the letter U to a mixture from broken-open bacteria. The mixture built a protein chain made of one amino acid only, phenylalanine. So the three-letter word UUU stands for phenylalanine: the first word of the genetic code was read. Nirenberg shared the 1968 Nobel Prize in Physiology or Medicine for cracking the code.

## 1
Imagine a knitting machine that reads a long strip of punched paper. It reads three holes at a time, and each pattern of holes means "add a red stitch" or "add a blue stitch". As the paper feeds through, a long coloured scarf grows, stitch by stitch, in exactly the order the strip dictates.

A cell has such a machine. It is called a **ribosome**. The strip is the messenger RNA that was copied from a gene. The ribosome reads the message three letters at a time. Each triplet tells it which building block to add next, and the building blocks are small molecules called amino acids. Joined in a line, they make a protein.

That reading-and-building step is **translation**. Everything in a cell, from the enzymes that digest food to the fibres in muscle, was built this way.

?? What does a ribosome do?
- It copies DNA.
- *It reads an RNA message and joins amino acids in the right order to build a protein.
- It stores genes.
- It breaks down proteins.
>> The ribosome is the machine that turns the RNA message into a chain of amino acids.

## 2
**Translation** is the process by which the sequence of letters in a messenger RNA is converted into the sequence of amino acids in a protein.

The parts:

- **mRNA**, the message, made by [[transcription]].
- **Ribosome**, the machine: two pieces that clamp around the message. Its work is done mostly by RNA, not protein ([[rna-roles]]).
- **Transfer RNA (tRNA)**, a set of adaptor molecules. Each has an "anticodon" at one end that pairs with a three-letter codon on the message, and the matching amino acid attached to the other end.
- **Amino acids**, the 20 building blocks.

The meaning of each triplet is fixed by the [[genetic-code]]: 64 possible codons, 61 that stand for an amino acid and 3 that mean "stop". Several codons often stand for the same amino acid.

**The three stages:**

1. **Start.** The ribosome attaches to the message and finds the start codon, AUG, which also means the amino acid methionine.
2. **Elongation.** One codon at a time, a matching tRNA arrives, the ribosome joins its amino acid to the growing chain, and the ribosome slides along by three letters.
3. **Stop.** At a stop codon, no tRNA matches. Release factors free the finished chain.

**Why it matters.** Several antibiotics work by blocking bacterial ribosomes, which differ in shape from ours, and RNA vaccines rely on our own ribosomes making a protein from the message they carry.

**How to think about it.** Translation is the second half of the path from gene to protein. It needs [[organelles|small structures]] in the cell (the ribosomes), and its output, a chain of amino acids, goes on to fold into a working shape ([[protein-folding]]).

?? What does a stop codon do?
- It starts translation.
- *It ends the chain, because no tRNA matches and release factors free the protein.
- It adds an amino acid.
- It copies the message.
>> Three of the 64 codons signal the end of the protein.

## 3
**Translating a message by hand.** Take this messenger RNA, split into triplets starting at the first AUG:

5′ – AUG GCU UAC GGA UAA – 3′

Look each codon up in the genetic code:

| Codon | Meaning |
|---|---|
| AUG | Start, methionine (Met) |
| GCU | Alanine (Ala) |
| UAC | Tyrosine (Tyr) |
| GGA | Glycine (Gly) |
| UAA | Stop |

Protein: **Met – Ala – Tyr – Gly**, four amino acids long.

**A slip changes everything.** If the first letter were lost, so the reading started "UGG CUU ACG GAU AA", every triplet would change: Trp, Leu, Thr, Asp. This is a **frameshift**, and it is why a single missing letter in a gene can ruin a protein. Changing only the third letter of a codon, such as GCU to GCC, often makes no difference because both mean alanine.

**How fast?** Bacterial ribosomes add about 15 to 20 amino acids per second, and those in human cells about 3 to 6. A protein of 300 amino acids takes about 300 / 15 = 20 seconds in a bacterium and one to two minutes in a human cell.

**What it costs.** Each peptide bond uses about four high-energy phosphate bonds, from loading the tRNA with its amino acid and from the steps in moving the ribosome along. Cells spend a large share of their energy on making proteins.

?? What would the first three amino acids be if the message started AUG GCU UAC?
- Met, Gly, Tyr
- *Met, Ala, Tyr
- Ala, Met, Tyr
- Tyr, Ala, Met
>> AUG is methionine, GCU is alanine and UAC is tyrosine, read in order.

## 4
**Under the hood (specialist).**

**The ribosome.** In bacteria it is a 70S particle made of a small subunit (30S) and a large one (50S). Eukaryotes have an 80S ribosome (40S and 60S). It has three tRNA sites: A (arrival), P (peptide) and E (exit). The step that joins amino acids is done by ribosomal RNA, not protein, so the ribosome is a ribozyme: Noller and colleagues provided early evidence in 1992, and the 2000 structures of the large subunit by Steitz and by Moore, with others, made this clear. Ramakrishnan, Steitz and Yonath shared the 2009 Nobel Prize in Chemistry for the ribosome's structure.

**Accuracy.** Mistakes in adding an amino acid happen about once in every 1,000 to 10,000 added. Two checks give this: tRNAs are loaded with the right amino acid by dedicated enzymes with proofreading, and the ribosome checks codon-anticodon matches twice, using energy from GTP to give wrong matches time to fall away.

**Antibiotics.** Tetracyclines block the A site in the 30S subunit. Macrolides such as erythromycin bind in the exit tunnel of the 50S subunit. Aminoglycosides cause misreading. They work because bacterial and human ribosomes differ, though differences are not total, which explains some side effects.

**Control.** Cells can speed up or slow translation of particular messages. A messenger may carry signals that recruit the ribosome, or be held back by small RNAs. The choice of synonymous codons matters, because a codon that matches a rare tRNA slows the ribosome, which can change how the protein folds as it emerges.

**Where AI meets it.** The idea of the translator in AI and in the cell share a name only by coincidence of language, yet there is a real parallel: the ribosome applies a fixed lookup table from three-letter words to symbols, and sequence-to-sequence models ([[seq2seq]]) learn their own tables from data. The more concrete connections are with proteins. Language models trained on millions of protein sequences, such as ESM-2 (Lin and colleagues, 2023), treat amino acids like [[tokens]] and learn features that predict structure and function. And AlphaFold 2 (Jumper and colleagues, 2021) predicts how the chain translation makes will fold ([[protein-folding]]); John Jumper and Demis Hassabis shared the 2024 Nobel Prize in Chemistry for it, with David Baker for protein design. The analogy to human language is loose: proteins have no "meaning" outside the physics of folding, and models of them are statistical tools, not translators.

?? Why can a missing single letter in a gene be so damaging?
- It removes one amino acid only.
- *It shifts the reading frame, so every codon after it is read wrongly.
- It makes the ribosome stop working.
- It has no effect.
>> Codons are read in threes, so a one-letter slip scrambles all the triplets that follow.

## 5
**The frontier.**

**Do all ribosomes work the same?** The textbook ribosome is treated as one machine. Evidence now shows that ribosomes in different cells and conditions differ in their RNA and protein parts, and that these differences may favour some messages. Whether this "specialised ribosome" idea is widespread, or limited to a few cases, is debated.

**Translation and folding together.** Proteins start to fold while still being made. Slow codons can pause the ribosome and give a segment time to fold. How far the choice among synonymous codons shapes a protein, and how much this should guide the design of RNA vaccines and drugs, is under active study.

**Quality control.** Ribosomes sometimes stall on broken or damaged messages, and cells have systems to rescue them and clear the product. Failures in these systems are linked to disease in the nervous system, and the details are still being worked out.

**Rewriting the code.** Chin's group and others have engineered cells to use extra amino acids beyond the usual twenty, and Chin's group built bacteria with a compressed genome that frees codons for new meanings (Fredens and colleagues, 2019). The aim is to make proteins with new chemistry. How far cells can accept such changes is still being tested.

**AI and the ribosome.** Protein language models and structure predictors work on the product of translation, not the process. The next challenge is predicting how fast and how well a messenger will be translated in a given cell, which still depends on many factors that models handle poorly.

Open: how much translation is regulated at the level of the ribosome, how to design messages that make the most protein with the least reaction, and how the code can be rewritten.

?? What did Nirenberg and Matthaei (1961) show with an RNA made only of U?
- That RNA copies DNA.
- *That UUU codes for phenylalanine, the first word of the genetic code to be read.
- That ribosomes are made of DNA.
- That proteins carry genes.
>> An RNA of only U produced a chain of only phenylalanine, linking one triplet to one amino acid.

@@ transport
say: Substances cross membranes by diffusion, osmosis, and active transport that uses energy.
mixup: Osmosis is not water being "pulled" by the salt. Water moves in both directions all the time, and the net flow goes towards the side where there is less free water, meaning the side with more dissolved particles. Also, "active" transport is not simply faster; it is the kind that works against the natural flow and costs energy.
real: In 1957 the Danish scientist Jens Christian Skou, working on the nerves of crabs, found an enzyme in the cell membrane that broke down ATP only when both sodium and potassium were present. It turned out to be the sodium-potassium pump, which pushes sodium out of cells and potassium in, using energy. Skou was awarded a share of the 1997 Nobel Prize in Chemistry. In many animal cells, this single pump uses a large fraction of the cell's energy.

## 1
Picture a school with a wall around it and gates in the wall. At break time, the playground is crowded, and there is a big empty field outside. Pupils drift out through any open gate without anyone telling them to, because crowds spread out. That is **diffusion**.

Now suppose the gate is too small for the pupils but fine for small balls, and there are more balls inside than outside. The balls flow out on their own. That is how some things cross a cell's wall for free.

But what if the school wants to keep its football inside, even though the field outside is empty? A guard would have to carry it back through the gate against the flow. That takes effort. That is **active transport**.

A living cell has such a wall, the membrane, and it uses all three methods to bring in what it needs and push out what it doesn't.

?? What makes active transport different from diffusion?
- It is slower.
- *It moves things against their natural flow and costs energy.
- It only moves water.
- It happens outside cells.
>> Diffusion needs no energy; active transport pays for pushing things the "wrong" way.

## 2
Cells are surrounded by a thin oily layer, the membrane ([[cell-membrane]]), that lets some things through and not others. There are three main ways to cross.

- **Diffusion.** Particles spread from where they are crowded to where they are scarce. Small, oily molecules such as oxygen and carbon dioxide slip straight through the membrane. Others need help from protein channels or carriers (this is called facilitated diffusion), but it still needs no energy, because the particles move downhill.
- **Osmosis.** The diffusion of water across a membrane that lets water through but not the dissolved particles. Water moves towards the side where the dissolved particles are more concentrated.
- **Active transport.** Protein pumps use energy, usually from ATP, to push substances uphill, from low concentration to high. This is how a cell keeps more potassium inside and more sodium outside than chance would give.

**Why it matters.** Hospital drips are made salty enough to match the body's fluids, so that cells do not swell or shrink. Salting food pulls water out of bacteria. A plant wilts when its cells lose water and goes firm again when they take it up. Your kidneys ([[kidneys]]) and your lungs ([[breathing-circulation]]) depend on these processes.

**What it is not.** It is not the same as the flow of blood or air. Those carry things over long distances; the processes here move particles across thin barriers.

**How to think about it.** Diffusion is the result of the random jiggling of molecules ([[brownian-motion]]), which spreads everything out. Active transport is the cell paying to resist that spreading, and the cell membrane's job is to decide who gets through. Water ([[water-life]]) is the medium for it all.

?? A cell is placed in very salty water. Which way does water move by osmosis?
- Into the cell.
- *Out of the cell, towards the saltier side.
- It does not move.
- Salt moves in and water stays.
>> Water flows towards the side with more dissolved particles, so the cell shrinks.

## 3
**How far can diffusion take you? A worked example.** For a particle spreading in one direction, the typical time to travel a distance $x$ is about

$$t \approx \frac{x^2}{2D}$$

where $D$ is the diffusion coefficient. For a small molecule such as glucose in water, $D \approx 10^{-9}$ m²/s.

- Across a cell of 10 micrometres ($10^{-5}$ m): $t = \frac{(10^{-5})^2}{2 \times 10^{-9}} = \frac{10^{-10}}{2 \times 10^{-9}} = 0.05$ s.
- Across 1 centimetre ($10^{-2}$ m): $t = \frac{10^{-4}}{2 \times 10^{-9}} = 50{,}000$ s, about 14 hours.

Distance is squared, so a thousand times farther takes a million times longer. Diffusion is superb for cell-sized distances and hopeless over body-sized ones. That is why large animals need a circulatory system to carry oxygen and nutrients, and why cells are small.

**How strong is osmosis? The pressure by hand.** The osmotic pressure is $\Pi = iCRT$. For body fluids, salt (sodium chloride) at 0.15 mol per litre splits into two particles, so the total is about 0.30 mol of particles per litre, or 300 mol/m³. At body temperature, $T = 310$ K, and $R = 8.314$ J/(mol·K):

$$\Pi \approx 300 \times 8.314 \times 310 \approx 7.7 \times 10^5 \text{ Pa} \approx 7.6 \text{ atmospheres}$$

A cell in pure water would face a pressure of that order trying to push water in, which is why animal cells without a wall can burst, and plants have rigid walls.

**Why a hospital drip is 0.9% salt.** A solution of 0.9 grams of salt in 100 millilitres has about 0.154 mol/L of NaCl, so about 300 milliosmoles of particles per litre, matching blood. Cells neither swell nor shrink in it, so it is called isotonic.

?? Diffusion over 10 micrometres takes 0.05 s. About how long would it take over 100 micrometres, ten times farther?
- 0.5 s
- *About 5 s
- 50 s
- 0.005 s
>> Time scales with the square of distance, so ten times the distance takes a hundred times as long.

## 4
**Under the hood (specialist).**

**Rates.** Fick's first law says the flow of a substance is proportional to the steepness of its concentration change: $J = -D \, dC/dx$. For a membrane, this becomes $J = P \,\Delta C$, where the permeability $P$ is high for small, oily molecules and very low for ions, which cost a lot of energy to move through an oily layer.

**Channels and carriers.** Channels let particles through a pore, at rates of up to tens of millions of ions per second. They can be very selective: the potassium channel passes potassium about ten thousand times better than sodium, which is slightly smaller. Roderick MacKinnon's 1998 structure showed how a narrow filter lined with oxygen atoms replaces the water around the ion (he shared the 2003 Nobel Prize). Aquaporins, found by Peter Agre's group in the early 1990s, are channels that pass water very fast but block ions. Carriers change shape between two states, "open to the inside" and "open to the outside". They are slower than channels (hundreds to thousands per second).

**Pumps and coupling.** Primary active transport uses ATP directly: the sodium-potassium pump moves 3 sodium ions out and 2 potassium ions in for each ATP. Secondary active transport uses the downhill flow of one substance to power the uphill flow of another. In the gut and kidney, sodium flowing in drags glucose in with it.

**Why the numbers matter: the Nernst equation.** If a channel lets one ion through, the ion flows until its electrical pull balances its concentration push:

$$E = \frac{RT}{zF}\ln\frac{C_{\text{out}}}{C_{\text{in}}}$$

For potassium, with 5 mM outside, 140 mM inside, at 37 degrees Celsius ($RT/F \approx 26.7$ mV), $z = 1$:

$$E = 26.7 \times \ln(5/140) = 26.7 \times (-3.33) \approx -89 \text{ mV}$$

That is close to the resting voltage of many cells, which is why the pump's work to maintain the potassium gradient is the source of nerve signals ([[action-potential]]).

**Failure modes.** In cystic fibrosis, a faulty chloride channel (CFTR) leaves mucus thick and sticky. In cholera, toxin leaves a channel stuck open, so the gut loses huge amounts of water; oral rehydration salts, which use the glucose-sodium carrier to drag water in, have saved millions of lives.

**Where AI meets it.** The link is real but narrow. Structure prediction with AlphaFold 2 has trouble with transporters because each one has several shapes, and the program tends to give one; del Alamo and colleagues (2022) showed that altering the inputs can coax it to produce alternative shapes. Machine-learning models are also used to predict whether a drug molecule will cross membranes, an early check in drug discovery. These are tools for studying transport, not parallels with it.

?? Why does diffusion alone not supply oxygen to the cells of a large animal?
- Oxygen cannot dissolve.
- *Diffusion time grows with the square of distance, so over centimetres it is far too slow.
- Large animals have no membranes.
- Oxygen only moves by osmosis.
>> Diffusion works over cell-sized distances; blood circulation carries oxygen the rest of the way.

## 5
**The frontier.**

**Seeing transporters at work.** Cryo-electron microscopy now gives structures of many pumps, carriers and channels at near-atomic detail. But a structure is a snapshot, and a transporter is a machine that moves through several shapes. Linking the snapshots into a full movie of each cycle is hard. Computer simulation of atoms, and now machine-learning methods that sample alternative shapes (del Alamo and colleagues, 2022), are being used to fill the gaps.

**How selective channels really work.** The ion selectivity of the potassium channel has been argued over since MacKinnon's structure. Competing accounts disagree about whether the filter's snug fit, its electric charge, or the way ions interact in the filter matters most, and simulations suggest the answer is a mixture.

**Drugs and delivery.** Many drugs enter cells through transporters, and many cells are protected by pumps that push drugs out, a major cause of cancer cells resisting chemotherapy. Predicting which transporters handle a new drug is still hard. Getting large molecules, such as RNA and proteins, across membranes into the right cells, is one of the main challenges for new medicines.

**Water and its channels.** Whether and how the brain's waste-clearance system, sometimes called the glymphatic system, relies on aquaporin water channels is under debate, with conflicting evidence from different laboratories.

**Climate and plants.** How plants regulate their water and salt transport under drought and salty soil is central to designing crops for a warmer world.

Open: the full mechanism of selectivity, how to predict which molecules cross membranes, and how to deliver large drugs into cells.

?? What did Skou discover in 1957?
- A channel that passes only water.
- *An enzyme in the membrane that uses ATP and needs both sodium and potassium, later named the sodium-potassium pump.
- That osmosis needs no membrane.
- The structure of the ribosome.
>> It was the first pump identified, showing that cells spend energy to keep ions unevenly spread.

@@ vaccines-programmes
say: When enough people in a community are immune, an infection finds it hard to spread, which also protects people who cannot be vaccinated.
mixup: Herd immunity does not mean everyone must be vaccinated, and it does not mean a vaccine protects you only if others have one. Your own vaccine protects you first. The group effect is a bonus that protects people who cannot be vaccinated, and it depends on how infectious the disease is.
real: The last known person to catch smallpox in the natural way was Ali Maow Maalin, a hospital cook in Merca, Somalia, in October 1977. The World Health Organization declared smallpox eradicated in 1980, after a worldwide campaign led by teams who traced each case and vaccinated the people around it, a method called ring vaccination. It remains the only human disease eradicated by deliberate effort.

## 1
Imagine a field of dry grass with a few patches of bare earth. A spark lands. If the grass is thick, the fire runs from blade to blade. But if many patches are bare, the fire keeps running out of fuel before it can spread far. Even the grass in the middle of the bare patches is safe, not because it is fireproof but because the flames cannot reach it.

An infection spreads from person to person in the same way. Each person who is **immune**, because they have had the illness or a vaccine, is like a patch of bare earth. When enough people in a community are immune, the infection keeps running out of people to catch it, and it dies out.

That is how your vaccine can protect a baby who is too young to have one. The baby is surrounded by people who cannot pass the germ on. It is called **herd immunity**, and vaccination programmes aim to reach it.

?? How can your vaccine help to protect a baby who is too young to be vaccinated?
- It passes through the air to the baby.
- *If enough people around the baby are immune, the infection finds it hard to reach them.
- Babies cannot catch any illnesses.
- Vaccines change the baby's genes.
>> When many people are immune, the germ has few ways to travel, which shields those who are not.

## 2
A **vaccination programme** is a planned effort to vaccinate enough of a population to protect both individuals and the community. It works at two levels:

- **Direct protection.** A vaccine trains your immune system to recognise a germ, so that you are less likely to catch it or become seriously ill ([[immune-memory]]).
- **Indirect protection (herd immunity).** Vaccinated people are less likely to carry and pass on the germ, so there are fewer chains of spread. People who cannot be vaccinated, such as newborns, people on certain treatments and some with weak immune systems, are safer.

How much coverage is enough depends on how catchy the illness is. The measure is the **basic reproduction number**, $R_0$: the average number of people one infected person would infect in a population with no immunity. Measles has an $R_0$ of about 12 to 18, so it needs very high coverage. Seasonal flu has one of about 1.3, so a much lower proportion would stop its spread, but the flu changes each year, which is why people need new shots ([[pathogens]], [[viruses]]).

**Where you meet it.** Vaccination programmes have eradicated smallpox and greatly reduced diseases such as polio and measles. Schools, clinics and routine childhood schedules are all part of the system.

**What it is not.** It is not a promise that no one will ever get ill, and it is not "all or nothing": vaccines vary in how well they work, and protection can fade.

**How to think about it.** Herd immunity is the point where, on average, each case leads to fewer than one new case, so the outbreak shrinks. This is the logic of [[epidemic-models]], and it connects the science of one body's memory of a germ to the arithmetic of a whole population.

?? Why does measles need higher vaccination coverage than seasonal flu to be controlled?
- Measles vaccines are weaker.
- *Measles is far more infectious, so one case would spread to many more people if they were not immune.
- Measles is not a virus.
- Flu spreads only by touching.
>> A higher reproduction number means more people must be immune to bring spread below one new case per case.

## 3
**The herd-immunity threshold by hand.** If a fraction $p$ of the population is immune, only a fraction $1-p$ can be infected. Each case therefore infects, on average, $R_0 (1-p)$ people. Spread stops growing when this falls to 1:

$$R_0(1-p) = 1 \quad\Rightarrow\quad p = 1 - \frac{1}{R_0}$$

| Disease | Typical $R_0$ | Share that must be immune |
|---|---|---|
| Seasonal flu | 1.3 | $1 - 1/1.3 \approx 23\%$ |
| Polio | 5 | $1 - 1/5 = 80\%$ |
| Measles | 15 | $1 - 1/15 \approx 93\%$ |

**Vaccines are not perfect.** If a vaccine protects 97% of those who get it, as two doses of measles vaccine do, then coverage $c$ gives immunity of $0.97c$. To reach 93.3% immune:

$$c = \frac{0.933}{0.97} \approx 0.96$$

So about 96 per cent of people would need two doses. This is why measles returns when coverage falls to the low nineties, even though the figure sounds high.

**What a small drop does.** Suppose coverage of an $R_0$ = 15 disease falls from 97 to 90 per cent. Immunity falls from about 94% to 87%. Now each case infects $15 \times (1 - 0.87) \approx 1.9$ people, so the disease can spread again, slowly at first and then quickly.

?? For a disease with $R_0 = 4$, what share of the population must be immune to stop spread?
- 25%
- 50%
- *75%
- 96%
>> $1 - 1/4 = 0.75$.

## 4
**Under the hood (specialist).**

**A simple model.** The standard SIR model splits people into susceptible (S), infected (I) and recovered or immune (R). Infections occur at rate $\beta S I$, and recovery at rate $\gamma I$, so $R_0 = \beta/\gamma$. Vaccination moves people from S to R. A few lines of code show the effect:

```python
def final_size(R0, coverage, eff=0.97, gamma=1/7, dt=0.1, days=600):
    beta = R0 * gamma
    S, I = 1 - coverage * eff - 1e-4, 1e-4
    ever = I
    for _ in range(int(days / dt)):
        new = beta * S * I * dt
        S -= new
        I += new - gamma * I * dt
        ever += new
    return ever      # share of the population ever infected
```

With $R_0$ = 15 and a 97% effective vaccine, this gives about 100% infected with no vaccination, about 10% at 90% coverage, 2% at 95%, and under 0.1% at 97%. The sharp fall near the threshold is what makes the last few per cent of coverage so valuable.

**Complications that real programmes face.**

- **Uneven coverage.** An average of 95% can hide pockets at 70%, where outbreaks start. Measles outbreaks follow the gaps.
- **Mixing.** People do not meet at random. If those who are most connected are immune, the threshold falls; Britton, Ball and Trapman (2020) showed in models of COVID-19 that heterogeneity in contacts could lower the threshold well below the simple formula.
- **Imperfect vaccines.** Some vaccines prevent disease but only partly reduce spread, so the herd effect is smaller. Protection can wane and need boosters.
- **Evolving germs.** Flu and coronaviruses change, so protection needs updates.
- **Targeting.** Ring vaccination, used for smallpox and Ebola, vaccinates contacts of each case. Pulse campaigns and school programmes catch the missed.

**Safety monitoring.** After licensing, programmes track side effects in large databases. Studies of more than 650,000 Danish children (Hviid and colleagues, 2019) found no link between the measles-mumps-rubella vaccine and autism, which settled a question raised by a 1998 paper that was later retracted.

**Where AI meets it.** The link is with modelling and forecasting. Agent-based simulations of whole populations, such as the model that informed UK policy in early 2020, track millions of simulated people and their contacts. Teams then combine many models, including machine-learning ones, into forecasts, and ensembles have tended to beat single models. Machine learning is also used to design vaccine components, for example by predicting how viral proteins change shape ([[protein-folding]]). The difficulty is the same as in any prediction: models are only as good as their assumptions about people's behaviour, which AI has not solved.

?? What does ring vaccination do?
- Vaccinates everyone in a country.
- *Vaccinates the contacts of each known case, to stop chains of infection.
- Vaccinates only children.
- Tests all animals.
>> By surrounding each case with immune people, outbreaks can be contained with fewer doses.

## 5
**The frontier.**

**Finishing eradication.** Smallpox is the only human disease eradicated so far. For polio, wild types 2 and 3 have been certified as eradicated, and wild type 1 still circulates in a small number of countries, mainly Afghanistan and Pakistan. Rare cases of vaccine-derived polio, where the weakened virus in the oral vaccine changes and regains the ability to spread in under-vaccinated communities, complicate the endgame. Whether measles can be eradicated depends mostly on reaching and keeping very high coverage everywhere.

**Better vaccines.** The aims include vaccines that give lasting protection against changing viruses such as flu and coronaviruses, and vaccines for diseases such as HIV and malaria, where decades of effort have produced only partial success. The malaria vaccines RTS,S and R21 recommended by the WHO in 2021 and 2023 give partial protection in young children.

**Heterogeneity and the true threshold.** Britton and colleagues (2020) argued that real populations may need less than the simple formula says, because the most connected people are infected or vaccinated first. Others have cautioned that the effect depends on assumptions that are hard to verify. The threshold is not a single number for any real disease.

**Hesitancy and trust.** Falling uptake in some places is driven by misinformation, mistrust and access. Studies of what actually changes behaviour, including making vaccination easy and trusted messengers, are active, and results vary by place and time. This is a question where social science matters as much as biology.

**Surveillance.** Wastewater testing and genomic sequencing can spot outbreaks early. How to combine these streams with models, including AI forecasts, in a way that health departments can trust is open.

Open: how to keep coverage high where trust is low, how to build vaccines against fast-changing viruses, and how to turn outbreak models into reliable early warnings.

?? What did Britton, Ball and Trapman (2020) show about herd immunity?
- It is impossible for any disease.
- *In models, differences in how many contacts people have can lower the threshold below the simple $1 - 1/R_0$ figure.
- It always equals 50%.
- Vaccines never produce it.
>> People who meet more others are infected or vaccinated first, which removes the best spreaders early.

@@ viruses
say: A virus is a packet of genes that can copy itself only by taking over a living cell.
mixup: A virus is not a tiny bacterium. Bacteria are living cells that grow and divide on their own, and many are harmless or helpful. A virus has no cell and no metabolism of its own and copies itself only inside a host, which is why antibiotics do not work on it.
real: In 1952 Alfred Hershey and Martha Chase studied a virus that infects bacteria (a phage). They labelled the virus's DNA with radioactive phosphorus and its protein coat with radioactive sulphur, then let it infect bacteria and shook the mixture in a kitchen blender to knock off the empty coats. The radioactive phosphorus, in the DNA, ended up inside the bacteria, while the sulphur stayed outside with the coats. This was strong evidence that the genes are made of DNA, not protein.

## 1
Imagine a tiny USB stick that carries a set of instructions and has no computer of its own. On its own, it does nothing. But if you plug it into a computer, the computer starts to follow its instructions, and soon it is making hundreds of copies of the stick, which then go and look for other computers.

A **virus** is like that. It is a small packet of genetic instructions, wrapped in a protein coat. It has no way to make energy, grow or make proteins by itself. When it gets inside a living cell, though, it hijacks the cell's machinery to copy the virus's genes and build new coats. Soon the cell is full of new viruses, which burst out or leave to find other cells.

Viruses infect every kind of life: animals, plants, fungi, bacteria and even other viruses. They are far smaller than the cells they infect.

?? Why can a virus not multiply by itself?
- It is too heavy.
- *It has no machinery of its own to copy its genes or make proteins, so it must use a host cell's.
- It has no genes.
- It lives only in water.
>> A virus carries instructions but not the factory.

## 2
A **virus** consists of:

- **Genetic material**, either DNA or RNA ([[dna-structure]]), from a few thousand to a couple of million letters long.
- A **protein coat** (capsid), which protects the genes.
- Sometimes an **outer envelope** taken from the host cell's membrane, with spikes that help it attach.

**How it copies itself.**

1. **Attach**: spike proteins fit receptors on a host cell, so each virus infects only certain cells.
2. **Enter**: the virus or its genes get inside.
3. **Take over**: the cell's machinery reads the viral genes ([[transcription]], [[translation]]) and copies them.
4. **Assemble**: new coats and genes come together into new viruses.
5. **Leave**: the new viruses burst out of the cell or bud off from it.

**Why it matters.** Vaccines ([[vaccines-programmes]]), seasonal flu, and tools that carry genes into cells all rely on how viruses behave. Some viruses cause disease ([[pathogens]]); many are harmless; and some help to regulate the number of bacteria in the oceans.

**What it is not.** It is not a cell, and it is not treated by antibiotics. Antiviral drugs exist, but they are fewer and usually aimed at one virus or family.

**Is it alive?** Biologists disagree. Without a host, a virus has no metabolism and does nothing, so many say it is not alive. But it has genes, evolves by natural selection and reproduces, which are hallmarks of life. Some biologists say the answer depends on the definition: a virus outside a cell is a particle, while inside a cell it acts like a living thing. There is no agreed answer, and the question helps to sharpen what "alive" means.

**How to think about it.** A virus is the minimum "parasite": genes and a coat, relying on [[cells]] for everything else. That is why they can only be understood together with what a cell provides.

?? Why do antibiotics not work against viruses?
- Viruses are too big.
- *Antibiotics target machinery that bacteria have, such as their cell walls and ribosomes, and viruses do not have it.
- Antibiotics only work on fungi.
- Viruses hide in water.
>> Viruses use the host's machinery, so there is little of their own for an antibiotic to hit.

## 3
**How fast can a virus grow? A worked example.** A bacteriophage such as T4 infects a bacterium, takes about 25 to 30 minutes to make new virus particles, and then bursts the cell open, releasing roughly 100 new viruses. Growth of this kind was first measured in the one-step growth experiment of Ellis and Delbrück (1939).

Suppose 1 virus meets a plentiful supply of bacteria and every new virus finds a new host:

| Cycle | Time | Viruses |
|---|---|---|
| 0 | 0 min | 1 |
| 1 | 30 min | 100 |
| 2 | 60 min | 10,000 |
| 3 | 90 min | 1,000,000 |
| 4 | 120 min | 100,000,000 |

After two hours there could be 100 million viruses from just one. In real life, growth slows when bacteria run out, viruses miss their targets, and hosts defend themselves, but the arithmetic explains why an infection can go from nothing to overwhelming in a day.

**Size comparison.** A typical virus is 20 to 300 nanometres across. A bacterium is about 1,000 to 5,000 nanometres, and a human cell about 10,000 to 30,000. The poliovirus, at around 30 nanometres, is tens of times narrower than a typical bacterium.

**Mutation.** Many RNA viruses make a copying error roughly once in every 10,000 to a million letters copied (Sanjuán and colleagues, 2010), much more often than DNA-based life. With genomes of 10,000 letters and billions of copies, nearly every possible single change appears in an infected person each day. That is why viruses such as flu and HIV evolve fast.

?? Starting from 1 virus and a burst of 100 per cycle, how many viruses are there after 3 cycles, if every virus finds a host?
- 300
- 3,000
- *1,000,000
- 100,000,000
>> Each cycle multiplies by 100, so after three cycles it is $100^3 = 1{,}000{,}000$.

## 4
**Under the hood (specialist).**

**Classification.** David Baltimore (1971) classified viruses by how they make messenger RNA from their genes, giving seven groups:

| Group | Genome | Example |
|---|---|---|
| I | Double-stranded DNA | Herpes, smallpox |
| II | Single-stranded DNA | Parvovirus |
| III | Double-stranded RNA | Rotavirus |
| IV | Positive-sense single-stranded RNA (can act directly as mRNA) | Poliovirus, SARS-CoV-2 |
| V | Negative-sense single-stranded RNA | Influenza, measles |
| VI | RNA that is copied into DNA (reverse transcription) | HIV |
| VII | DNA copied via an RNA step | Hepatitis B |

Baltimore, and independently Howard Temin, found reverse transcriptase in 1970, overturning the idea that information could only flow from DNA to RNA.

**Structure.** Many viruses have a coat built from many copies of a few proteins in a regular icosahedron shape, as described by Caspar and Klug (1962). This lets a small genome code for the building blocks of a large shell.

**Sizes.** Genomes range from about 2,000 letters (circoviruses) to well over two million (pandoraviruses). Mimivirus, found in amoebae and described in 2003, was at first mistaken for a bacterium because it is so large and has so many genes.

**Evolution within a host.** RNA viruses live as a cloud of related variants, called a quasispecies. If the mutation rate is pushed too high, the virus loses information and collapses, an "error catastrophe" that some antiviral drugs aim to cause.

**Viruses in our genome.** About 8 per cent of the human genome comes from retroviruses that inserted themselves into ancestors' DNA. A gene from such a virus, syncytin, is used to build the placenta.

**Viruses as tools.** Harmless viruses are used to deliver genes. Luxturna, approved in 2017, uses an adeno-associated virus to carry a working gene to the retina of people with a form of inherited blindness.

**Where AI meets it.** Machine learning is used on viruses in two concrete ways. First, discovery: Hou and colleagues (2024) trained a deep-learning model on protein sequences and used it to identify more than 160,000 RNA virus species from environmental samples, many unlike anything known. Second, prediction: Hie and colleagues (2021) used a language model of viral protein sequences ([[language-model]]) to find which changes in a virus would let it escape antibodies and still function. Both treat protein sequences like text. The limitation is that such models learn from known examples, so they find it hard to predict truly new behaviour. The word "virus" in computing also comes from biology, and the earliest studies of self-copying programs were inspired by the idea of self-reproduction, but a computer virus is only a loose analogy.

?? What did Hershey and Chase's blender experiment show?
- That viruses are alive.
- *That the genetic material of a phage is DNA, not protein, because the radioactive DNA entered the bacteria.
- That bacteria have no genes.
- That viruses can be grown in a dish.
>> Only the DNA label ended up inside the cells, so DNA carries the genes.

## 5
**The frontier.**

**Where do viruses come from?** There are three main proposals: viruses came before cells, or came from cells that lost functions, or came from pieces of genetic material that escaped from cells. Discovery of giant viruses with many genes revived the second idea, but the evidence does not decide between them, and there may be no single answer for all viruses. The shared coat designs of some viruses that infect very different hosts suggest very ancient origins for some groups.

**How many viruses are there?** The ocean holds on the order of ten million virus particles per millilitre, mostly phages, and estimates for total viral diversity keep rising. Edgar and colleagues (2022) searched public sequence data and found about 130,000 new RNA viruses, and Hou and colleagues (2024) used AI to identify many more. How many of these infect animals or humans, and which might cause pandemics, is not known.

**Is it alive?** Forterre (2010) proposed the "virocell" idea: the infected cell, not the particle, is the living form of a virus. Others view viruses as non-living parasites of life. This is a question of definitions as much as facts, and no consensus is expected.

**Pandemic prediction.** Predicting which animal viruses could infect humans, using their genetic features, is promising but unreliable. Models flag candidates, yet the step from a virus in an animal to a human outbreak depends on ecology, behaviour and chance.

**Viruses as medicines.** Phage therapy, which uses viruses to kill drug-resistant bacteria, has produced striking case reports, but controlled trials are still limited. Engineered viruses for gene therapy face questions of safety, cost and delivery.

Open: how viruses began, how to predict which will jump species, and how to build antivirals that work against whole families.

?? What did Hou and colleagues (2024) do with AI?
- Built a vaccine for all viruses.
- *Used a deep-learning model on protein sequences to identify well over a hundred thousand RNA virus species from environmental samples.
- Proved that viruses are alive.
- Predicted the next pandemic exactly.
>> Treating protein sequences like text let the model recognise distant relatives of known viruses.

@@ water-life
say: Water's special properties make it the setting for almost all the chemistry of life.
mixup: Life does not simply need water because we are mostly made of it. Water's odd behaviour (it dissolves many things, resists changes in temperature, and floats when frozen) comes from the way its molecules stick together, and each of those behaviours does a job for living things. Whether life could use another liquid is an open question, not a settled one.
real: In 2005 the Cassini spacecraft flew close to Enceladus, a small icy moon of Saturn, and saw jets of water vapour and ice grains spraying from cracks near its south pole. Later analysis of the spray found salts, and organic molecules and signs of hot-water chemistry, suggesting a salty ocean under the ice. Enceladus is now one of the main places to look for life beyond Earth, because it has liquid water.

## 1
Think about all the things water does for you in one day. It dissolves sugar into your tea. It carries food and waste around your body in blood. It stops you from overheating when you sweat. It fills the ponds in which ice floats on top in winter, so the fish below can survive.

Water is not just a drink. It is the stage on which the chemistry of life happens. Inside every cell, almost everything that matters happens in water: food is broken down, signals are passed on, genes are copied.

Why is water so good at this? The reason is the way its tiny molecules stick to each other, like magnets. That stickiness gives water a set of unusual abilities. And it is why, when scientists look for life on other planets, they look for water first.

?? Why do scientists look for water first when searching for life elsewhere?
- Because water is pretty.
- *Because all life we know needs liquid water, and it is a good setting for chemistry.
- Because water makes oxygen.
- Because water is the only thing planets have.
>> Every known living thing depends on liquid water, so it is the best guide we have.

## 2
A water molecule is made of one oxygen atom and two hydrogen atoms (H₂O), bent into a V shape. The oxygen pulls electrons towards itself, so it is slightly negative and the hydrogens are slightly positive. That makes the molecule **polar** ([[polarity-water]]). The positive hydrogen of one molecule is attracted to the negative oxygen of its neighbour, which is called a **hydrogen bond** ([[chemical-bonds]]).

Those bonds give water its useful properties:

- **A great solvent.** It dissolves salts, sugars and many other substances because it can surround charged and polar particles. Reactions in cells happen in this solution.
- **Holds heat.** It takes a lot of energy to warm water by a degree, so large bodies of water, and living things, change temperature slowly ([[heat-and-temperature]]).
- **Cools by evaporating.** It takes a lot of energy to turn water to vapour, which is why sweat cools you.
- **Sticks to itself and to surfaces.** This pulls water up through the narrow tubes of plants.
- **Ice floats.** Frozen water is less dense than liquid water, so lakes freeze from the top down and life below survives.
- **Pushes oily things together.** Fats and oily parts of proteins are shunned by water, which helps to shape proteins and to form membranes.

**Why it matters.** Because water dissolves so many substances and holds heat well, it shapes weather, blood and the search for life on other planets.

**What it is not.** It is not the only liquid that could in principle hold chemistry. But it is the only one we know does.

**How to think about it.** Think of water as the setting that makes cell chemistry possible, from the [[cells|cell]] to the ocean. The molecules of life ([[biomolecules]]) have shapes that are set by how they behave in water, and many theories of the [[origin-of-life]] place the first chemistry in water.

?? Why does it matter that ice floats?
- It makes drinks colder.
- *Lakes freeze from the top, leaving liquid water below where fish and other life can survive winter.
- Ice is heavier than water.
- Floating ice makes oceans salty.
>> Ice is less dense than liquid water, so it forms a floating lid that insulates the water below.

## 3
**How well does water hold heat? A worked example.** The heat needed to warm 1 kilogram of a substance by 1 degree Celsius is its specific heat capacity.

| Substance | Specific heat (kJ per kg per degree) |
|---|---|
| Liquid water | 4.18 |
| Dry sand | about 0.8 |
| Iron | 0.45 |

Add 100 kilojoules of heat to 1 kg of each.

- Water: $100 / 4.18 \approx 24$ degrees warmer.
- Sand: $100 / 0.8 \approx 125$ degrees warmer.
- Iron: $100 / 0.45 \approx 222$ degrees warmer.

Water warms about five times more slowly than sand and nine times more slowly than iron. That is why coastal places have milder weather than inland, and why the body, which is about 60 per cent water, changes temperature slowly.

**How much cooling does sweat give?** Evaporating 1 gram of water takes about 2.4 kJ from the skin. Evaporating 100 grams, an amount you can easily lose in a short run, removes about 240 kJ of heat, enough to warm 1 kg of water by 57 degrees. That is a very efficient cooling system, and it uses the same sticky bonds.

**Why ice floats.** Liquid water has a density of about 1.000 g/cm³ and ice of about 0.917 g/cm³. So about 92 per cent of a block of ice sits below the surface and 8 per cent above. The molecules in ice line up in an open hexagonal pattern that takes more space than the jumbled arrangement in liquid.

**The hydrogen-bond count.** Each water molecule can form up to four hydrogen bonds. In liquid, they break and reform in about a trillionth of a second, so water flows, yet stays linked enough to behave in these surprising ways.

?? About how much more heat does 1 kg of water need to warm by 1 degree than 1 kg of iron?
- About the same
- *About nine times as much
- About half as much
- About a hundred times as much
>> 4.18 divided by 0.45 is about 9.

## 4
**Under the hood (specialist).**

**Solvent power.** Water has a high dielectric constant, about 80 at room temperature, which weakens the pull between opposite charges and lets salts fall apart into ions. Dissolved ions are surrounded by shells of oriented water molecules. Nonpolar molecules do not dissolve, and the **hydrophobic effect** drives them together. It is mainly a result of entropy: water molecules around an oily surface have fewer ways to arrange themselves, and bringing oily surfaces together frees them (Tanford, 1980). This effect helps fold proteins, assemble membranes and hold the DNA double helix together ([[protein-structure]], [[cell-membrane]]).

**Structure and dynamics.** Hydrogen bonds in liquid water last picoseconds, and the network rearranges constantly. Protons move through water faster than other ions, by hopping along chains of bonds, a mechanism proposed by Grotthuss in 1806 and still studied today.

**Anomalies.** Water's density peaks at about 4 degrees Celsius, its heat capacity and compressibility rise as it is supercooled, and it has about 20 known ice forms. One proposal (Poole, Sciortino, Essmann and Stanley, 1992) is that supercooled water has two liquid forms, with a critical point between them. Experiments are very hard because water freezes, and the idea is still debated.

**How far can life go with little water?** Life depends on the "water activity" of its surroundings. In 2015 Stevenson and colleagues reviewed the evidence and reported that the dry-loving fungus *Xeromyces bisporus* can multiply at a water activity of about 0.6, near the lowest limit found for any organism. Some salty brines and other solvents, which also lower water activity, stop growth earlier.

**Other solvents.** Some astrobiologists have considered ammonia, formamide, or liquid methane and ethane (as on Titan) as other possible solvents. Water has big advantages: it is liquid over a wide range, it is common in the universe, and it is a strong solvent. Other liquids lack such a set of properties. Some argue that this is "water chauvinism", based on a single known example of life. No alternative has been found, and proposals such as cell-like membranes in methane remain computer studies.

**Where AI meets it.** The most concrete link is in simulation. Water is very hard to model: its behaviour comes from quantum effects in a huge number of hydrogen bonds. Machine-learned potentials, beginning with the neural-network approach of Behler and Parrinello (2007) and the Deep Potential method (Zhang and colleagues, 2018), learn the forces from quantum calculations and then run simulations far faster at nearly the same accuracy. Gartner and colleagues (2020) used such a model to explore whether supercooled water has two liquid forms. The method is a fast approximation to physics, not a replacement, and its results depend on the quality of the underlying quantum calculations.

?? What is the hydrophobic effect?
- Water's attraction to oily surfaces.
- *The tendency of oily, nonpolar parts to clump together in water, driven largely by the entropy of the surrounding water molecules.
- The way water dissolves salts.
- The freezing of water at 4 degrees.
>> Bringing oily parts together frees water molecules, which helps shape proteins and membranes.

## 5
**The frontier.**

**Is water special, or just familiar?** All known life uses liquid water. Scientists argue about whether this reflects deep chemistry or is simply a result of our only example. Benner and others have proposed other solvents; others, such as Pace (2001), have argued that water's properties make it the best candidate. The debate cannot end until we find life that is not based on water, or fail to find any.

**Searching for water-based life.** Missions are exploring Mars, where a former lake delta is being studied by the Perseverance rover, and icy moons such as Europa and Enceladus, where oceans lie below the ice. In 2005 Cassini detected the plume on Enceladus; later analyses found phosphates and organic molecules. Whether such oceans have the energy and chemistry that life needs is the main question.

**The limits of water.** How little water, and how much salt or cold, life can take is still being measured. This matters for choosing where to look and for understanding how early life on Earth survived harsh conditions.

**Supercooled water.** Whether liquid water really has a hidden critical point at low temperature is still open. Experiments in the last few years have reported signs of two liquid forms in very cold water, and machine-learned simulations suggest it, but not everyone is persuaded.

**Water in biology.** Water molecules in a cell near proteins and membranes behave differently from bulk water. How far these layers affect the way proteins work and bind drugs is a live area of research. Current AI models of protein structure usually leave water out or treat it only roughly, and including it properly is a challenge.

Open: whether life can exist without water, how to model water faithfully at low cost, and how much of life's behaviour depends on small details of how water molecules link up.

?? What did Stevenson and colleagues (2015) report about the dry-loving fungus *Xeromyces bisporus*?
- It lives in pure water only.
- *It can multiply at a water activity of about 0.6, near the lowest limit found for any organism.
- It makes water.
- It cannot survive in sugar or salt.
>> It showed that life can tolerate very dry conditions, but there is still a lower limit.

