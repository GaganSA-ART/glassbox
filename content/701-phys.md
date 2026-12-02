@@ units-si
say: Physics uses an agreed set of units, such as metres, kilograms and seconds, so that a number measured in one place means the same thing everywhere.
mixup: A number on its own is not a measurement. "5" means nothing until you say 5 what, and two numbers can only be added or compared when they are in the same unit.
real: On 23 September 1999 NASA's Mars Climate Orbiter was lost as it arrived at Mars. Software supplied by a contractor reported the thrust of the small engine firings in pound-force seconds, while the navigation team expected newton-seconds. The two differ by a factor of about 4.45, so the spacecraft's path was slightly wrong at every correction and it passed far too close to the planet.

## 1
Imagine two friends who each build a shelf from the same drawing. One reads "30" as thirty finger-widths, the other as thirty hand-spans. The shelves do not match, and neither friend is wrong. They simply never agreed on what to count.

Long ago, every town had its own foot, its own pound and its own pint. Trading across towns meant constant arguing and sometimes cheating. The fix was to agree on one shared set of measures that everybody uses.

Science did exactly that. Scientists everywhere measure length in **metres**, mass in **kilograms** and time in **seconds**, so a result from one lab can be checked in another, and a rocket built in one country can be launched from another. The shared set is called the **SI system**, from the French Système International.

?? Why do scientists in every country use the same units?
- So that physics is harder to copy.
- *So that a number measured in one place means exactly the same in another.
- Because metres are the best possible unit.
- Because old units cannot measure small things.
>> Agreed units let anyone compare, repeat and combine measurements without translation.

## 2
**SI** is the international system of units, used in science almost everywhere and in daily life in most countries. It has seven **base units**, from which every other unit is built.

| Quantity | Unit | Symbol |
|---|---|---|
| Length | metre | m |
| Mass | kilogram | kg |
| Time | second | s |
| Electric current | ampere | A |
| Temperature | kelvin | K |
| Amount of substance | mole | mol |
| Brightness of light | candela | cd |

**Derived units** are combinations of the base ones. A newton (N) is a kg m/s², a unit of force. A joule (J) is a N m, a unit of energy. A watt (W) is a joule per second.

**Prefixes** change the size by powers of ten: kilo (1,000), milli (one thousandth), micro (one millionth), mega (one million). This is why a kilometre is easy to turn into metres, while miles to feet is not.

**Why it matters today.** Every lab, factory and satellite team works in SI, and mixing units has caused real engineering mistakes ([[numerical-methods]] cannot rescue a wrong unit).

**What it is not.** SI is not the only way to measure, just the agreed one. Pounds, inches and degrees Fahrenheit are still used in some countries, which is where the trouble starts.

**How to think about it.** A physical quantity is a number times a unit: $v = 25\ \text{m/s}$. The unit is part of the answer. Carry the units through every step of a calculation, as you would carry a label on a parcel. This habit is the seed of [[dimensional-analysis]], and it makes [[orders-of-magnitude]] estimates and [[speed-velocity]] calculations much safer.

?? Which of these is a base unit in SI?
- The newton.
- The joule.
- *The kilogram.
- The watt.
>> The kilogram is one of the seven base units; the others listed are derived from base units.

## 3
**Converting by hand.** Convert a car's 90 km/h into metres per second.

1. Write the units as fractions: $90\ \frac{\text{km}}{\text{h}}$.
2. Replace km by 1,000 m and 1 h by 3,600 s:

$$90 \times \frac{1000\ \text{m}}{3600\ \text{s}} = \frac{90000}{3600}\ \text{m/s} = 25\ \text{m/s}$$

The quick rule: divide km/h by 3.6 to get m/s.

**Checking the Mars Climate Orbiter mistake.** The two teams used these:

| Unit | In newton-seconds |
|---|---|
| 1 N s | 1 |
| 1 lbf s | about 4.448 |

So a firing that the software reported as "10" meant 44.5 N s of impulse, but the navigators read it as 10 N s. The path error was a factor of 4.45 on every correction.

**Prefix practice.** A hard disk with 2 TB (terabytes) holds $2 \times 10^{12}$ bytes. A hair is about 70 micrometres wide: $70 \times 10^{-6}\ \text{m} = 7 \times 10^{-5}\ \text{m}$.

**Rule of thumb for calculations.** Convert everything to base SI units first, calculate, then convert the answer back to whatever unit is convenient.

?? A runner covers 100 m in 10 s. A cyclist goes 36 km/h. Who is faster?
- The runner, at 10 m/s against 36.
- *They are equal: 36 km/h is 10 m/s.
- The cyclist, because 36 is bigger than 10.
- It cannot be compared.
>> 36 km/h divided by 3.6 is 10 m/s, the same as 100 m in 10 s.

## 4
**Under the hood (specialist).** SI units are defined by fixing the values of physical constants, a change that took effect on 20 May 2019. Before that, the kilogram was the mass of a metal cylinder kept near Paris, which slowly drifted against its copies. Now:

- the **second** is 9,192,631,770 cycles of the radiation from a transition in caesium-133 atoms;
- the **metre** is the distance light travels in 1/299,792,458 of a second, because the speed of light is fixed at $c = 299\,792\,458\ \text{m/s}$;
- the **kilogram** is set by fixing Planck's constant at $h = 6.626\,070\,15 \times 10^{-34}\ \text{J s}$, which is realised in practice with a Kibble balance, a device that compares mechanical power with electrical power.

The old idea that units come from objects has become the idea that units come from nature.

**Measuring.** Metrology institutes such as the BIPM, NIST and the UK's NPL compare atomic clocks and standards worldwide. Clocks combine into International Atomic Time. Every measurement carries an uncertainty, and good practice is to state it ([[measurement-error]]).

**Natural units.** Theorists often set $c = \hbar = 1$, so that mass, energy and inverse length share one unit. This is a convenience, not a different physics.

**Known limits and quirks.**

- Angles are treated as dimensionless, so radians and plain numbers can be confused.
- Some units depend on convention, such as the mole before 2019.
- Temperature in kelvin has a true zero; Celsius does not.

**Where AI meets it.** Machine-learning models usually see only bare numbers, so the units are lost unless someone records them. Feature scaling ([[feature-scaling]], [[normalisation]]) removes the effect of units on training, but it also hides mistakes: a column in feet and a column in metres look the same after scaling. The analogy with physics is loose; the practical lesson is to store units next to the data and check them in a pipeline, just as the orbiter's software should have.

?? Why did the 2019 SI change fix the kilogram to Planck's constant?
- Because the old cylinder was too light.
- *So that the unit comes from a constant of nature that can be realised anywhere, not from one object that can drift.
- Because Planck's constant is a whole number.
- To make the kilogram equal to a pound.
>> A constant of nature does not change, while a physical object can gain or lose atoms.

## 5
**Open problems in the field.**

- **A new second.** Optical atomic clocks, using atoms such as strontium or ytterbium, tick faster and more steadily than caesium clocks. The international community has been working towards redefining the second, and the main debate is which clock or combination should define it.
- **Do constants vary?** If a constant like the fine-structure constant changed slowly over cosmic time, fixing units to constants would need care. Observations so far find no variation, but the limits are still being tightened.
- **Practical realisation.** Making a kilogram from the constants still needs a few national laboratories with Kibble balances or silicon spheres, so spreading that ability widely is hard.

**Landmark works.** The 1875 Metre Convention created the international body for weights and measures, and the 2019 redefinition rested on careful measurements of the Planck constant with Kibble balances and silicon spheres by several national laboratories. The Mars Climate Orbiter report (NASA, 1999) is a standard case study in how a unit mismatch gets through a system that checks the parts but not the interfaces.

**In its meeting with AI.** Software that does calculations with physical quantities increasingly carries units in the type system, as in libraries such as `pint` for Python. Whether language models, which generate formulas and code, reliably track units is an open question: they often write a plausible formula and drop the units. Checking units is a cheap test that could catch many of their errors ([[dimensional-analysis]]).

Open: how best to attach units and uncertainty to data used for training, so that errors of the orbiter kind are caught by machines rather than by luck.

?? What was the cause of the Mars Climate Orbiter loss?
- A rocket engine failed to fire.
- *Two teams used different units for the same quantity, pound-force seconds and newton-seconds.
- Mars's gravity was measured wrongly.
- The metre was redefined during the mission.
>> The mismatch left every trajectory correction wrong by a factor of about 4.45.

@@ scalars-vectors
say: Some quantities, like mass, have only a size, while others, like velocity, also have a direction.
mixup: A vector is not just a big number. Two vectors with the same size but different directions are different, and adding them is not the same as adding their sizes.
real: In the 1880s Josiah Willard Gibbs at Yale and Oliver Heaviside in England each shaped the modern vector notation, because the older quaternion methods used for Maxwell's equations of electricity and magnetism were awkward for working physicists. Their dot and cross products are what students still learn today.

## 1
Suppose you push a shopping trolley. It matters how hard you push, but it also matters which way. Push forwards and it rolls forwards. Push sideways and it slides sideways. The same strength, a different result.

Now think about your age or the temperature in the room. You can say them with just a number. "Ten years" and "20 degrees" do not point anywhere.

Physics sorts quantities into these two kinds. A **scalar** has a size only: mass, time, temperature, energy. A **vector** has a size and a direction: a push, a velocity, a pull of gravity. We draw a vector as an arrow. The arrow's length is its size, and the way it points is its direction.

?? Which of these needs a direction to be fully described?
- The time a journey takes.
- The mass of a bag.
- *The push you give a door.
- The temperature of a drink.
>> A push is a force, and a force has both a size and a direction.

## 2
A **scalar** is a quantity described by one number and a unit. A **vector** is described by a size (its **magnitude**) and a direction. In two dimensions you can give it as two numbers, such as "3 m to the east and 4 m to the north".

| Scalars | Vectors |
|---|---|
| mass, time, temperature | displacement, velocity, acceleration |
| distance, speed, energy | force, momentum, electric field |

**Adding vectors.** Place the arrows head to tail. The single arrow from the first tail to the last head is the **resultant**. Two pushes of 3 N and 4 N at a right angle do not make 7 N. They make 5 N, as the picture is a right-angled triangle.

**Resolving a vector** means splitting it into parts along chosen directions, usually horizontal and vertical. This is the most useful trick in mechanics, because the parts can be treated separately.

**Why it matters today.** Forces, velocities and fields in physics, games and navigation are all handled as vectors. This idea is the physical use of the maths [[vector]]. Without it you cannot say the difference between speed and velocity ([[speed-velocity]]), or describe how a ball flies ([[projectiles]]) or how something moves in a circle ([[circular-motion]]).

**How to think about it.** Ask of every quantity: "does the direction matter?" If so, it is a vector, and you must combine it by the arrow rules, not by plain arithmetic.

?? Two forces of 3 N and 4 N act at right angles. What is the size of the combined force?
- 7 N
- 1 N
- *5 N
- 12 N
>> The resultant is the long side of a right-angled triangle, and $\sqrt{3^2+4^2}=5$.

## 3
**Worked example: crossing a river.** A boat points straight across a river and moves at 3 m/s relative to the water. The river flows downstream at 4 m/s. Where does the boat go?

Step 1. Draw the two velocity vectors at right angles: 3 m/s across and 4 m/s along.

Step 2. Add them. The size of the resultant:

$$v = \sqrt{3^2 + 4^2} = \sqrt{25} = 5\ \text{m/s}$$

Step 3. Find the direction. The angle from straight across:

$$\tan\theta = \frac{4}{3} \quad\Rightarrow\quad \theta \approx 53^\circ$$

So the boat travels at 5 m/s, 53 degrees downstream from straight across. If the river is 60 m wide, the crossing takes $60/3 = 20$ s, and the boat drifts $4 \times 20 = 80$ m downstream.

**Resolving a slope.** A box of weight 100 N on a ramp of 30 degrees: the part of the weight along the ramp is $100 \sin 30^\circ = 50$ N, and the part pressing into the ramp is $100 \cos 30^\circ \approx 86.6$ N.

**Components in a table.**

| Vector | Right | Up |
|---|---|---|
| A | 3 | 1 |
| B | 2 | 4 |
| A + B | 5 | 5 |

Add the right parts together, and the up parts together. The size of A + B is $\sqrt{50} \approx 7.1$.

?? In the river example, how long does the crossing take if the boat points straight across and the river is 60 m wide?
- 15 s
- *20 s
- 12 s
- 60 s
>> Only the across part of the velocity, 3 m/s, moves the boat over the width, so $60/3=20$ s.

