@@ cooling
say: Every watt a chip draws ends up as heat, so a data centre is a machine for moving heat out, and the choice between air, liquid or even radiation into space is set by how much heat each rack makes.
mixup: Cooling does not make heat disappear or "use up" electricity. All the power goes in and all of it comes out as heat; cooling only moves that heat somewhere else, and in space the only place to move it is by glowing.
real: NASA's International Space Station has to throw away all the heat made by its crew and equipment, and it does so with a thermal control system whose published design capacity is about 70 kW. Water loops inside the modules pick up the heat, pass it to two external loops of ammonia (about 35 kW each), and the ammonia carries it to large radiator panels that shed it into space. It is a working, documented example of liquid cooling plus radiation, and 70 kW is less than the heat from a single 100 kW AI rack.

## 1
Hold a hot cup of tea in your hands. The cup warms your fingers and the tea slowly cools. The heat did not vanish: it moved from the tea to the cup, to your hands and to the room.

A computer chip is a very small, very busy heater. Every bit of electricity it uses ends up as warmth, whether it is doing maths or sitting still. If the warmth is not carried away, the chip gets hotter, slows itself down to protect itself, and in the end can break.

So the real job is a delivery job. Heat needs a vehicle to carry it from the chip to somewhere cool. Air can be the vehicle: that is the fan in your laptop. Water can be a better one: it carries far more heat per litre. And in space, with no air or water at all, the heat has to leave as a faint glow.

Getting heat out of a building full of chips is called **cooling**, and in big AI data centres it has become one of the main design problems.

?? A chip uses 700 watts of electricity. Where does that energy go?
- It is stored inside the chip.
- It turns into the thinking the chip does, and disappears.
- *Almost all of it leaves as heat, which has to be carried away.
- It is sent back to the power station.
>> The energy cannot be destroyed, and a chip stores almost none of it, so nearly all of it ends up as heat.

## 2
**Cooling** is the removal of the heat that electrical equipment makes. The key fact is simple: the electrical power going into a chip equals the heat power coming out, apart from a tiny amount carried away in signals. A [[gpu]] drawing 700 W makes 700 W of heat. If it does not leave, the chip warms until it throttles, which means it deliberately slows down, or fails.

