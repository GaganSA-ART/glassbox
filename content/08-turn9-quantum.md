@@ qubit
say: A qubit is a bit that, until it is read, can hold a blend of 0 and 1, described by two complex numbers whose squared sizes give the chances of each.
mixup: A qubit does not secretly hold both answers for you to read off. You only ever get one bit out of it. Its power comes from how blends combine and cancel before you read, not from storing more answers.
real: In May 2016 IBM put a five-qubit quantum processor on the internet as the IBM Quantum Experience, so that anyone with a browser could build a circuit and run it on real qubits. Within a few years, thousands of people outside physics labs, including school pupils, had run programs on real quantum hardware this way.

## 1
A normal computer stores everything as bits. A bit is like a light switch: off is 0, on is 1. Nothing in between.

A **qubit** is a stranger kind of switch. Before anyone looks at it, it can be in a mix of off and on at the same time. Think of a coin spinning on a table. While it spins it is not heads and not tails. It has a lean, though: it might be more likely to land heads.

When you look at a qubit, it stops spinning and lands. You see 0 or 1, never anything in between. What the lean decided was only how likely each one was.

Quantum computers are machines that set up these spinning coins, make them affect each other, and only then look.

?? What do you see when you look at a qubit?
- A number between 0 and 1, like 0.6.
- *Either 0 or 1, with chances set by the qubit's state.
- Both 0 and 1 at once.
- Nothing, because looking destroys it.
>> Reading a qubit always gives an ordinary bit. The blend only decides how likely each answer was.

## 2
A **qubit** is the quantum version of a [[bits|bit]]. Its state is written with two numbers, called **amplitudes**, one for 0 and one for 1:

$$|\psi\rangle = \alpha\,|0\rangle + \beta\,|1\rangle$$

The symbols $|0\rangle$ and $|1\rangle$ (said "ket zero" and "ket one") are the two definite states. $\alpha$ and $\beta$ are [[complex-numbers|complex numbers]], and they must satisfy

$$|\alpha|^2 + |\beta|^2 = 1$$

because when you [[measurement-q|measure]] the qubit you get 0 with [[probability]] $|\alpha|^2$ and 1 with probability $|\beta|^2$, and those must add up to one.

So a qubit is really a [[vector]] of length one with two complex entries. That is all the information it carries, and you can never read the two numbers directly: each measurement gives one bit.

?? A qubit has amplitudes α = 0.6 and β = 0.8. What is the chance of reading 1?
- 0.8
- *0.64
- 0.2
- 0.4
>> The chance is the squared size of the amplitude: 0.8 × 0.8 = 0.64. Check: 0.36 + 0.64 = 1.

## 3
**Writing states as vectors.** Put the amplitude for 0 on top and the amplitude for 1 underneath:

$$|0\rangle = \begin{pmatrix}1\\0\end{pmatrix},\quad |1\rangle = \begin{pmatrix}0\\1\end{pmatrix},\quad 0.6|0\rangle + 0.8|1\rangle = \begin{pmatrix}0.6\\0.8\end{pmatrix}$$

**Changing a qubit.** A [[quantum-gates|gate]] is a matrix that multiplies this vector. The quantum NOT gate, called $X$, swaps the two amplitudes:

$$X = \begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad X\begin{pmatrix}0.6\\0.8\end{pmatrix} = \begin{pmatrix}0.8\\0.6\end{pmatrix}$$

Now 1 is less likely than 0, the reverse of before.

The **Hadamard** gate $H$ turns a definite 0 into an even blend:

$$H = \frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix},\qquad H|0\rangle = \frac{1}{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix}$$

Each outcome now has probability $(1/\sqrt2)^2 = 0.5$. That minus sign in the bottom corner looks harmless; it is where [[interference]] comes from.

?? What does the X gate do to the state (0.6, 0.8)?
- Turns it into (0.6, −0.8).
- *Swaps the amplitudes, giving (0.8, 0.6).
- Measures it and returns 1.
- Makes both amplitudes 0.7.
>> X is the quantum NOT: it swaps the amplitudes of 0 and 1.

## 4
A simulator is just linear algebra. Here is one qubit in NumPy:

```python
import numpy as np
ket0 = np.array([1, 0], dtype=complex)
H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
X = np.array([[0, 1], [1, 0]])

psi = H @ ket0                    # [0.707, 0.707]
probs = np.abs(psi) ** 2          # [0.5, 0.5]
shots = np.random.choice([0, 1], size=1000, p=probs)
print(np.bincount(shots))         # about [500, 500]
```

**n qubits.** The joint state of $n$ qubits lives in the [[tensor-product|tensor product]] of their spaces and needs $2^n$ amplitudes. Ten qubits need 1,024 numbers; fifty need about $10^{15}$, around 18 petabytes at 16 bytes each. That doubling is why [[statevector-sim|classical simulation]] gives up at around fifty qubits, and why a working quantum computer could reach states no classical computer can even write down.

**Global phase.** Multiplying the whole state by a complex number of size one, $e^{i\theta}$, changes nothing you can ever measure. So a qubit really has two free real parameters, which is why its states fit on the surface of a sphere: the [[bloch-sphere|Bloch sphere]].

**Physical qubits are noisy.** Real ones ([[qubit-hardware]]) lose their state through [[decoherence]], and gates are slightly wrong each time. A useful machine will build reliable [[logical-qubits|logical qubits]] out of many physical ones.

?? How many amplitudes describe the state of 20 qubits?
- 20
- 40
- 400
- *About a million (2²⁰ = 1,048,576)
>> Each added qubit doubles the number of amplitudes, so n qubits need 2ⁿ of them.

## 5
**Origins.** The word *qubit* comes from Benjamin Schumacher's 1995 paper on quantum coding, which showed that quantum information can be compressed, much as Shannon showed for classical bits, and measured in qubits. Ten years earlier David Deutsch had described a universal quantum computer, and in 1982 Richard Feynman had argued that only a machine obeying quantum rules could efficiently simulate quantum physics.

