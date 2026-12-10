@@ heart-pump
say: The heart is two pumps side by side in one muscle: the right side sends blood to the lungs to pick up oxygen, and the left side sends it around the rest of the body.
mixup: The heart is not one pump with one pipe. Blood goes through it twice on each full circuit, once on the way to the lungs and once on the way to the body, and the left side works harder because the body circuit is far more resistant than the lung circuit.
real: In 1628 the English physician William Harvey published his book on the movement of the heart and blood. He estimated how much blood the heart pushes out per beat and per hour, and argued that this was far more than the body could possibly make from food, so the blood must go round in a circle. The idea overturned the older teaching that blood was made in the liver and used up in the tissues.

## 1
Picture a busy railway station with a loop line. Trains leave the station, run round the loop, and come back. Now picture the station as one building with two platforms side by side, each with its own loop. Platform one sends trains on a short loop to a nearby town, the lungs, where they pick up a load of oxygen. They return to the station, and platform two sends them out on a very long loop through the whole country, the body, delivering oxygen everywhere. Then they come back to platform one, empty, and the cycle repeats.

The heart is that station. It is a hollow muscle about the size of your fist. Its right side is platform one, and its left side is platform two. A wall of muscle keeps the two sides apart, so blood that is short of oxygen never mixes with blood that is full of it.

Each side has two rooms. The upper room, an **atrium**, receives blood coming in. The lower room, a **ventricle**, squeezes it out. Between each pair of rooms and at each exit there is a one-way door, a **valve**, which swings open when blood pushes forward and snaps shut if it tries to run back. That is why blood keeps going in one direction.

A quiet sound is made each time the doors shut: the "lub-dub" a doctor hears through a stethoscope. That is the heart working as a pump, as you have probably learned in school biology. Put your fingers on your wrist or neck and you can feel the same rhythm as a pulse.

?? Why does the heart have valves?
- To make the beating sound louder.
- To keep the blood cool.
- *To make sure blood only flows forwards and cannot run back.
- To store extra blood for later.
>> One-way doors turn a squeezing muscle into a pump that moves blood in a single direction.

## 2
The **heart** is a muscular pump with four chambers: the right atrium, right ventricle, left atrium and left ventricle. Together they run two circuits in series.

- **Pulmonary circuit.** The right ventricle pumps blood that is low in oxygen through the pulmonary artery to the lungs, where it takes up oxygen and gives up carbon dioxide ([[gas-exchange-lungs]]). It returns by the pulmonary veins to the left atrium.
- **Systemic circuit.** The left ventricle pumps oxygen-rich blood into the aorta, the largest artery, which branches to every organ. Blood returns through the veins to the right atrium.

This is the pump behind the circuit described in [[breathing-circulation]]. The fluid it moves is [[blood-components|blood]], and the force it creates in the arteries is [[blood-pressure]].


**How to think about it.** The expert's picture is a pair of pumps in a ring, joined end to end. Because they are in series, whatever one side pumps per minute the other must pump too, or fluid would pile up in the lungs or the body. The heart is cardiac muscle, which contracts by the same sliding mechanism as other muscle ([[muscle-contraction]]), and its beat is set off by waves of electrical activity that you can record as an [[ecg-heart-signal|ECG]]. Anyone worried about their own heart rhythm, chest discomfort or breathlessness should see a health professional rather than rely on general descriptions like this one.

?? Why must the left and right sides of the heart pump the same volume per minute over time?
- Because the two sides are joined by a hole in the wall.
- *Because they are in series: blood leaving one side must arrive at the other.
- Because the lungs and body need exactly the same pressure.
- Because the valves force them to match.
>> The two circuits form one ring, so any lasting mismatch would pile blood up in one place.

## 3
**Worked example: how much blood does the heart move?** Cardiac output is the volume pumped per minute:

$$\text{cardiac output} = \text{heart rate} \times \text{stroke volume}$$

Take a resting adult with a heart rate of 70 beats a minute and a stroke volume (blood ejected per beat by one ventricle) of 70 millilitres.

$$70 \times 70 = 4900 \text{ mL per minute} \approx 4.9 \text{ L per minute}$$

That is close to the whole blood volume of an adult, about 5 litres, so on average every drop passes through the heart roughly once a minute at rest.

The fraction of the blood in the filled ventricle that is ejected in one beat is the **ejection fraction**. If the left ventricle holds 120 millilitres just before the beat and ejects 70 of them, then:

$$\frac{70}{120} \approx 0.58 = 58\%$$

A resting value somewhere around 55 to 70 percent is usual in healthy adults.


1. **Filling.** Both atria fill and the valves between atria and ventricles are open, so the ventricles fill passively, then the atria contract to top them up.
2. **Closing the inlets.** The ventricles begin to squeeze, pressure rises, and the inlet valves shut (first heart sound).
3. **Ejection.** Pressure in the ventricles exceeds pressure in the arteries, the exit valves open, and blood leaves.
4. **Relaxation.** The ventricles relax, pressure drops below that in the arteries, the exit valves shut (second heart sound), and the cycle restarts.

**Why the left wall is thicker.** The left ventricle pushes blood through a long network of vessels, so it generates a much higher pressure than the right, which only pushes through the lungs. Typical arterial pressure is around 120 over 80 millimetres of mercury, while pressure in the pulmonary artery is several times lower. A thicker wall of muscle lets the left side do the heavier work.

?? A heart beats 60 times a minute and each beat ejects 80 mL. What is the cardiac output?
- 140 mL per minute
- 480 mL per minute
- *4800 mL per minute
- 60 000 mL per minute
>> $60 \times 80 = 4800$ mL per minute, or 4.8 litres.

## 4
**Under the hood (specialist).**

**Electrical conduction.** Each beat starts in the sinoatrial node, a cluster of pacemaker cells in the right atrium, whose membrane potential drifts upward by itself until it fires. The wave spreads across the atria, then is slowed for a fraction of a second in the atrioventricular node, giving the ventricles time to fill, and then runs rapidly down specialised fibres (the bundle of His and Purkinje fibres) so the ventricles contract nearly together. The signals themselves are [[action-potential|action potentials]], and in heart cells they last far longer than in nerve, which keeps the muscle from being re-triggered too soon.

**Where AI meets it.** The link is real and mostly through signals and images, not through the pump itself. A [[cnn-architectures|convolutional network]] trained on heart ultrasound videos has been used to estimate ejection fraction, a task done by hand by trained operators. The analogy between a "pump" and a "model" is loose: nothing in a neural network resembles the way pressure and valves behave, so these tools measure the heart from outside rather than copy how it works.

?? What does the delay in the atrioventricular node achieve?
- It speeds the beat up.
- It stops the atria from beating at all.
- *It lets the ventricles fill before they contract.
- It makes the heart sounds louder.
>> Slowing the wave briefly means atrial contraction finishes before the ventricles start.

## 5
**Open problems.**

- **Regeneration.** Heart muscle cells renew very slowly in adults. Carbon-14 dating work by Bergmann and colleagues (2009) found that about 1 percent of heart muscle cells are replaced each year at age 25, falling with age, so a heart attack leaves permanent scar. Neonatal mice can regrow heart muscle after injury for roughly the first week of life (Porrello and colleagues, 2011), and why that ability is lost is a live question. Attempts to inject stem-cell-derived cells have shown signs of benefit in animals but have not yet settled into routine care, and some led to abnormal rhythms.

**Landmark works.** Harvey's 1628 book argued from quantity and anatomy that blood circulates. Ouyang and colleagues (2020) trained a video model on heart ultrasound to estimate ejection fraction and reported results comparable with expert readers in their test data. Bergmann and colleagues (2009) used the carbon-14 released by Cold War bomb tests, which marked cells made in particular years, to show how little new heart muscle the adult makes.

?? Why does a heart attack usually leave a lasting scar?
- Because the heart has no blood supply.
- *Because adult heart muscle cells are replaced very slowly, so lost muscle is mostly patched with scar tissue.
- Because scar is stronger than muscle.
- Because the valves stop working.
>> Limited renewal of heart muscle means damage is repaired by scar rather than new muscle.

@@ blood-components
say: Blood is a liquid called plasma carrying red cells that move oxygen, white cells that fight germs, and platelets that help it clot.
mixup: Blood is not a plain red liquid. Under a microscope it is a straw-coloured fluid with several kinds of cells floating in it, and red cells are only one kind, though by far the most numerous.
real: In 1901 the Austrian physician Karl Landsteiner reported that blood from different people could clump when mixed, and that people fall into groups, which became the ABO system. It explained why some early transfusions had gone badly wrong, and it made safe transfusion possible. He received the Nobel Prize for the work in 1930.

## 1
Imagine a river carrying a fleet of boats. The water is the river, and the boats are the cargo and the crews. Blood is a river like that, running through every part of you.

The water is **plasma**, a pale yellow liquid. If you could pour a tube of blood into a jar and let it settle, a little over half would be this yellow liquid. It carries dissolved things around: salts, sugar, fats, proteins, and the chemical messages the body sends from one organ to another.

The boats are the cells. Most are **red cells**, tiny discs dented in the middle like a sweet with no hole. Their job is cargo: they carry oxygen from the lungs to every corner of the body, and they are red because of the iron-containing molecule that holds the oxygen. **White cells** are the crews that guard the river against germs. They come in several kinds, some of which swallow invaders and some of which remember them. **Platelets** are tiny fragments, the repair crew. When a vessel is cut, they rush to the spot, stick together and help plug the gap.

All of these cells are made in the soft centre of your bones, the bone marrow, and are replaced all the time. A routine blood test counts them, and doctors read the numbers to look for problems such as anaemia or infection.

?? Which part of blood carries oxygen?
- Plasma
- White cells
- Platelets
- *Red cells
>> Red cells hold the oxygen-carrying molecule haemoglobin and carry oxygen from lungs to tissues.

## 2
**Blood** is a connective tissue made of a liquid, **plasma**, and three kinds of formed element. In an adult, blood makes up roughly 7 to 8 percent of body weight, which is around 5 litres in an average adult.

| Part | What it is | Main job |
|---|---|---|
| Plasma (about 55% of volume) | Water with salts, proteins, sugar, fats, waste, hormones | Carry things around, keep volume and balance of salts |
| Red cells (nearly all of the 45% or so that is cells) | Cells with no nucleus, packed with haemoglobin | Carry oxygen, and some carbon dioxide |
| White cells | Neutrophils, lymphocytes, monocytes, eosinophils, basophils | Defence against germs and damaged cells |
| Platelets | Cell fragments | Start the plug that stops bleeding |

The share of blood volume taken up by cells is the **haematocrit**, typically around 40 to 45 percent, a little lower in women on average.


**How to think about it.** Blood is the delivery system for the whole body: the fluid half of the circulatory system that the heart ([[heart-pump]]) and lungs ([[gas-exchange-lungs]]) serve. Its parts are built from the molecules in [[biomolecules]]: haemoglobin is a protein, and plasma carries sugars, fats and many other proteins. The same plasma proteins and platelets are what [[blood-clotting]] uses to seal a wound. A person with questions about their own results should ask the clinician who ordered the test, since normal ranges depend on the laboratory, age and sex.

?? Why can a blood test show that someone is fighting an infection?
- Because red cells carry germs.
- *Because the number of some white cells often changes during infection.
- Because plasma turns a different colour.
- Because platelets die when germs arrive.
>> White cells defend against germs, and their numbers often shift when the body responds to infection.

## 3
**Worked example: reading a blood count by hand.** A full blood count reports a few numbers, and some others are calculated from them. Take an adult with these results:

- Red cell count: $5.0 \times 10^{12}$ per litre
- Haematocrit: 0.45 (cells make up 45% of the volume)
- Haemoglobin: 150 grams per litre

**Average size of a red cell** (mean cell volume):

$$\text{MCV} = \frac{\text{haematocrit (litres of cells per litre of blood)}}{\text{red cell count}} = \frac{0.45}{5.0 \times 10^{12}} = 9.0 \times 10^{-14} \text{ L}$$

