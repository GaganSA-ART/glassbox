@@ earth-structure
say: The Earth is built in layers, a thin rocky crust, a thick solid mantle, a liquid outer core and a solid inner core, and we know this because earthquake waves bend, speed up, slow down or stop as they cross them.
mixup: The mantle is not an ocean of molten rock. It is solid and flows only over millions of years, like very stiff putty. The only big liquid layer is the outer core, which no one has seen but whose existence shows up in the waves.
real: In 1936 the Danish seismologist Inge Lehmann studied weak earthquake waves that appeared where earlier theory said none should arrive. She concluded that inside the liquid core there is a smaller solid core. Later work on the Earth's vibrations in the 1970s supported her answer, and it is now standard.

## 1
Imagine you cannot open a sealed box, but you can tap one side and listen at the other. A hollow box sounds different from a full one. A box with a liquid centre sounds different again.

Earth is the box, and earthquakes are the taps. When the ground breaks somewhere, waves run through the planet and are picked up by instruments called seismometers all over the world. Some waves come out the other side quickly. Some are late. Some never arrive at all, and that silence is a clue too.

By collecting thousands of these listening records, scientists worked out that the Earth is not the same all the way through. It is built in layers, like an egg: a thin hard **crust** like the shell, a thick **mantle** like the white, and a **core** like the yolk, with a liquid outside and a solid ball at the very centre.

?? How do scientists know what is inside the Earth when nobody can dig that deep?
- Deep drilling has reached the core.
- *They study how earthquake waves travel through the planet and change on the way.
- They look at the Earth through a telescope.
- They measure how hot the surface of the ground is.
>> The deepest drill holes reach only about 12 km, so everything deeper is read from waves that crossed it.

## 2
The Earth is about 6,371 km from surface to centre. The main layers are:

- **Crust**: thin and rocky, roughly 5 to 10 km under the oceans and 30 to 50 km or more under the continents.
- **Mantle**: solid rock down to about 2,900 km. It is hot enough to creep very slowly, a few centimetres a year.
- **Outer core**: liquid iron and nickel, from about 2,900 km to about 5,150 km down.
- **Inner core**: a solid ball of mostly iron, with a radius of about 1,200 km. It is solid because the pressure there is so enormous, even though it is extremely hot.

**Why we are sure.** Earthquakes send two main kinds of body wave. P waves are pushes and pulls, like sound, and travel through solids and liquids. S waves shake the ground sideways and cannot travel through a liquid. The waves change speed with the material, so each layer leaves a signature ([[seismic-waves]]). The Earth's average density, worked out from its mass and size, is about 5.5 times that of water, far more than surface rock, so something much denser must lie below.

**How to think about it.** Treat the planet as a medium you probe from outside. This is the first example of a pattern you will meet again: you cannot look inside, so you measure what comes out and work backwards ([[scientific-method]]). It also explains why [[plate-tectonics]] works: plates are pieces of the crust and the top of the mantle sliding over softer rock below. And the liquid, moving, electrically conducting outer core makes the magnetic field that shields us.

?? Why do scientists think the outer core is liquid?
- It is too deep for any rock to survive.
- *S waves do not pass through it, and S waves cannot travel through liquids.
- It glows red on satellite photographs.
- Volcanoes spray liquid from it.
>> S waves need a material that resists shearing, and a liquid does not, so their disappearance marks a liquid layer.

## 3
**Worked example 1: how far away was the quake?** P waves travel faster than S waves, so a seismometer records the P wave first and the S wave later. Suppose near the surface P waves go about 6.0 km/s and S waves about 3.5 km/s. A station sees the S wave arrive 40 seconds after the P wave.

The extra time per kilometre is $\frac{1}{3.5} - \frac{1}{6.0} \approx 0.119$ s per km. So the distance is $40 / 0.119 \approx 336$ km. Three stations each give a distance, and drawing a circle of that radius around each one, the circles meet at the quake.

**Worked example 2: the density clue.** The Earth's mass is about $5.97 \times 10^{24}$ kg and its radius $6.371 \times 10^{6}$ m. Volume is $\frac{4}{3}\pi r^3 \approx 1.08 \times 10^{21}$ m³. Density is mass over volume, about 5,500 kg/m³. Rock at the surface is about 2,700 kg/m³, so the inside must average much higher. Dense iron fits.

**Worked example 3: reading the shadow.** For quakes more than about 104 degrees away around the globe, the direct P waves are missing until about 140 degrees: a P-wave "shadow zone". The liquid outer core bends P waves sharply and slows them. Direct S waves are missing for the whole far side, because they cannot cross the liquid. Together these show a sharp boundary 2,900 km down, and a liquid beyond it. In 1936, Lehmann explained faint P arrivals inside the shadow as waves bouncing off a hard inner ball.

?? A station records the S wave 20 seconds after the P wave, using the speeds above. About how far away was the quake?
- About 17 km
- About 84 km
- *About 168 km
- About 336 km
>> Distance is the delay divided by 0.119 s per km, so 20 / 0.119 is about 168 km; halving the delay halves the distance.

## 4
**Under the hood (specialist).** Wave speeds follow from the material's stiffness and density:

$$v_P = \sqrt{\frac{K + \tfrac{4}{3}\mu}{\rho}}, \qquad v_S = \sqrt{\frac{\mu}{\rho}}$$

Here $K$ is how hard the material is to compress, $\mu$ is its resistance to shearing and $\rho$ is its density. In a liquid $\mu = 0$, so $v_S = 0$. That one line is the whole case for the liquid outer core.

**Methods.**

- **Travel-time curves**: plot arrival time against distance for many quakes. Kinks and gaps mark boundaries. The jump at about 30 to 50 km under continents was found by Andrija Mohorovičić in 1909 and is called the Moho.
- **Ray theory**: in a layered Earth, a ray obeys Snell's law, with the ray parameter staying fixed along its path, so deeper rays that meet faster rock turn back upwards ([[wave-speed]]).
- **Free oscillations**: after a very large quake the whole planet rings like a bell, with modes lasting days. The pitches depend on the interior and gave the first strong evidence that the inner core is solid.
- **Reference model**: the Preliminary Reference Earth Model (Dziewonski and Anderson, 1981) gives density and wave speeds against depth. P speed rises from about 8 km/s under the crust to about 13.7 km/s at the base of the mantle, drops to about 8 km/s in the liquid core, and rises again to roughly 11 km/s in the inner core.
- **Tomography**: with millions of travel times, researchers solve for small departures from the reference model and map hot, slow regions and cold, fast ones, including plumes and sinking slabs.

**Limits.** The inverse problem has no single answer. Different models fit the same data, and coverage is uneven because quakes and stations are not spread evenly. Composition comes from combining waves with lab experiments on rocks under pressure and with meteorites. The outer core is a little less dense than pure iron, so it must hold some lighter elements, and which ones is still argued.

**Where AI meets it.** Seismology produces vast streams of noisy recordings, and picking out when a wave arrives is a pattern-finding task. Networks built from [[convolution]] layers, such as PhaseNet (Zhu and Beroza, 2019) and EQTransformer (Mousavi and colleagues, 2020), were trained on millions of human-labelled arrivals and find many more small quakes than older methods, which helps sharpen maps of faults. This is [[ai-for-science]] as a better instrument for sorting [[noise-signal|signal from noise]]. It does not replace the physics: the interior model still comes from wave equations and lab data, and a network can only be as good as the picks it learned from.

?? In the formula for wave speeds, why does a liquid stop S waves?
- Liquids have no density.
- *A liquid has zero shear resistance, so $\mu = 0$ and $v_S = 0$.
- Liquids are too hot for waves.
- S waves are absorbed only by iron.
>> The S-wave speed depends on shear resistance alone, and a liquid cannot resist shearing.

## 5
**Open problems in the field.**

- **Does the inner core spin differently?** Song and Richards (1996) reported that waves crossing the inner core hinted that it rotates slightly faster than the rest of the planet. Later studies disagreed on the size, and Yang and Song (2023) argued that the pattern changed around 2009, with the inner core slowing or even swinging back, as part of a cycle of decades. Other groups think the signals come from changes at the inner core's surface instead of rotation. This is contested.
- **How old is the inner core?** Estimates range from under a billion years to around two billion. It matters because freezing of the inner core is thought to help power the magnetic field, so the date bears on when Earth's field became strong.
- **What is the core made of?** Which light elements, such as sulphur, silicon, oxygen or hydrogen, sit alongside iron is not settled.
- **Odd blobs.** Two continent-sized regions of slow rock sit at the base of the mantle under Africa and the Pacific. Whether they are hotter, chemically different or both is debated.