## 4
**Under the hood (specialist).** A vector in $n$ dimensions is a list of $n$ numbers that transforms in a definite way when you rotate the axes. That rule is the real definition: a physical vector does not change when you rotate your coordinates, only its numbers do.

Key operations:

- **Dot product**: $\mathbf{a}\cdot\mathbf{b} = |\mathbf{a}||\mathbf{b}|\cos\theta = a_x b_x + a_y b_y + a_z b_z$. It gives a scalar. Work is $W = \mathbf{F}\cdot\mathbf{d}$.
- **Cross product**: $\mathbf{a}\times\mathbf{b}$ has magnitude $|\mathbf{a}||\mathbf{b}|\sin\theta$ and points at right angles to both. Torque is $\boldsymbol{\tau} = \mathbf{r}\times\mathbf{F}$, and the magnetic force on a charge is $q\,\mathbf{v}\times\mathbf{B}$.

**Beyond vectors.** Some quantities need more than a direction. Stress in a steel beam is a **tensor**: for each way of cutting the beam, it gives a different force direction. Pseudovectors such as angular momentum flip differently under reflection. Fields assign a vector to every point in space, as with wind on a weather map.

**Known limits.** Position is a vector only in a flat space with a chosen origin. On a curved surface, such as the Earth or in general relativity, you cannot add arrows from different places naively, and the theory needs more care ([[general-relativity]]).

**Where AI meets it.** The maths of [[vector]], [[similarity]] and [[embedding]] in AI is the same linear algebra. A dot product between two embeddings is computed exactly like a dot product between two forces. The analogy is partial: an embedding's directions have no physical meaning in metres, and the "angle" between two embeddings measures similarity of meaning, not geometry. A closer link is in physics-aware models for robots and simulation, which must respect how vectors rotate (known as equivariance), so that rotating the input rotates the output the same way. Without that, a network has to relearn the same physics at every orientation.

?? What is the main property that makes something a physical vector?
- It is written as a list of numbers.
- *Its numbers change in a fixed way when you rotate the axes, so the arrow itself does not change.
- It is bigger than one.
- It is always measured in metres.
>> A physical vector is the same arrow whichever axes are used; only its components depend on the axes.

## 5
**Open problems in the field.**

- **Which quantities are real arrows?** In relativity, space and time mix, so the useful objects are four-vectors and tensors, and the three-dimensional vector is only a view of them for slow speeds.
- **Geometry of vector notation.** Geometric algebra, promoted by David Hestenes from the 1960s, argues that one product unifying dot and cross products would be cleaner to teach and compute with. It is used in some graphics and robotics work, but it has not replaced standard notation, and opinions differ on whether it should.

**Landmark works.** Gibbs and Heaviside (1880s) created the standard vector notation. Weiler and Cesa (2019) and Cohen and Welling (2016) developed networks that build in the symmetries of space, so that rotating an input rotates the features in a predictable way. Brandstetter and colleagues (2022) showed that making networks respect the geometry of physical quantities improved their predictions on molecule and physics tasks.

**In its meeting with AI.** Equivariant networks help in molecules, protein structures and robot arms, where the physics does not care how you tilted your head. The open question is the price: building in symmetry can make a network slower, and whether large, unconstrained models will simply learn the symmetries from data, as they seem to do for some tasks, or whether built-in structure will keep winning, is still debated.

Open: the best way to give neural networks a sense of direction that is both fast and exact.

?? Why do physics-aware neural networks try to be "equivariant" to rotation?
- To make them run on slower chips.
- *So that rotating the input rotates the output in the same way, without having to relearn the physics at every angle.
- To remove vectors from the data.
- Because rotation is the only symmetry in physics.
>> Physics does not depend on orientation, so a network that respects this wastes no effort learning it again.

@@ dimensional-analysis
say: Checking the units on both sides of an equation catches mistakes and can even hint at the form of a law.
mixup: Matching units does not prove a formula right. It can only prove a formula wrong, and it cannot tell you the pure numbers such as 2 or pi in front.
real: The British physicist G. I. Taylor used dimensional analysis on published photographs of the first atomic explosion, the Trinity test of July 1945. From the size of the fireball at each moment, and without any secret data, he worked out the energy released at about 17 kilotons of TNT. The official figure, released later, was about 20 kilotons.

## 1
Suppose a friend says, "The cake needs 200 grams of flour for every 3 minutes." You frown. Grams measure how much, and minutes measure how long. You cannot match one to the other.

You just did dimensional analysis in your head. Each quantity has a kind: lengths, masses, times. A true equation always matches kind to kind. "A length equals a time" is nonsense, however good it looks.

This gives you a quick detective tool. Look at both sides of an equation. If one side is a length and the other is a time, something is wrong, and you have found the mistake without redoing the calculation. It can even work in the other direction. If you know which quantities matter, the kinds can only fit together in certain ways, and that can hint at the form of the law.

?? An answer comes out as "5 seconds" when you were asked for a distance. What does that tell you?
- The answer is probably right.
- *Something went wrong, since a time cannot equal a distance.
- The seconds should be changed to metres.
- Nothing, because numbers are numbers.
>> Both sides of a true equation must be the same kind of quantity.

## 2
**Dimensions** are the kinds of quantity. The basic ones are length **L**, mass **M** and time **T**. Others are built from them. Written in square brackets:

| Quantity | Dimensions |
|---|---|
| speed | [L T⁻¹] |
| acceleration | [L T⁻²] |
| force | [M L T⁻²] |
| energy | [M L² T⁻²] |

**The rule.** In any correct equation, every term has the same dimensions. You may only add or compare quantities of the same dimension. Pure numbers (like 2, $\pi$, or an angle in radians) have no dimensions.

**What it gives you.**

- A fast **check** for mistakes in a derivation or a formula you half remember.
- A way to **guess the form** of a law when you know which quantities are involved.
- A way to **compare** a model and the real thing through dimensionless numbers.

**What it is not.** It does not give numerical constants, and it cannot tell you whether a formula is physically right, only whether it is consistent.

**Why it matters.** Engineers and students use unit checks to catch errors, and scale models of ships and planes rely on matching dimensionless numbers. It builds on agreed units ([[units-si]]), and it is the fastest sanity check beside [[orders-of-magnitude]].

**How to think about it.** Treat units as algebra. Multiply, divide and cancel them like numbers, and see what is left.

?? Which of these could be a correct formula for the distance $s$ after time $t$ at constant acceleration $a$ from rest?
- $s = a t$
- *$s = \tfrac12 a t^2$
- $s = a / t$
- $s = a + t$
>> Only $a t^2$ has the dimensions of length: $[L T^{-2}][T^2] = [L]$.

## 3
**Guessing a law: the swing of a pendulum.** A pendulum's period $T$ (time of one swing) might depend on its length $l$, its mass $m$, and gravity $g$. Try $T = k\, l^a m^b g^c$ where $k$ is a pure number.

Dimensions: $[T] = [L]^a [M]^b [L T^{-2}]^c$.

| Dimension | Left side | Right side |
|---|---|---|
| M | 0 | $b$ |
| L | 0 | $a + c$ |
| T | 1 | $-2c$ |

So $b = 0$ (mass does not matter), $c = -\tfrac12$, and $a = \tfrac12$. Therefore

$$T = k\sqrt{\frac{l}{g}}$$

The method cannot find $k$. Experiment or full theory gives $k = 2\pi$ for small swings. Check: with $l = 1\ \text{m}$ and $g = 9.8\ \text{m/s}^2$, $T = 2\pi\sqrt{1/9.8} \approx 2.0\ \text{s}$, close to what a one-metre pendulum does.

**Catching an error.** A student writes the kinetic energy as $E = mv$. Dimensions: $[M][L T^{-1}]$, not $[M L^2 T^{-2}]$. So it is wrong. The right form $\tfrac12 m v^2$ matches.

**Dimensionless numbers.** The **Reynolds number** $Re = \rho v L / \mu$ combines density, speed, size and viscosity of a fluid into a pure number. Two flows with the same $Re$ behave the same, which is why a small model in a water tank can stand in for a ship.

?? In the pendulum example, why did mass drop out?
- Because the pendulum is very light.
- *Mass is the only quantity with mass in its dimensions, and the period has none, so it cannot appear.
- Because gravity cancels it.
- Because $k$ equals zero.
>> The exponent of M had to be 0 for the dimensions to match.

## 4
**Under the hood (specialist).** The formal result is the **Buckingham pi theorem** (1914). If a problem has $n$ variables and they involve $k$ independent base dimensions, the problem can be rewritten using $n - k$ dimensionless groups $\Pi_1, \Pi_2, \dots$, and the law becomes $f(\Pi_1, \dots) = 0$. This cuts the number of things to vary in an experiment.

**Method.**

1. List the variables that matter, with their dimensions.
2. Choose $k$ of them as a repeating set.
3. Build the dimensionless products.
4. Fit the shape of $f$ from experiments or theory.

**Example: Taylor and the blast.** Suppose the radius $R$ of a blast depends on energy $E$, time $t$ and air density $\rho$. Matching dimensions gives

$$R = k\left(\frac{E t^2}{\rho}\right)^{1/5}$$

so plotting $\log R$ against $\log t$ should give a line of slope $2/5$. Taylor found exactly that in the photographs, then solved for $E$ with $k$ near 1.

**Familiar dimensionless numbers.**

| Number | Compares | Used for |
|---|---|---|
| Reynolds | inertia to viscosity | fluid flow, scale models |
| Mach | speed to speed of sound | aircraft |
| Froude | speed to wave speed | ships |

**Limits.** The method fails if you miss a relevant variable or include an irrelevant one. It cannot give you $k$, and it tells you nothing about functions of dimensionless numbers, such as when a flow turns from smooth to turbulent. Where there is more than one length, such as a plane's wingspan and its thickness, there are extra dimensionless ratios.

**Where AI meets it.** Machine-learning models of physical systems use the same idea in two ways. First, inputs are often made dimensionless before training, which lets one model cover a whole family of situations, as with fluid flow at many scales. Second, some research builds the pi theorem into the model so that its outputs obey unit rules by design. Using dimension-matching to search for formulas is also a part of symbolic regression, which tries to rediscover laws from data ([[regression]]). The match is real but narrow: it constrains a formula, it does not replace training ([[feature-scaling]]).

?? How many dimensionless groups arise for a problem with 6 variables and 3 base dimensions?
- 9
- 6
- *3
- 18
>> The pi theorem gives $n - k = 6 - 3 = 3$ groups.

## 5
**Open problems in the field.**

- **Which variables matter?** The method is only as good as the list. Choosing it is still a skill, and a wrong list gives a confident wrong answer.
- **Incomplete similarity.** In turbulence, some dimensionless numbers go to extreme values, and the simple scaling laws are corrected by slow-changing exponents. Barenblatt's book on scaling (1996) treats these cases and argues that many apparent scaling laws are really of this kind, a view that is not universal.
- **Scale models.** Matching all dimensionless numbers at once is often impossible, because Reynolds and Froude numbers demand different speeds. Engineers must choose which one to match.

**Landmark works.** Buckingham (1914) stated the pi theorem. G. I. Taylor (1950) published two papers on the blast from a large explosion, the first showing the scaling argument and the second comparing it with the Trinity photographs. His energy estimate, about 17 kilotons, was close to the official figure of about 20 kilotons.

**In its meeting with AI.** Udrescu and Tegmark (2020) built the AI Feynman method, which uses dimensional analysis and symmetry to help rediscover physical formulas from tables of numbers ([[regression]]). Other groups have trained networks to find useful dimensionless combinations from data, though I will not name specific papers I am unsure of. Whether such systems can find new laws, rather than rediscovering textbook ones, is still open.

Open: how to automatically choose the right variables, and how to combine dimensional rules with the flexibility of large models.

?? What does the Buckingham pi theorem say?
- Every physical law contains the number $\pi$.
- *A law with $n$ variables and $k$ base dimensions can be rewritten using $n-k$ dimensionless groups.
- Units can always be ignored.
- All formulas are dimensionally wrong.
>> The theorem reduces the number of variables you have to explore.

@@ orders-of-magnitude
say: Estimating a quantity to the nearest power of ten is often enough to tell whether an answer is sensible.
mixup: A rough guess is not a lazy guess. A good estimate is built from known facts and its error is understood, and being within a factor of ten is often all a decision needs.
real: At the Trinity test on 16 July 1945, Enrico Fermi stood about ten miles from the blast and dropped small pieces of paper as the shock wave arrived. From how far the blast pushed them, a couple of metres, he estimated the explosion at about ten kilotons of TNT within seconds, while the instruments took weeks to analyse. The measured value was about twenty kilotons: a factor of two off, and the right order of magnitude.

