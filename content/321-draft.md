@@ logical-qubits
say: A logical qubit is one reliable qubit built from many noisy physical ones, and useful quantum computers will need hundreds to thousands of them.
mixup: A logical qubit is not just "a better qubit" or a marketing label for any group of qubits. It counts only if the encoded qubit makes fewer errors than the raw ones it is built from, and it costs many physical qubits each.
real: In 2019 Craig Gidney of Google and Martin Ekerå of the Swedish Royal Institute of Technology estimated that breaking a 2048-bit RSA key with Shor's algorithm would take about 20 million noisy physical qubits running for around 8 hours, assuming a 0.1% error per gate and surface-code error correction. Most of those qubits are not doing the maths: they are the overhead needed to turn noisy qubits into reliable logical ones. In 2025 Gidney published a new estimate of under a million noisy qubits and under a week, after algorithmic and coding improvements.

## 1
Think of a lighthouse. One lamp can fail, so a good lighthouse has many lamps and a crew that watches them. If a lamp goes out, the crew swaps it. The light that ships see never goes dark, even though no single lamp is reliable.

A **logical qubit** works like the lighthouse's light. It is not any one physical qubit. It is a pattern spread over many qubits, watched and repaired all the time. Individual qubits will fail, as they always do, but the pattern survives because errors are found and fixed faster than they pile up.

That reliability is expensive. A single logical qubit may need hundreds or thousands of physical qubits behind it. This is why the number of logical qubits is a better measure of a machine's real power than its raw qubit count.

?? What is a logical qubit?
- A qubit made from a more expensive material.
- *A reliable qubit encoded across many noisy physical qubits, with errors continually found and fixed.
- A qubit that never makes any errors at all.
- A simulated qubit on a normal computer.
>> Reliability comes from the pattern spread across many qubits, not from any single one.

## 2
A **logical qubit** is the unit of information protected by an error-correcting code ([[qec]]). A **physical qubit** is a real device ([[qubit-hardware]]). The code stores one logical qubit in many physical ones, and keeps checking them.

**Two quantities to watch.**

- **Overhead**: how many physical qubits per logical qubit. For the common surface code at the error rates of today's chips, it is of the order of hundreds to thousands.
- **Logical error rate**: how often the logical qubit goes wrong per round of checks. It must be much smaller than the physical error rate, or the exercise is pointless.

**What counts as a logical qubit.** There is no single rule, and claims vary. The meaningful tests are: does the logical error rate beat the best physical qubit in the same machine (**break-even**), does it keep falling as the code grows, and can you do operations on the logical qubits, not merely store them?