**What a qubit is worth.** Holevo's theorem (1973) says that $n$ qubits can deliver at most $n$ classical bits when read, however many amplitudes they hold. The advantage of a quantum computer is therefore not storage. It is the ability to steer [[interference]] among $2^n$ amplitudes so that wrong answers cancel before the single read.

**Beyond two levels.** Some hardware uses *qudits*, with three or more levels per carrier. And some proposals encode a qubit across many physical systems from the start, as in bosonic codes, to make [[qec|error correction]] cheaper.

**Open questions.** Which physical qubit will scale to millions: superconducting circuits, trapped ions, neutral atoms, photons, or something not yet built? And for which practical problems will a quantum computer beat the best classical algorithm, once both sides keep improving?

?? According to Holevo's theorem, what is the most classical information you can read out of n qubits?
- 2ⁿ bits
- *n bits
- n² bits
- As much as you like, with enough measurements
>> However many amplitudes n qubits hold, measuring them yields at most n classical bits.

@@ superposition
say: Superposition means a qubit's state is a weighted blend of 0 and 1, where the weights are amplitudes that can add or cancel, not ordinary probabilities.
mixup: Superposition is not simply not knowing. A coin in a closed box is heads or tails and you have not looked; a qubit in superposition is genuinely neither until measured, and its amplitudes can cancel in a way your ignorance about a coin never could.
real: In 1935 Erwin Schrödinger described a cat sealed in a box with a device triggered by a single atom's decay, so that by quantum rules the cat would be in a superposition of alive and dead. He meant it as a criticism, to show how absurd the rules look when scaled up to everyday objects. Why large objects never seem to be in superpositions is now explained largely by decoherence.

## 1
Imagine a ripple on a pond. Drop two stones in and the ripples spread and overlap. Where two high points meet, the water rises higher. Where a high point meets a low point, they flatten out.

A qubit in **superposition** is a bit like that pond. It is not secretly 0 or secretly 1. It is a mixture of the two, and each part has its own ripple. When parts of a calculation meet, they can build each other up or flatten each other out.

Only when you look does the qubit pick one answer.

?? What is a qubit in superposition like before you look?
- A coin that has landed, but under a cup.
- *A mixture of 0 and 1 whose parts can build up or cancel out.
- A broken bit that holds no information.
- Two separate bits stuck together.
>> Unlike a hidden coin, the parts of a superposition can combine and cancel, like ripples on a pond.

## 2
A **superposition** is any state of the form

$$\alpha|0\rangle + \beta|1\rangle$$

with both $\alpha$ and $\beta$ non-zero. It is a weighted sum of the basis states $|0\rangle$ and $|1\rangle$, just as a [[vector]] in the plane is a weighted sum of "right" and "up".

Two things make it different from a [[distribution|probability distribution]]:

- The weights are **amplitudes**: [[complex-numbers|complex numbers]] that can be negative or point in any direction. Probabilities only appear when you [[measurement-q|measure]], as the squared sizes.
- Because amplitudes can be negative, two routes to the same answer can cancel. This is [[interference]], and it is what quantum algorithms use.

With many qubits, a superposition can spread across all $2^n$ bit strings at once. That sounds like doing everything in parallel, but you only get one string out when you read. An algorithm must arrange for the right answer to have a large amplitude first.

?? Why is a superposition not just a probability distribution?
- Because its weights must all be positive.
- *Because its weights are amplitudes that can cancel each other.
- Because it only has one possible outcome.
- Because it cannot be measured.
>> Probabilities only add up. Amplitudes can be negative or complex, so they can cancel, which is what makes interference possible.

## 3
**Same chances, different states.** Compare

$$|+\rangle = \frac{|0\rangle + |1\rangle}{\sqrt2} \qquad\text{and}\qquad |-\rangle = \frac{|0\rangle - |1\rangle}{\sqrt2}$$

Measure either one and you get 0 half the time and 1 half the time. A probability distribution could not tell them apart. But apply the Hadamard gate $H$ to each:

$$H|+\rangle = |0\rangle, \qquad H|-\rangle = |1\rangle$$

Now they give completely different answers, every time. The only difference was the sign of one amplitude, called the **relative phase**. Superposition stores information in phases that a direct measurement cannot see but a later gate can turn into a definite answer.

?? |+⟩ and |−⟩ give the same chances when measured directly. What tells them apart?
- Measuring them many more times.
- *Applying a gate such as H before measuring, which turns the phase difference into different answers.
- Nothing: they are the same state.
- Heating them up.
>> The relative phase is invisible to direct measurement, but H turns |+⟩ into 0 and |−⟩ into 1 every time.

## 4
In code, a superposition is a vector with more than one non-zero entry:

```python
import numpy as np
H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
plus  = np.array([1,  1]) / np.sqrt(2)
minus = np.array([1, -1]) / np.sqrt(2)

print(np.abs(plus)**2, np.abs(minus)**2)    # [0.5 0.5] [0.5 0.5]
print(np.round(H @ plus, 3), np.round(H @ minus, 3))   # [1 0] [0 1]
```

**Basis matters.** "Being in superposition" depends on which states you call definite. $|+\rangle$ is a blend of 0 and 1, but a definite state in the $\{|+\rangle, |-\rangle\}$ basis. Hardware measures in one fixed basis; to measure in another, you apply a gate first.

**Superposition is fragile.** Any leak of information into the surroundings, a stray photon, a vibration, a fluctuating magnetic field, makes the relative phases wander. This is [[decoherence]], and it turns a superposition into what behaves like an ordinary coin toss. Most of the engineering in a quantum computer exists to delay it.