**Where the field meets AI.** Seismic networks now record continuously, and fibre-optic cables can be turned into dense arrays of sensors. Learned models help detect and locate events at that scale, and early work uses networks to speed up inversion for structure, but these methods struggle when the Earth differs from their training examples, and the error bars that tomography needs are hard to get from a network. Whether learned methods can give trustworthy uncertainty on the deep Earth is open.

What is still unknown: how the inner core grows, what powers the early magnetic field, and how the mantle's slow flow joins the surface motion we see.

?? Which statement about the inner core's rotation is fair?
- It has been proved to spin exactly in step with the mantle.
- It has been proved to spin a full turn faster each year.
- *Whether and how it rotates differently from the mantle is still debated.
- It is liquid, so it cannot rotate.
>> Seismic signals suggest small differences, but groups disagree about their size and cause.

@@ carbon-cycle
say: Carbon moves between the air, living things, the oceans and rocks, and burning fossil fuels moves carbon from slow underground stores into the air faster than the other stores can absorb it.
mixup: Planting trees does not simply cancel emissions. Trees hold carbon only while they stand, and the amount of carbon burned from fossil stores is far greater than the carbon that new forest can hold for long.
real: In 1958 Charles David Keeling began measuring carbon dioxide in the air at Mauna Loa in Hawaii, away from cities and forests. His record shows a yearly wobble as northern plants grow and rot, on top of a steady climb from about 315 parts per million in the late 1950s to over 420 in the 2020s.

## 1
Think of a bath with the tap running and the plug in. Water flows in and flows out. Most of the time the level stays about the same. If you turn the tap up a little more than the drain can handle, the water slowly rises.

Carbon is like that water. It does not vanish. It moves from one store to another: from air into leaves, from leaves into soil, from soil into the sea, from the sea into shells and slowly into rock. And it moves back: plants breathe it out, volcanoes release it, the ocean gives some back to the air.

For thousands of years the flows roughly balanced. Then people began digging up coal, oil and gas, which are carbon locked underground for millions of years, and burning them. That is a big new tap. The **carbon cycle** is the whole system of stores and flows. The question is where the extra carbon goes.

?? In the bath picture, what does burning fossil fuels do?
- It makes carbon disappear.
- *It adds a big new flow from an underground store into the air.
- It closes the drain.
- It turns carbon into water.
>> Fuel is old stored carbon, and burning moves it into the air much faster than natural processes move it back.

## 2
**The main stores**, in billions of tonnes of carbon (GtC), rounded and approximate:

| Store | Carbon |
|---|---|
| Atmosphere | about 880 |
| Living plants | about 450 to 650 |
| Soils | about 1,500 to 2,400 |
| Surface ocean and deep ocean | about 38,000 |
| Fossil fuel reserves and resources | thousands |
| Rocks (limestone and others) | about a hundred million |

**Fast and slow.** The fast cycle is plants taking in carbon dioxide ($CO_2$) by photosynthesis and releasing it by breathing and decay, and the ocean swapping gas with the air. It works over days to centuries. The slow cycle is rock: carbon in air and rain wears down rock, the sea builds shells that become limestone, and volcanoes return the gas. It works over hundreds of thousands to millions of years.

**Where our emissions go.** Humans now release roughly 10 GtC a year from fuels and cement, plus about one more from changes in land use. Measured every year by a group of scientists in the Global Carbon Budget, about 45% stays in the air, about a quarter to a third is taken up by land plants and soils, and about a quarter dissolves in the ocean. The $CO_2$ that stays in the air is the part that matters for [[climate-change]].

**How to think about it.** It is bookkeeping with conservation of carbon atoms: whatever leaves one store must arrive in another. It builds on [[atmosphere]] as one store and [[fuels-combustion]] as the main human tap, and it feeds the story of [[climate-change]] and the [[energy-balance]] of the planet.

?? Roughly what share of the carbon dioxide we emit stays in the air each year?
- Almost none, because the sea absorbs it all.
- *About 45 percent, with the rest taken up by land and ocean.
- Almost all of it.
- Exactly 100 percent for centuries and then none.
>> Careful yearly accounts show land and ocean take up a bit over half, and the rest builds up in the air.

## 3
**Working the sums.** Use the figures: one part per million of $CO_2$ in the air is about 2.13 GtC (the whole atmosphere weighs about $5.1 \times 10^{18}$ kg, and carbon is a small share of that). Suppose in one year we emit about 10 GtC from fuels and the measured $CO_2$ rises by about 2.5 ppm.

- If all emissions stayed in the air: $10 / 2.13 \approx 4.7$ ppm.
- Observed rise: $2.5 \times 2.13 \approx 5.3$ GtC stayed in the air.
- **Airborne fraction**: $5.3 / 10 \approx 0.53$. The other 4.7 GtC was taken up by land and sea (ignoring, to keep it simple, the extra carbon from land-use change).

So about half of what we emit never shows up in the air's total. That is the land and ocean sinks working.

**How we know the extra carbon is ours.** Carbon comes in different weights (isotopes). Plants prefer the lighter carbon-12, so fossil fuels, which come from ancient plants, are low in carbon-13. Fossil carbon is also so old that its radioactive carbon-14 has decayed away. As $CO_2$ rose, air $CO_2$ became a little lighter in carbon-13, and its carbon-14 share fell (the Suess effect). That is what you would expect if fuels supply the rise. A volcano or the ocean releasing carbon would not give that pattern.

**The ocean's chemistry.** $CO_2$ dissolves in sea water and forms carbonic acid, which then splits into bicarbonate and hydrogen ions. Some of the hydrogen ions are mopped up by carbonate in the water, but the more $CO_2$ enters, the less carbonate is left. This is why the ocean gets slightly more acidic (ocean acidification) and why it takes up gas more slowly as it fills.

?? If we emit 10 GtC in a year and 5.3 GtC stays in the air, what is the airborne fraction?
- 0.047
- 1.9
- *About 0.53
- 53
>> Airborne fraction is the carbon left in the air divided by the carbon emitted: 5.3 / 10.

## 4
**Under the hood (specialist).** Scientists treat the cycle as a box model: each store is a box holding carbon, with flows between boxes. For a box with amount $C$, inflow $F_{in}$ and outflow proportional to $C$:

$$\frac{dC}{dt} = F_{in} - kC$$

The stable level is $F_{in}/k$ and it adjusts with time scale $1/k$. Real models link many boxes and make $k$ depend on temperature and chemistry.

**How things are measured.**

- **Air**: flasks and instruments at stations such as Mauna Loa, and satellites that measure the column of $CO_2$ from space.
- **Ocean**: ships measure the difference between air and sea $CO_2$, and a global array of floats measures chemistry.
- **Land**: forest inventories, flux towers that record the gas swapped above a canopy, and laser (lidar) and radar from space to measure the height and bulk of trees.
- **Top down**: atmospheric $CO_2$ measurements inverted through wind models to estimate where it came from and went.

**The ocean's limit.** The sea takes up less than its volume suggests because the chemistry resists. Revelle and Suess (1957) explained that sea water's capacity to hold extra $CO_2$ is limited by this buffering. The "Revelle factor" is about 10: a 10% rise in air $CO_2$ raises dissolved inorganic carbon by only about 1%.

**Land sink uncertainty.** Plants grow faster with more $CO_2$ and in some warmer, longer growing seasons, but dry spells, fires and nutrient limits cut this. Whether the land sink keeps pace in a warmer world is a leading uncertainty. Models disagree on the carbon stored in permafrost soils that might be released.

**Where AI meets it.** The match is as a tool for measurement, not as an analogy. Satellite and lidar data are noisy, indirect and huge, so networks are trained to estimate tree height, biomass and forest loss from images, and to fill gaps in flux data from towers. This is [[ai-for-science]], and it is the practical route to checking claims about forests. The caution: a network that learns "carbon in this kind of image" from a few sites can be wrong in a new place, and the error bars matter, because carbon trading and national accounts depend on small differences. Work on [[weather-climate-models]] also uses learned stand-ins for slow parts of the system.