One femtolitre (fL) is $10^{-15}$ litres, so this is **90 fL**, in the middle of the usual range, which is roughly 80 to 100 fL.

**Haemoglobin per red cell** (mean cell haemoglobin):

$$\text{MCH} = \frac{150 \text{ g/L}}{5.0 \times 10^{12} \text{/L}} = 3.0 \times 10^{-11} \text{ g} = 30 \text{ pg}$$

That is also normal, since typical values run about 27 to 33 picograms.

?? A person has a haematocrit of 0.40 and a red cell count of $4.0 \times 10^{12}$ per litre. What is the mean cell volume?
- 10 fL
- *100 fL
- 160 fL
- 0.1 fL
>> $0.40 / (4.0 \times 10^{12}) = 1.0 \times 10^{-13}$ L, which is 100 fL.

## 4
**Under the hood (specialist).**

**Typical adult reference ranges** (laboratories differ, so treat these as orientation, not as a rule): white cells about 4 to 11 $\times 10^9$ per litre; platelets about 150 to 400 $\times 10^9$ per litre; red cells about 4.5 to 5.5 $\times 10^{12}$ per litre; haemoglobin about 115 to 175 g/L depending on sex. Reference ranges are usually set to cover the central 95 percent of a healthy reference population, so about one healthy person in twenty falls outside a given single range by definition. This is a statistical fact, not a sign of disease.

**Haemoglobin and oxygen.** Haemoglobin binds oxygen cooperatively: binding one oxygen makes the next easier, so the saturation curve against oxygen pressure is S-shaped. This means that the lungs, where oxygen pressure is high, load it almost fully, while tissues, where pressure is lower, receive a large share of it. The curve shifts with acidity, carbon dioxide and temperature, so active muscle receives oxygen more readily. Haemoglobin is a protein, and a single amino acid change in the beta chain causes sickle haemoglobin; Pauling and colleagues (1949) showed that sickle cell disease was a disease of the molecule itself, an early landmark of molecular medicine ([[protein-roles]]).

**Where AI meets it.** The link is real. Routine blood results are structured tables measured repeatedly over time, which makes them natural input for models that flag patterns for a clinician ([[classification]], [[time-series]], [[clinical-risk-scores]]). Limits matter: reference ranges differ by lab and population, so a model trained at one hospital can drift when used at another ([[hospital-data-shift]]), and uneven data can make it less accurate for some groups ([[data-bias]]). The comparison between "a count" and "a feature" is loose, because a biological marker has causes that a model never sees.

?? Why is a single result slightly outside its reference range not always a sign of illness?
- Because reference ranges are made up.
- Because laboratories never make errors.
- *Because ranges usually cover about 95 percent of healthy people, so some healthy people fall outside.
- Because blood changes colour with age.
>> The usual definition leaves out the most extreme 5 percent of a healthy sample, so a few healthy people are outside it.

## 5
**Open problems.**

- **Blood tests for more conditions.** Researchers are developing tests that look for tiny fragments of DNA shed into blood by tumours, a "liquid biopsy", and tests aimed at detecting several cancers at once from one sample. The central questions are how often they miss early disease, how often they raise false alarms, and whether finding cancers earlier this way actually saves lives. Large trials are still under way, and the answer is not yet settled ([[screening]], [[sensitivity-specificity]], [[overdiagnosis]]).

**Landmark works.** Landsteiner (1901) described blood groups. Pauling, Itano, Singer and Wells (1949) found that sickle haemoglobin moves differently in an electric field from normal haemoglobin, linking a disease to an altered molecule. Both were examples of measuring blood carefully and finding a pattern.

**Still unknown.** How far a blood test from a small sample can be trusted to find disease before symptoms appear, and in whom, is still being studied.

?? What question matters most when a new blood test claims to find cancer early?
- Whether the sample is red.
- *Whether it misses real cases or raises false alarms often, and whether finding disease earlier improves outcomes.
- Whether the machine is new.
- Whether the test is quick.
>> A test is only useful if its errors are known and earlier detection actually helps people.

@@ blood-pressure
say: Blood pressure is the force of blood pushing on artery walls, and it is written as two numbers: the peak as the heart squeezes and the lowest as it relaxes.
mixup: A blood pressure reading is not a measure of how fast the heart beats, and it is not a single fixed number. It changes from minute to minute with activity, stress and posture, which is why doctors repeat readings before drawing conclusions.
real: In 1733 the English clergyman and scientist Stephen Hales measured blood pressure for the first time, by tying down a living horse, inserting a brass tube into an artery and connecting it to a tall glass tube. The blood rose several feet up the tube and rose and fell with each heartbeat. The method was crude, but it showed that blood in arteries is under pressure. The cuff method used today was developed in the 1890s and early 1900s by Scipione Riva-Rocci and Nikolai Korotkov.

## 1
Think of a garden hose connected to a tap that is turned on and off in pulses. When the water surges, the hose swells and the water pushes hard on the walls. Between pulses, the push is still there, but weaker.

Your arteries are like that hose. The heart does not push blood steadily; it squeezes, rests, squeezes, rests. Each squeeze sends a surge of blood into the arteries and the pressure rises to a peak. Between squeezes, while the heart refills, the pressure falls to its lowest point, but it never drops to zero because the artery walls spring back and keep pushing the blood on.

So blood pressure is two numbers. The top one is the peak, the **systolic** pressure. The bottom one is the low point, the **diastolic** pressure. A reading written as "120 over 80" means 120 at the peak and 80 at the low point, measured in a unit called millimetres of mercury.

To measure it, a band is wrapped round your upper arm and blown up until it squeezes the artery shut, and then slowly let down while the nurse or machine listens or senses for the blood starting to flow. The cuff reading is part of almost every health check, and home monitors and pharmacy machines let people follow their own readings, with doctors advising what the numbers mean.

?? What does the lower number in a blood pressure reading show?
- The pressure when the person is lying down.
- The pressure in the veins.
- *The lowest pressure in the arteries, between heartbeats.
- How many times the heart beats in a minute.
>> The diastolic number is the pressure left in the arteries while the heart relaxes and refills.

## 2
**Blood pressure** is the pressure that circulating blood exerts on the walls of the arteries. It is normally quoted as systolic over diastolic, in millimetres of mercury (mmHg), taken at the upper arm at about the height of the heart.

Two simple ideas explain where it comes from:

- **How much blood the heart pushes out**, the cardiac output ([[heart-pump]]).
- **How hard it is for blood to get through the small vessels**, the resistance.

$$\text{pressure} \approx \text{cardiac output} \times \text{resistance}$$

More blood in, or narrower vessels, means higher pressure. The large arteries also stretch and recoil, which smooths the surges.

**Why high pressure matters.** Consistently raised pressure strains the heart, which must pump against a heavier load, and it damages the lining of arteries and the small vessels of the kidneys, eyes and brain over years. It often causes no symptoms, which is why measuring it at check-ups is the way it is found. Very low pressure can reduce blood flow to the brain and other organs, and may make someone faint. **What it is not.** One high reading in a doctor's waiting room does not by itself mean a person has high blood pressure, because pressure rises with stress, pain, caffeine, a full bladder and talking. Diagnosis normally relies on repeated readings or home or 24-hour monitoring.

**Where you meet it.** Almost every medical check includes it. What counts as "high" is set by guidelines, and different countries use slightly different thresholds, which is a reminder that the line is a convention built from risk statistics, not a sharp cliff. If you are worried about your readings or about symptoms such as severe headache, chest pain or fainting, see a health professional.

**How to think about it.** The expert's picture is a **regulated variable**. The body senses pressure with stretch receptors in the walls of large arteries and adjusts heart rate and the width of small vessels within seconds, and adjusts the kidneys' handling of salt and water over hours and days ([[homeostasis]]). The cuff reading is a snapshot of a controlled quantity, not a fixed trait.

?? Which two things together set arterial pressure?
- Body temperature and breathing rate.
- *The amount of blood the heart pumps per minute and the resistance of the small vessels.
- The colour of the blood and the size of the heart.
- The number of white cells and platelets.
>> Pressure is roughly flow times resistance: more flow or narrower vessels raise it.

## 3
**Worked example: mean pressure and resistance by hand.** A reading is 120/80 mmHg.

**Pulse pressure** is the difference:

$$120 - 80 = 40 \text{ mmHg}$$

**Mean arterial pressure** (MAP) is the average pressure over the beat. Because the heart spends about two-thirds of each cycle in the relaxed phase, the average sits closer to the diastolic value, and a standard approximation is:

$$\text{MAP} \approx \text{diastolic} + \tfrac{1}{3}(\text{systolic} - \text{diastolic}) = 80 + \tfrac{1}{3}(40) \approx 93 \text{ mmHg}$$

Now use pressure = flow × resistance. If the cardiac output is 5 litres per minute:

$$\text{resistance} = \frac{93}{5} \approx 18.6 \text{ mmHg per (L/min)}$$

