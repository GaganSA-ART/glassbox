@@ mcmc
say: MCMC draws samples from a distribution you cannot sample directly, by walking through it with a Markov chain built so that the time it spends at each place matches the probability there.
mixup: MCMC samples are not independent: each one is a small step from the last, so a thousand MCMC samples hold less information than a thousand independent draws. And "it ran without errors" does not mean "it converged": you must check the chain.
real: In 1953 Nicholas Metropolis, Arianna Rosenbluth, Marshall Rosenbluth, Augusta Teller and Edward Teller published a method for simulating the behaviour of interacting particles on the MANIAC computer at Los Alamos, by making random moves and accepting or rejecting them by a simple rule. This Metropolis algorithm is the ancestor of the MCMC samplers that statisticians, physicists and machine learning researchers use today.

## 1
Suppose you want to know where a city's people spend most of their time, but you have no map of the crowds. You drop a hiker in the city with simple rules: pick a random nearby spot; if it looks busier than where you stand, go there; if it looks quieter, go there only sometimes. Let the hiker wander for a long time and keep a diary of where they stand each day.

After years of wandering, the diary matches the crowd map: busy places appear many times, quiet places rarely. You never needed the whole map. You only needed to compare two nearby places at a time.

**Markov chain Monte Carlo** (MCMC) is this hiker. The "city" is a probability distribution too complicated to draw from directly, such as the beliefs of a scientific model about its unknown settings. The hiker's diary is a long list of samples that you can then use to answer questions: averages, ranges, and chances.

?? What does the hiker's diary of visited places end up matching?
- The shortest path through the city.
- *How much probability each place has: popular places appear more often.
- A random mixture of all places equally.
- Only the highest peak.
>> The rule for accepting or rejecting moves is built so that long-run visit frequency equals the target distribution.

## 2
**MCMC** builds a [[markov|Markov chain]], a random walk where the next step depends only on the current position, whose long-run behaviour (its stationary distribution) is the distribution you want. You run the walk and keep the positions as samples. It is the heavy-duty sibling of [[monte-carlo|Monte Carlo]] estimation, used when you cannot draw independent samples.

**The Metropolis rule.** From the current point $x$:

1. Propose a nearby point $x'$.
2. Compute the ratio $r = \dfrac{p(x')}{p(x)}$. Only the *ratio* is needed, so you can use an unnormalised density, which is the point: in Bayesian problems the normalising constant is the one thing you cannot calculate.
3. Accept the move with probability $\min(1, r)$. Otherwise stay and count the current point again.

**Why it matters.** It makes [[bayes|Bayesian inference]] practical for models with no tidy formula ([[conjugate-priors]] do not exist for them). It also underlies simulations in physics, chemistry and finance.

**What it is not.** Not an optimiser: it explores the whole distribution, not just the peak. And its draws are correlated, unlike [[sampling-stats|ordinary random samples]].

**How to think about it.** MCMC trades independence for generality. You get a guaranteed match to the target in the long run, provided the chain can reach everywhere and does not get stuck in one area. It builds on [[markov]] and [[monte-carlo]] and is a main method in [[approx-inference]]. Its modern relatives follow the slope of the distribution to take longer, smarter steps.

?? Why does the Metropolis rule only need the ratio of two densities?
- Because the chain never moves.
- *The unknown normalising constant cancels in the ratio, so you can work with an unnormalised density.
- Ratios are easier to print.
- Because the density is always one.
>> $p(x')/p(x)$ is unchanged if both are multiplied by the same constant.

## 3
**A three-place walk by hand.** The target has unnormalised weights A = 1, B = 2, C = 3, so the true probabilities are $\tfrac16, \tfrac26, \tfrac36$. The proposal picks one of the other two places with probability $\tfrac12$ each. Accept with $\min(1, \text{ratio})$.

| From | Propose | Ratio | Accept probability |
|---|---|---|---|
| A | B | 2/1 | 1 |
| A | C | 3/1 | 1 |
| B | A | 1/2 | 0.5 |
| B | C | 3/2 | 1 |
| C | A | 1/3 | 0.33 |
| C | B | 2/3 | 0.67 |

**Check that the long-run frequencies are right (detailed balance).** Flow from A to B per step is $\tfrac16 \times \tfrac12 \times 1 = \tfrac1{12}$. Flow back from B to A is $\tfrac26 \times \tfrac12 \times 0.5 = \tfrac1{12}$. They match. Flow from B to C is $\tfrac26 \times \tfrac12 \times 1 = \tfrac16$, and from C to B is $\tfrac36 \times \tfrac12 \times \tfrac23 = \tfrac16$. They match too. When all flows balance, the target distribution is stationary.

**Reading the output.** Suppose 6,000 steps give counts A: 990, B: 2,010, C: 3,000. Estimates $0.165, 0.335, 0.5$, close to $\tfrac16, \tfrac13, \tfrac12$.

**Step size.** In a continuous problem, tiny proposals are nearly always accepted but crawl; huge proposals are mostly rejected. For random-walk Metropolis the classic advice is to tune the step so that roughly a quarter of proposals are accepted in high dimensions (Roberts, Gelman and Gilks, 1997, give about 23%), and roughly 44% in one dimension.

?? In the three-place example, from B you propose A. What is the chance you move?
- 1
- *0.5, the ratio of weights 1/2
- 0.33
- 0
>> A has half the weight of B, so the move is accepted with probability $\min(1, 1/2) = 0.5$.

## 4
```python
import numpy as np
rng = np.random.default_rng(0)

def log_target(x):                       # unnormalised: a mix of two bumps
    return np.logaddexp(-0.5 * (x - 2) ** 2, np.log(0.5) - 0.5 * (x + 2) ** 2)

def metropolis(n, step=1.0, x0=0.0):
    xs, x, lp = np.empty(n), x0, log_target(x0)
    for i in range(n):
        x_new = x + step * rng.normal()
        lp_new = log_target(x_new)
        if np.log(rng.uniform()) < lp_new - lp:      # accept with prob min(1, ratio)
            x, lp = x_new, lp_new
        xs[i] = x
    return xs

chain = metropolis(50_000)[5_000:]       # discard burn-in
```

**Always work with logs** of the density to avoid underflow ([[floating-point]]).

**Diagnostics that practitioners run.**

- **Trace plots**: the chain should look like fuzzy noise, with no drift.
- **R-hat** (Gelman and Rubin, 1992): run several chains from different starts; values near 1.00 (below about 1.01) suggest they agree.
- **Effective sample size**: how many independent draws the correlated chain is worth. A chain of 50,000 with strong correlation may be worth only a few hundred.
- **Divergences** in Hamiltonian samplers flag regions where the geometry broke the integrator.

**Tools.** Stan, PyMC and NumPyro offer the No-U-Turn sampler (Hoffman and Gelman, 2014), a self-tuning form of Hamiltonian Monte Carlo that uses gradients ([[gradient]], [[autodiff]]). `emcee` is popular in astronomy.

**Failure modes.** Widely separated modes: a walker may never cross between the two bumps above if the step is too small. Strong correlations between variables make steps slow. Funnel-shaped distributions, common in hierarchical models, need reparametrisation. Cost grows with the number of parameters, which is the reason huge neural networks are hard for MCMC ([[curse-dim]]).

?? Why do practitioners discard the first part of a chain as burn-in?
- Early samples are always the most accurate.
- To save disk space.
- *The chain starts at an arbitrary point and takes a while to reach the typical region of the distribution.
- The sampler is faulty at the start.
>> Early samples reflect the starting point, not the target distribution.

## 5
**History.** After Metropolis and colleagues (1953), Hastings (1970) generalised the rule to asymmetric proposals. Geman and Geman (1984) introduced Gibbs sampling, updating one variable at a time, for image restoration, and Gelfand and Smith (1990) showed its power for general Bayesian statistics, starting an era in which complex Bayesian models became routine. Duane and colleagues (1987) introduced "hybrid" Monte Carlo, later called Hamiltonian Monte Carlo, which uses gradients.

**In machine learning.** Neal (1996) trained Bayesian neural networks with Hamiltonian Monte Carlo. Welling and Teh (2011) proposed stochastic gradient Langevin dynamics, which adds noise to ordinary mini-batch updates so the weights wander across the posterior. Izmailov and colleagues (2021) ran exact full-batch Hamiltonian Monte Carlo on modern image networks at great cost and found that the true Bayesian posterior can predict better than usual training and deep ensembles, yet cheaper approximations give noticeably different predictions ([[bayesian-ml]], [[calibration]]). Sampling by following the gradient of log-probability with noise is also the idea behind score-based diffusion models ([[diffusion]]).

**Open questions.** Samplers that scale to millions of parameters and many modes; reliable automatic diagnostics for convergence; and whether cheap approximations can deliver the benefits of full posteriors for large models.

?? What did Welling and Teh (2011) propose?
- A way to stop sampling.
- *Adding noise to mini-batch gradient steps so that the weights sample from the posterior.
- A tokeniser.
- Removing the Markov property.
>> Stochastic gradient Langevin dynamics turns ordinary training into a sampler.

@@ big-o
say: Big-O notation describes how the time or memory an algorithm needs grows as its input grows, ignoring constant factors, so you can compare methods before running them.
mixup: Big-O is not the measured speed. An $O(n^2)$ method can beat an $O(n \log n)$ one on small inputs, because constant factors and hardware matter. It describes how cost scales, usually in the worst case, not how long a particular run takes.
real: On 2 July 2019, a single rule in Cloudflare's web firewall, containing a regular expression that could take explosively long on some inputs, was deployed across its network. Its servers' processors ran at full load, and websites that relied on Cloudflare returned errors for about half an hour. The cost of the pattern grew far faster than the size of the text it checked: a reminder that how cost grows decides whether a system survives.

## 1
Suppose you must find one friend's name in a stack of papers. If the stack is unsorted, you may have to check every page. Ten pages means about ten checks, a thousand pages a thousand checks. The work grows in step with the pile.

Now suppose the stack is sorted alphabetically. Open it in the middle: is the name before or after? Throw away half. Repeat. A thousand pages take about ten looks, and a million pages only about twenty. Doubling the pile adds one more look.

Both ways find the name. But as piles get big, they behave in completely different ways. **Big-O** is the language for that difference. It does not time a particular run; it tells you the *shape* of how the effort grows: in step with the size, or barely at all, or explosively.

?? You find a name in a sorted stack of 1,000,000 pages by halving the stack each time. About how many looks do you need?
- 1,000,000
- 1,000
- *About 20
- 2
>> Each look halves the stack; 2 to the power 20 is just over a million.

## 2
**Big-O notation** describes how the number of steps an [[algorithm]] takes grows with the size $n$ of its input, keeping only the dominant term and dropping constants. A method that takes $3n^2 + 50n + 7$ steps is written $O(n^2)$, because for large $n$ the $n^2$ part wins.

**Common classes, from gentle to terrible:**

| Class | Name | Example |
|---|---|---|
| $O(1)$ | constant | look up a key in a hash table |
| $O(\log n)$ | logarithmic | binary search in a sorted list |
| $O(n)$ | linear | scan a list once |
| $O(n \log n)$ | linearithmic | good sorting |
| $O(n^2)$ | quadratic | compare every pair |
| $O(2^n)$ | exponential | try every subset |

**Why it matters.** Cost growth decides whether a method works for a thousand users or a billion. A small gap in growth rate becomes an enormous gap in time when the input is large ([[data-structures]], [[search-limits]]).

**What it is not.** It is not an exact count, not a speed in seconds, and it ignores constants and caches ([[memory-hierarchy]]). It also says "at most this fast a growth", usually for the worst case. Memory can be measured the same way as time.

**How to think about it.** Ask "if the input doubles, what happens to the cost?" Linear: doubles. Quadratic: quadruples. Logarithmic: one more step. Exponential: squared. That single question explains a lot of AI engineering. The attention mechanism compares every token with every other, so its cost grows with the square of the text length, which is the reason long contexts are expensive and the reason people search for alternatives ([[attention]], [[ssm]]). It builds on [[algorithm]] and leads to [[complexity]], [[data-structures]] and [[shor]].

?? If the input doubles in size, what happens to the work of an O(n squared) method?
- It doubles.
- *It quadruples.
- It stays the same.
- It adds one step.
>> $(2n)^2 = 4n^2$.

## 3
**Counting steps.** For an input of size $n = 1{,}000$:

| Class | Steps |
|---|---|
| $\log_2 n$ | about 10 |
| $n$ | 1,000 |
| $n \log_2 n$ | about 10,000 |
| $n^2$ | 1,000,000 |
| $2^n$ | about $10^{301}$ |

At one billion steps per second, the quadratic method finishes in a millisecond. At $n = 1{,}000{,}000$, quadratic needs $10^{12}$ steps, which is about 1,000 seconds (about 17 minutes), whereas $n \log_2 n \approx 2 \times 10^7$ steps takes 0.02 seconds. The exponential one would not finish before the universe ends, even at $n = 100$.

**An everyday example: find duplicates.** Compare every pair: $n(n-1)/2$ comparisons, which for $n = 1{,}000{,}000$ is about $5 \times 10^{11}$. Instead put each item in a set (a hash table) and check membership: about $n$ operations, a million.

**Attention.** For a text of $n$ tokens, one attention layer computes $n \times n$ scores per head. With $n = 8{,}192$ that is about 67 million. With $n = 131{,}072$ (128K) it is $131{,}072^2 \approx 1.7 \times 10^{10}$: 16 times the length costs 256 times the scores.

**Reading code.** One loop over $n$ items: $O(n)$. A loop inside a loop: $O(n^2)$. Halving the problem each time: $O(\log n)$.

?? A text is 16 times longer. By what factor do the attention scores grow?
- 16
- 32
- *256
- 4,096
>> Scores grow with the square of the length: 16 × 16 = 256.

## 4
```python
import time, random

def has_dup_slow(xs):                  # O(n^2)
    return any(xs[i] == xs[j] for i in range(len(xs)) for j in range(i))

def has_dup_fast(xs):                  # O(n) expected, using a hash set
    return len(set(xs)) != len(xs)

for n in (1_000, 2_000, 4_000):
    xs = random.sample(range(10 * n), n)
    t = time.perf_counter(); has_dup_slow(xs); a = time.perf_counter() - t
    t = time.perf_counter(); has_dup_fast(xs); b = time.perf_counter() - t
    print(n, round(a, 4), round(b, 6))   # the slow one roughly quadruples per row
```

**Practical points.**

- **Measure the scaling, not just the time.** Double the input and see whether the time doubles, quadruples or worse. That reveals the class empirically.
- **Constants and caches matter.** A linear scan of a small array in contiguous memory can beat a tree lookup on a few hundred items ([[memory-hierarchy]], [[cpu]]).
- **Amortised cost.** Appending to a Python list is $O(1)$ on average, even though occasional appends copy the whole list.
- **Matrix multiplication.** The textbook method for two $n \times n$ matrices costs $n^3$. That is why large models need GPUs ([[gpu]]).
- **A transformer layer** costs about $n^2 d$ for attention and $n d^2$ for the feed-forward part, where $d$ is the width. Attention dominates when $n$ is greater than about $d$.

**Failure modes.** Hidden quadratic behaviour: repeated string concatenation, `x in list` inside a loop, or a regular expression that backtracks, as in the 2019 Cloudflare outage. Profile with `cProfile` or a line profiler ([[profiling]]) to find the true hot spot before optimising.

?? Why can an O(n squared) method sometimes beat an O(n log n) method?
- Big-O is wrong.
- *For small inputs, constant factors and hardware effects can outweigh the better growth rate.
- Quadratic methods use less memory always.
- It cannot.
>> Big-O describes growth for large $n$; small cases are decided by constants.

## 5
**Notation.** Bachmann (1894) and Landau used the O symbol in number theory; Knuth (1976) argued for using $O$, $\Omega$ and $\Theta$ precisely in computer science. Strassen (1969) showed that matrix multiplication can be done in fewer than $n^3$ operations, and the best known exponent has been lowered many times since, to about 2.37 (Alman and colleagues, 2024), though such methods are rarely used in practice. DeepMind's AlphaTensor (Fawzi and colleagues, 2022) used reinforcement learning to discover new multiplication schemes for small matrices.

**Beating quadratic attention.** Katharopoulos and colleagues (2020) rewrote attention as a linear-time recurrent computation. Linformer and Performer (2020) approximated it, and Longformer (2020) limited each token to a window. Dao and colleagues (2022) did not change the number of operations with FlashAttention but cut slow memory traffic, showing that the cost model matters as much as the class ([[flash-attention]]). Gu and Dao (2023) offered Mamba, a state-space model that scales linearly with length ([[ssm]]).

**Is there a free lunch?** Alman and Song (2023) proved, under a standard assumption in complexity theory, that computing attention to high accuracy cannot be done in truly sub-quadratic time when the numbers involved are large. This suggests faster methods must exploit structure or accept approximation.

**Open questions.** Whether any sub-quadratic design can match full attention on every task; which cost model (arithmetic, memory movement, energy) should guide design; and how to analyse the cost of whole AI systems, where the input is not one number $n$ but text length, batch size, model width and users at once.

?? What did FlashAttention (Dao and colleagues, 2022) change?
- It reduced attention to linear time.
- *It computed exact attention with far less slow-memory traffic, though the number of operations stays quadratic.
- It removed the softmax.
- It replaced attention with convolution.
>> Speed depends on moving data as well as counting operations, and it tackled data movement.

@@ complexity
say: Some problems are quick to check but, as far as anyone knows, hard to solve; P and NP are the names for this gap, and whether it is real is the biggest open question in computing.
mixup: "NP" does not mean "not polynomial" or "impossible". It means "solutions can be checked quickly". Every easy problem is in NP too. NP-hard problems can still be solved in practice for many real inputs, using clever solvers; hard means no known method that always scales.
real: Stephen Cook (1971) and, independently, Leonid Levin showed that one problem, satisfiability, is as hard as every problem in NP. In 1972 Richard Karp showed that 21 well-known puzzles, from scheduling jobs to finding a route that visits every place exactly once, were equally hard. The Clay Mathematics Institute listed "P versus NP" as one of its seven Millennium Prize Problems in 2000, with a million-dollar prize that is still unclaimed.

## 1
A jigsaw puzzle with a thousand pieces can take an evening to solve. But if a friend hands you the finished puzzle and says "it's done", you can check it in seconds: just look and see if the picture is complete.

That gap is the heart of this idea. Some jobs are **hard to do but easy to check**. Other jobs are easy either way, like sorting a list of names or finding the biggest number.

Many practical headaches look like the jigsaw: fitting classes into a timetable with no clashes, choosing the shortest tour through fifty cities, packing parcels into the fewest vans. Checking any proposed answer is fast. But finding the best answer seems to need trying a staggering number of possibilities, and no one has found a trick that always avoids that. Whether such a trick exists is the famous question of **P versus NP**.

?? Why is checking a finished jigsaw puzzle easier than solving it?
- Because the pieces are lighter.
- *Looking at a complete answer to see if it is right takes far less work than searching for it.
- Because puzzles have no solutions.
- Because computers do not do puzzles.
>> Verifying a proposed solution is quick, while finding one may mean searching a vast space.

## 2
**P** is the set of decision problems (yes/no questions) that a computer can solve in time that grows as a polynomial of the input size, like $n$ or $n^3$ ([[big-o]]). These are considered "easy". **NP** is the set whose answers, when "yes", can be *checked* in polynomial time given a proof (a certificate). Every problem in P is in NP. The question is whether the reverse holds: is $\text{P} = \text{NP}$?

**NP-complete** problems are the hardest in NP: if you could solve any one of them quickly, you could solve all of NP quickly, because every NP problem can be translated into it. Examples: satisfiability ([[sat]]), the travelling salesman problem, graph colouring, subset sum.

**Why it matters.** If P = NP, then scheduling, routing, protein design and many forms of code-breaking would become easy. Most experts believe P is not equal to NP, though nobody has a proof. Meanwhile, hardness tells you not to hunt for a perfect, fast method, and to reach for heuristics or approximations ([[heuristics]], [[solvers]]).

**What it is not.** NP does not stand for "non-polynomial". Hard in the worst case does not mean hard on every input. And it does not cover problems that are hard to even check.

**How to think about it.** The question is whether finding is fundamentally harder than recognising. In AI it explains why [[search-limits]] bite: planning, [[csp|constraint]] problems and exact [[theorem-proving]] blow up. It follows from [[big-o]], and it leads to [[solvers]], which succeed on real instances despite the worst case, and to [[bqp]], which asks what quantum computers can speed up.

?? Which statement is true?
- NP means "not polynomial".
- *Every problem in P is also in NP.
- NP-complete problems are known to be impossible.
- P = NP has been proved false.
>> Anything you can solve quickly you can also check quickly, so P sits inside NP.

## 3
**Check versus solve: subset sum.** Given the numbers $\{3, 34, 4, 12, 5, 2\}$ and a target of 9, is there a subset that adds to 9?

- **Checking** a proposed answer $\{4, 5\}$: add them, $4 + 5 = 9$. One addition.
- **Finding** one: with $n$ numbers there are $2^n$ subsets. Here $2^6 = 64$, easy. For 60 numbers, $2^{60} \approx 1.15 \times 10^{18}$. At a billion subsets a second, that is about 36 years.

Clever methods help (dynamic programming can solve subset sum when the target is small) but no known method is fast for all inputs.

**The jump in cost.**

| $n$ | $n^3$ | $2^n$ |
|---|---|---|
| 10 | 1,000 | 1,024 |
| 30 | 27,000 | about $10^9$ |
| 60 | 216,000 | about $10^{18}$ |

**Reductions.** To show a problem is hard, translate a known hard problem into it. If the translation is fast, then a fast solver for the new problem would solve the old one too. Karp's 1972 list is a web of such translations.

**Easy versus hard cousins.** Finding the shortest route between two cities is in P. Visiting every city once on the shortest tour is NP-hard. Checking whether a number is composite is easy; finding its factors is believed hard, but factoring is not known to be NP-complete.

?? A solver tests a billion subsets per second. About how long does it take to test all $2^{60}$ subsets of 60 numbers?
- About a second.
- About an hour.
- *About 36 years.
- About a day.
>> $2^{60} \approx 1.15 \times 10^{18}$ divided by $10^9$ per second is about $1.15 \times 10^9$ seconds, roughly 36 years.

## 4
```python
from itertools import combinations

def verify(nums, subset, target):              # polynomial: just add them up
    return all(x in nums for x in subset) and sum(subset) == target

def brute_force(nums, target):                 # exponential: 2^n subsets
    for r in range(len(nums) + 1):
        for c in combinations(nums, r):
            if sum(c) == target:
                return c

def subset_sum_dp(nums, target):               # pseudo-polynomial: n * target
    reach = {0}
    for x in nums:
        reach |= {s + x for s in reach if s + x <= target}
    return target in reach
```

**What practitioners do with hard problems.**

- **Industrial solvers**: SAT solvers using conflict-driven clause learning (MiniSat, CaDiCaL), constraint solvers (OR-Tools CP-SAT), SMT solvers (Z3) and integer-programming solvers (Gurobi, HiGHS) handle instances with millions of variables, thanks to structure ([[solvers]], [[sat]]).
- **Approximation**: for the metric travelling salesman problem, Christofides' method (1976) gets a tour within 1.5 times the optimum.
- **Heuristics and local search**: simulated annealing, genetic methods ([[annealing]], [[genetic]], [[local-search]]).
- **Structure**: random 3-SAT shows a sharp phase change near 4.27 clauses per variable, with the hardest instances close to it. Real instances are usually far easier than random ones.

**Failure modes.** Assuming a problem is hard because it looks like one; many are in P in disguise. And the reverse, writing exhaustive search for something with real exponential size. Always test how time grows as instances get larger.

?? Why can industrial SAT solvers solve huge real instances although SAT is NP-complete?
- P equals NP.
- *Worst-case hardness does not stop them exploiting structure in real instances with clever search and clause learning.
- They run on quantum computers.
- They only solve small problems.
>> NP-completeness is about the worst case; practical instances often have exploitable structure.

## 5
**The theory.** Cook (1971) and Levin (1973) proved that satisfiability is NP-complete, and Karp (1972) showed many more. Attempts to settle P versus NP have met barriers: Baker, Gill and Solovay (1975) showed that proofs which work unchanged relative to every oracle cannot settle it; Razborov and Rudich (1994) proved a "natural proofs" barrier. These explain why a proof has been so elusive ([[verification]]).

**Quantum.** Bennett, Bernstein, Brassard and Vazirani (1997) showed that, relative to an oracle, quantum computers cannot solve NP-complete problems by search faster than about the square root of the number of possibilities, which is Grover's speed-up. Whether quantum computers can solve NP-complete problems efficiently is believed to be no ([[bqp]], [[grover]]).

**Links to AI.** Training even a tiny neural network to fit data exactly can be NP-hard (Blum and Rivest, 1992), yet gradient descent does well in practice, a gap that theory still does not explain fully ([[loss-landscape]]). Machine learning is now used to guide combinatorial solvers, for example by learning branching rules; Bengio, Lodi and Prouvost (2021) surveyed this. Merrill and Sabharwal (2023) showed that a transformer without a written chain of thought is limited to a fairly weak class of computations, while allowing it to write many reasoning steps raises its power considerably ([[chain-of-thought]], [[reasoning]]).

**Open questions.** P versus NP itself; whether learned heuristics can find fundamentally better solutions to hard problems or only faster ones; and what hardness means for AI systems that plan, prove and design.

?? What did Bennett and colleagues (1997) show about quantum computers and NP-complete search?
- They can solve any NP problem instantly.
- *Using a search oracle, they cannot beat roughly the square root of the number of possibilities.
- They are slower than classical computers.
- They prove P equals NP.
>> Grover's square-root speed-up is the best possible for unstructured search, so brute force stays exponential.

@@ data-structures
say: Arrays, lists, hash tables, trees and heaps are ways of arranging data so that the operations you need most are fast.
mixup: A data structure is not just a container, and none is best at everything. Each makes some operations cheap and others expensive, so choosing one is choosing which questions you want to answer quickly.
real: In 2016 Yury Malkov and Dmitry Yashunin published HNSW (hierarchical navigable small-world graphs), a layered graph that finds near neighbours among millions of vectors in a few steps. Published in 2018 in a journal, it became one of the most used indexes in vector databases, which let chatbots search large collections of documents by meaning.

## 1
A library with ten thousand books and no system is a nightmare: to find one you must walk past every shelf. Put the books in alphabetical order and the same task takes seconds. Add a card index keyed by topic and you can jump straight to the right shelf. The books never changed. Only the arrangement did.

A **data structure** is an arrangement like that, for information inside a computer. A list keeps things in order, so you can say "the fifth item". A dictionary keeps labelled items, so you can say "give me the one called Fatima". A queue lets the first thing in be the first out, like a line at a bank. A tree splits choices again and again, like a family tree, so you can narrow down quickly.

Each arrangement is good at some jobs and clumsy at others. Picking the right one is a big part of making programs fast.

?? Why is a sorted library faster to search than a pile of books?
- The books are lighter.
- *The order lets you rule out large parts of the collection at each step.
- Sorted books are easier to read.
- It isn't faster.
>> An arrangement that carries information about where things are avoids checking everything.

## 2
A **data structure** is a way of organising data in memory so that certain operations (look up, insert, delete, find the smallest) are efficient. Its cost is described with [[big-o]].

**The everyday ones:**

| Structure | Good at | Slow at |
|---|---|---|
| **Array / list** | reach item $i$ instantly; scan in order | insert or search in the middle |
| **Hash table** (dictionary, set) | look up by key in about constant time | keeping items in order |
| **Tree** (balanced) | ordered data; search, insert in $O(\log n)$ | very simple tasks where an array wins |
| **Heap** | get the smallest or largest at once | searching for arbitrary items |
| **Queue / stack** | first-in-first-out, last-in-first-out | random access |
| **Graph** | relationships and paths ([[graphs]]) | simple lookups |

**Why it matters.** Most speed-ups in real software come from changing the structure, not the machine. In AI: a [[tokeniser]] uses a hash table to turn pieces into numbers; a cache holds recent answers in a hash table; a vector database uses graph and tree structures to find nearest neighbours among millions ([[ann]], [[vector-db]]); a scheduler uses a heap to pick the next job.

**What it is not.** It is not a database (though databases are built from them), and it is not the same as an algorithm, which is a procedure that uses them ([[algorithm]]).

**How to think about it.** Ask first: "which operation will I do a million times?" Then pick the structure that makes that cheap. Python's `list`, `dict` and `set` ([[python]]) cover most needs. This idea rests on [[big-o]] and Python basics, and it supports [[search]] and [[ann]].

?? Which structure gives the quickest lookup of a value by its name?
- A list that you scan.
- *A hash table (dictionary).
- A stack.
- A queue.
>> A hash table turns the key into a position, so lookup takes about constant time.

## 3
**A hash table by hand.** Keep 5 buckets numbered 0 to 4. The "hash" is the key mod 5.

| Key | Key mod 5 | Bucket |
|---|---|---|
| 12 | 2 | 2 |
| 7 | 2 | 2 (collision) |
| 20 | 0 | 0 |
| 3 | 3 | 3 |
| 14 | 4 | 4 |

Keys 12 and 7 both land in bucket 2, a **collision**. The simplest fix is **chaining**: bucket 2 holds a short list, [12, 7]. To find 7, compute its bucket (2) and check the two items there. As long as buckets stay short, lookup is about constant time. If the table fills up, it is rebuilt larger.

**Search costs for one million sorted items.**

| Method | Steps |
|---|---|
| Scan a list | up to 1,000,000 (about 500,000 on average) |
| Binary search a sorted array | about 20 |
| Hash table | about 1 |

**A heap by hand.** A min-heap keeps the smallest item on top. Insert 5, 3, 8, 1: after 5; after 3 (3 moves above 5); after 8 (stays below); after 1 (1 rises to the top). The smallest, 1, is now at the top, and removing it takes about $\log n$ steps.

**Top 3 of a million.** Sorting everything costs $n \log n$. A heap of size 3 costs $n \log 3$, much less.

?? In the hash table above, why does storing 7 cause trouble?
- 7 is too large.
- 7 has no remainder.
- *7 maps to the same bucket as 12, so the bucket must hold both.
- The table is full.
>> Two keys with the same hash value collide; chaining keeps them in a short list.

## 4
```python
import heapq, bisect
from collections import deque, Counter

d = {}; d["cat"] = 1                         # hash table: average O(1)
s = set(["a", "b"]); "a" in s               # membership in O(1)
xs = sorted([5, 3, 8, 1]); bisect.bisect_left(xs, 5)   # binary search, O(log n)
top3 = heapq.nlargest(3, range(1_000_000))   # heap: O(n log 3), not a full sort
q = deque([1, 2, 3]); q.popleft()            # O(1) at both ends; a list's pop(0) is O(n)
counts = Counter("mississippi")              # a dictionary specialised for counting
```

**Trade-offs and numbers.**

- **Hash tables** use extra memory (often 2 to 3 times the data) and give no order; in the worst case a poor hash makes them slow.
- **Python overhead.** A Python list of a million floats stores pointers to a million objects; a NumPy array stores raw numbers in one block, which is smaller and much faster for maths ([[arrays]]).
- **Cache effects.** Contiguous arrays are quick because the processor loads neighbours together ([[memory-hierarchy]], [[cpu]]).
- **Tries** store words by shared prefixes: useful for autocomplete and some tokenisers.
- **Bloom filters** (Bloom, 1970) answer "definitely not present" or "probably present" in tiny memory; they are used to test whether text was already seen when cleaning training data ([[dedup]]).

**Vector indexes.** Finding the nearest embedding by comparing with all $n$ is $O(n)$. Approximate indexes such as HNSW, inverted-file indexes and product quantisation (as in FAISS) trade a little accuracy for large speed-ups ([[ann]], [[indexing]]).

**Failure modes.** Using a list for membership tests in a loop is silently quadratic. Using mutable keys in dictionaries is an error in Python. Choosing a structure by habit: profile before changing ([[profiling]]).

?? Why is `deque.popleft()` preferred to `list.pop(0)` for a queue in Python?
- It is shorter to type.
- *Removing from the front of a list shifts every other item, costing O(n), whereas a deque does it in O(1).
- Lists cannot remove items.
- Deques use less memory always.
>> A deque is built for fast operations at both ends.

## 5
**Vector search.** Malkov and Yashunin (HNSW, 2016, published 2018) built a multi-layer proximity graph on which a greedy walk quickly finds near neighbours. Johnson, Douze and Jegou (2017, published 2019) described FAISS, a library that brings GPU-accelerated indexes to billion-scale collections. Subramanya and colleagues (2019) built DiskANN, which stores a graph index mostly on solid-state disk so that a single machine can serve billions of vectors ([[vector-search]], [[hybrid-search]]).

**Learned structures.** Kraska and colleagues (2018) proposed "learned indexes": replace a tree with a model that predicts where a key lies, then correct the small error. The claim was that data structures could be tuned to the data, and it started a line of work combining machine learning and systems.

**Structures inside models.** A transformer's key-value cache is a data structure whose layout decides serving speed ([[kv-cache]], [[paged-attention]]). Retrieval-augmented systems depend on index structures that balance recall, speed and freshness as documents change ([[rag]]).

**Open questions.** How to build vector indexes that update cheaply as data changes; indexes that work well with filters such as date or customer; how much learned components can replace classical structures while keeping guarantees; and how to lay out data for new hardware with different cost models.

?? What is the idea of a "learned index" (Kraska and colleagues, 2018)?
- Teaching children to read an index.
- *Using a model to predict where a key sits in the data, in place of a fixed structure such as a tree.
- Removing indexes from databases.
- Storing the index on a GPU.
>> A model of the data distribution can guess a position, with a cheap correction step.

@@ floating-point
say: Computers store fractions as a sign, an exponent and a limited number of digits, so most decimals are stored only approximately, and tiny rounding errors can grow in long calculations.
mixup: Floating-point numbers are not exact decimals with a few spare digits. $0.1$ cannot be stored exactly in binary at all. And the gaps between neighbouring numbers get wider as the numbers get bigger, so adding a small number to a big one can do nothing.
real: On 25 February 1991, during the Gulf War, a US Patriot missile battery at Dhahran in Saudi Arabia failed to intercept an incoming Scud missile, which hit a barracks and killed 28 American soldiers. A later US government report traced the failure to the system's clock: it counted time in tenths of a second in a fixed-length binary register, 0.1 cannot be stored exactly in binary, and the small error added up over about 100 hours of continuous running to roughly a third of a second, enough to put the tracking window more than half a kilometre off.

## 1
Try dividing a pizza fairly among three people using decimals, where each digit counts tenths, then hundredths, then thousandths. One third is 0.3333..., and no matter how many threes you write down, you never get exactly one third. You can get very close, and for most purposes close is fine. But if you add up three of your "thirds" you get 0.9999, not 1.

Computers have the same problem, but with halves instead of tenths. They store numbers in binary, and some simple-looking numbers, such as 0.1, repeat forever in binary just as one third does in decimal. So the computer keeps only as many binary digits as it has room for and rounds the rest.

Each rounding is tiny. But do a billion calculations and the little errors can add up, or an important small number can be swallowed by a large one. **Floating-point** is the name for this storage method, and knowing its quirks explains many strange bugs, and why AI chips use so many different number sizes.

?? Why can a computer not store 0.1 exactly?
- 0.1 is too small.
- *In binary, 0.1 is a repeating fraction, like one third in decimal, so it must be rounded.
- Computers dislike decimals.
- 0.1 is an irrational number.
>> Only fractions whose denominator is a power of two have a finite binary form.

## 2
A **floating-point number** stores a value in three parts, like scientific notation in binary: a **sign**, an **exponent** (how far to shift the point) and a **fraction** or mantissa (the significant digits). The value is roughly $\pm\,1.\text{fraction} \times 2^{\text{exponent}}$. "Floating" means the point can move, so the same number of bits covers very large and very small numbers.

**Key facts.**

- Numbers have limited **precision**: a fixed count of significant digits (about 7 decimal digits in 32 bits, about 16 in 64 bits).
- Numbers have a limited **range**: too big becomes infinity, too small becomes zero.
- Spacing between neighbouring numbers grows with size. Near one million, 32-bit numbers are about 0.06 apart.

**Why it matters.** Rounding errors cause surprises, such as `0.1 + 0.2` not equalling `0.3` in most languages. In AI the choice of format is a central design question: 32-bit, 16-bit, 8-bit and even 4-bit floating-point numbers trade accuracy against memory and speed ([[mixed-precision]], [[quantisation]]). Smaller numbers mean more can be stored and moved per second, which makes models cheaper to train and run.

**What it is not.** It is not exact decimal arithmetic (use special decimal types for money). And it is not random: errors are deterministic, but can look random.

**How to think about it.** Every float is a point on a ruler whose tick marks get further apart as you go out. Each calculation snaps to the nearest tick. Most of the time that is harmless; the trouble comes from subtracting nearly equal numbers, adding tiny numbers to huge ones, and repeating steps millions of times. It builds on [[bits]], and it leads to [[mixed-precision]], where different parts of training use different formats.

?? Why can adding 1 to a very large floating-point number change nothing?
- Computers cannot add.
- The number becomes negative.
- *The gap between neighbouring representable numbers is bigger than 1, so the sum rounds back to the original.
- The 1 is deleted from memory.
>> At large sizes, neighbouring floats are far apart, and tiny additions fall between them.

## 3
**Inside a 32-bit float.** 1 sign bit, 8 exponent bits, 23 fraction bits. The value is $(-1)^s \times 1.f \times 2^{e - 127}$.

**Encode 6.5.** In binary $6.5 = 110.1_2 = 1.101_2 \times 2^2$. The sign is 0. The exponent is $2 + 127 = 129 = 10000001_2$. The fraction is $101$ followed by zeros. Check: $1.101_2 = 1 + 0.5 + 0.125 = 1.625$, and $1.625 \times 4 = 6.5$. This number is exact because it is a sum of powers of two.

**Why 0.1 fails.** $0.1 = 0.0001100110011\ldots_2$, repeating forever, so the stored value is a nearby number. Adding 0.1 ten times in 64-bit floating-point gives 0.9999999999999999, not 1.

**Absorption.** For numbers between $2^{26}$ and $2^{27}$ (about 67 million to 134 million), the gap in 32-bit floats is $2^{26 - 23} = 8$. So $10^8 + 1$ rounds back to $10^8$.

**Formats compared.**

| Format | Bits | Exponent | Fraction | Largest value | Gap just above 1 |
|---|---|---|---|---|---|
| float32 | 32 | 8 | 23 | about $3.4 \times 10^{38}$ | about $1.2 \times 10^{-7}$ |
| float16 | 16 | 5 | 10 | 65,504 | about $9.8 \times 10^{-4}$ |
| bfloat16 | 16 | 8 | 7 | about $3.4 \times 10^{38}$ | about $7.8 \times 10^{-3}$ |
| FP8 (E4M3) | 8 | 4 | 3 | 448 | 0.125 |

bfloat16 keeps float32's range but with fewer digits, which is often a better fit for training than float16's narrow range.

?? Which format has the same range as 32-bit floats but only 7 fraction bits?
- float16
- FP8 (E4M3)
- *bfloat16
- float64
>> bfloat16 keeps all 8 exponent bits of float32 and cuts the fraction to 7 bits.

## 4
```python
import numpy as np
print(0.1 + 0.2 == 0.3, abs((0.1 + 0.2) - 0.3) < 1e-9)    # False True
print(int(np.finfo(np.float16).max), np.finfo(np.float32).eps)  # 65504  1.1920929e-07
print(np.float32(1e8) + np.float32(1))                     # 1e+08: the 1 was absorbed

def softmax_stable(z):
    z = z - z.max()                  # without this, exp(z) overflows for large z
    e = np.exp(z)
    return e / e.sum()
```

**Rules that save you.**

- **Compare with a tolerance**, not `==` (`math.isclose`, `np.allclose`).
- **Subtract the maximum** before an exponential, and use `logsumexp` for sums of exponentials. In float16, `exp(12)` already overflows to infinity ([[softmax]]).
- **Accumulate in higher precision.** Adding many small numbers is safer in 32 bits even when the inputs are 16-bit. Compensated (Kahan) summation reduces error further.
- **Order matters.** Floating-point addition is not associative, so parallel sums can differ slightly from run to run, one reason exact reproducibility is hard on GPUs ([[determinism]]).

**Mixed-precision training** keeps a 32-bit master copy of the weights, runs the forward and backward passes in 16 bits, and with float16 scales the loss so small gradients are not rounded to zero. bfloat16 usually needs no such scaling ([[mixed-precision]]).

**Debugging.** NaN or infinity in a loss usually means overflow, a division by zero, or the log of zero. Find the first layer where it appears. Reduce the learning rate, clip gradients, or move the offending operation to float32.

?? Why subtract the largest value from the inputs before computing a softmax?
- To make the answer larger.
- *Large numbers overflow when exponentiated; subtracting the maximum leaves the result mathematically unchanged but safe.
- To make the result negative.
- To save memory.
>> Softmax is unchanged by subtracting a constant from all inputs, and doing so avoids overflow.

## 5
**Standards and history.** IEEE 754 (1985) fixed the common formats; the 2019 revision remains the base. Google Brain introduced bfloat16 for its TPUs, and Kalamkar and colleagues (2019) studied its use in training. Micikevicius and colleagues (2018) showed how mixed-precision training with 16-bit arithmetic and loss scaling matches 32-bit accuracy; Micikevicius and colleagues (2022) proposed two FP8 formats for deep learning.

**Going lower.** DeepSeek-V3 (2024) reported training a very large model with FP8 mixed precision at scale. The Open Compute Project's microscaling formats (2023) share a scale among small blocks of values so very low-bit numbers keep enough range. Dettmers and colleagues (2022) found that a few large outlier features in large language models break plain 8-bit rounding and handled them separately (LLM.int8()); the 4-bit NormalFloat of QLoRA (Dettmers and colleagues, 2023) is another design ([[qlora]]). Ma and colleagues (2024) trained models with ternary weights (about 1.58 bits each), and found them competitive in their tests ([[quantisation]]).

**Why it matters for the future.** Energy and memory movement dominate the cost of AI, and fewer bits means less of both ([[energy]], [[ai-chips]]). The unresolved question is where the floor is: how few bits training and inference need, which parts of a model must stay precise, and how to design formats and hardware together.

**Reliability.** Silent numerical differences between hardware or library versions can change a model's output slightly. Large-scale training can also be undermined by occasional rare hardware computation faults that produce wrong numbers without any error message ([[failures]]).

?? What problem do "outlier features" cause for 8-bit quantisation of large language models, according to Dettmers and colleagues (2022)?
- They make models too small.
- *A few very large values stretch the range, so plain 8-bit rounding loses accuracy unless they are handled separately.
- They make the model run in 4-bit.
- They only affect images.
>> Rare huge activations dominate the scale, squeezing everything else into too few levels.

@@ compilers
say: Compilers and interpreters translate the code a person writes into the low-level steps a processor can run, and often rewrite it on the way to make it faster.
mixup: A compiler is not just a translator that changes the words; it also rearranges, merges and removes work, so the machine code can look nothing like your source. And "Python is interpreted" does not mean it never gets compiled: it is first turned into bytecode.
real: In 1957 a team at IBM led by John Backus delivered the first FORTRAN compiler. Many programmers then wrote assembly by hand and doubted that a machine could make fast code, so the team worked hard on optimisation to match what people wrote. Compilers are now so central to AI that PyTorch 2.0 (2023) added `torch.compile`, which turns a model's Python code into fused GPU programs.

## 1
Imagine a cookbook written for a human cook: "Make a light sauce and fold it gently into the eggs." A robot kitchen cannot follow that. It needs every move spelled out: "Lower arm 12 cm. Close gripper. Rotate wrist 30 degrees." Someone has to translate the friendly recipe into robot steps.

A **compiler** is that translator for programs. People write in a language they can read, such as Python or C. The processor only understands a tiny list of very basic instructions: add these two numbers, copy this value, jump to that place.

A good translator does more than copy. If the recipe says "stir, stir, stir, stir", it may notice that one long stir will do. It may notice that two steps can happen at the same time, or that a step is never needed. The robot does the same job in fewer moves.

An **interpreter** works differently: it reads the recipe one line at a time and acts on each straight away. It is easy to use, but usually slower.

?? What is a compiler's main job?
- Typing code for you.
- *Translating human-readable code into instructions the processor can run, often improving it on the way.
- Storing programs.
- Finding bugs only.
>> Translation plus optimisation: the output does the same job in a form the machine can run quickly.

## 2
A **compiler** translates a program from one language to another, usually from a human-friendly language to machine instructions. An **interpreter** runs a program directly, step by step. Many systems mix both.

**The usual pipeline.**

1. **Parse**: read the text and build a tree showing its structure (an abstract syntax tree).
2. **Intermediate representation (IR)**: convert the tree into a simple, machine-independent form.
3. **Optimise**: rewrite the IR to do less work: fold constants (`3*4+1` becomes `13`), remove dead code, reuse repeated calculations, merge steps.
4. **Generate code**: produce instructions for a particular chip.

**How Python does it.** Your source is compiled to bytecode, which the Python virtual machine then interprets. Tools such as `numba` and `torch.compile` go further and compile hot parts to machine code **just in time (JIT)**, when the program runs.

**Why it matters for AI.** A neural network is a graph of operations on [[tensors]]. Running each operation separately wastes time moving data in and out of memory ([[memory-hierarchy]]). AI compilers look at the whole graph and fuse operations into single programs ([[compile-models]]), then target the chip: GPU, phone or custom accelerator ([[cuda]], [[ai-chips]]).

**What it is not.** A compiler does not make a bad algorithm good; it cannot change $O(n^2)$ into $O(n)$ ([[big-o]]). And it does not guess your intentions: it must preserve what the program means.

**How to think about it.** A compiler is a meaning-preserving rewriter. Between "what you wrote" and "what the chip runs" is a stack of translations, each a chance to optimise. It builds on [[python]], and leads to [[cuda]] kernels and to [[transpiling]], which compiles quantum circuits for a particular device.

?? What does an AI compiler gain by fusing several operations into one?
- Smaller training data.
- *It avoids writing intermediate results to slow memory and reading them back.
- It removes the need for a GPU.
- It makes the model more accurate.
>> Memory traffic often costs more than the arithmetic, so doing steps together saves time.

## 3
**Optimising by hand.** Source: `y = 3*4 + x*2 + x*2`.

- **Constant folding**: `3*4` becomes `12`.
- **Common subexpression**: `x*2` appears twice, so compute it once as `t = x*2`.
- Result: `t = x*2; y = 12 + t + t`. Two multiplications became one.

**Why fusion matters.** Suppose a layer computes `y = relu(x*w + b)` on a tensor with one million 32-bit numbers (4 MB). Run as three separate steps (multiply, add, relu), each step reads 4 MB and writes 4 MB, about 24 MB of traffic, ignoring $w$ and $b$. A fused program reads $x$ once and writes $y$ once: 8 MB. If the processor can do the arithmetic much faster than it can move data, the fused version is about three times faster.

**A tiny translation.** The expression $1 + 2 \times 3$ becomes a tree: a plus node whose children are 1 and a times node holding 2 and 3. Evaluate bottom-up: $2 \times 3 = 6$, then $1 + 6 = 7$. A compiler turns the tree into a short list of instructions: load 2, load 3, multiply, load 1, add. Python's `dis` module shows the real bytecode for any function.

**Interpreted versus compiled.**

| Style | Example | Start-up | Speed | Flexibility |
|---|---|---|---|---|
| Interpreter | plain Python | instant | slowest | highest |
| JIT | `numba`, `torch.compile` | pause to compile | fast after warm-up | high |
| Ahead-of-time | C, Rust, TensorRT engines | build step | fastest | fixed shapes |

?? Why does fusing multiply, add and relu into one step speed up the layer?
- The fused step does fewer multiplications.
- It makes the numbers smaller.
- *It reads and writes the large tensor once instead of three times.
- It changes the answer to a better one.
>> The arithmetic is the same, but memory traffic drops to a third.

## 4
```python
import dis, torch

def f(x): return 3 * 4 + x * 2 + x * 2
dis.dis(f)                       # 3*4 is already folded to 12 in the bytecode

def layer(x, w, b):
    return torch.relu(x @ w + b)

fast = torch.compile(layer)      # traces the code, fuses ops, generates GPU kernels
y = fast(torch.randn(64, 512, device="cuda"), torch.randn(512, 512, device="cuda"),
         torch.randn(512, device="cuda"))
```

**How AI compilers work.** `torch.compile` captures Python operations with TorchDynamo, hands the graph to a backend (Inductor by default), which writes fused GPU code in Triton (Tillet and colleagues, 2019). JAX traces functions and compiles them with XLA. TVM and MLIR-based systems target other chips. Hand-written kernels (CUDA) are still used for the hottest operations, such as FlashAttention ([[flash-attention]]).

**Practical points.**

- **Warm-up.** The first call pays compile time, from seconds to minutes for big models.
- **Shapes.** Changing tensor shapes can trigger recompilation; "dynamic shape" support reduces this.
- **Graph breaks.** Python features the tracer cannot follow (data-dependent branches, printing) split the graph and lose fusion. `TORCH_LOGS` can report them.
- **Numerical differences.** Fused code may reorder arithmetic, giving slightly different floating-point results ([[floating-point]]).

**Failure modes and debugging.** Compare compiled and eager outputs on the same input; bisect which op or flag changes the result; time with warm-up excluded, and with GPU synchronisation, since GPU work is asynchronous ([[profiling]]).

?? Why is the first call of a torch.compile'd function slow?
- The GPU is cold.
- *It must trace the code and generate optimised kernels before running.
- The data is being downloaded.
- The function is run twice.
>> Compilation happens at the first call and is reused afterwards, unless shapes change.

## 5
**Roots.** Hopper's A-0 (1952) is often called the first compiler; Backus's FORTRAN (1957) showed that compiled code could rival hand-written assembly. Ragan-Kelley and colleagues' Halide (2013) separated *what* to compute from *how to schedule it* for image pipelines, an idea AI compilers inherited. Lattner and colleagues (2021) described MLIR, a framework for building compilers out of many levels of representation; TVM (Chen and colleagues, 2018) compiled models for diverse hardware and used learned cost models to search for fast schedules.

**Machines writing the optimisations.** Mankowitz and colleagues (2023) used reinforcement learning (AlphaDev) to find faster sorting routines at the assembly level for short lists, and parts were adopted into the C++ standard library implementation of LLVM. Ouyang and colleagues (2025) built KernelBench, a test of whether language models can write fast GPU kernels from PyTorch code; models often produce kernels that are wrong or slower than the baseline, though iterating with feedback helps ([[coding-agents]]).

**Open problems.**

- Compilers that adapt a model automatically to every new chip, with performance close to expert-written kernels.
- Handling dynamic shapes and control flow, which agents and mixture-of-experts models make common.
- Proving that an optimised program still means the same thing ([[verification]]).
- Whether AI will write most of the low-level code, and how to trust it.

?? What did AlphaDev (Mankowitz and colleagues, 2023) find?
- A new programming language.
- *Faster assembly-level sorting routines for short lists, found by reinforcement learning.
- A way to remove compilers.
- A method to train without GPUs.
>> It treated instruction selection as a game and discovered sequences people had not found.

@@ threads-async
say: Threads and async code let one program juggle many tasks at once, so that waiting for one thing, such as a network reply, does not stop everything else.
mixup: Concurrency is not the same as parallelism. Async code on a single thread does one thing at a time but switches while it waits, which is perfect for waiting on networks and useless for heavy calculation. And more threads do not always mean faster: in Python, a lock allows only one thread to run Python code at a time.
real: In 1999 Dan Kegel posed the "C10K problem": how can one server handle ten thousand connections at once? Event-driven designs were the answer, and the nginx web server, first released by Igor Sysoev in 2004, popularised them. The same idea is why a modern AI service, which spends most of each request waiting for GPUs or other services, can handle thousands of requests on a few processes.

## 1
A cook in a restaurant kitchen puts a pot of water on to boil. A bad cook stands and watches it for ten minutes. A good cook chops vegetables, checks the oven and plates up a starter in the meantime, returning to the pot when it bubbles. One person, one pair of hands, but many dishes in progress, because most of cooking is waiting.

Programs are full of waiting too: for a reply from a website, a file from a disk, or an answer from an AI model. A program that simply waits can do nothing else. A program written like the good cook starts a task, notes "come back when ready", and moves on to the next task.

**Threads** and **async code** are the two main ways to write programs like this. Threads give you several cooks who share the kitchen. Async keeps one cook but teaches them to switch whenever something is waiting.

?? A program must fetch 20 web pages, each taking about 1 second to reply. About how long can an async program take?
- 20 seconds
- 10 seconds
- *A little over 1 second, because it waits for all of them together
- 0.05 seconds
>> The waiting overlaps, so the total is about the longest single wait.

## 2
A **thread** is a path of execution inside a program. A process can have many threads, which share the same memory ([[os-processes]]); the operating system switches among them, or runs them on different cores in parallel ([[parallelism]]).

**Async** (asynchronous) code runs many tasks on one thread. A task runs until it reaches a wait (`await`), then hands control back to an **event loop**, which runs another task. When the awaited result is ready, the first task resumes.

| | Threads | Async | Processes |
|---|---|---|---|
| Switching | by the operating system, any time | by the program, only at `await` | by the operating system |
| Memory | shared | shared | separate |
| Good for | blocking libraries, some I/O | many thousands of waits | heavy CPU work |
| Main risk | races and deadlocks | one blocking call stalls everything | cost of copying data |

**Why it matters.** AI services wait constantly: a request waits for a GPU, a tool call waits for a web API, an agent waits for several tools at once ([[agent-loop]], [[tool-use]]). Async lets one server handle thousands of such waits with little memory. Model servers also gather waiting requests into batches ([[batching]]).

**What it is not.** Neither threads nor async make a single calculation faster. For heavy number work, use more processes, or let libraries such as NumPy or a GPU do the work.

**How to think about it.** Ask "is my program waiting, or computing?" Waiting: threads or async. Computing: processes, vectorised libraries or GPUs. It builds on [[os-processes]] and [[parallelism]], and feeds [[batching]] in model servers.

?? Which kind of task benefits most from async code?
- Multiplying huge matrices.
- *Waiting on many network replies.
- Sorting a list in memory.
- Compressing a file.
>> Async helps when tasks spend their time waiting, because other tasks can run in the gaps.

## 3
**Waiting overlaps.** Three tasks each wait one second for a reply.

| Approach | Timeline | Total |
|---|---|---|
| One after another | task 1 (1 s), task 2 (1 s), task 3 (1 s) | 3 s |
| Async or threads | all three start; all wait together | about 1 s |

**A bigger case.** An evaluation sends 100 requests to a language model, each taking 2 seconds. Sequentially: 200 seconds. With 10 in flight at once: $100 / 10 \times 2 = 20$ seconds. With all 100 at once: about 2 seconds, unless the service's rate limit stops you ([[rate-limits]]).

**A race condition by hand.** Two threads each add 1 to a shared counter that holds 5. The operation `counter += 1` is really three steps: read, add, write.

| Step | Thread A | Thread B | Counter in memory |
|---|---|---|---|
| 1 | reads 5 | | 5 |
| 2 | | reads 5 | 5 |
| 3 | writes 6 | | 6 |
| 4 | | writes 6 | 6 |

Two additions, but the counter went from 5 to 6, not 7. A **lock** around the three steps forces thread B to wait until thread A has finished, giving 7. Because async tasks switch only at `await`, a section with no `await` cannot be interrupted, so such races are rarer.

**Deadlock.** Thread A holds lock 1 and waits for lock 2, while thread B holds lock 2 and waits for lock 1. Neither moves. The usual cure: always take locks in the same order.

?? Two threads each read a counter holding 5, add 1 and write back. What can the counter hold at the end if they interleave badly?
- 7 always.
- *6, because one update overwrote the other.
- 4
- 10
>> Both read 5 before either wrote, so both wrote 6.

## 4
```python
import asyncio, httpx

async def fetch(client, url, sem):
    async with sem:                                  # at most N requests in flight
        r = await client.get(url, timeout=30)
        r.raise_for_status()
        return r.json()

async def main(urls, limit=10):
    sem = asyncio.Semaphore(limit)
    async with httpx.AsyncClient() as client:
        async with asyncio.TaskGroup() as tg:        # Python 3.11+: errors cancel the group
            tasks = [tg.create_task(fetch(client, u, sem)) for u in urls]
    return [t.result() for t in tasks]

# results = asyncio.run(main(urls))
```

**Tools.** `asyncio` with `httpx` or `aiohttp` for network work; `concurrent.futures.ThreadPoolExecutor` for blocking libraries; `ProcessPoolExecutor` or `multiprocessing` for CPU work. Web frameworks such as FastAPI are async, and model servers expose async endpoints and stream tokens ([[streaming]]).

**The GIL.** In standard CPython, a global interpreter lock lets only one thread run Python bytecode at a time, so threads do not speed up pure-Python computation, though they do overlap I/O waits and calls into C libraries that release the lock. Python 3.13 offers an experimental build without the GIL.

**Habits that prevent trouble.**

- **Limit concurrency** with semaphores, and respect rate limits and back-pressure ([[queues]]).
- **Always set timeouts** and handle cancellation.
- **Never call blocking code inside async functions** (a sleep, a big computation, a synchronous HTTP call): it freezes the event loop. Use `await asyncio.to_thread(...)`.
- **Prefer passing messages** to sharing mutable state.

**Debugging.** Run with `asyncio` debug mode to see slow callbacks. Hangs are often a lost `await` or a deadlock; `py-spy dump` shows where each thread is. Races are intermittent, so write tests that repeat the operation thousands of times ([[testing]]).

?? Why does calling a blocking function inside an async function cause trouble?
- It raises a syntax error.
- It makes the function faster.
- *The single event loop cannot switch to other tasks while it is stuck, so everything freezes.
- It uses extra memory.
>> Async relies on tasks giving way at `await`; a blocking call never does.

## 5
**From threads to events.** The event-driven designs of the early 2000s (nginx, 2004) and Node.js (Ryan Dahl, 2009) showed that one thread can serve very many waiting connections. Python's `asyncio` arrived in version 3.4 (2014).

**Structured concurrency.** Nathaniel Smith (2018) argued that launching tasks that outlive their parent is as harmful as old-fashioned `goto`, and proposed "nurseries" in which child tasks must finish before the parent continues. This idea shaped Python's `TaskGroup` and similar features in other languages.

**Removing the lock.** In 2023 Python's steering council accepted PEP 703 (by Sam Gross) to make the GIL optional; the experimental free-threaded build arrived in Python 3.13 (2024). Whether the ecosystem of libraries will fully adapt, and at what cost to single-thread speed, is being worked out.

**In AI serving.** Yu and colleagues (2022, the Orca system) showed that scheduling a language model's work per token, not per request, so requests can join and leave a running batch, raises throughput a great deal; this became continuous batching ([[batching]], [[serving-engines]]).

**Agents.** Agents that call many tools in parallel, wait for humans, and run for hours need pause, resume and cancellation as first-class features ([[pause-resume]], [[long-running]]). A closely related older idea is the actor model (Hewitt and colleagues, 1973), in which independent actors communicate only by messages.

**Open questions.** How to reason about the correctness of concurrent agent systems; how to cancel work safely when a model call is half finished; and how to schedule thousands of GPU-bound and I/O-bound tasks together.

?? What did the Orca system (Yu and colleagues, 2022) change in serving language models?
- It trained models faster.
- *It scheduled work per generated token, so requests could join and leave a running batch.
- It removed the need for GPUs.
- It reduced model size.
>> Per-token scheduling stops short requests waiting for long ones in a fixed batch.

@@ testing
say: Testing means writing small automatic checks that your code does what it should, and running them every time the code changes, so that mistakes are caught early and cheaply.
mixup: Passing tests do not prove a program correct; they show it works on the cases you thought of. Tests are also not a one-off job done at the end: they are most useful when they run automatically on every change.
real: On 1 August 2012 the trading firm Knight Capital installed new software on its servers, but missed one of eight machines, which kept old code that behaved wrongly when triggered. In about 45 minutes it sent a flood of unintended orders and lost more than 460 million dollars, which almost ended the company. The US Securities and Exchange Commission later criticised Knight's controls over its software releases and risk checks.

## 1
Before a plane carries passengers, mechanics run through a checklist: do the lights work, do the brakes respond, is the fuel gauge right? They do it every time, not just once, because things change. A new part could affect an old one.

Software has the same problem. A change to one corner of a program can quietly break another corner that nobody touched. Without checks, you find out when a customer complains.

**Tests** are the checklist. Each is a tiny program that runs a piece of your code with a known input and checks that the answer is what you expect: "add 2 and 3, and I should get 5". You collect hundreds of these and run them all with one command, in seconds. If you change something and a check fails, you know straight away, and you know where.

?? Why are tests run every time the code changes, rather than once?
- Tests wear out.
- *A change in one place can quietly break something elsewhere.
- Computers forget tests.
- Because tests are fun.
>> Repeating the checklist catches new problems the moment they appear.

## 2
A **test** is code that runs other code and checks the result. A **test suite** is a collection of them that runs automatically.

**Kinds of test.**

- **Unit tests**: one small function in isolation. Fast, many.
- **Integration tests**: several parts working together, such as your code and a database ([[integration-tests]]).
- **End-to-end tests**: the whole system as a user would use it. Slow, few.
- **Regression tests**: a case that once failed, kept forever so it cannot return.

A good test has three parts: **arrange** (set up the input), **act** (run the code), **assert** (check the result).

**Why it matters.** Tests let you change code with confidence ([[refactoring]]), document what code is supposed to do, and gate releases: an automatic pipeline refuses to ship if tests fail ([[ci-cd]]). They are central when AI writes the code, since you need a way to check it ([[ai-coding]]).

**In AI work.** Ordinary tests still cover data cleaning, feature code and serving code ([[ml-tests]]). A model's behaviour, though, is not a fixed function of the code: it needs *evaluations* on a set of examples, scored for quality ([[evals]]). The two work together: tests for the plumbing, evals for the intelligence.

**What it is not.** Testing cannot show the absence of bugs. It is not debugging, which is finding the cause of a failure ([[debugging]]).

**How to think about it.** A test is a promise written in code. Each one says "this should always be true", and the suite tells you the moment a promise breaks. It builds on [[python]] and leads to [[ci-cd]], [[integration-tests]] and [[ai-coding]].

?? What is the difference between a test and an evaluation (eval) in AI work?
- There is none.
- *A test checks code gives an exact expected result; an eval scores a model's quality across many examples.
- Evals are only for images.
- Tests are for models and evals for code.
>> Code is deterministic enough for exact checks; model behaviour is judged statistically.

## 3
**A function and its tests.**

```python
def mean(xs):
    return sum(xs) / len(xs)
```

| Test | Input | Expected |
|---|---|---|
| typical | `[1, 2, 3]` | 2 |
| single item | `[5]` | 5 |
| negatives | `[-1, 1]` | 0 |
| empty list | `[]` | a clear error, not a crash message about dividing by zero |

The last test reveals a design choice: what should the function do with an empty list? Writing the test forces you to decide.

**Boundary bugs.** A rule says "adults are 18 or over", coded as `age > 18`. Tests with ages 30 and 10 pass. A test at the boundary, age 18, fails. Most bugs live at edges: 0, 1, empty, maximum, just below and just above a limit.

**Coverage is not correctness.** Two tests might run every line of a function and still miss the bug. Line coverage tells you what code was never run, not that what ran is right.

**Property tests.** Instead of picking examples, state a rule that must always hold, and let a tool try hundreds of random inputs. For a sorting function: the output has the same items as the input, and each item is less than or equal to the next.

**The test pyramid.** Many fast unit tests, fewer integration tests, very few slow end-to-end tests.

?? A rule says adults are 18 or over, coded as `age > 18`. Which test catches the bug?
- Age 30.
- Age 10.
- *Age 18.
- Age 100.
>> Boundary values expose off-by-one mistakes that typical values miss.

## 4
```python
import pytest
from hypothesis import given, strategies as st

def test_mean_typical():
    assert mean([1, 2, 3]) == 2

def test_mean_float():
    assert mean([0.1, 0.2]) == pytest.approx(0.15)       # never compare floats exactly

def test_mean_empty():
    with pytest.raises(ZeroDivisionError):
        mean([])

@pytest.mark.parametrize("xs,expected", [([5], 5), ([-1, 1], 0)])
def test_mean_cases(xs, expected):
    assert mean(xs) == expected

@given(st.lists(st.floats(-1e6, 1e6), min_size=1))
def test_mean_between_min_and_max(xs):                   # a property
    assert min(xs) - 1e-6 <= mean(xs) <= max(xs) + 1e-6
```

**Tooling.** `pytest` runs tests and fixtures; `hypothesis` generates inputs; `unittest.mock` replaces slow or unreliable parts such as network calls; coverage tools show untested lines; CI runs everything on each commit ([[ci-cd]]).

**Testing AI code.**

- **Fix seeds** so tests are repeatable, and compare numbers with tolerances ([[reproducible]], [[floating-point]]).
- **Check shapes and no-NaN** on a tiny batch; check that a model can overfit ten examples ([[ml-tests]]).
- **Mock the model** in unit tests of the surrounding code, so tests are quick, free and deterministic; run real-model checks separately as evals ([[evals]]).
- **Golden examples** pin the behaviour you care about ([[golden-sets]]).

**Failure modes.** Flaky tests that pass and fail at random (from time, ordering, randomness or shared state) erode trust, so fix or quarantine them. Tests that mirror the implementation break whenever it changes. Overmocking tests nothing real.

**Debugging a failure.** Read the assertion message, reproduce with the smallest input, and use `git bisect` to find which change broke it ([[debugging]]).

?? Why mock the language model when unit testing the code around it?
- Models cannot be tested.
- *It keeps the tests fast, free and repeatable, since a real model's output varies and each call costs time and money.
- Mocks are always more accurate.
- To avoid writing assertions.
>> Unit tests should be deterministic; model quality is checked separately by evals.

## 5
**Roots.** Kent Beck and Erich Gamma built JUnit in the late 1990s, and its pattern spread to nearly every language. Miller and colleagues (1990) showed that feeding random input to Unix programs crashed a surprising fraction of them, founding "fuzzing". Claessen and Hughes (2000) created QuickCheck, the model for property-based testing, and Chen (1998) proposed "metamorphic testing" for programs without a known right answer: change the input in a way whose effect on the output you can predict, and check that.

**Testing models, not just code.** Ribeiro and colleagues (2020) built CheckList, a way to test language models for specific behaviours, such as handling negation, with templates that generate many cases, and found that models with high benchmark scores failed basic ones. Chen and colleagues (2021) graded code written by Codex with hidden unit tests (HumanEval), which made tests the standard yardstick for code models; Jimenez and colleagues (2023) extended this to fixing real bugs from open-source projects (SWE-bench) ([[benchmarks]], [[coding-agents]]). Tests have also become a training signal: code models are rewarded when generated programs pass tests ([[rl-verifiable]]).

**Models writing tests.** Tools that use language models to generate tests, such as CodaMosa (Lemieux and colleagues, 2023), combine them with search-based testing to reach code that plain search misses. The danger is tests that merely confirm whatever the code does.

**Open questions.** How to specify and test behaviour that has no exact right answer; how to know that a test suite is good enough for AI-written code; how to detect when a model learned to pass the tests without solving the task; and how to continuously test agents that act in the world ([[sim-tests]], [[agent-evals]]).

?? Why are unit tests a useful training signal for code-writing models?
- They are free of errors.
- *A program passing hidden tests gives an automatic, checkable reward without a person reading the code.
- They make the model smaller.
- They teach natural language.
>> Verifiable rewards let training scale without human judging.

@@ http-json
say: HTTP is the set of rules for asking a server for something and getting a reply, and JSON is the plain-text format most services use to send structured data back and forth.
mixup: JSON is not a programming language and HTTP is not a website: HTTP is the conversation, JSON is one kind of content sent in it. And JSON is stricter than it looks: single quotes, trailing commas, and comments are errors.
real: In the late 1980s and early 1990s, Tim Berners-Lee at CERN designed the first web server and the rules the web would use for fetching documents, which became HTTP. Three decades on, the same request-and-reply pattern carries every call to a chatbot API: you send a JSON message in an HTTP request, and the model's answer comes back as JSON, often streamed in pieces.

## 1
When you order at a restaurant, there is a routine. You tell the waiter what you want, in a form they understand: "one soup, no onions". The waiter takes it to the kitchen and brings back a reply: the soup, or "sorry, we are out", or "I did not understand".

**HTTP** is the routine computers use to ask each other for things across the internet. One computer sends a **request**: "please give me this page", or "here is some data, please process it". The other sends a **response**: the thing asked for, or a number that says what went wrong. "404" means "not found", the famous missing-page message.

The order itself has to be written in a form both sides can read. **JSON** is that form: simple labelled lists written in plain text, like `{"name": "Ada", "age": 36}`. A person can read it and a computer can parse it. Together, HTTP and JSON are how apps, websites and AI services talk to each other.

?? What does the number 404 in a web reply mean?
- The server is too busy.
- *The thing asked for was not found.
- The request was accepted.
- You are not allowed in.
>> HTTP status codes summarise the outcome: 404 means not found.

## 2
**HTTP** (HyperText Transfer Protocol) is a protocol, an agreed set of rules, for requests and responses, sitting on top of [[networks|network]] connections.

**A request has:**

- a **method**: GET (fetch), POST (send data), PUT or PATCH (update), DELETE;
- a **URL**: which resource you mean;
- **headers**: extra facts, such as the data type and who you are;
- an optional **body**: the data you send.

**A response has** a **status code**, headers and a body. Code families: 2xx success (200 OK), 3xx redirect, 4xx your mistake (400 bad request, 401 not signed in, 404 not found, 429 too many requests), 5xx server's mistake (500, 503).

**JSON** (JavaScript Object Notation) writes data using a few shapes: objects (`{"key": value}`), arrays (`[1, 2, 3]`), strings, numbers, `true`, `false` and `null`. Almost every language can turn JSON into its own dictionaries and lists.

**Why it matters.** This is how an [[apis|API]] works. A call to an AI model is a POST request with a JSON body containing the messages and settings, and the reply is JSON containing the output and a count of tokens used ([[llm-api]]). Tools, agents and plug-ins use the same pattern ([[tool-schemas]], [[mcp]]).

**What it is not.** HTTP is not the web page itself, and JSON is not a database. HTTP is also *stateless*: each request stands alone, so anything remembered, such as a login, must be sent again each time (a token or cookie).

**How to think about it.** Every interaction is "send a labelled package, get a labelled package back". Learn to read the method, the URL, the status and the body, and you can debug most web and API problems. It builds on [[networks]] and leads to [[apis]], [[web-basics]] and [[websockets]].

?? In HTTP, which part tells you whether the request worked?
- The URL.
- The method.
- *The status code.
- The request body.
>> The response's status code summarises the outcome, with 2xx meaning success.

## 3
**A request, written out.**

```
POST /v1/chat HTTP/1.1
Host: api.example.com
Authorization: Bearer YOUR_SECRET_KEY
Content-Type: application/json

{"model": "small-1", "messages": [{"role": "user", "content": "Hello"}], "max_tokens": 50}
```

Line by line: the method (POST), the path, and the version; a header naming the server; a header with the secret key ([[secrets]]); a header saying the body is JSON; a blank line; then the body.

**A response.**

```
HTTP/1.1 200 OK
Content-Type: application/json

{"output": "Hi there!", "usage": {"input_tokens": 9, "output_tokens": 3}}
```

**Reading JSON by hand.** The body above is an object with two keys. `"output"` holds a string. `"usage"` holds another object with two numbers. In Python, after `data = json.loads(text)`, you reach the value with `data["usage"]["output_tokens"]`, which is 3.

**JSON rules.** Keys are strings in double quotes. Strings use double quotes, never single. No trailing commas. No comments. Numbers cannot be `NaN` or `Infinity`.

**Codes you will meet.**

| Code | Meaning | What to do |
|---|---|---|
| 200 | OK | use the data |
| 400 | bad request | fix your JSON |
| 401 / 403 | not signed in / not allowed | check the key and permissions |
| 429 | too many requests | wait, then retry |
| 500 / 503 | server problem | retry with backoff |

?? A request body contains `{'name': 'Ada'}` with single quotes. Why will a JSON parser reject it?
- The name is too short.
- *JSON requires double quotes around keys and strings.
- Objects cannot have names.
- It is missing a number.
>> Single quotes are not valid in JSON.

## 4
```python
import httpx, json, time, random

def call(payload, url, key, tries=5):
    for attempt in range(tries):
        r = httpx.post(url, json=payload, timeout=60,
                       headers={"Authorization": f"Bearer {key}"})
        if r.status_code == 200:
            return r.json()
        if r.status_code in (429, 500, 502, 503, 504):        # worth retrying
            time.sleep(min(2 ** attempt, 30) + random.random())  # backoff with jitter
            continue
        r.raise_for_status()                                    # 4xx: fix the request
    raise RuntimeError("gave up")
```

**Practical points.**

- **Timeouts and retries.** Always set a timeout. Retry only errors that may be temporary, and use exponential backoff with jitter, so many clients do not retry in step. Make retried writes **idempotent** (safe to repeat), for example with an idempotency key.
- **Streaming.** Chat APIs often stream replies as server-sent events: the response stays open and sends many small JSON pieces as tokens are produced ([[streaming]], [[websockets]]).
- **Validate JSON.** A language model asked for JSON may return text that does not parse. Use structured-output features or a schema validator, and handle failure ([[structured-output]]).
- **Versions.** HTTP/1.1, HTTP/2 and HTTP/3 differ in how they carry requests over connections; your code usually does not change.
- **Security.** Never send secrets in a URL, because URLs get logged. Use HTTPS ([[dns-tls]]).

**JSON pitfalls.** Large integers lose accuracy in JavaScript (numbers are 64-bit floats). Dates have no standard type (use ISO 8601 strings). Binary data must be encoded as text, usually base64, which adds a third to its size.

**Debugging tools.** `curl -v` shows the raw request and response. Browser developer tools show the network tab. `jq` pretty-prints and queries JSON from the command line.

?? Why add random "jitter" to retry delays?
- To make retries slower on purpose.
- *So many clients that failed at the same moment do not all retry at the same instant and overload the server again.
- To confuse attackers.
- Because HTTP requires it.
>> Randomised delays spread out the retries and avoid a synchronised stampede.

## 5
**Origins.** Berners-Lee proposed the web at CERN in 1989; HTTP began as a one-line request protocol and was standardised in the 1990s. Fielding's 2000 doctoral thesis described REST, the style of designing services around resources and standard methods, which shaped most web APIs ([[rest-grpc]]). Douglas Crockford named and promoted JSON in the early 2000s; it is now standardised in RFC 8259 and ECMA-404. HTTP/3, over the QUIC transport, was standardised in 2022.

**Agents and tools.** The Model Context Protocol (Anthropic, announced 2024) uses JSON-RPC messages, carried over standard input and output or HTTP, so that a model can discover and call tools in a uniform way ([[mcp]], [[mcp-servers]]). Other efforts, such as the Agent2Agent protocol, define how agents talk to one another ([[a2a]]). All build directly on HTTP and JSON.

**Making models speak JSON reliably.** Willard and Louf (2023) showed how to force a model's output to match a grammar or schema by restricting, at each step, which tokens are allowed, an approach used in tools such as Outlines. Providers now offer "structured outputs" built on similar ideas ([[structured-output]]).

**Open questions.** Whether plain text over HTTP is the right transport for agents that run for hours and stream many events; how to standardise authentication and permissions for agent calls ([[agent-identity]]); and how to keep schemas stable while models and tools change quickly.

?? What did Willard and Louf (2023) show about getting JSON out of language models?
- That models cannot produce JSON.
- *That generation can be constrained so that only tokens fitting a schema or grammar are allowed.
- That JSON is better than plain text.
- That the model should be retrained for each schema.
>> Masking invalid tokens at each step guarantees the output matches the grammar.

@@ sql
say: SQL is the language for asking questions of tables of data: pick columns, filter rows, join tables together and summarise.
mixup: SQL describes what answer you want, not the steps to get it. The database decides how to compute it, which is why the same query can be fast or slow depending on indexes. Also, a database is not the same as SQL: SQL is the language, and many databases speak it with small differences.
real: In June 1970 Edgar Codd, a researcher at IBM, published "A Relational Model of Data for Large Shared Data Banks", proposing that data be held in tables and queried by their contents rather than by following physical pointers. Donald Chamberlin and Raymond Boyce at IBM designed the query language SEQUEL in 1974, later shortened to SQL. Today, text-to-SQL systems let language models write such queries from plain English.

## 1
Imagine a school keeps a notebook for every class, listing students with their names, ages and marks. Now the headteacher asks: "Which students scored above 80, and what is the average mark for each class?" You would flip through the notebooks, copy out the right lines and tally them.

A **database table** is such a notebook, with rows (one per student) and columns (name, age, mark). **SQL** is the language for asking the questions. Instead of describing how to flip pages, you describe the answer you want: "from students, keep those with mark above 80, group them by class, and give me each class's average". The database works out the steps.

SQL lets you filter, sort, combine tables (the students table with the classes table) and summarise, in a few readable lines. It is one of the most useful skills in data work.

?? In SQL, what do you describe?
- Each step the computer must follow.
- *The result you want; the database chooses how to produce it.
- The colours of the table.
- Only the table names.
>> SQL is declarative: you state the answer and the database plans the work.

## 2
**SQL** (Structured Query Language) works on **tables** held in a **relational database** ([[databases]]). Its main building blocks:

- `SELECT` the columns you want;
- `FROM` the table;
- `WHERE` to keep only the rows that match;
- `JOIN` to combine tables by a shared key;
- `GROUP BY` with summaries such as `COUNT`, `SUM`, `AVG`;
- `HAVING` to filter the groups;
- `ORDER BY` and `LIMIT` to sort and cut.

**Order of thinking.** Although you write `SELECT` first, the database conceptually works: `FROM`/`JOIN` (gather rows), `WHERE` (filter rows), `GROUP BY` (form groups), `HAVING` (filter groups), `SELECT` (choose columns), `ORDER BY`, `LIMIT`. That explains why you cannot use a column alias defined in `SELECT` inside `WHERE`.

**Why it matters.** Most of the world's business data is in SQL databases and warehouses ([[warehouse]]). AI teams use SQL daily to build training sets, check data quality, and analyse results ([[etl]], [[data-quality]]). Text-to-SQL, where a model writes the query from a question in plain English, is among the most useful business uses of language models.

**What it is not.** SQL is not a general programming language, though modern versions can do a lot. And it is not the only way to store data: documents, graphs and key-value stores are the subject of [[nosql]].

**How to think about it.** A table is a set of rows, and a query is a pipeline that filters, joins and summarises sets. Think in sets, not loops. It builds on [[databases]] and [[tables]], and leads to [[warehouse]] and [[nosql]].

?? Which SQL keyword filters groups after they have been formed by GROUP BY?
- WHERE
- *HAVING
- ORDER BY
- LIMIT
>> WHERE filters individual rows before grouping, while HAVING filters the groups.

## 3
**Two tables.**

`customers`

| id | name |
|---|---|
| 1 | Ada |
| 2 | Ben |
| 3 | Cy |

`orders`

| id | customer_id | amount |
|---|---|---|
| 1 | 1 | 20 |
| 2 | 1 | 30 |
| 3 | 2 | 15 |
| 4 | 3 | 50 |
| 5 | 2 | 25 |

**The question:** which customers have spent more than 40 in total, biggest first?

```sql
SELECT c.name, SUM(o.amount) AS total
FROM orders o
JOIN customers c ON o.customer_id = c.id
GROUP BY c.name
HAVING SUM(o.amount) > 40
ORDER BY total DESC, c.name;
```

**By hand.** The join attaches each order to its customer. Grouping by name and summing gives Ada 20 + 30 = 50, Ben 15 + 25 = 40, Cy 50. The `HAVING` keeps totals above 40: Ada and Cy (Ben's 40 is not above 40). Sorting by total descending, then by name, gives Ada 50, then Cy 50.

**Join types.** An inner join keeps only matching rows. A `LEFT JOIN` keeps every row of the left table, filling in `NULL` where there is no match: if Dee had no orders, a left join from customers would still list her with a `NULL` total.

**NULL traps.** `NULL` means "unknown", so `NULL = NULL` is not true. Test with `IS NULL`. Aggregates such as `AVG` ignore nulls.

?? In the example, why is Ben excluded from the result?
- He has no orders.
- *His total is exactly 40, and HAVING asks for more than 40.
- His name sorts last.
- Joins remove the second customer.
>> 15 + 25 = 40, which is not greater than 40.

## 4
```python
import sqlite3
con = sqlite3.connect(":memory:")
con.executescript("""
CREATE TABLE customers(id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE orders(id INTEGER PRIMARY KEY, customer_id INTEGER, amount REAL);
CREATE INDEX idx_orders_customer ON orders(customer_id);
""")
con.executemany("INSERT INTO customers VALUES (?, ?)", [(1, "Ada"), (2, "Ben"), (3, "Cy")])
con.executemany("INSERT INTO orders VALUES (?, ?, ?)",
                [(1, 1, 20), (2, 1, 30), (3, 2, 15), (4, 3, 50), (5, 2, 25)])

user_input = "Ada"
rows = con.execute("SELECT SUM(amount) FROM orders o JOIN customers c ON c.id = o.customer_id "
                   "WHERE c.name = ?", (user_input,)).fetchall()   # parameters, never string-gluing
print(rows)                                                        # [(50.0,)]
```

**Practical points.**

- **Parameterise queries.** Gluing user text into SQL allows *SQL injection*. Always pass values as parameters. The same warning applies to text-to-SQL.
- **Indexes** make `WHERE` and `JOIN` on a column fast, like a book's index, at the cost of slower writes and more storage. Use `EXPLAIN` to see the plan and spot full-table scans.
- **Window functions** (`SUM(...) OVER (PARTITION BY ...)`, `ROW_NUMBER()`) compute running totals and ranks without collapsing rows.
- **Engines.** SQLite (embedded), PostgreSQL (general), DuckDB (fast analytics on files), BigQuery and Snowflake (cloud warehouses). The extension pgvector adds vector search to PostgreSQL ([[vector-db]]).
- **Transactions** keep changes all-or-nothing ([[transactions]]).

**Failure modes.** Accidental row multiplication from a join on a non-unique key, which silently inflates sums. Forgetting that `NULL` is excluded by comparisons. `SELECT *` pulling large unneeded columns. Always check row counts before and after a join.

**Text-to-SQL in practice.** Give the model the schema with column descriptions and a few example rows; run queries with a read-only role, a row limit and a timeout; show the generated SQL to the user; and test with a set of questions with known answers ([[evals]], [[tool-permissions]]).

?? Why should queries use parameters rather than gluing user text into the SQL string?
- Parameters make queries shorter.
- *Gluing lets a user's text change the query itself, which is SQL injection.
- Parameters are faster to type.
- SQL does not allow strings.
>> Parameters keep data separate from code, so input cannot rewrite the query.

## 5
**Foundations.** Codd's 1970 paper introduced the relational model; Chamberlin and Boyce (1974) wrote SEQUEL; the first commercial SQL database came from Relational Software (later Oracle) in 1979. SQL was standardised in the 1980s and has been extended since. Hellerstein, Stonebraker and others have chronicled how query optimisers turn declarative queries into efficient plans, a major research area.

**Text-to-SQL.** Yu and colleagues (2018) released Spider, a benchmark of questions over many different databases, so models had to handle schemas they had never seen. Li and colleagues (2023) created BIRD, with larger, messier databases and attention to query efficiency, where the gap between models and human experts remained clear. Pourreza and Rafiei (2023, DIN-SQL) showed that breaking the task into steps with a language model improves results. Lei and colleagues (2024, Spider 2.0) tested real enterprise workflows with huge schemas and found success rates far below those on the original Spider.

**Why it is hard.** Real databases have cryptic names, many similar columns and hidden business rules ("revenue" excludes refunds). The question is often ambiguous. Models can write valid SQL that answers a slightly different question, which is more dangerous than SQL that fails.

**Where it is heading.** Semantic layers that define business terms once; agents that explore the schema, run exploratory queries and correct themselves ([[agent-loop]], [[self-correction]]); and databases that combine tables with vector search and language models inside one query engine.

**Open questions.** How to measure whether a generated query answered the intended question, how to communicate its assumptions to users, and how to make models cope with messy enterprise data without costly per-company tuning.

?? What does Spider 2.0 (2024) show about text-to-SQL?
- It is a solved problem.
- *Real enterprise workflows with large schemas are much harder than the original benchmark suggested.
- Models cannot write SQL at all.
- Schemas do not matter.
>> Messy, large and ambiguous databases expose weaknesses that clean benchmark databases hide.

@@ virtualisation
say: Virtualisation is software that makes one physical computer behave like many separate computers, each with its own operating system and resources.
mixup: A virtual machine is not just a program in a window, and it is not the same as a container. A virtual machine pretends to be a whole computer with its own operating system; a container shares the host's operating system. Virtual machines are heavier but isolate more strongly.
real: In 2018 Amazon Web Services announced Firecracker, a lightweight virtual machine monitor built for its Lambda and Fargate services. It starts a minimal virtual machine in a fraction of a second, so a provider can run code from thousands of customers on shared hardware with the strong walls of full virtual machines. Similar micro virtual machines are now used to sandbox code that AI agents write and run.
 
## 1
Think of a large apartment building. It is one structure, but it holds many homes. Each family has its own front door, its own kitchen and its own locked rooms. They share the walls, the plumbing and the electricity, but they cannot wander into each other's flats.

**Virtualisation** does this for computers. One powerful physical machine, with its processors, memory and disks, is split by special software into many **virtual machines**. Each one believes it is a whole computer, with its own operating system, its own programs and its own files. A crash or a virus in one flat does not spill into the others.

That is how cloud companies rent you a "server" for a few pence an hour: it is a slice of a big machine shared with many others, in a way that keeps everyone's work apart.

?? Why can one customer's crash in a virtual machine not bring down their neighbour's?
- Because they are on different continents.
- *Each virtual machine is isolated, with its own operating system and resources.
- Because crashes are impossible.
- The neighbours are asleep.
>> The software walls between virtual machines keep each one's failures to itself.

## 2
A **virtual machine (VM)** is a software imitation of a computer. A program called a **hypervisor** (or virtual machine monitor) sits between the real hardware and the VMs, handing each a share of processor time, memory and disk, and making each believe it has the hardware to itself ([[os-processes]]).

Inside the VM runs a full **guest operating system**, which is unaware of the sharing. Modern processors have special features (Intel VT-x, AMD-V) so that most guest instructions run directly on the real chip at nearly full speed, and only sensitive ones are trapped and handled by the hypervisor.

**Two kinds of hypervisor.** Type 1 runs directly on hardware (KVM in Linux, Xen, Hyper-V, ESXi); type 2 runs as an application on an ordinary operating system (VirtualBox).

**VM versus container.**

| | Virtual machine | Container |
|---|---|---|
| Includes its own operating system | yes | no, shares the host kernel |
| Start-up | seconds | fractions of a second |
| Isolation | strong | weaker, shared kernel |
| Size | gigabytes | megabytes |

**Why it matters.** The cloud is built on it. Renting a GPU in the cloud usually means a VM with a GPU attached ([[cloud]], [[gpu-sharing]]). It lets providers pack many customers onto few machines, move workloads between machines, and keep customers apart.

**What it is not.** It is not emulation of a different type of processor (though that exists), and a VM does not make a machine faster.

**How to think about it.** Isolation by imitation: a thin layer of software divides the hardware and keeps tenants apart. It builds on [[os-processes]] and leads to [[docker|containers]], which trade some isolation for speed and lightness. For AI, the same walls matter when code written by an agent must run safely ([[sandbox]]).

?? How is a container different from a virtual machine?
- A container is a physical machine.
- *A container shares the host's operating system kernel, while a VM runs its own full guest operating system.
- Containers need no software at all.
- A VM is always smaller.
>> Sharing the kernel makes containers lighter but gives them weaker isolation.

## 3
**Slicing a machine.** A physical server has 64 processor cores and 512 GB of memory. Split it into 4 VMs with 16 cores and 128 GB each: nothing is left over, and each VM has fixed resources.

**Overcommitting.** Most VMs sit idle most of the time. If each of 16 customers is promised 8 virtual cores, that is 128 virtual cores on 64 real ones, a ratio of 2 to 1. It works while the average use stays under 50%. If everyone is busy at once, they slow each other down: the **noisy neighbour** problem.

**What the hypervisor does with a privileged instruction.**

1. A guest operating system tries to do something only the real operating system may do, such as change a memory mapping.
2. The processor traps it and passes control to the hypervisor.
3. The hypervisor performs a safe, virtual version of the action, and returns to the guest.
4. Ordinary instructions, such as arithmetic, never trap and run at full speed.

**GPUs.** One way is *passthrough*: a whole GPU assigned to one VM. Another is slicing: NVIDIA's multi-instance GPU feature divides an A100 into up to 7 separate instances, each with its own memory and compute ([[gpu-sharing]]).

**Start-up arithmetic.** A full VM that boots in 30 seconds, started for every task, wastes 30 seconds each time. A micro VM that starts in a fraction of a second changes the economics.

?? A server has 64 cores and the provider sells 128 virtual cores. What is the overcommit ratio?
- 0.5 to 1
- 1 to 1
- *2 to 1
- 64 to 1
>> 128 virtual cores divided by 64 real cores is 2.

## 4
```bash
# Does this CPU support hardware virtualisation?
grep -E -c '(vmx|svm)' /proc/cpuinfo

# Boot a VM with KVM acceleration, 4 CPUs, 4 GB of memory, a virtio disk
qemu-system-x86_64 -enable-kvm -smp 4 -m 4096 \
  -drive file=disk.qcow2,if=virtio -nic user,model=virtio-net-pci
```

**Stack and tools.** KVM (in the Linux kernel) plus QEMU is the open-source workhorse behind most clouds; Xen and Hyper-V are alternatives; VMware ESXi is the main commercial product. Paravirtual drivers (virtio) give near-native disk and network speed. Snapshots save a VM's state, and live migration moves a running VM between hosts with very short pauses.

**Costs and numbers.** CPU-bound work typically loses a few per cent. Input and output and memory management can lose more without paravirtual drivers or hardware features such as nested page tables. Memory is often the limit: the sum of VM memory must fit in the host, or the host starts swapping and everything slows ([[virtual-memory]]).

**Lightweight options.**

- **Micro VMs** (Firecracker, Cloud Hypervisor) strip the virtual hardware to the minimum, boot in well under a second and use a few megabytes of overhead.
- **gVisor** intercepts a container's system calls in user space for stronger isolation.
- **Containers with extra hardening** (seccomp, user namespaces) are lighter still ([[docker]]).

**Failure modes.** *Steal time* (seen as `%st` in `top`) shows your VM waiting while others use the real core. Noisy neighbours, overcommitted memory ballooning, and mis-sized VMs are common. Check CPU steal, memory pressure and disk latency before blaming your code.

**For AI agents.** Run untrusted generated code inside a micro VM or similar sandbox, with no secrets, restricted network and a time limit ([[sandbox]], [[agent-runtime]]).

?? What does a high steal time in a VM suggest?
- Someone stole your data.
- *Your VM is waiting for a processor core that other VMs on the host are using.
- The disk is full.
- Your code has a bug.
>> Steal time counts how long the guest wanted to run but the hypervisor ran something else.

## 5
**History.** IBM's CP-40 and CP/CMS in the 1960s and VM/370 (1972) introduced virtual machines on mainframes. Popek and Goldberg (1974) set out the conditions under which a processor can be virtualised efficiently. The x86 chips of the 1990s did not meet them, which VMware solved in 1999 with binary translation. Xen (Barham and colleagues, 2003) used paravirtualisation, and hardware support (2005 onwards) made it routine. Amazon's EC2 launched in 2006.

**Micro VMs.** Agache and colleagues (2020) described Firecracker, a minimal virtual machine monitor written in Rust, created for AWS Lambda and Fargate, which aims at strong isolation with container-like start-up. Several agent sandbox services have since built on it.

**Confidential computing.** Hardware features such as AMD SEV-SNP and Intel TDX encrypt a VM's memory even from the host, and NVIDIA's H100 supports confidential computing with GPUs, so providers cannot see customers' data or model weights ([[confidential-computing]], [[residency]]).

**Open problems.**

- **GPU virtualisation**: sharing accelerators finely and fairly without big performance loss or leaks between tenants.
- **Side channels**: attacks such as Spectre showed that processors can leak information across VM boundaries, and mitigations cost performance.
- **Agents**: how to snapshot, fork and restore a VM's state so that an agent can try several paths, then roll back, in milliseconds ([[pause-resume]]).
- **Trust**: how to prove to a user, remotely, that their model runs inside the claimed isolated environment ([[model-signing]]).

?? What did Popek and Goldberg (1974) provide?
- The first cloud service.
- *Conditions under which a processor architecture can be efficiently virtualised.
- A container runtime.
- A GPU design.
>> They stated when sensitive instructions can be trapped so that a hypervisor stays in control.

