@@ spin-quantum
say: Spin is a built-in property of particles that is not spinning in space, comes only in fixed amounts, and decides whether particles can crowd together.
mixup: An electron is not a tiny ball turning on its axis. Treated that way, its surface would have to move faster than light to carry the spin we measure. Spin is a property with no everyday picture, and it behaves like angular momentum only in how it adds up and responds to magnetic fields.
real: In 1922 Otto Stern and Walther Gerlach sent a beam of silver atoms through a magnetic field that changed in strength from one side to the other. Classical physics predicted a smeared stripe on the detector plate. They found two separate spots. Only in 1925 did Uhlenbeck and Goudsmit propose that the electron carries its own spin, and the Stern-Gerlach result is now read as the first direct sign that this quantity comes in discrete values.

## 1
Picture a coin spinning on a table. It has a direction it spins in, and you can tilt it, slow it, or stop it. Now imagine a coin that can never be stopped, never be slowed, and only ever tells you "up" or "down" when you look, however you hold your head.

That odd coin is a bit like the **spin** of an electron. Every electron carries this built-in quantity, always the same size. Put a magnet near it and ask "are you pointing along this line or against it?", and it answers one of exactly two ways, never "a bit of both" and never "halfway".

Nothing is actually spinning like a top. Spin is a label that nature attaches to each kind of particle, and it matters a great deal: it decides whether particles can share the same state, and it makes electrons behave like tiny magnets.

?? What is true about an electron's spin?
- It is the electron turning on its axis like a top.
- *It is a built-in property that gives only two possible answers along any chosen line.
- It can take any value, like a dial.
- It only appears when an electron moves.
>> Spin has no ordinary spinning picture, and measuring it along any direction gives one of two values.

## 2
**Spin** is a form of angular momentum that a particle carries even when it is at rest. It is measured in units of $\hbar$, the reduced Planck constant. Electrons, protons and neutrons have spin $\tfrac12$: measured along any direction, you find $+\tfrac12\hbar$ or $-\tfrac12\hbar$. Photons have spin 1. The Higgs particle has spin 0.

**Why it matters.** Spin makes a charged particle act like a tiny bar magnet, which is why spin is behind magnetism in iron. It also sorts all particles into two families. Particles with half-whole spin (electrons, quarks) are **fermions**: no two can share one state, the rule behind the structure of atoms ([[exclusion]]). Particles with whole-number spin (photons) are **bosons** and can pile into the same state.

Where you meet it: the hydrogen nuclei in your body are spin-$\tfrac12$ protons, and an MRI scanner reads them. Hard-drive read heads use electron spin. Today's [[magnetism-spin|spin and magnetism]] and the new field of spin-based electronics build on it.

**What it is not.** It is not rotation in space, and it is not a quantity that can be made smaller by slowing the particle down.

**How to think about it.** Spin is one of the labels recorded in a particle's quantum state ([[quantum-wavefunction]]), alongside position and momentum. An expert thinks of spin-$\tfrac12$ as the simplest quantum system there is: two answers, and anything between them described by adding the two ([[quantum-superposition-phys]]). That is exactly why the same mathematics describes a [[qubit]].

?? Why does the exclusion principle apply to electrons?
- Because electrons are charged.
- *Because electrons have half-whole spin, which makes them fermions that cannot share one state.
- Because electrons are small.
- Because electrons orbit the nucleus.
>> Fermions, particles with half-whole spin, cannot occupy the same quantum state.

## 3
**The Stern-Gerlach experiment, step by step.** A beam of spin-$\tfrac12$ particles passes through a magnet that sorts them by their spin along one axis.

1. Send the beam through a magnet set to measure along $z$. It splits in two: "up" and "down", half each if the beam was unprepared.
2. Keep only the "up-$z$" beam. Send it through a second magnet measuring $z$ again. All of it comes out "up". The result is repeatable.
3. Now send the "up-$z$" beam through a magnet measuring along $x$. It splits again, 50% "right" and 50% "left".
4. Keep "right-$x$" and measure $z$ once more. You might expect all "up", since you filtered for "up" earlier. In fact the beam splits 50:50 again.

The $x$ measurement erased the earlier $z$ answer. Spin along $z$ and along $x$ cannot both be known at once.

**A calculation: MRI.** A proton in a magnetic field $B$ flips between its two spin states when hit by radio waves at the Larmor frequency $f = \gamma B / 2\pi$. For hydrogen, $\gamma/2\pi \approx 42.58$ MHz per tesla. In a 1.5 T scanner:

$$f \approx 42.58 \times 1.5 \approx 64 \text{ MHz}$$

That is in the radio-frequency range, a little below the FM broadcast band. The scanner sends pulses at that frequency and listens to the faint signal the protons give back; gradients in the field tell it where each signal came from.

?? In the Stern-Gerlach sequence, what happens when "up-$z$" particles are measured along $x$ and then "right-$x$" particles are measured along $z$ again?
- All come out "up-$z$".
- All come out "down-$z$".
- *They split 50:50 again, so the $x$ measurement erased the earlier $z$ answer.
- Nothing comes out.
>> Spin along two different axes cannot both have definite values, so measuring one disturbs the other.

## 4
**Under the hood (specialist).** For spin-$\tfrac12$, the spin operators are $S_i = \tfrac{\hbar}{2}\sigma_i$ with the Pauli matrices

$$\sigma_x = \begin{pmatrix}0&1\\1&0\end{pmatrix},\quad \sigma_y = \begin{pmatrix}0&-i\\i&0\end{pmatrix},\quad \sigma_z = \begin{pmatrix}1&0\\0&-1\end{pmatrix}.$$

They obey $[S_x, S_y] = i\hbar S_z$ and its cyclic partners, the same algebra as ordinary angular momentum. The state is a two-component spinor, and the chance of finding "up" along an axis is the squared overlap of the state with that axis's "up" state (the Born rule, see [[quantum-measurement]]). The total spin has $S^2 = s(s+1)\hbar^2$, so $\tfrac34\hbar^2$ for $s=\tfrac12$.

**A 720 degree rotation.** Rotating a spinor by angle $\theta$ about an axis applies $e^{-i\theta\,\hat n\cdot\sigma/2}$. At $\theta = 2\pi$ this gives $-1$: the state flips sign. Only at $4\pi$ does it return. The sign is invisible for one particle but shows up as a phase shift in interference. Neutron interferometry experiments in 1975 (Rauch, and independently Werner, with colleagues) measured it directly.

**Why the electron is not a spinning ball.** The electron's magnetic moment is about $g\,\mu_B S/\hbar$ with $g \approx 2.002319$. A classical charged ball would give $g=1$, and any ball small enough to fit current limits on the electron's size would need a surface speed well above the speed of light. Dirac (1928) showed that spin and $g=2$ come out of combining quantum mechanics with relativity; the small excess over 2 is predicted by quantum electrodynamics and is one of the best-tested numbers in physics.

**Spin and statistics.** The spin-statistics theorem (Pauli, 1940) proves, within relativistic quantum field theory, that half-whole spin goes with exclusion and whole spin with bunching. Many physicists find the usual proofs unsatisfying because they do not give a simple picture of why.

**Where AI meets it.** The closest link is the Ising model, in which each "spin" is a two-valued variable that wants to line up with its neighbours ([[ising-model]]). Hopfield (1982) saw that a network of two-valued units with symmetric connections behaves like a spin glass, and used its energy landscape as a memory ([[hopfield-attention]], [[energy-landscapes]]). The link here is mathematical, not physical: a unit in a network is not a quantum spin. A single spin-$\tfrac12$ is also the model of a [[qubit]], with its state drawn on the [[bloch-sphere]]. Going the other way, neural networks are now used as compact stores for the state of many interacting spins (see depth 5).

?? What happens to a spin-$\tfrac12$ state after rotating it by $2\pi$ (360 degrees)?
- It returns to exactly the same state.
- It is destroyed.
- *Its sign flips, and only a $4\pi$ rotation brings it back.
- It becomes spin 1.
>> The rotation operator contains $e^{-i\theta\sigma/2}$, which equals $-1$ at $\theta = 2\pi$.

## 5
**Spin in devices.** Giant magnetoresistance, found independently by Albert Fert and Peter Grünberg in 1988, makes a thin magnetic sandwich change its electrical resistance depending on whether neighbouring layers have aligned spins. It transformed hard-drive read heads and earned the 2007 Nobel Prize in Physics. Current research on spintronics looks at moving information with spin currents rather than charge, at magnetic whirls called skyrmions, and at magnetic memory.

**Quantum spin liquids.** In some magnets the spins stay disordered and entangled even at temperatures near zero. Whether such states exist in real materials, and how to recognise one, is still argued, because the signs in experiments are subtle.

**Neural networks as spin states.** The state of $N$ spins needs $2^N$ numbers. Carleo and Troyer (2017) showed that a neural network with far fewer parameters could represent the ground states of the Ising and Heisenberg spin models accurately, and trained it by minimising the energy ([[ai-for-quantum]]). Later work extended this, though for strongly frustrated systems, where simple patterns fail, the approach is less settled. Hopfield and Hinton shared the 2024 Nobel Prize in Physics for discoveries that rest on this crossing between spin physics and networks.

**Open.** Why spin and statistics are tied together in a way that has an intuitive explanation. How to build reliable spin-based memories and logic. How far neural-network descriptions of spin systems scale, and when they fail.

?? What did Carleo and Troyer (2017) show?
- That electrons spin like tops.
- *That a neural network can represent the ground state of spin models compactly.
- That Hopfield networks are quantum computers.
- That spin can be measured without disturbing it.
>> Their network stored the wave function of many interacting spins with far fewer numbers than a full list would need.

@@ quantum-superposition-phys
say: A quantum system can be in a state that is the sum of other states, and the parts of that sum interfere with each other, which changes what you will see.
mixup: Superposition does not mean "it is secretly in one state and we just do not know which". If it were, the odds would simply add and there would be no interference. A superposition gives a different pattern from a mix of ignorance.
real: In 1989 a team led by Akira Tonomura at Hitachi sent electrons one at a time through an electron biprism, a device that acts like a double slit, so that there was at most one electron in the apparatus at any moment. Each electron landed as a single dot. As thousands of dots built up, they formed bright and dark stripes, the same pattern waves would make. The pattern appears even though each electron arrives alone.

## 1
Drop two pebbles into a still pond. Ripples spread from each, and where they cross, some crests meet crests and grow taller, while some crests meet troughs and cancel to calm water. The pattern is made by the ripples being added together.

In the quantum world, a single electron or photon behaves as if it has two (or more) ripples of "possibility", one for each route it could take. The ripples add. Where they reinforce, the particle is likely to land. Where they cancel, it almost never does.

That adding of possibilities is **superposition**. It does not mean the particle is a blurry blob in two places. It means that the description of the particle is a sum, and the sum has real effects you can measure as stripes of high and low chance.

?? What does the stripe pattern in the double-slit experiment show?
- Electrons are bigger than we thought.
- *The possibilities for the two routes add up and can cancel each other.
- The electrons collide with each other.
- The slits are dirty.
>> Dark stripes appear where the contributions from the two routes cancel, which can only happen if they add as waves do.

## 2
A **superposition** is a quantum state written as a sum of other states, for example "passes through slit A" plus "passes through slit B" ([[quantum-wavefunction]]). Each part has a number called an **amplitude**, which can be positive, negative or complex. Amplitudes add first; probabilities come afterwards, as the square of the size of the total.

**Why it matters.** It is the reason atoms have stable shapes, why lasers and electron microscopes work, and the raw material of quantum computing ([[superposition]]). Interference from adding states is a case of the general behaviour of waves ([[wave-interference]]), but with odds in place of heights.

**What it is not.**

- Not "both at once" in the sense of two copies of a particle. One electron is detected as one dot.
- Not ignorance. A coin hidden in a closed hand is in one state you do not know. An electron in a superposition has no hidden definite route.
- Not magic of observers: measuring does not need a mind, only an interaction that records the answer ([[quantum-measurement]]).

**How to think about it.** An expert thinks "add amplitudes, then square". Every odd quantum effect comes from the gap between adding amplitudes and adding probabilities.

?? In quantum mechanics, which comes first?
- Square, then add.
- *Add the amplitudes, then square the total to get probabilities.
- Add the probabilities only.
- Neither: amplitudes are never used.
>> Interference exists because the amplitudes, which can cancel, are added before squaring.

## 3
**Two routes, worked by hand.** Suppose a particle can reach a screen point by route 1 or route 2. Each route has an amplitude of size $0.5$. What differs is the **phase** $\delta$: the difference in the length of the two routes, measured in fractions of a wavelength times $2\pi$.

