@@ gas-laws
say: The pressure, volume and temperature of a gas are tied together by simple rules, because pressure is the push of countless particles hitting the walls.
mixup: Temperature in the gas laws must be measured from absolute zero (kelvin), not in degrees Celsius. Doubling 20 °C does not double the pressure; doubling 293 K does.
real: In 1662 Robert Boyle published experiments in which he trapped air in the short closed arm of a J-shaped glass tube and poured mercury into the long open arm. Each time he added mercury, the trapped air shrank, and he found that its volume went down in step as the pressure on it went up. The result became known as Boyle's law.

## 1
Squeeze a bicycle pump with your thumb over the end. The air pushes back harder and harder as the space gets smaller. Let go, and the plunger springs out.

Now picture the air as a huge crowd of tiny balls, flying about and bouncing off every surface. The push you feel is the sum of all those bounces. Squeeze the same balls into a smaller space and they hit the walls more often, so the push grows. Warm the balls up and they move faster and hit harder, so the push grows again.

A sealed bag of crisps on a mountain swells because outside there are fewer air balls pushing back, so the balls inside win and the bag puffs out.

The rules that say exactly how pressure, volume and temperature are linked are called the **gas laws**.

?? Why does a sealed crisp bag swell when it is carried up a mountain?
- The crisps give off gas as they get colder.
- *The air outside pushes less, so the air trapped inside spreads out and stretches the bag.
- Gravity is weaker so the air gets lighter.
- The bag gets hotter on mountains.
>> With less pressure outside, the trapped air expands until the bag's skin pushes back with the same force.

## 2
A **gas law** is a rule linking the pressure $P$, volume $V$, temperature $T$ and amount $n$ of a gas. The three classic ones each hold two things fixed:

- **Boyle's law**: at fixed temperature, $PV$ is constant. Halve the volume and the pressure doubles.
- **Charles's law**: at fixed pressure, volume is proportional to temperature. Warm a balloon and it grows.
- **Gay-Lussac's law**: at fixed volume, pressure is proportional to temperature. A sealed can heated in a fire builds up pressure.

They combine into the **ideal gas law**:

$$PV = nRT$$

Here $R \approx 8.314$ J/(mol K) is the gas constant, and $T$ must be in kelvin, the scale that starts at absolute zero ([[heat-and-temperature]]).

**Where you meet it.** Tyres, scuba tanks, weather balloons and engines all rely on these rules. The air itself follows them, which is why pressure and temperature change as you climb ([[atmosphere]]).

**What it is not.** It is not exact. Real gases drift from it when squeezed hard or cooled close to turning liquid.

**How to think about it.** The laws are not separate facts to memorise. They are one picture of particles bouncing off walls ([[particle-model]]), and [[kinetic-theory]] shows why that picture gives exactly these rules.

?? A sealed rigid container of gas is heated from 300 K to 600 K. What happens to the pressure?
- It stays the same.
- It halves.
- *It doubles.
- It goes up by 300 pascals.
>> At fixed volume and amount, pressure is proportional to absolute temperature, and 600 K is twice 300 K.

## 3
**The crisp bag, by hand.** Suppose a bag is sealed at sea level, where the pressure is about 101 kPa, and holds 1.00 litre of air. You drive up to 3,000 m, where the air pressure is about 70 kPa. Assume the temperature stays the same.

Boyle's law says $P_1V_1 = P_2V_2$, so

$$V_2 = \frac{P_1V_1}{P_2} = \frac{101 \times 1.00}{70} \approx 1.44 \text{ litres}$$

The bag wants to grow by nearly half. A thin foil bag stretches and looks ready to burst.

**A scuba tank.** A 12-litre tank filled to 200 times atmospheric pressure (about 200 bar) holds air that would fill about $12 \times 200 = 2{,}400$ litres at the surface. At 20 m below the surface the water adds about 2 atmospheres, so a diver breathes air at about 3 atmospheres, and each breath uses three times as much air as it would at the surface. The tank empties three times as fast.

**Finding how many particles.** One mole of an ideal gas at 273.15 K and 101.325 kPa takes up

$$V = \frac{nRT}{P} = \frac{1 \times 8.314 \times 273.15}{101{,}325} \approx 0.0224 \text{ m}^3 = 22.4 \text{ litres}$$

and holds $6.02 \times 10^{23}$ molecules. That number is the same for every ideal gas, a result due to Avogadro (1811).

**Checking temperature units.** A tyre is at 20 °C with gauge pressure 2.0 bar, so its absolute pressure is about 3.0 bar. After a fast drive it reaches 50 °C. In kelvin the temperature goes from 293 K to 323 K, a factor of 1.10, so the absolute pressure rises to about 3.3 bar. Using Celsius numbers by mistake would give a factor of 2.5 and a ridiculous answer.

?? A gas at 2.0 atmospheres is allowed to expand at constant temperature until its volume is four times larger. What is its new pressure?
- 8.0 atmospheres
- 2.0 atmospheres
- 1.0 atmosphere
- *0.5 atmospheres
>> Boyle's law keeps $PV$ constant, so four times the volume means a quarter of the pressure.

## 4
**Under the hood (specialist).** The ideal gas law assumes point-like particles that never attract each other. Both assumptions fail for real gases, and the first correction is the **van der Waals equation** (1873):

$$\left(P + \frac{a\,n^2}{V^2}\right)(V - nb) = nRT$$

The term $b$ is the volume the molecules themselves take up, so the free space is smaller than $V$. The term $a$ accounts for the weak attraction between molecules, which lowers the pressure they push on the wall. Values of $a$ and $b$ are tabulated for each gas; for nitrogen $a \approx 0.137$ Pa m$^6$/mol$^2$ and $b \approx 3.9 \times 10^{-5}$ m$^3$/mol.

Engineers use the **compressibility factor** $Z = PV/(nRT)$. For an ideal gas $Z = 1$. For nitrogen near room temperature $Z$ is within about 1 per cent of 1 at 1 atmosphere, but is noticeably different at hundreds of atmospheres. At high enough pressure, repulsion wins and $Z$ rises above 1.

| Situation | What happens | Which law helps |
|---|---|---|
| Pumping a tyre | Air warms as it is squeezed | Boyle plus first law of heat |
| Weather balloon rising | Grows as pressure falls | Boyle, adjusted for cooling |
| Pressure cooker | Higher pressure raises boiling point | Gay-Lussac for the steam space |
| Hot-air balloon | Hot air is less dense | Charles, ideal gas density |

**Methods.** The constants are measured by trapping a known amount of gas, controlling temperature in a bath, and reading pressure with a gauge. Gas thermometers, which use the gas law itself, were long used to realise the Kelvin scale. In 2019 the kelvin was redefined by fixing the value of the Boltzmann constant.

**Limits.** The ideal law fails near condensation, at very high pressure, and for gases whose molecules are polar or large. Near the **critical point**, where liquid and gas become the same fluid, no simple equation of state is accurate, and the gas laws stop being a good guide.

?? Why does the van der Waals equation subtract $nb$ from the volume?
- Because the container shrinks when heated.
- *Because the molecules take up some space, so the room they can move in is smaller than the container.
- Because temperature is measured in kelvin.
- Because the gas is moving.
>> The molecules' own volume is not available for free flight, so the effective volume is $V - nb$.

## 5
**Open problems and recent work.**

**Dense fluids.** There is still no exact equation of state for a dense real fluid derived purely from the forces between molecules. Van der Waals showed in his 1873 thesis that a simple correction captures the shift from gas to liquid and the existence of a critical point. Modern work uses computer simulation and approximate theories of the liquid state, and engineers still rely on fitted equations for each substance.

**Quantum gases.** At very low temperatures the classical gas laws break because the particles' wave nature matters. In 1995 groups led by Eric Cornell and Carl Wieman at Boulder, and by Wolfgang Ketterle at MIT, cooled clouds of dilute atoms to a few hundred billionths of a kelvin above absolute zero and made a Bose-Einstein condensate, a gas in which a large fraction of the atoms share one quantum state. The ideal gas law as written no longer describes it.

**Strongly interacting gases.** Cold gases of fermionic atoms tuned so their interactions are as strong as quantum mechanics allows behave in a way that depends on very little detail of the atoms. Describing this "unitary" gas from first principles, and relating it to systems such as neutron star matter, is an active area of research.

**Unknown.** Whether a compact, accurate equation of state for any fluid can be derived from the molecular forces alone, with no fitting, is still open.

?? What does the compressibility factor $Z$ tell you?
- The temperature of the gas.
- The number of molecules in the container.
- *How far a real gas departs from ideal behaviour, with $Z = 1$ meaning ideal.
- The speed of sound in the gas.
>> It is the ratio of the real $PV$ to the ideal $nRT$, so it measures the deviation from the ideal gas law.

@@ kinetic-theory
say: A gas's pressure and temperature can be worked out by averaging over the motions of enormous numbers of molecules, none of which needs to be followed one by one.
mixup: Temperature is not the speed of one molecule. Individual molecules speed up and slow down all the time; temperature is tied to the average energy of motion of the whole crowd.
real: In 1827 the botanist Robert Brown watched pollen grains jiggling in water under a microscope, and could not explain it. In 1905 Albert Einstein showed that the jiggling is what you would expect if water is made of molecules constantly bumping the grains, and gave a formula for how far a grain should wander. Jean Perrin's careful measurements a few years later matched it, which helped convince the last doubters that molecules are real.

## 1
Imagine a huge, crowded hall where thousands of people are walking about in random directions, bumping into one another and the walls. You cannot follow any one person. But you can still say something steady about the whole hall: how hard the crowd pushes on a door, and how fast people move on average.

A gas is like that, only with far more people: in a single breath there are about $10^{22}$ molecules. Each one moves at hundreds of metres per second and changes direction every few billionths of a second. Yet the pressure on a wall hardly flickers, because so many tiny hits add up to a smooth, steady push.

**Kinetic theory** is the way of explaining pressure and temperature from this crowd of moving molecules. Large numbers turn chaos into a calm, predictable average.

?? Why is the pressure of a gas so steady even though each molecule moves randomly?
- Because molecules move in orderly lines.
- *Because an enormous number of tiny, random hits add up to a nearly constant push.
- Because molecules never touch the walls.
- Because the walls absorb the molecules.
>> With around $10^{22}$ molecules per breath, the random ups and downs of individual hits average out.

## 2
**Kinetic theory** treats a gas as many small particles in constant random motion, colliding with each other and with the walls. Three ideas follow.

- **Pressure** is the average force per unit area from molecules bouncing off a wall. Each bounce hands the wall a little momentum ([[momentum]]).
- **Temperature** measures the average kinetic energy of the molecules' motion. For one particle in a simple gas, the average is $\tfrac{3}{2}k_BT$, where $k_B$ is the Boltzmann constant.
- **Heat flow** happens as fast molecules in a hot region collide with slower ones, passing on energy until the average evens out.

The theory explains the [[gas-laws]]: heat a gas and the molecules move faster, so they hit harder and more often. It also explains why a gas fills any container, why smells spread slowly, and why a hot gas spreads heat to a cold one.

**What it is not.** It is not a story about every molecule. It is a statement about [[average|averages]] over enormous crowds, which is why it works so well with such large numbers.

**How to think about it.** Kinetic theory is the first and clearest example of a bridge from the microscopic to the everyday: laws of single particles produce laws of crowds. That bridge is what later became [[microstates|statistical mechanics]].

?? If you heat a gas, what happens to the average speed of its molecules?
- It falls.
- It stays the same, but they get heavier.
- *It rises, because temperature measures their average energy of motion.
- It becomes the same for every molecule.
>> Higher temperature means a higher average kinetic energy, and so a higher typical speed.

## 3
**How fast are the molecules in the air?** For a molecule of mass $m$, setting average kinetic energy to $\tfrac{3}{2}k_BT$ gives a typical speed (the root-mean-square speed):

$$v_{\text{rms}} = \sqrt{\frac{3k_BT}{m}}$$

Take nitrogen at 300 K. One molecule has mass $28 \times 1.66 \times 10^{-27} \approx 4.65 \times 10^{-26}$ kg, and $k_B = 1.38 \times 10^{-23}$ J/K.

$$3k_BT = 3 \times 1.38 \times 10^{-23} \times 300 \approx 1.24 \times 10^{-20} \text{ J}$$

$$v_{\text{rms}} = \sqrt{\frac{1.24 \times 10^{-20}}{4.65 \times 10^{-26}}} \approx \sqrt{2.67 \times 10^{5}} \approx 517 \text{ m/s}$$

That is about 1,860 km/h, faster than a typical jet airliner, and roughly 1.5 times the speed of sound in air.

**Where does the pressure formula come from?** Picture a box of side $L$ with one molecule bouncing between two opposite walls at speed $v_x$.

1. Each bounce reverses its momentum, handing the wall $2mv_x$.
2. It crosses the box and back in time $2L/v_x$, so it hits that wall $v_x/2L$ times a second.
3. The average force from one molecule is $2mv_x \times v_x/2L = mv_x^2/L$.
4. Add $N$ molecules, divide by the wall area $L^2$, and replace $v_x^2$ by one third of the average of $v^2$ (motion is equally spread over the three directions):

$$P = \frac{N m \overline{v^2}}{3V}$$

Since $\tfrac12 m\overline{v^2} = \tfrac32 k_BT$, we get $PV = Nk_BT$, which is the ideal gas law derived from nothing but bouncing balls.

**Light molecules move faster.** Hydrogen is 14 times lighter than nitrogen, so at the same temperature its rms speed is about $\sqrt{14} \approx 3.7$ times larger, around 1,900 m/s. This is why a planet's weak gravity loses hydrogen first.

