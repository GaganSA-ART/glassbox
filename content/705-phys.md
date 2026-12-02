@@ resistance-ohm
say: For many materials the current is proportional to the voltage, and the ratio of voltage to current is the resistance, which turns electrical energy into heat.
mixup: Resistance is not used up or "stored" by a wire, and Ohm's law is not a law of nature that everything obeys. It is a good description of metals and resistors at steady temperature; diodes, bulb filaments and many other parts do not follow it.
real: Georg Ohm, a schoolteacher in Germany, published his law in 1827 after measuring how much current different lengths and thicknesses of wire carried. His book was received with little enthusiasm, and many older German physicists were not persuaded by its mathematical approach. Recognition came later, including the Royal Society's Copley Medal in 1841, and the unit of resistance, the ohm, now carries his name.

## 1
Picture water pushed through a pipe. A wide, smooth pipe lets water flow easily. A narrow pipe stuffed with sand fights back, and you need a stronger push to get the same flow.

A wire is a pipe for electric charge. The push is the **voltage**. The flow is the **current**. How much the wire fights back is its **resistance**.

When charge squeezes through a hard-to-pass wire, it bumps into the atoms of the metal and shakes them. That shaking is heat. This is why a thin wire gets hotter than a thick one carrying the same current: the same charge has to squeeze through a narrower gap, so more of its energy turns into shaking atoms in each centimetre of wire.

The link between push, flow and fight-back has a name: **resistance**, and the rule that ties them together is **Ohm's law**.

?? Why does a thin wire heat up more than a thick wire carrying the same current?
- Thin wires hold more electricity.
- *A thin wire resists the flow more, so more energy turns into heat along its length.
- Thick wires push the current back out.
- Thin wires are always made of a different metal.
>> Less room for the charge means more bumping into atoms, and the bumping is the heat.

## 2
**Ohm's law** says that for many materials the current $I$ through a part is proportional to the voltage $V$ across it:

$$V = IR$$

The constant $R$ is the **resistance**, measured in ohms ($\Omega$). One ohm means one volt drives one ampere. Know any two of the three and you have the third.

**What sets the resistance of a wire.** Three things: the material, the length and the thickness.

$$R = \rho \frac{L}{A}$$

Here $\rho$ (rho) is the **resistivity**, a property of the material, $L$ is the length and $A$ is the cross-section. Doubling the length doubles the resistance. Doubling the area halves it.

**Heat.** The power turned to heat in a resistor is $P = IV = I^2 R$. Because the current is squared, doubling the current gives four times the heat.

**How to think about it.** Resistance is the answer to "how much voltage do I need to push this much current?" It builds on [[charge-current]]: you must know what voltage and current are first. It leads straight to [[series-parallel]], where you combine many resistances, and to [[electrical-power]], where $I^2R$ becomes the bill you pay for losses.

**What it is not.** It is not a quantity of stuff the wire holds. It is a ratio. And it is not constant for everything: it changes with temperature, and some parts, such as diodes, do not follow a straight line at all ([[diodes-transistors]]).

?? A current of 2 A flows through a 5 ohm resistor. What is the voltage across it?
- 2.5 V
- 7 V
- *10 V
- 0.4 V
>> $V = IR = 2 \times 5 = 10$ volts.

## 3
**A hand calculation: two wires, same current.** Take copper, whose resistivity is about $1.7 \times 10^{-8}\ \Omega\,\text{m}$. Two wires, each 10 m long, carry 10 A. One has a cross-section of 1 mm² ($10^{-6}$ m²). The other has a quarter of that, 0.25 mm².

| | Thick wire | Thin wire |
|---|---|---|
| Area $A$ | $1.0 \times 10^{-6}$ m² | $0.25 \times 10^{-6}$ m² |
| $R = \rho L / A$ | $0.17\ \Omega$ | $0.68\ \Omega$ |
| Voltage lost, $V = IR$ | 1.7 V | 6.8 V |
| Heat, $P = I^2 R$ | 17 W | 68 W |
| Heat per metre | 1.7 W/m | 6.8 W/m |

A quarter of the area gives four times the resistance and four times the heat. The thin wire also has less surface to lose that heat from, so it runs hotter than the table alone suggests. That is why wiring rules set a maximum current for each wire thickness: beyond it, the insulation can melt.

**Temperature matters.** For a metal, resistance rises as it warms, roughly by 0.4% per kelvin for copper. A hot wire resists a bit more, which makes it hotter still, though for a normal wire the effect settles quickly.

**Why a bulb filament breaks the simple picture.** A tungsten filament is thin and glows at about 2,500 degrees Celsius. Its resistance when hot is roughly ten times its resistance when cold, so Ohm's law with one fixed $R$ cannot describe the whole story. At switch-on the current surges, which is why old bulbs often fail at that moment.

?? Wire A and wire B are the same material and length. B has twice the cross-section of A. Compared with A, B has
- twice the resistance.
- the same resistance.
- *half the resistance.
- four times the resistance.
>> $R = \rho L / A$, so doubling $A$ halves $R$.

## 4
**Under the hood (specialist)**

**Where Ohm's law comes from.** The Drude model (1900) pictures conduction electrons as a gas, pushed by the field and knocked off course every so often. If an electron travels on average a time $\tau$ between collisions, the conductivity is

$$\sigma = \frac{n e^2 \tau}{m}$$

with $n$ the density of conduction electrons, $e$ their charge and $m$ their mass. Written for a point inside the material, Ohm's law is $\mathbf{J} = \sigma \mathbf{E}$, current density proportional to electric field. Resistivity is $\rho = 1/\sigma$. Real metals need quantum mechanics (electrons scatter off lattice vibrations and impurities, not off atoms like billiard balls), but the form survives.

**Temperature.** Over modest ranges, $\rho(T) \approx \rho_0 [1 + \alpha (T - T_0)]$ with $\alpha \approx 0.0039\ \text{K}^{-1}$ for copper. Resistance thermometers use this. Semiconductors go the other way: heating frees more carriers, so resistance falls ([[semiconductor-bands]]). At very low temperature, impurities set a floor, unless the material becomes a [[superconductors|superconductor]].

**Measuring.** A four-wire (Kelvin) measurement sends current through one pair of leads and reads the voltage with another pair, so lead resistance does not pollute a small reading.

**Where Ohm's law fails.**

| Part | Why it is not ohmic |
|---|---|
| Diode | Current rises exponentially with voltage |
| Filament | Resistance depends on temperature, which depends on current |
| Very thin films, strong fields | Carriers gain energy faster than they lose it |
| Superconductor | Resistance is zero below a critical temperature |

**Where AI meets it.** There is a specific, real link. A grid of programmable resistors can do a [[matrix]] multiplication in one step. Put the matrix entries in as conductances $G_{ij}$, apply the input vector as voltages $V_j$ along the rows, and by Ohm's law each cell passes a current $G_{ij} V_j$. Currents sharing a column add up automatically (the rule in [[circuits-analysis]]), so the column current is $\sum_j G_{ij} V_j$, one output of the product. Research groups have built such "analogue in-memory" chips for neural networks, hoping to avoid shuttling weights between memory and processor, which is where most of the energy goes ([[ai-chips]], [[power-efficiency]]). The analogy is tight, not loose, but real devices drift, are noisy and have limited precision, which is the main engineering problem.

?? In a resistor crossbar that multiplies a matrix by a vector, what does Ohm's law supply?
- The sum down each column.
- *The multiplication of each input voltage by its stored conductance.
- The training of the weights.
- The clock speed.
>> Each cell's current is conductance times voltage, and the adding comes from currents joining on a shared wire.

## 5
**The frontier**

**Why are some metals "strange"?** In ordinary metals, resistance at moderate temperatures grows with a power of $T$ that theory explains. Some materials, notably the copper-oxide superconductors above their critical temperature, show resistance that rises in a straight line with temperature over a huge range, in a way that suggests electrons scattering as fast as quantum mechanics allows. A review by Phillips, Hussey and Abbamonte (2022) lays out why this "strange metal" behaviour resists a standard explanation, and notes that it may be tied to the same physics as high-temperature superconductivity. It remains unsolved.

**What is the limit of a metal's resistance?** The old Ioffe-Regel idea says a normal metal stops making sense when electrons scatter after travelling about one atomic spacing. Some materials seem to carry current beyond that "bad metal" limit. Whether current is carried by electron-like objects in such materials is debated.

**Analogue computing with resistances.** Ambrogio and colleagues (2018) trained a neural network on hardware that used arrays of memory devices as adjustable resistances, reaching accuracy comparable to a standard computer on small image-recognition tasks, with projected gains in speed and energy for the arithmetic. Scaling this up needs devices that are uniform, stable over years, and tolerate being updated millions of times. Whether analogue arrays can beat digital chips on large modern models, once conversions between analogue and digital are counted, is open.

**Open questions.**

- A theory of strange metals that predicts, not just describes.
- Resistance in the smallest wires, where a few atoms matter.
- Analogue hardware that stays accurate as it ages.

?? What is a "strange metal"?
- A metal that has no resistance.
- A metal that does not conduct electricity.
- *A metal whose resistance rises in a straight line with temperature in a way standard theory does not explain.
- Any metal that glows when heated.
>> Strange metals break the usual picture of electrons scattering, and theorists do not yet agree on why.

@@ series-parallel
say: Components in a line share one current, while components on branches share the same voltage.
mixup: Parallel does not mean "side by side on a drawing" and series does not mean "close together". It is about how the current can travel: one path through every part (series) or several separate paths (parallel). Adding resistors in parallel makes the total resistance smaller, not larger.
real: Many older strings of Christmas lights were wired in series: about 50 small bulbs, each taking roughly 2.4 volts of a 120 volt supply. When one filament burned out, the whole string went dark and you had to test each bulb. Manufacturers later added a thin shunt wire inside each bulb that closes the gap when its filament fails, so the rest stay lit. Mains sockets in a house are wired in parallel, so each lamp gets the full voltage whatever the others do.

## 1
Imagine a line of children passing buckets of water along one path. If one child drops out, the whole chain stops. Every child handles the same stream of buckets. That is a **series** circuit: one path, so one flow shared by everything on it.

Now imagine a river that splits into three channels. Each channel is its own route, and blocking one channel leaves the others flowing. Every channel starts and ends at the same two points, so each sees the same drop in height. That is a **parallel** circuit.

Old fairy lights are the line of children. One burnt-out bulb breaks the path, and everything stops. The lamps in your house are the river with channels: each lamp is on its own branch, so one bulb failing leaves the others untouched.

In series, parts share the same **current**. In parallel, parts share the same **voltage**.

?? One bulb in a string of old fairy lights fails and all the lights go out. The bulbs were wired
- in parallel.
- *in series.
- in a mixture of loops that all lead to ground.
- without a power source.
>> A series circuit has one path, so breaking it anywhere stops the current everywhere.

## 2
**Series**: parts are joined end to end. The same current $I$ flows through each. The voltages across the parts add up to the supply voltage. Resistances add:

$$R_{\text{total}} = R_1 + R_2 + \dots$$

**Parallel**: parts are joined across the same two points. Each gets the same voltage $V$. The currents in the branches add up to the total current. The total resistance follows

$$\frac{1}{R_{\text{total}}} = \frac{1}{R_1} + \frac{1}{R_2} + \dots$$

so the total is always *less* than the smallest branch. More paths mean easier flow.

**Why it matters.** House sockets are parallel so each device gets full voltage and works alone. Safety fuses and switches go in series with what they protect, so that breaking the path stops everything. Batteries go in series to raise the voltage, or in parallel to give more current for longer.