The total amplitude is $0.5 + 0.5\,e^{i\delta}$, and the probability is its squared size:

$$P = |0.5 + 0.5 e^{i\delta}|^2 = 0.25(2 + 2\cos\delta) = 0.5(1+\cos\delta).$$

| Path difference | $\delta$ | $P$ |
|---|---|---|
| 0 | 0 | 1.0 |
| quarter wavelength | $\pi/2$ | 0.5 |
| half wavelength | $\pi$ | 0.0 |
| whole wavelength | $2\pi$ | 1.0 |

If the routes were just two separate possibilities with no adding of amplitudes, the probability would be $0.25 + 0.25 = 0.5$ everywhere. The "1.0" bright spots and "0.0" dark spots are exactly what that ignorance picture cannot make.

**Fringe spacing.** For slits a distance $d$ apart and a screen a distance $L$ away, the stripes are $\lambda L / d$ apart. For electrons, the wavelength comes from $\lambda = h/p$ (de Broglie). That is why interference needed very fine slits and fast electrons before it was seen clearly.

**Spoiling it.** If something records which slit the particle used, the stripes vanish and the probabilities simply add. The information being recorded is enough; nobody needs to look.

?? If the two route amplitudes are each 0.5 and they cancel exactly, what is the probability at that point?
- 0.25
- 0.5
- *0
- 1
>> $0.5 + (-0.5) = 0$ for the total amplitude, so its square is zero.

## 4
**Under the hood (specialist).** A state lives in a complex vector space (a Hilbert space). If $|\psi\rangle = \sum_n c_n |n\rangle$ in an orthonormal basis, the chance of outcome $n$ is $|c_n|^2$ and the numbers satisfy $\sum |c_n|^2 = 1$. Time evolution is linear, which is why sums of solutions are solutions: that is superposition in the mathematical sense. Which basis you write the sum in is a choice; a state that is a sum in one basis can be a single element in another.

**How it is shown.** Double-slit interference has been seen with electrons (Jönsson, 1961), and built up one electron at a time (Tonomura, 1989), as well as with neutrons, atoms and molecules. Arndt and colleagues (1999) saw interference from the 60-atom molecule C60. Fein and colleagues (2019) reported it for molecules of over 25,000 atomic mass units. Circuits of superconducting wire have been prepared in superpositions of two different currents.

**Decoherence.** A superposition fades when the system becomes entangled with its surroundings: stray photons, air molecules, vibrations. The interference terms in the density matrix shrink while the diagonal terms stay. This explains why everyday objects show no interference without solving the question of why one definite result is seen ([[quantum-measurement]]).

**Interpretations.** The same mathematics is read in several ways, and experiments do not currently separate them: Copenhagen-style views, the many-worlds view (all branches stay real), pilot-wave theory (particles have definite positions guided by a wave) and objective-collapse models (the sum really collapses, as a physical process). Anyone who tells you one has been proved is going beyond the evidence.

**Where AI meets it.** Quantum computers are built from [[qubit|qubits]] in superposition, and their gates change amplitudes so that wrong answers cancel and right ones reinforce ([[quantum-gates]], [[quantum-circuits]]). Simulating that on an ordinary computer needs $2^n$ amplitudes for $n$ qubits, which is why classical simulation gets hard. Be careful with the word elsewhere: in interpretability research, "superposition" describes a network storing more features than it has dimensions by overlapping them. That is a loose borrowing, with no wave interference in it.

?? Why do the interference stripes disappear if a detector records which slit each particle used?
- The detector heats the electrons.
- *The recorded information stops the amplitudes being added, so the probabilities simply add.
- The slits get bigger.
- The electrons are destroyed.
>> Which-path information makes the two routes distinguishable, so there is nothing to interfere.

## 5
**Bigger and bigger.** Experiments keep pushing the size of objects shown in superposition. Interference with large molecules continues, and groups have placed mechanical oscillators visible under a microscope in quantum states. Nobody has found a limit where quantum rules stop, though theories of objective collapse predict one and are being tested with ever more sensitive experiments.

**Quantum computing and supremacy.** Arute and colleagues (2019) at Google reported a 53-qubit processor that sampled a task in minutes which they estimated would take a classical supercomputer thousands of years. Classical algorithm researchers then produced much faster classical methods, narrowing the claimed gap. What counts as a convincing, useful quantum advantage is still being argued ([[quantum-advantage]]).

**Measurement problem.** Why a superposition gives one definite result on measurement is not settled. Decoherence explains why interference disappears in practice, but different interpretations still disagree about what happens next.

**AI crossing.** Learning the state of a quantum system from measurements, and compressing it with networks, is an active area ([[ai-for-quantum]]).

**Open.** Whether there is a size or mass at which superposition fails. Whether the interpretations can be separated by experiment. How to build large machines that keep superpositions long enough to be useful.

?? What did the 2019 Google experiment claim?
- That a quantum computer solved all hard problems.
- *That a 53-qubit processor did one sampling task far faster than they estimated classical computers could, a claim later challenged by better classical methods.
- That superposition does not exist.
- That qubits can be copied.
>> The claim of a speed-up for one narrow task was real news, but later classical algorithms reduced the gap.

@@ quantum-entanglement-phys
say: Two particles can share a single quantum state so that results measured on them are linked more strongly than any ordinary cause could explain.
mixup: Entanglement does not send messages faster than light. Each person sees only random-looking results; the link appears only when the two lists are compared afterwards, by ordinary means.
real: In 2015 three groups (in Delft, Vienna and at NIST in Boulder) reported Bell tests that closed the main loopholes together. The Delft team used electron spins in diamond chips 1.3 kilometres apart. In each run the settings were chosen and the results recorded before any signal could pass between the sites. The results broke the Bell limit. Alain Aspect, John Clauser and Anton Zeilinger shared the 2022 Nobel Prize in Physics for earlier and related work on entangled photons.

## 1
Imagine two special dice, rolled in two different rooms far apart. Each one, on its own, gives numbers that look completely random. But when you later put the two lists side by side, they are connected: when you both chose to look at the dice in a certain way, the lists match far more often than luck could ever allow.

You might guess the dice were "pre-set" to match, like two sealed envelopes with the same card. The surprise of **entanglement** is that careful tests rule out every pre-set explanation of that kind.

Two entangled particles are described by one shared state. Neither has a complete state of its own. Look at one by itself and you see only randomness. The link is in how the two sets of results fit together.

?? Why can entanglement not be used to send a message?
- Because it only works over short distances.
- *Because each side sees only random-looking results, and the pattern appears only when the two lists are compared by normal means.
- Because the particles are too small.
- Because it needs a cable.
>> No choice made on one side changes what the other side sees, so no information passes.

## 2
Two particles are **entangled** when their joint state cannot be written as a separate state for each. A standard example is a pair of spin-$\tfrac12$ particles in the "singlet" state: measured along the same axis, one always gives up and the other always gives down, though which is up is random ([[spin-quantum]]).

**Why it matters.** It is the test case that shows nature is not described by hidden local instructions (Bell, 1964), it is the resource used in quantum communication and quantum computing ([[entanglement]], [[qubit]]), and it is how the quantum world loses its sharpness when systems meet the environment.

**What it is not.**

- Not a signal. No-signalling holds exactly.
- Not a force between the particles that weakens with distance.
- Not special to tiny things only, though it is easily destroyed by contact with surroundings.

**How to think about it.** An entangled pair is a [[quantum-superposition-phys|superposition]] of joint outcomes: "(up, down) plus (down, up)". Measuring one particle (see [[quantum-measurement]]) does not send a push to the other; it tells you which part of the sum you are in, and the other particle's results fit it.

?? What is an entangled pair a superposition of?
- Two separate particles.
- *Joint states of the two particles, such as "(up, down) plus (down, up)".
- Two copies of one particle.
- Two forces.
>> Entanglement lives in the joint state, which cannot be split into one state for each particle.

## 3
**The Bell test, step by step.** Alice and Bob each receive one particle of an entangled pair and each chooses one of two measurement directions, getting $+1$ or $-1$.

**What a local "pre-set" story allows.** Suppose each particle carries hidden instructions: for Alice, answers $A$ and $A'$ for her two settings; for Bob, $B$ and $B'$, each $\pm 1$. Then

