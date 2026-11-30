@@ quantum-gates
say: Quantum gates rotate qubit states without reading them; each gate is a unitary matrix, so every step can in principle be run backwards.
mixup: A quantum gate is not a logic gate with extra steps. Most classical gates, such as AND, throw information away and cannot be reversed; quantum gates must be reversible, and they act on all the amplitudes of a state at once, without looking at it.
real: In 1995 Adriano Barenco, Charles Bennett, Richard Cleve, David DiVincenzo and colleagues proved that a single two-qubit gate, the controlled-NOT, together with ordinary one-qubit gates is enough to build any quantum computation. That is why hardware makers can focus on getting one entangling gate as accurate as possible. Today the best trapped-ion machines have reported two-qubit gate fidelities around 99.9%, while many superconducting chips report slightly lower values.

## 1
Think of a combination lock whose dial can turn forever in either direction. Turning it does not read the combination; it just changes the position. And whatever you do, you can always undo it by turning back by the same amount.

A **quantum gate** is a turn like that, applied to a qubit. Picture the qubit as a point on a globe, and a gate as a way of spinning the globe. You are never looking at the point. You are just moving it.

Because a turn can always be turned back, quantum gates are reversible. That is very different from many ordinary computer gates: an AND gate that outputs 0 cannot tell you which inputs it was given. Quantum gates lose nothing along the way. The only moment information is lost is at the end, when you measure.

?? What is special about a quantum gate compared with an AND gate?
- It is slower.
- *It can always be undone, because it only turns the state without destroying information.
- It only works on 1.
- It cannot be used with other gates.
>> Quantum gates are reversible; AND throws information away.

## 2
A **quantum gate** is an operation that changes the state of one or more qubits, written as a **unitary matrix** ([[unitary]]). Unitary means two things that go together: the total probability stays equal to 1, and the operation has an exact inverse.

**Common gates.**

- **X** (NOT): swaps 0 and 1.
- **H** (Hadamard): turns 0 into an equal blend of 0 and 1, and back.
- **Z**: flips the sign (phase) of the 1 part.
- **S, T**: quarter and eighth turns of phase.
- **R$_x$, R$_y$, R$_z$**: rotations by any angle you choose, about each axis of the [[bloch-sphere]].
- **CNOT** (controlled-NOT): flips a second qubit only if the first is 1. This is the usual way to create [[entanglement]].

**What one-qubit gates do.** Every one is a rotation of the Bloch sphere. That is why the sphere is the best picture for them.

**Where you meet them.** Every quantum program is built from a small set of gates ([[quantum-circuits]]), and real chips offer only a few of them directly ([[transpiling]]).

**What gates are not.** They do not read the qubit. Reading is **measurement**, a separate, irreversible step ([[measurement-q]]).

**How to think about it.** Classical logic gates change bits; quantum gates change [[qubit|qubits]] in the same way, but as rotations. The unitary rule is why the maths of gates is the maths of rotations: lengths are kept, nothing is lost, and everything can be reversed. Two-qubit gates are what make quantum computers more than a collection of separate qubits, and making them more accurate is the hardware's main benchmark.

?? What does "unitary" guarantee about a quantum gate?
- It is always fast.
- *Probabilities still add to 1 and the gate can be undone exactly.
- It uses only one qubit.
- It produces a random result.
>> Unitary matrices preserve length and have inverses.

## 3
**Gates as matrices.** A one-qubit state is a column of two amplitudes $(\alpha, \beta)$, where $|0\rangle = (1, 0)$ and $|1\rangle = (0, 1)$. A gate multiplies it by a $2 \times 2$ matrix.

$$X = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \qquad H = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$$

**Apply X to $|0\rangle$:** $X(1, 0) = (0, 1) = |1\rangle$. 

**Apply H to $|0\rangle$:** $\frac{1}{\sqrt{2}}(1, 1)$, an equal blend: 50% for each outcome ($0.707^2 = 0.5$).

**Apply H again:** $H \cdot \frac{1}{\sqrt{2}}(1,1) = \frac{1}{2}(1+1,\ 1-1) = (1, 0) = |0\rangle$. So $HH = I$: the gate undoes itself, and the two paths to $|1\rangle$ cancel. This is [[interference]].

**Check unitarity.** $H^\dagger H = I$: row one times column one gives $\frac12(1 + 1) = 1$; row one times column two gives $\frac12(1 - 1) = 0$. Good.

**A two-qubit gate.** CNOT on the basis states $|00\rangle, |01\rangle, |10\rangle, |11\rangle$ (control first):

| In | Out |
|---|---|
| 00 | 00 |
| 01 | 01 |
| 10 | 11 |
| 11 | 10 |

If the control qubit is in an equal blend of 0 and 1, $(|00\rangle + |10\rangle)/\sqrt2$, CNOT gives $(|00\rangle + |11\rangle)/\sqrt2$: an entangled pair ([[entanglement]]).

?? What do you get from applying the Hadamard gate twice to $|0\rangle$?
- An equal blend of 0 and 1.
- *$|0\rangle$ again, because $HH = I$.
- $|1\rangle$.
- A random result.
>> The two H gates undo one another: the amplitudes for 1 cancel and those for 0 add.

## 4
```python
import numpy as np
X = np.array([ [0, 1], [1, 0] ])
H = np.array([ [1, 1], [1, -1] ]) / np.sqrt(2)
CNOT = np.array([ [1,0,0,0], [0,1,0,0], [0,0,0,1], [0,0,1,0] ])

def is_unitary(U): return np.allclose(U.conj().T @ U, np.eye(len(U)))
print(is_unitary(H), is_unitary(CNOT))                 # True True

state = np.kron(H @ [1, 0], [1, 0])                    # H on qubit 0, qubit 1 stays |0>
print(CNOT @ state)                                    # [0.707, 0, 0, 0.707]: a Bell state
```

**Universal gate sets.** A small set can build any gate approximately.

- **Clifford + T**: H, S, CNOT and T. Clifford gates alone can be simulated efficiently on a classical computer (Gottesman-Knill theorem), so the T gate supplies the extra power, and is the costly one in error-corrected machines ([[qec]]).
- **Solovay-Kitaev theorem**: any one-qubit gate can be approximated to accuracy $\epsilon$ using a number of gates that grows only like a power of $\log(1/\epsilon)$, so approximation is cheap.
- **Native gates on hardware**: superconducting chips typically offer rotations about $z$ (done in software), a $\sqrt{X}$ gate, and one two-qubit gate such as CZ or ECR; trapped ions offer Mølmer-Sørensen gates; neutral atoms use Rydberg gates ([[qubit-hardware]]).

**Fidelity and errors.** One-qubit gates reach roughly 99.9% to 99.99% fidelity; two-qubit gates are generally worse. A circuit with 100 two-qubit gates at 99.5% each succeeds about $0.995^{100} \approx 0.61$ of the time ([[error-mitigation]], [[decoherence]]).

**Benchmarking.** Randomised benchmarking applies long random sequences of gates and measures how fast accuracy decays, which averages out measurement errors ([[quantum-benchmarks]]).

**Failure modes.** Over-rotation (a rotation slightly too large, which builds up coherently), crosstalk between neighbours, leakage out of the two-level space, and mistaking a software gate set for what the hardware does.

?? Why is the T gate costly in error-corrected machines?
- It is the only gate that works.
- *Clifford gates are easy to protect, but T gates need many extra qubits and steps to perform fault-tolerantly.
- It always fails.
- It is a measurement.
>> Fault-tolerant T gates use "magic state" factories that dominate the resource count.

## 5
**Universality.** Deutsch (1989) introduced quantum gates as the basis for a quantum computer; Barenco and colleagues (1995) showed that CNOT plus one-qubit gates is universal; Kitaev (1997) and later Dawson and Nielsen gave the theory of efficient approximation. Gottesman and Knill showed that circuits made only of Clifford gates can be simulated efficiently by classical computers, which shows that the apparent power of quantum circuits lies in what goes beyond them.

**Hardware benchmark.** Two-qubit gate fidelity is the main yardstick for progress: error correction works only if physical errors are below a threshold of roughly 1% for the surface code, and the lower they are, the fewer qubits are needed per logical qubit ([[logical-qubits]], [[qec]]). Google's 2024 "below threshold" experiment on its Willow chip (Acharya and colleagues) showed logical error falling as the code grew, a milestone built on gate quality.

**Newer ideas.**

- **Better gates by design**: optimal control shapes pulses to reduce errors.
- **Native multi-qubit gates**: neutral-atom and ion systems can apply gates across several qubits at once.
- **Compiling to fewer T gates**: algorithms for resource reduction cut the cost ([[transpiling]]).
- **Learning gates from data**: machine learning to calibrate and tune ([[ai-for-quantum]]).

Open: how to get two-qubit gates good enough, and fast enough, at the scale of thousands of qubits, and which gate sets make fault-tolerant machines cheapest.

?? What did Barenco and colleagues (1995) show?
- CNOT cannot be built.
- *CNOT plus one-qubit gates can build any quantum computation.
- Only three-qubit gates work.
- Gates cannot be reversed.
>> This is why hardware focuses on getting one two-qubit gate as accurate as possible.

@@ quantum-circuits
say: A quantum program is a circuit: qubits drawn as wires, gates applied in order from left to right, and measurements at the end that turn the result into ordinary bits.
mixup: A quantum circuit is not a loop that checks and repeats inside. It is a fixed recipe run from start to finish, and because measurement gives a random result, you run the same circuit many times and look at the pattern of results.
real: In May 2016 IBM put a five-qubit superconducting processor on the internet as the IBM Quantum Experience, so that anyone could build a small circuit in a web browser and run it on real hardware. Within a short time it was used by many thousands of people, and by researchers who published results from it. It was one of the first cases of ordinary users writing and running quantum circuits on a real device.

## 1
Think of a music score. Each line is an instrument. Reading from left to right, notes are played in order. At the end, the music stops and you hear the result.

A **quantum circuit** is a score for qubits. Each qubit is a line (a "wire"). Reading from left to right, you apply **gates**, the notes: flip this one, mix that one, link these two. At the far right come the measurements, which turn each qubit into an ordinary 0 or 1 that you can write down.

The score is fixed in advance. Run it, and you get one string of 0s and 1s. Because quantum measurement has chance in it, run it hundreds of times and you see a pattern: perhaps half the runs say 00 and half say 11.

?? What do the horizontal lines in a quantum circuit diagram stand for?
- Time in seconds.
- *Individual qubits.
- Measurements.
- Errors.
>> Each wire is one qubit; time runs along it from left to right.

## 2
A **quantum circuit** is a sequence of operations on qubits, drawn as a diagram, and it has three parts.

1. **Start**: every qubit begins in the state 0.
2. **Gates**: operations applied in order, one-qubit gates that rotate a qubit, and two-qubit gates such as CNOT that link qubits ([[quantum-gates]]).
3. **Measurement**: each qubit is read, giving a 0 or a 1 ([[measurement-q]]).

**An example you will meet often.** The *Bell circuit* has two qubits: a Hadamard gate on the first, then a CNOT from the first to the second, then measure both. Results: 00 about half the time and 11 about half the time, never 01 or 10. The two qubits are entangled ([[entanglement]]).

**Words.**

- **Width**: how many qubits.
- **Depth**: how many layers of gates, one after another. Depth is time, and time costs accuracy.
- **Shots**: how many times the whole circuit is run.

**Where you meet it.** Researchers write circuits in Python libraries such as Qiskit and Cirq. A circuit is the unit of work sent to quantum computers in the cloud ([[quantum-cloud]]).

**How to think about it.** A circuit is an [[algorithm]] written for qubits. Like classical programs, circuits are built from small steps; unlike classical programs, there is no copying of unknown qubits and no peeking in the middle without disturbing them. Circuits are the language for everything that follows: [[transpiling]] rewrites them for a chip, [[ansatz|parameterised circuits]] let you tune them, and [[grover]] and [[qft]] are famous circuits.

?? In the Bell circuit, what results do you expect when you measure both qubits many times?
- Only 01.
- *About half 00 and half 11.
- Evenly spread over all four outcomes.
- Only 10.
>> The qubits are entangled, so their results always agree, but each is random.

## 3
**Bell circuit by hand.** Start with $|00\rangle$.

**Step 1: Hadamard on qubit 0.** $|00\rangle \to \tfrac{1}{\sqrt2}(|00\rangle + |10\rangle)$.

**Step 2: CNOT with qubit 0 as control.** When qubit 0 is 1, flip qubit 1: $|00\rangle \to |00\rangle$ and $|10\rangle \to |11\rangle$. State: $\tfrac{1}{\sqrt2}(|00\rangle + |11\rangle)$.

**Step 3: measure.** Each outcome has amplitude $1/\sqrt2$, so probability $(1/\sqrt2)^2 = 0.5$. Results: 00 with 50% and 11 with 50%.

In 1,000 shots, expect about 500 each, give or take $\sqrt{1000 \times 0.5 \times 0.5} \approx 16$.

**A tiny circuit identity.** $HZH = X$. Check on $|0\rangle$: $H|0\rangle = (1,1)/\sqrt2$; $Z$ flips the sign of the second part: $(1,-1)/\sqrt2$; $H$ again: $\tfrac12(1-1,\ 1+1) = (0,1) = |1\rangle$. And $X|0\rangle = |1\rangle$ too. Such identities let compilers rewrite circuits.

**Counting resources.** A circuit with 5 qubits, 30 gates in 12 layers has width 5, size 30 and depth 12. If it is run for 4,000 shots at about 1 millisecond per shot, that takes 4 seconds of chip time.

**A reading tip.** Qiskit writes results with qubit 0 on the right: the string "01" means qubit 1 is 0 and qubit 0 is 1. Many beginners trip on this.

?? In the Bell circuit, why can you never measure 01?
- The measurement is broken.
- *After the CNOT, the only states with amplitude are 00 and 11.
- Qubit 0 is always 1.
- The Hadamard gate forbids it.
>> The CNOT correlates the qubits, leaving amplitude only on 00 and 11.

## 4
```python
from qiskit import QuantumCircuit
from qiskit_aer import AerSimulator
from qiskit import transpile

qc = QuantumCircuit(2, 2)         # 2 qubits, 2 classical bits
qc.h(0)
qc.cx(0, 1)
qc.measure([0, 1], [0, 1])

sim = AerSimulator()
counts = sim.run(transpile(qc, sim), shots=1000).result().get_counts()
print(counts)                     # e.g. {'00': 506, '11': 494}
```

**What a circuit can contain.**

- **Parameterised gates** such as $R_y(\theta)$ for variational methods ([[ansatz]]).
- **Mid-circuit measurement and classical control**: measure a qubit and choose the next gate by the result. Needed for error correction and teleportation. These are called dynamic circuits.
- **Barriers and registers**: structure for readability and optimisation.
- **Sub-circuits**: reusable blocks such as the QFT ([[qft]]).

**Practical advice.**

- **Test small on simulators**, which can handle roughly 30 to 35 qubits on a laptop and more on GPUs ([[statevector-sim]]).
- **Mind depth**: only short circuits survive on noisy hardware ([[error-mitigation]]).
- **Transpile before judging cost**: the circuit you wrote is not the circuit the chip runs ([[transpiling]]).
- **Use enough shots**: the error on a probability is about $1/(2\sqrt{N})$ at worst ([[expectation-values]]).

**Failure modes.** Qubit-order mistakes, forgetting to measure, too few shots, reading hardware counts without noise in mind, and comparing circuits across devices without compiling for each ([[quantum-benchmarks]]).

?? In the Qiskit code, why do we run 1,000 shots?
- Because the circuit is slow.
- *Each shot gives a random result; many runs show the probabilities.
- To make the circuit deeper.
- To train the chip.
>> A single measurement is one random sample from the distribution.

