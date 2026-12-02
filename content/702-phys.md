@@ collisions
say: In every collision the total momentum stays the same, but kinetic energy is only conserved when the objects bounce perfectly.
mixup: "Energy is lost" in a crash does not mean it vanishes. The kinetic energy turns into heat, sound and bent metal, so total energy is still conserved. What is not conserved is the kinetic part. Momentum, by contrast, is conserved in every collision, bouncy or not.
real: In 1932 James Chadwick showed that a neutral particle, which he named the neutron, knocks protons and nitrogen nuclei out of material. He measured how fast the recoiling nuclei flew off and used conservation of momentum and energy to work backwards to the mass of the unseen particle. It came out close to the mass of a proton. He won the 1935 Nobel Prize in Physics for it.

## 1
Picture two shopping trolleys on a smooth floor. Push one into a parked one. If they bounce, the moving one slows and the parked one rolls away. If they have velcro on the bumpers and stick, the pair rolls off together, slower than the first trolley was.

Now picture two cars in a crash. They also stick and crumple. The cars end up moving slower, and a lot of the energy of the movement has gone into bending metal, heat and the bang you heard.

Two things are worth remembering. The total "amount of push" of the moving things, which physicists call momentum, is the same after the crash as before. And the energy of movement is only kept when the objects bounce back perfectly, like two good snooker balls. This is the physics of a **collision**.

?? Two trolleys with velcro bumpers meet and stick together. Where did some of the energy of motion go?
- It disappeared for ever.
- *It turned into other forms such as heat and sound, and into deforming the trolleys.
- It went into making the floor heavier.
- It stayed as movement, because movement energy is always kept.
>> Energy is never destroyed, but kinetic energy can change into heat, sound and damage.

## 2
A **collision** is a brief, strong interaction between objects. Two rules govern it.

- **Momentum is always conserved.** Momentum is mass times velocity, $p = mv$, with a direction. If nothing outside pushes on the objects, their total momentum before equals their total momentum after ([[momentum]]).
- **Kinetic energy is conserved only in an elastic collision.** Kinetic energy is $\tfrac12 mv^2$. In an elastic collision it is the same before and after. In an **inelastic** collision some turns into other forms. In a perfectly inelastic one the objects stick together, and the loss is as large as the rules allow.

The second rule is really the general law of [[conservation-of-energy|energy conservation]] at work: the total never changes, but the kinetic share can.

**Where you meet it.** Crash test design, billiards, and the detectors that study particle smash-ups all use the same two conservation rules. Car makers add crumple zones on purpose: they make the car stop over a longer time, which lowers the force on the people inside.

