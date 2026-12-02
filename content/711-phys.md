@@ earth-resources
say: Fuels, metals, water and soil are drawn on faster than some of them come back, so the sums of how much there is, how fast we use it and how much we recover decide how long it lasts.
mixup: "Running out" rarely means a sudden empty tank. A resource usually becomes harder, dearer or dirtier to get long before the last of it is gone, and some resources, such as sunlight, wind and well-managed forests, renew themselves as fast as we use them.
real: In July 1992 Canada closed the cod fishery off Newfoundland's Grand Banks. Cod had been caught for centuries, but huge factory trawlers and over-optimistic stock estimates in the decades before had cut the population to a sliver. Tens of thousands of people lost their work. More than thirty years on, many cod stocks there have only partly recovered. It is a textbook case of a renewable resource used up faster than it could renew.

## 1
Think of a bath with the plug out and the tap on. Water flows in at one rate and drains at another. If the tap is faster, the bath fills. If the drain is faster, the bath empties, and the emptier it gets, the more you notice.

The Earth's resources are like that. Trees, fish and fresh water refill the bath on their own, but only at a certain speed. Oil, coal and metal ores are more like a bath with almost no tap: they formed over millions of years, so for us the tap is nearly off. Recycling is a way of pouring the drained water back in.

So the question is never only "how much is there?". It is also "how fast do we take it, and how fast does it come back?". Scientists call this **resources and sustainability**.

?? Why can a forest last forever while an oil field cannot?
- Forests are bigger than oil fields.
- *A forest can regrow at about the speed it is cut, while oil takes millions of years to form.
- Oil is not made of anything useful.
- Trees cannot be used up.
>> Whether something lasts depends on the balance between the rate of use and the rate of renewal.

## 2
A **natural resource** is something from the Earth that people use. Two groups matter:

- **Renewable**: replaced on a human timescale if not overused. Examples: timber, fish, fresh water in a healthy river, sunlight, wind.
- **Non-renewable**: formed so slowly that, for us, each use is final. Examples: coal, oil, gas, and the metal ores in the ground ([[rock-cycle]], [[fuels-combustion]]).

**Reserves and resources** are different. A *resource* is everything that exists. A *reserve* is the part we can dig out now, at today's prices, with today's technology. Reserves go up when prices rise or methods improve, and down as we mine.

**Sustainable** use means taking no more than can be replaced, or finding a substitute before the stock gets hard to reach.

**Why it matters today.** Choices about mining, fuels, water and recycling affect cost, jobs, pollution and what is left for the future. Burning fuels also changes the air ([[carbon-cycle]], [[climate-change]]).

**How to think about it.** Always ask for two numbers: the stock and the flow. A big stock with a bigger flow still empties. Metals are a special case: a metal is not destroyed when used, so unlike a fuel it can be recovered and used again, if it is collected in a form that is worth the effort.

?? A copper pipe and a tank of petrol are both used. Why is the copper easier to reuse?
- Copper is lighter.
- *Burning petrol turns it into gases that spread out, while copper stays as copper and can be melted and reused.
- Petrol is a renewable resource.
- Copper never wears out.
>> Metals survive their use; the energy in a fuel does not.

## 3
**How long does a stock last? A sum by hand.** Suppose a mine holds 1,000 tonnes of ore and we use 50 tonnes a year.

- **Steady use**: 1,000 / 50 = 20 years. This is the "reserves-to-production ratio".
- **Use growing 3% a year**: after $t$ years, the total used is $50 \times \dfrac{1.03^t - 1}{0.03}$.

| Year | Total used (tonnes) |
|---|---|
| 5 | 265 |
| 10 | 573 |
| 15 | 930 |
| 16 | 1,007 |

The mine is empty in year 16, not year 20. Growth shortens the life of a stock more than most people expect.

**What does a bigger stock buy us?** Double the ore to 2,000 tonnes. At steady use: 40 years. With 3% growth, solve $1.03^t = 1 + \dfrac{2000 \times 0.03}{50} = 2.2$, so $t = \ln 2.2 / \ln 1.03 \approx 26.7$ years. Doubling the stock adds only about 11 years.

**What does recycling buy?** If half of every tonne used is recovered, net demand starts at 25 tonnes a year. Then $1.03^t = 1 + \dfrac{1000 \times 0.03}{25} = 2.2$ again, so about 26.7 years: the same as discovering a second mine.

**Rates beat stocks.** Slowing growth in demand, recovering material and finding substitutes can stretch a supply as much as new discoveries can.

?? In the sum above, use grows 3% a year. Why does the 1,000-tonne mine last about 16 years rather than 20?
- The mine loses some ore each year.
- *Each year's use is larger than the last, so the stock drains faster than the steady-use sum suggests.
- The ore gets heavier.
- Recycling is switched off.
>> Growing demand means the total used reaches 1,000 tonnes earlier.

## 4
**Under the hood (specialist).** Several tools are used to study resources, and each has limits.

- **Hubbert's curve.** M. King Hubbert (1956) modelled the output of a finite resource as a rise, a peak and a fall, close to a logistic curve's derivative. He gave two scenarios, a peak around 1965 or, on a more generous estimate of the oil in the ground, around 1970. US output peaked in 1970. His method fits one field or region well. For the world it fails when technology or prices change the reachable stock, as happened with shale oil after 2008.
- **Hotelling's rule.** Harold Hotelling (1931) showed that the owner of a finite stock, wanting the best return, should let its price rise at about the interest rate. Real prices of metals do not follow this neatly, because of new finds, cheaper mining and substitutes.
- **Ore grade and energy.** As rich ores run out, miners process more rock per tonne of metal, using more energy and producing more waste. Energy return on energy invested (EROI) compares the energy delivered by a fuel with the energy needed to get it.
- **Material flow analysis.** Track a metal from mine to product to scrap. The share recovered at end of life varies widely: lead in car batteries is recycled at very high rates, whereas many of the rarer metals in electronics are recovered at tiny rates because they are mixed in small amounts.
- **Water.** Annual renewable water is a flow, but aquifers hold ancient stocks. Pumping an aquifer faster than rain refills it is mining, not using a renewable.
- **Commons.** Elinor Ostrom's field studies (1990) showed that communities can manage shared fish, forests and irrigation by agreeing rules, monitoring and sanctions. This contradicts the claim that shared resources always collapse.

**Where AI meets it.** AI is mostly a heavy user of resources, and the connection is specific. Training and running large models needs chips ([[ai-chips]], [[gpu]]) built from metals and silicon, and data centres use electricity and often water for cooling ([[power-efficiency]], [[compute]]). Estimates of the totals vary widely with assumptions and are changing quickly. AI is also used to search for materials: [[ai-for-science]] programmes predict stable crystals and speed up simulations. The analogy to the bath is loose here, because compute can become more efficient per task while total demand still grows.

?? What did Hubbert's 1956 model say about oil in the United States?
- Output would grow forever.
- *Output of a finite resource rises, peaks and falls, and US output would peak in the late 1960s or around 1970.
- Oil would never be used up.
- The peak would happen in the 1990s.
>> His curve fitted US oil production and the actual peak, in 1970, matched his later scenario, though it works less well for the world.

## 5
**Open problems in the field.**

- **How to value the future.** The Limits to Growth report (Meadows and colleagues, 1972) used a computer model to argue that exponential growth on a finite planet would hit limits within a century. Critics said it underestimated substitution and technology; supporters say later checks of the model's main trends have followed its standard run more closely than expected. The debate is still alive.
- **Do scarcity bets work?** In 1980 the economist Julian Simon bet the biologist Paul Ehrlich that five metals would be cheaper in ten years. By 1990 they were, and Simon won. Economists read this as showing the power of prices and substitution; others note that the result depended on the years chosen.
- **The commons at scale.** Ostrom's rules work well for local groups. Whether they scale to oceans, the atmosphere and global supply chains is unresolved.
- **Critical minerals.** The metals needed for batteries, wind turbines and chips are mined in few places. The question is less "will we run out?" than "who controls the supply, and what does mining cost the land and people around it?"

**Where it meets AI.** Merchant and colleagues (2023) reported a deep-learning system, GNoME, that predicted about 2.2 million new crystal structures to be stable, with about 380,000 of them judged the most stable. Cheetham and Seshadri (2024) replied that many were not clearly new, useful or truly stable in practice, so the number says more about prediction than discovery. The wider unknown is whether AI will cut resource use, by finding better materials and cutting waste, or raise it, by growing demand for chips and power.

Open: how to measure the whole footprint of a technology fairly, and how to decide what we owe the future.

?? What did the Simon-Ehrlich bet (1980 to 1990) show?
- That metals always get dearer.
- *That the prices of the chosen metals fell, though economists disagree about how much it proves.
- That oil would run out by 1990.
- That recycling is useless.
>> Simon won, and the result is usually read as showing the effect of substitution, with caveats about the period chosen.

@@ solar-system
say: The Sun holds eight planets and many smaller bodies in orbit by gravity, and each moves along its path at the speed that gravity requires at that distance.
mixup: Planets are not held up by nothing, and they are not pulled straight into the Sun either. They are falling around it all the time, and their sideways speed means they keep missing. Also, the Solar System is mostly empty space, and the planets are far smaller than any picture suggests.
real: In 1846 Urbain Le Verrier in Paris, and John Couch Adams in England, worked out separately that small wobbles in the orbit of Uranus pointed to an unseen planet beyond it. Le Verrier sent his predicted position to Johann Galle in Berlin, who found Neptune that same night, 23 September 1846, within about a degree of the prediction. A planet was found by calculation before anyone saw it.

## 1
Whirl a ball on a string. The string keeps pulling the ball inwards, and the ball keeps trying to fly straight on. The two together make a circle. Let go of the string and the ball shoots off in a straight line.

The Sun is the hand, and gravity is the string. Each planet is moving sideways fast, and the Sun's pull bends its path into a loop. Nothing needs to push the planet along. In empty space, nothing slows it down, so it keeps going round for billions of years.