## 5
**Model.** Deutsch (1989) formalised "quantum computational networks", and Yao (1993) showed that they are equivalent to quantum Turing machines, so circuits became the standard model of quantum computation. The size of the smallest circuit that solves a problem is the natural measure of its cost ([[bqp]]).

**Beyond static circuits.**

- **Dynamic circuits**: measurement mid-way with feedback allow error correction. Google's 2024 experiment (Acharya and colleagues) ran repeated rounds of such measurements and showed logical error falling as the code grew, a sign that circuits can be made longer than the hardware's raw error rate would suggest ([[qec]], [[logical-qubits]]).
- **Circuit cutting**: splitting a large circuit into fragments that run on small devices and are stitched together classically, at an exponential cost in the number of cuts.
- **Learning circuits**: searching for circuits automatically, by reinforcement learning or other methods ([[ai-for-quantum]]).
- **Benchmarks**: circuits of random gates are the basis of "advantage" experiments ([[quantum-advantage]], [[quantum-benchmarks]]).

**Hard problems.** Finding the shortest circuit for a given operation is hard in general. Verification is hard: how do you check the output of a circuit that no classical computer can run? And programming is hard: debugging quantum programs without looking at the state is an open area, with ideas from assertion checking and formal verification.

Open: what the right programming languages and abstractions for fault-tolerant quantum computers will be, once programmers think in logical qubits and not in individual gates.

?? What role did mid-circuit measurement play in Google's 2024 error-correction experiment?
- It was unnecessary.
- *Repeated measurements of helper qubits detected errors while the logical state stayed protected.
- It destroyed the logical qubit.
- It replaced all gates.
>> Error correction relies on measuring check qubits repeatedly without reading the stored data.

@@ ansatz
say: A parameterised circuit is a quantum circuit with adjustable rotation angles, the quantum version of a model with parameters that training can tune.
mixup: The circuit's shape is not learned; only the angles are. Choosing the shape, called the ansatz, is a design decision made in advance, and a poor choice can make the problem untrainable however well you tune the angles.
real: In 2017 Abhinav Kandala and colleagues at IBM used what they called a hardware-efficient ansatz: layers of single-qubit rotations and entangling gates chosen because the chip does them natively and quickly, not because chemistry suggested them. With it they estimated the ground-state energies of hydrogen, lithium hydride and beryllium hydride on a superconducting processor of up to six qubits, which showed that short, tunable circuits could be run on noisy hardware.

## 1
Think of a mixing desk in a recording studio. The desk is built: it has a fixed number of channels and sliders. Your job is to move the sliders until the song sounds right. You do not rebuild the desk each time.

A **parameterised circuit** is the quantum version. The shape is fixed in advance: this qubit gets a turn, then that one, then two are linked, then another round of turns. But each turn has a dial, an angle you can change. Different angles give different quantum states, and so different measured results.

Training means turning the dials until the result is as good as you can get. This is how a quantum circuit "learns", much as a neural network does by adjusting its weights. The word for the fixed shape is the **ansatz**, a German word meaning a starting approach.

?? In a parameterised circuit, what do you adjust during training?
- The number of qubits.
- *The rotation angles in the gates.
- The chip's temperature.
- The programming language.
>> The shape is fixed; the angles are the dials that training sets.

## 2
A **parameterised circuit** (or **ansatz**) is a [[quantum-circuits|quantum circuit]] in which some gates have adjustable angles, such as $R_y(\theta)$. Running it with angles $\boldsymbol\theta$ prepares a state $|\psi(\boldsymbol\theta)\rangle$; measuring gives a number $E(\boldsymbol\theta)$ that depends on the angles ([[expectation-values]]).

**Why it matters.** Today's noisy chips cannot run long circuits, but they can run short ones many times. A parameterised circuit turns a quantum problem into an optimisation problem: find the angles with the best score. Its angles play the part of a model's [[parameters]], the dials that training sets.

**Two main styles.**

- **Problem-inspired**: built from the physics or the maths of the task, such as the chemistry-based UCCSD ansatz for molecules or the two alternating steps of [[qaoa]].
- **Hardware-efficient**: layers of the gates the chip does best, with no regard to the problem. Shallow and easy to run, but with little guarantee that it can represent the answer.

**Where you meet it.** In variational algorithms such as [[vqe]] and in quantum machine learning ([[qml]]), trained by a [[hybrid-loop]].

**How to think about it.** An ansatz is a family of states. Its **expressibility** is how much of the space of states it can reach; a more expressive ansatz can describe the right answer, but is often harder to train ([[barren-plateaus]]). It is the same trade-off as a neural network's size: too small cannot fit, too large is hard to train ([[underfitting]], [[overfitting]]). Later ideas depend on it: [[parameter-shift]] gives its gradients, and a poor choice causes plateaus.

?? What is expressibility?
- How quickly the circuit runs.
- *How much of the space of possible states the ansatz can reach.
- How many gates the chip has.
- The number of shots.
>> A more expressive circuit can represent more answers, but is often harder to train.

## 3
**A two-qubit ansatz by hand.** Apply $R_y(a)$ to qubit 0 and $R_y(b)$ to qubit 1, then a CNOT with qubit 0 as control. Start with $|00\rangle$.

After the rotations: $(\cos\tfrac a2|0\rangle + \sin\tfrac a2|1\rangle)\otimes(\cos\tfrac b2|0\rangle + \sin\tfrac b2|1\rangle)$.

The CNOT flips qubit 1 when qubit 0 is 1. Take the simple case $b = 0$, so the second qubit is still $|0\rangle$:

$$\cos\tfrac a2\,|00\rangle + \sin\tfrac a2\,|11\rangle.$$

- $a = 0$: just $|00\rangle$.
- $a = \pi/2$: $(|00\rangle + |11\rangle)/\sqrt2$, the entangled Bell state.
- $a = \pi$: $|11\rangle$.

One angle sweeps from no entanglement, through maximum, to none again. The measured quantity $\langle Z_0\rangle = \cos^2\tfrac a2 - \sin^2\tfrac a2 = \cos a$ depends smoothly on the angle, which is what an optimiser needs.

**Counting parameters.** With $n$ qubits and $L$ layers each holding one $R_y$ and one $R_z$ per qubit, the circuit has $2nL$ angles: for $n = 4$, $L = 3$: 24. A state of 4 qubits needs 30 real numbers to describe in general ($2 \times 2^4 - 2$), so 24 angles cannot reach every state, only a 24-dimensional slice of them.

**Fewer is often better.** For the hydrogen molecule in the smallest basis, a single well-chosen angle is enough to capture the ground state.

?? How many angles does a circuit have with 4 qubits and 3 layers, each layer having one $R_y$ and one $R_z$ per qubit?
- 12
- *24
- 7
- 48
>> Each layer has 2 rotations on each of 4 qubits, giving 8 per layer, and 3 layers give 24.

## 4
```python
from qiskit import QuantumCircuit
from qiskit.circuit import ParameterVector

def hardware_efficient(n, layers):
    theta = ParameterVector("t", 2 * n * layers)
    qc = QuantumCircuit(n)
    k = 0
    for _ in range(layers):
        for q in range(n):
            qc.ry(theta[k], q); qc.rz(theta[k + 1], q); k += 2
        for q in range(n - 1):
            qc.cx(q, q + 1)                      # entangle neighbours
    return qc

qc = hardware_efficient(4, 3)
bound = qc.assign_parameters([0.1] * 24)         # fill in angles to run
```

**Choosing an ansatz.**

| Family | Idea | Strength | Weakness |
|---|---|---|---|
| Hardware-efficient | Native gates in layers | Shallow, runs on today's chips | Generic; can be hard to train |
| UCCSD and relatives | From chemistry's excitation operators | Physically grounded; few parameters for small molecules | Deep circuits as molecules grow |
| ADAPT-style | Grow the circuit one operator at a time, picking the one with the steepest gradient | Short, tailored circuits | Many measurements to choose each step |
| Symmetry-preserving | Keep conserved quantities, such as particle number | Smaller search space, avoids wrong states | Needs problem knowledge |
| Data re-uploading | Feed the input in at several layers | More expressive models with few qubits | More gates |

**Practical habits.**

- **Start shallow** and add layers only if the result stops improving.
- **Initialise carefully**: small angles or chemistry-based starting points avoid flat regions ([[initialisation]], [[barren-plateaus]]).
- **Check expressibility and entangling power** on a simulator before spending hardware time ([[statevector-sim]]).
- **Compile**: count gates after [[transpiling]], not before.

**Failure modes.** Too few parameters to represent the answer, too many and untrainable, ignoring symmetries, and noise washing out the signal.

?? Why might a team choose an ADAPT-style ansatz?
- It uses no measurements.
- *It builds a short circuit tailored to the problem by adding the most useful operator at each step.
- It cannot be trained.
- It uses one qubit only.
>> Growing the circuit step by step keeps it shorter than a fixed, generic design.

## 5
**Origins.** Peruzzo and colleagues (2014) and McClean and colleagues (2016) set out the variational approach, in which a circuit with tunable angles is trained by a classical optimiser. Kandala and colleagues (2017) introduced the hardware-efficient ansatz on real hardware. Grimsley and colleagues (2019) proposed ADAPT-VQE, which builds the circuit adaptively and gives shorter circuits for the same accuracy.

**Expressibility versus trainability.** Sim, Johnson and Aspuru-Guzik (2019) proposed ways to measure how widely a circuit covers the space of states. McClean and colleagues (2018) then showed that circuits expressive enough to look random have gradients that shrink exponentially with the number of qubits ([[barren-plateaus]]), so there is a tension between being able to represent the answer and being able to find it. Holmes and colleagues (2022) made the link between high expressibility and vanishing gradients precise.

**Quantum models as functions.** Schuld, Sweke and Meyer (2021) showed that a parameterised circuit with data encoded in it is a kind of Fourier series whose available frequencies depend on how the data is encoded, which clarifies what these models can and cannot learn. Pérez-Salinas and colleagues (2020) showed that repeating the data encoding makes even a single qubit a universal classifier ([[data-encoding]]).

**Open problems.**

- **Designing ansätze that train well and still reach the answer**, for example using symmetry (geometric quantum machine learning) or problem structure.
- **Classical simulation**: if a circuit is trainable because it has simple structure, perhaps a classical computer can simulate it too; this is a live debate.
- **Ansätze for fault-tolerant machines**, where gate counts and error correction change the costs.

Open: choosing circuits that train well is an open research problem, and we lack a general recipe.

?? What tension did McClean and colleagues (2018) point out?
- Quantum circuits cannot be trained at all.
- *Circuits expressive enough to look random have gradients that vanish exponentially, so being expressive makes them hard to train.
- Hardware-efficient ansätze are always best.
- Layers have no effect.
>> A very expressive ansatz can reach the answer in principle but gives optimisers almost nothing to follow.

@@ feature-maps
say: A quantum feature map encodes data into a quantum state so that two examples are compared in an enormous space, with the overlap of their states acting as a kernel.
mixup: A quantum feature map does not automatically beat classical methods. The state lives in a huge space, but that is true of many classical kernels too; the open question is whether any real dataset has structure where the quantum space is both useful and out of reach of classical computers.
real: In 2019 Vojtech Havlicek and colleagues at IBM published in Nature an experiment in which a superconducting quantum processor with two qubits was used to classify small, artificial datasets. They encoded each data point into a quantum state with a feature map, and compared states to compute a kernel which a classical support vector machine then used. The paper also proposed a family of feature maps that the authors conjectured to be hard for classical computers to compute, though not for real-world data.

## 1
Suppose you want to sort apples from pears, but you can only tell them apart by a messy pair of measurements, so that on a flat chart the two kinds overlap. A trick: lift each fruit into a higher space, adding a third measurement made by combining the first two, so that the apples float up and the pears sink down. Now a flat sheet can separate them.

A **feature map** does that lift. It takes a data point and puts it into a bigger space where the groups are easier to pull apart. A **quantum feature map** does the lift by writing the data into a quantum state, so the "bigger space" is the huge space of qubit states.

To see how alike two data points are, you compare their quantum states: if they are nearly the same, the points are similar. Those similarity scores can be handed to an ordinary classifier.

?? What does a quantum feature map do with a data point?
- Deletes it.
- *Encodes it into a quantum state, in a larger space where groups may be easier to separate.
- Makes it smaller.
- Adds noise to it.
>> It lifts the data into the space of quantum states, where similarity is measured.

## 2
A **quantum feature map** is a circuit $U(\mathbf x)$ that depends on the data point $\mathbf x$ and prepares the state $|\phi(\mathbf x)\rangle = U(\mathbf x)|0\ldots0\rangle$. It is a carefully chosen way of encoding data ([[data-encoding]]).

**The kernel.** The similarity of two points is the overlap of their states:

$$k(\mathbf x, \mathbf x') = |\langle \phi(\mathbf x)|\phi(\mathbf x')\rangle|^2.$$

On a chip, you estimate it by running $U(\mathbf x)$ followed by the reverse of $U(\mathbf x')$ and measuring how often you return to all zeros. A table of these values is a **kernel matrix**, and a classical support vector machine can use it ([[kernels]], [[svm]]).

**Why entanglement matters.** If the map uses only separate one-qubit rotations, the kernel is easy for a classical computer to calculate. Entangling gates ([[entanglement]]) make the feature space hard to imitate classically, which is the hope behind quantum advantage in learning.

**Where you meet it.** Experiments on quantum classification and regression ([[qml]]); libraries such as Qiskit Machine Learning and PennyLane provide ready-made maps.

**What it is not.** It is not a proven speed-up. Whether quantum kernels beat the best classical kernels on real data is unproven.

**How to think about it.** Quantum feature maps are the classical kernel idea, with the "lift" done by a circuit. Everything about kernels transfers: the choice of map is a modelling decision; a good one matches the structure of the data; a bad one gives a kernel that treats all points as strangers. Each model also needs [[feature-scaling]] first, because angles are the inputs.

?? How is the kernel value between two data points estimated on a quantum chip?
- By counting the data points.
- *By preparing one point's state, undoing the other's, and measuring how often the result is all zeros.
- By measuring temperature.
- By drawing both points on paper.
>> The overlap of two states shows up as the chance of returning to the starting state.

## 3
**A one-qubit feature map by hand.** Encode a number $x$ as $R_y(x)|0\rangle = \cos\tfrac x2|0\rangle + \sin\tfrac x2|1\rangle$. The overlap of two such states, for $x$ and $x'$, is $\cos\tfrac{x - x'}{2}$, so the kernel is

$$k(x, x') = \cos^2\!\left(\tfrac{x - x'}{2}\right).$$

| $x$ | $x'$ | difference | $k$ |
|---|---|---|---|
| 0 | 0 | 0 | 1 |
| 0 | $\pi/2$ | $\pi/2$ | $\cos^2(\pi/4) = 0.5$ |
| 0 | $\pi$ | $\pi$ | $\cos^2(\pi/2) = 0$ |
| 0.5 | 2.0 | 1.5 | $\cos^2(0.75) \approx 0.535$ |

For the three points $0, \pi/2, \pi$ the kernel matrix is

$$\begin{pmatrix} 1 & 0.5 & 0 \\ 0.5 & 1 & 0.5 \\ 0 & 0.5 & 1 \end{pmatrix}.$$

Identical points score 1; points at opposite ends score 0.

**A spoiler.** This kernel depends only on the difference $x - x'$, and equals $(1 + \cos(x - x'))/2$, a plain wave. A classical computer calculates it in a flash. To get something classical computers find harder, you need more qubits and entangling gates, such as the map in Havlíček's paper that applies Hadamards, rotations and two-qubit phase terms in layers.

**Counting cost.** With $m$ training points you need $m(m-1)/2$ kernel entries. For $m = 1{,}000$: 499,500 circuits. With 1,000 shots each: about $5 \times 10^8$ shots, which is why training sets for quantum kernels are small.