**What it is not.** Nothing in a collision is "used up". And a collision is not a special event with its own laws; it is [[newton-laws|Newton's laws]] applied to a very short, very strong push.

**How to think about it.** Momentum is a bookkeeping rule that always balances, so use it first to find the speeds after the crash. Then compare the kinetic energy before and after. The gap tells you how much was spent on heat, sound and damage.

?? Which quantity is conserved in every collision, including ones where objects stick together?
- Kinetic energy
- *Total momentum
- Speed of each object
- Number of bounces
>> Momentum is conserved whenever no outside force acts; kinetic energy is not, when some turns into heat or damage.

## 3
**Example: a car hits a parked car.** Take a 1000 kg car moving at 20 m/s that hits a parked 1000 kg car. Work along one line, with forwards as positive.

*Case A: they stick together (perfectly inelastic).*

1. Momentum before: $1000 \times 20 + 1000 \times 0 = 20{,}000$ kg m/s.
2. After, both move at speed $v$: $2000\,v = 20{,}000$, so $v = 10$ m/s.
3. Kinetic energy before: $\tfrac12 \times 1000 \times 20^2 = 200{,}000$ J.
4. Kinetic energy after: $\tfrac12 \times 2000 \times 10^2 = 100{,}000$ J.
5. Lost: 100,000 J, half of it, turned into heat, sound and crumpling.

*Case B: a perfectly elastic bounce.* For equal masses with one at rest, they swap velocities: the first car stops and the second leaves at 20 m/s. Momentum: 20,000. Kinetic energy: 200,000 J. Nothing lost.

Now change the masses. A 1000 kg car at 20 m/s sticks to a parked 2000 kg lorry:

| Quantity | Before | After |
|---|---|---|
| Momentum (kg m/s) | 20,000 | 20,000 |
| Speed (m/s) | 20 and 0 | 6.67 together |
| Kinetic energy (J) | 200,000 | about 66,700 |

Here two thirds of the energy is lost. The heavier the thing you hit, the more of the kinetic energy is spent, which is why a small car suffers badly against a lorry.

**Check by hand.** Try 1000 kg at 20 m/s into a parked 1000 kg car and confirm the 10 m/s answer before moving on.

?? A 1000 kg car at 20 m/s hits and sticks to a parked 3000 kg lorry. What speed do they share?
- 20 m/s
- 10 m/s
- *5 m/s
- 2.5 m/s
>> Momentum 20,000 divided by the combined mass 4000 kg gives 5 m/s.

## 4
**Under the hood (specialist)**

**Elastic collisions in one dimension.** Solving momentum and energy together gives the speeds after the collision:

$$v_1' = \frac{(m_1 - m_2)\,v_1 + 2 m_2 v_2}{m_1 + m_2}, \qquad v_2' = \frac{(m_2 - m_1)\,v_2 + 2 m_1 v_1}{m_1 + m_2}$$

A light ball bouncing off a heavy wall returns with nearly its own speed. A heavy object hitting a light one barely slows: the light one flies off at nearly twice the speed. This is the "slingshot" idea, used to speed up space probes past moving planets.

**Real collisions in between.** The **coefficient of restitution** $e$ is the ratio of the speed of separation to the speed of approach. Perfectly elastic is $e = 1$, perfectly sticking is $e = 0$, and real objects fall in between, with $e$ depending on materials and speed. A hard steel ball bouncing on a steel plate has $e$ fairly close to 1; a ball of putty is near 0.

**In two dimensions.** Momentum is conserved along each direction separately. For an elastic glancing hit of equal masses with one at rest, the two paths leave at 90 degrees to each other. You can see it on a snooker table, and it was used in early cloud-chamber photographs to tell elastic scatterings from others.

**The centre-of-mass frame.** Use a viewpoint that moves with the total momentum, where the total momentum is zero. Collisions look simpler there, and it tells you how much energy is really available to make new things. When a moving particle hits one at rest, a lot of the energy is "wasted" on keeping the whole system moving. When two beams meet head on, nearly all of it is usable. That is the reason the Large Hadron Collider, which in its latest runs collides protons at 13.6 TeV in total in its latest runs, uses two beams instead of firing a beam at a fixed target.

**Force and time.** The change in momentum equals force times time, $\Delta p = F\,\Delta t$ (the impulse). Same $\Delta p$, longer $\Delta t$, smaller $F$: crumple zones, airbags and a boxer rolling with a punch.

**Limits.** The two conservation rules need a closed system. Real contacts involve friction, rotation and spin, and the shape of the impact point. The details of what happens inside the few milliseconds of contact (waves in the material, plastic flow) are not captured by $e$ alone.

**Where AI meets it.** Particle collisions at the LHC produce far more data than can be stored, so fast filters decide in microseconds which events to keep, and machine learning is now used both in those filters and in the analysis afterwards ([[ai-for-science]]). A second link is simulation: robots and game engines need quick, believable collisions, and learned simulators try to predict them from examples instead of exact equations ([[intuitive-physics]], [[robotics]]). The analogy stops at the surface: a learned simulator has no built-in conservation of momentum unless the designer adds it, so it can drift and break the rule.

?? Why does a collider with two head-on beams make more new particles than a beam hitting a fixed target at the same beam energy?
- Because the beams are heavier.
- *In a fixed-target hit much of the energy goes into moving the leftover system forwards; head-on beams have no net motion, so far more energy is available.
- Because two beams move faster than the speed of light.
- Because particles cannot collide with something at rest.
>> Total momentum has to be kept after the hit, which ties up energy in forward motion unless the total momentum starts at zero.

## 5
**Open problems in the field.**

- **Many inelastic collisions at once.** A box of sand or a gas of colliding grains loses energy at every hit. Work from the early 1990s (McNamara and Young) showed that, in simple models, grains can fall into endless chains of ever-faster collisions, called inelastic collapse, which breaks the calculations. A full theory of granular matter, which is neither solid nor liquid nor gas, is still being built.
- **What happens inside the contact.** How energy splits into heat, sound and permanent change in a real impact depends on materials, speed, rate and surface. Predicting it from first principles, for example for micrometeorite impacts or armour, is still hard and often needs experiments.
- **Collisions in particle physics.** Measuring the outcome of billions of proton collisions and spotting rare signals among them is a statistics and engineering problem as much as a physics one. Whether the very rare events hide new particles is the open question the LHC was built to ask.

**Where physics and AI meet.** Sanchez-Gonzalez and colleagues (2020) trained graph networks to simulate fluids, sand and deformable materials by learning how particles push on neighbours, and the results looked convincing for long runs, with some error building up over time. Battaglia and colleagues (2016) had earlier shown that "interaction networks" can learn the motion of many bouncing bodies. What these systems cannot yet promise is exact conservation, so a long simulation may quietly gain or lose momentum, and making learned models obey conservation laws by design is an active research topic.

Open: how to make fast learned simulators that respect momentum and energy exactly, and how to model large collections of inelastic collisions from first principles.

?? What problem do learned physics simulators still have with collisions?
- They cannot simulate anything that moves.
- *Unless built in, they may not conserve momentum and energy exactly, so errors can build up in long runs.
- They only work for elastic collisions.
- They need the speed of light as an input.
>> The network learns an approximation from examples, so conservation laws are not automatic.

@@ work-energy
say: Doing work on an object by pushing it over a distance changes its energy of motion.
mixup: In physics, "work" means force along the direction of movement times the distance moved, not effort. Holding a heavy bag still, or carrying it level at steady speed, does no work on the bag in the physics sense, however tired your arms get.
real: The UK Highway Code lists typical stopping distances. At 30 mph the braking part is about 14 metres. At 60 mph it is about 55 metres. Twice the speed needs almost four times the braking distance, because a car's kinetic energy grows with the square of its speed, and the brakes must do that much work to take it all away.

## 1
Imagine pushing a shopping trolley. A short push and it rolls away slowly. Keep pushing along the aisle and it gets faster and faster. The longer you push, the more speed you give it.

Now picture the reverse. A bike rolling at speed needs a long, steady squeeze of the brakes to stop. A bike at half the speed stops in much less distance, in fact about a quarter.

Physicists call a push over a distance **work**. Work is how energy gets moved into an object, speeding it up, or out of it, slowing it down. The energy an object has because it is moving is its **kinetic energy**, and work is the way it changes.

?? Why does pushing a trolley for longer make it go faster?
- Because the trolley gets lighter.
- *Pushing over a longer distance does more work, which adds more energy of motion.
- Because friction disappears after a while.
- Speed is not related to pushing.
>> Work is force times distance, and it equals the gain in kinetic energy.

## 2
**Work** is the energy transferred by a force acting through a distance. For a steady force along the direction of motion:

$$W = F \times d$$

One newton pushing over one metre does one joule of work. The **work-energy theorem** says that the net work done on an object equals the change in its kinetic energy:

$$W_{\text{net}} = \Delta\left(\tfrac12 m v^2\right)$$

**Where you meet it.** Brake design, roller coasters and the energy rating of machines all rest on counting work done by forces. A brake works by doing negative work: friction pushes against the motion and takes the kinetic energy out as heat.

**What it is not.**

- Not effort or tiredness. A weightlifter holding a bar still does zero work on the bar.
- Not sideways pushes. A force at right angles to the motion does no work, which is why a satellite on a circular path is not sped up by gravity.
- Not the same as power, which is work per second ([[power-efficiency]]).

**How to think about it.** Work is energy in transit. Before, the object has some energy. A force pushes through a distance. After, it has more or less. The theorem comes from [[newton-laws|Newton's second law]] and sits inside the bigger rule of [[conservation-of-energy]]: work is just one way energy crosses the boundary of an object. The idea feeds straight into [[potential-energy]] and [[power-efficiency]].

?? A waiter carries a tray at steady speed across a flat room. Does the waiter's upward force on the tray do work on it?
- Yes, a lot, because the tray is heavy.
- *No, because the force is upwards and the motion is sideways.
- Yes, because the waiter gets tired.
- Only when the waiter stops.
>> Work needs a force with a part along the direction of movement.

## 3
**Example 1: pushing a car.** A 1200 kg car is pushed from rest with a net force of 3000 N over 40 m. Ignore friction for now.

1. Work done: $W = 3000 \times 40 = 120{,}000$ J.
2. This equals the kinetic energy gained: $\tfrac12 \times 1200 \times v^2 = 120{,}000$.
3. $v^2 = 200$, so $v \approx 14.1$ m/s, about 51 km/h.

**Example 2: why stopping distance grows so quickly.** A 1200 kg car brakes with a constant force of 6000 N.

| Speed (m/s) | Kinetic energy (J) | Braking distance = energy / force |
|---|---|---|
| 10 | 60,000 | 10 m |
| 20 | 240,000 | 40 m |
| 30 | 540,000 | 90 m |

Doubling the speed multiplies the kinetic energy by 4, so the brakes must do four times the work, which takes four times the distance at the same force. Tripling the speed needs nine times the distance. This is also why a gentle speed limit near schools saves lives: the speed in a crash matters through its square.

**Angles.** If the force is at an angle $\theta$ to the motion, only the part along the motion counts: $W = F d \cos\theta$. Pulling a suitcase at 60 degrees with 50 N over 10 m gives $50 \times 10 \times 0.5 = 250$ J.

?? In the table, a car's speed rises from 10 to 20 m/s. By what factor does the braking distance grow at the same braking force?
- 2
- *4
- 8
- It stays the same.
>> Kinetic energy goes with the speed squared, and distance equals energy divided by force.

## 4
**Under the hood (specialist)**

**The theorem in one line.** For motion along a line, $F = m\,\dfrac{dv}{dt}$. Because $\dfrac{dv}{dt} = v\,\dfrac{dv}{dx}$, we get $\displaystyle\int F\,dx = \int m v\,dv = \tfrac12 m v_2^2 - \tfrac12 m v_1^2$. In three dimensions, work is the line integral $W = \int \vec F \cdot d\vec r$.

**Varying forces.**

- A spring: $F = kx$, so the work to stretch it by $x$ is $\tfrac12 k x^2$, the area of a triangle under the force-distance graph.
- Gravity near the ground: $F = mg$, work $mgh$ to lift through height $h$.
- Drag: grows with speed (roughly with $v^2$ at high speed), so the power needed to hold a speed grows with $v^3$. Cycling at twice the speed through still air takes about eight times the power.

**Subtleties.**

- Work depends on the viewpoint. Kinetic energy is $\tfrac12 mv^2$ only for an observer in a given frame, and the work done by a force differs between frames; the theorem holds in each frame separately.
- For extended bodies, a force can change the whole body's motion without the point it acts on moving: a skater pushing off a wall. Static friction on a rolling wheel does no net work although it is what makes the car accelerate. Treat the centre-of-mass motion and the internal energy separately.
- Close to the speed of light, kinetic energy is $(\gamma - 1) m c^2$, not $\tfrac12 mv^2$, but the idea that work changes the energy still stands.

**How it is measured.** Force with a load cell or spring balance, distance with a ruler or encoder, and work as the area under the force-distance curve. A dynamometer measures the work an engine does by loading it against a brake.

**Where AI meets it.** There is no deep link between this idea and AI ideas, beyond the everyday use of the theorem in robotics for planning how much motor effort a movement needs ([[robotics]]). It is better to learn it as physics.

?? In which situation is the net work done on an object zero even though forces act on it?
- A car accelerating from rest.
- *A satellite in a perfectly circular orbit, where gravity is always at right angles to its motion.
- A ball being thrown upwards.
- A skier speeding up on a slope.
>> Work needs a force with a part along the motion, and gravity here points at right angles to it, so speed stays constant.

## 5
**How the idea was built.** Gaspard-Gustave Coriolis gave "work" its modern meaning in 1829, defining it as force times distance, and showed that half the mass times the speed squared was the natural measure of motion. James Prescott Joule's experiments in the 1840s, in which falling weights turned a paddle wheel and warmed water, showed that work and heat are exchangeable at a fixed rate, which led to the first law of thermodynamics ([[first-law]]).

**Why energy is conserved.** Emmy Noether (1918) proved that if the laws of physics do not change over time, there must be a conserved quantity, and that quantity is energy. So the work-energy bookkeeping works because the laws stay the same from one moment to the next.

**Work at the smallest scale.** Jarzynski (1997) found an exact equality linking the work done in many repeated, fast and unruly processes on a small system to the free energy difference between its start and end states. The work in each run varies randomly, yet the average of $e^{-W/k_BT}$ gives a clean answer. This has been tested on single molecules, pulled with laser tweezers. It opened the field of stochastic thermodynamics.

**Open problems.**

- How to define work and heat for quantum systems, where measuring energy disturbs the system. Several definitions compete.
- In general relativity, energy has no single global definition for a whole expanding universe, and light that is redshifted by cosmic expansion loses energy without any simple "work" to account for it.

Open: whether a single, agreed definition of quantum work exists, and how to state energy conservation in an expanding universe.

?? What does Noether's 1918 theorem say about energy?
- Energy is always positive.
- *Because the laws of physics do not change with time, energy is conserved.
- Work always equals heat.
- Energy can be created in small amounts.
>> Symmetry in time leads to conservation of energy.

@@ potential-energy
say: Energy can be stored by lifting something or stretching a spring, ready to turn back into motion.
mixup: Potential energy is not something an object owns alone. It belongs to the system: the ball and the Earth, or the spring and what is attached to it. And where you call it zero is your choice; only changes in it are physical.
real: Dinorwig power station in Snowdonia, North Wales, opened in 1984. When the grid needs power, water from an upper lake runs down through tunnels to turbines; when there is spare electricity, the pumps send it back up. It can supply about 1.7 gigawatts, and it can be called into action within seconds, which makes it a giant, quick-response store of energy held as height.

## 1
Pull back the elastic of a catapult and hold it. Nothing moves, yet you can feel that something is stored. Let go and the stone flies. The energy was waiting in the stretched elastic.

You do the same when you carry a book to the top shelf. It cost you effort, and the energy is now stored in the book's height. If the book falls, that energy turns back into movement, and then into a thud and a little heat.

This waiting energy, stored by position or shape, is **potential energy**. A stretched spring, a lifted weight, a water tank on a hill and a charged battery all hold energy in stored form, ready to turn back into motion or heat.

?? Where is the energy while a stretched catapult waits?
- Nowhere. Energy only exists when things move.
- *Stored in the stretched elastic, ready to turn into motion.
- In the stone's colour.
- In the air around it.
>> The work done to stretch it has been stored as potential energy in the elastic.

## 2
**Potential energy** is energy stored in a system because of the positions or shapes of its parts. The two common forms:

- **Gravitational**: lifting a mass $m$ by a height $h$ stores $mgh$, where $g \approx 9.8$ N/kg ([[gravity-weight]]).
- **Elastic**: stretching or squeezing a spring by $x$ stores $\tfrac12 k x^2$, where $k$ is the spring's stiffness.

The stored amount equals the [[work-energy|work]] you did to put it there, and it can be paid back as kinetic energy. Together with kinetic energy it forms the mechanical energy, and while no friction acts, the total stays constant ([[conservation-of-energy]]).

**Where you meet it.** Hydro dams, pumped storage, springs and batteries all keep energy in a stored form to release later. Chemical energy in fuel and food is also a kind of potential energy, stored in the arrangement of atoms.

**What it is not.** It is not a substance, and it is not "wasted" or "lost" energy. It is also not the same as force: a book on a high shelf has more potential energy than on a low one, but the force on it is the same.

**How to think about it.** Potential energy is the account balance of a conservative system. A ball rolling down a hill swaps height for speed, and the total in the account stays put. The slope of the stored-energy curve tells you the force: steeper means a stronger push downhill.

?? You lift a book from the floor to a shelf. What happens to its potential energy?
- It falls to zero.
- *It rises by the work you did against gravity.
- It stays the same because the book stays still.
- It turns into heat in the shelf.
>> Lifting stores energy equal to the work done against gravity.

## 3
**Gravity example.** Lift a 2 kg box from the floor to a shelf 1.5 m up.

- Energy stored: $mgh = 2 \times 9.8 \times 1.5 = 29.4$ J.
- Let it fall. Just before the floor, all of it is kinetic: $\tfrac12 \times 2 \times v^2 = 29.4$, so $v^2 = 29.4$ and $v \approx 5.4$ m/s. This matches $v = \sqrt{2gh}$, which does not depend on the mass.

**Spring example.** A spring with stiffness $k = 200$ N/m.

| Stretch | Energy stored $\tfrac12 k x^2$ |
|---|---|
| 0.05 m | 0.25 J |
| 0.10 m | 1.0 J |
| 0.20 m | 4.0 J |

Doubling the stretch stores four times the energy, because the force also grows as you pull.

**Catapult launch.** Use 1.0 J from the spring (0.10 m stretch) to launch a 0.05 kg ball. All of it becomes kinetic energy: $\tfrac12 \times 0.05 \times v^2 = 1.0$, so $v^2 = 40$ and $v \approx 6.3$ m/s. In real life some energy goes to heat and the speed is less.

**Roller coaster.** At the top of a 30 m hill, a 500 kg car at rest has $500 \times 9.8 \times 30 = 147{,}000$ J. At the bottom with no friction, it is moving at $\sqrt{2 \times 9.8 \times 30} \approx 24$ m/s. The second hill can never be higher than the first, or the car will not reach the top.

?? A spring stores 2 J when stretched 0.1 m. How much does it store when stretched 0.3 m?
- 6 J
- *18 J
- 9 J
- 2 J
>> Stored energy goes with the square of the stretch, so three times the stretch stores nine times as much.

## 4
**Under the hood (specialist)**

**Force from energy.** For forces that depend only on position (conservative forces), the force is the negative slope of the potential energy: $F = -\dfrac{dU}{dx}$, or $\vec F = -\nabla U$ in three dimensions. Work done by such a force between two points does not depend on the path, only on the ends.

**Equilibrium.** Where the slope is zero, there is no force. If the point is a minimum of $U$, a small nudge brings the system back (stable). At a maximum, a nudge sends it away (unstable). Near any stable minimum, $U$ looks like a parabola, $U \approx U_0 + \tfrac12 U''(x_0)\,(x - x_0)^2$, so a small disturbance behaves like a spring. That is why springs and [[oscillations]] appear everywhere.

**Other forms.**

- Gravity over large distances: $U = -\dfrac{GMm}{r}$, which is negative and rises towards zero at infinity. The minimum speed to escape, $\sqrt{2GM/r}$, comes from setting the kinetic energy equal to the potential depth.
- Electric potential energy between charges, which is the basis for the energy stored in batteries and capacitors ([[batteries]]).
- Friction and drag have no potential energy, because they depend on the path and turn mechanical energy into heat.

**Zero point.** You can set zero at the floor, the table, or the centre of the Earth. Only differences matter, so the answers do not change.

**Where AI meets it.** Machine learning borrowed this picture. Training a network is described as rolling downhill on a surface where height is the [[loss]], and the "force" is the negative gradient ([[gradient-descent]], [[sgd]]). Adding momentum to the update is literally a ball with inertia. Hopfield networks go closer: Hopfield (1982) gave his network an energy function, so that stored memories sit at the bottoms of valleys and the network settles into the nearest one ([[hopfield-attention]], [[energy-landscapes]], [[energy-models]]).

The analogy is loose in two ways. A loss surface has millions or billions of directions rather than three, and energy is not conserved while training: the ball is heavily damped and settles rather than swinging back and forth.

?? Near a stable minimum of a potential energy curve, what does a small nudge cause?
- The object keeps moving away for ever.
- *A restoring force that pulls it back, so it swings like a spring.
- No force at all.
- The energy to vanish.
>> The slope of the curve gives a force pointing back towards the minimum.

## 5
**Open problems in the field.**

- **Vacuum energy.** Quantum field theory suggests empty space has an energy that acts like a constant potential everywhere. Naive estimates are many orders of magnitude bigger than the dark-energy value that astronomers infer from the way the universe's expansion is speeding up ([[dark-matter-energy]]). Why the value is so small is the cosmological-constant problem.
- **Is our vacuum stable?** The Higgs field has a potential energy curve. Measurements of the Higgs and top-quark masses put the present vacuum close to the border between stable and "metastable", where a deeper valley might exist far away on the curve. Whether it matters depends on the precision of those masses and on unknown physics.
- **Quantum tunnelling** lets particles pass barriers that classical potential energy forbids ([[tunnelling]]).

**Where physics and AI meet.** Hopfield (1982) showed how a network with an energy function can store and recall memories. For this work, Hopfield and Geoffrey Hinton shared the 2024 Nobel Prize in Physics, which was given for foundational discoveries that made machine learning with artificial networks possible. Li and colleagues (2018) developed ways to draw slices through the loss surfaces of real networks, showing that architecture choices such as skip connections change how smooth and easy to descend the surface is. How far the physical picture of a landscape can explain why training works in very high dimensions is still an open question.

Open: why the vacuum energy is so small, and what shape the loss surfaces of large networks really have.

?? Which feature of the Hopfield network was borrowed from physics?
- It runs on a spring.
- *An energy function, with stored memories at the bottoms of valleys.
- It uses gravity to learn.
- It needs a battery.
>> Hopfield defined an energy so that the network's updates roll downhill to a stored pattern.

@@ power-efficiency
say: Power is energy used per second, and efficiency tells you how much of it does the job you wanted.
mixup: Power and energy are not the same. A kilowatt is a rate, and a kilowatt-hour is an amount, which is what your bill counts. And efficiency does not mean that energy is destroyed: the rest turns into heat that you did not want.
real: Between 2009 and 2012 the European Union phased out ordinary incandescent light bulbs, and later did the same for most halogen bulbs. A traditional bulb turns only a few per cent of its electricity into visible light and the rest into heat. A modern LED gives about the same light for around a sixth to an eighth of the power, so the change saved a great deal of electricity across a continent.

## 1
Think of a tap filling a bucket. The size of the bucket is the amount, the energy. How fast the water comes out of the tap is the rate, the power. A thin trickle and a fire hose can fill the same bucket, but one takes much longer.

Now imagine your tap leaks, so only some of the water reaches the bucket and the rest spills on the floor. How much arrives where you wanted is the efficiency.

An old light bulb is a leaky tap. Of the electricity you pay for, only a small part becomes light. Most becomes heat, which is why it is too hot to touch. The bulb is not broken: it was simply built to make light the wasteful way, by getting a thin wire white-hot.

?? Why is a lamp that gets hot a poor way to make light?
- Hot things cannot give light.
- *Most of its energy comes out as heat, which is not what you wanted, so it is inefficient.
- Heat is not a form of energy.
- Because it uses too little power.
>> Efficiency is the useful part divided by the total, and in an old bulb the useful part is small.

## 2
**Power** is the rate of using or transferring energy: energy divided by time. Its unit is the watt, one joule per second.

$$P = \frac{E}{t}, \qquad \text{efficiency} = \frac{\text{useful energy out}}{\text{total energy in}}$$

Efficiency is a fraction between 0 and 1, or a percentage. It is never above 100% for a machine that converts energy, because of [[conservation-of-energy]]. The rest is not lost from the universe, only turned into low-grade heat spread into the surroundings.

**Where you meet it.** Energy labels on appliances, electric car range and data centre running costs all come down to power and efficiency. On your electricity bill, the unit is the kilowatt-hour: a 1 kW heater running for one hour.

**What it is not.**

- A high-power machine is not necessarily an inefficient one, and a low-power one is not necessarily efficient.
- Efficiency is about the share that does the job. It does not say how big the job is.

**How to think about it.** Always ask two separate questions: how fast does it use energy (power), and how much of that does the job (efficiency)? The result is the energy cost of the job. Power builds directly on [[work-energy|work]], and efficiency leads on to [[heat-engines]], where physics sets a ceiling on how efficient some machines can ever be.

?? A 2 kW heater runs for 3 hours. How much energy does it use?
- 2 kWh
- *6 kWh
- 1.5 kWh
- 5 kWh
>> Energy equals power times time: 2 kW × 3 h = 6 kWh.

## 3
**Example: boiling a kettle.** To heat 1 kg of water from 20 °C to 100 °C you need $Q = m c \Delta T = 1 \times 4186 \times 80 \approx 335{,}000$ J (water needs about 4186 J per kg per degree).

- A 3 kW kettle supplies 3000 J every second. In the ideal case, the time is $335{,}000 / 3000 \approx 112$ s.
- If it is 90% efficient (some heat goes into the kettle and the air), the useful power is 2700 W and the time is $335{,}000 / 2700 \approx 124$ s.

**Example: two bulbs.** Illustrative figures for similar brightness.

| | Incandescent | LED |
|---|---|---|
| Power | 60 W | 8 W |
| Energy in 1000 h | 60 kWh | 8 kWh |
| Cost at 25p per kWh | £15.00 | £2.00 |
| Share of power as light | about 5% | about 30 to 40% |

The LED gives the same light for about one seventh of the power, and it is cool enough to touch. Over 1000 hours, you save 52 kWh, which at 25p is £13.

**Reading a label.** An appliance of 500 W that is used for 4 hours a day costs $0.5 \times 4 \times 365 = 730$ kWh a year. That is what matters for your bill, not the watts alone.

**Check by hand.** A 10 W phone charger that works at 80% efficiency delivers how much to the phone in one hour?

?? A 60 W bulb is 5% efficient at making light. How many watts of visible light does it give?
- 60 W
- 12 W
- *3 W
- 0.3 W
>> 5% of 60 W is 3 W; the other 57 W is heat.

## 4
**Under the hood (specialist)**

**Why heat engines cannot be perfect.** An engine that turns heat into work between a hot source at temperature $T_h$ and a cold sink at $T_c$ (in kelvin) has a best possible efficiency of $\eta = 1 - T_c/T_h$, the Carnot limit. For $T_h = 600$ K and $T_c = 300$ K, that is 50%. Real petrol engines reach about 30 to 40%; large combined-cycle gas power plants reach about 60% ([[heat-engines]]).

**Machines that move heat can exceed 100%.** A heat pump with a coefficient of performance (COP) of 3 delivers 3 kWh of heat for each 1 kWh of electricity, because it moves heat from outside rather than making it. That is not a violation of energy conservation.

**Light.** The unit for brightness per watt is lumens per watt, luminous efficacy. An incandescent bulb gives around 10 to 15 lm/W, good LEDs 100 to 200 lm/W, and the ceiling for ideal white light is lower than the 683 lm/W of pure green light at the eye's peak sensitivity.

**Data centres.** The standard measure is power usage effectiveness: PUE = total facility energy divided by the energy reaching the computers. A PUE of 1.0 would mean no overhead; 1.2 means 20% extra goes to cooling and power conversion.

**Efficiency chains multiply.** If a power plant is 40% efficient, the grid 92%, a charger 90% and a battery 90%, the overall fraction is $0.40 \times 0.92 \times 0.90 \times 0.90 \approx 0.30$.

**Rebound.** More efficient devices are often used more. Jevons (1865) noticed that more efficient steam engines raised coal use, because coal became cheaper to use. Whether total energy falls depends on how demand responds.

**Where AI meets it.** This is one of the most direct links. Training and running models take large amounts of power, mostly in chips and the cooling around them ([[energy]], [[datacentres]], [[cooling]], [[ai-chips]]). Efficiency here is counted as useful arithmetic per joule, and it has improved with specialised chips, lower numerical precision ([[quantisation]]) and better software ([[gpu]], [[flops]]). The comparison with a lamp is loose, though: a chip's wasted energy is also heat, but the "useful output" is calculation, which is harder to define and varies a lot with how well the work keeps the chip busy.

?? A heat pump delivers 3 kWh of heat for 1 kWh of electricity. Why is this not a breach of energy conservation?
- Because the electricity is multiplied by three inside the machine.
- *The extra heat is moved in from the outside air or ground, not created.
- Because heat pumps are 300% efficient engines.
- It is a breach, and the numbers are wrong.
>> It moves heat from a cold place to a warm place, using work to do so.

## 5
**Open problems in the field.**

- **The thermodynamic floor for computing.** Landauer (1961) argued that erasing one bit of information must release at least $k_B T \ln 2$ of heat, about $3 \times 10^{-21}$ J at room temperature. Bérut and colleagues (2012) measured this in a tiny experiment with a single trapped particle, showing the limit can be approached. Real chips use many orders of magnitude more energy per operation, so there is a large gap between the law and practice.
- **Efficiency at useful power.** Carnot efficiency needs infinitely slow operation, and so gives no power. Curzon and Ahlborn (1975) showed that an idealised engine run at its maximum power has an efficiency of $1 - \sqrt{T_c/T_h}$. Finding when real engines and small, noisy ones can beat the trade-off between power and efficiency is still being studied.

**Where physics and AI meet.** Luccioni and colleagues (2023) estimated the carbon footprint of the BLOOM language model across its life, counting not only the training run but also the manufacture of the hardware and the power drawn when idle, and found that the training run alone gave an incomplete picture. Measuring AI's energy honestly remains hard: the numbers depend on the hardware, the grid's mix of fuels, and the time of use. Whether efficiency gains will reduce total AI energy use, or whether rebound will grow demand faster, is not settled.

Open: how to account fairly for AI's energy use, and how close computers can get to the physical limits of efficiency.

?? What did Landauer argue about erasing a bit of information?
- It costs nothing at any temperature.
- *It must release at least a small, fixed amount of heat, $k_BT\ln 2$.
- It needs a quantum computer.
- It creates energy.
>> The minimum energy cost of erasure comes from the link between information and entropy.

@@ circular-motion
say: Moving in a circle needs a force pointing towards the centre, even at constant speed.
mixup: There is no outward force pushing you across the car on a bend. Your body simply tries to carry on in a straight line, and the car turns under you. The only real force needed to turn is the inward one. "Centrifugal force" is a feeling that appears when you describe things from inside the turning car.
real: In the 1920s the Swedish chemist Theodor Svedberg built the ultracentrifuge, a machine that spins samples so fast that the inward force needed to keep fluid and molecules on their circular path is thousands of times their weight. Heavier molecules settle outwards faster, so he could weigh giant protein molecules. He received the 1926 Nobel Prize in Chemistry for his work on such mixtures.

## 1
Whirl a conker on a string above your head. You feel the string pulling your hand outwards. But look at what the string does to the conker: it pulls it inwards, all the time. Let go and the conker does not keep circling. It shoots off in a straight line, along the direction it was going at that instant.

That is the secret. Left alone, anything moving carries straight on. To make something go round in a circle, something has to keep tugging it inwards: a string, the road gripping a tyre, the pull of gravity on the Moon.

When you are in a car going round a bend, your body is the conker. It wants to go straight on, the car turns, and you feel pushed against the door. Nobody is pushing you outwards. The door is pushing you inwards.

?? Why does a car turning a corner make you slide towards the outside?
- An invisible force pushes you outwards.
- *Your body tends to carry on in a straight line while the car turns, so the door has to push you inwards.
- The car speeds up in the opposite direction.
- Gravity changes direction on corners.
>> Without an inward force you would move straight on, which looks like sliding outwards from inside the turning car.

## 2
**Circular motion** is movement along a circle. Even at a steady speed, the velocity keeps changing because its direction keeps changing, and a changing velocity means [[acceleration]]. That acceleration points to the centre, and it needs a net force pointing to the centre: the **centripetal force** ("centre-seeking").

For speed $v$ on a circle of radius $r$:

$$a = \frac{v^2}{r}, \qquad F = \frac{m v^2}{r}$$

This force is not a new kind of force. It is a name for whatever provides the inward push: tension in a string, friction between tyre and road, gravity for a satellite, the wall of a washing machine drum on the clothes.

**Where you meet it.** Bends in roads, washing machine spin cycles and centrifuges in labs all depend on this inward force. Faster or tighter turns need a bigger force: doubling the speed needs four times as much.

**What it is not.** Centripetal force is not an extra force added on top. And "centrifugal force" is not a force acting on the object in an ordinary viewpoint, but a tool for people who choose to work inside the spinning frame.

**How to think about it.** Circular motion is [[newton-laws|Newton's laws]] with a twist: when velocity is a [[scalars-vectors|vector]], turning is a change of velocity and so it needs a force. Which force provides it, and whether that force is big enough, are the questions. It leads on to [[rotation-torque]] and to [[gravity-orbits]].

?? A car goes round a bend twice as fast as before, on the same circle. How does the inward force needed change?
- It stays the same.
- It doubles.
- *It quadruples.
- It halves.
>> The force is proportional to the speed squared, so twice the speed needs four times the force.

## 3
**Example: a car on a flat bend.** A 1000 kg car drives round a bend of radius 50 m.

1. At 15 m/s: $a = 15^2/50 = 4.5$ m/s², so the inward force is $1000 \times 4.5 = 4500$ N.
2. The tyres can supply at most friction $\mu m g$. For dry road take $\mu = 0.7$: $0.7 \times 1000 \times 9.8 = 6860$ N. So 4500 N is fine.
3. At 25 m/s: $F = 1000 \times 625/50 = 12{,}500$ N. That is more than the 6860 N available. The car skids off in a straight line.
4. The top safe speed is where $m v^2/r = \mu m g$, so $v = \sqrt{\mu g r} = \sqrt{0.7 \times 9.8 \times 50} \approx 18.5$ m/s, about 67 km/h. The mass cancels, so heavy and light cars have the same limit.

| Speed (m/s) | Force needed (N) | Available (N) | Result |
|---|---|---|---|
| 10 | 2000 | 6860 | holds |
| 15 | 4500 | 6860 | holds |
| 18.5 | 6850 | 6860 | on the limit |
| 25 | 12,500 | 6860 | skids |

On a wet road, with $\mu$ near 0.3, the limit drops to about 12 m/s. That is why signs on tight bends say to slow down.

**Spin cycle.** A drum of radius 0.25 m spinning at 1200 revolutions a minute turns 20 times a second, so $\omega = 2\pi \times 20 \approx 126$ rad/s. The inward acceleration is $\omega^2 r \approx 3950$ m/s², about 400 times gravity. The water is flung out through the holes because the drum holes cannot hold it in.

?? On a wet road the friction coefficient halves. By what factor does the maximum safe speed on a bend change?
- It halves.
- *It falls to about 0.71 of what it was.
- It stays the same.
- It doubles.
>> The limit is $\sqrt{\mu g r}$, so halving $\mu$ divides the speed by the square root of 2.

## 4
**Under the hood (specialist)**

**Why the acceleration points inwards.** Write the position as $\vec r = r(\cos\omega t, \sin\omega t)$. Differentiating twice gives $\vec a = -\omega^2 \vec r$: size $\omega^2 r = v^2/r$, direction towards the centre. If the speed also changes, there is an extra component along the path, $a_t = r\,d\omega/dt$.

**Banked bends.** Tilting the road by angle $\theta$ lets the normal force supply some of the inward push. With no friction needed, $\tan\theta = v^2/(rg)$. For $r = 50$ m and $v = 20$ m/s, $\tan\theta = 400/490 \approx 0.82$, so about 39 degrees. Racing tracks and railway curves are banked for this reason.

**The viewpoint inside the turning frame.** If you describe things from a rotating frame, you must add fictitious forces to make Newton's laws work: the centrifugal force $m\omega^2 r$ outwards, and the Coriolis force $-2m\,\vec\omega \times \vec v$ on anything moving. These are real in effect for the observer (they twist weather systems and ocean currents), but they come from the frame, not from another object pushing.

**Earth as an example.** A person at the equator moves at $\omega R = 7.29 \times 10^{-5} \times 6.38 \times 10^6 \approx 465$ m/s, with inward acceleration only about 0.034 m/s², roughly 0.3% of $g$. So you weigh a tiny bit less at the equator, and the planet bulges there.

**Other cases.** The conical pendulum (a mass swinging in a horizontal circle) has $\tan\theta = v^2/(rg)$ too. In a loop-the-loop, the car stays on the track at the top only if $v \ge \sqrt{gr}$, otherwise gravity alone supplies more inward force than the circle needs and the car falls away from the track.

**Where AI meets it.** There is no real connection to the AI ideas in this course. The idea belongs with the physics of [[gravity-orbits]] and [[rotation-torque]], and it is worth learning for its own sake.

?? On a banked bend with no friction needed, which quantities set the correct banking angle?
- The mass of the car only.
- *The speed and the radius of the bend.
- The colour of the surface.
- The engine power.
>> $\tan\theta = v^2/(rg)$ depends on speed, radius and gravity, not mass.

## 5
**What is rotation relative to?** Newton (1687) argued with his spinning bucket: the water surface curves when the bucket and water spin, which suggests rotation is absolute, not just relative to other things. Mach (1883) countered that the curving may be set by the rest of the matter in the universe. This idea, called Mach's principle, has influenced relativity, but whether general relativity fully contains it is still debated.

**Evidence that frames matter.** Foucault's pendulum (1851) showed Earth's rotation by the slow turning of its swing. Gravity Probe B, a satellite with extremely round spinning gyroscopes, reported results in 2011 that agreed with general relativity's prediction that a spinning Earth drags space-time round with it (frame dragging), though to modest precision.

**Open problems in the field.**

- **Turbulence in rotating fluids**, such as the atmosphere, oceans and the interior of planets and stars, where the Coriolis force shapes everything and exact solutions are out of reach.
- **Galaxy rotation.** Stars in the outer parts of galaxies circle faster than the visible matter's gravity can supply the inward force for. Either unseen mass (dark matter) provides it, or the force law changes at low acceleration ([[dark-matter-energy]]). The question is open, and many tests favour dark matter, though alternatives are still pursued.

No landmark work links this idea to AI that I am confident enough to cite, so I leave it there.

Open: whether rotation is truly absolute or set by the rest of the universe, and what supplies the missing inward force in galaxies.

?? What did Newton's spinning bucket argument suggest?
- The water stays flat when the bucket spins.
- *Rotation shows up as a real effect, a curved surface, which suggested it is absolute rather than only relative.
- Buckets cannot spin.
- Gravity does not act on water.
>> The curved surface appears when the water spins, even when no other body is nearby to compare to.

@@ oscillations
say: Systems with a restoring force swing back and forth at a steady rhythm.
mixup: A heavier or bigger swing does not make a pendulum slower. For small swings, the time of one swing depends on the length of the pendulum and on gravity, not on the mass or on how far you pull it back. Ordinary springs likewise keep time regardless of amplitude.
real: In 1656 the Dutch scientist Christiaan Huygens built the first pendulum clock, using a swinging weight to count time. Before that, the best mechanical clocks could drift by about a quarter of an hour a day. His design cut the error to about fifteen seconds a day, and later versions did better. The idea, that a steady swing can be used as a timekeeper, is still behind every watch.

## 1
Watch a child on a swing. Pull them back and let go: they swing forward, past the middle, up the other side, and back again. Each time they come back, the swing is a little lower, but the beat of it, one trip there and back, takes the same time as before.

Why? Whenever the swing is away from the middle, gravity pulls it back towards the middle. The further away, the stronger the pull. So a big swing gets a bigger pull and travels faster, and a small swing gets a smaller pull and travels slower. The two effects balance, so the beat stays the same.

Anything with a pull back to a resting place does this: a weight on a spring, a pendulum, a plucked guitar string, a ruler twanged on a desk. It is called **oscillation**.

?? Why does a pendulum keep swinging at the same rhythm as it slows down?
- Because someone keeps pushing it.
- *The pull back grows with the distance from the middle, so smaller swings are slower in just the right amount to keep the same beat.
- Because the pendulum has no weight.
- Because swings do not slow down.
>> A restoring force that grows with displacement keeps the period nearly constant as the swing shrinks.

## 2
An **oscillation** is a repeated back-and-forth motion around a resting position. It happens when there is a **restoring force** that always points towards the middle and grows as you move away.

Key words:

- **Period** $T$: the time for one full swing, in seconds.
- **Frequency** $f = 1/T$: swings per second, in hertz.
- **Amplitude**: the biggest distance from the middle.

For a mass $m$ on a spring of stiffness $k$, and for a pendulum of length $L$ (small swings):

$$T = 2\pi\sqrt{\frac{m}{k}}, \qquad T = 2\pi\sqrt{\frac{L}{g}}$$

A stiffer spring is faster, and a heavier mass is slower. A longer pendulum is slower. Neither depends on amplitude, as long as the swings are small.

**Where you meet it.** Clocks, car suspension, guitar strings and the vibrating crystal in a watch all rely on steady swings. Without damping, a swing would go on for ever. In reality, friction and air drag slowly shrink it, unless something tops it up.

**What it is not.** It is not the same as a wave, though waves are made of oscillations passing along ([[waves-frequency]]).

**How to think about it.** Oscillation is [[newton-laws|Newton's second law]] with a restoring force, and energy trading to and fro between [[potential-energy|stored energy]] at the ends and motion in the middle. Spot a stable resting position and a restoring force, and you can expect a rhythm. It leads on to [[resonance]].

?? If you quadruple the length of a pendulum, what happens to its period?
- It quadruples.
- *It doubles.
- It halves.
- It stays the same.
>> The period is proportional to the square root of the length.

## 3
**Spring.** A 0.5 kg mass hangs on a spring with $k = 200$ N/m.

- $T = 2\pi\sqrt{0.5/200} = 2\pi\sqrt{0.0025} = 2\pi \times 0.05 \approx 0.314$ s.
- $f = 1/0.314 \approx 3.2$ Hz.
- Pull it down 0.05 m and the energy stored is $\tfrac12 \times 200 \times 0.05^2 = 0.25$ J. The mass passes the middle at speed $v$ where $\tfrac12 \times 0.5 \times v^2 = 0.25$, so $v = 1$ m/s.
- If you instead pull it down 0.10 m, the period is the same 0.314 s, but the top speed doubles to 2 m/s.

**Pendulum.**

| Length | Period | Where |
|---|---|---|
| 0.25 m | 1.00 s | a small desk toy |
| 1.00 m | 2.01 s | "seconds pendulum": 1 s each way |
| 4.00 m | 4.01 s | a very long pendulum |

Check: $2\pi\sqrt{1/9.8} = 2\pi \times 0.3194 \approx 2.007$ s.

**Energy trading.** At the ends: all stored, none moving. In the middle: all kinetic. At every moment, stored plus kinetic is the same (the sum is constant, except for small losses to friction). The shrinking of a real swing is those losses.

**Check by hand.** What happens to the period of the spring if you hang the mass on a spring four times stiffer? It halves.

?? A 0.5 kg mass on a $k=200$ N/m spring is pulled further, from 0.05 m to 0.10 m. What happens to the period?
- It doubles.
- It halves.
- *It stays about the same at 0.314 s.
- It becomes four times longer.
>> For a spring, the period depends on the mass and the stiffness, not on the amplitude.

## 4
**Under the hood (specialist)**

**The equation.** A mass on a spring obeys $m\ddot x = -kx$, so $\ddot x = -\omega_0^2 x$ with $\omega_0 = \sqrt{k/m}$. The solutions are sines and cosines: $x(t) = A\cos(\omega_0 t + \phi)$. Any system near a stable equilibrium behaves like this for small disturbances, because any smooth potential looks like a parabola near its bottom ([[potential-energy]]). That is why the simple harmonic oscillator is everywhere in physics: it is the first approximation to almost everything. It is also the simplest [[linear-systems|linear system]].

**Pendulum limits.** Strictly, the restoring torque goes as $\sin\theta$, not $\theta$. The period grows slightly with the amplitude: $T \approx T_0\,(1 + \theta_0^2/16 + \dots)$. At a 20 degree swing, that is about 0.8% slower, enough to matter in a clock, and the reason Huygens shaped the pendulum's path to fix it.

**Damping.** Add a friction term: $m\ddot x + c\dot x + kx = 0$. The damping ratio is $\zeta = c/(2\sqrt{km})$.

- $\zeta < 1$: still oscillates, shrinking like $e^{-\zeta\omega_0 t}$, at a slightly lower frequency $\omega_0\sqrt{1-\zeta^2}$.
- $\zeta = 1$: critical damping, the fastest return without overshoot. Door closers and car dampers aim near it.
- $\zeta > 1$: slow creeping return.

**Quality factor.** $Q \approx 1/(2\zeta)$ counts roughly how many swings it takes to fade. A pendulum may have a $Q$ of a few hundred, a quartz crystal in a watch around $10^4$ to $10^5$. That is why quartz keeps better time. The crystal vibrates at 32,768 Hz (2 to the power of 15), and a chain of 15 divide-by-two circuits turns it into one tick a second.

**Keeping it going.** A clock needs an escapement to give a small push each swing and replace the energy lost. In electronics, an amplifier feeding back into a resonant element does the same.

**Where AI meets it.** The link is real but modest.

- Many language models mark where each word sits using sine and cosine waves of many different frequencies, a fixed pattern borrowed from the mathematics of oscillation, which lets the model tell positions apart ([[positions]], [[fourier]]).
- State-space sequence models treat a sequence as the output of a linear dynamical system whose internal modes can decay or oscillate, just like a damped spring ([[ssm]], [[linear-systems]]), and some recent designs use coupled oscillators on purpose.
- The analogy is loose: these systems are not physical swings. The oscillator is a convenient maths object for remembering things at different timescales.

?? A pendulum is pulled out to a 20 degree swing. What does the full theory say about its period, compared with a very small swing?
- It is exactly the same.
- *It is slightly longer, by under 1%.
- It is twice as long.
- It is shorter by half.
>> The small-angle formula is an approximation, and the period grows a little as the swing gets larger.

## 5
**Open problems in the field.**

- **Synchronisation.** Huygens noticed in 1665 that two pendulum clocks on the same beam end up swinging in opposite phase. Kuramoto (1975) built a simple model for large groups of oscillators with different natural rhythms, which explains how fireflies, heart cells and power-grid generators can lock into step. Why and when real networks synchronise, and how to prevent it when it is harmful, is still an active topic ([[networks-physics]]).
- **Chaos from simple swings.** A double pendulum is a pair of swinging bars that never settles into a regular beat, and tiny differences grow quickly. There is no formula for its path. We can only simulate it.
- **Time crystals.** Wilczek proposed in 2012 a system that oscillates in its lowest-energy state. A proof soon showed that is impossible in ordinary equilibrium. Experiments in 2016 and 2017 (Zhang and colleagues, Choi and colleagues) instead made "discrete time crystals" in driven quantum systems, which respond at a fraction of the driving frequency. Whether these count as a new phase of matter is still discussed.

**Where physics and AI meet.** Sequence models based on oscillators and on linear dynamical systems are a live design area, because they handle long sequences with a cost that grows more slowly than attention ([[ssm]]). Whether choosing built-in rhythms and timescales helps models learn better than learning them freely is not settled.

Open: how best to use oscillator dynamics inside learned models, and which collections of coupled swings lock together.

?? What did Kuramoto's 1975 model explain?
- Why pendulums get slower with mass.
- *How many oscillators with different natural rhythms can fall into step.
- Why springs are stiff.
- How quartz is cut.
>> It is a simple mathematical model of synchronisation in large groups.

@@ resonance
say: Pushing something in time with its natural rhythm makes the swings grow bigger and bigger.
mixup: Resonance is not just "shaking hard". A small push in step with the natural rhythm grows into a large swing, while a much bigger push at the wrong rhythm does very little. Also, the famous 1940 Tacoma Narrows bridge collapse is usually told as resonance, but engineers now explain it as aerodynamic flutter, a different effect.
real: London's Millennium Bridge opened on 10 June 2000 and had to be closed after two days because it swayed sideways as crowds crossed. Walkers instinctively adjusted their steps to the sway, which fed energy into it, and the sway grew. Engineers fitted dampers, and it reopened in February 2002.

## 1
Think of pushing a child on a swing. Push at random moments and not much happens: some pushes help, some hinder. Push just as the swing reaches the top of its backward swing, every time, and each push adds to the last. The swing climbs higher and higher, and you hardly have to push at all.

The secret is timing. Every swing has its own natural rhythm, and your pushes must match it. Small pushes in step add up. Large pushes out of step cancel out.

A singer can shatter a glass the same way. Tap a wine glass and it rings at a particular note. Sing that same note, loud and steady, and the glass begins to shake in step with the sound. Each wave of sound adds a tiny bit more movement, until the glass shakes so much it breaks. It is called **resonance**.

?? How can a singer shatter a glass without touching it?
- By singing as quietly as possible.
- *By singing the glass's own ringing note steadily, so each sound wave adds to the glass's shaking.
- By heating the air.
- By pointing at it.
>> Pushes in time with the natural rhythm add up, so the glass vibrates more and more.

## 2
**Resonance** is the large response of an oscillating system when it is driven at (or near) its own natural frequency. The driver keeps adding energy in phase with the motion, and the energy builds until the losses, or damping, take away as much per swing as the driver adds.

Two things set how big it gets:

- **How close** the driving rhythm is to the natural rhythm.
- **How little damping** the system has. A glass rings for a long time, so its response is huge. A pillow barely rings, so it has almost no resonance.

**Where you meet it.** Radio tuning, MRI scanners and swings in a playground use resonance, and engineers design bridges, buildings and aircraft to avoid it. A radio picks one station out of thousands by tuning an electrical circuit to the right frequency. MRI scanners push on the magnetic spin of hydrogen nuclei in the body at their resonant frequency, and detect the answer.

A common misunderstanding: a microwave oven does not rely on a sharp resonance of water. Its 2.45 GHz was chosen for practical reasons, and water absorbs over a broad range, so it is not a tuned resonance like a radio.

**How to think about it.** Resonance is [[oscillations]] with a driver. Ask two things: what is the natural frequency, and how long does it ring? A long ring (low damping) means a tall, narrow response. That tells you both how much it can amplify and how finely it can pick out one frequency.

?? Why does a pillow show almost no resonance, while a glass shows a lot?
- The pillow is lighter.
- *The pillow has a lot of damping, so energy leaks away before it can build up.
- The glass is hotter.
- A pillow has no natural frequency.
>> Strong damping flattens and lowers the resonance; weak damping makes it tall and sharp.

## 3
**A swing.** A child on a swing with a 2.2 m rope has a natural period of $T = 2\pi\sqrt{2.2/9.8} \approx 2.98$ s, about 3 s.

| Pushing every | Result |
|---|---|
| 3.0 s (in step) | each push adds to the motion; the swing grows steadily |
| 1.5 s (twice per swing) | half the pushes oppose the motion; little growth |
| 2.0 s (out of step) | pushes drift in and out of step; the swing grows a little and then shrinks again |

That table shows why you learn, without thinking, to push at the right moment.

**How big it gets.** At resonance, the amplitude is about $Q$ times the amount the same push would move it if applied very slowly. Suppose a wine glass has $Q = 1000$ and the sound pushes the rim by 0.001 mm statically. At resonance, the glass shakes about $1000 \times 0.001 = 1$ mm. A glass can only flex by a small amount before it cracks, so a loud, steady note is enough.

**Why a wrong note does nothing.** If the note is more than a small fraction off the glass's natural frequency, the pushes fall out of step with the vibration after a handful of cycles, and take energy out as often as they put it in. The glass only responds when the note is close, within about a few hertz out of several hundred. That is why singers need good pitch, and why glasses with a flaw or a different shape ring at a different note.

**Check by hand.** Marching soldiers break step on bridges for the same reason: their steady beat could line up with the bridge's natural rhythm.

?? A system has $Q = 200$ and a slow push would move it by 2 mm. About how far does it move at resonance?
- 2 mm
- 20 mm
- *400 mm
- 2 m
>> At resonance, the amplitude is about $Q$ times the slow response: $200 \times 2$ mm = 400 mm.

## 4
**Under the hood (specialist)**

**The driven, damped oscillator.** $m\ddot x + c\dot x + kx = F_0\cos\omega t$. In steady state, the amplitude is

$$A(\omega) = \frac{F_0/m}{\sqrt{(\omega_0^2 - \omega^2)^2 + (\gamma\omega)^2}}, \qquad \gamma = c/m$$

- The peak is near $\omega_0$ (slightly below it when damping is large), with height about $Q$ times the static response $F_0/k$, where $Q \approx \omega_0/\gamma$.
- The width of the peak is about $\gamma$, so a high $Q$ gives a narrow peak: the system is highly selective about frequency.
- The phase between driver and motion swings from 0 (far below resonance) through 90 degrees (at resonance) to 180 degrees (far above).

**Electrical resonance.** An inductor $L$ and capacitor $C$ form a circuit with $f = 1/(2\pi\sqrt{LC})$. With $L = 250\ \mu$H and $C = 101$ pF this is about 1.00 MHz, in the medium-wave radio band. Turning the capacitor knob changes $C$ and so tunes the station.

**Magnetic resonance.** Hydrogen nuclei in a magnetic field of strength $B$ precess at about $42.58\ \text{MHz} \times B$ (with $B$ in tesla). In a 1.5 T scanner that is about 64 MHz; in 3 T, about 128 MHz. A pulse at that frequency tips the nuclei, and their signal back reveals the tissue.

**Other types.**

- **Parametric resonance**: changing a parameter, such as pumping legs on a swing to change its effective length, at about twice the natural frequency, amplifies motion even without a direct push.
- **Feedback resonance**: the Millennium Bridge case. Walkers adjusted their steps to the sway, a self-reinforcing loop, once enough people crossed. This is a nonlinear effect of the crowd, not a simple matched driver.

**Designing against it.** Tuned mass dampers, such as the large pendulum weights hung inside some skyscrapers, are oscillators tuned to the building's own frequency so that they absorb its energy. Stiffening, adding damping and shifting natural frequencies away from known drivers (engines, wind gusts, footsteps near 2 Hz) are the usual remedies.

**Measuring.** Sweep the driving frequency and plot the response: the peak position gives $\omega_0$ and its width gives $Q$.

?? In a resonance curve, what does a very narrow peak tell you?
- The system is heavily damped.
- *The system has low damping and a high Q: it rings for a long time and is very selective about frequency.
- The natural frequency is zero.
- The driver is too weak.
>> Peak width is about $\gamma = \omega_0/Q$, so a narrow peak means a high Q.

## 5
**Open problems in the field.**

- **Crowds and bridges.** Strogatz and colleagues (2005) built a model of the Millennium Bridge in which walkers adjust their footsteps in response to sway, and showed that the sway starts suddenly once the crowd passes a threshold size. Applying such crowd-structure feedback reliably to new designs, where people's behaviour varies, remains hard.
- **Stabilising by shaking.** Kapitza (1951) showed that a pendulum's upside-down position can be made stable by vibrating its pivot quickly up and down. The effect is used in some particle traps (such as the Paul trap) and illustrates how vibration can create stability instead of destroying it.
- **Nonlinear resonance.** Real oscillators stiffen or soften as they swing harder, so the peak bends and can jump between two states as the driving frequency is swept. Predicting and controlling this, for example in tiny vibrating devices (MEMS) and superconducting circuits, is an active area of engineering and physics.

**Magnetic resonance's history.** Rabi measured nuclear magnetic resonance in beams in 1938. Bloch and Purcell (1946) did it in bulk matter, and Lauterbur and Mansfield turned it into body imaging, for which they shared the 2003 Nobel Prize in Physiology or Medicine.

Open: how to predict and control resonance in strongly nonlinear systems, and how crowds and structures feed back on each other.

?? What did the Millennium Bridge case teach engineers about resonance?
- Resonance only happens in glass.
- *Feedback between people and the structure can start a sway even when no single outside driver is at the bridge's frequency.
- Bridges cannot be damped.
- Footsteps are always out of step.
>> Walkers adapted their steps to the sway, which fed energy in and made it grow.

@@ rotation-torque
say: A twisting force called torque changes how fast something rotates, and heavy parts far from the centre resist it more.
mixup: Torque is not the same as force. A force pushes in a straight line; a torque twists, and depends on where you push as well as how hard. A long spanner needs less force for the same torque. Also, torque is not energy, though its unit (newton-metre) looks like a joule.
real: In May 2013 NASA's Kepler space telescope lost its second of four reaction wheels, spinning flywheels that hold the spacecraft's pointing steady by trading spin with the spacecraft body. With fewer than three working wheels, it could no longer point precisely at its original patch of sky. Engineers found they could balance it against the pressure of sunlight, and a new mission called K2 continued observing along the path of the ecliptic.

## 1
Try loosening a tight nut with a short spanner, and then with a long one. The long spanner is much easier, even though you push just as hard. Where you push matters as well as how hard.

Push a door near its hinges and it hardly moves. Push it at the handle, far from the hinges, and it swings easily. That twisting effect of a push is called **torque**.

Now think about a figure skater. Her arms are out and she turns slowly. She pulls them in and spins fast. With her arms in, her mass is closer to the middle, so it is easier to spin, and as nothing slows her down she turns faster. Heavy parts far from the centre resist spinning most. Bring them in and the spin speeds up.

?? Why does a figure skater spin faster when she pulls her arms in?
- Her arms push against the air.
- *With her mass closer to the centre it resists turning less, and her spinning momentum is kept, so she turns faster.
- The ice gives her a push.
- She gets lighter.
>> Spin quantity (angular momentum) is conserved, so a smaller spread of mass means a faster spin.

## 2
**Torque** is the turning effect of a force. For a force $F$ applied at distance $r$ from the pivot, at a right angle to the line from the pivot:

$$\tau = r F$$

Its unit is the newton-metre. Torque changes rotation in the way force changes straight-line motion ([[newton-laws]]):

$$\tau = I\alpha$$

where $\alpha$ is how quickly the spin rate changes (angular acceleration) and $I$ is the **moment of inertia**, a measure of how hard the object is to spin. Mass that is far from the axis counts more: for a small mass, $I = m r^2$.

**Spin has a conserved quantity.** The **angular momentum**, $L = I\omega$, stays constant when no outside torque acts. This is the rotating version of [[momentum]], and it explains the skater.

**Where you meet it.** Spanners, wheels, gears, turbines and the flywheels that store energy in some machines all depend on torque. A gear lets you trade speed for torque: a small gear driving a large one turns more slowly but with more twisting force.

**What it is not.** Torque is not force, and it is not energy. A pure twist can do work when it turns something through an angle.

**How to think about it.** Every straight-line idea has a rotating twin: force and torque, mass and moment of inertia, momentum and angular momentum. Learn the straight-line version well, and the spinning version follows. It builds on [[circular-motion]].

?? Which change makes a given nut easier to loosen with the same push?
- A shorter spanner.
- *A longer spanner, because torque is force times distance from the pivot.
- A lighter spanner.
- Pushing straight along the spanner.
>> Torque equals force times the distance from the pivot, measured at right angles.

## 3
**Spanner.** To loosen a nut you need 10 N m.

- With a 0.20 m spanner: $F = 10/0.20 = 50$ N.
- With a 0.50 m spanner: $F = 10/0.50 = 20$ N.

**Skater.** Suppose with arms out her moment of inertia is $I_1 = 3.0$ kg m² and she spins at $\omega_1 = 2$ rad/s (about one turn every 3 s).

1. Angular momentum: $L = 3.0 \times 2 = 6.0$ kg m²/s.
2. She pulls her arms in, and $I_2 = 1.2$ kg m².
3. $L$ is kept: $\omega_2 = 6.0/1.2 = 5$ rad/s, about 0.8 turns per second.

**Where does the energy come from?**

| | Arms out | Arms in |
|---|---|---|
| Moment of inertia | 3.0 | 1.2 |
| Spin rate (rad/s) | 2 | 5 |
| Kinetic energy $\tfrac12 I\omega^2$ | 6 J | 15 J |

The extra 9 J comes from the work she does pulling her arms in against the "pull" outward that she feels, the same inward force needed in [[circular-motion]].

**A flywheel.** A flywheel with $I = 1$ kg m² spinning at 10,000 rev/min ($\omega \approx 1047$ rad/s) stores $\tfrac12 \times 1 \times 1047^2 \approx 548{,}000$ J, about 0.15 kWh.

?? A skater's moment of inertia drops from 3.0 to 1.5 kg m². By what factor does her spin rate change?
- It halves.
- It stays the same.
- *It doubles.
- It quadruples.
>> Angular momentum $I\omega$ is conserved, so halving $I$ doubles $\omega$.

## 4
**Under the hood (specialist)**

**Torque as a vector.** In full, $\vec\tau = \vec r \times \vec F$, with direction along the axis of the twist (right-hand rule), and $\vec\tau = d\vec L/dt$. Only the part of the force at right angles to $\vec r$ makes a torque: $\tau = rF\sin\theta$.

**Moment of inertia of common shapes** (about the central axis, mass $M$, radius $R$).

| Shape | $I$ |
|---|---|
| Thin hoop | $MR^2$ |
| Solid disc | $\tfrac12 MR^2$ |
| Solid sphere | $\tfrac25 MR^2$ |

**Race down a slope.** For something rolling without slipping, the acceleration is $a = g\sin\theta/(1 + I/(MR^2))$. Sphere: factor $1/1.4 = 0.71$. Disc: $1/1.5 = 0.67$. Hoop: $1/2 = 0.5$. So sphere beats disc beats hoop, whatever the masses and radii, because less of the energy is spent on spinning.

**Rotational energy and power.** $E = \tfrac12 I\omega^2$ and $P = \tau\omega$. A motor delivering 200 N m at 3000 rev/min ($\omega \approx 314$ rad/s) has output power of about 63 kW. This is why gearing matters: an engine's torque and speed are traded through the gearbox.

**Gyroscopes.** A spinning wheel resists changes in its axis. A sideways torque makes the axis turn at right angles to the push (precession) at a rate $\Omega = \tau/L$. This is how a spinning top stays up, and how inertial navigation systems hold their direction.

**Tumbling objects.** A rigid body spins stably about its largest and smallest axes, but about the middle one it flips over repeatedly. You can see this with a tennis racket thrown up with a twist, and astronauts have filmed it in orbit.

**Where AI meets it.** The link is with robotics ([[robotics]]). Robot arms and legs are moved by motors, so the controller's job is to choose torques at the joints. The rotating form of Newton's law is the model that planners use, and learned controllers either output torques directly or targets that a lower-level loop turns into torques ([[deep-rl]]). The analogy to the skater is loose: robots rarely use angular-momentum conservation on purpose, except in space robots and balancing control.

?? Why does a solid sphere roll down a slope faster than a hoop of the same mass and radius?
- It is heavier.
- *Less of its energy goes into spinning, because its mass is closer to the axis, so it has a smaller moment of inertia.
- Hoops are slowed by air only.
- It has more friction with the slope.
>> Its smaller $I$ means more of the gain in kinetic energy shows up as forward speed.

## 5
**Open problems in the field.**

- **The falling cat.** A cat dropped upside down lands on its feet, though it has no external torque and starts with zero angular momentum. It twists parts of its body in a sequence that changes its orientation without ever having net spin. Kane and Scher (1969) modelled this with two rotating halves, and Shapere and Wilczek (1989) showed that such "swimming without push" is described by a geometric idea. The full motion of a flexible, living body remains hard to model.
- **Unstable tumbling.** The flipping of a spinning wing-nut in space (the Dzhanibekov effect, reported by a Soviet cosmonaut in 1985) is well explained by the equations for a rigid body but sensitive in real bodies with flexible parts and fluid inside.
- **Frame dragging.** Gravity Probe B (results in 2011) measured how a spinning Earth twists spacetime, using the tiny precession of gyroscopes. Precision was modest, and related effects are being tested using the orbits of satellites and pulsars.

**Where physics and AI meet.** Hwangbo and colleagues (2019) trained a controller for a four-legged robot in simulation and then ran it on the real machine. The learned controller made the robot recover from falls and run faster than the hand-designed one. Bridging the gap between simulation and a real robot's motors, friction and flex is a main difficulty, and it is not clear how well such controllers cope with unusual situations.

Open: how to model and control flexible bodies that change their shape as they turn, and how to make learned controllers safe in the real world.

?? How can a falling cat turn itself over in the air, without any outside torque?
- It pushes on the air with its tail.
- *It changes the shape of its body in a cycle, which can rotate the whole body without needing net angular momentum.
- It breaks conservation of angular momentum.
- It bounces off the air like a ball.
>> Shape changes can reorient a body while its total angular momentum stays at zero.

@@ gravity-orbits
say: A satellite or planet stays in orbit because it keeps falling around the thing it circles instead of into it.
mixup: Astronauts on the space station are not beyond the reach of gravity. At that height gravity is still about nine tenths as strong as on the ground. They float because they and the station are falling together, all the time, around the Earth.
real: Sputnik 1, the first artificial satellite, was launched by the Soviet Union on 4 October 1957. It went round the Earth about every 96 minutes in an oval orbit, and its radio beeps were heard around the world. It was a living demonstration of an idea Isaac Newton had imagined with a cannon on a mountain in the 1680s: fire fast enough sideways and the ground curves away as fast as the ball falls.
 
## 1
Imagine standing on a very tall mountain and throwing a ball. It curves down and lands some way off. Throw harder and it lands further away. Now imagine you could throw it so fast that, as it falls, the Earth's curved surface drops away beneath it by exactly as much. The ball keeps falling, and keeps missing the ground. It has gone into orbit.

That is all an orbit is: falling and missing. The Moon is falling towards the Earth all the time. It is also moving sideways so fast that it never gets any closer. The pull of gravity bends its path into a circle-like loop instead of letting it fly off in a straight line, or crash.

So the Moon does not crash into the Earth for the same reason a ball thrown fast enough would not: it is moving sideways quickly enough that the ground keeps curving away.

?? If gravity pulls the Moon, why does it not crash into the Earth?
- Gravity does not reach the Moon.
- *The Moon is moving sideways so fast that as it falls towards Earth, it keeps missing.
- The Moon is too light to fall.
- Something pushes the Moon away to balance gravity.
>> Gravity keeps bending its path, and its sideways speed keeps it from ever reaching the ground.

## 2
An **orbit** is the path of one body falling freely around another, held by gravity. Two things set it: the pull of gravity, and the sideways speed.

- Too slow: the path curves into the ground, and it falls.
- Just right: a circle, at the **orbital speed** $v = \sqrt{GM/r}$.
- A little faster: an oval (ellipse) that swings further out and comes back.
- Fast enough, $\sqrt{2}$ times the circular speed: it escapes and never returns.

Gravity is the inward force that [[circular-motion]] needs ([[gravity-weight]]), and an orbit is a [[projectiles|projectile]] thrown so fast that the ground curves away.

**Where you meet it.** Satellites for navigation, weather and communication, and the paths of space probes, all follow orbit physics. Planets, moons and artificial satellites share the same rules ([[solar-system]]), and the same laws hold stars together in galaxies.

**What it is not.** Orbiting does not mean escaping gravity. And higher orbits are slower, not faster: a satellite further out has a longer way round and a weaker pull, so its speed is lower and its period longer.

**How to think about it.** In orbit, speed and height are tied together. To catch up with a satellite ahead of you, you slow down (dropping to a lower, faster orbit) rather than speeding up. To go higher you speed up, and end up moving more slowly on the way round.

?? A satellite moves to a higher circular orbit. What happens to its orbital speed?
- It increases.
- *It decreases.
- It stays exactly the same.
- It becomes zero.
>> $v = \sqrt{GM/r}$ falls as $r$ increases.

## 3
**The space station.** The station orbits at about 400 km above the surface, so its distance from the Earth's centre is $r = 6371 + 400 = 6771$ km. With $GM = 3.986 \times 10^{14}$ m³/s² for the Earth:

1. $v = \sqrt{GM/r} = \sqrt{3.986\times10^{14} / 6.771\times10^{6}} \approx 7670$ m/s, about 27,600 km/h.
2. One lap: $2\pi r / v = 2\pi \times 6.771\times10^{6} / 7670 \approx 5540$ s, about 92 minutes.
3. So the crew sees about 16 sunrises a day.

**The Moon and the apple.** Newton checked that the same gravity acts on both. The Moon is about 60 Earth radii away, so gravity there should be $1/60^2 = 1/3600$ of the ground value: $9.8/3600 \approx 0.0027$ m/s². The Moon's actual inward acceleration is $v^2/r$ with $v \approx 1022$ m/s and $r = 3.84 \times 10^{8}$ m, which is $\approx 0.0027$ m/s². They match.

**Falling and missing.** In one second the Moon falls about $\tfrac12 \times 0.0027 \times 1^2 \approx 1.4$ mm towards the Earth, while it moves 1022 m sideways. The curve of the Earth drops away by about 5 m for every 8 km you go sideways, so a ball would need to move at about 8 km/s to keep up, near the speed in a low orbit.

| Orbit | Height | Speed | Period |
|---|---|---|---|
| Space station | 400 km | 7.67 km/s | 92 min |
| GPS satellites | about 20,200 km | about 3.9 km/s | about 12 h |
| Geostationary | about 35,800 km | about 3.07 km/s | 23 h 56 min |
| Moon | 384,000 km | 1.02 km/s | 27.3 days |

Geostationary satellites orbit once per day above the equator, so they hang above a fixed spot, ideal for television and weather views.

?? A satellite's distance from Earth's centre is four times as large as another's. Compared with the nearer one, its circular speed is:
- Four times as great.
- *Half as great.
- A quarter as great.
- The same.
>> Speed goes as one over the square root of the distance, so four times the distance halves the speed.

## 4
**Under the hood (specialist)**

**Kepler's laws from Newton.** Orbits are ellipses with the central body at a focus; a line from the body sweeps equal areas in equal times (angular momentum is conserved); and the period squared is proportional to the cube of the average distance: $T^2 = 4\pi^2 a^3/(GM)$.

**Energy.** For an orbit with semi-major axis $a$, the total energy per unit mass is $-GM/(2a)$, so bigger orbits have higher (less negative) energy, and the speed at any distance $r$ is given by the vis-viva equation $v^2 = GM\left(\dfrac{2}{r} - \dfrac{1}{a}\right)$. Escape speed from the surface is $\sqrt{2GM/R} \approx 11.2$ km/s for Earth.

**Moving between orbits.** The Hohmann transfer is the cheapest two-burn path between circular orbits: a burn to stretch the orbit into an ellipse, then a second burn at the far end to round it off. Spacecraft also use gravity assists, taking momentum from a planet as they pass.

**Real orbits are messy.**

- Earth is not a perfect sphere: its equatorial bulge makes orbits slowly twist (precession). Sun-synchronous orbits use that twist on purpose to pass over the same place at the same time each day.
- Low orbits meet thin air, so drag drags satellites down; the station needs regular boosts.
- Three or more bodies have no general formula. Their motion is found by numerical integration.
- Mercury's orbit turns by about 43 arcseconds per century more than Newton predicts. General relativity explains it exactly.

**How it is measured.** Radar and laser ranging, GPS timing, and tracking networks follow thousands of objects, and compare with orbital models, which are adjusted as new data comes in.

**Where AI meets it.** Orbits are a testing ground for machine learning in science, rather than a source of AI ideas ([[ai-for-science]]). Cranmer and colleagues (2020) trained neural networks on simulated groups of bodies pulling on each other, and showed that, with the right structure, the network's internal pieces could be turned back into formulas close to Newton's inverse-square law. The analogy is loose: the network is not discovering physics from nothing, since the structure given to it already matches how forces between objects work. Learned models are also tried for fast prediction of satellite positions, but classic numerical methods remain the reliable choice where safety matters.

?? What does Kepler's third law say?
- Every orbit is a circle.
- *The square of the orbital period is proportional to the cube of the orbit's average distance.
- Planets move fastest when furthest from the Sun.
- Orbits do not depend on mass at all.
>> $T^2 \propto a^3$, which follows from the inverse-square law of gravity.

## 5
**Open problems in the field.**

- **Is the solar system stable?** Poincaré showed in the 1890s that the general three-body problem has no neat solution and can be chaotic. Laskar (1989) ran very long calculations and found that the inner planets' orbits are chaotic, with small errors growing by a factor of about e (nearly three) every 5 million years or so. Later work (Laskar and Gastineau, 2009) found only about a 1% chance that Mercury's orbit becomes unstable within 5 billion years. Sensitive predictions beyond a few tens of millions of years are not possible.
- **Missing mass.** Rubin and Ford (1970) found that stars in the Andromeda galaxy move faster at large distances than the visible mass can explain ([[dark-matter-energy]]). Most astronomers think the answer is unseen dark matter. Milgrom (1983) proposed changing the law of gravity at very low accelerations (MOND). No theory yet matches every observation from the scale of galaxies to the whole universe.
- **Space debris.** Kessler and Cour-Palais (1978) warned that collisions between objects in orbit create debris that causes more collisions. As satellite numbers rise, how to keep busy orbits safe is a growing problem of tracking, rules and removal.

**Where physics and AI meet.** Alongside Cranmer and colleagues (2020), researchers have used machine learning to speed up simulations of many-body systems and to find patterns in orbit data. What none of it replaces is the understanding that gives the inverse-square law its meaning.

Open: how stable the solar system is over billions of years, what supplies the extra pull in galaxies, and how to keep orbits usable.

?? What did Laskar (1989) find about the inner planets?
- Their orbits are exactly periodic.
- *Their long-term motion is chaotic, so tiny uncertainties grow over millions of years.
- They will collide within a century.
- Their orbits are circles.
>> Small errors grow severalfold every few million years, limiting long-range prediction.

@@ particle-model
say: Solids, liquids and gases are explained by how closely and how freely their tiny particles move.
mixup: Particles in a solid are not still. They jiggle on the spot all the time. And there is nothing between the particles in a gas: it is empty space, not air or "more particles" filling the gaps.
real: In 1827 the botanist Robert Brown saw tiny grains from pollen jittering endlessly in water under a microscope. In 1905 Albert Einstein explained this as the effect of unseen water molecules knocking the grains about, and worked out a formula for how far they should wander. Jean Perrin measured it carefully around 1908, and the results gave a value for the number of molecules in a mole. Perrin received the 1926 Nobel Prize in Physics, and the work settled the long argument over whether atoms were real.

## 1
Imagine a school hall. At assembly, children sit in rows, shoulder to shoulder, each one wriggling in their seat but staying put. That is a **solid**: particles packed tightly, held in place, jiggling on the spot.

At break, the hall is crowded with children sliding past each other, still close but free to move around. That is a **liquid**: particles touching, but able to flow past each other.

At the end of the day, the hall is nearly empty and the few children left run about wildly and bounce off the walls. That is a **gas**: particles far apart, moving fast and freely.

The idea is called the **particle model**. It explains why a brick keeps its shape, why water takes the shape of its glass, and why a gas fills any room.

?? Why can you pour water but not a brick?
- Water particles are smaller.
- *In water the particles can slide past each other, while in a brick they are locked in place.
- Water has no particles.
- Bricks are colder.
>> Particles that are close but free to move make a liquid, and particles held in fixed positions make a solid.

## 2
The **particle model** says all matter is made of tiny particles (atoms, molecules or ions, see [[atoms-structure]]) that are always moving, and that the state of matter depends on how close they are and how strongly they pull on each other.

| State | Arrangement | Movement | Shape and volume |
|---|---|---|---|
| Solid | Tightly packed, regular | Vibrate in place | Fixed shape, fixed volume |
| Liquid | Close, irregular | Slide past each other | Takes the container's shape, fixed volume |
| Gas | Far apart | Fly around, colliding | Fills the container, volume changes easily |

**Heat and temperature.** The hotter a thing is, the faster its particles move on average ([[heat-and-temperature]]). **Pressure** in a gas comes from particles hitting the walls ([[gas-laws]]).

**Where you meet it.** Chemistry, cooking, weather and materials design all use the picture of matter as moving particles. Why a gas can be squashed but a liquid cannot, why smells spread, why a balloon swells when warmed: all are answered by the same picture.

**What it is not.** It is a model, not a photograph. Real particles are not hard balls, and the quantum picture is richer. Also, it does not say particles are alive: movement comes from energy, and nothing needs to keep them going.

**How to think about it.** Always ask: how close are the particles, how fast are they moving, and how strongly do they attract? Those three answers explain most behaviour of matter, and they set up [[specific-heat]] and [[state-changes]].

?? Why can a gas be squashed into a smaller space much more easily than a liquid?
- Gas particles are heavier.
- *Gas particles are far apart, with lots of empty space between them, so they can be pushed closer.
- Liquids are made of larger atoms.
- Gases have no pressure.
>> In a liquid the particles already touch, so there is little room left to squeeze.

## 3
**How far apart are the particles?**

Take one mole of water, 18 g, which occupies about 18 cm³ and holds $6.02 \times 10^{23}$ molecules.

- Volume per molecule: $18\ \text{cm}^3 / 6.02\times10^{23} \approx 3.0 \times 10^{-23}$ cm³, a cube with side about $0.31$ nm.
- A water molecule is itself roughly 0.3 nm across, so in a liquid the molecules practically touch.

Now one mole of air at room temperature and normal pressure takes about 24 litres.

- Volume per molecule: $24{,}000\ \text{cm}^3 / 6.02 \times 10^{23} \approx 4.0 \times 10^{-20}$ cm³. The side of that cube is about 3.4 nm.
- So in a gas the spacing is roughly 10 molecule widths. Volume per molecule is about 1300 times bigger than in liquid water, which fits the rough rule that a gas is about a thousand times less dense than the liquid it forms from.

**How fast?** For nitrogen at 300 K, molecules move at about 500 m/s on average, faster than the speed of sound in air (about 340 m/s), but they collide with others every 70 nm or so, so they get nowhere fast. That is why a smell takes seconds to cross a room, much slower than the molecules' speed.

**Heating.** Heat a solid and its particles vibrate harder. Eventually the vibrations beat the attractions and the solid melts. Heat a liquid more and the fastest particles escape as a gas.

?? In a gas, about how much more volume does each molecule take up than in the liquid?
- About the same.
- About 10 times.
- *Roughly 1000 times.
- About a million times.
>> The volumes per molecule are about $4\times10^{-20}$ cm³ and $3\times10^{-23}$ cm³, a ratio of over a thousand.

## 4
**Under the hood (specialist)**

**Kinetic theory.** Treat gas particles as tiny balls that collide with the walls. The result is the ideal gas law, $PV = NkT$, and the link between temperature and motion: the average kinetic energy per particle is $\tfrac32 kT$, where $k = 1.38 \times 10^{-23}$ J/K. So $v_{\text{rms}} = \sqrt{3kT/m}$. For nitrogen at 300 K, $m = 4.65 \times 10^{-26}$ kg, giving $v_{\text{rms}} \approx 517$ m/s.

**Not all particles move at the same speed.** The Maxwell-Boltzmann distribution gives the spread of speeds: a few are very slow, a few very fast, and more are in between. The chance of a given energy falls as $e^{-E/kT}$ ([[boltzmann-distribution]]). That tail is what lets a liquid evaporate below its boiling point.

**Forces between particles.** The Lennard-Jones model, $U(r) = 4\varepsilon\left[(\sigma/r)^{12} - (\sigma/r)^6\right]$, captures a strong push at very short range and a weak pull at longer range, enough to give gas, liquid and solid phases ([[intermolecular]]). The state is the result of a contest between the thermal energy $kT$ and the depth of the attraction $\varepsilon$.

**Computer simulation.** Molecular dynamics steps Newton's laws for thousands to billions of particles, with time steps of about 1 femtosecond ($10^{-15}$ s). It reproduces melting, boiling and diffusion, but is limited by the cost of the force calculations and by short simulated times (microseconds are hard).

**Limits of the simple picture.**

- Light atoms such as hydrogen and helium need quantum mechanics at low temperature. Liquid helium never freezes at normal pressure.
- Glass has no regular crystal arrangement but behaves as a solid: a frozen liquid structure.
- Plasma (charged gas) is a fourth state, and there are others, like liquid crystals and supercritical fluids.

**Where AI meets it.** Two links are real.

- **Machine-learned force fields.** Behler and Parrinello (2007) showed that a neural network can learn how the energy of a cluster of atoms depends on their positions from quantum calculations, then be used to run simulations much faster than the quantum calculation itself ([[ai-for-science]], [[materials-science]]).
- **A shared formula.** The chance of an energy $E$ at temperature $T$, proportional to $e^{-E/kT}$, is the same shape as the softmax with temperature used to turn scores into probabilities ([[softmax]], [[sampling]]). The name "temperature" in sampling is borrowed from this. The analogy is a formula only: a language model has no molecules, and its temperature is a dial, not a measured heat.

?? In the kinetic theory of gases, what does temperature measure?
- The total number of particles.
- *The average kinetic energy of the particles.
- The size of the particles.
- The pressure on the walls.
>> Average kinetic energy per particle is $\tfrac32 kT$.

## 5
**Open problems in the field.**

- **Glass.** Why a liquid becomes rigid as it cools without crystallising is still unexplained. The physicist Philip Anderson suggested in 1995 that glass might be the deepest unsolved problem in solid-state theory. Whether there is a true phase transition hidden underneath is argued.
- **Water.** Despite its simple molecule, water has a long list of odd properties, such as being densest at 4 °C. One proposal (Poole and colleagues, 1992) is that supercooled water has two liquid forms ending at a special critical point, but it hides in a region where water freezes too fast to study easily, and the idea is still tested and debated.
- **From particles to behaviour.** Alder and Wainwright (1957) ran an early computer simulation of hard spheres and saw them freeze into an ordered solid by themselves, though they had no attraction at all. How collective behaviour comes from simple rules is still being worked out in many areas.

**Where physics and AI meet.** Machine-learned potentials of the Behler-Parrinello kind have grown into a major tool: they can run simulations with near-quantum accuracy for large systems and long times, and are used on batteries, catalysts and water. Challenges remain: they can fail in situations unlike their training data, and checking their reliability on rare events such as nucleation is hard.

Open: what makes glass rigid, whether water has a hidden critical point, and how reliably machine-learned force fields work beyond the cases they were trained on.

?? What did the early hard-sphere simulations of Alder and Wainwright (1957) show?
- Hard spheres can never be ordered.
- *Spheres with only repulsion can still freeze into an ordered solid, as density increases.
- Computers cannot simulate particles.
- Gases always condense.
>> Packing alone can produce a solid, with no attraction needed.

@@ specific-heat
say: Different materials need different amounts of energy to warm up by one degree.
mixup: Specific heat capacity is not how hot something gets or how well it conducts heat. It is how much energy a given mass needs for each degree of warming. Water takes a lot, which is why it warms slowly and stays warm slowly. Metals heat quickly because they need little, even though they also conduct well.
real: In 1819 the French scientists Pierre Louis Dulong and Alexis Petit measured the heat capacities of many solid elements. They found that, per atom rather than per gram, the numbers were nearly the same for most. The pattern, now called the Dulong-Petit law, helped chemists estimate atomic masses at a time when they were still being debated.

## 1
On a sunny day at the beach, the sand is too hot to stand on. The sea next to it feels cool. Yet the same sun shone on both for the same hours, delivering the same energy per square metre.

The difference is in how much energy it takes to warm each one. Sand warms quickly: a little energy gives a big rise in temperature. Water needs a great deal more energy for the same rise. It is like a bucket and a cup: pour in the same amount of water, and the cup fills far higher than the bucket.

That "size of bucket" for heat is the **specific heat capacity**. It is large for water, small for metals and sand.

?? Why does sand burn your feet at the beach while the sea stays cool?
- The sun does not shine on the sea.
- *Sand needs much less energy per degree, so it heats up more, while water takes far more energy for each degree.
- Sand is closer to the sun.
- The sea makes heat disappear.
>> Water has a high specific heat capacity, and sand a low one.

## 2
The **specific heat capacity**, $c$, of a material is the energy needed to raise the temperature of 1 kg of it by 1 °C (or 1 K). The unit is joules per kilogram per degree.

$$Q = m\,c\,\Delta T$$

where $Q$ is the energy added, $m$ the mass and $\Delta T$ the temperature rise.

Some typical values (J/kg/K):

- Water: about 4186
- Ice: about 2100
- Dry sand: about 800
- Aluminium: about 900
- Iron: about 450
- Copper: about 385

**Where you meet it.** Cooling systems, storage heaters, cooking pans and climate itself, with oceans warming slowly, depend on how much heat a material holds. A hot-water bottle works because water holds so much heat, and a copper pan heats quickly because copper needs little.

**What it is not.** It is not the same as temperature ([[heat-and-temperature]]) and not the same as conductivity. A material with a high $c$ can still conduct heat slowly or quickly. And it is not "how well it holds heat" in the sense of insulation.

**How to think about it.** Heat capacity is a measure of how many ways the particles can store energy ([[particle-model]]). More ways to store, or more particles per kilogram, means more energy is soaked up before the average motion, the temperature, rises. It then leads to [[state-changes]], where energy goes in with no temperature change at all.

?? Which needs more energy to warm by 10 °C: 1 kg of water or 1 kg of iron?
- Iron.
- *Water, by roughly nine times.
- They need the same.
- Neither needs any energy.
>> Water's $c$ is about 4186 J/kg/K and iron's about 450.

## 3
**Beach.** Let each of 1 kg of water and 1 kg of dry sand absorb 100,000 J from the sun.

- Water: $\Delta T = Q/(mc) = 100{,}000/(1 \times 4186) \approx 24$ °C.
- Sand: $\Delta T = 100{,}000/(1 \times 800) = 125$ °C.

Sand heats about five times as much. In practice the sea warms far less than this, because the sunlight reaches down several metres, waves mix the heat into deep water, and evaporation takes some away. All of that, plus water's high $c$, keeps the sea mild.

**Several materials, same energy.** 100 kJ added to 1 kg:

| Material | $c$ (J/kg/K) | Temperature rise |
|---|---|---|
| Water | 4186 | 24 °C |
| Ice | 2100 | 48 °C |
| Aluminium | 900 | 111 °C |
| Iron | 450 | 222 °C |
| Copper | 385 | 260 °C |

**The Dulong-Petit pattern.** Multiply $c$ by the mass of one mole (molar mass) to get energy per mole per degree.

- Copper: $385 \times 0.0635 \approx 24.4$ J/mol/K.
- Iron: $450 \times 0.0559 \approx 25.2$ J/mol/K.
- Aluminium: $900 \times 0.0270 \approx 24.3$ J/mol/K.

All are close to 25 J/mol/K. Per atom, a solid stores roughly the same energy per degree. Light atoms in a kilogram are more numerous, so aluminium has a larger $c$ per kg than copper.

?? 1 kg of water and 1 kg of copper absorb the same energy. Roughly how do their temperature rises compare?
- Equal.
- Copper rises about 2 times more.
- *Copper rises about 11 times more than water, since 4186/385 is about 11.
- Water rises more.
>> Temperature rise is inversely proportional to $c$, so the lower-$c$ copper rises more.

## 4
**Under the hood (specialist)**

**Why 25 J/mol/K for solids?** In classical physics, each particle in a solid can vibrate in three directions, and each direction holds $kT$ of energy on average (half kinetic, half potential). Per mole that gives $3RT$ and a heat capacity $C = 3R \approx 24.9$ J/mol/K, the Dulong-Petit value.

**Gases and equipartition.** The more ways to store energy, the larger $C$: a monatomic gas (helium) has $C_V = \tfrac32 R \approx 12.5$; a diatomic gas (nitrogen) at room temperature has $\tfrac52 R \approx 20.8$ (movement plus two rotations; vibration is "frozen out"). For gases, heating at constant pressure also does work pushing back the surroundings, so $C_P = C_V + R$.

**Where classical physics fails.** At low temperature, heat capacities of solids fall towards zero. Einstein (1907) explained this by saying that vibration energy comes in packets (quanta), and a vibration can only absorb energy once the thermal energy $kT$ is large enough to excite it. Debye (1912) refined the model, predicting that $C$ grows as $T^3$ at low temperatures, as seen in experiments. It was among the first strong supports for the quantum theory of matter.

**Why is water's so high?** One mole of water, 18 g, has $c \approx 75$ J/mol/K, about three times the Dulong-Petit value. Water has three atoms per molecule, and hydrogen bonds between molecules mean extra motions are active, which soak up energy.

**How it is measured.** Calorimetry: add known electrical energy $Q = VIt$ to a sample in an insulated container and record the temperature rise. Differential scanning calorimetry compares the heat needed for a sample and an empty pan as both heat at the same rate, and is used for drugs, plastics and food.

**Where AI meets it.** The connection is through the machines that run AI. Modern AI chips may dissipate hundreds of watts to around a kilowatt each, and a rack of them far more, so keeping them cool means carrying heat away in a fluid, and the fluid's specific heat decides how much can be carried per litre per degree ([[cooling]], [[datacentres]], [[ai-chips]]). Water-based loops carry far more heat than air, because water has a large $c$ and is far denser: per litre, water absorbs about 3500 times as much heat per degree as air.

Climate models also depend on it: the oceans' heat capacity governs how fast the planet warms ([[weather-climate-models]]).

?? Why does a monatomic gas have a lower molar heat capacity than a diatomic gas at room temperature?
- Monatomic atoms are heavier.
- *Diatomic molecules can also store energy in rotation, so more energy is needed per degree.
- Diatomic gases are colder.
- Monatomic gases do not have temperature.
>> More ways to store energy mean more energy per degree, as equipartition predicts.

## 5
**Open problems in the field.**

- **Where the extra heat goes.** More than 90% of the extra heat trapped by greenhouse gases in recent decades has been absorbed by the oceans, thanks to water's heat capacity and the sea's mixing ([[climate-change]]). How that heat is spread and how long it takes to come back out is a central question for sea-level rise (heated water expands) and for predicting climate.
- **Negative heat capacity.** Lynden-Bell and Wood (1968) showed that self-gravitating systems, like star clusters, can have a negative heat capacity: lose energy and they heat up. That clashes with the textbook rule that heat capacity is positive, which holds for ordinary matter in contact with a heat bath. How to treat such systems in statistical physics is still discussed.
- **Complex materials.** Predicting the heat capacity of liquids, glasses and strongly interacting quantum materials from first principles remains hard. Glassy materials show extra contributions at low temperatures that are not fully explained.

**Where physics and AI meet.** Climate and weather models, and the learned models now rivalling them in some tasks, need an accurate account of how much heat oceans and the atmosphere store ([[weather-ai]]). The AI side does not change the physics: the specific heats are inputs, either built in or learned from data. Whether purely learned models handle slow, long-term ocean heat storage as well as they handle short forecasts is not yet settled.

Open: how ocean heat uptake will evolve, and how to understand heat capacity in glasses and strongly interacting materials.

?? What did Einstein (1907) explain about heat capacities?
- Why water is wet.
- *Why they fall at low temperatures: vibrational energy comes in quanta that cannot be excited when $kT$ is too small.
- Why metals conduct.
- Why gases expand.
>> Classical physics predicted a constant value, and quantum theory explained the drop.

@@ state-changes
say: Melting and boiling take in energy without raising the temperature, because the energy goes into loosening the particles.
mixup: Temperature does not rise while a substance melts or boils, even though heat is still flowing in. The heat is not "lost". It goes into pulling particles apart, and comes back out when the substance freezes or condenses. And boiling is not the same as evaporating: water evaporates from a puddle at any temperature.
real: In the early 1760s the Scottish chemist Joseph Black found that when ice melts, it absorbs a large amount of heat without getting any warmer. He called it latent, meaning hidden, heat. His friend James Watt, who worked in Glasgow, was helped by this idea of the large hidden heat in steam when he improved the steam engine.

## 1
Put a pan of cold water on the hob. The temperature climbs and climbs until the water boils at about 100 °C. Then something odd happens. The flame is still on, the water is still taking in heat, but the thermometer stops rising. It sits at 100 °C until the last drop has turned to steam.

Where is the energy going? Into the water turning to steam. In water, the particles cling to each other. To become steam they must break free, and that takes energy, just as it takes effort to pull apart a crowd holding hands. Until they are all free, the energy pays for pulling, not for speeding up.

The same happens in ice that is melting: the ice and slush sit at 0 °C while the heat goes into loosening the particles. This hidden energy is called **latent heat**.

?? Why does the temperature of boiling water stop rising while the heat is still on?
- The thermometer breaks.
- *The energy goes into loosening the particles from each other instead of speeding them up.
- The heat stops reaching the water.
- Steam is always at 100 °C because it is lighter.
>> The energy is used to overcome the attraction between particles during the change of state.

## 2
A **change of state** is when a substance moves between solid, liquid and gas: melting, freezing, boiling, condensing, and others. Temperature is tied to how fast particles move on average ([[heat-and-temperature]]). During a change of state, the added or removed energy goes into the attractions between particles ([[particle-model]], [[intermolecular]]), and the temperature stays put.

The energy needed to change 1 kg of a substance from one state to another, without changing temperature, is its **specific latent heat**:

$$Q = m\,L$$

For water:

- Melting ice: $L_f \approx 334$ kJ/kg.
- Boiling water: $L_v \approx 2260$ kJ/kg.

Boiling takes far more energy than melting because to make a gas you must pull the particles completely apart, not just let them slide.

**Where you meet it.** Steam power, refrigerators, air conditioning and sweating all work through latent heat. Sweat cools you because evaporating it takes latent heat from your skin. Ice cools a drink more than cold water would, because melting soaks up 334 kJ for every kilogram. A fridge's liquid evaporates inside, taking in heat, and condenses outside, giving it out.

**What it is not.** It is not a temperature, and it is not wasted energy. Energy is fully returned when the change is reversed. Also, steam at 100 °C burns worse than water at 100 °C, because it also releases 2260 kJ/kg when it condenses on your skin.

**How to think about it.** Think of two phases of energy use: first, energy raises the temperature (that is [[specific-heat]]); then, at the melting or boiling point, energy rearranges the particles. The heating graph has slopes and flat steps.

?? Why does steam at 100 °C cause a worse burn than water at 100 °C?
- Steam is hotter.
- *When steam condenses on the skin it also releases its large latent heat.
- Steam is heavier.
- Water cannot burn skin.
>> Condensation gives back the 2260 kJ/kg that was needed to boil it.

## 3
**Heating 1 kg of ice from −20 °C to steam at 120 °C.** Use $c_{\text{ice}} = 2100$, $c_{\text{water}} = 4186$, $c_{\text{steam}} \approx 2010$ J/kg/K.

| Stage | Calculation | Energy |
|---|---|---|
| Warm ice, −20 to 0 °C | $1 \times 2100 \times 20$ | 42 kJ |
| Melt at 0 °C | $1 \times 334$ | 334 kJ |
| Warm water, 0 to 100 °C | $1 \times 4186 \times 100$ | 419 kJ |
| Boil at 100 °C | $1 \times 2260$ | 2260 kJ |
| Warm steam, 100 to 120 °C | $1 \times 2010 \times 20$ | 40 kJ |
| **Total** | | **about 3095 kJ** |

**Reading the graph.** If you plot temperature against energy added, you get slopes and two flat steps. The boiling step is long: 2260 kJ is about 5.4 times the 419 kJ needed to take the same water from 0 °C to 100 °C.

**Kettle.** A 3 kW kettle supplies 3 kJ each second. Boiling away 1 kg of water that is already at 100 °C would take $2260/3 \approx 753$ s, about 12.5 minutes. That is why a kettle that switches off when the water first boils holds almost all of its water.

**Sweat.** Evaporating 100 g of sweat takes about $0.1 \times 2400 = 240$ kJ from the body, about 40 minutes of a resting body's heat output (roughly 100 W): a lot of cooling for a small amount of water.

**Check by hand.** How much energy does it take to melt 0.5 kg of ice at 0 °C? $0.5 \times 334 = 167$ kJ.

?? In the table, what share of the total energy goes into boiling?
- About 10%.
- About 50%.
- *About 73%.
- About 95%.
>> $2260/3095 \approx 0.73$.

## 4
**Under the hood (specialist)**

**Why the temperature stays flat.** At a first-order transition, two phases coexist. Adding heat converts matter from one phase to the other at the same temperature and pressure, because the two phases have equal free energy there. The latent heat is the jump in entropy times the temperature: $L = T\,\Delta S$.

**Boiling point depends on pressure.** The Clausius-Clapeyron relation gives the vapour pressure curve:

$$\ln\frac{P_2}{P_1} = -\frac{\Delta H_{\text{vap}}}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)$$

With $\Delta H_{\text{vap}} = 40.7$ kJ/mol for water, from 373.15 K (1 atm) to 363.15 K (90 °C): the bracket is $2.754\times10^{-3} - 2.680\times10^{-3} \approx 7.4 \times 10^{-5}$, and $\Delta H/R \approx 4895$ K, so $\ln(P_2/P_1) \approx -0.36$ and $P_2 \approx 0.70$ atm. That is close to the measured 0.69 atm. On the top of Everest, with pressure around a third of sea level, water boils at about 70 °C, which is why tea tastes poor and pressure cookers are used.

**Trouton's rule.** For many simple liquids, the entropy of vaporisation is about 85 to 88 J/mol/K. Water's is higher, about 109, because liquid water is unusually ordered by hydrogen bonds, so the jump to gas is bigger.

**Phase diagrams.** The solid-liquid-gas boundaries meet at the triple point (273.16 K, 611.7 Pa for water). The liquid-gas line ends at a critical point (about 647 K and 22 MPa for water) beyond which liquid and gas cannot be told apart.

**Engineering uses.**

- **Refrigeration and heat pumps**: a refrigerant evaporates at low pressure (taking heat from the cold space) and condenses at high pressure (giving it to the warm space), with a compressor between.
- **Steam turbines**: water is boiled to steam at high pressure; the steam does work and is condensed again.
- **Heat pipes and cooling towers**: evaporating liquid carries away much more heat than warming it would.

**Not all changes are alike.** Melting and boiling are first-order. At a second-order transition, such as a magnet losing its magnetism at a critical temperature, there is no latent heat but the heat capacity jumps or diverges.

**Where AI meets it.** The most direct link is to cooling the machines. Data centres use evaporative cooling towers and, increasingly, liquid cooling in which a fluid boils on or near the chips (two-phase cooling), because the latent heat carries a large amount of heat for a small amount of fluid ([[cooling]], [[datacentres]]). A second link is a borrowed idea: simulated annealing, a way of searching for good solutions, was named after heating and slowly cooling metals so that atoms settle into low-energy arrangements ([[annealing]]). In the computing version, nothing really melts: "temperature" is a number controlling how often worse moves are accepted.

?? Why does water boil at a lower temperature on a mountain top?
- It is colder there.
- *Lower air pressure means the vapour pressure reaches it at a lower temperature.
- Water is lighter there.
- Gravity is stronger.
>> Boiling starts when the vapour pressure equals the surrounding pressure, which happens at a lower temperature when pressure is lower.

## 5
**Open problems in the field.**

- **Supercooled water.** Water can stay liquid well below 0 °C if it is pure and undisturbed. Poole and colleagues (1992) suggested, from simulations, that supercooled water might separate into two liquids with different densities, ending at a second critical point. This hidden region freezes too fast to study directly, so the idea is tested through clever experiments and simulations, and is not settled.
- **How freezing starts.** The first tiny crystal in a liquid must form by chance, and theories of this nucleation step still struggle to match measured rates for ice in clouds. This matters for rain, snow and climate models.
- **The Mpemba effect.** In 1969 Mpemba and Osborne reported that hot water sometimes freezes faster than cold. Later careful work, such as Burridge and Linden (2016), failed to find it under controlled conditions and pointed to measurement problems, while others still propose mechanisms. The effect is contested.

**Where physics and AI meet.** Kirkpatrick, Gelatt and Vecchi (1983) turned the physics of slowly cooling a melt into a general method for hard optimisation problems, simulated annealing. More recently, machine-learned force fields have been used to simulate water, ice and melting for far longer and larger systems than quantum calculations allow, which is helping to test ideas like the two-liquid picture ([[ai-for-science]]). It is not yet clear how far those results can be trusted for rare events such as the very first crystal.

Open: whether supercooled water has a second critical point, how nucleation can be predicted accurately, and how far learned simulators can be trusted for rare events.

?? What did Burridge and Linden (2016) report about the Mpemba effect?
- They proved hot water always freezes first.
- *They did not find the effect under careful, controlled conditions, so it remains contested.
- They showed it works only for milk.
- They measured it in space.
>> Their experiments suggested earlier reports may have come from measurement details.