**How to think about it.** Ask one question: can the current take more than one route? If every charge must pass through the part, it is in series. If the charge can choose, it is in parallel. This applies [[resistance-ohm|Ohm's law]] to each piece. And once circuits mix both patterns in ways that cannot be split into simple groups, you need the more general method in [[circuits-analysis]].

**What it is not.** Series versus parallel is about current paths, not about physical layout. A circuit drawn as a neat row can be parallel, and a messy loop can be series.

?? Two identical 10 ohm resistors are connected in parallel. What is the total resistance?
- 20 ohms
- 10 ohms
- *5 ohms
- 100 ohms
>> $1/R = 1/10 + 1/10 = 2/10$, so $R = 5$ ohms, less than either one.

## 3
**One supply, two resistors, both ways.** A 12 V battery and two resistors: $R_1 = 4\ \Omega$ and $R_2 = 12\ \Omega$.

**In series.**

1. Total resistance: $4 + 12 = 16\ \Omega$.
2. Current: $I = 12 / 16 = 0.75$ A, the same through both.
3. Voltage across each: $V_1 = 0.75 \times 4 = 3$ V and $V_2 = 0.75 \times 12 = 9$ V. They add to 12 V.

The bigger resistor takes the bigger share of the voltage.

**In parallel.**

1. Each resistor sees the full 12 V.
2. Currents: $I_1 = 12/4 = 3$ A and $I_2 = 12/12 = 1$ A.
3. Total current: $3 + 1 = 4$ A.
4. Total resistance: $12 / 4 = 3\ \Omega$, which matches $1/R = 1/4 + 1/12 = 4/12$.

The smaller resistor takes the bigger share of the current.

| | Series | Parallel |
|---|---|---|
| Same for each part | Current | Voltage |
| Adds up | Voltages | Currents |
| Total resistance | Larger than any part | Smaller than any part |
| One part fails open | Everything stops | Others keep going |

**Fairy lights with numbers.** A string of 50 identical bulbs on 120 V in series gives each bulb 120/50 = 2.4 V. If one is removed, the gap carries no current, so none of the 50 light. In parallel on 120 V, you would need bulbs designed for the full 120 V.

?? In the series case above, why does the 12 ohm resistor have a larger voltage than the 4 ohm one?
- Because it is closer to the battery.
- *The same 0.75 A passes through both, and $V = IR$ is bigger for the larger $R$.
- Because voltage is always shared equally.
- Because it carries more current.
>> The current is equal, so voltage is proportional to resistance.

## 4
**Under the hood (specialist)**

**Dividers.** Two of the most used circuits in electronics are built from these rules. A **voltage divider** puts two resistors in series and takes the output from the middle:

$$V_{\text{out}} = V_{\text{in}} \frac{R_2}{R_1 + R_2}$$

A **current divider** shares current between parallel branches in inverse proportion to resistance. Dividers set bias points, read sensors (a thermistor in a divider turns temperature into a voltage) and scale signals into the range an analogue-to-digital converter accepts. A divider only behaves if what you connect to its output draws little current, because that load is in parallel with $R_2$.

**Battery packs.** Cells are described as "xSyP": $x$ in series, $y$ in parallel. A pack of lithium-ion cells with 3.6 V nominal and 3 Ah each, arranged 13S4P, has a nominal voltage $13 \times 3.6 = 46.8$ V and capacity $4 \times 3 = 12$ Ah, so about 560 Wh. Series strings need **balancing**, since one weak cell hits its voltage limit first and ends the charge for the whole string. Parallel cells settle to the same voltage, but a shorted cell can be fed by all its neighbours at once, which is why fuses and thermal design matter.

**Failure modes.**

- Series: an open circuit anywhere stops everything. Fuses use this on purpose.
- Parallel: a short circuit on one branch drags the shared voltage down and draws huge current from the supply.
- Mixed: heat from one branch can change a neighbour's resistance, so currents shift.

**A tiny solver.** Combining resistances in code is just the formulas:

```python
def series(*r):   return sum(r)
def parallel(*r): return 1 / sum(1 / x for x in r)

print(series(4, 12))      # 16
print(parallel(4, 12))    # 3.0
```

**Effective resistance.** For any network, the resistance between two chosen nodes is its "effective resistance". It reduces to series and parallel only for simple networks. For a general one it comes from the matrix methods in [[circuits-analysis]], and it has been studied as a distance between points on a graph (Klein and Randic, 1993).

?? A 13S4P pack uses 3.6 V, 3 Ah cells. What is its nominal capacity?
- 3 Ah
- *12 Ah
- 39 Ah
- 46.8 Ah
>> Cells in parallel add capacity: 4 cells at 3 Ah give 12 Ah, while the 13 in series set the voltage.

## 5
**The frontier**

**Resistor networks as mathematics.** Series and parallel rules solve small networks, but what is the resistance between two points of an infinite grid of 1 ohm resistors? It can be found with a lattice Green's function (a tool from the theory of fields). Known results exist for square, triangular and other lattices, and the topic is a standing source of exact results. Klein and Randic (1993) showed that effective resistance behaves as a true distance on a graph, which let chemists and mathematicians use it to compare network structures.

**Where it reaches machine learning.** Effective resistance between nodes measures how many routes join them. Black and colleagues (2023) used it to study "over-squashing" in graph neural networks, where information from many distant nodes must be squeezed through a few connections. Nodes joined by few routes have high effective resistance, and that is where information gets lost. The mapping is a real mathematical equivalence for the idea, though a neural network has no voltage.

**Large battery systems.** Arrays of thousands of cells in series and parallel behave differently from small ones. Small differences in resistance between cells make some carry more current and age faster. How best to monitor and balance very large packs, and how to stop one failing cell from spreading heat to its neighbours, is an active engineering and research topic.

**Open questions.**

- Exact resistances for irregular, disordered networks.
- Predicting how a damaged network redistributes current.
- Battery pack designs that keep ageing cells from dragging the rest down.

?? What is "effective resistance" between two nodes of a network?
- The resistance of the thickest wire between them.
- The sum of all resistors in the network.
- *The single resistance that would pass the same current for the same voltage across those two nodes.
- The resistance of the battery.
>> It replaces everything in between with one equivalent resistor, however complicated the network.

@@ electric-fields
say: A charge fills the space around it with a field that pushes on other charges.
mixup: A field is not just a way to draw pictures. Field lines are a drawing aid, but the field itself carries energy and momentum and can travel as a wave. Also, a charge does not push on itself: the field you meet at a point comes from the other charges.
real: In the 1830s and 1840s Michael Faraday, who had little formal mathematics, imagined "lines of force" filling the space around magnets and charges, and he used iron filings to make the magnetic ones visible. Many physicists doubted that empty space could hold anything. James Clerk Maxwell later turned Faraday's lines into equations, and the idea of a field became one of the central ideas of physics.

## 1
Rub a balloon on your hair and it sticks to the wall. Nothing touches it. Something reaches across the gap and pulls.

Think of a heavy ball sitting on a stretched rubber sheet. It makes a dip. Roll a marble nearby and it curves towards the dip, without ever touching the ball. The dip is a handy picture of what a charge does to the space around it.

An electric charge changes the space around itself so that any other charge placed nearby feels a push or pull. That changed space is the **electric field**. The charge does not have to reach out. It sets up the field, and the field acts on whatever sits there.

The balloon, your hair and the wall are all charges setting up fields. The marble is only a picture: space is not rubber, and the field exists whether or not you bring a second charge to test it.

?? How can one charge push on another with nothing between them?
- It sends out tiny solid balls.
- *It sets up a field in the space around it, and the second charge feels the field where it sits.
- It cannot, so the effect must be an illusion.
- The charges must be connected by an invisible wire.
>> The field is a property of space around the charge, so the second charge reacts to what is at its own location.

## 2
**The electric field** at a point is the force that a small positive test charge would feel there, per unit of charge:

$$\mathbf{E} = \frac{\mathbf{F}}{q}$$

It is measured in newtons per coulomb, or equivalently volts per metre. It has a size and a direction, so it is a vector. The force on any charge $q$ placed in a field $\mathbf{E}$ is $\mathbf{F} = q\mathbf{E}$.

**A single point charge.** The field of a charge $Q$ at distance $r$ points away from $Q$ if it is positive, towards it if negative, and its size is

$$E = \frac{k Q}{r^2}, \qquad k \approx 9 \times 10^9\ \text{N m}^2/\text{C}^2$$

Twice as far away means a quarter of the field. Fields of several charges **add** as vectors.

**Where you meet it.** Touchscreens sense a finger because it disturbs the field between tiny electrodes. Photocopiers and laser printers move charged powder with fields. Lightning rods use the way a pointed conductor concentrates the field to give a strike a safe path to ground.

**How to think about it.** A field turns "action at a distance" into "action here", where the field is. This builds on [[static-charge]], which tells you charges exist and push, and on [[newton-laws]], because the field is defined through a force. It leads to [[capacitors]] (energy stored in a field) and to [[maxwell]] (how fields change and travel).

**What it is not.** It is not a substance you can bottle, and it is not the same as voltage, though they are linked: the field is how fast voltage changes with distance.

?? If you move twice as far from a point charge, the field becomes
- twice as large.
- half as large.
- *a quarter as large.
- unchanged.
>> The field falls with the square of distance, $E \propto 1/r^2$.

## 3
**Worked example: field and force.** A tiny sphere carries $Q = 1\ \text{nC}$ ($10^{-9}$ C). Find the field 0.10 m away, then the force on a second charge of $2\ \text{nC}$ placed there.

1. Field: $E = kQ/r^2 = (9 \times 10^9)(10^{-9}) / (0.10)^2 = 9 / 0.01 = 900\ \text{N/C}$, pointing away from the sphere.
2. Force: $F = qE = (2 \times 10^{-9})(900) = 1.8 \times 10^{-6}\ \text{N}$, a push away, since both are positive.

That is under two micronewtons, about the weight of a speck of dust. Static forces feel strong in everyday life because rubbing can separate far more charge than 1 nC.

**Two plates.** Between two flat plates 1 cm apart with 100 V across them, the field is nearly the same everywhere in the gap:

$$E = \frac{V}{d} = \frac{100}{0.01} = 10{,}000\ \text{V/m}$$

**Sharp points.** Air breaks down, letting sparks through, at about 3 million V/m. A flat surface with a large voltage may be safe, but a sharp tip on the same surface can have a field several times higher right at the point, because field lines crowd together there. That crowding is why sparks jump to sharp corners. Lightning rods have traditionally been pointed for the same reason, though whether pointed tips work better than blunt ones has been debated.

**Field lines.** Draw arrows following the field direction. Lines start on positive charge and end on negative. Where lines crowd, the field is strong. They never cross, because the field has one direction at each point.

?? Two parallel plates 2 cm apart have 200 V across them. What is the field between them?
- 400 V/m
- 4,000 V/m
- *10,000 V/m
- 200 V/m
>> $E = V/d = 200 / 0.02 = 10{,}000$ V/m.

## 4
**Under the hood (specialist)**

**The field as a potential gradient.** In terms of the electric potential $V$, the field is its slope: $\mathbf{E} = -\nabla V$. Charges roll "downhill" in $V$. Two laws pin the field down:

$$\nabla \cdot \mathbf{E} = \frac{\rho}{\varepsilon_0}, \qquad \oint \mathbf{E} \cdot d\mathbf{A} = \frac{Q_{\text{enclosed}}}{\varepsilon_0}$$

The second form is **Gauss's law**: the total field flowing out of a closed surface depends only on the charge inside. For a symmetrical charge shape, this gives fields in one line without integration. In terms of $V$ it becomes Poisson's equation, $\nabla^2 V = -\rho/\varepsilon_0$ ([[pde-fields]]).

**Energy in the field.** The field stores energy with density $\tfrac{1}{2}\varepsilon_0 E^2$ per cubic metre. This is where the energy of a [[capacitors|capacitor]] lives.

**Fields are not instant.** If a charge moves, the field far away learns about it only after a delay set by the speed of light. Accelerating charges send out waves in the field ([[maxwell]], [[em-light]]). The simple $kQ/r^2$ formula holds for charges that are still or moving slowly.

**Solving real shapes.** For awkward geometries, engineers solve Poisson's equation numerically with the finite element method, cutting space into small cells and finding $V$ in each. Used for insulator design, chip wiring, touch sensors and particle detectors.

**Limits.** Classical fields work well until the scale of single quanta. The field of a point charge has infinite energy if you integrate down to zero radius, a puzzle for the classical electron that quantum theory handles by changing the rules, not by fixing the classical picture.

**Where AI meets it.** Neural networks have been used as fast approximate solvers for field problems. Physics-informed neural networks (Raissi, Perdikaris and Karniadakis, 2019) train a network so that its output both fits any measurements and obeys the governing equation, such as Poisson's, at many sample points. The equation acts as an extra loss term ([[loss]]). This can help when data are scarce, but for plain electrostatics on a clean geometry, mature finite-element solvers are usually faster and more accurate. The AI approach pays off mostly when the geometry or parameters change a lot and many fast guesses are needed.

?? In Gauss's law, what does the total flux of field through a closed surface depend on?
- The shape of the surface.
- *Only the charge enclosed inside it.
- The charge outside it.
- The temperature.
>> The flux equals the enclosed charge divided by $\varepsilon_0$, whatever the shape.

## 5
**The frontier**

**What is a field, really?** Classically, the field is a thing in its own right with energy. In quantum electrodynamics (QED), the electromagnetic field is a quantum field, and the push between charges is described as an exchange of photons. This is the best-tested theory in physics: calculations of the electron's magnetic properties agree with experiment to about a part in a trillion. Whether the "exchange" picture should be taken literally or only as a calculation tool is a matter of interpretation.

**Strong fields.** In fields strong enough, QED predicts that empty space itself can produce electron and positron pairs, the Schwinger effect (named after Julian Schwinger, 1951). The needed field, about $10^{18}$ V/m, is far beyond what laboratories can sustain, though ultra-intense lasers aim to reach the regime. It has not been seen directly.

**Fields from data.** Raissi and colleagues (2019) showed that networks can be trained to respect partial differential equations, opening a line of work on learning solutions to field problems. Open issues remain: networks can be hard to train for equations with sharp features, and accuracy guarantees are weaker than for traditional solvers. Neural operators (Li and colleagues, 2020) take a different route, learning a map from a whole input field, such as a material layout, to the output field, so one trained network can answer many cases quickly.

**Open questions.**

- How the field of a charge treats its own push on itself (the self-force problem), where the classical answer leads to infinities.
- Whether strong-field effects such as pair creation can be tested directly.
- When learned solvers can be trusted in design work.

?? What does a physics-informed neural network add to ordinary training?
- A larger dataset.
- *A loss term that penalises breaking the governing equation.
- A faster graphics card.
- A different kind of electric charge.
>> The equation itself is built into the loss, so the network is pushed to obey physics as well as fit data.

@@ capacitors
say: A capacitor stores energy by keeping opposite charges apart on two plates.
mixup: A capacitor is not a small battery. It stores energy in an electric field rather than in chemical reactions, its voltage falls steadily as it empties, and it normally holds far less energy for its size.
real: In 1745 and 1746, Ewald von Kleist in Germany and Pieter van Musschenbroek in Leiden independently found that a glass jar lined with metal could hold a strong electric charge. The Leyden jar, as it came to be called, was the first capacitor. A line of people holding hands was said to have been shocked all at once by one jar, a demonstration for audiences across Europe that charge could be stored and released in a burst.

## 1
Imagine two people standing on opposite sides of a trampoline, each pulling the fabric toward themselves. Pull harder and the fabric stretches more, storing energy that is released when you let go.

A capacitor does something like this with electric charge. It has two metal plates close together but not touching. Connect it to a battery and positive charge builds up on one plate and the same amount of negative charge on the other. The two opposite charges want to come together, but the gap stops them. They pull on each other across the gap, and that pull is stored energy.

Join the plates through a wire and the charges rush together all at once. That is how a camera flash gets a sudden burst of light from a small battery: the battery fills a capacitor slowly, then the capacitor dumps its energy through the flash tube in a few thousandths of a second.

?? Why can a camera flash produce a far stronger burst than its small battery could deliver directly?
- The battery is secretly much larger.
- *A capacitor collects energy slowly and releases it all at once.
- The flash makes its own electricity from light.
- The capacitor creates new energy.
>> A capacitor can be charged slowly and discharged quickly, so the power in the burst is much higher than the power going in.

## 2
A **capacitor** is two conductors separated by an insulator (a **dielectric**). Charge $Q$ on one plate and $-Q$ on the other produces a voltage $V$ between them. The two are proportional:

$$Q = CV$$

The constant $C$ is the **capacitance**, measured in farads (F). A bigger $C$ stores more charge for each volt. A farad is huge, so real parts are microfarads ($\mu$F), nanofarads or picofarads.

**Energy stored.**

$$E = \tfrac{1}{2} C V^2$$

**What sets C.** For two flat plates of area $A$ and gap $d$:

$$C = \varepsilon \frac{A}{d}$$

Bigger plates, closer together, with a better dielectric (higher $\varepsilon$) give more capacitance.

**What it does in circuits.** It passes quick changes and blocks steady current. It smooths a ripple, because it supplies current when the voltage dips and absorbs it when the voltage rises. It sets the timing in oscillators and filters.

**How to think about it.** A capacitor is a store for charge that stays in step with voltage. It needs [[electric-fields]], since the energy sits in the field between the plates, and [[charge-current]], since charging is a flow of charge. It meets resistors in timing circuits ([[resistance-ohm]]), and its ability to respond only to change connects to [[ac-power]] and to [[induction]].

**What it is not.** It is not a battery: it cannot hold its charge for days in normal use (leakage drains it), and its voltage drops straight away as energy is taken.

?? If you double the voltage across a capacitor, the stored energy becomes
- twice as large.
- *four times as large.
- half as large.
- unchanged.
>> Energy goes with the square of voltage: $\tfrac{1}{2}CV^2$.

## 3
**Worked example 1: size of a flat capacitor.** Two plates of area 1 cm² ($10^{-4}$ m²) are 0.1 mm ($10^{-4}$ m) apart in air, where $\varepsilon_0 \approx 8.85 \times 10^{-12}$ F/m.

$$C = \frac{(8.85 \times 10^{-12})(10^{-4})}{10^{-4}} = 8.85 \times 10^{-12}\ \text{F} = 8.85\ \text{pF}$$

Very small. To get microfarads from plates of manageable size, real capacitors roll up long foils or use materials with high $\varepsilon$ and extremely thin layers.

**Worked example 2: a camera flash.** A flash capacitor of 100 $\mu$F charged to 300 V:

$$E = \tfrac{1}{2} (100 \times 10^{-6})(300)^2 = 4.5\ \text{J}$$

Released in about 1 ms, the power is $4.5 / 0.001 = 4{,}500$ W. A small battery could not deliver that, but it can fill the capacitor over a few seconds at a fraction of a watt.

**Worked example 3: charging through a resistor.** Connect an uncharged capacitor to a supply $V_0$ through a resistor $R$. The voltage on the capacitor rises as

$$V(t) = V_0 \left(1 - e^{-t/RC}\right)$$

The product $RC$ is the **time constant**. With $R = 1\ \text{k}\Omega$ and $C = 100\ \mu$F, $RC = 0.1$ s. After 0.1 s the capacitor has reached 63% of $V_0$; after about 0.5 s, 99%. The curve is fast at first, because a big voltage gap drives a big current, and slows as the gap closes.

?? A 1 k$\Omega$ resistor charges a 100 $\mu$F capacitor. What is the time constant?
- 1 s
- 10 ms
- *0.1 s
- 100 s
>> $RC = 1000 \times 100 \times 10^{-6} = 0.1$ s.

## 4
**Under the hood (specialist)**

**Types and what they are good for.**

| Type | Typical range | Strength | Weakness |
|---|---|---|---|
| Ceramic | pF to tens of $\mu$F | Cheap, fast, tiny | Capacitance can fall under applied voltage (class II types) |
| Electrolytic | $\mu$F to mF | Lots of capacitance per volume | Polarised, ages, higher series resistance |
| Film | nF to $\mu$F | Stable, low loss | Bulky |
| Supercapacitor | farads | Huge capacitance, many cycles | Low voltage per cell (about 2.7 V), leaks |

**Real capacitors are not ideal.** Each one has a series resistance (ESR) and a small series inductance, so above a certain frequency it behaves like an inductor. That is why boards use several capacitor values side by side, covering different frequency ranges.

**Supercapacitors.** They store charge in a thin layer at the surface of porous carbon, a double layer only nanometres thick, so the plate area is enormous. Energy density is far below a battery's, but power delivery is high and they survive hundreds of thousands of cycles.

**Memory.** A DRAM bit is a tiny capacitor plus one transistor. A charged capacitor reads as 1, an empty one as 0. The charge leaks away in a fraction of a second, so every cell is read and rewritten ("refreshed") on a regular cycle of about 64 ms in standard parts. Flash memory is different: it traps charge on an insulated gate.

**Where AI meets it.** Two real connections. First, the high-bandwidth memory on AI accelerators ([[hbm]]) is stacked DRAM, so it stores weights as charge on capacitors and spends power refreshing them. Second, a large training job's power draw can swing quickly between compute-heavy and communication-heavy phases, and capacitors close to the chip, together with energy storage in the power system, absorb these swings so the rest of the supply sees a smoother load ([[ai-chips]], [[datacentres]]). The latter is a design pattern in power electronics, not a property of AI itself.

?? Why must DRAM be "refreshed"?
- The capacitors wear out after one use.
- *The charge stored on each tiny capacitor leaks away in a fraction of a second.
- The transistors forget their wiring.
- Refreshing makes the memory run faster.
>> Leakage drains the cell, so the stored bit is read and rewritten before it fades.

## 5
**The frontier**

**Energy density.** A capacitor can release energy far faster than a battery, but holds much less per kilogram. Research aims to raise the dielectric's strength and permittivity together, so more energy fits in the same space. These two goals often work against each other: materials with a high permittivity tend to break down at lower fields.

**New dielectric physics.** Böscke and colleagues (2011) reported ferroelectric behaviour in thin films of hafnium oxide, a material already used in chip making. That surprised the field, because ferroelectricity was thought to need more exotic crystals. It opened a route to ferroelectric memories and capacitors that fit existing factories. How reliable such films stay after billions of switching cycles is still being studied.

**Shrinking DRAM.** As memory cells shrink, each capacitor must hold enough charge to be read against noise while fitting in a narrower column. Manufacturers have turned the capacitor into tall, thin cylinders. Whether DRAM can keep scaling in this way, or whether stacked designs will take over, is an open engineering question that directly affects the memory used for AI.

**Negative capacitance.** Some researchers have proposed using a ferroelectric layer to give a transistor gate an effective negative capacitance, which could reduce the voltage needed to switch it. Whether the effect is real and stable, or a transient trick of the measurement, has been debated.

**Open questions.**

- Dielectrics that are both strong and have high permittivity.
- Whether ferroelectric hafnium oxide can be made durable at scale.
- How to keep refresh power from growing as memory capacity rises.

?? Why did the 2011 hafnium oxide result matter?
- It showed capacitors can store energy in space.
- *It showed a material already used in chip factories can be ferroelectric, which could suit memory devices.
- It proved that DRAM needs no refresh.
- It showed capacitors are batteries.
>> The surprise was that a familiar, factory-ready material could behave ferroelectrically in thin films.

@@ induction
say: A changing magnetic field makes a voltage, which is how generators and transformers work.
mixup: A magnet sitting still next to a wire does nothing. It is the change, a moving magnet, a moving wire or a field that grows and shrinks, that makes the voltage. The induced current also pushes back against the change that caused it.
real: On 29 August 1831, Michael Faraday wound two coils of wire on opposite sides of an iron ring. When he connected a battery to one coil, the needle of a meter on the other coil jumped briefly, then settled. It jumped again when he disconnected the battery. A steady current did nothing; only a change did. In the United States, Joseph Henry had seen similar effects at about the same time.

## 1
Take a coil of wire with no battery in it, joined to a small light. Push a magnet into the coil and the light flickers. Pull it out and it flickers again. Hold the magnet still, inside or outside, and nothing happens.

The coil is not feeling the magnet. It is feeling the magnet's field **change**. When the number of field lines passing through the loop changes, the electrons in the wire get pushed round it. That push is a voltage, and in a closed loop it drives a current. This is **electromagnetic induction**.

It is the idea behind nearly all the electricity you use. In a power station, steam or water or wind turns a magnet inside coils, and the changing field in the coils makes the voltage that goes down the lines. A transformer does the same trick with no moving parts, by changing the field with a changing current.

?? A magnet is held perfectly still inside a coil. What voltage does the coil produce?
- A steady voltage, because the magnet is strong.
- *None, because only a changing field induces a voltage.
- A voltage that grows with time.
- A voltage only if the magnet is hot.
>> Induction responds to change in the magnetic field through the loop, not to the field's mere presence.

## 2
**Faraday's law of induction.** The voltage (emf) induced in a loop equals the rate at which magnetic flux through it changes:

$$\mathcal{E} = -\frac{d\Phi}{dt}$$

**Flux** $\Phi$ is the amount of magnetic field passing through the loop: field strength times area, if the field is square on to the loop. For a coil of $N$ turns, multiply by $N$.

**The minus sign** is **Lenz's law**: the induced current flows in the direction that opposes the change that made it. Push a north pole toward a coil and the coil makes its own north pole to push back. This is not a detail; it is energy conservation. If the induced current helped the change, you could get unlimited energy for free ([[conservation-of-energy]]).

You can change the flux in three ways: move the magnet, move or rotate the loop, or change the strength of the field (for example with a changing current in a nearby coil).

**Where you meet it.** Power-station generators, transformers on poles, induction hobs, wireless phone chargers, car crank sensors, and metal detectors.

**How to think about it.** Induction turns change in magnetism into electricity, the reverse of a current making a field. It needs [[magnetism-spin|magnetism]] to supply the field and [[charge-current]] for the current it drives. It leads to [[motors-generators]], to [[ac-power]] (transformers only work on changing currents) and to [[maxwell]], where it becomes one of the four equations.

?? Lenz's law says the induced current
- always flows clockwise.
- *flows so as to oppose the change in flux that causes it.
- adds to the change that causes it.
- is always zero in a closed loop.
>> Opposition is what makes the law agree with conservation of energy.

## 3
**Worked example: a magnet and a coil.** A coil has 100 turns, each of area 10 cm² ($10^{-3}$ m²). A magnet brings the field through it from 0 to 0.2 T in 0.05 s.

1. Flux change per turn: $\Delta\Phi = B \times A = 0.2 \times 10^{-3} = 2 \times 10^{-4}$ Wb.
2. For 100 turns: $100 \times 2 \times 10^{-4} = 0.02$ Wb in total.
3. Voltage: $\mathcal{E} = 0.02 / 0.05 = 0.4$ V.

Push the magnet twice as fast and the voltage doubles. Use 200 turns and it doubles again. That is why generators use many turns of wire.

**Moving wire version.** A straight wire of length $L$ moving at speed $v$ across a field $B$ has emf $BLv$. A 0.5 m wire moving at 2 m/s across 0.1 T gives $0.1 \times 0.5 \times 2 = 0.1$ V.

**Watching Lenz's law at work.** Drop a strong magnet down a copper tube. It falls far more slowly than in a plastic tube. The falling magnet changes the flux through each ring of the tube, which induces circulating currents (eddy currents), and those currents make fields that push back on the magnet. The lost energy of motion turns into a little heat in the copper.

**Induction hob.** A coil under the glass carries alternating current at about 20 to 50 kHz. The changing field induces eddy currents in the iron base of the pan, and the pan's own resistance turns them into heat. The glass hardly warms, because it is an insulator and has no currents in it.

?? A coil's turns are doubled while the flux change stays the same. The induced voltage
- halves.
- stays the same.
- *doubles.
- becomes zero.
>> The emf is $N\,d\Phi/dt$, so it scales with the number of turns.

## 4
**Under the hood (specialist)**

**General form.** For any closed path, the line integral of the electric field equals minus the rate of change of flux:

$$\oint \mathbf{E} \cdot d\boldsymbol{\ell} = -\frac{d}{dt}\int \mathbf{B} \cdot d\mathbf{A}, \qquad \nabla \times \mathbf{E} = -\frac{\partial \mathbf{B}}{\partial t}$$

The second form is one of [[maxwell|Maxwell's equations]]. A changing magnetic field creates a swirling electric field, and this holds even in empty space with no wire at all.

**Inductance.** A coil's own current produces flux through itself. Changing that current induces a voltage in the same coil:

$$V = L \frac{dI}{dt}, \qquad E = \tfrac{1}{2} L I^2$$

$L$ is the self-inductance in henries. Two coils sharing flux have a mutual inductance $M$: $V_2 = -M\,dI_1/dt$. An ideal transformer has $V_s / V_p = N_s / N_p$.

**Eddy currents and cores.** A solid iron core in a changing field carries large circulating currents that waste energy. Transformer cores are built from thin insulated laminations, or from ferrite, to break those loops.

**Skin depth.** At high frequency, induced currents flow only near the surface of a conductor, to a depth $\delta = \sqrt{2\rho/(\omega\mu)}$. For copper at 50 Hz this is about 9 mm, at 1 MHz about 0.07 mm. This is why high-frequency wires are made of many thin strands (Litz wire).

**Wireless charging.** Phone chargers using the Qi standard work at around 100 to 200 kHz. The charger coil and the phone coil form a loosely coupled transformer, and efficiency depends strongly on how well they line up.

**Debugging habit.** When a circuit has switching currents, long wires act as inductors and produce voltage spikes of $L\,dI/dt$ when the current is cut off suddenly. Engineers add diodes across relay coils for exactly this reason ([[diodes-transistors]]).

**Where AI meets it.** The connection is mostly indirect: induction is part of what lets a data centre exist, through transformers, generators and the power converters feeding each rack ([[datacentres]], [[electrical-power]]). I leave out any stronger claim, because there is no close analogy between induction and an AI idea.

?? Why are transformer cores built from thin insulated sheets?
- To make them lighter to carry.
- *To break up the paths of eddy currents, which waste energy as heat.
- To increase the skin depth.
- To store more charge.
>> Thin laminations stop large loops of induced current from forming in the core.

## 5
**The frontier**

**Feynman's puzzle.** In his lectures on electromagnetism, Richard Feynman pointed out that the flux rule covers two apparently different situations, a moving wire in a fixed field and a fixed wire in a changing field, with one simple formula, and remarked that it is odd for a rule this simple to need two separate explanations within electromagnetism. Einstein's 1905 relativity paper opened with exactly this asymmetry and resolved it: the two cases are the same physics seen from different frames of reference.

**The Earth's own generator.** Earth's magnetic field is believed to be sustained by induction in the liquid iron of the outer core, a self-exciting dynamo. Computer simulations (Glatzmaier and Roberts, 1995) reproduced a field that flipped its direction, as the rock record shows has happened many times. How the field behaves at the real, much more turbulent conditions of Earth's core, and why reversals happen when they do, are still being worked out.

**Wireless power.** Kurs and colleagues (2007) at MIT lit a bulb two metres away using strongly coupled resonant coils. Efficiency, safety limits and alignment tolerance remain the obstacles to charging at a distance, such as charging vehicles as they drive.

**Open questions.**

- Predicting geomagnetic reversals.
- Efficient power transfer across large gaps and misalignment.
- Materials for transformer cores with lower loss at high frequency, which would shrink power electronics.

?? What did the 1995 Glatzmaier and Roberts simulation show?
- That Earth has no magnetic field.
- *A computer model of the core's flows could produce a magnetic field that reversed.
- That induction does not work in liquids.
- That reversals happen every year.
>> The simulation reproduced a self-sustaining field that flipped, matching the geological record qualitatively.

@@ motors-generators
say: A motor turns electricity into motion and a generator does the reverse, both using magnets and coils.
mixup: A motor is not "using up" electricity to create motion from nothing. Spinning, it also generates a voltage that opposes the supply (back emf), which is why a motor draws a surge when stalled and settles to a lower current when running.
real: In 1821 Michael Faraday arranged a wire dipping into a pool of mercury beside a magnet and found that, when a current passed, the wire circled the magnet continuously. It was the first demonstration of electricity producing continuous motion. A decade later, in 1831, he spun a copper disc between the poles of a magnet and drew a steady current from it, the first generator.

## 1
Hold two magnets and feel them push and pull. Now picture a wire carrying current. It is also a magnet, a weak one, only while the current flows. Put it near a real magnet and the two push against each other. If you arrange the wire as a loop that can turn, the push spins the loop. That is a **motor**.

Now spin the loop by hand, by turning a handle, by water or by wind. The wire moves through the magnet's field, and a voltage appears in it. That is a **generator**.

It is the same machine in both cases. Put electricity in and it spins; spin it and electricity comes out. This is why an electric car can slow down by running its motors backwards as generators and sending the energy back to the battery.

?? Why can the same machine work as a motor or as a generator?
- Because motors and generators are made of the same metal only.
- *Current in a field gives a force, and motion in a field gives a voltage, and both happen in the same arrangement of coils and magnets.
- Because electricity is stored inside magnets.
- It cannot; they are different machines.
>> The two effects are the same coupling between electricity and motion, used in opposite directions.

## 2
Two linked effects explain everything:

1. **Force on a current.** A wire of length $L$ carrying current $I$ in a magnetic field $B$ feels a force $F = BIL$, at right angles to both the field and the current.
2. **Induced voltage.** A wire of length $L$ moving at speed $v$ across a field $B$ has an emf $BLv$ ([[induction]]).

A **motor** uses the first: current in a coil in a field gives a twist (torque). To keep spinning, the current must be reversed at the right moment, done by a mechanical **commutator** and brushes in simple motors, or by electronics in modern ones.

A **generator** uses the second: turning a coil in a field makes a voltage that swings up and down as the coil turns, giving alternating current ([[ac-power]]).

**Back emf.** A spinning motor is also a generator. Its coils produce a voltage that opposes the supply and grows with speed. The current drawn is $(V_{\text{supply}} - V_{\text{back}})/R$. At a standstill there is no back emf, so the current is large. That is why starting a motor can dim the lights, and why a jammed motor overheats.

**Energy.** Electrical power in = mechanical power out + losses (heat in the wire, friction, core losses). Efficiency of large modern motors is often above 90%, which respects [[conservation-of-energy]].

**How to think about it.** A motor and generator are one two-way converter between electrical and mechanical power. It leans on [[induction]] and on energy accounting. Every fan, pump, lift, washing machine, electric car and turbine contains one.

?? Why does a motor draw most current at the moment it starts?
- The magnets are strongest at the start.
- *There is no back emf yet, so only the coil's small resistance limits the current.
- It needs to warm up first.
- The supply voltage is higher at that moment.
>> Back emf grows with speed and cuts the net voltage across the coil, so at rest the current is largest.

## 3
**Worked example 1: a small DC motor.** A motor on a 12 V supply has coil resistance 1 $\Omega$.

- **Stalled** (not turning, no back emf): $I = 12 / 1 = 12$ A. Heat in the coil: $I^2 R = 144$ W. It would burn out.
- **At full no-load speed**: back emf 11.5 V, so $I = (12 - 11.5)/1 = 0.5$ A. It draws little.
- **Under load, spinning at half speed**: back emf 6 V, so $I = (12 - 6)/1 = 6$ A.

At that last point:

| Quantity | Value |
|---|---|
| Electrical power in $= 12 \times 6$ | 72 W |
| Heat in coil $= I^2 R = 36 \times 1$ | 36 W |
| Mechanical power $= V_{\text{back}} \times I = 6 \times 6$ | 36 W |
| Efficiency | 50% |

The numbers add up: $72 = 36 + 36$. A real motor is most efficient near the middle of its speed range, not at either extreme.

**Worked example 2: a generator.** A rectangular coil of 100 turns, area 0.01 m², turns at 50 revolutions per second in a field of 0.5 T. Angular speed $\omega = 2\pi \times 50 \approx 314$ rad/s. The emf is $N B A \omega \sin(\omega t)$, with a peak of

$$100 \times 0.5 \times 0.01 \times 314 \approx 157\ \text{V}$$

It swings from +157 V to -157 V fifty times a second.

**The wiring.** Switch the connection to the coil by reversing it every half turn (a commutator) and the output becomes pulsing direct current. Leave it connected through slip rings and you get alternating current.

?? A motor on 12 V has coil resistance 1 $\Omega$ and runs with a back emf of 8 V. What current does it draw?
- 12 A
- 8 A
- *4 A
- 20 A
>> $I = (12 - 8)/1 = 4$ A.

## 4
**Under the hood (specialist)**

**Constants.** In SI units, a motor's torque constant $K_t$ (newton-metres per amp) and its back-emf constant $K_e$ (volts per radian per second) are numerically equal. Torque is $\tau = K_t I$ and back emf is $K_e \omega$. Combining with the supply gives a straight-line relation between speed and torque: the speed falls as the load rises.

**Main families.**

| Motor | How it turns | Typical use |
|---|---|---|
| Brushed DC | Brushes and commutator reverse current | Toys, small tools |
| Brushless DC (BLDC) | Electronics switch coils in step with the rotor | Drones, fans, hard drives |
| Permanent-magnet synchronous (PMSM) | Rotor locks to a rotating field | Electric cars, robots |
| Induction | Rotating field induces currents in the rotor, which drags it round | Industrial pumps, older trains, some cars |

Nikola Tesla patented the polyphase induction motor in 1888. It has no brushes and no magnets, which is why it became the workhorse of industry.

**Control.** Modern drives use an inverter, a bank of fast switches ([[diodes-transistors]]), to build whatever current waveform is wanted. Field-oriented control measures the rotor position and sets the current so that torque is made as efficiently as possible.

**Losses.** Copper loss ($I^2R$), iron loss (eddy currents and magnetic hysteresis in the core), friction and windage. Heat is the limit on how much torque a motor can give continuously, which is why cooling dominates high-power designs ([[cooling]]).

**Generators on the grid.** A large generator is a spinning mass, so it carries kinetic energy that resists sudden changes in grid frequency. Wind and solar systems connect through inverters without this inertia, which is a design challenge ([[ac-power]]).

**Where AI meets it.** Robots use motors, and learning-based control of robots has to cope with the way real motors behave. Hwangbo and colleagues (2019) trained a small neural network on measured data to model the behaviour of a legged robot's actuators, then used that model inside a simulator so that a walking policy learned by [[reinforcement|reinforcement learning]] in simulation transferred to the real machine ([[robotics]]). The motor model is a case where a hand-written physics formula was too inaccurate and a learned one did better.

?? In SI units, what is true of a motor's torque constant and back-emf constant?
- They are unrelated.
- *They are numerically equal.
- One is always ten times the other.
- Both are zero for brushless motors.
>> Both describe the same coupling between electrical and mechanical power, so the numbers match.

## 5
**The frontier**

**Rare-earth magnets.** The strongest permanent magnets, neodymium-iron-boron, depend on elements whose mining and processing are concentrated in a few countries. Designing high-performance motors with weaker or rare-earth-free magnets, using induction, switched-reluctance or wound-rotor designs, is an active area, with trade-offs in size and efficiency.

**Higher power density.** Electric aircraft and large wind turbines want motors and generators with much more power for their weight. One route is superconducting windings ([[superconductors]]), which carry large currents without resistive loss but need cooling. Demonstrations exist, but cost and reliability over decades are open questions.

**Learned models of actuators.** Hwangbo and colleagues (2019) showed that a data-driven model of motor behaviour could close the gap between simulation and a physical robot. Later work has sought controllers that adapt as motors heat up and wear. How to guarantee safe behaviour when the physical model is learned rather than derived is still unresolved.

**Efficiency at the edges.** Motors are very efficient at rated load but less so when lightly loaded or at low speed, which is where many drives spend their time. Better control algorithms and new materials for the core can recover some of that.

**Open questions.**

- Rare-earth-free motors that match the best permanent-magnet machines.
- Practical, reliable superconducting machines.
- Safe, adaptive control using learned motor models.

?? What problem did the Hwangbo and colleagues (2019) actuator network address?
- Making motors lighter.
- *Capturing real motor behaviour that a simple physics model got wrong, so simulation-trained controllers worked on hardware.
- Replacing the motor with a battery.
- Cooling the robot.
>> A model learned from measurements closed the gap between simulated and real actuators.

@@ maxwell
say: Four short equations describe all of electricity, magnetism and light together.
mixup: Maxwell did not write the neat four-line version people print on T-shirts. He published a larger set of equations in 1865, and Oliver Heaviside and others reshaped them into the four vector equations we use today. The equations also do not give the force on a charge; that needs a separate rule, the Lorentz force.
real: In the early 1860s, and fully in a paper of 1865, James Clerk Maxwell noticed that his equations allowed waves of electric and magnetic fields, and that the speed they predicted matched the measured speed of light. He concluded that light is an electromagnetic wave. In 1887 and 1888 Heinrich Hertz generated and detected radio waves in his laboratory in Karlsruhe, confirming the prediction. Maxwell had died in 1879 and never saw the proof.

## 1
Before the 1800s, electricity, magnets and light seemed like three separate subjects. Then experiments tied them together: a current makes a magnet, a moving magnet makes a current, and a changing field makes a field.

Imagine two children pushing a swing in turn. One pushes, the swing moves, the other catches it and pushes back. A changing electric field makes a magnetic field, and a changing magnetic field makes an electric field. Each makes the other, and once the pattern starts it does not need anything to hold it. It travels across empty space as a wave.

That wave, it turned out, is **light**. Radio, microwaves, X-rays and visible light are the same kind of wave at different sizes.

Four short equations, written by Maxwell and tidied by others, say all of this at once. Everything classical about electricity, magnetism and light follows from them.

?? What did Maxwell realise from his equations?
- Light is a sound wave.
- *Changing electric and magnetic fields can sustain each other and travel as a wave that matches the speed of light.
- Magnets are made of light.
- Electricity cannot cross empty space.
>> The wave solution travelled at the measured speed of light, which pointed to light being an electromagnetic wave.

## 2
In plain words, the four equations say:

1. **Gauss's law for electricity.** Electric charge is a source of electric field.
2. **Gauss's law for magnetism.** There are no magnetic charges: field lines of a magnet never start or end, they loop.
3. **Faraday's law.** A changing magnetic field makes an electric field that curls around it ([[induction]]).
4. **Ampère-Maxwell law.** An electric current, and also a changing electric field, makes a magnetic field that curls around it.

In symbols, in empty space with no charge or current, they read:

$$\nabla \cdot \mathbf{E} = 0 \quad \nabla \cdot \mathbf{B} = 0 \quad \nabla \times \mathbf{E} = -\frac{\partial \mathbf{B}}{\partial t} \quad \nabla \times \mathbf{B} = \mu_0 \varepsilon_0 \frac{\partial \mathbf{E}}{\partial t}$$

With charges $\rho$ and currents $\mathbf{J}$ present, the first becomes $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$ and the last gains a term $\mu_0 \mathbf{J}$.

Add the **Lorentz force**, $\mathbf{F} = q(\mathbf{E} + \mathbf{v} \times \mathbf{B})$, which says what the fields do to a charge, and you have the whole classical theory.

**Why it matters.** Radio, mobile signals, radar, optical fibres, microwave ovens, antennas and the layout of every circuit board come from these equations.

**How to think about it.** The equations are rules for how fields change across space and time, so they are the model case for [[pde-fields|field equations]]. They gather up [[electric-fields]], [[magnetism-spin|magnetism]] and [[induction]] into one statement, and give you [[em-light|light as an electromagnetic wave]].

?? Which law is missing the "changing electric field makes a magnetic field" idea before Maxwell added it?
- Faraday's law.
- *Ampère's law.
- Gauss's law for magnetism.
- The Lorentz force.
>> Maxwell's addition to Ampère's law made the pair symmetric and allowed waves.

## 3
**Worked example: the speed of light from two constants.** Combine the last two equations in empty space. This gives a wave equation whose waves travel at

$$c = \frac{1}{\sqrt{\mu_0 \varepsilon_0}}$$

Insert the numbers:

- $\mu_0 = 4\pi \times 10^{-7} \approx 1.2566 \times 10^{-6}$ N/A²
- $\varepsilon_0 \approx 8.854 \times 10^{-12}$ F/m

Product: $1.2566 \times 10^{-6} \times 8.854 \times 10^{-12} \approx 1.1127 \times 10^{-17}$.
Square root: about $3.336 \times 10^{-9}$.
Inverse: about $2.998 \times 10^8$ m/s.

That is the speed of light. Two constants measured by bench-top electrical experiments, with no light involved, give the speed of light. This is what led Maxwell to the conclusion.

**The wave shape.** Electric field $E$ and magnetic field $B$ are at right angles to each other and to the direction of travel. They rise and fall together, and in vacuum $E = cB$.

**Wavelength and frequency.** For any wave, $c = f\lambda$. A mobile signal at 2 GHz has wavelength $3 \times 10^8 / 2 \times 10^9 = 0.15$ m, so antennas of about a few centimetres work. Visible light at about 500 nm has frequency $6 \times 10^{14}$ Hz.

| Wave | Typical wavelength |
|---|---|
| FM radio | about 3 m |
| Wi-Fi (2.4 GHz) | about 12.5 cm |
| Visible | 400 to 700 nm |
| X-ray | below 10 nm |

All travel at $c$ in vacuum.

?? A radio signal has frequency 100 MHz. What is its wavelength?
- 0.3 m
- 30 m
- *3 m
- 300 m
>> $\lambda = c / f = 3 \times 10^8 / 10^8 = 3$ m.

## 4
**Under the hood (specialist)**

**Potentials.** The fields can be written with a scalar potential $\varphi$ and a vector potential $\mathbf{A}$: $\mathbf{B} = \nabla \times \mathbf{A}$ and $\mathbf{E} = -\nabla\varphi - \partial \mathbf{A}/\partial t$. This automatically satisfies two of the equations. There is freedom in choosing $\mathbf{A}$ and $\varphi$ (a **gauge**), and the Lorenz gauge turns the rest into wave equations with the charges and currents as sources.

**Energy and momentum.** Fields carry energy with density $\tfrac{1}{2}\varepsilon_0 E^2 + B^2/(2\mu_0)$ and flow it at a rate given by the Poynting vector $\mathbf{S} = \mathbf{E}\times\mathbf{B}/\mu_0$. They also carry momentum, so light pushes on what it hits (radiation pressure).

**In matter.** Inside materials, $\varepsilon$ and $\mu$ replace $\varepsilon_0$ and $\mu_0$, and light slows to $c/n$, where $n$ is the refractive index. Boundary conditions at surfaces give reflection and refraction.

**Link to relativity.** The equations are not unchanged by Galilean motion but are unchanged by Lorentz transformations. Einstein's 1905 special relativity grew out of taking this seriously. In a sense, the equations were already relativistic, and mechanics had to be corrected to match.

**Solving them.** Closed-form answers exist only for simple shapes. Engineers use numerical methods: the finite-difference time-domain method (Yee, 1966) steps the fields forward on a grid, and finite elements handle complex geometry. They design antennas, filters and chip interconnects.

**Limits.** The equations are classical. They break down for single photons and very strong fields, where quantum electrodynamics takes over.

**Where AI meets it.** Neural networks are used as fast stand-ins for electromagnetic solvers. A trained network can predict the response of an antenna or a nanostructured optical surface in milliseconds instead of minutes, which lets designers search many shapes, a task called inverse design. Networks trained to obey the equations directly are covered in [[electric-fields]]. The limits are real: a surrogate is only trustworthy inside the range it was trained on, and the final design is normally checked with a full solver. Maxwell's equations also shape AI hardware indirectly, since signal integrity on a board carrying data to a [[gpu]] is an electromagnetics problem ([[chip-design]]).

?? Why does the speed $1/\sqrt{\mu_0\varepsilon_0}$ matter historically?
- It showed that electricity is faster than sound.
- *It matched the measured speed of light, suggesting light is an electromagnetic wave.
- It proved that magnets weigh nothing.
- It was the first use of computers.
>> Two electrical constants predicted the speed of light, tying optics to electromagnetism.

## 5
**The frontier**

**Magnetic monopoles.** The second equation says magnetic field lines never end, which is the same as saying there are no magnetic charges. Dirac (1931) showed that if even one monopole existed anywhere, electric charge would have to come in whole multiples of a fixed unit, which is what we observe. Searches have been made in cosmic rays, accelerators and old rocks. Cabrera (1982) recorded one event in a superconducting loop that looked like a monopole, but it was never repeated, and none has been confirmed. If monopoles exist, the equations would gain symmetric terms.

**Quantum electrodynamics.** The quantum version describes light as photons and has been tested to extraordinary precision, such as the electron's magnetic moment, which theory and experiment match to about a part in a trillion. The classical equations are what remains when many photons act together.

**Numerical frontiers.** Simulating full-wave electromagnetics of a whole chip package or a complete aircraft remains expensive. Learned surrogates, such as the neural operators of Li and colleagues (2020), are being tested to speed up this work, but their reliability outside the training range is still being studied.

**Open questions.**

- Whether magnetic monopoles exist.
- How to certify that learned solvers respect the equations in unseen conditions.
- How to model strong-field regimes, reached by the most powerful lasers, where classical and quantum descriptions meet.

?? What did Dirac (1931) argue about magnetic monopoles?
- That they are impossible.
- *That a single monopole would explain why electric charge comes in fixed units.
- That they would break the speed of light.
- That Maxwell had measured one.
>> A monopole would force charge quantisation, a link between a hypothetical object and a known fact.

@@ ac-power
say: Mains electricity swings back and forth many times a second, which makes it easy to step up and down with transformers.
mixup: Alternating current is not "faster" or "more powerful" electricity than direct current. Its advantage on the grid is that a transformer can raise its voltage for long-distance travel and lower it for use. Also, the 230 V or 120 V quoted for mains is an average-style (RMS) value; the peak is about 41% higher.
real: In the 1880s, the "war of the currents" pitted Thomas Edison's direct-current systems against the alternating-current systems backed by George Westinghouse and based on Nikola Tesla's motor. Direct current could not be stepped up to high voltage easily, so Edison's power stations had to be within about a mile or two of their customers. In 1891, power was sent about 175 km from Lauffen to Frankfurt as three-phase alternating current, showing long-distance transmission was practical.

## 1
Think of a bicycle pump. You push the handle in, then pull it out, again and again. The air moves back and forth in the hose, but the pump can still make a tyre firm.

Mains electricity does the same. Instead of flowing one way, the push reverses direction, fifty or sixty times every second. The charges slosh back and forth along the wire, yet they still carry energy, because the energy travels in the electric and magnetic fields around the wire.

Why bother? Because of a trick that only works with a swinging current: a **transformer** can raise or lower its voltage with almost no loss. Power stations send electricity at very high voltage, because that wastes little as heat on the way, and transformers near your home step it down to a safe level.

?? What practical advantage does alternating current have on the grid?
- It moves faster than direct current.
- *Transformers can easily step its voltage up for transmission and down for use.
- It cannot give electric shocks.
- It does not need wires.
>> A transformer works only on a changing current, so the swinging supply makes voltage conversion simple.

## 2
**Alternating current (AC)** reverses direction regularly, usually as a smooth wave:

$$V(t) = V_{\text{peak}} \sin(2\pi f t)$$

The frequency $f$ is 50 Hz in most of the world and 60 Hz in North America and some other places.

**RMS value.** A swinging voltage spends time near zero, so its heating effect is less than a steady voltage at the same peak. The **root-mean-square (RMS)** value is the steady voltage that would give the same heating: $V_{\text{RMS}} = V_{\text{peak}}/\sqrt{2}$. A "230 V" supply peaks near 325 V. A "120 V" supply peaks near 170 V.

**Why high voltage?** For a given power $P = VI$, higher voltage means lower current. The loss in the line is $I^2R$, so cutting the current cuts the loss sharply. Transmission lines run at tens to hundreds of thousands of volts.

**Transformer.** Two coils on one core. An alternating current in the first makes a changing field, which induces a voltage in the second ([[induction]]). The voltage ratio equals the turns ratio.

**How to think about it.** The grid is a system for moving [[electrical-power|power]] from where it is made to where it is used with as little lost as heat. Alternating current is the shape of electricity that lets transformers do the conversion, and generators naturally produce it ([[motors-generators]]).

**What it is not.** Alternating current is not unsafe or safe by nature: what matters is voltage, current and the path through the body.

?? A mains supply is quoted as 230 V RMS. About what is its peak voltage?
- 163 V
- 230 V
- *325 V
- 460 V
>> Peak is the RMS value times $\sqrt{2}$, so $230 \times 1.414 \approx 325$ V.

## 3
**Worked example: why high voltage wins.** A town needs 100 kW. The line to it has a total resistance of 5 $\Omega$.

| Sent at | Current $I = P/V$ | Line loss $I^2 R$ | Share lost |
|---|---|---|---|
| 1,000 V | 100 A | $100^2 \times 5 = 50{,}000$ W | 50% |
| 10,000 V | 10 A | $10^2 \times 5 = 500$ W | 0.5% |
| 100,000 V | 1 A | $1^2 \times 5 = 5$ W | 0.005% |

Raise the voltage by ten and the loss falls by a hundred. This is the entire case for high-voltage transmission.

**Transformer example.** A transformer has 1,000 turns on the primary and 50 on the secondary, fed with 230 V. The secondary voltage is $230 \times 50/1000 = 11.5$ V. Power stays nearly the same, so the secondary current is about twenty times larger than the primary current.

**Three phases.** Large grids send three alternating currents, each a third of a cycle (120 degrees) behind the last. Together they deliver steady power instead of pulses, and make smooth-turning motors easy. The voltage between any two of the three wires is $\sqrt{3}$ times the voltage from a wire to neutral, so 230 V phase-to-neutral gives about 400 V between phases.

**The grid in steps.** Generator (about 10 to 25 kV) to step-up transformer (hundreds of kV) to long transmission lines, then step-down substations, local distribution at a few kV and a final pole transformer to 230 V or 120 V.

?? A town receives 100 kW over a line of 5 ohms. If the sending voltage is raised from 10 kV to 100 kV, the line loss
- falls by a factor of 10.
- falls by a factor of 2.
- *falls by a factor of 100.
- stays the same.
>> Current falls tenfold, and loss goes with the square of current.

## 4
**Under the hood (specialist)**

**Reactive power and power factor.** Coils and capacitors store energy and return it each cycle, so current and voltage drift out of step. The power actually delivered is

$$P = V_{\text{RMS}} I_{\text{RMS}} \cos\varphi$$

where $\varphi$ is the phase angle and $\cos\varphi$ the **power factor**. A poor power factor means extra current for the same useful power, with more line loss. Utilities charge large users for it, and plants fit capacitors to correct it.

**Frequency is the grid's pulse.** Generators across a grid spin in step. If demand exceeds supply, generators slow slightly and the frequency drops, and if there is excess, it rises. Operators hold it within a tight band around 50 or 60 Hz, using reserves that respond within seconds. The spinning generators' inertia gives time to react.

**HVDC.** For very long lines or undersea cables, direct current can be cheaper, because alternating lines lose capacity charging and discharging their own capacitance. Power-electronic converters at each end ([[diodes-transistors]]) do the conversion. So the old argument was not settled once and for all: modern electronics made high-voltage direct current practical, and it complements alternating current on the grid.

**Inverter-based supply.** Solar panels and batteries make direct current and connect through inverters. Unlike spinning generators, standard inverters follow the grid's frequency rather than hold it. "Grid-forming" inverters, which set their own steady frequency, are being deployed to fill that role.

**Where AI meets it.** The connection is concrete. AI data centres are large, fast-growing grid loads, and the International Energy Agency (2025) projected that global data-centre electricity use could roughly double by 2030, with AI a leading driver ([[datacentres]], [[ai-chips]], [[power-efficiency]]). Training jobs can also change their power draw abruptly, which matters to the grid operator. In the other direction, machine learning is used to forecast demand, wind and solar output, which helps keep supply and demand balanced.

?? What does a poor power factor cause?
- A lower frequency.
- *More current for the same useful power, so more line loss.
- A higher RMS voltage.
- Direct current.
>> Current that is out of phase with voltage carries no useful energy, but still heats the wires.

## 5
**The frontier**

**Stability without spinning mass.** As the grid shifts from large spinning generators to inverters, the natural inertia that held frequency steady falls. Engineers are working out how many grid-forming inverters are needed, where they should go and how they should behave during faults. Real systems have already shown that mixing many control schemes can cause unexpected interactions, so studies and field tests are ongoing.

**Storage.** Matching supply with demand when wind and sun vary needs storage on scales from seconds (batteries, [[capacitors]]) to seasons. The cost of long-duration storage is open.

**Power for AI.** The IEA (2025) described data-centre demand as one of the main sources of growth in electricity use in several countries, which strains local grids and the time it takes to connect new load. How much AI efficiency gains will offset the growth in use is uncertain, a rebound effect being possible if cheaper AI is used more.

**Superconducting cables.** Lines made of superconducting tape ([[superconductors]]) could carry huge current with no resistive loss, so they could move large power underground at moderate voltage. Short demonstration links exist, and the open questions are cost, cooling reliability and long lengths.

**Open questions.**

- Keeping frequency stable on grids dominated by inverters.
- Cost-effective storage lasting days to seasons.
- How to plan grids for large, fast-changing AI loads.

?? Why do grids with many solar panels and batteries need "grid-forming" inverters?
- To make the sun shine longer.
- *To supply a steady frequency reference that spinning generators once gave naturally.
- To turn alternating current into light.
- To avoid using transformers entirely.
>> Standard inverters follow the grid; something must hold the frequency, and spinning inertia is shrinking.

@@ circuits-analysis
say: Kirchhoff's rules, that current and voltage must add up around junctions and loops, let you solve any circuit.
mixup: Kirchhoff's rules are not extra laws on top of Ohm's law. They are bookkeeping: charge cannot pile up at a junction, and energy cannot be gained going round a loop. Ohm's law then describes each part. They also assume the circuit is small compared with the wavelength of its signals.
real: Gustav Kirchhoff formulated his two circuit laws in 1845, when he was a 21-year-old student. His rules were the first general method for finding the currents in a network of any shape. A century and a half later, the same rules, applied by computer program, are the core of circuit simulators such as SPICE, developed at the University of California, Berkeley in the early 1970s, which chip designers use to check circuits before they build them.

## 1
Picture a town with a one-way road system, and cars that never vanish. At every crossing, the number of cars arriving equals the number leaving, since cars do not disappear in the middle of a junction. And if you drive any loop and return to where you started, your height above sea level has not changed overall, however many hills you climbed and descended.

Those two simple facts are **Kirchhoff's rules** for circuits. Replace cars with electric current, and height with voltage:

1. At any junction, the current going in equals the current going out.
2. Around any closed loop, the voltage rises and falls add up to zero.

With these, plus a rule for each part (such as Ohm's law for a resistor), you can write one equation for each unknown and solve. A circuit with ten wires and five loops is just a puzzle of ten equations, and a computer can do it in a blink.

?? Why must the currents entering a junction equal the currents leaving it?
- Because wires are thin.
- *Charge cannot pile up or vanish at a point, so what flows in must flow out.
- Because voltage is zero at junctions.
- Because resistors do not change currents.
>> This is conservation of charge, applied at every junction.

## 2
**Kirchhoff's current law (KCL).** The sum of currents into any junction (node) is zero. Currents arriving count as positive and leaving as negative.

**Kirchhoff's voltage law (KVL).** The sum of voltage rises and drops around any closed loop is zero.

Combine them with component rules ($V = IR$ for [[resistance-ohm|resistors]], the battery's fixed voltage) and you have enough equations to find every current and voltage.

**Why they hold.** KCL is conservation of charge. KVL comes from energy: a charge going once around a loop and returning to its start has the same energy, so net gain from the sources equals net loss across the parts ([[conservation-of-energy]]).

**Two ways to use them.**

- **Loop (mesh) method**: write KVL round each independent loop; the unknowns are loop currents.
- **Node method**: write KCL at each node; the unknowns are node voltages. This is the form most computer programs use.

**How to think about it.** Series and parallel rules ([[series-parallel]]) are special cases that happen to collapse neatly. Kirchhoff's rules are the general form, working on any network, however tangled. They are the reason you can trust a simulator.

**What it is not.** It is not a magic trick for non-circuit physics. It needs the circuit to be small and slow enough that the fields spread out across it almost instantly.

?? In the node method, what do you solve for?
- The resistance of each wire.
- *The voltage at each node, using KCL at the nodes.
- The colour of the wires.
- The frequency.
>> Once all the node voltages are known, every current follows from Ohm's law.

## 3
**Worked example by the node method.** A node A is joined to three branches:

- to a 10 V source through a 2 $\Omega$ resistor,
- to a 4 V source through a 4 $\Omega$ resistor,
- to ground through a 4 $\Omega$ resistor.

Call the voltage at A $V$. KCL says the currents into A from the two sources equal the current out to ground:

$$\frac{10 - V}{2} + \frac{4 - V}{4} = \frac{V}{4}$$

Multiply everything by 4:

$$2(10 - V) + (4 - V) = V \;\Rightarrow\; 24 - 3V = V \;\Rightarrow\; V = 6\ \text{V}$$

Now the currents:

| Branch | Current |
|---|---|
| From the 10 V source | $(10 - 6)/2 = 2$ A into A |
| From the 4 V source | $(4 - 6)/4 = -0.5$ A, so 0.5 A flows *into* that source |
| To ground | $6/4 = 1.5$ A |

Check KCL: $2 + (-0.5) = 1.5$. It balances. The 4 V source is being charged by the larger source, a result you might not have guessed by eye.

**Check with KVL.** Go from the 10 V source to the 4 V source through node A: $10 - 2(2) + 4(-0.5) = 4$ V, which matches the second source's 4 V.

**Method.** Pick a ground. Label the unknown node voltages. Write KCL for each node. Solve the equations. Check by confirming the currents balance somewhere you did not use.

?? In the example, what would happen to $V$ if the ground resistor were removed (no path to ground)?
- $V$ would be zero.
- *The current would simply flow between the two sources until $V$ settles between them.
- $V$ would become infinite.
- Nothing could be calculated.
>> With no third path, the 10 V and 4 V sources just drive current through each other, and $V$ sits between them.

## 4
**Under the hood (specialist)**

**Matrix form.** For $n$ nodes (with one chosen as ground), KCL gives a linear system

$$\mathbf{G}\,\mathbf{v} = \mathbf{i}$$

$\mathbf{G}$ is the conductance matrix (each entry built from $1/R$ values), $\mathbf{v}$ the unknown node voltages and $\mathbf{i}$ the known injected currents. For the earlier example, with one unknown:

```python
import numpy as np
# Node equation for the example: (1/2 + 1/4 + 1/4) V = 10/2 + 4/4
g = 1/2 + 1/4 + 1/4
G = np.array([ [g] ])
i = np.array([10/2 + 4/4])
print(np.linalg.solve(G, i))      # [6.]
```

**Modified nodal analysis (MNA).** Voltage sources and other parts that cannot be written in conductance form add extra unknowns (their currents). This is the standard method in simulators (Ho, Ruehli and Brennan, 1975).

**SPICE.** Circuit simulators wrap this core in several layers:

- **Nonlinear parts** (diodes, transistors): the system is solved by repeated linearisation, Newton's method, until the answers stop changing.
- **Time**: capacitors and inductors become small equations that depend on the previous time step, using methods like backward Euler or the trapezoidal rule.
- **Sparse solvers**: a large circuit has millions of nodes but each connects to only a few others, so $\mathbf{G}$ is mostly zeros and sparse factorisation is used.

**Failure modes.** Floating nodes (no path to ground) make the matrix singular. A badly scaled mix of tiny and huge resistances makes the numbers inaccurate. Strongly nonlinear circuits may not converge, and designers add small helper resistances or ramp up the supply slowly.

**When the rules stop applying.** KCL and KVL assume that fields spread out instantly. A signal at 1 GHz has a wavelength in a cable of around 20 cm, so on a board a few centimetres wide, wires behave as transmission lines, and you must solve [[maxwell|Maxwell's equations]] or use transmission-line models.

**Where AI meets it.** Two real links. First, an array of resistive cells solves "multiply a matrix by a vector" using KCL directly, since currents joining on a wire add up ([[resistance-ohm]], [[ai-chips]]). Second, the simulation of chips with billions of transistors is the daily work of [[chip-design]], and machine-learning models are being used as fast approximations to circuit simulators in early design stages, backed by a full simulation for the final answer.

?? Why is the conductance matrix in a large circuit simulation mostly zeros?
- Because most resistors are zero ohms.
- *Each node connects to only a few others, so most entries are empty.
- Because simulators ignore most of the circuit.
- Because computers store zeros more cheaply than ones.
>> Sparse connections mean sparse matrices, which are far cheaper to solve.

## 5
**The frontier**

**Scale.** Designers want to verify circuits with up to billions of devices, including the wires between them, whose parasitic resistance and capacitance dominate delay in modern chips. Exact simulation is too slow, so tools use hierarchy, partitioning and approximations. Keeping accuracy while meeting deadlines is a steady engineering problem.

**Model order reduction.** One approach shrinks a large linear network to a much smaller one that behaves the same at the terminals. Methods based on Krylov subspaces, pioneered for circuits in the 1990s, are used in practice, but handling nonlinear and time-varying circuits remains harder.

**Learned circuit tools.** Researchers have used neural networks to predict circuit performance from component sizes, and reinforcement learning to choose those sizes ([[reinforcement]]). Such tools can find good designs faster than a manual search, but they can fail without warning on cases unlike their training examples. Combining learned guesses with exact checking is the common compromise.

**Analogue computing.** Because KCL performs addition for free, analogue circuits can solve some equations in a single physical step. Whether analogue accelerators can reach the precision and reliability needed for large models is open.

**Open questions.**

- Fast, trustworthy simulation of very large mixed analogue and digital designs.
- Reduction methods for nonlinear networks.
- Reliable learned circuit design tools.

?? Why must a designer sometimes stop using Kirchhoff's rules and use transmission-line models?
- Because resistors stop working.
- *When signals are fast enough that their wavelength is comparable to the circuit, the fields do not spread instantly.
- Because batteries run out.
- Because Kirchhoff's rules are only for direct current.
>> The rules assume instant, uniform fields, which fails once circuit size approaches the wavelength.

@@ diodes-transistors
say: A diode lets current pass one way, and a transistor lets a small signal switch a bigger one.
mixup: A transistor is not an amplifier that makes energy from nothing. A small input controls a flow of energy drawn from a separate power supply. And a diode does not block all reverse current: it lets a tiny leakage through, and breaks down if the reverse voltage is high enough.
real: On 23 December 1947, John Bardeen and Walter Brattain, working in William Shockley's group at Bell Telephone Laboratories, demonstrated a point-contact transistor made from germanium that amplified a signal. Shockley followed with the junction transistor design shortly after. The three shared the 1956 Nobel Prize in Physics. Transistors replaced bulky, hot vacuum tubes and are now the most manufactured device in history.

## 1
Picture a door that only swings one way, like a saloon door with a stopper. You can push through from the left, but nothing gets back from the right. That is a **diode**: a one-way gate for electricity.

Now picture a tap on a large water pipe. A tiny twist of the handle, which takes almost no effort, controls a big flow. That is a **transistor**: a small signal, a small voltage on one terminal, controls a much larger current through the other two. Turn it fully on or fully off and it is a switch with no moving parts. Part-way, it is an amplifier.

Both are made of the same strange material: a crystal, usually silicon, which has been "doped" with tiny amounts of other atoms so that charge flows differently in different regions. The edges between those regions are where the magic happens.

?? What does a diode do?
- Stores electric charge.
- *Lets current pass in one direction but not the other.
- Makes a current larger.
- Produces light only.
>> The junction inside it conducts easily one way and strongly resists the other.

## 2
**Semiconductors.** Silicon conducts only a little when pure. Adding a trace of phosphorus gives spare electrons (**n-type**). Adding boron leaves gaps called holes that act like positive charges (**p-type**) ([[semiconductor-bands]]).

**Diode.** Join p-type and n-type and you get a **pn junction**. Electrons and holes meet at the border and cancel, leaving a thin region without free charge (the depletion zone) that holds a built-in voltage.

- **Forward bias** (positive on the p side): the barrier shrinks and current flows once about 0.6 to 0.7 V is reached in silicon.
- **Reverse bias**: the barrier grows, and only a tiny leakage current passes.

**Transistor.** Two main types:

- **Bipolar (BJT)**: a small current into the base controls a larger current from collector to emitter.
- **MOSFET**: a voltage on an insulated gate creates a conducting channel between source and drain. No current flows into the gate, which is why it is so economical and why chips use it.

**What they do.** Diodes rectify (turn alternating current into one-way current), protect circuits, and, as LEDs and solar cells, convert between electricity and light. Transistors switch and amplify.

**How to think about it.** A transistor is a **resistor whose value is set by a voltage** ([[resistance-ohm]]): small input, large change in resistance. That is the whole trick. Joined into gates, transistors become logic ([[logic-gates-phys]]), and billions of them make a processor ([[chip-design]]).

?? What does a MOSFET's gate voltage do?
- It pushes current through the gate.
- *It creates or removes a conducting channel between source and drain.
- It makes the silicon melt.
- It reverses the supply.
>> The gate's field controls the channel without current entering the gate.

## 3
**Worked example: the diode's steep curve.** The ideal diode equation is $I = I_s\,(e^{V/V_T} - 1)$, with $V_T \approx 25.9$ mV at room temperature. Take a saturation current $I_s = 10^{-12}$ A.

| Forward voltage | $e^{V/V_T}$ | Current |
|---|---|---|
| 0.4 V | $e^{15.4} \approx 5 \times 10^{6}$ | about 5 $\mu$A |
| 0.5 V | $e^{19.3} \approx 2.5 \times 10^{8}$ | about 0.25 mA |
| 0.6 V | $e^{23.2} \approx 1.2 \times 10^{10}$ | about 12 mA |
| -5 V | about 0 | about $-10^{-12}$ A |

Every extra 60 mV multiplies the current by about ten. So a diode seems to "switch on" near 0.6 V, though there is no sharp edge: it is a very steep curve. In reverse, only the tiny saturation current flows.

**Rectifying.** Feed a 230 V alternating supply, through a transformer, to a diode and a load. Only positive half-cycles get through. Four diodes in a bridge turn both halves the same way, and a capacitor then smooths the bumps ([[capacitors]], [[ac-power]]).

**A transistor as a switch.** A power supply of 5 V, a lamp needing 50 mA, and a transistor with current gain 100. To turn the lamp on, the base needs at least $50/100 = 0.5$ mA, ten times less than the lamp current. Give it more, say 2 mA, to be sure it is fully on. The controlling signal can come from a tiny chip output that could not run the lamp itself.

**A MOSFET as a switch.** If the gate is 0 V, there is no channel and the source-to-drain path is almost open. Raise the gate above its threshold (a few tenths of a volt to about a volt, depending on the design) and a channel forms with a resistance of milliohms to ohms. The change is the whole difference between "off" and "on".

?? Roughly how does a silicon diode's forward current change for each extra 60 mV?
- It doubles.
- It rises by 1%.
- *It rises about tenfold.
- It stays the same.
>> The current is exponential in voltage, giving about a factor of ten per 60 mV at room temperature.

## 4
**Under the hood (specialist)**

**Square-law MOSFET.** In saturation, an n-channel device passes

$$I_D = \tfrac{1}{2}\,\mu C_{ox}\,\frac{W}{L}\,(V_{GS} - V_{th})^2$$

where $W/L$ is the channel width over length, $V_{th}$ the threshold and $\mu C_{ox}$ a process constant. Modern short devices depart from this, with velocity saturation making current more linear in voltage.

**Subthreshold swing.** Below threshold, current still flows and falls exponentially with gate voltage. Thermal physics limits the slope to about $\ln(10)\,kT/q \approx 60$ mV per tenfold change at 300 K, so you cannot turn a normal MOSFET off sharply. This limit, sometimes called Boltzmann tyranny, is why supply voltages stopped dropping and leakage became a problem.

**Scaling.** Dennard and colleagues (1974) showed that if you shrink a MOSFET and its voltage together, speed rises and power per area stays constant. That held for decades, then failed around 2005 as leakage grew. Structures have changed to keep control of the channel: FinFETs (in volume production from around 2011), then gate-all-around nanosheets in the most recent nodes.

**Real parts and typical numbers.**

| Part | Typical point |
|---|---|
| Silicon signal diode | forward drop 0.6 to 0.7 V |
| Schottky diode | about 0.2 to 0.4 V, fast |
| LED | 1.8 to 3.5 V, depending on colour |
| Logic MOSFET | threshold 0.3 to 0.5 V, supply under 1 V |
| Power MOSFET | on-resistance of milliohms, switches amps |

**Debugging habits.** Check heat first: a transistor that is partly on dissipates $V \times I$. Check the gate is not left floating. Add a resistor in series with an LED, or it takes more current than it can survive.

**Where AI meets it.** The link is direct: every modern AI accelerator is a very large array of transistors. Flagship AI GPUs hold on the order of a hundred billion or more (Nvidia's H100 has about 80 billion) ([[gpu]], [[ai-chips]]). Efficiency per operation depends on transistor switching energy and on how far data must travel, so [[power-efficiency]] is largely a transistor and wiring story. Analogue AI hardware also uses transistors operating in subthreshold, where the exponential current law does multiplication ([[resistance-ohm]]), with the penalty of noise and device-to-device variation.

?? Why can an ordinary MOSFET not be switched off more sharply than about 60 mV per decade at room temperature?
- Because of the cost of silicon.
- *The thermal spread of electron energies, $kT$, sets a minimum slope.
- Because gates are made of metal.
- Because diodes are in the way.
>> Electron energies follow a thermal distribution, so the barrier controls current only as sharply as $kT/q$ allows.

## 5
**The frontier**

**Beyond silicon channels.** Researchers are testing channels made from atom-thin materials such as molybdenum disulphide and from carbon nanotubes, which give excellent control of the channel at very small sizes. Making them uniformly, with good contacts, across a whole wafer is the unsolved part.

**Stacking.** Complementary FETs (CFETs) place n-type and p-type devices on top of each other to save area. Chips are also being stacked in 3D with dense vertical links, so that memory sits close to logic, which matters most for AI workloads limited by data movement ([[hbm]]).

**Steep-slope devices.** Ideas such as tunnel FETs and ferroelectric gates try to beat the 60 mV per decade limit. Some show it over short ranges, but delivering it with high current and reliability has been hard, and claims for negative capacitance have been debated.

**Scaling economics.** Moore (1965) observed that the number of components on a chip was doubling regularly, and later revised the pace. The question is no longer only physical: whether each new generation still lowers the cost per transistor is now in doubt, and the benefit of each generation is increasingly in power rather than area.

**Open questions.**

- Whether new channel materials will be manufacturable at scale.
- Devices that switch below the thermal limit without losing current.
- How far 3D stacking can go before heat becomes the barrier ([[cooling]]).

?? What did Dennard and colleagues (1974) show?
- Transistors cannot be shrunk.
- *Shrinking a MOSFET and its voltage together keeps power per area constant while raising speed.
- Diodes can replace transistors.
- Silicon is the only possible channel.
>> This "Dennard scaling" drove chip improvement for decades until leakage broke it.

@@ logic-gates-phys
say: Wiring transistors into gates turns electrical switching into logic and arithmetic.
mixup: A logic gate does not "think" or know what a one or zero means. It is a small arrangement of switches whose output voltage is high or low depending on its inputs. The meaning, number or letter, is given by how people arrange and read the voltages.
real: In 1937, Claude Shannon, a 21-year-old graduate student at MIT, wrote a master's thesis showing that the true-or-false algebra of George Boole could describe networks of electrical relay switches. A switch circuit could carry out logic, and logic could be used to design switch circuits. The thesis, "A Symbolic Analysis of Relay and Switching Circuits", became the basis for digital circuit design.

## 1
Picture two light switches in a row, wired so the lamp lights only when both are on. That is the idea of "AND". Wire them side by side and the lamp lights when either one is on: "OR". A switch that turns the lamp on when it is off is "NOT".

These simple arrangements decide something. Chain them and they decide more: is this number bigger than that one? What is the sum of these two? Each answer is just a pattern of lamps on or off.

A computer is the same thing, shrunk until the switches are transistors, billions of them, flipping billions of times a second. High voltage stands for 1, low voltage for 0, and wiring the switches in the right patterns gives **gates**: small circuits that take in ones and zeros and give out a one or zero by a fixed rule.

Somewhere in a chain of gates, the pattern of ones and zeros that comes out is the sum of the pattern that went in. That is how a pile of switches ends up doing sums.

?? How can a pile of switches add numbers?
- Each switch contains a tiny calculator.
- *Switches wired into gates follow logic rules, and a chain of those rules produces the pattern that is a sum.
- The switches count electrons.
- They cannot; sums need a person.
>> Sum is a rule on patterns of ones and zeros, and gates can carry out any such rule.

## 2
A **logic gate** takes one or more binary inputs and gives one binary output by a fixed rule.

| A | B | AND | OR | XOR | NAND |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 | 0 |

NOT flips a single bit ([[bits]]).

**Universal gates.** NAND alone can build every other gate, so can NOR. A chip can be built entirely from one repeated pattern.

**From transistors.** In CMOS technology, a NAND gate uses four transistors. Two p-type transistors in parallel connect the output to the supply, and two n-type in series connect it to ground. For any input combination, exactly one path is open, so the output is firmly high or low, and in steady state hardly any current flows ([[diodes-transistors]]).

**From gates to arithmetic.** An XOR gives the sum bit of two bits, and AND gives the carry. Together they form a **half adder**. Add a third input for the carry from the previous column and you have a **full adder**. A row of full adders adds numbers of any length.

**How to think about it.** Gates show that computation does not need anything mystical: just a physical device with two reliably distinguishable states, and a way to make one state depend on others. This links physics to the idea of [[bits]], and up to the chips in [[chip-design]].

?? Which single gate type can be used to build all the others?
- AND
- OR
- *NAND
- XOR
>> NAND is "universal": NOT, AND and OR can all be built from it alone.

## 3
**Worked example: adding 3 and 2 with full adders.** In binary, 3 is 011 and 2 is 010. A full adder takes bits $A$, $B$ and carry-in $C$, and gives a sum bit $S = A \oplus B \oplus C$ and carry-out. Work from the right.

| Column | A | B | Carry in | Sum bit | Carry out |
|---|---|---|---|---|---|
| bit 0 (rightmost) | 1 | 0 | 0 | 1 | 0 |
| bit 1 | 1 | 1 | 0 | 0 | 1 |
| bit 2 | 0 | 0 | 1 | 1 | 0 |

Read the sum bits from the left: 101, which is 5. Correct.

**Building NOT, AND, OR from NAND.**

- NOT A = NAND(A, A).
- A AND B = NOT(NAND(A, B)), so two NANDs.
- A OR B = NAND(NOT A, NOT B), so three NANDs.

**Checking one case.** To check OR with A = 1, B = 0: NOT A = 0, NOT B = 1, NAND(0, 1) = 1. Correct, since 1 OR 0 is 1.

**Memory from gates.** Two NAND gates with their outputs fed back into each other's inputs make a latch. It has two stable states and holds a bit as long as power is on. This shows that gates do not only compute, they also remember, by looping their own output back.

**Delay.** Every gate takes a short time, about tens of picoseconds in modern chips, to change its output. A chain of 64 full adders passing a carry along takes 64 steps, so fast adders use extra logic to guess the carries early.

?? In the table, what are the sum and carry bits when a full adder gets A = 1, B = 1 and carry-in = 1?
- Sum 0, carry 0
- *Sum 1, carry 1
- Sum 0, carry 1
- Sum 1, carry 0
>> 1 + 1 + 1 = 3, which is 11 in binary: sum bit 1, carry 1.

## 4
**Under the hood (specialist)**

**Energy.** The main power in CMOS logic is switching power:

$$P \approx \alpha\, C\, V^2 f$$

with $\alpha$ the fraction of gates changing each cycle, $C$ the capacitance being charged, $V$ the supply voltage and $f$ the clock frequency ([[capacitors]]). Halving $V$ cuts power by four, which is why voltages have been pushed down. Leakage through "off" transistors adds a steady cost that grows as devices shrink.

**Design flow.** Engineers describe hardware in a language such as Verilog, a synthesis tool maps it onto a library of standard cells (pre-drawn gates), and place-and-route tools position them and draw the wires. Timing analysis checks that signals arrive before the next clock edge ([[chip-design]]).

**Faster arithmetic.** A ripple-carry adder has delay growing with width. A carry-lookahead or prefix adder computes carries in logarithmic depth by spending more gates. Multipliers are built from arrays of adders. A processor's arithmetic unit is a cleverly arranged mass of such blocks.

**Limits.** Landauer (1961) showed that erasing one bit must dissipate at least $kT\ln 2$ of energy, about $3 \times 10^{-21}$ J at room temperature. Real gates use many thousands of times more per operation, so the physical limit is not the practical one yet.

**Where AI meets it.** A neural network's core operation, multiply-accumulate, is built from exactly these gates: multipliers and adders arranged in large arrays inside a [[gpu]] or [[ai-chips|AI accelerator]]. Several AI choices are really gate-level choices. Lower-precision numbers need fewer gates and less energy per operation ([[mixed-precision]]). Horowitz (2014) put numbers on this for a typical process: arithmetic is cheap compared with moving data, and fetching a number from off-chip memory costs hundreds to thousands of times more energy than adding two numbers, which is why [[hbm]] and on-chip memory design matter so much for [[power-efficiency]]. The brain computes with very different hardware, and its energy use is far lower for some tasks ([[brain-energy]]), though the comparison is loose because tasks and precision differ.

?? In $P \approx \alpha C V^2 f$, what happens to power if the supply voltage is halved and nothing else changes?
- It halves.
- It stays the same.
- *It falls to a quarter.
- It doubles.
>> Power goes with the square of voltage, so half the voltage gives a quarter of the power.

## 5
**The frontier**

**Reversible computing.** Landauer's limit applies to erasing information. Bennett (1973) showed that computation can in principle be done reversibly, without erasing, and so with no required minimum dissipation. Building practical reversible circuits, where each step can be run backwards and energy is recovered, has proved hard. Whether it can ever beat ordinary CMOS in real systems, once the extra circuitry and slower speeds are counted, remains open.

**Energy of data movement.** Horowitz (2014) laid out that arithmetic is a small part of the energy spent in computing, and much goes into moving data. Designers respond by placing memory next to compute, stacking chips, and doing the arithmetic inside memory arrays. How far such designs can go with large AI models is an active question.

**Beyond switches.** Some alternatives use analogue values instead of a strict 0 and 1, spikes instead of clocked levels (neuromorphic chips), or light instead of electrons (photonic computing). Each trades the reliability of digital gates for possible energy savings. Whether any will beat digital hardware on useful workloads at scale is not settled.

**Open questions.**

- How close real computing can come to the thermodynamic limit.
- Whether reversible or analogue hardware can win in practice.
- How to stop data movement from dominating energy in AI systems.

?? What does Landauer's principle say?
- Gates cannot be built from transistors.
- *Erasing a bit of information must release at least $kT\ln 2$ of heat.
- Every computation takes at least one second.
- Reversible circuits are impossible.
>> Irreversibly erasing information has a minimum thermodynamic cost, though real chips are far above it.

@@ superconductors
say: Some materials carry current with no resistance at all when cooled enough.
mixup: A superconductor is not just a very good conductor. Copper and silver get better when cooled but never reach zero. A superconductor drops to exactly zero resistance below a sharp temperature, and it also pushes magnetic fields out of its inside, which a hypothetical perfect conductor would not do.
real: In 1911, in Leiden, Heike Kamerlingh Onnes and his team cooled mercury with liquid helium and found that its electrical resistance did not fade gradually but vanished suddenly, at about 4.2 kelvin. In 1986 Georg Bednorz and Alex Müller reported superconductivity in a copper-oxide ceramic at around 30 K, and in 1987 a material called YBCO went superconducting near 93 K, above the boiling point of liquid nitrogen.

## 1
Picture a long corridor where people have to squeeze past a crowd to get through. Everyone moving along it loses energy shoving. That is an ordinary wire: moving charge keeps bumping into the atoms of the material, and each bump turns energy into heat.

Now imagine that, below a certain cold temperature, the crowd steps aside and arranges itself into pairs that glide through together in perfect step. Nothing bumps and no energy is lost. A current started in a loop of such wire keeps going, round and round, with nobody pushing it.

That is a **superconductor**. Below its critical temperature, the electrons in certain materials pair up and move as one flowing sheet, and the resistance falls to exactly zero. Superconducting magnets in hospital scanners have run for years on a current started once.

The catch is the cold. Most superconductors need cooling to a few degrees above absolute zero.

?? What happens to the resistance of a superconductor when it is cooled below its critical temperature?
- It slowly decreases but never reaches zero.
- *It drops to zero.
- It doubles.
- It stays the same, but the wire becomes magnetic.
>> Below the critical temperature the resistance vanishes, and current flows with no loss.

## 2
A **superconductor** is a material that, below a **critical temperature** $T_c$, has two properties:

1. **Zero electrical resistance.** A direct current flows without any loss.
2. **The Meissner effect.** It expels magnetic field from its inside (Meissner and Ochsenfeld, 1933). A magnet floats above a cooled superconductor because the expelled field pushes it up.

Both are needed to call it a superconductor. Zero resistance alone would only freeze in whatever field was already there. Expelling field is a sign of a new phase of matter, not just an excellent conductor ([[phase-transitions]]).

**Limits.** Superconductivity is lost if you exceed any of three limits: the critical **temperature**, the critical **magnetic field**, or the critical **current**.

**Why it happens.** In ordinary superconductors, the BCS theory (Bardeen, Cooper and Schrieffer, 1957) explains that electrons are weakly attracted to each other through vibrations of the crystal lattice and form **Cooper pairs**. All pairs fall into one shared quantum state, so scattering one pair costs more energy than the collisions can provide ([[quantum-materials]]).

**Where you meet it.** MRI scanners, particle accelerators such as the Large Hadron Collider, research magnets for fusion, and some quantum computers ([[qubit-hardware]]).

**How to think about it.** It builds on [[resistance-ohm|resistance]] by showing the case where the ratio $V/I$ is exactly zero. Reaching that state is a sudden change at a set temperature, like water freezing, so it belongs with [[phase-transitions]].

?? What additional property, besides zero resistance, defines a superconductor?
- It glows in the dark.
- *It expels magnetic fields from its interior (the Meissner effect).
- It is always a metal that is magnetic at room temperature.
- It cannot carry any current.
>> Field expulsion shows it is a distinct state of matter, not merely a perfect conductor.

## 3
**Worked example: how long would a current last?** A loop with inductance $L$ and a small resistance $R$ loses current as

$$I(t) = I_0\, e^{-Rt/L}$$

with time constant $\tau = L/R$ ([[induction]]). Take a magnet coil with $L = 10$ H, carrying 500 A. It stores $\tfrac{1}{2} L I^2 = \tfrac{1}{2}(10)(500)^2 = 1.25$ MJ.

| Resistance of the loop | Time constant $L/R$ |
|---|---|
| 0.01 $\Omega$ (a good copper joint) | 1,000 s, about 17 minutes |
| $10^{-6}\ \Omega$ (very good) | $10^{7}$ s, about 4 months |
| $10^{-12}\ \Omega$ | $10^{13}$ s, about 300,000 years |

Careful experiments have set tight limits. File and Mills (1963) watched a current in a superconducting ring for more than a year and saw no change they could detect, which put the decay time at more than about 100,000 years.

**The three limits.** Take a superconducting wire made of niobium-titanium, with $T_c \approx 9$ K, in a liquid helium bath at 4.2 K. It works there. Warm it above 9 K, or push the magnetic field above its upper limit (roughly 10 T at 4.2 K), or exceed its critical current, and it goes "normal" and resistive. That sudden loss is called a **quench**: the stored energy turns to heat in the small part that quenches, which can damage the magnet, so magnets carry quench-protection systems.

**Cooling choices.** Liquid helium boils at 4.2 K, liquid nitrogen at 77 K. A material with $T_c$ above 77 K, like YBCO at 93 K, can use the far cheaper nitrogen.

?? A superconducting ring carries current for a year with no detectable change. What does that tell us?
- That its resistance is tiny but exactly known.
- *That its resistance is below a very small limit, far lower than any copper wire could reach.
- That the ring is being recharged by a battery.
- That the experiment is impossible.
>> Because decay time is $L/R$, a very long lack of decay means $R$ must be extremely small.

## 4
**Under the hood (specialist)**

**Two kinds of superconductor.** In **type I** (most pure elements), a magnetic field is fully expelled until a critical value, then superconductivity ends abruptly. In **type II** (alloys and ceramics), above a lower critical field the field enters as thin tubes of flux, vortices, each surrounded by a circulating current, while the rest stays superconducting. Type II survive to far higher fields, which is what makes strong magnets possible. If the vortices can move, they dissipate energy, so useful wire needs **flux pinning**, defects that hold the vortices in place.

**BCS numbers.** BCS theory gives an energy gap in the electron spectrum, $2\Delta \approx 3.5\,k_B T_c$. The pairs have a coherence length, the size of a pair, from tens of nanometres to over a micrometre in classic superconductors, and the field penetrates only a short depth $\lambda$ (tens of nanometres) into the surface, from the London equations (the brothers Fritz and Heinz London, 1935).

**Josephson junctions.** Two superconductors separated by a very thin insulator pass a supercurrent $I = I_c \sin\phi$, where $\phi$ is the difference in the quantum phase between them (Josephson, 1962). Junctions are the elements of SQUIDs, the most sensitive magnetic-field detectors known, and of superconducting qubits.

**Materials.**

| Material | $T_c$ | Notes |
|---|---|---|
| Niobium-titanium (NbTi) | about 9 K | Ductile wire; used in MRI and the LHC |
| Niobium-tin (Nb$_3$Sn) | about 18 K | Higher field, brittle |
| YBCO (cuprate) | about 93 K | Ceramic tape; liquid-nitrogen cooling |
| MgB$_2$ | about 39 K | Found in 2001; cheap |

**Where AI meets it.** Two real connections. First, superconducting circuits are one leading way to build qubits. Google's superconducting chip Willow (2024) has 105 qubits ([[qubit-hardware]]), and cooling such chips to around 10 to 20 millikelvin needs dilution refrigerators. Second, machine learning has been used to guess which materials might superconduct. Stanev and colleagues (2018) trained models on a database of known superconductors to predict their critical temperatures. The results were useful for ranking candidates, but such models predict poorly for kinds of material that are missing from the data, so they have not yet found a new high-temperature family on their own.

?? Why do magnets for strong fields use type II superconductors?
- They are cheaper than copper.
- *They remain superconducting up to much higher fields, because field enters as pinned vortices.
- They have no critical temperature.
- They only work above 100 K.
>> Type II materials tolerate field by letting it in as vortices, which pinning can hold in place.

## 5
**The frontier**

**How do cuprates work?** BCS theory explains superconductors where lattice vibrations glue the electrons into pairs. The copper-oxide family, discovered in 1986, has $T_c$ up to about 133 K at normal pressure, far higher than BCS was expected to allow, and nearly forty years on there is no agreed explanation of the pairing. Proposals centre on magnetic interactions between electrons, yet none has been accepted by all. These materials also show the "strange metal" resistance above $T_c$ ([[resistance-ohm]]).

**Hydrides under pressure.** Drozdov and colleagues (2015) reported superconductivity in compressed hydrogen sulphide at about 203 K, at pressures near 150 gigapascals, roughly 1.5 million atmospheres. Later work reported lanthanum hydride near 250 K at around 170 GPa. These support the view that hydrogen-rich materials can be conventional BCS superconductors at high $T_c$, but they exist only inside diamond-anvil cells, so they are not useful for wires.

**Claims that failed.** Not every claim has survived. A 2020 Nature paper reporting room-temperature superconductivity in a carbon-sulphur-hydride and a 2023 one on a nitrogen-doped lutetium hydride were both retracted after other researchers questioned the data. In 2023, the copper-doped lead apatite LK-99 drew worldwide attention, but replication attempts found its apparent signs were explained by impurities. These episodes show why a claim needs both zero resistance and the Meissner effect, in several independent laboratories.

**Nickelates.** In 2019, Li and colleagues reported superconductivity in a thin film of nickel oxide, a family chosen because it resembles the cuprates. It widens the search for clues to the cuprate puzzle.

**Open questions.**

- What pairs the electrons in the cuprates and nickelates.
- Whether any material can superconduct at room temperature and normal pressure.
- Whether learned models can propose truly new superconductors, not just rank known ones.

?? Why is zero resistance alone not enough to claim a new superconductor?
- Zero resistance is impossible to measure.
- *The Meissner effect (expulsion of field) must also be seen, or impurities and measurement errors can mimic a drop in resistance.
- Zero resistance only happens above room temperature.
- Superconductors must have measurable resistance.
>> Several disputed claims showed that one signal can mislead, so both signatures, in repeated experiments, are expected.