The Sun, the eight planets, their moons, and countless smaller rocks and icy bodies together make the **Solar System**. Nearer planets move faster than far ones, because the Sun's pull is stronger up close.

?? Why do planets not fly off into space?
- Something pushes them from behind.
- *The Sun's gravity keeps bending their path inwards, so they curve round it.
- Space is a sticky liquid.
- They are tied by invisible threads.
>> Gravity supplies the inward pull, and the planet's sideways speed turns that pull into a loop.

## 2
The **Solar System** is the Sun plus everything that orbits it. The Sun holds about 99.8% of the system's mass, which is why it sits at the centre.

- **Inner rocky planets**: Mercury, Venus, Earth, Mars. Small, solid, close in.
- **Asteroid belt**: rocky leftovers between Mars and Jupiter.
- **Giant planets**: Jupiter and Saturn (mostly hydrogen and helium), then Uranus and Neptune (richer in icy materials).
- **Beyond Neptune**: the Kuiper belt, with dwarf planets such as Pluto, and far beyond, the Oort cloud, a proposed shell of icy bodies that sends us long-period comets.

All the planets orbit in the same direction, in nearly the same flat plane. That is a clue to how they formed: from a spinning disc of gas and dust around the young Sun, about 4.6 billion years ago.

**Why it matters.** Spacecraft sent to other planets rely on our knowledge of orbits ([[gravity-orbits]]), and the Solar System is the one place we can study planets up close.

**What it is not.** It is not a model with the planets lined up at neat distances. Light from the Sun takes about 8 minutes to reach Earth and over 4 hours to reach Neptune.

**How to think about it.** One law, gravity ([[newton-laws]]), explains the lot. The same rule that makes an apple fall also sets the year of every planet. The other planetary systems found around other stars are compared with ours ([[exoplanets]]).

?? What do all the planets share that hints at how they formed?
- The same size.
- *They orbit in the same direction in almost the same plane, as if from one spinning disc.
- The same temperature.
- The same number of moons.
>> The flat, one-way arrangement is what a spinning disc of material would leave behind.

## 3
**Kepler's third law by hand.** Johannes Kepler found in 1619 that a planet's year and its distance are linked. Measure the year $T$ in Earth years and the distance $a$ in astronomical units (1 AU is the Earth-Sun distance). Then

$$T^2 = a^3.$$

Jupiter is 5.2 AU from the Sun. $a^3 = 5.2^3 = 140.6$, so $T = \sqrt{140.6} \approx 11.9$ years. Jupiter's real year is 11.86 Earth years.

Neptune is 30.1 AU out. $30.1^3 = 27{,}270$, so $T \approx 165$ years. Neptune completed its first orbit since discovery in 2011.

**Speed from Newton.** Gravity supplies the pull needed for a circle, so $v = \sqrt{GM/r}$. For the Sun, $GM = 1.327 \times 10^{20}$ m³/s². At Earth's distance, $r = 1.496 \times 10^{11}$ m:

$$v = \sqrt{\frac{1.327 \times 10^{20}}{1.496 \times 10^{11}}} = \sqrt{8.87 \times 10^{8}} \approx 29{,}800 \text{ m/s} \approx 30 \text{ km/s.}$$

Check: a circle of that length is $2\pi r = 9.40 \times 10^{11}$ m, and $9.40 \times 10^{11} / 29{,}800 \approx 3.15 \times 10^7$ s, which is one year. The numbers agree.

?? A planet is 4 AU from the Sun. Using $T^2 = a^3$, about how long is its year?
- 4 years
- 16 years
- *8 years
- 64 years
>> $a^3 = 64$, so $T = \sqrt{64} = 8$ years.

## 4
**Under the hood (specialist).**

- **Kepler's laws from Newton.** An inverse-square force gives ellipses with the Sun at one focus. Equal areas swept in equal times follows from angular momentum being kept constant. For a body of negligible mass, $T^2 = 4\pi^2 a^3 / GM$.
- **Vis-viva.** The speed at distance $r$ on an orbit with semi-major axis $a$ is $v^2 = GM\left(\dfrac{2}{r} - \dfrac{1}{a}\right)$. This is what mission designers use. A Hohmann transfer to Mars takes two engine burns and about 8 to 9 months.
- **Many-body problem.** Two bodies have an exact solution. Three or more do not. The planets tug on each other, so orbits are slowly perturbed. Neptune was found by working backwards from Uranus's perturbations (see above).
- **Chaos.** Numerical integrations (Laskar, 1989 onwards) show that the inner Solar System is chaotic: a small error in a planet's position grows by a factor of about 2.7 every 5 million years or so. This does not mean it is about to fall apart. Laskar and Gastineau (2009) ran many simulations and found roughly a 1% chance that Mercury's orbit is disturbed enough, within five billion years, to risk a collision with Venus or the Sun.
- **Relativity.** Mercury's orbit turns slowly. Newtonian tugs from the other planets explain most of it, but about 43 arcseconds per century remained unexplained until general relativity ([[general-relativity]]) predicted it exactly.
- **Measurement.** Planetary positions come from radar ranging, tracking spacecraft by radio, and laser ranging to the Moon.

**Where AI meets it.** The link is real but narrow. Rovers use learned and rule-based vision to navigate and to choose targets: NASA's AEGIS software has picked rock targets for ChemCam on the Curiosity rover without waiting for Earth. [[detection]] methods are also used to search telescope images for moving asteroids. And Cranmer and colleagues (2021) trained a neural network to predict whether compact planetary systems would go unstable far faster than direct simulation, an example of a learned shortcut for a physical model ([[models-in-physics]], [[ai-for-science]]). Orbits themselves are still computed from Newton's and Einstein's equations, not learned.

?? What did long computer simulations of the inner Solar System reveal?
- That orbits are exactly periodic.
- *That the orbits are chaotic over hundreds of millions of years, so tiny errors grow, though a collision is unlikely.
- That Mars will leave the Solar System soon.
- That the Sun will stop pulling the planets.
>> Small differences keep growing over millions of years, so long-term positions cannot be predicted exactly.

## 5
**Open problems in the field.**

- **How did it form?** The Nice model (Tsiganis, Gomes, Morbidelli and Levison, 2005) proposed that the giant planets formed closer together and later moved apart, scattering small bodies. It was used to explain features such as Jupiter's Trojan asteroids and, in its first form, a late burst of impacts on the inner planets, an idea since challenged. Details, and the timing of the movement, are debated. Whether giant planets grew by slow accretion of rock first or by the collapse of gas is also still studied, with "pebble accretion" now a leading idea.
- **Is there a Planet Nine?** Batygin and Brown (2016) noted that several distant icy bodies have orbits clustered in a way that could be explained by an unseen planet of several Earth masses. Others argue the clustering comes from observing biases. It has not been found.
- **Why is our system the way it is?** Many of the planetary systems found around other stars have giant planets close in or "super-Earths" with no counterpart here. Whether the Solar System is typical or an unusual one is unknown.
- **Stability.** Laskar and Gastineau's result (2009) leaves open how chaos shaped early history.

**Where it meets AI.** A hybrid use is emerging: neural networks trained on simulations to speed up predictions of stability, as in Cranmer and colleagues (2021), with physics kept in the loop. The open question is how far a learned model can be trusted outside the cases it was trained on.

Open: where the planets formed, whether there are more distant planets, and how common systems like ours are.

?? Why did Batygin and Brown (2016) suggest a distant ninth planet?
- A bright new planet was seen.
- *The orbits of several distant icy bodies seemed clustered in a way an unseen heavy planet could explain.
- Neptune's orbit was shrinking.
- Pluto had been lost.
>> It was an inference from orbit patterns, and others think observing bias could cause the pattern.

@@ earth-moon-sun
say: The tilt of Earth's axis causes the seasons, the Moon's month of orbiting Earth causes its phases, and eclipses happen when the three bodies line up.
mixup: Seasons are not caused by Earth being nearer to the Sun in summer. Earth is actually closest to the Sun in early January. Moon phases are not caused by Earth's shadow either; that is an eclipse. Phases come from how much of the Moon's sunlit half we see.
real: The Antikythera mechanism, a hand-cranked bronze device made in the last few centuries BCE (estimates centre on the second century BCE) and recovered from a shipwreck off a Greek island in 1901, used gears to show the positions of the Sun and Moon and the phase of the Moon, and to predict eclipses using a repeating 18-year cycle called the Saros. It shows how long people have relied on the regular motions of these three bodies.

## 1
Take a lamp in a dark room and a ball on a stick. Hold the ball at arm's length and turn on the spot. You will see half the ball lit, the other half dark. As you turn, the part of the lit side you can see changes, from a thin crescent to a full disc and back. That is exactly how the Moon's phases work. The Moon is always half lit by the Sun. We just see different amounts of that lit half as the Moon goes round us.

Now imagine the ball's stick leaning to one side. When the top leans towards the lamp, the top half gets more light. When it leans away, it gets less. Earth's axis leans like that, and it keeps pointing the same way as Earth goes round the Sun. So for half the year the north tilts towards the Sun (summer in the north) and for half it tilts away (winter).

When the Moon passes exactly between us and the Sun, we get a solar eclipse.

?? What causes the seasons?
- Earth getting closer to and farther from the Sun.
- *Earth's axis is tilted, so each half of the Earth leans towards the Sun for part of the year.
- The Moon blocking sunlight.
- Changes in the Sun's brightness.
>> The tilt changes how directly sunlight hits each hemisphere and how long the days are.

## 2
**Day and night** come from Earth spinning once about every 24 hours.

**Seasons.** Earth's axis is tilted by about 23.4° to its orbit and keeps pointing the same direction in space. In summer, a hemisphere is tilted towards the Sun: the Sun climbs higher, days are longer, and sunlight hits the ground more directly, so each square metre gets more energy. In winter, the reverse. The distance to the Sun changes by only about 3%, which is not enough to matter.

**Phases.** The Moon goes round Earth about every 27.3 days. Because Earth is also moving round the Sun, the cycle of phases takes longer: about 29.5 days.