## 1
How many times does your heart beat in a whole life? You do not need a calculator to get close. About once a second, so about 100,000 times a day. There are about 365 days in a year, which is roughly 400, and a long life is about 80 years. A hundred thousand times four hundred is forty million a year. Times eighty is a few billion.

You did not get the exact number. You got "a few billion", and that is useful: it tells you it is not a million and it is not a trillion.

That is thinking in **orders of magnitude**. Instead of caring about every digit, you ask: is the answer about 10, about 100, about 1,000? Each step up is ten times bigger. It gives you a feel for sizes, from a grain of sand to a galaxy, and a quick alarm if something is badly wrong.

?? Why is "a few billion heartbeats" a useful answer even though it is not exact?
- Because exact answers are impossible in science.
- *It tells you the right size of the number, so you can spot an answer that is wildly wrong.
- Because billions is always the right answer.
- Because hearts beat randomly.
>> The order of magnitude shows what range is sensible, and that is often all you need to check a result.

## 2
The **order of magnitude** of a number is roughly its power of ten. 3,000 is of order $10^3$; 70 million is of order $10^7$ or $10^8$, depending on how you round. Two numbers "differ by an order of magnitude" if one is about ten times the other.

**Scientific notation** writes numbers as a part times a power of ten: $6.4 \times 10^6\ \text{m}$ for the radius of the Earth. It makes huge and tiny numbers readable. The exponent does most of the work, and this is the everyday form of the logarithm ([[exp-log]]).

**Estimation** (a Fermi problem) breaks a question into pieces you can guess, then multiplies them. Errors tend to cancel: some guesses are too high, others too low.

**Why it matters today.** Scientists and engineers use quick estimates to check a result before trusting it, and the same habit helps in everyday sums, such as whether a bill is plausible. It depends on agreed units ([[units-si]]), and works with [[dimensional-analysis]] as the two cheapest sanity checks in physics.

**What it is not.** It is not a precise answer, and it is not guessing blindly. A good estimate lists its assumptions, so anyone can improve it.

**How to think about it.** Count digits, not decimals. Ask: "Is it closer to 10, 100 or 1,000?" Keep one question in mind: "how wrong could I be, and does it change the decision?"

?? Roughly how many seconds are in a year?
- 3,000
- 3 million
- *About 30 million ($3 \times 10^7$)
- 3 trillion
>> $365 \times 24 \times 3600 \approx 3.15 \times 10^7$.

## 3
**A worked estimate: how many breaths do you take in a day?**

| Step | Guess | Value |
|---|---|---|
| Breaths per minute at rest | about 15 | 15 |
| Minutes per hour | 60 | 60 |
| Hours per day | 24 | 24 |

$$15 \times 60 \times 24 = 21{,}600 \approx 2 \times 10^4$$

So about twenty thousand. Real counts vary from 15,000 to 25,000, so the estimate is within the real range.

**A harder one: how much does the air in a classroom weigh?**

1. Room: 10 m by 8 m by 3 m is about 240 m³, so order $10^2$ m³.
2. Air density is about 1.2 kg per m³.
3. Mass: $240 \times 1.2 \approx 290$ kg.

That is the weight of a few adults. Most people guess grams, so this is a good check on intuition.

**Rounding to the power of ten.** A useful trick: to estimate $3.1 \times 10^{4} \times 7.9 \times 10^{-2}$, round to $3 \times 10^4 \times 8 \times 10^{-2} = 24 \times 10^2 = 2400$. A calculator gives about 2,449. If your answer came out as 24,000, the order of magnitude would have caught the slip.

**Sanity check for a calculation.** If a car's speed comes out as $4 \times 10^8\ \text{m/s}$, you know something is wrong: that is faster than light.

?? A student says a person's mass is 7 × 10³ kg. What does an order-of-magnitude check say?
- It is fine, since people vary.
- *It is far too big: a person is about 10² kg, so the answer is about 100 times too large.
- It is too small.
- You cannot check without a scale.
>> Ordinary adults weigh around 70 kg, of order $10^2$ kg.

## 4
**Under the hood (specialist).** Estimating works on a logarithmic scale. If $x = a \times 10^n$, then $\log_{10} x = n + \log_{10} a$. Rounding the log to the nearest integer gives the order of magnitude. Multiplication of quantities adds their logs, so independent errors add in the log, and tend to behave like a random walk. If you multiply $k$ guesses, each wrong by a typical factor of 2, the total error is around $2^{\sqrt{k}}$, not $2^k$, when the mistakes are independent. That is why long chains of rough numbers can still land well.

**Known limits.**

- Errors are not always independent. A shared wrong assumption pushes every term the same way.
- Dominant terms hide: if one factor is uncertain by a factor of 100, the others do not matter.
- Sums are different from products. Adding a small number to a big one changes nothing, and estimates should ignore it.

**Useful anchors worth memorising.**

| Quantity | Approximate value |
|---|---|
| Earth radius | $6 \times 10^6$ m |
| Earth mass | $6 \times 10^{24}$ kg |
| Seconds in a year | $3 \times 10^7$ s |
| Speed of light | $3 \times 10^8$ m/s |
| People alive | $8 \times 10^9$ |
| Atoms in a gram of carbon | $5 \times 10^{22}$ |

**Where AI meets it.** Engineers estimate the cost of training a model the same way. A common rule is that training a [[transformer]] takes about $6ND$ floating-point operations, where $N$ is the number of parameters and $D$ the number of training tokens ([[flops]], [[scaling]]). For a model with $10^{10}$ parameters trained on $10^{12}$ tokens: $6 \times 10^{22}$ operations. On a chip doing $10^{14}$ operations per second, that is $6 \times 10^8$ chip-seconds, about 19 chip-years, so a thousand chips take a week or so. The rule is itself an approximation, but it tells you at once whether a plan needs ten chips or ten thousand. Memory estimates work the same way: 7 billion parameters at 2 bytes is about 14 GB.

?? A model has $10^{9}$ parameters and is trained on $10^{11}$ tokens. About how many operations does $6ND$ give?
- $6 \times 10^{9}$
- $6 \times 10^{11}$
- *$6 \times 10^{20}$
- $6 \times 10^{99}$
>> $6 \times 10^{9} \times 10^{11} = 6 \times 10^{20}$.

## 5
**Open problems in the field.**

- **Why estimation works.** People are surprisingly good at Fermi problems, but how errors cancel in practice depends on the question. Studies of "wisdom of crowds" estimation, going back to Francis Galton's 1907 note on the weights of oxen at a country fair, show that the average of many rough guesses is often close, yet the effect fails when guesses are correlated.
- **Scale in the natural world.** Why do so many natural quantities follow power laws across orders of magnitude, such as animal metabolism against body mass? Kleiber's law, found in the 1930s, says metabolic rate grows roughly as mass to the power $3/4$. West, Brown and Enquist (1997) proposed a theory from branching networks, and it remains debated whether the exponent is truly universal.

**In its meeting with AI.** Kaplan and colleagues (2020) found that language-model loss falls as a straight line on log-log paper as model size, data and compute grow over many orders of magnitude, and Hoffmann and colleagues (2022) refined how to split a compute budget between parameters and data. These results turned the physicist's habit into planning: fit a line on small runs and extrapolate by factors of ten ([[scaling]], [[learning-curves]]). Whether the lines continue, bend or hit a wall at the next several orders of magnitude is a live debate.

A separate question is whether language models can estimate well. They often produce confident numbers that are off by orders of magnitude, so a check against known anchors remains a human job.

Open: how long the straight lines of scaling will last, and whether a model can learn the habit of checking its own numbers.

?? What did Kaplan and colleagues (2020) find about language-model loss?
- It stays constant as models grow.
- *It falls roughly as a straight line on log-log axes as size, data and compute grow.
- It drops to zero after $10^6$ parameters.
- It only depends on the programming language.
>> Power-law behaviour over many orders of magnitude lets small experiments predict large ones.

@@ graphs-in-science
say: Plotting results and fitting a line or curve shows the pattern in measurements and how well a theory matches them.
mixup: The best-fit line is not the line that joins the dots, and a good fit does not prove a theory. Real measurements scatter, and the fit is the simplest curve that goes through the scatter, not through every point.
real: In 1929 Edwin Hubble published a graph of the distance of nearby galaxies against the speed at which they were moving away, based on about two dozen galaxies. The points were scattered but rose along a line, which suggested that the further a galaxy is, the faster it recedes. His slope was far too steep, about 500 km/s per megaparsec, because his distances were off, but the pattern became the best-known early evidence for the expanding universe, two years after Georges Lemaître had derived a similar relation.

## 1
Imagine a table that lists the height of a plant every day for a month. It is a long list of numbers, and it is hard to see what is going on. Now draw it. Put the days along the bottom and the height up the side, and mark each reading with a dot. You see at once that the plant grows steadily, then slows, and that one dot sits far from the others, perhaps a measuring slip.

A picture lets your eye do what the numbers cannot: spot a trend, a jump, a pattern and an odd one out.

Scientists go one step further. They draw a smooth line or curve through the dots, called a **fit**. The line is not the data. It is a summary, a guess at the rule behind the data. If the same rule fits many experiments, you may have found a law.

?? What does a graph show that a table of numbers hides?
- The exact digits.
- *The overall pattern, trends and odd points at a glance.
- The name of the scientist.
- Nothing, since tables are always better.
>> The eye is very good at seeing shapes, which makes patterns and outliers stand out.

## 2
A **graph** shows how one measured quantity changes as another is varied. By convention the quantity you choose or control goes on the horizontal axis (the **independent variable**), and the quantity you measure goes on the vertical axis (the **dependent variable**).

A good scientific graph has:

- labelled axes with units ([[units-si]]),
- a sensible scale that fills the page,
- points marked clearly, with **error bars** showing the uncertainty ([[measurement-error]]),
- a **line of best fit** or curve, which does not need to touch every point.

**What the fit tells you.** For a straight line, $y = mx + c$: the slope $m$ is how fast $y$ changes per unit of $x$, and the intercept $c$ is the value where the line crosses the axis ([[line]]). The scatter of points around the line shows how well the theory and the data agree.

**What it is not.** A graph is not proof. A fit can look good by chance, or because the wrong theory happens to have a similar shape.

**Why it matters today.** Almost every experiment ends in a plot with a fitted line or curve, from school labs to particle detectors. Motion graphs ([[motion-graphs]]) are the first kind most people meet.

**How to think about it.** A fit is a compression: hundreds of data points squeezed into two numbers, the slope and intercept, plus a verdict on how well they describe the data. Ask whether the straight line is a good summary, and what the leftovers tell you.

?? What do error bars on a graph show?
- The mistakes the student made.
- *How uncertain each measurement is.
- The slope of the line.
- Where the graph begins.
>> They show the range within which the true value probably lies.

## 3
**Turning a curve into a line.** A pendulum's period $T$ depends on its length $l$ as $T = 2\pi\sqrt{l/g}$. Squaring gives $T^2 = (4\pi^2/g)\, l$, a straight line through the origin in the variables $T^2$ and $l$. Plot those, and the slope gives $g$.

| Length $l$ (m) | Period $T$ (s) | $T^2$ (s²) |
|---|---|---|
| 0.25 | 1.00 | 1.00 |
| 0.50 | 1.42 | 2.02 |
| 0.75 | 1.74 | 3.03 |
| 1.00 | 2.01 | 4.04 |

**The slope.** From the first point to the last: $(4.04 - 1.00)/(1.00 - 0.25) = 3.04/0.75 \approx 4.05\ \text{s}^2/\text{m}$.

**Solve for g.** $g = 4\pi^2/\text{slope} = 39.48/4.05 \approx 9.7\ \text{m/s}^2$. The accepted value is about 9.81, so the experiment agrees within a percent or two.

**Why plot $T^2$ and not $T$?** Because the eye can judge a straight line far better than a curve. If the points curve away from the line, something is wrong with the theory or the measurements.

**Checking the fit with residuals.** A **residual** is data minus the fit. Plot the residuals: a good fit leaves a random cloud around zero. A curved or sloping pattern in the residuals means the model is missing something.

?? Why do scientists often plot $T^2$ against $l$ rather than $T$ against $l$?
- Because squares are bigger.
- *Because the relationship becomes a straight line, which is easier to judge and to read a slope from.
- Because $T$ cannot be plotted.
- Because it removes all errors.
>> A straight line makes any departure from the theory easy to see.