?? What does decoherence do to a superposition?
- It makes the amplitudes larger.
- *It scrambles the relative phases, so the state behaves like an ordinary random coin.
- It copies the qubit.
- It turns 0 into 1.
>> Once the phases leak into the environment, interference stops working and only classical-looking randomness is left.

## 5
**Origins.** The superposition principle comes straight from the linearity of quantum mechanics as set out in the 1920s by Schrödinger, Heisenberg and Dirac: if two states are possible, any normalised weighted sum of them is too. Dirac's 1930 textbook put it at the centre of the theory.

**Is it real, or just knowledge?** Interpretations disagree about what a superposition *is*. Some treat the state as a description of reality, others as a tool for predicting results. The 2012 theorem of Pusey, Barrett and Rudolph showed that, under some reasonable assumptions, the quantum state cannot be only a description of someone's ignorance.

**How big can it get?** Superpositions have been shown in ever larger objects: molecules of about 2,000 atoms in interference experiments reported in 2019, and tiny vibrating crystals cooled close to absolute zero. Whether there is any size limit beyond decoherence, as some collapse theories propose, is still being tested.

**Open questions.** Can superpositions over thousands of qubits be kept coherent long enough for useful algorithms? And what, physically, happens at measurement: collapse, branching, or something else?

?? Which effect explains, at least in large part, why everyday objects are never seen in superpositions?
- The uncertainty principle.
- *Decoherence: constant interaction with the surroundings.
- Gravity always measures them.
- Large objects have no amplitudes.
>> Large objects interact with their environment so constantly that their superpositions decohere almost instantly.

@@ measurement-q
say: Measuring a qubit gives 0 or 1 at random, with chances equal to the squared sizes of its amplitudes, and leaves the qubit in the state you saw.
mixup: Measurement is not a gentle look that leaves things as they were. It changes the state, so you cannot peek at a calculation halfway through without spoiling it. And you cannot read the amplitudes themselves: each run gives one bit.
real: Measurement randomness is sold as a product. In 2020 Samsung and SK Telecom launched the Galaxy A Quantum phone in South Korea with a quantum random number generator chip from ID Quantique, which uses the unpredictability of quantum measurements of light to make keys that are hard to guess.

## 1
Think back to the spinning coin. While it spins, it has a lean, maybe 70% towards heads. When you slap your hand on it, it lands. That is a **measurement**.

Two rules matter. First, the landing is truly random: you can know the lean exactly and still not know the result. Second, once it has landed, it stays landed. Look again and you see the same face. The spin is gone.

That is why a quantum computer must do all its clever work first and look only at the very end.

?? What happens to a qubit after you measure it?
- It goes back to spinning.
- *It stays in the result you saw.
- It disappears.
- It becomes a blend again on its own.
>> Measurement leaves the qubit in the outcome you saw, so measuring again gives the same answer.

## 2
Measuring a qubit in the state $\alpha|0\rangle + \beta|1\rangle$ gives

- 0 with probability $|\alpha|^2$, after which the qubit is $|0\rangle$;
- 1 with probability $|\beta|^2$, after which the qubit is $|1\rangle$.

This is the **Born rule**, and the jump to the observed state is often called **collapse**.

Three consequences shape every quantum program:

- **You cannot read amplitudes.** One measurement gives one bit. To estimate a probability you run the same circuit many times, each run called a **shot**, and count.
- **You cannot copy a qubit to get round this.** The no-cloning theorem says there is no machine that copies an unknown quantum state.
- **Answers are averages.** Programs usually report [[expectation-values|expectation values]]: averages over many shots.

?? Why does a quantum program run the same circuit thousands of times?
- To warm the chip up.
- *Because each run gives just one random bit, and counting many runs estimates the probabilities.
- Because the first run is always wrong.
- To copy the qubits.
>> Amplitudes cannot be read directly, so you estimate probabilities by counting outcomes over many shots.

## 3
**How many shots?** Suppose the true chance of reading 0 is $p = 0.36$. Run $n = 1{,}000$ shots and count the zeros. Your estimate $\hat p$ has a [[sampling-distribution|standard error]] of

$$\sqrt{\frac{p(1-p)}{n}} = \sqrt{\frac{0.36 \times 0.64}{1000}} \approx 0.015$$

so you will usually land within about 3 percentage points of 36%. To halve that error you need four times as many shots: 4,000. To get it ten times smaller you need a hundred times as many. Shots cost time on a real machine, so this square-root law sets the price of precision.

**Measuring part of a system.** Measure only the first of two qubits in $\tfrac{1}{\sqrt2}(|00\rangle + |11\rangle)$. If you see 0, the state becomes $|00\rangle$, so the second qubit is now certainly 0 too. That is [[entanglement]] at work.

?? With 1,000 shots you get a standard error of about 1.5 percentage points. How many shots for about 0.75?
- 2,000
- *4,000
- 1,500
- 10,000
>> The error shrinks with the square root of the number of shots, so halving it needs four times as many.

## 4
In a simulator, measurement is sampling from $|\text{amplitude}|^2$:

```python
import numpy as np
rng = np.random.default_rng(0)
psi = np.array([0.6, 0.8j])            # amplitudes for |0>, |1>
p = np.abs(psi) ** 2                    # [0.36, 0.64]
shots = rng.choice(2, size=1000, p=p)
print(np.bincount(shots) / 1000)        # about [0.36, 0.64]
```

**Measuring in another basis.** Hardware usually measures only in the 0/1 basis. To measure in the $|+\rangle/|-\rangle$ basis, apply a Hadamard first. To estimate the average of a quantity such as a molecule's energy, you split it into pieces, measure each piece in its own basis, and add up the averages. Grouping pieces that can share a basis saves many shots.

**Readout errors.** Real detectors misread: a 1 sometimes reads as 0. Calibrating how often this happens and correcting the counts is part of [[error-mitigation]].