**Eclipses.** In a *solar* eclipse the Moon is between the Sun and Earth, and its shadow falls on part of Earth. In a *lunar* eclipse Earth is between the Sun and Moon, and the Moon passes through Earth's shadow. They do not happen every month because the Moon's orbit is tilted about 5° to Earth's orbit, so usually the Moon passes above or below the line.

**Why it matters.** Calendars, tides, farming and navigation have always depended on these movements. Tides are mainly pulled by the Moon, with the Sun's help ([[gravity-orbits]]).

**How to think about it.** Everything here is geometry plus one idea: things keep going unless a force acts. The Earth, Moon and Sun are the nearest part of the [[solar-system]], so we are in a good position to see their motions in detail.

?? Why is there not a solar eclipse every new moon?
- The Moon is too far away.
- *The Moon's orbit is tilted about 5° from Earth's orbit, so usually its shadow misses Earth.
- Eclipses happen only in winter.
- The Sun moves out of the way.
>> The three bodies only line up when new or full moon happens near where the two orbit planes cross.

## 3
**Noon sun height, by hand.** For a place at latitude $\phi$, the height of the noon Sun above the horizon on a given day is

$$\text{altitude} = 90° - \phi + \delta$$

where $\delta$ is the Sun's declination: +23.4° at the June solstice, 0° at the equinoxes, −23.4° at the December solstice. For London, $\phi = 51.5°$:

| Day | $\delta$ | Noon Sun height |
|---|---|---|
| June solstice | +23.4° | $90 - 51.5 + 23.4 = 61.9°$ |
| Equinox | 0° | $38.5°$ |
| December solstice | −23.4° | $90 - 51.5 - 23.4 = 15.1°$ |

The Sun is about four times as high above the horizon in June as in December, while Earth's distance changes only 3%.

**Why a month of phases is longer than the Moon's orbit.** The Moon turns once round Earth in 27.32 days relative to the stars. But the Earth has moved on by about 27° round the Sun in that time, so the Moon needs about two more days to get back into the same position relative to the Sun. Work it out as rates: $\dfrac{1}{27.32} - \dfrac{1}{365.25} = 0.03660 - 0.00274 = 0.03387$ per day, and $1 / 0.03387 = 29.53$ days.

**Saros.** 223 of these months is 6,585.3 days, about 18 years 11 days and 8 hours. After that the Sun, Moon and orbit crossing line up almost the same way, so eclipses repeat in a series.

?? Using $90° - \phi + \delta$, how high is the noon Sun at the equator ($\phi = 0°$) on an equinox ($\delta = 0°$)?
- 0°
- 45°
- *90°, directly overhead
- 23.4°
>> $90 - 0 + 0 = 90°$.

## 4
**Under the hood (specialist).**

- **Orbits.** Earth's orbit has eccentricity of about 0.017: closest approach (perihelion) around 3 January at about 147.1 million km, farthest (aphelion) around 4 July at about 152.1 million km. Sunlight is about 7% stronger in January than July, which makes northern winters slightly milder and southern summers slightly harsher.
- **Precession and Milankovitch cycles.** The axis wobbles like a spinning top with a period of about 26,000 years, so the date of perihelion drifts. The tilt itself varies between roughly 22.1° and 24.5° over about 41,000 years, and the orbit's shape changes over about 100,000 years. Milankovitch (1920s to 1940s) proposed that these cycles pace the ice ages. Hays, Imbrie and Shackleton (1976) found these periods in deep-sea sediment records, strong support, although why the 100,000-year cycle dominates is still discussed ([[deep-time]]).
- **Tides.** The tide-raising force falls with the cube of distance, not the square. The Sun is 27 million times heavier but about 390 times farther, which makes its tidal effect a little under half the Moon's. Spring tides come when Sun and Moon pull along the same line, neap tides when they are at right angles.
- **Tidal evolution.** Friction from tides slows Earth's spin and pushes the Moon away. Laser ranging to mirrors left on the Moon by Apollo astronauts shows the distance grows by about 3.8 cm a year.
- **Eclipse geometry.** The Moon is about 400 times smaller than the Sun and about 400 times closer, so the two discs are nearly the same size in the sky (about half a degree). The Moon's orbit is elliptical, so some solar eclipses are total and others, when the Moon is farther, leave a ring of Sun (annular).
- **Prediction.** Modern eclipse tables use numerical solutions of the equations of motion, checked by laser ranging, and are accurate to seconds.

?? Why is the Moon's effect on tides bigger than the Sun's, even though the Sun is far heavier?
- The Moon is denser.
- *The tidal force falls with the cube of distance, and the Moon is much closer.
- The Sun's pull cancels out.
- Tides are caused by the Moon's light.
>> The distance dependence outweighs the mass difference, so the Moon wins by roughly a factor of two.

## 5
**Open problems in the field.**

- **How did the Moon form?** The leading account is a giant impact: a Mars-sized body (often called Theia) struck the young Earth about 4.5 billion years ago and the debris formed the Moon. A puzzle is that Moon rocks and Earth rocks have almost identical isotopes, which would not be expected if the Moon were mostly made of the impactor. Variants with faster-spinning Earth or vaporised mixing have been proposed, and none has won out.
- **Does the Moon keep Earth's tilt steady?** Laskar and colleagues (1993) found that, without a large Moon, a planet's tilt could wander chaotically. Later work by Lissauer, Barnes and Chambers (2012) found the wandering for an Earth with no Moon was much smaller than first thought. The consequences for climate and life remain a matter of discussion.
- **Ice-age pacing.** Milankovitch cycles explain the timing of glacial cycles, but not fully the strength of the response. Feedbacks from ice, dust and carbon dioxide are still being untangled ([[climate-change]]).
- **Length of the day through time.** Growth rings in fossil corals and records in rock layers suggest the day was shorter in the past. The details of how tidal friction varied through geological time are still debated.

Open: how the Moon formed, and how the Earth-Moon system keeps its long-term climate stable.

?? Which finding made some scientists doubt that the Moon is needed to keep Earth's tilt stable?
- The Moon is moving away.
- *Later simulations (Lissauer and colleagues, 2012) showed an Earth without the Moon would wobble much less than first thought.
- The tilt has been exactly 23.4° for ever.
- Eclipses have stopped.
>> Laskar's 1993 conclusion was revised, and the question is not settled.


@@ light-years
say: A light-year is the distance light travels in one year, about 9.5 million million kilometres, and because light takes time to arrive, looking far away means looking back in time.
mixup: A light-year is a unit of distance, not time. And "looking into the past" is not a poetic extra: the light from a distant star really left it long ago, so we see the star as it was then, not as it is now.
real: In 1838 the German astronomer Friedrich Bessel measured the tiny shift in the apparent position of the star 61 Cygni as Earth moved round the Sun, and from it found that the star was about 10 light-years away. It was the first reliable distance to a star other than the Sun, and it showed that the stars were incredibly far off, far beyond anything earlier astronomers could prove.

## 1
You see a flash of lightning, and a few seconds later you hear the thunder. Sound is slow, so the further away the lightning is, the longer you wait. You can count the seconds to tell how far away the storm is.

Light works the same way, only much faster. It crosses the room in a few billionths of a second, goes from the Moon to Earth in about one and a quarter seconds, and from the Sun in about eight minutes. So when you look at the Sun, you see it as it was eight minutes ago.

Stars are so far away that light needs years. The nearest star beyond the Sun is about four years away. So we say it is about four **light-years** away. A light-year is not a time; it is the distance light covers in a year. When you look at a star 100 light-years away, you are seeing light that left it 100 years ago. In this sense, the night sky is a picture of the past.

?? If a star is 50 light-years away, what do you see when you look at it?
- The star as it is right now.
- *The star as it was about 50 years ago.
- The star as it will be in 50 years.
- Nothing, because light cannot travel that far.
>> The light has been travelling for 50 years, so it shows the star as it was then.

## 2
A **light-year** is the distance light travels through empty space in one year: about $9.46 \times 10^{12}$ km, or nearly 9.5 million million kilometres.

Why use it? Ordinary units give silly numbers. The nearest star beyond the Sun, Proxima Centauri, is about 40 million million km away. In light-years it is 4.24. The Milky Way is about 100,000 light-years across ([[orders-of-magnitude]]).

**The speed of light** is the same for everyone and in all directions: about 300,000 km each second ([[em-light]], [[special-relativity]]). It is the fastest speed anything can have.

**What it gives us.**

- A distance and a delay in one number. A signal to a far spacecraft takes hours to arrive: more than 20 hours to the Voyager 1 probe.
- A way to compare sizes of galaxies and the universe ([[stars-galaxies]]). Andromeda, the nearest big galaxy, is about 2.5 million light-years away.

**What it is not.** It is not a unit of time, and it does not mean that the star has moved the way it appears. Stars move, too, so by the time the light reaches us the star has shifted.

**How to think about it.** Distance and time are bound together by one fixed speed. The farther the object, the older the picture. That is why astronomers say that a telescope is a time machine, and why finding the distance to something is the first step in understanding it ([[expanding-universe]]).

?? About how many years does light from the Andromeda galaxy take to reach us?
- 2.5 thousand years
- *2.5 million years
- 2.5 billion years
- 25 years
>> A distance of 2.5 million light-years means light has travelled for 2.5 million years.

## 3
**From speed to distance, by hand.** Distance = speed × time.

- One year is $365.25 \times 24 \times 3600 = 3.156 \times 10^7$ seconds.
- Light speed is $2.998 \times 10^8$ m/s.
- So one light-year is $2.998 \times 10^8 \times 3.156 \times 10^7 = 9.46 \times 10^{15}$ m $= 9.46 \times 10^{12}$ km.

**The Sun and the Moon.** Earth-Sun distance is $1.496 \times 10^{11}$ m. Time for light: $1.496 \times 10^{11} / 2.998 \times 10^8 = 499$ s, about 8 minutes 19 seconds. Moon: $3.84 \times 10^8 / 2.998 \times 10^8 = 1.28$ s.