**Why small vessels matter so much.** For smooth flow in a tube, resistance rises steeply as the tube narrows, with the radius raised to the fourth power (Poiseuille's law):

$$\text{resistance} \propto \frac{1}{r^4}$$

If a small vessel narrows to half its radius, the resistance in that vessel rises by a factor of $2^4 = 16$. This is why a slight tightening of the small arteries across the body can raise pressure noticeably, and why the body controls pressure mainly by adjusting the width of small vessels.

?? A reading is 130/90 mmHg. Using the approximation in the text, what is the mean arterial pressure to the nearest whole number?
- 100
- *103
- 110
- 130
>> $90 + \tfrac{1}{3}(130 - 90) = 90 + 13.3 \approx 103$ mmHg.

## 4
**Under the hood (specialist).**

**Evidence from trials and cohorts.** The Framingham Heart Study, started in 1948 in Massachusetts, helped establish raised blood pressure as a risk factor for heart disease and stroke. The SPRINT trial (SPRINT Research Group, 2015) randomised adults at high cardiovascular risk but without diabetes to a lower or a standard systolic target and found fewer major cardiovascular events in the lower-target group, along with more side effects such as low pressure and kidney injury. Interpretation and thresholds still differ between guidelines ([[clinical-trial]], [[cohort-case-control]]).


**Where AI meets it.** The link is real but modest. Models are trained to map optical pulse waveforms to blood pressure ([[regression]], [[time-series]], [[calibration]]). The loose part is the idea that a model can "read" pressure from a signal: it learns a statistical relationship between waveform shape and cuff readings in the people it was trained on, and that relationship can fail in people, devices or conditions that differ from the training set ([[hospital-data-shift]], [[medical-devices]]).

?? Why can stiff arteries raise the systolic value and widen the pulse pressure?
- Because stiff arteries beat faster.
- *Because they stretch less during each surge and give less recoil in between.
- Because stiff arteries make more blood.
- Because they stop the heart from relaxing.
>> Less elastic storage means a sharper peak and a lower trough.

## 5
**Open problems.**

- **Accurate wearables.** Whether wrist or finger sensors can track real pressure well enough for decisions, without regular cuff calibration, is unresolved. Early validations show errors that vary between people and across a day.

**Landmark works.** Hales (1733) made the first direct measurement. Riva-Rocci (1896) introduced a cuff and pressure gauge, and Korotkov (1905) described the sounds that let diastolic pressure be read. The SPRINT Research Group (2015) reported the lower-target trial described above.

**Still unknown.** Whether a cuffless wearable will ever be trusted as a replacement for a cuff, and how best to interpret a stream of constant readings instead of a few snapshots, are open questions.

?? Why can a home monitor reading still differ from a clinic reading in the same person?
- Because home monitors are always wrong.
- *Because pressure varies with setting, posture, stress and time of day, and clinic visits can raise it.
- Because the heart changes size at home.
- Because blood changes colour at the clinic.
>> Pressure is a regulated quantity that fluctuates, so measurement conditions change the numbers.

@@ gas-exchange-lungs
say: Oxygen passes from air into the blood, and carbon dioxide passes out, across the very thin walls of millions of tiny air sacs.
mixup: Breathing in is not the same as getting oxygen into the blood. Air reaching the lungs is only the delivery; the transfer itself happens by diffusion across a wall less than a thousandth of a millimetre thick, and it works only if both air and blood reach the same place.
real: In 1959 Mary Ellen Avery and Jere Mead reported that the lungs of babies who died of respiratory distress syndrome lacked a soapy substance that lowers surface tension in the air sacs. Premature babies are born before they make enough of it, and the sacs tend to collapse. The finding led to treatments that supply the missing substance and to much better survival for premature babies.

## 1
Picture a sponge made of a million tiny balloons packed together, each wrapped in a fine net of thin tubes carrying blood. That is more or less the inside of a lung.

Why not one big balloon? Because gas moves in and out of blood only through a surface, and the more surface you have, the more gas can pass. One big bag has a small skin for its volume. Millions of tiny sacs, packed together, have a huge skin in the same space. If you could spread out all the sacs of your two lungs, they would cover an area of roughly seventy square metres, many times the skin of your body.

Each sac, an **alveolus**, has a wall so thin that oxygen simply drifts through it. On the air side there is plenty of oxygen. On the blood side, in the fine tubes that wrap the sac, the blood arrives short of oxygen. Gas drifts from where there is more to where there is less, so oxygen moves from air into blood. Carbon dioxide, which the body is getting rid of, drifts the opposite way, out of the blood into the air to be breathed out.

Pulse oximeters, breathing tests and asthma inhalers all relate to how oxygen gets into the blood in the lungs, as school biology teaches.

?? Why are the lungs made of millions of tiny sacs?
- To make the lungs light.
- To store air for later.
- *To give a very large surface for gases to pass through.
- To warm the air.
>> Gas passes across surfaces, and many tiny sacs give far more surface than one large bag.

## 2
**Gas exchange** is the movement of oxygen from the air in the lungs into the blood, and of carbon dioxide from the blood into the air, by **diffusion**: each gas moves from where its pressure is higher to where it is lower, with no energy spent by the cells involved.


The barrier between air and blood is made of the thin cells lining the sac and the thin cells of the capillary wall, with almost no gap between them, a total thickness of well under a micrometre. Gases cross it by moving through [[cell-membrane|cell membranes]], moving from high to low concentration.

Three things make exchange fast: a **large area**, a **very thin barrier**, and a **steep gradient**, kept steep by breathing (which keeps fresh air in the sacs) and by blood flow (which keeps carrying oxygen away).

**How to think about it.** The lung is a matching problem. For each sac, the amount of fresh air arriving (ventilation) and the amount of blood flowing past (perfusion) should be balanced. Gas exchange fails when either one is missing: airways blocked, sacs filled with fluid or scarred, or blood vessels blocked. This is the first half of the story in [[breathing-circulation]], and the oxygen is then carried by the red cells in [[blood-components|blood]]. Anyone short of breath, or worried about their breathing, should see a health professional.

?? Which does NOT make gas exchange in the lungs faster?
- A larger surface area.
- A thinner barrier.
- A steeper gradient between air and blood.
- *A thicker wall between air and blood.
>> A thicker barrier slows diffusion, which is why scarring or fluid in the sacs makes exchange worse.

## 3
**Worked example: why the oxygen level in the sac is about 100, not 160.** Pressures of gases are quoted in millimetres of mercury. Air at sea level has a total pressure of 760 mmHg and is 21 percent oxygen.

By the time air reaches the sacs it has been warmed and moistened, and water vapour at body temperature takes up 47 mmHg. So the pressure of oxygen in the air you have just breathed in is:

$$0.21 \times (760 - 47) = 0.21 \times 713 \approx 150 \text{ mmHg}$$

In the sacs, though, oxygen is being taken away all the time and carbon dioxide added. A simple equation estimates the oxygen level in the sac:

$$P_{A}\text{O}_2 = P_{I}\text{O}_2 - \frac{P_{A}\text{CO}_2}{R}$$

where $P_A\text{CO}_2$ is the pressure of carbon dioxide in the sac, about 40 mmHg in a healthy person, and $R$, the respiratory quotient (carbon dioxide made divided by oxygen used), is about 0.8. Then:

$$P_A\text{O}_2 \approx 150 - \frac{40}{0.8} = 150 - 50 = 100 \text{ mmHg}$$

Blood coming back from the body has an oxygen pressure of roughly 40 mmHg. So the gap across the wall is about 60 mmHg, and oxygen diffuses in until the blood is close to 100 mmHg.

**Fresh air actually reaching the sacs.** Suppose a person takes 12 breaths a minute, each of 500 mL. Not all of this reaches the sacs: about 150 mL stays in the airways, which take part in no exchange (dead space). So:

$$(500 - 150) \times 12 = 4200 \text{ mL per minute}$$

?? A person breathes 15 times a minute, with 400 mL per breath, and 150 mL of each breath stays in the airways. How much fresh air reaches the sacs per minute?
- 6000 mL
- 2250 mL
- *3750 mL
- 1500 mL
>> $(400 - 150) \times 15 = 3750$ mL per minute.

## 4
**Under the hood (specialist).**

**Fick's law of diffusion.** The rate at which a gas crosses a barrier is proportional to the area, the diffusion constant of the gas in the tissue, and the pressure difference, and inversely proportional to the thickness:

$$\dot V_{gas} \propto \frac{A \cdot D \cdot \Delta P}{T}$$

For the lung, $A$ is about 70 square metres and $T$ is of the order of 0.2 to 0.6 micrometres. Clinicians measure the **diffusing capacity** of the lung using a very small amount of carbon monoxide, which sticks tightly to haemoglobin so that its uptake reflects the area and thickness of the barrier and the amount of haemoglobin available. Ochs and colleagues (2004) counted alveoli in human lungs by microscopy and arrived at an average of roughly 480 million, with large differences between individuals.

**Surfactant.** The film of liquid lining each sac has a surface tension that tends to collapse it. By Laplace's law, pressure needed to keep a bubble open is $P = 2T/r$ for a single liquid surface, which is higher for small sacs than large ones, so small sacs would empty into big ones. Surfactant, made by specialised cells in the sac wall, lowers the tension, more so in small sacs, and stabilises them. Avery and Mead's 1959 finding explained why premature infants without enough surfactant develop respiratory distress.

**Pulse oximetry.** Haemoglobin with oxygen and without it absorb red and infrared light differently. A clip on a finger shines both and uses the pulsing component of the signal, which comes from arterial blood, to estimate saturation. Takuo Aoyagi developed the principle in Japan in the early 1970s. Sjoding and colleagues (2020) found that devices over-read oxygen in patients with darker skin, so that hidden low oxygen was more common in Black patients than in White patients in a large hospital sample ([[sensors-actuators]], [[medical-devices]]).

**Where AI meets it.** Computed tomography and chest X-ray images are read in part by [[medical-imaging|image models]] that look for scarring, fluid and clots ([[cnn-architectures]]). The connection to gas exchange is indirect: models see structure, and the link to oxygen transfer is inferred. The oximeter example also shows a general warning for any model fed by a sensor: if the sensor is biased, the model learns the bias ([[data-bias]]).

?? Why would a small amount of fluid in the sacs reduce gas exchange?
- It cools the blood.
- It adds more oxygen.
- *It thickens the barrier and lowers the area that gas can cross.
- It makes the sacs bigger.
>> Gas must diffuse through the fluid as well, and fluid-filled sacs take less part in exchange.

## 5
**Open problems.**

- **Rebuilding lung tissue.** Adult lungs repair small injuries, but whether regions destroyed by diseases such as emphysema can be regrown is unknown. Researchers study the lung's own repair cells and grown tissue scaffolds, so far mostly in animals and the laboratory.
- **Measuring oxygen fairly.** A pulse oximeter shines light through the finger and infers oxygen from what passes through, and skin pigmentation can bias the reading. Better designs and stricter testing across skin tones are being developed.

**Landmark works.** Avery and Mead (1959) linked surfactant deficiency to respiratory distress in newborns. Ochs and colleagues (2004) provided careful counts of human alveoli. Sjoding and colleagues (2020) compared oximeter readings with direct arterial blood measurements and found a gap that depended on skin pigmentation.

**Still unknown.** Whether lung tissue lost to disease can ever be rebuilt, and how to measure oxygen reliably for everyone, are open.

?? What did the 2020 study of pulse oximeters in a hospital find?
- Oximeters always read too low.
- Oximeters cannot work on fingers.
- *Readings could overestimate oxygen in patients with darker skin, hiding low levels.
- Oximeters measure carbon dioxide.
>> A comparison with direct blood measurements showed more hidden low oxygen in Black patients.

@@ muscle-contraction
say: Muscle fibres shorten when protein filaments slide past each other, using energy from ATP and a signal from a nerve, and muscles can only pull, so they work in pairs.
mixup: A muscle does not shorten because its filaments shrink. The filaments stay the same length and slide over each other, like two combs being pushed together, and a muscle can only pull, never push, which is why you need an opposing muscle to pull back.
real: In 1954 two unrelated research groups published back-to-back papers in the journal Nature proposing the sliding filament theory: Andrew Huxley with Rolf Niedergerke, and Hugh Huxley with Jean Hanson. They had noticed under the microscope that when a muscle shortens, the bands made by one set of filaments change width while the length of the filaments themselves does not. The two Huxleys were not related.

## 1
Imagine a rowing boat with a crew of thousands of tiny rowers, all pulling on a rope at once. Each rower grabs the rope, pulls a short stroke, lets go, reaches forward and grabs again. No single stroke moves the rope far, but thousands of rowers at once move it a lot.

A muscle is built like that. Inside every muscle fibre are two kinds of protein threads lying side by side: thin ones and thick ones. The thick ones have little heads sticking out like oars. The heads grab the thin threads, bend and pull, then let go and reach again. Each pull slides the thin threads a tiny step along the thick ones, and the whole fibre becomes a little shorter.

Every pull needs fuel. A small molecule called **ATP**, the energy currency of cells, is spent each time a head lets go and resets. A signal from a nerve tells the whole muscle when to start.

Because the heads can only pull, a muscle can shorten but it cannot push. To straighten your arm after you have bent it, you need a second muscle on the other side to pull it back. Muscles come in opposing pairs: the muscle on the front of your upper arm bends the elbow, and the one on the back straightens it.

?? Why do muscles come in opposing pairs?
- Because each muscle only works for half the day.
- *Because a muscle can only pull, so one is needed to pull the joint back the other way.
- Because muscles need a partner for energy.
- Because muscles can only push.
>> Muscle shortens but cannot lengthen itself, so a second muscle returns the joint.

## 2
**Muscle contraction** is the force a muscle fibre makes when thin filaments of the protein **actin** are pulled over thick filaments of the protein **myosin**, driven by ATP and started by a nerve signal.

The chain of events in a skeletal muscle:

1. A nerve impulse arrives at the junction with the muscle fibre ([[action-potential]]) and releases a chemical messenger.
2. The impulse spreads across the muscle fibre's surface and deep into it.
3. Calcium ions are released inside the fibre.
4. Calcium uncovers the sites on actin where myosin heads can attach.
5. Myosin heads attach, pull, detach and reattach, using ATP.
6. When the nerve stops signalling, calcium is pumped back and the muscle relaxes.

The proteins are described in [[protein-roles]], and the ATP comes from [[respiration]]. When oxygen is short, muscles can still make ATP for a short time by a faster, less efficient route that produces lactic acid.

**How to think about it.** Think of the muscle as a stack of identical small units, **sarcomeres**, joined end to end: each unit shortens a little and the total shortening is the sum. Strength comes from how many units work side by side (thickness), and speed and range from how many are in line (length). The same sliding mechanism drives the [[heart-pump|heart]], and in the training described in [[exercise-physiology]] the muscle adapts to the load it meets.

?? What triggers the release of calcium inside a muscle fibre?
- The muscle running out of ATP.
- *A nerve impulse reaching the fibre.
- The muscle being stretched.
- Blood pressure.
>> The nerve signal spreads through the fibre and causes calcium release, which lets myosin attach to actin.

## 3
**Worked example: how a tiny shortening adds up.** A resting sarcomere in a human skeletal muscle is about 2.5 micrometres long. Suppose a muscle is 25 cm long and runs from one tendon to the other in a single row of sarcomeres.

Number of sarcomeres in line:

$$\frac{250 \text{ mm}}{2.5 \,\mu\text{m}} = \frac{0.25 \text{ m}}{2.5 \times 10^{-6} \text{ m}} = 100\,000$$

If each sarcomere shortens by 0.5 micrometres, from 2.5 to 2.0, a shortening of 20 percent, the whole muscle shortens by:

$$100\,000 \times 0.5 \,\mu\text{m} = 50\,000 \,\mu\text{m} = 5 \text{ cm}$$

So the muscle goes from 25 cm to 20 cm. (Real muscles are more complicated, with fibres that do not run the full length and that lie at angles, but the idea of adding up many small shortenings holds.)

**One cycle of the cross-bridge, step by step.**

1. A myosin head with ADP and phosphate attached binds to actin.
2. The head tilts, pulling the thin filament about 5 to 10 nanometres, and releases the phosphate and ADP.
3. A fresh ATP molecule binds to the head, which lets go of actin.
4. The ATP is split, which resets the head to its cocked position, ready to bind again.

If there is no ATP, the heads cannot let go. That is why muscles stiffen after death, a state known as rigor mortis, which fades hours or days later as the proteins break down.

?? A muscle has 80 000 sarcomeres in a row, and each shortens by 0.4 micrometres. By how much does the muscle shorten?
- 3.2 mm
- 32 cm
- *3.2 cm
- 0.32 cm
>> $80\,000 \times 0.4\,\mu\text{m} = 32\,000\,\mu\text{m} = 32$ mm = 3.2 cm.

## 4
**Under the hood (specialist).**

**Excitation-contraction coupling.** At the neuromuscular junction the nerve releases acetylcholine, which opens channels on the fibre's membrane. The resulting action potential travels along the surface and down tubes (T-tubules) into the fibre, where it opens calcium release channels in the sarcoplasmic reticulum, the fibre's calcium store. Calcium binds the protein troponin on the thin filament, which shifts tropomyosin away from the myosin-binding sites. A pump moves calcium back into the store, using ATP, to end the contraction. In heart muscle, extra calcium enters from outside during each beat ([[heart-pump]]).

**Length-tension relation.** Force depends on the overlap between thick and thin filaments. Gordon, Huxley and Julian (1966) measured single fibres and showed that force is greatest at sarcomere lengths of about 2.0 to 2.2 micrometres, falling off both when the muscle is overstretched (fewer heads can reach actin) and when it is too short (filaments collide and overlap in the wrong way). That is a direct test of the sliding filament idea.

**Single molecules.** Using laser traps, Finer, Simmons and Spudich (1994) measured the force and step size of a single myosin head, finding forces of a few piconewtons and steps of several nanometres, consistent with the picture from whole muscle.

**Where AI meets it.** The link is with engineering and robotics rather than with learning. Researchers simulate musculoskeletal models, with muscles as force generators, and use [[reinforcement|reinforcement learning]] to train virtual bodies to walk. Engineers building [[robotics|robots]] try to match muscle's combination of strength, softness and speed with artificial muscles ([[sensors-actuators]]). The analogy is loose: simulated muscle is a simplified force model, and no model yet reproduces the efficiency, self-repair and fine control of the real tissue.

?? What happens to a muscle fibre when ATP runs out completely?
- The myosin heads detach and the fibre relaxes fully.
- *The myosin heads stay attached to actin and the fibre stiffens.
- The filaments shrink.
- Calcium is released.
>> ATP is needed to detach myosin from actin, which is why muscle goes stiff without it.

## 5
**Open problems.**

- **Ageing and illness.** Muscle mass and strength decline with age, and sarcopenia, the loss of muscle, is linked to falls and poor recovery after illness. Exercise helps, but which drugs or other interventions could safely maintain muscle in older people is still under study.
- **Artificial muscle.** Lima and colleagues (2012) reported muscle-like actuators made from twisted carbon nanotube yarns that contract when heated, and soft materials that change shape under electric fields are also being developed. They do not yet match the combination of efficiency, speed, strength and durability of biological muscle.

**Landmark works.** Huxley and Niedergerke (1954) and Huxley and Hanson (1954) proposed the sliding filament theory. Gordon, Huxley and Julian (1966) tested it with the length-tension relation. Finer, Simmons and Spudich (1994) measured the force of single myosin molecules.

**Still unknown.** How to rebuild lost muscle in adults, and how to build an artificial muscle with the properties of a real one, remain open.

?? What did the length-tension experiments show?
- That force is greatest when the muscle is as short as possible.
- *That force depends on how much thick and thin filaments overlap, supporting the sliding model.
- That muscles never change length.
- That filaments grow when the muscle contracts.
>> Force peaked at an intermediate sarcomere length, as the overlap picture predicts.

@@ ecg-heart-signal
say: An electrocardiogram records the tiny electrical signals the heart makes on every beat, and the shape of the trace shows how the beat spreads and whether the rhythm is normal.
mixup: An ECG does not show how well the heart pumps, or whether it is about to have a heart attack. It records electrical activity only, so a normal trace on one day does not rule out a heart problem, and some abnormal-looking traces belong to healthy people.
real: In 1901 the Dutch physiologist Willem Einthoven built a string galvanometer, a very fine wire hung between magnets whose tiny movements were photographed, that recorded the heart's electrical signal with enough accuracy to be useful in medicine. He chose the letters P, Q, R, S and T for the waves of the trace, and he received the Nobel Prize in 1924.

## 1
Every heartbeat starts with a spark. A small patch of cells in the upper right of the heart fires an electrical pulse, and the pulse spreads through the heart like a wave through a stadium crowd. As each part is reached, it squeezes. The wave goes through the upper rooms first, pauses briefly, then rushes through the lower rooms, so the heart squeezes in the right order.

The body is salty water, which conducts electricity, so a very faint trace of this wave reaches the skin. If you stick a few small patches on the chest, arms and legs and connect them with wires to a sensitive machine, the machine draws a line that rises and falls as the wave passes. That drawing is an **electrocardiogram**, or ECG.

A normal beat draws a familiar shape: a small bump, a sharp spike, and a rounded bump. A doctor reads the shape the way you might read a seismograph. If the spacing is steady, the rhythm is regular. If the bumps are missing or the spikes arrive at random, something about the way the signal travels is different.

An ECG is a routine test in hospitals and GP surgeries, and smartwatches now record a simple version that can flag an irregular rhythm for a clinician to check.

?? What does an ECG actually record?
- The sound of the heart valves.
- The pressure of blood in the arteries.
- *The electrical signals made as each beat spreads through the heart.
- The amount of oxygen in the blood.
>> Electrodes on the skin pick up the heart's electrical activity, not its sound, pressure or oxygen.

## 2
An **electrocardiogram (ECG or EKG)** is a recording, over time, of the small voltage differences on the skin caused by the electrical activity of the heart. The signal is only about a millivolt in size at the skin, a thousandth of a volt.

The normal trace of one beat has named parts:

| Part | What is happening |
|---|---|
| **P wave** | The two upper chambers (atria) are excited, just before they squeeze |
| **PR interval** | The pause as the signal crosses the junction between atria and ventricles |
| **QRS complex** | The two lower chambers (ventricles) are excited, just before they squeeze |
| **T wave** | The ventricles recover, resetting for the next beat |

**What it is not.** An ECG records electrical activity, not blood flow and not the strength of the pump. The heart's mechanics are covered in [[heart-pump]]; the ECG reports only the trigger that starts each beat. Many heart conditions, including some that are serious, can have a normal resting ECG, and an ECG is usually read together with symptoms, examination and other tests.

**How to think about it.** The ECG is a **noisy signal from a moving source**. The wave itself is the electrical event of [[action-potential|action potentials]] spreading through heart cells. The skin picks it up along with other electrical activity from muscle and movement and from mains power ([[noise-signal]]). Reading it means knowing what normal looks like, spotting what differs, and separating real changes from interference. Anyone with chest pain or who faints should seek urgent medical help, and anyone with palpitations should see a health professional.

?? Which part of the ECG corresponds to the lower chambers being excited just before they squeeze?
- The P wave
- *The QRS complex
- The T wave
- The PR interval
>> The QRS complex is the large, sharp spike made as the ventricles are excited.

## 3
**Worked example: heart rate from a paper strip.** Standard ECG paper runs at 25 millimetres per second. The paper has small squares 1 mm wide and large squares 5 mm wide.

Time for one small square: $1 \text{ mm} \div 25 \text{ mm/s} = 0.04$ seconds.
Time for one large square: $5 \div 25 = 0.2$ seconds.

Suppose the gap between two successive R spikes (the R-R interval) is 20 small squares, which is 4 large squares:

$$20 \times 0.04 = 0.8 \text{ s}$$

Beats in a minute:

$$\frac{60}{0.8} = 75 \text{ beats per minute}$$

A shortcut: $300 \div (\text{number of large squares between spikes}) = 300 \div 4 = 75$. Each is the same arithmetic ($60 \text{ s} \div 0.2 \text{ s} = 300$).

**Reading regularity.** If the R-R intervals on a strip are 0.80, 0.80, 0.82, 0.79 and 0.81 seconds, the rhythm is regular. If they are 0.55, 1.10, 0.62, 0.95 and 0.70, the rhythm is irregular, with no repeating pattern. In **atrial fibrillation**, the atria quiver rather than contract, the P waves are replaced by small irregular ripples, and the ventricles are triggered at irregular times, so the R-R intervals vary like the second set. This condition raises the risk of clots forming in the heart and travelling to the brain ([[blood-clotting]]).

?? On an ECG strip the R-R interval is 5 large squares (1 second). What is the heart rate?
- 30 beats per minute
- 50 beats per minute
- *60 beats per minute
- 100 beats per minute
>> Five large squares are $5 \times 0.2 = 1.0$ s, so 60 beats per minute.

## 4
**Under the hood (specialist).**

**Signal processing.** Typical diagnostic recordings cover frequencies from about 0.05 to 150 hertz. Common interference includes slow baseline drift from breathing and movement, muscle activity, poor electrode contact, and 50 or 60 hertz mains pickup, which are removed by filters and good skin preparation, with care so that filters do not distort the shapes that matter ([[signal-filters]], [[noise-signal]]). 

**Ambulatory and wearable ECG.** Smartwatches record a single lead from the wrist and finger, and use pulse-wave sensors to flag irregular rhythm. The Apple Heart Study (Perez and colleagues, 2019) enrolled over 400,000 people and showed the approach could be run at scale. Among notified people who went on to wear a monitoring patch, roughly a third showed atrial fibrillation on it, and the study could not say how many cases the watch missed.

**Where AI meets it.** The link is real and well studied. An ECG is a [[time-series]] with labelled rhythms, a good match for [[supervised]] learning. Hannun and colleagues (2019) trained a deep neural network on a large collection of single-lead recordings and reported accuracy in classifying 12 rhythm types comparable with cardiologists on their test set. Attia and colleagues (2019) reported that a network could detect a weak pumping function from the ordinary 12-lead trace, which a clinician cannot see by eye. Limits matter: predictions depend on the training population, device and labels ([[hospital-data-shift]]), and in screening healthy people false alarms are common when the condition is rare ([[base-rates]]).

?? Why are false alarms a concern when a smartwatch screens many healthy people for an irregular rhythm?
- Because healthy people have no heartbeat.
- *Because when the condition is rare, even a good test gives many alerts that are not real cases.
- Because watches can only record at night.
- Because ECGs only work in hospital.
>> With a low base rate, false positives can outnumber true positives even for an accurate test.

## 5
**Open problems.**

- **Who to screen.** It is not yet clear whether screening whole groups of older people for atrial fibrillation with wearables or short recordings leads to fewer strokes, or whether it mainly finds short, low-risk episodes. Randomised trials are under way and some results are mixed ([[screening]], [[overdiagnosis]]).
- **Automated reading.** Models can match experts in studies, but reports of how they perform across hospitals, devices and groups of patients are less consistent, and explanations for individual calls are limited ([[explain-predictions]], [[test-bias-fairness]]).

**Landmark works.** Einthoven (1901 onwards) established the string galvanometer and the naming of waves. The Apple Heart Study (Perez and colleagues, 2019) tested smartwatch alerts in a very large population. Hannun and colleagues (2019) and Attia and colleagues (2019) showed that deep networks can detect rhythm and pumping problems from ECGs.

**Still unknown.** Which people benefit from being detected earlier by wearable screening, and how far automated reading can be trusted outside the setting where it was trained.

?? Why is a normal resting ECG not proof that the heart is healthy?
- Because ECG machines are inaccurate.
- *Because it records only electrical activity at that moment, and many conditions do not change it at rest.
- Because the heart changes every day.
- Because the electrodes cannot reach the heart.
>> The test reports electrical behaviour only, so problems of structure or blood supply may not show.

@@ wound-healing
say: After an injury the body seals the gap with a clot, clears dead cells and germs, grows new tissue and finally strengthens it, which often leaves a scar.
mixup: A wound does not heal by simply growing back the missing skin. In most adult tissues the body repairs the gap quickly with a different, tougher tissue, scar, which does the job of closing the wound but is not the same as the original.
real: In 1962 the British scientist George Winter published experiments on young pigs showing that shallow wounds covered with a thin plastic film, which kept them moist, healed faster than wounds left open to dry into a scab. The finding changed how wounds are dressed, because it showed that new skin cells cross a moist surface more easily than a dry one.

## 1
Picture a road with a hole where a pipe burst. Healing works in four rounds, like a road crew.

First, **emergency**: a barrier goes up at once to stop the leak. In your body, the barrier is a blood clot, which seals the cut and stops the bleeding. Second, **clearing**: the crew carries away rubble. In your body, white cells arrive, eat germs and clear dead cells. This is why a fresh wound can be red, warm and sore. Third, **rebuilding**: new material fills the hole. Tiny new blood vessels grow in to feed the area, and cells called fibroblasts lay down a strong mesh of fibres, while fresh skin cells creep across the top from the edges. Fourth, **strengthening**: the crew goes back and tidies up, replacing the first rough patch with a stronger, better-arranged one over weeks or months.

The patch is rarely perfect. Where the injury is deeper than the top layer of skin, the new tissue is a **scar**, which looks and feels a little different from the skin around it.

Every graze, burn and surgical cut goes through these stages, and nurses choose dressings with the stages in mind. If a wound looks infected, is very deep, will not stop bleeding or is not improving, a health professional should see it.

?? What is the first step in healing a cut?
- Scar tissue forms.
- *A blood clot seals the gap.
- New skin grows over the top.
- The area becomes numb.
>> A clot forms within minutes, stops the bleeding and gives a base for the later stages.

## 2
**Wound healing** is the body's repair of damaged tissue. It is usually described in four overlapping phases:

1. **Haemostasis** (minutes): blood vessels narrow and platelets and plasma proteins form a clot ([[blood-clotting]]).
2. **Inflammation** (the first days): white cells clear germs and dead tissue, producing the redness, warmth, swelling and pain that go with it ([[inflammation]]).
3. **Proliferation** (from a few days to a few weeks): new blood vessels grow, fibroblasts make collagen, the wound edges pull inward, and skin cells cover the surface.
4. **Remodelling** (weeks to a year or more): collagen is reorganised and the scar gains strength.

A clean cut whose edges are brought together, for instance with stitches, heals fast with a thin scar, a process called healing by primary intention. A wound with a gap left open, such as a deep ulcer or a burn, fills in from the bottom and edges, taking longer and leaving a larger scar, healing by secondary intention.

**What it is not.** Healing is not the same as infection, though infection can stop it. A scab is not required: a wound kept suitably moist usually heals well. Scars do not reach the strength of unwounded skin; they regain at most roughly four-fifths of it, a figure commonly quoted.

**How to think about it.** Healing is a **relay**. Each phase gives signals that start the next, and when one stage stalls, the wound stalls. In long-lasting wounds the inflammation stage often does not switch off, so the wound is stuck in clearing mode and never starts rebuilding. Some tissue, such as skin, is rebuilt by [[stem-cells]]; other tissue is patched with scar.

?? A wound that stays in the inflammation stage and never moves on is best described as:
- Fully healed.
- *Stalled, which is typical of a chronic wound.
- A scar.
- A wound healing by primary intention.
>> If inflammation never switches off, the repair stages do not start.

## 3
**Worked example: following a wound by numbers.** A clinic measures a leg ulcer's area every week.

| Week | Area (cm²) | Change from start |
|---|---|---|
| 0 | 6.0 | 0% |
| 2 | 4.8 | 20% smaller |
| 4 | 2.7 | 55% smaller |

Percentage reduction at week 4:

$$\frac{6.0 - 2.7}{6.0} = \frac{3.3}{6.0} = 0.55 = 55\%$$

Studies of diabetic foot ulcers (Sheehan and colleagues, 2003) found that an ulcer that has shrunk by about half after four weeks is much more likely to have closed by twelve weeks than one that has not. The area is therefore used as an early warning: a wound that is not shrinking needs a closer look for infection, poor blood supply, pressure or another cause. Decisions about what to do belong to the clinician.

**Collagen, step by step.**

1. Fibroblasts arrive and make collagen, at first a type that forms a thin, loose mesh (type III).
2. Over weeks, enzymes break this down and fibroblasts replace it with a thicker, stronger type (type I).
3. Cross-links form between collagen fibres, strengthening them.
4. In scar tissue, the fibres tend to lie in parallel bundles, unlike the basket-weave pattern of normal skin, which is one reason scars are stiffer and less elastic.

?? A wound measures 8.0 cm² at the start and 3.2 cm² at week four. By what percentage has its area fallen?
- 40%
- 50%
- *60%
- 80%
>> $(8.0 - 3.2) / 8.0 = 0.60$, which is 60 percent.

## 4
**Under the hood (specialist).**

**Cells and signals.** After the clot, platelets release growth factors that attract neutrophils (first, within hours) and then monocytes that become macrophages (dominant from about day two to three). Macrophages move from a pro-inflammatory state, clearing debris and germs, to a repair state that releases signals for new blood vessels and fibroblasts. The switch is a key control point; failure to switch is a feature of chronic wounds ([[inflammation]]). Endothelial cells form new capillaries (angiogenesis), driven largely by a signal called vascular endothelial growth factor. Fibroblasts migrate in and lay down matrix, and keratinocytes at the wound edge and from hair follicles migrate across it (re-epithelialisation).

**Scar biology.** Healthy tissue is restored when its structure is rebuilt; scar is a repair that keeps the structure only roughly. Excess collagen produces hypertrophic scars (raised but within the wound edges) and keloids (extending beyond them), more common in some groups of people. Early fetal skin can heal with little or no scar, and the oral lining heals with less scarring than skin, which suggests the process can be tuned, though why is still being worked out.

**Where AI meets it.** The link is modest and mostly practical. Image models can estimate wound size from a photograph and flag changes, helping remote follow-up, and models are being tried for predicting which wounds will stall. The loose part is that photographs show surface appearance, while depth, blood supply and infection often decide the course, so such tools support rather than replace examination ([[data-bias]] is a concern too, as skin tone can affect how well image models work).

?? Why might a nurse pick a dressing that keeps a wound moist?
- Because dry wounds cannot form scabs.
- *Because new skin cells move across a moist surface more easily than a dry one.
- Because moisture kills all germs.
- Because a moist dressing is cheaper.
>> Winter's experiments showed faster re-epithelialisation under moist cover.

## 5
**Open problems.**

- **Chronic wounds.** Leg ulcers, diabetic foot ulcers and pressure sores affect millions and are hard to treat. Why they stall in inflammation, and how to restart them, is a main research question. Many therapies have been tried, with mixed results in large trials.
- **Scarring.** Why adult skin scars while some tissues and some animals regenerate is not understood. Rinkevich and colleagues (2015) found in mice that one lineage of fibroblasts, marked by a gene called Engrailed-1, was responsible for much of the scarring in the back skin, suggesting that scar-forming cells can be told apart. Whether this can be used to reduce scarring in people is untested.
- **Skin grown in the laboratory.** Rheinwald and Green (1975) showed that skin cells could be grown in culture, which later made it possible to cover large burns with cultured sheets. Grown skin still lacks hair follicles, sweat glands and a full blood supply, and engineering these is a challenge ([[stem-cells]]).

**Landmark works.** Winter (1962) on moist healing; Rheinwald and Green (1975) on culturing skin cells; Seifert and colleagues (2012) on regeneration in spiny mice.

**Still unknown.** How to make an adult wound regenerate instead of scarring, and how to restart wounds that have stalled.

?? What did the 1975 work of Rheinwald and Green make possible?
- Wounds that heal without a clot.
- *Growing skin cells in culture, which later allowed cultured skin to be used for burns.
- Removing all scars.
- Measuring wound size with photographs.
>> They showed skin cells could be cultured, which led to grafts grown in the laboratory.

@@ blood-clotting
say: When a vessel is damaged, platelets stick together and chemicals in the blood form a mesh of fibres that plugs the hole, but a clot in the wrong place can block a vessel.
mixup: A clot is not just blood that has dried. It is built on purpose, in two linked steps, a plug of platelets and a mesh of fibres, and the body also has a system that dissolves clots again. Too little clotting causes dangerous bleeding, and too much causes dangerous blockage.
real: In 1920s Canada and the American Midwest, farmers lost cattle to a bleeding disease linked to spoiled sweet clover hay. In 1939 and the early 1940s, Karl Paul Link's laboratory at the University of Wisconsin isolated the cause, a chemical called dicoumarol that blocks the action of vitamin K in clotting. A close relative was developed as warfarin, first used as a rat poison and later as a medicine that thins the blood.

## 1
Imagine a leak in a pipe. A plumber first presses a rubber patch over the hole. It stops the worst of the flow, but it is soft. So the plumber then wraps the patch in strong tape, and the patch holds.

Your body does the same. When a blood vessel is cut, tiny cell fragments called **platelets** are the first on the scene. They stick to the torn edge and to each other, forming a soft patch. Then the blood itself joins in. A series of chemicals in the blood switch each other on, one after another, like a line of dominoes, and the last one turns a dissolved protein into long, sticky threads called **fibrin**. The threads weave a net over the patch and trap blood cells in it, making a firm plug, a **clot**.

Once the vessel has healed, the body dissolves the clot.

The body takes care that clots form only where they are needed. The inside of a healthy blood vessel is smooth and slippery, and it makes chemicals that keep platelets from sticking. But sometimes a clot forms inside an intact vessel, perhaps because blood has moved slowly or the lining is damaged. A clot there can block the flow, and a blockage in the heart's own vessels or in the brain's can be a medical emergency.

Clotting explains why cuts stop bleeding and why some people take medicines that thin the blood. People worried about bleeding that will not stop, or about sudden swelling of a leg, chest pain, trouble speaking or weakness on one side, should seek urgent medical help.

?? Why does blood not normally clot inside healthy vessels?
- Because blood inside the body has no platelets.
- *Because the smooth lining of healthy vessels and natural chemicals keep clotting switched off until there is damage.
- Because the heart keeps blood moving too fast to ever clot.
- Because clots only form in veins.
>> The vessel lining actively prevents platelets sticking and keeps the clotting chain from starting.

## 2
**Blood clotting (coagulation)** is the process by which liquid blood turns into a solid plug at a site of damage. It has two linked parts:

- **Primary haemostasis, the platelet plug.** Damage exposes collagen under the vessel lining. A protein in the blood, von Willebrand factor, helps platelets stick to it. Stuck platelets are activated, change shape, release chemicals and recruit more platelets.
- **Secondary haemostasis, the fibrin mesh.** A chain of **enzymes** ([[enzymes]]) in the plasma, called clotting factors, activate one another in turn. The last steps produce thrombin, which cuts the soluble protein fibrinogen into fibrin, and fibrin strands link into a net that strengthens the platelet plug.

The raw materials, platelets and plasma proteins, come from the blood described in [[blood-components]]. The clot is also the opening step of [[wound-healing]].


**What can go wrong.** Too little clotting: in haemophilia, a gene fault leaves a person lacking one of the clotting factors, so bleeding is prolonged. Too much clotting: a clot that forms in a deep vein of the leg (deep vein thrombosis) can break off and lodge in the lungs; a clot in an artery of the heart or brain causes a heart attack or stroke.

**How to think about it.** Clotting is a **balance with two ways to fail**. Many medicines and many conditions push the balance one way or the other, so doctors constantly weigh the risk of clots against the risk of bleeding. The enzyme chain is also an **amplifier**: each step makes many molecules of the next, so a small trigger gives a fast, large response, and that makes the brakes just as important.

?? Which protein is formed from fibrinogen to make the mesh of a clot?
- Haemoglobin
- Albumin
- *Fibrin
- Collagen
>> Thrombin converts soluble fibrinogen into fibrin strands that form the mesh.

## 3
**Worked example: a clotting test.** The **prothrombin time (PT)** is the number of seconds blood plasma takes to clot after a laboratory adds a reagent that starts the outside route of the chain. To compare results between laboratories, it is turned into the **international normalised ratio (INR)**:

$$\text{INR} = \left(\frac{\text{patient's PT}}{\text{mean normal PT}}\right)^{\text{ISI}}$$

where ISI is a number supplied for each batch of reagent. Take a patient's PT of 18 seconds, a mean normal PT of 12 seconds and an ISI of 1.0:

$$\left(\frac{18}{12}\right)^{1.0} = 1.5$$

If the reagent's ISI were 1.2, the same times would give $1.5^{1.2} \approx 1.63$. The point of the correction is that the same blood gives about the same INR in different laboratories. A person who is not on blood thinners and has normally working clotting factors has an INR close to 1. What a given value means for a given person is for the treating clinician to interpret.

1. Vessel narrows (seconds), slowing blood loss.
2. Platelets stick to exposed collagen and each other (seconds to a minute).
3. The enzyme chain runs on the platelets' surface and produces thrombin.
4. Thrombin makes fibrin, and a further enzyme cross-links the fibres so the clot is firm.
5. Later, a clot-dissolving enzyme, plasmin, cuts the fibrin as the wound heals.

?? Which is the better description of the clotting chain?
- A single reaction that makes one clot molecule.
- *A series of enzymes in which each step switches on the next, amplifying a small trigger.
- A pump that pushes platelets to the wound.
- A set of reactions that only happen in the liver.
>> Each activated enzyme activates many of the next, so small triggers become large responses.

## 4
**Under the hood (specialist).**

**Two models.** The older textbook "cascade" splits the enzyme chain into an intrinsic route, an extrinsic route and a common route, which fits the laboratory tests (the activated partial thromboplastin time and prothrombin time). The more recent **cell-based model** (Hoffman and Monroe, 2001) places events on cell surfaces: initiation by tissue factor on cells outside the vessel lining, which makes a small amount of thrombin; amplification, in which that thrombin activates platelets and factors; and propagation, a large burst of thrombin on the platelet surface. Tissue factor is the main physiological trigger, because it is exposed when the vessel is torn.

**D-dimer.** When fibrin is broken down by plasmin, fragments called D-dimer enter the blood. A raised level hints that clots are forming and dissolving, but infection, surgery, pregnancy, cancer, injury and older age also raise it. A normal result therefore helps to make a clot unlikely when the earlier suspicion was low, while a high result does not prove one.

**Where AI meets it.** The link is real but indirect. Risk models for clots or bleeding use clinical data in hospital records ([[clinical-risk-scores]], [[classification]]), and image models read scans that look for clots in the lungs or brain ([[medical-imaging]]). A concern is that these scores are used for decisions with opposite risks, so calibration and fairness matter ([[calibration]]). The comparison between a "cascade" and a computing pipeline is only a loose analogy: biological cascades are chemical, noisy and overlapping, and have no central controller.

?? Why is the D-dimer test mostly useful for making a clot less likely rather than proving one?
- Because D-dimer is only found in clots in the brain.
- *Because many conditions other than a clot can also raise it, so a normal value helps more than a high one.
- Because D-dimer is made by platelets.
- Because it cannot be measured in blood.
>> A raised level is non-specific, so the test is better at ruling out than ruling in.

## 5
**Open problems.**

- **Separating clotting from bleeding.** Every effective anticoagulant raises bleeding risk. People born with a deficiency of clotting factor XI have fewer clots and only mild bleeding, which led to drugs aimed at factor XI. Whether these give less bleeding for the same protection in large trials is being tested.

**Landmark works.** The Wisconsin work on dicoumarol (Link and colleagues, around 1940); and Hoffman and Monroe (2001), which reframed the chain as a set of events on cell surfaces.

**Still unknown.** Whether protection from harmful clots can be separated safely from the ability to stop bleeding is the central open question.

?? Why have researchers become interested in drugs aimed at factor XI?
- Because factor XI makes platelets.
- *Because people lacking it seem to have fewer clots without severe bleeding, so blocking it might separate the two.
- Because factor XI dissolves clots.
- Because it is the same as vitamin K.
>> The natural deficiency suggests clotting could be reduced while leaving enough to stop bleeding.

@@ fever
say: A fever is a rise in body temperature set by the brain during infection, and it may make life harder for some germs, although a very high one can be dangerous.
mixup: A fever is not the illness, and it is not the same as overheating. In a fever the brain raises its target temperature on purpose, which is why you shiver while your temperature climbs. In heat stroke the target stays the same and the body simply loses control.
real: In 1975 Matthew Kluger and colleagues at the University of Michigan infected desert iguanas, which control their body temperature by moving between warm and cool places, with a bacterium. Lizards allowed to reach higher temperatures survived much more often than those held at lower ones, which suggested that fever is a defence rather than a side effect. In the early twentieth century the Austrian physician Julius Wagner-Jauregg had used malaria-induced fevers to treat a late stage of syphilis, work that earned him the Nobel Prize in 1927, long before antibiotics.

## 1
Think of the heating in your house. A thermostat is set to 20 degrees. When the room is colder, the heating comes on; when warmer, it goes off. Your brain has a thermostat like this for your body, set at about 37 degrees Celsius.

When germs invade, your defending cells send out chemical alarm signals. They travel to the brain, and the brain responds by turning the thermostat **up**, to maybe 39 degrees. Now the body, at 37, feels too cold compared with its new target. So it acts as if it were in cold weather: you shiver, you pull the blankets up, your skin goes pale and you feel chilly even while your temperature climbs. That is the "shivery" start of a fever.

Once the body reaches the new setting, you feel hot but stay there. When the infection is beaten, the thermostat goes back down, and now the body feels too hot, so you sweat and flush until you cool to normal.

Why do this? Many germs grow best near normal body temperature, and a bit hotter makes life harder for some, while some defence cells seem to work better when warm. But a fever is not harmless: it makes you feel unwell, speeds the heart and uses extra energy.

A raised temperature is one of the commonest reasons people seek care, and thermometers are in most homes. Health services give guidance on when to get help, and anyone worried, especially about a baby or very young child, should contact a health professional.

?? In the early shivery stage of a fever, why do you feel cold?
- Because the room has become colder.
- *Because the brain has raised its target temperature, so normal body temperature feels too low.
- Because the germs are freezing.
- Because fever is a cold.
>> The brain's raised set point makes the body respond as if it were too cold.

## 2
A **fever** is a regulated rise in body temperature above its normal range, driven by a raised set point in the brain's temperature-control centre, the hypothalamus, in response to infection or inflammation. Adults are generally said to have a fever at about 38 degrees Celsius or above, measured by a standard method, because healthy temperatures vary by person, time of day and measuring site.

Steps in outline:

1. Germs, or chemicals from them, are recognised by immune cells.
2. These cells release signalling proteins (cytokines such as interleukin-1, interleukin-6 and tumour necrosis factor).
3. The signals lead to production of prostaglandin E2 in the brain, which raises the thermostat.
4. The body makes and keeps heat: shivering, narrowing of skin vessels, seeking warmth.
5. When the trigger fades, the set point falls and the body sheds heat by sweating and widening skin vessels.

This is the temperature-control machinery described in [[temperature-control]], adjusted for a time. Fever is one of the general defences of the body in the first line of the immune response ([[innate-adaptive]]), and it often accompanies [[inflammation]].

**What it is not.** Fever is not the same as **hyperthermia**, such as heat stroke, in which the body is heated beyond its ability to cool and the set point has not changed. It is also not a disease by itself but a sign, and it can come from infections, inflammation, some medicines, and other causes.

**How to think about it.** Think **set point**, not thermometer. The body works as a controller with a target, a sensor and effectors ([[homeostasis]]). Fever changes the target. So the same temperature can be a harmless fever or a dangerous overheating depending on whether the target moved.

?? How does heat stroke differ from fever?
- Heat stroke is caused by germs.
- *In heat stroke the set point is unchanged and the body is overwhelmed by heat, while in fever the brain raises the set point.
- Heat stroke is always milder.
- There is no difference.
>> Fever is a regulated rise; heat stroke is a failure to shed heat.

## 3
**Worked example 1: how much does warmth speed up the chemistry?** Many chemical reactions in the body go faster when it is warmer. A common way to describe this is the $Q_{10}$ value, the factor by which a rate rises for a 10 degree rise. Suppose, as an illustration, $Q_{10} = 2$. A rise of $\Delta T$ degrees multiplies the rate by:

$$2^{\Delta T / 10}$$

From 37 to 39 degrees, $\Delta T = 2$:

$$2^{0.2} \approx 1.15$$

**Worked example 2: reading a temperature chart.** A child's temperature is recorded every four hours:

| Time | Temperature (°C) |
|---|---|
| 08:00 | 37.2 |
| 12:00 | 38.9 |
| 16:00 | 39.4 |
| 20:00 | 38.6 |
| 00:00 | 37.8 |
| 04:00 | 37.0 |

The rise from 37.2 to 39.4 over eight hours is 2.2 degrees, and the return to 37.0 over the next twelve hours shows a fever that has peaked and settled. A typical pattern would be higher in the late afternoon, since body temperature has a daily rhythm that peaks in the evening. Doctors look for patterns such as a rise every day, or a fever that never settles, since patterns point toward some causes more than others ([[health-records]]).

1. **Onset**: the set point rises, with chills.
2. **Plateau**: the body holds the higher temperature, with a warm, flushed feeling.
3. **Defervescence**: the set point drops, the body sheds heat with sweating.

?? In the table, which statement is true?
- The highest temperature was at 08:00.
- *The highest temperature was 39.4 degrees at 16:00.
- The temperature never fell.
- The temperature was lowest at 16:00.
>> The chart peaks at 39.4 degrees at 16:00 and returns to 37.0 by 04:00.

## 4
**Under the hood (specialist).**

**Pyrogens.** Exogenous pyrogens, such as the lipopolysaccharide on the surface of some bacteria, are detected by receptors on immune cells and trigger release of endogenous pyrogens: interleukin-1, interleukin-6 and tumour necrosis factor. These act on the brain's blood vessels near the hypothalamus, where an enzyme, cyclo-oxygenase, produces prostaglandin E2. Prostaglandin E2 acts on neurones in the preoptic area to raise the set point. Medicines that reduce fever mostly act by lowering prostaglandin production, which is why they do not affect heat stroke.


**Evidence on treating fever.** Bringing a fever down makes people more comfortable, but whether it changes the course of illness is debated. A large trial in intensive care (HEAT, Young and colleagues, 2015) compared giving paracetamol with a placebo to adults with fever and suspected infection and found no difference in the number of days alive and free from the intensive care unit. The result does not apply to all settings, and what to do in a given person is a decision for their clinician ([[clinical-trial]]).


?? Why does a medicine that lowers prostaglandin production reduce a fever but not heat stroke?
- Because heat stroke is not hot.
- *Because fever depends on raised set point driven by prostaglandin, whereas heat stroke does not involve a raised set point.
- Because heat stroke has no cause.
- Because prostaglandins cool the brain.
>> Only in fever is the set point raised through prostaglandins.

## 5
**Open problems.**

- **Does fever help in people?** Animal and laboratory evidence suggests benefit, but trials in patients are limited, and effects likely depend on the infection, the person and how high the temperature goes. Studies of treating versus not treating fever in intensive care found no clear benefit or harm in some outcomes, and results differ by group (for example in sepsis and in brain injury).

**Landmark works.** Kluger, Ringler and Anver (1975) on iguanas; the HEAT trial (Young and colleagues, 2015).

**Still unknown.** When, in whom and by how much fever helps recovery, and so when it should be treated, remain open questions.

?? What did the HEAT trial in intensive care compare?
- Different thermometers.
- *Paracetamol against placebo in adults with fever and suspected infection.
- Cooling blankets against heating blankets.
- Antibiotics against antivirals.
>> It tested whether routinely treating fever with paracetamol changed outcomes, and found no difference in the main measure.

@@ sepsis
say: Sepsis is a life-threatening reaction in which the body, fighting an infection, starts to damage its own organs, and it needs urgent treatment.
mixup: Sepsis is not the same as having germs in the blood, and it is not just a bad infection. The danger comes from the body's own response going wrong and harming organs far from the original infection, which is why it can follow a chest infection, a urinary infection or an infected wound.
real: In 2016 an international task force of intensive care and infection specialists, led by Mervyn Singer, published a new definition of sepsis (called Sepsis-3) in the journal JAMA. It defined sepsis as life-threatening organ dysfunction caused by a dysregulated response of the body to infection, replacing the older definition based on signs of inflammation such as fast heart rate and abnormal temperature, which many patients without serious illness also meet.

## 1
Imagine a town under attack. The alarm goes off and the fire crews, police and soldiers rush to the trouble spot. That is a healthy response to an infection: a local fight, in one place.

Now imagine the alarm is so loud, and the crews so many, that they flood out into every street. Roads are blocked, water mains are opened and fire hoses are turned on buildings that were never in danger. The attack is still on, but now the town's own defences are damaging the town.

In **sepsis**, this is what happens inside the body. An infection, perhaps in the lungs, the bladder or a wound, sets off the alarm. The body's chemical signals spread through the whole bloodstream. Small blood vessels leak and widen, so blood pressure falls. Organs such as the kidneys, lungs and brain get less blood and oxygen, and begin to fail.

Signs can include a fast heartbeat and fast breathing, a high or very low temperature, confusion or unusual sleepiness, cold or mottled skin, and being much more unwell than expected. These signs can have other causes, but they matter. Anyone who is worried that an infection is getting very serious, or who is suddenly much more unwell, should seek urgent medical help.

Hospitals use checklists and early warning scores to spot sepsis fast. The aim is to find it early, because the treatments that matter work better when started sooner.

?? What makes sepsis dangerous?
- The germ always travels to the heart.
- *The body's response to infection starts to harm its own organs.
- The skin is always affected.
- It only affects the very old.
>> In sepsis the body's reaction to infection, not just the germ, causes the organ damage.

## 2
**Sepsis** is life-threatening organ dysfunction caused by a dysregulated host response to infection (Sepsis-3 definition). **Septic shock** is the more severe form, in which blood pressure falls so far that medicines are needed to maintain it, and the cells are not getting enough oxygen.

It starts with a **pathogen** ([[pathogens]]), usually bacteria, though viruses, fungi and parasites can also cause it. Common sources are the lungs, urinary tract, abdomen and skin or wounds. In the body, immune cells release signalling molecules, and the **inflammation** ([[inflammation]]), which is helpful when local, becomes widespread. Blood vessels widen and leak, blood tends to clot in small vessels, and the heart may be weakened.

**Who is at higher risk.** Babies and older adults, people with diabetes, cancer or a weakened immune system, people with a recent operation, a drip or catheter, and pregnant or recently pregnant women.

**What it is not.** It is not the same as a fever ([[fever]]), which usually comes with ordinary infections and settles. It is not "blood poisoning" in the simple sense of toxin in the blood, though that older term is still used in everyday speech.


**How to think about it.** Sepsis is a **problem of proportion and spread**. Inflammation helps when it is local and proportionate; it harms when it is global. The same machinery that protects, a fast chemical alarm, is also the one that harms, which is why treatments must both fight the germ and support the organs.

?? Which description fits septic shock best?
- A mild infection that has gone away.
- *Sepsis with very low blood pressure that does not respond to fluid alone and poor oxygen use by cells.
- A fever lasting a day.
- An allergic reaction to a medicine.
>> Septic shock is the severe end, where circulation fails and cells do not receive enough oxygen.

## 3
**Worked example 1: a simple bedside screen.** One quick screen is **qSOFA**, which counts three signs, one point each:

- Breathing rate of 22 or more per minute
- New confusion or altered alertness
- Systolic blood pressure of 100 mmHg or less

A patient with a suspected infection has a breathing rate of 24 (1 point), is alert and talking sensibly (0), and has blood pressure of 95/60 (1 point). Total:

$$1 + 0 + 1 = 2$$

A score of 2 or more flags a higher risk of a poor outcome and prompts a closer look and more tests. It is a prompt, not a diagnosis: some patients with sepsis score 0 or 1, and some people without sepsis score 2. It was designed to flag risk outside intensive care, and its usefulness for finding sepsis early has been debated.

1. Infection and recognition by immune cells.
2. Release of cytokines in large amounts.
3. Blood vessels widen and become leaky, so pressure falls and fluid moves into tissue.
4. Small clots form and the blood supply to organs falls.
5. Cells make energy poorly, and lactic acid builds up in blood.
6. Organs begin to fail unless infection is controlled and circulation supported.

?? A patient has breathing rate 20, is confused, and has systolic pressure 90 mmHg. What is the qSOFA score?
- 0
- 1
- *2
- 3
>> Breathing 20 is below 22 (0 points), confusion gives 1 point and pressure 90 is 100 or less (1 point), so 2.

## 4
**Under the hood (specialist).**

**Definitions.** The 1991 consensus conference (Bone and colleagues, 1992) defined sepsis through the SIRS criteria. Sepsis-3 (Singer and colleagues, 2016) replaced this with infection plus an acute rise of at least 2 in the SOFA score; septic shock, in the same definition, is sepsis in which, despite adequate fluid, medicines are needed to keep mean arterial pressure at 65 mmHg or above and the blood lactate is above 2 millimoles per litre ([[blood-pressure]]). Not all clinicians use the same definition, and the choice changes how many patients are counted. Sepsis definitions are a judgement made by experts about where to draw a line on a continuous risk ([[thresholds-signal-detection]]).

**Timing.** An influential analysis by Kumar and colleagues (2006) in septic shock found that survival fell with each hour of delay in starting an effective antimicrobial. Later large studies, such as that by Seymour and colleagues (2017) on mandated time targets in New York state, also found that delays were associated with worse outcomes, though the size of the per-hour effect was smaller. Because such studies are observational, and because rushing can also lead to treating people who do not have sepsis, how strict time targets should be remains debated ([[cohort-case-control]], [[confounders]], [[antibiotic-resistance]]).

**Where AI meets it.** The link is real, specific and instructive. Models are trained on records (routine measurements such as pulse and breathing rate, lab results, notes) to predict who will develop sepsis ([[time-series]], [[classification]], [[clinical-risk-scores]]). A widely used commercial model was evaluated externally by Wong and colleagues (2021), who found it performed much worse than the developer reported and missed most patients who went on to have sepsis, while alerting many who did not. A different system, TREWS, was evaluated in hospitals by Adams and colleagues (2022) and was associated with earlier treatment and lower mortality among patients whose alert was confirmed by clinicians, though this was an observational study.

?? Why is it hard to be sure that a sepsis early warning model helps patients?
- Because models cannot read numbers.
- *Because good prediction does not prove better outcomes, labels are uncertain, and alerts depend on how staff respond.
- Because sepsis is never in the data.
- Because hospitals do not keep records.
>> Accuracy on past data differs from benefit in practice, so models must be tested in real settings.

## 5
**Open problems.**

- **Early and accurate recognition.** Signs are often non-specific, and no single test diagnoses sepsis. Blood markers and tests of the pattern of gene activity in immune cells are being studied to tell bacterial infection from viral infection and from non-infectious inflammation ([[diagnosis-tests]]). Faster identification of the germ and its resistance to antibiotics would allow better-targeted treatment ([[antibiotic-resistance]]).

**Landmark works.** Bone and colleagues (1992), who defined SIRS; Singer and colleagues (2016), who introduced Sepsis-3; Wong and colleagues (2021), who evaluated a widely used model.

?? What did the external evaluation of a widely used sepsis prediction model (Wong and colleagues, 2021) find?
- That it worked better than the developer claimed.
- *That it performed worse than reported, missing many cases and producing many alerts that were not sepsis.
- That it was unable to read any hospital data.
- That it replaced doctors successfully.
>> External testing is needed, because a model's published performance may not hold in other hospitals.

@@ infection-control
say: Hand washing, clean equipment, isolating infectious patients and protective clothing stop germs passing from one patient to another in hospitals and homes.
mixup: Infection control is not mainly about killing every germ. It is about breaking the chain that carries germs from one person to the next, so the biggest gains often come from small, repeated habits such as cleaning hands at the right moments.
real: In 1847 the Hungarian doctor Ignaz Semmelweis, working in the Vienna General Hospital, noticed that far more women died of childbed fever in the clinic staffed by doctors and medical students, who also handled bodies in autopsies, than in the clinic staffed by midwives. In the first clinic about one in ten mothers died in the mid-1840s, compared with about four in a hundred in the second. After he made staff wash their hands in a chlorinated solution, deaths in the first clinic fell sharply. His ideas were widely rejected during his life.

## 1
Imagine a game of tag, but the thing being passed is not a touch but a speck of dirt, too small to see. A nurse touches a patient with an infection and gets some on her hands. Without washing, she touches the next patient, and the speck moves on. Nobody has been careless in an obvious way, but the germs have travelled.

Hospitals are full of people whose defences are weak, so this matters more there. **Infection control** is the set of habits that stops the specks from travelling:

- **Clean hands** before and after touching each patient.
- **Clean equipment** and surfaces, so a tool used on one person does not carry germs to the next.
- **Protective clothing**, such as gloves, aprons and masks, a barrier worn for one patient and thrown away.
- **Separate rooms** for people with infections that spread easily.
- **Fresh air** and good ventilation, which carries away germs that float in the air.

None of these steps is difficult. The power comes from doing them every time, for every patient, by everyone. If one link in the chain of passing is broken, the germ stops there.

Handwashing, masks, cleaning and isolation rooms in hospitals and care homes all aim to stop infections passing from person to person. The same ideas work at home: washing hands before eating and after the toilet is infection control.

?? Why does hand washing matter so much in a hospital?
- It makes hands smell nice.
- *Hands are a main route by which germs are carried from one patient to another.
- Germs cannot live anywhere except on hands.
- Patients never touch anything.
>> Staff hands touch many patients, so clean hands break the commonest path for passing germs.

## 2
**Infection control** is the set of practices that prevent the spread of infection within healthcare and other settings. It works by breaking the **chain of infection**:

| Link | Example | How it is broken |
|---|---|---|
| Germ | Bacteria, viruses, fungi | Cleaning, disinfection, sterilising equipment |
| Reservoir (where it lives) | People, surfaces, water | Cleaning, treating water, isolating infected people |
| Way out | Cough, wound, faeces | Covering coughs, dressings, hygiene |
| Way of travel | Hands, droplets, air, equipment | Hand hygiene, masks, ventilation, single-use equipment |
| Way in | Cuts, drips, catheters, breathing | Sterile technique, removing lines that are not needed |
| A person at risk | Newborns, older or ill people | Vaccination, protecting vulnerable patients |

The germs involved are described in [[pathogens]]. Infection control is applied public health ([[public-health]]): clean hands and clean water are public health in its simplest form.


**How to think about it.** Infection control is **engineering for a chain of rare events**. Each failure is a small chance, but hospitals have many patients and contacts, so small chances become many infections. A person with a worry about an infection should speak to a health professional.

?? Which statement best describes the "chain of infection"?
- A list of the drugs used for an infection.
- *A series of links, from germ to reservoir to route to a susceptible person, any of which can be broken to stop spread.
- A chain of hospitals that treat infections.
- The sequence of symptoms.
>> Interrupting any single link stops transmission, so control measures target different links.

## 3
**Worked example 1: how small chances add up.** As an illustration, suppose that a carer with unwashed hands has a 2 percent chance, at each patient contact, of passing a germ on, and that cleaning hands at the right moments cuts this to 0.2 percent. In a shift with 20 contacts, the chance of at least one transmission is:

Without hand hygiene: $1 - 0.98^{20} \approx 1 - 0.668 = 0.33$, about 33 percent.

With hand hygiene: $1 - 0.998^{20} \approx 1 - 0.961 = 0.039$, about 4 percent.

A tenfold cut in risk per contact becomes a drop from about one in three to about one in twenty-five across the shift. The numbers are made up for illustration, but the form of the calculation is realistic: the risk is small each time and large in total.

**Worked example 2: Semmelweis, as a table.**

| Clinic (1841 to 1846) | Mothers dying of childbed fever |
|---|---|
| First (doctors and students) | about 10 in 100 |
| Second (midwives) | about 4 in 100 |

The first clinic had about two and a half times the death rate. In 1847 Semmelweis noticed that a colleague who had been cut during an autopsy died of an illness resembling childbed fever, and he reasoned that "cadaverous particles" were carried on hands. After the chlorinated solution was introduced in May 1847, monthly deaths in the first clinic fell within weeks to around 1 to 2 in 100, similar to or below the second clinic.

?? If each patient contact has a 1 percent chance of passing on a germ, what is the chance of at least one transmission in 10 independent contacts (to the nearest percent)?
- 1%
- *10%
- 25%
- 50%
>> $1 - 0.99^{10} \approx 1 - 0.904 = 0.096$, about 10 percent.

## 4
**Under the hood (specialist).**

**Bundles and checklists.** Pronovost and colleagues (2006) introduced a checklist of five evidence-based steps for placing central lines in intensive care units in Michigan (hand hygiene, full barrier precautions, skin cleaning with chlorhexidine, avoiding the groin where possible, and removing lines that are no longer needed) and found the median rate of bloodstream infections linked to the lines fell from 2.7 to 0 per 1000 catheter days, with the effect lasting over 18 months. It was a before-and-after study and not a randomised trial, but the size of the effect and its persistence made it influential. Later work suggests that culture and leadership matter as much as the checklist itself.


**Where AI meets it.** The connection exists but is secondary. Models trained on hospital records have been used to predict which patients are at risk of infections such as *C. difficile*, and cameras and sensors can monitor hand hygiene compliance, though both raise questions about accuracy, privacy and staff trust ([[classification]], [[privacy]], [[monitoring]]). Genome sequencing of hospital germs shows whether two cases were linked, which feeds [[outbreak-investigation]]. The idea of a "chain" with links to cut is a good picture, though in reality there are many overlapping paths.

?? What did the Michigan checklist study (Pronovost and colleagues, 2006) show?
- That checklists made no difference.
- *That a short checklist of simple steps for placing lines was followed by a large and lasting fall in bloodstream infections.
- That antibiotics replace hand washing.
- That infections only happen in surgery.
>> Applying known simple steps reliably led to a very large fall in infection rates.

## 5
**Open problems.**

- **What works best?** Many measures are supported by sound reasoning, but high-quality trials are hard to run because wards differ and many interventions are applied at once. Which parts of a bundle matter most, and how much each adds, is not always clear.
- **Resistance.** As more infections resist drugs, the cost of failing to prevent infection rises. The aim is to use infection control and careful antibiotic use together ([[antibiotic-resistance]]).

**Landmark works.** Semmelweis (1847 onwards) on handwashing and childbed fever; Pronovost and colleagues (2006) on the line checklist.

**Still unknown.** Which combinations of measures are the most effective and affordable in different settings, and how to keep them going over years.

?? Why was Semmelweis's finding rejected by many of his contemporaries?
- Because the results were fabricated.
- *Because there was no accepted germ theory to explain how handwashing could prevent disease, and the idea implied that doctors were carrying disease.
- Because handwashing was not possible in hospitals.
- Because it was already universal practice.
>> Without a mechanism, and with an uncomfortable implication, his data were not accepted at the time.

@@ outbreak-investigation
say: When cases of an infection cluster, investigators count cases, map who was where and when, find the shared source or contact, and act to stop further spread.
mixup: Finding the source is not about finding someone to blame, and it is rarely one dramatic clue. It is a patient comparison of those who fell ill with those who did not, to see what the ill share that the others do not, followed by action while the evidence is still being gathered.
real: In 1854, during a cholera outbreak in Soho, London, the physician John Snow marked deaths on a map, interviewed families and found that cases clustered around a water pump in Broad Street. He persuaded the local authorities to remove the pump handle. Historians disagree about how much the removal changed the course of the outbreak, because it was already declining, but his careful comparison of who drank which water, in his longer study of London's water companies, remains a model of method.

## 1
Imagine a classroom where, on Monday, five children are sick. On Tuesday, ten. All of them have an upset stomach. The teacher asks: what do the sick children have in common?

She starts by counting. How many are ill, and since when? Then she asks questions. Where do they sit? Which lessons did they attend? What did they eat at lunch? She finds that nearly all the sick children had the school's chicken pasta on Sunday at a class party, and only a few of the children who stayed well did.

Now she has a suspect. She asks the cook how the pasta was prepared, and she takes a sample for the lab. While waiting, she asks that the dish is not served again, so no one else is made ill.

That, in a small way, is an **outbreak investigation**: count the cases, find what they share, test the idea, and act to stop more people getting ill. Public health teams do exactly this for food poisoning, for outbreaks in hospitals and care homes, and for new infectious diseases, and news reports show this work.

It is detective work with numbers. The clues are in the answers to simple questions: who, what, where and when.

?? What is the first thing investigators do when a cluster of illness is reported?
- Close the nearest restaurant.
- *Count the cases and check what they have in common.
- Wait to see if it ends.
- Give everyone a medicine.
>> Counting and describing the cases comes first, because it shapes every idea about the cause.

## 2
An **outbreak** is a greater number of cases of an illness than expected in a place and time. An **outbreak investigation** is the systematic work of finding out what is happening, why, and how to stop it.

The standard steps, used by public health agencies, are:

1. **Check the diagnosis** and **confirm there is an outbreak**, by comparing the number of cases with what is normal ([[incidence-prevalence]]).
2. **Write a case definition**: a clear rule for who counts (illness, place, time, sometimes a lab result).
3. **Find more cases** through doctors, labs and interviews.
4. **Describe** the cases by **time** (an epidemic curve, a bar chart of cases by day of onset), **place** (a map) and **person** (age, sex, job, other features).
5. **Make hypotheses** about the source and the way it spreads.
6. **Test** them by comparing people who fell ill with people who did not.
7. **Collect laboratory and environmental evidence**, such as samples of food or water.
8. **Act to control it**, which should not wait until every question is answered.
9. **Tell people**: the public, doctors and partners.

The question of how an infection moves from person to person is part of [[contagion]], and the investigators compare what they see with how spread should look ([[epidemic-models]]).

**How to think about it.** The expert's picture is a **comparison**. The ill and the well are two groups, and the question is which exposure is more common in the first group. The shape of the epidemic curve shows how the outbreak behaves: a sharp single peak suggests a common source at one time (a meal), while a long series of waves suggests spreading from person to person. Public health teams take part in this work for a community; a person who thinks they are part of an outbreak should contact their health services.

?? What does an epidemic curve show?
- Where people live.
- *The number of new cases over time, often by day of onset.
- How much the cases cost.
- The genes of the germ.
>> It is a chart of cases against time, whose shape hints at the way the infection spreads.

## 3
**Worked example: a church supper.** Sixty people attended a supper. Over the next two days, 24 became ill with vomiting and diarrhoea. Investigators asked everyone which foods they ate. Results:

| Food | Ate it: ill / total | Did not eat it: ill / total |
|---|---|---|
| Potato salad | 22 / 40 | 2 / 20 |
| Chicken | 14 / 30 | 10 / 30 |

**Attack rate** is the number ill divided by the number exposed (or not exposed) in each group.

Potato salad: ate: $22/40 = 0.55$ (55 percent); did not eat: $2/20 = 0.10$ (10 percent).
Chicken: ate: $14/30 \approx 0.47$ (47 percent); did not eat: $10/30 \approx 0.33$ (33 percent).

The **relative risk** is the attack rate in those exposed divided by the attack rate in those not exposed:

Potato salad: $0.55 / 0.10 = 5.5$. People who ate it were 5.5 times as likely to be ill.
Chicken: $0.467 / 0.333 = 1.4$.

The potato salad stands out: a large difference in attack rate and a high relative risk. The chicken has a weak association, and because many people ate both foods, some of it may be a side effect of overlap ([[confounders]]). Notice that 2 of the 20 people who did not eat the salad were ill: they might have had a different cause, eaten a small amount without remembering, or caught it from someone else, which is why the evidence is a pattern and not a certainty. The next step is to take samples of the potato salad and the ill people's stools, and to ask how the salad was made and kept. Counting chance: with small numbers a statistical test is used to check that the difference is unlikely to be due to chance ([[sampling-distribution]]).

?? In a supper, 30 people ate the pasta and 15 became ill; 20 did not eat it and 2 became ill. What is the relative risk for the pasta?
- 0.2
- 1.5
- *5.0
- 7.5
>> The attack rates are 15/30 = 0.5 and 2/20 = 0.1, so the ratio is 0.5 / 0.1 = 5.0.

## 4
**Under the hood (specialist).**

**Study designs.** The retrospective **cohort** design (everyone at an event, known exposed and unexposed) gives attack rates and relative risks. The **case-control** design compares exposure among cases and controls, giving odds ratios; it suits outbreaks in large or poorly defined populations ([[cohort-case-control]]). Choosing controls well matters: poorly chosen controls (for example, those more likely to remember what they ate) bias the answer ([[selection-bias]]). Measurement of association is followed by checking for confounding, such as people who ate one food also eating another.


**Where AI meets it.** The link is real but limited. Software that scans news, social media and reports for early signs of outbreaks (event-based surveillance) uses text classification and [[nlp-tasks]]; the Canadian company BlueDot is reported to have flagged the Wuhan cluster of pneumonia in late December 2019. Google Flu Trends, which estimated influenza from search queries, overestimated flu in later years (Lazer and colleagues, 2014), a warning about data that shifts with media attention ([[drift]], [[selection-bias]]). The loose part is that these tools help to detect and to rank leads, but the investigation still needs people to ask questions, visit kitchens and test hypotheses.

?? Why can a case-control study be useful during an outbreak?
- Because it does not need any controls.
- *Because it works when there is no list of everyone exposed, by comparing cases with a healthy comparison group.
- Because it proves the cause with certainty.
- Because it avoids all bias.
>> Cases and controls can be gathered from a wide population where the whole exposed group is unknown.

## 5
**Open problems.**

- **Data sharing across borders.** Genome sequences and case data are most useful when shared quickly and widely, but legal rules, concerns about privacy, stigma and trade, and the question of who gets credit and benefit can slow it down. How to build trust and agreements that work across countries is unresolved ([[privacy]], [[global-health]]).

**Landmark works.** Snow (1855) on cholera and water in London; Lazer and colleagues (2014) on the failure of Google Flu Trends.

**Still unknown.** How fast outbreaks can be detected before they spread widely, and how to share data across countries in ways that people trust.

?? What did the analysis of Google Flu Trends (Lazer and colleagues, 2014) show?
- That search data can never be used.
- *That an estimate built from search queries drifted and overestimated flu, because the data and the search system changed.
- That flu is not seasonal.
- That the model was perfect.
>> It illustrated how data-driven estimates can fail when the underlying data source and behaviour change.