?? Using $k(x, x') = \cos^2((x - x')/2)$, what is the kernel between $x = 0$ and $x' = \pi$?
- 1
- 0.5
- *0
- 2
>> The difference is $\pi$, and $\cos^2(\pi/2) = 0$: the two states are perfectly distinguishable.

## 4
```python
import numpy as np
from qiskit.circuit.library import ZZFeatureMap
from qiskit_machine_learning.kernels import FidelityQuantumKernel
from sklearn.svm import SVC

fmap = ZZFeatureMap(feature_dimension=2, reps=2, entanglement="linear")
kernel = FidelityQuantumKernel(feature_map=fmap)

K_train = kernel.evaluate(x_train)                  # m x m kernel matrix (circuit runs)
clf = SVC(kernel="precomputed").fit(K_train, y_train)
K_test = kernel.evaluate(x_test, x_train)
print(clf.score(K_test, y_test))
```

**What to choose.**

- **Map**: ZZ-type maps (Hadamard, then data-dependent phases, then entangling phases) are common; more repetitions give a richer map but a deeper circuit.
- **Bandwidth**: scale the data before encoding. Too large and every point looks unlike every other, giving a kernel close to the identity matrix, which cannot generalise; too small and everything looks alike. This is the same idea as the width of a classical kernel ([[kernels]], [[feature-scaling]]).
- **Shots**: each entry has sampling error of order $1/\sqrt{N}$, and an inexact kernel matrix may stop being a valid kernel; some libraries correct it.
- **Alternatives**: trainable feature maps, where angles are learned to fit the task (kernel alignment).

**Baselines matter.** Always compare with a good classical kernel, tuned fairly, on the same data and same size. Many reports of quantum advantage on small datasets vanish when the classical model is tuned ([[baseline]], [[hyperparameters]]).

**Failure modes.** Exponential concentration: for wide, expressive maps on many qubits, all kernel values bunch up near the same number, so the kernel carries no information. Noise has a similar effect. Both resemble the plateaus of [[barren-plateaus]].

?? What goes wrong if the feature map is too expressive on many qubits?
- The kernel becomes too fast.
- *Kernel values can concentrate near one value, so the kernel cannot tell points apart.
- It stops needing a classical SVM.
- The data becomes quantum.
>> When almost all pairs look equally unlike, the kernel carries no useful signal.

## 5
**Theory.** Havlíček and colleagues (2019) and Schuld and Killoran (2019) proposed treating the encoding as a feature map into Hilbert space and the overlap as a kernel, linking quantum learning to kernel methods. Schuld (2021) argued that many quantum models are kernel methods in disguise.

**A proven advantage, with a catch.** Liu, Arunachalam and Temme (2021) built a classification problem, based on the discrete logarithm, where a quantum kernel method provably beats any efficient classical algorithm, if the discrete logarithm is classically hard. The dataset is made for the purpose, and is not a natural one.

**Doubts.** Huang and colleagues (2021) argued that with access to training data, simple classical models can often match quantum ones, so a gain needs the data to have special structure. Kübler, Buchholz and Schölkopf (2021) showed that quantum kernels need a good fit between the encoding and the data: a mismatched feature map generalises poorly. Thanasilp and colleagues (2022) proved that kernels become exponentially concentrated for expressive maps, which limits scaling.

**Directions.**

- **Trainable and problem-aware maps**, designed using symmetries of the data.
- **Quantum data**: where the inputs are already quantum states, the loading problem disappears ([[quantum-data]]).
- **Dequantisation**: classical algorithms inspired by quantum ones keep narrowing the gap ([[data-encoding]]).

Open: whether any real-world dataset benefits from a quantum feature map in a way that no classical kernel can match, and if so, which.

?? What did Huang and colleagues (2021) argue about quantum machine learning models?
- Classical computers can never learn from data.
- *Given training data, simple classical models can often match quantum ones, so advantage needs special structure in the data.
- Quantum kernels are always worse.
- Datasets are irrelevant.
>> Access to data can close the gap, so claims of advantage must be tested against well-tuned classical models.

@@ expectation-values
say: One run of a circuit gives a random bit; averaging thousands of runs, called shots, gives a steady number, the expectation value, that an optimiser can work with.
mixup: An expectation value is not the value you expect to see in a single run. A single measurement gives +1 or -1, never the average, and you pay for precision in repeats: ten times more precision costs a hundred times more shots.
real: In 2020 a Google Quantum AI team published in Science a chemistry calculation: the Hartree-Fock energy of hydrogen chains of up to 12 atoms, and the energy change when the small molecule diazene rearranges into its isomer, run on up to 12 qubits of the Sycamore chip. The team described it as the largest chemistry calculation done on a quantum computer at that point. Each energy was estimated by repeating the circuit many times and averaging the results, with error mitigation applied.

## 1
Flip a coin once and you learn almost nothing about whether it is fair. Flip it a thousand times, and the fraction of heads tells you quite well.

A quantum measurement is like a single coin flip: the answer is random, a 0 or a 1, even though the state is known exactly. To learn what the circuit is really doing, you run it again and again and look at the average. Each run is a **shot**.

The long-run average, for example "the qubit gives 0 about 62% of the time", is called the **expectation value**. It is a calm, reliable number even though each single run is random. It is the number a computer program can steer by, which is why it sits at the heart of near-term quantum algorithms.

?? Why do quantum programs run the same circuit thousands of times?
- To heat up the chip.
- *Each run gives a random result, so many runs are averaged to get a reliable number.
- Because the chip forgets.
- To change the answer.
>> One measurement is a single random sample; the average over shots reveals the underlying value.

## 2
The **expectation value** of a measurement is the average result you would get over infinitely many repeats. For a qubit measured in the 0/1 basis, with readings $+1$ for 0 and $-1$ for 1:

$$\langle Z\rangle = P(0) - P(1).$$

If the chance of 0 is 62%, then $\langle Z\rangle = 0.62 - 0.38 = 0.24$.

**Shots.** A **shot** is one run of the circuit plus a measurement. With $N$ shots you get an *estimate* of the expectation value, and it carries a **standard error** that shrinks like $1/\sqrt N$ ([[sampling-distribution]]).

**Why it matters.** The quantity a variational algorithm tries to minimise, such as a molecule's energy, is an expectation value ([[vqe]], [[hybrid-loop]]). Gradients are differences of expectation values ([[parameter-shift]]). So everything you can know about a circuit's output, you learn through averages.

**What it is not.** It is not a prediction of one run, and it is not noise-free: even with a perfect chip, you get randomness from the physics of measurement ([[measurement-q]]).

**How to think about it.** It is the ordinary idea of an [[average]] from statistics, applied to a quantum measurement. Each reading is random; their long-run average is the expectation value. That is why the same ideas about sample size and error apply: the cost of precision is paid in repeats. It also explains why reducing the number of shots a method needs cuts cost and time, and is a main goal of current research. See [[barren-plateaus]] for what happens when this number becomes too flat to tell apart, and [[error-mitigation]] for how errors are corrected on average.

?? What is $\langle Z\rangle$ if a qubit reads 0 with probability 0.9?
- 0.9
- 0.1
- *0.8
- 1.9
>> $\langle Z\rangle = P(0) - P(1) = 0.9 - 0.1 = 0.8$.

## 3
**Estimating by hand.** Run a circuit 1,000 times and measure $Z$. Suppose 620 shots give 0 and 380 give 1.

- $\hat P(0) = 0.62$, $\hat P(1) = 0.38$.
- Estimate: $\langle Z\rangle \approx 0.62 - 0.38 = 0.24$.
- Standard error: $\sqrt{(1 - 0.24^2)/1000} = \sqrt{0.9424/1000} \approx 0.031$.

So the answer is $0.24 \pm 0.03$.

**Needing more precision.** To halve the error, you need 4 times the shots (4,000). To get an error of 0.001, you need about $1/0.001^2 = 10^6$ shots. That is why precision is expensive.

**An energy from several measurements.** Suppose a tiny system has $H = 0.5\,Z + 0.3\,X$. The two terms cannot be measured at the same time, so you run two experiments:

- 1,000 shots in the $Z$ basis give $\langle Z\rangle = 0.24$, standard error 0.031.
- 1,000 shots in the $X$ basis give $\langle X\rangle = -0.10$, standard error about 0.032.

Energy: $E = 0.5 \times 0.24 + 0.3 \times (-0.10) = 0.12 - 0.03 = 0.09$.

Error: the terms add in quadrature, $\sqrt{(0.5 \times 0.031)^2 + (0.3 \times 0.032)^2} \approx \sqrt{0.00024 + 0.00009} \approx 0.018$.

**Scale.** A real molecule's energy is a sum of thousands to millions of such terms. Chemists want "chemical accuracy", about 0.0016 Hartree (1.6 milliHartree), so the shot count can become enormous.

?? Roughly how many shots are needed to bring the standard error of $\langle Z\rangle$ down to 0.001?
- 1,000
- 10,000
- 100,000
- *About 1,000,000
>> The error falls as $1/\sqrt N$, so $N \approx 1/0.001^2 = 10^6$.

## 4
```python
import numpy as np
from qiskit_aer import AerSimulator
from qiskit import transpile

def expectation_Z(qc, qubit, shots=4000):
    sim = AerSimulator()
    counts = sim.run(transpile(qc, sim), shots=shots).result().get_counts()
    p0 = sum(v for k, v in counts.items() if k[::-1][qubit] == "0") / shots
    z = 2 * p0 - 1                                  # P(0) - P(1)
    se = np.sqrt((1 - z**2) / shots)
    return z, se
```

**Cutting the shot bill.**

- **Group commuting terms**: terms that can be measured together share the same shots. A molecular Hamiltonian with many thousands of Pauli terms can often be split into far fewer groups ([[vqe]]).
- **Allocate shots by weight**: spend more on terms with big coefficients and large variance.
- **Classical shadows**: randomised measurements from which many expectation values are estimated at once ([[quantum-data]]).
- **Reuse data across optimiser steps**, and use optimisers that tolerate noise, such as SPSA ([[optimisers]]).
- **Use primitives**: cloud runtimes offer an "Estimator" that takes a circuit and observables and returns expectation values with error bars, handling grouping and some mitigation for you ([[quantum-cloud]]).

**Where the numbers bite.** A molecular Hamiltonian with $N$ orbitals has on the order of $N^4$ terms. Measurement cost, not circuit depth, may become the limit.

**Failure modes.** Mistaking shot noise for a real change in the optimiser's landscape, underestimating error bars, drift in the chip between shots, readout errors that bias the averages ([[error-mitigation]]), and comparing methods at different shot budgets.

?? Why group commuting terms when measuring an energy?
- They are easier to spell.
- *Terms that can be measured together can share the same shots, which reduces the total number of runs.
- It makes the circuit deeper.
- It removes noise.
>> Fewer separate measurement settings means fewer total shots for the same precision.

## 5
**Measurement cost as a bottleneck.** Wecker, Hastings and Troyer (2015) estimated the number of measurements needed for chemistry with variational methods and found it large; Gonthier and colleagues (2022) analysed practical molecules and argued that the measurements needed to reach chemical accuracy could make near-term hybrid energy estimation too slow to compete with classical methods ([[vqe]]).

**Shot-efficient methods.** Huang, Kueng and Preskill (2020) introduced classical shadows, which estimate many properties from a modest number of random measurements. Arrasmith and colleagues (2020) proposed randomly sampling the terms of the energy operator, weighted by their size, so that fewer measurements are spent on small terms. Heisenberg-limited approaches, such as [[phase-estimation]], reach precision that scales like $1/N$ instead of $1/\sqrt N$, but need long, error-corrected circuits.

**Quantum advantage in estimation?** Quantum amplitude estimation gives a quadratic gain in the number of samples, from $1/\epsilon^2$ to about $1/\epsilon$, again at the price of deep circuits that cannot run on noisy chips ([[grover]]).

**Open problems.**

- Reducing the number of shots needed for a given accuracy, which cuts cost and time.
- Combining error mitigation with few shots, since mitigation often multiplies the shot count ([[error-mitigation]]).
- Learning from fewer measurements with the help of classical machine learning ([[ai-for-quantum]]).
- Knowing when to move from noisy shots to error-corrected methods.

Open: whether measurement costs will allow any useful variational algorithm to beat classical methods before fault-tolerant machines arrive.

?? What does Heisenberg-limited estimation offer compared with simple averaging?
- No need for any measurement.
- *Error that falls like $1/N$ rather than $1/\sqrt N$, though it needs long, error-corrected circuits.
- A cheaper chip.
- Immunity to noise on today's devices.
>> It reaches precision with far fewer total runs, at the cost of deep circuits.

@@ barren-plateaus
say: In large random quantum circuits the loss becomes almost flat everywhere, so gradients vanish and training stalls.
mixup: A barren plateau is not a bad local minimum that you can climb out of. It is a vast flat region in which nearly every starting point gives almost the same value, so there is no signal to follow, and the flatness grows exponentially with the number of qubits.
real: In 2018 Jarrod McClean, Sergio Boixo, Vadim Smelyanskiy, Ryan Babbush and Hartmut Neven, at Google, reported in Nature Communications that for quantum circuits whose gates are chosen at random, the variance of the gradient shrinks exponentially as qubits are added. They called these regions barren plateaus. Their result warned that adding qubits to a randomly built variational circuit could make it harder, not easier, to train.

## 1
Imagine searching for the lowest point in a hilly country, in thick fog, by feeling the slope under your feet. In most countries, you can walk downhill and find a valley. But suppose you land in a country that is a huge, perfectly flat desert, flatter and wider the bigger it gets. Wherever you stand, the ground feels level. You have no idea which way to go.

A **barren plateau** is that desert, inside a quantum circuit's training. The circuit has many dials. The score you are trying to improve hardly changes whichever way you turn any dial. So the slope is nearly zero and training gets nowhere.

What makes it nasty is that it gets worse as the circuit gets bigger. A small circuit may train well, while a large one of the same design is stuck.

?? What is a barren plateau?
- A deep valley with the best answer.
- *A huge, almost flat region where the loss barely changes, so there is no slope to follow.
- A kind of quantum chip.
- A bug in Python.
>> With no slope to follow, the optimiser cannot tell which direction improves the result.

## 2
A **barren plateau** is a region of a circuit's loss surface where the gradient is exponentially small in the number of qubits $n$. For a loss that is an [[expectation-values|expectation value]], the gradient's typical size shrinks like $2^{-n/2}$. It is the quantum cousin of [[vanishing|vanishing gradients]] in deep networks.

**Why it happens.** A circuit with many random gates spreads its state evenly over a vast space of $2^n$ possibilities. In such a huge space, the average measurement outcome of almost every state is very close to the same value. So changing an angle barely moves it.

**What makes it worse.**

- **Large, expressive circuits** that behave like random ones ([[ansatz]]).
- **Global cost functions** that compare all qubits at once.
- **Noise**, which pushes the state toward a featureless blend and also flattens the surface.
- **Random starting angles** in a big circuit.

**What helps.**

- **Local cost functions**, which look at one or a few qubits at a time (shallow circuits then train with only polynomially small gradients).
- **Structured circuits** that match the problem's symmetries.
- **Careful starting points**, for example near the identity, or from a classical solution.
- **Layer-by-layer training**.

**Why it matters.** It stops many quantum models from scaling, and shapes how researchers design quantum machine learning ([[qml]]) and variational algorithms such as [[vqe]] and [[qaoa]].

**How to think about it.** Training needs a signal; the signal is the gradient; the gradient is built from expectation values, each costing many shots. If the gradient is smaller than the noise from finite shots, the optimiser is blind.

?? Which design choice tends to avoid barren plateaus in shallow circuits?
- A cost function involving all qubits at once.
- *A local cost function that looks at a few qubits at a time.
- Random angles everywhere.
- More noise.
>> Local costs keep gradients from shrinking exponentially, at least for shallow circuits.

## 3
**How small is small?** The typical gradient size falls like $2^{-n/2}$.