**How do we find star distances? Parallax.** Hold a finger at arm's length and look at it with one eye, then the other. It seems to jump against the background. A nearby star shifts the same way when Earth moves from one side of its orbit to the other. If the star shifts by $p$ arcseconds (one arcsecond is 1/3,600 of a degree), its distance is

$$d = \frac{1}{p} \text{ parsecs}, \qquad 1 \text{ parsec} = 3.26 \text{ light-years.}$$

Proxima Centauri has $p = 0.768$ arcseconds. So $d = 1 / 0.768 = 1.30$ parsecs, and $1.30 \times 3.26 = 4.24$ light-years. The shift is tiny: about the width of a hair seen from nearly 20 metres away.

**Beyond parallax.** Past a few thousand light-years the shift is too small, so astronomers use "standard candles": objects of known true brightness. Compare that with how bright they look, and the distance follows ([[stars-galaxies]]).

?? A star has a parallax of 0.1 arcseconds. How far away is it?
- 0.1 parsecs
- *10 parsecs, about 33 light-years
- 100 parsecs
- 3.26 parsecs
>> $d = 1/p = 1/0.1 = 10$ parsecs, and $10 \times 3.26 \approx 33$ light-years.

## 4
**Under the hood (specialist).**

- **The distance ladder.** Each rung calibrates the next. Parallax gives distances to nearby stars; the space telescope Gaia has measured parallaxes of well over a billion stars, to precisions of tens of microarcseconds for the brightest. Next, Cepheid variable stars: Henrietta Leavitt (1912) found that the longer a Cepheid's pulse period, the brighter it truly is. Measure the period, know the true brightness, compare with the apparent brightness, and get the distance. Next, Type Ia supernovae, bright enough to be seen across billions of light-years. Finally, redshift of distant galaxies and the Hubble relation ([[expanding-universe]]).
- **Brightness and distance.** Apparent brightness falls with the square of distance: $F = L / 4\pi d^2$.
- **Redshift.** For nearby galaxies, $v = H_0 d$. For distant ones, "distance" needs care, because space expands while light travels: the light-travel time (lookback time), the distance when the light left, and the distance now are all different. A galaxy seen 13 billion years back is now much farther than 13 billion light-years.
- **Very large and small numbers.** Always work in powers of ten and check units ([[orders-of-magnitude]]).
- **Error sources.** Dust makes stars look dimmer and redder, which can be mistaken for greater distance. Cepheid stars of different metal content differ slightly. Crowding in the telescope image can blend stars together.

?? Why is the distance to a very remote galaxy now larger than the number of years its light has travelled, in light-years?
- Light slows down in space.
- *Space itself has expanded while the light was on its way.
- The galaxy is brighter than it looks.
- Light-years are not exact.
>> Expansion carries the galaxy away during the light's trip, so its present distance is bigger than the light-travel distance.

## 5
**Open problems in the field.**

- **The Hubble tension.** The expansion rate today, $H_0$, can be found two ways. The distance ladder (the SH0ES team led by Adam Riess) gives about 73 km/s per megaparsec. Fitting a model to the cosmic microwave background (Planck Collaboration, 2018) gives about 67.4. The gap is far larger than the stated errors. Riess and colleagues (2024) used the James Webb Space Telescope to check Cepheid measurements for blending errors and found no sign of the suspected bias. Freedman and colleagues, using a different rung (bright red-giant stars), have found values in between, so the dispute is not closed. Either some measurement has a hidden error, or the standard model of the universe is missing something.
- **Calibrating the first rung.** Gaia's parallax data is very good but has small systematic offsets that affect everything above them.
- **Beyond light.** Gravitational waves from merging neutron stars give distances without a ladder ("standard sirens"), but so far too few events exist to settle the tension ([[gravitational-waves]]).

Open: whether the tension reflects an error or new physics.

?? What is the Hubble tension?
- A disagreement over the speed of light.
- *Two ways of measuring today's expansion rate give values that differ by more than their stated errors.
- A mistake in the parallax formula.
- The fact that galaxies are far away.
>> Distance-ladder methods give about 73 and the microwave background gives about 67.4, in units of km/s per megaparsec.

@@ stellar-life
say: A star shines by fusing light atoms into heavier ones, holds itself up against its own gravity with the heat that fusion makes, and ends as a white dwarf, a neutron star or a black hole, depending on its mass.
mixup: A star is not burning like a fire. Nothing is oxidised. It is a vast ball of gas where nuclei are squeezed so hard and so hot that they join together. And the heaviest stars live the shortest lives, not the longest.
real: On 23 February 1987 a star in the Large Magellanic Cloud, about 168,000 light-years away, exploded as supernova 1987A. Hours earlier, detectors deep underground in Japan, the United States and Russia had recorded a burst of neutrinos, about two dozen in total, lasting around ten seconds. It was the first time neutrinos were seen from a supernova, and it matched theory: most of the energy of a collapsing star leaves as neutrinos.

## 1
Think of a campfire with a clever trick: the more it burns, the hotter the heart of it gets, and the hotter the heart, the harder the fire pushes outwards. Meanwhile the weight of all the logs presses inwards. The fire stays steady while those two forces balance.

A star works in the same way, except it is made of gas, and the weight pressing in is its own gravity. In the middle, hydrogen atoms are squeezed so tightly and become so hot that they fuse together into helium, releasing a great deal of energy. That energy pushes outwards and balances gravity.

This lasts a long time: about 10 billion years for a star like our Sun. But the fuel is finite. When the middle of the star runs low, the balance breaks. What happens next depends on how heavy the star is. A star like the Sun swells up, puffs off its outer layers and ends as a small, glowing, slowly cooling core. A much heavier one ends in a violent explosion.

?? What keeps a star from collapsing under its own weight?
- Its rotation alone.
- *The outward push of the heat and pressure from fusion in its core balances gravity.
- A hard solid surface.
- Magnetic fields from the planets.
>> A star is stable while fusion keeps its core hot enough to resist gravity.

## 2
A **star** shines because of **nuclear fusion** ([[fission-fusion]]). In the core of the Sun, about 15 million kelvin, four hydrogen nuclei join into one helium nucleus. The helium weighs slightly less than the four hydrogens; the missing 0.7% of mass is released as energy, according to $E = mc^2$.

**The balance.** Gravity pulls inwards; pressure from hot gas pushes outwards. This is called hydrostatic equilibrium. A star has a stable life when the two are equal ([[stars-galaxies]]).

**Life stages.**

1. **Birth**: a cloud of gas and dust collapses under gravity until the core is hot enough for fusion.
2. **Main sequence**: the long, steady phase, fusing hydrogen. The Sun has been here for about 4.6 billion years.
3. **Giant phase**: when hydrogen in the core is used up, the core shrinks and heats, and the outer layers swell.
4. **End**: depends on mass.
   - A star up to about 8 times the Sun's mass sheds its outer layers and leaves a **white dwarf**.
   - A heavier star ends in a **supernova** explosion, leaving a **neutron star** or a **black hole** ([[black-holes]]).

**Why it matters.** Stars make the heavier elements, and when they explode the atoms in our bodies and planets are scattered into space. The carbon in you was made in a star.

**How to think about it.** A heavy star has more fuel but uses it much faster, so it lives a shorter life. The story links gravity ([[gravity-orbits]]) with the energy locked in atoms.

?? Which star lives longer: one with 10 times the Sun's mass, or one with half the Sun's mass?
- The heavy one, because it has more fuel.
- *The light one, because the heavy star burns its fuel far faster.
- They live equally long.
- Neither ever runs out.
>> Brightness rises steeply with mass, so a heavy star uses up its fuel in millions of years, not billions.

## 3
**How much does the Sun lose each second? By hand.** The Sun's luminosity is $L = 3.8 \times 10^{26}$ W. Energy and mass are linked by $E = mc^2$, so the mass converted each second is

$$m = \frac{L}{c^2} = \frac{3.8 \times 10^{26}}{9.0 \times 10^{16}} \approx 4.2 \times 10^{9} \text{ kg}$$

which is about 4 million tonnes every second. The Sun's mass is $2 \times 10^{30}$ kg, so this is a small loss.

**How long can it last?** Suppose only the inner tenth of the Sun's mass is ever hot enough to fuse, and 0.7% of that mass becomes energy.

- Usable mass: $0.1 \times 2 \times 10^{30} = 2 \times 10^{29}$ kg.
- Energy available: $0.007 \times 2 \times 10^{29} \times 9 \times 10^{16} = 1.26 \times 10^{44}$ J.
- Time: $1.26 \times 10^{44} / 3.8 \times 10^{26} = 3.3 \times 10^{17}$ s, about 10 billion years.

**Heavier stars.** Luminosity rises roughly as mass to the power 3.5, while fuel rises as mass. So lifetime goes roughly as $M / M^{3.5} = M^{-2.5}$. A star 10 times the Sun's mass: $10^{-2.5} = 0.0032$, so about $0.0032 \times 10$ billion = 30 million years. A star with half the mass: $0.5^{-2.5} = 5.7$, so about 57 billion years in this estimate, longer than the age of the universe (13.8 billion years). Simple, but the pattern is right.

?? Using lifetime $\propto M^{-2.5}$, roughly how long does a star of 4 times the Sun's mass live, relative to the Sun's 10 billion years?
- About 40 billion years
- *About 0.3 billion years
- About 10 billion years
- About 4 billion years
>> $4^{-2.5} = 1/32 \approx 0.031$, so about 0.3 billion years.

## 4
**Under the hood (specialist).**

