@@ catalysts
say: A catalyst gives a reaction an easier route, so it runs faster, and it comes out at the end unchanged and ready to work again.
mixup: A catalyst does not push a reaction "uphill" or change where it ends up. It speeds the forward and backward reactions equally, so it gets you to the same balance sooner, and it cannot make an impossible reaction happen.
real: In the early 1900s Fritz Haber showed that nitrogen and hydrogen could be made to combine into ammonia, and Carl Bosch at BASF turned it into a factory process. Alwin Mittasch and his colleagues tested a very large number of materials to find a catalyst that was cheap and tough enough, and settled on iron with small additions. The first full-scale plant, at Oppau in Germany, started in 1913. Without the catalyst the reaction is far too slow to be useful; with it, ammonia for fertiliser can be made by the million tonnes.

## 1
Picture a hill between two valleys. You want to roll a cart from one valley to the other, but the hill is steep, so almost nobody manages it. Now someone cuts a gentle pass through the hill. The valleys are exactly where they were. The cart ends up in the same place. But now carts cross all day long.

A **catalyst** is the pass. It does not move the valleys, it does not change which one is lower, and it is not used up by the carts crossing. It simply gives the reaction an easier route, so the reaction goes faster.

Your body is full of them. Without the enzymes in your saliva and gut, the starch in a slice of bread would take far too long to break down to feed you.

?? What does a catalyst do to a reaction?
- It changes where the reaction ends up.
- *It gives the reaction an easier route so it runs faster, and the catalyst is not used up.
- It adds energy to the reaction until the reaction is finished.
- It turns into the product.
>> The catalyst changes the route, not the start or the end, and it is recovered afterwards.

## 2
A **catalyst** is a substance that speeds up a chemical reaction by providing a different pathway with a lower [[activation-energy|activation energy]], and is regenerated at the end of the pathway. The [[reaction-rates|rate]] goes up; the catalyst is still there afterwards.

**Where you meet them.**

- **Car exhaust converters**: platinum, palladium and rhodium turn poisonous carbon monoxide and nitrogen oxides into carbon dioxide and nitrogen.
- **Factories**: iron for ammonia, vanadium oxide for sulphuric acid, nickel for turning vegetable oils into spreads.
- **Your body**: **enzymes** are protein catalysts, each made for one job, such as breaking down lactose or copying DNA.

**What it is not.**

- Not a fuel or an ingredient: it does not appear in the overall equation.
- Not a way to get more product. In a reversible reaction it makes the forward and backward directions faster by the same factor, so the final balance ([[equilibrium-chem]]) does not move.
- Not immortal. Catalysts slowly wear out, get coated or get poisoned.

**How to think about it.** A reaction is a journey over an energy barrier, and the rate is set by how many molecules have enough energy to get over it. A catalyst lowers the barrier. It therefore connects the idea of activation energy to the idea of rate, and it is the reason industrial chemistry, and life itself, can run at sensible temperatures. Where you need fast and selective chemistry, someone has probably found a catalyst.

?? A catalyst is added to a reversible reaction that has already reached balance. What happens to the amounts of reactants and products?
- The amount of product goes up.
- The amount of product goes down.
- *Nothing changes; the catalyst only affects how quickly balance is reached.
- The catalyst is used up.
>> A catalyst speeds both directions equally, so it cannot shift the balance point.

## 3
**How much faster?** The rate constant of a reaction follows the Arrhenius equation:

$$k = A\,e^{-E_a/RT}$$

Here $E_a$ is the activation energy, $R = 8.314$ J/(mol K) is the gas constant, $T$ is the temperature in kelvin and $A$ is a factor for how often molecules meet in a useful orientation.

Suppose a reaction at 298 K (25 °C) has $E_a = 75$ kJ/mol, and a catalyst provides a route with $E_a = 50$ kJ/mol. Assume $A$ stays the same, to keep the example simple.

1. The drop in activation energy is 25,000 J/mol.
2. $RT = 8.314 \times 298 \approx 2{,}478$ J/mol.
3. The speed-up is $\dfrac{k_\text{cat}}{k_\text{uncat}} = e^{25000/2478} = e^{10.09} \approx 24{,}000$.

A drop of one third in the barrier makes the reaction about twenty-four thousand times faster. The exponent is why catalysts matter so much: small changes in the barrier give huge changes in speed.

**Compare with heating.** To get the same speed-up for the original reaction by heating, you would need to raise $T$ a lot. Heating also speeds up unwanted side reactions and may destroy delicate products. A catalyst works at room temperature and can pick out one reaction.

**Two kinds.**

| Kind | Where it sits | Example |
|---|---|---|
| Heterogeneous | A different phase from the reactants, usually a solid | Platinum surface in a car converter |
| Homogeneous | Same phase as the reactants, usually dissolved | Acid speeding up the breakdown of an ester |

Heterogeneous catalysts are easy to separate from the product; homogeneous ones are often more selective.

?? In the worked example, what does lowering the activation energy from 75 to 50 kJ/mol do at 298 K?
- Speeds the reaction up by about 25 times.
- Speeds it up by 25,000 times.
- *Speeds it up by about 24,000 times, because the barrier is in the exponent.
- Has no effect, because the temperature did not change.
>> The factor is e raised to (25,000 / 2,478), about e to the 10, which is roughly 24,000.

## 4
**Under the hood (specialist).**

**Surface catalysis.** On a solid catalyst, reactants stick to the surface (adsorption), react there, and leave (desorption). The surface must hold reactants strongly enough to break their bonds, but not so strongly that products cannot leave. This trade-off is the **Sabatier principle**. Plot catalytic activity against how strongly a surface binds a key intermediate, and you often get a "volcano": rising on one side, falling on the other, with the best metals near the top. Computer calculations of binding energies (usually density functional theory) now let chemists search for materials near the top.

**Enzymes.** Michaelis and Menten (1913) described enzyme rates with

$$v = \frac{V_\text{max}[S]}{K_m + [S]}$$

At low substrate $[S]$ the rate rises with $[S]$; at high $[S]$ every enzyme is busy and the rate levels off at $V_\text{max}$. Enzymes also reach turnover numbers of thousands to millions of reactions per second, and many work by holding the reaction's high-energy middle state (the transition state) more tightly than the starting molecules.

**Numbers to know.**

- **Turnover frequency**: reactions per active site per second.
- **Selectivity**: share of the reactant that becomes the wanted product.
- **Lifetime**: catalysts lose activity through poisoning (sulphur on platinum), fouling (carbon deposits), or clumping of metal particles (sintering).

**Thermodynamic consistency.** Because the catalyst cannot change the free-energy difference between reactants and products, it must speed the reverse reaction by exactly the same factor as the forward one. If it did not, you could build a perpetual-motion machine.

**Limits of the simple picture.** One activation energy and one $A$ is a simplification. Real catalysis has many steps, and the slowest one (or several together) controls the rate. Surfaces change while they work, so a catalyst seen before the reaction may not be the one doing the work.

**Where AI meets it.** Finding good catalysts is a search through an enormous space of materials and surfaces, and the key calculations are slow. Machine-learned models of atomic forces and energies can replace the slow quantum calculation ([[computational-chem]], [[gnn|graph networks]]) and so make the search affordable ([[materials-discovery]]). Meta and Carnegie Mellon's Open Catalyst Project built large public datasets of such calculations for exactly this reason. The analogy is loose in one respect: AI does not explain why a catalyst works, it predicts how well it binds. Experiments still decide.

?? What does the Sabatier principle say about a good solid catalyst?
- It should bind reactants as strongly as possible.
- It should not bind reactants at all.
- *It should bind reactants strongly enough to react, but weakly enough for products to leave.
- It should melt at the reaction temperature.
>> Too weak and nothing reacts; too strong and the surface clogs up, so the best catalysts sit in the middle.

## 5
**Open problems in chemistry.**

- **Nitrogen from air at gentle conditions.** The Haber-Bosch process runs at high temperature and pressure, and is often estimated to use one to two per cent of the world's energy. The enzyme nitrogenase makes ammonia at ordinary temperatures, and no human-made catalyst matches it. Closing that gap would change fertiliser and could give a new way to store energy.
- **Seeing the working catalyst.** Active sites on real catalysts change shape under reaction conditions. Watching single sites while they work, and linking what is seen to the rate, is still hard.
- **Designing enzymes.** Frances Arnold showed in the early 1990s that "directed evolution", repeated rounds of random mutation and selection in the lab, can produce enzymes for jobs nature never needed them for. She shared the 2018 Nobel Prize in Chemistry for it. Designing a good enzyme from scratch, without the evolutionary rounds, remains difficult.
- **Selectivity.** Making one wanted product from many possible ones, especially in carbon dioxide conversion, is an open problem.

**Where it meets AI.**

- Chanussot and colleagues (2021) released the Open Catalyst 2020 dataset, with hundreds of millions of calculated atom-on-surface energies and forces, as a benchmark for models that predict catalyst behaviour. The headline difficulty is that accuracy on the calculated energies does not yet guarantee finding a catalyst that works in a reactor.
- Models of protein structure, such as AlphaFold 2, helped enzyme work indirectly ([[protein-folding]]), but predicting an enzyme's speed, not just its shape, is much harder.

Open: whether learned models can capture rare, short-lived states at surfaces, and how to connect a fast screening result to a catalyst that survives for years in a plant.

?? What did Frances Arnold's directed evolution show?
- That enzymes cannot be changed.
- *That repeated rounds of mutation and selection in the lab can produce new or improved enzymes.
- That catalysts shift equilibrium.
- That enzymes work only inside cells.
>> The method improves enzymes by testing and keeping the best variants, without needing to know in advance how they work.

@@ equilibrium-chem
say: In a reversible reaction the forward and backward reactions go at the same rate once balance is reached, so the mixture stops changing even though both reactions never stop.
mixup: Equilibrium does not mean half reactants and half products, and it does not mean the reaction has stopped. Both directions keep going at equal speed. How far the mixture lies to one side depends on the reaction and the temperature.
real: In 1798, while on Napoleon's expedition to Egypt, the French chemist Claude Louis Berthollet noticed sodium carbonate forming at the edges of salt lakes. Chemists then thought a reaction between sodium chloride and calcium carbonate always ran in the one direction. Berthollet realised that the huge amount of salt in the lakes was pushing the reaction backwards. It was an early clue that reactions can go either way, depending on how much of each substance is present. Over the next century chemists, including Guldberg and Waage in 1864, put numbers on that idea.

## 1
Imagine two rooms joined by a door. People wander through the door in both directions all day. At first, one room is packed and the other empty, so lots of people move one way and few come back. Slowly the crowd evens out. Eventually, as many people pass through the door each minute in one direction as in the other.

The headcount in each room now stays the same, but no one is standing still. People keep crossing. The rooms are in **balance**, which is not the same as nothing happening.

Many chemical reactions work like that. Reactants turn into products, and products turn back into reactants. When the two speeds match, the amounts stop changing. That balance is called **chemical equilibrium**, and a reaction that can run both ways is called a **reversible reaction**.

?? When a reversible reaction is at equilibrium, what is happening?
- All reactions have stopped.
- *The forward and backward reactions both continue at the same rate, so the amounts stay steady.
- All the reactants have been used up.
- Only the backward reaction is running.
>> Equal speeds in both directions give no overall change, though the molecules keep reacting.

## 2
A **reversible reaction** can go forwards and backwards, written with a double arrow, for example $\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3$. In a closed container, **equilibrium** is reached when the [[reaction-rates|rate]] of the forward reaction equals the rate of the backward reaction. The amounts of every substance then stay constant.

**Why it matters.**

- **Fertiliser**: ammonia is made from nitrogen and hydrogen in a reaction that stops part of the way, so factories must work to get more product.
- **Fizzy drinks**: dissolved carbon dioxide is in balance with the gas above the liquid. Open the bottle and the balance is broken, so gas escapes and the drink goes flat.
- **Blood**: haemoglobin picks up oxygen in the lungs and releases it in tissues, because the balance between haemoglobin and oxygen shifts with the amount of oxygen around.

**What it is not.**

- Not "fifty-fifty". Some equilibria lie almost completely on the product side, others almost entirely on the reactant side.
- Not "dead". Both reactions keep happening, which is why chemists call it a **dynamic** equilibrium.
- Only possible in a closed system. If products can escape, as with gas from an open flask, the reaction can keep going.