| Qubits $n$ | Typical gradient size $2^{-n/2}$ |
|---|---|
| 4 | 0.25 |
| 10 | 0.031 |
| 20 | 0.00098 |
| 40 | about $10^{-6}$ |

**What it costs to see the slope.** To tell a gradient of size $g$ from noise, the standard error of your estimate must be smaller than $g$. With $N$ shots the standard error is about $1/\sqrt N$, so $N \gtrsim 1/g^2$.

- $n = 10$: $g \approx 0.03$, so $N \gtrsim 1{,}000$. Fine.
- $n = 20$: $g \approx 0.001$, so $N \gtrsim 10^6$. Slow but possible.
- $n = 40$: $g \approx 10^{-6}$, so $N \gtrsim 10^{12}$ shots *for one gradient entry*. Impossible.

Doubling the number of qubits from 20 to 40 multiplied the shot cost by a million.

**Count of directions.** A circuit with 100 angles needs a gradient for each, and each at that cost.

**The flat surface in one picture.** If you pick two random angle settings and measure the loss, they almost agree to many decimal places. The loss values bunch tightly around a single number, with a spread of about $2^{-n/2}$.

?? With typical gradients of about $10^{-6}$ at 40 qubits, roughly how many shots are needed to measure one gradient?
- 1,000
- 1 million
- *About $10^{12}$
- 40
>> The shots needed grow like $1/g^2$, and $1/(10^{-6})^2 = 10^{12}$.

## 4
**Diagnosing a plateau in practice.**

```python
import numpy as np
# Estimate gradient variance at random starting points for increasing n
def grad_variance(build_circuit, n, samples=200):
    grads = []
    for _ in range(samples):
        theta = np.random.uniform(0, 2*np.pi, size=n_params(n))
        grads.append(parameter_shift_grad(build_circuit(n), theta, index=0))
    return np.var(grads)

for n in [2, 4, 6, 8, 10]:
    print(n, grad_variance(build_circuit, n))     # plot on log scale vs n
```

If the variance falls as a straight line on a log plot against $n$, you are looking at exponential decay.

**Remedies.**

| Remedy | How | Caveat |
|---|---|---|
| Local cost | Compare one qubit or a small group, not all | Needs shallow circuits; may be weaker as a cost |
| Identity-block or near-zero initialisation | Start so that blocks of gates cancel (Grant and colleagues, 2019) | Only helps at the start |
| Layer-wise training | Train a few layers, then add more | Can stall in poor regions |
| Symmetry-aware circuits | Keep to the subspace the problem lives in | Needs knowledge of the problem |
| Pre-training with classical methods | Start from a classical approximation | Extra work |
| Gradient-free or large-shot strategies | Different optimisers | Do not fix the signal |

**Failure modes.** Mistaking a plateau for convergence (the optimiser stops, but only because the slope vanished), blaming the optimiser for what is a property of the circuit, and noise-induced plateaus that appear even for a well-designed circuit when it is deep enough (Wang and colleagues, 2021).

**Check before hardware.** Test gradient variance on a simulator for several sizes ([[statevector-sim]]) before spending hardware time ([[debugging-nets]]).

?? On a log plot of gradient variance against the number of qubits, what does a straight downward line indicate?
- A flat, healthy surface.
- *Exponential decay of the gradient, the signature of a barren plateau.
- A broken simulator.
- A noise-free chip.
>> A straight line on a log scale means the variance falls by the same factor with each added qubit.

## 5
**Theory.** McClean and colleagues (2018) proved the result for circuits that are random enough to behave like a "2-design". Cerezo and colleagues (2021) showed that global cost functions produce plateaus even for shallow circuits, while local cost functions in shallow circuits keep gradients only polynomially small. Holmes and colleagues (2022) linked expressibility to gradient size, and Ragone and colleagues (2024) gave a general theory of plateaus using the algebra of the circuit's gates. Wang and colleagues (2021) found that noise alone can cause plateaus. Larocca and colleagues (2025) wrote a broad review.

**A twist.** Cerezo and colleagues (2025) examined whether circuits that provably avoid plateaus might be so structured that classical computers can simulate them efficiently. The evidence suggests that many (not all) trainable circuits have such structure, which raises a hard question: if a circuit is trainable on a large scale, is it also classically easy? ([[bqp]], [[quantum-advantage]])

**Is it also a feature of classical networks?** Classical networks suffer from vanishing and exploding gradients, and the field answered with careful initialisation, residual connections and normalisation ([[initialisation]], [[residual]], [[normalisation]]). Quantum circuits have fewer such tools.

**Open problems.**

- Circuits that both train and offer something classical computers cannot match.
- Scalable initialisation and architecture rules.
- The role of noise at scale, and whether error correction removes it.
- Plateaus in quantum machine learning on quantum data ([[quantum-data]]).

Open: avoiding flat regions shapes how quantum machine learning is designed, and whether trainable and hard-to-simulate can coexist is unresolved.

?? What question did Cerezo and colleagues (2025) raise about circuits that avoid barren plateaus?
- Whether they are impossible to build.
- *Whether circuits that provably avoid plateaus are so structured that classical computers can simulate them.
- Whether they use too many qubits.
- Whether they have no parameters.
>> If trainability needs simple structure, the quantum advantage of such circuits may be limited.

@@ bqp
say: Only some problems get faster on a quantum computer: factoring and simulating quantum systems do, searching gets a modest speed-up, and most everyday tasks do not.
mixup: Quantum computers are not simply faster computers. They do not try all answers at once and pick the best; for most problems nobody knows a quantum shortcut, and some problems are believed to be hard even for quantum machines.
real: In 2019 Craig Gidney of Google and Martin Ekerå of the Swedish Royal Institute of Technology estimated that factoring a 2,048-bit RSA number would need about 20 million noisy physical qubits running for around 8 hours. In 2025 Gidney reduced the estimate to under a million noisy qubits running for less than a week. The numbers fell a great deal in six years, which is why the speed-up from Shor's algorithm matters for the security of today's encryption, even though no machine of that size exists.

## 1
Imagine a huge maze. A normal computer walks one path at a time, perhaps very fast, but still one at a time. A common story says a quantum computer "walks every path at once". That is not true, and it is the first thing to unlearn.

What a quantum computer can do is more delicate. It can set up a situation where wrong answers cancel each other out and right answers add up, for certain kinds of problem. For many problems nobody has found such a trick. For a few, such as breaking certain locks (factoring) and imitating molecules, there is a very good one.

So the interesting question is not "how fast is a quantum computer?" but "which problems can it speed up, and by how much?" Computer scientists answer that with a map of problem types, and the quantum territory on the map is called **BQP**.

?? What is the right way to think about quantum speed-ups?
- Quantum computers try every answer at once and pick the best.
- *They speed up only certain problems where wrong answers can be made to cancel out.
- They speed up every program.
- They are slower than normal computers on everything.
>> Interference, not brute-force parallelism, gives the speed-up, and it works only for problems with the right structure.

## 2
**BQP** stands for "bounded-error quantum polynomial time". It is the set of problems that a quantum computer can solve using a number of steps that grows only polynomially with the size of the problem, with an error chance of at most one third (which can be made tiny by repeating).

**The map.** Complexity theory sorts problems by how fast the best algorithm grows ([[complexity]], [[big-o]]).

| Class | Meaning | Example |
|---|---|---|
| P | Solved fast on a normal computer | Sorting, shortest path |
| BPP | Solved fast with randomness | Primality testing |
| BQP | Solved fast on a quantum computer | Factoring (Shor), simulating quantum systems |
| NP | Answers can be *checked* fast | Scheduling puzzles, many hard searches |

Known: $\text{P} \subseteq \text{BPP} \subseteq \text{BQP}$. So a quantum computer can do everything an ordinary one can, in principle.

**What speeds up.**

- **Factoring and discrete logarithms** (Shor): the break for much of today's public-key encryption.
- **Simulating quantum physics and chemistry**: the original motivation ([[quantum-simulation]]).
- **Unstructured search** (Grover): only a square-root gain ([[grover]]).
- Some algebra and graph problems with special structure.

**What does not, as far as anyone knows.** NP-complete problems in general are believed to stay hard for quantum computers too. Ordinary tasks such as web serving, spreadsheets or most of machine learning have no known quantum speed-up.

**How to think about it.** Count the [[quantum-circuits|circuit]] gates needed as the problem grows; BQP is the class where that count stays manageable. It pairs with [[complexity]] and the idea of [[complexity|hard problems]] that quantum might make easy, and which it cannot. The practical edge of the map is the central question of [[quantum-advantage]].

?? Where do NP-complete problems stand relative to quantum computers?
- They are all easy for quantum computers.
- *They are believed to remain hard, although this is not proven.
- They are impossible for classical computers only.
- They are unrelated to computing.
>> No quantum algorithm is known to solve them in polynomial time, and most experts doubt one exists.

## 3
**Search by hand: how big is a square-root gain?** Suppose an unsorted list of $N$ items, one of them the target.

- Classical: on average check about $N/2$ items.
- Grover: about $\tfrac{\pi}{4}\sqrt N$ steps.

For $N = 1{,}000{,}000$: classical about 500,000; quantum $\tfrac{\pi}{4} \times 1{,}000 \approx 785$.

**But steps are not equal.** Suppose a classical step takes 1 nanosecond and a quantum step takes 1 millisecond (error correction makes quantum steps slow). For $N = 10^{12}$:

- Classical: $5 \times 10^{11}$ steps $\times\ 10^{-9}$ s $= 500$ s.
- Quantum: $0.785 \times 10^{6}$ steps $\times\ 10^{-3}$ s $\approx 785$ s.

The quantum computer is slower here, despite needing far fewer steps. A square-root speed-up pays off only for very large problems, or fast quantum steps. (These step times are illustrative.)

**Factoring: a bigger gap.** The best known classical algorithm for factoring takes time that grows faster than any polynomial in the number of digits (but slower than exponential). Shor's algorithm takes a polynomial number of gates, roughly the cube of the number of bits. That is a super-polynomial gap, which is why factoring, not search, is the headline.

**Reading a speed-up claim.** Ask: (1) is the gap exponential, polynomial or just a square root; (2) what is the cost of loading data and reading the answer ([[data-encoding]]); (3) what is the overhead per step?

?? A square-root speed-up from 500 billion classical steps gives about how many quantum steps?
- 500 billion.
- *About 785,000.
- 500.
- 5 million.
>> $\tfrac{\pi}{4}\sqrt{10^{12}} \approx 785{,}000$, but each quantum step may cost far more time.

## 4
**Complexity classes in practice.**

| Problem | Best classical | Best quantum | Gap | Practical status |
|---|---|---|---|---|
| Integer factoring | Sub-exponential (number field sieve) | Polynomial (Shor) | Super-polynomial | Needs about a million or more good qubits |
| Simulating a molecule's ground state | Exponential in general; good heuristics | Polynomial (phase estimation) | Large, but classical methods are strong for many molecules | Research ([[phase-estimation]], [[vqe]]) |
| Unstructured search | $N$ | $\sqrt N$ | Quadratic | Overheads eat the gain at small scale |
| Linear systems (HHL) | Polynomial | Polylog, with strong data assumptions | Caveats | Mostly dequantised or limited ([[data-encoding]]) |
| NP-complete problems | Exponential, best known | Roughly quadratic gain by Grover-type search | Modest | No exponential advantage known |

**Resource estimation.** Practitioners estimate the physical qubits and time needed from the algorithm's logical gate counts plus error-correction overhead ([[qec]], [[logical-qubits]]). Tools such as Microsoft's Azure Quantum Resource Estimator and Google's Qualtran produce such numbers.

```python
# Back-of-envelope: when does a quadratic speed-up beat a classical machine?
import math
def breakeven(classical_ns, quantum_ns):
    # classical time N * c ; quantum time sqrt(N) * q  ->  N > (q/c)^2
    return (quantum_ns / classical_ns) ** 2

print(breakeven(1, 1e6))   # quantum step 1 ms, classical 1 ns: N must exceed 1e12
```

**Failure modes.** Quoting an asymptotic speed-up with no constants, ignoring data loading, comparing with a weak classical baseline, and forgetting error-correction overhead ([[back-of-envelope]]).

?? Why can a quadratic speed-up fail to help in practice?
- Because quadratic means slower.
- *Quantum steps are slower and costlier than classical ones, so the gain appears only for very large problems.
- Because quantum computers cannot count.
- Because search is impossible.
>> A modest speed-up can be cancelled by the larger cost of each step.

## 5
**Foundations.** Bernstein and Vazirani (1993) defined BQP and gave early evidence that quantum computers can beat classical ones. Simon (1994) and Shor (1994, published 1997) gave algorithms with exponential speed-ups for structured problems. Bennett, Bernstein, Brassard and Vazirani (1997) showed that, for unstructured search with a black box, no quantum algorithm can do better than about $\sqrt N$ steps, which is why NP-complete problems are not expected to be solved fast by quantum search alone ([[grover]]).

**Where BQP sits.** It is known that $\text{BQP} \subseteq \text{PSPACE}$, so quantum computers do not solve problems beyond what a classical machine can do given unlimited memory and time. Whether BQP equals P is unknown, and a proof of a gap would also settle P versus PSPACE, so it is probably very hard to prove. Raz and Tal (2019) gave an oracle problem separating BQP from the polynomial hierarchy, evidence that quantum computers can do things beyond the classical hierarchy in the oracle world.

**Resource estimates falling.** Gidney and Ekerå (2019) and Gidney (2025) cut the estimated number of qubits for factoring RSA-2048 by about twenty times in six years, through better algorithms and error correction, although the estimated running time rose from hours to days ([[qec]]). Estimates for chemistry, such as the FeMoco molecule in nitrogen fixation (Reiher and colleagues, 2017) and later revisions, have also fallen by orders of magnitude.

**Dequantisation.** Tang (2019) and others showed that some quantum machine-learning speed-ups vanish when the classical algorithm gets the same data access ([[data-encoding]]).

**Open problems.**

- New problems with real quantum speed-ups: finding them is a hunt in progress, and many seemed promising and were later matched classically.
- Whether quantum computers help with optimisation and machine learning at all ([[qaoa]], [[qml]]).
- Quantum-resistant encryption and the timing of any threat ([[crypto]], [[shor]]).

?? What did Bennett, Bernstein, Brassard and Vazirani (1997) show about unstructured search?
- That quantum computers can search in one step.
- *That no quantum algorithm can beat about $\sqrt N$ steps for black-box unstructured search.
- That search is impossible.
- That classical search is optimal.
>> Grover's square-root speed-up is the best possible for this setting, which limits what quantum search can do for hard problems.

@@ quantum-advantage
say: Quantum advantage is the point at which a quantum computer does something better than any classical computer can, shown by an experiment and not just claimed.
mixup: Advantage is not a single finish line crossed once. Each claim compares against the best known classical method on a particular task, and classical methods often improve afterwards, so some claimed advantages have shrunk or vanished. Advantage on a made-for-the-test task is also not advantage on a useful problem.
real: In October 2019 a Google team, with Frank Arute as lead author, reported in Nature that its 53-qubit Sycamore chip sampled the output of a random circuit in about 200 seconds, a task they estimated would take the best supercomputer about 10,000 years. IBM replied that with better use of disk storage the same task could take about two and a half days on a classical supercomputer. Later classical methods using tensor networks narrowed the gap further, showing how a quantum advantage claim is tested.

## 1
Imagine a race. A runner says: "I can run a mile faster than anybody alive." To be believed, they must run a mile on a track with a stopwatch, against the best other runners, and win. And they must do it on a track everyone agrees is fair.

**Quantum advantage** is the same kind of claim for quantum computers: on some task, the quantum machine beats every classical computer. It must be shown by an actual run, not by a calculation on paper about what a future machine might do. And because classical computers and their programmers are not standing still, the best classical runner might improve a month after the race.

So an advantage claim is a bet that holds only until someone beats it.