- **Structure.** Four equations: hydrostatic equilibrium ($dP/dr = -G m \rho / r^2$), mass continuity, energy generation and energy transport (by radiation or convection). Together with an equation of state and opacities, they are solved numerically to build stellar models.
- **Fusion chains.** In stars like the Sun, the proton-proton chain dominates. In stars heavier than about 1.3 solar masses, the CNO cycle, which uses carbon, nitrogen and oxygen as catalysts, takes over because it is far more sensitive to temperature. Later stages fuse helium into carbon (the triple-alpha process, which Fred Hoyle predicted needs an energy level in carbon, found at 7.65 MeV), then carbon, neon, oxygen and silicon in the heaviest stars. Fusion stops at iron, because fusing iron absorbs rather than releases energy.
- **Collapse.** When an iron core exceeds roughly the Chandrasekhar mass (about 1.4 solar masses for a white dwarf, with electron pressure supporting it), it collapses in a fraction of a second into a neutron star. The bounce and neutrinos power the explosion.
- **Remnants.** A neutron star has no support beyond neutron pressure above roughly two to three solar masses; beyond that, a black hole. White dwarfs cool for trillions of years.
- **Heavy elements.** Elements beyond iron come largely from neutron capture. The merger of neutron stars seen in 2017 ([[gravitational-waves]]) showed that such events make gold and other heavy elements.
- **Observation.** The Hertzsprung-Russell diagram plots brightness against surface temperature. Stars fall in clear groups: the main sequence, red giants, white dwarfs. Clusters, whose stars were born together, show their age by where the main sequence ends.

**Where AI meets it.** Astronomers have huge star catalogues, and the link here is data work. Machine learning is used to classify stars from their spectra and to estimate temperature, gravity and composition for millions of stars at once: The Cannon (Ness and colleagues, 2015) learned the link between spectra and stellar properties from a reference set of stars and applied it to many more ([[classification]], [[clustering]]). This is statistical fitting and is only as good as the labels used to train it. The physics of the star itself is still solved with the equations above.

?? Why does fusion in a massive star stop at iron?
- Iron is too rare.
- *Fusing iron absorbs energy rather than releasing it, so the core can no longer hold itself up.
- Iron is magnetic.
- Stars cannot get hotter than iron's melting point.
>> Iron has the most tightly bound nuclei; fusing beyond it costs energy.

## 5
**Open problems in the field.**

- **Which stars explode?** Simulations show that many collapsing cores stall unless neutrinos revive the shock. Whether all heavy stars explode, or some collapse straight into black holes with no bright supernova, is open. Adams and colleagues (2017) reported a star in a nearby galaxy that appeared to vanish with little display, a "failed supernova" candidate. Later analyses debated whether it fits that picture or was something obscured by dust or a merger.
- **What sets off type Ia supernovae?** These explosions of white dwarfs are used as distance markers ([[light-years]]), yet whether the white dwarf is fed by a normal star or merges with another white dwarf is unsettled.
- **Mixing and convection.** Stellar models treat the churning of gas with simple recipes. Three-dimensional simulations are showing these recipes miss things, which changes predicted ages and lifetimes.
- **The solar neutrino problem.** For decades fewer neutrinos arrived from the Sun than theory predicted. In 2001 the SNO experiment showed that neutrinos change type on the way, solving the puzzle and also confirming the Sun's core model.

**Where it meets AI.** Neural networks can speed up stellar-evolution calculations and fit large surveys, but the open question is the trust one: a trained network can fit the cases it has seen and silently fail on unusual stars.

Open: which stars become black holes, and how heavy elements are made in full.

?? What did the SNO experiment (2001) show about solar neutrinos?
- The Sun produces no neutrinos.
- *Neutrinos from the Sun change type on the way, so fewer of one type arrive; the Sun's core model was right.
- Neutrinos travel faster than light.
- The Sun is not powered by fusion.
>> The apparent shortage was explained by neutrino oscillation.

@@ stars-galaxies
say: Stars are huge balls of gas held together by gravity and lit by nuclear fusion, and galaxies are vast families of billions of stars, gas, dust and dark matter held together by gravity.
mixup: Stars do not all look the same colour or size, and they are not scattered evenly. And the "Milky Way" is not a thing in the sky beyond us: it is our own galaxy seen from inside, as a band of faint stars.
real: In 1923 and 1924 Edwin Hubble used the 100-inch telescope at Mount Wilson to find a Cepheid variable star in the Andromeda "nebula". Its pulse period told him how bright it truly was, so its dimness gave its distance, which was far outside the Milky Way. This showed that Andromeda was a galaxy of its own, and ended the argument about whether the Milky Way was the whole universe.

## 1
Look up on a clear night far from city lights. You will see thousands of stars as points. Each is a sun, many much bigger than ours, shrunk to a dot by distance. Some look reddish, some bluish-white. Hotter stars glow blue-white; cooler ones glow red, just as a poker goes from red to white as it heats up.

Across the sky runs a pale band, the Milky Way. It is made of so many stars that they blur together. We are inside a huge flat spiral of stars, and when we look along its flat disc we see them piled up.

Stars gather into huge families called **galaxies**. Ours holds hundreds of billions of stars. And beyond it are billions of other galaxies, each a vast island of stars, spread through space.

?? What is the pale band called the Milky Way?
- A cloud in Earth's atmosphere.
- *The glow of many distant stars in our own galaxy seen edge-on from inside.
- A river of gas near the Moon.
- A different universe.
>> We live inside a galaxy, and looking along its disc, we see countless stars blending together.

## 2
A **star** is a huge ball of hot gas, mostly hydrogen and helium, held together by gravity. Its core is so hot and dense that nuclei **fuse** ([[fission-fusion]]), releasing energy that makes it shine ([[stellar-life]]). The Sun is an ordinary star, about $2 \times 10^{30}$ kg, with a surface of about 5,800 K.

Stars differ in mass (from about a tenth to over a hundred times the Sun), temperature, colour and brightness. Mass decides almost everything else.

A **galaxy** is a system of stars, gas, dust and dark matter bound by gravity. They come in shapes: spirals (with arms, like ours), ellipticals (smooth balls) and irregulars. The Milky Way has a few hundred billion stars and is about 100,000 light-years across ([[light-years]]). Estimates of the number of galaxies in the observable universe run from hundreds of billions to around two trillion.

**Why it matters.** Studying stars tells us how elements are made and gives clues to the age of the universe, and star catalogues are used to guide spacecraft.

**How to think about it.** Gravity ([[gravity-orbits]]) builds the structure: gas clumps into stars, stars gather into galaxies, galaxies gather into clusters. Light is the messenger, and the distance to each object has to be found before anything else is understood ([[expanding-universe]]).

?? Why do some stars look blue and others red?
- Blue stars are closer.
- *Blue stars have hotter surfaces than red ones.
- Red stars are always smaller.
- The colour comes from the Earth's air only.
>> Surface temperature sets the colour of the light a star gives out.

## 3
**Brightness from size and temperature, by hand.** A star radiates power

$$L = 4\pi R^2 \sigma T^4$$

where $R$ is its radius, $T$ the surface temperature and $\sigma = 5.67 \times 10^{-8}$ W m⁻² K⁻⁴.

**The Sun.** $R = 6.96 \times 10^8$ m, $T = 5{,}772$ K.

- Power per square metre: $\sigma T^4 = 5.67 \times 10^{-8} \times (5772)^4 = 5.67 \times 10^{-8} \times 1.11 \times 10^{15} = 6.3 \times 10^{7}$ W/m².
- Area: $4\pi R^2 = 4\pi (6.96 \times 10^8)^2 = 6.1 \times 10^{18}$ m².
- $L = 6.3 \times 10^7 \times 6.1 \times 10^{18} \approx 3.8 \times 10^{26}$ W. This matches the Sun's measured output.

**Betelgeuse**, a red supergiant: radius about 800 times the Sun's, temperature about 3,600 K. Compare to the Sun:

$$\frac{L}{L_\odot} = \left(\frac{R}{R_\odot}\right)^2 \left(\frac{T}{T_\odot}\right)^4 = 800^2 \times \left(\frac{3600}{5772}\right)^4 = 640{,}000 \times 0.151 \approx 97{,}000.$$

It is cooler per square metre, but its area is so large that it outshines the Sun by about 100,000 times.

**Weighing a galaxy by rotation.** Stars at distance $r$ from a galaxy's centre orbit at speed $v \approx \sqrt{GM(<r)/r}$, where $M(<r)$ is the mass inside. If the mass were only the visible stars, speeds should drop far out. They do not, which points to unseen mass ([[dark-matter-energy]]).

?? Two stars are the same size, but one has twice the surface temperature of the other. How much more power does the hotter one radiate?
- 2 times
- 4 times
- 8 times
- *16 times
>> Power goes as $T^4$, and $2^4 = 16$.

## 4
**Under the hood (specialist).**

- **The Hertzsprung-Russell diagram.** Plot luminosity against surface temperature (or colour) and stars fall on a band, the main sequence, where hydrogen is being fused, with red giants above and white dwarfs below. It was the key to understanding stellar structure and evolution ([[stellar-life]]). A cluster's stars formed together, so the point where the main sequence bends off dates the cluster.
- **Composition.** Cecilia Payne (1925) showed from the spectra that stars are mostly hydrogen and helium. At first this was resisted, and the senior astronomer Henry Norris Russell, who reviewed her work, later reached the same conclusion himself (1929). Spectral lines tell temperature, composition, speed along the line of sight (Doppler shift, see [[doppler]]) and magnetic fields.
- **Binary stars** give masses directly, using Kepler's law.
- **Galaxies.** Hubble's 1926 classification sorts them by shape. Spirals have rotating discs, with newer stars in the arms. Ellipticals are older, redder and contain little gas. The centre of most large galaxies holds a supermassive black hole ([[black-holes]]). The Milky Way's is about four million solar masses.
- **Rotation curves.** Vera Rubin and Kent Ford (1970) measured how fast gas in Andromeda orbits at different radii and found flat curves, as did many later studies. The usual explanation is a halo of unseen dark matter ([[dark-matter-energy]]).
- **Large surveys.** Gaia, the Sloan Digital Sky Survey and the Rubin Observatory image billions of objects, and the catalogues are now too big for hand inspection.