?? At the same temperature, how does the rms speed of helium (mass 4 units) compare with nitrogen (mass 28 units)?
- The same.
- Helium is $\sqrt{7}$ times slower.
- *Helium is about $\sqrt{7} \approx 2.6$ times faster.
- Helium is 7 times faster.
>> $v_{\text{rms}}$ is proportional to $1/\sqrt{m}$, and $28/4 = 7$.

## 4
**Under the hood (specialist).** Not all molecules have the same speed. In 1860 James Clerk Maxwell worked out the spread, and Ludwig Boltzmann later put it on firmer ground. For a gas in equilibrium, the fraction of molecules with speed between $v$ and $v + dv$ is

$$f(v)\,dv = 4\pi\left(\frac{m}{2\pi k_BT}\right)^{3/2} v^2 e^{-mv^2/(2k_BT)}\,dv$$

This **Maxwell-Boltzmann distribution** rises as $v^2$ at low speeds, peaks at $v_p = \sqrt{2k_BT/m}$, and falls off with an exponential tail. The mean speed is $\sqrt{8k_BT/\pi m}$ and the rms speed is $\sqrt{3k_BT/m}$, so $v_p < \bar v < v_{\text{rms}}$. Chemical reactions are often driven by the fast tail, which is why a modest rise in temperature can speed a reaction a lot ([[reaction-rates]]).

**Mean free path.** A molecule travels on average $\lambda = 1/(\sqrt{2}\,\pi d^2 n)$ between collisions, where $d$ is the molecular diameter and $n$ the number per unit volume. For air at room conditions that is about 70 nanometres, and a molecule suffers billions of collisions each second. This is what makes a gas diffuse slowly even though molecules move fast: each one zigzags.

**Transport.** The same picture predicts viscosity, thermal conductivity and diffusion. A surprising result, which Maxwell derived and then confirmed by experiment, is that a dilute gas's viscosity does not depend on its density, because more molecules carry momentum but also collide more often.

**Methods.** The theory is tested by effusion through tiny holes (lighter molecules escape faster), by molecular-beam experiments that measure speed distributions directly, and by simulating thousands of molecules on a computer (molecular dynamics).

**Limits.** Kinetic theory assumes a dilute gas with brief collisions. In dense gases and liquids, molecules interact with many neighbours at once, and the simple picture needs heavy corrections. At very low temperature, quantum effects change the distribution.

**Where AI meets it.** Molecular dynamics, the computer version of kinetic theory, now often uses neural networks trained on quantum calculations to supply the forces between atoms, so simulations are far more accurate than with hand-written force formulas. The speed distribution above is also an example of the [[boltzmann-distribution]], the same exponential weighting that later appears in machine learning as the softmax with a temperature ([[softmax]]). The link is a shared formula, not a shared mechanism.

?? What does the Maxwell-Boltzmann distribution describe?
- The position of every molecule at one moment.
- *How the molecules' speeds are spread out in a gas at a given temperature.
- The density of the gas.
- The colour of the gas.
>> It gives the fraction of molecules at each speed once the gas is in equilibrium.

## 5
**Open problems and recent work.**

**Irreversibility.** Kinetic theory's equations of motion for single molecules run equally well forwards and backwards, yet gases always spread out and never gather back. Boltzmann's 1872 H-theorem argued that collisions drive a gas toward equilibrium, but it relied on assuming molecules' velocities are unrelated before they collide. Loschmidt objected in 1876, and the argument over how irreversibility comes out of reversible laws still continues in the philosophy of physics ([[second-law]]).

**Proof from first principles.** Oscar Lanford (1975) showed that Boltzmann's equation follows from the motion of hard spheres, but only for a very short time. More recent work by Deng, Hani and Ma (2024) claims to extend the derivation to arbitrarily long times, for as long as the solution of the Boltzmann equation exists, for hard spheres in the low-density limit; the result is recent and mathematicians are still checking and building on it.

**Beyond dilute gases.** Dense fluids, gases close to a phase change and gases far from equilibrium need other tools. Extending kinetic theory to rarefied flows around spacecraft, to plasmas, and to quantum fluids such as electrons in graphene that flow like a viscous liquid, is an active research area.

**Unknown.** A complete, rigorous derivation of fluid behaviour for all times from the motion of molecules is not yet proved.

?? What did Lanford's 1975 result show?
- That gases do not obey the ideal gas law.
- *That Boltzmann's equation can be derived from hard-sphere motion, but only for a short time.
- That temperature cannot be defined.
- That molecules are not real.
>> It was a rigorous derivation of the kinetic equation from particle motion, valid only for a brief time interval.

@@ first-law
say: The change in a system's energy equals the heat added to it plus the work done on it, so energy is never made or lost, only moved around.
mixup: Heat is not something a body contains. A hot cup holds internal energy; heat is the name for energy in the process of flowing because of a temperature difference.
real: In the 1840s the English brewer and physicist James Prescott Joule used a falling weight to turn a paddle wheel in an insulated tub of water, and measured the tiny rise in temperature with an exceptionally sensitive thermometer. He found that a fixed amount of mechanical work always gave the same warming, showing that heat and work are two forms of the same thing. The number he found is close to the modern value of about 4.18 joules per calorie.

## 1
Rub your hands together hard. They get warm. Where did the warmth come from? You did not pour any in. But you did work: you pushed, with effort from your muscles, against the friction between your palms.

The effort did not vanish. It turned into warmth, which is really the jiggling of the tiny particles in your skin getting a little faster.

Think of energy as money in a bank account. You can pay into it by adding heat, or by doing work on it. You can take money out in the same two ways. The balance, called the **internal energy**, changes by exactly what you paid in minus what you took out. No money appears from nowhere.

That bookkeeping rule is the **first law of thermodynamics**.

?? You rub your hands together and they warm up. What does the first law say about this?
- The warmth was created from nothing.
- The warmth came from the cold air.
- *The work you did against friction was turned into extra internal energy of your hands.
- Heat is made of friction.
>> Energy is conserved, so work done on the hands adds to their internal energy, which shows up as warmth.

## 2
The **first law of thermodynamics** says that for any system,

$$\Delta U = Q + W$$

where $\Delta U$ is the change in internal energy, $Q$ is the heat added to the system, and $W$ is the work done on it. (Some books write $\Delta U = Q - W$ with $W$ as work done by the system. Both are the same law with different sign conventions; always check which one a book uses.)

It is the law of [[conservation-of-energy]] written to include heat as a way of moving energy ([[heat-and-temperature]]), alongside work ([[work-energy]]).

**Where you meet it.** Engine designers, refrigerator makers and power station engineers keep an energy account with this law. So does anyone who asks how much fuel it takes to boil a kettle.

**What it is not.** It does not say which way things happen. It would allow a cup of coffee to warm itself using the cold air, as long as the energy added matched the energy taken. That ban comes from the [[second-law]].

**How to think about it.** Internal energy is a **state**: it depends only on the system's present condition. Heat and work are **processes**, ways of changing that state. The same change of state can be reached by different mixes of heat and work, which is what Joule showed.

?? A gas absorbs 500 J of heat and does 200 J of work pushing a piston outwards. By how much does its internal energy change?
- 700 J
- *300 J
- 200 J
- 500 J
>> The work done by the gas takes 200 J out of the 500 J that came in, so the internal energy rises by 300 J.

## 3
**Joule's experiment by hand.** Water has a specific heat capacity of about 4,186 J per kilogram per kelvin. To warm 1 kg of water by 1 K you must supply 4,186 J, whether as heat from a flame or as work from a paddle.

Joule's falling weight of mass $m$ dropping a height $h$ delivers energy $mgh$. A 10 kg weight falling 2 m gives

$$mgh = 10 \times 9.8 \times 2 = 196 \text{ J}$$

Spread over 1 kg of water, that raises the temperature by $196/4186 \approx 0.047$ K. Joule had to drop weights many times and measure changes of a few hundredths of a degree, which is why he needed such an exacting thermometer.

**Compressing air.** A bicycle pump pushes the piston in, doing 120 J of work on the air inside. The gas loses 20 J as heat through the pump walls. Then

$$\Delta U = Q + W = -20 + 120 = +100 \text{ J}$$

so the air's internal energy goes up by 100 J, and the pump gets warm.

**Four basic processes.** For a gas in a cylinder:

| Process | What is held fixed | What the law says |
|---|---|---|
| Constant volume | No work is done | $\Delta U = Q$ |
| Isothermal (ideal gas) | $\Delta U = 0$ | $Q = -W$ |
| Adiabatic | No heat flows | $\Delta U = W$ |
| Constant pressure | Piston free to move | $Q = \Delta U + P\Delta V$ |

**Checking a claim.** Someone says they have a machine that gives out 300 J of work every cycle but takes in only 200 J of heat and returns to its starting state. In a full cycle $\Delta U = 0$, so work out must equal heat in, 200 J. The claim of 300 J breaks the first law.

?? A system's internal energy falls by 50 J while it gives out 20 J of heat. Which statement is correct?
- 30 J of work was done on it.
- 70 J of work was done on it.
- *It did 30 J of work on its surroundings.
- It did 70 J of work on its surroundings.
>> $\Delta U = Q + W$ gives $-50 = -20 + W$, so $W = -30$ J, meaning the system did 30 J of work.

## 4
**Under the hood (specialist).** Internal energy $U$ is a **state function**, so $dU$ is an exact differential, while heat $\delta Q$ and work $\delta W$ are not. Their sum is path independent even though each part separately depends on the path.

For an ideal gas, $U$ depends only on temperature, with $U = \tfrac{3}{2}nRT$ for a monatomic gas and $\tfrac{5}{2}nRT$ for a diatomic gas at ordinary temperatures. The reason for the factor is that each way a molecule can store energy (each quadratic term) holds $\tfrac12 k_BT$ on average, a result called equipartition.

**Enthalpy.** At constant pressure it is more convenient to use $H = U + PV$. Then the heat absorbed equals $\Delta H$. Chemists tabulate enthalpies of reactions for that reason, and engineers use enthalpy to track flows through turbines and compressors.

**Heat capacities.** At constant volume, $C_V = (\partial U/\partial T)_V$. At constant pressure, for an ideal gas, $C_P - C_V = nR$. Their ratio $\gamma = C_P/C_V$ is about 1.67 for monatomic and 1.4 for diatomic gases, and sets how much air warms when compressed quickly: an adiabatic process obeys $PV^\gamma = $ constant.

**Isothermal work.** For an ideal gas compressed slowly at constant temperature, $W = -nRT\ln(V_2/V_1)$ done on it. Squeezing 1 mol at 300 K to half the volume needs $8.314 \times 300 \times \ln 2 \approx 1.73$ kJ, and the same amount flows out as heat.

**Open systems.** For flow through a turbine or pipe, the law is written with enthalpy per unit mass, and includes kinetic and potential energy. This steady-flow energy equation is the basis of power plant design.

**Methods.** Calorimeters measure heat by temperature change in a known mass of water; **bomb calorimeters** burn a sample in a sealed steel vessel to find the energy in food or fuel. The energy figure printed on a food label, in kilocalories, comes from this sort of measurement or from tables built on it.

**Limits.** The law is exact as a statement of energy conservation, but using it for very small systems needs care, since heat and work then fluctuate from run to run, and definitions need refining.

?? Why is $\Delta U$ over a full engine cycle equal to zero?
- Because no heat is added.
- Because engines do no work.
- *Because the system returns to its starting state, and internal energy depends only on the state.
- Because friction cancels it.
>> Internal energy is a state function, so after one full cycle it is back at its original value.

## 5
**Open problems and recent work.**

**Tiny systems.** For a single molecule or a bead dragged through water, the heat and work in any one trial are random. Christopher Jarzynski (1997) found a surprising exact relation: the average of $e^{-W/k_BT}$ over many trials equals $e^{-\Delta F/k_BT}$, where $\Delta F$ is the free-energy difference, even when the process is fast and far from equilibrium. Experiments on single RNA molecules, such as the work of Collin and colleagues (2005), have checked related relations in the laboratory, and the field is called stochastic thermodynamics.

**Energy in the whole universe.** Noether's theorem ties energy conservation to the laws being the same at all times. In an expanding universe, the laws of general relativity do not provide a single, unambiguous total energy for the whole cosmos, so physicists disagree on how to state the first law there. Many say the law holds locally but has no global form; this is a matter of definitions as much as physics.

**Quantum systems.** What counts as heat and what counts as work is delicate when a system is small and quantum, and when information is involved. Researchers are building a "quantum thermodynamics" in which the first law is kept but its parts are redefined.

**Unknown.** Whether a unified definition of heat and work for far-from-equilibrium, strongly quantum systems exists is still debated.

?? What did Joule's paddle-wheel experiments show?
- That water cannot be warmed.
- That energy is lost as friction.
- *That a fixed amount of mechanical work always produces the same amount of heating, so work and heat are two forms of one thing.
- That heat is a fluid.
>> The same work always gave the same warming, so heat is a way of transferring energy rather than a separate substance.

@@ heat-engines
say: A heat engine turns some of the heat flowing from hot to cold into useful work, and it must always give the rest away to something colder.
mixup: Waste heat is not a design flaw that better engineering will remove. Even a perfect engine with no friction must reject heat, and the best possible efficiency is set by the two temperatures alone.
real: In 1824 the young French engineer Sadi Carnot published a short book, Reflections on the Motive Power of Fire, asking how much work a steam engine could possibly get from a given fall of heat. He showed that the answer depends only on the temperatures of the hot and cold places, not on the working fluid or the design. He did this before heat was understood as energy, and his work was largely ignored until others rediscovered it in the 1840s.