**Mid-circuit measurement.** Newer machines can measure some qubits during a circuit and choose later gates based on the result. [[qec|Error correction]] depends on this: it repeatedly measures helper qubits to detect errors without measuring, and destroying, the data qubits.

?? How does error correction check for errors without spoiling the data?
- It measures every data qubit once a second.
- *It measures helper qubits that reveal whether an error happened, not what the data is.
- It copies the data first.
- It never measures anything.
>> Helper qubits are entangled with the data so their readings reveal errors while revealing nothing about the stored values.

## 5
**Origins.** Max Born proposed in 1926 that the squared size of the wave function gives a probability, an idea that earned him the 1954 Nobel Prize in Physics. Von Neumann's 1932 book formalised measurement as projection onto the observed state.

**The measurement problem.** The theory evolves states smoothly and reversibly between measurements, then jumps at measurement. What counts as a measurement, and why the jump happens, is still argued over. Copenhagen-style views treat it as basic; many-worlds views treat every outcome as happening in its own branch; collapse models add new physics; decoherence explains why we never see the blends, but not by itself why one outcome occurs.

**Weak and continuous measurement.** Measurements can be made gentle, gaining a little information while disturbing the state a little. This is used to watch and steer qubits in real time, and to study the measurement process itself.

**Open questions.** How fast, accurate and gentle can readout become, since error correction needs millions of measurements per second? And is there any experiment that could tell the interpretations apart?

?? Who proposed that the squared size of the wave function gives a probability?
- Albert Einstein
- *Max Born
- Erwin Schrödinger
- Paul Dirac
>> Born's 1926 rule links amplitudes to probabilities; it is now named after him.

@@ interference
say: Interference is amplitudes adding up or cancelling out, and every quantum speed-up works by arranging for wrong answers to cancel and the right one to build up.
mixup: Quantum computers do not win by trying every answer in parallel and picking the best. You only get one answer when you read. They win only when a clever circuit makes the wrong answers cancel through interference, and few problems allow that.
real: In 1989 Akira Tonomura's team at Hitachi sent electrons through an electron version of the double-slit experiment one at a time, so that only one was ever in the apparatus. Each electron arrived as a single dot, yet over about 20 minutes the dots built up the bands of an interference pattern, showing that each electron's amplitudes for the two paths interfered with each other.

## 1
Shine light through two narrow slits onto a wall. You might expect two bright lines. Instead you see many stripes, bright and dark.

The dark stripes are where light from one slit meets light from the other in a way that cancels: a peak of one wave lands on a trough of the other. The bright stripes are where peaks meet peaks.

Quantum computers use the same trick with qubits. Every route to a wrong answer is set up so that it cancels with another route. Every route to the right answer is set up to pile up. When you finally look, the right answer is the one you are likely to see.

?? What makes a dark stripe in the two-slit experiment?
- No light reaches that part of the wall.
- *Waves from the two slits meet peak to trough and cancel.
- The wall absorbs more light there.
- Only one slit lets light through.
>> Light does reach the dark stripes from both slits, but the two waves cancel there.

## 2
**Interference** happens when two or more routes lead to the same outcome and their amplitudes are added together before squaring. If the amplitudes point the same way, the probability grows; if they point opposite ways, it shrinks, possibly to zero.

With probabilities, $0.25 + 0.25$ can only ever give $0.5$. With amplitudes, $\tfrac12 + \tfrac12 = 1$ gives probability 1, while $\tfrac12 - \tfrac12 = 0$ gives probability 0.

This is why amplitudes are [[complex-numbers|complex numbers]] and not probabilities, and why [[superposition]] is more than not knowing. Every quantum algorithm, from [[grover|Grover's search]] to the [[qft|quantum Fourier transform]] inside [[shor|Shor's algorithm]], is a recipe for choreographing interference.

?? Two routes to the same outcome have amplitudes +0.5 and −0.5. What is the probability of that outcome?
- 0.5
- 0.25
- *0
- 1
>> Add the amplitudes first: 0.5 − 0.5 = 0, and 0 squared is 0. The routes cancel.

## 3
**The simplest interference experiment.** Start a qubit in $|0\rangle$ and apply the Hadamard gate twice.

After the first $H$:

$$\tfrac{1}{\sqrt2}|0\rangle + \tfrac{1}{\sqrt2}|1\rangle$$

Measure now and you get a fair coin. Don't measure; apply $H$ again. $H$ sends $|0\rangle$ to $\tfrac{1}{\sqrt2}(|0\rangle + |1\rangle)$ and $|1\rangle$ to $\tfrac{1}{\sqrt2}(|0\rangle - |1\rangle)$, so

$$\tfrac{1}{\sqrt2}\cdot\tfrac{1}{\sqrt2}\big(|0\rangle + |1\rangle\big) + \tfrac{1}{\sqrt2}\cdot\tfrac{1}{\sqrt2}\big(|0\rangle - |1\rangle\big) = |0\rangle$$

The two routes to $|0\rangle$ each carry $+\tfrac12$ and add to 1. The two routes to $|1\rangle$ carry $+\tfrac12$ and $-\tfrac12$ and cancel. Two coin-flips in a row, and the answer is certain.

If you had measured in between, the second $H$ would have found a definite 0 or 1 and produced a fair coin again: measuring destroys interference.

?? What do you get from H applied twice to |0⟩, with no measurement in between?
- A fair coin: 0 or 1 equally.
- *0, every time.
- 1, every time.
- An error.
>> The routes to 1 cancel and the routes to 0 add up, so the result is certainly 0.

## 4
```python
import numpy as np
H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
ket0 = np.array([1, 0])
print(np.round(H @ H @ ket0, 3))         # [1, 0]: certain 0

# The same thing with a phase in between: a Z gate flips the sign of |1>
Z = np.diag([1, -1])
print(np.round(H @ Z @ H @ ket0, 3))     # [0, 1]: certain 1
```