$$S = AB - AB' + A'B + A'B' = A(B - B') + A'(B + B').$$

One of $(B-B')$ and $(B+B')$ is zero and the other is $\pm 2$. So $S$ is always $+2$ or $-2$ for each pair, and its average over many pairs cannot exceed $2$ in size. This is the CHSH form of Bell's inequality.

**What quantum mechanics gives.** For the singlet state the average product of results is $E = -\cos\theta$, where $\theta$ is the angle between the two chosen directions. Choose Alice's directions $0°$ and $90°$, Bob's $45°$ and $135°$:

| Pair | Angle | $E$ |
|---|---|---|
| $(a, b)$ | 45° | $-0.707$ |
| $(a, b')$ | 135° | $+0.707$ |
| $(a', b)$ | 45° | $-0.707$ |
| $(a', b')$ | 45° | $-0.707$ |

$S = E(a,b) - E(a,b') + E(a',b) + E(a',b') = -0.707 - 0.707 - 0.707 - 0.707 \approx -2.83$.

The size, $2\sqrt2 \approx 2.83$, beats the limit of 2. Real experiments measure values above 2, near the quantum maximum.

?? In the CHSH test, what is the largest size of $S$ that any local pre-set story can give?
- 1
- *2
- 2.83
- 4
>> Each run gives $+2$ or $-2$, so the average cannot exceed 2 in size; quantum mechanics reaches $2\sqrt2$.

## 4
**Under the hood (specialist).** For two qubits, a pure state is entangled when its coefficient matrix has rank 2. An example is the Bell state $\tfrac{1}{\sqrt2}(|01\rangle - |10\rangle)$. A standard measure is **entanglement entropy**: trace out one particle to get its reduced state $\rho$, then compute $S = -\mathrm{Tr}\,\rho\ln\rho$. For a Bell state this is $\ln 2$ (one bit), its maximum for a qubit.

**Bell's theorem.** Any theory in which results are fixed by local hidden variables obeys inequalities such as CHSH. Quantum mechanics violates them. Tsirelson (1980) showed the quantum maximum is $2\sqrt2$. A hypothetical "PR box" (Popescu and Rohrlich, 1994) could reach 4 without allowing signalling, yet nature stops at $2\sqrt2$, and why is an open question.

**Experiments and loopholes.** Freedman and Clauser (1972) and Aspect and colleagues (1982) used entangled photons. Two loopholes remained: the detection loophole (too many pairs lost, so the survivors might be biased) and the locality loophole (settings not chosen fast enough to prevent a signal at light speed). The 2015 experiments (Hensen and colleagues at Delft; Giustina and colleagues in Vienna; Shalm and colleagues at NIST) closed both at once. In the 2018 "Big Bell Test", around 100,000 volunteers supplied the random choices.

**What it does and does not rule out.** Bell's theorem rules out local hidden variables. It leaves open non-local hidden variables (pilot-wave theory), many-worlds, and "superdeterminism", where the settings are correlated with the hidden variables. Each has supporters and costs.

**Uses.** Quantum key distribution can be built from entanglement (Ekert, 1991); the Micius satellite distributed entangled photons over more than 1,200 kilometres (Yin and colleagues, 2017). Teleportation of a state needs an entangled pair plus ordinary communication.

**Where AI meets it.** Entanglement is the resource in [[quantum-circuits]] and [[quantum-gates]], and [[quantum-simulation]] has to reckon with it: states with little entanglement can be stored compactly (tensor networks, and neural-network states), while highly entangled ones usually cannot. That makes entanglement a measure of how hard a state is for classical machines. The idea of two networks "sharing" a state is not entanglement; the word should not be used for classical correlation.

?? What does a Bell state's entanglement entropy of one bit tell you?
- The particles are one bit apart.
- *Each particle on its own is maximally random while the pair together is perfectly correlated.
- The qubits can store one bit each.
- They are not entangled.
>> A pure joint state with a maximally mixed part means all the information sits in the correlations.

## 5
**Open questions in physics.** Experiments cannot yet separate the interpretations, and superdeterminism cannot be tested directly. How entanglement builds space-time geometry is a live idea in quantum gravity (the link between entanglement and the shape of space in holography). Large-scale entanglement of many particles, and distribution through networks of repeaters over continental distances, are engineering challenges.

**Entanglement in practice.** Entanglement between distant nodes through satellites and optical fibre is being tested for secure communication, with the caution that practical devices have side channels. "Device-independent" schemes trust only the Bell violation itself, at much lower rates.

**Meeting AI.** Carleo and Troyer (2017) represented quantum states with neural networks, and later work asks how much entanglement such networks can capture, since a network's size sets how entangled a state it can hold. Whether machine learning can help design entanglement-distribution schemes or error correction is being studied ([[ai-for-quantum]]).

**Open.** Whether any observation could tell the interpretations apart. How entanglement is best quantified for many particles. How to keep entanglement alive at scale ([[quantum-benchmarks]]).

?? What did the 2015 Bell tests achieve that earlier ones had not?
- They proved faster-than-light messaging.
- *They closed the main loopholes together in a single experiment.
- They used no particles.
- They disproved quantum mechanics.
>> Detection and locality loopholes were closed at the same time, strengthening the case against local hidden variables.

@@ quantum-chemistry
say: In principle, the shapes, bonds and energies of molecules follow from quantum equations for their electrons, though only approximate answers are possible for anything bigger than a few electrons.
mixup: Quantum chemistry does not mean the equations are unknown. The equation (Schrödinger's) is known; the difficulty is that every electron affects every other, so exact solutions grow impossibly large. Everything practical is an approximation chosen with care.
real: In 1927 Walter Heitler and Fritz London treated the hydrogen molecule with the new quantum mechanics and showed that two hydrogen atoms lower their energy by sharing electrons, which explained why the bond exists. It was the first quantum account of a chemical bond. Two years later Paul Dirac remarked that the laws needed for most of chemistry were now fully known, and that the trouble was only that applying them exactly led to equations too hard to solve.

## 1
Picture a molecule as a small crowd of electrons moving around a few heavy nuclei. The nuclei are like fixed lamp-posts. The electrons are like people in a hall who all push each other away yet are all pulled towards the lamp-posts.

Where does the crowd gather? That decides everything about the molecule: which atoms stick together, at what angles, how strongly, and what colour it is.

**Quantum chemistry** finds this out by calculation. Electrons obey the rules of quantum physics, so the "gathering place" is not a path but a cloud of chance. Solve the quantum equation and you get the cloud, and from the cloud you read off the bonds. Because the equation gets hard fast as more electrons are added, chemists use clever approximations.

?? What does quantum chemistry try to work out?
- How fast atoms move in a gas.
- *Where the electrons of a molecule are likely to be, and from that the bonds, shapes and energies.
- The age of a molecule.
- Which chemicals are legal.
>> The electron cloud decides the properties, so the calculation targets the cloud.

## 2
**Quantum chemistry** applies quantum mechanics to molecules. The heavy nuclei are treated as fixed (the Born-Oppenheimer approximation, because they move far more slowly than electrons), and the electrons are described by a wave function that depends on all their positions at once ([[quantum-wavefunction]]).

**What comes out.** The lowest energy, and the arrangement of atoms that gives it, tell you a molecule's shape. The way the electron cloud sits between nuclei shows the [[chemical-bonds|bonds]]. Differences in energy give the heat of reactions and the colour of light a molecule absorbs.

**Why it matters.** Chemists use computers to solve approximate quantum equations when designing drugs and materials, so they can test ideas before making anything ([[computational-chem]], [[drug-discovery]], [[materials-discovery]]).

**What it is not.** It is not a table of rules about atoms. It is also not exact: the practical methods trade accuracy for speed.

**How to think about it.** Electrons fill orbitals one at a time following the exclusion rule ([[exclusion]]), so molecules are built by adding electrons to energy levels, just as atoms are. Approximations differ in how they treat the push of electrons on each other, called **correlation**. That one term is where most of the difficulty and most of the art lie.

?? Why do chemists use approximations rather than exact solutions for big molecules?
- Because the equation is unknown.
- *Because every electron affects every other, so the exact calculation grows far too large.
- Because molecules do not follow quantum rules.
- Because computers cannot add.
>> The equation is known; solving it exactly for many interacting electrons is out of reach.

## 3
**Why two atoms bond: the simplest case.** Two hydrogen atoms each bring one electron. When they approach, the two 1s orbitals combine in two ways: an in-phase sum (a **bonding** orbital, with electron density between the nuclei) and an out-of-phase difference (an **antibonding** orbital, with a gap between them). The bonding orbital has lower energy than the atoms, the antibonding one higher.

**Bond order** = (electrons in bonding orbitals − electrons in antibonding orbitals) / 2.

| Molecule | Valence electrons | Bonding | Antibonding | Bond order |
|---|---|---|---|---|
| H$_2$ | 2 | 2 | 0 | 1 |
| He$_2$ | 4 | 2 | 2 | 0 |
| N$_2$ | 10 | 8 | 2 | 3 |

He$_2$ has order 0: no net bond, which matches the fact that helium is a gas of single atoms. N$_2$ has order 3, a triple bond, which matches its very strong bond and its lack of reactivity. H$_2$ is about 4.5 eV (roughly 436 kJ per mole) more stable than two separate hydrogen atoms.

**Why exact solutions blow up.** The number of ways to place electrons into orbitals grows steeply. For water with a minimal set of 7 spatial orbitals, 5 electrons of each spin: $\binom{7}{5}^2 = 21^2 = 441$ arrangements. With a still modest set of 24 orbitals: $\binom{24}{5}^2 = 42{,}504^2 \approx 1.8 \times 10^9$. A bigger molecule with a larger set quickly passes what any computer can store.

?? In the table, why does He$_2$ have a bond order of 0?
- It has no electrons.
- *Its two bonding electrons are cancelled by two in antibonding orbitals.
- Helium is too heavy.
- Helium has no nucleus.
>> (2 − 2) / 2 = 0, so there is no net bond.

## 4
**Under the hood (specialist).** The problem is to solve $\hat H \Psi = E\Psi$ for the electronic Hamiltonian: kinetic energy of the electrons, their attraction to the nuclei and their repulsion from each other.

| Method | Idea | Cost with size $N$ | Weakness |
|---|---|---|---|
| Hartree-Fock | One determinant of orbitals; each electron feels the average of the rest | about $N^4$ | Misses correlation |
| Post-Hartree-Fock (MP2, coupled cluster, CCSD(T)) | Add correlation step by step | $N^5$ to $N^7$ | Costly; CCSD(T) is the usual "gold standard" for small molecules |
| Full configuration interaction | Every arrangement of electrons | factorial | Only tiny systems |
| Density functional theory (DFT) | Work with the electron density; an approximate "functional" holds the unknown part | about $N^3$ to $N^4$ | Accuracy depends on the functional |
| Quantum Monte Carlo | Sample the wave function randomly | high, but parallel | Sign problem for fermions |

The theory behind DFT is the Hohenberg-Kohn theorem (1964) and the Kohn-Sham scheme (1965). Kohn and Pople shared the 1998 Nobel Prize in Chemistry for density-functional theory and computational methods. The exact functional is unknown, so hundreds of approximate ones exist.

**Basis sets.** Orbitals are written as sums of simple functions (Gaussians). Bigger sets give better accuracy and cost more. **Chemical accuracy** means errors under about 1 kcal per mole (about 4 kJ per mole), the level needed to predict reaction rates and binding.

**Where AI meets it.** Machine learning enters in three ways, each with real limits.

- **Learned potentials.** A network is trained on many quantum calculations, then predicts energies and forces thousands of times faster (Behler and Parrinello, 2007; later ANI and graph networks, see [[gnn]]). They are only as good as the data, and they struggle outside the molecules and distances they saw.
- **Neural wave functions.** FermiNet (Pfau and colleagues, 2020) and PauliNet (Hermann and colleagues, 2020) use a neural network as the many-electron wave function and optimise it directly.
- **Learned functionals.** Kirkpatrick and colleagues (2021) trained a neural functional (DM21) that improved on some known failures of standard DFT.

The link is a genuine use of AI as a tool, not an analogy. [[ai-for-science]] and [[quantum-simulation]] cover the wider picture.

?? Why can a trained machine-learning potential be much faster than a quantum calculation but less reliable?
- Because it uses a different law of physics.
- *It replaces the expensive calculation with a fitted function, which can fail on molecules unlike its training data.
- Because it does not use electrons.
- Because it is always exact.
>> It learns from examples of the expensive calculation, so it speeds things up but only within the range it was trained on.

## 5
**Strong correlation.** Many cases, such as bonds being stretched or broken, molecules with several nearly equal-energy electron arrangements, and transition-metal clusters, are poorly handled by cheap methods. An example often cited is the iron-molybdenum cofactor of the nitrogen-fixing enzyme nitrogenase. Reiher and colleagues (2017) estimated the quantum-computer resources needed to compute its energy levels, making it a target for quantum computing ([[quantum-simulation]]).

**Machine-learned physics.** Neural-network wave functions can be accurate for small and medium molecules but are costly to train, and scaling to large molecules and to excited states is still being worked on. Neural functionals have to show they hold across all chemistry, not just the cases they were trained on, including the right behaviour for stretched bonds and charged systems.

**Learned potentials at scale.** Large, general-purpose models of atomic forces are being trained across much of the periodic table. Their weakness is long-range forces and charge transfer, which short-range models can miss.

**Open.** Whether there is a systematic route to the exact density functional. Whether quantum computers will beat the best classical methods on a useful chemistry problem. How to trust a machine-learned model's answer on a molecule it has never seen.

?? What is a main limit of learned potentials?
- They cannot handle hydrogen.
- *They can fail on molecules and distances unlike those in their training data.
- They need no data.
- They are slower than quantum calculations.
>> A fitted model is reliable inside the range of its examples and uncertain outside it.

@@ quantum-materials
say: Whether a solid conducts, insulates, is magnetic or becomes a superconductor depends on how its enormous number of electrons fill quantum energy levels together.
mixup: Electrons in a metal are not tiny balls rolling through a gap in the atoms. They fill a range of allowed energies set by the whole crystal, and conduction depends on whether the top filled energy has empty states just above it.
real: In 1911 Heike Kamerlingh Onnes, working in Leiden, cooled mercury to about 4 kelvin and found that its electrical resistance dropped suddenly to a value too small to measure. It took until 1957 for Bardeen, Cooper and Schrieffer to explain it: below a critical temperature, electrons form pairs that move together through the lattice without losing energy. Their theory (BCS) earned the 1972 Nobel Prize in Physics.

## 1
Picture a very large theatre. Each seat is an energy level, and electrons are people filling the seats from the front. The rule: one person to a seat.

In some theatres, the front rows are completely full and there is a big empty gap before the next row. Nobody can move to a new seat without being given a large push. That is **glass**: it does not conduct electricity.

In others, the people have filled up to the middle of a row, and plenty of empty seats sit right next to them. A small push moves anyone along. That is **copper**: electricity flows easily.

In iron, the people in the seats also have a habit of pointing the same way, and that line-up makes a magnet.

These everyday differences all come from the same thing: how many electrons there are, and how the seats are arranged by the crystal.

?? Why does glass not conduct electricity?
- It has no electrons.
- *Its filled energy levels are separated from the empty ones by a big gap.
- Its atoms are too large.
- It is too cold.
>> With no empty seats close by, electrons cannot respond to a small push.

## 2
In a crystal ([[crystals-lattices]]), atoms sit in a repeating pattern, and the electrons feel that repeating pattern. Their allowed energies group into **bands** with **gaps** between them ([[semiconductor-bands]]). Electrons fill the bands from the bottom up, two to each level (one of each spin), following the exclusion rule ([[exclusion]]).

- **Metal**: the top filled band is only partly full. Electrons nearby can move into empty states, so a small voltage drives a current.
- **Insulator**: bands are either full or empty, with a large gap (diamond: about 5.5 eV).
- **Semiconductor**: a gap, but a small one (silicon: about 1.1 eV), so heat or doping can move a few electrons across.
- **Magnet**: interactions between electrons make their spins line up ([[magnetism-spin]]).
- **Superconductor**: below a critical temperature, electrons form pairs that flow with no resistance ([[superconductors]]).

**Why it matters.** Chips, magnets, solar cells and superconductors are all designed using this quantum behaviour. **What it is not.** It is not a property of single atoms: one copper atom is not a metal.

**How to think about it.** "Many electrons, one pattern". Nearly every property is decided by which energy states are filled and which are empty near the top, and by how electrons interact.

?? What does a semiconductor have that a metal does not?
- No electrons.
- *A small gap between a filled band and an empty one.
- A higher melting point.
- No crystal structure.
>> The gap means it conducts a little when heated or doped, but not like a metal.

## 3
**Counting electrons per cell.** Take a crystal where each repeating cell has one atom, and one band that can hold two electrons per cell.

- **Sodium**: 1 outer electron per cell. The band is half full. Metal.
- **Magnesium**: 2 outer electrons per cell. A single band would be exactly full, which would predict an insulator. But magnesium is a metal because its bands overlap, so electrons spill into a neighbouring band, leaving both partly filled. The simple count is a first guide, not a law.
- **Diamond**: each cell has two carbon atoms with 8 outer electrons in total, filling four bands exactly, with a wide gap above. Insulator.

**How much does the gap matter?** In an undoped semiconductor, the number of electrons that thermal energy lifts across the gap scales roughly as $e^{-E_g / 2kT}$. At room temperature $kT \approx 0.0259$ eV, so $2kT \approx 0.0518$ eV.

| Material | $E_g$ (eV) | $e^{-E_g/2kT}$ |
|---|---|---|
| Silicon | 1.12 | about $4 \times 10^{-10}$ |
| Diamond | 5.5 | about $10^{-46}$ |

A gap five times bigger changes the number of free electrons by a factor of about $10^{36}$. That is why diamond is an insulator and silicon is a useful semiconductor.

**Magnets.** Iron stays magnetic up to its Curie temperature, 1043 K (about 770 °C), above which heat shuffles the spins out of line.

?? Why is magnesium a metal even though two electrons per cell would fill a single band?
- Because it has only one electron.
- *Because its bands overlap, so electrons spill into the next band and both stay partly filled.
- Because it is lighter than sodium.
- Because its atoms are bigger than sodium's.
>> The simple "full band" count ignores overlap between bands.

## 4
**Under the hood (specialist).** Bloch's theorem (1928) says that in a periodic potential the electron states can be written $\psi_{\mathbf k}(\mathbf r) = e^{i\mathbf k\cdot\mathbf r}u_{\mathbf k}(\mathbf r)$, where $u$ repeats with the lattice. The energy $E_n(\mathbf k)$ forms bands. The **Fermi level** is the energy that separates filled from empty at zero temperature; the **Fermi surface** is its shape in $\mathbf k$-space and controls most metallic properties. The density of states $g(E)$ tells you how many levels sit at each energy.

**Methods.** Density functional theory (see [[quantum-chemistry]]) is the standard tool for band structures, but common approximations underestimate gaps; more costly methods such as GW fix much of this. Strongly interacting electrons, as in the Hubbard model, are not well described by independent-electron bands: in "Mott insulators" the electrons are stuck by repulsion although a band count says "metal".

**Superconductivity.** In BCS theory (1957), lattice vibrations give a weak attraction between electrons that bind into Cooper pairs; the pairs condense into one collective state with an energy gap. High-temperature superconductors in copper oxides, found by Bednorz and Müller in 1986, are not explained by this picture, and their mechanism is still debated. Claims of room-temperature superconductivity in compressed hydrides were retracted after disputes over the data and failed attempts to reproduce them, and a 2023 claim about a copper-doped lead apatite (LK-99) was not confirmed.

**Magnetism.** Exchange interaction, a result of the exclusion rule plus electron repulsion, favours parallel spins. The Ising and Heisenberg models capture it ([[ising-model]]).

**Where AI meets it.** Materials are the clearest case of AI as a search tool. Graph networks ([[gnn]]) trained on DFT calculations predict formation energy and stability. Merchant and colleagues (2023, Google DeepMind) used this to propose about 2.2 million new crystal structures, around 380,000 of which they judged stable on their calculations. Zeni and colleagues (2025, Microsoft) generated candidate crystals with a diffusion-style model, MatterGen ([[diffusion]]). Critics noted that "stable by calculation" is not "made and useful", and that some automatic-lab claims of new materials were disputed. See [[materials-discovery]] and [[ai-for-science]].

?? What does the Fermi level mark?
- The melting point.
- *The energy dividing filled from empty electron states at zero temperature.
- The size of the crystal.
- The speed of light in the solid.
>> It is the top of the filled electrons' energies, and where it sits in the bands decides metal or insulator.

## 5
**High-temperature superconductivity.** More than 35 years after the copper oxides, there is still no accepted theory of how they work. Solving the Hubbard model well enough to say whether it contains the effect is one of the big open computational problems in physics.

**Topological and exotic phases.** Materials whose electrons have protected surface states, spin liquids and strange metals were not predicted by the old band theory and suggest new kinds of order ([[quantum-entanglement-phys]]).

**Learning materials.** The machine-learning programme has three open concerns. First, calculated stability is not the same as being synthesisable. Second, training data from cheap approximate DFT inherits its errors. Third, the way to tell a really new useful material from a known one dressed in new notation is still being worked out. Learned force-fields for solids, trained on millions of calculations, may soon make simulations of defects, interfaces and batteries much cheaper.

**Neural quantum states.** Networks used as many-electron wave functions have been applied to the Hubbard model and related problems, with encouraging but not decisive results ([[ai-for-quantum]]).

**Open.** A theory of high-temperature superconductivity. A way to check candidate materials fast and cheaply in real laboratories. A route from a desired property, such as a given conductivity or gap, back to a structure that makes it.

?? Why do critics caution about machine-predicted "stable" crystals?
- They are always wrong.
- *Calculated stability is not the same as being made in a lab, and approximate training data carries its own errors.
- Crystals cannot be predicted at all.
- The models run too slowly.
>> A prediction needs a synthesis route and real testing before it counts as a new material.

@@ elements-compounds
say: An element has only one kind of atom, a compound has different atoms chemically joined in a fixed ratio, and a mixture is just substances mingled without being joined.
mixup: A compound is not a mixture. In a mixture the parts keep their own properties and can be separated by physical means. In a compound the parts are bonded in a fixed ratio and the properties change completely: sodium is a reactive metal and chlorine a poisonous gas, but sodium chloride is table salt.
real: In 1807 Humphry Davy passed electricity through molten potash in London and obtained a soft, silvery metal that burst into flame on contact with water: potassium. Days later he did the same with soda and got sodium. Both had been locked inside common compounds, which showed that substances people had known for centuries were joined combinations of simpler things.

## 1
Think of Lego. A single brick of one shape and colour is like an **element**: one kind of piece. Snap different bricks firmly together into a model and you have a **compound**: a new object with its own shape that does not look like any single brick. Tip a bag of different bricks into a box without snapping them, and you have a **mixture**: still just a pile of separate bricks.

Now the surprise. Take a soft grey metal that fizzes violently in water (sodium) and a pale green poisonous gas (chlorine). Join them, and you get a white crystal you sprinkle on chips. The joined thing has none of the properties of its parts.

That is why chemists care about the difference: joining changes what a substance is. Mixing does not.

?? What is the main difference between a compound and a mixture?
- Compounds are always liquids.
- *In a compound the atoms are chemically joined in a fixed ratio; in a mixture the parts are only mingled.
- Mixtures contain only one kind of atom.
- There is no difference.
>> Joining changes the properties of the parts; mixing leaves them as they were.

## 2
- **Element**: a substance made of atoms that all have the same number of protons, such as oxygen (8), iron (26) or gold (79) ([[atoms-structure]]). There are 118 known.
- **Compound**: two or more elements chemically bonded in a fixed proportion, like water, H$_2$O, two hydrogen atoms to one oxygen ([[chemical-bonds]]). It can be broken down only by a chemical change.
- **Mixture**: two or more substances that are not bonded, in any proportion, such as air, sea water or brass. The parts can be separated by physical means: filtering, evaporating, distilling ([[separation]]).

**Where you meet it.** Labels on food, medicine and cleaning products name elements and compounds, and labs sort materials into these groups ([[analysis-chem]]).

**What it is not.** A compound is not "a mixture that is very well stirred". The test is whether the parts are bonded. Also, a molecule of an element, such as O$_2$, is still an element, because it has only one kind of atom.

**How to think about it.** Use the particle picture ([[particle-model]]): in an element all particles are alike; in a compound the particles are clusters (or lattices) with a fixed recipe; in a mixture the particles of different kinds sit side by side. The recipe is then written in chemical formulas and equations ([[chem-equations]], [[moles]]).

?? Is air a compound?
- Yes, because it contains oxygen.
- *No, it is a mixture of gases that are not bonded to each other and can be separated by cooling and distilling.
- Yes, because it is invisible.
- No, because it has no atoms.
>> Air's gases keep their own properties and have no fixed ratio, so it is a mixture.

## 3
**Same ratio every time.** Joseph Proust (around 1800) showed that a compound always has the same proportions by mass, however it is made. Work it out for two compounds, using atomic masses Na 22.99, Cl 35.45, H 1.008, O 16.00.

**Salt, NaCl.** Mass of one unit: $22.99 + 35.45 = 58.44$.

- Sodium: $22.99 / 58.44 \approx 39.3\%$
- Chlorine: $35.45 / 58.44 \approx 60.7\%$

**Water, H$_2$O.** Mass: $2 \times 1.008 + 16.00 = 18.016$.

- Hydrogen: $2.016 / 18.016 \approx 11.2\%$
- Oxygen: $16.00 / 18.016 \approx 88.8\%$

Sea water, a mixture, has no such fixed values: it can be saltier or fresher.

**Sorting practice.**

| Material | Group | How you can tell |
|---|---|---|
| Copper wire | Element | One kind of atom |
| Carbon dioxide | Compound | C and O bonded, 1 : 2 |
| Salty water | Mixture | Boil it: water steams off, salt stays |
| Steel | Mixture (an alloy) | Mostly iron with some carbon, in varying amounts |
| Oxygen gas, O$_2$ | Element | Two atoms, both oxygen |

?? In water, about what percentage of the mass is oxygen?
- 11%
- 50%
- *About 89%
- 100%
>> 16.00 out of 18.016 is about 88.8%.

## 4
**Under the hood (specialist).** An element is now defined by its atomic number $Z$, the number of protons. Atoms of one element can differ in neutron count (isotopes), so "one kind of atom" means one $Z$, not one mass. The IUPAC definition of a compound is a substance made of more than one element in a definite ratio; the formula unit is the smallest repeating ratio.

**The law of definite proportions has exceptions.** Many solids are **non-stoichiometric**: their ratio varies within a range because of missing atoms or extra ones. Wüstite, "FeO", is typically about Fe$_{0.95}$O. Such materials were called Berthollides after Claude Berthollet, who argued, against Proust, that proportions can vary. Both were partly right. In practice, compounds of molecules obey the law very well; solids with defects do not strictly do so.

**Where the lines blur.** Alloys are mixtures, but some are intermetallic compounds with definite structure. A solution is a mixture on the molecular scale. A hydrate, like CuSO$_4$·5H$_2$O, is a compound with definite water content.

**Methods of telling them apart.** Melting or boiling over a range suggests a mixture, and a sharp point suggests a pure substance. Chromatography, mass spectrometry, X-ray diffraction and elemental analysis identify the parts and ratios ([[analysis-chem]]).

**Superheavy elements.** Elements up to 118 (oganesson) have been made, a few atoms at a time, in accelerators; the heaviest last only milliseconds, so their chemistry is hard to study.

**Where AI meets it.** The link is modest and specific: models that predict material properties often take the chemical formula, which is a list of elements and ratios, as their only input. Features built from element properties (size, electronegativity and so on) let a model guess a compound's gap, hardness or stability before anyone makes it ([[materials-discovery]]). They only work well when the formula is a reasonable guide to the structure, which it often is not: diamond and graphite share one formula and differ enormously.

?? Why can wüstite, "FeO", have a formula like Fe$_{0.95}$O?
- Because iron is not an element.
- *Some solids have defects, so their element ratio varies within a range.
- Because it is a mixture of two compounds.
- Because chemists measure badly.
>> Missing iron atoms in the crystal make non-stoichiometric compounds, an exception to strict definite proportions.

## 5
**Open questions in the field.** Where to put the border at the top of the table: elements beyond 118 may exist, and whether an "island of stability" of long-lived superheavy nuclei exists is still tested. Relativity changes the chemistry of the heaviest atoms, so their properties cannot be read off from the lighter ones in their column.

**Compounds nobody has made.** The number of possible compositions is enormous, and most have never been tried. Experiments plus calculation are slowly filling the map. Many predicted compounds turn out to be unstable or impossible to make, and many "new" ones are only variants of known structures.

**Meeting AI.** Large databases of known compounds, such as the Materials Project, train models to propose new compositions ([[materials-discovery]], [[ai-for-science]]). A recurring problem is that databases mostly record successful syntheses, not failures, so models learn a biased picture of what can be made. An automated lab that reported many new compounds in 2023 drew published criticism that some were not new or not clearly identified, a reminder that identifying what you made is itself an analytic problem.

**Open.** A principled way to predict whether a composition can be made and how. A common standard for how much evidence shows that a substance is new and pure.

?? Why do critics say databases of known materials can bias AI models?
- They contain too many elements.
- *They record mostly successful syntheses, so models seldom learn what fails.
- They are written in code.
- They are too small to use.
>> Failures are rarely published, so the training data shows an overly hopeful picture.

@@ periodic-table
say: The periodic table arranges the elements by atomic number so that columns share outer-electron patterns and therefore behave in similar ways.
mixup: The table is not an arbitrary list or a chart of masses only. Its shape is a map of how electrons fill energy levels, which is why elements far apart in mass, like lithium and caesium, can be close relatives.
real: In 1869 Dmitri Mendeleev arranged the known elements by atomic weight and chemical behaviour and left gaps, saying that missing elements would be found. He predicted "eka-aluminium" and "eka-silicon" with detailed properties. Gallium (found 1875) matched the first, and germanium (found 1886) matched the second: Mendeleev predicted an atomic weight near 72 and a density of about 5.5 grams per cubic centimetre, and germanium turned out to be about 72.6 and 5.35. The success convinced chemists that the table was more than a filing system.

## 1
Imagine sorting a huge box of buttons. You could line them up by size. As you do, you notice something odd: every so often, a button with a very similar look and feel turns up. Big, flat, two holes; then again, big, flat, two holes. Put buttons with the same look under one another and they form columns.

The elements do the same. Line them up by number of protons, and every so often an element turns up that behaves like one earlier in the line: soft, shiny and explosive in water, or gassy, unreactive and happy to be alone. Put these look-alikes under each other and you have the **periodic table**.

The reason is hidden inside each atom. Elements in one column have the same number of electrons in their outermost layer, and that outer layer is what an atom shows to the world.

?? Why do the elements in one column of the table behave alike?
- They have the same mass.
- *They have the same number of electrons in their outer shell.
- They are all gases.
- They were found at the same time.
>> The outer electrons decide how atoms react, so matching outer patterns give matching behaviour.

## 2
The **periodic table** lists the elements in order of atomic number (number of protons, see [[elements-compounds]]) in rows called **periods**, so that elements with similar chemistry fall in the same column, called a **group**.

- **Group 1** (lithium, sodium, potassium): soft, reactive metals. One outer electron.
- **Group 17** (fluorine, chlorine, bromine): reactive non-metals. Seven outer electrons.
- **Group 18** (helium, neon, argon): unreactive gases. A full outer shell.

**Why it works.** Electrons fill shells around the nucleus in a set order ([[electron-shells]], [[atomic-energy-levels]]). Each time a shell fills, a new row begins, and the pattern of outer electrons repeats. So "periodic" means the properties repeat in cycles.

**Why it matters.** Chemists use the table to predict how an element will react and to look for new materials. Move down a column and atoms get bigger and lose their outer electrons more easily; move across a row and they hold on to electrons more tightly.

**What it is not.** It is not a list of the most important elements. It is also not fixed: the shape (long form, short form) is a choice, and there is argument about a few placements.

**How to think about it.** The table is a map of electron shells, folded so that similar outer layers line up.

?? What does "periodic" mean in the periodic table?
- The elements are listed alphabetically.
- *Properties repeat in a pattern as atomic number increases.
- Elements appear and disappear.
- Each element lasts a fixed period.
>> After each shell fills, a new row begins and the pattern of outer electrons repeats.

## 3
**Reading the table with electron counts.** Shells hold 2, 8, 8, ... electrons for the first rows.

| Element | $Z$ | Electrons by shell | Outer electrons | Group |
|---|---|---|---|---|
| Lithium | 3 | 2, 1 | 1 | 1 |
| Sodium | 11 | 2, 8, 1 | 1 | 1 |
| Potassium | 19 | 2, 8, 8, 1 | 1 | 1 |
| Chlorine | 17 | 2, 8, 7 | 7 | 17 |
| Argon | 18 | 2, 8, 8 | 8 (full) | 18 |

Lithium, sodium and potassium all have one outer electron and sit in one column. Chlorine needs one electron to fill its shell, so it grabs one eagerly, which is why chlorine and sodium react so fiercely.

**A prediction.** Energy needed to remove the outer electron (first ionisation energy), in kJ per mole: Li 520, Na 496, K 419, Rb 403, Cs 376. The outer electron is further from the nucleus in each, so it is easier to remove. Predict that caesium reacts more violently with water than lithium. It does.

**Mendeleev's way.** Place an unknown element where the pattern needs one. Germanium had to sit under silicon, so the average of its neighbours' properties gave a good guess: his prediction of a density near 5.5 against the real 5.35 shows how close pattern-reading can get.

?? Sodium has electrons in shells 2, 8, 1. Which group is it in?
- Group 8
- Group 2
- *Group 1
- Group 11
>> It has one outer electron, so it sits in the column of elements with one outer electron.

## 4
**Under the hood (specialist).** Moseley (1913) measured the X-ray frequencies from many elements and found $\sqrt{\nu} \propto (Z - 1)$, showing that the ordering number is the nuclear charge and settling cases where weight order failed (such as argon and potassium, tellurium and iodine).

**Why the rows have the lengths they do.** Orbitals fill roughly in the order of the **Madelung rule**: lowest $n + \ell$ first, and for ties lowest $n$. That gives rows of 2, 8, 8, 18, 18, 32, 32. Subshells hold 2, 6, 10 and 14 electrons ($s, p, d, f$). Exceptions occur: chromium is $[\mathrm{Ar}]3d^54s^1$ and copper $[\mathrm{Ar}]3d^{10}4s^1$ because half-full and full $d$ subshells are stable.

**Trends.** Effective nuclear charge increases across a row, so atoms shrink and hold electrons more tightly (higher ionisation energy and electronegativity). Down a group, extra shells make atoms larger.

**Relativity.** In heavy atoms, inner electrons move fast enough for relativity to matter. This contracts the 6$s$ orbital and helps explain why gold is yellow and mercury is liquid at room temperature.

**Debated placements.** Hydrogen is put above group 1, group 17 or on its own. Whether group 3 holds scandium, yttrium, lanthanum and actinium, or scandium, yttrium, lutetium and lawrencium, has been argued; a provisional IUPAC report in 2021 favoured lutetium and lawrencium. Both choices are defended on different grounds.

**Where AI meets it.** The table's structure can be rediscovered from data. Tshitoyan and colleagues (2019) trained word embeddings on millions of materials-science abstracts and found that element vectors arranged themselves in a way that echoed the periodic table, and that the same embeddings pointed to materials later studied as thermoelectrics ([[embedding]], [[materials-discovery]]). The success is real but limited: the model learns how chemists write about elements, not the electrons.

?? Why are there 8 elements in the second row but 18 in the fourth?
- Because the table was drawn that way.
- *Because after the 3$p$ and 4$s$ orbitals, the 3$d$ orbitals fill, which adds ten more elements.
- Because heavier atoms weigh more.
- Because row four has more isotopes.
>> The Madelung order brings in $d$ orbitals in later rows, lengthening them.

## 5
**The edge of the table.** Nobody has yet made element 119 or 120, and searches continue. Calculations suggest that in the heaviest atoms, relativity and electron repulsion might blur the clean shell picture (a 2018 calculation by Jerabek and colleagues suggested oganesson's electrons behave more like a uniform gas than layered shells). Experiments on so few atoms are extremely hard.

**Is the table the best layout?** There is no single true form. Some alternative layouts put helium with beryllium, or arrange elements on a spiral. The argument is partly about teaching and partly about what "similar" should mean.

**Meeting AI.** Learned representations of elements recover the table's pattern and may find relations chemists have not named. Properties of new compounds are predicted from element-level features, and models that treat atoms as nodes in a graph ([[gnn]]) use those features. Questions remain about whether the model is learning chemistry or the habits of the literature, and whether it can extrapolate to elements and combinations rare in the data ([[ai-for-science]]).

**Open.** Where the table ends. What new chemistry the heaviest elements show. Whether a data-driven view will produce a better organising principle than the periodic law, or only reproduce it.

?? What did Mendeleev's predictions of eka-silicon show?
- That the table could not be used for predictions.
- *That a pattern in the table could correctly predict an unfound element's properties before it was discovered.
- That atomic mass is useless.
- That germanium does not exist.
>> Germanium's real properties, found in 1886, were close to what he had written down from the gap in the pattern.

@@ electron-shells
say: Electrons occupy energy levels around the nucleus, called shells, that fill from the inside out, and the electrons in the outermost shell decide how an atom bonds.
mixup: Shells are not orbits like planets round a sun. Electrons are clouds of chance, and a shell is a group of cloud shapes with similar energy and size. The neat rings in textbooks are a bookkeeping device that happens to predict chemistry very well.
real: Sodium gives away one electron easily and then holds on to the next very hard. Measured values of the energy needed to remove electrons from sodium are about 496 kilojoules per mole for the first, and about 4,562 for the second, more than nine times as much. That sudden jump is one of the plainest pieces of evidence that the electrons sit in layers: the first lives alone in an outer shell, and the next must be pulled out of a filled inner shell much closer to the nucleus.

## 1
Think of a block of flats around a courtyard. The ground floor has room for only a couple of people. The next floor up has more rooms. Newcomers always take the lowest free room, so the building fills from the bottom up.

An atom is like this, with the nucleus in the courtyard. The "floors" are **electron shells**: levels of energy at set distances. The first holds 2 electrons, the second 8, the third 8 for the lighter elements (more later). Electrons fill the lowest free shell first.

Who matters most when atoms meet? The people on the top floor, because they are the ones nearest the door. In an atom, the outermost shell touches other atoms, so those electrons decide whether an atom shares, gives or takes electrons. A full top floor means a calm neighbour; a nearly full or nearly empty one means a very sociable one.

?? Which electrons mainly decide how an atom reacts?
- The ones closest to the nucleus.
- *The ones in the outermost shell.
- All electrons equally.
- The ones in the nucleus.
>> The outer electrons are the ones that meet other atoms.

## 2
**Electron shells** are the energy levels that electrons occupy around the nucleus ([[atoms-structure]], [[atomic-energy-levels]]). An electron has one of several allowed energies, never one between them. Each shell holds a limited number of electrons, because no two electrons may share exactly the same state ([[exclusion]]).

**The pattern for the first 20 elements.** Shell 1 holds up to 2, shell 2 up to 8, and shell 3 is treated as 8 until potassium and calcium start on shell 4 (the 3$d$ levels, which let shell 3 reach 18, fill afterwards).

**The outer shell is the key.**

- Almost-empty (1 or 2 electrons): the atom loses them and becomes a positive ion, as in metals.
- Almost-full (6 or 7 electrons): the atom takes electrons, becoming a negative ion, or shares.
- Full (like argon): little reactivity.

This is why the periodic table's columns match outer-shell counts ([[periodic-table]]), and why chemistry lessons and chemical design use the pattern of shells to predict bonding and reactions ([[chemical-bonds]], [[ionic-compounds]]).

**What it is not.** Not planetary orbits, and not an exact description beyond the first few rows. The full picture uses orbitals with shapes $s, p, d, f$.

**How to think about it.** Count the outer electrons, then ask whether the atom finds it easier to give some away, take some, or share.

?? Why does an atom with 7 outer electrons tend to take one more?
- It wants to become a metal.
- *One more electron would complete its outer shell, giving a very stable arrangement.
- It dislikes its nucleus.
- Seven is an unlucky number.
>> A full outer shell is a low-energy, stable arrangement.

## 3
**Writing configurations by hand.** Fill shells of 2, 8, 8, then start the next one.

| Element | $Z$ | Shell 1 | Shell 2 | Shell 3 | Shell 4 | What it tends to do |
|---|---|---|---|---|---|---|
| Carbon | 6 | 2 | 4 | | | Shares four |
| Oxygen | 8 | 2 | 6 | | | Takes or shares two |
| Neon | 10 | 2 | 8 | | | Nothing |
| Sodium | 11 | 2 | 8 | 1 | | Gives one |
| Chlorine | 17 | 2 | 8 | 7 | | Takes one |
| Calcium | 20 | 2 | 8 | 8 | 2 | Gives two |

**Check with removal energies.** Sodium (2, 8, 1) loses its outer electron at 496 kJ/mol. The second electron comes from the full second shell, so it costs 4,562. For magnesium (2, 8, 2): 738, 1,451, then 7,733. The big jump comes after the outer electrons are gone, so you can read the outer-electron count straight from where the jump falls: after the 2nd for magnesium.

**Predicting.** Sodium with chlorine: sodium gives one, chlorine takes one, giving Na$^+$ (2, 8) and Cl$^-$ (2, 8, 8), both with full shells ([[ionic-compounds]]). Calcium with oxygen: calcium gives two, oxygen takes two, so CaO.

?? Magnesium's removal energies are 738, 1,451 and 7,733 kJ/mol. How many outer electrons does it have?
- 1
- *2
- 3
- 12
>> The big jump comes after the second removal, when the next electron must come from a filled inner shell.

## 4
**Under the hood (specialist).** For hydrogen-like atoms the Schrödinger equation gives energies $E_n = -13.6\,\text{eV}\,Z^2/n^2$ and states labelled by $n$ (shell), $\ell$ (subshell, shape), $m_\ell$ and spin $m_s$. A shell $n$ has $n^2$ orbitals, so it holds $2n^2$ electrons: 2, 8, 18, 32. The subshells hold 2 ($s$), 6 ($p$), 10 ($d$) and 14 ($f$).

**Why shells fill in the order they do.** In many-electron atoms, inner electrons screen the nucleus and the energy depends on $\ell$ as well as $n$. Orbitals that go near the nucleus (low $\ell$) feel more of its charge. Hence 4$s$ is usually filled before 3$d$, as in the Madelung order ($n + \ell$ rule).

**Screening and effective charge.** Slater's rules estimate the pull felt by an outer electron, $Z_{\mathrm{eff}} = Z - \sigma$. For sodium's outer electron: eight electrons in shell 2 each screen 0.85, two in shell 1 each screen 1.0, giving $\sigma = 8.8$ and $Z_{\mathrm{eff}} = 11 - 8.8 = 2.2$. Sodium's outer electron feels a pull of only 2.2, so it is loosely held.

**Limits.** The shell model is a result of the independent-electron approximation: each electron in its own orbital. Real electrons are correlated ([[quantum-chemistry]]), so configurations are best seen as the leading term of a more complex state. For transition metals the order of filling and of ionisation differ (the 4$s$ electrons are removed first), which surprises students who learn "4$s$ fills first".

**Measurement.** Photoelectron spectroscopy ejects electrons with light of known energy and measures what comes out; the peaks show orbital energies directly, one peak per shell and subshell. Atomic emission spectra show the same levels from the other side.

**Where AI meets it.** Direct links are thin. Calculating shell structure and orbitals for molecules is the job of [[computational-chem]], where learned methods are increasingly used, and the shell idea is the starting point for the features in many property-prediction models. The shell picture itself does not need AI.

?? Why is sodium's outer electron relatively easy to remove?
- Sodium has few electrons.
- *Inner electrons screen the nucleus, so the outer electron feels a pull of only about 2.2 units, not 11.
- Sodium has no nucleus.
- The outer electron is a proton.
>> Screening by the ten inner electrons cancels most of the nuclear charge for the outer one.

## 5
**What does a shell mean in a heavy atom?** Relativistic motion of inner electrons and strong repulsion change energies. For the heaviest elements, calculations by Jerabek and colleagues (2018) suggested that the clear shell structure of oganesson may blur; observing it directly is beyond current experiments, which handle only a few atoms.

**Exotic atoms.** In atoms with a muon in place of an electron, or with the nucleus replaced, the shells shrink and shift, and the study of such atoms tests quantum electrodynamics.

**Extreme conditions.** Inside very strong magnetic fields (as on neutron stars) or under huge pressure, shells are reshaped. Under high pressure, even sodium becomes a transparent insulator, because the electron arrangement changes (Ma and colleagues, 2009).

**Meeting AI.** Neural networks are used to solve the electron problem, where the shell picture is not given but arises as the optimised wave function (FermiNet, 2020) ([[quantum-chemistry]]). Whether such networks learn something like shells in their inner workings, and whether we can read it, is an open interpretability question.

**Open.** How well simple shell counting works for superheavy elements. How to teach the shell model honestly, since it is both very useful and strictly wrong in its pictures.

?? What does the sudden jump in successive ionisation energies reveal?
- That the nucleus is hot.
- *That the electrons sit in layers, and the next one lies in a filled inner shell.
- That electrons repel protons.
- That atoms have no shells.
>> The jump marks the step from the outer electrons to a tightly bound inner shell.

@@ ionic-compounds
say: When atoms lose or gain electrons they become charged ions, and oppositely charged ions pack into a regular lattice held together by electric attraction.
mixup: A grain of salt is not made of NaCl molecules. It is a giant lattice in which every sodium ion is surrounded by six chloride ions and the other way round. "NaCl" gives only the ratio.
real: In 1952 Alan Hodgkin and Andrew Huxley, working on the giant nerve fibre of the squid, showed that a nerve signal is a brief pulse in which sodium ions rush into the cell and potassium ions flow out. They described this with a set of equations that still bear their names, and shared the 1963 Nobel Prize in Physiology or Medicine. The charged atoms that make table salt are the same sort of particle that carries your thoughts.

## 1
Take an apple and an orange from two children, one who is happy to give away fruit and one who is keen to collect. After the swap, one child is down by one, the other up by one. They are no longer equal, and because one is "more" and one "less", they are drawn towards each other.

Atoms do this with electrons. A sodium atom is happy to give away one electron, and a chlorine atom is keen to take one. After the swap, sodium is left with a positive charge and chlorine with a negative charge. Charged atoms are called **ions**.

Opposites attract, so the ions pull on each other, and a huge number of them stack into a neat, repeating crystal. That is an **ionic compound**. Table salt is the one you know best.

?? What is an ion?
- An atom with no electrons.
- *An atom (or group of atoms) that has lost or gained electrons and so carries a charge.
- A very small molecule.
- A kind of magnet.
>> Losing or gaining electrons leaves a net positive or negative charge.

## 2
An **ion** is an atom or group of atoms with a net electric charge. Metals tend to lose outer electrons and form positive ions (cations), and non-metals tend to gain them and form negative ions (anions), each reaching a full outer shell ([[electron-shells]]).

An **ionic compound** is a lattice of these ions, held by the electric attraction between opposite charges ([[static-charge]], [[chemical-bonds]]). Its formula gives the simplest ratio that balances the charges: Na$^+$ and Cl$^-$ give NaCl; Mg$^{2+}$ and Cl$^-$ give MgCl$_2$.

**Its signature properties.**

- **Hard but brittle**: a blow shifts a layer so that like charges meet and repel, and the crystal cracks.
- **High melting points**: many strong attractions must be overcome (salt melts at about 801 °C).
- **Conduct only when molten or dissolved**: ions can then move. In the solid they are locked in place.
- **Often dissolve in water**, which pulls the ions apart ([[polarity-water]]).

**Why it matters.** Table salt, batteries and fertilisers rest on ions, and ions carry the signals in our nerves.

**How to think about it.** Conduction needs moving charge. Metals have loose electrons. Ionic compounds have charges too, but they cannot move until the lattice breaks up. This is the same reason [[electrolysis]] needs a melted or dissolved compound, and why [[acids-bases]] are defined by ions.

?? Why does solid salt not conduct electricity, but salt water does?
- Salt water has more electrons.
- *In the solid, the ions are locked in place; in solution they are free to move and carry charge.
- Water is a metal.
- Solid salt has no ions.
>> A current needs moving charges, and dissolving frees the ions.

## 3
**Balancing the charges.** To find the formula, make the charges add to zero.

| Positive ion | Negative ion | Ratio | Formula |
|---|---|---|---|
| Na$^+$ | Cl$^-$ | 1 : 1 | NaCl |
| Mg$^{2+}$ | Cl$^-$ | 1 : 2 | MgCl$_2$ |
| Al$^{3+}$ | O$^{2-}$ | 2 : 3 (+6 and −6) | Al$_2$O$_3$ |
| Ca$^{2+}$ | OH$^-$ | 1 : 2 | Ca(OH)$_2$ |

**Why the lattice forms: an energy count (Born-Haber cycle).** Making NaCl from sodium metal and chlorine gas, in kJ per mole:

| Step | Energy |
|---|---|
| Sodium solid to gas atoms | +107 |
| Remove sodium's outer electron | +496 |
| Split chlorine molecules into atoms (per mole of Cl) | +122 |
| Add an electron to chlorine | −349 |
| Gas ions pack into a lattice | −787 |
| **Total** | **−411** |

The total, $107 + 496 + 122 - 349 - 787 = -411$ kJ/mol, matches the measured energy of formation. Notice that making ions costs energy at first (+107 + 496 + 122 − 349 = +376). The compound exists because the packing step gives back far more (−787).

**Bonus: nerves.** Potassium ions are about 140 mM inside a nerve cell and 5 mM outside. The voltage at which the flow stops is $E = 61.5\,\text{mV} \times \log_{10}(5/140) \approx -89$ mV at body temperature. The measured resting voltage is about −70 mV, a little less negative because other ions leak.

?? In the energy count, why does NaCl form even though making the ions costs energy?
- Because the first steps release energy.
- *Packing the ions into a lattice releases more energy than making the ions costs.
- Because salt is a molecule.
- Because chlorine is cold.
>> The −787 kJ/mol of lattice energy outweighs the +376 kJ/mol spent making ions.

## 4
**Under the hood (specialist).** The lattice energy comes mostly from the Coulomb attraction summed over the whole crystal. For a rock-salt lattice, the **Madelung constant** (about 1.748) captures the geometry. The Born-Landé equation gives

$$U \approx -\frac{N_A M z^+ z^- e^2}{4\pi\varepsilon_0 r_0}\left(1 - \frac1n\right)$$

where $r_0$ is the nearest-neighbour distance, $z$ the charges, and $n$ a repulsion exponent. Doubling the charges (Mg$^{2+}$ and O$^{2-}$ in place of Na$^+$ and Cl$^-$) quadruples the attraction, so MgO melts at about 2,850 °C while NaCl melts at 801 °C.

**Not purely ionic.** The ionic picture is the limit of a spectrum. Ions with small, highly charged cations deform the electron clouds of large anions (Fajans's rules), adding covalent character. Electronegativity differences help judge it. Real salts are best seen as mostly ionic.

**Solutions and conduction.** Dissolving requires water to stabilise the separated ions. Ion mobility sets conductivity, and in water it depends on size and hydration. Concentrated solutions deviate from ideal behaviour because ions attract each other (Debye-Hückel theory is the first correction). In batteries, the ions moving through an electrolyte are the carriers of charge between electrodes.

**Failure modes in practice.** Corrosion, scaling in kettles (calcium carbonate precipitates), and dendrite growth in lithium batteries all come from ions moving, dissolving and depositing.

**Where AI meets it.** Learned atomic-force models are used to simulate liquid electrolytes and molten salts, where an exact quantum treatment would be far too slow ([[computational-chem]]). Search for new ionic conductors is a standard target for [[materials-discovery]]: a 2024 study by Microsoft and Pacific Northwest National Laboratory screened tens of millions of candidate materials with models and then tested one new solid electrolyte that uses less lithium. A nerve cell's ion channels are sometimes invoked as the origin of artificial neurons; that link is loose, since an artificial neuron is a simple sum and threshold with no ions in it.

?? Why does MgO melt at a much higher temperature than NaCl?
- Magnesium is heavier.
- *Its ions carry double the charge, so the attraction is about four times stronger.
- It contains no ions.
- Its lattice is a different shape from every other.
>> Lattice energy scales with the product of the ion charges, here $2 \times 2$ against $1 \times 1$.

## 5
**Solid electrolytes and batteries.** Solid-state batteries need a solid in which ions move as freely as in a liquid. The search for such "superionic" conductors, and for coatings that stop dendrites, is an active field. Predicting ion movement needs long simulations that learned force-fields can now offer ([[materials-discovery]]).

**Water at interfaces.** How ions arrange themselves next to charged surfaces and in confined spaces, such as in nanopores, determines how batteries and supercapacitors store energy and how desalination membranes work. Standard theories assume dilute solutions and fail in the very crowded cases that matter most.

**Nerve signalling.** The Hodgkin-Huxley model describes the pulse well, and structures of ion channels (MacKinnon, 2003 Nobel Prize in Chemistry) now show how a channel picks potassium over the smaller sodium. How the electrical, mechanical and chemical sides of signalling fit together remains under study.

**Meeting AI.** Neural-network potentials trained on quantum calculations make long simulations of ions in water possible, but they need to represent long-range electric forces, which most short-range models miss ([[ai-for-science]]).

**Open.** A complete theory of concentrated electrolytes. Fast, trustworthy prediction of ion transport in solids. Whether batteries with new chemistries can be found by AI search faster than by testing.

?? Why do many learned force-fields struggle with ions in water?
- Ions do not have charge.
- *They often use only short-range information, but electric forces between ions act over long distances.
- Water is too small.
- They are too slow.
>> Charged particles interact at long range, which short-range models can miss.

@@ molecular-shape
say: Pairs of electrons around an atom repel each other and spread as far apart as they can, which gives each molecule a definite three-dimensional shape.
mixup: A molecule's shape comes from where the electron pairs are, including pairs that are not part of any bond. Water has four electron pairs around oxygen, but only two atoms attached, so it is bent, not a "tetrahedron" and not straight.
real: In 1957 the chemists Ronald Gillespie and Ronald Nyholm published a paper that set out a simple rule for predicting molecular shapes from counting electron pairs around the central atom, building on an earlier idea by Sidgwick and Powell. It is now taught worldwide as VSEPR, and it explains why water is bent, carbon dioxide is straight and ammonia is a shallow pyramid.

## 1
Tie some balloons together at their necks. Each balloon pushes its neighbours away, and the knot settles into a shape where every balloon is as far from the others as it can be. Two balloons line up straight. Three make a flat triangle. Four make a pyramid-like shape pointing to the corners of a tetrahedron.

Electron pairs around an atom act like those balloons: they have the same charge, so they push each other apart. Some pairs hold atoms together (bonds), and some are spare pairs sitting on the central atom (lone pairs). The molecule's shape is the arrangement of the atoms that ends up in the balloon pattern.

Shape matters because it decides how a molecule behaves: how it sticks to others, which way its charge leans, and whether it can fit into a place like a key into a lock.

?? What decides a molecule's shape in this picture?
- The colour of the atoms.
- *Electron pairs around the central atom pushing each other as far apart as possible.
- The size of the nucleus alone.
- The temperature.
>> Repulsion between electron pairs spreads them out, and the atoms sit on some of the positions.

## 2
The method is called **VSEPR**: valence-shell electron-pair repulsion. Count the electron pairs ("domains") around the central atom, in bonds and as lone pairs ([[electron-shells]], [[chemical-bonds]]). They arrange themselves to be as far apart as possible, and the shape of the molecule is the arrangement of the atoms only.

| Domains | Arrangement | Example (all bonds) | With lone pairs |
|---|---|---|---|
| 2 | Straight (180°) | CO$_2$ | |
| 3 | Flat triangle (120°) | BF$_3$ | SO$_2$ is bent |
| 4 | Tetrahedron (109.5°) | CH$_4$ | NH$_3$ is a pyramid, H$_2$O is bent |

**Lone pairs push harder** than bonding pairs, so angles shrink: 109.5° in methane, 107° in ammonia, 104.5° in water.

**Why it matters.** Drug design depends on molecular shape, since a medicine must fit its target like a key in a lock ([[drug-action]], [[drug-discovery]]). Shape also decides polarity ([[polarity-water]]), and so melting points, solubility and the way the molecule sticks to others ([[intermolecular]]). It is how carbon forms chains and rings ([[carbon-chemistry]]).

**How to think about it.** Count domains to find the arrangement, then ignore the lone pairs to name the shape.

?? Why is the water molecule bent, not straight?
- Because hydrogen is bigger than oxygen.
- *Oxygen has four electron pairs, two of them lone pairs, and they push the two O-H bonds into a bent shape.
- Because it has only one bond.
- Because water is a liquid.
>> Four domains point to the corners of a tetrahedron, and with two empty of atoms the molecule is V-shaped.

## 3
**Four steps, by hand.**

1. Count the outer electrons of the central atom.
2. Add one for each bond (hydrogen, halogen) and adjust for charge.
3. Divide by two to get the number of domains.
4. Place the domains, then name the shape from the atoms only.

**Water.** Oxygen has 6 outer electrons. Two hydrogens add 2: total 8, so 4 domains. Two are bonds, two are lone pairs. Four domains: tetrahedral arrangement. Two atoms: **bent**, near 104.5°.

**Carbon dioxide.** Carbon has 4 outer electrons, and each double-bonded oxygen adds none to the count: 4 / 2 = 2 domains, because each double bond counts as one domain. Two domains around carbon: **linear**, 180°.

**Ammonia.** Nitrogen: 5 + 3 = 8, so 4 domains, 3 bonds, 1 lone pair: **trigonal pyramid**, about 107°.

**Methane.** Carbon: 4 + 4 = 8, so 4 domains, all bonds: **tetrahedral**. The ideal angle is $\arccos(-\tfrac13) \approx 109.47°$.

**Why this matters for charge.** Water's two O-H bond dipoles point partly the same way because the molecule is bent, so they add up. In carbon dioxide, the two C=O dipoles point opposite ways and cancel. Same kind of bonds, different shape, different behaviour ([[polarity-water]]).

?? How many bonds and how many lone pairs does the central atom in ammonia have?
- 4 bonds, 0 lone pairs
- 2 bonds, 2 lone pairs
- *3 bonds, 1 lone pair
- 1 bond, 3 lone pairs
>> Nitrogen has 5 outer electrons: three form bonds and the remaining pair stays as a lone pair.

## 4
**Under the hood (specialist).** VSEPR is a qualitative rule, quite good for main-group elements and poor in some cases. Known limits and extensions:

- **Five and six domains.** Trigonal bipyramid (PCl$_5$) and octahedron (SF$_6$). Lone pairs go in the equatorial positions of a bipyramid, where they have more space (SF$_4$ is a "see-saw", ClF$_3$ is T-shaped, XeF$_2$ is straight).
- **Failures.** Some heavy-metal compounds, such as the gas-phase calcium and barium halides, are bent when VSEPR says linear. Transition-metal complexes follow other rules (ligand-field theory). Very small energy differences can decide.
- **A better basis.** Quantum calculations ([[quantum-chemistry]]) give shapes by finding the arrangement of nuclei with the lowest energy (**geometry optimisation**). VSEPR is a good summary of what that calculation usually finds.
- **Flexible molecules.** Real molecules rotate around single bonds, so a drug-sized molecule has many shapes (**conformers**) and the one that binds may not be the lowest in energy in water. Chirality matters: mirror-image molecules can bind differently to the same protein.

**Measurement.** Bond lengths and angles come from X-ray crystallography, from microwave spectroscopy for small gas molecules, and from NMR for molecules in solution.

**Where AI meets it.** This is one of the strongest links in the batch. AlphaFold (Jumper and colleagues, 2021) predicts the three-dimensional shape of proteins from their sequences, and AlphaFold 3 (Abramson and colleagues, 2024) extends this to complexes with small molecules. Demis Hassabis and John Jumper shared the 2024 Nobel Prize in Chemistry with David Baker for this and for protein design ([[protein-folding]], [[protein-structure]]). For small molecules, graph networks and diffusion models propose 3D conformers and docking poses ([[gnn]], [[diffusion]]). Those models learn shapes from data, whereas VSEPR derives them from a rule, and the learned ones can break the rules of chemistry (wrong bond lengths, impossible clashes) if not checked.

?? Why do lone pairs sit in equatorial positions in a trigonal bipyramid?
- They are lighter.
- *There is more room there, with fewer close neighbours at 90 degrees.
- Because lone pairs have no charge.
- It is a random choice.
>> Equatorial positions have two neighbours at 90°, axial positions have three, so repulsion is smaller there.

## 5
**What VSEPR cannot say.** It does not give accurate angles, energies or the cost of changing shape. For that, the shape must come from energy calculations that include electron correlation, and for large flexible molecules the number of shapes is huge.

**Docking and binding.** Predicting how a small molecule fits into a protein pocket, and how strongly, remains partly unsolved. Learned docking methods (such as DiffDock, Corso and colleagues, 2023) can generate poses fast, but later evaluations found that some of them produce physically implausible poses or do poorly on proteins unlike their training set. Binding strength needs free-energy calculations, which are slow ([[free-energy]]).

**Proteins are shape machines.** AlphaFold 2 largely solved predicting a single folded shape for many proteins, but proteins move, change shape when they bind, and some are disordered ([[protein-folding]]). Predicting those changes is open.

**Chirality and design.** Generating molecules that have the right 3D shape and can be made in a lab is an active problem, with rules about mirror images and strain not always respected by generative models ([[drug-discovery]]).

**Open.** How to predict ensembles of shapes rather than single shapes. How to judge when a learned shape is physically trustworthy. Whether a general rule beyond VSEPR can be taught that includes metals and unusual bonding.

?? What is a limit of learned docking methods?
- They cannot output any poses.
- *Some produce physically implausible poses or generalise poorly to proteins unlike their training data.
- They are slower than quantum calculations.
- They only work on water.
>> A pose that looks plausible to the model may break physical rules, so it must be checked.

@@ intermolecular
say: Weak attractions between whole molecules, from fleeting charge shifts to hydrogen bonds, decide boiling points, stickiness and what dissolves in what.
mixup: Breaking intermolecular forces is not breaking bonds. When water boils, the H-O bonds stay intact. The molecules are pulled apart from one another, which takes far less energy than splitting them.
real: In 2000 Kellar Autumn and colleagues measured the pull of a single hair from a gecko's foot, and in 2002 they showed that a gecko clings to surfaces not by suction, glue or microscopic hooks, but by weak van der Waals attractions between the fine hairs on its toes and the surface. Each tiny hair gives a tiny pull, and the very large number of hairs together hold the animal upside down on glass. The same force that makes argon gas liquefy at very low temperatures holds a gecko to the ceiling.

## 1
Think of two kinds of magnetic fridge toys. Some are strong, with a magnet in them, and clump together. Others are weak: they stick only if you press them together, and shake apart easily.

Molecules attract each other in the same way, with a range of strengths. The attractions are tiny next to the bonds inside a molecule, but when a huge number of molecules are packed together, they add up.

If the attractions are weak, molecules escape easily: the substance is a gas or a low-boiling liquid. If they are strong, the molecules hold on to each other: you need a lot of heat to part them, so the substance boils at a high temperature.

That is why one liquid boils at room temperature while another needs a flame, and why oil does not mix with water.

?? Why does a stronger attraction between molecules raise the boiling point?
- It makes the molecules heavier.
- *More heat is needed to pull the molecules apart from one another.
- It breaks the bonds inside molecules.
- It lowers pressure.
>> Boiling means separating molecules, which takes more energy when they attract more strongly.

## 2
**Intermolecular forces** are attractions between separate molecules. From weakest to strongest:

- **London dispersion forces**: every molecule has them. Electrons move constantly, so for a moment one side is slightly more negative, which nudges neighbours into matching shifts and creates a weak attraction. Bigger molecules, with more electrons, have stronger dispersion forces.
- **Dipole-dipole forces**: molecules with permanently uneven charge, polar ones ([[polarity-water]]), line up positive end to negative end.
- **Hydrogen bonds**: an especially strong dipole attraction when hydrogen is attached to nitrogen, oxygen or fluorine and is drawn to a lone pair on a neighbour.

**What they decide.** Boiling and melting points ([[particle-model]]), how sticky or thick a liquid is, and what dissolves in what ("like dissolves like"). These forces explain why geckos cling to walls, why fuels vary and how many medicines dissolve.

**What they are not.** Not the covalent bonds inside molecules ([[chemical-bonds]]), which are 10 to 100 times stronger.

**How to think about it.** Bigger molecule, more dispersion; polar molecule, more attraction; hydrogen on N, O or F, strongest of all. The shape matters too, because long thin molecules touch more neighbours than round ones ([[molecular-shape]]).

?? Which force do all molecules have, even non-polar ones?
- Hydrogen bonding.
- Dipole-dipole forces.
- *London dispersion forces.
- Covalent bonding.
>> Electrons shift constantly, so every molecule has fleeting uneven charge.

## 3
**Same atoms, different forces.** Ethanol and dimethyl ether both have the formula C$_2$H$_6$O.

| Substance | Structure | Strongest force | Boiling point |
|---|---|---|---|
| Dimethyl ether | CH$_3$-O-CH$_3$ | Dipole-dipole | −24 °C |
| Ethanol | CH$_3$CH$_2$-OH | Hydrogen bonding | 78 °C |

Ethanol has an O-H group, so its molecules hold each other by hydrogen bonds. Ether has no H on its oxygen. A 100-degree difference from the same atoms.

**Shape and size.** Pentane and neopentane both have the formula C$_5$H$_{12}$. Pentane is a chain that lies against its neighbours and boils at 36 °C. Neopentane is almost a ball, with less contact, and boils at about 10 °C.

**Size.** The noble gases have only dispersion forces, and their boiling points rise with the number of electrons:

| Gas | Boiling point |
|---|---|
| Helium | −269 °C |
| Neon | −246 °C |
| Argon | −186 °C |
| Krypton | −153 °C |
| Xenon | −108 °C |

**A hydrogen-bond anomaly.** Group 16 hydrides boil at: H$_2$S −60 °C, H$_2$Se −41 °C, H$_2$Te −2 °C: a gentle rise with size. Water boils at +100 °C, far above the roughly −80 °C that the trend would suggest, because of hydrogen bonds.

?? Why does ethanol boil at a much higher temperature than dimethyl ether, though both are C$_2$H$_6$O?
- Ethanol is heavier.
- *Ethanol molecules form hydrogen bonds with each other, and dimethyl ether molecules cannot.
- Ethanol has more carbon.
- Ether is a gas of single atoms.
>> Hydrogen on oxygen allows hydrogen bonding, which holds molecules together much more strongly.

## 4
**Under the hood (specialist).** The simplest model for the potential energy between two neutral particles at distance $r$ is the Lennard-Jones function:

$$V(r) = 4\varepsilon\left[\left(\frac{\sigma}{r}\right)^{12} - \left(\frac{\sigma}{r}\right)^{6}\right]$$

The $r^{-6}$ term is the attractive dispersion force (London, 1930), the $r^{-12}$ term is a convenient stand-in for the repulsion at close range. The minimum lies at $r = 2^{1/6}\sigma$ with depth $-\varepsilon$. For argon, $\varepsilon/k_B \approx 120$ K and $\sigma \approx 0.34$ nm. That is why argon, with a well depth of about 120 K, liquefies near 87 K.

**Origins of the three kinds.** Electrostatic (permanent dipoles, falling as $r^{-6}$ after thermal averaging), induction (a dipole induces one in a neighbour) and dispersion (correlated electron motion). Dispersion rises with polarisability, which tracks the size of the electron cloud.

**Real cases.** Hydrogen bonds are partly electrostatic and partly covalent, with a strength of about 20 kJ/mol in water, compared with about 0.5 to 5 for dispersion between small molecules and about 460 for an O-H bond.

**Methods.** Vapour pressure and heat of vaporisation measure total attraction. In simulation, force fields (CHARMM, AMBER, OPLS) combine Lennard-Jones terms with partial charges. Density functional theory (see [[quantum-chemistry]]) misses dispersion in simple forms, so corrections such as Grimme's D3 are added.

**Where AI meets it.** Machine-learned potentials are trained to reproduce quantum energies with network models, starting with Behler and Parrinello (2007), and are now used to simulate liquids and drug binding ([[computational-chem]], [[gnn]]). Many models only see atoms within a cutoff of a few angstroms, so they can miss weak long-range dispersion unless it is added back explicitly. The landscape of energy over molecular arrangements is the object these models learn ([[energy-landscapes]]).

?? Why does the Lennard-Jones function include a term that rises as $r^{-12}$?
- To model hydrogen bonds.
- *To represent the strong repulsion when electron clouds overlap at close range.
- To model gravity.
- To make the energy negative everywhere.
>> Atoms resist being pushed into each other, and $r^{-12}$ is a simple steep function that does this.

## 5
**Water is hard.** Getting liquid water's density, boiling point and its many odd features right from first principles is an active test of both quantum methods and learned potentials. Morawietz and colleagues (2016) used a neural-network potential trained on quantum data to show how dispersion forces shape water's density behaviour, something that simple density functionals miss.

**Biology.** Protein folding and drug binding come from a delicate balance of the weak forces, each one small, whose sum is a few kilojoules. Errors of a single kilojoule per mole make a prediction wrong, which is why binding strength is hard to compute ([[free-energy]], [[drug-discovery]]).

**Gecko-inspired materials.** Reproducing the adhesion artificially has proved harder than the first demonstrations suggested. Real feet clean themselves, work on rough or wet surfaces and release at will; synthetic versions struggle with durability and with large areas.

**Meeting AI.** Better learned force-fields with long-range terms, and models that report their own uncertainty, are active areas. Another is generating data on the rare, high-energy arrangements that matter for reactions, since data from ordinary simulation seldom visits them ([[ai-for-science]]).

**Open.** A cheap method with chemical accuracy for weak interactions in large systems. A general learned force-field that remains trustworthy across all of chemistry.

?? What was an effect shown by the neural-network water potential of Morawietz and colleagues (2016)?
- That water has no hydrogen bonds.
- *That van der Waals dispersion forces strongly influence the density and other properties of water.
- That ice is denser than liquid water.
- That water is a gas.
>> With dispersion included properly, the model reproduced water's behaviour better than simple functionals.

@@ polarity-water
say: Atoms in a molecule can share electrons unevenly, leaving one end slightly negative and the other slightly positive, and in water this lets molecules bond to each other and gives water its unusual properties.
mixup: "Polar" does not mean the molecule has a net charge. Water is neutral overall. It has a positive side and a negative side, like a magnet has two poles, and that split is enough to make it cling to its neighbours.
real: Water is densest not at freezing but at about 4 degrees Celsius, so in winter a lake cools until its whole body reaches about 4 degrees, and then colder, lighter water stays on top and freezes first. Ice floats on the surface and insulates the water below, which is why fish and other life can survive under frozen lakes. If ice sank like most solids, lakes would freeze from the bottom up.

## 1
Picture a tug of war between two people, one much stronger than the other. The rope is the pair of shared electrons. The strong atom pulls the rope nearer to itself, so its side of the molecule becomes slightly negative and the weak atom's side slightly positive.

In water, oxygen is the strong puller and hydrogen the weak one, and the molecule is bent, so the negative end is oxygen's side and the positive end is on the two hydrogens' side. It is like a tiny magnet with two poles.

Because positive and negative attract, the positive end of one water molecule pulls on the negative end of the next. Water molecules cling to each other in a way that, say, a gas of oxygen molecules does not. That clinging explains why water is a liquid at room temperature, why ice floats, and why soap works.

?? Why does one end of a water molecule carry a slight negative charge?
- It has an extra electron.
- *Oxygen pulls the shared electrons closer to itself than hydrogen does.
- Water contains salt.
- It is cold.
>> Uneven sharing leaves partial charges at the ends even though the molecule overall is neutral.

## 2
**Polarity** arises from differences in **electronegativity**, how strongly an atom attracts shared electrons. Oxygen is 3.44 and hydrogen 2.20 on the Pauling scale, so the electrons in the O-H bonds spend more time near oxygen. The molecule's shape then decides whether the pulls add or cancel ([[molecular-shape]]). In bent water they add. In straight carbon dioxide they cancel, so CO$_2$ is non-polar though its bonds are polar.

**Hydrogen bonds.** The slightly positive hydrogen of one water molecule is drawn to the slightly negative oxygen of another, a strong example of the electric attraction between charges ([[static-charge]], [[intermolecular]]). Each water molecule can make up to four.

**What follows.**

- **High boiling point** for such a small molecule.
- **Ice floats.** In ice, hydrogen bonds hold the molecules in an open hexagonal lattice, so ice is less dense than liquid water.
- **A good solvent** for ions and other polar things, which is why salt dissolves ([[ionic-compounds]]), and a poor one for oils.
- **High heat capacity**, which moderates climate and the temperatures of oceans.
- **Soap** has a polar head that likes water and a long non-polar tail that likes oil, so it holds oil and water together.

Acids and bases act by passing hydrogen ions through water ([[acids-bases]]). Water's odd behaviour shapes weather, oceans and life.

**How to think about it.** Like dissolves like: polar with polar, non-polar with non-polar.

?? Why does oil not mix with water?
- Oil is heavier.
- *Water molecules attract each other strongly and cannot form comparable attractions with non-polar oil.
- Oil has no atoms.
- Water repels everything.
>> Water holds on to itself by hydrogen bonds, which squeezes out molecules that cannot join in.

## 3
**Do the bond pulls add up?** The measured dipole moment of water is 1.85 debye. Each O-H bond has a dipole $\mu_b$ pointing from H to O. The angle between bonds is 104.5°, so the two bond dipoles lie 52.25° either side of the line that splits the molecule in two. Adding them:

$$\mu = 2\mu_b\cos(52.25°) = 2 \times 0.613\,\mu_b \approx 1.23\,\mu_b.$$

Setting $\mu = 1.85$ gives $\mu_b \approx 1.5$ debye. For carbon dioxide, with an angle of 180°, the two dipoles point opposite ways: $\mu = 2\mu_b\cos 90° = 0$. Same sort of bond, no net polarity.

**Why ice floats.** In liquid water, molecules crowd together and make about 3 to 4 hydrogen bonds each, constantly breaking and reforming. In ice, each is locked into four bonds at tetrahedral angles, forming an open lattice with gaps.

| | Density (g/cm$^3$) |
|---|---|
| Liquid water at 0 °C | 0.9998 |
| Ice at 0 °C | 0.917 |
| Liquid water at 4 °C | 1.0000 (maximum) |

Freezing expands water by about $1/0.917 - 1 \approx 9\%$ in volume. That is why a full bottle left in a freezer can split and why pipes burst.

**Check: how much of ice floats?** An iceberg floats with $0.917$ of its volume under water and about 8% above. (For sea ice, the ratio differs slightly because seawater is denser.)

?? Why are the two C=O bond dipoles in carbon dioxide not enough to make the molecule polar?
- Carbon has no electrons.
- *The molecule is straight, so the two equal pulls point opposite ways and cancel.
- Oxygen is not electronegative.
- Because CO$_2$ is a solid.
>> Net polarity depends on the vector sum, which is zero for a symmetric straight molecule.

## 4
**Under the hood (specialist).** Water's dipole moment is 1.85 D in the gas phase and about 2.9 D on average in the liquid, because neighbours polarise each other. Its static dielectric constant is about 78 at 25 °C, which weakens the attraction between ions in water by a factor of nearly 80 and so lets salts dissolve.

**Anomalies.** Among its many unusual properties, listed in the dozens by some catalogues, are: a density maximum at about 4 °C, a heat capacity far above those of similar liquids (4.18 J per gram per kelvin), and a compressibility that has a minimum at about 46 °C. More than a dozen crystalline forms of ice are known at different pressures.

**Hydrophobic effect.** Putting a non-polar molecule in water forces nearby water to organise, which lowers entropy. Water therefore pushes non-polar parts together. This effect, mainly entropic at room temperature, helps fold proteins, form cell membranes and assemble soap micelles.

**Competing accounts of the liquid.** Poole, Sciortino, Essmann and Stanley (1992) proposed from simulations that supercooled water has two liquid forms ending in a second critical point, which could explain many anomalies. This remains debated because the region is hard to reach experimentally, as water freezes first. Other accounts explain the anomalies without it.

**Modelling.** Simple point-charge models (SPC/E, TIP3P, TIP4P) fit parts of water's behaviour but none gets everything right. Quantum treatments need path-integral methods because hydrogen nuclei are light enough to behave quantum mechanically (tunnelling and zero-point motion), which changes bond lengths and isotope effects.

**Where AI meets it.** Neural-network potentials fit to quantum calculations have become a main tool for liquid water, ice and their interface, because they reach near-quantum accuracy at a fraction of the cost (Behler-Parrinello-type networks and Deep Potential, see [[computational-chem]], [[gnn]]). In drug design, models of binding must decide what to do with water molecules in a pocket, which can be displaced or can bridge a ligand to a protein ([[drug-discovery]], [[protein-folding]]). Many structure predictors treat water implicitly, so they can miss its role. The analogy of "water as a medium" has no meaning for AI beyond that.

?? Why does the high dielectric constant of water help salt dissolve?
- It makes water heavier.
- *It cuts the attraction between opposite ions to about 1/80, so the lattice comes apart.
- It makes salt melt.
- It turns ions into atoms.
>> The Coulomb pull between ions in water is a small fraction of what it is in air.

## 5
**The liquid-liquid question.** Whether supercooled water really has two liquid states is unresolved. Experiments in "no man's land", between about −40 and −120 °C, where water freezes in microseconds, are now probing it with very fast cooling and X-ray lasers, and computer simulations with learned potentials are used to test it. A decisive answer has not been reached.

**New ice.** Exotic forms keep turning up: "superionic" ice, which forms at extreme pressure and temperature and in which the hydrogen nuclei flow through a lattice of oxygen. These are relevant to the interiors of Uranus and Neptune.

**Water at the nanoscale.** In tiny channels and next to surfaces, water flows and freezes in ways bulk theory does not predict, relevant for membranes, batteries and biology. The role of water in how proteins move and how enzymes work is still being worked out.

**Meeting AI.** The central difficulty is making a learned potential that is accurate, long-range, quick, and valid across water's many phases. A related one is checking such models against experiment and not only against the quantum method used to train them ([[ai-for-science]]).

**Open.** Whether water has a second critical point. A single model that describes gas, liquid, ice and interfaces. How the hydrophobic effect and hydrogen bonding combine in the crowded interior of a cell.

?? Why is the liquid-liquid transition hard to test in experiments?
- Water cannot be cooled.
- *In the relevant temperature range, supercooled water freezes within microseconds.
- Water has no hydrogen bonds there.
- It occurs only in gases.
>> The region where the effect should show is the region where water crystallises almost at once.