**Why it matters.** Heat is one of the limits on how densely chips can be packed. Squeezing more processors into a rack makes more heat in the same space. Modern AI [[clusters]] fill a rack with 100 kW or more of heat (NVIDIA's GB200 NVL72 rack is about 120 kW), several times more than the roughly 20 kW of older racks, and a whole site can use 100 MW ([[datacentres]], [[energy]]).

**Where heat comes from.** Every time a [[transistors|transistor]] switches, a little charge moves and a little energy turns into warmth. Billions of switches a billion times a second add up. Memory ([[hbm]]) sits stacked right next to the processor and adds its own heat, and so do the links between chips ([[interconnects]]).

**What it is not.** Cooling is not a way of saving electricity, and it does not remove energy: the heat still ends up in the outside air, a river or space. A cooler chip does not need less power for the same work; it just stays within its safe temperature.

**How to think about it.** Think of heat as a flow you must match, like water through a pipe. Three questions cover almost everything: how many watts must leave, what carries them (air, water, radiation), and what is the temperature difference you have to work with. Chips have a maximum safe temperature set by the maker (check the data sheet), so there is only a limited gap between the chip and the cooler air or water outside. Everything in the next depths is a way of answering those three questions. The more energy a rack uses ([[energy]]), the more the carrier has to do.

?? Why are modern AI racks harder to cool than older server racks?
- They run at colder temperatures.
- *They pack far more watts of heat into the same space.
- They use less electricity.
- Their chips are made of different metal.
>> More power in the same rack means more heat per rack, and the cooling has to match it.

## 3
**Heat moved by a flowing fluid.** If a fluid with mass flow $\dot m$ (kilograms per second) and specific heat capacity $c$ warms by $\Delta T$ as it passes, it carries away

$$P = \dot m \, c \, \Delta T$$

Specific heat capacity: water $4.18$ kJ/kg/K, air about $1.0$ kJ/kg/K. Air has a density of about $1.2$ kg/m³, water $1000$ kg/m³.

**Worked example 1: one chip, 700 W, allow a 10 K warm-up.**

- Water: $\dot m = 700 / (4180 \times 10) = 0.0167$ kg/s, about 17 g per second, or roughly 1 litre per minute.
- Air: $\dot m = 700 / (1005 \times 10) = 0.070$ kg/s, which is $0.070 / 1.2 = 0.058$ m³/s of air, about 3.5 cubic metres every minute, for one chip.

**Worked example 2: a 100 kW rack.**

| Carrier | Mass flow | Volume flow |
|---|---|---|
| Water, 10 K rise | 2.39 kg/s | about 144 litres per minute |
| Air, 10 K rise | 9.95 kg/s | about 8.3 m³ per second |

8.3 m³ of air each second is a strong gale through a small cabinet. Water does the same job through one garden-hose-sized pipe.

**Why liquid wins.** Per cubic metre and per degree, water holds about $4180 \times 1000 / (1005 \times 1.2) \approx 3{,}500$ times as much heat as air. That is why the pipes got to the chip.

**Worked example 3: a 100 MW site.** With a 10 K rise, $\dot m = 100{,}000{,}000 / (4180 \times 10) \approx 2{,}390$ kg/s, about 2.4 cubic metres of water each second. A site that cools by evaporating water instead needs far less flow but loses the water: the heat of vaporisation is about 2.26 MJ/kg, so $100$ MW boils away $\approx 44$ kg/s, nearly 3.8 million litres a day.

**PUE (power usage effectiveness)** is a ratio: total site power divided by IT power. If chips and servers use 100 MW and the site uses 150 MW, PUE is 1.5, and 50 MW went to cooling and other overheads. At PUE 1.1 the same IT load needs only 110 MW.

?? A 100 kW rack is cooled with water allowed to warm by 10 K. About how much water flows each second?
- 0.024 kg
- *About 2.4 kg
- About 240 kg
- About 24 kg
>> $\dot m = P/(c\,\Delta T) = 100{,}000 / (4180 \times 10) \approx 2.4$ kg/s.

## 4
**Heat paths in a modern rack.** Silicon, a thin layer of thermal paste, a metal lid, then a **cold plate**: a block of copper with tiny channels where liquid flows right over the chip. The warmed liquid goes to a **coolant distribution unit (CDU)**, where a heat exchanger passes the heat to a second loop that carries it outside, to dry coolers, cooling towers or a chiller.

**Options compared.**

| Method | Typical limit per rack | Notes |
|---|---|---|
| Air, hot and cold aisles | up to about 20 kW | Cheap and familiar; fans use power, noise and airflow become the limit |
| Rear-door heat exchanger | about 20 to 80 kW | Water-cooled door on a rack that stays air-cooled inside |
| Direct-to-chip liquid | 100 kW and above | Cold plates on GPUs and CPUs; some fans still cool memory, drives and power parts |
| Immersion | varies widely by design | Servers sit in a bath of non-conducting fluid; fewer pipes at the chip, harder servicing |

These ranges are rules of thumb that vary by vendor and design. Check your hardware's data sheet.

**A first-order estimate in Python.**

```python
def coolant_flow(power_w, delta_t_k, c_j_per_kg_k=4180.0, rho_kg_m3=1000.0):
    """Return mass flow in kg/s and volume flow in litres per minute."""
    mdot = power_w / (c_j_per_kg_k * delta_t_k)
    return mdot, mdot / rho_kg_m3 * 1000 * 60

print(coolant_flow(700, 10))      # one GPU: about 0.017 kg/s, 1.0 L/min
print(coolant_flow(100_000, 10))  # one rack: about 2.39 kg/s, 144 L/min
```

**Real design numbers.** The coolant is often a water and glycol mix, which has a bit less heat capacity than pure water, so flows are slightly higher than in the table. Facility water supplied at roughly 25 to 45 degrees Celsius is typical (industry classes run up to 45; hotter chips push operators towards the cooler end). Warmer supply can cool outdoors without a chiller in many climates, and is still far below the chip's limit. Warmer return water can also be reused to heat buildings.

**Trade-offs and failure modes.**

- **Leaks**: quick-disconnect couplings and manifolds are the usual weak points. Operators use leak sensors, pressure monitoring and drip trays.
- **Corrosion and fouling**: mixed metals and poor water quality block the fine channels of cold plates. Filters and chemistry control matter.
- **Flow imbalance**: if one branch gets less flow, one GPU throttles and drags a whole training job down ([[clusters]], [[interconnects]]). Debug with per-GPU temperature and clock-speed logs.
- **Hot spots**: chip power is not even across the die. Measure the hottest point, not the average.
- **Water use**: evaporative cooling saves electricity but consumes water. Dry cooling does the opposite. The right choice depends on the local climate and what is scarce.

?? What is the main reason direct-to-chip liquid cooling is replacing air for the densest racks?
- Water is cheaper than air.
- *Per volume, liquid carries thousands of times more heat than air, so a small pipe can do the work of a gale of air.
- Liquid makes chips run faster by itself.
- Air cannot be cooled.
>> Water's heat capacity and density give a heat-carrying ability about 3,500 times greater per cubic metre.

## 5
**Radiation: the only way out in space.** In a vacuum there is no air or water to carry heat, so a spacecraft can only lose heat by emitting infrared light. The Stefan-Boltzmann law gives the power radiated by a surface of area $A$ at absolute temperature $T$:

$$P = \varepsilon \, \sigma \, A \, T^4, \qquad \sigma = 5.67 \times 10^{-8}\ \text{W m}^{-2}\text{K}^{-4}$$

Here $\varepsilon$ is the emissivity, close to 0.9 for a good radiator coating.

**How much radiator for 1 MW?** At $T = 300$ K, one square metre radiates $0.9 \times 5.67\times10^{-8} \times 300^4 \approx 413$ W from each face.

- A flat panel that radiates from both faces and faces away from the Sun (so it sees only cold space, about 3 K, which adds almost nothing back) needs $A = 10^6 / (2 \times 413) \approx 1{,}210$ m².
- If one face is lit by the Sun at full strength (1361 W/m²) and the coating absorbs 20% of it, that is 272 W/m² coming in, so the net is $2 \times 413 - 272 \approx 554$ W/m² and you need about 1{,}800 m².
- A football pitch of 105 m by 68 m is 7,140 m². So 1 MW needs about a sixth to a quarter of a pitch of radiator, and 100 MW needs about 17 to 25 pitches. The $T^4$ law helps: at 350 K the same 1 MW needs only about 650 m² (two faces, shaded), but the chip side then runs hotter. These numbers ignore light from the Earth and the weight of pumps, pipes and structure.

The ISS shows the idea works at small scale. Its design capacity of about 70 kW is only a fraction of one such 1 MW case.

**Orbital data centres: proposals and studies only.** Some firms and researchers have proposed placing computing in orbit to use constant sunlight for power. Google researchers published a preprint design study in November 2025 (Project Suncatcher) examining satellites carrying AI chips, and other companies have made announcements. These are studies and early plans. No system of this kind works at scale, and the radiator area, mass and launch cost are among the open questions.

**Open problems.**

- Whether heat, rather than electricity, becomes the real limit on chip density, as chips climb towards and beyond 1,000 W each.
- Microchannel cooling built into the chip package, or liquid flowing through the silicon itself, to cut the thermal resistance between transistor and coolant ([[transistors]], [[hbm]]).
- How to reuse low-grade waste heat, which is plentiful but only warm.
- Designing the whole site around heat, power and water together, instead of treating cooling as an afterthought ([[energy]], [[datacentres]]).

I have not cited individual papers here: a study's design numbers are less reliable than the physics above, so check the original sources for any figures.

?? Why does a spacecraft radiator need to be so large to reject 1 MW?
- Space is very cold, which makes radiating harder.
- *Radiation is the only way to lose heat in vacuum, and a surface at about 300 K gives off only about 400 W per square metre per face.
- Sunlight is the main source of cooling.
- Metals cannot radiate heat.
>> With no air or water, heat leaves only by emitted light at a rate set by $\varepsilon\sigma T^4$, which is modest at room temperature.