A single sign in the middle turns a certain 0 into a certain 1. Phases are invisible to direct measurement, yet they steer the final answer. Quantum algorithms work by putting the problem's structure into phases.

**Grover's search** marks the right answer by flipping its sign, then reflects every amplitude about the average. The marked amplitude grows a little with each round while the others shrink, and after about $\tfrac{\pi}{4}\sqrt N$ rounds it dominates. **The quantum Fourier transform** makes amplitudes interfere so that a hidden period shows up as a peak.

**Why it is hard to scale.** Interference needs the phases to stay stable from start to finish. [[decoherence|Noise]] randomises them, and the cancellations stop working. That is the deep reason quantum computers need [[qec|error correction]].

?? What does the Z gate change in the code above?
- The probabilities of 0 and 1, immediately.
- *Only the sign of the |1⟩ amplitude, which flips which outcome the final H makes certain.
- The number of qubits.
- Nothing at all.
>> Z changes a phase that measurement cannot see directly, but the second H turns that phase into a different, certain answer.

## 5
**Origins.** Thomas Young's double-slit experiments at the start of the 1800s showed light interfering, evidence that light is a wave. In the 1920s de Broglie proposed that matter has waves too, and in 1927 Davisson and Germer saw electrons interfere off a nickel crystal. Feynman's path-integral picture (1948) describes every quantum process as a sum of amplitudes over all paths, interfering.

**Interference as the source of speed-up.** Analyses of quantum algorithms show that without interference among many paths, and without enough entanglement, a quantum circuit can be simulated efficiently on a classical computer. Circuits made only of certain gate types, the Clifford gates, are easy to simulate classically (the Gottesman–Knill theorem), however much they entangle.

**Interference with molecules.** Interference has been seen with large molecules: a 2019 experiment in Vienna reported it for molecules of about 2,000 atoms.

**Open questions.** Which problems have enough hidden structure for interference to give a large speed-up? Beyond factoring and simulating physics, the list of convincing, practical examples is still short and much debated.

?? According to the Gottesman–Knill theorem, which circuits can a classical computer simulate efficiently?
- All circuits with fewer than 1,000 qubits.
- *Circuits built only from Clifford gates.
- Any circuit that uses entanglement.
- None of them.
>> Clifford-only circuits can create entanglement but are still easy to simulate, which shows entanglement alone is not enough for a speed-up.

@@ entanglement
say: Entangled qubits share one joint state that cannot be split into separate states for each, so measuring one tells you about the others, however far apart they are.
mixup: Entanglement cannot send messages faster than light. Each side alone just sees random results; the pattern only appears when the two lists are compared, and comparing them needs an ordinary signal.
real: The 2022 Nobel Prize in Physics went to Alain Aspect, John Clauser and Anton Zeilinger for experiments with entangled photons showing that nature breaks Bell's inequalities. In 2015 a team in Delft closed the main loopholes in such tests using electrons in diamonds 1.3 kilometres apart.

## 1
Imagine two magic coins. You and a friend each take one, and fly to different cities. You both toss your coins. Each coin, on its own, lands heads or tails at random. But when you phone each other, you find they always matched.

Maybe they were rigged from the start? Physicists have tested that idea carefully. For entangled particles, the matching is stronger than any plan made in advance could explain.

That is **entanglement**: two or more qubits that belong to one shared state, so they act as one thing even when far apart. Quantum computers rely on it to link qubits together.

?? What is strange about entangled coins?
- They always land heads.
- *Each lands at random, yet the pair match more strongly than any advance plan could explain.
- They send messages to each other faster than light.
- They cannot be tossed.
>> Each result alone is random; the strangeness is in how strongly the pair agree.

## 2
Two qubits together have four basic states, $|00\rangle, |01\rangle, |10\rangle, |11\rangle$, and their joint state lives in the [[tensor-product|tensor product]] of the two single-qubit spaces. Some joint states are just two separate qubits side by side, such as $|0\rangle \otimes |+\rangle$. Others cannot be split this way. Those are **entangled**.

The best-known is a **Bell state**:

$$|\Phi^+\rangle = \frac{|00\rangle + |11\rangle}{\sqrt2}$$

[[measurement-q|Measure]] either qubit and you get 0 or 1 with equal chance. But the two results always agree. Neither qubit has a state of its own; only the pair does.

Entangled qubits are the opposite of [[independence|independent]]: knowing one result changes what you expect of the other. Yet they are not just [[correlation|correlated]] in the everyday sense, as Bell's theorem shows at depth 5.

?? Why can't the Bell state (|00⟩ + |11⟩)/√2 be written as two separate qubits?
- Because it has only two terms.
- *Because any product of two single-qubit states with both 00 and 11 would also contain 01 or 10.
- Because the amplitudes are equal.
- Because it was made with a Hadamard gate.
>> A product (a|0⟩ + b|1⟩)(c|0⟩ + d|1⟩) has terms ac, ad, bc, bd. Getting 00 and 11 needs a, b, c, d all non-zero, which forces 01 and 10 in too.

## 3
**Making a Bell state** takes two gates.

1. Start with $|00\rangle$.
2. Apply a Hadamard to the first qubit: $\tfrac{1}{\sqrt2}(|00\rangle + |10\rangle)$.
3. Apply a **CNOT**, which flips the second qubit if the first is 1: $\tfrac{1}{\sqrt2}(|00\rangle + |11\rangle)$.

**Proving it is entangled.** Try to write it as $(a|0\rangle + b|1\rangle) \otimes (c|0\rangle + d|1\rangle) = ac|00\rangle + ad|01\rangle + bc|10\rangle + bd|11\rangle$. We need $ac = bd = \tfrac{1}{\sqrt2}$ and $ad = bc = 0$. From $ad = 0$, either $a = 0$ (then $ac = 0$, wrong) or $d = 0$ (then $bd = 0$, wrong). No product works.