?? What must an advantage claim include to be convincing?
- A promise about the future.
- *An actual experiment compared fairly against the best classical methods.
- A press release.
- A very large machine.
>> It is shown by a real run, tested against strong classical competition.

## 2
**Quantum advantage** means a quantum computer solves a task better (faster, cheaper or at all) than any classical computer could, demonstrated in practice. Earlier called "quantum supremacy" (a term John Preskill proposed in 2012).

**Three levels.**

1. **Advantage on a contrived task**: a problem chosen because quantum chips do it well, such as sampling from random circuits. Shows the physics works. Not useful by itself.
2. **Advantage on a scientific task**: for example simulating the dynamics of a quantum material beyond what classical methods manage.
3. **Useful advantage**: a commercially or scientifically valuable problem, such as a molecule's energy, solved with an edge over the best classical method, at lower cost.

**Where we are.** Google reported level 1 in 2019, and the team at the University of Science and Technology of China reported it with photons in 2020. Reports at level 2 have followed from Google, IBM and D-Wave, and each has been challenged by classical simulations. Level 3 has not been shown.

**What it is not.** It is not "a quantum computer that is bigger", and not a claim that a quantum computer replaces ordinary ones.

**How to think about it.** Advantage needs three things. A problem that quantum computers can actually speed up ([[bqp]]); honest tests ([[quantum-benchmarks]]); and a fair comparison against the best classical simulation ([[statevector-sim]]), because those keep getting better. Methods such as [[quantum-circuits|random circuit sampling]] are hard to simulate but also hard to verify, and have little use.

?? What would a "useful advantage" be?
- Any task a quantum computer can run.
- *A valuable problem, such as a chemistry calculation, solved better than by the best classical method.
- A task with no classical solution at all.
- A press release.
>> Usefulness plus a real edge over the best classical method is the next milestone.

## 3
**Reading the 2019 claim by hand.** Google's estimate: the classical supercomputer needs 10,000 years for the task; Sycamore needs 200 seconds.

- 10,000 years $\approx 10{,}000 \times 3.15 \times 10^{7}$ s $\approx 3.15 \times 10^{11}$ s.
- Ratio: $3.15 \times 10^{11} / 200 \approx 1.6 \times 10^{9}$, about one and a half billion times faster.

IBM's rebuttal: with better use of disk storage, about 2.5 days $= 2.5 \times 86{,}400 = 216{,}000$ s.

- Ratio: $216{,}000 / 200 = 1{,}080$, about a thousand times.

The quantum chip still won, by a thousand, not a billion. Later tensor-network simulations on GPU clusters cut the classical time much further, and the sampling task itself, with a noisy chip, matches only a fraction of an ideal circuit.

**Why noise matters.** A circuit with 53 qubits and about 20 layers has hundreds of gates. If each gate works 99.5% of the time and there are 1,000 gates, the chance of no error is $0.995^{1000} \approx 0.007$. So the chip's output is mostly noise, with a small signal. Google measured the signal with a cross-entropy score of about 0.2 percent. That small signal is still enough to show agreement with theory, but it makes the classical task of imitating it easier than simulating a perfect circuit.

**Checklist for any claim.** Which task? Which classical baseline and hardware? Has the result been checked, and how? How did classical simulations respond a year later?

?? In the worked example, by what factor did IBM's argument change the claimed speed-up?
- It removed it completely.
- *From about 1.6 billion times to about 1,000 times.
- It doubled it.
- It made no difference.
>> 10,000 years versus 2.5 days against 200 seconds gives roughly a billionfold versus a thousandfold.

## 4
**Types of experiments.**

| Experiment | Task | Classical counter |
|---|---|---|
| Random circuit sampling (Google 2019, 2023, later) | Sample outputs of random circuits | Tensor-network and approximate methods, which exploit noise |
| Boson sampling (USTC Jiuzhang, 2020 onwards) | Sample photons through an optical network | Improved sampling algorithms for lossy cases |
| Quantum dynamics and "utility" (IBM, 2023) | Simulate a spin model on 127 qubits | Tensor-network and other methods matched it within months |
| Annealing (D-Wave, 2025) | Magnetic materials simulation | Contested by tensor-network groups |
| Verifiable echo experiments (Google, 2025) | Measure echoes in a many-body system, designed to be checkable | Under study |

**How classical rivals respond.** Tensor-network contraction, Pauli-path and belief-propagation methods, and GPU clusters simulate circuits with noise or limited entanglement ([[statevector-sim]], [[gpu]]). Each new quantum experiment is a target.

**Making claims checkable.**

- **Cross-entropy benchmarking** compares samples with ideal probabilities computed classically on smaller versions.
- **Verifiable tasks**: those whose answer can be checked efficiently (like factoring), or compared between two different quantum devices.
- **Scaling arguments**: show the classical cost grows faster as the system grows, not only one big instance.

**Cost matters too.** "Advantage" may be in time, energy or money. A quantum run that is faster but needs a roomful of cryogenic equipment may not win on cost ([[cost]], [[energy]]).

**Failure modes.** Weak classical baselines, cherry-picked instances, noise that trivialises the task, and claims that cannot be verified.

?? Why do classical simulations often catch up with quantum advantage claims?
- Classical computers are made of quantum parts.
- *The noise in real quantum experiments limits entanglement, which clever classical methods can exploit, and classical algorithms keep improving.
- Quantum computers get slower over time.
- The tasks are too easy to publish.
>> Noisy circuits are easier to imitate than ideal ones, and researchers respond quickly to claims.

## 5
**Landmarks.** Preskill (2012, 2018) named the target ("quantum supremacy") and the era of noisy intermediate-scale machines. Aaronson and Arkhipov (2011) proposed boson sampling as a task hard for classical computers; Bouland and colleagues (2019) gave evidence that random circuit sampling is hard to simulate. Arute and colleagues (2019) and Zhong and colleagues (2020) reported the first experiments. Kim and colleagues (2023) at IBM reported a 127-qubit "utility" experiment that classical methods then matched (Tindall and colleagues, 2024, among others). King and colleagues (2025) at D-Wave claimed advantage in simulating quantum magnets, which others contested. In October 2025 Google reported a verifiable "quantum echoes" experiment on its Willow chip and described a large speed-up over classical simulation, which is being tested.

**The harder target.** Babbush and colleagues (2021) argued that once error-correction overheads are counted, quadratic speed-ups are unlikely to yield practical advantage soon, so useful advantage will probably need larger (super-quadratic) gains: chemistry, materials and factoring ([[bqp]], [[phase-estimation]], [[shor]]).

**Open problems.**

- A *useful* advantage, not just one on a test: the next milestone.
- Verification: how to check an answer you cannot compute.
- Fairness of comparison, including energy and cost.
- The role of error correction in making claims reliable at scale ([[qec]], [[logical-qubits]]).

Open: whether and when quantum chips will do something useful that no classical computer can match, and how we would convincingly know.

?? What did Babbush and colleagues (2021) argue?
- Quadratic speed-ups will always give advantage.
- *Once error-correction overheads are counted, quadratic speed-ups are unlikely to give practical advantage soon, so larger speed-ups are needed.
- Quantum computers cannot be built.
- All claims of advantage are fraudulent.
>> Overheads make a modest speed-up unprofitable until machines are very fast and large.

@@ qft
say: The quantum Fourier transform applies the Fourier transform to a quantum state's amplitudes using only a few gates, and it exposes hidden repeating patterns through interference.
mixup: The quantum Fourier transform does not hand you the whole Fourier transform of your data. It changes the amplitudes to the transformed values, but you can only read out one random result per run, so it is useful only when the answer you want is a sharp peak, such as a period.
real: In 1994 Peter Shor, then at AT&T Bell Laboratories, showed that a quantum computer could factor large numbers in a number of steps that grows only polynomially with the number of digits. The quantum Fourier transform is the part of his method that finds the hidden repeating pattern. The same year Don Coppersmith, at IBM, described an approximate version with fewer gates, which later became the form used in practice.

## 1
Strike a tuning fork and a guitar string of the same pitch hums back. Play a messy chord and a good ear picks out the individual notes. A **Fourier transform** is a mathematical ear: given a wiggly signal, it tells you which pure tones it is made of, and how loud each is.

A **quantum Fourier transform** (QFT) does this to a quantum state. Imagine a state whose amplitudes repeat every four steps, like a drumbeat. The QFT turns the drumbeat into a spike at one place: the "tone" of the pattern. When you measure, you are most likely to see that spike, and from it you can work out the beat.

That is the trick that lets a quantum computer find hidden repeating patterns, and it is why the QFT sits inside the famous algorithm for breaking certain kinds of encryption.

?? What does a Fourier transform tell you about a signal?
- Its total length.
- *Which pure tones, or repeating patterns, it is made of.
- Its loudest moment only.
- Its colour.
>> It converts a signal in time or position into a list of the frequencies it contains.

## 2
The **quantum Fourier transform** acts on $n$ qubits, which hold $N = 2^n$ amplitudes, and replaces them with their Fourier transform. A basis state $|j\rangle$ goes to a blend of all states, with a phase that depends on $j$ and $k$:

$$|j\rangle \;\mapsto\; \frac{1}{\sqrt N}\sum_{k=0}^{N-1} e^{2\pi i\, jk/N}\,|k\rangle.$$

It is the [[fourier|Fourier transform]] done on amplitudes. It is a [[unitary]] operation, so it is reversible; the inverse QFT undoes it.

**The speed-up.** A classical fast Fourier transform on $N = 2^n$ numbers takes about $n\,2^n$ steps. The QFT uses only about $n^2/2$ gates, which is exponentially fewer. But the numbers stay inside the quantum state, and reading them out is limited.

**What it is used for.** It turns a state with a hidden period into one with peaks at multiples of $N/\text{period}$. Measuring gives one of those peaks, and a little arithmetic reveals the period. That is the heart of Shor's algorithm ([[shor]]) and of [[phase-estimation]].

**What it is not.** It is not a faster way to compute Fourier transforms of ordinary data: loading $N$ numbers takes about $N$ steps, and reading all the output takes about $N$ runs ([[data-encoding]]).

**How to think about it.** It uses [[interference]]: contributions with the wrong phase cancel and the ones that line up pile onto the right frequency. It is built from a short, regular [[quantum-circuits|circuit]]: a Hadamard on each qubit and a ladder of controlled phase rotations.

?? Why is the QFT not a general way to speed up Fourier analysis of ordinary data?
- It is slower than a classical transform on all inputs.
- *Loading the data in and reading all the output out cost about as much as the classical transform.
- It uses too few qubits.
- It only works on music.
>> The gain is inside the quantum computer; the input and output steps are the bottleneck.

## 3
**Two qubits by hand.** For $N = 4$, the QFT matrix is $\frac12$ times a grid of powers of $i$ (since $e^{2\pi i/4} = i$):

$$F_4 = \frac12\begin{pmatrix} 1&1&1&1\\ 1&i&-1&-i\\ 1&-1&1&-1\\ 1&-i&-1&i \end{pmatrix}.$$

**Example 1.** Apply it to $|1\rangle$, the column $(0,1,0,0)$. The result is the second column: $\frac12(1, i, -1, -i)$. Every outcome has probability $1/4$: a single sharp input becomes a spread-out wave.

**Example 2: a hidden period.** Take the state $\frac{1}{\sqrt2}(|0\rangle + |2\rangle)$, which repeats every 2 steps among 4 positions: amplitudes $(1, 0, 1, 0)/\sqrt2$. Output amplitude $k$:

$$\frac{1}{2}\cdot\frac{1}{\sqrt2}\,(1 + i^{2k}) = \frac{1}{2\sqrt2}\,(1 + (-1)^k).$$

- $k = 0$: $\frac{2}{2\sqrt2} = \frac1{\sqrt2}$; $k = 1$: $0$; $k = 2$: $\frac1{\sqrt2}$; $k = 3$: $0$.

Peaks at 0 and 2, spaced $N/\text{period} = 4/2 = 2$ apart.

**Example 3 (eight positions).** A state that repeats every 4 steps among 8, $(1,0,0,0,1,0,0,0)/\sqrt2$, becomes four equal peaks at $k = 0, 2, 4, 6$, each with probability $1/4$. Measuring gives one of them. Two different results generally pin down the period.

**Gate count.** For $n$ qubits: $n$ Hadamards plus $n(n-1)/2$ controlled phase gates, plus some swaps. For $n = 30$: $30 + 435 = 465$ gates, against roughly $30 \times 2^{30} \approx 3 \times 10^{10}$ steps for a classical FFT on a billion numbers.

?? In Example 3, why does measuring give only one of the peaks, and what does that tell you?
- It gives all peaks at once.
- *Each run returns one random peak, and a few runs reveal the spacing and therefore the period.
- It returns the original state.
- It always returns zero.
>> The peaks are spaced $N$ divided by the period, so the spacing reveals the period.

## 4
**The circuit.** For each qubit from the most significant down: apply a Hadamard, then controlled phase rotations $R_k = \mathrm{diag}(1, e^{2\pi i/2^k})$ from each lower qubit, with angles halving each step; finish by reversing the order of the qubits.

```python
from math import pi
from qiskit import QuantumCircuit

def qft(n):
    qc = QuantumCircuit(n)
    for j in reversed(range(n)):
        qc.h(j)
        for k in range(j):
            qc.cp(pi / 2 ** (j - k), k, j)       # controlled phase, halving angles
    for i in range(n // 2):
        qc.swap(i, n - 1 - i)                    # fix qubit order
    return qc
```

**Practical points.**

- **Approximate QFT** (Coppersmith, 1994): drop the controlled rotations with tiny angles. For $n$ qubits keeping about $\log n$ rotations per qubit gives almost the same result with far fewer gates. On noisy hardware this is the form that fits.
- **Depth and connectivity**: the circuit needs every qubit to talk to every other, so on a chip with limited wiring it needs many swaps ([[transpiling]]).
- **Semi-classical QFT** (Griffiths and Niu, 1996): measure qubits one at a time and use the results to set later rotations, so only one qubit is needed at the end.
- **Inverse QFT**: just the circuit reversed with negated angles; phase estimation uses this.
- **Arithmetic in Fourier space**: adders built from the QFT use fewer qubits than ordinary adders (Draper, 2000).

**Testing.** On a simulator, check the output against a classical FFT on small $n$ ([[statevector-sim]]); watch for qubit-order mismatches.

**Failure modes.** Small-angle gates that hardware cannot apply precisely, errors that build up across hundreds of controlled gates, and confusing the QFT with a general speed-up ([[error-mitigation]], [[quantum-gates]]).

?? Why is the approximate QFT useful on noisy hardware?
- It adds extra gates.
- *It drops tiny-angle gates, which barely change the output but cost errors, leaving a shorter circuit.
- It measures twice as often.
- It needs more qubits.
>> Removing small rotations shortens the circuit with little loss of accuracy.

## 5
**Origins.** The Fourier idea in quantum algorithms goes back to Simon (1994) and Shor (1994, journal version 1997). Coppersmith (1994) gave the approximate QFT, and Kitaev (1995) linked such transforms to estimating phases ([[phase-estimation]]). Hales and Hallgren (2000) showed how to carry out the transform with an accuracy that suits period finding without needing powers of two.

**What the QFT powers.** Shor's factoring and discrete logarithms ([[shor]]); phase estimation, and with it quantum chemistry on error-corrected machines; the hidden-subgroup family of problems, of which period finding is the simplest case. Beyond these, extensions to non-abelian groups, which would cover graph isomorphism and some lattice problems, have not yet yielded efficient algorithms.

**The classical echo in machine learning.** Fourier transforms have also come into classical AI: Lee-Thorp and colleagues (2021) replaced attention in a transformer layer with a plain Fourier transform and kept most of the accuracy at much higher speed (FNet) ([[attention]], [[transformer]]).

**Open problems.**