## 1
Think of a water wheel. Water falls from a high pond to a low stream, and on the way it turns the wheel, which does useful work. The wheel cannot keep all the water's height: the water must leave at the bottom, still moving, and flow on.

A **heat engine** is the same idea with heat. Heat flows from something hot, such as burning fuel, to something cooler, such as the outside air. On the way, part of it is caught and turned into motion.

Notice what is needed: a hot place and a colder place to dump the rest. With no colder place, heat has nowhere to fall, and the engine stops. That is why a car has a radiator and an exhaust, and why a power station has cooling towers.

?? Why does every heat engine need a colder place to give heat to?
- To keep the engine from rusting.
- *Heat only does work as it flows from hot to cold, so some must always be sent to the cold side.
- To store energy for later.
- Because cold air is lighter.
>> Work comes from the flow of heat down a temperature difference, and the heat that arrives at the cold side is the part that cannot be used.

## 2
A **heat engine** takes in heat $Q_h$ from a hot source, delivers work $W$, and rejects heat $Q_c$ to a cold sink. By the [[first-law]], in each full cycle

$$Q_h = W + Q_c$$

Its **efficiency** is the fraction of the input turned into work ([[power-efficiency]]):

$$\eta = \frac{W}{Q_h} = 1 - \frac{Q_c}{Q_h}$$

Carnot showed that no engine working between a hot temperature $T_h$ and a cold temperature $T_c$ (in kelvin) can do better than

$$\eta_{\max} = 1 - \frac{T_c}{T_h}$$

**Where you meet it.** Car engines, power stations and jet engines are heat engines. Refrigerators and heat pumps run the same cycle backwards, using work to move heat from cold to hot.

**What it is not.** It is not a promise that engines reach this limit. Real engines lose more to friction, to heat leaking, and to burning fuel quickly.

**How to think about it.** The limit comes from the [[second-law]]. Because heat only flows from hot to cold by itself, any engine that turned all its heat into work would let you build a device that moves disorder away for free, which nature does not allow.

?? An engine takes in 1,000 J of heat and rejects 700 J. What is its efficiency?
- 70 per cent
- *30 per cent
- 100 per cent
- 3 per cent
>> The work is 1,000 − 700 = 300 J, and 300/1,000 is 30 per cent.

## 3
**The Carnot limit by hand.** Take an engine fed by a hot source at 600 K (about 327 °C) and cooled by surroundings at 300 K (about 27 °C):

$$\eta_{\max} = 1 - \frac{300}{600} = 0.5$$

So at most half the heat can become work, however clever the design. If the hot side rises to 900 K, the limit becomes $1 - 300/900 \approx 0.67$. Hotter fuel gives a higher ceiling, which is why jet engines and gas turbines push temperatures as high as their metals allow.

**A petrol engine (the Otto cycle).** Air and fuel are squeezed, ignited, expand, and are pushed out. If the **compression ratio** is $r = 10$ and the air has $\gamma = 1.4$, the ideal efficiency is

$$\eta = 1 - r^{1-\gamma} = 1 - 10^{-0.4} \approx 1 - 0.398 = 0.60$$

A real petrol engine reaches about 30 per cent, because of friction, heat lost to the cylinder walls, incomplete burning and the way real air-fuel mixtures behave. Roughly two thirds of the fuel's energy leaves as heat in the exhaust and cooling system.

**Counting the energy.** A power station burns fuel releasing 1,000 MW of heat. It sends out 400 MW of electricity. Then 600 MW is rejected as heat to a river or cooling towers. Its efficiency is 40 per cent.

**Running it backwards.** A heat pump uses work $W$ to move heat from a cold outdoor space at 275 K to a house at 300 K. The best possible heat delivered per unit of work is

$$\text{COP}_{\max} = \frac{T_h}{T_h - T_c} = \frac{300}{25} = 12$$

Real heat pumps manage around 3 to 4, but that still means they deliver three or four joules of heat for each joule of electricity, far more than a plain electric heater, which gives one for one.

?? A Carnot engine works between 500 K and 250 K. What is its maximum efficiency?
- 25 per cent
- 75 per cent
- *50 per cent
- 100 per cent
>> $1 - 250/500 = 0.5$.

## 4
**Under the hood (specialist).** Carnot's ideal engine runs on four reversible steps: isothermal expansion at $T_h$ (taking in $Q_h$), adiabatic expansion cooling to $T_c$, isothermal compression at $T_c$ (rejecting $Q_c$), and adiabatic compression back. In this reversible cycle $Q_h/T_h = Q_c/T_c$, which gives the limit. The argument for why no engine can beat it: an engine better than Carnot's, run alongside a Carnot refrigerator, would move heat from cold to hot with no work input, breaking the Clausius form of the second law.

Real cycles differ.

| Cycle | Used in | Idea | Typical efficiency |
|---|---|---|---|
| Otto | Petrol cars | Fast combustion at nearly constant volume | 25 to 35 per cent |
| Diesel | Lorries, ships | Higher compression, combustion at constant pressure | 35 to 45 per cent |
| Rankine | Steam power stations | Boil, expand through turbine, condense, pump | 33 to 45 per cent |
| Brayton | Gas turbines, jets | Compress, burn, expand through turbine | 35 to 42 per cent alone |
| Combined cycle | Modern gas plants | Gas turbine plus steam turbine on its exhaust | Above 60 per cent |

**Real engines run at finite speed.** A Carnot engine takes infinitely long, so it produces no power. Curzon and Ahlborn (1975) found that an engine tuned for maximum power with heat leaking across finite conductors has efficiency

$$\eta_{CA} = 1 - \sqrt{T_c/T_h}$$

For 600 K and 300 K this gives $1 - 0.707 = 0.29$, strikingly close to what real power stations achieve. It is a model, not an exact law, but it explains why real efficiencies sit well below Carnot.

**Exergy.** Engineers measure how much of an energy flow can still do work with the quantity called exergy. An energy audit of a plant using exergy shows where the avoidable losses are, which is often in the burner and the heat exchangers, not the exhaust.

**Methods.** Test benches measure shaft power with a dynamometer, fuel energy from flow and heating value, and heat loss from temperature and flow in coolant. Efficiency is reported as brake thermal efficiency.

**Limits.** Real cycles are never reversible, working fluids deviate from ideal gases, and materials set the highest usable temperature.

?? Why does a Carnot engine produce no useful power?
- It has too much friction.
- *Reaching the Carnot limit needs infinitely slow, reversible steps.
- It uses the wrong fuel.
- It rejects no heat.
>> Heat must flow across a vanishing temperature difference at every stage, so each cycle would take forever.

## 5
**Open problems and recent work.**

**Power versus efficiency.** Is there a built-in trade-off between how fast an engine runs and how efficient it is? Shiraishi, Saito and Tasaki (2016) proved that, for a broad class of engines, finite power means efficiency strictly below the Carnot limit. Whether specially engineered systems can escape such bounds is debated.

**Tiny engines.** Roßnagel and colleagues (2016) built a heat engine from a single calcium ion trapped by electric fields, with the piston being the ion's own oscillation, and measured its power output. The power was extremely small, and at this scale the work in each cycle fluctuates from run to run.

**Precision costs entropy.** Barato and Seifert (2015) found a "thermodynamic uncertainty relation": for a system driven away from equilibrium, a steadier output (less noise) needs more entropy production. This ties efficiency, precision and speed together for engines as small as molecular motors in cells.

**Quantum engines.** Whether quantum effects such as entanglement can help engines beat classical limits is an open question, and experiments so far have shown behaviour consistent with ordinary thermodynamics in most settings.

**Unknown.** The best trade-offs between power, efficiency and reliability for engines far from equilibrium have not been found.

?? What did Curzon and Ahlborn show in 1975?
- That Carnot's limit is wrong.
- *That an engine tuned for maximum power has efficiency near $1 - \sqrt{T_c/T_h}$, closer to real plants than Carnot's limit.
- That engines can be 100 per cent efficient.
- That heat pumps do not work.
>> Their finite-time model gives the efficiency at maximum power, which fits real power stations well.

@@ second-law
say: In an isolated system, total disorder (entropy) never goes down, which is why heat flows from hot to cold and why time seems to run in one direction.
mixup: The second law does not say order can never appear. A fridge, a crystal and a living cell are ordered. The law says that when you count the surroundings too, total entropy does not fall.
real: In 1865 the German physicist Rudolf Clausius coined the word entropy for the quantity that had to be added to the picture of heat flow, building it from a Greek word for transformation. He ended his paper with a pair of statements: the energy of the universe is constant, and the entropy of the universe tends toward a maximum.

## 1
Drop an egg on the floor. It breaks and spreads. Now picture the film played backwards: the pieces gather and jump into your hand as a whole egg. You know at once the film is running the wrong way. Nothing in the laws of motion forbids it, yet it never happens.

Why? There are enormously many ways for the pieces to be scattered, and only one way for them to form a neat egg. Left to chance, things end up in the muddled arrangements simply because there are so many more of them.

The same goes for heat. A hot drink in a cool room gives heat to the air, never the other way. The warmth spreads out, because there are far more ways to share energy among many particles than to keep it in one place.

The rule that things drift towards the more disordered arrangements is the **second law of thermodynamics**.

?? Why do broken eggs not put themselves back together?
- It breaks a law of motion.
- *There are vastly more scattered arrangements than neat ones, so chance leads towards the scattered.
- Gravity forbids it.
- Eggs are too heavy.
>> Reversing the film is not impossible by the laws of motion, but it is unimaginably unlikely.

## 2
The **second law of thermodynamics** can be put in several ways that turn out to be the same law.

- **Clausius form**: heat does not flow by itself from a colder body to a hotter one.
- **Kelvin form**: no engine can turn heat from one source entirely into work with no other effect ([[heat-engines]]).
- **Entropy form**: for an isolated system, the entropy $S$ never decreases:

$$\Delta S \ge 0$$

**Entropy** is a measure of how many microscopic arrangements match what you see ([[entropy-physics]], [[microstates]]). More ways means higher entropy.

**Where you meet it.** The law limits every engine and refrigerator, and it is why a hot drink always cools to room temperature and a bounced ball always stops.

**What it is not.** It is not a law of "decay". Life, snowflakes and computers are all ordered, but they pay for their order by passing disorder to their surroundings. A fridge cools its contents by warming the kitchen more than it cools the inside.

**How to think about it.** The [[first-law]] says energy is conserved; the second adds a one-way rule on how it can be used. Energy at high temperature is more useful than the same amount spread thinly at low temperature.

?? Can a fridge make the inside colder without breaking the second law?
- No, it is forbidden.
- *Yes, because it uses work and releases at least as much entropy as heat into the room.
- Only if the door is open.
- Only if no electricity is used.
>> Total entropy including the room does not fall, so local cooling is allowed when paid for with work.

## 3
**Entropy of heat flow by hand.** For heat $Q$ flowing in or out at temperature $T$, the entropy change is $Q/T$.

A hot object at 400 K gives 1.0 J of heat to a cold object at 300 K.

- Hot object: $\Delta S = -1.0/400 = -0.00250$ J/K.
- Cold object: $\Delta S = +1.0/300 = +0.00333$ J/K.
- Total: $+0.00083$ J/K, which is positive.

Heat flowing from hot to cold increases total entropy, so the law allows it. Now try the reverse, 1.0 J from cold to hot. Then the total is $-0.00083$ J/K, which the law forbids. That is the Clausius statement made quantitative.

**A coin counting argument.** Take 100 fair coins. The "all heads" state can happen in exactly 1 way. "50 heads" can happen in $\binom{100}{50} \approx 1.0 \times 10^{29}$ ways. If you shake the coins at random, the chance of finding all heads is about $1$ in $1.3 \times 10^{30}$. With a real gas you have not 100 but $10^{23}$ particles, and the odds against the ordered state are beyond astronomically small.

**Boltzmann's formula.** The entropy of a state with $W$ microscopic arrangements is

$$S = k_B \ln W$$

For the coins, using $k_B = 1.38 \times 10^{-23}$ J/K: the 50-heads state has $S = k_B \ln(10^{29}) \approx 9.2 \times 10^{-22}$ J/K and the all-heads state has $S = k_B \ln 1 = 0$. Entropy is a count, turned into a convenient scale by taking the logarithm.

**Ice melting.** 1 kg of ice melts at 273 K, absorbing 334,000 J. Its entropy rises by $334{,}000/273 \approx 1{,}220$ J/K. The room that gave the heat, at 293 K, loses $334{,}000/293 \approx 1{,}140$ J/K. Net change: about $+80$ J/K, positive, as the law requires.

?? Heat Q = 600 J flows from a body at 600 K to one at 300 K. What is the total entropy change?
- $-1$ J/K
- 0 J/K
- *$+1$ J/K
- $+3$ J/K
>> The hot body loses $600/600 = 1$ J/K and the cold one gains $600/300 = 2$ J/K, so the total is $+1$ J/K.

## 4
**Under the hood (specialist).** Boltzmann's statistical definition $S = k_B\ln W$ ties entropy to counting. Gibbs generalised it to

$$S = -k_B \sum_i p_i \ln p_i$$

where $p_i$ is the probability of microstate $i$. For equally likely states this reduces to Boltzmann's formula.

**Why entropy rises.** In a closed system, states of high entropy are overwhelmingly more numerous than states of low entropy, and the system wanders into them. For a gas of $N$ particles, the chance that all of them gather in the left half of a box is $2^{-N}$. With $N = 10^{23}$, that is not zero but is never observed.