**Measuring it.** Run it 1,000 times and measure both qubits: you get about 500 readings of 00, about 500 of 11, and never 01 or 10.

?? Which gate links the two qubits when making a Bell state?
- The Hadamard on the first qubit.
- *The CNOT, which flips the second qubit when the first is 1.
- A measurement.
- The X gate on the second qubit.
>> The Hadamard makes a superposition on one qubit; the CNOT spreads it across both, creating entanglement.

## 4
```python
import numpy as np
H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
I = np.eye(2)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])

psi = np.kron([1, 0], [1, 0])             # |00>
psi = CNOT @ np.kron(H, I) @ psi          # Bell state
print(np.round(psi, 3))                   # [0.707, 0, 0, 0.707]

# Entangled if the 2x2 matrix of amplitudes has rank 2
print(np.linalg.matrix_rank(psi.reshape(2, 2)))   # 2
```

The reshape trick is the **Schmidt decomposition** in miniature: a two-part state is separable exactly when its amplitude matrix has rank 1. The singular values measure how much entanglement there is.

**Why it matters for computing.** Without entanglement, $n$ qubits could be described by $2n$ numbers instead of $2^n$, and a classical computer could simulate them easily. Tensor-network simulators exploit the fact that many real circuits have only limited entanglement.

**Why it matters for reliability.** [[qec|Error correction]] stores one logical qubit's information across many entangled physical qubits, so a single error cannot see, or destroy, the stored value. The same idea protects [[logical-qubits]].

**Monogamy.** A qubit maximally entangled with one partner cannot be entangled with any other. This limits how information spreads and is the basis of quantum key distribution.

?? How can you tell from its 2×2 amplitude matrix that a two-qubit state is entangled?
- The matrix has a negative entry.
- *The matrix has rank 2, so it cannot be split into a product.
- The matrix is symmetric.
- The matrix has only one non-zero entry.
>> A product state's amplitude matrix is an outer product of two vectors, which always has rank 1.

## 5
**Origins.** In 1935 Einstein, Podolsky and Rosen argued that quantum mechanics must be incomplete, because entangled particles seemed to have values fixed in advance that the theory did not describe. The same year Schrödinger named the effect *entanglement* and called it the characteristic trait of quantum mechanics.

**Bell's theorem.** In 1964 John Bell showed that any theory in which results are fixed in advance and nothing travels faster than light must obey certain inequalities, and that quantum mechanics predicts they are broken. Experiments by Clauser (1972), Aspect (1982) and Zeilinger's group, and the loophole-free tests of 2015, found them broken as quantum mechanics predicts.

**Uses.** Quantum key distribution (Ekert, 1991) uses entanglement to detect eavesdroppers. Teleportation (Bennett and colleagues, 1993) moves a qubit's state using entanglement plus two ordinary bits. China's Micius satellite distributed entangled photons over more than 1,200 kilometres in 2017.

**Open questions.** How can entanglement be shared reliably across a city or a continent, for a quantum internet? How much entanglement, and of what kind, does a useful quantum speed-up really need?

?? What did Bell's theorem show?
- That entanglement lets you send messages faster than light.
- *That no theory with pre-fixed results and no faster-than-light influence can match all of quantum mechanics' predictions.
- That quantum mechanics is wrong.
- That entanglement only works for photons.
>> Bell derived inequalities any such local theory must obey; quantum mechanics, and experiment, break them.

@@ shor
say: Shor's algorithm uses a quantum computer to find the hidden period of a pattern, which lets it factor large numbers fast enough to break the public-key encryption most of the internet relies on.
mixup: Shor's algorithm does not break all encryption. It breaks public-key systems built on factoring and on discrete logarithms, such as RSA and elliptic curves. Symmetric ciphers like AES are only weakened, and longer keys restore them. And no quantum computer today is anywhere near big or reliable enough to run it on real keys.
real: In 2001 a team at IBM and Stanford ran Shor's algorithm on a seven-qubit nuclear magnetic resonance quantum computer and factored 15 into 3 × 5. In 2025 Craig Gidney of Google estimated that a 2048-bit RSA key could be factored by a machine with fewer than a million noisy qubits running for under a week, down from about 20 million qubits in an estimate he made with Martin Ekerå in 2019.

## 1
Multiplying two big prime numbers is easy. Going backwards, finding the two primes from their product, is so hard for ordinary computers that it would take longer than the age of the universe for the numbers used in internet security. That difficulty is what keeps your bank login safe.

In 1994, Peter Shor found a way for a quantum computer to do the backwards step quickly. Its trick is to find a hidden rhythm in a pattern of numbers, using [[interference]] to make the right rhythm stand out.

No quantum computer can do this on real keys yet. But data copied today could be unlocked once one exists. That is why banks and governments are already changing their locks.

?? Why does Shor's algorithm worry banks today, if no machine can run it yet?
- Because it already breaks passwords.
- *Because encrypted data stolen now could be decrypted later, once a large quantum computer exists.
- Because it makes computers slower.
- Because it breaks all encryption instantly.
>> This is called harvest now, decrypt later: secrets that must stay secret for years are already at risk.

## 2
**The problem.** Given a large number $N$ that is a product of two primes, find them. RSA [[crypto|encryption]] is safe only while this is impractical.

**The idea.** Pick a random number $a$ and look at the sequence $a^1, a^2, a^3, \dots$, each taken modulo $N$ (the remainder after dividing by $N$). This sequence repeats with some period $r$. If you know $r$, a little ordinary arithmetic usually reveals a factor of $N$.

Finding $r$ classically is as hard as factoring. A quantum computer can find it efficiently: it puts all the exponents in [[superposition]] at once, computes $a^x \bmod N$ for all of them, and then uses the [[qft|quantum Fourier transform]] inside [[phase-estimation|phase estimation]] to make the period show up through interference.

