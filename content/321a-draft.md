@@ qml
say: Quantum machine learning trains a parameterised quantum circuit as a model, which may help on data that is already quantum, but no one has yet shown a clear gain on everyday data.
mixup: Quantum machine learning is not "a faster neural network on a quantum computer". Loading ordinary data into qubits is costly, and several promised speed-ups turned out to be matched by clever classical methods.
real: In 2018 Ewin Tang, then a university student advised by Scott Aaronson, showed that a classical algorithm could solve the recommendation problem that a celebrated 2016 quantum algorithm (Kerenidis and Prakash) was thought to solve exponentially faster. Her method was slower only by a polynomial factor. It was published in 2019 and started a wave of "dequantisation" results, which turned some claimed quantum speed-ups in machine learning into classical ones.

## 1
Imagine a music box with a row of small dials. Turn the dials and the tune changes. You want it to play a tune you like, so you turn a dial a little, listen, and keep the change if the tune got closer. After many small turns, the box plays well.

A **quantum machine learning** model is a music box of this kind. The tune is the answer of a small quantum circuit. The dials are numbers inside the circuit, such as how far to rotate a qubit. A normal computer does the listening: it checks how wrong the answer is and decides which way to turn each dial.

The hope is that a quantum circuit can make patterns that are hard for ordinary computers to make. Whether that hope pays off for the data most of us have is still an open question.

?? In the music box picture, what are the dials?
- The data you feed in.
- *Numbers inside the circuit, such as rotation angles, that training adjusts.
- The qubits themselves.
- The computer that stores the results.
>> The parameters of the circuit are what training turns, just as weights are in a network.

## 2
**Quantum machine learning (QML)** uses a quantum circuit with adjustable parameters as a model, and trains those parameters with a classical computer. It is a special case of a [[hybrid-loop]].

Three parts make up a typical model:

1. **Encode** the data into a quantum state ([[feature-maps]]).
2. **Transform** it with a circuit of [[quantum-gates]] whose angles are the parameters.
3. **Measure** an average value of something ([[expectation-values]]) and treat that as the model's output.

Training is [[learning]] in the usual sense: compare the output with the right answer, compute a loss, and nudge the parameters ([[gradient-descent]]). The gradients come from a trick that works on real hardware ([[parameter-shift]]).

**Where you meet it.** Banks, chemistry groups and research labs run small experiments, mostly on simulators and a few qubits. Nothing in routine production relies on it.

**What it is not.** It is not a way to speed up every neural network, and it does not read your data "all at once". Getting classical data into qubits takes effort, and reading answers out costs repeated runs.

**How to think about it.** A QML model is a function family, like a neural network is. The honest question is always the same: is there data on which this family does something a classical family cannot match at similar cost? The strongest case is **quantum data**, the output of a quantum experiment or simulation ([[quantum-data]]), because a quantum circuit can read it without first translating it into numbers.

?? Which kind of data is the strongest candidate for quantum machine learning?
- Photographs of cats.
- *Data that comes from quantum systems themselves.
- Spreadsheets of sales.
- Text from the web.
>> A quantum circuit can take quantum states as input directly, with no costly translation.

## 3
**A one-parameter model, trained by hand.** One qubit starts in $|0\rangle$. Rotate it about the $y$ axis by angle $\theta$, then measure the average of $Z$ (which is $+1$ for outcome 0 and $-1$ for outcome 1). The model's output is

$$f(\theta) = \cos\theta.$$

Suppose the target output is $-1$ (meaning "always measure 1"). Loss: $L = (f - (-1))^2 = (\cos\theta + 1)^2$.

**The gradient on a device.** You cannot look inside the qubit, but you can run the circuit at shifted angles. For rotation gates, the parameter-shift rule says

$$\frac{\partial f}{\partial \theta} = \tfrac{1}{2}\left[f\!\left(\theta + \tfrac{\pi}{2}\right) - f\!\left(\theta - \tfrac{\pi}{2}\right)\right].$$

Check it: $\tfrac12[\cos(\theta+\tfrac{\pi}{2}) - \cos(\theta-\tfrac{\pi}{2})] = \tfrac12[-\sin\theta - \sin\theta] = -\sin\theta$, the true derivative.

**Training steps** on $f$ itself, with learning rate 0.5 (to push $f$ down towards $-1$), starting at $\theta = 1.0$:

| Step | $\theta$ | $f = \cos\theta$ | gradient $-\sin\theta$ | new $\theta = \theta - 0.5 \times \text{gradient}$ |
|---|---|---|---|---|
| 0 | 1.000 | 0.540 | -0.841 | 1.421 |
| 1 | 1.421 | 0.150 | -0.989 | 1.915 |
| 2 | 1.915 | -0.337 | -0.941 | 2.386 |

The output heads towards $-1$, reached at $\theta = \pi$.

**Cost of gradients.** Each parameter needs two extra circuit runs, and each run needs many shots to average out measurement noise. With 24 parameters, a batch of 100 examples and 1,000 shots per run, one gradient step takes $2 \times 24 \times 100 \times 1000 = 4.8$ million shots. That is slow on real hardware.

?? With the parameter-shift rule, how many circuit evaluations does it take to get the gradient for one parameter (before any averaging over shots or data)?
- One.
- *Two, one at each shifted angle.
- As many as there are qubits.
- None, it is read off directly.
>> The rule needs $f(\theta + \pi/2)$ and $f(\theta - \pi/2)$.

## 4
```python
import pennylane as qml
from pennylane import numpy as np

n = 4
dev = qml.device("default.qubit", wires=n)

@qml.qnode(dev, diff_method="parameter-shift")
def model(x, w):
    qml.AngleEmbedding(x, wires=range(n))                  # encode data
    qml.StronglyEntanglingLayers(w, wires=range(n))        # trainable circuit
    return qml.expval(qml.PauliZ(0))                       # output in [-1, 1]

shape = qml.StronglyEntanglingLayers.shape(n_layers=3, n_wires=n)
w = np.random.normal(0, 0.1, size=shape, requires_grad=True)
opt = qml.AdamOptimizer(0.05)

def cost(w):
    return np.mean([(model(x, w) - y) ** 2 for x, y in zip(X, Y)])

for step in range(100):
    w = opt.step(cost, w)
```

**Tools.** PennyLane, Qiskit Machine Learning, TensorFlow Quantum and Qiskit's primitives. Almost everyone starts on a simulator, since real runs are slow and noisy.

**Design choices and trade-offs.**

- **Encoding** decides what functions the model can express. Schuld, Sweke and Meyer (2021) showed that many such models are Fourier series in the input, with the encoding fixing which frequencies are available.
- **Depth versus noise.** Deeper circuits can express more but accumulate noise ([[decoherence]]) and are harder to train.
- **Kernel view.** A quantum feature map defines a similarity between data points, which you can plug into a classical [[svm]] ([[kernels]]). This avoids training the circuit, but needs a number of circuit runs that grows with the square of the data set.