## 4
**Under the hood (specialist).** The standard way to fit a line is **least squares**, published by Legendre in 1805, with Gauss claiming earlier use. Choose $m$ and $c$ to minimise the sum of squared residuals:

$$S = \sum_i \left(y_i - m x_i - c\right)^2$$

For a line the answer has a closed form. In matrix form, $\hat{\beta} = (X^\top X)^{-1} X^\top y$. With errors on each point, use **weighted least squares**, minimising

$$\chi^2 = \sum_i \frac{(y_i - f(x_i))^2}{\sigma_i^2}$$

A good fit has $\chi^2$ about equal to the number of points minus the number of fitted parameters. Much larger means the model is wrong or the errors are underestimated; much smaller means the errors are overestimated.

```python
import numpy as np
x = np.array([0.25, 0.50, 0.75, 1.00])
y = np.array([1.00, 2.02, 3.03, 4.04])      # T squared
m, c = np.polyfit(x, y, 1)                   # least-squares line
g = 4 * np.pi**2 / m
print(m, c, g)
```

**Pitfalls.**

- **Anscombe's quartet** (1973): four datasets with the same slope, intercept and correlation but completely different shapes. Always plot first.
- **Outliers** pull a least-squares line hard, since big errors count squared. Resistant fitting methods reduce this.
- **Errors in $x$** as well as $y$ need methods such as total least squares.
- **Fitting noise**: a curve with enough parameters goes through every point and predicts nothing.

**Where AI meets it.** Training a model is curve fitting at scale. Minimising squared error is the same least-squares idea behind [[regression]] and the [[loss]] of many networks, solved by [[gradient-descent]] when no closed form exists. The physicist's worry about fitting noise is [[overfitting]], and the habit of checking residuals returns as checking errors on held-out data. The match is close in method, but a physicist's fit usually has a few parameters with physical meaning, while a network has millions with none.

?? A fitted curve passes exactly through every one of 10 noisy data points. What is the likely problem?
- It is perfect.
- *It has so many adjustable parameters that it is fitting noise, and will predict new data poorly.
- The axes are mislabelled.
- The data are too accurate.
>> A flexible enough curve can match noise, which is overfitting.

## 5
**Open problems in the field.**

- **How much evidence is enough?** Particle physics uses a "five sigma" rule for discovery. The Higgs boson announcement in 2012 by the ATLAS and CMS experiments rested on a bump in a histogram of energies near 125 GeV, and its significance reached that level. Statisticians debate whether fixed thresholds like this, or the older 0.05 rule in other sciences, are a sound basis for claims.
- **Selective fitting.** Choosing which data and which models to show can produce a convincing but false picture. The replication problems found in several sciences are partly a failure of graph-and-fit habits.

**Landmark works.** Hubble (1929) plotted distance against velocity for nearby galaxies. Anscombe (1973) showed that numbers alone can mislead. Tukey's work on exploratory data analysis (1977) argued for looking at the data before fitting.

**In its meeting with AI.** Kaplan and colleagues (2020) fitted straight lines on log-log graphs to language-model results, and used the fits to forecast how larger models would behave ([[scaling]], [[learning-curves]]). Udrescu and Tegmark (2020) built a system to find formulas from numbers, a machine version of the physicist's fit. Neural networks can also fit curves with no clear formula, which raises a question physics has always faced: is a fit that predicts well but offers no simple law still an explanation?

Open: when to trust a flexible fit, and how to test a pattern found automatically in a large pile of data.

?? What did Anscombe's quartet show?
- That correlation is always the best summary.
- *Different datasets can share the same fitted line and statistics, so you must plot the data.
- That least squares is always wrong.
- That outliers do not matter.
>> Summary numbers can hide very different shapes, which a plot reveals.

@@ models-in-physics
say: Physicists replace messy reality with simple models, and the skill is knowing when the simplification is good enough.
mixup: A model is not a copy of reality, and it is not simply true or false. It is a tool that works within a range, and the real question is whether it is good enough for the job at hand.
real: By the 1840s astronomers had found that Uranus did not follow the orbit Newton's law predicted. Instead of dropping the law, Urbain Le Verrier in France and John Couch Adams in England calculated where an unseen planet would have to be to explain it, and in 1846 Johann Galle found Neptune within about a degree of Le Verrier's position. The same method failed on Mercury: its odd orbit was blamed on a planet "Vulcan" that never existed, and was explained only when Einstein's general relativity arrived in 1915.

## 1
A map of a city is a model. It leaves out the trees, the people, the colour of the buildings, even most of the buildings. Yet it is more useful than a perfect copy of the city, which would be as big as the city and no help at all. A good map keeps what you need and throws the rest away.

Physicists do the same. A real falling ball has a lumpy shape, spins, is pushed by wind and carries tiny dents. To work out when it lands, they pretend it is a **point** with no size, falling through empty space. It is wrong in a hundred ways, and it gives the right answer to within a hair.

There is a long-running joke about a physicist who starts by saying "assume a spherical cow". It is funny because it sounds absurd, and it makes a serious point: simplify first, and then ask whether the simplification matters.

?? Why do physicists use simple models instead of copying reality exactly?
- Because they are lazy.
- *A simple model keeps only what matters, so it can be understood and calculated.
- Because reality is not real.
- Because models are always exactly right.
>> A model that includes everything is as hard to work with as reality itself.

## 2
A **model** in physics is a simplified description of a system, with a list of assumptions, that can be used to predict what will happen. Typical simplifications:

- a **point mass** instead of an object with size,
- **no friction** or no air resistance,
- a **uniform** field, such as constant gravity near the ground,
- an **ideal gas** whose molecules do not attract each other,
- a **closed system** with nothing coming in or out.

**An approximation** is a step that is not exact but close enough. The skill is to know which effects to drop.

**Rule of thumb.** Keep a term if it changes the answer by more than the accuracy you need. Drop it if not. A bridge designer needs accuracy of a percent. A student estimating a fall time may be happy with ten percent.

**Why it matters today.** Weather forecasts, bridge designs and circuit diagrams all rest on models that ignore most of the real detail. Models are the testable guesses that the [[scientific-method]] sets against measurements: when a model fails a test, you improve it, and the failure shows where the real world is more complicated.

**What it is not.** A model is not a theory of everything, and "wrong" does not mean "useless". George Box's saying sums it up: all models are wrong, but some are useful.

**How to think about it.** Every model comes with a range of validity. Ask three questions: what was left out, how big could its effect be, and are we inside the range where the model works?

?? What does it mean for a model to be "good enough"?
- It matches reality perfectly.
- *The neglected effects are small compared with the accuracy you need.
- It is the most complicated available.
- Nobody has disproved it.
>> Usefulness depends on the purpose, since every model leaves something out.

## 3
**When can we ignore air resistance?** Compare the drag force with the weight.

Drag is about $F_d = \tfrac12 \rho C_d A v^2$, with air density $\rho \approx 1.2\ \text{kg/m}^3$, drag coefficient $C_d \approx 0.5$ for a ball, and cross-section $A$ of the ball.

**Case A, a tennis ball** (mass 0.057 kg, radius 3.3 cm, $A \approx 0.0034\ \text{m}^2$) at 20 m/s.

$$F_d \approx \tfrac12 (1.2)(0.5)(0.0034)(20)^2 \approx 0.41\ \text{N}$$

Its weight is $0.057 \times 9.8 \approx 0.56$ N. Drag is almost as big as weight. Ignoring air would be badly wrong.

**Case B, a shot put** (mass 7.3 kg, radius 6 cm, $A \approx 0.011\ \text{m}^2$) at 10 m/s.

$$F_d \approx \tfrac12 (1.2)(0.5)(0.011)(10)^2 \approx 0.33\ \text{N}$$

Its weight is about 71 N. Drag is less than 1% of weight, so the no-air model is excellent.

| Object | Drag / weight | No-air model good? |
|---|---|---|
| Tennis ball at 20 m/s | about 0.7 | no |
| Shot put at 10 m/s | about 0.005 | yes |

The same physics, the same model, two different verdicts. The model is judged by comparing the neglected part with the part kept.

**Another check.** Falling 20 m with no air takes $t = \sqrt{2h/g} = \sqrt{40/9.8} \approx 2.0$ s. A shot put would take almost exactly that.

?? In the worked example, why is the no-air model fine for the shot put but not the tennis ball?
- *Because the shot put is heavier, so drag is tiny compared with its weight.
- Because the tennis ball is not round.
- Because the shot put has no mass.
- Because gravity is weaker for tennis balls.
>> For the shot put the neglected drag is under 1% of the weight; for the tennis ball it is nearly as large.

## 4
**Under the hood (specialist).** A model is built by choosing a **system**, its **state variables**, and the **laws** relating them, then checking approximations by **scale analysis**: estimate each term's size using typical values and drop the small ones. This is often done by forming a small dimensionless parameter $\epsilon$ and expanding the answer in powers of it ([[dimensional-analysis]]):

$$y = y_0 + \epsilon\, y_1 + \epsilon^2\, y_2 + \dots$$

**Perturbation theory.** Solve the simple problem exactly, then add corrections. The pendulum with small swings has $T \approx 2\pi\sqrt{l/g}\,(1 + \theta_0^2/16 + \dots)$, so a swing of 0.2 rad (about 11 degrees) changes the period by only 0.25%.

**Effective theories.** A model need not describe the deepest level. Fluid dynamics ignores atoms, and thermodynamics ignores molecules. Wilson's work on the renormalisation group (1970s) explained why: details at small scales often wash out, so the large-scale behaviour has a few controlling numbers.

**Failure modes.**

- Using a model outside its range, such as Newtonian mechanics near the speed of light ([[special-relativity]]).
- Dropping a term that is small at first but grows, as in chaotic systems.
- Mistaking model features for reality, such as the infinite precision of a point mass.

**Competing views.** Some philosophers hold that models describe real structure; others that they are useful fictions. Both accept the practical test: does it predict?

**Where AI meets it.** A trained network is a model too, but of a different kind: it has no physical story, only parameters tuned to data. Bias and variance describe the trade-off between a too-simple model and one that fits noise ([[bias-variance]], [[overfitting]], [[simplicity-occam]]). Some AI weather models, such as GraphCast (Lam and colleagues, 2023), learn to forecast from decades of past weather rather than solve equations ([[weather-climate-models]]), and reached accuracy comparable to or better than a leading physics-based system on many measures. The analogy is partial: a physics model can say why it fails, and a learned one often cannot.

?? What does it mean to say a perturbation expansion has a small parameter $\epsilon$?
- The model has no errors.
- *The problem is close to one that can be solved exactly, so corrections can be added in small steps.
- The answer is always zero.
- The system is chaotic.
>> Each higher term is smaller by a factor of $\epsilon$, so a few terms give a good answer.

## 5
**Open problems in the field.**

- **How do big effects come from small parts?** Why do simple effective laws emerge from complicated microscopic ones, and when do they not? Anderson's 1972 essay "More is different" argued that each level of complexity has its own laws that cannot simply be deduced from the one below.
- **Chaos and prediction.** Lorenz (1963) showed that a simple model of the atmosphere is sensitive to tiny changes, which limits forecasts. Models can be perfect in form and useless in detail.
- **When is a model wrong in a way that matters?** The Mercury case shows that an anomaly can be a missing planet or new physics, and one cannot tell in advance.

**In its meeting with AI.** Lam and colleagues (2023) trained GraphCast on decades of weather data, and Bi and colleagues (2023) did the same for Pangu-Weather. Both made multi-day forecasts far faster than traditional computation. Ha and Schmidhuber (2018) popularised "world models", in which an agent learns a compact model of its environment and plans inside it ([[world-models]], [[intuitive-physics]]). These systems raise the old question in a new form: if a model predicts well but cannot be inspected, is it understood? Physicists disagree, and so do AI researchers.

Open: how to combine physical laws with learned models so that each covers the other's weakness, and how to tell when a learned model has left its range of validity.

?? What did Lorenz (1963) show with a simple weather model?
- That weather cannot be modelled at all.
- *Tiny changes at the start can lead to very different results, limiting long-range prediction even with a perfect model.
- That models always need more data.
- That air has no pressure.
>> Sensitivity to the starting state means errors grow, so forecasts lose skill over time.