**The result.** Factoring goes from exponential time on known classical methods to polynomial time, roughly the cube of the number of digits. That is the difference between impossible and routine.

?? What does the quantum part of Shor's algorithm actually find?
- The two prime factors directly.
- *The period of the sequence a, a², a³, … taken modulo N.
- The largest prime below N.
- The encryption key's password.
>> The quantum computer finds the period; ordinary arithmetic then turns the period into factors.

## 3
**Factoring 15 by hand.** Take $N = 15$ and pick $a = 7$.

| $x$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $7^x \bmod 15$ | 7 | 4 | 13 | 1 | 7 |

The sequence returns to 1 after 4 steps, so the period is $r = 4$. Because $r$ is even, compute

$$7^{r/2} = 7^2 = 49$$

and take greatest common divisors with 15:

$$\gcd(49 - 1, 15) = \gcd(48, 15) = 3, \qquad \gcd(49 + 1, 15) = \gcd(50, 15) = 5$$

So $15 = 3 \times 5$. For a 2,048-bit $N$, the table would have more rows than there are atoms in the universe. The quantum computer never writes the table out: it lets the rows interfere so that only multiples of $1/r$ survive.

**When it fails.** If $r$ is odd, or $a^{r/2} \equiv -1 \pmod N$, pick another $a$ and try again. At least half of all choices work.

?? With N = 15 and a = 7, the period is 4. What does gcd(7² + 1, 15) give?
- 3
- *5
- 15
- 1
>> 7² + 1 = 50, and the largest number dividing both 50 and 15 is 5.

## 4
The classical wrapper is short; the quantum core is the period-finding step.

```python
from math import gcd
import random

def factor(N, find_period):
    while True:
        a = random.randrange(2, N)
        if gcd(a, N) > 1:
            return gcd(a, N)            # lucky guess
        r = find_period(a, N)           # the quantum part
        if r % 2 == 0 and pow(a, r // 2, N) != N - 1:
            p = gcd(pow(a, r // 2) - 1, N)
            if 1 < p < N:
                return p
```

**What the quantum part costs.** Period finding uses one register of about $2n$ qubits to hold the exponent in superposition and another of $n$ qubits for $a^x \bmod N$, where $n$ is the number of bits in $N$. Most of the gates go into modular exponentiation, not the Fourier transform. With error correction, each logical qubit needs many physical ones, which is why estimates for RSA-2048 run to around a million physical qubits.

**What it breaks.** RSA, Diffie–Hellman and elliptic-curve cryptography, because a variant of the same algorithm solves discrete logarithms. Digital signatures and key exchange across the web, banking and messaging depend on them. Symmetric ciphers such as AES are only sped up quadratically by [[grover|Grover's search]], so AES-256 stays strong.

**The defence** is [[pqc|post-quantum cryptography]]: public-key schemes built on problems with no known quantum shortcut.

?? Which of these does Shor's algorithm threaten most directly?
- AES-256 encryption.
- *RSA and elliptic-curve public keys.
- Hash functions like SHA-256.
- One-time pads.
>> Shor's algorithm solves factoring and discrete logarithms, the problems under RSA and elliptic-curve cryptography.

## 5
**Origins.** Peter Shor presented the algorithm in 1994, building on Daniel Simon's period-finding algorithm earlier that year. It was the first clear example of a quantum computer solving an important, practical problem exponentially faster than any known classical method, and it turned quantum computing from a curiosity into a field with governments funding it.

**Shrinking the cost.** Since then, work has gone into making the circuit smaller. Gidney and Ekerå (2019) estimated about 20 million noisy qubits for 8 hours to break RSA-2048. Gidney (2025) brought this to under a million noisy qubits in under a week, using denser storage of error-corrected qubits and better arithmetic. Regev (2023) proposed a different multi-dimensional approach that uses fewer gates per run but more runs.

**How close?** In 2024 Google reported error correction working below the threshold at which adding qubits makes logical qubits better, not worse. But machines today have hundreds to around a thousand physical qubits, with error rates still too high, so factoring a real RSA key remains well out of reach.

**Open questions.** When will a cryptographically relevant quantum computer exist: years or decades? Can the resource estimates fall further? And do the new post-quantum schemes hide weaknesses of their own, as one candidate, SIKE, did when it was broken classically in 2022?

?? What did Google report in 2024 about quantum error correction?
- That RSA-2048 had been factored.
- *That its logical qubits got better as the code grew, working below the error threshold.
- That error correction is impossible.
- That a million qubits had been built.
>> Below threshold, adding more physical qubits per logical qubit lowers the logical error rate, a key step towards running Shor's algorithm.

@@ pqc
say: Post-quantum cryptography is new public-key encryption, based on maths that quantum computers are not known to break, and every organisation that protects data must switch to it before large quantum computers arrive.
mixup: Post-quantum cryptography is not quantum technology. It runs on ordinary computers and phones today; only the maths underneath has changed. It is also different from quantum key distribution, which uses quantum physics itself and needs special hardware.
real: On 13 August 2024 the US National Institute of Standards and Technology published its first three post-quantum standards: FIPS 203 (ML-KEM, for agreeing keys), FIPS 204 (ML-DSA) and FIPS 205 (SLH-DSA), both for digital signatures. They came out of a public competition that began in 2016 with 69 accepted submissions from around the world. A NIST draft later in 2024 proposed phasing out RSA and elliptic-curve keys by 2035.

## 1
Every time you log in to your bank, your phone and the bank agree a secret key in front of everyone on the internet, without anyone else being able to work it out. The maths that makes this possible is hard for today's computers, but a large quantum computer running [[shor|Shor's algorithm]] could crack it.

**Post-quantum cryptography** is a set of new locks built on different maths: puzzles that neither ordinary nor quantum computers are known to solve quickly. They run on the phones and laptops we already have.