**Failure modes.**

- **Barren plateaus.** For random deep circuits, gradients shrink exponentially with the number of qubits (McClean and colleagues, 2018), so training stalls. Remedies: shallow circuits, local cost functions, careful initial values.
- **Shot noise.** Gradients estimated from few shots are noisy; use more shots or bigger batches.
- **Unfair baselines.** Always compare against a tuned classical model of similar size, not a weak one.

?? Why do barren plateaus stop training?
- The circuit has no parameters.
- *Gradients become exponentially small as the number of qubits grows, so there is almost no signal to follow.
- The qubits turn into bits.
- The loss becomes negative.
>> With a flat landscape, every parameter change looks like noise.

## 5
**Early promise.** Harrow, Hassidim and Lloyd (2009) gave a quantum algorithm for solving linear systems that fed hopes of exponential speed-ups for machine learning. Havlíček and colleagues (2019) ran a quantum-kernel classifier on a small superconducting chip. These ideas depend on loading data efficiently, which may cost as much as the speed-up saves.

**Deflation of claims.** Tang (2019) showed that the recommendation-system speed-up disappears if a classical algorithm is given matching access to the data, and later work dequantised several other proposals. Huang and colleagues (2021) showed that when classical models are allowed to learn from data, they can match quantum models on many tasks, and proposed ways to spot when a quantum model might still win. Bowles, Ahmed and Schuld (2024) benchmarked a dozen popular quantum models against classical ones on small problems and found the classical models usually better, with the entanglement in the quantum models often adding nothing.

**Where an advantage is plausible.** Liu, Arunachalam and Temme (2021) proved a speed-up for a contrived classification task built on a problem believed hard for classical computers. Huang and colleagues (2022) showed that learning properties of quantum systems from experiments can need exponentially fewer experiments if the learner can store quantum data.

**Trainability.** Cerezo and colleagues (2025) asked whether circuits that avoid barren plateaus might therefore be easy to simulate classically, which would remove their appeal. The question is still contested.

Open: a practical learning task, with real-world data, where a quantum model clearly beats the best classical one.

?? What did Tang's 2019 result show?
- Quantum computers cannot run machine learning.
- *A classical algorithm could match a celebrated quantum recommendation algorithm, up to a polynomial slowdown.
- Quantum recommendation works on all data.
- Barren plateaus do not exist.
>> It was an early "dequantisation": a claimed quantum speed-up that classical methods could reproduce.

@@ quantum-annealing
say: A quantum annealer is a special-purpose machine that starts in a simple quantum state and slowly changes into a problem whose lowest-energy state is the answer.
mixup: Quantum annealing is not simulated annealing run faster, and it is not a general quantum computer. It needs special hardware, solves one family of optimisation problems, and whether it beats the best classical solvers is still disputed.
real: In May 2011 the company D-Wave announced that Lockheed Martin had bought a D-Wave One, a machine with 128 superconducting qubits built to do quantum annealing. It was reported as the first sale of a commercial quantum computer. Scientists argued for years afterwards about whether the machine was really using quantum effects to compute faster.

## 1
Picture a marble rolling over a bumpy landscape of hills and valleys. You want the lowest valley in the whole landscape. A marble that rolls downhill gets stuck in the first valley it finds, even if a deeper one lies just beyond a hill.

Shaking the landscape helps: the marble hops out of shallow valleys. A different trick is to let the marble pass **through** a thin hill instead of climbing over it. Particles in quantum physics can do this, and it is called tunnelling.

A **quantum annealer** is a machine built on that idea. You describe your problem as a landscape, the machine starts in an easy state, slowly morphs the landscape into yours, and the particles settle into a deep valley. You read off the answer.

?? What helps a quantum annealer escape a shallow valley?
- It restarts from the beginning.
- *Quantum tunnelling can carry it through a barrier instead of over it.
- It is told the answer in advance.
- It uses a bigger marble.
>> Tunnelling is the quantum alternative to climbing over the hill.

## 2
**Quantum annealing** solves optimisation problems written as an energy: find the choice of many yes-or-no variables with the lowest total energy.

**The recipe.**

1. Write your problem as an **Ising model**: variables $s_i = \pm 1$, with energy $E(s) = \sum_i h_i s_i + \sum_{i<j} J_{ij} s_i s_j$. The numbers $h$ and $J$ encode your problem. (A close cousin, QUBO, uses 0 and 1.)
2. Load $h$ and $J$ onto the machine's [[qubit|qubits]] and the couplings between them.
3. The machine starts every qubit in an even [[superposition]], then slowly turns on the problem while turning off the starting term.
4. Read the qubits. Repeat hundreds of times; keep the lowest-energy answer.

**Why it connects to what you know.** It is the quantum cousin of [[annealing|simulated annealing]], which finds good answers by shaking a system and cooling it. Simulated annealing runs on any computer. Quantum annealing needs a chip held near absolute zero, where the quantum effects live.

**What it is for.** Scheduling, routing, portfolio selection, sampling hard distributions, and simulating certain magnetic materials. D-Wave sells such machines and cloud access.

**What it is not.** It cannot run [[shor|Shor's algorithm]] or [[grover|Grover's search]]. It is not a universal machine.

**How to think about it.** An annealer is a physical analogue computer for one kind of problem: nature does the search, and your job is to translate your problem into its language, and then check whether it beats a good classical solver.

?? What kinds of problems does a quantum annealer solve?
- Any program a laptop can run.
- *Optimisation problems written as finding the lowest energy of many yes-or-no variables.
- Only encryption-breaking.
- Only image recognition.
>> It is a special-purpose machine for Ising and QUBO problems.

## 3
**A tiny problem by hand.** Three variables $s_1, s_2, s_3 \in \{+1, -1\}$ sit on a triangle. Every pair wants to disagree, so $J = +1$ on each edge and $h = 0$:

$$E = s_1 s_2 + s_2 s_3 + s_1 s_3.$$

List all 8 states:

| $s_1 s_2 s_3$ | Product terms | $E$ |
|---|---|---|
| + + + | 1 + 1 + 1 | 3 |
| - - - | 1 + 1 + 1 | 3 |
| + + - | 1 - 1 - 1 | -1 |
| + - + | -1 - 1 + 1 | -1 |
| - + + | -1 + 1 - 1 | -1 |
| - - + | 1 - 1 - 1 | -1 |
| - + - | -1 - 1 + 1 | -1 |
| + - - | -1 + 1 - 1 | -1 |

Two states have $E = 3$ and six have $E = -1$. The lowest energy is $-1$, shared by six states. Nothing can satisfy all three edges at once (this is called frustration), so some edge always loses. That is exactly the **max-cut** problem on a triangle: split the three points into two groups to cut as many edges as possible. The best cut has two edges, which matches $E = -1$ (one edge "agrees", two "disagree").