?? In the box model $dC/dt = F_{in} - kC$, what does the store settle to if nothing else changes?
- Zero.
- Infinity.
- *The level $F_{in}/k$, where inflow equals outflow.
- $kC$ with no relation to $F_{in}$.
>> The store stops changing when inflow equals outflow, so $F_{in} = kC$ and $C = F_{in}/k$.

## 5
**Open problems in the field.**

- **How big is the land sink, and will it last?** The Global Carbon Budget, produced each year by Friedlingstein and many colleagues and published in the journal Earth System Science Data, finds that land and ocean have kept taking up a roughly steady share of emissions so far. Whether they continue to do so as the world warms, dries and burns more is uncertain, and land models differ the most.
- **Tree planting and offsets.** Bastin and colleagues (2019) estimated in Science that restoring tree cover on a very large area of the planet could hold a few hundred billion tonnes of carbon. Other researchers (for example Veldman and colleagues, 2019) replied that the area and carbon figures were too high, because some of the land was grassland or savannah, or was already used by people. The debate shows why careful accounting matters: trees take decades to grow, can burn, and compete with other land uses. It is contested, and most researchers agree that tree planting cannot offset continued fossil burning at the present scale.
- **Permafrost and wetlands.** Northern soils hold large stores of frozen carbon. How much will thaw and leave as $CO_2$ or methane is poorly known.
- **Ocean biology and deep storage.** How much carbon the sea's living layer carries to the deep ocean, and how long it stays there, is hard to measure.

**Where the field meets AI.** There is rising interest in using learned models to scale monitoring and to check the claims in carbon markets, where measurements are costly and some projects have overstated their benefits. The open questions are about verification: whether machine estimates of forest carbon are trustworthy enough to pay money on, and how to give honest uncertainty. A separate question is the energy used by AI itself; that is an emissions topic and not a carbon-cycle one.

What is still unknown: how the sinks behave after large warming, and how much carbon can be held for centuries by land and by engineering.

?? What does the debate over Bastin and colleagues (2019) show?
- That trees cannot absorb any carbon.
- That the question was settled the day it was published.
- *That large claims about tree-planting potential were disputed, and careful accounting of area and carbon matters.
- That fossil fuels do not release carbon.
>> Other researchers questioned the land area and carbon figures, so the size of the benefit is contested.

@@ energy-balance
say: A planet settles at the temperature where the energy it absorbs from sunlight equals the heat it radiates to space.
mixup: The Earth is not warm simply because the Sun is hot. The same sunlight would leave Earth about 33 degrees cooler without the heat-trapping gases in the air, and the Moon, which gets the same sunlight but has no air, shows that the simple sum alone does not tell you a planet's real average temperature.
real: In 1896 the Swedish chemist Svante Arrhenius worked out by hand how much the Earth's surface might warm if carbon dioxide in the air changed. He estimated that halving or doubling it would change the surface temperature by several degrees, and for a doubling he got about 5 to 6 °C. That is higher than the modern best estimate of about 3 °C, but the method was sound and it was done long before computers.

## 1
Picture a bucket with a hole in the bottom, under a tap. Water pours in. Water drains out. How full the bucket gets depends on both. If the hole drains faster when the bucket is fuller, the level rises until outflow matches inflow, and then it stays.

A planet works the same way. The tap is sunlight arriving. The hole is heat leaving to space. The level is temperature. A hotter planet radiates more heat, so a planet warms until the heat it sends out equals the sunlight it keeps. That is its **energy balance**.

If anything changes the tap or the hole, the level shifts to a new balance. A brighter Sun is a stronger tap. A thicker blanket of heat-trapping gas is a narrower hole.

?? In the bucket picture, what happens to a planet's temperature if less heat can escape to space?
- It falls, because there is less heat.
- *It rises until the outgoing heat again matches the incoming sunlight.
- It stays the same forever.
- It depends only on the planet's size.
>> A smaller hole means the water level, like temperature, must rise until the outflow again equals the inflow.

## 2
**Energy in.** Sunlight reaching Earth carries about 1,361 watts per square metre (W/m²) when it is face-on. Earth is a sphere, so the average over the whole surface is a quarter of that, about 340 W/m². About 30% is bounced straight back by clouds, ice, sand and the sea, a share called the **albedo**. The rest, about 238 W/m², is absorbed.

**Energy out.** Everything warmer than absolute zero gives off heat radiation. A hotter object radiates much more: the power per square metre grows with the fourth power of temperature ([[blackbody]]).

**Balance.** Setting out equal to in gives the temperature the Earth would have if seen from space as a simple glowing ball: about 255 K, or $-18$ °C. The real average surface temperature is about 288 K, or 15 °C. The 33-degree gap is the natural **greenhouse effect** ([[greenhouse]]): gases such as water vapour and carbon dioxide absorb heat rising from the ground and send some back down, so the surface must be warmer for the heat leaving the top of the air to match.

**What it is not.** It is not a claim that the Earth is a perfect ball with uniform temperature, and the greenhouse effect is not a gap that human activity invented: it exists naturally, and what has changed is its strength.

**How to think about it.** This is [[conservation-of-energy]] applied to a whole planet. Every part of climate science, from the effect of ice to the effect of cloud, is a question of what changes the energy in or out ([[climate-change]], [[carbon-cycle]]).

?? Why is the real surface of the Earth about 33 degrees warmer than the simple calculation?
- The Sun is hotter than first thought.
- *Gases in the air absorb outgoing heat and send some back to the ground, which warms the surface.
- The Earth makes much of its own heat inside.
- The Earth is closer to the Sun than the calculation assumed.
>> The simple sum treats the planet as seen from space; the greenhouse effect makes the surface warmer than that.

## 3
**Step by step, with a pen.** Let $S = 1361$ W/m², albedo $a = 0.30$ and the Stefan-Boltzmann constant $\sigma = 5.67 \times 10^{-8}$ W m⁻² K⁻⁴.

1. Average absorbed sunlight: $S(1 - a)/4 = 1361 \times 0.7 / 4 \approx 238$ W/m². (The 4 is because a disc of area $\pi r^2$ catches the light, spread over a sphere of area $4\pi r^2$.)
2. Set outgoing heat equal: $\sigma T^4 = 238$.
3. Solve: $T = (238 / 5.67 \times 10^{-8})^{1/4} \approx 255$ K, which is $-18$ °C.

**The Moon, same sums.** The Moon has about the same sunlight but a darker surface (albedo about 0.12). The sum gives $1361 \times 0.88 / 4 \approx 299$ W/m² and a temperature of about 270 K. That is warmer than the Earth sum, not colder. So why is the real Moon colder on average? Because its surface is very uneven. The sunlit side near noon reaches roughly 380 K or more, and the night side falls to roughly 100 K, since there is no air or ocean to spread heat around and the day lasts about a month. The heat radiated depends on $T^4$, so very hot and very cold patches do not average out like a single warm ball. The mean surface temperature of the Moon is therefore well below 270 K. Earth is steadied by its air and oceans.

**Adding a blanket.** Suppose a single thin layer of air absorbs all the heat from the ground and sends half of it back down. The ground then needs to give out twice as much, so $\sigma T_s^4 = 2 \times 238$, giving $T_s \approx 303$ K, about 30 °C. That is too warm, because the real air lets some heat through, but it shows how a layer raises the surface temperature.

?? A planet absorbs 238 W/m² on average. Its temperature, with nothing else, comes from which equation?
- $T = 238$
- *$\sigma T^4 = 238$
- $T^4 = \sigma \times 238$
- $T = 4 \times 238$
>> At balance the heat it radiates, $\sigma T^4$ per square metre, equals the sunlight absorbed.

## 4
**Under the hood (specialist).** **Zero-dimensional model.** The simplest climate model is

$$C \frac{dT}{dt} = \frac{S(1 - a)}{4} - \epsilon \sigma T^4$$

where $C$ is the heat capacity per unit area (dominated by the ocean) and $\epsilon$ is an effective emissivity below 1, to represent the greenhouse effect. With $\epsilon \approx 0.61$ and $a = 0.30$ the balance gives about 288 K.