**Entropy is a state function.** For a reversible process $dS = \delta Q_{\text{rev}}/T$. The Clausius inequality, $\oint \delta Q/T \le 0$ around any cycle, is the mathematical form of the second law, with equality only for reversible cycles.

**Free energy.** At constant temperature and pressure, a process can occur spontaneously only if the Gibbs free energy $G = H - TS$ decreases. Chemists use this daily to predict which reactions go ([[free-energy]]).

**The arrow of time.** The microscopic laws of motion are nearly time symmetric, so the arrow comes from the starting conditions: the universe began in a state of very low entropy. This is the **past hypothesis**. Entropy was lower in the past and rises in the future.

**Maxwell's demon.** Maxwell (1867) imagined a tiny being that opens a door to let fast molecules pass one way and slow ones the other, sorting heat without work. Landauer (1961) argued that erasing a bit of information costs at least $k_BT\ln 2$ of heat, which restores the law once the demon's memory is counted. Bérut and colleagues (2012) measured this limit in an experiment using a single bead trapped in a tiny double well.

**Methods and limits.** Entropy is measured through heat capacities: $S(T) = \int C(T')/T'\,dT'$ from near absolute zero. The law is statistical: for small systems and short times, entropy can briefly fall.

**Where AI meets it.** The Gibbs formula is the same mathematics as Shannon's information entropy, and [[cross-entropy]], the loss used to train language models, is built from it. The connection is a shared formula and a shared idea of counting possibilities, but physical entropy concerns heat and particles, and the two are not interchangeable without care.

?? What does Gibbs's formula $S = -k_B\sum p_i \ln p_i$ reduce to when all $W$ microstates are equally likely?
- $S = W$
- $S = 0$
- *$S = k_B \ln W$
- $S = k_B W$
>> With $p_i = 1/W$ for all $W$ states, the sum gives $\ln W$.

## 5
**Open problems and recent work.**

**Small systems and fluctuations.** For tiny systems, entropy can sometimes fall for short times. Evans, Cohen and Morriss (1993) and Gallavotti and Cohen (1995) gave fluctuation theorems that say exactly how much more likely entropy-increasing paths are than entropy-decreasing ones. Crooks (1999) related work done on a system in forward and reverse processes, which led to experimental tests with single molecules. These results turn the second law into a precise statement about probabilities.

**Where does the arrow come from?** If the laws of motion are time symmetric, why was the early universe in such an ordered state? Penrose has argued that the very low entropy of the early universe, linked to the smoothness of gravity at that time, is a deep puzzle. Carroll and others explore models in which a larger universe, or other mechanisms, makes this less strange. No account has won agreement.

**Gravity.** The second law was built for ordinary matter. For systems dominated by gravity, such as black holes, entropy is tied to horizon area (Bekenstein 1973, Hawking 1975). How to count the microscopic states behind that entropy is a central question in quantum gravity.

**Information.** Experiments on the Maxwell's demon question, with single electrons and trapped atoms, test how information and entropy trade off; whether this applies fully to quantum measurement is still being worked out.

**Unknown.** Why the universe began with low entropy, and how the law applies to black holes and quantum gravity.

?? What did Landauer argue in 1961?
- That entropy never rises.
- *That erasing a bit of information must release at least $k_BT\ln 2$ of heat.
- That demons exist.
- That heat can be turned fully into work.
>> The cost of erasing a demon's memory pays back the entropy it appeared to remove.

@@ microstates
say: A macrostate is what you can measure, such as pressure and temperature, and a microstate is one exact arrangement of every particle that would give that measurement; counting them explains why gases spread out.
mixup: A macrostate is not a single arrangement. Many different microstates give the same pressure and temperature, and the more microstates a macrostate has, the more likely you are to find the system in it.
real: Ludwig Boltzmann's gravestone in Vienna carries the formula S = k log W, linking entropy to the number of microscopic arrangements. He published the idea in the 1870s, at a time when many leading scientists doubted that atoms existed. He died in 1906, before his view was widely accepted.

## 1
Shuffle a deck of cards. Look at the top card: a nine of clubs. That tells you almost nothing about the whole deck. There are an enormous number of orders of 52 cards that could put a nine of clubs on top.

Now suppose you only look at a summary, such as "the first half has ten red cards". Many different exact orders give that same summary.

Physics has the same two levels. The **macrostate** is the summary you can measure: the pressure, temperature and volume of a gas. A **microstate** is the full detail: where each molecule is and how fast it moves. A single macrostate can be made by a staggering number of microstates.

Which macrostate does a system usually end up in? The one with the most microstates, since it is easiest to land in by chance.

?? What is a macrostate?
- The exact position of every particle.
- *A description by quantities you can measure, such as pressure and temperature, which many arrangements can share.
- A very large state.
- The state at the start of an experiment.
>> The macrostate is the coarse, measurable description, and each macrostate corresponds to many microstates.

## 2
A **microstate** is one complete specification of a system's detail: positions and speeds of all particles (or, in quantum physics, one quantum state of the whole). A **macrostate** is a description by a few large-scale quantities, such as energy, volume and number of particles.

The number of microstates compatible with a macrostate is written $W$ (or $\Omega$). The key assumption of statistical physics is that, for an isolated system in equilibrium, **every accessible microstate is equally likely**. So the chance of a macrostate is proportional to its $W$.

Boltzmann defined the entropy as

$$S = k_B \ln W$$

Entropy is a count of arrangements, scaled by a logarithm so that counts for separate systems add ([[entropy-physics]]).

**Where you meet it.** Statistical physics counts arrangements to explain why a gas spreads to fill a room and why heat flows from hot to cold ([[second-law]]). The same counting idea appears in information theory.

**What it is not.** It is not a measure of "messiness" in a household sense. It is a precise count of the ways the particles can be arranged without changing what you measure.

**How to think about it.** This is [[probability]] applied to the [[particle-model]]. The laws of the gas are laws about which macrostates are overwhelmingly likely.

?? Why does a gas released in one corner of a room spread out?
- Because molecules attract the walls.
- *Because there are vastly more microstates with the gas spread out than with it bunched in the corner.
- Because the room pushes the gas.
- Because the gas is lighter than the room.
>> The spread-out macrostate has overwhelmingly more microstates, so it is overwhelmingly more likely.

## 3
**Four coins.** Toss four coins. The macrostate is "number of heads". The microstate is the exact sequence.

| Heads | Microstates | Count $W$ | Chance |
|---|---|---|---|
| 0 | TTTT | 1 | 1/16 |
| 1 | HTTT, THTT, TTHT, TTTH | 4 | 4/16 |
| 2 | HHTT, HTHT, HTTH, THHT, THTH, TTHH | 6 | 6/16 |
| 3 | HHHT, HHTH, HTHH, THHH | 4 | 4/16 |
| 4 | HHHH | 1 | 1/16 |

There are $2^4 = 16$ microstates in all, each equally likely. The macrostate "2 heads" is most likely, simply because it has the most microstates. The count is the binomial coefficient $W = \binom{4}{k}$.

**Scale it up.** For 100 coins, "exactly 50 heads" has $W = \binom{100}{50} \approx 1.0 \times 10^{29}$ microstates, out of $2^{100} \approx 1.3 \times 10^{30}$ in total, so roughly 8 per cent of all outcomes. "Between 40 and 60 heads" covers about 96 per cent. "All heads" has $W = 1$. As the number of coins grows, the peak narrows: for $10^{23}$ coins nearly every microstate has a head fraction within one part in $10^{11}$ of one half.

**A gas by counting.** Put $N$ gas molecules in a box with a partition. The chance that all are in the left half is $(1/2)^N$. For $N = 10$, that is $1/1024$, so you would see it now and then. For $N = 100$ it is about $10^{-30}$. For a mole it is effectively never.

**Entropy difference.** Doubling the volume available to $N$ molecules multiplies the number of position microstates by $2^N$, so

$$\Delta S = k_B \ln 2^N = N k_B \ln 2$$

For one mole, $N k_B = R$, so $\Delta S = 8.314 \times 0.693 \approx 5.76$ J/K.

?? How many microstates give exactly 3 heads in 5 coin tosses?
- 3
- 5
- *10
- 32
>> It is $\binom{5}{3} = 10$, the number of ways to choose which 3 of the 5 tosses are heads.

## 4
**Under the hood (specialist).** Counting works well for simple models. For a classical gas, microstates form a continuous space (phase space) of positions and momenta, and $W$ becomes a volume in that space, divided by $h^{3N}N!$ to make a countable number. The factor $N!$ for identical particles fixes the Gibbs paradox, in which naive counting gives an entropy that is not proportional to the size of the system.

**Einstein solid.** For $N$ oscillators sharing $q$ units of energy, the number of microstates is

$$W = \binom{q + N - 1}{q}$$

Three oscillators with 4 units: $\binom{6}{4} = 15$. Two such solids in contact share energy in the way that makes the combined $W$ largest, which is how temperature equality emerges: the most likely split is the one where $\partial S/\partial E$ is equal in both, and $1/T = \partial S/\partial E$ is the definition of temperature.

**Ensembles.** Gibbs defined three ways to count:

| Ensemble | Fixed quantities | Use |
|---|---|---|
| Microcanonical | Energy, volume, particle number | Isolated system |
| Canonical | Temperature, volume, particle number | System in contact with a heat bath |
| Grand canonical | Temperature, volume, chemical potential | Open systems that exchange particles |

For large systems the three agree on averages. The canonical case leads to the [[partition-function]] and the [[boltzmann-distribution]].

**Methods.** Counting is exact only for simple models. Otherwise physicists sample microstates, using Monte Carlo or molecular dynamics ([[monte-carlo]]), and estimate averages.

**Limits.** "Equally likely" is an assumption (the ergodic or equal a priori hypothesis), and which macrostate you consider depends on what you choose to measure. The count $W$ also depends on how finely you divide states.

**Where AI meets it.** The Gibbs entropy $-\sum p\ln p$ is the same formula as Shannon's information entropy, and Jaynes (1957) argued that statistical mechanics can be read as choosing the probabilities that assume least beyond what you know. Machine learning uses the same expression in [[cross-entropy]] losses. The shared mathematics is exact, but whether physical entropy and information are the same thing is a point on which physicists and philosophers differ.

?? Why do the 4-coin macrostate "2 heads" and the macrostate "4 heads" have different probabilities?
- The coins prefer pairs.
- *"2 heads" has 6 microstates and "4 heads" has 1, and all microstates are equally likely.
- Heads are heavier than tails.
- Because 4 is bigger than 2.
>> Probability follows the count of microstates, 6 against 1.

## 5
**Open problems and recent work.**

**Is entropy subjective?** Jaynes (1957) argued that entropy reflects what an observer knows: different knowledge, different coarse-graining, different entropy. Others hold that entropy is an objective property of the system once the macroscopic variables are fixed. Which macrostates count as "natural" is part of the debate, and it matters in problems such as Maxwell's demon.

**Why equal probabilities?** The assumption that all microstates are equally likely is justified by ergodicity (the system visits all states), but this is proven only for a few special models. Many real systems fail it, such as glasses, which get stuck in some corners of the space of arrangements, and the question of when equilibrium counting works is open.

**Isolated quantum systems.** How does a single quantum state of a whole closed system come to look like a thermal one? The **eigenstate thermalisation hypothesis**, proposed by Deutsch (1991) and Srednicki (1994), says that each energy eigenstate already looks thermal for simple measurements. Experiments with cold atoms (Kaufman and colleagues, 2016) have tested ideas about thermalisation and entanglement in small quantum systems. Systems with strong disorder may fail to thermalise at all, a phenomenon called many-body localisation, whose existence in large systems is still debated.

**Unknown.** Exactly when counting arrangements predicts what a system does, and what a macrostate is when quantum theory is applied to the whole universe.

?? What does the eigenstate thermalisation hypothesis claim?
- That quantum systems have no energy.
- *That each energy eigenstate of a complex system already looks thermal for simple measurements.
- That entropy is always zero.
- That all systems fail to reach equilibrium.
>> It explains how an isolated quantum system can look thermal without any outside heat bath.

@@ equilibrium-thermal
say: Things in contact for long enough reach the same temperature and stop exchanging net heat.
mixup: Equilibrium does not mean nothing is happening. Molecules still move and swap energy all the time; it means the overall averages no longer change, so there is no net flow of heat.
real: The sky itself has been checked for thermal equilibrium. In the early 1990s the FIRAS instrument on NASA's COBE satellite measured the cosmic microwave background and found its spectrum matched that of a perfect glowing body at 2.725 kelvin, to within a tiny fraction of a per cent. That is the signature of a universe that was once in thermal equilibrium. John Mather shared the 2006 Nobel Prize in Physics for the work.

## 1
Pour hot tea into a cup and leave it on the table. At first it loses heat quickly. Later it loses heat more slowly. In the end, it is the same temperature as the room, and it stops cooling.

Nothing special happens at that last moment. The tea and the room have simply run out of difference. Heat flows because of a temperature difference. When there is none, there is nothing to push it.

Now push a thermometer into the tea. The thermometer is cold, so heat flows from the tea into the glass until the thermometer is the same temperature as the tea. Then you read the number. A thermometer works by becoming the same temperature as whatever it touches.

This steady, evened-out state is called **thermal equilibrium**.

?? What does a thermometer do when you put it in a hot drink?
- It measures the heat inside the drink.
- *It exchanges heat until it reaches the drink's temperature, and then shows that temperature.
- It cools the drink to match itself.
- It measures how fast the drink is moving.
>> Thermometers settle to the temperature of what they touch, so their reading tells you that temperature.

## 2
Two objects are in **thermal equilibrium** when, placed in contact, there is no net flow of heat between them. In equilibrium, they have the same temperature.

There is a quiet but important rule behind this, called the **zeroth law of thermodynamics**: if A is in equilibrium with B, and B with C, then A is in equilibrium with C. This is what makes temperature a meaningful property at all. B can be a thermometer.

How the evening out happens depends on how heat travels: by conduction, convection or radiation ([[heat-transfer]]).

**Where you meet it.** Thermometers work because they settle to the temperature of what they touch. Ovens and fridges aim to hold a steady state, even though a warm room keeps leaking heat in.

**What it is not.** It is not the same as being static. Equilibrium is steady on average. Nor is it the same as a steady state: a pan on a stove with a flame is steady, but heat flows through it, so it is not in equilibrium.

**How to think about it.** Heat flow is driven by temperature difference ([[heat-and-temperature]]), and equilibrium is the state in which the difference has gone. Chemists, engineers and physicists all start from equilibrium because it is simple: you need only a few numbers to describe it. Systems that never reach it are the subject of [[nonequilibrium]].

?? A metal spoon and a wooden spoon have both sat in the same room for hours. Do they have the same temperature?
- No, metal is always colder.
- No, wood is always warmer.
- *Yes, both have reached equilibrium with the room, though the metal feels colder because it conducts heat from your hand faster.
- Only if they weigh the same.
>> In equilibrium all the objects share the room's temperature; feeling is about how quickly heat leaves your skin.

## 3
**Newton's law of cooling.** When an object at temperature $T$ sits in surroundings at $T_s$, the rate of cooling is roughly proportional to the temperature difference:

$$\frac{dT}{dt} = -k\,(T - T_s)$$

The solution is

$$T(t) = T_s + (T_0 - T_s)\,e^{-t/\tau}$$

with $\tau = 1/k$ the **relaxation time**.

**A cup of tea by hand.** Tea starts at 90 °C in a 20 °C room, and suppose $\tau = 20$ minutes.

| Time | $e^{-t/\tau}$ | Temperature |
|---|---|---|
| 0 min | 1 | 90 °C |
| 20 min | 0.368 | $20 + 70 \times 0.368 \approx 46$ °C |
| 40 min | 0.135 | $20 + 70 \times 0.135 \approx 29.5$ °C |
| 60 min | 0.050 | $20 + 70 \times 0.050 \approx 23.5$ °C |
| 100 min | 0.0067 | about 20.5 °C |

The tea never reaches exactly 20 °C in this model, but after a few relaxation times the difference is too small to measure.

**Mixing to equilibrium.** Put 200 g of water at 80 °C with 300 g of water at 20 °C in an insulated flask. No heat escapes. Heat lost by hot water equals heat gained by cold water:

$$200 \times (80 - T_f) = 300 \times (T_f - 20)$$

$$16{,}000 - 200\,T_f = 300\,T_f - 6{,}000 \quad\Rightarrow\quad T_f = 44 \text{ °C}$$

Both lumps end up at 44 °C. Notice it is not the simple average (50 °C), because the cold lump was heavier.

**Why not the simple average?** The hot water dropped by 36 K and the cold water rose by only 24 K, but the heat moved is the same. Temperature measures how energy is shared, not how much there is.

?? 100 g of water at 90 °C is mixed with 100 g of water at 10 °C in an insulated container. What is the final temperature?
- 40 °C
- *50 °C
- 60 °C
- 100 °C
>> With equal masses the heat lost and gained balance at the midpoint, $(90 + 10)/2 = 50$ °C.

## 4
**Under the hood (specialist).** The deep reason for equilibrium is statistical ([[microstates]]). Two systems in contact exchange energy until the total number of microstates is the largest it can be. That happens when they share the same value of $\partial S/\partial E$, and that quantity is $1/T$. So equal temperatures are the condition for the most probable division of energy.

**Heat conduction.** In a solid, heat spreads by the heat equation

$$\frac{\partial T}{\partial t} = \alpha\,\nabla^2 T$$

where $\alpha = k/(\rho c)$ is the thermal diffusivity. Relaxation time grows with the square of the length: $\tau \sim L^2/\alpha$. For copper, $\alpha \approx 1.1 \times 10^{-4}$ m$^2$/s, so a 1 cm bar evens out in about a second. For wood, $\alpha \approx 10^{-7}$ m$^2$/s, and the same size takes minutes.

**Biot number.** For a solid cooled by its surroundings, $\text{Bi} = hL/k$ compares surface heat loss $h$ to internal conduction. If Bi is below about 0.1, the object has nearly the same temperature throughout while it cools, and Newton's law applies. A large roast does not satisfy this, so its surface is cooler than the middle.

**Local equilibrium.** Many systems are not in equilibrium overall, but each small piece is nearly so. This **local thermal equilibrium** lets us define a temperature at every point of a flowing gas or a heated rod, and is the starting assumption of fluid and heat-flow equations.

**Fluctuations.** A system in equilibrium with a bath has an energy that wobbles. For a small system, the relative size of the fluctuation is of order $1/\sqrt{N}$, which is why equilibrium looks perfectly steady for $10^{23}$ particles and noisy for 100.

**Measuring equilibrium.** Experimenters judge equilibrium by watching a reading settle, then checking it does not drift. Metrology labs use fixed points, such as the triple point of water, to realise temperature.

**Limits.** Equilibrium is never perfectly reached. Gases in space can be too thin to exchange energy; glasses are stuck because their relaxation time is longer than a human lifetime.

**Where AI meets it.** Randomised sampling methods ([[mcmc]], [[sampling]]) work by running a chain until it forgets its starting point and settles into a target distribution, which is called reaching its stationary distribution. This is the same idea as relaxation to equilibrium, and the methods are borrowed from statistical physics. The analogy is loose in one respect: a sampling chain is designed to settle, and nobody measures heat.

?? Why does a 1 cm copper bar reach uniform temperature much faster than a 1 cm wooden bar?
- Copper is thinner.
- *Copper has a much larger thermal diffusivity, so heat spreads through it far faster.
- Wood is hotter.
- Copper stores no heat.
>> Relaxation time is about $L^2/\alpha$, and copper's $\alpha$ is around a thousand times greater than wood's.

## 5
**Open problems and recent work.**

**Glasses.** A glass is a liquid that has been cooled so fast that it cannot rearrange, so it has fallen out of equilibrium, yet it looks solid. Whether a true underlying "ideal glass" transition exists, if only one could wait long enough, is a standing question in condensed-matter physics. Theories disagree, and the very long timescales make experiments hard.

**Isolated quantum systems.** How does a closed quantum system reach something like thermal equilibrium when its evolution is exactly reversible? Deutsch (1991) and Srednicki (1994) proposed that individual energy states of complex systems already look thermal. Systems with strong disorder may fail to thermalise (many-body localisation, proposed by Basko, Aleiner and Altshuler in 2006), but whether that survives in large systems is debated.

**Negative temperatures.** In systems with a ceiling on energy, such as spins in a magnetic field, population can be inverted. Purcell and Pound (1951) reported such states in nuclear spins, and Braun and colleagues (2013) created one with cold atoms in a lattice. These are hotter than any positive temperature, and they will give heat to anything, so they show that "equilibrium" and "temperature" have a precise technical meaning.

**Unknown.** A general theory of how fast, and whether, complex many-body systems reach equilibrium.

?? What did the COBE FIRAS measurement show about the cosmic microwave background?
- It is much hotter than the Sun.
- *Its spectrum matches a nearly perfect glowing body at about 2.725 K, the signature of an early thermal equilibrium.
- It is made of visible light.
- It comes from distant stars.
>> The close fit to a blackbody spectrum shows the early universe was in thermal equilibrium.

@@ partition-function
say: One sum over all the states of a system, each weighted by its Boltzmann factor, holds nearly everything you want to know about the system.
mixup: The partition function is not a probability and it is not a measurement. It is a normalising total that depends on temperature, and from which averages such as energy and pressure are found by taking derivatives.
real: In 1944 Lars Onsager found an exact solution to the two-dimensional Ising model of a magnet, a lattice of tiny up-or-down spins that prefer to line up with neighbours. He did it by calculating the partition function exactly, and the result showed that this simple model has a sharp transition between magnetised and unmagnetised states at a definite temperature. It was an exact solution showing such a transition in a model with only short-range interactions in two dimensions.

## 1
Imagine a hotel with rooms on many floors. Cheap rooms are on the ground floor, and prices go up with every floor. Guests choose rooms at random, but they much prefer cheap ones. When it is cold, almost everyone is on the ground floor. When it is hot, guests spread to every floor.

If you wanted to know how likely a guest was to be on floor 3, you would add up how attractive every room is, and compare floor 3's share to the total. That total is a single number that depends on the temperature.

In physics, the rooms are the possible states of a system, and the price is the energy. The total score of all the rooms, with high-energy ones counting for less, is the **partition function**. Once you have it, you can calculate what you would expect to find: the average energy, the pressure, how magnetic a material is.

?? In the hotel picture, what does the partition function add up?
- The number of guests.
- *How attractive every room is, with expensive (high-energy) rooms counting for less.
- The price of the cheapest room.
- The total cost of the hotel.
>> It is a weighted total over all the states, and every probability is a state's weight divided by it.

## 2
For a system that can be in states $i$ with energies $E_i$, at temperature $T$, the **partition function** is

$$Z = \sum_i e^{-E_i/k_BT}$$

Each term is the **Boltzmann factor** of one state ([[boltzmann-distribution]]). The chance of finding the system in state $i$ is

$$p_i = \frac{e^{-E_i/k_BT}}{Z}$$

So $Z$ is the normalising constant that makes the probabilities add up to 1. The letter comes from the German word for "sum over states".

**Why it matters.** Everything else follows from $Z$. With $\beta = 1/k_BT$:

- average energy: $\langle E\rangle = -\dfrac{\partial \ln Z}{\partial \beta}$
- free energy: $F = -k_BT\ln Z$ ([[free-energy]])
- entropy: $S = -\partial F/\partial T$

**Where you meet it.** It is used to predict the properties of gases, magnets and molecules.

**What it is not.** It is not a count of states you could measure directly, and it is not the same as the number of states $W$ ([[microstates]]). It counts states, but down-weights the energetic ones.

**How to think about it.** Low temperature: only the lowest-energy states matter and $Z$ is near the number of ground states. High temperature: all states count and $Z$ grows towards the total number of states. Temperature controls how many states are effectively "open".

?? What happens to the probabilities of high-energy states as the temperature is lowered?
- They go up.
- They stay the same.
- *They go down, because their Boltzmann factors shrink.
- They become equal to those of low-energy states.
>> $e^{-E/k_BT}$ gets smaller when $T$ falls, so high-energy states become less likely.

## 3
**A two-level system by hand.** A system has two states: energy 0 and energy $\varepsilon$. Then

$$Z = 1 + e^{-\varepsilon/k_BT}$$

Take $k_BT = \varepsilon$ (that is, $T = \varepsilon/k_B$).

- $Z = 1 + e^{-1} = 1 + 0.368 = 1.368$.
- Chance of the lower state: $1/1.368 = 0.731$.
- Chance of the upper state: $0.368/1.368 = 0.269$.
- Average energy: $0.269\,\varepsilon$.

Now cool it to $k_BT = \varepsilon/4$: $Z = 1 + e^{-4} = 1.018$, the upper-state chance is $0.018/1.018 = 0.018$ (about 1.8 per cent). Heat it to $k_BT = 10\varepsilon$: $Z = 1 + e^{-0.1} = 1.905$, upper-state chance $0.905/1.905 = 0.475$, almost even.

| $k_BT/\varepsilon$ | $Z$ | Chance in the upper state |
|---|---|---|
| 0.25 | 1.018 | 1.8 per cent |
| 1 | 1.368 | 26.9 per cent |
| 10 | 1.905 | 47.5 per cent |
| very large | 2 | 50 per cent |

**Checking energy by derivative.** With $\beta = 1/k_BT$, $Z = 1 + e^{-\beta\varepsilon}$, so

$$\langle E\rangle = -\frac{\partial\ln Z}{\partial\beta} = \frac{\varepsilon e^{-\beta\varepsilon}}{1 + e^{-\beta\varepsilon}}$$

At $\beta\varepsilon = 1$ this is $0.368/1.368\,\varepsilon = 0.269\,\varepsilon$, matching the direct calculation. The derivative method gives the same answer as weighting each state by hand.

**Independent parts multiply.** For $N$ separate copies of the system, $Z_{\text{total}} = Z^N$ (for distinguishable parts), so $\ln Z$ adds up. That is why $\ln Z$, and the free energy built from it, are proportional to the size of the system.

?? A two-level system has levels 0 and $\varepsilon$ and $k_BT = \varepsilon$. What is $Z$ approximately?
- 1.00
- *1.37
- 2.00
- 0.37
>> $Z = 1 + e^{-1} \approx 1.368$.

## 4
**Under the hood (specialist).** For systems of non-interacting parts, $Z$ factorises. A single particle in a box of volume $V$ has

$$Z_1 = V\left(\frac{2\pi m k_BT}{h^2}\right)^{3/2}$$

and for $N$ identical particles $Z = Z_1^N/N!$. From $F = -k_BT\ln Z$ and $P = -\partial F/\partial V$ one finds $P = Nk_BT/V$. The ideal gas law emerges from a single sum ([[gas-laws]]).

**Interacting systems.** The 1D Ising chain with $N$ spins and coupling $J$ was solved exactly by Ising (1925), and it is now the standard example of the transfer-matrix method, which turns the sum into a product of $2\times 2$ matrices. The 2D version was solved by Onsager (1944). For most interacting systems no exact $Z$ is known.

**Phase transitions.** A transition appears as a singularity of $\ln Z$ as the system size goes to infinity. For finite size, $Z$ is a smooth sum of exponentials, so it cannot have a sharp feature. Lee and Yang (1952) showed that transitions correspond to zeros of $Z$ in the complex plane approaching the real axis.

**Calculating $Z$ in practice.**

| Method | Idea | Typical use |
|---|---|---|
| Exact sum | Add every state | Small systems, toy models |
| Transfer matrix | Reduce a chain to repeated matrix multiplication | 1D and strip lattices |
| Monte Carlo sampling | Sample states, compute averages ([[monte-carlo]], [[mcmc]]) | Lattice models, fluids |
| Free-energy methods | Compute ratios $Z_A/Z_B$ rather than $Z$ itself | Molecule binding |
| Mean-field | Replace neighbours by an average field | Rough picture of magnets |

**Why $Z$ is hard.** Sampling gives averages easily, but $Z$ itself is a sum over exponentially many states, so it is usually estimated only as a ratio between two systems.

**Where AI meets it.** The same sum appears in machine learning. An **energy-based model** gives each configuration $x$ an energy $E_\theta(x)$ and defines $p(x) = e^{-E_\theta(x)}/Z_\theta$ ([[energy-models]]). Boltzmann machines (Ackley, Hinton and Sejnowski, 1985) are exactly this, borrowed from physics. The [[softmax]] function is a Boltzmann distribution over a small set of choices, with $-$logits as energies, and the softmax temperature is a physical temperature in the formula. The difficulty is also shared: training an energy-based model needs gradients of $\ln Z_\theta$, which is intractable for large models, so methods like contrastive divergence (Hinton, 2002) sample from the model to approximate it. The analogy is exact in the mathematics but loose in meaning: a model's "energy" is a learned score, not a physical energy.

?? Why is $Z$ so hard to compute for a large interacting system?
- It is always infinite.
- *It is a sum over exponentially many states, so it cannot be added up directly.
- It depends on the observer.
- It has no units.
>> The number of states grows exponentially with size, so exact sums are only possible in special models.

## 5
**Open problems and recent work.**

**Hard to compute.** For general models, computing $Z$ exactly is believed to be intractable in the worst case. Estimating it approximately has been a major topic in computer science. Jerrum and Sinclair (1993) gave a randomised method that approximates the partition function of the ferromagnetic Ising model in polynomial time, and the theory since then maps out which models are easy and which are hard.

**Physics prize for neural networks.** In 2024 the Nobel Prize in Physics went to John Hopfield and Geoffrey Hinton for foundational work on neural networks built on ideas from statistical physics, including Hopfield's 1982 memory network and Hinton's Boltzmann machine. The prize shows how closely the sum over states and learning are linked, though what physics offers modern large models beyond that starting point is debated.

**Estimating $Z$ in machine learning.** Neal (2001) introduced annealed importance sampling, which estimates ratios of partition functions by slowly changing a simple distribution into the target. It remains a standard way to evaluate energy-based models, though accuracy in high dimensions is difficult to verify.

**Quantum partition functions.** For quantum systems, $Z = \text{Tr}\,e^{-\beta H}$, and the "sign problem" makes sampling it very hard for many fermionic systems. Finding a general fix, or showing none exists, is open.

**Unknown.** When the partition function of a physically relevant system can be calculated efficiently, and what makes energy-based models trainable at scale.

?? What did Onsager (1944) do?
- Invented the Boltzmann machine.
- *Solved the 2D Ising model exactly by finding its partition function, showing a sharp phase transition.
- Measured the Boltzmann constant.
- Proved the third law.
>> Onsager's exact calculation of $Z$ for the 2D lattice gave a transition at a precise temperature.

@@ nonequilibrium
say: Most interesting things, from storms to living cells, keep going only because energy keeps flowing through them.
mixup: Life and weather do not break the second law. They are islands of order that stay ordered only by taking in concentrated energy and releasing disordered heat, so total entropy still rises.
real: In 1977 the Belgian chemist Ilya Prigogine won the Nobel Prize in Chemistry for his work on systems far from equilibrium, which he called dissipative structures. One everyday example is a pan of oil heated gently from below: past a threshold, the liquid organises itself into neat, regular rolling cells (Bénard convection), which carry heat upwards faster than conduction alone would. The pattern lasts only as long as the heating continues.

## 1
A candle flame keeps its shape for as long as there is wax and air. It looks like a thing, but it is really a flow: wax in, heat and light out, the shape holding steady in between. If you cut off the wax, the flame is gone.

A river whirlpool is the same. Water flows in and out, and the whirl stays in place. A storm, a living cell and a city all work this way. They are not objects sitting still; they are patterns held up by a continuous flow of energy.

Things that stay in balance, like a cup of tea cooled to room temperature, are boring: nothing more will happen. The interesting things happen when energy keeps flowing and the system is held away from balance. These are called **systems away from equilibrium**.

?? What keeps a candle flame in the same shape?
- The wax stays fixed.
- *A steady flow of fuel and air in, and heat and light out.
- The flame is frozen in time.
- The flame has no energy.
>> The shape is a pattern held by constant flow, and it vanishes when the flow stops.

## 2
A system in **equilibrium** has no net flows and nothing changing on average ([[equilibrium-thermal]]). A system **away from equilibrium** has net flows of energy or matter passing through it, driven by a difference such as hot and cold, or high and low concentration.

These flows can create order. Examples: convection cells in heated fluid, hurricanes, chemical oscillations such as the Belousov-Zhabotinsky reaction, the stripes of animals, and the cells in your body.

**The puzzle.** The [[second-law]] says total disorder cannot fall, yet living cells grow and organise. The answer is that they are not isolated. A cell takes in food, which is high-quality, low-entropy energy, and gives out heat and waste, which carry away more entropy than the cell gains order. Life lowers entropy locally and raises it more outside. Erwin Schrödinger (1944) described this as life feeding on "negative entropy".

**Where you meet it.** Weather, ecosystems, cells and engines are all driven systems, and they are central to studying life and climate.

**How to think about it.** Think of a flow of energy from a hot source to a cold sink, the way a waterfall flows from high to low. Whenever energy flows, it can do something on the way: turn a wheel, drive a storm, build a cell. Equilibrium is what you get when the flow stops.

?? How can a living cell stay ordered without breaking the second law?
- Life is exempt from the law.
- *It takes in low-entropy energy and releases high-entropy heat, so total entropy still rises.
- It does not use energy.
- It stops time inside itself.
>> The cell's order is paid for by a larger increase of entropy in its surroundings.

## 3
**Earth as a flow system, by hand.** Earth absorbs about 240 W per square metre of sunlight on average, over its surface of about $5.1 \times 10^{14}$ m$^2$:

$$P \approx 240 \times 5.1 \times 10^{14} \approx 1.2 \times 10^{17} \text{ W}$$

It must send out the same amount to stay at a steady temperature. But the energy arrives as sunlight from a surface at about 5,800 K and leaves as infrared at about 255 K. Entropy carried by heat is roughly $Q/T$ (ignoring a correction of order one for radiation):

- Entropy arriving each second: $1.2\times10^{17}/5800 \approx 2\times10^{13}$ J/K.
- Entropy leaving each second: $1.2\times10^{17}/255 \approx 4.7\times10^{14}$ J/K.

So about $4.5\times10^{14}$ J/K of entropy leaves Earth every second, roughly twenty times as much as arrives. That surplus is the "room" for everything on Earth to be ordered: the weather, forests, and you. Plants take in low-entropy sunlight and produce high-entropy heat.

**A pot of heated oil.** Heat a thin layer of oil gently from below. For a small temperature difference, heat just conducts up and the oil is still. Increase the difference and, at a threshold, the oil breaks into rolling cells. The threshold is set by a number, the **Rayleigh number**, which compares the push from buoyancy against the drag of viscosity and the smoothing from conduction. For a layer between two rigid plates the cells appear at $\text{Ra} \approx 1708$.

| Heating | What the oil does | Entropy made per second |
|---|---|---|
| None | Rests at equilibrium | Zero |
| Weak | Conducts heat, stays still | Small |
| Above threshold | Organises into rolling cells | Larger, because heat moves faster |

The ordered state carries more heat per second than the still one, so it produces more entropy overall while looking more ordered. The pattern is the system's way of draining the gradient faster.

?? What is the main source of "room" for order on Earth?
- Earth makes its own energy.
- *Earth receives low-entropy sunlight and radiates much more entropy as infrared.
- Gravity creates energy.
- Earth is isolated.
>> The same energy arrives at 5,800 K and leaves at about 255 K, so the outgoing radiation carries far more entropy.

## 4
**Under the hood (specialist).** Near equilibrium, flows are proportional to the forces that drive them ($J_i = \sum_j L_{ij}X_j$). Onsager (1931) showed that the matrix of coefficients is symmetric, $L_{ij} = L_{ji}$, a result that follows from the time symmetry of microscopic motion. Prigogine showed that, in this linear regime, a steady state is the one with the least entropy production.

Far from equilibrium, this fails and new behaviour appears. Instabilities set in at thresholds, and the system can choose between several patterns. Examples:

- **Bénard cells**: onset at $\text{Ra}_c \approx 1708$ for rigid boundaries.
- **Turing patterns** (Turing, 1952): two reacting, diffusing chemicals with different diffusion speeds can form spots and stripes from a uniform start.
- **Chemical clocks**: the Belousov-Zhabotinsky reaction oscillates in colour.
- **Lasers**: above a threshold pump power the light turns from random to coherent.

**Entropy production.** The rate of entropy production, $\sigma = \sum_i J_iX_i \ge 0$, is zero only at equilibrium. A living cell maintains its state by keeping $\sigma$ positive, turning over ATP at a huge rate (a commonly quoted estimate is that an adult recycles roughly their own body weight in ATP each day).

**Methods.** Experimenters impose a fixed gradient, such as a temperature difference or a chemical feed (a chemostat), and watch the pattern appear. Theory uses nonlinear differential equations, with bifurcation analysis to find thresholds. For small systems, stochastic thermodynamics tracks the fluctuating heat and work along single trajectories.

**Limits.** There is no general theory like equilibrium's partition function. The claim that driven systems maximise (or minimise) entropy production fits some cases and fails in others, so it is not a law.

**Where AI meets it.** Sohl-Dickstein and colleagues (2015) built **diffusion models** by taking the physics of non-equilibrium: slowly turn a structured distribution into noise with small steps, and learn the reverse process to turn noise back into structure ([[diffusion]]). The forward noising mirrors a system relaxing towards equilibrium; the learned reverse process is something nature would not do alone, because it runs against the entropy-raising direction, which is why it needs a trained network. The borrowed part is the maths of gradual noising and reversal; the learned model has no physical energy flow.

?? What does Onsager's reciprocal relation say?
- That entropy production is always zero.
- *That, near equilibrium, the coefficients linking flows to forces form a symmetric matrix.
- That every system oscillates.
- That heat flows from cold to hot.
>> $L_{ij} = L_{ji}$, a consequence of time-reversible microscopic motion.

## 5
**Open problems and recent work.**

**Is there a principle for driven systems?** For equilibrium, there is one: maximise entropy, or minimise free energy. For systems far from equilibrium, proposals such as maximum entropy production have been tried for climate and ecosystems, but they work only in some cases and are contested. No general principle has won agreement.

**Fluctuation theorems.** Evans and colleagues (1993) and Crooks (1999), building on others, found exact relations between the likelihood of a path and of its time reverse in driven systems. They hold arbitrarily far from equilibrium, and are among the few general results available. Experiments on single molecules and colloidal particles have tested them.

**Life and replication.** Jeremy England (2013) derived a lower bound on the heat a self-copying system must release into its surroundings, tied to how fast it copies and how stable it is. He suggested that driven matter may tend to organise into forms that absorb and dissipate energy well. The proposal is widely discussed; whether it explains the origin of life is not established.

**Active matter.** Flocks of birds, bacteria swarms and tissues are made of units that burn fuel to move. Their collective behaviour (Toner and Tu, 1995, on flocking) cannot be described with equilibrium theory, and building a complete theory is a major open project.

**Unknown.** A unifying theory of driven systems, and how far one can predict which patterns appear.

?? What did Prigogine call self-organising structures that persist because of energy flow?
- Static crystals.
- *Dissipative structures.
- Equilibrium states.
- Zero-sum systems.
>> The structures are "dissipative" because they exist by dissipating energy.

@@ third-law
say: There is a lowest possible temperature, absolute zero, which can be approached ever more closely but never reached.
mixup: Absolute zero is not a place where all motion simply stops. Quantum physics keeps some motion even there, and the third law is about the impossibility of reaching it in a finite number of steps.
real: In 1995 Eric Cornell and Carl Wieman at Boulder cooled about two thousand rubidium atoms to roughly 170 billionths of a kelvin and watched them collapse into a single quantum blob, a Bose-Einstein condensate. Wolfgang Ketterle's group at MIT made one from sodium a few months later. They used laser light and then evaporative cooling, letting the hottest atoms escape. Each stage got colder, but no stage reached zero.
 
## 1
Imagine walking towards a wall, and each step covers only half the remaining distance. You get closer and closer. After ten steps you are very close indeed. But you never touch the wall.

Cooling something towards **absolute zero** is a bit like that. The coldest temperature there can be is about minus 273.15 degrees Celsius. Every step of cooling gets harder than the last, and every step needs a place colder than the thing you are cooling, to dump the heat. The closer you get to zero, the colder that dumping ground has to be, and the harder it is to find.

So scientists can reach astonishingly low temperatures, a tiny fraction of a degree above zero, but never zero itself. This rule is the **third law of thermodynamics**.

?? Why does each step of cooling get harder as you approach absolute zero?
- Because atoms grow heavier.
- *Because you need an even colder place to send the heat to, and those are harder to make.
- Because time slows down.
- Because the thermometer breaks.
>> Heat only flows from hot to cold, so each cooling step needs a colder sink than the last.

## 2
**Absolute zero** is $0$ K, which is $-273.15$ °C, the lowest temperature on the kelvin scale ([[heat-and-temperature]]). There the particles of a system settle into their lowest-energy arrangement.

The third law has two forms.

- **Nernst's heat theorem** (1906): as temperature goes to zero, the entropy change in any process goes to zero. In its common form, the entropy of a perfect crystal at 0 K is zero ([[microstates]]: a perfect crystal has just one arrangement, so $W = 1$ and $S = k_B\ln 1 = 0$).
- **Unattainability**: no process can reach absolute zero in a finite number of steps.

**Where you meet it.** Physicists chill atoms to a tiny fraction of a degree above zero to study quantum effects. Some sensors, magnets and quantum computers work at very low temperatures.

**What it is not.** It does not say you cannot get very cold: researchers have reached billionths of a kelvin. And at absolute zero the atoms are not still. Quantum theory keeps a small "zero-point" motion that cannot be removed.

**How to think about it.** The [[second-law]] says heat flows only from hot to cold. A refrigerator must therefore dump heat to something warmer than the thing being cooled, and to get colder you need to dump to colder places, step after step. The cost grows without limit as the target temperature falls, so zero is out of reach.

?? Which statement best describes the third law?
- Nothing can be cooled at all.
- Atoms stop moving completely at 0 K.
- *Absolute zero cannot be reached in a finite number of steps, though it can be approached.
- Temperatures below 0 K are common.
>> The law is about unattainability: each step towards zero costs more, without end.

## 3
**Why cooling gets expensive, by hand.** A perfect (Carnot) refrigerator removes heat $Q_c$ from a cold space at $T_c$ and dumps heat into surroundings at $T_h = 300$ K. The work needed is

$$W = Q_c\left(\frac{T_h}{T_c} - 1\right)$$

| Cold temperature $T_c$ | Work per joule removed |
|---|---|
| 300 K (no gap) | 0 J |
| 250 K | 0.2 J |
| 77 K (liquid nitrogen) | 2.9 J |
| 4 K (liquid helium) | 74 J |
| 1 K | 299 J |
| 0.001 K | 299,999 J |

The cost climbs without limit as $T_c \to 0$. Real machines are far worse than this ideal, so reaching a millikelvin takes elaborate, multi-stage systems.

**Stepping down.** Real labs chain methods: pumped liquid helium reaches about 1 K; a dilution refrigerator (mixing two forms of helium) reaches a few millikelvin; magnetic cooling of nuclei goes further; laser and evaporative cooling of atoms in traps gets to billionths of a kelvin. Each method stops being useful at some point.

**Entropy near zero.** Heat capacities of solids fall towards zero as $T \to 0$ (for an insulating crystal, $C \propto T^3$, the Debye law). If $C$ did not fall, the entropy $S = \int C/T\,dT$ would diverge at low temperature. A heat capacity that vanishes keeps $S$ finite, consistent with the third law.

**Checking with numbers.** A crystal with $C = aT^3$ has $S(T) = aT^3/3$. Take $a = 10^{-3}$ J/K$^4$. At 1 K, $S = 3.3\times10^{-4}$ J/K. At 0.1 K, $S = 3.3\times10^{-7}$ J/K, a thousand times smaller. Entropy dwindles with temperature.

?? Using the ideal refrigerator formula with $T_h = 300$ K, how much work is needed to remove 1 J of heat at $T_c = 3$ K?
- 3 J
- 30 J
- *99 J
- 300 J
>> $W = 1\times(300/3 - 1) = 99$ J.

## 4
**Under the hood (specialist).** The third law is tied to the quantum ground state. At $T = 0$ a system is in its lowest energy state. If the ground state is unique, the entropy is $k_B\ln 1 = 0$. If it is degenerate with $g$ states, the entropy is $k_B\ln g$, which is non-zero. Planck's form ("entropy is zero for perfect crystals") assumes a unique ground state.

**Residual entropy.** Some real materials keep entropy at the lowest temperatures reached. Water ice has many ways to arrange its hydrogen bonds with the same energy. Pauling (1935) estimated the entropy to be about $k_B\ln(3/2)$ per molecule, close to the measured value of about 3.4 J/(mol K) (Giauque and Stout, 1936). Glasses are stuck in one of many frozen arrangements, so they also keep entropy. These are not real violations: they are systems that fall out of equilibrium before reaching their ground state ([[nonequilibrium]]).

**Unattainability.** Nernst argued that, if the entropy curves of two states of a material in different magnetic fields (or pressures) converge at $T = 0$, then each cooling cycle, which jumps between these curves, can lower the temperature by less and less. Reaching zero needs infinitely many steps.

**Cooling methods and limits.**

| Method | Typical lowest temperature | Idea |
|---|---|---|
| Evaporating liquid helium-4 | about 1 K | Fastest atoms leave, the rest cool |
| Dilution refrigerator | about 2 mK, often 10 mK in use | Helium-3 dissolves in helium-4, absorbing heat |
| Adiabatic demagnetisation | below 1 mK | Spins ordered by a field, then released |
| Laser cooling | tens of microkelvin | Photons slow moving atoms |
| Evaporative cooling of trapped atoms | nanokelvin | Hottest atoms are let out of a trap |

**Third-law consequences.** Thermal expansion, specific heat and many other responses go to zero as $T\to0$. The ratio of heat to temperature stays finite only if the entropy is finite, and tables of chemical entropies use $S(0) = 0$ as their starting point.

**Where AI meets it.** The thermal idea of cooling slowly to find the lowest-energy state is the basis of **simulated annealing** (Kirkpatrick, Gelatt and Vecchi, 1983), used to optimise hard problems by letting a "temperature" fall over time ([[annealing]]). Geman and Geman (1984) showed that a slow enough logarithmic cooling schedule reaches the best solution with certainty, in theory, which is far too slow to be practical. The mirror of the third law applies loosely: you cannot reach the exact minimum in finite time with certainty. Quantum annealing hardware, which must itself be cooled to about 15 millikelvin, tries a related idea ([[quantum-annealing]]). The analogy is loose: in optimisation, the "temperature" is a number in a program, not heat.

?? Why does ice keep some entropy as it is cooled towards 0 K?
- It stops being a solid.
- *Its hydrogen bonds can be arranged in many ways with nearly the same energy, and the crystal freezes into one of them.
- The third law is false.
- It melts slightly.
>> Many equal-energy arrangements remain, so the entropy does not reach zero, a result Pauling explained in 1935.

## 5
**Open problems and recent work.**

**A proof of the third law.** The third law was long treated as a rule inferred from experiment, with debates over whether the heat theorem and unattainability say the same thing. Masanes and Oppenheim (2017) used quantum information theory to derive a version of the unattainability principle, showing a trade-off between how cold you reach, how much time you use and the size of the resources you have. Their result gives a bound, and whether it covers every real cooling method is still being explored.

**Ultracold atoms.** Experiments with trapped atoms now reach temperatures of nanokelvin and below. Cornell, Wieman and Ketterle won the 2001 Nobel Prize in Physics for the first Bose-Einstein condensates. Group results since then, with atoms in optical lattices, are used to simulate other quantum systems, such as models of magnets and superconductors. Reaching low enough *entropy* (rather than temperature) to see certain exotic phases is a current bottleneck.

**Cold for computing.** Superconducting quantum computers run at around 10 to 20 millikelvin inside dilution refrigerators. Cooling and wiring thousands of qubits is an engineering problem that scales poorly.

**Negative temperatures.** Systems that can have more energy at the top of a limited range may be described by negative absolute temperatures (Braun and colleagues, 2013). They are hotter than any positive temperature, and do not contradict the third law, which is about approaching 0 K from above.

**Unknown.** The best possible trade-off between cooling speed and final temperature in realistic quantum systems.

?? What did Masanes and Oppenheim (2017) do?
- Reached absolute zero.
- *Derived a quantitative version of the third law from quantum theory.
- Measured the entropy of ice.
- Disproved the second law.
>> They showed how the lowest reachable temperature trades off against time and resources.

@@ wave-types
say: Waves can wiggle across their direction of travel, like light, or along it, like sound.
mixup: A wave carries energy and a pattern, not the material itself. In sound, air molecules shuffle back and forth a tiny distance; they do not travel from the speaker to your ear.
real: In 1906 the geologist Richard Oldham studied earthquake records from around the world and saw that the push-pull waves arrived later than expected at stations on the far side of the Earth from the quake. He concluded that the Earth has a central core that slows them. In 1936 the Danish seismologist Inge Lehmann found faint waves that could only be explained if the core itself had a distinct inner part, which later work showed to be solid.

## 1
Take a long rope tied to a post and flick the free end up and down. A bump travels along the rope towards the post. The rope itself moves up and down, but the bump moves along. The wiggle is at right angles to the direction the wave travels. This is a **transverse** wave.

Now take a long, loose spring toy lying on a table. Push one end in and out, along its length. Squashed patches and stretched-out patches travel along it. Each coil moves back and forth along the same line the wave travels. This is a **longitudinal** wave.

Light is the first kind. Sound is the second. In both, the wave moves, but the stuff just wobbles on the spot.

?? In a longitudinal wave, how do the particles move compared with the wave's direction of travel?
- At right angles to it.
- *Back and forth along it.
- In circles around it.
- They travel with the wave.
>> In sound and spring waves, the material is squeezed and stretched along the direction the wave goes.

## 2
A wave is a pattern of disturbance travelling through a medium or field, carrying energy without carrying the material along.

- **Transverse waves**: the disturbance is perpendicular to the direction of travel. Examples: waves on a rope or guitar string, and light and all electromagnetic waves ([[em-spectrum-bands]]), where the wiggling quantities are electric and magnetic fields.
- **Longitudinal waves**: the disturbance is parallel to the direction of travel. Example: sound in air, a series of squashed (compression) and stretched (rarefaction) regions ([[sound]]).

Both kinds share the basic properties of [[waves-frequency|frequency and wavelength]].

**Polarisation.** A transverse wave can wiggle in different directions across its path, so it can be polarised, meaning sorted by direction. A longitudinal wave can only wiggle along its path, so there is nothing to sort. That is why light can be polarised and sound cannot ([[polarisation]]).

**Where you meet it.** Earthquakes send both kinds of wave through the Earth, and scientists use them to see inside it ([[seismic-waves]]). Polarised sunglasses reduce glare from wet roads.

**What it is not.** Water waves are not purely either: water at the surface moves in circles, a mix of both. And a "Mexican wave" in a stadium is transverse, because people move up and down while the wave goes sideways.

**How to think about it.** Ask one question: which way does the disturbance point compared with the direction of travel? Along it, longitudinal; across it, transverse. Fluids such as air and water carry only longitudinal sound, because they cannot resist sideways shearing. Solids can carry both.

?? Why can light be polarised but sound in air cannot?
- Light is faster.
- *Light wiggles across its direction of travel, so the direction of wiggle can differ; sound in air only wiggles along its path.
- Sound has no energy.
- Light has no wavelength.
>> Polarisation describes the direction of a sideways wiggle, and longitudinal waves have none.

## 3
**Telling two earthquake waves apart, by hand.** An earthquake sends out **P waves** (primary, longitudinal) and **S waves** (secondary, transverse). In the Earth's crust, P waves travel at about 6.0 km/s and S waves at about 3.5 km/s. A seismometer records the P wave first, then the S wave some time later.

Suppose the S wave arrives 20 seconds after the P wave. Let the distance be $d$.

$$\frac{d}{3.5} - \frac{d}{6.0} = 20$$

$$d\,(0.2857 - 0.1667) = 20 \quad\Rightarrow\quad d \approx \frac{20}{0.119} \approx 168 \text{ km}$$

The quake was about 170 km away. With three stations giving three distances, circles drawn on a map cross at the epicentre. This is how quakes are located.

**Why S waves vanish in liquid.** A liquid cannot resist shear, so a sideways wiggle cannot be passed on. S waves stop at the Earth's liquid outer core; P waves pass through, bending and slowing. Oldham's delayed P waves were the first sign of the core, and later seismologists, with Harold Jeffreys in 1926 prominent among them, argued from the missing S waves that the outer core is liquid.

**Polarisers by hand.** Unpolarised light of intensity $I_0$ passes a polariser: half the light gets through, $I_0/2$, polarised along its axis. A second polariser at angle $\theta$ lets through a fraction $\cos^2\theta$ (Malus's law).

| Setup | Light after |
|---|---|
| One polariser | $I_0/2$ |
| Second polariser crossed at 90° | $\frac{I_0}{2}\cos^2 90° = 0$ |
| Add a third at 45° between them | $\frac{I_0}{2}\cos^2 45° \cos^2 45° = \frac{I_0}{8}$ |

Adding a filter between two crossed ones makes light reappear. Each filter turns the direction of the wiggle a bit, so more survives.

?? An S wave arrives 10 s after a P wave. Using P at 6.0 km/s and S at 3.5 km/s, about how far away is the earthquake?
- 35 km
- *84 km
- 120 km
- 600 km
>> $d(1/3.5 - 1/6.0) = 10$ gives $d \approx 10/0.119 \approx 84$ km.

## 4
**Under the hood (specialist).** In an isotropic solid the speeds depend on the stiffness and density:

$$v_P = \sqrt{\frac{K + \tfrac43 G}{\rho}}, \qquad v_S = \sqrt{\frac{G}{\rho}}$$

where $K$ is the bulk modulus (resistance to squeezing), $G$ the shear modulus (resistance to sideways deformation) and $\rho$ the density. A liquid has $G = 0$, so $v_S = 0$. In a fluid, sound has $v = \sqrt{K/\rho}$. Because $K + \tfrac43 G > G$, P waves are always faster than S waves, as they arrive first.

**Electromagnetic waves** are transverse because the electric and magnetic fields are both perpendicular to the direction of travel and to each other, a result of Maxwell's equations in free space. In a vacuum there is no longitudinal electromagnetic wave. Polarisation can be linear, circular or elliptical, described by two components with a phase between them.

**Mixed waves.** At a free surface, **Rayleigh waves** make particles trace ellipses, and cause the rolling motion in large quakes. **Love waves** shake the ground sideways. Water surface waves are a mix, with orbits that shrink with depth.

**How they are measured.** Seismometers record ground motion in three directions, separating P (mainly along the path) from S (across it). Optical polarimeters use rotating polarisers, and in chemistry the rotation of polarised light measures sugar concentration.

| Wave | Direction | Needs a medium | Can be polarised |
|---|---|---|---|
| Light | Transverse | No | Yes |
| Sound in air | Longitudinal | Yes | No |
| Seismic P | Longitudinal | Yes | No |
| Seismic S | Transverse | Yes (solid only) | Yes |
| Gravitational | Transverse | No | Yes |

**Limits.** Not every wave fits the tidy pair. Near sources and in complicated materials, waves can have both components, and the simple classification is a good first picture.

**Where AI meets it.** Deep neural networks are now used to find P and S arrivals in seismic records. PhaseNet (Zhu and Beroza, 2019) is a network trained on large sets of human-picked arrival times that marks both phases in noisy recordings, which helps build bigger and more complete earthquake catalogues than manual picking. The wave physics is unchanged; the AI is a pattern detector for the signal's start.

?? Why does the S wave stop at the Earth's liquid outer core?
- It is too slow.
- *A liquid cannot support a shear (sideways) wave, because it has no shear stiffness.
- The core is too hot to see it.
- S waves are really light.
>> $v_S = \sqrt{G/\rho}$, and a liquid has $G = 0$.

## 5
**Open problems and recent work.**

**Inside the Earth.** Lehmann (1936) proposed the inner core from faint P waves that seemed to bounce off a boundary inside the core. Its solidity was suggested soon after and settled by later work. Since then, seismologists have found that waves cross the inner core faster along some directions than others, which suggests the crystals are aligned in a pattern. Why they align that way, how fast the inner core grew, and whether it rotates differently from the rest of the planet are still disputed. Studies of repeated earthquakes have given conflicting results about its rotation.

**Gravitational waves.** In 2015 the LIGO detectors recorded the first gravitational wave (Abbott and colleagues, 2016), from two black holes merging. These waves are transverse, stretching space in one direction while squeezing it in the perpendicular one, and have two polarisations. Tests with later detections have checked that they travel at the speed of light and have only the polarisations Einstein's theory predicts. Pulsar-timing teams reported evidence for a background of much lower-frequency gravitational waves in 2023, whose source is not settled.

**Transverse waves in liquids.** Liquids normally cannot carry shear waves, but very short, high-frequency ones can pass for a brief distance, because a liquid behaves like a solid on short enough timescales. How to describe this in a complete theory of liquids is debated.

**Machine learning on waves.** Using networks to detect, classify and invert wave signals, from earthquakes to gravitational waves, raises questions about how to trust and verify their picks.

**Unknown.** The details of the Earth's deep interior and what the faintest gravitational-wave background is made of.

?? What did Inge Lehmann discover in 1936?
- That light is transverse.
- *That the Earth's core has a distinct inner part.
- That sound can be polarised.
- That the Earth has no core.
>> Faint P waves that seemed to bounce from an inner boundary were best explained by a separate inner core inside the outer core, later shown to be solid.

@@ wave-speed
say: The speed of a wave equals its frequency times its wavelength.
mixup: Raising a wave's frequency does not make it travel faster. The medium sets the speed, so if frequency doubles, the wavelength halves.
real: In 1887 and 1888 Heinrich Hertz made radio waves with sparks in his laboratory and measured their wavelength by finding the spacing of standing-wave patterns in front of a metal sheet. Knowing the frequency of his oscillator, he multiplied the two together and found a speed close to that of light. This supported Maxwell's prediction that light is an electromagnetic wave.

## 1
Stand on a bridge over a slow river and drop a stick in the water every second. Each stick floats away, so the sticks form a line on the water, a certain distance apart. The distance between sticks depends on two things: how often you drop them, and how fast the river carries them.

A wave works the same way. Think of the crests of a wave as the sticks. Crests are made at some rate, called the **frequency**. Each crest moves away at the wave's speed. The gap between neighbouring crests is the **wavelength**.

Drop sticks twice as often into the same river and they are half as far apart. The river's speed has not changed. Only the spacing has.

That is the whole relationship: speed, frequency and wavelength are tied together, and the medium sets the speed.

?? You drop sticks into a river twice as often. What happens to the gaps between them?
- They double.
- *They halve.
- They stay the same.
- The river speeds up.
>> The speed is fixed by the river, so twice as many sticks per second means each gap is half as long.

## 2
A wave has three linked numbers ([[waves-frequency]]):

- **frequency** $f$: how many crests pass a point each second, in hertz (Hz),
- **wavelength** $\lambda$: the distance between neighbouring crests, in metres,
- **speed** $v$: how fast the pattern travels, in metres per second ([[speed-velocity]]).

The relationship is

$$v = f\lambda$$

The speed of a wave in a given medium is set by the medium (the tension and mass of a string, the temperature of air, the depth of water). Frequency is set by the source. The wavelength then follows: $\lambda = v/f$.

**Where you meet it.** Radio stations, mobile networks and musical instruments are set up using this one relationship. A 100 MHz FM station has a wavelength of about 3 m, so its aerial is a metre or so long. Higher notes have shorter wavelengths.

**What it is not.** It is not a law that says "faster waves have higher frequency". Light in glass slows down, yet its frequency does not change; its wavelength shrinks instead ([[reflection-refraction]]).

**How to think about it.** Frequency belongs to the source and stays the same as a wave passes from one material to another. Speed belongs to the material. Wavelength has to adjust, which is why waves bend when they cross a boundary. This single idea runs through sound ([[sound]]), the Doppler effect ([[doppler]]), standing waves ([[standing-waves]]) and the whole electromagnetic spectrum ([[em-spectrum-bands]]).

?? If you double the frequency of a wave in the same medium, what happens to its wavelength?
- It doubles.
- It stays the same.
- *It halves.
- It quadruples.
>> With the speed fixed by the medium, $\lambda = v/f$, so doubling $f$ halves $\lambda$.

## 3
**Radio.** Light and radio waves travel in a vacuum at $c = 3.0\times10^8$ m/s. A station broadcasts at 100 MHz $= 1.0\times10^8$ Hz.

$$\lambda = \frac{c}{f} = \frac{3.0\times10^8}{1.0\times10^8} = 3.0 \text{ m}$$

A 5G signal at 3.5 GHz has $\lambda = 3.0\times10^8/3.5\times10^9 \approx 0.086$ m, about 8.6 cm. A shorter wavelength means smaller antennas but waves that are more easily blocked.

**Sound.** At 20 °C sound travels at about 343 m/s. Concert A is 440 Hz:

$$\lambda = 343/440 \approx 0.78 \text{ m}$$

A note an octave higher, 880 Hz, has $\lambda \approx 0.39$ m. The lowest note a human can hear, about 20 Hz, has $\lambda \approx 17$ m, and the highest, about 20 kHz, has $\lambda \approx 1.7$ cm.

**Crossing a boundary.** Sound of 440 Hz goes from air (343 m/s) into water (about 1,480 m/s). Frequency stays 440 Hz. The new wavelength is

$$\lambda = 1480/440 \approx 3.4 \text{ m}$$

more than four times longer.

| Wave | Speed | Frequency | Wavelength |
|---|---|---|---|
| Sound, concert A in air | 343 m/s | 440 Hz | 0.78 m |
| Same note in water | 1,480 m/s | 440 Hz | 3.4 m |
| FM radio | $3.0\times10^8$ m/s | 100 MHz | 3.0 m |
| Green light | $3.0\times10^8$ m/s | $5.5\times10^{14}$ Hz | 545 nm |

**Finding the speed.** In a lab, a signal generator drives a speaker at 1,000 Hz. You find the distance between neighbouring loud spots in a standing wave is 17 cm, which is half a wavelength, so $\lambda = 34$ cm, and $v = 1000 \times 0.34 = 340$ m/s.

?? A wave on a rope has frequency 4 Hz and wavelength 0.5 m. What is its speed?
- 0.125 m/s
- 8 m/s
- *2 m/s
- 4.5 m/s
>> $v = f\lambda = 4 \times 0.5 = 2$ m/s.

## 4
**Under the hood (specialist).** The simple rule $v = f\lambda$ holds for any wave. How the speed depends on the medium is a separate question, and gives each type of wave its own formula.

| Wave | Speed |
|---|---|
| String under tension $T_s$, mass per length $\mu$ | $\sqrt{T_s/\mu}$ |
| Sound in an ideal gas | $\sqrt{\gamma RT/M}$ |
| Sound in a liquid or solid rod | $\sqrt{\text{stiffness}/\rho}$ |
| Shallow water, depth $h$ | $\sqrt{gh}$ |
| Deep water, wavelength $\lambda$ | $\sqrt{g\lambda/2\pi}$ |

Check the gas formula at 20 °C: $\gamma = 1.4$, $R = 8.314$, $T = 293$ K, $M = 0.029$ kg/mol, giving $\sqrt{1.4\times8.314\times293/0.029} \approx 343$ m/s.

**Tsunamis.** In the open ocean with depth 4,000 m, $v = \sqrt{9.8\times4000} \approx 198$ m/s, about 710 km/h, with a very long wavelength (hundreds of kilometres). As it nears shore and the water gets shallower, the wave slows and its height grows.

**Dispersion.** In most media, speed depends on frequency, so $v$ is not the same for all waves. Deep water is an example, where long waves travel faster. Then two speeds matter: the **phase velocity** $v_p = \omega/k$ (how fast a crest moves) and the **group velocity** $v_g = d\omega/dk$ (how fast energy and information travel). For deep water $v_g = v_p/2$. For light in glass, red and blue light travel at slightly different speeds, which is why a prism splits white light.

**Waves in terms of $\omega$ and $k$.** With angular frequency $\omega = 2\pi f$ and wavenumber $k = 2\pi/\lambda$, the rule becomes $v = \omega/k$. A relation $\omega(k)$ is called the **dispersion relation**, and gives a complete description of how a medium carries waves.

**How it is measured.** Time of flight (send a pulse, time its return), standing-wave patterns (nodes spaced half a wavelength apart), interferometers for light, and radar gives distance from $d = vt/2$.

**Limits.** The relation holds for waves with a well-defined frequency. For short pulses, and in strongly dispersive or absorbing media, group, phase and signal speeds can differ, and phase velocity can even exceed $c$ without carrying information faster.

**Where AI meets it.** Transformers use sine and cosine "positional encodings" at many different wavelengths (Vaswani and colleagues, 2017), forming a geometric series from very short to very long, so each position in a sentence gets a distinct pattern, the way different wavelengths mark distance along a line. Speech and audio models work on spectrograms, which record how much of each frequency is present over time, using the Fourier transform ([[fourier]], [[speech]]). The sampling theorem says that to capture a frequency you must sample at over twice that rate ([[sampling-theorem]]). These are uses of the mathematics of waves, not of any physical medium.

?? Why does a prism split white light into colours?
- Colours have different frequencies in the air.
- *Glass is dispersive: different frequencies travel at slightly different speeds, so they bend by different amounts.
- Prisms add colour.
- White light has no wavelength.
>> Speed in glass depends on frequency, so each colour refracts at a slightly different angle.

## 5
**Open problems and recent work.**

**Slowing and bending light.** Lene Hau and colleagues (1999) slowed light to about 17 m/s in an ultracold gas of sodium atoms, using an effect that makes the medium transparent but strongly dispersive. Group speed there is very small, though no information travels faster than $c$. Such control over speed is used in research on optical memory and switching.

**Metamaterials.** Engineered structures can have properties not found in nature, including negative refraction, where the phase velocity points opposite to the energy flow. Pendry (2000) argued such a material could in principle focus light beyond the usual limit. Practical use has been limited by losses.

**Speed of gravity.** The 2017 neutron star merger observed in both gravitational waves and light (Abbott and colleagues, 2017) showed that gravitational waves travel at the speed of light to within about one part in $10^{15}$, ruling out many alternative theories of gravity that predicted differences.

**Is $c$ a constant?** Ideas in which the speed of light varies on cosmic scales are explored, but no observation currently requires them.

**Unknown.** Whether any medium can carry useful information faster than light is generally thought impossible, and whether vacuum properties vary at extreme scales is untested.

?? What did the 2017 neutron-star merger show about gravitational waves?
- They are much slower than light.
- *They travel at the speed of light to a very high precision.
- They carry no energy.
- They are sound waves.
>> The gravitational waves and the light arrived about two seconds apart after a journey of well over 100 million years, so their speeds match to about one part in $10^{15}$.