@@ speed-velocity
say: Speed says how fast something moves, and velocity adds the direction.
mixup: Speed and velocity are not just two words for the same thing. Run a full lap of a track and your average speed is high but your average velocity is zero, because you ended where you began.
real: When Usain Bolt ran 100 metres in 9.58 seconds at the Berlin world championships in 2009, his average speed was about 10.4 metres per second. Timing equipment showed that between about 60 and 80 metres he was moving faster, at roughly 12.3 metres per second, so his speed at one moment was well above his average for the race.

## 1
Two friends leave your front door at the same time. One walks east, the other walks west, and both walk at 5 kilometres an hour. Their **speed** is the same. After an hour, they are 10 kilometres apart, and clearly they have not done the same thing.

What is missing is direction. **Velocity** is speed together with direction. One friend has a velocity of "5 km/h east", the other "5 km/h west".

Now picture running once round a running track. You ran hard, so your speed was high. But you finished where you started, so you got nowhere. Your overall change of position was zero, and so was your average velocity.

Speed tells you how quickly you are covering ground. Velocity tells you how quickly, and which way, your position is changing.

?? Two cars drive at 60 km/h, one north and one south. What is the same and what differs?
- Nothing is the same.
- *Their speeds are the same, but their velocities differ because the directions differ.
- Their velocities are the same.
- They are not moving.
>> Speed has only a size; velocity includes direction.

## 2
**Speed** is the distance travelled divided by the time taken. **Velocity** is the **displacement** (change of position, with direction) divided by the time.

$$\text{average speed} = \frac{\text{distance}}{\text{time}}, \qquad \text{average velocity} = \frac{\text{displacement}}{\text{time}}$$

Speed is a scalar and velocity is a vector ([[scalars-vectors]]). The SI unit of both is metres per second, m/s ([[units-si]]). To change km/h to m/s, divide by 3.6.

**Average and instantaneous.** The average over a whole journey can hide a lot. Your car's speedometer shows the **instantaneous speed**, what you are doing right now, which is the average over a very short time.

**What it is not.** Velocity is not "speed in a direction" as if the two were separate pieces. A single velocity already includes both. Also, a negative velocity only means "in the opposite direction to the one we called positive", not "slower".

**Why it matters today.** Speed limits, sports timing and satellite tracking all rest on measuring how position changes with time.

**How to think about it.** Velocity answers "where will I be?", and speed answers "how much ground am I covering?". Distance can only grow, while displacement can shrink if you turn back. Velocity is where [[acceleration]] begins, because acceleration is a change in velocity, and where the idea of a [[motion-graphs|motion graph]] slope comes from.

?? Which statement is true of a runner who completes one lap of a 400 m track?
- Their displacement is 400 m.
- *Their displacement is zero, so their average velocity is zero.
- Their average speed is zero.
- Their velocity cannot be defined.
>> They finish at the start, so the change of position is zero.

## 3
**Example 1: a lap.** A runner completes 400 m in 50 s.

- Average speed: $400/50 = 8$ m/s.
- Displacement: 0 m, so average velocity $= 0/50 = 0$ m/s.

**Example 2: a walk with a turn.** You walk 3 km east, then 4 km north, in a total of 1 hour.

| | Distance | Displacement | In 1 hour |
|---|---|---|---|
| Value | 3 + 4 = 7 km | $\sqrt{3^2+4^2} = 5$ km | |
| Rate | speed 7 km/h | velocity 5 km/h | |

The direction of the displacement is about 53 degrees north of east ($\tan\theta = 4/3$). So your average speed is 7 km/h, but your average velocity is 5 km/h in that direction.

**Example 3: adding velocities.** A passenger walks forwards at 1.5 m/s along a train moving at 30 m/s. Relative to the ground, the passenger's velocity is $30 + 1.5 = 31.5$ m/s forwards. Walking backwards gives $30 - 1.5 = 28.5$ m/s. You add the velocities as vectors, with a sign for direction.

**Example 4: time from speed.** A 150 km trip at an average of 60 km/h takes $150/60 = 2.5$ h. Check with units: km divided by km/h gives h.

?? A train at 30 m/s has a passenger walking backwards at 2 m/s. What is the passenger's velocity relative to the ground?
- 32 m/s forwards
- *28 m/s forwards
- 28 m/s backwards
- 2 m/s forwards
>> Velocities add with direction: $30 - 2 = 28$ m/s in the train's direction.

## 4
**Under the hood (specialist).** In calculus, the velocity at one instant is the derivative of position:

$$\mathbf{v} = \frac{d\mathbf{r}}{dt}, \qquad v = |\mathbf{v}| = \frac{ds}{dt}$$

where $s$ is the distance along the path. Speed is the magnitude of the velocity vector, which is why an object moving in a circle at constant speed still has changing velocity.

**Relative velocity.** For slow speeds, velocities add (Galilean addition): $\mathbf{v}_{A\text{ rel }C} = \mathbf{v}_{A\text{ rel }B} + \mathbf{v}_{B\text{ rel }C}$. At speeds near that of light this fails. The correct rule for motion along one line is

$$u' = \frac{u + v}{1 + uv/c^2}$$

so that adding any speed to $c$ still gives $c$ ([[special-relativity]]).

**How it is measured.**

| Method | Idea |
|---|---|
| Timing gates | distance between gates divided by time between them |
| Radar or speed gun | Doppler shift of the reflected wave ([[doppler]]) |
| GPS | change of position over successive fixes, or the Doppler shift of satellite signals |
| Video | position in frames divided by frame time |

**Practical limits.** Differentiating noisy position data amplifies the noise, so measured velocities are often smoothed. Very short time steps make the speed jumpy; very long ones hide changes.

**Where AI meets it.** Self-driving cars and robots must know how other objects move, and they estimate velocities from sequences of positions. Classic tracking uses a Kalman filter (Kalman, 1960), which blends a motion model with noisy measurements. Learned tracking systems predict the next positions of cars and pedestrians from their recent velocities ([[robotics]]). The core idea is the same derivative from physics, but real traffic includes intentions that no simple motion law captures, which is why learned models help.

?? Why can differentiating noisy position data give a poor velocity?
- Because velocity does not depend on position.
- *Small random errors in position become large errors when divided by a short time step.
- Because position data are always exact.
- Because noise reduces the speed of light.
>> Dividing by a small $\Delta t$ magnifies measurement noise, so data are smoothed.

## 5
**Open problems in the field.**

- **What is a "speed" in a curved spacetime?** In general relativity, the velocity of a distant object depends on how you define distance and time. For galaxies, the recession speed is a feature of the expanding space, and may exceed the speed of light without breaking any rule, because nothing travels through space faster than light. Explaining this properly to learners is still a challenge.
- **Measuring tiny speeds.** Atom interferometers and optical clocks now measure velocities and accelerations at extraordinary precision, and the limits are being pushed.
- **Learning.** Studies of how students think about motion find that many mix up speed, velocity and position even after courses. Trowbridge and McDermott (1980, 1981) studied this confusion in detail, for velocity and then for acceleration.

**Landmark works.** Galileo (1638) separated speed from acceleration and treated uniform motion mathematically. Newton and Leibniz (late 1600s) gave the derivative, and so the meaning of instantaneous velocity. Einstein (1905) changed how velocities add.

**In its meeting with AI.** Autonomous vehicles must predict where others will be seconds ahead, and benchmark challenges on motion forecasting are standard in the field. Open questions include how well models predict rare behaviour, and whether they have learned anything about physical motion or just patterns from frequent cases ([[intuitive-physics]], [[world-models]]).

Open: how to combine physical motion laws with learned predictions, and how to measure velocity reliably when data are sparse and noisy.

?? What does the relativistic rule for adding velocities guarantee?
- That velocities always add as in everyday life.
- *That adding any speed to the speed of light still gives the speed of light.
- That nothing can move.
- That speed equals velocity.
>> The denominator $1 + uv/c^2$ keeps the sum from ever exceeding $c$.

@@ acceleration
say: Acceleration is how quickly velocity changes, whether by speeding up, slowing down or turning.
mixup: Acceleration does not only mean speeding up. Braking, and going round a bend at steady speed, are accelerations too, because velocity changes in size or direction.
real: On 10 December 1954 the US Air Force doctor John Paul Stapp rode a rocket sled at Holloman Air Force Base in New Mexico. It reached about 632 miles per hour and stopped in around 1.4 seconds. The peak deceleration was measured at about 46 times gravity, and he survived, which showed that people can withstand far more than had been believed, and helped shape seat belts and crash research.

## 1
You sit in a car at traffic lights. The light turns green and the driver presses the pedal. You feel yourself pushed back into the seat. Nothing is pushing you from the front. What happened is that the car started to speed up and your body, which wanted to stay where it was, got left behind for a moment, and the seat had to push you along.

That push is what a **change in velocity** feels like. Doing it more quickly means a bigger push. Brake hard and you are thrown forwards. Go round a sharp corner and you feel pushed to the outside.

All three have the same idea behind them: your velocity is changing. In physics this is called **acceleration**. It is not only speeding up. Slowing down and turning count too.

?? Why do you feel pushed back in your seat when a car pulls away?
- Because gravity pulls backwards.
- *Your body tends to keep its old velocity, so the seat has to push you along as the car's velocity changes.
- Because the air pushes you.
- Because the engine pulls on you.
>> Acceleration needs a force, and the seat provides it, which you feel as a push.

## 2
**Acceleration** is the rate of change of velocity:

$$a = \frac{\Delta v}{\Delta t}$$

Its SI unit is metres per second squared, m/s². An acceleration of 3 m/s² means that velocity changes by 3 m/s every second.

Because velocity is a vector ([[speed-velocity]]), acceleration is too, and there are three ways to have one:

- **speeding up**: acceleration in the direction of motion,
- **slowing down**: acceleration against the direction of motion (often called deceleration),
- **turning**: acceleration sideways to the motion, even at constant speed ([[circular-motion]]).

**g-forces.** One "g" is the acceleration of free fall near the Earth's surface, about 9.8 m/s². Pilots, astronauts and roller-coaster riders measure acceleration in g.

**What it is not.** Acceleration is not velocity. A car on a motorway at constant 100 km/h has large velocity and zero acceleration. A ball at the top of its flight has zero velocity for an instant and still accelerates downward at 9.8 m/s².

**Why it matters today.** Phone motion sensors, car airbags and rocket launches all measure or manage acceleration. Newton's second law links it to force: a bigger force on the same mass gives a bigger acceleration ([[newton-laws]]).

**How to think about it.** Acceleration is the "how fast is velocity changing" number. Velocity is built from position, acceleration from velocity, and each step is a rate of change, which is how [[motion-graphs]] get their slopes.

?? A car drives round a roundabout at a steady 30 km/h. Is it accelerating?
- No, because its speed is constant.
- *Yes, because its direction, and so its velocity, is changing.
- Only if the driver brakes.
- Only if the road is wet.
>> Velocity is a vector, so a change of direction is a change of velocity.

## 3
**Example 1: pulling away.** A car goes from rest to 27 m/s (about 100 km/h) in 9 s.

$$a = \frac{27 - 0}{9} = 3\ \text{m/s}^2 \approx 0.3\,g$$

**Example 2: braking.** The same car brakes from 27 m/s to rest in 3 s:

$$a = \frac{0 - 27}{3} = -9\ \text{m/s}^2$$

The minus sign shows the acceleration points opposite to the motion. That is close to 1 g, a hard stop.

**Example 3: how far does it travel?** With constant acceleration from rest, $s = \tfrac12 a t^2$. In 9 s at 3 m/s²: $s = \tfrac12 \times 3 \times 81 = 121.5$ m.

**Example 4: turning.** A car goes round a bend of radius 50 m at 20 m/s. The inward acceleration is

$$a = \frac{v^2}{r} = \frac{400}{50} = 8\ \text{m/s}^2$$

nearly 1 g, even though the speed does not change.

| Situation | Change in velocity | Typical acceleration |
|---|---|---|
| Lift starting | 1 m/s in 1 s | about 1 m/s² |
| Car, hard braking | 27 m/s in 3 s | about 9 m/s² |
| Stapp's sled stop | 282 m/s in 1.4 s | about 200 m/s² on average |

?? A cyclist goes from 2 m/s to 8 m/s in 3 s. What is the acceleration?
- 6 m/s²
- 3 m/s²
- *2 m/s²
- 0.5 m/s²
>> $a = (8 - 2)/3 = 2$ m/s².

## 4
**Under the hood (specialist).** In calculus, acceleration is the first derivative of velocity and the second derivative of position:

$$\mathbf{a} = \frac{d\mathbf{v}}{dt} = \frac{d^2\mathbf{r}}{dt^2}$$