**Why it matters.** Algorithms such as [[shor|Shor's]] and accurate chemistry ([[quantum-simulation]]) need many billions of reliable operations. Noisy qubits fail within thousands. Logical qubits are the bridge: they turn a lab device into a computer that can run a long program.

**How to think about it.** A quantum computer's capacity has two dials: how many logical qubits, and how many logical operations before failure. Raw physical-qubit counts are the cost of the machine; logical qubits are what you actually get to use. Compare with an ordinary chip: no one counts transistors to say how many bits of reliable memory a computer has.

?? Why is the logical error rate compared with the physical error rate?
- To decide the price.
- *Encoding is only worth the cost if the logical qubit is more reliable than the raw qubits.
- Because they are always equal.
- To count the number of gates.
>> A logical qubit that is no better than a physical one has not achieved anything.

## 3
**How many physical qubits per logical qubit?** Use the surface-code rule of thumb from [[qec]]: logical error per round

$$p_L \approx 0.1\left(\frac{p}{p_{\text{th}}}\right)^{(d+1)/2},$$

with threshold $p_{\text{th}} \approx 1\%$ and $2d^2 - 1$ physical qubits per logical qubit.

**Case 1: good hardware, $p = 0.1\%$.** The ratio is $0.1$. Suppose the algorithm needs $p_L \approx 10^{-12}$. Then $0.1 \times 0.1^{k} = 10^{-12}$, so $k = 11$, and $d = 2k - 1 = 21$. Physical qubits per logical qubit: $2 \times 21^2 - 1 = 881$.

For 1,000 logical qubits: about 881,000 physical qubits, before extras such as factories for special "magic" states.

**Case 2: worse hardware, $p = 0.5\%$.** The ratio is $0.5$. Then $0.5^{k} = 10^{-11}$, so $k \approx 36.5$, round up to 37, and $d = 73$. Physical qubits per logical qubit: $2 \times 73^2 - 1 = 10{,}657$.

**Lesson.** Hardware only five times noisier needs about twelve times more qubits per logical qubit, because the error ratio sits in the exponent. Improving physical quality pays off much more than adding qubits.

**Check against the real estimate.** Gidney and Ekerå's figure of 20 million physical qubits for RSA-2048 at $p = 0.1\%$ comes out of this kind of calculation, with thousands of logical qubits plus extra space for special-state factories and routing.

?? In the surface-code estimate, what happens to qubits per logical qubit when physical error rises from 0.1% to 0.5%?
- It falls.
- It stays at 881.
- *It rises roughly twelve-fold, to about 10,000.
- It doubles exactly.
>> The distance needed grows from 21 to 73, and qubits scale with $d^2$.

## 4
```python
import math

def surface_code_cost(p_phys, target_logical_err, p_th=0.01, A=0.1):
    """Distance and physical qubits per logical qubit (rule of thumb)."""
    ratio = p_phys / p_th
    if ratio >= 1:
        return None                                  # above threshold: no gain from bigger codes
    k = math.ceil(math.log(target_logical_err / A) / math.log(ratio) - 1e-9)
    d = 2 * k - 1                                    # odd distance
    return d, 2 * d * d - 1

for p in (0.001, 0.002, 0.005):
    print(p, surface_code_cost(p, 1e-12))
```

**Code families compared.**

| Code | Qubits per logical (typical) | Connectivity needed | Note |
|---|---|---|---|
| Surface code | Hundreds to thousands | Nearest neighbour on a grid | Best understood; high overhead |
| Colour code | Fewer for some gates | Grid, three-way checks | Easier logical gates |
| qLDPC (e.g. bivariate bicycle) | Tens to low hundreds | Longer-range links | Bravyi and colleagues (2024): 12 logical in 288 physical |
| Concatenated codes | Grows quickly | Flexible | Older approach; useful for ion traps |

**What else costs qubits.** Logical gates need extras. Some operations (Clifford gates) are cheap in the surface code. Others (the T gate) need a **magic state**, made by "distillation" or the newer "cultivation" of Gidney, Shutty and Jones (2024), in dedicated factories that can take up most of a machine. Routing space between logical qubits also costs.

**Tools.** Azure Quantum Resource Estimator, Google's Qualtran and Stim let you count logical qubits, T gates and physical qubits for a given algorithm and hardware assumption.

**Debug habits.** Check for correlated errors, leakage and drift, which break the independence assumed above, and check that logical error rate really falls with distance in experiments.

?? Why can a small change in physical error rate change the qubit budget so much?
- Because the number of logical qubits changes with it.
- *The logical error rate depends on the error ratio raised to a power, so code distance, and therefore qubit count, is very sensitive to it.
- Because magic states disappear.
- Because qubits cost more at higher error.
>> The ratio sits in the exponent of $p_L$.

## 5
**Experiments so far.** Google (2023, 2024) demonstrated surface-code memories improving with size, marginally in 2023 and clearly in 2024. Bluvstein and colleagues (2023) with neutral atoms reported processors running with 48 logical qubits. Quantinuum and Microsoft (2024) reported logical qubits with error rates well below their physical ones on ion hardware. Together they show the idea works at small scale.

**Roadmaps.** IBM's 2025 roadmap targets a machine of around 200 logical qubits and 100 million logical operations by 2029, built on qLDPC codes. Other companies publish plans of similar scale. Treat roadmaps as aims, not facts.

**Reducing overhead.** Better codes (qLDPC, yoked surface codes), cheaper magic states, and algorithms that need fewer logical operations all cut the cost. Gidney's 2025 estimate for RSA-2048, under a million noisy qubits, was about twenty times lower than the 2019 figure from improvements of this kind.

**Open questions.**

- Can the overhead fall low enough that useful machines need thousands, not millions, of physical qubits?
- Can logical operations run fast enough? Real-time decoding and slow magic-state production may limit speed more than qubit count does.
- Which algorithms, beyond factoring and chemistry, justify the cost?

?? What does the Gidney and Ekerå (2019) estimate illustrate?
- That RSA is already broken.
- *That most of the qubits needed for a useful algorithm go on error-correction overhead, not on the algorithm itself.
- That logical qubits are cheap.
- That 20 qubits are enough for any task.
>> Millions of noisy qubits are needed to supply a few thousand reliable ones.

@@ ai-for-quantum
say: Neural networks decode errors, calibrate qubits and shape control pulses faster and better than people can, and are becoming part of how quantum machines run.
mixup: This is not "quantum computers make AI faster" and not quantum machine learning. It is the other way round: classical AI, running on ordinary chips next to the quantum device, helps build and operate it.
real: In November 2024 researchers at Google DeepMind and Google Quantum AI published AlphaQubit in the journal Nature. It is a transformer-based neural network that decodes the error signals from a quantum error-correcting code. Trained on data from Google's Sycamore chip, it made fewer errors than the best standard decoders it was compared against on small codes (distance 3 and 5). It was still too slow to keep up with a real chip in real time.

## 1
A racing car team has a huge amount of data from sensors: tyre temperature, engine, wind. People cannot read it all in time to decide when to pit. So the team trains a program to watch the data and say what to change.

A quantum computer is like that car, only touchier. Each qubit has its own quirks: its own frequency, its own drift, its own noise, and they all change through the day. Hundreds of qubits means thousands of settings to keep tuned. And when an error-correcting code runs, errors show up as a stream of tiny signals that must be read and answered within a millionth of a second.

Neural networks are good at exactly this: finding patterns in noisy data fast. So engineers use **AI for quantum** to tune the machine, to read the error signals, and to design better control pulses and circuits.

?? Why do quantum computers benefit from neural networks?
- Neural networks are made of qubits.
- *They are good at finding patterns in large amounts of noisy device data, quickly.
- They make qubits colder.
- They remove the need for error correction.
>> Tuning and error reading are pattern-recognition jobs under time pressure.

## 2
**AI for quantum** means using classical machine learning, mostly deep [[network|neural networks]], to build, tune and run quantum hardware. Four jobs:

1. **Decoding.** In [[qec]], checks produce a stream of syndrome bits. A decoder guesses which errors happened. Networks can learn the real noise, including correlations that simple rules ignore.
2. **Calibration and tuning.** Each qubit needs its frequency, pulse shape and readout settings tuned, and retuned as they drift. Learning methods automate this. For spin qubits in quantum dots, networks help find the right voltages in a vast space.
3. **Control.** Reinforcement learning designs the microwave or laser pulses that make gates, aiming for higher accuracy and speed than hand design.
4. **Compilation and design.** Networks help to find shorter circuits, cut costly gate counts, and even suggest new codes and chip layouts ([[transpiling]]).

**Why it matters.** Quantum machines are hard to run by hand beyond a few qubits. Faster and better decoding and calibration directly raise the quality of the [[logical-qubits]] that [[qubit-hardware]] can support.

**What it is not.** It is not a replacement for the physics. The network learns from data off the real device, so it needs that device to exist and be measured.

**How to think about it.** Quantum computing and AI help each other in a loop: AI makes the hardware good enough to run bigger circuits, and larger quantum machines may one day help AI with quantum data ([[quantum-data]]).

?? Which of these is a job AI does for quantum computers?
- Replacing qubits.
- *Reading error-correction signals to decide which errors occurred.
- Cooling the chip.
- Writing the laws of physics.
>> A decoder is a classical program, increasingly a network, that turns syndromes into corrections.

## 3
**A decoder as a classifier, by hand.** In the three-qubit bit-flip code ([[qec]]) the two checks give a 2-bit syndrome. A textbook decoder assumes errors are independent, so a single flip is more likely than a double flip, and uses this table:

| Syndrome | Most likely error (independent noise) | Correction |
|---|---|---|
| 00 | none | none |
| 10 | flip on qubit 1 | flip qubit 1 |
| 11 | flip on qubit 2 | flip qubit 2 |
| 01 | flip on qubit 3 | flip qubit 3 |

Now suppose the real chip has crosstalk, so qubits 1 and 3 often flip together. Over many rounds you measure:

- chance of a lone flip on qubit 2: 0.010,
- chance of a joint flip on qubits 1 and 3: 0.020.

Both give syndrome 11. So given syndrome 11, the chance the cause was the joint flip is $0.020 / (0.010 + 0.020) = 0.67$.

The textbook decoder always "fixes" qubit 2. If the real cause was the joint flip, then flipping qubit 2 as well gives flips on all three qubits, which changes the logical qubit: a logical error. The textbook decoder is wrong two times out of three whenever syndrome 11 appears. A decoder **trained on real data** sees syndrome 11 and learns to flip qubits 1 and 3.

That is learning from examples ([[learning]]): the decoder's job is to map syndrome to the likeliest correction, and training data tells it what is likeliest on this machine.

**At scale.** Real decoders see grids of thousands of syndrome bits over many rounds. Handwritten tables are impossible; a network can learn the pattern from simulated and real data.

?? In the example, why does a textbook decoder fail on syndrome 11?
- The syndrome is invalid.
- *It assumes a single flip on qubit 2 is most likely, but on this noisy chip a joint flip on qubits 1 and 3 is twice as likely.
- It cannot read bits.
- Because 11 is not a number.
>> Real noise can differ from the independence assumption, and data reveals how.

## 4
```python
import stim, torch, torch.nn as nn

circuit = stim.Circuit.generated("repetition_code:memory", distance=5, rounds=5,
                                 before_round_data_depolarization=0.05)
det, obs = circuit.compile_detector_sampler().sample(200_000, separate_observables=True)
X = torch.tensor(det, dtype=torch.float32)           # syndrome changes ("detectors")
y = torch.tensor(obs[:, 0], dtype=torch.float32)     # did the logical bit flip?

net = nn.Sequential(nn.Linear(X.shape[1], 128), nn.ReLU(),
                    nn.Linear(128, 128), nn.ReLU(), nn.Linear(128, 1))
opt = torch.optim.Adam(net.parameters(), 1e-3)
for epoch in range(5):
    for i in range(0, len(X), 512):
        loss = nn.functional.binary_cross_entropy_with_logits(
            net(X[i:i+512]).squeeze(1), y[i:i+512])
        opt.zero_grad(); loss.backward(); opt.step()
```

This toy learns to predict whether the logical bit flipped. Real decoders (AlphaQubit) use recurrent transformer networks over many rounds, trained first on simulated noise and then fine-tuned on a small amount of real chip data.

**Constraints that shape the design.**

- **Latency.** On a superconducting chip, a round of checks comes about every microsecond, so the decoder must keep pace, which usually means specialised hardware such as FPGAs or ASICs close to the fridge. Neural decoders are accurate but heavy; fast ones are an active goal.
- **Training data.** Simulators assume a noise model; real noise differs. Mix both.
- **Generalisation.** A decoder trained at distance 5 should work at distance 7, which is harder for networks than for matching algorithms.

**Other tools.** Reinforcement learning for pulse design (Niu and colleagues, 2019; Baum and colleagues, 2021); Bayesian optimisation for calibration; machine learning for qubit readout; AlphaTensor-Quantum (Ruiz and colleagues, 2024) for reducing T-gate counts in circuits.

**Failure modes.** Over-fitting to a noise state that has drifted; decoders that work on average but fail on rare bursts; and black boxes that are hard to trust inside a safety-critical loop.

?? Why is a neural decoder's speed a design problem?
- Neural networks cannot run on computers.
- *The chip produces a new round of checks about every microsecond, and the decoder must keep up or errors pile up.
- Because quantum computers do not produce data.
- Because decoders must run at room temperature only.
>> Real-time use needs very low latency, often on dedicated hardware.

## 5
**Decoding.** Torlai and Melko (2017) and Baireuther and colleagues (2018) showed that neural networks can decode small topological codes and handle correlated noise. Bausch and colleagues (2024), the AlphaQubit paper, beat leading decoders on real-chip data at distance 3 and 5, and the approach was also tested in simulation on larger codes.

**Control and design.** Bukov and colleagues (2018) and Niu and colleagues (2019) used reinforcement learning to find control sequences for quantum gates. Baum and colleagues (2021) ran such a method on a real superconducting device to design gates that tolerate control errors. Ruiz and colleagues (2024) adapted AlphaTensor to find quantum circuits with fewer costly T gates than previous methods.

**Tuning.** Kalantre and colleagues (2019) used neural networks to recognise the states of quantum-dot devices, a step towards automated tuning of spin-qubit chips.

**A review of the field.** Dawid and colleagues (2022) surveyed machine learning across quantum science.

**Open problems.**

- Fast, real-time, scalable neural decoders that are as dependable as matching.
- Methods that adapt as the hardware drifts, with little new data.
- Trust and verification: how to be sure a learned controller will not fail silently.
- Whether a loop where AI builds ever better quantum machines, which in turn serve AI, becomes a real engineering path.

?? What was new about AlphaQubit (2024)?
- It was the first quantum computer.
- *A neural decoder trained on real chip data beat leading standard decoders on small codes, though it was too slow for real time.
- It decoded quantum computers' power usage.
- It removed noise entirely.
>> It showed learned decoders can capture real noise better than hand-built ones.

@@ quantum-cloud
say: Real quantum chips are reached through cloud services: you send a circuit, wait in a queue, and get back counts of what was measured.
mixup: A quantum computer in the cloud is not running your code in some special quantum language like Python on a faster machine. You send a small circuit, it runs many times (shots), and you get statistics back. And you do not get a single answer per run: each shot gives one random outcome.
real: In May 2016 IBM put a 5-qubit superconducting quantum processor online and invited anyone to run circuits on it through a web page, a service first called the IBM Quantum Experience. IBM described it as the world's first quantum computing platform delivered through the cloud, and it let members of the public run programs on a real quantum processor. Within a few years, Amazon (Braket) and Microsoft (Azure Quantum) built cloud services that give access to machines from several different hardware makers.

## 1
Imagine a huge, delicate telescope on a mountain. You cannot take it home. Instead you send a request: "point at this star for an hour." Your request waits in a line with others. When your turn comes, the telescope runs it, and photos come back to you.

A **quantum computer in the cloud** works that way. The machines are large, cold and expensive, so they live in a few labs and data centres. You write a circuit on your own laptop, send it over the internet, wait in a queue for your turn, and get back a list of results.

The results come as counts. A circuit is run many times, say 1,000, and you get a tally: "00 came up 497 times, 11 came up 489 times". That is how you read a quantum answer.

?? What do you get back from a quantum computer in the cloud?
- A single exact answer.
- *A tally of how often each result was measured over many runs.
- The machine itself.
- A picture of the qubits.
>> Each run gives one random outcome, so you collect statistics over many runs.

## 2
A **quantum cloud service** lets you submit [[quantum-circuits]] to real quantum processors, or to simulators, over the internet, like any other [[cloud]] resource.

**The flow.**

1. **Write** a circuit with a software kit such as Qiskit, Cirq, PennyLane or the Braket SDK.
2. **Compile** it for the chosen chip ([[transpiling]]): turn your gates into the ones the chip supports and fit its layout.
3. **Submit** a job: the circuit and the number of **shots**.
4. **Wait** in a queue ([[queues]]). Each chip runs one job at a time, so jobs line up.
5. **Receive** counts: how often each bitstring was measured.

**Who offers it.** IBM Quantum (superconducting chips), Amazon Braket (hardware from several companies, such as IonQ, Rigetti and QuEra, and simulators), Microsoft Azure Quantum (access to partners' machines), Google Quantum AI (for selected researchers), and the makers' own portals.

**Why it matters.** It lets students, start-ups and researchers use real hardware with no cooling plant of their own, and lets companies compare machines on the same circuit.

**What it is not.** It is not interactive. A job can wait minutes or hours, and you cannot look inside a running qubit.

**How to think about it.** Quantum cloud services are a shared scientific instrument, more like a telescope or a particle detector than like a server. You plan the experiment carefully because each request is costly, and the output is data you analyse with statistics.

?? Why does your job wait in a queue?
- The internet is slow.
- *Each chip runs one circuit job at a time and many users share it.
- Qubits need to warm up.
- The compiler is broken.
>> One shared machine, many users: jobs are lined up.

## 3
**Reading counts.** A circuit prepares a "Bell state", $(|00\rangle + |11\rangle)/\sqrt2$. In a perfect world you would see 00 half the time, 11 half the time, never 01 or 10. On real hardware, an example run of 1,000 shots might give:

| Outcome | Counts | Share |
|---|---|---|
| 00 | 492 | 49.2% |
| 11 | 478 | 47.8% |
| 01 | 17 | 1.7% |
| 10 | 13 | 1.3% |

The 3% in 01 and 10 are errors from noise and readout. The 00 and 11 shares differ from 50% partly by chance.

**How much chance?** For a true probability $p = 0.5$ and $N = 1000$ shots, the standard error of an estimated share is

$$\sqrt{\frac{p(1-p)}{N}} = \sqrt{\frac{0.25}{1000}} \approx 0.016,$$

so about 1.6 percentage points. Seeing 49.2% instead of 50% is well inside that. To halve the uncertainty you need four times the shots.

**What a job costs, in time and money.** Running 1,000 shots of a short circuit takes on the order of a second of chip time, since each shot takes a few hundred microseconds. The queue wait is usually much longer. Billing is commonly a fee per job plus a fee per shot, depending on the machine. As an illustration only, with a fee of $0.30 per job and $0.01 per shot, 1,000 shots cost $0.30 + $10.00 = $10.30. Check each provider's current prices.

**Simulator versus hardware.** A simulator ([[statevector-sim]]) is free of noise, instant, and limited to about 30 to 40 qubits. Hardware is real but noisy and slow.

?? To halve the statistical uncertainty of a measured probability, how many more shots do you need?
- Twice as many.
- *Four times as many.
- Half as many.
- Ten times as many.
>> The error falls as $1/\sqrt{N}$, so halving it needs $4N$.

## 4
```python
from qiskit import QuantumCircuit
from qiskit.transpiler.preset_passmanagers import generate_preset_pass_manager
from qiskit_ibm_runtime import QiskitRuntimeService, SamplerV2 as Sampler

service = QiskitRuntimeService()                       # uses your saved account
backend = service.least_busy(operational=True, simulator=False, min_num_qubits=2)

qc = QuantumCircuit(2, 2)
qc.h(0); qc.cx(0, 1); qc.measure([0, 1], [0, 1])       # Bell state

pm = generate_preset_pass_manager(optimization_level=1, backend=backend)
isa = pm.run(qc)                                       # fit the chip's gates and layout

sampler = Sampler(mode=backend)
job = sampler.run([isa], shots=1000)
print(job.job_id())                                    # keep this; you can fetch results later
counts = job.result()[0].data.c.get_counts()           # "c" is the default classical register
print(counts)
```

**Practical points.**

- **Primitives.** Modern services offer two high-level calls: *sample* (counts of bitstrings) and *estimate* (average values of observables, used in chemistry and [[vqe]]). Estimators can add [[error-mitigation]] automatically.
- **Sessions and batches.** For loops such as [[hybrid-loop|hybrid loops]], a session reserves the machine for a series of linked jobs, so you do not wait in the queue each time.
- **Calibration data.** The chip's error rates change every day. The service publishes them; read them before you pick a chip, and compile close to run time.
- **Dynamic circuits.** Some chips let a circuit measure a qubit mid-run and use the result to decide later gates.
- **Debug habits.** Test on a simulator first; run a tiny circuit with known answer on the hardware to check readout; record backend name, date and calibration with every result so it can be reproduced; and compare against noise-model simulation.

**Failure modes.** Jobs that sit in the queue; circuits compiled to far more gates than expected (check depth after compiling); results from a chip that was recalibrated mid-job; and silent assumptions about qubit labels.

?? Why run a tiny circuit with a known answer on the hardware first?
- To warm up the chip.
- *To check that readout and the chip are behaving before spending time and money on the real experiment.
- Because the service requires it.
- To make the queue shorter.
>> A known answer is a quick test of the whole pipeline.

## 5
**Where it is going.** Cloud services are moving from "send a circuit, get counts" to **quantum-centric supercomputing**: quantum chips sitting beside classical supercomputers and GPUs, with classical code and quantum calls interleaved at low latency, and error mitigation and later error correction handled by the service ([[hybrid-loop]]).

**Trust and privacy.** If you send a circuit to someone else's machine, how can you be sure it was run honestly, and how can you keep it private? Broadbent, Fitzsimons and Kashefi (2009) described **blind quantum computing**, where a client with only simple quantum abilities can have a server run a computation without learning the input, the program or the output. Barz and colleagues (2012) demonstrated a small version with photons. Mahadev (2018) showed how a purely classical client can verify the work of a quantum server, using cryptography, which is a step towards checking cloud results when the problem is too hard to check classically.

**Access and fairness.** Who gets time on scarce hardware, and at what price? Research on scheduling, shared calibration, and fair queues is still young. Open-access plans offer limited free time to students and researchers.

**Open questions.**

- How to run workflows that mix classical and quantum steps with low delay.
- How to verify cloud quantum results at scale when classical checking is impossible.
- How to benchmark services fairly ([[quantum-benchmarks]]), since a machine's quality changes daily.
- Whether the cloud model survives once machines are common, or whether companies will want their own.

?? What does Mahadev's 2018 result make possible, in principle?
- Running quantum computers without any hardware.
- *A purely classical client can verify that a quantum server computed correctly.
- Faster queues.
- Copying quantum states.
>> It uses cryptography so a classical user can check the quantum server's answers.

@@ statevector-sim
say: An ordinary computer can store the full state of a few dozen qubits, but every extra qubit doubles the memory, so even supercomputers give up at around fifty.
mixup: A simulator is not a real quantum computer, and it does not run "quantum" faster. It works out every amplitude with ordinary arithmetic. That is why it is perfect for small tests and learning, and hopeless beyond about fifty qubits for general circuits.
real: In 2017 Thomas Häner and Damian Steiger of ETH Zurich published "0.5 petabyte simulation of a 45-qubit quantum circuit", running on the Cori II supercomputer at the NERSC centre in California. Storing every amplitude of 45 qubits needs about half a petabyte of memory, which is why they needed a supercomputer. Their paper is a landmark in the push to simulate quantum circuits at the limit of what classical machines can hold.

## 1
Imagine you want to know every possible outcome of tossing coins. One coin: 2 outcomes. Two coins: 4. Ten coins: 1,024. Thirty coins: about a billion. Fifty coins: over a million billion. Writing the list on paper becomes impossible long before you reach fifty.

A quantum computer with $n$ qubits carries a number for every one of those outcomes. A **state-vector simulator** is an ordinary computer pretending to be a quantum one by keeping that whole list of numbers in memory and updating all of them whenever a gate is applied.

With 20 qubits, the list fits in a phone. With 30, a good laptop is stretched. At 50, no machine on Earth can hold it. So simulators are wonderful for learning and testing small circuits, and they hit a wall that real quantum hardware is built to climb over.

?? Why does a simulator stop working at around fifty qubits?
- The qubits get too hot.
- *The list of numbers it must store doubles with every added qubit, so the memory runs out.
- The software is too old.
- Gates take too long to define.
>> Memory grows as $2^n$, which doubles with each extra qubit.

## 2
A **state-vector simulator** keeps the full quantum state of $n$ qubits as $2^n$ complex numbers (amplitudes), and applies each gate of a [[quantum-circuits|circuit]] by multiplying the vector by the gate's matrix. At the end it can show every amplitude, or sample measurements.

**Why $2^n$?** The state of $n$ qubits is built with the [[tensor-product]]: two qubits have 4 amplitudes, three have 8, and so on. This is [[exp-log|exponential growth]] in action.

**What you can do with one.**

- Learn: see every amplitude of a [[superposition]] or [[entanglement|entangled]] state, which a real chip never reveals.
- Test: debug a circuit before spending money on hardware.
- Train: run [[qml|quantum machine learning]] and [[vqe]] experiments, where you need exact gradients.
- Check claims: the benchmark that decides whether a quantum device beats classical machines is the best simulation ([[quantum-advantage]]).

**Why GPUs.** A gate is a huge, regular multiply-and-add over a long vector. That is the kind of work [[gpu|GPUs]] do best, with thousands of cores and fast memory ([[hbm]]).

**What it is not.** It is not a faster quantum computer, and it is not noisy unless you add noise on purpose.

**How to think about it.** A simulator is a microscope for a quantum circuit: precise but limited in the size of what it can look at. When a problem is small enough to simulate, you do not need a quantum computer. The interesting problems are the ones no simulator can hold.

?? Why are GPUs good at state-vector simulation?
- GPUs are made of qubits.
- *Applying a gate means the same arithmetic on a huge vector, which suits thousands of parallel cores and fast memory.
- GPUs are cooler.
- They store fewer numbers.
>> Gates are regular, parallel operations on large arrays.

## 3
**A circuit by hand.** Two qubits, amplitudes in the order $|00\rangle, |01\rangle, |10\rangle, |11\rangle$ (qubit 0 written first). Start: $(1, 0, 0, 0)$.

**Step 1: Hadamard on qubit 0.** The gate mixes pairs of amplitudes that differ only in qubit 0: ($|00\rangle$ with $|10\rangle$) and ($|01\rangle$ with $|11\rangle$). For each pair $(a, b) \to \left(\frac{a+b}{\sqrt2}, \frac{a-b}{\sqrt2}\right)$.

- Pair ($a_{00}, a_{10}$) = (1, 0) becomes $(0.707, 0.707)$.
- Pair ($a_{01}, a_{11}$) = (0, 0) stays (0, 0).

New vector: $(0.707, 0, 0.707, 0)$.

**Step 2: CNOT, control qubit 0, target qubit 1.** It flips qubit 1 whenever qubit 0 is 1, so it swaps the amplitudes of $|10\rangle$ and $|11\rangle$:

$(0.707, 0, 0, 0.707)$.

That is the Bell state: 00 and 11 each with probability $0.707^2 = 0.5$.

**Memory for $n$ qubits** at 16 bytes per amplitude (double precision):

| $n$ | Amplitudes | Memory |
|---|---|---|
| 20 | about 1 million | 16 MiB |
| 30 | about 1.07 billion | 16 GiB |
| 35 | about 34 billion | 512 GiB |
| 40 | about $1.1 \times 10^{12}$ | 16 TiB |
| 50 | about $1.1 \times 10^{15}$ | 16 PiB |

An 80 GB GPU holds up to 32 qubits (64 GiB) in double precision, or 33 in single. Eight such GPUs in one server hold 35.

**Time per gate on a GPU.** For 30 qubits, a gate reads and writes the 16 GiB vector once: about 34 GB of traffic. At an illustrative memory speed of 2 TB/s, that takes about 17 ms. A circuit of 10,000 gates takes about 3 minutes. Speed is limited by memory traffic, not by arithmetic.

?? What is the memory needed for the full state of 40 qubits in double precision?
- About 16 GB.
- *About 16 TiB.
- About 16 PiB.
- About 16 MB.
>> $2^{40} \times 16$ bytes $\approx 1.76 \times 10^{13}$ bytes, about 16 TiB.

## 4
```python
import numpy as np

def apply_1q(state, U, k, n):
    """Apply a 2x2 gate U to qubit k (qubit 0 = leftmost) of an n-qubit state."""
    psi = state.reshape([2] * n)
    psi = np.moveaxis(psi, k, 0)
    psi = np.tensordot(U, psi, axes=(1, 0))      # mixes amplitude pairs along axis k
    return np.moveaxis(psi, 0, k).reshape(-1)

H = np.array([(1, 1), (1, -1)]) / np.sqrt(2)
state = np.zeros(2**3, dtype=complex); state[0] = 1
state = apply_1q(state, H, 0, 3)
```
Qiskit orders qubits the other way round (qubit 0 is the least significant), so check the convention before comparing outputs.

```python
# Same idea at scale with GPU acceleration (Qiskit Aer)
from qiskit_aer import AerSimulator
sim = AerSimulator(method="statevector", device="GPU", precision="single")
```

**Tools.** Qiskit Aer, NVIDIA cuQuantum (cuStateVec, cuTensorNet) and CUDA-Q, Google's qsim, Qulacs, PennyLane's `lightning.gpu`. Distributed versions split the vector across GPUs and nodes, and pay for communication when a gate touches qubits stored on different devices.

**Choosing a method.**

| Method | Cost | Works well when |
|---|---|---|
| State vector | $2^n$ memory | Up to about 35 to 40 qubits, any circuit |
| Tensor network / MPS | Depends on entanglement | Low-entanglement or shallow circuits, many qubits |
| Stabiliser (Clifford) | Polynomial | Circuits made only of Clifford gates; thousands of qubits (Stim) |
| Pauli propagation | Depends on gate angles | Near-Clifford circuits; local observables |

**Tricks.** Single precision halves the memory. Gate fusion merges neighbouring gates into one bigger matrix to cut memory passes. Simulators also support automatic differentiation, so training a circuit can use exact gradients instead of the shift rule ([[parameter-shift]]).

**Failure modes.** Out-of-memory crashes (the memory estimate is exact, so do the sum first); qubit-order mix-ups; and floating-point drift over thousands of gates.

?? Why does single precision let a simulator handle one more qubit?
- Fewer gates are needed.
- *Each amplitude takes half the memory, so the same memory holds twice as many amplitudes, which is one more qubit.
- It removes entanglement.
- It speeds up the qubits.
>> One extra qubit doubles the amplitudes, and halving the bytes per amplitude pays for it.

## 5
**A moving yardstick.** Simulation is how quantum advantage claims are judged. Google's 2019 Sycamore experiment was said to take a supercomputer thousands of years to simulate. IBM researchers (Pednault and colleagues, 2019) replied that using disk storage as well as memory, a state-vector method could do it in days. Later tensor-network methods (following Markov and Shi, 2008) simulated the same task on GPU clusters in far less time, showing how claims can shrink as classical methods improve. The Häner and Steiger run shows the brute-force limit.

**Beating the wall.** Tensor-network methods exploit structure. Tindall and colleagues (2024) simulated IBM's 127-qubit "utility" experiment this way, soon after it was announced. Bravyi and Gosset (2016) showed that circuits with few non-Clifford gates are cheap to simulate. Aharonov, Gao, Landau, Liu and Vazirani (2023) gave a classical algorithm showing that noisy random circuits, past a certain depth, lose their hardness: noise helps the classical side.

**AI link.** Simulators supply gradients and training data for [[qml]], for [[ai-for-quantum]], and for learning to decode errors. Differentiable simulators run on the same GPUs and frameworks as deep learning.

**Open questions.**

- Where exactly is the boundary between circuits that can be simulated cheaply by structure and those that truly need quantum hardware?
- How should advantage claims be checked when the classical rival keeps improving?
- Can simulators scale to training large quantum models?

?? What did Pednault and colleagues (2019) show about Google's Sycamore experiment?
- It was fully wrong.
- *With disk storage as well as memory, a classical state-vector method could simulate it in days, not thousands of years.
- It required no supercomputer at all.
- It could never be simulated.
>> Better classical methods weakened the claimed gap, which is why advantage claims must be tested against the best simulator.

@@ quantum-benchmarks
say: Quantum computers are compared honestly by measuring gate accuracy, error rates and how deep a circuit can run, not by counting qubits.
mixup: The number of qubits on a chip is not its score. A machine with fewer, better qubits can beat one with many noisy ones, and one benchmark number never tells the whole story.
real: In 2019 a team at IBM (Cross, Bishop, Sheldon, Nation and Gambetta) proposed "quantum volume", a single number meant to capture how large a random circuit a machine can run correctly, taking in the number of qubits, their error rates, their connections and the quality of the compiler. It rises by a factor of two for each extra qubit-width the machine can handle with equal depth. By 2024 trapped-ion machines from Quantinuum had reported quantum volumes above one million, which says far more about their quality than their qubit counts do.

## 1
Two cars: one advertises 12 cylinders, the other 4. Which is better? You cannot tell from cylinders. You would test them: how fast on a straight, how fast round a bend, how far on a litre of fuel, whether they break down.

Quantum computers have the same problem. "This chip has 100 qubits" is like "this car has 12 cylinders". A chip may have many qubits that are so noisy that after a few steps, the answer is random. Another may have few but good ones.

**Benchmarking** is the practice of testing a quantum computer fairly: run standard circuits, measure how often it gets the right answer, and how long it stays right. It lets you compare machines made from different kinds of qubits on the same ruler.

?? Why is a qubit count alone a poor measure of a quantum computer?
- Qubits are hard to count.
- *Noisy qubits give wrong answers, so what matters is how many good operations the machine can do.
- All machines have the same number.
- Counting qubits is banned.
>> Quality matters as much as quantity.

## 2
**Quantum benchmarking** measures how well a quantum computer performs, at three levels.

1. **Component level.** How accurate is each gate, each readout, how long do qubits last? Measured by **randomised benchmarking** (RB), which gives an average error per gate.
2. **System level.** Can the machine run a whole circuit? **Quantum volume**, **cross-entropy benchmarking (XEB)** and similar tests run random circuits of growing size and check whether the output is still correct.
3. **Application level.** Can it solve a task that matters, such as a chemistry energy or an optimisation, as well as a classical solver? This is where [[quantum-advantage]] claims are judged.

**Why it matters.** Companies use different qubits ([[qubit-hardware]]) and make bold claims. Without honest, shared tests, nothing can be compared, as with any [[benchmarks|benchmark]] in AI: a test is only useful if everyone measures the same way and cannot easily game it.

**What it measures.** Chiefly the damage from noise ([[decoherence]]), but also connectivity, speed and the compiler.

**What it is not.** A single score. A machine can lead on one test and trail on another.

**How to think about it.** Think of three questions: how good is each part, how good is the whole at generic work, and how good is it at the job I care about. The shift in the field is from the first towards the third: benchmarks for useful work are replacing raw qubit counts.

?? Which benchmark gives an average error per gate?
- Quantum volume.
- *Randomised benchmarking.
- The number of qubits.
- The queue length.
>> RB runs random gate sequences of growing length and fits how quickly the answer degrades.

## 3
**Randomised benchmarking by hand.** Apply a random sequence of $m$ gates to one qubit, followed by the single gate that should undo them all, then measure. In a perfect machine the qubit returns to $|0\rangle$. In a real one, the chance of success decays as

$$F(m) = A\,p^m + B,$$

where $p$ measures the gate quality. For a single qubit, the average error per gate is $r = (1 - p)/2$.

Take $A = B = 0.5$ and $p = 0.998$:

| Length $m$ | $p^m$ | $F(m)$ |
|---|---|---|
| 1 | 0.998 | 0.999 |
| 100 | 0.819 | 0.909 |
| 500 | 0.368 | 0.684 |
| 1,000 | 0.135 | 0.568 |

The error per gate is $r = (1 - 0.998)/2 = 0.001$, a fidelity of 99.9%. Notice that the method does not need perfect preparation or readout: those errors only move $A$ and $B$.

**Why bother with a circuit-level test?** Suppose each two-qubit gate is wrong 0.5% of the time. For a circuit of 200 such gates, the chance of no error at all is $0.995^{200} \approx 0.37$. Gate errors alone limit how deep a circuit can run.

**Quantum volume.** Run random square circuits (width $n$, depth $n$). A "heavy output" is a result whose ideal probability is above the median. An ideal machine gives heavy outputs about $(1 + \ln 2)/2 \approx 85\%$ of the time. The machine passes width $n$ if its heavy-output share is above $2/3$ with good confidence. If it passes $n = 5$ but fails $n = 6$, then quantum volume $= 2^5 = 32$.

?? A machine passes the quantum volume test at width 6 but not at width 7. What is its quantum volume?
- 6
- 7
- *64
- 128
>> Quantum volume is $2^n$ for the largest passing width: $2^6 = 64$.

## 4
```python
import numpy as np
from scipy.optimize import curve_fit

m = np.array([1, 50, 100, 200, 400, 800, 1200])                # sequence lengths
F = np.array([0.999, 0.95, 0.91, 0.84, 0.74, 0.60, 0.55])      # measured survival (example data)
f = lambda m, A, p, B: A * p**m + B
(A, p, B), _ = curve_fit(f, m, F, p0=[0.5, 0.99, 0.5])
r = (1 - p) / 2                                                  # one-qubit error per gate
print(f"p = {p:.4f}, error per gate = {r:.2e}")
```

With a real backend, Qiskit Experiments has `StandardRB(physical_qubits=[0], lengths=..., num_samples=...)`, which runs the sequences and fits for you.

**The main tests.**

| Test | What it measures | Strength | Weakness |
|---|---|---|---|
| Randomised benchmarking (Knill and colleagues, 2008; Magesan, Gambetta and Emerson, 2011) | Average gate error | Tolerant of readout error; cheap to run | Averages hide bad gates and correlated errors |
| Quantum volume | Largest square random circuit passed | One number; includes compiler and connectivity | Grows slowly; limited to small widths; needs a classical check |
| Linear XEB | $F = 2^n\langle P(x_i)\rangle - 1$ | Used for big random circuits (Google 2019) | Needs classical simulation to compute $P$ |
| EPLG, CLOPS | Error per layered gate over a chain; speed in circuit layers per second | Scales to large chips; adds speed | Measures one pattern |
| Mirror circuits | Random circuit followed by its inverse | No simulation needed | Easier than real tasks |
| Application benchmarks | Chemistry, optimisation, finance tasks | Closest to real use | Hard to define fairly |

**Debugging habits.** Test each qubit and each pair; look for outliers instead of just the mean; run the test again later, since errors drift ([[ai-for-quantum]]); and record the compiler settings, since they change scores ([[transpiling]]).

**Failure modes.** Benchmarks tuned to flatter one design; tests too easy for a modern machine; and numbers that cannot be checked because the classical computation is too big.

?? Why is randomised benchmarking popular?
- It tests every possible circuit.
- *It gives an average gate error that is not distorted by errors in state preparation and readout.
- It needs no qubits.
- It always shows 100% fidelity.
>> Those errors only change the fit's constants, not the decay rate that gives the gate error.

## 5
**Origins.** Knill and colleagues (2008) introduced randomised benchmarking on trapped ions, finding an error of roughly half a percent per gate. Magesan, Gambetta and Emerson (2011) put it on solid theory. Boixo and colleagues (2018) proposed cross-entropy benchmarking for large random circuits, used in Google's 2019 experiment. Aaronson and Chen (2017) described the heavy-output idea that quantum volume uses.

**Whole-system views.** Blume-Kohout and Young (2020) proposed "volumetric" benchmarking: map a machine's capability across width and depth in one picture rather than one number. Proctor and colleagues (2022) applied this with families of circuits that are hard to game. McKay and colleagues (2023) introduced error per layered gate (EPLG) to measure large chips, and Wack and colleagues (2021) proposed three attributes to report together: quality, speed (CLOPS) and scale.

**Towards useful tasks.** The field is moving to application-level tests and to benchmarks for error-corrected machines, such as logical error per round and the rate at which it falls with code size ([[qec]]). Public programmes, such as DARPA's Quantum Benchmarking Initiative, ask for credible evidence of useful performance.

**Open questions.**

- Which single test, if any, predicts usefulness on real problems?
- How to benchmark when the answer cannot be verified classically?
- How to stop benchmarks being gamed by tuning to the test, as seen in AI ([[benchmarks]])?
- How to compare an error-corrected machine with a noisy one?

?? What does an application-level benchmark add over randomised benchmarking?
- It is faster to run.
- *It tests the machine on a task that matters, not just on generic gates.
- It uses fewer qubits.
- It needs no classical computer.
>> Good gate numbers do not guarantee a useful answer, so tasks are tested directly.

@@ error-mitigation
say: Error mitigation estimates how noise has damaged a result and removes the damage afterwards, as a stopgap until full error correction arrives.
mixup: Error mitigation is not error correction. It does not fix any qubit while the circuit runs. It gives a better estimate of an average value by running extra circuits and doing arithmetic, and the cost grows quickly as circuits get bigger.
real: In 2017 Kristan Temme, Sergey Bravyi and Jay Gambetta at IBM published "Error mitigation for short-depth quantum circuits", describing two methods for estimating noise-free averages from noisy hardware: extrapolating to zero noise, and cancelling noise with a weighted mix of extra circuits. Li and Benjamin proposed related ideas the same year. Two years later, IBM researchers (Kandala and colleagues, 2019) showed on a real superconducting chip that such methods extended the reach of noisy hardware.

## 1
Imagine weighing yourself on a bathroom scale that always adds a little too much. You do not throw the scale away. You step on it with a 1 kg bag, then a 2 kg bag, and see how the reading rises. From that pattern you work out what the scale would have said with nothing extra, and what you really weigh.

**Error mitigation** works like that. Today's quantum chips are noisy, and every result is a little off. Instead of fixing the chip, you learn how the noise behaves and use arithmetic to take its effect back out of the answer.

It is a stopgap. It works on small jobs and costs more and more as the job grows. For long jobs the real fix is error correction, which is why mitigation is called a bridge.

?? How is error mitigation different from error correction?
- It is the same thing.
- *It cleans up the final estimate by arithmetic on extra runs; it does not fix qubits while the circuit runs.
- It uses more qubits.
- It stops the noise from happening.
>> Mitigation is done after the fact, on statistics, not during the computation.

## 2
**Error mitigation** is a family of methods for getting a better estimate of an [[expectation-values|expectation value]], an average over many runs, from a noisy quantum computer. They run extra circuits and combine the results classically.

**Main methods.**

- **Readout mitigation.** Measure how often a 0 is misread as a 1 and the reverse, then invert that.
- **Zero-noise extrapolation (ZNE).** Deliberately make the circuit noisier (for example, by adding pairs of gates that cancel in theory), measure at several noise levels, and extrapolate back to zero noise.
- **Probabilistic error cancellation (PEC).** Learn the noise, then run a random mix of circuits whose average cancels it.
- **Symmetry checks.** If the answer must obey a rule (such as a fixed particle number), throw out runs that break it.
- **Dynamical decoupling.** Insert pulses during idle times to cancel slow noise ([[decoherence]]).

**Why it matters.** It gives useful results today, before [[qec]] machines exist. Most published quantum results on current hardware use some mitigation.

**What it is not.** It does not improve single-shot answers, only averages. It cannot make an arbitrarily deep circuit work. And it adds cost: more circuits, more shots.

**How to think about it.** Error mitigation trades shots for accuracy. It spends measurement time to buy back precision that noise took away. It works on averaged quantities, which is why it pairs with [[vqe]] and simulation tasks, and not with algorithms that need a single clean bitstring, such as [[shor|Shor's]].

?? What kind of quantity does error mitigation improve?
- A single measurement outcome.
- *An average (expectation value) over many runs.
- The number of qubits.
- The temperature.
>> Mitigation corrects statistics, not individual shots.

## 3
**Readout mitigation by hand.** Suppose the chip reads a true 0 as 0 with probability 0.97 (so 3% flip to 1), and a true 1 as 1 with probability 0.94 (so 6% flip to 0). You measure "1" in 60% of shots. What is the true chance $q$ of 1?

$$0.60 = 0.03\,(1 - q) + 0.94\,q = 0.03 + 0.91\,q \;\Rightarrow\; q = \frac{0.57}{0.91} \approx 0.626.$$

The raw 0.60 was biased low by readout error; the corrected value is 0.626.

**Zero-noise extrapolation by hand.** Say the ideal average of an observable is 1.00, and noise shrinks it. You run the circuit at noise scale 1 (normal), 2 and 3 (made noisier by folding gates), and get 0.82, 0.67 and 0.55.

- **Straight line through the first two** (extrapolate to 0): slope $= 0.67 - 0.82 = -0.15$ per unit, so at 0 the value is $0.82 + 0.15 = 0.97$.
- **Curve through all three** (Richardson): the weights for scale factors 1, 2, 3 evaluated at 0 are $3, -3, 1$, giving $3(0.82) - 3(0.67) + 1(0.55) = 2.46 - 2.01 + 0.55 = 1.00$.

Raw reading 0.82; mitigated estimates 0.97 and 1.00. The cost is three times the circuits, and the extrapolation amplifies the shot noise.

**The price of cancelling noise.** In PEC, each noisy gate is cancelled using weighted random circuits, with a "cost factor" $\gamma$ slightly above 1. Over $G$ gates the total cost is $\gamma^G$, and the shots needed grow as its square. With $\gamma = 1.005$ per gate and $G = 1{,}000$: $\gamma^G = e^{1000 \ln 1.005} \approx 146$, and the shots needed grow by about $146^2 \approx 21{,}000$ times. Small improvements in gate quality pay off hugely.

?? In the ZNE example, why is the three-point estimate (1.00) closer to the ideal than the raw reading (0.82)?
- It uses more qubits.
- *It extrapolates from noisier runs back to the zero-noise point, undoing the shrinking caused by noise.
- It ignores noise.
- It repeats the same run.
>> The trend across noise levels reveals what the noise-free value would have been.

## 4
```python
from mitiq import zne
from mitiq.zne.inference import RichardsonFactory
from mitiq.zne.scaling import fold_global

def execute(circuit):
    """Run on a backend and return an expectation value (user supplied)."""
    ...

mitigated = zne.execute_with_zne(
    circuit, execute,
    factory=RichardsonFactory(scale_factors=[1, 2, 3]),
    scale_noise=fold_global)
```

In Qiskit Runtime, the estimator takes a `resilience_level` option that switches on bundles of these methods; higher levels add more circuits.

**Choosing a method.**

| Method | Needs | Cost | Best for |
|---|---|---|---|
| Readout mitigation | Calibration of misreads | Small | Always |
| ZNE | A way to scale noise | A few times more circuits | Moderate depth; no noise model needed |
| PEC | A learned noise model | Grows exponentially with gate count | High accuracy on small circuits |
| Symmetry verification | A known symmetry | Discards some shots | Chemistry |
| Learning-based (Clifford data regression) | Classically simulable training circuits | Moderate | Circuits near Clifford |

**Practical notes.**

- **Bias and variance.** Extrapolation adds bias if the model is wrong (the noise may not be exponential in the scale factor) and variance because noise is amplified. Always check against a case with a known answer.
- **Noise drifts.** A noise model learned this morning can be out of date by the afternoon. Learn it near the time of the run.
- **Combine** with dynamical decoupling and good compilation ([[transpiling]]) first. Mitigation works best on a circuit that is already good.
- **Report** raw and mitigated values together, with error bars.

**Failure modes.** Over-trusting a mitigated number whose error bar grows exponentially; mitigation tuned on a simulator that hides the real noise; and results that look right because the mitigation matched the benchmark but not the real task.

?? Why report raw results alongside mitigated ones?
- To make the paper longer.
- *So readers can see how much the mitigation changed the answer and judge the extra uncertainty.
- Because raw results are always right.
- Mitigation has no effect.
>> A large correction should be visible and come with honest error bars.

## 5
**Foundations.** Temme, Bravyi and Gambetta (2017) and Li and Benjamin (2017) introduced ZNE and PEC. Kandala and colleagues (2019) showed them improving a real chip's results. Kim and colleagues (2023) at IBM used mitigation, with ZNE and learned noise models, to get usable averages from a 127-qubit chip; classical groups then reproduced the result with tensor networks, which shows the target keeps moving ([[quantum-advantage]]). van den Berg and colleagues (2023) made PEC more practical by learning a sparse noise model with a number of parameters that grows only modestly with chip size. Strikis and colleagues (2021) used machine learning to learn the correction from training circuits that can be simulated.

**Limits.** Takagi and colleagues (2022) proved general lower bounds on the cost of mitigation, and Quek and colleagues (2024) showed that for deep random circuits, the number of shots needed grows exponentially with depth, whatever method is used. So mitigation can extend reach but cannot stand in for error correction indefinitely. Cai and colleagues (2023) wrote a comprehensive review.

**Meeting in the middle.** Active areas include mitigation inside error-corrected machines (for the rare, costly gates), combining mitigation with partial error detection, and using [[ai-for-quantum|AI]] to learn the noise.

**Open questions.**

- How deep can mitigation reach on useful problems before the cost is prohibitive?
- Can mitigation be made reliable when noise drifts or is correlated?
- When error-corrected machines arrive, does mitigation still have a role?

?? What did Quek and colleagues (2024) show about error mitigation?
- It can fully replace error correction.
- *For deep random circuits, the number of shots needed grows exponentially with depth, whatever method is used.
- It never works.
- It removes the need for shots.
>> There is a limit: mitigation can bridge the gap for a while, but not forever.