**Forcing and feedback.** Changing something, such as the $CO_2$ in the air, changes the balance by a **forcing** $F$ in W/m². A widely used fit for $CO_2$ gives $F = 5.35 \ln(C/C_0)$, so a doubling gives about 3.7 W/m². The planet warms until its extra outgoing heat, $\lambda \Delta T$, cancels the forcing. The simplest case, with only the direct physics of warmer surfaces radiating more, gives about 3.2 W/m² per kelvin, so a doubling leads to about 1.1 K. Feedbacks change that:

- **Water vapour**: warmer air holds more vapour, a greenhouse gas, so warming grows.
- **Ice-albedo**: melting ice exposes darker surfaces, absorbing more.
- **Lapse rate**: warmer upper air radiates better, which partly offsets.
- **Clouds**: they can reflect sunlight or trap heat, depending on type and height. They are the largest uncertainty.

**Equilibrium climate sensitivity** is the long-term warming for a doubling. The Sixth Assessment Report of the IPCC (2021) gave a best estimate of 3 °C with a likely range of 2.5 to 4 °C. Sherwood and colleagues (2020) combined several lines of evidence and reached a similar range.

**Spatial models.** Budyko (1969) and Sellers (1969) separately made one-dimensional models by latitude. They showed that the ice-albedo feedback can make a planet jump to a fully iced state. Manabe and Wetherald (1967) built a column model with realistic radiation and convection, and showed that warming with doubled $CO_2$ is bigger when water vapour is allowed to respond.

**How we check.** Satellites such as those carrying the CERES instruments measure the energy entering and leaving the top of the air. Ocean floats measure heat going into the sea, where more than 90% of the extra heat ends up. Together these show a positive imbalance of the order of a watt per square metre in recent years.

**Where AI meets it.** The link is as a speed-up and as a data tool. Full climate models are slow, so researchers train networks to copy their output cheaply, a kind of emulator, which lets them test many scenarios ([[weather-climate-models]]). Others use learned models to find how clouds behave from satellite data. The honest limits: an emulator learns only the physics seen in its training runs, so it can fail when pushed to conditions outside them, and none of this replaces the energy bookkeeping. The conservation of energy has to be built in or checked.

?? A doubling of CO₂ gives a forcing of about 3.7 W/m². If the planet's direct response without feedbacks is about 3.2 W/m² per kelvin, the warming is about?
- 12 K
- 0.1 K
- *1.2 K
- 3.7 K
>> Temperature change is forcing divided by response, 3.7 / 3.2 is about 1.2 K, which matches the roughly 1.1 K quoted.

## 5
**Open problems in the field.**

- **How strong are feedbacks?** The largest uncertainty is clouds. For decades, estimates of climate sensitivity spanned about 1.5 to 4.5 °C. Sherwood and colleagues (2020) used paleoclimate, observed warming and process understanding and narrowed this, mainly by ruling out the lowest values. How much further it can be narrowed is open.
- **Pattern effect.** Observed warming has not been uniform across ocean regions, and models differ on whether that pattern will persist. It changes how much heat escapes, so it affects estimates of sensitivity made from recent history.
- **Aerosols.** Tiny airborne particles reflect sunlight and change clouds. Their cooling effect hides some of the warming from greenhouse gases and is the most uncertain forcing.
- **Imbalance.** Satellite records suggest the Earth's energy imbalance has grown in recent years. The size of the increase, and how much comes from cloud and aerosol changes, is being worked out.

**Where the field meets AI.** The question is whether learned models can respect energy conservation and still be faster than physics models, and whether they can extend to climates unlike any in the data. Hybrid models, where a network replaces only small parts such as cloud processes inside a physical frame, are an active line. A second question is whether machine learning can help find the signals of feedbacks in noisy observations without being fooled by correlations.

What is still unknown: the true strength of cloud feedback, and how a warmer world's circulation will shift the pattern of heating.

?? What was the main uncertainty that Sherwood and colleagues (2020) tried to narrow?
- Whether the Moon has an atmosphere.
- *How much warming follows from a doubling of carbon dioxide, which depends on feedbacks such as clouds.
- The mass of the Sun.
- The speed of light.
>> Their work combined several kinds of evidence to bound climate sensitivity.

@@ climate-change
say: Thermometers, ice, satellites and sea level all show the Earth has warmed by about 1.1 to 1.2 degrees since the late 1800s, and the main cause is the carbon dioxide and other gases released by human activity.
mixup: Climate is not weather. A cold winter does not disprove warming, and a hot summer alone does not prove it. Climate is the pattern over decades, and it is the long records that show the change.
real: In 2021 the Nobel Prize in Physics went in part to Syukuro Manabe and Klaus Hasselmann, with Giorgio Parisi, for work that tied physical models of Earth's climate to measured change. Manabe showed in the 1960s how rising carbon dioxide warms the surface, and Hasselmann developed ways to separate human influence from natural variation in noisy records.

## 1
Suppose you step on a bathroom scale each morning. Some days you weigh a little more, some a little less. One heavy morning tells you nothing. But if after a year the average has crept up by a kilo, and you have also been eating more, you have a good reason to think it is real and to know why.

Climate science works like that. One day's weather is a single reading. What matters is the average across years and the whole planet, and how it fits other signs: warmer seas, shrinking ice, rising sea level, plants flowering earlier.

When many independent instruments, from old mercury thermometers to satellites, all point the same way, the signal is hard to explain away. And when the causes are tested, one stands out: the extra carbon dioxide in the air, which comes from burning fuels.

?? Why does one very cold winter not disprove global warming?
- Because winter does not count.
- *Because weather varies from day to day, and climate is the long-term average across the planet.
- Because thermometers are unreliable.
- Because cold is not measured.
>> A single place and season is a small slice of the weather; the long, global average is what shows a trend.

## 2
**What the records show.**