For circular motion at speed $v$ and radius $r$, the acceleration points to the centre and has size $v^2/r$. For constant acceleration the standard equations are $v = u + at$, $s = ut + \tfrac12 at^2$ and $v^2 = u^2 + 2as$.

**How accelerometers work.** A tiny mass on springs, etched into silicon (a MEMS device), moves relative to its frame when the frame accelerates. The movement changes an electrical capacitance, which is read as a voltage. Phones contain such a sensor, usually with a gyroscope for rotation.

**A key subtlety.** An accelerometer at rest on a table reads 1 g upward, not zero, because it feels the table pushing it up. In free fall it reads zero. It measures the "felt" acceleration, not the acceleration relative to the ground. This is the seed of Einstein's equivalence principle, which links gravity and acceleration ([[general-relativity]]).

**Dead reckoning and drift.** To track position, you integrate acceleration twice. A constant tiny error $\epsilon$ in acceleration produces a position error of $\tfrac12 \epsilon t^2$, which grows without limit. A bias of just 0.01 m/s² gives an error of 18 m after one minute. This is why navigation systems must keep correcting from GPS or other measurements.

**Where AI meets it.** Phones use accelerometer readings to guess what a person is doing, such as walking, running or cycling. This is a standard machine-learning task, often done with small neural networks on windows of a second or two of sensor data. Researchers have also trained networks to estimate a walker's path from the sensors alone, to reduce the drift of dead reckoning ([[robotics]]). The match to physics is practical, not conceptual: the network does not know Newton's laws, it learns patterns in the signal. A looser analogy sometimes drawn is [[momentum]] in optimisers ([[optimisers]]), where an update keeps some memory of its previous direction.

?? Why does an accelerometer lying on a table read 1 g and not zero?
- It is broken.
- *It measures the push of the table that stops it falling, not the acceleration relative to the ground.
- Gravity is an illusion.
- Tables accelerate upwards.
>> It reads the support force per unit mass, which equals 1 g when at rest.

## 5
**Open problems in the field.**

- **Gravity or acceleration?** Einstein's equivalence principle says local experiments cannot tell them apart. Tests of it are among the most precise in physics; the MICROSCOPE satellite (results in 2017 and 2022) found no difference between how two test masses fall, to about one part in $10^{14}$ in 2017 and a few parts in $10^{15}$ in 2022. Any measured difference would point to new physics.
- **Galaxy rotation.** The observed accelerations of stars in galaxies are larger than visible matter explains. One account is dark matter; another, MOND (Milgrom, 1983), changes the law at very low accelerations. The question is unresolved.
- **Safe limits.** Human tolerance to acceleration depends on direction, duration and training, and models of injury in crashes are still improving.

**Landmark works.** Galileo (1638) showed that falling bodies gain speed at a steady rate. Newton (1687) connected force to acceleration. Stapp's sled work in the 1950s gave real numbers for human tolerance.

**In its meeting with AI.** Learned inertial odometry tries to correct sensor drift using patterns of human walking, and published systems report errors far smaller than naive double integration. Robots and drones fuse accelerometer, gyroscope and camera data in filters, often with learning. Open questions include how well these generalise to a new person, phone position or surface, and whether learned systems can give honest uncertainty estimates ([[robotics]]).

Open: how to track motion for hours from cheap sensors without drift, and what exactly causes the extra acceleration in galaxies.

?? What does the equivalence principle say?
- That heavy objects fall faster than light ones.
- *That locally you cannot tell the effect of gravity from the effect of acceleration.
- That acceleration is the same as velocity.
- That gravity does not exist.
>> The two give identical results in small regions, which led Einstein towards general relativity.

@@ motion-graphs
say: Distance-time and velocity-time graphs show a journey, with slope and area giving speed and distance.
mixup: A motion graph is not a picture of the path. A flat line on a distance-time graph means stopped, not "moving along level ground", and a downward slope on a velocity-time graph means slowing, not going downhill.
real: In the fourteenth century the French scholar Nicole Oresme drew velocity against time as a shape and argued that the area under it represents the distance travelled. Three centuries later Galileo used the idea, with experiments on balls rolling down slopes, to show that a steadily accelerating body covers distances in the ratio 1 : 3 : 5 : 7 in successive equal times.

## 1
Think of the trip log on a car's screen, or the line that your phone draws of a run. Even without the map, a graph can tell the story: a quick start, a steady stretch, a stop at the lights, a final sprint.

A **motion graph** draws a journey with time along the bottom. If the line goes up steeply, something is changing quickly. If it goes flat, nothing is changing. The shape of the line is the shape of the journey.

There are two kinds you will meet first. A graph of **distance against time** tells you where you are at each moment. A graph of **velocity against time** tells you how fast you are going at each moment. Learning to read the steepness (the slope) and the space under the line (the area) is like learning to read a short story told in curves.

?? On a distance-time graph, what does a flat horizontal line mean?
- The object is moving at constant speed.
- *The object is not moving, since its distance is not changing.
- The object is speeding up.
- The object is going downhill.
>> A flat line means the distance stays the same as time passes.

## 2
**Distance-time graph.** Distance (or position) is on the vertical axis.

- **Slope = speed** (velocity, if the graph shows position with sign).
- A straight sloping line means steady speed. A steeper line means faster.
- A flat line means at rest.
- A curve that gets steeper means speeding up.

**Velocity-time graph.** Velocity is on the vertical axis.

- **Slope = acceleration** ([[acceleration]]).
- **Area under the graph = distance travelled** (displacement).
- A flat line means constant velocity. A rising line means speeding up. A line that falls towards zero means slowing.
- A line below the axis means moving in the opposite direction.

| Feature | Distance-time | Velocity-time |
|---|---|---|
| Slope | speed | acceleration |
| Area | no meaning here | distance |
| Flat line | stopped | steady speed |

**What it is not.** The graph is not a map. A car driving in a circle at constant speed gives a steady rising line on a distance-time graph.

**Why it matters today.** Sports analysts, traffic planners and anyone reading a car's trip log read motion from graphs. It is the simplest case of reading any experimental graph ([[graphs-in-science]]), and it uses the idea of slope from the straight [[line]].

**How to think about it.** Slope means "how fast is this changing?", and area means "how much has built up?". The two are opposites: slope goes from position to velocity to acceleration, and area goes back the other way.

?? On a velocity-time graph, what does the area under the line give?
- The acceleration.
- *The distance travelled.
- The time taken.
- The mass.
>> Speed multiplied by time, summed over the journey, is distance.

## 3
**Reading a journey.** A velocity-time graph has three stages:

| Stage | Time | Velocity | Shape |
|---|---|---|---|
| A | 0 to 10 s | 0 up to 20 m/s | rising straight line |
| B | 10 to 30 s | steady 20 m/s | flat |
| C | 30 to 40 s | 20 down to 0 m/s | falling straight line |

**Accelerations (slopes).**

- A: $(20 - 0)/10 = +2$ m/s².
- B: 0 m/s², since the line is flat.
- C: $(0 - 20)/10 = -2$ m/s².

**Distances (areas).**

- A: a triangle, $\tfrac12 \times 10 \times 20 = 100$ m.
- B: a rectangle, $20 \times 20 = 400$ m.
- C: a triangle, $\tfrac12 \times 10 \times 20 = 100$ m.

Total distance: $100 + 400 + 100 = 600$ m, in 40 s. Average speed $= 600/40 = 15$ m/s.

**Converting to a distance-time graph.** In stage A the distance curve gets steeper (speeding up), in B it is a straight sloping line of slope 20, in C it flattens out and ends with zero slope when the object stops.

**A check.** In stage A, the distance should be $\tfrac12 a t^2 = \tfrac12 \times 2 \times 100 = 100$ m. It agrees with the triangle.

?? In the example, what is the average speed over the whole 40 s?
- 20 m/s
- 10 m/s
- *15 m/s
- 600 m/s
>> Total distance 600 m divided by 40 s gives 15 m/s.

## 4
**Under the hood (specialist).** The graphs are pictures of calculus. If $x(t)$ is position, then