**Where AI meets it.** This is a clear, real connection. Galaxy shape was long classified by eye. Galaxy Zoo (started 2007) used volunteers to label hundreds of thousands of images, and those labels then trained neural networks: Dieleman, Willett and Dambre (2015) won a challenge on the Galaxy Zoo labels with convolutional networks that predicted how volunteers would classify new galaxies ([[cnn-architectures]], [[convolution]], [[classification]]). The same approach finds rare objects such as gravitational lenses. The analogy is limited: the networks reproduce human labels, so they inherit the labelling choices of the volunteers.

?? What did flat galaxy rotation curves suggest?
- Stars in galaxies do not move.
- *There is more mass in galaxies than the visible stars and gas, as if in an unseen halo.
- Gravity stops working far out.
- Galaxies are not spinning.
>> Orbital speeds stay high far out, which needs extra gravitational pull.

## 5
**Open problems in the field.**

- **What is dark matter?** The rotation curves, gravitational lensing and the way galaxy clusters move all point to extra mass, but it has not been identified in a lab. Modified gravity, such as MOND (Milgrom, 1983), explains many galaxy rotation patterns with no dark matter, but has more trouble with clusters and the cosmic microwave background ([[dark-matter-energy]]).
- **How did the first galaxies form?** The James Webb Space Telescope found bright, compact galaxies surprisingly early in cosmic history. Some early results suggested galaxies so massive that standard theories had trouble; Labbé and colleagues (2023) reported such candidates, but later spectra and re-estimates of the stellar masses reduced several of those estimates. The discussion is on how fast stars can form, not on whether the standard model has failed.
- **Feedback.** Exploding stars and black holes blow gas out of galaxies, regulating star formation. Simulations include this by recipes, and getting realistic galaxies from first principles is unsolved.
- **How many galaxies are there?** Counts depend on how faint ones are included, and estimates have been revised.

**Where it meets AI.** With surveys producing far more data than people can inspect, machine learning is now routine for finding and sorting objects. The open question is how to trust classifications for objects unlike the training set, and how to make models that reveal new kinds of object instead of repeating old labels.

Open: what dark matter is, and how the first stars and galaxies grew so fast.

?? What did Dieleman, Willett and Dambre (2015) show?
- That galaxies cannot be classified.
- *That neural networks trained on volunteers' Galaxy Zoo labels could predict how new galaxy images would be classified.
- That Andromeda is a nebula.
- That volunteers outperform all computers.
>> Convolutional networks learned the volunteers' classifications from the images.


@@ telescopes
say: Telescopes gather light of every wavelength, from radio waves to gamma rays, and each kind of light shows a different side of the universe: cool gas, hot gas, dust, stars, and violent events.
mixup: A telescope's main job is not to magnify. It is to collect more light than an eye can, and to sharpen the detail. And an image in "false colour" is not fake: the colours are chosen to show light our eyes cannot see.
real: In the early 1930s Karl Jansky, an engineer at Bell Telephone Laboratories in New Jersey, was tracing the source of static on radio links. He built a rotating aerial and found a faint hiss that repeated every 23 hours and 56 minutes, which is the time the stars take to go round the sky. It was coming from the Milky Way, from the direction of Sagittarius. It was the first detection of radio waves from beyond Earth, and the start of radio astronomy.

## 1
Hold your hands out to a campfire at night. You feel warmth, which your skin senses but your eyes cannot see. The fire is giving off light you cannot see as well as light you can. Snakes called pit vipers sense heat to hunt in the dark. A bee sees ultraviolet patterns on flowers that we cannot.

The sky is the same. Stars and gas shine in many kinds of light, from long radio waves to short X-rays. Our eyes see only a thin slice in the middle. A **telescope** is a bucket for light: a large mirror or dish that gathers far more than a pupil can and brings it to a focus. Astronomers build different telescopes for different kinds of light.

Looking in a different kind of light shows different things. Cold clouds of gas glow in radio. Dust that hides stars from our eyes glows in infrared. Gas swirling around a black hole is so hot that it shines in X-rays. Only by putting these together do we see the whole picture.

?? Why do astronomers look at the same sky in radio, infrared and X-rays?
- To make the picture bigger.
- *Different kinds of light come from different things, so each shows something the others miss.
- Because visible light is not real light.
- Because it is cheaper.
>> Temperature and process decide what kind of light an object gives out.

## 2
Light is a wave, and its **wavelength** sets what we call it ([[em-spectrum-bands]]): radio, microwave, infrared, visible, ultraviolet, X-ray, gamma ray, from longest to shortest.

**What each shows.**

- **Radio**: cold hydrogen gas, magnetised plasma, the leftover glow of the Big Bang, and the spinning neutron stars called pulsars.
- **Infrared**: warm dust, newborn stars hidden in clouds, and very distant galaxies whose light has been stretched ([[expanding-universe]]).
- **Visible**: stars and their surfaces.
- **Ultraviolet and X-ray**: hot gas, star explosions and matter falling onto black holes ([[black-holes]]).
- **Gamma rays**: the most violent events.

**Two jobs of a telescope.** *Collect* light: a bigger mirror gathers more, so faint things become visible. *Resolve* detail: a bigger mirror, or one using shorter waves, sees finer detail. Mirrors and lenses use reflection and refraction to bring light to a point ([[reflection-refraction]]).

**Why some telescopes are in space.** The air blocks most X-rays, gamma rays and much infrared and ultraviolet light, and it blurs visible light. Radio waves and visible light get through, so these can be observed from the ground.

**Why it matters today.** Telescopes on the ground and in space, such as radio dishes and infrared space observatories, reveal gas, dust and hot objects that visible light misses. They are also how we study planets around other stars ([[exoplanets]]) and measure the distance to far galaxies ([[light-years]]).

?? Why are X-ray telescopes put in space?
- Space is closer to the stars.
- *The atmosphere blocks X-rays before they reach the ground.
- X-rays are too bright for Earth.
- They work better when it is cold.
>> The air absorbs most X-ray and gamma-ray light.

## 3
**How sharp can a telescope see? By hand.** Waves spread out when they pass an opening, which limits sharpness. The smallest angle a telescope of diameter $D$ can separate at wavelength $\lambda$ is about

$$\theta \approx 1.22\,\frac{\lambda}{D} \text{ radians.}$$

One radian is about 206,265 arcseconds.

| Telescope | $D$ | $\lambda$ | $\theta$ |
|---|---|---|---|
| Hubble (visible) | 2.4 m | 550 nm | $1.22 \times 5.5\times10^{-7} / 2.4 = 2.8 \times 10^{-7}$ rad $\approx 0.06''$ |
| Single radio dish | 100 m | 21 cm | $1.22 \times 0.21 / 100 = 2.6 \times 10^{-3}$ rad $\approx 530'' \approx 9'$ |

The radio dish is huge and still sees blurrier than a small visible telescope, because radio waves are about 400,000 times longer.

**The fix: combine telescopes.** Dishes spread over a large distance work together as one telescope as wide as the separation. This is **interferometry**. The Event Horizon Telescope linked dishes across Earth, with a separation of about 12,700 km, at $\lambda = 1.3$ mm:

$$\theta \approx 1.22 \times \frac{1.3\times10^{-3}}{1.27\times10^{7}} = 1.25 \times 10^{-10} \text{ rad} \approx 26 \text{ microarcseconds.}$$

That is enough to pick out an object about 5 centimetres across on the Moon, and enough to see the shadow of a black hole in another galaxy.