- **Cheaper QFT for error-corrected machines**: small-angle rotations need many error-corrected gates, so research cuts their cost.
- **New uses**: the QFT remains a key building block for future algorithms, but finding problems where the output is a sharp peak and the input is cheap to prepare is hard ([[bqp]]).
- **Classical competition**: dequantisation results show that some Fourier-based quantum speed-ups need special data access ([[data-encoding]]).

Open: whether the hidden-subgroup approach can be extended to new, useful problems beyond period finding.

?? What did Coppersmith's 1994 approximate QFT contribute?
- A way to avoid Fourier transforms.
- *A cheaper version of the QFT that drops tiny rotations, making it practical for real circuits.
- A new kind of qubit.
- A method for classical sorting.
>> Dropping tiny-angle gates cuts the gate count with little loss of accuracy.

@@ phase-estimation
say: Phase estimation reads out a hidden number, an eigenvalue's phase, from a quantum operation, and it is the step inside both Shor's algorithm and precise quantum chemistry.
mixup: Phase estimation is not the same as measuring a qubit's phase directly. A phase cannot be read from a single qubit; the routine copies it into a register of counting qubits as binary digits, using controlled repeats of the operation and an inverse Fourier transform.
real: In 2005 Alan Aspuru-Guzik, Anthony Dutoi, Peter Love and Martin Head-Gordon published in Science a study showing, by simulating a quantum computer on an ordinary one, that phase estimation could compute the energies of small molecules to chemical accuracy. In 2010 Benjamin Lanyon and colleagues ran a small version on a photonic quantum computer, finding the energy of the hydrogen molecule to high precision. It was one of the first laboratory demonstrations of quantum chemistry by this route.

## 1
Imagine a spinning wheel inside a closed box. You cannot look at it, but you can give the box a gentle nudge that makes the wheel turn a fixed fraction of a full turn each time. You want to know that fraction.

One way: nudge once, peek, nudge twice, peek, nudge four times... Each time you double the number of nudges, the wheel's hidden position moves twice as far, so small differences in the fraction pile up and become easy to see. From a short list of these peeks you can write the fraction as a binary number, one digit per peek.

**Phase estimation** does something like this with a quantum operation. The "fraction of a turn" is the hidden number, called the phase. The routine uses the doubling trick to read it off, digit by digit, onto a small set of qubits.

?? What is phase estimation trying to find?
- The temperature of the chip.
- *A hidden number, the phase (fraction of a turn) that a quantum operation applies to a special state.
- The number of gates in a circuit.
- A password.
>> It reads out the phase as binary digits on counting qubits.

## 2
Many quantum operations $U$ have special states, **eigenvectors**, that they leave unchanged except for a phase ([[eigen]]):

$$U|u\rangle = e^{2\pi i\varphi}\,|u\rangle,$$

where $\varphi$ is a number between 0 and 1. The phase belongs to an eigenvalue of the operation. **Phase estimation** finds $\varphi$.

**The recipe.**

1. Put $t$ counting qubits into an equal blend with Hadamard gates.
2. Use counting qubit $j$ to control $U^{2^j}$ applied to $|u\rangle$. This kicks the phase into the counting qubits, each carrying a different multiple of $\varphi$.
3. Apply the inverse [[qft|quantum Fourier transform]] to the counting qubits.
4. Measure them. The binary number you read is $\varphi$ to $t$ binary digits.

**Why it matters.** If $U = e^{-iHt}$ for a molecule's energy operator $H$, then $\varphi$ gives the energy, so phase estimation is the route to precise chemistry ([[quantum-simulation]]). In Shor's algorithm, $U$ multiplies numbers modulo $N$, and its phase reveals the period that leads to the factors ([[shor]]).

**What it is not.** It needs the input to be (close to) an eigenstate, and it needs long, clean circuits. It is not a method for noisy chips.

**How to think about it.** It is the precise cousin of [[vqe]]. VQE tunes a trial state by trial and error on today's noisy hardware; phase estimation reads the answer directly, using many more gates, and so waits for error-corrected machines ([[qec]]). It rests on the [[qft]] and on [[interference]].

?? What are the inputs to phase estimation?
- Only a list of random numbers.
- *A quantum operation $U$ and a state that is (close to) one of its eigenvectors.
- A classical database.
- A trained neural network.
>> The routine reads the phase that $U$ applies to its eigenstate.

## 3
**An exact case, by hand.** Let $U$ be the $T$ gate: $T|1\rangle = e^{i\pi/4}|1\rangle$. Since $e^{i\pi/4} = e^{2\pi i/8}$, the phase is $\varphi = 1/8 = 0.001$ in binary.

Use $t = 3$ counting qubits.

- Counting qubit 0 controls $T^1$, qubit 1 controls $T^2$, qubit 2 controls $T^4$. In total $1 + 2 + 4 = 7$ applications of $T$.
- Before the inverse QFT, the counting register holds a wave with frequency $\varphi$: amplitudes $\frac{1}{\sqrt8}\,e^{2\pi i\,\varphi k}$ for $k = 0, \dots, 7$.
- The inverse QFT turns that wave into a single peak at $m = \varphi \times 8 = 1$.
- Measuring gives $001$ with certainty, which means $\varphi = 1/8$.

**An inexact case.** Take $\varphi = 1/3 = 0.0101\ldots$ in binary, which does not fit exactly in 3 bits. The probability of each outcome $m/8$ is

| Outcome $m$ | Estimate $m/8$ | Probability |
|---|---|---|
| 2 | 0.250 | 0.175 |
| 3 | 0.375 | 0.688 |
| others | | 0.137 |

The best 3-bit guess, $3/8$, comes out about 69% of the time. In general, the nearest estimate has probability at least $4/\pi^2 \approx 0.405$, and more qubits plus a few extra digits push the success chance towards 1.

**Cost.** Getting $t$ digits needs $2^t - 1$ uses of $U$. Each extra digit doubles the cost: to reach error $\epsilon$ you need about $1/\epsilon$ uses of $U$. Compare simple averaging, which needs about $1/\epsilon^2$ shots ([[expectation-values]]).

?? In the exact example, why does the register measure 001?
- It is random.
- *The phase is exactly 1/8, so the inverse QFT concentrates all the amplitude on $m = 1$ out of 8.
- Because T is the identity.
- Because three qubits always give 001.
>> A phase that fits exactly in three binary digits gives a perfectly sharp peak.

## 4
```python
from math import pi
from qiskit import QuantumCircuit

def qpe_T(t=3):
    qc = QuantumCircuit(t + 1, t)
    qc.x(t)                                   # target qubit in the eigenstate |1>
    qc.h(range(t))                            # counting qubits in equal blend
    for j in range(t):
        qc.cp(pi / 4 * 2 ** j, j, t)          # controlled-T^(2^j): phase pi/4 * 2^j
    qc.append(qft_gate(t).inverse(), range(t))  # inverse QFT on the counting qubits
    qc.measure(range(t), range(t))
    return qc                                 # expect '001' read as binary 1 -> phase 1/8
```

**Design choices and costs.**

- **Controlled powers of $U$**: for a molecule, $U = e^{-iHt}$ is built by Trotter steps or by more efficient "qubitisation" methods. The cost of the high powers dominates ([[quantum-circuits]]).
- **Iterative phase estimation** (Kitaev): use just one counting qubit, reused, with classical feedback between rounds. Much less hardware, slower.
- **Eigenstate preparation**: you need a good starting guess. If it overlaps the true ground state with probability $|c|^2 = 0.9$, phase estimation returns the ground energy 90% of the time, and otherwise another energy.
- **Precision and units**: if $U = e^{-iHt}$, then $\varphi = -Et/2\pi$ (mod 1), so choose $t$ small enough that the energies of interest do not wrap round.
- **Resource estimates**: error-corrected machines with thousands of logical qubits and enormous numbers of $T$ gates are needed for useful molecules ([[logical-qubits]], [[qec]]).

| Method | Machine needed | Precision scaling |
|---|---|---|
| [[vqe]] | noisy, today | $1/\sqrt N$ shots, plus optimiser noise |
| Phase estimation | error-corrected | $1/N$ ("Heisenberg limit") |

**Failure modes.** A starting state with too little overlap, errors that accumulate across the long circuit, energies that alias when the time step is too large, and precision bought at a price too high in $T$ gates.

?? Why must you prepare a good starting state for phase estimation of a ground-state energy?
- Because the circuit has no gates.
- *The output is the energy of whichever eigenstate it lands on, with probability given by the overlap with the starting state.
- Because the state is measured first.
- Because the QFT needs it.
>> A poor guess means a low chance of reading the ground-state energy.

## 5
**History.** Kitaev (1995) introduced phase estimation in a paper on the abelian stabiliser problem, and Cleve, Ekert, Macchiavello and Mosca (1998) gave the standard version using the QFT. Abrams and Lloyd (1999) saw that it could find energies of quantum systems. Aspuru-Guzik and colleagues (2005) showed how this could work for molecules, and Lanyon and colleagues (2010) ran a small case on a photonic machine.

**The state-preparation debate.** Lee and colleagues (2023) examined the claim that quantum computers will give exponential advantage in ground-state chemistry. They found that the evidence is thin: good classical methods work well for many molecules, and it is not clear that the starting states needed for phase estimation can be prepared cheaply for the hardest cases. Advantage may exist for some strongly correlated systems, but that is not yet established ([[quantum-advantage]], [[bqp]]).

**Cheaper and gentler versions.** Lin and Tong (2022) gave methods to estimate ground energies at the Heisenberg limit with shallower circuits, suited to "early fault-tolerant" machines. Resource estimates for large molecules, such as the iron-molybdenum cofactor of nitrogenase (Reiher and colleagues, 2017), have fallen by orders of magnitude as algorithms for the high powers of $U$ improved.

**Open problems.**

- **Preparing good eigenstate guesses**, perhaps with classical machine learning or variational methods ([[vqe]], [[ai-for-quantum]]).
- **Fewer T gates** for the controlled evolutions.
- **Error-corrected hardware** at scale: phase estimation needs error-corrected machines, which are arriving slowly.

Open: which molecules and materials will really benefit, and whether classical methods will keep pace.

?? What did Lee and colleagues (2023) examine?
- Whether chemistry can be done on a laptop at all.
- *The evidence for an exponential quantum advantage in ground-state chemistry, including the problem of preparing good starting states.
- How to cool qubits.
- How to build a photonic chip.
>> They found the case for broad exponential advantage is not yet established.

@@ grover
say: Grover's search finds a marked item among N unsorted ones in about the square root of N steps, by repeatedly boosting the right answer's amplitude and shrinking the others.
mixup: Grover's search does not check all items at once and it is not exponentially fast. It gives a square-root speed-up, which is proven to be the best possible for unstructured search, and each step is costly, so useful gains need very large, error-corrected machines.
real: Lov Grover of Bell Laboratories published his search algorithm in 1996, at the ACM Symposium on the Theory of Computing, with the title "A fast quantum mechanical algorithm for database search". One reason it drew attention is its effect on encryption: for a block cipher such as AES, searching all keys of length 128 bits would take about 2 to the power 128 tries classically but about 2 to the power 64 quantum steps, which is why security advice for the quantum era favours keys of 256 bits.

## 1
You have a row of a million closed boxes. One holds a prize. With no clue, you open them one at a time, and on average you open half a million before you find it.

Grover found a quantum way to do much better. Instead of opening boxes, the algorithm starts with every box equally "likely", and then does a short, repeated move: it quietly marks the winning box, then nudges everything so that the marked box's chance grows a bit and the others shrink a bit. After about a thousand rounds, not half a million, the prize is very likely to be the one you see.

Each round is like pushing a swing at the right moment: a small push, repeated in rhythm, builds up a big swing. Push too many times and the swing comes back down.

?? What does each Grover round do to the marked item's chance?
- Makes it zero.
- *Raises it a little, while lowering the chances of the others.
- Leaves it unchanged.
- Makes all items equally likely.
>> Repeating the boost in rhythm steadily builds up the winning answer.

## 2
**Grover's search** finds one item that satisfies a test, among $N$ possibilities with no helpful structure, using about $\tfrac{\pi}{4}\sqrt N$ rounds. A classical computer needs about $N/2$ checks on average.

**One round has two steps.**

1. **Oracle**: flip the sign of the marked item's amplitude. This marks it without revealing it.
2. **Diffusion**: reflect all amplitudes about their average. Because the marked one is now below average, it is thrown above, and grows.

Both steps use [[interference]]: the marked amplitude adds up, while the others partly cancel. The circuit for one round is short, and the algorithm repeats it about $\sqrt N$ times ([[quantum-circuits]]).

**What it is.** The quantum version of unstructured [[search]]: the same problem, the same "try and test" idea, in about the square root of the steps.

**What it is not.**

- Not exponential: $\sqrt N$ is still large, and Bennett and colleagues proved no quantum algorithm can do better for black-box search.
- Not a general database engine: loading $N$ items takes $N$ steps ([[data-encoding]]).
- Not safe to over-run: after the best number of rounds, more rounds make the answer *less* likely.

**Where you meet it.** As a building block: speeding up brute-force search for keys, for solutions to puzzles, and as part of other methods, such as counting solutions. Its overheads mean real-world gains need large, error-corrected machines.

**How to think about it.** Grover shows what quantum computers can do for a problem with no structure: a modest, proven speed-up. Compare [[shor]], which exploits structure and gets far more ([[bqp]]).

?? What is the approximate number of Grover rounds for $N = 1{,}000{,}000$ items?
- 500,000
- 1,000,000
- *About 785
- 3
>> $\tfrac{\pi}{4}\sqrt{10^6} \approx 785$.

## 3
**The smallest case, by hand: $N = 4$, one marked item.** Amplitudes start equal: $(\tfrac12, \tfrac12, \tfrac12, \tfrac12)$. Suppose item 3 is marked.

- **Oracle**: flip its sign: $(\tfrac12, \tfrac12, \tfrac12, -\tfrac12)$.
- **Average** of the four numbers: $\tfrac14(\tfrac12 + \tfrac12 + \tfrac12 - \tfrac12) = \tfrac14$.
- **Diffusion** (reflect each amplitude about the average: new $= 2 \times \text{avg} - \text{old}$): $2 \times \tfrac14 - \tfrac12 = 0$ for the first three, and $2 \times \tfrac14 + \tfrac12 = 1$ for the marked one.
- Result: $(0, 0, 0, 1)$. One round gives the answer with certainty.

**$N = 8$, one marked item.** The angle $\theta$ satisfies $\sin\theta = 1/\sqrt8 = 0.354$, so $\theta \approx 0.361$ radians. After $k$ rounds the chance of the marked item is $\sin^2((2k+1)\theta)$.

| Rounds $k$ | $(2k+1)\theta$ | Chance of marked item |
|---|---|---|
| 0 | 0.361 | 12.5% |
| 1 | 1.084 | 78.1% |
| 2 | 1.807 | 94.5% |
| 3 | 2.530 | 33.0% |

Two rounds is best. A third round makes things worse: **overshoot**.

**Best number of rounds:** $k \approx \frac{\pi}{4\theta} - \frac12$, which for $N = 8$ is $2.17 - 0.5 \approx 1.7$, so 2.

**If you do not know how many items are marked** ($M$ of them), the best count is about $\tfrac{\pi}{4}\sqrt{N/M}$. Boyer and colleagues (1998) gave a method that works without knowing $M$.

?? In the $N = 8$ example, why do you stop after 2 rounds and not continue?
- The circuit runs out of qubits.
- *The marked item's amplitude overshoots and its chance falls after the best number of rounds.
- Two rounds always finds everything.
- The oracle stops working.
>> The amplitude rotates towards the answer and then past it, so the chance rises and then falls.

## 4
```python
import numpy as np
def grover(N, marked, rounds):
    amp = np.ones(N) / np.sqrt(N)
    for _ in range(rounds):
        amp[marked] *= -1                  # oracle: flip the sign of the marked item
        amp = 2 * amp.mean() - amp         # diffusion: reflect about the mean
    return amp ** 2                        # probabilities

p = grover(1024, marked=137, rounds=25)    # (pi/4)*sqrt(1024) is about 25
print(p[137])                              # close to 1
```