$$v(t) = \frac{dx}{dt}, \qquad a(t) = \frac{dv}{dt}, \qquad x(t) = x_0 + \int_0^t v(t')\,dt', \qquad v(t) = v_0 + \int_0^t a(t')\,dt'$$

So slope is a derivative and area is an integral, and the link between them is the central theorem of calculus that Newton and Leibniz found.

**Working with real data.** Measured graphs are noisy. Practical points:

- **Slope from data.** Fit a line to a section ([[graphs-in-science]]) rather than using two points. The noise in a slope shrinks as more points are used.
- **Area from data.** Add up strips (the trapezium rule). Integration smooths noise, differentiation amplifies it.
- **Sampling.** If the time step is too long, quick events are missed or distorted.

**Common student errors.** Researchers in physics education, such as McDermott, Rosenquist and van Zee (1987), found that students often treat a graph as a picture of the path, confuse the slope with the height, or read the value at a point when they need the slope. Beichner (1994) built a standard test of these skills, the Test of Understanding Graphs in Kinematics.

**Constant acceleration graphs.** A velocity-time line with slope $a$ starting at $u$ has area after time $t$ equal to $ut + \tfrac12 a t^2$ (a rectangle plus a triangle), which is the standard equation of motion, found without algebra.

**Limits.** These simple graphs describe motion along a line. Motion in two or three dimensions needs a graph for each component, or a path in space ([[scalars-vectors]]).

?? How can the equation $s = ut + \tfrac12 at^2$ be seen on a velocity-time graph?
- It is the slope of the line.
- *It is the area of a rectangle of height $u$ and width $t$ plus a triangle of base $t$ and height $at$.
- It is the height of the graph at time $t$.
- It cannot be seen on a graph.
>> The area under a straight line starting at $u$ is a rectangle $ut$ plus a triangle $\tfrac12 t \cdot at$.

## 5
**Open problems in the field.**

- **Teaching graph sense.** Despite decades of research, many students still read graphs as pictures. Studies since the 1980s keep finding the same errors, and what teaching methods fix them best remains actively studied. Real-time sensors that draw the graph while the student moves have shown benefits in several studies, though results differ between classrooms.
- **Reading motion from messy data.** Working out velocity and acceleration from noisy position tracks, such as GPS in cities or video of fast sport, is an active field in signal processing. The best choice of smoothing depends on what you want to know.

**Landmark works.** Oresme (c. 1350) represented changing quantities as shapes. Galileo (1638) used it for falling bodies. McDermott and colleagues (1987) documented student difficulties, and Beichner (1994) turned them into a test.

**In its meeting with AI.** Machine learning on trajectories, such as predicting where a pedestrian or car will go, starts from the same kind of data as a motion graph: positions at regular times ([[robotics]]). The physical habit of reading slope and area still applies, for instance when checking whether a learned model's predicted path implies impossible accelerations. Whether models of motion learned from video and data respect basic mechanics is under study ([[intuitive-physics]], [[world-models]]).

Open: how to make graph reading a secure skill for learners, and how to make estimates of motion from poor data both smooth and honest about uncertainty.

?? What did the studies by McDermott and colleagues (1987) find about students and graphs?
- Students never make graph errors.
- *Many treat a graph as a picture of the path or confuse the height of the graph with its slope.
- Students read graphs better than tables.
- Only experts find graphs hard.
>> Graph-reading difficulties are common and systematic, which led to better teaching and tests.

@@ friction-drag
say: Friction and drag are forces that resist motion and turn movement into heat.
mixup: Friction is not a flaw to be removed. Without it you could not walk, grip a pen or stop a car, and it is not simply bigger on larger surfaces: in the classic laws the contact area hardly matters.
real: In 1699 the French scientist Guillaume Amontons reported that the friction force on a sliding block depends on how hard the surfaces are pressed together and hardly at all on how large the contact area is. Charles-Augustin de Coulomb confirmed and extended the rules in 1785, and the two-part rule, with a larger force to start sliding than to keep sliding, is still taught as Amontons-Coulomb friction.

## 1
Roll a ball across a hall floor. It starts quickly and gradually slows, then stops. Nothing pulled it back. The floor rubbed against it, and the air pushed on it, and little by little its movement was turned into a tiny amount of warmth in the floor, the air and the ball.

That rubbing is **friction**. When something moves through air or water, the fluid pushes back as well. That push is called **drag**. Both forces act against the motion.

They can be a nuisance: they waste fuel and wear out parts. But life would be impossible without them. Without friction, your shoes would slide off the pavement, a nail would fall out of the wall, and a car could not turn a corner or stop at the lights.

?? Why does a rolling ball always stop in the end?
- Because moving things naturally want to stop.
- *Friction and air drag act against its motion and turn its movement energy into heat.
- Because gravity pulls it to a halt.
- Because the ball gets lighter.
>> Resistive forces take energy from the motion and warm the surroundings.

## 2
**Friction** is the force between two surfaces in contact that resists sliding, or the start of sliding. It acts along the surfaces, against the motion (or the attempted motion). **Drag** is the resistive force on an object moving through a fluid, such as air or water.

**Friction in a model.**

$$F_{\text{friction}} \le \mu N$$

where $N$ is the **normal force** (the push of the surface at right angles, which on a flat floor equals the weight) and $\mu$ is the **coefficient of friction**, a number that depends on the two materials. There are two kinds:

- **static friction**: stops things starting to slide. It adjusts up to a maximum $\mu_s N$.
- **kinetic friction**: acts while sliding, $\mu_k N$, usually a little smaller.

**Drag** grows with speed. At everyday speeds it is roughly proportional to the speed squared, and depends on the shape and size of the object and the density of the fluid.

**What it is not.** Friction is not a property of one surface alone, and drag is not the same as weight. Friction does not create energy loss out of nothing: the energy becomes heat.

**Why it matters today.** Brakes, tyres, parachutes and streamlined cars are all designed around friction and drag. They are forces, so they are handled with Newton's laws ([[newton-laws]]).

**How to think about it.** Friction is a force that always opposes the sliding, and it can only go as large as needed up to a limit. Drag is a force that always opposes the movement through fluid, and rises quickly with speed. Together they explain why [[projectiles]] fall short of ideal paths and why falling objects reach a top speed.

?? Which of these is true of static friction?
- It is always equal to $\mu N$.
- *It adjusts to match the push, up to a maximum value.
- It only acts when an object is moving.
- It is unrelated to the normal force.
>> Static friction only has to cancel the push, so it grows with it until the limit is reached.

## 3
**Example 1: pushing a crate.** A 50 kg crate sits on a floor with $\mu_s = 0.5$ and $\mu_k = 0.4$. Weight $= 50 \times 9.8 = 490$ N, so $N = 490$ N.

- Maximum static friction: $0.5 \times 490 = 245$ N.
- Push with 200 N: less than 245 N, so friction is 200 N and the crate does not move.
- Push with 300 N: it moves. Kinetic friction $= 0.4 \times 490 = 196$ N.
- Net force $= 300 - 196 = 104$ N, so $a = 104/50 \approx 2.1$ m/s².

**Example 2: braking distance.** A car brakes hard from 20 m/s (72 km/h) with the wheels at the limit of grip. Friction gives $a = \mu g$. From $v^2 = 2as$:

$$s = \frac{v^2}{2\mu g}$$

| Road | $\mu$ | Stopping distance |
|---|---|---|
| Dry | 0.7 | $400/(2 \times 0.7 \times 9.8) \approx 29$ m |
| Wet | 0.4 | $\approx 51$ m |

Wet roads need about 1.75 times the distance. Doubling the speed to 40 m/s makes the distance four times as long.

**Example 3: top speed of a skydiver.** Drag rises until it equals weight. Take mass 80 kg and $C_d A \approx 0.7\ \text{m}^2$, with air density 1.2 kg/m³:

$$v_t = \sqrt{\frac{2mg}{\rho C_d A}} = \sqrt{\frac{2 \times 80 \times 9.8}{1.2 \times 0.7}} \approx 43\ \text{m/s}$$

about 155 km/h.

?? Doubling a car's speed multiplies its braking distance, on the same road, by
- 2
- *4
- 8
- 1
>> The distance is proportional to $v^2$.

## 4
**Under the hood (specialist).** The Amontons-Coulomb law is an approximation. Bowden and Tabor (1950) explained its origin: real surfaces are rough, so they touch only at tiny peaks (asperities). The real contact area is very small and proportional to the load, which is why the friction depends on $N$ and not on the apparent area. Welded and sheared junctions at the peaks give the force.

**Beyond the simple law.**

- **Stick-slip**: when static friction exceeds kinetic, sliding can jerk, as in a squeaking door or a bowed violin string, and in earthquakes along faults.
- **Rolling resistance**: a rolling wheel loses energy by deforming, with a coefficient much smaller than sliding friction, about 0.01 for a car tyre.
- **Lubrication** separates surfaces by a film of fluid and lowers $\mu$ to about 0.01 or less.

**Drag.**

$$F_d = \tfrac12 \rho C_d A v^2 \quad (\text{high Reynolds number}), \qquad F_d = 6\pi\eta r v \quad (\text{Stokes, slow flow})$$

The first applies at high speeds, where the fluid's inertia matters, the second for small, slow objects such as dust in air or a bead in syrup ([[dimensional-analysis]] explains the choice using the Reynolds number). $C_d$ depends on shape: roughly 1.0 for a flat plate facing the flow, about 0.5 for a sphere, 0.3 for a car and 0.04 for a streamlined body. A golf ball's dimples make the flow turbulent earlier and cut drag at high speed (the "drag crisis").

**Power.** Drag power is $F_d v \propto v^3$, so doubling a car's speed multiplies the power to beat drag by eight. This is why fuel use climbs at motorway speeds.

**Where AI meets it.** Friction is one of the hardest numbers for robots and simulators. A simulator needs a value for $\mu$, which is rarely known and varies with dust and wear. OpenAI's robotic hand that solved a Rubik's cube (Akkaya and colleagues, 2019) was trained in simulation with friction, mass and other values randomly varied, so that the learned policy would cope with the real hand ([[robotics]]). This is a case of the "reality gap". The physics is an old model, and AI is used to be safe against its errors.

?? Why does drag power rise with the cube of speed?
- Because drag force is constant.
- *Drag force rises with speed squared, and power is force times speed.
- Because friction disappears at high speed.
- Because the fluid gets denser.
>> $F_d \propto v^2$ and $P = F_d v$, so $P \propto v^3$.

## 5
**Open problems in the field.**

- **Why is ice slippery?** The old idea was that pressure melts it, but the pressures needed are far too large. Later accounts point to a thin liquid-like layer at the surface, or to heat made by sliding itself. Physicists still disagree about how much each contributes at different temperatures.
- **Friction at the atomic scale.** Mate and colleagues (1987) used an atomic force microscope to show stick-slip friction between single atoms. Under special conditions, such as graphite or sulphide layers, friction almost vanishes ("superlubricity"), and the questions are how well it survives on large scales, and how to use it.
- **Friction in earthquakes and in granular flows**, such as landslides and sand, is hard to predict, and the standard rate-and-state laws (Dieterich, Ruina, 1970s-80s) are empirical.
- **Turbulent drag.** Predicting and cutting turbulent drag on aircraft and ships is a major open problem, linked to the unsolved question of how turbulence works.

**Landmark works.** Amontons (1699) and Coulomb (1785) gave the first laws, Stokes (1851) the slow-flow drag law, and Bowden and Tabor (1950) the explanation by tiny contacts.

**In its meeting with AI.** Machine learning is used to speed up fluid simulation and to propose lower-drag shapes, and to find lubricants and coatings by screening many materials. A recurring issue is the trust placed in a learned surrogate for turbulent flow, which can be quick and wrong outside the cases it was trained on. A parallel issue in robot learning is how to make a policy tolerant of unknown friction.

Open: a first-principles theory of friction that predicts coefficients from the materials, and a reliable way to model turbulence cheaply.

?? What explains why friction depends on the load but hardly on the apparent contact area?
- The surfaces are perfectly smooth.
- *Real surfaces touch only at tiny peaks, and the total real contact area grows in proportion to the load.
- Air pressure holds the surfaces together.
- Heavier objects are smoother.
>> Bowden and Tabor showed that the real area of contact, not the apparent one, controls the friction.

@@ gravity-weight
say: Gravity pulls masses together, and weight is the pull of a planet on an object.
mixup: Mass and weight are not the same. Mass is how much matter an object has and stays the same everywhere, while weight is a force that depends on where you are, which is why an astronaut has the same mass on the Moon but a much smaller weight.
real: In 1797 and 1798 the English scientist Henry Cavendish used a delicate torsion balance, with two small lead balls pulled sideways by two large ones, to measure the tiny attraction between ordinary objects. From it he worked out the density of the Earth, about 5.45 times that of water. Later scientists turned his result into a value of the gravitational constant G, which Cavendish himself never wrote down.

## 1
Drop a pen and it falls. Throw a ball up and it comes down. Every object near the Earth is pulled towards it. That pull is **gravity**.

But gravity is not only about the Earth. Any two things with mass pull on each other. You pull on the Earth too, and it pulls on you. The Earth pulls far harder only because it is so much bigger.

The pull of the Earth on you is your **weight**. You feel it when you stand on scales. On the Moon, which is smaller, the pull is about one sixth as strong, so you would weigh much less and bounce easily. But you would still be made of the same amount of stuff. That "amount of stuff", your **mass**, would not change at all.

?? On the Moon, what changes about an astronaut: mass, weight, or both?
- Both stay the same.
- *The weight is smaller, and the mass is the same.
- The mass is smaller, and the weight is the same.
- Both become zero.
>> Mass is the amount of matter; weight is the pull of gravity, which depends on the planet.

## 2
**Gravity** is the attractive force between any two masses. Newton's law of gravitation says that its size is

$$F = \frac{G m_1 m_2}{r^2}$$

with $G = 6.67 \times 10^{-11}\ \text{N m}^2/\text{kg}^2$. Double the distance and the force falls to a quarter.

**Mass** is measured in kilograms ([[units-si]]) and tells you how much matter there is, and how hard an object is to accelerate. **Weight** is the gravitational force on it, measured in newtons:

$$W = mg$$

where $g$ is the **gravitational field strength**: about 9.8 N/kg on the Earth's surface (the same as 9.8 m/s² of free-fall acceleration), 1.6 N/kg on the Moon and 3.7 N/kg on Mars.

**What it is not.** Weight is not mass, and gravity does not stop in space. Astronauts on the space station are not beyond gravity: gravity there is about 90% as strong as on the ground. They float because they and the station are in free fall together.

**Why it matters today.** Scales, rockets and tide tables all depend on how gravity pulls on mass, and astronauts feel the difference between mass and weight.

**How to think about it.** Mass is what you are made of; weight is what the world does to you. Gravity is a force, so Newton's laws apply to it ([[newton-laws]]). It also does work when things are lifted or dropped ([[potential-energy]]), shapes the paths of thrown objects ([[projectiles]]) and holds planets in orbit ([[gravity-orbits]]).

?? A person has a mass of 60 kg. About what is their weight on the Earth?
- 60 N
- *About 590 N
- 6 N
- 60 kg
>> $W = mg = 60 \times 9.8 \approx 588$ N.

## 3
**Example 1: Moon and Earth.** A 60 kg person.

| Place | $g$ (N/kg) | Weight | Mass |
|---|---|---|---|
| Earth | 9.8 | 588 N | 60 kg |
| Moon | 1.6 | 96 N | 60 kg |
| Mars | 3.7 | 222 N | 60 kg |

**Example 2: why $g$ is 9.8.** Use the Earth's mass $M = 5.97 \times 10^{24}$ kg and radius $R = 6.37 \times 10^{6}$ m:

$$g = \frac{GM}{R^2} = \frac{6.67 \times 10^{-11} \times 5.97 \times 10^{24}}{(6.37 \times 10^6)^2} = \frac{3.98 \times 10^{14}}{4.06 \times 10^{13}} \approx 9.8\ \text{N/kg}$$

**Example 3: the space station.** It flies about 400 km up, so $r \approx 6.77 \times 10^6$ m. Then

$$g = 9.8 \times \left(\frac{6.37}{6.77}\right)^2 \approx 8.7\ \text{N/kg}$$

Gravity is still nearly 90% of the ground value. The astronauts feel weightless because they fall freely along with the station.

**Example 4: the same fall for all.** A feather and a hammer have different masses, but the acceleration is $g$ for both: the pull $mg$ is proportional to the mass, which cancels in $a = F/m$. On the Moon in 1971 Apollo 15 commander David Scott dropped a hammer and a feather together, and they hit the ground together because there is no air.

?? Roughly how strong is gravity on the space station compared with the ground?
- Zero.
- About a tenth.
- *About 90%.
- Twice as strong.
>> At 400 km up, the distance from the Earth's centre has grown by only about 6%, so $g$ falls by about 12%.

## 4
**Under the hood (specialist).** Two different ideas of "mass" meet here. **Inertial mass** is how strongly an object resists acceleration ($F = ma$). **Gravitational mass** is how strongly it feels and makes gravity. That the two are equal to extraordinary precision is why all objects fall alike. Eötvös (about 1900) tested this with a torsion balance, and the MICROSCOPE satellite (2017 and 2022 results) confirmed it to about one part in $10^{14}$ in 2017 and a few parts in $10^{15}$ in 2022. Einstein made it the starting point of general relativity ([[general-relativity]]).

**Weight is not always $mg$.** What a scale reads is the support force, so it changes with:

- **place**: $g$ is about 9.78 N/kg at the equator and 9.83 at the poles, from the Earth's spin and shape,
- **height**: it falls as $1/r^2$,
- **acceleration**: in a lift speeding upwards you read more, in free fall you read zero ("apparent weight").

**Measuring $G$.** Cavendish-style balances measure $G$ in the lab. $G$ is the least precisely known of the major constants, with a relative uncertainty around $10^{-5}$ (and results from different experiments disagree more than their stated errors). Gravity is weak: the force between two 1 kg masses 1 m apart is about $6.7 \times 10^{-11}$ N.

**Field and potential.** Near a planet the field is $g(r) = GM/r^2$, pointing to its centre. A uniform field is the model that makes [[projectiles]] simple. Energy to lift a mass is $mgh$ ([[potential-energy]]), which only works for heights much smaller than the planet's radius.

**Shell theorem.** Newton proved that a uniform sphere pulls as if all its mass were at its centre, and that inside a hollow shell there is no net pull. This is why a planet can be treated as a point at large distance.

**Limits.** Newton's law fails for strong fields and high speeds. The orbit of Mercury and the bending of light by the Sun need general relativity, and gravitational waves ([[gravitational-waves]]) are a prediction of it.

?? Why does a scale read zero in free fall even though gravity still acts?
- Gravity switches off.
- *The scale measures the support force, and in free fall nothing supports the object.
- The scale breaks.
- Mass becomes zero.
>> Apparent weight is the contact force, which vanishes when everything falls together.

## 5
**Open problems in the field.**

- **A quantum theory of gravity.** General relativity describes gravity as the curvature of spacetime, and quantum theory describes everything else. They have not been combined into one tested theory. String theory and loop quantum gravity are leading proposals, and neither has been confirmed by experiment.
- **The value of $G$.** Li and colleagues (2018) measured $G$ with two independent methods in the same laboratory and got values that differed by about 0.005% (45 parts per million), each with small stated errors. Why different measurements disagree is unresolved.
- **Dark matter and dark energy.** Galaxies rotate faster than visible matter can explain. The main account is unseen matter; an alternative, modified gravity, remains a minority view that is still tested. These effects make up most of the contents of the universe.
- **Does antimatter fall the same way?** The ALPHA experiment at CERN (2023) observed antihydrogen atoms falling and found that they fell downwards, as expected, but measurements are not yet precise.

**Landmark works.** Newton (1687) gave the law of universal gravitation, Cavendish (1798) weighed the Earth in effect, and Einstein (1915) offered the new picture.

Open: how gravity works at the smallest scales, and why the measured values of its strength are not in agreement.

?? What did the ALPHA experiment at CERN (2023) observe?
- Antihydrogen atoms falling upwards.
- *Antihydrogen atoms falling downwards, as ordinary matter does, though not yet precisely.
- That gravity does not act on atoms.
- That the Moon is made of antimatter.
>> The result is consistent with antimatter feeling gravity like matter, but the test is still coarse.

@@ projectiles
say: A thrown object moves steadily sideways while gravity pulls it down, tracing a curved path.
mixup: The sideways and downward motions do not interfere. A ball fired sideways falls just as fast as one dropped, and there is no force pushing it forwards once it leaves the hand, only gravity pulling it down.
real: The US Army needed firing tables, lists of how to aim a gun to hit a target at a given distance, and working them out by hand was slow, since air resistance made the paths awkward. During the Second World War this led to the construction of ENIAC, one of the first electronic general-purpose computers, which was completed in 1945 at the University of Pennsylvania. Firing tables were its purpose, but its first practical job, in December 1945, was a Los Alamos feasibility study connected with the hydrogen bomb.

## 1
Toss a ball to a friend. It does not go in a straight line. It rises, slows at the top, and falls in a smooth curve. Now think about a ball rolling off the edge of a table. It does not go straight out and then drop. It curves down as it goes.

The key idea is that two things happen at once and they do not affect each other. Sideways, the ball keeps moving at the speed it left your hand. Downwards, gravity pulls it faster and faster. Put the two together and you get a curve.

That is why a ball dropped from a table and a ball flicked sideways off the same table hit the floor at the same moment. The sideways ball goes further, but it does not stay up any longer. Anything thrown and then left to gravity is a **projectile**.

?? A ball is dropped from a table, while another rolls off the edge sideways at the same instant. Which hits the floor first (ignoring air)?
- The dropped one.
- The one rolling sideways.
- *They land together.
- It depends on the weights.
>> Falling depends only on the downward motion, which is the same for both.

## 2
A **projectile** is an object moving under gravity alone, after the launch. The ideal model has three assumptions: no air resistance, constant gravity ($g = 9.8\ \text{m/s}^2$ downwards), and a flat Earth ([[models-in-physics]]).

The trick is to split the motion into two independent parts ([[scalars-vectors]]):

- **Horizontal**: no force, so **constant velocity**. $x = v_x t$.
- **Vertical**: gravity, so **constant acceleration downwards** ([[acceleration]], [[gravity-weight]]).

The path is a **parabola**. At the top, the vertical velocity is zero for an instant, but the horizontal velocity is not, so the object is still moving.

**What it is not.** The ball is not pushed forwards by a leftover "force of the throw". After the hand lets go, the only force (in the ideal model) is gravity. And a heavy object does not fall faster than a light one in this model.

**Why it matters today.** Sports, fountains, artillery tables and video game physics all use the sideways-and-falling picture of a thrown object.

**How to think about it.** Imagine a film of the ball seen from straight above, and another seen from the side. The first shows steady speed, the second shows the up-and-down motion of a ball thrown straight up. The real flight is the two films combined. Air resistance ([[friction-drag]]) shortens real paths, and a projectile fired fast enough would never land at all, but circle the planet ([[gravity-orbits]]).

?? At the very top of its flight, a projectile has
- zero velocity.
- zero acceleration.
- *zero vertical velocity but still its horizontal velocity, and still gravity's acceleration.
- no weight.
>> Only the vertical part is momentarily zero; gravity keeps acting throughout.

## 3
**Example 1: off a cliff.** A ball is thrown horizontally at 10 m/s from a cliff 20 m high.

- Fall time, from $h = \tfrac12 g t^2$: $t = \sqrt{2 \times 20/9.8} \approx 2.0$ s.
- Horizontal distance: $x = 10 \times 2.02 \approx 20$ m.
- Vertical speed on landing: $v_y = gt \approx 19.8$ m/s.
- Landing speed: $\sqrt{10^2 + 19.8^2} \approx 22.2$ m/s, at an angle of $\tan^{-1}(19.8/10) \approx 63^\circ$ below the horizontal.

**Example 2: kicked at an angle.** A ball is kicked at 20 m/s at 30 degrees above the ground.

| Part | Calculation | Value |
|---|---|---|
| Horizontal speed | $20 \cos 30^\circ$ | 17.3 m/s |
| Vertical speed | $20 \sin 30^\circ$ | 10 m/s |
| Time of flight | $2 \times 10/9.8$ | 2.04 s |
| Range | $17.3 \times 2.04$ | 35.3 m |
| Maximum height | $10^2/(2 \times 9.8)$ | 5.1 m |

**Example 3: which angle goes furthest?** The range is $R = v^2 \sin 2\theta / g$. The sine is biggest when $2\theta = 90^\circ$, so $\theta = 45^\circ$, giving $R = 400/9.8 \approx 40.8$ m. Angles that add to 90 degrees, such as 30 and 60, give the same range, but 60 degrees goes higher and stays up longer.

?? Using the 30-degree kick, what is the ball's vertical velocity at the top of its flight?
- 10 m/s
- 17.3 m/s
- *0 m/s
- 20 m/s
>> At the top the upward motion has just ended, and only the horizontal part remains.

## 4
**Under the hood (specialist).** For launch speed $v_0$ at angle $\theta$ from the origin:

$$x(t) = v_0 \cos\theta\; t, \qquad y(t) = v_0 \sin\theta\; t - \tfrac12 g t^2$$

Eliminating $t$ gives the parabola

$$y = x\tan\theta - \frac{g\, x^2}{2 v_0^2 \cos^2\theta}$$

**Launch from height.** If launched from height $h$, the best angle is below 45 degrees: $\tan\theta = v_0 / \sqrt{v_0^2 + 2gh}$. Shot-putters release about 2 m up and the best angle is about 42 degrees, and in practice about 35 to 38 since athletes cannot throw as hard at steep angles.

**Adding drag.** With air resistance, the equations $\ddot{\mathbf{r}} = \mathbf{g} - k|\mathbf{v}|\mathbf{v}$ have no neat closed form, so they are solved numerically ([[numerical-methods]]).

```python
import numpy as np
g, k, dt = 9.8, 0.01, 0.001            # k = drag per unit mass (1/m)
pos = np.array([0.0, 0.0]); vel = 30 * np.array([np.cos(0.7), np.sin(0.7)])
while pos[1] >= 0:
    acc = np.array([0, -g]) - k * np.linalg.norm(vel) * vel
    vel += acc * dt                     # Euler step (use RK4 for accuracy)
    pos += vel * dt
print(pos[0])                           # range with drag
```

Drag makes the path steeper on the way down than on the way up, shortens the range and lowers the best angle to about 30 to 40 degrees for a fast ball.

**Other corrections.** Spin gives lift sideways (the Magnus effect, as in a curving football), and for long-range shells the Earth's rotation deflects the path (the Coriolis effect). The flat-Earth assumption fails once the range approaches the planet's size: then paths are pieces of ellipses, the same orbits as planets ([[gravity-orbits]]).

**Where AI meets it.** Game engines use these equations every frame, and learning agents are often tested in simulated worlds that follow them. A robot that throws must work out the speed and angle for a target: TossingBot (Zeng and colleagues, 2019) combined a physics-based calculation of the throw with a learned correction for things the ideal model ignores, such as the shape and grip of an object ([[robotics]]). Video models are also tested on whether the paths they draw for thrown objects are parabolas ([[intuitive-physics]]). The ideal projectile is a good test case because the right answer is known exactly.

?? Why does air resistance usually lower the best launch angle below 45 degrees for a fast ball?
- Because gravity gets stronger.
- *Drag costs more speed on a longer, higher flight, so a flatter, shorter-in-time path wins.
- Because the ball becomes heavier.
- Because the horizontal velocity is constant.
>> Drag acts for longer on a high path and slows the horizontal motion, so a lower angle goes further.

## 5
**Open problems in the field.**

- **Chaotic and complex flight.** Spinning, tumbling objects such as a rugby ball, a frisbee or a javelin have flight paths that depend sensitively on spin and air flow. Computing them accurately remains hard.
- **Trajectory under real conditions.** Long-range shooting, ballistic missiles and space debris need models of wind, spin, changing air density and the Earth's rotation. For small satellites in low orbit, thin air changes the path by amounts that matter over months.
- **Teaching.** Studies of student ideas, such as the work of McCloskey and colleagues (1980s), found that many people, even after courses, believe a thrown ball carries a "force of the throw". Clement (1982) found similar ideas among engineering students.

**Landmark works.** Galileo (1638) showed that the path is a parabola, by combining steady horizontal motion with accelerated fall. Newton (1687) put the idea into a picture: fire a cannon from a mountain, faster and faster, until the ball goes right round the Earth.

**In its meeting with AI.** Several research groups have tested whether neural networks, including video-generating models, produce plausible projectile paths, with mixed results: the models often capture the look of motion without obeying exact mechanics. Others combine known physical laws with learning, as in TossingBot, so that the physics supplies the baseline and learning handles what the formulas miss. Whether a system can discover the parabola from video alone, as Galileo did from careful observation, is a topic of ongoing research ([[world-models]]).

Open: how best to blend exact physical models with learned corrections, and what a machine has to understand to predict a throw.

?? What did McCloskey and colleagues find about people's ideas on thrown objects?
- Everyone understands projectile motion.
- *Many people believe a thrown ball carries a "force of the throw", even after physics courses.
- Nobody believes in gravity.
- People think balls curve upwards.
>> Many hold a pre-Newtonian idea that a moving object needs a continuing force.