The rush is because of a simple trick: thieves can copy locked messages today and wait. If the messages still matter in ten years, they need the new locks now.

?? Do you need a quantum computer to use post-quantum cryptography?
- Yes, it only runs on quantum hardware.
- *No, it runs on ordinary computers and phones.
- Only for sending email.
- Only in banks.
>> Post-quantum cryptography is ordinary software built on maths that quantum computers are not known to break.

## 2
Today's public-key [[crypto|cryptography]] rests on two hard problems: factoring (RSA) and discrete logarithms (Diffie–Hellman and elliptic curves). Shor's algorithm solves both quickly on a large quantum computer.

**Post-quantum cryptography (PQC)** replaces them with problems that have no known fast quantum algorithm. The main families are:

- **Lattice-based**: finding short vectors in high-dimensional grids, hidden by small random errors. ML-KEM and ML-DSA are of this kind.
- **Hash-based** signatures: security rests only on hash functions. SLH-DSA is of this kind.
- **Code-based**: decoding error-correcting codes without the secret structure. HQC, selected by NIST in 2025, is of this kind.

**Harvest now, decrypt later.** An attacker can record encrypted traffic today and decrypt it once a quantum computer exists. So the deadline is set not by when the machine arrives but by how long your secrets must last plus how long migration takes.

?? What is "harvest now, decrypt later"?
- A way to speed up encryption.
- *Recording encrypted data today in order to break it once a quantum computer exists.
- A farming algorithm.
- A new post-quantum standard.
>> Data with a long shelf life is already at risk, because it can be stored now and attacked later.

## 3
**Mosca's inequality**, a simple test for urgency. Let

- $x$ = how many years your data must stay secret,
- $y$ = how many years it will take you to migrate to PQC,
- $z$ = how many years until a quantum computer can break today's keys.

If $x + y > z$, you are already late.

**Worked example.** A bank holds customer records that must stay confidential for 10 years ($x = 10$). Replacing cryptography across thousands of systems, vendors and devices takes about 5 years ($y = 5$). If a cryptographically relevant quantum computer arrives in 12 years ($z = 12$), then $10 + 5 = 15 > 12$: data encrypted with today's keys in the last three years before migration finishes will be readable before its secrecy period ends.

Nobody knows $z$. That uncertainty is why regulators and standards bodies set dates, rather than waiting for a machine to be announced.

?? Data must stay secret for 7 years, migration takes 4, and a quantum computer arrives in 15. Are you late?
- Yes, because 7 + 4 > 15.
- *No, because 7 + 4 = 11, which is less than 15.
- Yes, because any quantum computer is a risk.
- It cannot be worked out.
>> Mosca's test compares x + y with z. Here 11 < 15, so there is time, if the estimate of z is right.

## 4
**What migration means in practice.**

- **Inventory.** Find every place cryptography is used: TLS, VPNs, code signing, databases, hardware security modules, partners' systems. Most organisations do not have this list. A cryptographic bill of materials helps.
- **Hybrid first.** Combine a classical and a post-quantum scheme, so the connection is safe if either holds. Major browsers and messaging apps have used hybrid key exchange (X25519 with ML-KEM) since 2024.
- **Crypto-agility.** Build systems so algorithms can be swapped by configuration, not by rewriting code, because standards will keep evolving.
- **Prioritise by shelf life.** Key exchange protecting long-lived secrets comes first; signatures matter most where a forged signature could be used later, such as in firmware updates and certificates.

**Costs.** Post-quantum keys and signatures are larger: an ML-KEM-768 public key is 1,184 bytes against 32 for X25519, and ML-DSA signatures run to a few kilobytes. That matters for constrained devices and protocols with tight size limits.

```python
# Illustrative only: the shape of a key-encapsulation exchange
pk, sk = kem.keygen()             # receiver makes a key pair
ct, shared_a = kem.encaps(pk)     # sender makes a shared secret and a ciphertext
shared_b = kem.decaps(sk, ct)     # receiver recovers the same secret
assert shared_a == shared_b
```

?? Why do many systems run classical and post-quantum key exchange together during migration?
- To make connections twice as fast.
- *So the connection stays safe as long as either scheme remains unbroken.
- Because the post-quantum scheme cannot work alone.
- To save bandwidth.
>> Hybrid schemes hedge against both a quantum attack on the classical part and an undiscovered flaw in the new part.

## 5
**Origins.** Hash-based signatures date back to Lamport (1979) and Merkle; code-based encryption to McEliece (1978). Lattice cryptography took off after Ajtai (1996) linked average-case security to worst-case lattice problems, and Regev (2005) introduced the learning-with-errors problem behind today's leading schemes.

**The standardisation race.** NIST's process ran public rounds of attack and review from 2016. Some candidates fell: the multivariate signature scheme Rainbow was broken in 2022, and the isogeny-based scheme SIKE was broken in about an hour on a single laptop the same year, using classical maths alone. These failures are why hybrid deployment and agility matter.

**Policy.** Governments have set timelines: US national security systems are directed to move to quantum-resistant algorithms in the 2030s, NIST's 2024 draft proposed retiring RSA and elliptic-curve keys by 2035, and EU members agreed a coordinated roadmap in 2025.

**Open questions.** Will lattice problems stay hard as cryptanalysis, classical and quantum, improves? How do you migrate decades-old systems, embedded devices and long-lived signatures in time? And how do you prove, to a regulator, that migration is complete?

?? Why does the history of SIKE matter for migration plans?
- It proved lattice schemes are broken.
- *A post-quantum candidate was broken by classical maths, which shows new schemes can hide weaknesses, so hybrid use and agility matter.
- It was the first quantum computer.
- It showed quantum computers cannot break RSA.
>> SIKE survived years of review and then fell quickly to a classical attack, a reminder not to bet everything on one new scheme.