**Circuit costs.**

- **Oracle**: the expensive part. It must test a candidate (for example, "does this key decrypt the message?") inside the quantum circuit, in reversible form.
- **Diffusion**: Hadamards, a multi-controlled phase flip, Hadamards.
- **Qubits**: $\log_2 N$ for the search register plus ancilla qubits for the oracle.

**Real-world numbers.**

- **AES key search**: Grassl and colleagues (2016) estimated the quantum circuits needed to run Grover against AES; the counts are huge, and the search cannot be sped up by running many copies, because the $\sqrt N$ steps are sequential (Zalka, 1999, showed that the best way to use several machines is to split the search space, which speeds the search up only by the square root of the number of machines).
- **Break-even**: a quadratic speed-up pays off only when quantum steps are not much slower than classical ones. With error correction, steps may be a million times slower; then problems must be very large ([[bqp]]).
- **Amplitude amplification**: a generalisation that boosts any algorithm's success probability quadratically faster, used in quantum counting and Monte Carlo estimation.

**Failure modes.** Stopping at the wrong number of rounds, an oracle that costs more than the search saves, noise ruining the long sequence of rounds ([[error-mitigation]], [[qec]]).

?? Why can't you speed up Grover's search just by running many quantum computers side by side?
- Quantum computers cannot be copied.
- *The $\sqrt N$ rounds are sequential, and extra machines can only split the search space, which speeds it up by just the square root of their number.
- It is illegal.
- They would all find different answers.
>> Zalka showed that dividing the space is the best parallel strategy, so the gain is only a square-root factor.

## 5
**Optimality.** Bennett, Bernstein, Brassard and Vazirani (1997) proved that any quantum algorithm for black-box search needs on the order of $\sqrt N$ queries, so Grover's algorithm is optimal. Zalka (1999) showed that it is exactly optimal in the constant. This is why NP-complete problems are not expected to be solved quickly by search alone ([[bqp]], [[complexity]]).

**Practical doubts.** Babbush and colleagues (2021) argued that once the overhead of error correction is counted, a quadratic speed-up is unlikely to give a practical advantage for a long time: each quantum step is so much slower and costlier than a classical one that the problem must be enormous. They suggested focusing on algorithms with much larger speed-ups. Campbell, Khurana and Montanaro (2019) examined applying Grover-style search to constraint satisfaction problems and found the gains diminished by overheads ([[csp]], [[sat]]).

**Cryptography.** Grover halves the effective length of a symmetric key, so AES-128 behaves like 64-bit security against a quantum attacker and AES-256 like 128-bit. Hash functions are similarly affected. The advice to move to larger keys is simple; the harder migration is replacing public-key systems that Shor's algorithm breaks outright ([[crypto]], [[shor]]).

**Related ideas.** Quantum walks, amplitude estimation (quadratic gains for Monte Carlo and sampling) and quantum speed-ups for dynamic programming and graph problems share Grover's engine.

Open: whether any application with a quadratic speed-up will be worthwhile on real machines, and how large an error-corrected machine must be before Grover beats the best classical hardware.

?? What did Zalka (1999) show about Grover's algorithm?
- It is useless.
- *Grover's $\tfrac{\pi}{4}\sqrt N$ is optimal even in the constant, and parallel machines gain only a square-root factor.
- It runs in constant time.
- It needs no oracle.
>> The algorithm cannot be beaten for black-box search, even slightly.

@@ vqe
say: The variational quantum eigensolver is a hybrid method that tunes a parameterised circuit until it reaches a molecule's lowest energy.
mixup: VQE does not tell you the energy by running the circuit once. It needs thousands of runs per step to estimate the energy, and it gives only an upper bound that is as good as the circuit's shape allows. So far it has not beaten the best classical chemistry methods.
real: In 2014 Alberto Peruzzo and colleagues, working with Jeremy O'Brien's group, reported in Nature Communications the first variational eigensolver, on a photonic chip. It found the ground-state energy of the helium hydride ion HeH+. In 2017 Abhinav Kandala and colleagues at IBM ran the method on a superconducting processor for hydrogen, lithium hydride and beryllium hydride, and Google's team ran larger Hartree-Fock calculations in 2020.

## 1
A river always runs to the lowest place it can reach. A molecule behaves much the same: left alone, its electrons settle into the arrangement with the lowest energy, called the ground state. That energy tells chemists how strongly atoms bond, how fast reactions go and what a material will do. The trouble is that finding it for anything bigger than a small molecule is very hard on ordinary computers.

VQE is a guess-and-improve method. The quantum chip prepares a guessed arrangement and measures its energy. An ordinary computer then nudges the guess, and the chip tries again. Each time, the energy goes a little lower. When it stops falling, you have your best estimate of the lowest energy.

One handy rule makes this safe: no guess can ever have *lower* energy than the true ground state, so lower always means better.

?? Why does VQE keep lowering the measured energy?
- Because lower numbers are easier to print.
- *No guess can go below the true ground-state energy, so a lower energy is always a better guess.
- Because the chip is cooled.
- Because molecules like noise.
>> The variational principle makes the lowest energy found a safe upper bound.

## 2
**VQE** finds the lowest eigenvalue of an energy operator (the Hamiltonian $H$) by trial and error:

1. **Choose a circuit shape** with adjustable angles $\boldsymbol\theta$, an [[ansatz]].
2. **Prepare** the state $|\psi(\boldsymbol\theta)\rangle$ on the chip.
3. **Measure** the energy $E(\boldsymbol\theta) = \langle\psi|H|\psi\rangle$ by repeating many shots ([[expectation-values]]).
4. **Update** the angles with a classical optimiser, and repeat ([[hybrid-loop]], [[optimisers]]).

**Why it works.** The **variational principle** says $E(\boldsymbol\theta) \ge E_0$, the true ground-state energy, for every choice of angles. So minimising $E$ can only approach $E_0$ from above. A molecule's lowest energy is the smallest eigenvalue of its energy operator ([[eigen]]).

**Why it is used.** It needs only short circuits, which noisy chips can run, unlike [[phase-estimation]], which needs error correction.

**Where you meet it.** Chemistry teams use it on small molecules as a testbed, such as hydrogen, lithium hydride and beryllium hydride. It is one way of simulating nature on today's noisy machines ([[quantum-simulation]]). Applications target [[materials-discovery]] and drug design.

**What it is not.** It has not yet beaten the best classical chemistry methods. Whether it ever will on a useful problem is open.

**How to think about it.** It is [[gradient-descent]] with a quantum model, where the "loss" is a physical energy. Its limits come from the ansatz (can it represent the answer?), the optimiser (can it find the angles?), the shots (is the energy precise enough?) and noise.

?? What does the variational principle guarantee?
- The circuit has no noise.
- *Any trial state's energy is at least the true ground-state energy.
- The optimiser always finds the minimum.
- The molecule is stable.
>> Energy can approach the ground state from above but never go below it.

## 3
**A one-qubit VQE by hand.** Let the "molecule" have energy operator $H = Z + 0.5\,X$. Its true lowest energy is $-\sqrt{1 + 0.25} = -1.118$.

Trial circuit: $R_y(\theta)|0\rangle$. Its measured expectations are $\langle Z\rangle = \cos\theta$ and $\langle X\rangle = \sin\theta$, so

$$E(\theta) = \cos\theta + 0.5\sin\theta.$$

| $\theta$ | $\cos\theta$ | $\sin\theta$ | $E(\theta)$ |
|---|---|---|---|
| 0 | 1 | 0 | 1.000 |
| $\pi \approx 3.142$ | -1 | 0 | -1.000 |
| 3.2 | -0.998 | -0.058 | -1.027 |
| 3.6 | -0.897 | -0.443 | -1.118 |

The energy never goes below $-1.118$, the true value, and the best angle is $\theta^\ast = \pi + \arctan(0.5) \approx 3.605$. Starting from $\theta = \pi$ (a natural guess), the optimiser improves from $-1.000$ to $-1.118$.

**On the chip.** Each energy needs two kinds of measurement: $Z$ runs for $\langle Z\rangle$, and $X$ runs for $\langle X\rangle$, each repeated, say, 1,000 times.

**A real molecule.** The hydrogen molecule in the smallest basis reduces to a two-qubit operator with a handful of terms and a ground-state energy near $-1.137$ Hartree at its usual bond length; a circuit with a single adjustable angle can capture it. Bigger molecules need many angles and many terms: the number of terms grows roughly as the fourth power of the number of orbitals.

?? In the example, why can the measured energy never reach below $-1.118$?
- The chip refuses to go lower.
- *$-1.118$ is the true ground-state energy and no trial state can have less energy.
- The optimiser stops at zero.
- The angle has a limit.
>> The variational principle sets the true lowest energy as a floor.

## 4
```python
from qiskit.circuit.library import EfficientSU2
from qiskit.quantum_info import SparsePauliOp
from qiskit_algorithms import VQE
from qiskit_algorithms.optimizers import COBYLA
from qiskit.primitives import Estimator

H = SparsePauliOp.from_list([("Z", 1.0), ("X", 0.5)])      # toy energy operator
ansatz = EfficientSU2(1, reps=1)                          # hardware-efficient shape
vqe = VQE(Estimator(), ansatz, COBYLA(maxiter=100))
result = vqe.compute_minimum_eigenvalue(H)
print(result.eigenvalue)                                  # close to -1.118
```

**The pipeline for a real molecule.**

1. A classical chemistry package computes the molecule's integrals (PySCF, via Qiskit Nature or PennyLane).
2. A **mapping** (Jordan-Wigner, Bravyi-Kitaev, parity) turns electron operators into qubit operators, giving a sum of Pauli strings.
3. Choose an **ansatz**: chemistry-inspired (UCCSD), hardware-efficient, or adaptive (ADAPT-VQE, Grimsley and colleagues, 2019).
4. **Estimate the energy** with grouped measurements ([[expectation-values]]), apply error mitigation ([[error-mitigation]]).
5. **Optimise** with a noise-tolerant method.

**Typical numbers.** Chemical accuracy is about 1.6 milliHartree. A small molecule may need tens of qubits, hundreds of Pauli terms, and tens of thousands of shots per energy.

**Failure modes.**

- **Barren plateaus** for large, random ansätze ([[barren-plateaus]]).
- **Local minima** and noisy landscapes.
- **Measurement cost**: the number of shots can be prohibitive.
- **Ansatz error**: the circuit cannot represent the true state, so the answer is too high.
- **Noise**: biases the energy, possibly below the true value, breaking the variational guarantee (error-mitigated results have error bars).

?? Why can noise even push a measured VQE energy below the true ground-state energy?
- Noise lowers the temperature.
- *The variational guarantee holds for an ideal chip; noise and estimation error in practice can bias the measured value either way.
- The molecule has changed.
- It never can.
>> The floor applies to exact energies, not to noisy estimates from a real device.

## 5
**Origins and reviews.** Peruzzo and colleagues (2014) and McClean and colleagues (2016) established VQE. Kandala and colleagues (2017) ran it on superconducting hardware. Tilly and colleagues (2022) wrote a thorough review of methods and best practices. Grimsley and colleagues (2019) introduced ADAPT-VQE, which grows the circuit one operator at a time to keep it short.

**Barriers.**

- **Hard to train.** Bittel and Kliesch (2021) proved that training variational circuits is NP-hard in general; McClean and colleagues (2018) found barren plateaus ([[barren-plateaus]]).
- **Measurement cost.** Gonthier and colleagues (2022) argued that the measurements needed for practical molecules could be prohibitive without better methods.
- **Classical competition.** Classical methods, such as coupled cluster and DMRG, solve many molecules accurately; Lee and colleagues (2023) found little evidence so far of exponential quantum advantage for ground-state chemistry in general.

**Where it might still matter.** Strongly correlated systems, hybrid approaches that use the quantum chip only for the hard core of a larger classical calculation, and quantum-centric workflows with supercomputers ([[quantum-cloud]]). AI is also being used to design ansätze, initialise parameters and speed the loop ([[ai-for-quantum]]).

**Open problems.** Better ansätze, good starting points, fewer shots, noise-resilient estimators, and a clear target problem where VQE beats classical methods.

Open: beating classical chemistry methods with VQE has not yet happened, and it is unclear whether it will before error-corrected machines using [[phase-estimation]] arrive.

?? What did Bittel and Kliesch (2021) show?
- VQE is always easy.
- *Training variational quantum circuits is NP-hard in general.
- VQE is exact.
- It needs no classical optimiser.
>> Some instances are computationally hard to optimise, whatever method is used.

@@ qaoa
say: QAOA is a hybrid method for scheduling, routing and other optimisation problems that alternates a step that scores answers with a step that mixes them, tuning an angle for each.
mixup: QAOA does not guarantee the best answer, and it has not been shown to beat good classical solvers. It gives better answers as you add layers, but each layer makes the circuit longer and noisier on real hardware.
real: Edward Farhi, Jeffrey Goldstone and Sam Gutmann, at MIT and Northeastern University, proposed QAOA in 2014. They showed that on the problem of cutting a network of nodes into two groups to cut as many links as possible, with each node linked to exactly three others, the simplest version guaranteed a cut at least 0.6924 of the best possible. The classical method of Goemans and Williamson (1995) guaranteed 0.878, so the first result was a starting point, not a victory.

## 1
You must split a party of guests into two tables so that as many pairs of people who dislike each other as possible end up at different tables. That is a **cut** problem: each feud is a link, and you score a point whenever a feud is split across tables. With a handful of guests you can try everything. With hundreds, the number of ways to seat them is astronomical.

QAOA is a quantum recipe for such problems. It works in repeated rounds. In each round, it first gives each possible seating a twist that depends on how good it is (the "scoring" step). Then it shakes everything together a little (the "mixing" step), so that good seatings start to stand out. After a few rounds, you measure, and good seatings are more likely to come up.

The two knobs in each round, how strong the twist and the shake are, are set by an ordinary computer that tries out settings.

?? What are the two steps that QAOA alternates?
- Reading and writing.
- *Scoring each answer with a phase, and mixing the answers.
- Heating and cooling.
- Training and testing.
>> The scoring step marks good answers and the mixing step lets amplitude flow between answers.

## 2
**QAOA** (the Quantum Approximate Optimisation Algorithm) tackles problems where you pick among many yes/no choices to make a score as high (or low) as possible: scheduling, routing, resource allocation and the cut problem called MaxCut. It targets the same kind of constraint and scheduling problems as the classical solvers ([[csp]], [[solvers]]).

**The circuit.** Start with every qubit in an equal blend, which represents all possible answers at once. Then repeat $p$ times:

1. **Cost layer**: apply a phase $e^{-i\gamma\, C}$ that depends on each answer's score $C$. Better answers get a different phase (angle $\gamma$).
2. **Mixer layer**: apply rotations $e^{-i\beta\, B}$ on every qubit (angle $\beta$), letting amplitude move between answers.

At the end, measure. The angles $(\gamma_1, \beta_1, \ldots, \gamma_p, \beta_p)$ are tuned in a [[hybrid-loop]], so QAOA is an [[ansatz|parameterised circuit]] with a special structure, $2p$ angles in total.

**Why it is attractive.** It is shallow for small $p$, so it can run on noisy chips. With $p \to \infty$ it can approach the exact answer (it mimics a slow change from an easy problem to the target, as in [[quantum-annealing]]).

**What it is not.** It is not proven to beat classical optimisers, and it is an approximation method: it returns good answers with some probability, not the best answer for certain.

**How to think about it.** Take the loop of [[vqe]] but replace the molecule by a scoring function you write yourself. Everything that applies there (shots, optimisers, plateaus) applies here. It is a quantum cousin of local search and annealing, where the circuit explores answers by interference instead of by random moves.