**The slow change.** The machine's energy looks like

$$H(t) = A(t)\sum_i \sigma^x_i + B(t)\,E(\sigma^z),$$

where $A$ starts large and falls to near zero, while $B$ grows. Start: the ground state of the first term is the even superposition of all 8 states. End: the ground state of the second term is the answer. If the change is slow enough, the system stays in its lowest state throughout (the adiabatic theorem), and the final reading is a lowest-energy state.

**How slow is slow enough?** The time needed grows as roughly $1/g_{\min}^2$, where $g_{\min}$ is the smallest gap between the lowest and next-lowest energy along the way. Small gaps mean long runs.

?? In the triangle example, how many of the 8 states have the lowest energy?
- 1
- 2
- *6
- 8
>> Six states cut two of the three edges and have energy -1; the two all-equal states have energy 3.

## 4
```python
import dimod
from dwave.system import DWaveSampler, EmbeddingComposite

bqm = dimod.BinaryQuadraticModel(
    {}, {(0, 1): 1, (1, 2): 1, (0, 2): 1}, 0.0, "SPIN")   # the triangle
sampler = EmbeddingComposite(DWaveSampler())
result = sampler.sample(bqm, num_reads=200, annealing_time=20)   # microseconds
print(result.first.sample, result.first.energy)
```

**Practical points.**

- **Embedding.** The chip's qubits connect only to a few neighbours (in D-Wave's Pegasus design, up to 15 each, on a chip of over 5,000 qubits). A variable that needs more connections is represented by a **chain** of physical qubits tied together. Chains cost qubits and can break.
- **Parameters that matter.** Annealing time (default tens of microseconds), chain strength, number of reads, and the scale of the $h$ and $J$ values, which must fit the hardware's range and precision.
- **Hybrid solvers.** For real business problems, vendors split the work: a classical solver decomposes the problem and uses the annealer on pieces.
- **Debug habit.** Run the same problem on a classical solver (simulated annealing, or an exact solver such as an integer-programming package) and compare energies. Check how often chains break.

**Failure modes.** Noise and thermal effects kick the system out of its lowest state; the answers are often good but not always optimal. Some problems have tiny gaps that make annealing no better than random search.

?? Why is an Ising problem with many connections hard to put on a real annealer?
- Qubits cannot be set to ±1.
- *Each qubit connects to only a few others, so a well-connected variable must be built from a chain of qubits.
- The machine cannot read energy.
- Chains make the answer exact.
>> Limited connectivity forces embedding, which uses up qubits and adds failure points.

## 5
**Origins.** Kadowaki and Nishimori (1998) proposed using quantum fluctuations, instead of thermal ones, to search for low-energy states. Farhi and colleagues (2001) framed the idea as adiabatic quantum computation. Aharonov and colleagues (2007) proved that adiabatic computation with the right ingredients is as powerful as the standard circuit model, though real annealers lack those ingredients.

**Do they work?** Johnson and colleagues (2011) demonstrated quantum annealing on a chip of manufactured superconducting spins. Boixo and colleagues (2014) found signs of quantum behaviour at more than 100 qubits. But Rønnow and colleagues (2014) found no speed-up over well-tuned classical solvers on random problems. Denchev and colleagues (2016) reported a very large speed-up on a specially built problem against simulated annealing, which Mandrà and colleagues (2016) then showed could be matched by a cleverer classical heuristic.

**Simulation, not just optimisation.** King and colleagues (2025) reported that an annealer simulated the dynamics of a magnetic material faster than classical methods could manage. Other groups quickly showed that tensor-network methods could reproduce parts of the work, and the debate continues.

**Open questions.** Does noise at the temperatures used destroy any benefit? Can an annealer with the extra ingredients proved necessary (more complex couplings) be built? Which real problems have the right structure? Review: Albash and Lidar (2018).

?? What did Rønnow and colleagues (2014) find about D-Wave's machine?
- It was always faster than classical solvers.
- *No clear speed-up over well-tuned classical solvers on the random problems they tested.
- It could not run at all.
- It solved only one problem.
>> Careful benchmarking against the best classical methods, not simple ones, is what the field needs.

@@ quantum-simulation
say: A quantum computer can model molecules and materials directly, because it is itself made of quantum parts, whereas a classical computer needs memory that doubles with every extra particle.
mixup: Quantum simulation is not an ordinary simulation running faster. A classical computer can simulate small quantum systems well; the point is the exponential cost for larger, strongly entangled ones, where a quantum computer should grow only gently.
real: In 1981, at a conference on the physics of computation held at MIT, Richard Feynman argued that simulating quantum physics on an ordinary computer seems to need exponentially many resources, and suggested building computers out of quantum parts instead. A written version appeared in 1982 as "Simulating physics with computers". This is widely seen as one of the founding ideas of quantum computing.

## 1
Suppose you want to track a coin toss. One coin has two outcomes: heads or tails. Two coins have four. Ten coins have 1,024. By the time you reach fifty coins, the list of outcomes runs to about a million billion.

A molecule is like that, but worse. Its electrons are linked together: what one does depends on all the others. To describe the molecule on an ordinary computer, you have to keep a number for every possible combination. Each extra electron doubles the list.

Nature does this without effort. A **quantum simulation** uses a machine built from quantum parts, qubits, so it can copy the molecule's behaviour without writing out the giant list. That is why the first people to dream of quantum computers wanted them for chemistry and materials.

?? Why does a classical computer struggle to describe a molecule's electrons?
- Electrons are too small to see.
- *The number of combinations to track doubles with every extra particle.
- Molecules never stay still.
- Computers cannot do chemistry at all.
>> Linked quantum particles need one number per combination, which grows exponentially.

## 2
**Quantum simulation** means using a controllable quantum system, such as a [[quantum-circuits|circuit]] of [[qubit|qubits]], to reproduce the behaviour of another quantum system: a molecule, a magnet, a superconductor.

**Why classical computers struggle.** A state of $n$ linked two-level particles needs $2^n$ numbers to write down exactly. The reason is [[entanglement]]: you cannot describe the parts separately. This is exponential growth ([[exp-log]]), so every extra particle doubles the memory.

**What a quantum computer does differently.** $n$ qubits hold the state with $n$ physical parts, and gates change it in time. Cost grows roughly with the size of the system and the time simulated, not exponentially.

**What it is used for.**

- **Chemistry**: energies of molecules and the shapes of reactions, for drugs, batteries and fertiliser catalysts.
- **Materials**: magnets, superconductors, new battery materials.
- **Physics**: how particles behave in extreme conditions.

**Where it meets AI.** Classical shortcuts exist, and many now use machine learning: neural networks learn approximate quantum states and energy formulas. [[vqe|Variational methods]] split the work between quantum and classical computers. Simulation also gives AI its best-matched source of data: [[quantum-data]].