**How to think about it.** The forward rate falls as reactants get used up, and the backward rate rises as products build up. They must meet. This idea needs the two ideas behind it: that some reactions can run both ways ([[reaction-types]]), and that rate depends on how much of each substance there is. It leads straight to [[le-chatelier|Le Chatelier's principle]], which asks what happens if you disturb the balance.

?? A sealed bottle of fizzy drink is opened. Why does the fizzing start?
- The gas had been made by a new reaction.
- *The balance between dissolved and gaseous carbon dioxide is disturbed, because the gas can now escape.
- Opening the bottle heats the drink.
- The sugar reacts with air.
>> In a sealed bottle the gas and dissolved carbon dioxide were in balance; removing the gas pushes the system to release more.

## 3
**The equilibrium constant.** For $\text{H}_2 + \text{I}_2 \rightleftharpoons 2\text{HI}$, write

$$K_c = \frac{[\text{HI}]^2}{[\text{H}_2][\text{I}_2]}$$

where square brackets mean concentration in mol/L. At a fixed temperature, $K_c$ has a fixed value whatever amounts you start from. At about 445 °C, $K_c \approx 50$ (a value of the size measured by Max Bodenstein in the 1890s).

**A worked example.** Start with 1.00 mol/L of H₂ and 1.00 mol/L of I₂, and no HI. Let $x$ mol/L of H₂ react.

| | H₂ | I₂ | HI |
|---|---|---|---|
| Start | 1.00 | 1.00 | 0 |
| Change | −x | −x | +2x |
| Equilibrium | 1 − x | 1 − x | 2x |

Put these into $K_c$:

$$\frac{(2x)^2}{(1-x)^2} = 50 \quad\Rightarrow\quad \frac{2x}{1-x} = \sqrt{50} \approx 7.07$$

So $2x = 7.07 - 7.07x$, giving $x = 7.07/9.07 \approx 0.78$.

At equilibrium: [HI] ≈ 1.56 mol/L, [H₂] = [I₂] ≈ 0.22 mol/L.

**Check:** $1.56^2 / 0.22^2 = 2.43 / 0.0484 \approx 50$. It works.

**Reading K.** A large $K$ (much more than 1) means the mixture is mostly products. A small $K$ means mostly reactants. Here $K = 50$ gives about 78% of the hydrogen converted.

**Reaching it from the other side.** Start with 2.00 mol/L of HI and nothing else, and you arrive at the very same equilibrium mixture. Equilibrium does not remember which direction you came from.

?? In the worked example, what is the equilibrium concentration of HI?
- 1.00 mol/L
- *About 1.56 mol/L
- About 0.22 mol/L
- 2.00 mol/L
>> HI is 2x, and x is about 0.78 mol/L, so HI is about 1.56 mol/L.

## 4
**Under the hood (specialist).**

**Thermodynamic origin.** Equilibrium is the state of lowest [[free-energy|free energy]] for the mixture. The standard free-energy change of the reaction sets the constant:

$$\Delta G^\circ = -RT\ln K \qquad\Longleftrightarrow\qquad K = e^{-\Delta G^\circ/RT}$$

An extra 5.7 kJ/mol of free energy for the products at 298 K lowers $K$ by about a factor of 10. During the reaction the **reaction quotient** $Q$ (the same expression as $K$ but with current concentrations) tells you the direction: if $Q < K$ the reaction runs forwards, if $Q > K$ backwards, and at $Q = K$ it is balanced. The driving force is $\Delta G = RT\ln(Q/K)$.

**Details that matter.**

- Strictly, $K$ uses **activities**, not concentrations. For gases it is written with partial pressures ($K_p$). Pure solids and liquids are left out. In real solutions at high concentration, the difference matters.
- **Detailed balance**: at equilibrium each individual step runs as fast forwards as backwards, not just the overall reaction. This links the rate constants to $K$: $K = k_\text{forward}/k_\text{backward}$.
- **Temperature** is the only thing that changes $K$. Concentration, pressure and catalysts change where the mixture is, or how fast it gets there, but not $K$ ([[catalysts]]).
- **Measuring**: spectroscopy to follow colour, conductivity, pressure, or titration of a sample quenched by sudden cooling.
- **Failure modes**: a reaction that looks stopped may be only slow (diamond is not at equilibrium with graphite, but it is not turning into graphite either). A reaction that looks balanced may be a steady state with a constant feed, which is a different thing.

**Equilibrium versus steady state.** A living cell has constant levels of many substances, but only because fuel keeps flowing in and waste out. That is a steady state far from equilibrium. A cell at true equilibrium is dead.

**Where AI meets it.** The same mathematics appears in physics-inspired AI: the probability of a state in equilibrium is proportional to $e^{-E/kT}$, the Boltzmann distribution, and [[energy-models|energy-based models]] borrow that form to score how likely a configuration is. Noé and colleagues (2019) built "Boltzmann generators", which use learned models to draw samples directly from the equilibrium distribution of a molecule, avoiding the very long simulations normally needed ([[sampling]], [[mcmc]]). The link is genuine for sampling; it is looser for the word "equilibrium" in game theory or economics, which means something different (nobody wants to change their choice) and should not be mixed up with chemical balance.

?? A reaction mixture has Q smaller than K. In which direction will it run?
- Backwards, towards reactants.
- *Forwards, towards products.
- It will not move.
- It depends on the catalyst.
>> A small Q means too little product compared with equilibrium, so the net reaction makes more.

## 5
**Open problems in chemistry.**

- **Far from equilibrium.** Most of chemistry textbook problems assume balance, but life, weather and industry run on flows. A theory of how reaction networks behave far from equilibrium is still incomplete. Prigogine's work on "dissipative structures" in the 1960s and 1970s, for which he won the 1977 Nobel Prize in Chemistry, showed that systems held away from equilibrium can organise themselves into patterns, such as oscillating chemical reactions.
- **Origin of life.** How a mixture of simple molecules, kept away from equilibrium by sunlight or chemical gradients, gave rise to self-copying systems is open.
- **Complex solutions.** Predicting equilibria in crowded, salty, or biological solutions, where activities differ greatly from concentrations, is still an approximate art.

**Where it meets AI.**

- Noé and colleagues (2019) showed that a learned model can be trained so that it generates molecular shapes that follow the correct equilibrium (Boltzmann) weights, and that these samples can be corrected afterwards so the answers are exact in principle. In practice, the method has worked on small molecules and models, and scaling it to large proteins remains a challenge.
- Large machine-learned models of atomic forces are now used to run simulations that find equilibria between molecular shapes ([[computational-chem]]), but whether their rare-event behaviour can be trusted is still being tested.

Open: general theories for systems held away from balance, and learned samplers that remain exact on large, realistic molecules.

?? What does Prigogine's work on dissipative structures say about systems held away from equilibrium?
- They always fall apart.
- *They can organise themselves into ordered patterns while energy flows through them.
- They behave exactly like systems at equilibrium.
- They cannot be studied.
>> A steady flow of energy or matter can sustain order, such as oscillating chemical reactions, that equilibrium alone would not allow.

@@ le-chatelier
say: If you disturb a mixture at equilibrium, it shifts in the direction that partly undoes the disturbance.
mixup: Le Chatelier's principle tells you which way the balance moves, not how fast, and only a temperature change alters the equilibrium constant itself. A catalyst, or an unreactive gas added at constant volume, shifts nothing.
real: Fritz Haber's ammonia process needs both high pressure and a compromise on temperature. Making ammonia gives out heat and reduces the number of gas molecules from four to two. Pressure favours ammonia, and low temperature favours it too, but cold makes the reaction far too slow. Industrial plants therefore run at roughly 400 to 500 degrees Celsius and about 150 to 300 times atmospheric pressure, with an iron catalyst, and they recycle the unreacted gas. Henry Le Chatelier had stated his principle in 1884; the Haber-Bosch plants are its most famous industrial use.

## 1
Imagine a see-saw with children balanced on each end. Add a heavy child to the left side, and the see-saw tips. Some children on the left scramble across to the right until it balances again, not exactly as before, but nearer to level than it would be.

A mixture at equilibrium behaves like that see-saw. Add more of one substance, squeeze the container, or change the temperature, and the mixture moves in the direction that cancels part of the change. If you add reactant, it makes more product. If you squeeze, it moves toward fewer gas molecules. If you heat it, it moves in the direction that soaks up heat.

This rule of thumb is called **Le Chatelier's principle**. It lets you predict the direction of the shift without any calculation.

?? You add extra reactant to a mixture at equilibrium. Which way does it shift?
- Towards the reactant, to make more of it.
- *Towards the products, using up some of the added reactant.
- It does not shift.
- It stops reacting.
>> The system partly cancels the change by using up the extra reactant.

## 2
**Le Chatelier's principle:** when a system at [[equilibrium-chem|equilibrium]] is disturbed, it shifts in the direction that partly opposes the disturbance.

**The four common disturbances.**

| Disturbance | Shift |
|---|---|
| Add a reactant | Towards products |
| Remove a product | Towards products |
| Increase pressure (squeeze gases) | Towards the side with fewer gas molecules |
| Raise the temperature | Towards the side that absorbs heat (the endothermic direction, see [[exo-endo]]) |

**Why it matters.** Industrial chemists use it to choose the pressure and temperature that give the most product. In making ammonia, $\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3$, there are four gas molecules on the left and two on the right, and the forward reaction gives out heat. High pressure and moderate temperature push the balance toward ammonia.

**What it is not.**

- A **catalyst** does not shift anything. It speeds both directions equally ([[catalysts]]).
- Adding an **unreactive gas** to a fixed-volume container leaves the concentrations of the reacting gases unchanged, so nothing shifts.
- It describes the **direction** of the shift, not how fast it happens, nor how big it is.

**How to think about it.** Equilibrium is a balance of two rates. Disturb one side, and the rates are briefly unequal until a new balance is found. The principle is a shortcut for that story. It sits on top of the idea of equilibrium, and a careful reader should treat it as a rule for prediction, not an explanation: the reason is in the numbers, shown next.

?? In the ammonia reaction, why does raising the pressure give more ammonia?
- Because pressure makes the reaction exothermic.
- *Because the product side has fewer gas molecules (2 against 4), so squeezing favours it.
- Because pressure adds a catalyst.
- Because pressure removes nitrogen.
>> The system relieves the squeeze by moving to the side with fewer molecules.

## 3
**The principle from the numbers.** Take $\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3$ with

$$K_c = \frac{[\text{NH}_3]^2}{[\text{N}_2][\text{H}_2]^3}$$

Suppose the mixture is at equilibrium, and its concentrations in some units are $[\text{NH}_3] = 1$, $[\text{N}_2] = 1$, $[\text{H}_2] = 1$, so $K_c = 1$ for this simple example.

**Squeeze it to half the volume.** Every concentration doubles at the instant of squeezing: $[\text{NH}_3] = 2$, $[\text{N}_2] = 2$, $[\text{H}_2] = 2$. The reaction quotient is now

$$Q = \frac{2^2}{2 \times 2^3} = \frac{4}{16} = 0.25$$

Since $Q = 0.25 < K_c = 1$, there is too little ammonia for equilibrium, and the reaction runs forwards. Pressure favours ammonia, as the principle predicts, because the bottom of the fraction has four powers and the top only two.

**Add nitrogen.** Raising $[\text{N}_2]$ from 1 to 2, with the rest unchanged: $Q = 1/(2 \times 1) = 0.5$. Again $Q < K$, so the mixture shifts forwards and makes ammonia.

**Temperature is different.** Here $K$ itself changes. For an exothermic reaction (ΔH negative, as with ammonia where ΔH is about −92 kJ per mole of reaction), $K$ falls as the temperature rises. The mixture shifts back towards reactants, not because of a change in $Q$, but because the equilibrium constant is smaller.

**The compromise.** Cold favours ammonia, but at room temperature the reaction is far too slow. Plants run hot enough for the catalyst to work at a sensible rate, and use high pressure to win back the yield.

?? In the worked example, what does Q = 0.25 against K = 1 tell you?
- The mixture is at equilibrium.
- *There is too little product, so the reaction runs forwards.
- There is too much product, so the reaction runs backwards.
- Nothing, because Q and K cannot be compared.
>> When Q is smaller than K, the mixture has not yet made enough products.

## 4
**Under the hood (specialist).**

**Quantitative form.** The equilibrium constant depends on temperature through the **van 't Hoff equation**:

$$\frac{d\ln K}{dT} = \frac{\Delta H^\circ}{RT^2}$$

If $\Delta H^\circ > 0$ (endothermic) $K$ rises with temperature; if $\Delta H^\circ < 0$ (exothermic) it falls. Over a modest range, a plot of $\ln K$ against $1/T$ is a straight line with slope $-\Delta H^\circ/R$, which is one standard way to measure a reaction's enthalpy.

**Pressure.** At fixed temperature $K$ (in terms of activities) does not change with pressure. What changes is the composition. For a gas reaction with a change in moles $\Delta n$, the mole-fraction form of $K$ scales as $P^{-\Delta n}$, so a bigger pressure gives a larger share of the side with fewer molecules.

**Where the principle can mislead.** It is a good rule for simple cases and unreliable for others. Textbooks note examples where adding a reactant at constant pressure and temperature, rather than constant volume, shifts the balance in the opposite direction to the naive prediction, because adding material also changes everyone else's mole fraction. The more general rule is thermodynamic: the system moves so that the free energy falls, and the Le Chatelier-Braun statement follows from stability conditions of that free energy. When in doubt, compute $Q$ against $K$.

**Practical design.**

| Variable | Effect on ammonia yield | Effect on rate | Plant choice |
|---|---|---|---|
| Higher pressure | Up | Up | High, limited by cost of compressors and strong vessels |
| Higher temperature | Down | Up | Moderate, with catalyst |
| Catalyst | None | Up | Iron-based |
| Remove product | Up | – | Cool to condense ammonia, recycle the rest |

**Where AI meets it.** Choosing temperature, pressure, concentrations and solvent for a real reaction is a search in many dimensions where each experiment is costly. Bayesian optimisation ([[bayes-opt]]) uses past results to pick the next experiment. Shields and colleagues (2021) showed that such methods found good conditions for several reactions in fewer trials than human experts ran. This connection is real but practical: the AI does not know Le Chatelier's principle, it just learns a map of yield against conditions. Chemists' knowledge of the principle is often used to set sensible bounds on the search.

?? According to the van 't Hoff equation, what happens to K for an endothermic reaction as temperature rises?
- It falls.
- *It rises.
- It stays the same.
- It becomes zero.
>> For positive ΔH the right-hand side is positive, so ln K increases with temperature.

## 5
**Open problems in chemistry.**

- **Beyond textbook conditions.** The principle and the simple constant assume well-mixed, ideal conditions. In crowded cells, at surfaces, in tiny droplets or under strong fields, the shift of a "balance" is harder to predict, and the very notion of equilibrium may need care.
- **Changing conditions over time.** Many real processes run through cycles of pressure and temperature, such as in power plants and atmospheric chemistry, where the system is never given time to settle. How best to design for those cycles is an active area.
- **Teaching and statement.** Chemists continue to debate how best to state the principle, because the short, qualitative version fails in some cases. Some educators argue for teaching the reaction quotient first and the principle second.

**Where it meets AI.**

- Shields and colleagues (2021) reported a Bayesian optimisation tool that compared well with human chemists at finding high-yield conditions across several reaction types. The open point is that such systems work well when the space is smooth and the experiments are cheap; they struggle to carry lessons from one reaction to a different one.
- Self-driving laboratories, in which robots run the experiments chosen by algorithms, extend this idea, but they depend on measurements being fast and reliable. Whether they can discover truly new chemistry, as opposed to tuning known reactions, is still being tested.

Open: methods that transfer what is learned about conditions from one reaction to another, and a clear, correct statement of the principle for general use.

?? Why do some textbooks warn that Le Chatelier's principle can mislead?
- Because it is always wrong.
- *Because in some cases, such as adding a reactant at constant pressure, the naive prediction fails and thermodynamics must be used instead.
- Because it only applies to solids.
- Because it was never tested.
>> The principle is a handy rule for common cases, but the reliable method is to compare Q with K using free-energy thermodynamics.

@@ acids-bases
say: The pH scale measures how much hydrogen ion is in water: low numbers are sour acids, high numbers are slippery alkalis, and 7 is neutral.
mixup: A low pH does not mean "dangerous" and a high pH does not mean "safe". Each step on the pH scale is a factor of ten, and some weak acids (vinegar) are harmless while some alkalis (drain cleaner) burn. Also, "strong" and "concentrated" are different things.
real: The pH scale was introduced in 1909 by the Danish chemist S. P. L. Sørensen, who worked at the Carlsberg Laboratory in Copenhagen, where the brewery needed a reliable way to control acidity during brewing. He proposed writing the hydrogen-ion concentration on a logarithmic scale. Today ocean scientists use the same scale: surface sea water has become more acidic since the industrial revolution, with pH falling by roughly 0.1 units, which means roughly 30 per cent more hydrogen ions.

## 1
Taste a slice of lemon, and your tongue says "sour". Rub a bar of soap between wet fingers, and it feels slippery. These are two sides of one scale.

Everything in water sits somewhere between very sour and very slippery, with plain water in the middle. Chemists put a number on it, from about 0 to 14. Below 7 is sour, called an **acid**. Above 7 is slippery, called an **alkali** (or base). Exactly 7 is neutral, like pure water.

The number is called **pH**. It measures one thing: how many tiny charged particles called **hydrogen ions** are floating in the water. Many ions means acid, few means alkali. And each step on the scale is ten times, so a lemon at pH 2 has a hundred thousand times more hydrogen ions than plain water at pH 7.

?? Which has more hydrogen ions in the water: lemon juice at pH 2 or plain water at pH 7?
- Plain water.
- *Lemon juice, by a factor of 100,000.
- They are the same.
- Lemon juice, by a factor of 5.
>> Each pH step is a factor of ten, so five steps is ten to the power five.

## 2
An **acid** is a substance that gives hydrogen ions (H⁺) to water, or more accurately, one that gives away protons. A **base** is a substance that takes them. A base that dissolves in water is called an **alkali**. In water, the "free" hydrogen ion is really attached to a water molecule as H₃O⁺, the hydronium ion, and water's [[polarity-water|polar]] nature is what makes this exchange easy. Many acids and alkalis also split into [[ionic-compounds|ions]] as they dissolve.

**pH** is defined as

$$\text{pH} = -\log_{10}[\text{H}^+]$$

with the concentration in mol/L. Each unit down is ten times more H⁺.

**Where you meet it.** Swimming pools (kept near 7.4 so chlorine works and eyes do not sting), soil for crops (many plants prefer slightly acidic soil), stomach acid (about pH 1.5 to 3.5), oceans (about 8.1), and medicines (whether a drug is absorbed depends on whether it is charged, which depends on pH).

**Strong versus weak.** A **strong** acid, such as hydrochloric acid, gives up almost all its hydrogen ions in water. A **weak** acid, such as the ethanoic (acetic) acid in vinegar, gives up only a small share. That is a different thing from **concentrated**, which only says how much substance is dissolved.

**What it is not.** pH does not measure how dangerous something is. Pure water is pH 7 and bleach is about 12 or 13 but a weak acid at pH 3 such as orange juice is food.

**How to think about it.** Acid-base chemistry is **proton traffic**: acids hand over protons and bases receive them, and the reaction always has two sides. Neutralisation is when an acid and a base meet and swap a proton, giving water and a salt. The whole subject links the charged-particle picture of dissolving to the idea of balance ([[equilibrium-chem]]), because weak acids settle into an equilibrium.

?? What is the difference between a strong acid and a concentrated acid?
- They mean the same thing.
- *Strong means it gives up nearly all its hydrogen ions; concentrated means there is a lot of it dissolved.
- Strong means it has a high pH.
- Concentrated means it is weak.
>> Strength is about how fully it splits into ions; concentration is about how much is in the solution.

## 3
**Water itself.** In pure water at 25 °C a tiny fraction of molecules split: $\text{H}_2\text{O} \rightleftharpoons \text{H}^+ + \text{OH}^-$. The product of the two concentrations is fixed:

$$K_w = [\text{H}^+][\text{OH}^-] = 1.0 \times 10^{-14}$$

In pure water the two are equal, so $[\text{H}^+] = 10^{-7}$ and pH = 7.

**Worked examples.**

1. **0.010 mol/L hydrochloric acid** (strong): $[\text{H}^+] = 0.010 = 10^{-2}$, so pH = 2.
2. **0.010 mol/L sodium hydroxide** (strong alkali): $[\text{OH}^-] = 10^{-2}$, so $[\text{H}^+] = 10^{-14}/10^{-2} = 10^{-12}$ and pH = 12.
3. **0.10 mol/L ethanoic acid** (weak, $K_a = 1.8 \times 10^{-5}$). Only a little splits, so let $x = [\text{H}^+] = [\text{CH}_3\text{COO}^-]$ and treat the acid as staying near 0.10:

$$K_a = \frac{x^2}{0.10} = 1.8\times 10^{-5} \;\Rightarrow\; x^2 = 1.8\times10^{-6} \;\Rightarrow\; x \approx 1.3\times 10^{-3}$$

So pH ≈ 2.87. A strong acid at the same 0.10 mol/L would give pH 1. The weak acid has about 75 times fewer hydrogen ions.

**Why the weak acid check works.** $x = 0.0013$ is about 1.3% of 0.10, so the "stays near 0.10" step was fair.

**Buffers.** A mixture of a weak acid and its salt resists changes in pH. For equal amounts of the acid and its salt, pH equals the acid's pKa, which is $-\log_{10}K_a$. Blood is held near pH 7.4 by buffers, mainly carbonic acid and hydrogencarbonate.

**Indicators.** Dyes such as litmus or universal indicator change colour at certain pH values, and give a quick rough reading.

?? A strong acid solution has [H⁺] = 0.001 mol/L. What is its pH?
- 1
- 2
- *3
- 0.001
>> pH is minus the log of 10⁻³, which is 3.

## 4
**Under the hood (specialist).**

**Definitions, in order of generality.**

- **Arrhenius**: acids give H⁺ in water; bases give OH⁻. Only water.
- **Brønsted-Lowry**: acids donate protons, bases accept them. Works in any solvent. Every acid has a **conjugate base**, with $K_a \times K_b = K_w$ for the pair.
- **Lewis**: acids accept an electron pair, bases donate one. Covers reactions with no proton at all, such as boron trifluoride with ammonia. Chemists use whichever is most useful; they are not rival theories so much as widening definitions.

**Henderson-Hasselbalch equation** for buffers:

$$\text{pH} = \text{p}K_a + \log_{10}\frac{[\text{A}^-]}{[\text{HA}]}$$

A buffer works best within about one pH unit of the pKa, and its capacity is set by how much of both forms it holds.

**Measuring pH.** A glass electrode measures a voltage that follows the Nernst relation, about 59 mV per pH unit at 25 °C. Real measurements need calibration against standard buffers, and strictly measure hydrogen-ion **activity**, not concentration, which differ in salty or concentrated solutions.

**Proton transport.** Protons move through water faster than other ions because of the Grotthuss mechanism: rather than one proton travelling, a chain of hydrogen bonds rearranges, passing the "extra" proton along. Ab initio simulations by Marx, Tuckerman, Hutter and Parrinello (1999) showed that the excess proton in water flickers between two forms: the Eigen form, a hydronium ion with three water molecules around it, and the Zundel form, a proton shared between two water molecules.

**Failure modes.** The glass electrode drifts, the sample reacts with air (carbon dioxide dissolves and lowers the pH of alkaline samples), and pH 7 is only neutral at 25 °C: pure water at 100 °C has pH about 6.1 and is still neutral.

**Where AI meets it.** Whether a drug molecule is charged at body pH controls how it crosses membranes, so drug-design groups use machine-learned models to predict pKa values from molecular structure, as part of larger models of absorption ([[regression]]). These are standard prediction models trained on measured data. On the simulation side, learned atomic-force models, following Behler and Parrinello (2007), make it possible to simulate proton transfer in water over longer times than quantum calculations alone allow ([[computational-chem]]). The analogy to "pH of a model's output" is not a real idea; the link is only through chemistry data.

?? Why does the glass electrode need calibrating with standard buffers?
- Because buffers are coloured.
- *Because the voltage depends on the electrode and temperature, so it must be matched to known pH values.
- Because buffers remove hydrogen ions.
- Because glass dissolves in acid.
>> Calibration links the measured voltage to known pH points, which corrects for drift and temperature.

## 5
**Open problems in chemistry.**

- **What is pH outside water?** The scale is defined for dilute water solutions. In other solvents, in ionic liquids, in concentrated brines, and in nanoscale droplets, the meaning of "acidity" and how to compare values is unsettled. Acidity measures in different solvents have their own scales that cannot be directly compared.
- **Surfaces of water.** Experiments and simulations disagree about whether the surface of water is more acidic or more alkaline than the bulk. This matters for atmospheric droplets and for reactions "on water". The question is contested, and results depend on the technique.
- **Proton movement in confined spaces.** How protons move through narrow channels in proteins, membranes and fuel cells, in fine detail, is still debated.
- **Ocean chemistry.** The fall in ocean pH is well documented, but how different organisms will cope, and how it combines with warming, is uncertain ([[climate-change]]).

**Where it meets AI.**

- Marx and colleagues (1999) used first-principles simulation to describe the hydrated proton, and later work used machine-learned force fields trained on such calculations to run much longer simulations of water and proton transfer. The caveat is that these models are only as good as the quantum method used to train them, and the accuracy of that method for charged species is still a matter of study.
- Machine-learned pKa predictors work well for common drug-like molecules and poorly for unusual ones that lie outside the training data.

Open: a general, agreed way to compare acidity across solvents, and learned models that stay reliable for unusual molecules.

?? Why is the acidity of the surface of water still debated?
- Because nobody has ever measured it.
- *Because experiments and simulations give conflicting answers about whether it is more acidic or more alkaline than the bulk.
- Because water has no surface.
- Because pH is always 7 in water.
>> The answer depends on the technique, so the question is still open.

@@ redox
say: Many reactions pass electrons from one substance to another: the one that loses electrons is oxidised, the one that gains them is reduced.
mixup: Oxidation does not always involve oxygen. The word comes from oxygen, but it now means losing electrons, and it always happens together with reduction, never alone. A handy memory aid is OIL RIG: oxidation is loss, reduction is gain.
real: In 1836 the English chemist John Frederic Daniell built a battery in which a zinc rod sat in zinc sulphate solution and a copper rod sat in copper sulphate solution, with a porous wall between them. Zinc lost electrons and copper ions gained them, so a steady current flowed through a wire joining the rods. The Daniell cell gave a steadier voltage, about 1.1 volts, than the earlier Volta pile, and became widely used to power telegraph systems.

## 1
Think of a game of pass-the-parcel, where the parcel is one tiny charged particle, an **electron**. One substance holds the electron and the next one grabs it. Whoever loses the electron has been **oxidised**. Whoever takes it has been **reduced**.

An iron nail left in damp air passes electrons to oxygen, and slowly turns to rust. A candle flame passes electrons from the wax to oxygen, and gives out heat and light. A battery arranges for the electrons to pass along a wire on the way, so they can do work for you on the journey.

What rusting, burning and a battery have in common is that **electrons change hands**. Chemists call this a **redox** reaction, short for reduction and oxidation.

?? In a redox reaction, what is passed from one substance to another?
- Protons
- *Electrons
- Neutrons
- Heat only
>> Oxidation is the loss of electrons and reduction is the gain of them.

## 2
**Oxidation** is loss of electrons (or an increase in oxidation number). **Reduction** is gain of electrons (a decrease in oxidation number). They always happen together, so the whole is called a **redox** reaction.

- The substance that gets oxidised is the **reducing agent**, because it gives electrons away.
- The substance that gets reduced is the **oxidising agent**, because it takes them.

Example: when zinc metal is put in copper sulphate solution, zinc atoms become zinc ions and copper ions become copper metal:

$$\text{Zn} + \text{Cu}^{2+} \rightarrow \text{Zn}^{2+} + \text{Cu}$$

Zinc loses two electrons (oxidised). Copper ions gain two (reduced). The two halves, called **half-equations**, are written separately.

**Where you meet it.**

- **Batteries**: the two halves happen in different places, and the electrons go round the outside circuit.
- **Metals from ores**: iron ore is reduced with carbon in a blast furnace.
- **Rust and corrosion**: iron is oxidised in the presence of water and oxygen.
- **Your body**: cells release energy from food by passing electrons, step by step, down a chain to oxygen. This is **respiration**.

**What it is not.** Not only about oxygen, though that is where the word began: chlorine can oxidise iron too. Also not only about burning, though burning is redox.

**How to think about it.** Redox is about where electrons would rather be. Atoms differ in how strongly they hold electrons ([[electron-shells]]), so electrons move from substances that hold them loosely to those that grab them. When that movement is made to travel through a wire, it is an electric current ([[charge-current]]), which is how a battery works. When the movement is forced the other way, with an outside supply, you get [[electrolysis]].

?? In Zn + Cu²⁺ → Zn²⁺ + Cu, which substance is oxidised?
- Copper ions
- *Zinc, because it loses electrons
- Neither
- Both
>> Zinc goes from an uncharged atom to a 2+ ion, so it has lost two electrons.

## 3
**Oxidation numbers.** A bookkeeping system that tracks electrons. Rules: an uncombined element is 0; a simple ion has its charge; oxygen is usually −2; hydrogen is usually +1; the numbers add up to the charge of the whole particle.

**Rusting, step by step.** Iron atoms lose electrons:

$$\text{Fe} \rightarrow \text{Fe}^{2+} + 2\text{e}^-$$

Oxygen in water gains them:

$$\text{O}_2 + 2\text{H}_2\text{O} + 4\text{e}^- \rightarrow 4\text{OH}^-$$

Balance the electrons: multiply the first by 2, so four electrons leave iron and four reach oxygen. The iron(II) and hydroxide then combine, and further air oxidation gives the orange-brown hydrated iron(III) oxide we call rust.

**Daniell cell voltage.** Each half-reaction has a standard electrode potential $E^\circ$, measured in volts against a reference:

| Half-reaction | $E^\circ$ (V) |
|---|---|
| Cu²⁺ + 2e⁻ → Cu | +0.34 |
| Zn²⁺ + 2e⁻ → Zn | −0.76 |

The cell voltage is the more positive potential minus the less positive: $0.34 - (-0.76) = 1.10$ V. This matches the voltage Daniell measured.

**Energy.** The energy per mole of reaction is $\Delta G^\circ = -nFE^\circ$. For two electrons ($n = 2$) and the Faraday constant $F = 96{,}485$ C/mol:

$$\Delta G^\circ = -2 \times 96485 \times 1.10 \approx -212{,}000 \text{ J} = -212 \text{ kJ/mol}$$

That is the most electrical work you could get from one mole of zinc dissolving, and it is why zinc plus copper makes a working battery.

?? Which half-reaction is the better oxidising agent, Cu²⁺ → Cu (+0.34 V) or Zn²⁺ → Zn (−0.76 V)?
- Zn²⁺, because its potential is lower.
- *Cu²⁺, because it has the more positive potential and so grabs electrons more strongly.
- They are equal.
- Neither takes electrons.
>> A more positive standard potential means a stronger pull on electrons.

## 4
**Under the hood (specialist).**

**The Nernst equation** gives the voltage of a half-cell away from standard conditions:

$$E = E^\circ - \frac{RT}{nF}\ln Q$$

At 25 °C this is $E = E^\circ - \frac{0.0592}{n}\log_{10} Q$. A battery's voltage falls as products accumulate (Q grows), and a cell at equilibrium has $E = 0$: a flat battery. Linking this to [[equilibrium-chem]]: $E^\circ = \frac{RT}{nF}\ln K$.

**Why electrons move at all.** Electron transfer between molecules in solution is described by Marcus theory (R. A. Marcus, 1956; Nobel Prize in Chemistry 1992). The rate depends on the driving force and on a "reorganisation energy": how much the surrounding solvent and the molecules must rearrange. One striking prediction was an "inverted region", where making the reaction even more favourable makes it slower. This was confirmed experimentally in the 1980s.

**Batteries in numbers.**

| Type | Typical cell voltage | Notes |
|---|---|---|
| Zinc-carbon or alkaline | about 1.5 V | Single use |
| Lead-acid | about 2.0 V | Cars; heavy, cheap |
| Lithium-ion | about 3.6 to 3.7 V | Whittingham, Goodenough and Yoshino shared the 2019 Nobel Prize in Chemistry for it |

**Practical problems.** Corrosion is a redox process happening on a small electrochemical cell on the metal's own surface, with different spots acting as the two electrodes. Galvanising protects steel by giving it a zinc coat: zinc is oxidised first, as a "sacrificial" layer. Failure modes in batteries include unwanted side reactions that slowly form layers on electrodes and growth of metal "dendrites" that can short a cell.

**Where AI meets it.** Battery research needs new electrolytes and electrode materials, and the space is vast. Teams use [[materials-discovery|machine-learned screening]] with quantum-chemistry calculations ([[quantum-chemistry]]) to shortlist candidates. In 2023 and 2024 Microsoft and the Pacific Northwest National Laboratory reported using AI and cloud computing to narrow tens of millions of candidate materials to a few, and made and tested one as a solid electrolyte that uses less lithium. This was a screening demonstration, not a finished battery. The link between the AI methods and redox itself is indirect: the models learn energies, and the chemistry of electron transfer comes from the quantum calculations behind them.

?? According to the Nernst equation, what happens to a battery's voltage as products build up and Q grows?
- It rises.
- *It falls, reaching zero at equilibrium.
- It stays the same.
- It reverses straight away.
>> E equals E° minus a term that grows with Q, so the voltage declines toward zero at equilibrium.

## 5
**Open problems in chemistry.**

- **Better batteries.** Making cells with more energy per kilogram, faster charging, longer life and without scarce metals. The layer that forms on a lithium-ion cell's negative electrode (the solid-electrolyte interphase) controls life and safety, yet it is thin, disordered and hard to observe.
- **Biological electron transfer.** How electrons tunnel through proteins, over distances of nanometres, in photosynthesis and respiration, with high efficiency and control, is partly understood. Complex I of the respiratory chain is still being worked out in detail.
- **Corrosion prediction.** Forecasting how metals fail in complicated real environments, over decades, is still mostly empirical.

**Where it meets AI.**

- Microsoft and PNNL (announced 2024) described an AI-assisted search for a new solid-state electrolyte, going from a very large list of candidates to a tested material in months. The point still debated is how much of the saving came from the AI, and how well the lab sample matches the promise of the calculation.
- Machine-learned force fields, built on quantum calculations, are being used to simulate electrode interfaces and electrolytes for far longer times than direct quantum methods can reach ([[computational-chem]]).

Open: predicting battery ageing from first principles, and learned models that remain accurate in the messy, changing interfaces where redox reactions actually happen.

?? What did Marcus theory predict that was later confirmed?
- Electron transfer never needs the solvent.
- *An "inverted region" where a more favourable reaction can run more slowly.
- That batteries cannot be made.
- That oxidation can happen alone.
>> Marcus predicted that past a certain driving force, the rate falls again, and experiments in the 1980s found it.

@@ electrolysis
say: An electric current can force a compound to split into its elements, by pushing electrons into it at one electrode and pulling them out at the other.
mixup: Electrolysis is not just "using electricity to heat something". It needs the compound to be melted or dissolved so its ions can move, and what you get at each electrode depends on which ions are there and how easily each is changed.
real: In 1886 two young chemists, both born in 1863, Charles Martin Hall in Ohio and Paul Héroult in France, independently found how to make aluminium by passing a current through aluminium oxide dissolved in molten cryolite. Before then aluminium was so costly that it was treated as a precious metal. The Hall-Héroult process made it cheap, and it is still how almost all aluminium is made today, using large amounts of electricity.

## 1
Imagine two doors on opposite sides of a room full of people holding hands in pairs. Outside, a strong pump is pulling people out through one door and pushing them in through the other. The pairs are pulled apart, one person to each door.

**Electrolysis** is something like that for a compound. You melt it or dissolve it, so its charged parts (ions) can roam. You dip in two electrodes, and connect them to a battery or power supply. Positive ions drift to one electrode and negative ions to the other. When they arrive, they gain or lose electrons and turn into plain elements: a metal on one side, a gas on the other.

Electricity has pulled the compound apart. That is how we make aluminium from its ore, plate a thin layer of silver onto a spoon, or split water into hydrogen and oxygen.

?? Why must a compound be melted or dissolved for electrolysis?
- So it gets hot enough to burn.
- *So its ions can move to the electrodes.
- To remove the electrons.
- It does not need to be.
>> In a solid the ions are locked in place, so no current can carry them to the electrodes.

## 2
**Electrolysis** is the use of an electric current to drive a non-spontaneous [[redox]] reaction. The setup has:

- an **electrolyte**: the molten or dissolved compound, whose ions carry the current ([[ionic-compounds]]),
- two **electrodes** dipped in it,
- a **power supply** that pushes charge round the circuit ([[charge-current]]).

At the **cathode** (negative electrode) positive ions gain electrons: reduction. At the **anode** (positive electrode) negative ions lose electrons: oxidation. A memory aid: "RED CAT, AN OX": reduction at the cathode, oxidation at the anode.

**Where you meet it.**

- **Aluminium**: made by electrolysis of aluminium oxide dissolved in molten cryolite.
- **Purifying copper**: impure copper is the anode, pure copper grows on the cathode.
- **Electroplating**: coating objects with a thin layer of metal, such as chromium on a tap.
- **Splitting water** into hydrogen and oxygen, a route to hydrogen fuel.
- **Chlorine and sodium hydroxide** from salt water, a huge chemical industry.

**What it is not.** In a battery, a reaction runs by itself and gives out electricity. In electrolysis, you put electricity in to make a reaction run that would not run by itself. It is a battery working in reverse.

**How to think about it.** Some compounds sit in a deep energy valley: they will not break apart by themselves. A power supply lifts them out. The amount of substance you get is set by the amount of charge you pass, which makes electrolysis precise and measurable. This idea needs [[redox]] for the electron story and ions for the movement, and it explains why aluminium and hydrogen production use so much electricity.

?? What happens at the cathode during electrolysis?
- Negative ions lose electrons.
- *Positive ions gain electrons, so they are reduced.
- Nothing happens.
- Electrons are removed from the metal.
>> The cathode is the negative electrode, where electrons arrive and are taken up by positive ions.

## 3
**Faraday's law.** The mass produced is proportional to the charge passed:

$$m = \frac{Q}{nF}\, M$$

where $Q$ is charge in coulombs (current × time), $n$ is the number of electrons per ion, $F = 96{,}485$ C/mol is the Faraday constant, and $M$ is the molar mass. Faraday found this in the 1830s.

**Example 1: plating copper.** Run 2.0 A for 30 minutes through copper(II) sulphate. How much copper lands on the cathode?

1. $Q = 2.0 \times 1800 = 3600$ C.
2. Moles of electrons $= 3600/96485 = 0.0373$ mol.
3. Cu²⁺ needs two electrons per atom, so moles of copper $= 0.0187$ mol.
4. Mass $= 0.0187 \times 63.5 \approx 1.18$ g.

**Example 2: making aluminium.** Al³⁺ + 3e⁻ → Al. A big smelting cell carries about 100,000 A. In one hour:

1. $Q = 100{,}000 \times 3600 = 3.6 \times 10^8$ C.
2. Moles of electrons $= 3.6\times10^8 / 96485 \approx 3{,}730$ mol.
3. Moles of aluminium $= 3730/3 \approx 1{,}240$ mol.
4. Mass $= 1240 \times 27.0 \approx 33.6$ kg per hour, if every electron did its job.

Real cells reach about 90 to 95 per cent of that, because some current goes into side reactions.

**Which ion wins?** In salt solution the cathode could make sodium or hydrogen. Hydrogen is far easier to make from water, so you get hydrogen gas, not sodium metal. As a rule, the less reactive element is the one deposited. This is read from the electrode-potential table in [[redox]].

?? In Example 1, why is the number of moles of copper half the moles of electrons?
- Copper is half as heavy.
- *Each copper ion needs two electrons to become an atom.
- The current is halved.
- Half the copper dissolves back.
>> Cu²⁺ + 2e⁻ → Cu, so one atom needs two electrons.

## 4
**Under the hood (specialist).**

**Energy needed.** For splitting water, $\text{H}_2\text{O} \rightarrow \text{H}_2 + \tfrac12\text{O}_2$, the thermodynamic minimum voltage is 1.23 V at 25 °C. The "thermoneutral" voltage, where electricity alone supplies all the heat needed, is about 1.48 V. Real cells run at about 1.8 to 2.0 V, because of **overpotential**: extra voltage to drive the electrode reactions at a useful speed, and to overcome resistance. The extra is lost as heat. The relationship between current and overpotential at an electrode is described by the Butler-Volmer equation, and good [[catalysts|catalysts]] lower the overpotential.

**Energy in practice.** The ideal energy to make 1 kg of hydrogen is about 39 kWh (on the higher-heating-value basis). Practical electrolysers use roughly 50 to 55 kWh. Aluminium smelting uses about 13 to 15 kWh per kilogram of metal, which is why smelters sit near cheap electricity.

**Types of water electrolyser.**

| Type | Electrolyte | Notes |
|---|---|---|
| Alkaline | Potassium hydroxide solution | Mature, cheap metals |
| PEM | A solid acidic polymer membrane | Fast response to changing power, needs platinum-group metals |
| Solid oxide | Ceramic, 700 to 850 °C | Efficient if waste heat is available, less mature |

**Measuring performance.** Faradaic efficiency (share of charge that makes the wanted product), voltage efficiency, current density (amps per square centimetre of electrode), and durability over thousands of hours.

**Failure modes.** Electrodes degrade, catalysts dissolve, membranes dry out or are poisoned by impurities, and bubbles block surfaces. The wrong ions can plate out and ruin a product.

**Where AI meets it.** The speed of an electrolysis reaction is set by the electrode catalyst, and searching for better, cheaper ones is a materials-screening problem ([[materials-discovery]]). The Open Catalyst Project built datasets for this, including one for oxide materials relevant to water splitting (the OC22 work by Tran and colleagues, 2023). Learned models of atomic energies ([[gnn|graph networks]]) can screen candidate surfaces much faster than quantum calculations. The honest limit: a model can rank surfaces by how strongly they hold key intermediates, but it does not yet predict long-term stability in strong acid or at high voltage, which is often what decides whether a catalyst is useful.

?? Why do real water electrolysers run at 1.8 to 2.0 V when the thermodynamic minimum is 1.23 V?
- The water is impure.
- *Overpotentials and resistance require extra voltage, which is lost as heat.
- Hydrogen needs more voltage than oxygen.
- Higher voltage makes the water cleaner.
>> Driving the electrode reactions at a useful rate costs extra voltage beyond the thermodynamic minimum.

## 5
**Open problems in chemistry.**

- **Cheap green hydrogen.** Electrolysis powered by renewable electricity could give hydrogen without carbon dioxide, but cost, electrode lifetime and the use of scarce metals such as iridium (needed for PEM anodes) limit growth. Finding catalysts for the oxygen-producing electrode that are cheap and stable in acid is a long-standing goal.
- **Aluminium without carbon.** The Hall-Héroult cell uses carbon anodes that burn away and give off carbon dioxide. Inert anodes, which release oxygen instead, have been pursued for decades, and pilot cells have been run, but wide adoption is still ahead.
- **Making fuels and chemicals from carbon dioxide.** Electrochemical reduction of carbon dioxide can give products such as ethylene or ethanol, but getting one product, at high rates and for long periods, is hard.
- **Seeing the interface.** The thin region where electrode meets liquid sets everything, and it is hard to observe while working.

**Where it meets AI.**

- Chanussot and colleagues (2021) and Tran and colleagues (2023) built large calculated datasets of atoms on surfaces, so that learned models could screen electrocatalysts. The open question is whether results transfer from calculated energies to real, stable, working electrodes.
- Automated labs that choose their own next experiment (see [[bayes-opt]]) are being applied to electrode and electrolyte optimisation, though results so far are tuning of known materials more than new discoveries.

Open: stable, cheap oxygen-evolution catalysts for acid, and learned models that can predict durability, not just activity.

?? What is the main limit on learned screening of electrocatalysts so far?
- Models cannot read atomic coordinates.
- *Models predict binding strength better than they predict long-term stability under working conditions.
- Electrolysis does not involve catalysts.
- There is no data at all.
>> Ranking surfaces by activity is easier than predicting how they survive acid and voltage over time.

@@ enthalpy
say: The heat a reaction gives out or takes in depends only on where it starts and where it ends, so you can work it out by adding up other reactions.
mixup: Enthalpy change is not the same as "how fast" or "how likely" a reaction is. A reaction can give out lots of heat and still not happen without a push, and a reaction that takes in heat can still run by itself, because entropy also matters.
real: In 1840 Germain Hess, a Swiss-born chemist working in St Petersburg, published the result that the heat given out in a chemical change is the same whether it happens in one step or several. Chemists use it every day, because many heats of reaction cannot be measured directly. Burning carbon to carbon monoxide, for instance, always gives some carbon dioxide too, so its heat is found instead from the heats of two reactions that can be measured cleanly.

## 1
Imagine climbing from a village at the bottom of a valley to a hut high on a hill. You could go by the steep path, or by a long winding track with several stops. Either way you end up at the same hut, and you have gained exactly the same height. The height gained depends on where you started and finished, not on the route.

Heat in chemical reactions behaves the same way. When a reaction runs, it gives out or takes in a certain amount of heat. That amount depends only on what you start with and what you finish with. If you cannot measure the heat for a direct route, you can go by a different route, add up the heats along the way, and get the same answer.

This lets chemists find the heat of a reaction they never ran.

?? Why can heat changes be added up along different routes?
- Because heat is always zero.
- *Because the heat depends only on the starting and finishing substances, not on the route between them.
- Because every route has the same steps.
- Because chemists estimate it.
>> Like height gained on a hill, it depends only on start and end.

## 2
**Enthalpy** ($H$) is a measure of the heat content of a substance at constant pressure. The **enthalpy change** of a reaction, $\Delta H$, is the heat given out or taken in when the reaction runs at constant pressure, which is the usual case for anything open to the air.

- $\Delta H$ **negative**: heat is given out. The reaction is **exothermic** ([[exo-endo]]).
- $\Delta H$ **positive**: heat is taken in. The reaction is **endothermic**.

**Hess's law.** The total enthalpy change from reactants to products is the same whatever route is taken.

It holds because [[conservation-of-energy|energy is conserved]]. If two routes gave different heats, you could go round one way and back the other and make energy from nothing.

**Where you meet it.** Food labels (the energy in a food is its heat of burning, measured in kilojoules), fuel ratings, hand-warmers and cold packs, and the design of chemical plants, where cooling or heating needs are worked out from tables of known reactions.

**What it is not.**

- Not temperature: a reaction can give out a lot of heat without becoming very hot, if there is plenty of water to take it up.
- Not a prediction of whether a reaction will happen. That also depends on disorder ([[entropy-physics|entropy]]) and on speed ([[reaction-rates]]).

**How to think about it.** Enthalpy turns thermochemistry into bookkeeping. Every substance has a standard "enthalpy of formation": the heat of making it from its elements. With a table of these, you can work out the heat of any reaction by subtracting, never running it. This idea needs only energy conservation and the exo/endo idea, and it feeds into free energy ([[free-energy]]), which adds entropy to decide whether a reaction runs.

?? Hess's law holds because of which basic principle?
- Heat always flows from hot to cold.
- *Energy is conserved.
- Reactions are always reversible.
- Atoms never change.
>> If the route mattered, going round a loop could create or destroy energy.

## 3
**Example 1: a reaction you cannot run cleanly.** You want $\Delta H$ for $\text{C} + \tfrac12\text{O}_2 \rightarrow \text{CO}$. Burning carbon in limited air gives a mixture of CO and CO₂, so you cannot measure it directly. But two other reactions can be measured well:

- (a) $\text{C} + \text{O}_2 \rightarrow \text{CO}_2$, $\Delta H = -393.5$ kJ
- (b) $\text{CO} + \tfrac12\text{O}_2 \rightarrow \text{CO}_2$, $\Delta H = -283.0$ kJ

Turn (b) round, which flips the sign, then add:

- (a) $\text{C} + \text{O}_2 \rightarrow \text{CO}_2$, $-393.5$
- (b reversed) $\text{CO}_2 \rightarrow \text{CO} + \tfrac12\text{O}_2$, $+283.0$

Add: $\text{C} + \tfrac12\text{O}_2 \rightarrow \text{CO}$, with $\Delta H = -393.5 + 283.0 = -110.5$ kJ. The CO₂ and the extra half of O₂ cancel, and you are left with the reaction you wanted.

**Example 2: using formation enthalpies.**

$$\Delta H_\text{reaction} = \sum \Delta H_f(\text{products}) - \sum \Delta H_f(\text{reactants})$$

For burning methane, $\text{CH}_4 + 2\text{O}_2 \rightarrow \text{CO}_2 + 2\text{H}_2\text{O(l)}$. With $\Delta H_f$ in kJ/mol: CH₄ = −74.8, CO₂ = −393.5, H₂O(l) = −285.8, and O₂ = 0 (an element in its normal form).

$$\Delta H = [-393.5 + 2(-285.8)] - [-74.8 + 0] = -965.1 + 74.8 = -890.3 \text{ kJ}$$

One mole of methane, 16 g, gives out about 890 kJ. Per gram that is about 56 kJ, more than a food such as sugar (about 17 kJ per gram).

**Measuring.** In a school calorimeter, burn a known mass of fuel under a beaker of water and measure the temperature rise: heat = mass of water × 4.18 J/(g K) × temperature change. Some heat escapes, so the result is lower than the table value.

?? In Example 1, why must reaction (b) be reversed?
- To make the answer negative.
- *So that the CO₂ cancels, leaving carbon going to carbon monoxide.
- Because it is endothermic.
- Reversing is not needed.
>> CO has to be on the product side and CO₂ cancelled, so (b) is written backwards and its sign flips.

## 4
**Under the hood (specialist).**

**Definitions.** Enthalpy is $H = U + pV$, where $U$ is internal energy. At constant pressure, the heat exchanged equals $\Delta H$. At constant volume, it equals $\Delta U$. For reactions involving gases, $\Delta H = \Delta U + \Delta n_\text{gas} RT$, a correction of a few kJ per mole.

**State function.** Hess's law is the statement that $H$ is a state function: its change is a property of the end points, so a closed loop gives zero. The same idea holds for free energy and entropy, but not for heat or work separately.

**Temperature dependence.** Kirchhoff's law: $\Delta H(T_2) = \Delta H(T_1) + \int_{T_1}^{T_2} \Delta C_p \, dT$, where $C_p$ is heat capacity. Tables give values at 298 K, so for a furnace at 1,500 K you integrate.

**Estimating without tables.** **Bond enthalpies** give a rough answer: energy to break bonds in reactants minus energy released forming bonds in products. They are averages, so errors of tens of kJ per mole are common. **Group additivity** methods (Benson) do better for organic compounds, and quantum calculations can reach about 1 kcal/mol (4.2 kJ/mol), often called "chemical accuracy", with careful methods ([[quantum-chemistry]]).

**Data sources and practice.** Standard enthalpies of formation come from calorimetry and are collected in databases such as the NIST Chemistry WebBook. The Active Thermochemical Tables (Ruscic and colleagues) combine many measurements and calculations into a network and adjust them together so they stay consistent. A chemist checking a table should look at the **state** (liquid or gas water changes ΔH by 44 kJ per mole) and the **conditions**.

**Where AI meets it.** Formation energies are the quantity that decides whether a new material is stable. The Materials Project (Jain and colleagues, 2013) tabulates calculated formation energies for a large number of crystals, and learned models trained on such tables can predict them for new compositions in seconds ([[materials-discovery]], [[gnn|graph networks]]). DeepMind's GNoME (Merchant and colleagues, 2023) used this approach to propose about 2.2 million crystal structures predicted to be stable, a figure that comes with caveats: the predictions are calculated, not measured, and later analysis argued that some were not truly new or useful. The link to Hess's law itself is only that the same energy bookkeeping, "formation energy relative to the competing compounds", is what the models predict.

?? Which statement is correct about ΔH and ΔU?
- They are always identical.
- *At constant pressure the heat is ΔH; at constant volume it is ΔU; they differ when the number of gas moles changes.
- ΔH is only for solids.
- ΔU is heat at constant pressure.
>> ΔH = ΔU + Δn·RT, so the two differ by a small term when gases are made or used.

## 5
**Open problems in chemistry.**

- **Chemical accuracy at scale.** Getting reaction enthalpies within about 4 kJ/mol for large molecules and for solids is still expensive with quantum methods. The cheaper methods (density functional theory) vary in error across different kinds of chemistry.
- **Reliable thermochemical data.** Many compounds, especially unusual ones, have no good measured value or have values that disagree. Ruscic's network approach has shown that fixing one value can ripple through the others.
- **Enthalpy is not the whole story.** Deciding whether a reaction will go needs free energy, which depends on entropy, and entropy is harder to calculate for floppy molecules and solutions ([[free-energy]]).

**Where it meets AI.**

- Merchant and colleagues (2023) trained graph networks on formation energies and used them to pick candidates for further calculation, listing millions of structures as predicted stable. Critics, such as Cheetham and Seshadri (2024), pointed out that many of the listed compounds were unlikely to be useful or novel to chemists, and that "stable by calculation" is not the same as "can be made". Both views are still part of the debate.
- Learned models that correct cheap quantum calculations towards high accuracy are active. A limit is that they can fail in the very cases that matter most: unusual bonding, radicals or transition metals, where training data are scarce.

Open: models of energy that carry honest error bars, and databases in which calculated and measured values are consistent.

?? Why is "stable by calculation" not the same as "can be made"?
- Because calculations are always wrong.
- *Because making a compound also depends on speed, competing products and conditions, not only on energy.
- Because stable compounds do not exist.
- Because enthalpy cannot be calculated.
>> A compound can be favoured on paper but be unreachable in the lab, or beaten by another product.

@@ kinetics-maths
say: A rate equation shows how the speed of a reaction depends on the amounts of the substances reacting, and the powers in it must be found by experiment.
mixup: The powers in a rate equation are not just the numbers in front of the substances in the balanced equation. They have to be measured, because the real reaction may go through several steps and only the slowest one sets the speed.
real: In 1850 the German chemist Ludwig Wilhelmy followed how sugar (sucrose) breaks down in acid, by measuring how much it rotated polarised light as time went on. He found that the rate at any moment was proportional to the amount of sugar still left, and wrote it as a differential equation. It is generally counted as the first quantitative rate law in chemistry. Today the same mathematics is used to model how long a medicine stays in the body.

## 1
Think of a queue at a ticket office. The more people waiting, the faster tickets are being sold, because the clerks are busy. As the queue shrinks, the rate of sales drops, because there are fewer people left to serve.

Many reactions work like that. The speed depends on how much of the ingredients there is. Lots of reactant, quick reaction. As it gets used up, the reaction slows down.

A **rate equation** (or rate law) says exactly how. It might say that doubling the amount of one chemical doubles the speed, or that doubling the amount of another makes the speed four times bigger, or has no effect at all. Experiments tell you which. Once you know the rule, you can predict how fast the reaction goes for any amounts, and how long it will take.

?? What does a rate equation tell you?
- The colour of the product.
- *How the speed of a reaction depends on the amounts of the reacting substances.
- How much heat is given out.
- The cost of the chemicals.
>> It links the speed to the concentrations, so speeds can be predicted.

## 2
The **rate** of a reaction is how fast the concentration of a reactant falls (or a product rises) with time, in mol/L per second. A **rate equation** has the form

$$\text{rate} = k\,[\text{A}]^m[\text{B}]^n$$

- $[\text{A}]$ and $[\text{B}]$ are concentrations.
- $m$ and $n$ are the **orders** with respect to A and B. They are usually 0, 1 or 2, and found by experiment.
- $k$ is the **rate constant**, which depends on temperature and on [[catalysts|catalysts]].
- The **overall order** is $m + n$.

**What the orders mean.**

- **Zero order**: changing the concentration makes no difference to the rate.
- **First order**: double the concentration, double the rate.
- **Second order**: double the concentration, quadruple the rate.

**Where you meet it.** Drug makers use rate equations to work out how long a medicine lasts and when to give a dose. Engineers use them to size chemical reactors ([[reaction-rates]]). Environmental scientists use them for how fast a pollutant breaks down, and archaeologists for radioactive decay, which is first order.

**What it is not.** The orders are not read from the balanced equation. In $2\text{N}_2\text{O}_5 \rightarrow 4\text{NO}_2 + \text{O}_2$ there is a 2 in front of N₂O₅, yet the reaction is first order in N₂O₅. Orders often differ from the balancing numbers because the reaction happens in a sequence of small steps.

**How to think about it.** The rate is a rate of change, so a rate equation is a [[differential-equations|differential equation]]: it says how fast a quantity changes in terms of the quantity itself. The same pattern, "how fast it changes depends on how much there is", appears in cooling, population growth and the spread of a drug through the body. Solving the equation gives the amount at any time.

?? A reaction is second order in A. If you triple the concentration of A, what happens to the rate?
- It triples.
- *It goes up nine times.
- It goes up six times.
- It does not change.
>> Rate is proportional to [A] squared, so 3² = 9.

## 3
**Finding the orders: initial rates.** Run the reaction several times with different starting amounts, and measure how fast it starts. Imagine $\text{A} + \text{B} \rightarrow$ products:

| Experiment | [A] (mol/L) | [B] (mol/L) | Initial rate (mol/L/s) |
|---|---|---|---|
| 1 | 0.10 | 0.10 | $2.0\times10^{-4}$ |
| 2 | 0.20 | 0.10 | $8.0\times10^{-4}$ |
| 3 | 0.10 | 0.20 | $4.0\times10^{-4}$ |

**Order in A:** compare 1 and 2. [A] doubles with [B] fixed, and the rate goes up 4 times, so it is second order in A ($2^2 = 4$).

**Order in B:** compare 1 and 3. [B] doubles and the rate doubles, so first order in B.

**Rate equation:** rate $= k[\text{A}]^2[\text{B}]$.

**Rate constant:** from experiment 1, $k = \dfrac{2.0\times10^{-4}}{(0.10)^2(0.10)} = \dfrac{2.0\times10^{-4}}{1.0\times10^{-3}} = 0.20$ L²/(mol² s). The units follow from the equation.

**First-order decay.** For rate $= k[\text{A}]$, solving the differential equation gives

$$[\text{A}] = [\text{A}]_0\,e^{-kt}, \qquad t_{1/2} = \frac{\ln 2}{k}$$

The half-life does not depend on how much you start with. A drug that is cleared with $k = 0.10$ per hour has a half-life of $0.693/0.10 \approx 6.9$ hours. After 13.9 hours (two half-lives), a quarter is left.

**Zero order example.** The body clears alcohol at a roughly constant rate, whatever the amount, because the liver enzyme is saturated. That is why the level falls in a straight line, not a curve.

?? In the table, why is the reaction first order in B?
- Because B is the smaller number.
- *Doubling [B] with [A] fixed doubles the rate.
- Because the balanced equation has one B.
- Because the rate is constant.
>> Experiments 1 and 3 differ only in [B], and the rate doubles.

## 4
**Under the hood (specialist).**

**Integrated forms.**

| Order | Rate law | Straight-line plot | Half-life |
|---|---|---|---|
| 0 | $-d[A]/dt = k$ | $[A]$ vs $t$ | $[A]_0/2k$ |
| 1 | $-d[A]/dt = k[A]$ | $\ln[A]$ vs $t$ | $\ln2/k$ |
| 2 | $-d[A]/dt = k[A]^2$ | $1/[A]$ vs $t$ | $1/(k[A]_0)$ |

The plot that comes out straight tells you the order.

**Temperature.** The Arrhenius equation $k = Ae^{-E_a/RT}$ gives a straight line for $\ln k$ against $1/T$, with slope $-E_a/R$. As a rule of thumb, near room temperature many reactions go two to three times faster for a 10 °C rise.

**Mechanisms.** A rate law is evidence for a mechanism, not a proof. Common tools: the **rate-determining step** (the slowest step sets the speed), and the **steady-state approximation** (a short-lived intermediate is made and used at equal rates, so its concentration stays small and roughly constant). Enzyme kinetics is a famous example: Michaelis-Menten gives rate $= V_\text{max}[S]/(K_m+[S])$, which is first order at low $[S]$ and zero order at high $[S]$.

**Pharmacokinetics.** Drug amounts in the body are often modelled with compartments, each with first-order flow in and out. For a dose $D$ given into a compartment of volume $V$ with clearance rate $k$, the level is $C(t) = (D/V)e^{-kt}$. Repeated doses add up, and the level settles to a steady range when the amount cleared per dose interval equals the dose.

**Practical problems.** Stiff systems (fast and slow steps together) need special solvers. Fitting several rate constants at once can give many equally good answers. Initial rates avoid back-reactions, but run only the start of the reaction.

```python
import numpy as np
from scipy.integrate import solve_ivp
k = 0.10                                   # per hour
sol = solve_ivp(lambda t, c: -k * c, [0, 24], [100.0], t_eval=np.arange(0, 25, 6))
print(sol.y[0])                            # about 100, 54.9, 30.1, 16.5, 9.1
```

**Where AI meets it.** Given measurements of concentrations over time, the task "find the equation" is a learning problem. Neural networks can be built to carry an ordinary differential equation inside them, with the rate as the learned function (Chen and colleagues, 2018, "neural ODEs"), and sparse-regression methods search for the simplest equation that fits data (Brunton, Proctor and Kutz, 2016, SINDy). Both can in principle be applied to reaction networks. Learned rates fit well within the conditions of the data and may not extrapolate, and unlike a fitted rate law they give no guarantee of conserving mass unless that is built in ([[differential-equations]], [[regression]], [[overfitting]]).

?? A first-order drug has a half-life of 6.9 hours. About how much remains after 13.8 hours?
- Half
- *A quarter
- An eighth
- None
>> Two half-lives pass, so the amount halves twice.

## 5
**Open problems in chemistry.**

- **Complex mechanisms.** Combustion and atmospheric chemistry involve thousands of reactions among hundreds of species, and many rate constants are known only roughly. Working out which steps control the outcome is a major task.
- **Rates from first principles.** Predicting a rate constant without any experiment needs the energy barrier within a fraction of a kJ/mol, since the barrier sits in the exponent ([[catalysts]] shows how sensitive). Even small errors in the barrier give rates off by large factors.
- **Reactions in cells.** In crowded cells, with few molecules per cell, the smooth rate-equation picture breaks down, and random fluctuations matter. Stochastic simulation (Gillespie, 1977) handles this, but the full cell is out of reach.

**Where it meets AI.**

- Brunton, Proctor and Kutz (2016) showed that from time-series data alone, sparse regression could recover the true equations for several dynamical systems, including the chaotic Lorenz system and the flow behind an obstacle, when the right candidate terms were offered. The difficulty is that noisy, sparse data and unmeasured species make the answer ambiguous.
- Ji and Deng (2021) proposed "chemical reaction neural networks" that build the structure of mass-action kinetics into a learned model, so that the result stays physically sensible. The general lesson, that models which respect conservation laws extrapolate better, is widely held but not yet matched by a theory that says by how much.

Open: reliable methods to discover mechanisms, not just fit curves, from limited measurements.

?? Why does predicting a rate constant from first principles need very accurate barrier energies?
- Because rate constants are not exponential.
- *Because the barrier sits in an exponent, so a small energy error becomes a big error in the rate.
- Because barriers are always zero.
- Because rate constants are measured in kJ.
>> A 5.7 kJ/mol error changes a rate at room temperature by about ten times.

@@ fuels-combustion
say: Burning a fuel joins it to oxygen and releases energy, plus gases such as carbon dioxide and water vapour.
mixup: Burning does not destroy matter and the energy is not "made" by the flame. The atoms are rearranged into carbon dioxide and water, which weigh more together than the fuel alone because they include the oxygen from the air. The energy was stored in the fuel's bonds, and ultimately came from sunlight.
real: In the 1770s Antoine Lavoisier heated metals such as tin and lead in sealed glass vessels and weighed everything before and after. The metal gained weight, and the air in the vessel lost the same amount, which showed that burning is a combination with part of the air (he named it oxygen) rather than the release of a substance called phlogiston, as most chemists then believed. The experiments laid the ground for the modern idea that matter is conserved in chemical changes.

## 1
Think of a wood fire. The log goes in heavy and comes out as a small pile of ash. Where did the rest go? Into the air, as invisible gases, together with warmth and light. The log did not vanish: it joined with oxygen from the air and drifted away as carbon dioxide and water vapour.

The warmth is the clue about energy. The log was like a wound-up spring, storing energy that a tree once collected from sunlight. Burning lets the spring go.

**Burning** (combustion) is a fuel joining with oxygen and giving out energy. Petrol in a car, gas in a cooker and coal in a power station all do the same thing. They are the reason that most of the world's electricity, transport and heating still depend on burning something.

?? When a log burns and most of it seems to disappear, where has the matter gone?
- It has been destroyed.
- *It has joined with oxygen and gone into the air as gases such as carbon dioxide and water vapour.
- It has turned into ash only.
- It has turned into energy.
>> Matter is rearranged, not destroyed, and the gases escape into the air.

## 2
**Combustion** is a fast reaction of a fuel with oxygen that gives out heat and usually light. For a fuel containing carbon and hydrogen, with plenty of oxygen, the products are carbon dioxide and water:

$$\text{CH}_4 + 2\text{O}_2 \rightarrow \text{CO}_2 + 2\text{H}_2\text{O}$$

This is a balanced equation ([[chem-equations]]), and the reaction is strongly exothermic ([[exo-endo]]).

**Where the energy comes from.** Breaking bonds in the fuel and oxygen takes energy. Making bonds in carbon dioxide and water gives out more. The difference is released as heat. The new bonds, especially the strong C=O bonds in carbon dioxide and the O–H bonds in water, hold the atoms more tightly than the old ones, so the leftover energy comes out.

**If there is not enough oxygen.** Burning is incomplete: carbon monoxide (a poisonous gas), and soot (carbon) form as well. A yellow, smoky flame is a sign of this, a blue flame means more complete burning.

**Why it matters.**

- Burning fuels gives most of the world's electricity, transport and heating.
- It puts carbon dioxide into the air that was stored underground for millions of years, which is why combustion links so closely to the climate ([[carbon-cycle]], [[climate-change]]).
- Fossil fuels are used up as they burn ([[earth-resources]]).
- Burning in air at high temperatures also makes nitrogen oxides, and poor burning makes soot, both harmful to health.

**What it is not.** Not all oxidation is burning: rust and respiration are slow oxidation, with no flame. Burning is the fast version.

**How to think about it.** Think of combustion as "controlled falling": atoms drop from high-energy bonds to low-energy bonds, and the energy has to go somewhere. Everything else, such as flames, engines and carbon dioxide, follows from that.

?? What is the main sign of incomplete combustion?
- A very hot flame.
- *Carbon monoxide and soot are produced, often with a smoky yellow flame.
- No gases are produced.
- The fuel gets heavier.
>> Without enough oxygen, carbon does not reach carbon dioxide and some ends up as CO or soot.

## 3
**Counting the carbon dioxide.** Take petrol, represented by octane:

$$2\,\text{C}_8\text{H}_{18} + 25\,\text{O}_2 \rightarrow 16\,\text{CO}_2 + 18\,\text{H}_2\text{O}$$

Or per mole of octane: $\text{C}_8\text{H}_{18} + 12.5\,\text{O}_2 \rightarrow 8\,\text{CO}_2 + 9\,\text{H}_2\text{O}$.

1. Molar mass of octane: $8\times12 + 18\times1 = 114$ g/mol.
2. Molar mass of CO₂: $12 + 32 = 44$ g/mol.
3. One mole of octane (114 g) makes 8 moles of CO₂: $8\times44 = 352$ g.
4. So each kilogram of petrol makes $352/114 \approx 3.1$ kg of carbon dioxide.

The extra weight comes from the oxygen taken from the air: 1 kg of fuel leaves the exhaust as about 3.1 kg of CO₂, plus water.

**The energy.** Burning one mole of octane gives out about 5,470 kJ. Per kilogram: $5470/0.114 \approx 48{,}000$ kJ, so about 48 MJ/kg. Compare:

| Fuel | Energy per kg (MJ) | CO₂ per MJ (g) |
|---|---|---|
| Hydrogen | about 142 | 0 at the point of use |
| Methane | about 56 | about 49 |
| Petrol (octane) | about 48 | about 64 |
| Dry wood | about 16 | about 110 (but from recent plants) |

Methane gives less CO₂ per unit of energy than petrol, because more of its energy comes from burning hydrogen, which makes water not CO₂.

**Air is not pure oxygen.** About 21 per cent of air is oxygen, so burning 1 mol of octane needs $12.5/0.21 \approx 60$ mol of air. Most of the air is nitrogen, which just gets hot and carried away.

?? In the worked example, why does 1 kg of petrol produce about 3.1 kg of carbon dioxide?
- Matter is created in the flame.
- *The carbon dioxide includes oxygen atoms taken from the air.
- The petrol is denser than CO₂.
- The water adds the extra mass.
>> Each carbon atom picks up two oxygen atoms, so the product weighs more than the fuel alone.

## 4
**Under the hood (specialist).**

**Heating values.** The **higher heating value** counts the heat recovered when the water vapour condenses; the **lower heating value** does not. For hydrogen, 142 MJ/kg (higher) and 120 MJ/kg (lower). Engines and turbines let the steam go, so the lower value is the realistic one.

**Mixtures.** The **equivalence ratio** $\phi$ is the actual fuel-to-air ratio divided by the ratio for exact, complete burning. $\phi < 1$ is "lean" (extra air), $\phi > 1$ is "rich". Petrol engines run near $\phi = 1$, so a three-way catalytic converter can remove carbon monoxide, hydrocarbons and nitrogen oxides together ([[catalysts]]). Diesel engines run lean.

**Flames.** A premixed flame (fuel and air mixed first) moves through the gas at a "burning velocity" of about 0.4 m/s for methane in air. A diffusion flame, like a candle, burns where fuel and air meet. Real engines and furnaces are turbulent, and the flame is wrinkled and stretched.

**Pollutants.**

- **Nitrogen oxides**: at above about 1,800 K nitrogen and oxygen from air react (the Zeldovich mechanism), so lowering the flame temperature cuts NOₓ.
- **Soot**: made in fuel-rich zones from rings of carbon that stack up.
- **Carbon monoxide and unburnt fuel**: from cold walls and lack of mixing.

**Efficiency.** Burning to make work is limited by the heat-engine limit: a car engine converts roughly a third of the fuel's energy into motion, a large combined-cycle gas power plant reaches about 60 per cent.

**Chemistry models.** Real combustion is a network of many radical chain reactions. The GRI-Mech 3.0 model for natural gas has 53 species and 325 reactions, and detailed models for petrol contain thousands of species. Solving them in a 3D simulation of an engine is expensive, because the reactions have wildly different speeds (a "stiff" system).

**Where AI meets it.** Learned surrogate models can replace the stiff chemistry solver in flow simulations, speeding them up by large factors while staying close to the full model. The risk is that such a model is accurate only in the range of conditions it was trained on, and a flame near extinction or ignition lies at the edge of that range ([[numerical-methods]], [[regression]]). AI is also used to search for improved reaction mechanisms and fuels. These are practical engineering tools, not a deep link to the physics of burning.

?? Why does a petrol engine run near an equivalence ratio of 1?
- Because lean mixtures explode.
- *So that a three-way catalytic converter can clean up carbon monoxide, hydrocarbons and nitrogen oxides together.
- To make the flame yellow.
- Because it uses the least fuel.
>> Near exact balance of fuel and air, the exhaust has the right mix for all three pollutants to be removed by one catalyst.

## 5
**Open problems in chemistry and engineering.**

- **Soot.** How the first soot particles form from small molecules in a flame is still not fully understood, and soot harms health and warms the climate.
- **Turbulence and chemistry together.** In engines and gas turbines, fast chemistry and turbulent mixing interact, and getting both right in one model is difficult.
- **New fuels.** Ammonia and hydrogen burn without carbon dioxide, but ammonia burns slowly and makes nitrogen oxides, and hydrogen flames travel fast and flash back. Sustainable aviation fuels need to meet strict safety limits.
- **Carbon.** Even with cleaner burning, how fast the carbon dioxide from fuel use builds up in the air, the ocean and the land is tracked each year in the Global Carbon Budget reports (Friedlingstein and colleagues, published annually). Carbon capture to remove it at the chimney has been shown on a small scale, with its cost and storage still open questions.

**Where it meets AI.**

- Learned replacements for combustion chemistry solvers have been shown to speed up simulations of flames by large factors in research, but they have not yet become routine in industrial design, mainly because of worries about reliability outside the training range.
- AI is also used to schedule power plants and forecast demand, which change how much fuel is burned, a very different link from the chemistry of the flame ([[climate-change]]).

Open: first-principles models of soot, and combustion simulators that are fast, accurate and know when they are out of their depth.

?? What is the "stiffness" problem in combustion chemistry?
- Fuels are hard to light.
- *Reactions run at very different speeds, which makes the equations hard and slow to solve.
- Flames are too cold.
- Engines have stiff springs.
>> Some steps take microseconds and others seconds, so a solver must take tiny steps to stay accurate.

@@ computational-chem
say: Computers can follow atoms and electrons, using physics equations stepped forward in tiny pieces, to predict how molecules move and react.
mixup: A simulation is not an experiment and it is not exact. It is only as good as the physics model behind it: a cheap model can run for a long time and be wrong, and an accurate one can be right but only for a handful of atoms.
real: The 2013 Nobel Prize in Chemistry went to Martin Karplus, Michael Levitt and Arieh Warshel for "multiscale" computer models of chemistry. Their idea was to treat the busy centre of a reaction, such as the active site of an enzyme, with accurate quantum physics, and the rest of the molecule with cheap classical rules like balls and springs. It made it possible to simulate large biological molecules for the first time.

## 1
Think of an animated film of a ball on a spring. To make it, you do not need the ball. You only need the rules: how hard the spring pulls at each stretch, and how that pull changes the ball's speed. You work out where the ball is a tiny moment later, then repeat, thousands of times, and the film plays itself.

**Computational chemistry** does this for atoms. A computer is given the rules for how atoms pull and push each other, and it moves them forward in tiny steps, about a millionth of a billionth of a second at a time. The film that comes out shows a protein wiggling, water molecules flowing, or two molecules meeting and reacting.

For some questions, you can learn what would happen without ever opening a bottle.

?? How does a computer simulation of molecules produce a "film" of atoms moving?
- It records a real microscope video.
- *It works out the forces on each atom, moves the atoms a tiny step, and repeats thousands of times.
- It looks up the answer in a book.
- It guesses randomly.
>> Forces tell you how each atom will move over a very short time, and repeating the step builds the whole motion.

## 2
**Computational chemistry** uses computers to predict the structure, energy, motion and reactions of molecules from physical laws. There are two broad families.

- **Quantum methods** treat the electrons directly, using the equations of quantum mechanics ([[quantum-chemistry]]). They can describe bonds breaking and forming ([[chemical-bonds]]), but the cost climbs steeply with the number of electrons, so they handle tens to hundreds of atoms.
- **Classical methods** (molecular mechanics, or "force fields") ignore electrons and treat atoms as balls joined by springs, with extra terms for charges and weak attractions ([[intermolecular]]). They are far cheaper, so they can follow millions of atoms, but they cannot normally describe a reaction.

**Molecular dynamics** is the step-by-step "film": calculate the force on every atom, update positions and velocities, repeat. It needs [[numerical-methods]] to step the equations of motion forward in small pieces.

**Where you meet it.** Drug and battery companies screen huge numbers of molecules on computers first, so that only the best go to the lab. Learned models now speed up some of these calculations ([[materials-discovery]]).

**What it is not.** Not a replacement for experiments. Results must be checked, and simulation answers questions "if the model is right".

**How to think about it.** There is always a trade between accuracy, size and time. More accurate means fewer atoms and shorter films. Every method is a way of choosing which of the three to give up. The best simulations mix them: accurate where the chemistry happens, cheap elsewhere, which is exactly the Nobel-winning multiscale idea.

?? Why can classical force fields simulate millions of atoms but not usually reactions?
- They use more electrons.
- *They treat atoms as balls and springs, so they are cheap, but they cannot describe bonds breaking and forming.
- They are slower than quantum methods.
- They only work for water.
>> Without electrons in the model, the bonds are fixed, which makes it fast but limits what it can show.

## 3
**One step of molecular dynamics, by hand.** Take a single "bond" as a spring: mass $m = 1$, spring constant $k = 1$, so force $F = -kx$. Start stretched at $x = 1$, at rest ($v = 0$). Use a time step $\Delta t = 0.1$. The **velocity Verlet** method, a common choice, works in four moves:

1. Acceleration now: $a = F/m = -1$.
2. New position: $x' = x + v\Delta t + \tfrac12 a \Delta t^2 = 1 + 0 - 0.005 = 0.995$.
3. Acceleration at the new position: $a' = -0.995$.
4. New velocity: $v' = v + \tfrac12(a + a')\Delta t = \tfrac12(-1.995)(0.1) = -0.09975$.

**Check the energy.** Energy $= \tfrac12 mv^2 + \tfrac12 kx^2$. Before: $0 + 0.5 = 0.5$. After: $\tfrac12(0.09975)^2 + \tfrac12(0.995)^2 = 0.004975 + 0.495013 = 0.499988$. It is nearly unchanged, which is the sign of a good method. A cruder one would drift up or down.

**The size of the step.** A real C–H bond vibrates about every 11 femtoseconds (about $10^{-14}$ s). To follow it you need steps of about 1 femtosecond. A protein simulated for one microsecond needs a billion steps.

**A taste of a force field.** Two argon atoms attract weakly and repel strongly when too close, which the Lennard-Jones potential captures:

$$V(r) = 4\varepsilon\left[\left(\frac{\sigma}{r}\right)^{12} - \left(\frac{\sigma}{r}\right)^{6}\right]$$

The lowest energy is at $r = 2^{1/6}\sigma \approx 1.12\sigma$, where $V = -\varepsilon$. Too close and the first term (repulsion) shoots up; too far and the second (attraction) fades.

?? In the worked step, why is it a good sign that the energy hardly changes?
- Energy should always be zero.
- *In a real, isolated system energy is conserved, so a good method keeps it nearly constant.
- Because the spring is broken.
- Because the velocity did not change.
>> Energy conservation is a check that the integrator is stable and accurate.

## 4
**Under the hood (specialist).**

**Quantum methods, from cheap to costly.**

| Method | Typical size | Cost grows roughly as | Notes |
|---|---|---|---|
| Density functional theory (DFT) | hundreds of atoms | $N^3$ | The workhorse; accuracy depends on the chosen "functional" |
| Møller-Plesset (MP2) | tens of atoms | $N^5$ | Better for weak attractions |
| Coupled cluster, CCSD(T) | about ten to twenty atoms | $N^7$ | The "gold standard" for small molecules |

DFT (Hohenberg and Kohn, 1964; Kohn and Sham, 1965) replaces the many-electron wave function with the electron density. It is exact in principle, but the key ingredient, the exchange-correlation functional, has to be approximated.

**Classical molecular dynamics** uses force fields such as AMBER, CHARMM and OPLS. Typical settings: 1 to 2 fs time step (with bonds to hydrogen constrained), a thermostat to hold temperature, periodic boundaries so a small box mimics bulk, and a long-range electrostatic method (particle-mesh Ewald). Special hardware, such as the Anton machines from D. E. Shaw Research, has run proteins for milliseconds.

**Sampling.** A long simulation may still never cross a high barrier. **Enhanced sampling** (metadynamics, umbrella sampling, replica exchange) pushes the system over barriers and corrects for the push, giving free energies ([[free-energy]], [[energy-landscapes]]).

**Failure modes.** A time step that is too large (blow-ups), a force field used outside its design range (for instance, wrong ion behaviour), too-short runs that look converged but are not, and system set-up errors.

**Where AI meets it.** This is one of the clearest, deepest links. A **machine-learned potential** is a model trained on quantum calculations, which then predicts energies and forces at a tiny fraction of the cost, close to DFT quality. The idea began with Behler and Parrinello (2007), who used a neural network for each atom's energy. Today graph networks ([[gnn]]) that respect rotation and symmetry, such as MACE (Batatia and colleagues, 2022), and "universal" models trained across much of the periodic table, such as M3GNet (Chen and Ong, 2022), do this for many elements. AlphaFold ([[protein-folding]], [[protein-structure]]) is a different link: it predicts shapes directly, without simulating the motion at all. Limits: the learned model is accurate only near the kind of structures it was trained on, long-range forces are hard, and a model that fits energies well can still give poor dynamics ([[regression]], [[overfitting]]).

?? What does a machine-learned potential do?
- Replaces the need for any quantum calculations ever.
- *Learns energies and forces from quantum calculations, then predicts them much faster for new structures.
- Measures molecules in the lab.
- Predicts only the colour of molecules.
>> It is trained on expensive reference calculations and used as a fast stand-in.

## 5
**Open problems in chemistry.**

- **Accuracy of DFT.** No single functional is good for everything. Strongly correlated electrons, transition-metal chemistry, and weak long-range forces remain troublesome.
- **Timescales.** Many important events (protein folding, crystal growth, drug unbinding) take longer than simulation can reach, so the rare events must be reached by clever methods.
- **Reactions in solution and at surfaces.** Putting accurate quantum chemistry and large, disordered surroundings together is still hard.
- **Quantum computers.** They may one day solve quantum chemistry more efficiently than classical computers can ([[quantum-simulation]]); exactly which useful problems they will help with is still debated.

**Where it meets AI.**

- Pfau and colleagues (2020) introduced FermiNet, a neural network that represents the many-electron wave function directly and obeys the required antisymmetry. It reached high accuracy on small molecules. Scaling the approach to large molecules at reasonable cost is still open.
- Batatia and colleagues (2022) and others showed that models built in a way that respects rotations and reflections of 3D space learn atomic forces with far less data than generic networks. The question of how far "universal" models can be trusted on chemistry unlike their training data is unsettled.
- Benchmarks of learned potentials often test energies on held-out structures, while what matters is whether the simulation's behaviour, such as melting point or diffusion rate, is right.

Open: reliable error estimates for learned potentials, and including long-range charge effects and excited states.

?? Why does the cost of DFT matter in choosing the size of system to study?
- Because the cost does not depend on size.
- *Because cost grows quickly (roughly with the cube of the number of electrons or basis functions), limiting systems to hundreds of atoms.
- Because DFT only works for water.
- Because it needs no computers.
>> Steeply rising cost is why learned potentials that reproduce DFT cheaply are so attractive.

@@ materials-science
say: How hard, flexible, light or conductive a material is follows from how its atoms are arranged and bonded.
mixup: Strong and hard are not the same, and neither is the same as tough. Glass is hard but brittle; steel is strong and tough; rubber is soft but can stretch a great deal. Each word names a different property.
real: During the Second World War, the United States built thousands of welded "Liberty ship" cargo vessels at great speed. Some of them cracked right across the hull in cold weather, and a few broke in two. Investigators found that the steel became brittle at low temperature and that sharp corners in the design started the cracks. The failures led to better steels and to designs without sharp corners, and gave engineers a lasting lesson in how structure and temperature set whether a metal bends or snaps.

## 1
Think about three things you know: a steel spoon, a glass jar and a rubber band.

The steel spoon bends a little when you push hard, but does not snap. The glass jar does not bend at all, and then shatters. The rubber band stretches a long way and springs back. All three are just atoms. The difference is in how the atoms are held together and arranged.

In steel, atoms sit in neat layers that can slip over each other without losing their grip, like sheets of paper sliding in a pile. In glass, the atoms are locked into a rigid, jumbled network: no layers to slip, so it holds firm and then cracks. In rubber, long chains of atoms are tangled like spaghetti, and stretching straightens them out, but they curl back when released.

**Materials science** is the study of how arrangement and bonding decide what a material can do.

?? Why can steel bend without snapping while glass shatters?
- Steel has bigger atoms.
- *In steel, layers of atoms can slip over one another; in glass the rigid network cannot, so it cracks.
- Steel is lighter.
- Glass is a gas.
>> Slipping layers let a metal change shape; a locked network has no way to give.

## 2
**Materials science** links a material's **structure** (what atoms it has, how they are bonded and arranged) to its **properties** (hardness, strength, stiffness, toughness, conductivity, melting point) and to how it is made and used.

**Four main families.**

- **Metals**: atoms in a regular lattice sharing a "sea" of electrons ([[metals-alloys]], [[crystals-lattices]]). Strong, tough, shiny, good conductors.
- **Ceramics and glass**: strong ionic or covalent bonds ([[chemical-bonds]]). Hard, high melting points, brittle, mostly poor conductors.
- **Polymers**: long chains of atoms. Light, flexible, often cheap, mostly insulators.
- **Composites**: two materials combined, such as carbon fibre in plastic, to get the best of both.

**Words to keep straight.**

- **Strength**: how much force it takes before it deforms for good or breaks.
- **Stiffness**: how much it resists bending, measured by Young's modulus.
- **Hardness**: resistance to scratching and denting.
- **Toughness**: how much energy it absorbs before breaking.

**Where you meet it.** Phones (glass, aluminium, silicon, lithium), bridges (steel, concrete), aircraft (aluminium alloys, carbon fibre, titanium), and medical implants (titanium, ceramics, special plastics chosen to be safe in the body).

**How to think about it.** Properties come from **bonding**, then **arrangement** at several scales: atoms in a crystal, crystals in a grain, grains in a piece of metal. A metallurgist can change a property without changing the ingredients, just by changing how the metal is heated and worked. This idea is where chemistry (bonds) meets engineering (what you can build).

?? Which property describes how much energy a material absorbs before it breaks?
- Hardness
- *Toughness
- Stiffness
- Conductivity
>> Glass is hard but has low toughness; steel has high toughness.

## 3
**Stress, strain and stiffness.** If you pull a bar, the **stress** is the force per area, $\sigma = F/A$, and the **strain** is the fractional stretch, $\varepsilon = \Delta L/L$. For small pulls the two are proportional, which is Hooke's law for materials:

$$\sigma = E\,\varepsilon$$

$E$ is **Young's modulus**: steel about 200 GPa, aluminium about 70 GPa, glass about 70 GPa, hard plastics a few GPa, rubber about 0.01 to 0.1 GPa.

**Worked example.** A steel wire of diameter 1.0 mm and length 2.0 m carries a 100 N load.

1. Area $A = \pi (0.5\times10^{-3})^2 = 7.85\times10^{-7}$ m².
2. Stress $\sigma = 100 / 7.85\times10^{-7} = 1.27\times10^{8}$ Pa $= 127$ MPa.
3. Strain $\varepsilon = \sigma/E = 1.27\times10^{8} / 2.0\times10^{11} = 6.4\times10^{-4}$.
4. Stretch $\Delta L = \varepsilon L = 6.4\times10^{-4}\times 2.0 \approx 1.3\times10^{-3}$ m, about 1.3 mm.

Now the same wire made of rubber with $E = 0.05$ GPa and a much smaller load would still stretch far more. Stiffness is a property of the material, not of the shape.

**Why metals bend.** Real metal crystals contain line defects called **dislocations**. Moving a dislocation along a layer needs far less force than sliding a whole layer at once. Bending a paperclip pushes dislocations through the crystal. **Alloying** and **work hardening** add obstacles to their movement, which makes the metal stronger. Steel is iron with a little carbon, whose atoms jam the lattice.

**Why glass breaks.** Glass has no dislocations to give, so at a tiny scratch or flaw the stress is concentrated. Griffith (1921) showed that the strength of a brittle material is set by its largest flaws, not by the strength of its bonds. This is why a scratched glass snaps along the scratch.

?? In the wire example, what would happen to the stretch if the wire were twice as thick (same load)?
- It would double.
- *It would fall to a quarter, because the area is four times larger.
- It would stay the same.
- It would become zero.
>> Doubling the diameter quadruples the area, so stress falls to a quarter and the stretch to a quarter.

## 4
**Under the hood (specialist).**

**Failure and fracture.** Materials fail in a few standard ways. **Yielding** is permanent bending. **Brittle fracture** is a sudden crack with little bending first. **Fatigue** is a crack that grows over many cycles of a load that is far below the breaking load. **Creep** is slow stretching under steady load, mostly at high temperature. **Corrosion** is chemical attack ([[redox]]).

**Griffith's idea in numbers.** For a brittle solid with a crack of length $2a$, the stress that makes the crack run is about

$$\sigma_f \approx \sqrt{\frac{2E\gamma}{\pi a}}$$

where $E$ is Young's modulus and $\gamma$ is the energy needed to make one unit area of new surface. Strength falls with the square root of the flaw size. The numbers below are illustrative, not measured values for a named glass.

```python
import math
E = 70e9        # Pa, a glass-like stiffness
gamma = 1.0     # J/m^2, illustrative surface energy
for a in (1e-6, 4e-6):                      # half-crack length in metres
    sigma = math.sqrt(2 * E * gamma / (math.pi * a))
    print(f"a = {a*1e6:.0f} um -> {sigma/1e6:.0f} MPa")
# a = 1 um -> 211 MPa
# a = 4 um -> 106 MPa
```

Making the flaw four times longer halves the strength. This is why glass fibres, drawn fresh and protected from scratches, can be far stronger than the same glass in a window.

**Controlling the structure.** Metallurgists strengthen metals by putting obstacles in the way of dislocations: smaller grains, dissolved atoms, tiny particles, and work hardening. In ordinary grain sizes, smaller grains give a stronger metal (the Hall-Petch relation). Steels with a body-centred cubic lattice also have a **ductile-to-brittle transition**: below a certain temperature they stop bending and start cracking, which is the mechanism behind the Liberty ship failures.

**Typical numbers.**

| Material | Density (g/cm³) | Young's modulus (GPa) |
|---|---|---|
| Steel | about 7.8 | about 200 |
| Titanium alloy | about 4.5 | about 110 |
| Aluminium alloy | about 2.7 | about 70 |
| Glass | about 2.5 | about 70 |
| Carbon-fibre composite (along the fibres) | about 1.6 | well over 100 |

**Testing.** A tensile test pulls a standard specimen at a steady rate and records stress against strain. The curve shows stiffness (the slope), yield strength (where it stops being springy), ultimate strength (the peak) and ductility (how far it stretches before breaking). Fracture toughness, fatigue life and hardness need their own tests.

**Tools.** Materials engineers use property charts that plot one property against another to shortlist candidates, finite-element software to find where stress concentrates in a design, and the Materials Project database with the Python library pymatgen for calculated properties of crystals.

**Where AI meets it.** Learned models can predict some properties from composition or crystal structure, such as formation energy and stiffness, in seconds ([[materials-discovery]], [[gnn|graph networks]], [[regression]]). Properties set by microstructure and flaws are harder, because they depend on how the piece was made, not only on what it is made of. A model trained on perfect crystals says little about the scratch that breaks the glass. The link between AI and materials is strongest for calculated quantities and weaker for toughness, fatigue and lifetime ([[overfitting]]).

?? Using the Griffith relation, what happens to the breaking stress of a brittle solid if its largest flaw becomes four times longer?
- It falls to a quarter.
- *It halves.
- It stays the same.
- It doubles.
>> Strength varies as one over the square root of the flaw size, and the square root of four is two.

## 5
**Open problems in materials science.**

- **Strong and tough together.** Making a material both strong and tough is hard, because many ways of making a metal stronger make it more brittle. Natural materials such as bone and shell reach unusual combinations by arranging hard and soft parts at several scales, and copying this in engineering materials is still difficult.
- **High-entropy alloys.** In 2004 Yeh and colleagues, and independently Cantor and colleagues, reported alloys made from several elements in similar proportions rather than one main metal with small additions. Yeh argued that the high disorder of mixing would favour a simple single-phase structure. Later work found that some such mixtures form several phases, and how much the entropy argument explains is debated. Some, including the equal-parts chromium, manganese, iron, cobalt and nickel alloy studied by Cantor's group, do form a single phase.
- **Predicting lifetime.** Fatigue, creep and corrosion depend on defects and microstructure that vary from piece to piece. Predicting how long a real component will last from first principles is still mostly out of reach.
- **Made versus designed.** Processes such as 3D printing of metals create new microstructures with their own flaws, and controlling them is an active area.

**Where it meets AI.**

- Merchant and colleagues (2023), at DeepMind, used graph networks trained on calculated energies to propose millions of crystal structures as stable. Cheetham and Seshadri (2024) argued that many of the entries were not obviously new or useful to materials scientists. Both points stand: the list is large, and the step from "stable on paper" to a made, useful material remains hard.
- Machine-learned property predictors trained on calculated data inherit the limits of that data. Hardness, toughness and fatigue are measured on real, imperfect samples, so the data are scarcer and noisier than for calculated energies.

Open: models that predict toughness and lifetime from structure and processing, and ways to link a computed crystal to a piece that survives in service.

?? Why is predicting the toughness of a real component harder for a learned model than predicting a crystal's formation energy?
- Because toughness has no units.
- *Because toughness depends on flaws and microstructure from how the piece was made, and the data are scarcer and noisier than calculated energies.
- Because formation energy is not a property of materials.
- Because tough materials cannot be modelled.
>> Calculated energies are clean and plentiful; toughness depends on defects that differ from sample to sample.