**Why colour follows temperature (Wien's law).** The peak wavelength is $\lambda_{\max} = 2.9 \times 10^{-3} \text{ m K} / T$. The Sun, 5,800 K: 500 nm, visible. A person, 310 K: about 9.4 micrometres, infrared. Cold dust at 30 K: about 97 micrometres, far infrared. Gas of 10 million K: 0.29 nm, X-ray.

?? A telescope observes at twice the wavelength but has the same diameter. What happens to its sharpness?
- It doubles.
- *Its smallest resolvable angle doubles, so it sees less detail.
- It stays the same.
- It becomes perfect.
>> $\theta$ is proportional to $\lambda/D$, so longer waves give blurrier images.

## 4
**Under the hood (specialist).**

- **Light collection.** Gathering power goes with area, $D^2$. The James Webb Space Telescope has a 6.5 m mirror in 18 gold-coated beryllium segments, with about 25 m² of collecting area, nearly six times Hubble's 4.5 m².
- **Cooling.** Infrared telescopes have to be cold, or their own heat swamps the signal. Webb sits near the Sun-Earth L2 point, about 1.5 million km away, behind a five-layer sunshield, with its mid-infrared instrument cooled to below 10 K.
- **X-rays.** These pass through ordinary mirrors. Chandra uses nested mirrors at grazing angles, which skip the rays towards a focus like stones on water.
- **Gamma rays.** These cannot be focused. Instruments such as Fermi record individual photons and the direction they came from.
- **Adaptive optics.** Ground telescopes measure the blurring of the air many times a second, using a real or laser guide star, and bend a deformable mirror to cancel it.
- **Detectors.** CCDs, and in the radio, receivers that record the wave's phase. Interferometers combine signals with exact time stamps from atomic clocks, then correlate the recordings by computer.
- **Noise.** Everything has a background: sky glow, detector noise, cosmic rays. Detection is a question of signal against noise ([[noise-signal]]).
- **Surveys.** Instruments such as Gaia and the Vera Rubin Observatory now scan the whole sky repeatedly and make catalogues of billions of objects.
- **Multi-messenger astronomy.** Telescopes now work alongside non-light detectors: neutrinos, cosmic rays and gravitational waves ([[gravitational-waves]]).

**Where AI meets it.** The EHT does not take a picture in one exposure. It records sparse measurements, and an algorithm has to infer an image from them, which is a classic [[inverse]] problem with many images that fit the data. The 2019 image of M87* was made with several imaging methods compared in blind tests. Medeiros and colleagues (2023) later applied a machine-learning method, PRIMO, trained on simulated black-hole images, to fill the gaps in the measurements and produce a sharper ring. It is a fair question how much of a sharpened ring comes from the data and how much from the training images, a worry shared by all learned image reconstruction.

?? What is interferometry?
- Using one very big mirror.
- *Combining signals from telescopes far apart so they act like one telescope as wide as their separation.
- Filtering out the Sun.
- Taking photos at night only.
>> Resolution depends on the baseline between the dishes.

## 5
**Open problems in the field.**

- **Seeing the first light.** The James Webb Space Telescope (first images July 2022) is finding galaxies very early in the universe. Working out their masses and ages from infrared light alone has proved hard, and results have been revised.
- **Bigger and sharper.** The Extremely Large Telescope in Chile, with a 39 m mirror, and the Square Kilometre Array of radio dishes and antennas are being built. Both are expensive and complex, and decisions about what to observe first will shape a generation of astronomy.
- **Interference.** Thousands of satellites leave trails in images and radio noise from satellites and phones can swamp faint signals. Protecting radio-quiet sites and sky is a live international discussion.
- **New eyes.** The Event Horizon Telescope Collaboration (2019) imaged the shadow of the black hole in M87, and (2022) of the one at the centre of our galaxy. Pushing to movies of gas falling in needs more dishes, including in space.
- **Space-based gravity waves.** ESA's LISA mission, adopted in 2024 for launch in the 2030s, will extend the reach of gravitational-wave astronomy to lower frequencies ([[gravitational-waves]]).

**Where it meets AI.** Telescopes produce more data than people can look at, so the questions are now about learning from it without fooling ourselves: how to check that a "sharpened" image is faithful, how to search for objects no one has imagined, and how to know when a learned model is outside its range.

Open: how to make and trust images built partly from priors, and how to share the sky fairly.

?? What does the Event Horizon Telescope do?
- It images black holes by flying close to them.
- *It links radio dishes across Earth so that together they can see details small enough to show a black hole's shadow.
- It listens for gravitational waves.
- It measures the age of the Sun.
>> The long baseline gives microarcsecond resolution.

@@ exoplanets
say: Planets around other stars are found indirectly, by watching a star dim slightly as a planet crosses its face or wobble slightly as a planet tugs on it.
mixup: Almost no exoplanets are seen directly. We find them from what they do to starlight. Also, the first ones found were not like Earth: they were giants circling very close to their stars, because those are the easiest to detect.
real: In October 1995 Michel Mayor and Didier Queloz, at the University of Geneva, announced a planet orbiting the Sun-like star 51 Pegasi. It had at least about half the mass of Jupiter but went round its star in only 4.2 days, far closer than Mercury is to the Sun. Nobody expected such a planet. The pair shared the 2019 Nobel Prize in Physics for the discovery. Planets had already been found around a pulsar (Wolszczan and Frail, 1992), but 51 Peg b was the first around a star like ours.

## 1
Stand in front of a lamp at night and have a friend walk a small ball slowly across in front of it. You would not see the ball itself, since the glare is too bright, but you would see the lamp dim for a moment. If you saw the dimming repeat every minute, you would know a ball was going round.

That is the simplest way astronomers find **planets around other stars**, called **exoplanets**. A telescope watches a star for months or years, measuring its brightness very precisely. If a planet passes across the star's face, the star dips by a tiny, regular amount.

There is a second trick. A planet pulls on its star, so the star wobbles a little, like a dog on a lead pulling the walker. The wobble shifts the colour of the starlight a tiny bit towards blue, then red, again and again. Seeing that tells us a planet is there.

Using these tricks, more than 6,000 planets have now been found.

?? How can astronomers find a planet too faint to see?
- By looking for its reflected moonlight.
- *By watching for a regular dip in the star's brightness or a small wobble in its motion.
- By sending a probe.
- By listening for radio from its cities.
>> The planet's effect on its star is visible even when the planet is not.

## 2
An **exoplanet** is a planet outside the Solar System, orbiting another star. Main ways to find them:

- **Transit**: the planet crosses in front of its star, dimming it slightly. This has found most of the known planets. It gives the planet's size.
- **Radial velocity (the wobble)**: the star moves a little towards and away from us, and its light shifts by the Doppler effect ([[doppler]]). It gives the planet's minimum mass.
- **Direct imaging**: blocking the star's glare to photograph young, hot, widely spaced giants.
- **Microlensing**: a planet's gravity briefly boosts the light of a background star ([[general-relativity]]).

**What has been found.** Hot Jupiters (giants very close in), "super-Earths" and "mini-Neptunes" (between Earth and Neptune in size, which our Solar System lacks), and compact systems like TRAPPIST-1, with seven Earth-sized planets round a small, cool star. Our own system, with small planets close in and giants farther out, is just one pattern ([[solar-system]]).

**Why it matters.** Space telescopes and ground surveys have found thousands of planets, and astronomers now study the air of some to ask if any could hold life.

**How to think about it.** Detection is a game of signal against noise, with each method favouring certain planets. What we have found is not what is out there, but what we are best at finding. To read a planet's air, astronomers use the same telescopes and light-splitting methods used on stars ([[telescopes]]).

?? Why were the first exoplanets found mostly big and close to their stars?
- Big close-in planets are the most common.
- *They are the easiest to detect, because they cause the largest dips and wobbles, and repeat often.
- Small planets do not exist.
- Giants only form near stars.
>> Methods are biased towards planets that tug hard or block a lot of light, on short orbits.

## 3
**Transit depth, by hand.** The dip in brightness is the fraction of the star's disc that the planet covers:

$$\text{depth} = \left(\frac{R_p}{R_s}\right)^2.$$

- Jupiter-sized planet crossing a Sun-like star: $R_p / R_s \approx 0.10$, depth $= 0.01$, a 1% dip.
- Earth crossing the Sun: $6{,}371 / 696{,}000 = 0.00915$, depth $= 8.4 \times 10^{-5}$, about 0.008%, a dip of 84 parts per million.

That is why finding Earth-sized planets needs a telescope in space, above the air's twinkling.

**Chance of alignment.** The orbit must be edge-on to us. The chance is about $R_s / a$. For the Earth and Sun: $6.96 \times 10^8 / 1.496 \times 10^{11} = 0.0047$, under half of one percent. So to find a few planets, you must watch tens of thousands of stars. Kepler monitored about 150,000 stars for four years.

**The wobble.** Momentum balance: $M_s v_s = M_p v_p$. Jupiter moves at 13.1 km/s around the Sun, and its mass is $9.55 \times 10^{-4}$ of the Sun's, so the Sun's speed is $9.55 \times 10^{-4} \times 13{,}100 \approx 12.5$ m/s. For Earth: $3.0 \times 10^{-6} \times 29{,}800 \approx 0.09$ m/s, about 9 cm per second: slower than a crawling baby. Spectrographs can reach about a few tenths of a metre per second at best, which is why Earth-twins are at the edge.

?? A planet's radius is one fifth of its star's. What is the transit depth?
- 20%
- *4%
- 5%
- 25%
>> $(1/5)^2 = 1/25 = 0.04$.

## 4
**Under the hood (specialist).**

| Method | Gives | Favours | Main limits |
|---|---|---|---|
| Transit | Radius, period | Big planets, close in, edge-on | Needs alignment; false alarms from binary stars |
| Radial velocity | Minimum mass ($M \sin i$), orbit shape | Heavy planets, close in | Star's own jitter; needs bright stars |
| Imaging | Light from the planet itself | Young, hot, far out giants | Needs very strong glare suppression |
| Microlensing | Mass, distance from star | Planets 1 to 5 AU, far away | One-off events, cannot repeat |
| Astrometry | True mass | Giants far from the star | Needs tiny position shifts; Gaia is now adding |

- **Density.** A planet seen by both transit and wobble has a size and a mass, so a density: rocky, watery or gassy. Many "super-Earths" are not rocky at all.
- **Atmospheres.** During transit, starlight filters through the planet's air, and gases absorb particular wavelengths. The signal is tiny: a few parts in ten thousand at most, so the star must be bright. The James Webb Space Telescope detected carbon dioxide in the air of the hot giant WASP-39b in 2022 (Transiting Exoplanet Early Release Science team).
- **Statistics.** The "radius valley", a gap in planet sizes around 1.5 to 2 Earth radii (Fulton and colleagues, 2017), suggests that some planets lose their gas to their star's heat.
- **False positives.** Eclipsing binaries, background stars and stellar spots can fake a dip. Teams check by following up with a second method.

**Where AI meets it.** There is a clear, real link. Kepler produced light curves of vast numbers of stars. Shallue and Vanderburg (2018) trained a convolutional neural network ([[cnn-architectures]], [[time-series]]) on tens of thousands of labelled signals, to tell real planet transits from false alarms. It then found two planets that human searches had missed, Kepler-90i (making Kepler-90 the first known system with eight planets) and Kepler-80g. The network is a classifier; the planets were still confirmed using standard methods and extra checks. The analogy to "learning from labels" is tight, but the training labels came from earlier human judgement, so the network inherits its blind spots ([[classification]], [[detection]]).

?? Why is the mass from the wobble method called a "minimum mass"?
- Planets are always light.
- *We do not know the tilt of the orbit, and the wobble we see shrinks if the orbit is not edge-on, so the true mass can only be larger.
- The star's mass is unknown.
- The wobble measures planets only at their smallest.
>> The method measures $M \sin i$; without the tilt $i$ we only get a lower limit.

## 5
**Open problems in the field.**

- **Is there life?** The James Webb Space Telescope has begun to study small planets. Madhusudhan and colleagues (2023) reported methane and carbon dioxide in the air of the "hycean" candidate K2-18b, and later a hint of a molecule made on Earth by living things, dimethyl sulphide. Other teams re-analysed the data and found the evidence weak or not significant. This is a case of how hard a claim of life is, and the right standard is much debated.
- **Do rocky planets round red dwarfs keep air?** Red dwarfs are the commonest stars, and their flares may strip air from close planets. Observations of TRAPPIST-1 b (Greene and colleagues, 2023) found no sign of a thick atmosphere, and the question remains open for its cooler sisters.
- **How do planetary systems form?** Hot Jupiters probably moved inwards, but how, and why so many systems are packed with planets of intermediate size unlike ours, is not settled ([[solar-system]]).
- **How common are Earth-like worlds?** Estimates of how many Sun-like stars have an Earth-sized planet in the habitable zone vary a lot, because the signals are at the limit of what Kepler could see.

**Where it meets AI.** As surveys grow, machine-learning classifiers triage candidates, and the open issue is calibration: knowing how many true planets are missed and how many false ones get through, which sets the statistics of how common planets are.

Open: whether any exoplanet shows signs of life, and what the typical planetary system looks like.

?? What did Shallue and Vanderburg (2018) do?
- Discovered the first planet outside the Solar System.
- *Trained a neural network to tell real planet transits from false alarms in Kepler data and found two planets that earlier searches missed.
- Sent a probe to Kepler-90.
- Measured the mass of Earth.
>> Their classifier found Kepler-90i and Kepler-80g in data already searched by other methods.

@@ special-relativity
say: The laws of physics and the speed of light are the same for everyone moving at steady speed, which forces time and space measurements to depend on how fast you move, and nothing can outrun light.
mixup: Relativity does not say that "everything is relative". It says the speed of light is the same for all observers, and that some things, such as the order of distant events or the length of a ruler, depend on the observer. Other things, such as the spacetime interval and the laws of physics, are the same for all.
real: In 1971 Joseph Hafele and Richard Keating flew four caesium atomic clocks round the world on commercial airliners, once eastward and once westward, and compared them with clocks that stayed at the US Naval Observatory. The flown clocks differed from the ground clocks by amounts of the order of a hundred nanoseconds, in the direction and size that relativity predicted, once the effect of gravity on clocks (from general relativity) was included.

## 1
Throw a ball forward from a moving train, and a person on the platform sees the ball moving at the train's speed plus the throw. That feels like common sense.

Now switch on a torch on the train. The beam leaves at the speed of light. You would expect the person on the platform to see the beam going at the speed of light plus the train's speed. But every measurement ever made says they do not. Everyone, moving fast or slow, finds light going at exactly the same speed.

Einstein saw in 1905 that if that is true, something else has to give. What gives is time and distance. A clock on a very fast train ticks slower, as seen from the platform, and the train gets shorter. The effects are only large at speeds close to that of light, so we never notice them walking about.

This is **special relativity**.

?? Why does a clock on a very fast spacecraft tick slower than one on Earth, from Earth's view?
- The clock is broken by the speed.
- *Light always travels at the same speed for everyone, which forces moving clocks to run slower as seen by an observer who is not moving with them.
- Engines slow down time.
- The spacecraft is heavier.
>> The constant speed of light means time itself is measured differently by observers in relative motion.

## 2
**Special relativity** rests on two postulates:

1. The laws of physics are the same for all observers moving at constant velocity.
2. The speed of light in empty space is the same for all such observers, about 300,000 km/s ([[em-light]]).

From these, with some algebra, follow the strange results.

- **Time dilation**: a moving clock runs slow, as seen by someone not moving with it.
- **Length contraction**: a moving object is shorter along its direction of motion.
- **Relativity of simultaneity**: two events that are simultaneous for one observer need not be for another moving past.
- **Speed limit**: nothing with mass can reach the speed of light, and no information can travel faster.
- **Mass and energy**: $E = mc^2$.

It changes how speeds and times are compared between moving observers ([[speed-velocity]]). At everyday speeds, the effects are far too small to see, and the old rules work.

**Why it matters.** Satellite navigation has to allow for relativity to stay accurate, and particle accelerators are built using its rules.

**What it is not.** It is not about observers being "wrong". Each observer's measurements are right in their own frame, and the rules connecting frames are exact. It covers steady motion only; the full theory with gravity and acceleration is general relativity ([[general-relativity]]).

**How to think about it.** Space and time are two parts of one four-dimensional thing, spacetime. Motion rotates how we split it into "space" and "time". The speed of light is the conversion factor between them.

?? Does special relativity say a ruler in motion looks shorter, or is it just an illusion?
- It is only an optical illusion.
- *Each observer measures a moving ruler to be shorter along its direction of motion, and the rules linking observers are exact.
- Rulers shrink when pushed.
- Only slow rulers shrink.
>> Length contraction is a result of measurement in different frames, not a trick of sight.

## 3
**Time dilation, by hand.** The factor is

$$\gamma = \frac{1}{\sqrt{1 - v^2/c^2}}.$$

A clock moving at speed $v$ ticks slower by this factor, as seen by someone at rest.

| Speed | $v^2/c^2$ | $\gamma$ |
|---|---|---|
| 0.1 c | 0.01 | 1.005 |
| 0.6 c | 0.36 | 1.25 |
| 0.8 c | 0.64 | 1.667 |
| 0.9 c | 0.81 | 2.294 |
| 0.99 c | 0.9801 | 7.09 |

At 0.6c, $\sqrt{1 - 0.36} = 0.8$, so $\gamma = 1.25$. A spacecraft going at 0.6c to a star 3 light-years away takes $3 / 0.6 = 5$ years by Earth's clocks. The crew's clocks run slower: $5 / 1.25 = 4$ years.

**A real check: cosmic-ray muons.** Muons made high in the atmosphere live only about 2.2 microseconds on average. Moving at about 0.99c, they would travel $0.99 \times 3.0\times10^8 \times 2.2\times10^{-6} \approx 650$ m before decaying. Made 15 km up, almost none should reach the ground: $15{,}000/650 \approx 23$ lifetimes, a survival chance of $e^{-23}$, about $10^{-10}$.

With time dilation, $\gamma = 7.09$, their lifetime in our frame is 15.6 microseconds and they travel about 4.6 km. Then $15{,}000 / 4{,}600 \approx 3.2$ lifetimes, and the survival chance is $e^{-3.2} \approx 4\%$. Detectors at ground level do see them in numbers, as predicted. In the muon's own frame, the same fact reads differently: the 15 km of air is contracted to about 2.1 km.

?? A clock moves at 0.8c. By what factor does it run slow?
- 0.8
- 1.25
- *1.67, since $\gamma = 1/\sqrt{1 - 0.64} = 1/0.6$
- 8
>> $1 - 0.64 = 0.36$, its square root is 0.6, and $1/0.6 = 1.667$.

## 4
**Under the hood (specialist).**

- **Lorentz transformation.** For motion along $x$ at speed $v$: $x' = \gamma(x - vt)$, $t' = \gamma(t - vx/c^2)$. The quantity $s^2 = c^2 t^2 - x^2$ is the same in every frame (the interval), so time-like separated events keep their order and cause-and-effect is safe.
- **Velocity addition.** $u' = \dfrac{u + v}{1 + uv/c^2}$. Two speeds of 0.6c add to $1.2/1.36 = 0.88c$, never above $c$.
- **Four-vectors.** Energy and momentum form one four-vector with $E^2 = (pc)^2 + (mc^2)^2$. A light particle has $E = pc$. The LHC accelerates protons to 6.5 TeV, which is a $\gamma$ of about 6,900.
- **Twin paradox.** The twin who turns round is not in a single inertial frame, so their path through spacetime is shorter, and they age less. There is no real paradox.
- **Satellite navigation.** GPS satellites move at about 3.9 km/s, which makes their clocks run slow by about 7 microseconds a day by special relativity. Gravity (general relativity) makes them run fast by about 45 microseconds a day. The net is about 38 microseconds a day. Uncorrected, position errors would grow by about 10 km a day.
- **Tests.** Michelson and Morley (1887) found no sign of a medium for light; later experiments confirmed time dilation in storage rings and in atomic clocks, and limit any directional dependence of light speed to extremely small values.

**Where AI meets it.** The link is specific. In collider physics, the quantities measured, such as jets of particles, transform under Lorentz transformations. Bogatskiy and colleagues (2020) built a neural network whose layers respect the Lorentz group, so it cannot be fooled by merely viewing an event from a boosted frame, and tested it on tagging top quarks. This is an example of building a known symmetry into a model ([[symmetry-conservation]]). The idea is borrowed from physics rather than special relativity explaining how AI works, and the reported gain was competitive accuracy with far fewer learnable parameters than some other designs.

?? Why can two speeds of 0.6c not add up to 1.2c?
- Because speeds only add when they are equal.
- *The relativistic addition rule divides by $1 + uv/c^2$, giving about 0.88c, below the speed of light.
- Because light slows down.
- It can: 1.2c is allowed.
>> The sum is $1.2/(1 + 0.36) = 0.88$.

## 5
**Open problems in the field.**

- **Is Lorentz symmetry exact?** Several attempts at quantum gravity allow tiny breaking of Lorentz symmetry at the Planck scale. Observations of photons of different energies from distant gamma-ray bursts, such as GRB 090510 seen by the Fermi telescope (Abdo and colleagues, 2009), show no sign of an energy-dependent light speed at levels that would test models linear in energy. Nothing has been found; limits keep tightening.
- **A cautionary tale.** In 2011 the OPERA experiment reported neutrinos that seemed to arrive about 60 nanoseconds earlier than light would over 730 km. Within months, the team traced the result to a loose fibre-optic connection and a clock fault, and other experiments, ICARUS among them, found speeds consistent with light. The episode shows how extraordinary claims are checked.
- **Relativity and quantum theory.** Entangled particles show correlations that seem to be instantaneous, yet cannot be used to send a signal. Reconciling the two pictures, and combining relativity with gravity at the quantum level, is the biggest open problem ([[general-relativity]]).
- **Foundations.** Whether "now" has any meaning for the universe as a whole, and whether time is basic or emergent, is a question for philosophers as well as physicists, with several positions and no consensus.

Open: whether spacetime has a smallest scale, and whether Lorentz symmetry survives it.

?? What did the OPERA neutrino anomaly of 2011 turn out to be?
- Proof that neutrinos beat light.
- *An instrument error, traced to a loose fibre connection and a clock problem.
- A discovery of a new particle.
- A hoax.
>> Later checks showed neutrino speed consistent with the speed of light.