- **Temperature**: independent teams (in the United States, the UK, Japan and Europe) use thousands of land stations, ship and buoy records, and satellites. They agree that the global average surface temperature is about 1.1 to 1.2 °C above the late 1800s (the IPCC's Sixth Assessment Report gave 1.09 °C for 2011 to 2020). 2024 was the warmest calendar year in the records, about 1.5 °C above that baseline by several estimates.
- **Ice**: Arctic summer sea ice, mountain glaciers and the Greenland and Antarctic ice sheets are losing mass.
- **Sea level**: it has risen about 20 cm since 1900, and the rate has grown to more than 3 mm a year in the satellite era. Warming water expands, and melting land ice adds water.
- **Oceans**: more than 90% of the extra heat has gone into them, and they are getting warmer and more acidic.

**Why people are named as the cause.**

- Carbon dioxide has risen from about 280 parts per million before industry to over 420 ([[carbon-cycle]]).
- The added carbon has the isotope signature of fossil fuels.
- The pattern of warming matches greenhouse gases: the lower air warms while the upper layer (the stratosphere) cools, which a brighter Sun would not do. Nights warm faster than days.
- The Sun's output has been flat or slightly down since the 1980s while temperatures rose, and volcanoes cool, not warm.

**How to think about it.** Warming is a shift in the planet's energy balance: more heat arrives and stays than leaves ([[energy-balance]], [[greenhouse]]). Many separate lines of evidence agree, which is why scientists call the human cause established. Science tells us what is happening and how large it is. What to do about it also involves costs, fairness and values, which are for societies to decide.

?? Which observation helps show the warming is caused by greenhouse gases, not a hotter Sun?
- The seasons have disappeared.
- Every place on Earth warms at the same rate.
- Oceans have cooled while the land has warmed.
- *The lower atmosphere warms while the stratosphere cools.
>> Extra Sun would warm both layers, while greenhouse gases trap heat low down and let the upper air cool.

## 3
**A worked example: how big is the push?** The extra carbon dioxide changes the planet's energy balance. A standard formula for the forcing (change in net heat flow) is

$$F = 5.35 \ln\!\left(\frac{C}{C_0}\right) \ \text{W/m}^2$$

with $C_0 = 280$ ppm (before industry) and $C = 420$ ppm (about now).

1. $C/C_0 = 420/280 = 1.5$.
2. $\ln 1.5 \approx 0.405$.
3. $F \approx 5.35 \times 0.405 \approx 2.17$ W/m².

Next, how much warming does a push produce? Suppose the planet warms about 0.8 K for each W/m² in the long run (a doubling gives 3.7 W/m² and about 3 K).

- Long-run warming from this push alone: $2.17 \times 0.8 \approx 1.7$ K.

This is higher than the observed 1.1 K. The gap has known reasons: the deep oceans are still catching up, and tiny particles from pollution reflect sunlight and cancel part of the warming. Other gases, such as methane, add warming too. The sums do not need to match exactly; the point is that the push is the right size to explain warming of this order, and the Sun and volcanoes are not.

**Weighing the causes.** The IPCC's assessment (2021) judged that human influence has caused about 1.07 °C of the roughly 1.1 °C observed since 1850 to 1900, with a likely range of 0.8 to 1.3 °C, while natural drivers contributed close to zero (between about -0.1 and +0.1 °C).

?? Using $F = 5.35\ln(C/C_0)$, what is the forcing from a rise of CO₂ from 280 to 420 ppm?
- About 0.4 W/m²
- *About 2.2 W/m²
- About 5.4 W/m²
- About 420 W/m²
>> The ratio is 1.5, its natural log is 0.405, and 5.35 times 0.405 is about 2.17.

## 4
**Under the hood (specialist).** **Building the record.** Raw readings are not simply averaged. Teams correct for changes of station site and instrument, the shift from buckets to engine intakes for sea temperature, and growing cities. They place values on a grid as anomalies, differences from each place's own long-term average, because anomalies agree over long distances while absolute temperatures do not. Different groups use different methods yet agree closely. Sparse coverage in the Arctic once led to an underestimate, which Cowtan and Way (2014) addressed by filling gaps with a statistical method, in line with the other approaches.

**Long records before thermometers.** Tree rings, corals, lake sediments and ice cores give estimates back thousands of years. Air bubbles trapped in Antarctic ice show carbon dioxide has been between about 180 and 300 ppm for hundreds of thousands of years, and is now far above that.

**Detection and attribution.** The standard method fits observed patterns to the expected "fingerprints" of each driver, from models run with and without human forcing. With noise estimated from long model runs without forcing, researchers ask how likely the observed change would be from internal variability alone. For global temperature, it is effectively zero. This is where Hasselmann's ideas were used. The same logic is used for extreme events, though results are stated as changed odds and not as certainties.

**Model skill.** Hausfather and colleagues (2020) checked climate model projections published since 1970 against the later observations. After accounting for the real emissions that occurred, most predicted the warming well. This is a real test because the predictions were published before the data.

**Where AI meets it.** There is a link, but it is as a tool, not as part of the core evidence. Learned methods help fill gaps in records, sharpen coarse model output to local scales ("downscaling"), and speed up weather and climate simulation ([[weather-ai]], [[weather-climate-models]]). Machine learning is also used to spot patterns in extreme events. Limits: a network trained on past climate may not know a changed one, and the central conclusions come from physics and many independent measurements, not from machine learning.

?? Why do climate teams work with anomalies, not absolute temperatures?
- Anomalies are always bigger.
- *Anomalies agree across large distances, so sparse stations can still describe the broad change.
- Absolute temperatures cannot be measured.
- It hides the trend.
>> Differences from each place's own average vary smoothly over space, while raw temperatures depend on height, coast and local conditions.

## 5
**Open problems in the field.**

- **Sensitivity and tipping points.** How much warming a given amount of carbon causes, and whether parts of the system (ice sheets, Amazon rainforest, ocean circulation) pass thresholds, is under study ([[energy-balance]]).
- **Regional change and extremes.** Heat is simple to project; rainfall, storms and monsoons are harder.
- **Attribution of single events.** Studies of individual heatwaves and floods can say how much more likely or intense human influence made them, with larger uncertainty for storms.
- **The consensus.** Studies of the published literature, such as Lynas and colleagues (2021), found that more than 99% of papers that take a position agree that human activity is the cause. Where debate remains it is about size, speed, regional effects and responses.

**Landmark work.** Hausfather and colleagues (2020) showed past projections held up. Sherwood and colleagues (2020) narrowed the range of climate sensitivity ([[energy-balance]]). The IPCC reports synthesise thousands of studies and are reviewed by many experts and governments.

**Where the field meets AI.** The open question is whether learned models can give reliable estimates of rare extremes and of futures beyond the data they saw. Another is the effect of AI on emissions through energy use. Reported estimates of data-centre electricity demand are uncertain and changing quickly, so treat any single figure with care.

What is still unknown: how fast ice sheets will lose mass, how much cloud and circulation change will amplify or damp warming, and which regional impacts will come first.

?? What did Hausfather and colleagues (2020) find when they checked old climate projections?
- None of them was close.
- *After allowing for the actual emissions, most projections matched the later warming well.
- They proved sea level cannot rise.
- They showed the Sun caused the change.
>> Projections made as far back as the 1970s were compared with later records, and most were consistent once real emissions were used.

@@ general-relativity
say: Mass and energy bend space and time, and what we feel as gravity is things following the straightest possible paths through that bent geometry.
mixup: Spacetime is not a rubber sheet that sags under a heavy ball, however handy the picture. The sheet picture uses gravity to explain gravity, and it shows bending of space only, while much of the effect is in how time runs.
real: In 1919 two British expeditions, led by Arthur Eddington at Príncipe and by Andrew Crommelin and Charles Davidson at Sobral in Brazil, photographed stars near the Sun during a total eclipse. They found starlight bent by about the amount Einstein's theory predicted, roughly twice the Newtonian figure. The result was announced in November 1919 and made Einstein famous.

## 1
Imagine two travellers, both starting on the equator and each walking due north, side by side, never turning. They set off parallel. Yet as they approach the North Pole they get closer, and at the pole they meet. Neither pushed the other. The curved surface of the Earth made their straight paths converge.

Einstein's idea is that gravity is like that. A heavy object such as the Sun does not pull the Earth with a rope. It bends the space and time around it, and the Earth, moving along the straightest path available, goes round in a curve.

An apple falling and a planet orbiting are both things following the shape of spacetime. This picture is called **general relativity**.

?? In general relativity, why does a planet curve around the Sun?
- A cable of gravity pulls it.
- *Mass bends spacetime, and the planet follows the straightest path through the bent geometry.
- The Sun's light pushes it round.
- It is steered by magnetism.
>> There is no force pulling: the path is as straight as possible, but the geometry it moves through is curved.

## 2
Newton described gravity as a force acting at a distance. It works wonderfully for tides, rockets and planets. But it leaves two puzzles: how does the pull travel across empty space, and why do all objects fall equally fast whatever their mass?

Einstein started from the second puzzle. If you are in a closed lift, you cannot tell whether you are sitting on Earth or accelerating through empty space. This is the **equivalence principle**. If gravity and acceleration are the same, then gravity must be part of how space and time are arranged, not a separate force.

**What the theory says.** The geometry of four-dimensional spacetime is tied to its contents. John Wheeler summarised it: matter tells spacetime how to curve, and spacetime tells matter how to move. In symbols, the Einstein equations:

$$G_{\mu\nu} + \Lambda g_{\mu\nu} = \frac{8\pi G}{c^4} T_{\mu\nu}$$

The left side describes curvature, the right side describes matter and energy.

**Three effects you can measure.** Light bends around a heavy object. Clocks run slower deeper in a gravitational field. Mercury's orbit turns slightly each century in a way Newton's theory cannot explain.

**What it is not.** It is not a replacement for everyday gravity: for slow speeds and weak fields it gives Newton's answers.

**How to think about it.** General relativity extends [[special-relativity]] to include acceleration and gravity, and gives a new picture of what [[gravity-weight]] is. Its extreme consequences are [[black-holes]] and [[gravitational-waves]].

?? Which observation helped convince scientists of general relativity in 1919?
- Planets orbiting the Sun.
- *Starlight bending around the Sun during a total eclipse, close to Einstein's prediction.
- The invention of the telescope.
- Clocks running faster on mountains.
>> The eclipse photographs showed stars apparently shifted near the Sun by about the predicted angle.

## 3
**Worked example: why your phone needs relativity.** GPS satellites orbit about 20,200 km above the ground, at orbital radius $r = 26{,}571$ km (Earth's radius is 6,371 km). Two effects change their clocks compared with a clock on the ground.

**1. Gravity (general relativity).** Clocks run faster higher up. The fractional difference is

$$\frac{GM}{c^2}\left(\frac{1}{R} - \frac{1}{r}\right)$$

with $GM = 3.986 \times 10^{14}$ m³/s², $c = 3.0 \times 10^8$ m/s. Here $1/R - 1/r = 1.570 \times 10^{-7} - 3.76 \times 10^{-8} = 1.19 \times 10^{-7}$ per metre. Multiplying gives about $5.3 \times 10^{-10}$. Over a day (86,400 s) the satellite clock gains about **45.7 microseconds**.

**2. Speed (special relativity).** The orbital speed is $v = \sqrt{GM/r} \approx 3.87$ km/s. Moving clocks run slower by $v^2/2c^2 \approx 8.3 \times 10^{-11}$, about **7.2 microseconds** lost per day.

**Net:** $45.7 - 7.2 \approx 38.5$ microseconds gained per day.

**Why it matters.** The system fixes your position by timing radio signals, and light travels about 300 metres per microsecond. A drift of 38.5 microseconds per day is about 11.5 km of error per day, building up if uncorrected. The satellite clocks are tuned for this before launch, and engineers adjust for it continuously.

**Worked example: light bending.** For a ray grazing the Sun, general relativity predicts a deflection of $4GM_\odot/(c^2 R_\odot) \approx 1.75$ arcseconds. A simple Newtonian treatment gives half, about 0.87. The 1919 plates tested which was right.

?? About how much error per day would GPS build up if relativity were ignored?
- About 11 metres
- *About 11 kilometres
- About 11 millimetres
- Nothing, relativity does not matter for GPS
>> A clock offset of 38.5 microseconds is about 11.5 km at the speed of light.

## 4
**Under the hood (specialist).** **The mathematics.** Spacetime is a four-dimensional curved space (a manifold) with a metric $g_{\mu\nu}$ that gives distances and times. Free particles follow **geodesics**, paths that are as straight as the geometry allows. Curvature is measured by the Riemann tensor and its trace-based parts in the Einstein tensor $G_{\mu\nu}$. The Einstein equations are ten coupled nonlinear partial differential equations, so exact solutions exist only in special cases: Schwarzschild (1916) for a non-spinning mass, Kerr (1963) for a spinning one, and Friedmann and others for the expanding universe.

**Tests, by strength.**

- **Perihelion of Mercury**: about 43 arcseconds per century left over after other planets' effects, explained by the theory.
- **Light bending**: the 1919 eclipses to within a few tens of per cent, then radio astronomy to far better than 1%.
- **Gravitational redshift**: the Pound-Rebka experiment (1959) measured the change in frequency of gamma rays climbing a tower at Harvard, about 22.5 metres tall, to about 10% at first, and to about 1% in later versions.
- **Frame dragging and geodetic effect**: Gravity Probe B (Everitt and colleagues, 2011) measured how a spinning Earth drags spacetime, using gyroscopes in orbit, to about 20%.
- **Strong field**: binary pulsars, black hole mergers and the shadow of a black hole.

**How practitioners compute it.** For weak fields, post-Newtonian expansions treat the theory as Newton plus small corrections in powers of $v/c$. For strong fields such as black hole mergers, researchers solve the equations on a computer ("numerical relativity"), a breakthrough achieved in 2005 after decades of failures. For cosmology, a smooth model is used.

**Where AI meets it.** The connection is practical, not conceptual. Simulating mergers is costly, so researchers train networks to stand in for parts of the pipeline ([[ai-for-science]]), and networks are used to analyse gravitational wave data (see [[gravitational-waves]]). There is also a loose analogy: machine learning sometimes treats data as lying on a curved surface, with distances that vary from place to place (manifold learning, geometric deep learning). That is borrowed mathematics, the geometry of curved spaces, and not a statement that a model's data bends spacetime. Be wary of anyone who claims more.

?? Why do engineers apply relativistic corrections to GPS satellite clocks?
- Because the satellites go faster than light.
- *Because gravity and speed together make the satellite clocks run about 38 microseconds a day differently from ground clocks.
- Because clocks stop in space.
- Because Newton's theory is wrong everywhere.
>> The gravity effect (+45.7) and the speed effect (-7.2) leave a net offset that would grow into kilometres.

## 5
**Open problems in the field.**

- **Quantum gravity.** General relativity and quantum theory do not fit together at the smallest scales or inside black holes. String theory and loop quantum gravity are candidates, and neither has been tested.
- **Dark matter and dark energy.** Galaxies spin faster and light bends more than visible matter explains, and the universe's expansion is speeding up. Most physicists take this as evidence of unseen matter and a cosmological constant. A minority explore changes to gravity at low accelerations, starting with Milgrom (1983), whose proposal (MOND) fits many galaxy rotations but struggles with galaxy clusters and the cosmic microwave background. This is an active, contested area.
- **Hubble tension.** Measurements of the expansion rate from the early universe and from nearby stars disagree. Whether this reflects errors or new physics is unresolved.
- **Tests with gravitational waves.** Abbott and colleagues (2016) used the first detection, GW150914, to check general relativity in the strong-field regime and found no deviation.

**Where the field meets AI.** One live question is whether learned models can speed up the simulation and data analysis that general relativity needs while keeping the equations honest. Another is whether they could help find deviations from the theory in noisy data, without producing false alarms. Both are research problems, with no settled answer.

What is still unknown: how to join gravity and quantum theory, and whether the odd observations in cosmology need new matter or new gravity.

?? What did the 1919 eclipse result show, and what has been argued about it since?
- It proved Newton's theory exactly.
- *It matched Einstein's prediction better than Newton's, and later analysis has mostly defended the expedition's choice of data against criticism.
- It showed the Sun has no mass.
- It was repeated only in 2005.
>> The deflection fitted general relativity, and historians who revisited the plates generally found the analysis reasonable, though it was debated.

@@ black-holes
say: A black hole is a region of space where gravity is so strong that nothing, not even light, can escape once it has crossed the boundary called the event horizon.
mixup: A black hole is not a cosmic vacuum cleaner. From far away it pulls just as any object of the same mass would, and the Sun swapped for a black hole of equal mass would leave the planets in their orbits.
real: On 10 April 2019 the Event Horizon Telescope collaboration published the first image of a black hole's shadow, in the galaxy M87, about 55 million light years away. It was made by linking radio dishes across the Earth, observed in April 2017. A similar image of the black hole at the centre of our own galaxy, Sagittarius A*, followed in May 2022.

## 1
Throw a ball upwards. It rises, slows and falls back. Throw it harder and it goes higher. If you could throw it fast enough, about 11 kilometres every second, it would leave the Earth for good. That speed is the **escape speed**.

Now imagine squeezing the Earth smaller and smaller without losing any of its mass. Gravity at the surface grows, and so does the escape speed. Squeeze hard enough, to the size of a marble, and the escape speed would be faster than light. Since nothing is faster than light, nothing could leave.

That is a **black hole**: a place where matter is packed so tightly that its gravity traps even light. The edge, from which there is no way back, is called the **event horizon**. Inside, everything is pulled toward the centre.

?? Why can light not escape from a black hole?
- Light is too heavy.
- *Inside the event horizon, the escape speed would have to be higher than the speed of light.
- Light is absorbed by dark matter.
- The black hole is too cold.
>> Nothing can travel faster than light, so when escape needs more than that, nothing gets out.

## 2
Black holes come from the theory of [[general-relativity]]. Karl Schwarzschild found the first exact solution in 1916, a few weeks after Einstein published the theory. It describes empty space around a round, non-spinning mass. It has a radius, the **Schwarzschild radius**, inside which the geometry traps everything:

$$r_s = \frac{2GM}{c^2}$$

For the Sun this is about 3 km. For Earth, about 9 mm.

**How they form.** Many form when a massive star runs out of fuel and its core collapses ([[stellar-life]]). Cores above a certain mass can no longer be held up by any known pressure. Very large black holes, millions to billions of times the mass of the Sun, sit at the centres of most large galaxies. How they grew so big so fast is still debated.

**Three things to know.**

- **Seen from outside**, you never see the matter cross the horizon. A clock falling in seems to slow and fade.
- **What you see by**: gas swirling around a black hole heats up and glows, and orbiting stars betray it by their motion. Light from the black hole itself is not seen.
- **What it is not**: it is not a hole, and not an infinite pull. Far away its gravity is ordinary.

**How to think about it.** A black hole is what general relativity predicts when mass is packed inside its own Schwarzschild radius. It connects gravity to light, time and quantum physics, and merging black holes are a main source of [[gravitational-waves]].

?? If the Sun were suddenly replaced by a black hole of the same mass, what would happen to Earth's orbit?
- It would be swallowed at once.
- *It would carry on in much the same orbit, though it would be cold and dark.
- It would move twice as fast.
- It would fly away in a straight line.
>> Gravity at a distance depends on mass, not size, so the orbit would be unchanged.

## 3
**Working the sizes.** Use $r_s = 2GM/c^2$ with $GM_\odot = 1.327 \times 10^{20}$ m³/s² and $c = 3.0 \times 10^8$ m/s.

- Sun (1 solar mass): $r_s \approx 2.95$ km.
- A star-sized black hole of 10 solar masses: about 29.5 km across the radius.
- The black hole in M87, about 6.5 billion solar masses: $r_s \approx 1.9 \times 10^{13}$ m, about 130 times the Earth-Sun distance.

**Average density grows smaller as the black hole grows.** Density inside $r_s$ is mass over volume, $M / (\tfrac{4}{3}\pi r_s^3)$, and since $r_s \propto M$, the density falls as $1/M^2$.

| Mass | Radius of horizon | Average density inside |
|---|---|---|
| 1 Sun | 3 km | $2 \times 10^{19}$ kg/m³ |
| 4 million Suns (our galaxy's centre) | about $1.2 \times 10^{10}$ m | about $10^6$ kg/m³ |
| 6.5 billion Suns | about $1.9 \times 10^{13}$ m | about 0.4 kg/m³ |

The last is less than the density of air at sea level, about 1.2 kg/m³. A very large black hole is not dense on average. Its pull at the horizon is also gentle.

**A fall in.** For a non-spinning black hole, the longest time that a falling object can last between crossing the horizon and reaching the centre is $\pi G M/c^3$. For one solar mass, about 15 microseconds. For the 4 million Sun black hole at our galaxy's centre, about 62 seconds. Tidal forces, the difference in pull between your head and feet, stretch you along the fall ("spaghettification"). They are fatal before the horizon for a small black hole and may be mild at the horizon of a huge one.

?? As a black hole's mass increases, its average density inside the horizon...
- Increases without limit.
- *Falls, because the radius grows in proportion to mass.
- Stays exactly the same.
- Becomes negative.
>> Mass grows with $M$ but volume grows with $M^3$, so density goes as $1/M^2$.

## 4
**Under the hood (specialist).** **Types.** A non-spinning, uncharged black hole is described by Schwarzschild. A spinning one by Kerr, and astrophysical black holes are believed to be close to Kerr. The "no-hair" results say that a black hole is described by just mass, spin and charge, and nothing else.

**Horizon and singularity.** The horizon is not a surface you would feel when crossing. At the centre the equations give infinite curvature, a singularity. Penrose's theorem (1965) showed that, under reasonable conditions, once a horizon forms a singularity cannot be avoided. Most physicists think the singularity signals the point where general relativity fails and a quantum theory of gravity takes over.

**Thermodynamics.** Bekenstein linked the horizon's area to entropy in 1973. Hawking (1974) showed with quantum field theory that black holes radiate with a temperature

$$T = \frac{\hbar c^3}{8\pi G M k_B}$$

For a solar mass this is about $6 \times 10^{-8}$ K, far colder than the cosmic microwave background, so real black holes gain energy and do not shrink. The radiation has never been observed directly.

**How we find them.**

- **X-ray binaries**: gas pulled from a companion star heats to millions of degrees. Cygnus X-1 was among the first strong candidates.
- **Stellar orbits**: tracking stars near the centre of our galaxy over decades gave Sagittarius A* a mass of about 4 million Suns (work recognised by the 2020 Nobel Prize to Reinhard Genzel and Andrea Ghez, with Roger Penrose for his theorem).
- **Gravitational waves**: mergers (see [[gravitational-waves]]).
- **Imaging**: the Event Horizon Telescope links dishes across the globe to see details the size of the shadow, whose radius is about 2.6 times the horizon radius for a non-spinning hole.

**Where AI meets it.** Machine learning sits on the data side. Making the images means working out a picture from sparse radio measurements, a hard inverse problem. The Event Horizon Telescope team used simulation libraries to compare against, and later work (Medeiros and colleagues, 2023) used a dictionary-learning method trained on simulated images (called PRIMO) to produce a sharper picture of the M87 ring from the same data. The caveat is that such a picture reflects the training simulations as well as the data, so the result is used with care. This is [[ai-for-science]], where the model is a tool and the physics gives the meaning.

?? Which statement about black holes is correct?
- A black hole's pull on far objects is much stronger than a star's of the same mass.
- *A supermassive black hole can have an average density lower than air inside its horizon.
- Hawking radiation from solar-mass black holes has been photographed.
- No black hole has ever been detected.
>> The horizon radius grows with mass, so a huge black hole is spread thinly, and gravity far away depends on mass only.

## 5
**Open problems in the field.**

- **The information paradox.** Hawking (1976) argued that when a black hole evaporates, the information about what fell in is lost, in conflict with quantum theory, which forbids that. Proposed answers include that information escapes in subtle correlations in the radiation, or that it is kept in some remnant. Penington (2019) and Almheiri and colleagues (2019) found calculations in which the entropy of the radiation follows the curve Page predicted, so that information does emerge. These rely on "islands" in a gravity calculation and their physical meaning is still discussed.
- **Firewalls.** Almheiri, Marolf, Polchinski and Sully (2012) argued that quantum rules seem to require a wall of high energy at the horizon, in conflict with the smooth horizon of general relativity. There is no agreement on the resolution.
- **How supermassive holes grew.** Telescopes find very massive black holes less than a billion years after the Big Bang. Heavy seeds, rapid growth or both are proposed.
- **Is there a singularity?** Many expect quantum effects to replace it. No one knows with what.

**Where the field meets AI.** Observations produce images and signals that need careful inference. Open questions include how to report an honest uncertainty from learned reconstructions, and whether learned tools can find unexpected features in black hole data that the physical models missed. There is also interest in using networks to solve the complex equations of black hole spacetimes faster.

What is still unknown: what happens at the centre, how information survives, and whether the horizon is as smooth as the theory says.

?? What is the black hole information paradox?
- Whether black holes exist.
- *Whether information about what falls in is lost when a black hole evaporates, which conflicts with quantum theory.
- Why black holes are black.
- How big the Sun's horizon is.
>> Hawking's calculation suggested information is destroyed, and quantum theory says it should not be, so something must give.

@@ gravitational-waves
say: Ripples in spacetime, made when massive objects such as black holes orbit and merge, travel outward at the speed of light and can now be detected on Earth.
mixup: Gravitational waves are not light, and they are not sound. They need no medium and are not made of particles you see. They stretch and squeeze space itself, in a way that is millions of times smaller than an atom.
real: On 14 September 2015 the two LIGO detectors in the United States recorded a signal from two black holes, about 36 and 29 times the Sun's mass, that merged about 1.3 billion light years away. The discovery was announced on 11 February 2016. Rainer Weiss, Kip Thorne and Barry Barish received the 2017 Nobel Prize in Physics for the project.

## 1
Drop a pebble in a still pond. Ripples spread in rings across the surface. Now imagine two heavy ice skaters spinning round each other faster and faster on that pond, making bigger and bigger ripples until they crash together.

Einstein's theory says space and time can ripple in the same way. When two very heavy objects, such as black holes, circle each other and merge, they shake spacetime and send out waves. The waves spread at the speed of light.

By the time they reach us, they are very faint. They stretch and squeeze everything slightly as they pass, even you. But very careful instruments can now feel it. These ripples are called **gravitational waves**.

?? What do gravitational waves actually do as they pass?
- They heat up objects.
- *They stretch and squeeze space itself by a tiny amount.
- They push objects away in one direction.
- They make a loud sound in space.
>> They change distances, stretching in one direction while squeezing in the other.

## 2
**The idea.** In [[general-relativity]], mass bends spacetime. If a mass moves unevenly, for example two objects orbiting each other, the bends travel outward as waves. Einstein predicted this in 1916. Sources must be big and fast: ordinary spinning objects emit far too little to detect.

**What a wave does.** As a wave goes through, the distance between two points changes by a tiny fraction called the **strain**, $h = \Delta L / L$. For the loudest signals reaching Earth, $h$ is about $10^{-21}$.

**Evidence before detection.** In 1974 Russell Hulse and Joseph Taylor found a pair of stars, one a pulsar, in tight orbit. Over years the orbit shrank at exactly the rate that general relativity says it would if the system were losing energy as gravitational waves. Hulse and Taylor won the 1993 Nobel Prize.

**Detection.** LIGO has two sites in the United States, in Louisiana and Washington State. Virgo in Italy and KAGRA in Japan add to the network. Each looks like a giant L with arms 4 km long (3 km for Virgo), with laser light bouncing between mirrors. A passing wave lengthens one arm while shortening the other, and the light shows the difference.

**How to think about it.** Waves obey the same ideas as other waves, with a speed, a frequency and an amplitude ([[waves-frequency]], [[wave-speed]]), but they are carried by spacetime itself. They are a new sense, like adding ears to a telescope: light shows what matter is doing at the surface, and gravitational waves report on the motion of mass in the heart of events, including [[black-holes]] that give out no light.

?? What did the Hulse-Taylor binary pulsar show before waves were directly detected?
- That the Sun is a pulsar.
- *Its orbit was shrinking at the rate expected if it were losing energy as gravitational waves.
- That light travels faster than gravity.
- That black holes do not exist.
>> The slow loss of orbital energy matched general relativity's prediction for gravitational waves.

## 3
**How small is the signal?** LIGO's arms are $L = 4000$ m. For $h = 10^{-21}$:

$$\Delta L = h L = 10^{-21} \times 4000 = 4 \times 10^{-18} \text{ m}$$

A proton has a radius of about $0.84 \times 10^{-15}$ m, so the arm changes by only about 1/200 of the width of a proton. The detector must be that precise.

**What a merger sounds like.** The gravitational wave frequency is twice the orbital frequency. As the black holes spiral in, they speed up and the wave rises in pitch and volume, a "chirp", and then cuts off at the merger.

Take two black holes of 36 and 29 solar masses (65 together), with the wave at 150 Hz, so the orbital frequency is 75 Hz. Use Kepler's law, $r^3 = GM/\omega^2$ with $\omega = 2\pi \times 75 \approx 471$ rad/s and $GM = 65 \times 1.327 \times 10^{20} = 8.6 \times 10^{21}$:

- $r^3 \approx 8.6 \times 10^{21} / 2.2 \times 10^{5} \approx 3.9 \times 10^{16}$ m³
- $r \approx 3.4 \times 10^{5}$ m, about **340 km**.

Their horizons together have a size of $2GM/c^2 \approx 190$ km. So the two objects are only about two horizon-widths apart, circling 75 times a second. Only black holes or neutron stars can be that close and compact without touching. (The Kepler sum is rough at this stage, since gravity there is strong, but it gets the size right.)

**Energy.** GW150914 turned about three solar masses into waves in a fraction of a second. At the peak the power output was greater than all the light from all the stars in the visible universe combined, though it reached Earth very diluted.

?? A wave of strain $10^{-21}$ passes through a detector arm 4 km long. By how much does it change length?
- $4 \times 10^{-15}$ m
- *$4 \times 10^{-18}$ m
- $4 \times 10^{-24}$ m
- 4 mm
>> Length change is strain times length, $10^{-21} \times 4000 = 4 \times 10^{-18}$ m.

## 4
**Under the hood (specialist).** **The wave.** Linearising the Einstein equations around flat spacetime gives a wave equation with the speed of light. The waves are transverse with two polarisations, called plus and cross. The leading emission is quadrupole: it needs a changing shape, not just motion, and falls as $1/\text{distance}$.

**The detector.** An interferometer splits laser light into two perpendicular arms with mirrors at the ends, then recombines it. Details that make it work:

- **Fabry-Perot cavities** make the light travel back and forth hundreds of times, increasing the effective arm length.
- **Mirrors** hang as pendulums to isolate them from ground motion above a few tens of hertz.
- **Squeezed light** reduces quantum noise, and is now used in operation.
- **Noise** comes from the ground, thermal motion in the mirror coatings and laser shot noise. The sensitive band is about 20 Hz to a few kHz.
- **Two sites** thousands of kilometres apart tell a real wave (seen in both with a delay up to about 10 milliseconds) from local disturbances, and give the sky position.

**Finding the signal.** Signals are buried in noise. The classic method is **matched filtering**: compare the data with many theoretical waveforms (a template bank), each for a different pair of masses and spins, and look for a strong match ([[noise-signal]], [[fourier]]). The significance is checked by looking at how often noise alone would produce something so strong, using time-shifted data. Then **Bayesian inference** finds the masses, spins, distance and sky position that fit best ([[bayes]], [[uncertainty]]).

**Other bands.** Pulsar timing arrays watch millisecond pulsars for slow, nanohertz changes. In 2023 several teams, including NANOGrav (Agazie and colleagues, 2023), reported evidence for a background of waves at these frequencies, probably from many pairs of supermassive black holes, though the evidence was not yet at the level of a discovery. Space detectors such as LISA, adopted by the European Space Agency in 2024 and planned for the 2030s, will observe the low-frequency band.

**Where AI meets it.** Here the connection is concrete. The search has to cover a huge range of templates against noisy data in real time, and neural networks have been tried for three jobs:

- **Detection**: George and Huerta (2018) and Gabbard and colleagues (2018) showed that deep networks trained on simulated signals plus noise can detect mergers with sensitivity close to matched filtering and run much faster.
- **Parameter estimation**: Dax and colleagues (2021) used neural networks to estimate the properties of a source from the data in a fraction of the time of standard sampling (a method called DINGO), with checks against the standard approach.
- **Glitches**: short bursts of noise in the instrument, which look a little like signals. The Gravity Spy project (Zevin and colleagues, 2017) combines volunteers and machine learning to classify them.

The caution is that a network trained on simulated signals can only recognise what it has seen, and a surprise might be missed. Published detections still rest on the classical pipelines, and the networks are checked against them.

?? Why does LIGO use two detectors thousands of kilometres apart?
- To double the laser power.
- *A real wave shows up in both with a small delay, while local noise does not, and the delay helps locate the source.
- Because one is for black holes and one is for neutron stars.
- Because the Earth blocks half of the waves.
>> Signals that appear in both sites within a few milliseconds are far more likely to be real, and the timing points to the sky direction.

## 5
**Open problems in the field.**

- **Where do the black holes come from?** The masses and spins of merging black holes, now catalogued in the hundreds of events, are used to ask whether pairs form from binary stars, in dense star clusters or in other ways. The mix is not settled.
- **The mass gap.** Some detected black holes fall in a range that stellar evolution was expected to leave empty, and some objects fall between neutron stars and black holes. How they formed is debated.
- **Tests of gravity.** Abbott and colleagues (2016) found the first signal consistent with general relativity, and later events have tightened limits. The speed of waves was constrained by the neutron star merger GW170817, seen in gravitational waves and light, which arrived within about two seconds after travelling about 130 million light years, so the two travel at the same speed to very high precision.
- **Neutron star matter.** What the merger of neutron stars says about the nature of the densest matter is being studied.
- **The background.** The pulsar timing signal of 2023 needs more data to confirm its source.

**Where the field meets AI.** With a growing number of detections, and a future with much longer signals in space and on the ground, the analysis cost will become a limit. Learned methods are promising for speed, but open questions remain on how to guarantee they do not miss rare, strange signals, and how to calibrate their uncertainty so that claims of discovery are sound.

What is still unknown: what the early universe's background sounds like, how often black holes form in each way, and what the waves from very different sources will reveal.

?? Why is the neutron star merger GW170817 important for testing gravity?
- It produced the loudest sound.
- *It was seen in both gravitational waves and light, and they arrived at nearly the same time, so gravity travels at the speed of light to very high precision.
- It showed that gravitational waves are made of light.
- It was the first black hole detected.
>> Waves and light travelled about 130 million light years together and arrived within seconds, which limits any difference in speed to a tiny fraction.