**How to think about it.** Quantum simulation is the use case the field was born for, and the one with the clearest argument for a real advantage. [[shor|Shor's algorithm]] gets the headlines, but an accurate energy for a hard molecule may be worth more.

?? What makes simulating a molecule exactly so costly on a classical computer?
- The molecules are heavy.
- *Entanglement means the full state needs about $2^n$ numbers for $n$ particles.
- Chemistry is not mathematical.
- Not enough people work on it.
>> Entangled systems cannot be split into independent parts, so the description grows exponentially.

## 3
**How fast does the memory grow?** Store each of the $2^n$ amplitudes as a complex number of 16 bytes.

| Particles $n$ | Numbers $2^n$ | Memory (16 bytes each) |
|---|---|---|
| 10 | 1,024 | 16 KB |
| 30 | about 1.07 billion | about 17 GB |
| 40 | about $1.1 \times 10^{12}$ | about 17.6 TB |
| 50 | about $1.13 \times 10^{15}$ | about 18 PB |

Going from 30 to 50 particles multiplies memory by $2^{20}$, about a million. Adding just 10 more takes a laptop's job to a supercomputer's, and 10 more again beyond any machine.

**Mapping a molecule onto qubits.** Take the hydrogen molecule, H$_2$: two electrons. In a minimal description, each electron can sit in one of two spatial orbitals, each with spin up or down, giving 4 **spin-orbitals**. One qubit per spin-orbital ($|1\rangle$ means occupied) gives 4 qubits and 16 basis states. Using symmetries, this reduces to 2 qubits. A real molecule such as caffeine needs far more spin-orbitals, in the hundreds once you include realistic detail.

**Running time forward.** The state changes by $e^{-iHt}$ where $H$ is the system's energy operator, a sum of simple pieces $H = A + B$. Trotter's trick splits it into small steps:

$$e^{-i(A+B)t} \approx \left(e^{-iAt/n}\, e^{-iBt/n}\right)^{n}.$$

The error shrinks as the number of steps $n$ grows: for the simplest version, doubling $n$ halves the error. More steps mean deeper circuits and more noise, so there is a trade-off.

?? You add 10 more particles to a simulation. By what factor does the exact classical memory grow?
- 10
- 100
- *1,024
- 1,000,000
>> Each extra particle doubles memory, so 10 more particles multiply it by $2^{10} = 1{,}024$.

## 4
**Two ways to use a quantum computer for chemistry.**

| Method | Idea | Circuit depth | Fits today's chips? |
|---|---|---|---|
| Variational (VQE) | Prepare a trial state, measure energy, adjust by classical optimiser | Short | Yes, but limited accuracy and hard training ([[vqe]]) |
| Phase estimation | Run the time evolution and read the energy from the phase | Very long | Needs error correction ([[qec]]) |

```python
# Sketch of VQE for H2 in Qiskit-style pseudocode
H = qubit_hamiltonian(molecule="H2", basis="sto-3g")   # sum of Pauli terms, from a chemistry package
ansatz = TwoLocal(2, "ry", "cz", reps=1)               # trial circuit with parameters
def energy(theta):
    return estimator.run(ansatz.assign_parameters(theta), H).result().values[0]
theta = minimize(energy, x0=rng.normal(size=ansatz.num_parameters)).x
```

**Tools.** PySCF and OpenFermion turn molecules into qubit operators. Qiskit, PennyLane and Cirq run the circuits.

**Resource estimates.** Reiher and colleagues (2017) estimated the cost of finding the energies of FeMoco, the active site of the nitrogen-fixing enzyme nitrogenase, on an error-corrected machine. The count of gate operations was enormous, and later work (such as Lee and colleagues, 2021) cut it down substantially with smarter algorithms. The target is accuracy beyond what classical methods can reach: chemical accuracy, about 1.6 millihartree (about 1 kcal/mol).

**Failure modes.** The energy is a sum of many measured terms, each with shot noise; noise biases the answer ([[error-mitigation]]); and the trial circuit may not contain the true state.

**Check against classical.** Always compare with the best classical method (coupled cluster, density-matrix renormalisation group, quantum Monte Carlo) on the same molecule ([[monte-carlo]]).

?? Why are phase-estimation methods not used on today's chips?
- They need no gates.
- *They need very long, deep circuits, which noisy qubits cannot run without error correction.
- They only work on bits.
- They are too inaccurate.
>> Deep circuits accumulate noise, so they wait for error-corrected machines.

## 5
**Roots.** Feynman (1982) posed the problem; Lloyd (1996) proved that a quantum computer with local interactions can simulate any local quantum system efficiently. Aspuru-Guzik and colleagues (2005) showed how to compute molecular energies this way. Peruzzo and colleagues (2014) ran the first variational eigensolver, on a photonic chip. Google Quantum AI (Arute and colleagues, 2020) simulated a chain of hydrogen atoms on 12 qubits, the largest chemistry calculation on a quantum computer at the time.

**The "utility" argument.** Kim and colleagues (2023) at IBM ran a magnetic-material simulation on a 127-qubit chip, beyond what exact classical methods could check. Within weeks, groups including Tindall and colleagues (2024) reproduced it with tensor-network methods on classical computers. This shows both the promise and the moving target: classical methods keep improving.

**AI as competitor and partner.** Carleo and Troyer (2017) used a neural network to represent quantum states of many particles. Pfau and colleagues (2020) built FermiNet, a network that gives accurate energies for small molecules. Kirkpatrick and colleagues (2021) trained a neural network to improve density functionals. Each narrows the gap a quantum computer must fill ([[protein-folding]] shows the same story in biology).

**Open questions.**

- Is there a chemical problem, of real industrial use, that no classical method can ever handle?
- How many error-corrected qubits will it take?
- Will AI methods leave the quantum advantage only for the hardest systems?

?? What did the IBM 2023 "utility" experiment show, and what followed?
- A quantum computer solved a problem no one could ever check.
- *A 127-qubit chip simulated a magnet beyond exact classical checks, and classical tensor-network methods then reproduced the result.
- It proved quantum computers beat all classical computers.
- It broke encryption.
>> Classical methods improved to match, which is why claims of advantage need continual testing.

@@ qubit-hardware
say: Qubits are built from superconducting circuits, trapped ions, neutral atoms or particles of light, and each kind trades speed, quality and the ability to scale in a different way.
mixup: There is no single "quantum chip". The same circuit idea runs on very different physical machines, and a bigger qubit count does not mean a better computer: quality, connectivity and speed matter as much as number.
real: In October 2025 the Nobel Prize in Physics went to John Clarke, Michel Devoret and John Martinis for experiments in the mid-1980s showing that a whole electrical circuit, made of superconducting parts, can behave as one quantum object, tunnelling and holding discrete energy levels. That work is the root of superconducting qubits, the kind used by Google and IBM. The 2012 Nobel Prize in Physics went to Serge Haroche and David Wineland for methods of controlling single quantum systems, and Wineland's trapped-ion work underlies another leading qubit type.

## 1
A qubit is an idea: a thing with two states that can also be in a blend of both. To make one, you need a real object that has two states you can control and read. Nature offers several.

You could use a tiny electrical loop, cooled until it has almost no resistance, where current can flow two ways. You could use a single charged atom held in mid-air by electric fields, where the atom's energy has two levels. You could use a neutral atom held in a beam of laser light, like a pinch of dust in a tweezer. Or you could use a single particle of light, a photon, whose path or polarisation is the two states.

Each is a different way of building the same idea, and each has its own strengths. A **qubit's hardware** is simply which of these objects you chose, and how you control it.

?? Why are there several different ways to build a qubit?
- Because qubits are not real.
- *Many physical objects have two controllable states, and each trades speed, accuracy and size differently.
- Because only one of them works.
- Because the companies cannot agree on a name.
>> The idea of a qubit can be realised in several physical systems, none a clear winner yet.

## 2
A **physical qubit** is a real device that can be prepared in either of two states, put into [[superposition]], linked to other qubits ([[entanglement]]), and measured. Four families compete.

| Family | What the qubit is | Held at | Strengths | Weaknesses |
|---|---|---|---|---|
| Superconducting | A tiny circuit on a chip (a "transmon") | About 10 to 20 millikelvin | Very fast gates; built with chip-factory methods | Short lifetime; fixed neighbours only |
| Trapped ion | A single charged atom in an electric trap | Room temperature chamber, ultra-high vacuum, lasers | Very high accuracy; any qubit can talk to any other | Slow gates; hard to scale up |
| Neutral atom | An uncharged atom held by laser tweezers | Ultra-cold, in vacuum | Hundreds to thousands of identical qubits; flexible layout | Slower repetition; atoms can be lost |
| Photonic | A particle of light | Often room temperature, with cooled detectors | Travels long distances; no cooling for the qubit itself | Photons get lost; hard to make them interact |

**Why it matters.** Which hardware wins decides who can reach useful machines first, and how large and costly they are.

**Link to the chip industry.** Superconducting qubits are made on silicon or sapphire wafers with the same kind of lithography and metal-deposition tools as [[transistors]], though the materials differ and the chip must sit in a dilution refrigerator.

**What it is not.** A qubit count alone tells you little. A machine with 1,000 poor qubits can do less than one with 100 good ones.

**How to think about it.** Think of each hardware family as an answer to the same trade-off: the qubit must be isolated enough to last, yet connected enough to compute. Isolation is fought against by [[decoherence]]; connection is what [[quantum-circuits]] need. Every design balances them differently.

?? Why is a bigger qubit count not always a better machine?
- Qubit counts are always made up.
- *Error rates, connectivity and speed decide how much useful work the qubits can do.
- More qubits always means slower gates.
- Large machines cannot be cooled.
>> A few good qubits can beat many noisy ones.

## 3
**Gate budget by hand.** How many two-qubit gates can you run before the qubits' memory fades? A rough budget is coherence time divided by gate time. The figures below are rounded orders of magnitude, enough for comparison; real devices vary.

| Family | Two-qubit gate time | Coherence time | Gates in one coherence time | Typical two-qubit error |
|---|---|---|---|---|
| Superconducting | 100 ns | 100 µs | $100\,\mu s / 100\,ns = 1{,}000$ | about 0.1% to 1% |
| Trapped ion | 100 µs | 1 s or more | $1\,s / 100\,\mu s = 10{,}000$ | about 0.1% or better |
| Neutral atom | 0.5 µs | about 1 s | about 2,000,000 | about 0.5% |

The raw count of gates in a coherence time is not the real limit: errors in the gates themselves arrive much sooner. With a 0.5% error per gate, how deep a circuit can you run before it is more likely wrong than right? The chance of no error after $g$ gates is $0.995^g$. Setting this to 0.5: $g = \ln 0.5 / \ln 0.995 \approx 138$ gates.

**Speed counts too.** An experiment needs thousands of repeated runs. Superconducting circuits repeat in about a microsecond or so; ion and atom machines are much slower per run. A trapped-ion run with 100 µs gates and 100 gates takes about 10 ms; 10,000 repeats take 100 s. A superconducting run of 100 gates at 100 ns each is 10 µs, so 10,000 repeats take about a tenth of a second plus overhead.

**Connectivity.** On a superconducting chip, each qubit touches about 2 to 4 neighbours, so far-apart qubits need swap gates, which add error. Trapped ions in one trap can couple all pairs directly. Neutral atoms can be moved around in space between gates.

?? On the rough figures above, what is the main reason a trapped-ion machine may take longer to run an experiment than a superconducting one, even with fewer errors?
- It has more qubits.
- *Its gates take far longer, so each run lasts longer and thousands of repeats add up.
- It cannot make gates.
- It must be cooled to zero.
>> A slower gate multiplies across many gates and many repeated runs.

## 4
```python
# Rough "how deep can I go" estimate from an error budget (illustrative numbers)
import math
def usable_depth(err_2q, n_pairs_per_layer, target_success=0.5):
    layer_ok = (1 - err_2q) ** n_pairs_per_layer       # chance a whole layer has no error
    return math.log(target_success) / math.log(layer_ok)

print(usable_depth(0.005, 50))    # 100 qubits, 50 gates per layer: only a few layers
print(usable_depth(0.0005, 50))   # ten times better: roughly ten times deeper
```

**What each family looks like in the lab.**

- **Superconducting** (Google, IBM, Rigetti and others): aluminium or niobium circuits with Josephson junctions, controlled with microwave pulses, read out with resonators. Cooled in a dilution refrigerator. Koch and colleagues (2007) introduced the transmon, which made qubits far less sensitive to charge noise. Google's 2019 Sycamore chip had 53 working qubits.
- **Trapped ions** (Quantinuum, IonQ): ytterbium or barium ions in a chain, gates by lasers. Cirac and Zoller (1995) proposed the method of coupling ions through their shared motion.
- **Neutral atoms** (QuEra, Atom Computing, Pasqal): rubidium, caesium or ytterbium atoms in optical tweezers, gates by exciting atoms to a high "Rydberg" state so they interact.
- **Photonic** (PsiQuantum, Xanadu): photons in waveguides, with measurement doing much of the work. Knill, Laflamme and Milburn (2001) showed that linear optics plus measurement could in principle do universal computation.

**Debugging habits.** Measure each qubit's lifetime ($T_1$, $T_2$), gate fidelity by randomised benchmarking ([[quantum-benchmarks]]), crosstalk between neighbours, and readout error. Recalibrate often: qubit frequencies drift, and AI helps with this ([[ai-for-quantum]]). Compilers must respect the chip's layout ([[transpiling]]).

?? Why does limited connectivity on a superconducting chip hurt a circuit?
- Qubits stop being qubits.
- *Qubits that are far apart need extra swap gates to interact, adding more error.
- Photons escape.
- The chip becomes warmer.
>> Each swap is several more noisy gates.

## 5
**Where things stand.** Superconducting machines lead on speed and fabrication. Trapped ions lead on gate accuracy. Neutral atoms are growing fast: Bluvstein and colleagues (2023) built a processor of reconfigurable atom arrays with 48 logical qubits, and Evered and colleagues (2023) reported parallel two-qubit gates with 99.5% fidelity on many atoms at once. In photonics, Madsen and colleagues (2022) ran a 216-mode squeezed-light sampling experiment (Xanadu's Borealis). Other approaches under study include silicon spin qubits, which could reuse the chip industry's methods, and topological qubits, which would be protected by their physics; Microsoft's 2025 claim of a topological qubit drew strong scepticism from other physicists.

**Scaling problems.** Superconducting machines need ever more wiring into the fridge; ion traps need many laser beams; atom arrays need fast reloading; photonics needs very low loss. Linking modules, with photons carrying quantum states between chips, is an active direction.

**What is unknown.**

- Which platform reaches millions of good qubits first, or whether the answer is a mixture.
- Whether materials work (cleaner surfaces, new metals such as tantalum) can lift lifetimes much further.
- How much of the control and error handling can be done by cold electronics near the chip, or by AI.

?? What did the 2025 Nobel Prize in Physics recognise?
- The first working quantum computer.
- *Showing that a whole superconducting electrical circuit can behave as a single quantum object, the root of superconducting qubits.
- Inventing the transistor.
- Discovering the photon.
>> Clarke, Devoret and Martinis's 1980s experiments showed quantum behaviour at the scale of a circuit.

@@ decoherence
say: A qubit's state leaks away through even tiny contact with its surroundings, so quantum information fades, often within a fraction of a second.
mixup: Decoherence is not the qubit "breaking" or a measurement by a person. It is the surroundings quietly learning something about the qubit, which smears out the delicate blend that makes quantum computing work. Measuring on purpose is a different, intended event.
real: In 1999 Yasunobu Nakamura, Yuri Pashkin and Jaw-Shen Tsai at NEC in Japan showed that a small superconducting circuit could be put into a blend of two charge states and made to oscillate between them, the first coherent control of a superconducting qubit. The blend lasted only a few nanoseconds. Within about twenty-five years, careful design stretched the lifetime of superconducting qubits many thousands of times over, into the tens to hundreds of microseconds.

## 1
Spin a coin on a table. While it spins, it is neither heads nor tails: it is a blur of both. This is a bit like a qubit in superposition.

Now consider what ends the spin. A tiny wobble, a breath of air, a vibration in the table, and the coin slows, tilts and falls. Once it has fallen, the blur is gone and you have heads or tails. The coin did not decide; the world nudged it.

**Decoherence** is the same story for qubits. A qubit's delicate blend of 0 and 1 is a spinning coin. A stray photon, a vibration, a wandering electric field, or a magnetic jiggle nudges it. The blend collapses into an ordinary 0 or 1, and the extra information it carried is lost. The tiniest contact is enough, so engineers cool qubits to near absolute zero and shield them from every outside disturbance.

?? What does decoherence do to a qubit?
- Makes it run faster.
- *Lets its blend of 0 and 1 leak into the surroundings, leaving an ordinary bit.
- Turns it into a different kind of qubit.
- Copies it.
>> The surroundings pick up information about the qubit, ending the delicate blend.

## 2
**Decoherence** is the loss of a quantum system's [[superposition]] and [[entanglement]] through interaction with its environment. It is the main reason quantum computers are hard to build.

**Two clocks measure it.**

- **$T_1$ (relaxation time)**: how long before a qubit in the excited state $|1\rangle$ falls to $|0\rangle$ by losing energy.
- **$T_2$ (dephasing time)**: how long a superposition keeps its exact timing, the relative phase between the 0 and 1 parts. $T_2$ can never be more than twice $T_1$.

**Where noise comes from.**

- Heat and stray electromagnetic fields.
- Microscopic defects in the materials, tiny two-level flaws that absorb energy.
- Imperfect control pulses, and crosstalk between neighbouring qubits.
- Cosmic rays and radioactivity, which can hit a chip and disturb many qubits at once.

**Why it matters.** Quantum information cannot be copied, so you cannot back it up. Everything you want to compute must finish within roughly the lifetime of the qubits, and each gate adds its own small errors on top. This is why runs today are short and results noisy.

**What decoherence is not.** It is not the same as a measurement you choose to make, though both turn quantum into ordinary information. It is also not a bug that better engineering can remove completely: it can only be pushed down, and then handled by [[qec]] and [[error-mitigation]].

**How to think about it.** Decoherence is the clock that every quantum computation races against. How quickly it runs depends on how the qubits are built ([[qubit-hardware]]), and the whole programme of error correction exists to win the race anyway.

?? Which statement about $T_1$ and $T_2$ is correct?
- $T_2$ is always longer than $T_1$.
- *$T_1$ is how long before a qubit loses its energy; $T_2$ is how long a superposition keeps its timing, and $T_2$ is at most twice $T_1$.
- They are the same thing.
- They measure how fast a gate runs.
>> Energy loss and loss of phase are two different decay clocks.

## 3
**The decay curve.** Both processes are roughly exponential ([[exp-log]]). Start a qubit in $|1\rangle$. The chance it is still $|1\rangle$ after time $t$ is

$$P(t) = e^{-t/T_1}.$$

For $T_1 = 100\ \mu\text{s}$:

| Time | $t/T_1$ | Chance still excited |
|---|---|---|
| 1 µs | 0.01 | $e^{-0.01} = 0.990$ |
| 10 µs | 0.1 | $e^{-0.1} = 0.905$ |
| 100 µs | 1 | $e^{-1} = 0.368$ |
| 300 µs | 3 | $e^{-3} = 0.050$ |

**Combining the two sources of loss.** Dephasing has its own pure part with time $T_\phi$:

$$\frac{1}{T_2} = \frac{1}{2T_1} + \frac{1}{T_\phi}.$$

With $T_1 = 100\ \mu\text{s}$ and $T_\phi = 200\ \mu\text{s}$: $1/T_2 = 1/200 + 1/200 = 1/100$, so $T_2 = 100\ \mu\text{s}$.

**What the superposition keeps.** For a qubit in an even blend, the strength of the interference between its two parts falls as $e^{-t/T_2}$. After one $T_2$, only 37% of the contrast is left.

**Cost of a circuit.** Suppose each layer of two-qubit gates takes 300 ns, and there are 100 layers. Total time: 30 µs. Coherence left: $e^{-30/100} = 0.74$. A quarter of the contrast is already gone, before counting any gate errors. That is why a deep circuit on noisy hardware gives results that look like random noise.

?? A qubit has $T_2 = 100\ \mu s$. About how much of its superposition contrast remains after 30 µs idle?
- 3%
- 30%
- *About 74%
- 100%
>> $e^{-30/100} \approx 0.74$.

## 4
```python
import numpy as np
from scipy.optimize import curve_fit

# T1 experiment: prepare |1>, wait, measure; fit an exponential
delays = np.array([0, 20, 50, 100, 200, 400]) * 1e-6      # seconds
p_excited = np.array([0.97, 0.80, 0.62, 0.38, 0.14, 0.02])   # measured, example data
f = lambda t, A, T1, B: A * np.exp(-t / T1) + B
(A, T1, B), _ = curve_fit(f, delays, p_excited, p0=[1, 100e-6, 0])
print(f"T1 = {T1*1e6:.0f} us")
```

```python
# Put realistic decay into a simulation (Qiskit Aer)
from qiskit_aer.noise import NoiseModel, thermal_relaxation_error
err = thermal_relaxation_error(t1=100e-6, t2=80e-6, time=300e-9)   # 300 ns gate
noise = NoiseModel(); noise.add_all_qubit_quantum_error(err.tensor(err), ["cx"])
```

**Measuring and fighting it.**

| Tool | What it does |
|---|---|
| $T_1$ experiment | Decay of the excited state |
| Ramsey experiment | Measures $T_2^*$, including slow drifts |
| Hahn echo | Flips the qubit halfway to cancel slow noise, giving a longer $T_2$ |
| Dynamical decoupling | A train of echo pulses that cancels slow noise during idle periods |
| Better materials | Cleaner surfaces; tantalum or other metals; fewer defects |
| Shielding and cooling | Infrared shielding, magnetic shielding, filters on every wire |

**Failure modes.** $T_1$ drifts over hours (a defect in a qubit's material can move into resonance); noise can be correlated between qubits; leakage lifts a qubit out of the 0 and 1 states altogether; and a coherence time on its own does not tell you the gate error. Always track the full set of numbers, and re-measure often.

?? What does a Hahn echo do?
- Doubles the number of qubits.
- *Flips the qubit halfway through the wait, so slow, steady noise cancels itself out.
- Turns off the cooling.
- Measures the qubit twice.
>> Slow noise that pushes the state one way in the first half pushes it back in the second half.

## 5
**Theory.** Zeh (1970) and Zurek (1991, a widely read review) explained how interaction with an environment makes quantum behaviour disappear from everyday objects. For computing, the question became whether decoherence can be beaten. Aharonov and Ben-Or (1997) and Knill, Laflamme and Zurek (1998) proved the **threshold theorem**: if each gate's error is below a threshold, arbitrarily long computations are possible, with a cost that grows only modestly ([[qec]]). Preskill (2018) named today's era "NISQ", noisy intermediate-scale quantum, where devices are too noisy for error correction but too big to simulate easily.

**Materials and engineering.** Place and colleagues (2021) built transmon qubits from tantalum, with lifetimes beyond 0.3 milliseconds, by reducing surface defects. Later work on tantalum on high-purity silicon pushed lifetimes towards a millisecond. McEwen and colleagues (2021) at Google showed that cosmic rays can strike a chip and cause bursts of errors across many qubits at once, which standard error correction handles badly. The same team has also worked on shielding and on chips built to resist such bursts.

**Correlated and non-Markovian noise.** Standard theory assumes errors are independent and forgetful. Real noise has memory and spreads across neighbours, and theory for such noise is less complete.

**Open questions.**

- How far can coherence times be raised with materials alone?
- How should error correction handle bursts and drifts?
- Can machine learning track and predict drift in real time ([[ai-for-quantum]])?

?? What does the threshold theorem say?
- Errors can never be reduced.
- *If gate errors are below a threshold, arbitrarily long quantum computations become possible with error correction.
- Qubits last forever below a certain temperature.
- Decoherence helps computation.
>> Below the threshold, adding correction layers makes the computation more reliable, not less.

@@ qec
say: Quantum error correction spreads one qubit's information across many physical qubits, so that errors can be detected and fixed without ever reading the answer.
mixup: Error correction is not copying a qubit three times and voting. Quantum states cannot be copied, and looking at them destroys them. Instead, you measure only the pattern of disagreement between qubits, which reveals the error but not the data.
real: In December 2024 Google Quantum AI reported results from its Willow chip, with 105 qubits, in which a block of qubits encoded as a single "logical" qubit made fewer errors as the block was made larger: stepping the code's size up from distance 3 to 5 to 7, the logical error rate roughly halved at each step. This was the first clear demonstration that adding more qubits to the code can make a quantum memory better rather than worse, a result theorists had predicted since the 1990s.

## 1
Suppose you must send a secret message through a noisy telephone line. A good trick is to repeat it three times. If one copy arrives garbled, the other two still agree, and the majority tells you what was said.

For quantum bits, this simple trick breaks in two ways. First, you cannot copy a qubit's state: nature forbids it. Second, you cannot peek to check, since looking at a qubit destroys the delicate blend that holds your information.

So quantum error correction does something cleverer. It spreads the qubit's information across several qubits in a shared pattern. Then it asks only questions such as "are these two qubits the same or different?", never "what are they?". An unexpected answer says where an error happened, and it can be reversed, while the actual information stays hidden and safe.

?? Why can't you protect a qubit by copying it three times?
- Copies are too expensive.
- *The laws of quantum physics forbid copying an unknown state, and looking at it would destroy it.
- Qubits do not carry information.
- Voting does not work.
>> Quantum error correction instead spreads information into a joint pattern and checks only the pattern.

## 2
**Quantum error correction (QEC)** encodes one **logical qubit** into many **physical qubits**, using [[entanglement]], then repeatedly measures **syndromes**, joint checks that reveal errors without revealing the stored information.

**Ideas it builds on.**

- **Classical codes** protect [[bits]] by repetition and parity. QEC borrows the idea of checking parities.
- **Syndrome measurement** asks "do these two qubits agree?", which tells you about errors but not about the data.
- **Two kinds of error.** A qubit can suffer a bit flip ($X$), a phase flip ($Z$), or both. A quantum code must catch both.
- **Decoding.** A classical computer reads the syndrome pattern and guesses which error most likely happened, then the fix is applied (or tracked in software).

**The big promise.** If the physical error rate is below a **threshold**, adding more qubits makes the logical qubit better and better, exponentially. Above the threshold, adding qubits only adds more errors. The most popular code is the **surface code**: qubits on a grid, with checks between neighbours. Its threshold is around 1%.

**Why it matters.** Useful algorithms such as [[shor|Shor's]] need billions of operations. Noise on today's chips is about 0.1% to 1% per gate. The gap is closed only by error correction. Each logical qubit costs hundreds to thousands of physical ones ([[logical-qubits]]).

**How to think about it.** QEC trades quantity for quality. It is the way to win the race against [[decoherence]]: errors keep arriving, but they are found and fixed faster than they build up.

?? What does a syndrome measurement reveal?
- The stored data.
- *Whether and where an error occurred, without revealing the data.
- How many qubits there are.
- The temperature.
>> It compares qubits jointly, so the encoded information stays hidden.

## 3
**The three-qubit bit-flip code, by hand.** Encode $\alpha|0\rangle + \beta|1\rangle$ as $\alpha|000\rangle + \beta|111\rangle$, using entangling gates (not copying; the three qubits share one state). Suppose at most one bit flip can happen. Two parity checks, $Z_1Z_2$ and $Z_2Z_3$, ask "do qubits 1 and 2 agree?" and "do 2 and 3 agree?":

| Error | Check 1 (1 vs 2) | Check 2 (2 vs 3) | Fix |
|---|---|---|---|
| none | agree (0) | agree (0) | nothing |
| flip on qubit 1 | differ (1) | agree (0) | flip qubit 1 |
| flip on qubit 2 | differ (1) | differ (1) | flip qubit 2 |
| flip on qubit 3 | agree (0) | differ (1) | flip qubit 3 |

Each check only compares qubits; neither reveals $\alpha$ or $\beta$.

**How much does it help?** If each qubit flips independently with probability $p$, the code fails when two or three qubits flip:

$$p_L = 3p^2(1-p) + p^3 = 3p^2 - 2p^3.$$

For $p = 0.01$: $p_L = 3(0.0001) - 2(0.000001) = 0.000298$, about 0.03%, a thirty-fold improvement. For $p = 0.5$ the code makes things no better. The code helps only when $p$ is small, which is the threshold idea in miniature.

**Phase flips.** This code does not stop phase flips. Shor (1995) combined two such codes into a nine-qubit code that corrects any single-qubit error, bit flip, phase flip or both.

**The surface code in numbers.** Distance $d$ means up to $(d-1)/2$ errors are corrected. It uses $d^2$ data qubits and $d^2 - 1$ check qubits, so $2d^2 - 1$ in all: 17 for $d = 3$, 49 for $d = 5$, 97 for $d = 7$. A rule of thumb for logical error per round is

$$p_L \approx 0.1 \left(\frac{p}{p_{\text{th}}}\right)^{(d+1)/2}.$$

With $p/p_{\text{th}} = 0.1$: $d=3$ gives $10^{-3}$, $d=5$ gives $10^{-4}$, $d=7$ gives $10^{-5}$. Each step up in size divides errors by 10.

?? In the bit-flip code, if $p = 0.01$, about what is the logical error rate?
- 1%
- 0.1%
- *About 0.03%
- 0%
>> $3p^2 - 2p^3 = 0.000298$.

## 4
```python
import stim, pymatching, numpy as np

circuit = stim.Circuit.generated(
    "surface_code:rotated_memory_z", distance=5, rounds=5,
    after_clifford_depolarization=0.005)            # 0.5% noise after each gate
det, obs = circuit.compile_detector_sampler().sample(
    shots=100_000, separate_observables=True)
dem = circuit.detector_error_model(decompose_errors=True)
matcher = pymatching.Matching.from_detector_error_model(dem)
pred = matcher.decode_batch(det)
print("logical error rate per shot:", np.mean(np.any(pred != obs, axis=1)))
```

Change `distance` and `after_clifford_depolarization` to watch the threshold: below about 0.5% to 1% larger distance helps; above it, larger distance hurts.

**Components of a real system.**

- **Codes.** Surface code (grid, neighbour checks only, simple); colour codes; and quantum low-density parity-check (qLDPC) codes, which need fewer qubits but longer-range connections. Bravyi and colleagues (2024, IBM) described a "bivariate bicycle" code storing 12 logical qubits in 288 physical qubits, about ten times fewer than the surface code for similar protection.
- **Decoders.** Minimum-weight perfect matching (PyMatching) is the standard. It must keep up in real time: a superconducting chip repeats a check round about once per microsecond. Faster alternatives include union-find. Neural-network decoders are an active area ([[ai-for-quantum]]).
- **Logical operations.** Storing is not enough. Gates on logical qubits use tricks such as lattice surgery, and need special "magic states" for some gates, which are costly to make.

**Failure modes.** Correlated errors (cosmic-ray bursts), leakage out of the qubit states, slow drifts in error rates, decoder lag, and measurement errors in the syndrome itself, which is why checks are repeated for many rounds.

?? Why must a decoder for a superconducting chip be fast?
- Because the decoder is made of qubits.
- *Check results arrive about every microsecond, and the decoder must keep up or errors pile up.
- Because the code changes each second.
- Because slow decoders are less accurate in principle.
>> A backlog of undecoded syndromes would let errors accumulate beyond repair.

## 5
**Foundations.** Shor (1995) and Steane (1996) showed that quantum error correction is possible at all, after worry that no-cloning ruled it out. Gottesman (1997) introduced the stabiliser framework in which most codes are described. Kitaev (1997) proposed the toric code, a topological code protected by its geometry. Dennis, Kitaev, Landahl and Preskill (2002) and Fowler and colleagues (2012) developed the surface code and its thresholds.

**Experiments.** Google (2023) built a distance-5 surface code that performed marginally better than distance 3. The December 2024 Willow experiment (Google Quantum AI, published 2025) showed clear improvement at each step to distance 7, which is the "below threshold" regime. Others have shown logical qubits with trapped ions, neutral atoms (Bluvstein and colleagues, 2023), and with Quantinuum and Microsoft (2024).

**AI decoders.** Torlai and Melko (2017) and Baireuther and colleagues (2018) showed neural networks could decode small codes. In 2024 Google DeepMind and Google Quantum AI published AlphaQubit, a transformer-based decoder trained on data from real chip experiments, which made fewer errors than leading standard decoders on distance-3 and distance-5 data. It was still too slow for real-time use.

**Open problems.**

- Reaching logical error rates of one in a billion or better, which Willow is far from.
- Real-time decoding at scale.
- Reducing the overhead with qLDPC codes without needing impractical wiring.
- Fault-tolerant logical gates with low cost.

?? What did the December 2024 Google Willow experiment show about the surface code?
- It had no errors.
- *Increasing the code's distance from 3 to 5 to 7 made the logical qubit better each time, as theory predicts below threshold.
- Larger codes were always worse.
- It broke encryption.
>> Errors fell with size, showing the physical qubits were good enough to be below the threshold.