?? How many angles does a QAOA circuit with $p$ layers have?
- $p$
- *$2p$, one cost angle and one mixer angle per layer
- $p^2$
- Only one
>> Each layer has its own $\gamma$ and $\beta$.

## 3
**MaxCut on a triangle, by hand.** Three nodes, three links (each pair linked). A cut puts nodes into two groups $A$ and $B$ and scores one point for every link with ends in different groups.

| Assignment (node 1,2,3) | Links cut | Score |
|---|---|---|
| 000, 111 | none | 0 |
| 001, 110 | two | 2 |
| 010, 101 | two | 2 |
| 100, 011 | two | 2 |

Two of the eight assignments score 0; the other six score 2, the best possible. A random guess scores on average $(2 \times 0 + 6 \times 2)/8 = 1.5$, which is $1.5/2 = 75\%$ of the best. This 75% is the "approximation ratio" of random guessing. QAOA tries to push the average towards 100%.

**One link, exact numbers.** The smallest case: two nodes and one link. The best score is 1 (put them in different groups). With one layer ($p = 1$), the average score works out to

$$\langle C\rangle = \tfrac12 + \tfrac12\sin(4\beta)\sin\gamma.$$

Setting $\gamma = \pi/2$ and $\beta = \pi/8$ gives $\tfrac12 + \tfrac12 \times 1 \times 1 = 1$: the circuit finds the best cut every time. For other angles it does worse: $\gamma = 0.7$, $\beta = 0.3$ gives about 0.80.

**What the classical optimiser sees.** A smooth surface of average score over $(\gamma, \beta)$, evaluated by repeated shots. It climbs the surface in the usual loop.

**Cost.** Each layer adds about as many two-qubit gates as there are links in the graph. A graph with 50 nodes and 150 links needs about 150 two-qubit gates per layer, so 3 layers means about 450, which is a lot for a noisy chip.

?? In the triangle example, what is the average score of a random guess, as a share of the best?
- 50%
- *75%
- 100%
- 25%
>> The average is 1.5 against a best of 2, which is 75%.

## 4
```python
import numpy as np
from scipy.optimize import minimize
from qiskit import QuantumCircuit

edges = [(0, 1), (1, 2), (0, 2)]            # triangle
n, p = 3, 2

def qaoa_circuit(gammas, betas):
    qc = QuantumCircuit(n)
    qc.h(range(n))                           # equal blend of all answers
    for g, b in zip(gammas, betas):
        for i, j in edges:                   # cost layer: phase for each link
            qc.rzz(g, i, j)
        for q in range(n):                   # mixer layer
            qc.rx(2 * b, q)
    return qc

def cut_value(bits):
    return sum(bits[i] != bits[j] for i, j in edges)

def neg_expected_cut(params):                # run, sample, average the cut value
    qc = qaoa_circuit(params[:p], params[p:])
    return -average_cut_from_samples(qc, cut_value, shots=2000)

res = minimize(neg_expected_cut, np.random.rand(2 * p), method="COBYLA")
```

**Practical points.**

- **Layers $p$**: more layers can only help in principle, but cost depth and noise. Real hardware experiments mostly use $p = 1$ to 3.
- **Initial angles**: for regular graphs, the best angles are similar across graph sizes ("parameter concentration"), so angles found on small graphs can start larger ones (Zhou and colleagues, 2020).
- **Constraints**: use a mixer that keeps answers valid (for example, a fixed number of 1s), or add penalty terms ([[csp]]).
- **Warm starts**: begin from a classical solution.
- **Best of samples**: you do not need the *average* to be best; the best sampled bitstring is the answer, so rare good outcomes count.

**Failure modes.** Barren plateaus, noise washing out the structure, dense graphs needing many swaps ([[transpiling]], [[barren-plateaus]]), and benchmarking against weak classical baselines. Compare with simulated annealing, Goemans-Williamson and modern solvers ([[annealing]]).

?? Why can angles tuned on small graphs help on large ones?
- Graphs never change.
- *For many graph families the good angles are similar across sizes, so small cases give a starting point.
- Because large graphs have fewer links.
- Because small graphs are exact.
>> This parameter concentration lowers the cost of tuning on big instances.

## 5
**Origins.** Farhi, Goldstone and Gutmann (2014) proposed QAOA. Hadfield and colleagues (2019) generalised the mixer into the "quantum alternating operator ansatz" for constrained problems. Zhou and colleagues (2020) studied performance and parameter patterns on real-sized instances.

**Evidence on performance.**

- **Classical comparisons.** Hastings (2019) showed that simple local classical algorithms can beat QAOA with one layer on some problems, raising the bar for low depth. Farhi and colleagues (2019) and Basso and colleagues (2021) analysed QAOA at high depth on the Sherrington-Kirkpatrick model and on large-girth regular graphs, and found that performance improves steadily with $p$: at $p = 11$ it beats a standard semidefinite-programming method on the Sherrington-Kirkpatrick model. A classical algorithm of Montanari is conjectured to get close to the optimum there, so the comparison is not settled ([[bqp]]).
- **Experiments.** Harrigan and colleagues (2021) ran QAOA on Google's Sycamore chip for graphs of up to 23 qubits, including graphs that did not match the chip's wiring, and found that quality held steady for problems matching the chip's wiring but fell as the other problems grew, because of noise.
- **Scaling claims.** Some recent experiments report promising scaling on particular structured problems, which are being checked against improved classical algorithms ([[quantum-advantage]]).

**Open problems.**

- **A clear quantum advantage over the best classical optimisers**: still unproven.
- **Design of mixers and cost encodings** for real constraints.
- **Training difficulty**: plateaus and noise.
- **Fault-tolerant versions**: with amplitude amplification, quadratic speed-ups on search-like optimisation may be possible, but need large machines ([[grover]]).

Open: whether QAOA at practical depth can ever outperform classical solvers on problems that matter in scheduling and routing.

?? What did Hastings (2019) show?
- QAOA is always the best optimiser.
- *Simple local classical algorithms can beat one-layer QAOA on some problems.
- QAOA cannot run on any hardware.
- MaxCut is solved exactly by QAOA.
>> Low-depth QAOA faces strong classical competition, so claims need careful baselines.

@@ parameter-shift
say: Running a circuit with one angle shifted a little up and a little down gives the exact gradient on quantum hardware, so circuits can be trained much like neural networks.
mixup: The parameter-shift rule is not a finite-difference approximation with a tiny step. The shifts are large (a quarter turn for standard gates) and the result is the exact gradient of the ideal circuit, so it works with noisy, sampled estimates, though it costs extra circuit runs for each parameter.
real: In 2018 Kosuke Mitarai, Makoto Negoro, Masahiro Kitagawa and Keisuke Fujii published a paper on "quantum circuit learning" in Physical Review A, showing that the gradient of a quantum circuit's output with respect to a gate angle can be found by running the same circuit with that angle moved by plus and minus a quarter turn. In 2019 Maria Schuld and colleagues published a general treatment of such rules. They are now built into libraries such as PennyLane and Qiskit.

## 1
Suppose you are standing on a hillside in thick fog and want to know which way is downhill. You cannot see the hill, and you cannot read the slope off the ground, but you can ask a surveyor for your height at any spot. So you step a little to the east, ask your height, step to the west, and ask again. If the east reading is higher, the slope runs uphill towards the east. The difference between the two heights tells you how steep it is.

On a quantum computer you cannot peek inside to read the slope either. All you can do is run the circuit and read a measured number. But there is a neat trick: run the circuit twice, once with an angle turned a little one way, and once a little the other way, and take the difference. For the right kind of gate, this gives the slope *exactly*, not roughly.

?? How do you find the slope of a quantum circuit's output on hardware?
- Open the chip and read it.
- *Run it with one angle shifted up and once shifted down, and compare the two results.
- Guess.
- Use a ruler.
>> The difference between the two shifted runs gives the slope.

## 2
Training a circuit by [[gradient-descent|gradient descent]] needs the [[gradient]] of its output $E(\boldsymbol\theta)$, an [[expectation-values|expectation value]], with respect to each angle. On a classical neural network, backpropagation computes all gradients at once ([[backprop]]). On quantum hardware you cannot read the internal state, so backpropagation is not available.

**The parameter-shift rule.** For a gate of the form $e^{-i\theta P/2}$ where $P$ is a Pauli operator (the usual rotation gates), the exact derivative is

$$\frac{\partial E}{\partial\theta} = \frac{E(\theta + \pi/2) - E(\theta - \pi/2)}{2}.$$

Each term is just an ordinary run of the circuit, with the angle shifted by a quarter turn ($\pi/2$).

**Why it matters.** It makes quantum circuits trainable by the same methods as networks: gradient descent, Adam ([[optimisers]]). It is how [[hybrid-loop|hybrid loops]] and [[qml]] get gradients on real devices.

**Cost.** Two extra runs per angle. A circuit with 100 angles needs 200 runs for one gradient, each repeated for many shots.

**What it is not.** It is not a finite difference. A finite difference uses a tiny step and is approximate, and a tiny step drowns in shot noise. The shift rule uses a large step and is exact, so it keeps the signal large compared with the noise.

**How to think about it.** The circuit's output is a simple wave in each angle, a sine plus a constant. The slope of a wave can be found exactly from two points a quarter-turn apart. It applies to the angles of a [[ansatz|parameterised circuit]].

?? Why does the shift rule use large shifts instead of tiny ones?
- Because the chip cannot do tiny rotations.
- *The output is a sine wave in the angle, so two points a quarter turn apart give the exact slope, and large shifts keep the signal well above shot noise.
- Because large shifts are cheaper.
- Because tiny shifts break the law.
>> For these gates, the exact slope comes from two points far apart, with no approximation error.

## 3
**Checking the rule by hand.** For a single $R_y(\theta)$ on $|0\rangle$ with $Z$ measured, $E(\theta) = \cos\theta$. The true slope is $-\sin\theta$.

At $\theta = 1$:

- $E(1 + \pi/2) = \cos(2.571) = -0.841$
- $E(1 - \pi/2) = \cos(-0.571) = 0.841$
- Shift rule: $(-0.841 - 0.841)/2 = -0.841$
- True slope: $-\sin(1) = -0.841$. Exact.

**Why it works.** Because $E(\theta) = a + b\cos(\theta - c)$ for such gates, we can write $E(\theta + s) - E(\theta - s) = -2b\sin(\theta - c)\sin s$. With $s = \pi/2$, $\sin s = 1$, so the difference over 2 is $-b\sin(\theta - c)$, which is the derivative of $b\cos(\theta - c)$.

**Shot noise comparison.** Each energy is estimated from $N = 1{,}000$ shots.

| Method | Step | Noise on the slope estimate | True slope |
|---|---|---|---|
| Finite difference | $\epsilon = 0.01$ | about 1.9 | 0.84 |
| Parameter shift | $\pi/2$ | about 0.012 | 0.84 |

For finite difference, each $E$ has standard error about 0.027; the difference has about 0.038; dividing by the small gap $2\epsilon = 0.02$ gives about 1.9, bigger than the slope itself. For the shift rule, each value has standard error about 0.017; the difference has about 0.024; dividing by 2 gives about 0.012.

**Counting runs.** $P$ angles need $2P$ circuits per gradient. For $P = 20$ and 1,000 shots each, that is 40,000 shots per step.

?? In the example at $\theta = 1$, what does the shift rule give?
- 0.84
- *-0.841, which equals the true slope $-\sin 1$
- 0
- 1
>> $(-0.841 - 0.841)/2 = -0.841$, matching $-\sin(1)$ exactly.

## 4
```python
import numpy as np

def shift_gradient(f, theta, shift=np.pi / 2):
    """Exact gradient for rotation-gate circuits. f maps a parameter vector to an expectation value."""
    grad = np.zeros_like(theta)
    for i in range(len(theta)):
        plus, minus = theta.copy(), theta.copy()
        plus[i] += shift
        minus[i] -= shift
        grad[i] = (f(plus) - f(minus)) / (2 * np.sin(shift))   # = /2 for shift = pi/2
    return grad

# Training loop
theta = np.random.uniform(0, 2 * np.pi, 8)
for step in range(100):
    theta -= 0.1 * shift_gradient(energy_on_hardware, theta)
```

**Details that matter.**

- **Which gates**: it holds for gates $e^{-i\theta P/2}$ with $P^2 = I$. Other gates, such as controlled rotations, need more shifted terms, or can be broken into simpler gates (Schuld and colleagues, 2019). General shift rules handle any gate generator with a few distinct eigenvalues (Wierichs and colleagues, 2022).
- **Angles used in several gates**: apply the product rule, summing the shift term for each place the angle appears.
- **Cost trade-offs.**

| Method | Circuit runs per step | Notes |
|---|---|---|
| Parameter shift | $2P$ | exact in expectation; works on hardware |
| Finite difference | $P + 1$ or $2P$ | biased and noisy |
| SPSA | 2 | noisy direction; scales well to many angles |
| Adjoint or backpropagation | about 2 to 3 forward-pass costs | only on simulators, where the state is visible ([[statevector-sim]]) |
| Quantum natural gradient | extra circuits for the metric | better steps; costlier |

- **Shots**: more shots per run reduce noise; use different random seeds to avoid reusing the same noise.
- **Batching**: send all $2P$ circuits as one job to cut queue time ([[quantum-cloud]]).

**Failure modes.** Applying the rule to unsupported gates, an unfortunate vanishing gradient where the exact slope is small relative to shot noise ([[barren-plateaus]]), and forgetting that the exact gradient is of the ideal circuit, not of a noisy device ([[error-mitigation]]).

?? Why is backpropagation not usable on quantum hardware?
- Because hardware has no memory.
- *You cannot read or copy the internal quantum state, so you cannot store intermediate values as a simulator does.
- Because it is too slow on classical computers.
- Because it needs a larger chip.
>> Measurement destroys the state, so only expectation values from repeated runs are available.

## 5
**Origins.** Mitarai and colleagues (2018) and Schuld and colleagues (2019) showed the rule for quantum circuit learning. Wierichs, Izaac, Wang and Lin (2022) gave general parameter-shift rules for arbitrary gates with known spectra, and showed how to choose shifts that reduce variance.

**Reducing the cost.** The two-runs-per-angle cost means a gradient costs about $P$ times as much as a single evaluation, while backpropagation costs only a small constant multiple whatever $P$ is. Abbas and colleagues (2023) examined whether quantum gradients could ever match backpropagation's scaling; they showed that it is impossible without access to multiple copies of the quantum state, and that with such copies a method based on shadow tomography can match it ([[qec]]). In practice, researchers use stochastic methods, such as SPSA or sampling a few parameters per step, and quantum natural gradient (Stokes and colleagues, 2020), which uses the geometry of the circuit to take better steps.

**Gradients versus signal.** Exact gradients do not remove barren plateaus: if the true gradient is exponentially small, even exact estimates need exponentially many shots to resolve ([[barren-plateaus]]).

**Bridges to AI.** The same shift identity underlies "quantum circuit learning" and hybrid quantum-classical networks in which a circuit is a layer inside a larger network trained with ordinary tools ([[autodiff]], [[computation-graph]]). Machine learning is also being used to choose shift rules and to learn efficient gradient estimators ([[ai-for-quantum]]).

**Open problems.**

- Cheaper gradient methods that make training faster, such as shot-frugal estimators that spend measurements where they help (Arrasmith and colleagues, 2020).
- Gradients that stay useful under hardware noise.
- Differentiating through error-corrected, mid-circuit-measurement programs.

Open: whether quantum circuits can ever be trained as cheaply as classical networks.

?? What did Abbas and colleagues (2023) examine?
- Whether gradients are needed.
- *Whether quantum gradients could match backpropagation's cost scaling, finding it impossible without multiple copies of the quantum state.
- How to build a quantum chip.
- How to avoid measurement.
>> They found that backprop-like scaling is out of reach unless multiple copies of the state are available.

